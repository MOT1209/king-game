import { serviceHeaders } from './_lib/auth.js'
import { isGameIdShape } from './_lib/games.js'
import { profilesFor } from './_lib/players.js'
import { clientIp, rateLimited } from './_lib/guard.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  // Without PROXY_KEY every player behind the Worker shares one address, and a limit would hit all of them.
  if (process.env.PROXY_KEY && rateLimited(`board:${clientIp(req)}`, 240, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  const game = String(req.query?.game || '')
  const limit = Math.min(200, Math.max(1, Number(req.query?.limit) || 50))
  if (game && !isGameIdShape(game)) return res.status(400).json({ error: 'Invalid game id' })

  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return res.status(200).json({ rows: [] })
  const base = url.replace(/\/$/, '')

  const q = new URLSearchParams({ select: 'id,game_id,score,player_name,user_id,created_at', order: 'score.desc,created_at.asc', limit: String(limit) })
  if (game) q.set('game_id', `eq.${game}`)
  // since=YYYY-MM-DD: only results from that UTC day on (daily boards)
  const since = String(req.query?.since || '')
  if (/^\d{4}-\d{2}-\d{2}$/.test(since)) q.set('created_at', `gte.${since}T00:00:00Z`)

  const [r, statuses] = await Promise.all([
    fetch(`${base}/rest/v1/game_results?${q.toString()}`, { headers }),
    fetch(`${base}/rest/v1/games?select=id,status`, { headers }).catch(() => null),
  ])
  if (!r.ok) return res.status(500).json({ error: 'DB read failed' })
  const data = await r.json()
  let list = Array.isArray(data) ? data : []

  // A game the owner hid or archived keeps its old scores in the database but
  // is off the public board.
  try {
    const games = statuses?.ok ? await statuses.json() : null
    if (Array.isArray(games)) {
      const hidden = new Set(games.filter((g) => g && g.status && g.status !== 'published').map((g) => g.id))
      if (hidden.size) list = list.filter((x) => !hidden.has(x.game_id))
    }
  } catch {
    // A failed status read must not empty the board: keep the rows.
  }

  // Signed-in players are shown with their account name and photo
  const people = await profilesFor(base, headers, list)
  // Suspended accounts (also test accounts the owner hid) are off the public board.
  list = list.filter((x) => !(x.user_id && people[x.user_id]?.suspended))
  res.setHeader('Cache-Control', 'no-store')
  res.status(200).json({
    rows: list.map((x) => ({
      id: x.id,
      game: x.game_id,
      name: people[x.user_id]?.name || x.player_name || '',
      avatar: people[x.user_id]?.avatar || '',
      account: !!x.user_id,
      // same key the client uses for a signed-in player (currentIdentity), so "you" is matched by account
      playerKey: x.user_id ? 'u-' + x.user_id : null,
      score: Number(x.score) || 0,
      at: (x.created_at || '').slice(0, 10),
    })),
  })
}
