// Cloudflare Worker for kinggame.dpdns.org.
// The game's API (scores, leaderboard, profiles…) runs as Vercel functions.
// /api/* is forwarded there so the custom domain works like the Vercel site;
// everything else is the static Vite build.

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request)

    const origin = String(env.API_ORIGIN || '').replace(/\/$/, '')
    if (!origin) return new Response('API origin not configured', { status: 502 })

    const target = origin + url.pathname + url.search
    const headers = new Headers(request.headers)
    headers.delete('host')
    // Same-origin for the browser, so the Vercel CORS allow-list is not involved.
    headers.delete('origin')
    // Let the API rate-limit per player, not per Cloudflare egress IP.
    const ip = request.headers.get('cf-connecting-ip')
    if (ip && env.PROXY_KEY) {
      headers.set('x-kg-client-ip', ip)
      headers.set('x-kg-proxy-key', env.PROXY_KEY)
    }

    const hasBody = request.method !== 'GET' && request.method !== 'HEAD'
    const res = await fetch(target, {
      method: request.method,
      headers,
      body: hasBody ? request.body : undefined,
      redirect: 'manual',
    })
    return new Response(res.body, res)
  },
}
