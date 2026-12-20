import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Loader2, Maximize2, ExternalLink, RotateCcw } from 'lucide-react'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { gameTitleIn } from '../site'
import { db } from '../lib/db'
import { submitScore, ensurePlayerName, MAX_SCORE } from '../hooks/useLeaderboard'

const MODES = ['survival', 'creative']
const DIFFICULTIES = ['peaceful', 'easy', 'normal', 'hard']

export default function GameMine() {
  const { t, lang } = useI18n()
  const { pathname } = useLocation()
  // نفس المحرك يخدم بطاقتين في المكتبة: المنجم وKing Craft
  const gkey = pathname.startsWith('/play/kingcraft') ? 'kingcraft' : 'minecraft'
  // اسم اللعبة من كتالوج الخادم (بثلاث لغات)
  const title = gameTitleIn(gkey, lang) || gkey
  const wrapRef = useRef(null)
  const frameRef = useRef(null)
  const fatalRef = useRef(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [mode, setMode] = useState('survival')
  const [difficulty, setDifficulty] = useState('normal')
  const [nonce, setNonce] = useState(0)
  const [flash, setFlash] = useState('')

  usePageMeta({
    title: `${title} | King Game`,
    description: t(`game.${gkey}.sub`),
    full: true,
  })

  const base = import.meta.env.BASE_URL || '/'
  const src = `${base}games/kingcraft/index.html?mode=${
    mode === 'creative' ? 'creative' : 'survival'
  }&difficulty=${difficulty}&v=${nonce}`

  // If the iframe never fires onLoad (offline / blocked asset) show a retry
  // instead of an endless loader. 15s is enough for the ~700KB three.js build.
  useEffect(() => {
    fatalRef.current = false
    setFailed(false)
    const timer = window.setTimeout(() => {
      setReady((wasReady) => {
        if (!wasReady) setFailed(true)
        return wasReady
      })
    }, 15000)
    return () => window.clearTimeout(timer)
  }, [src])

  // جسر King Craft: اللعبة تنادي ready/error داخل الإطار، وترسل النقاط عند الموت.
  useEffect(() => {
    const onMessage = (e) => {
      const frame = frameRef.current
      if (!frame || e.source !== frame.contentWindow) return
      const d = e.data
      if (!d || d.source !== 'kingcraft') return
      if (d.channel === 'king' && (d.type === 'gameover' || d.type === 'score')) {
        const n = Math.round(Number(d.score) || 0)
        if (!Number.isFinite(n) || n <= 0 || n > MAX_SCORE) return
        void (async () => {
          try {
            const prev = await db.get('scores', gkey).catch(() => null)
            const prevBest = Number(prev && prev.best) || 0
            if (n <= prevBest) return
            const name = ensurePlayerName()
            await db.upsert('scores', { game: gkey, name, best: n }, gkey)
            await submitScore(gkey, n, name)
            setFlash(t('play.scoreSaved'))
          } catch {
            /* ignore */
          }
        })()
        return
      }
      if (d.type === 'ready') {
        fatalRef.current = false
        setReady(true)
        setFailed(false)
      } else if (d.type === 'error') {
        // فشل إقلاع حقيقي: لا نسمح لـonLoad المتأخر بنفيه
        fatalRef.current = true
        setFailed(true)
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [gkey, t])

  useEffect(() => {
    if (!flash) return
    const timer = setTimeout(() => setFlash(''), 2600)
    return () => clearTimeout(timer)
  }, [flash])

  // إعدادات العالم تُقرأ من الرابط أيضًا، والرسالة تُبقي القناة مفتوحة للتوسّع لاحقًا.
  const sendInit = useCallback(() => {
    frameRef.current?.contentWindow?.postMessage(
      { source: 'kinggame', type: 'init', mode, difficulty },
      '*',
    )
  }, [mode, difficulty])

  const switchWorld = useCallback(
    (next, kind) => {
      const current = kind === 'mode' ? mode : difficulty
      if (next === current) return
      // World is rebuilt inside the iframe — unsaved progress is lost.
      if (ready && !window.confirm(t('mine.switchWarn'))) return
      setReady(false)
      setFailed(false)
      if (kind === 'mode') setMode(next)
      else setDifficulty(next)
    },
    [mode, difficulty, ready, t],
  )

  const retry = useCallback(() => {
    setReady(false)
    setFailed(false)
    setNonce((n) => n + 1)
  }, [])

  const goFull = () => {
    const el = wrapRef.current
    if (!el) return
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {})
  }

  return (
    <div ref={wrapRef} className="fixed inset-0 flex flex-col overflow-hidden bg-[#0b0f14]">
      {/* الشريط في مسار الصفحة فوق الإطار، لا يغطي أي زر داخل اللعبة */}
      {/* على الهاتف بالوضع الأفقي يُخفى الشريط لتأخذ اللعبة الشاشة كلها، ويبقى زر رجوع صغير */}
      <header className="relative z-20 flex shrink-0 items-center gap-2 border-b border-white/10 bg-[#082731] px-2 py-1.5 pt-[calc(env(safe-area-inset-top,0px)_+_0.375rem)] [@media(orientation:landscape)_and_(max-height:500px)]:hidden">
        <Link
          to="/"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-black/45 text-white/85 transition hover:bg-black/70"
          aria-label={t('mine.back')}
        >
          <ArrowRight className="h-4 w-4 ltr:rotate-180" />
        </Link>
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-1">
          <div className="flex items-center gap-1 rounded-xl border border-white/15 bg-black/40 p-1">
            {MODES.map((m) => (
              <button
                key={m}
                onClick={() => switchWorld(m, 'mode')}
                aria-pressed={mode === m}
                className={`rounded-lg px-2.5 py-1 text-[12px] font-bold transition ${
                  mode === m ? 'bg-emerald-400/25 text-emerald-100' : 'text-white/55 hover:text-white/85'
                }`}
              >
                {t(`mine.mode.${m}`)}
              </button>
            ))}
          </div>
          {mode === 'survival' && (
            <div className="flex items-center gap-1 rounded-xl border border-white/15 bg-black/40 p-1">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => switchWorld(d, 'difficulty')}
                  aria-pressed={difficulty === d}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    difficulty === d ? 'bg-amber-400/25 text-amber-100' : 'text-white/55 hover:text-white/85'
                  }`}
                >
                  {t(`mine.difficulty.${d}`)}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-black/45 text-white/85 transition hover:bg-black/70"
            aria-label={t('mine.openNew')}
          >
            <ExternalLink className="h-4 w-4" />
          </a>
          <button
            onClick={goFull}
            className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-black/45 text-white/85 transition hover:bg-black/70"
            aria-label={t('mine.fullscreen')}
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        <Link
          to="/"
          className="absolute left-[calc(env(safe-area-inset-left,0px)_+_0.5rem)] top-[calc(env(safe-area-inset-top,0px)_+_0.5rem)] z-20 hidden h-9 w-9 place-items-center rounded-md border border-white/40 bg-black/35 text-white/85 [@media(orientation:landscape)_and_(max-height:500px)]:grid"
          aria-label={t('mine.back')}
        >
          <ArrowRight className="h-4 w-4 ltr:rotate-180" />
        </Link>
        <iframe
          key={src}
          ref={frameRef}
          title={title}
          src={src}
          onLoad={() => {
            if (!fatalRef.current) {
              setReady(true)
              setFailed(false)
            }
            sendInit()
          }}
          onError={() => setFailed(true)}
          allow="fullscreen; pointer-lock; autoplay"
          allowFullScreen
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />

        {flash && (
          <div className="pointer-events-none absolute inset-x-4 bottom-6 z-20 mx-auto max-w-xs rounded-2xl border border-amber-400/30 bg-[#0A2A34]/95 px-4 py-2.5 text-center text-[12px] text-amber-100 shadow-2xl">
            {flash}
          </div>
        )}

        {(!ready || failed) && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-[#0b0f14]">
          <div className="flex max-w-xs flex-col items-center gap-3 px-6 text-center text-white/70">
            {!failed ? (
              <>
                <Loader2 className="h-7 w-7 animate-spin text-emerald-300" />
                <div className="font-display text-lg text-emerald-200">{t('mine.loading.title')}</div>
                <div className="text-[11px] text-white/40">{t('mine.loading.sub')}</div>
              </>
            ) : (
              <>
                <div className="text-[13px] leading-relaxed text-white/70">{t('mine.loadFail')}</div>
                <button
                  onClick={retry}
                  className="flex items-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-400/15 px-4 py-2 text-[13px] font-bold text-emerald-100 transition hover:bg-emerald-400/25"
                >
                  <RotateCcw className="h-4 w-4" />
                  {t('mine.retry')}
                </button>
              </>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  )
}
