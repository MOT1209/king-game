"""Shared helpers for the stylized asset-pack generators (quad-only primitives, PBR materials, studio)."""
import bpy, bmesh, math, sys
from mathutils import Vector, Matrix

TAU = math.tau
ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


# ---------- geometry primitives (all quads) ----------
def sph(d):
    return math.hypot(d.x, d.y), math.atan2(d.y, d.x)


def qsphere(fn, cuts=8, mat=None):
    """Subdivided cube projected to a unit sphere, then reshaped by fn(dir) -> Vector."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2.0)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=cuts, use_grid_fill=True)
    for v in bm.verts:
        v.co = fn(v.co.normalized())
    if mat:
        bm.transform(mat)
    return bm


def ellip(center, sx, sy, sz, direction=None, cuts=2):
    """Ellipsoid; with direction, local X points along it."""
    m = Matrix.Translation(Vector(center))
    if direction is not None:
        m = m @ Vector(direction).to_track_quat('X', 'Z').to_matrix().to_4x4()
    return qsphere(lambda d: Vector((d.x * sx, d.y * sy, d.z * sz)), cuts, m)


def tube(path, rad, n=16, sides=8, cap=0.4):
    """Swept tube along path(t); rad(t, angle). Ends closed with quad caps (sides must be even)."""
    bm = bmesh.new()
    pts = [Vector(path(i / n)) for i in range(n + 1)]
    tans = [(pts[min(i + 1, n)] - pts[max(i - 1, 0)]).normalized() for i in range(n + 1)]
    ref = Vector((0, 0, 1)) if abs(tans[0].z) < 0.9 else Vector((1, 0, 0))
    N = (ref - tans[0] * ref.dot(tans[0])).normalized()
    rings = []
    for i, (p, t) in enumerate(zip(pts, tans)):
        N = (N - t * N.dot(t)).normalized()
        B = t.cross(N)
        rings.append([bm.verts.new(p + (N * math.cos(a) + B * math.sin(a)) * rad(i / n, a))
                      for a in (TAU * k / sides for k in range(sides))])
    for i in range(n):
        for k in range(sides):
            k2 = (k + 1) % sides
            bm.faces.new((rings[i][k], rings[i][k2], rings[i + 1][k2], rings[i + 1][k]))
    for ring, t, sgn in ((rings[0], tans[0], -1), (rings[-1], tans[-1], 1)):
        ctr = sum((v.co for v in ring), Vector()) / sides
        r = sum((v.co - ctr).length for v in ring) / sides
        c = bm.verts.new(ctr + t * sgn * r * cap)
        for k in range(0, sides, 2):
            bm.faces.new((ring[k], ring[k + 1], ring[(k + 2) % sides], c))
    return bm


def bez(*p):
    """Bezier path (quadratic or cubic) from control points."""
    p = [Vector(v) for v in p]
    def f(t):
        q = p
        while len(q) > 1:
            q = [a.lerp(b, t) for a, b in zip(q, q[1:])]
        return q[0]
    return f


def cone(path, r0, r1, n=8, sides=8):
    """Tapered tube along a path."""
    return tube(path, lambda t, a: r0 + (r1 - r0) * t, n, sides)


def patch(fn, nu=10, nv=6, thick=0.012):
    """Thin leaf: grid fn(u in 0..1, v in -1..1) -> Vector, solidified."""
    bm = bmesh.new()
    g = [[bm.verts.new(fn(i / nu, -1 + 2 * j / nv)) for j in range(nv + 1)] for i in range(nu + 1)]
    faces = [bm.faces.new((g[i][j], g[i][j + 1], g[i + 1][j + 1], g[i + 1][j]))
             for i in range(nu) for j in range(nv)]
    bmesh.ops.solidify(bm, geom=faces, thickness=thick)
    return bm


GROUPS = []          # vertex-group names (index order) of the asset being built
_CUR = ['body']      # group the next add() goes into


def group(name):
    """Tag subsequent parts with this vertex group (used for rigging). Returns the previous group."""
    prev = _CUR[0]
    _CUR[0] = name
    return prev


def add(main, part, mat_index):
    for f in part.faces:
        f.material_index = mat_index
        f.smooth = True
    me = bpy.data.meshes.new('_tmp')
    part.to_mesh(me)
    part.free()
    n = len(main.verts)
    main.from_mesh(me)  # appends to the existing bmesh
    bpy.data.meshes.remove(me)
    if _CUR[0] not in GROUPS:
        GROUPS.append(_CUR[0])
    gi, dl = GROUPS.index(_CUR[0]), main.verts.layers.deform.verify()
    main.verts.ensure_lookup_table()
    for v in main.verts[n:]:
        v[dl][gi] = 1.0  # rigid part weights: each part follows one bone


def flatten_materials_for_gltf():
    """glTF can't carry procedural textures: flatten each ramp to one base colour, drop the procedural bump."""
    for m in bpy.data.materials:
        if not m.node_tree:
            continue
        bsdf = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        ramp = next((n for n in m.node_tree.nodes if n.type == 'VALTORGB'), None)
        if not bsdf or not ramp:
            continue
        a, b = (e.color for e in ramp.color_ramp.elements)
        bsdf.inputs['Base Color'].default_value = [(x + y) / 2 for x, y in zip(a, b)]
        for name in ('Base Color', 'Normal'):
            for link in list(bsdf.inputs[name].links):
                m.node_tree.links.remove(link)


