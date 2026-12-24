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

// The renderer finds models by the game's own ids and swings legs by name;
// a re-export that drops one would silently fall back to painted shapes.
test('kingcraft models match the icon strip and the creatures in the game', () => {
  const dir = 'games/kingcraft/src/'
  const glb = fs.readFileSync(`${dir}assets/models.glb`)
  const { nodes } = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)).toString('utf8'))
  const slots = nodes.map((node) => node.extras?.icon).filter((icon) => icon !== undefined)
  const strip = fs.readFileSync(`${dir}assets/icons.png`)
  assert.deepEqual(slots.sort((a, b) => a - b), slots.map((_, i) => i))
  assert.equal(strip.readUInt32BE(16), slots.length * 16)

  const src = fs.readFileSync(`${dir}main.js`, 'utf8')
  const faces = fs.readFileSync(`${dir}models.js`, 'utf8').match(/BLOCK_FACES = \[([^\]]*)\]/)[1].match(/\w+/g)
  for (const face of faces) assert.ok(src.includes(`"${face}"`), face)
  assert.equal(fs.readFileSync(`${dir}assets/blocks.png`).readUInt32BE(16), faces.length * 32)
  for (const [id, legs] of [['woolback', 4], ['hornbleat', 4], ['bramblehog', 4], ['cluckhen', 2], ['zombie', 2], ['rattler', 2], ['creeper', 4]]) {
    assert.ok(src.includes(`id: "${id}"`), id)
    assert.equal(nodes.filter((node) => node.name.startsWith(`${id}_leg_`)).length, legs, id)
  }
})
