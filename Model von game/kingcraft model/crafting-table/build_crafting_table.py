"""
Build a Minecraft-style Crafting Table block in Blender (procedural + tiny 16x16 pixel-art textures).

Run:
    blender -b -P build_crafting_table.py
    FURNACE_QUICK=1 blender -b -P build_crafting_table.py     (fast low-quality test render)

Outputs (next to this script):
    crafting_table.blend
    textures/planks_side.png, textures/planks_top.png
    renders/crafting_table.png
    renders/crafting_table_top.png
"""
import bpy
import bmesh
import math
import os
import random
from mathutils import Vector

import numpy as np

DIR = os.path.dirname(os.path.abspath(__file__))
RENDER_DIR = os.path.join(DIR, "renders")
TEX_DIR = os.path.join(DIR, "textures")
os.makedirs(RENDER_DIR, exist_ok=True)
os.makedirs(TEX_DIR, exist_ok=True)
random.seed(11)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.name = "CraftingTable"


# ----------------------------------------------------------------------------
# Helpers
# ----------------------------------------------------------------------------
def set_input(node, names, value):
    for n in names:
        if n in node.inputs:
            node.inputs[n].default_value = value
            return True
    return False


def principled(mat):
    return next(n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')


def look_at(obj, target):
    d = Vector(target) - obj.location
    obj.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()


# ----------------------------------------------------------------------------
# 16x16 pixel-art textures (numpy -> PNG)
# ----------------------------------------------------------------------------
def make_planks(base=(166, 124, 76), seed=3):
    """Four horizontal boards with seams, joints and grain (sRGB 0..255)."""
    rng = np.random.default_rng(seed)
    size = 16
    px = np.zeros((size, size, 4), dtype=np.float32)
    px[..., 3] = 1.0
    for y in range(size):
        board = y // 4
        tint = 0.94 + 0.05 * ((board * 7) % 3)
        joint_x = (4 + board * 5) % 16
        for x in range(size):
            c = np.array(base, dtype=np.float32) * tint
            if y % 4 == 0:                      # horizontal seam (top row of each board)
                c = c * 0.70
            if x == joint_x:                    # staggered vertical joint
                c = c * 0.78
            c = c + rng.integers(-8, 9)         # grain noise
            if rng.random() < 0.07:             # darker streak
                c = c - 15
            px[y, x, :3] = np.clip(c, 0, 255) / 255.0
    return px


def make_top():
    px = make_planks(base=(176, 134, 84), seed=17)
    line = np.array([72, 52, 30], dtype=np.float32) / 255.0
    for i in (0, 5, 10, 15):                    # 3x3 grid lines
        px[:, i, :3] = line
        px[i, :, :3] = line
    return px


def new_image(name, arr, path):
    h, w = arr.shape[:2]
    img = bpy.data.images.new(name, w, h, alpha=False)
    img.pixels.foreach_set(arr.reshape(-1))
    img.filepath_raw = path
    img.file_format = 'PNG'
    img.save()
    try:
        img.pack()
    except Exception as exc:
        print("pack skipped:", exc)
    return img


IMG_SIDE = new_image("planks_side", make_planks(), os.path.join(TEX_DIR, "planks_side.png"))
IMG_TOP = new_image("planks_top", make_top(), os.path.join(TEX_DIR, "planks_top.png"))


# ----------------------------------------------------------------------------
# Materials
# ----------------------------------------------------------------------------
def make_tex_mat(name, img, rough=0.78, bump_strength=0.25):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nodes, links = nt.nodes, nt.links
    bsdf = principled(m)

    tex = nodes.new('ShaderNodeTexImage')
    tex.image = img
    tex.interpolation = 'Closest'
    tex.location = (-420, 160)
    links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])

    bump = nodes.new('ShaderNodeBump')
    bump.location = (-200, -220)
    bump.inputs['Strength'].default_value = bump_strength
    bump.inputs['Distance'].default_value = 0.012
    links.new(tex.outputs['Color'], bump.inputs['Height'])
    links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])

    set_input(bsdf, ['Roughness'], rough)
    set_input(bsdf, ['Specular IOR Level', 'Specular'], 0.3)
    return m


