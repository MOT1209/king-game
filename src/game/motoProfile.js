/**
 * ملف اللاعب في سباق الدراجات: المحفظة، الكراج، التطويرات، المهام اليومية، الإعدادات.
 *
 * يُحفظ في مجموعة 'moto' الخاصة باللاعب (حسابه أو جهازه) عبر db، مع نسخة محلية
 * فورية. شبح «مسار اليوم» كبير الحجم فيبقى في localStorage على الجهاز فقط.
 */
import { db } from '../lib/db'

const LOCAL_KEY = 'king:moto:profile'
const GHOST_KEY = 'king:moto:ghost'

// ── الكراج ───────────────────────────────────────────────
export const PAINTS = [
  { id: 'royal', color: 0xc8322a, price: 0 },
  { id: 'gold', color: 0xd9a531, price: 150 },
  { id: 'cyan', color: 0x16a6c4, price: 150 },
  { id: 'emerald', color: 0x1f9e5a, price: 250 },
  { id: 'violet', color: 0x7b3fe4, price: 250 },
  { id: 'night', color: 0x23272e, price: 400 },
  { id: 'pink', color: 0xe8459b, price: 400 },
  { id: 'white', color: 0xe9ecef, price: 600 },
]
export const SUITS = [
  { id: 'teal', color: 0x1f8fa6, price: 0 },
  { id: 'black', color: 0x22262b, price: 120 },
  { id: 'red', color: 0xb3262b, price: 120 },
  { id: 'gold', color: 0xc99a2e, price: 300 },
  { id: 'white', color: 0xdfe5ea, price: 300 },
]
export const CROWNS = [
  { id: 'gold', color: 0xf2c14e, price: 0 },
  { id: 'silver', color: 0xcfd8dc, price: 200 },
  { id: 'ruby', color: 0xe0314a, price: 350 },
  { id: 'none', color: 0xf2c14e, price: 0, hidden: true },
]
export const UPGRADES = [
  { id: 'engine', max: 3, prices: [200, 450, 800] }, // سرعة قصوى وتسارع
  { id: 'suspension', max: 3, prices: [200, 450, 800] }, // ارتفاع القفزة
  { id: 'nitro', max: 3, prices: [150, 350, 700] }, // مدة التعزيز
]

// ── المهام اليومية ───────────────────────────────────────
// كل مهمة تُقاس من إحصاءات جولة واحدة (stat) أو تتراكم عبر جولات اليوم (sum).
const MISSION_POOL = [
  { id: 'dist500', stat: 'distance', goal: 500, reward: 60 },
  { id: 'dist1500', stat: 'distance', goal: 1500, reward: 150 },
  { id: 'coins40', stat: 'coins', goal: 40, reward: 60 },
  { id: 'coins120', stat: 'coins', goal: 120, sum: true, reward: 100 },
  { id: 'flips3', stat: 'flips', goal: 3, reward: 80 },
  { id: 'front1', stat: 'frontFlips', goal: 1, reward: 80 },
  { id: 'near5', stat: 'nearMiss', goal: 5, reward: 90 },
  { id: 'combo4', stat: 'maxCombo', goal: 4, reward: 100 },
  { id: 'wheelie5', stat: 'wheelieTime', goal: 5, reward: 70 },
  { id: 'power2', stat: 'powerups', goal: 2, reward: 70 },
  { id: 'nobrake800', stat: 'noBrakeDistance', goal: 800, reward: 120 },
  { id: 'score1500', stat: 'score', goal: 1500, reward: 120 },
  { id: 'runs5', stat: 'runs', goal: 5, sum: true, reward: 80 },
]

export function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10) // يوم UTC: نفس مسار اليوم لكل العالم
}

/** بذرة ثابتة من التاريخ — كل اللاعبين يرون نفس المسار */
export function dailySeed(day = todayKey()) {
  let h = 2166136261
  for (const ch of 'king-moto-' + day) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function pickMissions(day) {
  let s = dailySeed(day) ^ 0x9e3779b9
  const rnd = () => {
    s ^= s << 13; s >>>= 0
    s ^= s >>> 17
    s ^= s << 5; s >>>= 0
    return s / 4294967296
  }
  const pool = [...MISSION_POOL]
  const out = []
  while (out.length < 3 && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0])
  return out.map((m) => ({ id: m.id, progress: 0, done: false, claimed: false }))
}

export function missionDef(id) {
  return MISSION_POOL.find((m) => m.id === id)
}

export const DEFAULT_PROFILE = {
  v: 1,
  coins: 0,
  owned: { paint: ['royal'], suit: ['teal'], crown: ['gold', 'none'] },
  equipped: { paint: 'royal', suit: 'teal', crown: 'gold' },
  upgrades: { engine: 0, suspension: 0, nitro: 0 },
  settings: { sound: true, music: true, engine: true, tilt: false, leftHand: false, autoGas: false, quality: 'high', padSize: 'md' },
  missions: { day: '', list: [] },
  stats: { runs: 0, bestDistance: 0, totalCoins: 0, totalFlips: 0 },
  daily: { day: '', best: 0, runs: 0 },
}

function merge(base, extra) {
  if (!extra || typeof extra !== 'object') return structuredClone(base)
  const out = structuredClone(base)
  for (const k of Object.keys(base)) {
    const v = extra[k]
    if (v === undefined) continue
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) out[k] = { ...base[k], ...v }
    else out[k] = v
  }
  return out
}

