// Shared request guards for the serverless functions: CORS allow-list,
// best-effort rate limiting, body parsing and signed play-session tokens.
import { createHmac, timingSafeEqual } from 'node:crypto'

const DEFAULT_ORIGINS = ['https://mot1209.github.io']

function allowedOrigins() {
  const list = String(process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)
  if (process.env.APP_URL) list.push(process.env.APP_URL.trim())
  return new Set([...DEFAULT_ORIGINS, ...list].map((o) => o.replace(/\/$/, '')))
}

/** Sets CORS headers only for allow-listed origins (same-origin needs none). Returns true if the request was a preflight and is already answered. */
export function cors(req, res, { methods = 'GET, POST, OPTIONS', headers = 'Content-Type, Authorization, X-Whacka-UID' } = {}) {
  const origin = String(req.headers?.origin || '').replace(/\/$/, '')
  res.setHeader('Vary', 'Origin')
  if (origin && allowedOrigins().has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Access-Control-Allow-Methods', methods)
    res.setHeader('Access-Control-Allow-Headers', headers)
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return true
  }
  return false
}

export function clientIp(req) {
  // Requests proxied by the kinggame.dpdns.org Worker carry the player's IP,
  // trusted only with the shared PROXY_KEY.
  const key = process.env.PROXY_KEY
  const proxied = String(req.headers?.['x-kg-client-ip'] || '').trim()
  const sent = String(req.headers?.['x-kg-proxy-key'] || '')
  if (key && proxied && sent.length === key.length && timingSafeEqual(Buffer.from(sent), Buffer.from(key))) return proxied
  const xf = String(req.headers?.['x-forwarded-for'] || '').split(',')[0].trim()
  return xf || req.socket?.remoteAddress || 'unknown'
}

// Per-instance sliding counters. Serverless instances do not share memory, so
// this is a brake against bursts, not a hard global limit.
const BUCKETS = globalThis.__KG_RL || (globalThis.__KG_RL = new Map())

/** Returns true when the caller is over the limit. `amount` counts something other than calls, such as bytes. */
export function rateLimited(key, max, windowMs, amount = 1) {
  const now = Date.now()
  let b = BUCKETS.get(key)
  if (!b || b.reset <= now) {
    b = { count: 0, reset: now + windowMs }
    BUCKETS.set(key, b)
    if (BUCKETS.size > 5000) for (const [k, v] of BUCKETS) if (v.reset <= now) BUCKETS.delete(k)
  }
  b.count += amount
  return b.count > max
}

export function parseBody(req) {
  let body = req.body
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { body = {} }
  }
  return body && typeof body === 'object' ? body : {}
}

// ---- signed play sessions (anti score-forging) ----
function secret() {
  return process.env.SCORE_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_JWT_SECRET || ''
}
export function canSign() { return !!secret() }

function mac(payload) {
  return createHmac('sha256', secret()).update(payload).digest('base64url')
}

/** `uid`: the account that opened the game, or null for a guest. */
export function signPlayToken(game, uid = null) {
  const payload = Buffer.from(JSON.stringify({ g: game, t: Date.now(), n: Math.random().toString(36).slice(2, 10), ...(uid ? { u: uid } : {}) })).toString('base64url')
  return `${payload}.${mac(payload)}`
}

/** Returns { game, startedAt, id, uid } or null. */
export function verifyPlayToken(token) {
  try {
    if (!secret()) return null
    const [payload, sig] = String(token || '').split('.')
    if (!payload || !sig) return null
    const a = Buffer.from(sig)
    const b = Buffer.from(mac(payload))
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null
    const d = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    if (!d?.g || !Number.isFinite(d.t)) return null
    return { game: d.g, startedAt: d.t, id: sig, uid: d.u || null }
  } catch {
    return null
  }
}
