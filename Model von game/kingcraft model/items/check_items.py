"""Self-check of the exported items: python check_items.py"""
import json
import os
import struct
import sys

import numpy as np

DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, DIR)
from itemsgen import iso
from itemsgen.catalog import build_catalog

# a full cube must fill the hexagon top to bottom (its lower half was once cut off)
alpha = iso.render_iso(iso.CUBE, np.ones((16, 16, 3), np.float32))[..., 3]
assert alpha.sum() > 170 and np.abs(alpha - alpha[::-1]).sum() <= 8, "isometric cube is clipped"

with open(os.path.join(DIR, "export", "items.glb"), "rb") as f:
    data = f.read()
size = struct.unpack_from("<I", data, 12)[0]
gltf = json.loads(data[20:20 + size])
with open(os.path.join(DIR, "export", "items.json"), encoding="utf-8") as f:
    items = json.load(f)["items"]

names = [e["name"] for e in build_catalog()]
assert sorted(i["name"] for i in items.values()) == sorted(names), "manifest differs from the catalog"
nodes = {n["name"]: n for n in gltf["nodes"]}
assert set(nodes) == set(items), "GLB nodes differ from the manifest"
assert len(gltf["images"]) == 1 and len(gltf["materials"]) == 2
modes = {m["name"]: m.get("alphaMode") for m in gltf["materials"]}
assert modes == {"items_cutout": "MASK", "items_blend": "BLEND"}, modes
for slug, node in nodes.items():
    assert not {"translation", "rotation", "scale", "matrix"} & set(node), slug + " is not at the origin"
    prim = gltf["meshes"][node["mesh"]]["primitives"][0]
    box = gltf["accessors"][prim["attributes"]["POSITION"]]
    dims = np.subtract(box["max"], box["min"])
    assert (dims > 0.03).all() and (dims < 1.07).all(), "%s has size %s" % (slug, dims)
    blend = gltf["materials"][prim["material"]]["name"] == "items_blend"
    assert blend == items[slug]["blend"], slug
for folder in ("textures", "renders"):
    missing = [s for s in items if not os.path.exists(os.path.join(DIR, folder, s + ".png"))]
    assert not missing, (folder, missing[:5])
print("OK", len(items), "items")
