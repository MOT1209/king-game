/**
 * ساحة الملك 3D — Three.js
 *
 * ساحة دائرية ملكية، فارس بيده سيف، وموجات من الوحوش تزحف من أطراف الساحة.
 * حركة ثلاثية الأبعاد (عصا أو أسهم)، ضربة سيف مستمرة بالضغط المطوّل،
 * صحة وموجات ونقاط.
 *
 * قواعد اللعب مضبوطة لتبقى عادلة: بعد كل إصابة يدخل الفارس في فترة حصانة
 * قصيرة (فلا تتراكم ضربات الوحوش فوق بعضها)، والضربة تدفع الوحوش بعيداً،
 * وكل موجة جديدة تعيد له بعض الصحة.
 *
 * يُستخدم من <GameCanvas3D setup={createArena3D} />.
 */
import { clamp, sfx } from '../lib/game3d'

// تحرير هندسة مجسم عند إزالته — المواد مشتركة بين الأعداء فتبقى حيّة.
function disposeMeshes(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose()
  })
}

const R = 13.5 // نصف قطر الساحة
const PLAYER_R = 0.55
const HIT_RANGE = 3.3
const ATTACK_CD = 0.38
const PLAYER_SPEED = 7.6
const MAX_HEALTH = 100
const TOUCH_DMG = 5 // الضرر لكل إصابة (بعد حصانة 0.8 ثانية)
const INVULN = 1.05
const WAVE_HEAL = 15
const KILLS_PER_WAVE = 5
const ENEMY_MAX = 12
const SPAWN_SAFE = 8.5

// Enemy types with different behaviors
const ENEMY_TYPES = {
  'standard': { color: 0x8a3dd6, speedMult: 1.0, hp: 1, size: 0.62 },
  'fast': { color: 0xff5a5a, speedMult: 1.4, hp: 1, size: 0.55 },
  'tank': { color: 0x5a8a3d, speedMult: 0.7, hp: 3, size: 0.8 },
  'ranger': { color: 0xffa500, speedMult: 1.1, hp: 2, size: 0.68, attackRange: 4.0 }
}

function beep(opts) {
  try { sfx.beep(opts) } catch { /* لا صوت */ }
}
function noise(opts) {
  try { sfx.noise(opts) } catch { /* لا صوت */ }
}

