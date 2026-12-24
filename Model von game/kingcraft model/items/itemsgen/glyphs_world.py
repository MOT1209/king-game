"""World-category item registry.

Dyes, bundles, harnesses, armour, horse/nautilus/wolf gear, music discs, maps,
books, stews, foods, potions and assorted materials.
"""
from .core import (P, two, hexc, mix, lighten, darken, DYE_COLORS, DYE_PRETTY, PRETTY_TO_DYE,
                   METALS, art, rgb01)
from . import glyphs_common as G
from . import glyphs_wear as W
from . import glyphs_mats as M
from . import glyphs_gear as GG
from . import glyphs_plants as GP
from . import glyphs_sherds as S

ITEMS = {}


def register(name, fn):
    ITEMS[name] = fn


# ===========================================================================
# Dyes
# ===========================================================================
def _dye(name):
    col = hexc(DYE_COLORS[PRETTY_TO_DYE[name]])
    return G.dye(two(col, darken(col, 0.45)))


for _pretty in PRETTY_TO_DYE:
    register(_pretty + " Dye", (lambda p=_pretty: _dye(p)))


# ===========================================================================
# Bundles
# ===========================================================================
def _bundle(col=None):
    if col is None:
        return G.bundle(two("#A86E3C", "#5E3A1C"))
    c = hexc(col)
    pal = two(c, darken(c, 0.45), t=lighten(c, 0.25), d=darken(c, 0.2))
    return G.bundle(pal)


register("Bundle", lambda: _bundle())
for _pretty in PRETTY_TO_DYE:
    register(_pretty + " Bundle", (lambda c=DYE_COLORS[PRETTY_TO_DYE[_pretty]]: _bundle(c)))


# ===========================================================================
# Harnesses
# ===========================================================================
def _harness(col):
    c = hexc(col)
    return W.harness(two(c, darken(c, 0.45), Y="#F0C040"))


for _pretty in PRETTY_TO_DYE:
    register(_pretty + " Harness", (lambda c=DYE_COLORS[PRETTY_TO_DYE[_pretty]]: _harness(c)))


# ===========================================================================
# Armour & wearables
# ===========================================================================
LEATHER = P("#8A5A32")


def _wear(items):
    for name, fn in items:
        register(name, fn)


_armor = []
for _kind, _suffix in (("helmet", "Helmet"), ("chestplate", "Chestplate"),
                       ("leggings", "Leggings"), ("boots", "Boots")):
    _armor.append(("Leather " + _suffix, (lambda k=_kind: W.armor(LEATHER, k))))
    _armor.append(("Chainmail " + _suffix, (lambda k=_kind: W.armor(METALS["iron"], k, chain=True))))
    _armor.append(("Copper " + _suffix, (lambda k=_kind: W.armor(METALS["copper"], k))))
    _armor.append(("Iron " + _suffix, (lambda k=_kind: W.armor(METALS["iron"], k))))
    _armor.append(("Golden " + _suffix, (lambda k=_kind: W.armor(METALS["gold"], k))))
    _armor.append(("Diamond " + _suffix, (lambda k=_kind: W.armor(METALS["diamond"], k))))
    _armor.append(("Netherite " + _suffix, (lambda k=_kind: W.armor(METALS["netherite"], k))))
register("Leather Cap", lambda: W.armor(LEATHER, "helmet"))
register("Leather Tunic", lambda: W.armor(LEATHER, "chestplate"))
register("Leather Pants", lambda: W.armor(LEATHER, "leggings"))
register("Turtle Shell", lambda: W.armor(P("#4E9A3A"), "helmet"))
_wear(_armor)

register("Leather Horse Armor", lambda: W.horse_armor(LEATHER))
for _metal, _pretty in (("copper", "Copper"), ("iron", "Iron"), ("gold", "Golden"),
                        ("diamond", "Diamond"), ("netherite", "Netherite")):
    register(_pretty + " Horse Armor", (lambda m=_metal: W.horse_armor(METALS[m])))
    register(_pretty + " Nautilus Armor", (lambda m=_metal: W.nautilus_armor(METALS[m])))

