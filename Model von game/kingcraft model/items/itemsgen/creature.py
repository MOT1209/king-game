"""Box-model creatures with textures painted in code; used by build_animals.py and monsters/build_monsters.py."""
import math
import os
import random

import bpy
import numpy as np
from mathutils import Matrix

from itemsgen.core import hexc
from itemsgen.kit import PX, add_lights, camera, make_material, make_mesh, pack_image, render

TEX = 128


class Skin:
    """Texture of one animal; every box face gets its own painted rectangle."""

    def __init__(self, name):
        self.rng = random.Random(name)
        self.pixels = np.zeros((TEX, TEX, 4), np.float32)     # row 0 = top
        self.x = self.y = self.row_h = 0

    def face(self, w, h, color, shade, marks, patches):
        """Paint a w x h face and return its UV corners (bl, br, tr, tl)."""
        if self.x + w > TEX:
            self.x, self.y, self.row_h = 0, self.y + self.row_h, 0
        assert self.y + h <= TEX, "texture full"
        base = np.array(hexc(color), np.float32) / 255
        px = np.empty((h, w, 3), np.float32)
        for y in range(h):
            for x in range(w):
                px[y, x] = base * (shade - 0.10 * y / h + self.rng.choice((-0.05, 0, 0, 0.04)))
        for patch in patches:
            c = np.array(hexc(patch), np.float32) / 255
            for _ in range(max(1, w * h // 70)):
                cx, cy, r = self.rng.uniform(0, w), self.rng.uniform(0, h), self.rng.uniform(1.5, 3.4)
                for y in range(h):
                    for x in range(w):
                        if abs(x + .5 - cx) + abs(y + .5 - cy) * 1.2 < r:
                            px[y, x] = c * (shade + self.rng.choice((-0.04, 0, 0.03)))
        for x0, y0, mw, mh, c in marks:
            px[y0:y0 + mh, x0:x0 + mw] = np.array(hexc(c), np.float32) / 255
        self.pixels[self.y:self.y + h, self.x:self.x + w] = np.dstack([np.clip(px, 0, 1), np.ones((h, w))])
        u0, u1 = self.x / TEX, (self.x + w) / TEX
        v0, v1 = 1 - (self.y + h) / TEX, 1 - self.y / TEX
        self.x, self.row_h = self.x + w, max(self.row_h, h)
        return [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]


def box(x0, x1, y0, y1, z0, z1, color, front=(), side=(), top=(), patches=()):
    """Box in pixels, animal faces -Y, ground at z 0.  Marks: (x, y from top, w, h, colour)."""
    return dict(b=(x0, x1, y0, y1, z0, z1), color=color, front=front, side=side, top=top, patches=patches)


def quads_of(skin, b):
    x0, x1, y0, y1, z0, z1 = (v * PX for v in b["b"])
    w, d, h = (max(1, round(b["b"][i + 1] - b["b"][i])) for i in (0, 2, 4))
    flip = [(d - x - mw, y, mw, mh, c) for x, y, mw, mh, c in b["side"]]     # keep marks towards the face
    spec = [
        ([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], w, h, 1.0, b["front"]),
        ([(x1, y1, z0), (x0, y1, z0), (x0, y1, z1), (x1, y1, z1)], w, h, 0.96, ()),
        ([(x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1)], d, h, 0.98, b["side"]),
        ([(x0, y1, z0), (x0, y0, z0), (x0, y0, z1), (x0, y1, z1)], d, h, 0.98, flip),
        ([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], w, d, 1.06, b["top"]),
        ([(x0, y1, z0), (x1, y1, z0), (x1, y0, z0), (x0, y0, z0)], w, d, 0.85, ()),
    ]
    return [(pts, skin.face(fw, fh, b["color"], shade, marks, b["patches"])) for pts, fw, fh, shade, marks in spec]


def legs(xs, ys, w, h, color, foot, foot_h=2):
    out = {}
    for y, fb in zip(ys, ("front", "back")):
        for x, lr in zip(xs, ("right", "left")):
            out["leg_%s_%s" % (fb, lr)] = ((x, y, h), [
                box(x - w / 2, x + w / 2, y - w / 2, y + w / 2, foot_h, h + 1, color),
                box(x - w / 2 - .25, x + w / 2 + .25, y - w / 2 - .5, y + w / 2 + .25, 0, foot_h, foot)])
    return out


def build(folder, title, specs, places, view):
    """Export every model in ``specs``, render the group and save <title>.blend.  ``places`` are the x positions."""
    for d in ("textures", "renders", "export"):
        os.makedirs(os.path.join(folder, d), exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.name = title.capitalize()
    roots, images = [], {}
    for name, spec in specs.items():
        skin = Skin(name)
        images[name] = bpy.data.images.new(name, TEX, TEX, alpha=True)
        mat = make_material(name, images[name], False)
        root = bpy.data.objects.new(name, None)
        scene.collection.objects.link(root)
        tris = 0
        for part, (pivot, boxes) in spec().items():
            origin = [v * PX for v in pivot]
            quads = [q for b in boxes for q in quads_of(skin, b)]
            obj = bpy.data.objects.new("%s_%s" % (name, part), make_mesh("%s_%s" % (name, part), quads, mat, origin))
            obj.parent, obj.location = root, origin
            scene.collection.objects.link(obj)
            tris += len(quads) * 2
        pack_image(images[name], skin.pixels, os.path.join(folder, "textures", name + ".png"))
        bpy.ops.object.select_all(action='DESELECT')
        for ob in [root, *root.children]:
            ob.select_set(True)
        bpy.ops.export_scene.gltf(filepath=os.path.join(folder, "export", name + ".glb"), export_format='GLB',
                                  use_selection=True, export_animations=False, export_yup=True)
        print("MODEL", name, "parts", len(root.children), "tris", tris, "rows used", skin.y + skin.row_h, flush=True)
        roots.append(root)

    # one shared sheet lets the unlit render shader cover all models; the .blend keeps the real materials
    add_lights()
    for root, x in zip(roots, places):
        root.matrix_world = Matrix.Translation((x, 0, 0)) @ Matrix.Rotation(math.radians(-32), 4, 'Z')
    bpy.context.view_layer.update()
    sheet = bpy.data.images.new("render_sheet", TEX * len(roots), TEX, alpha=True)
    px = np.empty((TEX, TEX * len(roots), 4), np.float32)
    saved = []
    for i, root in enumerate(roots):
        buf = np.empty(TEX * TEX * 4, np.float32)
        images[root.name].pixels.foreach_get(buf)
        px[:, i * TEX:(i + 1) * TEX] = buf.reshape(TEX, TEX, 4)
        for ob in root.children:
            data = ob.data.uv_layers[0].data
            uv = np.empty(len(data) * 2, np.float32)
            data.foreach_get("uv", uv)
            saved.append((data, uv.copy()))
            uv[::2] = (uv[::2] + i) / len(roots)
            data.foreach_set("uv", uv)
    sheet.alpha_mode = 'CHANNEL_PACKED'
    sheet.pixels.foreach_set(px.ravel())
    front = camera("CamFront", *view)
    render(front, 1500, 640, os.path.join(folder, "renders", title + ".png"), sheet, transparent=False)
    for root in roots:                       # the shader lights the -Y side, so turn the models, not the camera
        root.matrix_world = root.matrix_world @ Matrix.Rotation(math.pi, 4, 'Z')
    render(front, 1500, 640, os.path.join(folder, "renders", title + "_back.png"), sheet, transparent=False)
    for root in roots:
        root.matrix_world = root.matrix_world @ Matrix.Rotation(math.pi, 4, 'Z')
    for data, uv in saved:
        data.foreach_set("uv", uv)
    bpy.data.images.remove(sheet)
    scene.camera = front
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(folder, title + ".blend"), compress=True)
    print("DONE", flush=True)
