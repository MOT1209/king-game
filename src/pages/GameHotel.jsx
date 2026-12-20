import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Home, Loader2, RotateCcw } from 'lucide-react'
import { useI18n } from '../i18n'
import { gameTitleIn } from '../site'
import { usePageMeta } from '../hooks/usePageMeta'
import { createHotelBridge } from '../lib/hotelCloud'
import HotelBoard from '../components/HotelBoard'

const GAME_ID = 'hotel'
const GAME_URL = `${import.meta.env.BASE_URL || '/'}games/hotel/index.html`

/** فندق الملك — لعبة Godot تُشغَّل داخل إطار كامل الشاشة. */
export default function GameHotel() {
  const { t, lang } = useI18n()
  const title = gameTitleIn(GAME_ID, lang)
  const frameRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [nonce, setNonce] = useState(0)

  usePageMeta({
    title: `${title} | King Game`,
    description: t('game.hotel.sub'),
    full: true,
  })

  // الحفظ السحابي: اللعبة تطلب حفظ الحساب عبر postMessage وترسل تقدّمها (للمسجّلين فقط).
  useEffect(() => {
    const onMessage = createHotelBridge(() => frameRef.current?.contentWindow)
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  // الحزمة الأولى (wasm + pck) كبيرة نسبيًا: نعطيها وقتًا كافيًا قبل إظهار رسالة الفشل.
  useEffect(() => {
    setFailed(false)
    const timer = window.setTimeout(() => {
      setReady((was) => {
        if (!was) setFailed(true)
        return was
      })
    }, 45000)
    return () => window.clearTimeout(timer)
  }, [nonce])

  return (
    <div className="fixed inset-0 bg-[#0b0f14]">
      <iframe
        key={nonce}
        ref={frameRef}
        src={`${GAME_URL}?v=${nonce}`}
        title={title}
        className="h-full w-full border-0"
        allow="autoplay; fullscreen; gamepad"
        allowFullScreen
        onLoad={() => {
          setReady(true)
          setFailed(false)
          frameRef.current?.focus()
        }}
        onError={() => setFailed(true)}
      />
      <Link
        to="/"
        aria-label={t('moto.back')}
        className="absolute left-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-black/45 text-white/70 backdrop-blur transition hover:bg-black/70 hover:text-white"
      >
        <Home className="h-4 w-4" />
      </Link>
      <HotelBoard />
      {!ready && !failed && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center bg-[#0b0f14]">
          <div className="flex flex-col items-center gap-3 text-center text-white/70">
            <Loader2 className="h-7 w-7 animate-spin text-amber-300" />
            <div className="font-display text-lg text-amber-200">{t('mine.loading.title')}</div>
          </div>
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 grid place-items-center bg-[#0b0f14]">
          <div className="flex max-w-xs flex-col items-center gap-3 px-6 text-center">
            <div className="text-[13px] leading-relaxed text-white/70">{t('mine.loadFail')}</div>
            <button
              onClick={() => {
                setReady(false)
                setFailed(false)
                setNonce((n) => n + 1)
              }}
              className="flex items-center gap-2 rounded-xl border border-amber-300/30 bg-amber-400/15 px-4 py-2 text-[13px] font-bold text-amber-100 transition hover:bg-amber-400/25"
            >
              <RotateCcw className="h-4 w-4" />
              {t('mine.retry')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
