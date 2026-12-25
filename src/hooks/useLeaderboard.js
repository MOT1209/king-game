import { useEffect, useMemo, useRef, useState } from 'react'
import { auth } from '../lib/auth'
import { fetchBoards, fetchLeaderboard, recordScore } from '../lib/backend'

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

/** A counter that ticks every `ms` while the page is visible (live boards). */
export function useLiveTick(ms = 20000) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!ms) return undefined
    const bump = () => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') setTick((n) => n + 1)
    }
    const id = setInterval(bump, ms)
    const onVis = () => document.visibilityState === 'visible' && bump()
    document.addEventListener('visibilitychange', onVis)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [ms])
  return tick
}

/** since=YYYY-MM-DD for a period: 'today', 'week' (7 days), 'month' (from the 1st), or '' (all time). UTC, like the server. */
export function sinceFor(period) {
  if (period === 'today') return new Date().toISOString().slice(0, 10)
  if (period === 'week') return new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10)
  if (period === 'month') return new Date().toISOString().slice(0, 8) + '01'
  return ''
}

/**
 * One game: one row per player, best first. `total`: players on the board; `mine`: { rank, score } of the
 * signed-in account, also when it is below `limit`. Without a game: the highest results of all games, every one of them.
 */
export function useLeaderboard(game = null, limit = 200, since = '', tick = 0) {
  const [rows, setRows] = useState([])
  const [info, setInfo] = useState({ total: 0, me: null })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [updatedAt, setUpdatedAt] = useState(0)
  const lastKey = useRef('')
  useEffect(() => {
    let alive = true
    const key = `${game}|${since}`
    // a live refresh keeps the list on screen; a new game or period shows loading
    if (lastKey.current !== key) {
      lastKey.current = key
      setRows([])
      setInfo({ total: 0, me: null })
      setLoading(true)
    }
    const read = game
      ? fetchBoards([game], limit, since).then((b) => b[game])
      : fetchLeaderboard(null, limit, since).then((list) => ({ rows: list, total: 0, me: null }))
    read
      .then((b) => {
        if (!alive) return
        setRows(Array.isArray(b.rows) ? b.rows : [])
        setInfo({ total: b.total || 0, me: b.me || null })
        setError(null)
        setUpdatedAt(Date.now())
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
  }, [game, limit, since, tick])
  const sorted = useMemo(
    () =>
      rows
        .filter((r) => r && typeof r === 'object')
        .filter((r) => (game ? r.game === game : true))
        .map((r) => ({ id: r.id, game: r.game, name: r.name || '', avatar: r.avatar || '', account: !!(r.account || r.playerKey), playerKey: r.playerKey || null, score: Number(r.score) || 0, at: r.at || '' }))
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score),
    [rows, game],
  )
  return { rows: sorted, total: info.total, mine: info.me, loading, error, updatedAt }
}

/** Who a row belongs to: the account if there is one, else the typed name. */
export function rowOwner(r) {
  return r.playerKey || 'n:' + String(r.name || '').trim().toLowerCase()
}

/** Keep each player's best row only (rows must already be sorted high → low). */
export function bestPerPlayer(rows) {
  const seen = new Set()
  const out = []
  for (const r of rows) {
    const k = rowOwner(r)
    if (seen.has(k)) continue
    seen.add(k)
    out.push(r)
  }
  return out
}

/**
 * All games at once, each with its own list, so a game with small numbers
 * (farm) is not pushed out by a game with big ones (bike racing).
 * places: { [game]: { total, me } }, see useLeaderboard.
 */
export function useAllBoards(gameKeys, perGame = 60, since = '', tick = 0) {
  const [boards, setBoards] = useState({})
  const [places, setPlaces] = useState({})
  const [loading, setLoading] = useState(true)
  const keyList = gameKeys.join(',')
  const lastKey = useRef('')
  useEffect(() => {
    let alive = true
    const key = `${keyList}|${perGame}|${since}`
    if (lastKey.current !== key) {
      lastKey.current = key
      setBoards({})
      setPlaces({})
      setLoading(true)
    }
    const games = keyList.split(',').filter(Boolean)
    if (!games.length) return undefined // the library is not loaded yet
    fetchBoards(games, perGame, since)
      .then((all) => {
        if (!alive) return
        const out = {}
        const where = {}
        for (const g of games) {
          const rows = (all[g]?.rows || [])
            .filter((r) => r && r.game === g && Number(r.score) > 0)
            .map((r) => ({ id: r.id, game: g, name: r.name || '', avatar: r.avatar || '', account: !!(r.account || r.playerKey), playerKey: r.playerKey || null, score: Number(r.score) || 0, at: r.at || '' }))
            .sort((a, b) => b.score - a.score)
          out[g] = bestPerPlayer(rows)
          where[g] = { total: Math.max(all[g]?.total || 0, out[g].length), me: all[g]?.me || null }
        }
        setBoards(out)
        setPlaces(where)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [keyList, perGame, since, tick])
  return { boards, places, loading }
}
