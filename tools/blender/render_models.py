# Render one PNG thumbnail per farm GLB into report-img/ (transparent bg, 3/4 view).
import bpy
import math
import os
from mathutils import Vector

try:
    HERE = os.path.dirname(os.path.abspath(__file__))
except NameError:
    HERE = os.getcwd()
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
SRC = os.path.join(ROOT, "public", "models", "farm")
DST = os.path.join(ROOT, "report-img")
os.makedirs(DST, exist_ok=True)

scene = bpy.context.scene


def wipe():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for coll in (bpy.data.meshes, bpy.data.armatures, bpy.data.cameras, bpy.data.lights):
        for item in list(coll):
            if item.users == 0:
                coll.remove(item)


def setup_world():
    if scene.world is None:
        scene.world = bpy.data.worlds.new("World")
    scene.world.use_nodes = True
    bg = scene.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.85, 0.92, 1.0, 1.0)
    bg.inputs[1].default_value = 0.75


def bbox_center_size():
    mins = Vector((1e9, 1e9, 1e9))
    maxs = Vector((-1e9, -1e9, -1e9))
    dg = bpy.context.evaluated_depsgraph_get()
    for ob in scene.objects:
        if ob.type != "MESH":
            continue
        ev = ob.evaluated_get(dg)
        for corner in ev.bound_box:
            w = ev.matrix_world @ Vector(corner)
            mins = Vector(map(min, mins, w))
            maxs = Vector(map(max, maxs, w))
    return (mins + maxs) / 2, maxs - mins


def render_one(path):
    wipe()
    setup_world()
    bpy.ops.import_scene.gltf(filepath=path)
    center, size = bbox_center_size()
    radius = max(size.length / 2, 0.4)

    # Sun
    bpy.ops.object.light_add(type="SUN", location=center + Vector((4, -3, 6)))
    sun = bpy.context.active_object
    sun.data.energy = 3.0
    sun.rotation_euler = (math.radians(52), math.radians(12), math.radians(38))

    # Camera at 3/4 view
    bpy.ops.object.camera_add(location=center + Vector((0.9, -1.35, 0.62)).normalized() * radius * 3.4)
    cam = bpy.context.active_object
    cam.data.lens = 42
    direction = center - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    scene.render.engine = "BLENDER_EEVEE"
    try:
        scene.eevee.taa_render_samples = 16
    except Exception:
        pass
    scene.render.resolution_x = 512
    scene.render.resolution_y = 384
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = "PNG"
    out = os.path.join(DST, os.path.splitext(os.path.basename(path))[0] + ".png")
    scene.render.filepath = out
    bpy.ops.render.render(write_still=True)
    print("RENDERED", out)


files = sorted(f for f in os.listdir(SRC) if f.endswith(".glb"))
for f in files:
    if os.path.exists(os.path.join(DST, os.path.splitext(f)[0] + ".png")):
        continue
    render_one(os.path.join(SRC, f))
print("RENDERS DONE", len(files))
