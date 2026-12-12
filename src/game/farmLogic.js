/**
 * منطق المزرعة (مشترك بين الواجهة والمشهد ثلاثي الأبعاد) — دوال نقية بلا React ولا Three.
 * الرسائل تُعاد كرموز (code) وتُترجم في الواجهة من القاموس: farm.msg.<code>
 *
 * النسخة الثانية من الحفظ (v:2): مخزن، خبرة ومستوى، مواسم متعاقبة، حيوانات،
 * مبانٍ، عقود، مهام يومية، إنجازات، ووقت يوم حقيقي. الترحيل من v1 في migrateFarm
 * حتى لا يضيع حفظ أي لاعب عند توسيع الحقل أو تغيير الشكل.
 */

export const SAVE_VERSION = 2

export const BASE_ROWS = 5
export const MAX_ROWS = 8
export const FARM_SIZE = BASE_ROWS * BASE_ROWS // متوافق مع الملفات القديمة

/** يوم المزرعة الحقيقي (٤ دقائق)، ويُسمح بإنهائه يدويًا بعد نصفه. */
export const DAY_MS = 4 * 60 * 1000
export const MANUAL_END_PROGRESS = 0.5
export const MAX_OFFLINE_DAYS = 3
export const START_MONEY = 40

export const SEASONS = ['spring', 'summer', 'autumn', 'winter']

/** الموسم يتبع اليوم: كل سبعة أيام فصل. لا عشوائية، فلا يضيع عند إعادة التحميل. */
export const seasonOf = (day) => SEASONS[Math.floor((Math.max(1, Math.floor(day || 1)) - 1) / 7) % SEASONS.length]

export const SEASON_CONFIG = {
  spring: { growth: 1.2, leaf: 0x4ade80, fruit: 0xe9538a, sky: 0xa8dcff },
  summer: { growth: 1.0, leaf: 0x65c466, fruit: 0xf97316, sky: 0xa9e2ff },
  autumn: { growth: 0.8, leaf: 0x8f7a3a, fruit: 0xf59e0b, sky: 0xd9c7a3 },
  winter: { growth: 0.5, leaf: 0x7a8f7a, fruit: 0x9ad0e0, sky: 0xcdd9e5 },
}

/** محاصيل بستّة أنواع: كل محصول يُفتح عند مستوى، ولكل واحد شكل ولون في المشهد. */
export const CROPS = {
  radish: { emoji: '🥬', cost: 5, sell: 14, days: 2, xp: 5, level: 1, leaf: 0x4ade80, fruit: 0xe9538a, shape: 'leaf' },
  carrot: { emoji: '🥕', cost: 12, sell: 34, days: 3, xp: 7, level: 1, leaf: 0x65c466, fruit: 0xf97316, shape: 'root' },
  wheat: { emoji: '🌾', cost: 18, sell: 52, days: 3, xp: 9, level: 2, leaf: 0xc9b74f, fruit: 0xe8c46a, shape: 'stalk' },
  tomato: { emoji: '🍅', cost: 30, sell: 88, days: 4, xp: 12, level: 3, leaf: 0x3f8a45, fruit: 0xe23b3b, shape: 'bush' },
  pumpkin: { emoji: '🎃', cost: 28, sell: 85, days: 4, xp: 13, level: 3, leaf: 0x3f8a45, fruit: 0xf59e0b, shape: 'gourd' },
  corn: { emoji: '🌽', cost: 45, sell: 135, days: 5, xp: 16, level: 5, leaf: 0x5aa34a, fruit: 0xf2cd3a, shape: 'corn' },
}
export const CROP_KEYS = Object.keys(CROPS)

/** الحيوانات تُنتج ذهبًا عند نهاية اليوم إذا أُطعمت. */
export const ANIMALS = {
  chicken: { emoji: '🐔', cost: 100, price: 16, feed: 4, xp: 2, limit: 4, level: 2, product: 'egg' },
  cow: { emoji: '🐄', cost: 300, price: 34, feed: 8, xp: 5, limit: 3, level: 4, product: 'milk' },
}
export const ANIMAL_KEYS = Object.keys(ANIMALS)
export const PRODUCT_PRICE = { egg: 16, milk: 34 }

