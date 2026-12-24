"""
Build the King Craft farm animals: dog, sheep, cow, chicken, rooster, hog.
Original box models with textures painted in code (no Minecraft models or textures).

Run:
    blender -b -P build_animals.py

Outputs (next to this script):
    animals.blend
    textures/<animal>.png     painted texture
    renders/animals.png       front 3/4 view, renders/animals_back.png from behind
    export/<animal>.glb       node <animal> with children body, head, tail, leg_* / wing_*;
                              each child pivots at its joint, so the game can swing it
"""
import os
import sys

DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(DIR, "..", "items"))
from itemsgen.creature import box, build, legs


# Each animal: part name -> (pivot, boxes)
def cow():
    hide, cream, pink, horn, dark = "A8623A", "F2E4CC", "E8A898", "EDE3C8", "3A241A"
    parts = legs((-4, 4), (-7, 7), 4, 8, hide, dark)
    parts["body"] = ((0, 0, 13), [box(-6, 6, -10, 10, 8, 19, hide, patches=[cream]),
                                  box(-3, 3, 4, 8, 6.5, 8, pink), box(-5, 5, -9, 6, 19, 20, hide, patches=[cream])])
    parts["head"] = ((0, -10, 18), [
        box(-4.5, 4.5, -17, -9, 14, 23, hide,
            front=[(3, 0, 3, 5, cream), (1, 3, 2, 2, "FFFFFF"), (6, 3, 2, 2, "FFFFFF"), (2, 3, 1, 2, dark), (6, 3, 1, 2, dark)]),
        box(-3.5, 3.5, -19, -16.5, 13.5, 17.5, pink, front=[(1, 1, 1, 1, "8A4A40"), (5, 1, 1, 1, "8A4A40")]),
        box(-8, -4, -12.5, -10.5, 19, 21, hide), box(4, 8, -12.5, -10.5, 19, 21, hide),
        box(-6, -4, -13, -11, 22, 24, horn), box(4, 6, -13, -11, 22, 24, horn),
        box(-7, -5.5, -13, -11, 23, 26, horn), box(5.5, 7, -13, -11, 23, 26, horn),
        box(-5, 5, -11, -9.5, 13, 14.2, "B02E26"), box(-1.2, 1.2, -12, -10, 11, 13.2, "F0C040")])
    parts["tail"] = ((0, 10, 18), [box(-.75, .75, 10, 11.5, 9, 18.5, hide), box(-1.25, 1.25, 9.8, 12, 6.5, 9.5, dark)])
    return parts


def sheep():
    wool, face, dark = "F0EBDD", "4A4048", "2C262C"
    parts = legs((-3, 3), (-5, 5), 3, 7, face, dark)
    parts["body"] = ((0, 0, 12), [box(-6, 6, -8, 8, 6.5, 17, wool, patches=["DDD5C2"]),
                                  box(-7, 7, -6, 6.5, 8, 15.5, wool, patches=["DDD5C2"]),
                                  box(-5, 5, -7, 7, 16, 18.5, wool, patches=["DDD5C2"]),
                                  box(-4.5, 4.5, 7, 9.5, 8, 15.5, wool, patches=["DDD5C2"])])
    parts["head"] = ((0, -8, 15), [
        box(-3, 3, -14, -7, 11.5, 18, face,
            front=[(0, 2, 2, 2, "FFFFFF"), (4, 2, 2, 2, "FFFFFF"), (1, 2, 1, 2, "1A1418"), (4, 2, 1, 2, "1A1418"), (2, 5, 2, 1, "C08890")]),
        box(-3.8, 3.8, -12.5, -6.5, 17, 20.5, wool, patches=["DDD5C2"]),
        box(-6.5, -3, -10.5, -8.5, 15, 16.7, face), box(3, 6.5, -10.5, -8.5, 15, 16.7, face)])
    parts["tail"] = ((0, 9.5, 14), [box(-1.5, 1.5, 9, 12, 11, 14.5, wool)])
    return parts


def hog():
    hide, dark, snout, thorn, tusk = "8E5442", "4A2A22", "C07A66", "5E7A34", "F0E8D0"
    parts = legs((-3.2, 3.2), (-5, 5), 3, 5, hide, dark)
    parts["body"] = ((0, 0, 9), [box(-5, 5, -7.5, 7.5, 4.5, 13, hide, patches=["7A4436"])] + [
        box(x - 1, x + 1, y - 1, y + 1, 12.5, h, thorn, patches=["7E9A48"])
        for x, y, h in ((0, -5, 16), (-2.5, -2.5, 15), (2.5, -1.5, 15.5), (0, 1, 16), (-2.5, 4, 14.5), (2.5, 4.5, 15))])
    parts["head"] = ((0, -7, 10), [
        box(-4, 4, -13, -6.5, 5.5, 13, hide,
            front=[(0, 2, 2, 2, "FFFFFF"), (6, 2, 2, 2, "FFFFFF"), (1, 2, 1, 2, "1A100C"), (6, 2, 1, 2, "1A100C")]),
        box(-2, 2, -15, -12.5, 6, 9.2, snout, front=[(0, 1, 1, 1, dark), (3, 1, 1, 1, dark)]),
        box(-3.2, -2, -14.5, -13, 6, 8.8, tusk), box(2, 3.2, -14.5, -13, 6, 8.8, tusk),
        box(-5, -2.5, -9.5, -8.5, 11.5, 14.5, dark), box(2.5, 5, -9.5, -8.5, 11.5, 14.5, dark)])
    parts["tail"] = ((0, 7.5, 11), [box(-.5, .5, 7.2, 9.5, 9.5, 11, dark)])
    return parts


