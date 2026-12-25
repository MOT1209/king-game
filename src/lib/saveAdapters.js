// What each game saves on the device, and how to compare two copies of it.
// `summary` gives the lines the player sees when choosing between two copies.
import { LS_KEYS, WORLD_KEY } from '../../shared/saveGames.js'

const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0)
const parse = (text, fallback = null) => {
  try {
    const v = JSON.parse(text)
    return v ?? fallback
  } catch {
    return fallback
  }
}

// ---- games of the site itself: one JSON value in localStorage ----
function local(key, extra) {
  return {
    key,
    read: () => {
      const v = parse(localStorage.getItem(key))
      return v && typeof v === 'object' ? v : null
    },
    write: (save) => (save ? localStorage.setItem(key, JSON.stringify(save)) : localStorage.removeItem(key)),
    ...extra,
  }
}
const richer = (of) => (a, b) => (of(b) >= of(a) ? 'cloud' : 'local')
const wealth = (s) => num(s.coins) + num(s.stats?.totalCoins)

// ---- games in a frame: some localStorage entries, copied as they are ----
function entries(game, extra) {
  const keys = LS_KEYS[game]
  const read = () => {
    const ls = {}
    for (const k of keys) {
      const v = localStorage.getItem(k)
      if (v !== null) ls[k] = v
    }
    return Object.keys(ls).length ? { v: 1, ls } : null
  }
  const write = (save) => {
    for (const k of keys) {
      const v = save?.ls?.[k]
      if (typeof v === 'string') localStorage.setItem(k, v)
      else localStorage.removeItem(k)
    }
  }
  return { keys, read, write, ...extra }
}
const entry = (s, k) => parse(s.ls[k], {}) || {}

// ---- IndexedDB ----
const ask = (req) => new Promise((ok, no) => { req.onsuccess = () => ok(req.result); req.onerror = () => no(req.error) })
const finished = (tx) => new Promise((ok, no) => { tx.oncomplete = () => ok(); tx.onerror = tx.onabort = () => no(tx.error) })
/** Opens a database the game itself would create in the same way (same version and store). */
async function withDb(name, version, store, onCreate, run) {
  const req = indexedDB.open(name, version)
  req.onupgradeneeded = () => {
    if (!req.result.objectStoreNames.contains(store)) onCreate(req.result)
  }
  const db = await ask(req)
  try {
    return await run(db)
  } finally {
    db.close()
  }
}

// King Craft: every world is one text in blockworld/saves.
const worlds = (run) => withDb('blockworld', 1, 'saves', (db) => db.createObjectStore('saves'), run)
const kingcraftKeys = entries('kingcraft')
const edits = (s) => Object.values(s.idb || {}).reduce((n, text) => n + Object.keys(parse(text, {})?.chunks || {}).length, 0)

// The King Referee (Godot): user://save.json, kept by the engine in /userfs.
const GODOT_DIR = '/userfs/godot/app_userdata/The King Referee'
const REFEREE_FILE = GODOT_DIR + '/save.json'
const userfs = (run) => withDb('/userfs', 21, 'FILE_DATA', (db) => db.createObjectStore('FILE_DATA').createIndex('timestamp', 'timestamp', { unique: false }), run)

