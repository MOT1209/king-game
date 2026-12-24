# دليل حيوانات King Craft

ستة حيوانات بنماذج وخامات أصلية مرسومة بالكود: `dog`، `sheep`، `cow`، `chicken`، `rooster`، `hog`.

| الملف | المحتوى |
|---|---|
| `build_animals.py` | النماذج والألوان والبناء (يستخدم `../items/itemsgen/kit.py`) |
| `animals.blend` | مشهد Blender |
| `textures/<animal>.png` | الخامة 128×128 |
| `export/<animal>.glb` | للعبة: 1 بلوك = 1 متر، الأقدام عند الارتفاع 0، والوجه نحو +Z في three.js |
| `renders/` | صورة من الأمام وصورة من الخلف |
| `block-animals/` | 15 حيوانًا آخر من مصدر منفصل (المصدر والرخصة غير موثّقين) |

أجزاء كل ملف: `<animal>_body`، `_head`، `_tail`، ثم `_leg_front_left/right` و`_leg_back_left/right` للأربع أرجل، أو `_leg_left/right` و`_wing_left/right` للطيور. محور كل جزء عند مفصله، فتحريك الرجل هو `leg.rotation.x = Math.sin(t) * 0.6`. لا توجد حركات (animation clips) جاهزة داخل الملفات.

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b -P build_animals.py
```
