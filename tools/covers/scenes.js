import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { createBikeModel } from '/src/game/bikeModel.js'

const W = 1024
const H = 576
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
renderer.setPixelRatio(2)
renderer.setSize(W, H)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 0.92
document.body.append(renderer.domElement)
const env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture

// ── helpers ──────────────────────────────────────────────
const GOLD = new THREE.MeshStandardMaterial({ color: 0xf5b32b, roughness: 0.28, metalness: 0.75 })
const m = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.05, ...o })
const glow = (color) => new THREE.MeshBasicMaterial({ color, toneMapped: false })
let root
const add = (geo, mat, x = 0, y = 0, z = 0, parent = root) => {
  const o = new THREE.Mesh(geo, mat)
  o.position.set(x, y, z)
  o.castShadow = !mat.isMeshBasicMaterial
  o.receiveShadow = !mat.isMeshBasicMaterial
  parent.add(o)
  return o
}
const box = (w, h, d, mat, x, y, z, p, r = 0.05) => add(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat, x, y, z, p)
const cyl = (a, b, h, mat, x, y, z, p, s = 48) => add(new THREE.CylinderGeometry(a, b, h, s), mat, x, y, z, p)
const ball = (r, mat, x, y, z, p) => add(new THREE.SphereGeometry(r, 40, 28), mat, x, y, z, p)
const ring = (r, t, mat, x, y, z, p) => add(new THREE.TorusGeometry(r, t, 20, 96), mat, x, y, z, p)
const group = (x = 0, y = 0, z = 0, ry = 0, s = 1) => {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.rotation.y = ry
  g.scale.setScalar(s)
  root.add(g)
  return g
}
const loader = new GLTFLoader()
/** A site model, scaled to `height` and standing on y. */
async function model(path, height, x, y, z, ry = 0, prep) {
  const { scene, animations } = await loader.loadAsync(`/public/models/${path}.glb`)
  if (prep) prep(scene, animations)
  scene.updateMatrixWorld(true)
  const b = new THREE.Box3().setFromObject(scene, true)
  const k = height / (b.max.y - b.min.y)
  const g = group(x, y, z, ry, k)
  scene.position.set(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2)
  scene.traverse((o) => {
    if (!o.isMesh) return
    o.castShadow = o.receiveShadow = true
    // The models' colours were saved without the sRGB step, so they look washed out here.
    for (const mat of [o.material].flat()) if (!mat.userData.fixed) { mat.userData.fixed = true; mat.color.convertSRGBToLinear() }
  })
  g.add(scene)
  return g
}
const pose = (name, t) => (scene, clips) => {
  const c = clips.find((a) => a.name.toLowerCase().includes(name)) || clips[0]
  if (!c) return
  const mix = new THREE.AnimationMixer(scene)
  mix.clipAction(c).play()
  mix.setTime(t)
}
function crown(x, y, z, s = 1, p) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(s)
  ;(p || root).add(g)
  cyl(0.5, 0.46, 0.2, GOLD, 0, 0.1, 0, g)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Math.PI / 2
    const c = add(new THREE.ConeGeometry(0.2, 0.55, 4), GOLD, Math.cos(a) * 0.38, 0.42, Math.sin(a) * 0.38, g)
    c.rotation.y = -a
    ball(0.075, m([0xe0413a, 0x37a6ff, 0x2fbf71][i % 3], { roughness: 0.2 }), Math.cos(a) * 0.38, 0.73, Math.sin(a) * 0.38, g)
  }
  return g
}
function tree(x, z, h = 1, y = 0) {
  cyl(0.07 * h, 0.1 * h, 0.5 * h, m(0x7a4a2a), x, y + 0.25 * h, z)
  for (let i = 0; i < 3; i++) add(new THREE.ConeGeometry((0.48 - i * 0.11) * h, 0.6 * h, 7), m(0x2f8f55, { flatShading: true }), x, y + (0.7 + i * 0.34) * h, z)
}
const extrude = (shape, depth) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 })

