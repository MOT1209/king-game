/**
 * ساحة الملك — منطق الملف الدائم بلا تخزين (يُختبر في Node):
 * المحفظة، المخزن (أشكال + تطويرات)، وقاعدة «تحدّي اليوم».
 *
 * التطويرات تعمل في اللعب العادي فقط؛ تحدّي اليوم بنفس القوة للجميع حتى تبقى
 * لوحته عادلة. الأشكال تظهر في الطورين.
 */

// ── المخزن: الأشكال ──────────────────────────────────────
export const ARMORS = [
  { id: 'steel', color: 0x2fb6cf, price: 0 },
  { id: 'crimson', color: 0xb3262b, price: 150 },
  { id: 'emerald', color: 0x1f9e5a, price: 250 },
  { id: 'obsidian', color: 0x2a2f36, price: 250 },
  { id: 'royal', color: 0x7b3fe4, price: 400 },
  { id: 'ivory', color: 0xdfe5ea, price: 600 },
]
export const BLADES = [
  { id: 'frost', color: 0xd8f6ff, price: 0 },
  { id: 'flame', color: 0xff7a3c, price: 200 },
  { id: 'venom', color: 0x7dff6a, price: 200 },
  { id: 'sun', color: 0xffd23c, price: 350 },
  { id: 'void', color: 0xb07bff, price: 500 },
]
export const TRIMS = [
  { id: 'gold', color: 0xf0c14b, price: 0 },
  { id: 'silver', color: 0xcfd8dc, price: 150 },
  { id: 'ruby', color: 0xe0314a, price: 300 },
]
export const COSMETICS = { armor: ARMORS, blade: BLADES, trim: TRIMS }

// ── المخزن: التطويرات (ثلاث درجات لكلٍّ منها) ────────────
export const UPGRADES = [
  { id: 'vitality', max: 3, prices: [150, 350, 700] }, // +15 صحة قصوى لكل درجة
  { id: 'edge', max: 3, prices: [150, 350, 700] }, // +10% فرصة ضربة مضاعفة لكل درجة
  { id: 'agility', max: 3, prices: [150, 350, 700] }, // تفادٍ أسرع 10% لكل درجة
]

// ── تحدّي اليوم: قاعدة واحدة لكل يوم، نفسها لكل اللاعبين ──
export const DAILY_RULES = ['swift', 'royalty', 'glass', 'horde', 'drought', 'goldrush']

export function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10) // يوم UTC: نفس القاعدة لكل العالم
}

