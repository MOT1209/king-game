import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { gameMeta, gamePage, sitemap } from '../worker/seo.js'
import { STATIC_PAGES, guidePage } from '../worker/pages.js'

const INDEX = '<html><head><title>KING GAME — Alking.ai</title>\n<link rel="canonical" href="https://kinggame.dpdns.org/" />\n<meta name="description" content="old" />\n<meta property="og:title" content="HOME" /></head><body></body></html>'

test('a game page carries its own title, description, picture and route', () => {
  const m = gameMeta('moto')
  assert.equal(m.url, 'https://kinggame.dpdns.org/game/moto')
  assert.match(m.image, /\/games\/moto\.webp$/)
  const html = gamePage(INDEX, m)
  assert.match(html, /<title>سباق الدراجات 3D — King Game<\/title>/)
  assert.match(html, /og:image" content="https:\/\/kinggame\.dpdns\.org\/games\/moto\.webp"/)
  assert.match(html, /rel="canonical" href="https:\/\/kinggame\.dpdns\.org\/game\/moto"/)
  assert.match(html, /replaceState\(null,'',"\/#\/play\/moto"\)/)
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

for (const id of ['moto', 'arena', 'farm', 'hotel', 'kingcraft', 'referee']) {
  test(`the ${id} guide is a readable page that does not jump into the game`, () => {
    const html = guidePage(id, gameMeta(id))
    assert.match(html, /<html lang="ar" dir="rtl">/)
    assert.ok(html.includes(`class="btn" href="/#/play/${id}"`))
    assert.doesNotMatch(html, /replaceState|undefined/)
    for (const [, src] of html.matchAll(/<img src="(\/guides\/[^"]+)"/g)) assert.ok(existsSync('public' + src), src)
    const words = html.replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').trim().split(/\s+/)
    assert.ok(words.length > 500, `only ${words.length} words`)
    assert.ok(STATIC_PAGES['/guides']().includes(`href="/game/${id}"`))
  })
}

test('about and privacy are served as text, and listed in the sitemap', () => {
  for (const [path, page] of Object.entries(STATIC_PAGES)) {
    const html = page()
    assert.doesNotMatch(html, /undefined/)
    assert.ok(html.includes(`<link rel="canonical" href="https://kinggame.dpdns.org${path}" />`))
    assert.ok(sitemap().includes(`https://kinggame.dpdns.org${path}<`))
  }
  assert.match(STATIC_PAGES['/privacy'](), /Google AdSense/)
})
