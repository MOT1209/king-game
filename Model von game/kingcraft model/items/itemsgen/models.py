"""Real 3D shapes for items that used to be flat icons, plus a few redrawn sprites.

``MODELS`` holds the box models used for the Blender meshes.  ``ITEMS`` holds 16x16 icon
overrides: redrawn sprites, and block-like models whose isometric render reads better
than the old flat square.  Thin models (torches, fences, ...) keep their drawn icon.
Boxes are in pixels: ``(x0, x1, y0, y1, z0, z1, tiles)``; the front faces +Y.
"""
import numpy as np

from . import blockdefs as BD
from . import families as FM
from . import iso
from . import tiles as TL
from .core import (DYE_COLORS, METALS, PRETTY_TO_DYE, WOOD_PRETTY, WOODS, art, darken, hexc,
                   lighten, two)

D, T = BD.D, iso.T
ITEMS = {}
MODELS = {}

# Extrusion depth in pixels for flat items (default 1).
THICKNESS = [(" Door", 3), (" Trapdoor", 3), (" Sign", 2), ("Shield", 2), (" Glass Pane", 2),
             ("Glass Pane", 2), (" Boots", 3), (" Helmet", 3), (" Chestplate", 3)]


def thickness(name):
    return next((t for suffix, t in THICKNESS if name.endswith(suffix)), 1)


def boxes(name, fn, icon=False):
    """Register a box model; ``fn`` returns the pixel boxes, ``icon`` also redraws the sprite."""
    def model():
        return [tuple(v / 16.0 for v in b[:6]) + (b[6],) for b in fn()]
    MODELS[name] = model
    if icon:
        ITEMS[name] = lambda: iso.render_iso(model(), None)


def plain(color, seed=""):
    c = hexc(color) if isinstance(color, str) else color
    return TL.flat(c, seed or str(c))


def solid(color, seed=""):
    return D(plain(color, seed))


def framed(tile, color, x0=0, y0=0, x1=15, y1=15):
    """Copy of ``tile`` with a 1px border."""
    t = tile.copy()
    c = hexc(color) if isinstance(color, str) else color
    TL.trect(t, x0, y0, x1, y0, c)
    TL.trect(t, x0, y1, x1, y1, c)
    TL.trect(t, x0, y0, x0, y1, c)
    TL.trect(t, x1, y0, x1, y1, c)
    return t


def marked(tile, *rects):
    """Copy of ``tile`` with ``(x0, y0, x1, y1, color)`` rectangles painted on."""
    t = tile.copy()
    for x0, y0, x1, y1, c in rects:
        TL.trect(t, x0, y0, x1, y1, hexc(c))
    return t


IRON = D(TL.flat_smooth(METALS["iron"]["B"], "m_iron"))
DARK_IRON = solid("4A4C54")
STONE = D(TL.stone(hexc("8A8A8A"), "m_stone"))
OAK = D(FM._tiles_planks("oak"))
FLAME = solid("FFB030")
WHITE = solid("F0F0EA")


# ---------------------------------------------------------------------------
# Wood
# ---------------------------------------------------------------------------
def fence(t):
    return [(1, 5, 6, 10, 0, 16, t), (11, 15, 6, 10, 0, 16, t),
            (0, 16, 7, 9, 12, 15, t), (0, 16, 7, 9, 5, 8, t)]


def gate(t):
    return [(0, 2, 7, 9, 3, 16, t), (14, 16, 7, 9, 3, 16, t), (6, 10, 7, 9, 5, 15, t),
            (2, 14, 7, 9, 12, 15, t), (2, 14, 7, 9, 5, 8, t)]


def hanging_sign(t):
    chain = solid("4A4C54")
    return [(0, 16, 6, 10, 14, 16, t), (1, 15, 7, 9, 0, 10, t),
            (3, 4, 7.5, 8.5, 10, 14, chain), (12, 13, 7.5, 8.5, 10, 14, chain)]


def chest_boxes(side, top, latch, x0=1, x1=15, y0=1, y1=15, z0=0, h=14):
    body = T(side, top)
    lid = z0 + h - 5
    mx = (x0 + x1) / 2
    return [(x0, x1, y0, y1, z0, lid, body), (x0, x1, y0, y1, lid, z0 + h, body),
            (mx - 1, mx + 1, y1, y1 + 1, lid - 2, lid + 2, solid(latch))]


