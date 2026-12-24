"""
Build the King Craft night monsters: zombie, skeleton, creeper.
Original designs with textures painted in code (no Minecraft models or textures).

Run:
    blender -b -P build_monsters.py

Outputs (next to this script): monsters.blend, textures/, renders/monsters.png and _back.png, and
export/<monster>.glb with parts <monster>_body, _head, _leg_*, _arm_* that pivot at their joints.
"""
import os
import sys

DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(DIR, "..", "items"))
from itemsgen.creature import box, build, legs


# Each monster: part name -> (pivot, boxes)
def zombie():
    """Drowsy villager who slept too long in the forest: ashen skin, moss, a mushroom on the head."""
    skin, dark, coat, lining, cloth, moss = "A39BAF", "2A2430", "7A3E34", "D8B070", "4C4034", "6E8A3C"
    parts = {}
    for x, lr, torn in ((-2.3, "right", 5), (2.3, "left", 2)):
        parts["leg_" + lr] = ((x, 0, 11), [
            box(x - 1.7, x + 1.7, -1.7, 1.7, 0, torn + 1, skin), box(x - 1.8, x + 1.8, -2.8, 1.8, 0, 1.6, skin if torn > 3 else dark),
            box(x - 2.1, x + 2.1, -2.1, 2.1, torn, 12, cloth, patches=["3C3228"])])
    parts["body"] = ((0, 0, 16), [
        box(-4.5, 4.5, -2.5, 2.5, 11, 22, coat, patches=["683228"],
            front=[(4, 0, 1, 11, lining), (0, 8, 9, 1, dark), (4, 8, 1, 1, "F0C040"),
                   (6, 3, 2, 3, skin), (6, 4, 2, 1, "EFE6D0")]),
        box(-5, -1, -3, 3, 20.5, 22.6, moss, patches=["8AA650"]), box(-4.8, 4.8, -2.8, 2.8, 9.5, 11.2, coat)])
    parts["head"] = ((0, 0, 22), [
        box(-4, 4, -4.2, 3.8, 23.5, 30, skin, patches=["8F879C"],
            front=[(0, 2, 3, 3, dark), (1, 3, 1, 1, "FFD850"), (5, 3, 2, 2, dark), (5, 3, 1, 1, "FFD850"), (3, 5, 2, 1, "7E768C")]),
        box(-3.3, 3.3, -4.6, 1, 21.8, 23.6, "8F879C", front=[(1, 0, 1, 1, "EFE6D0"), (4, 0, 1, 1, "EFE6D0"), (2, 0, 2, 1, dark)]),
        box(-4.4, 4.4, -3, 4.3, 28.5, 30.8, moss, patches=["8AA650", "566E2E"]), box(-4.4, 4.4, 2, 4.4, 24.5, 29, moss, patches=["8AA650"]),
        box(1.2, 2.4, -.6, .6, 30.5, 32.5, "F0E6D2"), box(0, 3.6, -1.8, 1.8, 32.2, 34, "D05A3A", patches=["F6E8D0"])])
    for sx, lr, z in ((-1, "right", 20), (1, "left", 18.6)):
        a, b = sorted((sx * 4.6, sx * 7.6))
        parts["arm_" + lr] = ((sx * 6, 0, z), [
            box(a, b, -6, 1.8, z - 1.7, z + 1.7, coat, patches=["683228"]), box(a + .3, b - .3, -11, -5.5, z - 1.3, z + 1.3, skin),
            box(a + .3, a + 1.2, -12.6, -11, z - .5, z + .6, skin), box(b - 1.2, b - .3, -12.6, -11, z - .5, z + .6, skin)])
    return parts


