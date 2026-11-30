import { serviceHeaders } from './_lib/auth.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = {}
    }
  }
  const game = String(body?.game || '').slice(0, 32)
  if (!game) return res.status(400).json({ error: 'game required' })
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return res.status(200).json({ ok: true, offline: true })
  const base = url.replace(/\/$/, '')
  // Read then increment (simple + safe under low concurrency).
  const cur = await fetch(`${base}/rest/v1/game_plays?game_id=eq.${encodeURIComponent(game)}&select=plays`, { headers }).then((r) => r.json()).catch(() => [])
  const plays = (Array.isArray(cur) && cur[0] ? Number(cur[0].plays) : 0) + 1
  await fetch(`${base}/rest/v1/game_plays`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ game_id: game, plays, updated_at: new Date().toISOString() }),
  })
  res.status(200).json({ ok: true, plays })
}