def dog():
    fur, cream, dark, red = "D08A42", "F6E6C8", "2A1C16", "C83030"
    parts = legs((-2.2, 2.2), (-4.5, 5), 2.5, 6, fur, cream)
    parts["body"] = ((0, 0, 9), [box(-3.5, 3.5, -6.5, 7, 5.5, 12, fur), box(-2.5, 2.5, -7.3, -6, 5.8, 10.5, cream),
                                 box(-2.5, 2.5, -5, 6, 5, 6, cream)])
    parts["head"] = ((0, -6, 12), [
        box(-4, 4, -11.5, -5, 10.5, 17, fur,
            front=[(1, 2, 2, 2, dark), (5, 2, 2, 2, dark), (1, 2, 1, 1, "FFFFFF"), (5, 2, 1, 1, "FFFFFF"),
                   (1, 0, 2, 1, cream), (5, 0, 2, 1, cream), (0, 5, 8, 1, cream)]),
        box(-2, 2, -14.5, -11, 10.7, 13.5, cream, front=[(1, 0, 2, 1, dark), (1, 2, 2, 1, "D06A70")],
            top=[(1, 0, 2, 1, dark)]),
        box(-4, -1.5, -8.5, -7, 16.5, 19.5, fur, front=[(1, 1, 1, 2, "F0B8A8")]),
        box(1.5, 4, -8.5, -7, 16.5, 19.5, fur, front=[(0, 1, 1, 2, "F0B8A8")]),
        box(-3.8, 3.8, -7.5, -5.2, 9.6, 11, red), box(-1, 1, -8.2, -7.3, 8.4, 10.2, "F0C040")])
    parts["tail"] = ((0, 7, 11), [box(-1.25, 1.25, 6.5, 8.7, 10.5, 15, fur), box(-1.25, 1.25, 4.5, 8.7, 14.5, 17, fur),
                                  box(-1, 1, 3.8, 5.2, 13, 16, cream)])
    return parts


def fowl(body, wing, neck, tail_boxes, comb, tall):
    beak, leg, red, dark = "F0A830", "E09A30", "D42A2A", "1C1410"
    t = tall
    parts = {}
    for x, lr in ((-1.7, "right"), (1.7, "left")):
        parts["leg_" + lr] = ((x, 0.5, 4 + t), [box(x - .5, x + .5, 0, 1, 0.8, 5 + t, leg),
                                                box(x - 1.3, x + 1.3, -1.8, 1.4, 0, .9, leg)])
    parts["body"] = ((0, 0, 7 + t), [box(-3.5, 3.5, -4, 4.5, 4 + t, 10 + t, body), box(-2.7, 2.7, -4.8, -3.5, 4.6 + t, 9 + t, body),
                                     box(-2.5, 2.5, 4, 5.8, 6 + t, 10.6 + t, body)])
    z = 9 + t
    head = [box(-2, 2, -5.6, -2, z - .8, z + 4, neck), box(-2.4, 2.4, -6.2, -1.8, z + 2.5, z + 7, neck, side=[(1, 1, 1, 2, dark)]),
            box(-1, 1, -8.2, -6, z + 3.8, z + 5.3, beak), box(-.8, .8, -7.2, -6, z + 1.4, z + 3.8, red)]
    head += [box(-.6, .6, -6.4 + i * 1.6, -5 + i * 1.6, z + 6.8, z + 6.8 + c, red) for i, c in enumerate(comb)]
    parts["head"] = ((0, -3.5, z), head)
    for sx, lr in ((-1, "right"), (1, "left")):
        xs = sorted((sx * 3.4, sx * 4.6))
        parts["wing_" + lr] = ((sx * 3.5, -1, 9.5 + t), [box(xs[0], xs[1], -3, 4, 5.5 + t, 9.6 + t, wing[0]),
                                                       box(xs[0], xs[1], 3.5, 5.6, 6.4 + t, 8.8 + t, wing[1])])
    parts["tail"] = ((0, 5, 9 + t), tail_boxes(t))
    return parts


def chicken():
    return fowl("F6EEDC", ("E2CDA4", "C8A878"), "F6EEDC",
                lambda t: [box(-2, 2, 5, 7.5, 8.5, 12.5, "F6EEDC"), box(-1.4, 1.4, 6.5, 8.5, 10.5, 14, "E2CDA4")],
                (1, 1.7, 1), 0)


def rooster():
    green, teal, blue = "1E5A48", "2E8A6A", "24406E"
    return fowl("A8441E", ("7A3014", green), "E8A030", lambda t: [
        box(-1.8, 1.8, 5, 8, 9 + t, 14 + t, green), box(-1.4, 1.4, 7, 10, 12 + t, 18 + t, teal),
        box(-1, 1, 9.5, 12, 14 + t, 19 + t, green), box(-.7, .7, 11.5, 13.5, 11 + t, 17 + t, blue)], (2, 3, 2.2), 1.5)


ANIMALS = {"dog": dog, "sheep": sheep, "cow": cow, "chicken": chicken, "rooster": rooster, "hog": hog}

build(DIR, "animals", ANIMALS, (-2.9, -1.6, 0, 1.3, 2.2, 3.3), ((0.2, -11, 3.4), (0.2, 0, .72), None, 48))
