// King Craft (Block World) game source.
// Recovered from the original minified build: identifiers are still short;
// rename them gradually as each part is worked on.
import {
  BoxGeometry as ai,
  BufferAttribute as Ae,
  BufferGeometry as Mn,
  CanvasTexture as ic,
  ClampToEdgeWrapping as Bn,
  Color as Kt,
  DoubleSide as _n,
  DynamicDrawUsage as Op,
  EdgesGeometry as sx,
  Group as Ks,
  InstancedMesh as ex,
  LineBasicMaterial as md,
  LineSegments as ix,
  Matrix4 as fe,
  Mesh as Ke,
  MeshBasicMaterial as lr,
  NearestFilter as we,
  Object3D as ze,
  PerspectiveCamera as an,
  PlaneGeometry as cr,
  Quaternion as Es,
  RepeatWrapping as tr,
  SRGBColorSpace as on,
  Scene as jv,
  ShaderMaterial as Sn,
  Sprite as Jv,
  SpriteMaterial as fd,
  Vector3 as k,
  WebGLRenderer as Kv,
} from 'three'
import { creatureModel, drawBlockTile, drawItemIcon, itemMesh, loadModels } from './models.js'

const st = 16,
  Yt = 96,
  _t = 16,
  to = st * Yt * _t,
  Ye = 34,
  df = 1,
  ff = 600,
  Qs = 20,
  Rh = 1e3 / Qs,
  co = 1.8,
  pf = 1.62,
  Ch = 0.6,
  bc = 5.5,
  Ec = 6.5,
  ps = -28,
  Vl = -60,
  mf = 4.3,
  gf = 5.9,
  wc = 11,
  _f = 8.6,
  pr = 3.2,
  Ko = 0.82,
  vf = 0.995,
  Ac = 0.72,
  Lh = 0.55,
  Tc = 3.5,
  xf = 1,
  Rc = 20,
  Si = 20,
  Mi = 20,
  Ei = 10,
  Ph = 9,
  Sf = 1,
  Mf = 4,
  yf = Ph * (Mf + Sf),
  ke = Ph,
  Wl = 64,
  bf = 1,
  Ih = 6,
  Dh = 2,
  Nh = 12,
  Ef = 0.55,
  wf = 160,
  Af = 24,
  Tf = 20,
  Rf = 300,
  Cc = 1.6,
  ti = 15,
  We = 16,
  // Atlas pixels per tile; painted tiles are 16 px and scaled up, Blender ones are 32 px.
  wn = 32,
  Cf = 60,
  Lf = 2,
  Li = {
    low: {
      renderDistance: 4,
      pixelRatioCap: 1,
      particles: 60,
      entityShadows: !1,
      clouds: !1,
      fogDensity: 1.35,
    },
    medium: {
      renderDistance: 6,
      pixelRatioCap: 1.5,
      particles: 160,
      entityShadows: !1,
      clouds: !0,
      fogDensity: 1,
    },
    high: {
      renderDistance: 9,
      pixelRatioCap: 2,
      particles: 320,
      entityShadows: !0,
      clouds: !0,
      fogDensity: 0.85,
    },
  },
  Pf = 0.3,
  If = 0.9,
  Df = 0.2,
  // Longest physics step. Bigger steps cut the jump short of one block on slow phones.
  Nf = 1 / 60,
  Uf = 3.2,
  Of = 7,
  w = {
    AIR: 0,
    STONE: 1,
    GRASS: 2,
    DIRT: 3,
    COBBLESTONE: 4,
    SAND: 5,
    SANDSTONE: 6,
    GRAVEL: 7,
    WATER: 8,
    LOG: 9,
    LEAVES: 10,
    PLANKS: 11,
    GLASS: 12,
    COAL_ORE: 13,
    COPPER_ORE: 14,
    FERRITE_ORE: 15,
    AURUM_ORE: 16,
    AETHERITE_ORE: 17,
    EMBER_ORE: 18,
    BEDROCK: 19,
    SNOW_BLOCK: 20,
    SNOW_GRASS: 21,
    ICE: 22,
    PERMAFROST: 23,
    FROSTGLASS: 24,
    GLOWCRYSTAL: 25,
    ICICLE: 26,
    CACTUS: 27,
    TALL_GRASS: 28,
    FLOWER_RED: 29,
    FLOWER_YELLOW: 30,
    FLOWER_BLUE: 31,
    MUSHROOM_RED: 32,
    MUSHROOM_BROWN: 33,
    DEAD_BUSH: 34,
    TORCH: 35,
    CRAFTING_TABLE: 36,
    FURNACE: 37,
    FURNACE_LIT: 38,
    CHEST: 39,
    BED: 40,
    DOOR_CLOSED: 41,
    DOOR_OPEN: 42,
    BRICKS: 43,
    STONE_BRICKS: 44,
    MOSSY_STONE: 45,
    SANDSTONE_BRICKS: 46,
    EMBERSTONE: 47,
    EMBERSTONE_BRICKS: 48,
    RUSTROCK: 49,
    RUSTROCK_BRICKS: 50,
    EMBERLIGHT: 51,
    UNDERSTONE: 52,
    UNDERSTONE_BRICKS: 53,
    FUME_VENT: 54,
    FARMLAND: 55,
    FARMLAND_WET: 56,
    WHEAT_0: 57,
    WHEAT_1: 58,
    WHEAT_2: 59,
    WHEAT_3: 60,
    LOG_PINE: 61,
    LEAVES_PINE: 62,
    LOG_DUNE: 63,
    LEAVES_DUNE: 64,
    CLAY: 65,
    VOIDROCK: 66,
    WOOL: 67,
    WOOL_RED: 68,
    WOOL_BLUE: 69,
    WOOL_YELLOW: 70,
    FERRO_LANTERN: 71,
    CAMPFIRE: 72,
    GLOWSHROOM: 73,
    CRYSTAL_BLOCK: 74,
    AURUM_BLOCK: 75,
    FERRITE_BLOCK: 76,
    COPPER_BLOCK: 77,
    COAL_BLOCK: 78,
    SAPLING_SABLE: 79,
    SAPLING_PINE: 80,
    SAPLING_DUNE: 81,
    DEWBERRY_FULL: 82,
    DEWBERRY_EMPTY: 83,
    ROSESTONE: 84,
    PALESTONE: 85,
    STRAW_BALE: 86,
    WOOL_GREEN: 87,
    WOOL_BLACK: 88,
  },
  Hn = [];
function ct(i, t, e, n = {}) {
  const s = {
    id: i,
    name: t,
    tiles: e,
    render: n.render ?? "cube",
    solid: n.solid ?? !0,
    opaque: n.opaque ?? !0,
    lightFilter: n.lightFilter ?? (n.opaque === !1 ? 0 : 15),
    lightEmit: n.lightEmit ?? 0,
    hardness: n.hardness ?? 1,
    tool: n.tool === void 0 ? "pickaxe" : n.tool,
    tier: n.tier ?? 0,
    drops: n.drops ?? "self",
    material: n.material ?? "stone",
    stackSize: n.stackSize ?? Wl,
    liquid: n.liquid,
    replaceable: n.replaceable,
    flammable: n.flammable,
    interactive: n.interactive,
    growth: n.growth,
    needsSupport: n.needsSupport,
    climbable: n.climbable,
    creativeHidden: n.creativeHidden,
    fallHazard: n.fallHazard,
    saplingOf: n.saplingOf,
    plantedOn: n.plantedOn,
    particleTile: n.particleTile,
    emissiveTint: n.emissiveTint,
    facing: n.facing,
  };
  return ((Hn[i] = s), s);
}
ct(
  w.AIR,
  "air",
  { all: "air" },
  {
    render: "cube",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    hardness: 0,
    tool: null,
    drops: "none",
    creativeHidden: !0,
  },
);
ct(
  w.STONE,
  "stone",
  { all: "stone" },
  {
    hardness: 1.6,
    tool: "pickaxe",
    tier: 1,
    drops: [{ item: "cobblestone", min: 1, max: 1 }],
    material: "stone",
  },
);
ct(
  w.GRASS,
  "grass",
  { top: "grass_top", bottom: "dirt", side: "grass_side" },
  {
    hardness: 0.7,
    tool: "shovel",
    drops: [{ item: "dirt", min: 1, max: 1 }],
    material: "grass",
  },
);
ct(
  w.DIRT,
  "dirt",
  { all: "dirt" },
  { hardness: 0.6, tool: "shovel", material: "dirt" },
);
ct(
  w.COBBLESTONE,
  "cobblestone",
  { all: "cobblestone" },
  { hardness: 1.8, tool: "pickaxe", tier: 1, material: "stone" },
);
ct(
  w.SAND,
  "sand",
  { all: "sand" },
  { hardness: 0.5, tool: "shovel", material: "sand" },
);
ct(
  w.SANDSTONE,
  "sandstone",
  { top: "sandstone_top", bottom: "sandstone_top", side: "sandstone_side" },
  { hardness: 1.4, tool: "pickaxe", tier: 1, material: "stone" },
);
ct(
  w.GRAVEL,
  "gravel",
  { all: "gravel" },
  {
    hardness: 0.65,
    tool: "shovel",
    material: "sand",
    drops: [
      { item: "gravel", min: 1, max: 1, chance: 0.85 },
      { item: "stone_shard", min: 1, max: 1, chance: 0.15 },
    ],
  },
);
ct(
  w.WATER,
  "water",
  { all: "water" },
  {
    render: "liquid",
    solid: !1,
    opaque: !1,
    lightFilter: 1,
    hardness: -1,
    tool: null,
    drops: "none",
    liquid: !0,
    replaceable: !0,
    material: "liquid",
    stackSize: 1,
    creativeHidden: !0,
    particleTile: "water",
  },
);
ct(
  w.LOG,
  "log",
  { top: "log_top", bottom: "log_top", side: "log_side" },
  { hardness: 2, tool: "axe", material: "wood", flammable: !0 },
);
ct(
  w.LEAVES,
  "leaves",
  { all: "leaves" },
  {
    hardness: 0.25,
    tool: "shears",
    opaque: !1,
    lightFilter: 2,
    material: "plant",
    flammable: !0,
    drops: [
      { item: "sapling_sable", min: 1, max: 1, chance: 0.12 },
      { item: "apple", min: 1, max: 1, chance: 0.05 },
      { item: "stick", min: 1, max: 2, chance: 0.1 },
    ],
  },
);
ct(
  w.PLANKS,
  "planks",
  { all: "planks" },
  { hardness: 1.1, tool: "axe", material: "wood", flammable: !0 },
);
ct(
  w.GLASS,
  "glass",
  { all: "glass" },
  {
    hardness: 0.4,
    tool: "pickaxe",
    opaque: !1,
    lightFilter: 0,
    drops: "none",
    material: "glass",
  },
);
ct(
  w.COAL_ORE,
  "coal_ore",
  { all: "coal_ore" },
  {
    hardness: 2.2,
    tool: "pickaxe",
    tier: 1,
    drops: [{ item: "coal", min: 1, max: 1 }],
    material: "stone",
  },
);
ct(
  w.COPPER_ORE,
  "copper_ore",
  { all: "copper_ore" },
  {
    hardness: 2.4,
    tool: "pickaxe",
    tier: 1,
    drops: [{ item: "raw_copper", min: 2, max: 3 }],
    material: "stone",
  },
);
ct(
  w.FERRITE_ORE,
  "ferrite_ore",
  { all: "ferrite_ore" },
  {
    hardness: 2.8,
    tool: "pickaxe",
    tier: 2,
    drops: [{ item: "raw_ferrite", min: 1, max: 1 }],
    material: "stone",
  },
);
ct(
  w.AURUM_ORE,
  "aurum_ore",
  { all: "aurum_ore" },
  {
    hardness: 3,
    tool: "pickaxe",
    tier: 3,
    drops: [{ item: "raw_aurum", min: 1, max: 1 }],
    material: "stone",
  },
);
ct(
  w.AETHERITE_ORE,
  "aetherite_ore",
  { all: "aetherite_ore" },
  {
    hardness: 3.4,
    tool: "pickaxe",
    tier: 3,
    drops: [{ item: "aetherite_gem", min: 1, max: 1 }],
    material: "gem",
  },
);
ct(
  w.EMBER_ORE,
  "ember_ore",
  { all: "ember_ore" },
  {
    hardness: 2.9,
    tool: "pickaxe",
    tier: 2,
    drops: [{ item: "ember_dust", min: 3, max: 5 }],
    material: "stone",
    lightEmit: 4,
  },
);
ct(
  w.BEDROCK,
  "bedrock",
  { all: "bedrock" },
  {
    hardness: -1,
    tool: "pickaxe",
    tier: 99,
    drops: "none",
    material: "stone",
    creativeHidden: !0,
  },
);
ct(
  w.SNOW_BLOCK,
  "snow_block",
  { all: "snow" },
  { hardness: 0.4, tool: "shovel", material: "snow" },
);
ct(
  w.SNOW_GRASS,
  "snow_grass",
  { top: "snow", bottom: "dirt", side: "snow_grass_side" },
  {
    hardness: 0.7,
    tool: "shovel",
    drops: [{ item: "dirt", min: 1, max: 1 }],
    material: "snow",
  },
);
ct(
  w.ICE,
  "ice",
  { all: "ice" },
  {
    hardness: 0.6,
    tool: "pickaxe",
    tier: 1,
    opaque: !1,
    lightFilter: 3,
    drops: "none",
    material: "glass",
  },
);
ct(
  w.PERMAFROST,
  "permafrost",
  { all: "permafrost" },
  { hardness: 2.4, tool: "pickaxe", tier: 1, material: "stone" },
);
ct(
  w.FROSTGLASS,
  "frostglass",
  { all: "frostglass" },
  {
    hardness: 0.7,
    tool: "pickaxe",
    tier: 1,
    opaque: !1,
    lightFilter: 2,
    drops: "self",
    material: "glass",
  },
);
ct(
  w.GLOWCRYSTAL,
  "glowcrystal",
  { all: "glowcrystal" },
  {
    hardness: 0.8,
    tool: "pickaxe",
    tier: 1,
    opaque: !1,
    lightFilter: 4,
    lightEmit: 13,
    material: "gem",
    needsSupport: !0,
  },
);
ct(
  w.ICICLE,
  "icicle",
  { all: "icicle" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    hardness: 0.3,
    tool: "pickaxe",
    drops: "none",
    material: "glass",
    needsSupport: !0,
    fallHazard: !0,
  },
);
ct(
  w.CACTUS,
  "cactus",
  { top: "cactus_top", bottom: "cactus_top", side: "cactus_side" },
  { hardness: 0.6, tool: null, material: "plant", needsSupport: !0 },
);
ct(
  w.TALL_GRASS,
  "tall_grass",
  { all: "tall_grass" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 1,
    hardness: 0.1,
    tool: "shears",
    material: "plant",
    flammable: !0,
    needsSupport: !0,
    drops: [
      { item: "seeds", min: 1, max: 2, chance: 0.3 },
      { item: "tall_grass", min: 1, max: 1, chance: 0.6 },
    ],
  },
);
ct(
  w.FLOWER_RED,
  "flower_red",
  { all: "flower_red" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 1,
    hardness: 0.1,
    tool: null,
    material: "plant",
    needsSupport: !0,
  },
);
ct(
  w.FLOWER_YELLOW,
  "flower_yellow",
  { all: "flower_yellow" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 1,
    hardness: 0.1,
    tool: null,
    material: "plant",
    needsSupport: !0,
  },
);
ct(
  w.FLOWER_BLUE,
  "flower_blue",
  { all: "flower_blue" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 1,
    hardness: 0.1,
    tool: null,
    material: "plant",
    needsSupport: !0,
  },
);
ct(
  w.MUSHROOM_RED,
  "mushroom_red",
  { all: "mushroom_red" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 1,
    hardness: 0.1,
    tool: null,
    material: "plant",
    needsSupport: !0,
  },
);
ct(
  w.MUSHROOM_BROWN,
  "mushroom_brown",
  { all: "mushroom_brown" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 1,
    hardness: 0.1,
    tool: null,
    material: "plant",
    needsSupport: !0,
  },
);
ct(
  w.DEAD_BUSH,
  "dead_bush",
  { all: "dead_bush" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 1,
    hardness: 0.1,
    tool: null,
    material: "plant",
    flammable: !0,
    needsSupport: !0,
    drops: [{ item: "stick", min: 1, max: 2, chance: 0.7 }],
  },
);
ct(
  w.TORCH,
  "torch",
  { all: "torch" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    lightEmit: 14,
    hardness: 0.05,
    tool: null,
    material: "wood",
    needsSupport: !0,
    emissiveTint: [1, 0.85, 0.5],
    particleTile: "torch",
  },
);
ct(
  w.CRAFTING_TABLE,
  "crafting_table",
  {
    top: "crafting_table_top",
    bottom: "planks",
    side: "crafting_table_side",
    front: "crafting_table_front",
  },
  {
    hardness: 1.6,
    tool: "axe",
    material: "wood",
    interactive: "crafting",
    flammable: !0,
  },
);
// The side its fire hole faces (a face index: 0 +x, 1 -x, 4 +z, 5 -z) is part of a
// furnace's block id. The burning furnace is always the next id.
const FURNACE_IDS = { 5: w.FURNACE, 0: 89, 1: 91, 4: 93 };
for (const [facing, id] of Object.entries(FURNACE_IDS))
  for (const lit of [0, 1])
    ct(
      id + lit,
      `furnace${lit ? "_lit" : ""}${id === w.FURNACE ? "" : `_${facing}`}`,
      {
        top: "furnace_top",
        bottom: "furnace_top",
        side: "furnace_side",
        front: lit ? "furnace_front_lit" : "furnace_front",
      },
      {
        facing: Number(facing),
        hardness: 2.4,
        tool: "pickaxe",
        tier: 1,
        material: "stone",
        interactive: "furnace",
        drops: [{ item: "furnace", min: 1, max: 1 }],
        ...(lit && { lightEmit: 12, emissiveTint: [1, 0.7, 0.35] }),
        creativeHidden: id + lit !== w.FURNACE,
      },
    );
ct(
  w.CHEST,
  "chest",
  {
    top: "chest_top",
    bottom: "chest_top",
    side: "chest_side",
    front: "chest_front",
  },
  {
    hardness: 1.6,
    tool: "axe",
    material: "wood",
    interactive: "chest",
    flammable: !0,
  },
);
ct(
  w.BED,
  "bed",
  { top: "bed_top", bottom: "planks", side: "bed_side" },
  {
    render: "cube",
    solid: !0,
    hardness: 0.9,
    tool: null,
    material: "wool",
    interactive: "bed",
    opaque: !1,
    lightFilter: 0,
    stackSize: 1,
  },
);
ct(
  w.DOOR_CLOSED,
  "door_closed",
  { all: "door" },
  {
    hardness: 1.4,
    tool: "axe",
    material: "wood",
    interactive: "door",
    opaque: !1,
    lightFilter: 0,
    drops: [{ item: "door_closed", min: 1, max: 1 }],
    stackSize: 1,
  },
);
ct(
  w.DOOR_OPEN,
  "door_open",
  { all: "door" },
  {
    hardness: 1.4,
    tool: "axe",
    material: "wood",
    interactive: "door",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    drops: [{ item: "door_closed", min: 1, max: 1 }],
    creativeHidden: !0,
    stackSize: 1,
  },
);
ct(
  w.BRICKS,
  "bricks",
  { all: "bricks" },
  { hardness: 2.1, tool: "pickaxe", tier: 1, material: "stone" },
);
ct(
  w.STONE_BRICKS,
  "stone_bricks",
  { all: "stone_bricks" },
  { hardness: 2, tool: "pickaxe", tier: 1, material: "stone" },
);
ct(
  w.MOSSY_STONE,
  "mossy_stone",
  { all: "mossy_stone" },
  { hardness: 2, tool: "pickaxe", tier: 1, material: "stone" },
);
ct(
  w.SANDSTONE_BRICKS,
  "sandstone_bricks",
  { all: "sandstone_bricks" },
  { hardness: 1.8, tool: "pickaxe", tier: 1, material: "stone" },
);
ct(
  w.EMBERSTONE,
  "emberstone",
  { all: "emberstone" },
  { hardness: 2.6, tool: "pickaxe", tier: 2, material: "stone" },
);
ct(
  w.EMBERSTONE_BRICKS,
  "emberstone_bricks",
  { all: "emberstone_bricks" },
  { hardness: 2.6, tool: "pickaxe", tier: 2, material: "stone" },
);
ct(
  w.RUSTROCK,
  "rustrock",
  { all: "rustrock" },
  { hardness: 2.6, tool: "pickaxe", tier: 2, material: "stone" },
);
ct(
  w.RUSTROCK_BRICKS,
  "rustrock_bricks",
  { all: "rustrock_bricks" },
  { hardness: 2.6, tool: "pickaxe", tier: 2, material: "stone" },
);
ct(
  w.EMBERLIGHT,
  "emberlight",
  { all: "emberlight" },
  {
    hardness: 1.2,
    tool: "pickaxe",
    tier: 1,
    material: "gem",
    lightEmit: 15,
    emissiveTint: [1, 0.75, 0.4],
  },
);
ct(
  w.UNDERSTONE,
  "understone",
  { all: "understone" },
  {
    hardness: 2.2,
    tool: "pickaxe",
    tier: 1,
    drops: [{ item: "cobbled_understone", min: 1, max: 1 }],
    material: "stone",
  },
);
ct(
  w.UNDERSTONE_BRICKS,
  "understone_bricks",
  { all: "understone_bricks" },
  { hardness: 2.2, tool: "pickaxe", tier: 1, material: "stone" },
);
ct(
  w.FUME_VENT,
  "fume_vent",
  { all: "fume_vent" },
  {
    hardness: 2,
    tool: "pickaxe",
    tier: 1,
    material: "stone",
    interactive: "fume",
  },
);
ct(
  w.FARMLAND,
  "farmland",
  { top: "farmland", bottom: "dirt", side: "dirt" },
  {
    hardness: 0.6,
    tool: "shovel",
    drops: [{ item: "dirt", min: 1, max: 1 }],
    material: "dirt",
  },
);
ct(
  w.FARMLAND_WET,
  "farmland_wet",
  { top: "farmland_wet", bottom: "dirt", side: "dirt" },
  {
    hardness: 0.6,
    tool: "shovel",
    drops: [{ item: "dirt", min: 1, max: 1 }],
    material: "dirt",
    creativeHidden: !0,
  },
);
const kf = ["wheat_0", "wheat_1", "wheat_2", "wheat_3"];
for (let i = 0; i < 4; i++)
  ct(
    w.WHEAT_0 + i,
    `wheat_${i}`,
    { all: kf[i] },
    {
      render: "cross",
      solid: !1,
      opaque: !1,
      lightFilter: 0,
      hardness: 0.05,
      tool: null,
      material: "plant",
      needsSupport: !0,
      growth: {
        stage: i,
        next: i < 3 ? w.WHEAT_0 + i + 1 : null,
        crop: "wheat",
      },
      drops:
        i === 3
          ? [
              { item: "wheat", min: 1, max: 1 },
              { item: "seeds", min: 1, max: 3 },
            ]
          : [{ item: "seeds", min: 1, max: 1 }],
      creativeHidden: i !== 3,
      stackSize: Wl,
    },
  );
ct(
  w.LOG_PINE,
  "log_pine",
  { top: "log_pine_top", bottom: "log_pine_top", side: "log_pine_side" },
  { hardness: 2, tool: "axe", material: "wood", flammable: !0 },
);
ct(
  w.LEAVES_PINE,
  "leaves_pine",
  { all: "leaves_pine" },
  {
    hardness: 0.25,
    tool: "shears",
    opaque: !1,
    lightFilter: 2,
    material: "plant",
    flammable: !0,
    drops: [
      { item: "sapling_pine", min: 1, max: 1, chance: 0.12 },
      { item: "stick", min: 1, max: 2, chance: 0.08 },
    ],
  },
);
ct(
  w.LOG_DUNE,
  "log_dune",
  { top: "log_dune_top", bottom: "log_dune_top", side: "log_dune_side" },
  { hardness: 2, tool: "axe", material: "wood", flammable: !0 },
);
ct(
  w.LEAVES_DUNE,
  "leaves_dune",
  { all: "leaves_dune" },
  {
    hardness: 0.25,
    tool: "shears",
    opaque: !1,
    lightFilter: 2,
    material: "plant",
    flammable: !0,
    drops: [{ item: "sapling_dune", min: 1, max: 1, chance: 0.12 }],
  },
);
ct(
  w.CLAY,
  "clay",
  { all: "clay" },
  {
    hardness: 0.6,
    tool: "shovel",
    drops: [{ item: "clay_ball", min: 4, max: 4 }],
    material: "dirt",
  },
);
ct(
  w.VOIDROCK,
  "voidrock",
  { all: "voidrock" },
  { hardness: 8, tool: "pickaxe", tier: 3, material: "stone" },
);
ct(
  w.WOOL,
  "wool",
  { all: "wool_white" },
  { hardness: 0.8, tool: null, material: "wool", flammable: !0 },
);
ct(
  w.WOOL_RED,
  "wool_red",
  { all: "wool_red" },
  { hardness: 0.8, tool: null, material: "wool", flammable: !0 },
);
ct(
  w.WOOL_BLUE,
  "wool_blue",
  { all: "wool_blue" },
  { hardness: 0.8, tool: null, material: "wool", flammable: !0 },
);
ct(
  w.WOOL_YELLOW,
  "wool_yellow",
  { all: "wool_yellow" },
  { hardness: 0.8, tool: null, material: "wool", flammable: !0 },
);
ct(
  w.FERRO_LANTERN,
  "ferro_lantern",
  { all: "ferro_lantern" },
  {
    hardness: 1.4,
    tool: "pickaxe",
    tier: 1,
    material: "metal",
    lightEmit: 15,
    emissiveTint: [1, 0.9, 0.7],
  },
);
ct(
  w.CAMPFIRE,
  "campfire",
  { top: "campfire_top", bottom: "log_top", side: "campfire_side" },
  {
    hardness: 1.2,
    tool: "axe",
    material: "wood",
    lightEmit: 13,
    opaque: !1,
    lightFilter: 0,
    solid: !1,
    emissiveTint: [1, 0.6, 0.3],
  },
);
ct(
  w.GLOWSHROOM,
  "glowshroom",
  { all: "glowshroom" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    lightEmit: 7,
    hardness: 0.1,
    tool: null,
    material: "plant",
    needsSupport: !0,
    emissiveTint: [0.5, 0.9, 1],
  },
);
ct(
  w.CRYSTAL_BLOCK,
  "crystal_block",
  { all: "crystal_block" },
  {
    hardness: 2.4,
    tool: "pickaxe",
    tier: 3,
    material: "gem",
    opaque: !1,
    lightFilter: 3,
  },
);
ct(
  w.AURUM_BLOCK,
  "aurum_block",
  { all: "aurum_block" },
  { hardness: 2.6, tool: "pickaxe", tier: 3, material: "metal" },
);
ct(
  w.FERRITE_BLOCK,
  "ferrite_block",
  { all: "ferrite_block" },
  { hardness: 3.2, tool: "pickaxe", tier: 2, material: "metal" },
);
ct(
  w.COPPER_BLOCK,
  "copper_block",
  { all: "copper_block" },
  { hardness: 2.8, tool: "pickaxe", tier: 2, material: "metal" },
);
ct(
  w.COAL_BLOCK,
  "coal_block",
  { all: "coal_block" },
  { hardness: 2.4, tool: "pickaxe", tier: 1, material: "stone", flammable: !0 },
);
ct(
  w.SAPLING_SABLE,
  "sapling_sable",
  { all: "sapling_sable" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    hardness: 0.05,
    tool: null,
    material: "plant",
    needsSupport: !0,
    plantedOn: ["grass", "dirt", "farmland"],
    saplingOf: "tree_sable",
  },
);
ct(
  w.SAPLING_PINE,
  "sapling_pine",
  { all: "sapling_pine" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    hardness: 0.05,
    tool: null,
    material: "plant",
    needsSupport: !0,
    plantedOn: ["grass", "dirt", "snow_grass", "snow_block", "farmland"],
    saplingOf: "tree_pine",
  },
);
ct(
  w.SAPLING_DUNE,
  "sapling_dune",
  { all: "sapling_dune" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    hardness: 0.05,
    tool: null,
    material: "plant",
    needsSupport: !0,
    plantedOn: ["sand", "dirt", "farmland"],
    saplingOf: "tree_dune",
  },
);
ct(
  w.DEWBERRY_FULL,
  "dewberry_full",
  { all: "dewberry_full" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    hardness: 0.1,
    tool: null,
    material: "plant",
    needsSupport: !0,
    growth: { stage: 1, next: null, crop: "dewberry" },
    drops: [
      { item: "dewberry", min: 1, max: 2 },
      { item: "dewberry_full", min: 1, max: 1, chance: 0.5 },
    ],
  },
);
ct(
  w.DEWBERRY_EMPTY,
  "dewberry_empty",
  { all: "dewberry_empty" },
  {
    render: "cross",
    solid: !1,
    opaque: !1,
    lightFilter: 0,
    hardness: 0.1,
    tool: null,
    material: "plant",
    needsSupport: !0,
    growth: { stage: 0, next: w.DEWBERRY_FULL, crop: "dewberry" },
    drops: [{ item: "dewberry_empty", min: 1, max: 1, chance: 0.5 }],
    creativeHidden: !0,
  },
);
const No = Hn;
function ce(i) {
  const t = Hn[i];
  return t || Hn[0];
}
const Ff = new Map();
for (const i of Hn) i && Ff.set(i.name, i);
function Fe(i) {
  const t = Hn[i];
  return t ? t.solid : !1;
}
function or(i) {
  return Hn[i]?.liquid === !0;
}
function Xl(i) {
  const t = Hn[i];
  return t ? t.lightFilter : 15;
}
function Uh(i) {
  const t = Hn[i];
  return t ? t.lightEmit : 0;
}
const Yl = new Set([
    "air",
    "water",
    "furnace_lit",
    ...[0, 1, 4].flatMap((facing) => [`furnace_${facing}`, `furnace_lit_${facing}`]),
    "door_open",
    "farmland_wet",
  ]),
  Bf = new Set([w.WHEAT_0, w.WHEAT_1, w.WHEAT_2, w.WHEAT_3, w.DEWBERRY_EMPTY]),
  zf = new Set([
    w.AIR,
    w.WATER,
    w.TALL_GRASS,
    w.DEAD_BUSH,
    w.FLOWER_RED,
    w.FLOWER_YELLOW,
    w.FLOWER_BLUE,
    w.MUSHROOM_RED,
    w.MUSHROOM_BROWN,
    w.SNOW_BLOCK,
  ]);
const cn = new Map();
function un(i, t, e = {}) {
  const n = {
    id: i,
    kind: t,
    blockId: e.blockId ?? -1,
    stackSize: e.stackSize ?? 64,
    ...e,
  };
  return (cn.set(i, n), n);
}
for (const i of No)
  i &&
    (Yl.has(i.name) ||
      un(i.name, "block", { blockId: i.id, stackSize: i.stackSize }));
const gd = [
  "stick",
  "coal",
  "charcoal",
  "raw_ferrite",
  "ferrite_ingot",
  "raw_copper",
  "copper_ingot",
  "raw_aurum",
  "aurum_ingot",
  "aetherite_gem",
  "ember_dust",
  "clay_ball",
  "brick",
  "stone_shard",
  "string",
  "leather",
  "feather",
  "bone",
  "wheat",
  "seeds",
  "cobbled_understone",
];
for (const i of gd)
  un(i, "material", {
    fuelSeconds:
      i === "coal" || i === "charcoal" ? 80 : i === "stick" ? 5 : void 0,
  });
const _d = [
  { id: "apple", hunger: 4, saturation: 2.4 },
  { id: "bread", hunger: 6, saturation: 3.6 },
  { id: "dewberry", hunger: 2, saturation: 1.2 },
  { id: "raw_meat", hunger: 3, saturation: 1.2 },
  { id: "cooked_meat", hunger: 8, saturation: 6.4 },
];
for (const i of _d)
  un(i.id, "food", {
    food: { hunger: i.hunger, saturation: i.saturation },
    useAction: "eat",
  });
const vd = [
    {
      name: "wood",
      tier: 1,
      efficiency: 2,
      durability: 60,
      swordDamage: 4,
      materialItem: "planks",
    },
    {
      name: "stone",
      tier: 2,
      efficiency: 4,
      durability: 132,
      swordDamage: 5,
      materialItem: "cobblestone",
    },
    {
      name: "ferrite",
      tier: 3,
      efficiency: 6,
      durability: 260,
      swordDamage: 6,
      materialItem: "ferrite_ingot",
    },
    {
      name: "aurum",
      tier: 4,
      efficiency: 10,
      durability: 40,
      swordDamage: 4,
      materialItem: "aurum_ingot",
    },
    {
      name: "aetherite",
      tier: 5,
      efficiency: 12,
      durability: 1600,
      swordDamage: 8,
      materialItem: "aetherite_gem",
    },
  ],
  xd = ["pickaxe", "axe", "shovel", "hoe", "sword"];
for (const i of vd)
  for (const t of xd)
    un(`${i.name}_${t}`, "tool", {
      stackSize: 1,
      tool: {
        kind: t,
        tier: i.tier,
        efficiency: i.efficiency,
        damage: t === "sword" ? i.swordDamage : 1 + i.tier * 0.5,
        durability: i.durability,
      },
    });
un("ferrite_shears", "tool", {
  stackSize: 1,
  tool: { kind: "shears", tier: 3, efficiency: 5, damage: 1, durability: 238 },
});
const Sd = [
    {
      name: "leather",
      points: { head: 1, chest: 3, legs: 2, feet: 1 },
      durability: 80,
      toughness: 0,
      materialItem: "leather",
    },
    {
      name: "ferrite",
      points: { head: 2, chest: 6, legs: 5, feet: 2 },
      durability: 240,
      toughness: 0,
      materialItem: "ferrite_ingot",
    },
    {
      name: "aurum",
      points: { head: 2, chest: 5, legs: 3, feet: 1 },
      durability: 112,
      toughness: 0,
      materialItem: "aurum_ingot",
    },
    {
      name: "aetherite",
      points: { head: 3, chest: 8, legs: 6, feet: 3 },
      durability: 528,
      toughness: 2,
      materialItem: "aetherite_gem",
    },
  ],
  Md = ["head", "chest", "legs", "feet"];
for (const i of Sd)
  for (const t of Md)
    un(`${i.name}_${t}`, "armor", {
      stackSize: 1,
      armor: {
        slot: t,
        points: i.points[t],
        durability: i.durability,
        toughness: i.toughness,
      },
    });
un("bow", "misc", {
  stackSize: 1,
  useAction: "bow",
  projectile: { damage: 5, speed: 34 },
  fuelSeconds: 15,
});
un("arrow", "misc", { stackSize: 64 });
un("name_tag", "misc", { stackSize: 16 });
un("ground_bone", "misc", { stackSize: 64, useAction: "bone_meal" });
un("bucket", "misc", { stackSize: 1 });
un("water_bucket", "misc", { stackSize: 1, blockId: -99 });
ct(
  w.ROSESTONE,
  "rosestone",
  { all: "rosestone" },
  { hardness: 1.6, tool: "pickaxe", tier: 1 },
);
ct(
  w.PALESTONE,
  "palestone",
  { all: "palestone" },
  { hardness: 1.6, tool: "pickaxe", tier: 1 },
);
ct(
  w.STRAW_BALE,
  "straw_bale",
  { top: "straw_bale_top", bottom: "straw_bale_top", side: "straw_bale_side" },
  { hardness: 0.5, tool: null, material: "plant", flammable: !0 },
);
ct(
  w.WOOL_GREEN,
  "wool_green",
  { all: "wool_green" },
  { hardness: 0.8, tool: null, material: "wool", flammable: !0 },
);
ct(
  w.WOOL_BLACK,
  "wool_black",
  { all: "wool_black" },
  { hardness: 0.8, tool: null, material: "wool", flammable: !0 },
);
const rx = {
  planks: 15,
  log: 15,
  log_pine: 15,
  log_dune: 15,
  coal_block: 800,
  sapling_sable: 5,
  sapling_pine: 5,
  sapling_dune: 5,
  dead_bush: 5,
  tall_grass: 3,
  wool: 5,
  wool_red: 5,
  wool_blue: 5,
  wool_yellow: 5,
  wool_green: 5,
  wool_black: 5,
  straw_bale: 15,
  crafting_table: 15,
  chest: 15,
  door_closed: 15,
};
for (const [i, t] of Object.entries(rx)) {
  const e = cn.get(i);
  e && (e.fuelSeconds = t);
}
function Ri(i) {
  return cn.get(i);
}
function yd() {
  return [...cn.values()];
}
function ur(i) {
  return cn.get(i)?.stackSize ?? 64;
}
function Ss(i) {
  const t = cn.get(i);
  return t
    ? t.tool
      ? t.tool.durability
      : t.armor
        ? t.armor.durability
        : 0
    : 0;
}
function li(i) {
  return cn.get(i)?.tool;
}
function Yr(i) {
  return cn.get(i)?.armor;
}
function sc(i) {
  return cn.get(i)?.fuelSeconds ?? 0;
}
function So(i) {
  return cn.get(i)?.food;
}
function bd(i) {
  return cn.get(i)?.blockId ?? -1;
}
function Ed(i) {
  return cn.get(i)?.kind === "block";
}
function rc(i) {
  const t = ce(i);
  if (t && !Yl.has(t.name)) return t.name;
}
const hr = [
    {
      id: "bramblehog",
      category: "passive",
      model: "quadruped",
      health: 10,
      speed: 2.1,
      hostileSpeed: 2.1,
      damage: 0,
      size: { w: 0.9, h: 1.05 },
      drops: [
        { item: "raw_meat", min: 1, max: 2 },
        { item: "leather", min: 0, max: 1 },
      ],
      xpDrop: 2,
      spawnLightMax: 15,
      spawnBiome: ["plains", "forest", "beach"],
      spawnSurface: !0,
      spawnUnderground: !1,
      minY: 28,
      maxY: 90,
      burnsInDaylight: !1,
      colors: {
        body: 11561558,
        head: 12615528,
        accent: 9062970,
        legs: 8011828,
      },
      babyScale: 0.55,
      breedItem: "wheat",
      breedCooldownSeconds: 45,
      fleeRadius: 8,
    },
    {
      id: "woolback",
      category: "passive",
      model: "quadruped",
      health: 10,
      speed: 2,
      hostileSpeed: 2,
      damage: 0,
      size: { w: 1, h: 1.25 },
      drops: [{ item: "wool", min: 1, max: 2 }],
      xpDrop: 2,
      spawnLightMax: 15,
      spawnBiome: ["plains", "forest", "mountains"],
      spawnSurface: !0,
      spawnUnderground: !1,
      minY: 28,
      maxY: 90,
      burnsInDaylight: !1,
      colors: {
        body: 15262420,
        head: 14208954,
        accent: 12630180,
        legs: 11577492,
      },
      babyScale: 0.55,
      breedItem: "wheat",
      breedCooldownSeconds: 45,
      shearDrop: { item: "wool", min: 1, max: 3 },
      fleeRadius: 8,
    },
    {
      id: "cluckhen",
      category: "passive",
      model: "bird",
      health: 4,
      speed: 2.2,
      hostileSpeed: 2.2,
      damage: 0,
      size: { w: 0.5, h: 0.75 },
      drops: [
        { item: "feather", min: 1, max: 2 },
        { item: "raw_meat", min: 1, max: 1 },
      ],
      xpDrop: 1,
      spawnLightMax: 15,
      spawnBiome: ["plains", "forest"],
      spawnSurface: !0,
      spawnUnderground: !1,
      minY: 28,
      maxY: 90,
      burnsInDaylight: !1,
      colors: {
        body: 16118506,
        head: 16448245,
        accent: 14174762,
        legs: 14196784,
      },
      babyScale: 0.5,
      breedItem: "seeds",
      breedCooldownSeconds: 30,
      fleeRadius: 7,
    },
    {
      id: "hornbleat",
      category: "passive",
      model: "quadruped",
      health: 10,
      speed: 2,
      hostileSpeed: 2,
      damage: 0,
      size: { w: 0.95, h: 1.3 },
      drops: [
        { item: "raw_meat", min: 1, max: 2 },
        { item: "leather", min: 1, max: 2 },
      ],
      xpDrop: 2,
      spawnLightMax: 15,
      spawnBiome: ["mountains", "plains"],
      spawnSurface: !0,
      spawnUnderground: !1,
      minY: 30,
      maxY: 95,
      burnsInDaylight: !1,
      colors: { body: 9071178, head: 8019006, accent: 15260872, legs: 6178096 },
      babyScale: 0.55,
      breedItem: "wheat",
      breedCooldownSeconds: 45,
      fleeRadius: 8,
    },
    {
      id: "mossback",
      category: "passive",
      model: "quadruped",
      health: 14,
      speed: 1.8,
      hostileSpeed: 1.8,
      damage: 0,
      size: { w: 1.1, h: 1.35 },
      drops: [
        { item: "raw_meat", min: 1, max: 3 },
        { item: "leather", min: 0, max: 2 },
      ],
      xpDrop: 3,
      spawnLightMax: 15,
      spawnBiome: ["forest", "plains"],
      spawnSurface: !0,
      spawnUnderground: !1,
      minY: 28,
      maxY: 90,
      burnsInDaylight: !1,
      colors: { body: 4885818, head: 6794328, accent: 3828270, legs: 3828270 },
      babyScale: 0.55,
      breedItem: "wheat",
      breedCooldownSeconds: 45,
      fleeRadius: 7,
    },
    {
      id: "frostfawn",
      category: "passive",
      model: "quadruped",
      health: 10,
      speed: 2.7,
      hostileSpeed: 2.7,
      damage: 0,
      size: { w: 0.85, h: 1.3 },
      drops: [
        { item: "raw_meat", min: 1, max: 2 },
        { item: "leather", min: 1, max: 1 },
      ],
      xpDrop: 2,
      spawnLightMax: 15,
      spawnBiome: ["snow_taiga"],
      spawnSurface: !0,
      spawnUnderground: !1,
      minY: 28,
      maxY: 95,
      burnsInDaylight: !1,
      colors: { body: 14214892, head: 15395578, accent: 10669280, legs: 9283528 },
      babyScale: 0.55,
      breedItem: "wheat",
      breedCooldownSeconds: 45,
      fleeRadius: 10,
    },
    {
      id: "dunepip",
      category: "passive",
      model: "bird",
      health: 4,
      speed: 2.8,
      hostileSpeed: 2.8,
      damage: 0,
      size: { w: 0.45, h: 0.6 },
      drops: [
        { item: "feather", min: 0, max: 2 },
        { item: "raw_meat", min: 0, max: 1 },
      ],
      xpDrop: 1,
      spawnLightMax: 15,
      spawnBiome: ["desert"],
      spawnSurface: !0,
      spawnUnderground: !1,
      minY: 28,
      maxY: 90,
      burnsInDaylight: !1,
      colors: { body: 13280600, head: 14335096, accent: 15114040, legs: 10388806 },
      babyScale: 0.5,
      breedItem: "seeds",
      breedCooldownSeconds: 30,
      fleeRadius: 9,
    },
    {
      id: "cave_crawler",
      category: "neutral",
      model: "crawler",
      health: 12,
      speed: 3.1,
      hostileSpeed: 4.4,
      damage: 2,
      size: { w: 1.1, h: 0.8 },
      drops: [{ item: "string", min: 1, max: 2 }],
      xpDrop: 4,
      spawnLightMax: 7,
      spawnBiome: ["*"],
      spawnSurface: !1,
      spawnUnderground: !0,
      minY: 2,
      maxY: 50,
      burnsInDaylight: !1,
      colors: { body: 4868690, head: 3816002, accent: 9054762, legs: 3026484 },
      babyScale: 0.6,
      fleeRadius: 0,
    },
    {
      id: "shadewisp",
      category: "hostile",
      model: "wisp",
      health: 16,
      speed: 2.4,
      hostileSpeed: 3.6,
      damage: 3,
      size: { w: 0.7, h: 1.8 },
      drops: [{ item: "ember_dust", min: 0, max: 1, chance: 0.3 }],
      xpDrop: 5,
      spawnLightMax: 7,
      spawnBiome: ["*"],
      spawnSurface: !0,
      spawnUnderground: !0,
      minY: 2,
      maxY: 90,
      burnsInDaylight: !0,
      colors: { body: 3812946, head: 4864616, accent: 10111704, legs: 2760768 },
      babyScale: 0.9,
    },
    {
      id: "rattler",
      category: "hostile",
      model: "biped",
      health: 14,
      speed: 2.3,
      hostileSpeed: 3.1,
      damage: 2,
      size: { w: 0.7, h: 1.8 },
      drops: [
        { item: "bone", min: 1, max: 2 },
        { item: "string", min: 1, max: 1, chance: 0.5 },
      ],
      xpDrop: 5,
      spawnLightMax: 7,
      spawnBiome: ["*"],
      spawnSurface: !0,
      spawnUnderground: !0,
      minY: 2,
      maxY: 90,
      burnsInDaylight: !0,
      ranged: { damage: 3, speed: 26, cooldown: 2.2, range: 16 },
      colors: {
        body: 14210248,
        head: 14999764,
        accent: 9078904,
        legs: 12894384,
      },
      babyScale: 0.9,
    },
    {
      id: "rime_wisp",
      category: "hostile",
      model: "wisp",
      health: 18,
      speed: 2.2,
      hostileSpeed: 3.2,
      damage: 3,
      size: { w: 0.7, h: 1.8 },
      drops: [
        { item: "frostglass", min: 1, max: 1, chance: 0.4 },
        { item: "aetherite_gem", min: 1, max: 1, chance: 0.04 },
      ],
      xpDrop: 7,
      spawnLightMax: 7,
      spawnBiome: ["snow_taiga", "mountains"],
      spawnSurface: !0,
      spawnUnderground: !0,
      minY: 2,
      maxY: 95,
      burnsInDaylight: !1,
      slowsOnHit: !0,
      colors: {
        body: 13625584,
        head: 14742778,
        accent: 7391464,
        legs: 11065576,
      },
      babyScale: 0.9,
    },
    {
      id: "zombie",
      category: "hostile",
      model: "biped",
      health: 20,
      speed: 1.8,
      hostileSpeed: 2.7,
      damage: 3,
      size: { w: 0.7, h: 1.9 },
      drops: [
        { item: "leather", min: 1, max: 1, chance: 0.5 },
        { item: "mushroom_red", min: 1, max: 1, chance: 0.25 },
      ],
      xpDrop: 5,
      spawnLightMax: 7,
      spawnBiome: ["*"],
      spawnSurface: !0,
      spawnUnderground: !0,
      minY: 2,
      maxY: 90,
      burnsInDaylight: !0,
      colors: { body: 8007220, head: 10722223, accent: 10722223, legs: 4997172 },
      babyScale: 0.9,
    },
    {
      id: "creeper",
      category: "hostile",
      // Has no call of its own: the fuse is the only warning.
      model: "creeper",
      health: 16,
      speed: 2,
      hostileSpeed: 3.2,
      damage: 12,
      // Stops next to the player, burns its fuse (seconds) and blows up.
      blast: { fuse: 1.5, crater: 2.3, reach: 4.5 },
      size: { w: 0.8, h: 1.7 },
      drops: [{ item: "ember_dust", min: 1, max: 2 }],
      xpDrop: 6,
      spawnLightMax: 7,
      spawnBiome: ["*"],
      spawnSurface: !0,
      spawnUnderground: !0,
      minY: 2,
      maxY: 90,
      burnsInDaylight: !1,
      colors: { body: 6964336, head: 6964336, accent: 16751152, legs: 3810368 },
      babyScale: 0.9,
    },
  ],
  ox = new Map();
for (const i of hr) ox.set(i.id, i);
const ue = 1e-4;
function Fo(i, t) {
  return [Math.floor(i - t + ue), Math.floor(i + t - ue)];
}
function Bo(i, t) {
  return [Math.floor(i - t + ue), Math.floor(i + t - ue)];
}
function ri(i, t, e, n, s, r) {
  for (let o = s; o <= r; o++)
    for (let a = t; a <= e; a++) if (Fe(i.getBlock(a, n, o))) return !0;
  return !1;
}
function ax(i, t, e, n, s, r) {
  for (let o = s; o <= r; o++)
    for (let a = t; a <= e; a++) if (or(i.getBlock(a, n, o))) return !0;
  return !1;
}
function Nu(i, t, e, n, s, r) {
  const o = s / 2,
    [a, l] = Fo(t, o),
    [c, u] = Bo(n, o);
  for (let h = Math.floor(e + ue); h <= Math.floor(e + r - ue); h++)
    if (ri(i, a, l, h, c, u)) return !0;
  return !1;
}
function Uu(i, t, e, n, s, r, o) {
  if (s === 0) return { x: t, blocked: !1 };
  const a = r / 2,
    [l, c] = Bo(n, a),
    u = Math.floor(e + ue),
    h = Math.floor(e + o - ue),
    d = t + s;
  if (s > 0) {
    const p = Math.floor(t + a - ue),
      g = Math.floor(d + a - ue);
    for (let _ = p + 1; _ <= g; _++)
      for (let f = u; f <= h; f++)
        if (ri(i, _, _, f, l, c)) return { x: _ - a, blocked: !0 };
  } else {
    const p = Math.floor(t - a + ue),
      g = Math.floor(d - a + ue);
    for (let _ = p - 1; _ >= g; _--)
      for (let f = u; f <= h; f++)
        if (ri(i, _, _, f, l, c)) return { x: _ + 1 + a, blocked: !0 };
  }
  return { x: d, blocked: !1 };
}
function lx(i, t, e, n, s, r, o) {
  if (s === 0) return { y: e, landed: !1, ceiling: !1 };
  const a = r / 2,
    [l, c] = Fo(t, a),
    [u, h] = Bo(n, a),
    d = e + s;
  if (s < 0) {
    const p = Math.floor(e + ue),
      g = Math.floor(d + ue);
    for (let _ = p; _ >= g; _--)
      if (ri(i, l, c, _, u, h)) return { y: _ + 1, landed: !0, ceiling: !1 };
  } else {
    const p = Math.floor(e + o - ue),
      g = Math.floor(d + o - ue);
    for (let _ = p + 1; _ <= g; _++)
      if (ri(i, l, c, _, u, h)) return { y: _ - o, landed: !1, ceiling: !0 };
  }
  return { y: d, landed: !1, ceiling: !1 };
}
function Ou(i, t, e, n, s, r, o) {
  if (s === 0) return { z: n, blocked: !1 };
  const a = r / 2,
    [l, c] = Fo(t, a),
    u = Math.floor(e + ue),
    h = Math.floor(e + o - ue),
    d = n + s;
  if (s > 0) {
    const p = Math.floor(n + a - ue),
      g = Math.floor(d + a - ue);
    for (let _ = p + 1; _ <= g; _++)
      for (let f = u; f <= h; f++)
        if (ri(i, l, c, f, _, _)) return { z: _ - a, blocked: !0 };
  } else {
    const p = Math.floor(n - a + ue),
      g = Math.floor(d - a + ue);
    for (let _ = p - 1; _ >= g; _--)
      for (let f = u; f <= h; f++)
        if (ri(i, l, c, f, _, _)) return { z: _ + 1 + a, blocked: !0 };
  }
  return { z: d, blocked: !1 };
}
function wd(i, t, e, n, s, r, o, a = {}) {
  const l = a.width ?? Ch,
    c = a.height ?? co,
    u = a.stepHeight ?? Lh;
  let h = t,
    d = e,
    p = n,
    g = !1;
  const _ = Uu(i, h, d, p, s, l, c);
  if (_.blocked) {
    const A = d + u,
      G = u > 0 && !Nu(i, h, A, p, l, c) ? Uu(i, h, A, p, s, l, c) : null;
    G && !G.blocked ? ((h = G.x), (d = A)) : ((h = _.x), (g = !0));
  } else h = _.x;
  const f = lx(i, h, d, p, r, l, c);
  d = f.y;
  const m = Ou(i, h, d, p, o, l, c);
  if (m.blocked) {
    const A = d + u,
      G = u > 0 && !Nu(i, h, A, p, l, c) ? Ou(i, h, A, p, o, l, c) : null;
    G && !G.blocked ? ((p = G.z), (d = A)) : ((p = m.z), (g = !0));
  } else p = m.z;
  const b = l / 2,
    [S, E] = Fo(h, b),
    [N, C] = Bo(p, b);
  let R = !1;
  const U = Math.floor(d + c - ue);
  for (let A = Math.floor(d + ue); A <= U; A++)
    if (ax(i, S, E, A, N, C)) {
      R = !0;
      break;
    }
  const y = Math.floor(d + ue) - 1,
    v = f.landed || (ri(i, S, E, y, N, C) && d - (y + 1) < ue);
  return {
    x: h,
    y: d,
    z: p,
    onGround: v,
    hitCeiling: f.ceiling,
    hitWall: g,
    inWater: R,
  };
}
function _i(i, t) {
  return `${i},${t}`;
}
function Se(i, t, e) {
  return (t * _t + e) * st + i;
}
function is(i, t, e) {
  return i >= 0 && i < st && t >= 0 && t < Yt && e >= 0 && e < _t;
}
class cx {
  cx;
  cz;
  blocks;
  skyLight;
  blockLight;
  biomes;
  heightMap;
  generated = !1;
  modified = !1;
  meshDirty = !0;
  lightDirty = !0;
  entitiesLoaded = !1;
  constructor(t, e) {
    ((this.cx = t),
      (this.cz = e),
      (this.blocks = new Uint8Array(to)),
      (this.skyLight = new Uint8Array(to)),
      (this.blockLight = new Uint8Array(to)),
      (this.biomes = new Uint8Array(st * _t)),
      (this.heightMap = new Uint8Array(st * _t)));
  }
  getBlock(t, e, n) {
    return is(t, e, n) ? this.blocks[Se(t, e, n)] : 0;
  }
  setBlockRaw(t, e, n, s) {
    is(t, e, n) && ((this.blocks[Se(t, e, n)] = s), (this.modified = !0));
  }
  getSky(t, e, n) {
    return e >= Yt ? 15 : is(t, e, n) ? this.skyLight[Se(t, e, n)] : 0;
  }
  setSky(t, e, n, s) {
    is(t, e, n) && (this.skyLight[Se(t, e, n)] = s);
  }
  getBlockLight(t, e, n) {
    return is(t, e, n) ? this.blockLight[Se(t, e, n)] : 0;
  }
  setBlockLight(t, e, n, s) {
    is(t, e, n) && (this.blockLight[Se(t, e, n)] = s);
  }
  getBiome(t, e) {
    return this.biomes[e * st + t];
  }
  setBiome(t, e, n) {
    this.biomes[e * st + t] = n;
  }
  columnHeight(t, e) {
    return this.heightMap[e * st + t];
  }
  recomputeHeight(t, e) {
    for (let n = Yt - 1; n >= 0; n--)
      if (this.blocks[Se(t, n, e)] !== 0)
        return ((this.heightMap[e * st + t] = n), n);
    return ((this.heightMap[e * st + t] = 0), 0);
  }
  recomputeAllHeights() {
    for (let t = 0; t < _t; t++)
      for (let e = 0; e < st; e++) this.recomputeHeight(e, t);
  }
  topSolidY(t, e) {
    for (let n = Yt - 1; n >= 0; n--) {
      const s = this.blocks[Se(t, n, e)];
      if (s !== 0 && ce(s).solid) return n;
    }
    return -1;
  }
  forEachBlock(t) {
    for (let e = 0; e < Yt; e++)
      for (let n = 0; n < _t; n++)
        for (let s = 0; s < st; s++) {
          const r = this.blocks[Se(s, e, n)];
          t(r, s, e, n);
        }
  }
}
const Ad = 0,
  Td = 1,
  nr = 2,
  oc = 3,
  zo = 4,
  ac = 5,
  Ho = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ],
  Pl = [
    [
      [1, 0, 0],
      [1, 1, 0],
      [1, 1, 1],
      [1, 0, 1],
    ],
    [
      [0, 0, 1],
      [0, 1, 1],
      [0, 1, 0],
      [0, 0, 0],
    ],
    [
      [0, 1, 1],
      [1, 1, 1],
      [1, 1, 0],
      [0, 1, 0],
    ],
    [
      [0, 0, 0],
      [1, 0, 0],
      [1, 0, 1],
      [0, 0, 1],
    ],
    [
      [0, 0, 1],
      [1, 0, 1],
      [1, 1, 1],
      [0, 1, 1],
    ],
    [
      [1, 0, 0],
      [0, 0, 0],
      [0, 1, 0],
      [1, 1, 0],
    ],
  ],
  Rd = [
    [
      [0, 0],
      [0, 1],
      [1, 1],
      [1, 0],
    ],
    [
      [0, 0],
      [0, 1],
      [1, 1],
      [1, 0],
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ],
  ],
  ku = [0, 1, 0],
  Il = [1, 1, 1, 1],
  ux = [
    [0, 0, 0],
    [0, 1, 0],
    [1, 1, 1],
    [1, 0, 1],
  ],
  hx = [
    [1, 0, 0],
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 1],
  ],
  Fu = [
    [0, 0],
    [0, 1],
    [1, 1],
    [1, 0],
  ];
function Aa() {
  return {
    positions: [],
    normals: [],
    uvs: [],
    sky: [],
    block: [],
    ao: [],
    indices: [],
  };
}
function dx(i, t, e) {
  if (i && t) return 0.5;
  const n = (i ? 1 : 0) + (t ? 1 : 0) + (e ? 1 : 0);
  return n === 0 ? 1 : n === 1 ? 0.82 : n === 2 ? 0.66 : 0.5;
}
function Ta(i) {
  return {
    positions: new Float32Array(i.positions),
    normals: new Float32Array(i.normals),
    uvs: new Float32Array(i.uvs),
    sky: new Float32Array(i.sky),
    block: new Float32Array(i.block),
    ao: new Float32Array(i.ao),
    indices: new Uint32Array(i.indices),
  };
}
function Mo(i, t, e, n, s, r, o, a, l, c, u) {
  const h = s % We,
    d = (s / We) | 0,
    p = i.positions.length / 3;
  for (let g = 0; g < 4; g++)
    (i.positions.push(l + t[g][0], c + t[g][1], u + t[g][2]),
      i.normals.push(n[0], n[1], n[2]),
      i.uvs.push((h + e[g][0]) / We, (d + e[g][1]) / We),
      i.sky.push(r),
      i.block.push(o),
      i.ao.push(a[g]));
  i.indices.push(p, p + 1, p + 2, p, p + 2, p + 3);
}
const Bu = [1, 1, 1, 1];
function Ra(i, t, e, n) {
  return ce(i.getBlock(t, e, n)).opaque;
}
function fx(i, t, e, n, s, r) {
  const o = Ho[t],
    a = o[0] !== 0 ? 0 : o[1] !== 0 ? 1 : 2,
    l = a === 0 ? 1 : 0,
    c = a === 2 ? 1 : 2,
    u = e + o[0],
    h = n + o[1],
    d = s + o[2];
  for (let p = 0; p < 4; p++) {
    const g = r[p][l] === 0 ? -1 : 1,
      _ = r[p][c] === 0 ? -1 : 1,
      f = l === 0 ? u + g : u,
      m = l === 1 ? h + g : h,
      b = l === 2 ? d + g : d,
      S = c === 0 ? u + _ : u,
      E = c === 1 ? h + _ : h,
      N = c === 2 ? d + _ : d;
    Bu[p] = dx(
      Ra(i, f, m, b),
      Ra(i, S, E, N),
      Ra(
        i,
        u + (l === 0 ? g : 0) + (c === 0 ? _ : 0),
        h + (l === 1 ? g : 0) + (c === 1 ? _ : 0),
        d + (l === 2 ? g : 0) + (c === 2 ? _ : 0),
      ),
    );
  }
  return Bu;
}
function px(i, t, e, n, s, r, o, a, l, c, u, h) {
  const d = fx(t, e, o, a, l, Pl[e]);
  Mo(i, Pl[e], Rd[e], Ho[e], n, s, r, d, c, u, h);
}
const mx = 0.1875;
function gx(i, t, e, n) {
  return Fe(i.getBlock(t - 1, e, n)) && Fe(i.getBlock(t + 1, e, n))
    ? !0
    : !(Fe(i.getBlock(t, e, n - 1)) && Fe(i.getBlock(t, e, n + 1)));
}
function _x(i, t) {
  const e = mx;
  return i
    ? t
      ? [0, 0, 0, e, 1, 1]
      : [0, 0, 0, 1, 1, e]
    : t
      ? [0, 0, 0.5 - e / 2, 1, 1, 0.5 + e / 2]
      : [0.5 - e / 2, 0, 0, 0.5 + e / 2, 1, 1];
}
function vx(i, t, e, n, s, r, o, a, l, c) {
  const [u, h, d, p, g, _] = e;
  for (let f = 0; f < 6; f++) {
    const m = Ho[f],
      b = t.getSkyLight(s + m[0], r + m[1], o + m[2]) / ti,
      S = t.getBlockLight(s + m[0], r + m[1], o + m[2]) / ti,
      E = Pl[f].map(([N, C, R]) => [N ? p : u, C ? g : h, R ? _ : d]);
    Mo(i, E, Rd[f], m, n(f), b, S, Il, a, l, c);
  }
}
function xx(i, t, e, n, s, r, o) {
  (Mo(i, ux, Fu, ku, t, e, n, Il, s, r, o),
    Mo(i, hx, Fu, ku, t, e, n, Il, s, r, o));
}
function Sx(i, t, e) {
  const n = Aa(),
    s = Aa(),
    r = Aa(),
    o = t.cx * st,
    a = t.cz * _t;
  for (let l = 0; l < Yt; l++)
    for (let c = 0; c < _t; c++)
      for (let u = 0; u < st; u++) {
        const h = t.blocks[Se(u, l, c)];
        if (h === 0) continue;
        const d = ce(h),
          p = o + u,
          g = a + c;
        if (h === w.DOOR_CLOSED || h === w.DOOR_OPEN) {
          const f = gx(i, p, l, g);
          vx(n, i, _x(h === w.DOOR_OPEN, f), (m) => e(h, m), p, l, g, u, l, c);
          continue;
        }
        if (d.render === "cross") {
          const f = i.getSkyLight(p, l, g) / ti,
            m = i.getBlockLight(p, l, g) / ti;
          xx(r, e(h, nr), f, m, u, l, c);
          continue;
        }
        const _ = d.render === "liquid" ? s : n;
        for (let f = 0; f < 6; f++) {
          const m = Ho[f],
            b = p + m[0],
            S = l + m[1],
            E = g + m[2],
            N = i.getBlock(b, S, E);
          if (N !== 0) {
            const U = ce(N);
            if (
              U.opaque ||
              (d.render === "liquid" && or(N)) ||
              (d.render === "cube" && N === h) ||
              (d.render === "liquid" && U.render === "cross")
            )
              continue;
          }
          const C = i.getSkyLight(b, S, E) / ti,
            R = i.getBlockLight(b, S, E) / ti;
          px(_, i, f, e(h, f), C, R, p, l, g, u, l, c);
        }
      }
  return { opaque: Ta(n), water: Ta(s), plants: Ta(r) };
}
function Mx(i) {
  return i !== w.AIR && !or(i);
}
function Cd(i, t, e, n, s, r, o, a) {
  const l = Math.hypot(s, r, o);
  if (l === 0 || a <= 0) return null;
  const c = s / l,
    u = r / l,
    h = o / l;
  let d = Math.floor(t),
    p = Math.floor(e),
    g = Math.floor(n);
  const _ = c > 0 ? 1 : c < 0 ? -1 : 0,
    f = u > 0 ? 1 : u < 0 ? -1 : 0,
    m = h > 0 ? 1 : h < 0 ? -1 : 0,
    b = _ === 0 ? Number.POSITIVE_INFINITY : Math.abs(1 / c),
    S = f === 0 ? Number.POSITIVE_INFINITY : Math.abs(1 / u),
    E = m === 0 ? Number.POSITIVE_INFINITY : Math.abs(1 / h),
    N = (A, G, B) =>
      B > 0 ? G + 1 - A : B < 0 ? A - G : Number.POSITIVE_INFINITY;
  let C = _ === 0 ? Number.POSITIVE_INFINITY : N(t, d, _) * b,
    R = f === 0 ? Number.POSITIVE_INFINITY : N(e, p, f) * S,
    U = m === 0 ? Number.POSITIVE_INFINITY : N(n, g, m) * E,
    y = nr,
    v = 0;
  for (; v <= a;) {
    const A = i.getBlock(d, p, g);
    if (Mx(A)) return { x: d, y: p, z: g, id: A, face: y, distance: v };
    C < R && C < U
      ? ((v = C), (d += _), (C += b), (y = _ > 0 ? Td : Ad))
      : R < U
        ? ((v = R), (p += f), (R += S), (y = f > 0 ? oc : nr))
        : ((v = U), (g += m), (U += E), (y = m > 0 ? ac : zo));
  }
  return null;
}
function yx(i, t, e, n, s) {
  const r = Math.max(n.x, Math.min(i, n.x + 1)),
    o = Math.max(n.y, Math.min(t, n.y + 1)),
    a = Math.max(n.z, Math.min(e, n.z + 1));
  return Math.hypot(i - r, e - a) <= s && Math.abs(t - o) <= s;
}
function bx(i, t, e) {
  const n = e.x - t.x,
    s = e.y - t.y,
    r = e.z - t.z,
    o = Math.hypot(n, s, r);
  return o === 0 ? !0 : Cd(i, t.x, t.y, t.z, n, s, r, o) === null;
}
const Ex = 32,
  wx = 40,
  Ax = 8,
  Tx = 1,
  Rx = 6,
  Cx = 0.55,
  Lx = 1.45;
function Px(i) {
  return 1.1 + i.size.w / 2;
}
function Ix(i, t, e) {
  return i.damage <= 0 && !i.ranged
    ? !1
    : i.category === "hostile"
      ? t.isNight || t.light < Ax
      : i.category === "neutral"
        ? e
        : !1;
}
function Dx(i) {
  return i.ranged ? i.ranged.range : i.blast ? 2.5 : Px(i);
}
function Nx(i, t, e) {
  const n = i.def,
    s = i.provoked > 0,
    r = i.hurtTime > 0;
  if (t.playerAlive && Ix(n, t, s)) {
    const o = i.state === "approach" || i.state === "attack",
      a = o ? wx : Ex;
    if (t.distance <= a && (t.canSee || o))
      return { state: t.distance <= Dx(n) && t.canSee ? "attack" : "approach" };
  }
  if (n.category === "passive" && t.playerAlive) {
    const o = n.fleeRadius ?? Rx;
    if (r || (i.state === "flee" && i.stateTime < 3 && t.distance < o * 2))
      return { state: "flee", duration: 3 };
  }
  return i.state === "flee" || i.state === "approach" || i.state === "attack"
    ? { state: "idle", duration: e.range(1, 3) }
    : i.stateTime < i.stateDuration
      ? { state: i.state }
      : i.state === "idle"
        ? {
            state: "wander",
            heading: e.range(-Math.PI, Math.PI),
            duration: e.range(2, 5),
          }
        : { state: "idle", duration: e.range(1, 4) };
}
function Ux(i, t) {
  (t.state !== i.state && ((i.state = t.state), (i.stateTime = 0)),
    t.heading !== void 0 && (i.heading = t.heading),
    t.duration !== void 0 && (i.stateDuration = t.duration));
}
function Ox(i) {
  const t = i.def;
  switch (i.state) {
    case "wander":
      return t.speed * Cx;
    case "flee":
      return t.speed * Lx;
    case "approach":
      return t.hostileSpeed;
    case "attack":
      return t.ranged || t.blast ? 0 : t.hostileSpeed * 0.5;
    default:
      return 0;
  }
}
const Ee = {
    OCEAN: 0,
    BEACH: 1,
    PLAINS: 2,
    FOREST: 3,
    DESERT: 4,
    MOUNTAINS: 5,
    SNOW_TAIGA: 6,
  },
  yo = [
    {
      id: Ee.OCEAN,
      name: "ocean",
      topBlock: w.SAND,
      fillerBlock: w.SAND,
      fillerDepth: 3,
      tree: "none",
      treeAttempts: 0,
      grassDensity: 0,
      flowerDensity: 0,
      cactusDensity: 0,
      boulderChance: 0,
      campChance: 0,
      snow: !1,
    },
    {
      id: Ee.BEACH,
      name: "beach",
      topBlock: w.SAND,
      fillerBlock: w.SAND,
      fillerDepth: 3,
      tree: "none",
      treeAttempts: 0,
      grassDensity: 0,
      flowerDensity: 0,
      cactusDensity: 0,
      boulderChance: 0.01,
      campChance: 0.004,
      snow: !1,
    },
    {
      id: Ee.PLAINS,
      name: "plains",
      topBlock: w.GRASS,
      fillerBlock: w.DIRT,
      fillerDepth: 3,
      tree: "sable",
      treeAttempts: 2,
      grassDensity: 0.14,
      flowerDensity: 0.02,
      cactusDensity: 0,
      boulderChance: 0.006,
      campChance: 0.006,
      snow: !1,
    },
    {
      id: Ee.FOREST,
      name: "forest",
      topBlock: w.GRASS,
      fillerBlock: w.DIRT,
      fillerDepth: 3,
      tree: "sable",
      treeAttempts: 11,
      grassDensity: 0.18,
      flowerDensity: 0.03,
      cactusDensity: 0,
      boulderChance: 0.01,
      campChance: 0.005,
      snow: !1,
    },
    {
      id: Ee.DESERT,
      name: "desert",
      topBlock: w.SAND,
      fillerBlock: w.SAND,
      fillerDepth: 4,
      tree: "dune",
      treeAttempts: 1,
      grassDensity: 0,
      flowerDensity: 0,
      cactusDensity: 0.012,
      boulderChance: 0.004,
      campChance: 0.008,
      snow: !1,
    },
    {
      id: Ee.MOUNTAINS,
      name: "mountains",
      topBlock: w.STONE,
      fillerBlock: w.STONE,
      fillerDepth: 3,
      tree: "pine",
      treeAttempts: 2,
      grassDensity: 0.03,
      flowerDensity: 0.004,
      cactusDensity: 0,
      boulderChance: 0.03,
      campChance: 0.002,
      snow: !0,
    },
    {
      id: Ee.SNOW_TAIGA,
      name: "snow_taiga",
      topBlock: w.SNOW_GRASS,
      fillerBlock: w.DIRT,
      fillerDepth: 3,
      tree: "pine",
      treeAttempts: 6,
      grassDensity: 0.04,
      flowerDensity: 0.004,
      cactusDensity: 0,
      boulderChance: 0.012,
      campChance: 0.003,
      snow: !0,
    },
  ];
function ss(i) {
  return yo[i] ?? yo[Ee.PLAINS];
}
const kx = 24,
  Fx = 48,
  Bx = 72,
  zx = 24,
  Hx = 11;
function Ld(i, t, e, n, s) {
  const r = i.getSkyLight(t, e, n);
  return Math.max(i.getBlockLight(t, e, n), s ? Math.max(0, r - Hx) : r);
}
function Gx(i) {
  let t = 0,
    e = 0;
  for (const n of i) n.def.category === "hostile" ? e++ : t++;
  return { passive: t, hostile: e, total: i.length };
}
function Vx(i, t, e) {
  return yo[i.getBiome(t, e)]?.name ?? "";
}
function Wx(i, t, e, n, s) {
  const r = Math.ceil(t.size.h);
  for (let o = 0; o < r; o++) {
    const a = i.getBlock(e, n + o, s);
    if (Fe(a) || or(a)) return !1;
  }
  return Fe(i.getBlock(e, n - 1, s));
}
function Xx(i, t, e, n, s, r) {
  return n < t.minY ||
    n > t.maxY ||
    (!t.spawnBiome.includes("*") && !t.spawnBiome.includes(Vx(i, e, s))) ||
    !Wx(i, t, e, n, s)
    ? !1
    : Ld(i, e, n, s, r) <= t.spawnLightMax;
}
function Yx(i, t, e, n) {
  const s = e.range(0, Math.PI * 2),
    r = e.range(kx, Fx),
    o = Math.floor(t.x + Math.cos(s) * r),
    a = Math.floor(t.z + Math.sin(s) * r);
  if (!i.isBlockLoaded(o, a)) return null;
  const l = i.highestSolidY(o, a) + 1;
  if (!n) return { x: o, y: l, z: a };
  const c = Math.min(l - 4, Yt - 2);
  if (c <= 4) return null;
  for (let u = 0; u < 6; u++) {
    const h = e.intRange(4, c);
    if (!Fe(i.getBlock(o, h, a)) && Fe(i.getBlock(o, h - 1, a)))
      return { x: o, y: h, z: a };
  }
  return null;
}
function qx(i, t, e, n, s, r = hr) {
  if (n.total >= wf) return null;
  const o = n.hostile < Af,
    a = n.passive < Tf,
    l = r.filter((d) => (d.category === "hostile" ? o : a));
  if (l.length === 0) return null;
  const c = l[s.nextInt(l.length)],
    u = c.spawnUnderground && (!c.spawnSurface || s.next() < 0.5),
    h = Yx(i, t, s, u);
  return !h || (c.category === "passive" && e) || !Xx(i, c, h.x, h.y, h.z, e)
    ? null
    : { def: c, x: h.x + 0.5, y: h.y, z: h.z + 0.5 };
}
function $x(i, t, e) {
  const n = Math.hypot(i.x - t.x, i.z - t.z);
  return n > Bx ? !0 : i.def.category === "hostile" && !e && n > zx;
}
function Ca(i) {
  return i.model === "wisp";
}
const Kx = 0.5,
  qr = 0.5,
  jx = 20,
  zu = 6,
  Zx = 4,
  Jx = 7.5,
  Hu = 48,
  Qx = 1;
function tS(i, t) {
  const e = [];
  for (const n of i.drops) {
    if (n.chance !== void 0 && t.next() >= n.chance) continue;
    const s = t.intRange(n.min, n.max);
    s > 0 && e.push({ item: n.item, count: s });
  }
  return e;
}
class eS {
  constructor(t) {
    this.rng = t;
  }
  entities = [];
  // Dead mobs that are still tipping over; drawn only, no collision or AI.
  corpses = [];
  nextId = 1;
  playerHits = new WeakSet();
  spawnTimer = 0;
  aiCursor = 0;
  spawningEnabled = !0;
  create(t, e, n, s) {
    const r = {
      id: this.nextId++,
      def: t,
      x: e,
      y: n,
      z: s,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: this.rng.range(-Math.PI, Math.PI),
      health: t.health,
      state: "idle",
      stateTime: 0,
      stateDuration: this.rng.range(0.5, 2),
      heading: 0,
      attackCooldown: 0,
      hurtTime: 0,
      provoked: 0,
      onGround: !1,
      age: 0,
      walkPhase: 0,
      burnTimer: 0,
    };
    return (this.entities.push(r), r);
  }
  tick(t, e, n, s = {}) {
    for (let a = this.corpses.length - 1; a >= 0; a--)
      ((this.corpses[a].deadAge += n),
        this.corpses[a].deadAge > 0.9 && this.corpses.splice(a, 1));
    if (
      ((this.spawnTimer += n), this.spawningEnabled && this.spawnTimer >= Kx)
    ) {
      this.spawnTimer = 0;
      const a = qx(t, e, t.isNight, Gx(this.entities), this.rng);
      a && this.create(a.def, a.x, a.y, a.z);
    }
    const r = this.entities.length,
      o = new Set();
    for (let a = 0; a < Math.min(r, Hu); a++)
      o.add(this.entities[(this.aiCursor + a) % r]);
    this.aiCursor = r > 0 ? (this.aiCursor + Hu) % r : 0;
    for (let a = this.entities.length - 1; a >= 0; a--) {
      const l = this.entities[a];
      if ($x(l, e, t.isNight)) {
        this.entities.splice(a, 1);
        continue;
      }
      t.isBlockLoaded(Math.floor(l.x), Math.floor(l.z)) &&
        (this.update(t, l, e, n, o.has(l), s),
        l.health <= 0
          ? this.kill(a, s)
          : l.fuse >= l.def.blast?.fuse &&
            (this.entities.splice(a, 1), s.explode?.(l)));
    }
  }
  damage(t, e, n, s) {
    if (t.health <= 0 || t.hurtTime > qr * 0.5) return;
    (this.playerHits.add(t),
      (t.health -= e),
      (t.hurtTime = qr),
      (t.provoked = jx));
    const r = t.x - n,
      o = t.z - s,
      a = Math.hypot(r, o) || 1;
    ((t.vx = (r / a) * zu), (t.vz = (o / a) * zu), (t.vy = Math.max(t.vy, Zx)));
  }
  raycast(t, e, n) {
    let s = null;
    for (const r of this.entities) {
      const o = r.def.size.w / 2,
        a = nS(
          t,
          e,
          r.x - o,
          r.y,
          r.z - o,
          r.x + o,
          r.y + r.def.size.h,
          r.z + o,
        );
      a === null ||
        a > n ||
        ((!s || a < s.distance) && (s = { entity: r, distance: a }));
    }
    return s;
  }
  clear() {
    this.entities.length = 0;
  }
  toJSON() {
    return this.entities.map((t) => ({
      type: t.def.id,
      x: t.x,
      y: t.y,
      z: t.z,
      yaw: t.yaw,
      health: t.health,
    }));
  }
  load(t) {
    if ((this.clear(), !!Array.isArray(t)))
      for (const e of t) {
        if (!e || typeof e != "object") continue;
        const n = e,
          s = hr.find((o) => o.id === n.type);
        if (
          !s ||
          ![n.x, n.y, n.z].every(
            (o) => typeof o == "number" && Number.isFinite(o),
          )
        )
          continue;
        const r = this.create(s, n.x, n.y, n.z);
        (typeof n.yaw == "number" && (r.yaw = n.yaw),
          typeof n.health == "number" &&
            n.health > 0 &&
            (r.health = Math.min(s.health, n.health)));
      }
  }
  kill(t, e) {
    const [n] = this.entities.splice(t, 1);
    ((n.deadAge = 0), (n.hurtTime = 1), this.corpses.push(n));
    e.onKill?.(n, this.playerHits.has(n));
    for (const s of tS(n.def, this.rng)) e.dropLoot?.(s, n.x, n.y + 0.5, n.z);
  }
  update(t, e, n, s, r, o) {
    const a = e.def;
    ((e.age += s),
      (e.stateTime += s),
      (e.hurtTime = Math.max(0, e.hurtTime - s)),
      (e.provoked = Math.max(0, e.provoked - s)),
      (e.attackCooldown = Math.max(0, e.attackCooldown - s)));
    const l = n.x - e.x,
      c = n.z - e.z,
      u = Math.hypot(l, n.y - e.y, c);
    if (r) {
      const f = Math.floor(e.x),
        m = Math.floor(e.y + a.size.h * 0.5),
        b = Math.floor(e.z),
        S = { x: e.x, y: e.y + a.size.h * 0.85, z: e.z },
        E = { x: n.x, y: n.y + n.eyeHeight, z: n.z },
        N = {
          distance: u,
          canSee: u < 40 && bx(t, S, E),
          light: Ld(t, f, m, b, t.isNight),
          isNight: t.isNight,
          playerAlive: n.alive,
        };
      Ux(e, Nx(e, N, this.rng));
    }
    a.burnsInDaylight &&
      !t.isNight &&
      t.getSkyLight(
        Math.floor(e.x),
        Math.floor(e.y + a.size.h),
        Math.floor(e.z),
      ) >= 15 &&
      ((e.burnTimer += s),
      e.burnTimer >= 1 &&
        ((e.burnTimer -= 1), (e.health -= Qx), (e.hurtTime = qr)));
    let h = e.heading;
    ((e.state === "approach" || e.state === "attack") && (h = Math.atan2(l, c)),
      e.state === "flee" && (h = Math.atan2(-l, -c)));
    const d = Ox(e);
    if (!(e.hurtTime > qr * 0.6)) {
      const f = Math.min(1, s * 8);
      ((e.vx += (Math.sin(h) * d - e.vx) * f),
        (e.vz += (Math.cos(h) * d - e.vz) * f));
    }
    if ((d > 0 && (e.yaw = h), Ca(a))) {
      const f =
        e.state === "approach" || e.state === "attack"
          ? n.y + 1
          : t.highestSolidY(Math.floor(e.x), Math.floor(e.z)) + 3;
      e.vy +=
        (Math.sign(f - e.y) * Math.min(2, Math.abs(f - e.y)) - e.vy) *
        Math.min(1, s * 3);
    } else e.vy = Math.max(Vl, e.vy + ps * s);
    const g = wd(t, e.x, e.y, e.z, e.vx * s, e.vy * s, e.vz * s, {
      width: a.size.w,
      height: a.size.h,
      stepHeight: e.onGround ? 0.55 : 0,
    });
    (g.hitWall && g.onGround && d > 0 && !Ca(a)
      ? (e.vy = Jx)
      : g.onGround && e.vy < 0 && (e.vy = 0),
      g.hitCeiling && e.vy > 0 && (e.vy = 0),
      g.inWater && !Ca(a) && (e.vy = Math.max(e.vy, 1.5)));
    const _ = Math.hypot(g.x - e.x, g.z - e.z);
    if (
      ((e.walkPhase += _ * 2.4),
      (e.x = g.x),
      (e.y = g.y),
      (e.z = g.z),
      (e.onGround = g.onGround),
      a.blast)
    ) {
      // The fuse burns only next to the player, so walking away puts it out.
      const lit = e.state === "attack" && n.alive;
      (lit && !e.fuse && o.fuseLit?.(e),
        (e.fuse = Math.max(0, (e.fuse ?? 0) + (lit ? s : -s))));
    } else if (e.state === "attack" && e.attackCooldown <= 0 && n.alive) {
      e.attackCooldown = a.ranged ? a.ranged.cooldown : Tx;
      const f = Math.hypot(l, c) || 1;
      if (a.ranged) {
        if (a.ranged.damage > 0) {
          const m = { x: e.x, y: e.y + a.size.h * 0.85, z: e.z },
            b = { x: n.x - m.x, y: n.y + n.eyeHeight - m.y, z: n.z - m.z };
          o.shootProjectile
            ? o.shootProjectile(m, b, a.ranged.speed, a.ranged.damage)
            : o.damagePlayer?.(a.ranged.damage, e, l / f, c / f);
        }
      } else a.damage > 0 && o.damagePlayer?.(a.damage, e, l / f, c / f);
    }
  }
}
function nS(i, t, e, n, s, r, o, a) {
  let l = 0,
    c = Number.POSITIVE_INFINITY;
  const u = [
    [i.x, t.x, e, r],
    [i.y, t.y, n, o],
    [i.z, t.z, s, a],
  ];
  for (const [h, d, p, g] of u) {
    if (Math.abs(d) < 1e-12) {
      if (h < p || h > g) return null;
      continue;
    }
    let _ = (p - h) / d,
      f = (g - h) / d;
    if (
      (_ > f && ([_, f] = [f, _]),
      (l = Math.max(l, _)),
      (c = Math.min(c, f)),
      l > c)
    )
      return null;
  }
  return l;
}
function iS(i) {
  let t = i | 0;
  return (
    (t = Math.imul(t ^ (t >>> 16), 73244475)),
    (t = Math.imul(t ^ (t >>> 16), 73244475)),
    (t ^ (t >>> 16)) >>> 0
  );
}
function Js(i, t, e = 0) {
  let n =
    Math.imul(i | 0, 668265261) ^
    Math.imul(t | 0, 374761393) ^
    Math.imul(e | 0, 2654435769);
  return (
    (n = Math.imul(n ^ (n >>> 15), 2246822507)),
    (n = Math.imul(n ^ (n >>> 13), 3266489909)),
    (n ^ (n >>> 16)) >>> 0
  );
}
function Dl(i, t, e, n = 0) {
  let s =
    Math.imul(i | 0, 668265261) ^
    Math.imul(t | 0, 374761393) ^
    Math.imul(e | 0, 461845907) ^
    Math.imul(n | 0, 2654435769);
  return (
    (s = Math.imul(s ^ (s >>> 15), 2246822507)),
    (s = Math.imul(s ^ (s >>> 13), 3266489909)),
    (s ^ (s >>> 16)) >>> 0
  );
}
function sS(i, t, e = 0) {
  return Js(i, t, e) / 4294967296;
}
function Gu(i, t, e, n = 0) {
  return Dl(i, t, e, n) / 4294967296;
}
class Ci {
  state;
  constructor(t) {
    ((this.state = t >>> 0), this.state === 0 && (this.state = 2654435769));
  }
  next() {
    let t = (this.state += 1831565813);
    return (
      (t = Math.imul(t ^ (t >>> 15), t | 1)),
      (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  }
  nextInt(t) {
    return Math.floor(this.next() * t);
  }
  range(t, e) {
    return t + this.next() * (e - t);
  }
  intRange(t, e) {
    return t + Math.floor(this.next() * (e - t + 1));
  }
  chance(t) {
    return this.next() < t;
  }
  pick(t) {
    return t[this.nextInt(t.length)];
  }
  shuffle(t) {
    for (let e = t.length - 1; e > 0; e--) {
      const n = this.nextInt(e + 1),
        s = t[e];
      ((t[e] = t[n]), (t[n] = s));
    }
    return t;
  }
}
const lc = [];
let Pd = 0;
function ae(i, t, e, n = 1, s = "table") {
  const r = {
    type: "shaped",
    id: `r${Pd++}`,
    pattern: i,
    key: t,
    result: { item: e, count: n },
    station: s,
  };
  return (lc.push(r), r);
}
function hn(i, t, e = 1, n = "hand") {
  const s = {
    type: "shapeless",
    id: `r${Pd++}`,
    ingredients: i,
    result: { item: t, count: e },
    station: n,
  };
  return (lc.push(s), s);
}
for (const i of ["log", "log_pine", "log_dune"]) hn([i], "planks", 4, "hand");
ae(["P", "P"], { P: "planks" }, "stick", 4, "hand");
ae(["PP", "PP"], { P: "planks" }, "crafting_table", 1, "hand");
ae(["CCC", "C C", "CCC"], { C: "cobblestone" }, "furnace", 1);
ae(["PPP", "P P", "PPP"], { P: "planks" }, "chest", 1);
ae(["P P", "PPP", "P P"], { P: "planks" }, "door_closed", 3);
ae(["C", "S"], { C: "coal", S: "stick" }, "torch", 4);
ae(["C", "S"], { C: "charcoal", S: "stick" }, "torch", 4);
ae([" S ", "SCS", "SSS"], { S: "stick", C: "coal" }, "campfire", 1);
ae(["WWW", "PPP"], { W: "wool", P: "planks" }, "bed", 1);
ae(["BB", "BB"], { B: "brick" }, "bricks", 1);
ae(["SS", "SS"], { S: "stone" }, "stone_bricks", 4);
ae(["SS", "SS"], { S: "sandstone" }, "sandstone_bricks", 4);
ae(["SS", "SS"], { S: "understone" }, "understone_bricks", 4);
ae(["SS", "SS"], { S: "emberstone" }, "emberstone_bricks", 4);
ae(["SS", "SS"], { S: "rustrock" }, "rustrock_bricks", 4);
hn(["cobblestone", "tall_grass"], "mossy_stone", 1);
ae([" D ", "DGD", " D "], { D: "ember_dust", G: "glass" }, "emberlight", 1);
ae(
  ["I I", " T ", "I I"],
  { I: "ferrite_ingot", T: "torch" },
  "ferro_lantern",
  1,
);
const rS = {
    pickaxe: { pattern: ["MMM", " S ", " S "], station: "table" },
    axe: { pattern: ["MM ", "MS ", " S "], station: "table" },
    shovel: { pattern: [" M ", " S ", " S "], station: "hand" },
    hoe: { pattern: ["MM ", " S ", " S "], station: "table" },
    sword: { pattern: [" M ", " M ", " S "], station: "hand" },
  },
  oS = {
    wood: "planks",
    stone: "cobblestone",
    ferrite: "ferrite_ingot",
    aurum: "aurum_ingot",
    aetherite: "aetherite_gem",
  };
for (const [i, t] of Object.entries(oS))
  for (const [e, n] of Object.entries(rS))
    ae(n.pattern, { M: t, S: "stick" }, `${i}_${e}`, 1, n.station);
ae(["I ", " I"], { I: "ferrite_ingot" }, "ferrite_shears", 1);
ae(["S T", "S T", "S T"], { S: "stick", T: "string" }, "bow", 1);
ae(["F", "S", "H"], { F: "feather", S: "stick", H: "stone_shard" }, "arrow", 4);
const aS = {
    head: ["MMM", "M M"],
    chest: ["M M", "MMM", "MMM"],
    legs: ["MMM", "M M", "M M"],
    feet: ["M M", "M M"],
  },
  lS = {
    leather: "leather",
    ferrite: "ferrite_ingot",
    aurum: "aurum_ingot",
    aetherite: "aetherite_gem",
  };
for (const [i, t] of Object.entries(lS))
  for (const [e, n] of Object.entries(aS)) ae(n, { M: t }, `${i}_${e}`, 1);
hn(["string", "leather"], "name_tag", 1);
hn(["bone"], "ground_bone", 3, "hand");
ae(["WWW"], { W: "wheat" }, "bread", 1, "hand");
hn(["wool", "flower_red"], "wool_red", 1);
hn(["wool", "flower_blue"], "wool_blue", 1);
hn(["wool", "flower_yellow"], "wool_yellow", 1);
hn(["wool", "cactus"], "wool_green", 1);
hn(["wool", "coal"], "wool_black", 1);
hn(["cobblestone", "flower_red"], "rosestone", 2);
hn(["cobblestone", "sand"], "palestone", 2);
ae(["WWW", "WWW", "WWW"], { W: "wheat" }, "straw_bale", 1);
hn(["straw_bale"], "wheat", 9);
ae(["I I", " I "], { I: "ferrite_ingot" }, "bucket", 1);
ae(["CCC", "CCC", "CCC"], { C: "coal" }, "coal_block", 1);
hn(["coal_block"], "coal", 9);
ae(["III", "III", "III"], { I: "ferrite_ingot" }, "ferrite_block", 1);
hn(["ferrite_block"], "ferrite_ingot", 9);
ae(["III", "III", "III"], { I: "aurum_ingot" }, "aurum_block", 1);
hn(["aurum_block"], "aurum_ingot", 9);
ae(["III", "III", "III"], { I: "copper_ingot" }, "copper_block", 1);
hn(["copper_block"], "copper_ingot", 9);
ae(["GGG", "GGG", "GGG"], { G: "aetherite_gem" }, "crystal_block", 1);
hn(["crystal_block"], "aetherite_gem", 9);
const ir = lc,
  cc = [
    { input: "raw_ferrite", output: "ferrite_ingot", count: 1, seconds: 10 },
    { input: "raw_copper", output: "copper_ingot", count: 1, seconds: 10 },
    { input: "raw_aurum", output: "aurum_ingot", count: 1, seconds: 10 },
    { input: "sand", output: "glass", count: 1, seconds: 10 },
    { input: "clay_ball", output: "brick", count: 1, seconds: 10 },
    { input: "cobblestone", output: "stone", count: 1, seconds: 10 },
    {
      input: "cobbled_understone",
      output: "understone",
      count: 1,
      seconds: 10,
    },
    { input: "raw_meat", output: "cooked_meat", count: 1, seconds: 12 },
    { input: "log", output: "charcoal", count: 1, seconds: 12 },
    { input: "log_pine", output: "charcoal", count: 1, seconds: 12 },
    { input: "log_dune", output: "charcoal", count: 1, seconds: 12 },
  ];
function Go(i) {
  return cc.find((t) => t.input === i);
}
const bo = 0,
  Nl = 1,
  Eo = 2,
  cS = 0.5;
function uS() {
  return {
    kind: "furnace",
    slots: [null, null, null],
    burnLeft: 0,
    burnTotal: 0,
    progress: 0,
  };
}
function Ul(i) {
  return i.burnLeft > 0;
}
function hS(i) {
  const t = i.slots[bo];
  if (!t) return !1;
  const e = Go(t.item);
  if (!e) return !1;
  const n = i.slots[Eo];
  return n ? n.item === e.output && n.count + e.count <= ur(n.item) : !0;
}
function dS(i) {
  const t = i.slots[bo];
  return t ? (Go(t.item)?.seconds ?? 0) : 0;
}
function Vu(i, t) {
  const e = i[t];
  e && (i[t] = e.count > 1 ? { item: e.item, count: e.count - 1 } : null);
}
function fS(i, t) {
  const e = hS(i);
  if (i.burnLeft <= 0 && e) {
    const o = i.slots[Nl],
      a = o ? sc(o.item) : 0;
    a > 0 && (Vu(i.slots, Nl), (i.burnLeft = a), (i.burnTotal = a));
  }
  if (i.burnLeft <= 0) {
    i.progress = Math.max(0, i.progress - t * 2);
    return;
  }
  if (((i.burnLeft = Math.max(0, i.burnLeft - t)), !e)) {
    i.progress = 0;
    return;
  }
  i.progress += t;
  const n = i.slots[bo],
    s = n ? Go(n.item) : void 0;
  if (!s || i.progress < s.seconds) return;
  ((i.progress = 0), Vu(i.slots, bo));
  const r = i.slots[Eo];
  i.slots[Eo] = r
    ? { item: r.item, count: r.count + s.count }
    : { item: s.output, count: s.count };
}
function pS(i, t) {
  const e = Ul(i);
  let n = Math.max(0, t);
  for (; n > 1e-9;) {
    const r = Math.min(n, cS);
    (fS(i, r), (n -= r));
  }
  const s = Ul(i);
  return { lit: s, changed: s !== e };
}
function mS(i, t) {
  return i === Nl ? sc(t.item) > 0 : i === Eo ? !1 : Go(t.item) !== void 0;
}
function gS(i) {
  const t = i.burnTotal > 0 ? Math.round((i.burnLeft / i.burnTotal) * 100) : 0,
    e = dS(i),
    n = e > 0 ? Math.round((i.progress / e) * 100) : 0;
  return { lit: Ul(i), fuel: t, smelt: n };
}
const Id = 27;
function _S(i) {
  if (!i || typeof i != "object") return null;
  const t = i;
  if (typeof t.item != "string" || typeof t.count != "number" || t.count <= 0)
    return null;
  const e = { item: t.item, count: Math.floor(t.count) };
  return (typeof t.durability == "number" && (e.durability = t.durability), e);
}
function Wu(i, t) {
  const e = Array.isArray(i) ? i : [],
    n = [];
  for (let s = 0; s < t; s++) n.push(_S(e[s]));
  return n;
}
function La(i) {
  return typeof i == "number" && Number.isFinite(i) && i > 0 ? i : 0;
}
function Pa(i, t, e) {
  return `${i},${t},${e}`;
}
function vS(i) {
  return i === "furnace"
    ? uS()
    : { kind: "chest", slots: new Array(Id).fill(null) };
}
class wo {
  states = new Map();
  get size() {
    return this.states.size;
  }
  get(t, e, n) {
    return this.states.get(Pa(t, e, n));
  }
  open(t, e, n, s) {
    const r = Pa(e, n, s),
      o = this.states.get(r);
    if (o && o.kind === t) return o;
    const a = vS(t);
    return (this.states.set(r, a), a);
  }
  remove(t, e, n) {
    const s = Pa(t, e, n),
      r = this.states.get(s);
    return r ? (this.states.delete(s), r.slots.filter((o) => o !== null)) : [];
  }
  *furnaces() {
    for (const [t, e] of this.states) {
      if (e.kind !== "furnace") continue;
      const [n, s, r] = t.split(",").map(Number);
      yield [n, s, r, e];
    }
  }
  toJSON() {
    return [...this.states.entries()]
      .sort(([t], [e]) => (t < e ? -1 : t > e ? 1 : 0))
      .map(([t, e]) => ({ key: t, state: JSON.parse(JSON.stringify(e)) }));
  }
  static fromJSON(t) {
    const e = new wo();
    if (!Array.isArray(t)) return e;
    for (const n of t) {
      if (!n || typeof n != "object") continue;
      const { key: s, state: r } = n;
      if (
        typeof s != "string" ||
        !/^-?\d+,-?\d+,-?\d+$/.test(s) ||
        !r ||
        typeof r != "object"
      )
        continue;
      const o = r;
      o.kind === "chest"
        ? e.states.set(s, { kind: "chest", slots: Wu(o.slots, Id) })
        : o.kind === "furnace" &&
          e.states.set(s, {
            kind: "furnace",
            slots: Wu(o.slots, 3),
            burnLeft: La(o.burnLeft),
            burnTotal: La(o.burnTotal),
            progress: La(o.progress),
          });
    }
    return e;
  }
}
const xS = 0.4,
  SS = 0.75,
  Xu = 0.125;
function MS(i, t) {
  const e = ce(i);
  if (e.drops === "none") return [];
  if (e.drops === "self") {
    const s = rc(i);
    return s ? [{ item: s, count: 1 }] : [];
  }
  const n = [];
  for (const s of e.drops) {
    if (s.chance !== void 0 && t.next() >= s.chance) continue;
    const r = t.intRange(s.min, s.max);
    r > 0 && Ri(s.item) && n.push({ item: s.item, count: r });
  }
  return n;
}
class yS {
  drops = [];
  spawn(t, e, n, s, r = 2.5, o = xS) {
    if (t.count <= 0) return;
    const a = {
      item: t.item,
      count: t.count,
      x: e,
      y: n,
      z: s,
      vy: r,
      age: 0,
      pickupDelay: o,
    };
    (t.durability !== void 0 && (a.durability = t.durability),
      this.drops.push(a));
  }
  tick(t, e, n, s) {
    for (const r of this.drops)
      ((r.age += e),
        (r.pickupDelay = Math.max(0, r.pickupDelay - e)),
        !(n && r.pickupDelay <= 0 && this.attract(r, n, e)) &&
          this.fall(t, r, e));
    this.merge();
    for (let r = this.drops.length - 1; r >= 0; r--) {
      const o = this.drops[r];
      if (o.age >= Rf) {
        this.drops.splice(r, 1);
        continue;
      }
      if (!n || o.pickupDelay > 0) continue;
      const a = o.x - n.x,
        l = o.y - (n.y + co / 2),
        c = o.z - n.z;
      if (a * a + l * l + c * c > Cc * Cc) continue;
      const u = { item: o.item, count: o.count };
      o.durability !== void 0 && (u.durability = o.durability);
      const h = s(u);
      h ? (o.count = h.count) : this.drops.splice(r, 1);
    }
  }
  clear() {
    this.drops.length = 0;
  }
  attract(t, e, n) {
    const s = e.x - t.x,
      r = e.y + co / 2 - t.y,
      o = e.z - t.z,
      a = Math.hypot(s, r, o);
    if (a > Uf || a < 1e-6) return !1;
    const l = Math.min(a, Of * n) / a;
    return ((t.x += s * l), (t.y += r * l), (t.z += o * l), (t.vy = 0), !0);
  }
  fall(t, e, n) {
    e.vy = Math.max(Vl, e.vy + ps * n);
    const s = e.y + e.vy * n,
      r = Math.floor(s - Xu);
    if (e.vy <= 0 && Fe(t.getBlock(Math.floor(e.x), r, Math.floor(e.z)))) {
      ((e.y = r + 1 + Xu), (e.vy = 0));
      return;
    }
    e.y = s;
  }
  merge() {
    for (let t = 0; t < this.drops.length; t++) {
      const e = this.drops[t];
      if (!(Ss(e.item) > 0))
        for (let n = this.drops.length - 1; n > t; n--) {
          const s = this.drops[n];
          if (
            s.item !== e.item ||
            Math.hypot(e.x - s.x, e.y - s.y, e.z - s.z) > SS
          )
            continue;
          const r = ur(e.item) - e.count;
          if (r <= 0) break;
          const o = Math.min(r, s.count);
          ((e.count += o),
            (e.age = Math.min(e.age, s.age)),
            (s.count -= o),
            s.count <= 0 && this.drops.splice(n, 1));
        }
    }
  }
}
const bS = 4,
  ES = 0.6,
  wS = 0.25,
  AS = 0.3,
  TS = {
    tree_sable: {
      log: w.LOG,
      leaves: w.LEAVES,
      shape: "round",
      minTrunk: 4,
      maxTrunk: 5,
    },
    tree_pine: {
      log: w.LOG_PINE,
      leaves: w.LEAVES_PINE,
      shape: "cone",
      minTrunk: 6,
      maxTrunk: 8,
    },
    tree_dune: {
      log: w.LOG_DUNE,
      leaves: w.LEAVES_DUNE,
      shape: "flat",
      minTrunk: 3,
      maxTrunk: 4,
    },
  };
function uc(i) {
  const t = ce(i).growth;
  return t !== void 0 && t.crop === "wheat";
}
function RS(i, t, e, n, s = bS) {
  for (let r = 0; r <= 1; r++)
    for (let o = -s; o <= s; o++)
      for (let a = -s; a <= s; a++)
        if (i.getBlock(t + a, e + r, n + o) === w.WATER) return !0;
  return !1;
}
function CS(i, t, e, n) {
  const s = i.getBlock(t, e, n);
  if (s !== w.FARMLAND && s !== w.FARMLAND_WET) return s;
  if (Fe(i.getBlock(t, e + 1, n))) return (i.setBlock(t, e, n, w.DIRT), w.DIRT);
  const r = RS(i, t, e, n) ? w.FARMLAND_WET : w.FARMLAND;
  return (r !== s && i.setBlock(t, e, n, r), r);
}
function hc(i, t, e, n, s = 1) {
  let r = i.getBlock(t, e, n),
    o = !1;
  for (let a = 0; a < s; a++) {
    const l = ce(r).growth?.next;
    if (l == null) break;
    ((r = l), (o = !0));
  }
  return (o && i.setBlock(t, e, n, r), o);
}
function LS(i, t, e, n, s) {
  return !uc(i.getBlock(t, e, n)) ||
    i.getBlock(t, e - 1, n) !== w.FARMLAND_WET ||
    s.next() >= ES
    ? !1
    : hc(i, t, e, n);
}
function Hs(i, t, e, n, s) {
  if (e < 1 || e >= Yt) return;
  const r = i.getBlock(t, e, n);
  (r === w.AIR || r === w.TALL_GRASS || ce(r).render === "cross") &&
    i.setBlock(t, e, n, s);
}
function Dd(i, t, e, n, s) {
  const r = ce(i.getBlock(t, e, n)),
    o = r.saplingOf ? TS[r.saplingOf] : void 0;
  if (!o) return !1;
  const a = s.intRange(o.minTrunk, o.maxTrunk);
  if (e + a + 3 >= Yt) return !1;
  for (let c = 1; c <= a + 1; c++) {
    const u = i.getBlock(t, e + c, n);
    if (u !== w.AIR && ce(u).render !== "cross") return !1;
  }
  i.setBlock(t, e, n, o.log);
  for (let c = 1; c < a; c++) i.setBlock(t, e + c, n, o.log);
  const l = e + a;
  if (o.shape === "round")
    for (let c = -2; c <= 1; c++) {
      const u = c <= -1 ? 2 : 1;
      for (let h = -u; h <= u; h++)
        for (let d = -u; d <= u; d++)
          (u === 2 && Math.abs(h) === 2 && Math.abs(d) === 2) ||
            Hs(i, t + h, l + c, n + d, o.leaves);
    }
  else if (o.shape === "cone") {
    let c = 0;
    for (let u = l; u >= e + 2; u--) {
      for (let h = -c; h <= c; h++)
        for (let d = -c; d <= c; d++)
          Math.abs(h) + Math.abs(d) > c + 1 || Hs(i, t + h, u, n + d, o.leaves);
      c = (c + 1) % 3;
    }
  } else {
    for (let c = -2; c <= 2; c++)
      for (let u = -2; u <= 2; u++)
        (Math.abs(c) === 2 && Math.abs(u) === 2) ||
          Hs(i, t + c, l, n + u, o.leaves);
    for (let c = -1; c <= 1; c++)
      for (let u = -1; u <= 1; u++) Hs(i, t + c, l + 1, n + u, o.leaves);
  }
  return (Hs(i, t, l + 1, n, o.leaves), !0);
}
function PS(i, t, e, n, s) {
  const r = i.getBlock(t, e, n);
  return uc(r) || r === w.DEWBERRY_EMPTY
    ? hc(i, t, e, n, s.intRange(1, 2))
    : ce(r).saplingOf
      ? s.next() < 0.45
        ? Dd(i, t, e, n, s)
        : !0
      : !1;
}
function IS(i, t, e, n, s) {
  const r = i.getBlock(t, e, n);
  if (r === w.FARMLAND || r === w.FARMLAND_WET) {
    CS(i, t, e, n);
    return;
  }
  if (uc(r)) {
    LS(i, t, e, n, s);
    return;
  }
  if (r === w.DEWBERRY_EMPTY) {
    s.next() < AS && hc(i, t, e, n);
    return;
  }
  ce(r).saplingOf && s.next() < wS && Dd(i, t, e, n, s);
}
const DS = {
    [Ad]: [1, 0, 0],
    [Td]: [-1, 0, 0],
    [nr]: [0, 1, 0],
    [oc]: [0, -1, 0],
    [zo]: [0, 0, 1],
    [ac]: [0, 0, -1],
  },
  NS = { farmland_wet: "farmland" };
function US(i) {
  return i === "seeds"
    ? w.WHEAT_0
    : i === "water_bucket"
      ? w.WATER
      : Ed(i)
        ? bd(i)
        : -1;
}
function Nd(i) {
  return zf.has(i);
}
function Ud(i) {
  if (i.id !== w.AIR && Nd(i.id)) return { x: i.x, y: i.y, z: i.z };
  const [t, e, n] = DS[i.face] ?? [0, 1, 0];
  return { x: i.x + t, y: i.y + e, z: i.z + n };
}
function OS(i, t) {
  const e = Ch / 2;
  return (
    i.x < t.x + e &&
    i.x + 1 > t.x - e &&
    i.z < t.z + e &&
    i.z + 1 > t.z - e &&
    i.y < t.y + co &&
    i.y + 1 > t.y
  );
}
function kS(i) {
  const t = ce(i).name;
  return NS[t] ?? t;
}
function Od(i, t, e) {
  const n = ce(e),
    s = i.getBlock(t.x, t.y - 1, t.z);
  return Bf.has(e) && e !== w.DEWBERRY_EMPTY
    ? s === w.FARMLAND || s === w.FARMLAND_WET
      ? null
      : "wrong-soil"
    : n.plantedOn
      ? n.plantedOn.includes(kS(s))
        ? null
        : "wrong-soil"
      : n.needsSupport && !Fe(s)
        ? "no-support"
        : null;
}
function FS(i, t, e, n) {
  const s = US(e);
  if (s < 0 || s === w.AIR) return { ok: !1, reason: "not-placeable" };
  const r = Ud(t);
  if (r.y < 1 || r.y >= Yt) return { ok: !1, reason: "out-of-world" };
  if (!Nd(i.getBlock(r.x, r.y, r.z))) return { ok: !1, reason: "occupied" };
  const o = Od(i, r, s);
  if (o) return { ok: !1, reason: o };
  if (Fe(s) && OS(r, n)) return { ok: !1, reason: "player" };
  // A furnace is placed with its fire hole towards the player.
  const l = n.x - r.x - 0.5,
    c = n.z - r.z - 0.5,
    u = Math.abs(l) > Math.abs(c) ? (l > 0 ? 0 : 1) : c > 0 ? 4 : 5;
  i.setBlock(r.x, r.y, r.z, s === w.FURNACE ? FURNACE_IDS[u] : s);
  const a = e === "water_bucket" ? { item: "bucket", count: 1 } : null;
  return { ok: !0, x: r.x, y: r.y, z: r.z, blockId: s, give: a };
}
function BS(i, t, e) {
  if (li(e)?.kind === "hoe") {
    const n = i.getBlock(t.x, t.y + 1, t.z);
    return (t.id === w.GRASS || t.id === w.DIRT) && !Fe(n)
      ? (i.setBlock(t.x, t.y, t.z, w.FARMLAND),
        { ok: !0, x: t.x, y: t.y, z: t.z, consume: !1, give: null, wear: 1 })
      : { ok: !1 };
  }
  if (e === "bucket") {
    const n = Ud(t);
    return i.getBlock(n.x, n.y, n.z) !== w.WATER
      ? { ok: !1 }
      : (i.setBlock(n.x, n.y, n.z, w.AIR),
        {
          ok: !0,
          ...n,
          consume: !0,
          give: { item: "water_bucket", count: 1 },
          wear: 0,
        });
  }
  return { ok: !1 };
}
function zS(i, t, e) {
  const n = i.getBlock(e.x, e.y, e.z);
  switch (ce(n).interactive) {
    case "door": {
      const r = n === w.DOOR_CLOSED;
      return (
        i.setBlock(e.x, e.y, e.z, r ? w.DOOR_OPEN : w.DOOR_CLOSED),
        { kind: "door", open: r }
      );
    }
    case "crafting":
      return { kind: "crafting" };
    case "chest":
      return {
        kind: "container",
        state: t.open("chest", e.x, e.y, e.z),
        at: e,
      };
    case "furnace":
      return {
        kind: "container",
        state: t.open("furnace", e.x, e.y, e.z),
        at: e,
      };
    case "fume":
      return { kind: "fume", at: e };
    case "bed": {
      const r = { x: e.x + 0.5, y: e.y + 1, z: e.z + 0.5 };
      return i.isNight
        ? (i.skipToMorning(), { kind: "bed", slept: !0, spawn: r })
        : { kind: "bed", slept: !1, spawn: r };
    }
    default:
      return null;
  }
}
function HS(i, t, e, n) {
  const s = [];
  let r = e + 1;
  for (let o = 0; o < 8; o++, r++) {
    const a = i.getBlock(t, r, n),
      l = ce(a);
    if ((!l.needsSupport && !l.plantedOn) || !Od(i, { x: t, y: r, z: n }, a))
      break;
    (i.setBlock(t, r, n, w.AIR), s.push({ x: t, y: r, z: n, id: a }));
  }
  return s;
}
const Ia = ["head", "chest", "legs", "feet"],
  GS = 20;
function VS(i, t, e) {
  if (i <= 0 || e <= 0) return 0;
  const n = Math.max(i / 5, i - e / (t + 8));
  return e * (Math.max(0, Math.min(GS, n)) / 25);
}
class Ao {
  slots = Ia.map(() => null);
  get points() {
    let t = 0;
    for (const e of this.slots) e && (t += Yr(e.item)?.points ?? 0);
    return t;
  }
  get toughness() {
    let t = 0;
    for (const e of this.slots) e && (t += Yr(e.item)?.toughness ?? 0);
    return t;
  }
  accepts(t, e) {
    return Yr(e.item)?.slot === Ia[t];
  }
  wear() {
    for (let t = 0; t < this.slots.length; t++) {
      const e = this.slots[t];
      if (!e) continue;
      const n = Ss(e.item);
      if (n <= 0) continue;
      const s = (e.durability ?? n) - 1;
      this.slots[t] = s <= 0 ? null : { item: e.item, count: 1, durability: s };
    }
  }
  clear() {
    for (let t = 0; t < this.slots.length; t++) this.slots[t] = null;
  }
  toJSON() {
    return {
      slots: this.slots.map((t) =>
        t
          ? t.durability === void 0
            ? { item: t.item, count: 1 }
            : { item: t.item, count: 1, durability: t.durability }
          : null,
      ),
    };
  }
  static fromJSON(t) {
    const e = new Ao();
    if (!t || typeof t != "object") return e;
    const n = t.slots;
    if (!Array.isArray(n)) return e;
    for (let s = 0; s < e.slots.length; s++) {
      const r = n[s];
      if (!r || typeof r.item != "string") continue;
      const o = Yr(r.item);
      if (!o || o.slot !== Ia[s]) continue;
      const a =
        typeof r.durability == "number" && Number.isFinite(r.durability)
          ? Math.max(1, Math.min(o.durability, Math.floor(r.durability)))
          : void 0;
      e.slots[s] =
        a === void 0
          ? { item: r.item, count: 1 }
          : { item: r.item, count: 1, durability: a };
    }
    return e;
  }
}
function Ol(i, t, e) {
  return Number.isFinite(i) ? Math.max(t, Math.min(e, Math.floor(i))) : t;
}
function Da(i) {
  const t = Ri(i);
  return t ? (t.tool ? bf : t.stackSize) : Wl;
}
function gn(i, t, e) {
  const n = Ss(i);
  if (n <= 0) return { item: i, count: t };
  const s = e === void 0 ? n : Ol(e, 1, n);
  return { item: i, count: t, durability: s };
}
function Yu(i) {
  return gn(i.item, i.count, i.durability);
}
class To {
  slots;
  hotbarIndex;
  constructor() {
    ((this.slots = new Array(yf).fill(null)), (this.hotbarIndex = 0));
  }
  get selected() {
    return this.slots[this.hotbarIndex] ?? null;
  }
  get selectedIndex() {
    return this.hotbarIndex;
  }
  set selectedIndex(t) {
    this.hotbarIndex = Ol(t, 0, ke - 1);
  }
  add(t) {
    if (!Number.isFinite(t.count) || t.count <= 0) return null;
    const e = Da(t.item),
      n = Ss(t.item) > 0;
    let s = Math.floor(t.count);
    if (!n)
      for (let r = 0; r < this.slots.length && s > 0; r++) {
        const o = this.slots[r];
        if (!o || o.item !== t.item) continue;
        const a = e - o.count;
        if (a <= 0) continue;
        const l = Math.min(a, s);
        ((this.slots[r] = { item: o.item, count: o.count + l }), (s -= l));
      }
    for (let r = 0; r < this.slots.length && s > 0; r++) {
      if (this.slots[r] !== null) continue;
      const o = Math.min(e, s);
      ((this.slots[r] = gn(t.item, o, t.durability)), (s -= o));
    }
    return s <= 0 ? null : gn(t.item, s, t.durability);
  }
  removeAt(t, e) {
    const n = this.stackAt(t);
    if (!n || !Number.isFinite(e) || e <= 0) return null;
    const s = Math.min(Math.floor(e), n.count);
    return s <= 0
      ? null
      : ((this.slots[t] =
          s === n.count ? null : gn(n.item, n.count - s, n.durability)),
        gn(n.item, s, n.durability));
  }
  swap(t, e) {
    if (!this.inBounds(t) || !this.inBounds(e) || t === e) return !1;
    const n = this.slots[t];
    return ((this.slots[t] = this.slots[e]), (this.slots[e] = n), !0);
  }
  split(t) {
    const e = this.stackAt(t);
    if (!e || e.count < 2) return null;
    let n = -1;
    for (let o = 0; o < this.slots.length; o++)
      if (o !== t && this.slots[o] === null) {
        n = o;
        break;
      }
    if (n < 0) return null;
    const s = Math.floor(e.count / 2),
      r = gn(e.item, s, e.durability);
    return (
      (this.slots[t] = gn(e.item, e.count - s, e.durability)),
      (this.slots[n] = r),
      r
    );
  }
  moveTo(t, e) {
    if (!this.inBounds(t) || !this.inBounds(e) || t === e) return !1;
    const n = this.slots[t];
    if (!n) return !1;
    const s = this.slots[e];
    if (!s) return ((this.slots[e] = Yu(n)), (this.slots[t] = null), !0);
    if (s.item !== n.item) return !1;
    const r = Da(s.item) - s.count;
    if (r <= 0) return !1;
    const o = Math.min(r, n.count);
    return (
      (this.slots[e] = gn(s.item, s.count + o, s.durability)),
      (this.slots[t] =
        o === n.count ? null : gn(n.item, n.count - o, n.durability)),
      !0
    );
  }
  count(t) {
    let e = 0;
    for (const n of this.slots) n && n.item === t && (e += n.count);
    return e;
  }
  consume(t, e) {
    if (!Number.isFinite(e)) return !1;
    const n = Math.floor(e);
    if (n <= 0) return !0;
    if (this.count(t) < n) return !1;
    let s = n;
    for (let r = 0; r < this.slots.length && s > 0; r++) {
      const o = this.slots[r];
      if (!o || o.item !== t) continue;
      const a = Math.min(o.count, s);
      ((this.slots[r] =
        a === o.count ? null : gn(o.item, o.count - a, o.durability)),
        (s -= a));
    }
    return !0;
  }
  damage(t, e = 1) {
    const n = this.stackAt(t);
    if (!n || !Number.isFinite(e) || e <= 0) return !1;
    const s = Ss(n.item);
    if (s <= 0) return !1;
    const r = (n.durability ?? s) - Math.floor(e);
    return r <= 0
      ? ((this.slots[t] = null), !0)
      : ((this.slots[t] = { item: n.item, count: n.count, durability: r }), !1);
  }
  toJSON() {
    return {
      slots: this.slots.map((t) => (t ? Yu(t) : null)),
      hotbarIndex: this.hotbarIndex,
    };
  }
  static fromJSON(t) {
    const e = new To(),
      n = Array.isArray(t?.slots) ? t.slots : [];
    for (let s = 0; s < e.slots.length; s++) {
      const r = n[s];
      if (!r || typeof r.item != "string" || typeof r.count != "number")
        continue;
      const o = Math.min(Math.floor(r.count), Da(r.item));
      if (o <= 0) continue;
      const a = typeof r.durability == "number" ? r.durability : void 0;
      e.slots[s] = gn(r.item, o, a);
    }
    return ((e.hotbarIndex = Ol(t?.hotbarIndex ?? 0, 0, ke - 1)), e);
  }
  stackAt(t) {
    return this.inBounds(t) ? this.slots[t] : null;
  }
  inBounds(t) {
    return Number.isInteger(t) && t >= 0 && t < this.slots.length;
  }
}
const WS = [
  { item: "bread", min: 1, max: 3, chance: 0.9 },
  { item: "coal", min: 2, max: 6, chance: 0.8 },
  { item: "stick", min: 3, max: 8, chance: 0.7 },
  { item: "arrow", min: 4, max: 10, chance: 0.5 },
  { item: "leather", min: 1, max: 2, chance: 0.4 },
  { item: "ferrite_ingot", min: 1, max: 2, chance: 0.25 },
  { item: "apple", min: 1, max: 2, chance: 0.35 },
  { item: "torch", min: 2, max: 4, chance: 0.3 },
];
function XS(i) {
  const t = [];
  for (const e of WS) {
    if (i.next() >= e.chance) continue;
    const n = i.intRange(e.min, e.max);
    n > 0 && t.push({ item: e.item, count: n });
  }
  return t;
}
const YS = 0.3,
  qS = 5,
  $S = 0.25;
class KS {
  list = [];
  get count() {
    return this.list.length;
  }
  shoot(t, e, n, s, r = !1) {
    const o = Math.hypot(e.x, e.y, e.z) || 1,
      a = {
        x: t.x,
        y: t.y,
        z: t.z,
        vx: (e.x / o) * n,
        vy: (e.y / o) * n,
        vz: (e.z / o) * n,
        damage: s,
        life: qS,
        hostile: r,
      };
    return (this.list.push(a), a);
  }
  tick(t, e, n) {
    const s = [];
    for (let r = this.list.length - 1; r >= 0; r--) {
      const o = this.list[r];
      if (((o.life -= e), o.life <= 0)) {
        this.list.splice(r, 1);
        continue;
      }
      o.vy += ps * YS * e;
      let a = Math.hypot(o.vx, o.vy, o.vz) * e;
      const l = Math.hypot(o.vx, o.vy, o.vz) || 1,
        c = { x: o.vx / l, y: o.vy / l, z: o.vz / l };
      let u = null;
      for (; a > 0 && !u;) {
        const h = Math.min($S, a);
        if (((a -= h), n(o, c, h))) {
          u = { x: o.x, y: o.y, z: o.z, blocked: !1 };
          break;
        }
        ((o.x += c.x * h),
          (o.y += c.y * h),
          (o.z += c.z * h),
          Fe(t.getBlock(Math.floor(o.x), Math.floor(o.y), Math.floor(o.z))) &&
            (u = { x: o.x, y: o.y, z: o.z, blocked: !0 }));
      }
      u && (s.push(u), this.list.splice(r, 1));
    }
    return s;
  }
  clear() {
    this.list.length = 0;
  }
}
const qu = 1.5,
  jS = 5;
function kd(i, t) {
  const e = ce(i);
  if (e.hardness < 0) return "unbreakable";
  const n = t ? li(t) : void 0,
    s = !!n && e.tool !== null && n.kind === e.tool;
  return s && n.tier < e.tier ? "blocked" : s ? "fast" : "slow";
}
function Fd(i, t) {
  return ce(i).tier <= 0 ? !0 : kd(i, t) === "fast";
}
function ZS(i, t) {
  const e = ce(i),
    n = kd(i, t);
  if (n === "unbreakable" || n === "blocked") return Number.POSITIVE_INFINITY;
  if (e.hardness === 0) return 0;
  if (n === "fast") {
    const r = li(t ?? "")?.efficiency ?? 1;
    return (e.hardness * qu) / r;
  }
  const s = Fd(i, t) ? qu : jS;
  return e.hardness * s;
}
function JS(i, t) {
  return !t || !li(t) ? 0 : ce(i).hardness > 0 ? 1 : 0;
}
class QS {
  target = null;
  progress = 0;
  blocked = !1;
  reset() {
    ((this.target = null), (this.progress = 0), (this.blocked = !1));
  }
  tick(t, e, n, s, r) {
    if (!e) return (this.reset(), null);
    const o = t.getBlock(e.x, e.y, e.z);
    (this.target !== null &&
      this.target.x === e.x &&
      this.target.y === e.y &&
      this.target.z === e.z &&
      this.target.id === o) ||
      ((this.target = { x: e.x, y: e.y, z: e.z, id: o }),
      (this.progress = 0),
      (this.blocked = !1));
    const l = r && ce(o).hardness >= 0 ? 0 : ZS(o, n);
    if (!Number.isFinite(l)) {
      const c = !this.blocked;
      return (
        (this.blocked = !0),
        c ? { kind: "blocked", x: e.x, y: e.y, z: e.z, id: o } : null
      );
    }
    return (
      (this.progress = l <= 0 ? 1 : this.progress + s / l),
      this.progress < 1
        ? null
        : (t.setBlock(e.x, e.y, e.z, 0),
          this.reset(),
          {
            kind: "broken",
            x: e.x,
            y: e.y,
            z: e.z,
            id: o,
            harvest: !r && Fd(o, n),
            wear: r ? 0 : JS(o, n),
          })
    );
  }
}
const tM = 10,
  eM = 50,
  nM = 100;
class iM {
  constructor(t) {
    this.dayTicks = t;
  }
  blocks = 0;
  kills = 0;
  days = 0;
  startTicks = 0;
  reset(t = 0) {
    ((this.blocks = 0),
      (this.kills = 0),
      (this.days = 0),
      (this.startTicks = t));
  }
  blockBroken() {
    this.blocks++;
  }
  kill() {
    this.kills++;
  }
  update(t) {
    this.days = Math.max(0, Math.floor((t - this.startTicks) / this.dayTicks));
  }
  get value() {
    return this.blocks * tM + this.kills * eM + this.days * nM;
  }
}
const $u = (89 * Math.PI) / 180,
  Na = 1e-6,
  Ua = Math.PI * 2;
function sM(i) {
  return ((((i + Math.PI) % Ua) + Ua) % Ua) - Math.PI;
}
function rM(i) {
  return Math.min($u, Math.max(-$u, i));
}
function $r(i, t, e, n) {
  const s = 1 - Math.pow(e, n * Qs);
  return i + (t - i) * s;
}
class oM {
  constructor(t, e, n = {}) {
    ((this.world = t),
      (this.canFly = n.canFly ?? !1),
      (this.state = {
        position: { x: e.x, y: e.y, z: e.z },
        velocity: { x: 0, y: 0, z: 0 },
        yaw: 0,
        pitch: 0,
        onGround: !1,
        inWater: !1,
        flying: !1,
        sprinting: !1,
      }));
  }
  state;
  canFly;
  spawnAt(t) {
    const { position: e, velocity: n } = this.state;
    ((e.x = t.x),
      (e.y = t.y),
      (e.z = t.z),
      (n.x = 0),
      (n.y = 0),
      (n.z = 0),
      (this.state.onGround = !1),
      (this.state.inWater = !1),
      (this.state.flying = !1),
      (this.state.sprinting = !1));
  }
  look(t, e) {
    ((this.state.yaw = sM(this.state.yaw + t)),
      (this.state.pitch = rM(this.state.pitch + e)));
  }
  eyePosition() {
    const { x: t, y: e, z: n } = this.state.position;
    return { x: t, y: e + pf, z: n };
  }
  lookDirection() {
    const { yaw: t, pitch: e } = this.state,
      n = Math.cos(e);
    return { x: -Math.sin(t) * n, y: Math.sin(e), z: -Math.cos(t) * n };
  }
  move(t, e) {
    if (!(e > 0)) return;
    let n = e;
    for (; n > Na;) {
      const s = Math.min(n, Nf);
      (this.step(t, s), (n -= s));
    }
  }
  step(t, e) {
    const n = this.state,
      { position: s, velocity: r } = n;
    if (
      this.world.isBlockLoaded &&
      !this.world.isBlockLoaded(Math.floor(s.x), Math.floor(s.z))
    ) {
      ((r.x = 0), (r.y = 0), (r.z = 0));
      return;
    }
    n.flying = this.canFly && t.fly;
    let o = t.forward,
      a = t.strafe;
    const l = Math.hypot(o, a);
    (l > 1 && ((o /= l), (a /= l)),
      (n.sprinting = t.sprint && o > 0 && !t.sneak && !n.inWater));
    let c = mf;
    (n.flying ? (c = wc) : n.inWater ? (c = pr) : n.sprinting && (c = gf),
      t.sneak && !n.flying && (c *= Pf));
    const u = Math.sin(n.yaw),
      h = Math.cos(n.yaw),
      d = (-u * o + h * a) * c,
      p = (-h * o - u * a) * c;
    let g = If;
    if (
      (n.flying || n.onGround ? (g = Ac) : n.inWater && (g = Ko),
      (r.x = $r(r.x, d, g, e)),
      (r.z = $r(r.z, p, g, e)),
      n.flying)
    ) {
      const S = (t.jump ? 1 : 0) - (t.sneak ? 1 : 0);
      r.y = $r(r.y, S * wc, Ac, e);
    } else
      n.inWater
        ? ((r.y += ps * Df * e),
          t.jump && (r.y = $r(r.y, pr, Ko, e)),
          (r.y *= Math.pow(Ko, e * Qs)),
          (r.y = Math.min(pr, Math.max(-pr, r.y))))
        : (t.jump && n.onGround && ((r.y = _f), (n.onGround = !1)),
          (r.y += ps * e),
          (r.y *= Math.pow(vf, e * Qs)),
          (r.y = Math.max(Vl, r.y)));
    const _ = r.x * e,
      f = r.y * e,
      m = r.z * e,
      b = wd(this.world, s.x, s.y, s.z, _, f, m, {
        stepHeight: n.onGround && !n.flying ? Lh : 0,
      });
    (Math.abs(b.x - s.x) + Na < Math.abs(_) && (r.x = 0),
      Math.abs(b.z - s.z) + Na < Math.abs(m) && (r.z = 0),
      ((b.onGround && r.y < 0) || (b.hitCeiling && r.y > 0)) && (r.y = 0),
      (s.x = b.x),
      (s.y = b.y),
      (s.z = b.z),
      (n.onGround = b.onGround),
      (n.inWater = b.inWater));
  }
}
const Ku = 1,
  aM = 5,
  lM = 2,
  ju = 1,
  cM = 1,
  Zu = 4,
  uM = 17,
  Ju = 4,
  hM = 3,
  Oa = 4,
  dM = 0.01,
  fM = 0.05,
  pM = 0.2,
  ka = 5,
  mM = -16;
function Zn(i, t, e) {
  return Math.min(e, Math.max(t, i));
}
function Gs(i, t) {
  return typeof i == "number" && Number.isFinite(i) ? i : t;
}
function gM(i) {
  return i <= Tc ? 0 : Math.ceil((i - Tc) * xf);
}
class Ro {
  health = Si;
  hunger = Mi;
  saturation = ka;
  air = Ei;
  exhaustion = 0;
  armorPoints = 0;
  armorToughness = 0;
  lastDamage = null;
  peakY = null;
  drownTimer = 0;
  starveTimer = 0;
  regenTimer = 0;
  get dead() {
    return this.health <= 0;
  }
  damage(t, e) {
    if (this.dead || t <= 0) return { amount: 0, source: e, died: !1 };
    const n =
        e === "mob" || e === "fall"
          ? VS(this.armorPoints, this.armorToughness, t)
          : 0,
      s = Math.round((t - n) * 10) / 10;
    ((this.health = Math.max(0, this.health - s)), (this.lastDamage = e));
    const r = { amount: s, source: e, died: this.dead };
    return (n > 0 && (r.absorbed = n), r);
  }
  heal(t) {
    this.dead || (this.health = Zn(this.health + t, 0, Si));
  }
  canEat(t) {
    return !this.dead && So(t) !== void 0 && this.hunger < Mi;
  }
  eat(t) {
    const e = So(t);
    return !e || !this.canEat(t)
      ? !1
      : ((this.hunger = Zn(this.hunger + e.hunger, 0, Mi)),
        (this.saturation = Zn(this.saturation + e.saturation, 0, this.hunger)),
        !0);
  }
  addExhaustion(t) {
    for (this.exhaustion += t; this.exhaustion >= Oa;)
      ((this.exhaustion -= Oa),
        this.saturation > 0
          ? (this.saturation = Math.max(0, this.saturation - 1))
          : (this.hunger = Math.max(0, this.hunger - 1)));
  }
  tick(t, e) {
    const n = [];
    if (this.dead || t <= 0) return n;
    const s = (o) => {
      o.amount > 0 && n.push(o);
    };
    if (e.y < mM) return (s(this.damage(this.health, "void")), n);
    if (
      (e.flying || e.inWater
        ? (this.peakY = null)
        : e.onGround
          ? (this.peakY !== null &&
              s(this.damage(gM(this.peakY - e.y), "fall")),
            (this.peakY = null))
          : (this.peakY =
              this.peakY === null ? e.y : Math.max(this.peakY, e.y)),
      e.headInWater)
    ) {
      const o = Math.max(0, t - this.air / Ku);
      if (((this.air = Math.max(0, this.air - Ku * t)), o > 0))
        for (this.drownTimer += o; this.drownTimer >= ju && !this.dead;)
          ((this.drownTimer -= ju), s(this.damage(lM, "drown")));
    } else
      ((this.air = Math.min(Ei, this.air + aM * t)), (this.drownTimer = 0));
    let r = dM;
    if (
      (e.moving && (r += e.sprinting ? pM : fM),
      this.addExhaustion(r * t),
      this.hunger <= 0)
    )
      for (this.starveTimer += t; this.starveTimer >= Zu && !this.dead;)
        ((this.starveTimer -= Zu), s(this.damage(cM, "starve")));
    else this.starveTimer = 0;
    if (this.hunger > uM && this.health < Si && !this.dead)
      for (this.regenTimer += t; this.regenTimer >= Ju && this.health < Si;)
        ((this.regenTimer -= Ju), this.heal(1), this.addExhaustion(hM));
    else this.regenTimer = 0;
    return n;
  }
  respawn() {
    ((this.health = Rc),
      (this.hunger = Mi),
      (this.saturation = ka),
      (this.air = Ei),
      (this.exhaustion = 0),
      (this.lastDamage = null),
      (this.peakY = null),
      (this.drownTimer = 0),
      (this.starveTimer = 0),
      (this.regenTimer = 0));
  }
  toJSON() {
    return {
      health: this.health,
      hunger: this.hunger,
      saturation: this.saturation,
      air: this.air,
      exhaustion: this.exhaustion,
    };
  }
  static fromJSON(t) {
    const e = new Ro();
    if (!t || typeof t != "object") return e;
    const n = t;
    return (
      (e.health = Zn(Gs(n.health, Si), 0, Si)),
      e.health <= 0 && (e.health = Rc),
      (e.hunger = Zn(Gs(n.hunger, Mi), 0, Mi)),
      (e.saturation = Zn(Gs(n.saturation, ka), 0, e.hunger)),
      (e.air = Zn(Gs(n.air, Ei), 0, Ei)),
      (e.exhaustion = Zn(Gs(n.exhaustion, 0), 0, Oa)),
      e
    );
  }
}
function _M(i) {
  const t = [];
  for (let e = 0; e < i.slots.length; e++) {
    const n = i.slots[e];
    n && (t.push(n), (i.slots[e] = null));
  }
  return t;
}
class Cn extends Error {}
const vM = /^-?\d+,-?\d+$/;
function Bd(i) {
  const t = [];
  let e = 0;
  for (; e < i.length;) {
    const n = i[e];
    let s = 1;
    for (; e + s < i.length && i[e + s] === n && s < 255;) s++;
    (t.push(s, n), (e += s));
  }
  return Uint8Array.from(t);
}
function xM(i, t) {
  if (i.length % 2 !== 0) throw new Cn("Corrupt chunk data");
  const e = new Uint8Array(t);
  let n = 0;
  for (let s = 0; s < i.length; s += 2) {
    const r = i[s];
    if (r === 0 || n + r > t) throw new Cn("Corrupt chunk data");
    (e.fill(i[s + 1], n, n + r), (n += r));
  }
  if (n !== t) throw new Cn("Corrupt chunk data");
  return e;
}
function zd(i) {
  let t = "";
  for (let e = 0; e < i.length; e += 32768)
    t += String.fromCharCode(...i.subarray(e, e + 32768));
  return btoa(t);
}
function SM(i) {
  let t;
  try {
    t = atob(i);
  } catch {
    throw new Cn("Corrupt chunk data");
  }
  const e = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) e[n] = t.charCodeAt(n);
  return e;
}
class MM {
  cache = new Map();
  encoded = 0;
  encode(t, e, n) {
    const s = this.cache.get(t);
    if (s && s.revision === e) return s.text;
    const r = zd(Bd(n));
    return (this.cache.set(t, { revision: e, text: r }), this.encoded++, r);
  }
  get encodedCount() {
    return this.encoded;
  }
  retain(t) {
    const e = new Set(t);
    for (const n of [...this.cache.keys()]) e.has(n) || this.cache.delete(n);
  }
}
function yM(i, t) {
  const e = {};
  for (const n of [...i.chunks.keys()].sort()) {
    const s = i.chunks.get(n);
    s && (e[n] = t ? t(n, s) : zd(Bd(s)));
  }
  return {
    version: df,
    seed: i.seed >>> 0,
    mode: i.mode,
    time: Math.max(0, Math.floor(i.time)),
    player: i.player,
    stats: i.stats,
    inventory: i.inventory,
    armor: i.armor ?? null,
    containers: i.containers,
    entities: i.entities,
    chunks: e,
  };
}
function as(i) {
  return typeof i == "number" && Number.isFinite(i);
}
function bM(i) {
  if (!i || typeof i != "object") throw new Cn("Missing player");
  const t = i;
  if (![t.x, t.y, t.z].every(as)) throw new Cn("Invalid player position");
  const e = t.respawn,
    n = e && [e.x, e.y, e.z].every(as) ? { x: e.x, y: e.y, z: e.z } : null;
  return {
    x: t.x,
    y: t.y,
    z: t.z,
    yaw: as(t.yaw) ? t.yaw : 0,
    pitch: as(t.pitch) ? t.pitch : 0,
    respawn: n,
  };
}
function EM(i) {
  if (!i || typeof i != "object") throw new Cn("Save is not an object");
  const t = i;
  switch (t.version) {
    case 1: {
      if (!as(t.seed)) throw new Cn("Invalid seed");
      const e = {};
      if (t.chunks && typeof t.chunks == "object")
        for (const [n, s] of Object.entries(t.chunks))
          vM.test(n) && typeof s == "string" && (e[n] = s);
      return {
        version: 1,
        seed: t.seed >>> 0,
        mode: t.mode === "creative" ? "creative" : "survival",
        time: as(t.time) && t.time >= 0 ? Math.floor(t.time) : 0,
        player: bM(t.player),
        stats: t.stats ?? null,
        inventory: t.inventory ?? null,
        armor: t.armor ?? null,
        containers: t.containers ?? [],
        entities: t.entities ?? [],
        chunks: e,
      };
    }
    default:
      throw new Cn(`Unsupported save version: ${String(t.version)}`);
  }
}
function wM(i) {
  const t = new Map();
  for (const [e, n] of Object.entries(i.chunks)) t.set(e, xM(SM(n), to));
  return t;
}
function AM(i, t) {
  return `world:${i >>> 0}:${t}`;
}
async function TM(i, t, e) {
  await i.put(t, JSON.stringify(e));
}
async function RM(i, t) {
  const e = await i.get(t);
  if (e === null) return null;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    throw new Cn("Save is not valid JSON");
  }
  return EM(n);
}
class CM {
  constructor(t, e) {
    ((this.intervalSeconds = t), (this.save = e));
  }
  elapsed = 0;
  saving = !1;
  tick(t) {
    return (
      (this.elapsed += t),
      this.elapsed < this.intervalSeconds || this.saving
        ? !1
        : ((this.elapsed = 0), this.now(), !0)
    );
  }
  async now() {
    if (!this.saving) {
      this.saving = !0;
      try {
        await this.save();
      } finally {
        this.saving = !1;
      }
    }
  }
}
const Z = 16,
  LM = [
    [2, 2],
    [13, 2],
    [2, 13],
    [13, 13],
  ];
function PM(i) {
  let t = 2166136261;
  for (let e = 0; e < i.length; e++)
    ((t ^= i.charCodeAt(e)), (t = Math.imul(t, 16777619)));
  return t >>> 0;
}
function he(i) {
  return new Ci(PM(i));
}
function Vt(i, t, e, n) {
  ((i.fillStyle = n), i.fillRect(t, e, Z, Z));
}
function D(i, t, e, n, s, r, o, a) {
  const l = Math.max(0, n),
    c = Math.max(0, s),
    u = Math.min(Z, n + r),
    h = Math.min(Z, s + o);
  u <= l ||
    h <= c ||
    ((i.fillStyle = a), i.fillRect(t + l, e + c, u - l, h - c));
}
function xt(i, t, e, n, s, r) {
  D(i, t, e, n, s, 1, 1, r);
}
function ci(i, t, e, n, s, r) {
  for (let o = 0; o < r; o++)
    xt(i, t, e, n.nextInt(Z), n.nextInt(Z), n.pick(s));
}
function Rs(i, t, e, n, s, r) {
  for (let o = 0; o < Z; o++)
    for (let a = 0; a < Z; a++) n.next() < r && xt(i, t, e, a, o, n.pick(s));
}
function Ge(i, t, e, n) {
  return {
    name: i,
    draw(s, r, o) {
      (Vt(s, r, o, t), Rs(s, r, o, he(i), e, n));
    },
  };
}
function Vs(i, t, e, n, s) {
  return {
    name: i,
    draw(r, o, a) {
      Vt(r, o, a, t);
      const l = he(i);
      for (let c = 0; c < 4; c++) {
        const u = c * 4,
          h = c % 2 === 0 ? 0 : -4;
        for (let d = h; d < Z; d += 8)
          (D(r, o, a, d, u, 7, 3, e),
            D(r, o, a, d, u + 2, 7, 1, n),
            l.chance(0.5) && D(r, o, a, d, u, 7, 1, s));
      }
    },
  };
}
function IM(i, t, e) {
  return {
    name: i,
    draw(n, s, r) {
      Vt(n, s, r, t);
      const o = he(i);
      for (let a = 0; a < 4; a++) {
        const l = a * 4,
          c = a % 2 === 0 ? 0 : -3;
        for (let u = c; u < Z + 1; u += 7) {
          const h = 5 + o.nextInt(2);
          (D(n, s, r, u, l, h, 3, o.pick(e)),
            D(n, s, r, u, l, h, 1, o.pick(e)));
        }
      }
    },
  };
}
function rs(i, t, e, n, s, r) {
  return {
    name: i,
    draw(o, a, l) {
      Vt(o, a, l, t);
      const c = he(i);
      Rs(o, a, l, c, e, 0.28);
      const u = 4 + c.nextInt(3);
      for (let h = 0; h < u; h++) {
        const d = 1 + c.nextInt(11),
          p = 1 + c.nextInt(11),
          g = 2 + c.nextInt(2),
          _ = 2 + c.nextInt(2);
        (D(o, a, l, d, p, g, _, n),
          D(o, a, l, d, p, g, 1, s),
          c.chance(0.5) && xt(o, a, l, d, p, r));
      }
    },
  };
}
function Qu(i, t, e, n, s, r) {
  return {
    name: i,
    draw(o, a, l) {
      Vt(o, a, l, t);
      const c = he(i);
      Rs(o, a, l, c, e, 0.35);
      for (let u = 0; u < Z; u++) {
        const h = 3 + c.nextInt(3);
        (D(o, a, l, u, 0, 1, h, n),
          xt(o, a, l, u, h, s),
          c.chance(0.3) && xt(o, a, l, u, 1, r));
      }
    },
  };
}
function DM(i, t, e, n, s) {
  return {
    name: i,
    draw(r, o, a) {
      Vt(r, o, a, t);
      const l = he(i);
      for (let c = 0; c < 4; c++) {
        const u = c * 4;
        D(r, o, a, 0, u + 3, Z, 1, e);
        for (let h = 0; h < 3; h++) {
          const d = l.nextInt(Z - 3);
          D(
            r,
            o,
            a,
            d,
            u + l.nextInt(3),
            2 + l.nextInt(3),
            1,
            l.chance(0.5) ? n : s,
          );
        }
      }
    },
  };
}
function Fa(i, t, e, n) {
  return {
    name: i,
    draw(s, r, o) {
      Vt(s, r, o, t);
      const a = he(i);
      for (let l = 0; l < Z; l++) {
        const c = a.next();
        c < 0.3
          ? D(s, r, o, l, a.nextInt(8), 1, 6 + a.nextInt(10), e)
          : c < 0.55 && D(s, r, o, l, a.nextInt(10), 1, 4 + a.nextInt(8), n);
      }
      (D(s, r, o, 0, 0, 1, Z, e), D(s, r, o, Z - 1, 0, 1, Z, n));
    },
  };
}
function Ba(i, t, e, n, s) {
  return {
    name: i,
    draw(r, o, a) {
      Vt(r, o, a, s);
      for (let l = 0; l < Z; l++)
        for (let c = 0; c < Z; c++) {
          const u = c - 7.5,
            h = l - 7.5,
            d = Math.sqrt(u * u + h * h);
          d <= 6.5 &&
            (d < 1.5
              ? xt(r, o, a, c, l, n)
              : xt(r, o, a, c, l, Math.floor(d) % 2 === 0 ? t : e));
        }
    },
  };
}
function Kr(i, t, e, n) {
  return {
    name: i,
    draw(s, r, o) {
      Vt(s, r, o, t);
      const a = he(i);
      for (let l = 0; l < Z; l += 2)
        for (let c = (l / 2) % 2; c < Z; c += 2)
          a.chance(0.75) && D(s, r, o, c, l, 2, 2, e);
      ci(s, r, o, a, [n], 8);
    },
  };
}
function th(i, t, e, n, s) {
  return {
    name: i,
    draw(r, o, a) {
      Vt(r, o, a, t);
      const l = he(i);
      for (let c = 0; c < Z; c += 2)
        D(r, o, a, 0, c, Z, 1, l.chance(0.5) ? e : n);
      for (const [c, u] of LM) (xt(r, o, a, c, u, e), xt(r, o, a, c + 1, u, n));
      s && ci(r, o, a, l, [s], 10);
    },
  };
}
function eh(i, t, e, n, s) {
  return {
    name: i,
    draw(r, o, a) {
      (Vt(r, o, a, t),
        D(r, o, a, 0, 0, Z, 1, e),
        D(r, o, a, 0, Z - 1, Z, 1, e),
        D(r, o, a, 0, 0, 1, Z, e),
        D(r, o, a, Z - 1, 0, 1, Z, e),
        D(r, o, a, 2, 2, 1, 5, n),
        D(r, o, a, 3, 2, 1, 3, n),
        D(r, o, a, 11, 9, 1, 4, n),
        s &&
          (xt(r, o, a, 11, 3, s),
          xt(r, o, a, 10, 3, s),
          xt(r, o, a, 12, 3, s),
          xt(r, o, a, 11, 2, s),
          xt(r, o, a, 11, 4, s),
          xt(r, o, a, 4, 11, s),
          xt(r, o, a, 3, 11, s),
          xt(r, o, a, 5, 11, s)));
    },
  };
}
function NM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#3a6ea8");
      const s = he(i);
      for (let r = 0; r < 10; r++) {
        const o = s.nextInt(Z),
          a = s.nextInt(Z - 6);
        D(
          t,
          e,
          n,
          a,
          o,
          4 + s.nextInt(4),
          1,
          s.chance(0.5) ? "#4a80bc" : "#2e5c90",
        );
      }
      for (let r = 0; r < 6; r++)
        xt(t, e, n, s.nextInt(Z), s.nextInt(Z), "#5a90cc");
    },
  };
}
function UM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#8a8378");
      const s = he(i);
      for (let r = 0; r < 24; r++) {
        const o = s.nextInt(Z),
          a = s.nextInt(Z);
        D(
          t,
          e,
          n,
          o,
          a,
          1 + s.nextInt(2),
          1 + s.nextInt(2),
          s.pick(["#9a938a", "#6e675e", "#7d766d", "#a49c92"]),
        );
      }
    },
  };
}
function OM(i) {
  return {
    name: i,
    draw(t, e, n) {
      (Vt(t, e, n, "#d8c890"),
        D(t, e, n, 0, 2, Z, 1, "#d0bc7e"),
        D(t, e, n, 0, 5, Z, 2, "#e0d0a0"),
        D(t, e, n, 0, 9, Z, 1, "#cbb878"),
        D(t, e, n, 0, 12, Z, 2, "#d5c488"),
        ci(t, e, n, he(i), ["#efe4b8"], 12));
    },
  };
}
function kM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#3a3a3e");
      const s = he(i);
      for (let r = 0; r < 16; r++)
        D(
          t,
          e,
          n,
          s.nextInt(14),
          s.nextInt(14),
          2 + s.nextInt(2),
          2 + s.nextInt(2),
          s.pick(["#2a2a2e", "#4a4a50", "#323236", "#444448"]),
        );
    },
  };
}
function FM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#a8d4f0");
      const s = he(i);
      for (let r = 0; r < 9; r++)
        D(
          t,
          e,
          n,
          s.nextInt(8),
          s.nextInt(Z),
          4 + s.nextInt(6),
          1,
          s.chance(0.5) ? "#c2e4f8" : "#8fc0e0",
        );
      ci(t, e, n, s, ["#e0f2fc"], 8);
    },
  };
}
function BM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#1f9a90");
      const s = he(i);
      for (let r = 0; r < 5; r++)
        D(
          t,
          e,
          n,
          1 + s.nextInt(10),
          1 + s.nextInt(10),
          3 + s.nextInt(4),
          3 + s.nextInt(4),
          s.pick(["#2ab5a8", "#188a80", "#35c8ba"]),
        );
      ci(t, e, n, s, ["#8af0e4", "#d0fff8"], 10);
    },
  };
}
function zM(i) {
  return {
    name: i,
    draw(t, e, n) {
      const s = he(i);
      for (let r = 0; r < Z; r++)
        for (let o = 0; o < Z; o++) {
          const a = (o * 2 + r) % 7,
            l =
              a < 1
                ? "#c8bef8"
                : a < 3
                  ? "#8a7ad0"
                  : a < 5
                    ? "#6a5ab0"
                    : "#5a4a9a";
          xt(t, e, n, o, r, l);
        }
      ci(t, e, n, s, ["#e0d8ff"], 8);
    },
  };
}
function HM(i) {
  return {
    name: i,
    draw(t, e, n) {
      const s = he(i);
      for (let r = 0; r < Z; r++)
        for (let o = 0; o < Z; o++) {
          const a = (o + r) % 6,
            l =
              a < 1
                ? "#f0d060"
                : a < 3
                  ? "#d4af37"
                  : a < 5
                    ? "#b89028"
                    : "#c9a430";
          xt(t, e, n, o, r, l);
        }
      ci(t, e, n, s, ["#ffe890"], 6);
    },
  };
}
function GM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#ff9a30");
      const s = he(i);
      (Rs(t, e, n, s, ["#ffb45a", "#ff8a20", "#ffd070"], 0.5),
        D(t, e, n, 4, 4, 8, 8, "#ffd060"),
        D(t, e, n, 6, 6, 4, 4, "#fff0c0"));
    },
  };
}
function VM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#55585a");
      const s = he(i);
      for (let r = 0; r < 4; r++) {
        const o = r * 4,
          a = r % 2 === 0 ? 0 : -4;
        for (let l = a; l < Z; l += 8)
          (D(t, e, n, l, o, 7, 3, s.chance(0.5) ? "#7d7d7b" : "#787876"),
            D(t, e, n, l, o + 2, 7, 1, "#686866"));
      }
      for (let r = 0; r < 9; r++)
        D(
          t,
          e,
          n,
          s.nextInt(12),
          s.nextInt(12),
          2 + s.nextInt(3),
          2 + s.nextInt(2),
          s.pick(["#4a8a34", "#3f7a2c", "#5a9a44"]),
        );
    },
  };
}
function WM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#4a2e22");
      const s = he(i);
      Rs(t, e, n, s, ["#5a3830", "#3a2218", "#63382c"], 0.4);
      for (let r = 0; r < 6; r++) {
        let o = s.nextInt(Z),
          a = s.nextInt(Z);
        const l = 4 + s.nextInt(5);
        for (let c = 0; c < l; c++)
          (xt(t, e, n, o, a, s.chance(0.5) ? "#ff7a2f" : "#ffb45a"),
            (o += s.nextInt(3) - 1),
            (a += s.nextInt(2)));
      }
    },
  };
}
function XM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#5a3226");
      const s = he(i);
      for (let r = 0; r < 4; r++) {
        const o = r * 4,
          a = r % 2 === 0 ? 0 : -4;
        for (let l = a; l < Z; l += 8)
          (D(t, e, n, l, o, 7, 3, s.chance(0.5) ? "#6a3c2c" : "#5f3628"),
            D(t, e, n, l, o + 2, 7, 1, "#3f2418"));
      }
      for (let r = 0; r < 4; r++) {
        let o = s.nextInt(Z),
          a = s.nextInt(Z);
        const l = 3 + s.nextInt(4);
        for (let c = 0; c < l; c++)
          (xt(t, e, n, o, a, s.chance(0.5) ? "#ff7a2f" : "#ffb45a"),
            (o += s.nextInt(3) - 1),
            (a += s.nextInt(2)));
      }
    },
  };
}
function nh(i, t, e, n) {
  return {
    name: i,
    draw(s, r, o) {
      Vt(s, r, o, t);
      for (const a of [2, 6, 10, 14]) D(s, r, o, 0, a, Z, 1, e);
      ci(s, r, o, he(i), [n], 18);
    },
  };
}
function ih(i, t) {
  return {
    name: i,
    draw(e, n, s) {
      Vt(e, n, s, "#6a6a6e");
      const r = he(i);
      if (
        (Rs(e, n, s, r, ["#5f5f63", "#757579"], 0.3),
        D(e, n, s, 4, 5, 8, 8, "#2e2e32"),
        D(e, n, s, 5, 4, 6, 1, "#2e2e32"),
        t)
      )
        (D(e, n, s, 5, 9, 6, 4, "#ff7a20"),
          D(e, n, s, 6, 8, 4, 4, "#ff9a30"),
          D(e, n, s, 7, 10, 2, 3, "#ffd060"),
          xt(e, n, s, 8, 11, "#fff0b0"),
          xt(e, n, s, 5, 8, "#ffb45a"),
          xt(e, n, s, 10, 8, "#ffb45a"));
      else for (let o = 7; o < 13; o += 2) D(e, n, s, 5, o, 6, 1, "#1f1f23");
    },
  };
}
function YM(i) {
  return {
    name: i,
    draw(t, e, n) {
      Vt(t, e, n, "#4a9a3a");
      const s = he(i);
      for (let r = 2; r < Z; r += 4) D(t, e, n, r, 0, 1, Z, "#3a7e2c");
      for (let r = 0; r < Z; r++)
        s.chance(0.25) && xt(t, e, n, r, s.nextInt(Z), "#e8e0a0");
    },
  };
}
function jr(i, t) {
  return {
    name: i,
    draw(e, n, s) {
      const r = he(i),
        o = t === 3 ? "#b08830" : t === 2 ? "#7aa83c" : "#5aa03c",
        a = t === 3 ? "#d8b040" : "#8ab040",
        l = 3 + t;
      for (let c = 0; c < l; c++) {
        const u = 2 + c * 3 + r.nextInt(2),
          h = 3 + t * 3 + r.nextInt(3),
          d = Z - h;
        (D(e, n, s, u, d, 1, h, o),
          t >= 2 &&
            (D(e, n, s, u - 1, d, 3, 2, a),
            t === 3 && xt(e, n, s, u, d - 1, a)));
      }
    },
  };
}
function za(i, t, e) {
  return (n, s, r) => {
    (D(n, s, r, 7, 8, 2, 8, "#3f7a2c"),
      D(n, s, r, 5, 10, 2, 1, "#3f7a2c"),
      D(n, s, r, 9, 12, 2, 1, "#3f7a2c"),
      D(n, s, r, 5, 3, 6, 5, i),
      D(n, s, r, 6, 2, 4, 7, i),
      D(n, s, r, 6, 4, 2, 2, t),
      D(n, s, r, 7, 5, 2, 2, e));
  };
}
function sh(i, t, e, n) {
  return (s, r, o) => {
    (D(s, r, o, 7, 9, 2, 7, n),
      D(s, r, o, 4, 5, 8, 4, i),
      D(s, r, o, 5, 4, 6, 1, i),
      D(s, r, o, 5, 5, 3, 1, t),
      xt(s, r, o, 6, 6, e),
      xt(s, r, o, 9, 6, e),
      xt(s, r, o, 8, 7, e));
  };
}
function Ha(i, t, e, n) {
  return (s, r, o) => {
    (D(s, r, o, 7, 9, 2, 7, i),
      n
        ? (D(s, r, o, 7, 1, 2, 2, t),
          D(s, r, o, 6, 3, 4, 2, t),
          D(s, r, o, 5, 5, 6, 2, t),
          D(s, r, o, 4, 7, 8, 3, t),
          xt(s, r, o, 6, 4, e),
          xt(s, r, o, 9, 6, e),
          xt(s, r, o, 5, 8, e))
        : (D(s, r, o, 5, 3, 6, 1, t),
          D(s, r, o, 4, 4, 8, 2, t),
          D(s, r, o, 3, 6, 10, 4, t),
          D(s, r, o, 5, 10, 6, 1, t),
          xt(s, r, o, 6, 5, e),
          xt(s, r, o, 9, 6, e),
          xt(s, r, o, 5, 8, e),
          xt(s, r, o, 10, 7, e)));
  };
}
function rh(i) {
  return (t, e, n) => {
    (D(t, e, n, 3, 6, 10, 5, "#3f7a2c"),
      D(t, e, n, 5, 4, 6, 2, "#4a8e30"),
      D(t, e, n, 4, 11, 8, 2, "#356a24"),
      i
        ? (xt(t, e, n, 5, 7, "#4060d0"),
          xt(t, e, n, 6, 7, "#4060d0"),
          xt(t, e, n, 9, 8, "#6080f0"),
          xt(t, e, n, 10, 8, "#6080f0"),
          xt(t, e, n, 7, 10, "#4060d0"),
          xt(t, e, n, 8, 10, "#7090ff"))
        : (D(t, e, n, 6, 6, 1, 2, "#7a5a34"),
          D(t, e, n, 9, 7, 1, 2, "#7a5a34"),
          xt(t, e, n, 7, 9, "#8a6a44")));
  };
}
function qM(i, t, e) {
  (D(i, t, e, 5, 0, 6, 2, "#d0ecfa"),
    D(i, t, e, 6, 2, 4, 3, "#d0ecfa"),
    D(i, t, e, 7, 5, 2, 5, "#d0ecfa"),
    D(i, t, e, 7, 10, 1, 3, "#d0ecfa"),
    D(i, t, e, 6, 2, 1, 4, "#ffffff"),
    D(i, t, e, 9, 1, 1, 4, "#a8d0e8"));
}
function $M(i, t, e) {
  (Vt(i, t, e, "#3f8a30"),
    D(i, t, e, 1, 1, 14, 14, "#4a9a3a"),
    D(i, t, e, 3, 3, 10, 10, "#56a844"),
    D(i, t, e, 6, 6, 4, 4, "#66b854"),
    xt(i, t, e, 7, 7, "#8ad078"));
}
function KM(i, t, e) {
  const n = [
    [3, 9, "#4a8e30"],
    [5, 12, "#5aa03c"],
    [7, 10, "#3f7a2c"],
    [8, 13, "#5aa03c"],
    [10, 11, "#4a8e30"],
    [12, 8, "#3f7a2c"],
  ];
  for (const [s, r, o] of n) D(i, t, e, s, Z - r, 1, r, o);
}
function jM(i, t, e) {
  (D(i, t, e, 7, 10, 1, 6, "#7a5a34"),
    D(i, t, e, 3, 8, 1, 4, "#6a4c2a"),
    D(i, t, e, 11, 7, 1, 5, "#6a4c2a"),
    D(i, t, e, 5, 5, 1, 4, "#7a5a34"),
    D(i, t, e, 9, 4, 1, 5, "#7a5a34"),
    D(i, t, e, 6, 4, 1, 3, "#8a6a44"),
    D(i, t, e, 10, 5, 1, 3, "#8a6a44"));
}
function ZM(i, t, e) {
  (D(i, t, e, 7, 7, 2, 9, "#7a5a34"),
    D(i, t, e, 7, 7, 1, 9, "#8a6a44"),
    D(i, t, e, 6, 3, 4, 4, "#ff9a30"),
    D(i, t, e, 7, 2, 2, 3, "#ffd060"),
    D(i, t, e, 7, 1, 2, 1, "#fff0b0"),
    xt(i, t, e, 6, 4, "#ffc860"),
    xt(i, t, e, 9, 4, "#ff7a20"));
}
function JM(i, t, e) {
  (D(i, t, e, 7, 8, 2, 8, "#9adfd8"),
    D(i, t, e, 4, 4, 8, 4, "#5ec4d4"),
    D(i, t, e, 5, 3, 6, 1, "#5ec4d4"),
    D(i, t, e, 5, 5, 6, 2, "#7ad8e4"),
    xt(i, t, e, 6, 5, "#c8f6ff"),
    xt(i, t, e, 9, 6, "#c8f6ff"),
    xt(i, t, e, 7, 6, "#e6fbff"),
    xt(i, t, e, 7, 12, "#7ad8e4"));
}
function QM(i, t, e) {
  (Vt(i, t, e, "#5f5f63"),
    D(i, t, e, 1, 1, 14, 14, "#4a4a4e"),
    D(i, t, e, 2, 2, 12, 12, "#5a5a5e"),
    D(i, t, e, 6, 6, 4, 4, "#3a3a3e"));
}
function ty(i, t, e) {
  (Vt(i, t, e, "#6a6a6e"),
    D(i, t, e, 0, 0, Z, 1, "#5a5a5e"),
    D(i, t, e, 0, 5, Z, 1, "#565656"),
    D(i, t, e, 0, 10, Z, 1, "#565656"),
    D(i, t, e, 3, 3, 10, 2, "#4a4a4e"),
    D(i, t, e, 3, 12, 10, 2, "#4a4a4e"));
}
function ey(i, t, e) {
  (Vt(i, t, e, "#b08c54"),
    D(i, t, e, 0, 5, Z, 1, "#6e4f2e"),
    D(i, t, e, 0, 10, Z, 1, "#6e4f2e"),
    D(i, t, e, 5, 0, 1, Z, "#6e4f2e"),
    D(i, t, e, 10, 0, 1, Z, "#6e4f2e"),
    D(i, t, e, 1, 1, 3, 3, "#c0a070"),
    D(i, t, e, 11, 11, 4, 4, "#9a7a48"));
}
function ny(i, t, e) {
  (Vt(i, t, e, "#a8804c"),
    D(i, t, e, 0, 5, Z, 1, "#8a6839"),
    D(i, t, e, 0, 11, Z, 1, "#8a6839"),
    D(i, t, e, 2, 6, 12, 6, "#7a5a34"),
    D(i, t, e, 3, 7, 10, 1, "#b0b0b8"),
    D(i, t, e, 12, 6, 2, 3, "#6e4f2e"));
}
function iy(i, t, e) {
  (Vt(i, t, e, "#b08c54"),
    D(i, t, e, 0, 5, Z, 1, "#8a6839"),
    D(i, t, e, 0, 11, Z, 1, "#8a6839"),
    D(i, t, e, 2, 3, 5, 4, "#9a7a48"),
    D(i, t, e, 9, 3, 5, 4, "#9a7a48"),
    D(i, t, e, 2, 3, 5, 1, "#6e4f2e"),
    D(i, t, e, 9, 3, 5, 1, "#6e4f2e"),
    xt(i, t, e, 4, 5, "#d8c070"),
    xt(i, t, e, 11, 5, "#d8c070"));
}
function sy(i, t, e) {
  (Vt(i, t, e, "#a8804c"),
    D(i, t, e, 0, 0, Z, 1, "#6e4f2e"),
    D(i, t, e, 0, Z - 1, Z, 1, "#6e4f2e"),
    D(i, t, e, 0, 0, 1, Z, "#6e4f2e"),
    D(i, t, e, Z - 1, 0, 1, Z, "#6e4f2e"),
    D(i, t, e, 0, 7, Z, 1, "#8a6839"),
    D(i, t, e, 1, 1, 3, 1, "#c8a06a"));
}
function ry(i, t, e) {
  (Vt(i, t, e, "#a8804c"),
    D(i, t, e, 0, 5, Z, 1, "#8a6839"),
    D(i, t, e, 0, 11, Z, 1, "#8a6839"),
    D(i, t, e, 0, 7, Z, 3, "#5a4a3a"),
    xt(i, t, e, 2, 8, "#8a7a60"),
    xt(i, t, e, 13, 8, "#8a7a60"));
}
function oy(i, t, e) {
  (Vt(i, t, e, "#a8804c"),
    D(i, t, e, 0, 5, Z, 1, "#8a6839"),
    D(i, t, e, 0, 11, Z, 1, "#8a6839"),
    D(i, t, e, 0, 7, Z, 3, "#5a4a3a"),
    xt(i, t, e, 2, 8, "#8a7a60"),
    xt(i, t, e, 13, 8, "#8a7a60"),
    D(i, t, e, 6, 6, 4, 5, "#c8a840"),
    D(i, t, e, 7, 9, 2, 2, "#3a2a14"));
}
function ay(i, t, e) {
  (Vt(i, t, e, "#c03040"),
    D(i, t, e, 0, 0, Z, 4, "#f0f0e8"),
    D(i, t, e, 0, 3, Z, 1, "#d0d0c8"),
    D(i, t, e, 0, 4, Z, 1, "#a02838"));
  for (const n of [4, 8, 12]) D(i, t, e, n, 5, 1, 11, "#b02838");
}
function ly(i, t, e) {
  (Vt(i, t, e, "#c03040"),
    D(i, t, e, 0, 0, Z, 2, "#f0f0e8"),
    D(i, t, e, 0, 12, Z, 1, "#a02838"),
    D(i, t, e, 0, 13, Z, 3, "#6e4f2e"),
    D(i, t, e, 1, 13, 2, 3, "#5a3f24"),
    D(i, t, e, 13, 13, 2, 3, "#5a3f24"));
}
function cy(i, t, e) {
  (Vt(i, t, e, "#8a6a3e"),
    D(i, t, e, 5, 0, 1, Z, "#6e4f2e"),
    D(i, t, e, 10, 0, 1, Z, "#6e4f2e"),
    D(i, t, e, 0, 3, Z, 2, "#6e4f2e"),
    D(i, t, e, 0, 11, Z, 2, "#6e4f2e"),
    D(i, t, e, 11, 7, 2, 2, "#c8a840"),
    D(i, t, e, 1, 0, 4, 1, "#a88858"));
}
function uy(i, t, e) {
  (Vt(i, t, e, "#5a5a5e"), D(i, t, e, 1, 1, 14, 14, "#6a6a70"));
  for (const n of [4, 7, 10]) D(i, t, e, 3, n, 10, 2, "#2a2a2e");
  (xt(i, t, e, 1, 1, "#8a8a90"),
    xt(i, t, e, 14, 1, "#8a8a90"),
    xt(i, t, e, 1, 14, "#8a8a90"),
    xt(i, t, e, 14, 14, "#8a8a90"));
}
function hy(i, t, e) {
  (Vt(i, t, e, "#3f3f46"),
    D(i, t, e, 0, 0, Z, 2, "#6a6a70"),
    D(i, t, e, 0, Z - 2, Z, 2, "#6a6a70"),
    D(i, t, e, 0, 0, 2, Z, "#6a6a70"),
    D(i, t, e, Z - 2, 0, 2, Z, "#6a6a70"),
    D(i, t, e, 2, 2, 12, 12, "#ffd070"),
    D(i, t, e, 4, 4, 8, 8, "#ffe8a0"),
    D(i, t, e, 7, 0, 2, Z, "#5a5a60"),
    D(i, t, e, 0, 7, Z, 2, "#5a5a60"),
    xt(i, t, e, 2, 2, "#8a8a90"),
    xt(i, t, e, 13, 13, "#8a8a90"));
}
function dy(i, t, e) {
  Vt(i, t, e, "#2e1f14");
  const n = he("campfire_top");
  for (let s = 0; s < 14; s++)
    xt(
      i,
      t,
      e,
      n.nextInt(Z),
      n.nextInt(Z),
      n.pick(["#ff7a2f", "#ffb45a", "#ff5a10"]),
    );
  (D(i, t, e, 2, 6, 12, 3, "#6e4f2e"),
    D(i, t, e, 6, 2, 3, 12, "#6e4f2e"),
    D(i, t, e, 2, 6, 12, 1, "#8a6a3e"),
    D(i, t, e, 6, 2, 1, 12, "#8a6a3e"));
}
function fy(i, t, e) {
  (Vt(i, t, e, "#3a2a1c"),
    D(i, t, e, 1, 10, 14, 3, "#6e4f2e"),
    D(i, t, e, 2, 13, 12, 3, "#5a3f24"),
    D(i, t, e, 1, 10, 14, 1, "#8a6a3e"),
    D(i, t, e, 3, 9, 10, 1, "#ff7a2f"),
    D(i, t, e, 4, 4, 8, 5, "#ff9a30"),
    D(i, t, e, 6, 2, 4, 4, "#ffd060"),
    D(i, t, e, 7, 1, 2, 2, "#fff0b0"),
    xt(i, t, e, 5, 9, "#ffb45a"),
    xt(i, t, e, 10, 9, "#ffb45a"));
}
function py(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) t[i[e].name] = e;
  return t;
}
const kl = [
    { name: "air", draw: () => {} },
    Ge("stone", "#7a7a78", ["#6e6e6c", "#878785", "#747472"], 0.35),
    Ge("grass_top", "#5d9b3a", ["#528f32", "#6bb044", "#4c8630"], 0.4),
    Ge("dirt", "#8a6247", ["#75523a", "#966e50", "#6b4a34"], 0.35),
    Qu(
      "grass_side",
      "#8a6247",
      ["#75523a", "#966e50"],
      "#5d9b3a",
      "#4a8030",
      "#6bb044",
    ),
    IM("cobblestone", "#4f4f4f", ["#8a8a88", "#7b7b79", "#969694"]),
    Ge("sand", "#dbcf98", ["#d0c288", "#e4d9a8", "#c8b87c"], 0.3),
    Ge("sandstone_top", "#d8c890", ["#d0bc82", "#e2d29c"], 0.25),
    OM("sandstone_side"),
    UM("gravel"),
    NM("water"),
    Ba("log_top", "#a3814f", "#8f6f42", "#6e5433", "#6b4a2c"),
    Fa("log_side", "#6e4f2e", "#5a3f24", "#7d5c38"),
    Ge("leaves", "#3f8f2f", ["#2f7a24", "#4fa03c", "#27661e"], 0.5),
    DM("planks", "#b08c54", "#8a6a3e", "#a07c48", "#c0a06a"),
    eh("glass", "#d4ecf6", "#a8c8dc", "#ffffff"),
    rs(
      "coal_ore",
      "#7a7a78",
      ["#6e6e6c", "#878785"],
      "#2e2e30",
      "#44444a",
      "#6a6a70",
    ),
    rs(
      "copper_ore",
      "#7a7a78",
      ["#6e6e6c", "#878785"],
      "#b06a3a",
      "#c88450",
      "#e0a070",
    ),
    rs(
      "ferrite_ore",
      "#7a7a78",
      ["#6e6e6c", "#878785"],
      "#8a939d",
      "#b0b8c0",
      "#d8e0e8",
    ),
    rs(
      "aurum_ore",
      "#7a7a78",
      ["#6e6e6c", "#878785"],
      "#b89028",
      "#d4af37",
      "#ffe890",
    ),
    rs(
      "aetherite_ore",
      "#7a7a78",
      ["#6e6e6c", "#878785"],
      "#2ab5a8",
      "#5ad8c8",
      "#d0fff4",
    ),
    rs(
      "ember_ore",
      "#7a7a78",
      ["#6e6e6c", "#878785"],
      "#ff6a1f",
      "#ff9a30",
      "#ffe0a0",
    ),
    kM("bedrock"),
    Ge("snow", "#f2f6fa", ["#e4ecf4", "#ffffff"], 0.3),
    Qu(
      "snow_grass_side",
      "#8a6247",
      ["#75523a", "#966e50"],
      "#f2f6fa",
      "#d8e4ee",
      "#ffffff",
    ),
    FM("ice"),
    Ge("permafrost", "#7a8a96", ["#6a7a86", "#8a9aa6", "#728290"], 0.3),
    eh("frostglass", "#dcebf6", "#b0cfe0", "#ffffff", "#a8c8dc"),
    BM("glowcrystal"),
    { name: "icicle", draw: qM },
    { name: "cactus_top", draw: $M },
    YM("cactus_side"),
    { name: "tall_grass", draw: KM },
    { name: "flower_red", draw: za("#d83a3a", "#f06050", "#f0d040") },
    { name: "flower_yellow", draw: za("#f0c832", "#ffe070", "#c07820") },
    { name: "flower_blue", draw: za("#3a6ad8", "#6090f0", "#f0e040") },
    {
      name: "mushroom_red",
      draw: sh("#d83a3a", "#f06050", "#f0f0e8", "#e8dcc8"),
    },
    {
      name: "mushroom_brown",
      draw: sh("#8a5a3a", "#a07048", "#6a4428", "#d8c8a8"),
    },
    { name: "dead_bush", draw: jM },
    { name: "torch", draw: ZM },
    { name: "crafting_table_top", draw: ey },
    { name: "crafting_table_side", draw: ny },
    { name: "crafting_table_front", draw: iy },
    { name: "furnace_top", draw: QM },
    { name: "furnace_side", draw: ty },
    ih("furnace_front", !1),
    ih("furnace_front_lit", !0),
    { name: "chest_top", draw: sy },
    { name: "chest_side", draw: ry },
    { name: "chest_front", draw: oy },
    { name: "bed_top", draw: ay },
    { name: "bed_side", draw: ly },
    { name: "door", draw: cy },
    Vs("bricks", "#8a7a70", "#9e4a3a", "#7a3428", "#b05848"),
    Vs("stone_bricks", "#55585a", "#7d7d7b", "#686866", "#8a8a88"),
    VM("mossy_stone"),
    Vs("sandstone_bricks", "#b8a878", "#d0c090", "#bcaa7c", "#e0d2a4"),
    WM("emberstone"),
    XM("emberstone_bricks"),
    Ge("rustrock", "#7a5040", ["#8f6050", "#634030", "#a06848"], 0.4),
    Vs("rustrock_bricks", "#5a3828", "#8a5a48", "#6a4232", "#a07058"),
    GM("emberlight"),
    Ge("understone", "#4a4452", ["#3a3442", "#5a5464", "#524c5c"], 0.35),
    Vs("understone_bricks", "#38323f", "#524c5c", "#443e4c", "#5e5870"),
    { name: "fume_vent", draw: uy },
    nh("farmland", "#5a3e28", "#422e1c", "#6a4c32"),
    nh("farmland_wet", "#42301c", "#2e2012", "#5a4430"),
    jr("wheat_0", 0),
    jr("wheat_1", 1),
    jr("wheat_2", 2),
    jr("wheat_3", 3),
    Ba("log_pine_top", "#8a6a48", "#75583a", "#5a4428", "#4e3824"),
    Fa("log_pine_side", "#4e3824", "#3e2c1a", "#5e4830"),
    Ge("leaves_pine", "#2a6a4a", ["#1e5538", "#358058", "#225e42"], 0.5),
    Ba("log_dune_top", "#c8a868", "#b89858", "#9a7c40", "#a88848"),
    Fa("log_dune_side", "#a88848", "#987838", "#b89858"),
    Ge("leaves_dune", "#7a9a3a", ["#6a8a2e", "#8aaa48", "#5e7e28"], 0.5),
    Ge("clay", "#a8a098", ["#b8b0a8", "#989088", "#b0a8a0"], 0.25),
    Ge("voidrock", "#1e1a28", ["#141020", "#2a2438", "#4a3a6a"], 0.35),
    Kr("wool_white", "#f0f0ec", "#e4e4e0", "#ffffff"),
    Kr("wool_red", "#c03040", "#b02838", "#d04050"),
    Kr("wool_blue", "#3050c0", "#2844a8", "#4060d0"),
    Kr("wool_yellow", "#e0c030", "#d0b028", "#f0d040"),
    { name: "ferro_lantern", draw: hy },
    { name: "campfire_top", draw: dy },
    { name: "campfire_side", draw: fy },
    { name: "glowshroom", draw: JM },
    zM("crystal_block"),
    HM("aurum_block"),
    th("ferrite_block", "#9aa3ad", "#c0c8d0", "#7a838d"),
    th("copper_block", "#b06a3a", "#c88450", "#905830", "#6a9a80"),
    Ge("coal_block", "#2a2a2c", ["#3a3a40", "#1e1e22", "#333338"], 0.5),
    { name: "sapling_sable", draw: Ha("#6e4f2e", "#4a9a3a", "#3a7e2c", !1) },
    { name: "sapling_pine", draw: Ha("#4e3824", "#2a6a4a", "#1e5538", !0) },
    { name: "sapling_dune", draw: Ha("#a88848", "#7a9a3a", "#6a8a2e", !1) },
    { name: "dewberry_full", draw: rh(!0) },
    { name: "dewberry_empty", draw: rh(!1) },
    Ge("rosestone", "#a8777a", ["#b88a8c", "#98666a", "#a07074"], 0.35),
    Ge("palestone", "#bdbdb6", ["#cfcfc8", "#a9a9a2", "#c4c4bc"], 0.35),
    {
      name: "straw_bale_top",
      draw(i, t, e) {
        (Vt(i, t, e, "#d6b449"), Rs(i, t, e, he("straw_bale_top"), ["#e6c85e", "#c4a23a"], 0.4));
      },
    },
    {
      name: "straw_bale_side",
      draw(i, t, e) {
        Vt(i, t, e, "#cdaa3e");
        for (let n = 0; n < Z; n += 4) D(i, t, e, 0, n, Z, 1, "#9a7c26");
        for (let n = 2; n < Z; n += 4) D(i, t, e, 0, n, Z, 1, "#e0c05a");
        (D(i, t, e, 3, 0, 1, Z, "#8a6a20"), D(i, t, e, Z - 4, 0, 1, Z, "#8a6a20"));
      },
    },
    Kr("wool_green", "#4f9a3a", "#448a30", "#62ae4a"),
    Kr("wool_black", "#26262a", "#1c1c20", "#38383e"),
  ],
  Hd = py(kl);
function my(i) {
  for (let t = 0; t < kl.length; t++) {
    const e = (t % We) * Z,
      n = (We - 1 - Math.floor(t / We)) * Z;
    (i.clearRect(e, n, Z, Z), kl[t].draw(i, e, n));
  }
}
function gy() {
  const i = document.createElement("canvas");
  ((i.width = We * wn), (i.height = We * wn));
  const t = i.getContext("2d");
  if (!t) throw new Error("Unable to acquire 2D context for atlas canvas");
  const e = document.createElement("canvas");
  ((e.width = We * Z), (e.height = We * Z), my(e.getContext("2d")));
  ((t.imageSmoothingEnabled = !1), t.drawImage(e, 0, 0, i.width, i.height));
  for (let n = 0; n < kl.length; n++)
    drawBlockTile(t, kl[n].name, (n % We) * wn, (We - 1 - Math.floor(n / We)) * wn, wn);
  return i;
}
function dc(i, t) {
  const e = ce(i);
  if (!e) return 0;
  const n = e.tiles;
  let s;
  if (
    (e.render === "cross"
      ? (s = n.all)
      : t === nr
        ? (s = n.top ?? n.all ?? n.side ?? n.front)
        : t === oc
          ? (s = n.bottom ?? n.all ?? n.side ?? n.front)
          : t === (e.facing ?? ac)
            ? (s = n.front ?? n.side ?? n.all)
            : (s = n.side ?? n.all ?? n.front),
    s === void 0)
  )
    return 0;
  const r = Hd[s];
  return r === void 0 ? 0 : r;
}
function Gd() {
  const i = new ic(gy());
  return (
    (i.magFilter = we),
    (i.minFilter = we),
    (i.generateMipmaps = !1),
    (i.wrapS = Bn),
    (i.wrapT = Bn),
    (i.needsUpdate = !0),
    i
  );
}
const Ga = `
attribute float sky;
attribute float block;
attribute float ao;
varying float vSky;
varying float vBlock;
varying float vAo;
varying float vShade;
varying vec2 vUv;
varying vec3 vWorldPosition;
void main() {
  vec3 n = normalize(mat3(modelMatrix) * normal);
  vSky = sky;
  vBlock = block;
  vAo = ao;
  vShade = n.y > 0.5 ? 1.0 : n.y < -0.5 ? 0.5 : abs(n.z) > 0.5 ? 0.8 : 0.6;
  vUv = uv;
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`,
  Va = `
uniform sampler2D uAtlas;
uniform float uDay;
uniform float uMinLight;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uFogStartFactor;
uniform float uFogDistance;
uniform vec3 uCameraPosition;
uniform float uWaterAlpha;
uniform float uAlphaTest;
varying float vSky;
varying float vBlock;
varying float vAo;
varying float vShade;
varying vec2 vUv;
varying vec3 vWorldPosition;
void main() {
  vec4 tex = texture2D(uAtlas, vUv);
  if (tex.a < uAlphaTest) discard;
  float light = max(max(uDay * vSky, vBlock), uMinLight);
  vec3 litColor = tex.rgb * light * vShade * vAo;
  float fogStart = uFogDistance * uFogStartFactor;
  float fogRange = max(uFogDistance - fogStart, 0.0001);
  float fogProgress = clamp((distance(vWorldPosition, uCameraPosition) - fogStart) / fogRange, 0.0, 1.0);
  float fogAmount = 1.0 - exp(-3.0 * uFogDensity * fogProgress);
  float alpha = tex.a * uWaterAlpha;
  gl_FragColor = vec4(mix(litColor, uFogColor, fogAmount), alpha);
}
`;
function Vd(i, t = "medium") {
  const e = {
      uAtlas: { value: i },
      uDay: { value: 1 },
      uMinLight: { value: 0.12 },
      uFogColor: { value: new Kt(0.62, 0.76, 0.9) },
      uFogDensity: { value: Li[t].fogDensity },
      uFogStartFactor: { value: Ef },
      uFogDistance: { value: Ih * 16 },
      uCameraPosition: { value: new k() },
    },
    n = (s, r) => ({
      ...e,
      uWaterAlpha: { value: s },
      uAlphaTest: { value: r },
    });
  return {
    terrain: new Sn({
      vertexShader: Ga,
      fragmentShader: Va,
      uniforms: n(1, 0),
    }),
    water: new Sn({
      vertexShader: Ga,
      fragmentShader: Va,
      uniforms: n(0.75, 0),
      transparent: !0,
      depthWrite: !1,
    }),
    plants: new Sn({
      vertexShader: Ga,
      fragmentShader: Va,
      uniforms: n(1, 0.5),
      side: _n,
      alphaTest: 0.5,
    }),
  };
}
function _y(i) {
  const t = new Mn();
  return (
    t.setAttribute("position", new Ae(i.positions, 3)),
    t.setAttribute("normal", new Ae(i.normals, 3)),
    t.setAttribute("uv", new Ae(i.uvs, 2)),
    t.setAttribute("sky", new Ae(i.sky, 1)),
    t.setAttribute("block", new Ae(i.block, 1)),
    t.setAttribute("ao", new Ae(i.ao, 1)),
    t.setIndex(new Ae(i.indices, 1)),
    t
  );
}
class vy {
  constructor(t, e, n = {}) {
    ((this.scene = t), (this.world = e));
    const s = n.atlas ?? Gd();
    ((this.materials = n.materials ?? Vd(s)),
      (this.clock = n.clock ?? (() => performance.now())));
  }
  chunks = new Map();
  dirty = new Map();
  materials;
  clock;
  centerX = 0;
  centerZ = 0;
  sequence = 0;
  update(t, e) {
    ((this.centerX = t), (this.centerZ = e));
    for (const n of this.world.chunks.values())
      (n.meshDirty || !this.chunks.has(this.key(n.cx, n.cz))) &&
        this.markDirty(n.cx, n.cz);
    this.sortDirty();
  }
  markDirty(t, e) {
    const n = this.key(t, e);
    this.dirty.has(n) ||
      this.dirty.set(n, { cx: t, cz: e, sequence: this.sequence++ });
  }
  rebuildBudgeted(t) {
    const e = this.clock();
    let n = 0;
    for (; this.dirty.size > 0;) {
      const [s, r] = this.nextDirty();
      this.dirty.delete(s);
      const o = this.world.getChunkIfLoaded(r.cx, r.cz);
      if (
        (o ? (this.rebuild(o), n++) : this.dispose(r.cx, r.cz),
        this.clock() - e > t)
      )
        break;
    }
    return n;
  }
  dispose(t, e) {
    const n = this.key(t, e);
    this.dirty.delete(n);
    const s = this.chunks.get(n);
    if (s) {
      for (const r of s.meshes) (this.scene.remove(r), r.geometry.dispose());
      this.chunks.delete(n);
    }
  }
  rebuild(t) {
    const e = this.key(t.cx, t.cz),
      n = Sx(this.world, t, dc),
      s = [
        { arrays: n.opaque, material: this.materials.terrain },
        { arrays: n.water, material: this.materials.water },
        { arrays: n.plants, material: this.materials.plants },
      ],
      r = [];
    for (const o of s) {
      if (o.arrays.indices.length === 0) continue;
      const a = new Ke(_y(o.arrays), o.material);
      (a.position.set(t.cx * st, 0, t.cz * _t),
        (a.userData.chunkX = t.cx),
        (a.userData.chunkZ = t.cz),
        r.push(a));
    }
    this.disposeRendered(e);
    for (const o of r) this.scene.add(o);
    (this.chunks.set(e, { meshes: r }), (t.meshDirty = !1));
  }
  disposeRendered(t) {
    const e = this.chunks.get(t);
    if (e)
      for (const n of e.meshes) (this.scene.remove(n), n.geometry.dispose());
  }
  nextDirty() {
    this.sortDirty();
    const t = this.dirty.entries().next();
    if (t.done) throw new Error("Dirty chunk queue unexpectedly empty");
    return t.value;
  }
  sortDirty() {
    const t = [...this.dirty.entries()].sort(
      ([, e], [, n]) =>
        this.distance(e) - this.distance(n) || e.sequence - n.sequence,
    );
    this.dirty.clear();
    for (const [e, n] of t) this.dirty.set(e, n);
  }
  distance(t) {
    const e = Math.abs(t.cx - this.centerX),
      n = Math.abs(t.cz - this.centerZ);
    return Math.max(e, n) + Math.min(e, n) / 2;
  }
  key(t, e) {
    return `${t},${e}`;
  }
}
const xy = 0.32,
  Sy = 0.08;
class My {
  constructor(t, e) {
    ((this.scene = t), (this.icons = e));
  }
  sprites = new Map();
  materials = new Map();
  sync(t, e) {
    const n = new Set(t);
    for (const [s, r] of this.sprites)
      n.has(s) || (this.scene.remove(r), this.sprites.delete(s));
    for (const s of t) {
      let r = this.sprites.get(s);
      if (!r) {
        const mesh = itemMesh(s.item);
        ((r = mesh ?? new Jv(this.material(s.item))),
          r.scale.setScalar(mesh ? 0.42 : xy),
          this.scene.add(r),
          this.sprites.set(s, r));
      }
      const o = Math.sin(e * 3 + s.x * 1.7 + s.z) * Sy;
      r.position.set(s.x, s.y + 0.05 + o, s.z);
      r.isMesh && (r.rotation.y = e * 1.2 + s.x);
    }
  }
  dispose() {
    for (const t of this.sprites.values()) this.scene.remove(t);
    this.sprites.clear();
    for (const t of this.materials.values()) (t.map?.dispose(), t.dispose());
    this.materials.clear();
  }
  material(t) {
    const e = this.materials.get(t);
    if (e) return e;
    const n = new ic(this.icons.canvasFor(t));
    ((n.magFilter = we), (n.minFilter = we), (n.colorSpace = on));
    const s = new fd({ map: n, transparent: !0, alphaTest: 0.1 });
    return (this.materials.set(t, s), s);
  }
}
const yy = new Kt(1, 0.25, 0.2),
  by = new ai(1, 1, 1);
function Xe(i, t, e, n, s, r, o, a, l, c) {
  const u = new lr({ color: t });
  (l.push(u), c.push(new Kt(t)));
  const h = new Ke(by, u);
  return (h.scale.set(e, n, s), h.position.set(r, o, a), i.add(h), h);
}
function Ws(i, t, e, n, s, r, o, a, l) {
  const c = new ze();
  return (
    c.position.set(s, o, r),
    i.add(c),
    Xe(c, t, e, n, e, 0, -n / 2, 0, a, l),
    c
  );
}
function Ey(i) {
  const t = new Ks(),
    e = [],
    n = [],
    s = [],
    { w: r, h: o } = i.size,
    a = i.colors;
  switch (i.model) {
    case "quadruped": {
      const l = o * 0.38;
      (Xe(t, a.body, r * 0.8, o * 0.42, r * 1.25, 0, l + o * 0.21, 0, e, n),
        Xe(
          t,
          a.head,
          r * 0.55,
          o * 0.4,
          r * 0.5,
          0,
          l + o * 0.42,
          r * 0.78,
          e,
          n,
        ),
        Xe(
          t,
          a.accent,
          r * 0.3,
          o * 0.12,
          r * 0.12,
          0,
          l + o * 0.33,
          r * 1.06,
          e,
          n,
        ));
      for (const [c, u] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        s.push(Ws(t, a.legs, r * 0.22, l, c * r * 0.26, u * r * 0.42, l, e, n));
      break;
    }
    case "bird": {
      const l = o * 0.25;
      (Xe(t, a.body, r * 0.7, o * 0.45, r * 0.9, 0, l + o * 0.22, 0, e, n),
        Xe(
          t,
          a.head,
          r * 0.45,
          o * 0.35,
          r * 0.45,
          0,
          l + o * 0.55,
          r * 0.35,
          e,
          n,
        ),
        Xe(
          t,
          a.accent,
          r * 0.18,
          o * 0.1,
          r * 0.25,
          0,
          l + o * 0.5,
          r * 0.65,
          e,
          n,
        ));
      for (const c of [-1, 1])
        s.push(Ws(t, a.legs, r * 0.1, l, c * r * 0.16, 0, l, e, n));
      break;
    }
    case "wisp": {
      (Xe(t, a.body, r * 0.8, o * 0.6, r * 0.8, 0, o * 0.5, 0, e, n),
        Xe(t, a.head, r * 0.45, o * 0.3, r * 0.45, 0, o * 0.95, 0, e, n),
        Xe(t, a.accent, r * 0.3, o * 0.25, r * 0.3, 0, o * 0.12, 0, e, n));
      break;
    }
    case "crawler": {
      (Xe(t, a.body, r, o * 0.5, r * 1.2, 0, o * 0.45, 0, e, n),
        Xe(t, a.head, r * 0.6, o * 0.45, r * 0.45, 0, o * 0.5, r * 0.75, e, n));
      for (const l of [-1, 1])
        for (const c of [-1, 0, 1])
          s.push(
            Ws(
              t,
              a.legs,
              r * 0.12,
              o * 0.35,
              l * r * 0.55,
              c * r * 0.4,
              o * 0.35,
              e,
              n,
            ),
          );
      break;
    }
    default: {
      const l = o * 0.45;
      (Xe(t, a.body, r * 0.75, o * 0.35, r * 0.4, 0, l + o * 0.18, 0, e, n),
        Xe(t, a.head, r * 0.6, o * 0.22, r * 0.55, 0, l + o * 0.46, 0, e, n));
      for (const c of [-1, 1])
        (s.push(Ws(t, a.legs, r * 0.22, l, c * r * 0.2, 0, l, e, n)),
          s.push(
            Ws(
              t,
              a.accent,
              r * 0.16,
              o * 0.32,
              c * r * 0.48,
              0,
              l + o * 0.34,
              e,
              n,
            ),
          ));
    }
  }
  return { group: t, legs: s, materials: e, colors: n };
}
// First-person arm and held item, drawn in their own scene over the world
// so they never clip into blocks. Sways while walking and swings on use.
class HeldView {
  constructor(fov, icons) {
    ((this.icons = icons),
      (this.scene = new jv()),
      (this.camera = new an(fov, window.innerWidth / window.innerHeight, 0.01, 10)),
      (this.root = new ze()),
      this.scene.add(this.root));
    const mat = (c) => {
        const m = new lr({ color: c });
        return (this.materials.push([m, new Kt(c)]), m);
      },
      box = (w, h, d, c, x, y, z) => {
        const b = new Ke(by, mat(c));
        return (b.scale.set(w, h, d), b.position.set(x, y, z), b);
      };
    // Arm: red robe sleeve with a gold cuff and a skin-coloured hand.
    this.arm = new ze();
    (this.arm.add(box(0.09, 0.5, 0.09, "#a8262c", 0, -0.3, 0)),
      this.arm.add(box(0.094, 0.035, 0.094, "#e6b93c", 0, -0.06, 0)),
      this.arm.add(box(0.085, 0.09, 0.085, "#d8a57a", 0, -0.0, 0)),
      this.arm.position.set(0.3, -0.24, -0.5),
      this.arm.rotation.set(-0.95, 0.35, 0.1),
      this.root.add(this.arm));
    // Held item: the item's pixel icon on a double-sided quad.
    ((this.itemMat = new lr({ transparent: !0, alphaTest: 0.1, side: _n })),
      (this.item = new Ke(new cr(0.2, 0.2), this.itemMat)),
      this.item.position.set(0.26, -0.2, -0.5),
      this.item.rotation.set(-0.15, -0.7, 0.1),
      (this.item.visible = !1),
      this.root.add(this.item));
    // Held block: a small cube drawn with the block's own face textures.
    ((this.cube = new Ke(by, [])),
      this.cube.scale.setScalar(0.13),
      this.cube.position.set(0.25, -0.17, -0.5),
      this.cube.rotation.set(0.3, -0.65, 0),
      (this.cube.visible = !1),
      this.root.add(this.cube));
  }
  cubeMats = new Map();
  cubeFor(key) {
    let m = this.cubeMats.get(key);
    if (m) return m;
    // Order of a box's faces: +x, -x, +y, -y, +z, -z. Shades fake the lighting.
    const faces = [
      [zo, 0.7],
      [zo, 0.7],
      [nr, 1],
      [oc, 0.5],
      [ac, 0.85],
      [zo, 0.7],
    ];
    m = faces.map(([face, shade]) => {
      const tex = new ic(this.icons.tileCanvas(key, face));
      ((tex.magFilter = we), (tex.minFilter = we), (tex.colorSpace = on));
      return { mat: new lr({ map: tex }), shade };
    });
    return (this.cubeMats.set(key, m), m);
  }
  materials = [];
  textures = new Map();
  heldKey = "";
  swing = 0;
  bob = 0;
  walk = 0;
  setItem(stack) {
    const key = stack?.item ?? "";
    if (key === this.heldKey) return;
    if (((this.heldKey = key), (this.cube.visible = !1), !key)) {
      ((this.item.visible = !1), (this.arm.visible = !0));
      return;
    }
    if (Ed(key) && bd(key) > 0 && ce(bd(key))?.render !== "cross") {
      ((this.curCube = this.cubeFor(key)),
        (this.cube.material = this.curCube.map((x) => x.mat)),
        (this.cube.visible = !0),
        (this.item.visible = !1),
        (this.arm.visible = !1));
      return;
    }
    this.curCube = null;
    let tex = this.textures.get(key);
    (tex ||
      ((tex = new ic(this.icons.canvasFor(key))),
      (tex.magFilter = we),
      (tex.minFilter = we),
      (tex.colorSpace = on),
      this.textures.set(key, tex)),
      (this.itemMat.map = tex),
      (this.itemMat.needsUpdate = !0),
      (this.item.visible = !0),
      (this.arm.visible = !1));
  }
  update(dt, { swinging, speed, light }) {
    // Swing: a quick down-and-back arc; repeats while the action is held.
    // It finishes the arc and then rests at 0.
    const next = swinging || this.swing > 0 ? this.swing + dt * 4 : 0;
    ((this.swing = next < 1 ? next : swinging ? next % 1 : 0),
      (this.bob += dt * Math.min(speed, 6) * 1.6),
      // Eased, so the hand does not snap when a jump starts or ends.
      (this.walk += (Math.min(speed / 4.3, 1) - this.walk) * (1 - Math.exp(-dt * 10))));
    const sw = Math.sin(this.swing * Math.PI),
      walk = this.walk,
      bx = Math.sin(this.bob) * 0.012 * walk,
      by2 = -Math.abs(Math.cos(this.bob)) * 0.016 * walk;
    // On phones the hotbar sits low over the hand, so lift it a little.
    const lift = document.body.classList.contains("bw-touch") ? 0.07 : 0;
    (this.root.position.set(bx - sw * 0.1, by2 + sw * 0.05 + lift, -sw * 0.06),
      (this.root.rotation.x = -sw * 0.18),
      (this.root.rotation.y = sw * 0.25));
    for (const [m, c] of this.materials) m.color.copy(c).multiplyScalar(light);
    this.itemMat.color.setScalar(light);
    if (this.curCube && this.cube.visible)
      for (const f of this.curCube) f.mat.color.setScalar(light * f.shade);
  }
  render(renderer, aspect) {
    (this.camera.aspect !== aspect &&
      ((this.camera.aspect = aspect), this.camera.updateProjectionMatrix()),
      (renderer.autoClear = !1),
      renderer.clearDepth(),
      renderer.render(this.scene, this.camera),
      (renderer.autoClear = !0));
  }
}
class wy {
  constructor(t, e) {
    ((this.scene = t), (this.lights = e));
  }
  models = new Map();
  sync(t, e, n, s, r) {
    const o = new Set(t);
    for (const [a, l] of this.models)
      if (!o.has(a)) {
        this.scene.remove(l.group);
        for (const c of l.materials) c.dispose();
        this.models.delete(a);
      }
    for (const a of t) {
      let l = this.models.get(a);
      l || ((l = creatureModel(a.def.id, a.id, a.def.size.h) ?? Ey(a.def)), this.models.set(a, l), this.scene.add(l.group));
      const c = a.x - e.x,
        u = a.z - e.z;
      if (((l.group.visible = c * c + u * u <= n * n), !l.group.visible))
        continue;
      const h = a.def.model === "wisp" ? Math.sin(r * 2.5 + a.id) * 0.08 : 0;
      (l.group.position.set(a.x, a.y + h, a.z), (l.group.rotation.y = a.yaw));
      // A dead mob tips onto its side, then shrinks away.
      const dead = a.deadAge !== void 0;
      ((l.group.rotation.z = dead ? Math.min(1, a.deadAge / 0.35) * (Math.PI / 2) : 0),
        l.group.scale.setScalar(
          dead ? Math.max(0.01, Math.min(1, (0.9 - a.deadAge) / 0.3)) : 1 + (a.fuse ?? 0) * 0.12,
        ));
      const d = dead ? 0 : Math.sin(a.walkPhase) * 0.6;
      l.legs.forEach((S, E) => {
        S.rotation.x = E % 2 === 0 ? d : -d;
      });
      const p = Math.floor(a.x),
        g = Math.floor(a.y + a.def.size.h * 0.5),
        _ = Math.floor(a.z),
        m =
          0.25 +
          0.75 *
            Math.max(
              (this.lights.getSkyLight(p, g, _) / 15) * s,
              this.lights.getBlockLight(p, g, _) / 15,
            ),
        b = a.hurtTime > 0;
      l.materials.forEach((S, E) => {
        (S.color.copy(l.colors[E]).multiplyScalar(m),
          b && S.color.lerp(yy, 0.55),
          a.fuse > 0 && Math.sin(a.fuse * 24) > 0 && S.color.setScalar(2.2));
      });
    }
  }
  dispose() {
    for (const t of this.models.values()) {
      this.scene.remove(t.group);
      for (const e of t.materials) e.dispose();
    }
    this.models.clear();
  }
}
const Ay = 84,
  vi = 128,
  oh = 6,
  Ty = 0.6;
function Ry(i, t) {
  const e = new Uint8Array(i * i),
    n = (s, r, o) => {
      const a = Math.floor(s / o),
        l = Math.floor(r / o),
        c = s / o - a,
        u = r / o - l,
        h = i / o,
        d = (m, b) => Js(((m % h) + h) % h, ((b % h) + h) % h, t) / 4294967296,
        p = c * c * (3 - 2 * c),
        g = u * u * (3 - 2 * u),
        _ = d(a, l) + (d(a + 1, l) - d(a, l)) * p,
        f = d(a, l + 1) + (d(a + 1, l + 1) - d(a, l + 1)) * p;
      return _ + (f - _) * g;
    };
  for (let s = 0; s < i; s++)
    for (let r = 0; r < i; r++) {
      const o = n(r, s, 16) * 0.6 + n(r, s, 8) * 0.3 + n(r, s, 4) * 0.1;
      e[s * i + r] = o > 0.56 ? 1 : 0;
    }
  return e;
}
// Round sun with a soft halo, and a crescent moon.
function skyDiscTexture(core, halo, crescent) {
  const N = 128,
    c = document.createElement("canvas");
  ((c.width = N), (c.height = N));
  const g = c.getContext("2d"),
    glow = g.createRadialGradient(N / 2, N / 2, N * 0.2, N / 2, N / 2, N / 2);
  (glow.addColorStop(0, halo + "aa"), glow.addColorStop(1, halo + "00"));
  const disc = document.createElement("canvas");
  ((disc.width = N), (disc.height = N));
  const d = disc.getContext("2d");
  (d.beginPath(), d.arc(N / 2, N / 2, N * 0.27, 0, Math.PI * 2), (d.fillStyle = core), d.fill());
  if (crescent)
    ((d.globalCompositeOperation = "destination-out"),
      d.beginPath(),
      d.arc(N * 0.6, N * 0.42, N * 0.23, 0, Math.PI * 2),
      d.fill());
  ((g.fillStyle = glow), g.fillRect(0, 0, N, N), g.drawImage(disc, 0, 0));
  const t = new ic(c);
  return ((t.colorSpace = on), t);
}
// Sky dome with a top-to-horizon gradient, a warm glow around the sun at
// dawn and dusk, and a sun and moon that follow the day cycle.
class SkyDome {
  constructor(scene) {
    ((this.material = new Sn({
      uniforms: {
        uTop: { value: new Kt() },
        uHorizon: { value: new Kt() },
        uFog: { value: new Kt() },
        uSunDir: { value: new k(0, 1, 0) },
        uGlow: { value: 0 },
      },
      vertexShader: `varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uFog; uniform vec3 uSunDir; uniform float uGlow;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uFog, uHorizon, smoothstep(-0.02, 0.10, h));
  col = mix(col, uTop, smoothstep(0.10, 0.65, h));
  float sun = max(dot(d, normalize(uSunDir)), 0.0);
  col += vec3(1.0, 0.55, 0.25) * pow(sun, 6.0) * uGlow * (1.0 - smoothstep(0.0, 0.5, h));
  gl_FragColor = vec4(col, 1.0);
}`,
      side: 1,
      depthWrite: !1,
      fog: !1,
    })),
      (this.dome = new Ke(new ai(1, 1, 1), this.material)),
      (this.dome.renderOrder = -10),
      (this.dome.frustumCulled = !1));
    const quad = (tex) => {
      const m = new Ke(
        new cr(1, 1),
        new lr({ map: tex, transparent: !0, depthWrite: !1, fog: !1 }),
      );
      return ((m.renderOrder = -9), (m.frustumCulled = !1), m);
    };
    ((this.sun = quad(
      skyDiscTexture("#fff3c9", "#ffc95a", !1),
    )),
      (this.moon = quad(
        skyDiscTexture("#eef4f6", "#9fc6d6", !0),
      )),
      scene.add(this.dome, this.sun, this.moon));
  }
  update(camera, colors, dayFraction) {
    const r = camera.far * 0.85,
      a = dayFraction * Math.PI * 2,
      dir = new k(Math.cos(a), Math.sin(a), 0.25).normalize(),
      u = this.material.uniforms;
    (this.dome.position.copy(camera.position),
      this.dome.scale.setScalar(r * 1.15),
      u.uTop.value.setRGB(colors.top[0], colors.top[1], colors.top[2]),
      u.uHorizon.value.setRGB(colors.horizon[0], colors.horizon[1], colors.horizon[2]),
      u.uFog.value.setRGB(colors.fog[0], colors.fog[1], colors.fog[2]),
      u.uSunDir.value.copy(dir),
      // Glow only while the sun is near the horizon.
      (u.uGlow.value = Math.max(0, 1 - Math.abs(dir.y) * 3.2) * 0.85));
    for (const [m, d, size] of [
      [this.sun, dir, 0.3],
      [this.moon, dir.clone().multiplyScalar(-1), 0.24],
    ])
      (m.position.copy(camera.position).addScaledVector(d, r),
        m.scale.setScalar(r * size),
        m.lookAt(camera.position));
  }
}
class Cy {
  mesh;
  texture;
  material;
  span;
  constructor(t, e, n) {
    const s = document.createElement("canvas");
    ((s.width = vi), (s.height = vi));
    const r = s.getContext("2d"),
      o = Ry(vi, e);
    if (r) {
      const l = r.createImageData(vi, vi);
      for (let c = 0; c < o.length; c++)
        ((l.data[c * 4] = 255),
          (l.data[c * 4 + 1] = 255),
          (l.data[c * 4 + 2] = 255),
          (l.data[c * 4 + 3] = o[c] ? 215 : 0));
      r.putImageData(l, 0, 0);
    }
    ((this.texture = new ic(s)),
      (this.texture.magFilter = we),
      (this.texture.minFilter = we),
      (this.texture.wrapS = tr),
      (this.texture.wrapT = tr),
      (this.span = Math.max(256, n * 3)));
    const a = this.span / (vi * oh);
    (this.texture.repeat.set(a, a),
      (this.material = new lr({
        map: this.texture,
        transparent: !0,
        depthWrite: !1,
        side: _n,
        fog: !1,
      })),
      (this.mesh = new Ke(new cr(this.span, this.span), this.material)),
      (this.mesh.rotation.x = -Math.PI / 2),
      (this.mesh.renderOrder = 2),
      t.add(this.mesh));
  }
  update(t, e, n, s) {
    this.mesh.position.set(t, Ay, e);
    const r = vi * oh,
      o = n * Ty;
    (this.texture.offset.set((t + o) / r, -e / r),
      this.material.color.setScalar(Math.max(0.25, s)));
  }
  setVisible(t) {
    this.mesh.visible = t;
  }
  dispose(t) {
    (t.remove(this.mesh),
      this.mesh.geometry.dispose(),
      this.material.dispose(),
      this.texture.dispose());
  }
}
const Ly = [
  [3, 3],
  [12, 4],
  [7, 8],
  [4, 12],
  [11, 11],
  [8, 2],
];
class Py {
  cache = new Map();
  ctx;
  constructor(t) {
    this.ctx = t.getContext("2d", { willReadFrequently: !0 });
  }
  colorsFor(t) {
    const e = this.cache.get(t);
    if (e) return e;
    const n = ce(t),
      r = (n.particleTile ? Hd[n.particleTile] : void 0) ?? dc(t, zo),
      o = (r % We) * wn,
      a = (We - 1 - Math.floor(r / We)) * wn,
      l = [];
    if (this.ctx) {
      const c = this.ctx.getImageData(o, a, wn, wn).data;
      for (const [u, h] of Ly) {
        const d = ((h * wn + u) * wn) / Z * 4;
        c[d + 3] < 128 || l.push((c[d] << 16) | (c[d + 1] << 8) | c[d + 2]);
      }
    }
    return (l.length === 0 && l.push(8947848), this.cache.set(t, l), l);
  }
}
class Iy {
  constructor(t, e) {
    ((this.scene = t), (this.capacity = e));
    const n = new lr({ color: 16777215 });
    ((this.mesh = new ex(new ai(1, 1, 1), n, Math.max(1, e))),
      this.mesh.instanceMatrix.setUsage(Op),
      (this.mesh.frustumCulled = !1),
      (this.mesh.count = 0),
      t.add(this.mesh));
  }
  mesh;
  matrix = new fe();
  color = new Kt();
  quaternion = new Es();
  position = new k();
  scale = new k();
  sync(t, e) {
    const n = Math.min(t.length, this.capacity);
    for (let s = 0; s < n; s++) {
      const r = t[s],
        o = Math.min(1, r.life / (r.maxLife * 0.4));
      (this.position.set(r.x, r.y, r.z),
        this.scale.setScalar(r.size * o),
        this.matrix.compose(this.position, this.quaternion, this.scale),
        this.mesh.setMatrixAt(s, this.matrix),
        this.mesh.setColorAt(s, this.color.setHex(r.color).multiplyScalar(e)));
    }
    ((this.mesh.count = n),
      (this.mesh.instanceMatrix.needsUpdate = !0),
      this.mesh.instanceColor && (this.mesh.instanceColor.needsUpdate = !0));
  }
  dispose() {
    (this.scene.remove(this.mesh),
      this.mesh.geometry.dispose(),
      this.mesh.material.dispose(),
      this.mesh.dispose());
  }
}
const Dy = 8,
  Ny = 12,
  Uy = 0.45,
  Oy = 0.9,
  ky = 0.9;
class Fy {
  constructor(t) {
    this.cap = t;
  }
  particles = [];
  burst(t, e, n, s, r, o) {
    if (s.length === 0 || this.cap <= 0) return 0;
    const a = o ?? r.intRange(Dy, Ny);
    let l = 0;
    for (let c = 0; c < a; c++) {
      this.particles.length >= this.cap && this.particles.shift();
      const u = r.range(Uy, Oy);
      (this.particles.push({
        x: t + r.range(-0.35, 0.35),
        y: e + r.range(-0.35, 0.35),
        z: n + r.range(-0.35, 0.35),
        vx: r.range(-2, 2),
        vy: r.range(1.5, 4.5),
        vz: r.range(-2, 2),
        life: u,
        maxLife: u,
        color: s[r.nextInt(s.length)],
        size: r.range(0.07, 0.13),
      }),
        l++);
    }
    return l;
  }
  step(t, e = null) {
    const n = Math.pow(ky, t * 20);
    for (let s = this.particles.length - 1; s >= 0; s--) {
      const r = this.particles[s];
      if (((r.life -= t), r.life <= 0)) {
        this.particles.splice(s, 1);
        continue;
      }
      ((r.vy += ps * 0.6 * t), (r.vx *= n), (r.vz *= n));
      const o = r.y + r.vy * t;
      (e &&
      r.vy < 0 &&
      Fe(
        e.getBlock(
          Math.floor(r.x),
          Math.floor(o - r.size / 2),
          Math.floor(r.z),
        ),
      )
        ? ((r.y = Math.floor(o - r.size / 2) + 1 + r.size / 2),
          (r.vy = 0),
          (r.vx *= 0.5),
          (r.vz *= 0.5))
        : (r.y = o),
        (r.x += r.vx * t),
        (r.z += r.vz * t));
    }
  }
  setCap(t) {
    ((this.cap = Math.max(0, Math.floor(t))),
      this.particles.length > this.cap &&
        this.particles.splice(0, this.particles.length - this.cap));
  }
  clear() {
    this.particles.length = 0;
  }
}
const fs = 0.08,
  By = {
    top: [0.03, 0.04, 0.1],
    horizon: [0.07, 0.08, 0.16],
    fog: [0.05, 0.06, 0.12],
    sunIntensity: 0.05,
  },
  ah = {
    top: [0.32, 0.28, 0.44],
    horizon: [0.86, 0.54, 0.32],
    fog: [0.52, 0.42, 0.46],
    sunIntensity: 0.35,
  },
  zy = {
    top: [0.36, 0.58, 0.88],
    horizon: [0.74, 0.86, 0.96],
    fog: [0.62, 0.76, 0.92],
    sunIntensity: 1,
  };
function lo(i, t, e) {
  return i + (t - i) * e;
}
function Wa(i, t, e) {
  return [lo(i[0], t[0], e), lo(i[1], t[1], e), lo(i[2], t[2], e)];
}
function lh(i, t, e) {
  return {
    top: Wa(i.top, t.top, e),
    horizon: Wa(i.horizon, t.horizon, e),
    fog: Wa(i.fog, t.fog, e),
    sunIntensity: lo(i.sunIntensity, t.sunIntensity, e),
  };
}
function Hy(i) {
  const t = Math.min(1, Math.max(fs, i));
  return t <= 0.5
    ? lh(By, ah, (t - fs) / (0.5 - fs))
    : lh(ah, zy, (t - 0.5) / 0.5);
}
const ch = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
function uh(i) {
  const t = [[0, 0]];
  for (let e = 1; e <= i; e++) {
    for (let n = -e; n <= e; n++) t.push([n, -e]);
    for (let n = -e + 1; n <= e; n++) t.push([e, n]);
    for (let n = e - 1; n >= -e; n--) t.push([n, e]);
    for (let n = e - 1; n > -e; n--) t.push([-e, n]);
  }
  return t;
}
function Zr(i, t) {
  return Math.floor(i / t);
}
class hh {
  constructor(t, e, n = {}) {
    ((this.world = t),
      (this.renderer = e),
      (this.renderDistance = Math.max(0, Math.floor(n.renderDistance ?? Ih))),
      (this.unloadMargin = Math.max(0, Math.floor(n.unloadMargin ?? Lf))),
      (this.loadsPerUpdate = Math.max(1, Math.floor(n.loadsPerUpdate ?? 2))),
      (this.offsets = uh(this.renderDistance)));
  }
  renderDistance;
  unloadMargin;
  loadsPerUpdate;
  offsets;
  counters = {
    centerCx: 0,
    centerCz: 0,
    loaded: 0,
    pending: 0,
    loadedLastUpdate: 0,
    unloadedLastUpdate: 0,
    loadedTotal: 0,
    unloadedTotal: 0,
  };
  get stats() {
    return this.counters;
  }
  update(t, e) {
    const n = Zr(t, st),
      s = Zr(e, _t);
    return (
      (this.counters.centerCx = n),
      (this.counters.centerCz = s),
      (this.counters.unloadedLastUpdate = this.unloadFar(n, s)),
      (this.counters.loadedLastUpdate = this.loadNear(n, s)),
      (this.counters.loaded = this.countLoaded()),
      (this.counters.pending = this.countPending(n, s)),
      this.counters
    );
  }
  loadAllNow(t, e, n = this.renderDistance) {
    const s = Zr(t, st),
      r = Zr(e, _t),
      o =
        n === this.renderDistance
          ? this.offsets
          : uh(Math.min(n, this.renderDistance));
    let a = 0;
    for (const [l, c] of o) this.load(s + l, r + c) && a++;
    return (
      (this.counters.loaded = this.countLoaded()),
      (this.counters.pending = this.countPending(s, r)),
      a
    );
  }
  loadNear(t, e) {
    let n = 0;
    for (const [s, r] of this.offsets) {
      if (n >= this.loadsPerUpdate) break;
      this.load(t + s, e + r) && n++;
    }
    return n;
  }
  load(t, e) {
    if (this.world.isChunkLoaded(t, e)) return !1;
    (this.world.ensureChunk(t, e), this.renderer.markDirty(t, e));
    for (const [n, s] of ch)
      this.world.isChunkLoaded(t + n, e + s) &&
        this.renderer.markDirty(t + n, e + s);
    return (this.counters.loadedTotal++, !0);
  }
  unloadFar(t, e) {
    const n = this.renderDistance + this.unloadMargin,
      s = [];
    for (const r of this.world.chunks.values())
      Math.max(Math.abs(r.cx - t), Math.abs(r.cz - e)) > n &&
        s.push([r.cx, r.cz]);
    for (const [r, o] of s) {
      (this.world.unloadChunk(r, o), this.renderer.dispose(r, o));
      for (const [a, l] of ch)
        this.world.isChunkLoaded(r + a, o + l) &&
          this.renderer.markDirty(r + a, o + l);
    }
    return ((this.counters.unloadedTotal += s.length), s.length);
  }
  countLoaded() {
    return this.world.chunks.size;
  }
  countPending(t, e) {
    let n = 0;
    for (const [s, r] of this.offsets)
      this.world.isChunkLoaded(t + s, e + r) || n++;
    return n;
  }
}
function Xs(i) {
  return i * i * i * (i * (i * 6 - 15) + 10);
}
function bn(i, t, e) {
  return i + (t - i) * e;
}
const Xa = new Int8Array([
  1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0,
  -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1,
]);
class On {
  perm = new Uint8Array(512);
  constructor(t) {
    const e = new Uint8Array(256);
    for (let s = 0; s < 256; s++) e[s] = s;
    const n = new Ci(t);
    for (let s = 255; s > 0; s--) {
      const r = n.nextInt(s + 1),
        o = e[s];
      ((e[s] = e[r]), (e[r] = o));
    }
    for (let s = 0; s < 512; s++) this.perm[s] = e[s & 255];
  }
  noise2(t, e) {
    const n = Math.floor(t),
      s = Math.floor(e),
      r = n & 255,
      o = s & 255,
      a = t - n,
      l = e - s,
      c = Xs(a),
      u = Xs(l),
      h = this.perm,
      d = h[h[r] + o],
      p = h[h[r] + o + 1],
      g = h[h[r + 1] + o],
      _ = h[h[r + 1] + o + 1],
      f = this.grad2(d, a, l),
      m = this.grad2(g, a - 1, l),
      b = this.grad2(p, a, l - 1),
      S = this.grad2(_, a - 1, l - 1);
    return bn(bn(f, m, c), bn(b, S, c), u);
  }
  noise3(t, e, n) {
    const s = Math.floor(t),
      r = Math.floor(e),
      o = Math.floor(n),
      a = s & 255,
      l = r & 255,
      c = o & 255,
      u = t - s,
      h = e - r,
      d = n - o,
      p = Xs(u),
      g = Xs(h),
      _ = Xs(d),
      f = this.perm,
      m = f[f[f[a] + l] + c],
      b = f[f[f[a] + l + 1] + c],
      S = f[f[f[a] + l] + c + 1],
      E = f[f[f[a] + l + 1] + c + 1],
      N = f[f[f[a + 1] + l] + c],
      C = f[f[f[a + 1] + l + 1] + c],
      R = f[f[f[a + 1] + l] + c + 1],
      U = f[f[f[a + 1] + l + 1] + c + 1],
      y = this.grad3(m, u, h, d),
      v = this.grad3(N, u - 1, h, d),
      A = this.grad3(b, u, h - 1, d),
      G = this.grad3(C, u - 1, h - 1, d),
      B = this.grad3(S, u, h, d - 1),
      X = this.grad3(R, u - 1, h, d - 1),
      q = this.grad3(E, u, h - 1, d - 1),
      V = this.grad3(U, u - 1, h - 1, d - 1),
      Q = bn(y, v, p),
      W = bn(A, G, p),
      dt = bn(B, X, p),
      pt = bn(q, V, p),
      St = bn(Q, W, g),
      Bt = bn(dt, pt, g);
    return bn(St, Bt, _);
  }
  fbm2(t, e, n, s = 2, r = 0.5) {
    let o = 0,
      a = 1,
      l = 1,
      c = 0;
    for (let u = 0; u < n; u++)
      ((o += this.noise2(t * l, e * l) * a), (c += a), (a *= r), (l *= s));
    return o / c;
  }
  fbm3(t, e, n, s, r = 2, o = 0.5) {
    let a = 0,
      l = 1,
      c = 1,
      u = 0;
    for (let h = 0; h < s; h++)
      ((a += this.noise3(t * c, e * c, n * c) * l),
        (u += l),
        (l *= o),
        (c *= r));
    return a / u;
  }
  ridged2(t, e, n) {
    let s = 0,
      r = 1,
      o = 1,
      a = 0;
    for (let l = 0; l < n; l++) {
      const c = 1 - Math.abs(this.noise2(t * o, e * o));
      ((s += c * c * r), (a += r), (r *= 0.5), (o *= 2));
    }
    return s / a;
  }
  grad2(t, e, n) {
    const s = t & 7,
      r = s < 4 ? e : n,
      o = s < 4 ? n : e;
    return (s & 1 ? -r : r) + (s & 2 ? -o : o);
  }
  grad3(t, e, n, s) {
    const r = (t % 12) * 3;
    return Xa[r] * e + Xa[r + 1] * n + Xa[r + 2] * s;
  }
}
function Co(i, t, e) {
  return i < t ? t : i > e ? e : i;
}
function Gy(i, t, e) {
  const n = Co((e - i) / (t - i), 0, 1);
  return n * n * (3 - 2 * n);
}
const Vo = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];
function Wd(i, t, e, n) {
  let s = 0;
  for (; s < e.length;) {
    const r = e[s++],
      o = e[s++],
      a = e[s++],
      l = e[s++];
    for (const c of Vo) {
      const u = r + c[0],
        h = o + c[1],
        d = a + c[2],
        p = i(u, h, d);
      p !== 0 &&
        (p < l ? (t(u, h, d, 0), e.push(u, h, d, p)) : n.push(u, h, d, p));
    }
  }
  e.length = 0;
}
let LIGHT_FILTER = null;
function Lo(world, sky, n) {
  if (!LIGHT_FILTER) {
    LIGHT_FILTER = new Uint8Array(256);
    for (let k = 0; k < 256; k++) LIGHT_FILTER[k] = Xl(k);
  }
  const filter = LIGHT_FILTER;
  let lastX = Number.NaN,
    lastZ = Number.NaN,
    last;
  let s = 0;
  for (; s < n.length;) {
    const r = n[s++],
      o = n[s++],
      a = n[s++],
      l = n[s++];
    if (l <= 1 || o < 0 || o >= Yt) continue;
    const cx = r >> 4,
      cz = a >> 4;
    if (cx !== lastX || cz !== lastZ) {
      last = world.chunkAt(cx, cz);
      lastX = cx;
      lastZ = cz;
    }
    if (!last) continue;
    const src = sky ? last.skyLight : last.blockLight;
    if (src[(o << 8) | ((a & 15) << 4) | (r & 15)] !== l) continue;
    for (let k = 0; k < 6; k++) {
      let u = r,
        h = o,
        d = a;
      k === 0 ? u++ : k === 1 ? u-- : k === 2 ? h++ : k === 3 ? h-- : k === 4 ? d++ : d--;
      if (h < 0 || h >= Yt) continue;
      const ux = u >> 4,
        uz = d >> 4;
      if (ux !== lastX || uz !== lastZ) {
        last = world.chunkAt(ux, uz);
        lastX = ux;
        lastZ = uz;
      }
      if (!last) continue;
      const idx = (h << 8) | ((d & 15) << 4) | (u & 15),
        g = filter[last.blocks[idx]],
        v = l - (g > 1 ? g : 1);
      if (v <= 0) continue;
      const arr = sky ? last.skyLight : last.blockLight;
      if (arr[idx] < v) {
        arr[idx] = v;
        n.push(u, h, d, v);
      }
    }
  }
  n.length = 0;
}
function Vy(i, t, e) {
  let n = ti;
  for (let s = Yt - 1; s >= 0; s--) {
    const r = i.blocks[Se(t, s, e)],
      o = Xl(r);
    (o >= 15 ? (n = 0) : (n = Math.max(0, n - o)),
      (i.skyLight[Se(t, s, e)] = n));
  }
  i.recomputeHeight(t, e);
}
function Wy(i, t, e, n, s, r) {
  const o = e + s,
    a = n + r,
    l = t.cx + s,
    c = t.cz + r,
    u = i.getChunkIfLoaded(l, c);
  if (!u) return Yt - 1;
  const h = ((o % st) + st) % st,
    d = ((a % _t) + _t) % _t;
  return u.columnHeight(h, d);
}
function dh(i, t) {
  const e = [],
    n = [];
  for (let s = 0; s < _t; s++) for (let r = 0; r < st; r++) Vy(t, r, s);
  for (let s = 0; s < _t; s++)
    for (let r = 0; r < st; r++) {
      const o = t.cx * st + r,
        a = t.cz * _t + s;
      let l = t.columnHeight(r, s);
      for (const c of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const u = Wy(i, t, o, a, c[0], c[1]);
        u > l && (l = u);
      }
      l >= Yt - 1 && (l = Yt - 2);
      for (let c = 1; c <= l; c++) {
        const u = Se(r, c, s);
        t.skyLight[u] > 0 && e.push(o, c, a, t.skyLight[u]);
      }
    }
  for (let s = 0; s < Yt; s++)
    for (let r = 0; r < _t; r++)
      for (let o = 0; o < st; o++) {
        const a = t.blocks[Se(o, s, r)],
          l = Uh(a);
        if (l > 0) {
          const c = Se(o, s, r);
          ((t.blockLight[c] = l), n.push(t.cx * st + o, s, t.cz * _t + r, l));
        }
      }
  (Xy(i, t, e, n),
    Lo(i, !0, e),
    Lo(i, !1, n));
}
function Xy(i, t, e, n) {
  const s = (o, a) => {
    const l = t.cx * st + o,
      c = t.cz * _t + a;
    for (let u = 0; u < Yt; u++) {
      const h = Se(o, u, a),
        d = t.skyLight[h];
      d > 0 && e.push(l, u, c, d);
      const p = t.blockLight[h];
      p > 0 && n.push(l, u, c, p);
    }
  };
  for (let o = 0; o < st; o++) (s(o, 0), s(o, _t - 1));
  for (let o = 0; o < _t; o++) (s(0, o), s(st - 1, o));
  const r = (o, a, l) => {
    const c = i.getChunkIfLoaded(o, a);
    if (c)
      for (let u = 0; u < st; u++) {
        const { lx: h, lz: d } = l(u),
          p = o * st + h,
          g = a * _t + d;
        for (let _ = 0; _ < Yt; _++) {
          const f = Se(h, _, d),
            m = c.skyLight[f];
          m > 0 && e.push(p, _, g, m);
          const b = c.blockLight[f];
          b > 0 && n.push(p, _, g, b);
        }
      }
  };
  (r(t.cx - 1, t.cz, (o) => ({ lx: st - 1, lz: o })),
    r(t.cx + 1, t.cz, (o) => ({ lx: 0, lz: o })),
    r(t.cx, t.cz - 1, (o) => ({ lx: o, lz: _t - 1 })),
    r(t.cx, t.cz + 1, (o) => ({ lx: o, lz: 0 })));
}
function Yy(i, t, e) {
  const n = [],
    s = [],
    r = new Int16Array(Yt);
  for (let c = 0; c < Yt; c++) r[c] = i.getSkyLight(t, c, e);
  let o = ti;
  for (let c = Yt - 1; c >= 0; c--) {
    const u = i.getBlock(t, c, e),
      h = Xl(u);
    h >= 15 ? (o = 0) : (o = Math.max(0, o - h));
    const d = r[c];
    (d !== o && (i.setSkyLight(t, c, e, o), o < d && n.push(t, c, e, d)),
      d < o && s.push(t, c, e, o));
  }
  for (let c = 0; c < Yt; c++)
    for (const u of Vo) {
      const h = t + u[0],
        d = c + u[1],
        p = e + u[2];
      if (d < 0 || d >= Yt) continue;
      const g = i.getSkyLight(h, d, p);
      g > 0 && s.push(h, d, p, g);
    }
  const a = (c, u, h) => i.getSkyLight(c, u, h),
    l = (c, u, h, d) => i.setSkyLight(c, u, h, d);
  (Wd(a, l, n, s), Lo(i, !0, s));
}
function qy(i, t, e, n, s) {
  const r = [],
    o = [],
    a = i.getBlockLight(t, e, n);
  (a > 0 && (i.setBlockLight(t, e, n, 0), r.push(t, e, n, a)),
    s > 0 && (i.setBlockLight(t, e, n, s), o.push(t, e, n, s)));
  for (const u of Vo) {
    const h = t + u[0],
      d = e + u[1],
      p = n + u[2];
    if (d < 0 || d >= Yt) continue;
    const g = i.getBlockLight(h, d, p);
    g > 0 && o.push(h, d, p, g);
  }
  const l = (u, h, d) => i.getBlockLight(u, h, d),
    c = (u, h, d, p) => i.setBlockLight(u, h, d, p);
  (Wd(l, c, r, o), Lo(i, !1, o));
}
const Ya = 15,
  qa = 77,
  $a = 31,
  $y = 601,
  Ky = 733,
  jy = 909;
class Zy {
  seedInt;
  campChests = new Set();
  pHeight;
  pDetail;
  pRidge;
  pMountMask;
  pTemp;
  pHumid;
  pCave;
  pCave2;
  pUnderstone;
  constructor(t) {
    ((this.seedInt = t >>> 0),
      (this.pHeight = new On(this.seedInt + 1)),
      (this.pDetail = new On(this.seedInt + 2)),
      (this.pRidge = new On(this.seedInt + 3)),
      (this.pMountMask = new On(this.seedInt + Ya)),
      (this.pTemp = new On(this.seedInt + qa)),
      (this.pHumid = new On(this.seedInt + $a)),
      (this.pCave = new On(this.seedInt + $y)),
      (this.pCave2 = new On(this.seedInt + Ky)),
      (this.pUnderstone = new On(this.seedInt + jy)));
  }
  mountainMaskAt(t, e) {
    return Gy(
      0.12,
      0.52,
      this.pMountMask.fbm2(t * 8e-4 + Ya, e * 8e-4 + Ya, 2),
    );
  }
  temperatureAt(t, e, n) {
    return (
      this.pTemp.noise2(t * 0.0011, e * 0.0011) * 0.75 +
      this.pTemp.noise2(t * 0.004 + qa, e * 0.004 + qa) * 0.25 -
      (n - Ye) * 0.007
    );
  }
  humidityAt(t, e) {
    return this.pHumid.noise2(t * 0.0013 + $a, e * 0.0013 + $a);
  }
  columnHeight(t, e) {
    const n = this.pHeight.fbm2(t * 0.0016, e * 0.0016, 4),
      s = this.pRidge.ridged2(t * 0.0045, e * 0.0045, 3),
      r = this.mountainMaskAt(t, e),
      o = this.pDetail.fbm2(t * 0.02, e * 0.02, 3),
      a = Ye + n * 12 + r * (s * 34 - 4) + o * 2.5;
    return Co(Math.round(a), 3, Yt - 12);
  }
  biomeAtColumn(t, e, n) {
    if (n < Ye - 1) return Ee.OCEAN;
    if (n <= Ye + 1) return Ee.BEACH;
    const s = this.mountainMaskAt(t, e);
    if (n > Ye + 26 || (s > 0.3 && n > Ye + 12)) return Ee.MOUNTAINS;
    const r = this.temperatureAt(t, e, n),
      o = this.humidityAt(t, e);
    return r > 0.18 && o < 0.15
      ? Ee.DESERT
      : r < -0.25
        ? Ee.SNOW_TAIGA
        : o > 0.05
          ? Ee.FOREST
          : Ee.PLAINS;
  }
  generateChunk(t) {
    const e = new Int16Array(st * _t),
      n = new Uint8Array(st * _t);
    for (let s = 0; s < _t; s++)
      for (let r = 0; r < st; r++) {
        const o = t.cx * st + r,
          a = t.cz * _t + s,
          l = this.columnHeight(o, a);
        e[s * st + r] = l;
        const c = this.biomeAtColumn(o, a, l);
        ((n[s * st + r] = c),
          t.setBiome(r, s, c),
          this.fillColumn(t, r, s, o, a, l, c));
      }
    (this.placeOreVeins(t, e),
      this.decorateCaves(t, n, e),
      this.decorateSurface(t, n, e),
      this.placeStructures(t, n, e),
      (t.blocks[Se(0, 0, 0)] = w.BEDROCK),
      (t.generated = !0),
      t.recomputeAllHeights(),
      (t.modified = !1));
  }
  fillColumn(t, e, n, s, r, o, a) {
    const l = ss(a),
      c = o <= Ye,
      u = o < Ye - 7;
    t.setBlockRaw(e, 0, n, w.BEDROCK);
    for (let h = 1; h <= o; h++) {
      let d;
      (h === o
        ? (d =
            u && a === Ee.OCEAN
              ? sS(s, r, this.seedInt) < 0.5
                ? w.GRAVEL
                : w.SAND
              : l.topBlock)
        : h >= o - l.fillerDepth
          ? (d = l.fillerBlock)
          : h > 1 && a === Ee.DESERT && h > o - 6
            ? (d = w.SANDSTONE)
            : (d = this.understoneTop(s, r) > h ? w.UNDERSTONE : w.STONE),
        this.shouldCarve(s, h, r, o, c) && (d = w.AIR),
        d !== w.AIR && t.setBlockRaw(e, h, n, d));
    }
    if (o < Ye)
      for (let h = o + 1; h <= Ye; h++) t.setBlockRaw(e, h, n, w.WATER);
    l.snow &&
      !c &&
      o + 1 < Yt &&
      this.shouldSnowCap(a, o) &&
      t.getBlock(e, o + 1, n) === w.AIR &&
      !this.shouldCarve(s, o + 1, r, o, c) &&
      t.setBlockRaw(e, o + 1, n, w.SNOW_BLOCK);
  }
  shouldSnowCap(t, e) {
    return t === Ee.MOUNTAINS && e > Ye + 16;
  }
  understoneTop(t, e) {
    return 15 + Math.round(this.pUnderstone.fbm2(t * 0.01, e * 0.01, 2) * 7);
  }
  shouldCarve(t, e, n, s, r) {
    return e <= 1 || (r && e > s - 5)
      ? !1
      : this.pCave.noise3(t * 0.05, e * 0.075, n * 0.05) > 0.6 ||
          (e < 40 && this.pCave2.noise3(t * 0.085, e * 0.11, n * 0.085) > 0.72);
  }
  placeOreVeins(t, e) {
    const n = new Ci(Js(t.cx, t.cz, this.seedInt ^ 24301)),
      s = [
        { ore: w.COAL_ORE, count: 10, minY: 6, maxY: 58, size: 8 },
        { ore: w.COPPER_ORE, count: 6, minY: 6, maxY: 46, size: 7 },
        { ore: w.FERRITE_ORE, count: 5, minY: 4, maxY: 40, size: 6 },
        { ore: w.EMBER_ORE, count: 3, minY: 4, maxY: 30, size: 5 },
        { ore: w.AURUM_ORE, count: 2, minY: 2, maxY: 24, size: 5 },
        { ore: w.AETHERITE_ORE, count: 1, minY: 2, maxY: 15, size: 4 },
      ];
    for (const r of s)
      for (let o = 0; o < r.count; o++) {
        const a = n.nextInt(st),
          l = n.nextInt(_t),
          c = e[l * st + a],
          u = n.intRange(
            Math.min(r.minY, c - 1),
            Math.min(r.maxY, Math.max(r.minY, c - 2)),
          );
        let h = a,
          d = u,
          p = l;
        const g = n.intRange(Math.max(2, r.size - 3), r.size);
        for (let _ = 0; _ < g; _++) {
          if (d > 1 && d < Yt) {
            const m = t.getBlock(h, d, p);
            (m === w.STONE || m === w.UNDERSTONE) &&
              t.setBlockRaw(h, d, p, r.ore);
          }
          const f = n.nextInt(6);
          f === 0 && h < st - 1
            ? h++
            : f === 1 && h > 0
              ? h--
              : f === 2
                ? d++
                : f === 3
                  ? d--
                  : f === 4 && p < _t - 1
                    ? p++
                    : f === 5 && p > 0 && p--;
        }
      }
  }
  decorateCaves(t, e, n) {
    for (let s = 0; s < _t; s++)
      for (let r = 0; r < st; r++) {
        const o = n[s * st + r],
          a = e[s * st + r],
          l = ss(a),
          c = t.cx * st + r,
          u = t.cz * _t + s,
          h = Math.min(o - 2, 52);
        for (let d = 2; d <= h; d++) {
          if (t.getBlock(r, d, s) !== w.AIR) continue;
          const p = t.getBlock(r, d - 1, s),
            g = t.getBlock(r, d + 1, s);
          if (p === w.AIR || g !== w.AIR) continue;
          const _ = Gu(c, d, u, this.seedInt ^ 51729);
          (p === w.STONE ||
            p === w.UNDERSTONE ||
            p === w.DIRT ||
            p === w.SAND) &&
            (_ < 0.012
              ? t.setBlockRaw(r, d, s, w.GLOWSHROOM)
              : _ < 0.016 && d < 30 && p === w.UNDERSTONE
                ? t.setBlockRaw(r, d, s, w.GLOWCRYSTAL)
                : _ < 0.02 && d < 22 && p === w.UNDERSTONE
                  ? t.setBlockRaw(r, d, s, w.FUME_VENT)
                  : _ < 0.05 &&
                    l.snow &&
                    g === w.AIR &&
                    t.setBlockRaw(r, d, s, w.ICICLE));
        }
      }
  }
  decorateSurface(t, e, n) {
    for (let s = 0; s < _t; s++)
      for (let r = 0; r < st; r++) {
        const o = n[s * st + r],
          a = ss(e[s * st + r]),
          l = t.cx * st + r,
          c = t.cz * _t + s,
          u = t.getBlock(r, o, s);
        if (t.getBlock(r, o + 1, s) !== w.AIR || u === w.WATER || u === w.AIR)
          continue;
        const d = Gu(l, 9871, c, this.seedInt);
        if (u === w.GRASS || u === w.SNOW_GRASS)
          if (d < a.grassDensity) t.setBlockRaw(r, o + 1, s, w.TALL_GRASS);
          else if (d < a.grassDensity + a.flowerDensity) {
            const p = Dl(l, 555, c, this.seedInt) % 3;
            t.setBlockRaw(
              r,
              o + 1,
              s,
              p === 0
                ? w.FLOWER_RED
                : p === 1
                  ? w.FLOWER_YELLOW
                  : w.FLOWER_BLUE,
            );
          } else
            d < a.grassDensity + a.flowerDensity + 0.004 &&
              t.setBlockRaw(r, o + 1, s, w.DEWBERRY_FULL);
        else if (u === w.SAND && a.id === Ee.DESERT)
          if (d < a.cactusDensity) {
            const p = 1 + (Dl(l, 999, c, this.seedInt) % 3);
            for (let g = 1; g <= p && o + g < Yt; g++)
              t.setBlockRaw(r, o + g, s, w.CACTUS);
          } else
            d < a.cactusDensity + 0.003 &&
              t.setBlockRaw(r, o + 1, s, w.DEAD_BUSH);
      }
    this.placeTrees(t, e, n);
  }
  placeTrees(t, e, n) {
    const s = new Ci(Js(t.cx, t.cz, this.seedInt ^ 32485));
    let o = ss(e[(_t / 2) * st + st / 2]).treeAttempts;
    if (o !== 0)
      for (let a = 0; a < o; a++) {
        const l = s.intRange(3, st - 4),
          c = s.intRange(3, _t - 4),
          u = n[c * st + l],
          h = ss(e[c * st + l]);
        if (h.tree === "none") continue;
        const d = t.getBlock(l, u, c),
          p = t.getBlock(l, u + 1, c);
        !(
          d === h.topBlock ||
          (h.tree === "pine" &&
            (d === w.STONE || d === w.SNOW_GRASS || d === w.PERMAFROST))
        ) ||
          p !== w.AIR ||
          (h.treeAttempts > 4 && !s.chance(0.85)) ||
          (h.tree === "sable"
            ? this.placeSableTree(t, l, u + 1, c, s)
            : h.tree === "pine"
              ? this.placePineTree(t, l, u + 1, c, s)
              : h.tree === "dune" && this.placeDuneTree(t, l, u + 1, c, s));
      }
  }
  setIfReplaceable(t, e, n, s, r) {
    if (e < 0 || e >= st || s < 0 || s >= _t || n < 0 || n >= Yt) return;
    const o = t.getBlock(e, n, s);
    (o === w.AIR ||
      o === w.LEAVES ||
      o === w.LEAVES_PINE ||
      o === w.LEAVES_DUNE ||
      o === w.TALL_GRASS) &&
      t.setBlockRaw(e, n, s, r);
  }
  placeSableTree(t, e, n, s, r) {
    const o = r.intRange(4, 5);
    for (let c = 0; c < o; c++) this.setIfReplaceable(t, e, n + c, s, w.LOG);
    const a = n + o,
      l = [
        { dy: -1, r: 2 },
        { dy: 0, r: 2 },
        { dy: 1, r: 1 },
        { dy: 2, r: 1 },
      ];
    for (const c of l)
      for (let u = -c.r; u <= c.r; u++)
        for (let h = -c.r; h <= c.r; h++)
          (u === 0 && h === 0 && c.dy <= 1) ||
            (Math.abs(u) === c.r && Math.abs(h) === c.r && c.r > 1) ||
            this.setIfReplaceable(t, e + u, a + c.dy, s + h, w.LEAVES);
    this.setIfReplaceable(t, e, a + 2, s, w.LEAVES);
  }
  placePineTree(t, e, n, s, r) {
    const o = r.intRange(6, 9);
    for (let c = 0; c < o; c++)
      this.setIfReplaceable(t, e, n + c, s, w.LOG_PINE);
    const a = n + o - 1;
    let l = 0;
    for (let c = a + 1; c >= n + 1; c--) {
      for (let u = -l; u <= l; u++)
        for (let h = -l; h <= l; h++)
          (u === 0 && h === 0 && c <= a) ||
            Math.abs(u) + Math.abs(h) > l + 1 ||
            this.setIfReplaceable(t, e + u, c, s + h, w.LEAVES_PINE);
      l = (l + 1) % 3;
    }
    this.setIfReplaceable(t, e, a + 1, s, w.LEAVES_PINE);
  }
  placeDuneTree(t, e, n, s, r) {
    const o = r.intRange(3, 4);
    for (let l = 0; l < o; l++)
      this.setIfReplaceable(t, e, n + l, s, w.LOG_DUNE);
    const a = n + o;
    for (let l = -2; l <= 2; l++)
      for (let c = -2; c <= 2; c++)
        (Math.abs(l) === 2 && Math.abs(c) === 2) ||
          this.setIfReplaceable(t, e + l, a, s + c, w.LEAVES_DUNE);
    for (let l = -1; l <= 1; l++)
      for (let c = -1; c <= 1; c++)
        this.setIfReplaceable(t, e + l, a + 1, s + c, w.LEAVES_DUNE);
    this.setIfReplaceable(t, e, a + 2, s, w.LEAVES_DUNE);
  }
  placeStructures(t, e, n) {
    const s = new Ci(Js(t.cx, t.cz, this.seedInt ^ 22300)),
      r = ss(e[(_t / 2) * st + st / 2]);
    if (s.chance(r.boulderChance)) {
      const o = s.intRange(2, st - 3),
        a = s.intRange(2, _t - 3),
        l = n[a * st + o],
        c = s.intRange(3, 7);
      for (let u = 0; u < c; u++) {
        const h = o + s.intRange(-2, 2),
          d = a + s.intRange(-2, 2),
          p = l + s.intRange(0, 1);
        h < 0 ||
          h >= st ||
          d < 0 ||
          d >= _t ||
          (t.getBlock(h, p, d) === w.AIR &&
            t.setBlockRaw(h, p, d, s.chance(0.6) ? w.MOSSY_STONE : w.STONE));
      }
    }
    if (s.chance(r.campChance)) {
      const o = s.intRange(4, st - 5),
        a = s.intRange(4, _t - 5),
        l = n[a * st + o];
      let c = !0,
        u = l,
        h = l;
      for (let d = -2; d <= 2; d++)
        for (let p = -2; p <= 2; p++) {
          const g = n[(a + p) * st + (o + d)];
          (g > u && (u = g), g < h && (h = g));
        }
      if ((u - h > 2 && (c = !1), c))
        for (let d = -2; d <= 2 && c; d++)
          for (let p = -2; p <= 2; p++) {
            const g = n[(a + p) * st + (o + d)];
            if (t.getBlock(o + d, g, a + p) === w.WATER) {
              c = !1;
              break;
            }
            const _ = Math.min(Ye + 2, Yt - 1);
            for (let f = g + 1; f <= _; f++)
              if (t.getBlock(o + d, f, a + p) === w.WATER) {
                c = !1;
                break;
              }
            if (!c) break;
          }
      if (c) {
        const d = u;
        for (let p = -2; p <= 2; p++)
          for (let g = -2; g <= 2; g++) {
            const _ = t.getBlock(o + p, d, a + g);
            _ !== w.WATER &&
              _ !== w.BEDROCK &&
              t.setBlockRaw(o + p, d, a + g, w.PLANKS);
            for (let f = 1; f <= 3; f++) {
              const m = t.getBlock(o + p, d + f, a + g);
              m !== w.AIR &&
                m !== w.PLANKS &&
                m !== w.WATER &&
                t.setBlockRaw(o + p, d + f, a + g, w.AIR);
            }
          }
        (t.setBlockRaw(o, d + 1, a, w.CAMPFIRE),
          t.setBlockRaw(o + 1, d + 1, a, w.LOG),
          t.setBlockRaw(o - 1, d + 1, a, w.LOG),
          t.setBlockRaw(o + 2, d + 1, a + 2, w.CHEST),
          this.campChests.add(
            `${t.cx * st + o + 2},${d + 1},${t.cz * _t + a + 2}`,
          ));
      }
    }
  }
}
const Fn = ff * Qs;
class Jy {
  seedInt;
  generator;
  chunks = new Map();
  storedChunks = new Map();
  revisions = new Map();
  time = 0;
  cacheKeys = new Float64Array(16).fill(Number.NaN);
  cacheChunks = new Array(16).fill(void 0);
  constructor(t, e) {
    ((this.seedInt = t >>> 0), (this.generator = e ?? new Zy(this.seedInt)));
  }
  chunkAt(t, e) {
    const n = ((t * 31 + e) & 15) >>> 0,
      s = t * 1e5 + e;
    if (this.cacheKeys[n] === s) return this.cacheChunks[n];
    const r = this.chunks.get(_i(t, e));
    return ((this.cacheKeys[n] = s), (this.cacheChunks[n] = r), r);
  }
  invalidateChunkCache() {
    (this.cacheKeys.fill(Number.NaN), this.cacheChunks.fill(void 0));
  }
  get loadedChunkCount() {
    return this.chunks.size;
  }
  isChunkLoaded(t, e) {
    return this.chunks.has(_i(t, e));
  }
  getChunkIfLoaded(t, e) {
    return this.chunkAt(t, e);
  }
  ensureChunk(t, e) {
    const n = _i(t, e),
      s = this.chunks.get(n);
    if (s) return s;
    const r = new cx(t, e);
    this.generator.generateChunk(r);
    const o = this.storedChunks.get(n);
    return (
      o &&
        o.length === r.blocks.length &&
        (r.blocks.set(o),
        (r.modified = !0),
        r.recomputeAllHeights(),
        this.storedChunks.delete(n)),
      this.chunks.set(n, r),
      this.invalidateChunkCache(),
      dh(this, r),
      r
    );
  }
  unloadChunk(t, e) {
    const n = _i(t, e),
      s = this.chunks.get(n);
    return (
      s &&
        (s.modified && this.storedChunks.set(n, s.blocks.slice()),
        this.chunks.delete(n),
        this.invalidateChunkCache()),
      s
    );
  }
  getBlock(t, e, n) {
    if (e < 0) return w.BEDROCK;
    if (e >= Yt) return w.AIR;
    const s = Math.floor(t / st),
      r = Math.floor(n / _t),
      o = this.chunkAt(s, r);
    return o ? o.blocks[Se(t - s * st, e, n - r * _t)] : w.AIR;
  }
  isCampChest(t, e, n) {
    return this.generator.campChests.has(`${t},${e},${n}`);
  }
  isBlockLoaded(t, e) {
    return this.isChunkLoaded(Math.floor(t / st), Math.floor(e / _t));
  }
  setBlock(t, e, n, s) {
    if (e < 1 || e >= Yt) return !1;
    const r = Math.floor(t / st),
      o = Math.floor(n / _t),
      a = this.chunkAt(r, o);
    if (!a) return !1;
    const l = t - r * st,
      c = n - o * _t;
    return a.blocks[Se(l, e, c)] === s
      ? !1
      : (a.setBlockRaw(l, e, c, s),
        a.recomputeHeight(l, c),
        this.markMeshArea(t, n),
        Yy(this, t, n),
        qy(this, t, e, n, Uh(s)),
        this.bumpRevision(_i(r, o)),
        !0);
  }
  markMeshArea(t, e) {
    const n = Math.floor(t / st),
      s = Math.floor(e / _t);
    for (let r = -1; r <= 1; r++)
      for (let o = -1; o <= 1; o++) {
        const a = r === 0 ? 0 : r === 1 ? (n + 1) * st - t : t - (n * st - 1),
          l = o === 0 ? 0 : o === 1 ? (s + 1) * _t - e : e - (s * _t - 1);
        if (a * a + l * l > 15 * 15) continue;
        const c = this.getChunkIfLoaded(n + r, s + o);
        c && (c.meshDirty = !0);
      }
  }
  getSkyLight(t, e, n) {
    if (e >= Yt) return 15;
    if (e < 0) return 0;
    const s = Math.floor(t / st),
      r = Math.floor(n / _t),
      o = this.chunkAt(s, r);
    return o ? o.skyLight[Se(t - s * st, e, n - r * _t)] : 0;
  }
  setSkyLight(t, e, n, s) {
    if (e < 0 || e >= Yt) return;
    const r = Math.floor(t / st),
      o = Math.floor(n / _t),
      a = this.chunkAt(r, o);
    a && a.setSky(t - r * st, e, n - o * _t, s);
  }
  getBlockLight(t, e, n) {
    if (e < 0 || e >= Yt) return 0;
    const s = Math.floor(t / st),
      r = Math.floor(n / _t),
      o = this.chunkAt(s, r);
    return o ? o.blockLight[Se(t - s * st, e, n - r * _t)] : 0;
  }
  setBlockLight(t, e, n, s) {
    if (e < 0 || e >= Yt) return;
    const r = Math.floor(t / st),
      o = Math.floor(n / _t),
      a = this.chunkAt(r, o);
    a && a.setBlockLight(t - r * st, e, n - o * _t, s);
  }
  relightChunk(t) {
    (t.skyLight.fill(0), t.blockLight.fill(0), dh(this, t));
  }
  applySavedBlocks(t, e, n) {
    const s = this.ensureChunk(t, e);
    (s.blocks.set(n),
      (s.modified = !0),
      this.bumpRevision(_i(t, e)),
      s.recomputeAllHeights(),
      this.relightChunk(s),
      (s.meshDirty = !0));
  }
  getBiome(t, e) {
    const n = Math.floor(t / st),
      s = Math.floor(e / _t),
      r = this.getChunkIfLoaded(n, s);
    if (r) return r.getBiome(t - n * st, e - s * _t);
    const o = this.generator.columnHeight(t, e);
    return this.generator.biomeAtColumn(t, e, o);
  }
  columnHeight(t, e) {
    const n = Math.floor(t / st),
      s = Math.floor(e / _t),
      r = this.getChunkIfLoaded(n, s);
    return r
      ? r.columnHeight(t - n * st, e - s * _t)
      : this.generator.columnHeight(t, e);
  }
  highestSolidY(t, e) {
    const n = Math.floor(t / st),
      s = Math.floor(e / _t),
      r = this.getChunkIfLoaded(n, s);
    return r
      ? r.topSolidY(t - n * st, e - s * _t)
      : this.generator.columnHeight(t, e);
  }
  findSpawn() {
    const t = (n, s) => {
        const r = this.generator.columnHeight(n, s);
        return this.generator.biomeAtColumn(n, s, r) === Ee.OCEAN || r <= Ye + 1
          ? null
          : { x: n + 0.5, y: r + 1.02, z: s + 0.5 };
      },
      e = t(0, 0);
    if (e) return e;
    for (let n = 1; n <= 48; n++) {
      const s = [
        [n, 0],
        [-n, 0],
        [0, n],
        [0, -n],
        [n, n],
        [-n, n],
        [n, -n],
        [-n, -n],
      ];
      for (const [r, o] of s) {
        const a = t(r, o);
        if (a) return a;
      }
    }
    return { x: 0.5, y: Ye + 2, z: 0.5 };
  }
  advanceTime(t) {
    this.time += t;
  }
  get dayFraction() {
    const t = this.time % Fn;
    return (t < 0 ? t + Fn : t) / Fn;
  }
  get dayFactor() {
    return Co(0.5 + 0.75 * Math.sin(this.dayFraction * Math.PI * 2), 0.08, 1);
  }
  get isNight() {
    return this.dayFraction > 0.5;
  }
  setTimeOfDay(t) {
    const e = Co(t, 0, 0.999);
    this.time = Math.floor(this.time / Fn) * Fn + Math.floor(e * Fn);
  }
  skipToMorning() {
    this.time = (Math.floor(this.time / Fn) + 1) * Fn;
  }
  chunkRevision(t) {
    return this.revisions.get(t) ?? 0;
  }
  bumpRevision(t) {
    this.revisions.set(t, (this.revisions.get(t) ?? 0) + 1);
  }
  modifiedChunkData() {
    const t = new Map(this.storedChunks);
    for (const e of this.getModifiedChunks()) t.set(_i(e.cx, e.cz), e.blocks);
    return t;
  }
  getModifiedChunks() {
    const t = [];
    for (const e of this.chunks.values()) e.modified && t.push(e);
    return t;
  }
}
const Qy = 70,
  tb = 0.1,
  eb = 4,
  nb = 1,
  ib = 0.25,
  sb = 6,
  rb = 0.45,
  ob = 0.6,
  ab = 0.05,
  lb = 1,
  fh = 7,
  cb = 1.7,
  ub = 0.24,
  hb = 400;
function db(i) {
  return i === "peaceful" ? 0 : i === "easy" ? 0.6 : i === "hard" ? 1.5 : 1;
}
class fb {
  world;
  renderer;
  scene;
  camera;
  materials;
  chunkRenderer;
  player;
  streamer;
  playerPosition = new k();
  mode;
  difficulty = "normal";
  inventory = new To();
  equipment = new Ao();
  mining = new QS();
  drops = new yS();
  projectiles = new KS();
  score = new iM(Fn);
  chunkEncoder = new MM();
  containers = new wo();
  entities;
  stats = new Ro();
  entityRenderer;
  attackCooldown = 0;
  bowCooldown = 0;
  trailTimer = 0;
  particles = new Fy(0);
  particleRenderer = null;
  blockColors = null;
  clouds = null;
  stepDistance = 0;
  digSoundTimer = 0;
  quality;
  respawnPoint = null;
  events = {};
  target = null;
  dropRenderer = null;
  rng;
  selection;
  atlas;
  background = new Kt();
  clock;
  lastFrame;
  constructor(t, e, n = {}) {
    const s = n.quality ?? "medium";
    this.quality = s;
    const r = Li[s],
      o = n.renderDistance ?? r.renderDistance,
      a = e.findSpawn();
    ((this.world = e),
      this.score.reset(e.time),
      (this.clock = n.clock ?? (() => performance.now())),
      (this.lastFrame = this.clock()),
      (this.mode = n.mode ?? "survival"),
      (this.difficulty = n.difficulty ?? "normal"),
      (this.rng = new Ci(e.seedInt ^ 24301)),
      (this.player = new oM(e, a, { canFly: this.mode === "creative" })),
      (this.entities = new eS(new Ci(e.seedInt ^ 12648430))),
      (this.renderer = new Kv({
        canvas: t,
        antialias: !0,
        powerPreference: "high-performance",
      })),
      this.renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, r.pixelRatioCap),
      ),
      this.renderer.setSize(window.innerWidth, window.innerHeight, !1),
      (this.renderer.outputColorSpace = on),
      (this.scene = new jv()),
      (this.scene.background = this.background),
      (this.camera = new an(
        Qy,
        window.innerWidth / window.innerHeight,
        tb,
        (o + 2) * 16,
      )),
      (this.camera.rotation.order = "YXZ"),
      (this.selection = new ix(
        new sx(new ai(1.004, 1.004, 1.004)),
        new md({ color: 1053720, transparent: !0, opacity: 0.7 }),
      )),
      (this.selection.visible = !1),
      this.scene.add(this.selection),
      (this.entityRenderer = new wy(this.scene, e)),
      this.particles.setCap(r.particles),
      (this.particleRenderer = new Iy(this.scene, hb)),
      (this.clouds = new Cy(this.scene, e.seedInt, o * 16)),
      this.clouds.setVisible(r.clouds),
      (this.atlas = Gd()),
      (this.materials = Vd(this.atlas, s)));
    for (const l of [
      this.materials.terrain,
      this.materials.water,
      this.materials.plants,
    ])
      l.uniforms.uFogDistance.value = o * 16;
    ((this.chunkRenderer = new vy(this.scene, e, {
      atlas: this.atlas,
      materials: this.materials,
    })),
      (this.streamer = new hh(e, this.chunkRenderer, { renderDistance: o })),
      this.streamer.loadAllNow(a.x, a.z, nb),
      this.syncCamera(),
      this.chunkRenderer.update(this.chunkX, this.chunkZ),
      this.applySky());
  }
  get streamStats() {
    return this.streamer.stats;
  }
  get atlasCanvas() {
    return this.atlas.image;
  }
  attachIcons(t) {
    ((this.blockColors = new Py(this.atlasCanvas)),
      this.dropRenderer?.dispose(),
      (this.dropRenderer = new My(this.scene, t)),
      (this.heldView = new HeldView(this.camera.fov, t)));
  }
  heldView = null;
  showHand = !0;
  handInput = { swinging: !1, used: 0 };
  lastHandFrame = 0;
  snapshot() {
    const { position: t, yaw: e, pitch: n } = this.player.state;
    return {
      seed: this.world.seedInt,
      mode: this.mode,
      time: this.world.time,
      player: {
        x: t.x,
        y: t.y,
        z: t.z,
        yaw: e,
        pitch: n,
        respawn: this.respawnPoint,
      },
      stats: this.stats.toJSON(),
      inventory: this.inventory.toJSON(),
      armor: this.equipment.toJSON(),
      containers: this.containers.toJSON(),
      entities: this.entities.toJSON(),
      chunks: this.world.modifiedChunkData(),
    };
  }
  saveFile() {
    const t = this.snapshot(),
      e = yM(t, (n, s) =>
        this.chunkEncoder.encode(n, this.world.chunkRevision(n), s),
      );
    return (this.chunkEncoder.retain(t.chunks.keys()), e);
  }
  restore(t) {
    ((this.world.time = t.time),
      this.score.reset(this.world.time),
      (this.inventory = To.fromJSON(t.inventory)),
      (this.equipment = Ao.fromJSON(t.armor)),
      (this.stats = Ro.fromJSON(t.stats)),
      (this.containers = wo.fromJSON(t.containers)),
      this.entities.load(t.entities),
      (this.respawnPoint = t.player.respawn),
      this.drops.clear(),
      this.projectiles.clear(),
      this.mining.reset(),
      this.player.spawnAt(t.player),
      (this.player.state.yaw = t.player.yaw),
      (this.player.state.pitch = t.player.pitch),
      this.streamer.loadAllNow(t.player.x, t.player.z, 1),
      this.syncCamera());
  }
  setRenderDistance(t) {
    if (t !== this.streamer.renderDistance) {
      ((this.streamer = new hh(this.world, this.chunkRenderer, {
        renderDistance: t,
      })),
        (this.camera.far = (t + 2) * 16),
        this.camera.updateProjectionMatrix());
      for (const e of [
        this.materials.terrain,
        this.materials.water,
        this.materials.plants,
      ])
        e.uniforms.uFogDistance.value = t * 16;
    }
  }
  setPixelRatioCap(t) {
    (this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, t)),
      this.renderer.setSize(window.innerWidth, window.innerHeight, !1));
  }
  get creative() {
    return this.mode === "creative";
  }
  damageScale() {
    return db(this.difficulty);
  }
  update(t) {
    const e = this.clock(),
      n = Math.min(Math.max((e - this.lastFrame) / 1e3, 0), ib);
    ((this.lastFrame = e),
      (this.handInput = { swinging: !!(t.active && (t.attack || t.uses > 0)) }),
      (this.inventory.selectedIndex = t.hotbarSlot),
      t.active &&
        this.playerAlive &&
        (this.player.look(t.dyaw, t.dpitch), this.player.move(t.move, n)));
    const { x: s, y: r, z: o } = this.player.state.position;
    (this.streamer.update(s, o),
      this.syncCamera(),
      this.updateTarget(),
      t.active && this.playerAlive
        ? (this.tickStats(n, t.move),
          this.tickEntities(n),
          this.playerAlive && this.interact(t, n))
        : this.mining.reset(),
      t.active &&
        (this.drops.tick(this.world, n, { x: s, y: r, z: o }, (a) => {
          const l = this.inventory.add(a);
          return (
            (!l || l.count < a.count) && this.sound("pickup", "plant"),
            l
          );
        }),
        this.tickProjectiles(n)),
      this.particles.step(n, this.world),
      t.active && this.footsteps(n));
  }
  playerHit(t, e, n) {
    const s = this.player.state.position;
    return (
      Math.abs(t - s.x) < 0.45 &&
      e > s.y - 0.2 &&
      e < s.y + 1.9 &&
      Math.abs(n - s.z) < 0.45
    );
  }
  tickProjectiles(t) {
    if (this.projectiles.count === 0) return;
    if (((this.trailTimer += t), this.trailTimer >= ab)) {
      this.trailTimer = 0;
      for (const n of this.projectiles.list)
        this.trailParticle(n.x, n.y, n.z, n.hostile);
    }
    const e = this.projectiles.tick(this.world, t, (n, s, r) => {
      if (n.hostile) {
        const a = Math.max(1, Math.ceil(r / 0.15));
        for (let l = 1; l <= a; l++) {
          const c = (r * l) / a;
          if (this.playerHit(n.x + s.x * c, n.y + s.y * c, n.z + s.z * c))
            return (
              this.playerAlive &&
                !this.creative &&
                this.hurtPlayer(n.damage, "mob", null),
              !0
            );
        }
        return !1;
      }
      const o = this.entities.raycast(n, s, r);
      return o
        ? (this.entities.damage(o.entity, n.damage, n.x, n.z),
          this.sound("hurt", "wool"),
          !0)
        : !1;
    });
    for (const n of e)
      n.blocked && this.particles.burst(n.x, n.y, n.z, [15262415], this.rng, 3);
  }
  trailParticle(t, e, n, s = !1) {
    const r = this.particles;
    r.cap <= 0 ||
      r.particles.length >= r.cap ||
      r.particles.push({
        x: t,
        y: e,
        z: n,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0.16,
        maxLife: 0.16,
        color: s ? 16739166 : 15262415,
        size: s ? 0.09 : 0.06,
      });
  }
  sound(t, e, vol = 1) {
    this.events.onSound?.(t, e, vol);
  }
  // Creature sounds: an occasional call from nearby creatures and a cry when
  // one is hit, quieter with distance.
  mobHurtSeen = new WeakMap();
  creatureSounds(dt) {
    const { x: px, y: py, z: pz } = this.player.state.position;
    for (const m of this.entities.entities) {
      const d = Math.hypot(m.x - px, m.y - py, m.z - pz);
      if (d > 18) continue;
      const vol = Math.max(0, 1 - d / 18),
        model = m.def.model ?? "biped",
        was = this.mobHurtSeen.get(m) ?? 0;
      (m.hurtTime > was && this.sound("mob_hurt", model, vol),
        this.mobHurtSeen.set(m, m.hurtTime),
        Math.random() < dt * 0.07 && this.sound(`mob_${model}`, model, vol * 0.8));
    }
  }
  materialOf(t) {
    return ce(t).material;
  }
  footsteps(t) {
    const e = this.player.state;
    if (!e.onGround || e.flying) {
      this.stepDistance = 0;
      return;
    }
    if (
      ((this.stepDistance += Math.hypot(e.velocity.x, e.velocity.z) * t),
      this.stepDistance < cb)
    )
      return;
    this.stepDistance = 0;
    const { x: n, y: s, z: r } = e.position,
      o = this.world.getBlock(Math.floor(n), Math.floor(s) - 1, Math.floor(r));
    o !== w.AIR && this.sound("step", this.materialOf(o));
  }
  setQuality(t) {
    this.quality = t;
    const e = Li[t];
    (this.particles.setCap(e.particles), this.clouds?.setVisible(e.clouds));
  }
  updateTarget() {
    const t = this.player.eyePosition(),
      e = this.player.lookDirection(),
      n = this.creative ? Ec : bc,
      s = Cd(this.world, t.x, t.y, t.z, e.x, e.y, e.z, n * Math.SQRT2 + 0.001);
    ((this.target = s && yx(t.x, t.y, t.z, s, n) ? s : null),
      (this.selection.visible = this.target !== null),
      this.target &&
        this.selection.position.set(
          this.target.x + 0.5,
          this.target.y + 0.5,
          this.target.z + 0.5,
        ));
  }
  tickEntities(t) {
    if (this.difficulty === "peaceful")
      for (let o = this.entities.entities.length - 1; o >= 0; o--)
        this.entities.entities[o].def.category === "hostile" &&
          this.entities.entities.splice(o, 1);
    const { x: e, y: n, z: s } = this.player.state.position,
      r = this.difficulty === "peaceful";
    this.entities.tick(
      this.world,
      {
        x: e,
        y: n,
        z: s,
        alive: this.playerAlive && !this.creative && !r,
        eyeHeight: this.player.eyePosition().y - n,
      },
      t,
      {
        damagePlayer: (o, a, l, c) => {
          const u = o * this.damageScale();
          if (u <= 0) return;
          const h = this.player.state.velocity;
          ((h.x += l * fh),
            (h.z += c * fh),
            (h.y = Math.max(h.y, 4)),
            this.hurtPlayer(u, "mob", a));
        },
        dropLoot: (o, a, l, c) => this.drops.spawn(o, a, l, c),
        onKill: (o, a) => {
          (a && !this.creative && this.score.kill(), a && this.events.onKilled?.());
        },
        shootProjectile: (o, a, l, c) => {
          this.difficulty !== "peaceful" &&
            (this.projectiles.shoot(o, a, l, c * this.damageScale(), !0),
            this.sound("place", "wood"));
        },
        fuseLit: () => this.sound("fuse"),
        explode: (o) => this.explode(o),
      },
    );
    this.creatureSounds(t);
  }
  // A creeper's blast: hurts the player nearby and digs a small hole in soft
  // ground. Wood, stone, chests and everything else players build stays.
  explode(t) {
    const { crater: e, reach: n } = t.def.blast,
      s = this.player.state,
      r = s.position.x - t.x,
      o = s.position.z - t.z,
      a = Math.hypot(r, s.position.y - t.y, o);
    if (a < n && !this.creative) {
      const l = Math.hypot(r, o) || 1;
      ((s.velocity.x += (r / l) * 9),
        (s.velocity.z += (o / l) * 9),
        (s.velocity.y = Math.max(s.velocity.y, 6)),
        this.hurtPlayer(
          Math.ceil(t.def.damage * (1 - a / n)) * this.damageScale(),
          "mob",
          t,
        ));
    }
    const c = Math.ceil(e);
    for (let l = -c; l <= c; l++)
      for (let u = -c; u <= c; u++)
        for (let h = -c; h <= c; h++) {
          if (Math.hypot(l, u, h) > e) continue;
          const d = {
              x: Math.floor(t.x) + l,
              y: Math.floor(t.y) + u,
              z: Math.floor(t.z) + h,
            },
            p = this.world.getBlock(d.x, d.y, d.z),
            { hardness: g, material: _ } = ce(p);
          if (p === w.AIR || g < 0 || !["grass", "dirt", "sand", "snow", "plant"].includes(_)) continue;
          this.world.setBlock(d.x, d.y, d.z, w.AIR);
          for (const f of [{ ...d, id: p }, ...HS(this.world, d.x, d.y, d.z)])
            this.rng.next() < 0.3 && this.dropBlock(f.id, f);
        }
    (this.particles.burst(t.x, t.y + 0.8, t.z, [16751152, 16769136, 6964336], this.rng, 40),
      this.sound("explode", "stone", Math.max(0.2, 1 - a / 24)));
  }
  get playerAlive() {
    return !this.stats.dead;
  }
  hurtPlayer(t, e, n = null) {
    if (this.creative || this.stats.dead) return;
    this.syncArmor();
    const s = this.stats.damage(t, e);
    s.amount <= 0 ||
      ((s.absorbed ?? 0) > 0 && this.equipment.wear(),
      this.events.onPlayerDamaged?.(s.amount, e, n),
      this.sound("hurt", "wool"),
      s.died && this.die());
  }
  die() {
    const { x: t, y: e, z: n } = this.player.state.position,
      s = _M(this.inventory);
    for (const r of this.equipment.slots) r && s.push(r);
    this.equipment.clear();
    for (const r of s)
      this.drops.spawn(
        r,
        t + this.rng.range(-0.6, 0.6),
        e + 1,
        n + this.rng.range(-0.6, 0.6),
        this.rng.range(2, 5),
        1.5,
      );
    (this.mining.reset(),
      this.score.update(this.world.time),
      this.events.onDeath?.(this.stats.lastDamage));
  }
  respawn() {
    const t = this.respawnPoint ?? this.world.findSpawn();
    (this.player.spawnAt(t),
      this.stats.respawn(),
      this.score.reset(this.world.time),
      this.streamer.loadAllNow(t.x, t.z, 1),
      this.syncCamera());
  }
  syncArmor() {
    ((this.stats.armorPoints = this.equipment.points),
      (this.stats.armorToughness = this.equipment.toughness));
  }
  tickStats(t, e) {
    if (this.creative || this.stats.dead) return;
    (this.difficulty === "peaceful" &&
      this.stats.hunger < 20 &&
      (this.stats.hunger = 20),
      this.syncArmor());
    const n = this.player.state,
      s = this.player.eyePosition(),
      r = this.stats.tick(t, {
        y: n.position.y,
        onGround: n.onGround,
        inWater: n.inWater,
        headInWater: or(
          this.world.getBlock(
            Math.floor(s.x),
            Math.floor(s.y),
            Math.floor(s.z),
          ),
        ),
        flying: n.flying,
        moving: e.forward !== 0 || e.strafe !== 0,
        sprinting: n.sprinting,
      });
    for (const o of r)
      ((o.absorbed ?? 0) > 0 && this.equipment.wear(),
        this.events.onPlayerDamaged?.(o.amount, o.source, null),
        this.sound("hurt", "wool"),
        o.died && this.die());
  }
  hitEntity() {
    const t = this.player.eyePosition(),
      e = this.player.lookDirection(),
      n = this.creative ? Ec : bc,
      s = this.target ? this.target.distance : n,
      r = this.entities.raycast(t, e, Math.min(n, s + 0.01));
    if (!r) return !1;
    if (this.attackCooldown > 0) return !0;
    this.attackCooldown = rb;
    const o = this.inventory.selected,
      a = o ? li(o.item) : void 0,
      { x: l, z: c } = this.player.state.position;
    return (
      this.entities.damage(r.entity, a ? a.damage : lb, l, c),
      a &&
        !this.creative &&
        this.inventory.damage(this.inventory.selectedIndex, 1),
      !0
    );
  }
  interact(t, e) {
    const n = this.inventory.selected?.item ?? null;
    if (
      ((this.attackCooldown = Math.max(0, this.attackCooldown - e)),
      (this.bowCooldown = Math.max(0, this.bowCooldown - e)),
      t.attack && this.hitEntity())
    )
      this.mining.reset();
    else if (t.attack) {
      const s = this.mining.tick(this.world, this.target, n, e, this.creative);
      (s && this.onMiningEvent(s),
        (this.digSoundTimer -= e),
        !s &&
          this.target &&
          this.mining.progress > 0 &&
          this.digSoundTimer <= 0 &&
          ((this.digSoundTimer = ub),
          this.sound("dig", this.materialOf(this.target.id))));
    } else this.mining.reset();
    if (t.uses > 0 && Ri(n ?? "")?.useAction === "bow") this.fireArrow();
    else
      for (let s = 0; s < t.uses && this.target; s++)
        this.use(this.target, t.move.sneak);
  }
  fireArrow() {
    if (this.bowCooldown > 0) return;
    const t = Ri("bow")?.projectile;
    if (!t || (!this.creative && !this.inventory.consume("arrow", 1))) return;
    this.bowCooldown = ob;
    const e = this.player.eyePosition(),
      n = this.player.lookDirection();
    (this.projectiles.shoot(
      { x: e.x + n.x * 0.4, y: e.y + n.y * 0.4, z: e.z + n.z * 0.4 },
      n,
      t.speed,
      t.damage,
    ),
      this.sound("place", "wood"));
  }
  fumeBurst(t) {
    (this.particles.burst(
      t.x + 0.5,
      t.y + 1.05,
      t.z + 0.5,
      [12174025],
      this.rng,
      10,
    ),
      this.sound("dig", "stone"));
  }
  seedCampChest(t) {
    if (
      !this.world.isCampChest(t.x, t.y, t.z) ||
      this.containers.get(t.x, t.y, t.z)
    )
      return;
    const e = this.containers.open("chest", t.x, t.y, t.z);
    if (e.kind !== "chest") return;
    let n = 0;
    for (const s of XS(this.rng)) {
      if (n >= e.slots.length) break;
      e.slots[n++] = s;
    }
  }
  onMiningEvent(t) {
    if ((this.events.onMining?.(t), t.kind === "broken")) {
      (this.creative || this.score.blockBroken(),
        this.sound("break", this.materialOf(t.id)),
        this.blockColors &&
          this.particles.burst(
            t.x + 0.5,
            t.y + 0.5,
            t.z + 0.5,
            this.blockColors.colorsFor(t.id),
            this.rng,
          ),
        t.harvest && this.dropBlock(t.id, t));
      for (const e of this.containers.remove(t.x, t.y, t.z))
        this.drops.spawn(e, t.x + 0.5, t.y + 0.5, t.z + 0.5);
      for (const e of HS(this.world, t.x, t.y, t.z))
        this.creative || this.dropBlock(e.id, e);
      t.wear > 0 && this.inventory.damage(this.inventory.selectedIndex, t.wear);
    }
  }
  dropBlock(t, e) {
    for (const n of MS(t, this.rng))
      this.drops.spawn(n, e.x + 0.5, e.y + 0.5, e.z + 0.5);
  }
  use(t, e) {
    if (!e) {
      this.seedCampChest(t);
      const a = zS(this.world, this.containers, t);
      if (a) {
        (a.kind === "bed" && (this.respawnPoint = a.spawn),
          a.kind === "fume" && this.fumeBurst(a.at),
          this.events.onInteract?.(a));
        return;
      }
    }
    const n = this.inventory.selectedIndex,
      s = this.inventory.selected;
    if (!s) return;
    if (So(s.item)) {
      !this.creative &&
        this.stats.eat(s.item) &&
        (this.inventory.removeAt(n, 1), this.sound("eat", "plant"));
      return;
    }
    if (Ri(s.item)?.useAction === "bone_meal") {
      PS(this.world, t.x, t.y, t.z, this.rng) &&
        !this.creative &&
        this.inventory.removeAt(n, 1);
      return;
    }
    const r = BS(this.world, t, s.item);
    if (r.ok) {
      (r.wear > 0 && !this.creative && this.inventory.damage(n, r.wear),
        r.consume && !this.creative && this.inventory.removeAt(n, 1),
        r.give && this.giveOrDrop(r.give));
      return;
    }
    const o = FS(this.world, t, s.item, this.player.state.position);
    if (!o.ok) {
      this.events.onPlaceFailed?.(o.reason);
      return;
    }
    (this.sound("place", this.materialOf(o.blockId)),
      this.events.onPlaced?.(),
      this.creative ||
        (this.inventory.removeAt(n, 1), o.give && this.giveOrDrop(o.give)));
  }
  giveOrDrop(t) {
    const e = this.inventory.add(t);
    if (!e) return;
    const { x: n, y: s, z: r } = this.player.state.position;
    this.drops.spawn(e, n, s + 1, r);
  }
  tick() {
    (this.world.advanceTime(1),
      this.creative || this.score.update(this.world.time));
    const t = Rh / 1e3;
    for (const [e, n, s, r] of this.containers.furnaces()) {
      const o = pS(r, t);
      if (!o.changed) continue;
      const a = FURNACE_IDS[ce(this.world.getBlock(e, n, s)).facing];
      a && this.world.setBlock(e, n, s, a + (o.lit ? 1 : 0));
    }
    for (const e of this.world.chunks.values())
      for (let n = 0; n < sb; n++) {
        const s = e.cx * st + this.rng.nextInt(st),
          r = e.cz * _t + this.rng.nextInt(_t),
          o = 1 + this.rng.nextInt(Yt - 2);
        IS(this.world, s, o, r, this.rng);
      }
  }
  render() {
    (this.applySky(),
      this.chunkRenderer.update(this.chunkX, this.chunkZ),
      this.chunkRenderer.rebuildBudgeted(eb),
      this.dropRenderer?.sync(this.drops.drops, this.clock() / 1e3),
      this.entityRenderer.sync(
        this.entities.entities.concat(this.entities.corpses),
        this.camera.position,
        this.camera.far,
        Math.max(this.world.dayFactor, fs),
        this.clock() / 1e3,
      ));
    const t = Math.max(this.world.dayFactor, fs);
    (this.particleRenderer?.sync(this.particles.particles, 0.35 + 0.65 * t),
      this.clouds?.update(
        this.camera.position.x,
        this.camera.position.z,
        this.clock() / 1e3,
        t,
      ),
      this.renderer.render(this.scene, this.camera));
    const hv = this.heldView;
    if (hv && this.showHand && this.playerAlive) {
      const now = this.clock(),
        dt = Math.min(Math.max((now - this.lastHandFrame) / 1e3, 0), 0.1),
        v = this.player.state.velocity,
        { x: px, y: py, z: pz } = this.player.eyePosition(),
        light =
          0.3 +
          0.7 *
            Math.max(
              (this.world.getSkyLight(Math.floor(px), Math.floor(py), Math.floor(pz)) / 15) * t,
              this.world.getBlockLight(Math.floor(px), Math.floor(py), Math.floor(pz)) / 15,
            );
      ((this.lastHandFrame = now),
        hv.setItem(this.inventory.slots[this.inventory.selectedIndex] ?? null),
        hv.update(dt, {
          swinging: this.handInput.swinging,
          speed: this.player.state.onGround ? Math.hypot(v.x, v.z) : 0,
          light: Math.min(1, light),
        }),
        hv.render(this.renderer, this.camera.aspect));
    }
  }
  resize(t, e) {
    ((this.camera.aspect = t / e),
      this.camera.updateProjectionMatrix(),
      this.renderer.setSize(t, e, !1));
  }
  dispose() {
    (this.dropRenderer?.dispose(),
      this.particleRenderer?.dispose(),
      this.clouds?.dispose(this.scene),
      this.entityRenderer.dispose());
    for (const t of this.world.chunks.values())
      this.chunkRenderer.dispose(t.cx, t.cz);
    (this.materials.terrain.dispose(),
      this.materials.water.dispose(),
      this.materials.plants.dispose(),
      this.atlas.dispose(),
      this.renderer.dispose());
  }
  get chunkX() {
    return Math.floor(this.player.state.position.x / st);
  }
  get chunkZ() {
    return Math.floor(this.player.state.position.z / _t);
  }
  syncCamera() {
    const { position: t, yaw: e, pitch: n } = this.player.state,
      s = this.player.eyePosition();
    (this.playerPosition.set(t.x, t.y, t.z),
      this.camera.position.set(s.x, s.y, s.z),
      this.camera.rotation.set(n, e, 0));
  }
  applySky() {
    const t = Math.max(this.world.dayFactor, fs),
      e = Hy(t);
    (this.background.setRGB(e.horizon[0], e.horizon[1], e.horizon[2]),
      (this.sky ??= new SkyDome(this.scene)).update(this.camera, e, this.world.dayFraction));
    for (const n of [
      this.materials.terrain,
      this.materials.water,
      this.materials.plants,
    ])
      ((n.uniforms.uDay.value = t),
        n.uniforms.uFogColor.value.setRGB(e.fog[0], e.fog[1], e.fog[2]),
        n.uniforms.uCameraPosition.value.copy(this.camera.position));
  }
}
const pb = 300,
  mb = 0.0025,
  gb = new Set([
    "KeyW",
    "KeyA",
    "KeyS",
    "KeyD",
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Space",
    "ShiftLeft",
    "ShiftRight",
  ]);
const DEFAULT_KEYS = {
  forward: "KeyW",
  back: "KeyS",
  left: "KeyA",
  right: "KeyD",
  jump: "Space",
  sneak: "ShiftLeft",
  inventory: "KeyE",
  fly: "KeyF",
};
let keyRemap = new Map(),
  keyBlocked = new Set();
// Rebinding works by translating the pressed key back to the default key the
// input code already understands, so the rest of the input code is unchanged.
function setKeyBindings(keys) {
  keyRemap = new Map();
  keyBlocked = new Set();
  const used = new Set(Object.values(keys));
  for (const a of Object.keys(DEFAULT_KEYS))
    if (keys[a] !== DEFAULT_KEYS[a]) {
      keyRemap.set(keys[a], DEFAULT_KEYS[a]);
      used.has(DEFAULT_KEYS[a]) || keyBlocked.add(DEFAULT_KEYS[a]);
    }
}
function remapCode(code) {
  return keyRemap.has(code) ? keyRemap.get(code) : keyBlocked.has(code) ? "Unbound" : code;
}
function keyLabel(code) {
  return code
    .replace(/^Key/, "")
    .replace(/^Digit/, "")
    .replace("Arrow", "")
    .replace("Left", "L ")
    .replace("Right", "R ")
    .replace("Space", "Space")
    .trim();
}
const padState = { prev: [], moving: !1, t: 0 };
// Gamepad (standard mapping): sticks move and look, A jump, B sneak, RT break,
// LT place, bumpers change slot, Y inventory, X fly, stick click sprint, Start pause.
function pollGamepad(i, h, now, enabled, canFly, pause) {
  const dt = Math.min(0.05, (now - (padState.t || now)) / 1e3);
  padState.t = now;
  const pad =
    enabled && navigator.getGamepads
      ? [...navigator.getGamepads()].find((g) => g && g.connected)
      : null;
  if (!pad) {
    padState.moving && ((i.analogForward = 0), (i.analogStrafe = 0), (padState.moving = !1));
    return;
  }
  const dz = (v) => (Math.abs(v) < 0.2 ? 0 : v),
    b = (k) => !!pad.buttons[k]?.pressed,
    prev = padState.prev,
    edge = (k) => b(k) && !prev[k],
    lx = dz(pad.axes[0] ?? 0),
    ly = dz(pad.axes[1] ?? 0),
    rx = dz(pad.axes[2] ?? 0),
    ry = dz(pad.axes[3] ?? 0);
  if (edge(9) && i.locked) pause();
  if (i.locked) {
    if (lx || ly || padState.moving)
      ((i.analogStrafe = lx), (i.analogForward = -ly), (padState.moving = !!(lx || ly)));
    (rx || ry) && Xd(i, rx * dt * 650, ry * dt * 650, mb);
    b(0) !== !!prev[0] && (b(0) ? i.held.add("Space") : i.held.delete("Space"));
    b(1) !== !!prev[1] && (b(1) ? i.held.add("ShiftLeft") : i.held.delete("ShiftLeft"));
    b(7) !== !!prev[7] && (i.attack = b(7));
    edge(6) && i.usePresses++;
    edge(4) && Yd(i, i.hotbarSlot - 1, h);
    edge(5) && Yd(i, i.hotbarSlot + 1, h);
    edge(3) && h.onToggleInventory?.();
    edge(2) && qd(i, "KeyF", !0, !1, now, h, { canFly });
    edge(10) && (i.sprintLatched = !i.sprintLatched);
  }
  for (let k = 0; k < 17; k++) prev[k] = b(k);
}
function _b() {
  return {
    held: new Set(),
    jumpAt: null,
    locked: !1,
    flying: !1,
    sprintLatched: !1,
    lastForwardTapMs: Number.NEGATIVE_INFINITY,
    lookYaw: 0,
    lookPitch: 0,
    hotbarSlot: 0,
    attack: !1,
    usePresses: 0,
    analogForward: 0,
    analogStrafe: 0,
    lookScale: 1,
    invertY: !1,
  };
}
function ph(i, t, e) {
  const n = t.some((r) => i.held.has(r)) ? 1 : 0,
    s = e.some((r) => i.held.has(r)) ? 1 : 0;
  return n - s;
}
function mh(i) {
  return Math.max(-1, Math.min(1, i));
}
// A jump press counts for at least one frame and for 150 ms, so a quick tap
// between two slow frames, or just before landing, is not lost.
function pressJump(i) {
  i.jumpAt = performance.now();
  i.jumpSeen = !1;
}
function wantsJump(i) {
  const fresh =
    i.jumpAt !== null && (!i.jumpSeen || performance.now() - i.jumpAt < 150);
  ((i.jumpSeen = !0), fresh || (i.jumpAt = null));
  return fresh || i.held.has("Space");
}
function vb(i) {
  const t = mh(
      ph(i, ["KeyW", "ArrowUp"], ["KeyS", "ArrowDown"]) + i.analogForward,
    ),
    e = mh(
      ph(i, ["KeyD", "ArrowRight"], ["KeyA", "ArrowLeft"]) + i.analogStrafe,
    );
  return {
    forward: t,
    strafe: e,
    jump: wantsJump(i),
    sneak: i.held.has("ShiftLeft") || i.held.has("ShiftRight"),
    sprint: t > 0 && i.sprintLatched,
    fly: i.flying,
  };
}
function Xd(i, t, e, n) {
  i.locked &&
    ((i.lookYaw -= t * n * i.lookScale),
      (i.lookPitch -= e * n * i.lookScale * (i.invertY ? -1 : 1)));
}
function xb(i) {
  const t = { dyaw: i.lookYaw, dpitch: i.lookPitch };
  return ((i.lookYaw = 0), (i.lookPitch = 0), t);
}
function Fl(i) {
  (i.held.clear(),
    (i.jumpAt = null),
    (i.sprintLatched = !1),
    (i.attack = !1),
    (i.usePresses = 0),
    (i.analogForward = 0),
    (i.analogStrafe = 0));
}
function Sb(i, t, e) {
  return t === 0
    ? ((i.attack = e && i.locked), i.locked)
    : t === 2
      ? (e && i.locked && i.usePresses++, i.locked)
      : !1;
}
function Mb(i) {
  const t = i.usePresses;
  return ((i.usePresses = 0), t);
}
function Yd(i, t, e) {
  const n = ((Math.floor(t) % ke) + ke) % ke;
  n !== i.hotbarSlot && ((i.hotbarSlot = n), e.onHotbarSelect?.(n));
}
function Bl(i, t, e) {
  i.locked !== t && ((i.locked = t), t || Fl(i), e.onPauseChange?.(!t));
}
function qd(i, t, e, n, s, r, o) {
  if (t === "F3") return (e && !n && r.onToggleDebug?.(), !0);
  if (t === "KeyE") return (e && !n && r.onToggleInventory?.(), !0);
  if (t.startsWith("Digit")) {
    const a = Number(t.slice(5)) - 1;
    return Number.isInteger(a) && a >= 0 && a < ke
      ? (e && !n && ((i.hotbarSlot = a), r.onHotbarSelect?.(a)), !0)
      : !1;
  }
  return i.locked
    ? t === "KeyF"
      ? (e &&
          !n &&
          o.canFly &&
          ((i.flying = !i.flying), r.onFlyChange?.(i.flying)),
        !0)
      : gb.has(t)
        ? (e
            ? (t === "KeyW" &&
                !n &&
                (s - i.lastForwardTapMs <= pb && (i.sprintLatched = !0),
                (i.lastForwardTapMs = s)),
              t === "Space" && !n && pressJump(i),
              i.held.add(t))
            : (i.held.delete(t), t === "KeyW" && (i.sprintLatched = !1)),
          !0)
        : !1
    : (e || i.held.delete(t), !1);
}
function yb(i, t, e = {}, n = {}) {
  const s = n.sensitivity ?? mb,
    r = n.now ?? (() => performance.now()),
    o = { canFly: n.canFly ?? !1 },
    a = () => {
      if (document.pointerLockElement !== i) {
        const f = i.requestPointerLock();
        f instanceof Promise && f.catch(() => {});
      }
    },
    l = () => {
      Bl(t, document.pointerLockElement === i, e);
    },
    c = (f) => {
      const m = f.target;
      if (
        m instanceof HTMLElement &&
        (m.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName))
      )
        return;
      qd(t, remapCode(f.code), f.type === "keydown", f.repeat, r(), e, o) &&
        f.preventDefault();
    },
    u = () => document.pointerLockElement === i,
    h = (f) => {
      u() && Xd(t, f.movementX, f.movementY, s);
    },
    d = (f) => {
      u() && Sb(t, f.button, f.type === "mousedown") && f.preventDefault();
    },
    p = (f) => {
      !u() ||
        !t.locked ||
        f.deltaY === 0 ||
        (f.preventDefault(), Yd(t, t.hotbarSlot + Math.sign(f.deltaY), e));
    },
    g = () => {
      Fl(t);
    },
    _ = (f) => {
      f.preventDefault();
    };
  return (
    i.addEventListener("click", a),
    i.addEventListener("contextmenu", _),
    document.addEventListener("pointerlockchange", l),
    document.addEventListener("mousemove", h),
    document.addEventListener("mousedown", d),
    document.addEventListener("mouseup", d),
    window.addEventListener("wheel", p, { passive: !1 }),
    window.addEventListener("keydown", c),
    window.addEventListener("keyup", c),
    window.addEventListener("blur", g),
    () => {
      (i.removeEventListener("click", a),
        i.removeEventListener("contextmenu", _),
        document.removeEventListener("pointerlockchange", l),
        document.removeEventListener("mousemove", h),
        document.removeEventListener("mousedown", d),
        document.removeEventListener("mouseup", d),
        window.removeEventListener("wheel", p),
        window.removeEventListener("keydown", c),
        window.removeEventListener("keyup", c),
        window.removeEventListener("blur", g),
        document.pointerLockElement === i && document.exitPointerLock(),
        Fl(t));
    }
  );
}
const $d = ["en", "ar"],
  bb = new Set(["ar"]),
  Pe = new Map(),
  Ie = new Map();
function Ze(i) {
  return i
    .split("_")
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
    .join(" ");
}
const Po = {
    wool: "White Wool",
    wool_red: "Red Wool",
    wool_blue: "Blue Wool",
    wool_yellow: "Yellow Wool",
    flower_red: "Red Flower",
    flower_yellow: "Yellow Flower",
    flower_blue: "Blue Flower",
    mushroom_red: "Red Mushroom",
    mushroom_brown: "Brown Mushroom",
    ferro_lantern: "Ferro Lantern",
    furnace_lit: "Furnace (Lit)",
    door_closed: "Oak Door",
    door_open: "Oak Door (Open)",
    farmland_wet: "Wet Farmland",
    dewberry_full: "Dewberry Bush",
    dewberry_empty: "Dewberry Bush (Empty)",
    rosestone: "Rosestone",
    palestone: "Palestone",
    straw_bale: "Straw Bale",
    wool_green: "Green Wool",
    wool_black: "Black Wool",
    emberlight: "Emberlight",
    glowshroom: "Glowshroom",
    understone: "Understone",
    understone_bricks: "Understone Bricks",
    permafrost: "Permafrost",
    frostglass: "Frostglass",
    ice: "Ice",
    cactus: "Cactus",
    wheat_0: "Wheat Sprout",
    wheat_1: "Young Wheat",
    wheat_2: "Growing Wheat",
    wheat_3: "Ripe Wheat",
    sapling_sable: "Sable Sapling",
    sapling_pine: "Pine Sapling",
    sapling_dune: "Dune Willow Sapling",
    log: "Sable Log",
    leaves: "Sable Leaves",
    log_pine: "Pine Log",
    leaves_pine: "Pine Leaves",
    log_dune: "Dune Willow Log",
    leaves_dune: "Dune Willow Leaves",
    stone_shard: "Stone Shard",
    cobbled_understone: "Cobbled Understone",
  },
  Kd = {
    air: "الهواء",
    stone: "حجر",
    grass: "عشب",
    dirt: "تراب",
    cobblestone: "حجر مكسر",
    sand: "رمل",
    sandstone: "حجر رملي",
    gravel: "حصى",
    water: "ماء",
    log: "جذع سابل",
    leaves: "أوراق سابل",
    planks: "ألواح خشبية",
    glass: "زجاج",
    coal_ore: "خام الفحم",
    copper_ore: "خام النحاس",
    ferrite_ore: "خام الفيريت",
    aurum_ore: "خام الأوروم",
    aetherite_ore: "خام الإيثريت",
    ember_ore: "خام الجمر",
    bedrock: "صخر الأساس",
    snow_block: "كتلة ثلج",
    snow_grass: "عشب ثلجي",
    ice: "جليد",
    permafrost: "أرض متجمدة",
    frostglass: "زجاج صقيعي",
    glowcrystal: "بلورة مضيئة",
    icicle: "دلاية جليدية",
    cactus: "صبار",
    tall_grass: "عشب طويل",
    flower_red: "زهرة حمراء",
    flower_yellow: "زهرة صفراء",
    flower_blue: "زهرة زرقاء",
    mushroom_red: "فطر أحمر",
    mushroom_brown: "فطر بني",
    dead_bush: "شجيرة يابسة",
    torch: "مشعل",
    crafting_table: "طاولة صناعة",
    furnace: "فرن",
    furnace_lit: "فرن موقَد",
    chest: "صندوق",
    bed: "سرير",
    door_closed: "باب خشبي",
    door_open: "باب خشبي (مفتوح)",
    bricks: "طوب",
    stone_bricks: "طوب حجري",
    mossy_stone: "حجر مطحلب",
    sandstone_bricks: "طوب رملي",
    emberstone: "حجر الجمر",
    emberstone_bricks: "طوب الجمر",
    rustrock: "صخر الصدأ",
    rustrock_bricks: "طوب الصدأ",
    emberlight: "ضوء الجمر",
    understone: "حجر الأعماق",
    understone_bricks: "طوب الأعماق",
    fume_vent: "فتحة أبخرة",
    farmland: "أرض زراعية",
    farmland_wet: "أرض زراعية مبللة",
    wheat_0: "شتلة قمح",
    wheat_1: "قمح صغير",
    wheat_2: "قمح متوسط",
    wheat_3: "قمح ناضج",
    log_pine: "جذع صنوبر",
    leaves_pine: "أوراق صنوبر",
    log_dune: "جذع صفصاف الدون",
    leaves_dune: "أوراق صفصاف الدون",
    clay: "طين",
    voidrock: "صخر العدم",
    wool: "صوف أبيض",
    wool_red: "صوف أحمر",
    wool_blue: "صوف أزرق",
    wool_yellow: "صوف أصفر",
    ferro_lantern: "فانوس فيريتي",
    campfire: "نار مخيم",
    glowshroom: "فطر مضيء",
    crystal_block: "كتلة بلورية",
    aurum_block: "كتلة أوروم",
    ferrite_block: "كتلة فيريت",
    copper_block: "كتلة نحاس",
    coal_block: "كتلة فحم",
    sapling_sable: "شتلة سابل",
    sapling_pine: "شتلة صنوبر",
    sapling_dune: "شتلة صفصاف الدون",
    dewberry_full: "نبتة توت الندى",
    dewberry_empty: "نبتة توت الندى (فارغة)",
    rosestone: "حجر وردي",
    palestone: "حجر شاحب",
    straw_bale: "بالة قش",
    wool_green: "صوف أخضر",
    wool_black: "صوف أسود",
  },
  Eb = {
    stick: "عصا",
    coal: "فحم",
    charcoal: "فحم نباتي",
    raw_ferrite: "فيريت خام",
    ferrite_ingot: "سبيكة فيريت",
    raw_copper: "نحاس خام",
    copper_ingot: "سبيكة نحاس",
    raw_aurum: "أوروم خام",
    aurum_ingot: "سبيكة أوروم",
    aetherite_gem: "جوهرة إيثريت",
    ember_dust: "غبار الجمر",
    clay_ball: "كرة طين",
    brick: "طوبة",
    stone_shard: "شظية حجر",
    string: "خيط",
    leather: "جلد",
    feather: "ريشة",
    bone: "عظم",
    ground_bone: "عظم مطحون",
    wheat: "قمح",
    seeds: "بذور",
    cobbled_understone: "حجر أعماق مكسر",
  },
  wb = {
    apple: "تفاحة",
    bread: "خبز",
    dewberry: "توت الندى",
    raw_meat: "لحم نيء",
    cooked_meat: "لحم مشوي",
  },
  Ab = {
    pickaxe: "معول",
    axe: "فأس",
    shovel: "مجرفة",
    hoe: "معزقة",
    sword: "سيف",
  },
  Tb = { head: "خوذة", chest: "درع صدر", legs: "بنطال", feet: "حذاء" },
  Rb = {
    wood: "Wooden",
    stone: "Stone",
    ferrite: "Ferrite",
    aurum: "Aurum",
    aetherite: "Aetherite",
  },
  jd = {
    wood: "خشبي",
    stone: "حجري",
    ferrite: "فيريتي",
    aurum: "أورومي",
    aetherite: "إيثريتي",
  },
  Cb = { head: "Helmet", chest: "Chestplate", legs: "Leggings", feet: "Boots" };
for (const i of No)
  i &&
    (Pe.set(`block.${i.name}`, Po[i.name] ?? Ze(i.name)),
    Ie.set(`block.${i.name}`, Kd[i.name] ?? Po[i.name] ?? Ze(i.name)));
for (const i of No)
  i &&
    (Yl.has(i.name) ||
      (Pe.set(`item.${i.name}`, Po[i.name] ?? Ze(i.name)),
      Ie.set(`item.${i.name}`, Kd[i.name] ?? Ze(i.name))));
for (const i of gd)
  (Pe.set(`item.${i}`, Po[i] ?? Ze(i)), Ie.set(`item.${i}`, Eb[i] ?? Ze(i)));
for (const i of _d)
  (Pe.set(`item.${i.id}`, Ze(i.id)),
    Ie.set(`item.${i.id}`, wb[i.id] ?? Ze(i.id)));
Pe.set("item.bow", "Shortbow");
Ie.set("item.bow", "قوس قصير");
Pe.set("item.arrow", "Arrow");
Ie.set("item.arrow", "سهم");
Pe.set("item.ground_bone", "Ground Bone");
Ie.set("item.ground_bone", "عظم مطحون");
Pe.set("item.name_tag", "Name Tag");
Ie.set("item.name_tag", "بطاقة تسمية");
Pe.set("item.bucket", "Bucket");
Ie.set("item.bucket", "دلو");
Pe.set("item.water_bucket", "Water Bucket");
Ie.set("item.water_bucket", "دلو ماء");
for (const i of vd)
  for (const t of xd)
    (Pe.set(`item.${i.name}_${t}`, `${Rb[i.name]} ${Ze(t)}`),
      Ie.set(`item.${i.name}_${t}`, `${Ab[t] ?? Ze(t)} ${jd[i.name]}`));
Pe.set("item.ferrite_shears", "Ferrite Shears");
Ie.set("item.ferrite_shears", "مقص فيريتي");
for (const i of Sd)
  for (const t of Md)
    (Pe.set(`item.${i.name}_${t}`, `${Ze(i.name)} ${Cb[t]}`),
      Ie.set(`item.${i.name}_${t}`, `${Tb[t]} ${jd[i.name] ?? Ze(i.name)}`));
const Lb = {
    bramblehog: "Bramblehog",
    woolback: "Woolback",
    cluckhen: "Cluckhen",
    hornbleat: "Hornbleat",
    mossback: "Mossback",
    frostfawn: "Frostfawn",
    dunepip: "Dunepip",
    cave_crawler: "Cave Crawler",
    shadewisp: "Shadewisp",
    rattler: "Rattler",
    rime_wisp: "Rime Wisp",
    zombie: "Zombie",
    creeper: "Creeper",
  },
  Pb = {
    bramblehog: "شوكي",
    woolback: "صوفان",
    cluckhen: "دجاجة",
    hornbleat: "قرنان",
    mossback: "طحلبي",
    frostfawn: "ظبي الصقيع",
    dunepip: "عصفور الكثبان",
    cave_crawler: "زاحف الكهوف",
    shadewisp: "وهج الظل",
    rattler: "قعقع",
    rime_wisp: "وهج الصقيع",
    zombie: "زومبي",
    creeper: "كريبر",
  };
for (const i of hr)
  (Pe.set(`creature.${i.id}`, Lb[i.id] ?? Ze(i.id)),
    Ie.set(`creature.${i.id}`, Pb[i.id] ?? Ze(i.id)));
const Ib = {
    ocean: "Ocean",
    beach: "Beach",
    plains: "Plains",
    forest: "Forest",
    desert: "Desert",
    mountains: "Mountains",
    snow_taiga: "Snowy Taiga",
  },
  Db = {
    ocean: "محيط",
    beach: "شاطئ",
    plains: "سهول",
    forest: "غابة",
    desert: "صحراء",
    mountains: "جبال",
    snow_taiga: "تايغا ثلجية",
  };
for (const [i, t] of Object.entries(Ib))
  (Pe.set(`biome.${i}`, t), Ie.set(`biome.${i}`, Db[i] ?? t));
const Nb = {
    "ui.play": "Play",
    "ui.new_world": "New World",
    "ui.continue": "Continue",
    "ui.world_name": "World Name",
    "ui.seed": "Seed",
    "ui.seed_placeholder": "leave empty for random",
    "ui.game_mode": "Game Mode",
    "ui.survival": "Survival",
    "ui.creative": "Creative",
    "ui.create": "Create",
    "ui.load": "Load",
    "ui.delete": "Delete",
    "ui.back": "Back",
    "ui.resume": "Resume",
    "ui.settings": "Settings",
    "ui.save_and_quit": "Save and Quit",
    "ui.paused": "Paused",
    "ui.inventory": "Inventory",
    "ui.crafting": "Crafting",
    "ui.creative_inventory": "Creative Inventory",
    "ui.encyclopedia": "Encyclopedia",
    "ui.health": "Health",
    "ui.hunger": "Hunger",
    "ui.breath": "Breath",
    "ui.xp": "Experience",
    "ui.level": "Level",
    "ui.day": "Day",
    "ui.time": "Time",
    "ui.death_title": "You Died!",
    "ui.respawn": "Respawn",
    "ui.time_survived": "Time survived",
    "ui.drops_lost": "Your items dropped where you died",
    "ui.language": "Language",
    "ui.render_distance": "Render Distance",
    "ui.fov": "Field of View",
    "ui.mouse_sensitivity": "Mouse Sensitivity",
    "ui.volume_master": "Master Volume",
    "ui.volume_music": "Music Volume",
    "ui.volume_sfx": "Effects Volume",
    "ui.invert_y": "Invert Y Axis",
    "ui.quality": "Graphics Quality",
    "ui.quality_low": "Low",
    "ui.quality_medium": "Medium",
    "ui.quality_high": "High",
    "ui.fullscreen": "Fullscreen",
    "ui.vsync": "VSync",
    "ui.on": "On",
    "ui.off": "Off",
    "ui.keybinds": "Controls",
    "ui.move_forward": "Move Forward",
    "ui.move_back": "Move Back",
    "ui.move_left": "Move Left",
    "ui.move_right": "Move Right",
    "ui.jump": "Jump",
    "ui.sneak": "Sneak",
    "ui.sprint": "Sprint",
    "ui.inventory_key": "Inventory",
    "ui.drop": "Drop Item",
    "ui.attack": "Attack / Mine",
    "ui.use": "Use / Place",
    "ui.pick_block": "Pick Block",
    "ui.toggle_fly": "Toggle Flight (Creative)",
    "ui.encyclopedia_key": "Encyclopedia",
    "ui.recipe_hint": "Recipes you can make are highlighted",
    "ui.smelt": "Smelting",
    "ui.fuel": "Fuel",
    "ui.input": "Input",
    "ui.output": "Output",
    "ui.empty": "Empty",
    "ui.search": "Search",
    "ui.all": "All",
    "ui.blocks": "Blocks",
    "ui.items": "Items",
    "ui.tools": "Tools",
    "ui.armor": "Armor",
    "ui.food": "Food",
    "ui.creatures": "Creatures",
    "ui.biomes": "Biomes",
    "ui.obtained": "Obtained",
    "ui.not_obtained": "Not obtained",
    "ui.how_to_craft": "How to craft",
    "ui.drops": "Drops",
    "ui.hp": "Health",
    "ui.found_in": "Found in",
    "ui.at_y": "Below y =",
    "ui.light": "Light",
    "ui.day_light": "Daylight",
    "ui.night_light": "Nightlight",
    "ui.tool_required": "Tool",
    "ui.any_tool": "Any tool",
    "ui.hand": "Hand",
    "ui.respawn_set": "Respawn point set",
    "ui.sleeping": "Sleeping...",
    "ui.morning": "Good morning!",
    "ui.must_be_night": "You can only sleep at night",
    "ui.monsters_nearby": "There are monsters nearby",
    "ui.renamed": "Renamed to",
    "ui.tamed": "Tamed!",
    "ui.breed_ready": "Love mode",
    "ui.baby_born": "A baby was born!",
    "ui.food_level": "Food",
    "ui.saturation": "Saturation",
    "ui.eat_hint": "Right-click to eat",
    "ui.place_hint": "Right-click to place",
    "ui.no_room": "Not enough room",
    "ui.night_speed": "Sleep to skip the night",
    "ui.saved": "World saved",
    "ui.autosaving": "Autosaving...",
    "ui.loading": "Generating world...",
    "ui.loading_chunks": "Loading chunks...",
    "ui.controls_hint":
      "WASD move · Space jump · Shift sneak · E inventory · Q drop · F flight (creative) · Esc pause",
    "ui.click_to_play": "Click to Play",
    "ui.release_mouse": "Press Esc to release the mouse",
    "ui.hide_ui": "F1 to hide interface",
    "ui.help": "Help",
    "ui.enable_audio": "Sound",
    "ui.break_blocks": "To break blocks you need",
    "ui.creative_only": "Creative mode only",
    "ui.copied": "Copied to clipboard",
    "ui.unknown_recipe": "No matching recipe",
    "ui.learned": "Learned",
    "ui.muted": "Muted",
  },
  Ub = {
    "ui.play": "العب",
    "ui.new_world": "عالم جديد",
    "ui.continue": "متابعة",
    "ui.world_name": "اسم العالم",
    "ui.seed": "البذرة",
    "ui.seed_placeholder": "اتركه فارغًا لعشوائية",
    "ui.game_mode": "نمط اللعب",
    "ui.survival": "البقاء",
    "ui.creative": "الإبداع",
    "ui.create": "إنشاء",
    "ui.load": "تحميل",
    "ui.delete": "حذف",
    "ui.back": "رجوع",
    "ui.resume": "استئناف",
    "ui.settings": "الإعدادات",
    "ui.save_and_quit": "حفظ وخروج",
    "ui.paused": "متوقف مؤقتًا",
    "ui.inventory": "حقيبة",
    "ui.crafting": "صناعة",
    "ui.creative_inventory": "حقيبة الإبداع",
    "ui.encyclopedia": "الموسوعة",
    "ui.health": "الصحة",
    "ui.hunger": "الجوع",
    "ui.breath": "النفس",
    "ui.xp": "الخبرة",
    "ui.level": "المستوى",
    "ui.day": "اليوم",
    "ui.time": "الوقت",
    "ui.death_title": "لقد متّ!",
    "ui.respawn": "إعادة الظهور",
    "ui.time_survived": "مدة البقاء",
    "ui.drops_lost": "سقطت أدواتك حيث مت",
    "ui.language": "اللغة",
    "ui.render_distance": "مسافة العرض",
    "ui.fov": "مجال الرؤية",
    "ui.mouse_sensitivity": "حساسية الفأرة",
    "ui.volume_master": "الصوت العام",
    "ui.volume_music": "الموسيقى",
    "ui.volume_sfx": "المؤثرات الصوتية",
    "ui.invert_y": "اعكس المحور Y",
    "ui.quality": "جودة الرسوميات",
    "ui.quality_low": "منخفضة",
    "ui.quality_medium": "متوسطة",
    "ui.quality_high": "عالية",
    "ui.fullscreen": "ملء الشاشة",
    "ui.vsync": "مزامنة عمودية",
    "ui.on": "تشغيل",
    "ui.off": "إيقاف",
    "ui.keybinds": "التحكم",
    "ui.move_forward": "تقدّم",
    "ui.move_back": "تراجع",
    "ui.move_left": "يسار",
    "ui.move_right": "يمين",
    "ui.jump": "قفز",
    "ui.sneak": "انخفاض",
    "ui.sprint": "عدو",
    "ui.inventory_key": "الحقيبة",
    "ui.drop": "إسقاط العنصر",
    "ui.attack": "هجوم / تعدين",
    "ui.use": "استخدام / وضع",
    "ui.pick_block": "التقاط الكتلة",
    "ui.toggle_fly": "تفعيل الطيران (الإبداع)",
    "ui.encyclopedia_key": "الموسوعة",
    "ui.recipe_hint": "الوصفات المتاحة مميزة",
    "ui.smelt": "صهر",
    "ui.fuel": "وقود",
    "ui.input": "المدخل",
    "ui.output": "المخرج",
    "ui.empty": "فارغ",
    "ui.search": "بحث",
    "ui.all": "الكل",
    "ui.blocks": "كتل",
    "ui.items": "عناصر",
    "ui.tools": "أدوات",
    "ui.armor": "دروع",
    "ui.food": "طعام",
    "ui.creatures": "مخلوقات",
    "ui.biomes": "بيئات",
    "ui.obtained": "تم الحصول عليه",
    "ui.not_obtained": "لم يتم الحصول عليه",
    "ui.how_to_craft": "طريقة الصناعة",
    "ui.drops": "الإسقاطات",
    "ui.hp": "الصحة",
    "ui.found_in": "يتواجد في",
    "ui.at_y": "تحت مستوى",
    "ui.light": "الضوء",
    "ui.day_light": "ضوء النهار",
    "ui.night_light": "ضوء الليل",
    "ui.tool_required": "الأداة",
    "ui.any_tool": "أي أداة",
    "ui.hand": "اليد",
    "ui.respawn_set": "تم تحديد نقطة الظهور",
    "ui.sleeping": "أنت نائم...",
    "ui.morning": "صباح الخير!",
    "ui.must_be_night": "يمكنك النوم في الليل فقط",
    "ui.monsters_nearby": "هناك وحوش قريبة",
    "ui.renamed": "تم التسمية",
    "ui.tamed": "تم الترويض!",
    "ui.breed_ready": "جاهز للتزاوج",
    "ui.baby_born": "وُلد صغير!",
    "ui.food_level": "الشبع",
    "ui.saturation": "الإشباع",
    "ui.eat_hint": "انقر بالزر الأيمن للأكل",
    "ui.place_hint": "انقر بالزر الأيمن للوضع",
    "ui.no_room": "لا توجد مساحة كافية",
    "ui.night_speed": "نم لتخطي الليل",
    "ui.saved": "تم حفظ العالم",
    "ui.autosaving": "جارٍ الحفظ التلقائي...",
    "ui.loading": "جارٍ توليد العالم...",
    "ui.loading_chunks": "جارٍ تحميل المقاطع...",
    "ui.controls_hint":
      "WASD للحركة · مسافة للقفز · Shift للانخفاض · E للحقيبة · Q للإسقاط · F للطيران (الإبداع) · Esc للإيقاف",
    "ui.click_to_play": "انقر للعب",
    "ui.release_mouse": "اضغط Esc لتحرير الفأرة",
    "ui.hide_ui": "F1 لإخفاء الواجهة",
    "ui.help": "مساعدة",
    "ui.enable_audio": "الصوت",
    "ui.break_blocks": "لكسر هذه الكتلة تحتاج",
    "ui.creative_only": "في نمط الإبداع فقط",
    "ui.copied": "تم النسخ",
    "ui.unknown_recipe": "لا توجد وصفة مطابقة",
    "ui.learned": "مكتشفة",
    "ui.muted": "صامت",
  };
for (const [i, t] of Object.entries(Nb)) Pe.set(i, t);
for (const [i, t] of Object.entries(Ub)) Ie.set(i, t);
const Ob = {
    "game.title": "King Craft",
    "ui.game_menu": "Game Menu",
    "ui.save_quit": "Save and Quit to Title",
    "game.save_now": "Save now",
    "game.new_world_confirm": "Delete this saved world and start again?",
    "game.info_save_loaded": "save loaded",
    "game.info_new_world": "new world",
    "game.info_no_saving": "saving unavailable in this browser",
    "game.controls_desktop": `Left mouse break · Right mouse place or use · Wheel or 1-9 hotbar
WASD move · Space jump · Shift sneak · double-tap W sprint
E inventory · J encyclopedia · F fly (creative) · F3 debug · Esc pause`,
    "game.food": "Food",
    "game.air": "Air",
    "game.close": "Close",
    "game.crafting_table": "Crafting table",
    "game.chest": "Chest",
    "game.furnace": "Furnace",
    "game.furnace_slots": "Input · Fuel · Output",
    "game.all_items": "All items",
    "game.furnace_burning": "Fuel {fuel}% · Smelting {smelt}%",
    "game.furnace_idle": "Not burning",
    "game.toast_stronger_tool": "This needs a stronger tool",
    "game.toast_no_support": "Needs a solid block below",
    "game.toast_wrong_soil": "Cannot be planted here",
    "game.toast_hit_by": "Hit by {name} (-{amount})",
    "game.toast_drowning": "You are drowning",
    "game.toast_starving": "You are starving",
    "game.toast_saved": "World saved",
    "game.toast_saved_session": "Saved for this session only",
    "game.toast_save_failed": "Saving failed",
    "game.toast_load_failed":
      "The saved world could not be loaded. Starting fresh.",
    "game.toast_slept": "You slept through the night. Spawn point set.",
    "game.toast_bed_day": "Spawn point set. You can only sleep at night.",
    "game.death_mob": "You were defeated by a creature.",
    "game.death_fall": "You fell from a high place.",
    "game.death_drown": "You ran out of air.",
    "game.death_starve": "You starved.",
    "game.death_void": "You fell out of the world.",
    "game.death_items": "Your items were dropped where you fell.",
    "game.view_distance": "View distance",
    "game.look_speed": "Look speed",
    "game.hud_size": "HUD size",
    "game.touch_controls": "Touch controls",
    "game.auto": "Auto",
    "game.sound": "Sound",
    "game.difficulty": "Difficulty",
    "game.mode": "Game mode",
    "ui.tab_general": "General",
    "ui.tab_video": "Video",
    "ui.tab_audio": "Audio",
    "ui.tab_controls": "Controls",
    "game.invert_y": "Invert Y axis",
    "game.gamepad": "Gamepad",
    "game.keybinds": "Key bindings",
    "game.press_key": "Press a key…",
    "game.reset_keys": "Reset keys",
    "game.gamepad_note": "Click inside the game once, then use the controller.",
    "act.forward": "Forward",
    "act.back": "Back",
    "act.left": "Left",
    "act.right": "Right",
    "act.jump": "Jump",
    "act.sneak": "Sneak",
    "act.inventory": "Inventory",
    "act.fly": "Fly (creative)",
    "ui.worlds": "Worlds",
    "ui.world_word": "World",
    "ui.world_play": "Play",
    "ui.world_delete": "Delete",
    "ui.world_current": "Current",
    "ui.world_name": "World name (optional)",
    "ui.world_none": "No saved worlds yet.",
    "game.world_delete_confirm": "Delete this world forever?",
    "game.world_switch_confirm": "Save this world and switch to the other one?",
    "ui.achievements": "Achievements",
    "ui.achievement": "Achievement",
    "ach.mine": "First block broken",
    "ach.place": "First block placed",
    "ach.wood": "Gathered wood",
    "ach.craft": "Crafted something",
    "ach.pickaxe": "Got a pickaxe",
    "ach.kill": "Defeated a creature",
    "ach.deep": "Went deep underground",
    "tut.move": "Move with W A S D and look with the mouse.",
    "tut.move_touch": "Move with the stick on the left and drag the screen to look.",
    "tut.break": "Hold the mouse button on a block to break it.",
    "tut.break_touch": "Press and hold on a block to break it, tap to place.",
    "tut.bag": "Open the bag (E) and craft planks from wood.",
    "tut.bag_touch": "Open the bag and craft planks from wood.",
    "ui.create_world": "Create New World",
    "ui.create": "Create World",
    "ui.cancel": "Cancel",
    "game.mode_change_confirm": "Switch game mode? The other mode has its own saved world.",
    "game.rotate_button": "Play in landscape",
    "game.rotate_failed": "Turn on auto-rotate on your phone, then turn it sideways.",
    "game.diff_peaceful": "Peaceful",
    "game.diff_easy": "Easy",
    "game.diff_normal": "Normal",
    "game.diff_hard": "Hard",
    "game.settings_note":
      "Quality sets the default view distance and pixel density. Settings are saved in this browser.",
    "game.language_note":
      "The new language applies instantly, without saving and reloading.",
    "game.touch_bag": "Bag",
    "game.touch_pause": "Pause",
    "game.touch_sneak": "Sneak",
    "game.touch_break": "Break",
    "game.touch_place": "Place",
    "game.touch_fly": "Fly",
    "game.touch_sprint": "Sprint",
    "game.touch_down": "Down",
    "game.rotate_title": "Turn your phone sideways",
    "game.rotate_hint": "King Craft is played in landscape.",
    "game.touch_jump": "Jump",
    "game.recipes": "Recipes",
    "game.search_placeholder": "Search by name",
    "game.no_results": "Nothing found",
    "game.entries": "{count} entries",
    "game.fact_hardness": "Hardness {value}",
    "game.fact_unbreakable": "Cannot be broken",
    "game.fact_tool": "Best tool: {tool}",
    "game.fact_tier": "Needs a tool of tier {tier} or better to drop anything",
    "game.fact_drops": "Drops: {items}",
    "game.fact_drops_nothing": "Drops nothing",
    "game.fact_light": "Gives off light level {value}",
    "game.fact_made_by_hand": "Crafted by hand",
    "game.fact_made_at_table": "Crafted at a crafting table",
    "game.fact_ingredients": "Ingredients: {items}",
    "game.fact_makes": "Makes {count} × {item}",
    "game.fact_smelts_into": "Smelts into {item} in {seconds} s",
    "game.fact_smelted_from": "Smelted from {item}",
    "game.fact_used_in": "Used to make: {items}",
    "game.fact_material": "A crafting material",
    "game.fact_fuel": "Burns as fuel for {seconds} s",
    "game.fact_food": "Restores {hunger} food",
    "game.fact_tool_stats":
      "{kind}, tier {tier}, durability {durability}, damage {damage}",
    "game.fact_health": "Health {value}",
    "game.fact_behaviour_passive": "Peaceful, runs away when hurt",
    "game.fact_behaviour_neutral": "Peaceful until attacked",
    "game.fact_behaviour_hostile": "Hostile at night and in the dark",
    "game.fact_damage": "Attack damage {value}",
    "game.fact_ranged": "Attacks from up to {range} blocks away",
    "game.fact_burns": "Burns in direct sunlight",
    "game.fact_blast": "Explodes next to you and digs a small hole; back away to put out its fuse",
    "game.fact_found_in": "Found in: {places}",
    "game.fact_underground": "underground",
    "game.anywhere": "anywhere",
    "game.tool_pickaxe": "Pickaxe",
    "game.tool_axe": "Axe",
    "game.tool_shovel": "Shovel",
    "game.tool_hoe": "Hoe",
    "game.tool_sword": "Sword",
    "game.tool_shears": "Shears",
  },
  kb = {
    "game.title": "كينغ كرافت",
    "ui.game_menu": "قائمة اللعبة",
    "ui.save_quit": "احفظ واخرج إلى البداية",
    "game.save_now": "احفظ الآن",
    "game.new_world_confirm": "هل تريد حذف هذا العالم المحفوظ والبدء من جديد؟",
    "game.info_save_loaded": "تم تحميل الحفظ",
    "game.info_new_world": "عالم جديد",
    "game.info_no_saving": "الحفظ غير متاح في هذا المتصفح",
    "game.controls_desktop": `زر الفأرة الأيسر للكسر · الأيمن للوضع أو الاستخدام · العجلة أو 1-9 للشريط
WASD للحركة · المسافة للقفز · Shift للتسلل · W مرتين للركض
E للحقيبة · J للموسوعة · F للطيران (الإبداع) · F3 للتشخيص · Esc للإيقاف`,
    "game.food": "الطعام",
    "game.air": "الهواء",
    "game.close": "إغلاق",
    "game.crafting_table": "طاولة الصناعة",
    "game.chest": "الصندوق",
    "game.furnace": "الفرن",
    "game.furnace_slots": "المادة · الوقود · الناتج",
    "game.all_items": "كل العناصر",
    "game.furnace_burning": "الوقود {fuel}% · الصهر {smelt}%",
    "game.furnace_idle": "الفرن مطفأ",
    "game.toast_stronger_tool": "تحتاج أداة أقوى",
    "game.toast_no_support": "تحتاج كتلة صلبة تحتها",
    "game.toast_wrong_soil": "لا يمكن زراعتها هنا",
    "game.toast_hit_by": "أصابك {name} (-{amount})",
    "game.toast_drowning": "أنت تغرق",
    "game.toast_starving": "أنت تتضوّر جوعاً",
    "game.toast_saved": "تم حفظ العالم",
    "game.toast_saved_session": "حُفظ لهذه الجلسة فقط",
    "game.toast_save_failed": "فشل الحفظ",
    "game.toast_load_failed": "تعذّر تحميل العالم المحفوظ، فبدأ عالم جديد.",
    "game.toast_slept": "نمت حتى الصباح، وحُدّدت نقطة العودة.",
    "game.toast_bed_day": "حُدّدت نقطة العودة. لا يمكنك النوم إلا ليلاً.",
    "game.death_mob": "هزمك أحد المخلوقات.",
    "game.death_fall": "سقطت من مكان مرتفع.",
    "game.death_drown": "نفد منك الهواء.",
    "game.death_starve": "مت من الجوع.",
    "game.death_void": "سقطت خارج العالم.",
    "game.death_items": "سقطت أغراضك في المكان الذي مت فيه.",
    "game.view_distance": "مدى الرؤية",
    "game.look_speed": "سرعة الالتفات",
    "game.hud_size": "حجم الواجهة",
    "game.touch_controls": "أزرار اللمس",
    "game.auto": "تلقائي",
    "game.sound": "الصوت",
    "game.difficulty": "الصعوبة",
    "game.mode": "نمط اللعب",
    "ui.tab_general": "عام",
    "ui.tab_video": "الصورة",
    "ui.tab_audio": "الصوت",
    "ui.tab_controls": "التحكم",
    "game.invert_y": "عكس المحور الرأسي",
    "game.gamepad": "يد الألعاب",
    "game.keybinds": "مفاتيح التحكم",
    "game.press_key": "اضغط مفتاحاً…",
    "game.reset_keys": "إعادة المفاتيح الافتراضية",
    "game.gamepad_note": "اضغط داخل اللعبة مرة واحدة، ثم استخدم اليد.",
    "act.forward": "للأمام",
    "act.back": "للخلف",
    "act.left": "يسار",
    "act.right": "يمين",
    "act.jump": "قفز",
    "act.sneak": "تسلل",
    "act.inventory": "الحقيبة",
    "act.fly": "طيران (إبداعي)",
    "ui.worlds": "العوالم",
    "ui.world_word": "عالم",
    "ui.world_play": "العب",
    "ui.world_delete": "احذف",
    "ui.world_current": "الحالي",
    "ui.world_name": "اسم العالم (اختياري)",
    "ui.world_none": "لا توجد عوالم محفوظة بعد.",
    "game.world_delete_confirm": "حذف هذا العالم نهائياً؟",
    "game.world_switch_confirm": "حفظ هذا العالم والانتقال إلى الآخر؟",
    "ui.achievements": "الإنجازات",
    "ui.achievement": "إنجاز",
    "ach.mine": "أول كتلة تكسرها",
    "ach.place": "أول كتلة تضعها",
    "ach.wood": "جمعت خشباً",
    "ach.craft": "صنعت شيئاً",
    "ach.pickaxe": "حصلت على معول",
    "ach.kill": "هزمت مخلوقاً",
    "ach.deep": "نزلت عميقاً تحت الأرض",
    "tut.move": "تحرّك بالأزرار W A S D وانظر بالفأرة.",
    "tut.move_touch": "تحرّك بالعصا على اليسار واسحب الشاشة للنظر.",
    "tut.break": "اضغط مطولاً بزر الفأرة على كتلة لكسرها.",
    "tut.break_touch": "اضغط مطولاً على كتلة لكسرها، واضغط مرة لوضع كتلة.",
    "tut.bag": "افتح الحقيبة (E) واصنع ألواحاً من الخشب.",
    "tut.bag_touch": "افتح الحقيبة واصنع ألواحاً من الخشب.",
    "ui.create_world": "إنشاء عالم جديد",
    "ui.create": "إنشاء العالم",
    "ui.cancel": "إلغاء",
    "game.mode_change_confirm": "تغيير نمط اللعب؟ لكل نمط عالمه المحفوظ الخاص.",
    "game.rotate_button": "العب بالوضع الأفقي",
    "game.rotate_failed": "شغّل التدوير التلقائي في جوالك، ثم اقلبه على جنب.",
    "game.diff_peaceful": "مسالم",
    "game.diff_easy": "سهل",
    "game.diff_normal": "عادي",
    "game.diff_hard": "صعب",
    "game.settings_note":
      "تحدد الجودة مدى الرؤية الافتراضي ودقة العرض. تُحفظ الإعدادات في هذا المتصفح.",
    "game.language_note":
      "اللغة الجديدة تُطبَّق فورًا، دون حفظ الصفحة ولا إعادة تحميلها.",
    "game.touch_bag": "الحقيبة",
    "game.touch_pause": "إيقاف",
    "game.touch_sneak": "تسلل",
    "game.touch_break": "كسر",
    "game.touch_place": "وضع",
    "game.touch_fly": "طيران",
    "game.touch_sprint": "ركض",
    "game.touch_down": "نزول",
    "game.rotate_title": "اقلب جوالك على جنب",
    "game.rotate_hint": "كينغ كرافت تُلعب بالوضع الأفقي.",
    "game.touch_jump": "قفز",
    "game.recipes": "الوصفات",
    "game.search_placeholder": "ابحث بالاسم",
    "game.no_results": "لا توجد نتائج",
    "game.entries": "{count} مدخلاً",
    "game.fact_hardness": "الصلابة {value}",
    "game.fact_unbreakable": "لا يمكن كسرها",
    "game.fact_tool": "الأداة المناسبة: {tool}",
    "game.fact_tier": "تحتاج أداة من المستوى {tier} أو أعلى لتسقط شيئاً",
    "game.fact_drops": "تُسقط: {items}",
    "game.fact_drops_nothing": "لا تُسقط شيئاً",
    "game.fact_light": "تُصدر ضوءاً بمستوى {value}",
    "game.fact_made_by_hand": "تُصنع باليد",
    "game.fact_made_at_table": "تُصنع على طاولة الصناعة",
    "game.fact_ingredients": "المكونات: {items}",
    "game.fact_makes": "تنتج {count} × {item}",
    "game.fact_smelts_into": "تُصهر إلى {item} في {seconds} ث",
    "game.fact_smelted_from": "تُصهر من {item}",
    "game.fact_used_in": "تُستخدم لصنع: {items}",
    "game.fact_material": "مادة للصناعة",
    "game.fact_fuel": "تشتعل وقوداً لمدة {seconds} ث",
    "game.fact_food": "تعيد {hunger} من الطعام",
    "game.fact_tool_stats":
      "{kind}، المستوى {tier}، المتانة {durability}، الضرر {damage}",
    "game.fact_health": "الصحة {value}",
    "game.fact_behaviour_passive": "مسالم، يهرب إذا أُصيب",
    "game.fact_behaviour_neutral": "مسالم ما لم تهاجمه",
    "game.fact_behaviour_hostile": "عدائي ليلاً وفي الظلام",
    "game.fact_damage": "ضرر الهجوم {value}",
    "game.fact_ranged": "يهاجم من مسافة تصل إلى {range} كتلة",
    "game.fact_burns": "يحترق تحت أشعة الشمس المباشرة",
    "game.fact_blast": "ينفجر قربك ويحفر حفرة صغيرة، وابتعادك يطفئ فتيله",
    "game.fact_found_in": "يوجد في: {places}",
    "game.fact_underground": "تحت الأرض",
    "game.anywhere": "في كل مكان",
    "game.tool_pickaxe": "معول",
    "game.tool_axe": "فأس",
    "game.tool_shovel": "مجرفة",
    "game.tool_hoe": "معزقة",
    "game.tool_sword": "سيف",
    "game.tool_shears": "مقص",
  };
for (const [i, t] of Object.entries(Ob)) Pe.set(i, t);
for (const [i, t] of Object.entries(kb)) Ie.set(i, t);
const Io = { en: Pe, ar: Ie },
  Fb = [
    { id: "en", label: "English" },
    { id: "ar", label: "العربية" },
  ];
function $t(i, t, e) {
  let n = Io[t]?.get(i);
  if ((n === void 0 && (n = Io.en.get(i)), n === void 0)) return i;
  if (e)
    for (const [s, r] of Object.entries(e))
      n = n.split(`{${s}}`).join(String(r));
  return n;
}
function Bb(i, t) {
  return $t(`block.${i}`, t);
}
function nn(i, t) {
  const e = Io[t]?.get(`item.${i}`);
  if (e !== void 0) return e;
  const n = Io.en.get(`item.${i}`);
  return n !== void 0 ? n : $t(`block.${i}`, t);
}
function Zd(i, t) {
  return $t(`creature.${i}`, t);
}
function zb(i, t) {
  return $t(`biome.${i}`, t);
}
function Hb(i) {
  return bb.has(i) ? "rtl" : "ltr";
}
let Wo = "en";
function Gb(i) {
  for (const t of i) {
    const e = t.toLowerCase().split("-")[0];
    if ($d.includes(e)) return e;
  }
  return "en";
}
function Vb(i) {
  return typeof i == "string" && $d.includes(i);
}
function gh(i, t = typeof document > "u" ? null : document.documentElement) {
  ((Wo = i), t && ((t.lang = i), (t.dir = Hb(i))));
}
function et(i, t) {
  return $t(i, Wo, t);
}
function Wb(i) {
  return nn(i, Wo);
}
function Xb(i) {
  return Zd(i, Wo);
}
const Yb = 0.006,
  ls = 56,
  qb = 220,
  _h = 10,
  $b = 350,
  vh = "bw-touch-styles",
  Kb = `
.bw-touch-root{position:absolute;inset:0;z-index:1;pointer-events:none;touch-action:none;-webkit-user-select:none;user-select:none}
.bw-look{position:absolute;inset:0;pointer-events:auto}
.bw-stick{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:${ls * 2}px;height:${ls * 2}px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);pointer-events:auto}
.bw-knob{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;background:rgba(255,255,255,.45)}
.bw-pad{position:absolute;right:calc(16px + env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom));display:grid;grid-template-columns:60px 68px;grid-template-rows:60px 68px;grid-template-areas:"a b" "s j";gap:8px;pointer-events:none;direction:ltr}
.bw-tbtn{width:56px;height:56px;border-radius:18px;border:1px solid rgba(255,255,255,.3);background:rgba(7,34,43,.55);color:#eef;font:600 12px/1 var(--ui-font);pointer-events:auto;touch-action:none;display:flex;align-items:center;justify-content:center;text-align:center;-webkit-tap-highlight-color:transparent}
.bw-tbtn:active{background:rgba(255,255,255,.28)}
.bw-tbtn.ico{background-repeat:no-repeat;background-position:center;background-size:36px 36px;image-rendering:pixelated}
.bw-tbtn.on{background-color:rgba(245,179,43,.6);border-color:#f5b32b}
.bw-tbtn.off{visibility:hidden}
.bw-pad .bw-tbtn{width:100%;height:100%}
.bw-pad .sprint,.bw-pad .fly{grid-area:a}
.bw-pad .down{grid-area:b}
.bw-pad .sneak{grid-area:s}
.bw-pad .jump{grid-area:j;background-size:44px 44px}
.bw-top{position:absolute;right:calc(14px + env(safe-area-inset-right));top:calc(10px + env(safe-area-inset-top));display:flex;gap:8px;pointer-events:none;direction:ltr}
.bw-top .bw-tbtn{width:44px;height:44px;background-size:28px 28px}
.bw-rotate{display:none;position:fixed;inset:0;z-index:50;pointer-events:auto;touch-action:manipulation;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#14100c;color:#fff;font:700 18px/1.4 var(--ui-font);text-align:center;padding:24px;text-shadow:2px 2px 0 #000}
.bw-rotate p{margin:0;font-weight:500;font-size:14px;opacity:.75;max-width:320px}
.bw-rotate .bw-btn{margin-top:10px;font-size:16px;padding:12px 22px}
.bw-rotate i{width:72px;height:72px;background-size:72px 72px;image-rendering:pixelated;animation:bw-turn 2.2s ease-in-out infinite}
@keyframes bw-turn{0%,25%{transform:rotate(0)}55%,100%{transform:rotate(-90deg)}}
@media (orientation:portrait){body.bw-mobile .bw-rotate{display:flex}}
.bw-touch .bw-bottom{bottom:calc(150px + env(safe-area-inset-bottom))}
@media (orientation:landscape){.bw-touch .bw-bottom{bottom:calc(6px + env(safe-area-inset-bottom))}}
.bw-touch .bw-hud{z-index:2}
.bw-touch .bw-hotbar{pointer-events:auto}
`;
function jb() {
  if (document.getElementById(vh)) return;
  const i = document.createElement("style");
  ((i.id = vh), (i.textContent = Kb + touchIconStyles()), document.head.append(i));
}
// Phones play in landscape: show a "turn your phone" screen in portrait, and try to
// lock the orientation (works in fullscreen on Android; iPhone relies on the screen).
let rotateEl = null;
function showRotateHint(root) {
  (jb(), document.body.classList.add("bw-mobile"));
  if (!rotateEl) {
    rotateEl = xi("div", "bw-rotate", root);
    (xi("i", "phone", rotateEl), xi("div", "t", rotateEl), xi("p", "", rotateEl));
    // With auto-rotate off the browser never turns, so offer to go fullscreen
    // and lock landscape from here (Android). If that is refused, say how to fix it.
    const btn = xi("button", "bw-btn primary", rotateEl);
    ((btn.type = "button"),
      btn.addEventListener("click", () => {
        lockLandscape().then((ok) => {
          window.setTimeout(() => {
            (!ok || window.matchMedia("(orientation: portrait)").matches) &&
              (rotateEl.querySelector("p").textContent = et("game.rotate_failed"));
          }, 800);
        });
      }));
  }
  ((rotateEl.querySelector(".t").textContent = et("game.rotate_title")),
    (rotateEl.querySelector("p").textContent = et("game.rotate_hint")),
    (rotateEl.querySelector("button").textContent = et("game.rotate_button")));
}
function hideRotateHint() {
  document.body.classList.remove("bw-mobile");
}
// Resolves true when the orientation lock was accepted.
function lockLandscape() {
  const lock = () =>
    screen.orientation?.lock
      ? screen.orientation.lock("landscape").then(
          () => !0,
          () => !1,
        )
      : Promise.resolve(!1);
  try {
    const el = document.documentElement;
    return !document.fullscreenElement && el.requestFullscreen
      ? el.requestFullscreen({ navigationUI: "hide" }).then(lock, lock)
      : lock();
  } catch {
    return Promise.resolve(!1);
  }
}
function xi(i, t, e, n = "") {
  const s = document.createElement(i);
  return ((s.className = t), n && (s.textContent = n), e.append(s), s);
}
function xh(i, t, e, n) {
  jb();
  const s = xi("div", "bw-touch-root hidden", i),
    r = xi("div", "bw-look", s),
    o = xi("div", "bw-stick", s),
    a = xi("div", "bw-knob", o),
    l = xi("div", "bw-top", s),
    c = xi("div", "bw-pad", s),
    u = [],
    h = (v, A, G) => {
      (v.addEventListener(A, G), u.push(() => v.removeEventListener(A, G)));
    };
  let d = null;
  const p = (v, A) => {
      const G = Math.hypot(v, A),
        B = G > ls ? ls / G : 1,
        X = v * B,
        q = A * B;
      ((a.style.transform = `translate(${X}px,${q}px)`),
        (t.analogStrafe = X / ls),
        (t.analogForward = -q / ls));
    },
    g = () => {
      const v = o.getBoundingClientRect();
      return { x: v.left + v.width / 2, y: v.top + v.height / 2 };
    };
  (h(o, "pointerdown", (v) => {
    (v.preventDefault(), (d = v.pointerId), o.setPointerCapture(v.pointerId));
    const A = g();
    p(v.clientX - A.x, v.clientY - A.y);
  }),
    h(o, "pointermove", (v) => {
      if (v.pointerId !== d) return;
      const A = g();
      p(v.clientX - A.x, v.clientY - A.y);
    }));
  const _ = (v) => {
    v.pointerId === d && ((d = null), p(0, 0));
  };
  (h(o, "pointerup", _), h(o, "pointercancel", _));
  const f = new Map();
  (h(r, "pointerdown", (v) => {
    (v.preventDefault(), r.setPointerCapture(v.pointerId));
    const A = {
      x: v.clientX,
      y: v.clientY,
      startX: v.clientX,
      startY: v.clientY,
      start: performance.now(),
      timer: 0,
      holding: !1,
    };
    ((A.timer = window.setTimeout(() => {
      Math.hypot(A.x - A.startX, A.y - A.startY) <= _h &&
        ((A.holding = !0), (t.attack = t.locked));
    }, $b)),
      f.set(v.pointerId, A));
  }),
    h(r, "pointermove", (v) => {
      const A = f.get(v.pointerId);
      A &&
        (Xd(t, v.clientX - A.x, v.clientY - A.y, Yb),
        (A.x = v.clientX),
        (A.y = v.clientY));
    }));
  const m = (v) => {
    const A = f.get(v.pointerId);
    if (!A) return;
    (f.delete(v.pointerId),
      window.clearTimeout(A.timer),
      A.holding && (t.attack = !1));
    const G = Math.hypot(v.clientX - A.startX, v.clientY - A.startY);
    !A.holding &&
      G <= _h &&
      performance.now() - A.start <= qb &&
      t.locked &&
      t.usePresses++;
  };
  (h(r, "pointerup", m), h(r, "pointercancel", m));
  const b = (v, A, G, B, icon) => {
      const X = xi("button", `bw-tbtn ${icon ? `ico ${icon}` : ""}`, v);
      return (
        (X.type = "button"),
        X.setAttribute("aria-label", A),
        (X.title = A),
        h(X, "pointerdown", (q) => {
          (q.preventDefault(),
            q.stopPropagation(),
            X.setPointerCapture(q.pointerId),
            G());
        }),
        B && (h(X, "pointerup", () => B()), h(X, "pointercancel", () => B())),
        X
      );
    },
    S = (v) => [() => t.held.add(v), () => t.held.delete(v)];
  (b(l, et("game.touch_pause"), () => n.onPause(), void 0, "pause"),
    b(l, et("game.touch_bag"), () => e.onToggleInventory?.(), void 0, "bag"));
  const [E, N] = S("Space");
  let C = null,
    R = null,
    U = null,
    D = null;
  const y = () => {
    (C?.classList.toggle("on", t.held.has("ShiftLeft")),
      U?.classList.toggle("on", t.sprintLatched),
      R?.classList.toggle("on", t.flying),
      D?.classList.toggle("off", !t.flying));
  };
  return (
    // Breaking and placing use the screen itself: hold to break, tap to place.
    n.canFly
      ? (R = b(
          c,
          et("game.touch_fly"),
          () => {
            (qd(t, "KeyF", !0, !1, performance.now(), e, { canFly: !0 }), y());
          },
          void 0,
          "fly",
        ))
      : (U = b(
          c,
          et("game.touch_sprint"),
          () => {
            ((t.sprintLatched = !t.sprintLatched), y());
          },
          void 0,
          "sprint",
        )),
    n.canFly && (D = b(c, et("game.touch_down"), ...S("ShiftRight"), "down")),
    (C = b(
      c,
      et("game.touch_sneak"),
      () => {
        (!t.held.has("ShiftLeft")
          ? t.held.add("ShiftLeft")
          : t.held.delete("ShiftLeft"),
          y());
      },
      void 0,
      "sneak",
    )),
    b(c, et("game.touch_jump"), () => (pressJump(t), E()), N, "jump"),
    {
      root: s,
      setVisible(v) {
        (s.classList.toggle("hidden", !v),
          document.body.classList.toggle("bw-touch", v),
          v && y());
      },
      detach() {
        for (const v of u) v();
        (s.remove(), document.body.classList.remove("bw-touch"));
      },
    }
  );
}
const Sh = {
  stone: { freq: 1700, q: 1.2, filter: "bandpass" },
  dirt: { freq: 520, q: 0.8, filter: "lowpass" },
  grass: { freq: 900, q: 0.7, filter: "bandpass" },
  sand: { freq: 3200, q: 0.6, filter: "highpass" },
  wood: { freq: 760, q: 3, filter: "bandpass" },
  plant: { freq: 4200, q: 0.8, filter: "bandpass" },
  glass: { freq: 3600, q: 8, filter: "bandpass" },
  metal: { freq: 2400, q: 12, filter: "bandpass" },
  wool: { freq: 380, q: 0.5, filter: "lowpass" },
  snow: { freq: 2600, q: 0.5, filter: "highpass" },
  liquid: { freq: 700, q: 2, filter: "lowpass" },
  gem: { freq: 3e3, q: 10, filter: "bandpass" },
};
function Ys(i, t, e, n = 0, s = 1) {
  const r = Sh[i] ?? Sh.stone;
  return {
    type: "noise",
    filter: r.filter,
    frequency: r.freq * s,
    q: r.q,
    duration: t,
    gain: e,
    delay: n,
  };
}
// Sound recipes, synthesised with Web Audio (no audio files, no music).
// Every call varies pitch, timing and loudness a little so repeated sounds
// do not feel mechanical. Materials get their own character: grains for
// grass/sand/snow, a click and thud for stone, a hollow knock for wood,
// ringing partials for glass/metal/gems, bubbles for liquids.
const sndRand = (a, b) => a + Math.random() * (b - a);
function sNoise(f, filter, q, dur, gain, delay = 0) {
  return { type: "noise", filter, frequency: f, q, duration: dur, gain, delay };
}
function sTone(wave, from, to, dur, gain, delay = 0) {
  return { type: "tone", wave, from, to, duration: dur, gain, delay };
}
const GRAINY = { grass: [3400, 0.9], plant: [4600, 0.8], sand: [5200, 0.6], snow: [3800, 0.5], dirt: [1500, 0.7] };
function materialHit(m, strength, p) {
  const out = [],
    g = strength;
  if (GRAINY[m]) {
    const [f, q] = GRAINY[m],
      n = Math.round(3 + strength * 6);
    for (let i = 0; i < n; i++)
      out.push(sNoise(f * p * sndRand(0.8, 1.25), "bandpass", q, sndRand(0.015, 0.035), g * sndRand(0.22, 0.45), sndRand(0, 0.025 + strength * 0.05)));
    m === "dirt" && out.push(sNoise(380 * p, "lowpass", 0.8, 0.07, g * 0.45));
    return out;
  }
  switch (m) {
    case "wood":
      return [
        sNoise(2200 * p, "bandpass", 1.5, 0.012, g * 0.35),
        sTone("sine", 230 * p, 190 * p, 0.09 + strength * 0.06, g * 0.32),
        sTone("triangle", 510 * p, 470 * p, 0.06, g * 0.14),
      ];
    case "glass":
      return [
        sNoise(5200 * p, "highpass", 0.7, 0.02, g * 0.25),
        sTone("sine", 2600 * p, 2550 * p, 0.12 + strength * 0.2, g * 0.12),
        sTone("sine", 3900 * p, 3850 * p, 0.09 + strength * 0.15, g * 0.08),
      ];
    case "metal":
    case "gem":
      return [
        sNoise(3000 * p, "bandpass", 4, 0.015, g * 0.3),
        sTone("sine", 1180 * p, 1170 * p, 0.14 + strength * 0.2, g * 0.12),
        sTone("sine", 1870 * p, 1860 * p, 0.1 + strength * 0.15, g * 0.08),
      ];
    case "wool":
      return [sNoise(420 * p, "lowpass", 0.5, 0.05 + strength * 0.05, g * 0.35)];
    case "liquid":
      return [
        sTone("sine", 320 * p, 640 * p, 0.07, g * 0.2),
        sTone("sine", 420 * p, 880 * p, 0.05, g * 0.14, sndRand(0.03, 0.08)),
      ];
    default:
      // stone and everything hard: a sharp click and a short low body.
      return [
        sNoise(2600 * p, "bandpass", 1.6, 0.012, g * 0.45),
        sNoise(900 * p, "bandpass", 1.1, 0.05 + strength * 0.05, g * 0.35),
        sNoise(240 * p, "lowpass", 0.7, 0.06, g * 0.3),
      ];
  }
}
function Zb(i, t = "stone") {
  const p = sndRand(0.9, 1.1);
  switch (i) {
    case "dig":
      return materialHit(t, 0.55, p);
    case "break":
      return [
        ...materialHit(t, 1, p),
        ...materialHit(t, 0.5, p * 0.8).map((x) => ({ ...x, delay: x.delay + 0.06 })),
      ];
    case "place":
      return [...materialHit(t, 0.7, p * 0.85), sTone("sine", 150 * p, 95 * p, 0.08, 0.22)];
    case "step":
      return materialHit(t, 0.35, p).map((x) => ({ ...x, gain: x.gain * 0.9 }));
    case "hurt":
      return [
        sTone("triangle", 300 * p, 150 * p, 0.17, 0.24),
        sTone("sine", 150 * p, 90 * p, 0.14, 0.2, 0.02),
        sNoise(700, "lowpass", 0.7, 0.1, 0.22),
      ];
    case "craft":
      return [
        sNoise(1800, "bandpass", 1.4, 0.03, 0.2),
        sTone("triangle", 660, 660, 0.08, 0.16, 0.02),
        sTone("triangle", 990, 990, 0.12, 0.14, 0.09),
      ];
    case "eat":
      return [0, 0.14, 0.28].map((d) =>
        sNoise(sndRand(1100, 1700), "bandpass", 1.4, sndRand(0.05, 0.08), sndRand(0.22, 0.32), d + sndRand(0, 0.02)),
      );
    case "pickup":
      return [sTone("sine", 780 * p, 1500 * p, 0.07, 0.16), sTone("sine", 1170 * p, 1900 * p, 0.05, 0.08, 0.03)];
    // Creatures: an occasional call, and a sharper version when hurt.
    case "mob_bird":
      return [0, sndRand(0.09, 0.14), sndRand(0.2, 0.28)].slice(0, Math.random() < 0.5 ? 2 : 3).map((d) =>
        sTone("sine", 2300 * p, 3300 * p, 0.06, 0.1, d),
      );
    case "mob_quadruped":
      return [sTone("sawtooth", 150 * p, 112 * p, 0.38, 0.06), sTone("triangle", 300 * p, 230 * p, 0.38, 0.08)];
    case "mob_crawler":
      return [sNoise(3400 * p, "highpass", 0.6, 0.5, 0.14), sNoise(1200 * p, "bandpass", 3, 0.3, 0.06, 0.1)];
    case "mob_biped":
      return [0, 0.06, 0.11, 0.19].map((d) => sNoise(2600 * p, "bandpass", 6, 0.03, 0.42, d + sndRand(0, 0.015)));
    case "mob_wisp":
      return [sTone("sine", 600 * p, 900 * p, 0.5, 0.07), sTone("sine", 900 * p, 1350 * p, 0.45, 0.05, 0.05)];
    case "fuse":
      return [sNoise(4200, "highpass", 0.7, 1.3, 0.2), sTone("sawtooth", 180, 420, 1.3, 0.03)];
    case "explode":
      return [
        sNoise(180, "lowpass", 0.7, 0.9, 0.9),
        sNoise(700 * p, "lowpass", 0.6, 0.35, 0.5),
        sTone("sine", 95 * p, 32, 0.6, 0.6),
      ];
    case "mob_hurt":
      return [sTone("triangle", 520 * p, 260 * p, 0.14, 0.2), sNoise(1500, "bandpass", 1, 0.08, 0.18)];
    default:
      return [];
  }
}
const Jb = 0.035;
class Qb {
  ctx = null;
  master = null;
  noiseBuffer = null;
  volume = 0.7;
  lastPlayed = new Map();
  setVolume(t) {
    ((this.volume = Math.max(0, Math.min(1, t))),
      this.master && (this.master.gain.value = this.volume));
  }
  get muted() {
    return this.volume <= 0;
  }
  unlock() {
    if (this.volume <= 0) return;
    const t = window.AudioContext ?? window.webkitAudioContext;
    if (t) {
      if (!this.ctx) {
        ((this.ctx = new t()),
          (this.master = this.ctx.createGain()),
          (this.master.gain.value = this.volume),
          this.master.connect(this.ctx.destination));
        const e = Math.floor(this.ctx.sampleRate * 0.5);
        this.noiseBuffer = this.ctx.createBuffer(1, e, this.ctx.sampleRate);
        const n = this.noiseBuffer.getChannelData(0);
        let s = 38177486;
        for (let r = 0; r < e; r++)
          ((s = (s * 1664525 + 1013904223) >>> 0), (n[r] = s / 2147483648 - 1));
      }
      this.ctx.state === "suspended" && this.ctx.resume();
    }
  }
  play(t, e = "stone", vol = 1) {
    const n = this.ctx,
      s = this.master;
    if (!n || !s || this.volume <= 0 || n.state !== "running" || vol <= 0.01) return;
    const r = `${t}:${e}`,
      o = n.currentTime;
    if (!(o - (this.lastPlayed.get(r) ?? -1) < Jb)) {
      this.lastPlayed.set(r, o);
      for (const a of Zb(t, e)) {
        const l = o + a.delay,
          c = n.createGain();
        if (
          (c.gain.setValueAtTime(1e-4, l),
          c.gain.exponentialRampToValueAtTime(Math.max(2e-4, a.gain * vol), l + 0.005),
          c.gain.exponentialRampToValueAtTime(1e-4, l + a.duration),
          c.connect(s),
          a.type === "noise" && this.noiseBuffer)
        ) {
          const u = n.createBufferSource();
          u.buffer = this.noiseBuffer;
          const h = n.createBiquadFilter();
          ((h.type = a.filter),
            (h.frequency.value = a.frequency),
            (h.Q.value = a.q),
            u.connect(h),
            h.connect(c),
            u.start(l, Math.random() * 0.3, a.duration + 0.02));
        } else if (a.type === "tone") {
          const u = n.createOscillator();
          ((u.type = a.wave),
            u.frequency.setValueAtTime(a.from, l),
            u.frequency.exponentialRampToValueAtTime(
              Math.max(1, a.to),
              l + a.duration,
            ),
            u.connect(c),
            u.start(l),
            u.stop(l + a.duration + 0.02));
        }
      }
    }
  }
}
const tE = 250,
  eE = 500;
class nE {
  raf = 0;
  last = 0;
  accumulator = 0;
  running = !1;
  frames = 0;
  windowStarted = 0;
  fpsValue = 0;
  tickMs;
  handlers;
  constructor(t, e) {
    ((this.tickMs = t), (this.handlers = e));
  }
  get fps() {
    return this.fpsValue;
  }
  get isRunning() {
    return this.running;
  }
  start() {
    this.running ||
      ((this.running = !0),
      (this.last = performance.now()),
      (this.windowStarted = this.last),
      (this.frames = 0),
      (this.accumulator = 0),
      (this.raf = requestAnimationFrame(this.step)));
  }
  stop() {
    this.running && ((this.running = !1), cancelAnimationFrame(this.raf));
  }
  step = (t) => {
    if (!this.running) return;
    const e = Math.min(t - this.last, tE);
    for (this.last = t, this.accumulator += e; this.accumulator >= this.tickMs;)
      (this.handlers.tick(), (this.accumulator -= this.tickMs));
    (this.handlers.render(),
      (this.frames += 1),
      t - this.windowStarted >= eE &&
        ((this.fpsValue = (this.frames * 1e3) / (t - this.windowStarted)),
        (this.frames = 0),
        (this.windowStarted = t)),
      (this.raf = requestAnimationFrame(this.step)));
  };
}
class iE {
  constructor(t = 60) {
    this.window = t;
  }
  samples = [];
  add(t) {
    !Number.isFinite(t) ||
      t < 0 ||
      (this.samples.push(t),
      this.samples.length > this.window && this.samples.shift());
  }
  get average() {
    return this.samples.length === 0
      ? 0
      : this.samples.reduce((t, e) => t + e, 0) / this.samples.length;
  }
  get worst() {
    return this.samples.length === 0 ? 0 : Math.max(...this.samples);
  }
}
function sE(i, t, e, n, s) {
  return [
    `Frame ${i.average.toFixed(1)} ms avg  ${i.worst.toFixed(1)} ms worst`,
    `Draw calls ${t.calls}  triangles ${t.triangles}`,
    `Geometries ${t.geometries}  textures ${t.textures}`,
    `Chunks +${e.loadedTotal} -${e.unloadedTotal}  entities ${n}  particles ${s}`,
  ];
}
class Mh {
  persistent = !1;
  data = new Map();
  async get(t) {
    return this.data.get(t) ?? null;
  }
  async put(t, e) {
    this.data.set(t, e);
  }
  async delete(t) {
    this.data.delete(t);
  }
  async keys() {
    return [...this.data.keys()];
  }
}
const rE = "blockworld",
  Jn = "saves";
function Ka(i) {
  return new Promise((t, e) => {
    ((i.onsuccess = () => t(i.result)),
      (i.onerror = () => e(i.error ?? new Error("IndexedDB request failed"))));
  });
}
class fc {
  constructor(t) {
    this.db = t;
  }
  persistent = !0;
  static open(t) {
    return new Promise((e, n) => {
      const s = t.open(rE, 1);
      ((s.onupgradeneeded = () => {
        s.result.objectStoreNames.contains(Jn) ||
          s.result.createObjectStore(Jn);
      }),
        (s.onsuccess = () => e(new fc(s.result))),
        (s.onerror = () => n(s.error ?? new Error("IndexedDB open failed"))),
        (s.onblocked = () => n(new Error("IndexedDB open blocked"))));
    });
  }
  async get(t) {
    const e = await Ka(
      this.db.transaction(Jn, "readonly").objectStore(Jn).get(t),
    );
    return typeof e == "string" ? e : null;
  }
  async put(t, e) {
    await Ka(this.db.transaction(Jn, "readwrite").objectStore(Jn).put(e, t));
  }
  async delete(t) {
    await Ka(this.db.transaction(Jn, "readwrite").objectStore(Jn).delete(t));
  }
  async keys() {
    return (await Ka(this.db.transaction(Jn, "readonly").objectStore(Jn).getAllKeys())).map(String);
  }
}
async function oE(i) {
  if (!i) return new Mh();
  try {
    return await fc.open(i);
  } catch {
    return new Mh();
  }
}
function aE() {
  return yd()
    .filter((i) => i.kind !== "block" || !ce(i.blockId).creativeHidden)
    .map((i) => i.id);
}
function lE() {
  const i = aE(),
    t = () => i.map((n) => ({ item: n, count: ur(n) })),
    e = {
      title: et("game.all_items"),
      slots: t(),
      accepts: () => !1,
      onChange: () => {
        const n = t();
        for (let s = 0; s < n.length; s++) e.slots[s] = n[s];
      },
    };
  return e;
}
const yh = "bw-ui-styles",
  cE = 1800,
  uE = `
.bw-hud{position:absolute;inset:0;pointer-events:none;font:13px/1.4 var(--ui-font);color:#e8eef4;--hud-scale:1}
.bw-crosshair{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;background:linear-gradient(#fff,#fff) center/2px 14px no-repeat,linear-gradient(#fff,#fff) center/14px 2px no-repeat;mix-blend-mode:difference}
.bw-progress{position:absolute;left:50%;top:calc(50% + 16px);width:44px;height:4px;margin-left:-22px;background:rgba(0,0,0,.45);border-radius:2px;overflow:hidden}
.bw-progress>i{display:block;height:100%;width:0;background:#f2f2f2}
.bw-bottom{position:absolute;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%) scale(var(--hud-scale));transform-origin:50% 100%;display:flex;flex-direction:column;align-items:center;gap:6px}
.bw-vitals{display:flex;justify-content:space-between;width:100%;direction:ltr;gap:12px}
.bw-vcol{display:flex;flex-direction:column;gap:2px;align-items:flex-start}
.bw-vcol.right{align-items:flex-end}
.bw-icons{display:flex;gap:0;height:18px}
.bw-vcol.right .bw-icons{flex-direction:row-reverse}
.bw-icons.off{visibility:hidden}
.bw-icon.air.empty{visibility:hidden}
.bw-icon{display:block;width:18px;height:18px;background-size:18px 18px;image-rendering:pixelated;filter:drop-shadow(0 1px 0 rgba(0,0,0,.35))}
.bw-icons.low .bw-icon:nth-child(odd){animation:bw-jitter .3s steps(2) infinite}
.bw-icons.low .bw-icon:nth-child(even){animation:bw-jitter .3s steps(2) infinite reverse}
.bw-icons.hurt .bw-icon{filter:brightness(1.9) drop-shadow(0 0 1px #fff)}
@keyframes bw-jitter{0%{transform:translateY(0)}50%{transform:translateY(-2px)}100%{transform:translateY(0)}}
.bw-itemname{min-height:18px;font-weight:700;font-size:14px;color:#fff;text-shadow:2px 2px 0 #3f3f3f;opacity:0;transition:opacity .25s}
.bw-itemname.show{opacity:1}
.bw-hotbar{display:flex;gap:0;padding:2px;background:rgba(20,20,20,.55);border:2px solid #111;box-shadow:inset 0 0 0 2px rgba(255,255,255,.12)}
.bw-hotbar .bw-slot{width:44px;height:44px;border-radius:0;background:rgba(139,139,139,.28);border:2px solid;border-color:#3a3a3a #9a9a9a #9a9a9a #3a3a3a}
.bw-hotbar .bw-slot.sel{border:3px solid #f4f4f4;outline:2px solid #111;outline-offset:-1px;background:rgba(255,255,255,.18);z-index:1}
.bw-hotbar .bw-slot img{left:4px;top:4px}
.bw-hotbar .bw-slot.sel img{left:3px;top:3px}
.bw-hotbar .bw-slot .n{font-family:monospace}
.bw-slot{position:relative;width:44px;height:44px;border-radius:6px;background:rgba(255,255,255,.06);border:2px solid transparent;box-sizing:border-box}
.bw-slot.sel{border-color:#f3f6f9;background:rgba(255,255,255,.16)}
.bw-slot img{position:absolute;left:4px;top:4px;width:32px;height:32px;image-rendering:pixelated}
.bw-slot .n{position:absolute;right:3px;bottom:1px;font-size:12px;font-weight:600;text-shadow:0 1px 2px #000,0 0 2px #000}
.bw-slot .d{position:absolute;left:5px;right:5px;bottom:3px;height:3px;background:#222}
.bw-slot .d>i{display:block;height:100%}
.bw-slot .k{position:absolute;left:3px;top:1px;font-size:10px;opacity:.55}
[dir=rtl] .bw-hotbar,[dir=rtl] .bw-grid,[dir=rtl] .bw-debug{direction:ltr}
.bw-debug{position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(10px + env(safe-area-inset-top));padding:8px 12px;white-space:pre;font:12px/1.5 ui-monospace,Consolas,monospace}
.bw-toast{position:absolute;left:50%;bottom:calc(120px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:6px 14px;border-radius:8px;background:rgba(12,16,22,.85);opacity:0;transition:opacity .2s}
.bw-toast.show{opacity:1}
.bw-screen{position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;background:rgba(5,8,12,.55);pointer-events:auto;touch-action:none}
.bw-inv{direction:ltr;text-align:left;background:#c6c6c6;color:#3f3f3f;border:2px solid #000;box-shadow:inset 3px 3px 0 #fff,inset -3px -3px 0 #555,0 6px 0 rgba(0,0,0,.35);padding:12px 14px}
.bw-inv .bw-slot{width:40px;height:40px;border-radius:0;background:#8b8b8b;border:2px solid;border-color:#373737 #fff #fff #373737}
.bw-inv .bw-slot img{left:2px;top:2px;width:32px;height:32px}
.bw-inv .bw-slot .n{right:1px;bottom:-1px;color:#fff;font-family:monospace;font-size:13px;text-shadow:2px 2px 0 #3f3f3f}
.bw-inv .bw-slot .k{display:none}
.bw-inv .bw-slot.out{width:52px;height:52px}
.bw-inv .bw-slot.out img{left:8px;top:8px}
.bw-inv .bw-slot:hover{background:#a8a8a8}
.bw-inv .bw-grid{gap:0;grid-template-columns:repeat(var(--cols),max-content)}
.bw-inv-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.bw-inv h2{margin:0;font-size:15px;font-weight:700;color:#3f3f3f}
.bw-inv-close{width:26px;height:26px;padding:0;border:2px solid #000;background:#8b8b8b;color:#fff;font:700 18px/1 sans-serif;box-shadow:inset 2px 2px 0 #bbb,inset -2px -2px 0 #555;cursor:pointer}
.bw-inv .bw-inv-label{text-align:left}
.bw-inv-label{font-size:13px;font-weight:700;color:#3f3f3f;margin:4px 0 3px}
.bw-inv-top{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;margin-bottom:6px}
.bw-inv-extra.armor{order:0}
.bw-inv-figure{order:1;width:104px;height:160px;background:#000;border:2px solid;border-color:#373737 #fff #fff #373737;display:flex;align-items:center;justify-content:center}
.bw-inv-figure img{height:144px;image-rendering:pixelated}
.bw-inv-craft{order:2;align-self:center;display:flex;flex-direction:column;align-items:flex-start}
.bw-inv-craft .bw-inv-label{margin:0 0 4px}
.bw-inv-craftrow{display:flex;align-items:center;gap:12px}
.bw-inv-arrow{display:block;width:36px;height:36px;background-size:36px 36px;image-rendering:pixelated}
.bw-inv-status{display:block;font-size:12px;margin-top:4px}
.bw-inv-list .bw-grid{max-height:200px;overflow-y:auto;overflow-x:hidden}
.bw-tip{position:fixed;z-index:12;pointer-events:none;padding:4px 8px;background:rgba(16,0,16,.94);border:2px solid #2a0a5e;outline:1px solid #100010;color:#fff;font-size:14px;font-weight:600;text-shadow:2px 2px 0 #3f3f3f;white-space:nowrap}
@media (max-height:500px){.bw-inv{padding:8px 10px}.bw-inv .bw-slot{width:30px;height:30px}.bw-inv .bw-slot img{left:1px;top:1px;width:24px;height:24px}.bw-inv .bw-slot.out{width:40px;height:40px}.bw-inv .bw-slot.out img{left:6px;top:6px}.bw-inv-figure{width:70px;height:120px}.bw-inv-figure img{height:104px}.bw-inv-label{margin:2px 0}.bw-inv-list .bw-grid{max-height:120px}.bw-inv .bw-sep{height:4px}}
.bw-window{padding:16px 18px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box}
.bw-window h2{margin:0 0 10px;font-size:16px;font-weight:600}
.bw-grid{display:grid;gap:4px;grid-template-columns:repeat(var(--cols),44px)}
.bw-row{display:flex;gap:18px;align-items:center;margin-bottom:12px;flex-wrap:wrap}
.bw-arrow{font-size:22px;opacity:.7}
.bw-sep{height:10px}
.bw-cursor{position:fixed;width:32px;height:32px;pointer-events:none;z-index:10;transform:translate(-16px,-16px)}
.bw-cursor img{width:32px;height:32px;image-rendering:pixelated}
.bw-cursor .n{position:absolute;right:-4px;bottom:-4px;font-size:12px;font-weight:600;text-shadow:0 1px 2px #000}
.bw-menu{display:flex;flex-direction:column;gap:10px;min-width:min(260px,calc(100vw - 32px));max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;padding:20px 24px;text-align:center}
.bw-menu h1{margin:0 0 4px;font-size:22px;text-shadow:2px 2px 0 #3f3f3f}
.bw-logo{display:none;width:100%;margin:0 auto 18px;image-rendering:pixelated;filter:drop-shadow(0 4px 0 rgba(0,0,0,.35))}
.bw-title{background:radial-gradient(ellipse at center,rgba(0,0,0,0) 30%,rgba(0,0,0,.55) 100%)}
.bw-title .bw-logo{display:block}
.bw-title h1{display:none}
.bw-title .bw-panel.bw-menu{background:none;border:0;box-shadow:none;width:min(520px,calc(100vw - 32px));overflow:visible}
.bw-title .bw-menu .bw-btn{margin:0 40px}
.bw-title .bw-menu p{position:fixed;left:calc(8px + env(safe-area-inset-left));bottom:calc(6px + env(safe-area-inset-bottom));text-align:left;font-size:12px;opacity:.85;text-shadow:1px 1px 0 #000;max-width:60vw}
.bw-death .bw-panel.bw-menu{background:none;border:0;box-shadow:none}
.bw-create{width:min(440px,calc(100vw - 32px))}
.bw-create-label{font-size:13px;font-weight:700;opacity:.85;margin-top:4px;text-align:start}
.bw-create-row{display:flex;gap:6px;flex-wrap:wrap}
.bw-create-row .bw-btn{flex:1 1 0;min-width:0;padding:8px 6px;font-size:14px}
.bw-create-seed{font:inherit;font-size:15px;padding:9px 10px;background:#000;color:#fff;border:2px solid #a0a0a0;outline:none;direction:ltr}
.bw-create-seed:focus{border-color:#fff}
.bw-worlds{display:flex;flex-direction:column;gap:6px;max-height:calc(100vh - 220px);overflow-y:auto}
.bw-world-row{display:flex;gap:6px;align-items:center;background:rgba(0,0,0,.25);padding:6px}
.bw-world-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;text-align:start}
.bw-world-info b{font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bw-world-info span{font-size:12px;opacity:.7}
.bw-world-info em{font-size:11px;color:#9be37a;font-style:normal}
.bw-world-row .bw-btn{padding:6px 10px;font-size:13px;min-width:0}
.bw-ach-mark{color:#f2c744;font-size:20px;width:24px;text-align:center}
.bw-world-row .bw-btn:disabled{opacity:.4;pointer-events:none}
.bw-death h1{font-size:42px;text-shadow:3px 3px 0 #3f3f3f}
.bw-menu p{margin:0;font-size:13px;opacity:.8;white-space:pre-line}
.bw-menu .bw-btn{min-height:44px}
@media (max-height:500px){.bw-menu{padding:12px 18px;gap:6px}.bw-menu h1{font-size:18px}.bw-menu .bw-btn{min-height:36px}.bw-title .bw-panel.bw-menu{width:min(400px,calc(100vw - 32px))}.bw-logo{margin-bottom:6px}.bw-death h1{font-size:30px}}
@media (max-width:520px){
.bw-window{padding:10px;max-width:calc(100vw - 16px)}
.bw-window .bw-grid{grid-template-columns:repeat(var(--cols),32px);gap:2px}
.bw-window .bw-slot{width:32px;height:32px}
.bw-window .bw-slot img{left:2px;top:2px;width:24px;height:24px}
.bw-row{gap:10px}
}
/* King Craft look: deep teal surfaces, gold accents, rounded shapes. */
.bw-crosshair{width:10px;height:10px;margin:-5px 0 0 -5px;box-sizing:border-box;border:2px solid #fff;border-radius:50%;background:none;box-shadow:0 0 0 1px rgba(0,0,0,.35)}
.bw-progress>i{background:#f5b32b}
.bw-vitals{align-items:flex-end;margin-bottom:4px}
.bw-vcol{gap:4px}
.bw-icons{position:relative;height:10px;margin:0 0 0 18px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}
.bw-vcol.right .bw-icons{margin:0 18px 0 0}
.bw-icons::before{content:"";position:absolute;left:-18px;top:-1px;width:12px;height:12px;border-radius:4px;transform:rotate(45deg)}
.bw-vcol.right .bw-icons::before{left:auto;right:-18px}
.bw-icons.food::before{border-radius:50%}
.bw-icons.armor::before{border-radius:2px 2px 6px 6px;transform:none}
.bw-icons.air::before{border-radius:50% 50% 50% 0;transform:rotate(-45deg)}
.bw-icon{width:16px;height:10px;filter:none}
.bw-vcol:not(.right) .bw-icon:first-child,.bw-vcol.right .bw-icon:last-child{border-radius:5px 0 0 5px}
.bw-vcol:not(.right) .bw-icon:last-child,.bw-vcol.right .bw-icon:first-child{border-radius:0 5px 5px 0}
.bw-icons.low .bw-icon:nth-child(n){animation:bw-pulse .7s ease-in-out infinite alternate}
.bw-icons.hurt .bw-icon{filter:brightness(1.6)}
@keyframes bw-pulse{to{opacity:.45}}
.bw-itemname{text-shadow:0 1px 3px #000}
.bw-hotbar{gap:5px;padding:6px;background:rgba(7,34,43,.72);border:0;border-radius:16px;box-shadow:none}
.bw-hotbar .bw-slot{border:2px solid transparent;border-radius:11px;background:rgba(255,255,255,.1)}
.bw-hotbar .bw-slot.sel{border:2px solid #f5b32b;outline:0;background:rgba(245,179,43,.24)}
.bw-hotbar .bw-slot.sel img{left:4px;top:4px}
.bw-hotbar .bw-slot .n{font-family:inherit}
.bw-slot .d{border-radius:2px;overflow:hidden}
.bw-toast{background:rgba(7,34,43,.9);border-radius:12px}
.bw-inv{background:#0b2f3a;color:#dbe7ea;border:0;border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.45);padding:16px 18px}
.bw-inv h2,.bw-inv-label{color:#dbe7ea}
.bw-inv .bw-grid{gap:4px}
.bw-inv .bw-slot{border:2px solid transparent;border-radius:9px;background:#174553}
.bw-inv .bw-slot:hover{background:#22606f;border-color:#f5b32b}
.bw-inv .bw-slot .n{font-family:inherit;text-shadow:0 1px 2px #000}
.bw-inv-close{border:0;border-radius:50%;background:#174553;box-shadow:none}
.bw-inv-figure{background:#07222b;border:0;border-radius:14px}
.bw-tip{background:#07222b;border:1px solid #f5b32b;outline:0;border-radius:8px;text-shadow:none}
.bw-menu h1{text-shadow:none;color:#f5b32b}
.bw-logo{width:min(400px,82%);margin:0 auto 10px;image-rendering:auto;filter:drop-shadow(0 6px 18px rgba(0,0,0,.45))}
.bw-title{background:linear-gradient(90deg,rgba(7,34,43,.25),rgba(7,34,43,.72) 50%,rgba(7,34,43,.25))}
.bw-create-seed{background:#07222b;border:2px solid #2a6170;border-radius:12px}
.bw-create-seed:focus{border-color:#f5b32b}
.bw-world-row{background:rgba(255,255,255,.06);border-radius:12px;padding:8px 10px}
.bw-world-info em{color:#4fe3f5}
.bw-death h1{text-shadow:0 3px 14px rgba(0,0,0,.6);color:#fff}
@media (max-height:500px){.bw-logo{width:min(230px,60%);margin-bottom:2px}.bw-inv{padding:9px 12px;border-radius:16px}.bw-inv .bw-grid{gap:2px}}
`;
function Cs() {
  if (document.getElementById(yh)) return;
  const i = document.createElement("style");
  ((i.id = yh), (i.textContent = uE), document.head.append(i));
}
function rt(i, t = "", e) {
  const n = document.createElement(i);
  return (t && (n.className = t), e?.append(n), n);
}
function zl(i, t, e) {
  if ((i.replaceChildren(), delete i.dataset.name, !t)) return;
  const n = rt("img", "", i);
  ((n.src = e.urlFor(t.item)),
    (n.alt = t.item),
    (n.draggable = !1),
    (i.dataset.name = Wb(t.item)),
    t.count > 1 && (rt("span", "n", i).textContent = String(t.count)));
  const s = Ss(t.item);
  if (s > 0 && t.durability !== void 0 && t.durability < s) {
    const r = t.durability / s,
      o = rt("i", "", rt("span", "d", i));
    ((o.style.width = `${Math.round(r * 100)}%`),
      (o.style.background = `hsl(${Math.round(r * 120)},80%,50%)`));
  }
}
function Hl(i) {
  return i ? `${i.item}:${i.count}:${i.durability ?? ""}` : "-";
}
// Pixel icons of the touch buttons. Each grid row is 9 chars;
// "." is transparent, other chars index the palette.
const HUD_PALETTE = {
  K: "#1b1414", R: "#e0262b", D: "#8f1015", W: "#ffffff", E: "#3a3232",
  M: "#c4622d", N: "#7d3a17", H: "#f2a46a", O: "#e8e2cf", A: "#c9cdd2",
  G: "#868c94", B: "#3f8fe0", L: "#b9dcff", S: "#8b8b8b",
};
function hudIconUrl(grid) {
  const c = document.createElement("canvas");
  c.width = 9;
  c.height = 9;
  const g = c.getContext("2d");
  grid.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === ".") return;
      g.fillStyle = HUD_PALETTE[ch];
      g.fillRect(x, y, 1, 1);
    }),
  );
  return `url(${c.toDataURL()})`;
}
// Touch button icons, 9x9, white with a dark outline.
const TOUCH_ICONS = {
  jump: ["....K....", "...KWK...", "..KWWWK..", ".KWWWWWK.", "KKKWWWKKK", "..KWWWK..", "..KWWWK..", "..KWWWK..", "..KKKKK.."],
  sneak: [".........", "KK.....KK", "KWK...KWK", ".KWK.KWK.", "..KWKWK..", "KK.KWK.KK", "KWK.K.KWK", ".KWK.KWK.", "..KWKWK.."],
  down: ["..KKKKK..", "..KWWWK..", "KKKWWWKKK", ".KWWWWWK.", "..KWWWK..", "...KWK...", "....K....", "KKKKKKKKK", "KWWWWWWWK"],
  sprint: [".KK..KK..", ".KWK.KWK.", "..KWK.KWK", "...KWK.KW", "...KWK.KW", "..KWK.KWK", ".KWK.KWK.", ".KK..KK..", "........."],
  fly: ["KKKK.....", "KWWWKK...", ".KWWWWKK.", "..KWWWWWK", "KKKWWWWWK", "KWWWWWWK.", ".KWWWWK..", "..KKKK...", "........."],
  pause: ["KKKK.KKKK", "KWWK.KWWK", "KWWK.KWWK", "KWWK.KWWK", "KWWK.KWWK", "KWWK.KWWK", "KWWK.KWWK", "KWWK.KWWK", "KKKK.KKKK"],
  bag: ["...KKK...", "..K...K..", "KKKKKKKKK", "KMMMMMMMK", "KMMMKMMMK", "KNNKWKNNK", "KMMMKMMMK", "KMMMMMMMK", "KKKKKKKKK"],
  arrow: [".........", "....S....", "....SS...", "SSSSSSS..", "SSSSSSSS.", "SSSSSSS..", "....SS...", "....S....", "........."],
  phone: [".KKKKKKK.", ".KWWWWWK.", ".KWBBBWK.", ".KWBBBWK.", ".KWBBBWK.", ".KWBBBWK.", ".KWWWWWK.", ".KWWKWWK.", ".KKKKKKK."],
};
let touchIconCss = null;
function touchIconStyles() {
  if (touchIconCss) return touchIconCss;
  return (touchIconCss = Object.entries(TOUCH_ICONS)
    .map(([name, grid]) => `.bw-tbtn.${name},.bw-rotate i.${name},.bw-inv-arrow.${name}{background-image:${hudIconUrl(grid)}}`)
    .join("\n"));
}
let figureUrl = null;
function playerFigure() {
  if (figureUrl) return figureUrl;
  const c = document.createElement("canvas");
  ((c.width = 16), (c.height = 32));
  const g = c.getContext("2d"),
    box = (x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
  // An original little king: gold crown, black hair and beard, red robe, gold belt.
  (box(4, 0, 8, 8, "#d8a57a"), box(4, 0, 8, 2, "#1d1a1a"), box(4, 2, 1, 3, "#1d1a1a"), box(11, 2, 1, 3, "#1d1a1a"),
    box(4, 6, 8, 2, "#1d1a1a"), box(6, 6, 4, 1, "#d8a57a"),
    box(6, 3, 1, 1, "#fff"), box(7, 3, 1, 1, "#3b2a1a"), box(9, 3, 1, 1, "#3b2a1a"), box(10, 3, 1, 1, "#fff"),
    box(4, 0, 8, 1, "#e6b93c"), box(4, 0, 1, 2, "#e6b93c"), box(7, 0, 2, 2, "#e6b93c"), box(11, 0, 1, 2, "#e6b93c"), box(7, 1, 1, 1, "#d23b32"),
    box(4, 8, 8, 12, "#a8262c"), box(7, 8, 2, 12, "#f1e7d0"), box(0, 8, 4, 12, "#a8262c"), box(12, 8, 4, 12, "#a8262c"),
    box(0, 8, 4, 2, "#f1e7d0"), box(12, 8, 4, 2, "#f1e7d0"),
    box(0, 17, 4, 3, "#d8a57a"), box(12, 17, 4, 3, "#d8a57a"),
    box(4, 18, 8, 2, "#e6b93c"),
    box(4, 20, 8, 9, "#4a3426"), box(7, 22, 2, 7, "#3a281c"),
    box(4, 29, 8, 3, "#1f1f1f"));
  return (figureUrl = c.toDataURL());
}
let hudIconCss = null;
// Health, food, armour and air: ten segments each that read as one bar.
const HUD_BARS = { heart: "#e0426a", food: "#f5b32b", armor: "#9db4bb", air: "#4fe3f5" };
function hudIconStyles() {
  if (hudIconCss) return hudIconCss;
  const empty = "rgba(4,20,26,.72)",
    out = [];
  for (const [name, color] of Object.entries(HUD_BARS))
    out.push(
      `.bw-icon.${name}.full{background:${color}}`,
      `.bw-icon.${name}.half{background:linear-gradient(90deg,${color} 50%,${empty} 50%)}`,
      `.bw-vcol.right .bw-icon.${name}.half{background:linear-gradient(270deg,${color} 50%,${empty} 50%)}`,
      `.bw-icon.${name}.empty{background:${empty}}`,
      `.bw-icons.${name}::before{background:${color}}`,
    );
  return (hudIconCss = out.join("\n"));
}
class hE {
  constructor(t, e) {
    ((this.icons = e),
      Cs(),
      (this.root = rt("div", "bw-hud", t)),
      (this.crosshair = rt("div", "bw-crosshair hidden", this.root)),
      (this.progress = rt("div", "bw-progress hidden", this.root)),
      (this.progressFill = rt("i", "", this.progress)));
    if (!document.getElementById("bw-hud-icons")) {
      const st = document.createElement("style");
      ((st.id = "bw-hud-icons"),
        (st.textContent = hudIconStyles()),
        document.head.append(st));
    }
    const n = rt("div", "bw-bottom", this.root);
    this.itemName = rt("div", "bw-itemname", n);
    this.vitals = rt("div", "bw-vitals", n);
    // Left column: armor over hearts. Right column: air over food (fills from the right).
    const left = rt("div", "bw-vcol", this.vitals),
      right = rt("div", "bw-vcol right", this.vitals),
      row = (parent, name) => {
        const el = rt("div", `bw-icons ${name}`, parent),
          icons = [];
        for (let c = 0; c < 10; c++) icons.push(rt("i", `bw-icon ${name} empty`, el));
        return { el, icons };
      };
    this.rows = {
      armor: row(left, "armor"),
      health: row(left, "heart"),
      air: row(right, "air"),
      hunger: row(right, "food"),
    };
    ((this.lastHealth = -1), (this.hurtTimer = 0), this.relabel());
    const l = rt("div", "bw-hotbar", n);
    for (let c = 0; c < ke; c++) {
      const u = rt("div", "bw-slot", l);
      this.slots.push(u);
    }
    ((this.debug = rt("div", "bw-panel bw-debug hidden", this.root)),
      (this.toastEl = rt("div", "bw-toast", this.root)));
  }
  root;
  crosshair;
  progress;
  progressFill;
  vitals;
  rows;
  itemName;
  itemNameTimer = 0;
  lastSelected = -1;
  lastHealth;
  hurtTimer;
  slots = [];
  debug;
  toastEl;
  hotbarKey = "";
  toastTimer = 0;
  enableHotbarTaps(t) {
    this.slots.forEach((e, n) => {
      e.addEventListener("pointerdown", (s) => {
        (s.preventDefault(), t(n));
      });
    });
  }
  setPlaying(t) {
    (this.crosshair.classList.toggle("hidden", !t),
      t || this.setMiningProgress(0));
  }
  setHotbar(t, e) {
    const n = `${e}|${t.slice(0, ke).map(Hl).join(",")}`;
    if (n !== this.hotbarKey) {
      this.hotbarKey = n;
      for (let s = 0; s < ke; s++) {
        const r = this.slots[s];
        (zl(r, t[s] ?? null, this.icons),
          (rt("span", "k", r).textContent = String(s + 1)),
          r.classList.toggle("sel", s === e));
      }
      // Show the held item's name for a moment when the selection changes.
      const held = t[e] ?? null;
      if (e !== this.lastSelected && this.lastSelected !== -1 && held) {
        ((this.itemName.textContent = Wb(held.item)),
          this.itemName.classList.add("show"),
          window.clearTimeout(this.itemNameTimer),
          (this.itemNameTimer = window.setTimeout(
            () => this.itemName.classList.remove("show"),
            1600,
          )));
      }
      this.lastSelected = e;
    }
  }
  setVitals(t) {
    if ((this.vitals.classList.toggle("hidden", t === null), !t)) return;
    // Ten icons per row; each icon is worth two points (half icons for odd values).
    const fill = (row, value, max) => {
      const halves = Math.max(0, Math.min(20, Math.round((value / max) * 20)));
      row.icons.forEach((icon, i) => {
        const mode = halves >= i * 2 + 2 ? "full" : halves === i * 2 + 1 ? "half" : "empty";
        icon.dataset.mode !== mode &&
          ((icon.dataset.mode = mode),
          icon.classList.remove("full", "half", "empty"),
          icon.classList.add(mode));
      });
    };
    (fill(this.rows.health, t.health, t.maxHealth),
      fill(this.rows.hunger, t.hunger, t.maxHunger),
      fill(this.rows.air, t.air, t.maxAir),
      fill(this.rows.armor, t.armor ?? 0, 20),
      this.rows.air.el.classList.toggle("off", !t.showAir),
      this.rows.armor.el.classList.toggle("off", !(t.armor > 0)),
      this.rows.health.el.classList.toggle("low", t.health <= 4),
      this.rows.hunger.el.classList.toggle("low", t.hunger <= 6));
    // Flash the hearts when the player takes damage.
    (this.lastHealth >= 0 &&
      t.health < this.lastHealth &&
      (this.rows.health.el.classList.add("hurt"),
      window.clearTimeout(this.hurtTimer),
      (this.hurtTimer = window.setTimeout(
        () => this.rows.health.el.classList.remove("hurt"),
        350,
      ))),
      (this.lastHealth = t.health));
  }
  relabel() {
    ((this.rows.health.el.title = et("ui.health")),
      (this.rows.hunger.el.title = et("game.food")),
      (this.rows.air.el.title = et("game.air")));
  }
  setMiningProgress(t) {
    const e = t > 0 && t < 1;
    (this.progress.classList.toggle("hidden", !e),
      e && (this.progressFill.style.width = `${Math.round(t * 100)}%`));
  }
  toggleDebug() {
    this.debug.classList.toggle("hidden");
  }
  get debugVisible() {
    return !this.debug.classList.contains("hidden");
  }
  setDebug(t) {
    this.debug.textContent = t.join(`
`);
  }
  toast(t) {
    ((this.toastEl.textContent = t),
      this.toastEl.classList.add("show"),
      window.clearTimeout(this.toastTimer),
      (this.toastTimer = window.setTimeout(
        () => this.toastEl.classList.remove("show"),
        cE,
      )));
  }
}
const dE = {
  mob: "game.death_mob",
  fall: "game.death_fall",
  drown: "game.death_drown",
  starve: "game.death_starve",
  void: "game.death_void",
};
class fE {
  root;
  cause;
  titleEl;
  itemsEl;
  respawnBtn;
  constructor(t, e) {
    (Cs(),
      (this.root = rt("div", "bw-screen bw-death hidden", t)),
      (this.root.style.background =
        "linear-gradient(rgba(120,10,10,.35),rgba(80,0,0,.75))"));
    const n = rt("div", "bw-panel bw-menu", this.root);
    ((this.titleEl = rt("h1", "", n)),
      (this.titleEl.textContent = et("ui.death_title")),
      (this.cause = rt("p", "", n)),
      (this.itemsEl = rt("p", "", n)),
      (this.itemsEl.textContent = et("game.death_items")));
    const s = rt("button", "bw-btn primary", n);
    ((s.type = "button"),
      (s.textContent = et("ui.respawn")),
      s.addEventListener("click", e),
      (this.respawnBtn = s));
  }
  relabel() {
    ((this.titleEl.textContent = et("ui.death_title")),
      (this.itemsEl.textContent = et("game.death_items")),
      (this.respawnBtn.textContent = et("ui.respawn")));
  }
  get isVisible() {
    return !this.root.classList.contains("hidden");
  }
  show(t) {
    ((this.cause.textContent = t ? et(dE[t]) : ""),
      this.root.classList.remove("hidden"));
  }
  hide() {
    this.root.classList.add("hidden");
  }
}
const Jr = 32,
  pE = { 1: "#a8793f", 2: "#8d8f93", 3: "#cfc8bd", 4: "#e6b93c", 5: "#4fd2c4" },
  mE = [
    ["ferrite", "#cfc8bd"],
    ["copper", "#d0814a"],
    ["aurum", "#e6b93c"],
    ["aetherite", "#4fd2c4"],
    ["ember", "#e2553a"],
    ["coal", "#2c2c30"],
    ["charcoal", "#3a3330"],
    ["clay", "#a9b0bd"],
    ["brick", "#a5533a"],
    ["bone", "#e8e2cf"],
    ["leather", "#8a5a34"],
    ["string", "#eeeeee"],
    ["feather", "#f4f4f0"],
    ["wheat", "#d9bf55"],
    ["seeds", "#7aa83f"],
    ["apple", "#d23b32"],
    ["bread", "#c48a43"],
    ["dewberry", "#6a4fc2"],
    ["meat", "#c25a4f"],
    ["stone", "#8d8f93"],
    ["stick", "#8a6236"],
    ["bucket", "#b9bec6"],
  ];
function Qt(i, t, e, n, s, r) {
  ((i.fillStyle = r), i.fillRect(t * 2, e * 2, n * 2, s * 2));
}
function qe(i, t) {
  const e = Number.parseInt(i.slice(1), 16),
    n = Math.min(255, Math.round(((e >> 16) & 255) * t)),
    s = Math.min(255, Math.round(((e >> 8) & 255) * t)),
    r = Math.min(255, Math.round((e & 255) * t));
  return `rgb(${n},${s},${r})`;
}
function js(i, t) {
  for (let e = t; e < 14; e++) Qt(i, 14 - e, e + 1, 2, 1, "#7a5430");
}
const gE = {
  pickaxe: (i, t) => {
    js(i, 3);
    for (let e = 0; e < 9; e++)
      Qt(i, 4 + e, 2 + Math.abs(4 - e) * 0.5, 1, 2, t);
    Qt(i, 9, 3, 3, 2, qe(t, 0.8));
  },
  axe: (i, t) => {
    (js(i, 3), Qt(i, 6, 1, 5, 5, t), Qt(i, 5, 2, 2, 3, qe(t, 1.15)));
  },
  shovel: (i, t) => {
    (js(i, 5), Qt(i, 9, 1, 5, 5, t), Qt(i, 10, 2, 3, 3, qe(t, 1.15)));
  },
  hoe: (i, t) => {
    (js(i, 3), Qt(i, 6, 2, 6, 2, t), Qt(i, 6, 4, 2, 2, qe(t, 0.8)));
  },
  sword: (i, t) => {
    for (let e = 0; e < 10; e++)
      Qt(i, 4 + e, 11 - e, 2, 2, e < 2 ? "#7a5430" : t);
    Qt(i, 3, 9, 5, 2, qe(t, 0.7));
  },
  shears: (i, t) => {
    (Qt(i, 3, 3, 4, 8, t),
      Qt(i, 9, 3, 4, 8, qe(t, 0.85)),
      Qt(i, 3, 11, 4, 3, "#a03a32"),
      Qt(i, 9, 11, 4, 3, "#a03a32"));
  },
};
function _E(i) {
  for (const [e, n] of mE) if (i.includes(e)) return n;
  return `hsl(${iS(i.length * 131 + i.charCodeAt(0) * 7 + i.charCodeAt(i.length - 1)) % 360},45%,55%)`;
}
function vE(i, t) {
  const e = _E(t),
    n = Ri(t);
  if (t === "stick") {
    js(i, 1);
    return;
  }
  if (t.endsWith("bucket")) {
    (Qt(i, 3, 4, 10, 9, e),
      Qt(i, 4, 12, 8, 2, qe(e, 0.8)),
      t === "water_bucket" && Qt(i, 4, 5, 8, 3, "#3a74d0"));
    return;
  }
  if (t.endsWith("_ingot") || t === "brick") {
    (Qt(i, 2, 6, 12, 5, e),
      Qt(i, 3, 5, 10, 1, qe(e, 1.2)),
      Qt(i, 2, 10, 12, 1, qe(e, 0.7)));
    return;
  }
  if (t.endsWith("_gem") || t.endsWith("_dust")) {
    for (let s = 0; s < 6; s++) Qt(i, 8 - s, 3 + s, s * 2, 1, e);
    for (let s = 0; s < 6; s++) Qt(i, 3 + s, 9 + s, 10 - s * 2, 1, qe(e, 0.75));
    return;
  }
  if (t === "seeds") {
    for (const [s, r] of [
      [4, 5],
      [9, 4],
      [6, 9],
      [11, 9],
      [8, 12],
    ])
      Qt(i, s, r, 2, 2, e);
    return;
  }
  if (t === "wheat") {
    for (let s = 0; s < 3; s++)
      Qt(i, 4 + s * 3, 2, 2, 12, s === 1 ? e : qe(e, 0.85));
    return;
  }
  if (n?.kind === "food") {
    (Qt(i, 4, 4, 8, 9, e),
      Qt(i, 3, 6, 10, 5, e),
      Qt(i, 5, 5, 3, 2, qe(e, 1.3)));
    return;
  }
  (Qt(i, 3, 4, 10, 9, e),
    Qt(i, 4, 3, 8, 11, e),
    Qt(i, 5, 5, 3, 2, qe(e, 1.25)),
    Qt(i, 4, 11, 8, 2, qe(e, 0.7)));
}
class xE {
  constructor(t) {
    this.atlas = t;
  }
  canvases = new Map();
  urls = new Map();
  canvasFor(t) {
    const e = this.canvases.get(t);
    if (e) return e;
    const n = document.createElement("canvas");
    ((n.width = Jr), (n.height = Jr));
    const s = n.getContext("2d");
    return (
      s && ((s.imageSmoothingEnabled = !1), this.paint(s, t)),
      this.canvases.set(t, n),
      n
    );
  }
  // One block face drawn from the atlas (used for the 3D block in the hand).
  tileCanvas(t, face) {
    const key = `${t}#${face}`,
      cached = this.canvases.get(key);
    if (cached) return cached;
    const c = document.createElement("canvas");
    ((c.width = Jr), (c.height = Jr));
    const g = c.getContext("2d"),
      id = bd(t);
    if (g && id > 0) {
      g.imageSmoothingEnabled = !1;
      const r = dc(id, face);
      g.drawImage(
        this.atlas,
        (r % We) * wn,
        (We - 1 - Math.floor(r / We)) * wn,
        wn,
        wn,
        0,
        0,
        Jr,
        Jr,
      );
    }
    return (this.canvases.set(key, c), c);
  }
  urlFor(t) {
    const e = this.urls.get(t);
    if (e) return e;
    const n = this.canvasFor(t).toDataURL();
    return (this.urls.set(t, n), n);
  }
  paint(t, e) {
    const n = Ed(e) ? bd(e) : -1;
    if (n > 0) {
      const r = dc(n, ce(n).facing ?? zo),
        o = (r % We) * wn,
        a = (We - 1 - Math.floor(r / We)) * wn;
      t.drawImage(this.atlas, o, a, wn, wn, 0, 0, Jr, Jr);
      return;
    }
    if (drawItemIcon(t, e, Jr)) return;
    const s = li(e);
    if (s) {
      const r = gE[s.kind];
      if (r) {
        r(t, pE[s.tier] ?? "#cccccc");
        return;
      }
    }
    vE(t, e);
  }
}
function sr(i) {
  return !!i && i.count > 0;
}
function SE(i, t) {
  let e = t,
    n = t,
    s = -1,
    r = -1;
  for (let c = 0; c < t; c++)
    for (let u = 0; u < t; u++)
      sr(i[c * t + u]) &&
        (u < e && (e = u),
        c < n && (n = c),
        u > s && (s = u),
        c > r && (r = c));
  if (s < 0 || r < 0) return null;
  const o = s - e + 1,
    a = r - n + 1,
    l = [];
  for (let c = 0; c < a; c++)
    for (let u = 0; u < o; u++) {
      const h = i[(c + n) * t + (u + e)];
      l.push(sr(h) ? h : null);
    }
  return { width: o, height: a, cells: l };
}
function ME(i) {
  let t = 0;
  for (const a of i) a.length > t && (t = a.length);
  if (t === 0) return null;
  let e = t,
    n = i.length,
    s = -1,
    r = -1;
  for (let a = 0; a < i.length; a++) {
    const l = i[a];
    for (let c = 0; c < l.length; c++)
      l[c] !== " " &&
        (c < e && (e = c),
        a < n && (n = a),
        c > s && (s = c),
        a > r && (r = a));
  }
  if (s < 0 || r < 0) return null;
  const o = [];
  for (let a = n; a <= r; a++) {
    const l = i[a];
    let c = "";
    for (let u = e; u <= s; u++) c += u < l.length ? l[u] : " ";
    o.push(c);
  }
  return { width: s - e + 1, height: r - n + 1, rows: o };
}
function yE(i, t) {
  const e = ME(i.pattern);
  if (!e || e.width !== t.width || e.height !== t.height) return !1;
  for (let n = 0; n < e.height; n++)
    for (let s = 0; s < e.width; s++) {
      const r = t.cells[n * t.width + s],
        o = e.rows[n][s];
      if (o === " ") {
        if (sr(r)) return !1;
      } else {
        const a = i.key[o];
        if (!a || !r || r.item !== a) return !1;
      }
    }
  return !0;
}
function bE(i, t) {
  const e = new Map();
  let n = 0;
  for (const s of t.cells)
    sr(s) && (n++, e.set(s.item, (e.get(s.item) ?? 0) + 1));
  if (n !== i.ingredients.length) return !1;
  for (const s of i.ingredients) {
    const r = e.get(s) ?? 0;
    if (r <= 0) return !1;
    e.set(s, r - 1);
  }
  return !0;
}
function Jd(i, t) {
  const e = SE(i, t);
  if (!e) return null;
  for (const n of ir) if (n.type === "shaped" && yE(n, e)) return n;
  for (const n of ir) if (n.type === "shapeless" && bE(n, e)) return n;
  return null;
}
function EE(i, t, e) {
  const n = Math.max(1, ur(t));
  let s = e;
  for (; s > 0;) {
    const r = i.length > 0 ? i[i.length - 1] : void 0;
    if (r && r.item === t && r.count < n) {
      const o = Math.min(n - r.count, s);
      ((r.count += o), (s -= o));
    } else {
      const o = Math.min(n, s);
      (i.push({ item: t, count: o }), (s -= o));
    }
  }
}
function Qd(i, t, e) {
  const n = t * t,
    s = [];
  for (let o = 0; o < n; o++) {
    const a = i[o];
    s.push(sr(a) ? { item: a.item, count: a.count } : null);
  }
  const r = [];
  for (;;) {
    const o = Jd(s, t);
    if (!o) break;
    for (let a = 0; a < n; a++) {
      const l = s[a];
      l && ((l.count -= 1), l.count <= 0 && (s[a] = null));
    }
    EE(r, o.result.item, o.result.count);
    break;
  }
  return { output: r, remaining: s };
}
function Ms(i) {
  return li(i) ? 1 : Math.max(1, ur(i));
}
function _e(i, t) {
  if (!i) return null;
  const e = t ?? i.count;
  if (e <= 0) return null;
  const n = { item: i.item, count: e };
  return (i.durability !== void 0 && (n.durability = i.durability), n);
}
function Do(i, t) {
  return i.item === t.item && i.durability === t.durability && Ms(i.item) > 1;
}
function wE(i, t, e) {
  if (e === "left") {
    if (!t) return { slot: null, cursor: _e(i) };
    if (!i) return { slot: _e(t), cursor: null };
    if (Do(i, t)) {
      const n = Ms(i.item) - i.count,
        s = Math.min(n, t.count);
      return { slot: _e(i, i.count + s), cursor: _e(t, t.count - s) };
    }
    return { slot: _e(t), cursor: _e(i) };
  }
  if (!t) {
    if (!i) return { slot: null, cursor: null };
    const n = Math.ceil(i.count / 2);
    return { slot: _e(i, i.count - n), cursor: _e(i, n) };
  }
  return i
    ? Do(i, t) && i.count < Ms(i.item)
      ? { slot: _e(i, i.count + 1), cursor: _e(t, t.count - 1) }
      : { slot: _e(i), cursor: _e(t) }
    : { slot: _e(t, 1), cursor: _e(t, t.count - 1) };
}
function ys(i, t, e, n) {
  let s = _e(t);
  for (let r = e; r < n && s; r++) {
    const o = i[r];
    if (o && Do(o, s)) {
      const a = Math.min(Ms(o.item) - o.count, s.count);
      if (a <= 0) continue;
      ((i[r] = _e(o, o.count + a)), (s = _e(s, s.count - a)));
    }
  }
  for (let r = e; r < n && s; r++) {
    if (i[r]) continue;
    const o = Math.min(Ms(s.item), s.count);
    ((i[r] = _e(s, o)), (s = _e(s, s.count - o)));
  }
  return s;
}
function bh(i, t) {
  const e = i[t];
  if (!e) return !1;
  const s = t < ke ? ys(i, e, ke, i.length) : ys(i, e, 0, ke);
  return s && s.count === e.count ? !1 : ((i[t] = s), !0);
}
function pc(i, t) {
  const e = Jd(i, t);
  return !e || (e.station === "table" && t === 2)
    ? null
    : { item: e.result.item, count: e.result.count };
}
function AE(i, t, e) {
  const n = pc(i, t);
  if (!n || (e && (!Do(e, n) || e.count + n.count > Ms(e.item)))) return null;
  const s = Qd(i, t),
    r = s.output[0];
  if (!r) return null;
  const o = e ? _e(e, e.count + r.count) : _e(r);
  return { grid: s.remaining, cursor: o };
}
function TE(i, t, e) {
  let n = i.map((r) => _e(r)),
    s = 0;
  for (let r = 0; r < 64; r++) {
    const o = pc(n, t);
    if (!o) break;
    const a = e.map((c) => _e(c));
    if (ys(a, o, 0, a.length)) break;
    const l = Qd(n, t);
    if (l.output.length === 0) break;
    for (const c of l.output) ys(e, c, 0, e.length);
    ((n = l.remaining), (s += o.count));
  }
  return { grid: n, crafted: s };
}
const RE = 4;
class CE {
  constructor(t, e) {
    ((this.icons = e),
      Cs(),
      (this.root = rt("div", "bw-screen hidden", t)),
      (this.cursorEl = rt("div", "bw-cursor hidden", t)),
      this.root.addEventListener("pointerdown", this.onPointerDown),
      this.root.addEventListener("pointerup", this.onPointerUp),
      this.root.addEventListener("pointermove", this.onPointerMove),
      this.root.addEventListener("contextmenu", (n) => n.preventDefault()));
  }
  root;
  cursorEl;
  inventory = null;
  grid = [];
  craftSize = 2;
  extra;
  cursor = null;
  onLeftover = () => {};
  dragFrom = null;
  dragStart = { x: 0, y: 0 };
  elements = new Map();
  statusEl = null;
  closeHandler = () => {};
  craftHandler = () => {};
  setCraftHandler(t) {
    this.craftHandler = t;
  }
  setCloseHandler(t) {
    this.closeHandler = t;
  }
  get isOpen() {
    return this.inventory !== null;
  }
  open(t, e, n) {
    ((this.inventory = t),
      (this.craftSize = e.craftSize),
      (this.grid = new Array(e.craftSize * e.craftSize).fill(null)),
      (this.extra = e.extra),
      (this.cursor = null),
      (this.onLeftover = n),
      this.build(e.title),
      this.root.classList.remove("hidden"),
      this.refresh());
  }
  close() {
    const t = this.inventory;
    if (t) {
      for (const e of [...this.grid, this.cursor]) {
        if (!e) continue;
        const n = t.add(e);
        n && this.onLeftover(n);
      }
      ((this.grid = []),
        (this.cursor = null),
        (this.inventory = null),
        (this.extra = void 0),
        this.root.classList.add("hidden"),
        this.cursorEl.classList.add("hidden"),
        (this.cursorEl.dataset.stack = "-"));
    }
  }
  refresh() {
    if (!this.inventory) return;
    for (const [n, s] of this.elements) {
      const r = this.stackAt(this.parseKey(n)),
        o = Hl(r);
      s.dataset.stack !== o && ((s.dataset.stack = o), zl(s, r, this.icons));
    }
    this.statusEl &&
      this.extra?.render &&
      (this.statusEl.textContent = this.extra.render());
    const e = Hl(this.cursor);
    this.cursorEl.dataset.stack !== e &&
      ((this.cursorEl.dataset.stack = e),
      this.cursorEl.classList.toggle("hidden", !this.cursor),
      zl(this.cursorEl, this.cursor, this.icons));
  }
  build(t) {
    (jb(), this.root.replaceChildren(), this.elements.clear());
    // Light grey window with bevelled slots, laid out like a block-game inventory.
    const e = rt("div", "bw-panel bw-window bw-inv", this.root),
      n = rt("div", "bw-inv-head", e);
    rt("h2", "", n).textContent = t;
    const s = rt("button", "bw-inv-close", n);
    ((s.type = "button"),
      (s.textContent = "×"),
      s.setAttribute("aria-label", et("game.close")),
      (s.title = et("game.close")),
      s.addEventListener("click", () => this.closeHandler()));
    const top = rt("div", "bw-inv-top", e),
      x = this.extra,
      // Armor (4 slots next to the 2x2 grid) stands in a column with a figure beside it.
      isArmor = x && this.craftSize === 2 && x.slots.length === 4,
      isList = x && x.slots.length > 18;
    if (x && !isList) {
      const u = rt("div", `bw-inv-extra${isArmor ? " armor" : ""}`, top);
      isArmor || (rt("div", "bw-inv-label", u).textContent = x.title);
      const h = rt("div", "bw-grid", u);
      (h.style.setProperty("--cols", String(isArmor ? 1 : Math.min(9, x.slots.length))),
        x.slots.forEach((p, g) => this.slotEl(h, { kind: "extra", index: g })),
        (this.statusEl = rt("span", "bw-inv-status", u)));
      if (isArmor) {
        const fig = rt("div", "bw-inv-figure", top);
        rt("img", "", fig).src = playerFigure();
      }
    } else this.statusEl = null;
    const r = rt("div", "bw-inv-craft", top);
    rt("div", "bw-inv-label", r).textContent = et("ui.crafting");
    const cr = rt("div", "bw-inv-craftrow", r),
      o = rt("div", "bw-grid", cr);
    (o.style.setProperty("--cols", String(this.craftSize)),
      this.grid.forEach((u, h) => this.slotEl(o, { kind: "grid", index: h })),
      rt("i", "bw-inv-arrow arrow", cr),
      this.slotEl(cr, { kind: "output" }).classList.add("out"));
    if (isList) {
      // Creative: every item in a scrolling list above the player's own slots.
      const u = rt("div", "bw-inv-list", e);
      rt("div", "bw-inv-label", u).textContent = x.title;
      const h = rt("div", "bw-grid", u);
      (h.style.setProperty("--cols", String(ke)),
        x.slots.forEach((p, g) => this.slotEl(h, { kind: "extra", index: g })));
    }
    rt("div", "bw-inv-label", e).textContent = et("ui.inventory");
    const a = rt("div", "bw-grid", e);
    a.style.setProperty("--cols", String(ke));
    const l = this.inventory?.slots.length ?? 0;
    for (let u = ke; u < l; u++) this.slotEl(a, { kind: "inv", index: u });
    rt("div", "bw-sep", e);
    const c = rt("div", "bw-grid", e);
    c.style.setProperty("--cols", String(ke));
    for (let u = 0; u < ke; u++) this.slotEl(c, { kind: "inv", index: u });
    this.tipEl = rt("div", "bw-tip hidden", this.root);
  }
  tipEl = null;
  // Item name tooltip that follows the pointer (mouse only).
  showTip(t) {
    if (!this.tipEl) return;
    const e = t.pointerType === "mouse" && !this.cursor && t.target instanceof HTMLElement
        ? t.target.closest("[data-slot]")
        : null,
      n = e?.dataset.name;
    (this.tipEl.classList.toggle("hidden", !n),
      n &&
        ((this.tipEl.textContent = n),
        (this.tipEl.style.left = `${t.clientX + 14}px`),
        (this.tipEl.style.top = `${t.clientY - 30}px`)));
  }
  slotEl(t, e) {
    const n = rt("div", "bw-slot", t),
      s = this.key(e);
    return ((n.dataset.slot = s), this.elements.set(s, n), n);
  }
  key(t) {
    return t.kind === "output" ? "output" : `${t.kind}:${t.index}`;
  }
  parseKey(t) {
    if (t === "output") return { kind: "output" };
    const [e, n] = t.split(":"),
      s = Number(n);
    return e === "grid"
      ? { kind: "grid", index: s }
      : e === "extra"
        ? { kind: "extra", index: s }
        : { kind: "inv", index: s };
  }
  stackAt(t) {
    return t.kind === "inv"
      ? (this.inventory?.slots[t.index] ?? null)
      : t.kind === "grid"
        ? (this.grid[t.index] ?? null)
        : t.kind === "extra"
          ? (this.extra?.slots[t.index] ?? null)
          : pc(this.grid, this.craftSize);
  }
  setStack(t, e) {
    t.kind === "inv" && this.inventory
      ? (this.inventory.slots[t.index] = e)
      : t.kind === "grid"
        ? (this.grid[t.index] = e)
        : t.kind === "extra" &&
          this.extra &&
          ((this.extra.slots[t.index] = e), this.extra.onChange?.());
  }
  refAt(t) {
    const e = t instanceof HTMLElement ? t.closest("[data-slot]") : null;
    return e?.dataset.slot ? this.parseKey(e.dataset.slot) : null;
  }
  apply(t, e, n) {
    const s = this.inventory;
    if (!s) return;
    if (t.kind === "output") {
      if (n) {
        const o = TE(this.grid, this.craftSize, s.slots);
        ((this.grid = o.grid), o.crafted > 0 && this.craftHandler());
      } else {
        const o = AE(this.grid, this.craftSize, this.cursor);
        o &&
          ((this.grid = o.grid), (this.cursor = o.cursor), this.craftHandler());
      }
      return;
    }
    if (
      t.kind === "extra" &&
      this.extra?.readOnly?.includes(t.index) &&
      this.cursor
    )
      return;
    if (n) {
      this.shiftMove(t);
      return;
    }
    if (
      t.kind === "extra" &&
      this.cursor &&
      this.extra?.accepts &&
      !this.extra.accepts(t.index, this.cursor)
    )
      return;
    const r = wE(this.stackAt(t), this.cursor, e);
    (this.setStack(t, r.slot), (this.cursor = r.cursor));
  }
  shiftMove(t) {
    const e = this.inventory;
    if (!e) return;
    if (t.kind === "inv") {
      if (this.extra) {
        const s = e.slots[t.index];
        if (!s) return;
        const r = this.extra.slots.findIndex(
          (a, l) =>
            !this.extra?.readOnly?.includes(l) &&
            (this.extra?.accepts?.(l, s) ?? !0),
        );
        if (r < 0) {
          bh(e.slots, t.index);
          return;
        }
        const o = ys(
          this.extra.slots,
          s,
          r,
          this.extra.accepts ? r + 1 : this.extra.slots.length,
        );
        ((e.slots[t.index] = o), this.extra.onChange?.());
        return;
      }
      bh(e.slots, t.index);
      return;
    }
    const n = this.stackAt(t);
    n && this.setStack(t, ys(e.slots, n, 0, e.slots.length));
  }
  onPointerDown = (t) => {
    const e = this.refAt(t.target);
    e &&
      (t.preventDefault(),
      (this.dragFrom = this.cursor ? null : e),
      (this.dragStart = { x: t.clientX, y: t.clientY }),
      this.apply(e, t.button === 2 ? "right" : "left", t.shiftKey),
      this.refresh(),
      this.moveCursor(t));
  };
  onPointerUp = (t) => {
    const e = this.dragFrom;
    if (
      ((this.dragFrom = null),
      !e ||
        !this.cursor ||
        !(
          Math.hypot(
            t.clientX - this.dragStart.x,
            t.clientY - this.dragStart.y,
          ) > RE
        ))
    )
      return;
    const s = this.refAt(document.elementFromPoint(t.clientX, t.clientY));
    !s ||
      this.key(s) === this.key(e) ||
      s.kind === "output" ||
      (this.apply(s, "left", !1), this.refresh());
  };
  onPointerMove = (t) => {
    (this.moveCursor(t), this.showTip(t));
  };
  moveCursor(t) {
    ((this.cursorEl.style.left = `${t.clientX}px`),
      (this.cursorEl.style.top = `${t.clientY}px`));
  }
}
// "KING CRAFT" logo: smooth gold letters under a round-tipped crown, drawn once.
let logoUrl = null;
function kingCraftLogo() {
  if (logoUrl) return logoUrl;
  const W = 1000,
    H = 300,
    c = document.createElement("canvas");
  ((c.width = W), (c.height = H));
  const g = c.getContext("2d"),
    gold = g.createLinearGradient(0, 120, 0, 270);
  (gold.addColorStop(0, "#fff0bd"), gold.addColorStop(0.5, "#f5b32b"), gold.addColorStop(1, "#b9741a"));
  // Crown: three arches with a jewel on each tip.
  const cx = W / 2;
  (g.beginPath(),
    g.moveTo(cx - 74, 104),
    g.lineTo(cx - 92, 40),
    g.quadraticCurveTo(cx - 52, 84, cx - 42, 66),
    g.quadraticCurveTo(cx - 14, 58, cx, 20),
    g.quadraticCurveTo(cx + 14, 58, cx + 42, 66),
    g.quadraticCurveTo(cx + 52, 84, cx + 92, 40),
    g.lineTo(cx + 74, 104),
    g.closePath(),
    (g.fillStyle = "#f5b32b"),
    g.fill());
  for (const [x, y, col] of [[-92, 36, "#4fe3f5"], [0, 16, "#e0426a"], [92, 36, "#4fe3f5"]])
    (g.beginPath(), g.arc(cx + x, y, 11, 0, Math.PI * 2), (g.fillStyle = col), g.fill());
  ((g.font = "800 150px Cinzel, 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif"),
    (g.textAlign = "center"),
    (g.textBaseline = "alphabetic"),
    (g.lineJoin = "round"),
    (g.lineWidth = 16),
    (g.strokeStyle = "#07222b"),
    g.strokeText("King Craft", cx, 250, W - 40),
    (g.fillStyle = gold),
    g.fillText("King Craft", cx, 250, W - 40));
  return (logoUrl = c.toDataURL());
}
class LE {
  root;
  menu;
  heading;
  infoEl;
  resume;
  extras;
  constructor(t, e) {
    (Cs(),
      (this.root = rt("div", "bw-screen", t)),
      (this.menu = rt("div", "bw-panel bw-menu", this.root)),
      (this.logo = rt("img", "bw-logo", this.menu)),
      (this.logo.src = kingCraftLogo()),
      (this.logo.alt = e.title),
      (this.logo.draggable = !1),
      (this.heading = rt("h1", "", this.menu)),
      (this.heading.textContent = e.title),
      (this.resume = rt("button", "bw-btn primary", this.menu)),
      (this.resume.type = "button"),
      (this.resume.textContent = et("ui.play")),
      this.resume.addEventListener("click", () => e.onResume()),
      (this.extras = rt("div", "bw-menu", this.menu)),
      (this.extras.style.padding = "0"),
      (this.extras.style.minWidth = "0"),
      (this.infoEl = rt("p", "", this.menu)),
      (this.infoEl.textContent = e.info));
  }
  logo;
  titleMode = !0;
  // Title screen (logo, world turning behind it) or in-game pause menu.
  setTitleMode(t) {
    ((this.titleMode = t),
      this.root.classList.toggle("bw-title", t),
      this.relabel());
  }
  get isVisible() {
    return !this.root.classList.contains("hidden");
  }
  show(t) {
    ((this.resume.textContent =
      t ?? et(this.titleMode ? "ui.play" : "ui.resume")),
      this.root.classList.remove("hidden"));
  }
  hide() {
    this.root.classList.add("hidden");
  }
  setInfo(t) {
    this.infoEl.textContent = t;
  }
  setTitle(t) {
    this.heading.textContent = t;
  }
  relabel() {
    ((this.resume.textContent = et(this.titleMode ? "ui.play" : "ui.resume")),
      (this.logo.alt = et("game.title")),
      this.setTitle(et(this.titleMode ? "game.title" : "ui.game_menu")));
  }
  setButtons(t) {
    this.extras.replaceChildren();
    for (const e of t) {
      const n = rt("button", "bw-btn", this.extras);
      ((n.type = "button"),
        (n.textContent = e.label),
        n.addEventListener("click", () => e.onClick()));
    }
  }
}
const tf = "blockworld.settings.v1",
  ef = 0.2,
  nf = 3,
  sf = 0.6,
  mc = 1.5,
  PE = ["low", "medium", "high"],
  IE = ["auto", "on", "off"],
  DE = ["peaceful", "easy", "normal", "hard"];
function Zs(i, t, e) {
  return Math.min(e, Math.max(t, i));
}
function Qr(i, t) {
  return typeof i == "number" && Number.isFinite(i) ? i : t;
}
function NE(i) {
  const t = i.cores ?? 4,
    e = i.memoryGb ?? 4;
  return t <= 2 || e <= 2
    ? "low"
    : i.coarsePointer
      ? t >= 8 && e >= 6
        ? "medium"
        : "low"
      : t >= 8 && e >= 8
        ? "high"
        : "medium";
}
function Gl(i) {
  const t = NE(i);
  return {
    quality: t,
    renderDistance: Li[t].renderDistance,
    sensitivity: 1,
    hudScale: 1,
    touch: "auto",
    volume: 0.7,
    language: Gb(i.languages ?? []),
    difficulty: "normal",
    invertY: !1,
    gamepad: !0,
    keys: { ...DEFAULT_KEYS },
  };
}
function normalizeKeys(k) {
  const out = { ...DEFAULT_KEYS };
  if (!k || typeof k != "object") return out;
  for (const a of Object.keys(DEFAULT_KEYS))
    typeof k[a] == "string" && /^[A-Za-z0-9]{1,16}$/.test(k[a]) && (out[a] = k[a]);
  return new Set(Object.values(out)).size === Object.keys(out).length ? out : { ...DEFAULT_KEYS };
}
function UE(i, t) {
  const e = Gl(t);
  if (!i || typeof i != "object") return e;
  const n = i,
    s = PE.includes(n.quality) ? n.quality : e.quality;
  return {
    quality: s,
    renderDistance: Math.round(
      Zs(Qr(n.renderDistance, Li[s].renderDistance), Dh, Nh),
    ),
    sensitivity: Zs(Qr(n.sensitivity, e.sensitivity), ef, nf),
    hudScale: Zs(Qr(n.hudScale, e.hudScale), sf, mc),
    touch: IE.includes(n.touch) ? n.touch : e.touch,
    difficulty: DE.includes(n.difficulty) ? n.difficulty : e.difficulty,
    volume: Zs(Qr(n.volume, e.volume), 0, 1),
    language: Vb(n.language) ? n.language : e.language,
    invertY: n.invertY === !0,
    gamepad: n.gamepad !== !1,
    keys: normalizeKeys(n.keys),
  };
}
function OE(i, t) {
  if (!i) return Gl(t);
  try {
    const e = i.getItem(tf);
    return UE(e ? JSON.parse(e) : null, t);
  } catch {
    return Gl(t);
  }
}
function kE(i, t) {
  if (!i) return !1;
  try {
    return (i.setItem(tf, JSON.stringify(t)), !0);
  } catch {
    return !1;
  }
}
function FE(i, t) {
  return { ...i, quality: t, renderDistance: Li[t].renderDistance };
}
function Eh(i, t) {
  return i.touch === "on" ? !0 : i.touch === "off" ? !1 : t.coarsePointer;
}
function BE(i, t, e) {
  const n = Math.min(1, (i - 24) / 476, (t - 24) / 360);
  return Zs(Math.max(0.55, n) * e, 0.45, mc);
}
function zE() {
  const i = navigator,
    e =
      typeof window.matchMedia == "function"
        ? window.matchMedia("(pointer: coarse)").matches ||
          window.matchMedia("(hover: none)").matches
        : "ontouchstart" in window;
  return {
    cores:
      typeof i.hardwareConcurrency == "number" ? i.hardwareConcurrency : void 0,
    memoryGb: typeof i.deviceMemory == "number" ? i.deviceMemory : void 0,
    coarsePointer: e,
    languages: navigator.languages?.length
      ? navigator.languages
      : [navigator.language],
  };
}
function HE() {
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}
function ja(i, t) {
  i.style.setProperty(
    "--hud-scale",
    String(BE(window.innerWidth, window.innerHeight, t)),
  );
}
const GE = `
.bw-settings label{display:grid;grid-template-columns:minmax(84px,120px) minmax(90px,1fr) 44px;gap:10px;align-items:center;text-align:left;font-size:14px;min-height:44px}
.bw-settings input[type=range]{width:100%;min-height:32px;accent-color:#f5b32b}
.bw-settings select{font:inherit;font-size:16px;padding:6px 8px;background:#07222b;color:#eef6f8;border:1px solid #2a6170;border-radius:10px}
.bw-settings small{grid-column:1/-1;opacity:.65;font-size:12px}
.bw-settings .bw-tabs{display:flex;gap:4px;margin-bottom:8px}
.bw-settings .bw-tabs .bw-btn{flex:1 1 0;min-width:0;padding:8px 4px;font-size:14px}
.bw-settings .bw-key{padding:6px 8px;font-size:14px;min-width:0}
.bw-settings-body{max-height:calc(100vh - 190px);overflow-y:auto;padding-inline-end:4px}
`;
const ACH_KEY = "kingcraft:achievements",
  TUT_KEY = "kingcraft:tutorial",
  ACH_IDS = ["mine", "place", "wood", "craft", "pickaxe", "kill", "deep"];
function readAch() {
  try {
    return new Set(JSON.parse(window.localStorage.getItem(ACH_KEY) || "[]"));
  } catch {
    return new Set();
  }
}
function writeAch(set) {
  try {
    window.localStorage.setItem(ACH_KEY, JSON.stringify([...set]));
  } catch {
    /* storage blocked */
  }
}
class AchievementsScreen {
  constructor(parent, done, onBack) {
    (Cs(),
      (this.root = rt("div", "bw-screen hidden", parent)),
      (this.panel = rt("div", "bw-panel bw-menu bw-create", this.root)),
      (this.done = done),
      (this.onBack = onBack));
  }
  get isVisible() {
    return !this.root.classList.contains("hidden");
  }
  show() {
    this.render();
    this.root.classList.remove("hidden");
  }
  hide() {
    this.root.classList.add("hidden");
  }
  render() {
    const p = this.panel;
    p.replaceChildren();
    rt("h1", "", p).textContent = `${et("ui.achievements")} ${this.done.size}/${ACH_IDS.length}`;
    const list = rt("div", "bw-worlds", p);
    for (const id of ACH_IDS) {
      const row = rt("div", "bw-world-row", list),
        got = this.done.has(id);
      rt("b", "bw-ach-mark", row).textContent = got ? "★" : "☆";
      rt("div", "bw-world-info", row).textContent = et(`ach.${id}`);
      row.style.opacity = got ? "1" : "0.55";
    }
    const back = rt("button", "bw-btn", p);
    ((back.type = "button"),
      (back.textContent = et("ui.back")),
      back.addEventListener("click", () => this.onBack()));
  }
}
const WORLDS_KEY = "kingcraft:worlds";
function readWorldMeta() {
  try {
    return JSON.parse(window.localStorage.getItem(WORLDS_KEY) || "{}") || {};
  } catch {
    return {};
  }
}
function touchWorld(key, name) {
  try {
    const m = readWorldMeta();
    m[key] = { ...(m[key] || {}), ...(name ? { name } : {}), played: Date.now() };
    window.localStorage.setItem(WORLDS_KEY, JSON.stringify(m));
  } catch {
    /* storage blocked */
  }
}
function forgetWorld(key) {
  try {
    const m = readWorldMeta();
    delete m[key];
    window.localStorage.setItem(WORLDS_KEY, JSON.stringify(m));
  } catch {
    /* storage blocked */
  }
}
// "Worlds": every saved world, newest first, with play and delete.
class WorldsScreen {
  constructor(parent, handlers) {
    (Cs(),
      (this.root = rt("div", "bw-screen hidden", parent)),
      (this.panel = rt("div", "bw-panel bw-menu bw-create", this.root)),
      (this.h = handlers));
  }
  get isVisible() {
    return !this.root.classList.contains("hidden");
  }
  async show(currentKey) {
    this.currentKey = currentKey;
    this.root.classList.remove("hidden");
    await this.render();
  }
  hide() {
    this.root.classList.add("hidden");
  }
  async render() {
    const p = this.panel,
      meta = readWorldMeta();
    p.replaceChildren();
    rt("h1", "", p).textContent = et("ui.worlds");
    let keys = [];
    try {
      keys = (await this.h.listKeys()).filter((k) => /^world:\d+:(survival|creative)$/.test(k));
    } catch {
      /* no storage */
    }
    keys.includes(this.currentKey) || keys.push(this.currentKey);
    keys.sort((a, b) => (meta[b]?.played ?? 0) - (meta[a]?.played ?? 0));
    const list = rt("div", "bw-worlds", p);
    if (!keys.length) rt("small", "", list).textContent = et("ui.world_none");
    for (const key of keys) {
      const [, seed, mode] = key.split(":"),
        row = rt("div", "bw-world-row", list),
        info = rt("div", "bw-world-info", row),
        name = meta[key]?.name || `${et("ui.world_word")} ${seed}`;
      rt("b", "", info).textContent = name;
      const when = meta[key]?.played ? ` · ${new Date(meta[key].played).toLocaleDateString()}` : "";
      rt("span", "", info).textContent =
        `${et(mode === "creative" ? "ui.creative" : "ui.survival")} · ${et("ui.seed")} ${seed}${when}`;
      const isCur = key === this.currentKey;
      if (isCur) rt("em", "", info).textContent = et("ui.world_current");
      const play = rt("button", "bw-btn primary", row);
      ((play.type = "button"),
        (play.textContent = et("ui.world_play")),
        (play.disabled = isCur),
        play.addEventListener("click", () => this.h.onPlay(Number(seed), mode)));
      const del = rt("button", "bw-btn danger", row);
      ((del.type = "button"),
        (del.textContent = et("ui.world_delete")),
        (del.disabled = isCur),
        del.addEventListener("click", async () => {
          window.confirm(et("game.world_delete_confirm")) &&
            (await this.h.onDelete(key), forgetWorld(key), this.render());
        }));
    }
    const back = rt("button", "bw-btn", p);
    ((back.type = "button"),
      (back.textContent = et("ui.back")),
      back.addEventListener("click", () => this.h.onBack()));
  }
}
// "Create New World": game mode, difficulty and an optional seed.
class CreateWorldScreen {
  constructor(parent, onCreate, onCancel) {
    (Cs(),
      (this.root = rt("div", "bw-screen hidden", parent)),
      (this.panel = rt("div", "bw-panel bw-menu bw-create", this.root)),
      (this.onCreate = onCreate),
      (this.onCancel = onCancel));
  }
  mode = "survival";
  difficulty = "normal";
  get isVisible() {
    return !this.root.classList.contains("hidden");
  }
  show(mode, difficulty) {
    ((this.mode = mode),
      (this.difficulty = difficulty),
      this.render(),
      this.root.classList.remove("hidden"));
  }
  hide() {
    this.root.classList.add("hidden");
  }
  render() {
    const p = this.panel;
    (p.replaceChildren(), (rt("h1", "", p).textContent = et("ui.create_world")));
    const choice = (label, value, options, set) => {
      rt("div", "bw-create-label", p).textContent = label;
      const row = rt("div", "bw-create-row", p);
      for (const [v, text] of options) {
        const b = rt("button", `bw-btn${v === value ? " primary" : ""}`, row);
        ((b.type = "button"),
          (b.textContent = text),
          b.setAttribute("aria-pressed", String(v === value)),
          b.addEventListener("click", () => (set(v), this.render())));
      }
    };
    (choice(
      et("game.mode"),
      this.mode,
      [
        ["survival", et("ui.survival")],
        ["creative", et("ui.creative")],
      ],
      (v) => (this.mode = v),
    ),
      this.mode === "survival" &&
        choice(
          et("game.difficulty"),
          this.difficulty,
          [
            ["peaceful", et("game.diff_peaceful")],
            ["easy", et("game.diff_easy")],
            ["normal", et("game.diff_normal")],
            ["hard", et("game.diff_hard")],
          ],
          (v) => (this.difficulty = v),
        ));
    rt("div", "bw-create-label", p).textContent = et("ui.seed");
    const seed = rt("input", "bw-create-seed", p);
    ((seed.type = "text"),
      (seed.inputMode = "numeric"),
      (seed.placeholder = et("ui.seed_placeholder")));
    rt("div", "bw-create-label", p).textContent = et("ui.world_name");
    const wname = rt("input", "bw-create-seed", p);
    ((wname.type = "text"), (wname.maxLength = 32), (wname.style.direction = "auto"));
    const go = rt("button", "bw-btn primary", p);
    ((go.type = "button"),
      (go.textContent = et("ui.create")),
      go.addEventListener("click", () => {
        const n = Number(seed.value.trim());
        this.onCreate({
          mode: this.mode,
          difficulty: this.difficulty,
          seed: seed.value.trim() && Number.isSafeInteger(n) && n > 0 ? n >>> 0 : null,
          name: wname.value.trim().slice(0, 32),
        });
      }));
    const back = rt("button", "bw-btn", p);
    ((back.type = "button"),
      (back.textContent = et("ui.cancel")),
      back.addEventListener("click", () => this.onCancel()));
  }
}
class VE {
  constructor(t, e, n, s) {
    if (
      ((this.onChange = n),
      Cs(),
      !document.getElementById("bw-settings-styles"))
    ) {
      const a = document.createElement("style");
      ((a.id = "bw-settings-styles"),
        (a.textContent = GE),
        document.head.append(a));
    }
    ((this.settings = e), (this.root = rt("div", "bw-screen hidden", t)));
    const r = rt("div", "bw-panel bw-menu bw-settings", this.root);
    ((this.heading = rt("h1", "", r)),
      (this.heading.textContent = et("ui.settings")),
      (this.body = rt("div", "bw-settings-body", r)));
    const o = rt("button", "bw-btn primary", r);
    ((o.type = "button"),
      (o.textContent = et("ui.back")),
      o.addEventListener("click", s),
      (this.backBtn = o));
  }
  root;
  body;
  heading;
  backBtn;
  settings;
  gameMode = "survival";
  onModeChange = null;
  relabel() {
    ((this.heading.textContent = et("ui.settings")),
      (this.backBtn.textContent = et("ui.back")),
      this.isVisible && this.render());
  }
  get isVisible() {
    return !this.root.classList.contains("hidden");
  }
  show(t) {
    ((this.settings = t), this.render(), this.root.classList.remove("hidden"));
  }
  hide() {
    this.root.classList.add("hidden");
  }
  commit(t) {
    ((this.settings = t), this.onChange(t), this.render());
  }
  tab = "general";
  render() {
    this.body.replaceChildren();
    const t = this.settings,
      tabs = rt("div", "bw-tabs", this.body);
    for (const id of ["general", "video", "audio", "controls"]) {
      const b = rt("button", `bw-btn${id === this.tab ? " primary" : ""}`, tabs);
      ((b.type = "button"),
        (b.textContent = et(`ui.tab_${id}`)),
        b.setAttribute("aria-pressed", String(id === this.tab)),
        b.addEventListener("click", () => ((this.tab = id), this.render())));
    }
    const e = (r, o, a, l) => {
        const c = rt("label", "", this.body);
        rt("span", "", c).textContent = r;
        const u = rt("select", "", c);
        for (const [h, d] of a) {
          const p = rt("option", "", u);
          ((p.value = h), (p.textContent = d), (p.selected = h === o));
        }
        (rt("span", "", c),
          u.addEventListener("change", () => this.commit(l(u.value))));
      },
      n = (r, o, a, l, c, u, h) => {
        const d = rt("label", "", this.body);
        rt("span", "", d).textContent = r;
        const p = rt("input", "", d);
        ((p.type = "range"),
          (p.min = String(a)),
          (p.max = String(l)),
          (p.step = String(c)),
          (p.value = String(o)));
        const g = rt("span", "", d);
        ((g.textContent = u(o)),
          p.addEventListener(
            "input",
            () => (g.textContent = u(Number(p.value))),
          ),
          p.addEventListener("change", () => this.commit(h(Number(p.value)))));
      },
      onOff = (label, value, set) =>
        e(
          label,
          value ? "on" : "off",
          [
            ["on", et("ui.on")],
            ["off", et("ui.off")],
          ],
          (r) => set(r === "on"),
        );
    if (this.tab === "general") {
      (e(
        et("ui.language"),
        t.language,
        Fb.map((r) => [r.id, r.label]),
        (r) => ({ ...t, language: r }),
      ),
        e(
          et("game.mode"),
          this.gameMode,
          [
            ["survival", et("ui.survival")],
            ["creative", et("ui.creative")],
          ],
          (r) => (this.onModeChange?.(r), t),
        ),
        e(
          et("game.difficulty"),
          t.difficulty,
          [
            ["peaceful", et("game.diff_peaceful")],
            ["easy", et("game.diff_easy")],
            ["normal", et("game.diff_normal")],
            ["hard", et("game.diff_hard")],
          ],
          (r) => ({ ...t, difficulty: r }),
        ));
    } else if (this.tab === "video") {
      (e(
        et("ui.quality"),
        t.quality,
        [
          ["low", et("ui.quality_low")],
          ["medium", et("ui.quality_medium")],
          ["high", et("ui.quality_high")],
        ],
        (r) => FE(t, r),
      ),
        n(
          et("game.view_distance"),
          t.renderDistance,
          Dh,
          Nh,
          1,
          (r) => `${r}`,
          (r) => ({ ...t, renderDistance: r }),
        ),
        n(
          et("game.hud_size"),
          t.hudScale,
          sf,
          mc,
          0.05,
          (r) => `${Math.round(r * 100)}%`,
          (r) => ({ ...t, hudScale: r }),
        ));
    } else if (this.tab === "audio") {
      n(
        et("game.sound"),
        t.volume,
        0,
        1,
        0.05,
        (r) => (r <= 0 ? et("ui.off") : `${Math.round(r * 100)}%`),
        (r) => ({ ...t, volume: r }),
      );
    } else {
      (n(
        et("game.look_speed"),
        t.sensitivity,
        ef,
        nf,
        0.1,
        (r) => `${r.toFixed(1)}x`,
        (r) => ({ ...t, sensitivity: r }),
      ),
        onOff(et("game.invert_y"), t.invertY, (r) => ({ ...t, invertY: r })),
        e(
          et("game.touch_controls"),
          t.touch,
          [
            ["auto", et("game.auto")],
            ["on", et("ui.on")],
            ["off", et("ui.off")],
          ],
          (r) => ({ ...t, touch: r }),
        ),
        onOff(et("game.gamepad"), t.gamepad, (r) => ({ ...t, gamepad: r })));
      rt("div", "bw-create-label", this.body).textContent = et("game.keybinds");
      for (const act of Object.keys(DEFAULT_KEYS)) {
        const row = rt("label", "", this.body);
        rt("span", "", row).textContent = et(`act.${act}`);
        const kb = rt("button", "bw-btn bw-key", row);
        ((kb.type = "button"), (kb.textContent = keyLabel(t.keys[act])), rt("span", "", row));
        kb.addEventListener("click", () => {
          kb.textContent = et("game.press_key");
          const onKey = (ev) => {
            (ev.preventDefault(), ev.stopImmediatePropagation());
            window.removeEventListener("keydown", onKey, !0);
            const code = ev.code;
            if (code === "Escape" || code === "F3" || /^Digit\d$/.test(code) || code === "Unidentified")
              return this.render();
            const keys = { ...t.keys },
              other = Object.keys(keys).find((x) => x !== act && keys[x] === code);
            (other && (keys[other] = keys[act]), (keys[act] = code), this.commit({ ...t, keys }));
          };
          window.addEventListener("keydown", onKey, !0);
        });
      }
      const reset = rt("button", "bw-btn", this.body);
      ((reset.type = "button"),
        (reset.textContent = et("game.reset_keys")),
        reset.addEventListener("click", () => this.commit({ ...t, keys: { ...DEFAULT_KEYS } })));
      rt("small", "", this.body).textContent = et("game.gamepad_note");
    }
    const s = rt("small", "", this.body);
    s.textContent = `${et("game.settings_note")} ${et("game.language_note")}`;
  }
}
function rr(i, t) {
  return i.join(t === "ar" ? "، " : ", ");
}
function rf(i) {
  const t = new Map(),
    e = (n) => {
      t.set(n, (t.get(n) ?? 0) + 1);
    };
  if (i.type === "shaped")
    for (const n of i.pattern)
      for (const s of n) {
        const r = i.key[s];
        s !== " " && r && e(r);
      }
  else for (const n of i.ingredients) e(n);
  return t;
}
function of(i, t) {
  const e = [...rf(i)].map(([n, s]) => `${s} × ${nn(n, t)}`);
  return [
    $t(
      i.station === "table"
        ? "game.fact_made_at_table"
        : "game.fact_made_by_hand",
      t,
    ),
    $t("game.fact_ingredients", t, { items: rr(e, t) }),
    $t("game.fact_makes", t, {
      count: i.result.count,
      item: nn(i.result.item, t),
    }),
  ];
}
function af(i, t) {
  const e = [],
    n = li(i);
  n &&
    e.push(
      $t("game.fact_tool_stats", t, {
        kind: $t(`game.tool_${n.kind}`, t),
        tier: n.tier,
        durability: n.durability,
        damage: n.damage,
      }),
    );
  const s = So(i);
  s && e.push($t("game.fact_food", t, { hunger: s.hunger }));
  const r = sc(i);
  r > 0 && e.push($t("game.fact_fuel", t, { seconds: r }));
  for (const a of cc)
    (a.input === i &&
      e.push(
        $t("game.fact_smelts_into", t, {
          item: nn(a.output, t),
          seconds: a.seconds,
        }),
      ),
      a.output === i &&
        e.push($t("game.fact_smelted_from", t, { item: nn(a.input, t) })));
  for (const a of ir)
    if (a.result.item === i) {
      e.push(...of(a, t));
      break;
    }
  const o = [
    ...new Set(ir.filter((a) => rf(a).has(i)).map((a) => nn(a.result.item, t))),
  ];
  return (
    o.length > 0 &&
      e.push($t("game.fact_used_in", t, { items: rr(o.slice(0, 8), t) })),
    e.length === 0 && e.push($t("game.fact_material", t)),
    e
  );
}
function WE(i, t) {
  const e = [];
  (i.hardness < 0
    ? e.push($t("game.fact_unbreakable", t))
    : e.push($t("game.fact_hardness", t, { value: i.hardness })),
    i.tool &&
      e.push($t("game.fact_tool", t, { tool: $t(`game.tool_${i.tool}`, t) })),
    i.tier > 0 && e.push($t("game.fact_tier", t, { tier: i.tier })),
    i.drops === "none"
      ? e.push($t("game.fact_drops_nothing", t))
      : Array.isArray(i.drops) &&
        i.drops.length > 0 &&
        e.push(
          $t("game.fact_drops", t, {
            items: rr(
              i.drops.map((s) => nn(s.item, t)),
              t,
            ),
          }),
        ),
    i.lightEmit > 0 &&
      e.push($t("game.fact_light", t, { value: i.lightEmit })));
  const n = rc(i.id);
  return (n && e.push(...af(n, t).filter((s) => !e.includes(s))), e);
}
function XE(i, t) {
  const e = [
    $t("game.fact_health", t, { value: i.health }),
    $t(`game.fact_behaviour_${i.category}`, t),
  ];
  (i.damage > 0 && e.push($t("game.fact_damage", t, { value: i.damage })),
    i.ranged && e.push($t("game.fact_ranged", t, { range: i.ranged.range })),
    i.burnsInDaylight && e.push($t("game.fact_burns", t)),
    i.blast && e.push($t("game.fact_blast", t)));
  const n = i.spawnBiome.includes("*")
    ? [$t("game.anywhere", t)]
    : i.spawnBiome.map((s) => zb(s, t));
  return (
    i.spawnUnderground && n.push($t("game.fact_underground", t)),
    e.push($t("game.fact_found_in", t, { places: rr(n, t) })),
    i.drops.length > 0 &&
      e.push(
        $t("game.fact_drops", t, {
          items: rr(
            i.drops.map((s) => nn(s.item, t)),
            t,
          ),
        }),
      ),
    e
  );
}
function qs(i, t, e, n, s) {
  return {
    id: i,
    category: t,
    name: e,
    icon: n,
    facts: s,
    search: `${e} ${i}`.toLowerCase(),
  };
}
function wh(i) {
  const t = [];
  for (const e of No)
    !e ||
      e.id === 0 ||
      e.creativeHidden ||
      t.push(
        qs(
          `block:${e.name}`,
          "blocks",
          Bb(e.name, i),
          rc(e.id) ?? null,
          WE(e, i),
        ),
      );
  for (const e of yd())
    e.kind !== "block" &&
      t.push(qs(`item:${e.id}`, "items", nn(e.id, i), e.id, af(e.id, i)));
  for (const e of hr)
    t.push(qs(`creature:${e.id}`, "creatures", Zd(e.id, i), null, XE(e, i)));
  for (const e of ir) {
    const n = Ri(e.result.item) ? e.result.item : null;
    t.push(qs(`recipe:${e.id}`, "recipes", nn(e.result.item, i), n, of(e, i)));
  }
  for (const e of cc)
    t.push(
      qs(`smelt:${e.input}`, "recipes", nn(e.output, i), e.output, [
        $t("game.fact_smelts_into", i, {
          item: nn(e.output, i),
          seconds: e.seconds,
        }),
        $t("game.fact_smelted_from", i, { item: nn(e.input, i) }),
      ]),
    );
  return t;
}
function YE(i, t, e) {
  const n = t.trim().toLowerCase();
  return i
    .filter(
      (s) =>
        (e === "all" || s.category === e) && (n === "" || s.search.includes(n)),
    )
    .sort((s, r) => s.name.localeCompare(r.name));
}
const qE = `
.bw-ency{display:flex;flex-direction:column;width:min(760px,calc(100vw - 16px));height:min(560px,calc(100vh - 16px));padding:12px;box-sizing:border-box;gap:8px}
.bw-ency-head{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.bw-ency-head h2{margin:0;flex:1;font-size:18px}
.bw-ency input{font:inherit;font-size:16px;padding:8px 10px;border-radius:8px;border:1px solid rgba(140,165,190,.4);background:#141b23;color:#e8eef4;min-width:0;flex:1 1 160px}
.bw-ency-tabs{display:flex;gap:6px;flex-wrap:wrap}
.bw-ency-tabs .bw-btn{min-height:40px;padding:6px 12px}
.bw-ency-tabs .bw-btn.on{border-color:#e8eef4}
.bw-ency-body{display:grid;grid-template-columns:minmax(150px,240px) 1fr;gap:10px;min-height:0;flex:1}
.bw-ency-list{overflow:auto;display:flex;flex-direction:column;gap:2px}
.bw-ency-list button{display:flex;align-items:center;gap:8px;min-height:40px;text-align:start;font:inherit;color:inherit;background:rgba(255,255,255,.04);border:1px solid transparent;border-radius:6px;padding:4px 8px;cursor:pointer}
.bw-ency-list button.on,.bw-ency-list button:focus-visible{border-color:#e8eef4;outline:none}
.bw-ency-list img,.bw-ency-detail img{width:28px;height:28px;image-rendering:pixelated}
.bw-ency-cat{margin-inline-start:auto;opacity:.55;font-size:12px}
.bw-ency-detail{overflow:auto;padding:4px 8px}
.bw-ency-detail h3{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:18px}
.bw-ency-detail li{margin:4px 0}
@media (max-width:560px){.bw-ency-body{grid-template-columns:1fr;grid-template-rows:minmax(120px,40%) 1fr}}
`;
class $E {
  constructor(t, e, n, s) {
    if (
      ((this.icons = e),
      (this.locale = n),
      Cs(),
      !document.getElementById("bw-ency-styles"))
    ) {
      const h = document.createElement("style");
      ((h.id = "bw-ency-styles"),
        (h.textContent = qE),
        document.head.append(h));
    }
    this.root = rt("div", "bw-screen hidden", t);
    const r = rt("div", "bw-panel bw-ency", this.root),
      o = rt("div", "bw-ency-head", r);
    ((this.headingEl = rt("h2", "", o)),
      (this.headingEl.textContent = et("ui.encyclopedia")),
      (this.searchEl = rt("input", "", o)),
      (this.searchEl.type = "search"),
      (this.searchEl.placeholder = et("game.search_placeholder")),
      this.searchEl.setAttribute("aria-label", et("ui.search")),
      this.searchEl.addEventListener("input", () => this.renderList()));
    const a = rt("button", "bw-btn", o);
    ((a.type = "button"),
      (a.textContent = et("game.close")),
      a.addEventListener("click", s),
      (this.closeBtn = a));
    const l = rt("div", "bw-ency-tabs", r),
      c = [
        ["all", et("ui.all")],
        ["blocks", et("ui.blocks")],
        ["items", et("ui.items")],
        ["creatures", et("ui.creatures")],
        ["recipes", et("game.recipes")],
      ];
    for (const [h, d] of c) {
      const p = rt("button", "bw-btn", l);
      ((p.type = "button"),
        (p.textContent = d),
        p.addEventListener("click", () => {
          ((this.category = h), this.renderList());
        }),
        this.tabs.set(h, p));
    }
    const u = rt("div", "bw-ency-body", r);
    ((this.listEl = rt("div", "bw-ency-list", u)),
      this.listEl.setAttribute("role", "listbox"),
      this.listEl.addEventListener("keydown", this.onListKey),
      (this.detailEl = rt("div", "bw-ency-detail", u)));
  }
  root;
  listEl;
  detailEl;
  searchEl;
  headingEl;
  closeBtn;
  tabs = new Map();
  entries = [];
  category = "all";
  selected = null;
  get isOpen() {
    return !this.root.classList.contains("hidden");
  }
  setLocale(t) {
    if (t === this.locale) return;
    ((this.locale = t),
      (this.entries = []),
      (this.headingEl.textContent = et("ui.encyclopedia")),
      (this.searchEl.placeholder = et("game.search_placeholder")),
      this.searchEl.setAttribute("aria-label", et("ui.search")),
      (this.closeBtn.textContent = et("game.close")));
    const e = [
      ["all", et("ui.all")],
      ["blocks", et("ui.blocks")],
      ["items", et("ui.items")],
      ["creatures", et("ui.creatures")],
      ["recipes", et("game.recipes")],
    ];
    for (const [n, s] of e) {
      const r = this.tabs.get(n);
      r && (r.textContent = s);
    }
    this.isOpen && ((this.entries = wh(t)), this.renderList());
  }
  open() {
    (this.entries.length === 0 && (this.entries = wh(this.locale)),
      this.root.classList.remove("hidden"),
      this.renderList(),
      this.searchEl.focus());
  }
  close() {
    this.root.classList.add("hidden");
  }
  renderList() {
    for (const [e, n] of this.tabs)
      n.classList.toggle("on", e === this.category);
    const t = YE(this.entries, this.searchEl.value, this.category);
    if ((this.listEl.replaceChildren(), t.length === 0)) {
      ((rt("p", "", this.listEl).textContent = et("game.no_results")),
        this.detailEl.replaceChildren());
      return;
    }
    (!this.selected || !t.some((e) => e.id === this.selected)) &&
      (this.selected = t[0].id);
    for (const e of t.slice(0, 400)) {
      const n = rt("button", e.id === this.selected ? "on" : "", this.listEl);
      if (
        ((n.type = "button"),
        (n.dataset.entry = e.id),
        n.setAttribute("role", "option"),
        e.icon)
      ) {
        const s = rt("img", "", n);
        ((s.src = this.icons.urlFor(e.icon)), (s.alt = ""));
      }
      ((rt("span", "", n).textContent = e.name),
        (rt("small", "bw-ency-cat", n).textContent = this.categoryLabel(
          e.category,
        )),
        n.addEventListener("click", () => this.select(e.id)));
    }
    this.renderDetail();
  }
  categoryLabel(t) {
    return et(t === "recipes" ? "game.recipes" : `ui.${t}`);
  }
  select(t) {
    this.selected = t;
    for (const e of this.listEl.querySelectorAll("button[data-entry]"))
      e.classList.toggle("on", e.dataset.entry === t);
    this.renderDetail();
  }
  renderDetail() {
    const t = this.entries.find((s) => s.id === this.selected);
    if ((this.detailEl.replaceChildren(), !t)) return;
    const e = rt("h3", "", this.detailEl);
    if (t.icon) {
      const s = rt("img", "", e);
      ((s.src = this.icons.urlFor(t.icon)), (s.alt = ""));
    }
    rt("span", "", e).textContent = t.name;
    const n = rt("ul", "", this.detailEl);
    for (const s of t.facts) rt("li", "", n).textContent = s;
  }
  onListKey = (t) => {
    if (t.key !== "ArrowDown" && t.key !== "ArrowUp") return;
    t.preventDefault();
    const e = [...this.listEl.querySelectorAll("button[data-entry]")],
      n = e.findIndex((r) => r.dataset.entry === this.selected),
      s =
        e[
          Math.max(
            0,
            Math.min(e.length - 1, n + (t.key === "ArrowDown" ? 1 : -1)),
          )
        ];
    s?.dataset.entry && (this.select(s.dataset.entry), s.focus());
  };
}
const Ah = 271828,
  KE = 250;
// Saves are keyed by seed (see AM), so the active seed is remembered between
// visits. Players with no stored seed keep the original default world.
const SEED_KEY = "kingcraft:seed";
function readStoredSeed() {
  try {
    const v = Number(window.localStorage.getItem(SEED_KEY));
    return Number.isSafeInteger(v) && v > 0 ? v >>> 0 : null;
  } catch {
    return null;
  }
}
function storeSeed(seed) {
  try {
    window.localStorage.setItem(SEED_KEY, String(seed >>> 0));
  } catch {
    /* storage blocked: the world just won't be remembered */
  }
}
const MODE_KEY = "kingcraft:mode";
function readStoredMode() {
  try {
    return window.localStorage.getItem(MODE_KEY);
  } catch {
    return null;
  }
}
function storeMode(mode) {
  try {
    window.localStorage.setItem(MODE_KEY, mode);
  } catch {
    /* storage blocked */
  }
}
// Reload the game with the stored seed/mode (drops ?seed and ?mode from the URL).
function reloadWorld() {
  const url = new URL(window.location.href);
  (url.searchParams.delete("seed"),
    url.searchParams.delete("mode"),
    url.searchParams.delete("difficulty"),
    window.location.replace(url.toString()));
}
function randomSeed() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] || 1;
}
function jE(i) {
  const t = new URLSearchParams(i).get("seed");
  if (t === null) return readStoredSeed() ?? Ah;
  const e = Number(t);
  return Number.isSafeInteger(e) ? e >>> 0 : Ah;
}
function ZE(i) {
  const t = Math.floor(((i + 0.25) % 1) * 24 * 60);
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
async function JE() {
  const i = document.querySelector("#game-canvas"),
    t = document.querySelector("#ui-root");
  if (!i || !t)
    throw new Error(
      "Block World requires #game-canvas and #ui-root in index.html",
    );
  const e = new URLSearchParams(window.location.search),
    n = new Jy(jE(window.location.search)),
    s = (e.get("mode") ?? readStoredMode()) === "creative" ? "creative" : "survival",
    r = e.get("difficulty"),
    o = r === "peaceful" || r === "easy" || r === "hard" ? r : "normal",
    a = e.has("difficulty"),
    l = await oE(typeof indexedDB > "u" ? void 0 : indexedDB),
    c = AM(n.seedInt, s);
  touchWorld(c);
  let u = null,
    h = "";
  try {
    if (((u = await RM(l, c)), u))
      for (const [$, kt] of wM(u)) n.storedChunks.set($, kt);
  } catch ($) {
    ((u = null),
      n.storedChunks.clear(),
      (h = $ instanceof Error ? $.message : String($)),
      console.warn("Save could not be loaded, starting a new world:", h));
  }
  const d = zE(),
    p = HE();
  let g = OE(p, d);
  gh(g.language);
  let _ = Eh(g, d);
  // Before the game is created, because it builds the block atlas.
  await loadModels().catch(($) =>
    console.warn("Models could not be loaded, using painted ones:", $),
  );
  const f = new fb(i, n, {
    mode: s,
    quality: g.quality,
    renderDistance: g.renderDistance,
    difficulty: a ? o : g.difficulty,
  });
  u && f.restore(u);
  const m = Number(e.get("time"));
  e.has("time") && Number.isFinite(m) && m >= 0 && m < 1 && n.setTimeOfDay(m);
  const b = new xE(f.atlasCanvas);
  f.attachIcons(b);
  const S = new hE(t, b),
    E = new CE(t, b),
    N = _b();
  ((N.lookScale = g.sensitivity), (N.invertY = g.invertY), setKeyBindings(g.keys));
  const C = new Qb();
  (C.setVolume(g.volume), (f.events.onSound = ($, kt, vt) => C.play($, kt, vt)));
  const R = new iE();
  ja(S.root, g.hudScale);
  let U = "paused",
    atTitle = !0,
    titleYaw = 0,
    lastSpin = 0;
  const y = {};
  let v = 0,
    A = performance.now();
  const G = () => {
      document.pointerLockElement !== i &&
        (E.isOpen ||
          gt.isOpen ||
          St.isVisible ||
          Zt.isVisible ||
          (V.isVisible || V.show(), S.setPlaying(!1), (U = "paused")));
    },
    B = () => {
      if ((C.unlock(), leaveTitle(), _)) {
        (lockLandscape(), Bl(N, !0, y));
        return;
      }
      const $ = i.requestPointerLock();
      $ instanceof Promise && $.catch(() => G());
    },
    X = () => {
      _
        ? Bl(N, !1, y)
        : document.pointerLockElement === i && document.exitPointerLock();
    },
    q =
      () => `${et(f.mode === "creative" ? "ui.creative" : "ui.survival")} · ${et("ui.seed")} ${n.seedInt} · ${et(l.persistent ? (u ? "game.info_save_loaded" : "game.info_new_world") : "game.info_no_saving")}${_ || atTitle ? "" : `

${et("game.controls_desktop")}`}`,
    V = new LE(t, { title: et("game.title"), info: q(), onResume: B });
  V.show(et("ui.play"));
  const Q = ($) => {
      const { x: kt, y: At, z: Lt } = f.player.state.position;
      f.drops.spawn($, kt, At + 1.2, Lt);
    },
    W = () => ({
      title: et("ui.armor"),
      slots: f.equipment.slots,
      accepts: ($, kt) => f.equipment.accepts($, kt),
    }),
    dt = ($, kt, At) => {
      ((U = "inventory"),
        E.open(f.inventory, { craftSize: $, title: kt, extra: At }, Q),
        S.setPlaying(!1),
        X());
    },
    pt = () => {
      (E.close(), (U = "paused"), B());
    };
  ((f.events.onMining = ($) => {
    ($.kind === "broken" && earn("mine"),
      $.kind === "blocked" && S.toast(et("game.toast_stronger_tool")));
  }),
    (f.events.onPlaced = () => earn("place")),
    (f.events.onKilled = () => earn("kill")),
    (f.events.onInteract = ($) => {
      if ($.kind === "crafting") dt(3, et("game.crafting_table"));
      else if ($.kind === "bed")
        S.toast(et($.slept ? "game.toast_slept" : "game.toast_bed_day"));
      else if ($.kind === "container" && $.state.kind === "chest")
        dt(2, et("game.chest"), {
          title: et("game.chest"),
          slots: $.state.slots,
        });
      else if ($.kind === "container" && $.state.kind === "furnace") {
        const kt = $.state;
        dt(2, et("game.furnace"), {
          title: et("game.furnace_slots"),
          slots: kt.slots,
          accepts: mS,
          render: () => {
            const At = gS(kt);
            return At.lit
              ? et("game.furnace_burning", { fuel: At.fuel, smelt: At.smelt })
              : et("game.furnace_idle");
          },
        });
      }
    }));
  const St = new fE(t, () => {
    (St.hide(), f.respawn(), B());
  });
  ((f.events.onPlayerDamaged = ($, kt, At) => {
    At
      ? S.toast(et("game.toast_hit_by", { name: Xb(At.def.id), amount: $ }))
      : kt === "drown"
        ? S.toast(et("game.toast_drowning"))
        : kt === "starve" && S.toast(et("game.toast_starving"));
  }),
    (f.events.onDeath = ($) => {
      (E.isOpen && E.close(), (U = "paused"), St.show($));
      const kt = f.score.value;
      (kt > 0 &&
        window.parent !== window &&
        window.parent.postMessage(
          { source: "kingcraft", channel: "king", type: "gameover", score: kt },
          "*",
        ),
        V.hide(),
        X());
    }),
    (f.events.onPlaceFailed = ($) => {
      $ === "no-support"
        ? S.toast(et("game.toast_no_support"))
        : $ === "wrong-soil" && S.toast(et("game.toast_wrong_soil"));
    }));
  let Bt = xh(t, N, y, { canFly: f.player.canFly, onPause: X });
  const syncMobile = () => (V.setInfo(q()), _ ? showRotateHint(t) : hideRotateHint());
  (syncMobile(),
    window.matchMedia("(orientation: portrait)").addEventListener("change", (ev) => {
      // Turning the phone upright mid-game pauses it behind the rotate screen.
      ev.matches && _ && U === "playing" && X();
    }));
  const Zt = new VE(
      t,
      g,
      ($) => {
        const kt = $.language !== g.language;
        if (((g = $), kE(p, g), kt)) {
          (gh(g.language),
            V.relabel(),
            V.setInfo(q()),
            V.setButtons(Ut()),
            S.relabel(),
            St.relabel(),
            Zt.relabel(),
            gt.setLocale(g.language),
            Bt.detach(),
            (Bt = xh(t, N, y, { canFly: f.player.canFly, onPause: X })),
            Bt.setVisible(_ && U === "playing"),
            syncMobile());
          return;
        }
        ((f.difficulty = g.difficulty),
          f.setRenderDistance(g.renderDistance),
          f.setPixelRatioCap(Li[g.quality].pixelRatioCap),
          f.setQuality(g.quality),
          C.setVolume(g.volume),
          (N.lookScale = g.sensitivity),
          (N.invertY = g.invertY),
          setKeyBindings(g.keys),
          ja(S.root, g.hudScale),
          (_ = Eh(g, d)),
          syncMobile());
      },
      () => {
        (Zt.hide(), V.show());
      },
    ),
    Y = new CM(Cf, () => TM(l, c, f.saveFile()));
  // Mode and difficulty are chosen when a world is created, and stay in settings.
  const cw = new CreateWorldScreen(
    t,
    (opt) => {
      // The current world is saved and stays in the Worlds list.
      L.stop();
      g = { ...g, difficulty: opt.difficulty };
      kE(p, g);
      storeMode(opt.mode);
      // A new world gets a new random seed unless the player typed one.
      const newSeed = opt.seed ?? randomSeed();
      storeSeed(newSeed);
      touchWorld(AM(newSeed, opt.mode), opt.name);
      Y.now().catch(() => {}).finally(reloadWorld);
    },
    () => (cw.hide(), V.show()),
  );
  const ws = new WorldsScreen(t, {
    listKeys: () => l.keys(),
    onPlay: (seed, mode) =>
      window.confirm(et("game.world_switch_confirm")) &&
      (L.stop(),
      storeMode(mode),
      storeSeed(seed),
      Y.now().catch(() => {}).finally(reloadWorld)),
    onDelete: (key) => l.delete(key),
    onBack: () => (ws.hide(), V.show()),
  });
  // Achievements (kept in this browser) and the first-play tutorial hints.
  const achDone = readAch(),
    achScreen = new AchievementsScreen(t, achDone, () => (achScreen.hide(), V.show())),
    earn = (id) => {
      achDone.has(id) ||
        (achDone.add(id),
        writeAch(achDone),
        S.toast(`★ ${et("ui.achievement")}: ${et(`ach.${id}`)}`));
    };
  let tut = 0,
    tutT = 0,
    achPoll = 0,
    playMs = 0;
  try {
    window.localStorage.getItem(TUT_KEY) === "done" && (tut = 9);
  } catch {
    /* storage blocked */
  }
  const pollAch = (now, dt) => {
    if (U !== "playing" || atTitle) return;
    playMs += dt * 1e3;
    if (now - achPoll > 500) {
      achPoll = now;
      const slots = f.inventory.slots;
      for (const sl of slots) {
        if (!sl) continue;
        (sl.item === "log" || sl.item === "log_pine" || sl.item === "log_dune") && earn("wood");
        li(sl.item)?.kind === "pickaxe" && earn("pickaxe");
      }
      f.player.state.position.y < 24 && earn("deep");
    }
    const hint = (k) => S.toast(et(_ ? `${k}_touch` : k));
    if (tut === 0 && playMs > 1500) (hint("tut.move"), (tut = 1), (tutT = playMs));
    else if (tut === 1 && playMs - tutT > 5000) (hint("tut.break"), (tut = 2));
    else if (tut === 2 && achDone.has("mine")) (hint("tut.bag"), (tut = 3));
    else if (tut === 3 && achDone.has("craft")) {
      tut = 9;
      try {
        window.localStorage.setItem(TUT_KEY, "done");
      } catch {
        /* storage blocked */
      }
    }
  };
  ((Zt.gameMode = s),
    (Zt.onModeChange = (m) => {
      m === s ||
        (window.confirm(et("game.mode_change_confirm"))
          ? (L.stop(),
            storeMode(m),
            Y.now().catch(() => {}).finally(reloadWorld))
          : Zt.render());
    }));
  let it = !1;
  const gt = new $E(t, b, g.language, () => Pt()),
    vt = ($) => {
      ((it = $), (U = "book"), V.hide(), S.setPlaying(!1), gt.open(), X());
    },
    Pt = () => {
      (gt.close(), (U = "paused"), it ? V.show() : B());
    },
    // Title screen: play, encyclopedia, settings, new world.
    // Pause menu: resume, encyclopedia, settings, save and quit to title.
    Ut = () =>
      atTitle
        ? [
      { label: et("ui.encyclopedia"), onClick: () => vt(!0) },
      {
        label: et("ui.settings"),
        onClick: () => {
          (V.hide(), Zt.show(g));
        },
      },
      {
        label: et("ui.new_world"),
        onClick: () => (V.hide(), cw.show(s, g.difficulty)),
      },
      {
        label: et("ui.worlds"),
        onClick: () => (V.hide(), ws.show(c)),
      },
      {
        label: et("ui.achievements"),
        onClick: () => (V.hide(), achScreen.show()),
      },
          ]
        : [
      { label: et("ui.encyclopedia"), onClick: () => vt(!0) },
      {
        label: et("ui.settings"),
        onClick: () => {
          (V.hide(), Zt.show(g));
        },
      },
      {
        label: et("ui.achievements"),
        onClick: () => (V.hide(), achScreen.show()),
      },
      {
        label: et("ui.save_quit"),
        onClick: () => {
          (Y.now().catch(() => S.toast(et("game.toast_save_failed"))),
            enterTitle());
        },
      },
          ];
  const applyMenuMode = () => (
      V.setTitleMode(atTitle),
      V.setButtons(Ut()),
      V.setInfo(q()),
      S.root.classList.toggle("hidden", atTitle),
      (f.showHand = !atTitle)
    ),
    enterTitle = () => {
      ((atTitle = !0), (titleYaw = f.player.state.yaw), applyMenuMode(), V.show());
    },
    leaveTitle = () => {
      atTitle && ((atTitle = !1), (f.player.state.yaw = titleYaw), applyMenuMode());
    };
  ((titleYaw = f.player.state.yaw), applyMenuMode());
  (V.setButtons(Ut()),
    h && S.toast(et("game.toast_load_failed")),
    E.setCloseHandler(() => pt()),
    E.setCraftHandler(() => (C.play("craft", "wood"), earn("craft"))),
    S.enableHotbarTaps(($) => Yd(N, $, y)),
    (y.onToggleDebug = () => S.toggleDebug()),
    (y.onToggleInventory = () => {
      E.isOpen
        ? pt()
        : U === "playing" && dt(2, et("ui.inventory"), f.creative ? lE() : W());
    }),
    (y.onPauseChange = ($) => {
      if ((Bt.setVisible(_ && !$), !$)) {
        (E.isOpen && E.close(),
          gt.isOpen && gt.close(),
          (U = "playing"),
          V.hide(),
          S.setPlaying(!0));
        return;
      }
      (S.setPlaying(!1),
        !(U === "inventory" || U === "book" || St.isVisible) &&
          ((U = "paused"), V.show()));
    }));
  const Wt = yb(i, N, y, { canFly: f.player.canFly }),
    pe = ($) => {
      ($.code !== "Escape" && $.target instanceof HTMLInputElement) ||
        ($.code === "Escape" && E.isOpen
          ? ($.preventDefault(), pt())
          : $.code === "Escape" && gt.isOpen
            ? ($.preventDefault(), Pt())
            : $.code === "KeyJ" &&
              U === "playing" &&
              !$.repeat &&
              ($.preventDefault(), vt(!1)));
    },
    L = new nE(Rh, {
      tick: () => {
        U === "playing" && f.tick();
      },
      render: () => {
        const $ = performance.now();
        (R.add($ - A), N.locked && Y.tick(($ - A) / 1e3), (A = $));
        // The world slowly turns behind the title screen.
        (atTitle &&
          V.isVisible &&
          f.player.look(Math.min(0.05, ($ - lastSpin) / 1e3) * 0.08, 0),
          (lastSpin = $));
        pollGamepad(N, y, $, g.gamepad, f.player.canFly, X);
        pollAch($, Math.min(0.1, ($ - (padState.ach ?? $)) / 1e3));
        padState.ach = $;
        const kt = xb(N);
        (f.update({
          move: vb(N),
          dyaw: kt.dyaw,
          dpitch: kt.dpitch,
          attack: N.attack,
          uses: Mb(N),
          hotbarSlot: N.hotbarSlot,
          active: N.locked && U === "playing",
        }),
          f.render(),
          S.setHotbar(f.inventory.slots, f.inventory.selectedIndex),
          S.setMiningProgress(f.mining.progress),
          S.setVitals(
            f.creative
              ? null
              : {
                  health: f.stats.health,
                  maxHealth: Si,
                  hunger: f.stats.hunger,
                  maxHunger: Mi,
                  air: f.stats.air,
                  maxAir: Ei,
                  showAir: f.stats.air < Ei,
                  armor: f.stats.armorPoints,
                },
          ),
          E.isOpen && E.refresh());
        const At = performance.now();
        if (S.debugVisible && At - v >= KE) {
          v = At;
          const Lt = f.player.state,
            T = Lt.position,
            x = Math.floor(T.x),
            H = Math.floor(T.y),
            j = Math.floor(T.z),
            nt = f.streamStats,
            tt = Lt.flying
              ? "fly"
              : Lt.inWater
                ? "swim"
                : Lt.onGround
                  ? "ground"
                  : "air",
            Ct = f.target
              ? `${f.target.x} ${f.target.y} ${f.target.z} ${ce(n.getBlock(f.target.x, f.target.y, f.target.z)).name}`
              : "none";
          S.setDebug([
            `FPS ${L.fps.toFixed(0)}  ${f.mode}`,
            `XYZ ${T.x.toFixed(2)} ${T.y.toFixed(2)} ${T.z.toFixed(2)}  ${tt}`,
            `Biome ${yo[n.getBiome(x, j)]?.name ?? "unknown"}`,
            `Light sky ${n.getSkyLight(x, H, j)} block ${n.getBlockLight(x, H, j)}`,
            `Time ${ZE(n.dayFraction)}  day ${(n.dayFactor * 100).toFixed(0)}%`,
            `Chunks ${nt.loaded} loaded  ${nt.pending} pending`,
            `Creatures ${f.entities.entities.length}  night ${n.isNight ? "yes" : "no"}`,
            `Facing yaw ${((Lt.yaw * 180) / Math.PI).toFixed(0)} pitch ${((Lt.pitch * 180) / Math.PI).toFixed(0)}  target ${Ct}`,
            ...sE(
              R,
              {
                calls: f.renderer.info.render.calls,
                triangles: f.renderer.info.render.triangles,
                geometries: f.renderer.info.memory.geometries,
                textures: f.renderer.info.memory.textures,
              },
              nt,
              f.entities.entities.length,
              f.particles.particles.length,
            ),
            `Sound ${C.muted ? "off" : "on"}  quality ${f.quality}`,
          ]);
        }
      },
    }),
    me = () => {
      (f.resize(
        Math.max(1, window.innerWidth),
        Math.max(1, window.innerHeight),
      ),
        ja(S.root, g.hudScale));
    },
    te = () => {
      document.visibilityState === "hidden" && Y.now();
    },
    ee = () => {
      (Y.now(), L.stop(), Wt(), Bt.detach(), f.dispose());
    };
  (window.addEventListener("resize", me),
    window.addEventListener("keydown", pe),
    document.addEventListener("pointerlockerror", G),
    window.addEventListener("pagehide", ee, { once: !0 }),
    document.addEventListener("visibilitychange", te),
    me(),
    L.start(),
    window.parent !== window &&
      window.parent.postMessage({ source: "kingcraft", type: "ready" }, "*"));
}
function Th() {
  JE().catch((i) => {
    (console.error("Block World failed to start:", i),
      window.parent !== window &&
        window.parent.postMessage({ source: "kingcraft", type: "error" }, "*"));
  });
}
document.readyState === "loading"
  ? document.addEventListener("DOMContentLoaded", Th, { once: !0 })
  : Th();
