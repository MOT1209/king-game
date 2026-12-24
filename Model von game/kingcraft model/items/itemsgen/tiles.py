"""Procedural 16x16 block texture tiles (numpy, top-down rows)."""
import zlib
import numpy as np

from .core import hexc, mix, mul, lighten, darken, clamp8

SIZE = 16


def seed_of(s):
    return zlib.crc32(s.encode("utf-8")) & 0xFFFFFFFF


def rng_of(s):
    return np.random.RandomState(seed_of(s))


def ramp(base, f=(0.42, 0.68, 1.0, 1.17, 1.45)):
    if isinstance(base, str):
        base = hexc(base)
    return [tuple(clamp8(c * k) for c in base) for k in f]


def _pal_from_colors(colors):
    return [np.array(c, dtype=np.float32) / 255.0 for c in colors]


def _canvas(pal, shade=2):
    t = np.empty((SIZE, SIZE, 3), dtype=np.float32)
    t[:, :] = pal[shade]
    return t


def _put(t, pal, x, y, shade):
    if 0 <= x < SIZE and 0 <= y < SIZE:
        t[y, x] = pal[shade]


def _rect(t, pal, x0, y0, x1, y1, shade):
    for y in range(max(0, y0), min(SIZE - 1, y1) + 1):
        for x in range(max(0, x0), min(SIZE - 1, x1) + 1):
            t[y, x] = pal[shade]


def _blotches(t, pal, rng, n=10, sizes=((2, 2), (2, 3), (3, 2)), shades=(1, 3, 3)):
    for _ in range(n):
        w = rng.randint(sizes[0][0], sizes[-1][0] + 1)
        h = rng.randint(sizes[0][1], sizes[-1][1] + 1)
        x = rng.randint(0, SIZE - w + 1)
        y = rng.randint(0, SIZE - h + 1)
        shade = shades[rng.randint(0, len(shades))]
        _rect(t, pal, x, y, x + w - 1, y + h - 1, shade)


# ---------------------------------------------------------------------------
# Generic patterns.  Each takes a base colour (rgb tuple 0-255) and a seed str.
# Returns a (16,16,3) float32 tile.
# ---------------------------------------------------------------------------
def flat(base, seed="", amp=0.035, style="flat"):
    pal = _pal_from_colors(ramp(base))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    if style == "flat":
        for y in range(SIZE):
            for x in range(SIZE):
                r = rng.rand()
                if r < amp:
                    t[y, x] = pal[1]
                elif r > 1 - amp:
                    t[y, x] = pal[3]
    elif style == "terracotta":
        for y in range(SIZE):
            band = 2 if (y // 2) % 2 == 0 else 2
            for x in range(SIZE):
                r = rng.rand()
                if r < 0.10:
                    t[y, x] = pal[1]
                elif r < 0.18:
                    t[y, x] = pal[3]
        for _ in range(5):
            y = rng.randint(0, SIZE)
            x0 = rng.randint(0, SIZE - 4)
            for x in range(x0, min(SIZE, x0 + rng.randint(3, 7))):
                t[y, x] = pal[1]
    elif style == "wool":
        for by in range(SIZE // 2):
            for bx in range(SIZE // 2):
                v = (1, 2, 2, 3)[rng.randint(0, 4)]
                _rect(t, pal, bx * 2, by * 2, bx * 2 + 1, by * 2 + 1, v)
        for _ in range(10):
            _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), rng.choice((1, 3)))
    elif style == "concrete":
        for y in range(SIZE):
            for x in range(SIZE):
                r = rng.rand()
                if r < 0.04:
                    t[y, x] = pal[1]
                elif r < 0.07:
                    t[y, x] = pal[3]
    elif style == "blotch":
        _blotches(t, pal, rng, n=14, sizes=((2, 2), (3, 2), (3, 3)), shades=(1, 1, 3, 3, 3))
        for _ in range(8):
            _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), rng.choice((1, 4)))
    elif style == "fine":
        for y in range(SIZE):
            for x in range(SIZE):
                r = rng.rand()
                if r < 0.12:
                    t[y, x] = pal[1]
                elif r < 0.22:
                    t[y, x] = pal[3]
    return t


def wool(base, seed=""):
    return flat(base, seed, style="wool")


def concrete(base, seed=""):
    return flat(base, seed, style="concrete")


def terracotta(base, seed=""):
    return flat(base, seed, style="terracotta")


def planks(base, seed=""):
    pal = _pal_from_colors(ramp(base))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    for board in range(4):
        y0 = board * 4
        # grain streaks
        for y in range(3):
            for x in range(SIZE):
                r = rng.rand()
                if r < 0.16:
                    t[y0 + y, x] = pal[1]
                elif r < 0.32:
                    t[y0 + y, x] = pal[3]
        # top highlight of each board
        for x in range(SIZE):
            if rng.rand() < 0.75:
                t[y0, x] = pal[3]
        # seam at bottom row of the board
        t[y0 + 3, :] = pal[1]
        # end joint: vertical dark notch
        jx = int(rng.randint(1, SIZE - 1))
        for y in range(3):
            t[y0 + y, jx] = pal[0] if y == 2 else pal[1]
        if rng.rand() < 0.6:
            t[y0 + 1, jx] = pal[0]
    return t


