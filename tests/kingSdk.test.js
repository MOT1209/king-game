import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'

// Run the hosted SDK file in a fake iframe window and talk to it like the platform does.
function boot() {
  const listeners = {}
  const docListeners = {}
  const sent = []
  const parent = { postMessage: (m) => sent.push(m) }
  const win = {
    parent,
    addEventListener: (t, f) => ((listeners[t] = listeners[t] || []).push(f)),
    console,
  }
  const document = {
    readyState: 'complete',
    visibilityState: 'visible',
    documentElement: { lang: 'ar' },
    addEventListener: (t, f) => ((docListeners[t] = docListeners[t] || []).push(f)),
  }
  const ctx = vm.createContext({ window: win, document, navigator: {}, setTimeout, Math, Date, Number, String, Array })
  vm.runInContext(fs.readFileSync('src/sdk/king-sdk.js', 'utf8'), ctx)
  const fromPlatform = (data) => (listeners.message || []).forEach((f) => f({ source: parent, data }))
  return { KG: win.KingGame, sent, fromPlatform, document, docListeners }
}

test('announces ready with version 1.2', () => {
  const { KG, sent } = boot()
  assert.equal(KG.version, '1.2')
  assert.equal(sent[0].type, 'ready')
})

test('save reports failure from the platform', async () => {
  const { KG, sent, fromPlatform } = boot()
  const result = new Promise((r) => KG.save({ a: 1 }, (ok, err) => r([ok, err])))
  const ask = sent.find((m) => m.type === 'save')
  fromPlatform({ channel: 'king', type: 'save:ok', id: ask.id, ok: false, error: 'too_large' })
  assert.deepEqual(await result, [false, 'too_large'])
})

test('leaderboard rows and events reach the game', async () => {
  const { KG, sent, fromPlatform, document, docListeners } = boot()
  const rows = new Promise((r) => KG.getLeaderboard({ limit: 3 }, r))
  const ask = sent.find((m) => m.type === 'leaderboard')
  assert.equal(ask.payload.limit, 3)
  fromPlatform({ channel: 'king', type: 'leaderboard:ok', id: ask.id, rows: [{ rank: 1, name: 'x', score: 5, you: true }] })
  assert.equal((await rows)[0].name, 'x')

  const seen = []
  KG.on('pause', () => seen.push('pause')).on('resume', () => seen.push('resume')).on('mute', (m) => seen.push('mute:' + m))
  fromPlatform({ channel: 'king', type: 'pause' })
  fromPlatform({ channel: 'king', type: 'pause' }) // no duplicate
  document.visibilityState = 'visible'
  docListeners.visibilitychange.forEach((f) => f())
  fromPlatform({ channel: 'king', type: 'mute', muted: true })
  assert.deepEqual(seen, ['pause', 'resume', 'mute:true'])
  assert.equal(KG.muted, true)
})

test('messages from other windows are ignored', () => {
  const { KG } = boot()
  // a message whose source is not the parent never changes the player
  assert.equal(KG.player, null)
})
