"""Pottery sherds, armor trim tablets, banner patterns, keys, NBT tags."""
import numpy as np

from .core import art as _art_raw, P, two, hexc, rgb01, METALS


def _pal(pal):
    p = dict(pal)
    p.setdefault("A", p.get("D", (0, 0, 0)))
    p.setdefault("P", p.get("O", (0, 0, 0)))
    p.setdefault("X", p.get("L", (255, 255, 255)))
    p.setdefault("S", p.get("O", (0, 0, 0)))
    for lo, up in zip("odblw", "ODBLW"):
        p.setdefault(lo, p.get(up, (0, 0, 0)))
    return p


def art(text, pal):
    return _art_raw(text, _pal(pal))


def _stamp(spr, mask, ox, oy, colors):
    """Overlay an ASCII mask on a sprite.  colors: {char: hex_or_rgb}."""
    for dy, line in enumerate(mask):
        for dx, ch in enumerate(line):
            if ch == "." or ch == " ":
                continue
            c = colors.get(ch)
            if c is None:
                continue
            y, x = oy + dy, ox + dx
            if 0 <= y < 16 and 0 <= x < 16:
                spr[y, x] = rgb01(hexc(c) if isinstance(c, str) else c)
    return spr


# ---------------------------------------------------------------------------
# Pottery sherds
# ---------------------------------------------------------------------------
SHERD_ROWS = """
................
....OOOOOOOO....
...OLLLLLLLLO...
..OLLLLLLLLLLO..
..OLLWLLLLLLBO..
..OLLLLLLLLBBO..
..OLLLLLLLBBBO..
..OLLLLLLBBBBO..
..OOLLLLBBBBDO..
....OOOLBBBDO...
.....OOBBBDO....
....OBBBBDO.....
...OBBBDOO......
...OOOOO........
................
................
"""

