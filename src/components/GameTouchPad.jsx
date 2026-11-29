/**
 * GameTouchPad — عصا تحكّم وأزرار لمس تُرسم داخل صفحة اللعبة نفسها.
 *
 * لماذا لا نعتمد على أدوات المنصة الجاهزة هنا:
 *  - العصا كانت تُفعّل في الوصف ولا تظهر فعلياً في بعض الألعاب،
 *  - الأزرار كانت تنزل إلى أسفل اليمين حيث تجلس شارة المنصة، فتسرق اللمس.
 *
 * الثوابت أدناه تضمن:
 *  - العصا أسفل اليسار دائماً (بعيداً عن الشارة أسفل اليمين)،
 *  - أزرار الفعل أسفل اليمين لكن فوق منطقة الشارة (BADGE_CLEAR)،
 *  - كل عنصر يلتقط مؤشره الخاص، فتعمل العصا والزر في الوقت نفسه (multi-touch).
 *
 * كل ما تفعله هو الكتابة في حالة الإدخال المشتركة: input.setVirtualAxis / input.press.
 */
import { useEffect, useRef, useState, memo } from 'react'
import useBadgeClearance from '../hooks/useBadgeClearance'

const BASE = 118
const THUMB = 52
const RADIUS = 44
/** ارتفاع يُبقي أزرار اليمين فوق شارة المنصة (أسفل اليمين) */
const BADGE_CLEAR = 62

/** هل الجهاز يعمل باللمس؟ يشمل محاكاة اللمس على سطح المكتب */
export function useGameTouch() {
  const [touch, setTouch] = useState(false)
  useEffect(() => {
    const check = () => {
      let coarse = false
      try {
        coarse = window.matchMedia('(pointer: coarse)').matches
      } catch {
        /* متصفح قديم */
      }
      const points = (typeof navigator !== 'undefined' && navigator.maxTouchPoints) || 0
      let hasTouch = false
      try {
        hasTouch = 'ontouchstart' in window
      } catch {
        /* ignore */
      }
      setTouch(coarse || points > 0 || hasTouch || window.innerWidth < 820)
    }
    check()
    window.addEventListener('resize', check)
    window.addEventListener('orientationchange', check)
    return () => {
      window.removeEventListener('resize', check)
      window.removeEventListener('orientationchange', check)
    }
  }, [])
  return touch
}

function GameTouchPad({ input, joystick = true, buttons = [], opacity = 0.62, active = true }) {
  const touch = useGameTouch()
  // قياس حقيقي لشارة المنصة: الأزرار ترتفع فوقها مهما تغيّر حجمها أو سطرها
  const lift = useBadgeClearance(BADGE_CLEAR)
  // أدوات اللعب لا تُرسم على شاشات القوائم/النهاية — لا تطفو فوق النوافذ
  if (!touch || !input || !active) return null
  return (
    <>
      {joystick && <Joystick input={input} opacity={opacity} />}
      {buttons.length > 0 && (
        <div
          style={{
            position: 'absolute',
            right: 'calc(16px + var(--sar, 0px))',
            bottom: `${lift}px`,
            display: 'flex',
            flexDirection: 'column-reverse',
            gap: 12,
            alignItems: 'center',
            zIndex: 18,
            touchAction: 'none',
          }}
        >
          {buttons.slice(0, 3).map((b, i) => (
            <ActionButton
              key={b.action || i}
              input={input}
              action={b.action}
              label={b.label || b.action}
              size={i === 0 ? 80 : 64}
              opacity={opacity}
            />
          ))}
        </div>
      )}
    </>
  )
}

function ActionButton({ input, action, label, size, opacity }) {
  const [down, setDown] = useState(false)
  const press = (v) => {
    setDown(v)
    try {
      input.press(action, v)
    } catch {
      /* ignore */
    }
  }
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault()
        e.stopPropagation()
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          /* not all browsers */
        }
        press(true)
      }}
      onPointerUp={(e) => {
        e.preventDefault()
        press(false)
      }}
      onPointerCancel={() => press(false)}
      onPointerLeave={(e) => {
        if (e.buttons === 0 && down) press(false)
      }}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        border: '2px solid rgba(245,197,66,.75)',
        background: down ? 'rgba(245,197,66,.55)' : 'rgba(8,20,26,.62)',
        color: down ? '#20160a' : '#f5c542',
        font: '700 13px/1.1 system-ui, sans-serif',
        opacity,
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        pointerEvents: 'auto',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        boxShadow: '0 10px 26px -14px rgba(0,0,0,.95)',
      }}
    >
      {label}
    </button>
  )
}

function Joystick({ input, opacity }) {
  const baseRef = useRef(null)
  const pointerId = useRef(null)
  const [thumb, setThumb] = useState({ x: 0, y: 0 })

  const apply = (e) => {
    const base = baseRef.current
    if (!base || pointerId.current !== e.pointerId) return
    const r = base.getBoundingClientRect()
    let dx = e.clientX - (r.left + r.width / 2)
    let dy = e.clientY - (r.top + r.height / 2)
    const len = Math.hypot(dx, dy)
    if (len > RADIUS) {
      dx = (dx / len) * RADIUS
      dy = (dy / len) * RADIUS
    }
    setThumb({ x: dx, y: dy })
    // المحور في اللعبة موجب للأعلى، والشاشة موجب للأسفل
    try {
      input.setVirtualAxis(dx / RADIUS, -dy / RADIUS)
    } catch {
      /* ignore */
    }
  }

  const start = (e) => {
    e.preventDefault()
    e.stopPropagation()
    pointerId.current = e.pointerId
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* not all browsers */
    }
    apply(e)
  }

  const end = (e) => {
    if (pointerId.current !== e.pointerId) return
    pointerId.current = null
    setThumb({ x: 0, y: 0 })
    try {
      input.setVirtualAxis(0, 0)
    } catch {
      /* ignore */
    }
  }

  return (
    <div
      ref={baseRef}
      data-game-pad="joystick"
      role="presentation"
      onPointerDown={start}
      onPointerMove={apply}
      onPointerUp={end}
      onPointerCancel={end}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: 'absolute',
        left: 'calc(16px + var(--sal, 0px))',
        bottom: 'calc(20px + var(--sab, 0px))',
        width: BASE,
        height: BASE,
        borderRadius: 999,
        border: '2px solid rgba(255,255,255,.4)',
        background: 'rgba(8,20,26,.42)',
        opacity,
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        pointerEvents: 'auto',
        zIndex: 18,
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: THUMB,
          height: THUMB,
          borderRadius: 999,
          background: 'rgba(245,197,66,.85)',
          boxShadow: '0 4px 14px rgba(0,0,0,.45)',
          transform: `translate(calc(-50% + ${thumb.x}px), calc(-50% + ${thumb.y}px))`,
          transition: pointerId.current ? 'none' : 'transform .12s ease-out',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

/**
 * لا نعيد رسم أدوات اللمس مع كل تحديث HUD (١٢ مرة/ثانية): إعادة الرسم أثناء
 * سحب الإصبع قد تُسقط السحب أو تخلط المؤشرات. نقارن المحتوى الفعلي فقط.
 */
const samePad = (a, b) =>
  a.input === b.input &&
  a.joystick === b.joystick &&
  a.active === b.active &&
  a.opacity === b.opacity &&
  (a.buttons || []).length === (b.buttons || []).length &&
  (a.buttons || []).every(
    (x, i) => x.action === b.buttons[i].action && x.label === b.buttons[i].label,
  )

export default memo(GameTouchPad, samePad)
