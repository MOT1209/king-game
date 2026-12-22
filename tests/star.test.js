import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  MISSIONS, UPGRADES, WEAPONS, WEAPON_DROPS, addKill, bossHp, bossPattern, bossTargets, buyUpgrade, dailyMissions,
  finishRun, isBossLevel, mergeProfile, newProgress, revision, rollDrop, runParams, upgradePrice,
} from '../src/game/starLogic.js'

const DAY = '2026-12-22'
const profile = (o = {}) => mergeProfile({ ...o }, DAY)
const kills = (p, n, kind = 'fighter') => { for (let i = 0; i < n; i++) addKill(p, kind) }

test('ten kills raise the level; a boss level ends only with its boss', () => {
  const p = newProgress()
  kills(p, 40)
  assert.equal(p.level, 5)
  assert.ok(isBossLevel(p.level))
  kills(p, 30)
  assert.equal(p.level, 5)
  addKill(p, 'boss')
  assert.equal(p.level, 6)
  assert.equal(p.bosses, 1)
  // kills made during the boss fight do not carry over
  kills(p, 9)
  assert.equal(p.level, 6)
  addKill(p, 'heavy')
  assert.equal(p.level, 7)
  assert.equal(p.score, 40 * 10 + 30 * 10 + 200 + 90 + 25)
})

test('the boss grows with the level and changes its pattern', () => {
  assert.ok(bossHp(10) > bossHp(5))
  assert.deepEqual([1, 0.5, 0.1].map(bossPattern), ['aimed', 'fan', 'ring'])
  for (const k of ['aimed', 'fan', 'ring']) assert.ok(bossTargets(k, 1, 2).some((s) => s.x === 1 && s.y === 2))
})

test('drops: every kind can fall, and heavy ships drop more', () => {
  assert.equal(rollDrop(false, 0.01, 0), 'laser')
  assert.equal(rollDrop(false, 0.01, 0.9999), 'homing')
  assert.equal(rollDrop(false, 0.07), 'shield')
  assert.equal(rollDrop(false, 0.2), 'coin')
  assert.equal(rollDrop(false, 0.5), null)
  assert.equal(rollDrop(true, 0.5), 'coin')
  for (const w of WEAPON_DROPS) assert.ok(WEAPONS[w].bolts.length)
})

test('upgrades cost coins, stop at the maximum and change the run', () => {
  assert.equal(buyUpgrade(profile({ coins: 59 }), 'hull'), null)
  let p = profile({ coins: 10000 })
  for (const price of UPGRADES[0].prices) {
    const before = p.coins
    p = buyUpgrade(p, 'hull')
    assert.equal(before - p.coins, price)
  }
  assert.equal(upgradePrice(p, 'hull'), null)
  assert.equal(buyUpgrade(p, 'hull'), null)
  assert.equal(runParams(p).maxShield, 160)
  assert.deepEqual(runParams(profile()), { maxShield: 100, fireMult: 1, damageMult: 1 })
})

test('three different missions a day, the same for everyone', () => {
  const seen = new Set()
  for (let i = 1; i <= 28; i++) {
    const day = `2026-12-${String(i).padStart(2, '0')}`
    const ids = dailyMissions(day).map((m) => m.id)
    assert.equal(new Set(ids).size, 3)
    assert.deepEqual(ids, dailyMissions(day).map((m) => m.id))
    ids.forEach((id) => seen.add(id))
  }
  assert.equal(seen.size, MISSIONS.length)
})

test('a finished mission pays once', () => {
  const run = { kills: 500, bosses: 3, coins: 100, pickups: 20, level: 16, score: 9000 }
  const today = dailyMissions(DAY)
  const first = finishRun(profile(), run, DAY)
  const paid = today.filter((m) => m.id !== 'runs')
  assert.deepEqual(first.completed, paid.map((m) => m.id))
  const base = 100 + 15 * 2 + 30
  assert.equal(first.earned, base + paid.reduce((n, m) => n + m.reward, 0))
  assert.equal(finishRun(first.profile, { ...run }, DAY).earned, base)
  // a new day starts new missions and keeps the coins
  const next = mergeProfile(first.profile, '2026-12-23')
  assert.deepEqual(next.daily, { day: '2026-12-23', progress: {}, done: [] })
  assert.equal(next.coins, first.profile.coins)
})

test('damaged saves are repaired, and spending never looks older', () => {
  const p = profile({ coins: 'x', upgrades: { hull: 99, rate: -3 }, stats: null, daily: { day: DAY, progress: null, done: 'no' } })
  assert.equal(p.coins, 0)
  assert.deepEqual(p.upgrades, { hull: 3, rate: 0, power: 0 })
  assert.equal(p.stats.runs, 0)
  const rich = profile({ coins: 100 })
  assert.ok(revision(buyUpgrade(rich, 'rate')) > revision(rich))
  assert.ok(revision(finishRun(rich, {}, DAY).profile) > revision(rich))
})
