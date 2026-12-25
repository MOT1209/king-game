import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Crown, UserRound, Globe2, Pencil, Check, X, Send, LogIn, Share2, TrendingUp, Gamepad2, Sigma } from 'lucide-react'
import { gameText, shareLink } from '../site'
import { useHiddenGames, useGameLibrary } from '../hooks/useGameStatus'
import { db } from '../lib/db'
import { auth } from '../lib/auth'
import { useI18n } from '../i18n'
import Avatar from './Avatar'
import { hasBoard } from '../../shared/scoreRules.js'
import {
  useLeaderboard,
  useAllBoards,
  useLiveTick,
  sinceFor,
  bestPerPlayer,
  rowOwner,
  getPlayerName,
  currentIdentity,
  ensurePlayerName,
  rememberPlayerName,
  preferredBoardTab,
  isMyRow,
} from '../hooks/useLeaderboard'

const ALL = 'all'
const PERIODS = ['all', 'month', 'week', 'today']
const MORE = 20
const MAX_SHOWN = 200
const LIVE_MS = 20000
/** الألعاب التي ترسل نتائج: فندق الملك له لوحته داخل اللعبة، والحكم الملك بلا نتيجة */
function useBoardGames() {
  const library = useGameLibrary()
  return useMemo(() => library.filter((g) => hasBoard(g.key)), [library])
}
const gameOf = (games, key) => (games || []).find((g) => g.key === key)
const num = (v) => Number(v || 0).toLocaleString()

/**
 * لوحة الصدارة بطابع ملكي.
 *
 * - «كل الألعاب»: ملوك الألعاب + أقوى اللاعبين وأي لعبة يتصدّرون.
 * - كل لعبة: منصة تتويج، صف واحد لكل لاعب، و«كم ينقصك» لتتجاوز من فوقك.
 * - فترات: كل الأوقات / هذا الأسبوع / اليوم.
 * - تتحدّث وحدها كل 20 ثانية ما دامت الصفحة ظاهرة، ومشاركة الترتيب بزر.
 * - الضغط على أي لاعب يفتح بطاقته: نتائجه وترتيبه في كل لعبة.
 */
