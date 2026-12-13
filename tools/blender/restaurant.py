# Restaurant batch R1: building, furniture, chef/customers, dishes (23 GLBs)
# Origin at base (pendant_lamp: at ceiling point, hangs below). Run: blender -b --factory-startup --python restaurant.py
import bpy
import math
import os

try:
    HERE = os.path.dirname(os.path.abspath(__file__))
except NameError:
    HERE = os.getcwd()
OUT = os.path.normpath(os.path.join(HERE, "..", "..", "public", "models", "restaurant"))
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


# ─── Restaurant building ───────────────────────────────────────────────────
def restaurant_building():
    wipe()
    cream = mat("wall", 0xF3E5C3)
    roof_m = mat("roof", 0xC96F4A)
    wood = mat("wood", 0x7A4B2A)
    dark = mat("dark", 0x2F1D1D)
    glass = mat("glass", 0xBFE8F5)
    red_m = mat("awningR", 0xD9534F)
    white_m = mat("awningW", 0xFAF3E3)
    stone = mat("stone", 0xCFC4B0)
    box("walls", (0, 0, 1.6), (6.0, 3.2, 3.2), cream)
    box("base", (0, 0, 0.2), (6.2, 3.4, 0.4), stone)
    # gable roof: two slabs from eaves (x=±3.3, z=3.2) up to the ridge (x=0, z=4.3)
    box("roofL", (-1.65, 0, 3.75), (3.55, 3.9, 0.14), roof_m, rot=(0, R(-18), 0))
    box("roofR", (1.65, 0, 3.75), (3.55, 3.9, 0.14), roof_m, rot=(0, R(18), 0))
    box("ridge", (0, 0, 4.32), (0.3, 3.95, 0.16), wood)
    # striped awning over the front (-Y)
    for i in range(5):
        box("awning", (-2.4 + i * 1.2, -1.85, 2.62), (1.22, 1.15, 0.07),
            red_m if i % 2 == 0 else white_m, rot=(R(-32), 0, 0))
    # sign board (blank — game draws the name above or leaves it decorative)
    box("sign", (0, -1.68, 3.45), (3.4, 0.12, 0.65), wood)
    box("signFace", (0, -1.75, 3.45), (3.1, 0.04, 0.42), cream)
    # door + windows
    box("door", (-1.9, -1.62, 1.05), (0.95, 0.1, 2.1), dark)
    ball("knob", (-1.55, -1.7, 1.05), (0.06, 0.06, 0.06), mat("gold", 0xF2C14E), ico=False)
    for wx in (0.1, 1.9):
        box("winFrame", (wx, -1.62, 1.75), (1.15, 0.1, 1.1), wood)
        box("winGlass", (wx, -1.64, 1.75), (0.95, 0.06, 0.9), glass)
        box("winBarV", (wx, -1.68, 1.75), (0.08, 0.05, 0.9), wood)
        box("winBarH", (wx, -1.68, 1.75), (0.95, 0.05, 0.08), wood)
        box("flowerBox", (wx, -1.78, 1.08), (1.05, 0.22, 0.2), wood)
        for fx in (-0.3, 0.0, 0.3):
            ball("flower", (wx + fx, -1.82, 1.26), (0.09, 0.09, 0.09), red_m if fx else white_m)
    box("chimney", (1.9, 0.9, 4.2), (0.55, 0.55, 1.4), stone)
    export_model("restaurant_building")


# ─── Service counter ───────────────────────────────────────────────────────
def counter():
    wipe()
    wood = mat("wood", 0x9A6A3A)
    wood2 = mat("wood2", 0x7A4B2A)
    cream = mat("panel", 0xE8D9B5)
    box("body", (0, 0, 0.52), (2.6, 0.8, 1.04), wood2)
    box("top", (0, 0, 1.09), (2.85, 1.0, 0.1), wood)
    for px in (-0.8, 0.0, 0.8):
        box("panel", (px, -0.42, 0.55), (0.62, 0.05, 0.62), cream)
    for jx, jm in ((-0.95, mat("jarR", 0xD9534F)), (-0.65, mat("jarG", 0x3E8A45)), (1.05, mat("jarY", 0xF2C14E))):
        cyl("jar", (jx, 0.15, 1.32), 0.09, 0.34, jm, vertices=8)
        cyl("jarLid", (jx, 0.15, 1.52), 0.1, 0.06, wood2, vertices=8)
    export_model("counter")


