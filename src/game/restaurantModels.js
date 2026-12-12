/**
 * نماذج المطعم (GLB من Blender — public/models/restaurant) — تُحمّل مرة واحدة وتُستنسخ عند الطلب.
 * أي نموذج يفشل تحميله يبقى null فيلجأ المشهد إلى بديل إجرائي بسيط.
 */
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone as skeletonClone } from 'three/addons/utils/SkeletonUtils.js'

const NAMES = [
  'restaurant_building', 'counter', 'stove', 'brick_oven', 'table', 'chair',
  'chef', 'customer_a', 'customer_b', 'customer_c', 'plate',
  'dish_salad', 'dish_soup', 'dish_pumpkin_pie', 'dish_egg', 'dish_bread', 'dish_corn',
  'drink_cup', 'menu_board', 'pendant_lamp', 'cash_register', 'serving_tray', 'plant_pot',
]

let cache = null

export function loadRestaurantModels() {
  if (cache) return cache
  cache = (async () => {
    const loader = new GLTFLoader()
    const out = {}
    await Promise.all(
      NAMES.map(async (name) => {
        try {
          out[name] = await loader.loadAsync(`/models/restaurant/${name}.glb`)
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