def log_side(bark, seed=""):
    pal = _pal_from_colors(ramp(bark))
    rng = rng_of(seed or str(bark))
    t = _canvas(pal, 2)
    for x in range(SIZE):
        col = (1, 2, 2, 2, 3, 2)[rng.randint(0, 6)]
        for y in range(SIZE):
            r = rng.rand()
            v = col
            if r < 0.18:
                v = max(0, col - 1)
            elif r < 0.30:
                v = min(4, col + 1)
            t[y, x] = pal[v]
    # a knot
    if rng.rand() < 0.7:
        kx, ky = int(rng.randint(2, 12)), int(rng.randint(2, 12))
        _rect(t, pal, kx, ky, kx + 1, ky + 2, 0)
        _put(t, pal, kx + 2, ky + 1, 1)
    return t


def log_top(bark, wood, seed=""):
    pb = _pal_from_colors(ramp(bark))
    pw = _pal_from_colors(ramp(wood))
    t = np.empty((SIZE, SIZE, 3), dtype=np.float32)
    for y in range(SIZE):
        for x in range(SIZE):
            dx, dy = x - 7.5, y - 7.5
            d = max(abs(dx), abs(dy)) * 0.65 + ((dx * dx + dy * dy) ** 0.5) * 0.35
            if d > 6.6:
                t[y, x] = pb[1 + ((x + y) % 2)]
            else:
                ring = int(d)
                shade = 2 + (ring % 2)          # alternating rings
                if ring <= 1:
                    shade = 1
                t[y, x] = pw[shade]
    return t


def stripped_side(wood, seed=""):
    pal = _pal_from_colors(ramp(wood))
    rng = rng_of(seed or str(wood))
    t = _canvas(pal, 2)
    for x in range(SIZE):
        c = (2, 2, 3, 2, 3, 1)[rng.randint(0, 6)]
        for y in range(SIZE):
            v = c
            r = rng.rand()
            if r < 0.10:
                v = max(0, c - 1)
            elif r < 0.18:
                v = min(4, c + 1)
            t[y, x] = pal[v]
    return t


def stone(base, seed=""):
    pal = _pal_from_colors(ramp(base, (0.5, 0.74, 1.0, 1.13, 1.3)))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    _blotches(t, pal, rng, n=12, sizes=((2, 1), (3, 2), (2, 2)), shades=(1, 3, 3, 2))
    for _ in range(6):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), 1)
    for _ in range(4):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), 4)
    return t


def cobble(base, seed="", moss=None, deep=False):
    pal = _pal_from_colors(ramp(base, (0.42, 0.64, 1.0, 1.2, 1.45)))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 1)
    # jittered 4x4 lattice of stones
    for cy in range(4):
        for cx in range(4):
            w = rng.randint(2, 4)
            h = rng.randint(2, 4)
            x = cx * 4 + rng.randint(0, 2)
            y = cy * 4 + rng.randint(0, 2)
            sh = (2, 3, 3)[rng.randint(0, 3)]
            _rect(t, pal, x, y, x + w - 1, y + h - 1, sh)
            # highlight top-left, shadow bottom-right
            for i in range(w):
                _put(t, pal, x + i, y, 4 if i < w - 1 else sh)
                _put(t, pal, x + i, y + h, 0)
            for j in range(h):
                _put(t, pal, x, y + j, min(4, sh + 1))
                _put(t, pal, x + w, y + j, 0)
    if moss:
        pm = _pal_from_colors(ramp(moss))
        for _ in range(22):
            x, y = rng.randint(0, SIZE), rng.randint(0, SIZE)
            _put(t, pm, x, y, rng.choice((1, 2, 2, 3)))
            if rng.rand() < 0.5:
                _put(t, pm, (x + 1) % SIZE, y, 2)
    return t