export function createArena3D({ THREE, input, size }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x04141a)
  scene.fog = new THREE.Fog(0x04141a, 42, 78)

  const camera = new THREE.PerspectiveCamera(56, size.aspect, 0.1, 220)
  let aspect = size.aspect

  scene.add(new THREE.HemisphereLight(0xa8f0ff, 0x0a2530, 1.05))
  const sun = new THREE.DirectionalLight(0xffe9b0, 1.0)
  sun.position.set(7, 17, 9)
  scene.add(sun)

  // ── الساحة ───────────────────────────────────────────────
  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, 0.9, 56),
    new THREE.MeshLambertMaterial({ color: 0x0e3540 }),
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
    const a = (i / 10) * Math.PI * 2
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.2, 0.42), goldMat)
    post.position.set(Math.cos(a) * (R - 0.6), 1.6, Math.sin(a) * (R - 0.6))
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), flameMat)
    flame.position.set(post.position.x, 3.4, post.position.z)
    scene.add(post, flame)
    torches.push(flame)
  }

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

  const swordPivot = new THREE.Group()
  swordPivot.position.set(0.4, 1.06, 0)
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.86, 0.1), new THREE.MeshLambertMaterial({ color: 0xd8f6ff }))
  blade.position.y = 0.5
  const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.12), gold)
  swordPivot.add(blade, hilt)

  player.add(body, head, crown, legs, shield, swordPivot)
  scene.add(player)

  const playerShadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 }),
  )
  playerShadow.rotation.x = -Math.PI / 2
  playerShadow.position.y = 0.02
  scene.add(playerShadow)

  // ── الأعداء ──────────────────────────────────────────────
  const enemies = []
  const enemyBodyMat = new THREE.MeshLambertMaterial({ color: 0x8a3dd6 })
  const enemyEyeMat = new THREE.MeshBasicMaterial({ color: 0xff5a5a })

  // Enemy types with different behaviors
  const ENEMY_TYPES = {
    'standard': { color: 0x8a3dd6, speedMult: 1.0, hp: 1, size: 0.62 },
    'fast': { color: 0xff5a5a, speedMult: 1.4, hp: 1, size: 0.55 },
    'tank': { color: 0x5a8a3d, speedMult: 0.7, hp: 3, size: 0.8 },
    'ranger': { color: 0xffa500, speedMult: 1.1, hp: 2, size: 0.68, attackRange: 4.0 }
  }

  function spawnEnemy(wave) {
    // Select enemy type based on wave difficulty
    const typeNames = Object.keys(ENEMY_TYPES)
    const typeKey = typeNames[Math.floor(Math.random() * typeNames.length)]
    const type = ENEMY_TYPES[typeKey]
    
    const g = new THREE.Group()
    
    // Create enemy mesh based on type
    const enemyColor = type.color
    const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(type.size, 0), new THREE.MeshLambertMaterial({ color: enemyColor }))
    blob.position.y = 0.62
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), enemyEyeMat)
    eyeL.position.set(-0.2, 0.78, 0.5)
    const eyeR = eyeL.clone()
    eyeR.position.x = 0.2
    g.add(blob, eyeL, eyeR)

    // يظهر داخل حلبة المشاعل، وبعيداً عن الفارس — لا يظهر فوقه أبداً
    let x = 0
    let z = 0
    for (let tries = 0; tries < 12; tries++) {
      const a = Math.random() * Math.PI * 2
      const rad = R - 1.8
      x = Math.cos(a) * rad
      z = Math.sin(a) * rad
      if (Math.hypot(x - state.x, z - state.z) > SPAWN_SAFE) break
    }
    g.position.set(x, 0, z)
    scene.add(g)
    
    // Determine stats based on type and wave
    const baseHp = type.hp
    const speedBase = 1.15 + Math.random() * 0.5 + Math.min(wave, 8) * 0.12
    const speed = speedBase * type.speedMult
    const hp = wave >= 5 ? baseHp * (1 + Math.floor(wave / 3)) : baseHp
    const attackRange = type.attackRange || HIT_RANGE
    
    enemies.push({
      group: g,
      x,
      z,
      hp,
      speed,
      touchCd: 0,
      phase: Math.random() * 6,
      type: typeKey,
      attackRange,
    })
  }

  // ── حالة الجولة ──────────────────────────────────────────
  const state = { x: 0, z: 0, health: MAX_HEALTH, kills: 0, wave: 1, score: 0 }
  let running = false
  let gameOver = false
  let attackCd = 0
  let swingT = 0
  let spawnCd = 0
  let hurtFlash = 0
  let invuln = 0
  let facing = 0
  let t = 0

  function clearEnemies() {
    for (const e of enemies) {
      scene.remove(e.group)
      disposeMeshes(e.group)
    }
    enemies.length = 0
  }

  function start() {
    clearEnemies()
    Object.assign(state, { x: 0, z: 0, health: MAX_HEALTH, kills: 0, wave: 1, score: 0 })
    running = true
    gameOver = false
    attackCd = 0
    swingT = 0
    spawnCd = 1.6
    hurtFlash = 0
    invuln = 2.0 // لحظة إعداد قبل أول ضربة
    player.position.set(0, 0, 0)
    // موجة أولى خفيفة: وحش واحد فقط
    spawnEnemy(1)
  }

  function gameOverNow() {
    running = false
    gameOver = true
    noise({ dur: 0.45, gain: 0.14 })
    // Particle effect for game over
    beep({ freq: 200, dur: 0.3, type: 'sine', gain: 0.1 })
  }

  function attack() {
    attackCd = ATTACK_CD
    swingT = 0.26
    let hit = false
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i]
      const dx = e.x - state.x
      const dz = e.z - state.z
      const dist = Math.hypot(dx, dz) || 0.001
      // Use enemy's attackRange if available, otherwise fall back to HIT_RANGE
      const effectiveRange = e.attackRange || HIT_RANGE
      if (dist > effectiveRange) continue
      e.hp -= 1
      hit = true
      if (e.hp <= 0) {
        state.kills += 1
        // Bonus based on enemy type
        const typeBonuses = {
          'standard': 10,
          'fast': 15,
          'tank': 25,
          'ranger': 20
        }
        state.score += typeBonuses[e.type] || 10 + state.wave * 2
        const nextWave = 1 + Math.floor(state.kills / KILLS_PER_WAVE)
        if (nextWave > state.wave) {
          state.wave = nextWave
          // مكافأة الصمود: كل موجة جديدة تعيد بعض الصحة
          state.health = Math.min(MAX_HEALTH, state.health + WAVE_HEAL)
          beep({ freq: 620, dur: 0.2, type: 'triangle', gain: 0.07, slide: 260 })
        }
        scene.remove(e.group)
        disposeMeshes(e.group)
        enemies.splice(i, 1)
      } else {
        // ارتداد: يمنع الوحش من الالتصاق بالفارس
        e.x += (dx / dist) * 1.9
        e.z += (dz / dist) * 1.9
      }
    }
    if (hit) {
      beep({ freq: 520, dur: 0.09, type: 'square', gain: 0.06, slide: 260 })
    } else {
      beep({ freq: 300, dur: 0.05, type: 'sine', gain: 0.03 })
    }
  }

  function hurt(dmg) {
    state.health = Math.max(0, state.health - dmg)
    invuln = INVULN
    hurtFlash = 0.35
    noise({ dur: 0.16, gain: 0.08 })
    // ارتداد لكل من يلامس الفارس، فينفتح ثغرة للهروب
    for (const e of enemies) {
      const dx = e.x - state.x
      const dz = e.z - state.z
      const d = Math.hypot(dx, dz) || 0.001
      if (d < PLAYER_R + 2.2) {
        e.x += (dx / d) * 2.4
        e.z += (dz / d) * 2.4
      }
    }
    if (state.health <= 0) gameOverNow()
  }

  const camTarget = new THREE.Vector3()
  const camDesired = new THREE.Vector3()

  function update(dt) {
    t += dt
    const playing = running && !gameOver

    if (playing) {
      // الحركة
      const mx = input.axis.x
      const mz = -input.axis.y
      const len = Math.hypot(mx, mz)
      if (len > 0.08) {
        const nx = state.x + (mx / Math.max(1, len)) * PLAYER_SPEED * dt
        const nz = state.z + (mz / Math.max(1, len)) * PLAYER_SPEED * dt
        const d = Math.hypot(nx, nz)
        const limit = R - PLAYER_R
        if (d <= limit) {
          state.x = nx
          state.z = nz
        } else {
          state.x = (nx / d) * limit
          state.z = (nz / d) * limit
        }
        facing = Math.atan2(mx, mz)
        player.rotation.y = facing
      }

      // الهجوم — يعمل بالنقرة وبالضغط المطوّل
      attackCd = Math.max(0, attackCd - dt)
      if ((input.held('fire') || input.pressed('jump') || input.held('jump')) && attackCd <= 0) attack()
      swingT = Math.max(0, swingT - dt)
      swordPivot.rotation.z = swingT > 0 ? -1.5 * (swingT / 0.26) : -0.15

      // الأعداء
      const cap = Math.min(ENEMY_MAX, 1 + state.wave)
      spawnCd -= dt
      if (spawnCd <= 0 && enemies.length < cap) {
        spawnEnemy(state.wave)
        spawnCd = Math.max(1.1, 2.8 - state.wave * 0.12)
      }

      invuln = Math.max(0, invuln - dt)

      for (const e of enemies) {
        const dx = state.x - e.x
        const dz = state.z - e.z
        const dist = Math.hypot(dx, dz) || 0.001
        // Use enemy's specific speed if available, otherwise use base speed
        const enemySpeed = e.speed || 1.15
        // يقترب حتى حدّ اللمس ثم يتوقف — لا يزحف داخل الفارس
        if (dist > PLAYER_R + 0.55) {
          e.x += (dx / dist) * enemySpeed * dt
          e.z += (dz / dist) * enemySpeed * dt
        }
        e.group.position.set(e.x, Math.abs(Math.sin(t * 5 + e.phase)) * 0.16, e.z)
        e.group.rotation.y = Math.atan2(dx, dz)
        e.touchCd = Math.max(0, e.touchCd - dt)
        // Ranger enemies have extended touch range
        const touchRange = e.attackRange || (PLAYER_R + 0.8)
        if (dist < touchRange && e.touchCd <= 0 && invuln <= 0) {
          e.touchCd = 0.7
          hurt(TOUCH_DMG)
          if (gameOver) break
        }
      }
    } else {
      // مشهد خامل خلف شاشات القوائم
      player.rotation.y = Math.sin(t * 0.5) * 0.6
      swordPivot.rotation.z = -0.15 + Math.sin(t * 1.6) * 0.1
    }

    hurtFlash = Math.max(0, hurtFlash - dt)

    // المرئيات
    player.position.set(state.x, 0, state.z)
    playerShadow.position.set(state.x, 0.02, state.z)
    // وميض الفارس عند الإصابة
    steel.emissive.setHex(hurtFlash > 0 && Math.floor(t * 30) % 2 === 0 ? 0x992222 : 0x000000)
    body.scale.setScalar(invuln > 0 && hurtFlash <= 0 && Math.floor(t * 12) % 2 === 0 ? 0.96 : 1)
    for (const f of torches) {
      f.scale.setScalar(1 + Math.sin(t * 7 + f.position.x) * 0.12)
    }
    inner.material.opacity = 0.5 + Math.sin(t * 2.4) * 0.2

    // الكاميرا
    camDesired.set(state.x * 0.55, 13.4, state.z * 0.55 + 13.6)
    camera.position.lerp(camDesired, Math.min(1, dt * 3.2))
    camTarget.set(state.x * 0.8, 0.9, state.z * 0.8)
    camera.lookAt(camTarget)
  }

  function resize(next) {
    aspect = next.aspect || next.width / Math.max(1, next.height)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }

  player.position.set(0, 0, 0)
  camera.position.set(0, 13.4, 13.6)
  camera.lookAt(0, 0.9, 0)

  return {
    scene,
    camera,
    update,
    resize,
    start,
    input,
    state() {
      return {
        running,
        gameOver,
        score: state.score,
        health: Math.round(state.health),
        maxHealth: MAX_HEALTH,
        wave: state.wave,
        kills: state.kills,
        enemies: enemies.length,
        hurt: hurtFlash > 0,
        invuln: invuln > 0,
        radius: clamp(Math.hypot(state.x, state.z), 0, R),
      }
    },
  }
}
