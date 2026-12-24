# دليل عناصر ماين كرافت (كل العناصر بدون الأدوات)

هذا المجلد يولّد **كل عناصر ماين كرافت** (حسب قائمة `item/item-guide.md`) باستخدام Blender، **باستثناء الأدوات** (السيوف/الفؤوس/المعاول... لأن مجلد `tools/` يتولّد لدى وكيل آخر).

## الإحصائيات

- عدد العناصر في الكتالوج: **1703** عنصر (كل الفئات غير الأدوات).
- الفئات المغطاة: عناصر الكتل، عناصر العالم/الصياغة، العناصر غير المباشرة، بيوض الاستدعاء، عناصر التعليم، العناصر المحذوفة، العناصر غير المنفذة، عناصر النكت (April Fools).
- تم التحقق برمجياً: كل عنصر من الـ 1703 يُولَّد له سبرايت 16×16 (RGBA) بدون أخطاء.

## المخرجات

- `items.blend` — مشهد Blender: 1703 مجسّم 3D حقيقي على شبكة 47×37، مجموعة (Collection) لكل فئة.
- `export/items.glb` — كل المجسمات للعبة: عقدة واحدة لكل عنصر باسم الـ slug، والأصل في مركز العنصر، 1 بلوك = 1 متر، والواجهة نحو +Z في three.js.
- `export/items_atlas.png` — الخامة المشتركة الوحيدة (1024×1024، مضمّنة أيضًا في الـ GLB).
- `export/items.json` — لكل slug: الاسم، الفئة، النوع (`block`/`flat`)، الشفافية، وخانة الأيقونة في الأطلس.
- `textures/<slug>.png` — أيقونات الجرد 16×16.
- `renders/<slug>.png` — رندر Blender لكل عنصر 96×96، و`items_sheet.png` للكل، و`items_34.png` لقطة قريبة.

## كيف يعمل البناء

1. `itemsgen/catalog.py` يبني قائمة الأسماء والفئات.
2. `itemsgen/sprites.py` يعطي أيقونة 16×16 لكل عنصر.
3. `itemsgen/models.py` يعطي مجسّم الصناديق (أسوار، أسِرّة، قوارب، صناديق، رؤوس...)؛ والمكعبات/الأنصاف/الدرج من `iso.py`.
4. أي عنصر بلا صناديق تُبثق صورته إلى مجسّم بسُمك بكسل أو أكثر (`thickness`).
5. `build_items.py` يجمع كل الخامات في أطلس واحد بمادتين فقط، ثم يصدّر ويرندر.

## إعادة البناء والفحص

من مجلد `items/`:

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b -P build_items.py
```

```powershell
python check_items.py
```

## الاستخدام في three.js

```js
const { scene } = await new GLTFLoader().loadAsync('items.glb')
const map = scene.getObjectByName('apple').material.map
map.minFilter = THREE.NearestFilter // mipmaps would bleed between atlas cells
map.generateMipmaps = false
const apple = scene.getObjectByName('apple').clone()
```

كل العقد عند نقطة الأصل، فلا تُضف `scene` كاملًا؛ خذ العنصر المطلوب فقط.

## ملاحظات

- الأدوات (سيوف، معاول...) خارج هذا المجلد، في `tools/`.
- الأسماء المتشابهة بعد التطبيع تأخذ لاحقة الفئة: `stick__joke`، `blaze_rod__joke`، `breeze_rod__joke`، `barrier__block`.
