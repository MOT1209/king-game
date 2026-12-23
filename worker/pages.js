// Plain HTML pages that need no JavaScript to read: the game guides
// (/game/<id>, texts in src/i18n/guides.js), /about and /privacy.
import { GAME_CATALOG } from '../api/_lib/catalog.js'
import { DICT } from '../src/i18n/dict.js'
import { CONTACT_EMAIL, GUIDES, PAGE_TEXT } from '../src/i18n/guides.js'
import { SITE, esc, gameMeta, headTags } from './seo.js'

// Arabic pages live at the root, the others under /de and /en.
export const PAGE_LANGS = ['ar', 'de', 'en']
const LANG_NAME = { ar: 'العربية', de: 'Deutsch', en: 'English' }
const at = (lang, path) => (lang === 'ar' ? path : `/${lang}${path}`)

const CSS = `
:root{--bg:#07222b;--line:#1d4450;--text:#dbe7ea;--dim:#9db4bb;--gold:#f5b32b;--ink:#20160a}
*{box-sizing:border-box}
html{color-scheme:dark;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--text);font:400 17px/1.9 Tajawal,system-ui,sans-serif}
a{color:var(--gold);text-underline-offset:4px}
a:focus-visible{outline:3px solid #4fe3f5;outline-offset:3px;border-radius:6px}
.skip{position:absolute;inset-inline-start:-999px}.skip:focus{inset-inline-start:12px;top:12px;background:#000;padding:8px 14px}
.wrap{max-width:720px;margin:0 auto;padding:0 20px}
.top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:16px}
.top nav{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:16px}
.brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700}
h1,h2{font-family:Amiri,Tajawal,serif;color:#fff;line-height:1.4;text-wrap:balance}
h1{font-size:clamp(30px,6vw,44px);margin:20px 0 12px}
h2{font-size:28px;margin:52px 0 10px}
h3{font-size:18px;margin:26px 0 2px;color:#fff}
p{margin:0 0 16px}
.lead{font-size:19px}
.cta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin:24px 0 32px;color:var(--dim);font-size:15px}
.btn{display:inline-block;background:var(--gold);color:var(--ink);font-weight:800;font-size:18px;line-height:1.4;text-decoration:none;padding:13px 34px;border-radius:14px}
.btn:hover{background:#ffc654}
figure{margin:26px 0}
img{display:block;max-width:100%;height:auto}
figure img{width:100%;border-radius:14px}
figcaption{color:var(--dim);font-size:14.5px;margin-top:8px}
ul{margin:0 0 16px;padding-inline-start:22px}
li{margin-bottom:8px;overflow-wrap:anywhere}li::marker{color:var(--gold)}
.scroll{overflow-x:auto;margin:0 0 20px}
table{width:100%;border-collapse:collapse}
th,td{text-align:start;padding:10px 12px 10px 0;border-bottom:1px solid var(--line);vertical-align:top}
[dir=rtl] th,[dir=rtl] td{padding:10px 0 10px 12px}
th{color:var(--dim);font-weight:500;font-size:15px}
footer{border-top:1px solid var(--line);margin-top:60px;padding-block:22px 40px;font-size:15px;color:var(--dim)}
footer nav{display:flex;flex-wrap:wrap;gap:6px 22px}
.langs{margin-top:12px}`

