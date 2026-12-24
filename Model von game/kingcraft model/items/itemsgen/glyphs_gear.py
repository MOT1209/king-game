"""Gear & handheld glyph templates: bows, arrows, trident, rods, books, potions,
buckets, compasses, clock, totem, horn, mace, brush, spyglass, lead..."""
import numpy as np

from .core import art as _art_raw, sprite, P, two, hexc, rgb01, METALS
from . import glyphs_common as G


def _pal(pal):
    p = dict(pal)
    p.setdefault("A", p.get("D", (0, 0, 0)))
    p.setdefault("P", p.get("O", (0, 0, 0)))
    p.setdefault("X", p.get("L", (255, 255, 255)))
    p.setdefault("S", p.get("W", (230, 230, 230)))
    for lo, up in zip("odblw", "ODBLW"):
        p.setdefault(lo, p.get(up, (0, 0, 0)))
    return p


def art(text, pal):
    return _art_raw(text, _pal(pal))


def _rgb(c):
    return rgb01(hexc(c) if isinstance(c, str) else c)


def _px(spr, x, y, col):
    if 0 <= x < 16 and 0 <= y < 16:
        spr[y, x] = _rgb(col)
    return spr


def _stamp(spr, mask, ox, oy, colors):
    for dy, line in enumerate(mask):
        for dx, ch in enumerate(line):
            if ch == "." or ch == " ":
                continue
            c = colors.get(ch)
            if c is None:
                continue
            _px(spr, ox + dx, oy + dy, c)
    return spr


# ---------------------------------------------------------------------------
# Bows / crossbows / arrows
# ---------------------------------------------------------------------------
BOW_ROWS = """
................
....OOOOOO......
...OLLLLLLO.....
..OLLBBBBOLO....
.OLLBBO..OLSO...
.OLBBO....OSO...
OLBBO.....OSO...
OLBBO.....OSO...
OLBBO.....OSO...
OLBBO.....OSO...
.OLBBO....OSO...
.OLLBBO..OLSO...
..OLLBBBBOLO....
...OOOOOOOLO....
................
................
"""


def bow(pal, arrow_tip=None):
    """Bow with string chord. pal = wood ramp; S = string."""
    pal = dict(pal)
    pal.setdefault("S", (224, 224, 228))
    spr = art(BOW_ROWS, pal)
    if arrow_tip is not None:
        # nocked arrow: horizontal shaft across the middle + tip colour
        for x in range(1, 12):
            _px(spr, x, 7, pal.get("D", (120, 90, 50)))
            if x > 1:
                _px(spr, x, 8, pal.get("O", (80, 60, 30)))
        _px(spr, 12, 7, arrow_tip)
        _px(spr, 13, 7, arrow_tip)
        _px(spr, 13, 8, arrow_tip)
        _px(spr, 12, 8, arrow_tip)
        _px(spr, 0, 7, pal.get("S", (224, 224, 228)))
    return spr


CROSSBOW_ROWS = """
................
................
....OOOOOOOO....
...OLLLLLLLLO...
..OLLBBBBBBLLO..
..OOO..SS..OOO..
......OSSO......
.....OOLLOO.....
.....OLLBBO.....
.....OLLBBO.....
.....OLBBDO.....
.....OLBBDO.....
.....OLBBDO.....
.....OBBBBO.....
.....OOOOOO.....
................
"""


def crossbow(pal, loaded=None):
    """Crossbow; loaded in (None, 'arrow', 'firework')."""
    pal = dict(pal)
    pal.setdefault("S", (224, 224, 228))
    spr = art(CROSSBOW_ROWS, pal)
    if loaded == "arrow":
        for y in range(0, 2):
            for x in range(7, 10):
                _px(spr, x, y, hexc("#C8C8D0"))
        _px(spr, 7, 0, hexc("#5A5A62"))
        _px(spr, 9, 0, hexc("#5A5A62"))
        _px(spr, 8, 0, hexc("#F0F0F8"))
    elif loaded == "firework":
        _px(spr, 8, 0, hexc("#E8E8F0"))
        _px(spr, 7, 1, hexc("#D84040"))
        _px(spr, 8, 1, hexc("#F0F0F0"))
        _px(spr, 9, 1, hexc("#D84040"))
    return spr


