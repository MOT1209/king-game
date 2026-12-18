import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { usePageMeta } from '../hooks/usePageMeta'

const GAME_URL = `${import.meta.env.BASE_URL || '/'}games/paper2/index.html`

/** King Territory — اللعبة ملفات HTML مبنية تُشغَّل داخل الموقع بإطار كامل الشاشة. */
export default function GamePaper2() {
  const { t, lang } = useI18n()
  const title = gameTitleIn('paper2', lang)

  usePageMeta({
    title: `${title} | King Game`,
    description: t('game.paper2.sub'),
    full: true,
  })

  return (
    <div className="fixed inset-0 bg-[#1a1a2e]">
      <iframe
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
    </div>
  )
}
