// Phase 3: the save endpoint, the save service and the games' adapters.
// Two "devices" talk to the real endpoint (in-memory store). King Craft and the
// Referee keep their progress in IndexedDB and are tested in a browser.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createHmac } from 'node:crypto'
import handler from '../api/saves/[game].js'
import data from '../api/app/[id]/data.js'
import { createCloudSave, decide, fingerprint, GUEST } from '../src/lib/cloudSave.js'
import { SAVE_ADAPTERS } from '../src/lib/saveAdapters.js'
import { SAVE_GAMES, LS_KEYS, checkSave } from '../shared/saveGames.js'
import { GAME_CATALOG } from '../api/_lib/catalog.js'

process.env.SUPABASE_JWT_SECRET = 'save-secret'
delete process.env.SUPABASE_URL
delete process.env.VITE_SUPABASE_URL
delete process.env.SUPABASE_SERVICE_ROLE_KEY // in-memory store

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const bearer = (sub) => {
  const head = `${b64({ alg: 'HS256' })}.${b64({ sub, exp: 9999999999 })}`
  return { authorization: `Bearer ${head}.${createHmac('sha256', 'save-secret').update(head).digest('base64url')}` }
}
async function call(who, game, method = 'GET', body = undefined, fn = handler) {
  const res = { code: 200, out: undefined, setHeader() {}, status(c) { this.code = c; return this }, json(o) { this.out = JSON.parse(JSON.stringify(o)); return this }, end() { return this } }
  await fn({ method, body, query: { game }, headers: who ? bearer(who) : {}, socket: { remoteAddress: '10.3.0.1' } }, res)
  return res
}
const moto = (coins, runs = 1, extra = {}) => ({ v: 1, coins, owned: { paint: ['royal'] }, stats: { runs, totalCoins: coins }, ...extra })

// ---- the endpoint ----
test('endpoint: only the account itself, only known games', async () => {
  assert.equal((await call(null, 'moto')).code, 401)
  assert.equal((await call(null, 'moto', 'PUT', { save: moto(1), baseRev: 0 })).code, 401)
  assert.equal((await call('s-a', 'nope')).code, 404)
  assert.equal((await call('s-a', 'constructor')).code, 404)
  assert.equal((await call('s-a', 'moto', 'DELETE')).code, 405)
  assert.equal((await call('s-a', 'moto', 'PUT', { save: moto(5), baseRev: 0, uid: 's-b', owner: 's-b' })).code, 200)
  assert.equal((await call('s-b', 'moto')).out.save, null, 'player B sees nothing of A')
  await call('s-b', 'moto', 'PUT', { save: moto(9), baseRev: 0 })
  assert.equal((await call('s-a', 'moto')).out.save.coins, 5, 'player B changes nothing of A')
  assert.deepEqual((await call('s-a', 'hotel')).out, { save: null, updatedAt: null }, 'the hotel keeps its own rules')
})

test('endpoint: invalid and oversized saves are refused and change nothing', async () => {
  await call('s-c', 'moto', 'PUT', { save: moto(5), baseRev: 0 })
  for (const save of [null, [], 'x', {}, { coins: -1, owned: {}, stats: {} }, { coins: 'many', owned: {}, stats: {} }]) {
    assert.equal((await call('s-c', 'moto', 'PUT', { save, baseRev: 1 })).code, 400, JSON.stringify(save))
  }
  assert.equal((await call('s-c', 'moto', 'PUT', { save: moto(6, 1, { junk: 'x'.repeat(40_000) }), baseRev: 1 })).code, 413)
  assert.equal((await call('s-c', 'snake', 'PUT', { save: { v: 1, ls: { 'king-auth': 'x' } }, baseRev: 0 })).code, 400, 'only the keys of the game')
  const now = (await call('s-c', 'moto')).out
  assert.deepEqual([now.save.coins, now.rev], [5, 1])
})

