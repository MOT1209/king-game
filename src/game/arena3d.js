/**
 * ساحة الملك 3D — Three.js
 *
 * ساحة دائرية ملكية، فارس بيده سيف ودرع، وموجات من الوحوش تزحف من أطراف الساحة.
 *
 * قواعد اللعب (مضبوطة لتبقى عادلة):
 *  - الضرر يقع باللمس الفعلي فقط: الوحش يجرحك حين يلامس جسدك، لا من بعيد.
 *  - الرامي وحده يضرب من بعيد، وبمقذوف مرئي يمكن تفاديه أو صدّه أو تحطيمه بالسيف.
 *  - الضربة قوس أمامي (لا دائرة كاملة)، وتتجه حيث تصوّب: الفأرة / العصا اليمنى،
 *    أو تلقائياً نحو أقرب وحش على اللمس وبدون فأرة.
 *  - بعد كل إصابة حصانة قصيرة، وكل موجة جديدة تعيد بعض الصحة.
 *  - التفادي (dash) فيه لحظة حصانة، والدرع يصدّ ما يأتي من الأمام ويستهلك طاقة،
 *    والضربة الخاصة الدوّارة تُشحن بالضرب والقتل.
 *
 * الأنواع تظهر تدريجياً: العادي أولاً، ثم السريع، ثم الرامي، ثم المدرّع.
 *
 * يُستخدم من <GameCanvas3D setup={createArena3D} />. الصفحة تمرّر عبر configure():
 *   onEvent(name)  — 'hit' | 'kill' | 'hurt' | 'block' | 'dash' | 'special' | 'wave' | 'over'
 *   onPause()      — زر Start في ذراع التحكم
 *   aimAssist      — توجيه تلقائي للضربة نحو أقرب وحش (لمس / ذراع / لوحة مفاتيح فقط)
 *
 * start(run) يأخذ إعدادات الجولة من arenaLogic.runParams (التطويرات وقاعدة اليوم)،
 * و setLook(look) يلوّن الفارس بما اختاره اللاعب من المخزن (يظهر في مشهد القائمة أيضاً).
 */
import { clamp, sfx } from '../lib/game3d'

const TAU = Math.PI * 2
const normAng = (a) => Math.atan2(Math.sin(a), Math.cos(a))

const R = 13.5 // نصف قطر الساحة
const PLAYER_R = 0.55
const PLAYER_SPEED = 7.6
const MAX_HEALTH = 100
const INVULN = 1.05
const WAVE_HEAL = 15
const KILLS_PER_WAVE = 5
const ENEMY_MAX = 12
const SPAWN_SAFE = 8.5
const TOUCH_DMG = 5
const SLAM_R = 4.4
const BOMB_R = 2.8
const SHOT_DMG = 6

// السيف: قوس أمامي، وفي القرب الشديد دائرة صغيرة حتى لا يُهمَل وحش لاصق بك
const SWORD_RANGE = 2.7
const SWORD_ARC = (150 * Math.PI) / 180
const CLOSE_RANGE = 1.1
const ATTACK_CD = 0.38
const SWING = 0.26
const AUTO_AIM_RANGE = 5

// التفادي والدرع والخاصة
const DASH_TIME = 0.2
const DASH_SPEED = 24
const DASH_CD = 0.9
const BLOCK_ARC = (160 * Math.PI) / 180
const BLOCK_DRAIN = 0.32
const BLOCK_REGEN = 0.28
const BLOCK_HIT_COST = 0.18
const BLOCK_MOVE = 0.5
const SPECIAL_R = 3.6
const SPECIAL_DMG = 2
const CHARGE_HIT = 4
const CHARGE_KILL = 10
const CHARGE_BLOCK = 6

const ENEMY_TYPES = {
  standard: { color: 0x8a3dd6, speedMult: 1.0, hp: 1, size: 0.62, score: 10 },
  fast: { color: 0xff5a5a, speedMult: 1.4, hp: 1, size: 0.55, score: 15 },
  tank: { color: 0x5a8a3d, speedMult: 0.7, hp: 3, size: 0.8, score: 25 },
  ranger: { color: 0xffa500, speedMult: 1.0, hp: 2, size: 0.68, score: 20, ranged: true },
  bomber: { color: 0xe6e03a, speedMult: 1.3, hp: 1, size: 0.58, score: 18 },
  boss: { color: 0xb01030, speedMult: 0.55, hp: 1, size: 1.5, score: 200 },
}

const BOSS_EVERY = 5
const UPGRADE_IDS = ['dmg', 'speed', 'reach', 'lifesteal', 'dashcd', 'heal']

/** أي الأنواع تظهر في هذه الموجة (أوزان) — لا مدرّع في الموجة الأولى */
function pickType(wave) {
  const w = [
    ['standard', 1],
    ['fast', wave >= 2 ? 0.45 : 0],
    ['ranger', wave >= 3 ? 0.35 : 0],
    ['tank', wave >= 4 ? 0.3 : 0],
    ['bomber', wave >= 6 ? 0.3 : 0],
  ]
  let sum = 0
  for (const [, v] of w) sum += v
  let r = Math.random() * sum
  for (const [k, v] of w) {
    r -= v
    if (r <= 0) return k
  }
  return 'standard'
}

function beep(opts) {
  try { sfx.beep(opts) } catch { /* لا صوت */ }
}
function noise(opts) {
  try { sfx.noise(opts) } catch { /* لا صوت */ }
}

