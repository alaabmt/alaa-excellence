# استوديو «أدب الكاتب» — قالب محلي (الإصدار 1.0.4 من الحزمة)

**الحالة: قالب اختباري فقط. لا يوجد محتوى من الكتاب ولا صوت معتمد.**

المرجع: `reference/MASTER_PROMPT.md` (قواعد الإنتاج الإلزامية 1.0.4). المواصفات المطبقة: 1080×1920 و30 إطارًا/ث وH264+AAC وfaststart، والمحتوى داخل x100..900 وy220..1510، وبلا ترجمة سفلية ولا مستطيلات زخرفية.

- الخطوط: `fonts/NotoSansArabic-VF.ttf` للنصوص و`fonts/NotoNaskhArabic-VF.ttf` للاقتباس (OFL). ممنوع Alexandria وIBM Plex Sans Arabic.
- الأصول الأصلية: `assets/tamayuz-logo.png`, `adab-al-katib-cover.jpg` (والنسخة المقتطعة من الهوامش البيضاء `-trimmed.jpg`), `dr-alaa-portrait.png`.
- `reference/current-narration-NOT-APPROVAL-SAMPLE.mp3`: تسجيل حالي، ليس عينة اعتماد صوتية.
- المشاهد: `template/scene.html` + storyboard JSON، مبنية على الفيديو المرجعي (انظر `reference/STYLE-FROM-REFERENCE-EP4.md`): بطاقات، أيقونات، هاتف، اقتباس بتظليل، كتاب، ختام بالصورة. كل مشهد له `start`/`end` مطلقان، وعناصره `at` مطلقة من توقيت كلمات الصوت النهائي (لا توزيع متساوٍ).
- التصيير: `cd scripts && NODE_PATH=$(npm root -g) node render.js ../template/storyboard.ref-test.json ../build/frames 30`
- التجميع: `scripts/assemble.sh build/frames build/out.mp4 [audio.wav]`

ينقص قبل الإنتاج النهائي: PDF المصدر (متوفر خارج المستودع)، الحلقة والمدى (صفحات)، اتصال ElevenLabs للصوت (ID في MASTER_PROMPT) والأفاتار، الموسيقى BgPuDFy4f4sijBAcuw1S، تلاوة موثقة إن وردت آيات، وأداة لاستخراج توقيت الكلمات من الصوت.
