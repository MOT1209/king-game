"""Stylized farm-animal asset pack generator. Animals face -Y, symmetric about X=0, neutral standing pose.
Run:  blender -b -P build_farm_animals.py            -> farm_animals_pack.blend
      blender -b -P build_farm_animals.py -- render  -> also renders preview_animals.png
"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bmesh
from mathutils import Vector, noise
from asset_kit import (TAU, reset, qsphere, ellip, tube, bez, cone, add, material, group,
                       build_assets, studio, check_and_save)

OUT = os.path.dirname(os.path.abspath(__file__))
reset()

S = (1, -1)  # mirror sides

# shared materials
EYE = material('M_Eye', (0.01, 0.01, 0.012), rough=0.05, sss=0.0, coat=1.0, bump=0.0)
PINK = material('M_PinkSkin', (0.95, 0.55, 0.6), (0.9, 0.5, 0.55), rough=0.5, sss=0.4, scale=20, bump=0.1)
HOOF = material('M_Hoof', (0.08, 0.06, 0.05), (0.15, 0.12, 0.1), rough=0.4, sss=0.0, scale=30, bump=0.2)
HORN = material('M_Horn', (0.85, 0.78, 0.62), (0.7, 0.6, 0.45), rough=0.4, sss=0.1, tex='wave', scale=10, bump=0.3)
BEAK = material('M_Beak', (1.0, 0.62, 0.05), (1.0, 0.5, 0.02), rough=0.35, sss=0.2, scale=15, bump=0.05)
COMB = material('M_Comb', (0.85, 0.03, 0.03), (0.95, 0.1, 0.08), rough=0.4, sss=0.4, scale=20, bump=0.15)
BLACK = material('M_BlackNose', (0.03, 0.02, 0.02), rough=0.3, sss=0.0, coat=0.5, bump=0.0)


def fur(name, c1, c2=None, scale=90, bump=0.12, **kw):
    return material(name, c1, c2 or c1, rough=0.75, sss=0.15, scale=scale, bump=bump, **kw)


def feather(name, c1, c2=None, scale=25, **kw):
    return material(name, c1, c2 or c1, rough=0.6, sss=0.1, tex='cells', scale=scale, bump=0.25, **kw)


def E(bm, mi, c, sx, sy, sz, d=None, cuts=4):
    add(bm, ellip(c, sx, sy, sz, d, cuts), mi)


def legname(x, y=None):
    """Animal faces -Y, so its left side is +X."""
    return 'leg_' + ('' if y is None else 'F' if y < 0 else 'B') + ('L' if x > 0 else 'R')


def leg(bm, mi, x, y, top, bottom, r0, r1, hoof_mi=None, hoof_h=0.0, sides=8):
    """Straight vertical leg (mirrored by caller) with optional hoof below it."""
    prev = group(legname(x, y))
    add(bm, cone(lambda t: Vector((x, y, top + (bottom + hoof_h - top) * t)), r0, r1, 6, sides), mi)
    if hoof_mi is not None:
        add(bm, cone(lambda t: Vector((x, y, bottom + hoof_h * (1 - t))), r1 * 1.1, r1 * 1.2, 2, sides), hoof_mi)
    group(prev)


def eyes(bm, x, y, z, r):
    prev = group('head')
    for s in S:
        E(bm, 0, (s * x, y, z), r * 0.8, r * 0.6, r, cuts=2)
    group(prev)


def bird_feet(bm, mi, x, y, r=0.02, toe=0.12):
    prev = group('body')
    for s in S:
        group(legname(s))
        for a in (-0.6, 0.0, 0.6, math.pi):
            d = Vector((math.sin(a), -math.cos(a), 0)) * (toe * (0.6 if a == math.pi else 1))
            add(bm, cone(lambda t, s=s, d=d: Vector((s * x, y, 0.02)) + Vector((s * d.x, d.y, 0)) * t, r, r * 0.6, 3, 4), mi)
    group(prev)


# ---------- animals: each returns (bmesh, [materials]); material 0 is always EYE ----------
def cow():
    bm = bmesh.new()  # 1 body, 2 pink, 3 hoof, 4 horn
    E(bm, 1, (0, 0, 1.05), 0.55, 0.95, 0.5, cuts=6)
    for s in S:
        for y in (-0.55, 0.55):
            leg(bm, 1, s * 0.32, y, 0.95, 0, 0.14, 0.12, 3, 0.12)
    group('head')
    add(bm, cone(bez((0, -0.7, 1.2), (0, -0.85, 1.3), (0, -0.98, 1.42)), 0.32, 0.27), 1)
    E(bm, 1, (0, -1.05, 1.45), 0.36, 0.36, 0.36, cuts=5)
    E(bm, 2, (0, -1.36, 1.3), 0.3, 0.2, 0.22)
    for s in S:
        E(bm, 3, (s * 0.1, -1.55, 1.32), 0.04, 0.02, 0.03, cuts=1)  # nostrils
        E(bm, 1, (s * 0.45, -1.0, 1.55), 0.18, 0.05, 0.08, (s, 0, -0.25))
        add(bm, cone(bez((s * 0.2, -1.0, 1.72), (s * 0.3, -1.0, 1.85), (s * 0.34, -1.08, 1.93)), 0.06, 0.02), 4)
        for y in (0.25, 0.45):
            group('body'); add(bm, cone(lambda t, s=s, y=y: Vector((s * 0.09, y, 0.55 - 0.12 * t)), 0.035, 0.028, 3), 2); group('head')
    eyes(bm, 0.21, -1.32, 1.55, 0.07)
    group('body')
    E(bm, 2, (0, 0.35, 0.62), 0.22, 0.22, 0.14)  # udder
    group('tail')
    add(bm, cone(bez((0, 0.93, 1.3), (0, 1.08, 1.05), (0, 1.06, 0.62)), 0.035, 0.028, 10), 1)
    E(bm, 3, (0, 1.06, 0.56), 0.06, 0.06, 0.11)
    return bm, [EYE, fur('M_CowSpots', (0.95, 0.94, 0.92), (0.04, 0.04, 0.04), scale=2.2, bump=0.05, ramp=(0.52, 0.54)), PINK, HOOF, HORN]


def sheep():
    bm = bmesh.new()  # 1 wool, 2 face, 3 hoof
    def wool(c, sx, sy, sz, amp=0.09):
        return qsphere(lambda d: Vector(c) + Vector((d.x * sx, d.y * sy, d.z * sz)) *
                       (1 + amp * noise.noise(Vector((abs(d.x), d.y, d.z)) * 4.0)), 10)
    add(bm, wool((0, 0, 0.85), 0.55, 0.72, 0.5), 1)
    for s in S:
        for y in (-0.42, 0.42):
            leg(bm, 2, s * 0.28, y, 0.55, 0, 0.075, 0.07, 3, 0.1)
        group('head'); E(bm, 2, (s * 0.3, -0.83, 1.12), 0.15, 0.05, 0.07, (s, 0, -0.3)); group('body')
    group('head')
    E(bm, 2, (0, -0.85, 1.08), 0.24, 0.3, 0.26, cuts=4)
    add(bm, wool((0, -0.75, 1.3), 0.25, 0.22, 0.15, 0.12), 1)
    eyes(bm, 0.13, -1.08, 1.16, 0.05)
    group('tail')
    add(bm, wool((0, 0.75, 0.95), 0.13, 0.13, 0.13), 1)
    return bm, [EYE, material('M_Wool', (0.95, 0.94, 0.9), (0.85, 0.83, 0.78), rough=0.9, sss=0.2, tex='cells', scale=18, bump=0.6),
                fur('M_SheepFace', (0.12, 0.1, 0.09), (0.18, 0.15, 0.13)), HOOF]


def goat():
    bm = bmesh.new()  # 1 brown, 2 white, 3 hoof, 4 horn
    E(bm, 1, (0, 0, 1.0), 0.4, 0.72, 0.38, cuts=6)
    for s in S:
        for y in (-0.46, 0.46):
            leg(bm, 2, s * 0.24, y, 0.9, 0, 0.085, 0.07, 3, 0.1)
        group('head')
        E(bm, 2, (s * 0.25, -0.86, 1.6), 0.16, 0.04, 0.06, (s, 0.2, -0.4))
        add(bm, cone(bez((s * 0.1, -0.83, 1.72), (s * 0.15, -0.68, 1.97), (s * 0.19, -0.48, 1.86)), 0.05, 0.015, 10), 4)
    add(bm, cone(bez((0, -0.5, 1.12), (0, -0.68, 1.3), (0, -0.78, 1.47)), 0.2, 0.15), 1)
    E(bm, 2, (0, -0.85, 1.55), 0.2, 0.26, 0.2)
    E(bm, 2, (0, -1.06, 1.46), 0.14, 0.15, 0.13)
    E(bm, 3, (0, -1.2, 1.48), 0.04, 0.02, 0.03, cuts=1)
    add(bm, cone(bez((0, -1.04, 1.36), (0, -1.07, 1.24), (0, -1.02, 1.14)), 0.045, 0.012), 2)
    eyes(bm, 0.15, -0.98, 1.62, 0.05)
    group('tail')
    add(bm, cone(bez((0, 0.68, 1.15), (0, 0.8, 1.28), (0, 0.78, 1.42)), 0.05, 0.02), 2)
    return bm, [EYE, fur('M_GoatBrown', (0.62, 0.42, 0.25), (0.7, 0.5, 0.32)), fur('M_GoatWhite', (0.93, 0.9, 0.85)), HOOF, HORN]


def chicken(rooster=False):
    bm = bmesh.new()  # 1 body, 2 wing/tail, 3 beak+legs, 4 comb
    k = 1.15 if rooster else 1.0
    lh = 0.32 if rooster else 0.24  # leg height
    E(bm, 1, (0, 0, lh + 0.33 * k), 0.36 * k, 0.44 * k, 0.37 * k, cuts=5)
    hz, hy = lh + 0.8 * k, -0.36 * k
    group('head')
    E(bm, 1, (0, hy, hz), 0.2 * k, 0.2 * k, 0.21 * k)
    add(bm, cone(lambda t: Vector((0, hy - 0.18 * k - 0.14 * k * t, hz - 0.03 - 0.03 * t)), 0.06 * k, 0.012, 4), 3)
    eyes(bm, 0.13 * k, hy - 0.13 * k, hz + 0.05 * k, 0.035 * k)
    lobes = 5 if rooster else 3
    for i in range(lobes):
        u = i / (lobes - 1) - 0.5
        E(bm, 4, (0, hy + u * 0.22 * k, hz + 0.2 * k + (0.06 if rooster else 0.03) * (1 - 4 * u * u)), 0.025 * k, 0.05 * k, (0.1 if rooster else 0.06) * k)
    for s in S:
        E(bm, 4, (s * 0.03 * k, hy - 0.16 * k, hz - (0.14 if rooster else 0.11) * k), 0.03 * k, 0.03 * k, (0.08 if rooster else 0.05) * k)
        group('wing_' + legname(s)[4:])
        E(bm, 1 if rooster else 2, (s * 0.34 * k, 0.02, lh + 0.36 * k), 0.07 * k, 0.3 * k, 0.2 * k, (0, 1, -0.2))
        group(legname(s))
        add(bm, cone(lambda t, s=s: Vector((s * 0.12, 0, lh + 0.06 - lh * t)), 0.035, 0.025, 4), 3)
        group('head')
    bird_feet(bm, 3, 0.12, 0.0)
    group('tail')
    if rooster:  # arching sickle feathers
        for x in (-0.2, -0.12, -0.04, 0.04, 0.12, 0.2):
            h = 0.95 - 0.12 * abs(x) / 0.08
            add(bm, cone(bez((x * 0.5, 0.38, lh + 0.55), (x * 1.5, 0.85, lh + 0.6 + h * 1.5), (x * 2.2, 1.3, lh + 0.25 + h * 0.35)), 0.06, 0.012, 14), 2)
        group('head'); E(bm, 1, (0, hy + 0.05, hz - 0.22), 0.2, 0.18, 0.2)  # neck hackles
    else:
        for x in (-0.12, -0.06, 0.0, 0.06, 0.12):
            E(bm, 2, (x, 0.42, lh + 0.62), 0.2, 0.07, 0.025, (x * 1.8, 0.5, 1))
    mats = [EYE, feather('M_RoosterBody', (0.65, 0.22, 0.04), (0.9, 0.5, 0.08)), feather('M_RoosterTail', (0.02, 0.12, 0.06), (0.05, 0.25, 0.15), coat=0.6)] if rooster \
        else [EYE, feather('M_HenBody', (0.48, 0.2, 0.08), (0.62, 0.3, 0.12)), feather('M_HenTail', (0.3, 0.12, 0.05), (0.4, 0.18, 0.07))]
    return bm, mats + [BEAK, COMB]


def chick():
    bm = bmesh.new()  # 1 fluff, 2 beak/legs
    E(bm, 1, (0, 0, 0.28), 0.2, 0.22, 0.2, cuts=4)
    group('head')
    E(bm, 1, (0, -0.1, 0.5), 0.15, 0.15, 0.15, cuts=4)
    add(bm, cone(lambda t: Vector((0, -0.24 - 0.06 * t, 0.49)), 0.035, 0.008, 3), 2)
    eyes(bm, 0.07, -0.21, 0.54, 0.025)
    for s in S:
        group('wing_' + legname(s)[4:]); E(bm, 1, (s * 0.19, 0.0, 0.3), 0.04, 0.1, 0.07, (0, 1, -0.3))
        group(legname(s)); add(bm, cone(lambda t, s=s: Vector((s * 0.07, 0, 0.1 - 0.08 * t)), 0.018, 0.014, 3, 6), 2)
    bird_feet(bm, 2, 0.07, 0.0, 0.012, 0.06)
    group('tail')
    E(bm, 1, (0, 0.2, 0.38), 0.05, 0.06, 0.04, (0, 1, 0.8))
    return bm, [EYE, material('M_ChickFluff', (1.0, 0.85, 0.2), (1.0, 0.92, 0.45), rough=0.9, sss=0.3, scale=60, bump=0.3), BEAK]


def duck():
    bm = bmesh.new()  # 1 white, 2 bill/feet
    E(bm, 1, (0, 0.05, 0.4), 0.3, 0.45, 0.27, cuts=5)
    group('tail')
    E(bm, 1, (0, 0.45, 0.52), 0.15, 0.1, 0.05, (0, 1, 0.7))
    group('head')
    add(bm, cone(bez((0, -0.28, 0.52), (0, -0.36, 0.66), (0, -0.38, 0.82)), 0.14, 0.12), 1)
    E(bm, 1, (0, -0.4, 0.9), 0.17, 0.2, 0.17)
    E(bm, 2, (0, -0.62, 0.85), 0.14, 0.1, 0.035, (0, -1, -0.15))
    eyes(bm, 0.12, -0.53, 0.95, 0.03)
    for s in S:
        group('wing_' + legname(s)[4:]); E(bm, 1, (s * 0.28, 0.08, 0.45), 0.06, 0.3, 0.16, (0, 1, 0.15))
        group(legname(s))
        add(bm, cone(lambda t, s=s: Vector((s * 0.12, 0.05 - 0.05 * t, 0.2 - 0.16 * t)), 0.035, 0.03, 3), 2)
        E(bm, 2, (s * 0.12, -0.08, 0.02), 0.1, 0.13, 0.02, cuts=2)
    return bm, [EYE, feather('M_DuckWhite', (0.97, 0.97, 0.95), (0.9, 0.9, 0.88), scale=30), BEAK]


def equine(donkey=False):
    bm = bmesh.new()  # 1 coat, 2 mane/tail, 3 hoof, 4 muzzle
    k = 0.82 if donkey else 1.0
    bz = 1.45 * k
    E(bm, 1, (0, 0, bz), 0.42 * k, 0.95 * k, 0.45 * k, cuts=6)
    for s in S:
        for y in (-0.62 * k, 0.62 * k):
            leg(bm, 1, s * 0.25 * k, y, bz - 0.2 * k, 0, 0.14 * k, 0.1 * k, 3, 0.12 * k)
    # upright arched neck, long head angled down-forward (avoids the camel look)
    neck = bez((0, -0.62 * k, bz + 0.12 * k), (0, -0.82 * k, bz + 0.5 * k), (0, -0.88 * k, bz + 0.88 * k))
    group('head')
    add(bm, cone(neck, 0.3 * k, 0.2 * k), 1)
    hs = 1.15 if donkey else 1.0  # donkey: bigger head
    hc = Vector((0, -0.95 * k, bz + 0.95 * k))  # poll (top of head)
    E(bm, 1, hc + Vector((0, -0.16, -0.14)) * k * hs, 0.36 * k * hs, 0.15 * k * hs, 0.17 * k * hs, (0, -0.8, -1))
    E(bm, 4, hc + Vector((0, -0.36, -0.42)) * k * hs, 0.14 * k * hs, 0.14 * k * hs, 0.13 * k * hs, (0, -0.8, -1))
    eyes(bm, 0.13 * k * hs, hc.y - 0.1 * k * hs, hc.z - 0.06 * k * hs, 0.04 * k)
    for s in S:
        if donkey:
            E(bm, 1, hc + Vector((s * 0.12, 0.05, 0.32)) * k, 0.32 * k, 0.08 * k, 0.05 * k, (s * 0.3, 0.1, 1))
        else:
            E(bm, 1, hc + Vector((s * 0.08, 0.02, 0.12)), 0.11, 0.045, 0.05, (s * 0.3, 0, 1))
    for i in range(8):  # mane along the back of the neck
        t = i / 7
        E(bm, 2, neck(t) + Vector((0, 0.2 - 0.06 * t, 0.06)) * k, (0.1 if donkey else 0.15) * k, 0.05 * k, 0.09 * k, (0, 0.9, -0.3), cuts=2)
    E(bm, 2, hc + Vector((0, -0.12, 0.05)) * k, 0.1 * k, 0.05 * k, 0.05 * k, (0, -1, -0.5), cuts=2)  # forelock
    group('tail')
    if donkey:
        add(bm, cone(bez((0, 0.92 * k, bz + 0.15), (0, 1.02 * k, bz - 0.15), (0, 1.0 * k, bz - 0.6)), 0.035, 0.03, 10), 1)
        E(bm, 2, (0, 1.0 * k, bz - 0.68), 0.06, 0.06, 0.13)
    else:
        add(bm, tube(bez((0, 0.92, bz + 0.15), (0, 1.25, bz - 0.1), (0, 1.15, bz - 0.85)),
                     lambda t, a: 0.07 + 0.06 * math.sin(math.pi * t), 12, 8), 2)
    if donkey:
        coat, mane = fur('M_DonkeyGray', (0.45, 0.44, 0.43), (0.55, 0.54, 0.52)), fur('M_DonkeyMane', (0.1, 0.09, 0.09))
        muzzle = fur('M_DonkeyMuzzle', (0.85, 0.83, 0.8))
    else:
        coat = fur('M_HorseBrown', (0.2, 0.08, 0.03), (0.28, 0.12, 0.04), coat=0.15)
        mane, muzzle = fur('M_HorseMane', (0.03, 0.02, 0.015), (0.07, 0.04, 0.03)), fur('M_HorseMuzzle', (0.1, 0.05, 0.03))
    return bm, [EYE, coat, mane, HOOF, muzzle]


def rabbit():
    bm = bmesh.new()  # 1 fur, 2 pink
    E(bm, 1, (0, 0.1, 0.36), 0.3, 0.35, 0.33, cuts=5)
    group('head')
    E(bm, 1, (0, -0.2, 0.74), 0.22, 0.2, 0.2, cuts=4)
    E(bm, 2, (0, -0.4, 0.74), 0.035, 0.02, 0.025, cuts=1)
    eyes(bm, 0.13, -0.33, 0.8, 0.035)
    for s in S:
        E(bm, 1, (s * 0.08, -0.15, 1.13), 0.08, 0.035, 0.27)
        E(bm, 2, (s * 0.08, -0.18, 1.13), 0.05, 0.015, 0.2, cuts=2)
        group(legname(s, -1)); E(bm, 1, (s * 0.1, -0.26, 0.06), 0.06, 0.09, 0.06, cuts=2)
        group(legname(s, 1)); E(bm, 1, (s * 0.2, 0.0, 0.05), 0.08, 0.18, 0.05, cuts=2)
        group('head')
        E(bm, 1, (s * 0.07, -0.37, 0.68), 0.06, 0.04, 0.045, cuts=2)  # cheeks
    group('tail')
    E(bm, 1, (0, 0.46, 0.26), 0.1, 0.1, 0.1)
    return bm, [EYE, fur('M_RabbitWhite', (0.97, 0.96, 0.95), (0.9, 0.89, 0.88), scale=70, bump=0.2), PINK]


def dog():
    bm = bmesh.new()  # 1 brown, 2 white, 3 nose, 4 dark ears
    E(bm, 1, (0, 0, 0.75), 0.3, 0.55, 0.3, cuts=5)
    E(bm, 2, (0, -0.4, 0.72), 0.25, 0.2, 0.27)
    for s in S:
        for y in (-0.35, 0.35):
            leg(bm, 1, s * 0.18, y, 0.62, 0.06, 0.075, 0.065)
            p = group(legname(s, y)); E(bm, 2, (s * 0.18, y - 0.03, 0.05), 0.08, 0.1, 0.05, cuts=2); group(p)
        group('head'); E(bm, 4, (s * 0.24, -0.66, 1.09), 0.05, 0.1, 0.17, cuts=2); group('body')
    group('head')
    add(bm, cone(bez((0, -0.42, 0.88), (0, -0.55, 0.98), (0, -0.63, 1.08)), 0.17, 0.15), 1)
    E(bm, 1, (0, -0.68, 1.15), 0.24, 0.24, 0.22)
    E(bm, 2, (0, -0.9, 1.07), 0.13, 0.15, 0.11)
    E(bm, 3, (0, -1.04, 1.12), 0.045, 0.03, 0.035, cuts=2)
    eyes(bm, 0.11, -0.88, 1.22, 0.04)
    group('tail')
    add(bm, cone(bez((0, 0.52, 0.85), (0, 0.78, 1.0), (0, 0.72, 1.22)), 0.06, 0.035), 1)
    return bm, [EYE, fur('M_DogBrown', (0.55, 0.3, 0.12), (0.65, 0.38, 0.16)), fur('M_DogWhite', (0.96, 0.94, 0.9)), BLACK,
                fur('M_DogEar', (0.3, 0.15, 0.06))]


def cat():
    bm = bmesh.new()  # 1 tabby, 2 white, 3 pink, 4 whisker
    E(bm, 1, (0, 0, 0.43), 0.2, 0.38, 0.2, cuts=5)
    for s in S:
        for y in (-0.24, 0.24):
            leg(bm, 1, s * 0.11, y, 0.36, 0.04, 0.05, 0.045)
            p = group(legname(s, y)); E(bm, 2, (s * 0.11, y - 0.02, 0.035), 0.055, 0.07, 0.035, cuts=2); group(p)
        group('head')
        add(bm, cone(lambda t, s=s: Vector((s * (0.11 + 0.04 * t), -0.44 - 0.02 * t, 0.8 + 0.18 * t)), 0.075, 0.012, 4), 1)
        add(bm, cone(lambda t, s=s: Vector((s * (0.11 + 0.035 * t), -0.47 - 0.02 * t, 0.81 + 0.13 * t)), 0.04, 0.008, 3), 3)
        for dz in (-0.03, 0.0, 0.03):
            add(bm, cone(lambda t, s=s, dz=dz: Vector((s * (0.06 + 0.24 * t), -0.64 - 0.02 * t, 0.62 + dz * (1 + 2 * t))), 0.005, 0.003, 3, 4), 4)
    E(bm, 1, (0, -0.44, 0.68), 0.2, 0.18, 0.17)
    E(bm, 2, (0, -0.59, 0.62), 0.09, 0.06, 0.06)
    E(bm, 3, (0, -0.65, 0.66), 0.022, 0.012, 0.015, cuts=1)
    eyes(bm, 0.08, -0.58, 0.72, 0.045)
    group('tail')
    add(bm, cone(bez((0, 0.36, 0.48), (0, 0.72, 0.5), (0, 0.66, 1.0), (0, 0.48, 1.05)), 0.045, 0.03, 14), 1)
    return bm, [EYE, fur('M_CatTabby', (0.85, 0.5, 0.2), (0.45, 0.22, 0.07), tex='wave', wave_dir='Y', scale=4, ramp=(0.45, 0.6)),
                fur('M_CatWhite', (0.97, 0.95, 0.9)), PINK, material('M_Whisker', (0.95, 0.95, 0.95), rough=0.3, bump=0.0)]


ANIMALS = [('Cow', cow), ('Sheep', sheep), ('Goat', goat), ('Hen', chicken), ('Rooster', lambda: chicken(True)),
           ('Chick', chick), ('Duck', duck), ('Horse', equine), ('Donkey', lambda: equine(True)),
           ('Rabbit', rabbit), ('Dog', dog), ('Cat', cat)]

objs = build_assets(ANIMALS, 'Animals', cols=4, sx=3.0, sy=3.4)
studio(cam_loc=(0, -15, 10.5), cam_target=(0, 0, 0.7), light_scale=0.55, light_target=(0, 0, 0.8))
check_and_save(objs, os.path.join(OUT, 'farm_animals_pack.blend'), os.path.join(OUT, 'preview_animals.png'))