def wood_chest(latch="D8D8DC", **kw):
    p = TL.planks(hexc("9A6A32"), "chest")
    side = marked(framed(p, "4E3214", 1, 2, 14, 15), (1, 6, 14, 6, "4E3214"))
    return chest_boxes(side, framed(p, "4E3214", 1, 1, 14, 14), latch, **kw)


def boat(t, inner, chest=False):
    b = [(2, 14, 4, 12, 0, 2, t), (1, 15, 2, 4, 1, 6, t), (1, 15, 12, 14, 1, 6, t),
         (0, 2, 4, 12, 1, 7, t), (14, 16, 4, 12, 1, 7, t), (4, 6, 4, 12, 3, 4, inner)]
    if chest:
        return b + wood_chest(x0=8, x1=14, y0=4, y1=11, z0=2, h=8)
    return b + [(10, 12, 4, 12, 3, 4, inner)]


def raft(t, chest=False):
    b = [(0, 16, y, y + 3, 0, 3, t) for y in (2, 5.25, 8.5, 11.75)] + [(2, 4, 2, 14.75, 3, 4, t)]
    if chest:
        return b + wood_chest(x0=7, x1=14, y0=5, y1=12, z0=3, h=8)
    return b + [(11, 13, 2, 14.75, 3, 4, t)]


for _w, _pretty in WOOD_PRETTY.items():
    _pl = (lambda w=_w: D(FM._tiles_planks(w)))
    _bark = (lambda w=_w: solid(darken(hexc(WOODS[w][0]), 0.3), "inner_" + w))
    boxes(_pretty + " Fence", lambda t=_pl: fence(t()))
    boxes(_pretty + " Fence Gate", lambda t=_pl: gate(t()))
    boxes(_pretty + " Hanging Sign", lambda t=_pl: hanging_sign(t()))
    if _w in FM.OVERWORLD:
        boxes(_pretty + " Boat", lambda t=_pl, i=_bark: boat(t(), i()))
        boxes(_pretty + " Boat with Chest", lambda t=_pl, i=_bark: boat(t(), i(), True))
boxes("Bamboo Raft", lambda: raft(D(FM._tiles_planks("bamboo"))))
boxes("Bamboo Raft with Chest", lambda: raft(D(FM._tiles_planks("bamboo")), True))
boxes("Obsidian Boat", lambda: boat(BD.base_tiles("Obsidian"), solid("0C0814")))
boxes("Nether Brick Fence", lambda: fence(BD.base_tiles("Nether Bricks")))
boxes("Chest", wood_chest, icon=True)
boxes("Trapped Chest", lambda: wood_chest("C83020"), icon=True)
boxes("Ender Chest", lambda: chest_boxes(
    marked(framed(plain("16282C", "ender"), "070F12", 1, 2, 14, 15), (1, 6, 14, 6, "2E6A60")),
    framed(plain("16282C", "ender"), "2E6A60", 1, 1, 14, 14), "54E0B0"), icon=True)
for _st in BD.COPPER_STATES:
    for _wax in ("", "Waxed "):
        if _wax + _st + "Copper Chest" in BD.CUBES:
            boxes(_wax + _st + "Copper Chest", lambda s=_st: chest_boxes(
                BD.CUBES[s + "Copper Chest"]()[0], BD.CUBES[s + "Copper Chest"]()[2],
                BD.COPPER_PAL[s]["W"]), icon=True)


# ---------------------------------------------------------------------------
# Dyed furniture
# ---------------------------------------------------------------------------
def bed(cloth, wood=OAK):
    legs = [(x, x + 2, y, y + 2, 0, 3, wood) for x in (0, 14) for y in (2, 12)]
    return legs + [(0, 16, 2, 14, 3, 5, wood), (0, 10, 2, 14, 5, 9, cloth),
                   (10, 16, 2, 14, 5, 8.5, WHITE), (11, 15, 3, 13, 8.5, 10, WHITE)]


def banner(cloth):
    return [(7, 9, 6, 8, 0, 16, OAK), (2, 14, 6, 8, 14, 16, OAK), (3, 13, 8, 9, 2, 15, cloth)]


def candle(wax):
    return [(5.5, 10.5, 5.5, 10.5, 0, 10, wax), (7.5, 8.5, 7.5, 8.5, 10, 11, solid("2A2420")),
            (7, 9, 7, 9, 11, 14, FLAME)]


