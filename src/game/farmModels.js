/**
 * نماذج المزرعة (GLB من Blender) — تُحمّل مرة واحدة وتُستنسخ عند الطلب.
 * أي نموذج يفشل تحميله يبقى null فيلجأ المشهد إلى النموذج الإجرائي القديم.
 * SkeletonUtils.clone ضرورية للمزارع المُجهّز بهيكل عظمي حتى تعمل عظامه بعد الاستنساخ.
 */
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone as skeletonClone } from 'three/addons/utils/SkeletonUtils.js'

const NAMES = ['farmer', 'chicken', 'cow', 'barn', 'silo', 'well', 'fence', 'tree', 'bush', 'rock']
for (const c of ['radish', 'carrot', 'wheat', 'tomato', 'pumpkin', 'corn']) {
  for (let i = 0; i < 3; i++) NAMES.push(`${c}_${i}`)
}
for (const n of ['watering_can', 'basket', 'windmill', 'sprinkler', 'sheep', 'bee', 'market_stall', 'cloud', 'sunflower', 'scarecrow', 'wood_pile', 'hay_bale', 'golden_shovel']) {
  NAMES.push(n)
}

let cache = null

export function loadFarmModels() {
  if (cache) return cache
  cache = (async () => {
    const loader = new GLTFLoader()
    const out = {}
    await Promise.all(
      NAMES.map(async (name) => {
        try {
          out[name] = await loader.loadAsync(`/models/farm/${name}.glb`)
        } catch {
          out[name] = null
        }
      }),
    )
    return out
  })()
  return cache
}

/** يستنسخ مشهد النموذج (آمن للعظمي وغير العظمي معًا). */
export function cloneModel(entry) {
  if (!entry || !entry.scene) return null
  return skeletonClone(entry.scene)
}
