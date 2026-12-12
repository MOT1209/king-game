# Batch 1: farmer (rigged) + chicken + cow + barn + silo + well + fence + tree + bush + rock
# Low-poly, flat colors, base origin (0,0,0), meters. Run: blender -b --factory-startup --python batch1.py
import bpy
import math
import os
from mathutils import Vector

try:
    HERE = os.path.dirname(os.path.abspath(__file__))
except NameError:
    HERE = os.getcwd()
OUT = os.path.normpath(os.path.join(HERE, "..", "..", "public", "models", "farm"))
os.makedirs(OUT, exist_ok=True)
print("OUT =", OUT)


def wipe():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.armatures, bpy.data.actions):
        for item in list(coll):
            if item.users == 0:
                coll.remove(item)


def mat(name, hexrgb):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    r = ((hexrgb >> 16) & 255) / 255
    g = ((hexrgb >> 8) & 255) / 255
    b = (hexrgb & 255) / 255
    bsdf.inputs["Base Color"].default_value = (r, g, b, 1)
    bsdf.inputs["Roughness"].default_value = 1.0
    return m


def flat(obj):
    if obj.type == "MESH":
        for p in obj.data.polygons:
            p.use_smooth = False
    return obj


def box(name, loc, dims, material, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material:
        o.data.materials.append(material)
    return flat(o)


def cyl(name, loc, radius, depth, material, rot=(0, 0, 0), vertices=10, radius2=None):
    bpy.ops.mesh.primitive_cone_add(location=loc, rotation=rot, vertices=vertices,
                                    radius1=radius, radius2=radius if radius2 is None else radius2, depth=depth)
    o = bpy.context.active_object
    o.name = name
    if material:
        o.data.materials.append(material)
    return flat(o)


def cone(name, loc, radius, depth, material, rot=(0, 0, 0), vertices=8):
    bpy.ops.mesh.primitive_cone_add(location=loc, rotation=rot, vertices=vertices,
                                    radius1=radius, radius2=0.0, depth=depth)
    o = bpy.context.active_object
    o.name = name
    if material:
        o.data.materials.append(material)
    return flat(o)


def ball(name, loc, scale, material, ico=False):
    if ico:
        bpy.ops.mesh.primitive_ico_sphere_add(location=loc, subdivisions=1)
    else:
        bpy.ops.mesh.primitive_uv_sphere_add(location=loc, segments=10, ring_count=7)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material:
        o.data.materials.append(material)
    return flat(o)


def assign(obj, material):
    if material:
        obj.data.materials.append(material)
    return obj


def key_rot(obj, action_name, frames_rots, data_path):
    """frames_rots: [(frame, euler)] on obj.rotation_euler"""
    act = bpy.data.actions.get(action_name) or bpy.data.actions.new(action_name)
    obj.animation_data_create()
    obj.animation_data.action = act
    for f, rot in frames_rots:
        obj.rotation_euler = rot
        obj.keyframe_insert(data_path="rotation_euler", frame=f)


def export_model(name):
    bpy.ops.object.select_all(action="SELECT")
    path = os.path.join(OUT, name + ".glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True,
                              export_apply=True, export_yup=True, export_animations=True)
    print("EXPORTED", path)


# ─── Farmer (rigged: Idle / Walk / Water / Harvest) ───────────────────────
def farmer():
    wipe()
    skin = mat("skin", 0xE6B088)
    shirt = mat("shirt", 0x2FB6CF)
    pants = mat("pants", 0x0E3A48)
    straw = mat("straw", 0xE8C46A)
    boot = mat("boot", 0x5A3A24)

    box("legL", (-0.14, 0, 0.36), (0.2, 0.22, 0.68), pants)
    box("legR", (0.14, 0, 0.36), (0.2, 0.22, 0.68), pants)
    box("bootL", (-0.14, -0.03, 0.05), (0.21, 0.3, 0.1), boot)
    box("bootR", (0.14, -0.03, 0.05), (0.21, 0.3, 0.1), boot)
    box("torso", (0, 0, 1.02), (0.56, 0.32, 0.66), shirt)
    box("armL", (-0.36, 0, 1.02), (0.15, 0.16, 0.58), shirt)
    box("armR", (0.36, 0, 1.02), (0.15, 0.16, 0.58), shirt)
    box("handL", (-0.36, 0, 0.69), (0.15, 0.16, 0.1), skin)
    box("handR", (0.36, 0, 0.69), (0.15, 0.16, 0.1), skin)
    box("head", (0, 0, 1.6), (0.46, 0.46, 0.46), skin)
    box("nose", (0, -0.26, 1.58), (0.1, 0.08, 0.1), skin)
    cyl("hatBrim", (0, 0, 1.86), 0.44, 0.06, straw, vertices=12)
    cyl("hatTop", (0, 0, 1.97), 0.25, 0.2, straw, vertices=12)

    arm_data = bpy.data.armatures.new("FarmerArmature")
    arm = bpy.data.objects.new("FarmerArmature", arm_data)
    bpy.context.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode="EDIT")
    bones = [
        ("hips", (0, 0, 0.78), (0, 0, 1.0), None),
        ("spine", (0, 0, 1.0), (0, 0, 1.38), "hips"),
        ("head", (0, 0, 1.42), (0, 0, 1.86), "spine"),
        ("legL", (-0.14, 0, 0.78), (-0.14, 0, 0.08), "hips"),
        ("legR", (0.14, 0, 0.78), (0.14, 0, 0.08), "hips"),
        ("armL", (-0.36, 0, 1.3), (-0.38, 0, 0.78), "spine"),
        ("armR", (0.36, 0, 1.3), (0.38, 0, 0.78), "spine"),
    ]
    for bname, head, tail, parent in bones:
        b = arm_data.edit_bones.new(bname)
        b.head = head
        b.tail = tail
        if parent:
            b.parent = arm_data.edit_bones[parent]
    bpy.ops.object.mode_set(mode="OBJECT")

    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    bpy.ops.object.select_all(action="DESELECT")
    for o in meshes:
        o.select_set(True)
    arm.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.parent_set(type="ARMATURE_AUTO")

    # Actions on pose bones
    bpy.ops.object.mode_set(mode="POSE")
    pb = arm.pose.bones

    def bone_keys(action_name, bone_name, keys):
        act = bpy.data.actions.get(action_name) or bpy.data.actions.new(action_name)
        arm.animation_data_create()
        arm.animation_data.action = act
        for frame, rot in keys:
            bone = pb[bone_name]
            bone.rotation_mode = "XYZ"
            bone.rotation_euler = rot
            bone.keyframe_insert(data_path="rotation_euler", frame=frame)

    R = math.radians
    sw = [(0, (R(28), 0, 0)), (6, (0, 0, 0)), (12, (R(-28), 0, 0)), (18, (0, 0, 0)), (24, (R(28), 0, 0))]
    sw_arm = [(f, (-r[0] * 0.75, 0, 0)) for f, r in sw]
    bone_keys("Walk", "legL", sw)
    bone_keys("Walk", "legR", [(f, (-r[0], 0, 0)) for f, r in sw])
    bone_keys("Walk", "armL", sw_arm)
    bone_keys("Walk", "armR", [(f, (-r[0] * 0.75, 0, 0)) for f, r in sw])
    bone_keys("Idle", "armL", [(0, (R(3), 0, 0)), (24, (R(-3), 0, 0)), (48, (R(3), 0, 0))])
    bone_keys("Idle", "armR", [(0, (R(-3), 0, 0)), (24, (R(3), 0, 0)), (48, (R(-3), 0, 0))])
    bone_keys("Water", "armR", [(0, (0, 0, 0)), (8, (R(-70), 0, 0)), (16, (R(-95), 0, 0)), (28, (R(-40), 0, 0)), (36, (0, 0, 0))])
    bone_keys("Water", "spine", [(0, (0, 0, 0)), (12, (R(14), 0, 0)), (36, (0, 0, 0))])
    bone_keys("Harvest", "armR", [(0, (0, 0, 0)), (10, (R(-150), 0, 0)), (20, (R(-30), 0, 0)), (30, (R(-150), 0, 0)), (38, (0, 0, 0))])
    bone_keys("Harvest", "spine", [(0, (0, 0, 0)), (10, (R(-8), 0, 0)), (20, (R(22), 0, 0)), (38, (0, 0, 0))])
    bpy.ops.object.mode_set(mode="OBJECT")
    export_model("farmer")


