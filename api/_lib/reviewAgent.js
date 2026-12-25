// The review agent: decides on developer games without a person.
//
//   publish  the game goes to the public library at once
//   fix      it goes back to the developer with the reasons (needs_changes)
//   hold     it looks dangerous, or a person decided on it before: it stays
//            'pending' for a reviewer
//
// Site uploads get every check. MCP uploads skip the quality checks and are only
// stopped by a danger or by a link that cannot be shown. It reads the code as text
// and never runs it, so it catches the common tricks, not every possible one: games
// still run in the sandboxed frame, and reviewers can hide any game later.
import { BlockList, isIP } from 'node:net'
import { lookup } from 'node:dns/promises'
import { serviceHeaders, canReviewGames } from './auth.js'
import { storeGet, storeSet } from './store.js'
import { checkGame, MAX_GAME_BYTES } from './gameCheck.js'
import { mutate } from '../app/[id]/data.js'

const SETTINGS_KEY = 'kg:review:settings'
const MAX_AUTO_PER_DAY = 10
const FILE_URL = /^\/api\/file\?id=(f_[a-f0-9]{32})$/

/** Automatic publishing is on until the owner turns it off. */
export async function autoReviewOn() {
  return (await storeGet(SETTINGS_KEY))?.auto !== false
}
export async function setAutoReview(on) {
  await storeSet(SETTINGS_KEY, { auto: on === true })
}

