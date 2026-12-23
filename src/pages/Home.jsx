import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Play, Trophy, Sparkles, Layers, ArrowRight, Rocket, Gamepad2, Search, X, UserRound, LogIn, Shuffle, Clock } from 'lucide-react'
import { useLiveShared } from '../lib/useLive'
import { db } from '../lib/db'
import { HERO_IMG, STATUS_META, SITE_ID, mergeSite, gameCover, gameText } from '../site'
import { engineLabel } from '../kingSdk'
import { useI18n, siteText } from '../i18n'
import { usePlays } from '../hooks/useGamePlays'
import LangSwitch from '../components/LangSwitch'
import NotificationsBell from '../components/NotificationsBell'
import { useLeaderboard } from '../hooks/useLeaderboard'
import Logo from '../components/Logo'
import Avatar from '../components/Avatar'
import DailyChallenge from '../components/DailyChallenge'
import InstallApp from '../components/InstallApp'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAccount } from '../hooks/useAccount'
import { useHiddenGames, useGameLibrary, useLibraryReady } from '../hooks/useGameStatus'
import { sortByPlays, cardMetric, totalPlays as sumPlays } from '../lib/libraryMetrics'

const CATS = ['all', '3d', 'race', 'sport', 'build', 'farm', 'sim', 'fight', 'arcade', 'space', 'quiz', 'puzzle']
/** الوسوم التي لها اسم في القاموس — تُستخدم لشارة التصنيف على البطاقة */
const LABELED_TAGS = ['race', 'sport', 'build', 'farm', 'sim', 'fight', 'arcade', 'space', 'quiz', 'puzzle']

/** كلمات مفتاحية للتصنيف داخل ألعاب المجتمع (وسومها حرة) */
const CAT_WORDS = {
  '3d': ['3d', 'ثلاثي', 'three'],
  race: ['race', 'racing', 'speed', 'سباق', 'سرعة'],
  sport: ['sport', 'football', 'soccer', 'ball', 'penalty', 'رياضة', 'كرة'],
  build: ['build', 'mine', 'craft', 'block', 'بناء', 'مكعب'],
  farm: ['farm', 'crop', 'مزرعة', 'زراع'],
  sim: ['sim', 'tycoon', 'idle', 'manage', 'hotel', 'restaurant', 'إدارة', 'فندق', 'مطعم'],
  arcade: ['arcade', 'snake', 'io', 'أركيد', 'ثعبان'],
  fight: ['fight', 'battle', 'arena', 'brawl', 'قتال', 'ساحة'],
  space: ['space', 'star', 'galaxy', 'rocket', 'فضاء', 'نجوم'],
  quiz: ['quiz', 'trivia', 'flag', 'flags', 'أعلام', 'معلومات', 'اختبار'],
  puzzle: ['puzzle', 'match', 'blocks', 'block', 'blast', 'ألغاز', 'بلوك'],
}

