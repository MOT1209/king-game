"""Core helpers: colours, 16x16 sprites, glyph grids.

All sprites are kept *top-down* as numpy RGBA float arrays of shape (16, 16, 4)
(alpha 0 = transparent).  Blender-specific flipping happens in the build script.
"""
import numpy as np

SIZE = 16


# ---------------------------------------------------------------------------
# Colour helpers (tuples are 0-255 ints unless noted)
# ---------------------------------------------------------------------------
def hexc(h):
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def clamp8(v):
    return int(max(0, min(255, round(v))))


def mix(a, b, t):
    return tuple(clamp8(a[i] * (1 - t) + b[i] * t) for i in range(3))


def mul(c, f):
    return tuple(clamp8(v * f) for v in c)


def lighten(c, t):
    return mix(c, (255, 255, 255), t)


def darken(c, t):
    return mix(c, (0, 0, 0), t)


def rgb01(c):
    if len(c) == 4:
        return (c[0] / 255.0, c[1] / 255.0, c[2] / 255.0, c[3] / 255.0)
    return (c[0] / 255.0, c[1] / 255.0, c[2] / 255.0, 1.0)


def auto_pal(base, outline_f=0.30, dark_f=0.62, light_f=1.16, hl_t=0.5):
    """Five-step shading ramp for a base colour (O outline, D dark, B base, L light, W highlight)."""
    return {
        "O": mul(base, outline_f),
        "D": mul(base, dark_f),
        "B": tuple(base),
        "L": tuple(clamp8(v * light_f) for v in base),
        "W": lighten(base, hl_t),
    }


def extend_pal(pal, **extra):
    p = dict(pal)
    for k, v in extra.items():
        p[k] = v
    return p


# ---------------------------------------------------------------------------
# Classic Minecraft colour names
# ---------------------------------------------------------------------------
DYE_COLORS = {
    "white": "F9FFFE",
    "light_gray": "9D9D97",
    "gray": "474F52",
    "black": "1D1D21",
    "brown": "835432",
    "red": "B02E26",
    "orange": "F9801D",
    "yellow": "FED83D",
    "lime": "80C71F",
    "green": "5E7C16",
    "cyan": "169C9C",
    "light_blue": "3AB3DA",
    "blue": "3C44AA",
    "purple": "8932B8",
    "magenta": "C74EBD",
    "pink": "F38BAA",
}
DYE_NAMES = ["white", "light_gray", "gray", "black", "brown", "red", "orange", "yellow",
             "lime", "green", "cyan", "light_blue", "blue", "purple", "magenta", "pink"]
DYE_PRETTY = {k: " ".join(w.capitalize() for w in k.split("_")) for k in DYE_NAMES}
PRETTY_TO_DYE = {v: k for k, v in DYE_PRETTY.items()}

# Standard terracotta colours (Minecraft)
TERRACOTTA = {
    "white": "D1B2A1", "light_gray": "8E7870", "gray": "3A2C24", "black": "251610",
    "brown": "4D3223", "red": "8E3C2F", "orange": "A15325", "yellow": "B88423",
    "lime": "677534", "green": "4C532A", "cyan": "575B5B", "light_blue": "715B55",
    "blue": "4A3B5B", "purple": "764656", "magenta": "95576C", "pink": "A04D4E",
}

