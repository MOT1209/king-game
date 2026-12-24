"""Blender helpers shared by build_items.py, tools/build_tools.py and animals/build_animals.py."""
import math
import struct
import zlib

import bpy
import numpy as np
from mathutils import Vector

PX = 1.0 / 16.0
CELL = 18                 # 16px tile + 1px bleed border


class Atlas:
    def __init__(self, size=1024):
        self.size, self.cols = size, size // CELL
        self.pixels = np.zeros((size, size, 4), dtype=np.float32)   # row 0 = top
        self.cells = {}

    def add(self, rgba):
        """Store a 16x16 RGBA tile once; return its cell index."""
        key = np.round(rgba * 255).astype(np.uint8).tobytes()
        if key not in self.cells:
            i = self.cells[key] = len(self.cells)
            assert i < self.cols ** 2, "atlas full"
            y, x = (i // self.cols) * CELL, (i % self.cols) * CELL
            self.pixels[y:y + CELL, x:x + CELL] = np.pad(rgba, ((1, 1), (1, 1), (0, 0)), "edge")
        return self.cells[key]

    def uv(self, cell, col, row):
        """UV of a tile-space point (pixels, row measured from the tile's top)."""
        x = (cell % self.cols) * CELL + 1 + col
        y = (cell // self.cols) * CELL + 1 + row
        return x / self.size, 1.0 - y / self.size


def to_rgba(tile, alphas):
    t = np.clip(tile, 0.0, 1.0)
    if t.shape[2] == 3:
        t = np.dstack([t, np.ones((16, 16), dtype=np.float32)])
    t = t.astype(np.float32).copy()
    solid = t[..., 3] > 0.5
    t[..., 3] = solid
    if alphas:
        flat = np.round(t[solid] * 255).astype(int)
        colors, counts = np.unique(flat, axis=0, return_counts=True)
        fill = np.all(np.round(t * 255).astype(int) == colors[counts.argmax()], axis=2)
        t[..., 3] = np.where(fill, alphas[0], alphas[1]) * solid
    return t


# ----------------------------------------------------------------------------
# Geometry (front = -Y, up = +Z, 1 block = 1 m)
# ----------------------------------------------------------------------------
def box_quads(boxes, tiles, atlas, alphas):
    cells = {}

    def cell(t):
        if id(t) not in cells:
            cells[id(t)] = atlas.add(to_rgba(t, alphas))
        return cells[id(t)]

    quads = []
    for b in boxes:
        t = b[6] if len(b) > 6 else tiles
        if not isinstance(t, dict):
            t = {0: t, 1: t, 2: t}
        x0, x1 = b[0], b[1]
        y0, y1 = 1.0 - b[3], 1.0 - b[2]          # generator front is +Y, Blender front is -Y
        z0, z1 = b[4], b[5]
        side, front, top = cell(t[0]), cell(t[1]), cell(t[2])
        # corners are listed bottom-left, bottom-right, top-right, top-left as seen from outside
        faces = [
            (front, [(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], lambda p: (p[0], 1 - p[2])),
            (side, [(x1, y1, z0), (x0, y1, z0), (x0, y1, z1), (x1, y1, z1)], lambda p: (1 - p[0], 1 - p[2])),
            (side, [(x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1)], lambda p: (p[1], 1 - p[2])),
            (side, [(x0, y1, z0), (x0, y0, z0), (x0, y0, z1), (x0, y1, z1)], lambda p: (1 - p[1], 1 - p[2])),
            (top, [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], lambda p: (p[0], 1 - p[1])),
            (top, [(x0, y1, z0), (x1, y1, z0), (x1, y0, z0), (x0, y0, z0)], lambda p: (p[0], 1 - p[1])),
        ]
        for c, pts, f in faces:
            quads.append((pts, [atlas.uv(c, *(16 * min(max(v, 0.0), 1.0) for v in f(p))) for p in pts]))
    return quads


def runs(mask):
    """Yield (start, end) of the consecutive True cells in a 1D mask."""
    edges = np.flatnonzero(np.diff(np.concatenate(([0], mask.astype(int), [0]))))
    return zip(edges[::2], edges[1::2])


def extrude_quads(rgba, atlas, depth):
    """Front and back planes plus one wall per straight silhouette edge."""
    cell = atlas.add(rgba)
    solid = rgba[..., 3] > 0
    rows, cols = np.flatnonzero(solid.any(1)), np.flatnonzero(solid.any(0))
    r0, r1, c0, c1 = rows[0], rows[-1] + 1, cols[0], cols[-1] + 1
    ya, yb = 0.5 - depth * PX / 2, 0.5 + depth * PX / 2

    def quad(pts, tex):
        return pts, [atlas.uv(cell, c, r) for c, r in tex]

    def p(c, r, y):
        return c * PX, y, 1.0 - r * PX

    quads = [
        quad([p(c0, r1, ya), p(c1, r1, ya), p(c1, r0, ya), p(c0, r0, ya)], [(c0, r1), (c1, r1), (c1, r0), (c0, r0)]),
        quad([p(c1, r1, yb), p(c0, r1, yb), p(c0, r0, yb), p(c1, r0, yb)], [(c1, r1), (c0, r1), (c0, r0), (c1, r0)]),
    ]
    pad = np.pad(solid, 1)
    up, down = solid & ~pad[:-2, 1:-1], solid & ~pad[2:, 1:-1]
    left, right = solid & ~pad[1:-1, :-2], solid & ~pad[1:-1, 2:]
    # walls sample the middle of their own pixel row/column
    for r in range(16):
        for a, b in runs(up[r]):
            quads.append(quad([p(a, r, ya), p(b, r, ya), p(b, r, yb), p(a, r, yb)],
                              [(a, r + .5), (b, r + .5), (b, r + .5), (a, r + .5)]))
        for a, b in runs(down[r]):
            quads.append(quad([p(a, r + 1, yb), p(b, r + 1, yb), p(b, r + 1, ya), p(a, r + 1, ya)],
                              [(a, r + .5), (b, r + .5), (b, r + .5), (a, r + .5)]))
    for c in range(16):
        for a, b in runs(left[:, c]):
            quads.append(quad([p(c, b, yb), p(c, b, ya), p(c, a, ya), p(c, a, yb)],
                              [(c + .5, b), (c + .5, b), (c + .5, a), (c + .5, a)]))
        for a, b in runs(right[:, c]):
            quads.append(quad([p(c + 1, b, ya), p(c + 1, b, yb), p(c + 1, a, yb), p(c + 1, a, ya)],
                              [(c + .5, b), (c + .5, b), (c + .5, a), (c + .5, a)]))
    return quads


def make_mesh(name, quads, mat, origin=(0.5, 0.5, 0.5)):
    mesh = bpy.data.meshes.new(name)
    verts = [tuple(v - o for v, o in zip(p, origin)) for pts, _ in quads for p in pts]
    mesh.from_pydata(verts, [], [tuple(range(i, i + 4)) for i in range(0, len(verts), 4)])
    layer = mesh.uv_layers.new(name="UVMap")
    layer.data.foreach_set("uv", [c for _, uvs in quads for uv in uvs for c in uv])
    mesh.materials.append(mat)
    return mesh


# ----------------------------------------------------------------------------
# Images and materials
# ----------------------------------------------------------------------------
def save_png(top_down, path):
    """Write an 8-bit RGBA PNG (bpy images take minutes for thousands of files)."""
    rows = np.round(np.clip(top_down, 0, 1) * 255).astype(np.uint8)
    h, w = rows.shape[:2]
    raw = np.hstack([np.zeros((h, 1), np.uint8), rows.reshape(h, w * 4)]).tobytes()

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))

    with open(path, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
                + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))


