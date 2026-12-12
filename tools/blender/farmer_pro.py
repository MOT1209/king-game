# Professional farmer v2: bevelled low-poly, face/outfit details, rigged + polished Idle/Walk/Water/Harvest.
# Run headless or GUI: blender -b --factory-startup --python farmer_pro.py  (exports farmer.glb)
import bpy
import math
import os

try:
    HERE = os.path.dirname(os.path.abspath(__file__))
except NameError:
    HERE = os.getcwd()
OUT = os.path.normpath(os.path.join(HERE, "..", "..", "public", "models", "farm"))
os.makedirs(OUT, exist_ok=True)
R = math.radians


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
    bsdf.inputs["Base Color"].default_value = (((hexrgb >> 16) & 255) / 255, ((hexrgb >> 8) & 255) / 255, (hexrgb & 255) / 255, 1)
    bsdf.inputs["Roughness"].default_value = 0.9
    return m


def bevel(o, w=0.02):
    mod = o.modifiers.new("bev", "BEVEL")
    mod.width = w
    mod.segments = 2
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier=mod.name)
    return o


def finish(o, material, smooth=False, bev=0.0):
    if material:
        o.data.materials.append(material)
    for p in o.data.polygons:
        p.use_smooth = smooth
    if bev > 0:
        bevel(o, bev)
    return o


def box(name, loc, dims, material, rot=(0, 0, 0), bev=0.02):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(o, material, bev=bev)


def cyl(name, loc, r_bottom, r_top, depth, material, rot=(0, 0, 0), vertices=10, bev=0.0, smooth=False):
    bpy.ops.mesh.primitive_cone_add(location=loc, rotation=rot, vertices=vertices,
                                    radius1=r_bottom, radius2=r_top, depth=depth)
    o = bpy.context.active_object
    o.name = name
    return finish(o, material, smooth=smooth, bev=bev)


def ball(name, loc, scale, material, smooth=True):
    bpy.ops.mesh.primitive_uv_sphere_add(location=loc, segments=14, ring_count=10, scale=scale)
    o = bpy.context.active_object
    o.name = name
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(o, material, smooth=smooth)