test('endpoint: revisions are counted by the server, old writes get 409', async () => {
  const put = (coins, baseRev, extra) => call('s-d', 'moto', 'PUT', { save: moto(coins), baseRev, ...extra })
  assert.equal((await put(1, 0)).out.rev, 1)
  assert.equal((await put(2, 1)).out.rev, 2)
  assert.equal((await put(2, 2)).out.rev, 2, 'the same content is not written again')
  const late = await put(99, 1)
  assert.deepEqual([late.code, late.out.rev, late.out.save.coins], [409, 2, 2])
  assert.equal((await put(99, undefined)).code, 409, 'a client that has not loaded cannot overwrite')
  assert.equal((await put(3, 2, { keepOld: true })).out.backup !== null, true)
  const back = await call('s-d', 'moto', 'PUT', { restore: true, baseRev: 3 })
  assert.deepEqual([back.out.save.coins, back.out.rev], [2, 4])
  assert.equal((await call('s-d', 'moto', 'PUT', { restore: true, baseRev: 4 })).out.save.coins, 3, 'and forth again')
})

test('endpoint: progress from before cloud saves is found and the old row stays', async () => {
  await call('s-e', '', 'POST', { action: 'upsert', collection: 'star', id: 'profile', data: { coins: 40, upgrades: {}, stats: { runs: 3 } } }, data)
  const got = (await call('s-e', 'star')).out
  assert.deepEqual([got.rev, got.save], [0, { coins: 40, upgrades: {}, stats: { runs: 3 } }])
  assert.equal((await call('s-e', 'star', 'PUT', { save: { ...got.save, coins: 50 }, baseRev: 0, keepOld: true })).out.rev, 1)
  assert.equal((await call('s-e', 'star', 'PUT', { restore: true, baseRev: 1 })).out.save.coins, 40)
  assert.equal(globalThis.__KG_MEM.get('kg:col:star:u:s-e')[0].coins, 40)
})

test('King SDK: a developer game may save 200 KB, as promised', async () => {
  const put = (n) => call('s-sdk', '', 'POST', { action: 'upsert', collection: 'saves', id: 'g:x', data: { data: 'x'.repeat(n) } }, data)
  assert.equal((await put(199_000)).code, 200)
  assert.equal((await put(230_000)).code, 413)
})

// ---- the service ----
const memory = () => {
  const m = new Map()
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m }
}
const wait = (ms = 25) => new Promise((r) => setTimeout(r, ms))

/** One browser: its storage survives, players may come and go. */
function device() {
  const storage = memory()
  const slots = new Map()
  const net = { mode: 'ok', puts: 0, calls: 0 }
  const adapter = {
    read: () => JSON.parse(storage.getItem('live') || 'null'),
    write: (s) => (s ? storage.setItem('live', JSON.stringify(s)) : storage.removeItem('live')),
    isEmpty: SAVE_ADAPTERS.moto.isEmpty,
  }
  const open = async (who, extra = {}) => {
    const replaced = []
    const s = createCloudSave({
      game: 'moto', owner: who ? 'u-' + who : GUEST, adapter: { ...adapter, ...extra.adapter },
      deps: {
        storage, delays: extra.delays || [5, 5, 5],
        stash: { get: async (k) => structuredClone(slots.get(k)), put: async (k, v) => { slots.set(k, structuredClone(v)) } },
        replace: async (write) => { await write(); replaced.push(adapter.read()) },
        legacy: extra.legacy,
        api: async (method, body) => {
          net.calls++
          if (net.mode === 'offline') throw new TypeError('network')
          if (typeof net.mode === 'number') throw Object.assign(new Error('http'), { status: net.mode })
          if (method === 'PUT') net.puts++
          const r = await call(who, 'moto', method, body)
          if (net.mode === 'lost-answer') { net.mode = 'ok'; throw new TypeError('network') }
          if (r.code !== 200) throw Object.assign(new Error('http'), { status: r.code, body: r.out })
          return r.out
        },
      },
    })
    await s.open()
    return Object.assign(s, { replaced, play: async (coins, opts = { now: true }) => { adapter.write(moto(coins)); s.changed(opts); await wait() } })
  }
  return { open, live: () => adapter.read(), set: adapter.write, net, storage, slots }
}
const cloudOf = async (who) => (await call(who, 'moto')).out

