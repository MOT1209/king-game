/**
 * ركلات الجزاء الملكية — Three.js.
 * اسحب من الكرة إلى حيث تريدها: نهاية السحبة هدفها، وسرعتها قوتها، وانحناؤها انحناؤها.
 * القواعد والأرقام في penaltyLogic.js؛ هنا الملعب والحركة والإدخال.
 *
 * يُستخدم من <GameCanvas3D setup={createPenalty3D} />.
 */
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js'
import { clamp, lerp, sfx } from '../lib/game3d'
import {
  BALL_R, GOAL_H, GOAL_W, MAX_MISSES, SPOT_Z, TARGET_R, ballAt, flightTime, keeperDive, keeperStart, levelFor, multiplier,
  newRound, outcome, scoreShot, shotFromSwipe, targetAt, windFor,
} from './penaltyLogic'

const FOV = 38
const NET_DEPTH = 1.9
const RESULT_TIME = 1.7
const MIN_SWIPE = 0.08 // من ارتفاع الشاشة
const KEEPER_Z = 0.35

export function createPenalty3D({ THREE, renderer, canvas, size }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x8fc7ee)
  scene.fog = new THREE.Fog(0x8fc7ee, 90, 220)
  const camera = new THREE.PerspectiveCamera(FOV, size.aspect, 0.1, 400)

  // دقة الرسم تنخفض تلقائيًا على الأجهزة الضعيفة حتى تبقى اللعبة سلسة
  let quality = 1
  let slowT = 0
  let slowN = 0
  let lastFrame = 0
  function watchSpeed() {
    const now = performance.now()
    const ms = now - lastFrame
    lastFrame = now
    if (ms > 1000) return // أول إطار، أو عودة من تبويب آخر
    slowT += ms
    if (++slowN < 20) return
    if (slowT / slowN > 26 && quality > 0.4) {
      quality *= 0.75
      renderer.setPixelRatio(dpr * quality)
    }
    slowT = 0
    slowN = 0
  }

  let dpr = 1
  function resize({ width, height, dpr: ratio }) {
    // 1.5 تكفي هنا: الملعب يملأ الشاشة كلها
    dpr = Math.min(1.5, ratio || 1)
    renderer.setPixelRatio(dpr * quality)
    const aspect = Math.max(0.3, width / Math.max(1, height))
    camera.aspect = aspect
    // المرمى كله ظاهر على الشاشات الطولية: تبتعد الكاميرا بقدر الحاجة
    const halfTan = Math.tan((FOV * Math.PI) / 360)
    const z = clamp(4.7 / (halfTan * aspect), 18.5, 31)
    camera.position.set(0, 1.5 + z * 0.1, z)
    camera.lookAt(0, 1.1, 0)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  resize(size)

  scene.add(new THREE.HemisphereLight(0xffffff, 0x6f9a5a, 1.7))
  const sun = new THREE.DirectionalLight(0xfff2d6, 1.9)
  sun.position.set(-18, 30, 22)
  scene.add(sun)

  const std = (color) => new THREE.MeshLambertMaterial({ color })
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => {
    const m = new THREE.Mesh(geo, mat)
    m.position.set(x, y, z)
    parent.add(m)
    return m
  }

  // ── الملعب: بديل بسيط يظهر فورًا، ويحلّ محله ملعب Blender عند وصوله ──
  const simple = new THREE.Group()
  scene.add(simple)
  add(new THREE.PlaneGeometry(160, 120).rotateX(-Math.PI / 2), std(0x4c8f2c), 0, -0.02, 0, simple)
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf4f7f0 })
  add(new THREE.PlaneGeometry(40, 0.12).rotateX(-Math.PI / 2), lineMat, 0, 0, 0, simple)
  add(new THREE.PlaneGeometry(18.3, 0.12).rotateX(-Math.PI / 2), lineMat, 0, 0, 5.5, simple)
  add(new THREE.CircleGeometry(0.14, 16).rotateX(-Math.PI / 2), lineMat, 0, 0.001, SPOT_Z, simple)
  add(new THREE.BoxGeometry(120, 0.9, 0.2), std(0x1d5fc4), 0, 0.45, -3.8, simple)
  for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(130, 2, 4), std(i % 2 ? 0xb9c2cc : 0x3b7fd0), 0, 1 + i * 2, -9 - i * 4, simple)

  let disposed = false
  new GLTFLoader()
    .loadAsync('/models/penalty/stadium.glb')
    .then((gltf) => {
      if (disposed) return
      // إضاءة بسيطة بدل PBR: الفرق في الشكل طفيف، وفي سرعة الكروت الضعيفة كبير
      const light = new Map()
      gltf.scene.traverse((o) => {
        if (!o.isMesh) return
        const m = o.material
        if (!light.has(m)) {
          light.set(m, new THREE.MeshLambertMaterial({ name: m.name, color: m.color, map: m.map, emissive: m.emissive, emissiveMap: m.emissiveMap, side: m.side, transparent: m.transparent, alphaTest: m.alphaTest, opacity: m.opacity }))
          m.dispose()
        }
        o.material = light.get(m)
      })
      scene.add(gltf.scene)
      scene.remove(simple)
      addCrowd(gltf.scene)
    })
    .catch(() => {
      /* يبقى الملعب البسيط */
    })

  /** جمهور: نقاط ملوّنة على مقاعد المدرجات (رسم واحد فقط) */
  function addCrowd(stadium) {
    const pos = []
    const col = []
    const p = new THREE.Vector3()
    const n = new THREE.Vector3()
    const c = new THREE.Color()
    const palette = [0xf0c14b, 0xd9363e, 0x2f6fd6, 0xffffff, 0x20262e, 0xe8a27a]
    stadium.updateMatrixWorld(true)
    stadium.traverse((o) => {
      if (!o.isMesh || !/seat/i.test(o.material.name)) return
      const sampler = new MeshSurfaceSampler(o).build()
      for (let i = 0; i < 3200; i++) {
        sampler.sample(p, n)
        p.applyMatrix4(o.matrixWorld)
        c.setHex(palette[Math.floor(Math.random() * palette.length)])
        pos.push(p.x, p.y + 0.45, p.z + 0.2)
        col.push(c.r, c.g, c.b)
      }
    })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
    scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.55, vertexColors: true })))
  }

  // ── المرمى ───────────────────────────────────────────────
  const postMat = std(0xffffff)
  const postGeo = new THREE.CylinderGeometry(0.06, 0.06, GOAL_H + 0.06, 12)
  for (const side of [-1, 1]) add(postGeo, postMat, side * (GOAL_W / 2 + 0.06), (GOAL_H + 0.06) / 2, 0)
  add(new THREE.CylinderGeometry(0.06, 0.06, GOAL_W + 0.24, 12).rotateZ(Math.PI / 2), postMat, 0, GOAL_H + 0.06, 0)

  const netPts = []
  const seg = (...v) => netPts.push(...v)
  const step = 0.24
  const hw = GOAL_W / 2
  for (let x = -hw; x <= hw + 0.01; x += step) {
    seg(x, 0, -NET_DEPTH, x, GOAL_H, -NET_DEPTH)
    seg(x, GOAL_H, 0, x, GOAL_H, -NET_DEPTH)
  }
  for (let y = 0; y <= GOAL_H + 0.01; y += step) {
    seg(-hw, y, -NET_DEPTH, hw, y, -NET_DEPTH)
    for (const s of [-hw, hw]) seg(s, y, 0, s, y, -NET_DEPTH)
  }
  for (let z = step; z < NET_DEPTH; z += step) {
    seg(-hw, GOAL_H, -z, hw, GOAL_H, -z)
    for (const s of [-hw, hw]) seg(s, 0, -z, s, GOAL_H, -z)
  }
  const netGeo = new THREE.BufferGeometry()
  netGeo.setAttribute('position', new THREE.Float32BufferAttribute(netPts, 3))
  const net = new THREE.LineSegments(netGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 }))
  scene.add(net)

  // ── الكرة: بقع داكنة عند رؤوس العشريني ───────────────────
  const ballGeo = new THREE.IcosahedronGeometry(BALL_R, 4)
  const corners = new THREE.IcosahedronGeometry(1, 0).attributes.position
  const at = ballGeo.attributes.position
  const paint = new Float32Array(at.count * 3)
  const mid = new THREE.Vector3()
  const v = new THREE.Vector3()
  for (let i = 0; i < at.count; i += 3) {
    mid.set(0, 0, 0)
    for (let k = 0; k < 3; k++) mid.add(v.fromBufferAttribute(at, i + k))
    mid.normalize()
    let near = 0
    for (let k = 0; k < corners.count; k++) near = Math.max(near, mid.dot(v.fromBufferAttribute(corners, k)))
    paint.fill(near > 0.94 ? 0.04 : 0.95, i * 3, i * 3 + 9)
  }
  ballGeo.setAttribute('color', new THREE.BufferAttribute(paint, 3))
  const ball = add(ballGeo, new THREE.MeshLambertMaterial({ vertexColors: true }))
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false })
  const shadowGeo = new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2)
  const ballShadow = add(shadowGeo, shadowMat, 0, 0.012, 0)
  const keeperShadow = add(shadowGeo, shadowMat, 0, 0.012, KEEPER_Z)

  // ── الحارس ───────────────────────────────────────────────
  const shirt = std(0xf0c14b)
  const skin = std(0xc98a5e)
  const dark = std(0x1b2733)
  const gloveMat = std(0xe8364a)
  const keeper = new THREE.Group() // أصله الورك، ومحوره الأعلى اتجاه الجذع
  scene.add(keeper)
  add(new THREE.CapsuleGeometry(0.2, 0.34, 4, 12), shirt, 0, 0.32, 0, keeper).scale.z = 0.7
  add(new THREE.SphereGeometry(0.14, 14, 12), skin, 0, 0.8, 0, keeper)
  add(new THREE.SphereGeometry(0.147, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), dark, 0, 0.81, 0, keeper)
  add(new THREE.CapsuleGeometry(0.19, 0.08, 4, 12), dark, 0, 0, 0, keeper).scale.z = 0.75
  const legGeo = new THREE.CapsuleGeometry(0.075, 0.66, 4, 10)
  const legs = [-1, 1].map((s) => {
    const pivot = new THREE.Group()
    pivot.position.set(s * 0.12, -0.04, 0)
    add(legGeo, dark, 0, -0.42, 0, pivot)
    add(new THREE.BoxGeometry(0.12, 0.09, 0.26), gloveMat, 0, -0.84, 0.05, pivot)
    keeper.add(pivot)
    return pivot
  })
  const limbGeo = new THREE.CylinderGeometry(0.06, 0.055, 1, 10)
  const arms = [-1, 1].map(() => add(limbGeo, shirt))
  const gloves = [-1, 1].map(() => add(new THREE.SphereGeometry(0.115, 12, 10), gloveMat))
  const UP = new THREE.Vector3(0, 1, 0)
  const shoulder = new THREE.Vector3()
  const dir = new THREE.Vector3()

  /** hands: موضع القفازين معًا. spread: تباعدهما (وقفة الاستعداد) */
  function poseKeeper(hip, tilt, hands, spread, bob) {
    keeper.position.set(hip.x, hip.y + bob, KEEPER_Z)
    keeper.rotation.z = -tilt
    keeper.updateMatrixWorld()
    legs[0].rotation.z = -0.16 - Math.abs(tilt) * 0.12
    legs[1].rotation.z = 0.16 + Math.abs(tilt) * 0.12
    ;[-1, 1].forEach((s, i) => {
      const along = Math.cos(tilt)
      const across = Math.sin(tilt)
      gloves[i].position.set(hands.x + s * spread * along, Math.max(0.1, hands.y + bob - s * spread * across), KEEPER_Z + 0.12)
      shoulder.set(s * 0.2, 0.52, 0).applyMatrix4(keeper.matrixWorld)
      dir.subVectors(gloves[i].position, shoulder)
      const length = Math.max(0.05, dir.length())
      arms[i].position.addVectors(shoulder, gloves[i].position).multiplyScalar(0.5)
      arms[i].scale.y = length
      arms[i].quaternion.setFromUnitVectors(UP, dir.normalize())
    })
    keeperShadow.position.x = hip.x
    keeperShadow.scale.set(0.35 + Math.abs(tilt) * 0.35, 1, 0.3)
  }

  // ── علامات: موضع التصويب، والحلقة المتحركة ───────────────
  const aimMark = add(new THREE.TorusGeometry(0.2, 0.035, 8, 28), new THREE.MeshBasicMaterial({ color: 0x5dffb0 }), 0, 0, 0.05)
  aimMark.visible = false
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffc62e })
  const ring = add(new THREE.TorusGeometry(TARGET_R, 0.05, 8, 40), ringMat, 0, 0, -0.1)
  ring.visible = false

  // ── الجولة ───────────────────────────────────────────────
  let running = false
  let gameOver = false
  let paused = false
  let phase = 'aim' // aim | flight | result
  let round = newRound()
  let level = 1
  let wind = 0
  let clock = 0
  let phaseT = 0
  let x0 = 0
  let shot = null
  let dive = null
  let swipe = null
  let last = null // { id, kind, points, corner, target }
  let shotId = 0
  const vel = new THREE.Vector3()
  let netKick = 0

  function nextShot() {
    phase = 'aim'
    phaseT = 0
    level = levelFor(round.goals)
    wind = windFor(level)
    x0 = keeperStart(round.shots, level)
    swipe = null
    shot = null
    ball.position.set(0, BALL_R, SPOT_Z)
    ball.rotation.set(0.4, 0.3, 0)
  }

  function start() {
    round = newRound()
    running = true
    gameOver = false
    paused = false
    last = null
    nextShot()
    sfx.beep({ freq: 2100, dur: 0.28, type: 'square', gain: 0.03 })
  }

  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  /** المسافة على الشاشة (بارتفاعها) من الكرة إلى المرمى: تساوي قوة السحبة بين الهاتف والكمبيوتر */
  function ballToGoal() {
    const from = ray.ray.origin.set(0, BALL_R, SPOT_Z).project(camera).y
    return (ray.ray.origin.set(0, GOAL_H / 2, 0).project(camera).y - from) / 2
  }

  /** نقطة الشاشة (0..1) على مستوى المرمى */
  function onGoalPlane(x, y) {
    ndc.set(x * 2 - 1, 1 - y * 2)
    ray.setFromCamera(ndc, camera)
    const { origin, direction } = ray.ray
    const k = -origin.z / Math.min(-1e-6, direction.z)
    return { x: origin.x + direction.x * k, y: origin.y + direction.y * k }
  }

  function kick() {
    const first = swipe[0]
    const end = swipe[swipe.length - 1]
    const aspect = camera.aspect
    // المسافات بارتفاع الشاشة حتى لا تتغيّر القوة مع شكلها
    const dx = (end.x - first.x) * aspect
    const dy = first.y - end.y
    const len = Math.hypot(dx, dy)
    const path = swipe
    swipe = null
    aimMark.visible = false
    if (dy < MIN_SWIPE) return
    const goalDist = ballToGoal()
    let bend = 0
    for (const p of path) {
      const px = (p.x - first.x) * aspect
      const py = first.y - p.y
      const off = (px * dy - py * dx) / len
      if (Math.abs(off) > Math.abs(bend)) bend = off
    }
    shot = shotFromSwipe({ target: onGoalPlane(end.x, end.y), speed: len / goalDist / Math.max(0.05, end.t - first.t), bend: bend / len })
    dive = keeperDive(shot, wind, level, x0)
    phase = 'flight'
    phaseT = 0
    sfx.noise({ dur: 0.08, gain: 0.16 })
    sfx.beep({ freq: 150, dur: 0.12, type: 'sine', gain: 0.12, slide: -70 })
  }

  // السحبة تُسجَّل من أحداث المؤشر بأوقاتها الحقيقية، لا مرة كل إطار: فلا تضيع على جهاز بطيء
  const point = (e) => {
    const r = canvas.getBoundingClientRect()
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, t: e.timeStamp / 1000 }
  }
  const pointer = {
    pointerdown(e) {
      if (e.isPrimary && running && !paused && phase === 'aim') swipe = [point(e)]
    },
    pointermove(e) {
      if (swipe && e.isPrimary) swipe.push(point(e))
    },
    pointerup(e) {
      if (!swipe || !e.isPrimary) return
      swipe.push(point(e))
      kick()
    },
    pointercancel() {
      swipe = null
    },
  }
  for (const [type, fn] of Object.entries(pointer)) canvas.addEventListener(type, fn)

  function showAim() {
    const p = swipe && swipe[swipe.length - 1]
    aimMark.visible = !!p && swipe[0].y - p.y > MIN_SWIPE
    if (!aimMark.visible) return
    const aim = onGoalPlane(p.x, p.y)
    aimMark.position.set(clamp(aim.x, -6, 6), clamp(aim.y, 0.2, 5), 0.05)
  }

  function land() {
    const spot = ballAt(shot, wind, 1)
    const kind = outcome(spot, dive)
    const target = targetAt(level, clock)
    last = { id: ++shotId, kind, ...scoreShot(round, kind, spot, target) }
    const t = flightTime(shot)
    const before = ballAt(shot, wind, 0.95)
    vel.set((spot.x - before.x) / (t * 0.05), (spot.y - before.y) / (t * 0.05), -SPOT_Z / t)
    if (kind === 'save') vel.set((spot.x - dive.hip.x) * 5 + (Math.random() - 0.5) * 2, 2.2, 5.5)
    else if (kind === 'post') vel.set(-Math.sign(spot.x || 1) * 2, vel.y * 0.3, 7)
    if (kind === 'goal') {
      netKick = 1
      sfx.noise({ dur: 0.9, gain: 0.11 })
      for (const [i, f] of [523, 659, 784].entries()) setTimeout(() => !disposed && sfx.beep({ freq: f, dur: 0.16, type: 'triangle', gain: 0.06 }), i * 90)
    } else if (kind === 'post') sfx.beep({ freq: 880, dur: 0.3, type: 'triangle', gain: 0.12 })
    else sfx.beep({ freq: 240, dur: 0.32, type: 'sawtooth', gain: 0.05, slide: -110 })
    phase = 'result'
    phaseT = 0
  }

  /** بعد خط المرمى: كرة حرّة، وتوقفها الشبكة إن كانت هدفًا */
  function freeBall(dt) {
    vel.y -= 9.8 * dt
    ball.position.addScaledVector(vel, dt)
    if (ball.position.y < BALL_R) {
      ball.position.y = BALL_R
      vel.y = Math.abs(vel.y) * 0.45
      vel.x *= 0.8
      vel.z *= 0.8
    }
    if (last.kind !== 'goal') return
    if (ball.position.z < -NET_DEPTH + 0.2) {
      ball.position.z = -NET_DEPTH + 0.2
      vel.set(vel.x * 0.1, Math.min(0, vel.y), 0.3)
    }
    ball.position.x = clamp(ball.position.x, -hw + BALL_R, hw - BALL_R)
    ball.position.y = Math.min(ball.position.y, GOAL_H - BALL_R)
  }

  const READY_Y = 1.05
  const hip = { x: 0, y: 0 }
  const hands = { x: 0, y: 0 }

  function updateKeeper() {
    const idleX = x0 + Math.sin(clock * 2.1) * 0.12
    let k = 0
    if (phase !== 'aim' && dive) {
      const flight = flightTime(shot)
      const time = phase === 'flight' ? phaseT : flight
      k = clamp((time - dive.react) / Math.max(0.05, flight - dive.react), 0, 1)
      k = 1 - (1 - k) * (1 - k)
    }
    const standX = k > 0 ? x0 : idleX
    // بعد الارتماء ينزل إلى الأرض
    const fall = phase === 'result' && dive ? clamp(phaseT * 2.2, 0, 1) * clamp(Math.abs(dive.tilt), 0, 1) : 0
    hip.x = lerp(standX, dive && k ? dive.hip.x : standX, k)
    hip.y = lerp(lerp(0.88, dive && k ? dive.hip.y : 0.88, k), 0.25, fall)
    hands.x = lerp(standX, dive && k ? dive.hand.x : standX, k)
    hands.y = lerp(lerp(READY_Y, dive && k ? dive.hand.y : READY_Y, k), 0.25, fall)
    const tilt = dive && k ? dive.tilt * k : 0
    poseKeeper(hip, tilt, hands, lerp(0.42, 0.14, k), k ? 0 : Math.abs(Math.sin(clock * 4.2)) * 0.04)
  }

  function update(rawDt) {
    watchSpeed()
    if (paused) return
    const dt = Math.min(rawDt, 0.05)
    clock += dt
    phaseT += dt

    showAim()
    if (phase === 'flight') {
      const s = phaseT / flightTime(shot)
      const p = ballAt(shot, wind, Math.min(1, s))
      ball.position.set(p.x, p.y, p.z)
      if (s >= 1) land()
    } else if (phase === 'result') {
      freeBall(dt)
      if (phaseT > RESULT_TIME) {
        if (round.misses >= MAX_MISSES && running) {
          running = false
          gameOver = true
          for (const [i, d] of [0.2, 0.2, 0.6].entries()) setTimeout(() => !disposed && sfx.beep({ freq: 2100, dur: d, type: 'square', gain: 0.03 }), i * 300)
        } else if (running) nextShot()
      }
    }
    if (phase !== 'aim') {
      ball.rotation.x -= dt * 14
      ball.rotation.y += dt * (shot ? shot.curve * 16 : 0)
    }
    updateKeeper()

    const target = running ? targetAt(level, clock) : null
    ring.visible = !!target && phase !== 'result'
    if (target) ring.position.set(target.x, target.y, -0.1)
    ring.rotation.z = clock

    netKick = Math.max(0, netKick - dt * 2)
    net.scale.z = 1 + Math.sin(netKick * 12) * netKick * 0.12
    ballShadow.position.set(ball.position.x, 0.012, ball.position.z)
    ballShadow.scale.setScalar(BALL_R * (1 + ball.position.y * 0.3))
  }

  nextShot()

  return {
    scene,
    camera,
    update,
    resize,
    start,
    setPaused(v) {
      paused = !!v && running
      swipe = null
      aimMark.visible = false
    },
    isPaused: () => paused,
    /** خروج إلى القائمة بلا شاشة نهاية */
    abort() {
      running = false
      paused = false
      round = newRound()
      nextShot()
    },
    dispose() {
      disposed = true
      for (const [type, fn] of Object.entries(pointer)) canvas.removeEventListener(type, fn)
    },
    state() {
      return {
        running,
        gameOver,
        paused,
        phase,
        score: round.score,
        goals: round.goals,
        misses: round.misses,
        bestStreak: round.bestStreak,
        mult: multiplier(round.streak),
        level,
        wind,
        last,
      }
    },
  }
}