export const BUILDINGS = {
  well: { emoji: '🪣', cost: 180, level: 2 },
  silo: { emoji: '🏚️', cost: 180, level: 2 },
  barn: { emoji: '🛖', cost: 250, level: 2 },
}
export const BUILDING_KEYS = Object.keys(BUILDINGS)

export const LAND_STEPS = [
  { rows: 6, cost: 300, level: 3 },
  { rows: 7, cost: 650, level: 5 },
  { rows: 8, cost: 1100, level: 7 },
]

export const QUESTS = [
  { id: 'harvest', goal: 10, gold: 60, xp: 10 },
  { id: 'water', goal: 12, gold: 50, xp: 8 },
  { id: 'earn', goal: 200, gold: 80, xp: 12 },
]

export const ACHIEVEMENTS = [
  { id: 'firstHarvest', gold: 20, xp: 5, test: (f) => f.stats.harvested >= 1 },
  { id: 'harvest50', gold: 80, xp: 15, test: (f) => f.stats.harvested >= 50 },
  { id: 'harvest200', gold: 250, xp: 30, test: (f) => f.stats.harvested >= 200 },
  { id: 'level5', gold: 150, xp: 20, test: (f) => levelInfo(f.xp).level >= 5 },
  { id: 'days7', gold: 120, xp: 20, test: (f) => f.stats.daysPlayed >= 7 },
  { id: 'rich1000', gold: 200, xp: 25, test: (f) => f.stats.soldValue >= 1000 },
  { id: 'farmer1', gold: 60, xp: 10, test: (f) => (f.animals || []).length >= 1 },
  { id: 'contract3', gold: 120, xp: 15, test: (f) => f.stats.contracts >= 3 },
]

const int = (v, d = 0) => {
  const n = Math.round(Number(v))
  return Number.isFinite(n) ? n : d
}
const num = (v, d = 0) => {
  const n = Number(v)
  return Number.isFinite(n) ? n : d
}
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v)

/** ثمن اليوم: يتغيّر ‎±10% حسب اليوم والمحصول — ثابت داخل اليوم الواحد. */
function hashStr(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967296
}
export function dayPrice(farm, key) {
  const conf = CROPS[key] || ANIMALS[key]
  if (!conf) return 0
  const base = conf.sell || conf.price || 0
  const mod = 0.9 + hashStr(`${key}:${farm && farm.day ? farm.day : 1}`) * 0.2
  return Math.max(1, Math.round(base * mod))
}

// ── المستوى والخبرة ─────────────────────────────────────────
export const levelNeed = (level) => 50 + (Math.max(1, int(level, 1)) - 1) * 80

export function levelInfo(xp) {
  let level = 1
  let left = Math.max(0, num(xp, 0))
  while (left >= levelNeed(level) && level < 40) {
    left -= levelNeed(level)
    level++
  }
  const need = levelNeed(level)
  return { level, into: Math.round(left), need, progress: clamp(left / need, 0, 1) }
}

export const unlockedCrop = (key, level) => !!(CROPS[key] && CROPS[key].level <= level)

// ── الحالة الابتدائية ───────────────────────────────────────
const emptyTile = () => ({ type: 'grass', crop: null, growth: 0, watered: false, dry: 0 })
const soilTile = () => ({ type: 'soil', crop: null, growth: 0, watered: false, dry: 0 })

function makeTiles(rows) {
  return Array.from({ length: rows * rows }, emptyTile)
}

export const storeCap = (farm) => (farm && farm.buildings && farm.buildings.silo ? 120 : 40)
export const storeCount = (farm) =>
  Object.values((farm && farm.store) || {}).reduce((sum, n) => sum + Math.max(0, int(n)), 0)

