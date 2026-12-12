/**
 * مطعم الشيف الملكي 3D — Three.js (يُستخدم من <GameCanvas3D setup={createRestaurant3D} />)
 *
 * مشهد ثابت الاتجاه (3/4): مبنى المطعم بالخلف، مواقد وكاونتر باليسار،
 * طاولات للزبائن بالأمام. الصفحة تُغذّي المشهد بـsetView():
 *   { tables, slots, oven, customers:[{table, model, dish, eating}],
 *     ready:[dishKeys], carrying, chefTable, score }
 * النماذج GLB من Blender (public/models/restaurant) مع بدائل إجرائية عند فشل التحميل.
 */
import { loadRestaurantModels, cloneModel } from './restaurantModels.js'
import { DISHES } from './restaurantLogic.js'

const FOV = 52
const TABLE_POS = [
  [-2.7, 1.9], [0, 2.3], [2.7, 1.9],
  [-2.7, 3.7], [0, 3.9], [2.7, 3.7],
]
const CHEF_HOME = { x: -2.55, z: -0.25 }
const STOVE_POS = [[-3.5, -1.0], [-1.75, -1.0], [-2.6, -1.0]]

export function createRestaurant3D({ THREE, size }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xf7c873)
  scene.fog = new THREE.Fog(0xf7c873, 26, 48)

  const camera = new THREE.PerspectiveCamera(FOV, size.aspect, 0.1, 120)
  function frame(aspect) {
    const a = Math.max(0.4, aspect || 1)
    const dist = a < 0.75 ? 17.5 : a < 1.1 ? 13.5 : a < 1.6 ? 10.4 : 9.2
    camera.aspect = a
    camera.position.set(0, dist * 0.6, dist * 0.98)
    camera.lookAt(0, 0.7, -0.4)
    camera.updateProjectionMatrix()
  }
  frame(size.aspect)

  scene.add(new THREE.HemisphereLight(0xfff2d8, 0x8a6a4a, 1.15))
  const sun = new THREE.DirectionalLight(0xffe6b0, 1.5)
  sun.position.set(6, 13, 8)
  scene.add(sun)
  const fill = new THREE.DirectionalLight(0xffd9a0, 0.45)
  fill.position.set(-7, 6, 6)
  scene.add(fill)

  // ── أرضية وسجادة ──────────────────────────────────────────
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(16, 28),
    new THREE.MeshStandardMaterial({ color: 0xc9a06a, roughness: 1 }),
  )
  ground.rotation.x = -Math.PI / 2
  scene.add(ground)
  const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(8.6, 4.6),
    new THREE.MeshStandardMaterial({ color: 0xb5533c, roughness: 1 }),
  )
  rug.rotation.x = -Math.PI / 2
  rug.position.set(0, 0.015, 2.7)
  scene.add(rug)
  const rugInner = new THREE.Mesh(
    new THREE.PlaneGeometry(7.8, 3.9),
    new THREE.MeshStandardMaterial({ color: 0xd9765a, roughness: 1 }),
  )
  rugInner.rotation.x = -Math.PI / 2
  rugInner.position.set(0, 0.03, 2.7)
  scene.add(rugInner)

  let disposed = false
  let built = false
  let started = false
  const models = {}
  const customerNodes = [] // لكل طاولة: {grupo, a,b,c}
  const tableDishHolders = []
  const readyHolders = []
  const lamps = []
  let chef = null
  let tray = null
  let trayDish = null
  let secondStove = null
  let thirdStove = null
  let ovenNode = null
  const chefPos = { x: CHEF_HOME.x, z: CHEF_HOME.z }
  let chefTarget = { ...CHEF_HOME }
  let view = { tables: 3, slots: 1, oven: false, customers: [], ready: [], carrying: null, chefTable: null, score: 0 }

  function fallbackBox(w, h, d, color, x, y, z) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness: 1, flatShading: true }),
    )
    m.position.set(x, y, z)
    return m
  }

  function place(name, x, z, { y = 0, rotY = 0, scale = 1, parent = scene, fb = null } = {}) {
    const cl = cloneModel(models[name])
    let node = cl
    if (!node && fb) {
      node = fallbackBox(fb[0], fb[1], fb[2], fb[3], 0, fb[1] / 2, 0)
    }
    if (!node) return null
    node.position.set(x, y, z)
    node.rotation.y = rotY
    node.scale.setScalar(scale)
    parent.add(node)
    return node
  }

  function build() {
    if (built || disposed) return
    built = true
    place('restaurant_building', 0, -4.6, { fb: [6, 3.2, 3.2, 0xf3e5c3] })
    place('counter', -2.6, 0.55, { rotY: 0, fb: [2.6, 1.1, 0.9, 0x7a4b2a] })
    place('cash_register', -3.5, 0.5, { y: 1.14, scale: 0.9, fb: [0.45, 0.5, 0.4, 0x2e8c9e] })
    place('stove', STOVE_POS[0][0], STOVE_POS[0][1], { fb: [1.7, 1, 1, 0x3a3a44] })
    secondStove = place('stove', STOVE_POS[1][0], STOVE_POS[1][1], { fb: [1.7, 1, 1, 0x3a3a44] })
    thirdStove = place('stove', STOVE_POS[2][0], 0.35, { fb: [1.7, 1, 1, 0x3a3a44] })
    ovenNode = place('brick_oven', 3.5, -1.3, { scale: 1.15, fb: [1.9, 1.6, 1.1, 0xad9c82] })
    place('menu_board', -0.55, 0.9, { rotY: -0.35, fb: [0.7, 1, 0.1, 0x7a4b2a] })
    place('plant_pot', -5.1, -2.4, { fb: [0.5, 0.9, 0.5, 0xc96f4a] })
    place('plant_pot', 5.1, -2.4, { scale: 0.85, fb: [0.5, 0.9, 0.5, 0xc96f4a] })
    place('plant_pot', 4.9, 3.1, { scale: 0.75, fb: [0.5, 0.9, 0.5, 0xc96f4a] })

    chef = place('chef', chefPos.x, chefPos.z, { scale: 1.05, fb: [0.5, 1.8, 0.4, 0xfaf7f0] })
    tray = place('serving_tray', chefPos.x + 0.35, chefPos.z + 0.3, { y: 0.98, fb: [0.65, 0.05, 0.65, 0xc9d6de] })
    if (tray) tray.visible = false

    for (let i = 0; i < TABLE_POS.length; i++) {
      const [x, z] = TABLE_POS[i]
      const g = new THREE.Group()
      g.position.set(x, 0, z)
      scene.add(g)
      place('table', 0, 0, { parent: g, fb: [1.1, 0.8, 1.1, 0xfaf3e3] })
      place('chair', 0, 0.72, { parent: g, rotY: Math.PI, fb: [0.45, 0.9, 0.45, 0x9a6a3a] })
      const lamp = place('pendant_lamp', 0, 0.1, { parent: g, y: 4.3, fb: [0.5, 0.8, 0.5, 0xe8622c] })
      if (lamp) lamps.push({ node: lamp, phase: i * 1.3 })
      const holder = new THREE.Group()
      holder.position.set(0, 0.84, 0)
      g.add(holder)
      tableDishHolders.push(holder)
      const cust = { group: g, nodes: {} }
      for (const name of ['customer_a', 'customer_b', 'customer_c']) {
        const n = place(name, 0, 1.25, { parent: g, rotY: 0, scale: 1, fb: [0.45, 1.7, 0.4, 0x3d7ac9] })
        if (n) {
          n.visible = false
          cust.nodes[name] = n
        }
      }
      customerNodes.push(cust)
    }

    // أطباق جاهزة على الكاونتر (حتى ٦ خانات)
    for (let i = 0; i < 6; i++) {
      const holder = new THREE.Group()
      holder.position.set(-3.55 + (i % 3) * 0.85, 1.15, i < 3 ? 0.62 : 0.28)
      scene.add(holder)
      readyHolders.push({ holder, dish: null, node: null })
    }
    applyView()
  }

  function dishNode(dishKey) {
    const dish = DISHES[dishKey]
    if (!dish) return null
    const cl = cloneModel(models[dish.model])
    if (cl) return cl
    return fallbackBox(0.45, 0.18, 0.45, 0xf2c14e, 0, 0.09, 0)
  }

  function setHolderDish(holder, dishKey) {
    if (holder.userData.dishKey === dishKey) return
    holder.userData.dishKey = dishKey
    while (holder.children.length) holder.remove(holder.children[0])
    if (!dishKey) return
    const n = dishNode(dishKey)
    if (n) holder.add(n)
  }

  function applyView() {
    if (!built) return
    const v = view
    if (secondStove) secondStove.visible = v.slots >= 2
    if (thirdStove) thirdStove.visible = v.slots >= 3
    if (ovenNode) ovenNode.visible = !!v.oven

    // الشيف: للطاولة عند التقديم وإلا يعود للموقد
    if (v.chefTable != null && TABLE_POS[v.chefTable]) {
      const [x, z] = TABLE_POS[v.chefTable]
      chefTarget = { x: x - 0.95, z: z + 0.55 }
    } else {
      chefTarget = { ...CHEF_HOME }
    }

    // الزبائن والأطباق على الطاولات
    for (let i = 0; i < TABLE_POS.length; i++) {
      const cust = customerNodes[i]
      const tableOpen = i < v.tables
      if (cust) cust.group.visible = tableOpen
      const c = (v.customers || []).find((k) => k.table === i)
      if (cust) {
        for (const name of Object.keys(cust.nodes)) {
          cust.nodes[name].visible = !!c && c.model === name
        }
      }
      if (tableDishHolders[i]) {
        setHolderDish(tableDishHolders[i], c && c.eating ? c.dish : null)
      }
    }

    // أطباق جاهزة على الكاونتر
    for (let i = 0; i < readyHolders.length; i++) {
      const want = (v.ready || [])[i] || null
      const slot = readyHolders[i]
      if (slot.dish !== want) {
        slot.dish = want
        setHolderDish(slot.holder, want)
      }
    }

    // صينية الشيف أثناء التقديم
    if (tray) {
      tray.visible = !!v.carrying
      if (v.carrying && trayDish !== v.carrying) {
        trayDish = v.carrying
        const holder = tray.userData.dishHolder
        if (holder) setHolderDish(holder, v.carrying)
      } else if (!v.carrying && trayDish) {
        trayDish = null
        const holder = tray.userData.dishHolder
        if (holder) setHolderDish(holder, null)
      }
      if (!tray.userData.dishHolder && tray.visible) {
        const holder = new THREE.Group()
        holder.position.set(0, 0.06, 0)
        tray.add(holder)
        tray.userData.dishHolder = holder
        if (trayDish) setHolderDish(holder, trayDish)
      }
    }
  }

  loadRestaurantModels()
    .then((loaded) => {
      if (disposed) return
      Object.assign(models, loaded)
      build()
    })
    .catch(() => {
      if (!disposed) build()
    })

  return {
    scene,
    camera,
    start() {
      started = true
    },
    state() {
      return { running: started, score: view.score || 0, gameOver: false }
    },
    setView(next) {
      view = { ...view, ...(next || {}) }
      applyView()
    },
    resize(s) {
      frame(Math.max(0.4, (s.width || 1) / Math.max(1, s.height || 1)))
    },
    update(dt, t) {
      if (!built || disposed) return
      // حركة الشيف نحو هدفه + تمايل
      const dx = chefTarget.x - chefPos.x
      const dz = chefTarget.z - chefPos.z
      const dist = Math.hypot(dx, dz)
      const moving = dist > 0.05
      if (moving) {
        const step = Math.min(dist, dt * 3.4)
        chefPos.x += (dx / dist) * step
        chefPos.z += (dz / dist) * step
      }
      if (chef) {
        chef.position.x = chefPos.x
        chef.position.z = chefPos.z
        chef.position.y = moving ? Math.abs(Math.sin(t * 11)) * 0.06 : Math.sin(t * 2) * 0.015
        const targetYaw = moving ? Math.atan2(dx, dz) : 0
        let dy = targetYaw - chef.rotation.y
        while (dy > Math.PI) dy -= Math.PI * 2
        while (dy < -Math.PI) dy += Math.PI * 2
        chef.rotation.y += dy * Math.min(1, dt * 8)
      }
      if (tray && tray.visible) {
        tray.position.x = chefPos.x + Math.sin(chef ? chef.rotation.y : 0) * 0.38
        tray.position.z = chefPos.z + Math.cos(chef ? chef.rotation.y : 0) * 0.38
        tray.position.y = 0.98 + (moving ? Math.abs(Math.sin(t * 11)) * 0.06 : 0)
      }
      // تمايل الزبائن والمصابيح
      for (let i = 0; i < customerNodes.length; i++) {
        const cust = customerNodes[i]
        const c = (view.customers || []).find((k) => k.table === i)
        if (!c) continue
        const speed = c.eating ? 6 : 2.2
        for (const name of Object.keys(cust.nodes)) {
          const n = cust.nodes[name]
          if (n.visible) n.position.y = Math.abs(Math.sin(t * speed + i * 1.7)) * 0.035
        }
      }
      for (const l of lamps) l.node.rotation.z = Math.sin(t * 1.4 + l.phase) * 0.05
    },
    dispose() {
      disposed = true
    },
  }
}
