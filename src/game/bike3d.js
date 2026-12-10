/**
 * سباق الدراجات 3D — Three.js (الإصدار 3)
 *
 * مسار ملكي مولّد من بذرة (seed): الوضع اللانهائي ببذرة عشوائية، و«مسار اليوم»
 * ببذرة التاريخ فيلعبه الجميع بالشكل نفسه.
 *
 * المخاطر: حفر (اقفز عند الشريط البرتقالي)، حواجز نصف المسار وحواجز متحركة
 * (انحرف أو اقفز)، وجدران كاملة (اقفز)، وهبوط مائل بعد الشقلبة.
 * المكافآت: عملات، تعزيز، قوى مؤقتة (درع، مغناطيس، حركة بطيئة)، شقلبات خلفية
 * وأمامية، ويلي، ومرور قريب — وكلها تضاعف بالسلسلة (كومبو).
 * العوالم تتبدل كل 1000 متر: ليل ملكي، صحراء ذهبية، مدينة نيون، جليد، فضاء.
 *
 * العدالة مضمونة في المولّد: الأرض لا ترتفع عبر حفرة، والحفرة بعد أرض مسطحة
 * فقط، ولا حفرة بعد جدار مباشرة، ومنصات الهبوط تطول مع السرعة.
 *
 * يُستخدم من <GameCanvas3D setup={createBike3D} />، ويُضبط قبل start() بـ configure().
 */
import { clamp, sfx, rng } from '../lib/game3d'
import { createBikeModel, WHEEL_R } from './bikeModel'

function disposeMeshes(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose()
  })
}

const HALF_W = 3.1
const THICK = 3.2
const GRAVITY = 26
const START_X = -18
const RIDE_START = START_X + 9
const RIDE_W = HALF_W - 0.7
const SAFE_ZONE = START_X + 90
const Y_MIN = -6
const Y_MAX = 11
const CRASH_TILT = 1.8
const FLIP_RATE = 9.6
const JUMP_V = 10.6
const LAND_TOL = 0.75
const BOOST_TIME = 1.3
const CRASH_ANIM = 1.5
const HINT_UNTIL = 900
const COMBO_TIME = 5 // ثوانٍ لإبقاء السلسلة حيّة بين حركة وأخرى
const BIOME_LEN = 1000
const GHOST_HZ = 10
const GROUND_Y = Y_MIN - THICK - 7 // أرض العالم تحت أخفض نقطة في المسار
const SUPPORT_EVERY = 22
const LAMP_EVERY = 32

/** العوالم: تتبدل كل BIOME_LEN متر وتتداخل ألوانها تدريجياً */
export const BIOMES = [
  { key: 'night', bg: 0x05161d, deck: 0x123845, edge: 0x37e6ff, sky: 0x9fe8ff, ground: 0x08202a, prop: 0x1f5c55, accent: 0xffc95a, star: 0xbfefff },
  { key: 'desert', bg: 0x2a1408, deck: 0x6b4423, edge: 0xffb347, sky: 0xffd9a0, ground: 0x4a2711, prop: 0xa8683a, accent: 0xffe08a, star: 0xffe2b0 },
  { key: 'neon', bg: 0x0d0420, deck: 0x1e1240, edge: 0xff3cf2, sky: 0xc4a3ff, ground: 0x10052a, prop: 0x1d1548, accent: 0x3cf2ff, star: 0xff9cf7 },
  { key: 'ice', bg: 0x0a1f33, deck: 0x2f5f80, edge: 0xbdf3ff, sky: 0xe6fbff, ground: 0x2a5878, prop: 0xcdeeff, accent: 0x9fe8ff, star: 0xffffff },
  { key: 'space', bg: 0x02030a, deck: 0x1a1d33, edge: 0xffd34d, sky: 0x8fa0ff, ground: 0x070818, prop: 0x5d4fa8, accent: 0xffd34d, star: 0xffffff },
]

