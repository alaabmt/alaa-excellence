# Builds slides-ar.html and slides-en.html for post 016. Edit, then: python3 build.py && node render.js <folder> ar,en
B = '../brand/tamayuz10x-'
def imgs(kind): return ''.join(f'<img class="logo {t}" src="{B}{kind}-{t}.png" alt="Tamayuz 10X">' for t in ['color', 'ondark', 'navy'])
def footer(label, i): return f'<div class="footer"><span class="brand">{imgs("wordmark")}{label}</span><span class="ltr">{i} / 9</span></div>'
def page(lang, title, fonts, extra_css, slides):
    d = 'rtl' if lang == 'ar' else 'ltr'
    body = ''.join(f'\n<section class="slide {c}">\n  {b}\n  {footer(l, i + 1)}\n</section>\n' for i, (c, b, l) in enumerate(slides))
    return f'''<!doctype html>
<html lang="{lang}" dir="{d}">
<head>
<meta charset="utf-8">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?{fonts}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="slides.css">
<style>{extra_css}
.ltr{{direction:ltr;unicode-bidi:isolate}}
.ref.ltr{{text-align:left}}
</style>
</head>
<body>{body}
</body>
</html>
'''

SLUG = 'article-oe-evidence-medication-reconciliation'
C1 = '<span class="ltr">Giannini et al., BMJ Open, 2019</span>'
C2 = '<span class="ltr">Redmond et al., Cochrane, 2018</span>'
C3 = '<span class="ltr">Anderson et al., AJHP, 2019</span>'
C4 = '<span class="ltr">Schnipper et al., BMJ Qual Saf, 2022</span>'
C5 = '<span class="ltr">Schnipper et al., BMJ Qual Saf, 2023</span>'
C15 = '<span class="ltr">Redmond · Giannini</span>'
NAME = '<span>د. علاء محمد أحمد</span>'
EN_NAME = '<span>Dr. Alaa Mohammad Ahmed</span>'
R = 'class="ref ltr" style="font-size:16px;margin-top:3px;line-height:1.35"'
REFS = f"""<p {R}><b>[1]</b> Giannini, O., et al. (2019). Prevalence, clinical relevance and predictive factors of medication discrepancies revealed by medication reconciliation at hospital admission: prospective study in a Swiss internal medicine ward. <i>BMJ Open</i>, 9(5), e026259.</p>
  <p {R}><b>[2]</b> Redmond, P., et al. (2018). Impact of medication reconciliation for improving transitions of care. <i>Cochrane Database Syst Rev</i>, 8(8), CD010791.</p>
  <p {R}><b>[3]</b> Anderson, L. J., et al. (2019). Effect of medication reconciliation interventions on outcomes: a systematic overview of systematic reviews. <i>Am J Health Syst Pharm</i>, 76(24), 2028–2040.</p>
  <p {R}><b>[4]</b> Schnipper, J. L., et al. (2022). Effects of a refined evidence-based toolkit and mentored implementation on medication reconciliation at 18 hospitals: results of the MARQUIS2 study. <i>BMJ Qual Saf</i>, 31(4), 278–286.</p>
  <p {R}><b>[5]</b> Schnipper, J. L., et al. (2023). What works in medication reconciliation: an on-treatment and site analysis of the MARQUIS2 study. <i>BMJ Qual Saf</i>, 32(8), 457–469.</p>"""
