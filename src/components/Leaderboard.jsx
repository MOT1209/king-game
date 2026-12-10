import { useEffect, useMemo, useState } from 'react'
import { Trophy, Medal, UserRound, Globe2, Pencil, Check, X, Send } from 'lucide-react'
import { GAMES } from '../site'
import { db } from '../lib/db'
import { auth } from '../lib/auth'
import { useI18n } from '../i18n'
import {
  useLeaderboard,
  getPlayerName,
  currentIdentity,
  ensurePlayerName,
  rememberPlayerName,
  preferredBoardTab,
  isMyRow,
} from '../hooks/useLeaderboard'

/**
 * لوحة الصدارة — تُستخدم في الرئيسية (كل الألعاب بتبويبات) أو داخل صفحة لعبة.
 *
 * - النتائج عالمية (مجموعة leaderboard المشتركة) وتُحدَّث لحظياً.
 * - التبويب الافتراضي = آخر لعبة أرسلت فيها نتيجة، فلا تبحث عن تبويبك يدوياً.
 * - الترتيب يُحسب بمعرّف اللاعب الثابت (playerKey) لا بمقارنة الاسم النصية،
 *   ومع الصفوف القديمة (بلا معرّف) نطابق بالاسم احتياطاً.
 * - الاسم الظاهر قابل للتعديل هنا، ويُستخدم في كل إرسال لاحق.
 */
