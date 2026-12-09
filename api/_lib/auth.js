// Server-side identity. Never trusts a token's claims without verifying it.
import { createHmac, timingSafeEqual } from 'node:crypto'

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

/**
 * Returns { id, email } for a verified Supabase access token, else null.
 *  - With SUPABASE_JWT_SECRET: HS256 signature is checked locally.
 *  - Without it: the token is validated by Supabase itself (/auth/v1/user).
 *  - With neither configured: fails closed (null).
 */
export async function getAuthUser(req) {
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
    if (!payload.exp || payload.exp * 1000 < Date.now()) return null

    const secret = process.env.SUPABASE_JWT_SECRET || ''
    if (secret) {
      if (header?.alg !== 'HS256') return null
      const sig = createHmac('sha256', secret).update(`${parts[0]}.${parts[1]}`).digest('base64url')
      if (!safeEq(sig, parts[2])) return null
      return { id: payload.sub, email: payload.email || '' }
    }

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

/** True for the owner emails configured on the server, or profiles.role admin/owner. */
export async function isAdminUser(user) {
  if (!user) return false
  const emails = String(process.env.ADMIN_EMAILS || process.env.VITE_ADMIN_EMAILS || '')
    .split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  if (user.email && emails.includes(String(user.email).toLowerCase())) return true
  try {
    const { url, headers } = serviceHeaders()
    if (!url || !headers.apikey) return false
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=role`, { headers })
    if (!r.ok) return false
    const rows = await r.json()
    return rows?.[0]?.role === 'admin' || rows?.[0]?.role === 'owner'
  } catch {
    return false
  }
}

export function serviceHeaders(extra = {}) {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return { url, headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...extra } }
}
