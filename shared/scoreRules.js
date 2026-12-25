// What a plausible score is, per game: points per second of play, the highest
// score, and `step` when a game only gives multiples of it. Generous on purpose:
// this stops absurd forged scores, not a determined cheater (a score computed in
// the browser can never be fully trusted).
// `slack`: points allowed on top of the rate (default 100).
export const SCORE_RULES = {
  moto: { perSec: 1500, max: 1000000 },
  minecraft: { perSec: 1500, max: 1000000 },
  kingcraft: { perSec: 1500, max: 1000000 },
  // المزرعة تبيع بالمعدّل البطيء للاقتصاد: النقاط تأتي من البيع لا من عدد الأيام.
  farm: { perSec: 120, max: 300000 },
  // المطعم: النقاط من الكسب المتراكم بالورديات (‎~٢٠ ذهب/ث كحد واقعي) — حد سخي كالمزرعة.
  restaurant: { perSec: 200, max: 300000 },
  arena: { perSec: 1500, max: 1000000 },
  star: { perSec: 1500, max: 1000000 },
  'moto-daily': { perSec: 1500, max: 1000000 },
  'arena-daily': { perSec: 1500, max: 1000000 },
  // كينغ تيريتوري: النقاط = نسبة الأرض × 10 + قتلات × 20 (جولة عادية أقل من 1500).
  paper2: { perSec: 50, max: 100000 },
  // ثعبان الساحة: النقاط = الكتلة عند الموت (تبدأ من 10 وتنمو بالأكل).
  snake: { perSec: 20, max: 100000 },
  // تخمين الأعلام: الإجابات الصحيحة × 10؛ 12 سؤالًا في المستوى الصعب، و1.5 ث على الأقل لكل سؤال.
  flag: { perSec: 7, max: 120, step: 10, slack: 10 },
  // بلوك بلاست: 10 لكل مكعب و100 لكل خط مع الكومبو — جولة عادية أقل من 10 آلاف.
  blockblast: { perSec: 300, max: 500000 },
  // ركلات الجزاء: حتى 175 للتسديدة (زاوية + حلقة × 5) كل ثلاث ثوانٍ تقريبًا.
  penalty: { perSec: 100, max: 100000 },
}

// Developer games score in their own way: a looser rate, the same absolute cap.
const COMMUNITY_RULE = { perSec: 5000, max: 1000000 }

export const scoreRule = (game) =>
  Object.hasOwn(SCORE_RULES, game) ? SCORE_RULES[game] : /^g:[A-Za-z0-9_-]{1,64}$/.test(game) ? COMMUNITY_RULE : null

/** Does this game send scores? The King Hotel has its own board; the referee game sends none. */
export const hasBoard = (game) => scoreRule(game) !== null

/** Could the game give this score at all? */
export const validScore = (rule, score) =>
  Number.isInteger(score) && score > 0 && score <= rule.max && score % (rule.step || 1) === 0

/** Could it be reached in this time? */
export const plausibleScore = (rule, score, ms) => score <= Math.ceil((ms / 1000) * rule.perSec) + (rule.slack ?? 100)
