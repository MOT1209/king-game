"""
Build every item (1703, tools excluded) as a real 3D model in Blender.

Block-like items are box models (itemsgen/models.py, itemsgen/iso.py); every other item
is its 16x16 sprite extruded into a solid.  All items share one texture atlas and two
materials, so the game needs a single texture and few draw calls.

Run:
    blender -b -P build_items.py

Outputs (next to this script):
    items.blend              all items on a labelled grid, one collection per category
    textures/<slug>.png      16x16 inventory icons
    renders/<slug>.png       96x96 Blender render of each 3D item
    renders/items_sheet.png  all items in one image
    renders/items_34.png     close-up of a mixed selection
    export/items.glb         all meshes, one node per slug, origin at the item centre
    export/items_atlas.png   the shared atlas (also embedded in the GLB)
    export/items.json        slug -> name, category, kind, blend, atlas cell of the icon
"""
import json
import math
import os
import re
import sys

import bpy
import numpy as np
from mathutils import Matrix

DIR = os.path.dirname(os.path.abspath(__file__))
if DIR not in sys.path:
    sys.path.insert(0, DIR)

from itemsgen.catalog import CATEGORY_TITLES, build_catalog
from itemsgen.kit import (CELL, Atlas, add_lights, box_quads, camera, extrude_quads, make_material,
                          make_mesh, pack_image, render, save_png, to_rgba)
from itemsgen.models import model_for, thickness

RENDER_DIR = os.path.join(DIR, "renders")
TEX_DIR = os.path.join(DIR, "textures")
EXPORT_DIR = os.path.join(DIR, "export")
for d in (RENDER_DIR, TEX_DIR, EXPORT_DIR):
    os.makedirs(d, exist_ok=True)

COLS = 47
CELL_RENDER = 96

# Translucent items: (name test, alpha of the most common colour, alpha of the rest)
TRANSLUCENT = [
    (lambda n: n in ("Glass", "Glass Pane"), 0.12, 0.9),
    (lambda n: n == "Tinted Glass", 0.75, 0.75),
    (lambda n: "Stained Glass" in n, 0.45, 0.9),
    (lambda n: n == "Ice", 0.7, 0.8),
    (lambda n: n in ("Slime Block", "Honey Block"), 0.55, 0.75),
]

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.name = "Items"

_SLUG_SEEN = {}


def slugify(name, category):
    s = name.lower().replace("'", "").replace("(", "").replace(")", "")
    s = re.sub(r"[^a-z0-9]+", "_", s).strip("_")[:80] or "item"
    if _SLUG_SEEN.get(s, name) != name:
        s = "%s__%s" % (s, category)
    assert s not in _SLUG_SEEN, "duplicate slug " + s
    _SLUG_SEEN[s] = name
    return s


def translucency(name):
    return next((r[1:] for r in TRANSLUCENT if r[0](name)), None)


# ----------------------------------------------------------------------------
# Build
# ----------------------------------------------------------------------------
catalog = build_catalog()
ROWS = math.ceil(len(catalog) / COLS)
atlas = Atlas()
atlas_img = bpy.data.images.new("items_atlas", atlas.size, atlas.size, alpha=True)
mats = {b: make_material("items_blend" if b else "items_cutout", atlas_img, b) for b in (False, True)}
collections = {}
manifest, objects = {}, []
# block-like items are shown from the classic isometric angle, flat items face the camera
ISO_VIEW = Matrix.Rotation(math.radians(30), 4, 'X') @ Matrix.Rotation(math.radians(-45), 4, 'Z') @ Matrix.Scale(0.6, 4)
FLAT_VIEW = Matrix.Scale(0.92, 4)

for idx, entry in enumerate(catalog):
    name, cat = entry["name"], entry["category"]
    slug = slugify(name, cat)
    sprite, boxes, tiles = model_for(name)
    alphas = translucency(name)
    save_png(sprite, os.path.join(TEX_DIR, slug + ".png"))
    icon = atlas.add(np.clip(sprite, 0, 1).astype(np.float32))
    if boxes:
        quads = box_quads(boxes, tiles, atlas, alphas)
    else:
        rgba = to_rgba(sprite, alphas)
        quads = extrude_quads(rgba, atlas, thickness(name))
    obj = bpy.data.objects.new(slug, make_mesh(slug, quads, mats[bool(alphas)]))
    obj["item_name"], obj["category"] = name, cat
    if cat not in collections:
        collections[cat] = bpy.data.collections.new(CATEGORY_TITLES[cat])
        scene.collection.children.link(collections[cat])
    collections[cat].objects.link(obj)
    row, col = divmod(idx, COLS)
    view = Matrix.Translation(((col + .5 - COLS / 2), 0, (ROWS / 2 - row - .5))) @ (ISO_VIEW if boxes else FLAT_VIEW)
    objects.append((obj, view))
    manifest[slug] = {"name": name, "category": cat, "kind": "block" if boxes else "flat",
                      "blend": bool(alphas), "icon": icon}

pack_image(atlas_img, atlas.pixels, os.path.join(EXPORT_DIR, "items_atlas.png"))
print("items", len(objects), "atlas cells", len(atlas.cells),
      "tris", sum(len(o.data.polygons) * 2 for o, _ in objects), flush=True)

# export at the origin, before the objects are laid out on the display grid
bpy.ops.export_scene.gltf(filepath=os.path.join(EXPORT_DIR, "items.glb"), export_format='GLB',
                          export_extras=True, export_animations=False, export_yup=True)
with open(os.path.join(EXPORT_DIR, "items.json"), "w", encoding="utf-8") as f:
    json.dump({"atlas": {"size": atlas.size, "columns": atlas.cols, "cell": CELL, "border": 1, "tile": 16},
               "items": manifest}, f, ensure_ascii=False, separators=(",", ":"))

# ----------------------------------------------------------------------------
# Display scene and renders
# ----------------------------------------------------------------------------
for obj, view in objects:
    obj.matrix_world = view

add_lights()
sheet_cam = camera("CamSheet", (0, -20, 0), (0, 0, 0), ortho=max(COLS, ROWS))
close_cam = camera("Cam34", (-9, -15, 4), (-13, 0, -1.5), lens=50)
render(sheet_cam, COLS * CELL_RENDER, ROWS * CELL_RENDER, os.path.join(RENDER_DIR, "items_sheet.png"), atlas_img)
render(close_cam, 1600, 1000, os.path.join(RENDER_DIR, "items_34.png"), atlas_img, transparent=False)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(DIR, "items.blend"), compress=True)

# cut the sheet into one picture per item
sheet = bpy.data.images.load(os.path.join(RENDER_DIR, "items_sheet.png"))
px = np.empty(len(sheet.pixels), dtype=np.float32)
sheet.pixels.foreach_get(px)
px = np.flipud(px.reshape(ROWS * CELL_RENDER, COLS * CELL_RENDER, 4))
for idx, (obj, _) in enumerate(objects):
    r, c = (v * CELL_RENDER for v in divmod(idx, COLS))
    save_png(px[r:r + CELL_RENDER, c:c + CELL_RENDER], os.path.join(RENDER_DIR, obj.name + ".png"))
print("DONE", len(objects), flush=True)
