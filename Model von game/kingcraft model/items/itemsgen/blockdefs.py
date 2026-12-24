"""Cube block tile registry + derived slab/stairs/wall resolution.

Every full-cube block name maps to a callable returning a tile dict
``{0: right_tile, 1: left/front_tile, 2: top_tile}`` (see ``iso.T``).
Families (woods, colours, copper, ...) register extra *base* materials via
``register_base`` so that ``<base> Slab`` / ``Stairs`` / ``Wall`` resolve
automatically.
"""
import numpy as np

from . import tiles as TL
from . import iso
from .core import hexc, mix, mul, lighten, darken, DYE_COLORS, TERRACOTTA, METALS

T = iso.T


def D(t):
    return {0: t, 1: t, 2: t}


CUBES = {}
BASES = {}
ALIASES = {}


def cube(*names):
    def deco(fn):
        for n in names:
            CUBES[n] = fn
        return fn
    return deco


def register_base(name, fn, *aliases):
    """Register a material used by derived Slab/Stairs/Wall and by cube lookup."""
    BASES[name] = fn
    for a in aliases:
        ALIASES[a] = name


# ---------------------------------------------------------------------------
# Generic tile builders
# ---------------------------------------------------------------------------
def _flat(base, style="flat", seed=""):
    return TL.flat(hexc(base) if isinstance(base, str) else base, seed, style=style)


def _stone(base, seed=""):
    return TL.stone(hexc(base) if isinstance(base, str) else base, seed)


def _cobble(base, moss=None, seed=""):
    b = hexc(base) if isinstance(base, str) else base
    m = hexc(moss) if isinstance(moss, str) else moss
    return TL.cobble(b, seed, moss=m)


def _bricks(base, mortar="6E6862", bw=8, bh=4, seed="", f=(0.5, 0.72, 1.0, 1.12, 1.3)):
    b = hexc(base) if isinstance(base, str) else base
    return TL.bricks(b, seed, mortar=hexc(mortar), bw=bw, bh=bh, f=f)


def _sbricks(base, **kw):
    b = hexc(base) if isinstance(base, str) else base
    moss = kw.get("mossy")
    if isinstance(moss, str):
        kw["mossy"] = hexc(moss)
    return TL.stone_bricks(b, **kw)


def _smooth(base, seed="", f=(0.55, 0.8, 1.0, 1.08, 1.18)):
    b = hexc(base) if isinstance(base, str) else base
    return TL.flat_smooth(b, seed, f=f)


def _blotch(base, seed="", f=(0.45, 0.7, 1.0, 1.15, 1.35), **kw):
    b = hexc(base) if isinstance(base, str) else base
    return TL.blotch(b, seed, f=f, **kw)


def _cracks(t, color=(30, 28, 30), n=2, base_seed="crack"):
    out = t.copy()
    rng = TL.rng_of(base_seed)
    pal = np.array(color, dtype=np.float32) / 255.0
    for _ in range(n):
        x, y = int(rng.randint(1, 11)), int(rng.randint(1, 11))
        for k in range(int(rng.randint(4, 7))):
            if 0 <= y < 16 and 0 <= x < 16:
                out[y, x] = pal
            x += int(rng.randint(0, 2))
            y += 1
    return out


def _frame(t, dark=(40, 40, 44), light=(160, 160, 164)):
    out = t.copy()
    for i in range(16):
        out[0, i] *= 0.85
        out[15, i] *= 0.75
        out[i, 0] *= 0.9
        out[i, 15] *= 0.75
    return out


def _fill(t, x0, y0, x1, y1, c, k=1.0):
    TL.trect(t, x0, y0, x1, y1, c, k)
    return t


# ---------------------------------------------------------------------------
# Stone family
# ---------------------------------------------------------------------------
@cube("Stone")
def _c():
    return D(_stone("7F7F7F", "stone"))


@cube("Smooth Stone")
def _c():
    return D(_smooth("A6A6A6", "smoothstone"))


@cube("Cobblestone")
def _c():
    return D(_cobble("7F7F7F"))


@cube("Mossy Cobblestone")
def _c():
    return D(_cobble("7F7F7F", moss="5E8E2E"))


@cube("Stone Bricks")
def _c():
    return D(_sbricks("7F7F7F"))


@cube("Mossy Stone Bricks")
def _c():
    return D(_sbricks("7F7F7F", mossy="5E8E2E"))


@cube("Cracked Stone Bricks")
def _c():
    return D(_sbricks("7F7F7F", cracked=True))


@cube("Chiseled Stone Bricks")
def _c():
    return D(_sbricks("7F7F7F", chiseled=True))


@cube("Granite")
def _c():
    return D(_stone("9A6B57", "granite"))


@cube("Polished Granite")
def _c():
    return D(_smooth("9A6B57", "pgranite"))


@cube("Diorite")
def _c():
    return D(_stone("C8C8C8", "diorite"))


@cube("Polished Diorite")
def _c():
    return D(_smooth("C8C8C8", "pdiorite"))


@cube("Andesite")
def _c():
    return D(_stone("888888", "andesite"))


@cube("Polished Andesite")
def _c():
    return D(_smooth("888888", "pandesite"))


@cube("Deepslate")
def _c():
    side = TL.pillar_side(hexc("4A4A52"), "deepslate")
    top = _smooth("4A4A52", "deepslate_top")
    return T(side, top)


@cube("Cobbled Deepslate")
def _c():
    return D(_cobble("4A4A52", seed="cdeep"))


@cube("Polished Deepslate")
def _c():
    return D(_smooth("4A4A52", "pdeep"))


@cube("Deepslate Bricks")
def _c():
    return D(_bricks("46464E", mortar="2E2E34", bw=8, bh=4, seed="dbricks"))


@cube("Cracked Deepslate Bricks")
def _c():
    return D(_cracks(_bricks("46464E", mortar="2E2E34", bw=8, bh=4, seed="dbricks"), n=3))


@cube("Deepslate Tiles")
def _c():
    return D(_bricks("44444C", mortar="2A2A30", bw=4, bh=4, seed="dtiles"))


@cube("Cracked Deepslate Tiles")
def _c():
    return D(_cracks(_bricks("44444C", mortar="2A2A30", bw=4, bh=4, seed="dtiles"), n=3))


@cube("Chiseled Deepslate")
def _c():
    return D(_sbricks("44444C", chiseled=True, f=(0.5, 0.72, 1.0, 1.16, 1.4)))


@cube("Reinforced Deepslate")
def _c():
    t = _fill(_smooth("3A3E44", "rdeep"), 1, 1, 14, 14, (44, 52, 58))
    _fill(t, 2, 2, 13, 13, (78, 86, 90))
    _fill(t, 4, 4, 11, 11, (52, 60, 64))
    _fill(t, 6, 6, 9, 9, (30, 34, 38))
    return D(t)


@cube("Tuff")
def _c():
    return D(_blotch("6B6D5E", "tuff"))


@cube("Polished Tuff")
def _c():
    return D(_smooth("74766A", "ptuff"))


@cube("Tuff Bricks")
def _c():
    return D(_sbricks("696B5C", seed="tuffb", f=(0.5, 0.74, 1.0, 1.12, 1.3)))


@cube("Chiseled Tuff")
def _c():
    return D(_sbricks("696B5C", chiseled=True, f=(0.5, 0.74, 1.0, 1.12, 1.3)))


@cube("Calcite")
def _c():
    return D(_flat("DFDFDF", "fine", "calcite"))


@cube("Dripstone Block")
def _c():
    return D(_blotch("866B5C", "dripstone", sizes=((2, 2), (3, 3))))


@cube("Bedrock")
def _c():
    t = _blotch("565656", "bedrock", f=(0.35, 0.6, 1.0, 1.25, 1.5), n=22, sizes=((2, 2), (2, 2)))
    return D(t)


# ---------------------------------------------------------------------------
# Soil / sand / nether / end
# ---------------------------------------------------------------------------
@cube("Gravel")
def _c():
    return D(_blotch("8A8582", "gravel", sizes=((2, 2), (3, 2))))


@cube("Suspicious Gravel")
def _c():
    t = _blotch("857F7C", "gravel", sizes=((2, 2), (3, 2)))
    TL.tpx(t, 6, 7, (200, 170, 110)); TL.tpx(t, 7, 8, (200, 170, 110)); TL.tpx(t, 9, 5, (90, 140, 160)); TL.tpx(t, 10, 5, (90, 140, 160))
    return D(t)


@cube("Sand")
def _c():
    return D(_flat("DBD3A0", "fine", "sand"))


@cube("Suspicious Sand")
def _c():
    t = _flat("DBD3A0", "fine", "sand")
    TL.tpx(t, 6, 7, (190, 150, 90)); TL.tpx(t, 7, 8, (190, 150, 90)); TL.tpx(t, 9, 5, (90, 140, 160)); TL.tpx(t, 10, 6, (90, 140, 160))
    return D(t)


@cube("Red Sand")
def _c():
    return D(_flat("B4602A", "fine", "redsand"))


@cube("Dirt")
def _c():
    return D(TL.dirt(hexc("866043")))


@cube("Coarse Dirt")
def _c():
    return D(_blotch("7A5B3E", "coarse", sizes=((1, 1), (2, 2)), n=20))


@cube("Rooted Dirt")
def _c():
    t = TL.dirt(hexc("866043"), "rooteddirt")
    root = hexc("C8A070")
    for pts in ([(2, 4), (3, 5), (4, 5), (5, 6), (6, 7), (7, 8)], [(11, 2), (11, 3), (12, 4), (12, 5)], [(4, 11), (5, 11), (6, 12), (7, 12), (8, 11)]):
        for x, y in pts:
            TL.tpx(t, x, y, root)
            TL.tpx(t, x, y + 1, mix(root, (60, 40, 20), 0.5))
    return D(t)


@cube("Mud")
def _c():
    return D(_smooth("3C3239", "mud", f=(0.6, 0.8, 1.0, 1.1, 1.25)))


