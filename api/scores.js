import { getAuthUser, serviceHeaders } from './_lib/auth.js'

const GAMES = new Set(['moto', 'minecraft', 'farm', 'arena', 'star'])

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }
  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = {}
    }
  }
  const game = String(body?.game || '').slice(0, 32)
  const score = Math.round(Number(body?.score) || 0)
  const playerName = String(body?.playerName || 'Player').slice(0, 18)
  const duration = body?.duration == null ? null : Math.max(0, Math.round(Number(body.duration) || 0))

  if (!GAMES.has(game)) return res.status(400).json({ error: 'Invalid game id' })
  if (!Number.isFinite(score) || score <= 0 || score > 1000000) {
    return res.status(400).json({ error: 'Invalid score' })
  }

  const user = await getAuthUser(req)
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) {
    // No backend configured: accept locally (frontend falls back anyway).
    return res.status(200).json({ id: `local-${Date.now()}`, game, name: playerName, score, at: new Date().toISOString().slice(0, 10), offline: true })
  }

  const row = {
    game_id: game,
    score,
    player_name: playerName,
    user_id: user?.id || null,
    duration_seconds: duration,
    metadata: {},
  }
  const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/game_results`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'return=representation' },
    body: JSON.stringify(row),
  })
  if (!r.ok) return res.status(500).json({ error: `DB insert failed: ${(await r.text()).slice(0, 200)}` })
  const rows = await r.json()
  const saved = Array.isArray(rows) ? rows[0] : rows
  res.status(200).json({ id: saved.id, game, name: playerName, score, at: (saved.created_at || '').slice(0, 10) })
}
