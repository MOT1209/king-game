import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Crown, UserRound, Globe2, Pencil, Check, X, Send, LogIn } from 'lucide-react'
import { GAMES } from '../site'
import { db } from '../lib/db'
import { auth } from '../lib/auth'
import { useI18n } from '../i18n'
import Avatar from './Avatar'
import {
  useLeaderboard,
  useAllBoards,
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
const GAME_KEYS = GAMES.map((g) => g.key)
const gameOf = (key) => GAMES.find((g) => g.key === key)

/**
 * لوحة الصدارة.
 *
 * - تبويب «كل الألعاب»: ملوك الألعاب (الأول في كل لعبة) + أقوى اللاعبين وأي لعبة يتصدّرون.
 * - تبويب كل لعبة: منصة تتويج وقائمة، صف واحد لكل لاعب (أفضل نتيجة له فقط).
 * - اللاعب المسجّل يظهر باسم حسابه وصورته (من الخادم)، والزائر باسمه المكتوب مع شارة «زائر».
 */
export default function Leaderboard({ game = null, title, compact = false, focusGame = null }) {
  const { t } = useI18n()
  const [tab, setTab] = useState(() => focusGame || (preferredBoardTab() && GAME_KEYS.includes(preferredBoardTab()) ? preferredBoardTab() : ALL))
  const active = game || tab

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
    <div className="panel rounded-3xl p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-amber-300/35 bg-amber-300/10">
            <Trophy className="h-4 w-4 text-amber-300" />
          </span>
          <h3 className="font-display text-xl text-white/95">{title || t('lb.title')}</h3>
        </div>

        {/* بطاقتي: اسم الحساب وصورته — وللزائر اسم قابل للتعديل */}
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
          <div className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1 pe-3 ps-1">
            <Avatar user={me.user} role={me.signedIn ? 'user' : 'guest'} size="sm" />
            <span className="max-w-[9rem] truncate text-[12.5px] text-white/85">{me.name || t('lb.setName')}</span>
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

      {/* التبويبات: كل الألعاب + كل لعبة باسمها ورمزها */}
      {!game && (
        <div role="tablist" className="-mx-1 mt-4 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
          <TabButton active={active === ALL} onClick={() => setTab(ALL)}>
            <Crown className="h-3.5 w-3.5" />
            {t('lb.all')}
          </TabButton>
          {GAMES.map((g) => (
            <TabButton key={g.key} active={active === g.key} onClick={() => setTab(g.key)}>
              <span aria-hidden="true">{g.emoji}</span>
              {shortTitle(t(`game.${g.key}.title`))}
            </TabButton>
          ))}
        </div>
      )}

      {!me.signedIn && (
        <Link
          to="/login"
          className="mt-3 flex items-center gap-2 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] px-3 py-2 text-[11.5px] leading-relaxed text-cyan-100/80 transition hover:bg-cyan-300/10"
        >
          <LogIn className="h-3.5 w-3.5 shrink-0" />
          {t('lb.signInHint')}
        </Link>
      )}

      {active === ALL ? <AllGames me={me} t={t} onOpen={setTab} /> : <GameBoard game={active} me={me} t={t} compact={compact} />}

      <p className="mt-4 flex items-center gap-1.5 text-[11px] leading-relaxed text-white/40">
        <Send className="h-3 w-3 shrink-0" />
        {t('lb.note')}
      </p>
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

function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] transition ${
        active
          ? 'bg-amber-400 font-bold text-[#20160a] shadow-[0_6px_18px_-8px_rgba(232,181,75,0.8)]'
          : 'border border-white/10 bg-white/[0.03] text-white/60 hover:bg-white/10 hover:text-white/90'
      }`}
    >
      {children}
    </button>
  )
}

/* ---------- كل الألعاب ---------- */

function AllGames({ me, t, onOpen }) {
  const { boards, loading } = useAllBoards(GAME_KEYS)

  // ترتيب عام: التيجان (عدد الألعاب التي يتصدّرها) ثم نقاط المراكز الثلاثة الأولى
  const players = useMemo(() => {
    const map = new Map()
    for (const key of GAME_KEYS) {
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
  }, [boards])

  if (loading && !Object.keys(boards).length) return <p className="mt-5 text-[12px] text-white/40">{t('lb.loading')}</p>

  return (
    <>
      <div className="mt-5 flex items-baseline justify-between gap-2">
        <div className="text-[13px] font-bold text-amber-100/90">{t('lb.kings')}</div>
        <div className="text-[10.5px] text-white/40">{t('lb.kingsHint')}</div>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {GAMES.map((g) => {
          const king = (boards[g.key] || [])[0]
          const mine = king && isMyRow(king, me.key, me.name)
          return (
            <button
              key={g.key}
              type="button"
              onClick={() => onOpen(g.key)}
              className={`group relative flex flex-col items-center gap-1.5 overflow-hidden rounded-2xl border px-2 pb-3 pt-2.5 text-center transition hover:-translate-y-0.5 ${
                mine ? 'border-amber-300/60 bg-amber-300/[0.09]' : 'border-white/10 bg-white/[0.03] hover:border-amber-300/35'
              }`}
            >
              <span className="flex w-full items-center justify-center gap-1 text-[10.5px] text-white/55">
                <span aria-hidden="true">{g.emoji}</span>
                <span className="truncate">{shortTitle(t(`game.${g.key}.title`))}</span>
              </span>
              {king ? (
                <>
                  <span className="relative mt-1">
                    <Crown className="absolute -top-3 left-1/2 h-4 w-4 -translate-x-1/2 text-amber-300 drop-shadow" />
                    <Avatar user={{ displayName: king.name, avatarUrl: king.avatar }} role={king.account ? 'owner' : 'guest'} size="lg" />
                  </span>
                  <span className="w-full truncate text-[12.5px] font-bold text-white/90">{king.name || t('lb.anonymous')}</span>
                  <span className="font-display text-base leading-none text-amber-200">{king.score.toLocaleString()}</span>
                </>
              ) : (
                <span className="my-4 text-[11px] text-white/35">{t('lb.noKing')}</span>
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-5 mb-1 flex items-baseline justify-between text-[10.5px] tracking-wide text-white/45">
        <span>{t('lb.topPlayers')}</span>
        <span>{t('lb.players', { n: players.length })}</span>
      </div>
      {players.length === 0 ? (
        <Empty t={t} />
      ) : (
        <ul className="divide-y divide-white/[0.06]">
          {players.slice(0, 10).map((p, i) => {
            const mine = isMyRow(p.row, me.key, me.name)
            const best = gameOf(p.best.game)
            return (
              <li key={p.key} className={`flex items-center gap-3 py-2.5 ${mine ? '-mx-2 rounded-xl bg-amber-400/[0.08] px-2' : ''}`}>
                <RankBadge rank={i + 1} />
                <Avatar user={{ displayName: p.row.name, avatarUrl: p.row.avatar }} role={p.row.account ? 'user' : 'guest'} size="md" />
                <div className="min-w-0 flex-1">
                  <PlayerName row={p.row} mine={mine} t={t} />
                  <div className="mt-0.5 flex flex-wrap items-center gap-1">
                    {p.crowns.length > 0 ? (
                      p.crowns.map((k) => (
                        <span key={k} className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-1.5 py-0.5 text-[10px] text-amber-100">
                          <Crown className="h-2.5 w-2.5" />
                          {t('lb.leads')} {gameOf(k)?.emoji} {shortTitle(t(`game.${k}.title`))}
                        </span>
                      ))
                    ) : (
                      <span className="text-[10.5px] text-white/45">
                        {t('lb.bestIn')} {best?.emoji} {shortTitle(t(`game.${p.best.game}.title`))} · {t('lb.myRank', { n: p.best.rank })}
                      </span>
                    )}
                  </div>
                </div>
                {p.crowns.length > 0 && (
                  <span className="shrink-0 text-[11px] font-bold text-amber-200">{t('lb.crowns', { n: p.crowns.length })}</span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}

/* ---------- لعبة واحدة ---------- */

function GameBoard({ game, me, t, compact }) {
  const { rows: raw, loading } = useLeaderboard(game, 200)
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
  const myRow = myIndex >= 0 ? rows[myIndex] : null
  const bestShown = Math.max(myRow ? myRow.score : 0, deviceBest)
  const top = rows.slice(0, compact ? 5 : 10)
  const g = gameOf(game)

  return (
    <>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <div className="flex items-center gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] px-3 py-2.5">
          <UserRound className="h-4 w-4 shrink-0 text-amber-300" />
          <div className="min-w-0">
            <div className="text-[10px] text-amber-200/70">
              {t('lb.myBest')} · {g?.emoji} {shortTitle(t(`game.${game}.title`))}
            </div>
            <div className="font-display text-lg leading-tight text-amber-100">{bestShown > 0 ? bestShown.toLocaleString() : t('lb.noPersonal')}</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
          <Globe2 className="h-4 w-4 shrink-0 text-cyan-300/80" />
          <div className="min-w-0">
            <div className="text-[10px] text-white/40">{t('lb.rank')}</div>
            <div className="font-display text-lg leading-tight text-white/85">
              {myIndex >= 0 ? t('lb.myRank', { n: myIndex + 1 }) : t('lb.notRanked')}
              <span className="ms-2 text-[11px] text-white/35">/ {t('lb.players', { n: rows.length })}</span>
            </div>
          </div>
        </div>
      </div>

      {loading && top.length === 0 ? (
        <p className="mt-4 text-[12px] text-white/40">{t('lb.loading')}</p>
      ) : top.length === 0 ? (
        <Empty t={t} />
      ) : (
        <>
          {!compact && <Podium rows={top.slice(0, 3)} me={me} t={t} />}
          <div className="mt-4 mb-1 text-[10.5px] tracking-wide text-white/45">{t('lb.top10')}</div>
          <ul className="divide-y divide-white/[0.06]">
            {top.map((r, i) => (!compact && i < 3 ? null : <Row key={r.id} row={r} rank={i + 1} mine={isMyRow(r, me.key, me.name)} t={t} />))}
          </ul>
          {myRow && myIndex >= top.length && (
            <div className="mt-2 border-t border-dashed border-amber-400/30 pt-2">
              <Row row={myRow} rank={myIndex + 1} mine t={t} />
            </div>
          )}
        </>
      )}
    </>
  )
}

function Empty({ t }) {
  return <p className="mt-4 rounded-2xl border border-white/[0.08] bg-black/20 p-4 text-[12px] leading-relaxed text-white/45">{t('lb.empty')}</p>
}

/** منصة التتويج: الثاني، الأول في الوسط، الثالث */
const PODIUM = [
  { h: 'h-20', box: 'border-amber-300/60 bg-gradient-to-b from-amber-300/25 to-amber-500/5', badge: 'bg-amber-400 text-[#20160a]', ring: 'ring-2 ring-amber-300/80' },
  { h: 'h-14', box: 'border-white/35 bg-gradient-to-b from-white/15 to-white/[0.02]', badge: 'bg-white/85 text-[#20160a]', ring: 'ring-2 ring-white/60' },
  { h: 'h-10', box: 'border-amber-700/60 bg-gradient-to-b from-amber-700/30 to-amber-900/5', badge: 'bg-amber-700 text-amber-50', ring: 'ring-2 ring-amber-700/80' },
]

function Podium({ rows, me, t }) {
  if (!rows.length) return null
  return (
    <div className="mt-5 grid grid-cols-3 items-end gap-2">
      {[1, 0, 2].map((idx) => {
        const r = rows[idx]
        const p = PODIUM[idx]
        if (!r) return <div key={idx} />
        const mine = isMyRow(r, me.key, me.name)
        return (
          <div key={r.id} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
            <span className="relative">
              {idx === 0 && <Crown className="absolute -top-4 left-1/2 h-5 w-5 -translate-x-1/2 text-amber-300 drop-shadow" />}
              <span className={`block rounded-full ${p.ring}`}>
                <Avatar user={{ displayName: r.name, avatarUrl: r.avatar }} role={r.account ? 'user' : 'guest'} size="lg" ring={false} />
              </span>
            </span>
            <div className="w-full min-w-0 truncate text-[12.5px] font-bold text-white/90">
              {r.name || t('lb.anonymous')}
              {mine && <span className="ms-1 text-[10px] font-normal text-amber-200">({t('lb.you')})</span>}
            </div>
            {!r.account && <span className="-mt-1 text-[9.5px] text-white/35">{t('lb.guest')}</span>}
            <div className="font-display text-lg leading-none text-amber-200">{r.score.toLocaleString()}</div>
            <div className={`grid w-full place-items-start justify-center rounded-t-2xl border border-b-0 pt-2 ${p.h} ${p.box}`}>
              <span className={`grid h-7 w-7 place-items-center rounded-full text-[12px] font-bold ${p.badge}`}>{idx + 1}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function RankBadge({ rank }) {
  const tone =
    rank === 1 ? 'bg-amber-400 text-[#20160a]' : rank === 2 ? 'bg-white/80 text-[#20160a]' : rank === 3 ? 'bg-amber-700/70 text-amber-100' : 'bg-white/[0.06] text-white/50'
  return <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[11px] font-bold ${tone}`}>{rank}</span>
}

function PlayerName({ row, mine, t }) {
  return (
    <div className="flex min-w-0 items-center gap-1.5">
      <span className="truncate text-[13px] font-bold text-white/85">{row.name || t('lb.anonymous')}</span>
      {mine && <span className="shrink-0 rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[9px] text-amber-200">{t('lb.you')}</span>}
      {!row.account && <span className="shrink-0 rounded-full border border-white/10 px-1.5 py-0.5 text-[9px] text-white/40">{t('lb.guest')}</span>}
    </div>
  )
}

function Row({ row, rank, mine, t }) {
  return (
    <li className={`flex items-center gap-3 py-2.5 ${mine ? '-mx-2 rounded-xl bg-amber-400/[0.08] px-2' : ''}`}>
      <RankBadge rank={rank} />
      <Avatar user={{ displayName: row.name, avatarUrl: row.avatar }} role={row.account ? 'user' : 'guest'} size="sm" />
      <div className="min-w-0 flex-1">
        <PlayerName row={row} mine={mine} t={t} />
        <div className="text-[10.5px] text-white/35">{row.at}</div>
      </div>
      <span className="font-display text-base tabular-nums text-amber-200">{row.score.toLocaleString()}</span>
    </li>
  )
}
