/**
 * منطق المطعم — دوال نقية بلا React ولا Three.
 * الرسائل تُعاد كرموز (code) وتُترجم في الواجهة من القاموس: rest.msg.<code>
 * المستوى والخبرة بنفس معادلة المزرعة (levelInfo من farmLogic).
 */
import { levelInfo } from './farmLogic.js'

export const SAVE_VERSION = 1
export const START_MONEY = 50
/** وردية المطعم الحقيقية (٣ دقائق) */
export const SHIFT_MS = 3 * 60 * 1000
export const MAX_TABLES = 6
export { levelInfo }

/** الأطباق تُفتح بالمستوى، وتُصنع من محاصيل/منتجات المزرعة. */
export const DISHES = {
  salad: { emoji: '🥗', model: 'dish_salad', cook: 2, price: 24, xp: 6, level: 1, patience: 26 },
  drink: { emoji: '🧃', model: 'drink_cup', cook: 1, price: 14, xp: 3, level: 1, patience: 20 },
  soup: { emoji: '🍲', model: 'dish_soup', cook: 3, price: 36, xp: 8, level: 2, patience: 32 },
  bread: { emoji: '🍞', model: 'dish_bread', cook: 2, price: 30, xp: 6, level: 2, patience: 28 },
  egg: { emoji: '🍳', model: 'dish_egg', cook: 2, price: 32, xp: 7, level: 3, patience: 28 },
  corn: { emoji: '🌽', model: 'dish_corn', cook: 4, price: 48, xp: 10, level: 3, patience: 34 },
  pie: { emoji: '🥧', model: 'dish_pumpkin_pie', cook: 5, price: 64, xp: 14, level: 5, patience: 38 },
}
export const DISH_KEYS = Object.keys(DISHES)

export const UPGRADES = {
  stove: { cost: 250 },
  knives: { cost: 300 },
  menu: { cost: 350 },
  oven: { cost: 400 },
  tray: { cost: 500 },
  table: { cost: 150 },
}
export const UPGRADE_KEYS = Object.keys(UPGRADES)

const int = (v, d = 0) => {
  const n = Math.round(Number(v))
  return Number.isFinite(n) ? n : d
}
const num = (v, d = 0) => {
  const n = Number(v)
  return Number.isFinite(n) ? n : d
}
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v)

export function freshRestaurant() {
  return {
    v: SAVE_VERSION,
    money: START_MONEY,
    xp: 0,
    upgrades: {},
    tablesBought: 0,
    stats: { served: 0, earned: 0, tips: 0, leaves: 0, bestCombo: 0, shifts: 0 },
    achievements: [],
  }
}

export function migrateRestaurant(raw) {
  const fresh = freshRestaurant()
  if (!raw || typeof raw !== 'object') return fresh
  const upgrades = {}
  for (const k of UPGRADE_KEYS) {
    if (k !== 'table' && raw.upgrades && raw.upgrades[k]) upgrades[k] = true
  }
  return {
    v: SAVE_VERSION,
    money: Math.max(0, int(raw.money, START_MONEY)),
    xp: Math.max(0, num(raw.xp, 0)),
    upgrades,
    tablesBought: clamp(int(raw.tablesBought, 0), 0, MAX_TABLES - 3),
    stats: {
      served: Math.max(0, int(raw.stats && raw.stats.served)),
      earned: Math.max(0, int(raw.stats && raw.stats.earned)),
      tips: Math.max(0, int(raw.stats && raw.stats.tips)),
      leaves: Math.max(0, int(raw.stats && raw.stats.leaves)),
      bestCombo: Math.max(0, int(raw.stats && raw.stats.bestCombo)),
      shifts: Math.max(0, int(raw.stats && raw.stats.shifts)),
    },
    achievements: Array.isArray(raw.achievements) ? raw.achievements.filter((a) => typeof a === 'string') : [],
  }
}