# ---------- PBR materials (procedural bump, SSS, colour variation) ----------
def material(name, c1, c2=None, rough=0.5, sss=0.1, coat=0.0, tex='noise', scale=8.0, bump=0.25,
             ramp=(0.0, 1.0), wave_dir='Z', metal=0.0):
    m = bpy.data.materials.new(name)
    if hasattr(m, 'use_nodes'):
        m.use_nodes = True
    nodes, links = m.node_tree.nodes, m.node_tree.links
    bsdf = next(n for n in nodes if n.type == 'BSDF_PRINCIPLED')
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = metal
    bsdf.inputs['Subsurface Weight'].default_value = sss
    bsdf.inputs['Subsurface Radius'].default_value = (1.0, 0.5, 0.25)
    bsdf.inputs['Subsurface Scale'].default_value = 0.05
    bsdf.inputs['Coat Weight'].default_value = coat
    coord = nodes.new('ShaderNodeTexCoord')
    if tex == 'wave':
        t = nodes.new('ShaderNodeTexWave'); t.bands_direction = wave_dir
        t.inputs['Distortion'].default_value = 4.0; out = 'Fac'
    elif tex == 'veins':
        t = nodes.new('ShaderNodeTexVoronoi'); t.feature = 'DISTANCE_TO_EDGE'; out = 'Distance'
    elif tex == 'cells':
        t = nodes.new('ShaderNodeTexVoronoi'); out = 'Distance'
    else:
        t = nodes.new('ShaderNodeTexNoise'); t.inputs['Detail'].default_value = 6.0; out = 'Fac'
    t.inputs['Scale'].default_value = scale
    links.new(coord.outputs['Object'], t.inputs['Vector'])
    b = nodes.new('ShaderNodeBump')
    b.inputs['Strength'].default_value = bump
    b.inputs['Distance'].default_value = 0.02
    links.new(t.outputs[out], b.inputs['Height'])
    links.new(b.outputs['Normal'], bsdf.inputs['Normal'])
    rn = nodes.new('ShaderNodeValToRGB')
    e0, e1 = rn.color_ramp.elements
    e0.color, e1.color = (*c1, 1), (*(c2 or c1), 1)
    e0.position, e1.position = ramp
    links.new(t.outputs[out], rn.inputs['Fac'])
    links.new(rn.outputs['Color'], bsdf.inputs['Base Color'])
    m.diffuse_color = (*c1, 1)
    return m


# ---------- assembly ----------
def build_assets(items, coll_name, cols, sx, sy):
    """items: [(name, builder() -> (bmesh, [materials]))]. Origin at bottom centre, laid out in a grid."""
    coll = bpy.data.collections.new(coll_name)
    bpy.context.scene.collection.children.link(coll)
    rows = (len(items) + cols - 1) // cols
    objs = []
    for i, (name, build) in enumerate(items):
        GROUPS.clear()
        _CUR[0] = 'body'
        bm, mats = build()
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        xs, ys, zs = zip(*(v.co[:] for v in bm.verts))
        bm.transform(Matrix.Translation(Vector(((min(xs) + max(xs)) / -2, (min(ys) + max(ys)) / -2, -min(zs)))))
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        bm.free()
        for m in mats:
            me.materials.append(m)
        ob = bpy.data.objects.new(name, me)
        coll.objects.link(ob)
        if len(GROUPS) > 1:  # only rig-ready assets get vertex groups
            for g in GROUPS:
                ob.vertex_groups.new(name=g)
        row, col = divmod(i, cols)
        in_row = min(cols, len(items) - row * cols)
        ob.location = ((col + (cols - in_row) / 2 - (cols - 1) / 2) * sx, ((rows - 1) / 2 - row) * sy, 0)
        sub = ob.modifiers.new('Subdivision', 'SUBSURF')
        sub.levels, sub.render_levels = 1, 2
        objs.append(ob)
    for ob in objs:  # UV unwrap
        bpy.context.view_layer.objects.active = ob
        ob.select_set(True)
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.01)
        bpy.ops.object.mode_set(mode='OBJECT')
        ob.select_set(False)
    return objs


