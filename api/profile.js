import { getAuthUser, serviceHeaders } from './_lib/auth.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return res.status(500).json({ error: 'Supabase not configured' })
  const user = await getAuthUser(req)
  if (!user) return res.status(401).json({ error: 'Unauthorized' })
  const base = url.replace(/\/$/, '')

  if (req.method === 'GET') {
    const r = await fetch(`${base}/rest/v1/profiles?id=eq.${user.id}&select=*`, { headers })
    const rows = await r.json()
    return res.status(200).json(rows?.[0] || null)
  }
  if (req.method === 'PUT') {
    let body = req.body
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body)
      } catch {
        body = {}
      }
    }
    const patch = {
      display_name: String(body?.display_name || '').slice(0, 40) || null,
      username: body?.username ? String(body.username).slice(0, 32) : null,
      avatar_url: body?.avatar_url ? String(body.avatar_url).slice(0, 500) : null,
      updated_at: new Date().toISOString(),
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
