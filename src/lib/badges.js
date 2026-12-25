import { ACHIEVEMENTS, isEarned, standingStats } from '../../shared/achievements.js'

/**
 * شارات الزائر وتنبيهات «كُسر رقمك» — حساب خالص من لوحات الصدارة، بلا جدول جديد.
 * شارات الحساب يحسبها الخادم ويحفظها (api/_lib/progress.js).
 * boards: { [gameKey]: rows } وكل rows أفضل نتيجة لكل لاعب مرتبة من الأعلى.
 * isMine(row) → هل الصف لي (بالحساب أو بالاسم للزائر).
 */

/** ترتيبي ونتيجتي في كل لعبة لعبتها. places: { [game]: { total, me } } من الخادم، حين أكون أبعد من القائمة. */
export function myStanding(boards, isMine, places = {}) {
  const out = {}
  for (const [game, rows] of Object.entries(boards || {})) {
    const list = Array.isArray(rows) ? rows : []
    const i = list.findIndex((r) => isMine(r))
    if (i >= 0) out[game] = { rank: i + 1, score: Number(list[i].score) || 0, of: places[game]?.total || list.length }
    else if (places[game]?.me) out[game] = { rank: places[game].me.rank, score: places[game].me.score, of: places[game].total }
  }
  return out
}

/** إحصاءات اللاعب + الشارات (earned وprogress [حالي، مطلوب]) */
export function computeBadges(standing, totalGames) {
  const stats = standingStats(standing, totalGames)
  const badges = ACHIEVEMENTS.map((a) => ({ key: a.key, emoji: a.emoji, earned: isEarned(a, stats), progress: a.progress(stats) }))
  return { stats, badges }
}

/**
 * مقارنة لقطة سابقة بالحالية: لعبة كنت فيها ضمن الثلاثة الأوائل ونزل ترتيبي.
 * prev: { [game]: { rank, above: [owner keys] } }
 * → { events: [{ game, from, to, by }], snapshot }
 */
export function rankDrops(prev, boards, isMine, ownerOf) {
  const events = []
  const snapshot = {}
  for (const [game, rows] of Object.entries(boards || {})) {
    const list = Array.isArray(rows) ? rows : []
    const i = list.findIndex((r) => isMine(r))
    if (i < 0) continue
    const above = list.slice(0, i).map(ownerOf)
    snapshot[game] = { rank: i + 1, above }
    const before = prev && prev[game]
    if (!before || !(before.rank <= 3) || i + 1 <= before.rank) continue
    const known = new Set(before.above || [])
    const passer = list.slice(0, i).find((r) => !known.has(ownerOf(r)))
    events.push({ game, from: before.rank, to: i + 1, by: passer ? passer.name || '' : '' })
  }
  return { events, snapshot }
}