# ─── Chicken (Peck) ────────────────────────────────────────────────────────
def chicken():
    wipe()
    white = mat("feather", 0xFAF3E3)
    wing_m = mat("wing", 0xEAD9B8)
    beak_m = mat("beak", 0xF59E0B)
    comb_m = mat("comb", 0xE23B3B)
    ball("body", (0, 0, 0.34), (0.3, 0.36, 0.27), white)
    ball("tail", (0, 0.3, 0.52), (0.16, 0.2, 0.22), wing_m)
    ball("wingL", (-0.28, 0.02, 0.36), (0.08, 0.22, 0.16), wing_m)
    ball("wingR", (0.28, 0.02, 0.36), (0.08, 0.22, 0.16), wing_m)
    head = ball("chicken_head", (0, -0.3, 0.58), (0.17, 0.17, 0.17), white)
    cone("beak", (0, -0.48, 0.56), 0.07, 0.16, beak_m, rot=(math.radians(90), 0, 0), vertices=6)
    ball("comb", (0, -0.3, 0.74), (0.05, 0.12, 0.08), comb_m)
    cyl("legL", (-0.1, 0, 0.08), 0.025, 0.18, beak_m, vertices=6)
    cyl("legR", (0.1, 0, 0.08), 0.025, 0.18, beak_m, vertices=6)
    key_rot(head, "Peck", [(0, (0, 0, 0)), (8, (math.radians(38), 0, 0)), (14, (0, 0, 0)),
                           (28, (0, 0, 0)), (36, (math.radians(38), 0, 0)), (44, (0, 0, 0))], "rotation_euler")
    export_model("chicken")


