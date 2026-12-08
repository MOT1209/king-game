/**
 * مزرعة الملك 3D — مشهد Three.js: المزارع يتجول بين المربعات،
 * والمربع الذي يقف عليه يصبح محدَّداً تلقائياً. المنطق نفسه في farmLogic.js.
 */
import { CROPS, cropStage, freshFarm, FARM_ROWS, FARM_SIZE } from './farmLogic'
import { clamp, sfx } from '../lib/game3d'

const SPACING = 2.0
const FIELD_HALF = 8.2
// Season affects growth rate and crop appearance
const SEASON_CONFIG = {
  'spring': { growthMultiplier: 1.2, leafColor: 0x4ade80, fruitColor: 0xe9538a },
  'summer': { growthMultiplier: 1.0, leafColor: 0x65c466, fruitColor: 0xf97316 },
  'autumn': { growthMultiplier: 0.8, leafColor: 0x3f8a45, fruitColor: 0xf59e0b },
  'winter': { growthMultiplier: 0.5, leafColor: 0x7a5236, fruitColor: 0x2f7a3c }
}

function plotPos(i) {
  const col = i % FARM_ROWS
  const row = Math.floor(i / FARM_ROWS)
  return { x: (col - 2) * SPACING, z: (row - 2) * SPACING }
}

