/**
 * Scores that could not reach the server.
 *
 * The best unsent score of each game waits in localStorage and is sent again the
 * next time that game opens (the server needs a fresh play token). No imports, so
 * the rules can be tested without a browser.
 */
const KEY = 'king:pendingScores'
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

/** Wait before each try: the server measures play time and checks the score against it. */
export const RETRY_DELAYS = [8_000, 60_000, 300_000]

function readAll(store) {
  try {
    const map = JSON.parse(store.getItem(KEY) || '{}')
    return map && typeof map === 'object' && !Array.isArray(map) ? map : {}
  } catch {
    return {}
  }
}

function writeAll(store, map) {
  try {
    store.setItem(KEY, JSON.stringify(map))
    return true
  } catch {
    return false
  }
}

/** True when a later try can succeed: no connection, a busy server, or a play session problem. */
export function canRetry(err) {
  const status = Number(err && err.status) || 0
  if (!status || status === 408 || status === 429 || status >= 500) return true
  return status === 400 && /play session|not plausible/i.test(String((err && err.message) || ''))
}

/** Keeps the best unsent score per game. Returns false when it could not be stored. */
export function queueScore(store, entry) {
  const map = readAll(store)
  const prev = map[entry.game]
  if (prev && prev.owner === entry.owner && prev.score >= entry.score && !isStale(prev, entry.at)) return true
  map[entry.game] = entry
  return writeAll(store, map)
}

export function dropPending(store, game) {
  const map = readAll(store)
  if (!(game in map)) return
  delete map[game]
  writeAll(store, map)
}

const utcDay = (ms) => new Date(ms).toISOString().slice(0, 10)

function isStale(entry, now) {
  const at = Number(entry.at)
  if (!Number.isFinite(at) || now - at > MAX_AGE_MS) return true
  // A daily board is dated by the server: yesterday's run must not land on today's board.
  return String(entry.game).endsWith('-daily') && utcDay(at) !== utcDay(now)
}

/** The waiting score of a game for this player, or null. Expired ones are removed. */
export function pendingFor(store, game, owner, now = Date.now()) {
  const entry = readAll(store)[game]
  if (!entry) return null
  if (isStale(entry, now)) {
    dropPending(store, game)
    return null
  }
  return entry.owner === owner ? entry : null
}

/** Dictionary key that tells the player what really happened to the score. */
export function scoreNoticeKey(row) {
  if (row && row.status === 'sent') return 'play.scoreSaved'
  return row && row.status === 'pending' ? 'play.scorePending' : 'play.scoreLocal'
}
