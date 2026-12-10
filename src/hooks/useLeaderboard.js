import { useEffect, useMemo, useState } from 'react'
import { auth } from '../lib/auth'
import { fetchLeaderboard, recordScore } from '../lib/backend'

export const LB_COLLECTION = 'game_results'
const NAME_KEY = 'king:playerName'
const ID_KEY = 'king:playerId'
const TAB_KEY = 'king:lbTab'
export const MAX_SCORE = 1000000

function read(key) {
  try {
    return localStorage.getItem(key) || ''
  } catch {
    return ''
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {}
}

export function getPlayerId() {
  const saved = read(ID_KEY)
  if (/^[A-Za-z0-9_-]{6,}$/.test(saved)) return saved
  let id = ''
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) id = 'p-' + crypto.randomUUID()
  } catch {}
  if (!id) id = 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
  write(ID_KEY, id)
  return id
}

export function currentIdentity() {
  const user = auth.getCurrentUser()
  if (user && user.id && !String(user.id).startsWith('guest:')) {
    return { key: 'u-' + user.id, signedIn: true, name: String(user.displayName || '').trim().slice(0, 18), email: user.email || '' }
  }
  return { key: getPlayerId(), signedIn: false, name: '', email: '' }
}

export function defaultPlayerName() {
  const tail = getPlayerId().replace(/[^a-z0-9]/gi, '').slice(-4).toUpperCase() || 'KING'
  return 'لاعب-' + tail
}
export function getPlayerName() {
  return read(NAME_KEY)
}
export function rememberPlayerName(name) {
  const clean = String(name || '').trim().slice(0, 18)
  if (clean) write(NAME_KEY, clean)
  return clean
}
export function ensurePlayerName() {
  const saved = getPlayerName().trim()
  if (saved) return saved
  const identity = currentIdentity()
  const generated = identity.name || defaultPlayerName()
  write(NAME_KEY, generated)
  return generated
}
export function openLeaderboardFor(game) {
  if (game) write(TAB_KEY, game)
}
export function preferredBoardTab() {
  return read(TAB_KEY)
}

export async function submitScore(game, score, name, meta = null) {
  const value = Math.round(Number(score) || 0)
  if (!game || !Number.isFinite(value) || value <= 0 || value > MAX_SCORE) return null
  const player = rememberPlayerName(name) || ensurePlayerName()
  openLeaderboardFor(game)
  try {
    return await recordScore(game, value, player, meta)
  } catch {
    return null
  }
}

export function isMyRow(row, playerKey, playerName) {
  if (!row) return false
  if (row.playerKey && playerKey) return row.playerKey === playerKey
  return !!playerName && row.name === playerName
}

export function useLeaderboard(game = null, limit = 200, since = '') {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    let alive = true
    setLoading(true)
    fetchLeaderboard(game, limit, since)
      .then((list) => {
        if (!alive) return
        setRows(Array.isArray(list) ? list : [])
        setError(null)
      })
      .catch((e) => {
        if (alive) setError(e)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [game, limit, since])
  const sorted = useMemo(
    () =>
      rows
        .filter((r) => r && typeof r === 'object')
        .filter((r) => (game ? r.game === game : true))
        .map((r) => ({ id: r.id, game: r.game, name: r.name || '', playerKey: r.playerKey || null, score: Number(r.score) || 0, at: r.at || '' }))
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score),
    [rows, game],
  )
  return { rows: sorted, loading, error }
}
