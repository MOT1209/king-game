/**
 * عالم المكعبات 3D — Three.js voxel sandbox.
 *
 * يجمع كل المكعبات في هندسة واحدة (رؤوس ملوّنة) ليبقى الأداء عالياً،
 * ويستخدم مصفوفة مكعبات (Map) للتصادم والبناء والكسر.
 * يُستدعى من <GameCanvas3D setup={createMine3D} />.
 */
import { clamp, rng, sfx } from '../lib/game3d'

export const BLOCK_TYPES = {
  1: { key: 'grass', top: 0x63ad4f, side: 0x46843c, bottom: 0x7a5236 },
  2: { key: 'dirt', top: 0x8a5c3b, side: 0x7a5236, bottom: 0x654427 },
  3: { key: 'stone', top: 0x82828f, side: 0x6f6f7c, bottom: 0x5d5d68 },
  4: { key: 'wood', top: 0xb0824a, side: 0x8a5a2b, bottom: 0x8a5a2b },
  5: { key: 'leaves', top: 0x3d8a45, side: 0x2f6b35, bottom: 0x275a2c },
  6: { key: 'sand', top: 0xe4cd8c, side: 0xc9ad6b, bottom: 0xb59a5d },
  7: { key: 'planks', top: 0xc99353, side: 0xb07a41, bottom: 0x9a6a38 },
}

export const PALETTE_TYPES = [1, 2, 3, 4, 5, 6, 7]

// Chunk system for performance optimization
const CHUNK_SIZE = 16
const WX0 = -16
const WX1 = 16
const WZ0 = -16
const WZ1 = 16
const CHUNK_WX0 = Math.floor(WX0 / CHUNK_SIZE) * CHUNK_SIZE
const CHUNK_WX1 = Math.ceil(WX1 / CHUNK_SIZE) * CHUNK_SIZE
const CHUNK_WZ0 = Math.floor(WZ0 / CHUNK_SIZE) * CHUNK_SIZE
const CHUNK_WZ1 = Math.ceil(WZ1 / CHUNK_SIZE) * CHUNK_SIZE

const PW = 0.3 // نصف عرض اللاعب
const PH = 1.72 // طول اللاعب

const KEY = (x, y, z) => x + ',' + y + ',' + z
const CHUNK_KEY = (x, z) => `${Math.floor(x / CHUNK_SIZE)},${Math.floor(z / CHUNK_SIZE)}`

function heightAt(x, z) {
  const a =
    Math.sin(x * 0.27) * 1.15 +
    Math.cos(z * 0.23) * 1.05 +
    Math.sin((x + z) * 0.14) * 1.35
  return clamp(Math.round(3 + a), 1, 6)
}