// ── one scene per game: background top / bottom, stage colour, objects ──
const GAMES = {
  moto: { bg: ['#0f6b86', '#0a2f45'], top: 0x123c4e, build() {
    const g = group(0, 0, 0, 0.45)
    box(6.6, 0.12, 1.7, m(0x18222b), 0, 0.06, 0, g)
    for (const z of [-0.8, 0.8]) box(6.6, 0.1, 0.09, glow(0x3fe4ff), 0, 0.16, z, g)
    for (let i = -3; i <= 3; i++) box(0.4, 0.02, 0.07, glow(0xf5b32b), i * 0.95, 0.13, 0, g, 0.01)
    const b = createBikeModel(THREE)
    b.group.position.set(-0.2, 0.42, 0)
    b.group.rotation.z = 0.3
    b.group.scale.setScalar(1.45)
    b.group.traverse((o) => { if (o.isMesh) o.castShadow = true })
    g.add(b.group)
    for (let i = 0; i < 3; i++) { const c = cyl(0.2, 0.2, 0.06, GOLD, 1.9 + i * 0.5, 1.5 + i * 0.25, 0, g); c.rotation.z = Math.PI / 2; c.rotation.y = 0.5 }
  } },
  minecraft: { bg: ['#7cc7ea', '#2b7fa8'], top: 0x4d9b57, build() {
    const n = 0.62
    const cube = (x, y, z, c) => box(n, n, n, m(c), x * n, n / 2 + y * n, z * n, root, 0.045)
    for (let x = -3; x <= 3; x++) for (let z = -2; z <= 1; z++) {
      const h = z === -2 ? (Math.abs(x) > 1 ? 2 : 1) : z === -1 && x > 1 ? 1 : 0
      for (let y = 0; y <= h; y++) if (Math.hypot(x, z) < 3.6) cube(x, y - 0.35, z, y === h ? (h === 0 && x < -1 ? 0xe3cf94 : 0x5cb85a) : 0x8a5f3c)
    }
    for (let y = 0; y < 3; y++) cube(-2, y + 0.65, -1, 0x7a4d2b)
    for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) for (let y = 0; y < 2; y++) if (y === 0 || !(x && z)) cube(-2 + x, y + 3.3, -1 + z, 0x2f8a4e)
    ;[[1, 0], [1.05, 1]].forEach(([x, y], i) => cube(x, y + 0.65, 0.6, [0xe08a3c, 0x3fa9d8][i]))
    cube(2, 0.65, 0.9, 0xc8463d)
  } },
  kingcraft: { bg: ['#f0a35e', '#7a3f63'], top: 0x3c7a4c, fit: 0.88, build() {
    const n = 0.42
    const stone = m(0x8f98a3), dark = m(0x6d7681)
    const cube = (x, y, z, c = (x + y + z) % 2 ? stone : dark) => box(n, n, n, c, x * n, n / 2 + y * n, z * n, root, 0.03)
    const tower = (x, z, h) => { for (let y = 0; y < h; y++) for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) cube(x + a, y, z + b)
      add(new THREE.ConeGeometry(0.72, 0.8, 4), m(0x1f7f8c, { flatShading: true }), (x + 0.5) * n, h * n + 0.4, (z + 0.5) * n).rotation.y = Math.PI / 4
      ball(0.08, GOLD, (x + 0.5) * n, h * n + 0.84, (z + 0.5) * n) }
    tower(-4, 0, 5); tower(3, 0, 5); tower(-0.5, -3, 7)
    for (let x = -2; x <= 2; x++) for (let y = 0; y < 3; y++) if (!(Math.abs(x) < 1 && y < 2)) cube(x, y, 0)
    for (const x of [-2, 0, 2]) cube(x, 3, 0)
    box(n * 1.0, n * 1.9, 0.12, m(0x7a4a2a), 0, n * 0.95, 0.02)
    crown(-0.5 * n + 0.2, 1.75, 0.02, 0.5)
    for (const [x, z] of [[-2.2, 1], [2.3, 0.9]]) { box(0.3, 0.6, 0.3, m(0x7a4d2b), x, 0.3, z); box(0.95, 0.6, 0.95, m(0x3f9d57), x, 0.85, z); box(0.55, 0.35, 0.55, m(0x4bb066), x, 1.3, z) }
  } },
  farm: { bg: ['#9ad8a0', '#2f7d5b'], top: 0x5aa552, async build() {
    await model('farm/farmer', 2.3, 0.1, 0, 0.35, 0.15, pose('idle', 0.4))
    await model('farm/barn', 2.5, -2.05, 0, -1.0, 0.5)
    await model('farm/cow', 1.25, 2.0, 0, -0.55, -0.7, pose('idle', 0.3))
    await model('farm/chicken', 0.6, -1.15, 0, 1.25, 0.6)
    await model('farm/pumpkin_2', 0.6, 0.95, 0, 1.25, 0.3)
    await model('farm/basket', 0.55, 1.75, 0, 1.15, 0.2)
    await model('farm/sunflower', 1.5, 2.65, 0, 0.45, -0.2)
    await model('farm/hay_bale', 0.6, -2.15, 0, 0.85, 0.4)
  } },
  arena: { bg: ['#a63d4a', '#3b1730'], top: 0xc9a46a, build() {
    const shield = group(0, 1.45, 0.15, 0.12, 1.25)
    const s = new THREE.Shape(); s.moveTo(0, -1.05); s.quadraticCurveTo(-0.95, -0.45, -0.85, 0.75); s.quadraticCurveTo(-0.4, 0.72, 0, 0.95); s.quadraticCurveTo(0.4, 0.72, 0.85, 0.75); s.quadraticCurveTo(0.95, -0.45, 0, -1.05)
    add(extrude(s, 0.16), GOLD, 0, 0, 0, shield)
    const inn = add(extrude(s, 0.1), m(0x15616f, { metalness: 0.3, roughness: 0.4 }), 0, 0, 0.12, shield); inn.scale.set(0.84, 0.84, 1)
    crown(0, -0.32, 0.3, 0.72, shield).rotation.x = 0.1
    for (const d of [-1, 1]) { const g = new THREE.Group(); g.position.set(0, 1.4, -0.15); g.rotation.z = d * 0.85; root.add(g)
      box(0.24, 2.6, 0.08, m(0xdfe8ee, { metalness: 0.8, roughness: 0.22 }), 0, 0.75, 0, g, 0.03); const tip = add(new THREE.ConeGeometry(0.17, 0.4, 4, 1, false, Math.PI / 4), m(0xdfe8ee, { metalness: 0.8, roughness: 0.22 }), 0, 2.24, 0, g); tip.scale.set(1, 1, 0.33)
      box(0.8, 0.13, 0.2, GOLD, 0, -0.55, 0, g); cyl(0.07, 0.07, 0.5, m(0x6b2b22), 0, -0.85, 0, g); ball(0.13, GOLD, 0, -1.15, 0, g) }
    for (const x of [-2.5, 2.5]) { cyl(0.2, 0.26, 1.5, m(0xe6d3a6), x, 0.75, -0.6); cyl(0.32, 0.2, 0.22, GOLD, x, 1.6, -0.6); add(new THREE.ConeGeometry(0.2, 0.6, 12), glow(0xffa43a), x, 1.98, -0.6); add(new THREE.ConeGeometry(0.1, 0.36, 12), glow(0xffe58a), x, 1.9, -0.45) }
  } },
  star: { bg: ['#2a3f8f', '#0c1238'], top: 0x1b2560, stars: true, build() {
    const g = group(0, 1.55, 0.2, -0.5, 1.25); g.rotation.z = 0.22; g.rotation.x = 0.12
    const hull = m(0xeef3f7, { metalness: 0.3, roughness: 0.3 })
    const body = add(new THREE.CapsuleGeometry(0.36, 1.2, 12, 32), hull, 0, 0, 0, g); body.rotation.z = Math.PI / 2; body.scale.set(1, 1, 0.9)
    const nose = add(new THREE.ConeGeometry(0.33, 0.75, 32), GOLD, 1.25, 0, 0, g); nose.rotation.z = -Math.PI / 2
    ball(0.3, m(0x4fd6ff, { roughness: 0.08, metalness: 0.3 }), 0.4, 0.25, 0, g).scale.set(1.5, 0.8, 0.8)
    const w = new THREE.Shape(); w.moveTo(0.5, 0); w.lineTo(-0.55, 1.35); w.lineTo(-0.85, 1.35); w.lineTo(-0.7, 0)
    for (const d of [1, -1]) { const a = add(extrude(w, 0.06), m(0x1f8fa6, { metalness: 0.3 }), 0, -0.05, 0, g); a.rotation.x = d * Math.PI / 2; box(1.1, 0.12, 0.12, GOLD, -0.45, -0.03, d * 1.35, g)
      const e = cyl(0.17, 0.2, 0.4, m(0x39434d, { metalness: 0.6 }), -1.0, 0, d * 0.28, g); e.rotation.z = Math.PI / 2
      const f = add(new THREE.ConeGeometry(0.15, 0.95, 20), glow(0x5fe9ff), -1.65, 0, d * 0.28, g); f.rotation.z = Math.PI / 2 }
    const p = ball(0.6, m(0xe07a5f), -2.35, 2.3, -1.6); const r = ring(0.95, 0.07, GOLD, 0, 0, 0, p); r.rotation.x = 1.25; r.rotation.y = 0.3
    add(new THREE.IcosahedronGeometry(0.36, 0), m(0x8b5fd6, { flatShading: true }), 2.45, 2.35, -0.6); add(new THREE.IcosahedronGeometry(0.24, 0), m(0x8b5fd6, { flatShading: true }), 2.1, 0.75, 0.6)
  } },
  restaurant: { bg: ['#f2b56b', '#a8513a'], top: 0xb5483a, async build() {
    await model('restaurant/chef', 2.75, -0.7, 0, 0.1, 0.25, pose('idle', 0.4))
    cyl(0.95, 0.95, 0.1, m(0xf7ead2), 1.15, 1.0, 0.45); cyl(0.09, 0.13, 1.0, m(0x7a4a2a), 1.15, 0.5, 0.45); cyl(0.45, 0.5, 0.08, m(0x7a4a2a), 1.15, 0.05, 0.45)
    cyl(0.62, 0.5, 0.06, GOLD, 1.15, 1.09, 0.45)
    const dome = add(new THREE.SphereGeometry(0.52, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), m(0xe9eef2, { metalness: 0.9, roughness: 0.15 }), 1.15, 1.42, 0.45); dome.rotation.z = -0.22
    ball(0.07, GOLD, 1.28, 1.96, 0.45)
    for (const [x, z, c] of [[0.95, 0.68, 0xe0413a], [1.22, 0.72, 0x58b04f], [1.42, 0.62, 0xf08c2e]]) ball(0.16, m(c), x, 1.22, z)
    await model('restaurant/plant_pot', 1.2, 2.55, 0, -0.75, 0)
    const st = box(1.25, 0.95, 0.85, m(0x3d4a55), -2.35, 0.48, -0.25); st.rotation.y = 0.35; box(1.32, 0.08, 0.92, GOLD, -2.35, 0.97, -0.25).rotation.y = 0.35
    const pot = cyl(0.38, 0.34, 0.4, m(0xcfd8dc, { metalness: 0.8, roughness: 0.25 }), -2.35, 1.17, -0.25); pot.castShadow = true
    for (let i = 0; i < 3; i++) add(new THREE.SphereGeometry(0.14 + i * 0.05, 20, 16), m(0xffffff, { transparent: true, opacity: 0.6 }), -2.3 + i * 0.12, 1.6 + i * 0.3, -0.25)
  } },
  snake: { bg: ['#1d8f6a', '#0b3b3a'], top: 0x0f4a44, fit: 1.12, build() {
    const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60; pts.push(new THREE.Vector3(-2.5 + t * 4.4, 0.36 + (t > 0.82 ? (t - 0.82) * 4.6 : 0), Math.sin(t * Math.PI * 2.6) * 0.95)) }
    const c = new THREE.CatmullRomCurve3(pts), skin = m(0x45dd7c, { roughness: 0.35 }), alt = m(0xf5b32b, { roughness: 0.4 })
    for (let i = 0; i <= 74; i++) { const t = i / 74, p = c.getPoint(t); ball(0.16 + 0.2 * Math.min(1, t * 2.6), i % 7 > 4 ? alt : skin, p.x, p.y, p.z) }
    const e = c.getPoint(1), h = group(e.x + 0.12, e.y + 0.16, e.z + 0.1, -0.75, 1.15)
    ball(0.48, skin, 0, 0, 0, h).scale.set(1, 0.85, 1.12)
    for (const d of [-1, 1]) { ball(0.16, m(0xffffff, { roughness: 0.2 }), d * 0.22, 0.24, 0.33, h); ball(0.085, m(0x101820, { roughness: 0.1 }), d * 0.23, 0.26, 0.46, h) }
    const tg = box(0.09, 0.03, 0.4, m(0xe0413a), 0, -0.1, 0.65, h); tg.rotation.x = 0.2
    crown(0, 0.33, -0.08, 0.55, h)
    for (const [x, y, z, k] of [[0.5, 0.18, 1.45, 0xff5d8f], [-0.8, 0.18, 1.5, 0xffd34d], [-1.6, 0.18, -1.3, 0x4fc3ff], [0.7, 0.18, -1.4, 0xff8a3d], [2.6, 0.18, -0.7, 0x4fc3ff]]) ball(0.17, m(k, { emissive: k, emissiveIntensity: 0.35 }), x, y, z)
  } },
  flag: { bg: ['#5f8fe0', '#28407f'], top: 0x2f4f96, build() {
    const globe = ball(1.0, m(0x3aa0dd, { roughness: 0.4 }), 0, 1.35, 0.1)
    for (const [a, b, r] of [[0.2, 0.5, 0.42], [0.9, -0.1, 0.36], [-0.6, 0.1, 0.4], [-0.3, -0.7, 0.3], [1.5, 0.5, 0.35], [0.45, -0.75, 0.25]]) { const v = new THREE.Vector3(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)); const l = add(new THREE.IcosahedronGeometry(r, 1), m(0x55b862, { flatShading: true }), v.x * 0.9, v.y * 0.9, v.z * 0.9, globe); l.lookAt(globe.localToWorld(v.clone().multiplyScalar(3))); l.scale.z = 0.42 }
    ring(1.18, 0.05, GOLD, 0, 1.35, 0.1).rotation.y = 0.35; cyl(0.08, 0.08, 0.3, GOLD, 0, 0.2, 0.1); cyl(0.5, 0.6, 0.12, GOLD, 0, 0.06, 0.1)
    // Plain geometric flags of real countries.
    const flag = (x, z, h, cols, dir, ry, disc, stars) => { const g = group(x, 0, z, ry); cyl(0.045, 0.045, h, GOLD, 0, h / 2, 0, g); ball(0.09, GOLD, 0, h + 0.05, 0, g)
      const cv = document.createElement('canvas'); cv.width = 300; cv.height = 200; const q = cv.getContext('2d'); cols.forEach((c, i) => { q.fillStyle = c; dir === 'v' ? q.fillRect((i * 300) / cols.length, 0, 301 / cols.length, 200) : q.fillRect(0, (i * 200) / cols.length, 300, 201 / cols.length) })
      if (disc) { q.fillStyle = disc; q.beginPath(); q.arc(150, 100, 60, 0, 7); q.fill() }
      if (stars) { q.fillStyle = stars; for (const x of [75, 150, 225]) { q.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, d = i % 2 ? 9 : 23; q.lineTo(x + Math.cos(a) * d, 100 + Math.sin(a) * d) } q.fill() } }
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const geo = new THREE.PlaneGeometry(1.2, 0.8, 30, 1), P = geo.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(P.getX(i) * 5) * 0.08); geo.computeVertexNormals()
      add(geo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 }), 0.63, h - 0.45, 0, g) }
    flag(-2.75, 0.2, 2.6, ['#111111', '#dd0000', '#ffce00'], 'h', 0.1)
    flag(-1.95, -0.9, 3.2, ['#ffffff'], 'h', 0.1, '#bc002d')
    flag(1.2, -0.9, 3.2, ['#0055a4', '#ffffff', '#ef4135'], 'v', 0.05)
    flag(1.6, 0.5, 2.4, ['#007a3d', '#ffffff', '#000000'], 'h', -0.1, null, '#ce1126')
  } },
  paper2: { bg: ['#4c78e8', '#33246f'], top: 0x222c5c, fit: 1.2, build() {
    const n = 0.5, cols = { b: 0x3b8bff, r: 0xf0564a, y: 0xf5b32b, g: 0x35c27a }
    const map = ['rrr...gg', 'rrrr..gg', 'rr...ggg', '..bbb...', '.bbbbb.y', '.bbbb.yy']
    map.forEach((row, z) => [...row].forEach((c, x) => { if (cols[c]) box(n * 0.97, 0.26, n * 0.97, m(cols[c], { roughness: 0.45 }), (x - 3.5) * n, 0.13, (z - 2.6) * n, root, 0.05) }))
    const king = (x, z, c, s, cr) => { const g = group(x, 0.26, z, 0, s); box(0.9, 0.9, 0.9, m(c, { roughness: 0.35 }), 0, 0.46, 0, g, 0.2); for (const d of [-1, 1]) { ball(0.17, m(0xffffff, { roughness: 0.2 }), d * 0.21, 0.55, 0.42, g); ball(0.085, m(0x101820), d * 0.21, 0.54, 0.57, g) } if (cr) crown(0, 0.88, 0, 0.72, g) }
    king(-0.25, 0.55, 0x2f7df5, 1.35, true); king(-1.5, -0.85, 0xe0413a, 0.85); king(1.6, -0.75, 0x27a868, 0.85)
    for (let i = 0; i < 5; i++) box(0.3, 0.1, 0.16, m(0x9cc7ff, { emissive: 0x3b8bff, emissiveIntensity: 0.5 }), 0.75 + i * 0.4, 0.07, 0.62, root, 0.04)
  } },
  blockblast: { bg: ['#9a5fe0', '#3a2470'], top: 0x2b2058, fit: 1.05, build() {
    const n = 0.56, g = group(0, 0.12, -0.1, 0.12); g.rotation.x = -0.12
    box(n * 6 + 0.3, n * 4 + 0.3, 0.2, m(0x1b1740), 0, n * 2 + 0.12, -0.32, g, 0.1)
    const C = { r: 0xf0564a, y: 0xf5b32b, b: 0x3fa9f5, g: 0x3fcf7f, p: 0xe66fd0 }
    const map = ['......', 'r....g', 'rr..gg', 'bbyypp']
    map.forEach((row, y) => [...row].forEach((c, x) => (C[c] ? box(n * 0.94, n * 0.94, n * 0.94, m(C[c], { roughness: 0.3 }), (x - 2.5) * n, (3.5 - y) * n + 0.12, 0, g, 0.1) : box(n * 0.86, n * 0.86, 0.06, m(0x2f2a66), (x - 2.5) * n, (3.5 - y) * n + 0.12, -0.2, g, 0.02))))
    const f = new THREE.Group(); f.position.set(0.05, 2.42, 0.75); f.rotation.z = -0.16; g.add(f)
    for (const [x, y] of [[-1, 0], [0, 0], [1, 0], [0, -1]]) box(n * 0.94, n * 0.94, n * 0.94, m(0xf5b32b, { roughness: 0.3 }), x * n, y * n, 0, f, 0.1)
    for (const [x, y, z, c, r] of [[-2.5, 0.28, 0.7, C.b, 0.5], [2.55, 0.28, 0.6, C.r, 0.2], [2.5, 1.9, -0.3, C.p, 0.6], [-2.55, 2.0, -0.4, C.g, 0.4]]) { const o = box(0.52, 0.52, 0.52, m(c, { roughness: 0.3 }), x, y, z, root, 0.1); o.rotation.set(y > 1 ? 0.5 : 0, r, y > 1 ? 0.4 : 0) }
  } },
  hotel: { bg: ['#d58bd0', '#59357f'], top: 0x6a4a94, fit: 0.92, build() {
    const wall = m(0xf7e6c6), win = m(0xffd56b, { emissive: 0xffb938, emissiveIntensity: 0.55 }), red = m(0xc23b4b)
    box(2.5, 2.5, 1.3, wall, 0, 1.25, -0.35); box(1.1, 1.8, 1.15, wall, -1.75, 0.9, -0.35); box(1.1, 1.8, 1.15, wall, 1.75, 0.9, -0.35)
    box(2.7, 0.16, 1.5, GOLD, 0, 2.55, -0.35); for (const x of [-1.75, 1.75]) { box(1.25, 0.14, 1.3, GOLD, x, 1.86, -0.35); for (const y of [0.6, 1.3]) for (const d of [-0.24, 0.24]) box(0.28, 0.38, 0.05, win, x + d, y, 0.25) }
    for (const x of [-0.85, 0, 0.85]) for (const y of [1.45, 2.05]) box(0.36, 0.4, 0.05, win, x, y, 0.32)
    for (let i = 0; i < 6; i++) { const a = box(0.29, 0.07, 0.62, i % 2 ? m(0xffffff) : red, -0.72 + i * 0.29, 1.04, 0.55); a.rotation.x = 0.35 }
    box(0.8, 0.85, 0.06, m(0x2a6f86, { roughness: 0.15, metalness: 0.4 }), 0, 0.43, 0.32); box(0.04, 0.85, 0.08, GOLD, 0, 0.43, 0.34)
    box(0.95, 0.04, 1.35, red, 0, 0.03, 1.05); for (const x of [-0.68, 0.68]) for (const z of [0.65, 1.5]) { cyl(0.04, 0.06, 0.5, GOLD, x, 0.25, z); ball(0.075, GOLD, x, 0.53, z) }
    crown(0, 2.62, -0.35, 0.95)
    for (const [x, c] of [[1.25, 0x2f7df5], [1.72, 0x35c27a]]) { box(0.34, 0.46, 0.2, m(c), x, 0.25, 0.95); box(0.12, 0.09, 0.05, GOLD, x, 0.52, 0.95) }
    for (const x of [-1.3, -2.2]) { cyl(0.16, 0.12, 0.25, m(0xb5643c), x, 0.13, 0.8); ball(0.27, m(0x3f9d57), x, 0.5, 0.8) }
  } },
  penalty: { bg: ['#58b368', '#1c5a4a'], top: 0x3e9a48, build() {
    const white = m(0xffffff, { roughness: 0.35 }), g = group(0, 0, -0.9)
    for (const x of [-2.1, 2.1]) cyl(0.07, 0.07, 2.2, white, x, 1.1, 0, g); const t = cyl(0.07, 0.07, 4.34, white, 0, 2.2, 0, g); t.rotation.z = Math.PI / 2
    const net = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 })
    for (let i = -10; i <= 10; i++) box(0.018, 2.2, 0.018, net, i * 0.21, 1.1, -0.45, g, 0.005); for (let i = 0; i < 11; i++) box(4.2, 0.018, 0.018, net, 0, i * 0.21, -0.45, g, 0.005)
