/**
 * Library sorting / card metrics.
 *
 * "Most played" must rank and label by play count only: a card that shows
 * personal best points next to another card's play count makes the order
 * look like it was sorted by points, and the numbers cannot be summed
 * against the site total.
 */

/** Sort a copy of `list` by play count, highest first. */
export function sortByPlays(list, playsOf) {
  return [...list].sort((a, b) => (Number(playsOf(b)) || 0) - (Number(playsOf(a)) || 0))
}

/**
 * Order the merged library (platform + developer games together).
 * - plays / best: one ranking across both kinds.
 * - new: games with a publish date first, newest on top, then the platform
 *   games, which have no date, in their catalog order.
 */
export function sortLibrary(list, sort) {
  if (sort === 'plays') return sortByPlays(list, (g) => g.plays)
  if (sort === 'best') return [...list].sort((a, b) => (Number(b.top) || 0) - (Number(a.top) || 0))
  const time = (g) => Date.parse(g.publishedAt) || 0
  return [...list].sort((a, b) => time(b) - time(a))
}

/**
 * Which number a library card shows for the active sort.
 * - plays sort: always the play count (even 0), so cards sum to the total.
 * - best sort: points only, never a play count.
 * - default: personal best if there is one, else play count, else a hint.
 */
export function cardMetric(sort, score, plays) {
  if (sort === 'plays') return { kind: 'plays', value: Number(plays) || 0 }
  if (Number(score) > 0) return { kind: 'points', value: Number(score) }
  if (sort !== 'best' && Number(plays) > 0) return { kind: 'plays', value: Number(plays) }
  return { kind: 'hint', value: 0 }
}

/** Total plays across the visible library and community games. */
export function totalPlays(library, playsMap, hidden, community) {
  let n = 0
  for (const g of library) if (!hidden.has(g.key)) n += Number(playsMap[g.key]) || 0
  for (const g of community) n += Number(g.plays) || 0
  return n
}
