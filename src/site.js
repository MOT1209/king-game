/**
 * ثوابت المنصة المشتركة — تُستخدم من الواجهة وصفحة الإعدادات.
 * نصوص الألعاب تأتي من قاموس اللغات بالمفاتيح game.<key>.title / .sub / .tag / .hint
 */

/** أيقونة المنصة الرسمية (King Game) */
export const LOGO_IMG =
  'https://api.whacka.app/storage/v1/object/public/app-images/platform/chat/image/ffe0e641-fedb-410d-9c86-fd9876c2ce5c/00371174-7302-47fd-be11-0aba357aec0d.jpeg'

export const HERO_IMG =
  'https://api.whacka.app/storage/v1/object/public/app-images/projects/d6fed8c9-a57a-4d79-ac78-2e264b385a9d/gen-e16345c3-1795848461575.webp'

export const MINER_IMG =
  'https://api.whacka.app/storage/v1/object/public/app-images/d6fed8c9-a57a-4d79-ac78-2e264b385a9d/images/miner_hero.png?v=90839e5950'

export const SITE_ID = 'site'

export const SITE_DEFAULTS = {
  siteName: 'كينغ للألعاب',
  siteNameEn: 'King Game',
  tagline: 'منصة ألعاب بطابع ملكي: مكتبة بطاقات تفاعلية وخمس ألعاب قابلة للعب مباشرة، أربع منها بعالم ثلاثي الأبعاد.',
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

/** المكتبة: الترتيب والزخرفة هنا، والنصوص في القاموس بمفتاح اللعبة */
export const GAMES = [
  {
    key: 'moto',
    to: '/play/moto',
    tags: ['3d', 'race'],
    emoji: '🏍️',
    accent: 'from-amber-400/25 via-cyan-500/10 to-transparent',
    ring: 'group-hover:border-amber-400/60',
  },
  {
    key: 'minecraft',
    to: '/play/minecraft',
    tags: ['3d', 'build'],
    emoji: '⛏️',
    accent: 'from-cyan-500/25 via-teal-500/10 to-transparent',
    ring: 'group-hover:border-cyan-400/60',
  },
  {
    key: 'farm',
    to: '/play/farm',
    tags: ['3d', 'farm'],
    emoji: '🌾',
    accent: 'from-emerald-500/25 via-amber-400/10 to-transparent',
    ring: 'group-hover:border-emerald-400/60',
  },
  {
    key: 'arena',
    to: '/play/arena',
    tags: ['3d', 'fight'],
    emoji: '⚔️',
    accent: 'from-rose-500/22 via-amber-400/12 to-transparent',
    ring: 'group-hover:border-rose-400/60',
  },
  {
    key: 'star',
    to: '/play/star',
    tags: ['3d', 'space'],
    emoji: '🚀',
    accent: 'from-sky-500/25 via-cyan-400/12 to-transparent',
    ring: 'group-hover:border-sky-400/60',
  },
]

export function mergeSite(row) {
  const merged = { ...SITE_DEFAULTS }
  if (!row) return merged
  for (const k of Object.keys(SITE_DEFAULTS)) {
    if (typeof row[k] === 'string' && row[k].trim()) merged[k] = row[k]
  }
  return merged
}