ARROW_ROWS = """
................
................
...........OOO..
..........OWWLO.
.........OWLLBO.
........OLLBBO..
.......OLBBO....
......OLBBO.....
.....OLBBO......
....OLBBO.......
...OLBBO........
..OLBBO.........
.OLLBBO.........
.OBBBO..........
..OOOO..........
................
"""

ARROW_BIG_ROWS = """
................
.........OOOOO..
........OWWWLLO.
.......OWWWLLBO.
......OLLLLBBBO.
.....OLLLBBBO...
....OLLLBBO.....
...OLLLBBO......
..OLLLBBO.......
.OLLLBBO........
.OLLBBO.........
OOLLBO..........
OBBBO...........
OOOO............
................
................
"""

ARROW_SMALL_ROWS = """
................
................
................
................
..........OO....
.........OWLO...
........OLLBO...
.......OLBBO....
......OLBO......
.....OLBO.......
....OLBO........
...OBBO.........
...OOO..........
................
................
................
"""

ARROW_HEADS = {
    "normal": ("#9A9AA4", "#E8E8F0", "#F4F4F8"),      # O/L/W of head rock
    "spectral": ("#C89020", "#FFE060", "#FFF4B0"),
}


def arrow(kind="normal", tip=None):
    """Arrow kinds: normal | spectral | tipped | big | small."""
    if kind == "big":
        return art(ARROW_BIG_ROWS, two("#A8824A", "#5E4522", W="#F0F0F4"))
    if kind == "small":
        return art(ARROW_SMALL_ROWS, two("#A8824A", "#5E4522", W="#F0F0F4"))
    pal = two("#A8824A", "#5E4522", W="#F0F0F4")
    if kind == "spectral":
        pal = two("#E0A828", "#8A5E14", W="#FFF6C8", O="#6E4610",
                  B="#FFE870", L="#FFF4B8")
    elif kind == "tipped":
        c = hexc(tip or "#8A4AB8")
        pal = two("#A8824A", "#5E4522", W="#F0F0F4")
        pal["O"] = tuple(int(v * 0.45) for v in c)
        pal["B"] = c
        pal["L"] = tuple(min(255, int(v * 1.25)) for v in c)
        pal["W"] = tuple(min(255, int(v * 1.25 + 60)) for v in c)
    spr = art(ARROW_ROWS, pal)
    return spr


# ---------------------------------------------------------------------------
# Trident, fishing rod, flint & steel, shears
# ---------------------------------------------------------------------------
TRIDENT_ROWS = """
..OO...OOO...OO.
..OLO..OLO..OLO.
..OLO..OLO..OLO.
...OLO.OLO.OLO..
...OLO.OLO.OLO..
....OLOOLOOLO...
.....OOOOOOO....
.......OLO......
.......OLO......
.......OLO......
.......OLO......
.......OBO......
.......OBO......
.......OBO......
.......OOO......
................
"""


def trident(pal):
    return art(TRIDENT_ROWS, pal)


FISH_ROD_ROWS = """
................
............OO..
...........OLLO.
..........OLLBO.
.........OLLBO..
........OLLBO...
.......OLLBO....
......OLLBO.....
.....OLLBO......
....OLLBO.......
...OLLBO........
..OLLBO.........
.OLLBO..........
.OBBO...........
.OOO............
................
"""


def fishing_rod(pal, lure=None):
    pal = dict(pal)
    pal.setdefault("S", (228, 228, 232))
    spr = art(FISH_ROD_ROWS, pal)
    # string hanging from the tip
    for y in range(3, 10):
        _px(spr, 13, y, pal["S"])
    if lure is None:
        # hook
        _px(spr, 12, 10, pal["S"])
        _px(spr, 11, 11, pal["S"])
        _px(spr, 10, 11, pal["S"])
        _px(spr, 10, 10, pal["S"])
    else:
        for y in range(3, 9):
            _px(spr, 13, y, pal["S"])
        if lure == "carrot":
            _stamp(spr, [
                "...OO...",
                "..OLLO..",
                "..OLBO..",
                ".OLLBO..",
                ".OLBBO..",
                ".OLBO...",
                "..OBO...",
                "..OO....",
            ], 9, 8, {"O": "#7A4410", "L": "#FF9A30", "B": "#E07018"})
        elif lure == "fungus":
            _stamp(spr, [
                "..OOOO..",
                ".OLLLLO.",
                ".OLBBLO.",
                "..OBBO..",
                "...OO...",
                "...OO...",
                "...OO...",
                "..OOOO..",
            ], 9, 8, {"O": "#163A38", "L": "#3AC8C0", "B": "#1E8A86"})
    return spr


