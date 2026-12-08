/**
 * سباق الدراجات 3D — Three.js
 *
 * مسار ملكي ليلي مولّد بلا نهاية. المسار مبنيّ ليكون قابلاً للعب دائماً:
 * الفجوة لا تُرفع الأرض بعدها أبداً، والصعود لا يأتي إلا في منحدر متصل،
 * والدراجة تُسقط بهبوط متسامح حتى لا تتحطّم على حافة غير مرئية.
 *
 * يُستخدم من <GameCanvas3D setup={createBike3D} />.
 */
import { clamp, sfx } from '../lib/game3d'

// تحرير هندسة مجسم عند إزالته — المواد مشتركة بين المجسمات فتبقى حيّة.
function disposeMeshes(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose()
  })
}

const HALF_W = 3.1 // نصف عرض المسار
const THICK = 3.2 // سماكة بلاطة المسار
const GRAVITY = 26 // الجذب
const START_X = -18
const RIDE_START = START_X + 9
const RIDE_W = HALF_W - 0.8 // أقصى انحراف جانبي
const SAFE_ZONE = START_X + 78 // أرض مسطحة متصلة في البداية
const Y_MIN = -6
const Y_MAX = 11
const CRASH_TILT = 1.8 // زاوية التحطّم عند الهبوط rispetto لميل السطح (راديان)
const FLIP_RATE = 9.6
const TRICK_MULTIPLIER = 1.0 // Multiplier for trick score
const TRICK_FLASH_DURATION = 1.4

function normAng(a) {
  return Math.atan2(Math.sin(a), Math.cos(a))
}
function beep(opts) {
  try { sfx.beep(opts) } catch { /* لا صوت */ }
}
function noise(opts) {
  try { sfx.noise(opts) } catch { /* لا صوت */ }
}

