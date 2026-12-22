# Export the football stadium for the penalty game (public/models/penalty/stadium.glb).
# Run: blender -b "Model von game/3d/Foßball/malab.glb.blend" --python tools/blender/export_penalty_stadium.py
# The .blend is only read, never saved. Only the half behind the north goal is kept
# (the camera always faces it), and the goal line is moved to the origin.
import bmesh
import bpy
import os
from mathutils import Matrix

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "public", "models", "penalty", "stadium.glb")
KEEP = {"Stand_Upper", "Stand_Lower", "Facade_Roof", "Pitch", "AdBoards", "Corner_Flags", "Scoreboard_N"}
GOAL_LINE_Y = 52.5
MIN_Y = 20
MAX_TEXTURE = 1024

for o in list(bpy.data.objects):
    if o.name not in KEEP:
        bpy.data.objects.remove(o, do_unlink=True)

for o in bpy.data.objects:
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bm.transform(o.matrix_world)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if max(v.co.y for v in f.verts) < MIN_Y], context="FACES")
    bm.transform(Matrix.Translation((0, -GOAL_LINE_Y, 0)))
    bm.to_mesh(o.data)
    bm.free()
    o.matrix_world = Matrix.Identity(4)

for img in bpy.data.images:
    if max(img.size) > MAX_TEXTURE:
        k = MAX_TEXTURE / max(img.size)
        img.scale(round(img.size[0] * k), round(img.size[1] * k))

os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(
    filepath=OUT, export_format="GLB", export_image_format="WEBP", export_image_quality=80,
    export_apply=True, export_cameras=False, export_lights=False, export_animations=False,
)
print("STADIUM", os.path.getsize(OUT))
