"""Item families: woods, colour-dyed items, copper states, spawn eggs, education."""
import numpy as np

from .core import (hexc, mix, mul, lighten, darken, two, P, DYE_COLORS, DYE_NAMES, METALS,
                   WOODS, WOOD_PRETTY, PRETTY_TO_DYE, PRETTY_TO_WOOD, flip_v, rgb01)
from . import tiles as TL
from . import iso
from . import blockdefs as BD
from . import glyphs_common as G

D = BD.D
T = iso.T
ITEMS = {}          # name -> callable() -> sprite


def register(name, fn):
    ITEMS[name] = fn


# ===========================================================================
# WOODS
# ===========================================================================
DYE_PRIMARY = DYE_COLORS

OVERWORLD = ["oak", "spruce", "birch", "jungle", "acacia", "dark_oak",
             "mangrove", "cherry", "pale_oak", "poplar"]
NETHER = ["crimson", "warped"]
ALL_WOODS = OVERWORLD + NETHER + ["bamboo"]

SAPLING_SHAPE = {
    "oak": "round", "spruce": "cone", "birch": "tall", "jungle": "tall",
    "acacia": "flat", "dark_oak": "wide", "mangrove": "arch", "cherry": "round",
    "pale_oak": "wide", "poplar": "tall",
}


def _tiles_planks(w):
    return TL.planks(hexc(WOODS[w][0]), "pl_" + w)


def _tiles_log(w):
    planks, bark = WOODS[w][0], WOODS[w][1]
    return T(TL.log_side(hexc(bark), "ls_" + w), TL.log_top(hexc(bark), hexc(planks), "lt_" + w))


def _tiles_wood(w):
    bark = WOODS[w][1]
    side = TL.log_side(hexc(bark), "ls_" + w)
    return D(TL.log_side(hexc(bark), "lw_" + w))


def _tiles_stripped_log(w):
    planks = WOODS[w][0]
    side = TL.stripped_side(hexc(planks), "sl_" + w)
    top = TL.log_top(hexc(planks), hexc(planks), "slt_" + w)
    return T(side, top)


def _tiles_stripped_wood(w):
    return D(TL.stripped_side(hexc(WOODS[w][0]), "sw_" + w))


def _tiles_leaves(w, col=None):
    c = hexc(col or WOODS[w][2])
    return D(TL.leaves(c, "lv_" + w + (col or ""), holes=True))


def _tiles_nylium(w):
    planks, bark, leaves = WOODS[w][0], WOODS[w][1], WOODS[w][2]
    top = TL.grass_top(hexc(leaves), "ny_" + w)
    nether = TL.netherrack(hexc("5A2424"), "nyr_" + w)
    side = TL.dirt_topped(nether, hexc(leaves), "nys_" + w, depth=(3, 6))
    return T(side, top)


def _shelf_front(w):
    planks = WOODS[w][0]
    f = TL.planks(hexc(planks), "shf_" + w)
    p = [np.array(c, dtype=np.float32) / 255.0 for c in TL.ramp(hexc(planks))]
    for x in range(16):
        f[4, x] = p[3]
        f[5, x] = p[0]
        f[10, x] = p[0]
        f[11, x] = p[1]
    for y in range(6, 10):
        for x in range(16):
            f[y, x] = p[0] * 0.9
    books = [(1, (176, 56, 48)), (3, (62, 108, 168)), (5, (214, 178, 72)),
             (7, (86, 142, 72)), (9, (150, 88, 160)), (11, (208, 120, 60)), (13, (48, 48, 56))]
    for x, col in books:
        c = np.array(col, dtype=np.float32) / 255.0
        f[6, x] = c * 1.15
        f[7, x] = c
        f[8, x] = c
        f[9, x] = c * 0.8
        f[6, x + 1] = c * 0.95
        f[7, x + 1] = c * 0.85
        f[8, x + 1] = c * 0.9
        f[9, x + 1] = c * 0.7
    # a little vase / item on the right
    f[7, 15] = np.array((230, 220, 190), dtype=np.float32) / 255.0
    f[8, 15] = np.array((190, 180, 150), dtype=np.float32) / 255.0
    return f


def _shelf_tiles(w):
    pl = _tiles_planks(w)
    front = _shelf_front(w)
    return T(pl, front=front)


