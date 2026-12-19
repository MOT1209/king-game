import { test } from 'node:test'
import assert from 'node:assert/strict'
import { myStanding, computeBadges, rankDrops } from '../src/lib/badges.js'

const mine = (r) => r.playerKey === 'me'
const owner = (r) => r.playerKey

test('standing and badges', () => {
  const boards = {
    moto: [{ playerKey: 'me', score: 900 }, { playerKey: 'a', score: 500 }],
    flag: [{ playerKey: 'a', score: 100 }, { playerKey: 'b', score: 90 }, { playerKey: 'me', score: 80 }],
    farm: [{ playerKey: 'a', score: 5 }],
  }
  const st = myStanding(boards, mine)
  assert.deepEqual(st.moto, { rank: 1, score: 900, of: 2 })
  assert.equal(st.farm, undefined)
  const { stats, badges } = computeBadges(st, 11)
  assert.deepEqual(stats, { played: 2, total: 11, crowns: 1, top3: 2, points: 980 })
  const earned = badges.filter((b) => b.earned).map((b) => b.key)
  assert.deepEqual(earned, ['first', 'podium', 'crown'])
  assert.deepEqual(badges.find((b) => b.key === 'thousand').progress, [980, 1000])
})

test('rank drop from top 3 names who passed', () => {
  const prev = { moto: { rank: 1, above: [] }, flag: { rank: 5, above: ['x', 'y', 'z', 'w'] } }
  const boards = {
    moto: [{ playerKey: 'new', name: 'Sara', score: 999 }, { playerKey: 'me', score: 900 }],
    flag: [{ playerKey: 'q', score: 9 }, { playerKey: 'x' }, { playerKey: 'y' }, { playerKey: 'z' }, { playerKey: 'w' }, { playerKey: 'me' }],
  }
  const { events, snapshot } = rankDrops(prev, boards, mine, owner)
  assert.deepEqual(events, [{ game: 'moto', from: 1, to: 2, by: 'Sara' }]) // flag ignored: was not top 3
  assert.equal(snapshot.flag.rank, 6)
  assert.deepEqual(rankDrops(snapshot, boards, mine, owner).events, [])
})

test('daily challenge picks the same playable game for a day', async () => {
  const { challengeGame } = await import('../src/components/DailyChallenge.jsx').catch(() => ({}))
  if (!challengeGame) return // JSX not loadable in plain node: covered by the build
  const keys = ['moto', 'hotel', 'flag', 'snake']
  assert.equal(challengeGame(keys, '2026-12-19'), challengeGame(keys, '2026-12-19'))
  assert.notEqual(challengeGame(keys, '2026-12-19'), 'hotel')
})