export const restaurantLevel = (s) => levelInfo(s && s.xp).level
export const hasUpgrade = (s, k) => !!(s && s.upgrades && s.upgrades[k])
export const tableCount = (s) => Math.min(MAX_TABLES, 3 + clamp(int(s && s.tablesBought, 0), 0, MAX_TABLES - 3))
/** محطات طبخ: ١ أساسية، +١ بالترقية، +١ عند المستوى ٦ (بحد أقصى ٣) */
export const stationSlots = (s) =>
  Math.min(3, 1 + (hasUpgrade(s, 'stove') ? 1 : 0) + (restaurantLevel(s) >= 6 ? 1 : 0))

export function unlockedDishes(s) {
  const lv = restaurantLevel(s)
  return DISH_KEYS.filter((k) => DISHES[k].level <= lv)
}
export const isUnlocked = (s, key) => !!DISHES[key] && DISHES[key].level <= restaurantLevel(s)

export function cookSecondsFor(s, key) {
  const dish = DISHES[key]
  if (!dish) return 0
  let sec = dish.cook
  if (hasUpgrade(s, 'knives')) sec *= 0.8
  if (key === 'pie' && hasUpgrade(s, 'oven')) sec *= 0.5
  return Math.max(0.5, Math.round(sec * 10) / 10)
}

/** صبر الزبون بالثواني — roll‎ ∈ [0,1] يغيّره ±20%‎ حتى لا يكون التخمين ثابتًا. */
export function patienceFor(s, key, roll = 0.5) {
  const dish = DISHES[key]
  if (!dish) return 20
  const r = clamp(num(roll, 0.5), 0, 1)
  const base = dish.patience * (0.85 + r * 0.35)
  return Math.round(base * (hasUpgrade(s, 'menu') ? 1.25 : 1))
}

/** البقشيش: ‎+50%‎ إن تجاوز الصبر ٧٥٪، ‎+25%‎ فوق ٤٠٪، ‎+10%‎ فوق ١٥٪. الصينية الذهبية تضاعفه. */
export function tipFor(s, key, ratio) {
  const dish = DISHES[key]
  if (!dish) return 0
  const r = clamp(num(ratio, 0), 0, 1)
  const mult = hasUpgrade(s, 'tray') ? 2 : 1
  if (r >= 0.75) return Math.round(dish.price * 0.5) * mult
  if (r >= 0.4) return Math.round(dish.price * 0.25) * mult
  if (r >= 0.15) return Math.round(dish.price * 0.1) * mult
  return 0
}

export const comboBonus = (combo) => (combo >= 3 ? Math.min(int(combo), 10) * 2 : 0)

export function serveReward(s, key, ratio, combo) {
  const dish = DISHES[key]
  if (!dish) return null
  const tip = tipFor(s, key, ratio)
  const bonus = comboBonus(combo)
  return { price: dish.price, tip, bonus, total: dish.price + tip + bonus, xp: dish.xp + (combo >= 3 ? 2 : 0) }
}

/** يطبّق تقديمًا ناجحًا: ذهب وخبرة وإحصاءات. يُعيد {ok, code, state, reward}. */
export function applyServe(s, key, ratio, combo) {
  if (!DISHES[key]) return { ok: false, code: 'unknownDish', state: s }
  const reward = serveReward(s, key, ratio, combo)
  const next = {
    ...s,
    money: Math.max(0, int(s.money)) + reward.total,
    xp: Math.max(0, num(s.xp)) + reward.xp,
    upgrades: { ...(s.upgrades || {}) },
    stats: {
      served: int(s.stats && s.stats.served) + 1,
      earned: int(s.stats && s.stats.earned) + reward.total,
      tips: int(s.stats && s.stats.tips) + reward.tip,
      leaves: int(s.stats && s.stats.leaves),
      bestCombo: Math.max(int(s.stats && s.stats.bestCombo), int(combo)),
      shifts: int(s.stats && s.stats.shifts),
    },
    achievements: [...(s.achievements || [])],
  }
  return { ok: true, commit: true, code: 'served', state: next, reward }
}