export function createFarm3D({ THREE, input, size }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xa8dcff)
  scene.fog = new THREE.Fog(0xa8dcff, 30, 70)

  const camera = new THREE.PerspectiveCamera(56, size.aspect, 0.1, 300)

  const hemi = new THREE.HemisphereLight(0xffffff, 0x4a6a3a, 1.0)
  const sun = new THREE.DirectionalLight(0xfff3d0, 1.15)
  sun.position.set(12, 22, 8)
  scene.add(hemi, sun)

  // ── الأرضية والزينة ──────────────────────────────────────
  const grassMat = new THREE.MeshLambertMaterial({ color: 0x4f8f45 })
  const ground = new THREE.Mesh(new THREE.BoxGeometry(46, 0.6, 46), grassMat)
  ground.position.y = -0.3
  scene.add(ground)

  const pathMat = new THREE.MeshLambertMaterial({ color: 0x7a5236 })
  // ممرات بين المربعات
  for (let i = 0; i <= FARM_ROWS; i++) {
    const off = (i - 2.5) * SPACING
    const h = new THREE.Mesh(new THREE.BoxGeometry(SPACING * FARM_ROWS + 0.6, 0.07, 0.42), pathMat)
    h.position.set(0, 0.02, off)
    scene.add(h)
    const vsp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, SPACING * FARM_ROWS + 0.6), pathMat)
    vsp.position.set(off, 0.02, 0)
    scene.add(vsp)
  }

  // سياج
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x9a6a3a })
  const postGeo = new THREE.BoxGeometry(0.16, 1.1, 0.16)
  const half = FIELD_HALF
  for (let i = -6; i <= 6; i++) {
    const t = i * 1.25
    for (const [px, pz] of [
      [t, -half],
      [t, half],
      [-half, t],
      [half, t],
    ]) {
      const post = new THREE.Mesh(postGeo, woodMat)
      post.position.set(px, 0.55, pz)
      scene.add(post)
    }
  }
  // أشجار محيطة
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x7a5236 })
  const leafMat = new THREE.MeshLambertMaterial({ color: 0x2f7a3c })
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2
    const r = 13 + (i % 3) * 2.2
    const tx = Math.cos(ang) * r
    const tz = Math.sin(ang) * r
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.2, 6), trunkMat)
    trunk.position.set(tx, 1.1, tz)
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3, 7), leafMat)
    top.position.set(tx, 3.5, tz)
    scene.add(trunk, top)
  }

  // ── المربعات ─────────────────────────────────────────────
  const plots = []
  for (let i = 0; i < FARM_SIZE; i++) {
    const { x, z } = plotPos(i)
    const mat = new THREE.MeshLambertMaterial({ color: 0x3f7a3a })
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 1.6), mat)
    base.position.set(x, 0.09, z)
    scene.add(base)

    const water = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.05, 1.35),
      new THREE.MeshLambertMaterial({ color: 0x3d8fd8, transparent: true, opacity: 0.45 }),
    )
    water.position.set(x, 0.2, z)
    water.visible = false
    scene.add(water)

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.05, 8, 22),
      new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.9 }),
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.set(x, 0.34, z)
    ring.visible = false
    scene.add(ring)

    const crop = new THREE.Group()
    crop.position.set(x, 0.18, z)
    scene.add(crop)

    plots.push({ x, z, mat, base, water, ring, crop })
  }

  // إطار التحديد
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
      if (c.material) {
        if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose())
        else c.material.dispose()
      }
    }
  }

  function buildCrop(group, tile) {
    clearCrop(group)
    const stage = cropStage(tile)
    if (!stage) return
    const conf = CROPS[tile.crop]
    if (!conf) return
    const s = 0.42 + stage.ratio * 0.85
    group.scale.setScalar(s)

    // Apply season-based colors if farm has season info
    const season = farm.season || 'spring'
    const seasonConf = SEASON_CONFIG[season]
    const leafMat = new THREE.MeshLambertMaterial({ color: seasonConf ? seasonConf.leaf : conf.leaf })
    const fruitMat = new THREE.MeshLambertMaterial({ color: seasonConf ? seasonConf.fruit : conf.fruit })

    if (conf.shape === 'leaf') {
      for (let a = 0; a < 4; a++) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.55, 5), leafMat)
        leaf.position.set(Math.cos((a / 4) * Math.PI * 2) * 0.16, 0.28, Math.sin((a / 4) * Math.PI * 2) * 0.16)
        leaf.rotation.z = Math.cos((a / 4) * Math.PI * 2) * 0.3
        group.add(leaf)
      }
      if (stage.ready) {
        const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), fruitMat)
        fruit.position.y = 0.14
        group.add(fruit)
      }
    } else if (conf.shape === 'root') {
      const stem = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.6, 6), leafMat)
      stem.position.y = 0.4
      group.add(stem)
      if (stage.ready) {
        const root = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.45, 6), fruitMat)
        root.position.y = 0.1
        root.rotation.x = Math.PI
        group.add(root)
      }
    } else {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.35, 5), leafMat)
      stem.position.y = 0.2
      group.add(stem)
      const gourd = new THREE.Mesh(new THREE.SphereGeometry(0.3 * (0.5 + stage.ratio * 0.5), 12, 9), fruitMat)
      gourd.position.y = 0.3
      gourd.scale.y = 0.75
      group.add(gourd)
      const top = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 5), leafMat)
      top.position.y = 0.5
      group.add(top)
    }
  }

  let farm = freshFarm()

  function setFarm(next) {
    if (!next) return
    farm = next
    // Apply season-based ground color
    const season = farm.season || 'spring'
    const seasonConf = SEASON_CONFIG[season]
    for (let i = 0; i < plots.length; i++) {
      const tile = farm.tiles[i]
      const p = plots[i]
      if (!tile) continue
      // Use season-based colors
      if (tile.type === 'grass') {
        p.mat.color.setHex(seasonConf ? 
          { spring: 0x4ade80, summer: 0x6b3a5a, autumn: 0x2f6b3a, winter: 0x14382a }[season] : 0x3f7a3a)
      } else if (tile.type === 'planted') {
        p.mat.color.setHex(0x5a3a24)
      } else {
        p.mat.color.setHex(0x4a3020)
      }
      p.water.visible = !!tile.watered
      p.base.position.y = tile.type === 'planted' ? 0.12 : 0.09
      buildCrop(p.crop, tile)
      const stage = cropStage(tile)
      p.ring.visible = !!(stage && stage.ready)
    }
  }

  // ── المزارع ──────────────────────────────────────────────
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
  farmer.add(torso, head, hatBrim, hatTop, legL, legR, armL, armR)
  scene.add(farmer)

  let yaw = 0
  let pitch = 0.5
  let dist = 7.4
  let selected = -1
  let onSelect = null
  let walkPhase = 0

  function resize({ aspect }) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }

  function update(dt, t) {
    if (input.pointer.down) {
      yaw -= input.pointer.dx * 4.2
      pitch = clamp(pitch - input.pointer.dy * 2.2, 0.12, 1.1)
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
    player.x = clamp(player.x + mx * speed * dt, -FIELD_HALF + 0.6, FIELD_HALF - 0.6)
    player.z = clamp(player.z + mz * speed * dt, -FIELD_HALF + 0.6, FIELD_HALF - 0.6)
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
    if (selected >= 0) {
      selector.visible = true
      selector.position.set(plots[selected].x, 0.27, plots[selected].z)
    } else {
      selector.visible = false
    }

    // نبض المربعات الناضجة
    const pulse = 0.85 + Math.sin(t * 3) * 0.15
    for (let i = 0; i < plots.length; i++) {
      const p = plots[i]
      if (p.ring.visible) {
        p.ring.scale.setScalar(pulse)
        p.ring.material.opacity = 0.55 + pulse * 0.45
      }
      const tile = farm.tiles[i]
      if (p.crop.children.length && tile && tile.watered) {
        p.crop.position.y = 0.18 + Math.sin(t * 2 + p.x) * 0.015
      }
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

  setFarm(farm)
  camera.position.set(0, 5, 13)

  return {
    scene,
    camera,
    update,
    resize,
    input,
    setFarm,
    start() {},
    onSelect(fn) {
      onSelect = fn
    },
    getSelected() {
      return selected
    },
    selectStep(dir) {
      // بديل لوحة المفاتيح: التنقل بين المربعات
      let idx = selected
      if (idx < 0) idx = 0
      else idx = (idx + dir + FARM_SIZE) % FARM_SIZE
      selected = idx
      const p = plots[idx]
      player.x = clamp(p.x, -FIELD_HALF + 0.6, FIELD_HALF - 0.6)
      player.z = clamp(p.z, -FIELD_HALF + 0.6, FIELD_HALF - 0.6)
      if (onSelect) onSelect(idx)
      try { sfx.beep({ freq: 420, dur: 0.05, gain: 0.04 }) } catch { /* no audio */ }
    },
    state() {
      return { running: true, score: farm.totalHarvested || 0, selected }
    },
  }
}