def _register_wood_cubes():
    for w in ALL_WOODS:
        pretty = WOOD_PRETTY[w]
        planks_fn = (lambda w=w: D(_tiles_planks(w)))
        BD.register_base(pretty + " Planks", planks_fn)
        BD.CUBES.setdefault(pretty + " Planks", planks_fn)
        BD.ALIASES.setdefault(pretty, pretty + " Planks")
        if w in OVERWORLD:
            for suffix, fn in ((" Log", lambda w=w: _tiles_log(w)),
                               (" Wood", lambda w=w: _tiles_wood(w))):
                BD.register_base(pretty + suffix, (lambda f=fn: f()))
                BD.CUBES.setdefault(pretty + suffix, (lambda f=fn: f()))
            for name, fn in (("Stripped " + pretty + " Log", lambda w=w: _tiles_stripped_log(w)),
                             ("Stripped " + pretty + " Wood", lambda w=w: _tiles_stripped_wood(w))):
                BD.register_base(name, (lambda f=fn: f()))
                BD.CUBES.setdefault(name, (lambda f=fn: f()))
            BD.register_base(pretty + " Leaves", (lambda w=w: _tiles_leaves(w)))
            BD.CUBES.setdefault(pretty + " Leaves", (lambda w=w: _tiles_leaves(w)))
        elif w in NETHER:
            for suffix, fn in ((" Stem", lambda w=w: _tiles_log(w)),
                               (" Hyphae", lambda w=w: _tiles_wood(w))):
                BD.register_base(pretty + suffix, (lambda f=fn: f()))
                BD.CUBES.setdefault(pretty + suffix, (lambda f=fn: f()))
            for name, fn in (("Stripped " + pretty + " Stem", lambda w=w: _tiles_stripped_log(w)),
                             ("Stripped " + pretty + " Hyphae", lambda w=w: _tiles_stripped_wood(w))):
                BD.register_base(name, (lambda f=fn: f()))
                BD.CUBES.setdefault(name, (lambda f=fn: f()))
            BD.register_base(pretty + " Nylium", (lambda w=w: _tiles_nylium(w)))
            BD.CUBES.setdefault(pretty + " Nylium", (lambda w=w: _tiles_nylium(w)))


def _leaf_cube(name, col, seed):
    t = D(TL.leaves(hexc(col), seed, holes=True))
    BD.register_base(name, lambda t=t: t)
    BD.CUBES.setdefault(name, lambda t=t: t)


def _flowering_leaves(name, base, blossom, seed):
    t = TL.leaves(hexc(base), seed, holes=True)
    p = TL.ramp(hexc(blossom))
    rng = TL.rng_of(seed + "_fl")
    for _ in range(14):
        x, y = int(rng.randint(0, 16)), int(rng.randint(0, 16))
        t[y, x] = p[3]
        if rng.rand() < 0.7:
            t[(y + 1) % 16, x] = p[4]
        if rng.rand() < 0.5:
            t[y, (x + 1) % 16] = p[2]
    tt = D(t)
    BD.register_base(name, lambda: tt)
    BD.CUBES.setdefault(name, lambda: tt)


def _simple_cube(name, tile_fn, base=True):
    def fn():
        return D(tile_fn())
    if base:
        BD.register_base(name, fn)
    BD.CUBES.setdefault(name, fn)


def _mushroom_block(col, spot, seed, spots=True):
    t = TL.flat(hexc(col), seed, style="fine")
    p = TL.ramp(hexc(spot))
    rng = TL.rng_of(seed)
    pat = [(2, 2), (9, 1), (5, 6), (12, 6), (1, 10), (8, 11), (13, 12), (4, 13)]
    for (x, y) in pat:
        for (dx, dy) in ((0, 0), (1, 0), (0, 1), (1, 1)):
            if dx and dy and rng.rand() < 0.35:
                continue
            xx, yy = (x + dx) % 16, (y + dy) % 16
            t[yy, xx] = p[3] if (dx + dy) % 3 else p[4]
    return t


def _mangrove_roots_tile(muddy=False):
    if muddy:
        t = TL.blotch(hexc("5A4030"), "mudroot", n=14)
    else:
        t = TL.blotch(hexc("6A4A30"), "mangroot", n=12)
    p = TL.ramp(hexc("8A6A44") if not muddy else hexc("7A5A3A"))
    rng = TL.rng_of("mangroot2")
    for _ in range(9):
        x, y = int(rng.randint(0, 10)), int(rng.randint(0, 10))
        for k in range(int(rng.randint(4, 8))):
            if 0 <= x < 16 and 0 <= y < 16:
                t[y, x] = p[3] if k % 2 else p[1]
            y += 1
            x += int(rng.randint(-1, 2)) if (k % 3 == 0) else 0
    return t


def _wart_block_tile(col, seed):
    t = TL.flat(hexc(col), seed, style="fine")
    p = TL.ramp(hexc(col), (0.5, 0.72, 1.0, 1.2, 1.45))
    rng = TL.rng_of(seed)
    for _ in range(22):
        x, y = int(rng.randint(0, 16)), int(rng.randint(0, 16))
        c = p[3] if rng.rand() < 0.5 else p[1]
        t[y, x] = c
        if rng.rand() < 0.5:
            t[y, (x + 1) % 16] = p[4] if rng.rand() < 0.4 else c
    return t


