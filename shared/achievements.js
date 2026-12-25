// Platform achievements, shared by the browser and the API. Each one is measured
// from results the server recorded; nothing here can be claimed by the browser.
// The names and texts are badges.<key> in src/i18n/dict.js.
//
// stats: { played, total, crowns, top3, points } for everybody, and for an
// account also { rounds, streak, flag }.
const upTo = (field, need) => (s) => [Math.min(Number(s[field]) || 0, need), need]

export const ACHIEVEMENTS = [
  { key: 'first', emoji: '🎮', progress: upTo('played', 1) },
  { key: 'explorer', emoji: '🧭', progress: upTo('played', 5) },
  { key: 'allrounder', emoji: '🌍', progress: (s) => [Math.min(s.played, s.total), s.total] },
  { key: 'podium', emoji: '🥉', progress: upTo('top3', 1) },
  { key: 'crown', emoji: '👑', progress: upTo('crowns', 1) },
  { key: 'dynasty', emoji: '🏰', progress: upTo('crowns', 3) },
  { key: 'thousand', emoji: '💎', progress: upTo('points', 1000) },
  { key: 'legend', emoji: '🔥', progress: upTo('points', 10000) },
  // account: true = needs the history of an account, a guest cannot get it
  { key: 'rounds10', emoji: '🎯', account: true, progress: upTo('rounds', 10) },
  { key: 'rounds100', emoji: '🏆', account: true, progress: upTo('rounds', 100) },
  { key: 'streak3', emoji: '📅', account: true, progress: upTo('streak', 3) },
  { key: 'streak7', emoji: '⚡', account: true, progress: upTo('streak', 7) },
  { key: 'flags10', emoji: '🚩', account: true, game: 'flag', progress: upTo('flag', 100) },
]

export const isEarned = (a, stats) => {
  const [have, need] = a.progress(stats)
  return need > 0 && have >= need
}

/** { [game]: { rank, score } } -> the stats that come from ranks. */
export function standingStats(standing, totalGames) {
  const list = Object.values(standing || {})
  return {
    played: list.length,
    total: Number(totalGames) || 0,
    crowns: list.filter((x) => x.rank === 1).length,
    top3: list.filter((x) => x.rank <= 3).length,
    points: list.reduce((a, x) => a + x.score, 0),
  }
}

/** Longest run of days in a row. days: 'YYYY-MM-DD' in any order, repeats allowed. */
export function longestStreak(days) {
  let best = 0
  let run = 0
  let last = NaN
  for (const d of [...new Set(days)].sort()) {
    const n = Date.parse(d) / 864e5
    run = n === last + 1 ? run + 1 : 1
    last = n
    best = Math.max(best, run)
  }
  return best
}
