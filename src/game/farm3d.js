/**
 * مزرعة الملك 3D — مشهد Three.js: المزارع يتجول بين المربعات،
 * والمربع الذي يقف عليه يصبح محدَّداً تلقائياً. المنطق نفسه في farmLogic.js.
 *
 * ما تعرضه الطبقة هذه: نمو متدرّج بموسم، ليل ونهار يتبع وقت اليوم، مطر مرئي،
 * حيوانات ومبانٍ، وتحديث المربع الذي تغيّر فقط بدل إعادة بناء الحقل كله.
 */
import { CROPS, SEASON_CONFIG, cropStage, dayProgress, seasonOf } from './farmLogic'
import { clamp, sfx } from '../lib/game3d'

const SPACING = 2.0
const FENCE_HALF = 10.6
const NIGHT_SKY = 0x121a2b

function plotPos(i, rows) {
  const half = (rows - 1) / 2
  return { x: (i % rows - half) * SPACING, z: (Math.floor(i / rows) - half) * SPACING }
}

/**
 * يحذف أبناء المجموعة وهندستها فقط — المواد مشتركة مع ذاكرة matCache،
 * فإتلافها هنا يكسر كل ما يُرسم بعد إعادة بناء الحقل أو الحيوانات.
 * (تنظيف المواد النهائي عند إلغاء تركيب المشهد يقوم به GameCanvas3D.)
 */
function disposeGroup(group) {
  for (let k = group.children.length - 1; k >= 0; k--) {
    const c = group.children[k]
    group.remove(c)
    if (c.geometry) c.geometry.dispose()
  }
}

