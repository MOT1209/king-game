import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gameMeta, gamePage, sitemap } from '../worker/seo.js'

const INDEX = '<html><head><title>KING GAME — Alking.ai</title>\n<link rel="canonical" href="https://kinggame.dpdns.org/" />\n<meta name="description" content="old" />\n<meta property="og:title" content="HOME" /></head><body></body></html>'

test('a game page carries its own title, description, picture and route', () => {
  const m = gameMeta('moto')
  assert.equal(m.url, 'https://kinggame.dpdns.org/game/moto')
  assert.match(m.image, /\/games\/moto\.webp$/)
  const html = gamePage(INDEX, m)
  assert.match(html, /<title>سباق الدراجات 3D — King Game<\/title>/)
  assert.match(html, /og:image" content="https:\/\/kinggame\.dpdns\.org\/games\/moto\.webp"/)
  assert.match(html, /rel="canonical" href="https:\/\/kinggame\.dpdns\.org\/game\/moto"/)
  assert.match(html, /replaceState\(null,'',"\/#\/game\/moto"\)/)
  assert.doesNotMatch(html, /content="old"/)
  assert.doesNotMatch(html, /HOME/)
})

test('unknown games and svg covers', () => {
  assert.equal(gameMeta('nope'), null)
  assert.equal(gameMeta('moto-daily'), null) // a mode, not a library card
  assert.match(gameMeta('flag').image, /hero\.webp$/)
})

test('sitemap lists the library without the retired game', () => {
  const xml = sitemap()
  assert.match(xml, /\/game\/hotel</)
  assert.doesNotMatch(xml, /\/game\/minecraft</)
})