def _register_extra_wood_cubes():
    _leaf_cube("Azalea Leaves", "5E8E3A", "azalea_lv")
    _flowering_leaves("Flowering Azalea Leaves", "5E8E3A", "E890B0", "azalea_lv")
    _leaf_cube("Orange Poplar Leaves", "E08A2A", "poplar_o")
    _leaf_cube("Red Poplar Leaves", "C8402E", "poplar_r")
    _leaf_cube("Yellow Poplar Leaves", "E0C03A", "poplar_y")
    _simple_cube("Nether Wart Block", lambda: _wart_block_tile("8A1A1A", "wartb"))
    _simple_cube("Warped Wart Block", lambda: _wart_block_tile("1A7A7A", "wwartb"))
    _simple_cube("Red Mushroom Block", lambda: _mushroom_block("B03028", "E8E0D8", "redshroom"))
    _simple_cube("Brown Mushroom Block", lambda: _mushroom_block("94663C", "C8A47A", "brownshroom"))
    _simple_cube("Mushroom Stem", lambda: TL.flat_smooth(hexc("D8D0C0"), "mstem", f=(0.7, 0.86, 1.0, 1.06, 1.12)))
    _simple_cube("Mangrove Roots", lambda: _mangrove_roots_tile(False))
    _simple_cube("Muddy Mangrove Roots", lambda: _mangrove_roots_tile(True))


def _wood_items():
    for w in OVERWORLD:
        pretty = WOOD_PRETTY[w]
        planks, bark, leaves, sap_leaf = WOODS[w]
        B = BD.blockdefs_base if False else None
        pl_tiles = _tiles_planks(w)
        pl_t = T(pl_tiles)
        wood_pal = two(planks, bark)
        # slabs / stairs are derived via ALIASES; fences / gates / buttons etc:
        register(pretty + " Button", (lambda t=pl_t: G.button_plate(t, "button")))
        register(pretty + " Pressure Plate", (lambda t=pl_t: G.button_plate(t, "plate")))
        door_pal = two(planks, planks, g="#CFE8F0", G="#F4FCFF")
        register(pretty + " Door", (lambda p=door_pal: G.door(p)))
        register(pretty + " Trapdoor", (lambda p=wood_pal: G.trapdoor(p)))
        register(pretty + " Sign", (lambda p=wood_pal: G.sign(p)))
        register(pretty + " Hanging Sign", (lambda p=wood_pal: G.hanging_sign(p)))
        register(pretty + " Fence", (lambda p=wood_pal: G.fence(p)))
        register(pretty + " Fence Gate", (lambda p=wood_pal: G.fence(p, gate=True)))
        register(pretty + " Shelf", (lambda w=w: G.shelf(_shelf_draw(w))))
        register(pretty + " Boat", (lambda p=wood_pal: G.boat(p)))
        register(pretty + " Boat with Chest", (lambda p=wood_pal: G.boat(p, chest=True)))
        register(pretty + " Sapling", (lambda w=w: G.sapling(two(WOODS[w][3], WOODS[w][1]), SAPLING_SHAPE[w])))
    # nether woods
    for w in NETHER:
        pretty = WOOD_PRETTY[w]
        planks, bark, leaves, sap_leaf = WOODS[w]
        pl_t = T(_tiles_planks(w))
        wood_pal = two(planks, bark)
        register(pretty + " Button", (lambda t=pl_t: G.button_plate(t, "button")))
        register(pretty + " Pressure Plate", (lambda t=pl_t: G.button_plate(t, "plate")))
        register(pretty + " Door", (lambda p=wood_pal: G.door(p, glass=False)))
        register(pretty + " Trapdoor", (lambda p=wood_pal: G.trapdoor(p)))
        register(pretty + " Sign", (lambda p=wood_pal: G.sign(p)))
        register(pretty + " Hanging Sign", (lambda p=wood_pal: G.hanging_sign(p)))
        register(pretty + " Fence", (lambda p=wood_pal: G.fence(p)))
        register(pretty + " Fence Gate", (lambda p=wood_pal: G.fence(p, gate=True)))
        register(pretty + " Shelf", (lambda w=w: G.shelf(_shelf_draw(w))))
        cap = "9A1A1A" if w == "crimson" else "1E8A88"
        stem = "D8C4A4" if w == "crimson" else "C8B8A8"
        register(pretty + " Fungus", (lambda c=cap, s=stem, w=w: G.fungus(two(c, s), w == "warped")))
        rcol = "8A1A16" if w == "crimson" else "2A8A88"
        register(pretty + " Roots", (lambda c=rcol, w=w: G.roots(P(c), w == "warped")))
    # bamboo
    bam = two(WOODS["bamboo"][0], WOODS["bamboo"][1])
    bam_t = T(_tiles_planks("bamboo"))
    register("Bamboo Button", lambda: G.button_plate(bam_t, "button"))
    register("Bamboo Pressure Plate", lambda: G.button_plate(bam_t, "plate"))
    bdoor = two(WOODS["bamboo"][0], WOODS["bamboo"][0], g="#D8E8C0", G="#F4FCEC")
    register("Bamboo Door", lambda: G.door(bdoor))
    register("Bamboo Trapdoor", lambda: G.trapdoor(bam))
    register("Bamboo Sign", lambda: G.sign(bam))
    register("Bamboo Hanging Sign", lambda: G.hanging_sign(bam))
    register("Bamboo Fence", lambda: G.fence(bam))
    register("Bamboo Fence Gate", lambda: G.fence(bam, gate=True))
    register("Bamboo Shelf", lambda: G.shelf(_shelf_draw("bamboo")))
    register("Bamboo", lambda: G.bamboo_item(bam))
    register("Bamboo Raft", lambda: G.raft(bam))
    register("Bamboo Raft with Chest", lambda: G.raft(bam, chest=True))
    # extra wood items
    register("Mangrove Propagule", lambda: G.propagule(two(WOODS["mangrove"][3], WOODS["mangrove"][1])))