def bricks(base, seed="", mortar=(150, 146, 140), bw=8, bh=4, offset=True, f=(0.5, 0.72, 1.0, 1.12, 1.3)):
    pal = _pal_from_colors(ramp(base, f))
    pm = _pal_from_colors([mortar])
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    for y in range(SIZE):
        row = y // bh
        yi = y % bh
        for x in range(SIZE):
            xo = x + ((bw // 2) if (offset and row % 2 == 1) else 0)
            col = xo // bw
            xi = xo % bw
            if yi == bh - 1 or xi == bw - 1:
                t[y, x] = pm[0]
            else:
                v = (2, 3, 2, 3, 1)[rng.randint(0, 5)]
                if yi == 0:
                    v = min(4, v + 1)
                t[y, x] = pal[v]
    return t


def stone_bricks(base, seed="", mossy=None, cracked=False, chiseled=False, f=(0.48, 0.72, 1.0, 1.14, 1.32)):
    pal = _pal_from_colors(ramp(base, f))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    if chiseled:
        # concentric square emblem
        for y in range(SIZE):
            for x in range(SIZE):
                edge = min(x, y, 15 - x, 15 - y)
                if edge == 0:
                    t[y, x] = pal[1]
                elif edge == 1:
                    t[y, x] = pal[3]
                elif edge == 2:
                    t[y, x] = pal[1]
                elif edge == 3:
                    t[y, x] = pal[3]
                else:
                    t[y, x] = pal[2 if (x + y) % 2 else 3]
        return t
    b = bricks(base, seed, mortar=tuple(pal[1] * 255), bw=8, bh=8, offset=True, f=f)
    t = b
    # bevel top rows of each brick
    for by in (0, 8):
        for x in range(SIZE):
            if not (x % 8 == 7):
                t[by, x] = pal[3]
    if cracked:
        for _ in range(2):
            x, y = rng.randint(1, 13), rng.randint(1, 13)
            for k in range(4):
                _put(t, pal, x + k, y + (k // 2), 0)
    if mossy:
        pm = _pal_from_colors(ramp(mossy))
        for _ in range(26):
            x, y = rng.randint(0, SIZE), rng.randint(0, SIZE)
            _put(t, pm, x, y, rng.choice((1, 2, 2, 3)))
    return t


def ore(stone_tile, gem, seed="", n=5):
    """Overlay gem clusters onto a copy of a stone tile."""
    t = stone_tile.copy()
    pal = _pal_from_colors(ramp(gem, (0.45, 0.7, 1.0, 1.25, 1.7)))
    rng = rng_of(seed)
    spots = [(2, 2), (10, 2), (5, 7), (11, 9), (2, 11), (8, 12)]
    order = rng.permutation(len(spots))
    for i in range(min(n, len(spots))):
        sx, sy = spots[order[i]]
        sx += int(rng.randint(0, 2))
        sy += int(rng.randint(0, 2))
        kind = rng.randint(0, 3)
        if kind == 0:
            shape = [(0, 0, 3), (1, 0, 2), (0, 1, 2), (1, 1, 1)]
        elif kind == 1:
            shape = [(0, 0, 4), (1, 0, 2), (2, 0, 1), (0, 1, 2), (1, 1, 1)]
        else:
            shape = [(0, 0, 2), (1, 0, 3), (0, 1, 1), (1, 1, 4), (2, 1, 2)]
        # dark rim under the gem
        for dx, dy, _s in shape:
            _put(t, pal, sx + dx + 1, sy + dy + 1, 0)
        for dx, dy, s in shape:
            _put(t, pal, sx + dx, sy + dy, s)
    return t


def leaves(base, seed="", holes=True):
    pal = _pal_from_colors(ramp(base, (0.34, 0.58, 1.0, 1.28, 1.62)))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 1)
    for _ in range(26):
        x, y = rng.randint(0, SIZE), rng.randint(0, SIZE)
        s = (2, 3, 3, 4)[rng.randint(0, 4)]
        _put(t, pal, x, y, s)
        if rng.rand() < 0.6:
            _put(t, pal, (x + 1) % SIZE, y, max(1, s - 1))
        if rng.rand() < 0.4:
            _put(t, pal, x, (y + 1) % SIZE, max(0, s - 1))
    if holes:
        for _ in range(9):
            _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), 0)
    return t


def metal_block(pal, seed=""):
    """pal: dict with O,D,B,L,W colours (0-255)."""
    p = [np.array(pal[k], dtype=np.float32) / 255.0 for k in "ODBLW"]
    t = _canvas(p, 2)
    # bevel
    for i in range(SIZE):
        t[0, i] = p[4] if i < 14 else p[3]
        t[i, 0] = p[4] if i < 14 else p[3]
        t[15, i] = p[1]
        t[i, 15] = p[1]
    for i in range(1, 15):
        t[1, i] = p[3]
        t[i, 1] = p[3]
        t[14, i] = p[1]
        t[i, 14] = p[1]
    # inner frame + diagonal shine
    for i in range(2, 14):
        t[2, i] = p[1]
        t[13, i] = p[3] if 2 < i < 11 else p[2]
        t[i, 2] = p[1]
        t[i, 13] = p[3] if 2 < i < 11 else p[2]
    for i in range(13):
        y = 3 + i
        x = 4 + (i * 2) // 3
        if 3 <= y <= 12:
            t[y, min(12, x)] = p[3]
            t[y, min(12, x + 1)] = p[4]
    for i in range(11):
        t[11 - (i // 2), 4 + i] = p[3]
    return t


def raw_block(pal, seed=""):
    p = [np.array(pal[k], dtype=np.float32) / 255.0 for k in "ODBLW"]
    rng = rng_of(seed)
    t = _canvas(p, 1)
    for _ in range(16):
        x, y = rng.randint(0, 13), rng.randint(0, 13)
        w, h = rng.randint(2, 4), rng.randint(2, 4)
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                corner = (xx in (x, x + w - 1)) and (yy in (y, y + h - 1))
                if corner:
                    continue
                if yy == y or xx == x:
                    t[yy, xx] = p[4] if (yy == y and xx - x < 2) else p[3]
                elif yy == y + h - 1 or xx == x + w - 1:
                    t[yy, xx] = p[1]
                else:
                    t[yy, xx] = p[2]
    return t


def glass(base=None, seed="", tinted=False):
    if tinted:
        pal = _pal_from_colors(ramp((44, 40, 46), (0.7, 0.85, 1.0, 1.25, 1.6)))
        t = _canvas(pal, 1)
        for y in range(SIZE):
            for x in range(SIZE):
                if (x + y) % 7 == 0:
                    t[y, x] = pal[2]
        return t
    b = base or (200, 230, 236)
    fillc = mix(b, (255, 255, 255), 0.55)
    edge = lighten(b, 0.35)
    shade = mul(b, 0.8)
    pal = _pal_from_colors([fillc, edge, shade, lighten(b, 0.7)])
    rng = rng_of(seed or "glass")
    t = _canvas(pal, 0)
    for i in range(SIZE):
        t[0, i] = pal[3] if i % 5 != 4 else pal[1]
        t[15, i] = pal[1]
        t[i, 0] = pal[3] if i % 5 != 4 else pal[1]
        t[i, 15] = pal[1]
    # diagonal shine streaks
    for k in (0, 1):
        for i in range(4):
            x, y = 3 + i + k, 11 - i * 2 + k
            _put(t, pal, x, y, 3)
            _put(t, pal, x + 1, y - 1, 1)
            _put(t, pal, x + 2, y - 2, 3)
    for _ in range(6):
        _put(t, pal, rng.randint(2, 14), rng.randint(2, 14), 2)
    return t


def glazed(base, seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.7, 1.0, 1.3, 1.75)))
    acc = _pal_from_colors(ramp(mix(base, (255, 240, 200), 0.6), (0.5, 0.75, 1.0, 1.2, 1.5)))
    rng = rng_of(seed)
    kind = rng.randint(0, 4)
    t = _canvas(pal, 2)
    for y in range(SIZE):
        for x in range(SIZE):
            if kind == 0:      # medallion
                d = max(abs(x - 7.5), abs(y - 7.5))
                if 3 <= d < 4.5:
                    t[y, x] = acc[3]
                elif d < 1.5:
                    t[y, x] = acc[1]
                elif d < 3:
                    t[y, x] = acc[2]
                elif d >= 5.5:
                    t[y, x] = pal[1]
            elif kind == 1:    # diagonal bands
                k = (x + y) % 8
                if k in (0, 1):
                    t[y, x] = acc[3]
                elif k in (2,):
                    t[y, x] = pal[1]
                elif k in (4, 5):
                    t[y, x] = pal[3]
            elif kind == 2:    # checker diamonds
                k = ((x // 2) + (y // 2)) % 4
                t[y, x] = (pal[2], acc[2], pal[3], acc[3])[k]
            else:              # stripes + dots
                if x % 4 in (0, 1):
                    t[y, x] = acc[2]
                elif x % 4 == 2:
                    t[y, x] = pal[1]
                if y % 4 == 1 and x % 2 == 0:
                    t[y, x] = acc[4]
    # dark border
    for i in range(SIZE):
        t[0, i] = pal[1]
        t[15, i] = pal[1]
        t[i, 0] = pal[1]
        t[i, 15] = pal[1]
    return t


def sandstone(base, kind="normal", seed=""):
    pal = _pal_from_colors(ramp(base, (0.5, 0.74, 1.0, 1.12, 1.3)))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    if kind == "normal":
        for x in range(SIZE):
            t[0, x] = pal[3]
            t[1, x] = pal[3] if rng.rand() < 0.6 else pal[2]
            t[2, x] = pal[2]
            t[3, x] = pal[3] if rng.rand() < 0.3 else pal[2]
            t[15, x] = pal[1]
            t[14, x] = pal[1] if rng.rand() < 0.5 else pal[2]
        for y in range(4, 14):
            for x in range(SIZE):
                r = rng.rand()
                if r < 0.12:
                    t[y, x] = pal[1]
                elif r < 0.2:
                    t[y, x] = pal[3]
    elif kind == "smooth":
        for i in range(SIZE):
            t[0, i] = pal[4]
            t[i, 0] = pal[3]
            t[15, i] = pal[1]
            t[i, 15] = pal[1]
        for y in range(2, 14, 3):
            for x in range(2, 14):
                if rng.rand() < 0.4:
                    t[y, x] = pal[3]
    elif kind == "cut":
        for y in range(SIZE):
            for x in range(SIZE):
                if y in (0, 5, 10, 15) or x in (0, 15):
                    t[y, x] = pal[1]
                elif y in (1, 6, 11):
                    t[y, x] = pal[3]
    elif kind == "chiseled":
        for y in range(SIZE):
            for x in range(SIZE):
                edge = min(x, y, 15 - x, 15 - y)
                t[y, x] = (pal[3], pal[1], pal[2])[min(edge, 2)]
        # small glyph: two eyes + mouth (creeper-ish carved motif)
        for x, y in [(4, 4), (5, 4), (4, 5), (10, 4), (11, 4), (10, 5), (6, 9), (7, 9), (8, 9), (9, 9), (7, 10), (8, 10), (5, 11), (10, 11)]:
            t[y, x] = pal[0]
    return t


def prismarine(base, kind="normal", seed=""):
    pal = _pal_from_colors(ramp(base, (0.42, 0.66, 1.0, 1.22, 1.5)))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    if kind == "bricks":
        return bricks(base, seed, mortar=tuple(pal[1] * 255), bw=8, bh=4, f=(0.42, 0.66, 1.0, 1.22, 1.5))
    for y in range(SIZE):
        for x in range(SIZE):
            # scale-like cells
            cx = (x + (2 if (y // 4) % 2 else 0)) // 4
            cy = y // 4
            v = (2, 3, 2, 1)[(cx * 3 + cy * 5 + (x % 4 == 0) + 2 * (y % 4 == 0)) % 4]
            t[y, x] = pal[v]
    for _ in range(10):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), 0)
    return t


def flat_smooth(base, seed="", f=(0.55, 0.8, 1.0, 1.08, 1.18)):
    pal = _pal_from_colors(ramp(base, f))
    t = _canvas(pal, 2)
    rng = rng_of(seed or str(base))
    for i in range(SIZE):
        t[0, i] = pal[3]
        t[i, 0] = pal[3]
        t[15, i] = pal[1]
        t[i, 15] = pal[1]
    for _ in range(10):
        _put(t, pal, rng.randint(2, 14), rng.randint(2, 14), rng.choice((1, 3)))
    return t


def pillar_side(base, seed=""):
    pal = _pal_from_colors(ramp(base, (0.5, 0.75, 1.0, 1.1, 1.25)))
    t = _canvas(pal, 2)
    for x in range(SIZE):
        c = 2
        if x % 4 == 0:
            c = 1
        elif x % 4 == 2:
            c = 3
        for y in range(SIZE):
            t[y, x] = pal[c]
    for i in range(SIZE):
        t[0, i] = pal[3]
        t[15, i] = pal[1]
        t[14, i] = pal[1]
    return t


def pillar_top(base, seed=""):
    pal = _pal_from_colors(ramp(base, (0.5, 0.75, 1.0, 1.1, 1.3)))
    t = _canvas(pal, 2)
    for y in range(SIZE):
        for x in range(SIZE):
            e = min(x, y, 15 - x, 15 - y)
            if e == 0:
                t[y, x] = pal[1]
            elif e == 1:
                t[y, x] = pal[3]
            elif e <= 3:
                t[y, x] = pal[2]
            elif e == 4:
                t[y, x] = pal[1]
    return t


def coral_block(base, seed="", dead=False):
    if dead:
        base = mix(base, (150, 145, 140), 0.62)
    pal = _pal_from_colors(ramp(base, (0.5, 0.74, 1.0, 1.18, 1.45)))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    for _ in range(14):
        x, y = rng.randint(1, 13), rng.randint(1, 13)
        s = rng.choice((1, 2))
        _rect(t, pal, x, y, x + s, y + s, 1)
        _put(t, pal, x + 1, y + 1, 0)
    for _ in range(10):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), 3)
    return t


def ice(base, seed="", kind="ice"):
    pal = _pal_from_colors(ramp(base, (0.55, 0.78, 1.0, 1.15, 1.45)))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    for _ in range(4):
        x, y = rng.randint(1, 10), rng.randint(4, 14)
        for k in range(rng.randint(3, 6)):
            _put(t, pal, x + k, y - k, 3)
            _put(t, pal, x + k, y - k + 1, 1)
    for _ in range(10):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), rng.choice((1, 3, 4)))
    return t


