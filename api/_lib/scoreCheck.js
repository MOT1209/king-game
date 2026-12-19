// Hints for the admin "scores" tab: which results look worth a second look.

/** Median score per game, only for games with enough results to judge (5+). */
export function medianByGame(rows) {
  const by = {}
  for (const r of rows || []) {
    const v = Number(r && r.score)
    if (!Number.isFinite(v) || v <= 0) continue
    ;(by[r.game_id] = by[r.game_id] || []).push(v)
  }
  const out = {}
  for (const [g, list] of Object.entries(by)) {
    if (list.length < 5) continue
    list.sort((a, b) => a - b)
    const m = list.length >> 1
    out[g] = list.length % 2 ? list[m] : (list[m - 1] + list[m]) / 2
  }
  return out
}

/**
 * A score worth a second look: far above what the game usually sees (5× its
 * median), or a high score reached in under 5 seconds. Only a hint for the
 * owner — nothing is deleted automatically.
 */
export function isSuspicious(r, medians) {
  const score = Number(r && r.score) || 0
  const med = medians[r && r.game_id]
  if (med && score >= med * 5 && score - med >= 50) return true
  const secs = Number(r && r.duration_seconds)
  if (med && Number.isFinite(secs) && secs > 0 && secs < 5 && score > med) return true
  return false
}
