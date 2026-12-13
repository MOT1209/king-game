"""Stylized farm tools & machinery pack. Run: blender -b -P build_farm_tools.py [-- render|dry]"""
import os, sys, math, bmesh
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from asset_kit import *
from mathutils import Vector, Matrix, Euler

HERE = os.path.dirname(os.path.abspath(__file__))
reset()

# ---------- shared materials ----------
WOOD = material('M_Wood', (0.50, 0.30, 0.14), (0.30, 0.16, 0.07), rough=0.6, sss=0, tex='wave', scale=3, bump=0.15)
STEEL = material('M_Steel', (0.72, 0.73, 0.75), (0.60, 0.61, 0.63), rough=0.28, sss=0, scale=20, bump=0.03, metal=1.0)
GALV = material('M_Galvanized', (0.70, 0.72, 0.74), (0.52, 0.54, 0.56), rough=0.45, sss=0, tex='cells', scale=14, bump=0.05, metal=1.0)
DARK = material('M_DarkMetal', (0.12, 0.12, 0.13), (0.08, 0.08, 0.09), rough=0.5, sss=0, scale=10, bump=0.05, metal=0.8)
RUBBER = material('M_Rubber', (0.04, 0.04, 0.04), (0.07, 0.07, 0.07), rough=0.9, sss=0, scale=30, bump=0.3)
RED = material('M_PaintRed', (0.62, 0.05, 0.03), (0.55, 0.04, 0.03), rough=0.35, sss=0, coat=0.5, scale=6, bump=0.02)
GREEN = material('M_PaintGreen', (0.10, 0.35, 0.10), (0.08, 0.30, 0.08), rough=0.35, sss=0, coat=0.5, scale=6, bump=0.02)
YELLOW = material('M_PaintYellow', (0.85, 0.62, 0.04), (0.80, 0.56, 0.03), rough=0.35, sss=0, coat=0.5, scale=6, bump=0.02)
LEATHER = material('M_SeatBlack', (0.05, 0.05, 0.05), (0.09, 0.08, 0.08), rough=0.6, sss=0, scale=12, bump=0.15)
GLASS = material('M_Glass', (0.05, 0.10, 0.15), rough=0.05, sss=0, coat=1.0, bump=0.0)
LAMP = material('M_Lamp', (1.0, 0.92, 0.6), rough=0.1, sss=0, bump=0.0)


# ---------- quad hard-surface primitives ----------
def rbox(c, s, bev=0.02, rot=(0, 0, 0)):
    """Box with support loops near every edge (subsurf turns them into small bevels)."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2.0)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=3, use_grid_fill=True)  # coords in {0, ±.5, ±1}
    h = [x / 2 for x in s]
    for v in bm.verts:
        v.co = Vector([0 if abs(t) < 1e-4 else math.copysign(hh if abs(t) > 0.75 else hh - min(bev, hh * 0.45), t)
                       for t, hh in zip(v.co, h)])
    bm.transform(Matrix.Translation(Vector(c)) @ Euler(rot).to_matrix().to_4x4())
    return bm


def _ends(t):  # cluster rings at both ends -> crisp cylinder edges under subsurf
    return 0.5 + 0.5 * math.copysign(abs(2 * t - 1) ** 0.15, 2 * t - 1)


def cyl(p0, p1, r, sides=16, cap=0.12):
    p0, p1 = Vector(p0), Vector(p1)
    return tube(lambda t: p0.lerp(p1, _ends(t)), lambda t, a: r, 4, sides, cap)


def torus(c, R, r, normal=(0, 0, 1), n=24, sides=8, sx=1.0):
    N = Vector(normal).normalized()
    u = N.orthogonal().normalized(); v = N.cross(u)
    bm = bmesh.new()
    g = [[bm.verts.new(Vector(c) + (u * math.cos(a) * sx + v * math.sin(a)) * (R + r * math.cos(b)) + N * r * math.sin(b))
          for b in (TAU * j / sides for j in range(sides))] for a in (TAU * i / n for i in range(n))]
    for i in range(n):
        for j in range(sides):
            bm.faces.new((g[i][j], g[(i + 1) % n][j], g[(i + 1) % n][(j + 1) % sides], g[i][(j + 1) % sides]))
    return bm


def wheel(bm, c, R, w, tire, hub, lugs=True):
    """Treaded tyre on an axle along Y plus a hub."""
    c, d = Vector(c), Vector((0, w / 2, 0))
    def rad(t, a):
        k = int(round(a / (TAU / 48))) % 48
        groove = 0.07 if lugs and (k // 2) % 2 else 0.0
        return R * (0.84 + 0.16 * math.sin(math.pi * t) ** 0.4 - groove * math.sin(math.pi * t))
    add(bm, tube(lambda t: c - d + 2 * d * t, rad, 6, 48, cap=-0.1), tire)
    add(bm, cyl(c - d * 1.08, c + d * 1.08, R * 0.5, 16, cap=0.15), hub)


def open_basin(z0, bot, top, h, thick=0.025, bev=0.06):
    """Open-top tapered tray (5 sides), solidified."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2.0)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=3, use_grid_fill=True)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.calc_center_median().z > 0.99], context='FACES')
    for v in bm.verts:
        f = (v.co.z + 1) / 2
        hw = [(b + (t - b) * f) / 2 for b, t in zip(bot, top)]
        xy = [0 if abs(q) < 1e-4 else math.copysign(hh if abs(q) > 0.75 else hh - bev, q) for q, hh in zip(v.co[:2], hw)]
        z = 0 if f < 1e-4 else (h if f > 0.99 else (bev if f < 0.4 else (h / 2 if f < 0.6 else h - bev)))
        v.co = Vector((xy[0], xy[1], z0 + z))
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=thick)
    return bm


