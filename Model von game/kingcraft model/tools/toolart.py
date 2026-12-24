"""Original 16x16 tool sprites, drawn from formulas (no Minecraft textures).

Every tool lies on the diagonal.  ``u`` runs along the handle from the bottom-left butt
to the top-right tip, ``v`` is the distance to its side (positive = up-left).
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "items"))
from itemsgen.core import METALS, hexc

TIERS = {
    "wood": {"O": hexc("4A2E14"), "D": hexc("85582A"), "B": hexc("B07C40"), "L": hexc("D0A060"), "W": hexc("E8C488")},
    "stone": {"O": hexc("36383E"), "D": hexc("666A72"), "B": hexc("8E929A"), "L": hexc("B0B4BC"), "W": hexc("D2D6DC")},
    "iron": METALS["iron"],
    "gold": METALS["gold"],
    "diamond": METALS["diamond"],
}
TOOLS = ["sword", "pickaxe", "axe", "shovel", "hoe", "spear"]
GRIP = {"light": hexc("94683A"), "dark": hexc("6A4622"), "outline": hexc("33200E")}
WRAP = {"light": hexc("3E6E9A"), "dark": hexc("284A6C"), "outline": hexc("16283C")}

_y, _x = np.mgrid[0:16, 0:16].astype(float)
U = ((_x - 1.5) + (13.5 - _y)) / np.sqrt(2)
V = (-(_x - 1.5) + (13.5 - _y)) / np.sqrt(2)


def _shapes(tool):
    """Boolean masks (handle, wrap, head) and a -1..1 light map for the head."""
    a = np.abs(V)
    shaft = (V > -0.2) & (V < 0.9) & (U > -0.5)
    if tool == "sword":
        blade = (U > 5) & (a < np.minimum(1.2, 18.2 - U))
        guard = (np.abs(U - 4.6 - 0.13 * V ** 2) < 0.75) & (a < 3.7)
        pommel = np.hypot(U - 0.1, V) < 1.1
        light = np.where(blade, np.where(a < 0.4, 1.0, np.where(V > 0, 0.5, -0.6)), np.sign(V) * 0.3 - 0.4)
        return shaft & (U < 5), shaft & (U > 1.6) & (U < 3.4), blade | guard | pommel, light
    if tool == "pickaxe":
        r = np.hypot(U - 4.0, V)
        head = (np.abs(r - 9.9) < 1.3 - 0.07 * a) & (a < 8.3) & (U > 5)
        poll = shaft & (U > 13) & (U < 16.6)
        return shaft & (U < 14), shaft & (np.abs(U - 11.9) < 0.8), head | poll, (r - 9.9) * 0.9
    if tool == "axe":
        blade = (V > 0.6) & (V < 6) & (U > 13.0 - 0.75 * V) & (U < 15.0 + 0.25 * V) & (np.hypot(U - 12.0, V) < 5.7)
        poll = (V <= 0.6) & (V > -1.8) & (np.abs(U - 13.8) < 1.3)
        return shaft & (U < 16.2), shaft & (np.abs(U - 11.2) < 0.8), blade | poll, (np.hypot(U - 12.6, V) - 3.7) * 0.5
    if tool == "shovel":
        blade = (U > 10.6) & (a < np.minimum(3.0, 1.1 * (17.6 - U) + 0.4))
        return shaft & (U < 12), shaft & (np.abs(U - 9.4) < 0.8), blade, np.where(a < 0.4, -0.9, np.where(V > 0, 0.9, -0.1))
    if tool == "hoe":
        bar = (np.abs(U - 14.6) < 0.8) & (V > -1.6) & (V < 6)
        tip = (V > 4.4) & (V < 6) & (U > 11.4) & (U < 14.6)
        return shaft & (U < 15), shaft & (np.abs(U - 12.2) < 0.8), bar | tip, (U - 14.3) * 0.9
    # spear
    leaf = ((U > 11) & (a < np.minimum(1.2, 18.4 - U))) | ((np.abs(U - 11.6 + 0.6 * a) < 0.8) & (a < 3))
    return shaft & (U < 12), shaft & (np.abs(U - 9) < 1.1), leaf, np.where(a < 0.4, 1.0, np.where(V > 0, 0.5, -0.6))


def tool_layers(tier, tool):
    """Return (sprite, head_mask): RGBA float 16x16 and the pixels of the thicker head."""
    pal = TIERS[tier]
    handle, wrap, head, light = _shapes(tool)
    out = np.zeros((16, 16, 4), np.float32)
    edge = np.zeros((16, 16, 3), np.float32)

    def paint(mask, color, outline):
        out[mask] = [c / 255.0 for c in color] + [1.0]
        edge[mask] = [c / 255.0 for c in outline]

    for mask, mat in ((handle, GRIP), (wrap, WRAP)):
        paint(mask & (V >= 0), mat["light"], mat["outline"])
        paint(mask & (V < 0), mat["dark"], mat["outline"])
    for lo, hi, key in ((-9, -0.35, "D"), (-0.35, 0.35, "B"), (0.35, 0.8, "L"), (0.8, 99, "W")):
        paint(head & (light >= lo) & (light < hi), pal[key], pal["O"])

    # one-pixel outline in the dark shade of the part it touches; the head wins
    solid, head_mask = out[..., 3] > 0, head.copy()
    for owner in (handle & ~head, head):
        for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            ys, xs = np.nonzero(owner)
            ty, tx = ys + dy, xs + dx
            ok = (ty >= 0) & (ty < 16) & (tx >= 0) & (tx < 16)
            ys, xs, ty, tx = ys[ok], xs[ok], ty[ok], tx[ok]
            free = ~solid[ty, tx]
            out[ty[free], tx[free], :3] = edge[ys[free], xs[free]]
            out[ty[free], tx[free], 3] = 1.0
            head_mask[ty[free], tx[free]] = owner is head
    return out, head_mask
