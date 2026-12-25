// King Game MCP server: lets a developer submit and follow games from an AI
// assistant (Claude, Codex…). Public address: https://kinggame.dpdns.org/mcp,
// forwarded here by the Cloudflare Worker (see worker/index.js).
//
// Streamable HTTP, stateless, JSON answers. Sign-in is the site's own account
// through Supabase's OAuth server; every tool works on the caller's games only.
// A game goes public at once unless the review agent (reviewAgent.js) finds a
// danger in it: then it waits for a person.
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto'
import { getAuthUser, isSuspended, serviceHeaders } from './auth.js'
import { bookUpload } from './fileQuota.js'
import { clientIp, parseBody, rateLimited } from './guard.js'
import { storeGet, storeSet } from './store.js'
import { checkGame, MAX_GAME_BYTES, withSdk } from './gameCheck.js'
import { autoReview } from './reviewAgent.js'
import { reviewText } from '../../shared/reviewReasons.js'
import { SDK_GUIDE } from '../../shared/sdkGuide.js'
import { mutate } from '../app/[id]/data.js'

const SITE = () => String(process.env.APP_URL || 'https://kinggame.dpdns.org').trim().replace(/\/$/, '')
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26']
const ENGINES = ['html5', 'phaser', 'godot', 'unity', 'construct', 'gdevelop', 'cocos', 'defold', 'gamemaker', 'wasm', 'python', 'other']
const MAX_PENDING = 10
const MAX_COVER_BYTES = 2 * 1024 * 1024
const UPLOAD_MINUTES = 15
const FILE_RE = /^f_[a-f0-9]{32}$/

/** A mistake the assistant can fix: shown to it as the tool's answer. */
class ToolError extends Error {}

// ---- upload tickets: a signed, short-lived address for one file ----
const uploadSecret = () => process.env.SCORE_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_JWT_SECRET || ''
const sign = (payload) => createHmac('sha256', uploadSecret()).update(`kg-upload:${payload}`).digest('base64url')

function makeTicket(uid, kind) {
  if (!uploadSecret()) throw new ToolError('Uploads are not available right now.')
  const id = 'f_' + randomUUID().replace(/-/g, '')
  const payload = Buffer.from(JSON.stringify({ u: uid, k: kind, f: id, e: Date.now() + UPLOAD_MINUTES * 60_000 })).toString('base64url')
  return { id, ticket: `${payload}.${sign(payload)}` }
}

function readTicket(ticket) {
  try {
    if (!uploadSecret()) return null
    const [payload, sig] = String(ticket || '').split('.')
    const a = Buffer.from(String(sig || ''))
    const b = Buffer.from(sign(payload))
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null
    const t = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    return t.e > Date.now() && FILE_RE.test(t.f) ? t : null
  } catch {
    return null
  }
}

function imageType(b) {
  if (b.length > 8 && b[0] === 0x89 && b.slice(1, 4).toString() === 'PNG') return 'image/png'
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg'
  if (b.length > 12 && b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP') return 'image/webp'
  return ''
}

async function saveFile(id, ownerId, filename, contentType, data) {
  await storeSet(`kg:file:${id}`, {
    id, filename, contentType, sizeBytes: data.length, data: data.toString('base64'), private: false, ownerId, createdAt: new Date().toISOString(),
  })
  return `/api/file?id=${id}`
}

/** An uploaded file of this user, as bytes. */
async function ownFile(id, uid, kind) {
  if (!FILE_RE.test(String(id || ''))) throw new ToolError(`${kind}_upload_id is not valid. Get one from start_upload.`)
  const rec = await storeGet(`kg:file:${id}`)
  if (!rec || rec.ownerId !== uid) throw new ToolError(`No uploaded file for ${kind}_upload_id. Run the curl command from start_upload first.`)
  const isHtml = rec.contentType === 'text/html'
  if (isHtml !== (kind === 'game')) throw new ToolError(`${kind}_upload_id points to the wrong kind of file.`)
  return rec
}

// ---- the caller's games ----
async function profileOf(uid) {
  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return {}
  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/profiles?id=eq.${encodeURIComponent(uid)}&select=display_name,suspended`, { headers })
    return (r.ok && (await r.json())?.[0]) || {}
  } catch {
    return {}
  }
}

async function myRows(uid) {
  const rows = await storeGet('kg:col:community')
  return (Array.isArray(rows) ? rows : []).filter((r) => r && r._createdBy === uid)
}

async function myGame(uid, id) {
  const row = (await myRows(uid)).find((r) => r.id === String(id || ''))
  if (!row) throw new ToolError('No game with this game_id in your account. Use list_my_games to find it.')
  return row
}

async function libraryRow(id) {
  const rows = await storeGet('kg:col:library')
  return (Array.isArray(rows) ? rows : []).find((r) => r && r.id === 'lib-' + id) || null
}

const describe = (row, live) => ({
  game_id: row.id,
  name: row.name,
  status: row.status,
  review_note: reviewText(row, 'en') || null,
  submitted_at: row.submittedAt || null,
  reviewed_at: row.reviewedAt || null,
  live: !!live,
  link: live ? `${SITE()}/#/g/lib-${row.id}` : null,
  plays: Number(live?.plays) || 0,
})