export function createBike3D({ THREE, input, size }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x05161d)
  scene.fog = new THREE.Fog(0x05161d, 70, 175)

  const camera = new THREE.PerspectiveCamera(60, size.aspect, 0.1, 500)
  let aspect = size.aspect

  scene.add(new THREE.HemisphereLight(0x9fe8ff, 0x0a2530, 1.05))
  const sun = new THREE.DirectionalLight(0xffe9b0, 0.95)
  sun.position.set(-10, 18, 12)
  scene.add(sun)
  const rim = new THREE.DirectionalLight(0x37e6ff, 0.5)
  rim.position.set(12, 6, -14)
  scene.add(rim)

  // ── نجوم ─────────────────────────────────────────────────
  const starPos = []
  for (let i = 0; i < 460; i++) {
    starPos.push((Math.random() - 0.5) * 460, 16 + Math.random() * 110, (Math.random() - 0.5) * 460)
  }
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xbfefff, size: 1.1, transparent: true, opacity: 0.85, depthWrite: false }),
  )
  scene.add(stars)

  // ── مواد مشتركة ──────────────────────────────────────────
  const deckMat = new THREE.MeshLambertMaterial({ color: 0x123845, side: THREE.DoubleSide })
  const edgeMat = new THREE.MeshBasicMaterial({ color: 0x37e6ff })
  const goldMat = new THREE.MeshBasicMaterial({ color: 0xffc95a })
  const coinMat = new THREE.MeshLambertMaterial({ color: 0xffc32f, emissive: 0x6b4a00 })

  // ── هندسة المنصة (منشور رباعي بميل) ──────────────────────
  function makePrism(x0, y0, x1, y1, halfW, thick) {
    const T = [
      [x0, y0, -halfW],
      [x0, y0, halfW],
      [x1, y1, halfW],
      [x1, y1, -halfW],
    ]
    const B = T.map(([x, y, z]) => [x, y - thick, z])
    const quads = [
      [T[0], T[1], T[2], T[3]], // السطح
      [B[3], B[2], B[1], B[0]], // الأسفل
      [T[3], T[2], B[2], B[3]],
      [T[1], T[0], B[0], B[1]],
      [T[0], T[3], B[3], B[0]],
      [T[2], T[1], B[1], B[2]],
    ]
    const pos = []
    for (const [a, b, c, d] of quads) pos.push(...a, ...b, ...c, ...a, ...c, ...d)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geo.computeVertexNormals()
    return geo
  }

  // ── حالة العالم ──────────────────────────────────────────
  const segs = []
  const coins = []
  const props = []
  let cursorX = START_X
  let cursorY = 0
  let archAt = START_X + 45

  function addSegment(x0, x1, y0, y1) {
    const g = new THREE.Group()
    g.add(new THREE.Mesh(makePrism(x0, y0, x1, y1, HALF_W, THICK), deckMat))

    const dx = x1 - x0
    const dy = y1 - y0
    const len = Math.hypot(dx, dy)
    const ang = Math.atan2(dy, dx)
    const mx = (x0 + x1) / 2
    const my = (y0 + y1) / 2
    for (const zEdge of [-HALF_W, HALF_W]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(len, 0.18, 0.24), edgeMat)
      strip.position.set(mx, my + 0.09, zEdge)
      strip.rotation.z = ang
      g.add(strip)
    }
    scene.add(g)
    const seg = { x0, x1, y0, y1, group: g }
    segs.push(seg)
    return seg
  }

  function addArch(x) {
    const g = new THREE.Group()
    const postGeo = new THREE.BoxGeometry(0.46, 6.4, 0.46)
    for (const zEdge of [-HALF_W - 0.5, HALF_W + 0.5]) {
      const post = new THREE.Mesh(postGeo, goldMat)
      post.position.set(x, 3.2, zEdge)
      g.add(post)
    }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, HALF_W * 2 + 1.5), goldMat)
    bar.position.set(x, 6.5, 0)
    g.add(bar)
    scene.add(g)
    props.push({ x0: x, x1: x, group: g })
  }

  function addCoin(x, y, z) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 14), coinMat)
    mesh.rotation.x = Math.PI / 2
    mesh.position.set(x, y, z)
    scene.add(mesh)
    coins.push({ x, y, z, mesh, taken: false })
  }

  function coinLine(x0, x1, y) {
    const n = Math.max(2, Math.floor((x1 - x0) / 7))
    for (let i = 1; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / (n + 1)
      addCoin(x, y + 1.25, (Math.random() - 0.5) * (HALF_W * 1.1))
    }
  }

  function coinArc(x, y) {
    for (let i = 0; i < 3; i++) {
      addCoin(x + i * 3.2, y + 2.2 + Math.sin((i + 1) * 0.9) * 1.4, (Math.random() - 0.5) * 2)
    }
  }

  // ── مولّد المسار ─────────────────────────────────────────
  // قاعدة الأمان: الأرض لا ترتفع عبر فجوة أبداً، والصعود لا يأتي إلا في
  // منحدر متصل، والفجوة تُتبع دائماً بمنصة هبوط على نفس الارتفاع.
  function generateAhead(px) {
    let guard = 0
    while (cursorX < px + 300 && guard++ < 90) {
      const travelled = cursorX - START_X
      const difficulty = clamp(travelled / 1500, 0, 1)

      if (cursorX < SAFE_ZONE) {
        addSegment(cursorX, cursorX + 22, cursorY, cursorY)
        coinLine(cursorX, cursorX + 22, cursorY)
        cursorX += 22
      } else {
        const roll = Math.random()

        if (roll < 0.42) {
          // أرض مسطحة
          const len = 16 + Math.random() * 14
          addSegment(cursorX, cursorX + len, cursorY, cursorY)
          coinLine(cursorX, cursorX + len, cursorY)
          cursorX += len
        } else if (roll < 0.66) {
          // تلة متصلة لطيفة
          const len = 20 + Math.random() * 14
          // الميل محدود (≤ 0.28) حتى تُعبَر التلة بأمان على أي سرعة.
          const dir = cursorY > 3 ? -1 : cursorY < -3 ? 1 : Math.random() < 0.5 ? -1 : 1
          const y1 = clamp(cursorY + dir * (1.8 + Math.random() * 4.2), Y_MIN, Y_MAX)
          addSegment(cursorX, cursorX + len, cursorY, y1)
          coinLine(cursorX, cursorX + len, Math.min(cursorY, y1))
          cursorY = y1
          cursorX += len
        } else if (roll < 0.86) {
          // فجوة على نفس الارتفاع ثم منصة هبوط — تُعبر بالسقوط القصير أو بالقفز
          const gap = 4.5 + difficulty * 3.5 + Math.random() * 2
          cursorX += gap
          const len = 18 + Math.random() * 12
          addSegment(cursorX, cursorX + len, cursorY, cursorY)
          coinLine(cursorX, cursorX + len, cursorY)
          cursorX += len
        } else {
          // كيكر: صعود حاد يطلق الدراجة، وتلته منصة هبوط طويلة
          const kick = clamp(cursorY + 5 + Math.random() * 3, Y_MIN, Y_MAX) - cursorY
          const y1 = clamp(cursorY + kick, Y_MIN, Y_MAX)
          addSegment(cursorX, cursorX + 14, cursorY, y1)
          cursorY = y1
          cursorX += 14
          coinArc(cursorX + 4, cursorY)
          cursorX += 3 // فجوة الإقلاع: الدراجة تنطلق من حافة الكيكر
          // منصة هبوط طويلة تضمن أن القفزة تجد أرضاً في كل سرعة
          const len = 40 + Math.random() * 18
          addSegment(cursorX, cursorX + len, cursorY, cursorY)
          cursorX += len
        }
      }

      if (cursorX > archAt) {
        addArch(cursorX)
        archAt = cursorX + 95
      }
    }
  }

  function surfaceAt(x) {
    for (let i = segs.length - 1; i >= 0; i--) {
      const s = segs[i]
      if (x >= s.x0 && x <= s.x1) return s
    }
    return null
  }

  function trim(px) {
    for (let i = segs.length - 1; i >= 0; i--) {
      const s = segs[i]
      if (s.x1 < px - 70) {
        scene.remove(s.group)
        disposeMeshes(s.group)
        segs.splice(i, 1)
      }
    }
    for (let i = props.length - 1; i >= 0; i--) {
      if (props[i].x1 < px - 70) {
        scene.remove(props[i].group)
        disposeMeshes(props[i].group)
        props.splice(i, 1)
      }
    }
    for (let i = coins.length - 1; i >= 0; i--) {
      if (coins[i].x < px - 40 || coins[i].taken) {
        scene.remove(coins[i].mesh)
        disposeMeshes(coins[i].mesh)
        coins.splice(i, 1)
      }
    }
  }

  // ── الدراجة والراكب ──────────────────────────────────────
  const bikeGroup = new THREE.Group()
  const paint = new THREE.MeshLambertMaterial({ color: 0xd6412f })
  const gold = new THREE.MeshLambertMaterial({ color: 0xf0c14b })
  const rubber = new THREE.MeshLambertMaterial({ color: 0x1b2630 })
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xe6b088 })
  const suit = new THREE.MeshLambertMaterial({ color: 0x37b6cf })

  const wheels = []
  function wheel(x) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.2, 14), rubber)
    m.rotation.x = Math.PI / 2
    m.position.set(x, 0.44, 0)
    bikeGroup.add(m)
    wheels.push(m)
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.24, 10), gold)
    hub.rotation.x = Math.PI / 2
    hub.position.set(x, 0.44, 0)
    bikeGroup.add(hub)
    return m
  }
  wheel(-0.66)
  wheel(0.74)

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.3, 0.34), paint)
  frame.position.set(0.04, 0.78, 0)
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.26, 0.4), paint)
  tank.position.set(0.3, 1.0, 0)
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.16, 0.34), rubber)
  seat.position.set(-0.26, 1.0, 0)
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.72), rubber)
  bar.position.set(0.62, 1.16, 0)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.44), suit)
  torso.position.set(-0.12, 1.4, 0)
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), skinMat)
  head.position.set(0.02, 1.86, 0)
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.13, 6), gold)
  crown.position.set(0.02, 2.1, 0)
  bikeGroup.add(frame, tank, seat, bar, torso, head, crown)
  scene.add(bikeGroup)

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.85, 18),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.26 }),
  )
  shadow.rotation.x = -Math.PI / 2
  scene.add(shadow)

  // ── حالة الجولة ──────────────────────────────────────────
  const st = {
    x: RIDE_START, y: 0, z: 0,
    vx: 16, vy: 0,
    pitch: 0, totalRot: 0,
    grounded: true, coyote: 0,
  }
  let running = false
  let gameOver = false
  let coinsGot = 0
  let trickScore = 0
  let trickFlash = 0
  let lastSlope = 0

  // مقياس واحد للنقاط يظهر في الشريط ويُحفظ في لوحة الصدارة كما هو:
  // كل ١٠ وحدات مسافة = نقطة، كل عملة = ٥، وكل شقلبة كاملة = ٥٠.
  function liveScore() {
    return Math.max(0, Math.floor((st.x - RIDE_START) / 10)) + coinsGot * 5 + trickScore
  }

  function clearTrack() {
    for (const s of segs) { scene.remove(s.group); disposeMeshes(s.group) }
    segs.length = 0
    for (const c of coins) { scene.remove(c.mesh); disposeMeshes(c.mesh) }
    coins.length = 0
    for (const p of props) { scene.remove(p.group); disposeMeshes(p.group) }
    props.length = 0
  }

  function reset() {
    clearTrack()
    cursorX = START_X
    cursorY = 0
    archAt = START_X + 45
    addSegment(START_X, START_X + 30, 0, 0)
    cursorX = START_X + 30
    generateAhead(START_X)
    Object.assign(st, {
      x: RIDE_START, y: 0, z: 0,
      vx: 16, vy: 0,
      pitch: 0, totalRot: 0,
      grounded: true, coyote: 0,
    })
    coinsGot = 0
    trickScore = 0
    trickFlash = 0
    lastSlope = 0
    bikeGroup.rotation.set(0, 0, 0)
  }

  function crash() {
    if (!running) return
    running = false
    gameOver = true
    bikeGroup.rotation.z = st.pitch
    noise({ dur: 0.4, gain: 0.14 })
  }

  function land(sy, slope = 0) {
    // الميل يُقاس بالنسبة لميل السطح نفسه: الهبوط على تلة صاعدة ليس تحطّماً.
    const surfaceAng = Math.atan(slope)
    const norm = normAng(st.pitch - surfaceAng)
    if (Math.abs(norm) > CRASH_TILT) {
      st.y = sy
      st.pitch = normAng(st.pitch)
      crash()
      return
    }
    const flips = Math.floor(st.totalRot / (Math.PI * 2) + 0.15)
    // Apply trick multiplier
    const effectiveTrickScore = flips * 50 * TRICK_MULTIPLIER
    if (flips > 0) {
      trickScore += effectiveTrickScore
      trickFlash = TRICK_FLASH_DURATION
      // Different beep based on flip count
      const beepFreq = 720 + (flips - 1) * 20
      beep({ freq: beepFreq, dur: 0.16, type: 'triangle', gain: 0.06, slide: 320 })
    } else if (Math.abs(norm) < 0.22) {
      beep({ freq: 210, dur: 0.08, type: 'sine', gain: 0.04 })
    } else {
      beep({ freq: 150, dur: 0.1, type: 'sine', gain: 0.05 })
    }
    st.totalRot = 0
    st.pitch = surfaceAng
    st.vy = 0
    st.y = sy
    st.grounded = true
    st.coyote = 0.12
  }

  function leaveGround(vy, pitch) {
    st.grounded = false
    st.vy = vy
    st.pitch = pitch
    st.coyote = 0.12
  }

  function start() {
    reset()
    running = true
    gameOver = false
  }

  // ── الحلقة ───────────────────────────────────────────────
  const lookAt = new THREE.Vector3()
  const desired = new THREE.Vector3()

  function placeBike() {
    bikeGroup.position.set(st.x, st.y + 0.02, st.z)
  }

  function update(dt, t) {
    const throttle = input.held('up') || input.axis.y > 0.3
    const brake = input.held('down') || input.axis.y < -0.3
    const steer = input.axis.x
    const wantFlip = running && st.grounded === false && (input.held('dash') || input.held('fire'))

    if (!running) {
      placeBike()
      camera.position.set(st.x - 6.2 + Math.sin(t * 0.3) * 2.4, st.y + 4.4, st.z + 7 + Math.cos(t * 0.3) * 1.2)
      camera.lookAt(st.x + 1.6, st.y + 1.3, st.z)
      shadow.position.set(st.x, st.y + 0.03, st.z)
      stars.rotation.y = t * 0.01
      return
    }

    // السرعة
    const maxSpeed = 24 + Math.min(18, (st.x - RIDE_START) / 70)
    const target = brake ? 7 : throttle ? maxSpeed : maxSpeed * 0.62
    st.vx += (target - st.vx) * Math.min(1, dt * (brake ? 3.6 : 1.5))
    st.vx = clamp(st.vx, 5, 44)

    // الأفق
    st.x += st.vx * dt
    st.z = clamp(st.z + steer * 8 * dt, -RIDE_W, RIDE_W)

    const seg = surfaceAt(st.x)
    const slope = seg ? (seg.y1 - seg.y0) / Math.max(0.001, seg.x1 - seg.x0) : 0
    const sy = seg ? seg.y0 + slope * (st.x - seg.x0) : null

    const jumpTap = input.pressed('jump')

    if (st.grounded) {
      st.coyote = 0.12
      if (sy === null) {
        // حدّ المنصة: انطلق بحسب ميل السطح فقط — لا شيء يدفع الدراجة للأعلى
        leaveGround(clamp(lastSlope, -1, 1) * st.vx * 0.55, clamp(Math.atan(lastSlope), -0.7, 0.7))
      } else if (jumpTap) {
        st.y = sy
        st.totalRot = 0
        st.pitch = clamp(Math.atan(slope), -0.7, 0.7)
        leaveGround(10.2, st.pitch)
        beep({ freq: 420, dur: 0.1, type: 'triangle', gain: 0.05, slide: 220 })
      } else {
        // أرض متصلة: الدراجة تلتصق بالسطح دائماً. وصلات البلاطات والمنحدرات
        // المتصلة لم تعد نقطة تحطّم مخفية.
        st.y = sy
        lastSlope = slope
        st.pitch = clamp(Math.atan(slope), -0.7, 0.7)
      }
    } else {
      st.coyote = Math.max(0, st.coyote - dt)
      // قفزة إنقاذ في أول لحظة بعد الحافة
      if (st.coyote > 0 && jumpTap && st.vx > 0) {
        st.vy = Math.max(st.vy, 11.8)
        st.coyote = 0
        beep({ freq: 420, dur: 0.1, type: 'triangle', gain: 0.05, slide: 220 })
      }

      st.vy -= GRAVITY * dt
      st.y += st.vy * dt

      if (wantFlip) {
        const d = FLIP_RATE * dt
        st.pitch = normAng(st.pitch - d)
        st.totalRot += d
      } else if (Math.abs(st.pitch) > 0.02) {
        // استقامة تلقائية بعد الشقلبة حتى لا يهبط اللاعب بالمقلوب بالخطأ
        st.pitch -= normAng(st.pitch) * Math.min(1, dt * 5.5)
      }

      if (sy !== null && st.vy <= 0 && st.y <= sy) {
        // تسامح الهبوط: الفرق المسموح يكبر مع السرعة، والأرض المائلة تُلحق
        // بالدراجة بدل تحطيمها على حافة غير مرئية.
        const tol = 2.4 + st.vx * 0.16
        if (st.y < sy - tol) st.vx = Math.max(6, st.vx * 0.5)
        land(sy, slope)
      } else if (st.y < Y_MIN - 12) {
        crash()
      }
    }

    // العملات
    const cy = st.y + 0.9
    for (const c of coins) {
      if (c.taken) continue
      if (Math.abs(c.x - st.x) < 1.4 && Math.abs(c.z - st.z) < 1.8 && Math.abs(c.y - cy) < 2.0) {
        c.taken = true
        coinsGot += 1
        beep({ freq: 880, dur: 0.07, type: 'square', gain: 0.05, slide: 240 })
      }
      c.mesh.rotation.z += dt * 3.4
    }

    // المرئيات
    bikeGroup.rotation.z = st.pitch
    bikeGroup.rotation.x = -steer * 0.34
    bikeGroup.rotation.y = -steer * 0.12
    placeBike()
    for (const w of wheels) w.rotation.x += (st.vx * dt) / 0.44

    const hasGround = sy !== null
    const groundY = hasGround ? sy : st.y
    shadow.position.set(st.x, groundY + 0.03, st.z)
    shadow.visible = st.grounded || (hasGround && st.y - groundY < 12)
    const spread = clamp(1 - (st.y - groundY) / 12, 0.35, 1)
    shadow.scale.setScalar(spread)
    shadow.material.opacity = 0.26 * spread

    if (trickFlash > 0) trickFlash -= dt

    // الكاميرا
    const wide = aspect < 0.85 ? 1.3 : 1
    desired.set(st.x - 8.6 * wide, st.y + 4.8, st.z + 6.8 * wide)
    camera.position.lerp(desired, Math.min(1, dt * 6.5))
    lookAt.set(st.x + 7.5, st.y + 1.1, st.z)
    camera.lookAt(lookAt)

    stars.position.x = st.x
    stars.rotation.y = t * 0.01

    generateAhead(st.x)
    trim(st.x)
  }

  function resize(next) {
    aspect = next.aspect || next.width / Math.max(1, next.height)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }

  reset()
  camera.position.set(st.x - 7, st.y + 4.5, st.z + 7)
  camera.lookAt(st.x + 2, st.y + 1.2, st.z)

  return {
    scene,
    camera,
    update,
    resize,
    start,
    setInput(action, down) {
      input.press(action, down)
    },
    state() {
      return {
        running,
        gameOver,
        score: liveScore(),
        speed: Math.round(st.vx * 3.4),
        height: Math.round(st.y * 10),
        coins: coinsGot,
        trick: Math.max(0, trickFlash),
        airborne: !st.grounded,
        tilt: normAng(st.pitch),
      }
    },
  }
}
