export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  res.status(200).json({
    ok: true,
    app: 'king-game',
    owner: 'Rashid / Alking.ai',
    time: new Date().toISOString(),
    supabase: Boolean(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL),
    // false => behind the Cloudflare Worker all players share one IP for rate limits
    proxyKey: Boolean(process.env.PROXY_KEY),
  })
}