const k = group(0.95, 0, -0.45, -0.2, 1.1), shirt = m(0xf5b32b), skin = m(0xe2a878), blk = m(0x18222b), glove = m(0xf0564a)
    for (const d of [-1, 1]) { box(0.23, 0.62, 0.25, blk, d * 0.17, 0.42, 0, k); box(0.25, 0.14, 0.38, white, d * 0.17, 0.08, 0.05, k)
      const arm = box(0.17, 0.72, 0.18, shirt, d * 0.56, 1.42, 0, k, 0.08); arm.rotation.z = -d * 0.75; box(0.3, 0.32, 0.16, glove, d * 0.86, 1.74, 0.03, k, 0.08) }
    box(0.66, 0.72, 0.36, shirt, 0, 1.05, 0, k, 0.1); ball(0.27, skin, 0, 1.68, 0, k); const hair = ball(0.285, m(0x3b2417), 0, 1.75, -0.05, k); hair.scale.y = 0.85
    for (const d of [-1, 1]) ball(0.035, blk, d * 0.1, 1.69, 0.255, k)
    const b = group(-0.95, 0.72, 1.0, 0.4); ball(0.66, white, 0, 0, 0, b); const dk = m(0x18222b), ico = new THREE.IcosahedronGeometry(1, 0).attributes.position, seen = new Set()
    for (let i = 0; i < ico.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(ico, i).normalize(), k = v.toArray().map((q) => q.toFixed(2)).join(); if (seen.has(k)) continue; seen.add(k); const p = add(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 5), dk, v.x * 0.635, v.y * 0.635, v.z * 0.635, b); p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v) }
    const r = ring(0.42, 0.05, GOLD, -1.35, 1.62, -0.85); r.castShadow = true
  } },
  referee: { bg: ['#e8c04a', '#7a4a1f'], top: 0x3e9a48, fit: 1.15, build() {
    const card = (c, x, y, z, rz, ry) => { const o = box(1.2, 1.7, 0.1, m(c, { roughness: 0.35 }), x, y, z, root, 0.05); o.rotation.set(0, ry, rz); return o }
    card(0xffd21f, -1.0, 1.4, -0.3, 0.2, 0.25); card(0xe0303a, 1.15, 1.35, -0.4, -0.22, -0.25)
    const g = group(0.05, 0.95, 0.75, -0.45, 1.25), blk = m(0x18222b, { roughness: 0.25, metalness: 0.2 })
    const b = cyl(0.52, 0.52, 0.5, blk, 0, 0, 0, g); b.rotation.x = Math.PI / 2; const f = cyl(0.36, 0.36, 0.53, GOLD, 0, 0, 0, g); f.rotation.x = Math.PI / 2; const ft = cyl(0.27, 0.27, 0.55, blk, 0, 0, 0, g); ft.rotation.x = Math.PI / 2
    box(1.0, 0.36, 0.46, blk, 0.62, 0.34, 0, g, 0.06); box(0.1, 0.4, 0.48, GOLD, 1.12, 0.34, 0, g); box(0.24, 0.08, 0.36, m(0x000000), 0.45, 0.52, 0, g, 0.02)
    ring(0.17, 0.045, GOLD, -0.62, 0.22, 0, g)
    crown(-0.05, 0.48, 0, 0.5, g).rotation.z = 0.12
    for (const [x, z] of [[-2.4, 0.4], [2.4, 0.5]]) { const s = group(x, 0, z); cyl(0.03, 0.03, 1.5, m(0xffffff), 0, 0.75, 0, s); const t = new THREE.Shape(); t.moveTo(0, 0); t.lineTo(0.55, -0.2); t.lineTo(0, -0.42); add(extrude(t, 0.01), m(0xe0413a), 0.02, 1.48, 0, s) }
  } },
}

