/**
 * مركز التنبيهات — قرارات المراجعة على ألعاب المطوّر.
 * لا يحتاج جدولاً جديداً: يقرأ حالة ألعاب المستخدم ويقارن وقت المراجعة
 * بآخر لحظة فتح فيها المركز (محفوظة على الجهاز).
 */
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Bell, Check, CheckCircle2, XCircle, AlertTriangle, X, Swords } from 'lucide-react'
import { useLiveShared } from '../lib/useLive'
import { useI18n } from '../i18n'
import { reviewText } from '../../shared/reviewReasons.js'
import { useMyBoards } from '../hooks/useMyBoards'
import { useLiveTick } from '../hooks/useLeaderboard'
import { rankDrops } from '../lib/badges'
import { gameText } from '../site'

// «كُسر رقمك»: لقطة ترتيبي في كل لعبة على الجهاز، وتنبيه حين ينزل ترتيب كنت فيه ضمن الثلاثة الأوائل.
const SNAP_KEY = 'king:rankSnap'
const EVENTS_KEY = 'king:rankEvents'
function readJson(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key) || 'null')
    return v === null ? fallback : v
  } catch {
    return fallback
  }
}
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* التخزين معطّل */
  }
}

const SEEN_KEY = 'king:decisionsSeenAt'

const STATUS = {
  approved: { key: 'notif.approved', Icon: CheckCircle2, cls: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200' },
  rejected: { key: 'notif.rejected', Icon: XCircle, cls: 'border-rose-400/30 bg-rose-400/10 text-rose-200' },
  held: { key: 'notif.held', Icon: AlertTriangle, cls: 'border-amber-400/30 bg-amber-400/10 text-amber-100' },
  needs_changes: { key: 'notif.changes', Icon: AlertTriangle, cls: 'border-orange-400/30 bg-orange-400/10 text-orange-200' },
}

// لعبة أوقفها وكيل المراجعة: تنبيه لصاحبها وللمراجعين
const metaOf = (r) => STATUS[r.status === 'pending' && r.agent?.decision === 'hold' ? 'held' : r.status]

function readSeen() {
  try {
    return localStorage.getItem(SEEN_KEY) || ''
  } catch {
    return ''
  }
}

export default function NotificationsBell({ className = '' }) {
  const { t, lang } = useI18n()
  const { data } = useLiveShared('community', { order: '-reviewedAt' })
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(readSeen)

  const decisions = useMemo(
    () =>
      (data || [])
        .filter((r) => r && r.id && r.reviewedAt && metaOf(r))
        .sort((a, b) => String(b.reviewedAt).localeCompare(String(a.reviewedAt)))
        .slice(0, 12),
    [data],
  )

  // كل 3 دقائق والصفحة ظاهرة
  const tick = useLiveTick(180000)
  const { boards, loading, isMine, ownerOf, library } = useMyBoards(tick, 30)
  const [drops, setDrops] = useState(() => readJson(EVENTS_KEY, []))
  useEffect(() => {
    if (loading || !boards || !Object.keys(boards).length) return
    const prev = readJson(SNAP_KEY, null)
    const { events, snapshot } = rankDrops(prev, boards, isMine, ownerOf)
    writeJson(SNAP_KEY, snapshot)
    if (!events.length) return
    const at = new Date().toISOString()
    setDrops((old) => {
      const next = [...events.map((e) => ({ ...e, at })), ...(Array.isArray(old) ? old : [])].slice(0, 15)
      writeJson(EVENTS_KEY, next)
      return next
    })
  }, [boards, loading, isMine, ownerOf])
  const gameTitle = (key) => {
    const g = library.find((x) => x.key === key)
    return g ? gameText(t, g) : key
  }

  const unread =
    decisions.filter((r) => String(r.reviewedAt) > seen).length +
    (Array.isArray(drops) ? drops.filter((e) => String(e.at) > seen).length : 0)

  function markSeen() {
    const now = new Date().toISOString()
    try {
      localStorage.setItem(SEEN_KEY, now)
    } catch {
      /* التخزين معطّل — يبقى العدّاد ظاهراً */
    }
    setSeen(now)
  }

  function openPanel() {
    setOpen(true)
    if (unread > 0) markSeen()
  }

  return (
    <>
      <button
        onClick={openPanel}
        aria-label={t('notif.aria', { n: unread })}
        className={
          className ||
          'pad-btn relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:text-white'
        }
      >
        <Bell className="h-[18px] w-[18px]" />
        {unread > 0 && (
          <span className="absolute -end-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-[#20160a]">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 md:items-center md:p-6"
            style={{ height: 'var(--visual-height, 100dvh)' }}
            onClick={() => setOpen(false)}
          >
            <div
              className="w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0A2A34] p-5 md:rounded-3xl"
              style={{ maxHeight: 'calc(var(--visual-height, 100dvh) - 2rem)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg text-white/95">{t('notif.title')}</h2>
                <button
                  onClick={() => setOpen(false)}
                  aria-label={t('play.exit')}
                  className="pad-btn grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/60"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {Array.isArray(drops) && drops.length > 0 && (
                <div className="mt-3 space-y-2">
                  {drops.map((e, i) => (
                    <Link
                      key={e.game + e.at + i}
                      to={(library.find((x) => x.key === e.game) || {}).to || '/'}
                      onClick={() => setOpen(false)}
                      className="flex items-start gap-2.5 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-3 text-amber-100"
                    >
                      <Swords className="mt-0.5 h-4 w-4 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12.5px] font-bold">
                          {e.by ? t('notif.passedBy', { name: e.by }) : t('notif.passed')}
                        </div>
                        <div className="truncate text-[11.5px] opacity-80">
                          {t('notif.rankDrop', { game: gameTitle(e.game), from: e.from, to: e.to })}
                        </div>
                        <div className="mt-1 text-[10px] opacity-55">{String(e.at).slice(0, 10)} · {t('notif.reclaim')}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {decisions.length === 0 && !(Array.isArray(drops) && drops.length) ? (
                <p className="mt-6 text-center text-[12.5px] leading-relaxed text-white/45">{t('notif.empty')}</p>
              ) : (
                <div className="mt-3 space-y-2">
                  {decisions.map((r) => {
                    const meta = metaOf(r)
                    const Icon = meta.Icon
                    return (
                      <div key={r.id} className={`flex items-start gap-2.5 rounded-2xl border p-3 ${meta.cls}`}>
                        <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[12.5px] font-bold">{t(meta.key)}</div>
                          <div className="truncate text-[11.5px] opacity-80">{r.name}</div>
                          {r.status !== 'approved' && reviewText(r, lang) && (
                            <p className="mt-1 line-clamp-2 text-[11px] opacity-70">{reviewText(r, lang)}</p>
                          )}
                          <div className="mt-1 text-[10px] opacity-55">
                            {String(r.reviewedAt).slice(0, 10)}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <Link
                  to="/dev"
                  onClick={() => setOpen(false)}
                  className="pad-btn flex-1 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-2.5 text-center text-sm font-bold text-[#20160a]"
                >
                  {t('notif.open')}
                </Link>
                <button
                  onClick={markSeen}
                  className="pad-btn flex-1 rounded-2xl border border-white/15 bg-white/5 py-2.5 text-sm text-white/70"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4" />
                    {t('notif.markAll')}
                  </span>
                </button>
              </div>
            </div>
          </div>,
          document.getElementById('app-shell') || document.body,
        )}
    </>
  )
}
