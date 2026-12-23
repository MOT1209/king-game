// Plain HTML pages that need no JavaScript to read: the game guides
// (/game/<id>, texts in src/i18n/guides.js), /about and /privacy.
import { GAME_CATALOG } from '../api/_lib/catalog.js'
import { DICT } from '../src/i18n/dict.js'
import { GUIDES, PAGE_TEXT } from '../src/i18n/guides.js'
import { SITE, esc, headTags } from './seo.js'

const LANG = 'ar'
const T = PAGE_TEXT[LANG]
const D = DICT[LANG]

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
footer nav{display:flex;flex-wrap:wrap;gap:6px 22px}`

function layout({ title, description, path, head = '', body }) {
  return `<!DOCTYPE html>
<html lang="${LANG}" dir="${T.dir}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${SITE}${path}" />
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
<header class="wrap top"><a class="brand" href="/"><img src="/logo.svg" width="34" height="34" alt="" />King Game</a><nav><a href="/guides">${T.guides}</a><a href="/">${T.allGames}</a></nav></header>
<main id="main" class="wrap">
${body}
</main>
<footer class="wrap"><nav><a href="/">${T.home}</a><a href="/guides">${T.guides}</a><a href="/about">${T.about}</a><a href="/privacy">${T.privacy}</a></nav></footer>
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
const nameOf = (id) => GAME_CATALOG.find((g) => g.id === id).title[LANG]

/** The guide of one game; `m` is gameMeta(id). */
export function guidePage(id, m) {
  const g = GUIDES[id][LANG]
  const cta = `<div class="cta"><a class="btn" href="${esc(m.route)}">${T.play}</a><span>${T.free}</span></div>`
  const meta = { ...m, title: g.title, description: g.description }
  return layout({
    title: `${g.title} — King Game`,
    description: g.description,
    path: `/game/${id}`,
    head: headTags(meta, { name: m.title.replace(/ — King Game$/, ''), redirect: false }),
    body: [
      `<h1>${esc(g.title)}</h1>`,
      `<p class="lead">${esc(g.lead)}</p>`,
      cta,
      ...g.sections.map((s) => `<h2>${esc(s.h)}</h2>\n${s.blocks.map(block).join('\n')}`),
      `<h2>${esc(g.faqTitle)}</h2>`,
      ...g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`),
      cta,
      `<h2>${T.more}</h2><ul>${guideIds.filter((x) => x !== id).map((x) => `<li><a href="/game/${x}">${esc(nameOf(x))}</a></li>`).join('')}</ul>`,
    ].join('\n'),
  })
}

function guidesPage() {
  return layout({
    title: `${T.guidesTitle} — King Game`,
    description: T.guidesLead,
    path: '/guides',
    body: `<h1>${T.guidesTitle}</h1>
<p class="lead">${T.guidesLead}</p>
${guideIds.map((id) => `<h2><a href="/game/${id}">${esc(nameOf(id))}</a></h2><p>${esc(GUIDES[id][LANG].lead)}</p>`).join('\n')}`,
  })
}

function aboutPage() {
  const games = GAME_CATALOG.filter((g) => g.id !== 'minecraft')
  return layout({
    title: `${D['about.title']} — King Game`,
    description: D['about.intro'],
    path: '/about',
    body: `<h1>${esc(D['about.title'])}</h1>
<p class="lead">${esc(D['about.intro'])}</p>
<h2>${T.games}</h2>
${games.map((g) => `<h3><a href="/game/${g.id}">${esc(g.title[LANG])}</a></h3><p>${esc(D[`game.${g.id}.sub`])}</p>`).join('\n')}`,
  })
}

function privacyPage() {
  const section = (id, n) =>
    `<h2>${esc(D[`policies.${id}.head`])}</h2>${list(Array.from({ length: n }, (_, i) => D[`policies.${id}.p${i + 1}`]))}`
  return layout({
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
export const STATIC_PAGES = { '/guides': guidesPage, '/about': aboutPage, '/privacy': privacyPage }
