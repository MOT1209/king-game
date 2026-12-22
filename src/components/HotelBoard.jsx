import { useEffect, useState } from 'react'
import { Trophy, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { fetchHotelBoard } from '../lib/hotelCloud'

/** "m:ss" for the fastest-floor-1 board, "$1,234" for earnings. */
export function formatBoardValue(metric, value) {
  if (metric === 'speed') return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`
  return `$${Number(value).toLocaleString('en-US')}`
}

/** A trophy button on the hotel page that opens the top 10 of both boards and the player's own rank. */
export default function HotelBoard() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('earned')
  const [board, setBoard] = useState(undefined) // undefined: loading, null: failed

  useEffect(() => {
    if (!open) return undefined
    let alive = true
    setBoard(undefined)
    fetchHotelBoard().then((b) => alive && setBoard(b))
    return () => {
      alive = false
    }
  }, [open])

  const rows = board?.[tab] || []
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label={t('hotel.board.title')}
        className="absolute bottom-3 left-3 z-10 grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-black/45 text-amber-200 backdrop-blur transition hover:bg-black/70"
      >
        <Trophy className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-black/60 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#14101f] p-4 text-white" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <div className="font-display text-lg text-amber-200">{t('hotel.board.title')}</div>
              <button onClick={() => setOpen(false)} aria-label={t('hotel.board.close')} className="text-white/60 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mb-3 grid grid-cols-2 gap-2">
              {['earned', 'speed'].map((k) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={`rounded-lg px-2 py-2 text-[13px] font-bold ${tab === k ? 'bg-amber-400/25 text-amber-100' : 'bg-white/5 text-white/60'}`}
                >
                  {t(`hotel.board.${k}`)}
                </button>
              ))}
            </div>
            {board === undefined && <div className="py-6 text-center text-[13px] text-white/60">…</div>}
            {board === null && <div className="py-6 text-center text-[13px] text-white/60">{t('hotel.board.error')}</div>}
            {board && rows.length === 0 && <div className="py-6 text-center text-[13px] text-white/60">{t('hotel.board.empty')}</div>}
            <ol className="space-y-1">
              {rows.map((r) => (
                <li key={r.rank} className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-[13px] ${r.you ? 'bg-amber-400/20 text-amber-100' : 'bg-white/5'}`}>
                  <span className="truncate">
                    #{r.rank} {r.name}
                  </span>
                  <span dir="ltr" className="font-mono">
                    {formatBoardValue(tab, r.value)}
                  </span>
                </li>
              ))}
            </ol>
            {board && (
              <div className="mt-3 text-center text-[12px] text-white/70">
                {!board.signedIn ? t('hotel.board.signIn') : board.me?.[tab] ? t('hotel.board.rank', { n: board.me[tab] }) : ''}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