def cushion(cloth, trim):
    return [(1, 15, 1, 15, 1, 5, cloth), (0.5, 15.5, 0.5, 15.5, 2.5, 3.5, trim),
            (7, 9, 7, 9, 5, 5.5, trim)]


for _pretty, _key in PRETTY_TO_DYE.items():
    _wool = (lambda k=_key: D(TL.wool(hexc(DYE_COLORS[k]), "wool_" + k)))
    boxes(_pretty + " Bed", lambda c=_wool: bed(c()))
    boxes(_pretty + " Banner", lambda c=_wool: banner(c()))
    boxes(_pretty + " Candle", lambda k=_key: candle(solid(DYE_COLORS[k], "wax_" + k)))
    boxes(_pretty + " Cushion", lambda c=_wool, k=_key: cushion(
        c(), solid(darken(hexc(DYE_COLORS[k]), 0.35), "trim_" + k)))
boxes("Candle", lambda: candle(solid("F0E6C8", "wax")))
boxes("Straw Bed", lambda: bed(D(TL.hay_top(seed="straw"))))


# ---------------------------------------------------------------------------
# Lights and metalwork
# ---------------------------------------------------------------------------
def lantern(metal, glow):
    glass = D(framed(plain(glow, "glow" + str(glow)), metal, 4, 6, 11, 14))
    m = solid(metal)
    return [(4, 12, 4, 12, 2, 9, glass), (3.5, 12.5, 3.5, 12.5, 1, 2, m), (3.5, 12.5, 3.5, 12.5, 9, 10, m),
            (5.5, 10.5, 5.5, 10.5, 10, 12, m), (7, 9, 7.5, 8.5, 12, 15, m)]


def torch(stick, glow):
    return [(7, 9, 7, 9, 0, 11, solid(stick)), (6.5, 9.5, 6.5, 9.5, 10, 14, solid(glow))]


boxes("Lantern", lambda: lantern("4A4C54", "FFC850"))
boxes("Soul Lantern", lambda: lantern("4A4C54", "60E0F0"))
for _st in BD.COPPER_STATES:
    boxes(_st + "Copper Lantern", lambda s=_st: lantern(BD.COPPER_PAL[s]["B"], "FFC850"))
    boxes(_st + "Lightning Rod", lambda s=_st: [
        (5, 11, 5, 11, 0, 3, solid(BD.COPPER_PAL[s]["B"])), (7, 9, 7, 9, 3, 12, solid(BD.COPPER_PAL[s]["D"])),
        (6, 10, 6, 10, 12, 16, solid(BD.COPPER_PAL[s]["L"]))])
boxes("Torch", lambda: torch("7A5A34", "FFC040"))
boxes("Soul Torch", lambda: torch("7A5A34", "50D8F0"))
boxes("Redstone Torch", lambda: torch("7A5A34", "F03020"))
boxes("Copper Torch", lambda: torch("7A5A34", "48E8A0"))
boxes("End Rod", lambda: [(6, 10, 6, 10, 0, 1, solid("8A6A8A")), (7, 9, 7, 9, 1, 16, WHITE)])


def campfire(glow, core):
    logs = FM._tiles_log("oak")
    return [(1, 5, 0, 16, 0, 4, logs), (11, 15, 0, 16, 0, 4, logs), (5, 11, 1, 15, 0, 1, solid("2A2624")),
            (0, 16, 2, 6, 4, 7, logs), (0, 16, 10, 14, 4, 7, logs),
            (5, 11, 6, 10, 4, 12, solid(glow)), (6.5, 9.5, 5.5, 10.5, 4, 15, solid(core))]


boxes("Campfire", lambda: campfire("F08020", "FFD850"))
boxes("Soul Campfire", lambda: campfire("28A8D0", "90F0F8"))


def hollow(t, x0, x1, y0, y1, z0, z1, wall, floor):
    """Open-topped container."""
    return [(x0, x1, y0, y1, z0, z0 + floor, t), (x0, x0 + wall, y0, y1, z0 + floor, z1, t),
            (x1 - wall, x1, y0, y1, z0 + floor, z1, t),
            (x0 + wall, x1 - wall, y0, y0 + wall, z0 + floor, z1, t),
            (x0 + wall, x1 - wall, y1 - wall, y1, z0 + floor, z1, t)]