register("Wolf Armor", lambda: W.wolf_armor(P("#9A7A54")))
register("Saddle", lambda: W.saddle(LEATHER))
register("Elytra", lambda: W.elytra(P("#6A6A78")))


# ===========================================================================
# Music discs
# ===========================================================================
DISCS = [
    ("5", "#E8E8E8", 0),
    ("11", "#8A8A92", 1),
    ("13", "#3AC8E8", 2),
    ("blocks", "#C83A3A", 3),
    ("Bounce", "#58D858", 4),
    ("cat", "#F0A030", 5),
    ("chirp", "#E85050", 6),
    ("Creator", "#48B8F0", 7),
    ("Creator (Music Box)", "#F0D060", 8),
    ("far", "#78C850", 9),
    ("Flurry", "#C8F0FF", 10),
    ("Lava Chicken", "#F06020", 11),
    ("mall", "#58C8B8", 0),
    ("mellohi", "#D868B8", 1),
    ("otherside", "#40D8C0", 2),
    ("Pigstep", "#F0C040", 3),
    ("Precipice", "#D85030", 4),
    ("Relic", "#8A70E0", 5),
    ("stal", "#B8B8C8", 6),
    ("strad", "#C89060", 7),
    ("Tears", "#E87090", 8),
    ("wait", "#78B8E8", 9),
    ("ward", "#50A860", 10),
]


def _disc(label, motif):
    lab = hexc(label)
    pal = two("#26262E", "#141418", P=lighten(lab, 0.30), A=lighten(lab, 0.65))
    pal["L"] = mix((72, 72, 82), lab, 0.35)
    return G.disc(pal, motif)


for _label, _col, _motif in DISCS:
    register("Music Disc " + _label, (lambda c=_col, m=_motif: _disc(c, m)))


# ===========================================================================
# Maps
# ===========================================================================
PAPER = "#DCC89A"

MAPS = {
    "Abandoned Camp Map": "#A8783A",
    "Buried Ancient City Map": "#3A8A8A",
    "Buried Mineshaft Map": "#9A7A4A",
    "Buried Treasure Map": "#D8B040",
    "Buried Trial Chambers Map": "#C8783A",
    "Desert Pyramid Map": "#E0C060",
    "Desert Village Map": "#D8A850",
    "Jungle Pyramid Map": "#3E9A3A",
    "Map": "#6AAA5A",
    "Ocean Monument Map": "#3A8AB8",
    "Plains Village Map": "#8AB84A",
    "Savanna Village Map": "#B8A040",
    "Snowy Village Map": "#A8D0E0",
    "Swamp Hut Map": "#6A8A3A",
    "Taiga Village Map": "#4A7A4A",
    "Warm Ocean Ruins Map": "#E09050",
    "Woodland Mansion Map": "#7A4A2A",
}


def _map(land, kind="filled"):
    pal = P(PAPER, X=land)
    return G.map_icon(pal, kind)


register("Empty Map", lambda: _map("#6AAA5A", "empty"))
for _mname, _land in MAPS.items():
    register(_mname, (lambda c=_land: _map(c)))


# ===========================================================================
# Books
# ===========================================================================
register("Book", lambda: GG.book(P("#8A4A2A"), "plain"))
register("Book and Quill", lambda: GG.book(P("#A87040"), "and_quill"))
register("Enchanted Book", lambda: GG.book(P("#5A3AB8"), "enchanted"))
register("Knowledge Book", lambda: GG.book(P("#3A7A6A", K="#F0D050"), "knowledge"))
register("Written Book", lambda: GG.book(P("#9A5A30"), "written"))


# ===========================================================================
# Stews & bowls
# ===========================================================================
def _stew(liquid, morsel="#E0C090", extra_bits=None):
    pal = P("#A8824A", C=liquid, M=morsel)
    bits = extra_bits or []
    return GG.stew(pal, bits)


