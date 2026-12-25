import { getAuthUser, serviceHeaders } from './_lib/auth.js'
import { cors, clientIp, rateLimited, parseBody } from './_lib/guard.js'
import { playerProgress } from './_lib/progress.js'

export default async function handler(req, res) {
  if (cors(req, res, { methods: 'GET, PUT, OPTIONS' })) return
  const progress = req.method === 'GET' && req.query?.view === 'progress'
  if (!progress && rateLimited(`profile:${clientIp(req)}`, 60, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return res.status(503).json({ error: 'Backend not configured' })
  const user = await getAuthUser(req)
  if (!user) return res.status(401).json({ error: 'Unauthorized' })
  const base = url.replace(/\/$/, '')

  // Own statistics, ranks, recent results and achievements
  if (progress) {
    if (rateLimited(`progress:${user.id}`, 30, 60_000)) return res.status(429).json({ error: 'Too many requests' })
    res.setHeader('Cache-Control', 'no-store')
    try {
      return res.status(200).json(await playerProgress(base, headers, user.id))
    } catch (e) {
      console.error('progress:', e)
      return res.status(503).json({ error: 'Statistics unavailable' })
    }
  }
  if (req.method === 'GET') {
    const r = await fetch(`${base}/rest/v1/profiles?id=eq.${user.id}&select=*`, { headers })
    const rows = await r.json()
    return res.status(200).json(rows?.[0] || null)
  }
  if (req.method === 'PUT') {
    const body = parseBody(req)
    // Patch only the fields the caller sent; never touch role or anything else.
    const patch = { updated_at: new Date().toISOString() }
    if ('display_name' in body) patch.display_name = String(body.display_name || '').trim().slice(0, 40) || null
    if ('username' in body) {
      const u = String(body.username || '').trim()
      if (u && !/^[A-Za-z0-9_.-]{2,32}$/.test(u)) return res.status(400).json({ error: 'Invalid username' })
      patch.username = u || null
    }
    if ('avatar_url' in body) {
      const a = String(body.avatar_url || '').trim()
      if (a && !/^https:\/\//i.test(a) && !a.startsWith('/api/file?id=')) return res.status(400).json({ error: 'Invalid avatar url' })
      patch.avatar_url = a ? a.slice(0, 500) : null
    }
    const r = await fetch(`${base}/rest/v1/profiles?id=eq.${user.id}`, {
      method: 'PATCH',
      headers: { ...headers, Prefer: 'return=representation' },
      body: JSON.stringify(patch),
    })
    if (!r.ok) return res.status(500).json({ error: 'Update failed' })
    const rows = await r.json()
    return res.status(200).json(Array.isArray(rows) ? rows[0] : rows)
  }
  res.status(405).json({ error: 'Method not allowed' })
}
