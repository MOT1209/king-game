"""
Build a Minecraft-style Furnace block in Blender (procedural, no external assets).

Run:
    blender -b -P build_furnace.py

Outputs (next to this script):
    furnace.blend
    renders/furnace_lit.png
    renders/furnace_unlit.png
"""
import bpy
import bmesh
import math
import os
import random
from mathutils import Vector, noise

DIR = os.path.dirname(os.path.abspath(__file__))
RENDER_DIR = os.path.join(DIR, "renders")
os.makedirs(RENDER_DIR, exist_ok=True)
random.seed(7)

# ----------------------------------------------------------------------------
# Scene reset
# ----------------------------------------------------------------------------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.name = "Furnace"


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


def move_to_collection(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)


# ----------------------------------------------------------------------------
# Materials
# ----------------------------------------------------------------------------
def make_cobblestone():
    """Grey cobblestone: Voronoi cells with dark mortar gaps + bump."""
    m = bpy.data.materials.new("Cobblestone")
    m.use_nodes = True
    nt = m.node_tree
    nodes, links = nt.nodes, nt.links
    bsdf = principled(m)

    tc = nodes.new('ShaderNodeTexCoord')
    tc.location = (-1100, 0)

    vor = nodes.new('ShaderNodeTexVoronoi')
    vor.feature = 'DISTANCE_TO_EDGE'
    vor.voronoi_dimensions = '3D'
    vor.inputs['Scale'].default_value = 6.0
    vor.inputs['Randomness'].default_value = 0.92
    vor.location = (-850, 120)
    links.new(tc.outputs['Object'], vor.inputs['Vector'])

    # break up the cell edges a little with noise
    nz = nodes.new('ShaderNodeTexNoise')
    nz.inputs['Scale'].default_value = 16.0
    nz.inputs['Detail'].default_value = 3.0
    nz.location = (-850, -220)
    links.new(tc.outputs['Object'], nz.inputs['Vector'])

    m1 = nodes.new('ShaderNodeMath'); m1.operation = 'MULTIPLY'
    m1.inputs[1].default_value = 0.022; m1.location = (-650, -220)
    links.new(nz.outputs['Fac'], m1.inputs[0])

    m2 = nodes.new('ShaderNodeMath'); m2.operation = 'SUBTRACT'
    m2.inputs[1].default_value = 0.011; m2.location = (-500, -220)
    links.new(m1.outputs[0], m2.inputs[0])

    add = nodes.new('ShaderNodeMath'); add.operation = 'ADD'
    add.location = (-360, 40)
    links.new(vor.outputs['Distance'], add.inputs[0])
    links.new(m2.outputs[0], add.inputs[1])

    ramp = nodes.new('ShaderNodeValToRGB')
    ramp.location = (-200, 120)
    ramp.color_ramp.interpolation = 'EASE'
    els = ramp.color_ramp.elements
    els[0].position = 0.0
    els[0].color = (0.004, 0.004, 0.005, 1.0)
    els[1].position = 0.085
    els[1].color = (0.150, 0.150, 0.165, 1.0)
    e = ramp.color_ramp.elements.new(0.012); e.color = (0.030, 0.030, 0.036, 1.0)
    e = ramp.color_ramp.elements.new(0.036); e.color = (0.075, 0.075, 0.085, 1.0)
    links.new(add.outputs[0], ramp.inputs['Fac'])
    links.new(ramp.outputs['Color'], bsdf.inputs['Base Color'])

    bump = nodes.new('ShaderNodeBump')
    bump.location = (-200, -260)
    bump.inputs['Strength'].default_value = 0.8
    bump.inputs['Distance'].default_value = 0.035
    links.new(vor.outputs['Distance'], bump.inputs['Height'])
    links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])

    set_input(bsdf, ['Roughness'], 0.82)
    set_input(bsdf, ['Specular IOR Level', 'Specular'], 0.35)
    return m