# ─── Stove with pot ────────────────────────────────────────────────────────
def stove():
    wipe()
    iron = mat("iron", 0x3A3A44)
    steel = mat("steel", 0x9AB2C0)
    dark = mat("dark", 0x1F1F28)
    box("body", (0, 0, 0.45), (1.7, 0.95, 0.9), iron)
    box("top", (0, 0, 0.94), (1.8, 1.05, 0.08), dark)
    box("ovenDoor", (0, -0.5, 0.42), (1.1, 0.06, 0.6), steel)
    cyl("handle", (0, -0.56, 0.68), 0.03, 0.9, dark, rot=(0, 0, R(90)), vertices=8)
    for bx in (-0.42, 0.42):
        cyl("burner", (bx, 0, 1.0), 0.24, 0.04, dark, vertices=14)
    # pot on the left burner
    cyl("pot", (-0.42, 0, 1.17), 0.27, 0.3, steel, vertices=14)
    cone("potLid", (-0.42, 0, 1.38), 0.27, 0.1, 0.14, steel, vertices=14)
    ball("potKnob", (-0.42, 0, 1.48), (0.06, 0.06, 0.06), dark, ico=False)
    ball("soupTop", (0.42, 0, 1.03), (0.2, 0.2, 0.035), mat("soup", 0xE86A2C), ico=False)
    cyl("pipe", (0.6, 0.35, 1.5), 0.09, 1.1, steel, vertices=8)
    export_model("stove")


# ─── Brick oven ────────────────────────────────────────────────────────────
def brick_oven():
    wipe()
    stone = mat("stone", 0xC9BBA3)
    stone2 = mat("stone2", 0xAD9C82)
    dark = mat("dark", 0x241A14)
    fire = mat("fire", 0xF58A2C)
    box("base", (0, 0, 0.55), (1.9, 1.05, 1.1), stone2)
    ball("dome", (0, 0.05, 1.25), (0.88, 0.52, 0.55), stone)
    box("mouth", (0, -0.5, 0.62), (0.72, 0.1, 0.58), dark)
    box("fireGlow", (0, -0.54, 0.42), (0.5, 0.06, 0.2), fire)
    cone("flame1", (-0.12, -0.55, 0.58), 0.08, 0.0, 0.22, mat("flameY", 0xF6C445), vertices=6)
    cone("flame2", (0.14, -0.55, 0.55), 0.06, 0.0, 0.17, fire, vertices=6)
    cyl("chimney", (0, 0.35, 1.95), 0.14, 0.55, stone2, vertices=8)
    box("shelf", (0, -0.62, 0.3), (1.7, 0.35, 0.08), stone)
    export_model("brick_oven")


# ─── Round table + chair ───────────────────────────────────────────────────
def table():
    wipe()
    cloth = mat("cloth", 0xFAF3E3)
    trim = mat("trim", 0xD9534F)
    wood = mat("wood", 0x7A4B2A)
    cone("cloth", (0, 0, 0.66), 0.46, 0.6, 0.26, cloth, vertices=14)
    torus("trim", (0, 0, 0.55), 0.47, 0.025, trim)
    cyl("top", (0, 0, 0.8), 0.6, 0.05, cloth, vertices=14)
    cyl("leg", (0, 0, 0.35), 0.06, 0.7, wood, vertices=8)
    cyl("foot", (0, 0, 0.03), 0.3, 0.06, wood, vertices=12)
    export_model("table")


def chair():
    wipe()
    wood = mat("wood", 0x9A6A3A)
    cushion = mat("cushion", 0xD9534F)
    box("seat", (0, 0, 0.46), (0.46, 0.44, 0.07), wood)
    box("cushion", (0, 0, 0.52), (0.4, 0.38, 0.05), cushion)
    box("back", (0, 0.21, 0.78), (0.46, 0.07, 0.58), wood)
    box("backSlat", (0, 0.21, 0.82), (0.36, 0.04, 0.1), cushion)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl("leg", (sx * 0.18, sy * 0.17, 0.22), 0.03, 0.44, wood, vertices=6)
    export_model("chair")


