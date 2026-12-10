import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ACHIEVEMENTS,
  BASE_ROWS,
  BUILDINGS,
  CROPS,
  DAY_MS,
  MANUAL_END_PROGRESS,
  SAVE_VERSION,
  SEASON_CONFIG,
  applyTool,
  buyAnimal,
  buyBuilding,
  buyLand,
  buySeed,
  canEndDay,
  catchUp,
  checkAchievements,
  claimQuest,
  cropStage,
  dayProgress,
  dayRemainingMs,
  deliverContract,
  endDay,
  farmScore,
  feedAnimals,
  freshFarm,
  levelInfo,
  makeContract,
  migrateFarm,
  seasonOf,
  sellAll,
  sellCrop,
  storeCap,
  storeCount,
} from '../src/game/farmLogic.js'

const NOW = Date.UTC(2026, 11, 10, 12, 0, 0)
const withSeeds = (farm, crop, n) => ({ ...farm, seeds: { ...farm.seeds, [crop]: n } })

test('المزرعة الجديدة تحمل إصدار الحفظ وكل الحقول الجديدة', () => {
  const farm = freshFarm(NOW)
  assert.equal(farm.v, SAVE_VERSION)
  assert.equal(farm.rows, BASE_ROWS)
  assert.equal(farm.tiles.length, BASE_ROWS * BASE_ROWS)
  assert.equal(farm.dayStartedAt, NOW)
  assert.deepEqual(farm.animals, [])
  assert.deepEqual(farm.buildings, { well: false, silo: false, barn: false })
  assert.equal(farm.xp, 0)
  assert.equal(levelInfo(farm.xp).level, 1)
})

test('الزرع يستهلك بذرة، والسقي مرة واحدة يوميًا', () => {
  const farm = withSeeds(freshFarm(NOW), 'radish', 2)
  const planted = applyTool(farm, 0, 'plant', 'radish')
  assert.equal(planted.ok, true)
  assert.equal(planted.code, 'planted')
  assert.equal(planted.farm.seeds.radish, 1)
  assert.equal(planted.farm.tiles[0].type, 'planted')

  const watered = applyTool(planted.farm, 0, 'water')
  assert.equal(watered.ok, true)
  assert.equal(watered.farm.tiles[0].watered, true)
  assert.equal(watered.farm.today.watered, 1)

  const again = applyTool(watered.farm, 0, 'water')
  assert.equal(again.code, 'alreadyWatered')
})

test('لا حصاد قبل النضج، والحصاد يذهب للمخزن لا للذهب', () => {
  let farm = withSeeds(freshFarm(NOW), 'radish', 1)
  farm = applyTool(farm, 0, 'plant', 'radish').farm
  const early = applyTool(farm, 0, 'harvest')
  assert.equal(early.code, 'notRipe')
  assert.ok(early.days > 0)

  farm = applyTool(farm, 0, 'water').farm
  for (let i = 0; i < 3; i++) {
    farm = applyTool(farm, 0, 'water').farm
    farm = endDay(farm, NOW + (i + 1) * DAY_MS, { rand: () => 0.9 }).farm
  }
  const ripe = cropStage(farm.tiles[0])
  assert.equal(ripe.ready, true)

  const moneyBefore = farm.money
  const harvested = applyTool(farm, 0, 'harvest')
  assert.equal(harvested.ok, true)
  assert.equal(harvested.farm.store.radish, 1)
  assert.equal(harvested.farm.stats.harvested, 1)
  assert.ok(harvested.farm.money >= moneyBefore)
  assert.equal(harvested.farm.tiles[0].type, 'soil')
})

