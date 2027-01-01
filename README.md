# أين في ليبيا؟

لعبة خرائط في المتصفح: شاهد الصورة، واقرأ التلميح، وحدّد المكان على خريطة ليبيا. يمكنك اللعب وحدك أو مع أصدقائك في غرفة برمز من ستة أرقام.

- `index.html`: اللعبة كلها.
- `config.js`: رابط قاعدة بيانات Firebase. إذا كان فارغًا فستعمل اللعبة فرديًا فقط.
- `net.js`: يربط الغرف بـ Firebase Realtime Database.
- `database.rules.json`: قواعد الحماية، تُلصق في تبويب Rules في Firebase.
- `vendor/`: مكتبة Firebase، نسخة 13.5.1، برخصة Apache-2.0.

حدود ليبيا وجيرانها من [Natural Earth](https://www.naturalearthdata.com/) بمقياس 1:10m، وهي ملكية عامة. صورة التضاريس `map.webp` مُعدّة من ارتفاعات [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (بيانات USGS وNOAA) وألوان NASA Blue Marble، والخضرة في الشمال تقريبية.

مصادر الصور ورخصها مكتوبة داخل اللعبة، تحت لوحة الترتيب.
