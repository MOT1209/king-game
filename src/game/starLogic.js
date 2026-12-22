/**
 * رحلة النجوم — المنطق بلا رسم ولا تخزين (يُختبر في Node):
 * المستويات والزعيم، الأسلحة والإسقاطات، حظيرة السفينة، والمهام اليومية.
 */
import { todayKey, dailySeed } from './arenaLogic.js'

// ── المستويات والزعيم ────────────────────────────────────
export const KILLS_PER_LEVEL = 10
export const BOSS_EVERY = 5

export const isBossLevel = (level) => level % BOSS_EVERY === 0

export const newProgress = () => ({ level: 1, inLevel: 0, kills: 0, bosses: 0, score: 0 })

/** إسقاط عدو: مستوى الزعيم لا ينتهي إلا بإسقاط الزعيم نفسه */
export function addKill(p, kind) {
  p.kills += 1
  if (kind === 'boss') {
    p.score += 150 + p.level * 10
    p.bosses += 1
    p.level += 1
    p.inLevel = 0
    return
  }
  p.score += kind === 'heavy' ? 25 : 10
  if (isBossLevel(p.level)) return
  p.inLevel += 1
  if (p.inLevel >= KILLS_PER_LEVEL) {
    p.level += 1
    p.inLevel = 0
  }
}

export const bossHp = (level) => 40 + level * 8

/** نمط إطلاق الزعيم يشتدّ كلما نقصت صحته (0..1) */
export function bossPattern(hpRatio) {
  if (hpRatio > 0.66) return 'aimed'
  return hpRatio > 0.33 ? 'fan' : 'ring'
}

/** نقاط تصويب الطلقات حول السفينة؛ في كل نمط فراغ آمن يمكن بلوغه */
export function bossTargets(pattern, x, y) {
  if (pattern === 'fan') return [-2, -1, 0, 1, 2].map((k) => ({ x: x + k * 2.8, y }))
  if (pattern === 'ring') {
    const around = Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2
      return { x: x + Math.cos(a) * 3, y: y + Math.sin(a) * 3 }
    })
    return [{ x, y }, ...around]
  }
  return [{ x, y }]
}

// ── الأسلحة ──────────────────────────────────────────────
/** bolts: موضع خروج كل شحنة (off) وانحرافها الجانبي (vx) */
export const WEAPONS = {
  basic: { damage: 1, speed: 70, color: 0xffe9a8, bolts: [{ off: -1.15, vx: 0 }, { off: 1.15, vx: 0 }] },
  laser: { damage: 2, speed: 95, color: 0x7df9ff, bolts: [{ off: -1.15, vx: 0 }, { off: 1.15, vx: 0 }] },
  spread: { damage: 1, speed: 70, color: 0xff9ad5, bolts: [{ off: -1.15, vx: -7 }, { off: -0.4, vx: 0 }, { off: 0.4, vx: 0 }, { off: 1.15, vx: 7 }] },
  homing: { damage: 1, speed: 56, color: 0x9dff8a, homing: true, bolts: [{ off: -1.15, vx: 0 }, { off: 1.15, vx: 0 }] },
}
export const WEAPON_DROPS = ['laser', 'spread', 'homing']
export const WEAPON_TIME = 14
export const SHIELD_DROP = 30

/** ما يسقط من عدو: null أو 'coin' أو 'shield' أو اسم سلاح. r و pick عشوائيان بين 0 و1 */
export function rollDrop(heavy, r = Math.random(), pick = Math.random()) {
  const m = heavy ? 2 : 1
  if (r < 0.05 * m) return WEAPON_DROPS[Math.min(WEAPON_DROPS.length - 1, Math.floor(pick * WEAPON_DROPS.length))]
  if (r < 0.1 * m) return 'shield'
  return r < 0.35 * m ? 'coin' : null
}

// ── حظيرة السفينة ────────────────────────────────────────
const PRICES = [60, 150, 320]
export const UPGRADES = [
  { id: 'hull', prices: PRICES }, // +20 درع لكل درجة
  { id: 'rate', prices: PRICES }, // إطلاق أسرع 10% لكل درجة
  { id: 'power', prices: PRICES }, // +20% ضرر لكل درجة
]

