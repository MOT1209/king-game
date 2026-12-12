/**
 * مزرعة الملك 3D — مشهد Three.js: المزارع يتجول بين المربعات،
 * والمربع الذي يقف عليه يصبح محدَّداً تلقائياً. المنطق نفسه في farmLogic.js.
 *
 * ما تعرضه الطبقة هذه: نمو متدرّج بموسم، ليل ونهار يتبع وقت اليوم، مطر مرئي،
 * حيوانات ومبانٍ، وتحديث المربع الذي تغيّر فقط بدل إعادة بناء الحقل كله.
 */
import { CROPS, SEASON_CONFIG, cropStage, dayProgress, seasonOf } from './farmLogic'
import { loadFarmModels, cloneModel } from './farmModels'
import { clamp, sfx } from '../lib/game3d'

const SPACING = 2.0
const FENCE_HALF = 13.8
/** حدّ حركة المزارع: داخل السياج مع مساحة للتنقل بين المباني */
const PLAYER_BOUND = 12.6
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

export function createFarm3D({ THREE, input, size, canvas }) {
  const scene = new THREE.Scene()
  const skyColor = new THREE.Color(0xa8dcff)
  scene.background = skyColor
  scene.fog = new THREE.Fog(0xa8dcff, 34, 78)

  const camera = new THREE.PerspectiveCamera(58, size.aspect, 0.1, 320)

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
  for (let i = -12; i <= 12; i++) {
    const t = i * 1.15
    for (const [px, pz] of [[t, -FENCE_HALF], [t, FENCE_HALF], [-FENCE_HALF, t], [FENCE_HALF, t]]) {
      const post = new THREE.Mesh(postGeo, woodMat)
      post.position.set(px, 0.55, pz)
      fence.add(post)
    }
  }
  // عارضتان خشبيتان على كل ضلع: السياج يقرأ كسور مزرعة لا كأعمدة منفصلة
  const railX = new THREE.BoxGeometry(FENCE_HALF * 2, 0.075, 0.075)
  const railZ = new THREE.BoxGeometry(0.075, 0.075, FENCE_HALF * 2)
  for (const y of [0.34, 0.78]) {
    for (const [geo, px, pz] of [
      [railX, 0, -FENCE_HALF],
      [railX, 0, FENCE_HALF],
      [railZ, -FENCE_HALF, 0],
      [railZ, FENCE_HALF, 0],
    ]) {
      const rail = new THREE.Mesh(geo, woodMat)
      rail.position.set(px, y, pz)
      fence.add(rail)
    }
  }
  scene.add(fence)

  // أشجار محيطة (تُستبدل بنماذج GLB عند وصولها)
  const leafMat = new THREE.MeshLambertMaterial({ color: 0x2f7a3c })
  const decoTrees = []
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
    decoTrees.push({ trunk, top, x: tx, z: tz })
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
    selected = -1
    tapLock = -1
    const span = (rows - 1) * SPACING + 2.2
    for (let i = 0; i < rows * rows; i++) {
      const { x, z } = plotPos(i, rows)
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 1.6), mat(0x3f7a3a))
      base.position.set(x, 0.09, z)
      base.userData.plotIndex = i
      field.add(base)

      const water = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.05, 1.35), waterMat)
      water.position.set(x, 0.2, z)
      water.visible = false
      water.userData.plotIndex = i
      field.add(water)

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 8, 22), ringMat)
      ring.rotation.x = -Math.PI / 2
      ring.position.set(x, 0.34, z)
      ring.visible = false
      ring.userData.plotIndex = i
      field.add(ring)

      const crop = new THREE.Group()
      crop.position.set(x, 0.18, z)
      crop.userData.plotIndex = i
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

  // محدِّد على شكل أقواس زوايا بدل صندوق شفاف يغطي حالة التربة والمحصول
  const selectorMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8 })
  const selector = new THREE.Group()
  const bracketLen = 0.44
  const bracketGeoX = new THREE.BoxGeometry(bracketLen, 0.045, 0.07)
  const bracketGeoZ = new THREE.BoxGeometry(0.07, 0.045, bracketLen)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * 0.78
      const cz = sz * 0.78
      const bx = new THREE.Mesh(bracketGeoX, selectorMat)
      bx.position.set(cx - (sx * bracketLen) / 2, 0.3, cz)
      selector.add(bx)
      const bz = new THREE.Mesh(bracketGeoZ, selectorMat)
      bz.position.set(cx, 0.3, cz - (sz * bracketLen) / 2)
      selector.add(bz)
    }
  }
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
    // نموذج GLB للمرحلة الحالية إن وصل، وإلا البناء الإجرائي أدناه
    const sIdx = stage.ready ? 2 : stage.ratio < 0.35 ? 0 : stage.ratio < 0.7 ? 1 : 2
    const glbEntry = glbModels && glbModels[`${tile.crop}_${sIdx}`]
    if (glbEntry) {
      const cl = cloneModel(glbEntry)
      if (cl) {
        group.add(cl)
        group.scale.setScalar(1)
        return
      }
    }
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
  const player = { x: 0, y: 0, z: 7.2 }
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

  // ── نماذج Blender: تُحمّل بالخلفية وتستبدل الإجرائي عند وصولها ──
  let glbModels = null
  let glbFarmerMixer = null
  let glbFarmerCurrent = null
  const glbFarmerActions = {}
  const glbAnimalMixers = []
  const glbClouds = []

  function swapInto(group, entry) {
    const cl = cloneModel(entry)
    if (!cl) return null
    group.children.forEach((c) => {
      c.visible = false
    })
    group.add(cl)
    return cl
  }

  function playFarmerAction(want) {
    const key = Object.keys(glbFarmerActions).find((k) => k.includes(want))
    const act = key ? glbFarmerActions[key] : null
    if (!act || act === glbFarmerCurrent) return
    if (glbFarmerCurrent) glbFarmerCurrent.fadeOut(0.15)
    act.reset().fadeIn(0.15).play()
    glbFarmerCurrent = act
  }

  function applyFarmModels(models) {
    glbModels = models
    if (models.farmer) {
      const cl = cloneModel(models.farmer)
      if (cl) {
        farmer.add(cl)
        ;[torso, head, hatBrim, hatTop, legL, legR, armL, armR].forEach((m) => {
          m.visible = false
        })
        glbFarmerMixer = new THREE.AnimationMixer(cl)
        ;(models.farmer.animations || []).forEach((clip) => {
          glbFarmerActions[clip.name.toLowerCase()] = glbFarmerMixer.clipAction(clip)
        })
        playFarmerAction('idle')
      }
    }
    if (models.barn) swapInto(barnGroup, models.barn)
    if (models.silo) swapInto(siloGroup, models.silo)
    if (models.well) swapInto(wellGroup, models.well)
    if (models.fence) {
      fence.children.forEach((c) => {
        c.visible = false
      })
      const half = FENCE_HALF
      const step = 3.95
      const n = Math.ceil((half * 2) / step)
      for (let side = 0; side < 4; side++) {
        const rotY = (side * Math.PI) / 2
        for (let i = 0; i < n; i++) {
          const cl = cloneModel(models.fence)
          if (!cl) continue
          const t = -half + step * i + step / 2
          if (side === 0) cl.position.set(t, 0, half)
          else if (side === 1) cl.position.set(half, 0, -t)
          else if (side === 2) cl.position.set(-t, 0, -half)
          else cl.position.set(-half, 0, t)
          cl.rotation.y = rotY
          fence.add(cl)
        }
      }
    }
    if (models.tree) {
      for (const d of decoTrees) {
        d.trunk.visible = false
        d.top.visible = false
        const cl = cloneModel(models.tree)
        if (!cl) continue
        cl.position.set(d.x, 0, d.z)
        cl.scale.setScalar(0.85)
        cl.rotation.y = d.x * 1.7 + d.z
        scene.add(cl)
      }
    }
    const decoSpots = [
      ['bush', -12.4, 4.5],
      ['bush', 12.2, -3.5],
      ['bush', 6.5, 12.6],
      ['rock', -7.5, -12.8],
      ['rock', 12.6, 8.5],
      ['rock', -12.8, -8],
    ]
    for (const [kind, x, z] of decoSpots) {
      if (!models[kind]) continue
      const cl = cloneModel(models[kind])
      if (!cl) continue
      cl.position.set(x, 0, z)
      cl.rotation.y = x * 2.3 + z
      scene.add(cl)
    }
    // زخارف Batch 3 الثابتة حول الحقل وخارجه
    const decoPlace = (name, x, z, rotY = 0, scale = 1) => {
      if (!models[name]) return
      const cl = cloneModel(models[name])
      if (!cl) return
      cl.position.set(x, 0, z)
      cl.rotation.y = rotY
      cl.scale.setScalar(scale)
      scene.add(cl)
    }
    decoPlace('scarecrow', -9.8, 0, 1.2)
    decoPlace('sunflower', 10.8, 4, 0.4)
    decoPlace('sunflower', -10.8, -5, 2.2)
    decoPlace('sunflower', 5, 11.6, 3.0, 0.85)
    decoPlace('wood_pile', -11, 3, 0.5)
    decoPlace('hay_bale', 11, -3, 1.1)
    decoPlace('sprinkler', 9.5, 9.5, 0)
    decoPlace('windmill', -17, -16, 0.6, 1.1)
    decoPlace('market_stall', 17.5, 9, -2.2)
    decoPlace('golden_shovel', 2.5, 11.6, 0.3)
    if (models.cloud) {
      for (const [x, y, z, s] of [[-14, 15, -10, 1.4], [10, 17, -18, 1.8], [18, 14, 12, 1.2], [-20, 16, 14, 1.6]]) {
        const cl = cloneModel(models.cloud)
        if (!cl) continue
        cl.position.set(x, y, z)
        cl.scale.setScalar(s)
        scene.add(cl)
        glbClouds.push(cl)
      }
    }
    // أدوات بيد المزارع: تُعلّق بعظمة اليد إن وُجدت، وإلا عند موضع اليد التقريبي
    const attachProp = (entry, boneName, handPos) => {
      const cl = cloneModel(entry)
      if (!cl) return
      let bone = null
      farmer.traverse((o) => {
        if (!bone && o.name === boneName) bone = o
      })
      if (bone) {
        cl.position.set(0, 0.5, -0.04)
        bone.add(cl)
      } else {
        cl.position.copy(handPos)
        farmer.add(cl)
      }
    }
    if (models.watering_can) attachProp(models.watering_can, 'armR', new THREE.Vector3(0.42, 0.74, 0))
    if (models.basket) attachProp(models.basket, 'armL', new THREE.Vector3(-0.42, 0.74, 0))

    if (farm) {
      animalKey = ''
      // إعادة بناء المحاصيل والحيوانات بالإصدارات الجديدة من النماذج
      plots.forEach((p) => {
        p.key = ''
      })
      setFarm(farm)
    }
  }

  loadFarmModels()
    .then(applyFarmModels)
    .catch(() => {})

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
  buildings.add(barnGroup)

  const siloGroup = new THREE.Group()
  const siloBody = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.1, 2.6, 10), new THREE.MeshLambertMaterial({ color: 0xc9b26b }))
  siloBody.position.y = 1.3
  const siloTop = new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.9, 10), new THREE.MeshLambertMaterial({ color: 0x8e7a44 }))
  siloTop.position.y = 3.05
  siloGroup.add(siloBody, siloTop)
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
  buildings.add(wellGroup)

  // ── الحيوانات ──────────────────────────────────────────────
  const pen = new THREE.Group()
  scene.add(pen)

  // زوايا الفناء تتبع حجم الحقل: تبقى خارج المربعات وقريبة من اللاعب
  function layoutYard() {
    const fieldHalf = ((Math.max(3, rows) - 1) / 2) * SPACING + 1.2
    const c = Math.min(11.6, fieldHalf + 2.2)
    barnGroup.position.set(-c, 0, -c)
    siloGroup.position.set(c, 0, -c)
    wellGroup.position.set(-c, 0, c)
    pen.position.set(c, 0, c)
  }
  const colliders = [
    { group: barnGroup, r: 2.0 },
    { group: siloGroup, r: 1.35 },
    { group: wellGroup, r: 1.15 },
  ]

  const animalsGroup = new THREE.Group()
  pen.add(animalsGroup)
  // سياج صغير حول الحظيرة يمنح المكان حدوده البصرية
  const penPostGeo = new THREE.BoxGeometry(0.14, 0.8, 0.14)
  const penRailGeoX = new THREE.BoxGeometry(4.2, 0.06, 0.06)
  const penRailGeoZ = new THREE.BoxGeometry(0.06, 0.06, 4.2)
  for (const [px, pz] of [[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]]) {
    const p = new THREE.Mesh(penPostGeo, woodMat)
    p.position.set(px, 0.4, pz)
    pen.add(p)
  }
  for (const y of [0.32, 0.6]) {
    for (const [geo, px, pz] of [
      [penRailGeoX, 0, -2.1],
      [penRailGeoX, 0, 2.1],
      [penRailGeoZ, -2.1, 0],
      [penRailGeoZ, 2.1, 0],
    ]) {
      const r = new THREE.Mesh(geo, woodMat)
      r.position.set(px, y, pz)
      pen.add(r)
    }
  }
  let animalKey = ''

  function makeAnimal(kind) {
    const g = new THREE.Group()
    const entry = glbModels && glbModels[kind]
    if (entry) {
      const cl = cloneModel(entry)
      if (cl) {
        g.add(cl)
        const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.42, 12), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.18 }))
        shadowDisc.rotation.x = -Math.PI / 2
        shadowDisc.position.y = 0.01
        g.add(shadowDisc)
        g.scale.setScalar(kind === 'cow' ? 0.85 : 0.8)
        const clips = entry.animations || []
        if (clips.length) {
          const mx = new THREE.AnimationMixer(cl)
          mx.clipAction(clips[0]).play()
          glbAnimalMixers.push(mx)
        }
        return g
      }
    }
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
    glbAnimalMixers.length = 0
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
  let pitch = 0.62
  // تُضبط في resize(): الشاشة العمودية تحتاج كاميرا أبعد من الأفقية
  let camDist = 12.2
  let selected = -1
  // مربع اختاره اللاعب بالنقر: يبقى محددًا طالما لم يمشِ المزارع فوق مربع آخر
  let tapLock = -1
  let onSelect = null
  let walkPhase = 0
  let clock = 0
  const lookTarget = new THREE.Vector3(0, 1, 7.2)
  const tmpHead = new THREE.Vector3()
  const tmpCam = new THREE.Vector3()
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
    layoutYard()
    setAnimals(farm)
    applyEnv(farm)
  }

  function resize({ aspect }) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    // 0.46 (هاتف عمودي) ← 12.2 ، الأفقي ~1.6 ← 9.2
    camDist = clamp(12.2 - Math.max(0, aspect - 0.46) * 2.6, 9.2, 12.2)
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

    const speed = 4.2
    player.x = clamp(player.x + mx * speed * dt, -PLAYER_BOUND, PLAYER_BOUND)
    player.z = clamp(player.z + mz * speed * dt, -PLAYER_BOUND, PLAYER_BOUND)
    // لا يدخل المزارع في جسم المباني الظاهرة: يُدفع خارج نصف قطرها
    for (const c of colliders) {
      if (!c.group.visible) continue
      const dx = player.x - c.group.position.x
      const dz = player.z - c.group.position.z
      const d = Math.hypot(dx, dz)
      if (d > 0.001 && d < c.r) {
        player.x = c.group.position.x + (dx / d) * c.r
        player.z = c.group.position.z + (dz / d) * c.r
      }
    }
    walkPhase += dt * (len > 0.1 ? 9 : 1.5)

    farmer.position.set(player.x, 0, player.z)
    farmer.rotation.y = yaw + Math.PI
    if (glbFarmerMixer) {
      playFarmerAction(len > 0.1 ? 'walk' : 'idle')
      glbFarmerMixer.update(dt)
    } else {
      const swing = Math.sin(walkPhase) * (len > 0.1 ? 0.5 : 0.05)
      legL.rotation.x = swing
      legR.rotation.x = -swing
      armL.rotation.x = -swing * 0.8
      armR.rotation.x = swing * 0.8
    }

    // المربع الذي يقف عليه المزارع — أو المثبّت بالنقر إن لم يصل إليه بعد
    let best = -1
    let bestD = 1.45
    for (let i = 0; i < plots.length; i++) {
      const d = Math.hypot(plots[i].x - player.x, plots[i].z - player.z)
      if (d < bestD) {
        bestD = d
        best = i
      }
    }
    if (best >= 0) tapLock = -1
    const nextSel = best >= 0 ? best : tapLock
    if (nextSel !== selected) {
      selected = nextSel
      if (onSelect) onSelect(selected)
    }
    if (selected >= 0 && plots[selected]) {
      selector.visible = true
      selector.position.set(plots[selected].x, 0, plots[selected].z)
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

    // حيوانات تتنفس بلطف + حركات النقر/الأكل من نماذج GLB
    animalsGroup.children.forEach((g) => {
      g.position.y = Math.sin(t * 1.4 + (g.userData.phase || 0)) * 0.03
    })
    for (const mx of glbAnimalMixers) mx.update(dt)
    for (const c of glbClouds) {
      c.position.x += dt * 0.5
      if (c.position.x > 34) c.position.x = -34
    }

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

    // الكاميرا: هدف أمام المزارع قليلًا حتى يظهر الحقل أمامه
    tmpHead.set(player.x + forwardX * 0.9, 0.9, player.z + forwardZ * 0.9)
    lookTarget.lerp(tmpHead, Math.min(1, dt * 8))
    tmpCam.set(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    )
      .multiplyScalar(camDist)
      .add(lookTarget)
    if (tmpCam.y < 1.6) tmpCam.y = 1.6
    camera.position.lerp(tmpCam, Math.min(1, dt * 10))
    camera.lookAt(lookTarget)
  }

  // ── النقر على مربع لتحديده دون المشي إليه ───────────────────
  // input.js يملك السحب للكاميرا ويميّز النقرة القصيرة؛ نستمع هنا بالنقر نفسه
  // ولا نتدخل في السحب (مسافة > 12px تعني دوران كاميرا لا اختيارًا).
  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  let tapStart = null
  const onTapDown = (e) => {
    tapStart = { x: e.clientX, y: e.clientY, t: performance.now() }
  }
  const onTapUp = (e) => {
    if (!tapStart || paused || !canvas) return
    const moved = Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y)
    const heldMs = performance.now() - tapStart.t
    tapStart = null
    if (moved > 12 || heldMs > 260) return
    const r = canvas.getBoundingClientRect()
    if (!r.width || !r.height) return
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    const hits = raycaster.intersectObject(field, true)
    for (const h of hits) {
      let o = h.object
      while (o && o.userData.plotIndex === undefined) o = o.parent
      if (o) {
        tapLock = o.userData.plotIndex
        if (tapLock !== selected) {
          selected = tapLock
          if (onSelect) onSelect(selected)
        }
        return
      }
    }
  }
  if (canvas) {
    canvas.addEventListener('pointerdown', onTapDown)
    canvas.addEventListener('pointerup', onTapUp)
  }

  buildField(5)
  layoutYard()
  resize({ aspect: size.aspect })
  camera.position.set(0, 6, 14)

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
      tapLock = -1
      const p = plots[idx]
      player.x = clamp(p.x, -PLAYER_BOUND, PLAYER_BOUND)
      player.z = clamp(p.z, -PLAYER_BOUND, PLAYER_BOUND)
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
    dispose() {
      if (canvas) {
        canvas.removeEventListener('pointerdown', onTapDown)
        canvas.removeEventListener('pointerup', onTapUp)
      }
    },
  }
}