def snow(base=(238, 246, 250), seed=""):
    pal = _pal_from_colors(ramp(base, (0.7, 0.85, 1.0, 1.0, 1.0)))
    t = _canvas(pal, 2)
    rng = rng_of(seed or "snow")
    for _ in range(18):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), rng.choice((1, 2, 3)))
    return t


def blotch(base, seed="", f=(0.45, 0.7, 1.0, 1.15, 1.35), n=14, sizes=((2, 2), (3, 3))):
    pal = _pal_from_colors(ramp(base, f))
    rng = rng_of(seed or str(base))
    t = _canvas(pal, 2)
    _blotches(t, pal, rng, n=n, sizes=sizes, shades=(1, 1, 3, 3, 3))
    return t


def netherrack(base, seed=""):
    pal = _pal_from_colors(ramp(base, (0.42, 0.66, 1.0, 1.2, 1.4)))
    rng = rng_of(seed or "netherrack")
    t = _canvas(pal, 2)
    for _ in range(18):
        x, y = rng.randint(0, SIZE), rng.randint(0, SIZE)
        _put(t, pal, x, y, rng.choice((1, 1, 3)))
        if rng.rand() < 0.5:
            _put(t, pal, (x + 1) % SIZE, (y + 1) % SIZE, 1)
    for _ in range(5):
        y = rng.randint(1, 14)
        x = rng.randint(1, 11)
        _rect(t, pal, x, y, x + rng.randint(2, 4), y, 0)
    return t