FLINT_STEEL_ROWS = """
................
..........OOOO..
.........OLLLLO.
........OLLBOLLO
........OLLO.OO.
........OLLO....
.........OLLO...
..........OOO...
..OOOOO.........
.OLLLLLO........
.OLLBBBBO.......
.OLBBBBDO.......
.OBBBBDO........
..OBBDO.........
...OOO..........
................
"""


def flint_and_steel(steel, flint):
    """Steel striker (steel ramp) + flint chunk (flint ramp)."""
    spr = art(FLINT_STEEL_ROWS, steel)
    hi = tuple(int(v / 255.0 * 255) for v in flint["L"])
    for y in range(8, 16):
        for x in range(0, 9):
            if spr[y, x, 3] > 0:
                spr[y, x] = _rgb(flint["L"] if ((x + y) % 4 == 0) else flint["B"])
    return spr


SHEARS_ROWS = """
................
..OOO......OOO..
..OLLO....OLLO..
...OLLO..OLLO...
....OLLOOLLO....
.....OLLLLO.....
......OOOO......
.....oo..oo.....
....obboobbo....
...obbo..obbo...
..obbo....obbo..
..obo......obo..
.obbo......obbo.
.obo........obo.
.ooo........ooo.
................
"""


def shears(blade, handle):
    """Shears: iron blades (top) + coloured handles (bottom)."""
    pal = dict(blade)
    for k in "ODBLW":
        pal[k.lower()] = handle[k]
    return art(SHEARS_ROWS, pal)


# ---------------------------------------------------------------------------
# Shield, mace, brush, spyglass, lead, totem, name tag, horn
# ---------------------------------------------------------------------------
SHIELD_ROWS = """
................
..OOOOOOOOOOOO..
..OTTTTTTTTTTO..
..OTLLLLLLLLTO..
..OTLBBBBBBLTO..
..OTLBDDDDBLTO..
..OTLBDDDDBLTO..
..OTLBBBBBBLTO..
..OTLBBBBBBLTO..
...OTLLLLLLTO...
...OTBBBBBBTO...
....OTBBBBTO....
.....OTBBTO.....
......OTO.......
.......O........
................
"""


def shield(wood, trim="#C8C8D0", trim_dark="#6A6A72"):
    pal = dict(wood)
    pal["T"] = hexc(trim) if isinstance(trim, str) else trim
    spr = art(SHIELD_ROWS, pal)
    # darken trim bottom edge
    for y in range(16):
        for x in range(16):
            if spr[y, x, 3] > 0 and tuple(round(v * 255) for v in spr[y, x, :3]) == tuple(pal["T"]):
                if y >= 11:
                    spr[y, x] = _rgb(trim_dark)
    return spr


MACE_ROWS = """
................
.......OOOOOO...
......OLLLLLLO..
.....OLLWWLLLBO.
.....OLWLLLLBBO.
.....OLLLLLLLBO.
.....OLLDLLLBBO.
.....OLLDLLBBBO.
......OLLLLBBO..
.......OOOOOO...
......OOBBO.....
.....OLLBO......
....OLLBO.......
...OLLBO........
..OLLBO.........
..OOOO..........
"""


def mace(pal):
    """pal = heavy core ramp; D = dark stud colour."""
    pal = dict(pal)
    pal.setdefault("D", (40, 36, 46))
    return art(MACE_ROWS, pal)


