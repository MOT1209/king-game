import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { sortByPlays, sortLibrary, cardMetric, totalPlays } from '../src/lib/libraryMetrics.js'
import { mergeScoreRows } from '../src/lib/scoreRows.js'
import { GAME_CATALOG } from '../api/_lib/catalog.js'

// King Craft's world tick advanced time/furnaces/random ticks even in the
// pause menu, and the player could die while paused. The tick — and
// entity/stat updates via `active` — must only run while actually playing.
// Source: games/kingcraft/src/main.js (recovered from the original build).
test('kingcraft only ticks the world while playing', () => {
  const src = fs.readFileSync('games/kingcraft/src/main.js', 'utf8')
  assert.match(src, /tick:\s*\(\)\s*=>\s*\{\s*U === "playing" && f\.tick\(\);?\s*\}/)
  assert.doesNotMatch(src, /tick:\s*\(\)\s*=>\s*\{\s*f\.tick\(\);?\s*\}/)
  assert.match(src, /active:\s*N\.locked && U === "playing"/)
})

test('most-played sort ranks and labels by play count only', () => {
  const games = [
    { key: 'moto', score: 1002, plays: 13 },
    { key: 'farm', score: 50, plays: 40 },
    { key: 'flag', score: 0, plays: 5 },
  ]
  const sorted = sortByPlays(games, (g) => g.plays)
  assert.deepEqual(sorted.map((g) => g.key), ['farm', 'moto', 'flag'])
  // A big personal best must not be shown as the metric in plays sort.
  assert.deepEqual(cardMetric('plays', 1002, 13), { kind: 'plays', value: 13 })
  assert.deepEqual(cardMetric('plays', 0, 0), { kind: 'plays', value: 0 })
  assert.deepEqual(cardMetric('best', 1002, 13), { kind: 'points', value: 1002 })
  assert.deepEqual(cardMetric('best', 0, 13), { kind: 'hint', value: 0 })
  // Card numbers in plays sort sum to the site total.
  const library = games.map((g) => ({ key: g.key }))
  const playsMap = Object.fromEntries(games.map((g) => [g.key, g.plays]))
  const total = totalPlays(library, playsMap, new Set(), [])
  const shown = games.reduce((n, g) => n + cardMetric('plays', g.score, g.plays).value, 0)
  assert.equal(shown, total)
})

test('developer games are ranked together with platform games', () => {
  const list = [
    { key: 'moto', plays: 20, top: 1002 },
    { key: 'farm', plays: 5, top: 50 },
    { key: 'g:old', plays: 4, top: 166, publishedAt: '2026-12-01T00:00:00Z' },
    { key: 'g:new', plays: 9, top: 0, publishedAt: '2026-12-25T00:00:00Z' },
  ]
  const keys = (sort) => sortLibrary(list, sort).map((g) => g.key)
  assert.deepEqual(keys('new'), ['g:new', 'g:old', 'moto', 'farm'])
  assert.deepEqual(keys('plays'), ['moto', 'g:new', 'farm', 'g:old'])
  assert.deepEqual(keys('best'), ['moto', 'g:old', 'farm', 'g:new'])
})

test('locally saved scores stay visible next to server rows', () => {
  const server = [{ id: 'a', game: 'moto', name: 'Rashid', score: 500, at: '2026-12-19' }]
  const local = [
    { id: 'local-1', game: 'moto', name: 'Rashid', score: 900, at: '2026-12-19' },
    { id: 'a', game: 'moto', name: 'Rashid', score: 500, at: '2026-12-19' },
    { id: 'local-2', game: 'farm', name: 'Rashid', score: 70, at: '2026-12-19' },
    { id: 'local-3', game: 'moto', name: 'Rashid', score: 10, at: '2026-12-01' },
  ]
  const merged = mergeScoreRows(server, local, { game: 'moto', since: '2026-12-19', limit: 10 })
  assert.deepEqual(merged.map((r) => r.id), ['local-1', 'a'])
})

test('continue-playing only records known, visible games', () => {
  const app = fs.readFileSync('src/App.jsx', 'utf8')
  assert.match(app, /if \(!m \|\| !libraryReady\) return/)
  assert.match(app, /if \(hidden\.has\(key\)\) return/)
  assert.match(app, /if \(!key\.startsWith\('g:'\) && !isSiteGame\(key\)\) return/)
})

test('about page lists the live library, with a description in all languages', () => {
  const about = fs.readFileSync('src/pages/About.jsx', 'utf8')
  assert.match(about, /useGameLibrary\(\)/)
  assert.doesNotMatch(about, /minecraft|about\.games\.(moto|farm|arena|star)/)
  const dict = fs.readFileSync('src/i18n/dict.js', 'utf8')
  for (const g of GAME_CATALOG) {
    const occurrences = dict.split(`'game.${g.id}.sub':`).length - 1
    assert.equal(occurrences, 3, `game.${g.id}.sub must exist in ar/de/en`)
  }
})