export default function Leaderboard({ game = null, title, compact = false, focusGame = null }) {
  const { t } = useI18n()
  const [tab, setTab] = useState(() => focusGame || preferredBoardTab() || GAMES[0]?.key || 'moto')
  const active = game || tab
  const { rows, loading } = useLeaderboard(active, 200)

  const [myName, setMyName] = useState(() => getPlayerName())
  const [playerKey, setPlayerKey] = useState(() => currentIdentity().key)
  const [signedIn, setSignedIn] = useState(() => currentIdentity().signedIn)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    if (focusGame) setTab(focusGame)
  }, [focusGame])

  useEffect(() => {
    ensurePlayerName()
    setMyName(getPlayerName())
    // الهوية تتبع الحساب: مفتاح ثابت لحساب المنصة، أو الجهاز قبل الدخول
    setPlayerKey(currentIdentity().key)
    setSignedIn(currentIdentity().signedIn)
    const unsub = auth.onAuthChange(() => {
      ensurePlayerName()
      setMyName(getPlayerName())
      setPlayerKey(currentIdentity().key)
      setSignedIn(currentIdentity().signedIn)
    })
    return () => {
      try {
        if (typeof unsub === 'function') unsub()
      } catch {
        /* ignore */
      }
    }
  }, [])

  /** أفضل نتيجة شخصية لكل لعبة محفوظة على الجهاز (احتياط قبل أول إرسال) */
  const [deviceBest, setDeviceBest] = useState(0)
  useEffect(() => {
    let alive = true
    setDeviceBest(0)
    db.get('scores', active)
      .then((row) => {
        if (alive) setDeviceBest(Number(row && row.best) || 0)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [active])

  const mine = useMemo(
    () => rows.filter((r) => isMyRow(r, playerKey, myName)),
    [rows, playerKey, myName],
  )
  const myBest = Math.max(0, ...mine.map((r) => r.score))
  const myRank = mine.length > 0 ? rows.findIndex((r) => r.id === mine[0].id) + 1 : 0
  const bestShown = Math.max(myBest, deviceBest)
  const top = rows.slice(0, compact ? 5 : 10)
  const myRowShown = mine.length > 0 && top.some((r) => r.id === mine[0].id)
  const noName = myName.trim().length === 0

  const saveName = () => {
    const clean = rememberPlayerName(draft)
    if (clean) setMyName(clean)
    setEditing(false)
  }

  return (
    <div className="panel rounded-3xl p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-amber-300" />
          <h3 className="font-display text-lg text-white/95">{title || t('lb.title')}</h3>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {editing ? (
            <span className="flex items-center gap-1 rounded-full border border-amber-400/40 bg-black/35 px-2 py-1">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={18}
                autoFocus
                placeholder={t('lb.namePlaceholder')}
                aria-label={t('lb.namePlaceholder')}
                className="select-text w-24 bg-transparent text-[12px] text-white/90 outline-none placeholder:text-white/30"
              />
              <button
                type="button"
                onClick={saveName}
                aria-label={t('lb.saveName')}
                className="grid h-6 w-6 place-items-center rounded-md bg-amber-400/20 text-amber-200"
              >
                <Check className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                aria-label={t('lb.cancel')}
                className="grid h-6 w-6 place-items-center rounded-md text-white/45"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraft(myName)
                setEditing(true)
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-white/65 transition hover:bg-white/10 hover:text-white/90"
            >
              <UserRound className="h-3 w-3 text-amber-300/80" />
              {noName ? t('lb.setName') : myName}
              <Pencil className="h-3 w-3 opacity-60" />
            </button>
          )}
          {!game && (
            <div className="flex flex-wrap gap-1.5">
              {GAMES.map((g) => (
                <button
                  key={g.key}
                  onClick={() => setTab(g.key)}
                  aria-pressed={active === g.key}
                  className={`rounded-full px-3 py-1.5 text-[11px] transition ${
                    active === g.key
                      ? 'bg-amber-400/20 text-amber-200 shadow-[inset_0_0_0_1px_rgba(232,181,75,0.35)]'
                      : 'bg-white/[0.04] text-white/50 hover:bg-white/10 hover:text-white/80'
                  }`}
                >
                  {t(`game.${g.key}.tag`)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* أفضل نتيجة شخصية مقابل الترتيب بين كل اللاعبين */}
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-center gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] px-3 py-2.5">
          <UserRound className="h-4 w-4 shrink-0 text-amber-300" />
          <div className="min-w-0">
            <div className="text-[10px] text-amber-200/70">{t('lb.myBest')}</div>
            <div className="font-display text-lg leading-tight text-amber-100">
              {bestShown > 0 ? bestShown : t('lb.noPersonal')}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
          <Globe2 className="h-4 w-4 shrink-0 text-cyan-300/80" />
          <div className="min-w-0">
            <div className="text-[10px] text-white/40">{t('lb.rank')}</div>
            <div className="font-display text-lg leading-tight text-white/85">
              {myRank > 0 ? t('lb.myRank', { n: myRank }) : t('lb.notRanked')}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-white/50">
        <UserRound className="mt-0.5 h-3 w-3 shrink-0 text-amber-300/60" />
        {signedIn ? t('lb.identity.user', { name: myName }) : t('lb.identity.guest')}
      </p>

      {loading && top.length === 0 ? (
        <p className="mt-4 text-[12px] text-white/40">{t('lb.loading')}</p>
      ) : top.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-white/[0.08] bg-black/20 p-4 text-[12px] leading-relaxed text-white/45">
          {t('lb.empty')}
        </p>
      ) : (
        <>
          {!compact && <Podium rows={top.slice(0, 3)} playerKey={playerKey} myName={myName} t={t} />}
          <div className="mt-4 mb-1 text-[10px] tracking-widest text-white/40">{t('lb.top10')}</div>
          <ul className="divide-y divide-white/[0.06]">
            {top.map((r, i) =>
              !compact && i < 3 ? null : (
                <Row key={r.id} row={r} rank={i + 1} mine={isMyRow(r, playerKey, myName)} t={t} />
              ),
            )}
          </ul>
          {mine.length > 0 && !myRowShown && (
            <div className="mt-2 border-t border-dashed border-amber-400/30 pt-2">
              <Row row={mine[0]} rank={myRank} mine t={t} />
            </div>
          )}
        </>
      )}

      <p className="mt-3 flex items-center gap-1.5 text-[11px] leading-relaxed text-white/45">
        <Send className="h-3 w-3 shrink-0" />
        {t('lb.note')}
      </p>
    </div>
  )
}

/** منصة التتويج لأول ثلاثة: الثاني يميناً والأول في الوسط والثالث يساراً */
const PODIUM = [
  { rank: 1, h: 'h-24', box: 'border-amber-300/60 bg-gradient-to-b from-amber-300/25 to-amber-500/5', badge: 'bg-amber-400 text-[#20160a]' },
  { rank: 2, h: 'h-16', box: 'border-white/40 bg-gradient-to-b from-white/15 to-white/[0.02]', badge: 'bg-white/85 text-[#20160a]' },
  { rank: 3, h: 'h-12', box: 'border-amber-700/60 bg-gradient-to-b from-amber-700/30 to-amber-900/5', badge: 'bg-amber-700 text-amber-50' },
]

function Podium({ rows, playerKey, myName, t }) {
  if (!rows.length) return null
  const order = [1, 0, 2] // الثاني، الأول، الثالث
  return (
    <div className="mt-4 grid grid-cols-3 items-end gap-2">
      {order.map((idx) => {
        const r = rows[idx]
        const p = PODIUM[idx]
        if (!r) return <div key={idx} />
        const mine = isMyRow(r, playerKey, myName)
        return (
          <div key={r.id} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
            {idx === 0 && <Trophy className="h-5 w-5 text-amber-300" />}
            <div className="w-full min-w-0 truncate text-[12.5px] text-white/85">
              {r.name || t('lb.anonymous')}
              {mine && <span className="ms-1 text-[10px] text-amber-200">({t('lb.you')})</span>}
            </div>
            <div className="font-display text-lg leading-none text-amber-200">{r.score}</div>
            <div className={`grid w-full place-items-start justify-center rounded-t-2xl border border-b-0 pt-2 ${p.h} ${p.box}`}>
              <span className={`grid h-7 w-7 place-items-center rounded-full text-[12px] font-bold ${p.badge}`}>{p.rank}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Row({ row, rank, mine, t }) {
  return (
    <li className={`flex items-center gap-3 py-2.5 ${mine ? '-mx-2 rounded-xl bg-amber-400/[0.08] px-2' : ''}`}>
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[11px] font-bold ${
          rank === 1
            ? 'bg-amber-400 text-[#20160a]'
            : rank === 2
              ? 'bg-white/80 text-[#20160a]'
              : rank === 3
                ? 'bg-amber-700/70 text-amber-100'
                : 'bg-white/[0.06] text-white/50'
        }`}
      >
        {rank <= 3 ? <Medal className="h-3.5 w-3.5" /> : rank}
      </span>
      <span className="min-w-0 flex-1 truncate text-[13px] text-white/80">
        {row.name || t('lb.anonymous')}
        {mine && (
          <span className="ms-1.5 rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[9px] text-amber-200">
            {t('lb.you')}
          </span>
        )}
      </span>
      <span className="text-[11px] text-white/45">{row.at}</span>
      <span className="font-display text-base text-amber-200">{row.score}</span>
    </li>
  )
}