def make_dark_stone():
    """Dark firebox interior / soot."""
    m = bpy.data.materials.new("FireboxInterior")
    m.use_nodes = True
    nt = m.node_tree
    nodes, links = nt.nodes, nt.links
    bsdf = principled(m)

    tc = nodes.new('ShaderNodeTexCoord')
    nz = nodes.new('ShaderNodeTexNoise')
    nz.inputs['Scale'].default_value = 9.0
    nz.inputs['Detail'].default_value = 4.0
    nz.location = (-650, 0)
    links.new(tc.outputs['Object'], nz.inputs['Vector'])

    ramp = nodes.new('ShaderNodeValToRGB')
    ramp.location = (-420, 0)
    els = ramp.color_ramp.elements
    els[0].position = 0.35; els[0].color = (0.010, 0.009, 0.009, 1.0)
    els[1].position = 0.70; els[1].color = (0.050, 0.040, 0.034, 1.0)
    links.new(nz.outputs['Fac'], ramp.inputs['Fac'])
    links.new(ramp.outputs['Color'], bsdf.inputs['Base Color'])
    set_input(bsdf, ['Roughness'], 0.92)
    set_input(bsdf, ['Specular IOR Level', 'Specular'], 0.15)
    return m


def make_flame():
    """Emissive fire with a vertical gradient read from the 'flame_grad' attribute."""
    m = bpy.data.materials.new("Flame")
    m.use_nodes = True
    nt = m.node_tree
    nodes, links = nt.nodes, nt.links
    for n in list(nodes):
        nodes.remove(n)

    out = nodes.new('ShaderNodeOutputMaterial'); out.location = (520, 0)
    em = nodes.new('ShaderNodeEmission'); em.location = (300, 0)
    em.inputs['Strength'].default_value = 2.5

    attr = nodes.new('ShaderNodeAttribute'); attr.location = (-420, 0)
    attr.attribute_name = "flame_grad"

    ramp = nodes.new('ShaderNodeValToRGB'); ramp.location = (-180, 0)
    ramp.color_ramp.interpolation = 'EASE'
    els = ramp.color_ramp.elements
    els[0].position = 0.00; els[0].color = (1.00, 0.62, 0.13, 1.0)
    els[1].position = 1.00; els[1].color = (0.32, 0.015, 0.0, 1.0)
    e = ramp.color_ramp.elements.new(0.35); e.color = (1.00, 0.32, 0.025, 1.0)
    e = ramp.color_ramp.elements.new(0.72); e.color = (1.00, 0.11, 0.006, 1.0)

    links.new(attr.outputs['Fac'], ramp.inputs['Fac'])
    links.new(ramp.outputs['Color'], em.inputs['Color'])
    links.new(em.outputs['Emission'], out.inputs['Surface'])
    return m


def make_ember():
    m = bpy.data.materials.new("Ember")
    m.use_nodes = True
    nt = m.node_tree
    nodes, links = nt.nodes, nt.links
    for n in list(nodes):
        nodes.remove(n)
    out = nodes.new('ShaderNodeOutputMaterial')
    em = nodes.new('ShaderNodeEmission')
    em.inputs['Color'].default_value = (1.0, 0.14, 0.008, 1.0)
    em.inputs['Strength'].default_value = 1.1
    links.new(em.outputs['Emission'], out.inputs['Surface'])
    return m


def make_ground():
    m = bpy.data.materials.new("Ground")
    m.use_nodes = True
    bsdf = principled(m)
    set_input(bsdf, ['Base Color'], (0.028, 0.030, 0.036, 1.0))
    set_input(bsdf, ['Roughness'], 0.55)
    set_input(bsdf, ['Specular IOR Level', 'Specular'], 0.4)
    return m


MAT_COBBLE = make_cobblestone()
MAT_INNER = make_dark_stone()
MAT_FLAME = make_flame()
MAT_EMBER = make_ember()
MAT_GROUND = make_ground()


# ----------------------------------------------------------------------------
# Geometry helpers
# ----------------------------------------------------------------------------
def arch_poly(x0, x1, z0, z1, r, seg=7):
    """Rounded-top rectangle outline in the XZ plane (counter-clockwise)."""
    pts = [(x0, z0), (x1, z0), (x1, z1 - r)]
    for i in range(1, seg + 1):
        a = math.radians(90.0 * i / seg)
        pts.append((x1 - r + r * math.cos(a), z1 - r + r * math.sin(a)))
    for i in range(0, seg + 1):
        a = math.radians(90.0 + 90.0 * i / seg)
        pts.append((x0 + r + r * math.cos(a), z1 - r + r * math.sin(a)))
    if (pts[-1][0], pts[-1][1]) == (x0, z0):
        pts.pop()
    return pts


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