register("Bowl", lambda: GG.bowl(P("#A8824A")))
register("Beetroot Soup", lambda: _stew("#A02838", "#E8C8A0"))
register("Mushroom Stew", lambda: _stew("#A87850", "#E8D8B8"))
register("Rabbit Stew", lambda: _stew("#9A5A30", "#D8A868"))
register("Suspicious Stew", lambda: _stew("#7A6A9A", "#D8D060"))


# ===========================================================================
# Foods
# ===========================================================================
register("Apple", lambda: GP.apple("apple"))
register("Golden Apple", lambda: GP.apple("golden"))
register("Enchanted Golden Apple", lambda: GP.apple("enchanted"))
register("Baked Potato", lambda: GP.potato("baked"))
register("Beetroot", lambda: GP.beetroot())
register("Bread", lambda: GP.bread())
register("Chorus Fruit", lambda: GP.chorus("fruit"))
register("Cookie", lambda: GP.cookie())
register("Dried Kelp", lambda: GP.dried_kelp())
register("Golden Carrot", lambda: GP.carrot("golden"))
register("Honeycomb", lambda: GP.honeycomb())
register("Melon Slice", lambda: GP.melon_slice("melon"))
register("Poisonous Potato", lambda: GP.potato("poisonous"))
register("Pufferfish", lambda: GP.fish("Pufferfish"))
register("Pumpkin Pie", lambda: GP.pie())
register("Rotten Flesh", lambda: GP.rotten_flesh())
register("Tropical Fish", lambda: GP.wheat() if False else GP.fish("Tropical Fish"))
register("Wheat", lambda: GP.wheat())
for _meat in ("Raw Beef", "Steak", "Raw Chicken", "Cooked Chicken", "Raw Mutton", "Cooked Mutton",
              "Raw Porkchop", "Cooked Porkchop", "Raw Rabbit", "Cooked Rabbit"):
    register(_meat, (lambda k=_meat: GP.meat(k)))
for _fish in ("Raw Cod", "Cooked Cod", "Raw Salmon", "Cooked Salmon"):
    register(_fish, (lambda k=_fish: GP.fish(k)))


# ===========================================================================
# Potions, buckets & bottles
# ===========================================================================
register("Glass Bottle", lambda: G.bottle(two("#CFE8F0", "#8AB8C8", K="#B8D0D8"), "round"))
register("Honey Bottle", lambda: G.bottle(P("#E8981E"), "round"))
register("Milk Bucket", lambda: GG.bucket(METALS["iron"], liquid="#F2F2EE"))
register("Potion", lambda: GG.potion(P("#3A6AD8"), "drink"))
register("Ominous Bottle", lambda: GG.potion(P("#3A2A5A"), "ominous"))


# ===========================================================================
# Tools & gear
# ===========================================================================
WOOD = two("#A8824A", "#5E4522")
register("Arrow", lambda: GG.arrow("normal"))
register("Spectral Arrow", lambda: GG.arrow("spectral"))
register("Tipped Arrow", lambda: GG.arrow("tipped"))
register("Brush", lambda: GG.brush(P("#A8824A")))
register("Carrot on a Stick", lambda: GG.fishing_rod(WOOD, lure="carrot"))
register("Warped Fungus on a Stick", lambda: GG.fishing_rod(WOOD, lure="fungus"))
register("Compass", lambda: GG.compass(METALS["iron"]))
register("Goat Horn", lambda: GG.horn(METALS["gold"]))
register("Mace", lambda: GG.mace(P("#6E6E78")))
register("Name Tag", lambda: GG.name_tag(P("#C8B890")))
register("Shears", lambda: GG.shears(METALS["iron"], P("#8A5A34")))
register("Shield", lambda: GG.shield(WOOD))
register("Spyglass", lambda: GG.spyglass(P("#C8783C"), "#F0C040"))
register("Totem of Undying", lambda: GG.totem(P("#C8A040"), "#30C860"))
register("Trial Key", lambda: S.key("trial"))
register("Ominous Trial Key", lambda: S.key("ominous"))


