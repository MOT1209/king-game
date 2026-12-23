/**
 * كتالوج الألعاب — مصدر واحد للأسماء والمسارات والوسوم والترتيب.
 *
 * يعيش في api/ ليقرأه الخادم: التحقق من معرّفات النتائج، إنشاء صفوف public.games،
 * ولوحة الإدارة و/api/games. والواجهة تستورده كذلك لتعرف مسار اللعبة وإيموجيها،
 * ولتبني المكتبة إن تعذّر الوصول إلى /api/games — فليست هناك نسخة ثانية تُزامَن.
 *
 * الأسماء هنا بثلاث لغات؛ وصف كل لعبة (sub / tag / hint) يبقى في قاموس الواجهة.
 */
export const GAME_CATALOG = [
  {
    id: 'moto',
    to: '/play/moto',
    tags: ['3d', 'race'],
    emoji: '🏍️',
    title: { ar: 'سباق الدراجات 3D', en: 'Bike Racing 3D', de: 'Bike Racing 3D' },
  },
  {
    id: 'minecraft',
    to: '/play/minecraft',
    tags: ['3d', 'build'],
    emoji: '⛏️',
    title: { ar: 'عالم المكعبات 3D', en: 'Mini Minecraft 3D', de: 'Mini Minecraft 3D' },
  },
  {
    id: 'kingcraft',
    to: '/play/kingcraft',
    tags: ['3d', 'build'],
    emoji: '🟩',
    // صفّها في public.games يُنشأ عند أول لعب (أُضيفت بعد بذور القاعدة)
    ensure: true,
    title: { ar: 'كينغ كرافت', en: 'King Craft', de: 'King Craft' },
  },
  {
    id: 'farm',
    to: '/play/farm',
    tags: ['3d', 'farm'],
    emoji: '🌾',
    title: { ar: 'مزرعة الملك 3D', en: '3D Farming Simulator', de: '3D Farming Simulator' },
  },
  {
    id: 'arena',
    to: '/play/arena',
    tags: ['3d', 'fight'],
    emoji: '⚔️',
    title: { ar: 'ساحة الملك 3D', en: 'Royal Arena 3D', de: 'Königliche Arena 3D' },
  },
  {
    id: 'star',
    to: '/play/star',
    tags: ['3d', 'space'],
    emoji: '🚀',
    title: { ar: 'رحلة النجوم 3D', en: 'Star Voyage 3D', de: 'Sternenreise 3D' },
  },
  {
    id: 'restaurant',
    to: '/play/restaurant',
    tags: ['3d', 'sim'],
    emoji: '🍽️',
    // صفّها في public.games يُنشأ عند أول لعب (أُضيفت بعد بذور القاعدة)
    ensure: true,
    title: { ar: 'مطعم الشيف الملكي 3D', en: 'Royal Chef Restaurant 3D', de: 'Königsküche 3D' },
  },
  {
    id: 'snake',
    to: '/play/snake',
    tags: ['2d', 'arcade'],
    emoji: '🐍',
    // صفّها في public.games يُنشأ عند أول لعب
    ensure: true,
    title: { ar: 'ثعبان الساحة', en: 'Snake.io Arena', de: 'Snake.io Arena' },
  },
  {
    id: 'flag',
    to: '/play/flag',
    tags: ['2d', 'quiz'],
    emoji: '🚩',
    // صفّها في public.games يُنشأ عند أول لعب
    ensure: true,
    title: { ar: 'تخمين الأعلام', en: 'Guess the Flag', de: 'Flaggen raten' },
  },
  {
    id: 'paper2',
    to: '/play/paper2',
    tags: ['2d', 'fight'],
    emoji: '🏰',
    // صفّها في public.games يُنشأ عند أول لعب
    ensure: true,
    title: { ar: 'كينغ تيريتوري', en: 'King Territory', de: 'King Territory' },
  },
  {
    id: 'blockblast',
    to: '/play/blockblast',
    tags: ['2d', 'puzzle'],
    emoji: '🧩',
    // صفّها في public.games يُنشأ عند أول لعب
    ensure: true,
    title: { ar: 'بلوك بلاست', en: 'Block Blast', de: 'Block Blast' },
  },
  {
    id: 'hotel',
    to: '/play/hotel',
    tags: ['3d', 'sim'],
    emoji: '🏨',
    // صفّها في public.games يُنشأ عند أول لعب
    ensure: true,
    title: { ar: 'فندق الملك', en: 'The King Hotel', de: 'The King Hotel' },
  },
  {
    id: 'penalty',
    to: '/play/penalty',
    tags: ['3d', 'sport'],
    emoji: '⚽',
    // صفّها في public.games يُنشأ عند أول لعب
    ensure: true,
    title: { ar: 'ركلات الجزاء الملكية 3D', en: 'Royal Penalty 3D', de: 'Königliches Elfmeterschießen 3D' },
  },
  {
    id: 'referee',
    to: '/play/referee',
    tags: ['3d', 'sport'],
    emoji: '🟨',
    // صفّها في public.games يُنشأ عند أول لعب
    ensure: true,
    title: { ar: 'الحكم الملك', en: 'The King Referee', de: 'The King Referee' },
  },
]

/** ألعاب قابلة للعب ليست بطاقات في المكتبة (طور داخل لعبة أخرى). */
export const EXTRA_GAMES = [
  {
    id: 'moto-daily',
    to: '/play/moto',
    tags: ['3d', 'race'],
    emoji: '🏍️',
    ensure: true,
    title: {
      ar: 'سباق الدراجات — مسار اليوم',
      en: 'Bike Racing — daily track',
      de: 'Motorradrennen — Tagesstrecke',
    },
  },
  {
    id: 'arena-daily',
    to: '/play/arena',
    tags: ['3d', 'fight'],
    emoji: '⚔️',
    ensure: true,
    title: {
      ar: 'ساحة الملك — تحدّي اليوم',
      en: 'Royal Arena — daily challenge',
      de: 'Königliche Arena — Tagesherausforderung',
    },
  },
]

export const ALL_GAMES = [...GAME_CATALOG, ...EXTRA_GAMES]

/** معرّفات بطاقات المكتبة بترتيبها. */
export const SITE_GAME_IDS = GAME_CATALOG.map((g) => g.id)

export const gameById = (id) => ALL_GAMES.find((g) => g.id === id) || null

/** هل هذا معرّف لعبة معروفة (مدمجة أو طور داخل لعبة)؟ */
export const isSiteGame = (id) => Boolean(gameById(id))

/** اسم اللعبة باللغة المطلوبة، مع الإنجليزية كاحتياطي. */
export function gameTitleIn(id, lang) {
  const g = gameById(id)
  if (!g) return ''
  return g.title[lang] || g.title.en || ''
}