# ─── People (static low-poly, facing -Y) ───────────────────────────────────
def person(skin_m, shirt_m, pants_m, hair_m, hair_style="cap"):
    cyl("legL", (-0.11, 0, 0.4), 0.075, 0.8, pants_m, vertices=8)
    cyl("legR", (0.11, 0, 0.4), 0.075, 0.8, pants_m, vertices=8)
    box("shoeL", (-0.11, -0.04, 0.045), (0.13, 0.24, 0.09), hair_m)
    box("shoeR", (0.11, -0.04, 0.045), (0.13, 0.24, 0.09), hair_m)
    cyl("torso", (0, 0, 1.08), 0.21, 0.58, shirt_m, vertices=10)
    for sx in (-1, 1):
        cyl("arm", (sx * 0.3, 0, 1.02), 0.06, 0.55, shirt_m, rot=(0, 0, R(sx * 14)), vertices=8)
        ball("hand", (sx * 0.37, 0, 0.73), (0.07, 0.07, 0.07), skin_m, ico=False)
    ball("head", (0, 0, 1.56), (0.19, 0.18, 0.2), skin_m, ico=False)
    dark = mat("eyes", 0x241A14)
    ball("eyeL", (-0.07, -0.17, 1.58), (0.025, 0.02, 0.025), dark, ico=False)
    ball("eyeR", (0.07, -0.17, 1.58), (0.025, 0.02, 0.025), dark, ico=False)
    ball("nose", (0, -0.19, 1.52), (0.035, 0.03, 0.035), skin_m, ico=False)
    if hair_style == "cap":
        ball("hair", (0, 0.03, 1.66), (0.2, 0.19, 0.13), hair_m, ico=False)
    elif hair_style == "bun":
        ball("hair", (0, 0.02, 1.67), (0.2, 0.19, 0.12), hair_m, ico=False)
        ball("bun", (0, 0.17, 1.78), (0.09, 0.09, 0.09), hair_m, ico=False)
    elif hair_style == "long":
        ball("hair", (0, 0.05, 1.62), (0.21, 0.2, 0.2), hair_m, ico=False)
        box("hairBack", (0, 0.13, 1.35), (0.3, 0.1, 0.5), hair_m)
    elif hair_style == "capHat":
        ball("hair", (0, 0.03, 1.66), (0.2, 0.19, 0.1), hair_m, ico=False)
        cyl("capTop", (0, 0, 1.74), 0.19, 0.1, shirt_m, vertices=10)
        box("capBrim", (0, -0.2, 1.7), (0.3, 0.16, 0.04), shirt_m)


def chef():
    wipe()
    skin_m = mat("skin", 0xF2C49B)
    white = mat("chefWhite", 0xFAF7F0)
    apron = mat("apron", 0xF1E4C8)
    pants_m = mat("pants", 0x3A3A44)
    red_m = mat("scarf", 0xD9534F)
    dark = mat("dark", 0x4A2E1E)
    cyl("legL", (-0.11, 0, 0.4), 0.08, 0.8, pants_m, vertices=8)
    cyl("legR", (0.11, 0, 0.4), 0.08, 0.8, pants_m, vertices=8)
    box("shoeL", (-0.11, -0.04, 0.045), (0.14, 0.26, 0.09), dark)
    box("shoeR", (0.11, -0.04, 0.045), (0.14, 0.26, 0.09), dark)
    cyl("torso", (0, 0, 1.08), 0.24, 0.6, white, vertices=10)
    box("apron", (0, -0.2, 1.0), (0.36, 0.06, 0.62), apron)
    torus("scarf", (0, 0, 1.36), 0.15, 0.045, red_m)
    for sx in (-1, 1):
        cyl("arm", (sx * 0.33, -0.04, 1.05), 0.065, 0.52, white, rot=(0, 0, R(sx * 16)), vertices=8)
        ball("hand", (sx * 0.41, -0.05, 0.77), (0.075, 0.075, 0.075), skin_m, ico=False)
    # left arm raised a bit forward so the tray reads as held
    ball("head", (0, 0, 1.58), (0.2, 0.19, 0.21), skin_m, ico=False)
    ball("eyeL", (-0.07, -0.18, 1.6), (0.025, 0.02, 0.025), dark, ico=False)
    ball("eyeR", (0.07, -0.18, 1.6), (0.025, 0.02, 0.025), dark, ico=False)
    ball("nose", (0, -0.2, 1.54), (0.04, 0.035, 0.04), skin_m, ico=False)
    # big mustache
    ball("mustacheL", (-0.08, -0.19, 1.46), (0.09, 0.04, 0.035), dark, ico=False, rot=(0, 0, R(18)))
    ball("mustacheR", (0.08, -0.19, 1.46), (0.09, 0.04, 0.035), dark, ico=False, rot=(0, 0, R(-18)))
    # chef hat: band + puffy top
    cyl("hatBand", (0, 0, 1.8), 0.21, 0.16, white, vertices=12)
    ball("hatPuff", (0, 0, 1.98), (0.24, 0.24, 0.18), white, ico=False)
    ball("hatPuffL", (-0.16, 0, 1.94), (0.13, 0.13, 0.12), white, ico=False)
    ball("hatPuffR", (0.16, 0, 1.94), (0.13, 0.13, 0.12), white, ico=False)
    export_model("chef")


