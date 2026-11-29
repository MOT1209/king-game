import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Pickaxe, Boxes, RefreshCw, Loader2, Crosshair } from 'lucide-react'
import GameCanvas3D from '../components/GameCanvas3D'
import GameTouchPad from '../components/GameTouchPad'
import { createMine3D, BLOCK_TYPES, PALETTE_TYPES } from '../game/mine3d'
import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'

const EMPTY_HUD = { inventory: {}, selected: 1, haveTarget: false, targetType: 0 }

export default function GameMine() {
  const { t } = useI18n()
  const gameRef = useRef(null)
  const toastTimer = useRef(null)
  const [ready, setReady] = useState(false)
  const [hud, setHud] = useState(EMPTY_HUD)
  const [toast, setToast] = useState('')
  const [padInput, setPadInput] = useState(null)

  usePageMeta({
    title: `${t('game.minecraft.title')} | King Game`,
    description: t('game.minecraft.sub'),
    full: true,
  })

  const flash = useCallback((msg) => {
    if (!msg) return
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 1500)
  }, [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  // لو تعذّر تشغيل 3D (جهاز قديم) يظهر سبب المشكلة بدل شاشة تحميل أبدية
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 8000)
    return () => window.clearTimeout(timer)
  }, [])

  const sync = useCallback(() => {
    const g = gameRef.current
    if (g) setHud(g.state())
  }, [])

  const blockName = useCallback(
    (type) => {
      const def = BLOCK_TYPES[type]
      return def ? t('block.' + def.key) : ''
    },
    [t],
  )

  const act = useCallback(
    (kind) => {
      const g = gameRef.current
      if (!g) return
      const res = kind === 'break' ? g.breakBlock() : g.placeBlock()
      if (res && res.code) {
        flash(t('mine.msg.' + res.code, { block: blockName(res.block) }))
      }
      sync()
    },
    [blockName, flash, sync, t],
  )

  const targetName = hud.targetType ? blockName(hud.targetType) : ''

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0d1420]">
      <GameCanvas3D
        setup={createMine3D}
        onReady={(game) => {
          gameRef.current = game
          setPadInput(game.input || null)
          setReady(true)
          setHud(game.state())
        }}
        onFrame={(s) => setHud(s)}
      />

      {/* شريط علوي */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3 pt-[calc(env(safe-area-inset-top,0px)_+_0.5rem)]">
        <Link
          to="/"
          className="pointer-events-auto grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-black/50 text-white/85 backdrop-blur transition hover:bg-black/70"
          aria-label={t('mine.back')}
        >
          <ArrowRight className="h-4 w-4 ltr:rotate-180" />
        </Link>
        <div className="pointer-events-none rounded-xl border border-emerald-300/25 bg-black/55 px-3 py-1 text-center backdrop-blur">
          <div className="font-display text-[15px] leading-tight text-emerald-200">{t('mine.title')}</div>
          <div className="text-[9px] tracking-wide text-white/40">
            {hud.haveTarget ? t('mine.sub.target', { name: targetName }) : t('mine.sub.aim')}
          </div>
        </div>
        <button
          onClick={() => {
            gameRef.current?.newWorld()
            flash(t('mine.newWorldDone'))
          }}
          className="pointer-events-auto grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-black/50 text-white/85 backdrop-blur transition hover:bg-black/70"
          aria-label={t('mine.newWorld')}
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </header>

      {/* لوحة الكتل — شبكة سطرين على الهاتف بدل التمرير الأفقي المخفي */}
      <div className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top,0px)_+_3.6rem)] z-20 px-3">
        <div className="pointer-events-auto mx-auto grid w-full max-w-md grid-cols-4 gap-1.5 min-[520px]:grid-cols-7">
          {PALETTE_TYPES.map((type) => {
            const active = hud.selected === type
            const def = BLOCK_TYPES[type]
            return (
              <button
                key={type}
                onClick={() => {
                  gameRef.current?.setSelected(type)
                  sync()
                }}
                aria-pressed={active}
                className={`flex min-w-0 flex-col items-center gap-0.5 rounded-xl border px-1 py-1 backdrop-blur transition ${
                  active ? 'border-amber-300/80 bg-amber-400/25' : 'border-white/15 bg-black/45 hover:bg-black/65'
                }`}
              >
                <span
                  className="iso-block h-4 w-4 rounded-[3px]"
                  style={{
                    backgroundColor: '#' + def.side.toString(16).padStart(6, '0'),
                    borderTop: `3px solid #${def.top.toString(16).padStart(6, '0')}`,
                  }}
                />
                <span className="text-[10px] font-bold leading-none text-white/85">
                  {hud.inventory?.[type] ?? 0}
                </span>
                <span className="max-w-full truncate text-[8px] leading-none text-white/40">
                  {t('block.' + def.key)}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* مؤشر التصويب */}
      <div className="pointer-events-none fixed inset-0 z-10 grid place-items-center">
        <div className="relative">
          <Crosshair className={`h-7 w-7 ${hud.haveTarget ? 'text-amber-300' : 'text-white/50'}`} strokeWidth={1.6} />
          {hud.haveTarget && <span className="absolute inset-0 -m-2 rounded-full border border-amber-300/40" />}
        </div>
      </div>

      {/* أزرار الفعل */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)_+_138px)] z-20 flex justify-center gap-3">
        <button
          onClick={() => act('break')}
          className="pad-btn pointer-events-auto flex h-14 w-14 flex-col items-center justify-center gap-0.5 rounded-2xl border border-rose-300/40 bg-rose-500/25 text-rose-100 backdrop-blur-md"
        >
          <Pickaxe className="h-5 w-5" />
          <span className="text-[9px] font-bold">{t('mine.break')}</span>
        </button>
        <button
          onClick={() => act('place')}
          className="pad-btn pointer-events-auto flex h-14 w-14 flex-col items-center justify-center gap-0.5 rounded-2xl border border-emerald-300/40 bg-emerald-500/25 text-emerald-100 backdrop-blur-md"
        >
          <Boxes className="h-5 w-5" />
          <span className="text-[9px] font-bold">{t('mine.place')}</span>
        </button>
      </div>

      {/* عصا التحكّم وزر القفز — تُرسم على أجهزة اللمس فوق منطقة شارة المنصة */}
      <GameTouchPad input={padInput} joystick buttons={[{ action: 'jump', label: t('mine.jump') }]} />

      {toast && (
        <div className="pointer-events-none fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom,0px)_+_214px)] z-30 mx-auto max-w-xs rounded-xl border border-emerald-300/25 bg-[#07222B]/95 px-3 py-2 text-center text-[12px] text-emerald-100 shadow-xl">
          {toast}
        </div>
      )}

      {!ready && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-[#0d1420]">
          <div className="flex flex-col items-center gap-3 text-white/70">
            <Loader2 className="h-7 w-7 animate-spin text-emerald-300" />
            <div className="font-display text-lg text-emerald-200">{t('mine.loading.title')}</div>
            <div className="text-[11px] text-white/40">{t('mine.loading.sub')}</div>
          </div>
        </div>
      )}
    </div>
  )
}