BRUSH_ROWS = """
................
...........OOOO.
..........OWWWLO
.........OWWWWLO
........OWWWWLO.
.......OWWWLO...
......OOOOOO....
.....OCCOO......
....OCCO........
...OCCO.........
..OCCO..........
.OCCO...........
OHCO............
OHO.............
OO..............
................
"""


def brush(pal):
    """pal: H/O handle light+outline, C/c copper, W/L bristles."""
    pal = dict(pal)
    pal.setdefault("H", (176, 132, 84))
    pal.setdefault("C", (216, 140, 96))
    pal.setdefault("c", (140, 84, 54))
    pal.setdefault("W", (250, 246, 236))
    return art(BRUSH_ROWS, pal)


SPYGLASS_ROWS = """
................
...........OOOO.
..........OLLLLO
.........OLLBBBO
........OOLLBBO.
.......OYYYBBO..
......OYYYBO....
.....OYYBO......
....OYYBO.......
...OYYBO........
..OYYBO.........
..OYYBO.........
..OBBO..........
..OOO...........
................
................
"""


def spyglass(casing, brass):
    """Spyglass: casing ramp + brass rings ('Y')."""
    pal = dict(casing)
    pal["Y"] = hexc(brass) if isinstance(brass, str) else brass
    return art(SPYGLASS_ROWS, pal)


def darken_hex(h, f):
    c = hexc(h) if isinstance(h, str) else h
    return tuple(int(v * f) for v in c)


# ---------------------------------------------------------------------------
# Totem, name tag, horn
# ---------------------------------------------------------------------------
TOTEM_ROWS = """
................
.....OOOOOO.....
....OLLLLLLO....
...OLWWLLLLLO...
...OLWLLLLLBO...
...OLOOOOOBBO...
...OLOGOOGOBO...
...OLOOOOOBBO...
..OOLBBBBBBBOO..
.OLLLLLLLLLLLLO.
.OLLLLBBBBLLLLO.
..OOLLBBBBLLOO..
....OBBBBBBO....
....OBBO.OBBO...
....OBO...OBO...
....OO....OO....
"""


def totem(pal, eye):
    pal = dict(pal)
    pal["G"] = hexc(eye) if isinstance(eye, str) else eye
    return art(TOTEM_ROWS, pal)


NAME_TAG_ROWS = """
................
.........OOOO...
........O....O..
.......O......O.
......O........O
..OOOOOOOOOOOOO.
..OLLLLLLLLLLLO.
..OLBBBBBBBBBBO.
..OLBOOOOOOOBBO.
..OLBOLLLLLOBBO.
..OLBOOOOOOOBBO.
..OBBBBBBBBBBBO.
..OOOOOOOOOOOOO.
................
................
................
"""


def name_tag(pal):
    return art(NAME_TAG_ROWS, pal)


HORN_ROWS = """
................
.....OOOOOO.....
...OOLLLLLLOO...
..OLLLLBBBBLLO..
..OLBBBOOOOBBO..
..OLBO......OO..
..OBBO..........
...OBBOO........
....OOBBOO......
......OBBBO.....
.......OBBBO....
........OBBBO...
........OBBBBO..
.........OBBBO..
..........OOOO..
................
"""


def horn(pal):
    spr = art(HORN_ROWS, pal)
    return spr


# ---------------------------------------------------------------------------
# Compass & clock
# ---------------------------------------------------------------------------
COMPASS_ROWS = """
................
.....OOOOOO.....
...OOLLLLLLOO...
..OLLBBBBBBLLO..
.OLLBBBBBBBBLLO.
.OLBBBBBBBBBBLO.
.OBBBBBBBBBBBBO.
.OBBBBBBBBBBBBO.
.OBBBBBBBBBBBBO.
.OBBBBBBBBBBBBO.
.OLBBBBBBBBBBLO.
.OLLBBBBBBBBLLO.
..OLLBBBBBBLLO..
...OOLLLLLLOO...
.....OOOOOO.....
................
"""

DIAL_ROWS = """
..OOOO..
.OWWWWO.
OWLLLLWO
OLBBBBLO
OLBBBBLO
OWLLLLWO
.OWWWWO.
..OOOO..
"""