# ---------- assets (vehicles face +X) ----------
def tractor():
    bm = bmesh.new(); M = [RED, DARK, RUBBER, YELLOW, STEEL, LEATHER, LAMP]
    add(bm, rbox((0.1, 0, 0.78), (2.9, 0.62, 0.34), 0.04), 1)                  # chassis
    add(bm, rbox((0.62, 0, 1.12), (1.85, 0.78, 0.66), 0.08), 0)                # hood
    add(bm, rbox((1.56, 0, 1.1), (0.06, 0.66, 0.56), 0.02), 1)                 # grille
    for y in (-0.24, 0.24):
        add(bm, cyl((1.55, y, 1.32), (1.62, y, 1.32), 0.07), 6)                # headlights
    for y in (-0.76, 0.76):
        add(bm, rbox((-0.85, y, 1.58), (1.25, 0.5, 0.08), 0.03), 0)           # fenders
        add(bm, rbox((-1.45, y, 1.15), (0.08, 0.5, 0.85), 0.03), 0)
        add(bm, cyl((-1.38, y * 0.8, 1.6), (-1.38, y * 0.8, 2.5), 0.045), 1)  # roll bar
        wheel(bm, (-0.85, y, 0.78), 0.78, 0.46, 2, 3)                          # rear wheels
        wheel(bm, (1.12, y * 0.72, 0.44), 0.44, 0.26, 2, 3)                    # front wheels
    add(bm, rbox((-1.15, 0, 2.55), (1.0, 1.45, 0.08), 0.03), 0)                # canopy
    add(bm, rbox((-0.6, 0, 1.08), (1.0, 1.0, 0.12), 0.03), 1)                  # floor deck
    add(bm, rbox((-0.95, 0, 1.38), (0.48, 0.52, 0.14), 0.05), 5)               # seat
    add(bm, rbox((-1.2, 0, 1.65), (0.12, 0.5, 0.5), 0.05), 5)
    add(bm, cyl((-0.82, 0, 1.3), (-0.95, 0, 1.38), 0.05), 1)
    add(bm, cyl((-0.28, 0, 1.4), (-0.5, 0, 1.88), 0.035), 1)                   # steering column
    add(bm, torus((-0.5, 0, 1.88), 0.2, 0.025, (-0.4, 0, 1)), 1)              # steering wheel
    add(bm, cyl((0.95, 0.24, 1.4), (0.95, 0.24, 2.3), 0.055, cap=0.0), 4)     # exhaust
    add(bm, cyl((0.95, 0.24, 2.3), (0.95, 0.24, 2.38), 0.07, cap=-0.3), 4)
    return bm, M


