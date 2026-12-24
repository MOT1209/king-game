"""Isometric 16x16 block-icon renderer (axis-aligned box models, ray cast per pixel).

A block model is a list of boxes ``(x0, x1, y0, y1, z0, z1)`` in block units
(0..1).  Each of the three face directions samples a 16x16 texture tile:
face 2 = top (+Z), face 0 = +X side, face 1 = +Y side.
Face brightness follows the guide: top #FFFFFF, left #CECECE, right #9E9E9E.
"""
import math
import numpy as np

SIZE = 16
_S3 = math.sqrt(3.0)
_R = np.array([1.0, -1.0, 0.0]) / math.sqrt(2.0)
_U = np.array([-1.0, -1.0, 2.0]) / math.sqrt(6.0)
_V = np.array([-1.0, -1.0, -1.0]) / _S3
KX, KY = 10.9, 9.45


def _ray_origins():
    px = np.arange(SIZE, dtype=np.float64) + 0.5
    gx, gy = np.meshgrid(px, px)          # [row y, col x]
    a = (gx - 8.0) / KX
    b = (8.0 - gy) / KY
    p0 = 0.5 + a[..., None] * _R + b[..., None] * _U
    return p0, a, b


_P0, _A, _B = _ray_origins()

# Standard block-model shapes (box lists)
CUBE = [(0, 1, 0, 1, 0, 1)]
SLAB = [(0, 1, 0, 1, 0, 0.5)]
STAIRS = [(0, 1, 0, 1, 0, 0.5), (0, 0.5, 0, 1, 0.5, 1)]
WALL = [(0.25, 0.75, 0.25, 0.75, 0, 1.0), (0.125, 0.875, 0.125, 0.875, 0, 0.75)]
FENCE = [(0.375, 0.625, 0.375, 0.625, 0, 1.0),
         (0.0, 1.0, 0.4375, 0.5625, 0.28, 0.44),
         (0.0, 1.0, 0.4375, 0.5625, 0.62, 0.78)]
FENCE_GATE = [(0.0, 0.125, 0.375, 0.625, 0, 0.9),
              (0.875, 1.0, 0.375, 0.625, 0, 0.9),
              (0.125, 0.875, 0.4375, 0.5625, 0.28, 0.44),
              (0.125, 0.875, 0.4375, 0.5625, 0.62, 0.78)]
ANVIL = [(0.0625, 0.9375, 0.0625, 0.9375, 0.0, 0.25),
         (0.25, 0.75, 0.25, 0.75, 0.25, 0.625),
         (0.0, 1.0, 0.0625, 0.9375, 0.625, 0.875)]
ANVIL_CHIPPED = [(0.0625, 0.9375, 0.0625, 0.9375, 0.0, 0.25),
                 (0.25, 0.75, 0.25, 0.75, 0.25, 0.625),
                 (0.0, 0.8125, 0.0625, 0.9375, 0.625, 0.875)]
ANVIL_DAMAGED = [(0.0625, 0.9375, 0.0625, 0.9375, 0.0, 0.25),
                 (0.3125, 0.6875, 0.3125, 0.6875, 0.25, 0.625),
                 (0.0, 0.625, 0.0625, 0.9375, 0.625, 0.875)]
PILLAR_SHORT = [(0, 1, 0, 1, 0, 1)]
CAKE = [(0.0625, 0.9375, 0.0625, 0.9375, 0.0, 0.5)]


def T(side, top=None, front=None):
    """Tile dict helper: face 0 = right (+X), face 1 = left/front (+Y), face 2 = top."""
    return {0: side, 1: front if front is not None else side, 2: top if top is not None else side}


# (sprite, boxes, tiles) of the most recent render_iso call; models.py turns it into 3D geometry.
LAST = None


def render_iso(boxes, tiles, shade=(0.64, 0.80, 1.0), outline=0.68):
    """Render boxes to a (16,16,4) top-down RGBA sprite.

    ``tiles`` is either one tile (16,16,3) used for every face or a dict
    {0: x_tile, 1: y_tile, 2: z_tile}.  Face brightness follows the Minecraft
    guide icons: top #FFFFFF, left #CECECE (0.80), right #9E9E9E (0.62-0.64).
    A box may carry its own tile dict as a 7th element.
    """
    if not isinstance(tiles, dict):
        tiles = {0: tiles, 1: tiles, 2: tiles}

    best_t = np.full((SIZE, SIZE), np.inf)
    best_face = np.full((SIZE, SIZE), -1, dtype=np.int32)
    best_box = np.full((SIZE, SIZE), -1, dtype=np.int32)
    best_p = np.zeros((SIZE, SIZE, 3))

    for i, (x0, x1, y0, y1, z0, z1, *_own) in enumerate(boxes):
        lo = np.array([x0, y0, z0])
        hi = np.array([x1, y1, z1])
        t_en = _S3 * (_P0 - hi)            # entry plane per axis
        t_ex = _S3 * (_P0 - lo)            # exit plane per axis
        t_enter = t_en.max(axis=2)
        t_exit = t_ex.min(axis=2)
        hit = t_enter < t_exit
        closer = hit & (t_enter < best_t)
        if not closer.any():
            continue
        face = t_en.argmax(axis=2)
        best_t[closer] = t_enter[closer]
        best_face[closer] = face[closer]
        best_box[closer] = i
        pp = _P0 + t_enter[..., None] * _V
        best_p[closer] = pp[closer]

    out = np.zeros((SIZE, SIZE, 4), dtype=np.float32)
    for i, axis in ((i, a) for i in range(len(boxes)) for a in (0, 1, 2)):
        m = (best_box == i) & (best_face == axis)
        if not m.any():
            continue
        box_tiles = boxes[i][6] if len(boxes[i]) > 6 else tiles
        P = best_p[m]
        if axis == 2:
            uu, vv = P[:, 0], P[:, 1]
        elif axis == 0:
            uu, vv = P[:, 1], 1.0 - P[:, 2]
        else:
            uu, vv = P[:, 0], 1.0 - P[:, 2]
        col = np.clip((uu * SIZE).astype(np.int32), 0, SIZE - 1)
        row = np.clip((vv * SIZE).astype(np.int32), 0, SIZE - 1)
        rgb = box_tiles[axis][row, col] * shade[axis]
        out[m, :3] = np.clip(rgb, 0.0, 1.0)
        out[m, 3] = 1.0

    # 1px dark outline on the silhouette for a crisp pixel-art read
    if outline < 1.0:
        a = out[..., 3] > 0
        er = a.copy()
        er[1:, :] &= a[:-1, :]
        er[:-1, :] &= a[1:, :]
        er[:, 1:] &= a[:, :-1]
        er[:, :-1] &= a[:, 1:]
        edge = a & ~er
        out[edge, :3] *= outline
    global LAST
    LAST = (out, boxes, tiles)
    return out