def _mini(rows, pal):
    """Paste-style small mask (<=16 rows, <=16 cols) as a 16x16 sprite (top-left)."""
    lines = rows.strip("\n").split("\n")
    lines = [l.ljust(16, ".") for l in lines] + ["." * 16] * (16 - len(lines))
    return sprite(lines[:16], pal)


def compass(pal, needle=None, dial=None):
    """Round compass. pal = casing; needle overrides dial/needle colours."""
    spr = art(COMPASS_ROWS, pal)
    d = dict(dial or two("#E8DEC8", "#8A8070"))
    d.setdefault("W", (248, 244, 232))
    d.setdefault("L", (232, 224, 204))
    d.setdefault("B", (206, 196, 172))
    d.setdefault("O", (110, 100, 86))
    dial_spr = _mini(DIAL_ROWS, _pal(d))
    G.paste(spr, dial_spr, 4, 4)
    if needle:
        col_r, col_k = needle
        mask = [
            "...KK...",
            "..KKKK..",
            ".KKRRKK.",
            ".KRRRRK.",
            ".KRRRRK.",
            ".KKRRKK.",
            "..KKKK..",
            "...KK...",
        ]
        _stamp(spr, mask, 4, 4, {"R": col_r, "K": col_k})
    return spr


def clock(pal):
    """Clock with golden rim; pal = gold ramp + sky colours K (day) / k (night)."""
    rows = """
    ................
    .....OOOOOO.....
    ...OOLLLLLLOO...
    ..OLLBBBBBBLLO..
    .OLLBKKKKKKBLLO.
    .OLBKKKSSKKKBLO.
    .OLBKKSSSSKKBLO.
    .OLBKKSSSSKKBLO.
    .OLBBKKKKKKBBLO.
    .OLBkkkkkkkkBLO.
    .OLBkkkMMkkkBLO.
    .OLLBkkkkkkBLLO.
    ..OLLBBBBBBLLO..
    ...OOLLLLLLOO...
    .....OOOOOO.....
    ................
    """
    p = dict(pal)
    p.setdefault("K", (120, 176, 232))
    p.setdefault("k", (40, 52, 104))
    p.setdefault("S", (255, 220, 80))
    p.setdefault("M", (232, 236, 248))
    return art(rows, p)


# ---------------------------------------------------------------------------
# Books
# ---------------------------------------------------------------------------
BOOK_ROWS = """
................
...OOOOOOOOOO...
..OLLLLLLLLLLO..
..OLBBBBBBBBOPO.
..OLBDDDDDDBOPO.
..OLBDDDDDDBOPO.
..OLBDDDDDDBOPO.
..OLBDDDDDDBOPO.
..OLBDDDDDDBOPO.
..OLBDDDDDDBOPO.
..OLBDDDDDDBOPO.
..OLBBDDDDDBOPO.
..OBBBBBBBBOOPO.
..OOOOOOOOOOOPO.
...OOOOOOOOOOO..
................
"""


def book(pal, kind="plain"):
    """Book kinds: plain | enchanted | knowledge | written | and_quill."""
    pal = dict(pal)
    pal.setdefault("P", (244, 238, 220))
    spr = art(BOOK_ROWS, pal)
    if kind == "enchanted":
        # glint highlights on the cover + golden clasp
        for (x, y) in ((6, 5), (7, 6), (8, 5), (9, 7), (10, 6), (5, 8), (6, 9), (11, 9), (4, 6)):
            _px(spr, x, y, hexc("#E8D8FF"))
        _px(spr, 11, 7, hexc("#FFE070"))
        _px(spr, 11, 8, hexc("#FFC840"))
    elif kind == "knowledge":
        for (x, y) in ((5, 6), (6, 6), (7, 6), (8, 6), (9, 6), (10, 6), (11, 6),
                       (5, 10), (6, 10), (7, 10), (8, 10), (9, 10), (10, 10), (11, 10)):
            _px(spr, x, y, pal.get("K", (230, 190, 70)))
        for (x, y) in ((8, 7), (8, 8), (8, 9), (7, 8), (9, 8)):
            _px(spr, x, y, pal.get("D", (60, 40, 30)))
    elif kind == "written":
        for y in (5, 6, 7, 8, 9, 10):
            _px(spr, 5, y, pal.get("K", (244, 238, 220)))
            _px(spr, 6, y, pal.get("K", (244, 238, 220)))
        _px(spr, 11, 5, hexc("#C83A3A"))
        _px(spr, 11, 6, hexc("#C83A3A"))
        _px(spr, 11, 7, hexc("#C83A3A"))
        _px(spr, 11, 8, hexc("#C83A3A"))
    elif kind == "and_quill":
        # feather quill across the top-right corner
        for (x, y, c) in ((10, 1, "#F4F0E4"), (11, 0, "#F4F0E4"), (11, 1, "#E8E0CC"),
                          (12, 0, "#E8E0CC"), (12, 1, "#D8D0B8"), (13, 0, "#D8D0B8"),
                          (12, 2, "#D8D0B8"), (13, 1, "#C8C0A8"), (10, 2, "#D8D0B8"),
                          (9, 3, "#8A6A3A"), (8, 4, "#8A6A3A")):
            _px(spr, x, y, hexc(c))
        for y in (5, 6, 7, 8):
            _px(spr, 6, y, hexc("#3A2A20"))
    return spr


