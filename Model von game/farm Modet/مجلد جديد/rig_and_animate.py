"""Rig every animal in farm_animals_pack.blend and bake its in-place game animations.
Run: blender -b farm_animals_pack.blend -P rig_and_animate.py
Out: farm_animals_rigged.blend  +  animations/<Animal>.glb (mesh + skeleton + named clips)
"""
import bpy, os, sys, math, json, struct
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from asset_kit import flatten_materials_for_gltf

TAU = math.tau
OUT = os.path.dirname(os.path.abspath(__file__))
ANIM_DIR = os.path.join(OUT, 'animations')
os.makedirs(ANIM_DIR, exist_ok=True)
scene = bpy.context.scene
scene.render.fps = 30
coll = bpy.data.collections['Animals']
animals = [o for o in coll.objects if o.type == 'MESH']


def update():
    bpy.context.view_layer.update()


# ---------- rig ----------
def build_rig(ob):
    me = ob.data
    pts = {g.name: [] for g in ob.vertex_groups}
    for v in me.vertices:
        for ge in v.groups:
            pts[ob.vertex_groups[ge.group].name].append(v.co.copy())
    assert 'body' in pts and all(pts.values()), f'{ob.name}: empty vertex group'
    cen = {k: sum(p, Vector()) / len(p) for k, p in pts.items()}
    size = max(v.co.z for v in me.vertices)

    arm = bpy.data.objects.new(ob.name + '_Rig', bpy.data.armatures.new(ob.name + '_Rig'))
    coll.objects.link(arm)
    arm.location = ob.location.copy()
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode='EDIT')
    eb = arm.data.edit_bones
    root = eb.new('root')
    root.head, root.tail = (0, 0, 0), (0, 0.3 * size, 0)
    body = eb.new('body')
    body.head, body.tail = cen['body'], cen['body'] + Vector((0, 0, 0.25 * size))
    body.parent = root
    for name, P in pts.items():
        if name == 'body':
            continue
        # pivot = where the part attaches: its vertices nearest the body centre
        near = sorted(P, key=lambda p: (p - cen['body']).length)[:max(3, len(P) // 7)]
        pivot = sum(near, Vector()) / len(near)
        b = eb.new(name)
        b.head, b.tail = pivot, pivot + (cen[name] - pivot) * 2
        if (b.tail - b.head).length < 0.02:
            b.tail = b.head + Vector((0, 0, 0.05))
        d = (b.tail - b.head).normalized()
        b.align_roll(Vector((0, -1, 0)) if abs(d.z) > 0.8 else Vector((0, 0, 1)))
        b.parent = body
    bpy.ops.object.mode_set(mode='OBJECT')

    ob.parent = arm
    ob.location = (0, 0, 0)
    mod = ob.modifiers.new('Armature', 'ARMATURE')
    mod.object = arm
    ob.modifiers.move(len(ob.modifiers) - 1, 0)  # deform before subdivision
    for pb in arm.pose.bones:
        pb.rotation_mode = 'XYZ'
    return arm, size


def tail_z(arm, bone):
    """Posed bone-tip height; read from the evaluated copy (the original's pose is only synced for some objects)."""
    update()
    return arm.evaluated_get(bpy.context.evaluated_depsgraph_get()).pose.bones[bone].tail.z


def tip_sign(arm, bone, axis, want_down=True):
    """Rotation sign on `axis` that moves the bone tip down (or up)."""
    pb = arm.pose.bones[bone]
    rest = tail_z(arm, bone)
    pb.rotation_euler[axis] = 0.3
    moved = tail_z(arm, bone)
    pb.rotation_euler[axis] = 0.0
    assert abs(moved - rest) > 1e-4, f'{arm.name}/{bone}: rotation has no effect'
    down = 1 if moved < rest else -1
    return down if want_down else -down


# ---------- animation clips (in place, looping: last frame == first) ----------
def clip(arm, name, frames, pose_fn, step=2):
    act = bpy.data.actions.new(f'{arm.name[:-4]}_{name}')
    act.use_fake_user = True
    arm.animation_data_create().action = act
    for f in list(range(0, frames, step)) + [frames]:
        ph = f / frames
        for pb in arm.pose.bones:
            pb.rotation_euler = (0, 0, 0)
            pb.location = (0, 0, 0)
        for bone, ch in pose_fn(ph).items():
            if bone not in arm.pose.bones:
                continue
            pb = arm.pose.bones[bone]
            for i, key in enumerate(('rx', 'ry', 'rz')):
                pb.rotation_euler[i] = ch.get(key, 0.0)
            pb.location[1] = ch.get('ly', 0.0)  # along bone; body bone points up
        for pb in arm.pose.bones:
            pb.keyframe_insert('rotation_euler', frame=f + 1)
            pb.keyframe_insert('location', frame=f + 1)
    track = arm.animation_data.nla_tracks.new()
    track.name = name
    track.strips.new(name, 1, act)
    track.mute = True
    arm.animation_data.action = None
    for pb in arm.pose.bones:
        pb.rotation_euler = (0, 0, 0)
        pb.location = (0, 0, 0)
    return act


def sn(ph, off=0.0, mult=1.0):
    return math.sin(TAU * (ph * mult + off))


WALK = {'leg_FL': 0.0, 'leg_BR': 0.0, 'leg_FR': 0.5, 'leg_BL': 0.5, 'leg_L': 0.0, 'leg_R': 0.5}
GALLOP = {'leg_FL': 0.0, 'leg_FR': 0.12, 'leg_BL': 0.5, 'leg_BR': 0.62, 'leg_L': 0.0, 'leg_R': 0.5}


def animate(arm, size):
    names = set(arm.pose.bones.keys())
    legs = [n for n in names if n.startswith('leg_')]
    bird = 'wing_L' in names
    hopper = arm.name.startswith('Rabbit')
    hd = tip_sign(arm, 'head', 0)                      # head pitch-down sign
    wu = tip_sign(arm, 'wing_L', 0, False) if bird else 1
    clips = []

    def idle(ph):
        return {'body': {'ly': 0.008 * size * sn(ph, 0, 2)},
                'head': {'rz': 0.15 * sn(ph), 'rx': hd * 0.04 * sn(ph, 0.25, 2)},
                'tail': {'rz': 0.2 * sn(ph, 0, 2)},
                'wing_L': {'rx': wu * 0.05 * sn(ph, 0, 2)}, 'wing_R': {'rx': wu * 0.05 * sn(ph, 0, 2)}}
    clips.append(('Idle', 80, idle))

    def gait(amp, phases, bob, pitch, head_bob):
        def f(ph):
            p = {l: {'rx': amp * sn(ph, phases.get(l, 0))} for l in legs}
            p['body'] = {'ly': bob * size * abs(sn(ph, 0, 1)) if bird else bob * size * sn(ph, 0, 2),
                         'rx': pitch * sn(ph)}
            p['head'] = {'rx': hd * head_bob * sn(ph, 0.1, 2)}
            p['tail'] = {'rz': 0.25 * sn(ph)}
            if bird:
                p['wing_L'] = p['wing_R'] = {'rx': wu * 0.1 * (1 + sn(ph, 0, 2))}
            return p
        return f

    def hop(height, frames_air):
        def f(ph):
            air = math.sin(math.pi * ph)
            return {'body': {'ly': height * size * air, 'rx': 0.25 * sn(ph)},
                    'leg_BL': {'rx': 0.8 * sn(ph)}, 'leg_BR': {'rx': 0.8 * sn(ph)},
                    'leg_FL': {'rx': -0.5 * sn(ph)}, 'leg_FR': {'rx': -0.5 * sn(ph)},
                    'head': {'rx': hd * 0.1 * sn(ph)}, 'tail': {'rz': 0.1 * sn(ph, 0, 2)}}
        return f

    if hopper:
        clips += [('Walk', 24, hop(0.12, 24)), ('Run', 14, hop(0.25, 14)), ('Hop', 20, hop(0.35, 20))]
    elif bird:
        clips += [('Walk', 24, gait(0.5, WALK, 0.04, 0.0, 0.18)), ('Run', 12, gait(0.8, WALK, 0.07, 0.0, 0.1))]
    else:
        clips += [('Walk', 32, gait(0.35, WALK, 0.015, 0.02, 0.05)), ('Run', 16, gait(0.65, GALLOP, 0.04, 0.08, 0.1))]

    def eat(ph):
        env = min(1.0, ph / 0.2, (1 - ph) / 0.2)
        if bird:  # two quick pecks
            down = 0.8 * max(0.0, sn(ph, 0, 2)) ** 3
        else:     # lower head, chew, raise
            down = 0.9 * env + 0.05 * env * sn(ph, 0, 10)
        return {'head': {'rx': hd * down}, 'body': {'ly': -0.01 * size * env},
                'tail': {'rz': 0.1 * sn(ph, 0, 2)}}
    clips.append(('Eat', 40 if bird else 80, eat))

    if bird:
        clips.append(('Flap', 16, lambda ph: {'wing_L': {'rx': wu * (0.5 + 0.6 * sn(ph, 0, 2))},
                                              'wing_R': {'rx': wu * (0.5 + 0.6 * sn(ph, 0, 2))},
                                              'body': {'ly': 0.05 * size * (1 + sn(ph, 0, 2))},
                                              'head': {'rx': -hd * 0.15}}))
    if 'tail' in names and not bird and not hopper:
        clips.append(('TailWag', 20, lambda ph: {'tail': {'rz': 0.6 * sn(ph, 0, 2)},
                                                 'body': {'ry': 0.04 * sn(ph, 0, 2)},
                                                 'head': {'rz': 0.05 * sn(ph)}}))
    for name, frames, fn in clips:
        clip(arm, name, frames, fn)
    return [c[0] for c in clips]


# ---------- build everything ----------
report = {}
rigs = []
for ob in animals:
    arm, size = build_rig(ob)
    report[ob.name] = animate(arm, size)
    rigs.append((arm, ob))

# self-check: the Eat clip really lowers each animal's head bone
for arm, ob in rigs:
    act = arm.animation_data.nla_tracks['Eat'].strips[0].action
    arm.animation_data.action = act  # direct assignment; toggling NLA mute doesn't re-evaluate reliably
    def head_z(frame):
        scene.frame_set(int(frame))
        return tail_z(arm, 'head')
    rest = head_z(1)
    low = min(head_z(f) for f in range(1, int(act.frame_range[1]) + 1, 4))
    assert low < rest - 0.02, f'{ob.name}: Eat clip does not lower the head'
    arm.animation_data.action = None
scene.frame_set(1)
print('RIG OK:', report)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'farm_animals_rigged.blend'))