SHERD_SYMBOLS = {
    "Angler": [
        "......A.",
        "......A.",
        "......A.",
        "......A.",
        "..A...A.",
        "..A...A.",
        "..AAAAA.",
        "...AAA..",
    ],
    "Archer": [
        "......AA",
        ".....AA.",
        "....AA..",
        "...AA...",
        "..AA....",
        ".AA.....",
        "AA......",
        "A.......",
    ],
    "Arms Up": [
        "A......A",
        "AA....AA",
        ".A....A.",
        ".AA..AA.",
        "..AAAA..",
        "...AA...",
        "...AA...",
        "..AAAA..",
    ],
    "Blade": [
        "...AA...",
        "...AA...",
        "...AA...",
        "...AA...",
        "...AA...",
        "...AA...",
        "..AAAA..",
        "...AA...",
    ],
    "Brewer": [
        "...AA...",
        "...AA...",
        "..AAAA..",
        ".AAAAAA.",
        ".AAAAAA.",
        ".AAAAAA.",
        "..AAAA..",
        "........",
    ],
    "Burn": [
        "...A....",
        "..AA....",
        "..AAA...",
        ".AAAAA..",
        ".AAAAA..",
        "..AAA...",
        "..A.A...",
        "...A....",
    ],
    "Danger": [
        ".A....A.",
        ".AA..AA.",
        ".AA..AA.",
        "..AAAA..",
        "..AAAA..",
        "..A..A..",
        "..A..A..",
        "........",
    ],
    "Explorer": [
        "...AA...",
        "...AA...",
        "..AAAA..",
        "AAAAAAAA",
        "AAAAAAAA",
        "..AAAA..",
        "...AA...",
        "...AA...",
    ],
    "Flow": [
        ".AAAAA..",
        "A.....A.",
        "......A.",
        "..AAAA..",
        ".A......",
        "A.......",
        ".AAAAAA.",
        "........",
    ],
    "Friend": [
        ".A....A.",
        "AAAAAAAA",
        ".AAAAAA.",
        "A.AAAA.A",
        "A.AAAA.A",
        "A.AAAA.A",
        ".AAAAAA.",
        "..AAAA..",
    ],
    "Guster": [
        "AAAAAAAA",
        ".AAAAAA.",
        "..AAAA..",
        ".AAAAAA.",
        "..AAAA..",
        "...AA...",
        "..AAAA..",
        "...AA...",
    ],
    "Heart": [
        ".AA..AA.",
        "AAAAAAAA",
        "AAAAAAAA",
        "AAAAAAAA",
        ".AAAAAA.",
        "..AAAA..",
        "...AA...",
        "........",
    ],
    "Heartbreak": [
        ".AA..AA.",
        "AAAA.AAA",
        "AAA.AAAA",
        "AAAAA.AA",
        ".AAA.AA.",
        "..AA.A..",
        "...AA...",
        "........",
    ],
    "Howl": [
        ".....AAA",
        "....AA..",
        "....A...",
        "....A...",
        "...AAA..",
        "..AAAAA.",
        ".AAAAAA.",
        "..AAA...",
    ],
    "Miner": [
        "AAAAAAAA",
        "AA.AA.AA",
        "...AA...",
        "...AA...",
        "...AA...",
        "...AA...",
        "...AA...",
        "........",
    ],
    "Mourner": [
        "........",
        ".AAAAAA.",
        "A......A",
        "A.AAAA.A",
        "A......A",
        ".AAAAAA.",
        "...AA...",
        "...AA...",
    ],
    "Plenty": [
        ".A.A.A..",
        "..A.A.A.",
        ".AAAAAA.",
        "AAAAAAAA",
        "AAAAAAAA",
        ".AAAAAA.",
        "..AAAA..",
        "........",
    ],
    "Prize": [
        ".AAAAAA.",
        ".AAAAAA.",
        "..AAAA..",
        "...AA...",
        "...AA...",
        "..AAAA..",
        ".AAAAAA.",
        "........",
    ],
    "Scrape": [
        "...AAAA.",
        "..AAAAA.",
        "...AAAA.",
        "...AA...",
        "...AA...",
        "...AA...",
        "...AA...",
        "........",
    ],
    "Sheaf": [
        ".A.A.A..",
        ".A.A.A..",
        "AAAAAAA.",
        ".A.A.A..",
        ".A.A.A..",
        "..AAA...",
        "...A....",
        "........",
    ],
    "Shelter": [
        "...AA...",
        "..AAAA..",
        ".AAAAAA.",
        "AAAAAAAA",
        ".AAAAAA.",
        ".A....A.",
        ".A....A.",
        ".AAAAAA.",
    ],
    "Skull": [
        "..AAAA..",
        ".AAAAAA.",
        "AAAAAAAA",
        "A.AAAA.A",
        "A.AAAA.A",
        "AAAAAAAA",
        ".AAAAAA.",
        "..A..A..",
    ],
    "Snort": [
        "........",
        "AAAAAAAA",
        "AAAAAAAA",
        "AA.AA.AA",
        "AAAAAAAA",
        "AAAAAAAA",
        ".AAAAAA.",
        "........",
    ],
}


def sherd(symbol):
    """Pottery sherd silhouette stamped with an 8x8 symbol (see SHERD_SYMBOLS)."""
    pal = two("#B5683F", "#7A4226")
    base = art(SHERD_ROWS, pal)
    return _stamp(base, SHERD_SYMBOLS[symbol], 4, 4,
                  {"A": P("#9A522F")["B"], "X": P("#C87A52")["L"]})


# ---------------------------------------------------------------------------
# Armor trim smithing templates
# ---------------------------------------------------------------------------
TRIM_ROWS = """
................
..OOOOOOOOOOOO..
..OLLLLLLLLLLO..
..OLBBBBBBBBDO..
..OLB........O..
..OLB........O..
..OLB........O..
..OLB........O..
..OLB........O..
..OLB........O..
..OLB........O..
..OLBBBBBBBBDO..
..OLLLLLLLLLLO..
..OOOOOOOOOOOO..
................
................
"""