test('الموسم يضاعف النمو: الربيع أسرع من الشتاء', () => {
  const planted = (day) => {
    const farm = withSeeds({ ...freshFarm(NOW), day }, 'carrot', 1)
    const p = applyTool(farm, 0, 'plant', 'carrot')
    return applyTool(p.farm, 0, 'water').farm
  }
  const spring = endDay(planted(1), NOW + DAY_MS, { rand: () => 0.9 }).farm
  const winter = endDay(planted(22), NOW + DAY_MS, { rand: () => 0.9 }).farm
  assert.ok(spring.tiles[0].growth > winter.tiles[0].growth)
  assert.equal(SEASON_CONFIG[seasonOf(22)].growth, 0.5)
})

test('المحصول غير المسقي يجفّ ويذبل بعد يومين', () => {
  let farm = withSeeds(freshFarm(NOW), 'carrot', 1)
  farm = applyTool(farm, 0, 'plant', 'carrot').farm
  const first = endDay(farm, NOW + DAY_MS, { rand: () => 0.9 })
  assert.equal(first.wilted, 0)
  assert.equal(first.farm.tiles[0].dry, 1)
  const second = endDay(first.farm, NOW + 2 * DAY_MS, { rand: () => 0.9 })
  assert.equal(second.wilted, 1)
  assert.equal(second.farm.tiles[0].type, 'soil')
})

test('البئر يسقي الحقل تلقائيًا في اليوم التالي', () => {
  const base = freshFarm(NOW)
  let farm = withSeeds({ ...base, buildings: { ...base.buildings, well: true } }, 'carrot', 1)
  farm = applyTool(farm, 0, 'plant', 'carrot').farm
  const day = endDay(farm, NOW + DAY_MS, { rand: () => 0.9 })
  assert.equal(day.farm.tiles[0].watered, true)
})

test('المطر يسقي الحقل في اليوم التالي', () => {
  let farm = withSeeds(freshFarm(NOW), 'radish', 1)
  farm = applyTool(farm, 0, 'plant', 'radish').farm
  const rainy = endDay(farm, NOW + DAY_MS, { rand: () => 0.1 })
  assert.equal(rainy.farm.weather, 'rain')
  assert.equal(rainy.farm.tiles[0].watered, true)
})

test('البيع يتغيّر سعره باليوم ولا يتجاوز المخزون', () => {
  const farm = { ...freshFarm(NOW), store: { radish: 3 } }
  const one = sellCrop(farm, 'radish', 1)
  assert.equal(one.ok, true)
  assert.equal(one.farm.store.radish, 2)
  assert.ok(one.gold >= 12 && one.gold <= 16, 'السعر داخل نطاق ‎±10%')

  const tooMany = sellCrop(farm, 'potato', 1)
  assert.equal(tooMany.ok, false)

  const all = sellAll(farm)
  assert.equal(all.ok, true)
  assert.equal(all.gold, one.gold * 3)
  assert.equal(storeCount(all.farm), 0)
})

test('المخزن محدود، والصومعة توسّعه', () => {
  const small = { ...freshFarm(NOW), store: Object.fromEntries(Object.keys(CROPS).map((k) => [k, 8])) }
  assert.equal(storeCap(small), 40)
  const full = { ...small, store: { radish: 40 } }
  let farm = withSeeds(full, 'radish', 1)
  farm = applyTool(farm, 0, 'plant', 'radish').farm
  farm = { ...farm, tiles: farm.tiles.map((t, i) => (i === 0 ? { ...t, growth: 2 } : t)) }
  const blocked = applyTool(farm, 0, 'harvest')
  assert.equal(blocked.code, 'storeFull')

  const silo = buyBuilding({ ...freshFarm(NOW), money: 500, xp: 200 }, 'silo')
  assert.equal(silo.ok, true)
  assert.equal(storeCap(silo.farm), 120)
})

test('شراء البذور يحترم الذهب والمستوى', () => {
  const poor = { ...freshFarm(NOW), money: 3 }
  assert.equal(buySeed(poor, 'radish', 1).code, 'noMoney')
  assert.equal(buySeed(freshFarm(NOW), 'corn', 1).code, 'locked')

  const rich = { ...freshFarm(NOW), money: 200, xp: 400 }
  const bought = buySeed(rich, 'wheat', 2)
  assert.equal(bought.ok, true)
  assert.equal(bought.farm.seeds.wheat, 2)
  assert.equal(bought.farm.money, 200 - CROPS.wheat.cost * 2)
})

