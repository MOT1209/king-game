// The games with a cloud save, shared by the browser and the API: what a save
// looks like and how big it may be. Progress only: a phone keeps its own volume,
// language and graphics settings. The King Hotel has its own save (hotelSave.js).

const KB = 1024
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
const count = (v) => Number.isFinite(v) && v >= 0 && v <= 1e12

/** A copy of storage entries: { v: 1, ls: { key: text }, idb?: { key: text } }. */
function bundle(lsKeys, idbKey = null) {
  return (s) => {
    if (s.v !== 1 || !isObj(s.ls)) return false
    if (!Object.entries(s.ls).every(([k, v]) => lsKeys.includes(k) && typeof v === 'string')) return false
    if (s.idb === undefined) return true
    return !!idbKey && isObj(s.idb) && Object.entries(s.idb).every(([k, v]) => idbKey.test(k) && typeof v === 'string')
  }
}

export const LS_KEYS = {
  snake: ['snakeio.best.v1'],
  flag: ['flagGameHighScore', 'flagGameStatsV1', 'flagGameScoresV1', 'flagGameDailyV1'],
  blockblast: ['block_blast_highscore', 'block_blast_save', 'block_blast_progression_v1'],
  paper2: ['king_territory_progress', 'king_territory_skins'],
  kingcraft: ['kingcraft:worlds', 'kingcraft:seed', 'kingcraft:mode', 'kingcraft:achievements', 'kingcraft:tutorial'],
}
export const WORLD_KEY = /^world:\d{1,10}:(?:survival|creative)$/

// legacy: [collection, row id] where the game kept its save before; read once, never changed.
export const SAVE_GAMES = {
  moto: { max: 32 * KB, legacy: ['moto', 'profile'], check: (s) => count(s.coins) && isObj(s.owned) && isObj(s.stats) },
  arena: { max: 32 * KB, legacy: ['arena', 'profile'], check: (s) => count(s.coins) && isObj(s.owned) && isObj(s.stats) },
  star: { max: 32 * KB, legacy: ['star', 'profile'], check: (s) => count(s.coins) && isObj(s.upgrades) && isObj(s.stats) },
  farm: { max: 64 * KB, legacy: ['farm', 'main'], check: (s) => count(s.money) && count(s.day) && Array.isArray(s.tiles) },
  restaurant: { max: 32 * KB, legacy: ['restaurant', 'main'], check: (s) => count(s.money) && count(s.xp) && isObj(s.stats) },
  snake: { max: 4 * KB, check: bundle(LS_KEYS.snake) },
  flag: { max: 32 * KB, check: bundle(LS_KEYS.flag) },
  blockblast: { max: 32 * KB, check: bundle(LS_KEYS.blockblast) },
  paper2: { max: 32 * KB, check: bundle(LS_KEYS.paper2) },
  kingcraft: { max: 2048 * KB, check: bundle(LS_KEYS.kingcraft, WORLD_KEY) },
  referee: { max: 32 * KB, check: (s) => s.v === 1 && isObj(s.file) && count(s.file.coins) && count(s.file.matches) },
}

export const saveGame = (id) => (Object.hasOwn(SAVE_GAMES, id) ? SAVE_GAMES[id] : null)

/** 'ok' | 'invalid' | 'too_large' */
export function checkSave(id, save) {
  const g = saveGame(id)
  if (!g || !isObj(save)) return 'invalid'
  if (new TextEncoder().encode(JSON.stringify(save)).length > g.max) return 'too_large'
  try {
    return g.check(save) ? 'ok' : 'invalid'
  } catch {
    return 'invalid'
  }
}

/** The same text for the same content, whatever the order of the keys (the database reorders them). */
export function canonical(v) {
  if (Array.isArray(v)) return '[' + v.map((x) => canonical(x === undefined ? null : x)).join(',') + ']'
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).filter((k) => v[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}'
  }
  return JSON.stringify(v === undefined ? null : v)
}