TRIM_PALETTES = {
    "Bolt": ("#3A3A44", "#E08A4A"),
    "Coast": ("#2C4248", "#5CC8C0"),
    "Dune": ("#5C4A2E", "#E8B840"),
    "Eye": ("#2C4A36", "#58C878"),
    "Flow": ("#2C4A4C", "#50C8D8"),
    "Host": ("#4C4032", "#E8C888"),
    "Raiser": ("#3A3A42", "#B8C0C8"),
    "Rib": ("#2C2432", "#C088E0"),
    "Sentry": ("#3A3A3A", "#A0A0A0"),
    "Shaper": ("#4C3A2A", "#D88A60"),
    "Silence": ("#26262E", "#D8C860"),
    "Snout": ("#4C323A", "#E890A0"),
    "Spire": ("#362A4C", "#B088E8"),
    "Tide": ("#28424C", "#58B8E0"),
    "Vex": ("#2E3E4C", "#68D8E8"),
    "Ward": ("#2E3A2E", "#78B860"),
    "Wayfinder": ("#403C34", "#E8E0C0"),
    "Wild": ("#3A3A2A", "#A8C060"),
    "Netherite Upgrade": ("#2C2428", "#B08088"),
}

TRIM_MASKS = {
    "Bolt": [
        "....AA",
        "...AA.",
        "..AA..",
        ".AA...",
        "AA....",
        "A.....",
    ],
    "Coast": [
        "......",
        ".AAAA.",
        "A....A",
        ".AAAA.",
        "A....A",
        "......",
    ],
    "Dune": [
        "......",
        "..AA..",
        ".AAAA.",
        "AAAAAA",
        "..AA..",
        ".AAAA.",
    ],
    "Eye": [
        "..AA..",
        ".AAAA.",
        "AA..AA",
        "AA..AA",
        ".AAAA.",
        "..AA..",
    ],
    "Flow": [
        ".AAAA.",
        "A....A",
        "..AAA.",
        ".A....",
        "A.....",
        ".AAAAA",
    ],
    "Host": [
        "AAAAAA",
        "A.AA.A",
        "AAAAAA",
        ".AAAA.",
        "..AA..",
        "......",
    ],
    "Raiser": [
        "A....A",
        "AA..AA",
        ".AAAA.",
        "..AA..",
        "..AA..",
        "......",
    ],
    "Rib": [
        ".AAAA.",
        "A.....",
        ".AAA..",
        ".AAA..",
        "A.....",
        ".AAAA.",
    ],
    "Sentry": [
        "A.A.A.",
        "AAAAAA",
        "AAAAAA",
        ".AAAA.",
        ".AAAA.",
        ".AAAA.",
    ],
    "Shaper": [
        "AAAAAA",
        "AAAAAA",
        "..AA..",
        "..AA..",
        "..AA..",
        "..AA..",
    ],
    "Silence": [
        "..AA..",
        ".AAAA.",
        "AA..AA",
        "AAAAAA",
        "A.AA.A",
        "A....A",
    ],
    "Snout": [
        "......",
        "AAAAAA",
        "A.AA.A",
        "A.AA.A",
        "AAAAAA",
        "......",
    ],
    "Spire": [
        "..AA..",
        "..AA..",
        ".AAAA.",
        ".AAAA.",
        "AAAAAA",
        "AAAAAA",
    ],
    "Tide": [
        "....AA",
        "...AAA",
        "..AAAA",
        ".AAAAA",
        "AAAAAA",
        "A.AA.A",
    ],
    "Vex": [
        "..AA..",
        ".AAAA.",
        "AAAAAA",
        "A.AA.A",
        "..AA..",
        "..AA..",
    ],
    "Ward": [
        "AAAAAA",
        "AAAAAA",
        "A.AA.A",
        "AAAAAA",
        ".AAAA.",
        "..AA..",
    ],
    "Wayfinder": [
        "..AA..",
        ".AAAA.",
        "..AA..",
        "AAAAAA",
        "..AA..",
        ".AAAA.",
    ],
    "Wild": [
        ".A..A.",
        "AAAAAA",
        ".AAAA.",
        "..AA..",
        ".AAAA.",
        "A.AA.A",
    ],
    "Netherite Upgrade": [
        "..AA..",
        ".AAAA.",
        "AAAAAA",
        "..AA..",
        "..AA..",
        "AAAAAA",
    ],
}