# ---------- export one GLB per animal (mesh + skeleton + clips) ----------
flatten_materials_for_gltf()
for arm, ob in rigs:
    for t in arm.animation_data.nla_tracks:
        t.mute = False
    bpy.ops.object.select_all(action='DESELECT')
    arm.select_set(True)
    ob.select_set(True)
    loc = arm.location.copy()
    arm.location = (0, 0, 0)
    path = os.path.join(ANIM_DIR, f'{ob.name}.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True,
                              export_yup=True, export_animations=True, export_animation_mode='NLA_TRACKS')
    arm.location = loc
    with open(path, 'rb') as fh:  # verify clips landed in the file
        fh.seek(12)
        ln, _ = struct.unpack('<I4s', fh.read(8))
        gl = json.loads(fh.read(ln))
    got = sorted(a['name'] for a in gl.get('animations', []))
    assert got == sorted(report[ob.name]), f'{ob.name}: exported {got}'
    assert gl.get('skins'), f'{ob.name}: no skin exported'
print('EXPORTED:', sorted(os.listdir(ANIM_DIR)))

# round-trip check: re-import each GLB and make sure every clip actually moves something
for name in list(report):  # names captured before the scene is reset
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(ANIM_DIR, f'{name}.glb'))
    for act in bpy.data.actions:
        fcs = [f for l in act.layers for s in l.strips for c in s.channelbags for f in c.fcurves]
        spread = max(max(k.co[1] for k in f.keyframe_points) - min(k.co[1] for k in f.keyframe_points) for f in fcs)
        assert spread > 0.01, f'{name}/{act.name}: exported clip is static'
print('ROUNDTRIP OK')