# ─── Cow (Eat) ─────────────────────────────────────────────────────────────
def cow():
    wipe()
    hide = mat("hide", 0xF2F2F2)
    spot_m = mat("spot", 0x2B2B2B)
    horn_m = mat("horn", 0xE8E0C8)
    pink = mat("pink", 0xF2A7B8)
    box("body", (0, 0, 1.0), (0.85, 1.5, 0.85), hide)
    box("spot1", (0.44, -0.25, 1.1), (0.03, 0.45, 0.4), spot_m)
    box("spot2", (-0.44, 0.3, 0.95), (0.03, 0.5, 0.35), spot_m)
    box("spot3", (0, 0.45, 1.44), (0.4, 0.4, 0.03), spot_m)
    head = box("cow_head", (0, -0.95, 1.15), (0.5, 0.45, 0.5), hide)
    box("muzzle", (0, -1.12, 0.98), (0.42, 0.18, 0.3), pink)
    cone("hornL", (-0.3, -0.9, 1.45), 0.06, 0.22, horn_m, rot=(0, math.radians(35), 0), vertices=6)
    cone("hornR", (0.3, -0.9, 1.45), 0.06, 0.22, horn_m, rot=(0, math.radians(-35), 0), vertices=6)
    box("earL", (-0.36, -0.88, 1.28), (0.2, 0.1, 0.08), pink)
    box("earR", (0.36, -0.88, 1.28), (0.2, 0.1, 0.08), pink)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl("leg", (sx * 0.28, sy * 0.55, 0.3), 0.09, 0.6, hide, vertices=8)
    ball("udder", (0, 0.45, 0.62), (0.24, 0.28, 0.2), pink)
    cyl("tail", (0, 0.82, 1.05), 0.04, 0.7, hide, rot=(math.radians(18), 0, 0), vertices=6)
    key_rot(head, "Eat", [(0, (0, 0, 0)), (12, (math.radians(30), 0, 0)), (24, (math.radians(6), 0, 0)),
                          (36, (math.radians(32), 0, 0)), (48, (0, 0, 0))], "rotation_euler")
    export_model("cow")


# ─── Barn ──────────────────────────────────────────────────────────────────
def barn():
    wipe()
    red = mat("barnRed", 0x9B3B3B)
    roof_m = mat("roof", 0x5A2F2F)
    dark = mat("dark", 0x2F1D1D)
    trim = mat("trim", 0xF5E9D0)
    box("body", (0, 0, 0.95), (3.2, 2.4, 1.9), red)
    cone("roof", (0, 0, 2.45), 2.35, 1.25, roof_m, rot=(0, 0, math.radians(45)), vertices=4)
    box("door", (0, -1.22, 0.65), (0.95, 0.08, 1.3), dark)
    box("doorTrimL", (-0.52, -1.23, 0.65), (0.08, 0.06, 1.36), trim)
    box("doorTrimR", (0.52, -1.23, 0.65), (0.08, 0.06, 1.36), trim)
    box("window", (0, -1.22, 1.55), (0.5, 0.07, 0.45), trim)
    box("hayDoor", (0, -1.22, 2.05), (0.55, 0.07, 0.5), dark)
    export_model("barn")


