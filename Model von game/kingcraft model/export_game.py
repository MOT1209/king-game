"""
Collect the models the King Craft game uses into one small GLB, named by the game's own ids.
Run after items/, tools/, animals/ and monsters/ are built:

    blender -b -P export_game.py -- <kingcraft1>/src/assets

Writes models.glb (item nodes carry ``userData.icon``, their slot in the strip), icons.png
(one 16x16 inventory icon per item, left to right) and blocks.png (32x32 faces of the crafting
table and the furnace, in the order of BLOCK_FACES, which src/models.js repeats).
"""
import os
import sys

import bpy
import numpy as np

DIR = os.path.dirname(os.path.abspath(__file__))
for d in ("tools", "items"):
    sys.path.insert(0, os.path.join(DIR, d))
from toolart import TOOLS, tool_layers
from itemsgen.kit import Atlas, box_quads, camera, extrude_quads, make_material, make_mesh, pack_image, save_png, to_rgba
from itemsgen.models import model_for, thickness

OUT = os.path.abspath(sys.argv[sys.argv.index("--") + 1])
os.makedirs(OUT, exist_ok=True)

# game id -> catalog name
ITEMS = {
    "stick": "Stick", "coal": "Coal", "charcoal": "Charcoal", "raw_ferrite": "Raw Iron", "ferrite_ingot": "Iron Ingot",
    "raw_copper": "Raw Copper", "copper_ingot": "Copper Ingot", "raw_aurum": "Raw Gold", "aurum_ingot": "Gold Ingot",
    "aetherite_gem": "Diamond", "ember_dust": "Redstone Dust", "clay_ball": "Clay Ball", "brick": "Brick",
    "stone_shard": "Flint", "string": "String", "leather": "Leather", "feather": "Feather", "bone": "Bone",
    "wheat": "Wheat", "seeds": "Wheat Seeds", "cobbled_understone": "Cobbled Deepslate", "apple": "Apple",
    "bread": "Bread", "dewberry": "Chorus Fruit", "raw_meat": "Raw Beef", "cooked_meat": "Steak",
    "ferrite_shears": "Shears", "bow": "Bow", "arrow": "Arrow", "name_tag": "Name Tag", "ground_bone": "Bone Meal",
    "bucket": "Bucket", "water_bucket": "Water Bucket",
    "leather_head": "Leather Cap", "leather_chest": "Leather Tunic", "leather_legs": "Leather Pants",
    "leather_feet": "Leather Boots",
}
for tier, metal in (("ferrite", "Iron"), ("aurum", "Golden"), ("aetherite", "Diamond")):
    for slot, piece in (("head", "Helmet"), ("chest", "Chestplate"), ("legs", "Leggings"), ("feet", "Boots")):
        ITEMS["%s_%s" % (tier, slot)] = "%s %s" % (metal, piece)
TIERS = {"wood": "wood", "stone": "stone", "ferrite": "iron", "aurum": "gold", "aetherite": "diamond"}
# game creature id -> model in <folder>/export ("cluckhen_b" is the second look of the cluckhen)
CREATURES = {"woolback": "animals/sheep", "hornbleat": "animals/cow", "bramblehog": "animals/hog",
             "cluckhen": "animals/chicken", "cluckhen_b": "animals/rooster",
             "zombie": "monsters/zombie", "rattler": "monsters/skeleton", "creeper": "monsters/creeper"}

bpy.ops.wm.read_factory_settings(use_empty=True)
atlas = Atlas(256)
img = bpy.data.images.new("items", atlas.size, atlas.size, alpha=True)
mat = make_material("items", img, False)
icons = []


def add(game_id, sprite, quads):
    obj = bpy.data.objects.new(game_id, make_mesh(game_id, quads, mat))
    obj["icon"] = len(icons)
    icons.append(np.clip(sprite, 0, 1))
    bpy.context.scene.collection.objects.link(obj)