function freshToday() {
  return { harvested: 0, watered: 0, earned: 0 }
}
function freshStats() {
  return { harvested: 0, soldValue: 0, earned: 0, daysPlayed: 0, contracts: 0 }
}

export function freshFarm(now = Date.now()) {
  return {
    v: SAVE_VERSION,
    day: 1,
    dayStartedAt: now,
    money: START_MONEY,
    weather: 'sun',
    rows: BASE_ROWS,
    tiles: makeTiles(BASE_ROWS),
    seeds: { radish: 3, carrot: 1 },
    store: {},
    xp: 0,
    animals: [],
    buildings: { well: false, silo: false, barn: false },
    contract: null,
    quests: freshToday(),
    questClaimed: [],
    achievements: [],
    today: freshToday(),
    stats: freshStats(),
    streak: 0,
    lastDayAt: 0,
  }
}

export function cropStage(tile) {
  if (!tile || tile.type !== 'planted') return null
  const crop = CROPS[tile.crop]
  if (!crop) return null
  const growth = Math.max(0, num(tile.growth, 0))
  if (growth >= crop.days) return { ready: true, emoji: crop.emoji, ratio: 1, growth, days: crop.days }
  return {
    ready: false,
    emoji: growth <= 0 ? '🌱' : growth < crop.days * 0.6 ? '🌿' : '🌾',
    ratio: Math.max(0.12, growth / crop.days),
    growth,
    days: crop.days,
  }
}

// ── الوقت ──────────────────────────────────────────────────
export const dayProgress = (farm, now = Date.now()) => {
  const start = num(farm && farm.dayStartedAt, now)
  return clamp((now - start) / DAY_MS, 0, 1)
}
export const dayRemainingMs = (farm, now = Date.now()) => Math.max(0, DAY_MS - (now - num(farm && farm.dayStartedAt, now)))
export const canEndDay = (farm, now = Date.now()) => dayProgress(farm, now) >= MANUAL_END_PROGRESS

// ── الأدوات على المربعات ───────────────────────────────────
export function applyTool(farm, index, tool, cropKey) {
  const i = int(index, -1)
  const tile = farm && farm.tiles ? farm.tiles[i] : null
  if (!tile) return { farm, code: 'invalid', ok: false }

  if (tool === 'plant') {
    if (tile.type === 'planted') return { farm, code: 'alreadyPlanted', ok: false }
    const conf = CROPS[cropKey]
    if (!conf) return { farm, code: 'pickCrop', ok: false }
    if (conf.level > levelInfo(farm.xp).level) return { farm, code: 'locked', crop: cropKey, n: conf.level, ok: false }
    if ((farm.seeds[cropKey] || 0) <= 0) return { farm, code: 'noSeeds', crop: cropKey, ok: false }
    const tiles = farm.tiles.slice()
    tiles[i] = { type: 'planted', crop: cropKey, growth: 0, watered: false, dry: 0 }
    return {
      farm: { ...farm, tiles, seeds: { ...farm.seeds, [cropKey]: (farm.seeds[cropKey] || 0) - 1 } },
      code: 'planted',
      crop: cropKey,
      ok: true,
    }
  }

  if (tool === 'water') {
    if (tile.type !== 'planted') return { farm, code: 'noCropWater', ok: false }
    if (tile.watered) return { farm, code: 'alreadyWatered', ok: false }
    const tiles = farm.tiles.slice()
    tiles[i] = { ...tile, watered: true, dry: 0 }
    return {
      farm: { ...farm, tiles, today: { ...farm.today, watered: (farm.today.watered || 0) + 1 } },
      code: 'watered',
      ok: true,
    }
  }

  // حصاد
  if (tile.type !== 'planted') return { farm, code: 'noCrop', ok: false }
  const conf = CROPS[tile.crop]
  if (!conf) return { farm, code: 'noCrop', ok: false }
  if (num(tile.growth, 0) < conf.days) {
    return { farm, code: 'notRipe', days: Math.ceil(conf.days - num(tile.growth, 0)), ok: false }
  }
  if (storeCount(farm) >= storeCap(farm)) return { farm, code: 'storeFull', ok: false }
  const tiles = farm.tiles.slice()
  tiles[i] = soilTile()
  const store = { ...farm.store, [tile.crop]: (farm.store[tile.crop] || 0) + 1 }
  const next = {
    ...farm,
    tiles,
    store,
    xp: farm.xp + conf.xp,
    today: { ...farm.today, harvested: (farm.today.harvested || 0) + 1 },
    stats: { ...farm.stats, harvested: farm.stats.harvested + 1 },
  }
  return {
    farm: checkAchievements(next),
    code: 'harvested',
    crop: tile.crop,
    gold: 0,
    n: store[tile.crop],
    ok: true,
  }
}