SL = 'style="font-size:84px;min-width:260px"'
L = lambda x: f'<span class="ltr">{x}</span>'
LI = 'style="font-size:28px;padding:12px 0"'
ar=[]
ar.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">التميّز التشغيلي · من الدراسات العلمية</div>
  <h1 style="font-size:50px;line-height:1.55">عند دخول المريض المستشفى، يدوّن الفريق قائمة بأدويته، وقد تغيب عنها أدوية يتناولها في بيته أو تُكتب جرعة خاطئة.</h1>
  <h1 class="dim" style="margin-top:10px;font-size:31px;line-height:1.65">وفي جناح باطني في سويسرا، قارن الباحثون قائمة بناها صيدلي بقائمة الأطباء المعتادة لدى {L('100')} مريض، فأحصوا {L('524')} حالة عدم تطابق. وفي {L('18')} مستشفى أو نظامًا صحيًا في أمريكا الشمالية، انخفض المعدل لكل مريض من {L('2.85')} إلى {L('0.98')} خلال البرنامج، في دراسة قارنت قبل التطبيق وبعده. أما كوكرين، وهي جهة تراجع الدليل الصحي، فوجدت {L('25')} تجربة عشوائية، ووصفت يقين الدليل على خفض عدم التطابق بأنه منخفض جدًا، ولم تجد يقينًا بأثر في الأذى الدوائي.</h1>
  <p class="lead">فماذا تقول خمس دراسات نُشرت بين عامَي {L('2018')} و{L('2023')}؟</p>
  <div class="swipe">← اسحب للمتابعة</div>""",NAME))
ar.append(('',f"""<div class="kicker">الفكرة</div>
  <h2>ما مطابقة الأدوية، ولماذا تهم؟</h2>
  <p class="lead">مطابقة الأدوية أن يبني شخص مدرَّب أدق قائمة ممكنة بأدوية المريض، ويقارنها بالأدوية المطلوبة في المستشفى، ويصحّح ما يختلف ويوثّقه، عند الدخول وعند الخروج.</p>
  <div class="box">
    <p>ويُسمّى كل اختلاف بين ما يتناوله المريض فعلًا وما هو مطلوب أو مدوّن «عدم تطابق في الأدوية». وقد رُبط عدم التطابق بالحوادث الدوائية الضارة، وهي الأذى الذي يسببه دواء. وسؤال هذه الدراسات: كم حالة عدم تطابق توجد؟ وهل يجعل تصحيحها المرضى أكثر أمانًا؟</p>
  </div>""",C2))
ar.append(('amber',f"""<div class="kicker">جناح واحد في سويسرا</div>
  <div class="stat" style="margin-top:14px"><span class="n" style="font-size:84px;min-width:260px;color:#14284b">{L('524')}</span><p>هو عدد حالات عدم التطابق عند الدخول لدى أول {L('100')} مريض في جناح للأمراض الباطنية، بمعدل {L('5.24')} لكل مريض. وقد قارنت الدراسة قائمة بناها صيدلي بقائمة الطبيب المعتادة.</p></div>
  <ul class="clean">
    <li {LI}>صُنّفت حالة واحدة على الأقل لدى {L('47')} مريضًا بأنها ذات أهمية سريرية، وصُنّفت {L('19%')} من الحالات «مهمة» و{L('2%')} «خطيرة».</li>
    <li {LI}>وكُشفت {L('67%')} من الحالات أثناء مقابلة الصيدلي للمريض أو لمن يرعاه.</li>
    <li {LI}>لكنها دراسة في جناح واحد، ولم تقِس ما إذا لحق بالمرضى ضرر.</li>
  </ul>""",C1))
ar.append(('',f"""<div class="kicker">مراجعة كوكرين ({L('2018')})</div>
  <h2 style="line-height:1.8">بدت حالات عدم التطابق أقل، لكن اليقين منخفض جدًا</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>{L('0.53')}</span><p>هي نسبة الخطر في {L('20')} تجربة قارنت نسبة المرضى الذين وقعت لهم حالة واحدة على الأقل: نحو {L('53')} مريضًا مع المطابقة مقابل كل {L('100')} في الرعاية المعتادة.</p></div>
  </div>
  <p class="small" style="margin-top:14px">كوكرين جهة تنشر مراجعات منهجية للدليل الصحي. وجمعت هذه المراجعة {L('25')} تجربة عشوائية شملت {L('6,995')} مشاركًا. وقدّر الباحثون اليقين بطريقة {L('GRADE')}، وهي طريقة لتقدير مدى الثقة بالدليل، بأن يقين الدليل على خفض عدم التطابق منخفض جدًا. وفي الحوادث الدوائية الضارة بلغت نسبة الخطر {L('1.09')}، وفترة الثقة، أي المدى الذي يرجَّح أن تقع فيه القيمة الحقيقية، من {L('0.91')} إلى {L('1.30')} تشمل القيمة {L('1')}، أي انعدام الفرق، ويقين هذا الدليل منخفض. وخلصوا إلى أنه لا يقين بأثر المطابقة في الحوادث الدوائية الضارة ولا في استخدام الخدمات الصحية.</p>""",C2))
ar.append(('',f"""<div class="kicker">استعراض للمراجعات ({L('2019')})</div>
  <h2 style="line-height:1.8">قلّة من المراجعات تتسق خلاصاتها مع أثر للمطابقة وحدها</h2>
  <ul class="clean">
    <li {LI}>جمع هذا الاستعراض {L('11')} مراجعة منهجية، صُنّفت تسع منها عالية الجودة. وضمّت أغلب المراجعات دراسات لحزم من الإجراءات تُعدّ المطابقة عنصرًا مركزيًا فيها.</li>
    <li {LI}>وجدت {L('3')} من {L('5')} مراجعات نظرت في كل أنواع عدم التطابق دليلًا منخفض الجودة جدًا على أن التدخلات قلّلته. ولم تجد أي من مراجعتين نظرتا في الحالات المهمة سريريًا أثرًا.</li>
    <li {LI}>ولم تجد أي من {L('4')} مراجعات نظرت في النتائج السريرية أثرًا. وخلص الباحثون إلى أن أقلية من المراجعات التسع عالية الجودة جاءت خلاصاتها متسقة مع أثر للمطابقة وحدها، وأن هذه الخلاصات كلها تقريبًا قامت على دليل منخفض الجودة جدًا.</li>
  </ul>""",C3))
ar.append(('',f"""<div class="kicker">برنامج في {L('18')} مستشفى</div>
  <h2 style="line-height:1.8">انخفض معدل عدم التطابق، لكن في دراسة قبل وبعد</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" dir="rtl" style="font-size:48px;min-width:360px;direction:rtl;unicode-bidi:isolate">من {L('2.85')} إلى {L('0.98')}</span><p>هو انخفاض معدل عدم التطابق في أوامر الدخول أو الخروج لكل مريض خلال البرنامج، في عيّنة من {L('4,947')} مريضًا في دراسة لتحسين الجودة بين عامي {L('2016')} و{L('2018')}.</p></div>
  </div>
  <p class="small" style="margin-top:14px">قدّم البرنامج للمستشفيات مجموعة أدوات فيها {L('17')} تدخلًا على مستوى النظام، وهي تغييرات في تنظيم العمل، و{L('6')} على مستوى المريض، وهي إجراءات تُقدَّم للمريض نفسه ولم يتلقّها كل المرضى، مع مرشد من الأطباء لكل موقع. وفي تحليل للمواقع السبعة عشر التي توافرت فيها بيانات كافية، ارتبط التدخل بانخفاض نسبي قدره {L('5%')} كل شهر مقارنةً بالاتجاه الذي كان قائمًا قبله. لكن الدراسة قارنت المواقع نفسها قبل التغييرات وبعدها، وكان مقياسها عدّ حالات عدم التطابق في الأوامر، لا الضرر الذي يلحق بالمرضى.</p>""",C4))
ar.append(('',f"""<div class="kicker">ما ارتبط بأكبر انخفاض</div>
  <h2 style="line-height:1.8">أدق قائمة في قسم الطوارئ ارتبطت بأكبر انخفاض</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>{L('0.40')}</span><p>هي النسبة المعدّلة للمعدل، وهي مقارنة بين معدلين، لدى من أعدّ له مختص صحي مدرَّب أدق قائمة في قسم الطوارئ: نحو {L('40')} حالة مقابل كل {L('100')} متوقعة لدى من لم يتلقَّها، بعد تعديل إحصائي.</p></div>
  </div>
  <p class="small" style="margin-top:14px">وبلغت النسبة {L('0.57')} للمطابقة عند الدخول على يد مختص مدرَّب، و{L('0.64')} عند الخروج. وكان أدنى معدل لدى من تلقوا قائمة قسم الطوارئ ومطابقة الخروج معًا. وهذه ارتباطات من تحليل يقارن المرضى بحسب ما تلقوه فعلًا، فقد تفسر فروق أخرى بينهم جزءًا من النتيجة.</p>""",C5))
ar.append(('dark',f"""<div class="kicker">ما يستنتجه الكاتب من الدراسات</div>
  <h2>من أين يبدأ قائد المستشفى؟</h2>
  <ul class="clean">
    <li><span class="num">1</span>يحدد ما يريد تقليله، ويقيس عدم التطابق والأذى معًا.</li>
    <li><span class="num">2</span>يجعل مختصًا مدرَّبًا يعدّ القائمة في قسم الطوارئ ويراجعها عند الخروج.</li>
    <li><span class="num">3</span>يقيس معدل عدم التطابق في عينة شهرية، ويجرّب في بضعة أقسام مع أقسام للمقارنة.</li>
  </ul>
  <p class="small" style="margin-top:10px">هذا ملخص لخطوات المقال الست، استنتجها الكاتب من الدراسات، ولم تختبر أي دراسة أثرها مجتمعةً.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">لو راجعتم اليوم قوائم أدوية مرضاكم، هل ستعرفون كم منها يخالف ما يتناولونه فعلًا؟ وهل ستعرفون إن كان تصحيحها يقلّل الأذى الذي يلحق بالمرضى، أم ستكتفون بعدّ ما صحّحتموه؟</div>""",NAME))