def combine():
    bm = bmesh.new(); M = [GREEN, YELLOW, DARK, RUBBER, GLASS, STEEL, RED]
    add(bm, rbox((-0.3, 0, 1.75), (3.1, 1.7, 1.9), 0.1), 0)                    # body
    add(bm, rbox((-0.7, 0, 2.98), (1.8, 1.5, 0.6), 0.08), 1)                   # grain tank
    add(bm, rbox((0.85, 0, 3.05), (1.0, 1.25, 0.9), 0.06), 4)                  # cab glass
    add(bm, rbox((0.85, 0, 3.55), (1.15, 1.4, 0.1), 0.04), 1)                  # cab roof
    add(bm, rbox((1.75, 0, 1.25), (1.3, 1.1, 0.6), 0.05, (0, 0.45, 0)), 0)     # feeder housing
    add(bm, rbox((2.55, 0, 0.42), (0.9, 4.0, 0.45), 0.05), 1)                  # header trough
    for y in (-1.98, 1.98):
        add(bm, rbox((2.55, y, 0.8), (0.95, 0.06, 0.8), 0.02), 1)              # header side plates
        add(bm, cyl((2.2, y * 0.99, 1.0), (2.7, y * 0.99, 1.25), 0.035), 2)    # reel arms
    for i in range(9):                                                         # cutter-bar fingers
        y = -1.8 + i * 0.45
        add(bm, cyl((2.95, y, 0.25), (3.15, y, 0.22), 0.025), 5)
    ax = (2.75, 0, 1.25)
    add(bm, cyl((2.75, -1.95, 1.25), (2.75, 1.95, 1.25), 0.06), 2)             # reel axle
    for k in range(6):                                                         # reel bats
        a = TAU * k / 6
        p = Vector((2.75 + 0.48 * math.cos(a), 0, 1.25 + 0.48 * math.sin(a)))
        add(bm, cyl(p + Vector((0, -1.88, 0)), p + Vector((0, 1.88, 0)), 0.035, 8), 6)
    for y in (-1.6, 0.0, 1.6):
        add(bm, torus((2.75, y, 1.25), 0.48, 0.025, (0, 1, 0)), 2)
    for y in (-1.0, 1.0):
        wheel(bm, (0.55, y, 0.88), 0.88, 0.5, 3, 1)
        wheel(bm, (-1.45, y * 0.85, 0.5), 0.5, 0.3, 3, 1)
    add(bm, tube(bez((-1.3, 0.6, 3.1), (-1.9, 1.2, 3.35), (-1.7, 1.9, 3.45), (-1.3, 2.2, 3.4)),
                 lambda t, a: 0.1, 12, 12), 0)                                  # unloading auger
    add(bm, cone(bez((-1.3, 2.2, 3.4), (-1.18, 2.25, 3.2)), 0.11, 0.08, 2, 12), 2)
    add(bm, cyl((-1.4, -0.55, 2.7), (-1.4, -0.55, 3.6), 0.06, cap=-0.3), 5)    # exhaust
    return bm, M


def wheelbarrow():
    bm = bmesh.new(); M = [GREEN, WOOD, RUBBER, STEEL]
    basin = open_basin(0.45, (0.62, 0.44), (1.05, 0.78), 0.4)
    basin.transform(Matrix.Translation((0.05, 0, 0.45)) @ Matrix.Rotation(-0.12, 4, 'Y') @ Matrix.Translation((0, 0, -0.45)))
    add(bm, basin, 0)
    wheel(bm, (0.68, 0, 0.21), 0.21, 0.1, 2, 3)
    for y in (-1, 1):
        add(bm, tube(bez((0.7, 0.08 * y, 0.21), (0.2, 0.2 * y, 0.42), (-0.85, 0.3 * y, 0.62)),
                     lambda t, a: 0.024, 10, 8), 1)                             # handles
        add(bm, cyl((-0.85, 0.3 * y, 0.62), (-1.05, 0.31 * y, 0.66), 0.03), 2)  # grips
        add(bm, cyl((-0.3, 0.25 * y, 0.5), (-0.36, 0.27 * y, 0.0), 0.016), 3)  # legs
        add(bm, rbox((-0.36, 0.27 * y, 0.012), (0.1, 0.05, 0.024), 0.008), 3)
    add(bm, cyl((0.68, -0.09, 0.21), (0.68, 0.09, 0.21), 0.015), 3)            # axle
    return bm, M


def _shaft(bm, x0, x1, r=0.02, mat=0):
    add(bm, cyl((x0, 0, r), (x1, 0, r), r, 12, 0.2), mat)