boxes("Cauldron", lambda: hollow(DARK_IRON, 0, 16, 0, 16, 3, 16, 2, 2)
      + [(x, x + 4, y, y + 4, 0, 3, DARK_IRON) for x in (0, 12) for y in (0, 12)])
boxes("Hopper", lambda: hollow(DARK_IRON, 0, 16, 0, 16, 9, 16, 2, 2)
      + [(4, 12, 4, 12, 4, 9, DARK_IRON), (6, 10, 6, 10, 0, 4, DARK_IRON)])


def anvil(shape):
    t = solid("50525A", "anvil")
    return [tuple(v * 16 for v in b) + (t,) for b in shape]


boxes("Anvil", lambda: anvil(iso.ANVIL), icon=True)
boxes("Chipped Anvil", lambda: anvil(iso.ANVIL_CHIPPED), icon=True)
boxes("Damaged Anvil", lambda: anvil(iso.ANVIL_DAMAGED), icon=True)


def minecart(cargo=None):
    b = hollow(IRON, 1, 15, 2, 14, 1, 9, 1, 2)
    b += [(x, x + 3, y, y + 1, 0, 3, DARK_IRON) for x in (2, 11) for y in (1, 14)]
    return b + ([(3, 13, 4, 12, 3, 13, BD.base_tiles(cargo) if isinstance(cargo, str) else cargo())]
                if cargo else [])


boxes("Minecart", minecart)
boxes("Minecart with Chest", lambda: minecart(lambda: wood_chest()[0][6]))
boxes("Minecart with Command Block", lambda: minecart("Command Block"))
boxes("Minecart with Furnace", lambda: minecart("Furnace"))
boxes("Minecart with TNT", lambda: minecart("TNT"))
boxes("Minecart with Hopper", lambda: minecart() + hollow(DARK_IRON, 3, 13, 4, 12, 3, 13, 1.5, 6))


# ---------------------------------------------------------------------------
# Cube blocks that were drawn as flat squares
# ---------------------------------------------------------------------------
def cube(name, fn, h=16):
    boxes(name, lambda: [(0, 16, 0, 16, 0, h, fn())], icon=True)


def dirt():
    return TL.dirt(seed="m_dirt")


cube("Grass Block", lambda: T(TL.dirt_topped(dirt(), (94, 157, 52), "m_grass"), TL.grass_top()))
cube("Podzol", lambda: T(TL.dirt_topped(dirt(), hexc("7A5220"), "m_podzol"), TL.grass_top(hexc("7A5220"), "podzol")))
cube("Mycelium", lambda: T(TL.dirt_topped(dirt(), hexc("8A7484"), "m_myc"), TL.grass_top(hexc("8A7484"), "myc")))
cube("Dirt Path", lambda: T(TL.dirt_topped(dirt(), hexc("A88A4A"), "m_path"), TL.grass_top(hexc("A88A4A"), "path")), 15)
cube("Farmland", lambda: T(dirt(), marked(TL.dirt(hexc("5E3E22"), "farm"),
                                         *[(0, y, 15, y, "3E2814") for y in range(1, 16, 4)])), 15)
cube("Honeycomb Block", lambda: D(TL.bricks(hexc("E8A830"), "comb", mortar=(176, 110, 20), bw=4, bh=4)))
cube("Crafter", lambda: T(framed(TL.stone(hexc("7A7A82"), "crafter"), "4A4A50"),
                          marked(framed(plain("8A8A92", "crafter_t"), "4A4A50"),
                                 *[(x, y, x + 2, y + 2, "3A3A40") for x in (3, 7, 11) for y in (3, 7, 11)]),
                          marked(framed(plain("7A7A82", "crafter_f"), "4A4A50"), (4, 4, 11, 11, "9A6A32"),
                                 (6, 6, 9, 9, "2A2420"))))
_JELLY = {"Honey Block": "F0A828", "Slime Block": "7ACB5E"}
for _n, _c in _JELLY.items():
    boxes(_n, lambda c=_c: [(0, 16, 0, 16, 0, 16, D(framed(plain(c, "jelly" + c), lighten(hexc(c), 0.3)))),
                            (4, 12, 4, 12, 4, 12, solid(darken(hexc(c), 0.2)))], icon=True)
