/**
 * ركلات الجزاء الملكية — المنطق بلا رسم (يُختبر في Node).
 * الوحدات بالمتر: خط المرمى عند z = 0، والكرة عند z = SPOT_Z، و x = 0 منتصف المرمى.
 */
export const GOAL_W = 7.32
export const GOAL_H = 2.44
export const BALL_R = 0.14
export const SPOT_Z = 11
export const MAX_MISSES = 3
const POST_R = 0.06
const GOALS_PER_LEVEL = 4
const HIP = 0.95

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

// ── التسديدة ─────────────────────────────────────────────
/**
 * من سحبة الإصبع إلى تسديدة.
 * target: موضع نهاية السحبة على مستوى المرمى. speed: كم مرة تقطع السحبة مسافة الكرة–المرمى على الشاشة في الثانية.
 * bend: انحراف منتصف السحبة عن الخط المستقيم نسبةً إلى طولها (موجب = يمين).
 */
export function shotFromSwipe({ target, speed, bend }) {
  const power = clamp((speed - 1) / 6.5, 0, 1)
  // القوة المفرطة ترفع الكرة
  const lift = Math.max(0, power - 0.85) * 5
  return {
    x: clamp(target.x, -7, 7),
    y: clamp(target.y + lift, BALL_R, 6),
    power,
    curve: clamp(bend * 5, -1, 1),
  }
}

export const flightTime = (shot) => 1.05 - 0.5 * shot.power

/** موضع الكرة عند الجزء s (0..1) من الطيران */
export function ballAt(shot, wind, s) {
  const arc = 4 * s * (1 - s)
  return {
    x: shot.x * s + shot.curve * 1.6 * arc + wind * s * s,
    y: BALL_R + (shot.y - BALL_R) * s + (0.15 + 0.5 * (1 - shot.power)) * arc,
    z: SPOT_Z * (1 - s),
  }
}

// ── الصعوبة ──────────────────────────────────────────────
export const levelFor = (goals) => 1 + Math.floor(goals / GOALS_PER_LEVEL)

/** انحراف الرياح بالمتر عند المرمى: تبدأ من المستوى 4 */
export function windFor(level, r = Math.random()) {
  if (level < 4) return 0
  return Math.round((r * 2 - 1) * Math.min(1.2, 0.3 + level * 0.1) * 10) / 10
}

/** حلقة متحركة داخل المرمى: من المستوى 2 */
export const TARGET_R = 0.6
export function targetAt(level, time) {
  if (level < 2) return null
  const speed = Math.min(1.8, 0.5 + level * 0.12)
  return { x: Math.sin(time * speed) * 2.7, y: 1.25 + Math.sin(time * speed * 0.7) * 0.45 }
}

// ── الحارس ───────────────────────────────────────────────
/** يقف أقرب إلى الجهة التي اعتادها اللاعب في آخر أربع تسديدات، ويزيد ذلك مع المستوى */
export function keeperStart(lastShots, level) {
  const last = lastShots.slice(-4)
  if (!last.length) return 0
  const avg = last.reduce((n, x) => n + clamp(x, -3, 3), 0) / last.length
  return clamp(avg * 0.3 * Math.min(1, level / 6), -0.9, 0.9)
}

/**
 * قرار الحارس: أين تصل قفازاه ومتى يبدأ.
 * يقرأ اتجاه الكرة الأول، فيخدعه الانحناء والرياح؛ وتقلّ أخطاؤه وتزيد سرعته مع المستوى.
 */
export function keeperDive(shot, wind, level, x0, r1 = Math.random(), r2 = Math.random()) {
  const react = Math.max(0.2, 0.36 - level * 0.015)
  const speed = Math.min(5.2, 3.8 + level * 0.18)
  // التسديدة القريبة منه أسهل قراءة من البعيدة
  const error = Math.max(1.05, 1.6 - level * 0.05) * (0.3 + 0.7 * clamp(Math.abs(shot.x - x0) / 2.5, 0, 1))
  const readX = shot.x + shot.curve * Math.max(0.35, 0.9 - level * 0.04) + wind * 0.4 + (r1 * 2 - 1) * error
  const readY = shot.y + (r2 * 2 - 1) * error * 0.5
  const want = { x: clamp(readX, -3.6, 3.6), y: clamp(readY, 0.2, 2.35) }
  const dx = want.x - x0
  const dy = want.y - 1.2
  const reach = 0.8 + speed * Math.max(0, flightTime(shot) - react)
  const k = Math.min(1, reach / (Math.hypot(dx, dy) || 1))
  const hand = { x: x0 + dx * k, y: 1.2 + dy * k }
  // الميل: خطوة جانبية قرب الجسم، وارتماء كامل في البعيد (أكثر أفقية للكرات المنخفضة)
  const far = clamp(Math.abs(hand.x - x0) / 1.6, 0, 1)
  const tilt = Math.sign(hand.x - x0) * far * (1.75 - clamp(hand.y / GOAL_H, 0, 1) * 0.8)
  const hip = {
    x: hand.x - Math.sin(tilt) * 1.1 * far,
    y: Math.max(0.3, HIP * (1 - far) + (hand.y - Math.cos(tilt) * 1.1) * far),
  }
  return { react, hand, hip, tilt }
}

function distToSegment(p, a, b) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const k = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1)
  return Math.hypot(p.x - a.x - dx * k, p.y - a.y - dy * k)
}

/** هل تلمس الكرة ذراعي الحارس أو جسمه أو ساقيه عند خط المرمى؟ */
export function isSaved(ball, dive) {
  const { hip, hand, tilt } = dive
  const feet = { x: hip.x - Math.sin(tilt) * 0.85, y: Math.max(0.1, hip.y - Math.cos(tilt) * 0.85) }
  return distToSegment(ball, hip, hand) < 0.4 || distToSegment(ball, hip, feet) < 0.3
}

/** نتيجة الكرة عند خط المرمى: 'goal' | 'save' | 'post' | 'out' */
export function outcome(ball, dive) {
  const ax = Math.abs(ball.x)
  const inside = ax < GOAL_W / 2 - BALL_R && ball.y < GOAL_H - BALL_R
  if (!inside) return ax < GOAL_W / 2 + POST_R + BALL_R && ball.y < GOAL_H + POST_R + BALL_R ? 'post' : 'out'
  return isSaved(ball, dive) ? 'save' : 'goal'
}

// ── النقاط ───────────────────────────────────────────────
export const newRound = () => ({ score: 0, goals: 0, streak: 0, bestStreak: 0, misses: 0, shots: [] })

/** ×1 ثم درجة إضافية كل ثلاثة أهداف متتالية، بحد ×5 */
export const multiplier = (streak) => Math.min(5, 1 + Math.floor(streak / 3))

export const isTopCorner = (ball) => Math.abs(ball.x) > 2.4 && ball.y > 1.5

/** يسجّل التسديدة في الجولة ويعيد { points, corner, target } */
export function scoreShot(round, result, ball, target) {
  round.shots.push(ball.x)
  if (result !== 'goal') {
    round.misses += 1
    round.streak = 0
    return { points: 0, corner: false, target: false }
  }
  const corner = isTopCorner(ball)
  const hitTarget = !!target && Math.hypot(ball.x - target.x, ball.y - target.y) < TARGET_R
  const points = (10 + (corner ? 10 : 0) + (hitTarget ? 15 : 0)) * multiplier(round.streak)
  round.goals += 1
  round.streak += 1
  round.bestStreak = Math.max(round.bestStreak, round.streak)
  round.score += points
  return { points, corner, target: hitTarget }
}