// ---- what counts as dangerous ----
const SCRIPT_HOSTS = [
  'kinggame.dpdns.org', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'unpkg.com', 'esm.sh', 'code.jquery.com',
  'ajax.googleapis.com', 'fonts.googleapis.com', 'www.gstatic.com', 'cdn.babylonjs.com', 'code.createjs.com', 'pyscript.net', 'cdn.tailwindcss.com',
]
const DANGERS = {
  password: /<input\b[^>]*\btype\s*=\s*["']?password|\.type\s*=\s*["']password["'](?!;\s*elem\.inputmode)/i, // Godot's own keyboard code has this line
  card: /autocomplete\s*=\s*["']?cc-|\b(?:credit|debit) card number\b|\bcvv\b/i,
  wallet: /\bethereum\s*\.\s*request|\bsolana\s*\.\s*connect|\b(?:seed|recovery) phrase\b/i,
  miner: /coinhive|coinimp|cryptonight|webminepool|minero\.cc/i,
  webhook: /discord(?:app)?\.com\/api\/webhooks|api\.telegram\.org\/bot/i,
  obfuscated: /\b(?:eval|Function)\s*\(\s*(?:window\.)?(?:atob|unescape|decodeURIComponent)\s*\(/,
  ads: /adsbygoogle|pagead2\.googlesyndication|popads\.net|propellerads|adsterra|monetag/i,
  redirect: /\b(?:top|parent)\s*\.\s*location(?:\s*\.\s*href)?\s*=[^=]|<meta\b[^>]*http-equiv\s*=\s*["']?refresh[^>]*url\s*=/i,
}
const BAD_WORDS = /(?<!\p{L})(?:porn\w*|xxx|sex|sexy|nude|nudes|hentai|casino|kasino|gambling|betting|glücksspiel|سكس|إباحي\p{L}*|اباحي\p{L}*|قمار|كازينو|مراهنات)(?!\p{L})/iu

/** Host of an absolute address, '' for a relative or inline one. */
function hostOf(url) {
  const m = /^(?:https?:)?\/\/([^/?#]+)/i.exec(String(url).trim())
  return m ? m[1].toLowerCase().replace(/^.*@/, '').replace(/:\d+$/, '') : ''
}

/** Reasons to hold this code. `ownHost`: where a linked game lives (its own files are fine). */
export function findDangers(html, ownHost = '') {
  const found = Object.keys(DANGERS).filter((k) => DANGERS[k].test(html))
  // javascript-obfuscator output: hundreds of _0x1a2b names
  if (!found.includes('obfuscated') && (html.match(/\b_0x[a-f0-9]{4,}\b/g) || []).length > 100) found.push('obfuscated')
  const outside = (tag, attr, allowed) => {
    for (const m of html.matchAll(new RegExp(`<${tag}\\b[^>]*?\\s${attr}\\s*=\\s*["']?([^"'\\s>]+)`, 'gi'))) {
      const host = hostOf(m[1])
      if (host && host !== ownHost && !allowed.includes(host)) return true
    }
    return false
  }
  if (outside('script', 'src', SCRIPT_HOSTS)) found.push('ext_script')
  if (outside('iframe', 'src', [])) found.push('ext_frame')
  if (outside('form', 'action', [])) found.push('ext_form')
  return found
}

// ---- games hosted elsewhere ----
const PRIVATE = new BlockList()
for (const [ip, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3]]) PRIVATE.addSubnet(ip, bits, 'ipv4')
for (const [ip, bits] of [['::', 127], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8], ['64:ff9b::', 96]]) PRIVATE.addSubnet(ip, bits, 'ipv6')
const isPrivate = (ip) => PRIVATE.check(ip.replace(/^::ffff:(?=\d+\.)/i, ''), isIP(ip.replace(/^::ffff:(?=\d+\.)/i, '')) === 6 ? 'ipv6' : 'ipv4')

/** Network access in one place, so tests can replace it. */
export const net = { lookup: (host) => lookup(host, { all: true }), fetch: (url, opts) => fetch(url, opts) }

/** { html, host } of a public page, or { reason }. Never opens a private address. */
async function openLink(link) {
  let url = String(link || '')
  try {
    for (let hop = 0; hop < 4; hop++) {
      const u = new URL(url)
      if (u.protocol !== 'https:' || u.port || u.username || isIP(u.hostname.replace(/^\[|\]$/g, ''))) return { reason: 'link_down' }
      const ips = await net.lookup(u.hostname)
      if (!ips.length || ips.some((a) => isPrivate(a.address))) return { reason: 'link_down' }
      const r = await net.fetch(u.href, { redirect: 'manual', signal: AbortSignal.timeout(6000), headers: { Accept: 'text/html' } })
      const next = r.status >= 300 && r.status < 400 && r.headers.get('location')
      if (next) { url = new URL(next, u).href; continue }
      if (!r.ok || !/html/i.test(r.headers.get('content-type') || '')) return { reason: 'link_down' }
      const ancestors = /frame-ancestors([^;]*)/i.exec(r.headers.get('content-security-policy') || '')?.[1]
      const allowed = ancestors === undefined ? !r.headers.get('x-frame-options') : /(?:^|\s)(?:\*|https:)(?=\s|$)|kinggame\.dpdns\.org/i.test(ancestors)
      if (!allowed) return { reason: 'link_blocked' }
      const chunks = []
      let size = 0
      for await (const c of r.body || []) {
        size += c.length
        chunks.push(c)
        if (size > MAX_GAME_BYTES) break
      }
      return { html: Buffer.concat(chunks).toString('utf8'), host: u.hostname }
    }
  } catch { /* no answer, bad certificate, too slow */ }
  return { reason: 'link_down' }
}

// ---- the decision ----
async function isSuspended(uid) {
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return false
  const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/profiles?id=eq.${encodeURIComponent(uid)}&select=suspended`, { headers })
  if (!r.ok) throw new Error(`profile ${r.status}`)
  return (await r.json())?.[0]?.suspended === true
}

async function publishedToday(uid, exceptId) {
  const rows = await storeGet('kg:col:community')
  const since = Date.now() - 864e5
  return (Array.isArray(rows) ? rows : []).filter((r) => r && r._createdBy === uid && r.id !== exceptId && r.agent?.decision === 'publish' && Date.parse(r.agent.at) > since).length
}

/** { decision, reasons } for one submission. Reads only. */
export async function decide(row, { source, user }) {
  const uid = row._createdBy
  const hold = []
  const fix = []
  if (row.manual) hold.push('manual')
  if (await isSuspended(uid)) hold.push('suspended')
  if (BAD_WORDS.test([row.name, row.desc, row.tag].join(' '))) hold.push('words')

  if (row.htmlUrl) {
    // only a file this developer uploaded here: any other address could change after the check
    const id = FILE_URL.exec(row.htmlUrl)?.[1]
    const file = id ? await storeGet(`kg:file:${id}`) : null
    if (!file || file.ownerId !== uid || file.private || file.contentType !== 'text/html') fix.push('file_lost')
    else {
      const html = Buffer.from(file.data, 'base64').toString('utf8')
      hold.push(...findDangers(html))
      if (source !== 'mcp') fix.push(...checkGame(html).codes)
    }
  } else {
    const page = await openLink(row.playUrl)
    if (page.reason) fix.push(page.reason)
    else hold.push(...findDangers(page.html, page.host))
  }
  if (!hold.length && !fix.length && (await publishedToday(uid, row.id)) >= MAX_AUTO_PER_DAY && !(await canReviewGames(user))) hold.push('limit')

  if (hold.length) return { decision: 'hold', reasons: [...hold, ...fix] }
  if (fix.length) return { decision: 'fix', reasons: fix }
  return { decision: 'publish', reasons: [] }
}

async function log(row, decision, reasons) {
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return
  const action = { publish: 'dev.approved', fix: 'dev.needs_changes', hold: 'dev.held' }[decision]
  await fetch(`${url.replace(/\/$/, '')}/rest/v1/admin_audit`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'return=minimal' },
    body: JSON.stringify({ actor_email: 'King Agent', action, target: 'g:lib-' + row.id, details: { name: String(row.name || '').slice(0, 80), note: reasons.join(', ') } }),
  }).catch(() => {})
}

/**
 * Reviews a saved 'pending' submission and carries the decision out.
 * Returns the row as it is now. If anything fails the row just stays pending.
 * source: 'web' | 'mcp'; user: the signed-in developer.
 */
export async function autoReview(row, { source, user }) {
  try {
    if (row?.status !== 'pending' || !(await autoReviewOn())) return row
    const { decision, reasons } = await decide(row, { source, user })
    const at = new Date().toISOString()
    const ctx = { user: { id: row._createdBy }, shared: true, agent: true }
    if (decision === 'publish') {
      const id = 'lib-' + row.id
      const lib = await storeGet('kg:col:library')
      const isNew = !(Array.isArray(lib) ? lib : []).some((r) => r && r.id === id)
      await mutate('upsert', {
        collection: 'library',
        id,
        data: {
          name: row.name || '', desc: row.desc || '', engine: row.engine || 'html5', tag: row.tag || '', cover: row.cover || '',
          htmlUrl: row.htmlUrl || '', playUrl: row.htmlUrl ? '' : row.playUrl || '', author: row.author || '',
          sourceId: row.id, publishedAt: at, ...(isNew ? { plays: 0 } : {}),
        },
      }, ctx)
    }
    const status = { publish: 'approved', fix: 'needs_changes', hold: 'pending' }[decision]
    // submittedAt: a newer version sent meanwhile must not get this decision
    const saved = await mutate('update', {
      collection: 'community', id: row.id, expect: { submittedAt: row.submittedAt ?? null }, data: { status, reviewNote: '', reviewedAt: at, agent: { decision, reasons, source, at } },
    }, ctx)
    await log(row, decision, reasons)
    return saved
  } catch (e) {
    console.error('review agent:', e)
    return row
  }
}