for _n, _c in (("Brain", "D870A8"), ("Bubble", "A030A8"), ("Fire", "D83830"), ("Horn", "D8C840"), ("Tube", "3058D8")):
    cube(_n + " Coral Block", lambda n=_n, c=_c: D(TL.coral_block(hexc(c), "coral_" + n)))
    cube("Dead " + _n + " Coral Block", lambda n=_n: D(TL.coral_block(hexc("847C78"), "coral_" + n)))
cube("Snow", lambda: D(TL.snow()), 2)
cube("Moss Carpet", lambda: D(TL.grass_top(hexc("5E7A2E"), "moss")), 1)
cube("Pale Moss Carpet", lambda: D(TL.grass_top(hexc("A8ACA0"), "palemoss")), 1)


def slab_button(t):
    return [(4, 12, 5.5, 10.5, 0, 3, t)]


def plate(t):
    return [(1, 15, 1, 15, 0, 1.5, t)]


for _n, _t in (("Stone", STONE), ("Polished Blackstone", solid("34303A", "pbs"))):
    boxes(_n + " Button", lambda t=_t: slab_button(t), icon=True)
    boxes(_n + " Pressure Plate", lambda t=_t: plate(t), icon=True)
boxes("Heavy Weighted Pressure Plate", lambda: plate(IRON), icon=True)
boxes("Light Weighted Pressure Plate", lambda: plate(D(TL.flat_smooth(METALS["gold"]["B"], "m_gold"))), icon=True)
boxes("Daylight Detector", lambda: [(0, 16, 0, 16, 0, 6, T(
    FM._tiles_planks("oak"), marked(framed(plain("D8C8A0", "dayl"), "8A6A3A"),
                                   *[(x, y, x + 2, y + 2, "6A90B8") for x in (2, 6, 11) for y in (2, 6, 11)])))], icon=True)
boxes("Stonecutter", lambda: [(0, 16, 0, 16, 0, 9, STONE), (2, 14, 7.5, 8.5, 9, 14, IRON),
                              (4, 12, 7.5, 8.5, 14, 16, IRON)], icon=True)


def redstone_plate(*torches):
    t = T(plain("9A9AA0", "rs"), marked(framed(plain("A8A8AE", "rs_t"), "84848A"), (7, 2, 8, 13, "B01810")))
    return [(0, 16, 0, 16, 0, 2, t)] + [
        b for x, y in torches for b in ((x, x + 2, y, y + 2, 2, 6, solid("7A5A34")),
                                        (x - .5, x + 2.5, y - .5, y + 2.5, 5, 8, solid("F03020")))]


boxes("Redstone Repeater", lambda: redstone_plate((7, 2), (7, 9)))
boxes("Redstone Comparator", lambda: redstone_plate((3, 11), (11, 11), (7, 2)))


# ---------------------------------------------------------------------------
# Sculk
# ---------------------------------------------------------------------------
def sculk_sensor(tendril, extra=()):
    t = T(TL.sculk(seed="sens"), marked(TL.sculk(seed="sens_t"), (3, 3, 12, 12, "1E6A78"), (5, 5, 10, 10, "0C2A30")))
    return [(0, 16, 0, 16, 0, 8, t)] + [(x, x + 2, y, y + 1, 8, 15, solid(tendril))
                                       for x in (2, 12) for y in (3, 12)] + list(extra)


boxes("Sculk Sensor", lambda: sculk_sensor("28A0A8"), icon=True)
boxes("Calibrated Sculk Sensor", lambda: sculk_sensor(
    "28A0A8", [(6.5, 9.5, 6.5, 9.5, 8, 16, solid(METALS["amethyst"]["B"]))]), icon=True)
boxes("Sculk Shrieker", lambda: [(0, 16, 0, 16, 0, 8, D(TL.sculk(seed="shriek")))]
      + hollow(solid("D8D4B8"), 1, 15, 1, 15, 8, 14, 2, 1), icon=True)


# ---------------------------------------------------------------------------
# Heads
# ---------------------------------------------------------------------------
def head(skin, *face):
    side = plain(skin, "skin" + skin)
    return [(2, 14, 2, 14, 2, 14, T(side, front=marked(side, *face)))]


_EYES = ((4, 7, 6, 8), (9, 7, 11, 8))


def eyes(c):
    return [e + (c,) for e in _EYES]


