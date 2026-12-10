/**
 * صوت المحرك — هدير ناعم يتبع السرعة والغاز (WebAudio).
 * يمر عبر عقدة المنصة الرئيسية، فيحترم كتم الصوت العام.
 *
 * التركيب: موجة مثلثة + موجة جيبية تحتها بأوكتاف (جسم الصوت)، وضجيج مُرشَّح
 * خفيف (نفَس العادم)، ثم تشبّع ناعم ومرشّح منخفض بلا رنين. «طقطقة» الأسطوانات
 * تأتي من تعديل في الشدّة (tremolo) لا في النغمة، فلا يصفر الصوت ولا يطنّ.
 *
 * صوت الريح: ضجيج مُرشَّح يعلو مع السرعة ويزيد في الطيران. لا يتبع مفتاح
 * «صوت المحرك» (هو جوّ اللعب)، ويُكتم مع الكتم العام فقط.
 */
import { getAudioContext, masterNode } from '../lib/sound'

function softClipCurve(n = 1024, drive = 2.2) {
  const c = new Float32Array(n)
  const norm = Math.tanh(drive)
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1
    c[i] = Math.tanh(x * drive) / norm
  }
  return c
}

export function createEngineSound() {
  let nodes = null
  let enabled = true

  function build() {
    const ctx = getAudioContext()
    const master = masterNode()
    if (!ctx || !master) return null

    const out = ctx.createGain()
    out.gain.value = 0

    // مرشّح منخفض بلا رنين (Q منخفض) — يزيل الحدّة
    const lowpass = ctx.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = 700
    lowpass.Q.value = 0.7

    // تشبّع ناعم يعطي دفئاً بدل الطنين
    const shaper = ctx.createWaveShaper()
    shaper.curve = softClipCurve()
    shaper.oversample = '2x'

    // طقطقة الأسطوانات: LFO على الشدّة
    const pulse = ctx.createGain()
    pulse.gain.value = 0.7
    const lfo = ctx.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 12
    const lfoDepth = ctx.createGain()
    lfoDepth.gain.value = 0.3
    lfo.connect(lfoDepth)
    lfoDepth.connect(pulse.gain)

    // جسم الصوت
    const body = ctx.createOscillator()
    body.type = 'triangle'
    body.frequency.value = 50
    const bodyGain = ctx.createGain()
    bodyGain.gain.value = 0.55
    const sub = ctx.createOscillator()
    sub.type = 'sine'
    sub.frequency.value = 25
    const subGain = ctx.createGain()
    subGain.gain.value = 0.6

    // نفَس العادم: ضجيج مُرشَّح
    const len = ctx.sampleRate * 2
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const data = buf.getChannelData(0)
    let last = 0
    for (let i = 0; i < len; i++) {
      // ضجيج «بني» أنعم من الأبيض
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02
      data[i] = last * 3.5
    }
    const air = ctx.createBufferSource()
    air.buffer = buf
    air.loop = true
    const airBand = ctx.createBiquadFilter()
    airBand.type = 'bandpass'
    airBand.frequency.value = 220
    airBand.Q.value = 0.9
    const airGain = ctx.createGain()
    airGain.gain.value = 0.25

    body.connect(bodyGain).connect(shaper)
    sub.connect(subGain).connect(shaper)
    air.connect(airBand).connect(airGain).connect(shaper)
    shaper.connect(pulse)
    pulse.connect(lowpass)
    lowpass.connect(out)
    out.connect(master)

    // الريح
    const wbuf = ctx.createBuffer(1, len, ctx.sampleRate)
    const wd = wbuf.getChannelData(0)
    for (let i = 0; i < len; i++) wd[i] = Math.random() * 2 - 1
    const wind = ctx.createBufferSource()
    wind.buffer = wbuf
    wind.loop = true
    const windBand = ctx.createBiquadFilter()
    windBand.type = 'bandpass'
    windBand.frequency.value = 700
    windBand.Q.value = 0.6
    const windSoft = ctx.createBiquadFilter()
    windSoft.type = 'lowpass'
    windSoft.frequency.value = 3200
    const windOut = ctx.createGain()
    windOut.gain.value = 0
    // تموّج بطيء في نغمة الريح يجعلها حيّة (هبّات)
    const gust = ctx.createOscillator()
    gust.frequency.value = 0.31
    const gustDepth = ctx.createGain()
    gustDepth.gain.value = 160
    gust.connect(gustDepth)
    gustDepth.connect(windBand.frequency)
    wind.connect(windBand).connect(windSoft).connect(windOut)
    windOut.connect(master)

    body.start()
    sub.start()
    lfo.start()
    air.start()
    wind.start()
    gust.start()
    return { ctx, out, lowpass, body, sub, lfo, air, airBand, airGain, wind, windBand, windOut, gust }
  }

  return {
    setEnabled(v) {
      enabled = !!v
      if (!enabled && nodes) nodes.out.gain.setTargetAtTime(0, nodes.ctx.currentTime, 0.06)
    },
    /** speed بالكم/س كما في الشريط، throttle منطقي، airborne في الهواء */
    update(speed, throttle, running, airborne = false) {
      if (!running) {
        if (nodes) {
          nodes.out.gain.setTargetAtTime(0, nodes.ctx.currentTime, 0.1)
          nodes.windOut.gain.setTargetAtTime(0, nodes.ctx.currentTime, 0.15)
        }
        return
      }
      if (!nodes) nodes = build()
      if (!nodes) return
      const t = nodes.ctx.currentTime
      const rpm = Math.min(1, speed / 190)
      nodes.windOut.gain.setTargetAtTime(0.004 + rpm * rpm * 0.03 + (airborne ? 0.018 : 0), t, 0.25)
      nodes.windBand.frequency.setTargetAtTime(500 + rpm * 1300 + (airborne ? 400 : 0), t, 0.3)
      if (!enabled) {
        nodes.out.gain.setTargetAtTime(0, t, 0.1)
        return
      }
      const base = 38 + rpm * 82 + (throttle ? 10 : 0)
      nodes.body.frequency.setTargetAtTime(base, t, 0.09)
      nodes.sub.frequency.setTargetAtTime(base / 2, t, 0.09)
      // سرعة الطقطقة تتبع الدوران
      nodes.lfo.frequency.setTargetAtTime(9 + rpm * 26, t, 0.12)
      nodes.lowpass.frequency.setTargetAtTime(420 + rpm * 900 + (throttle ? 260 : 0), t, 0.12)
      nodes.airBand.frequency.setTargetAtTime(160 + rpm * 520, t, 0.12)
      nodes.airGain.gain.setTargetAtTime(throttle ? 0.32 : 0.18, t, 0.12)
      nodes.out.gain.setTargetAtTime(throttle ? 0.05 : 0.03, t, 0.12)
    },
    stop() {
      if (!nodes) return
      try {
        nodes.out.gain.setTargetAtTime(0, nodes.ctx.currentTime, 0.06)
        nodes.windOut.gain.setTargetAtTime(0, nodes.ctx.currentTime, 0.1)
      } catch {
        /* ignore */
      }
    },
    dispose() {
      if (!nodes) return
      try {
        nodes.body.stop()
        nodes.sub.stop()
        nodes.lfo.stop()
        nodes.air.stop()
        nodes.wind.stop()
        nodes.gust.stop()
        nodes.out.disconnect()
        nodes.windOut.disconnect()
      } catch {
        /* ignore */
      }
      nodes = null
    },
  }
}
