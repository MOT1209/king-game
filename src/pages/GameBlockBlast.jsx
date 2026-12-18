import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { db } from '../lib/db'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { usePageMeta } from '../hooks/usePageMeta'
import { submitScore, ensurePlayerName, MAX_SCORE } from '../hooks/useLeaderboard'

const GAME_URL = `${import.meta.env.BASE_URL || '/'}games/blockblast/index.html`
const GAME_ID = 'blockblast'

/** بلوك بلاست — لعبة ألغاز 8×8 تعمل داخل الموقع بإطار كامل الشاشة. */
export default function GameBlockBlast() {
  const { t, lang } = useI18n()
  const title = gameTitleIn(GAME_ID, lang)
  const frameRef = useRef(null)
  const [flash, setFlash] = useState('')

  usePageMeta({
    title: `${title} | King Game`,
    description: t('game.blockblast.sub'),
    full: true,
  })

  /* نتيجة الجولة من داخل الإطار: تُحفظ كأفضل نتيجة وتُرسل إلى لوحة الصدارة */
  useEffect(() => {
    const onMsg = async (e) => {
      const frame = frameRef.current
      if (!frame || e.source !== frame.contentWindow) return
      const d = e.data
      if (!d || typeof d !== 'object' || d.channel !== 'king') return
      if (d.type !== 'gameover' && d.type !== 'score') return
      const n = Math.round(Number(d.score) || 0)
      if (!Number.isFinite(n) || n <= 0 || n > MAX_SCORE) return
      try {
        const prev = await db.get('scores', GAME_ID).catch(() => null)
        const prevBest = Number(prev && prev.best) || 0
        if (n <= prevBest) return
        const name = ensurePlayerName()
        await db.upsert('scores', { game: GAME_ID, name, best: n }, GAME_ID)
        await submitScore(GAME_ID, n, name)
        setFlash(t('play.scoreSaved'))
      } catch {
        /* ignore */
      }
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [t])

  useEffect(() => {
    if (!flash) return
    const timer = setTimeout(() => setFlash(''), 2600)
    return () => clearTimeout(timer)
  }, [flash])

  return (
    <div className="fixed inset-0 bg-[#0d1117]">
      <iframe
        ref={frameRef}
        src={GAME_URL}
        title={title}
        className="h-full w-full border-0"
        allow="autoplay; fullscreen"
      />
      <Link
        to="/"
        aria-label={t('moto.back')}
        className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-black/45 text-white/70 backdrop-blur transition hover:bg-black/70 hover:text-white"
      >
        <Home className="h-4 w-4" />
      </Link>
      {flash && (
        <div className="pointer-events-none absolute inset-x-4 bottom-6 z-20 mx-auto max-w-xs rounded-2xl border border-amber-400/30 bg-[#0A2A34]/95 px-4 py-2.5 text-center text-[12px] text-amber-100 shadow-2xl">
          {flash}
        </div>
      )}
    </div>
  )
}