boxes("Skeleton Skull", lambda: head("D8D8D0", *eyes("2E2E2E"), (7, 9, 8, 9, "6A6A66"), (4, 11, 11, 11, "4A4A48")), icon=True)
boxes("Wither Skeleton Skull", lambda: head("34343A", *eyes("0C0C10"), (7, 9, 8, 9, "18181C"), (4, 11, 11, 11, "0C0C10")), icon=True)
boxes("Zombie Head", lambda: head("5A8A4A", *eyes("16240E"), (6, 9, 9, 10, "467038"), (5, 11, 10, 11, "2E4A22")), icon=True)
boxes("Creeper Head", lambda: head("58A844", (4, 5, 6, 7, "101A0C"), (9, 5, 11, 7, "101A0C"), (7, 8, 8, 9, "101A0C"),
                                   (6, 9, 9, 11, "101A0C"), (6, 12, 6, 12, "101A0C"), (9, 12, 9, 12, "101A0C")), icon=True)
boxes("Player Head", lambda: head("C8966E", (2, 2, 13, 4, "4A3220"), (4, 7, 4, 7, "FFFFFF"), (5, 7, 6, 7, "3A5AA8"),
                                  (9, 7, 10, 7, "3A5AA8"), (11, 7, 11, 7, "FFFFFF"), (6, 11, 9, 11, "8A4A3A")), icon=True)
boxes("Piglin Head", lambda: head("D89A74", *eyes("2A1A14")) + [
    (5, 11, 14, 15.5, 4, 8, solid("E8B090")), (14, 15, 5, 11, 5, 11, solid("C08060")),
    (1, 2, 5, 11, 5, 11, solid("C08060"))], icon=True)
boxes("Dragon Head", lambda: [
    (3, 13, 1, 9, 4, 13, T(plain("26222C", "drg"), front=marked(plain("26222C", "drg"), (4, 5, 5, 6, "D060F0"),
                                                               (10, 5, 11, 6, "D060F0")))),
    (4, 12, 9, 16, 6, 9, solid("302A38", "drg2")), (4, 12, 8, 15, 3, 5, solid("1C1822", "drg3")),
    (4, 6, 2, 6, 13, 16, solid("6A6470")), (10, 12, 2, 6, 13, 16, solid("6A6470"))], icon=True)


# ---------------------------------------------------------------------------
# One-off props
# ---------------------------------------------------------------------------
boxes("Cake", lambda: [(1, 15, 1, 15, 0, 8, T(
    marked(plain("B87840", "cake"), (0, 8, 15, 9, "F8F4EC"), (2, 10, 3, 10, "F8F4EC"), (7, 10, 9, 10, "F8F4EC"),
           (12, 10, 13, 10, "F8F4EC")),
    marked(plain("F8F4EC", "cake_t"), (3, 3, 4, 4, "D02828"), (10, 3, 11, 4, "D02828"), (7, 7, 8, 8, "D02828"),
           (3, 11, 4, 12, "D02828"), (11, 11, 12, 12, "D02828"))))])
boxes("Flower Pot", lambda: hollow(solid("A8583A", "pot"), 4, 12, 4, 12, 0, 8, 1, 6))
boxes("Decorated Pot", lambda: [(1, 15, 1, 15, 0, 12, D(marked(framed(plain("A8583A", "dpot"), "7A3A24", 1, 4, 14, 15),
                                                              (6, 7, 9, 12, "7A3A24"), (7, 8, 8, 11, "C87850")))),
                               (5, 11, 5, 11, 12, 14, solid("8E4830")), (4, 12, 4, 12, 14, 16, solid("A8583A", "pot"))])
boxes("Beacon", lambda: [(1, 15, 1, 15, 0, 3, BD.base_tiles("Obsidian")), (3, 13, 3, 13, 3, 13, solid("7AE8F0")),
                         (0, 2, 0, 2, 3, 16, solid("D8F0F4")), (14, 16, 0, 2, 3, 16, solid("D8F0F4")),
                         (0, 2, 14, 16, 3, 16, solid("D8F0F4")), (14, 16, 14, 16, 3, 16, solid("D8F0F4")),
                         (0, 16, 0, 2, 14, 16, solid("D8F0F4")), (0, 2, 2, 14, 14, 16, solid("D8F0F4")),
                         (14, 16, 2, 14, 14, 16, solid("D8F0F4")), (2, 14, 14, 16, 14, 16, solid("D8F0F4"))])
