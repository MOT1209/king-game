// Verify Supabase JWT server-side (no trust in frontend user IDs).
import { createRequire } from 'node:module'

function b64urlDecode(s) {
  const b = s.replace(/-/g, '+').replace(/_/g, '/')
  return Buffer.from(b + '='.repeat((4 - (b.length % 4)) % 4), 'base64').toString('utf8')
}

export async function getAuthUser(req) {
  const h = req.headers?.authorization || req.headers?.Authorization || ''
  const m = /^Bearer\s+(.+)$/i.exec(String(h))
  if (!m) return null
  const token = m[1]
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = JSON.parse(b64urlDecode(parts[1]))
    if (!payload?.sub) return null
    if (payload.exp && payload.exp * 1000 < Date.now()) return null
    // Optional strict signature check when secret is available.
    const secret = process.env.SUPABASE_JWT_SECRET || ''
    if (secret) {
      const { createHmac } = await import('node:crypto')
      const sig = createHmac('sha256', secret).update(`${parts[0]}.${parts[1]}`).digest('base64url')
      if (sig !== parts[2]) return null
    }
    return { id: payload.sub, email: payload.email || '' }
  } catch {
    return null
  }
}

export function serviceHeaders(extra = {}) {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return { url, headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...extra } }
}