def _shelf_draw(w):
    return _shelf_tiles(w)


_register_wood_cubes()
_register_extra_wood_cubes()
_wood_items()


# ===========================================================================
# COLOUR ITEMS
# ===========================================================================
def _colour_items():
    for pretty, key in PRETTY_TO_DYE.items():
        col = DYE_COLORS[key]
        register(pretty + " Banner", (lambda c=col: G.banner(two(c, "#8B6A3E"))))
        register(pretty + " Bed", (lambda c=col: G.bed(two(c, "#9A7448", X="#F4F4F0"))))
        register(pretty + " Candle", (lambda c=col: G.candle(P(c, F="#FFE070", f="#F09020"))))
        def carpet(c=col, key=key):
            t = TL.wool(hexc(c), "carpet_" + key)
            return G.carpet(D(t))
        register(pretty + " Carpet", carpet)
        register(pretty + " Cushion", (lambda c=col: G.cushion(two(c, darken(hexc(c), 0.35)))))
        register(pretty + " Stained Glass Pane", (lambda c=col: G.pane(two(c, "#F0F0F0"))))
    register("Candle", lambda: G.candle(P("#F0E6C8", F="#FFE070", f="#F09020")))
    register("Glass Pane", lambda: G.pane(None, True))
    register("Straw Bed", lambda: G.straw_bed(two("#DCC45E", "#9A7448", X="#F6F4E8")))


_colour_items()


# ===========================================================================
# COPPER + METAL ITEMS
# ===========================================================================
WARM_FLAME = dict(g=hexc("#F0A030"), G=hexc("#FFE070"), F=hexc("#FFF6C8"), f=hexc("#FFD050"))


def _copper_items():
    for st in BD.COPPER_STATES:
        pal = dict(BD.COPPER_PAL[st])
        label = st  # "", "Exposed ", ...
        register(label + "Copper Door", (lambda p=pal: G.door(p, glass=False)))
        register(label + "Copper Trapdoor", (lambda p=pal: G.trapdoor(p, holes=False)))
        register(label + "Copper Bars", (lambda p=pal: G.bars(p)))
        register(label + "Copper Chain", (lambda p=pal: G.chain(p)))
        lpal = dict(pal, **WARM_FLAME)
        register(label + "Copper Lantern", (lambda p=lpal: G.lantern(p)))
        register(label + "Copper Golem Statue", (lambda p=pal: _golem_statue(p)))
        register(label + "Lightning Rod", (lambda p=pal: flip_v(G.lightning_rod(p))))
    register("Copper Torch", lambda: G.torch(two("#48D8C0", BD.COPPER_PAL[""]["B"])))
    iron = METALS["iron"]
    register("Iron Chain", lambda: G.chain(iron))
    register("Iron Bars", lambda: G.bars(iron))
    register("Iron Door", lambda: G.door(iron, glass=False))
    register("Iron Trapdoor", lambda: G.trapdoor(iron, holes=False))