// ── الدكان ─────────────────────────────────────────────────
export function buySeed(farm, key, qty = 1) {
  const conf = CROPS[key]
  const n = Math.max(1, int(qty, 1))
  if (!conf) return { farm, code: 'unknownCrop', ok: false }
  if (conf.level > levelInfo(farm.xp).level) return { farm, code: 'locked', crop: key, n: conf.level, ok: false }
  const total = conf.cost * n
  if (farm.money < total) return { farm, code: 'noMoney', crop: key, n: total - farm.money, ok: false }
  return {
    farm: {
      ...farm,
      money: farm.money - total,
      seeds: { ...farm.seeds, [key]: (farm.seeds[key] || 0) + n },
    },
    code: 'bought',
    crop: key,
    n,
    ok: true,
  }
}

export function sellCrop(farm, key, qty = 1) {
  const n = Math.max(1, int(qty, 1))
  if (!CROPS[key]) return { farm, code: 'unknownCrop', ok: false }
  const have = Math.max(0, int((farm.store || {})[key], 0))
  if (have <= 0) return { farm, code: 'storeEmpty', crop: key, ok: false }
  const take = Math.min(have, n)
  const price = dayPrice(farm, key)
  const gold = price * take
  const next = {
    ...farm,
    money: farm.money + gold,
    store: { ...farm.store, [key]: have - take },
    xp: farm.xp + Math.max(1, Math.round((CROPS[key].xp * take) / 4)),
    today: { ...farm.today, earned: (farm.today.earned || 0) + gold },
    stats: { ...farm.stats, soldValue: farm.stats.soldValue + gold, earned: farm.stats.earned + gold },
  }
  return { farm: checkAchievements(next), code: 'sold', crop: key, n: take, gold, ok: true }
}

export function sellAll(farm) {
  let next = farm
  const lines = []
  for (const key of CROP_KEYS) {
    const have = int((next.store || {})[key], 0)
    if (have <= 0) continue
    const res = sellCrop(next, key, have)
    if (res.ok) {
      next = res.farm
      lines.push({ crop: key, n: res.n, gold: res.gold })
    }
  }
  if (!lines.length) return { farm, code: 'storeEmpty', ok: false }
  const gold = lines.reduce((s, l) => s + l.gold, 0)
  return { farm: next, code: 'soldAll', gold, lines, ok: true }
}

// ── الحيوانات والمباني والأرض ───────────────────────────────
export const animalCount = (farm, kind) => (farm.animals || []).filter((a) => a.kind === kind).length

export function buyAnimal(farm, kind) {
  const conf = ANIMALS[kind]
  if (!conf) return { farm, code: 'unknownAnimal', ok: false }
  if (!farm.buildings.barn) return { farm, code: 'needBarn', ok: false }
  if (conf.level > levelInfo(farm.xp).level) return { farm, code: 'locked', n: conf.level, ok: false }
  if (animalCount(farm, kind) >= conf.limit) return { farm, code: 'animalLimit', n: conf.limit, ok: false }
  if (farm.money < conf.cost) return { farm, code: 'noMoney', n: conf.cost - farm.money, ok: false }
  const next = {
    ...farm,
    money: farm.money - conf.cost,
    animals: [...farm.animals, { kind, fed: false }],
  }
  return { farm: checkAchievements(next), code: 'boughtAnimal', animal: kind, ok: true }
}