# ---------------------------------------------------------------------------
# Bowls
# ---------------------------------------------------------------------------
BOWL_ROWS = """
................
................
................
................
................
..OOOOOOOOOOOO..
..OLLLLLLLLLLO..
..OLLLLLLLLLLBO.
...OLLBBBBLLBO..
...OLLBBBBBBO...
....OLLBBBBO....
.....OLBBBO.....
......OOOO......
................
................
................
"""


def bowl(pal):
    return art(BOWL_ROWS, pal)


STEW_ROWS = """
................
................
................
................
................
..OOOOOOOOOOOO..
..OLLLLLLLLLLO..
..OLCCCCCCCCCLO.
..OCCMMCCCCMMCO.
..OOCCCCCCCCCO..
...OCCCCCCCDO...
....OOCCCDDO....
......OOOO......
................
................
................
"""


def stew(pal, bits=None):
    """Stew bowl: pal = bowl wood ramp + C liquid (+ M bits)."""
    p = dict(pal)
    p.setdefault("M", (200, 160, 90))
    p.setdefault("D", p.get("D", (90, 60, 30)))
    spr = art(STEW_ROWS, p)
    if bits:
        for (x, y, c) in bits:
            _px(spr, x, y, c)
    return spr


# ---------------------------------------------------------------------------
# Buckets
# ---------------------------------------------------------------------------
BUCKET_ROWS = """
................
................
................
................
....OOOOOOOO....
...OLLLLLLLLO...
..OLLBBBBBBLLO..
..OLBOOOOOOBLO..
..OLBO....OBLO..
..OBBO....OBBO..
..OBBBO..OBBBO..
...OBBBBBBBBO...
...OBBBBBBBBO...
....OBBBBBBO....
.....OOOOOO.....
................
"""

