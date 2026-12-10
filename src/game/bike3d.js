/**
 * سباق الدراجات 3D — Three.js (الإصدار 2)
 *
 * مسار ملكي ليلي مولّد بلا نهاية، فيه مخاطر حقيقية تجعل لكل جولة نهاية:
 *  - حفر: من يسقط تحت مستوى منصة الهبوط يصطدم بحافتها. الحفر الصغيرة تُعبر
 *    بالسرعة، والكبيرة تحتاج قفزة (وغازاً عندما يصعب المسار).
 *  - حواجز: نصف المسار (التفّ حولها أو اقفز فوقها) أو عرضه كله (اقفز).
 *  - منصات تعزيز ذهبية: دفعة سرعة قصيرة.
 *  - هبوط مائل بعد الشقلبة = تحطّم.
 *
 * العدالة مضمونة في المولّد: الأرض لا ترتفع عبر حفرة، والحفرة تأتي بعد أرض
 * مسطحة فقط، وكل حاجز يُعطى مسافة رؤية، وأي حفرة قابلة للعبور بقفزة وغاز.
 *
 * يُستخدم من <GameCanvas3D setup={createBike3D} />.
 */
import { clamp, sfx } from '../lib/game3d'
import { createBikeModel, WHEEL_R } from './bikeModel'

function disposeMeshes(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose()
  })
}