export function feedAnimals(farm) {
  const list = farm.animals || []
  if (!list.length) return { farm, code: 'noAnimals', ok: false }
  const hungry = list.filter((a) => !a.fed)
  if (!hungry.length) return { farm, code: 'alreadyFed', ok: false }
  const cost = hungry.reduce((s, a) => s + (ANIMALS[a.kind] ? ANIMALS[a.kind].feed : 0), 0)
  if (farm.money < cost) return { farm, code: 'noMoney', n: cost - farm.money, ok: false }
  return {
    farm: { ...farm, money: farm.money - cost, animals: list.map((a) => ({ ...a, fed: true })) },
    code: 'fed',
    n: hungry.length,
    gold: cost,
    ok: true,
  }
}

export function buyBuilding(farm, id) {
  const conf = BUILDINGS[id]
  if (!conf) return { farm, code: 'unknownBuilding', ok: false }
  if (farm.buildings[id]) return { farm, code: 'owned', ok: false }
  const level = levelInfo(farm.xp).level
  if (conf.level > level) return { farm, code: 'locked', n: conf.level, ok: false }
  if (farm.money < conf.cost) return { farm, code: 'noMoney', n: conf.cost - farm.money, ok: false }
  return {
    farm: { ...farm, money: farm.money - conf.cost, buildings: { ...farm.buildings, [id]: true } },
    code: 'built',
    build: id,
    ok: true,
  }
}

export const nextLand = (farm) => LAND_STEPS.find((s) => s.rows > (farm.rows || BASE_ROWS)) || null

export function buyLand(farm) {
  const step = nextLand(farm)
  if (!step) return { farm, code: 'landMax', ok: false }
  if (step.level > levelInfo(farm.xp).level) return { farm, code: 'locked', n: step.level, ok: false }
  if (farm.money < step.cost) return { farm, code: 'noMoney', n: step.cost - farm.money, ok: false }
  return {
    farm: { ...farm, money: farm.money - step.cost, rows: step.rows, tiles: resizeTiles(farm.tiles, step.rows) },
    code: 'landBought',
    n: step.rows,
    ok: true,
  }
}

function resizeTiles(tiles, rows) {
  const size = rows * rows
  const out = Array.from({ length: size }, (_, i) => {
    const t = Array.isArray(tiles) ? tiles[i] : null
    return t ? normalizeTile(t) : emptyTile()
  })
  return out
}

// ── العقود والمهام والإنجازات ──────────────────────────────
export function makeContract(farm, rand = Math.random) {
  const level = levelInfo(farm.xp).level
  const pool = CROP_KEYS.filter((k) => CROPS[k].level <= level)
  const key = pool[Math.floor(rand() * pool.length)] || 'radish'
  const qty = 4 + Math.floor(rand() * 5)
  return { crop: key, qty, gold: Math.round(CROPS[key].sell * qty * 1.6), done: false }
}

export function deliverContract(farm) {
  const c = farm.contract
  if (!c || c.done) return { farm, code: 'contractNone', ok: false }
  const have = int((farm.store || {})[c.crop], 0)
  if (have < c.qty) return { farm, code: 'contractMissing', crop: c.crop, n: c.qty - have, ok: false }
  const next = {
    ...farm,
    store: { ...farm.store, [c.crop]: have - c.qty },
    money: farm.money + c.gold,
    xp: farm.xp + 8,
    contract: { ...c, done: true },
    today: { ...farm.today, earned: (farm.today.earned || 0) + c.gold },
    stats: {
      ...farm.stats,
      earned: farm.stats.earned + c.gold,
      soldValue: farm.stats.soldValue + c.gold,
      contracts: farm.stats.contracts + 1,
    },
  }
  return { farm: checkAchievements(next), code: 'contractDone', gold: c.gold, crop: c.crop, ok: true }
}