def make_customer(name, shirt_hex, pants_hex, hair_hex, skin_hex, style):
    wipe()
    person(mat("skin", skin_hex), mat("shirt", shirt_hex), mat("pants", pants_hex),
           mat("hair", hair_hex), hair_style=style)
    export_model(name)


def customer_a():
    make_customer("customer_a", 0x3D7AC9, 0x5A4A3A, 0x4A2E1E, 0xF2C49B, "cap")


def customer_b():
    make_customer("customer_b", 0xE86A2C, 0x3D5A99, 0x7A3B1E, 0xC98A5E, "bun")


def customer_c():
    make_customer("customer_c", 0x7AC74F, 0x6B4A8C, 0x2B2118, 0x8A5A3B, "capHat")


# ─── Tableware and dishes ──────────────────────────────────────────────────
def plate():
    wipe()
    ceramic = mat("ceramic", 0xFAF6EE)
    inner = mat("inner", 0xEFE6D2)
    cyl("plate", (0, 0, 0.025), 0.3, 0.05, ceramic, vertices=16)
    cyl("well", (0, 0, 0.055), 0.21, 0.02, inner, vertices=16)
    torus("rim", (0, 0, 0.055), 0.27, 0.02, mat("rim", 0xD9534F))
    export_model("plate")


def dish_salad():
    wipe()
    bowl_m = mat("bowl", 0x3D7AC9)
    green = mat("leaf", 0x4ADE80)
    green2 = mat("leaf2", 0x2E9E4F)
    tomato_m = mat("tomato", 0xE23B3B)
    carrot_m = mat("carrot", 0xF97316)
    cone("bowl", (0, 0, 0.1), 0.13, 0.3, 0.2, bowl_m, vertices=14)
    cyl("soup", (0, 0, 0.19), 0.26, 0.03, green2, vertices=14)
    for dx, dy in ((-0.1, 0.05), (0.1, -0.06), (0.0, 0.12)):
        ball("lettuce", (dx, dy, 0.24), (0.11, 0.11, 0.07), green)
    for dx, dy in ((-0.13, -0.08), (0.14, 0.08), (0.02, -0.15)):
        ball("tomato", (dx, dy, 0.26), (0.055, 0.055, 0.055), tomato_m, ico=False)
    for dx, dy, rz in ((-0.05, -0.02, 30), (0.09, 0.03, -40)):
        cone("carrot", (dx, dy, 0.3), 0.035, 0.0, 0.16, carrot_m, rot=(R(70), 0, R(rz)), vertices=6)
    export_model("dish_salad")


def dish_soup():
    wipe()
    ceramic = mat("ceramic", 0xFAF6EE)
    soup_m = mat("soup", 0xE86A2C)
    cream_m = mat("cream", 0xFFF3D6)
    carrot_m = mat("carrot", 0xF97316)
    cyl("plate", (0, 0, 0.025), 0.34, 0.05, ceramic, vertices=16)
    cone("bowl", (0, 0, 0.16), 0.15, 0.28, 0.22, mat("bowl", 0xC96F4A), vertices=14)
    cyl("soupTop", (0, 0, 0.26), 0.24, 0.03, soup_m, vertices=14)
    ball("creamSwirl", (0.02, 0.02, 0.285), (0.09, 0.09, 0.03), cream_m, ico=False)
    ball("pumpkinCube", (-0.1, -0.06, 0.29), (0.05, 0.05, 0.04), carrot_m)
    box("spoonHandle", (0.3, 0.18, 0.06), (0.28, 0.045, 0.02), mat("steel", 0x9AB2C0), rot=(0, 0, R(-38)))
    export_model("dish_soup")