def skeleton():
    """Fallen royal archer: dented crown, torn red cape, cold blue light in the eye sockets."""
    bone, shade, dark, gold, cape = "E6DEC8", "C4B99C", "2C2A30", "DDAE3C", "9E2F36"
    parts = {}
    for x, lr in ((-1.9, "right"), (1.9, "left")):
        parts["leg_" + lr] = ((x, 0, 11), [
            box(x - .8, x + .8, -.8, .8, .8, 11, bone), box(x - 1.3, x + 1.3, -1.4, 1.1, 5, 7, shade),
            box(x - 1.3, x + 1.3, -2.8, 1.2, 0, 1.2, shade)])
    parts["body"] = ((0, 0, 16), [
        box(-3, 3, -1.4, 1.4, 10.4, 12.4, shade), box(-.8, .8, -.2, 1.4, 12, 22, shade),
        box(-4.6, 4.6, -1.2, 1.2, 20.6, 22, bone), box(-.8, .8, -2.4, -1.6, 14.8, 20.6, shade)] + [
        box(-w, w, -2.2, 2, z, z + 1.2, bone) for w, z in ((3.6, 18.6), (3.4, 16.6), (2.8, 14.6))] + [
        box(-4.4, 4.4, 2.1, 2.9, 11, 22.3, cape, patches=["82242C"]), box(-4.4, -1.6, 2.1, 2.9, 7.5, 11, cape), box(1, 3, 2.1, 2.9, 9, 11, cape),
        box(-5, -2, -1.8, 3, 21.6, 22.8, gold), box(2, 5, -1.8, 3, 21.6, 22.8, gold)])
    parts["head"] = ((0, 0, 22.3), [
        box(-3.5, 3.5, -3.7, 3.3, 24, 29.5, bone, patches=["D8CEB2"],
            front=[(0, 1, 3, 3, dark), (4, 1, 3, 3, dark), (1, 2, 1, 1, "7CE4F4"), (5, 2, 1, 1, "7CE4F4"), (3, 4, 1, 1, dark)]),
        box(-2.6, 2.6, -3.6, 1.6, 22.4, 24.2, shade, front=[(1, 0, 1, 1, dark), (3, 0, 1, 1, dark)]),
        box(-3.8, 3.8, -4, 3.6, 28.6, 30.4, gold, front=[(3, 0, 2, 1, "4AA8D8")])] + [
        box(x - .7, x + .7, y - .7, y + .7, 30, h, gold)
        for x, y, h in ((-3.1, -3.3, 32.2), (0, -3.3, 33), (3.1, -3.3, 31), (-3.1, 2.9, 32.2), (3.1, 2.9, 32.2), (0, 2.9, 31.4))])
    parts["arm_right"] = ((-5.4, 0, 21), [
        box(-6.1, -4.7, -.7, .7, 14.5, 21.8, bone), box(-6.1, -4.7, -5.6, .7, 14, 15.4, bone), box(-6.3, -4.5, -6.8, -5.2, 13.6, 15.8, shade)])
    wood = "8A5A30"
    parts["arm_left"] = ((5.4, 0, 21), [
        box(4.7, 6.1, -.7, .7, 16.5, 21.8, bone), box(4.7, 6.1, -7, .7, 16, 17.4, bone), box(4.5, 6.3, -8.4, -6.6, 15.6, 17.8, shade),
        box(4.9, 5.9, -9.4, -8.2, 13.2, 20.2, wood), box(4.9, 5.9, -8.4, -7, 19.8, 23, wood), box(4.9, 5.9, -8.4, -7, 10.4, 13.6, wood),
        box(4.9, 5.9, -7.2, -5.8, 22.6, 24.4, wood), box(4.9, 5.9, -7.2, -5.8, 9, 10.8, wood), box(5.25, 5.55, -6.3, -6, 10, 23.4, "F4F0E4")])
    return parts


def creeper():
    """Walking seed bomb: a plum-coloured bud on four roots, ember light in its cracks, a burning fuse on top."""
    husk, deep, leaf, glow, hot = "6A4470", "3A2440", "3E8A78", "FF9A30", "FFE070"
    parts = legs((-3.4, 3.4), (-3.4, 3.4), 3.6, 5, husk, deep)
    parts["body"] = ((0, 0, 9), [
        box(-4, 4, -4, 4, 4.4, 10, husk, patches=["553460"],
            front=[(3, 1, 1, 3, glow), (4, 3, 2, 1, glow), (2, 0, 1, 2, glow)], side=[(2, 1, 1, 3, glow), (3, 3, 2, 1, glow)]),
        box(-2.8, 2.8, -2.8, 2.8, 9.6, 14, husk, patches=["553460"], front=[(2, 1, 1, 2, glow), (3, 2, 1, 2, glow)]),
        box(-6.4, -2, -1.4, 1.4, 11.2, 12.2, leaf, patches=["5CAE94"]), box(2, 6.4, -1.4, 1.4, 11.2, 12.2, leaf, patches=["5CAE94"]),
        box(-7.4, -5.8, -1, 1, 12, 13.6, leaf), box(5.8, 7.4, -1, 1, 12, 13.6, leaf)])
    petals = [box(*b, leaf, patches=["5CAE94"]) for b in (
        (-5.6, -4.8, -3, 3, 13.4, 18), (4.8, 5.6, -3, 3, 13.4, 18), (-3, 3, 4.8, 5.6, 13.4, 18), (-3.4, 3.4, -5.7, -4.9, 13.2, 14.6))]
    parts["head"] = ((0, 0, 13.8), [
        box(-5, 5, -5, 5, 13.6, 22.4, husk, patches=["7C5484"],
            front=[(1, 2, 3, 3, deep), (6, 2, 3, 3, deep), (2, 3, 2, 2, glow), (6, 3, 2, 2, glow), (2, 3, 1, 1, hot), (7, 3, 1, 1, hot),
                   (2, 6, 6, 1, deep), (3, 6, 1, 1, glow), (5, 6, 1, 1, glow), (2, 7, 1, 1, deep), (4, 7, 1, 1, deep), (6, 7, 1, 1, deep)],
            side=[(6, 1, 1, 3, glow), (7, 3, 1, 3, glow)]),
        box(-3.8, 3.8, -3.8, 3.8, 22, 24, husk, patches=["7C5484"]), box(-1.8, 1.8, -1.8, 1.8, 23.8, 25, deep),
        box(-.6, .6, -.6, .6, 24.8, 27.4, "C8B48A"), box(-.6, 2.4, -.6, .6, 26.6, 27.8, "C8B48A"),
        box(1.8, 3.6, -.9, .9, 26.8, 28.8, glow, front=[(0, 0, 1, 1, hot)])] + petals)
    return parts


build(DIR, "monsters", {"zombie": zombie, "skeleton": skeleton, "creeper": creeper}, (-1.9, 0, 1.9),
      ((0, -8.5, 2.6), (0, 0, 1.0), None, 50))