export default function Leaderboard({ game = null, title, compact = false, focusGame = null }) {
  const { t } = useI18n()
  // المكتبة من الخادم: التبويبات وبطاقات الملوك تتبع كتالوج /api/games
  const library = useBoardGames()
  const [tab, setTab] = useState(() => focusGame || (library.some((g) => g.key === preferredBoardTab()) ? preferredBoardTab() : ALL))
  const [period, setPeriod] = useState('all')
  const [picked, setPicked] = useState(null)
  const hidden = useHiddenGames()
  // لعبة أخفاها المالك لا تبقى تبويبًا مفتوحًا
  const asked = game || tab
  const active = asked !== ALL && hidden.has(asked) ? ALL : asked
  const since = sinceFor(period)
  const tick = useLiveTick(LIVE_MS)
  const [refreshedAt, setRefreshedAt] = useState(() => Date.now())
  useEffect(() => setRefreshedAt(Date.now()), [tick, active, period])

  const [me, setMe] = useState(() => readMe())
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    if (focusGame) setTab(focusGame)
  }, [focusGame])

  useEffect(() => {
    ensurePlayerName()
    setMe(readMe())
    const unsub = auth.onAuthChange(() => {
      ensurePlayerName()
      setMe(readMe())
    })
    return () => {
      try {
        if (typeof unsub === 'function') unsub()
      } catch {
        /* ignore */
      }
    }
  }, [])

  const saveName = () => {
    const clean = rememberPlayerName(draft)
    if (clean) setMe(readMe())
    setEditing(false)
  }

  return (
    <div className="lb-royal rounded-[28px] p-4 md:p-6">
      {/* الرأس: العنوان الذهبي + مؤشر «مباشر» + بطاقتي */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="lb-sheen grid h-11 w-11 place-items-center rounded-2xl border border-amber-300/50 bg-gradient-to-b from-amber-300/25 to-amber-500/5 shadow-[0_8px_24px_-10px_rgba(245,179,43,0.7)]">
            <Trophy className="h-5 w-5 text-amber-200" />
          </span>
          <div>
            <h3 className="lb-gold-text font-display text-[22px] leading-tight md:text-2xl">{title || t('lb.title')}</h3>
            <LiveBadge at={refreshedAt} t={t} />
          </div>
        </div>

        {editing ? (
          <span className="flex items-center gap-1 rounded-full border border-amber-400/40 bg-black/35 px-2 py-1">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && saveName()}
              maxLength={18}
              autoFocus
              placeholder={t('lb.namePlaceholder')}
              aria-label={t('lb.namePlaceholder')}
              className="select-text w-28 bg-transparent text-[12px] text-white/90 outline-none placeholder:text-white/30"
            />
            <button type="button" onClick={saveName} aria-label={t('lb.saveName')} className="grid h-6 w-6 place-items-center rounded-md bg-amber-400/20 text-amber-200">
              <Check className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => setEditing(false)} aria-label={t('lb.cancel')} className="grid h-6 w-6 place-items-center rounded-md text-white/45">
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
        ) : (
          <div className="flex items-center gap-2 rounded-full border border-amber-300/25 bg-black/25 py-1 pe-3 ps-1">
            <Avatar user={me.user} role={me.signedIn ? 'owner' : 'guest'} size="sm" />
            <span className="max-w-[9rem] truncate text-[12.5px] text-white/90">{me.name || t('lb.setName')}</span>
            {me.signedIn ? (
              <span className="rounded-full bg-amber-400/15 px-1.5 py-0.5 text-[9.5px] text-amber-200">{t('lb.you')}</span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDraft(me.name)
                  setEditing(true)
                }}
                aria-label={t('lb.setName')}
                className="grid h-6 w-6 place-items-center rounded-md text-white/50 hover:bg-white/10 hover:text-white/90"
              >
                <Pencil className="h-3 w-3" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* التبويبات + الفترة */}
      <div className="mt-5 flex flex-col gap-2.5">
        {!game ? (
          <div role="tablist" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
            <TabButton active={active === ALL} onClick={() => setTab(ALL)}>
              <Crown className="h-3.5 w-3.5" />
              {t('lb.all')}
            </TabButton>
            {library.filter((g) => !hidden.has(g.key)).map((g) => (
              <TabButton key={g.key} active={active === g.key} onClick={() => setTab(g.key)}>
                <span aria-hidden="true">{g.emoji}</span>
                {shortTitle(gameText(t, g))}
              </TabButton>
            ))}
          </div>
        ) : (
          <span />
        )}
        <div role="radiogroup" aria-label={t('lb.title')} className="flex shrink-0 self-start rounded-full border border-white/10 bg-black/30 p-0.5">
          {PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={period === p}
              onClick={() => setPeriod(p)}
              className={`rounded-full px-3 py-1 text-[11.5px] transition ${period === p ? 'bg-white/12 font-bold text-amber-100 shadow-[inset_0_0_0_1px_rgba(232,181,75,0.4)]' : 'text-white/50 hover:text-white/85'}`}
            >
              {t(`lb.period.${p}`)}
            </button>
          ))}
        </div>
      </div>

      {!me.signedIn && (
        <Link
          to="/login"
          className="mt-3 flex items-center gap-2 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] px-3 py-2 text-[11.5px] leading-relaxed text-cyan-100/80 transition hover:bg-cyan-300/10"
        >
          <LogIn className="h-3.5 w-3.5 shrink-0" />
          {t('lb.signInHint')}
        </Link>
      )}

      {active === ALL ? (
        <AllGames me={me} t={t} hidden={hidden} games={library} onOpen={setTab} onPick={setPicked} since={since} tick={tick} />
      ) : (
        <GameBoard game={active} me={me} t={t} compact={compact} onPick={setPicked} since={since} tick={tick} />
      )}

      <p className="mt-5 flex items-center gap-1.5 text-[11px] leading-relaxed text-white/40">
        <Send className="h-3 w-3 shrink-0" />
        {t('lb.note')}
      </p>

      {picked && <PlayerCard row={picked} me={me} t={t} onClose={() => setPicked(null)} />}
    </div>
  )
}

