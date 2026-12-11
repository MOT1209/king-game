/**
 * رحلة النجوم 3D — Three.js
 *
 * مطلق نجوم ثلاثي الأبعاد: سفينة ملكية تتحرك بحرية داخل ممر ضوئي،
 * تطلق شحنات ذهبية على سفن معادية تندفع نحوك، وتحمي دروعها.
 *
 * يُستخدم من <GameCanvas3D setup={createStar3D} />.
 */
import { clamp, sfx } from '../lib/game3d'

const MAX_BOUND_X = 9
const CAM_DIST = 11.5
const FOV = 58
// تُضبط حدود اللعب حسب ما تراه الكاميرا فعلاً على كل شاشة
const bounds = { x: 7.4, top: 3.9, bottom: -3.3 }
const SHIP_SPEED = 13.5
const BULLET_SPEED = 70
const FIRE_CD = 0.17
const MAX_SHIELD = 100
const SPAWN_Z = -98
const DESPAWN_Z = 9
// Weapon upgrade levels
const MAX_WEAPON_LEVEL = 10
const WEAPON_UPGRADES = {
  'basic': { damage: 1, speed: BULLET_SPEED, description: 'Bullet fundamental' },
  'laser': { damage: 1.5, speed: BULLET_SPEED * 1.2, description: 'Laser beam' },
  'spread': { damage: 0.8, speed: BULLET_SPEED, spreadAngle: 15, description: 'Spread shot' },
  'homing': { damage: 1, speed: BULLET_SPEED * 0.8, homing: true, description: 'Homing missiles' }
}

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

  // ── الشحنات ──────────────────────────────────────────────
  const boltGeo = new THREE.BoxGeometry(0.16, 0.16, 1.5)
  const boltMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8 })
  const bullets = []
  // ترقية السلاح تخصّ هذه اللعبة وحدها — لا تتسرّب بين الجلسات
  let weaponLevel = 1
  let weaponType = 'basic'

  function fire() {
    // Determine bullet properties based on weapon level and type
    const weaponConf = WEAPON_UPGRADES[weaponType] || WEAPON_UPGRADES.basic
    const bulletSpeed = weaponConf.speed || BULLET_SPEED
    const bulletDamage = weaponConf.damage || 1
    const spread = weaponConf.spreadAngle || 0
    const homing = weaponConf.homing || false

    for (const off of [-1.15, 1.15]) {
      const mesh = new THREE.Mesh(boltGeo, boltMat)
      // Spread يوزّع زاوية الانطلاق فقط عند بداية الشحنة
      const angle = spread > 0 ? ((Math.random() - 0.5) * spread * Math.PI) / 180 : 0
      const x = state.x + off + Math.sin(angle) * 0.6
      mesh.position.set(x, state.y, 0.2)
      scene.add(mesh)
      bullets.push({
        mesh,
        x,
        y: state.y,
        z: 0.2,
        speed: bulletSpeed,
        damage: bulletDamage,
        homing,
      })
    }
    // Beep pitch varies with weapon level
    const beepFreq = 720 + (weaponLevel - 1) * 20
    beep({ freq: beepFreq, dur: 0.06, type: 'square', gain: 0.035, slide: 420 })
  }

  // ── الأعداء ──────────────────────────────────────────────
  const fighterGeo = new THREE.OctahedronGeometry(1.0, 0)
  const heavyGeo = new THREE.IcosahedronGeometry(1.5, 0)
  const fighterMat = new THREE.MeshStandardMaterial({ color: 0xd14bb0, flatShading: true, emissive: 0x3d0a30, roughness: 0.5 })
  const heavyMat = new THREE.MeshStandardMaterial({ color: 0x8a5cff, flatShading: true, emissive: 0x24105c, roughness: 0.55 })
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff5a5a })

  const enemies = []

  function spawnEnemy(level) {
    const heavy = level >= 3 && Math.random() < 0.3
    const group = new THREE.Group()
    const body = new THREE.Mesh(heavy ? heavyGeo : fighterGeo, heavy ? heavyMat : fighterMat)
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), eyeMat)
    eye.position.set(0, 0.1, -0.85)
    group.add(body, eye)
    const x = (Math.random() - 0.5) * Math.max(1, bounds.x * 2 - 1.4)
    const y = bounds.bottom + 0.6 + Math.random() * Math.max(0.4, bounds.top - bounds.bottom - 0.8)
    group.position.set(x, y, SPAWN_Z)
    scene.add(group)
    enemies.push({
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

  // ── الانفجارات ───────────────────────────────────────────
  const blastGeo = new THREE.SphereGeometry(1, 10, 8)
  const blasts = []

  function blast(x, y, z, big) {
    const mat = new THREE.MeshBasicMaterial({ color: big ? 0xffd76b : 0xff9f5a, transparent: true, opacity: 0.95 })
    const mesh = new THREE.Mesh(blastGeo, mat)
    mesh.position.set(x, y, z)
    mesh.scale.setScalar(0.3)
    scene.add(mesh)
    blasts.push({ mesh, mat, life: 0, max: big ? 0.5 : 0.36, grow: big ? 4.2 : 2.6 })
    noise({ dur: big ? 0.3 : 0.18, gain: big ? 0.1 : 0.06 })
  }

  function removeEnemy(i) {
    const e = enemies[i]
    scene.remove(e.group)
    enemies.splice(i, 1)
  }

  // ── الحالة ───────────────────────────────────────────────
  const state = { x: 0, y: 0, shield: MAX_SHIELD, score: 0, kills: 0, level: 1 }
  let running = false
  let gameOver = false
  let fireCd = 0
  let spawnCd = 0
  let hurtFlash = 0
  let roll = 0
  let t = 0

  function clearAll() {
    for (let i = enemies.length - 1; i >= 0; i--) removeEnemy(i)
    for (let i = bullets.length - 1; i >= 0; i--) {
      scene.remove(bullets[i].mesh)
      bullets.splice(i, 1)
    }
    for (let i = blasts.length - 1; i >= 0; i--) {
      scene.remove(blasts[i].mesh)
      blasts[i].mat.dispose()
      blasts.splice(i, 1)
    }
  }

  function start() {
    clearAll()
    Object.assign(state, { x: 0, y: 0, shield: MAX_SHIELD, score: 0, kills: 0, level: 1 })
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

  const camTarget = new THREE.Vector3()

  function update(rawDt) {
    // إطار متأخر (تبويب عاد للتو) لا يقفز بالأعداء فوق السفينة ولا يمرّر الشحنات
    const dt = Math.min(rawDt, 0.05)
    t += dt
    const playing = running && !gameOver
    const travel = 26 + (playing ? state.level * 2 : 0)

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
        fireCd = FIRE_CD
      }

      // الشحنات: تتقدّم فعليًا كل إطار وتُحذف عند مغادرة المدى
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i]
        const speed = b.speed || BULLET_SPEED
        b.z -= speed * dt

        if (b.homing && enemies.length > 0) {
          let target = null
          let closest = Infinity
          for (const e of enemies) {
            const d = Math.hypot(e.group.position.x - b.x, e.group.position.y - b.y)
            if (d < closest) {
              closest = d
              target = e
            }
          }
          if (target && closest < 22) {
            const dx = target.group.position.x - b.x
            const dy = target.group.position.y - b.y
            const len = Math.hypot(dx, dy) || 1
            const turn = Math.min(1, dt * 5)
            b.x += (dx / len) * speed * 0.45 * turn
            b.y += (dy / len) * speed * 0.45 * turn
          }
        }

        b.mesh.position.set(b.x, b.y, b.z)
        if (b.z < -110) {
          scene.remove(b.mesh)
          bullets.splice(i, 1)
        }
      }

      // إنزال الأعداء
      const cap = Math.min(16, 3 + state.level * 2)
      spawnCd -= dt
      if (spawnCd <= 0 && enemies.length < cap) {
        spawnEnemy(state.level)
        spawnCd = Math.max(0.26, 1.35 - state.level * 0.1)
      }

      // حركة الأعداء والتصادم
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i]
        e.z += e.speed * dt
        e.group.position.z = e.z
        e.group.position.x = e.x + Math.sin(t * 1.6 + e.spin) * (e.heavy ? 0.6 : 1.1)
        e.group.position.y = e.y + Math.cos(t * 1.2 + e.spin) * 0.45
        e.group.rotation.z += dt * (e.heavy ? 0.8 : 1.6)
        e.group.rotation.y += dt * 0.9

        // إصابة بشحنة
        let hit = false
        for (let j = bullets.length - 1; j >= 0; j--) {
          const b = bullets[j]
          if (Math.abs(b.x - e.group.position.x) < 1.35 && Math.abs(b.y - e.group.position.y) < 1.35 && Math.abs(b.z - e.z) < 2.4) {
            scene.remove(b.mesh)
            bullets.splice(j, 1)
            e.hp -= Math.max(0.1, b.damage || 1)
            hit = true
            break
          }
        }
        if (hit) {
          if (e.hp <= 0) {
            blast(e.group.position.x, e.group.position.y, e.z, e.heavy)
            state.kills += 1
            state.score += e.heavy ? 25 : 10
            const nextLevel = 1 + Math.floor(state.kills / 10)
            if (nextLevel !== state.level) {
              state.level = nextLevel
              // ترقية السلاح تتبع مستوى اللعبة تلقائيًا (سقف MAX_WEAPON_LEVEL)
              weaponLevel = clamp(nextLevel, 1, MAX_WEAPON_LEVEL)
            }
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
          state.shield = Math.max(0, state.shield - (e.heavy ? 26 : 16))
          hurtFlash = 0.4
          removeEnemy(i)
          if (state.shield <= 0) endGame()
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
      b.mat.opacity = Math.max(0, 0.95 * (1 - p))
      if (p >= 1) {
        scene.remove(b.mesh)
        b.mat.dispose()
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
    /** ترقية السلاح — داخل نسخة اللعبة نفسها، لا حالة مشتركة بين الجلسات. */
    setWeapon(type, level) {
      if (WEAPON_UPGRADES[type]) weaponType = type
      weaponLevel = clamp(Math.round(Number(level) || weaponLevel), 1, MAX_WEAPON_LEVEL)
    },
    weapon() {
      return { type: weaponType, level: weaponLevel, maxLevel: MAX_WEAPON_LEVEL }
    },
    state() {
      return {
        running,
        gameOver,
        score: state.score,
        health: Math.round(state.shield),
        maxHealth: MAX_SHIELD,
        wave: state.level,
        kills: state.kills,
        enemies: enemies.length,
        hurt: hurtFlash > 0,
      }
    },
  }
}
