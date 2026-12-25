import { useEffect, useRef, lazy, Suspense } from 'react'
import { HashRouter, Routes, Route, NavLink, useLocation, useNavigate, Link, Navigate } from 'react-router-dom'
import { Home as HomeIcon, SlidersHorizontal, Crown, Rocket, UserRound, ShieldCheck } from 'lucide-react'
import HomePage from './pages/Home'
import Settings from './pages/Settings'
import About from './pages/About'
import Stats from './pages/Stats'
const GameMoto = lazy(() => import('./pages/GameMoto'))
const GameMine = lazy(() => import('./pages/GameMine'))
const GameFarm = lazy(() => import('./pages/GameFarm'))
const GameArena = lazy(() => import('./pages/GameArena'))
const GameStar = lazy(() => import('./pages/GameStar'))
const GamePenalty = lazy(() => import('./pages/GamePenalty'))
const GameRestaurant = lazy(() => import('./pages/GameRestaurant'))
const GameSnake = lazy(() => import('./pages/GameSnake'))
const GameFlag = lazy(() => import('./pages/GameFlag'))
const GamePaper2 = lazy(() => import('./pages/GamePaper2'))
const GameBlockBlast = lazy(() => import('./pages/GameBlockBlast'))
const GameHotel = lazy(() => import('./pages/GameHotel'))
const GameReferee = lazy(() => import('./pages/GameReferee'))
import Play from './pages/Play'
import Dev from './pages/Dev'
import Guide from './pages/Guide'
import Connect from './pages/Connect'
import OAuthConsent from './pages/OAuthConsent'
import GameDetail from './pages/GameDetail'
import Policies from './pages/Policies'
import Profile from './pages/Profile'
import Admin from './pages/Admin'
import AdminDashboard from './pages/AdminDashboard'
import Logout from './pages/Logout'
import ResetPassword from './pages/ResetPassword'
import Login from './pages/Login'
import LangSwitch from './components/LangSwitch'
import NotificationsBell from './components/NotificationsBell'
import UnlockToast from './components/UnlockToast'
import Avatar from './components/Avatar'
import Logo from './components/Logo'
import { LanguageProvider, useI18n, siteText } from './i18n'
import { useLiveShared } from './lib/useLive'
import { useAccount } from './hooks/useAccount'
import { SITE_ID, mergeSite, isSiteGame } from './site'
import { bumpPlay } from './hooks/useGamePlays'
import { useHiddenGames, useLibraryReady } from './hooks/useGameStatus'

function Brand() {
  const { t, lang } = useI18n()
  const { data } = useLiveShared('site')
  const row = data ? data.find((r) => r.id === SITE_ID) : null
  const site = siteText(t, mergeSite(row), lang)

  return (
    <div className="flex items-center gap-3">
      <Logo size="md" />
      <div className="min-w-0 leading-tight">
        <div className="truncate font-display text-lg gold-leaf">{site.name}</div>
        <div className="text-[10px] tracking-[0.22em] text-white/40">{t('brand.sub')}</div>
      </div>
    </div>
  )
}

