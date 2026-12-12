# Live runner: builds batch1 in the visible Blender window, then leaves the farmer on screen.
import bpy
import os

src = os.path.join(os.path.dirname(os.path.abspath(__file__)), "batch1.py")
exec(compile(open(src, encoding="utf-8").read(), src, "exec"))

# Rebuild farmer as the final visible model
farmer()

arm = bpy.data.objects.get("FarmerArmature")
if arm and arm.animation_data:
    walk = bpy.data.actions.get("Walk")
    if walk:
        arm.animation_data.action = walk
bpy.context.scene.frame_set(0)
bpy.context.scene.frame_current = 0

for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        area.spaces[0].shading.type = "MATERIAL"
        region = area.spaces[0].region_3d
        region.view_location = (0, 0, 1.0)
        region.view_distance = 4.5

print("LIVE BUILD DONE — farmer visible, press Space in viewport to play Walk")
