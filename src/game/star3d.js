/**
 * رحلة النجوم 3D — Three.js
 *
 * مطلق نجوم ثلاثي الأبعاد: سفينة ملكية تتحرك بحرية داخل ممر ضوئي،
 * تطلق شحنات ذهبية على سفن معادية تندفع نحوك، وتحمي دروعها، وتواجه زعيمًا كل خمسة مستويات.
 * القواعد والأرقام في starLogic.js؛ هنا الرسم والحركة والتصادم.
 *
 * يُستخدم من <GameCanvas3D setup={createStar3D} />.
 */
import { clamp, sfx } from '../lib/game3d'
import {
  SHIELD_DROP, WEAPONS, WEAPON_TIME, addKill, bossHp, bossPattern, bossTargets, isBossLevel, newProgress, rollDrop,
} from './starLogic'

const MAX_BOUND_X = 9
const CAM_DIST = 11.5
const FOV = 58
// تُضبط حدود اللعب حسب ما تراه الكاميرا فعلاً على كل شاشة
const bounds = { x: 7.4, top: 3.9, bottom: -3.3 }
const SHIP_SPEED = 13.5
const FIRE_CD = 0.17
const DEFAULT_RUN = { maxShield: 100, fireMult: 1, damageMult: 1 }
const SPAWN_Z = -98
const DESPAWN_Z = 9
const BOSS_Z = -36
const SHOT_SPEED = 30
const DROP_SPEED = 26

function beep(opts) {
  try { sfx.beep(opts) } catch { /* لا صوت */ }
}
function noise(opts) {
  try { sfx.noise(opts) } catch { /* لا صوت */ }
}

