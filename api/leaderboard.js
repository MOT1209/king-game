import { getAuthUser, serviceHeaders } from './_lib/auth.js'
import { isGameIdShape } from './_lib/games.js'
import { profilesFor } from './_lib/players.js'
import { readBoards } from './_lib/boards.js'
import { clientIp, rateLimited } from './_lib/guard.js'

const MAX_GAMES = 60
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

const view = (x, people) => ({
  id: x.id,
  game: x.game_id,
  name: people[x.user_id]?.name || x.player_name || '',
  avatar: people[x.user_id]?.avatar || '',
  account: !!x.user_id,
  // same key the client uses for a signed-in player (currentIdentity), so "you" is matched by account
  playerKey: x.user_id ? 'u-' + x.user_id : null,
  score: Number(x.score) || 0,
  at: (x.created_at || '').slice(0, 10),
  ...(x.rank ? { rank: x.rank } : {}),
})

/**
 * Ranked boards, one row per player:
 *   ?best=1&game=<id>        { rows, total, me }
 *   ?best=1&games=<id>,<id>  { boards: { [id]: { rows, total, me } } }
 * with since, limit and offset. `me`: the signed-in caller's own row, also when it is not on this page.
 */
async function bestBoards(req, res, base, headers, games, single, since, limit) {
  const offset = Math.min(100_000, Math.max(0, Math.floor(Number(req.query?.offset)) || 0))
  res.setHeader('Cache-Control', 'no-store')
  try {
    const user = await getAuthUser(req)
    const statuses = await fetch(`${base}/rest/v1/games?status=neq.published&select=id`, { headers })
    const hidden = new Set(statuses.ok ? (await statuses.json()).map((g) => g.id) : [])
    const boards = await readBoards(base, headers, games.filter((g) => !hidden.has(g)), { since, limit, offset, uid: user?.id || null })
    const people = await profilesFor(base, headers, Object.values(boards).flatMap((b) => (b.mine ? [...b.rows, b.mine] : b.rows)))
    const out = {}
    for (const g of games) {
      const b = boards[g] || { rows: [], total: 0, mine: null }
      out[g] = { rows: b.rows.map((x) => view(x, people)), total: b.total, me: b.mine ? view(b.mine, people) : null }
    }
    return res.status(200).json(single ? out[games[0]] : { boards: out })
  } catch (e) {
    console.error('leaderboard:', e)
    return res.status(500).json({ error: 'DB read failed' })
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  // Without PROXY_KEY every player behind the Worker shares one address, and a limit would hit all of them.
  if (process.env.PROXY_KEY && rateLimited(`board:${clientIp(req)}`, 240, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  const game = String(req.query?.game || '')
  const limit = Math.min(200, Math.max(1, Math.floor(Number(req.query?.limit)) || 50))
  if (game && !isGameIdShape(game)) return res.status(400).json({ error: 'Invalid game id' })

  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return res.status(200).json({ rows: [] })
  const base = url.replace(/\/$/, '')

  // since=YYYY-MM-DD: only results from that UTC day on (daily boards)
  const asked = String(req.query?.since || '')
  const since = ISO_DAY.test(asked) && !Number.isNaN(Date.parse(asked)) ? asked : ''

  if (req.query?.best) {
    const games = game ? [game] : [...new Set(String(req.query?.games || '').split(',').filter(Boolean))]
    if (!games.length || games.length > MAX_GAMES || !games.every(isGameIdShape)) return res.status(400).json({ error: 'Invalid game id' })
    return bestBoards(req, res, base, headers, games, !!game, since, limit)
  }

  const q = new URLSearchParams({ select: 'id,game_id,score,player_name,user_id,created_at', order: 'score.desc,created_at.asc,id.asc', limit: String(limit) })
  if (game) q.set('game_id', `eq.${game}`)
  if (since) q.set('created_at', `gte.${since}T00:00:00Z`)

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
    rows: list.map((x) => view(x, people)),
  })
}