ar.append(('',f"""<div class="kicker">المصادر وحدود الدليل</div>
  <h2 style="font-size:46px">حدود هذه الأدلة</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">وصفت مراجعة كوكرين اليقين على عدم التطابق بأنه منخفض جدًا، وعلى الحوادث الدوائية الضارة بأنه منخفض. ووجد استعراض المراجعات أن أقلية من المراجعات عالية الجودة تتسق خلاصاتها مع أثر للمطابقة وحدها.</li>
    <li style="font-size:22px;padding:6px 0">شملت الدراسة السويسرية {L('100')} مريض في جناح واحد، وقاست عدم التطابق لا الضرر. وقارنت دراسة أمريكا الشمالية المواقع نفسها قبل التغييرات وبعدها، وقارن تحليل 2023 المرضى بحسب ما تلقوه.</li>
    <li style="font-size:22px;padding:6px 0">ولا يذكر ما نُشر من ملخصات هذه الدراسات أن أيًّا من الدراسات أُجريت في بلد عربي، ولم تختبر أي منها المطابقة خارج الرعاية الصحية.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:18px;line-height:1.5"><b>تنويه تحريري:</b> الآراء والتحليلات الواردة في هذا المقال تمثل رأي الكاتب وتحليله المهني استنادًا إلى المصادر المشار إليها، ولا تمثل بالضرورة المواقف الرسمية للجهات المذكورة. وللاطلاع على المعلومات والمراجع الأصلية والكاملة والأحدث، يُرجى الرجوع مباشرة إلى المصادر الأصلية والوثائق الرسمية الواردة في قائمة المراجع.</p>
  {REFS}
  <p class="small" style="margin-top:6px;font-size:21px"><b>المقال الكامل:</b> <span class="ltr">tamayuz10x.com/{SLUG}.html</span></p>
  <div class="end-logo" style="margin-bottom:2px">{imgs("logo")}<span class="ltr">tamayuz10x.com</span></div>""",'<span>د. علاء محمد أحمد · التميّز التشغيلي</span>'))