function readMe() {
  const id = currentIdentity()
  const user = auth.getCurrentUser()
  const name = id.signedIn ? String(user?.displayName || id.name || '').trim() : getPlayerName()
  return {
    key: id.key,
    signedIn: id.signedIn,
    name,
    user: { displayName: name, email: id.email, avatarUrl: id.signedIn ? user?.avatarUrl || '' : '' },
  }
}

/** «سباق الدراجات 3D» → «سباق الدراجات» داخل التبويب */
function shortTitle(s) {
  return String(s || '').replace(/\s*3D$/i, '')
}

function LiveBadge({ at, t }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = Math.max(0, Math.round((now - at) / 1000))
  return (
    <div className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-white/45">
      <span className="lb-live h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
      <span className="font-bold text-emerald-300/90">{t('lb.live')}</span>
      <span aria-live="off">· {t('lb.updated', { s })}</span>
    </div>
  )
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] transition ${
        active
          ? 'bg-gradient-to-b from-amber-300 to-amber-500 font-bold text-[#20160a] shadow-[0_6px_18px_-8px_rgba(232,181,75,0.9)]'
          : 'border border-white/10 bg-white/[0.03] text-white/60 hover:border-amber-300/30 hover:text-white/90'
      }`}
    >
      {children}
    </button>
  )
}

/* ---------- كل الألعاب ---------- */

function AllGames({ me, t, hidden, games, onOpen, onPick, since, tick }) {
  const keys = useMemo(() => (games || []).map((g) => g.key), [games])
  const { boards, loading } = useAllBoards(keys, 60, since, tick)

  // ترتيب عام: التيجان (عدد الألعاب التي يتصدّرها) ثم نقاط المراكز الثلاثة الأولى
  const players = useMemo(() => {
    const map = new Map()
    for (const key of keys) {
      const list = boards[key] || []
      list.forEach((r, i) => {
        const k = rowOwner(r)
        const p = map.get(k) || { key: k, row: r, crowns: [], points: 0, best: null }
        if (r.avatar && !p.row.avatar) p.row = r
        if (i === 0) p.crowns.push(key)
        p.points += i < 3 ? 3 - i : 0
        if (!p.best || i < p.best.rank) p.best = { game: key, rank: i + 1, score: r.score }
        map.set(k, p)
      })
    }
    return [...map.values()].sort((a, b) => b.crowns.length - a.crowns.length || b.points - a.points || a.best.rank - b.best.rank)
  }, [boards, keys])

  if (loading && !Object.keys(boards).length) return <Skeleton />

  return (
    <>
      <div className="mt-6 flex items-baseline justify-between gap-2">
        <div className="lb-gold-text font-display text-[17px]">{t('lb.kings')}</div>
        <div className="text-[10.5px] text-white/40">{t('lb.kingsHint')}</div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {(games || []).filter((g) => !hidden.has(g.key)).map((g, gi) => {
          const king = (boards[g.key] || [])[0]
          const mine = king && isMyRow(king, me.key, me.name)
          return (
            <div
              key={g.key}
              style={{ animationDelay: `${gi * 60}ms` }}
              className={`lb-rise group relative flex flex-col items-center gap-1.5 overflow-hidden rounded-2xl border px-2 pb-3 pt-2.5 text-center transition hover:-translate-y-0.5 ${
                king ? 'lb-throne border-amber-300/40' : 'border-white/10 bg-white/[0.02]'
              } ${mine ? 'ring-1 ring-amber-200/70' : ''}`}
            >
              <button type="button" onClick={() => onOpen(g.key)} className="flex w-full items-center justify-center gap-1 text-[10.5px] text-white/60 hover:text-white">
                <span aria-hidden="true">{g.emoji}</span>
                <span className="truncate">{shortTitle(gameText(t, g))}</span>
              </button>
              {king ? (
                <button type="button" onClick={() => onPick(king)} aria-label={t('lb.view', { name: king.name })} className="flex w-full flex-col items-center gap-1.5">
                  <span className="relative mt-2">
                    <Crown className="lb-crown absolute -top-4 left-1/2 h-5 w-5 text-amber-300 drop-shadow-[0_2px_6px_rgba(245,179,43,0.8)]" />
                    <span className="lb-halo block rounded-full">
                      <Avatar user={{ displayName: king.name, avatarUrl: king.avatar }} role={king.account ? 'owner' : 'guest'} size="lg" ring={false} />
                    </span>
                  </span>
                  <span className="w-full truncate text-[12.5px] font-bold text-white/95">{king.name || t('lb.anonymous')}</span>
                  <span className="lb-gold-text font-display text-lg leading-none">{num(king.score)}</span>
                </button>
              ) : (
                <button type="button" onClick={() => onOpen(g.key)} className="my-4 text-[11px] text-white/35 hover:text-amber-200">
                  {t('lb.noKing')}
                </button>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-6 mb-1 flex items-baseline justify-between text-[10.5px] tracking-wide text-white/45">
        <span>{t('lb.topPlayers')}</span>
        <span>{t('lb.players', { n: players.length })}</span>
      </div>
      {players.length === 0 ? (
        <Empty t={t} />
      ) : (
        <ul className="flex flex-col gap-1.5">
          {players.slice(0, 10).map((p, i) => {
            const mine = isMyRow(p.row, me.key, me.name)
            const best = gameOf(games, p.best.game)
            return (
              <li key={p.key} className="lb-rise" style={{ animationDelay: `${120 + i * 40}ms` }}>
                <button
                  type="button"
                  onClick={() => onPick(p.row)}
                  aria-label={t('lb.view', { name: p.row.name })}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-2.5 py-2.5 text-start transition hover:border-amber-300/35 hover:bg-white/[0.05] ${
                    mine ? 'border-amber-300/40 bg-amber-400/[0.08]' : i === 0 ? 'border-amber-300/25 bg-amber-300/[0.04]' : 'border-white/[0.06] bg-white/[0.02]'
                  }`}
                >
                  <RankBadge rank={i + 1} />
                  <Avatar user={{ displayName: p.row.name, avatarUrl: p.row.avatar }} role={p.row.account ? 'user' : 'guest'} size="md" />
                  <div className="min-w-0 flex-1">
                    <PlayerName row={p.row} mine={mine} t={t} />
                    <div className="mt-1 flex flex-wrap items-center gap-1">
                      {p.crowns.length > 0 ? (
                        p.crowns.map((k) => (
                          <span key={k} className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-1.5 py-0.5 text-[10px] text-amber-100">
                            <Crown className="h-2.5 w-2.5" />
                            {t('lb.leads')} {gameOf(games, k)?.emoji} {shortTitle(gameText(t, gameOf(games, k) || { key: k }))}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10.5px] text-white/45">
                          {t('lb.bestIn')} {best?.emoji} {shortTitle(gameText(t, best || { key: p.best.game }))} · {t('lb.myRank', { n: p.best.rank })}
                        </span>
                      )}
                    </div>
                  </div>
                  {p.crowns.length > 0 && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-300/10 px-2 py-1 text-[11px] font-bold text-amber-200">
                      <Crown className="h-3 w-3" />
                      {p.crowns.length}
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}

/* ---------- لعبة واحدة ---------- */

function GameBoard({ game, me, t, compact, onPick, since, tick }) {
  const games = useGameLibrary()
  const first = compact ? 5 : 10
  const [shown, setShown] = useState(first)
  useEffect(() => setShown(first), [game, since, first])
  const { rows: raw, total, mine, loading } = useLeaderboard(game, Math.max(50, shown), since, tick)
  const rows = useMemo(() => bestPerPlayer(raw), [raw])

  const [deviceBest, setDeviceBest] = useState(0)
  useEffect(() => {
    let alive = true
    setDeviceBest(0)
    db.get('scores', game)
      .then((row) => alive && setDeviceBest(Number(row && row.best) || 0))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [game])

  const myIndex = rows.findIndex((r) => isMyRow(r, me.key, me.name))
  // أبعد من القائمة: الخادم يعطي صفّ الحساب وترتيبه
  const myRow = myIndex >= 0 ? rows[myIndex] : me.signedIn && mine ? mine : null
  const myRank = myIndex >= 0 ? myIndex + 1 : myRow ? myRow.rank : 0
  const players = Math.max(total, rows.length)
  const bestShown = since ? (myRow ? myRow.score : 0) : Math.max(myRow ? myRow.score : 0, deviceBest)
  const top = rows.slice(0, shown)
  const g = gameOf(games, game)
  const gameTitle = shortTitle(gameText(t, g || { key: game }))

  return (
    <>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <div className="flex items-center gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] px-3 py-2.5">
          <UserRound className="h-4 w-4 shrink-0 text-amber-300" />
          <div className="min-w-0">
            <div className="text-[10px] text-amber-200/70">
              {t('lb.myBest')} · {g?.emoji} {gameTitle}
            </div>
            <div className="lb-gold-text font-display text-xl leading-tight">{bestShown > 0 ? num(bestShown) : t('lb.noPersonal')}</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
          <Globe2 className="h-4 w-4 shrink-0 text-cyan-300/80" />
          <div className="min-w-0 flex-1">
            <div className="text-[10px] text-white/40">{t('lb.rank')}</div>
            <div className="font-display text-lg leading-tight text-white/85">
              {myRank ? t('lb.myRank', { n: myRank }) : t('lb.notRanked')}
              <span className="ms-2 text-[11px] text-white/35">/ {t('lb.players', { n: players })}</span>
            </div>
          </div>
          {myRow && <ShareButton t={t} rank={myRank} game={gameTitle} gameKey={game} score={myRow.score} />}
        </div>
      </div>

      {(myIndex >= 0 || !myRow) && <GapMeter rows={rows} top={rows.slice(0, 10)} myIndex={myIndex} t={t} />}

      {loading && top.length === 0 ? (
        <Skeleton />
      ) : top.length === 0 ? (
        <Empty t={t} />
      ) : (
        <>
          {!compact && <Podium rows={top.slice(0, 3)} me={me} t={t} onPick={onPick} />}
          <div className="mt-5 mb-1.5 text-[10.5px] tracking-wide text-white/45">{shown > 10 ? t('lb.topN', { n: top.length }) : t('lb.top10')}</div>
          <ul className="flex flex-col gap-1.5">
            {top.map((r, i) =>
              !compact && i < 3 ? null : <Row key={r.id} row={r} rank={i + 1} mine={isMyRow(r, me.key, me.name)} t={t} onPick={onPick} delay={i * 40} />,
            )}
          </ul>
          {!compact && shown < Math.min(players, MAX_SHOWN) && (
            <button
              type="button"
              onClick={() => setShown((n) => Math.min(MAX_SHOWN, n + MORE))}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] py-2.5 text-[12px] font-bold text-amber-100/80 transition hover:border-amber-300/35 hover:bg-white/[0.06]"
            >
              {t('lb.more')}
            </button>
          )}
          {myRow && myRank > top.length && (
            <ul className="mt-2 border-t border-dashed border-amber-400/30 pt-2">
              <Row row={myRow} rank={myRank} mine t={t} onPick={onPick} />
            </ul>
          )}
        </>
      )}
    </>
  )
}

/** «كم ينقصك»: الفرق مع اللاعب الذي فوقك، أو فارقك عن الثاني إن كنت الأول */
function GapMeter({ rows, top, myIndex, t }) {
  if (!rows.length) return null
  let text = ''
  let pct = 0
  if (myIndex === 0) {
    const second = rows[1]
    text = second ? t('lb.gap.king', { n: num(rows[0].score - second.score) }) : t('lb.gap.solo')
    pct = 100
  } else if (myIndex > 0) {
    const mine = rows[myIndex]
    const above = rows[myIndex - 1]
    text = t('lb.gap.next', { n: num(above.score - mine.score + 1), name: above.name || t('lb.anonymous'), rank: myIndex })
    pct = Math.round((mine.score / Math.max(1, above.score + 1)) * 100)
  } else if (top.length >= 10) {
    text = t('lb.gap.enter', { n: num(top[top.length - 1].score + 1) })
  } else {
    text = t('lb.gap.play')
  }
  return (
    <div className={`mt-2 rounded-2xl border px-3 py-2.5 ${myIndex === 0 ? 'lb-throne border-amber-300/45' : 'border-white/[0.08] bg-black/20'}`}>
      <div className="flex items-center gap-2 text-[12px] text-white/80">
        {myIndex === 0 ? <Crown className="h-4 w-4 shrink-0 text-amber-300" /> : <TrendingUp className="h-4 w-4 shrink-0 text-emerald-300/80" />}
        <span>{text}</span>
      </div>
      {myIndex > 0 && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div className="lb-progress h-full rounded-full" style={{ width: `${pct}%` }} />
        </div>
      )}
    </div>
  )
}