export function createStar3D({ THREE, input, size }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x040a12)
  scene.fog = new THREE.Fog(0x040a12, 62, 150)

  const camera = new THREE.PerspectiveCamera(FOV, size.aspect, 0.1, 420)
  camera.position.set(0, 1.5, CAM_DIST)
  camera.lookAt(0, 0.2, -20)

  function setBounds(next) {
    const aspect = Math.max(1e-6, (next.width || 1) / Math.max(1, next.height || 1))
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    const halfH = Math.tan((FOV * Math.PI) / 360) * CAM_DIST
    const halfW = halfH * aspect
    bounds.x = clamp(halfW * 0.8, 3.2, MAX_BOUND_X)
    bounds.top = clamp(halfH * 0.62, 2.2, 5.2)
    bounds.bottom = -clamp(halfH * 0.5, 1.9, 4.6)
  }
  setBounds(size)

  scene.add(new THREE.HemisphereLight(0x9fe8ff, 0x0a1630, 1.15))
  const key = new THREE.DirectionalLight(0xffe6b0, 1.25)
  key.position.set(6, 12, 8)
  scene.add(key)

  // ── نجوم تمرّ نحوك ───────────────────────────────────────
  const STAR_N = 900
  const starPos = new Float32Array(STAR_N * 3)
  for (let i = 0; i < STAR_N; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 150
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 90
    starPos[i * 3 + 2] = -160 + Math.random() * 175
  }
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xbfeaff, size: 0.6, transparent: true, opacity: 0.85, depthWrite: false }),
  )
  scene.add(stars)

  // ── حلقات الممر الضوئي ───────────────────────────────────
  const ringGeo = new THREE.TorusGeometry(17, 0.16, 6, 44)
  const rings = []
  for (let i = 0; i < 11; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: i % 3 === 0 ? 0xffc95a : 0x37e6ff,
      transparent: true,
      opacity: i % 3 === 0 ? 0.5 : 0.32,
    })
    const ring = new THREE.Mesh(ringGeo, mat)
    ring.position.set(0, 1, -14 - i * 15)
    scene.add(ring)
    rings.push(ring)
  }

  // ── السفينة ──────────────────────────────────────────────
  const ship = new THREE.Group()
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf0c14b, flatShading: true, metalness: 0.4, roughness: 0.4, emissive: 0x3a2a05 })
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x2fb6cf, flatShading: true, metalness: 0.5, roughness: 0.35, emissive: 0x06303a })
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xbff6ff, emissive: 0x2b9ab5, flatShading: true, roughness: 0.2 })

  const hull = new THREE.Mesh(new THREE.ConeGeometry(0.62, 2.9, 5), steelMat)
  hull.rotation.x = -Math.PI / 2
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.1, 5), goldMat)
  nose.rotation.x = -Math.PI / 2
  nose.position.z = -1.85
  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), glassMat)
  cockpit.position.set(0, 0.32, -0.15)
  cockpit.scale.set(1, 0.7, 1.3)
  const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.9), goldMat)
  wingL.position.set(-1.15, -0.06, 0.45)
  wingL.rotation.z = 0.16
  const wingR = wingL.clone()
  wingR.position.x = 1.15
  wingR.rotation.z = -0.16
  const engineGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0x8ef4ff, transparent: true, opacity: 0.9 }),
  )
  engineGlow.position.set(0, 0, 1.45)
  engineGlow.scale.set(1, 1, 1.7)
  ship.add(hull, nose, cockpit, wingL, wingR, engineGlow)
  scene.add(ship)

  /** مجسّمات يُعاد استخدامها بدل إنشائها وحذفها كل طلقة؛ تبقى في المشهد فيحرّرها disposeTree */
  function pool(create) {
    const free = []
    return {
      get() {
        const obj = free.pop() || create()
        if (!obj.parent) scene.add(obj)
        obj.visible = true
        return obj
      },
      put(obj) {
        obj.visible = false
        free.push(obj)
      },
    }
  }

  // ── الشحنات ──────────────────────────────────────────────
  const boltGeo = new THREE.BoxGeometry(0.16, 0.16, 1.5)
  const boltPools = {}
  for (const [type, w] of Object.entries(WEAPONS)) {
    const mat = new THREE.MeshBasicMaterial({ color: w.color })
    boltPools[type] = pool(() => new THREE.Mesh(boltGeo, mat))
  }
  const bullets = []
  let weaponType = 'basic'
  let weaponLeft = 0

  function fire() {
    const w = WEAPONS[weaponType]
    for (const { off, vx } of w.bolts) {
      const mesh = boltPools[weaponType].get()
      mesh.position.set(state.x + off, state.y, 0.2)
      mesh.rotation.y = -Math.atan2(vx, w.speed)
      bullets.push({ mesh, type: weaponType, x: state.x + off, y: state.y, z: 0.2, pz: 0.2, vx, speed: w.speed, damage: w.damage * run.damageMult, homing: !!w.homing })
    }
    beep({ freq: 720 + (Math.min(prog.level, 10) - 1) * 20, dur: 0.06, type: 'square', gain: 0.035, slide: 420 })
  }

  function removeBullet(i) {
    boltPools[bullets[i].type].put(bullets[i].mesh)
    bullets.splice(i, 1)
  }

  // ── الأعداء ──────────────────────────────────────────────
  const fighterGeo = new THREE.OctahedronGeometry(1.0, 0)
  const heavyGeo = new THREE.IcosahedronGeometry(1.5, 0)
  const fighterMat = new THREE.MeshStandardMaterial({ color: 0xd14bb0, flatShading: true, emissive: 0x3d0a30, roughness: 0.5 })
  const heavyMat = new THREE.MeshStandardMaterial({ color: 0x8a5cff, flatShading: true, emissive: 0x24105c, roughness: 0.55 })
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff5a5a })

  const eyeGeo = new THREE.SphereGeometry(0.17, 8, 6)
  const enemies = []

  const shipPool = (geo, mat) => pool(() => {
    const group = new THREE.Group()
    const eye = new THREE.Mesh(eyeGeo, eyeMat)
    eye.position.set(0, 0.1, -0.85)
    group.add(new THREE.Mesh(geo, mat), eye)
    return group
  })
  const enemyPools = { fighter: shipPool(fighterGeo, fighterMat), heavy: shipPool(heavyGeo, heavyMat) }

  function spawnEnemy(level) {
    const heavy = level >= 3 && Math.random() < 0.3
    const kind = heavy ? 'heavy' : 'fighter'
    const group = enemyPools[kind].get()
    const x = (Math.random() - 0.5) * Math.max(1, bounds.x * 2 - 1.4)
    const y = bounds.bottom + 0.6 + Math.random() * Math.max(0.4, bounds.top - bounds.bottom - 0.8)
    group.position.set(x, y, SPAWN_Z)
    enemies.push({
      kind,
      group,
      x,
      y,
      z: SPAWN_Z,
      hp: heavy ? 3 : 1,
      heavy,
      speed: (heavy ? 17 : 22) + level * 1.6 + Math.random() * 4,
      spin: Math.random() * 6,
    })
  }

  // ── الزعيم ───────────────────────────────────────────────
  const bossMesh = new THREE.Group()
  const bossCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.4, 1),
    new THREE.MeshStandardMaterial({ color: 0xc02a3a, flatShading: true, emissive: 0x4a0812, roughness: 0.45, metalness: 0.3 }),
  )
  const bossRing = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.28, 6, 24), goldMat)
  const bossEye = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffd23c }))
  bossEye.position.z = 2
  bossMesh.add(bossCore, bossRing, bossEye)
  bossMesh.visible = false
  scene.add(bossMesh)
  let boss = null

  function spawnBoss(level) {
    boss = { x: 0, y: 1, z: SPAWN_Z, hp: bossHp(level), max: bossHp(level), shotCd: 1.2, flash: 0, age: 0 }
    bossMesh.position.set(boss.x, boss.y, boss.z)
    bossMesh.visible = true
    noise({ dur: 0.7, gain: 0.12 })
  }

  const shotGeo = new THREE.SphereGeometry(0.42, 8, 6)
  const shotMat = new THREE.MeshBasicMaterial({ color: 0xff5a4a })
  const shotPool = pool(() => new THREE.Mesh(shotGeo, shotMat))
  const shots = []

  function bossFire() {
    const time = -boss.z / SHOT_SPEED
    const pattern = bossPattern(boss.hp / boss.max)
    for (const target of bossTargets(pattern, state.x, state.y)) {
      const mesh = shotPool.get()
      mesh.position.copy(bossMesh.position)
      shots.push({ mesh, vx: (target.x - boss.x) / time, vy: (target.y - boss.y) / time })
    }
    boss.shotCd = pattern === 'aimed' ? 0.75 : 1.4
    beep({ freq: 240, dur: 0.14, type: 'sawtooth', gain: 0.05, slide: -90 })
  }

  function removeShot(i) {
    shotPool.put(shots[i].mesh)
    shots.splice(i, 1)
  }

  // ── الإسقاطات ────────────────────────────────────────────
  const dropLook = (geo, color) => {
    const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.45, flatShading: true, roughness: 0.4 })
    return pool(() => new THREE.Mesh(geo, mat))
  }
  const gemGeo = new THREE.OctahedronGeometry(0.8, 0)
  const dropPools = {
    coin: dropLook(new THREE.CylinderGeometry(0.55, 0.55, 0.16, 14).rotateX(Math.PI / 2), 0xffc93c),
    shield: dropLook(new THREE.IcosahedronGeometry(0.75, 0), 0x37a6ff),
    laser: dropLook(gemGeo, WEAPONS.laser.color),
    spread: dropLook(gemGeo, WEAPONS.spread.color),
    homing: dropLook(gemGeo, WEAPONS.homing.color),
  }
  const drops = []

  function dropAt(kind, x, y, z) {
    const mesh = dropPools[kind].get()
    // داخل حدود السفينة دائمًا حتى يمكن التقاطه
    mesh.position.set(clamp(x, -bounds.x, bounds.x), clamp(y, bounds.bottom, bounds.top), z)
    drops.push({ kind, mesh })
  }

  function removeDrop(i) {
    dropPools[drops[i].kind].put(drops[i].mesh)
    drops.splice(i, 1)
  }

  function collect(kind) {
    if (kind === 'coin') {
      state.coins += 1
      beep({ freq: 980, dur: 0.07, type: 'triangle', gain: 0.05, slide: 320 })
      return
    }
    state.pickups += 1
    if (kind === 'shield') state.shield = Math.min(run.maxShield, state.shield + SHIELD_DROP)
    else {
      weaponType = kind
      weaponLeft = WEAPON_TIME
    }
    beep({ freq: 520, dur: 0.18, type: 'triangle', gain: 0.06, slide: 520 })
  }

  // ── الانفجارات ───────────────────────────────────────────
  const blastGeo = new THREE.SphereGeometry(1, 10, 8)
  const blastPool = pool(() => new THREE.Mesh(blastGeo, new THREE.MeshBasicMaterial({ transparent: true })))
  const blasts = []

  function blast(x, y, z, big) {
    const mesh = blastPool.get()
    mesh.material.color.set(big ? 0xffd76b : 0xff9f5a)
    mesh.material.opacity = 0.95
    mesh.position.set(x, y, z)
    mesh.scale.setScalar(0.3)
    blasts.push({ mesh, life: 0, max: big ? 0.5 : 0.36, grow: big ? 4.2 : 2.6 })
    noise({ dur: big ? 0.3 : 0.18, gain: big ? 0.1 : 0.06 })
  }

  function removeEnemy(i) {
    enemyPools[enemies[i].kind].put(enemies[i].group)
    enemies.splice(i, 1)
  }

  // ── الحالة ───────────────────────────────────────────────
  const state = { x: 0, y: 0, shield: DEFAULT_RUN.maxShield, coins: 0, pickups: 0 }
  let prog = newProgress()
  let run = DEFAULT_RUN
  let paused = false
  let running = false
  let gameOver = false
  let fireCd = 0
  let spawnCd = 0
  let hurtFlash = 0
  let roll = 0
  let t = 0

  function clearAll() {
    for (let i = enemies.length - 1; i >= 0; i--) removeEnemy(i)
    for (let i = bullets.length - 1; i >= 0; i--) removeBullet(i)
    for (let i = shots.length - 1; i >= 0; i--) removeShot(i)
    for (let i = drops.length - 1; i >= 0; i--) removeDrop(i)
    for (const b of blasts.splice(0)) blastPool.put(b.mesh)
    boss = null
    bossMesh.visible = false
  }

  /** params من runParams: ترقيات الحظيرة */
  function start(params) {
    clearAll()
    run = { ...DEFAULT_RUN, ...params }
    prog = newProgress()
    Object.assign(state, { x: 0, y: 0, shield: run.maxShield, coins: 0, pickups: 0 })
    weaponType = 'basic'
    weaponLeft = 0
    paused = false
    running = true
    gameOver = false
    fireCd = 0
    spawnCd = 0.5
    hurtFlash = 0
    ship.position.set(0, 0, 0)
    for (let i = 0; i < 2; i++) spawnEnemy(1)
  }

  function endGame() {
    running = false
    gameOver = true
    noise({ dur: 0.6, gain: 0.16 })
  }

  function damage(amount) {
    state.shield = Math.max(0, state.shield - amount)
    hurtFlash = 0.4
    if (state.shield <= 0) endGame()
  }

  /** أول شحنة تصيب هدفًا، أو -1. يفحص المسافة المقطوعة كلها حتى لا تعبر الشحنة هدفها في إطار بطيء */
  function hitBy(pos, half, depth) {
    return bullets.findIndex((b) => Math.abs(b.x - pos.x) < half && Math.abs(b.y - pos.y) < half && b.z - depth < pos.z && b.pz + depth > pos.z)
  }

  function updateBoss(dt) {
    boss.age += dt
    boss.z = Math.min(BOSS_Z, boss.z + 34 * dt)
    boss.x = Math.sin(boss.age * 0.7) * bounds.x * 0.75
    boss.y = (bounds.top + bounds.bottom) / 2 + Math.sin(boss.age * 1.1) * 1.2
    boss.flash = Math.max(0, boss.flash - dt)
    bossMesh.position.set(boss.x, boss.y, boss.z)
    bossMesh.scale.setScalar(boss.flash > 0 ? 1.06 : 1)
    bossRing.rotation.z += dt * 1.4
    bossCore.rotation.y += dt * 0.6

    for (let hit = hitBy(boss, 2.9, 2.6); hit >= 0; hit = hitBy(boss, 2.9, 2.6)) {
      boss.hp -= bullets[hit].damage
      boss.flash = 0.08
      removeBullet(hit)
    }
    if (boss.hp <= 0) {
      const { x, y, z } = boss
      for (const [dx, dy] of [[0, 0], [2, 1], [-2, -1], [1, -2]]) blast(x + dx, y + dy, z, true)
      for (let i = 0; i < 5; i++) dropAt('coin', x + (i - 2) * 1.6, y, z - Math.abs(i - 2) * 2)
      dropAt('shield', x, y + 1.8, z)
      for (let i = shots.length - 1; i >= 0; i--) removeShot(i)
      addKill(prog, 'boss')
      boss = null
      bossMesh.visible = false
      return
    }
    boss.shotCd -= dt
    if (boss.z === BOSS_Z && boss.shotCd <= 0) bossFire()
  }

  function updateShots(dt) {
    for (let i = shots.length - 1; i >= 0; i--) {
      const { mesh, vx, vy } = shots[i]
      mesh.position.x += vx * dt
      mesh.position.y += vy * dt
      mesh.position.z += SHOT_SPEED * dt
      const { x, y, z } = mesh.position
      if (Math.abs(z) < 1.4 && Math.abs(x - state.x) < 0.95 && Math.abs(y - state.y) < 0.8) {
        blast(x, y, z, false)
        removeShot(i)
        damage(10)
        if (gameOver) return
      } else if (z > DESPAWN_Z) removeShot(i)
    }
  }

  function updateDrops(dt) {
    for (let i = drops.length - 1; i >= 0; i--) {
      const { mesh, kind } = drops[i]
      const pos = mesh.position
      pos.z += DROP_SPEED * dt
      mesh.rotation.y += dt * 3
      const dx = state.x - pos.x
      const dy = state.y - pos.y
      // ينجذب قليلًا إلى السفينة عند الاقتراب
      if (pos.z > -16 && Math.hypot(dx, dy) < 3.6) {
        const pull = Math.min(1, dt * 5)
        pos.x += dx * pull
        pos.y += dy * pull
      }
      if (Math.abs(pos.z) < 1.8 && Math.abs(dx) < 1.7 && Math.abs(dy) < 1.5) {
        collect(kind)
        removeDrop(i)
      } else if (pos.z > DESPAWN_Z) removeDrop(i)
    }
  }

  const camTarget = new THREE.Vector3()

  function update(rawDt) {
    if (paused) return
    // إطار متأخر (تبويب عاد للتو) لا يقفز بالأعداء فوق السفينة ولا يمرّر الشحنات
    const dt = Math.min(rawDt, 0.05)
    t += dt
    const playing = running && !gameOver
    const travel = 26 + (playing ? prog.level * 2 : 0)

    // النجوم والحلقات تتحرك دائماً (خلف القوائم أيضاً)
    const pos = starGeo.attributes.position
    for (let i = 0; i < STAR_N; i++) {
      let z = pos.array[i * 3 + 2] + travel * dt
      if (z > 12) z -= 175
      pos.array[i * 3 + 2] = z
    }
    pos.needsUpdate = true
    for (const ring of rings) {
      ring.position.z += travel * dt * 1.15
      if (ring.position.z > 14) ring.position.z -= 165
      ring.rotation.z += dt * 0.12
    }

    if (playing) {
      // حركة السفينة
      const ax = input.axis.x
      const ay = input.axis.y
      state.x = clamp(state.x + ax * SHIP_SPEED * dt, -bounds.x, bounds.x)
      state.y = clamp(state.y + ay * SHIP_SPEED * dt, bounds.bottom, bounds.top)
      roll += (ax * 0.5 - roll) * Math.min(1, dt * 8)

      // الإطلاق
      fireCd = Math.max(0, fireCd - dt)
      if ((input.held('fire') || input.pressed('fire') || input.pressed('jump')) && fireCd <= 0) {
        fire()
        fireCd = FIRE_CD * run.fireMult
      }
      if (weaponLeft > 0) {
        weaponLeft -= dt
        if (weaponLeft <= 0) weaponType = 'basic'
      }

      // الشحنات: تتقدّم فعليًا كل إطار وتُحذف عند مغادرة المدى
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i]
        b.pz = b.z
        b.z -= b.speed * dt
        b.x += b.vx * dt

        if (b.homing) {
          let target = null
          let closest = 9
          for (const e of boss ? [boss, ...enemies] : enemies) {
            const pos = e.group ? e.group.position : e
            const d = Math.hypot(pos.x - b.x, pos.y - b.y)
            if (pos.z < b.z && d < closest) {
              closest = d
              target = pos
            }
          }
          if (target && closest > 0) {
            const step = Math.min(closest, 16 * dt)
            b.x += ((target.x - b.x) / closest) * step
            b.y += ((target.y - b.y) / closest) * step
          }
        }

        b.mesh.position.set(b.x, b.y, b.z)
        if (b.z < -110) removeBullet(i)
      }

      const bossTime = isBossLevel(prog.level)
      if (bossTime && !boss) spawnBoss(prog.level)
      if (boss) updateBoss(dt)
      updateDrops(dt)
      updateShots(dt)

      // إنزال الأعداء
      // مرافقون قلائل أثناء قتال الزعيم
      const cap = bossTime ? 3 : Math.min(16, 3 + prog.level * 2)
      spawnCd -= dt
      if (spawnCd <= 0 && enemies.length < cap) {
        spawnEnemy(prog.level)
        spawnCd = Math.max(0.26, 1.35 - prog.level * 0.1)
      }

      // حركة الأعداء والتصادم
      for (let i = enemies.length - 1; i >= 0 && !gameOver; i--) {
        const e = enemies[i]
        e.z += e.speed * dt
        e.group.position.z = e.z
        e.group.position.x = e.x + Math.sin(t * 1.6 + e.spin) * (e.heavy ? 0.6 : 1.1)
        e.group.position.y = e.y + Math.cos(t * 1.2 + e.spin) * 0.45
        e.group.rotation.z += dt * (e.heavy ? 0.8 : 1.6)
        e.group.rotation.y += dt * 0.9

        // إصابة بشحنة
        const hit = hitBy(e.group.position, 1.35, 2.4)
        if (hit >= 0) {
          e.hp -= bullets[hit].damage
          removeBullet(hit)
          if (e.hp <= 0) {
            const { x, y } = e.group.position
            blast(x, y, e.z, e.heavy)
            addKill(prog, e.kind)
            const drop = rollDrop(e.heavy)
            if (drop) dropAt(drop, x, y, e.z)
            beep({ freq: 560, dur: 0.08, type: 'square', gain: 0.05, slide: 220 })
            removeEnemy(i)
            continue
          }
          beep({ freq: 380, dur: 0.05, type: 'triangle', gain: 0.04 })
        }

        // اصطدام بالسفينة
        if (
          Math.abs(e.group.position.x - state.x) < 1.5 &&
          Math.abs(e.group.position.y - state.y) < 1.5 &&
          Math.abs(e.z) < 2.2
        ) {
          blast(e.group.position.x, e.group.position.y, e.z, true)
          removeEnemy(i)
          damage(e.heavy ? 26 : 16)
          continue
        }

        // تجاوزت السفينة
        if (e.z > DESPAWN_Z) removeEnemy(i)
      }
    } else {
      state.x = Math.sin(t * 0.55) * 2.2
      state.y = Math.sin(t * 0.8) * 0.9
      roll = Math.sin(t * 0.9) * 0.18
    }

    // الانفجارات
    for (let i = blasts.length - 1; i >= 0; i--) {
      const b = blasts[i]
      b.life += dt
      const p = b.life / b.max
      b.mesh.scale.setScalar(0.3 + p * b.grow)
      b.mesh.material.opacity = Math.max(0, 0.95 * (1 - p))
      if (p >= 1) {
        blastPool.put(b.mesh)
        blasts.splice(i, 1)
      }
    }

    hurtFlash = Math.max(0, hurtFlash - dt)

    // السفينة
    ship.position.set(state.x, state.y, 0)
    ship.rotation.z = roll
    ship.rotation.x = -input.axis.y * 0.12
    engineGlow.material.opacity = 0.65 + Math.sin(t * 22) * 0.22
    engineGlow.scale.z = 1.7 + Math.sin(t * 18) * 0.3

    // الكاميرا تتبع بلطف
    camera.position.x += (state.x * 0.32 - camera.position.x) * Math.min(1, dt * 3)
    camera.position.y += (state.y * 0.28 + 1.5 - camera.position.y) * Math.min(1, dt * 3)
    camTarget.set(state.x * 0.4, state.y * 0.35 + 0.2, -22)
    camera.lookAt(camTarget)
  }

  function resize(next) {
    setBounds(next)
  }

  return {
    scene,
    camera,
    update,
    resize,
    start,
    input,
    setPaused(v) {
      paused = !!v && running
    },
    isPaused: () => paused,
    /** خروج من الجولة إلى القائمة بلا شاشة نهاية */
    abort() {
      clearAll()
      running = false
      paused = false
    },
    state() {
      return {
        running,
        gameOver,
        paused,
        score: prog.score,
        health: Math.round(state.shield),
        maxHealth: run.maxShield,
        wave: prog.level,
        kills: prog.kills,
        bosses: prog.bosses,
        coins: state.coins,
        pickups: state.pickups,
        weapon: weaponType,
        weaponLeft: Math.max(0, weaponLeft),
        boss: boss ? Math.max(0, boss.hp / boss.max) : null,
        enemies: enemies.length,
        hurt: hurtFlash > 0,
      }
    },
  }
}