def _golem_statue(pal):
    tiles = D(TL.metal_block(pal))
    boxes = [
        (0.14, 0.86, 0.14, 0.86, 0.00, 0.10),   # pedestal
        (0.30, 0.45, 0.30, 0.70, 0.10, 0.36),   # left leg
        (0.55, 0.70, 0.30, 0.70, 0.10, 0.36),   # right leg
        (0.27, 0.73, 0.27, 0.73, 0.36, 0.78),   # torso
        (0.33, 0.67, 0.30, 0.70, 0.78, 1.00),   # head
        (0.23, 0.33, 0.33, 0.67, 0.46, 0.78),   # left arm
        (0.67, 0.77, 0.33, 0.67, 0.46, 0.78),   # right arm
        (0.46, 0.54, 0.30, 0.62, 0.80, 0.88),   # nose stub (front)
    ]
    return iso.render_iso(boxes, tiles)


_copper_items()


# ===========================================================================
# SPAWN EGGS
# ===========================================================================
EGG_COLORS = {
    "Armadillo": ("#9A6B4F", "#6B4A36"),
    "Allay": ("#58C8E8", "#2A78C8"),
    "Agent": ("#E8E4D0", "#3A3A3A"),
    "Axolotl": ("#F08CA8", "#C05070"),
    "Bat": ("#5A4030", "#2E2018"),
    "Bee": ("#E8C040", "#5A3A1A"),
    "Blaze": ("#F0A020", "#A04010"),
    "Bogged": ("#7A8A5A", "#3E4A2A"),
    "Breeze": ("#8AA0D8", "#5A6AB0"),
    "Camel Husk": ("#B09060", "#6A5638"),
    "Camel": ("#D8B070", "#8A6A3A"),
    "Cat": ("#F0C070", "#8A6A3A"),
    "Cave Spider": ("#2A4A7A", "#16283E"),
    "Chicken": ("#E8E0D0", "#C83020"),
    "Cod": ("#9A8A6A", "#5A7A8A"),
    "Copper Golem": ("#C87C58", "#6A9A7A"),
    "Cow": ("#5A4030", "#D8D0C0"),
    "Creeper": ("#4AA83A", "#1E5A1A"),
    "Creaking": ("#5A7A50", "#D87830"),
    "Dolphin": ("#8AA0B8", "#506880"),
    "Donkey": ("#8A7A6A", "#5A4A3A"),
    "Drowned": ("#4A8A7A", "#2A5A4E"),
    "Elder Guardian": ("#C8E0E0", "#6AA8B0"),
    "Ender Dragon": ("#2A2038", "#B050D0"),
    "Enderman": ("#1A1A22", "#C050D0"),
    "Endermite": ("#5A3A6A", "#C8A0E0"),
    "Evoker": ("#6A5A4A", "#3A302A"),
    "Fox": ("#E08A30", "#F0E8D8"),
    "Frog": ("#6AA83A", "#2E5A2A"),
    "Frostbite": ("#8AC8E8", "#D8F0FF"),
    "Ghast": ("#E8E4E4", "#B0A8A8"),
    "Glow Squid": ("#2A8A8A", "#80E8E0"),
    "Goat": ("#C8C0B0", "#6A6058"),
    "Guardian": ("#7AB0B8", "#E08A30"),
    "Happy Ghast": ("#E8E4F0", "#C8A8E0"),
    "Hoglin": ("#C87860", "#E8C8B0"),
    "Horse": ("#9A6A3A", "#5A3A1E"),
    "Husk": ("#B89860", "#7A6038"),
    "Iron Golem": ("#D8D0C0", "#8A8A7A"),
    "Llama": ("#C89858", "#F0E8D8"),
    "Magma Cube": ("#C84A10", "#F0C030"),
    "Mooshroom": ("#A84030", "#D8D0C8"),
    "Mule": ("#6A5A4A", "#8A7A6A"),
    "Nautilus": ("#D8C8A8", "#A87850"),
    "NPC": ("#7AB0D8", "#3A5A90"),
    "Ocelot": ("#E8C050", "#5A3A1A"),
    "Panda": ("#E8E8E8", "#2A2A2A"),
    "Parched": ("#C8B070", "#8A7A3A"),
    "Parrot": ("#D83030", "#3A9A3A"),
    "Phantom": ("#3A5A8A", "#1A2A4A"),
    "Pig": ("#F0A0A8", "#D87078"),
    "Piglin": ("#E8B888", "#C89060"),
    "Piglin Brute": ("#D8A070", "#5A3A2A"),
    "Pillager": ("#7A8A9A", "#4A4A5A"),
    "Polar Bear": ("#F0F0E8", "#B8D0E0"),
    "Pufferfish": ("#E8C040", "#3A6AC8"),
    "Rabbit": ("#C89868", "#F0E0C8"),
    "Ravager": ("#A89888", "#5A5048"),
    "Salmon": ("#D87060", "#8A3A48"),
    "Sheep": ("#F0E8E0", "#C8B8A8"),
    "Shulker": ("#8A5A9A", "#4A2A5A"),
    "Silverfish": ("#B8C0C8", "#7A8490"),
    "Skeleton Horse": ("#E8E4D8", "#B8B4A8"),
    "Skeleton": ("#D8D4C8", "#8A8880"),
    "Slime": ("#6AC850", "#2E8A2A"),
    "Sniffer": ("#C84848", "#6A9A4A"),
    "Snow Golem": ("#F0F4F8", "#D87830"),
    "Spider": ("#3A2A2A", "#A83030"),
    "Squid": ("#3A4A6A", "#202A40"),
    "Sulfur Cube": ("#D8C840", "#8A8A2A"),
    "Stray": ("#C8D0D8", "#6A8AA0"),
    "Strider": ("#B8506A", "#5A2A3A"),
    "Tadpole": ("#6A8A5A", "#3A5A3A"),
    "Trader Llama": ("#4A6A9A", "#E8C050"),
    "Tropical Fish": ("#F08A30", "#30A8C8"),
    "Turtle": ("#5A9A4A", "#2E5A2A"),
    "Vex": ("#58B8D8", "#2A6A9A"),
    "Villager": ("#A87850", "#6A4A2E"),
    "Vindicator": ("#5A6A7A", "#3A3A44"),
    "Wandering Trader": ("#4A7AB0", "#E8B040"),
    "Warden": ("#2A6A6A", "#58C8B8"),
    "Witch": ("#6A4A8A", "#C8A850"),
    "Wither Skeleton": ("#3A3A3A", "#1A1A1A"),
    "Wither": ("#2A2A2E", "#7A7A88"),
    "Wolf": ("#B8B8B8", "#6A6A70"),
    "Zoglin": ("#C87A70", "#E0C0B8"),
    "Zombie Horse": ("#5A8A5A", "#3A5A3A"),
    "Zombie Nautilus": ("#8A9A78", "#5A6A4A"),
    "Zombie": ("#4A8A4A", "#2E5A2E"),
    "Zombie Villager": ("#6A8A5A", "#8A6A4A"),
    "Zombified Piglin": ("#D88A7A", "#7A9A4A"),
    # joke eggs
    "Batato": ("#C89860", "#7A5A3A"),
    "Mega Spud": ("#D8B870", "#8A6A3A"),
    "Moon Cow": ("#C8C8D8", "#6A6A8A"),
    "Plaguewhale Slab": ("#5A6A7A", "#A8B8C8"),
    "Poisonous Potato Zombie": ("#8A9A4A", "#D8C850"),
    "Toxifin Slab": ("#5A9A7A", "#D8E060"),
}