function Shell() {
  const { pathname } = useLocation()
  const { t, lang } = useI18n()
  const { data } = useLiveShared('site')
  const row = data ? data.find((r) => r.id === SITE_ID) : null
  const site = siteText(t, mergeSite(row), lang)
  const bare = pathname.startsWith('/play') || pathname.startsWith('/g/') || pathname.startsWith('/oauth/')
  const acct = useAccount()
  const isOwner = acct.isOwner
  const navigate = useNavigate()
  const hidden = useHiddenGames()
  const libraryReady = useLibraryReady()

  // لعبة أخفاها المالك لا تُفتح حتى برابطها المباشر: لا صفحة اللعب ولا مشغّل /g
  useEffect(() => {
    const m = /^\/(?:play|g)\/([a-z0-9-]+)$/.exec(pathname)
    if (m && hidden.has(m[1])) navigate('/', { replace: true })
  }, [pathname, hidden, navigate])

  // آخر الألعاب المفتوحة — تُعرض في صف «تابع اللعب» بالصفحة الرئيسية.
  // لا تُسجَّل لعبة مخفية أو غير معروفة: فتح رابطها المباشر يُحوَّل للرئيسية،
  // وتسجيلها كان يُظهر في «تابع اللعب» لعبة لم تُلعب. ننتظر قائمة الخادم
  // حتى نعرف المخفي فعلاً قبل التسجيل.
  useEffect(() => {
    const m = /^\/(?:play|g)\/([a-z0-9-]+)$/.exec(pathname)
    if (!m || !libraryReady) return
    const key = pathname.startsWith('/g/') ? 'g:' + m[1] : m[1]
    if (hidden.has(key)) return
    if (!key.startsWith('g:') && !isSiteGame(key)) return
    try {
      const prev = JSON.parse(localStorage.getItem('king:recent') || '[]')
      const list = [key, ...(Array.isArray(prev) ? prev.filter((x) => x !== key) : [])].slice(0, 6)
      localStorage.setItem('king:recent', JSON.stringify(list))
    } catch {
      /* التخزين قد يكون معطلاً */
    }
  }, [pathname, hidden, libraryReady])

  // عدّاد مرات اللعب للألعاب المدمجة — مرة واحدة لكل فتح لصفحة لعبة
  const counted = useRef('')
  useEffect(() => {
    const m = /^\/play\/([a-z0-9-]+)$/.exec(pathname)
    // خارج صفحة اللعبة: العودة إليها لاحقاً تعدّ لعبة جديدة وتجلب رمز جلسة جديداً،
    // فلا تُرفض النتيجة لأن رمز الزيارة الأولى انتهت صلاحيته.
    if (!m) {
      counted.current = ''
      return
    }
    const key = m[1]
    if (!isSiteGame(key)) return
    if (counted.current === pathname) return
    counted.current = pathname
    bumpPlay(key)
  }, [pathname])

  const NAV = [
    { to: '/', label: t('nav.home'), icon: HomeIcon },
    { to: '/dev', label: t('nav.dev'), icon: Rocket },
    { to: '/profile', label: t('nav.account'), icon: UserRound, avatar: true },
    ...(acct.isStaff ? [{ to: '/admin', label: t('nav.admin'), icon: ShieldCheck }] : []),
    { to: '/settings', label: t('nav.settings'), icon: SlidersHorizontal },
    { to: '/about', label: t('nav.about'), icon: Crown },
  ]

  return (
    <div className="flex h-full w-full" style={{ backgroundColor: '#07222B' }}>
      <UnlockToast />
      {!bare && (
        <aside className="hidden shrink-0 flex-col gap-1 border-e border-cyan-300/10 bg-[#082731] px-4 py-6 md:flex md:w-64">
          <Brand />
          <div className="mt-8 flex flex-col gap-1">
            {NAV.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    isActive
                      ? 'bg-amber-400/[0.12] text-amber-200 shadow-[inset_0_0_0_1px_rgba(232,181,75,0.25)]'
                      : 'text-white/60 hover:bg-white/5 hover:text-white/90'
                  }`
                }
              >
                <Icon className="h-[18px] w-[18px]" />
                {label}
              </NavLink>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-2">
            <Link
              to="/profile"
              className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[12px] transition ${
                acct.user
                  ? 'border-amber-400/25 bg-amber-400/[0.08] text-amber-100 hover:bg-amber-400/15'
                  : 'border-white/12 bg-white/[0.04] text-white/65 hover:bg-white/10'
              }`}
            >
              <Avatar user={acct.user} role={acct.role} size="sm" />
              <span className="min-w-0 flex-1 truncate">
                {acct.user
                  ? acct.user.displayName || t('account.title')
                  : t('account.signin')}
              </span>
              <span className="text-[10px] text-white/35">{t('account.role.' + acct.role)}</span>
            </Link>
            <div className="flex items-center gap-2">
              <NotificationsBell />
              <LangSwitch className="self-start" />
            </div>
            <div className="flex items-center justify-between px-1 text-[11px] text-white/45">
              <span>{t('sidebar.version')}</span>
              <Link to="/policies" className="text-amber-300/80 hover:text-amber-200">
                {t('nav.policies')}
              </Link>
            </div>
          </div>
        </aside>
      )}

      <div className="h-full min-w-0 flex-1 overflow-hidden">
        <Suspense fallback={<div className="flex h-full items-center justify-center text-sm text-white/40">…</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dev" element={<Dev />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/oauth/consent" element={<OAuthConsent />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/game/:id" element={<GameDetail />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/studio" element={<Admin />} />
          <Route path="/admin/permissions" element={<Navigate to="/admin?tab=users" replace />} />
          <Route path="/admin/users" element={<Navigate to="/admin?tab=users" replace />} />
          <Route path="/admin/audit" element={<Navigate to="/admin?tab=audit" replace />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/about" element={<About />} />
          <Route path="/play/moto" element={<GameMoto />} />
          <Route path="/play/minecraft" element={<GameMine />} />
          <Route path="/play/kingcraft" element={<GameMine />} />
          <Route path="/play/farm" element={<GameFarm />} />
          <Route path="/play/arena" element={<GameArena />} />
          <Route path="/play/star" element={<GameStar />} />
          <Route path="/play/restaurant" element={<GameRestaurant />} />
          <Route path="/play/snake" element={<GameSnake />} />
          <Route path="/play/flag" element={<GameFlag />} />
          <Route path="/play/paper2" element={<GamePaper2 />} />
          <Route path="/play/blockblast" element={<GameBlockBlast />} />
          <Route path="/play/hotel" element={<GameHotel />} />
          <Route path="/play/referee" element={<GameReferee />} />
          <Route path="/play/penalty" element={<GamePenalty />} />
          <Route path="/g/:id" element={<Play />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        </Suspense>
      </div>

      {!bare && (
        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-cyan-300/10 bg-[#082731]/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-md items-stretch justify-around px-2">
            {NAV.map(({ to, label, icon: Icon, avatar }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[56px] min-w-0 flex-1 flex-col items-center justify-center gap-1 px-0.5 py-2 text-[10.5px] transition ${
                    isActive ? 'text-amber-300' : 'text-white/45'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {avatar ? (
                      <Avatar
                        user={acct.user}
                        role={acct.role}
                        size="nav"
                        className={isActive ? 'ring-2 ring-amber-300/60' : ''}
                      />
                    ) : (
                      <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 1.8} />
                    )}
                    <span className="max-w-full truncate">{label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </LanguageProvider>
  )
}