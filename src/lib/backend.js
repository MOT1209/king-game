/**
 * KING GAME independent backend adapter.
 * Priority: Vercel API (/api/*) -> Supabase direct read -> local fallback.
 * Never trusts frontend user IDs; server verifies the Supabase JWT.
 */
import { getSupabase, supabaseConfigured } from './supabaseClient'
import { auth } from './auth'
import { RETRY_DELAYS, canRetry, queueScore, pendingFor, dropPending } from './pendingScores'
import { mergeScoreRows } from './scoreRows'

async function apiFetch(path, { method = 'GET', body } = {}) {
  const token = await auth.getToken().catch(() => null)
  const res = await fetch(path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw Object.assign(new Error(`API ${path} failed (${res.status}): ${text.slice(0, 200)}`), { status: res.status })
  }
  return res.json()
}

function localScores(game) {
  try {
    const raw = JSON.parse(localStorage.getItem('king:scores') || '[]')
    const list = Array.isArray(raw) ? raw : []
    return game ? list.filter((r) => r.game === game) : list
  } catch {
    return []
  }
}

/** Reads boards with one row per player: { [game]: { rows, total, me } }. `me` is the account's own place. */
export async function fetchBoards(games, limit = 60, since = '') {
  const own = (g, rows) => mergeScoreRows(rows, localScores(g), { game: g, since, limit })
  try {
    const q = new URLSearchParams({ best: '1', games: games.join(','), limit: String(limit) })
    if (since) q.set('since', since)
    const data = await apiFetch(`/api/leaderboard?${q.toString()}`)
    if (data?.boards) return Object.fromEntries(games.map((g) => [g, { ...data.boards[g], rows: own(g, data.boards[g]?.rows) }]))
  } catch {}
  const lists = await Promise.all(games.map((g) => fetchLeaderboard(g, limit, since).catch(() => [])))
  return Object.fromEntries(games.map((g, i) => [g, { rows: lists[i], total: 0, me: null }]))
}

/** The signed-in player's statistics, recent results and achievements, or null. */
export async function fetchProgress() {
  try {
    const data = await apiFetch('/api/profile?view=progress')
    return Array.isArray(data?.achievements) ? data : null
  } catch {
    return null
  }
}

/** Tells the page which achievements this score unlocked (UnlockToast shows them). */
function announce(saved) {
  if (saved?.unlocked?.length) window.dispatchEvent(new CustomEvent('king:unlocked', { detail: saved.unlocked }))
}

/** One id per finished round: the server records a round once, however often it is sent. */
function newRunId() {
  try {
    return crypto.randomUUID()
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
  }
}

export async function fetchLeaderboard(game = null, limit = 100, since = '') {
  // 1) Vercel API (server-validated, RLS-safe)
  try {
    const q = new URLSearchParams()
    if (game) q.set('game', game)
    if (since) q.set('since', since)
    q.set('limit', String(limit))
    const data = await apiFetch(`/api/leaderboard?${q.toString()}`)
    if (Array.isArray(data?.rows)) return mergeScoreRows(data.rows, localScores(game), { game, since, limit })
  } catch {}
  // 2) Supabase direct (public read policy)
  try {
    if (supabaseConfigured()) {
      const sb = getSupabase()
      let query = sb.from('game_results').select('id,game_id,score,player_name,user_id,created_at').order('score', { ascending: false }).limit(limit)
      if (game) query = query.eq('game_id', game)
      if (since) query = query.gte('created_at', since + 'T00:00:00Z')
      const { data } = await query
      if (Array.isArray(data)) {
        const rows = data.map((r) => ({ id: r.id, game: r.game_id, name: r.player_name || '', playerKey: r.user_id ? 'u-' + r.user_id : null, score: Number(r.score) || 0, at: (r.created_at || '').slice(0, 10) }))
        return mergeScoreRows(rows, localScores(game), { game, since, limit })
      }
    }
  } catch {}
  // 3) Local fallback (offline)
  return mergeScoreRows([], localScores(game), { game, since, limit })
}