def _egg_items():
    for mob, (base, spot) in EGG_COLORS.items():
        var = sum(ord(c) for c in mob) % 4
        register(mob + " Spawn Egg", (lambda b=base, s=spot, v=var: G.spawn_egg(b, s, v)))


_egg_items()


# ===========================================================================
# EDUCATION
# ===========================================================================
EDU_BALLOON_EXTRA = [("Silver", "#C8CCD4")]
EDU_GLOW = ["Blue", "Brown", "Cyan", "Gray", "Green", "Light Blue", "Lime",
            "Magenta", "Orange", "Pink", "Purple", "Red", "White", "Yellow"]
EDU_SPARKLER = ["Blue", "Green", "Orange", "Purple", "Red"]


def _edu_bottle(liquid, accent, shape):
    """Lab bottle used by education items. shape: tall/round/jug/dropper/flask."""
    lpal = dict(P(liquid, K=accent, g="#D6ECF0", G="#FAFFFF"))
    if shape == "jug":
        rows = """
        ................
        .......OOOO.....
        .......OKKO.....
        ......OOKKOO....
        ......OgGggO....
        ......OgGggO....
        .....OOBBBBOO...
        ....OgOBBBBBOg..
        ....OgOBBBBBOg..
        ....OgOBBBBBOg..
        ....OgOBBBBBOg..
        ....OgOBBBBBOg..
        ....OOBBBBBBOO..
        .....OOBBBBOO...
        .......OOOO.....
        ................
        """
    elif shape == "dropper":
        rows = """
        ................
        ..........OO....
        .........OKKO...
        ..........OO....
        .........OgO....
        ........OgGgO...
        ........OgGgO...
        .......OOBBBOO..
        ......OgOBBBOg..
        ......OgOBBBOg..
        ......OgOBBBOg..
        ......OgOBBBOg..
        ......OOBBBBOO..
        .......OBBBBO...
        ........OOOO....
        ................
        """
    elif shape == "flask":
        rows = """
        ................
        .......OOOO.....
        ......OKKKKO....
        .......OKKO.....
        .......OgOO.....
        ......OgGGgO....
        .....OgGgggO....
        ....OgGgggggO...
        ...OgGgBBBBgO...
        ...OgOBBBBBBgO..
        ...OgOBBBBBBgO..
        ...OgOBBBBBBgO..
        ...OOBBBBBBBBO..
        ....OOBBBBBBO...
        ......OOOOOO....
        ................
        """
    elif shape == "round":
        rows = """
        ................
        .......OOOO.....
        ......OKKKKO....
        .......OKKO.....
        .......OgO......
        .....OOgGgOO....
        ....OgGgggggO...
        ...OgGgggggggO..
        ...OgOBBBBBBgO..
        ...OgOBBBBBBgO..
        ...OgOBBBBBBgO..
        ...OgOBBBBBBgO..
        ....OOBBBBBBOO..
        ......OOBBOO....
        ........OO......
        ................
        """
    else:  # tall
        rows = """
        ................
        ......OOOO......
        ......OKKO......
        ......OKKO......
        .....OOggOO.....
        .....OgGggO.....
        .....OggggO.....
        ....OOBBBBOO....
        ....OgOBBBOg....
        ....OgOBBBOg....
        ....OgOBBBOg....
        ....OgOBBBOg....
        ....OgOBBBOg....
        ....OOBBBBOO....
        ......OOOO......
        ................
        """
    return G.L(rows, lpal)