def make_plain(name, color, rough=0.5, metallic=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = principled(m)
    set_input(bsdf, ['Base Color'], (*color, 1.0))
    set_input(bsdf, ['Roughness'], rough)
    set_input(bsdf, ['Metallic'], metallic)
    return m


MAT_SIDE = make_tex_mat("PlanksSide", IMG_SIDE)
MAT_TOP = make_tex_mat("PlanksTop", IMG_TOP)
MAT_METAL = make_plain("ToolMetal", (0.52, 0.54, 0.58), rough=0.38, metallic=0.75)
MAT_WOOD = make_plain("ToolHandle", (0.075, 0.038, 0.018), rough=0.7)
MAT_GROUND = make_plain("Ground", (0.030, 0.028, 0.028), rough=0.55)


# ----------------------------------------------------------------------------
# Geometry helpers
# ----------------------------------------------------------------------------
def make_prism(name, pts_xz, y0, y1, mat):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    v0 = [bm.verts.new((x, y0, z)) for x, z in pts_xz]
    v1 = [bm.verts.new((x, y1, z)) for x, z in pts_xz]
    n = len(pts_xz)
    bm.faces.new(v0)
    bm.faces.new(list(reversed(v1)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([v0[i], v0[j], v1[j], v1[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    if mat:
        obj.data.materials.append(mat)
    return obj


def make_box(name, size, loc, mat, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    o.rotation_euler = rot
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    o.data.materials.append(mat)
    return o


# ----------------------------------------------------------------------------
# Table body (1 m cube, origin at bottom centre)
# ----------------------------------------------------------------------------
root = bpy.data.objects.new("CraftingTable", None)
root.empty_display_type = 'PLAIN_AXES'
root.empty_display_size = 0.2
scene.collection.objects.link(root)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.5))
body = bpy.context.active_object
body.name = "Table_Body"
body.data.materials.append(MAT_SIDE)   # slot 0: sides + bottom
body.data.materials.append(MAT_TOP)    # slot 1: top with 3x3 grid

# soft bevel on the cube edges
bev = body.modifiers.new("Bevel", 'BEVEL')
bev.width = 0.012
bev.segments = 2
bev.limit_method = 'ANGLE'
bev.angle_limit = math.radians(40)
bpy.context.view_layer.objects.active = body
bpy.ops.object.modifier_apply(modifier=bev.name)

for p in body.data.polygons:
    p.material_index = 1 if p.normal.z > 0.9 else 0


def remap_uvs(obj):
    """Bevel scrambles UVs: re-project each flat face to the full 16x16 texture (0..1)."""
    me = obj.data
    uv = me.uv_layers.active.data
    for poly in me.polygons:
        n = poly.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        tang = [i for i in range(3) if i != ax]
        loops = list(poly.loop_indices)
        if abs(n[ax]) <= 0.99:
            # bevel strip: sample a flat board-coloured patch of the texture
            for k, li in enumerate(loops):
                uv[li].uv = (0.12 + 0.08 * (k % 2), 0.78 + 0.08 * (k // 2 % 2))
            continue
        us = [me.vertices[me.loops[li].vertex_index].co[tang[0]] for li in loops]
        vs = [me.vertices[me.loops[li].vertex_index].co[tang[1]] for li in loops]
        u0, u1, v0, v1 = min(us), max(us), min(vs), max(vs)
        for li in loops:
            co = me.vertices[me.loops[li].vertex_index].co
            u = (co[tang[0]] - u0) / (u1 - u0) if u1 > u0 else 0.0
            v = (co[tang[1]] - v0) / (v1 - v0) if v1 > v0 else 0.0
            uv[li].uv = (u, v)


remap_uvs(body)

body.parent = root
print("Body material slots:", [m.name for m in body.data.materials], "polys:", len(body.data.polygons))


# ----------------------------------------------------------------------------
# Tools relief on the two visible sides (front = -Y, right = +X)
# ----------------------------------------------------------------------------
def build_tools(tag, angle):
    grp = bpy.data.objects.new(f"Tools_{tag}", None)
    grp.empty_display_size = 0.1
    scene.collection.objects.link(grp)
    grp.parent = root
    grp.rotation_euler = (0.0, 0.0, angle)

    # --- saw: toothed blade + wooden handle, tilted in the face plane ---
    L, H, teeth, depth = 0.30, 0.075, 10, 0.016
    d = L / teeth
    pts = [(-L / 2, depth)]
    for i in range(teeth):
        xs = -L / 2 + i * d
        pts.append((xs + d * 0.5, 0.0))
        pts.append((xs + d, depth))
    pts.append((L / 2, H))
    pts.append((-L / 2, H))

    saw_pivot = bpy.data.objects.new(f"Saw_{tag}", None)
    saw_pivot.empty_display_size = 0.05
    scene.collection.objects.link(saw_pivot)
    saw_pivot.parent = grp
    saw_pivot.location = (-0.165, -0.504, 0.415)
    saw_pivot.rotation_euler = (0.0, math.radians(-32), 0.0)

    blade = make_prism(f"SawBlade_{tag}", pts, -0.005, 0.005, MAT_METAL)
    blade.parent = saw_pivot
    handle_pts = [(L / 2 - 0.03, -0.020), (L / 2 + 0.075, -0.020),
                  (L / 2 + 0.075, H + 0.030), (L / 2 - 0.03, H + 0.030)]
    handle = make_prism(f"SawHandle_{tag}", handle_pts, -0.008, 0.008, MAT_WOOD)
    handle.parent = saw_pivot

    # --- hammer: wooden handle + metal head ---
    hammer_pivot = bpy.data.objects.new(f"Hammer_{tag}", None)
    hammer_pivot.empty_display_size = 0.05
    scene.collection.objects.link(hammer_pivot)
    hammer_pivot.parent = grp
    hammer_pivot.location = (0.255, -0.505, 0.335)
    hammer_pivot.rotation_euler = (0.0, math.radians(8), 0.0)

    h_handle = make_box(f"HammerHandle_{tag}", (0.036, 0.009, 0.24), (0.0, 0.0, -0.02), MAT_WOOD)
    h_handle.parent = hammer_pivot
    h_head = make_box(f"HammerHead_{tag}", (0.15, 0.020, 0.062), (0.0, -0.003, 0.115), MAT_METAL)
    h_head.parent = hammer_pivot

    return grp


build_tools("Front", 0.0)
build_tools("Right", math.radians(90))


# ----------------------------------------------------------------------------
# Stage
# ----------------------------------------------------------------------------
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
ground = bpy.context.active_object
ground.name = "Ground"
ground.data.materials.append(MAT_GROUND)


def add_area(name, loc, energy, size, color, target=(0, 0, 0.5)):
    data = bpy.data.lights.new(name, 'AREA')
    data.energy = energy
    data.shape = 'DISK'
    data.size = size
    data.color = color
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = loc
    look_at(obj, target)
    return obj


add_area("Key_Light", (-1.9, -2.4, 2.7), 175.0, 1.8, (1.0, 0.94, 0.86))
add_area("Fill_Light", (2.8, -2.0, 1.5), 32.0, 2.6, (0.78, 0.87, 1.0))
add_area("Rim_Light", (1.0, 2.6, 2.4), 185.0, 1.5, (0.72, 0.84, 1.0))


def add_camera(name, loc, target, lens):
    data = bpy.data.cameras.new(name)
    data.lens = lens
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = loc
    look_at(obj, target)
    return obj


cam_main = add_camera("Camera_Main", (1.62, -2.35, 1.58), (0.0, 0.0, 0.47), 62)
cam_top = add_camera("Camera_Top", (0.95, -1.55, 3.05), (0.0, 0.0, 0.50), 60)
scene.camera = cam_main

world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes.get("Background")
if bg:
    bg.inputs['Color'].default_value = (0.010, 0.010, 0.013, 1.0)
    bg.inputs['Strength'].default_value = 1.0


# ----------------------------------------------------------------------------
# Render setup
# ----------------------------------------------------------------------------
QUICK = os.environ.get("FURNACE_QUICK", "0") == "1"

scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 10 if QUICK else 16
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.03
scene.cycles.use_denoising = True
try:
    scene.cycles.denoiser = 'OPENIMAGEDENOISE'
except Exception as exc:
    print("denoiser:", exc)
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGB'
try:
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
except Exception as exc:
    print("view settings:", exc)


def render_to(filename, cam, res):
    scene.camera = cam
    scene.render.resolution_x = res
    scene.render.resolution_y = res
    scene.render.resolution_percentage = 100
    scene.render.filepath = os.path.join(RENDER_DIR, filename)
    print("Rendering:", scene.render.filepath, flush=True)
    bpy.ops.render.render(write_still=True)
    print("Rendered:", scene.render.filepath, flush=True)


if QUICK:
    render_to("crafting_table.png", cam_main, 560)
else:
    render_to("crafting_table.png", cam_main, 900)
    render_to("crafting_table_top.png", cam_top, 800)

scene.camera = cam_main
blend_path = os.path.join(DIR, "crafting_table.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("Saved:", blend_path)
print("DONE")