def spade():
    bm = bmesh.new(); M = [WOOD, STEEL, DARK]
    _shaft(bm, -0.5, 0.42)
    add(bm, tube(bez((-0.5, -0.05, 0.02), (-0.72, -0.1, 0.02), (-0.72, 0.1, 0.02), (-0.5, 0.05, 0.02)),
                 lambda t, a: 0.016, 12, 8), 0)                                 # D-grip loop
    add(bm, cyl((-0.68, -0.07, 0.02), (-0.68, 0.07, 0.02), 0.02), 0)           # grip bar
    add(bm, cone(bez((0.38, 0, 0.022), (0.5, 0, 0.022)), 0.024, 0.035, 2, 12), 2)  # socket
    add(bm, patch(lambda u, v: Vector((0.5 + 0.32 * u, v * (0.095 + 0.01 * u) * (1 - 0.15 * u ** 6),
                                      0.035 + 0.05 * v * v - 0.02 * u)), 10, 8, 0.006), 1)  # curved blade
    return bm, M


def pitchfork():
    bm = bmesh.new(); M = [WOOD, STEEL]
    _shaft(bm, -0.85, 0.45)
    add(bm, cone(bez((0.43, 0, 0.02), (0.55, 0, 0.02)), 0.024, 0.03, 2, 12), 1)
    add(bm, tube(bez((0.56, -0.12, 0.03), (0.54, 0, 0.02), (0.56, 0.12, 0.03)), lambda t, a: 0.014, 10, 8), 1)
    for y in (-0.12, -0.04, 0.04, 0.12):
        add(bm, cone(bez((0.56, y, 0.03), (0.85, y * 1.1, 0.02), (1.02, y * 1.15, 0.1)), 0.012, 0.004, 10, 8), 1)
    return bm, M


def rake():
    bm = bmesh.new(); M = [WOOD, STEEL, DARK]
    _shaft(bm, -0.85, 0.5)
    add(bm, cone(bez((0.48, 0, 0.02), (0.58, 0, 0.025)), 0.024, 0.016, 2, 12), 2)
    add(bm, rbox((0.6, 0, 0.025), (0.05, 0.46, 0.035), 0.008), 1)
    for i in range(12):
        y = -0.21 + i * 0.42 / 11
        add(bm, cone(bez((0.61, y, 0.035), (0.62, y, 0.09), (0.67, y, 0.12)), 0.008, 0.004, 4, 8), 1)
    return bm, M


def hoe():
    bm = bmesh.new(); M = [WOOD, STEEL, DARK]
    _shaft(bm, -0.85, 0.42)
    add(bm, cone(bez((0.4, 0, 0.02), (0.48, 0, 0.022)), 0.024, 0.02, 2, 12), 2)
    add(bm, tube(bez((0.48, 0, 0.022), (0.56, 0, 0.03), (0.56, 0, 0.12)), lambda t, a: 0.012, 8, 8), 2)  # neck
    add(bm, rbox((0.58, 0, 0.075), (0.012, 0.18, 0.15), 0.004, (0, 0.35, 0)), 1)  # angled blade
    return bm, M


def sickle():
    bm = bmesh.new(); M = [STEEL, WOOD, DARK]
    add(bm, tube(lambda t: (-0.3 + 0.3 * t, 0, 0.026), lambda t, a: 0.022 + 0.004 * math.cos(t * TAU * 3), 18, 12), 1)
    add(bm, cyl((-0.01, 0, 0.026), (0.04, 0, 0.026), 0.026), 2)               # ferrule
    c, R = Vector((0.04, 0.2, 0.026)), 0.2
    def blade(u, v):
        a = -math.pi / 2 + u * math.pi * 1.25
        w = 0.035 * math.sin(math.pi * min(1, 0.15 + u)) ** 0.7
        return c + Vector((math.cos(a), math.sin(a), 0)) * (R + v * w) + Vector((0, 0, 0.004 * u))
    add(bm, patch(blade, 16, 4, 0.005), 0)
    return bm, M