/** بذرة ثابتة من التاريخ */
export function dailySeed(day = todayKey()) {
  let h = 2166136261
  for (const ch of 'king-arena-' + day) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function dailyRule(day = todayKey()) {
  return DAILY_RULES[dailySeed(day) % DAILY_RULES.length]
}

export const DEFAULT_PROFILE = {
  v: 1,
  coins: 0,
  owned: { armor: ['steel'], blade: ['frost'], trim: ['gold'] },
  equipped: { armor: 'steel', blade: 'frost', trim: 'gold' },
  upgrades: { vitality: 0, edge: 0, agility: 0 },
  stats: { runs: 0, totalCoins: 0, bestWave: 0 },
  daily: { day: '', best: 0, runs: 0 },
}

/** يدمج ملفاً محفوظاً (قد يكون ناقصاً أو قديماً) مع القيم الافتراضية */
export function mergeProfile(extra) {
  const out = structuredClone(DEFAULT_PROFILE)
  if (!extra || typeof extra !== 'object') return out
  if (Number.isFinite(Number(extra.coins))) out.coins = Math.max(0, Math.floor(Number(extra.coins)))
  for (const kind of Object.keys(COSMETICS)) {
    const ids = COSMETICS[kind].map((x) => x.id)
    const owned = Array.isArray(extra.owned?.[kind]) ? extra.owned[kind].filter((id) => ids.includes(id)) : []
    out.owned[kind] = [...new Set([...out.owned[kind], ...owned])]
    const eq = extra.equipped?.[kind]
    if (out.owned[kind].includes(eq)) out.equipped[kind] = eq
  }
  for (const u of UPGRADES) {
    const lvl = Math.floor(Number(extra.upgrades?.[u.id]) || 0)
    out.upgrades[u.id] = Math.max(0, Math.min(u.max, lvl))
  }
  for (const k of Object.keys(out.stats)) {
    const v = Number(extra.stats?.[k])
    if (Number.isFinite(v) && v > 0) out.stats[k] = Math.floor(v)
  }
  if (extra.daily && typeof extra.daily.day === 'string') {
    out.daily = { day: extra.daily.day, best: Math.max(0, Number(extra.daily.best) || 0), runs: Math.max(0, Number(extra.daily.runs) || 0) }
  }
  return out
}

/** يصفّر سجل تحدّي اليوم عند يوم جديد */
export function freshen(p, day = todayKey()) {
  if (p.daily.day !== day) p.daily = { day, best: 0, runs: 0 }
  return p
}

/** «ثروة» الملف — للمقارنة بين نسخة الجهاز ونسخة الحساب: الأغنى يفوز */
export function wealth(p) {
  return (Number(p.coins) || 0) + (Number(p.stats?.totalCoins) || 0)
}

export function lookOf(p) {
  const pick = (kind) => (COSMETICS[kind].find((x) => x.id === p.equipped[kind]) || COSMETICS[kind][0]).color
  return { armor: pick('armor'), blade: pick('blade'), trim: pick('trim') }
}

/** شراء شكل: يعيد ملفاً جديداً (ويلبسه)، أو null إن لم تكفِ العملات */
export function buyItem(p, kind, id) {
  const item = COSMETICS[kind]?.find((x) => x.id === id)
  if (!item) return p
  if (p.owned[kind].includes(id)) return equipItem(p, kind, id)
  if (p.coins < item.price) return null
  const next = structuredClone(p)
  next.coins -= item.price
  next.owned[kind].push(id)
  next.equipped[kind] = id
  return next
}

export function equipItem(p, kind, id) {
  if (!p.owned[kind]?.includes(id)) return p
  const next = structuredClone(p)
  next.equipped[kind] = id
  return next
}

/** سعر الدرجة التالية، أو null إن بلغ الأقصى */
export function upgradePrice(p, id) {
  const u = UPGRADES.find((x) => x.id === id)
  const lvl = p.upgrades[id] || 0
  return u && lvl < u.max ? u.prices[lvl] : null
}

export function buyUpgrade(p, id) {
  const price = upgradePrice(p, id)
  if (price === null) return p
  if (p.coins < price) return null
  const next = structuredClone(p)
  next.coins -= price
  next.upgrades[id] += 1
  return next
}

/**
 * إعدادات الجولة للمحرّك.
 * mode: 'normal' | 'daily'. في تحدّي اليوم لا تعمل التطويرات.
 */
export function runParams(p, mode = 'normal', day = todayKey()) {
  const lv = mode === 'daily' ? { vitality: 0, edge: 0, agility: 0 } : p.upgrades
  const out = {
    mode,
    rule: mode === 'daily' ? dailyRule(day) : null,
    maxHealth: 100 + 15 * lv.vitality,
    critChance: 0.1 * lv.edge,
    dashMult: 1 - 0.1 * lv.agility,
    enemySpeed: 1,
    bossEvery: 5,
    waveHeal: 15,
    enemyMax: 12,
    spawnMult: 1,
    heartMult: 1,
    scoreMult: 1,
    look: lookOf(p),
  }
  switch (out.rule) {
    case 'swift': // وحوش أسرع
      out.enemySpeed = 1.3
      break
    case 'royalty': // زعيم كل 3 موجات
      out.bossEvery = 3
      break
    case 'glass': // نصف الصحة، ونقاط ×1.5
      out.maxHealth = 50
      out.scoreMult = 1.5
      break
    case 'horde': // وحوش أكثر وأسرع ظهوراً
      out.enemyMax = 16
      out.spawnMult = 0.7
      break
    case 'drought': // لا شفاء بين الموجات، وقلوب أقل
      out.waveHeal = 0
      out.heartMult = 0.4
      break
    default:
      break
  }
  return out
}

/** العملات المكتسبة من جولة: كل عملة التُقطت ×2، و3 لكل موجة بعد الأولى. يوم «الذهب» يضاعفها */
export function coinsEarned(run) {
  const base = Math.max(0, Math.floor(Number(run.coins) || 0)) * 2 + Math.max(0, Math.floor(Number(run.wave) || 1) - 1) * 3
  return run.rule === 'goldrush' ? base * 2 : base
}

/**
 * نهاية جولة: تضيف العملات وتحدّث الإحصاءات وسجل اليوم.
 * run: { coins, wave, score, mode, day, rule }. يعيد { profile, earned, dailyBest }.
 */
export function finishRun(p, run, today = todayKey()) {
  const next = freshen(structuredClone(p), today)
  const earned = coinsEarned(run)
  next.coins += earned
  next.stats.runs += 1
  next.stats.totalCoins += earned
  next.stats.bestWave = Math.max(next.stats.bestWave, Math.floor(Number(run.wave) || 0))
  let dailyBest = false
  // جولة بدأت أمس وانتهت اليوم لا تُحسب في سجل اليوم الجديد
  if (run.mode === 'daily' && (!run.day || run.day === next.daily.day)) {
    next.daily.runs += 1
    const sc = Math.floor(Number(run.score) || 0)
    if (sc > next.daily.best) {
      next.daily.best = sc
      dailyBest = true
    }
  }
  return { profile: next, earned, dailyBest }
}