def boolean_cut(target, cutter):
    mod = target.modifiers.new("cut", 'BOOLEAN')
    mod.operation = 'DIFFERENCE'
    mod.solver = 'EXACT'
    mod.object = cutter
    try:
        mod.material_mode = 'TRANSFER'
    except Exception as exc:
        print("material_mode not set:", exc)
    bpy.context.view_layer.objects.active = target
    target.select_set(True)
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(cutter, do_unlink=True)


# ----------------------------------------------------------------------------
# Furnace body (1 m x 1 m x 1 m, front faces -Y)
# ----------------------------------------------------------------------------
root = bpy.data.objects.new("Furnace", None)
root.empty_display_type = 'PLAIN_AXES'
root.empty_display_size = 0.2
scene.collection.objects.link(root)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.5))
body = bpy.context.active_object
body.name = "Furnace_Body"
body.data.materials.append(MAT_COBBLE)

# Triangulate first: booleans on n-gons with holes can leave bad triangles
bpy.context.view_layer.objects.active = body
body.select_set(True)
tri = body.modifiers.new("tri", 'TRIANGULATE')
tri.quad_method = 'FIXED'
bpy.ops.object.modifier_apply(modifier=tri.name)

# Lower firebox opening: 8 px wide, 6 px tall, rounded top (1 px = 1/16 m)
cutter = make_prism("cut_firebox", arch_poly(-0.25, 0.25, 0.125, 0.5, 0.10), -0.70, -0.33, MAT_INNER)
boolean_cut(body, cutter)

# Upper vent opening: 4 px wide, 4 px tall
cutter = make_prism("cut_vent", arch_poly(-0.125, 0.125, 0.625, 0.875, 0.045), -0.70, -0.39, MAT_INNER)
boolean_cut(body, cutter)

# Round hole on the top face (chimney)
bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.15, depth=0.24, location=(0, 0, 1.0))
cutter = bpy.context.active_object
cutter.name = "cut_top"
cutter.data.materials.append(MAT_INNER)
boolean_cut(body, cutter)

# NOTE: no bevel modifier here; beveling the boolean result with the recessed
# openings produced a dark spike on the front face. Keep the crisp voxel look.
print("Body polys:", len(body.data.polygons), flush=True)
body.parent = root
print("Body material slots:", [m.name for m in body.data.materials])


# ----------------------------------------------------------------------------
# Fire (flames + embers), kept in a separate collection so it can be hidden
# ----------------------------------------------------------------------------
fire_col = bpy.data.collections.new("Fire")
scene.collection.children.link(fire_col)

BASE_Z = 0.135


def make_flame(name, x, y, height, radius, tilt):
    bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=radius, radius2=0.0,
                                    depth=height, location=(0, 0, 0))
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (1.0, 0.60, 1.0)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    # move the origin to the base of the cone
    for v in obj.data.vertices:
        v.co.z += height * 0.5
    obj.data.update()

    sub = obj.modifiers.new("sub", 'SUBSURF')
    sub.levels = 2
    bpy.ops.object.modifier_apply(modifier=sub.name)

    seed = random.uniform(0, 100)
    for v in obj.data.vertices:
        n1 = noise.noise(Vector((v.co.x * 8 + seed, v.co.y * 8, v.co.z * 5)))
        n2 = noise.noise(Vector((v.co.x * 8 + seed + 40, v.co.y * 8 + 17, v.co.z * 5)))
        t = v.co.z / height
        amp = 0.016 * (1.0 - 0.55 * t)
        v.co.x += n1 * amp * 2.0
        v.co.z += n2 * amp * 1.2
        v.co.y = v.co.y * 1.0
    obj.data.update()

    attr = obj.data.color_attributes.new(name="flame_grad", type='FLOAT_COLOR', domain='POINT')
    for i, v in enumerate(obj.data.vertices):
        t = max(0.0, min(1.0, v.co.z / height))
        attr.data[i].color = (t, t, t, 1.0)

    for p in obj.data.polygons:
        p.use_smooth = True

    obj.data.materials.append(MAT_FLAME)
    obj.location = (x, y, BASE_Z)
    obj.rotation_euler = (0.0, tilt, 0.0)
    obj.parent = root
    move_to_collection(obj, fire_col)
    return obj


