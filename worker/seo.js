// Share and search pages for each game: /game/<id> answers with the site's
// index.html, its <title>, description and Open Graph tags set for that game,
// so a link shared on WhatsApp or X shows the game's name and picture, and
// Google can index every game. The page then opens the game in the app.
import { GAME_CATALOG, gameById } from '../api/_lib/catalog.js'
import { DICT } from '../src/i18n/dict.js'

export const SITE = 'https://kinggame.dpdns.org'
const COVER_FILE = { kingcraft: 'kingcraft.jpg', snake: 'snake.svg', flag: 'flag.svg', paper2: 'paper2.png', blockblast: 'blockblast.png', hotel: 'hotel.png' }
// Link previews need a raster picture: the two SVG covers fall back to the hero image.
const coverUrl = (id) => {
  const file = COVER_FILE[id] || `${id}.webp`
  return SITE + '/games/' + (file.endsWith('.svg') ? 'hero.webp' : file)
}

export const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Title, description, picture and in-app route for a game id, or null. */
export function gameMeta(id, lang = 'ar') {
  const g = gameById(id)
  if (!g || !GAME_CATALOG.some((x) => x.id === id)) return null
  const d = DICT[lang] || DICT.ar
  const title = g.title[lang] || g.title.en
  const sub = d[`game.${id}.sub`] || DICT.en[`game.${id}.sub`] || ''
  return {
    title: `${title} — King Game`,
    description: `${sub} العب مجانًا في المتصفح على الهاتف والحاسب.`.slice(0, 300),
    image: coverUrl(id),
    url: `${SITE}/game/${id}`,
    // the game itself (/#/play/<id>), not the developer-game page
    route: `/#${g.to}`,
  }
}

/** The head tags for one game page. redirect: open the game at once (pages without a guide). */
export function headTags(m, { name = m.title.replace(/ — King Game$/, ''), redirect = true } = {}) {
  const tags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="King Game" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${esc(m.image)}" />`,
    `<meta property="og:url" content="${esc(m.url)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${esc(m.image)}" />`,
    `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name,
      description: m.description,
      image: m.image,
      url: m.url,
      gamePlatform: ['Web browser', 'Mobile', 'Desktop'],
      applicationCategory: 'Game',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    }).replace(/</g, '\\u003c')}</script>`,
  ]
  // Open the game inside the app (the router reads the hash).
  if (redirect) tags.push(`<script>if(!location.hash)history.replaceState(null,'',${JSON.stringify(m.route)})</script>`)
  return tags.join('\n    ')
}

/** Rewrites the site's index.html for one game. */
export function gamePage(html, m) {
  return String(html)
    // the home page's own preview tags give way to the game's
    .replace(/\s*<meta (?:property="og:|name="twitter:)[^>]*>/gi, '')
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(m.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/i, `<meta name="description" content="${esc(m.description)}" />`)
    .replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${esc(m.url)}" />\n    ${headTags(m)}`)
}

/** extra: more paths of the site to list ('/about'…). */
export function sitemap(extra = []) {
  const urls = [SITE + '/', ...extra.map((p) => SITE + p), ...GAME_CATALOG.filter((g) => g.id !== 'minecraft').map((g) => `${SITE}/game/${g.id}`)].filter((u, i, all) => all.indexOf(u) === i)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
}

export const ROBOTS = `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${SITE}/sitemap.xml\n`
