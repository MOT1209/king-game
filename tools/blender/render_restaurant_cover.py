# Render the restaurant library cover (public/games/restaurant.webp) from the GLBs.
# Run: blender -b --factory-startup --python render_restaurant_cover.py
import bpy
import math
import os
from mathutils import Vector

try:
    HERE = os.path.dirname(os.path.abspath(__file__))
except NameError:
    HERE = os.getcwd()
ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
SRC = os.path.join(ROOT, "public", "models", "restaurant")
OUT = os.path.join(ROOT, "public", "games", "restaurant.webp")

scene = bpy.context.scene
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

if scene.world is None:
    scene.world = bpy.data.worlds.new("World")
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes["Background"]
bg.inputs[0].default_value = (0.98, 0.82, 0.55, 1.0)
bg.inputs[1].default_value = 0.8


def import_at(name, x, y, z):
    before = set(scene.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, name + ".glb"))
    for o in scene.objects:
        if o not in before and o.parent is None:
            o.location = o.location + Vector((x, y, z))


import_at("restaurant_building", 0, 3.4, 0)
import_at("counter", -2.9, -0.9, 0)
import_at("stove", -2.9, 1.1, 0)
import_at("chef", -1.7, -1.5, 0)
import_at("table", 1.7, -1.4, 0)
import_at("chair", 1.7, -0.7, 0)
import_at("customer_b", 1.7, -0.15, 0)
import_at("dish_salad", 1.7, -1.4, 0.85)
import_at("drink_cup", 2.05, -1.15, 0.85)
import_at("menu_board", -0.3, -2.6, 0)
import_at("plant_pot", 3.6, 0.6, 0)
import_at("plant_pot", -4.2, -2.2, 0)

bpy.ops.object.light_add(type="SUN", location=(5, -4, 8))
sun = bpy.context.active_object
sun.data.energy = 3.0
sun.rotation_euler = (math.radians(52), math.radians(10), math.radians(35))

bpy.ops.object.camera_add(location=(5.2, -8.6, 4.2))
cam = bpy.context.active_object
cam.data.lens = 40
cam.rotation_euler = (Vector((0, 0.6, 1.0)) - cam.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = cam

scene.render.engine = "BLENDER_EEVEE"
scene.render.resolution_x = 1024
scene.render.resolution_y = 576
scene.render.resolution_percentage = 100
scene.render.film_transparent = False
scene.render.image_settings.file_format = "WEBP"
scene.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print("COVER RENDERED", OUT)