def trim(pattern):
    """Smithing template tablet. pattern in TRIM_PALETTES / TRIM_MASKS."""
    body, accent = TRIM_PALETTES[pattern]
    pal = P(body)
    spr = art(TRIM_ROWS, pal)
    return _stamp(spr, TRIM_MASKS[pattern], 5, 5, {"A": accent})


# ---------------------------------------------------------------------------
# Banner patterns
# ---------------------------------------------------------------------------
BANNER_ROWS = """
................
..OOOOOOOOOOOO..
..OWWWWWWWWWWO..
..OWLLLLLLLLDO..
..OWLLLLLLLLDO..
..OWLLLLLLLLDO..
..OWLLLLLLLLDO..
..OWLLLLLLLLDO..
..OWLLLLLLLLDO..
..OWLLLLLLLLDO..
..OWLLLLLLLLDO..
..OWLLLLLLLLDO..
..OWBBBBBBBBDO..
..OOOOOOOOOOOO..
................
................
"""

BANNER_ACCENTS = {
    "Bordure Indented": "#8A4AB8",
    "Creeper Charge": "#3CA83C",
    "Field Masoned": "#8A6A4A",
    "Flow": "#3AA8B8",
    "Flower Charge": "#D85A88",
    "Globe": "#3A78C8",
    "Guster": "#6A8AD8",
    "Skull Charge": "#50505A",
    "Snout": "#E08098",
    "Thing": "#C85A3A",
}

BANNER_MASKS = {
    "Bordure Indented": [
        ".AAAAAA.",
        "A......A",
        "A.AAAA.A",
        "A.A..A.A",
        "A.A..A.A",
        "A.AAAA.A",
        "A......A",
        ".AAAAAA.",
    ],
    "Creeper Charge": [
        "........",
        ".A....A.",
        ".AA..AA.",
        ".AA..AA.",
        "..AAAA..",
        "..AAAA..",
        "..A..A..",
        "........",
    ],
    "Field Masoned": [
        "AAAAAAAA",
        "........",
        "A.A.A.A.",
        "AAAAAAAA",
        "........",
        "A.A.A.A.",
        "AAAAAAAA",
        "........",
    ],
    "Flow": [
        "..AAAA..",
        ".A....A.",
        "A.......",
        ".AAAAA..",
        ".....A..",
        "A....A..",
        ".AAAA...",
        "........",
    ],
    "Flower Charge": [
        "...AA...",
        ".AAAAA..",
        "..AAA...",
        ".A.A.A..",
        "A..A..A.",
        "...A....",
        "..AAA...",
        "........",
    ],
    "Globe": [
        "..AAAA..",
        ".AA..AA.",
        "A.A..A.A",
        "A.AAAA.A",
        "A.AAAA.A",
        "A.A..A.A",
        ".AA..AA.",
        "..AAAA..",
    ],
    "Guster": [
        "AAAAAAAA",
        ".AAAAAA.",
        "..AAAA..",
        ".AAAAAA.",
        "..AAAA..",
        "...AA...",
        "..AAA...",
        "........",
    ],
    "Skull Charge": [
        "..AAAA..",
        ".AAAAAA.",
        "AAAAAAAA",
        "A.A..A.A",
        "A.A..A.A",
        "AAAAAAAA",
        ".AAAAAA.",
        "..A..A..",
    ],
    "Snout": [
        "........",
        "AAAAAAAA",
        "A.A..A.A",
        "A.A..A.A",
        "AAAAAAAA",
        "AAAAAAAA",
        ".AAAAAA.",
        "........",
    ],
    "Thing": [
        "..AAAA..",
        ".AAAAAA.",
        "AA.AA.AA",
        "AAAAAAAA",
        "AA.AA.AA",
        ".AAAAAA.",
        "..A..A..",
        "........",
    ],
}


def banner_pattern(kind):
    """Banner pattern scroll stamped with an 8x8 mask."""
    spr = art(BANNER_ROWS, two("#E8D8B0", "#B09A6A", W="#F8F0DC"))
    return _stamp(spr, BANNER_MASKS[kind], 4, 4, {"A": BANNER_ACCENTS[kind]})


