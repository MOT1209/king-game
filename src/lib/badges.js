/**
 * شارات المنصة وتنبيهات «كُسر رقمك» — حساب خالص من لوحات الصدارة، بلا جدول جديد.
 * boards: { [gameKey]: rows } وكل rows أفضل نتيجة لكل لاعب مرتبة من الأعلى.
 * isMine(row) → هل الصف لي (بالحساب أو بالاسم للزائر).
 */

/** ترتيبي ونتيجتي في كل لعبة لعبتها */
export function myStanding(boards, isMine) {
  const out = {}
  for (const [game, rows] of Object.entries(boards || {})) {
    const list = Array.isArray(rows) ? rows : []
    const i = list.findIndex((r) => isMine(r))
    if (i >= 0) out[game] = { rank: i + 1, score: Number(list[i].score) || 0, of: list.length }
  }
  return out
}

export const BADGES = [
  { key: 'first', emoji: '🎮', need: (s) => s.played >= 1, progress: (s) => [Math.min(s.played, 1), 1] },
  { key: 'explorer', emoji: '🧭', need: (s) => s.played >= 5, progress: (s) => [Math.min(s.played, 5), 5] },
  { key: 'allrounder', emoji: '🌍', need: (s) => s.total > 0 && s.played >= s.total, progress: (s) => [Math.min(s.played, s.total), s.total] },
  { key: 'podium', emoji: '🥉', need: (s) => s.top3 >= 1, progress: (s) => [Math.min(s.top3, 1), 1] },
  { key: 'crown', emoji: '👑', need: (s) => s.crowns >= 1, progress: (s) => [Math.min(s.crowns, 1), 1] },
  { key: 'dynasty', emoji: '🏰', need: (s) => s.crowns >= 3, progress: (s) => [Math.min(s.crowns, 3), 3] },
  { key: 'thousand', emoji: '💎', need: (s) => s.points >= 1000, progress: (s) => [Math.min(s.points, 1000), 1000] },
  { key: 'legend', emoji: '🔥', need: (s) => s.points >= 10000, progress: (s) => [Math.min(s.points, 10000), 10000] },
]

/** إحصاءات اللاعب + الشارات (earned وprogress [حالي، مطلوب]) */
export function computeBadges(standing, totalGames) {
  const list = Object.values(standing || {})
  const stats = {
    played: list.length,
    total: Number(totalGames) || 0,
    crowns: list.filter((x) => x.rank === 1).length,
    top3: list.filter((x) => x.rank <= 3).length,
    points: list.reduce((a, x) => a + x.score, 0),
  }
  const badges = BADGES.map((b) => ({ key: b.key, emoji: b.emoji, earned: !!b.need(stats), progress: b.progress(stats) }))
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
