import { test } from 'node:test'
import assert from 'node:assert/strict'
import { medianByGame, isSuspicious } from '../api/_lib/scoreCheck.js'

test('median needs 5 results and ignores zero scores', () => {
  const m = medianByGame([
    { game_id: 'a', score: 10 }, { game_id: 'a', score: 20 }, { game_id: 'a', score: 30 },
    { game_id: 'a', score: 40 }, { game_id: 'a', score: 50 }, { game_id: 'a', score: 0 },
    { game_id: 'b', score: 5 },
  ])
  assert.equal(m.a, 30)
  assert.equal(m.b, undefined)
})

test('flags far-above-median and too-fast scores only', () => {
  const med = { a: 100 }
  assert.equal(isSuspicious({ game_id: 'a', score: 600 }, med), true)
  assert.equal(isSuspicious({ game_id: 'a', score: 300 }, med), false)
  assert.equal(isSuspicious({ game_id: 'a', score: 150, duration_seconds: 3 }, med), true)
  assert.equal(isSuspicious({ game_id: 'a', score: 150, duration_seconds: 60 }, med), false)
  assert.equal(isSuspicious({ game_id: 'z', score: 99999 }, med), false)
})