const POWERS = ['shield', 'magnet', 'slow']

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
  const bgColor = new THREE.Color(BIOMES[0].bg)
  scene.background = bgColor
  scene.fog = new THREE.Fog(BIOMES[0].bg, 60, 170)

  const BASE_FOV = 60
  const camera = new THREE.PerspectiveCamera(BASE_FOV, size.aspect, 0.1, 500)
  let aspect = size.aspect

  const hemi = new THREE.HemisphereLight(BIOMES[0].sky, BIOMES[0].ground, 1.15)
  scene.add(hemi)
  const sun = new THREE.DirectionalLight(0xffe9b0, 1.6)
  sun.position.set(-10, 18, 12)
  scene.add(sun)
  const rim = new THREE.DirectionalLight(0x37e6ff, 0.9)
  rim.position.set(12, 6, -14)
  scene.add(rim)

  // ── الإعدادات (configure قبل start) ──────────────────────
  const cfg = {
    mode: 'endless',
    seed: 1,
    upgrades: { engine: 0, suspension: 0, nitro: 0 },
    look: null,
    ghost: null,
    quality: 'high',
    autoGas: false,
  }
  let R = rng(1)

  // ── نجوم ─────────────────────────────────────────────────
  const starPos = []
  for (let i = 0; i < 460; i++) {
    starPos.push((Math.random() - 0.5) * 460, 16 + Math.random() * 110, (Math.random() - 0.5) * 460)
  }
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
  const starMat = new THREE.PointsMaterial({ color: BIOMES[0].star, size: 1.1, transparent: true, opacity: 0.85, depthWrite: false })
  const stars = new THREE.Points(starGeo, starMat)
  scene.add(stars)

  // ── الأرض والأفق: المسار جسر فوق عالم، لا شريط معلّق في فراغ ──
  const groundMat = new THREE.MeshLambertMaterial({ color: BIOMES[0].ground })
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1000), groundMat)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = GROUND_Y
  scene.add(ground)
  const grid = new THREE.GridHelper(600, 60, 0xffffff, 0xffffff)
  grid.material.color.setHex(BIOMES[0].edge)
  grid.material.transparent = true
  grid.material.opacity = 0.1
  grid.material.depthWrite = false
  grid.position.y = GROUND_Y + 0.03
  scene.add(grid)
  // سلاسل جبال بعيدة (لا يغطيها الضباب) تعطي أفقاً وعمقاً
  const mountainMat = new THREE.MeshBasicMaterial({ color: BIOMES[0].bg, fog: false })
  const mountains = new THREE.Group()
  {
    let seed = 7
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (const side of [-1, 1]) {
      for (let i = 0; i < 16; i++) {
        const h = 30 + r() * 60
        const rad = 28 + r() * 40
        const m = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 5), mountainMat)
        m.position.set(-380 + i * 52 + r() * 30, GROUND_Y + h / 2 - 2, side * (190 + r() * 60))
        m.rotation.y = r() * 3
        mountains.add(m)
      }
    }
  }
  scene.add(mountains)
  function followWorld() {
    ground.position.x = st.x
    grid.position.x = Math.round(st.x / 10) * 10
    mountains.position.x = st.x
  }

  // ── مواد مشتركة ──────────────────────────────────────────
  const deckMat = new THREE.MeshLambertMaterial({ color: BIOMES[0].deck, side: THREE.DoubleSide })
  const edgeMat = new THREE.MeshBasicMaterial({ color: BIOMES[0].edge })
  const propMat = new THREE.MeshLambertMaterial({ color: BIOMES[0].prop, emissive: 0x000000 })
  const accentMat = new THREE.MeshBasicMaterial({ color: BIOMES[0].accent })
  const pillarMat = new THREE.MeshLambertMaterial({ color: BIOMES[0].deck })
  const lampPostMat = new THREE.MeshLambertMaterial({ color: 0x2a3340 })
  const lipMat = new THREE.MeshBasicMaterial({ color: 0xffb02e })
  const goldMat = new THREE.MeshBasicMaterial({ color: 0xffc95a })
  const coinMat = new THREE.MeshLambertMaterial({ color: 0xffc32f, emissive: 0x6b4a00 })
  const barrierA = new THREE.MeshLambertMaterial({ color: 0xe0413a, emissive: 0x3a0806 })
  const barrierB = new THREE.MeshLambertMaterial({ color: 0xf4efe6, emissive: 0x202020 })
  const moverMat = new THREE.MeshLambertMaterial({ color: 0xff7a1a, emissive: 0x4a1a00 })
  const wallMat = new THREE.MeshLambertMaterial({ color: 0x8a2be2, emissive: 0x2a0a4a })
  const wallGlow = new THREE.MeshBasicMaterial({ color: 0xd59bff })
  const boostMat = new THREE.MeshBasicMaterial({ color: 0xffc95a, transparent: true, opacity: 0.9 })
  const powerMats = {
    shield: new THREE.MeshBasicMaterial({ color: 0x5ef0ff, transparent: true, opacity: 0.9 }),
    magnet: new THREE.MeshBasicMaterial({ color: 0xff5edb, transparent: true, opacity: 0.9 }),
    slow: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 }),
  }
  const shieldMat = new THREE.MeshBasicMaterial({ color: 0x5ef0ff, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide })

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
  const powers = []
  let cursorX = START_X
  let cursorY = 0
  let archAt = START_X + 45
  let decoAt = START_X + 20
  let supportAt = START_X + 8
  let lampAt = START_X + 14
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
    const yAt = (x) => y0 + (dy / Math.max(0.001, dx)) * (x - x0)
    const rich = cfg.quality !== 'low'
    // أعمدة تحمل المسار حتى الأرض
    while (supportAt < x1) {
      if (supportAt >= x0 && rich) {
        const h = yAt(supportAt) - THICK - GROUND_Y
        if (h > 0.5) {
          const col = new THREE.Mesh(new THREE.BoxGeometry(1.2, h, 1.8), pillarMat)
          col.position.set(supportAt, GROUND_Y + h / 2, 0)
          g.add(col)
          const cap = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, HALF_W * 1.6), pillarMat)
          cap.position.set(supportAt, yAt(supportAt) - THICK - 0.2, 0)
          g.add(cap)
        }
      }
      supportAt += SUPPORT_EVERY
    }
    // أعمدة إنارة على الحافتين
    while (lampAt < x1) {
      if (lampAt >= x0 && rich) {
        const ly = yAt(lampAt)
        for (const side of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.6, 0.14), lampPostMat)
          post.position.set(lampAt, ly + 1.3, side * (HALF_W - 0.02))
          g.add(post)
          const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.7), lampPostMat)
          arm.position.set(lampAt, ly + 2.6, side * (HALF_W - 0.35))
          g.add(arm)
          const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.4), accentMat)
          bulb.position.set(lampAt, ly + 2.52, side * (HALF_W - 0.65))
          g.add(bulb)
        }
      }
      lampAt += LAMP_EVERY
    }
    scene.add(g)
    const seg = { x0, x1, y0, y1, group: g }
    segs.push(seg)
    return seg
  }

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

  /** معالم العالم على الأرض بجانبي المسار — شكلها يتبع العالم الحالي */
  function decoPiece(biome, g, x, z) {
    const add = (geo, mat, px, py, pz) => {
      const m = new THREE.Mesh(geo, mat)
      m.position.set(px, py, pz)
      g.add(m)
      return m
    }
    if (biome === 'desert') {
      // هضاب صخرية مسطحة القمة
      const r = 3 + R() * 6
      const h = 5 + R() * 12
      add(new THREE.CylinderGeometry(r * 0.75, r, h, 7), propMat, x, GROUND_Y + h / 2, z)
      if (R() < 0.5) {
        const h2 = h * (0.4 + R() * 0.3)
        add(new THREE.CylinderGeometry(r * 0.4, r * 0.6, h2, 6), propMat, x + r * 0.9, GROUND_Y + h2 / 2, z + r * 0.4)
      }
    } else if (biome === 'neon') {
      // أبراج مدينة بخطوط مضيئة
      const w = 4 + R() * 5
      const d = 4 + R() * 5
      const h = 16 + R() * 30
      add(new THREE.BoxGeometry(w, h, d), propMat, x, GROUND_Y + h / 2, z)
      const n = 2 + Math.floor(R() * 4)
      for (let i = 1; i <= n; i++) {
        add(new THREE.BoxGeometry(w + 0.08, 0.28, d + 0.08), accentMat, x, GROUND_Y + (h * i) / (n + 1), z)
      }
    } else if (biome === 'ice') {
      // قمم جليدية متجمعة
      const n = 2 + Math.floor(R() * 2)
      for (let i = 0; i < n; i++) {
        const rad = 1.6 + R() * 2.6
        const h = 8 + R() * 16
        add(new THREE.ConeGeometry(rad, h, 6), propMat, x + (R() - 0.5) * 6, GROUND_Y + h / 2, z + (R() - 0.5) * 6)
      }
    } else if (biome === 'space') {
      // صخور تسبح حول المسار
      const m = add(new THREE.IcosahedronGeometry(1 + R() * 2.4, 0), propMat, x, GROUND_Y + 8 + R() * 22, z)
      m.rotation.set(R() * 3, R() * 3, 0)
    } else {
      // الليل الملكي: غابة صنوبر تحت الجسر
      const s = 1.3 + R() * 1.4
      add(new THREE.CylinderGeometry(0.3 * s, 0.4 * s, 2.4 * s, 5), lampPostMat, x, GROUND_Y + 1.2 * s, z)
      for (let i = 0; i < 3; i++) {
        const rad = (2.2 - i * 0.55) * s
        const h = 3.2 * s
        add(new THREE.ConeGeometry(rad, h, 7), propMat, x, GROUND_Y + (2.4 + i * 1.9) * s + h / 2, z)
      }
    }
  }

  function addDeco(x) {
    const biome = BIOMES[Math.floor(Math.max(0, x - RIDE_START) / BIOME_LEN) % BIOMES.length].key
    const g = new THREE.Group()
    for (const side of [-1, 1]) {
      const n = 1 + Math.floor(R() * 2)
      for (let i = 0; i < n; i++) {
        decoPiece(biome, g, x + R() * 10, side * (HALF_W + 8 + R() * 36))
      }
    }
    scene.add(g)
    props.push({ x0: x, x1: x + 10, group: g })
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
    const lane = (R() - 0.5) * (HALF_W * 1.1)
    for (let i = 1; i <= n; i++) {
      const f = i / (n + 1)
      const x = x0 + (x1 - x0) * f
      addCoin(x, y0 + (y1 - y0) * f + 1.25, zFn ? zFn(x) : lane)
    }
  }

  function coinArc(x, y) {
    for (let i = 0; i < 3; i++) {
      addCoin(x + i * 3.2, y + 2.2 + Math.sin((i + 1) * 0.9) * 1.4, (R() - 0.5) * 2)
    }
  }

  /** حاجز: 'half' نصف المسار، 'move' نصف متحرك، 'wall' المسار كله */
  function addObstacle(x, y, kind) {
    const g = new THREE.Group()
    let z0 = -HALF_W
    let z1 = HALF_W
    let h = 0.85
    let phase = 0
    if (kind === 'half' || kind === 'move') {
      const side = R() < 0.5 ? -1 : 1
      const w = kind === 'move' ? 2.2 : HALF_W + 0.15
      z0 = side < 0 ? -HALF_W : HALF_W - w
      z1 = z0 + w
      h = 1.15
      const n = kind === 'move' ? 3 : 4
      for (let i = 0; i < n; i++) {
        const mat = kind === 'move' ? (i % 2 ? barrierB : moverMat) : i % 2 ? barrierB : barrierA
        const block = new THREE.Mesh(new THREE.BoxGeometry(0.5, h, w / n - 0.04), mat)
        block.position.set(0, h / 2, -w / 2 + (w / n) * (i + 0.5))
        g.add(block)
      }
      g.position.set(x, y, (z0 + z1) / 2)
      phase = R() * Math.PI * 2
    } else {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.55, h, HALF_W * 2), wallMat)
      wall.position.set(0, h / 2, 0)
      g.add(wall)
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, HALF_W * 2 + 0.1), wallGlow)
      glow.position.set(0, h + 0.04, 0)
      g.add(glow)
      g.position.set(x, y, 0)
    }
    scene.add(g)
    const o = { x, y, z0, z1, w: z1 - z0, h, kind, group: g, hit: false, passed: false, phase }
    obstacles.push(o)
    return o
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

  function addPower(x, y, kind) {
    const g = new THREE.Group()
    g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), powerMats[kind]))
    g.add(new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.05, 6, 20), powerMats[kind]))
    const z = (R() - 0.5) * HALF_W
    g.position.set(x, y + 1.4, z)
    scene.add(g)
    powers.push({ x, y: y + 1.4, z, kind, group: g, taken: false })
  }

  // ── مولّد المسار ─────────────────────────────────────────
  function flatRun(len, difficulty, allowHazard = true) {
    const x0 = cursorX
    const x1 = cursorX + len
    const seg = addSegment(x0, x1, cursorY, cursorY)
    let hz = null
    lastWall = false
    if (allowHazard && x0 > SAFE_ZONE && len >= 24) {
      const r = R()
      const pHazard = 0.35 + difficulty * 0.4
      if (r < pHazard) {
        const ox = x0 + 11 + R() * (len - 24)
        const k = R()
        const kind =
          difficulty > 0.2 && k < 0.28 + difficulty * 0.2 ? 'wall' : difficulty > 0.3 && k > 0.72 - difficulty * 0.15 ? 'move' : 'half'
        hz = addObstacle(ox, cursorY, kind)
        lastWall = kind === 'wall'
      } else if (r < pHazard + 0.14) {
        addBoost(x0 + 6 + R() * (len - 12), cursorY)
      } else if (r < pHazard + 0.24) {
        addPower(x0 + 8 + R() * (len - 16), cursorY, POWERS[Math.floor(R() * POWERS.length)])
      }
    }
    if (hz && hz.kind === 'half') {
      const free = hz.z0 <= -HALF_W ? HALF_W * 0.5 : -HALF_W * 0.5
      coinLine(x0, x1, cursorY, cursorY, (x) => (Math.abs(x - hz.x) < 8 ? free : free * 0.4))
    } else if (hz) {
      coinArc(hz.x - 1.5, cursorY)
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
        const roll = R()
        if (roll < 0.36) {
          flatRun(20 + R() * 18, difficulty)
        } else if (roll < 0.58) {
          const len = 20 + R() * 14
          const dir = cursorY > 3 ? -1 : cursorY < -3 ? 1 : R() < 0.5 ? -1 : 1
          const y1 = clamp(cursorY + dir * (1.8 + R() * 4.2), Y_MIN, Y_MAX)
          addSegment(cursorX, cursorX + len, cursorY, y1)
          coinLine(cursorX, cursorX + len, cursorY, y1)
          cursorY = y1
          cursorX += len
          lastFlat = false
        } else if (roll < 0.84) {
          if (!lastFlat || lastWall) flatRun(lastWall ? 30 : 10, difficulty, false)
          const prev = segs[segs.length - 1]
          addLip(prev)
          const gap = 3.2 + difficulty * 8.5 + R() * (2 + difficulty * 2)
          coinArc(cursorX + gap * 0.25, cursorY + 0.6)
          cursorX += gap
          flatRun(20 + difficulty * 18 + R() * 12, difficulty, false)
        } else {
          if (!lastFlat) flatRun(8, difficulty, false)
          const y1 = clamp(cursorY + 5 + R() * 3, Y_MIN, Y_MAX)
          addSegment(cursorX, cursorX + 14, cursorY, y1)
          cursorY = y1
          cursorX += 14
          coinArc(cursorX + 4, cursorY)
          cursorX += 3
          flatRun(40 + R() * 18, difficulty, false)
        }
      }

      if (cursorX > archAt) {
        addArch(cursorX, cursorY)
        archAt = cursorX + 95
      }
      while (decoAt < cursorX) {
        if (cfg.quality !== 'low') addDeco(decoAt)
        decoAt += 14 + R() * 10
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
  function heightAt(x) {
    const seg = surfaceAt(x)
    if (!seg) return null
    return seg.y0 + ((seg.y1 - seg.y0) / Math.max(0.001, seg.x1 - seg.x0)) * (x - seg.x0)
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
    trimList(powers, px, 40, (o) => (o.taken ? -Infinity : o.x))
    for (let i = coins.length - 1; i >= 0; i--) {
      if (coins[i].x < px - 40 || coins[i].taken) {
        scene.remove(coins[i].mesh)
        disposeMeshes(coins[i].mesh)
        coins.splice(i, 1)
      }
    }
  }

  // ── الدراجة والراكب والشبح ───────────────────────────────
  const bike = createBikeModel(THREE)
  const bikeGroup = bike.group
  scene.add(bikeGroup)
  const shieldBubble = new THREE.Mesh(new THREE.SphereGeometry(1.5, 18, 12), shieldMat)
  shieldBubble.position.set(0, 1, 0)
  shieldBubble.visible = false
  bikeGroup.add(shieldBubble)

  let ghost = null
  function ensureGhost() {
    if (ghost) return ghost
    ghost = createBikeModel(THREE)
    ghost.makeGhost()
    ghost.group.visible = false
    scene.add(ghost.group)
    return ghost
  }

  const headLight = new THREE.PointLight(0xfff1c0, 18, 14, 1.6)
  scene.add(headLight)

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 18),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.scale.set(1.3, 0.6, 1)
  scene.add(shadow)

  // ── جزيئات ──────────────────────────────────────────────
  const PCOUNT = 180
  const pPos = new Float32Array(PCOUNT * 3)
  const pCol = new Float32Array(PCOUNT * 3)
  const parts = Array.from({ length: PCOUNT }, () => ({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, r: 1, g: 1, b: 1 }))
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3))
  const pMat = new THREE.PointsMaterial({ size: 0.34, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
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
    if (cfg.quality === 'low') n = Math.ceil(n / 3)
    for (let i = 0; i < n; i++) {
      const k = pNext
      const p = parts[k]
      pNext = (pNext + 1) % PCOUNT
      p.life = p.max = life * (0.6 + Math.random() * 0.6)
      p.vx = (Math.random() - 0.5) * speed
      p.vy = Math.random() * up
      p.vz = (Math.random() - 0.5) * speed
      p.r = color[0]
      p.g = color[1]
      p.b = color[2]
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
  const CYAN = [0.4, 0.95, 1]

  // ── حالة الجولة ──────────────────────────────────────────
  const st = {
    x: RIDE_START, y: 0, z: 0,
    vx: 16, vy: 0,
    pitch: 0, totalRot: 0, frontRot: 0,
    grounded: true, coyote: 0,
  }

  // ── خطوط السرعة ─────────────────────────────────────────
  const LINES = 46
  const lPos = new Float32Array(LINES * 6)
  const lData = Array.from({ length: LINES }, () => ({ x: 0, y: 0, z: 0 }))
  const lGeo = new THREE.BufferGeometry()
  lGeo.setAttribute('position', new THREE.BufferAttribute(lPos, 3))
  const lMat = new THREE.LineBasicMaterial({ color: 0xcff8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })
  const speedLines = new THREE.LineSegments(lGeo, lMat)
  speedLines.frustumCulled = false
  scene.add(speedLines)
  function respawnLine(l, ahead) {
    l.x = st.x + (ahead ? 30 + Math.random() * 30 : Math.random() * 60)
    l.y = st.y + 0.5 + Math.random() * 6
    l.z = (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 7)
  }

  let running = false
  let paused = false
  let gameOver = false
  let crashing = 0
  let crashReason = ''
  let coinsGot = 0
  let bonus = 0 // نقاط الحركات (بعد المضاعف)
  let trickFlash = 0
  let trickKind = ''
  let boostT = 0
  let boostFlash = 0
  let lastSlope = 0
  let lastGroundY = 0
  let shake = 0
  let hint = ''
  let danger = ''
  let dangerDist = 0
  let combo = 1
  let comboT = 0
  let maxCombo = 1
  let nearFlash = 0
  let shield = false
  let magnetT = 0
  let slowT = 0
  let powerFlash = 0
  let powerKind = ''
  let wheelie = 0
  let wheelieTime = 0
  let biomeIdx = 0
  let biomeFlash = 0
  let runTime = 0
  let ghostRec = []
  let ghostAcc = 0
  let menuShift = 0
  let menuShiftNow = 0
  const stats = { flips: 0, frontFlips: 0, nearMiss: 0, powerups: 0, boosts: 0, brakeUsed: false }
  const crashVel = { x: 0, y: 0, spin: 0 }
  const tmpColor = new THREE.Color()

  function liveScore() {
    return Math.max(0, Math.floor((st.x - RIDE_START) / 10)) + Math.round(bonus)
  }

  /** نقاط حركة تُضرب في السلسلة، وتمدّد عمرها */
  function award(points, grow = true) {
    bonus += points * combo
    if (grow) {
      combo = Math.min(8, combo + 1)
      maxCombo = Math.max(maxCombo, combo)
    }
    comboT = COMBO_TIME
  }

  function clearTrack() {
    for (const list of [segs, props, obstacles, boosts, powers]) {
      for (const o of list) { scene.remove(o.group); disposeMeshes(o.group) }
      list.length = 0
    }
    for (const c of coins) { scene.remove(c.mesh); disposeMeshes(c.mesh) }
    coins.length = 0
  }

  function applyBiome(dt) {
    const pos = Math.max(0, st.x - RIDE_START) / BIOME_LEN
    const idx = Math.floor(pos) % BIOMES.length
    if (idx !== biomeIdx) {
      biomeIdx = idx
      biomeFlash = 2.6
    }
    const a = BIOMES[idx]
    const k = Math.min(1, dt * 1.2)
    bgColor.lerp(tmpColor.setHex(a.bg), k)
    scene.fog.color.copy(bgColor)
    deckMat.color.lerp(tmpColor.setHex(a.deck), k)
    edgeMat.color.lerp(tmpColor.setHex(a.edge), k)
    propMat.color.lerp(tmpColor.setHex(a.prop), k)
    hemi.color.lerp(tmpColor.setHex(a.sky), k)
    hemi.groundColor.lerp(tmpColor.setHex(a.ground), k)
    starMat.color.lerp(tmpColor.setHex(a.star), k)
    groundMat.color.lerp(tmpColor.setHex(a.ground), k)
    accentMat.color.lerp(tmpColor.setHex(a.accent), k)
    grid.material.color.lerp(tmpColor.setHex(a.edge), k)
    syncDerived(a)
  }

  /** ألوان مشتقة: الأعمدة أغمق من سطح المسار، والجبال ظلال أفتح قليلاً من لون السماء */
  function syncDerived(a) {
    pillarMat.color.copy(deckMat.color).multiplyScalar(0.6)
    mountainMat.color.copy(bgColor).lerp(tmpColor.setHex(a.sky), 0.045)
  }

  function reset() {
    R = rng(cfg.seed >>> 0 || 1)
    clearTrack()
    cursorX = START_X
    cursorY = 0
    archAt = START_X + 45
    decoAt = START_X + 20
    supportAt = START_X + 8
    lampAt = START_X + 14
    lastFlat = true
    lastWall = false
    addSegment(START_X, START_X + 30, 0, 0)
    cursorX = START_X + 30
    generateAhead(START_X)
    Object.assign(st, {
      x: RIDE_START, y: 0, z: 0,
      vx: 16, vy: 0,
      pitch: 0, totalRot: 0, frontRot: 0,
      grounded: true, coyote: 0,
    })
    coinsGot = 0
    bonus = 0
    trickFlash = 0
    boostT = 0
    boostFlash = 0
    lastSlope = 0
    lastGroundY = 0
    crashing = 0
    crashReason = ''
    hint = ''
    danger = ''
    shake = 0
    combo = 1
    comboT = 0
    maxCombo = 1
    nearFlash = 0
    shield = false
    magnetT = 0
    slowT = 0
    powerFlash = 0
    wheelie = 0
    wheelieTime = 0
    biomeIdx = 0
    biomeFlash = 0
    runTime = 0
    ghostRec = []
    ghostAcc = 0
    Object.assign(stats, { flips: 0, frontFlips: 0, nearMiss: 0, powerups: 0, boosts: 0, brakeUsed: false })
    for (const p of parts) p.life = 0
    for (const l of lData) respawnLine(l, false)
    lMat.opacity = 0
    bgColor.setHex(BIOMES[0].bg)
    deckMat.color.setHex(BIOMES[0].deck)
    edgeMat.color.setHex(BIOMES[0].edge)
    propMat.color.setHex(BIOMES[0].prop)
    hemi.color.setHex(BIOMES[0].sky)
    hemi.groundColor.setHex(BIOMES[0].ground)
    starMat.color.setHex(BIOMES[0].star)
    groundMat.color.setHex(BIOMES[0].ground)
    accentMat.color.setHex(BIOMES[0].accent)
    grid.material.color.setHex(BIOMES[0].edge)
    syncDerived(BIOMES[0])
    scene.fog.color.copy(bgColor)
    bikeGroup.rotation.set(0, 0, 0)
    bikeGroup.position.set(st.x, 0, 0)
    shieldBubble.visible = false
    if (ghost) ghost.group.visible = false
  }

  function crash(reason) {
    if (!running) return
    // الدرع يمتص اصطداماً واحداً
    if (shield) {
      shield = false
      shieldBubble.visible = false
      shake = 0.35
      emit(26, st.x, st.y + 1, st.z, CYAN, 8, 5, 0.6)
      beep({ freq: 300, dur: 0.25, type: 'triangle', gain: 0.06, slide: 500 })
      if (reason === 'pit') {
        st.vy = JUMP_V * 1.25
        st.y = Math.max(st.y, lastGroundY - 0.5)
        st.grounded = false
      }
      return
    }
    running = false
    crashing = CRASH_ANIM
    crashReason = reason
    crashVel.x = Math.max(4, st.vx * 0.35)
    crashVel.y = reason === 'pit' ? 2 : 7
    crashVel.spin = (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 3)
    shake = 0.6
    emit(44, st.x + 0.6, st.y + 0.8, st.z, SPARK, 9, 6, 0.9)
    noise({ dur: 0.4, gain: 0.1 })
    beep({ freq: 120, dur: 0.35, type: 'triangle', gain: 0.06, slide: -60 })
  }

  function land(sy, slope = 0) {
    const surfaceAng = Math.atan(slope)
    const norm = normAng(st.pitch - surfaceAng)
    if (Math.abs(norm) > CRASH_TILT) {
      st.y = sy
      st.pitch = normAng(st.pitch)
      crash('landing')
      if (!running) return
      st.pitch = surfaceAng // أنقذه الدرع: يكمل مستقيماً
    }
    const impact = clamp(-st.vy / 14, 0.2, 1.4)
    const back = Math.floor(st.totalRot / (Math.PI * 2) + 0.15)
    const front = Math.floor(st.frontRot / (Math.PI * 2) + 0.15)
    if (back > 0 || front > 0) {
      for (let i = 0; i < back; i++) award(50)
      for (let i = 0; i < front; i++) award(70)
      stats.flips += back
      stats.frontFlips += front
      trickFlash = 1.4
      trickKind = front > 0 ? (back > 0 ? 'mix' : 'front') : 'back'
      beep({ freq: 720 + (back + front - 1) * 20, dur: 0.16, type: 'triangle', gain: 0.06, slide: 320 })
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
    st.frontRot = 0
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
      if (d < 0 || d > look || d >= bestD || o.hit) continue
      if (o.kind === 'wall') {
        best = 'jump'
        bestD = d
      } else if (st.z >= o.z0 - 0.4 && st.z <= o.z1 + 0.4) {
        const spaceLeft = o.z0 + HALF_W
        const spaceRight = HALF_W - o.z1
        best = spaceRight >= spaceLeft ? 'steerRight' : 'steerLeft'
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
    followWorld()
    // الهاتف عمودياً: الكاميرا خلف الدراجة أكثر من جانبها حتى تبقى في وسط الشاشة
    const portrait = aspect < 0.85
    const speedPull = clamp((st.vx - 20) / 25, 0, 1)
    if (portrait) desired.set(st.x - (10 + speedPull * 1.6), st.y + 5.2, st.z * 0.7 + 2.6)
    else desired.set(st.x - (7.4 + speedPull * 1.6), st.y + 4.1, st.z * 0.55 + 6.0)
    camera.position.lerp(desired, Math.min(1, dt * 6.5))
    if (shake > 0) {
      camera.position.x += (Math.random() - 0.5) * shake
      camera.position.y += (Math.random() - 0.5) * shake
      shake = Math.max(0, shake - dt * 1.6)
    }
    lookAt.set(st.x + (portrait ? 9 : 7.5), st.y + 1.1, st.z * (portrait ? 0.8 : 0.6))
    camera.lookAt(lookAt)
    const fov = BASE_FOV + speedPull * 8 + (boostT > 0 ? 6 : 0)
    if (Math.abs(camera.fov - fov) > 0.05) {
      camera.fov += (fov - camera.fov) * Math.min(1, dt * 4)
      camera.updateProjectionMatrix()
    }
    stars.position.x = st.x
    stars.rotation.y = t * 0.01
  }

  function updateSpeedLines(dt) {
    const target = cfg.quality === 'low' ? 0 : clamp((st.vx - 30) / 14, 0, 1) * 0.55 + (boostT > 0 ? 0.35 : 0)
    lMat.opacity += (target - lMat.opacity) * Math.min(1, dt * 5)
    speedLines.visible = lMat.opacity > 0.01
    if (!speedLines.visible) return
    const len = st.vx * 0.09
    for (let i = 0; i < LINES; i++) {
      const l = lData[i]
      if (l.x < st.x - 8) respawnLine(l, true)
      lPos[i * 6] = l.x
      lPos[i * 6 + 1] = l.y
      lPos[i * 6 + 2] = l.z
      lPos[i * 6 + 3] = l.x + len
      lPos[i * 6 + 4] = l.y
      lPos[i * 6 + 5] = l.z
    }
    lGeo.attributes.position.needsUpdate = true
  }

  function updateGhost() {
    const frames = cfg.ghost
    if (!frames || !frames.length || cfg.mode !== 'daily') return
    const g = ensureGhost()
    const f = runTime * GHOST_HZ
    const i = Math.floor(f)
    if (i >= frames.length - 1) {
      g.group.visible = false
      return
    }
    const a = frames[i]
    const b = frames[i + 1]
    const k = f - i
    g.group.visible = true
    g.group.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + 0.02, a[2] + (b[2] - a[2]) * k)
    g.group.rotation.z = a[3] + normAng(b[3] - a[3]) * k
    g.roll(20, 1 / 60)
  }

  function update(rawDt, t) {
    // الحركة البطيئة: قوة «الإبطاء» وأول لحظات التحطّم
    const crashScale = crashing > CRASH_ANIM - 0.5 ? 0.35 : 1
    const dt = rawDt * (crashing > 0 ? crashScale : slowT > 0 ? 0.6 : 1)
    stepParticles(rawDt)
    if (paused) return

    if (crashing > 0) {
      crashing -= rawDt
      crashVel.y -= GRAVITY * 0.8 * dt
      st.x += crashVel.x * dt
      st.y += crashVel.y * dt
      crashVel.x *= 1 - dt * 1.2
      const sy = heightAt(st.x)
      if (sy !== null && st.y < sy && crashReason !== 'pit') {
        st.y = sy
        crashVel.y = Math.abs(crashVel.y) * 0.35
        if (crashVel.y > 1.5) emit(6, st.x, sy + 0.2, st.z, SPARK, 6, 3, 0.4)
      }
      st.pitch += crashVel.spin * dt
      bikeGroup.rotation.z = st.pitch
      bikeGroup.rotation.x += dt * crashVel.spin * 0.3
      placeBike()
      updateCamera(rawDt, t)
      if (crashing <= 0) gameOver = true
      return
    }

    const gasInput = input.held('up') || input.axis.y > 0.3
    const brakeInput = input.held('down') || input.axis.y < -0.3
    const throttle = gasInput || (cfg.autoGas && !brakeInput)
    const steer = clamp(input.axis.x, -1, 1)
    const flipHeld = input.held('dash') || input.held('fire')

    if (!running) {
      placeBike()
      bike.pose({}, rawDt)
      // لقطة عرض تدور ببطء؛ menuShift يزيح الدراجة جانباً لتفسح مكاناً للقائمة
      const a = 0.9 + Math.sin(t * 0.25) * 0.6
      const fx = -Math.cos(a)
      const fz = -Math.sin(a)
      menuShiftNow += (menuShift - menuShiftNow) * Math.min(1, rawDt * 4)
      const sh = menuShiftNow * 1.6
      const land = aspect > 1.2
      const dist = land ? 5.6 : 4.6
      camera.position.set(st.x + Math.cos(a) * dist, st.y + 1.5, st.z + Math.sin(a) * dist)
      camera.lookAt(st.x + 0.1 - fz * sh, st.y + (land ? 0.35 : -0.5), st.z + fx * sh)
      shadow.position.set(st.x, st.y + 0.03, st.z)
      headLight.position.set(st.x + 2.2, st.y + 1.4, st.z)
      stars.rotation.y = t * 0.01
      followWorld()
      return
    }

    runTime += dt
    const up = cfg.mode === 'daily' ? { engine: 0, suspension: 0, nitro: 0 } : cfg.upgrades
    const travelled = st.x - RIDE_START
    const maxSpeed = 24 + Math.min(18, travelled / 70) + (boostT > 0 ? 12 : 0) + up.engine * 1.5
    const brake = brakeInput && st.grounded
    if (brake) stats.brakeUsed = true
    const target = brake ? 7 : throttle || boostT > 0 ? maxSpeed : maxSpeed * 0.62
    const accel = (brake ? 3.6 : boostT > 0 ? 4 : 1.5) * (1 + up.engine * 0.12)
    st.vx += (target - st.vx) * Math.min(1, dt * accel)
    st.vx = clamp(st.vx, 5, 56)
    if (boostT > 0) boostT -= dt
    if (comboT > 0) {
      comboT -= dt
      if (comboT <= 0) combo = 1
    }
    if (magnetT > 0) magnetT -= dt
    if (slowT > 0) slowT -= rawDt

    const prevX = st.x
    st.x += st.vx * dt
    st.z = clamp(st.z + steer * 8.5 * dt, -RIDE_W, RIDE_W)

    const seg = surfaceAt(st.x)
    const slope = seg ? (seg.y1 - seg.y0) / Math.max(0.001, seg.x1 - seg.x0) : 0
    const sy = seg ? seg.y0 + slope * (st.x - seg.x0) : null
    const jumpV = JUMP_V * (1 + up.suspension * 0.05)
    const jumpTap = input.pressed('jump') || input.swipe === 'up'

    if (st.grounded) {
      st.coyote = 0.12
      if (sy === null) {
        wheelie = 0
        leaveGround(clamp(lastSlope, -1, 1) * st.vx * 0.55, clamp(Math.atan(lastSlope), -0.7, 0.7))
      } else if (jumpTap) {
        wheelie = 0
        st.y = sy
        st.totalRot = 0
        st.frontRot = 0
        st.pitch = clamp(Math.atan(slope), -0.7, 0.7)
        leaveGround(jumpV, st.pitch)
        emit(6, st.x - 0.6, sy + 0.1, st.z, DUST, 3, 1.5, 0.4)
        beep({ freq: 420, dur: 0.1, type: 'triangle', gain: 0.05, slide: 220 })
      } else {
        st.y = sy
        lastSlope = slope
        lastGroundY = sy
        // ويلي: زر الشقلبة على الأرض يرفع العجلة الأمامية ويجمع نقاطاً
        const wantWheelie = flipHeld && st.vx > 12 && Math.abs(slope) < 0.05
        wheelie += ((wantWheelie ? 0.5 : 0) - wheelie) * Math.min(1, dt * 6)
        if (wantWheelie) {
          wheelieTime += dt
          bonus += 12 * dt * combo
          if (comboT < 1) comboT = 1
        }
        st.pitch = clamp(Math.atan(slope), -0.7, 0.7) + wheelie
      }
    } else {
      st.coyote = Math.max(0, st.coyote - dt)
      if (st.coyote > 0 && jumpTap && st.vx > 0) {
        st.vy = Math.max(st.vy, jumpV + 1.2)
        st.coyote = 0
        beep({ freq: 420, dur: 0.1, type: 'triangle', gain: 0.05, slide: 220 })
      }

      st.vy -= GRAVITY * dt
      st.y += st.vy * dt

      // شقلبة خلفية بزر الشقلبة، وأمامية بالفرامل في الهواء
      if (flipHeld) {
        const d = FLIP_RATE * dt
        st.pitch = normAng(st.pitch + d)
        st.totalRot += d
      } else if (brakeInput) {
        const d = FLIP_RATE * 0.85 * dt
        st.pitch = normAng(st.pitch - d)
        st.frontRot += d
      } else if (Math.abs(st.pitch) > 0.02) {
        st.pitch -= normAng(st.pitch) * Math.min(1, dt * 5.5)
      }

      if (sy !== null && st.vy <= 0 && st.y <= sy) {
        if (st.y < sy - LAND_TOL - Math.max(0, -st.vy) * dt) {
          crash('pit')
        } else {
          land(sy, slope)
        }
      } else if (st.y < lastGroundY - 8) {
        crash('pit')
      }
    }

    // الحواجز: المتحركة تنزلق عبر المسار؛ مسح بين الموضعين؛ مرور قريب = مكافأة
    for (const o of obstacles) {
      if (o.kind === 'move') {
        const span = 2 * HALF_W - o.w
        const c = -HALF_W + o.w / 2 + (Math.sin(t * 1.6 + o.phase) * 0.5 + 0.5) * span
        o.z0 = c - o.w / 2
        o.z1 = c + o.w / 2
        o.group.position.z = c
      }
      if (!running || o.hit || o.passed) continue
      if (o.x < prevX - 0.9 || o.x > st.x + 0.9) continue
      const inLane = st.z + 0.32 > o.z0 && st.z - 0.32 < o.z1
      const clearance = st.y - o.y
      if (inLane && clearance < o.h - 0.05) {
        o.hit = true
        crash(o.kind === 'wall' ? 'wall' : 'barrier')
        if (running) {
          // الدرع حطّم الحاجز
          o.group.visible = false
          emit(20, o.x, o.y + 0.6, st.z, SPARK, 7, 4, 0.6)
        }
        break
      }
      if (o.x <= st.x) {
        o.passed = true
        const gapSide = inLane ? clearance - o.h : Math.min(Math.abs(st.z - o.z0), Math.abs(st.z - o.z1)) - 0.32
        if (gapSide < 0.75) {
          stats.nearMiss += 1
          nearFlash = 1.1
          award(15)
          beep({ freq: 760, dur: 0.12, type: 'sine', gain: 0.045, slide: 380 })
        }
      }
    }

    if (running && st.grounded) {
      for (const b of boosts) {
        if (b.used || st.x < b.x || st.x > b.x1 + 0.6) continue
        b.used = true
        boostT = BOOST_TIME * (1 + up.nitro * 0.25)
        boostFlash = 1.2
        stats.boosts += 1
        st.vx = Math.min(56, st.vx + 8)
        award(10)
        beep({ freq: 330, dur: 0.3, type: 'triangle', gain: 0.05, slide: 440 })
        emit(16, st.x, st.y + 0.3, st.z, GOLD, 4, 2.5, 0.5)
      }
    }
    if (boostT > 0 && Math.random() < 0.6) emit(1, st.x - 0.9, st.y + 0.8, st.z + 0.2, CYAN, 1, 0.5, 0.35)
    if (boostFlash > 0) boostFlash -= dt

    // القوى المؤقتة
    for (const p of powers) {
      if (p.taken) continue
      p.group.rotation.y += dt * 2.4
      p.group.position.y = p.y + Math.sin(t * 3 + p.x) * 0.2
      if (running && Math.abs(p.x - st.x) < 1.4 && Math.abs(p.z - st.z) < 1.6 && Math.abs(p.y - (st.y + 0.9)) < 2.2) {
        p.taken = true
        p.group.visible = false
        stats.powerups += 1
        powerKind = p.kind
        powerFlash = 1.6
        if (p.kind === 'shield') {
          shield = true
          shieldBubble.visible = true
        } else if (p.kind === 'magnet') {
          magnetT = 8
        } else {
          slowT = 4
        }
        emit(20, p.x, p.y, p.z, CYAN, 5, 3, 0.6)
        beep({ freq: 660, dur: 0.18, type: 'triangle', gain: 0.06, slide: 440 })
      }
    }
    if (powerFlash > 0) powerFlash -= dt
    shieldMat.opacity = 0.14 + Math.sin(t * 6) * 0.05

    // العملات (المغناطيس يجذبها)
    const cy = st.y + 0.9
    for (const c of coins) {
      if (c.taken) continue
      if (magnetT > 0 && Math.abs(c.x - st.x) < 9 && c.x > st.x - 2) {
        const k = Math.min(1, dt * 7)
        c.x += (st.x - c.x) * k
        c.y += (cy - c.y) * k
        c.z += (st.z - c.z) * k
        c.mesh.position.set(c.x, c.y, c.z)
      }
      if (Math.abs(c.x - st.x) < 1.4 && Math.abs(c.z - st.z) < 1.8 && Math.abs(c.y - cy) < 2.0) {
        c.taken = true
        coinsGot += 1
        bonus += 5 * combo
        emit(5, c.x, c.y, c.z, GOLD, 3, 2, 0.35)
        beep({ freq: 1320 + Math.min(6, combo) * 40, dur: 0.09, type: 'sine', gain: 0.035, slide: 120 })
      }
      c.mesh.rotation.z += dt * 3.4
    }

    // المرئيات
    bikeGroup.rotation.z = st.pitch
    bikeGroup.rotation.x = -steer * 0.22
    bikeGroup.rotation.y = -steer * 0.1
    placeBike()
    bike.pose({ throttle: throttle || boostT > 0, brake, steer, air: !st.grounded, flipping: !st.grounded && (flipHeld || brakeInput) }, dt)
    bike.roll(st.vx, dt)
    bike.setExhaust(throttle || boostT > 0 ? 1 : 0.2)
    headLight.position.set(st.x + 2.4, st.y + 1.3, st.z)

    const groundY = sy !== null ? sy : st.y
    shadow.position.set(st.x, groundY + 0.03, st.z)
    shadow.visible = st.grounded || (sy !== null && st.y - groundY < 12)
    const spread = clamp(1 - (st.y - groundY) / 12, 0.35, 1)
    shadow.scale.set(1.3 * spread, 0.6 * spread, 1)
    shadow.material.opacity = 0.3 * spread

    if (trickFlash > 0) trickFlash -= dt
    if (nearFlash > 0) nearFlash -= dt
    if (biomeFlash > 0) biomeFlash -= dt
    danger = computeDanger()
    hint = st.x - RIDE_START < HINT_UNTIL ? danger : ''

    // تسجيل الشبح (لمسار اليوم)
    ghostAcc += dt
    if (ghostAcc >= 1 / GHOST_HZ) {
      ghostAcc -= 1 / GHOST_HZ
      if (ghostRec.length < 6000) ghostRec.push([+st.x.toFixed(2), +st.y.toFixed(2), +st.z.toFixed(2), +st.pitch.toFixed(2)])
    }

    applyBiome(dt)
    updateGhost()
    updateSpeedLines(dt)
    updateCamera(rawDt, t)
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
    /** يُستدعى قبل start(): الوضع، البذرة، التطويرات، المظهر، الشبح، الجودة، الغاز التلقائي */
    configure(next = {}) {
      Object.assign(cfg, next)
      if (next.upgrades) cfg.upgrades = { engine: 0, suspension: 0, nitro: 0, ...next.upgrades }
      if (next.look) bike.setLook(next.look)
      if (next.quality) {
        headLight.visible = next.quality !== 'low'
        scene.fog.far = next.quality === 'low' ? 120 : 170
        stars.visible = next.quality !== 'low'
        grid.visible = next.quality !== 'low'
        mountains.visible = next.quality !== 'low'
      }
    },
    setLook(look) {
      bike.setLook(look)
    },
    /** إزاحة الدراجة في لقطة القائمة: موجب = يسار الشاشة، سالب = يمينها */
    setMenuShift(k) {
      menuShift = clamp(Number(k) || 0, -1, 1)
    },
    /** توجيه بإمالة الهاتف (−1..1) */
    setTiltAxis(x) {
      if (input.setVirtualAxis) input.setVirtualAxis(clamp(x, -1, 1), 0)
    },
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
    /** إطارات الشبح للجولة الأخيرة (10 في الثانية) */
    recording() {
      return ghostRec
    },
    state() {
      return {
        running,
        paused,
        gameOver,
        crashing: crashing > 0,
        reason: crashReason,
        mode: cfg.mode,
        score: liveScore(),
        distance: Math.max(0, Math.floor(st.x - RIDE_START)),
        speed: Math.round(st.vx * 3.4),
        throttle: running && (input.held('up') || cfg.autoGas || boostT > 0),
        height: Math.round(st.y * 10),
        coins: coinsGot,
        flips: stats.flips,
        frontFlips: stats.frontFlips,
        nearMiss: stats.nearMiss,
        powerups: stats.powerups,
        boosts: stats.boosts,
        brakeUsed: stats.brakeUsed,
        wheelieTime: Math.round(wheelieTime * 10) / 10,
        wheelie: wheelie > 0.2,
        combo,
        comboT: Math.max(0, comboT),
        maxCombo,
        trick: Math.max(0, trickFlash),
        trickKind,
        near: Math.max(0, nearFlash),
        boost: Math.max(0, boostFlash),
        power: powerFlash > 0 ? powerKind : '',
        shield,
        magnet: Math.max(0, magnetT),
        slow: Math.max(0, slowT),
        biome: BIOMES[biomeIdx].key,
        biomeFlash: Math.max(0, biomeFlash),
        airborne: !st.grounded,
        tilt: normAng(st.pitch),
        hint,
        danger,
        dangerDist,
        runTime: Math.round(runTime * 10) / 10,
      }
    },
    dispose() {
      if (pMat.map) pMat.map.dispose()
      disposeMeshes(ground)
      disposeMeshes(grid)
      disposeMeshes(mountains)
      for (const m of [groundMat, grid.material, mountainMat, accentMat, pillarMat, lampPostMat, deckMat, edgeMat, propMat, lipMat, goldMat, coinMat, barrierA, barrierB, moverMat, wallMat, wallGlow, boostMat, shieldMat, pMat, lMat, starMat, ...Object.values(powerMats), ...bike.materials]) m.dispose()
      if (ghost) for (const m of ghost.materials) m.dispose()
    },
  }
}

export { WHEEL_R }