export function createMine3D({ THREE, canvas, input, size, isTouch }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x9ed8ff)
  scene.fog = new THREE.Fog(0x9ed8ff, 36, 84)

  const camera = new THREE.PerspectiveCamera(60, size.aspect, 0.1, 400)

  const hemi = new THREE.HemisphereLight(0xffffff, 0x5c6a4a, 0.95)
  const sun = new THREE.DirectionalLight(0xfff3d6, 1.1)
  sun.position.set(18, 30, 12)
  scene.add(hemi, sun)

  // ── العالم ────────────────────────────────────────────────
  let world = new Map()
  let mesh = null
  let dirty = true
  let yaw = Math.PI * 0.15
  let pitch = 0.36
  let dist = 5.6
  let target = null
  let selectedType = 1
  let broken = 0
  const inventory = { 1: 12, 2: 12, 3: 8, 4: 6, 5: 4, 6: 4, 7: 3 }

  const player = { x: 0.5, y: 4, z: 0.5, vy: 0, grounded: false }

  function generate() {
    const next = new Map()
    for (let x = WX0; x < WX1; x++) {
      for (let z = WZ0; z < WZ1; z++) {
        const h = heightAt(x, z)
        for (let y = -2; y <= h; y++) {
          const t = y === h ? (h <= 2 ? 6 : 1) : y >= h - 2 ? 2 : 3
          next.set(KEY(x, y, z), t)
        }
      }
    }
    const r = rng(2024)
    for (let i = 0; i < 18; i++) {
      const x = Math.floor(r() * 30) - 15
      const z = Math.floor(r() * 30) - 15
      const h = heightAt(x, z)
      if (h <= 2 || next.has(KEY(x, h + 1, z))) continue
      const trunk = 3 + Math.floor(r() * 2)
      let free = true
      for (let dy = 1; dy <= trunk + 2; dy++) if (next.has(KEY(x, h + dy, z))) free = false
      if (!free) continue
      for (let dy = 1; dy <= trunk; dy++) next.set(KEY(x, h + dy, z), 4)
      const top = h + trunk
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          for (let dy = 0; dy <= 1; dy++) {
            if (dx === 0 && dz === 0 && dy === 0) continue
            const k = KEY(x + dx, top + dy, z + dz)
            if (!next.has(k)) next.set(k, 5)
          }
        }
      }
      next.set(KEY(x, top + 2, z), 5)
    }
    world = next
    dirty = true
    player.x = 0.5
    player.z = 0.5
    player.y = heightAt(0, 0) + 1.02
    player.vy = 0
  }

  // ── بناء الهندسة (أوجه مكعبات ظاهرة فقط) ─────────────────
  const FACES = [
    { n: [0, 1, 0], v: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]], shade: 1.0, kind: 'top' },
    { n: [0, -1, 0], v: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], shade: 0.55, kind: 'bottom' },
    { n: [1, 0, 0], v: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], shade: 0.86, kind: 'side' },
    { n: [-1, 0, 0], v: [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]], shade: 0.78, kind: 'side' },
    { n: [0, 0, 1], v: [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]], shade: 0.72, kind: 'side' },
    { n: [0, 0, -1], v: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]], shade: 0.66, kind: 'side' },
  ]

  // Chunk-based render optimization
  function rebuildMesh() {
    const pos = []
    const nor = []
    const col = []
    const idx = []
    let v = 0
    const color = new THREE.Color()

    // Only render blocks within a certain distance from player for performance
    const renderDist = 24
    const pX = player.x || 0
    const pZ = player.z || 0

    for (const [k, type] of world) {
      const [x, y, z] = k.split(',').map(Number)
      
      // Distance culling for performance
      if (Math.hypot(x - pX, z - pZ) > renderDist) continue
      
      const def = BLOCK_TYPES[type]
      if (!def) continue
      for (const f of FACES) {
        if (world.has(KEY(x + f.n[0], y + f.n[1], z + f.n[2]))) continue
        const base = f.kind === 'top' ? def.top : f.kind === 'bottom' ? def.bottom : def.side
        color.setHex(base)
        const r = color.r * f.shade
        const g = color.g * f.shade
        const b = color.b * f.shade
        for (const c of f.v) {
          pos.push(x + c[0], y + c[1], z + c[2])
          nor.push(f.n[0], f.n[1], f.n[2])
          col.push(r, g, b)
        }
        idx.push(v, v + 1, v + 2, v, v + 2, v + 3)
        v += 4
      }
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
    geo.setIndex(idx)
    geo.computeBoundingSphere()

    if (mesh) {
      scene.remove(mesh)
      mesh.geometry.dispose()
    }
    mesh = new THREE.Mesh(
      geo,
      new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    )
    mesh.frustumCulled = false
    scene.add(mesh)
    dirty = false
  }

  // ── شخصية اللاعب ─────────────────────────────────────────
  const playerGroup = new THREE.Group()
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xe6b088 })
  const shirtMat = new THREE.MeshLambertMaterial({ color: 0x2fb6cf })
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x0e3a48 })
  const goldMat = new THREE.MeshLambertMaterial({ color: 0xe8b54b })

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.66, 0.32), shirtMat)
  torso.position.y = 1.02
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), skinMat)
  head.position.y = 1.6
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.12, 6), goldMat)
  crown.position.y = 1.87
  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.68, 0.22), pantsMat)
  legL.position.set(-0.14, 0.36, 0)
  const legR = legL.clone()
  legR.position.x = 0.14
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.6, 0.16), shirtMat)
  armL.position.set(-0.35, 1.05, 0)
  const armR = armL.clone()
  armR.position.x = 0.35
  playerGroup.add(torso, head, crown, legL, legR, armL, armR)
  scene.add(playerGroup)

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 16),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22 }),
  )
  shadow.rotation.x = -Math.PI / 2
  scene.add(shadow)

  // ── مؤشر المكعب المستهدف ─────────────────────────────────
  const highlight = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02)),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 }),
  )
  highlight.visible = false
  scene.add(highlight)

  const raycaster = new THREE.Raycaster()
  const center = new THREE.Vector2(0, 0)

  // ── التصادم ──────────────────────────────────────────────
  function blocked(px, py, pz) {
    const x0 = Math.floor(px - PW)
    const x1 = Math.floor(px + PW)
    const y0 = Math.floor(py + 0.02)
    const y1 = Math.floor(py + PH - 0.02)
    const z0 = Math.floor(pz - PW)
    const z1 = Math.floor(pz + PW)
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        for (let z = z0; z <= z1; z++) {
          if (world.has(KEY(x, y, z))) return true
        }
      }
    }
    return false
  }

  function groundYAt(px, pz) {
    for (let y = 12; y >= -3; y--) {
      if (world.has(KEY(Math.floor(px), y, Math.floor(pz)))) return y + 1
    }
    return 0
  }

  function moveAxis(dx, dy, dz) {
    const nx = player.x + dx
    const ny = player.y + dy
    const nz = player.z + dz
    if (!blocked(nx, ny, nz)) {
      player.x = nx
      player.y = ny
      player.z = nz
      return true
    }
    return false
  }

  // ── الكسر والبناء ────────────────────────────────────────
  function computeTarget() {
    target = null
    highlight.visible = false
    if (!mesh) return
    raycaster.setFromCamera(center, camera)
    const hits = raycaster.intersectObject(mesh, false)
    if (!hits.length) return
    const hit = hits[0]
    const headY = player.y + 1.5
    const dToPlayer = Math.hypot(hit.point.x - player.x, hit.point.y - headY, hit.point.z - player.z)
    if (dToPlayer > 6.5) return
    const n = hit.face ? hit.face.normal.clone() : new THREE.Vector3(0, 1, 0)
    let inside = hit.point.clone().addScaledVector(n, -0.5)
    let vx = Math.floor(inside.x)
    let vy = Math.floor(inside.y)
    let vz = Math.floor(inside.z)
    if (!world.has(KEY(vx, vy, vz))) {
      // اتجاه الوجه معاكس (ترتيب الرؤوس) — اقلبه
      n.negate()
      inside = hit.point.clone().addScaledVector(n, -0.5)
      vx = Math.floor(inside.x)
      vy = Math.floor(inside.y)
      vz = Math.floor(inside.z)
    }
    if (!world.has(KEY(vx, vy, vz))) return
    target = {
      x: vx,
      y: vy,
      z: vz,
      type: world.get(KEY(vx, vy, vz)),
      place: { x: vx + Math.round(n.x), y: vy + Math.round(n.y), z: vz + Math.round(n.z) },
    }
    highlight.position.set(vx + 0.5, vy + 0.5, vz + 0.5)
    highlight.visible = true
  }

  function breakBlock() {
    if (!target) return { ok: false, code: 'aim' }
    const key = KEY(target.x, target.y, target.z)
    const type = world.get(key)
    if (!type) return { ok: false, code: 'empty' }
    world.delete(key)
    broken += 1
    inventory[type] = (inventory[type] || 0) + 1
    dirty = true
    try { sfx.beep({ freq: 220, dur: 0.07, type: 'square', gain: 0.05 }) } catch { /* no audio */ }
    return { ok: true, code: 'mined', block: type }
  }

  function placeBlock() {
    if (!target) return { ok: false, code: 'aim' }
    const { x, y, z } = target.place
    const key = KEY(x, y, z)
    if (world.has(key)) return { ok: false, code: 'occupied' }
    if ((inventory[selectedType] || 0) <= 0) return { ok: false, code: 'noBlocks', block: selectedType }
    const overlap =
      x + 1 > player.x - PW &&
      x < player.x + PW &&
      y + 1 > player.y + 0.02 &&
      y < player.y + PH &&
      z + 1 > player.z - PW &&
      z < player.z + PW
    if (overlap) return { ok: false, code: 'overlap' }
    world.set(key, selectedType)
    inventory[selectedType] -= 1
    dirty = true
    try { sfx.beep({ freq: 520, dur: 0.07, type: 'triangle', gain: 0.05 }) } catch { /* no audio */ }
    return { ok: true, code: 'placed', block: selectedType }
  }

  function newWorld() {
    generate()
  }

  // ── الحلقة ───────────────────────────────────────────────
  let walkPhase = 0
  let frameNo = 0

  function update(dt) {
    const k = input

    // دوران الكاميرا بالسحب
    if (k.pointer.down) {
      yaw -= k.pointer.dx * 4.2
      pitch = clamp(pitch - k.pointer.dy * 2.4, 0.06, 1.15)
    }

    const forwardX = -Math.sin(yaw)
    const forwardZ = -Math.cos(yaw)
    const rightX = Math.cos(yaw)
    const rightZ = -Math.sin(yaw)

    let mx = rightX * k.axis.x + forwardX * k.axis.y
    let mz = rightZ * k.axis.x + forwardZ * k.axis.y
    const len = Math.hypot(mx, mz)
    if (len > 1) {
      mx /= len
      mz /= len
    }

    const speed = k.held('dash') ? 7 : 4.6
    const stepX = mx * speed * dt
    const stepZ = mz * speed * dt

    if (stepX || stepZ) {
      if (!moveAxis(stepX, 0, 0) && player.grounded) {
        if (!blocked(player.x + stepX, player.y + 1.03, player.z)) {
          player.y += 1.03
          player.x += stepX
        }
      }
      if (!moveAxis(0, 0, stepZ) && player.grounded) {
        if (!blocked(player.x, player.y + 1.03, player.z + stepZ)) {
          player.y += 1.03
          player.z += stepZ
        }
      }
      walkPhase += dt * 9
    } else {
      walkPhase += dt * 1.6
    }

    // الجذب للأسفل والقفز
    if (player.grounded && (k.pressed('jump') || k.held('jump'))) {
      player.vy = 7.1
      player.grounded = false
      try { sfx.beep({ freq: 380, dur: 0.09, type: 'triangle', gain: 0.05, slide: 180 }) } catch { /* no audio */ }
    }
    player.vy -= 21 * dt
    if (player.vy < -32) player.vy = -32
    const dy = player.vy * dt
    if (!moveAxis(0, dy, 0)) {
      if (dy < 0) player.grounded = true
      player.vy = 0
    } else {
      player.grounded = false
    }

    if (player.y < -20) {
      player.y = groundYAt(player.x, player.z) + 1.05
      player.vy = 0
    }

    // الموضع المرئي للاعب
    playerGroup.position.set(player.x, player.y, player.z)
    playerGroup.rotation.y = yaw + Math.PI
    const swing = Math.sin(walkPhase) * (len > 0.1 ? 0.5 : 0.06)
    legL.rotation.x = swing
    legR.rotation.x = -swing
    armL.rotation.x = -swing * 0.8
    armR.rotation.x = swing * 0.8
    torso.position.y = 1.02 + Math.abs(Math.sin(walkPhase)) * 0.02

    const gy = groundYAt(player.x, player.z)
    shadow.position.set(player.x, gy + 0.03, player.z)

    // الكاميرا
    const headPos = new THREE.Vector3(player.x, player.y + 1.38, player.z)
    const dirV = new THREE.Vector3(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    )
    // إن دخلت الكاميرا في تلة، قرّبها من اللاعب حتى تخرج
    let follow = dist
    const cp = new THREE.Vector3()
    for (let i = 0; i < 10; i++) {
      cp.copy(headPos).addScaledVector(dirV, follow)
      const cellKey = KEY(Math.floor(cp.x), Math.floor(cp.y), Math.floor(cp.z))
      if (!world.has(cellKey)) break
      follow *= 0.82
      if (follow < 1.5) break
    }
    if (cp.y < gy + 0.6) cp.y = gy + 0.6
    camera.position.lerp(cp, Math.min(1, dt * 14))
    camera.lookAt(headPos)

    if (dirty) rebuildMesh()
    // تتبع المكعب المستهدف كل 3 إطارات فقط (الاستعلام عن 16 ألف مثلث ليس مجانياً)
    frameNo += 1
    if (frameNo % 3 === 0) computeTarget()
  }

  function resize({ aspect }) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }

  generate()
  rebuildMesh()
  camera.position.set(player.x, player.y + 3, player.z + 6)

  return {
    scene,
    camera,
    update,
    resize,
    start() {},
    input,
    state() {
      return {
        running: true,
        score: broken,
        pos: { x: player.x, y: player.y, z: player.z },
        haveTarget: !!target,
        targetType: target ? target.type || 0 : 0,
        inventory: { ...inventory },
        selected: selectedType,
      }
    },
    breakBlock,
    placeBlock,
    newWorld,
    setSelected(type) {
      if (BLOCK_TYPES[type]) selectedType = type
    },
    zoom(delta) {
      dist = clamp(dist + delta, 3, 9)
    },
  }
}