# ===========================================================================
# Materials
# ===========================================================================
register("Amethyst Shard", lambda: M.shard(METALS["amethyst"]))
register("Armadillo Scute", lambda: M.scute(P("#9A7A54"), "armadillo"))
register("Bone", lambda: M.bone(P("#E8E2CC")))
register("Bone Meal", lambda: M.dust(P("#E8E4D8")))
register("Flint", lambda: M.flint(P("#4A4A52")))
register("Glowstone Dust", lambda: M.dust(P("#E8C858")))
register("Gold Ingot", lambda: M.ingot(METALS["gold"]))
register("Iron Ingot", lambda: M.ingot(METALS["iron"]))
register("Lapis Lazuli", lambda: M.gem(METALS["lapis"], "lapis"))
register("Leather", lambda: M.leather(P("#9A5A32")))
register("Paper", lambda: M.paper(P("#EDE4CC")))
register("Slimeball", lambda: M.slimeball(P("#72C860")))
register("Spider Eye", lambda: M.spider_eye(P("#8A2A24")))
register("Sugar", lambda: M.dust(P("#F2F2F2")))


# --- custom lumps / sacs / oddities -----------------------------------------
LUMP_ROWS = """
................
................
................
.....OOOOOO.....
....OLLLLLLO....
...OLLWLLLLBO...
..OLLWWLLLBBBO..
..OLWLLLLBBBBO..
..OLLLLLBBBBBDO.
..OLLLLBBBBBDDO.
...OLLBBBBBDDO..
....OBBBBBDDO...
.....OOBBDOO....
.......OOOO.....
................
................
"""


def _lump(pal):
    return art(LUMP_ROWS, pal)


register("Coal", lambda: _lump(P("#2A2A30")))
register("Charcoal", lambda: _lump(P("#3A2E26", L="#6A5A4A", W="#9A8A78")))

SAC_ROWS = """
................
.......OO.......
......OLLO......
.....OLLLLO.....
....OLLLLLLO....
...OLLBBBBBBO...
..OLLBBBBBBBBO..
..OLBBBBBBBBBO..
..OLBBBBBBBBBO..
..OBBBBBBBBBBO..
..OBBBBBBBBBBO..
...OBBBBBBBDO...
....OBBBBBBBO...
.....OOOOOOO....
................
................
"""


def _sac(pal):
    return art(SAC_ROWS, pal)


register("Ink Sac", lambda: _sac(P("#1E1E28", L="#4A4A68", W="#8A8AB0")))
register("Glow Ink Sac", lambda: _sac(P("#1E5A58", D="#123A38", L="#3AA89A", W="#9AF0E0")))


# --- debug stick & comment --------------------------------------------------
def _debug_stick():
    spr = M.rod(P("#8A5A32"), "stick")
    for (x, y, c) in ((13, 1, "#FFD0FF"), (14, 1, "#F0A0FF"), (12, 1, "#80E8FF"),
                      (13, 2, "#D060E8"), (14, 2, "#80E8FF"), (11, 2, "#C060E0"),
                      (13, 0, "#FFFFFF"), (15, 1, "#B060D8")):
        spr[y, x] = rgb01(hexc(c))
    return spr


register("Debug Stick", _debug_stick)

COMMENT_ROWS = """
................
..OOOOOOOOOOOO..
.OLLLLLLLLLLLLO.
.OLBBBBBBBBBBBO.
.OLBBBBBBBBBBDO.
.OLBKKBBKKBBBBO.
.OLBBBBBBBBBBDO.
.OLBKKKKKKBBBBO.
.OLBKKKKKKBBBBO.
.OLBBBBBBBBBBDO.
.OBBBBBBBBBBBBO.
..OBBBBBBBBBBO..
...OOOBBBBBOO...
.....OBBBO......
....OBBO........
....OOO.........
"""


def _comment():
    return art(COMMENT_ROWS, P("#DDE4EE", K="#3A4258"))


register("Comment", _comment)
