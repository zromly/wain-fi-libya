# وين في ليبيا؟

لعبة خرائط في المتصفح: شوف الصورة، اقرأ التلميح، وحدد المكان على خريطة ليبيا. تلعبها بروحك أو مع أصحابك في غرفة بكود من ستة أرقام.

- `index.html`: اللعبة كلها.
- `config.js`: رابط قاعدة بيانات Firebase. لو فاضي، تخدم اللعبة فردي بس.
- `net.js`: يربط الغرف بـ Firebase Realtime Database.
- `database.rules.json`: قواعد الحماية، تنلصق في تبويب Rules في Firebase.
- `vendor/`: مكتبة Firebase، نسخة 13.5.1، برخصة Apache-2.0.

حدود ليبيا وجيرانها من [Natural Earth](https://www.naturalearthdata.com/) بمقياس 1:10m، وهي ملكية عامة. صورة التضاريس `map.webp` معمولة من ارتفاعات [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (بيانات USGS وNOAA) وألوان NASA Blue Marble، والخضرة في الشمال تقريبية.

مصادر الصور ورخصها مكتوبة داخل اللعبة، تحت لوحة الترتيب.