function ShareButton({ t, rank, game, gameKey, score }) {
  const [copied, setCopied] = useState(false)
  const share = useCallback(async () => {
    // رابط صفحة اللعبة: يظهر في واتساب وX باسم اللعبة وصورتها
    const url = shareLink(gameKey)
    const text = t('lb.shareText', { rank, game, score: num(score) })
    try {
      if (navigator.share) {
        await navigator.share({ text, url })
        return
      }
    } catch {
      return // closed by the user
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* ignore */
    }
  }, [t, rank, game, gameKey, score])
  return (
    <span className="relative shrink-0">
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/35 bg-amber-300/10 px-2.5 py-1.5 text-[11.5px] font-bold text-amber-100 transition hover:bg-amber-300/20"
      >
        <Share2 className="h-3.5 w-3.5" />
        {t('lb.share')}
      </button>
      {copied && (
        <span role="status" className="absolute -top-8 end-0 whitespace-nowrap rounded-lg bg-emerald-500/90 px-2 py-1 text-[10.5px] text-white shadow-lg">
          {t('lb.copied')}
        </span>
      )}
    </span>
  )
}

function Empty({ t }) {
  return <p className="mt-4 rounded-2xl border border-white/[0.08] bg-black/20 p-4 text-[12px] leading-relaxed text-white/45">{t('lb.empty')}</p>
}