test('الحيوانات تحتاج حظيرة وأكلًا وتُنتج عند نهاية اليوم', () => {
  assert.equal(buyAnimal(freshFarm(NOW), 'chicken').code, 'needBarn')

  let farm = { ...freshFarm(NOW), money: 1000, xp: 600, buildings: { ...freshFarm(NOW).buildings, barn: true } }
  const bought = buyAnimal(farm, 'chicken')
  assert.equal(bought.ok, true)
  assert.equal(bought.farm.animals.length, 1)

  const fed = feedAnimals(bought.farm)
  assert.equal(fed.ok, true)
  const moneyBefore = fed.farm.money
  const day = endDay(fed.farm, NOW + DAY_MS, { rand: () => 0.9 })
  assert.ok(day.farm.money > moneyBefore, 'الحيوان المطعمّ يُنتج ذهبًا')
  assert.equal(day.farm.animals[0].fed, false)
  assert.equal(feedAnimals(day.farm).ok, true, 'يُطعم من جديد في اليوم التالي')
})

test('الأرض تتوسّع وتحفظ المربعات القديمة', () => {
  const farm = { ...freshFarm(NOW), money: 2000, xp: 900 }
  farm.tiles[0] = { type: 'planted', crop: 'radish', growth: 1, watered: true, dry: 0 }
  const land = buyLand(farm)
  assert.equal(land.ok, true)
  assert.equal(land.farm.rows, BASE_ROWS + 1)
  assert.equal(land.farm.tiles.length, (BASE_ROWS + 1) ** 2)
  assert.equal(land.farm.tiles[0].crop, 'radish')
})

test('العقد والمهام تمنح مكافآتها مرة واحدة', () => {
  const contract = { crop: 'radish', qty: 5, gold: 100, done: false }
  const farm = { ...freshFarm(NOW), store: { radish: 6 }, contract }
  const done = deliverContract(farm)
  assert.equal(done.ok, true)
  assert.equal(done.farm.money, farm.money + 100)
  assert.equal(done.farm.store.radish, 1)
  assert.equal(done.farm.stats.contracts, 1)
  assert.equal(deliverContract(done.farm).code, 'contractNone')

  const ready = { ...freshFarm(NOW), today: { harvested: 12, watered: 0, earned: 0 } }
  const claimed = claimQuest(ready, 'harvest')
  assert.equal(claimed.ok, true)
  assert.equal(claimQuest(claimed.farm, 'harvest').code, 'questClaimed')
  assert.equal(claimQuest(freshFarm(NOW), 'water').code, 'questNotDone')
})

test('العقد الجديد داخل المحاصيل المفتوحة', () => {
  const low = makeContract(freshFarm(NOW), () => 0.99)
  assert.equal(CROPS[low.crop].level <= 1, true)
  assert.ok(low.qty >= 4 && low.qty <= 8)
  assert.ok(low.gold > 0)
})

test('الإنجازات تُمنح مرة واحدة فقط', () => {
  const farm = { ...freshFarm(NOW), stats: { ...freshFarm(NOW).stats, harvested: 1 } }
  const once = checkAchievements(farm)
  assert.ok(once.achievements.includes('firstHarvest'))
  const twice = checkAchievements(once)
  assert.equal(twice.achievements.length, once.achievements.length)
  assert.equal(twice.money, once.money)
  assert.ok(ACHIEVEMENTS.length >= 8)
})

