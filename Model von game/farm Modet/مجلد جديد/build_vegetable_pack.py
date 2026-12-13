"""Stylized vegetable asset pack generator.
Run:  blender -b -P build_vegetable_pack.py            -> vegetable_asset_pack.blend
      blender -b -P build_vegetable_pack.py -- render  -> also renders preview.png
"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector, noise
from asset_kit import TAU, reset, sph, qsphere, ellip, tube, patch, add, material, build_assets, studio, check_and_save
import bmesh

OUT = os.path.dirname(os.path.abspath(__file__))
reset()


GREEN = material('M_LeafGreen', (0.08, 0.32, 0.05), (0.15, 0.45, 0.08), rough=0.45, sss=0.2, scale=12)
STEM_BROWN = material('M_StemBrown', (0.25, 0.16, 0.07), (0.4, 0.3, 0.15), rough=0.8, scale=25, bump=0.5)
PAPER = material('M_Papery', (0.78, 0.65, 0.48), (0.9, 0.82, 0.68), rough=0.85, sss=0.05, tex='wave', scale=6, bump=0.4)


# ---------- vegetables: each returns (bmesh, [materials]) ----------
def tomato():
    bm = bmesh.new()
    def body(d):
        h, th = sph(d)
        r = 0.7 * (1 + 0.04 * math.cos(5 * th) * h)
        return Vector((d.x * r, d.y * r, d.z * 0.55 - 0.13 * math.exp(-h * h / 0.06) * max(d.z, 0)))
    add(bm, qsphere(body, 10), 0)
    def calyx(d):
        h, th = sph(d)
        R = (0.08 + 0.34 * ((1 + math.cos(5 * th)) / 2) ** 2) * h
        zb = 0.55 * math.sqrt(max(0, 1 - (R / 0.72) ** 2)) - 0.13 * math.exp(-R * R / 0.06) + 0.025
        return Vector((R * math.cos(th), R * math.sin(th), zb + d.z * 0.02))
    add(bm, qsphere(calyx, 8), 1)
    add(bm, tube(lambda t: Vector((0.1 * t * t, 0, 0.42 + 0.22 * t)), lambda t, a: 0.045 * (1 - 0.2 * t), 8), 1)
    return bm, [material('M_Tomato', (0.75, 0.04, 0.02), (0.9, 0.12, 0.04), rough=0.18, sss=0.3, coat=0.4, scale=5, bump=0.05), GREEN]


def carrot():
    bm = bmesh.new()
    def body(d):
        t = (d.x + 1) / 2  # 0 tip .. 1 crown
        x = 0.65 * (math.copysign(abs(d.x) ** 0.6, d.x) if d.x > 0 else d.x)
        R = 0.27 * (0.1 + 0.9 * t ** 0.7) * (1 + 0.03 * math.sin(t * 45))
        return Vector((x, d.y * R, d.z * R))
    add(bm, qsphere(body, 10), 0)
    for a in (-0.6, -0.3, 0.0, 0.3, 0.6):
        path = lambda t, a=a: Vector((0.6 + 0.55 * t, math.sin(a) * 0.45 * t, 0.05 + 0.35 * t - 0.2 * t * t))
        add(bm, tube(path, lambda t, ang: 0.028 * (1 - 0.4 * t), 10), 1)
        for i, s in enumerate((0.55, 0.75, 0.95)):
            p, tan = path(s), (path(s + 0.05) - path(s - 0.05))
            side = Vector((-tan.y, tan.x, 0.3)).normalized() * (0.06 if i % 2 else -0.06)
            add(bm, ellip(p + side, 0.12, 0.06, 0.015, tan + side * 2), 1)
    return bm, [material('M_Carrot', (0.9, 0.3, 0.02), (1.0, 0.42, 0.05), rough=0.5, sss=0.25, scale=30, bump=0.3), GREEN]


def cucumber():
    bm = bmesh.new()
    def body(d):
        x = 0.8 * math.copysign(abs(d.x) ** 0.45, d.x)
        R = 0.27 * (1 - 0.12 * (x / 0.8) ** 2)
        R += 0.02 * max(0.0, noise.noise(d * 9) - 0.2)  # subtle surface bumps
        return Vector((x, d.y * R, d.z * R))
    add(bm, qsphere(body, 14), 0)
    add(bm, tube(lambda t: Vector((-0.78 - 0.1 * t, 0, 0.02 * t)), lambda t, a: 0.04, 4), 1)
    return bm, [material('M_Cucumber', (0.03, 0.15, 0.03), (0.12, 0.3, 0.06), rough=0.35, sss=0.15, coat=0.2, scale=14, bump=0.35), STEM_BROWN]


def potato():
    bm = bmesh.new()
    eyes = [Vector(v).normalized() for v in ((1, 0.3, 0.4), (-0.6, 0.7, 0.2), (0.2, -0.8, 0.5), (-0.9, -0.3, 0.6), (0.4, 0.5, 0.8))]
    def body(d):
        n = 0.08 * noise.noise(d * 1.6 + Vector((3, 1, 2))) + 0.015 * noise.noise(d * 5)
        n -= sum(0.03 * math.exp(-(d - e).length_squared / 0.008) for e in eyes)
        return Vector((d.x * 0.72, d.y * 0.5, d.z * 0.38)) * (1 + n)
    add(bm, qsphere(body, 10), 0)
    return bm, [material('M_Potato', (0.45, 0.3, 0.12), (0.62, 0.45, 0.2), rough=0.85, sss=0.05, scale=10, bump=0.6)]


def onion():
    bm = bmesh.new()
    def body(d):
        h, th = sph(d)
        top = max(d.z, 0)
        R = 0.6 * (1 + 0.015 * math.cos(14 * th)) * (1 - 0.55 * top ** 2.2)
        return Vector((d.x * R, d.y * R, d.z * 0.55 + 0.1 * top ** 3))
    add(bm, qsphere(body, 10), 0)
    add(bm, tube(lambda t: Vector((0.04 * t * t, 0, 0.55 + 0.35 * t)), lambda t, a: 0.08 - 0.05 * t, 8), 1)
    for k in range(9):
        a = TAU * k / 9
        add(bm, tube(lambda t, a=a: Vector((math.cos(a) * 0.2 * t, math.sin(a) * 0.2 * t, -0.5 - 0.12 * t + 0.05 * t * t)),
                     lambda t, ang: 0.013, 5, 4), 1)
    return bm, [material('M_Onion', (0.32, 0.05, 0.25), (0.55, 0.15, 0.4), rough=0.4, sss=0.2, tex='wave', scale=5, bump=0.3), PAPER]


def bell_pepper(color1, color2, phase):
    def build():
        bm = bmesh.new()
        sq = lambda v: math.copysign(abs(v) ** 0.75, v)
        def body(d):
            h, th = sph(d)
            th += phase
            R = 0.52 * (1 + 0.11 * math.cos(4 * th)) * (1 - 0.15 * max(0.0, -d.z))
            z = sq(d.z) * 0.6 - 0.14 * math.exp(-h * h / 0.05) * max(d.z, 0)
            if d.z < 0:
                z += 0.07 * math.cos(4 * th) * d.z * d.z
            return Vector((sq(d.x) * R, sq(d.y) * R, z))
        add(bm, qsphere(body, 12), 0)
        add(bm, ellip(Vector((0, 0, 0.46)), 0.16, 0.16, 0.045), 1)
        add(bm, tube(lambda t: Vector((0.14 * t * t, 0, 0.45 + 0.26 * t)), lambda t, a: 0.055 * (1 - 0.15 * t), 10), 1)
        return bm, [material(f'M_Pepper_{phase}', color1, color2, rough=0.15, sss=0.2, coat=0.5, scale=4, bump=0.05), GREEN]
    return build


def eggplant():
    bm = bmesh.new()
    zoff = lambda x: 0.18 * ((x / 0.8 + 1) / 2) ** 2
    def body(d):
        t = (d.x + 1) / 2
        R = 0.42 * (1 - 0.55 * t ** 1.3)
        return Vector((d.x * 0.8, d.y * R, d.z * R + zoff(d.x * 0.8)))
    add(bm, qsphere(body, 12), 0)
    # body radius at x, so the calyx hugs the stem end
    def radial(x):
        dx = x / 0.8
        return math.sqrt(max(0, 1 - dx * dx)) * 0.42 * (1 - 0.55 * ((dx + 1) / 2) ** 1.3)
    xs = [0.8 - i * 0.005 for i in range(120)]
    def calyx(d):
        h, phi = sph(d)  # star in the cap plane
        R = (0.1 + 0.22 * ((1 + math.cos(5 * phi)) / 2) ** 1.5) * h
        x = next((x for x in xs if radial(x) >= R), xs[-1])
        return Vector((x + 0.02 + d.z * 0.02, math.cos(phi) * (R + 0.01), math.sin(phi) * (R + 0.01) + zoff(x)))
    add(bm, qsphere(calyx, 8), 1)
    add(bm, tube(lambda t: Vector((0.74 + 0.3 * t, 0, zoff(0.74) + 0.1 * t * t)), lambda t, a: 0.06 * (1 - 0.2 * t), 8), 1)
    return bm, [material('M_Eggplant', (0.08, 0.01, 0.1), (0.2, 0.04, 0.25), rough=0.12, sss=0.1, coat=0.6, scale=4, bump=0.04), GREEN]


def corn():
    bm = bmesh.new()
    add(bm, qsphere(lambda d: Vector((0.72 * math.copysign(abs(d.x) ** 0.5, d.x), d.y * 0.21, d.z * 0.21)), 8), 2)
    for i in range(20):
        x = -0.6 + 1.2 * i / 19
        rk = 0.21 * math.sqrt(max(0, 1 - (x / 0.72) ** 4))
        for j in range(14):
            th = TAU * (j + 0.5 * (i % 2)) / 14
            n, tg = Vector((0, math.cos(th), math.sin(th))), Vector((0, -math.sin(th), math.cos(th)))
            c = Vector((x, 0, 0)) + n * (rk + 0.02)
            add(bm, qsphere(lambda d, c=c, n=n, tg=tg: c + Vector((d.x * 0.034, 0, 0)) + tg * d.y * 0.05 + n * d.z * 0.045, 1), 0)
    for a in (0.2, 1.2, 2.1, 2.95):  # peeled husks
        def husk(u, v, a=a):
            phi = a + v * (0.5 * (1 - u ** 1.6) + 0.04)
            r = 0.25 + 0.35 * u ** 1.5 + 0.04 * (1 - v * v)
            return Vector((0.55 + 0.75 * u, math.cos(phi) * r, math.sin(phi) * r - 0.15 * u * u))
        add(bm, patch(husk, 12, 6, 0.012), 1)
    return bm, [material('M_CornKernel', (0.95, 0.7, 0.08), (1.0, 0.82, 0.25), rough=0.3, sss=0.3, coat=0.2, scale=20, bump=0.1),
                material('M_CornHusk', (0.3, 0.5, 0.12), (0.55, 0.65, 0.25), rough=0.6, sss=0.25, tex='wave', scale=12, bump=0.3),
                material('M_CornCob', (0.9, 0.85, 0.6), rough=0.7)]


def broccoli():
    bm = bmesh.new()
    add(bm, tube(lambda t: Vector((0, 0, 0.62 * t)), lambda t, a: 0.12 - 0.03 * t + 0.06 * (1 - t) ** 4, 10, 12), 0)
    for k in range(5):
        a = TAU * k / 5
        add(bm, tube(lambda t, a=a: Vector((math.cos(a) * 0.3 * t, math.sin(a) * 0.3 * t, 0.42 + 0.3 * t)), lambda t, ang: 0.06 - 0.015 * t, 8), 0)
    def floret(c, r, seed):
        def f(d):
            p = d * r * (1 + 0.13 * noise.noise(d * 3.5 + seed) + 0.05 * noise.noise(d * 10 + seed))
            if d.z < 0:
                p.z *= 0.55
            return c + p
        return qsphere(f, 8)
    add(bm, floret(Vector((0, 0, 0.88)), 0.32, Vector((0, 0, 0))), 1)
    for k in range(5):
        a = TAU * k / 5
        add(bm, floret(Vector((math.cos(a) * 0.34, math.sin(a) * 0.34, 0.74)), 0.25, Vector((k, 2 * k, 1))), 1)
        b = a + TAU / 10
        add(bm, floret(Vector((math.cos(b) * 0.42, math.sin(b) * 0.42, 0.58)), 0.15, Vector((3, k, 5))), 1)
    return bm, [material('M_BroccoliStalk', (0.45, 0.6, 0.22), (0.55, 0.68, 0.3), rough=0.5, sss=0.3, scale=10),
                material('M_BroccoliFloret', (0.06, 0.22, 0.04), (0.15, 0.38, 0.08), rough=0.7, sss=0.2, tex='cells', scale=60, bump=0.8)]


def cabbage():
    bm = bmesh.new()
    c = Vector((0, 0, 0.58))
    add(bm, qsphere(lambda d: c + Vector((d.x, d.y, d.z * 0.9)) * 0.55 * (1 + 0.03 * noise.noise(d * 3)), 10), 1)
    for R, phi_top, n, off in ((0.58, 0.28, 5, 0.0), (0.64, 0.42, 5, TAU / 10)):
        for k in range(n):
            th_c = TAU * k / n + off
            def leaf(u, v, R=R, phi_top=phi_top, th_c=th_c):
                phi = math.pi * (0.94 + (phi_top - 0.94) * u)
                w = (0.3 + 0.7 * math.sin(math.pi * min(1, u * 1.15) * 0.5)) * (1 - 0.85 * max(0, (u - 0.75) / 0.25) ** 2)
                th = th_c + v * w
                rr = R * (1 + 0.18 * u ** 3) + 0.012 * math.exp(-(v * 10) ** 2) + 0.006 * math.sin(u * 30) * (1 - abs(v))
                return c + Vector((math.sin(phi) * math.cos(th), math.sin(phi) * math.sin(th), math.cos(phi) * 0.9)) * rr
            add(bm, patch(leaf, 12, 8, 0.015), 0)
    return bm, [material('M_CabbageLeaf', (0.2, 0.45, 0.12), (0.45, 0.65, 0.3), rough=0.45, sss=0.35, tex='veins', scale=6, bump=0.5),
                material('M_CabbageHeart', (0.55, 0.72, 0.38), (0.7, 0.82, 0.5), rough=0.4, sss=0.35, tex='veins', scale=8, bump=0.3)]


def garlic():
    bm = bmesh.new()
    def body(d):
        h, th = sph(d)
        R = 0.45 * (1 + 0.07 * math.cos(8 * th)) * (1 - 0.7 * max(0, d.z) ** 1.6)
        z = d.z * 0.4 + 0.12 * max(0, d.z) ** 3
        return Vector((d.x * R, d.y * R, z * (0.7 if d.z < 0 else 1)))
    add(bm, qsphere(body, 10), 0)
    add(bm, tube(lambda t: Vector((0.03 * t * t, 0, 0.35 + 0.35 * t)), lambda t, a: (0.06 - 0.035 * t) * (1 + 0.15 * math.cos(4 * a + 6 * t)), 10), 0)
    for k in range(12):
        a = TAU * k / 12
        add(bm, tube(lambda t, a=a: Vector((math.cos(a) * 0.14 * t, math.sin(a) * 0.14 * t, -0.24 - 0.08 * t)), lambda t, ang: 0.01, 4, 4), 1)
    return bm, [material('M_Garlic', (0.93, 0.9, 0.84), (0.85, 0.75, 0.82), rough=0.6, sss=0.15, tex='wave', scale=7, bump=0.25), PAPER]


def pumpkin():
    bm = bmesh.new()
    def body(d):
        h, th = sph(d)
        R = 0.85 * (0.9 + 0.1 * abs(math.cos(4 * th)) ** 0.35)
        dimple = math.exp(-h * h / 0.08)
        z = d.z * 0.62 - (0.2 if d.z > 0 else -0.1) * dimple * min(1, abs(d.z) * 3)
        return Vector((d.x * R, d.y * R, z))
    add(bm, qsphere(body, 14), 0)
    add(bm, tube(lambda t: Vector((0.15 * t * t, 0, 0.38 + 0.3 * t)),
                 lambda t, a: 0.1 * (1 - 0.35 * t) * (1 + 0.18 * math.cos(5 * a + t * 5)) + 0.05 * max(0, 0.15 - t) / 0.15, 12, 10), 1)
    return bm, [material('M_Pumpkin', (0.85, 0.32, 0.02), (1.0, 0.5, 0.08), rough=0.4, sss=0.2, coat=0.15, scale=6, bump=0.15), STEM_BROWN]


VEGGIES = [('Tomato', tomato), ('Carrot', carrot), ('Cucumber', cucumber), ('Potato', potato), ('Onion', onion),
           ('BellPepper_Red', bell_pepper((0.7, 0.02, 0.01), (0.85, 0.08, 0.03), 0.0)),
           ('BellPepper_Yellow', bell_pepper((0.95, 0.65, 0.02), (1.0, 0.8, 0.1), 0.4)),
           ('Eggplant', eggplant), ('Corn', corn), ('Broccoli', broccoli),
           ('Cabbage', cabbage), ('Garlic', garlic), ('Pumpkin', pumpkin)]


objs = build_assets(VEGGIES, 'Vegetables', cols=5, sx=2.4, sy=2.4)
studio(cam_loc=(0, -11, 8.5), cam_target=(0, 0.3, 0.3))
check_and_save(objs, os.path.join(OUT, 'vegetable_asset_pack.blend'), os.path.join(OUT, 'preview.png'))