// ── the shared stage ─────────────────────────────────────
async function render(id) {
  const g = GAMES[id]
  const scene = new THREE.Scene()
  root = scene
  scene.environment = env
  scene.environmentIntensity = 0.32
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H
  const q = cv.getContext('2d')
  const grad = q.createRadialGradient(W / 2, H * 0.42, 40, W / 2, H * 0.5, W * 0.62)
  grad.addColorStop(0, g.bg[0]); grad.addColorStop(1, g.bg[1]); q.fillStyle = grad; q.fillRect(0, 0, W, H)
  if (g.stars) { let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 130; i++) { q.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; q.beginPath(); q.arc(r() * W, r() * H, 0.6 + r() * 1.7, 0, 7); q.fill() } }
  const bgT = new THREE.CanvasTexture(cv); bgT.colorSpace = THREE.SRGBColorSpace
  scene.background = bgT
  const cam = new THREE.PerspectiveCamera(27, W / H, 0.1, 100)
  cam.position.set(0, 3.35, 10.7); cam.lookAt(0, 1.2, 0)
  const key = new THREE.DirectionalLight(0xfff1d6, 2.05); key.position.set(-4, 8, 6); key.castShadow = true
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 })
  const rim = new THREE.DirectionalLight(0x9fd8ff, 1.3); rim.position.set(5, 4, -5)
  scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x35506a, 0.4))
  cyl(3.35, 3.35, 0.34, m(g.top, { roughness: 0.75 }), 0, -0.17, 0, root, 96)
  const e = ring(3.37, 0.085, GOLD, 0, -0.03, 0); e.rotation.x = Math.PI / 2
  cyl(3.6, 3.75, 0.3, m(0x0c3340, { roughness: 0.5 }), 0, -0.49, 0, root, 96)
  const e2 = ring(3.72, 0.05, GOLD, 0, -0.6, 0); e2.rotation.x = Math.PI / 2
  // Objects live in their own group, so a tall scene can be scaled to fit.
  const objects = new THREE.Group()
  objects.scale.setScalar(g.fit || 1)
  scene.add(objects)
  root = objects
  await g.build()
  renderer.render(scene, cam)
  return true
}
window.COVER_IDS = Object.keys(GAMES)
window.renderCover = render
if (location.hash) render(location.hash.slice(1))