en=[]
en.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">Operational Excellence · What the research says</div>
  <h1 style="font-size:48px">When a patient is admitted to the hospital, staff write down the patient's medicines. The list can miss a medicine taken at home or record a wrong dose.</h1>
  <h1 class="dim" style="margin-top:10px;font-size:31px">On one ward in Switzerland, a pharmacist's lists for 100 patients differed from the physicians' lists in 524 places, each one a discrepancy. In a quality improvement program at 18 hospitals or health systems in North America, the discrepancy rate per patient fell from 2.85 to 0.98. This was a before-and-after study. Cochrane, an organization that reviews health evidence, found 25 randomized trials (studies that assign patients to groups by chance). It rated the evidence that checking the lists reduces discrepancies as very low certainty, and could not say whether it changes harm from medicines.</h1>
  <p class="lead">So what do five studies published from 2018 to 2023 show?</p>
  <div class="swipe">Swipe →</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">The idea</div>
  <h2>What is medication reconciliation, and why does it matter?</h2>
  <p class="lead">A trained person builds the most accurate list possible of the patient's medicines, compares it with the medicines ordered in the hospital, and fixes and documents any differences, at admission and at discharge.</p>
  <div class="box"><p style="font-size:30px">Each unintended mismatch between what the patient actually takes and what is ordered or recorded is called a medication discrepancy. Discrepancies have been linked with adverse drug events, meaning harm caused by a medicine. These studies ask two questions. How many discrepancies are there? And does fixing them make patients safer?</p></div>""",C15))
en.append(('amber',f"""<div class="kicker">One ward in Switzerland</div>
  <div class="stat" style="margin-top:14px"><span class="n" style="font-size:84px;min-width:260px;color:#14284b">524</span><p>discrepancies at admission among the first 100 patients on an internal medicine ward, an average of 5.24 per patient. A pharmacist's list was compared with the physician's standard list.</p></div>
  <ul class="clean">
    <li {LI}>For 47 patients, at least one discrepancy was clinically relevant. Of all discrepancies, 19% were rated significant and 2% serious.</li>
    <li {LI}>67% were found during the pharmacist's interview with the patient or caregivers.</li>
    <li {LI}>But this was one ward, and the study did not measure whether patients were harmed.</li>
  </ul>""",C1))
en.append(('',f"""<div class="kicker">The Cochrane review (2018)</div>
  <h2 style="line-height:1.3">Fewer discrepancies were reported, but the certainty is very low</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>0.53</span><p>was the risk ratio across 20 trials that compared patients with at least one discrepancy: about 53 patients with reconciliation for every 100 with usual care.</p></div>
  </div>
  <p class="small" style="margin-top:14px">Cochrane publishes systematic reviews, which collect and assess the studies on one question. This review included 25 randomized trials (studies that assign patients to groups by chance) with 6,995 participants. The researchers used GRADE, a standard method for judging how much confidence evidence deserves, and rated the certainty as very low. For adverse drug events the risk ratio was 1.09, and its 95% confidence interval, 0.91 to 1.30, includes 1, meaning no difference. They could not say whether reconciliation changes adverse drug events or use of health care.</p>""",C2))
en.append(('',f"""<div class="kicker">An overview of systematic reviews (2019)</div>
  <h2 style="line-height:1.3">Few reviews drew conclusions pointing to an effect of reconciliation alone</h2>
  <ul class="clean">
    <li {LI}>This overview, a review of reviews, gathered 11 systematic reviews. Most of the reviews included studies of bundles of actions in which reconciliation was a central component.</li>
    <li {LI}>Three of the five reviews that counted all discrepancies found very low-quality evidence that interventions reduced them. Neither of two reviews on clinically significant discrepancies found an intervention effect.</li>
    <li {LI}>None of four reviews on clinical outcomes found an effect. The researchers concluded that among the 9 reviews rated high quality, a minority drew conclusions consistent with a measurable effect of reconciliation alone, and almost all of those rested on very low-quality evidence.</li>
  </ul>""",C3))
en.append(('',f"""<div class="kicker">A program at 18 hospitals</div>
  <h2 style="line-height:1.3">The rate fell, but this was a before-and-after study</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" style="font-size:56px;min-width:340px">2.85 to 0.98</span><p>was the discrepancy rate in admission or discharge orders per patient, among 4,947 patients sampled in a quality improvement study from 2016 to 2018.</p></div>
  </div>
  <p class="small" style="margin-top:14px">The program gave hospitals a toolkit with 17 system-level interventions, which change how the work is organized, and 6 patient-level interventions, which an individual patient receives, plus a physician mentor for each site. In an analysis of 17 sites, the intervention was associated with a 5% relative decrease per month, compared with the trend before the program. But the study compared the same sites before and after, and it counted discrepancies in orders, not harm to patients.</p>""",C4))
en.append(('',f"""<div class="kicker">What was linked to the largest reduction</div>
  <h2 style="line-height:1.3">A history taken in the emergency department stood out</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>0.40</span><p>was the adjusted rate ratio for patients who had a best possible medication history, the most accurate list possible, taken in the emergency department by a trained clinician: about 40 discrepancies for every 100 expected in patients who did not.</p></div>
  </div>
  <p class="small" style="margin-top:14px">The ratio was 0.57 for reconciliation at admission by a trained clinician, and 0.64 at discharge. Patients who had both the emergency department list and the discharge reconciliation had the lowest rate. These are associations from an analysis that compares patients by what they received, so other differences between patients may explain part of the result.</p>""",C5))
en.append(('dark',f"""<div class="kicker">The author's reading of the studies</div>
  <h2>What can leaders do?</h2>
  <ul class="clean">
    <li style="font-size:33px"><span class="num">1</span>Decide what to reduce, and measure both discrepancies and harm.</li>
    <li style="font-size:33px"><span class="num">2</span>Have a trained clinician take the list in the emergency department, and check it again at discharge.</li>
    <li style="font-size:33px"><span class="num">3</span>Measure the rate in a monthly sample, and try it in a few units with comparison units.</li>
  </ul>
  <p class="small" style="margin-top:10px">These three points condense the six steps in the article. The author inferred them from the studies, and no study tested their combined effect.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">Do you know how many medication lists in your organization differ from what patients actually take? And do you know whether correcting them reduces harm, or do you only count the corrections?</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">Sources and limits</div>
  <h2 style="font-size:48px">What this evidence can and cannot tell us</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">Cochrane rated the evidence on discrepancies as very low in certainty and on adverse drug events as low. The overview found that a minority of the high-quality reviews drew conclusions consistent with an effect of reconciliation alone.</li>
    <li style="font-size:22px;padding:6px 0">The Swiss study covered 100 patients on one ward and measured discrepancies, not harm. The North American study compared the same sites before and after, and its later analysis compared patients by what they received.</li>
    <li style="font-size:22px;padding:6px 0">The abstracts do not say whether any study took place in an Arab country, and none of the studies tested reconciliation outside health care.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:18px;line-height:1.5"><b>Editorial disclaimer:</b> The views and analyses presented in this article represent the author’s professional interpretation based on the cited sources and do not necessarily represent the official positions of the organizations mentioned. For the original, complete and most current information, please consult the primary sources and official documents listed in the references.</p>
  {REFS}
  <p class="small" style="margin-top:6px;font-size:21px"><b>Full article:</b> tamayuz10x.com/en/{SLUG}.html</p>
  <div class="end-logo" style="margin-bottom:2px">{imgs("logo")}<span class="ltr">tamayuz10x.com</span></div>""",'<span>Dr. Alaa Mohammad Ahmed · Operational Excellence</span>'))
AR_CSS = ''':root{--serif:'Amiri',serif;--sans:'IBM Plex Sans Arabic',sans-serif}
.kicker{letter-spacing:0;text-transform:none;font-size:28px}
h1{font-size:88px;line-height:1.35}
h2{font-size:68px;line-height:1.4}
p,li{line-height:1.7}
.stat .n{direction:ltr;text-align:right}
h1 .ltr,h2 .ltr{font-family:var(--sans);font-weight:600}'''
EN_CSS = ''':root{--serif:'Source Serif 4',Georgia,serif;--sans:'Inter',Arial,sans-serif}'''
open('slides-ar.html','w').write(page('ar','ماذا حدث حين كلّفت مستشفيات مختصًا مدرَّبًا بمراجعة قائمة أدوية المريض؟','family=Amiri:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;600',AR_CSS,ar))
open('slides-en.html','w').write(page('en','What Happened When Hospitals Had Trained Staff Check Each Patient\'s Medicine List?','family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&family=Inter:wght@400;600',EN_CSS,en))
