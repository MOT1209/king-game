/**
 * Merge locally saved score rows into leaderboard rows.
 *
 * A score that could not reach the server is kept in localStorage
 * (king:scores). It must stay visible — e.g. in the profile's best
 * scores — instead of only appearing when every backend read fails.
 */
export function mergeScoreRows(rows, localRows, { game = null, since = '', limit = 100 } = {}) {
  const seen = new Set()
  const out = []
  for (const r of rows || []) {
    if (!r || typeof r !== 'object') continue
    if (r.id) seen.add(r.id)
    out.push(r)
  }
  for (const r of localRows || []) {
    if (!r || typeof r !== 'object' || (r.id && seen.has(r.id))) continue
    if (game && r.game !== game) continue
    if (since && String(r.at || '') < since) continue
    if (!(Number(r.score) > 0)) continue
    out.push(r)
  }
  return out.sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0)).slice(0, limit)
}
