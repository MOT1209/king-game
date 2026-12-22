import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  BALL_R, GOAL_H, GOAL_W, MAX_MISSES, SPOT_Z, ballAt, flightTime, isSaved, keeperDive, keeperStart, levelFor, multiplier,
  newRound, outcome, scoreShot, shotFromSwipe, targetAt, windFor,
} from '../src/game/penaltyLogic.js'

const shot = (o = {}) => ({ x: 0, y: 1, power: 0.7, curve: 0, ...o })
const awayKeeper = keeperDive(shot({ x: -3 }), 0, 1, 0, 0.5, 0.5)

/** نسبة الأهداف لتسديدة معيّنة ضد حارس بأخطاء موزّعة بانتظام (بلا عشوائية) */
function goalRate(s, level, x0 = 0) {
  let goals = 0
  const ball = ballAt(s, 0, 1)
  for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) if (outcome(ball, keeperDive(s, 0, level, x0, (i + 0.5) / 40, (j + 0.5) / 40)) === 'goal') goals++
  return goals / 1600
}

test('the ball starts on the spot and lands where it was aimed, plus wind', () => {
  assert.deepEqual(ballAt(shot({ curve: 1 }), 1, 0), { x: 0, y: BALL_R, z: SPOT_Z })
  const end = ballAt(shot({ x: 2, y: 1.8, curve: -1 }), 0.5, 1)
  assert.equal(end.x, 2.5)
  assert.ok(Math.abs(end.y - 1.8) < 1e-9)
  assert.equal(end.z, 0)
})

test('a swipe gives power, curve and target; too much power lifts the ball', () => {
  const soft = shotFromSwipe({ target: { x: 1, y: 1 }, speed: 0.4, bend: 0 })
  assert.deepEqual(soft, { x: 1, y: 1, power: 0, curve: 0 })
  const wild = shotFromSwipe({ target: { x: 99, y: -3 }, speed: 9, bend: 0.5 })
  assert.equal(wild.power, 1)
  assert.equal(wild.curve, 1)
  assert.equal(wild.x, 7)
  assert.ok(shotFromSwipe({ target: { x: 0, y: 2 }, speed: 9, bend: 0 }).y > GOAL_H)
  assert.ok(flightTime(wild) < flightTime(soft))
})

test('goal, post and out', () => {
  assert.equal(outcome({ x: 3, y: 1 }, awayKeeper), 'goal')
  assert.equal(outcome({ x: GOAL_W / 2, y: 1 }, awayKeeper), 'post')
  assert.equal(outcome({ x: 0, y: GOAL_H }, awayKeeper), 'post')
  assert.equal(outcome({ x: 4.5, y: 1 }, awayKeeper), 'out')
  assert.equal(outcome({ x: 0, y: 3.2 }, awayKeeper), 'out')
})

test('a keeper who reads the shot saves it, and a shot at him is saved', () => {
  const s = shot({ x: 0.3, y: 1.1 })
  assert.ok(isSaved(ballAt(s, 0, 1), keeperDive(s, 0, 1, 0, 0.5, 0.5)))
  assert.ok(goalRate(shot({ x: 0, y: 0.9 }), 8) < 0.2)
})

test('good shots beat the keeper more often than lazy ones, at every level', () => {
  for (const level of [1, 5, 10, 20]) {
    const corner = goalRate(shot({ x: 3.1, y: 2, power: 0.8 }), level)
    const lazy = goalRate(shot({ x: 1.5, y: 1, power: 0.1 }), level)
    assert.ok(corner > lazy + 0.15, `level ${level}: corner ${corner} lazy ${lazy}`)
    assert.ok(corner > 0.4, `level ${level}: the best shot must stay possible (${corner})`)
  }
})

test('the keeper gets harder with the level, and curve fools him', () => {
  const s = shot({ x: 2.2, y: 1.2, power: 0.5 })
  assert.ok(goalRate(s, 1) > goalRate(s, 8))
  assert.ok(goalRate(shot({ ...s, curve: -0.9 }), 8) > goalRate(s, 8) + 0.1)
})

test('the keeper learns the favourite side', () => {
  assert.equal(keeperStart([], 9), 0)
  assert.ok(keeperStart([3, 3, 3, 3], 6) > keeperStart([3, 3, 3, 3], 1))
  assert.ok(Math.abs(keeperStart([3, -3, 3, -3], 6)) < 1e-9)
  const s = shot({ x: 2.6, y: 1, power: 0.6 })
  assert.ok(goalRate(s, 6, 0.9) < goalRate(s, 6, -0.9))
})

test('points: goal, top corner, moving target and streak multiplier', () => {
  const r = newRound()
  assert.equal(scoreShot(r, 'goal', { x: 0, y: 0.5 }, null).points, 10)
  assert.equal(scoreShot(r, 'goal', { x: 3, y: 2 }, null).points, 20)
  assert.equal(scoreShot(r, 'goal', { x: 1, y: 1 }, { x: 1.2, y: 1 }).points, 25)
  assert.equal(scoreShot(r, 'goal', { x: 3, y: 2 }, { x: 3, y: 2 }).points, 35 * 2)
  assert.equal(r.score, 125)
  assert.equal(scoreShot(r, 'save', { x: 0, y: 1 }, null).points, 0)
  assert.deepEqual([r.streak, r.bestStreak, r.misses, r.goals], [0, 4, 1, 4])
  assert.equal(multiplier(100), 5)
  assert.equal(MAX_MISSES, 3)
})

test('wind and moving targets come with the levels', () => {
  assert.equal(levelFor(0), 1)
  assert.equal(levelFor(4), 2)
  assert.equal(windFor(3, 1), 0)
  assert.ok(windFor(4, 1) > 0 && windFor(4, 0) < 0)
  assert.ok(Math.abs(windFor(99, 1)) <= 1.2)
  assert.equal(targetAt(1, 5), null)
  for (let t = 0; t < 60; t += 0.5) {
    const p = targetAt(9, t)
    assert.ok(Math.abs(p.x) < GOAL_W / 2 - 0.6 && p.y > 0.6 && p.y < GOAL_H - 0.6)
  }
})