def make_material(name, img, blend):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nodes, links = m.node_tree.nodes, m.node_tree.links
    bsdf = next(n for n in nodes if n.type == 'BSDF_PRINCIPLED')
    bsdf.inputs['Roughness'].default_value = 0.85
    bsdf.inputs['Specular IOR Level'].default_value = 0.1
    tex = nodes.new('ShaderNodeTexImage')
    tex.image = img
    tex.interpolation = 'Closest'
    links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
    if blend:
        links.new(tex.outputs['Alpha'], bsdf.inputs['Alpha'])
        m.surface_render_method = 'BLENDED'
    else:
        # the glTF exporter reads this node as alphaMode MASK
        clip = nodes.new('ShaderNodeMath')
        clip.operation = 'GREATER_THAN'
        clip.inputs[1].default_value = 0.5
        links.new(tex.outputs['Alpha'], clip.inputs[0])
        links.new(clip.outputs[0], bsdf.inputs['Alpha'])
    m.use_backface_culling = True
    return m


def pack_image(img, top_down, path):
    """Fill ``img``, save it as PNG and embed it in the .blend."""
    img.alpha_mode = 'CHANNEL_PACKED'
    img.pixels.foreach_set(np.flipud(top_down).astype(np.float32).ravel())
    img.filepath_raw = path
    img.file_format = 'PNG'
    img.save()
    img.pack()


