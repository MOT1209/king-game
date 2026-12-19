import { useEffect, useMemo, useState } from 'react'
import { GAME_CATALOG, gameArt, gameById } from '../site'
import { useI18n } from '../i18n'

/**
 * مكتبة الألعاب من الخادم: /api/games يعطي معرّفات الألعاب وترتيبها وأسماءها
 * ومساراتها وحالتها. إن تعذّر الوصول فالاحتياطي هو الكتالوج المشترك نفسه
 * (api/_lib/catalog.js) — لا مصفوفة ثانية في الواجهة. النتيجة تُخزَّن 30 ثانية.
 */
const TTL = 30_000
const BASE = import.meta.env.VITE_API_BASE || ''

let memo = { at: 0, games: null, hiddenCommunity: [] }
let inflight = null

const titleMap = (title) =>
  title && typeof title === 'object' ? title : { en: String(title || '') }

function load() {
  if (inflight) return inflight
  inflight = fetch(`${BASE}/api/games`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const list = Array.isArray(data?.games) ? data.games : null
      // قراءة فاشلة لا تُحسب ناجحة: يبقى ما لدينا ويُعاد السؤال في الزيارة التالية
      if (!list) return memo.games
      const games = list
        .filter((g) => g && g.id)
        .map((g) => ({ id: String(g.id), status: String(g.status || 'published'), title: titleMap(g.title) }))
      const hiddenCommunity = Array.isArray(data?.hiddenCommunity) ? data.hiddenCommunity.map(String) : []
      memo = { at: Date.now(), games, hiddenCommunity }
      return games
    })
    .catch(() => memo.games)
    .finally(() => {
      inflight = null
    })
  return inflight
}

/** إبطال الكاش بعد تغيير الحالة من لوحة الإدارة، فتصبح النتيجة فورية. */
export function refreshHiddenGames() {
  memo = { ...memo, at: 0 }
  return load()
}

function useCatalog() {
  const [games, setGames] = useState(() => memo.games)
  useEffect(() => {
    let alive = true
    if (memo.games && Date.now() - memo.at < TTL) {
      setGames(memo.games)
      return () => {
        alive = false
      }
    }
    load().then((g) => {
      if (alive) setGames(g)
    })
    return () => {
      alive = false
    }
  }, [])
  return games
}

/** مفاتيح الألعاب المخفية أو المؤرشفة (Set) — فارغة عند تعذّر القراءة. */
export function useHiddenGames() {
  const games = useCatalog()
  return useMemo(() => {
    const hidden = new Set()
    for (const g of games || []) if (g.status && g.status !== 'published') hidden.add(g.id)
    // مجتمع: 'g:<id>' مخفية من لوحة الإدارة
    for (const id of memo.hiddenCommunity || []) hidden.add(id)
    return hidden
  }, [games])
}

/**
 * بطاقات المكتبة: الترتيب والحالة من الخادم، والاسم بلغة الواجهة، والزخرفة
 * من site.js. لعبة في الجدول بلا بطاقة معروفة تظهر وتُفتح عبر مشغّل /g.
 */
export function useGameLibrary() {
  const { lang } = useI18n()
  const games = useCatalog()
  return useMemo(() => {
    const rows =
      Array.isArray(games) && games.length
        ? games
        : GAME_CATALOG.map((g) => ({ id: g.id, status: 'published', title: g.title }))
    const out = []
    const seen = new Set()
    for (const row of rows) {
      if (!row || !row.id || seen.has(row.id)) continue
      if (row.status && row.status !== 'published') continue
      seen.add(row.id)
      const base = gameById(row.id)
      const titles = row.title || (base && base.title) || {}
      out.push({
        key: row.id,
        to: (base && base.to) || '/g/' + row.id,
        tags: (base && base.tags) || ['3d'],
        emoji: (base && base.emoji) || '🎮',
        title: titles[lang] || titles.en || row.id,
        ...gameArt(row.id),
      })
    }
    return out
  }, [games, lang])
}