def watering_can():
    bm = bmesh.new(); M = [GREEN, GALV, DARK]
    add(bm, tube(lambda t: (0, 0, 0.34 * _ends(t)), lambda t, a: 0.15 * (1 - 0.05 * _ends(t)), 4, 20, cap=0.12), 0)
    add(bm, torus((0, 0, 0.34), 0.13, 0.012, n=24), 1)                         # top rim
    add(bm, torus((0, 0, 0.0), 0.15, 0.01, n=24), 1)                           # base rim
    add(bm, tube(bez((-0.13, 0, 0.3), (-0.12, 0, 0.5), (0.06, 0, 0.5), (0.08, 0, 0.34)), lambda t, a: 0.016, 14, 8), 1)
    add(bm, tube(bez((-0.145, 0, 0.27), (-0.26, 0, 0.22), (-0.24, 0, 0.08), (-0.145, 0, 0.07)),
                 lambda t, a: 0.014, 12, 8), 1)                                 # back handle
    add(bm, cone(bez((0.12, 0, 0.08), (0.3, 0, 0.2), (0.44, 0, 0.4)), 0.035, 0.018, 10, 10), 0)  # spout
    add(bm, cone(bez((0.44, 0, 0.4), (0.48, 0, 0.45)), 0.02, 0.05, 2, 16), 1)  # rose
    return bm, M


def crate_and_can():
    bm = bmesh.new(); M = [WOOD, GALV, DARK]
    cx, W, D, H = -0.36, 0.6, 0.4, 0.3
    for x in (-1, 1):
        for y in (-1, 1):
            add(bm, rbox((cx + x * (W / 2 - 0.025), y * (D / 2 - 0.025), H / 2), (0.05, 0.05, H), 0.006), 0)
    for z in (0.05, 0.15, 0.25):
        for y in (-1, 1):
            add(bm, rbox((cx, y * (D / 2 - 0.006), z), (W, 0.012, 0.07), 0.004), 0)
        for x in (-1, 1):
            add(bm, rbox((cx + x * (W / 2 - 0.006), 0, z), (0.012, D - 0.03, 0.07), 0.004), 0)
    for y in (-0.12, 0.0, 0.12):
        add(bm, rbox((cx, y, 0.012), (W - 0.03, 0.09, 0.012), 0.004), 0)
    # milk churn: body, shoulder, neck, lip
    def r(t, a):
        if t < 0.55: return 0.16
        if t < 0.78: return 0.16 - 0.08 * math.sin((t - 0.55) / 0.23 * math.pi / 2)
        return 0.08 if t < 0.93 else 0.095
    add(bm, tube(lambda t: (0.32, 0, 0.62 * t), r, 24, 20, cap=0.05), 1)
    add(bm, cyl((0.32, 0, 0.62), (0.32, 0, 0.67), 0.1), 1)                    # lid
    add(bm, tube(bez((0.32, -0.04, 0.67), (0.32, 0, 0.73), (0.32, 0.04, 0.67)), lambda t, a: 0.01, 8, 8), 2)
    for y in (-1, 1):
        add(bm, tube(bez((0.32, 0.13 * y, 0.42), (0.32, 0.22 * y, 0.46), (0.32, 0.14 * y, 0.5)),
                     lambda t, a: 0.013, 8, 8), 1)                              # side handles
    add(bm, torus((0.32, 0, 0.02), 0.16, 0.012, n=24), 1)
    return bm, M


TOOLS = [('Tractor', tractor), ('Combine_Harvester', combine), ('Wheelbarrow', wheelbarrow), ('Spade', spade),
         ('Pitchfork', pitchfork), ('Rake', rake), ('Hoe', hoe), ('Sickle', sickle),
         ('Watering_Can', watering_can), ('Crate_and_MilkCan', crate_and_can)]
objs = build_assets(TOOLS, 'FarmTools', cols=4, sx=2.2, sy=1.6)
LAYOUT = {'Tractor': (-2.8, 2.7), 'Combine_Harvester': (2.6, 2.7),       # vehicles in the back row
          'Wheelbarrow': (-3.4, -0.6), 'Watering_Can': (-1.3, -0.6), 'Crate_and_MilkCan': (0.6, -0.6), 'Sickle': (2.4, -0.6),
          'Spade': (-3.3, -2.2), 'Pitchfork': (-1.1, -2.2), 'Rake': (1.1, -2.2), 'Hoe': (3.3, -2.2)}
for ob in objs:
    ob.location = (*LAYOUT[ob.name], 0)
studio(cam_loc=(0, -13, 8.5), cam_target=(0, 0.6, 0.6), lens=32, light_scale=0.8, light_target=(0, 0.5, 0.8))
check_and_save(objs, os.path.join(HERE, 'farm_tools_pack.blend'), os.path.join(HERE, 'preview_tools.png'))