METALS = {
    "iron": {"O": (60, 62, 68), "D": (124, 126, 132), "B": (196, 198, 204), "L": (228, 230, 236), "W": (248, 248, 252)},
    "gold": {"O": (110, 72, 10), "D": (176, 122, 20), "B": (238, 190, 48), "L": (252, 224, 100), "W": (255, 246, 180)},
    "copper": {"O": (100, 52, 34), "D": (158, 88, 60), "B": (206, 124, 88), "L": (236, 164, 124), "W": (252, 206, 174)},
    "diamond": {"O": (20, 70, 84), "D": (26, 112, 124), "B": (62, 196, 190), "L": (140, 240, 235), "W": (224, 255, 253)},
    "emerald": {"O": (12, 76, 38), "D": (22, 128, 62), "B": (62, 196, 102), "L": (124, 236, 150), "W": (214, 255, 222)},
    "netherite": {"O": (26, 22, 26), "D": (58, 50, 58), "B": (92, 82, 90), "L": (128, 116, 124), "W": (166, 154, 162)},
    "lapis": {"O": (18, 30, 84), "D": (30, 52, 132), "B": (54, 86, 188), "L": (104, 140, 228), "W": (176, 202, 250)},
    "redstone": {"O": (76, 8, 6), "D": (128, 18, 12), "B": (188, 34, 24), "L": (232, 82, 60), "W": (255, 160, 140)},
    "quartz": {"O": (128, 116, 104), "D": (196, 184, 168), "B": (236, 228, 214), "L": (248, 244, 234), "W": (255, 255, 252)},
    "amethyst": {"O": (52, 30, 88), "D": (92, 58, 152), "B": (140, 98, 206), "L": (186, 150, 238), "W": (228, 208, 252)},
    "resin": {"O": (110, 46, 8), "D": (176, 82, 16), "B": (226, 118, 32), "L": (246, 162, 76), "W": (255, 210, 150)},
    "sulfur": {"O": (104, 88, 14), "D": (166, 146, 30), "B": (218, 198, 62), "L": (240, 226, 108), "W": (255, 248, 180)},
    "cinnabar": {"O": (84, 16, 14), "D": (140, 34, 28), "B": (192, 58, 46), "L": (232, 98, 80), "W": (255, 170, 150)},
    "clay": {"O": (92, 98, 108), "D": (134, 142, 152), "B": (170, 178, 188), "L": (200, 208, 216), "W": (228, 234, 240)},
    "brick": {"O": (92, 44, 36), "D": (134, 68, 54), "B": (176, 96, 76), "L": (204, 126, 104), "W": (232, 168, 148)},
}

WOODS = {
    # name: (planks, bark, leaves, sapling_leaf)
    "oak": ("B08A4E", "6E5532", "4E8E2C", "5E9E36"),
    "spruce": ("74583A", "3F2F1C", "3E6A3A", "4A7A42"),
    "birch": ("C9BA7C", "D6D2C8", "6FA34A", "78AC50"),
    "jungle": ("AA7C58", "5A462C", "3F8F2A", "4E9C32"),
    "acacia": ("B4613A", "6A6459", "5E8C2E", "6E9C36"),
    "dark_oak": ("4C3419", "302214", "2F6A1E", "3C7A26"),
    "mangrove": ("7A3B36", "5C3830", "3E7A2A", "4E8A32"),
    "cherry": ("DCB8B2", "3E2436", "F0A7B8", "F6B8C8"),
    "pale_oak": ("DCCBA6", "5F5B57", "7C9A63", "8AAA70"),
    "poplar": ("C6B26C", "6A6450", "8FA23C", "A0B448"),
    "crimson": ("6A2C3E", "5C1F28", "7A0E0E", "8A1A16"),
    "warped": ("2A6A66", "3A2A4A", "1A7A78", "2A8A88"),
    "bamboo": ("C5B45E", "7F9E3A", "6FA02E", "7FB03A"),
}
WOOD_PRETTY = {
    "oak": "Oak", "spruce": "Spruce", "birch": "Birch", "jungle": "Jungle", "acacia": "Acacia",
    "dark_oak": "Dark Oak", "mangrove": "Mangrove", "cherry": "Cherry", "pale_oak": "Pale Oak",
    "poplar": "Poplar", "crimson": "Crimson", "warped": "Warped", "bamboo": "Bamboo",
}
PRETTY_TO_WOOD = {v: k for k, v in WOOD_PRETTY.items()}


# ---------------------------------------------------------------------------
# Glyph grid helpers (ASCII 16x16 pixel art)
# ---------------------------------------------------------------------------
def check_rows(rows, w=16, h=16):
    if len(rows) != h:
        raise ValueError("sprite must have %d rows, got %d" % (h, len(rows)))
    for i, r in enumerate(rows):
        if len(r) != w:
            raise ValueError("row %d must have %d chars, got %d (%r)" % (i, w, len(r), r))
    return rows


def sprite(rows, pal):
    """ASCII rows + palette {char: (r,g,b)} -> (16,16,4) RGBA float array, top-down."""
    check_rows(rows)
    out = np.zeros((SIZE, SIZE, 4), dtype=np.float32)
    missing = set()
    for y, line in enumerate(rows):
        for x, ch in enumerate(line):
            if ch == ".":
                continue
            c = pal.get(ch)
            if c is None:
                missing.add(ch)
                continue
            out[y, x] = rgb01(c)
    if missing:
        raise KeyError("missing palette chars: %s" % sorted(missing))
    return out


def blank():
    return np.zeros((SIZE, SIZE, 4), dtype=np.float32)


def grid(rows=None):
    if rows is None:
        return [["."] * SIZE for _ in range(SIZE)]
    check_rows(rows)
    return [list(r) for r in rows]


def put(g, x, y, ch):
    if 0 <= x < SIZE and 0 <= y < SIZE:
        g[y][x] = ch


