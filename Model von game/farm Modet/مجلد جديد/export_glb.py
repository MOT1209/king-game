"""Export each vegetable + the whole pack to .glb.
Run: blender -b vegetable_asset_pack.blend -P export_glb.py [-- Collection AllName OutDir]   (does not modify the .blend)
"""
import bpy, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from asset_kit import flatten_materials_for_gltf, ARGS

COLL, ALL, OUT = (ARGS + ['Vegetables', 'VegetablePack_All', ''][len(ARGS):])[:3]

OUT = OUT or os.path.join(os.path.dirname(bpy.data.filepath), 'glb')
os.makedirs(OUT, exist_ok=True)
flatten_materials_for_gltf()

veg = bpy.data.collections[COLL].objects
opts = dict(export_format='GLB', use_selection=True, export_apply=True, export_yup=True)

for ob in veg:
    bpy.ops.object.select_all(action='DESELECT')
    ob.select_set(True)
    loc = ob.location.copy()
    ob.location = (0, 0, 0)  # each asset exported centred at its base
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f'{ob.name}.glb'), **opts)
    ob.location = loc

bpy.ops.object.select_all(action='DESELECT')
for ob in veg:
    ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f'{ALL}.glb'), **opts)
print('EXPORTED:', sorted(os.listdir(OUT)))