const RECENT_KEY = 'king:recent'
function readRecent() {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

function communityMatches(game, cat) {
  if (cat === 'all') return true
  const words = CAT_WORDS[cat] || []
  const hay = `${game.tag || ''} ${game.name || ''} ${game.desc || ''}`.toLowerCase()
  return words.some((w) => hay.includes(w))
}

function CommunityCard({ game, best, sort, t }) {
  const [ok, setOk] = useState(true)
  return (
    <Link
      to={'/game/' + game.id}
      className="panel group relative flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-amber-400/40"
    >
      <div className="relative h-24 overflow-hidden bg-gradient-to-br from-cyan-500/30 via-teal-500/15 to-transparent">
        {game.cover && ok ? (
          <img
            src={game.cover}
            alt=""
            onError={() => setOk(false)}
            className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-4xl opacity-70">🎮</div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#07222B] to-transparent" />
        <span className="absolute start-3 top-3 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 text-[10px] text-white/70">
          {game.tag || t('home.community.tagFallback')}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="flex-1 font-display text-[15px] leading-snug text-white/95 sm:flex-none sm:text-lg">{game.name}</h3>
        <p className="mt-1 hidden flex-1 text-[12px] sm:line-clamp-2 leading-relaxed text-white/50">{game.desc}</p>
        <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5 text-[11px] text-white/40">
          <span className="flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5 text-amber-300/80" />
            {(() => {
              const m = cardMetric(sort, best, game.plays)
              if (m.kind === 'plays') return t('lib.plays', { n: m.value })
              if (m.kind === 'points') return t('home.points', { n: m.value })
              return engineLabel(game.engine)
            })()}
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-amber-400/15 px-2.5 py-1 text-[11px] font-bold text-amber-200 transition group-hover:bg-amber-400 group-hover:text-[#20160a]">
            {t('home.play')}
            <ArrowRight className="h-3 w-3 rtl:rotate-180" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function HomePage() {
  const { t, lang } = useI18n()
  const navigate = useNavigate()
  const { data } = useLiveShared('site')
  const { data: lib, loading: libLoading } = useLiveShared('library', { order: '-publishedAt' })
  const { rows: board } = useLeaderboard(null, 200)
  const playsMap = usePlays()
  const hidden = useHiddenGames()
  const libReady = useLibraryReady()
  // حتى تصل قائمة المخفي من الخادم لا نعرض ألعاب المطورين (وإلا ظهرت المخفية للحظة)
  const community = libReady ? (lib || []).filter((g) => g && g.id && !hidden.has('g:' + g.id)) : []
  const row = data ? data.find((r) => r.id === SITE_ID) : null
  const site = mergeSite(row)
  const text = siteText(t, site, lang)
  const status = STATUS_META[site.status] || STATUS_META.online
  // عنوان الصفحة الرئيسية عنوان واحد في كل اللغات، بلا تكرار لاسم المنصة
  usePageMeta({ title: t('meta.home'), description: text.tagline, image: HERO_IMG, full: true })

  const acct = useAccount()
  const [imgOk, setImgOk] = useState(true)
  const [best, setBest] = useState({})
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('new')
  const [recentKeys] = useState(readRecent)

  const handleSortChange = useCallback((newSort) => {
    setSort(newSort)
  }, [])

  const handleCatChange = useCallback((newCat) => {
    setCat(newCat)
  }, [])

  useEffect(() => {
    let alive = true
    db.select('scores')
      .then((rows) => {
        if (!alive) return
        const map = {}
        for (const r of rows || []) if (r && r.id) map[r.id] = Number(r.best) || 0
        setBest(map)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  /** أفضل نتيجة عالمية لكل لعبة — لترتيب «الأعلى نتيجة» */
  const globalBest = useMemo(() => {
    const map = {}
    for (const r of board || []) {
      if (!r || !r.game) continue
      const n = Number(r.score) || 0
      if (!map[r.game] || n > map[r.game]) map[r.game] = n
    }
    return map
  }, [board])

  const query = q.trim().toLowerCase()
  // الألعاب التي أخفاها المالك من لوحة الإدارة — لا تظهر في المكتبة
  // المكتبة من الخادم (ترتيب + حالة)، والزخرفة من site.js
  const library = useGameLibrary()
  // نص اللعبة من القاموس، وإلا عنوانها من الخادم: لعبة جديدة بلا ترجمة تُقرأ باسمها
  const gtext = useCallback((g, part) => gameText(t, g, part), [t])

  const builtins = useMemo(() => {
    const list = library.filter((g) => {
      if (hidden.has(g.key)) return false
      if (cat !== 'all' && !(g.tags || []).includes(cat)) return false
      if (!query) return true
      const hay = `${gtext(g, 'title')} ${gtext(g, 'sub')} ${gtext(g, 'tag')} ${gtext(g, 'hint')}`.toLowerCase()
      return hay.includes(query)
    })
    if (sort === 'plays') return sortByPlays(list, (g) => playsMap[g.key])
    if (sort === 'best') return [...list].sort((a, b) => (globalBest[b.key] || 0) - (globalBest[a.key] || 0))
    return list
  }, [library, cat, query, sort, playsMap, globalBest, gtext, hidden])

  const communityList = useMemo(() => {
    const list = community.filter((g) => {
      if (!communityMatches(g, cat)) return false
      if (!query) return true
      const hay = `${g.name || ''} ${g.desc || ''} ${g.tag || ''}`.toLowerCase()
      return hay.includes(query)
    })
    if (sort === 'plays') return sortByPlays(list, (g) => g.plays)
    if (sort === 'best')
      return [...list].sort((a, b) => (globalBest['g:' + b.id] || 0) - (globalBest['g:' + a.id] || 0))
    return list
  }, [community, cat, query, sort, globalBest])

  /** إجمالي مرات اللعب لكل الألعاب الظاهرة */
  const totalPlays = useMemo(
    () => sumPlays(library, playsMap, hidden, community),
    [library, hidden, playsMap, community],
  )

  /** عدد الألعاب في كل تصنيف — يظهر بجانب اسم التصنيف */
  const catCounts = useMemo(() => {
    const counts = { all: 0 }
    for (const c of CATS) counts[c] = 0
    for (const g of library) {
      if (hidden.has(g.key)) continue
      counts.all++
      for (const c of CATS) if (c !== 'all' && (g.tags || []).includes(c)) counts[c]++
    }
    for (const g of community) {
      counts.all++
      for (const c of CATS) if (c !== 'all' && communityMatches(g, c)) counts[c]++
    }
    return counts
  }, [library, community, hidden])

  /** آخر الألعاب التي فتحها اللاعب على هذا الجهاز */
  const recent = useMemo(() => {
    const out = []
    for (const k of recentKeys) {
      if (k.startsWith('g:')) {
        const g = community.find((x) => x.id === k.slice(2))
        if (g) out.push({ to: '/game/' + g.id, title: g.name, cover: g.cover, emoji: '🎮' })
      } else {
        if (hidden.has(k)) continue
        const g = library.find((x) => x.key === k)
        if (g) out.push({ to: g.to, title: gtext(g, 'title'), cover: gameCover(g.key), emoji: g.emoji })
      }
    }
    return out
  }, [recentKeys, library, community, hidden, gtext])

  const playRandom = () => {
    const pool = [...builtins.map((g) => g.to), ...communityList.map((g) => '/game/' + g.id)]
    if (!pool.length) return
    navigate(pool[Math.floor(Math.random() * pool.length)])
  }

  const visibleGames = library.filter((g) => !hidden.has(g.key)).length + community.length
  const filtering = Boolean(query) || cat !== 'all'
  const noResults = libReady && builtins.length === 0 && communityList.length === 0

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        {/* شريط علوي للهاتف */}
        <header className="flex items-center justify-between gap-2 pb-4 pt-[calc(env(safe-area-inset-top,0px)_+_0.9rem)] md:hidden">
          <div className="flex min-w-0 items-center gap-2.5">
            <Logo size="sm" />
            <div className="min-w-0 leading-tight">
              <div className="truncate font-display text-base gold-leaf">{text.name}</div>
              <div className="text-[9px] tracking-[0.22em] text-white/35">{t('brand.sub')}</div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Link
              to="/profile"
              aria-label={t('account.title')}
              className="grid h-9 w-9 place-items-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-[15px] transition hover:bg-amber-400/20"
            >
              {acct.user ? (
                <Avatar user={acct.user} role={acct.role} size="sm" ring={false} />
              ) : (
                <LogIn className="h-4 w-4 text-amber-200" />
              )}
            </Link>
            {!acct.user && (
              <Link
                to="/login"
                className="pad-btn inline-flex h-9 items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/15 px-2.5 text-[11.5px] font-bold text-amber-200 transition hover:bg-amber-400/25"
              >
                {t('account.signin')}
              </Link>
            )}
            <NotificationsBell />
            <LangSwitch />
          </div>
        </header>

        {/* البطاقة الرئيسية */}
        <section className="reveal cyan-glow relative mt-2 overflow-hidden rounded-[26px] border border-amber-400/25 md:mt-8">
          {imgOk && (
            <img
              src={HERO_IMG}
              alt=""
              onError={() => setImgOk(false)}
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07222B] via-[#07222B]/80 to-[#07222B]/25" />
          <div className="relative px-5 pb-6 pt-10 sm:px-8 md:px-10 md:pb-10 md:pt-16">
            <div className="floaty mb-4 inline-block">
              <Logo size="lg" glow className="ring-1 ring-amber-300/40" />
            </div>
            <p className="text-[11px] tracking-[0.35em] text-amber-300/70">{text.company} · ROYAL ARCADE</p>
            <h1 className="mt-2 font-display text-4xl leading-[1.15] gold-leaf sm:text-5xl md:text-6xl">
              {text.name}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">{text.tagline}</p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                onClick={() =>
                  document.getElementById('games')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="pad-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-3 text-sm font-bold text-[#20160a] shadow-lg shadow-amber-900/30"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                {t('home.start')}
              </button>
              {acct.isStaff ? (
                <Link
                  to="/settings"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:bg-white/10"
                >
                  {t('home.platformSettings')}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              ) : (
                <button
                  onClick={() =>
                    document.getElementById('daily')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:bg-white/10"
                >
                  <Trophy className="h-4 w-4 text-amber-300" />
                  {t('daily.badge')}
                </button>
              )}
              <button
                onClick={playRandom}
                className="inline-flex items-center gap-2 rounded-2xl border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100 transition hover:bg-cyan-400/20"
              >
                <Shuffle className="h-4 w-4" />
                {t('home.random')}
              </button>
              <Link
                to="/dev"
                className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm font-bold text-amber-200 transition hover:bg-amber-400 hover:text-[#20160a]"
              >
                <Rocket className="h-4 w-4" />
                {t('home.devCta')}
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <div className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[11px] ${status.text}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${status.dot} shimmy`} />
                {t('status.' + (STATUS_META[site.status] ? site.status : 'online'))}
              </div>
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[11px] text-white/65">
                🎮 {t('home.stats.games', { n: visibleGames })}
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[11px] text-white/65">
                🔥 {t('home.stats.plays', { n: totalPlays })}
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[11px] text-white/65">
                🚀 {t('home.stats.community', { n: community.length })}
              </span>
            </div>
          </div>
        </section>

        {/* تابع اللعب: آخر الألعاب المفتوحة على هذا الجهاز */}
        {recent.length > 0 && (
          <section className="mt-8">
            <div className="mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-300" />
              <h2 className="font-display text-xl text-white/95 md:text-2xl">{t('home.recent.title')}</h2>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {recent.map((g) => (
                <Link
                  key={g.to}
                  to={g.to}
                  className="panel group flex w-44 shrink-0 flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-0.5 hover:border-amber-400/40"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#05161d]">
                    {g.cover && (
                      <img
                        src={g.cover}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute start-2 top-2 grid h-7 w-7 place-items-center rounded-lg border border-white/15 bg-black/55 text-sm backdrop-blur">
                      {g.emoji}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-2">
                    <span className="truncate text-[13px] font-bold text-white/90">{g.title}</span>
                    <Play className="h-3.5 w-3.5 shrink-0 text-amber-300" fill="currentColor" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <InstallApp />

        {/* تحدّي اليوم */}
        <DailyChallenge library={library.filter((g) => !hidden.has(g.key))} />

        {/* مكتبة الألعاب */}
        <section id="games" className="mt-8 scroll-mt-24">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl text-white/95 md:text-3xl">{t('home.library.title')}</h2>
              <p className="mt-1 text-xs text-white/45 md:text-sm">{t('home.library.desc')}</p>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-white/55 sm:flex">
              <Layers className="h-3.5 w-3.5" />
              {t('home.gamesCount', { n: visibleGames })}
            </span>
          </div>

          {/* البحث والتصفية والترتيب */}
          <div className="mb-4 flex flex-col gap-2.5">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t('lib.search')}
                  aria-label={t('lib.search')}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-2.5 pe-3 ps-9 text-[13px] text-white/85 outline-none transition placeholder:text-white/30 focus:border-amber-400/50"
                />
                {q && (
                  <button
                    onClick={() => setQ('')}
                    aria-label={t('lib.clear')}
                    className="pad-btn absolute end-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-white/40 hover:bg-white/10 hover:text-white/80"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                {['new', 'plays', 'best'].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSortChange(s)}
                    aria-pressed={sort === s}
                    className={`pad-btn shrink-0 rounded-2xl border px-3 py-2 text-[12px] transition ${
                      sort === s
                        ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                        : 'border-white/10 bg-white/[0.03] text-white/55 hover:bg-white/[0.07]'
                    }`}
                  >
                    {t('lib.sort.' + s)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
              {CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                  className={`pad-btn shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] transition ${
                    cat === c
                      ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-white/[0.03] text-white/55 hover:bg-white/[0.07]'
                  }`}
                >
                  {c === 'all' ? t('lib.all') : t('lib.cat.' + c)}
                  <span className="ms-1.5 text-[10px] opacity-60">{catCounts[c] || 0}</span>
                </button>
              ))}
              {filtering && (
                <button
                  onClick={() => {
                    setQ('')
                    setCat('all')
                  }}
                  className="pad-btn shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-[11.5px] text-white/45 hover:text-white/80"
                >
                  {t('lib.clear')}
                </button>
              )}
            </div>
          </div>

          {noResults ? (
            <div className="panel flex flex-col items-center gap-2 rounded-3xl px-5 py-10 text-center">
              <Search className="h-6 w-6 text-amber-300/80" />
              <div className="font-display text-lg text-white/90">{t('lib.noMatch.title')}</div>
              <p className="max-w-md text-[12px] leading-relaxed text-white/45">{t('lib.noMatch.desc')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {!libReady &&
                [0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={'sk' + i} aria-hidden="true" className="panel h-44 animate-pulse sm:h-72 rounded-3xl bg-white/[0.03]" />
                ))}
              {builtins.map((g, i) => {
                const score = best[g.key] || 0
                const plays = playsMap[g.key] || 0
                return (
                  <Link
                    key={g.key}
                    to={g.to}
                    className={`panel group relative flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 reveal ${g.ring}`}
                    style={{ animationDelay: `${i * 90}ms` }}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#05161d]">
                      <img
                        src={gameCover(g.key)}
                        alt={gtext(g, 'title')}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#07222B] to-transparent sm:h-14" />
                      <span className="absolute start-3 top-3 hidden h-10 w-10 place-items-center rounded-xl border sm:grid border-white/15 bg-black/55 text-xl backdrop-blur">
                        {g.emoji}
                      </span>
                      <span className="absolute end-3 top-3 hidden rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] text-white/80 sm:block backdrop-blur">
                        {t('lib.cat.' + ((g.tags || []).find((x) => LABELED_TAGS.includes(x)) || ((g.tags || []).includes('2d') ? 'arcade' : '3d')))}
                      </span>
                    </div>
                    <div className={`pointer-events-none absolute inset-0 bg-gradient-to-bl ${g.accent} opacity-40`} />
                    <div className="relative flex flex-1 flex-col p-3 pt-2 sm:p-5 sm:pt-3">
                      <h3 className="flex-1 font-display text-[15px] leading-snug text-white/95 sm:flex-none sm:text-xl">{gtext(g, 'title')}</h3>
                      <p className="mt-1.5 hidden flex-1 text-[13px] leading-relaxed text-white/65 sm:block">{gtext(g, 'sub')}</p>
                      <div className="mt-2 flex items-center justify-between gap-2 sm:mt-3 sm:border-t sm:border-white/[0.08] sm:pt-3">
                        <span className={`${sort === 'new' ? 'hidden sm:flex' : 'flex'} items-center gap-1.5 text-[11px] text-white/60 sm:text-[12px]`}>
                          <Trophy className="h-3.5 w-3.5 text-amber-300/80" />
                          {(() => {
                            const m = cardMetric(sort, score, plays)
                            if (m.kind === 'plays') return t('lib.plays', { n: m.value })
                            if (m.kind === 'points') return t('home.points', { n: m.value })
                            return gtext(g, 'hint')
                          })()}
                        </span>
                        <span className={`${sort === 'new' ? 'w-full' : ''} inline-flex items-center justify-center gap-1 rounded-xl bg-amber-400/15 px-3 py-1.5 text-[12px] font-bold text-amber-200 transition group-hover:bg-amber-400 group-hover:text-[#20160a] sm:w-auto`}>
                          {t('home.play')}
                          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </section>

        {/* ألعاب المطورين */}
        <section id="community" className="mt-8 scroll-mt-24">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl text-white/95 md:text-3xl">{t('home.community.title')}</h2>
              <p className="mt-1 text-xs text-white/45 md:text-sm">{t('home.community.desc')}</p>
            </div>
            <Link
              to="/dev"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-3.5 py-2 text-[12px] font-bold text-amber-200 transition hover:bg-amber-400 hover:text-[#20160a]"
            >
              <Rocket className="h-3.5 w-3.5" />
              {t('home.community.upload')}
            </Link>
          </div>

          {(libLoading || !libReady) && community.length === 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="panel animate-pulse overflow-hidden rounded-3xl">
                  <div className="h-32 bg-white/[0.06]" />
                  <div className="space-y-2 p-4">
                    <div className="h-4 w-2/3 rounded bg-white/[0.08]" />
                    <div className="h-3 w-full rounded bg-white/[0.05]" />
                    <div className="h-3 w-1/2 rounded bg-white/[0.05]" />
                  </div>
                </div>
              ))}
            </div>
          ) : communityList.length === 0 ? (
            <div className="panel flex flex-col items-center gap-2 rounded-3xl px-5 py-10 text-center">
              <Gamepad2 className="h-6 w-6 text-amber-300/80" />
              <div className="font-display text-lg text-white/90">
                {community.length === 0 ? t('home.community.empty.title') : t('lib.noMatch.title')}
              </div>
              <p className="max-w-md text-[12px] leading-relaxed text-white/45">
                {community.length === 0 ? t('home.community.empty.desc') : t('lib.noMatch.desc')}
              </p>
              {community.length === 0 && (
                <Link
                  to="/dev"
                  className="pad-btn mt-2 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-4 py-2.5 text-[12px] font-bold text-[#20160a]"
                >
                  {t('home.community.empty.cta')}
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {communityList.map((g) => (
                <CommunityCard key={g.id} game={g} best={best['g:' + g.id] || 0} sort={sort} t={t} />
              ))}
            </div>
          )}
        </section>

        {/* قابلية التوسع */}
        <section className="panel mt-8 rounded-3xl p-5 md:p-6">
          <div className="flex items-center gap-2 text-amber-300">
            <Sparkles className="h-4 w-4" />
            <h3 className="font-display text-lg text-white/95">{t('home.grow.title')}</h3>
          </div>
          <div className="mt-3 grid gap-3 text-[13px] leading-relaxed text-white/70 sm:grid-cols-2">
            {['1', '2', '3', '4'].map((n) => (
              <p key={n} className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-400/15 font-display text-sm text-amber-200">
                  {n}
                </span>
                <span>{t('home.grow.' + n)}</span>
              </p>
            ))}
          </div>
        </section>

        <footer className="mt-8 flex flex-col items-center gap-1 border-t border-white/[0.08] py-6 text-center text-[12px] text-white/45">
          <div className="text-white/60">
            {text.company} · {t('sidebar.dev', { name: text.developer })}
          </div>
          <div>{t('home.rights', { year: new Date().getFullYear() })}</div>
          <div className="mt-1 flex items-center gap-3">
            <a href={lang === 'ar' ? '/guides' : `/${lang}/guides`} className="text-amber-300/60 transition hover:text-amber-200">
              {t('nav.guides')}
            </a>
            <Link to="/policies" className="text-amber-300/60 transition hover:text-amber-200">
              {t('nav.policies')}
            </Link>
            <a href={lang === 'ar' ? '/contact' : `/${lang}/contact`} className="text-amber-300/60 transition hover:text-amber-200">
              {t('nav.contact')}
            </a>
            <Link to="/dev" className="text-white/35 transition hover:text-white/70">
              {t('nav.dev')}
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