boxes("Conduit", lambda: [(4, 12, 4, 12, 4, 12, D(marked(framed(plain("A89070", "cond"), "6E5A40", 4, 4, 11, 11),
                                                       (6, 6, 9, 9, "48C8D8"), (7, 7, 8, 8, "10303A"))))])
boxes("Lectern", lambda: [(1, 15, 1, 15, 0, 2, OAK), (5, 11, 5, 11, 2, 12, OAK), (1, 15, 2, 14, 12, 14, OAK),
                          (3, 13, 4, 12, 14, 15, WHITE)])
boxes("Grindstone", lambda: [(2, 4, 6, 10, 0, 9, OAK), (12, 14, 6, 10, 0, 9, OAK), (4, 12, 3, 13, 5, 15, STONE),
                             (1, 15, 7, 9, 9, 11, OAK)])
boxes("Bell", lambda: [(1, 15, 7, 9, 13, 15, OAK), (5, 11, 5, 11, 5, 13, solid("E8B830", "bell")),
                       (4, 12, 4, 12, 3, 5, solid("D8A020", "bell2")), (7, 9, 7, 9, 2, 3, DARK_IRON)])
boxes("Brewing Stand", lambda: [(7, 9, 7, 9, 0, 14, solid("F0C040", "brew")), (1, 7, 9, 15, 0, 2, STONE),
                                (9, 15, 9, 15, 0, 2, STONE), (5, 11, 1, 7, 0, 2, STONE),
                                (3, 5, 11, 13, 2, 9, solid("C8DCE8")), (11, 13, 11, 13, 2, 9, solid("C8DCE8"))])
boxes("Dragon Egg", lambda: [(x, 16 - x, x, 16 - x, z0, z1, D(marked(plain("140A1C", "egg"), (5, 4, 6, 5, "5A2A7A"),
                                                                   (10, 8, 11, 9, "5A2A7A"), (3, 11, 4, 12, "5A2A7A"))))
                             for x, z0, z1 in ((3, 0, 1), (1, 1, 7), (2, 7, 10), (4, 10, 13), (6, 13, 15))])
boxes("Dried Ghast", lambda: [(3, 13, 3, 13, 1, 11, T(plain("D0C8C0", "dg"), front=marked(
    plain("D0C8C0", "dg"), (5, 8, 6, 8, "4A4040"), (9, 8, 10, 8, "4A4040"), (7, 11, 8, 11, "4A4040")))),
    (0, 3, 5, 7, 0, 2, WHITE), (13, 16, 5, 7, 0, 2, WHITE), (5, 7, 13, 16, 0, 2, WHITE), (9, 11, 13, 16, 0, 2, WHITE)])
boxes("Turtle Egg", lambda: [(x, x + w, y, y + w, 0, h, D(marked(plain("E8E4C8", "tegg"), (4, 12, 4, 12, "7AA868"),
                                                               (10, 11, 10, 11, "7AA868"), (12, 13, 12, 13, "7AA868"))))
                            for x, y, w, h in ((2, 3, 5, 7), (9, 8, 4, 5), (4, 10, 3, 4))])
boxes("Sniffer Egg", lambda: [(1, 15, 2, 14, 0, 14, T(plain("A8402E", "segg"), plain("4E8A5A", "segg_t"), marked(
    plain("A8402E", "segg"), (0, 2, 15, 5, "4E8A5A"), (4, 6, 6, 7, "4E8A5A"), (10, 6, 12, 8, "4E8A5A"))))])
boxes("Scaffolding", lambda: [(x, x + 2, y, y + 2, 0, 14, D(FM._tiles_planks("bamboo"))) for x in (0, 14) for y in (0, 14)]
      + [(0, 16, 0, 16, 14, 16, D(framed(TL.hay_top(seed="scaf"), "8A7434")))])
boxes("Armor Stand", lambda: [(2, 14, 2, 14, 0, 1, STONE), (6, 7, 7.5, 8.5, 1, 9, OAK), (9, 10, 7.5, 8.5, 1, 9, OAK),
                              (5, 11, 7, 9, 8, 9.5, OAK), (6, 7, 7.5, 8.5, 9.5, 12, OAK), (9, 10, 7.5, 8.5, 9.5, 12, OAK),
                              (3, 13, 7, 9, 12, 13.5, OAK), (7, 9, 7, 9, 13.5, 16, OAK)])
