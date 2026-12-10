import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, ExternalLink, Loader2, Trophy, Plug, PlugZap, AlertTriangle, Flag, X, Check } from 'lucide-react'
import { db } from '../lib/db'
import { auth } from '../lib/auth'
import { engineLabel, withSandboxShims } from '../kingSdk'
import { useI18n } from '../i18n'
import { submitScore, ensurePlayerName } from '../hooks/useLeaderboard'
import { bumpPlayCount } from '../lib/backend'

// سقف النتيجة: يمنع لعبة مرسلة من كتابة رقم فلكي في لوحة الصدارة.
const MAX_SCORE = 1000000
// سياسة الإطار: لعبة الرابط تُعزل مع أصلها الخاص؛ ولعبة الملف المضمّنة تعمل
// بدون allow-same-origin فلا تصل إلى جلسة اللاعب أو بيانات المنصة إطلاقاً.
const SANDBOX_BASE =
  'allow-scripts allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-modals allow-forms allow-downloads allow-orientation-lock'
const SANDBOX_URL = SANDBOX_BASE + ' allow-same-origin'
// A game hosted on this site's own origin would escape the sandbox with allow-same-origin
// (it could read the player's session), so it never gets that flag.
function isOwnOrigin(url) {
  try {
    return new URL(url, window.location.href).origin === window.location.origin
  } catch {
    return true
  }
}

/**
 * مشغّل ألعاب المطورين — يعرض اللعبة داخل إطار محمي،
 * ويستمع لرسائل King SDK (جاهزية، نتيجة، حفظ، خروج).
 */
