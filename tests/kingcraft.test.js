import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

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