@cube("Packed Mud")
def _c():
    return D(_smooth("8C6B4F", "packedmud"))


@cube("Mud Bricks")
def _c():
    return D(_bricks("8E6B50", mortar="6B5040", seed="mudbrick"))


@cube("Clay")
def _c():
    return D(_smooth("A0A6B4", "clay"))


@cube("Soul Soil")
def _c():
    return D(_blotch("4B3A2E", "soulsoil", sizes=((2, 2), (3, 2))))


@cube("Soul Sand")
def _c():
    return D(TL.soul_sand(hexc("54402F")))


@cube("Netherrack")
def _c():
    return D(TL.netherrack(hexc("6B2B2B")))


@cube("End Stone")
def _c():
    return D(_blotch("DBDEA0", "endstone", sizes=((2, 2), (3, 2))))


@cube("End Stone Bricks")
def _c():
    return D(_sbricks("DBDEA0", seed="endb", f=(0.55, 0.78, 1.0, 1.1, 1.2)))


@cube("Purpur Block")
def _c():
    t = _blotch("A97BA9", "purpur", sizes=((2, 2), (2, 2)), n=10)
    for y in range(16):
        for x in range(16):
            if (x in (3, 12) and y % 4 == 0) or (y in (3, 12) and x % 4 == 0):
                t[y, x] = t[y, x] * 1.15
    return D(t)


@cube("Purpur Pillar")
def _c():
    s = TL.pillar_side(hexc("A97BA9"), "purpurp")
    top = TL.pillar_top(hexc("B488B4"), "purpurpt")
    return T(s, top)


@cube("Prismarine")
def _c():
    return D(TL.prismarine(hexc("63A89A")))


@cube("Prismarine Bricks")
def _c():
    return D(_bricks("6BA99B", mortar="3E7068", bw=8, bh=4, seed="prismb", f=(0.45, 0.7, 1.0, 1.18, 1.42)))


@cube("Dark Prismarine")
def _c():
    t = TL.prismarine(hexc("375C57"), "darkprism")
    for y in range(0, 16, 4):
        for x in range(0, 16, 4):
            TL.tpx(t, x, y, (80, 130, 120)); TL.tpx(t, x + 1, y, (54, 92, 86))
    return D(t)


@cube("Sea Lantern")
def _c():
    return D(TL.sea_lantern())


@cube("Moss Block")
def _c():
    return D(_blotch("5E7A2C", "mossblock", sizes=((1, 2), (2, 2)), n=20))


@cube("Pale Moss Block")
def _c():
    return D(_blotch("7C8C78", "palemoss", sizes=((1, 2), (2, 2)), n=20))


@cube("Snow Block")
def _c():
    return D(TL.snow())


@cube("Ice")
def _c():
    return D(TL.ice(hexc("9CC0F5"), "ice"))


@cube("Packed Ice")
def _c():
    return D(TL.ice(hexc("8DB4EC"), "packedice"))


@cube("Blue Ice")
def _c():
    return D(TL.ice(hexc("5B9DE0"), "blueice"))


@cube("Obsidian")
def _c():
    t = _flat("1A1228", "blotch", "obsidian")
    for i in range(0, 16, 2):
        TL.tpx(t, i, (i * 3 + 1) % 16, (52, 34, 84))
        TL.tpx(t, (i * 5 + 2) % 16, i, (36, 24, 62))
    return D(t)


@cube("Crying Obsidian")
def _c():
    t = _flat("1A1228", "blotch", "obsidian")
    glow = [(128, 44, 224), (168, 92, 244), (90, 30, 170)]
    for i, (x, y) in enumerate([(3, 3), (10, 4), (5, 9), (11, 11), (13, 7), (7, 13)]):
        TL.tpx(t, x, y, glow[1]); TL.tpx(t, x + 1, y, glow[0]); TL.tpx(t, x, y + 1, glow[2])
    return D(t)


@cube("Magma Block")
def _c():
    return D(TL.magma())


@cube("Glowstone")
def _c():
    return D(TL.glowstone())


@cube("Shroomlight")
def _c():
    return D(TL.shroomlight())


@cube("Ochre Froglight")
def _c():
    return D(TL.froglight(hexc("F0D890"), "ochre"))


@cube("Verdant Froglight")
def _c():
    return D(TL.froglight(hexc("B6E27A"), "verdant"))


@cube("Pearlescent Froglight")
def _c():
    return D(TL.froglight(hexc("EFC0EA"), "pearl"))


@cube("Sculk")
def _c():
    return D(TL.sculk())


@cube("Sculk Catalyst")
def _c():
    t = TL.sculk(hexc("0C2A30"), "catalyst")
    bone = hexc("D8D4C0")
    for (x, y) in [(4, 5), (5, 4), (6, 5), (7, 6), (8, 5), (9, 4), (10, 5), (11, 6), (10, 7), (9, 8), (8, 7), (7, 8), (6, 9), (5, 8), (4, 7), (6, 7), (8, 9), (10, 9)]:
        TL.tpx(t, x, y, bone)
    TL.tpx(t, 7, 6, (255, 240, 200)); TL.tpx(t, 8, 6, (255, 240, 200))
    return D(t)


@cube("Bone Block")
def _c():
    return T(TL.bone_block(kind="side"), TL.bone_block(kind="top"))


@cube("Hay Bale")
def _c():
    return T(TL.hay_side(), TL.hay_top())


@cube("Dried Kelp Block")
def _c():
    t = _bricks("33421C", mortar="243012", bw=4, bh=4, seed="kelp", f=(0.5, 0.72, 1.0, 1.2, 1.45))
    return D(t)


@cube("Sponge")
def _c():
    t = _flat("C8C044", "blotch", "sponge")
    dark = (112, 104, 28)
    for (x, y) in [(2, 2), (3, 3), (10, 2), (11, 3), (5, 7), (6, 8), (12, 8), (13, 9), (3, 11), (4, 12), (9, 12), (10, 13)]:
        TL.tpx(t, x, y, dark)
    return D(t)


@cube("Melon")
def _c():
    return T(TL.melon_side(), TL.melon_top())


def _carved_front(lit):
    base = TL.pumpkin_side()
    dark = (48, 24, 6)
    glow = (255, 220, 90) if lit else dark
    # eyes
    for (x, y) in [(3, 4), (4, 4), (5, 5), (4, 6), (3, 5), (10, 4), (11, 4), (12, 4), (11, 5), (10, 6), (11, 6)]:
        TL.tpx(base, x, y, glow)
    # mouth
    for (x, y) in [(4, 9), (5, 9), (6, 9), (7, 10), (8, 10), (9, 9), (10, 9), (11, 9), (5, 11), (6, 10), (9, 10), (10, 11), (7, 11), (8, 11)]:
        TL.tpx(base, x, y, glow)
    return base


@cube("Pumpkin")
def _c():
    return T(TL.pumpkin_side(), TL.pumpkin_top())


@cube("Carved Pumpkin")
def _c():
    return T(TL.pumpkin_side(), TL.pumpkin_top(), _carved_front(False))


@cube("Jack o'Lantern")
def _c():
    return T(TL.pumpkin_side(), TL.pumpkin_top(), _carved_front(True))


@cube("Cactus")
def _c():
    return T(TL.cactus_side(), TL.cactus_top())


