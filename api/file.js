const { kvGet } = require('./_lib/kv.js')

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') { res.status(204).end(); return }
  if (req.method !== 'GET') { res.status(405).end(); return }

  const id = (req.query && req.query.id) || ''
  if (!id) { res.status(400).end('missing id'); return }

  try {
    const record = await kvGet(`kg:file:${id}`)
    if (!record || !record.data) { res.status(404).end('not found'); return }
    const buf = Buffer.from(record.data, 'base64')
    res.setHeader('Content-Type', record.contentType || 'application/octet-stream')
    res.setHeader('Content-Length', buf.length)
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    res.status(200).send(buf)
  } catch (e) {
    console.error('file serve error:', e)
    res.status(500).end(e.message)
  }
}
module.exports.default = module.exports
