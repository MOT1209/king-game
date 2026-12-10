// Game ids accepted by the score / play / leaderboard endpoints.
//   - built-in games: fixed ids that match the frontend routes
//   - community games: 'g:<library id>', valid only while the game is published
//     in the shared 'library' collection (approved in the developer studio).
import { storeGet } from './store.js'

export const BUILTIN = new Set(['moto', 'minecraft', 'kingcraft', 'farm', 'arena', 'star', 'moto-daily'])
// Built-in ids added after the seed migration: their public.games row is created on first play.
const LATE_BUILTIN = { 'moto-daily': 'Bike Racing — daily track', kingcraft: 'King Craft' }
const COMMUNITY_RE = /^g:[A-Za-z0-9_-]{1,64}$/

/** Cheap shape check, no I/O. */
export function isGameIdShape(id) {
  return BUILTIN.has(id) || COMMUNITY_RE.test(id)
}

/** Returns { id, title, community } for a playable game, or null. */
export async function resolveGame(id) {
  if (BUILTIN.has(id)) return { id, title: LATE_BUILTIN[id] || id, community: false, ensure: id in LATE_BUILTIN }
  if (!COMMUNITY_RE.test(id)) return null
  try {
    const rows = await storeGet('kg:col:library')
    const row = Array.isArray(rows) ? rows.find((r) => r && r.id === id.slice(2)) : null
    if (!row) return null
    return { id, title: String(row.name || id).slice(0, 80), community: true }
  } catch {
    return null
  }
}

/**
 * game_results / game_plays reference public.games(id): a community game gets
 * its row the first time it is played. Existing rows are left untouched.
 */
export async function ensureGameRow(base, headers, game) {
  if (!game.community && !game.ensure) return true
  try {
    const r = await fetch(`${base}/rest/v1/games?on_conflict=id`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({ id: game.id, title: game.title, slug: game.id, category: game.community ? 'community' : 'race', status: 'published' }),
    })
    return r.ok
  } catch {
    return false
  }
}
