// Catch-all for unimplemented Whacka endpoints (gate/status, session, badge, etc.)
// Returns 200 with a benign empty answer so the SDK's callers (which all
// fail-open or ignore the result) never see a 404 or a network error.
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Whacka-RT, X-Whacka-Live, X-Whacka-UID, X-Whacka-Gate, X-Whacka-Preview, X-Whacka-Device')
  if (req.method === 'OPTIONS') { res.status(204).end(); return }
  const slug = (req.query && req.query.slug) || []
  const path = Array.isArray(slug) ? slug.join('/') : slug
  // files → empty listing
  if (path === 'files') { res.status(200).json({ files: [], totalBytes: 0, count: 0 }); return }
  // gate/status → not gated
  if (path === 'gate/status') { res.status(200).json({ gated: false, unlocked: true }); return }
  if (path === 'gate/unlock') { res.status(200).json({ ok: true, notGated: true }); return }
  // badge → hide Whacka branding
  if (path === 'badge') { res.status(200).json({ hideBadge: true, brand: null }); return }
  // session / guest-token / etc. → null (SDK ignores)
  res.status(200).json(null)
}