def soul_sand(base, seed=""):
    pal = _pal_from_colors(ramp(base, (0.42, 0.68, 1.0, 1.2, 1.45)))
    rng = rng_of(seed or "soulsand")
    t = _canvas(pal, 2)
    for _ in range(5):
        x, y = rng.randint(1, 11), rng.randint(1, 13)
        for k in range(4):
            _put(t, pal, x + k, y + (k % 2), 0)
            _put(t, pal, x + k, y + 1 + (k % 2), 1)
    for _ in range(14):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), rng.choice((1, 3)))
    return t


def magma(base=(142, 60, 30), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.7, 1.0, 1.25, 1.5)))
    hot = _pal_from_colors(ramp((248, 150, 44), (0.6, 0.8, 1.0, 1.25, 1.6)))
    rng = rng_of(seed or "magma")
    t = _canvas(pal, 1)
    for _ in range(12):
        x, y = rng.randint(0, 13), rng.randint(0, 13)
        n = rng.randint(2, 5)
        for k in range(n):
            _put(t, pal, x + k, y, 2)
            _put(t, pal, x + k, y + 1, 3)
        _put(t, hot, x + 1, y, 4)
        _put(t, hot, x + 2, y, 3)
    return t


def glowstone(base=(201, 166, 90), seed=""):
    pal = _pal_from_colors(ramp(base, (0.5, 0.72, 1.0, 1.2, 1.5)))
    hot = _pal_from_colors(ramp((255, 236, 150), (0.6, 0.8, 1.0, 1.2, 1.5)))
    rng = rng_of(seed or "glowstone")
    t = _canvas(pal, 1)
    for _ in range(16):
        x, y = rng.randint(0, 14), rng.randint(0, 14)
        _rect(t, hot, x, y, x + 1, y + 1, 3)
        _put(t, hot, x, y, 4)
        _put(t, pal, x + 2, y + 2, 0)
    return t


