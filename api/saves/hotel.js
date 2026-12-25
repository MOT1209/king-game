// "The King Hotel" cloud save and leaderboard, one function so the project's function count grows by one.
//   GET  /api/saves/hotel            the signed-in player's save (one per account, max 64 KB)
//   PUT  /api/saves/hotel            replace it; the save with more play_time wins; also publishes the player's
//                                    best total earnings and fastest floor 1 to the board (best effort)
//   GET  /api/saves/hotel?board=1    public top 10 of both boards + the caller's rank when signed in
// Stored in the shared key/value store: save:hotel:<account id> and board:hotel. Guests have no account, so they get
// 401 on the save and the game keeps their save on the device only.
import { getAuthUser, serviceHeaders } from '../_lib/auth.js'
import { cors, clientIp, rateLimited, parseBody } from '../_lib/guard.js'
import { storeGet, storeUpdate } from '../_lib/store.js'
import { accountName, neutralName } from '../_lib/players.js'

export const MAX_SAVE_BYTES = 64 * 1024
// Numbers come from the player's own browser, so they are only checked for plausibility (see the report to the owner):
// a forged value inside these limits cannot be told from a real one.
export const MAX_EARN_PER_SECOND = 5000
export const MAX_EARNED = 2_000_000_000
export const MIN_FLOOR1_SECONDS = 60
const BOARD_KEY = 'board:hotel'
const BOARD_KEEP = 200 // players kept per board; the others are re-added by their next save if they qualify
const BOARD_TOP = 10
const REFRESH_FACTOR = 1.05 // a growing total is rewritten only after +5% (or 10 minutes) to keep writes rare
const REFRESH_MS = 10 * 60_000

const keyOf = (id) => `save:hotel:${id}`

/** The game's save is a plain JSON object with a version and the seconds played (what the conflict rule compares). */
function validSave(save) {
  if (!save || typeof save !== 'object' || Array.isArray(save)) return false
  if (!Number.isInteger(save.version) || save.version < 1) return false
  return Number.isFinite(save.play_time) && save.play_time >= 0
}

/** The two leaderboard numbers of a save, 0 when missing or implausible. */
export function boardNumbers(save) {
  const played = Number(save.play_time)
  const earned = Math.floor(Number(save.total_earned))
  const speed = Math.round(Number(save.floor1_time))
  return {
    earned: Number.isFinite(earned) && earned > 0 && earned <= MAX_EARNED && earned <= played * MAX_EARN_PER_SECOND + 1000 ? earned : 0,
    speed: Number.isFinite(speed) && speed >= MIN_FLOOR1_SECONDS && speed <= played + 1 ? speed : 0,
  }
}

/** Account name for the board, or null for a suspended account. Never the e-mail address. */
async function boardName(user) {
  const fallback = neutralName(user.id)
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return fallback
  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=suspended,display_name,username`, { headers })
    const prof = r.ok ? (await r.json())?.[0] : null
    if (prof?.suspended) return null
    return accountName(prof) || fallback
  } catch {
    return fallback
  }
}

const playersOf = (board) => (board && typeof board.players === 'object' && board.players ? board.players : {})
const readBoard = async () => playersOf(await storeGet(BOARD_KEY))

/** Players sorted for one board (earned: high first, speed: fast first), zero entries left out. */
function ranked(players, metric) {
  const list = Object.entries(players).filter(([, p]) => Number(p[metric]) > 0)
  const dir = metric === 'speed' ? 1 : -1
  list.sort((a, b) => dir * (a[1][metric] - b[1][metric]) || String(a[1].at).localeCompare(String(b[1].at)))
  return list
}

async function publishBoard(user, save) {
  const { earned, speed } = boardNumbers(save)
  if (!earned && !speed) return
  // the player's new row, or null when the stored one is good enough
  const nextRow = (cur) => {
    const nextEarned = Math.max(cur?.earned || 0, earned)
    const nextSpeed = cur?.speed && speed ? Math.min(cur.speed, speed) : cur?.speed || speed || 0
    if (cur && nextSpeed === (cur.speed || 0) && nextEarned < (cur.earned || 0) * REFRESH_FACTOR && Date.now() - Date.parse(cur.at) < REFRESH_MS) return null
    return { earned: nextEarned, speed: nextSpeed, at: new Date().toISOString() }
  }
  if (!nextRow((await readBoard())[user.id])) return
  const name = await boardName(user)
  if (!name) return
  await storeUpdate(BOARD_KEY, (board) => {
    const players = playersOf(board)
    const row = nextRow(players[user.id])
    return row ? { players: trimBoard({ ...players, [user.id]: { name, ...row } }, user.id) } : undefined
  })
}

/** Keeps the best players of both boards, and always the one who just played. */
function trimBoard(players, uid) {
  const keep = new Set([...ranked(players, 'earned').slice(0, BOARD_KEEP), ...ranked(players, 'speed').slice(0, BOARD_KEEP)].map(([id]) => id))
  keep.add(uid)
  return Object.fromEntries(Object.entries(players).filter(([id]) => keep.has(id)))
}

async function sendBoard(res, user) {
  let players
  try {
    players = await readBoard()
  } catch {
    return res.status(503).json({ error: 'Storage unavailable' })
  }
  const out = { signedIn: !!user, me: { earned: null, speed: null } }
  for (const metric of ['earned', 'speed']) {
    const list = ranked(players, metric)
    out[metric] = list.slice(0, BOARD_TOP).map(([id, p], i) => ({ rank: i + 1, name: p.name, value: p[metric], you: !!user && id === user.id }))
    const at = user ? list.findIndex(([id]) => id === user.id) : -1
    if (at >= 0) out.me[metric] = at + 1
  }
  res.setHeader('Cache-Control', 'no-store')
  return res.status(200).json(out)
}

export default async function handler(req, res) {
  if (cors(req, res, { methods: 'GET, PUT, OPTIONS' })) return
  if (rateLimited(`save-hotel:${clientIp(req)}`, 60, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  if (req.method !== 'GET' && req.method !== 'PUT') return res.status(405).json({ error: 'Method not allowed' })
  const user = await getAuthUser(req)
  if (req.method === 'GET' && req.query?.board) return sendBoard(res, user)
  if (!user) return res.status(401).json({ error: 'Unauthorized' })

  let stored
  try {
    stored = await storeGet(keyOf(user.id))
  } catch {
    return res.status(503).json({ error: 'Storage unavailable' })
  }

  if (req.method === 'GET') {
    return res.status(200).json({ save: stored?.save ?? null, updatedAt: stored?.updatedAt ?? null })
  }

  const save = parseBody(req).save
  if (!validSave(save)) return res.status(400).json({ error: 'Invalid save' })
  if (Buffer.byteLength(JSON.stringify(save)) > MAX_SAVE_BYTES) return res.status(413).json({ error: 'Save too large' })
  // Same rule as the game: the save with more play time wins, so an old tab can never overwrite newer progress.
  let newer = null
  try {
    await storeUpdate(keyOf(user.id), (now) => {
      newer = now?.save && Number(now.save.play_time) > save.play_time ? now.save : null
      return newer ? undefined : { save, updatedAt: new Date().toISOString() }
    })
  } catch {
    return res.status(503).json({ error: 'Storage unavailable' })
  }
  if (newer) return res.status(409).json({ error: 'A newer save exists', save: newer })
  try {
    await publishBoard(user, save)
  } catch {} // the board is best effort: a failed write must not fail the save
  return res.status(200).json({ ok: true })
}