BUCKET_MOTIFS = {
    "axolotl": ([
        "...O..O.O..O...",
        "...OO.OOO.OO...",
        "..OBBBBBBBBBBO.",
        "..OBPPBBBBPPBO.",
        "..OBBBOBBOBBBO.",
        "...OOBBBBBBOO..",
    ], {"O": "#7A3A5A", "B": "#F0A0B8", "P": "#D86A90"}),
    "cod": ([
        "..OOOOO........",
        ".OLLLLLOO...OO.",
        "OLBBBBBBLOOOLBO",
        ".OBBDBBBBBBBBO.",
        "..OOBBBBBOOOO..",
        "....OOOOO......",
    ], {"O": "#5A4026", "L": "#C8A060", "B": "#A67C44", "D": "#40301E"}),
    "salmon": ([
        "..OOOOO........",
        ".OLLLLLOO...OO.",
        "OLBBBBBBLOOOLBO",
        ".OBBDBBBBBBBBO.",
        "..OOBBBBBOOOO..",
        "....OOOOO......",
    ], {"O": "#5A3A36", "L": "#8AC060", "B": "#C86A5A", "D": "#7A3A34"}),
    "pufferfish": ([
        "..O..OOO..O....",
        "...OOOOOOO.....",
        "..OYYYYYYYO....",
        ".OYYBYYYYYBO...",
        ".OYBBYYYYYBO...",
        "..OYYYYYYYO....",
    ], {"O": "#8A6A1A", "Y": "#F0C840", "B": "#3A3A2A"}),
    "tadpole": ([
        "...............",
        "...............",
        "....OOOOO......",
        "...OLLLLLO.....",
        "..OLBBBBBLO....",
        "...OOBBBLOO....",
    ], {"O": "#2A2A2A", "L": "#5A5048", "B": "#3E3832"}),
    "tropical_fish": ([
        "...OOOOO.......",
        "..OLLLLLO......",
        ".OLBBBBLBO..O..",
        "OLBDBBDBBLOOBO.",
        ".OLBBBBBBBBBO..",
        "..OOLLLLLOOO...",
    ], {"O": "#6A2A6A", "L": "#F8C040", "B": "#E868A8", "D": "#3A8AD8"}),
    "sulfur_cube": ([
        "....OOOOOOO....",
        "...OLLLLLLLO...",
        "..OLLYYYYYLLO..",
        "..OLYYBYYBYLO..",
        "..OLYYYYYYYLO..",
        "..OOLLLLLLLOO..",
    ], {"O": "#7A6A10", "L": "#F0DC70", "Y": "#E0C838", "B": "#4A4210"}),
}


def bucket(pal, liquid=None, motif=None):
    """Iron bucket.  pal = iron ramp (+ K rim shade). liquid: hex fill colour."""
    spr = art(BUCKET_ROWS, pal)
    if liquid is None and motif is None:
        return spr
    lq = liquid if liquid is not None else "#3A6AD8"
    dark = darken_hex(lq, 0.7)
    light = tuple(min(255, int(v * 1.18)) for v in _rgb(lq))
    # liquid surface across the opening (row 7 inner rim) + transparent interior
    for x in range(5, 11):
        spr[7, x] = _rgb(light if 6 <= x <= 9 else lq)
    for y in (8, 9):
        for x in range(6, 10):
            spr[y, x] = _rgb(lq if y == 8 else dark)
    for x in range(7, 9):
        spr[9, x] = _rgb(light)
    for x in range(7, 9):
        spr[10, x] = _rgb(dark)
    if motif:
        mask, cols = BUCKET_MOTIFS[motif]
        _stamp(spr, mask, 1, 1, cols)
    return spr


# ---------------------------------------------------------------------------
# Potions / flasks
# ---------------------------------------------------------------------------
FLASK_ROWS = """
................
.......OOO......
......OLLLO.....
.....OLLLLLO....
......OOOOO.....
......OgGgO.....
.....OOgggOO....
....OggBBggO....
...OgOBBBBOgO...
...OgOBBBBBOgO..
...OgOBBBBBOgO..
...OgOBBBBBOgO..
...OOgBBBBBOgO..
....OOgBBBOgO...
......OOOOO.....
................
"""

LINGER_ROWS = """
................
......OOOOO.....
.....OLLLLLO....
....OLLLLLLLO...
.....OOOOOOO....
......OgGgO.....
.....OOgggOO....
....OggBBggO....
...OgOBBBBOgO...
...OgOBBBBBOgO..
...OgOBBBBBOgO..
...OgOBBBBBOgO..
...OOgBBBBBOgO..
....OOgBBBOgO...
......OOOOO.....
................
"""

DRAGON_ROWS = """
................
......O...O.....
.....OOO.OOO....
......OOOOO.....
.....OOgggOO....
....OggBBBggO...
...OgOBBBBBOgO..
...OgOBBBBBOgO..
...OgOBBBBBOgO..
...OgOBBBBBOgO..
...OgOBBBBBOgO..
....OgOBBBOgO...
.....OgggggO....
......OOOOO.....
................
................
"""