// ── المهام اليومية ───────────────────────────────────────
/** best: أعلى رقم في جولة واحدة. غير ذلك يُجمع على مدار اليوم */
export const MISSIONS = [
  { id: 'kills', goal: 80, reward: 30 },
  { id: 'coins', goal: 25, reward: 30 },
  { id: 'pickups', goal: 6, reward: 30 },
  { id: 'bosses', goal: 1, reward: 40 },
  { id: 'runs', goal: 3, reward: 20 },
  { id: 'level', goal: 6, reward: 40, best: true },
  { id: 'score', goal: 1200, reward: 40, best: true },
]

/** ثلاث مهام مختلفة، نفسها لكل اللاعبين في اليوم (UTC) */
export function dailyMissions(day = todayKey()) {
  const pool = [...MISSIONS]
  let seed = dailySeed(day)
  return Array.from({ length: 3 }, () => {
    const [m] = pool.splice(seed % pool.length, 1)
    seed = Math.floor(seed / 7)
    return m
  })
}

// ── الملف الدائم ─────────────────────────────────────────
const emptyDaily = (day) => ({ day, progress: {}, done: [] })

const count = (v) => Math.max(0, Math.floor(Number(v)) || 0)

/** يدمج ملفًا محفوظًا (ناقصًا أو قديمًا أو تالفًا) مع القيم الافتراضية، ويبدأ مهام يوم جديد */
export function mergeProfile(extra, day = todayKey()) {
  const src = extra && typeof extra === 'object' ? extra : {}
  const out = {
    v: 1,
    coins: count(src.coins),
    upgrades: {},
    stats: { runs: count(src.stats?.runs), bestLevel: count(src.stats?.bestLevel) },
    daily: emptyDaily(day),
  }
  for (const u of UPGRADES) out.upgrades[u.id] = Math.min(u.prices.length, count(src.upgrades?.[u.id]))
  if (src.daily?.day === day) {
    for (const m of dailyMissions(day)) {
      out.daily.progress[m.id] = count(src.daily.progress?.[m.id])
      if (Array.isArray(src.daily.done) && src.daily.done.includes(m.id)) out.daily.done.push(m.id)
    }
  }
  return out
}

/** يزيد مع كل جولة أو شراء ولا ينقص، فالنسخة الأعلى هي الأحدث (الجهاز أو الحساب) */
export function revision(p) {
  return p.stats.runs + UPGRADES.reduce((n, u) => n + p.upgrades[u.id], 0)
}

/** سعر الدرجة التالية، أو null عند الأقصى */
export function upgradePrice(p, id) {
  return UPGRADES.find((u) => u.id === id)?.prices[p.upgrades[id]] ?? null
}

/** يعيد ملفًا جديدًا، أو null إن لم تكفِ العملات أو بلغت الترقية الأقصى */
export function buyUpgrade(p, id) {
  const price = upgradePrice(p, id)
  if (price === null || p.coins < price) return null
  const next = structuredClone(p)
  next.coins -= price
  next.upgrades[id] += 1
  return next
}

export function runParams(p) {
  return {
    maxShield: 100 + 20 * p.upgrades.hull,
    fireMult: 1 - 0.1 * p.upgrades.rate,
    damageMult: 1 + 0.2 * p.upgrades.power,
  }
}

/**
 * نهاية جولة: عملات الجولة والمستويات والزعماء، ثم مكافآت المهام المكتملة.
 * run: { kills, bosses, coins, pickups, level, score }. يعيد { profile, earned, completed }.
 */
export function finishRun(p, run, day = todayKey()) {
  const next = mergeProfile(p, day)
  let earned = count(run.coins) + Math.max(0, count(run.level) - 1) * 2 + count(run.bosses) * 10
  const completed = []
  for (const m of dailyMissions(day)) {
    const had = next.daily.progress[m.id] || 0
    const got = m.id === 'runs' ? 1 : count(run[m.id])
    const now = m.best ? Math.max(had, got) : had + got
    next.daily.progress[m.id] = now
    if (now >= m.goal && !next.daily.done.includes(m.id)) {
      next.daily.done.push(m.id)
      completed.push(m.id)
      earned += m.reward
    }
  }
  next.coins += earned
  next.stats.runs += 1
  next.stats.bestLevel = Math.max(next.stats.bestLevel, count(run.level))
  return { profile: next, earned, completed }
}