def add_lights():
    scene = bpy.context.scene
    for nm, rot, energy in (("Key", (50, 0, -35), 2.2), ("Front", (90, 0, 0), 1.3)):
        light = bpy.data.lights.new(nm, 'SUN')
        light.energy = energy
        light.use_shadow = False
        ob = bpy.data.objects.new(nm, light)
        ob.rotation_euler = [math.radians(a) for a in rot]
        scene.collection.objects.link(ob)
    world = scene.world = bpy.data.worlds.new("World")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.35


def camera(name, loc, target, ortho=None, lens=50):
    data = bpy.data.cameras.new(name)
    if ortho:
        data.type, data.ortho_scale = 'ORTHO', ortho
    data.lens = lens
    ob = bpy.data.objects.new(name, data)
    ob.location = loc
    ob.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.collection.objects.link(ob)
    return ob


def icon_shader(img):
    """Unlit, noise-free icon look: top and camera-facing 1.0, left 0.62, right 0.4 (linear)."""
    m = make_material("icon_shader", img, True)
    nodes, links = m.node_tree.nodes, m.node_tree.links
    tex = next(n for n in nodes if n.type == 'TEX_IMAGE')
    geo, dot, add = (nodes.new(t) for t in ('ShaderNodeNewGeometry', 'ShaderNodeVectorMath', 'ShaderNodeMath'))
    dot.operation = 'DOT_PRODUCT'
    dot.inputs[1].default_value = (-0.156, -0.828, 0.478)
    add.inputs[1].default_value = 0.172
    emit, clear, mix = (nodes.new(t) for t in ('ShaderNodeEmission', 'ShaderNodeBsdfTransparent', 'ShaderNodeMixShader'))
    links.new(geo.outputs['Normal'], dot.inputs[0])
    links.new(dot.outputs['Value'], add.inputs[0])
    links.new(add.outputs[0], emit.inputs['Strength'])
    links.new(tex.outputs['Color'], emit.inputs['Color'])
    links.new(tex.outputs['Alpha'], mix.inputs[0])
    links.new(clear.outputs[0], mix.inputs[1])
    links.new(emit.outputs[0], mix.inputs[2])
    links.new(mix.outputs[0], next(n for n in nodes if n.type == 'OUTPUT_MATERIAL').inputs['Surface'])
    return m


def render(cam, w, h, path, img, transparent=True):
    """Render to ``path``; every object gets the unlit icon shader over the texture ``img``."""
    scene = bpy.context.scene
    # Cycles on the CPU: EEVEE needs a GPU context and renders blank in background mode here
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 4
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 0
    scene.cycles.transparent_max_bounces = 16
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.view_settings.view_transform = 'Standard'
    scene.camera = cam
    scene.render.resolution_x, scene.render.resolution_y = w, h
    scene.render.film_transparent = transparent
    scene.render.filepath = path
    layer = scene.view_layers[0]
    layer.material_override = icon_shader(img)
    bpy.ops.render.render(write_still=True)
    bpy.data.materials.remove(layer.material_override)
    print("rendered", path, flush=True)