export function createArena3D({ THREE, input, size, canvas }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0b1a2b)
  scene.fog = new THREE.Fog(0x0b1a2b, 46, 90)

  const BASE_FOV = 56
  const camera = new THREE.PerspectiveCamera(BASE_FOV, size.aspect, 0.1, 220)
  let aspect = size.aspect

  scene.add(new THREE.HemisphereLight(0xa8f0ff, 0x0a2530, 1.05))
  const sun = new THREE.DirectionalLight(0xffe9b0, 1.0)
  sun.position.set(7, 17, 9)
  scene.add(sun)

  const cfg = { aimAssist: true, onEvent: null, onPause: null }
  const emit = (name) => {
    try { if (cfg.onEvent) cfg.onEvent(name) } catch { /* لا يوقف اللعبة */ }
  }

  // ── الساحة ───────────────────────────────────────────────
  // أرضية رملية بنسيج مولَّد (بلا ملفات)
  const sandTex = (() => {
    try {
      const c = document.createElement('canvas')
      c.width = c.height = 256
      const g = c.getContext('2d')
      g.fillStyle = '#b79a68'
      g.fillRect(0, 0, 256, 256)
      for (let i = 0; i < 2600; i++) {
        const v = 140 + Math.floor(Math.random() * 70)
        g.fillStyle = `rgba(${v},${v - 28},${v - 70},${0.12 + Math.random() * 0.2})`
        g.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 1 + Math.random() * 2)
      }
      const tx = new THREE.CanvasTexture(c)
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping
      tx.repeat.set(5, 5)
      return tx
    } catch {
      return null
    }
  })()
  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, 0.9, 56),
    new THREE.MeshLambertMaterial(sandTex ? { map: sandTex, color: 0xffe0b0 } : { color: 0x4a5a52 }),
  )
  floor.position.y = -0.45
  scene.add(floor)

  const goldMat = new THREE.MeshBasicMaterial({ color: 0xffc95a })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.22, 8, 72), goldMat)
  rim.rotation.x = -Math.PI / 2
  rim.position.y = 0.04
  scene.add(rim)

  const inner = new THREE.Mesh(
    new THREE.RingGeometry(3.4, 3.7, 48),
    new THREE.MeshBasicMaterial({ color: 0x37e6ff, transparent: true, opacity: 0.75, side: THREE.DoubleSide }),
  )
  inner.rotation.x = -Math.PI / 2
  inner.position.y = 0.03
  scene.add(inner)

  // مشاعل حول الساحة
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffb347 })
  const torches = []
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.2, 0.42), goldMat)
    post.position.set(Math.cos(a) * (R - 0.6), 1.6, Math.sin(a) * (R - 0.6))
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), flameMat)
    flame.position.set(post.position.x, 3.4, post.position.z)
    scene.add(post, flame)
    torches.push(flame)
  }

  // مدرّجات حجرية حول الساحة + جمهور (قطعة مُنسَّخة واحدة)
  const stoneMat = new THREE.MeshLambertMaterial({ color: 0x5b6470 })
  for (let tier = 0; tier < 3; tier++) {
    const rIn = R + 1.4 + tier * 2.2
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(rIn + 2.2, rIn + 2.2, 1.4 + tier * 1.3, 48, 1, true), stoneMat)
    wall.position.y = (1.4 + tier * 1.3) / 2
    const top = new THREE.Mesh(new THREE.RingGeometry(rIn, rIn + 2.2, 48), new THREE.MeshLambertMaterial({ color: 0x6d7683 }))
    top.rotation.x = -Math.PI / 2
    top.position.y = 1.4 + tier * 1.3
    scene.add(wall, top)
  }
  const crowdGeo = new THREE.BoxGeometry(0.5, 0.8, 0.4)
  const CROWD = 150
  const crowd = new THREE.InstancedMesh(crowdGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), CROWD)
  {
    const m = new THREE.Matrix4()
    const col = new THREE.Color()
    const palette = [0xd9534f, 0x5bc0de, 0xf0ad4e, 0x9b59b6, 0x2ecc71, 0xecf0f1]
    for (let i = 0; i < CROWD; i++) {
      const tier = i % 3
      const a = Math.random() * TAU
      const rr = R + 2.2 + tier * 2.2 + Math.random() * 1.2
      m.makeTranslation(Math.cos(a) * rr, 1.4 + tier * 1.3 + 0.45, Math.sin(a) * rr)
      crowd.setMatrixAt(i, m)
      crowd.setColorAt(i, col.setHex(palette[Math.floor(Math.random() * palette.length)]))
    }
    crowd.instanceMatrix.needsUpdate = true
    if (crowd.instanceColor) crowd.instanceColor.needsUpdate = true
  }
  scene.add(crowd)
  // رايات بين الأعمدة
  const bannerMat = new THREE.MeshLambertMaterial({ color: 0xa3202b, side: THREE.DoubleSide })
  for (let i = 0; i < 10; i += 2) {
    const a = ((i + 0.5) / 10) * TAU
    const b = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.4), bannerMat)
    b.position.set(Math.cos(a) * (R + 0.9), 3.0, Math.sin(a) * (R + 0.9))
    b.rotation.y = -a + Math.PI / 2
    scene.add(b)
  }
  // هالات المشاعل (إضافية) + ضوء نقطي واحد يتراقص
  const haloMat = new THREE.MeshBasicMaterial({ color: 0xff9a3c, transparent: true, opacity: 0.09, blending: THREE.AdditiveBlending, depthWrite: false })
  const haloGeo = new THREE.CircleGeometry(1.4, 16)
  const halos = torches.map((f) => {
    const h = new THREE.Mesh(haloGeo, haloMat)
    h.position.copy(f.position)
    scene.add(h)
    return h
  })
  const torchLight = new THREE.PointLight(0xffa24a, 0.6, 30)
  torchLight.position.set(0, 4, 0)
  scene.add(torchLight)

  // ── جسيمات: شرر وغبار موت (InstancedMesh مُعاد استخدامه) ──
  const PMAX = 160
  const pMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.14, 0.14, 0.14),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
    PMAX,
  )
  pMesh.frustumCulled = false
  scene.add(pMesh)
  const parts = []
  const pm = new THREE.Matrix4()
  const pcol = new THREE.Color()
  const hide = new THREE.Matrix4().makeScale(0, 0, 0)
  for (let i = 0; i < PMAX; i++) { pMesh.setMatrixAt(i, hide); pMesh.setColorAt(i, pcol.setHex(0xffffff)) }
  function burst(x, y, z, color, n, speed) {
    for (let i = 0; i < n && parts.length < PMAX; i++) {
      const a = Math.random() * TAU
      const sp = speed * (0.4 + Math.random())
      parts.push({ x, y, z, vx: Math.cos(a) * sp, vy: 1.5 + Math.random() * speed * 0.7, vz: Math.sin(a) * sp, life: 0.45 + Math.random() * 0.3, max: 0.7, c: color })
    }
  }
  function updateParticles(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i]
      q.life -= dt
      if (q.life <= 0) parts.splice(i, 1)
      else {
        q.vy -= 9 * dt
        q.x += q.vx * dt
        q.y = Math.max(0.05, q.y + q.vy * dt)
        q.z += q.vz * dt
      }
    }
    for (let i = 0; i < PMAX; i++) {
      const q = parts[i]
      if (!q) { pMesh.setMatrixAt(i, hide); continue }
      const k = Math.max(0.1, q.life / q.max)
      pm.makeScale(k, k, k)
      pm.setPosition(q.x, q.y, q.z)
      pMesh.setMatrixAt(i, pm)
      pMesh.setColorAt(i, pcol.setHex(q.c))
    }
    pMesh.instanceMatrix.needsUpdate = true
    if (pMesh.instanceColor) pMesh.instanceColor.needsUpdate = true
  }

  // أثر السيف: قوس مسطّح يظهر أثناء الضربة
  const trailMat = new THREE.MeshBasicMaterial({ color: 0xbff3ff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  const trail = new THREE.Mesh(new THREE.RingGeometry(1.1, SWORD_RANGE, 24, 1, -SWORD_ARC / 2, SWORD_ARC), trailMat)
  trail.rotation.x = -Math.PI / 2
  trail.position.y = 0.9
  trail.visible = false
  scene.add(trail)

  // ── الفارس ───────────────────────────────────────────────
  const player = new THREE.Group()
  const steel = new THREE.MeshLambertMaterial({ color: 0x2fb6cf })
  const skin = new THREE.MeshLambertMaterial({ color: 0xe6b088 })
  const gold = new THREE.MeshLambertMaterial({ color: 0xf0c14b })
  const dark = new THREE.MeshLambertMaterial({ color: 0x1b2630 })

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.86, 0.44), steel)
  body.position.y = 0.92
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.44, 0.44), skin)
  head.position.y = 1.58
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.14, 6), gold)
  crown.position.y = 1.86
  const legs = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.34), dark)
  legs.position.y = 0.28

  const shield = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, 0.5), gold)
  shield.position.set(-0.42, 0.98, 0.1)

  const bladeMat = new THREE.MeshLambertMaterial({ color: 0xd8f6ff })
  const swordPivot = new THREE.Group()
  swordPivot.position.set(0.4, 1.06, 0)
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.86, 0.1), bladeMat)
  blade.position.y = 0.5
  const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.12), gold)
  swordPivot.add(blade, hilt)

  player.add(body, head, crown, legs, shield, swordPivot)
  scene.add(player)

  /** ألوان الفارس من المخزن: الدرع، والسيف، والزخرفة (التاج والترس والمقبض) */
  function setLook(look = {}) {
    const hex = (v) => (Number.isInteger(v) && v >= 0 && v <= 0xffffff ? v : null)
    if (hex(look.armor) !== null) steel.color.setHex(look.armor)
    if (hex(look.blade) !== null) bladeMat.color.setHex(look.blade)
    if (hex(look.trim) !== null) gold.color.setHex(look.trim)
  }

  const playerShadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 }),
  )
  playerShadow.rotation.x = -Math.PI / 2
  playerShadow.position.y = 0.02
  scene.add(playerShadow)

  // حلقة الضربة الخاصة (قطعة واحدة تُعاد استخدامها)
  const specialRingMat = new THREE.MeshBasicMaterial({ color: 0xffc95a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
  const specialRing = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 40), specialRingMat)
  specialRing.rotation.x = -Math.PI / 2
  specialRing.position.y = 0.06
  specialRing.visible = false
  scene.add(specialRing)

  // ── الأعداء: هندسة ومواد مشتركة بين كل وحش من النوع نفسه ────
  const enemyRes = {}
  for (const [k, tp] of Object.entries(ENEMY_TYPES)) {
    enemyRes[k] = { geo: new THREE.IcosahedronGeometry(tp.size, 0), mat: new THREE.MeshLambertMaterial({ color: tp.color }) }
  }
  const eyeGeo = new THREE.SphereGeometry(0.09, 6, 6)
  const enemyEyeMat = new THREE.MeshBasicMaterial({ color: 0xff5a5a })
  const shotGeo = new THREE.SphereGeometry(0.28, 10, 10)
  const shotMat = new THREE.MeshBasicMaterial({ color: 0xffa500 })

  const enemies = []
  const shots = []

  const state = { x: 0, z: 0, health: MAX_HEALTH, kills: 0, wave: 1, score: 0 }
  let running = false
  let gameOver = false
  let paused = false
  let attackCd = 0
  let swingT = 0
  let spawnCd = 0
  let hurtFlash = 0
  let invuln = 0
  let facing = 0
  let t = 0
  // القدرات
  let dashT = 0
  let dashCd = 0
  let dashVx = 0
  let dashVz = 0
  let blockEnergy = 1
  let blockBroken = false
  let blockVis = 0
  let blocking = false
  let charge = 0
  let specialT = 0
  let shake = 0
  let hitStop = 0
  let combo = 0
  let comboT = 0
  let coins = 0
  let waveId = 0
  let offer = null
  const up = { dmg: 0, speed: 0, reach: 0, lifesteal: 0, dashcd: 0 }
  // إعدادات الجولة (التطويرات الدائمة وقاعدة تحدّي اليوم) — تُضبط في start()
  let maxHp = MAX_HEALTH
  let critChance = 0
  let dashBase = DASH_CD
  let enemySpeed = 1
  let bossEvery = BOSS_EVERY
  let waveHeal = WAVE_HEAL
  let enemyMax = ENEMY_MAX
  let spawnMult = 1
  let heartMult = 1
  let scoreMult = 1
  let rule = null
  const drops = []
  const dropGeo = new THREE.SphereGeometry(0.22, 10, 10)
  const heartMat = new THREE.MeshBasicMaterial({ color: 0xff5a8a })
  const coinMat = new THREE.MeshBasicMaterial({ color: 0xffd23c })
  let beatT = 0

  function spawnEnemy(wave, forced) {
    const typeKey = forced || pickType(wave)
    const tp = ENEMY_TYPES[typeKey]
    const res = enemyRes[typeKey]

    const g = new THREE.Group()
    const blob = new THREE.Mesh(res.geo, res.mat)
    blob.position.y = 0.62
    const eyeL = new THREE.Mesh(eyeGeo, enemyEyeMat)
    eyeL.position.set(-tp.size * 0.32, 0.62 + tp.size * 0.22, tp.size * 0.8)
    const eyeR = new THREE.Mesh(eyeGeo, enemyEyeMat)
    eyeR.position.set(tp.size * 0.32, 0.62 + tp.size * 0.22, tp.size * 0.8)
    g.add(blob, eyeL, eyeR)

    // يظهر داخل حلبة المشاعل، وبعيداً عن الفارس — لا يظهر فوقه أبداً
    let x = 0
    let z = 0
    for (let tries = 0; tries < 12; tries++) {
      const a = Math.random() * TAU
      const rad = R - 1.8
      x = Math.cos(a) * rad
      z = Math.sin(a) * rad
      if (Math.hypot(x - state.x, z - state.z) > SPAWN_SAFE) break
    }
    g.position.set(x, 0, z)
    scene.add(g)

    const speedBase = 1.15 + Math.random() * 0.5 + Math.min(wave, 8) * 0.12
    enemies.push({
      group: g,
      blob,
      x,
      z,
      r: tp.size,
      // صحة تتصاعد ببطء: نقطة إضافية كل 5 موجات
      hp: typeKey === 'boss' ? 12 + wave * 2 : tp.hp + Math.floor((wave - 1) / 5),
      maxHp: typeKey === 'boss' ? 12 + wave * 2 : 0,
      boss: typeKey === 'boss',
      bomber: typeKey === 'bomber',
      fuse: 0,
      slamCd: 2.5,
      slamWind: 0,
      ring: null,
      speed: speedBase * tp.speedMult * enemySpeed,
      touchCd: 0,
      phase: Math.random() * 6,
      type: typeKey,
      ranged: !!tp.ranged,
      shootCd: 1.5 + Math.random(),
      wind: 0,
      pop: 0,
    })
    if (typeKey === 'boss') {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(SLAM_R - 0.25, SLAM_R, 40),
        new THREE.MeshBasicMaterial({ color: 0xff3030, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }),
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.y = 0.07
      ring.visible = false
      scene.add(ring)
      enemies[enemies.length - 1].ring = ring
    }
  }

  function removeEnemy(i) {
    const e = enemies[i]
    scene.remove(e.group) // الهندسة والمواد مشتركة: لا تُحرَّر هنا
    if (e.ring) {
      scene.remove(e.ring)
      e.ring.geometry.dispose()
      e.ring.material.dispose()
    }
    enemies.splice(i, 1)
  }

  function clearDrops() {
    for (const d of drops) scene.remove(d.mesh)
    drops.length = 0
  }

  function clearAll() {
    clearDrops()
    while (enemies.length) removeEnemy(enemies.length - 1)
    for (const s of shots) scene.remove(s.mesh)
    shots.length = 0
  }

  const num = (v, d, lo, hi) => (Number.isFinite(Number(v)) ? clamp(Number(v), lo, hi) : d)
  function start(run = {}) {
    clearAll()
    maxHp = Math.round(num(run.maxHealth, MAX_HEALTH, 10, 300))
    critChance = num(run.critChance, 0, 0, 1)
    dashBase = DASH_CD * num(run.dashMult, 1, 0.3, 2)
    enemySpeed = num(run.enemySpeed, 1, 0.5, 2)
    bossEvery = Math.round(num(run.bossEvery, BOSS_EVERY, 2, 20))
    waveHeal = num(run.waveHeal, WAVE_HEAL, 0, 100)
    enemyMax = Math.round(num(run.enemyMax, ENEMY_MAX, 4, 24))
    spawnMult = num(run.spawnMult, 1, 0.3, 3)
    heartMult = num(run.heartMult, 1, 0, 3)
    scoreMult = num(run.scoreMult, 1, 0.5, 3)
    rule = run.rule || null
    if (run.look) setLook(run.look)
    Object.assign(state, { x: 0, z: 0, health: maxHp, kills: 0, wave: 1, score: 0 })
    running = true
    gameOver = false
    paused = false
    attackCd = 0
    swingT = 0
    spawnCd = 1.6
    hurtFlash = 0
    invuln = 2.0 // لحظة إعداد قبل أول ضربة
    dashT = 0
    dashCd = 0
    blockEnergy = 1
    blockBroken = false
    blockVis = 0
    blocking = false
    charge = 0
    specialT = 0
    shake = 0
    hitStop = 0
    combo = 0
    comboT = 0
    coins = 0
    waveId = 0
    offer = null
    for (const k of Object.keys(up)) up[k] = 0
    clearDrops()
    parts.length = 0
    facing = 0
    player.position.set(0, 0, 0)
    // موجة أولى خفيفة: وحش واحد فقط
    spawnEnemy(1)
  }

  /** عودة إلى مشهد القائمة دون جولة */
  function abort() {
    running = false
    gameOver = false
    paused = false
    clearAll()
  }

  function gameOverNow() {
    running = false
    gameOver = true
    noise({ dur: 0.35, gain: 0.08 })
    beep({ freq: 180, dur: 0.5, type: 'triangle', gain: 0.06, slide: -110 })
    emit('over')
  }

  // ── المدخلات ─────────────────────────────────────────────
  // الفأرة: زر أيسر = ضربة، أيمن = درع (يضيفهما هنا لأن مكتبة الإدخال لا تمرّر رقم الزر)
  let mouseAtk = false
  let mouseBlock = false
  let mouseSeen = false
  let keyBlock = false
  let specialQueued = false
  const offs = []
  const listen = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts)
    offs.push(() => target.removeEventListener(type, fn, opts))
  }
  const typing = (e) => {
    const el = e.target
    return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || ''))
  }
  if (canvas) {
    listen(canvas, 'pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return
      mouseSeen = true
      if (e.button === 0) mouseAtk = true
      else if (e.button === 2) mouseBlock = true
    })
    listen(canvas, 'pointermove', (e) => {
      if (e.pointerType === 'mouse') mouseSeen = true
    })
    const up = (e) => {
      if (e.pointerType !== 'mouse') return
      if (e.button === 0) mouseAtk = false
      else if (e.button === 2) mouseBlock = false
    }
    listen(canvas, 'pointerup', up)
    listen(canvas, 'pointercancel', () => { mouseAtk = false; mouseBlock = false })
  }
  listen(window, 'keydown', (e) => {
    if (typing(e) || e.repeat) return
    if (e.code === 'KeyE') specialQueued = true
    else if (e.code === 'KeyQ') keyBlock = true
  })
  listen(window, 'keyup', (e) => {
    if (e.code === 'KeyQ') keyBlock = false
  })
  listen(window, 'blur', () => { mouseAtk = false; mouseBlock = false; keyBlock = false })

  // ذراع التحكم (Gamepad)
  let prevPad = { a: false, b: false, x: false, start: false }
  function readPad() {
    let gp = null
    try {
      const list = navigator.getGamepads ? navigator.getGamepads() : []
      for (const g of list) {
        if (g && g.connected) { gp = g; break }
      }
    } catch { /* غير مدعوم */ }
    if (!gp) return null
    const dz = (v) => (Math.abs(v || 0) < 0.2 ? 0 : v)
    const b = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed)
    const cur = {
      lx: dz(gp.axes[0]), ly: dz(gp.axes[1]), rx: dz(gp.axes[2]), ry: dz(gp.axes[3]),
      a: b(0) || b(7), b: b(1), x: b(2), block: b(4) || b(6), start: b(9),
    }
    const out = { ...cur, bEdge: cur.b && !prevPad.b, xEdge: cur.x && !prevPad.x, startEdge: cur.start && !prevPad.start }
    prevPad = { a: cur.a, b: cur.b, x: cur.x, start: cur.start }
    return out
  }

  // تصويب الفأرة على أرض الساحة
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const aimPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.6)
  const aimHit = new THREE.Vector3()
  function mouseAngle() {
    ndc.set(input.pointer.x * 2 - 1, -(input.pointer.y * 2 - 1))
    camera.updateMatrixWorld()
    ray.setFromCamera(ndc, camera)
    if (!ray.ray.intersectPlane(aimPlane, aimHit)) return null
    const dx = aimHit.x - state.x
    const dz = aimHit.z - state.z
    if (Math.hypot(dx, dz) < 0.35) return null
    return Math.atan2(dx, dz)
  }

  function nearestEnemy(range) {
    let best = null
    let bd = range
    for (const e of enemies) {
      const d = Math.hypot(e.x - state.x, e.z - state.z) - e.r
      if (d < bd) { bd = d; best = e }
    }
    return best
  }

  // ── القتال ───────────────────────────────────────────────
  function clampToArena(o, lim) {
    const d = Math.hypot(o.x, o.z)
    if (d > lim) {
      o.x = (o.x / d) * lim
      o.z = (o.z / d) * lim
    }
  }

  function killEnemy(i) {
    const e = enemies[i]
    const tp = ENEMY_TYPES[e.type]
    state.kills += 1
    // أصعب موجة = نقاط أعلى
    comboT > 0 ? (combo += 1) : (combo = 1)
    comboT = 2.5
    const mult = 1 + Math.min(combo - 1, 9) * 0.1
    state.score += Math.round(tp.score * (1 + (state.wave - 1) * 0.1) * mult * scoreMult)
    if (up.lifesteal) state.health = Math.min(maxHp, state.health + 2 * up.lifesteal)
    const roll = Math.random()
    if (e.boss) {
      for (let k = 0; k < 4; k++) spawnDrop(e.x + (Math.random() - 0.5) * 2, e.z + (Math.random() - 0.5) * 2, k < 2 ? 'heart' : 'coin')
    } else if (roll < 0.12 * heartMult) spawnDrop(e.x, e.z, 'heart')
    else if (roll < 0.12 * heartMult + 0.33) spawnDrop(e.x, e.z, 'coin')
    charge = Math.min(100, charge + CHARGE_KILL)
    burst(e.x, 0.7, e.z, tp.color, 14, 4.2)
    hitStop = Math.max(hitStop, 0.06)
    shake = Math.max(shake, 0.14)
    removeEnemy(i)
    const nextWave = 1 + Math.floor(state.kills / KILLS_PER_WAVE)
    if (nextWave > state.wave) {
      state.wave = nextWave
      // مكافأة الصمود: كل موجة جديدة تعيد بعض الصحة
      state.health = Math.min(maxHp, state.health + waveHeal)
      waveId += 1
      if (state.wave % bossEvery === 0) spawnEnemy(state.wave, 'boss')
      if (state.wave % 2 === 0 || e.boss) offerUpgrades()
      beep({ freq: 392, dur: 0.18, type: 'triangle', gain: 0.05 })
      setTimeout(() => beep({ freq: 523, dur: 0.18, type: 'triangle', gain: 0.05 }), 140)
      setTimeout(() => beep({ freq: 659, dur: 0.32, type: 'triangle', gain: 0.055 }), 280)
      emit('wave')
    }
    beep({ freq: 640, dur: 0.1, type: 'sine', gain: 0.04, slide: 220 })
    emit('kill')
  }

  function spawnDrop(x, z, kind) {
    const mesh = new THREE.Mesh(dropGeo, kind === 'heart' ? heartMat : coinMat)
    mesh.position.set(x, 0.45, z)
    scene.add(mesh)
    drops.push({ mesh, x, z, kind, life: 12 })
  }

  function offerUpgrades() {
    const pool = [...UPGRADE_IDS]
    const pick = []
    while (pick.length < 3 && pool.length) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0])
    offer = pick
    mouseAtk = false
    mouseBlock = false
  }

  function pickUpgrade(id) {
    if (!offer || !offer.includes(id)) return
    if (id === 'heal') state.health = Math.min(maxHp, state.health + 40)
    else up[id] += 1
    offer = null
    invuln = Math.max(invuln, 1)
    beep({ freq: 700, dur: 0.12, type: 'triangle', gain: 0.05, slide: 300 })
  }

  /** ضرر لوحش: يعيد true إن مات. الارتداد يبقيه داخل الساحة */
  function damageEnemy(i, dmg, kb) {
    const e = enemies[i]
    e.hp -= dmg
    if (e.hp <= 0) {
      killEnemy(i)
      return true
    }
    const dx = e.x - state.x
    const dz = e.z - state.z
    const d = Math.hypot(dx, dz) || 0.001
    e.x += (dx / d) * kb
    e.z += (dz / d) * kb
    clampToArena(e, R - 0.8)
    e.pop = 1
    burst(e.x, 0.8, e.z, 0xfff1b0, 6, 3)
    hitStop = Math.max(hitStop, 0.035)
    return false
  }

  function autoAim() {
    const e = nearestEnemy(AUTO_AIM_RANGE)
    if (e) facing = Math.atan2(e.x - state.x, e.z - state.z)
  }

  let lastHitType = 'standard'
  function attack(aimLocked) {
    attackCd = ATTACK_CD
    swingT = SWING
    if (!aimLocked && cfg.aimAssist) autoAim()
    let hit = false
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i]
      const dx = e.x - state.x
      const dz = e.z - state.z
      const dist = Math.hypot(dx, dz) || 0.001
      if (dist > (SWORD_RANGE + e.r * 0.6) * (1 + 0.2 * up.reach)) continue
      const close = dist < CLOSE_RANGE + e.r
      if (!close && Math.abs(normAng(Math.atan2(dx, dz) - facing)) > SWORD_ARC / 2) continue
      hit = true
      lastHitType = e.type
      charge = Math.min(100, charge + CHARGE_HIT)
      // ضربة مضاعفة: فرصة من تطوير «الحدّ» في المخزن
      const crit = critChance > 0 && Math.random() < critChance
      damageEnemy(i, 1 + up.dmg + (crit ? 1 : 0), e.boss ? 0.5 : 1.9)
    }
    // السيف يحطّم مقذوفات الرامي أمامه
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i]
      const dx = s.x - state.x
      const dz = s.z - state.z
      if (Math.hypot(dx, dz) > SWORD_RANGE + 0.6) continue
      if (Math.abs(normAng(Math.atan2(dx, dz) - facing)) > SWORD_ARC / 2) continue
      scene.remove(s.mesh)
      shots.splice(i, 1)
      hit = true
    }
    if (hit) {
      noise({ dur: 0.05, gain: 0.03 })
      beep({ freq: lastHitType === 'tank' ? 220 : 420, dur: 0.09, type: 'triangle', gain: 0.05, slide: 180 })
      emit('hit')
    } else {
      // صفير السيف في الهواء
      noise({ dur: 0.07, gain: 0.015 })
      beep({ freq: 280, dur: 0.07, type: 'sine', gain: 0.025, slide: -120 })
    }
  }

  function special() {
    if (charge < 100 || specialT > 0) return
    charge = 0
    specialT = 0.45
    invuln = Math.max(invuln, 0.3)
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i]
      if (Math.hypot(e.x - state.x, e.z - state.z) > SPECIAL_R + e.r) continue
      damageEnemy(i, SPECIAL_DMG, 3.2)
    }
    for (let i = shots.length - 1; i >= 0; i--) {
      if (Math.hypot(shots[i].x - state.x, shots[i].z - state.z) < SPECIAL_R + 1) {
        scene.remove(shots[i].mesh)
        shots.splice(i, 1)
      }
    }
    for (let k = 0; k < 24; k++) burst(state.x + Math.cos(k) * 2.2, 0.3, state.z + Math.sin(k) * 2.2, 0xffc95a, 1, 3)
    shake = Math.max(shake, 0.3)
    noise({ dur: 0.2, gain: 0.05 })
    beep({ freq: 260, dur: 0.32, type: 'sine', gain: 0.06, slide: 640 })
    emit('special')
  }

  function dash(mx, mz) {
    if (dashCd > 0 || dashT > 0) return
    let dx = mx
    let dz = mz
    if (Math.hypot(dx, dz) < 0.2) {
      dx = Math.sin(facing)
      dz = Math.cos(facing)
    }
    const l = Math.hypot(dx, dz) || 1
    dashVx = (dx / l) * DASH_SPEED
    dashVz = (dz / l) * DASH_SPEED
    dashT = DASH_TIME
    dashCd = dashBase * (1 - 0.25 * Math.min(up.dashcd, 3))
    invuln = Math.max(invuln, DASH_TIME + 0.12)
    noise({ dur: 0.1, gain: 0.02 })
    beep({ freq: 200, dur: 0.12, type: 'sine', gain: 0.03, slide: 260 })
    emit('dash')
  }

  /** يعيد true إن وقع الضرر فعلاً (false = صدّه الدرع) */
  function hurt(dmg, srcX, srcZ) {
    if (blocking) {
      const a = Math.atan2(srcX - state.x, srcZ - state.z)
      if (Math.abs(normAng(a - facing)) < BLOCK_ARC / 2) {
        blockEnergy = Math.max(0, blockEnergy - BLOCK_HIT_COST)
        if (blockEnergy <= 0) blockBroken = true
        charge = Math.min(100, charge + CHARGE_BLOCK)
        invuln = Math.max(invuln, 0.2)
        shake = Math.max(shake, 0.12)
        beep({ freq: 880, dur: 0.07, type: 'triangle', gain: 0.045 })
        noise({ dur: 0.04, gain: 0.03 })
        emit('block')
        return false
      }
    }
    state.health = Math.max(0, state.health - dmg)
    invuln = INVULN
    hurtFlash = 0.35
    shake = 0.45
    noise({ dur: 0.14, gain: 0.06 })
    beep({ freq: 120, dur: 0.2, type: 'triangle', gain: 0.05, slide: -50 })
    emit('hurt')
    // ارتداد لكل من يلامس الفارس، فينفتح ثغرة للهروب
    for (const e of enemies) {
      const dx = e.x - state.x
      const dz = e.z - state.z
      const d = Math.hypot(dx, dz) || 0.001
      if (d < PLAYER_R + e.r + 1.6) {
        e.x += (dx / d) * 2.4
        e.z += (dz / d) * 2.4
        clampToArena(e, R - 0.8)
      }
    }
    if (state.health <= 0) gameOverNow()
    return true
  }

  function fireShot(e) {
    if (shots.length >= 20) return
    const dx = state.x - e.x
    const dz = state.z - e.z
    const d = Math.hypot(dx, dz) || 0.001
    const mesh = new THREE.Mesh(shotGeo, shotMat)
    mesh.position.set(e.x, 0.9, e.z)
    scene.add(mesh)
    shots.push({ mesh, x: e.x, z: e.z, vx: (dx / d) * 7.5, vz: (dz / d) * 7.5, life: 3 })
    beep({ freq: 520, dur: 0.08, type: 'sine', gain: 0.025, slide: -200 })
  }

  const camBase = new THREE.Vector3()
  const camDesired = new THREE.Vector3()
  const camTarget = new THREE.Vector3()

  /** الكاميرا تبتعد على الشاشات الطولية لتبقى الساحة مقروءة، وتتّسع زاوية الرؤية قليلاً */
  function camScale() {
    return clamp(1 + (1.35 - aspect) * 0.6, 1, 1.5)
  }
  function fitFov() {
    return BASE_FOV + clamp((1.35 - aspect) * 14, 0, 12)
  }

  function update(rawDt) {
    if (paused || offer) return
    let dt = rawDt
    if (hitStop > 0) {
      hitStop -= rawDt
      dt = rawDt * 0.12
    }
    t += dt
    const playing = running && !gameOver
    const pad = readPad()
    if (pad && pad.startEdge) {
      try { if (cfg.onPause) cfg.onPause() } catch { /* ignore */ }
    }

    if (playing) {
      // ── المحور: لوحة مفاتيح / عصا لمس، وإلا الذراع ──
      let ax = input.axis.x
      let ay = input.axis.y
      if (Math.hypot(ax, ay) < 0.08 && pad) {
        ax = pad.lx
        ay = -pad.ly
      }
      const mx = ax
      const mz = -ay
      const mlen = Math.hypot(mx, mz)
      const moving = mlen > 0.08

      // ── التصويب ──
      let aimLocked = false
      const padAim = pad && Math.hypot(pad.rx, pad.ry) > 0.35
      if (padAim) {
        facing = Math.atan2(pad.rx, pad.ry)
        aimLocked = true
      } else if (!input.isTouch && mouseSeen) {
        const a = mouseAngle()
        if (a !== null) facing = a
        aimLocked = true
      } else if (moving) {
        facing += clamp(normAng(Math.atan2(mx, mz) - facing), -14 * dt, 14 * dt)
      }

      // ── الدرع ──
      const blockHeld = mouseBlock || keyBlock || input.held('block') || !!(pad && pad.block)
      if (blockBroken && blockEnergy > 0.3) blockBroken = false
      blocking = blockHeld && dashT <= 0 && !blockBroken && blockEnergy > 0
      if (blocking) blockEnergy = Math.max(0, blockEnergy - BLOCK_DRAIN * dt)
      else blockEnergy = Math.min(1, blockEnergy + BLOCK_REGEN * dt)
      if (blocking && blockEnergy <= 0) {
        blockBroken = true
        blocking = false
      }

      // ── التفادي ──
      dashCd = Math.max(0, dashCd - dt)
      if (input.pressed('jump') || input.pressed('dash') || (pad && pad.bEdge)) dash(mx, mz)

      // ── الحركة ──
      let nx = state.x
      let nz = state.z
      if (dashT > 0) {
        dashT -= dt
        nx += dashVx * dt
        nz += dashVz * dt
      } else if (moving) {
        const sp = PLAYER_SPEED * (1 + 0.12 * up.speed) * (blocking ? BLOCK_MOVE : 1)
        nx += (mx / Math.max(1, mlen)) * sp * dt
        nz += (mz / Math.max(1, mlen)) * sp * dt
      }
      const pos = { x: nx, z: nz }
      clampToArena(pos, R - PLAYER_R)
      state.x = pos.x
      state.z = pos.z

      // ── الهجوم ──
      attackCd = Math.max(0, attackCd - dt)
      const atkHeld = input.held('fire') || mouseAtk || !!(pad && pad.a)
      if (atkHeld && attackCd <= 0 && dashT <= 0 && !blocking && specialT <= 0) attack(aimLocked)
      swingT = Math.max(0, swingT - dt)

      // ── الضربة الخاصة ──
      if (specialQueued || input.pressed('special') || (pad && pad.xEdge)) special()
      specialQueued = false
      specialT = Math.max(0, specialT - dt)

      // ── الأعداء ──
      const cap = Math.min(enemyMax, 1 + state.wave)
      spawnCd -= dt
      if (spawnCd <= 0 && enemies.length < cap) {
        spawnEnemy(state.wave)
        spawnCd = Math.max(1.1, 2.8 - state.wave * 0.12) * spawnMult
      }

      invuln = Math.max(0, invuln - dt)
      comboT = Math.max(0, comboT - dt)
      if (comboT <= 0) combo = 0
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.life -= dt
        d.mesh.position.y = 0.45 + Math.sin(t * 5 + i) * 0.1
        d.mesh.rotation.y += dt * 3
        if (Math.hypot(d.x - state.x, d.z - state.z) < 1.1) {
          if (d.kind === 'heart') state.health = Math.min(maxHp, state.health + 10)
          else { coins += 1; state.score += 5 }
          beep({ freq: d.kind === 'heart' ? 520 : 900, dur: 0.07, type: 'sine', gain: 0.035, slide: 200 })
          d.life = 0
        }
        if (d.life <= 0) {
          scene.remove(d.mesh)
          drops.splice(i, 1)
        }
      }
      const bombs = []

      for (const e of enemies) {
        const dx = state.x - e.x
        const dz = state.z - e.z
        const dist = Math.hypot(dx, dz) || 0.001
        const ux = dx / dist
        const uz = dz / dist
        if (e.ranged) {
          // الرامي يحافظ على مسافة ويطلق مقذوفاً بعد إنذار قصير (تضخّم الجسم)
          const want = dist > 6.8 ? 1 : dist < 4.4 ? -0.8 : 0
          e.x += ux * e.speed * want * dt - uz * e.speed * 0.35 * Math.sin(t * 0.8 + e.phase) * dt
          e.z += uz * e.speed * want * dt + ux * e.speed * 0.35 * Math.sin(t * 0.8 + e.phase) * dt
          e.shootCd -= dt
          if (e.wind > 0) {
            e.wind -= dt
            if (e.wind <= 0) fireShot(e)
          } else if (e.shootCd <= 0 && dist < 12) {
            e.wind = 0.55
            e.shootCd = 2.6
          }
        } else if (e.boss) {
          // الزعيم: يتقدّم ببطء ثم يضرب الأرض بعد إنذار أحمر واضح
          if (e.slamWind > 0) {
            e.slamWind -= dt
            e.ring.visible = true
            e.ring.position.set(e.x, 0.07, e.z)
            e.ring.material.opacity = 0.3 + (1 - e.slamWind / 0.9) * 0.5
            if (e.slamWind <= 0) {
              e.ring.visible = false
              shake = Math.max(shake, 0.6)
              noise({ dur: 0.3, gain: 0.07 })
              beep({ freq: 90, dur: 0.3, type: 'sine', gain: 0.07, slide: -40 })
              burst(e.x, 0.2, e.z, 0xff6a3a, 20, 5)
              if (invuln <= 0 && dist < SLAM_R + PLAYER_R) bombs.push({ e, dmg: 18, kind: 'slam' })
            }
          } else {
            if (dist > PLAYER_R + e.r * 0.8) {
              e.x += ux * e.speed * dt
              e.z += uz * e.speed * dt
            }
            e.slamCd -= dt
            if (e.slamCd <= 0 && dist < SLAM_R + 2) {
              e.slamWind = 0.9
              e.slamCd = 3.2
            }
          }
        } else if (e.bomber) {
          // الانتحاري: يركض نحوك، فإذا لامسك أشعل فتيله ثم انفجر
          if (e.fuse > 0) {
            e.fuse -= dt
            if (e.fuse <= 0) bombs.push({ e, dmg: 12, kind: 'bomb' })
          } else {
            e.x += ux * e.speed * dt
            e.z += uz * e.speed * dt
            if (dist < PLAYER_R + e.r + 1.0) e.fuse = 0.7
          }
        } else if (dist > PLAYER_R + e.r * 0.8) {
          // يقترب حتى حدّ اللمس ثم يتوقف — لا يزحف داخل الفارس
          e.x += ux * e.speed * dt
          e.z += uz * e.speed * dt
        }
        e.touchCd = Math.max(0, e.touchCd - dt)
      }

      for (const b of bombs) {
        if (b.kind === 'bomb') {
          const idx = enemies.indexOf(b.e)
          const bx = b.e.x
          const bz = b.e.z
          if (idx >= 0) removeEnemy(idx)
          burst(bx, 0.6, bz, 0xffa030, 22, 5.5)
          shake = Math.max(shake, 0.4)
          noise({ dur: 0.22, gain: 0.07 })
          beep({ freq: 110, dur: 0.22, type: 'sine', gain: 0.06, slide: -50 })
          if (invuln <= 0 && Math.hypot(state.x - bx, state.z - bz) < BOMB_R + PLAYER_R) hurt(b.dmg, bx, bz)
        } else {
          hurt(b.dmg, b.e.x, b.e.z)
        }
        if (gameOver) break
      }

      // الوحوش لا تتراكب فوق بعضها
      for (let i = 0; i < enemies.length; i++) {
        for (let j = i + 1; j < enemies.length; j++) {
          const a = enemies[i]
          const b = enemies[j]
          const dx = b.x - a.x
          const dz = b.z - a.z
          const d = Math.hypot(dx, dz) || 0.001
          const min = (a.r + b.r) * 0.9
          if (d < min) {
            const push = (min - d) / 2
            a.x -= (dx / d) * push
            a.z -= (dz / d) * push
            b.x += (dx / d) * push
            b.z += (dz / d) * push
          }
        }
      }

      // اللمس الفعلي فقط يجرح
      for (const e of enemies) {
        clampToArena(e, R - 0.8)
        const dist = Math.hypot(state.x - e.x, state.z - e.z)
        if (!e.bomber && dist < PLAYER_R + e.r + 0.3 && e.touchCd <= 0 && invuln <= 0) {
          e.touchCd = 0.7
          hurt(e.boss ? 9 : TOUCH_DMG, e.x, e.z)
          if (gameOver) break
        }
      }

      // مقذوفات الرامي
      for (let i = shots.length - 1; i >= 0; i--) {
        const s = shots[i]
        s.x += s.vx * dt
        s.z += s.vz * dt
        s.life -= dt
        s.mesh.position.set(s.x, 0.9, s.z)
        let gone = s.life <= 0 || Math.hypot(s.x, s.z) > R + 1.5
        if (!gone && invuln <= 0 && Math.hypot(s.x - state.x, s.z - state.z) < PLAYER_R + 0.35) {
          hurt(SHOT_DMG, s.x, s.z)
          gone = true
        }
        if (gone) {
          scene.remove(s.mesh)
          shots.splice(i, 1)
          if (gameOver) break
        }
      }

      // حركة الجسم والتحجيم
      for (const e of enemies) {
        e.group.position.set(e.x, Math.abs(Math.sin(t * 5 + e.phase)) * 0.16, e.z)
        e.group.rotation.y = Math.atan2(state.x - e.x, state.z - e.z)
        e.pop = Math.max(0, e.pop - dt * 5)
        const windUp = e.wind > 0 ? 1 - e.wind / 0.55 : e.fuse > 0 ? 0.4 + Math.abs(Math.sin(t * 25)) * 0.5 : 0
        const walk = 1 + Math.sin(t * 9 + e.phase) * 0.05
        e.blob.scale.set((1 + e.pop * 0.3 + windUp * 0.35) / walk, (1 + e.pop * 0.3 + windUp * 0.35) * walk, 1 + e.pop * 0.3 + windUp * 0.35)
      }
    } else {
      // مشهد خامل خلف شاشات القوائم
      player.rotation.y = Math.sin(t * 0.5) * 0.6
      swordPivot.rotation.z = -0.15 + Math.sin(t * 1.6) * 0.1
    }

    // طبول خلفية تشتد مع الموجات
    if (playing) {
      beatT -= rawDt
      if (beatT <= 0) {
        beatT = Math.max(0.32, 0.62 - state.wave * 0.025)
        beep({ freq: 70, dur: 0.14, type: 'sine', gain: 0.03 + Math.min(0.02, state.wave * 0.002), slide: -25 })
      }
    }
    updateParticles(rawDt)
    // أثر السيف
    if (playing && swingT > 0) {
      trail.visible = true
      trail.position.set(state.x, 0.9, state.z)
      trail.rotation.z = facing - Math.PI / 2
      trailMat.opacity = 0.55 * (swingT / SWING)
    } else {
      trail.visible = false
    }
    halos.forEach((h, i) => { h.scale.setScalar(1 + Math.sin(t * 6 + i) * 0.1); h.lookAt(camera.position) })
    torchLight.intensity = 0.55 + Math.sin(t * 9) * 0.08
    hurtFlash = Math.max(0, hurtFlash - dt)
    shake = Math.max(0, shake - dt * 2.2)

    // ── المرئيات ──
    player.position.set(state.x, 0, state.z)
    playerShadow.position.set(state.x, 0.02, state.z)
    if (playing) {
      player.rotation.y = facing
      const sw = swingT > 0 ? swingT / SWING : 0
      swordPivot.rotation.z = swingT > 0 ? -1.5 * sw : -0.15
      // الضربة الخاصة: السيف يدور دورة كاملة وتتمدّد حلقة ذهبية
      if (specialT > 0) {
        const k = 1 - specialT / 0.45
        swordPivot.rotation.y = k * TAU
        swordPivot.rotation.z = -1.5
        specialRing.visible = true
        specialRing.position.set(state.x, 0.06, state.z)
        specialRing.scale.setScalar(0.4 + k * SPECIAL_R)
        specialRingMat.opacity = 0.8 * (1 - k)
      } else {
        swordPivot.rotation.y = 0
        specialRing.visible = false
      }
      // الدرع يرتفع أمام الجسم عند الصدّ
      blockVis += ((blocking ? 1 : 0) - blockVis) * Math.min(1, dt * 14)
      shield.position.set(-0.42 * (1 - blockVis), 0.98 + 0.06 * blockVis, 0.1 + 0.42 * blockVis)
      shield.rotation.y = (Math.PI / 2) * blockVis
      shield.scale.set(1, 1 + 0.5 * blockVis, 1 + 0.4 * blockVis)
      // ميلان للأمام أثناء التفادي
      player.rotation.x = dashT > 0 ? 0.35 : 0
    } else {
      player.rotation.x = 0
      specialRing.visible = false
    }
    // وميض الفارس عند الإصابة
    steel.emissive.setHex(hurtFlash > 0 && Math.floor(t * 30) % 2 === 0 ? 0x992222 : 0x000000)
    body.scale.setScalar(invuln > 0 && hurtFlash <= 0 && dashT <= 0 && Math.floor(t * 12) % 2 === 0 ? 0.96 : 1)
    for (const f of torches) {
      f.scale.setScalar(1 + Math.sin(t * 7 + f.position.x) * 0.12)
    }
    inner.material.opacity = 0.5 + Math.sin(t * 2.4) * 0.2

    // ── الكاميرا ──
    const sc = camScale()
    camDesired.set(state.x * 0.55, 13.4 * sc, state.z * 0.55 + 13.6 * sc)
    camBase.lerp(camDesired, Math.min(1, dt * 3.2))
    camera.position.copy(camBase)
    if (shake > 0) {
      camera.position.x += (Math.random() - 0.5) * shake * 0.7
      camera.position.z += (Math.random() - 0.5) * shake * 0.7
    }
    camTarget.set(state.x * 0.8, 0.9, state.z * 0.8)
    camera.lookAt(camTarget)
  }

  function resize(next) {
    aspect = next.aspect || next.width / Math.max(1, next.height)
    camera.aspect = aspect
    camera.fov = fitFov()
    camera.updateProjectionMatrix()
  }

  /** وحوش خارج الشاشة → مؤشرات على الحافة (إحداثيات 0..1 على الشاشة) */
  const proj = new THREE.Vector3()
  function offscreenMarks() {
    const out = []
    for (const e of enemies) {
      proj.set(e.x, 0.8, e.z).project(camera)
      let x = proj.x
      let y = proj.y
      if (proj.z > 1) { x = -x; y = -y }
      if (Math.abs(x) <= 0.97 && Math.abs(y) <= 0.97 && proj.z <= 1) continue
      const k = Math.max(Math.abs(x) / 0.9, Math.abs(y) / 0.82, 1)
      out.push({ x: (x / k + 1) / 2, y: (1 - y / k) / 2, d: Math.hypot(e.x - state.x, e.z - state.z), ranged: e.ranged })
    }
    out.sort((a, b) => a.d - b.d)
    return out.slice(0, 8)
  }

  camBase.set(0, 13.4, 13.6)
  camera.position.copy(camBase)
  camera.lookAt(0, 0.9, 0)
  camera.fov = fitFov()
  camera.updateProjectionMatrix()

  return {
    scene,
    camera,
    update,
    resize,
    start,
    abort,
    input,
    configure(next = {}) {
      Object.assign(cfg, next)
    },
    pickUpgrade,
    setLook,
    setPaused(v) {
      if (!running && !gameOver) return
      paused = !!v
      if (paused) { mouseAtk = false; mouseBlock = false }
    },
    isPaused() {
      return paused
    },
    state() {
      return {
        running,
        gameOver,
        paused,
        score: state.score,
        health: Math.round(state.health),
        maxHealth: maxHp,
        bossEvery,
        rule,
        wave: state.wave,
        kills: state.kills,
        enemies: enemies.length,
        hurt: hurtFlash > 0,
        invuln: invuln > 0,
        radius: clamp(Math.hypot(state.x, state.z), 0, R),
        // 0 = جاهز، 1 = بدأ للتو
        dashCd: dashCd / dashBase,
        block: blockEnergy,
        blocking,
        blockBroken,
        charge: charge / 100,
        offscreen: running ? offscreenMarks() : [],
        offer: offer ? [...offer] : null,
        combo,
        mult: 1 + Math.min(Math.max(combo - 1, 0), 9) * 0.1,
        coins,
        waveId,
        boss: (() => {
          const b = enemies.find((x) => x.boss)
          return b ? Math.max(0, b.hp / b.maxHp) : null
        })(),
        up: { ...up },
      }
    },
    dispose() {
      for (const off of offs) off()
      clearAll()
      for (const r of Object.values(enemyRes)) { r.geo.dispose(); r.mat.dispose() }
      dropGeo.dispose()
      heartMat.dispose()
      coinMat.dispose()
      eyeGeo.dispose()
      enemyEyeMat.dispose()
      shotGeo.dispose()
      shotMat.dispose()
      specialRing.geometry.dispose()
      specialRingMat.dispose()
      bladeMat.dispose()
      pMesh.geometry.dispose()
      pMesh.material.dispose()
      trail.geometry.dispose()
      trailMat.dispose()
      haloGeo.dispose()
      haloMat.dispose()
      crowdGeo.dispose()
      if (sandTex) sandTex.dispose()
    },
  }
}
