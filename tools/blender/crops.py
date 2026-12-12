# Batch 2 crops: 6 crops x 3 growth stages = 18 GLBs (radish/carrot/wheat/tomato/pumpkin/corn _0/_1/_2)
# Low-poly, base origin (0,0,0), meters. Stage heights grow: s0 sprout, s1 mid, s2 ready.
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
    for coll in (bpy.data.meshes, bpy.data.materials):
        for item in list(coll):
            if item.users == 0:
                coll.remove(item)


def mat(name, hexrgb):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (((hexrgb >> 16) & 255) / 255, ((hexrgb >> 8) & 255) / 255, (hexrgb & 255) / 255, 1)
    bsdf.inputs["Roughness"].default_value = 1.0
    return m


def flat(o):
    for p in o.data.polygons:
        p.use_smooth = False
    return o


def cone(name, loc, radius, depth, material, rot=(0, 0, 0), vertices=8, radius2=0.0):
    bpy.ops.mesh.primitive_cone_add(location=loc, rotation=rot, vertices=vertices,
                                    radius1=radius, radius2=radius2, depth=depth)
    o = bpy.context.active_object
    o.name = name
    if material:
        o.data.materials.append(material)
    return flat(o)


def cyl(name, loc, radius, depth, material, rot=(0, 0, 0), vertices=8):
    return cone(name, loc, radius, depth, material, rot=rot, vertices=vertices, radius2=radius)


def ball(name, loc, scale, material, ico=True):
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


def leaf_rosette(leaf_m, k, count=4, tilt=35):
    for i in range(count):
        a = (i / count) * math.pi * 2
        cone("leaf", (math.cos(a) * 0.09 * k, math.sin(a) * 0.09 * k, 0.14 * k),
             0.09 * k, 0.34 * k, leaf_m,
             rot=(R(tilt) * math.sin(a), -R(tilt) * math.cos(a), 0), vertices=6)


def radish(s):
    leaf_m = mat("leaf", 0x4ADE80)
    root_m = mat("root", 0xE9538A)
    white_m = mat("tip", 0xFFF3E0)
    k = [0.45, 0.72, 1.0][s]
    leaf_rosette(leaf_m, k)
    if s >= 1:
        ball("rootTop", (0, 0, 0.05), (0.08 * k, 0.08 * k, 0.07 * k), root_m)
    if s == 2:
        cone("root", (0, 0, -0.02), 0.09, 0.24, root_m, rot=(math.pi, 0, 0), vertices=8)
        cone("rootTip", (0, 0, -0.16), 0.035, 0.08, white_m, rot=(math.pi, 0, 0), vertices=8)


def carrot(s):
    leaf_m = mat("leaf", 0x65C466)
    root_m = mat("root", 0xF97316)
    k = [0.45, 0.72, 1.0][s]
    leaf_rosette(leaf_m, k, count=3)
    if s >= 1:
        cyl("shoulder", (0, 0, 0.02), 0.07 * k, 0.06, root_m, vertices=8)
    if s == 2:
        cone("root", (0, 0, -0.06), 0.075, 0.22, root_m, rot=(math.pi, 0, 0), vertices=8)


def wheat(s):
    leaf_m = mat("leaf", 0x7FB069 if s < 2 else 0xC9B74F)
    gold_m = mat("grain", 0xE8C46A)
    heights = [0.22, 0.48, 0.78][s]
    for i in range(5):
        x = (i - 2) * 0.07
        h = heights * [0.85, 1.0, 1.1, 0.95, 0.8][i]
        cyl("blade", (x, (i % 2) * 0.05 - 0.02, h / 2), 0.018, h, leaf_m,
            rot=(0, R((i - 2) * 5), 0), vertices=5)
        if s == 2:
            cone("grain", (x + (i - 2) * 0.012, (i % 2) * 0.05 - 0.02, h + 0.07), 0.045, 0.18, gold_m, vertices=6)


def tomato(s):
    leaf_m = mat("leaf", 0x3F8A45)
    leaf2_m = mat("leaf2", 0x57A85E)
    fruit_m = mat("fruit", 0xE23B3B)
    r = [0.15, 0.25, 0.33][s]
    cyl("stem", (0, 0, 0.12), 0.025, 0.24, leaf_m, vertices=6)
    ball("bush", (0, 0, 0.16 + r * 0.7), (r, r, r * 0.85), leaf_m)
    ball("bush2", (r * 0.55, 0.08, 0.14 + r * 0.55), (r * 0.6, r * 0.6, r * 0.5), leaf2_m)
    if s == 2:
        for a in (0.4, 2.4, 4.2):
            ball("tomato", (math.cos(a) * r * 0.85, math.sin(a) * r * 0.85, 0.16 + r * 0.6),
                 (0.075, 0.075, 0.075), fruit_m, ico=False)


def pumpkin(s):
    leaf_m = mat("leaf", 0x3F8A45)
    fruit_m = mat("fruit", [0x9DBE5A, 0xD9A441, 0xF59E0B][s])
    stem_m = mat("stem", 0x6B8E3D)
    r = [0.09, 0.17, 0.26][s]
    for i in range(3):
        a = i * 2.2
        cone("leaf", (math.cos(a) * 0.16, math.sin(a) * 0.16, 0.03), 0.15, 0.3, leaf_m,
             rot=(R(78) * math.sin(a), -R(78) * math.cos(a), 0), vertices=6)
    ball("pumpkin", (0.05, 0.03, r * 0.72), (r, r, r * 0.75), fruit_m, ico=False)
    cone("stem", (0.05, 0.03, r * 1.45), 0.035, 0.12, stem_m, rot=(R(18), 0, 0), vertices=6)
    if s == 2:
        ball("pumpkin2", (-0.24, -0.1, 0.13), (0.16, 0.16, 0.12), fruit_m, ico=False)


def corn(s):
    leaf_m = mat("leaf", 0x5AA34A)
    cob_m = mat("cob", 0xF2CD3A)
    h = [0.28, 0.62, 1.0][s]
    cyl("stalk", (0, 0, h / 2), 0.035, h, leaf_m, vertices=7)
    n = [2, 3, 4][s]
    for i in range(n):
        z = h * (0.35 + 0.18 * i)
        a = i * 2.1
        cone("leaf", (math.cos(a) * 0.12, math.sin(a) * 0.12, z), 0.06, 0.34, leaf_m,
             rot=(R(52) * math.sin(a), -R(52) * math.cos(a), 0), vertices=5)
    if s == 2:
        cyl("cob", (0.11, 0, 0.52), 0.055, 0.3, cob_m, rot=(0, R(24), 0), vertices=8)
        cone("tassel", (0, 0, h + 0.08), 0.06, 0.18, cob_m, vertices=6)


def export_model(name):
    bpy.ops.object.select_all(action="SELECT")
    path = os.path.join(OUT, name + ".glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True,
                              export_apply=True, export_yup=True, export_animations=True)
    print("EXPORTED", path)


CROPS = [
    ("radish", radish), ("carrot", carrot), ("wheat", wheat),
    ("tomato", tomato), ("pumpkin", pumpkin), ("corn", corn),
]
for crop_name, fn in CROPS:
    for stage in (0, 1, 2):
        wipe()
        fn(stage)
        export_model(f"{crop_name}_{stage}")

print("CROPS BATCH2 DONE")

if not bpy.app.background:
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            area.spaces[0].shading.type = "MATERIAL"
            region = area.spaces[0].region_3d
            region.view_location = (0, 0, 0.45)
            region.view_distance = 2.4
    print("LIVE CROPS READY — last built: corn_2")