def _edu_items():
    for pretty, key in PRETTY_TO_DYE.items():
        col = DYE_COLORS[key]
        register(pretty + " Balloon", (lambda c=col: G.balloon(two(c, "#C0C0C0"))))
        register(pretty + " Glow Stick", (lambda c=col: G.glow_stick(two(c, darken(hexc(c), 0.35)))))
    register("Silver Balloon", lambda: G.balloon(two("#C8CCD4", "#C0C0C0")))
    for pretty in EDU_GLOW:
        key = PRETTY_TO_DYE[pretty]
        col = DYE_COLORS[key]
        register(pretty + " Glow Stick", (lambda c=col: G.glow_stick(two(c, darken(hexc(c), 0.35)))))
    for pretty in EDU_SPARKLER:
        key = PRETTY_TO_DYE[pretty]
        col = DYE_COLORS[key]
        register(pretty + " Sparkler", (lambda c=col: G.sparkler(two(c, "#8A8A8A"))))
    # unique lab items
    register("Antidote", lambda: _edu_bottle("#3A78D8", "#2A4A9A", "tall"))
    register("Bleach", lambda: _edu_bottle("#E8F0E0", "#D8C040", "jug"))
    register("Compound", lambda: _edu_bottle("#5AC848", "#2A6A2A", "flask"))
    register("Elixir", lambda: _edu_bottle("#D050D0", "#8A3A8A", "round"))
    register("Eye Drops", lambda: _edu_bottle("#48C8D8", "#2A8A9A", "dropper"))
    register("Ice Bomb", lambda: _edu_bottle("#9AE0F8", "#4A90C8", "round"))
    register("Super Fertilizer", lambda: _edu_bottle("#8AD040", "#4A8A2A", "jug"))
    register("Tonic", lambda: _edu_bottle("#F08A9A", "#B84A5A", "tall"))
    register("Board", _board)
    register("Camera", _camera)
    register("Photo", _photo)
    register("Portfolio", _portfolio)
    register("Poster", _poster)
    register("Slate", _slate)


def _pack(rows, pal):
    return G.L(rows, P(None, **pal) if False else {k: rgb01(v) for k, v in pal.items()})


def _board():
    pal = {"O": (60, 40, 24), "B": (150, 108, 66), "D": (110, 76, 44), "L": (186, 142, 96),
           "G": (38, 82, 58), "g": (52, 104, 74), "W": (232, 236, 228)}
    rows = """
    ................
    .OOOOOOOOOOOOOO.
    .OBBBBBBBBBBBBO.
    .OBGGGGGGGGGGDO.
    .OBGggggggggGDO.
    .OBGgWWgWgggGDO.
    .OBGggggggggGDO.
    .OBGgWWWWgggGDO.
    .OBGggggggggGDO.
    .OBGgWgWWgggGDO.
    .OBGggggggggGDO.
    .OBGGGGGGGGGGDO.
    .ODDDDDDDDDDDDO.
    .OOOOOOOOOOOOOO.
    ................
    ................
    """
    return G.L(rows, pal)


