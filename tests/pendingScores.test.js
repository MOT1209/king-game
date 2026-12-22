import test from 'node:test'
import assert from 'node:assert/strict'
import { canRetry, queueScore, pendingFor, dropPending, scoreNoticeKey } from '../src/lib/pendingScores.js'

const makeStore = () => {
  const m = new Map()
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }
}
const NOW = Date.UTC(2026, 11, 22, 12)
const entry = (o = {}) => ({ game: 'snake', score: 50, name: 'A', owner: '', at: NOW, ...o })
const err = (status, message = '') => Object.assign(new Error(message), { status })

test('only failures that can pass later are retried', () => {
  assert.equal(canRetry(new TypeError('Failed to fetch')), true)
  assert.equal(canRetry(err(429)), true)
  assert.equal(canRetry(err(503)), true)
  assert.equal(canRetry(err(400, 'Invalid play session')), true)
  assert.equal(canRetry(err(400, 'Score not plausible')), true)
  assert.equal(canRetry(err(400, 'Invalid score')), false)
  assert.equal(canRetry(err(403, 'This account is suspended')), false)
})

test('the best unsent score per game is kept', () => {
  const s = makeStore()
  queueScore(s, entry({ score: 50 }))
  queueScore(s, entry({ score: 30 }))
  assert.equal(pendingFor(s, 'snake', '', NOW).score, 50)
  queueScore(s, entry({ score: 80 }))
  queueScore(s, entry({ game: 'flag', score: 10 }))
  assert.equal(pendingFor(s, 'snake', '', NOW).score, 80)
  dropPending(s, 'snake')
  assert.equal(pendingFor(s, 'snake', '', NOW), null)
  assert.equal(pendingFor(s, 'flag', '', NOW).score, 10)
})

test('a score is never sent under another account', () => {
  const s = makeStore()
  queueScore(s, entry({ owner: 'user-1' }))
  assert.equal(pendingFor(s, 'snake', 'user-2', NOW), null)
  assert.equal(pendingFor(s, 'snake', 'user-1', NOW).score, 50)
})

test('old scores expire, and a daily score only counts on its own day', () => {
  const s = makeStore()
  const day = 864e5
  queueScore(s, entry())
  assert.equal(pendingFor(s, 'snake', '', NOW + 2 * day).score, 50)
  assert.equal(pendingFor(s, 'snake', '', NOW + 8 * day), null)
  queueScore(s, entry({ game: 'moto-daily', score: 900 }))
  assert.equal(pendingFor(s, 'moto-daily', '', NOW + 3600e3).score, 900)
  // yesterday's higher daily score does not block today's
  queueScore(s, entry({ game: 'moto-daily', score: 200, at: NOW + day }))
  assert.equal(pendingFor(s, 'moto-daily', '', NOW + day).score, 200)
})

test('broken or blocked storage never throws', () => {
  const s = makeStore()
  s.setItem('king:pendingScores', '{oops')
  assert.equal(pendingFor(s, 'snake', '', NOW), null)
  const full = { getItem: () => null, setItem: () => { throw new Error('quota') } }
  assert.equal(queueScore(full, entry()), false)
})

test('the player is told what really happened', () => {
  assert.equal(scoreNoticeKey({ status: 'sent' }), 'play.scoreSaved')
  assert.equal(scoreNoticeKey({ status: 'pending' }), 'play.scorePending')
  assert.equal(scoreNoticeKey({ status: 'local' }), 'play.scoreLocal')
  assert.equal(scoreNoticeKey(null), 'play.scoreLocal')
})
