import { storeGet as kvGet } from './_lib/store.js'
import { getAuthUser } from './_lib/auth.js'
import { cors, clientIp, rateLimited } from './_lib/guard.js'

const ID_RE = /^f_[a-f0-9]{32}$/
const SAFE_TYPES = new Set(['text/html', 'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'audio/mpeg', 'audio/ogg', 'audio/wav'])

export default async function handler(req, res) {
  if (cors(req, res, { methods: 'GET, OPTIONS' })) return
  if (req.method !== 'GET') { res.status(405).end(); return }
  if (rateLimited(`file:${clientIp(req)}`, 300, 60_000)) { res.status(429).end('too many requests'); return }

  const id = String((req.query && req.query.id) || '')
  if (!ID_RE.test(id)) { res.status(400).end('bad id'); return }

  try {
    const record = await kvGet(`kg:file:${id}`)
    if (!record || !record.data) { res.status(404).end('not found'); return }
    const type = SAFE_TYPES.has(record.contentType) ? record.contentType : 'application/octet-stream'
    if (record.private) {
      const user = await getAuthUser(req)
      if (!user || user.id !== record.ownerId) { res.status(403).end('forbidden'); return }
    }
    const buf = Buffer.from(record.data, 'base64')
    // HTML is served as plain text: fetchable for the sandboxed player, never rendered here.
    res.setHeader('Content-Type', type === 'text/html' ? 'text/plain; charset=utf-8' : type)
    res.setHeader('Content-Length', buf.length)
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox")
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
    res.setHeader('Cache-Control', record.private ? 'private, no-store' : 'public, max-age=31536000, immutable')
    res.status(200).send(buf)
  } catch (e) {
    console.error('file serve error:', e)
    res.status(500).end('error')
  }
}