def _camera():
    pal = {"O": (36, 38, 44), "D": (70, 74, 84), "B": (108, 114, 126), "L": (158, 166, 180),
           "W": (232, 236, 244), "K": (24, 24, 30), "g": (70, 150, 196), "G": (190, 232, 250),
           "R": (208, 60, 50)}
    rows = """
    ................
    ................
    ..OOOO....OO....
    ..OBBOOOOOBBO...
    .OOOOOOOOOOOOOO.
    .OLLLLLLLLLLLBO.
    .OLWBBBBBBBBBBO.
    .OBBBOOOOOOBBBO.
    .OBBOKKKKKOBBBO.
    .OBBOKgGgKOBBBO.
    .OBBOKGgGKOBBBO.
    .OBBOKKKKKOBBBO.
    .OBBBOOOOOOBBDO.
    .ODDDDDDDDDDDDO.
    .OOOOOOOOOOOOO.
    ................
    """
    return G.L(rows, pal)


def _photo():
    pal = {"O": (120, 120, 128), "W": (248, 248, 244), "D": (206, 206, 200),
           "S": (110, 180, 230), "s": (168, 212, 244), "G": (96, 160, 70), "g": (128, 190, 90),
           "Y": (248, 216, 90), "B": (60, 60, 66)}
    rows = """
    ................
    ..OOOOOOOOOOOO..
    ..OWWWWWWWWWWO..
    ..OWSSSSSSSSWO..
    ..OWSsssSSSSWO..
    ..OWSSssSSSYWO..
    ..OWSSSSSSSYWO..
    ..OWSSSSSSSSWO..
    ..OWGGGggGGGWO..
    ..OWGGgggggGWO..
    ..OWGgggggggWO..
    ..OWWWWWWWWWWO..
    ..OWWWWWWWWWWO..
    ..OOOOOOOOOOOO..
    ................
    ................
    """
    return G.L(rows, pal)


def _portfolio():
    pal = {"O": (70, 42, 22), "D": (108, 70, 38), "B": (148, 100, 58), "L": (186, 138, 88),
           "W": (244, 240, 228), "g": (206, 200, 186), "K": (182, 54, 46)}
    rows = """
    ................
    ....OOOOOOOO....
    ...OWWWWWWWWO...
    ..OOWgWgWgWWOO..
    .OOOOOOOOOOOOO..
    .OLLLLLLLLLLLO..
    .OBBBBBBBBBBBO..
    .OBBBBBBBBBBBO..
    .OBBKKKKKKKBBO..
    .OBBKgggggKBBO..
    .OBBKgggggKBBO..
    .OBBKKKKKKKBBO..
    .OBBBBBBBBBBBO..
    .OBBBBBBBBBBDO..
    .OBBBBBBBBBBDO..
    .OOOOOOOOOOOOO..
    """
    return G.L(rows, pal)


def _poster():
    pal = {"O": (60, 50, 44), "B": (236, 224, 196), "L": (248, 240, 220), "D": (200, 186, 156),
           "R": (208, 72, 64), "Y": (240, 190, 70), "T": (70, 150, 150), "G": (96, 160, 84),
           "W": (250, 250, 250)}
    rows = """
    ................
    .OOOOOOOOOOOOOO.
    .OLLLLLLLLLLLLO.
    .OLRRRRRRRYYYLO.
    .OLRRRRRRRYYYLO.
    .OLRRRRRRRYYYLO.
    .OLLLLLLLLLLLLO.
    .OLTTTTTTTTTTLO.
    .OLTWWTTWWTTTLO.
    .OLTTTTTTTTTTLO.
    .OLTWWTTWWTTTLO.
    .OLTTTTTTTTTTLO.
    .OLGGGGGGGGGGLO.
    .OLLLLLLLLLLLLO.
    .OBBBBBBBBBBBDO.
    .OOOOOOOOOOOOOO.
    """
    return G.L(rows, pal)


def _slate():
    pal = {"O": (84, 58, 34), "B": (146, 104, 62), "D": (110, 76, 44), "L": (184, 140, 92),
           "K": (46, 50, 56), "k": (62, 68, 76), "W": (232, 236, 238), "Y": (240, 210, 120)}
    rows = """
    ................
    ...OOOOOOOOOO...
    ..OBBBBBBBBBBO..
    ..OBKKKKKKKKBO..
    ..OBKkkkkkkKBO..
    ..OBKkWWkWkKBO..
    ..OBKkkWkkWKBO..
    ..OBKkWkkkkKBO..
    ..OBKkkkkWkKBO..
    ..OBKkYYYYkKBO..
    ..OBKkkkkkkKBO..
    ..OBKKKKKKKKBO..
    ..OBBBBBBBBBBO..
    ..ODDDDDDDDDDO..
    ..OOOOOOOOOOOO..
    ................
    """
    return G.L(rows, pal)


_edu_items()
