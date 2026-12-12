import test from 'node:test'
import assert from 'node:assert/strict'
import {
  DISHES,
  MAX_TABLES,
  applyLeave,
  applyServe,
  buyUpgrade,
  checkAchievements,
  comboBonus,
  cookSecondsFor,
  endShift,
  freshRestaurant,
  isUnlocked,
  migrateRestaurant,
  patienceFor,
  pickOrder,
  restaurantLevel,
  restaurantScore,
  serveReward,
  stationSlots,
  tableCount,
  tipFor,
  unlockedDishes,
  upgradeCost,
} from '../src/game/restaurantLogic.js'

test('الحالة الجديدة: ٥٠ ذهبًا و٣ طاولات ومحطة طبخ واحدة', () => {
  const s = freshRestaurant()
  assert.equal(s.money, 50)
  assert.equal(tableCount(s), 3)
  assert.equal(stationSlots(s), 1)
  assert.equal(restaurantLevel(s), 1)
  assert.deepEqual(unlockedDishes(s), ['salad', 'drink'])
})

test('الأطباق تُفتح بالمستوى', () => {
  const s = { ...freshRestaurant(), xp: 180 } // مستوى ٣: ‎50+130‎ خبرة تراكمية
  assert.equal(restaurantLevel(s), 3)
  assert.equal(isUnlocked(s, 'corn'), true)
  assert.equal(isUnlocked(s, 'pie'), false)
  assert.equal(unlockedDishes(s).includes('soup'), true)
})

test('أوقات الطبخ تتأثر بالسكاكين الحادة وفرن الطوب للفطيرة فقط', () => {
  const base = freshRestaurant()
  assert.equal(cookSecondsFor(base, 'pie'), 5)
  const knives = { ...base, upgrades: { knives: true } }
  assert.equal(cookSecondsFor(knives, 'pie'), 4)
  assert.equal(cookSecondsFor(knives, 'salad'), 1.6)
  const oven = { ...base, upgrades: { oven: true } }
  assert.equal(cookSecondsFor(oven, 'pie'), 2.5)
  assert.equal(cookSecondsFor(oven, 'soup'), 3)
})

test('البقشيش حسب نسبة الصبر، والصينية الذهبية تضاعفه', () => {
  const s = freshRestaurant()
  assert.equal(tipFor(s, 'salad', 0.9), 12)
  assert.equal(tipFor(s, 'salad', 0.5), 6)
  assert.equal(tipFor(s, 'salad', 0.2), 2)
  assert.equal(tipFor(s, 'salad', 0.05), 0)
  const tray = { ...s, upgrades: { tray: true } }
  assert.equal(tipFor(tray, 'salad', 0.9), 24)
})

test('الصبر يزيد بـ«قائمة أنيقة» ويتباين بالرول', () => {
  const s = freshRestaurant()
  assert.equal(patienceFor(s, 'salad', 0), 22)
  const menu = { ...s, upgrades: { menu: true } }
  assert.equal(patienceFor(menu, 'salad', 0), 28)
  assert.ok(patienceFor(s, 'pie', 1) > patienceFor(s, 'pie', 0))
})

test('التقديم يضيف الثمن والبقشيش والخبرة ويحدّث الإحصاءات', () => {
  const s = freshRestaurant()
  const res = applyServe(s, 'salad', 0.9, 1)
  assert.equal(res.ok, true)
  assert.deepEqual(res.reward, { price: 24, tip: 12, bonus: 0, total: 36, xp: 6 })
  assert.equal(res.state.money, 86)
  assert.equal(res.state.xp, 6)
  assert.equal(res.state.stats.served, 1)
  assert.equal(res.state.stats.earned, 36)
  assert.equal(comboBonus(3), 6)
  assert.equal(comboBonus(20), 20)
  assert.equal(serveReward(s, 'salad', 0.9, 3).total, 42)
})

test('طبق مجهول لا يغيّر الحالة', () => {
  const s = freshRestaurant()
  const res = applyServe(s, 'pizza', 1, 1)
  assert.equal(res.ok, false)
  assert.equal(res.state, s)
})

test('الشراء: مرة واحدة للترقيات العادية، والطاولات متكررة حتى الحد الأقصى', () => {
  let s = { ...freshRestaurant(), money: 1000 }
  const bought = buyUpgrade(s, 'knives')
  assert.equal(bought.ok, true)
  assert.equal(bought.state.money, 700)
  assert.equal(buyUpgrade(bought.state, 'knives').ok, false)
  for (let i = 0; i < 3; i++) {
    const r = buyUpgrade(s, 'table')
    assert.equal(r.ok, true)
    s = r.state
  }
  assert.equal(tableCount(s), MAX_TABLES)
  assert.equal(buyUpgrade(s, 'table').code, 'maxTables')
  assert.equal(upgradeCost(freshRestaurant(), 'table'), 150)
  assert.equal(upgradeCost({ ...freshRestaurant(), tablesBought: 1 }, 'table'), 300)
})

test('الشراء بلا مال كافٍ يفشل بلا تغيير', () => {
  const s = freshRestaurant()
  const res = buyUpgrade(s, 'stove')
  assert.equal(res.ok, false)
  assert.equal(res.code, 'poor')
  assert.equal(res.state, s)
})

test('محطة ثانية بالترقية وثالثة عند المستوى ٦ بحد أقصى', () => {
  const s = { ...freshRestaurant(), upgrades: { stove: true }, xp: 1050 } // مستوى ٦ تراكميًا
  assert.equal(stationSlots(s), 3)
  const low = { ...freshRestaurant(), upgrades: { stove: true } }
  assert.equal(stationSlots(low), 2)
})

test('pickOrder يختار من المفتوح فقط', () => {
  const s = freshRestaurant()
  assert.equal(pickOrder(s, 0), 'salad')
  assert.equal(pickOrder(s, 0.99), 'drink')
  const rich = { ...freshRestaurant(), xp: 5000 }
  assert.ok(DISHES[pickOrder(rich, 0.5)])
})

test('المغادرة الغاضبة وإنهاء الوردية يحدّثان العدادات', () => {
  const s = applyLeave(freshRestaurant()).state
  assert.equal(s.stats.leaves, 1)
  const e = endShift(s)
  assert.equal(e.stats.shifts, 1)
  assert.equal(restaurantScore(e), 0)
})

test('الإنجاز الأول يُمنح مرة واحدة فقط', () => {
  const served = applyServe(freshRestaurant(), 'salad', 0.5, 1).state
  const first = checkAchievements(served)
  assert.deepEqual(first.gained, ['firstServe'])
  assert.equal(first.state.money, served.money + 20)
  const second = checkAchievements(first.state)
  assert.deepEqual(second.gained, [])
})

test('الترحيل من حفظ تالف/قديم يرجع لوضع سليم', () => {
  assert.equal(migrateRestaurant(null).money, 50)
  const bad = migrateRestaurant({ money: -5, xp: 'x', tablesBought: 99, upgrades: { stove: 1, table: true } })
  assert.equal(bad.money, 0)
  assert.equal(bad.tablesBought, 3)
  assert.equal(bad.upgrades.stove, true)
  assert.equal(bad.upgrades.table, undefined)
  assert.ok(DISHES.salad)
})