def shroomlight(base=(240, 138, 60), seed=""):
    pal = _pal_from_colors(ramp(base, (0.5, 0.72, 1.0, 1.18, 1.45)))
    rng = rng_of(seed or "shroomlight")
    t = _canvas(pal, 2)
    for _ in range(9):
        x, y = rng.randint(0, 13), rng.randint(0, 13)
        _rect(t, pal, x, y, x + 2, y + 2, 4)
        _put(t, pal, x + 3, y + 3, 1)
    return t


def froglight(base, seed=""):
    pal = _pal_from_colors(ramp(base, (0.55, 0.78, 1.0, 1.12, 1.35)))
    t = _canvas(pal, 2)
    for y in range(SIZE):
        for x in range(SIZE):
            d = abs(x - 7.5) + abs(y - 7.5)
            if d < 4:
                t[y, x] = pal[4]
            elif d < 8:
                t[y, x] = pal[3]
            elif d > 12:
                t[y, x] = pal[1]
    return t


def sea_lantern(base=(168, 216, 204), seed=""):
    pal = _pal_from_colors(ramp(base, (0.55, 0.78, 1.0, 1.12, 1.4)))
    t = _canvas(pal, 1)
    for y in range(SIZE):
        for x in range(SIZE):
            e = min(x, y, 15 - x, 15 - y)
            if e == 0:
                t[y, x] = pal[1]
            elif e <= 2:
                t[y, x] = pal[3]
            elif e <= 4:
                t[y, x] = pal[4] if (x + y) % 3 else pal[2]
            else:
                t[y, x] = pal[4] if (x + y) % 2 else pal[3]
    return t


def sculk(base=(12, 42, 48), seed=""):
    pal = _pal_from_colors(ramp(base, (0.6, 0.85, 1.0, 1.5, 2.2)))
    rng = rng_of(seed or "sculk")
    t = _canvas(pal, 1)
    for _ in range(12):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), rng.choice((2, 3, 4)))
        if rng.rand() < 0.4:
            _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), 3)
    return t


def grass_top(base=(94, 157, 52), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.68, 1.0, 1.18, 1.4)))
    rng = rng_of(seed or "grasstop")
    t = _canvas(pal, 2)
    _blotches(t, pal, rng, n=16, sizes=((1, 2), (2, 2)), shades=(1, 3, 3, 3))
    for _ in range(10):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), 4)
    return t


def dirt(base=(122, 84, 51), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.7, 1.0, 1.15, 1.35)))
    rng = rng_of(seed or "dirt")
    t = _canvas(pal, 2)
    _blotches(t, pal, rng, n=12, sizes=((2, 2), (3, 2)), shades=(1, 1, 3))
    for _ in range(10):
        _put(t, pal, rng.randint(0, SIZE), rng.randint(0, SIZE), rng.choice((0, 1, 3)))
    return t


