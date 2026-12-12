# Batch 3: props, buildings, animals, decor (14 GLBs)
# Origin at base (props: at grip point). Run: blender -b --factory-startup --python batch3.py
import bpy
import math
import os
from mathutils import Matrix, Vector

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


def box(name, loc, dims, material, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material:
        o.data.materials.append(material)
    return flat(o)


def cone(name, loc, r1, r2, depth, material, rot=(0, 0, 0), vertices=10):
    bpy.ops.mesh.primitive_cone_add(location=loc, rotation=rot, vertices=vertices,
                                    radius1=r1, radius2=r2, depth=depth)
    o = bpy.context.active_object
    o.name = name
    if material:
        o.data.materials.append(material)
    return flat(o)


def cyl(name, loc, radius, depth, material, rot=(0, 0, 0), vertices=10):
    return cone(name, loc, radius, radius, depth, material, rot=rot, vertices=vertices)


def ball(name, loc, scale, material, ico=True, rot=(0, 0, 0)):
    if ico:
        bpy.ops.mesh.primitive_ico_sphere_add(location=loc, subdivisions=1, rotation=rot)
    else:
        bpy.ops.mesh.primitive_uv_sphere_add(location=loc, segments=10, ring_count=7, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material:
        o.data.materials.append(material)
    return flat(o)


def torus(name, loc, major, minor, material, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(location=loc, rotation=rot, major_radius=major, minor_radius=minor,
                                     major_segments=12, minor_segments=6)
    o = bpy.context.active_object
    o.name = name
    if material:
        o.data.materials.append(material)
    return flat(o)


def export_model(name):
    bpy.ops.object.select_all(action="SELECT")
    path = os.path.join(OUT, name + ".glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True,
                              export_apply=True, export_yup=True, export_animations=True)
    print("EXPORTED", path)


# ─── Watering can (origin = grip at handle top, body hangs below) ─────────
def watering_can():
    wipe()
    teal = mat("metal", 0x2E8C9E)
    dark = mat("dark", 0x1F3A44)
    cyl("body", (0, 0, -0.26), 0.17, 0.28, teal, vertices=12)
    cyl("neck", (0, 0, -0.1), 0.1, 0.08, teal, vertices=10)
    cyl("opening", (0, 0, -0.05), 0.075, 0.04, dark, vertices=10)
    cyl("spout", (0, -0.26, -0.34), 0.035, 0.34, teal, rot=(R(-42), 0, 0), vertices=8)
    cone("rose", (0, -0.42, -0.44), 0.09, 0.02, 0.1, dark, rot=(R(-42), 0, 0), vertices=10)
    torus("handle", (0, 0.13, -0.15), 0.13, 0.025, dark, rot=(0, R(90), 0))
    export_model("watering_can")


# ─── Harvest basket (origin = handle top) ──────────────────────────────────
def basket():
    wipe()
    wicker = mat("wicker", 0xB08954)
    wicker2 = mat("wicker2", 0x96693C)
    apple_m = mat("apple", 0xE23B3B)
    cone("body", (0, 0, -0.3), 0.17, 0.27, 0.32, wicker, vertices=12)
    torus("rim", (0, 0, -0.15), 0.27, 0.032, wicker2)
    torus("band", (0, 0, -0.38), 0.215, 0.025, wicker2)
    torus("handle", (0, 0, -0.24), 0.24, 0.028, wicker2, rot=(R(90), 0, 0))
    for dx, dy in ((-0.1, 0.02), (0.09, -0.04), (0.0, 0.12)):
        ball("apple", (dx, dy, -0.13), (0.07, 0.07, 0.07), apple_m, ico=False)
    export_model("basket")


# ─── Windmill ──────────────────────────────────────────────────────────────
def windmill():
    wipe()
    stone = mat("stone", 0xCFC4B0)
    wood = mat("wood", 0x7A4B2A)
    blade_m = mat("blade", 0xEDE6DA)
    dark = mat("dark", 0x2F1D1D)
    cone("tower", (0, 0, 2.5), 1.6, 1.05, 5.0, stone, vertices=12)
    cone("cap", (0, 0, 5.6), 1.3, 0.1, 1.3, wood, vertices=12)
    cyl("hub", (0, -1.12, 4.55), 0.22, 0.3, dark, rot=(R(90), 0, 0), vertices=10)
    hub = Vector((0, -1.25, 4.55))
    for i in range(4):
        a = i * math.pi / 2 + 0.4
        off = Matrix.Rotation(a, 4, "Y") @ Vector((0, 0, 1.0))
        box("blade", tuple(hub + off), (0.34, 0.06, 2.0), blade_m, rot=(0, a, 0))
    box("door", (0, -1.52, 0.75), (0.7, 0.1, 1.5), dark)
    box("win1", (0.7, -1.2, 2.6), (0.4, 0.08, 0.5), dark, rot=(0, R(24), 0))
    box("win2", (-0.7, -1.2, 3.6), (0.4, 0.08, 0.5), dark, rot=(0, R(-24), 0))
    export_model("windmill")


# ─── Sprinkler ─────────────────────────────────────────────────────────────
def sprinkler():
    wipe()
    metal = mat("metal", 0x5A7A8C)
    dark = mat("dark", 0x2E4A3A)
    water_m = mat("water", 0x7DD3FC)
    cyl("base", (0, 0, 0.08), 0.34, 0.16, dark, vertices=12)
    cyl("pipe", (0, 0, 0.55), 0.06, 0.85, metal, vertices=8)
    ball("head", (0, 0, 1.02), (0.13, 0.13, 0.11), metal, ico=False)
    for i in range(3):
        a = i * 2.1
        dx, dy = math.cos(a), math.sin(a)
        cyl("arm", (dx * 0.22, dy * 0.22, 1.0), 0.03, 0.45, metal,
            rot=(R(65) * dy, -R(65) * dx, 0), vertices=6)
        cone("jet", (dx * 0.52, dy * 0.52, 0.78), 0.1, 0.02, 0.55, water_m,
             rot=(R(50) * dy, -R(50) * dx, 0), vertices=8)
    export_model("sprinkler")


# ─── Pig ───────────────────────────────────────────────────────────────────
def pig():
    wipe()
    pink = mat("pink", 0xF5A9BC)
    pink2 = mat("snout", 0xE87A9B)
    ball("body", (0, 0, 0.52), (0.42, 0.56, 0.38), pink)
    ball("head", (0, -0.52, 0.6), (0.3, 0.28, 0.28), pink)
    cyl("snout", (0, -0.78, 0.56), 0.12, 0.12, pink2, rot=(R(90), 0, 0), vertices=10)
    cone("earL", (-0.2, -0.48, 0.86), 0.09, 0.0, 0.18, pink2, rot=(0, 0, R(20)), vertices=6)
    cone("earR", (0.2, -0.48, 0.86), 0.09, 0.0, 0.18, pink2, rot=(0, 0, R(-20)), vertices=6)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl("leg", (sx * 0.24, sy * 0.34, 0.17), 0.075, 0.34, pink, vertices=8)
    torus("tail", (0, 0.58, 0.68), 0.09, 0.028, pink2, rot=(0, R(90), 0))
    ball("spot", (0.3, 0.15, 0.62), (0.16, 0.22, 0.18), pink2)
    export_model("pig")


# ─── Sheep ─────────────────────────────────────────────────────────────────
def sheep():
    wipe()
    wool = mat("wool", 0xFAF6EE)
    wool2 = mat("wool2", 0xE8DFCE)
    face_m = mat("face", 0x4A3A32)
    ball("body", (0, 0, 0.72), (0.46, 0.56, 0.42), wool)
    for dx, dy, dz in ((-0.3, -0.2, 0.95), (0.28, 0.15, 1.0), (0.05, -0.45, 0.92),
                       (-0.15, 0.4, 0.98), (0.32, -0.35, 0.78), (-0.34, 0.3, 0.8)):
        ball("fluff", (dx, dy, dz), (0.2, 0.2, 0.18), wool2)
    box("head", (0, -0.58, 0.78), (0.28, 0.3, 0.32), face_m, bev=0.03) if False else box("head", (0, -0.58, 0.78), (0.28, 0.3, 0.32), face_m)
    ball("topknot", (0, -0.52, 1.0), (0.14, 0.14, 0.1), wool)
    box("earL", (-0.22, -0.55, 0.82), (0.16, 0.08, 0.07), face_m)
    box("earR", (0.22, -0.55, 0.82), (0.16, 0.08, 0.07), face_m)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl("leg", (sx * 0.24, sy * 0.32, 0.22), 0.06, 0.44, face_m, vertices=8)
    ball("tail", (0, 0.58, 0.85), (0.13, 0.13, 0.13), wool2)
    export_model("sheep")


# ─── Bee ───────────────────────────────────────────────────────────────────
def bee():
    wipe()
    yellow = mat("yellow", 0xF2C14E)
    dark = mat("dark", 0x2B2118)
    wing_m = mat("wing", 0xDFF4FF)
    ball("body", (0, 0, 0.42), (0.22, 0.29, 0.21), yellow, ico=False)
    for dy in (-0.12, 0.06):
        t = torus("stripe", (0, dy, 0.42), 0.2, 0.05, dark, rot=(R(90), 0, 0))
        t.scale = (1.0, 1.0, 0.85)
        bpy.context.view_layer.objects.active = t
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ball("head", (0, -0.3, 0.45), (0.13, 0.12, 0.12), dark, ico=False)
    cone("stinger", (0, 0.32, 0.42), 0.05, 0.0, 0.14, dark, rot=(R(-90), 0, 0), vertices=6)
    ball("wingL", (-0.2, 0.04, 0.62), (0.17, 0.1, 0.035), wing_m, ico=False, rot=(0, 0, R(28)))
    ball("wingR", (0.2, 0.04, 0.62), (0.17, 0.1, 0.035), wing_m, ico=False, rot=(0, 0, R(-28)))
    for sx in (-1, 1):
        for dy in (-0.12, 0.02, 0.16):
            cyl("leg", (sx * 0.14, dy, 0.16), 0.02, 0.22, dark,
                rot=(0, 0, R(-sx * 20)), vertices=5)
    export_model("bee")


# ─── Market stall ──────────────────────────────────────────────────────────
def market_stall():
    wipe()
    wood = mat("wood", 0x9A6A3A)
    wood2 = mat("wood2", 0x7A4B2A)
    red_m = mat("canopyR", 0xD9534F)
    white_m = mat("canopyW", 0xFAF3E3)
    apple_m = mat("apple", 0xE23B3B)
    orange_m = mat("orange", 0xF59E0B)
    box("counter", (0, 0, 0.45), (2.4, 0.9, 0.9), wood)
    box("top", (0, 0, 0.94), (2.6, 1.1, 0.08), wood2)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl("post", (sx * 1.15, sy * 0.45, 1.35), 0.05, 2.3, wood2, vertices=8)
    for i in range(5):
        box("canopy", (-1.04 + i * 0.52, 0, 2.32), (0.54, 1.6, 0.05),
            red_m if i % 2 == 0 else white_m, rot=(R(-16), 0, 0))
    for cx, cm in ((-0.65, apple_m), (0.15, orange_m), (0.85, apple_m)):
        box("crate", (cx, -0.15, 1.08), (0.55, 0.5, 0.22), wood2)
        for dx, dy in ((-0.12, -0.08), (0.12, -0.08), (-0.12, 0.1), (0.12, 0.1), (0.0, 0.0)):
            ball("fruit", (cx + dx, -0.15 + dy, 1.24), (0.075, 0.075, 0.075), cm, ico=False)
    export_model("market_stall")


# ─── Cloud ─────────────────────────────────────────────────────────────────
def cloud():
    wipe()
    white_m = mat("cloud", 0xFFFFFF)
    ball("c1", (0, 0, 0), (0.85, 0.6, 0.45), white_m)
    ball("c2", (0.7, 0.15, -0.08), (0.6, 0.45, 0.35), white_m)
    ball("c3", (-0.7, -0.1, -0.1), (0.55, 0.4, 0.32), white_m)
    ball("c4", (0.15, -0.3, -0.15), (0.5, 0.4, 0.3), white_m)
    export_model("cloud")


# ─── Sunflower ─────────────────────────────────────────────────────────────
def sunflower():
    wipe()
    green = mat("leaf", 0x3E8A45)
    center_m = mat("center", 0x5A3A1E)
    petal_m = mat("petal", 0xF6C445)
    cyl("stem", (0, 0, 0.75), 0.035, 1.5, green, vertices=7)
    cone("leaf1", (-0.18, 0, 0.65), 0.09, 0.0, 0.4, green, rot=(0, R(55), 0), vertices=6)
    cone("leaf2", (0.16, 0.05, 1.05), 0.08, 0.0, 0.36, green, rot=(R(20), R(-55), 0), vertices=6)
    cyl("head", (0, -0.04, 1.62), 0.17, 0.07, center_m, rot=(R(90), 0, 0), vertices=12)
    for i in range(12):
        a = (i / 12) * math.pi * 2
        cone("petal", (math.cos(a) * 0.24, -0.04, 1.62 + math.sin(a) * 0.24),
             0.055, 0.0, 0.24, petal_m, rot=(0, math.pi / 2 - a, 0), vertices=5)
    export_model("sunflower")


# ─── Scarecrow ─────────────────────────────────────────────────────────────
def scarecrow():
    wipe()
    wood = mat("wood", 0x7A4B2A)
    shirt_m = mat("shirt", 0xC2453A)
    denim = mat("denim", 0x3D5A99)
    straw_m = mat("straw", 0xEBCB7A)
    burlap = mat("burlap", 0xD9B380)
    cyl("post", (0, 0, 1.05), 0.055, 2.1, wood, vertices=8)
    cyl("crossbar", (0, 0, 1.6), 0.045, 1.5, wood, rot=(0, 0, R(90)), vertices=8)
    box("torso", (0, 0, 1.32), (0.45, 0.24, 0.55), shirt_m)
    for sx in (-1, 1):
        cyl("sleeve", (sx * 0.48, 0, 1.6), 0.07, 0.55, shirt_m, rot=(0, 0, R(90)), vertices=8)
        cone("strawHand", (sx * 0.82, 0, 1.6), 0.07, 0.0, 0.22, straw_m, rot=(0, 0, R(-sx * 90)), vertices=6)
        cyl("pantsLeg", (sx * 0.12, 0, 0.72), 0.085, 0.75, denim, vertices=8)
        cone("strawFoot", (sx * 0.12, 0, 0.3), 0.08, 0.0, 0.2, straw_m, rot=(math.pi, 0, 0), vertices=6)
    ball("head", (0, 0, 1.92), (0.21, 0.2, 0.22), burlap, ico=False)
    cyl("hatBrim", (0, 0, 2.08), 0.34, 0.05, straw_m, vertices=12)
    cyl("hatTop", (0, 0, 2.17), 0.17, 0.16, straw_m, vertices=10)
    cone("strawNeck", (0, 0, 1.68), 0.16, 0.0, 0.16, straw_m, rot=(math.pi, 0, 0), vertices=8)
    export_model("scarecrow")


# ─── Wood pile ─────────────────────────────────────────────────────────────
def wood_pile():
    wipe()
    bark = mat("bark", 0x7A4B2A)
    cut = mat("cut", 0xE8CFA0)
    rows = [(-0.35, 0.16), (0.0, 0.16), (0.35, 0.16), (-0.18, 0.44), (0.18, 0.44), (0.0, 0.7)]
    for dy, dz in rows:
        cyl("log", (0, dy, dz), 0.165, 1.4, bark, rot=(0, 0, R(90)), vertices=10)
        cyl("logEnd", (0.71, dy, dz), 0.15, 0.03, cut, rot=(0, 0, R(90)), vertices=10)
    export_model("wood_pile")


# ─── Hay bale ──────────────────────────────────────────────────────────────
def hay_bale():
    wipe()
    hay = mat("hay", 0xE8C46A)
    twine = mat("twine", 0x9A6A3A)
    cyl("bale", (0, 0, 0.55), 0.55, 0.9, hay, rot=(0, 0, R(90)), vertices=14)
    for dx in (-0.25, 0.25):
        torus("band", (dx, 0, 0.55), 0.56, 0.03, twine, rot=(0, R(90), 0))
    export_model("hay_bale")


# ─── Golden shovel ─────────────────────────────────────────────────────────
def golden_shovel():
    wipe()
    gold = mat("gold", 0xF2C14E)
    wood = mat("grip", 0x6B4226)
    cyl("shaft", (0, 0, 0.75), 0.035, 1.1, gold, vertices=8)
    torus("grip", (0, 0, 1.38), 0.11, 0.03, wood, rot=(R(90), 0, 0))
    box("blade", (0, -0.03, 0.22), (0.26, 0.05, 0.42), gold, rot=(R(8), 0, 0))
    cone("bladeTip", (0, -0.06, 0.04), 0.13, 0.0, 0.16, gold, rot=(R(180 + 8), 0, 0), vertices=4)
    export_model("golden_shovel")


for fn in (watering_can, basket, windmill, sprinkler, pig, sheep, bee,
           market_stall, cloud, sunflower, scarecrow, wood_pile, hay_bale, golden_shovel):
    wipe()
    fn()

print("BATCH3 DONE")

if not bpy.app.background:
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            area.spaces[0].shading.type = "MATERIAL"
            region = area.spaces[0].region_3d
            region.view_location = (0, 0, 0.8)
            region.view_distance = 4.0
    print("LIVE BATCH3 READY — last built: golden_shovel")
