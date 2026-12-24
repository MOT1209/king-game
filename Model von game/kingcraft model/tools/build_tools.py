"""
Build the 30 tools (6 kinds x 5 tiers) as 3D models: original pixel art (toolart.py),
extruded with a thicker head than handle.

Run:
    blender -b -P build_tools.py

Outputs (next to this script):
    tools.blend
    textures/<tier>_<tool>.png   16x16 inventory icons
    renders/tools.png            3/4 view, renders/tools_icons.png front view
    export/tools.glb             one node per tool, origin at the centre
    export/tools_atlas.png       shared atlas (also embedded in the GLB)
"""
import math
import os
import sys

import bpy
from mathutils import Matrix

DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, DIR)
from toolart import TIERS, TOOLS, tool_layers      # also puts ../items on sys.path
from itemsgen.kit import (Atlas, add_lights, camera, extrude_quads, make_material, make_mesh, pack_image,
                          render, save_png)

for d in ("textures", "renders", "export"):
    os.makedirs(os.path.join(DIR, d), exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.name = "Tools"
atlas = Atlas(256)
img = bpy.data.images.new("tools_atlas", atlas.size, atlas.size, alpha=True)
mat = make_material("tools", img, False)

objects = []
for row, tier in enumerate(TIERS):
    for col, tool in enumerate(TOOLS):
        slug = "%s_%s" % (tier, tool)
        sprite, head = tool_layers(tier, tool)
        save_png(sprite, os.path.join(DIR, "textures", slug + ".png"))
        quads = []
        for mask, depth in ((~head, 1.25), (head, 2.25)):
            layer = sprite.copy()
            layer[~mask] = 0
            quads += extrude_quads(layer, atlas, depth)
        obj = bpy.data.objects.new(slug, make_mesh(slug, quads, mat))
        obj["tier"], obj["tool"] = tier, tool
        scene.collection.objects.link(obj)
        objects.append((obj, Matrix.Translation(((col - 2.5) * 1.15, 0, (2 - row) * 1.15))))

pack_image(img, atlas.pixels, os.path.join(DIR, "export", "tools_atlas.png"))
bpy.ops.export_scene.gltf(filepath=os.path.join(DIR, "export", "tools.glb"), export_format='GLB',
                          export_extras=True, export_animations=False, export_yup=True)

add_lights()
front = camera("CamFront", (0, -20, 0), (0, 0, 0), ortho=7.1)
for obj, place in objects:
    obj.matrix_world = place
render(front, 1400, 1180, os.path.join(DIR, "renders", "tools_icons.png"), img)
for obj, place in objects:
    obj.matrix_world = place @ Matrix.Rotation(math.radians(-35), 4, 'Z')
main = camera("Cam34", (2, -15, 4), (0, 0, 0), lens=70)
render(main, 1600, 1300, os.path.join(DIR, "renders", "tools.png"), img, transparent=False)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(DIR, "tools.blend"), compress=True)
assert len(objects) == 30
assert all(abs(o.dimensions.y - 2.25 / 16) < 1e-4 for o, _ in objects), "tool thickness is wrong"
print("DONE", len(objects), "tris", sum(len(o.data.polygons) * 2 for o, _ in objects), flush=True)