def dirt_topped(base_tile, top_rgb, seed="", depth=(2, 5)):
    """Dirt tile with a ragged top layer of top_rgb (grass, podzol, mycelium, nylium)."""
    t = base_tile.copy()
    pal = _pal_from_colors(ramp(top_rgb, (0.45, 0.68, 1.0, 1.18, 1.42)))
    rng = rng_of(seed or str(top_rgb))
    for x in range(SIZE):
        d = rng.randint(depth[0], depth[1] + 1)
        for y in range(d):
            c = 2
            if y == 0:
                c = 3
            elif y == d - 1:
                c = 1
            elif rng.rand() < 0.25:
                c = rng.choice((1, 3, 4))
            t[y, x] = pal[c]
        if rng.rand() < 0.4 and d < 15:
            t[d, x] = pal[1]
    return t


def hay_side(base=(196, 160, 40), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.7, 1.0, 1.15, 1.4)))
    rng = rng_of(seed or "hay")
    t = _canvas(pal, 2)
    for x in range(SIZE):
        for y in range(SIZE):
            if rng.rand() < 0.22:
                t[y, x] = pal[rng.choice((1, 3))]
    for y in (2, 3, 11, 12):
        for x in range(SIZE):
            t[y, x] = pal[0] if y in (3, 12) else pal[1]
    return t


def hay_top(base=(196, 160, 40), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.7, 1.0, 1.15, 1.4)))
    t = _canvas(pal, 2)
    for y in range(SIZE):
        for x in range(SIZE):
            d = int(max(abs(x - 7.5), abs(y - 7.5)))
            t[y, x] = pal[(1, 3, 2, 3, 1, 2, 3, 1)[d % 8]]
    return t


def bone_block(base=(226, 220, 200), kind="side", seed=""):
    pal = _pal_from_colors(ramp(base, (0.55, 0.8, 1.0, 1.05, 1.12)))
    t = _canvas(pal, 2)
    if kind == "side":
        for x in range(0, SIZE, 4):
            for y in range(SIZE):
                t[y, x] = pal[1] if (y // 3) % 2 == 0 else pal[3]
                if x + 3 < SIZE:
                    t[y, x + 3] = pal[1]
    else:
        for y in range(SIZE):
            for x in range(SIZE):
                e = min(x, y, 15 - x, 15 - y)
                if e == 0:
                    t[y, x] = pal[1]
                elif e == 1:
                    t[y, x] = pal[3]
                elif e == 2:
                    t[y, x] = pal[1]
                else:
                    t[y, x] = pal[2 if ((x + y) % 5) else 3]
    return t


def cactus_side(base=(72, 126, 42), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.68, 1.0, 1.18, 1.42)))
    t = _canvas(pal, 2)
    for x in range(SIZE):
        if x % 4 == 0:
            for y in range(SIZE):
                t[y, x] = pal[1]
        elif x % 4 == 2:
            for y in range(SIZE):
                t[y, x] = pal[3]
    for y in (2, 7, 12):
        for x in (1, 5, 9, 13):
            t[y, x] = pal[0]
            t[y + 1, x] = pal[4]
    return t


def cactus_top(base=(72, 126, 42), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.68, 1.0, 1.18, 1.42)))
    t = _canvas(pal, 2)
    for y in range(SIZE):
        for x in range(SIZE):
            e = min(x, y, 15 - x, 15 - y)
            if e < 2:
                t[y, x] = pal[1]
            elif e < 4:
                t[y, x] = pal[3]
            elif e < 6:
                t[y, x] = pal[4] if e == 5 else pal[2]
            else:
                t[y, x] = pal[3 if (x + y) % 2 else 2]
    return t


def pumpkin_side(base=(198, 112, 24), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.7, 1.0, 1.15, 1.38)))
    t = _canvas(pal, 2)
    for x in range(SIZE):
        for y in range(SIZE):
            c = 2
            if x % 4 == 0:
                c = 1
            elif x % 4 == 2:
                c = 3
            t[y, x] = pal[c]
    return t


def pumpkin_top(base=(198, 112, 24), seed=""):
    pal = _pal_from_colors(ramp(base, (0.45, 0.7, 1.0, 1.15, 1.38)))
    stem = _pal_from_colors(ramp((110, 96, 40), (0.5, 0.75, 1.0, 1.1, 1.3)))
    t = _canvas(pal, 2)
    for y in range(SIZE):
        for x in range(SIZE):
            d = max(abs(x - 7.5), abs(y - 7.5))
            t[y, x] = pal[1] if d > 6.5 else (pal[3] if ((int(d) + (x > y)) % 2) else pal[2])
    for y in range(6, 10):
        for x in range(6, 10):
            t[y, x] = stem[1 if (x in (6, 9) or y in (6, 9)) else 2]
    return t