# ---------------------------------------------------------------------------
# Keys
# ---------------------------------------------------------------------------
KEY_ROWS = """
................
....OOOOOOOO....
...OLLLLLLLLO...
..OLLBBBBBBLLO..
..OLBO....OBLO..
..OLBO....OBLO..
..OLLBBBBBBLLO..
...OOLLLLLLOO...
.....OBBBBO.....
.....OBBBBO.....
.....OBBBO......
.....OBBO.......
.....OBBBOO.....
.....OBBOOLLO...
.....OBBBBBBO...
.....OOOOOOOO...
"""

KEY_PALETTES = {
    "trial": ("#B8BCC8", "#E8B840"),      # silver body, gold head already; accent not used
    "ominous": ("#3A4A7A", "#50E0E8"),
    "blue": ("#3C6AD8", "#A8D0FF"),
    "red": ("#C83A3A", "#FFB0A0"),
    "yellow": ("#E8C838", "#FFF0A0"),
    "shimmering": ("#C078E8", "#F8E8FF"),
}


def key(kind="trial"):
    """Key with a round bow and two teeth.  kind in KEY_PALETTES."""
    base, accent = KEY_PALETTES[kind]
    pal = P(base)
    pal["X"] = hexc(accent)
    spr = art(KEY_ROWS, pal)
    return spr


# ---------------------------------------------------------------------------
# NBT tags (joke items): paper label with a hole + type symbol
# ---------------------------------------------------------------------------
TAG_ROWS = """
.......OO.......
......O..O......
......O..O......
.....OO..OO.....
..OOOOOOOOOOOO..
..OLLLLLLLLLLO..
..OLBBBBBBBBDO..
..OLBBBBBBBBDO..
..OLBBBBBBBBDO..
..OLBBBBBBBBDO..
..OLBBBBBBBBDO..
..OLBBBBBBBBDO..
..OLBBBBBBBBDO..
..OBBBBBBBBBDO..
..OOOOOOOOOOOO..
................
"""

TAG_MASKS = {
    "Byte Tag": [
        "........",
        "..AAAA..",
        "..AAAA..",
        "..AAAA..",
        "..AAAA..",
        "........",
        "........",
        "........",
    ],
    "Short Tag": [
        "........",
        "........",
        "........",
        ".AAAAAA.",
        ".AAAAAA.",
        "........",
        "........",
        "........",
    ],
    "Int Tag": [
        "...AA...",
        "........",
        "...AA...",
        "...AA...",
        "...AA...",
        "...AA...",
        "...AA...",
        "........",
    ],
    "Long Tag": [
        "........",
        "........",
        "........",
        "AAAAAAAA",
        "AAAAAAAA",
        "........",
        "........",
        "........",
    ],
    "Float Tag": [
        "........",
        "........",
        "..AAAA..",
        ".A....A.",
        "......A.",
        "..AAAA..",
        ".A......",
        ".AAAAAA.",
    ],
    "Double Tag": [
        "........",
        "........",
        ".AAAAAA.",
        "........",
        ".AAAAAA.",
        "........",
        "........",
        "........",
    ],
    "String Tag": [
        "........",
        ".AA..AA.",
        "A..AA..A",
        "........",
        ".AA..AA.",
        "A..AA..A",
        "........",
        "........",
    ],
    "List Tag": [
        ".A...AA.",
        ".A...AA.",
        "........",
        ".A...AA.",
        ".A...AA.",
        "........",
        ".A...AA.",
        ".A...AA.",
    ],
    "Compound Tag": [
        "..AA..AA",
        ".A....A.",
        ".A......",
        ".A......",
        ".A......",
        ".A......",
        ".A....A.",
        "..AA..AA",
    ],
    "Tag": [
        ".A.A.A..",
        "AAAAAAAA",
        ".A.A.A..",
        ".A.A.A..",
        "AAAAAAAA",
        ".A.A.A..",
        "........",
        "........",
    ],
}


def nbt_tag(kind):
    """NBT tag item: paper label with a hole and a type symbol."""
    pal = two("#E8D8B0", "#B09A6A", W="#F8F0DC")
    spr = art(TAG_ROWS, pal)
    return _stamp(spr, TAG_MASKS[kind], 4, 5, {"A": "#5A4630"})