def dish_pumpkin_pie():
    wipe()
    ceramic = mat("ceramic", 0xFAF6EE)
    crust = mat("crust", 0xD9A05A)
    filling = mat("filling", 0xE87E2C)
    cyl("plate", (0, 0, 0.025), 0.36, 0.05, ceramic, vertices=16)
    cyl("pie", (0, 0, 0.12), 0.27, 0.14, crust, vertices=14)
    cyl("pieTop", (0, 0, 0.2), 0.23, 0.03, filling, vertices=14)
    torus("pieRim", (0, 0, 0.19), 0.25, 0.03, crust)
    ball("creamTop", (0, 0, 0.24), (0.08, 0.08, 0.05), mat("cream", 0xFFF3D6), ico=False)
    box("slice", (0.34, -0.2, 0.09), (0.2, 0.16, 0.1), filling, rot=(0, 0, R(24)))
    cone("sliceCrust", (0.42, -0.27, 0.09), 0.09, 0.09, 0.1, crust, rot=(R(90), 0, R(24)), vertices=8)
    export_model("dish_pumpkin_pie")


def dish_egg():
    wipe()
    ceramic = mat("ceramic", 0xFAF6EE)
    white_m = mat("eggWhite", 0xFFFFFF)
    yolk_m = mat("yolk", 0xF6A71B)
    cyl("plate", (0, 0, 0.025), 0.32, 0.05, ceramic, vertices=16)
    ball("white", (0, 0, 0.07), (0.2, 0.18, 0.045), white_m, ico=False)
    ball("white2", (0.13, 0.08, 0.065), (0.1, 0.09, 0.04), white_m, ico=False)
    ball("yolk", (0, 0, 0.11), (0.08, 0.08, 0.05), yolk_m, ico=False)
    ball("yolk2", (0.14, 0.09, 0.1), (0.05, 0.05, 0.035), yolk_m, ico=False)
    export_model("dish_egg")


def dish_bread():
    wipe()
    wood = mat("wood", 0xB08954)
    crust = mat("crust", 0xC97E3D)
    crumb = mat("crumb", 0xF3D9A8)
    box("board", (0, 0, 0.03), (0.62, 0.4, 0.05), wood)
    ball("loaf", (0, 0, 0.16), (0.3, 0.17, 0.14), crust, ico=False)
    for dx in (-0.15, 0.0, 0.15):
        box("score", (dx, -0.02, 0.29), (0.05, 0.14, 0.03), crumb, rot=(R(18), 0, 0))
    cone("wheat1", (-0.38, 0.1, 0.14), 0.03, 0.0, 0.22, mat("wheat", 0xE8C46A), rot=(R(-24), 0, 0), vertices=5)
    cone("wheat2", (-0.42, -0.02, 0.13), 0.03, 0.0, 0.2, mat("wheat2", 0xE8C46A), rot=(R(-30), 0, R(12)), vertices=5)
    export_model("dish_bread")


def dish_corn():
    wipe()
    ceramic = mat("ceramic", 0xFAF6EE)
    corn_m = mat("corn", 0xF2CD3A)
    husk = mat("husk", 0x4E9A3D)
    cyl("plate", (0, 0, 0.025), 0.34, 0.05, ceramic, vertices=16)
    cyl("cob", (0, 0, 0.13), 0.065, 0.4, corn_m, rot=(R(90), 0, 0), vertices=10)
    box("butter", (0, -0.02, 0.2), (0.07, 0.1, 0.035), mat("butter", 0xFFE89A), rot=(R(-12), 0, 0))
    cone("huskL", (-0.09, 0.26, 0.12), 0.05, 0.0, 0.24, husk, rot=(R(-128), R(18), 0), vertices=6)
    cone("huskR", (0.09, 0.26, 0.12), 0.05, 0.0, 0.24, husk, rot=(R(-128), R(-18), 0), vertices=6)
    export_model("dish_corn")


def drink_cup():
    wipe()
    juice = mat("juice", 0xF59E0B)
    glass_m = mat("glass", 0xDFF4FF)
    straw_m = mat("straw", 0xE23B3B)
    cone("cup", (0, 0, 0.11), 0.075, 0.105, 0.22, glass_m, vertices=12)
    cyl("juice", (0, 0, 0.2), 0.095, 0.14, juice, vertices=12)
    cyl("straw", (0.05, 0, 0.34), 0.016, 0.3, straw_m, rot=(0, R(-16), 0), vertices=6)
    cyl("lemon", (-0.1, 0, 0.24), 0.045, 0.018, mat("lemon", 0xF6E05A), rot=(R(70), 0, 0), vertices=10)
    export_model("drink_cup")


