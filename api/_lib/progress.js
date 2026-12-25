// A signed-in player's statistics and achievements, computed from the results in
// the database. Unlocked achievements are kept in the key/value store
// (ach:<account id>), so one that was earned stays after somebody takes the lead.
import { storeGet, storeUpdate } from './store.js'
import { readBoards } from './boards.js'
import { SITE_GAMES } from './games.js'
import { ACHIEVEMENTS, isEarned, standingStats, longestStreak } from '../../shared/achievements.js'
import { hasBoard } from '../../shared/scoreRules.js'

const PAGE = 1000
const MAX_PAGES = 10
const RECENT = 10
const keyOf = (uid) => `ach:${uid}`

async function history(base, headers, uid) {
  const rows = []
  for (let p = 0; p < MAX_PAGES; p++) {
    const r = await fetch(`${base}/rest/v1/game_results?user_id=eq.${uid}&select=id,game_id,score,created_at&order=created_at.desc,id.asc&limit=${PAGE}&offset=${p * PAGE}`, { headers })
    if (!r.ok) throw new Error(`history ${r.status}`)
    const part = await r.json()
    rows.push(...part)
    if (part.length < PAGE) break
  }
  return rows
}

async function hiddenGames(base, headers) {
  const r = await fetch(`${base}/rest/v1/games?status=neq.published&select=id`, { headers })
  if (!r.ok) throw new Error(`games ${r.status}`)
  return new Set((await r.json()).map((g) => g.id))
}

/**
 * Statistics + achievements of one account. New unlocks are stored, each once:
 * `unlocked` lists only those that this very call stored. `resultId`: the result
 * that led here, so that removing a forged result also removes what it unlocked.
 */
export async function playerProgress(base, headers, uid, resultId = null) {
  const [rows, hidden] = await Promise.all([history(base, headers, uid), hiddenGames(base, headers)])
  const games = SITE_GAMES.filter((g) => hasBoard(g) && !hidden.has(g))
  const seen = new Set(rows.map((r) => r.game_id))
  const boards = await readBoards(base, headers, games.filter((g) => seen.has(g)), { limit: 1, uid })
  const standing = {}
  for (const [g, b] of Object.entries(boards)) if (b.mine) standing[g] = { rank: b.mine.rank, score: b.mine.score, of: b.total }
  const stats = {
    ...standingStats(standing, games.length),
    rounds: rows.length,
    streak: longestStreak(rows.map((r) => String(r.created_at).slice(0, 10))),
    flag: standing.flag?.score || 0,
  }
  const earned = ACHIEVEMENTS.filter((a) => isEarned(a, stats)).map((a) => a.key)

  let got = (await storeGet(keyOf(uid)))?.got || {}
  let unlocked = []
  if (earned.some((k) => !got[k])) {
    const at = new Date().toISOString()
    await storeUpdate(keyOf(uid), (row) => {
      got = { ...(row?.got || {}) }
      unlocked = earned.filter((k) => !got[k]) // another request may have stored some meanwhile
      if (!unlocked.length) return undefined
      for (const k of unlocked) got[k] = { at, by: resultId }
      return { v: 1, got }
    })
  }
  return {
    stats,
    standing,
    recent: rows.slice(0, RECENT).map((r) => ({ id: r.id, game: r.game_id, score: r.score, at: r.created_at })),
    achievements: ACHIEVEMENTS.map((a) => ({ key: a.key, at: got[a.key]?.at || null, progress: a.progress(stats) })),
    unlocked,
  }
}

/** A result was removed as forged: take back the achievements it unlocked. They return if still deserved. */
export async function revokeUnlocks(uid, resultId) {
  await storeUpdate(keyOf(uid), (row) => {
    const keep = Object.entries(row?.got || {}).filter(([, v]) => v.by !== resultId)
    return row && keep.length < Object.keys(row.got).length ? { ...row, got: Object.fromEntries(keep) } : undefined
  })
}