for game_id, name in ITEMS.items():
    sprite, boxes, tiles = model_for(name)
    add(game_id, sprite, box_quads(boxes, tiles, atlas, None) if boxes
        else extrude_quads(to_rgba(sprite, None), atlas, thickness(name)))
for game_tier, tier in TIERS.items():
    for tool in TOOLS:
        if tool == "spear":        # the game has no spear
            continue
        sprite, head = tool_layers(tier, tool)
        quads = []
        for mask, depth in ((~head, 1.25), (head, 2.25)):
            layer = sprite.copy()
            layer[~mask] = 0
            quads += extrude_quads(layer, atlas, depth)
        add("%s_%s" % (game_tier, tool), sprite, quads)
pack_image(img, atlas.pixels, os.path.join(bpy.app.tempdir, "items.png"))
save_png(np.hstack(icons), os.path.join(OUT, "icons.png"))

for creature, path in CREATURES.items():
    folder, animal = path.split("/")
    bpy.ops.import_scene.gltf(filepath=os.path.join(DIR, folder, "export", animal + ".glb"))
    root = next(o for o in bpy.context.selected_objects if o.parent is None)
    for child in root.children:
        child.name = child.name.replace(animal, creature, 1)
    root.name = creature

bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "models.glb"), export_format='GLB', export_extras=True,
                          export_animations=False, export_yup=True)
# (scene, face, fire): the blocks are full cubes, so the game shows them as six flat faces
BLOCK_FACES = [("crafting-table/crafting_table", "top", False), ("crafting-table/crafting_table", "side", False),
               ("crafting-table/crafting_table", "front", False), ("furnace/furnace", "top", False),
               ("furnace/furnace", "side", False), ("furnace/furnace", "front", False), ("furnace/furnace", "front", True)]
VIEWS = {"top": (0, 0, 5), "side": (5, 0, .5), "front": (0, -5, .5)}
faces, opened = [], None
for path, face, fire in BLOCK_FACES:
    if path != opened:
        bpy.ops.wm.open_mainfile(filepath=os.path.join(DIR, path + ".blend"))
        opened, scene = path, bpy.context.scene
        # even light from everywhere: the game adds its own shading per face
        world = scene.world = bpy.data.worlds.new("Even")
        world.use_nodes = True
        world.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
        burning = set(bpy.data.collections["Fire"].objects) if "Fire" in bpy.data.collections else set()
        scene.render.engine, scene.cycles.device, scene.cycles.samples = 'CYCLES', 'CPU', 64
        scene.cycles.use_denoising = False
        scene.view_settings.view_transform, scene.view_settings.look, scene.view_settings.exposure = 'Standard', 'None', 0
        scene.render.resolution_x = scene.render.resolution_y = 32
        scene.render.resolution_percentage = 100
        scene.render.image_settings.file_format, scene.render.image_settings.color_mode = 'PNG', 'RGBA'
    for ob in scene.objects:
        if ob in burning:
            ob.hide_render = not fire
        elif ob.type == 'LIGHT' or ob.name.startswith("Ground"):
            ob.hide_render = True
    scene.camera = camera("Face", VIEWS[face], (0, 0, .5), ortho=.97)      # just inside the edges
    if face == "top":
        scene.camera.rotation_euler = (0, 0, 0)
    scene.render.filepath = os.path.join(bpy.app.tempdir, "face.png")
    bpy.ops.render.render(write_still=True)
    shot = bpy.data.images.load(scene.render.filepath)
    px = np.empty(32 * 32 * 4, np.float32)
    shot.pixels.foreach_get(px)
    faces.append(np.flipud(px.reshape(32, 32, 4)))
    bpy.data.images.remove(shot)
sheet = np.hstack(faces)
assert sheet[..., 3].min() > .99, "a face does not fill its tile"
save_png(sheet, os.path.join(OUT, "blocks.png"))
print("DONE", len(icons), "items", len(CREATURES), "creatures", flush=True)