export function createFarm3D({ THREE, input, size }) {
  const scene = new THREE.Scene()
  const skyColor = new THREE.Color(0xa8dcff)
  scene.background = skyColor
  scene.fog = new THREE.Fog(0xa8dcff, 34, 78)

  const camera = new THREE.PerspectiveCamera(56, size.aspect, 0.1, 320)

  const hemi = new THREE.HemisphereLight(0xffffff, 0x4a6a3a, 1.0)
  const sun = new THREE.DirectionalLight(0xfff3d0, 1.15)
  sun.position.set(12, 22, 8)
  scene.add(hemi, sun)

  // مواد مشتركة: تُنشأ مرة واحدة ويُعاد استخدامها بدل مئات المواد في كل تحديث
  const matCache = new Map()
  const mat = (color) => {
    const key = typeof color === 'number' ? color : 0xffffff
    if (!matCache.has(key)) matCache.set(key, new THREE.MeshLambertMaterial({ color: key }))
    return matCache.get(key)
  }

  // ── الأرضية والسياج ────────────────────────────────────────
  const grassMat = new THREE.MeshLambertMaterial({ color: 0x4f8f45 })
  // مواد المربعات مشتركة: تُنشأ مرة واحدة فلا تتسرّب عند إعادة بناء الحقل
  const waterMat = new THREE.MeshLambertMaterial({ color: 0x3d8fd8, transparent: true, opacity: 0.45 })
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.9 })
  const ground = new THREE.Mesh(new THREE.BoxGeometry(52, 0.6, 52), grassMat)
  ground.position.y = -0.3
  scene.add(ground)

  const woodMat = new THREE.MeshLambertMaterial({ color: 0x9a6a3a })
  const postGeo = new THREE.BoxGeometry(0.16, 1.1, 0.16)
  const fence = new THREE.Group()
  for (let i = -8; i <= 8; i++) {
    const t = i * 1.32
    for (const [px, pz] of [[t, -FENCE_HALF], [t, FENCE_HALF], [-FENCE_HALF, t], [FENCE_HALF, t]]) {
      const post = new THREE.Mesh(postGeo, woodMat)
      post.position.set(px, 0.55, pz)
      fence.add(post)
    }
  }
  scene.add(fence)

  // أشجار محيطة
  const leafMat = new THREE.MeshLambertMaterial({ color: 0x2f7a3c })
  for (let i = 0; i < 14; i++) {
    const ang = (i / 14) * Math.PI * 2
    const r = 16 + (i % 3) * 2.4
    const tx = Math.cos(ang) * r
    const tz = Math.sin(ang) * r
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.2, 6), woodMat)
    trunk.position.set(tx, 1.1, tz)
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3, 7), leafMat)
    top.position.set(tx, 3.5, tz)
    scene.add(trunk, top)
  }

  // ── الحقل (يُبنى من جديد عند توسّع الأرض فقط) ───────────────
  const field = new THREE.Group()
  scene.add(field)
  let plots = []
  let rows = 0

  function buildField(nextRows) {
    disposeGroup(field)
    rows = nextRows
    plots = []
    const span = (rows - 1) * SPACING + 2.2
    for (let i = 0; i < rows * rows; i++) {
      const { x, z } = plotPos(i, rows)
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 1.6), mat(0x3f7a3a))
      base.position.set(x, 0.09, z)
      field.add(base)

      const water = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.05, 1.35), waterMat)
      water.position.set(x, 0.2, z)
      water.visible = false
      field.add(water)

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 8, 22), ringMat)
      ring.rotation.x = -Math.PI / 2
      ring.position.set(x, 0.34, z)
      ring.visible = false
      field.add(ring)

      const crop = new THREE.Group()
      crop.position.set(x, 0.18, z)
      field.add(crop)

      plots.push({ x, z, base, water, ring, crop, key: '' })
    }
    // إطار خشبي حول الحقل
    const frameMat = woodMat
    for (const [w, d, px, pz] of [
      [span, 0.22, 0, -span / 2],
      [span, 0.22, 0, span / 2],
      [0.22, span, -span / 2, 0],
      [0.22, span, span / 2, 0],
    ]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), frameMat)
      beam.position.set(px, 0.08, pz)
      field.add(beam)
    }
  }

  const selector = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.1, 1.72),
    new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.55 }),
  )
  selector.position.y = 0.27
  selector.visible = false
  scene.add(selector)

  function clearCrop(group) {
    for (let k = group.children.length - 1; k >= 0; k--) {
      const c = group.children[k]
      group.remove(c)
      if (c.geometry) c.geometry.dispose()
    }
  }

  function buildCrop(group, tile) {
    clearCrop(group)
    const stage = cropStage(tile)
    if (!stage) return
    const conf = CROPS[tile.crop]
    if (!conf) return
    const season = SEASON_CONFIG[seasonOf(farm.day)]
    const leaf = mat(season ? season.leaf : conf.leaf)
    const fruit = mat(stage.ready ? (season ? season.fruit : conf.fruit) : conf.leaf)
    const s = 0.42 + stage.ratio * 0.85
    group.scale.setScalar(s)

    if (conf.shape === 'leaf') {
      for (let a = 0; a < 4; a++) {
        const leafMesh = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.55, 5), leaf)
        leafMesh.position.set(Math.cos((a / 4) * Math.PI * 2) * 0.16, 0.28, Math.sin((a / 4) * Math.PI * 2) * 0.16)
        leafMesh.rotation.z = Math.cos((a / 4) * Math.PI * 2) * 0.3
        group.add(leafMesh)
      }
      if (stage.ready) {
        const berry = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), fruit)
        berry.position.y = 0.14
        group.add(berry)
      }
      return
    }

    if (conf.shape === 'root') {
      const stem = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.6, 6), leaf)
      stem.position.y = 0.4
      group.add(stem)
      if (stage.ready) {
        const root = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.45, 6), fruit)
        root.position.y = 0.1
        root.rotation.x = Math.PI
        group.add(root)
      }
      return
    }

    if (conf.shape === 'stalk') {
      for (let a = 0; a < 5; a++) {
        const h = 0.5 + stage.ratio * 0.6
        const blade = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, h, 4), leaf)
        blade.position.set((a - 2) * 0.11, h / 2, (a % 2) * 0.08 - 0.04)
        blade.rotation.z = (a - 2) * 0.08
        group.add(blade)
        if (stage.ready) {
          const grain = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 5), fruit)
          grain.position.set((a - 2) * 0.11, h + 0.08, (a % 2) * 0.08 - 0.04)
          group.add(grain)
        }
      }
      return
    }

    if (conf.shape === 'bush') {
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.32 * (0.6 + stage.ratio * 0.5), 8, 6), leaf)
      bush.position.y = 0.32
      bush.scale.y = 0.8
      group.add(bush)
      if (stage.ready) {
        for (let a = 0; a < 3; a++) {
          const ball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), fruit)
          const ang = (a / 3) * Math.PI * 2
          ball.position.set(Math.cos(ang) * 0.18, 0.3, Math.sin(ang) * 0.18)
          group.add(ball)
        }
      }
      return
    }

    if (conf.shape === 'corn') {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.9 * (0.5 + stage.ratio * 0.6), 5), leaf)
      stalk.position.y = 0.45 * (0.5 + stage.ratio * 0.6)
      group.add(stalk)
      for (let a = 0; a < 3; a++) {
        const leafBlade = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.5, 4), leaf)
        leafBlade.position.set(Math.cos(a * 2.1) * 0.14, 0.42, Math.sin(a * 2.1) * 0.14)
        leafBlade.rotation.z = 0.5 * (a % 2 ? 1 : -1)
        group.add(leafBlade)
      }
      if (stage.ready) {
        const cob = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.3, 6), fruit)
        cob.position.set(0.08, 0.5, 0.06)
        cob.rotation.z = 0.3
        group.add(cob)
      }
      return
    }

    // يقطين
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.35, 5), leaf)
    stem.position.y = 0.2
    group.add(stem)
    const gourd = new THREE.Mesh(new THREE.SphereGeometry(0.3 * (0.5 + stage.ratio * 0.5), 12, 9), fruit)
    gourd.position.y = 0.3
    gourd.scale.y = 0.75
    group.add(gourd)
    const top = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 5), leaf)
    top.position.y = 0.5
    group.add(top)
  }

  // ── المزارع ────────────────────────────────────────────────
  const player = { x: 0, y: 0, z: 6.4 }
  const farmer = new THREE.Group()
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xe6b088 })
  const shirtMat = new THREE.MeshLambertMaterial({ color: 0x2fb6cf })
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x0e3a48 })
  const strawMat = new THREE.MeshLambertMaterial({ color: 0xe8c46a })

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.66, 0.32), shirtMat)
  torso.position.y = 1.02
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), skinMat)
  head.position.y = 1.6
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 10), strawMat)
  hatBrim.position.y = 1.83
  const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.2, 10), strawMat)
  hatTop.position.y = 1.94
  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.68, 0.22), pantsMat)
  legL.position.set(-0.14, 0.36, 0)
  const legR = legL.clone()
  legR.position.x = 0.14
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.6, 0.16), shirtMat)
  armL.position.set(-0.35, 1.05, 0)
  const armR = armL.clone()
  armR.position.x = 0.35
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.45, 16),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22 }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.02
  farmer.add(torso, head, hatBrim, hatTop, legL, legR, armL, armR, shadow)
  scene.add(farmer)

  // ── المباني ────────────────────────────────────────────────
  const buildings = new THREE.Group()
  scene.add(buildings)

  const barnGroup = new THREE.Group()
  const barnBody = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.9, 2.4), new THREE.MeshLambertMaterial({ color: 0x9b3b3b }))
  barnBody.position.y = 0.95
  const barnRoof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.2, 4), new THREE.MeshLambertMaterial({ color: 0x5a2f2f }))
  barnRoof.position.y = 2.3
  barnRoof.rotation.y = Math.PI / 4
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.1), new THREE.MeshLambertMaterial({ color: 0x2f1d1d }))
  door.position.set(0, 0.65, 1.22)
  barnGroup.add(barnBody, barnRoof, door)
  barnGroup.position.set(-12.5, 0, -7.5)
  buildings.add(barnGroup)

  const siloGroup = new THREE.Group()
  const siloBody = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.1, 2.6, 10), new THREE.MeshLambertMaterial({ color: 0xc9b26b }))
  siloBody.position.y = 1.3
  const siloTop = new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.9, 10), new THREE.MeshLambertMaterial({ color: 0x8e7a44 }))
  siloTop.position.y = 3.05
  siloGroup.add(siloBody, siloTop)
  siloGroup.position.set(12.5, 0, -7.5)
  buildings.add(siloGroup)

  const wellGroup = new THREE.Group()
  const wellWall = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, 0.75, 10), new THREE.MeshLambertMaterial({ color: 0x8d8d8d }))
  wellWall.position.y = 0.38
  const wellWater = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.05, 12), new THREE.MeshLambertMaterial({ color: 0x3d8fd8 }))
  wellWater.position.y = 0.72
  const wellPostL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.3, 0.12), woodMat)
  wellPostL.position.set(-0.7, 1.2, 0)
  const wellPostR = wellPostL.clone()
  wellPostR.position.x = 0.7
  const wellRoof = new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.6, 4), new THREE.MeshLambertMaterial({ color: 0x7a4b2a }))
  wellRoof.position.y = 2.0
  wellRoof.rotation.y = Math.PI / 4
  wellGroup.add(wellWall, wellWater, wellPostL, wellPostR, wellRoof)
  wellGroup.position.set(-11.5, 0, 6.5)
  buildings.add(wellGroup)

  // ── الحيوانات ──────────────────────────────────────────────
  const pen = new THREE.Group()
  pen.position.set(11.5, 0, 6.5)
  scene.add(pen)
  const animalsGroup = new THREE.Group()
  pen.add(animalsGroup)
  let animalKey = ''

  function makeAnimal(kind) {
    const g = new THREE.Group()
    const bodyColor = kind === 'cow' ? 0xf2f2f2 : 0xf6d7a0
    const scale = kind === 'cow' ? 1 : 0.62
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 0.5), new THREE.MeshLambertMaterial({ color: bodyColor }))
    body.position.y = 0.55
    const headA = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshLambertMaterial({ color: bodyColor }))
    headA.position.set(0.55, 0.72, 0)
    const legGeo = new THREE.BoxGeometry(0.12, 0.42, 0.12)
    for (const [lx, lz] of [[-0.3, -0.18], [0.3, -0.18], [-0.3, 0.18], [0.3, 0.18]]) {
      const leg = new THREE.Mesh(legGeo, mat(kind === 'cow' ? 0x9a9a9a : 0xd8a55a))
      leg.position.set(lx, 0.21, lz)
      g.add(leg)
    }
    if (kind === 'cow') {
      const spot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.52), new THREE.MeshLambertMaterial({ color: 0x2b2b2b }))
      spot.position.set(-0.18, 0.6, 0)
      g.add(spot)
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 5), new THREE.MeshLambertMaterial({ color: 0xe8e0c8 }))
      horn.position.set(0.62, 0.94, 0)
      g.add(horn)
    }
    const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.42, 12), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.18 }))
    shadowDisc.rotation.x = -Math.PI / 2
    shadowDisc.position.y = 0.01
    g.add(shadowDisc)
    g.add(body, headA)
    g.scale.setScalar(scale)
    return g
  }

  function setAnimals(farm) {
    const list = farm.animals || []
    const key = list.map((a) => a.kind).join(',')
    if (key === animalKey) return
    animalKey = key
    disposeGroup(animalsGroup)
    list.forEach((a, i) => {
      const g = makeAnimal(a.kind)
      const col = i % 3
      const row = Math.floor(i / 3)
      g.position.set((col - 1) * 1.6, 0, (row - 1) * 1.5)
      g.rotation.y = (i % 4) * 0.6
      g.userData.phase = i * 0.9
      animalsGroup.add(g)
    })
    pen.visible = list.length > 0
  }

  // ── المطر ──────────────────────────────────────────────────
  const RAIN_COUNT = 500
  const rainPos = new Float32Array(RAIN_COUNT * 3)
  for (let i = 0; i < RAIN_COUNT; i++) {
    rainPos[i * 3] = (Math.random() - 0.5) * 30
    rainPos[i * 3 + 1] = Math.random() * 18
    rainPos[i * 3 + 2] = (Math.random() - 0.5) * 30
  }
  const rainGeo = new THREE.BufferGeometry()
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3))
  const rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: 0xbfe4ff, size: 0.12, transparent: true, opacity: 0.75 }))
  rain.visible = false
  scene.add(rain)

  // ── حالة ───────────────────────────────────────────────────
  let farm = null
  let yaw = 0
  let pitch = 0.5
  const dist = 7.4
  let selected = -1
  let onSelect = null
  let walkPhase = 0
  let clock = 0
  // إعدادات اللاعب: حساسية الكاميرا، الصوت، وإيقاف مؤقت من القائمة
  let look = 1
  let soundOn = true
  let paused = false

  const envColor = new THREE.Color()
  const nightColor = new THREE.Color(NIGHT_SKY)

  function applyEnv(next) {
    const season = SEASON_CONFIG[seasonOf(next.day)]
    const p = dayProgress(next)
    const night = clamp((p - 0.6) / 0.4, 0, 1)
    envColor.setHex(season.sky)
    if (next.weather === 'rain') envColor.multiplyScalar(0.78)
    envColor.lerp(nightColor, night * 0.88)
    scene.background = envColor
    scene.fog.color.copy(envColor)
    sun.intensity = 1.15 * (1 - 0.72 * night) * (next.weather === 'rain' ? 0.75 : 1)
    hemi.intensity = 1.0 * (1 - 0.55 * night)
    grassMat.color.setHex(season === SEASON_CONFIG.winter ? 0x5b7a58 : 0x4f8f45)
    rain.visible = next.weather === 'rain'
  }

  function setFarm(next) {
    if (!next) return
    farm = next
    const nextRows = Math.max(3, Math.round(next.rows || 5))
    if (nextRows !== rows) buildField(nextRows)

    for (let i = 0; i < plots.length; i++) {
      const p = plots[i]
      const tile = (farm.tiles && farm.tiles[i]) || { type: 'grass', crop: null, growth: 0, watered: false }
      const key = `${tile.type}|${tile.crop || ''}|${Math.round((tile.growth || 0) * 100)}|${tile.watered ? 1 : 0}`
      if (key === p.key) continue
      p.key = key
      const season = SEASON_CONFIG[seasonOf(farm.day)]
      if (tile.type === 'planted') p.base.material = mat(0x5a3a24)
      else if (tile.type === 'soil') p.base.material = mat(0x4a3020)
      else p.base.material = mat(season === SEASON_CONFIG.winter ? 0x5b7a58 : 0x3f7a3a)
      p.water.visible = !!tile.watered
      p.base.position.y = tile.type === 'planted' ? 0.12 : 0.09
      buildCrop(p.crop, tile)
      const stage = cropStage(tile)
      p.ring.visible = !!(stage && stage.ready)
    }

    barnGroup.visible = !!(farm.buildings && farm.buildings.barn)
    siloGroup.visible = !!(farm.buildings && farm.buildings.silo)
    wellGroup.visible = !!(farm.buildings && farm.buildings.well)
    setAnimals(farm)
    applyEnv(farm)
  }

  function resize({ aspect }) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }

  function update(dt, t) {
    if (!farm || paused) return
    if (input.pointer.down) {
      yaw -= input.pointer.dx * 4.2 * look
      pitch = clamp(pitch - input.pointer.dy * 2.2 * look, 0.12, 1.1)
    }

    const forwardX = -Math.sin(yaw)
    const forwardZ = -Math.cos(yaw)
    const rightX = Math.cos(yaw)
    const rightZ = -Math.sin(yaw)

    let mx = rightX * input.axis.x + forwardX * input.axis.y
    let mz = rightZ * input.axis.x + forwardZ * input.axis.y
    const len = Math.hypot(mx, mz)
    if (len > 1) {
      mx /= len
      mz /= len
    }

    const fieldHalf = ((Math.max(3, rows) - 1) / 2) * SPACING + 1.2
    const speed = 4.2
    player.x = clamp(player.x + mx * speed * dt, -fieldHalf, fieldHalf)
    player.z = clamp(player.z + mz * speed * dt, -fieldHalf, fieldHalf)
    walkPhase += dt * (len > 0.1 ? 9 : 1.5)

    farmer.position.set(player.x, 0, player.z)
    farmer.rotation.y = yaw + Math.PI
    const swing = Math.sin(walkPhase) * (len > 0.1 ? 0.5 : 0.05)
    legL.rotation.x = swing
    legR.rotation.x = -swing
    armL.rotation.x = -swing * 0.8
    armR.rotation.x = swing * 0.8

    // المربع الذي يقف عليه المزارع
    let best = -1
    let bestD = 1.25
    for (let i = 0; i < plots.length; i++) {
      const d = Math.hypot(plots[i].x - player.x, plots[i].z - player.z)
      if (d < bestD) {
        bestD = d
        best = i
      }
    }
    if (best !== selected) {
      selected = best
      if (onSelect) onSelect(selected)
    }
    if (selected >= 0 && plots[selected]) {
      selector.visible = true
      selector.position.set(plots[selected].x, 0.27, plots[selected].z)
    } else {
      selector.visible = false
    }

    // نبض المربعات الناضجة وتمايل المحاصيل المسقية
    const pulse = 0.85 + Math.sin(t * 3) * 0.15
    for (let i = 0; i < plots.length; i++) {
      const p = plots[i]
      if (p.ring.visible) {
        p.ring.scale.setScalar(pulse)
        p.ring.material.opacity = 0.55 + pulse * 0.45
      }
      if (p.crop.children.length) p.crop.rotation.z = Math.sin(t * 1.6 + p.x) * 0.035
    }

    // حيوانات تتنفس بلطف
    animalsGroup.children.forEach((g) => {
      g.position.y = Math.sin(t * 1.4 + (g.userData.phase || 0)) * 0.03
    })

    // مطر
    if (rain.visible) {
      const pos = rain.geometry.attributes.position
      for (let i = 0; i < RAIN_COUNT; i++) {
        let y = pos.array[i * 3 + 1] - dt * 16
        if (y < 0) {
          y = 18
          pos.array[i * 3] = player.x + (Math.random() - 0.5) * 26
          pos.array[i * 3 + 2] = player.z + (Math.random() - 0.5) * 26
        }
        pos.array[i * 3 + 1] = y
      }
      pos.needsUpdate = true
    }

    // بيئة اليوم تتغيّر بمرور الوقت (ليل يقترب)
    clock += dt
    if (clock > 0.5) {
      clock = 0
      applyEnv(farm)
    }

    // الكاميرا
    const headPos = new THREE.Vector3(player.x, 1.25, player.z)
    const cp = new THREE.Vector3(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    )
      .multiplyScalar(dist)
      .add(headPos)
    if (cp.y < 0.8) cp.y = 0.8
    camera.position.lerp(cp, Math.min(1, dt * 12))
    camera.lookAt(headPos)
  }

  buildField(5)
  camera.position.set(0, 5, 13)

  return {
    scene,
    camera,
    update,
    resize,
    input,
    setFarm,
    /** حساسية الكاميرا (0.5–2) وصوت الأفعال */
    setOptions(opts) {
      if (!opts) return
      if (Number.isFinite(Number(opts.look))) look = clamp(Number(opts.look), 0.4, 2.2)
      if (typeof opts.sound === 'boolean') soundOn = opts.sound
    },
    /** القائمة الرئيسية توقف الحركة والكاميرا ولا توقف الرسم */
    setPaused(value) {
      paused = !!value
    },
    start() {},
    onSelect(fn) {
      onSelect = fn
    },
    getSelected() {
      return selected
    },
    selectStep(dir) {
      // بديل لوحة المفاتيح: التنقل بين المربعات
      if (!plots.length) return
      let idx = selected
      if (idx < 0) idx = 0
      else idx = (idx + dir + plots.length) % plots.length
      selected = idx
      const p = plots[idx]
      const fieldHalf = ((Math.max(3, rows) - 1) / 2) * SPACING + 1.0
      player.x = clamp(p.x, -fieldHalf, fieldHalf)
      player.z = clamp(p.z, -fieldHalf, fieldHalf)
      if (onSelect) onSelect(idx)
      if (!soundOn) return
      try {
        sfx.beep({ freq: 420, dur: 0.05, gain: 0.04 })
      } catch {
        /* no audio */
      }
    },
    state() {
      return { running: true, score: (farm && farm.stats && farm.stats.harvested) || 0, selected }
    },
  }
}