/** زبون يغادر غاضبًا: إحصاء فقط (الكومبو يُصفَّر في الواجهة). */
export function applyLeave(s) {
  return {
    ok: true,
    code: 'left',
    state: {
      ...s,
      upgrades: { ...(s.upgrades || {}) },
      stats: { ...(s.stats || freshRestaurant().stats), leaves: int(s.stats && s.stats.leaves) + 1 },
      achievements: [...(s.achievements || [])],
    },
  }
}

export function endShift(s) {
  return {
    ...s,
    upgrades: { ...(s.upgrades || {}) },
    stats: { ...(s.stats || freshRestaurant().stats), shifts: int(s.stats && s.stats.shifts) + 1 },
    achievements: [...(s.achievements || [])],
  }
}

export function upgradeCost(s, key) {
  if (!UPGRADES[key]) return 0
  if (key === 'table') return UPGRADES.table.cost * (1 + clamp(int(s && s.tablesBought, 0), 0, MAX_TABLES - 3))
  return UPGRADES[key].cost
}

export function buyUpgrade(s, key) {
  if (!UPGRADES[key]) return { ok: false, code: 'unknownUpgrade', state: s }
  if (key === 'table' && tableCount(s) >= MAX_TABLES) return { ok: false, code: 'maxTables', state: s }
  if (key !== 'table' && hasUpgrade(s, key)) return { ok: false, code: 'owned', state: s }
  const cost = upgradeCost(s, key)
  if (int(s.money) < cost) return { ok: false, code: 'poor', state: s, cost }
  const next = {
    ...s,
    money: int(s.money) - cost,
    upgrades: { ...(s.upgrades || {}) },
    tablesBought: int(s.tablesBought),
    stats: { ...(s.stats || freshRestaurant().stats) },
    achievements: [...(s.achievements || [])],
  }
  if (key === 'table') next.tablesBought += 1
  else next.upgrades[key] = true
  return { ok: true, commit: true, code: 'bought', state: next, cost }
}

/** طلب زبون جديد من الأطباق المفتوحة — roll‎ ∈ [0,1]. */
export function pickOrder(s, roll = 0.5) {
  const list = unlockedDishes(s)
  if (!list.length) return 'salad'
  const r = clamp(num(roll, 0.5), 0, 1)
  return list[Math.min(list.length - 1, Math.floor(r * list.length))]
}

export const restaurantScore = (s) => Math.max(0, int(s && s.stats && s.stats.earned))
export const scoreMeta = (s) => ({
  served: int(s && s.stats && s.stats.served),
  bestCombo: int(s && s.stats && s.stats.bestCombo),
  level: restaurantLevel(s),
  shifts: int(s && s.stats && s.stats.shifts),
})

export const ACHIEVEMENTS = [
  { id: 'firstServe', gold: 20, xp: 5, test: (s) => int(s.stats && s.stats.served) >= 1 },
  { id: 'serve50', gold: 80, xp: 15, test: (s) => int(s.stats && s.stats.served) >= 50 },
  { id: 'serve200', gold: 250, xp: 30, test: (s) => int(s.stats && s.stats.served) >= 200 },
  { id: 'combo15', gold: 150, xp: 20, test: (s) => int(s.stats && s.stats.bestCombo) >= 15 },
  { id: 'rich1000', gold: 200, xp: 25, test: (s) => int(s.stats && s.stats.earned) >= 1000 },
  { id: 'level5', gold: 120, xp: 20, test: (s) => restaurantLevel(s) >= 5 },
]

/** يفحص الإنجازات الجديدة ويضيف مكافآتها لحالة جديدة (بلا تكرار). */
export function checkAchievements(s) {
  const owned = new Set(s.achievements || [])
  const gained = []
  let { money, xp } = { money: int(s.money), xp: num(s.xp) }
  for (const a of ACHIEVEMENTS) {
    if (!owned.has(a.id) && a.test(s)) {
      owned.add(a.id)
      gained.push(a.id)
      money += a.gold
      xp += a.xp
    }
  }
  if (!gained.length) return { state: s, gained }
  return {
    state: {
      ...s,
      money,
      xp,
      upgrades: { ...(s.upgrades || {}) },
      stats: { ...(s.stats || freshRestaurant().stats) },
      achievements: [...owned],
    },
    gained,
  }
}