test('decide: every combination of device and account', () => {
  const e = SAVE_ADAPTERS.moto.isEmpty
  const c = (save, rev = 3) => ({ save, rev })
  const l = (save, rev, synced) => ({ save, rev, synced: synced && fingerprint(synced) })
  assert.equal(decide(l(null, null), c(null, 0), e), 'none')
  assert.equal(decide(l(moto(0, 0), null), c(null, 0), e), 'none')
  assert.equal(decide(l(moto(5), null), c(null, 0), e), 'upload')
  assert.equal(decide(l(moto(0, 0), null), c(moto(5)), e), 'cloud', 'empty defaults never beat real progress')
  assert.equal(decide(l(moto(5), null), c(moto(5)), e), 'same')
  assert.equal(decide(l(moto(5), 2, moto(5)), c(moto(8)), e), 'cloud')
  assert.equal(decide(l(moto(6), 3, moto(5)), c(moto(5)), e), 'upload')
  assert.equal(decide(l(moto(6), 2, moto(5)), c(moto(8)), e), 'conflict')
  assert.equal(decide(l(moto(6), null), c(moto(8)), e), 'conflict')
  assert.equal(fingerprint({ a: 1, b: [2, { c: 3, d: 4 }] }), fingerprint({ b: [2, { d: 4, c: 3 }], a: 1 }), 'key order does not matter')
})

test('sync: play on a computer, continue on a phone, and back', async () => {
  const pc = device()
  const phone = device()
  let s = await pc.open('x1')
  assert.equal(s.state.status, 'saved')
  await s.play(10)
  assert.equal(s.state.status, 'saved')
  await s.close()
  let p = await phone.open('x1')
  assert.equal(phone.live().coins, 10)
  assert.equal(p.replaced.length, 1)
  await p.play(25)
  await p.close()
  s = await pc.open('x1')
  assert.equal(pc.live().coins, 25, 'the computer takes the newer save without asking')
  assert.equal(s.state.status, 'saved')
})

test('sync: nothing is sent when nothing changed, and one upload covers many changes', async () => {
  const pc = device()
  const s = await pc.open('x2')
  await s.play(1)
  const before = pc.net.puts
  s.changed({ now: true }); await wait()
  await s.flush()
  assert.equal(pc.net.puts, before)
  pc.set(moto(2)); s.changed(); pc.set(moto(3)); s.changed(); pc.set(moto(4)); s.changed(); await wait()
  assert.equal(pc.net.puts, before + 1)
  assert.equal((await cloudOf('x2')).save.coins, 4)
})

for (const [choice, kept, other] of [['device', 11, 20], ['cloud', 20, 11]]) {
  test(`conflict: two devices at the same time, the player keeps "${choice}", the other copy can be restored`, async () => {
    const who = 'x3-' + choice
    const pc = device()
    const phone = device()
    const a = await pc.open(who)
    await a.play(10)
    const b = await phone.open(who)
    await b.play(20)
    await a.play(11)
    assert.equal(a.state.status, 'conflict')
    assert.deepEqual([a.state.conflict.device.coins, a.state.conflict.cloud.coins], [11, 20])
    assert.equal((await cloudOf(who)).save.coins, 20, 'nothing was overwritten')
    await a.play(12); await a.play(11)
    assert.equal((await cloudOf(who)).save.coins, 20, 'nothing is sent until the player chose')
    await a.resolve(choice)
    assert.equal(a.state.status, 'saved')
    assert.deepEqual([pc.live().coins, (await cloudOf(who)).save.coins], [kept, kept])
    await a.restore()
    assert.deepEqual([pc.live().coins, (await cloudOf(who)).save.coins], [other, other])
    await a.restore()
    assert.equal(pc.live().coins, kept)
  })
}

test('conflict: a choice without a connection changes nothing', async () => {
  const pc = device(); const phone = device()
  const a = await pc.open('x4'); await a.play(10)
  const b = await phone.open('x4'); await b.play(20)
  await a.play(11)
  pc.net.mode = 'offline'
  await a.resolve('cloud')
  assert.deepEqual([a.state.status, a.state.error, pc.live().coins], ['conflict', 'offline', 11])
  pc.net.mode = 'ok'
  await a.resolve('cloud')
  assert.equal(pc.live().coins, 20)
})