export const questValue = (farm, id) => {
  const today = farm.today || {}
  if (id === 'harvest') return int(today.harvested, 0)
  if (id === 'water') return int(today.watered, 0)
  if (id === 'earn') return int(today.earned, 0)
  return 0
}

export function claimQuest(farm, id) {
  const quest = QUESTS.find((q) => q.id === id)
  if (!quest) return { farm, code: 'unknownQuest', ok: false }
  if ((farm.questClaimed || []).includes(id)) return { farm, code: 'questClaimed', ok: false }
  if (questValue(farm, id) < quest.goal) return { farm, code: 'questNotDone', ok: false }
  const next = {
    ...farm,
    money: farm.money + quest.gold,
    xp: farm.xp + quest.xp,
    questClaimed: [...(farm.questClaimed || []), id],
    stats: { ...farm.stats, earned: farm.stats.earned + quest.gold },
  }
  return { farm: checkAchievements(next), code: 'questDone', gold: quest.gold, ok: true }
}

/** يمنح الإنجازات المستحقة مرة واحدة فقط، مع مكافأتها. */
export function checkAchievements(farm) {
  const have = new Set(farm.achievements || [])
  let next = farm
  let changed = true
  while (changed) {
    changed = false
    for (const a of ACHIEVEMENTS) {
      if (have.has(a.id) || !a.test(next)) continue
      have.add(a.id)
      next = {
        ...next,
        xp: next.xp + a.xp,
        money: next.money + a.gold,
        achievements: [...have],
        stats: { ...next.stats, earned: next.stats.earned + a.gold },
      }
      changed = true
    }
  }
  return next
}

// ── نهاية اليوم ────────────────────────────────────────────
/**
 * ينقل المزرعة يومًا واحدًا: نمو النباتات المسقية بمعدّل الموسم، ذبول ما جفّ
 * يومين، إنتاج الحيوانات المطعمّة، مكافأة السلسلة، عقد ومهام جديدة.
 * `auto` يعني أن المؤقّت هو من أنهى اليوم، فتبدأ الأيام من وقتها لا من الآن.
 */
export function endDay(farm, now = Date.now(), opts = {}) {
  const auto = !!opts.auto
  const rand = typeof opts.rand === 'function' ? opts.rand : Math.random
  const season = SEASON_CONFIG[seasonOf(farm.day)]
  const at = auto ? num(farm.dayStartedAt, now) + DAY_MS : now

  let wilted = 0
  let grown = 0
  let tiles = (farm.tiles || []).map((tile) => {
    if (!tile || tile.type !== 'planted') return tile || emptyTile()
    const conf = CROPS[tile.crop]
    if (!conf) return soilTile()
    if (!tile.watered) {
      const dry = int(tile.dry, 0) + 1
      if (dry >= 2) {
        wilted++
        return soilTile()
      }
      return { ...tile, dry, watered: false }
    }
    const growth = Math.min(conf.days, +(num(tile.growth, 0) + season.growth).toFixed(2))
    if (growth > num(tile.growth, 0)) grown++
    return { ...tile, growth, watered: false, dry: 0 }
  })

  const weather = rand() < 0.32 ? 'rain' : 'sun'
  // المطر (والبئر إن بُني) يسقيان الحقل لليوم القادم، فلا يذبل شيء بسببهما
  if (weather === 'rain' || (farm.buildings && farm.buildings.well)) {
    tiles = tiles.map((t) => (t.type === 'planted' ? { ...t, watered: true, dry: 0 } : t))
  }

  let animalGold = 0
  const animals = (farm.animals || []).map((a) => {
    const conf = ANIMALS[a.kind]
    if (a.fed && conf) animalGold += dayPrice(farm, a.kind)
    return { ...a, fed: false }
  })

  const last = num(farm.lastDayAt, 0)
  const streak = last && at - last <= 36 * 60 * 60 * 1000 ? int(farm.streak, 0) + 1 : 1
  const streakBonus = Math.min(streak, 7) * 8
  const day = farm.day + 1
  const next = {
    ...farm,
    v: SAVE_VERSION,
    day,
    dayStartedAt: auto ? at : now,
    lastDayAt: at,
    weather,
    tiles,
    animals,
    money: farm.money + animalGold + streakBonus,
    xp: farm.xp + (animalGold > 0 ? 4 : 0),
    streak,
    today: freshToday(),
    questClaimed: [],
    contract: makeContract({ ...farm, day, xp: farm.xp + 4 }, rand),
    stats: { ...farm.stats, daysPlayed: farm.stats.daysPlayed + 1, earned: farm.stats.earned + animalGold + streakBonus },
  }
  return {
    farm: checkAchievements(next),
    code: weather === 'rain' ? 'newDayRain' : 'newDaySun',
    gold: animalGold + streakBonus,
    bonus: streakBonus,
    animalGold,
    wilted,
    grown,
    auto,
    ok: true,
  }
}