const HALF_W = 3.1 // نصف عرض المسار
const THICK = 3.2 // سماكة بلاطة المسار
const GRAVITY = 26
const START_X = -18
const RIDE_START = START_X + 9
const RIDE_W = HALF_W - 0.7 // أقصى انحراف جانبي
const SAFE_ZONE = START_X + 90 // بداية آمنة بلا مخاطر
const Y_MIN = -6
const Y_MAX = 11
const CRASH_TILT = 1.8 // زاوية التحطّم عند الهبوط بالنسبة لميل السطح
const FLIP_RATE = 9.6
const JUMP_V = 10.6
const LAND_TOL = 0.75 // أقصى انخفاض تحت حافة منصة الهبوط قبل الاصطدام بها
const BOOST_TIME = 1.3
const CRASH_ANIM = 1.1 // ثوانٍ من التدحرج قبل شاشة النهاية
const HINT_UNTIL = 900 // التلميحات تظهر في أول هذه المسافة فقط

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
  scene.fog = new THREE.Fog(0x05161d, 60, 170)

  const BASE_FOV = 60
  const camera = new THREE.PerspectiveCamera(BASE_FOV, size.aspect, 0.1, 500)
  let aspect = size.aspect

  scene.add(new THREE.HemisphereLight(0x9fe8ff, 0x0a2530, 1.15))
  const sun = new THREE.DirectionalLight(0xffe9b0, 1.6)
  sun.position.set(-10, 18, 12)
  scene.add(sun)
  const rim = new THREE.DirectionalLight(0x37e6ff, 0.9)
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
  const lipMat = new THREE.MeshBasicMaterial({ color: 0xffb02e }) // حافة قبل حفرة: «اقفز هنا»
  const goldMat = new THREE.MeshBasicMaterial({ color: 0xffc95a })
  const coinMat = new THREE.MeshLambertMaterial({ color: 0xffc32f, emissive: 0x6b4a00 })
  const barrierA = new THREE.MeshLambertMaterial({ color: 0xe0413a, emissive: 0x3a0806 })
  const barrierB = new THREE.MeshLambertMaterial({ color: 0xf4efe6, emissive: 0x202020 })
  const wallMat = new THREE.MeshLambertMaterial({ color: 0x8a2be2, emissive: 0x2a0a4a })
  const wallGlow = new THREE.MeshBasicMaterial({ color: 0xd59bff })
  const boostMat = new THREE.MeshBasicMaterial({ color: 0xffc95a, transparent: true, opacity: 0.9 })

  function makePrism(x0, y0, x1, y1, halfW, thick) {
    const T = [
      [x0, y0, -halfW],
      [x0, y0, halfW],
      [x1, y1, halfW],
      [x1, y1, -halfW],
    ]
    const B = T.map(([x, y, z]) => [x, y - thick, z])
    const quads = [
      [T[0], T[1], T[2], T[3]],
      [B[3], B[2], B[1], B[0]],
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
  const obstacles = []
  const boosts = []
  let cursorX = START_X
  let cursorY = 0
  let archAt = START_X + 45
  let lastFlat = true
  let lastWall = false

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

  /** شريط برتقالي على حافة المنصة قبل الحفرة — إشارة القفز */
  function addLip(seg) {
    const lip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, HALF_W * 2), lipMat)
    lip.position.set(seg.x1 - 0.25, seg.y1 + 0.06, 0)
    seg.group.add(lip)
  }

  function addArch(x, y) {
    const g = new THREE.Group()
    const postGeo = new THREE.BoxGeometry(0.46, 6.4, 0.46)
    for (const zEdge of [-HALF_W - 0.5, HALF_W + 0.5]) {
      const post = new THREE.Mesh(postGeo, goldMat)
      post.position.set(x, y + 3.2, zEdge)
      g.add(post)
    }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, HALF_W * 2 + 1.5), goldMat)
    bar.position.set(x, y + 6.5, 0)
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

  function coinLine(x0, x1, y0, y1 = y0, zFn = null) {
    const n = Math.max(2, Math.floor((x1 - x0) / 7))
    const lane = (Math.random() - 0.5) * (HALF_W * 1.1)
    for (let i = 1; i <= n; i++) {
      const f = i / (n + 1)
      const x = x0 + (x1 - x0) * f
      addCoin(x, y0 + (y1 - y0) * f + 1.25, zFn ? zFn(x) : lane)
    }
  }

  function coinArc(x, y) {
    for (let i = 0; i < 3; i++) {
      addCoin(x + i * 3.2, y + 2.2 + Math.sin((i + 1) * 0.9) * 1.4, (Math.random() - 0.5) * 2)
    }
  }

  /** حاجز: kind 'half' يسدّ نصف المسار، 'wall' يسدّه كله (اقفز) */
  function addObstacle(x, y, kind) {
    const g = new THREE.Group()
    let z0 = -HALF_W
    let z1 = HALF_W
    let h = 0.85
    if (kind === 'half') {
      const side = Math.random() < 0.5 ? -1 : 1
      z0 = side < 0 ? -HALF_W : -0.15
      z1 = side < 0 ? 0.15 : HALF_W
      h = 1.15
      const w = z1 - z0
      const n = 4
      for (let i = 0; i < n; i++) {
        const block = new THREE.Mesh(new THREE.BoxGeometry(0.5, h, w / n - 0.04), i % 2 ? barrierB : barrierA)
        block.position.set(x, y + h / 2, z0 + (w / n) * (i + 0.5))
        g.add(block)
      }
    } else {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.55, h, HALF_W * 2), wallMat)
      wall.position.set(x, y + h / 2, 0)
      g.add(wall)
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, HALF_W * 2 + 0.1), wallGlow)
      glow.position.set(x, y + h + 0.04, 0)
      g.add(glow)
    }
    scene.add(g)
    obstacles.push({ x, y, z0, z1, h, kind, group: g, hit: false })
    return { z0, z1 }
  }

  function addBoost(x, y) {
    const g = new THREE.Group()
    for (let i = 0; i < 3; i++) {
      const chevron = new THREE.Group()
      for (const s of [-1, 1]) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.28), boostMat)
        arm.position.set(0, 0, s * 0.55)
        arm.rotation.y = s * 0.6
        chevron.add(arm)
      }
      chevron.position.set(x + i * 0.9, y + 0.05, 0)
      g.add(chevron)
    }
    scene.add(g)
    boosts.push({ x, x1: x + 2.6, y, group: g, used: false })
  }

  // ── مولّد المسار ─────────────────────────────────────────
  function flatRun(len, difficulty, allowHazard = true) {
    const x0 = cursorX
    const x1 = cursorX + len
    const seg = addSegment(x0, x1, cursorY, cursorY)
    let hazardZ = null
    lastWall = false
    if (allowHazard && x0 > SAFE_ZONE && len >= 24) {
      const r = Math.random()
      const pHazard = 0.35 + difficulty * 0.4
      if (r < pHazard) {
        // مسافة رؤية قبل الحاجز، ومسافة هبوط بعده قبل أي حفرة تالية
        const ox = x0 + 11 + Math.random() * (len - 24)
        const kind = difficulty > 0.2 && Math.random() < 0.3 + difficulty * 0.25 ? 'wall' : 'half'
        hazardZ = { x: ox, ...addObstacle(ox, cursorY, kind), kind }
        lastWall = kind === 'wall'
      } else if (r < pHazard + 0.16) {
        addBoost(x0 + 6 + Math.random() * (len - 12), cursorY)
      }
    }
    if (hazardZ && hazardZ.kind === 'half') {
      // العملات في الحارة المفتوحة قرب الحاجز
      const free = hazardZ.z0 <= -HALF_W ? HALF_W * 0.5 : -HALF_W * 0.5
      coinLine(x0, x1, cursorY, cursorY, (x) => (Math.abs(x - hazardZ.x) < 8 ? free : free * 0.4))
    } else if (hazardZ) {
      coinArc(hazardZ.x - 1.5, cursorY)
    } else {
      coinLine(x0, x1, cursorY)
    }
    cursorX = x1
    lastFlat = true
    return seg
  }

  function generateAhead(px) {
    let guard = 0
    while (cursorX < px + 300 && guard++ < 90) {
      const travelled = cursorX - START_X
      const difficulty = clamp(travelled / 2200, 0, 1)

      if (cursorX < SAFE_ZONE) {
        flatRun(22, 0, false)
      } else {
        const roll = Math.random()
        if (roll < 0.36) {
          flatRun(20 + Math.random() * 18, difficulty)
        } else if (roll < 0.58) {
          // تلة متصلة لطيفة (الميل ≤ 0.28)
          const len = 20 + Math.random() * 14
          const dir = cursorY > 3 ? -1 : cursorY < -3 ? 1 : Math.random() < 0.5 ? -1 : 1
          const y1 = clamp(cursorY + dir * (1.8 + Math.random() * 4.2), Y_MIN, Y_MAX)
          addSegment(cursorX, cursorX + len, cursorY, y1)
          coinLine(cursorX, cursorX + len, cursorY, y1)
          cursorY = y1
          cursorX += len
          lastFlat = false
        } else if (roll < 0.84) {
          // حفرة على نفس الارتفاع — دائماً بعد أرض مسطحة، حتى لا يسقطك منحدر نازل فيها
          // بعد منحدر نازل أو حاجز يُقفز فوقه: أرض مسطحة أولاً حتى لا تهبط القفزة داخل الحفرة
          if (!lastFlat || lastWall) flatRun(lastWall ? 30 : 10, difficulty, false)
          const prev = segs[segs.length - 1]
          addLip(prev)
          // أصغر حفرة تُعبر بالسرعة وحدها، وأكبرها يحتاج قفزة مع غاز
          const gap = 3.2 + difficulty * 8.5 + Math.random() * (2 + difficulty * 2)
          coinArc(cursorX + gap * 0.25, cursorY + 0.6)
          cursorX += gap
          // منصة الهبوط تطول مع السرعة: القفزة السريعة لا تتجاوزها إلى حفرة تالية
          flatRun(20 + difficulty * 18 + Math.random() * 12, difficulty, false)
        } else {
          // كيكر: صعود حاد يطلق الدراجة، ثم منصة هبوط طويلة
          if (!lastFlat) flatRun(8, difficulty, false)
          const y1 = clamp(cursorY + 5 + Math.random() * 3, Y_MIN, Y_MAX)
          addSegment(cursorX, cursorX + 14, cursorY, y1)
          cursorY = y1
          cursorX += 14
          coinArc(cursorX + 4, cursorY)
          cursorX += 3
          flatRun(40 + Math.random() * 18, difficulty, false)
        }
      }

      if (cursorX > archAt) {
        addArch(cursorX, cursorY)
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

  function trimList(list, px, back, getX = (o) => o.x1 ?? o.x) {
    for (let i = list.length - 1; i >= 0; i--) {
      if (getX(list[i]) < px - back) {
        scene.remove(list[i].group || list[i].mesh)
        disposeMeshes(list[i].group || list[i].mesh)
        list.splice(i, 1)
      }
    }
  }
  function trim(px) {
    trimList(segs, px, 70)
    trimList(props, px, 70)
    trimList(obstacles, px, 40, (o) => o.x)
    trimList(boosts, px, 40)
    for (let i = coins.length - 1; i >= 0; i--) {
      if (coins[i].x < px - 40 || coins[i].taken) {
        scene.remove(coins[i].mesh)
        disposeMeshes(coins[i].mesh)
        coins.splice(i, 1)
      }
    }
  }

  // ── الدراجة والراكب ──────────────────────────────────────
  const bike = createBikeModel(THREE)
  const bikeGroup = bike.group
  scene.add(bikeGroup)
  // ضوء أمامي حقيقي يتبع الدراجة ويضيء المسار
  const headLight = new THREE.PointLight(0xfff1c0, 18, 14, 1.6)
  scene.add(headLight)

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 18),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.scale.set(1.3, 0.6, 1)
  scene.add(shadow)

  // ── جزيئات (غبار الهبوط، شرر التحطّم، وهج التعزيز) ────────
  const PCOUNT = 160
  const pPos = new Float32Array(PCOUNT * 3)
  const pCol = new Float32Array(PCOUNT * 3)
  const parts = Array.from({ length: PCOUNT }, () => ({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, r: 1, g: 1, b: 1 }))
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3))
  const pMat = new THREE.PointsMaterial({ size: 0.34, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  // نقطة دائرية ناعمة بدل المربع (في المتصفح فقط)
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas')
    c.width = c.height = 32
    const g2 = c.getContext('2d')
    if (g2) {
      const grd = g2.createRadialGradient(16, 16, 0, 16, 16, 16)
      grd.addColorStop(0, 'rgba(255,255,255,1)')
      grd.addColorStop(0.45, 'rgba(255,255,255,0.55)')
      grd.addColorStop(1, 'rgba(255,255,255,0)')
      g2.fillStyle = grd
      g2.fillRect(0, 0, 32, 32)
      pMat.map = new THREE.CanvasTexture(c)
    }
  }
  const particles = new THREE.Points(pGeo, pMat)
  particles.frustumCulled = false
  scene.add(particles)
  let pNext = 0
  function emit(n, x, y, z, color, speed = 4, up = 3, life = 0.6) {
    for (let i = 0; i < n; i++) {
      const p = parts[pNext]
      pNext = (pNext + 1) % PCOUNT
      p.life = p.max = life * (0.6 + Math.random() * 0.6)
      p.vx = (Math.random() - 0.5) * speed
      p.vy = Math.random() * up
      p.vz = (Math.random() - 0.5) * speed
      p.r = color[0]
      p.g = color[1]
      p.b = color[2]
      const k = (pNext === 0 ? PCOUNT : pNext) - 1
      pPos[k * 3] = x
      pPos[k * 3 + 1] = y
      pPos[k * 3 + 2] = z
    }
  }
  function stepParticles(dt) {
    for (let i = 0; i < PCOUNT; i++) {
      const p = parts[i]
      if (p.life <= 0) {
        pCol[i * 3] = pCol[i * 3 + 1] = pCol[i * 3 + 2] = 0
        continue
      }
      p.life -= dt
      p.vy -= 9 * dt
      pPos[i * 3] += p.vx * dt
      pPos[i * 3 + 1] += p.vy * dt
      pPos[i * 3 + 2] += p.vz * dt
      const f = Math.max(0, p.life / p.max)
      pCol[i * 3] = p.r * f
      pCol[i * 3 + 1] = p.g * f
      pCol[i * 3 + 2] = p.b * f
    }
    pGeo.attributes.position.needsUpdate = true
    pGeo.attributes.color.needsUpdate = true
  }
  const DUST = [0.35, 0.75, 0.85]
  const SPARK = [1, 0.7, 0.25]
  const GOLD = [1, 0.8, 0.3]

  // ── حالة الجولة ──────────────────────────────────────────
  const st = {
    x: RIDE_START, y: 0, z: 0,
    vx: 16, vy: 0,
    pitch: 0, totalRot: 0,
    grounded: true, coyote: 0,
  }
  let running = false
  let paused = false
  let gameOver = false
  let crashing = 0
  let crashReason = ''
  let coinsGot = 0
  let trickScore = 0
  let trickFlash = 0
  let boostT = 0
  let boostFlash = 0
  let lastSlope = 0
  let lastGroundY = 0
  let shake = 0
  let hint = ''
  let danger = '' // الخطر القادم دائماً؛ hint هو نفسه لكن في أول الجولة فقط
  let flipsTotal = 0
  const crashVel = { x: 0, y: 0, spin: 0 }

  // النقاط: كل 10 وحدات مسافة = نقطة، كل عملة = 5، كل شقلبة كاملة = 50
  function liveScore() {
    return Math.max(0, Math.floor((st.x - RIDE_START) / 10)) + coinsGot * 5 + trickScore
  }

  function clearTrack() {
    for (const list of [segs, props, obstacles, boosts]) {
      for (const o of list) { scene.remove(o.group); disposeMeshes(o.group) }
      list.length = 0
    }
    for (const c of coins) { scene.remove(c.mesh); disposeMeshes(c.mesh) }
    coins.length = 0
  }

  function reset() {
    clearTrack()
    cursorX = START_X
    cursorY = 0
    archAt = START_X + 45
    lastFlat = true
    lastWall = false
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
    boostT = 0
    boostFlash = 0
    lastSlope = 0
    lastGroundY = 0
    crashing = 0
    crashReason = ''
    hint = ''
    flipsTotal = 0
    shake = 0
    for (const p of parts) p.life = 0
    bikeGroup.rotation.set(0, 0, 0)
    bikeGroup.position.set(st.x, 0, 0)
  }

  function crash(reason) {
    if (!running) return
    running = false
    crashing = CRASH_ANIM
    crashReason = reason
    crashVel.x = Math.max(4, st.vx * 0.35)
    crashVel.y = reason === 'pit' ? 2 : 7
    crashVel.spin = (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 3)
    shake = 0.6
    emit(40, st.x + 0.6, st.y + 0.8, st.z, SPARK, 9, 6, 0.8)
    noise({ dur: 0.45, gain: 0.16 })
    beep({ freq: 140, dur: 0.3, type: 'sawtooth', gain: 0.05, slide: -80 })
  }

  function land(sy, slope = 0) {
    const surfaceAng = Math.atan(slope)
    const norm = normAng(st.pitch - surfaceAng)
    if (Math.abs(norm) > CRASH_TILT) {
      st.y = sy
      st.pitch = normAng(st.pitch)
      crash('landing')
      return
    }
    const impact = clamp(-st.vy / 14, 0.2, 1.4)
    const flips = Math.floor(st.totalRot / (Math.PI * 2) + 0.15)
    if (flips > 0) {
      trickScore += flips * 50
      flipsTotal += flips
      trickFlash = 1.4
      beep({ freq: 720 + (flips - 1) * 20, dur: 0.16, type: 'triangle', gain: 0.06, slide: 320 })
      emit(18, st.x, sy + 0.3, st.z, GOLD, 6, 4, 0.7)
    } else if (Math.abs(norm) < 0.22) {
      beep({ freq: 210, dur: 0.08, type: 'sine', gain: 0.04 })
    } else {
      beep({ freq: 150, dur: 0.1, type: 'sine', gain: 0.05 })
    }
    emit(Math.round(8 + impact * 10), st.x - 0.5, sy + 0.1, st.z, DUST, 5, 2.2, 0.55)
    bike.bump(impact)
    shake = Math.max(shake, 0.12 * impact)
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
    paused = false
    gameOver = false
  }

  // ── التلميحات (أول الجولة فقط) ───────────────────────────
  let dangerDist = 0
  /** أقرب خطر أمام الدراجة: 'jump' أو 'steerLeft' أو 'steerRight' */
  function computeDanger() {
    const look = 15 + st.vx * 0.35
    let best = ''
    let bestD = Infinity
    const seg = surfaceAt(st.x)
    if (seg && seg.x1 - st.x < look) {
      const next = surfaceAt(seg.x1 + 0.6)
      if (!next) {
        let gapEnd = seg.x1 + 0.6
        while (!surfaceAt(gapEnd) && gapEnd < seg.x1 + 30) gapEnd += 0.5
        if (gapEnd - seg.x1 > 4.2) {
          best = 'jump'
          bestD = seg.x1 - st.x
        }
      }
    }
    for (const o of obstacles) {
      const d = o.x - st.x
      if (d < 0 || d > look || d >= bestD) continue
      if (o.kind === 'wall') {
        best = 'jump'
        bestD = d
      } else if (st.z >= o.z0 - 0.4 && st.z <= o.z1 + 0.4) {
        best = o.z0 <= -HALF_W ? 'steerRight' : 'steerLeft'
        bestD = d
      }
    }
    dangerDist = best ? bestD : 0
    return best
  }

  // ── الحلقة ───────────────────────────────────────────────
  const lookAt = new THREE.Vector3()
  const desired = new THREE.Vector3()

  function placeBike() {
    bikeGroup.position.set(st.x, st.y + 0.02, st.z)
  }

  function updateCamera(dt, t) {
    const wide = aspect < 0.85 ? 1.35 : 1
    const speedPull = clamp((st.vx - 20) / 25, 0, 1)
    desired.set(st.x - (7.4 + speedPull * 1.6) * wide, st.y + 4.1, st.z * 0.55 + 6.0 * wide)
    camera.position.lerp(desired, Math.min(1, dt * 6.5))
    if (shake > 0) {
      camera.position.x += (Math.random() - 0.5) * shake
      camera.position.y += (Math.random() - 0.5) * shake
      shake = Math.max(0, shake - dt * 1.6)
    }
    lookAt.set(st.x + 7.5, st.y + 1.1, st.z * 0.6)
    camera.lookAt(lookAt)
    const fov = BASE_FOV + speedPull * 8 + (boostT > 0 ? 6 : 0)
    if (Math.abs(camera.fov - fov) > 0.05) {
      camera.fov += (fov - camera.fov) * Math.min(1, dt * 4)
      camera.updateProjectionMatrix()
    }
    stars.position.x = st.x
    stars.rotation.y = t * 0.01
  }

  function update(dt, t) {
    stepParticles(dt)

    if (paused) return

    // رسوم التحطّم: الدراجة تتدحرج ثم تظهر شاشة النهاية
    if (crashing > 0) {
      crashing -= dt
      crashVel.y -= GRAVITY * 0.8 * dt
      st.x += crashVel.x * dt
      st.y += crashVel.y * dt
      crashVel.x *= 1 - dt * 1.2
      const seg = surfaceAt(st.x)
      const sy = seg ? seg.y0 + ((seg.y1 - seg.y0) / Math.max(0.001, seg.x1 - seg.x0)) * (st.x - seg.x0) : null
      if (sy !== null && st.y < sy && crashReason !== 'pit') {
        st.y = sy
        crashVel.y = Math.abs(crashVel.y) * 0.35
        if (crashVel.y > 1.5) emit(6, st.x, sy + 0.2, st.z, SPARK, 6, 3, 0.4)
      }
      st.pitch += crashVel.spin * dt
      bikeGroup.rotation.z = st.pitch
      bikeGroup.rotation.x += dt * crashVel.spin * 0.3
      placeBike()
      updateCamera(dt, t)
      if (crashing <= 0) gameOver = true
      return
    }

    const throttle = input.held('up') || input.axis.y > 0.3
    const brake = input.held('down') || input.axis.y < -0.3
    const steer = clamp(input.axis.x, -1, 1)
    const flipHeld = input.held('dash') || input.held('fire')
    const wantFlip = running && !st.grounded && flipHeld

    if (!running) {
      placeBike()
      bike.pose({}, dt)
      // لقطة عرض تدور ببطء حول الدراجة، والدراجة في الثلث العلوي فوق لوحة البداية
      const a = 0.9 + Math.sin(t * 0.25) * 0.6
      camera.position.set(st.x + Math.cos(a) * 4.6, st.y + 1.5, st.z + Math.sin(a) * 4.6)
      camera.lookAt(st.x + 0.1, st.y - 0.5, st.z)
      shadow.position.set(st.x, st.y + 0.03, st.z)
      headLight.position.set(st.x + 2.2, st.y + 1.4, st.z)
      stars.rotation.y = t * 0.01
      return
    }

    // السرعة
    const travelled = st.x - RIDE_START
    const maxSpeed = 24 + Math.min(18, travelled / 70) + (boostT > 0 ? 12 : 0)
    const target = brake ? 7 : throttle || boostT > 0 ? maxSpeed : maxSpeed * 0.62
    st.vx += (target - st.vx) * Math.min(1, dt * (brake ? 3.6 : boostT > 0 ? 4 : 1.5))
    st.vx = clamp(st.vx, 5, 52)
    if (boostT > 0) boostT -= dt

    const prevX = st.x
    st.x += st.vx * dt
    st.z = clamp(st.z + steer * 8.5 * dt, -RIDE_W, RIDE_W)

    const seg = surfaceAt(st.x)
    const slope = seg ? (seg.y1 - seg.y0) / Math.max(0.001, seg.x1 - seg.x0) : 0
    const sy = seg ? seg.y0 + slope * (st.x - seg.x0) : null

    const jumpTap = input.pressed('jump') || input.swipe === 'up'

    if (st.grounded) {
      st.coyote = 0.12
      if (sy === null) {
        leaveGround(clamp(lastSlope, -1, 1) * st.vx * 0.55, clamp(Math.atan(lastSlope), -0.7, 0.7))
      } else if (jumpTap) {
        st.y = sy
        st.totalRot = 0
        st.pitch = clamp(Math.atan(slope), -0.7, 0.7)
        leaveGround(JUMP_V, st.pitch)
        emit(6, st.x - 0.6, sy + 0.1, st.z, DUST, 3, 1.5, 0.4)
        beep({ freq: 420, dur: 0.1, type: 'triangle', gain: 0.05, slide: 220 })
      } else {
        st.y = sy
        lastSlope = slope
        lastGroundY = sy
        st.pitch = clamp(Math.atan(slope), -0.7, 0.7)
      }
    } else {
      st.coyote = Math.max(0, st.coyote - dt)
      if (st.coyote > 0 && jumpTap && st.vx > 0) {
        st.vy = Math.max(st.vy, JUMP_V + 1.2)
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
        st.pitch -= normAng(st.pitch) * Math.min(1, dt * 5.5)
      }

      if (sy !== null && st.vy <= 0 && st.y <= sy) {
        if (st.y < sy - LAND_TOL - Math.max(0, -st.vy) * dt) {
          // سقط في الحفرة واصطدم بحافة منصة الهبوط
          crash('pit')
        } else {
          land(sy, slope)
        }
      } else if (st.y < lastGroundY - 8) {
        crash('pit')
      }
    }

    // الحواجز (مسح بين الموضع السابق والحالي حتى لا تُتجاوز على سرعة عالية)
    if (running) {
      for (const o of obstacles) {
        if (o.hit) continue
        if (o.x < prevX - 0.9 || o.x > st.x + 0.9) continue
        const inLane = st.z + 0.32 > o.z0 && st.z - 0.32 < o.z1
        const clearance = st.y - o.y
        if (inLane && clearance < o.h - 0.05) {
          o.hit = true
          crash(o.kind === 'wall' ? 'wall' : 'barrier')
          break
        }
      }
    }

    // منصات التعزيز
    if (running && st.grounded) {
      for (const b of boosts) {
        if (b.used || st.x < b.x || st.x > b.x1 + 0.6) continue
        b.used = true
        boostT = BOOST_TIME
        boostFlash = 1.2
        st.vx = Math.min(52, st.vx + 8)
        beep({ freq: 520, dur: 0.22, type: 'sawtooth', gain: 0.04, slide: 600 })
        emit(16, st.x, st.y + 0.3, st.z, GOLD, 4, 2.5, 0.5)
      }
    }
    if (boostT > 0 && Math.random() < 0.6) emit(1, st.x - 0.9, st.y + 0.8, st.z + 0.2, [0.4, 0.95, 1], 1, 0.5, 0.35)
    if (boostFlash > 0) boostFlash -= dt

    // العملات
    const cy = st.y + 0.9
    for (const c of coins) {
      if (c.taken) continue
      if (Math.abs(c.x - st.x) < 1.4 && Math.abs(c.z - st.z) < 1.8 && Math.abs(c.y - cy) < 2.0) {
        c.taken = true
        coinsGot += 1
        emit(5, c.x, c.y, c.z, GOLD, 3, 2, 0.35)
        beep({ freq: 880, dur: 0.07, type: 'square', gain: 0.05, slide: 240 })
      }
      c.mesh.rotation.z += dt * 3.4
    }

    // المرئيات
    bikeGroup.rotation.z = st.pitch
    bikeGroup.rotation.x = -steer * 0.22
    bikeGroup.rotation.y = -steer * 0.1
    placeBike()
    bike.pose({ throttle: throttle || boostT > 0, brake, steer, air: !st.grounded, flipping: wantFlip }, dt)
    bike.roll(st.vx, dt)
    bike.setExhaust(throttle || boostT > 0 ? 1 : 0.2)
    headLight.position.set(st.x + 2.4, st.y + 1.3, st.z)

    const hasGround = sy !== null
    const groundY = hasGround ? sy : st.y
    shadow.position.set(st.x, groundY + 0.03, st.z)
    shadow.visible = st.grounded || (hasGround && st.y - groundY < 12)
    const spread = clamp(1 - (st.y - groundY) / 12, 0.35, 1)
    shadow.scale.set(1.3 * spread, 0.6 * spread, 1)
    shadow.material.opacity = 0.3 * spread

    if (trickFlash > 0) trickFlash -= dt
    danger = computeDanger()
    hint = st.x - RIDE_START < HINT_UNTIL ? danger : ''

    updateCamera(dt, t)
    generateAhead(st.x)
    trim(st.x)
  }

  function resize(next) {
    aspect = next.aspect || next.width / Math.max(1, next.height)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }

  reset()
  camera.position.set(st.x - 6, st.y + 3.4, st.z + 6.2)
  camera.lookAt(st.x + 0.6, st.y + 1.0, st.z)

  return {
    scene,
    camera,
    update,
    resize,
    start,
    setInput(action, down) {
      input.press(action, down)
    },
    setPaused(v) {
      if (!running) return
      paused = !!v
    },
    isPaused() {
      return paused
    },
    state() {
      return {
        running,
        paused,
        gameOver,
        crashing: crashing > 0,
        reason: crashReason,
        score: liveScore(),
        distance: Math.max(0, Math.floor(st.x - RIDE_START)),
        speed: Math.round(st.vx * 3.4),
        height: Math.round(st.y * 10),
        coins: coinsGot,
        flips: flipsTotal,
        trick: Math.max(0, trickFlash),
        boost: Math.max(0, boostFlash),
        airborne: !st.grounded,
        tilt: normAng(st.pitch),
        hint,
        danger,
        dangerDist,
      }
    },
    dispose() {
      if (pMat.map) pMat.map.dispose()
      for (const m of [deckMat, edgeMat, lipMat, goldMat, coinMat, barrierA, barrierB, wallMat, wallGlow, boostMat, pMat, ...bike.materials]) m.dispose()
    },
  }
}

export { WHEEL_R }