@cube("Block of Bamboo")
def _c():
    side = _flat("9AA83C", "blotch", "bbamboo")
    for x in range(16):
        if x % 4 == 0:
            for y in range(16):
                side[y, x] = side[y, x] * 0.75
        if x % 4 == 1:
            for y in range(16):
                side[y, x] = np.clip(side[y, x] * 1.2, 0, 1)
    for y in (3, 4, 11, 12):
        for x in range(16):
            side[y, x] = side[y, x] * 0.7
    top = _flat("A8B848", "blotch", "bbamboot")
    for x in range(16):
        for y in range(16):
            if (x // 2 + y // 2) % 2 == 0:
                top[y, x] = top[y, x] * 0.82
    return T(side, top)


@cube("Block of Stripped Bamboo")
def _c():
    side = _flat("D8C878", "fine", "strippedbamboo")
    for x in range(16):
        if x % 4 == 0:
            for y in range(16):
                side[y, x] = side[y, x] * 0.78
    top = _flat("E0D088", "fine", "strippedbamboot")
    for x in range(16):
        for y in range(16):
            d = max(abs(x - 7.5), abs(y - 7.5))
            if int(d) % 2 == 0 and d > 2:
                top[y, x] = top[y, x] * 0.86
    return T(side, top)


@cube("Bamboo Mosaic")
def _c():
    base = hexc("C8B060")
    side = TL.planks(base, "mosaic")
    top = TL.planks(hexc("D0B868"), "mosaict")
    # mosaic: weave pattern
    for y in range(16):
        for x in range(16):
            if ((x // 3) + (y // 3)) % 2 == 0 and (x % 3 != 2) and (y % 3 != 2):
                side[y, x] = np.clip(side[y, x] * 1.08, 0, 1)
    return T(side, top)


@cube("Bookshelf")
def _c():
    return D(TL.bookshelf())


@cube("Chiseled Bookshelf")
def _c():
    return T(TL.bookshelf(chiseled=True), TL.planks(hexc("B08A4E"), "cshelf_top"))


# ---------------------------------------------------------------------------
# Colour-family cube blocks (concrete, powder, terracotta, wool, glazed, glass, shulker)
# ---------------------------------------------------------------------------
def glazed_tile(color_key):
    return TL.glazed(hexc(DYE_COLORS[color_key]), "glazed_" + color_key)


def shulker_tiles(color_key):
    base = hexc(DYE_COLORS[color_key])
    pal = TL.ramp(base, (0.42, 0.68, 1.0, 1.16, 1.42))
    p = [np.array(c, dtype=np.float32) / 255.0 for c in pal]
    side = np.empty((16, 16, 3), dtype=np.float32)
    side[:, :] = p[2]
    for y in range(16):
        for x in range(16):
            e = min(x, y, 15 - x, 15 - y)
            if e == 0:
                side[y, x] = p[0]
            elif e == 1:
                side[y, x] = p[1]
            elif e == 2:
                side[y, x] = p[3]
            elif e == 3:
                side[y, x] = p[2]
            elif x in (7, 8):
                side[y, x] = p[3] if x == 7 else p[0]
            elif y == 5:
                side[y, x] = p[1]
    top = np.empty((16, 16, 3), dtype=np.float32)
    for y in range(16):
        for x in range(16):
            e = min(x, y, 15 - x, 15 - y)
            if e == 0:
                top[y, x] = p[0]
            elif e == 1:
                top[y, x] = p[3]
            elif e in (5, 6):
                top[y, x] = p[1] if e == 5 else p[3]
            else:
                top[y, x] = p[2] if ((x + y) % 3) else p[3]
    return T(side, top)


def glass_tiles(color_key=None, tinted=False):
    if tinted:
        t = TL.glass(tinted=True)
        return D(t)
    if color_key is None:
        t = TL.glass()
        return D(t)
    t = TL.glass(hexc(DYE_COLORS[color_key]), seed="glass_" + color_key)
    return D(t)


PANE_COLOR = {}


def _solid_block(key, style, f=None):
    b = hexc(DYE_COLORS[key])
    if style == "wool":
        t = TL.wool(b, "wool_" + key)
    elif style == "concrete":
        t = TL.concrete(b, "concrete_" + key)
    elif style == "powder":
        t = TL.flat(b, "powder_" + key, style="fine")
        t = _blotch(b, "powder2_" + key, n=10)
    elif style == "terracotta":
        t = TL.terracotta(hexc(TERRACOTTA[key]), "terra_" + key)
    elif style == "glazed":
        t = glazed_tile(key)
    else:
        t = TL.flat(b, "flat_" + key)
    return D(t)


def base_tiles(name):
    """Tile dict for a material that may be used by Slab/Stairs/Wall."""
    if name in CUBES:
        return CUBES[name]()
    if name in BASES:
        return BASES[name]()
    if name in ALIASES:
        return base_tiles(ALIASES[name])
    return None


# ---------------------------------------------------------------------------
# Registered bases for colour blocks (used by derived slab/stairs/wall)
# ---------------------------------------------------------------------------
for _k in DYE_COLORS:
    register_base(_k.title().replace("_", " ") + " Concrete",
                  (lambda k=_k: _solid_block(k, "concrete")), _k.title().replace("_", " ") + " Concrete Block")
    BASES[_k.title().replace("_", " ") + " Concrete Powder"] = (lambda k=_k: _solid_block(k, "powder"))
    BASES[_k.title().replace("_", " ") + " Terracotta"] = (lambda k=_k: _solid_block(k, "terracotta"))
    BASES[TERRACOTTA_NAME := (_k.title().replace("_", " ") + " Terracotta")] = BASES[_k.title().replace("_", " ") + " Terracotta"]
    BASES[_k.title().replace("_", " ") + " Glazed Terracotta"] = (lambda k=_k: _solid_block(k, "glazed"))
    BASES[_k.title().replace("_", " ") + " Wool"] = (lambda k=_k: _solid_block(k, "wool"))
    BASES[_k.title().replace("_", " ") + " Stained Glass"] = (lambda k=_k: glass_tiles(k))
    BASES[_k.title().replace("_", " ") + " Shulker Box"] = (lambda k=_k: shulker_tiles(k))
    CUBES[_k.title().replace("_", " ") + " Concrete"] = BASES[_k.title().replace("_", " ") + " Concrete"]
    CUBES[_k.title().replace("_", " ") + " Concrete Powder"] = BASES[_k.title().replace("_", " ") + " Concrete Powder"]
    CUBES[_k.title().replace("_", " ") + " Terracotta"] = BASES[_k.title().replace("_", " ") + " Terracotta"]
    CUBES[_k.title().replace("_", " ") + " Glazed Terracotta"] = BASES[_k.title().replace("_", " ") + " Glazed Terracotta"]
    CUBES[_k.title().replace("_", " ") + " Wool"] = BASES[_k.title().replace("_", " ") + " Wool"]
    CUBES[_k.title().replace("_", " ") + " Stained Glass"] = BASES[_k.title().replace("_", " ") + " Stained Glass"]
    CUBES[_k.title().replace("_", " ") + " Shulker Box"] = BASES[_k.title().replace("_", " ") + " Shulker Box"]


@cube("Terracotta")
def _c():
    return D(TL.terracotta(hexc("985E44"), "terracotta"))


@cube("Glass")
def _c():
    return glass_tiles(None)


@cube("Tinted Glass")
def _c():
    return glass_tiles(tinted=True)


@cube("Shulker Box")
def _c():
    return shulker_tiles("purple")


# ---------------------------------------------------------------------------
# Ores & metal / mineral blocks
# ---------------------------------------------------------------------------
_STONE_TILE = None
_DSLATE_TILE = None


def _stone_base():
    global _STONE_TILE
    if _STONE_TILE is None:
        _STONE_TILE = TL.stone(hexc("7F7F7F"), "orestone")
    return _STONE_TILE


def _dslate_base():
    global _DSLATE_TILE
    if _DSLATE_TILE is None:
        _DSLATE_TILE = _cobble("4A4A52", seed="oredslate")
    return _DSLATE_TILE


_ORE_GEMS = {
    "Coal": (38, 38, 38),
    "Iron": (216, 176, 150),
    "Copper": (214, 124, 76),
    "Gold": (250, 210, 60),
    "Redstone": (220, 30, 20),
    "Emerald": (40, 200, 90),
    "Lapis Lazuli": (60, 100, 220),
    "Diamond": (60, 230, 230),
}

for _g, _col in _ORE_GEMS.items():
    def _mk(g=_g, col=_col):
        def fn():
            return D(TL.ore(_stone_base(), tuple(int(c * 0.85) for c in col) if g == "Coal" else col, "ore_" + g))
        return fn
    cube(_g + " Ore")(_mk())


@cube("Deepslate Coal Ore")
def _c():
    return D(TL.ore(_dslate_base(), (24, 24, 26), "dore_coal"))


@cube("Deepslate Iron Ore")
def _c():
    return D(TL.ore(_dslate_base(), (206, 166, 140), "dore_iron"))


@cube("Deepslate Copper Ore")
def _c():
    return D(TL.ore(_dslate_base(), (214, 124, 76), "dore_copper"))


@cube("Deepslate Gold Ore")
def _c():
    return D(TL.ore(_dslate_base(), (250, 210, 60), "dore_gold"))


@cube("Deepslate Redstone Ore")
def _c():
    return D(TL.ore(_dslate_base(), (220, 30, 20), "dore_redstone"))


@cube("Deepslate Emerald Ore")
def _c():
    return D(TL.ore(_dslate_base(), (40, 200, 90), "dore_emerald"))


@cube("Deepslate Lapis Lazuli Ore")
def _c():
    return D(TL.ore(_dslate_base(), (60, 100, 220), "dore_lapis"))


@cube("Deepslate Diamond Ore")
def _c():
    return D(TL.ore(_dslate_base(), (60, 230, 230), "dore_diamond"))


@cube("Nether Gold Ore")
def _c():
    return D(TL.ore(TL.netherrack(hexc("6B2B2B"), "ngold"), (250, 210, 60), "ngold_ore"))


@cube("Nether Quartz Ore")
def _c():
    return D(TL.ore(TL.netherrack(hexc("6B2B2B"), "nquartz"), (236, 228, 214), "nquartz_ore"))


@cube("Ancient Debris")
def _c():
    t = TL.netherrack(hexc("5A3A32"), "debris")
    p = TL.ramp((120, 90, 70))
    for (x, y, w, h) in [(2, 3, 5, 3), (9, 2, 4, 4), (5, 9, 6, 4), (11, 10, 3, 3)]:
        TL.trect(t, x, y, x + w - 1, y + h - 1, p[1])
        TL.trect(t, x + 1, y + 1, x + w - 2, y + h - 2, p[2])
        TL.tpx(t, x, y, p[4]); TL.tpx(t, x + 1, y + 1, p[3])
    return D(t)


def _metal(key):
    return D(TL.metal_block(METALS[key]))


@cube("Block of Iron")
def _c():
    return _metal("iron")


@cube("Block of Gold")
def _c():
    return _metal("gold")


@cube("Block of Diamond")
def _c():
    return _metal("diamond")


@cube("Block of Emerald")
def _c():
    return _metal("emerald")


@cube("Block of Lapis Lazuli")
def _c():
    return _metal("lapis")


@cube("Block of Redstone")
def _c():
    t = _metal("redstone")
    return t


@cube("Block of Netherite")
def _c():
    return _metal("netherite")


@cube("Block of Coal")
def _c():
    pal = {"O": (8, 8, 8), "D": (28, 28, 30), "B": (46, 46, 48), "L": (70, 70, 74), "W": (104, 104, 110)}
    return D(TL.metal_block(pal))


@cube("Block of Raw Iron")
def _c():
    return D(TL.raw_block(METALS["clay"]))


@cube("Block of Raw Gold")
def _c():
    pal = {"O": (130, 84, 16), "D": (184, 124, 24), "B": (228, 172, 48), "L": (246, 204, 86), "W": (255, 232, 150)}
    return D(TL.raw_block(pal, "rawgold"))


@cube("Block of Raw Copper")
def _c():
    pal = {"O": (74, 36, 22), "D": (128, 68, 40), "B": (176, 100, 62), "L": (208, 132, 90), "W": (236, 170, 126)}
    return D(TL.raw_block(pal, "rawcopper"))


@cube("Block of Amethyst")
def _c():
    t = TL.metal_block(METALS["amethyst"])
    return D(t)


@cube("Budding Amethyst")
def _c():
    t = TL.metal_block(METALS["amethyst"])
    # crystal crosses
    for (x, y) in [(4, 4), (11, 4), (4, 11), (11, 11)]:
        for d in range(-1, 2):
            TL.tpx(t, x + d, y, METALS["amethyst"]["W"])
            TL.tpx(t, x, y + d, METALS["amethyst"]["W"])
        TL.tpx(t, x, y, (255, 255, 255))
    return D(t)


@cube("Block of Quartz")
def _c():
    side = _smooth("EBE5D8", "quartz", f=(0.62, 0.82, 1.0, 1.04, 1.1))
    top = _smooth("EEE8DC", "quartzt", f=(0.62, 0.82, 1.0, 1.04, 1.1))
    return T(side, top)


@cube("Smooth Quartz Block")
def _c():
    t = _smooth("EEE8DC", "squartz", f=(0.62, 0.82, 1.0, 1.04, 1.1))
    return T(t, t)


@cube("Chiseled Quartz Block")
def _c():
    t = _smooth("EEE8DC", "cquartz", f=(0.62, 0.82, 1.0, 1.04, 1.1))
    TL.trect(t, 2, 2, 13, 13, (206, 196, 178))
    TL.trect(t, 3, 3, 12, 12, (240, 234, 222))
    TL.trect(t, 6, 6, 9, 9, (214, 204, 186))
    TL.trect(t, 7, 7, 8, 8, (250, 246, 236))
    return D(t)


@cube("Quartz Bricks")
def _c():
    return D(_bricks("EBE5D8", mortar="BEB4A2", bw=8, bh=8, seed="qbricks", f=(0.62, 0.82, 1.0, 1.05, 1.1)))


@cube("Quartz Pillar")
def _c():
    s = TL.pillar_side(hexc("EBE5D8"), "qpillar")
    top = TL.pillar_top(hexc("F0EADF"), "qpillart")
    return T(s, top)


@cube("Block of Resin")
def _c():
    return D(TL.metal_block(METALS["resin"]))


@cube("Block of Sulfur")
def _c():
    return D(TL.metal_block(METALS["sulfur"]))


@cube("Sulfur")
def _c():
    t = _blotch("DAC63E", "sulfur", f=(0.55, 0.76, 1.0, 1.12, 1.34), n=18)
    return D(t)


@cube("Polished Sulfur")
def _c():
    return D(_smooth("E0CC4A", "psulfur"))


@cube("Sulfur Bricks")
def _c():
    return D(_bricks("D2BA3A", mortar="96841E", bw=8, bh=4, seed="sulfurb", f=(0.55, 0.76, 1.0, 1.1, 1.3)))


@cube("Chiseled Sulfur")
def _c():
    return D(_sbricks("D2BA3A", chiseled=True, seed="csulfur", f=(0.55, 0.76, 1.0, 1.1, 1.3)))


@cube("Potent Sulfur")
def _c():
    t = _blotch("B8E03C", "potentsulfur", f=(0.5, 0.74, 1.0, 1.2, 1.5), n=18)
    for (x, y) in [(3, 3), (10, 5), (6, 10), (12, 12), (8, 2)]:
        TL.tpx(t, x, y, (240, 255, 170))
        TL.tpx(t, x + 1, y, (150, 220, 60))
    return D(t)


@cube("Cinnabar")
def _c():
    t = _blotch("BA3A2C", "cinnabar", f=(0.45, 0.68, 1.0, 1.16, 1.4), n=18)
    return D(t)


@cube("Polished Cinnabar")
def _c():
    return D(_smooth("C0402E", "pcinnabar"))


@cube("Cinnabar Bricks")
def _c():
    return D(_bricks("B23428", mortar="6E1C16", bw=8, bh=4, seed="cinnb", f=(0.48, 0.7, 1.0, 1.14, 1.36)))


@cube("Chiseled Cinnabar")
def _c():
    return D(_sbricks("B23428", chiseled=True, seed="ccinn", f=(0.48, 0.7, 1.0, 1.14, 1.36)))


@cube("Resin Bricks")
def _c():
    return D(_bricks("E07420", mortar="9A4A10", bw=8, bh=4, seed="resinb", f=(0.5, 0.74, 1.0, 1.12, 1.34)))


@cube("Chiseled Resin Bricks")
def _c():
    return D(_sbricks("E07420", chiseled=True, seed="cresin", f=(0.5, 0.74, 1.0, 1.12, 1.34)))


@cube("Nether Bricks")
def _c():
    return D(_bricks("3A1E22", mortar="241012", bw=8, bh=4, seed="netherb", f=(0.5, 0.74, 1.0, 1.15, 1.36)))


@cube("Cracked Nether Bricks")
def _c():
    return D(_cracks(_bricks("3A1E22", mortar="241012", bw=8, bh=4, seed="netherb"), (12, 6, 8), n=3))


@cube("Chiseled Nether Bricks")
def _c():
    return D(_sbricks("3A1E22", chiseled=True, seed="cnetherb", f=(0.5, 0.74, 1.0, 1.15, 1.36)))


@cube("Red Nether Bricks")
def _c():
    return D(_bricks("5A2024", mortar="361012", bw=8, bh=4, seed="rednetherb", f=(0.5, 0.74, 1.0, 1.15, 1.36)))


@cube("Bricks")
def _c():
    return D(_bricks("96503C", mortar="9A948C", bw=8, bh=4, seed="bricks"))


@cube("Blackstone")
def _c():
    return D(_blotch("2C2530", "blackstone", f=(0.5, 0.74, 1.0, 1.18, 1.45), sizes=((2, 2), (3, 2))))


@cube("Polished Blackstone")
def _c():
    return D(_smooth("38343E", "pblackstone"))


@cube("Polished Blackstone Bricks")
def _c():
    return D(_bricks("3A343E", mortar="222026", bw=8, bh=4, seed="pbbricks", f=(0.5, 0.74, 1.0, 1.16, 1.4)))


@cube("Cracked Polished Blackstone Bricks")
def _c():
    return D(_cracks(_bricks("3A343E", mortar="222026", bw=8, bh=4, seed="pbbricks"), (14, 12, 16), n=3))


@cube("Chiseled Polished Blackstone")
def _c():
    return D(_sbricks("3A343E", chiseled=True, seed="cpblack", f=(0.5, 0.74, 1.0, 1.16, 1.4)))


@cube("Gilded Blackstone")
def _c():
    t = _blotch("2C2530", "gilded", f=(0.5, 0.74, 1.0, 1.18, 1.45), sizes=((2, 2), (3, 2)))
    gold = (250, 210, 60)
    for (x, y) in [(3, 2), (4, 3), (10, 4), (11, 5), (5, 9), (6, 10), (12, 11), (2, 12), (8, 7)]:
        TL.tpx(t, x, y, gold)
        TL.tpx(t, x + 1, y + 1, (176, 122, 20))
    return D(t)


@cube("Basalt")
def _c():
    s = TL.pillar_side(hexc("53545C"), "basalt")
    top = _smooth("6E7078", "basaltt")
    return T(s, top)


@cube("Polished Basalt")
def _c():
    s = TL.pillar_side(hexc("5C5D66"), "pbasalt")
    top = _smooth("6E7078", "pbasaltt")
    return T(s, top)


@cube("Smooth Basalt")
def _c():
    return D(_smooth("48484E", "sbasalt"))


@cube("Sandstone")
def _c():
    t = TL.sandstone(hexc("D8C88A"), "normal", "sandstone")
    tt = TL.sandstone(hexc("D8C88A"), "smooth", "sandstonet")
    return T(t, tt)


@cube("Smooth Sandstone")
def _c():
    t = TL.sandstone(hexc("D8C88A"), "smooth", "ssandstone")
    return D(t)


@cube("Cut Sandstone")
def _c():
    t = TL.sandstone(hexc("D8C88A"), "cut", "cutsandstone")
    tt = TL.sandstone(hexc("D8C88A"), "smooth", "cutsandstonet")
    return T(t, tt)


@cube("Chiseled Sandstone")
def _c():
    t = TL.sandstone(hexc("D8C88A"), "chiseled", "csandstone")
    tt = TL.sandstone(hexc("D8C88A"), "smooth", "csandstonet")
    return T(t, tt)


@cube("Red Sandstone")
def _c():
    t = TL.sandstone(hexc("B4602A"), "normal", "rsandstone")
    tt = TL.sandstone(hexc("B4602A"), "smooth", "rsandstonet")
    return T(t, tt)


@cube("Smooth Red Sandstone")
def _c():
    t = TL.sandstone(hexc("B4602A"), "smooth", "srsandstone")
    return D(t)


@cube("Cut Red Sandstone")
def _c():
    t = TL.sandstone(hexc("B4602A"), "cut", "cutrsandstone")
    tt = TL.sandstone(hexc("B4602A"), "smooth", "cutrsandstonet")
    return T(t, tt)


@cube("Chiseled Red Sandstone")
def _c():
    t = TL.sandstone(hexc("B4602A"), "chiseled", "crsandstone")
    tt = TL.sandstone(hexc("B4602A"), "smooth", "crsandstonet")
    return T(t, tt)


# ---------------------------------------------------------------------------
# Copper family cubes
# ---------------------------------------------------------------------------
COPPER_PAL = {
    "": {"O": (96, 52, 36), "D": (150, 84, 58), "B": (206, 124, 88), "L": (236, 164, 124), "W": (250, 206, 170)},
    "Exposed ": {"O": (84, 64, 48), "D": (126, 96, 74), "B": (170, 128, 98), "L": (204, 162, 128), "W": (236, 202, 172)},
    "Weathered ": {"O": (42, 74, 64), "D": (74, 112, 98), "B": (106, 148, 128), "L": (146, 180, 158), "W": (196, 220, 204)},
    "Oxidized ": {"O": (30, 78, 66), "D": (54, 114, 96), "B": (84, 156, 134), "L": (120, 188, 166), "W": (178, 224, 206)},
}
COPPER_STATES = ["", "Exposed ", "Weathered ", "Oxidized "]


def _cut_copper_tile(pal):
    p = [np.array(pal[k], dtype=np.float32) / 255.0 for k in "ODBLW"]
    t = np.empty((16, 16, 3), dtype=np.float32)
    for y in range(16):
        for x in range(16):
            qx, qy = (x % 8), (y % 8)
            if qx == 0 or qy == 0:
                c = 1
            elif qx == 1 or qy == 1:
                c = 3
            elif qx == 7 or qy == 7:
                c = 0 if (qx == 7 and qy == 7) else 1
            else:
                c = 2
            if qx == 2 and qy == 2:
                c = 4
            t[y, x] = p[c]
    # subtle patina
    return t


def _chiseled_copper_tile(pal):
    p = [np.array(pal[k], dtype=np.float32) / 255.0 for k in "ODBLW"]
    t = np.empty((16, 16, 3), dtype=np.float32)
    for y in range(16):
        for x in range(16):
            e = min(x, y, 15 - x, 15 - y)
            if e == 0:
                c = 1
            elif e == 1:
                c = 3
            elif e == 2:
                c = 1
            elif e <= 4:
                c = 4 if (x in (5, 10) and 3 <= y <= 12) or (y in (5, 10) and 3 <= x <= 12) else 2
            else:
                c = 2
            t[y, x] = p[c]
    TL.trect(t, 6, 6, 9, 9, pal["W"])
    TL.trect(t, 7, 7, 8, 8, pal["B"])
    return t


def _copper_grate_tile(pal):
    p = [np.array(pal[k], dtype=np.float32) / 255.0 for k in "ODBLW"]
    t = np.empty((16, 16, 3), dtype=np.float32)
    for y in range(16):
        for x in range(16):
            gx, gy = x % 4, y % 4
            hole = gx in (1, 2) and gy in (1, 2)
            if hole:
                t[y, x] = p[0] * 0.5
            elif gx == 0 or gy == 0:
                t[y, x] = p[3]
            else:
                t[y, x] = p[2] if (gx + gy) % 3 else p[1]
    return t


def _copper_bulb_tile(pal, top=False):
    p = [np.array(pal[k], dtype=np.float32) / 255.0 for k in "ODBLW"]
    t = np.empty((16, 16, 3), dtype=np.float32)
    t[:, :] = p[2]
    for i in range(16):
        t[0, i] = p[4]; t[i, 0] = p[3]; t[15, i] = p[1]; t[i, 15] = p[0]
    for y in range(2, 14):
        for x in range(2, 14):
            if x in (2, 13) or y in (2, 13):
                t[y, x] = p[0]
            elif x in (3, 12) or y in (3, 12):
                t[y, x] = p[3]
            else:
                # glowing core
                d = abs(x - 7.5) + abs(y - 7.5)
                t[y, x] = (p[4] if d < 4 else p[3]) if not top else (p[3] if (x + y) % 3 else p[4])
    if not top:
        TL.trect(t, 6, 6, 9, 9, pal["W"])
    return t


def _copper_chest_tiles(pal):
    base = TL.metal_block(pal)
    side = base.copy()
    for i in range(16):
        side[0, i] = np.clip(side[0, i] * 0.7, 0, 1)
        side[15, i] = np.clip(side[15, i] * 0.7, 0, 1)
        side[i, 0] = np.clip(side[i, 0] * 0.8, 0, 1)
        side[i, 15] = np.clip(side[i, 15] * 0.8, 0, 1)
    TL.trect(side, 1, 5, 14, 5, pal["O"])
    TL.trect(side, 1, 6, 14, 6, pal["L"])
    front = side.copy()
    latch = pal["W"] if sum(pal["W"]) > 400 else pal["L"]
    TL.trect(front, 6, 5, 9, 8, pal["O"])
    TL.trect(front, 7, 6, 8, 7, latch)
    return T(side, base, front)


def _copper_tile_fns():
    for _st in COPPER_STATES:
        pal = COPPER_PAL[_st]
        nm = _st + "Copper"
        block = TL.metal_block(pal)
        cut = _cut_copper_tile(pal)
        chis = _chiseled_copper_tile(pal)
        grate = _copper_grate_tile(pal)
        bulb_s = _copper_bulb_tile(pal)
        bulb_t = _copper_bulb_tile(pal, top=True)
        chest = _copper_chest_tiles(pal)

        def mk(t):
            return lambda t=t: D(t)

        def mkT(a, b):
            return lambda a=a, b=b: T(a, b)

        register_base(nm, mk(block), _st + "Block of Copper")
        CUBES[nm] = mk(block)
        BASES[_st + "Block of Copper"] = CUBES[nm]
        register_base(_st + "Cut Copper", mk(cut))
        CUBES[_st + "Cut Copper"] = mk(cut)
        register_base(_st + "Chiseled Copper", mk(chis))
        CUBES[_st + "Chiseled Copper"] = mk(chis)
        register_base(_st + "Copper Grate", mk(grate))
        CUBES[_st + "Copper Grate"] = mk(grate)
        register_base(_st + "Copper Bulb", mkT(bulb_s, bulb_t))
        CUBES[_st + "Copper Bulb"] = mkT(bulb_s, bulb_t)
        register_base(_st + "Copper Chest", lambda c=chest: c)
        CUBES[_st + "Copper Chest"] = lambda c=chest: c


_copper_tile_fns()


@cube("Lightning Rod")
def _c():
    pal = COPPER_PAL[""]
    return D(_cut_copper_tile(pal))


# ---------------------------------------------------------------------------
# Functional / decorative full cubes
# ---------------------------------------------------------------------------
def _planks_tile(base="B08A4E", seed="func"):
    return TL.planks(hexc(base), seed)


@cube("Crafting Table")
def _c():
    side = _planks_tile("B08A4E", "ct_side")
    top = _planks_tile("B08A4E", "ct_top")
    # 3x3 crafting grid on top
    dark, light = (88, 58, 30), (196, 164, 118)
    TL.trect(top, 1, 1, 14, 14, light)
    TL.trect(top, 1, 1, 14, 14, light)
    for i in range(1, 15):
        top[5, i] = dark if 2 <= i <= 13 else top[5, i]
        top[10, i] = dark if 2 <= i <= 13 else top[10, i]
        top[i, 5] = dark if 2 <= i <= 13 else top[i, 5]
        top[i, 10] = dark if 2 <= i <= 13 else top[i, 10]
    TL.trect(top, 0, 0, 15, 0, dark); TL.trect(top, 0, 15, 15, 15, dark)
    TL.trect(top, 0, 0, 0, 15, dark); TL.trect(top, 15, 0, 15, 15, dark)
    front = side.copy()
    TL.trect(front, 1, 2, 14, 4, (94, 62, 32))
    TL.trect(front, 1, 11, 14, 13, (94, 62, 32))
    # saw / hammer shapes
    TL.trect(front, 3, 6, 4, 10, (188, 190, 196)); TL.trect(front, 3, 5, 6, 6, (150, 152, 158))
    TL.trect(front, 10, 6, 11, 10, (120, 80, 44)); TL.trect(front, 9, 5, 12, 6, (170, 174, 180))
    return T(side, top, front)


@cube("Furnace")
def _c():
    side = _stone("8A8A8A", "furnace_side")
    top = _stone("909090", "furnace_top")
    for y in range(16):
        for x in range(16):
            if x in (1, 14) or y in (1, 14):
                top[y, x] = side[y, x] * 0.75
    TL.trect(top, 4, 4, 11, 11, (110, 110, 110))
    TL.trect(top, 5, 5, 10, 10, (130, 130, 130))
    front = side.copy()
    TL.trect(front, 0, 0, 15, 0, (90, 90, 90))
    TL.trect(front, 2, 3, 13, 4, (60, 60, 62))
    TL.trect(front, 3, 6, 12, 13, (28, 28, 30))
    TL.trect(front, 4, 7, 11, 12, (48, 44, 42))
    # flame
    flame = [(6, 12, (255, 150, 30)), (9, 12, (255, 150, 30)), (7, 11, (255, 196, 60)), (8, 11, (255, 196, 60)),
             (7, 10, (255, 230, 120)), (8, 10, (255, 170, 40)), (6, 10, (230, 100, 20)), (9, 10, (230, 100, 20))]
    for x, y, c in flame:
        TL.tpx(front, x, y, c)
    TL.trect(front, 1, 1, 14, 1, (140, 140, 140))
    return T(side, top, front)


@cube("Blast Furnace")
def _c():
    side = _smooth("6A6A70", "bf_side")
    for y in range(16):
        for x in range(16):
            if x in (0, 15) or y in (0, 15):
                side[y, x] = side[y, x] * 0.7
            elif (y in (2, 13)) and x % 3 != 0:
                side[y, x] = side[y, x] * 0.82
    top = _smooth("5A5A60", "bf_top")
    for i in range(3, 12):
        top[3, i] = (48, 48, 52); top[12, i] = (48, 48, 52); top[i, 3] = (48, 48, 52); top[i, 12] = (48, 48, 52)
    front = _stone("77777D", "bf_front")
    TL.trect(front, 1, 1, 14, 14, (86, 86, 92))
    TL.trect(front, 2, 2, 13, 4, (58, 58, 62))
    TL.trect(front, 3, 6, 12, 13, (26, 26, 28))
    TL.trect(front, 4, 9, 11, 12, (255, 170, 40))
    TL.trect(front, 5, 10, 10, 12, (255, 230, 120))
    TL.trect(front, 6, 8, 9, 8, (255, 120, 24))
    return T(side, top, front)


@cube("Smoker")
def _c():
    side = _planks_tile("8A6A48", "smoke_side")
    top = _stone("707070", "smoke_top")
    TL.trect(top, 2, 2, 13, 13, (58, 58, 60))
    TL.trect(top, 4, 4, 11, 11, (40, 40, 42))
    front = _stone("777777", "smoke_front")
    TL.trect(front, 0, 0, 15, 5, (108, 80, 52))
    TL.trect(front, 1, 1, 14, 4, (138, 102, 66))
    TL.trect(front, 3, 7, 12, 13, (28, 28, 30))
    TL.trect(front, 5, 9, 10, 12, (255, 180, 60))
    TL.trect(front, 6, 10, 9, 12, (255, 236, 140))
    TL.tpx(front, 7, 8, (255, 140, 38)); TL.tpx(front, 8, 8, (255, 140, 38))
    return T(side, top, front)


@cube("Barrel")
def _c():
    side = _planks_tile("8E6A3E", "barrel_side")
    for x in range(16):
        if x % 5 in (0,):
            for y in range(16):
                side[y, x] = side[y, x] * 0.78
    for y in (1, 14):
        for x in range(16):
            side[y, x] = side[y, x] * 0.7
    top = _planks_tile("9A7444", "barrel_top")
    for i in range(16):
        top[0, i] = top[0, i] * 0.65; top[15, i] = top[15, i] * 0.65
        top[i, 0] = top[i, 0] * 0.72; top[i, 15] = top[i, 15] * 0.72
    TL.trect(top, 2, 2, 13, 13, (112, 82, 46))
    for i in range(4, 12):
        top[i, 7] = (92, 66, 36); top[i, 8] = (112, 82, 46)
    return T(side, top)


@cube("Cartography Table")
def _c():
    side = _planks_tile("8E6E48", "carto_side")
    for y in range(16):
        for x in range(16):
            if x % 4 == 3:
                side[y, x] = side[y, x] * 0.72
    front = side.copy()
    TL.trect(front, 2, 3, 13, 12, (226, 212, 168))
    TL.trect(front, 3, 4, 12, 11, (206, 190, 142))
    TL.trect(front, 5, 6, 8, 9, (120, 150, 190))
    TL.trect(front, 9, 7, 11, 8, (150, 112, 70))
    top = _planks_tile("96744A", "carto_top")
    TL.trect(top, 2, 2, 13, 13, (222, 208, 164))
    TL.trect(top, 4, 4, 11, 11, (196, 180, 130))
    for i in range(4, 12):
        top[i, 5] = (150, 130, 88) if i % 2 else top[i, 5]
    return T(side, top, front)


@cube("Fletching Table")
def _c():
    side = _planks_tile("A88A5A", "fletch_side")
    top = _planks_tile("B4966A", "fletch_top")
    for y in range(16):
        for x in range(16):
            d = abs(x - 7.5) + abs(y - 7.5)
            if d < 2:
                top[y, x] = (220, 60, 50)
            elif d < 4:
                top[y, x] = (240, 236, 224)
            elif d < 6:
                top[y, x] = (220, 60, 50) if int(d) % 2 else (240, 236, 224)
    front = side.copy()
    TL.trect(front, 0, 0, 15, 2, (130, 100, 62))
    TL.trect(front, 5, 5, 6, 12, (120, 90, 54))
    TL.trect(front, 3, 6, 8, 8, (150, 152, 158)); TL.trect(front, 3, 7, 4, 8, (250, 250, 250))
    TL.trect(front, 4, 5, 5, 5, (220, 220, 224))
    return T(side, top, front)


@cube("Smithing Table")
def _c():
    side = _planks_tile("6E5A48", "smith_side")
    top = _smooth("4A4A50", "smith_top")
    TL.trect(top, 2, 2, 13, 13, (66, 66, 72))
    TL.trect(top, 3, 3, 6, 6, (110, 110, 118))
    TL.trect(top, 9, 9, 12, 12, (110, 110, 118))
    front = _planks_tile("5E4E40", "smith_front")
    TL.trect(front, 1, 1, 14, 14, (70, 58, 48))
    # hammer
    TL.trect(front, 4, 4, 11, 6, (150, 152, 160)); TL.trect(front, 4, 4, 11, 4, (196, 198, 206))
    TL.trect(front, 7, 7, 8, 13, (110, 78, 48))
    # tongs
    TL.trect(front, 11, 8, 12, 12, (110, 110, 118))
    return T(side, top, front)


@cube("Loom")
def _c():
    side = _planks_tile("A88A5A", "loom_side")
    top = _planks_tile("B4966A", "loom_top")
    front = side.copy()
    TL.trect(front, 1, 1, 14, 13, (120, 92, 58))
    for x in range(4, 12, 2):
        for y in range(3, 12):
            front[y, x] = (214, 190, 140) if x % 4 else (170, 190, 210)
    for y in range(3, 12, 3):
        TL.trect(front, 3, y, 12, y, (230, 226, 214))
    TL.trect(top, 2, 2, 13, 3, (120, 92, 58))
    return T(side, top, front)


@cube("Composter")
def _c():
    side = _planks_tile("8A6A42", "compost_side")
    for x in range(16):
        if x % 4 == 0:
            for y in range(16):
                side[y, x] = side[y, x] * 0.72
        if x % 4 == 1:
            for y in range(16):
                side[y, x] = np.clip(side[y, x] * 1.12, 0, 1)
    top = _planks_tile("8A6A42", "compost_top")
    TL.trect(top, 0, 0, 15, 0, (80, 60, 36)); TL.trect(top, 0, 15, 15, 15, (80, 60, 36))
    TL.trect(top, 0, 0, 0, 15, (80, 60, 36)); TL.trect(top, 15, 0, 15, 15, (80, 60, 36))
    TL.trect(top, 3, 3, 12, 12, (48, 36, 24))
    return T(side, top)


@cube("Note Block")
def _c():
    side = _planks_tile("8E6A40", "note_side")
    top = _planks_tile("9A7446", "note_top")
    for y in range(5, 11):
        for x in range(5, 11):
            top[y, x] = (70, 48, 26) if (x in (5, 10) or y in (5, 10)) else (150, 112, 66)
    # little note on front
    TL.trect(side, 6, 4, 7, 10, (48, 32, 16)); TL.trect(side, 6, 3, 10, 5, (48, 32, 16))
    TL.trect(side, 4, 9, 7, 11, (48, 32, 16))
    return T(side, top)


@cube("Jukebox")
def _c():
    side = _planks_tile("6E4C2A", "juke_side")
    top = _planks_tile("5E4024", "juke_top")
    TL.trect(top, 1, 1, 14, 14, (40, 28, 16))
    TL.trect(top, 2, 2, 13, 13, (62, 44, 26))
    TL.trect(top, 5, 5, 10, 10, (28, 20, 12))
    TL.trect(top, 6, 7, 9, 9, (210, 180, 90))
    TL.trect(top, 7, 5, 8, 8, (210, 180, 90))
    for i in range(16):
        side[0, i] = side[0, i] * 0.7; side[15, i] = side[15, i] * 0.7
    return T(side, top)


@cube("Target")
def _c():
    def c3(c):
        return np.array(c, dtype=np.float32) / 255.0
    t = np.empty((16, 16, 3), dtype=np.float32)
    for y in range(16):
        for x in range(16):
            d = max(abs(x - 7.5), abs(y - 7.5))
            if d < 2:
                t[y, x] = c3((220, 60, 50))
            elif d < 4:
                t[y, x] = c3((244, 240, 232))
            elif d < 6:
                t[y, x] = c3((220, 60, 50))
            else:
                t[y, x] = c3((236, 232, 222))
    side = np.empty((16, 16, 3), dtype=np.float32)
    for y in range(16):
        for x in range(16):
            if x < 4 or x > 11:
                side[y, x] = c3((214, 190, 120) if ((y // 2) % 2) else (188, 162, 94))
            elif 4 <= x <= 6:
                side[y, x] = c3((240, 236, 226))
            elif 9 <= x <= 11:
                side[y, x] = c3((220, 60, 50))
            else:
                side[y, x] = c3((230, 226, 216) if ((y // 2) % 2) else (204, 198, 186))
    return T(side, t)


@cube("TNT")
def _c():
    side = _fill(_flat("C0392B", "fine", "tnt"), 0, 0, 15, 15, (190, 56, 40))
    for x in range(16):
        for y in (0, 1, 14, 15):
            TL.tpx(side, x, y, (150, 42, 30))
    TL.trect(side, 0, 5, 15, 10, (238, 232, 220))
    # TNT letters
    dark = (38, 34, 34)
    let = {
        "T": ["###", ".#.", ".#.", ".#."],
        "N": ["#.#", "###", "###", "#.#"],
    }
    x = 2
    for ch in "TNT":
        rows = let[ch]
        for ry, row in enumerate(rows):
            for rx, c in enumerate(row):
                if c == "#":
                    TL.tpx(side, x + rx, 6 + ry, dark)
        x += 4
    top = _flat("B03428", "fine", "tnt_top")
    TL.trect(top, 2, 2, 13, 13, (200, 58, 42))
    TL.trect(top, 5, 5, 10, 10, (52, 44, 42))
    TL.trect(top, 6, 6, 9, 9, (190, 180, 160))
    TL.trect(top, 7, 7, 8, 8, (70, 60, 56))
    return T(side, top)


@cube("Dispenser")
def _c():
    side = _cobble("777777", seed="disp")
    top = _stone("7F7F7F", "disp_top")
    front = side.copy()
    TL.trect(front, 2, 2, 13, 13, (60, 60, 62))
    TL.trect(front, 3, 3, 12, 12, (34, 34, 36))
    TL.trect(front, 6, 5, 9, 10, (170, 170, 176))
    TL.trect(front, 5, 4, 10, 5, (210, 210, 216))
    TL.trect(front, 7, 6, 8, 8, (120, 120, 126))
    return T(side, top, front)


@cube("Dropper")
def _c():
    side = _cobble("777777", seed="drop")
    top = _stone("7F7F7F", "drop_top")
    front = side.copy()
    TL.trect(front, 2, 2, 13, 13, (60, 60, 62))
    TL.trect(front, 3, 3, 12, 12, (34, 34, 36))
    TL.trect(front, 5, 5, 10, 10, (150, 150, 156))
    TL.trect(front, 6, 6, 9, 9, (90, 90, 96))
    TL.trect(front, 7, 7, 8, 8, (40, 40, 44))
    return T(side, top, front)


@cube("Observer")
def _c():
    side = _smooth("4A4A52", "obs_side")
    top = _smooth("3E3E46", "obs_top")
    front = _smooth("484850", "obs_front")
    TL.trect(front, 2, 3, 13, 12, (28, 28, 32))
    TL.trect(front, 3, 4, 12, 11, (64, 64, 72))
    # eye/arrow
    TL.trect(front, 5, 6, 8, 9, (200, 60, 50))
    TL.trect(front, 8, 7, 11, 8, (200, 60, 50))
    TL.trect(front, 6, 7, 7, 8, (255, 170, 150))
    # redstone dots on top
    TL.trect(top, 3, 3, 5, 5, (200, 40, 30)); TL.trect(top, 10, 3, 12, 5, (200, 40, 30))
    TL.trect(top, 3, 10, 5, 12, (200, 40, 30)); TL.trect(top, 10, 10, 12, 12, (200, 40, 30))
    return T(side, top, front)


@cube("Piston")
def _c():
    side = _planks_tile("A08050", "piston_side")
    top = _cobble("777777", seed="piston_top")
    TL.trect(top, 3, 3, 12, 12, (150, 150, 156))
    front = _planks_tile("8E7044", "piston_front")
    TL.trect(front, 0, 0, 15, 1, (120, 96, 60))
    TL.trect(front, 0, 14, 15, 15, (120, 96, 60))
    TL.trect(front, 3, 5, 12, 10, (188, 188, 194))
    TL.trect(front, 4, 6, 11, 9, (150, 150, 156))
    return T(side, top, front)


@cube("Sticky Piston")
def _c():
    side = _planks_tile("A08050", "piston_side")
    top = _cobble("777777", seed="piston_top")
    TL.trect(top, 3, 3, 12, 12, (150, 150, 156))
    front = _planks_tile("8E7044", "piston_front")
    TL.trect(front, 0, 0, 15, 1, (120, 96, 60))
    TL.trect(front, 0, 14, 15, 15, (120, 96, 60))
    TL.trect(front, 2, 4, 13, 11, (110, 180, 70))
    TL.trect(front, 3, 5, 12, 10, (140, 208, 96))
    TL.trect(front, 4, 6, 11, 9, (96, 164, 60))
    return T(side, top, front)


@cube("Redstone Lamp")
def _c():
    side = _flat("7A5228", "rlampside")
    for i in range(16):
        side[0, i] = (60, 40, 20); side[15, i] = (60, 40, 20); side[i, 0] = (60, 40, 20); side[i, 15] = (60, 40, 20)
    core = _flat("E89A44", "rlampt")
    TL.trect(core, 2, 2, 13, 13, (255, 196, 100))
    TL.trect(core, 3, 3, 12, 12, (255, 226, 150))
    for i in range(16):
        core[0, i] = (90, 60, 30); core[15, i] = (90, 60, 30); core[i, 0] = (90, 60, 30); core[i, 15] = (90, 60, 30)
    TL.trect(core, 4, 4, 11, 11, (255, 236, 176))
    return T(side, core)


@cube("Respawn Anchor")
def _c():
    side = _smooth("2A2430", "anchor_side")
    for i in range(16):
        side[0, i] = (18, 14, 22); side[15, i] = (18, 14, 22); side[i, 0] = (18, 14, 22); side[i, 15] = (18, 14, 22)
    for y in range(16):
        for x in range(16):
            if x in (3, 12) or y in (3, 12):
                side[y, x] = (90, 50, 140) if (x + y) % 3 else (140, 90, 210)
    top = _smooth("2A2430", "anchor_top")
    TL.trect(top, 2, 2, 13, 13, (30, 20, 40))
    TL.trect(top, 5, 5, 10, 10, (140, 80, 220))
    TL.trect(top, 6, 6, 9, 9, (210, 160, 255))
    TL.trect(top, 7, 7, 8, 8, (255, 230, 255))
    return T(side, top)


@cube("Lodestone")
def _c():
    side = _cobble("8A8A90", seed="lode_side")
    top = _smooth("A8A8B0", "lode_top")
    for i in range(16):
        top[0, i] = (90, 90, 96); top[15, i] = (90, 90, 96); top[i, 0] = (90, 90, 96); top[i, 15] = (90, 90, 96)
    TL.trect(top, 5, 5, 10, 10, (120, 120, 128))
    TL.trect(top, 6, 6, 9, 9, (160, 160, 168))
    TL.trect(top, 7, 7, 8, 8, (220, 220, 228))
    return T(side, top)


@cube("Heavy Core")
def _c():
    t = TL.flat(hexc("3A4E5A"), "heavycore")
    for i in range(16):
        t[0, i] = (80, 110, 124); t[15, i] = (24, 34, 40); t[i, 0] = (66, 92, 104); t[i, 15] = (24, 34, 40)
    TL.trect(t, 3, 3, 12, 12, (58, 84, 96))
    TL.trect(t, 5, 5, 10, 10, (110, 150, 164))
    TL.trect(t, 6, 6, 9, 9, (186, 226, 232))
    TL.trect(t, 7, 7, 8, 8, (244, 255, 255))
    return D(t)


@cube("Trial Spawner")
def _c():
    side = _smooth("2E3A3E", "trial_side")
    for i in range(16):
        side[0, i] = (70, 130, 130); side[15, i] = (20, 26, 30); side[i, 0] = (58, 110, 112); side[i, 15] = (20, 26, 30)
    for (x, y) in [(3, 3), (6, 3), (9, 3), (12, 3), (3, 7), (12, 7), (3, 12), (6, 12), (9, 12), (12, 12)]:
        TL.trect(side, x, y, x + 1, y + 1, (230, 150, 40))
    TL.trect(side, 5, 6, 10, 10, (20, 26, 30))
    TL.trect(side, 6, 7, 9, 9, (60, 160, 150))
    top = _smooth("2E3A3E", "trial_top")
    TL.trect(top, 3, 3, 12, 12, (20, 26, 30))
    TL.trect(top, 5, 5, 10, 10, (60, 160, 150))
    TL.trect(top, 6, 6, 9, 9, (240, 180, 60))
    return T(side, top)


@cube("Vault")
def _c():
    side = _smooth("3A4448", "vault_side")
    for i in range(16):
        side[0, i] = (120, 140, 146); side[15, i] = (20, 26, 30); side[i, 0] = (100, 120, 124); side[i, 15] = (20, 26, 30)
    front = _smooth("46545A", "vault_front")
    TL.trect(front, 2, 2, 13, 13, (24, 30, 34))
    TL.trect(front, 3, 3, 12, 12, (70, 86, 92))
    TL.trect(front, 6, 6, 9, 11, (26, 30, 34))
    TL.trect(front, 7, 5, 8, 9, (240, 190, 60))
    TL.trect(front, 7, 10, 8, 10, (255, 236, 150))
    top = _smooth("3A4448", "vault_top")
    TL.trect(top, 4, 4, 11, 11, (240, 190, 60))
    TL.trect(top, 5, 5, 10, 10, (200, 150, 40))
    TL.trect(top, 6, 6, 9, 9, (255, 226, 130))
    return T(side, top, front)


@cube("Monster Spawner")
def _c():
    t = np.empty((16, 16, 3), dtype=np.float32)
    base = np.array((30, 34, 44), dtype=np.float32) / 255.0
    bar = np.array((44, 70, 92), dtype=np.float32) / 255.0
    hi = np.array((86, 122, 150), dtype=np.float32) / 255.0
    for y in range(16):
        for x in range(16):
            if x in (1, 2, 13, 14) or y in (1, 2, 13, 14):
                t[y, x] = hi if (x + y) % 3 == 0 else bar
            elif x % 4 == 0 or y % 4 == 0:
                t[y, x] = bar
            else:
                t[y, x] = base
    # tiny flame inside
    TL.trect(t, 6, 7, 9, 11, (60, 150, 130))
    TL.trect(t, 7, 8, 8, 10, (120, 220, 190))
    TL.tpx(t, 7, 6, (240, 190, 70)); TL.tpx(t, 8, 6, (240, 190, 70))
    return D(t)


@cube("End Portal Frame")
def _c():
    side = _flat("3E6A52", "epf_side")
    for i in range(16):
        side[0, i] = (214, 220, 170); side[i, 0] = (190, 198, 150); side[15, i] = (30, 52, 40); side[i, 15] = (30, 52, 40)
    for y in range(2, 14, 2):
        for x in range(2, 14):
            if (x + y) % 4 == 0:
                TL.tpx(side, x, y, (200, 210, 160))
    top = _smooth("C8CE9E", "epf_top")
    for i in range(16):
        top[0, i] = (110, 130, 94); top[15, i] = (110, 130, 94); top[i, 0] = (110, 130, 94); top[i, 15] = (110, 130, 94)
    TL.trect(top, 4, 4, 11, 11, (70, 90, 66))
    TL.trect(top, 5, 5, 10, 10, (30, 48, 40))
    return T(side, top)


@cube("Enchanting Table")
def _c():
    side = _flat("1A1228", "etable_side")
    for i in range(16):
        side[0, i] = (60, 30, 80); side[15, i] = (12, 8, 18); side[i, 0] = (48, 24, 66); side[i, 15] = (12, 8, 18)
    # diamond pattern
    for (x, y) in [(3, 5), (4, 5), (3, 6), (12, 5), (11, 5), (12, 6), (3, 11), (4, 10), (12, 11), (11, 10)]:
        TL.tpx(side, x, y, (150, 60, 210))
    top = _flat("A83030", "etable_top")
    TL.trect(top, 1, 1, 14, 14, (170, 46, 46))
    TL.trect(top, 2, 2, 13, 13, (140, 36, 36))
    for (x, y) in [(3, 3), (12, 3), (3, 12), (12, 12)]:
        TL.trect(top, x, y, x, y, (250, 220, 120))
    TL.trect(top, 7, 7, 8, 8, (250, 220, 120))
    return T(side, top)


@cube("End Stone Bricks")
def _c():
    return D(_sbricks("DBDEA0", seed="endb"))


@cube("Beehive")
def _c():
    side = _planks_tile("C8A058", "bee_side")
    for y in range(16):
        for x in range(16):
            if y % 4 == 3:
                side[y, x] = side[y, x] * 0.75
            if (x + (y // 4) * 2) % 6 == 0 and y % 4 == 1:
                side[y, x] = side[y, x] * 0.82
    top = _planks_tile("D0A860", "bee_top")
    TL.trect(top, 4, 4, 11, 11, (60, 40, 20))
    TL.trect(top, 5, 5, 10, 10, (240, 196, 70))
    TL.trect(top, 6, 6, 9, 9, (60, 40, 20))
    front = side.copy()
    TL.trect(front, 5, 6, 10, 13, (44, 30, 16))
    TL.trect(front, 6, 7, 9, 12, (90, 60, 30))
    return T(side, top, front)


@cube("Bee Nest")
def _c():
    side = _planks_tile("B89A54", "nest_side")
    top = _planks_tile("C8A860", "nest_top")
    TL.trect(top, 3, 3, 12, 12, (210, 160, 60))
    TL.trect(top, 5, 5, 10, 10, (240, 196, 70))
    TL.trect(top, 6, 6, 9, 9, (60, 40, 20))
    front = side.copy()
    TL.trect(front, 5, 6, 10, 13, (44, 30, 16))
    TL.trect(front, 6, 7, 9, 12, (244, 200, 80))
    return T(side, top, front)


@cube("Creaking Heart")
def _c():
    side = _flat("4A3A2A", "creak_side")
    for x in range(16):
        for y in range(16):
            if (x * 3 + y) % 7 == 0 or x % 4 == 0:
                side[y, x] = (74, 58, 42) if (x + y) % 2 else (50, 40, 30)
    TL.trect(side, 5, 5, 10, 10, (90, 60, 30))
    TL.trect(side, 6, 6, 9, 9, (240, 140, 40))
    TL.trect(side, 7, 7, 8, 8, (255, 220, 120))
    top = _flat("4A3A2A", "creak_top")
    for y in range(16):
        for x in range(16):
            if x % 4 == 0:
                top[y, x] = (76, 60, 44)
    TL.trect(top, 5, 5, 10, 10, (240, 140, 40))
    TL.trect(top, 6, 6, 9, 9, (255, 220, 130))
    return T(side, top)


# ---------------------------------------------------------------------------
# Admin / technical blocks + misc cubes
# ---------------------------------------------------------------------------
def _admin(name, frame, body, accent, symbol=None, seed=None):
    def fn():
        t = _smooth(body, "admin_" + (seed or name))
        for i in range(16):
            t[0, i] = frame; t[15, i] = mul(frame, 0.7); t[i, 0] = mix(frame, body, 0.3); t[i, 15] = mul(frame, 0.7)
            t[1, i] = mix(frame, body, 0.55) if i % 2 == 0 else t[1, i]
        TL.trect(t, 1, 1, 14, 14, body)
        TL.trect(t, 1, 1, 14, 1, mix(frame, body, 0.6))
        TL.trect(t, 1, 14, 14, 14, mix(frame, (0, 0, 0), 0.45))
        TL.trect(t, 1, 1, 1, 14, mix(frame, body, 0.5))
        TL.trect(t, 14, 1, 14, 14, mix(frame, (0, 0, 0), 0.4))
        if symbol:
            for (x, y) in symbol:
                TL.tpx(t, x, y, accent)
        return D(t)
    return fn


cube("Structure Block")(_admin("Structure Block", (120, 104, 140), (92, 86, 110), (220, 206, 240),
                               [(7, 4), (8, 4), (6, 5), (9, 5), (5, 6), (10, 6), (7, 7), (8, 7), (7, 8), (8, 8), (5, 9), (10, 9), (6, 10), (9, 10), (7, 11), (8, 11)]))
cube("Test Block")(_admin("Test Block", (150, 120, 70), (206, 190, 150), (250, 220, 90),
                          [(4, 4), (11, 4), (4, 11), (11, 11), (7, 7), (8, 8), (7, 8), (8, 7)]))
cube("Test Instance Block")(_admin("Test Instance Block", (70, 100, 140), (120, 160, 196), (230, 244, 255),
                                   [(5, 5), (6, 5), (5, 6), (10, 5), (9, 5), (10, 6), (5, 10), (6, 10), (5, 9), (10, 10), (9, 10), (10, 9), (7, 7), (8, 8), (7, 8), (8, 7)]))
cube("Jigsaw Block")(_admin("Jigsaw Block", (80, 60, 110), (50, 44, 70), (230, 130, 50),
                            [(4, 4), (5, 4), (6, 4), (10, 4), (11, 4), (12, 4), (6, 5), (10, 5), (7, 6), (9, 6), (7, 8), (8, 8), (9, 8), (6, 9), (10, 9), (6, 10), (7, 10), (8, 10), (9, 10), (10, 10)]))
cube("Command Block")(_admin("Command Block", (120, 80, 40), (182, 124, 72), (250, 226, 160),
                             [(5, 5), (6, 5), (7, 5), (8, 5), (9, 5), (10, 5), (5, 6), (5, 7), (6, 8), (7, 9), (5, 10), (5, 11), (10, 7), (9, 8), (8, 9), (10, 10), (9, 11)]))
cube("Chain Command Block")(_admin("Chain Command Block", (60, 110, 76), (96, 160, 110), (214, 250, 210),
                                   [(5, 5), (10, 5), (5, 10), (10, 10), (7, 7), (8, 8), (7, 8), (8, 7), (6, 6), (9, 9), (6, 9), (9, 6)]))
cube("Repeating Command Block")(_admin("Repeating Command Block", (110, 66, 120), (154, 100, 172), (246, 204, 250),
                                       [(5, 5), (10, 5), (10, 10), (5, 10), (7, 7), (8, 7), (7, 8), (8, 8), (3, 7), (12, 8), (7, 3), (8, 12)]))
cube("Barrier")(_admin("Barrier", (190, 40, 36), (176, 34, 32), (250, 80, 70),
                       [(5, 5), (6, 6), (7, 7), (8, 8), (9, 9), (10, 10), (5, 10), (6, 9), (7, 8), (9, 6), (10, 5), (5, 4), (4, 5), (10, 4), (11, 5), (5, 11), (4, 10), (10, 11), (11, 10)]))
cube("Light")(_admin("Light", (200, 190, 140), (226, 220, 190), (255, 252, 230),
                     [(4, 7), (4, 8), (5, 7), (5, 8), (6, 7), (6, 8), (10, 7), (10, 8), (11, 7), (11, 8), (12, 7), (12, 8), (7, 4), (8, 4), (7, 5), (8, 5), (7, 10), (8, 10), (7, 11), (8, 11)]))
cube("Allow")(_admin("Allow", (40, 120, 60), (70, 160, 86), (190, 250, 200),
                     [(7, 5), (8, 5), (7, 6), (8, 6), (5, 8), (10, 8), (6, 9), (9, 9), (7, 10), (8, 10)]))
cube("Deny")(_admin("Deny", (150, 40, 40), (186, 60, 56), (255, 190, 180),
                    [(5, 5), (10, 5), (6, 6), (9, 6), (7, 7), (8, 8), (7, 8), (8, 7), (6, 9), (9, 9), (5, 10), (10, 10)]))
cube("Border")(_admin("Border", (80, 100, 150), (120, 140, 190), (170, 200, 250),
                      [(7, 4), (8, 4), (4, 7), (4, 8), (11, 7), (11, 8), (7, 11), (8, 11), (7, 7), (8, 8), (7, 8), (8, 7)]))


@cube("Copper Golem Statue")
def _c():
    pal = COPPER_PAL["Exposed "]
    return T(TL.metal_block(pal), TL.metal_block(COPPER_PAL[""]))


@cube("Chiseled Tuff Bricks")
def _c():
    return D(_sbricks("696B5C", chiseled=True, seed="ctuffb", f=(0.5, 0.74, 1.0, 1.12, 1.3)))


# ---------------------------------------------------------------------------
# Derived slab / stairs / wall
# ---------------------------------------------------------------------------
_SHAPES = {"Slab": iso.SLAB, "Stairs": iso.STAIRS, "Wall": iso.WALL}

# singular material name used by derived items -> registered cube/base name
_ALIAS_BASES = {
    "Brick": "Bricks",
    "Cinnabar Brick": "Cinnabar Bricks",
    "Deepslate Brick": "Deepslate Bricks",
    "Deepslate Tile": "Deepslate Tiles",
    "End Stone Brick": "End Stone Bricks",
    "Mossy Stone Brick": "Mossy Stone Bricks",
    "Mud Brick": "Mud Bricks",
    "Nether Brick": "Nether Bricks",
    "Polished Blackstone Brick": "Polished Blackstone Bricks",
    "Prismarine Brick": "Prismarine Bricks",
    "Red Nether Brick": "Red Nether Bricks",
    "Resin Brick": "Resin Bricks",
    "Stone Brick": "Stone Bricks",
    "Sulfur Brick": "Sulfur Bricks",
    "Tuff Brick": "Tuff Bricks",
    "Smooth Quartz": "Smooth Quartz Block",
    "Purpur": "Purpur Block",
    "Quartz": "Block of Quartz",
}
for _a, _b in _ALIAS_BASES.items():
    ALIASES.setdefault(_a, _b)


def derived_sprite(name):
    for suf, shape in _SHAPES.items():
        if name.endswith(" " + suf):
            base = name[: -len(suf) - 1]
            tiles = base_tiles(base)
            if tiles is None:
                return None
            return iso.render_iso(shape, tiles)
    return None


def cube_sprite(name):
    if name not in CUBES and name in ALIASES:
        name = ALIASES[name]
    fn = CUBES.get(name)
    if fn is None:
        return None
    return iso.render_iso(iso.CUBE, fn())
