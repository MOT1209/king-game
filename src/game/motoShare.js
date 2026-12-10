/**
 * مشاركة النتيجة: صورة جاهزة (1080×1080) ورابط تحدٍّ.
 * الرابط يفتح اللعبة مع اسم المتحدّي ونتيجته؛ في وضع «مسار اليوم» يحمل التاريخ
 * فيلعب الصديق المسار نفسه.
 */

export function challengeUrl({ name, score, mode, day }) {
  const base = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : ''
  const q = new URLSearchParams({ by: String(name || '').slice(0, 18), s: String(score) })
  if (mode === 'daily' && day) q.set('d', day)
  return `${base}#/play/moto?${q.toString()}`
}

/** يقرأ تحدياً من رابط الصفحة إن وُجد */
export function readChallenge() {
  try {
    const hash = window.location.hash || ''
    const i = hash.indexOf('?')
    if (i < 0) return null
    const q = new URLSearchParams(hash.slice(i + 1))
    const score = Number(q.get('s'))
    if (!Number.isFinite(score) || score <= 0) return null
    return { by: String(q.get('by') || '').slice(0, 18), score: Math.round(score), day: q.get('d') || '' }
  } catch {
    return null
  }
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath()
  g.moveTo(x + r, y)
  g.arcTo(x + w, y, x + w, y + h, r)
  g.arcTo(x + w, y + h, x, y + h, r)
  g.arcTo(x, y + h, x, y, r)
  g.arcTo(x, y, x + w, y, r)
  g.closePath()
}

/**
 * يرسم بطاقة النتيجة ويعيد Blob (PNG).
 * labels: نصوص مترجمة { title, score, distance, coins, flips, combo, cta, mode }
 */
export async function scoreCard({ score, distance, coins, flips, maxCombo, name, rtl, labels, shot }) {
  const S = 1080
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')
  const bg = g.createLinearGradient(0, 0, 0, S)
  bg.addColorStop(0, '#0b2f3b')
  bg.addColorStop(1, '#03121a')
  g.fillStyle = bg
  g.fillRect(0, 0, S, S)

  // لقطة من اللعبة في الخلفية إن توفرت
  if (shot) {
    try {
      const img = await new Promise((res, rej) => {
        const i = new Image()
        i.onload = () => res(i)
        i.onerror = rej
        i.src = shot
      })
      const r = Math.max(S / img.width, (S * 0.62) / img.height)
      const w = img.width * r
      const h = img.height * r
      g.globalAlpha = 0.85
      g.drawImage(img, (S - w) / 2, 0, w, h)
      g.globalAlpha = 1
      const fade = g.createLinearGradient(0, S * 0.3, 0, S * 0.64)
      fade.addColorStop(0, 'rgba(3,18,26,0)')
      fade.addColorStop(1, 'rgba(3,18,26,1)')
      g.fillStyle = fade
      g.fillRect(0, 0, S, S * 0.66)
    } catch {
      /* بلا لقطة */
    }
  }

  g.textAlign = 'center'
  g.direction = rtl ? 'rtl' : 'ltr'
  g.fillStyle = '#f2c14e'
  g.font = 'bold 44px system-ui, sans-serif'
  g.fillText('👑 KING GAME', S / 2, 90)
  g.fillStyle = '#ffffff'
  g.font = 'bold 58px system-ui, sans-serif'
  g.fillText(labels.title, S / 2, 640)

  g.fillStyle = '#ffd772'
  g.font = 'bold 170px system-ui, sans-serif'
  g.fillText(String(score), S / 2, 805)
  g.fillStyle = 'rgba(255,255,255,0.75)'
  g.font = '38px system-ui, sans-serif'
  g.fillText(`${labels.score} · ${name}`, S / 2, 860)

  const items = [
    [`${distance}m`, labels.distance],
    [String(coins), labels.coins],
    [String(flips), labels.flips],
    [`×${maxCombo}`, labels.combo],
  ]
  const w = 220
  const gap = 24
  const x0 = (S - (w * 4 + gap * 3)) / 2
  items.forEach(([v, l], i) => {
    const x = x0 + i * (w + gap)
    roundRect(g, x, 900, w, 110, 26)
    g.fillStyle = 'rgba(255,255,255,0.07)'
    g.fill()
    g.fillStyle = '#ffffff'
    g.font = 'bold 44px system-ui, sans-serif'
    g.fillText(v, x + w / 2, 955)
    g.fillStyle = 'rgba(255,255,255,0.6)'
    g.font = '26px system-ui, sans-serif'
    g.fillText(l, x + w / 2, 993)
  })
  g.fillStyle = '#5ef0ff'
  g.font = '30px system-ui, sans-serif'
  g.fillText(labels.cta, S / 2, 1055)

  return new Promise((res) => c.toBlob((b) => res(b), 'image/png'))
}

/** مشاركة عبر قائمة الهاتف، أو تنزيل الصورة ونسخ الرابط على الكمبيوتر */
export async function shareResult({ blob, url, text }) {
  const file = blob ? new File([blob], 'king-game-moto.png', { type: 'image/png' }) : null
  try {
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text, url })
      return 'shared'
    }
    if (navigator.share) {
      await navigator.share({ text, url })
      return 'shared'
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return 'cancelled'
  }
  try {
    await navigator.clipboard.writeText(`${text} ${url}`)
  } catch {
    /* الحافظة غير متاحة */
  }
  if (blob) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'king-game-moto.png'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
  }
  return 'copied'
}