const MAX_SCORE = 1000000

// Signed play-session tokens: issued by /api/games-play when a game opens,
// required by /api/scores. Kept per game, in memory.
const playTokens = new Map()
const retryTimers = new Map()

/** Whose score it is: the account id, or '' for a guest. */
function scoreOwner() {
  const user = auth.getCurrentUser()
  return user && user.id && !String(user.id).startsWith('guest:') ? String(user.id) : ''
}

function forgetLocalRow(id) {
  try {
    const list = JSON.parse(localStorage.getItem('king:scores') || '[]')
    if (id && Array.isArray(list)) localStorage.setItem('king:scores', JSON.stringify(list.filter((r) => r.id !== id)))
  } catch {}
}

/** Sends a score left over from an earlier visit, once this play session is old enough for the server. */
function retryPending(game, step = 0) {
  clearTimeout(retryTimers.get(game))
  if (step >= RETRY_DELAYS.length || typeof localStorage === 'undefined') return
  const wait = RETRY_DELAYS[step] - (RETRY_DELAYS[step - 1] || 0)
  retryTimers.set(
    game,
    setTimeout(async () => {
      try {
        await auth.getToken().catch(() => null) // restores the session, so the owner is known
        const entry = pendingFor(localStorage, game, scoreOwner())
        if (!entry) return
        const { score, name, meta, runId } = entry
        const saved = await apiFetch('/api/scores', { method: 'POST', body: { game, score, runId, playerName: name, token: playTokens.get(game) || null, ...(meta ? { meta } : {}) } })
        dropPending(localStorage, game)
        forgetLocalRow(entry.localId)
        announce(saved)
      } catch (err) {
        if (canRetry(err)) retryPending(game, step + 1)
        else dropPending(localStorage, game)
      }
    }, wait),
  )
}

/** Returns the saved row with status: 'sent' | 'pending' (sent again later) | 'local' (this device only). */
export async function recordScore(game, score, playerName, meta = null) {
  const value = Math.round(Number(score) || 0)
  if (!game || !Number.isFinite(value) || value <= 0 || value > MAX_SCORE) return null
  const name = String(playerName || '').trim().slice(0, 18) || 'Player'
  const runId = newRunId()
  const payload = { game, score: value, runId, playerName: name, token: playTokens.get(game) || null, ...(meta ? { meta } : {}) }
  try {
    const saved = await apiFetch('/api/scores', { method: 'POST', body: payload })
    announce(saved)
    return { ...saved, status: saved && saved.offline ? 'local' : 'sent' }
  } catch (err) {
    // Local fallback so gameplay never blocks.
    try {
      const raw = JSON.parse(localStorage.getItem('king:scores') || '[]')
      const list = Array.isArray(raw) ? raw : []
      const row = { id: `local-${Date.now()}`, game, name, score: value, at: new Date().toISOString().slice(0, 10) }
      list.push(row)
      localStorage.setItem('king:scores', JSON.stringify(list.slice(-500)))
      const queued = canRetry(err) && queueScore(localStorage, { game, score: value, name, meta, runId, owner: scoreOwner(), localId: row.id, at: Date.now() })
      return { ...row, status: queued ? 'pending' : 'local' }
    } catch {
      return null
    }
  }
}

export async function bumpPlayCount(key) {
  if (!key) return
  try {
    const r = await apiFetch('/api/games-play', { method: 'POST', body: { game: key } })
    if (r?.token) {
      playTokens.set(key, r.token)
      retryPending(key)
    }
  } catch {
    try {
      const raw = JSON.parse(localStorage.getItem('king:plays') || '{}')
      raw[key] = (Number(raw[key]) || 0) + 1
      localStorage.setItem('king:plays', JSON.stringify(raw))
    } catch {}
  }
}

export function readLocalPlays() {
  try {
    return JSON.parse(localStorage.getItem('king:plays') || '{}')
  } catch {
    return {}
  }
}
