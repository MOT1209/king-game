import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { usePageMeta } from '../hooks/usePageMeta'
import { useFrameScore } from '../hooks/useFrameScore'
import { useFrameSave } from '../hooks/useCloudSave'
import SaveStatus from './SaveStatus'

/** لعبة HTML مستقلة من public/games تعمل داخل الموقع بإطار كامل الشاشة. */
export default function EmbeddedGame({ id, path, background, statusClass = 'left-3 top-3' }) {
  const { t, lang } = useI18n()
  const title = gameTitleIn(id, lang)
  const frameRef = useRef(null)
  const flash = useFrameScore(frameRef, id)
  // اللعبة تُفتح بعد أن يوضع حفظ اللاعب في مكانه على الجهاز
  const cloud = useFrameSave(id)

  usePageMeta({
    title: `${title} | King Game`,
    description: t(`game.${id}.sub`),
    full: true,
  })

  return (
    <div className="fixed inset-0" style={{ background }}>
      {cloud.mounted && <iframe
        ref={frameRef}
        src={`${import.meta.env.BASE_URL || '/'}games/${path}`}
        title={title}
        className="h-full w-full border-0"
        allow="autoplay; fullscreen"
      />}
      <SaveStatus cloud={cloud} className={`absolute z-10 ${statusClass}`} />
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