# ─── Decor and service props ───────────────────────────────────────────────
def menu_board():
    wipe()
    wood = mat("wood", 0x7A4B2A)
    face = mat("face", 0xFAF3E3)
    line = mat("line", 0x5A4632)
    box("front", (0, -0.13, 0.52), (0.72, 0.05, 1.02), wood, rot=(R(-13), 0, 0))
    box("back", (0, 0.13, 0.52), (0.72, 0.05, 1.02), wood, rot=(R(13), 0, 0))
    box("facePanel", (0, -0.165, 0.52), (0.58, 0.02, 0.86), face, rot=(R(-13), 0, 0))
    for i, dz in enumerate((0.24, 0.08, -0.08, -0.24)):
        w = 0.44 - i * 0.04
        box("menuLine", (0, -0.18 - abs(dz) * 0.03, 0.52 + dz), (w, 0.015, 0.045), line, rot=(R(-13), 0, 0))
    ball("titleDot", (0, -0.19, 0.86), (0.09, 0.02, 0.05), mat("red", 0xD9534F), ico=False, rot=(R(-13), 0, 0))
    export_model("menu_board")


def pendant_lamp():
    wipe()
    dark = mat("cord", 0x2B2118)
    shade_m = mat("shade", 0xE8622C)
    bulb_m = mat("bulb", 0xFFE08A)
    cyl("cord", (0, 0, -0.25), 0.016, 0.5, dark, vertices=6)
    cone("shade", (0, 0, -0.6), 0.3, 0.09, 0.22, shade_m, vertices=14)
    ball("bulb", (0, 0, -0.74), (0.07, 0.07, 0.07), bulb_m, ico=False)
    export_model("pendant_lamp")


def cash_register():
    wipe()
    body_m = mat("body", 0x2E8C9E)
    dark = mat("dark", 0x1F3A44)
    cream = mat("keys", 0xFAF3E3)
    box("body", (0, 0, 0.2), (0.48, 0.42, 0.4), body_m)
    box("drawer", (0, -0.2, 0.1), (0.42, 0.05, 0.16), dark)
    box("displayPost", (0, 0.12, 0.5), (0.1, 0.08, 0.24), dark)
    box("display", (0, 0.1, 0.66), (0.42, 0.06, 0.24), dark, rot=(R(-14), 0, 0))
    box("screen", (0, 0.06, 0.67), (0.34, 0.03, 0.16), mat("screen", 0xBFF3D0), rot=(R(-14), 0, 0))
    for kx in (-0.14, 0.0, 0.14):
        for ky in (-0.08, 0.04):
            ball("key", (kx, ky, 0.41), (0.04, 0.04, 0.025), cream, ico=False)
    export_model("cash_register")


def serving_tray():
    wipe()
    steel = mat("steel", 0xC9D6DE)
    doily = mat("doily", 0xFAF6EE)
    cyl("tray", (0, 0, 0.02), 0.34, 0.035, steel, vertices=16)
    torus("rim", (0, 0, 0.04), 0.33, 0.018, steel)
    cone("doily", (0, 0, 0.05), 0.24, 0.2, 0.015, doily, vertices=14)
    export_model("serving_tray")


def plant_pot():
    wipe()
    terra = mat("terra", 0xC96F4A)
    green = mat("leaf", 0x3E8A45)
    green2 = mat("leaf2", 0x65C466)
    cone("pot", (0, 0, 0.18), 0.16, 0.24, 0.36, terra, vertices=12)
    torus("potRim", (0, 0, 0.37), 0.24, 0.035, terra)
    cyl("trunk", (0, 0, 0.5), 0.035, 0.3, mat("trunk", 0x7A4B2A), vertices=7)
    ball("bush1", (0, 0, 0.78), (0.3, 0.3, 0.26), green)
    ball("bush2", (-0.2, 0.1, 0.66), (0.2, 0.2, 0.18), green2)
    ball("bush3", (0.2, -0.08, 0.68), (0.19, 0.19, 0.17), green2)
    export_model("plant_pot")


for fn in (restaurant_building, counter, stove, brick_oven, table, chair,
           chef, customer_a, customer_b, customer_c, plate, dish_salad,
           dish_soup, dish_pumpkin_pie, dish_egg, dish_bread, dish_corn,
           drink_cup, menu_board, pendant_lamp, cash_register,
           serving_tray, plant_pot):
    wipe()
    fn()

print("RESTAURANT BATCH DONE")

if not bpy.app.background:
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            area.spaces[0].shading.type = "MATERIAL"
            region = area.spaces[0].region_3d
            region.view_location = (0, 0, 0.8)
            region.view_distance = 4.0
    print("LIVE RESTAURANT READY — last built: plant_pot")
