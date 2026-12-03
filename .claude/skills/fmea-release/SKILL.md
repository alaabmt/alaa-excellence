---
name: fmea-release
description: Release and publication steps for an approved Preventive Engineering / FMEA article pair — pre-publish checks, draft PR, CI, merge with expected SHA only on the owner's approval, deployment wait, live URL verification, and honest status reporting (Draft … Live verified).
---
# النشر — مقالات هندسة الوقاية

1. اقرأ `AGENTS.md` و`standards/fmea/RUBRIC_AND_RELEASE_GATES.md` وشغّل مهارة `tamayuz-publish-check`، ثم:
   - `python3 scripts/check_fmea_article_gates.py --slug <slug>`
   - `python3 scripts/check_fmea_article_layout.py --slug <slug> --shots <مجلد>`
   - `python3 scripts/test_fmea_weekly_browser.py`
2. افتح PR مسودة بعنوان «DRAFT for review: Preventive Engineering — <العنوان>». لا تدمج دون موافقة المالك على المسودة المحددة.
3. بعد الموافقة: اضبط التواريخ، ادمج `main` في الفرع، أعد توليد sitemap بعد الالتزام، أعد الفحوص، ثم الدمج بـ SHA الكامل المتوقع وبعد أن تصير كل الفحوص خضراء.
4. انتظر نشر Pages ثم افتح الرابطين العربي والإنجليزي وتحقق (مع معامل كسر الكاش) أن 200 وأن التعديل ظاهر في الصفحة الحية.
5. قل حالة الصفحة بالمفردات الدقيقة: Draft / Editorially reviewed / Scientifically verified / QA passed / Merged / Deployed / Live verified. ولا تقل «منشور» قبل Live verified. اذكر صراحة كل اختبار لم يُنفَّذ.
6. لا تُجرِ إرسالًا حيًا إلى قاعدة بيانات الملاحظات دون إذن صريح.
7. بعد النشر الناجح: بطاقة الخطّاف حسب أمر الروتين.