const text = (v, name, min, max) => {
  const s = String(v ?? '').trim()
  if (s.length < min || s.length > max) throw new ToolError(`${name} must be ${min} to ${max} characters long.`)
  return s
}

function playLink(v) {
  let u
  try { u = new URL(String(v)) } catch { throw new ToolError('play_url is not a valid address.') }
  if (u.protocol !== 'https:' || u.username || u.password || !u.hostname.includes('.')) throw new ToolError('play_url must be a public https:// address.')
  if (u.hostname === new URL(SITE()).hostname) throw new ToolError('play_url must point to your own hosting, not to King Game.')
  return u.href
}

const READ = { readOnlyHint: true, openWorldHint: false }
const WRITE = { readOnlyHint: false, destructiveHint: false, openWorldHint: true }
const str = (description, extra = {}) => ({ type: 'string', description, ...extra })

const TOOLS = {
  get_sdk_guide: {
    title: 'King SDK guide',
    description: 'How to add King SDK to a game and the rules a game file must follow. Read this before writing or preparing a game for King Game.',
    annotations: READ,
    properties: {},
    run: async () => SDK_GUIDE,
  },

  check_game: {
    title: 'Check a game',
    description: 'Checks a single-file HTML game before it is sent: size, missing files, King SDK, phone support. Publishes nothing. Give html, or game_upload_id for a file sent with start_upload.',
    annotations: READ,
    properties: { html: str('The complete HTML file'), game_upload_id: str('upload_id from start_upload') },
    run: async (a, user) => checkGame(a.game_upload_id ? Buffer.from((await ownFile(a.game_upload_id, user.id, 'game')).data, 'base64').toString('utf8') : a.html),
  },

  start_upload: {
    title: 'Get an upload address',
    description: 'For assistants that can run shell commands: returns a curl command that sends one file from disk (the game HTML up to 4 MB, or a PNG, JPEG or WebP cover up to 2 MB) and an upload_id for check_game and submit_game. The address is secret and works for 15 minutes. Prefer this over html for games larger than about 50 KB.',
    annotations: { ...WRITE, openWorldHint: false },
    properties: { kind: str('What is being uploaded', { enum: ['game', 'cover'] }) },
    required: ['kind'],
    run: async (a, user) => {
      if (!['game', 'cover'].includes(a.kind)) throw new ToolError("kind must be 'game' or 'cover'.")
      if (await isSuspended(user.id)) throw new ToolError('This account cannot upload files.')
      const { id, ticket } = makeTicket(user.id, a.kind)
      return {
        upload_id: id,
        command: `curl -sS -X POST -H "Content-Type: application/octet-stream" --data-binary @FILE "${SITE()}/mcp/upload?ticket=${ticket}"`,
        note: 'Replace FILE with the path of the file. Valid for 15 minutes.',
      }
    },
  },

  submit_game: {
    title: 'Publish a game',
    description: "Sends a new game, or an update when game_id is given, to King Game. It is PUBLIC right away: the answer has the link. Only a game with something dangerous in it (password fields, hidden code, unknown scripts…) waits for a person; an update then leaves the published version online. Give the game as exactly one of html, game_upload_id or play_url. An update may leave the game out to change only its details. Show the user the name and description, say that the game goes public at once, and get their yes before calling.",
    annotations: WRITE,
    properties: {
      name: str('Game name, 3 to 40 characters'),
      description: str('What the player does and what is fun about it, 10 to 200 characters'),
      engine: str('Default html5', { enum: ENGINES }),
      tag: str('One short category word, for example Puzzle or سباق', { maxLength: 16 }),
      html: str('The complete single-file game, 4 MB at most'),
      game_upload_id: str('upload_id of a game sent with start_upload'),
      play_url: str('Public https address of a game hosted elsewhere (Unity, Godot, large games)'),
      cover_upload_id: str('upload_id of a cover picture sent with start_upload'),
      game_id: str('Only for an update: the id from list_my_games'),
      rights_confirmed: { type: 'boolean', description: 'True only after the user said they made the game or have the rights to publish it' },
    },
    required: ['rights_confirmed'],
    run: submitGame,
  },

  list_my_games: {
    title: 'My games',
    description: "The user's games on King Game with review status (pending, needs_changes, approved, rejected), the reviewer's note, link and number of plays.",
    annotations: READ,
    properties: {},
    run: async (a, user) => {
      const lib = await storeGet('kg:col:library')
      const live = new Map((Array.isArray(lib) ? lib : []).map((r) => [r.id, r]))
      return { games: (await myRows(user.id)).map((r) => describe(r, live.get('lib-' + r.id))) }
    },
  },

  get_game_stats: {
    title: 'Game statistics',
    description: 'Plays, players who sent a score, number of scores, best score and average score of one of the user\'s published games.',
    annotations: READ,
    properties: { game_id: str('Id from list_my_games') },
    required: ['game_id'],
    run: async (a, user) => {
      const row = await myGame(user.id, a.game_id)
      const live = await libraryRow(row.id)
      if (!live) throw new ToolError('This game is not published yet, so it has no statistics.')
      const base = { game_id: row.id, name: row.name, plays: Number(live.plays) || 0 }
      const { url, headers } = serviceHeaders()
      if (!url || !headers.apikey) return base
      const gid = encodeURIComponent('g:lib-' + row.id)
      const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/game_results?game_id=eq.${gid}&select=score,user_id,player_name&order=score.desc&limit=1000`, { headers })
      if (!r.ok) throw new ToolError('Statistics are not available right now. Try again later.')
      const scores = (await r.json()) || []
      return {
        ...base,
        scores: scores.length,
        scores_capped: scores.length === 1000,
        players_with_score: new Set(scores.map((s) => s.user_id || 'n:' + String(s.player_name || '').toLowerCase())).size,
        best_score: scores[0]?.score ?? null,
        average_score: scores.length ? Math.round(scores.reduce((n, s) => n + s.score, 0) / scores.length) : null,
      }
    },
  },
}

async function submitGame(a, user) {
  if (a.rights_confirmed !== true) throw new ToolError('Ask the user whether they made this game or have the rights to publish it, then set rights_confirmed to true.')
  const sources = ['html', 'game_upload_id', 'play_url'].filter((k) => a[k])
  if (sources.length > 1) throw new ToolError('Give the game only once: html, game_upload_id or play_url.')
  const old = a.game_id ? await myGame(user.id, a.game_id) : null
  if (!old && !sources.length) throw new ToolError('Give the game as html, game_upload_id or play_url.')

  const profile = await profileOf(user.id)
  if (profile.suspended) throw new ToolError('This account cannot send games.')
  if (!old && (await myRows(user.id)).filter((r) => r.status === 'pending').length >= MAX_PENDING) {
    throw new ToolError(`You already have ${MAX_PENDING} games waiting for review. Wait for a decision before sending more.`)
  }
  if (a.engine && !ENGINES.includes(a.engine)) throw new ToolError(`engine must be one of: ${ENGINES.join(', ')}.`)

  const data = {
    name: text(a.name ?? old?.name, 'name', 3, 40),
    desc: text(a.description ?? old?.desc, 'description', 10, 200),
    engine: a.engine || old?.engine || 'html5',
    tag: String(a.tag ?? old?.tag ?? '').trim().slice(0, 16) || 'Game',
  }

  let warnings = []
  let sdkAdded = false
  let cover = null
  if (a.cover_upload_id) {
    await ownFile(a.cover_upload_id, user.id, 'cover')
    cover = `/api/file?id=${a.cover_upload_id}`
  }
  if (a.play_url) {
    Object.assign(data, { playUrl: playLink(a.play_url), htmlUrl: '', sdk: 'declared' })
  } else if (sources.length) {
    const html = a.html ? String(a.html) : Buffer.from((await ownFile(a.game_upload_id, user.id, 'game')).data, 'base64').toString('utf8')
    const check = checkGame(html)
    if (!check.ok) throw new ToolError(`Not sent. Fix this first:\n- ${check.errors.join('\n- ')}`)
    const ready = withSdk(html)
    const bytes = Buffer.from(ready.html, 'utf8')
    if (bytes.length > MAX_GAME_BYTES) throw new ToolError('Not sent. The file is over 4 MB once King SDK is added.')
    sdkAdded = ready.added
    warnings = check.warnings
    if (!(await bookUpload(user, bytes.length))) throw new ToolError('Upload limit reached for this account. Try again tomorrow.')
    // always a new file: the published version must not change before approval
    data.htmlUrl = await saveFile('f_' + randomUUID().replace(/-/g, ''), user.id, 'game.html', 'text/html', bytes)
    data.playUrl = ''
    data.sdk = ready.added ? 'auto' : 'manual'
  }
  if (cover) data.cover = cover
  else if (!old) data.cover = ''
  Object.assign(data, { status: 'pending', reviewNote: '', submittedAt: new Date().toISOString(), via: 'mcp' })
  if (!old) Object.assign(data, { author: String(profile.display_name || 'dev').slice(0, 40), authorId: user.id })

  const ctx = { owner: `u:${user.id}`, user, shared: true }
  const saved = old
    ? await mutate('update', { collection: 'community', id: old.id, data }, ctx)
    : await mutate('insert', { collection: 'community', data }, ctx)
  if (!saved?.id) throw new ToolError('The game could not be saved. Try again.')
  const row = await autoReview(saved, { source: 'mcp', user })
  const live = await libraryRow(row.id)
  return {
    game_id: row.id,
    status: row.status,
    king_sdk_added: sdkAdded,
    warnings,
    review_note: reviewText(row, 'en') || null,
    link: live ? `${SITE()}/#/g/lib-${row.id}` : null,
    message: {
      approved: 'Published. The game is public now: give the user the link.',
      needs_changes: 'Not published. Fix what review_note says, then call submit_game again with this game_id.',
    }[row.status] || `Not public yet: a person at King Game has to look at it first. Check it with list_my_games.${live ? ' The published version stays online.' : ''}`,
  }
}

const toolList = () =>
  Object.entries(TOOLS).map(([name, t]) => ({
    name,
    title: t.title,
    description: t.description,
    inputSchema: { type: 'object', properties: t.properties, ...(t.required ? { required: t.required } : {}), additionalProperties: false },
    annotations: { title: t.title, ...t.annotations },
  }))

async function callTool(params, user) {
  const name = String(params?.name || '')
  if (!Object.hasOwn(TOOLS, name)) return null
  const args = params.arguments && typeof params.arguments === 'object' ? params.arguments : {}
  try {
    const out = await TOOLS[name].run(args, user)
    return { content: [{ type: 'text', text: typeof out === 'string' ? out : JSON.stringify(out, null, 2) }] }
  } catch (e) {
    if (!(e instanceof ToolError)) console.error(`mcp ${name}:`, e)
    return { isError: true, content: [{ type: 'text', text: e instanceof ToolError ? e.message : 'Something went wrong on King Game. Try again later.' }] }
  }
}

function resourceMetadata(res) {
  const supabase = String(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(/\/$/, '')
  if (!supabase) return res.status(503).json({ error: 'Sign-in is not configured' })
  res.setHeader('Cache-Control', 'public, max-age=300')
  return res.status(200).json({
    resource: `${SITE()}/mcp`,
    resource_name: 'King Game',
    authorization_servers: [`${supabase}/auth/v1`],
    scopes_supported: ['profile'],
    bearer_methods_supported: ['header'],
  })
}

async function readBytes(req, max) {
  if (Buffer.isBuffer(req.body)) return req.body.length > max ? null : req.body
  const chunks = []
  let total = 0
  for await (const c of req) {
    total += c.length
    if (total > max) return null
    chunks.push(c)
  }
  return Buffer.concat(chunks)
}

async function upload(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' })
  const t = readTicket(req.query?.ticket)
  if (!t) return res.status(403).json({ error: 'This upload address is not valid any more. Call start_upload again.' })
  if (rateLimited(`mcp-up:${t.u}`, 20, 60_000)) return res.status(429).json({ error: 'Too many uploads' })
  if (await storeGet(`kg:file:${t.f}`)) return res.status(409).json({ error: 'This address was already used. Call start_upload again.' })
  const game = t.k === 'game'
  const bytes = await readBytes(req, game ? MAX_GAME_BYTES : MAX_COVER_BYTES)
  if (!bytes) return res.status(413).json({ error: game ? 'The game is over 4 MB' : 'The cover is over 2 MB' })
  const type = game ? (/<!doctype html|<html|<head|<body|<script/i.test(bytes.slice(0, 2048).toString('utf8')) ? 'text/html' : '') : imageType(bytes)
  if (!type) return res.status(415).json({ error: game ? 'Not an HTML file' : 'The cover must be PNG, JPEG or WebP' })
  if (await isSuspended(t.u)) return res.status(403).json({ error: 'This account cannot upload files' })
  if (!(await bookUpload({ id: t.u }, bytes.length))) return res.status(413).json({ error: 'Upload limit reached for this account' })
  await saveFile(t.f, t.u, game ? 'game.html' : 'cover', type, bytes)
  return res.status(200).json({ ok: true, upload_id: t.f, sizeKB: Math.round(bytes.length / 1024) })
}

/** route: 'rpc' | 'metadata' | 'upload' (set by the Worker as ?mcp=…). */
export async function handleMcp(req, res, route) {
  // Bearer tokens only, no cookies: any origin may call it.
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Mcp-Protocol-Version, Mcp-Session-Id')
  res.setHeader('Access-Control-Expose-Headers', 'WWW-Authenticate')
  res.setHeader('Cache-Control', 'no-store')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (route === 'metadata') return resourceMetadata(res)
  if (rateLimited(`mcp-ip:${clientIp(req)}`, 240, 60_000)) return res.status(429).json({ error: 'Too many requests' })
  if (route === 'upload') {
    try {
      return await upload(req, res)
    } catch (e) {
      console.error('mcp upload:', e)
      return res.status(500).json({ error: 'Upload failed' })
    }
  }
  if (route !== 'rpc') return res.status(404).json({ error: 'Not found' })

  const user = await getAuthUser(req, { allowOAuth: true })
  if (!user) {
    res.setHeader('WWW-Authenticate', `Bearer resource_metadata="${SITE()}/.well-known/oauth-protected-resource/mcp", scope="profile"`)
    return res.status(401).json({ error: 'Sign in to King Game first' })
  }
  // No server-to-client stream and no session to close.
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' })

  const msg = parseBody(req)
  const id = msg.id
  const fail = (status, code, message) => res.status(status).json({ jsonrpc: '2.0', id: id ?? null, error: { code, message } })
  if (Array.isArray(msg) || msg.jsonrpc !== '2.0') return fail(400, -32600, 'Invalid request')
  if (id === undefined || typeof msg.method !== 'string') return res.status(202).end() // notification or response
  if (rateLimited(`mcp:${user.id}`, 60, 60_000)) return fail(429, -32000, 'Too many requests, wait a minute')
  const ok = (result) => res.status(200).json({ jsonrpc: '2.0', id, result })

  if (msg.method === 'initialize') {
    const wanted = String(msg.params?.protocolVersion || '')
    return ok({
      protocolVersion: PROTOCOLS.includes(wanted) ? wanted : PROTOCOLS[0],
      capabilities: { tools: {} },
      serverInfo: { name: 'king-game', title: 'King Game', version: '1.0.0', websiteUrl: SITE() },
      instructions:
        'King Game is an Arabic browser-games site. To publish a game: read get_sdk_guide, prepare the game, run check_game, show the user the name and description, ask whether they have the rights, then call submit_game. submit_game publishes at once; only a suspicious game waits for a person. Answer in the language of the user.',
    })
  }
  if (msg.method === 'ping') return ok({})
  if (msg.method === 'tools/list') return ok({ tools: toolList() })
  if (msg.method === 'tools/call') {
    const out = await callTool(msg.params, user)
    return out ? ok(out) : fail(200, -32602, 'Unknown tool')
  }
  return fail(200, -32601, 'Method not found')
}