test('وقت اليوم: التقدّم، والباقي، وشرط الإنهاء اليدوي', () => {
  const farm = freshFarm(NOW)
  assert.equal(dayProgress(farm, NOW), 0)
  assert.equal(dayProgress(farm, NOW + DAY_MS / 2), MANUAL_END_PROGRESS)
  assert.equal(dayRemainingMs(farm, NOW + DAY_MS), 0)
  assert.equal(canEndDay(farm, NOW + DAY_MS / 2 - 1), false)
  assert.equal(canEndDay(farm, NOW + DAY_MS / 2), true)
})

test('النقاط لا تُبنى على عدد الأيام، فتكديس الأيام لا يرفعها', () => {
  const base = freshFarm(NOW)
  let spam = base
  for (let i = 0; i < 20; i++) spam = endDay(spam, NOW + i * 1000, { rand: () => 0.9 }).farm
  assert.equal(farmScore(spam), farmScore(base))

  const sold = sellCrop({ ...base, store: { radish: 10 } }, 'radish', 10)
  assert.ok(farmScore(sold.farm) > farmScore(base))
})

test('الترحيل من v1 يحفظ الذهب والأيام والمربعات ولا يمحوها', () => {
  const old = {
    day: 14,
    money: 275,
    weather: 'rain',
    season: 'autumn',
    seeds: { radish: 2, carrot: 0, pumpkin: 1 },
    tiles: Array.from({ length: 25 }, (_, i) =>
      i < 3 ? { type: 'planted', crop: 'carrot', growth: 2, watered: true } : { type: 'grass', crop: null, growth: 0, watered: false },
    ),
    totalHarvested: 41,
  }
  const farm = migrateFarm(old, NOW)
  assert.equal(farm.v, SAVE_VERSION)
  assert.equal(farm.day, 14)
  assert.equal(farm.money, 275)
  assert.equal(farm.rows, 5)
  assert.equal(farm.tiles.length, 25)
  assert.equal(farm.tiles[0].crop, 'carrot')
  assert.equal(farm.stats.harvested, 41)
  assert.ok(farm.xp > 0, 'الخبرة تُشتق من الحصاد السابق')
  assert.equal(farm.dayStartedAt, NOW)
})

test('الترحيل يقبل حفظًا تالفًا بلا انفجار', () => {
  for (const bad of [null, undefined, {}, { tiles: 'x' }, { day: -5, money: 'abc' }]) {
    const farm = migrateFarm(bad, NOW)
    assert.equal(farm.v, SAVE_VERSION)
    assert.ok(farm.tiles.length >= 25)
    assert.ok(Number.isFinite(farm.money))
    assert.ok(farm.day >= 1)
  }
})

test('تعويض الأيام الغائبة محدود بثلاثة أيام', () => {
  const farm = freshFarm(NOW)
  const away = catchUp(farm, NOW + 10 * DAY_MS, { rand: () => 0.9 })
  assert.equal(away.days, 3)
  assert.equal(away.farm.day, 4)
  assert.equal(catchUp(farm, NOW + DAY_MS / 3).days, 0)
})

test('لا طريق مسدود: مكافأة السلسلة وحدها تكفي بذرة كل يوم', () => {
  const stuck = { ...freshFarm(NOW), money: 0, seeds: { radish: 0, carrot: 0 }, store: {} }
  const day = endDay(stuck, NOW + DAY_MS, { rand: () => 0.9 })
  assert.ok(day.farm.money >= CROPS.radish.cost, 'الذهب اليومي يكفي بذرة')
  assert.equal(buySeed(day.farm, 'radish', 1).ok, true)
})

test('البناء لا يتكرر ويحترم المستوى', () => {
  const poor = { ...freshFarm(NOW), money: 10, xp: 200 }
  assert.equal(buyBuilding(poor, 'well').code, 'noMoney')

  const rich = { ...freshFarm(NOW), money: 900, xp: 400 }
  const built = buyBuilding(rich, 'well')
  assert.equal(built.ok, true)
  assert.equal(built.farm.buildings.well, true)
  assert.equal(buyBuilding(built.farm, 'well').code, 'owned')
})