def rect(g, x0, y0, x1, y1, ch):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            put(g, x, y, ch)


def rows_of(g):
    return ["".join(r) for r in g]


def glyph(rows, pal):
    return sprite(rows, pal)


def paste(dst, src, ox=0, oy=0):
    """Alpha-composite src sprite over dst at integer offset (top-down)."""
    h, w = src.shape[:2]
    for y in range(h):
        ty = y + oy
        if ty < 0 or ty >= dst.shape[0]:
            continue
        for x in range(w):
            tx = x + ox
            if tx < 0 or tx >= dst.shape[1]:
                continue
            a = src[y, x, 3]
            if a <= 0:
                continue
            if a >= 1.0:
                dst[ty, tx] = src[y, x]
            else:
                dst[ty, tx, :3] = dst[ty, tx, :3] * (1 - a) + src[y, x, :3] * a
                dst[ty, tx, 3] = min(1.0, dst[ty, tx, 3] + a * (1 - dst[ty, tx, 3]))
    return dst


def flip_h(spr):
    return spr[:, ::-1].copy()


def flip_v(spr):
    return spr[::-1].copy()


def recolor(spr, fn):
    """Apply fn(rgb tuple) -> rgb tuple to every opaque pixel."""
    out = spr.copy()
    m = out[..., 3] > 0
    for y, x in zip(*np.nonzero(m)):
        r, g, b = (int(round(v * 255)) for v in out[y, x, :3])
        out[y, x, :3] = rgb01(fn((r, g, b)))[:3]
    return out


def outline(spr, color=(0, 0, 0), alpha=0.55):
    """Add a 1px dark silhouette outline around opaque pixels (top-down)."""
    m = spr[..., 3] > 0
    edge = np.zeros_like(m)
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        sh = np.zeros_like(m)
        ys0, ys1 = max(0, dy), SIZE + min(0, dy)
        xs0, xs1 = max(0, dx), SIZE + min(0, dx)
        sh[ys0:ys1, xs0:xs1] = m[ys0 - dy:ys1 - dy, xs0 - dx:xs1 - dx]
        edge |= sh & ~m
    out = spr.copy()
    c = tuple(v / 255.0 for v in color[:3])
    out[edge, :3] = c
    out[edge, 3] = alpha
    return out


def trim_check(spr, name=""):
    if spr.shape != (SIZE, SIZE, 4):
        raise ValueError("bad sprite shape %r for %s" % (spr.shape, name))
    if not np.isfinite(spr).all():
        raise ValueError("non-finite pixels in %s" % name)
    return spr


def art(text, pal):
    """Flexible ASCII art -> sprite.  Strips common indentation, right-pads short
    lines with '.', rejects anything wider than 16 or not exactly 16 rows."""
    raw = text.strip("\n").split("\n")
    indents = [len(l) - len(l.lstrip(" ")) for l in raw if l.strip(" ")]
    cut = min(indents) if indents else 0
    lines = [l[cut:].rstrip() for l in raw]
    while lines and not lines[-1]:
        lines.pop()
    while lines and not lines[0]:
        lines.pop(0)
    if len(lines) != SIZE:
        raise ValueError("art must have 16 rows, got %d" % len(lines))
    lines = [l.ljust(SIZE, ".") for l in lines]
    for i, l in enumerate(lines):
        if len(l) != SIZE:
            raise ValueError("art row %d too wide (%d): %r" % (i, len(l), l))
    return sprite(lines, pal)


def P(base=None, **extra):
    """Palette helper: 5-step ramp for ``base`` + extra colour entries (hex or rgb)."""
    p = {}
    if base is not None:
        p = auto_pal(hexc(base) if isinstance(base, str) else base)
    for k, v in extra.items():
        key = k if len(k) == 1 else k.upper()
        p[key] = hexc(v) if isinstance(v, str) else v
    return p


def two(base, base2, **extra):
    """Primary ramp (O D B L W) + secondary ramp on lowercase (o d b l w, t=B)."""
    p = P(base)
    p2 = auto_pal(hexc(base2) if isinstance(base2, str) else base2)
    for k in "ODBLW":
        p[k.lower()] = p2[k]
    p["t"] = p2["B"]
    for k, v in extra.items():
        key = k if len(k) == 1 else k.upper()
        p[key] = hexc(v) if isinstance(v, str) else v
    return p


def merge_pal(*pals):
    out = {}
    for p in pals:
        out.update(p)
    return out


def flat_pal(**extra):
    """Palette without a base ramp."""
    return P(None, **extra)