test('offline: progress waits on the device, is never called saved, and goes out by itself', async () => {
  const pc = device()
  const s = await pc.open('x5', { delays: [60, 60] })
  const seen = []
  s.subscribe((x) => seen.push(x.status))
  pc.net.mode = 'offline'
  await s.play(7)
  assert.equal(s.state.status, 'pending')
  assert.equal(seen.includes('saved'), false)
  assert.equal(pc.live().coins, 7)
  pc.set(moto(8)); s.changed()
  pc.net.mode = 'ok'
  await wait(120)
  assert.equal(s.state.status, 'saved')
  assert.equal((await cloudOf('x5')).save.coins, 8, 'the newest state is sent')
  pc.net.mode = 503
  await s.play(9)
  pc.net.mode = 'ok'
  s.online(); await wait(20)
  assert.equal((await cloudOf('x5')).save.coins, 9, 'reconnecting does not wait for the timer')
})

test('offline: the page was closed before sending; the next visit sends it', async () => {
  const pc = device()
  let s = await pc.open('x6'); await s.play(1)
  pc.net.mode = 'offline'
  await s.play(2); await s.close()
  pc.net.mode = 'ok'
  s = await pc.open('x6')
  assert.equal((await cloudOf('x6')).save.coins, 2)
})

test('offline: opened without a connection, the game keeps its progress and asks later', async () => {
  const pc = device(); const phone = device()
  let s = await pc.open('x7'); await s.play(5); await s.close()
  const p = await phone.open('x7'); await p.play(50); await p.close()
  pc.net.mode = 'offline'
  s = await pc.open('x7', { delays: [40] })
  assert.deepEqual([s.state.status, pc.live().coins], ['pending', 5])
  await s.play(6)
  pc.net.mode = 'ok'
  await wait(100)
  assert.equal(s.state.status, 'conflict', 'not the old save over the new one')
  assert.equal((await cloudOf('x7')).save.coins, 50)
  // a new device that starts offline with an empty game must not win either
  const fresh = device()
  fresh.net.mode = 'offline'; fresh.set(moto(0, 0))
  const f = await fresh.open('x7', { delays: [20] })
  fresh.net.mode = 'ok'; await wait(80)
  assert.deepEqual([f.state.status, fresh.live().coins], ['saved', 50])
})

test('retry: a lost answer is not a conflict, a refusal is not repeated', async () => {
  const pc = device()
  const s = await pc.open('x8'); await s.play(1)
  pc.net.mode = 'lost-answer'
  await s.play(2); await wait(40)
  assert.deepEqual([s.state.status, (await cloudOf('x8')).rev], ['saved', 2])
  for (const [code, error] of [[401, 'signin'], [413, 'too_large'], [400, 'refused']]) {
    pc.net.mode = code
    await s.play(code)
    assert.deepEqual([s.state.status, s.state.error], ['failed', error])
    const n = pc.net.calls
    await wait(40)
    assert.equal(pc.net.calls, n, 'no endless tries')
  }
  pc.net.mode = 'ok'
  await s.play(4)
  assert.equal(s.state.status, 'saved')
})

test('one device, several people: progress never crosses over', async () => {
  const pc = device()
  let s = await pc.open(null)
  assert.equal(s.state.status, 'device')
  await s.play(3); await s.close()
  assert.equal(pc.net.calls, 0, 'a guest sends nothing')
  s = await pc.open('y1') // the guest signs in: the progress moves into the account
  assert.equal((await cloudOf('y1')).save.coins, 3)
  await s.play(30); await s.close()
  s = await pc.open('y2') // someone else signs in
  assert.equal(pc.live(), null)
  assert.equal((await cloudOf('y2')).save, null)
  await s.play(4); await s.close()
  s = await pc.open(null)
  assert.equal(pc.live().coins, 3, 'signed out: the guest progress is still there')
  await s.close()
  s = await pc.open('y1')
  assert.deepEqual([s.state.status, pc.live().coins, (await cloudOf('y1')).save.coins], ['saved', 30, 30], 'the same guest progress is not offered twice')
  assert.equal((await cloudOf('y2')).save.coins, 4)
})

test('one device: unsent progress of an account survives another player', async () => {
  const pc = device()
  let s = await pc.open('z1'); await s.play(1)
  pc.net.mode = 'offline'
  await s.play(2); await s.close()
  pc.net.mode = 'ok'
  s = await pc.open(null); await s.play(9); await s.close()
  s = await pc.open('z1')
  assert.deepEqual([pc.live().coins, (await cloudOf('z1')).save.coins], [2, 2])
})