def melon_side(base=(124, 152, 44), seed=""):
    pal = _pal_from_colors(ramp(base, (0.42, 0.68, 1.0, 1.18, 1.4)))
    t = _canvas(pal, 2)
    for x in range(SIZE):
        for y in range(SIZE):
            if x % 5 in (0, 4):
                t[y, x] = pal[1] if (y + x) % 3 else pal[0]
            elif x % 5 == 2 and (y % 4 == 1):
                t[y, x] = pal[3]
    return t


def melon_top(base=(124, 152, 44), seed=""):
    pal = _pal_from_colors(ramp(base, (0.42, 0.68, 1.0, 1.18, 1.4)))
    t = _canvas(pal, 2)
    for y in range(SIZE):
        for x in range(SIZE):
            d = max(abs(x - 7.5), abs(y - 7.5))
            if d > 6.5:
                t[y, x] = pal[1]
            elif int(d) % 2 == 0:
                t[y, x] = pal[1] if (x + y) % 3 else pal[3]
            else:
                t[y, x] = pal[3] if (x - y) % 2 == 0 else pal[2]
    return t


def bookshelf(base=(176, 138, 78), seed="", chiseled=False):
    pal = _pal_from_colors(ramp(base, (0.5, 0.72, 1.0, 1.12, 1.3)))
    rng = rng_of(seed or "bookshelf")
    t = planks(base, "shelf" + seed)
    if chiseled:
        # wooden frame + 3 rows of books with gaps
        for y in range(SIZE):
            for x in range(SIZE):
                if x in (0, 15) or y in (0, 5, 10, 15):
                    t[y, x] = pal[1 if (x == 15 or y == 15) else 3]
        rows = [(1, 4), (6, 9), (11, 14)]
        for (y0, y1) in rows:
            x = 1
            while x < 15:
                w = rng.randint(1, 2)
                col = _pal_from_colors([(rng.randint(60, 220), rng.randint(40, 160), rng.randint(30, 140))])[0]
                for yy in range(y0, y1 + 1):
                    for xx in range(x, min(15, x + w)):
                        t[yy, xx] = col * (1.15 if yy == y0 else 1.0)
                        if yy == y1:
                            t[yy, xx] = col * 0.75
                x += w + (1 if rng.rand() < 0.35 else 0)
        return t
    # normal bookshelf: top & bottom plank rows + two rows of book spines
    for y in list(range(0, 3)) + list(range(13, 16)):
        for x in range(SIZE):
            t[y, x] = pal[2 if y % 2 else 3]
        if y in (2, 13):
            t[y, :] = pal[1]
    for (y0, y1) in [(3, 7), (8, 12)]:
        x = 0
        while x < SIZE:
            w = rng.randint(1, 2)
            col = _pal_from_colors([(rng.randint(70, 220), rng.randint(40, 150), rng.randint(30, 130))])[0]
            for xx in range(x, min(SIZE, x + w)):
                for yy in range(y0 + 1, y1):
                    t[yy, xx] = col * (1.18 if xx == x else 1.0)
                t[y0, xx] = col * 1.35
                t[y1, xx] = col * 0.6
            x += w
        for x in range(SIZE):
            t[y1, x] = pal[1]
    return t


# ---------------------------------------------------------------------------
# Small ASCII overlay helper for decorating tiles
# ---------------------------------------------------------------------------
def decorate(tile, rows, pal_map, ox=0, oy=0):
    """Draw ASCII rows onto a tile.  pal_map: {char: rgb or [shade indexes] or None}."""
    out = tile.copy()
    for y, line in enumerate(rows):
        for x, ch in enumerate(line):
            if ch == ".":
                continue
            c = pal_map.get(ch)
            if c is None:
                continue
            out[oy + y, ox + x] = (np.array(c, dtype=np.float32) / 255.0) if isinstance(c, tuple) else c
    return out

# ---------------------------------------------------------------------------
# Direct pixel helpers for special decorated tiles
# ---------------------------------------------------------------------------
def tpx(t, x, y, c, k=1.0):
    if 0 <= x < SIZE and 0 <= y < SIZE:
        t[y, x] = np.clip(np.array(c, dtype=np.float32) / 255.0 * k, 0.0, 1.0)


def trect(t, x0, y0, x1, y1, c, k=1.0):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            tpx(t, x, y, c, k)


def trows(t, rows, pal, ox=0, oy=0):
    for y, line in enumerate(rows):
        for x, ch in enumerate(line):
            if ch in ". ":
                continue
            c = pal[ch]
            tpx(t, ox + x, oy + y, c)
    return t


def tile(rows, pal):
    out = np.zeros((SIZE, SIZE, 3), dtype=np.float32)
    for y, line in enumerate(rows):
        for x, ch in enumerate(line):
            if ch in ". ":
                continue
            out[y, x] = np.clip(np.array(pal[ch], dtype=np.float32) / 255.0, 0.0, 1.0)
    return out


def mix_tile(a, b, mask):
    """Blend tile b over a where mask (16x16 float 0..1) is set."""
    out = a.copy()
    m = np.clip(mask, 0.0, 1.0)[..., None]
    out = out * (1.0 - m) + b * m
    return out