/** يعوّض الأيام التي مرّت والصفحة مغلقة (بحدّ أقصى)، بلا عقاب حرمان. */
export function catchUp(farm, now = Date.now(), opts = {}) {
  let next = farm
  let days = 0
  const rand = typeof opts.rand === 'function' ? opts.rand : Math.random
  while (days < MAX_OFFLINE_DAYS && now - num(next.dayStartedAt, now) >= DAY_MS) {
    const res = endDay(next, now, { auto: true, rand })
    next = res.farm
    days++
  }
  // بعد السقف: لو بقي وقت اليوم منتهيًا، ينهي المؤقّت الحيّ الأيام بلا نهاية.
  // نقدّم بداية اليوم إلى الآن مرة واحدة، فيبدأ اللاعب يومًا كاملًا من لحظة العودة.
  if (now - num(next.dayStartedAt, now) >= DAY_MS) {
    next = { ...next, dayStartedAt: now }
  }
  return { farm: next, days }
}

// ── النقاط والترحيل ────────────────────────────────────────
/** النقاط من البيع والتحصيل والمستوى — كلها تراكمية ولا تُبنى على عدد الأيام. */
export const farmScore = (farm) => {
  if (!farm) return 0
  const level = levelInfo(farm.xp).level
  return Math.round(num(farm.stats && farm.stats.soldValue, 0) + (num(farm.stats && farm.stats.harvested, 0)) * 3 + level * 50)
}

function normalizeTile(t) {
  if (!t || typeof t !== 'object') return emptyTile()
  const crop = CROPS[t.crop] ? t.crop : null
  if (!crop) {
    const type = t.type === 'grass' ? 'grass' : 'soil'
    return { type, crop: null, growth: 0, watered: false, dry: 0 }
  }
  const conf = CROPS[crop]
  return {
    type: 'planted',
    crop,
    growth: clamp(num(t.growth, 0), 0, conf.days),
    watered: !!t.watered,
    dry: Math.max(0, int(t.dry, 0)),
  }
}