def potion(liquid, kind="drink", glass=None, cork=True):
    """Potion bottle.  kind: drink | splash | lingering | dragon | ominous."""
    pal = dict(liquid)
    pal.setdefault("g", glass or (210, 232, 238))
    pal.setdefault("G", (248, 254, 255))
    pal.setdefault("K", (150, 104, 60))
    if kind in ("drink", "ominous"):
        spr = G.bottle(pal, "round" if kind == "drink" else "tall")
        if kind == "ominous":
            # ominous glow sparkles
            for (x, y) in ((3, 6), (12, 9), (4, 11), (11, 12)):
                _px(spr, x, y, hexc("#F0A030"))
        return spr
    if kind == "lingering":
        spr = art(LINGER_ROWS, pal)
        for (x, y) in ((4, 4), (11, 5), (5, 2), (10, 3)):
            if spr[y, x, 3] == 0:
                pass
        return spr
    if kind == "dragon":
        p = dict(pal)
        p.setdefault("O", (86, 26, 94))
        return art(DRAGON_ROWS, p)
    # splash
    spr = art(FLASK_ROWS, pal)
    return spr


# ---------------------------------------------------------------------------
# Quiver, block inspector, barrier, debug stick
# ---------------------------------------------------------------------------
QUIVER_ROWS = """
................
........OO.OO...
.......OLBOLBO..
.......OLBOLBO..
......OOLBOLBO..
......OLLLLLLO..
.....OOLLLLLOO..
.....OLLLLLLO...
....OLLBBBBLO...
....OLBBBBBBO...
....OLBBBBBDO...
....OLBBBBDO....
....OBBBBDO.....
.....OBBDO......
......OOO.......
................
"""


def quiver(pal, arrow_pal=None):
    """Quiver with arrows poking out.  pal = leather ramp; arrow_pal for shafts."""
    ap = arrow_pal or two("#B08A4A", "#6A4E24", W="#F0F0F0")
    spr = art(QUIVER_ROWS, pal)
    # colour the 3 arrow shafts at the top (cols 7-13, rows 0-4)
    for y in range(0, 5):
        for x in range(6, 15):
            if spr[y, x, 3] > 0:
                if (x, y) in ((7, 1), (8, 2), (7, 2), (7, 3), (8, 3), (7, 4), (8, 4)):
                    spr[y, x] = _rgb(ap["B"])
                elif (x, y) in ((9, 1), (10, 2), (9, 2), (9, 3), (10, 3), (9, 4), (10, 4)):
                    spr[y, x] = _rgb(ap["L"])
                elif (x, y) in ((11, 1), (12, 2), (11, 2), (11, 3), (12, 3), (11, 4), (12, 4)):
                    spr[y, x] = _rgb(ap["B"])
                elif (x, y) in ((7, 0), (8, 0), (9, 0), (10, 0), (11, 0), (12, 0)):
                    spr[y, x] = _rgb(ap["W"])
    return spr


def barrier(pal):
    rows = """
    ................
    .....OOOOOO.....
    ...OOLLLLLLOO...
    ..OLLLLLLLLLLO..
    .OLLOOOOOOOLLO..
    .OLLO..RRR.OLBO.
    .OLLO.RRR..OLBO.
    .OLLORRR...OLBO.
    .OLLORRR...OOBO.
    .OLLO.RRR..OLBO.
    .OLLO..RRR.OLBO.
    .OLLOOOOOOOLLBO.
    ..OLLLLLLLLLBO..
    ...OOLLLLLLOO...
    .....OOOOOO.....
    ................
    """
    p = dict(pal)
    p.setdefault("R", (240, 60, 60))
    return art(rows, p)


def block_inspector(pal):
    rows = """
    ................
    ......OOOOOO....
    .....OLLLLLLO...
    ....OLBBBBBBLO..
    ....OLBDDDDBLO..
    ....OLBDGGDBLO..
    ....OLBDGGDBLO..
    ....OLBDDDDBLO..
    ....OLLBBBBLO...
    .....OOLLLOO....
    ......OOOO......
    ....OOOOOO......
    ...OLLLLLLO.....
    ..OLBBBBBBLO....
    ..OOBBBBBBOO....
    ................
    """
    p = dict(pal)
    p.setdefault("G", (90, 220, 240))
    p.setdefault("D", (40, 48, 60))
    return art(rows, p)
