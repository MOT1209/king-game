// Server-side identity. Never trusts a token's claims without verifying it.
import { createHmac, createPublicKey, timingSafeEqual, verify } from 'node:crypto'
import { roleCan } from '../../shared/permissions.js'

function b64urlDecode(s) {
  const b = s.replace(/-/g, '+').replace(/_/g, '/')
  return Buffer.from(b + '='.repeat((4 - (b.length % 4)) % 4), 'base64').toString('utf8')
}

function safeEq(a, b) {
  const x = Buffer.from(String(a))
  const y = Buffer.from(String(b))
  return x.length === y.length && timingSafeEqual(x, y)
}

function supaUrl() {
  return (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(/\/$/, '')
}

// Supabase's public signing keys (newer projects sign tokens with ES256/RS256).
let jwksCache = { at: 0, keys: [] }
async function signingKey(kid) {
  const url = supaUrl()
  if (!url || !kid) return null
  const fresh = Date.now() - jwksCache.at < 10 * 60_000
  let key = fresh ? jwksCache.keys.find((k) => k.kid === kid) : null
  if (!key) {
    const r = await fetch(`${url}/auth/v1/.well-known/jwks.json`)
    if (!r.ok) return null
    const body = await r.json()
    jwksCache = { at: Date.now(), keys: Array.isArray(body?.keys) ? body.keys : [] }
    key = jwksCache.keys.find((k) => k.kid === kid)
  }
  return key || null
}

async function verifyAsymmetric(header, parts) {
  const jwk = await signingKey(header.kid)
  if (!jwk) return false
  const data = Buffer.from(`${parts[0]}.${parts[1]}`)
  const sig = Buffer.from(parts[2], 'base64url')
  const key = createPublicKey({ key: jwk, format: 'jwk' })
  if (header.alg === 'ES256') return verify('sha256', data, { key, dsaEncoding: 'ieee-p1363' }, sig)
  if (header.alg === 'RS256') return verify('sha256', data, key, sig)
  return false
}

/**
 * Returns { id, email } for a verified Supabase access token, else null.
 *  - HS256 with SUPABASE_JWT_SECRET: signature checked locally.
 *  - ES256 / RS256: signature checked with the project's public keys (JWKS).
 *  - Anything else, or when a local check is not possible: Supabase itself
 *    validates the token (/auth/v1/user).
 *  - With nothing configured: fails closed (null).
 *
 * Tokens issued to a connected AI app (they carry client_id) are refused unless
 * allowOAuth is set: only /mcp accepts them, never the admin or data API.
 */
export async function getAuthUser(req, { allowOAuth = false } = {}) {
  const h = req.headers?.authorization || req.headers?.Authorization || ''
  const m = /^Bearer\s+(.+)$/i.exec(String(h))
  if (!m) return null
  const token = m[1].trim()
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const header = JSON.parse(b64urlDecode(parts[0]))
    const payload = JSON.parse(b64urlDecode(parts[1]))
    if (!payload?.sub) return null
    if (payload.client_id && !allowOAuth) return null
    if (!payload.exp || payload.exp * 1000 < Date.now()) return null
    const alg = header?.alg

    const secret = process.env.SUPABASE_JWT_SECRET || ''
    if (alg === 'HS256' && secret) {
      const sig = createHmac('sha256', secret).update(`${parts[0]}.${parts[1]}`).digest('base64url')
      if (!safeEq(sig, parts[2])) return null
      return { id: payload.sub, email: payload.email || '' }
    }

    if ((alg === 'ES256' || alg === 'RS256') && header.kid) {
      try {
        if (await verifyAsymmetric(header, parts)) return { id: payload.sub, email: payload.email || '' }
        if (jwksCache.keys.some((k) => k.kid === header.kid)) return null // known key, bad signature
      } catch {}
    }
    if (alg !== 'HS256' && alg !== 'ES256' && alg !== 'RS256') return null

    const url = supaUrl()
    const anon = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || ''
    if (!url || !anon) return null
    const r = await fetch(`${url}/auth/v1/user`, { headers: { apikey: anon, Authorization: `Bearer ${token}` } })
    if (!r.ok) return null
    const u = await r.json()
    if (!u?.id || u.id !== payload.sub) return null
    return { id: u.id, email: u.email || '' }
  } catch {
    return null
  }
}

/** { role, permissions, suspended } from the database, or null when it cannot be read. */
async function accessOf(uid) {
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return null
  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/profiles?id=eq.${encodeURIComponent(uid)}&select=role,permissions,suspended`, { headers })
    return r.ok ? (await r.json())?.[0] || null : null
  } catch {
    return null
  }
}

/** Owner emails set on the server. VITE_ADMIN_EMAILS is public and only for the interface: never used here. */
function isOwnerEmail(user) {
  const emails = String(process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  return !!user.email && emails.includes(String(user.email).toLowerCase())
}

/** The site owner: an email in ADMIN_EMAILS or profiles.role 'owner'. */
export async function isOwnerUser(user) {
  if (!user) return false
  return isOwnerEmail(user) || (await accessOf(user.id))?.role === 'owner'
}

/** May this user review and publish developer games? Owner, or admin with studio.manage. */
export async function canReviewGames(user) {
  if (!user) return false
  if (isOwnerEmail(user)) return true
  const p = await accessOf(user.id)
  if (!p || (p.suspended && p.role !== 'owner')) return false
  return roleCan(p.role, p.permissions, 'studio.manage')
}

/** A suspended account may play, but not publish, report or upload. Throws when the database cannot be read. */
export async function isSuspended(uid) {
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return false
  const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/profiles?id=eq.${encodeURIComponent(uid)}&select=suspended`, { headers })
  if (!r.ok) throw new Error(`profile ${r.status}`)
  return (await r.json())?.[0]?.suspended === true
}

export function serviceHeaders(extra = {}) {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return { url, headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...extra } }
}
