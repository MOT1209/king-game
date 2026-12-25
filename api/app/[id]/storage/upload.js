import { storeSet as kvSet } from '../../../_lib/store.js'
import { getAuthUser, isSuspended } from '../../../_lib/auth.js'
import { bookUpload } from '../../../_lib/fileQuota.js'
import { cors, clientIp, rateLimited } from '../../../_lib/guard.js'

const MAX_BYTES = 4 * 1024 * 1024 // Vercel's request body limit is ~4.5MB
// Only inert media types. No HTML/SVG/JS: those would run on our origin.
// HTML game files are accepted but only ever served back as text/plain (see api/file.js),
// so they can be fetched and run inside a sandboxed iframe but never rendered on our origin.
const looksLikeHtml = (b) => {
  const head = b.slice(0, 2048).toString('utf8').toLowerCase()
  return !head.includes('\u0000') && /<!doctype html|<html|<head|<body|<script/.test(head)
}
const MAGIC = {
  'text/html': looksLikeHtml,
  'image/png': (b) => b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  'image/jpeg': (b) => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  'image/gif': (b) => b.length > 6 && b.slice(0, 3).toString() === 'GIF',
  'image/webp': (b) => b.length > 12 && b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP',
  'audio/mpeg': (b) => b.length > 3 && (b.slice(0, 3).toString() === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)),
  'audio/ogg': (b) => b.length > 4 && b.slice(0, 4).toString() === 'OggS',
  'audio/wav': (b) => b.length > 12 && b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WAVE',
}

function parseMultipart(buffer, contentType) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType || '')
  const boundary = m ? (m[1] || m[2]).trim() : null
  if (!boundary) return { file: null, fields: {} }
  const sep = Buffer.from('--' + boundary)
  const idxs = []
  let pos = 0
  while (true) {
    const i = buffer.indexOf(sep, pos)
    if (i === -1) break
    idxs.push(i)
    pos = i + sep.length
  }
  const parts = []
  for (let i = 0; i < idxs.length - 1; i++) {
    let part = buffer.slice(idxs[i] + sep.length, idxs[i + 1])
    if (part[0] === 0x0d && part[1] === 0x0a) part = part.slice(2)
    if (part.length >= 2 && part[part.length - 2] === 0x0d && part[part.length - 1] === 0x0a) part = part.slice(0, -2)
    const headerEnd = part.indexOf(Buffer.from('\r\n\r\n'))
    if (headerEnd === -1) continue
    const headers = part.slice(0, headerEnd).toString('utf8')
    const body = part.slice(headerEnd + 4)
    const nameMatch = /name="([^"]*)"/i.exec(headers)
    const filenameMatch = /filename="([^"]*)"/i.exec(headers)
    const ctMatch = /Content-Type:\s*([^\r\n]+)/i.exec(headers)
    parts.push({ name: nameMatch ? nameMatch[1] : '', filename: filenameMatch ? filenameMatch[1] : '', contentType: ctMatch ? ctMatch[1].trim() : 'application/octet-stream', body })
  }
  const fields = {}
  let file = null
  for (const p of parts) {
    if (p.filename) file = { filename: p.filename || 'file.bin', contentType: p.contentType, data: p.body }
    else if (p.name) fields[p.name] = p.body.toString('utf8')
  }
  return { file, fields }
}

function genId() { return 'f_' + globalThis.crypto.randomUUID().replace(/-/g, '') }

async function handler(req, res) {
  if (cors(req, res, { methods: 'POST, OPTIONS' })) return
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return }

  const user = await getAuthUser(req)
  if (!user) { res.status(401).json({ error: 'Sign in required' }); return }
  if (rateLimited(`upload:${user.id}`, 20, 60_000) || rateLimited(`upload-ip:${clientIp(req)}`, 40, 60_000)) {
    res.status(429).json({ error: 'Too many uploads' }); return
  }
  const declared = Number(req.headers['content-length'] || 0)
  if (declared > MAX_BYTES + 4096) { res.status(413).json({ error: 'File too large' }); return }

  try {
    if (await isSuspended(user.id)) { res.status(403).json({ error: 'This account is suspended' }); return }
    const chunks = []
    let total = 0
    for await (const chunk of req) {
      total += chunk.length
      if (total > MAX_BYTES + 4096) { res.status(413).json({ error: 'File too large' }); return }
      chunks.push(chunk)
    }
    const buffer = Buffer.concat(chunks)
    const { file, fields } = parseMultipart(buffer, req.headers['content-type'])

    if (!file) { res.status(400).json({ error: 'No file provided' }); return }
    if (file.data.length > MAX_BYTES) { res.status(413).json({ error: 'File too large' }); return }
    // Trust the bytes, not the declared type.
    const type = Object.keys(MAGIC).find((t) => MAGIC[t](file.data))
    if (!type) { res.status(415).json({ error: 'Unsupported file type' }); return }
    if (!(await bookUpload(user, file.data.length))) { res.status(413).json({ error: 'Upload limit reached' }); return }
    file.contentType = type
    file.filename = String(file.filename || 'file').replace(/[^\w.\- ]/g, '_').slice(0, 100)

    const id = genId()
    const base64 = file.data.toString('base64')
    const record = {
      id,
      filename: file.filename,
      contentType: file.contentType,
      sizeBytes: file.data.length,
      data: base64,
      private: fields.private === 'true',
      ownerId: user.id,
      createdAt: new Date().toISOString(),
    }
    await kvSet(`kg:file:${id}`, record)

    const url = `/api/file?id=${id}`
    res.status(200).json({ url, id, filename: file.filename, contentType: file.contentType, sizeBytes: file.data.length })
  } catch (e) {
    console.error('upload error:', e)
    res.status(500).json({ error: 'Upload failed' })
  }
}

export default handler