function Skeleton() {
  return (
    <div className="mt-5 flex flex-col gap-2" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-12 animate-pulse rounded-2xl bg-white/[0.04]" />
      ))}
    </div>
  )
}

/** منصة التتويج: الثاني، الأول (عرش) في الوسط، الثالث */
const PODIUM = [
  { h: 'h-24', box: 'lb-throne border-amber-300/60', badge: 'bg-gradient-to-b from-amber-200 to-amber-500 text-[#20160a]', ring: 'lb-halo' },
  { h: 'h-16', box: 'border-slate-200/35 bg-gradient-to-b from-slate-200/20 to-white/[0.02]', badge: 'bg-gradient-to-b from-white to-slate-300 text-[#20160a]', ring: 'ring-2 ring-slate-200/70' },
  { h: 'h-12', box: 'border-amber-700/60 bg-gradient-to-b from-amber-700/35 to-amber-900/5', badge: 'bg-gradient-to-b from-amber-600 to-amber-800 text-amber-50', ring: 'ring-2 ring-amber-700/80' },
]

function Podium({ rows, me, t, onPick }) {
  if (!rows.length) return null
  return (
    <div className="mt-8 grid grid-cols-3 items-end gap-2">
      {[1, 0, 2].map((idx, order) => {
        const r = rows[idx]
        const p = PODIUM[idx]
        if (!r) return <div key={idx} />
        const mine = isMyRow(r, me.key, me.name)
        return (
          <button
            key={r.id}
            type="button"
            onClick={() => onPick(r)}
            aria-label={t('lb.view', { name: r.name })}
            style={{ animationDelay: `${order * 90}ms` }}
            className="lb-rise flex min-w-0 flex-col items-center gap-1.5 text-center"
          >
            <span className="relative">
              {idx === 0 && <Crown className="lb-crown absolute -top-6 left-1/2 h-6 w-6 text-amber-300 drop-shadow-[0_2px_8px_rgba(245,179,43,0.9)]" />}
              <span className={`block rounded-full ${p.ring}`}>
                <Avatar user={{ displayName: r.name, avatarUrl: r.avatar }} role={r.account ? 'user' : 'guest'} size="lg" ring={false} />
              </span>
            </span>
            <div className="w-full min-w-0 truncate text-[12.5px] font-bold text-white/95">
              {r.name || t('lb.anonymous')}
              {mine && <span className="ms-1 text-[10px] font-normal text-amber-200">({t('lb.you')})</span>}
            </div>
            {!r.account && <span className="-mt-1 text-[9.5px] text-white/35">{t('lb.guest')}</span>}
            <div className={`font-display leading-none ${idx === 0 ? 'lb-gold-text text-2xl' : 'text-lg text-amber-200'}`}>{num(r.score)}</div>
            <div className={`grid w-full place-items-start justify-center rounded-t-2xl border border-b-0 pt-2 ${p.h} ${p.box} ${idx === 0 ? 'lb-sheen' : ''}`}>
              <span className={`grid h-8 w-8 place-items-center rounded-full text-[13px] font-extrabold shadow ${p.badge}`}>{idx + 1}</span>
            </div>
          </button>
        )
      })}
    </div>
  )
}

