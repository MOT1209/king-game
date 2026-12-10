/**
 * ArenaTouchPad — تحكم اللمس الخاص بساحة الملك.
 *
 *  - عصا عائمة: تظهر حيث تضع إصبعك داخل نصف الشاشة (الأيسر، أو الأيمن لليد اليسرى).
 *  - أزرار: ضربة كبيرة، تفادي، خاصة (بحلقة شحن)، درع (يُضغط ويُمسك).
 *  - تكتب في حالة الإدخال المشتركة فقط (input.setVirtualAxis / input.press)،
 *    فلا تعدّل مكتبة الإدخال المشتركة ولا GameTouchPad.
 */
import { memo, useEffect, useRef, useState } from 'react'
import { useGameTouch } from './GameTouchPad'
import useBadgeClearance from '../hooks/useBadgeClearance'

const BADGE_CLEAR = 62
const SCALE = { sm: 0.86, md: 1, lg: 1.16 }
const RADIUS = 50

function FloatingStick({ input, side }) {
  const zoneRef = useRef(null)
  const pid = useRef(null)
  const origin = useRef({ x: 0, y: 0 })
  const [vis, setVis] = useState(null) // {ox, oy, dx, dy}

  const move = (e) => {
    if (pid.current !== e.pointerId) return
    let dx = e.clientX - origin.current.x
    let dy = e.clientY - origin.current.y
    const len = Math.hypot(dx, dy)
    if (len > RADIUS) {
      dx = (dx / len) * RADIUS
      dy = (dy / len) * RADIUS
    }
    setVis({ ox: origin.current.x, oy: origin.current.y, dx, dy })
    try { input.setVirtualAxis(dx / RADIUS, -dy / RADIUS) } catch { /* ignore */ }
  }
  const end = (e) => {
    if (pid.current !== e.pointerId) return
    pid.current = null
    setVis(null)
    try { input.setVirtualAxis(0, 0) } catch { /* ignore */ }
  }

  useEffect(() => () => {
    try { input.setVirtualAxis(0, 0) } catch { /* ignore */ }
  }, [input])

  return (
    <div
      ref={zoneRef}
      onPointerDown={(e) => {
        if (pid.current !== null) return
        e.preventDefault()
        pid.current = e.pointerId
        try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* ignore */ }
        origin.current = { x: e.clientX, y: e.clientY }
        setVis({ ox: e.clientX, oy: e.clientY, dx: 0, dy: 0 })
      }}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: 'absolute',
        top: '24%',
        bottom: 0,
        [side]: 0,
        width: '50%',
        zIndex: 17,
        touchAction: 'none',
        pointerEvents: 'auto',
      }}
    >
      {!vis && (
        <div
          style={{
            position: 'absolute',
            [side]: 24,
            bottom: 36,
            width: 104,
            height: 104,
            borderRadius: 999,
            border: '2px dashed rgba(55,230,255,.28)',
            display: 'grid',
            placeItems: 'center',
            color: 'rgba(55,230,255,.4)',
            fontSize: 22,
          }}
        >
          ✥
        </div>
      )}
      {vis && (
        <div
          style={{
            position: 'fixed',
            left: vis.ox - 56,
            top: vis.oy - 56,
            width: 112,
            height: 112,
            borderRadius: 999,
            border: '2px solid rgba(55,230,255,.5)',
            background: 'rgba(8,20,26,.38)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 56 - 26 + vis.dx,
              top: 56 - 26 + vis.dy,
              width: 52,
              height: 52,
              borderRadius: 999,
              background: 'rgba(55,230,255,.55)',
              border: '2px solid rgba(255,255,255,.5)',
            }}
          />
        </div>
      )}
    </div>
  )
}

const ActionBtn = memo(function ActionBtn({ input, action, label, icon, size, color, ring, hold, dim }) {
  const [down, setDown] = useState(false)
  const press = (v) => {
    setDown(v)
    try { input.press(action, v) } catch { /* ignore */ }
  }
  const pct = Math.round(Math.max(0, Math.min(1, ring || 0)) * 360)
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault()
        e.stopPropagation()
        try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* ignore */ }
        press(true)
        if (!hold) window.setTimeout(() => press(false), 90)
      }}
      onPointerUp={(e) => { e.preventDefault(); if (hold) press(false) }}
      onPointerCancel={() => hold && press(false)}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: 999,
        border: `2px solid ${color}`,
        background: down
          ? color
          : ring !== undefined
            ? `conic-gradient(${color} ${pct}deg, rgba(8,20,26,.66) 0deg)`
            : 'rgba(8,20,26,.66)',
        color: down ? '#20160a' : color,
        font: '700 11px/1.1 system-ui, sans-serif',
        opacity: dim ? 0.55 : 0.92,
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        pointerEvents: 'auto',
        boxShadow: '0 10px 26px -14px rgba(0,0,0,.95)',
        display: 'grid',
        placeItems: 'center',
        padding: 0,
      }}
    >
      <span
        style={{
          width: size - 10,
          height: size - 10,
          borderRadius: 999,
          background: down ? color : 'rgba(8,20,26,.82)',
          display: 'grid',
          placeItems: 'center',
          lineHeight: 1,
        }}
      >
        <span style={{ fontSize: size * 0.34 }}>{icon}</span>
        <span style={{ fontSize: 10, marginTop: -size * 0.12 }}>{label}</span>
      </span>
    </button>
  )
})

export default function ArenaTouchPad({ input, active, settings, status, labels }) {
  const touch = useGameTouch()
  const lift = useBadgeClearance(BADGE_CLEAR)
  if (!touch || !input || !active) return null
  const k = SCALE[settings.padSize] || 1
  const stickSide = settings.leftHand ? 'right' : 'left'
  const btnSide = settings.leftHand ? 'left' : 'right'
  const dashReady = status.dashCd <= 0.01
  const charged = status.charge >= 0.999
  return (
    <>
      <FloatingStick input={input} side={stickSide} />
      <div
        style={{
          position: 'absolute',
          [btnSide]: 'calc(14px + var(--sar, 0px))',
          bottom: `${lift}px`,
          width: 190 * k,
          height: 206 * k,
          zIndex: 18,
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', [btnSide]: 0, bottom: 0 }}>
          <ActionBtn input={input} action="fire" label={labels.attack} icon="⚔️" size={84 * k} color="#f5c542" hold />
        </div>
        <div style={{ position: 'absolute', [btnSide]: 96 * k, bottom: 6 * k }}>
          <ActionBtn
            input={input}
            action="dash"
            label={labels.dash}
            icon="💨"
            size={58 * k}
            color="#37e6ff"
            ring={1 - status.dashCd}
            dim={!dashReady}
          />
        </div>
        <div style={{ position: 'absolute', [btnSide]: 6 * k, bottom: 98 * k }}>
          <ActionBtn
            input={input}
            action="special"
            label={labels.special}
            icon="🌀"
            size={58 * k}
            color={charged ? '#ff8a3d' : '#b78a3a'}
            ring={status.charge}
            dim={!charged}
          />
        </div>
        <div style={{ position: 'absolute', [btnSide]: 88 * k, bottom: 84 * k }}>
          <ActionBtn
            input={input}
            action="block"
            label={labels.block}
            icon="🛡️"
            size={52 * k}
            color={status.blockBroken ? '#ff5a5a' : '#8fd0ff'}
            ring={status.block}
            dim={status.blockBroken}
            hold
          />
        </div>
      </div>
    </>
  )
}
