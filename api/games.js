// Public: the game library itself — which games exist, their order, names,
// routes and status. The site builds its library from this list instead of a
// hardcoded frontend array, so adding or hiding a game is a server-side change.
// No personal data, no auth.
import { serviceHeaders } from './_lib/auth.js'
import { handleMcp } from './_lib/mcp.js'
import { GAME_CATALOG, gameById } from './_lib/catalog.js'

// Anything else that appears in public.games comes from the dashboard or a
// community game ('g:<id>', which has its own section fed by the shared
// library collection) — community rows are not library cards.
const card = (id, status, row) => {
  const base = gameById(id)
  return {
    id,
    title: base ? base.title : { en: String((row && row.title) || id) },
    to: base ? base.to : '/g/' + id,
    tags: base ? base.tags : ['3d'],
    emoji: base ? base.emoji : '🎮',
    status,
  }
}

// No backend configured: the catalog itself, all published.
const fallback = () => GAME_CATALOG.map((g) => card(g.id, 'published'))

export default async function handler(req, res) {
  // The MCP server shares this function: Vercel's free plan allows 12, all in use.
  if (req.query?.mcp) return handleMcp(req, res, String(req.query.mcp))
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })

  const { url, headers } = serviceHeaders()
  if (!url || !headers.apikey) return res.status(200).json({ games: fallback() })

  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/games?select=id,title,status`, { headers })
    if (!r.ok) return res.status(200).json({ games: fallback() })
    const body = await r.json()
    const rows = (Array.isArray(body) ? body : []).filter((g) => g && g.id)
    const byId = new Map(rows.map((g) => [String(g.id), g]))
    const statusOf = (id) => {
      const row = byId.get(id)
      return String((row && row.status) || 'published')
    }
    // Catalog order first, then any other game the dashboard added to the table.
    const games = GAME_CATALOG.map((g) => card(g.id, statusOf(g.id)))
    for (const row of rows) {
      const id = String(row.id)
      if (gameById(id) || id.startsWith('g:')) continue
      games.push(card(id, String(row.status || 'published'), row))
    }
    // Community games the owner hid: the home page drops them from "developer games".
    const hiddenCommunity = rows
      .filter((g) => String(g.id).startsWith('g:') && String(g.status || 'published') !== 'published')
      .map((g) => String(g.id))
    res.setHeader('Cache-Control', 'public, max-age=30, s-maxage=30')
    return res.status(200).json({ games, hiddenCommunity })
  } catch {
    return res.status(200).json({ games: fallback() })
  }
}