function layout(lang, { title, description, path, head = '', body }) {
  const T = PAGE_TEXT[lang]
  const url = (l) => SITE + at(l, path)
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${T.dir}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url(lang)}" />
${PAGE_LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}" />`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('ar')}" />
<meta name="google-adsense-account" content="ca-pub-4804302403615958" />
<meta name="theme-color" content="#07222B" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
${head}
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Tajawal:wght@400;500;700;800&display=swap" />
<style>${CSS}</style>
</head>
<body>
<a class="skip" href="#main">${T.skip}</a>
<header class="wrap top"><a class="brand" href="/"><img src="/logo.svg" width="34" height="34" alt="" />King Game</a><nav><a href="${at(lang, '/guides')}">${T.guides}</a><a href="/">${T.allGames}</a></nav></header>
<main id="main" class="wrap">
${body}
</main>
<footer class="wrap"><nav><a href="/">${T.home}</a><a href="${at(lang, '/guides')}">${T.guides}</a><a href="${at(lang, '/about')}">${T.about}</a><a href="${at(lang, '/privacy')}">${T.privacy}</a><a href="${at(lang, '/contact')}">${T.contact.title}</a></nav>
<nav class="langs">${PAGE_LANGS.map((l) => (l === lang ? `<span aria-current="true">${LANG_NAME[l]}</span>` : `<a href="${at(l, path)}" lang="${l}" hreflang="${l}">${LANG_NAME[l]}</a>`)).join('')}</nav></footer>
</body>
</html>`
}

const table = ([head, ...rows]) =>
  `<div class="scroll"><table><thead><tr>${head.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`

const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`

function block(b) {
  if (b.p) return `<p>${esc(b.p)}</p>`
  if (b.ul) return list(b.ul)
  if (b.table) return table(b.table)
  if (b.img) {
    return `<figure><img src="${esc(b.img)}" width="1024" height="576" loading="lazy" alt="${esc(b.alt)}" /><figcaption>${esc(b.cap)}</figcaption></figure>`
  }
  return ''
}

export const hasGuide = (id) => Object.hasOwn(GUIDES, id)
const guideIds = GAME_CATALOG.map((g) => g.id).filter(hasGuide)
const nameOf = (id, lang) => GAME_CATALOG.find((g) => g.id === id).title[lang]

/** The guide of one game; `m` is gameMeta(id). */
export function guidePage(id, m, lang = 'ar') {
  const T = PAGE_TEXT[lang]
  const g = GUIDES[id][lang]
  const cta = `<div class="cta"><a class="btn" href="${esc(m.route)}">${T.play}</a><span>${T.free}</span></div>`
  const meta = { ...m, title: g.title, description: g.description, url: SITE + at(lang, `/game/${id}`) }
  return layout(lang, {
    title: `${g.title} — King Game`,
    description: g.description,
    path: `/game/${id}`,
    head: headTags(meta, { name: nameOf(id, lang), redirect: false }),
    body: [
      `<h1>${esc(g.title)}</h1>`,
      `<p class="lead">${esc(g.lead)}</p>`,
      cta,
      ...g.sections.map((s) => `<h2>${esc(s.h)}</h2>\n${s.blocks.map(block).join('\n')}`),
      `<h2>${esc(g.faqTitle)}</h2>`,
      ...g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`),
      cta,
      `<h2>${T.more}</h2><ul>${guideIds.filter((x) => x !== id).map((x) => `<li><a href="${at(lang, `/game/${x}`)}">${esc(nameOf(x, lang))}</a></li>`).join('')}</ul>`,
    ].join('\n'),
  })
}

function guidesPage(lang) {
  const T = PAGE_TEXT[lang]
  return layout(lang, {
    title: `${T.guidesTitle} — King Game`,
    description: T.guidesLead,
    path: '/guides',
    body: `<h1>${T.guidesTitle}</h1>
<p class="lead">${T.guidesLead}</p>
${guideIds.map((id) => `<h2><a href="${at(lang, `/game/${id}`)}">${esc(nameOf(id, lang))}</a></h2><p>${esc(GUIDES[id][lang].lead)}</p>`).join('\n')}`,
  })
}

function aboutPage(lang) {
  const T = PAGE_TEXT[lang]
  const D = DICT[lang]
  const games = GAME_CATALOG.filter((g) => g.id !== 'minecraft')
  return layout(lang, {
    title: `${D['about.title']} — King Game`,
    description: D['about.intro'],
    path: '/about',
    body: `<h1>${esc(D['about.title'])}</h1>
<p class="lead">${esc(D['about.intro'])}</p>
<h2>${T.games}</h2>
${games.map((g) => `<h3><a href="${hasGuide(g.id) ? at(lang, `/game/${g.id}`) : `/game/${g.id}`}">${esc(g.title[lang])}</a></h3><p>${esc(D[`game.${g.id}.sub`])}</p>`).join('\n')}`,
  })
}

function contactPage(lang) {
  const C = PAGE_TEXT[lang].contact
  return layout(lang, {
    title: `${C.title} — King Game`,
    description: `${C.lead} ${CONTACT_EMAIL}`,
    path: '/contact',
    body: `<h1>${esc(C.title)}</h1>
<p class="lead">${esc(C.lead)}</p>
<p class="lead"><a href="mailto:${CONTACT_EMAIL}" dir="ltr">${CONTACT_EMAIL}</a></p>
<h2>${esc(C.head)}</h2>${list(C.items)}
<p>${esc(C.safe)}</p>`,
  })
}

function privacyPage(lang) {
  const D = DICT[lang]
  const section = (id, n) =>
    `<h2>${esc(D[`policies.${id}.head`])}</h2>${list(Array.from({ length: n }, (_, i) => D[`policies.${id}.p${i + 1}`]))}`
  return layout(lang, {
    title: `${D['policies.title']} — King Game`,
    description: D['policies.sub'],
    path: '/privacy',
    body: `<h1>${esc(D['policies.title'])}</h1>
<p class="lead">${esc(D['policies.sub'])}</p>
${section('privacy', 5)}
${section('content', 5)}
${section('terms', 4)}
<h2>${esc(D['policies.report.head'])}</h2><p>${esc(D['policies.report.text'])}</p>`,
  })
}

/** Fixed pages by path. Keep in step with run_worker_first in wrangler.toml. */
export const STATIC_PAGES = { '/guides': guidesPage, '/about': aboutPage, '/privacy': privacyPage, '/contact': contactPage }

/** The served page for a path ('/de/about', '/game/moto'…), or null. */
export function servedPage(pathname) {
  const m = /^(?:\/(de|en))?(\/.+?)\/?$/.exec(pathname)
  if (!m) return null
  const lang = m[1] || 'ar'
  if (Object.hasOwn(STATIC_PAGES, m[2])) return STATIC_PAGES[m[2]](lang)
  const id = /^\/game\/([a-z0-9-]{1,40})$/.exec(m[2])?.[1]
  return id && hasGuide(id) ? guidePage(id, gameMeta(id), lang) : null
}

/** Every served path, for the sitemap. */
export const servedPaths = () =>
  PAGE_LANGS.flatMap((l) => [...Object.keys(STATIC_PAGES), ...guideIds.map((id) => `/game/${id}`)].map((p) => at(l, p)))
