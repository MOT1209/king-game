// Blender models for items, tools and animals. Until they load, or if loading
// fails, every function returns null/false and the game paints its own shapes.
import {
  Box3,
  BufferAttribute,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  NearestFilter,
} from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import blocksUrl from './assets/blocks.png?url'
import iconsUrl from './assets/icons.png?url'
import modelsUrl from './assets/models.glb?url'

// Side length of one inventory icon in the strip.
const ICON_TILE = 16
// Faces in the strip, left to right (BLOCK_FACES in export_game.py), and their size.
const BLOCK_TILE = 32
const BLOCK_FACES = [
  'crafting_table_top',
  'crafting_table_side',
  'crafting_table_front',
  'furnace_top',
  'furnace_side',
  'furnace_front',
  'furnace_front_lit',
]
// Swing order: neighbours move in opposite directions, diagonal legs together.
const LEG_ORDER = ['leg_front_left', 'leg_front_right', 'leg_back_right', 'leg_back_left', 'leg_left', 'leg_right']

let models = null
let icons = null
let blocks = null

// Darken sides and undersides like the terrain does, because the materials are unlit.
function bakeFaceShade(geometry) {
  const normal = geometry.getAttribute('normal')
  const shade = new Float32Array(normal.count * 3)
  for (let i = 0; i < normal.count; i++) {
    const y = normal.getY(i)
    const value = y > 0.5 ? 1 : y < -0.5 ? 0.55 : Math.abs(normal.getX(i)) > 0.5 ? 0.72 : 0.86
    shade.fill(value, i * 3, i * 3 + 3)
  }
  geometry.setAttribute('color', new BufferAttribute(shade, 3))
}

export async function loadModels() {
  const [image, faces] = [iconsUrl, blocksUrl].map((url) => Object.assign(new Image(), { src: url }))
  const [gltf] = await Promise.all([new GLTFLoader().loadAsync(modelsUrl), image.decode(), faces.decode()])
  const unlit = new Map()
  gltf.scene.traverse((node) => {
    if (!node.isMesh) return
    const source = node.material
    let material = unlit.get(source)
    if (!material) {
      if (source.map) {
        // Mipmaps would mix neighbouring sprites of the shared atlas.
        source.map.minFilter = NearestFilter
        source.map.generateMipmaps = false
      }
      material = new MeshBasicMaterial({ map: source.map, alphaTest: 0.5, vertexColors: true })
      unlit.set(source, material)
    }
    node.material = material
    bakeFaceShade(node.geometry)
  })
  models = gltf.scene
  icons = image
  blocks = faces
}

// Draw a block face over its tile in the atlas, if it was modelled in Blender.
export function drawBlockTile(ctx, name, x, y, size) {
  const slot = BLOCK_FACES.indexOf(name)
  if (blocks && slot >= 0) ctx.drawImage(blocks, slot * BLOCK_TILE, 0, BLOCK_TILE, BLOCK_TILE, x, y, size, size)
}

// A new mesh for a dropped item; geometry and material are shared, so do not dispose them.
export function itemMesh(item) {
  const node = models?.getObjectByName(item)
  return node?.isMesh ? node.clone() : null
}

// Draw the item's icon over the whole canvas; false when there is no icon for it.
export function drawItemIcon(ctx, item, size) {
  const slot = models?.getObjectByName(item)?.userData.icon
  if (typeof slot !== 'number') return false
  ctx.drawImage(icons, slot * ICON_TILE, 0, ICON_TILE, ICON_TILE, 0, 0, size, size)
  return true
}

// A creature scaled to `height` with its own material, so it can be lit and tinted alone.
export function creatureModel(id, variant, height) {
  const source = (variant % 4 === 0 && models?.getObjectByName(`${id}_b`)) || models?.getObjectByName(id)
  if (!source) return null
  const root = source.clone()
  let material = null
  root.traverse((node) => {
    if (!(node instanceof Mesh)) return
    material ??= node.material.clone()
    node.material = material
  })
  root.scale.setScalar(height / new Box3().setFromObject(root).max.y)
  const legs = LEG_ORDER.map((leg) => root.getObjectByName(`${source.name}_${leg}`)).filter(Boolean)
  const group = new Group()
  group.add(root)
  return { group, legs, materials: [material], colors: [new Color(1, 1, 1)] }
}
