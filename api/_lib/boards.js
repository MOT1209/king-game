// Ranked boards: the best result of each player, per game.
//
// A player is the account, or for a guest the typed name. Order: score, then who
// reached it first, then the id, so equal scores always come in the same order.
// Suspended accounts are left out before ranks are counted.
//
// The database function kg_best_scores (migration 0006) does the work. Until it is
// installed the same result is computed here from the raw rows.
const PAGE = 1000
const MAX_PAGES = 10 // per game, without the database function
const RECHECK_MS = 10 * 60_000
const fn = globalThis.__KG_BOARD_FN || (globalThis.__KG_BOARD_FN = { missingAt: 0 })

export const ownerOf = (r) => (r.user_id ? r.user_id : 'n:' + String(r.player_name || '').trim().toLowerCase())

/** Raw rows (any order) -> best row per player, ranked. */
export function rankPlayers(rows, suspended = new Set()) {
  const sorted = rows
    .filter((r) => !(r.user_id && suspended.has(r.user_id)))
    .sort((a, b) => b.score - a.score || Date.parse(a.created_at) - Date.parse(b.created_at) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
  const seen = new Set()
  const out = []
  for (const r of sorted) {
    const k = ownerOf(r)
    if (seen.has(k)) continue
    seen.add(k)
    out.push({ ...r, rank: out.length + 1 })
  }
  return out
}

async function get(base, headers, path) {
  const r = await fetch(`${base}/rest/v1/${path}`, { headers })
  if (!r.ok) throw new Error(`boards ${r.status}`)
  const list = await r.json()
  return Array.isArray(list) ? list : []
}

async function allRows(base, headers, game, since) {
  const q = new URLSearchParams({ select: 'id,game_id,score,player_name,user_id,created_at', game_id: `eq.${game}`, order: 'score.desc,created_at.asc,id.asc' })
  if (since) q.set('created_at', `gte.${since}T00:00:00Z`)
  const rows = []
  for (let p = 0; p < MAX_PAGES; p++) {
    const part = await get(base, headers, `game_results?${q}&limit=${PAGE}&offset=${p * PAGE}`)
    rows.push(...part)
    if (part.length < PAGE) break
  }
  return rows
}

/** { [game]: { total, rows, mine } }: rows offset+1..offset+limit, and the row of account `uid` wherever it is. */
export async function readBoards(base, headers, games, { since = '', limit = 50, offset = 0, uid = null } = {}) {
  const out = Object.fromEntries(games.map((g) => [g, { total: 0, rows: [], mine: null }]))
  if (!games.length) return out
  if (Date.now() - fn.missingAt > RECHECK_MS) {
    const r = await fetch(`${base}/rest/v1/rpc/kg_best_scores`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ p_games: games, p_since: since ? `${since}T00:00:00Z` : null, p_limit: limit, p_offset: offset, p_user: uid }),
    })
    if (r.ok) {
      for (const { total, rank, ...row } of (await r.json()) || []) {
        const b = out[row.game_id]
        const ranked = { ...row, rank: Number(rank) }
        b.total = Number(total)
        if (ranked.rank > offset && ranked.rank <= offset + limit) b.rows.push(ranked)
        if (uid && row.user_id === uid) b.mine = ranked
      }
      for (const b of Object.values(out)) b.rows.sort((a, c) => a.rank - c.rank)
      return out
    }
    if (r.status !== 404) throw new Error(`boards ${r.status}`)
    fn.missingAt = Date.now()
  }
  const [suspended, ...lists] = await Promise.all([
    get(base, headers, 'profiles?suspended=is.true&select=id').then((l) => new Set(l.map((p) => p.id))),
    ...games.map((g) => allRows(base, headers, g, since)),
  ])
  games.forEach((g, i) => {
    const ranked = rankPlayers(lists[i], suspended)
    out[g] = { total: ranked.length, rows: ranked.slice(offset, offset + limit), mine: (uid && ranked.find((r) => r.user_id === uid)) || null }
  })
  return out
}