# ─── Silo ──────────────────────────────────────────────────────────────────
def silo():
    wipe()
    body_m = mat("siloBody", 0xC9B26B)
    top_m = mat("siloTop", 0x8E7A44)
    band = mat("siloBand", 0x8E7A44)
    cyl("body", (0, 0, 1.3), 1.0, 2.6, body_m, vertices=12)
    cone("top", (0, 0, 3.05), 1.15, 0.9, top_m, vertices=12)
    cyl("band1", (0, 0, 0.9), 1.03, 0.1, band, vertices=12)
    cyl("band2", (0, 0, 1.8), 1.03, 0.1, band, vertices=12)
    box("chute", (0, -1.05, 0.9), (0.35, 0.25, 1.2), top_m, rot=(math.radians(12), 0, 0))
    export_model("silo")


# ─── Well ──────────────────────────────────────────────────────────────────
def well():
    wipe()
    stone = mat("stone", 0x8D8D8D)
    water_m = mat("water", 0x3D8FD8)
    wood = mat("wood", 0x7A4B2A)
    dark = mat("dark", 0x2F1D1D)
    cyl("wall", (0, 0, 0.38), 0.95, 0.75, stone, vertices=10)
    cyl("rim", (0, 0, 0.78), 1.02, 0.1, stone, vertices=10)
    cyl("hole", (0, 0, 0.84), 0.72, 0.04, dark, vertices=12)
    cyl("water", (0, 0, 0.82), 0.68, 0.04, water_m, vertices=12)
    box("postL", (-0.7, 0, 1.15), (0.12, 0.12, 1.5), wood)
    box("postR", (0.7, 0, 1.15), (0.12, 0.12, 1.5), wood)
    cyl("roller", (0, 0, 1.65), 0.07, 1.5, wood, rot=(0, math.radians(90), 0), vertices=8)
    cone("roof", (0, 0, 2.05), 1.2, 0.6, wood, rot=(0, 0, math.radians(45)), vertices=4)
    cyl("bucket", (0, 0, 1.1), 0.16, 0.24, wood, vertices=8)
    export_model("well")


# ─── Fence segment (length 4 along X, base origin center) ─────────────────
def fence_seg():
    wipe()
    wood = mat("wood", 0x9A6A3A)
    for x in (-2.0, 0.0, 2.0):
        box("post", (x, 0, 0.55), (0.16, 0.16, 1.1), wood)
    for z in (0.34, 0.78):
        box("rail", (0, 0, z), (4.0, 0.075, 0.075), wood)
    export_model("fence")


# ─── Tree / Bush / Rock ────────────────────────────────────────────────────
def tree():
    wipe()
    wood = mat("wood", 0x7A4B2A)
    leaf = mat("leaf", 0x2F7A3C)
    leaf2 = mat("leaf2", 0x3E9A4C)
    cyl("trunk", (0, 0, 1.1), 0.26, 2.2, wood, vertices=7, radius2=0.18)
    cone("c1", (0, 0, 2.9), 1.5, 2.2, leaf, vertices=8)
    cone("c2", (0, 0, 4.1), 1.1, 1.9, leaf2, vertices=8)
    cone("c3", (0, 0, 5.1), 0.7, 1.5, leaf, vertices=8)
    export_model("tree")


def bush():
    wipe()
    leaf = mat("leaf", 0x3E8A45)
    leaf2 = mat("leaf2", 0x57A85E)
    ball("b1", (0, 0, 0.45), (0.55, 0.55, 0.5), leaf, ico=True)
    ball("b2", (0.42, 0.15, 0.35), (0.38, 0.38, 0.35), leaf2, ico=True)
    ball("b3", (-0.4, -0.1, 0.38), (0.4, 0.4, 0.36), leaf, ico=True)
    ball("b4", (0.05, -0.35, 0.3), (0.34, 0.34, 0.3), leaf2, ico=True)
    export_model("bush")


def rock():
    wipe()
    stone = mat("stone", 0x8D8D8D)
    stone2 = mat("stone2", 0xA8A8A8)
    r = ball("rock", (0, 0, 0.3), (0.8, 0.65, 0.5), stone, ico=True)
    ball("rock2", (0.55, 0.2, 0.18), (0.4, 0.35, 0.28), stone2, ico=True)
    export_model("rock")


farmer()
chicken()
cow()
barn()
silo()
well()
fence_seg()
tree()
bush()
rock()
print("BATCH1 DONE")