function RankBadge({ rank }) {
  const tone =
    rank === 1
      ? 'bg-gradient-to-b from-amber-200 to-amber-500 text-[#20160a]'
      : rank === 2
        ? 'bg-gradient-to-b from-white to-slate-300 text-[#20160a]'
        : rank === 3
          ? 'bg-gradient-to-b from-amber-600 to-amber-800 text-amber-50'
          : 'bg-white/[0.06] text-white/55'
  return <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-[12px] font-extrabold ${tone}`}>{rank}</span>
}

function PlayerName({ row, mine, t }) {
  return (
    <div className="flex min-w-0 items-center gap-1.5">
      <span className="truncate text-[13px] font-bold text-white/90">{row.name || t('lb.anonymous')}</span>
      {mine && <span className="shrink-0 rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[9px] text-amber-200">{t('lb.you')}</span>}
      {!row.account && <span className="shrink-0 rounded-full border border-white/10 px-1.5 py-0.5 text-[9px] text-white/40">{t('lb.guest')}</span>}
    </div>
  )
}

function Row({ row, rank, mine, t, onPick, delay = 0 }) {
  return (
    <li className="lb-rise" style={{ animationDelay: `${delay}ms` }}>
      <button
        type="button"
        onClick={() => onPick(row)}
        aria-label={t('lb.view', { name: row.name })}
        className={`flex w-full items-center gap-3 rounded-2xl border px-2.5 py-2 text-start transition hover:border-amber-300/35 hover:bg-white/[0.05] ${
          mine ? 'border-amber-300/40 bg-amber-400/[0.08]' : 'border-white/[0.06] bg-white/[0.02]'
        }`}
      >
        <RankBadge rank={rank} />
        <Avatar user={{ displayName: row.name, avatarUrl: row.avatar }} role={row.account ? 'user' : 'guest'} size="sm" />
        <div className="min-w-0 flex-1">
          <PlayerName row={row} mine={mine} t={t} />
          <div className="text-[10.5px] text-white/35">{row.at}</div>
        </div>
        <span className="font-display text-base tabular-nums text-amber-200">{num(row.score)}</span>
      </button>
    </li>
  )
}

/* ---------- بطاقة اللاعب ---------- */

function PlayerCard({ row, me, t, onClose }) {
  const games = useBoardGames()
  const keys = useMemo(() => games.map((g) => g.key), [games])
  const { boards, places, loading } = useAllBoards(keys, MAX_SHOWN)
  const key = rowOwner(row)
  const mine = isMyRow(row, me.key, me.name)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const stats = useMemo(
    () =>
      games.map((g) => {
        const list = boards[g.key] || []
        const i = list.findIndex((r) => rowOwner(r) === key)
        return { game: g, rank: i >= 0 ? i + 1 : 0, score: i >= 0 ? list[i].score : 0, of: places[g.key]?.total || list.length }
      }),
    [boards, places, key, games],
  )
  const played = stats.filter((s) => s.rank > 0)
  const crowns = stats.filter((s) => s.rank === 1).length
  const total = played.reduce((sum, s) => sum + s.score, 0)

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 px-4 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lb-card-title"
        onClick={(e) => e.stopPropagation()}
        className="lb-royal lb-rise max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[28px] p-5"
      >
        <div className="flex items-start justify-between">
          <span className="text-[10.5px] tracking-widest text-amber-200/70">{t('lb.card.title')}</span>
          <button type="button" onClick={onClose} aria-label={t('lb.card.close')} className="grid h-8 w-8 place-items-center rounded-xl text-white/50 hover:bg-white/10 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-1 flex flex-col items-center text-center">
          <span className="relative mt-4">
            {crowns > 0 && <Crown className="lb-crown absolute -top-6 left-1/2 h-6 w-6 text-amber-300" />}
            <span className={`block rounded-full ${crowns > 0 ? 'lb-halo' : 'ring-2 ring-white/15'}`}>
              <Avatar user={{ displayName: row.name, avatarUrl: row.avatar }} role={row.account ? 'owner' : 'guest'} size="lg" ring={false} className="!h-20 !w-20 !text-2xl" />
            </span>
          </span>
          <h4 id="lb-card-title" className="lb-gold-text mt-3 font-display text-2xl">{row.name || t('lb.anonymous')}</h4>
          <div className="mt-1 flex items-center gap-1.5">
            {mine && <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] text-amber-200">{t('lb.you')}</span>}
            {!row.account && <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/45">{t('lb.guest')}</span>}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <CardStat icon={Crown} value={crowns} label={t('lb.card.crowns')} />
          <CardStat icon={Gamepad2} value={played.length} label={t('lb.card.played')} />
          <CardStat icon={Sigma} value={num(total)} label={t('lb.card.total')} />
        </div>

        <div className="mt-4 mb-1.5 text-[10.5px] tracking-wide text-white/45">{t('lb.card.games')}</div>
        {loading && !Object.keys(boards).length ? (
          <Skeleton />
        ) : (
          <ul className="flex flex-col gap-1.5">
            {stats.map((s) => (
              <li
                key={s.game.key}
                className={`flex items-center gap-3 rounded-2xl border px-3 py-2 ${s.rank === 1 ? 'lb-throne border-amber-300/40' : 'border-white/[0.06] bg-white/[0.02]'}`}
              >
                <span aria-hidden="true" className="text-lg">{s.game.emoji}</span>
                <span className="min-w-0 flex-1 truncate text-[12.5px] text-white/85">{shortTitle(gameText(t, s.game))}</span>
                {s.rank > 0 ? (
                  <>
                    <span className="text-[11px] text-white/50">
                      {s.rank === 1 && <Crown className="me-1 inline h-3 w-3 text-amber-300" />}
                      {t('lb.myRank', { n: s.rank })} / {s.of}
                    </span>
                    <span className="w-16 text-end font-display text-[15px] tabular-nums text-amber-200">{num(s.score)}</span>
                  </>
                ) : (
                  <span className="text-[11px] text-white/30">{t('lb.card.none')}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function CardStat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-black/20 px-2 py-2.5">
      <Icon className="mx-auto h-4 w-4 text-amber-300/80" />
      <div className="mt-1 font-display text-lg leading-none text-white/90">{value}</div>
      <div className="mt-1 truncate text-[10px] text-white/45">{label}</div>
    </div>
  )
}
