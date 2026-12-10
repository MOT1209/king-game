// Game ids accepted by the score / play / leaderboard endpoints.
//   - built-in games: fixed ids that match the frontend routes
//   - community games: 'g:<library id>', valid only while the game is published
//     in the shared 'library' collection (approved in the developer studio).
//
// The owner can hide or archive a game in the dashboard. That status lives in
// public.games and is enforced here, on the server: a hidden game cannot be
// played, does not count plays and takes no new scores.
import { storeGet } from './store.js'
import { ALL_GAMES, GAME_CATALOG, gameById } from './catalog.js'

// معرّفات الألعاب وأسماؤها تأتي من الكتالوج الواحد (catalog.js) لا من نسخة هنا
export const BUILTIN = new Set(ALL_GAMES.map((g) => g.id))

/** Title a public.games row gets when it has to be created for a built-in game. */
export const BUILTIN_TITLES = Object.fromEntries(ALL_GAMES.map((g) => [g.id, g.title.en]))

/** Built-in games that have a card in the site library: the dashboard lists these. */
export const SITE_GAMES = GAME_CATALOG.map((g) => g.id)

// Built-in ids that are created on first play instead of by the seed migration.
const ENSURE_ON_PLAY = new Set(ALL_GAMES.filter((g) => g.ensure).map((g) => g.id))
const COMMUNITY_RE = /^g:[A-Za-z0-9_-]{1,64}$/

/** Cheap shape check, no I/O. */
export function isGameIdShape(id) {
  return BUILTIN.has(id) || COMMUNITY_RE.test(id)
}

/**
 * 'published' | 'draft' | 'archived', or null when there is no row yet.
 * A failed read also answers null: the database being unreachable must not
 * make every game look hidden.
 */
async function gameStatus(id) {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/games?id=eq.${encodeURIComponent(id)}&select=status`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    })
    if (!r.ok) return null
    const rows = await r.json()
    return rows?.[0]?.status || null
  } catch {
    return null
  }
}

/** Returns { id, title, community } for a playable game, or null (unknown or hidden). */
export async function resolveGame(id) {
  if (!isGameIdShape(id)) return null
  const status = await gameStatus(id)
  if (status && status !== 'published') return null
  if (BUILTIN.has(id)) {
    const g = gameById(id)
    return { id, title: (g && g.title.en) || id, community: false, ensure: (g && g.ensure) || false }
  }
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
 * its row the first time it is played. Existing rows are left untouched, so a
 * status the owner set is never reset by a play.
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
