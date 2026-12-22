/**
 * KING GAME independent backend adapter.
 * Priority: Vercel API (/api/*) -> Supabase direct read -> local fallback.
 * Never trusts frontend user IDs; server verifies the Supabase JWT.
 */
import { getSupabase, supabaseConfigured } from './supabaseClient'
import { auth } from './auth'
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
    throw new Error(`API ${path} failed (${res.status}): ${text.slice(0, 200)}`)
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

export async function recordScore(game, score, playerName, meta = null) {
  const value = Math.round(Number(score) || 0)
  if (!game || !Number.isFinite(value) || value <= 0 || value > MAX_SCORE) return null
  const name = String(playerName || '').trim().slice(0, 18) || 'Player'
  const payload = { game, score: value, playerName: name, token: playTokens.get(game) || null, ...(meta ? { meta } : {}) }
  try {
    return await apiFetch('/api/scores', { method: 'POST', body: payload })
  } catch {
    // Local fallback so gameplay never blocks.
    try {
      const raw = JSON.parse(localStorage.getItem('king:scores') || '[]')
      const list = Array.isArray(raw) ? raw : []
      const row = { id: `local-${Date.now()}`, game, name, score: value, at: new Date().toISOString().slice(0, 10) }
      list.push(row)
      localStorage.setItem('king:scores', JSON.stringify(list.slice(-500)))
      return row
    } catch {
      return null
    }
  }
}

export async function bumpPlayCount(key) {
  if (!key) return
  try {
    const r = await apiFetch('/api/games-play', { method: 'POST', body: { game: key } })
    if (r?.token) playTokens.set(key, r.token)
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
