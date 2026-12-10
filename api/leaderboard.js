import { serviceHeaders } from './_lib/auth.js'
import { isGameIdShape } from './_lib/games.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  const game = String(req.query?.game || '')
  const limit = Math.min(200, Math.max(1, Number(req.query?.limit) || 50))
  if (game && !isGameIdShape(game)) return res.status(400).json({ error: 'Invalid game id' })

  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return res.status(200).json({ rows: [] })

  const q = new URLSearchParams({ select: 'id,game_id,score,player_name,user_id,created_at', order: 'score.desc', limit: String(limit) })
  if (game) q.set('game_id', `eq.${game}`)
  // since=YYYY-MM-DD: only results from that UTC day on (daily boards)
  const since = String(req.query?.since || '')
  if (/^\d{4}-\d{2}-\d{2}$/.test(since)) q.set('created_at', `gte.${since}T00:00:00Z`)
  const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/game_results?${q.toString()}`, { headers })
  if (!r.ok) return res.status(500).json({ error: 'DB read failed' })
  const data = await r.json()
  res.status(200).json({
    rows: (Array.isArray(data) ? data : []).map((x) => ({
      id: x.id,
      game: x.game_id,
      name: x.player_name || '',
      // same key the client uses for a signed-in player (currentIdentity), so "you" is matched by account
      playerKey: x.user_id ? 'u-' + x.user_id : null,
      score: Number(x.score) || 0,
      at: (x.created_at || '').slice(0, 10),
    })),
  })
}
