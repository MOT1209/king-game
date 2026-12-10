/**
 * مجسّم الدراجة والراكب — سباق الدراجات 3D.
 *
 * دراجة رياضية منخفضة المضلعات بطابع ملكي (أحمر وذهبي) وراكب بخوذة وأطراف.
 * الدراجة تتجه نحو +x، والأعلى +y، والعرض على z. العجلة نصف قطرها WHEEL_R،
 * ونقطة الأصل على الأرض بين العجلتين.
 *
 *   const bike = createBikeModel(THREE)
 *   scene.add(bike.group)
 *   bike.pose({ throttle, brake, steer, air, flipping }, dt)   // كل إطار
 *   bike.roll(speed, dt)                                      // دوران العجلات
 *   bike.bump(strength)                                       // ارتداد التعليق عند الهبوط
 */

export const WHEEL_R = 0.44
const REAR_X = -0.7
const FRONT_X = 0.8

export function createBikeModel(THREE) {
  const group = new THREE.Group() // يدور بالميل (pitch) ويُوضع على المسار
  const body = new THREE.Group() // كل ما يُحمل على التعليق (يرتد عند الهبوط)
  group.add(body)

  // ── المواد ─────────────────────────────────────────────
  const paint = new THREE.MeshStandardMaterial({ color: 0xc8322a, roughness: 0.38, metalness: 0.35, flatShading: true })
  const paintDark = new THREE.MeshStandardMaterial({ color: 0x7c1a17, roughness: 0.5, metalness: 0.3, flatShading: true })
  const gold = new THREE.MeshStandardMaterial({ color: 0xf2c14e, roughness: 0.3, metalness: 0.8, flatShading: true })
  const chrome = new THREE.MeshStandardMaterial({ color: 0xcfd8dc, roughness: 0.2, metalness: 0.9 })
  const dark = new THREE.MeshStandardMaterial({ color: 0x1c2328, roughness: 0.7, metalness: 0.2 })
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x14181b, roughness: 0.95, metalness: 0 })
  const glass = new THREE.MeshStandardMaterial({ color: 0x7fe7ff, roughness: 0.1, metalness: 0.4, transparent: true, opacity: 0.55 })
  const suit = new THREE.MeshStandardMaterial({ color: 0x1f8fa6, roughness: 0.6, metalness: 0.1, flatShading: true })
  const suitDark = new THREE.MeshStandardMaterial({ color: 0x0f4d5c, roughness: 0.7, flatShading: true })
  const helmetMat = new THREE.MeshStandardMaterial({ color: 0xf5f0e6, roughness: 0.3, metalness: 0.2, flatShading: true })
  const visor = new THREE.MeshStandardMaterial({ color: 0x0b2a33, roughness: 0.1, metalness: 0.6, emissive: 0x0c5b6b, emissiveIntensity: 0.6 })
  const headGlow = new THREE.MeshBasicMaterial({ color: 0xfff4c8 })
  const tailGlow = new THREE.MeshBasicMaterial({ color: 0xff3b3b })
  const exhaustGlow = new THREE.MeshBasicMaterial({ color: 0x5ef0ff })

  const mesh = (geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat)
    m.position.set(x, y, z)
    return m
  }
  /** قضيب بين نقطتين في مستوى xy (للشوكة والذراع الخلفي والأطراف) */
  const bar = (mat, a, b, thick = 0.07, z = 0) => {
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const len = Math.hypot(dx, dy)
    const m = new THREE.Mesh(new THREE.BoxGeometry(len, thick, thick), mat)
    m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z)
    m.rotation.z = Math.atan2(dy, dx)
    return m
  }

  // ── العجلات ────────────────────────────────────────────
  function makeWheel(front) {
    const w = new THREE.Group()
    w.add(new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R - 0.09, 0.095, 8, 22), tireMat))
    w.add(new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R - 0.2, 0.028, 6, 20), gold))
    for (let i = 0; i < 3; i++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry((WHEEL_R - 0.2) * 2, 0.045, 0.05), gold)
      spoke.rotation.z = (i * Math.PI) / 3
      w.add(spoke)
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 10), chrome)
    hub.rotation.x = Math.PI / 2
    w.add(hub)
    if (front) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 16), chrome)
      disc.rotation.x = Math.PI / 2
      disc.position.z = 0.1
      w.add(disc)
    }
    return w
  }
  const rearWheel = makeWheel(false)
  rearWheel.position.set(REAR_X, WHEEL_R, 0)
  group.add(rearWheel) // العجلات لا تتبع التعليق
  const frontWheel = makeWheel(true)
  frontWheel.position.set(FRONT_X, WHEEL_R, 0)
  group.add(frontWheel)

  // ── الهيكل الخارجي: مقطع جانبي مُبثوق بشكل دراجة رياضية ──
  const profile = new THREE.Shape()
  const P = [
    [0.98, 0.9], [0.86, 1.14], [0.6, 1.2], [0.36, 1.22], [0.08, 1.16], [-0.12, 1.06],
    [-0.5, 1.07], [-0.86, 1.2], [-0.95, 1.12], [-0.6, 0.9], [-0.2, 0.66], [0.38, 0.56], [0.76, 0.64],
  ]
  profile.moveTo(P[0][0], P[0][1])
  for (let i = 1; i < P.length; i++) profile.lineTo(P[i][0], P[i][1])
  profile.closePath()
  const shellGeo = new THREE.ExtrudeGeometry(profile, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 1 })
  shellGeo.translate(0, 0, -0.17)
  body.add(new THREE.Mesh(shellGeo, paint))

  // شريط ذهبي على الجانبين، ومقعد، وزجاج أمامي
  for (const z of [-0.225, 0.225]) {
    body.add(bar(gold, [0.82, 0.86], [-0.6, 1.0], 0.05, z))
  }
  body.add(mesh(new THREE.BoxGeometry(0.46, 0.06, 0.3), dark, -0.36, 1.1, 0))
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.28), glass)
  screen.position.set(0.74, 1.24, 0)
  screen.rotation.z = -0.65
  body.add(screen)

  // المحرك والبطن
  body.add(mesh(new THREE.BoxGeometry(0.5, 0.3, 0.3), paintDark, 0.12, 0.6, 0))

  // ذراع خلفي وشوكة أمامية
  body.add(bar(dark, [-0.02, 0.62], [REAR_X, WHEEL_R], 0.09, 0.12))
  body.add(bar(dark, [-0.02, 0.62], [REAR_X, WHEEL_R], 0.09, -0.12))
  const fork = new THREE.Group()
  fork.add(bar(chrome, [0.6, 1.14], [FRONT_X, WHEEL_R], 0.06, 0.12))
  fork.add(bar(chrome, [0.6, 1.14], [FRONT_X, WHEEL_R], 0.06, -0.12))
  body.add(fork)

  // المقود
  body.add(mesh(new THREE.BoxGeometry(0.06, 0.06, 0.62), dark, 0.58, 1.27, 0))

  // العادم
  const pipe = bar(chrome, [-0.05, 0.56], [-0.78, 0.86], 0.11, 0.2)
  body.add(pipe)
  body.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 10), exhaustGlow, -0.8, 0.87, 0.2))
  body.children[body.children.length - 1].rotation.z = Math.PI / 2 + 0.39

  // الأضواء
  const headLamp = mesh(new THREE.BoxGeometry(0.05, 0.1, 0.18), headGlow, 1.0, 0.93, 0)
  body.add(headLamp)
  body.add(mesh(new THREE.BoxGeometry(0.04, 0.07, 0.2), tailGlow, -0.97, 1.13, 0))

  // ── الراكب ─────────────────────────────────────────────
  const rider = new THREE.Group()
  rider.position.set(-0.32, 1.16, 0) // الورك فوق المقعد
  body.add(rider)

  // الساقان: الفخذ من الورك إلى الركبة، والساق إلى مسند القدم
  for (const z of [-0.17, 0.17]) {
    rider.add(bar(suitDark, [0, 0], [0.42, -0.18], 0.15, z))
    rider.add(bar(suitDark, [0.42, -0.18], [0.16, -0.5], 0.13, z))
    rider.add(mesh(new THREE.BoxGeometry(0.16, 0.07, 0.1), dark, 0.2, -0.54, z))
  }

  // الجذع يميل للأمام من الورك
  const torso = new THREE.Group()
  rider.add(torso)
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.3, 0.38), suit)
  chest.position.set(0.31, 0, 0)
  torso.add(chest)
  torso.add(mesh(new THREE.BoxGeometry(0.5, 0.035, 0.08), gold, 0.3, 0.155, 0)) // خط ذهبي على الظهر

  // الذراعان من الكتف إلى المقود
  const arms = new THREE.Group()
  arms.position.set(0.56, 0, 0)
  torso.add(arms)
  // مقاسة لتصل اليدان إلى المقود عند الميل الأساسي للجذع
  for (const z of [-0.22, 0.22]) {
    arms.add(bar(suit, [0, 0], [0.06, -0.22], 0.1, z))
    arms.add(bar(suit, [0.06, -0.22], [0.26, -0.37], 0.09, z))
    arms.add(mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), dark, 0.27, -0.38, z))
  }

  // الخوذة بزجاج داكن وتاج صغير
  const head = new THREE.Group()
  head.position.set(0.7, 0.14, 0)
  torso.add(head)
  head.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 1), helmetMat))
  const vis = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.3), visor)
  vis.position.set(0.15, 0.0, 0)
  head.add(vis)
  head.add(mesh(new THREE.BoxGeometry(0.34, 0.04, 0.05), paint, -0.02, 0.17, 0))
  const crown = mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.07, 5), gold, -0.04, 0.22, 0)
  head.add(crown)

  // ── الحالة الحركية ─────────────────────────────────────
  const TORSO_BASE = 0.55 // الجذع مرسوم أفقياً ثم يُرفع بهذه الزاوية (وضعية انحناء رياضية)
  let lean = 0
  let roll = 0
  let compress = 0
  let compressV = 0
  torso.rotation.z = TORSO_BASE

  function pose({ throttle = false, brake = false, steer = 0, air = false, flipping = false } = {}, dt = 1 / 60) {
    // انحناء أكثر مع الغاز، واعتدال مع الفرامل، وانكماش في الهواء
    let target = 0
    if (throttle) target -= 0.12
    if (brake) target += 0.3
    if (air) target -= 0.06
    if (flipping) target -= 0.2
    lean += (target - lean) * Math.min(1, dt * 8)
    torso.rotation.z = TORSO_BASE + lean
    arms.rotation.z = -lean // اليدان تبقيان على المقود
    // الراكب يميل بجسمه مع التوجيه، والدراجة تميل أقل
    roll += (-steer * 0.28 - roll) * Math.min(1, dt * 7)
    rider.rotation.x = roll * 0.8
    head.rotation.y = -steer * 0.25

    // تعليق نابض: يهبط عند الارتطام ثم يعود
    const k = 140
    const c = 14
    compressV += (-k * compress - c * compressV) * dt
    compress += compressV * dt
    compress = Math.max(-0.08, Math.min(0.2, compress))
    body.position.y = -compress
  }

  function roll2(speed, dt) {
    const a = (speed * dt) / WHEEL_R
    rearWheel.rotation.z -= a
    frontWheel.rotation.z -= a
  }

  function bump(strength = 1) {
    compressV += 2.2 * strength
  }

  /** وميض عادم أقوى مع الغاز أو التعزيز */
  function setExhaust(level) {
    exhaustGlow.color.setRGB(0.37 + level * 0.6, 0.94, 1)
  }

  /** ألوان الكراج: طلاء الدراجة، بدلة الراكب، ولون التاج */
  function setLook(look = {}) {
    if (look.paint != null) {
      paint.color.setHex(look.paint)
      paintDark.color.setHex(look.paint).multiplyScalar(0.55)
    }
    if (look.suit != null) {
      suit.color.setHex(look.suit)
      suitDark.color.setHex(look.suit).multiplyScalar(0.5)
    }
    if (look.crown != null) gold.color.setHex(look.crown)
    crown.visible = look.crownOn !== false
  }

  /** نسخة شبحية شفافة (سباق أفضل جولة) */
  function makeGhost(color = 0x7fe7ff) {
    for (const m of [paint, paintDark, gold, chrome, dark, tireMat, glass, suit, suitDark, helmetMat, visor]) {
      m.transparent = true
      m.opacity = 0.42
      m.depthWrite = false
      if (m.color) m.color.setHex(color)
      if (m.emissive) m.emissive.setHex(0x0b4a5a)
    }
    headGlow.transparent = tailGlow.transparent = exhaustGlow.transparent = true
    headGlow.opacity = tailGlow.opacity = exhaustGlow.opacity = 0.55
  }

  pose({}, 1)
  return {
    setLook,
    makeGhost,
    group,
    rider,
    pose,
    roll: roll2,
    bump,
    setExhaust,
    materials: [paint, paintDark, gold, chrome, dark, tireMat, glass, suit, suitDark, helmetMat, visor, headGlow, tailGlow, exhaustGlow],
  }
}
