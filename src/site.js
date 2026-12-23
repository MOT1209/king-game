/**
 * ثوابت المنصة المشتركة — تُستخدم من الواجهة وصفحة الإعدادات.
 *
 * كتالوج الألعاب (المعرّفات، الأسماء، المسارات، الترتيب) لم يعد هنا: مصدره
 * الواحد api/_lib/catalog.js، ويعرضه الخادم عبر /api/games. ما يبقى في هذا
 * الملف هو ما يخصّ الواجهة: صور الأغلفة وتدرّجات البطاقات.
 */
import { GAME_CATALOG, gameById, gameTitleIn, isSiteGame, SITE_GAME_IDS } from '../api/_lib/catalog.js'

export { GAME_CATALOG, gameById, gameTitleIn, isSiteGame, SITE_GAME_IDS }

/** إيموجي اللعبة من الكتالوج، وإلا بطاقة عامة. */
export const gameEmoji = (id) => (gameById(id) || {}).emoji || '🎮'

/** King Game brand assets — local first, no third-party host dependency. */
export const LOGO_IMG = '/logo.svg'

/** خلفية البطاقة الرئيسية: لقطات حقيقية من الألعاب */
export const HERO_IMG = `${import.meta.env.BASE_URL || '/'}games/hero.webp`

/** رابط مشاركة لعبة: صفحة لها عنوان وصورة معاينة خاصة (يخدمها worker/seo.js) */
export const SHARE_ORIGIN = 'https://kinggame.dpdns.org'
export function shareLink(key) {
  return isSiteGame(key) && !String(key).includes('daily') ? `${SHARE_ORIGIN}/game/${key}` : SHARE_ORIGIN + '/'
}

export const MINER_IMG = '/icon-512.png'

/** صور حقيقية من داخل كل لعبة (public/games) — تظهر أعلى بطاقة المكتبة */
const COVER_FILE = { kingcraft: 'kingcraft.jpg', snake: 'snake.svg', flag: 'flag.svg', paper2: 'paper2.png', blockblast: 'blockblast.png', hotel: 'hotel.png' }
export const gameCover = (key) =>
  `${import.meta.env.BASE_URL || '/'}games/${COVER_FILE[key] || `${key}.webp`}`

/**
 * زخرفة بطاقة المكتبة: تدرّج وإطار عند المرور. تخصّ الواجهة وحدها، وبطاقةٌ
 * لعبةٍ لا يعرفها هذا الجدول تأخذ الزخرفة الافتراضية.
 */
const GAME_ART = {
  moto: { accent: 'from-amber-400/25 via-cyan-500/10 to-transparent', ring: 'group-hover:border-amber-400/60' },
  minecraft: { accent: 'from-cyan-500/25 via-teal-500/10 to-transparent', ring: 'group-hover:border-cyan-400/60' },
  kingcraft: { accent: 'from-emerald-500/25 via-lime-400/10 to-transparent', ring: 'group-hover:border-lime-400/60' },
  farm: { accent: 'from-emerald-500/25 via-amber-400/10 to-transparent', ring: 'group-hover:border-emerald-400/60' },
  arena: { accent: 'from-rose-500/22 via-amber-400/12 to-transparent', ring: 'group-hover:border-rose-400/60' },
  star: { accent: 'from-sky-500/25 via-cyan-400/12 to-transparent', ring: 'group-hover:border-sky-400/60' },
  restaurant: { accent: 'from-orange-500/25 via-amber-400/12 to-transparent', ring: 'group-hover:border-orange-400/60' },
  snake: { accent: 'from-emerald-500/25 via-lime-400/12 to-transparent', ring: 'group-hover:border-emerald-400/60' },
  flag: { accent: 'from-rose-500/25 via-amber-400/12 to-transparent', ring: 'group-hover:border-rose-400/60' },
  paper2: { accent: 'from-cyan-500/25 via-amber-400/12 to-transparent', ring: 'group-hover:border-cyan-400/60' },
  blockblast: { accent: 'from-violet-500/25 via-fuchsia-400/12 to-transparent', ring: 'group-hover:border-violet-400/60' },
  penalty: { accent: 'from-green-500/25 via-amber-400/12 to-transparent', ring: 'group-hover:border-green-400/60' },
  referee: { accent: 'from-violet-500/25 via-amber-400/12 to-transparent', ring: 'group-hover:border-violet-400/60' },
  hotel: { accent: 'from-amber-500/25 via-rose-400/12 to-transparent', ring: 'group-hover:border-amber-400/60' },
}
const DEFAULT_ART = { accent: 'from-amber-400/22 via-cyan-500/10 to-transparent', ring: 'group-hover:border-amber-400/60' }
export const gameArt = (key) => GAME_ART[key] || DEFAULT_ART

export const SITE_ID = 'site'

export const SITE_DEFAULTS = {
  siteName: 'كينغ للألعاب',
  siteNameEn: 'King Game',
  tagline: 'منصة ألعاب بطابع ملكي: مكتبة متنامية من الألعاب القابلة للعب مباشرة في المتصفح، أغلبها بعالم ثلاثي الأبعاد.',
  status: 'online',
  company: 'Alking.ai',
  developer: 'راشد',
}

/** مظهر حالة المنصة فقط؛ التسمية من القاموس: status.online / status.maintenance / status.soon */
export const STATUS_META = {
  online: { dot: 'bg-emerald-400', text: 'text-emerald-300' },
  maintenance: { dot: 'bg-amber-400', text: 'text-amber-300' },
  soon: { dot: 'bg-cyan-400', text: 'text-cyan-300' },
}

/**
 * نص اللعبة: الاسم من الكتالوج (الخادم)، والوصف من قاموس اللغات.
 * وصفٌ ناقص يعود إلى اسم اللعبة بدل مفتاح خام.
 */
export function gameText(t, game, part = 'title') {
  if (!game) return ''
  if (part === 'title' && game.title) return game.title
  const key = `game.${game.key}.${part}`
  const v = t(key)
  return v === key ? game.title || game.key : v
}

export function mergeSite(row) {
  const merged = { ...SITE_DEFAULTS }
  if (!row) return merged
  for (const k of Object.keys(SITE_DEFAULTS)) {
    if (typeof row[k] === 'string' && row[k].trim()) merged[k] = row[k]
  }
  return merged
}
