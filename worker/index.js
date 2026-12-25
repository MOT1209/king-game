// Cloudflare Worker for kinggame.dpdns.org.
// The game's API (scores, leaderboard, profiles…) runs as Vercel functions.
// /api/* is forwarded there so the custom domain works like the Vercel site;
// everything else is the static Vite build.

import { gameMeta, gamePage, sitemap, ROBOTS } from './seo.js'
import { servedPage, servedPaths } from './pages.js'

// Public addresses of the MCP server → the API function behind them.
const MCP_ROUTES = {
  '/mcp': 'rpc',
  '/mcp/upload': 'upload',
  '/.well-known/oauth-protected-resource': 'metadata',
  '/.well-known/oauth-protected-resource/mcp': 'metadata',
}
// Pages of the app (which routes by #) that need a plain address.
const APP_PATHS = new Set(['/connect', '/oauth/consent'])

const HTML = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' }

let warnedNoKey = false
// Keep in step with run_worker_first in wrangler.toml.
const GODOT_WASM = new Set(['/games/hotel/index.wasm', '/games/referee/index.wasm'])

// Godot's web engine (The King Hotel, The King Referee) is a 39.5 MB wasm file: over the 25 MiB
// Workers static asset limit. The asset on disk is brotli-compressed
// (index.wasm.br, ~9 MB); browsers get it decompressed through Content-Encoding.
async function godotWasm(request, url, env) {
  const accept = request.headers.get('accept-encoding') || ''
  if (!accept.includes('br')) {
    return new Response('index.wasm is only served brotli-compressed: send "Accept-Encoding: br".', {
      status: 406,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    })
  }
  const assetUrl = new URL(url)
  assetUrl.pathname = url.pathname + '.br'
  const reqHeaders = { 'accept-encoding': 'identity' }
  // Forward the validator so the asset layer can answer 304 when nothing changed.
  const inm = request.headers.get('if-none-match')
  if (inm) reqHeaders['if-none-match'] = inm
  const res = await env.ASSETS.fetch(
    new Request(assetUrl.toString(), { method: request.method, headers: reqHeaders }),
  )
  if (!res.ok && res.status !== 304) return res
  const headers = new Headers(res.headers) // keeps the asset's ETag
  headers.set('content-encoding', 'br')
  headers.set('content-type', 'application/wasm')
  headers.delete('content-length')
  // Fixed file name: browsers must revalidate, or a re-export with another Godot
  // version would pair a stale engine with the new index.js/index.pck.
  headers.set('cache-control', 'public, max-age=0, must-revalidate')
  return new Response(res.body, { status: res.status, headers, encodeBody: 'manual' })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (
      GODOT_WASM.has(url.pathname) &&
      (request.method === 'GET' || request.method === 'HEAD')
    ) {
      return godotWasm(request, url, env)
    }
    if (url.pathname === '/sitemap.xml') {
      return new Response(sitemap(servedPaths()), { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } })
    }
    if (url.pathname === '/robots.txt') {
      return new Response(ROBOTS, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } })
    }
    const page = servedPage(url.pathname)
    if (page) return new Response(page, { headers: HTML })
    // /de/… and /en/… only hold served pages: anything else there goes home.
    if (/^\/(de|en)(\/|$)/.test(url.pathname)) return Response.redirect(url.origin + '/', 302)
    const gameMatch = /^\/game\/([a-z0-9-]{1,40})\/?$/.exec(url.pathname)
    if (gameMatch && (request.method === 'GET' || request.method === 'HEAD')) {
      const meta = gameMeta(gameMatch[1])
      if (meta) {
        const indexUrl = new URL(url)
        indexUrl.pathname = '/'
        indexUrl.search = ''
        const res = await env.ASSETS.fetch(new Request(indexUrl.toString(), { headers: { accept: 'text/html' } }))
        if (res.ok) {
          const headers = new Headers(res.headers)
          headers.set('content-type', 'text/html; charset=utf-8')
          headers.set('cache-control', 'public, max-age=300')
          headers.delete('content-length')
          headers.delete('etag')
          return new Response(gamePage(await res.text(), meta), { status: 200, headers })
        }
      }
    }
    if (APP_PATHS.has(url.pathname)) return Response.redirect(`${url.origin}/#${url.pathname}${url.search}`, 302)
    const mcp = Object.hasOwn(MCP_ROUTES, url.pathname) ? MCP_ROUTES[url.pathname] : null
    // A sign-in discovery file we do not have must be a 404, not the site's index.html.
    if (!mcp && /^\/\.well-known\/(oauth-|openid-)/.test(url.pathname)) return new Response('Not found', { status: 404 })
    if (!mcp && !url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request)

    const origin = String(env.API_ORIGIN || '').replace(/\/$/, '')
    if (!origin) return new Response('API origin not configured', { status: 502 })

    if (mcp) {
      url.pathname = '/api/games'
      url.searchParams.set('mcp', mcp)
    }
    const target = origin + url.pathname + url.search
    const headers = new Headers(request.headers)
    headers.delete('host')
    // Never trust proxy headers coming from the browser: only the Worker sets them.
    headers.delete('x-kg-client-ip')
    headers.delete('x-kg-proxy-key')
    // Same-origin for the browser, so the Vercel CORS allow-list is not involved.
    headers.delete('origin')
    // Let the API rate-limit per player, not per Cloudflare egress IP.
    const ip = request.headers.get('cf-connecting-ip')
    if (ip && env.PROXY_KEY) {
      headers.set('x-kg-client-ip', ip)
      headers.set('x-kg-proxy-key', env.PROXY_KEY)
    } else if (!env.PROXY_KEY && !warnedNoKey) {
      // Without it every player shares the Worker's egress IP and one rate limit.
      warnedNoKey = true
      console.warn('PROXY_KEY is not set: the API cannot rate-limit per player IP')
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
