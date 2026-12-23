import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { gameMeta, gamePage, sitemap } from '../worker/seo.js'
import { PAGE_LANGS, STATIC_PAGES, servedPage, servedPaths } from '../worker/pages.js'
import { GUIDES } from '../src/i18n/guides.js'
import { GAME_CATALOG } from '../api/_lib/catalog.js'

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

test('unknown games, and a cover file for every game', () => {
  assert.equal(gameMeta('nope'), null)
  assert.equal(gameMeta('moto-daily'), null) // a mode, not a library card
  for (const { id } of GAME_CATALOG) {
    assert.match(gameMeta(id).image, new RegExp(`/games/${id}\\.webp$`))
    assert.ok(existsSync(new URL(`../public/games/${id}.webp`, import.meta.url)), id)
  }
})

test('sitemap lists the library without the retired game', () => {
  const xml = sitemap()
  assert.match(xml, /\/game\/hotel</)
  assert.doesNotMatch(xml, /\/game\/minecraft</)
})

const prefix = (lang) => (lang === 'ar' ? '' : `/${lang}`)

for (const id of Object.keys(GUIDES)) {
  test(`the ${id} guide is readable in every language and does not jump into the game`, () => {
    for (const lang of PAGE_LANGS) {
      const html = servedPage(`${prefix(lang)}/game/${id}`)
      assert.ok(html.includes(`<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`))
      assert.ok(html.includes(`class="btn" href="/#/play/${id}"`))
      assert.ok(html.includes(`rel="canonical" href="https://kinggame.dpdns.org${prefix(lang)}/game/${id}"`))
      assert.doesNotMatch(html, /replaceState|undefined/)
      for (const [, src] of html.matchAll(/<img src="(\/guides\/[^"]+)"/g)) assert.ok(existsSync('public' + src), src)
      const words = html.replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').trim().split(/\s+/)
      assert.ok(words.length > (['star', 'restaurant', 'penalty', 'snake', 'flag', 'paper2', 'blockblast'].includes(id) ? 250 : 500), `${lang}: only ${words.length} words`)
      assert.ok(servedPage(`${prefix(lang)}/guides`).includes(`href="${prefix(lang)}/game/${id}"`))
      // the translations follow the Arabic guide: same sections, pictures and table sizes
      const shape = (g) => JSON.stringify([g.faq.length, g.sections.map((s) => s.blocks.filter((b) => !b.p).map((b) => b.img || (b.ul || b.table).length))])
      assert.equal(shape(GUIDES[id][lang]), shape(GUIDES[id].ar), lang)
    }
  })
}

test('about, guides and privacy are served in every language and listed in the sitemap', () => {
  const xml = sitemap(servedPaths())
  for (const path of Object.keys(STATIC_PAGES)) {
    for (const lang of PAGE_LANGS) {
      const url = prefix(lang) + path
      const html = servedPage(url)
      assert.doesNotMatch(html, /undefined/)
      assert.ok(html.includes(`<link rel="canonical" href="https://kinggame.dpdns.org${url}" />`))
      assert.ok(xml.includes(`https://kinggame.dpdns.org${url}<`))
    }
  }
  assert.match(servedPage('/de/privacy'), /Google AdSense/)
  assert.match(servedPage('/en/contact'), /href="mailto:[^"]+@[^"]+"/)
  assert.equal(xml.split('/game/moto<').length, 4) // once per language
  assert.equal(servedPage('/'), null)
  assert.equal(servedPage('/game/minecraft'), null)
})