export const SAVE_ADAPTERS = {
  moto: local('king:moto:profile', {
    isEmpty: (s) => !num(s.stats?.runs) && !wealth(s),
    prefer: richer(wealth),
    summary: (s) => [['coins', num(s.coins)], ['runs', num(s.stats?.runs)]],
  }),
  arena: local('king:arena:profile', {
    isEmpty: (s) => !num(s.stats?.runs) && !wealth(s),
    prefer: richer(wealth),
    summary: (s) => [['coins', num(s.coins)], ['runs', num(s.stats?.runs)]],
  }),
  star: local('king:star:profile', {
    isEmpty: (s) => !num(s.stats?.runs) && !num(s.coins),
    prefer: richer((s) => num(s.stats?.runs) + Object.values(s.upgrades || {}).reduce((n, v) => n + num(v), 0)),
    summary: (s) => [['coins', num(s.coins)], ['level', num(s.stats?.bestLevel)]],
  }),
  farm: local('king:farm:save', {
    isEmpty: (s) => num(s.day) <= 1 && !num(s.xp),
    prefer: richer((s) => num(s.dayStartedAt)),
    summary: (s) => [['day', num(s.day)], ['coins', num(s.money)]],
  }),
  restaurant: local('king:restaurant:save', {
    isEmpty: (s) => !num(s.stats?.served) && !num(s.xp),
    prefer: richer((s) => num(s.stats?.served) * 1000 + num(s.stats?.earned)),
    summary: (s) => [['coins', num(s.money)], ['served', num(s.stats?.served)]],
  }),
  snake: entries('snake', {
    isEmpty: (s) => !num(s.ls['snakeio.best.v1']),
    summary: (s) => [['best', num(s.ls['snakeio.best.v1'])]],
  }),
  flag: entries('flag', {
    isEmpty: (s) => !num(s.ls.flagGameHighScore) && !s.ls.flagGameStatsV1 && !s.ls.flagGameDailyV1,
    summary: (s) => [['best', num(s.ls.flagGameHighScore)]],
  }),
  blockblast: entries('blockblast', {
    isEmpty: (s) => !num(s.ls.block_blast_highscore) && !s.ls.block_blast_save,
    summary: (s) => [['best', num(s.ls.block_blast_highscore)]],
  }),
  paper2: entries('paper2', {
    isEmpty: (s) => !num(entry(s, 'king_territory_skins').stats?.totalGames) && !num(entry(s, 'king_territory_progress').xp),
    summary: (s) => [['coins', num(entry(s, 'king_territory_skins').coins)], ['runs', num(entry(s, 'king_territory_skins').stats?.totalGames)]],
  }),
  kingcraft: {
    ...kingcraftKeys,
    poll: true, // worlds live in IndexedDB, which sends no change events
    minGap: 60_000,
    async read() {
      const base = kingcraftKeys.read()
      const idb = await worlds(async (db) => {
        const store = db.transaction('saves').objectStore('saves')
        const [keys, texts] = await Promise.all([ask(store.getAllKeys()), ask(store.getAll())])
        return Object.fromEntries(keys.map((k, i) => [String(k), texts[i]]).filter(([k, v]) => WORLD_KEY.test(k) && typeof v === 'string'))
      })
      return base || Object.keys(idb).length ? { v: 1, ls: base?.ls || {}, idb } : null
    },
    async write(save) {
      await worlds(async (db) => {
        const tx = db.transaction('saves', 'readwrite')
        const store = tx.objectStore('saves')
        store.clear()
        for (const [k, v] of Object.entries(save?.idb || {})) store.put(v, k)
        await finished(tx)
      })
      kingcraftKeys.write(save)
    },
    isEmpty: (s) => !edits(s) && !(parse(s.ls['kingcraft:achievements'], []) || []).length,
    summary: (s) => [['worlds', Object.keys(s.idb || {}).length], ['awards', (parse(s.ls['kingcraft:achievements'], []) || []).length]],
  },
  referee: {
    poll: true,
    async read() {
      const row = await userfs((db) => ask(db.transaction('FILE_DATA').objectStore('FILE_DATA').get(REFEREE_FILE)))
      const file = row?.contents ? parse(new TextDecoder().decode(row.contents)) : null
      return file && typeof file === 'object' ? { v: 1, file } : null
    },
    async write(save) {
      await userfs(async (db) => {
        const tx = db.transaction('FILE_DATA', 'readwrite')
        const store = tx.objectStore('FILE_DATA')
        const timestamp = new Date()
        if (!save) store.delete(REFEREE_FILE)
        else {
          // the engine expects every folder above the file
          let dir = '/userfs'
          for (const part of GODOT_DIR.slice(dir.length + 1).split('/')) {
            dir += '/' + part
            store.put({ timestamp, mode: 16893 }, dir)
          }
          store.put({ timestamp, mode: 33206, contents: new TextEncoder().encode(JSON.stringify(save.file)) }, REFEREE_FILE)
        }
        await finished(tx)
      })
    },
    isEmpty: (s) => !num(s.file.matches) && !num(s.file.coins) && !num(s.file.rep),
    summary: (s) => [['matches', num(s.file.matches)], ['coins', num(s.file.coins)]],
  },
}

/** Progress of other accounts on this device, put aside until they return. */
const aside = (run) => withDb('king-saves', 1, 'slots', (db) => db.createObjectStore('slots'), run)
export const deviceStash = {
  get: (key) => aside((db) => ask(db.transaction('slots').objectStore('slots').get(key))),
  put: (key, value) => aside(async (db) => {
    const tx = db.transaction('slots', 'readwrite')
    tx.objectStore('slots').put(value, key)
    await finished(tx)
  }),
}
