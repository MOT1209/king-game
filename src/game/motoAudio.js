/**
 * صوت المحرك — نغمة مستمرة تتبع السرعة والغاز (WebAudio).
 * يمر عبر عقدة المنصة الرئيسية، فيحترم كتم الصوت العام.
 */
import { getAudioContext, masterNode } from '../lib/sound'

export function createEngineSound() {
  let nodes = null
  let enabled = true

  function build() {
    const ctx = getAudioContext()
    const master = masterNode()
    if (!ctx || !master) return null
    const out = ctx.createGain()
    out.gain.value = 0
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 900
    filter.Q.value = 4
    const a = ctx.createOscillator()
    a.type = 'sawtooth'
    a.frequency.value = 60
    const b = ctx.createOscillator()
    b.type = 'square'
    b.frequency.value = 30
    const bGain = ctx.createGain()
    bGain.gain.value = 0.45
    // اهتزاز خفيف يعطي إحساس الأسطوانات
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 22
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 6
    lfo.connect(lfoGain)
    lfoGain.connect(a.frequency)
    a.connect(filter)
    b.connect(bGain)
    bGain.connect(filter)
    filter.connect(out)
    out.connect(master)
    a.start()
    b.start()
    lfo.start()
    return { ctx, out, filter, a, b, lfo }
  }

  return {
    setEnabled(v) {
      enabled = !!v
      if (!enabled) this.stop()
    },
    /** speed بالكم/س كما في الشريط، throttle منطقي */
    update(speed, throttle, running) {
      if (!enabled || !running) {
        if (nodes) nodes.out.gain.setTargetAtTime(0, nodes.ctx.currentTime, 0.08)
        return
      }
      if (!nodes) nodes = build()
      if (!nodes) return
      const t = nodes.ctx.currentTime
      const rpm = Math.min(1, speed / 190)
      const base = 48 + rpm * 120 + (throttle ? 18 : 0)
      nodes.a.frequency.setTargetAtTime(base, t, 0.06)
      nodes.b.frequency.setTargetAtTime(base / 2, t, 0.06)
      nodes.lfo.frequency.setTargetAtTime(14 + rpm * 30, t, 0.1)
      nodes.filter.frequency.setTargetAtTime(500 + rpm * 1400 + (throttle ? 500 : 0), t, 0.08)
      nodes.out.gain.setTargetAtTime(throttle ? 0.07 : 0.045, t, 0.08)
    },
    stop() {
      if (!nodes) return
      try {
        nodes.out.gain.setTargetAtTime(0, nodes.ctx.currentTime, 0.05)
      } catch {
        /* ignore */
      }
    },
    dispose() {
      if (!nodes) return
      try {
        nodes.a.stop()
        nodes.b.stop()
        nodes.lfo.stop()
        nodes.out.disconnect()
      } catch {
        /* ignore */
      }
      nodes = null
    },
  }
}
