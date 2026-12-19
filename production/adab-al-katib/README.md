# قالب إنتاج «أدب الكاتب» — محلي

حالة: **قالب اختباري فقط — لا يحتوي محتوى من الكتاب ولا صوتًا.**

- الخط: `fonts/NotoSansArabic-VF.ttf` (رخصة OFL، من مستودع google/fonts). لا يُستخدم Alexandria ولا IBM Plex Sans Arabic.
- الشعار: `assets/logo-madar.png` مقتطع من `assets/images/madar-logo-final-20260906.png` دون تعديل (يحتاج تأكيد أنه الشعار المعتمد).
- المشاهد: `template/scene.html`، والوصف في storyboard JSON (أنواع: title / content / quote). أزمنة ظهور العناصر (`at`) تُربط بتوقيت التعليق الصوتي الفعلي.
- التصيير: `cd scripts && NODE_PATH=$(npm root -g) node render.js ../template/storyboard.test.json ../build/frames 30`
- التجميع: `scripts/assemble.sh build/frames build/out.mp4 [audio.wav]`
- الناتج الاختباري: `build/test-template.mp4` (1080p، 30 إطارًا/ث، صمت).

ينقص: النص المصدر، صوت ElevenLabs، الأفاتار، غلاف الكتاب، تلاوة موثقة.