/** يضمن أن مهام اليوم موجودة ويصفّر سجل «مسار اليوم» عند يوم جديد */
export function freshen(p) {
  const day = todayKey()
  if (p.missions.day !== day) p.missions = { day, list: pickMissions(day) }
  if (p.daily.day !== day) p.daily = { day, best: 0, runs: 0 }
  return p
}

export function loadLocal() {
  try {
    return freshen(merge(DEFAULT_PROFILE, JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null')))
  } catch {
    return freshen(structuredClone(DEFAULT_PROFILE))
  }
}

export async function loadProfile() {
  const local = loadLocal()
  try {
    const row = await db.get('moto', 'profile')
    if (row && typeof row === 'object') {
      const remote = freshen(merge(DEFAULT_PROFILE, row))
      // الأحدث يفوز: نقارن رصيد العملات + إجمالي المكتسب، لا عدد الجولات،
      // حتى لا تبتلع نسخة قديمة كثيرة الجولات رصيدًا أكبر حُفظ على جهاز آخر.
      const wealth = (p) => (Number(p.coins) || 0) + (Number(p.stats.totalCoins) || 0)
      const best = wealth(remote) >= wealth(local) ? remote : local
      saveLocal(best)
      return best
    }
  } catch {
    /* بلا اتصال: النسخة المحلية */
  }
  return local
}

function saveLocal(p) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(p))
  } catch {
    /* التخزين ممتلئ أو محظور */
  }
}

let saveTimer = null
export function saveProfile(p) {
  saveLocal(p)
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    db.upsert('moto', p, 'profile').catch(() => {})
  }, 600)
}

export function lookOf(p) {
  const paint = PAINTS.find((x) => x.id === p.equipped.paint) || PAINTS[0]
  const suit = SUITS.find((x) => x.id === p.equipped.suit) || SUITS[0]
  const crown = CROWNS.find((x) => x.id === p.equipped.crown) || CROWNS[0]
  return { paint: paint.color, suit: suit.color, crown: crown.color, crownOn: crown.id !== 'none' }
}

/** شراء عنصر من الكراج. يعيد ملفاً جديداً أو null إن لم تكفِ العملات */
export function buyItem(p, kind, item) {
  if (p.owned[kind].includes(item.id)) return p
  if (p.coins < item.price) return null
  const next = structuredClone(p)
  next.coins -= item.price
  next.owned[kind].push(item.id)
  next.equipped[kind] = item.id
  return next
}

export function equipItem(p, kind, id) {
  if (!p.owned[kind].includes(id)) return p
  const next = structuredClone(p)
  next.equipped[kind] = id
  return next
}

export function buyUpgrade(p, id) {
  const u = UPGRADES.find((x) => x.id === id)
  const lvl = p.upgrades[id] || 0
  if (!u || lvl >= u.max) return p
  const price = u.prices[lvl]
  if (p.coins < price) return null
  const next = structuredClone(p)
  next.coins -= price
  next.upgrades[id] = lvl + 1
  return next
}

/**
 * نهاية جولة: تضيف العملات، وتحدّث المهام والإحصاءات.
 * يعيد { profile, earned, completed: [ids] }.
 */
export function finishRun(p, run) {
  const next = freshen(structuredClone(p))
  const values = {
    ...run,
    noBrakeDistance: run.brakeUsed ? 0 : run.distance,
    runs: 1,
  }
  const completed = []
  for (const m of next.missions.list) {
    if (m.done) continue
    const def = missionDef(m.id)
    if (!def) continue
    const v = Number(values[def.stat]) || 0
    m.progress = def.sum ? m.progress + v : Math.max(m.progress, v)
    if (m.progress >= def.goal) {
      m.progress = def.goal
      m.done = true
      completed.push(m.id)
    }
  }
  next.coins += run.coins
  next.stats.runs += 1
  next.stats.totalCoins += run.coins
  next.stats.totalFlips += (run.flips || 0) + (run.frontFlips || 0)
  next.stats.bestDistance = Math.max(next.stats.bestDistance, run.distance)
  // مسار اليوم فقط يحدّث سجل اليوم؛ جولة على تحدٍّ قديم لا تفسد أفضل نتيجة اليوم.
  if (run.mode === 'daily' && (!run.day || run.day === next.daily.day)) {
    next.daily.runs += 1
    next.daily.best = Math.max(next.daily.best, run.score)
  }
  return { profile: next, earned: run.coins, completed }
}

export function claimMission(p, id) {
  const next = structuredClone(p)
  const m = next.missions.list.find((x) => x.id === id)
  const def = missionDef(id)
  if (!m || !def || !m.done || m.claimed) return p
  m.claimed = true
  next.coins += def.reward
  return next
}

// ── شبح أفضل جولة في مسار اليوم (على الجهاز) ──────────────
export function loadGhost(day = todayKey()) {
  try {
    const g = JSON.parse(localStorage.getItem(GHOST_KEY) || 'null')
    return g && g.day === day && Array.isArray(g.frames) ? g : null
  } catch {
    return null
  }
}

export function saveGhost(score, frames, day = todayKey()) {
  try {
    const cur = loadGhost(day)
    if (cur && cur.score >= score) return false
    localStorage.setItem(GHOST_KEY, JSON.stringify({ day, score, frames }))
    return true
  } catch {
    return false
  }
}