flames = [
    # x,      y,      height, radius, tilt
    (-0.168, -0.405, 0.16, 0.060, 0.16),
    (-0.086, -0.398, 0.27, 0.070, -0.05),
    (0.000,  -0.415, 0.33, 0.076, 0.02),
    (0.088,  -0.398, 0.25, 0.068, 0.07),
    (0.168,  -0.408, 0.15, 0.058, -0.18),
]
for i, (fx, fy, fh, fr, ft) in enumerate(flames):
    make_flame(f"Flame_{i + 1}", fx, fy, fh, fr, ft)

# ember bed
embers = [(-0.19, -0.40, 0.030), (-0.12, -0.44, 0.028), (-0.04, -0.38, 0.034),
          (0.03, -0.43, 0.026), (0.10, -0.39, 0.032), (0.17, -0.43, 0.028),
          (0.21, -0.37, 0.022)]
for i, (ex, ey, er) in enumerate(embers):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=er, location=(ex, ey, BASE_Z - 0.005))
    o = bpy.context.active_object
    o.name = f"Ember_{i + 1}"
    o.scale = (1.25, 1.0, 0.55)
    o.rotation_euler = (random.uniform(-0.3, 0.3), random.uniform(-0.3, 0.3), random.uniform(0, 3.14))
    o.data.materials.append(MAT_EMBER)
    o.parent = root
    move_to_collection(o, fire_col)


# ----------------------------------------------------------------------------
# Stage: ground, lights, camera, world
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


add_area("Key_Light", (-1.9, -2.4, 2.7), 300.0, 1.8, (1.0, 0.95, 0.88))
add_area("Fill_Light", (2.8, -2.0, 1.5), 55.0, 2.6, (0.78, 0.87, 1.0))
add_area("Rim_Light", (1.0, 2.6, 2.4), 330.0, 1.5, (0.72, 0.84, 1.0))

cam_data = bpy.data.cameras.new("Camera")
cam_data.lens = 62
cam = bpy.data.objects.new("Camera", cam_data)
scene.collection.objects.link(cam)
cam.location = (1.65, -2.35, 1.55)
look_at(cam, (0.0, 0.0, 0.47))
scene.camera = cam

world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes.get("Background")
if bg:
    bg.inputs['Color'].default_value = (0.008, 0.010, 0.014, 1.0)
    bg.inputs['Strength'].default_value = 1.0


# ----------------------------------------------------------------------------
# Render setup
# ----------------------------------------------------------------------------
QUICK = os.environ.get("FURNACE_QUICK", "0") == "1"

scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 10 if QUICK else 18
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.03
scene.cycles.use_denoising = True
try:
    scene.cycles.denoiser = 'OPENIMAGEDENOISE'
except Exception as exc:
    print("denoiser:", exc)
scene.render.resolution_x = 560 if QUICK else 900
scene.render.resolution_y = 560 if QUICK else 900
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGB'
try:
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
except Exception as exc:
    print("view settings:", exc)


def render_to(filename):
    scene.render.filepath = os.path.join(RENDER_DIR, filename)
    print("Rendering:", scene.render.filepath, flush=True)
    bpy.ops.render.render(write_still=True)
    print("Rendered:", scene.render.filepath, flush=True)


def set_fire_visible(visible):
    for o in fire_col.objects:
        o.hide_render = not visible
        o.hide_viewport = not visible


# Unlit furnace (skipped in quick test mode)
if not QUICK:
    set_fire_visible(False)
    render_to("furnace_unlit.png")

# Lit furnace
set_fire_visible(True)
render_to("furnace_lit.png")

# Save the .blend with the lit furnace visible
blend_path = os.path.join(DIR, "furnace.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("Saved:", blend_path)
print("DONE")