/** v1 → v2: يحفظ الذهب والأيام والمربعات، ويضيف ما جدّ بلا محو شيء. */
export function migrateFarm(row, now = Date.now()) {
  if (!row || typeof row !== 'object') return freshFarm(now)
  if (int(row.v, 0) >= SAVE_VERSION) return normalizeFarm(row, now)

  const oldTiles = Array.isArray(row.tiles) ? row.tiles : []
  let rows = int(row.rows, 0)
  if (!rows && oldTiles.length) rows = Math.sqrt(oldTiles.length)
  rows = clamp(int(rows, BASE_ROWS), BASE_ROWS, MAX_ROWS)
  const tiles = Array.from({ length: rows * rows }, (_, i) => normalizeTile(oldTiles[i]))

  return normalizeFarm(
    {
      ...row,
      v: SAVE_VERSION,
      rows,
      tiles,
      dayStartedAt: num(row.dayStartedAt, now),
      xp: num(row.xp, Math.max(0, int(row.totalHarvested, 0)) * 4),
      store: row.store && typeof row.store === 'object' ? row.store : {},
      seeds: row.seeds && typeof row.seeds === 'object' ? row.seeds : {},
      stats: {
        ...freshStats(),
        harvested: int(row.totalHarvested, 0),
        ...(row.stats && typeof row.stats === 'object' ? row.stats : {}),
      },
    },
    now,
  )
}

function normalizeFarm(row, now) {
  const base = freshFarm(now)
  const rows = clamp(int(row.rows, BASE_ROWS), BASE_ROWS, MAX_ROWS)
  const src = Array.isArray(row.tiles) ? row.tiles : []
  const tiles = Array.from({ length: rows * rows }, (_, i) => (src[i] ? normalizeTile(src[i]) : emptyTile()))

  const seeds = { ...base.seeds }
  if (row.seeds && typeof row.seeds === 'object') {
    for (const key of CROP_KEYS) seeds[key] = Math.max(0, int(row.seeds[key], 0))
  }

  const store = {}
  if (row.store && typeof row.store === 'object') {
    for (const key of CROP_KEYS) {
      const n = Math.max(0, int(row.store[key], 0))
      if (n) store[key] = n
    }
  }

  const buildings = { ...base.buildings }
  if (row.buildings && typeof row.buildings === 'object') {
    for (const key of BUILDING_KEYS) buildings[key] = !!row.buildings[key]
  }

  const animals = Array.isArray(row.animals)
    ? row.animals.filter((a) => a && ANIMALS[a.kind]).map((a) => ({ kind: a.kind, fed: !!a.fed }))
    : []

  const stats = { ...base.stats }
  if (row.stats && typeof row.stats === 'object') {
    for (const key of Object.keys(base.stats)) stats[key] = Math.max(0, int(row.stats[key], 0))
  }

  const today = { ...base.today }
  if (row.today && typeof row.today === 'object') {
    for (const key of Object.keys(base.today)) today[key] = Math.max(0, int(row.today[key], 0))
  }

  const weather = row.weather === 'rain' ? 'rain' : 'sun'
  const contract = row.contract && CROPS[row.contract.crop] && int(row.contract.qty, 0) > 0
    ? { crop: row.contract.crop, qty: int(row.contract.qty, 1), gold: int(row.contract.gold, 0), done: !!row.contract.done }
    : null

  return {
    ...base,
    v: SAVE_VERSION,
    day: Math.max(1, int(row.day, 1)),
    dayStartedAt: num(row.dayStartedAt, now),
    lastDayAt: num(row.lastDayAt, 0),
    money: Math.max(0, int(row.money, base.money)),
    weather,
    rows,
    tiles,
    seeds,
    store,
    xp: Math.max(0, int(row.xp, 0)),
    animals,
    buildings,
    contract,
    questClaimed: Array.isArray(row.questClaimed) ? row.questClaimed.filter((id) => QUESTS.some((q) => q.id === id)) : [],
    achievements: Array.isArray(row.achievements) ? row.achievements.filter((id) => ACHIEVEMENTS.some((a) => a.id === id)) : [],
    today,
    stats,
    streak: Math.max(0, int(row.streak, 0)),
  }
}

/** ملخّص الجلسة الذي يُرسل مع النقاط (المزرعة تقرّر النقاط، والخادم يتحقق منها بالزمن). */
export const scoreMeta = (farm) => ({
  level: levelInfo(farm.xp).level,
  day: farm.day,
  harvested: int(farm.stats && farm.stats.harvested, 0),
  sold: int(farm.stats && farm.stats.soldValue, 0),
})