def build():
    wipe()
    skin = mat("skin", 0xEFBE96)
    shirt_m = mat("shirt", 0xC2453A)
    denim = mat("denim", 0x3D5A99)
    straw = mat("straw", 0xEBCB7A)
    boot_m = mat("boot", 0x4F3220)
    belt_m = mat("belt", 0x6B4226)
    gold = mat("gold", 0xF2C14E)
    dark = mat("dark", 0x2B2118)
    pink = mat("cheek", 0xF5A08C)
    scarf_m = mat("scarf", 0xE8B33C)
    hair_m = mat("hair", 0x6B4226)

    # Boots + legs (jeans)
    for sx, tag in ((-1, "L"), (1, "R")):
        box(f"boot{tag}", (sx * 0.15, -0.04, 0.06), (0.22, 0.34, 0.12), boot_m, bev=0.03)
        ball(f"toe{tag}", (sx * 0.15, -0.19, 0.07), (0.11, 0.09, 0.07), boot_m, smooth=False)
        cyl(f"leg{tag}", (sx * 0.15, 0, 0.42), 0.095, 0.125, 0.64, denim, vertices=8, smooth=True)
    # Pelvis + belt + buckle
    box("pelvis", (0, 0, 0.74), (0.46, 0.3, 0.24), denim, bev=0.04)
    box("belt", (0, 0, 0.87), (0.48, 0.32, 0.09), belt_m, bev=0.02)
    box("buckle", (0, -0.17, 0.87), (0.14, 0.03, 0.07), gold, bev=0.01)
    # Torso (shirt) — tapered, flattened front-back
    torso = cyl("torso", (0, 0, 1.13), 0.235, 0.29, 0.52, shirt_m, vertices=10, smooth=True)
    torso.scale = (1.0, 0.72, 1.0)
    bpy.context.view_layer.objects.active = torso
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    # Overall bib + straps
    box("bib", (0, -0.185, 1.14), (0.32, 0.05, 0.3), denim, bev=0.015)
    box("strapL", (-0.11, -0.185, 1.36), (0.08, 0.04, 0.2), denim, rot=(R(-6), 0, 0), bev=0.01)
    box("strapR", (0.11, -0.185, 1.36), (0.08, 0.04, 0.2), denim, rot=(R(-6), 0, 0), bev=0.01)
    # Neckerchief
    cyl("scarf", (0, -0.1, 1.4), 0.15, 0.05, 0.14, scarf_m, rot=(R(55), 0, 0), vertices=8, smooth=True)
    ball("scarfKnot", (0, -0.19, 1.37), (0.05, 0.04, 0.05), scarf_m, smooth=False)
    # Arms: shoulder ball, sleeve, forearm, hand
    for sx, tag in ((-1, "L"), (1, "R")):
        ball(f"shoulder{tag}", (sx * 0.33, 0, 1.33), (0.13, 0.13, 0.13), shirt_m)
        cyl(f"upperArm{tag}", (sx * 0.37, 0, 1.18), 0.085, 0.095, 0.32, shirt_m, rot=(0, 0, R(-sx * 6)), vertices=8, smooth=True)
        ball(f"elbow{tag}", (sx * 0.4, 0, 1.02), (0.075, 0.075, 0.075), shirt_m, smooth=False)
        cyl(f"forearm{tag}", (sx * 0.41, 0, 0.9), 0.065, 0.075, 0.26, skin, rot=(0, 0, R(-sx * 4)), vertices=8, smooth=True)
        ball(f"hand{tag}", (sx * 0.42, 0, 0.74), (0.085, 0.09, 0.105), skin)
    # Neck + head + face
    cyl("neck", (0, 0, 1.44), 0.09, 0.1, 0.14, skin, vertices=8, smooth=True)
    ball("head", (0, 0, 1.63), (0.27, 0.25, 0.28), skin)
    ball("nose", (0, -0.255, 1.6), (0.055, 0.05, 0.06), skin, smooth=False)
    ball("eyeL", (-0.1, -0.23, 1.68), (0.035, 0.03, 0.045), dark, smooth=False)
    ball("eyeR", (0.1, -0.23, 1.68), (0.035, 0.03, 0.045), dark, smooth=False)
    ball("cheekL", (-0.17, -0.19, 1.56), (0.065, 0.03, 0.05), pink, smooth=False)
    ball("cheekR", (0.17, -0.19, 1.56), (0.065, 0.03, 0.05), pink, smooth=False)
    ball("earL", (-0.265, 0, 1.63), (0.045, 0.06, 0.07), skin, smooth=False)
    ball("earR", (0.265, 0, 1.63), (0.045, 0.06, 0.07), skin, smooth=False)
    box("hairL", (-0.24, 0.03, 1.8), (0.08, 0.14, 0.1), hair_m, rot=(0, 0, R(12)), bev=0.02)
    box("hairR", (0.24, 0.03, 1.8), (0.08, 0.14, 0.1), hair_m, rot=(0, 0, R(-12)), bev=0.02)
    # Straw hat: sloped brim + dome + band
    cyl("hatBrim", (0, 0, 1.83), 0.45, 0.3, 0.07, straw, vertices=14, smooth=True)
    ball("hatDome", (0, 0, 1.92), (0.27, 0.25, 0.17), straw)
    cyl("hatBand", (0, 0, 1.86), 0.275, 0.265, 0.07, shirt_m, vertices=14, smooth=True)

    # ── Rig ──
    arm_data = bpy.data.armatures.new("FarmerArmature")
    arm = bpy.data.objects.new("FarmerArmature", arm_data)
    bpy.context.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode="EDIT")
    for bname, head, tail, parent in [
        ("hips", (0, 0, 0.74), (0, 0, 0.97), None),
        ("spine", (0, 0, 0.97), (0, 0, 1.32), "hips"),
        ("head", (0, 0, 1.4), (0, 0, 1.74), "spine"),
        ("legL", (-0.15, 0, 0.72), (-0.15, 0, 0.1), "hips"),
        ("legR", (0.15, 0, 0.72), (0.15, 0, 0.1), "hips"),
        ("armL", (-0.34, 0, 1.32), (-0.42, 0, 0.78), "spine"),
        ("armR", (0.34, 0, 1.32), (0.42, 0, 0.78), "spine"),
    ]:
        b = arm_data.edit_bones.new(bname)
        b.head, b.tail = head, tail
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

    # ── Animations (sampled sine curves, smooth loops) ──
    bpy.ops.object.mode_set(mode="POSE")
    pb = arm.pose.bones
    for b in pb:
        b.rotation_mode = "XYZ"

    def keys(action_name, bone_name, frames, fn, path="rotation_euler"):
        act = bpy.data.actions.get(action_name) or bpy.data.actions.new(action_name)
        arm.animation_data_create()
        arm.animation_data.action = act
        bone = pb[bone_name]
        for f in range(0, frames + 1, 2):
            t = f / frames
            val = fn(t)
            if path == "rotation_euler":
                bone.rotation_euler = (val, 0, 0)
            else:
                bone.location = (0, 0, val)
            bone.keyframe_insert(data_path=path, frame=f)
        bone.rotation_euler = (0, 0, 0)
        bone.location = (0, 0, 0)

    S = lambda t: math.sin(2 * math.pi * t)
    # Walk (24f loop)
    keys("Walk", "legL", 24, lambda t: R(32) * S(t))
    keys("Walk", "legR", 24, lambda t: -R(32) * S(t))
    keys("Walk", "armL", 24, lambda t: -R(26) * S(t))
    keys("Walk", "armR", 24, lambda t: R(26) * S(t))
    keys("Walk", "hips", 24, lambda t: 0.035 * abs(math.sin(math.pi * t)), "location")
    keys("Walk", "spine", 24, lambda t: R(4) * S(2 * t))
    # Idle (48f): breathing + sway + weight shift
    keys("Idle", "armL", 48, lambda t: R(4) * S(t))
    keys("Idle", "armR", 48, lambda t: -R(4) * S(t))
    keys("Idle", "head", 48, lambda t: R(3) * math.sin(2 * math.pi * t + 1.0))
    keys("Idle", "hips", 48, lambda t: 0.015 * math.sin(4 * math.pi * t), "location")
    keys("Idle", "spine", 48, lambda t: R(2) * math.sin(2 * math.pi * t))
    # Water (40f): crouch + two pouring swings with right arm
    pour = lambda t: 0.5 - 0.5 * math.cos(4 * math.pi * t)
    keys("Water", "armR", 40, lambda t: -R(15) - R(75) * pour(t))
    keys("Water", "armL", 40, lambda t: R(18) * pour(t))
    keys("Water", "spine", 40, lambda t: R(16) * pour(t))
    keys("Water", "head", 40, lambda t: R(14) * pour(t))
    keys("Water", "hips", 40, lambda t: -0.06 * pour(t), "location")
    # Harvest (40f): bend + two grab-reach swings
    keys("Harvest", "armR", 40, lambda t: -R(20) - R(115) * pour(t))
    keys("Harvest", "armL", 40, lambda t: R(22) * pour(t))
    keys("Harvest", "spine", 40, lambda t: R(24) * pour(t))
    keys("Harvest", "head", 40, lambda t: R(18) * pour(t))
    keys("Harvest", "hips", 40, lambda t: -0.07 * pour(t), "location")

    bpy.ops.object.mode_set(mode="OBJECT")
    walk = bpy.data.actions.get("Walk")
    if walk and arm.animation_data:
        arm.animation_data.action = walk
    bpy.context.scene.frame_set(6)

    bpy.ops.object.select_all(action="SELECT")
    path = os.path.join(OUT, "farmer.glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True,
                              export_apply=True, export_yup=True, export_animations=True)
    print("EXPORTED", path)
    return arm


build()

# In the visible window: frame the farmer nicely; in background this is a no-op-ish polish.
if not bpy.app.background:
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            area.spaces[0].shading.type = "MATERIAL"
            region = area.spaces[0].region_3d
            region.view_location = (0, 0, 1.0)
            region.view_distance = 4.2
    print("LIVE FARMER READY — Space in viewport plays Walk")