boxes("End Crystal", lambda: [(2, 14, 2, 14, 0, 3, BD.base_tiles("Bedrock") or STONE),
                              (4, 12, 4, 12, 5, 13, D(framed(plain("E8C8F0", "crys"), "A060C0", 4, 3, 11, 10)))])


# ---------------------------------------------------------------------------
# Redrawn flat sprites
# ---------------------------------------------------------------------------
INGOT = """
................
................
................
................
.....OOOOOOOOO..
....OWWLLLLLLOO.
...OWLLLLLLLODO.
..OWLLLLLLLODDO.
.OWWWWWWWWODDO..
.OLBBBBBBBODO...
.OLBBBBBBDOO....
.OBBBBBBDDO.....
.OOOOOOOOO......
................
................
................
"""
_INGOTS = {"Iron Ingot": METALS["iron"], "Gold Ingot": METALS["gold"], "Copper Ingot": METALS["copper"],
           "Netherite Ingot": METALS["netherite"], "Brick": METALS["brick"], "Resin Brick": METALS["resin"],
           "Nether Brick": {"O": (28, 12, 16), "D": (52, 24, 30), "B": (76, 36, 44), "L": (104, 54, 62), "W": (140, 82, 90)}}
for _n, _p in _INGOTS.items():
    ITEMS[_n] = lambda p=_p: art(INGOT, p)

ITEMS["Bow"] = lambda: art("""
................
....OOOOOOO.....
...OLLLLLBBOO...
....OOOOOBBBOS..
.........OOBBO..
..........OSBBO.
.........S.OBBO.
........S...OBO.
.......S....OBO.
......S.....OBO.
.....S......OBO.
....S.......OBO.
...S........OBO.
..S.........OLO.
.............OO.
................
""", dict(two("#9A6A34", "#5E3E1C"), S=(214, 214, 214)))
ITEMS["Crossbow"] = lambda: art("""
................
..OOOOOO........
.OLLLLLBOO......
..OOOOOBBBO.....
..S....OMMO.....
..S...OMMMOO....
...S.OBOMMOBO...
...SOBBBOOOBBO..
....OBBBO..OBO..
....SOBBBO.OBO..
......OBBBOOLO..
.......OBBBOLO..
........OBBBO...
.........OBBBO..
..........OOO...
................
""", dict(two("#9A6A34", "#5E3E1C"), S=(214, 214, 214), M=(150, 152, 160)))
ITEMS["Wheat"] = lambda: art("""
................
..........OO.O..
.....OO..OWLOLO.
....OWLOOWLOLBO.
....OLBOLLOLBO..
...OOLBOLBOBO...
..OWLOBOBOBOOO..
..OLBOBOBOBOLLO.
...OBBOBOBOLBO..
....OOBOBOBBO...
......OBBBOO....
......OGGGO.....
.....OBOBOBO....
....OBO.OBOBO...
...OBO..OBO.O...
....O....O......
""", dict(two("#D8B040", "#8A6418"), G=(150, 60, 40)))
CORAL = """
................
................
...OO.....OO....
..OLLO...OLLO...
..OLBO...OLBO...
..OLBO.OOOBBO...
.O.OBBOLLBBO.OO.
OLOOBBOLBBOOOLLO
OLBOOBBBBOOLLBBO
.OBBOOBBBOLBBOO.
..OBBBBBBBBBO...
...OOBBBBBOO....
.....OBBBO......
.....ODBDO......
......ODO.......
................
"""
for _n, _c in (("Brain", "D870A8"), ("Bubble", "A030A8"), ("Fire", "D83830"), ("Horn", "D8C840"), ("Tube", "3058D8")):
    ITEMS[_n + " Coral"] = lambda c=_c: art(CORAL, two("#" + c, darken(hexc(c), 0.45)))
    ITEMS["Dead " + _n + " Coral"] = lambda: art(CORAL, two("#847C78", darken(hexc("847C78"), 0.45)))


def model_for(name):
    """Return ``(sprite, boxes, tiles)``; ``boxes`` is None for flat, extruded items."""
    from .sprites import sprite_for
    iso.LAST = None
    spr = sprite_for(name)
    if name in MODELS:
        return spr, MODELS[name](), None
    if iso.LAST is not None and np.array_equal(iso.LAST[0], spr):
        return iso.LAST
    return spr, None, None
