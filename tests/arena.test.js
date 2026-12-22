import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DEFAULT_PROFILE,
  DAILY_RULES,
  mergeProfile,
  freshen,
  dailyRule,
  buyItem,
  equipItem,
  buyUpgrade,
  upgradePrice,
  runParams,
  coinsEarned,
  finishRun,
  lookOf,
} from '../src/game/arenaLogic.js'

const rich = (coins) => ({ ...structuredClone(DEFAULT_PROFILE), coins })

test('merge keeps defaults and drops unknown or invalid values', () => {
  const p = mergeProfile({
    coins: '42.9',
    owned: { armor: ['crimson', 'hacked'], blade: 'nope' },
    equipped: { armor: 'crimson', blade: 'void' },
    upgrades: { vitality: 9, edge: -2, agility: '1' },
    stats: { runs: 3 },
  })
  assert.equal(p.coins, 42)
  assert.deepEqual(p.owned.armor, ['steel', 'crimson'])
  assert.equal(p.equipped.armor, 'crimson')
  assert.equal(p.equipped.blade, 'frost') // not owned → default
  assert.deepEqual(p.upgrades, { vitality: 3, edge: 0, agility: 1 })
  assert.equal(p.stats.runs, 3)
  assert.deepEqual(mergeProfile(null), DEFAULT_PROFILE)
})

test('daily rule is the same for everyone on a day and cycles over days', () => {
  assert.equal(dailyRule('2026-12-19'), dailyRule('2026-12-19'))
  assert.ok(DAILY_RULES.includes(dailyRule('2026-12-19')))
  const seen = new Set()
  for (let d = 1; d <= 28; d++) seen.add(dailyRule(`2026-02-${String(d).padStart(2, '0')}`))
  assert.ok(seen.size >= 4, 'rules vary across a month')
})

test('buying and equipping cosmetics', () => {
  assert.equal(buyItem(rich(100), 'armor', 'crimson'), null) // 150 needed
  const p = buyItem(rich(200), 'armor', 'crimson')
  assert.equal(p.coins, 50)
  assert.equal(p.equipped.armor, 'crimson')
  assert.ok(p.owned.armor.includes('crimson'))
  const back = equipItem(p, 'armor', 'steel')
  assert.equal(back.equipped.armor, 'steel')
  assert.equal(equipItem(back, 'armor', 'ivory').equipped.armor, 'steel') // not owned
  // buying something owned just equips it, free
  const again = buyItem(back, 'armor', 'crimson')
  assert.equal(again.coins, 50)
  assert.equal(again.equipped.armor, 'crimson')
  assert.equal(lookOf(again).armor, 0xb3262b)
})

test('upgrades have three levels with rising prices', () => {
  let p = rich(10000)
  assert.equal(upgradePrice(p, 'vitality'), 150)
  for (let i = 0; i < 3; i++) p = buyUpgrade(p, 'vitality')
  assert.equal(p.upgrades.vitality, 3)
  assert.equal(p.coins, 10000 - 150 - 350 - 700)
  assert.equal(upgradePrice(p, 'vitality'), null)
  assert.equal(buyUpgrade(p, 'vitality'), p) // at max: unchanged
  assert.equal(buyUpgrade(rich(10), 'edge'), null)
})

test('upgrades apply in normal play but not in the daily challenge', () => {
  const p = { ...rich(0), upgrades: { vitality: 2, edge: 3, agility: 1 } }
  const n = runParams(p, 'normal', '2026-12-19')
  assert.equal(n.maxHealth, 130)
  assert.ok(Math.abs(n.critChance - 0.3) < 1e-9)
  assert.ok(Math.abs(n.dashMult - 0.9) < 1e-9)
  assert.equal(n.rule, null)
  const d = runParams(p, 'daily', '2026-12-19')
  assert.equal(d.critChance, 0)
  assert.equal(d.dashMult, 1)
  assert.equal(d.rule, dailyRule('2026-12-19'))
  assert.ok(d.maxHealth === 100 || d.maxHealth === 50)
})

test('each daily rule changes the run', () => {
  const day = {}
  for (let i = 1; i <= 400 && Object.keys(day).length < DAILY_RULES.length; i++) {
    const dt = new Date(Date.UTC(2026, 0, i)).toISOString().slice(0, 10)
    day[dailyRule(dt)] ||= dt
  }
  const base = runParams(rich(0), 'normal')
  for (const rule of DAILY_RULES) {
    const r = runParams(rich(0), 'daily', day[rule])
    assert.equal(r.rule, rule)
    if (rule === 'goldrush') {
      assert.equal(coinsEarned({ coins: 5, wave: 3, rule }), 2 * coinsEarned({ coins: 5, wave: 3 }))
      continue
    }
    const changed = ['enemySpeed', 'bossEvery', 'waveHeal', 'enemyMax', 'spawnMult', 'heartMult', 'scoreMult', 'maxHealth'].some((k) => r[k] !== base[k])
    assert.ok(changed, rule + ' changes something')
  }
})

test('finishing a run adds coins, stats and today’s daily best', () => {
  const p = freshen(rich(10), '2026-12-19')
  assert.equal(coinsEarned({ coins: 4, wave: 5 }), 4 * 2 + 4 * 3)
  const r1 = finishRun(p, { coins: 4, wave: 5, score: 900, mode: 'daily', day: '2026-12-19' }, '2026-12-19')
  assert.equal(r1.earned, 20)
  assert.equal(r1.profile.coins, 30)
  assert.equal(r1.profile.stats.bestWave, 5)
  assert.equal(r1.profile.daily.best, 900)
  assert.equal(r1.dailyBest, true)
  const r2 = finishRun(r1.profile, { coins: 0, wave: 1, score: 100, mode: 'daily', day: '2026-12-19' }, '2026-12-19')
  assert.equal(r2.profile.daily.best, 900)
  assert.equal(r2.profile.daily.runs, 2)
  assert.equal(r2.dailyBest, false)
  // a run started yesterday does not count for today
  const r3 = finishRun(r2.profile, { coins: 0, wave: 1, score: 5000, mode: 'daily', day: '2026-12-19' }, '2026-12-20')
  assert.equal(r3.profile.daily.day, '2026-12-20')
  assert.equal(r3.profile.daily.best, 0)
  // normal runs never touch the daily record
  const r4 = finishRun(r1.profile, { coins: 1, wave: 2, score: 99999, mode: 'normal' }, '2026-12-19')
  assert.equal(r4.profile.daily.best, 900)
})