export default function Play() {
  const { t } = useI18n()
  const { id } = useParams()
  const navigate = useNavigate()

  const [game, setGame] = useState(null)
  const [phase, setPhase] = useState('loading') // loading | ready | error
  const [doc, setDoc] = useState('')
  const [useSrc, setUseSrc] = useState(false)
  const [sdk, setSdk] = useState('waiting') // waiting | on | off
  const [best, setBest] = useState(0)
  const [flash, setFlash] = useState('')
  const [attempt, setAttempt] = useState(0)
  const location = useLocation()
  const [reportOpen, setReportOpen] = useState(Boolean(location.state && location.state.report))
  const [reportReason, setReportReason] = useState('broken')
  const [reportState, setReportState] = useState('idle') // idle | busy | sent | error

  const frameRef = useRef(null)
  const gameRef = useRef(null)
  const lastScoreAt = useRef(0)

  /* تحميل بيانات اللعبة + محتوى الملف إن وُجد */
  useEffect(() => {
    let alive = true
    setPhase('loading')
    ;(async () => {
      try {
        const g = await db.getShared('library', id).catch(() => null)
        if (!alive) return
        if (!g) {
          setPhase('error')
          return
        }
        setGame(g)
        gameRef.current = g

        db.incrementShared('library', id, 'plays').catch(() => {})
        // رمز جلسة لعب من الخادم: بدونه تُرفض نتيجة اللعبة في لوحة الصدارة العامة
        bumpPlayCount('g:' + id).catch(() => {})
        db.get('scores', 'g:' + id)
          .then((row) => {
            if (alive) setBest(Number(row && row.best) || 0)
          })
          .catch(() => {})

        if (g.htmlUrl) {
          try {
            const res = await fetch(g.htmlUrl)
            if (!res.ok) throw new Error('bad response')
            const text = await res.text()
            if (!alive) return
            if (!text || text.length < 40) throw new Error('empty')
            setDoc(withSandboxShims(text))
            setUseSrc(false)
          } catch {
            if (!alive) return
            setUseSrc(true)
          }
        } else {
          setUseSrc(true)
        }
        if (alive) setPhase('ready')
      } catch {
        if (alive) setPhase('error')
      }
    })()
    return () => {
      alive = false
    }
  }, [id, attempt])

  /* مراقبة جاهزية SDK */
  useEffect(() => {
    if (phase !== 'ready') return
    const timer = setTimeout(() => setSdk((s) => (s === 'waiting' ? 'off' : s)), 6000)
    return () => clearTimeout(timer)
  }, [phase])

  /* رسائل King SDK من داخل اللعبة */
  useEffect(() => {
    if (phase !== 'ready') return

    const reply = (msg) => {
      const frame = frameRef.current
      if (!frame || !frame.contentWindow) return
      try {
        frame.contentWindow.postMessage(msg, '*')
      } catch {
        /* ignore */
      }
    }

    const persistScore = async (value) => {
      const n = Math.max(0, Math.round(Number(value) || 0))
      if (!Number.isFinite(n) || n > MAX_SCORE) return
      const key = 'g:' + id
      try {
        const prev = await db.get('scores', key).catch(() => null)
        const top = Math.max(Number(prev && prev.best) || 0, n)
        await db.upsert(
          'scores',
          { game: id, name: (gameRef.current && gameRef.current.name) || '', best: top },
          key,
        )
        setBest(top)
        // صفّ اللوحة العامة يحمل الاسم نفسه ومعرّف اللاعب الثابت — وإلا ظهر «بلا اسم».
        if (top > (Number(prev && prev.best) || 0)) submitScore(key, top, ensurePlayerName())
      } catch {
        /* ignore */
      }
    }

    // لا نثق إلا برسائل الإطار نفسه وبصيغة معروفة — أي رسالة أخرى تُهمَل.
    const TYPES = ['ready', 'score', 'gameover', 'toast', 'exit', 'save', 'load']

    const onMsg = async (e) => {
      const frame = frameRef.current
      if (!frame || e.source !== frame.contentWindow) return
      const d = e.data
      if (!d || typeof d !== 'object' || d.channel !== 'king') return
      if (!TYPES.includes(d.type)) return

      // النتيجة: رقم صحيح موجب ضمن السقف. تحديثات score أثناء اللعب تُخفَّض
      // وتيرتها (مرة كل ١٫٥ ثانية) لتوفير الكتابات، أما gameover فيُقبل دائماً
      // حتى لا تُفقد نتيجة الجولة الأخيرة.
      if (d.type === 'score' || d.type === 'gameover') {
        const n = Number(d.score)
        if (!Number.isFinite(n) || n < 0 || n > MAX_SCORE) return
        if (d.type === 'score') {
          const now = Date.now()
          if (now - lastScoreAt.current < 1500) return
          lastScoreAt.current = now
        }
      }

      switch (d.type) {
        case 'ready': {
          setSdk('on')
          const user = auth.getCurrentUser()
          reply({
            channel: 'king',
            type: 'hello',
            game: { id, name: (gameRef.current && gameRef.current.name) || '' },
            locale: document.documentElement.lang || 'ar',
            player: user
              ? { name: user.displayName || user.email || 'player', signedIn: true }
              : { name: 'guest', signedIn: false },
          })
          break
        }
        case 'score':
        case 'gameover':
          await persistScore(d.score)
          if (d.type === 'gameover') setFlash(t('play.scoreSaved'))
          break
        case 'toast':
          if (d.text) setFlash(String(d.text).slice(0, 120))
          break
        // حالات غير معروفة أعلاه تُهمَل قبل الوصول إلى هنا
        case 'exit':
          navigate('/')
          break
        case 'save': {
          try {
            await db.upsert('saves', { data: d.payload === undefined ? null : d.payload }, 'g:' + id)
            reply({ channel: 'king', type: 'save:ok', id: d.id })
          } catch {
            reply({ channel: 'king', type: 'save:ok', id: d.id })
          }
          break
        }
        case 'load': {
          let payload = null
          try {
            const row = await db.get('saves', 'g:' + id)
            payload = row ? row.data : null
          } catch {
            payload = null
          }
          reply({ channel: 'king', type: 'load:ok', id: d.id, payload })
          break
        }
        default:
          break
      }
    }

    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [phase, id, navigate, t])

  useEffect(() => {
    if (!flash) return
    const timer = setTimeout(() => setFlash(''), 2600)
    return () => clearTimeout(timer)
  }, [flash])

  async function sendReport() {
    if (!gameRef.current) return
    setReportState('busy')
    try {
      const label = t('play.report.' + reportReason)
      await db.insertShared('reports', {
        gameId: id,
        gameName: (gameRef.current && gameRef.current.name) || '',
        reason: reportReason,
        reasonText: label,
        status: 'open',
        at: new Date().toISOString(),
      }, undefined, { visibleTo: 'creator-and-admin' })
      setReportState('sent')
    } catch {
      setReportState('error')
    }
  }

  const externalUrl = game ? game.playUrl || game.htmlUrl || '' : ''

  return (
    <div className="flex h-full flex-col bg-[#07060f]">
      <header className="shrink-0 border-b border-white/10 bg-[#082731] pt-[env(safe-area-inset-top,0px)]">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-3 py-2">
          <button
            onClick={() => navigate('/')}
            className="pad-btn grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/75"
            aria-label={t('play.exit')}
          >
            <ArrowRight className="h-4 w-4 ltr:rotate-180" />
          </button>

          <div className="min-w-0 flex-1">
            {game ? (
              <Link
                to={'/game/' + id}
                className="block truncate font-display text-[15px] text-white/95 transition hover:text-amber-200"
              >
                {game.name}
              </Link>
            ) : (
              <div className="truncate font-display text-[15px] text-white/95">{t('play.loading')}</div>
            )}
            <div className="flex items-center gap-2 text-[10px] text-white/40">
              <span className="truncate">
                {game ? engineLabel(game.engine) : ''} {game && game.author ? `· ${game.author}` : ''}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={`hidden items-center gap-1 rounded-full border px-2 py-1 text-[10px] sm:flex ${
                sdk === 'on'
                  ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                  : sdk === 'off'
                    ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
                    : 'border-white/15 bg-white/5 text-white/45'
              }`}
              title={t('play.sdk.title')}
            >
              {sdk === 'on' ? <PlugZap className="h-3 w-3" /> : <Plug className="h-3 w-3" />}
              {sdk === 'on' ? t('play.sdk.on') : sdk === 'off' ? t('play.sdk.off') : t('play.sdk.waiting')}
            </span>
            <span className="flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-1 text-[10px] text-amber-200">
              <Trophy className="h-3 w-3" />
              {best}
            </span>
            <button
              onClick={() => {
                setReportOpen(true)
                setReportState('idle')
              }}
              className="pad-btn grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/60"
              aria-label={t('play.report')}
            >
              <Flag className="h-3.5 w-3.5" />
            </button>
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noreferrer"
                className="pad-btn grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70"
                aria-label={t('play.openNew')}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        {phase === 'loading' && (
          <div className="absolute inset-0 z-20 grid place-items-center bg-[#07060f]">
            <div className="flex flex-col items-center gap-3 text-white/50">
              <Loader2 className="h-7 w-7 animate-spin text-amber-300" />
              <span className="text-[13px]">{t('play.loading')}</span>
            </div>
          </div>
        )}

        {phase === 'error' && (
          <div className="absolute inset-0 z-20 grid place-items-center bg-[#07060f] px-6">
            <div className="panel max-w-sm rounded-3xl p-6 text-center">
              <AlertTriangle className="mx-auto h-7 w-7 text-amber-300" />
              <h2 className="mt-3 font-display text-lg text-white/95">{t('play.error.title')}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-white/55">{t('play.error.desc')}</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button
                  onClick={() => {
                    setPhase('loading')
                    setAttempt((n) => n + 1)
                  }}
                  className="pad-btn flex-1 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-2.5 text-sm font-bold text-[#20160a]"
                >
                  {t('play.retry')}
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="pad-btn flex-1 rounded-2xl border border-white/15 bg-white/5 py-2.5 text-sm text-white/70"
                >
                  {t('play.error.back')}
                </button>
              </div>
            </div>
          </div>
        )}

        {phase === 'ready' && game && (
          <iframe
            key={id + (useSrc ? ':src' : ':doc')}
            ref={frameRef}
            title={game.name || 'game'}
            src={useSrc ? externalUrl : undefined}
            srcDoc={useSrc ? undefined : doc}
            sandbox={useSrc && !isOwnOrigin(externalUrl) ? SANDBOX_URL : SANDBOX_BASE}
            allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope"
            allowFullScreen
            className="h-full w-full border-0 bg-black"
          />
        )}

        {flash && (
          <div className="pointer-events-none absolute inset-x-4 bottom-6 z-30 mx-auto max-w-xs rounded-2xl border border-amber-400/30 bg-[#0A2A34]/95 px-4 py-2.5 text-center text-[12px] text-amber-100 shadow-2xl">
            {flash}
          </div>
        )}
      </div>

      {reportOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 md:items-center md:p-6"
            style={{ height: 'var(--visual-height, 100dvh)' }}
            onClick={() => setReportOpen(false)}
          >
            <div
              className="w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0A2A34] p-5 md:rounded-3xl"
              style={{ maxHeight: 'calc(var(--visual-height, 100dvh) - 2rem)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg text-white/95">{t('play.report.title')}</h2>
                <button
                  onClick={() => setReportOpen(false)}
                  className="pad-btn grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/60"
                  aria-label={t('play.exit')}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {reportState === 'sent' ? (
                <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-[12px] text-emerald-200">
                  <Check className="h-4 w-4" />
                  {t('play.report.sent')}
                </div>
              ) : (
                <>
                  <div className="mt-3 space-y-1.5">
                    {['broken', 'content', 'rights', 'other'].map((r) => (
                      <button
                        key={r}
                        onClick={() => setReportReason(r)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-[12.5px] transition ${
                          reportReason === r
                            ? 'border-amber-400/50 bg-amber-400/10 text-amber-100'
                            : 'border-white/10 bg-white/[0.03] text-white/60 hover:bg-white/[0.06]'
                        }`}
                      >
                        {t('play.report.' + r)}
                        {reportReason === r && <Check className="h-3.5 w-3.5" />}
                      </button>
                    ))}
                  </div>
                  {reportState === 'error' && (
                    <p className="mt-2 text-[11px] text-rose-300">{t('play.report.send')}</p>
                  )}
                  <button
                    onClick={sendReport}
                    disabled={reportState === 'busy'}
                    className="pad-btn mt-4 w-full rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 py-3 text-sm font-bold text-[#20160a] disabled:opacity-60"
                  >
                    {t('play.report.send')}
                  </button>
                </>
              )}
            </div>
          </div>,
          document.getElementById('app-shell') || document.body,
        )}
    </div>
  )
}