test('first start after the update: the game\'s old rule decides, the other copy is kept', async () => {
  const pc = device()
  pc.set(moto(5)) // saved by the site before this version: no owner known
  await call('v1', '', 'POST', { action: 'upsert', collection: 'moto', id: 'profile', data: moto(80) }, data)
  let s = await pc.open('v1', { adapter: { prefer: SAVE_ADAPTERS.moto.prefer } })
  assert.deepEqual([s.state.status, pc.live().coins], ['saved', 80])
  await s.restore()
  assert.equal(pc.live().coins, 5)
  // a guest whose device has no copy yet
  const old = device()
  s = await old.open(null, { legacy: async () => moto(6) })
  assert.equal(old.live().coins, 6)
})

// ---- the games ----
const SAMPLES = {
  moto: moto(120, 4), arena: moto(90, 2), star: { v: 1, coins: 30, upgrades: { rate: 1 }, stats: { runs: 5, bestLevel: 3 } },
  farm: { v: 2, day: 6, xp: 80, money: 300, dayStartedAt: 5, tiles: [] },
  restaurant: { v: 1, money: 70, xp: 12, stats: { served: 9, earned: 200 } },
  snake: { v: 1, ls: { 'snakeio.best.v1': '412' } },
  flag: { v: 1, ls: { flagGameHighScore: '70', flagGameStatsV1: '{"games":3}' } },
  blockblast: { v: 1, ls: { block_blast_highscore: '950' } },
  paper2: { v: 1, ls: { king_territory_skins: '{"coins":700,"stats":{"totalGames":4}}', king_territory_progress: '{"xp":50}' } },
  kingcraft: { v: 1, ls: { 'kingcraft:seed': '7', 'kingcraft:achievements': '["mine"]' }, idb: { 'world:7:survival': '{"version":1,"seed":7,"chunks":{"0,0":"AAA"}}' } },
  referee: { v: 1, file: { coins: 15, matches: 2, rep: 8 } },
}

test('every game: a real save passes the server check, is not empty and has a summary in three languages', () => {
  assert.deepEqual(Object.keys(SAMPLES).sort(), Object.keys(SAVE_GAMES).sort())
  assert.deepEqual(Object.keys(SAVE_ADAPTERS).sort(), Object.keys(SAVE_GAMES).sort())
  const text = fs.readFileSync('src/i18n/dict.js', 'utf8')
  for (const [game, save] of Object.entries(SAMPLES)) {
    assert.ok(GAME_CATALOG.some((g) => g.id === game), game)
    assert.equal(checkSave(game, save), 'ok', game)
    assert.equal(SAVE_ADAPTERS[game].isEmpty(save), false, game)
    const lines = SAVE_ADAPTERS[game].summary(save)
    assert.ok(lines.length && lines.every(([, v]) => v > 0), game)
    for (const [k] of lines) assert.equal(text.split(`'save.sum.${k}':`).length, 4, k)
  }
})

test('localStorage games: save, clear and restore bring back the same progress and touch nothing else', () => {
  globalThis.localStorage = memory()
  try {
    for (const game of ['moto', 'arena', 'star', 'farm', 'restaurant', 'snake', 'flag', 'blockblast', 'paper2']) {
      const a = SAVE_ADAPTERS[game]
      localStorage.setItem('other', 'stays')
      assert.equal(a.read(), null, game)
      a.write(SAMPLES[game])
      assert.deepEqual(a.read(), SAMPLES[game], game)
      a.write(null)
      assert.equal(a.read(), null, game)
      assert.equal(localStorage.getItem('other'), 'stays')
    }
  } finally {
    delete globalThis.localStorage
  }
})

test('frame games: the keys here are the ones the games really use', () => {
  const src = {
    snake: 'public/games/snake.html', flag: 'public/games/flag/game.js', blockblast: 'public/games/blockblast/src/storage.js',
    paper2: 'public/games/paper2/assets/' + fs.readdirSync('public/games/paper2/assets').find((f) => /^index-.*\.js$/.test(f)),
    kingcraft: 'games/kingcraft/src/main.js',
  }
  for (const [game, file] of Object.entries(src)) {
    const text = fs.readFileSync(file, 'utf8')
    for (const key of LS_KEYS[game]) assert.ok(text.includes(key), `${game}: ${key}`)
  }
})