def _aim(ob, target):
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat('-Z', 'Y').to_euler()


def studio(cam_loc, cam_target, lens=35, light_scale=1.0, light_target=(0, 0, 0.4)):
    scene = bpy.context.scene
    # cyclorama profile (y, z): floor then fillet into back wall; winding gives normals facing the scene
    prof = [(-16, 0), (-4, 0), (6, 0)] + [(6 + 5 * math.sin(a), 5 - 5 * math.cos(a)) for a in (k / 8 * math.pi / 2 for k in range(1, 9))] + [(11, 16)]
    bm = bmesh.new()
    cols = [[bm.verts.new((x, y, z)) for y, z in prof] for x in (-22, -7, 7, 22)]
    for a, b in zip(cols, cols[1:]):
        for j in range(len(prof) - 1):
            bm.faces.new((a[j], b[j], b[j + 1], a[j + 1])).smooth = True
    me = bpy.data.meshes.new('StudioBackdrop')
    bm.to_mesh(me)
    bm.free()
    me.materials.append(material('M_Backdrop', (0.62, 0.62, 0.62), rough=0.85, sss=0.0, scale=2, bump=0.0))
    scene.collection.objects.link(bpy.data.objects.new('StudioBackdrop', me))
    for name, loc, energy, size, color in (('Key_Light', (-6, -6, 8), 1500, 5, (1.0, 0.95, 0.88)),
                                            ('Fill_Light', (7, -5, 4), 500, 6, (0.88, 0.93, 1.0)),
                                            ('Rim_Light', (2, 8, 7), 1200, 4, (1.0, 1.0, 1.0))):
        ld = bpy.data.lights.new(name, 'AREA')
        ld.energy, ld.size, ld.color = energy * light_scale, size, color
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        _aim(lo, light_target)
        scene.collection.objects.link(lo)
    cam = bpy.data.objects.new('Camera', bpy.data.cameras.new('Camera'))
    cam.data.lens = lens
    cam.location = cam_loc
    _aim(cam, cam_target)
    scene.collection.objects.link(cam)
    scene.camera = cam
    world = bpy.data.worlds.new('StudioWorld')
    if hasattr(world, 'use_nodes'):
        world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs['Color'].default_value = (0.8, 0.8, 0.8, 1)
    bg.inputs['Strength'].default_value = 0.25
    scene.world = world
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 256
    scene.cycles.use_denoising = True
    scene.render.resolution_x, scene.render.resolution_y = 1920, 1080


def check_and_save(objs, blend_path, preview_path):
    """Asserts quads / UVs / base origin / no overlap, saves, optionally renders (`-- render`)."""
    boxes = {}
    for ob in objs:
        me = ob.data
        assert all(len(p.vertices) == 4 for p in me.polygons), f'{ob.name}: non-quad faces'
        assert me.uv_layers, f'{ob.name}: missing UVs'
        assert abs(min(v.co.z for v in me.vertices)) < 1e-4, f'{ob.name}: origin not at base'
        xs = [v.co.x + ob.location.x for v in me.vertices]
        ys = [v.co.y + ob.location.y for v in me.vertices]
        boxes[ob.name] = (min(xs), max(xs), min(ys), max(ys))
    names = list(boxes)
    for i, a in enumerate(names):
        for b in names[i + 1:]:
            A, B = boxes[a], boxes[b]
            assert A[1] < B[0] or B[1] < A[0] or A[3] < B[2] or B[3] < A[2], f'overlap: {a} / {b}'
    print('CHECK OK:', {o.name: len(o.data.polygons) for o in objs})
    if 'dry' in ARGS:
        return
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    if 'render' in ARGS:
        scene = bpy.context.scene
        scene.cycles.samples = 64
        scene.render.resolution_percentage = 50
        scene.render.filepath = preview_path
        bpy.ops.render.render(write_still=True)
