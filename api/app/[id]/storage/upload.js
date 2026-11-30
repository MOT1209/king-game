const { kvGet, kvSet } = require('../../_lib/kv.js')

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

function genId() { return 'f_' + Math.random().toString(36).slice(2) + Date.now().toString(36) }

async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') { res.status(204).end(); return }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return }

  try {
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    const buffer = Buffer.concat(chunks)
    const { file, fields } = parseMultipart(buffer, req.headers['content-type'])

    if (!file) { res.status(400).json({ error: 'No file provided' }); return }

    const id = genId()
    const base64 = file.data.toString('base64')
    const record = {
      id,
      filename: file.filename,
      contentType: file.contentType,
      sizeBytes: file.data.length,
      data: base64,
      private: fields.private === 'true',
      createdAt: new Date().toISOString(),
    }
    await kvSet(`kg:file:${id}`, record)

    const url = `/api/file?id=${id}`
    res.status(200).json({ url, id, filename: file.filename, contentType: file.contentType, sizeBytes: file.data.length })
  } catch (e) {
    console.error('upload error:', e)
    res.status(500).json({ error: e.message })
  }
}

module.exports = handler
module.exports.default = handler
