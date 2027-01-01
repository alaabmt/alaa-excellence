# Builds slides-ar.html and slides-en.html for post 017. Edit, then: python3 build.py && node render.js <folder> ar,en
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

SLUG = 'article-oe-evidence-lean-hospitals'
C1 = '<span class="ltr">Moraros et al., Int J Qual Health Care, 2016</span>'
C2 = '<span class="ltr">Zepeda-Lugo et al., IJERPH, 2020</span>'
C3 = '<span class="ltr">Wang et al., IJHPM, 2025</span>'
C4 = '<span class="ltr">Mazzocato et al., Qual Saf Health Care, 2010</span>'
C5 = '<span class="ltr">D\'Andreamatteo et al., Health Policy, 2015</span>'
NAME = '<span>د. علاء محمد أحمد</span>'
EN_NAME = '<span>Dr. Alaa Mohammad Ahmed</span>'
R = 'class="ref ltr" style="font-size:16px;margin-top:3px;line-height:1.35"'
REFS = f"""<p {R}><b>[1]</b> Moraros, J., et al. (2016). Lean interventions in healthcare: do they actually work? A systematic literature review. <i>Int J Qual Health Care</i>, 28(2), 150–165.</p>
  <p {R}><b>[2]</b> Zepeda-Lugo, C., et al. (2020). Assessing the impact of lean healthcare on inpatient care: a systematic review. <i>Int J Environ Res Public Health</i>, 17(15), 5609.</p>
  <p {R}><b>[3]</b> Wang, J., et al. (2025). A systematic review of Lean implementation in hospitals: impact on efficiency, quality, cost, and satisfaction. <i>Int J Health Policy Manag</i>, 14, 8974.</p>
  <p {R}><b>[4]</b> Mazzocato, P., et al. (2010). Lean thinking in healthcare: a realist review of the literature. <i>Qual Saf Health Care</i>, 19(5), 376–382.</p>
  <p {R}><b>[5]</b> D'Andreamatteo, A., et al. (2015). Lean in healthcare: a comprehensive review. <i>Health Policy</i>, 119(9), 1197–1209.</p>"""
SL = 'style="font-size:84px;min-width:260px"'
L = lambda x: f'<span class="ltr">{x}</span>'
LI = 'style="font-size:28px;padding:12px 0"'
ar=[]
ar.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">التميّز التشغيلي · من الدراسات العلمية</div>
  <h1 style="font-size:50px;line-height:1.55">تواجه خدمات الرعاية الصحية تحديات في رفع الكفاءة والجودة وفي التعامل مع ارتفاع الطلب، فلجأ بعض المستشفيات إلى منهج «لين».</h1>
  <h1 class="dim" style="margin-top:10px;font-size:31px;line-height:1.65">«لين» أسلوب لتحسين الجودة بدأ في صناعة السيارات، ويسعى إلى إزالة الأنشطة التي لا تضيف قيمة. وفي مراجعة عن المرضى المنوَّمين، أفادت {L('16')} دراسة من {L('23')} دراسة قاست مدة الإقامة أظهرت قِصرها. وفي مراجعة أخرى اجتازت {L('22')} مقالة فحص الجودة، ولم يجد الباحثون ارتباطًا ذا دلالة إحصائية برضا المرضى ولا بنتائجهم الصحية.</h1>
  <p class="lead">فماذا تقول خمس مراجعات علمية نُشرت بين عامي {L('2010')} و{L('2025')}؟</p>
  <div class="swipe">← اسحب للمتابعة</div>""",NAME))
ar.append(('',f"""<div class="kicker">الفكرة</div>
  <h2>ما «لين»، وبأي مقياس نحكم عليه؟</h2>
  <p class="lead">«لين» منهج لتحسين الجودة، بدأ في صناعة السيارات وغيرها، ثم انتقل إلى الرعاية الصحية، ويركّز على تقليل الأنشطة التي لا تضيف قيمة.</p>
  <div class="box">
    <p>تختلف المراجعات في ما تعدّه نجاحًا. فمقياس سير العمل يصف كيف يسير العمل، كزمن الانتظار ومدة الإقامة. ومقياس النتيجة يصف ما يحدث للناس، كالنتائج الصحية والرضا.</p>
  </div>""",C1))
ar.append(('amber',f"""<div class="kicker">مراجعة {L('2016')} التي سألت: هل ينجح «لين» فعلًا؟</div>
  <div class="stat" style="margin-top:14px"><span class="n" style="font-size:84px;min-width:260px;color:#14284b">{L('22')}</span><p>هو عدد المقالات التي اجتازت فحص الجودة، بعد بحث في تسع قواعد بيانات. وتناولت {L('15')} منها نتائج سير العمل، وأربع النتائج الصحية وحدها، وثلاث النتيجتين معًا.</p></div>
  <ul class="clean">
    <li {LI}>لم يجد الباحثون ارتباطًا ذا دلالة إحصائية بين «لين» ورضا المرضى أو نتائجهم الصحية، فقد يكون أي اختلاف صدفةً.</li>
    <li {LI}>وصفوا ارتباطًا سلبيًا بالتكاليف المالية وبرضا العاملين، ولا يشرح الملخص معنى «سلبي». وبحسب النص الكامل، لم تعرض أي مقالة مقبولة تكاليف مالية فعلية.</li>
    <li {LI}>وجدوا فوائد محتملة لكنها غير متسقة في نتائج سير العمل، كسير المرضى والسلامة.</li>
  </ul>""",C1))
ar.append(('',f"""<div class="kicker">مراجعة {L('2020')} عن المرضى المنوَّمين</div>
  <h2 style="line-height:1.8">أفادت معظم الدراسات بتحسّن في سير المرضى</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" dir="rtl" style="font-size:56px;min-width:340px;direction:rtl;unicode-bidi:isolate">{L('16')} من {L('23')}</span><p>هو عدد الدراسات التي أفادت بأن مدة الإقامة قصرت، من الدراسات التي قاستها.</p></div>
  </div>
  <ul class="clean" style="margin-top:10px">
    <li style="font-size:30px;padding:10px 0">انخفض زمن تهيئة المكان للمريض التالي في {L('6')} دراسات من {L('8')}، وتحسّن بدء الأعمال في موعدها في الدراسات السبع التي قاسته.</li>
    <li style="font-size:30px;padding:10px 0">أفادت {L('8')} دراسات من {L('9')} بأن موعد الخروج صار أبكر. كما لم ترتفع إعادة الدخول إلى المستشفى في أي من الدراسات التسع التي قاستها.</li>
  </ul>
  <p class="small" style="margin-top:10px;font-size:26px">هذه أعداد دراسات أفادت باتجاه التغيّر، وليست أثرًا مجمّعًا. وشملت المراجعة {L('39')} دراسة نُشرت بين عامي {L('2002')} و{L('2019')}.</p>""",C2))
ar.append(('',f"""<div class="kicker">أحدث مراجعة ({L('2025')})</div>
  <h2 style="line-height:1.8">عرضت عدد الدراسات في كل محور، لا أحجام الأثر</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>{L('60')}</span><p>هو عدد الدراسات التي دخلت المراجعة، من {L('6,021')} مقالة نُشرت بين يناير {L('2019')} وأكتوبر {L('2024')}.</p></div>
  </div>
  <ul class="clean" style="margin-top:10px">
    <li style="font-size:31px;padding:12px 0">في محور الكفاءة {L('49')} دراسة، وأكثر مقاييسه زمن الانتظار ومدة الإقامة.</li>
    <li style="font-size:31px;padding:12px 0">في محور الجودة {L('12')} دراسة أفادت بتحسّنها، وفي محور التكلفة {L('17')} دراسة بحثت في خفض التكاليف.</li>
    <li style="font-size:31px;padding:12px 0">يصف المؤلفون النتائج بأنها إيجابية، لكن الملخص لا يذكر حجم الأثر، أي مقدار التحسن.</li>
  </ul>""",C3))
ar.append(('',f"""<div class="kicker">المراجعة الواقعية ({L('2010')})</div>
  <h2 style="line-height:1.8">كل المقالات أفادت بنتائج إيجابية، لكنها وصفت المراحل الأولى</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>{L('33')}</span><p>هو عدد المقالات التي راجعتها. وأفادت كلها بنتائج إيجابية، ووصفت المراحل الأولى من التطبيق وركّزت على الجوانب التقنية.</p></div>
  </div>
  <p class="small" style="margin-top:18px;font-size:29px;line-height:1.75">تسأل المراجعة الواقعية كيف يعمل التدخل وفي أي سياق. وحدّدت أربع آليات: فهم سير العمل فهمًا مشتركًا، وتنظيم العمل للفاعلية والكفاءة، وتحسين كشف الأخطاء، والتعاون في حل المشكلات. وخلصت إلى أن معظم الحالات تطبيقات تقنية ضيقة. وقالت إن الفوائد الأكبر تحتاج إلى إشراك الإدارة العليا، والعمل عبر الأقسام، والسعي إلى قيمة للمرضى، ورؤية طويلة الأمد.</p>""",C4))
ar.append(('',f"""<div class="kicker">المراجعة الشاملة ({L('2015')})</div>
  <h2 style="line-height:1.8">لا قول فصلًا بعد</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>{L('243')}</span><p>هو عدد المقالات التي اختارتها المراجعة، وهي منشورة حتى سبتمبر {L('2013')}. وهي ترسم خريطة لما كُتب ولا تجمع النتائج.</p></div>
  </div>
  <ul class="clean" style="margin-top:10px">
    <li style="font-size:31px;padding:12px 0">كانت المستشفيات أكثر الأماكن دراسة، وكان قسما الطوارئ والجراحة في طليعة الأقسام التي طبّقته.</li>
    <li style="font-size:31px;padding:12px 0">نالت الاستدامة وأطر القياس والتقييم النقدي اهتمامًا قليلًا، وقلّت الدراسات التي قيّمت نهجًا على مستوى النظام كله.</li>
    <li style="font-size:31px;padding:12px 0">خلص المؤلفون إلى أن ما وُجد حتى الآن لا يتيح قولًا فصلًا في الآثار الإيجابية ولا في التحديات.</li>
  </ul>""",C5))
ar.append(('dark',f"""<div class="kicker">قراءة الكاتب للمراجعات</div>
  <h2 style="font-size:56px;line-height:1.45">لماذا تبدو المراجعات متعارضة؟ ومن أين يبدأ القائد؟</h2>
  <p class="lead" style="font-size:27px">لم تقِس المراجعات الأشياء نفسها. فأفادت مراجعة 2020 بتحسّن في معظم مقاييس سير العمل، ووجدت مراجعة 2016 فوائد غير متسقة. وتباينتا في رضا العاملين.</p>
  <ul class="clean">
    <li style="font-size:26px;padding:8px 0"><span class="num">1</span>يسمّي القائد النتيجة التي يريد تغييرها، ويقيس سير العمل ونتيجة تخص المرضى أو العاملين معًا.</li>
    <li style="font-size:26px;padding:8px 0"><span class="num">2</span>يُشرك الإدارة العليا، ويعمل عبر الأقسام.</li>
    <li style="font-size:26px;padding:8px 0"><span class="num">3</span>يتابع إعادة الدخول والرضا إلى جانب السرعة، ويجرّب في قسم واحد أولًا مع قسم للمقارنة.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:21px">هذا ملخص لخطوات المقال الست، استنتجها الكاتب من المراجعات، ولم تختبر أي مراجعة أثرها مجتمعةً.</p>
  <div class="q" style="font-size:28px;margin-top:12px;padding:16px 24px">لو استخدمت مؤسستكم «لين» أو أي أسلوب تحسين آخر، فما الذي تغيّر فعلًا في حال المرضى والعاملين؟ وبأي مقياس ستعرفون ذلك؟</div>""",NAME))
ar.append(('',f"""<div class="kicker">المصادر وحدود الدليل</div>
  <h2 style="font-size:46px">حدود هذه الأدلة</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:23px;padding:6px 0">المراجعات الخمس من أنواع مختلفة، فلا يجوز جمع أرقامها. أحصت مراجعة 2020 الدراسات التي أفادت بكل اتجاه، وهذا لا يبيّن حجم التغيّر. ولا يذكر ملخص 2025 أحجام الأثر.</li>
    <li style="font-size:22px;padding:6px 0">وصفت مراجعة 2010 تطبيقًا مبكرًا وتقارير إيجابية فقط، وأبقت مراجعة 2016 على 22 دراسة ودعت إلى بحوث أدق، وخلصت مراجعة 2015 إلى أنها لا تتيح قولًا فصلًا.</li>
    <li style="font-size:22px;padding:6px 0">لا تذكر الملخصات أن أيًّا من الدراسات أُجريت في بلد عربي، ولم تختبر أي مراجعة «لين» خارج الرعاية الصحية.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:18px;line-height:1.5"><b>تنويه تحريري:</b> الآراء والتحليلات الواردة في هذا المقال تمثل رأي الكاتب وتحليله المهني استنادًا إلى المصادر المشار إليها، ولا تمثل بالضرورة المواقف الرسمية للجهات المذكورة. وللاطلاع على المعلومات والمراجع الأصلية والكاملة والأحدث، يُرجى الرجوع مباشرة إلى المصادر الأصلية والوثائق الرسمية الواردة في قائمة المراجع.</p>
  {REFS}
  <p class="small" style="margin-top:6px;font-size:21px"><b>المقال الكامل:</b> <span class="ltr">tamayuz10x.com/{SLUG}.html</span></p>
  <div class="end-logo" style="margin-bottom:2px">{imgs("logo")}<span class="ltr">tamayuz10x.com</span></div>""",'<span>د. علاء محمد أحمد · التميّز التشغيلي</span>'))
en=[]
en.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">Operational Excellence · What the research says</div>
  <h1 style="font-size:48px">Hospitals face challenges in raising efficiency and quality, and some have turned to Lean.</h1>
  <h1 class="dim" style="margin-top:10px;font-size:31px">Lean is a quality improvement approach that began in car manufacturing and aims to remove activities that add no value. In a review of care for admitted patients, 16 of 23 studies measuring length of stay reported a reduction. Another review kept 22 articles that passed a quality check. It found no statistically significant link between Lean and patient satisfaction or health outcomes, so any difference may be due to chance.</h1>
  <p class="lead">So what do five reviews published from 2010 to 2025 show?</p>
  <div class="swipe">Swipe →</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">The idea</div>
  <h2>What is Lean, and how do we judge it?</h2>
  <p class="lead">Lean is a quality improvement approach. It began in manufacturing, spread to health care, and aims to remove activities that add no value.</p>
  <div class="box"><p style="font-size:30px">Reviews differ in what they count as success. A process measure describes how work flows, such as waiting time or length of stay. An outcome measure describes what happens to people, such as health outcomes or satisfaction.</p></div>""",C1))
en.append(('amber',f"""<div class="kicker">The 2016 review that asked: does Lean actually work?</div>
  <div class="stat" style="margin-top:14px"><span class="n" style="font-size:84px;min-width:260px;color:#14284b">22</span><p>articles passed the quality review, after a search of nine databases. Fifteen covered process outcomes, four covered health outcomes only, and three covered both.</p></div>
  <ul class="clean">
    <li {LI}>The authors found no statistically significant association between Lean and patient satisfaction or health outcomes, so any difference may be due to chance.</li>
    <li {LI}>They described a negative association with financial costs and worker satisfaction. The abstract does not explain "negative". According to the full text, none of the accepted articles reported actual financial costs.</li>
    <li {LI}>They found potential but inconsistent benefits for process outcomes such as patient flow and safety.</li>
  </ul>""",C1))
en.append(('',f"""<div class="kicker">The 2020 review of inpatient care</div>
  <h2 style="line-height:1.3">Most studies reported faster patient flow</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" style="font-size:56px;min-width:340px">16 of 23</span><p>studies that measured length of stay reported a reduction.</p></div>
  </div>
  <ul class="clean" style="margin-top:10px">
    <li style="font-size:30px;padding:10px 0">Turnover time, the time to make a room or bed ready again, decreased in six of eight studies, and on-time starts improved in all seven studies that measured them.</li>
    <li style="font-size:30px;padding:10px 0">Eight of nine studies reported earlier discharge. Readmission rates also did not increase in any of the nine studies that measured them.</li>
  </ul>
  <p class="small" style="margin-top:10px;font-size:26px">These are counts of studies that reported each direction of change, not a single combined estimate of the effect. The review covered 39 studies published from 2002 to 2019.</p>""",C2))
en.append(('',f"""<div class="kicker">The newest review (2025)</div>
  <h2 style="line-height:1.3">It reported the number of studies per theme, not effect sizes</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>60</span><p>studies were included, from 6,021 articles screened between January 2019 and October 2024.</p></div>
  </div>
  <ul class="clean" style="margin-top:10px">
    <li style="font-size:31px;padding:12px 0">Efficiency had 49 studies, and the most common measures were waiting time and length of stay.</li>
    <li style="font-size:31px;padding:12px 0">Quality had 12 studies that reported improvements, and cost had 17 that examined cost reductions.</li>
    <li style="font-size:31px;padding:12px 0">The authors describe the results as positive, but the abstract gives no effect sizes, meaning the size of the change.</li>
  </ul>""",C3))
en.append(('',f"""<div class="kicker">The realist review (2010)</div>
  <h2 style="line-height:1.3">All articles reported positive results, but they described early implementation</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>33</span><p>articles were reviewed. All reported positive results, and they described the initial stages of implementation and stressed technical aspects.</p></div>
  </div>
  <p class="small" style="margin-top:18px;font-size:29px;line-height:1.6">A realist review asks how an intervention works and in which context. It identified four mechanisms: shared understanding of processes, work organized for effectiveness, better error detection, and collaborative problem solving. Most cases were narrow technical applications. Bigger benefits, it said, need senior management, work across departments, value for patients, and a long-term view.</p>""",C4))
en.append(('',f"""<div class="kicker">The comprehensive review (2015)</div>
  <h2 style="line-height:1.3">No final word yet</h2>
  <div style="margin-top:14px">
    <div class="stat"><span class="n" {SL}>243</span><p>articles were selected, published up to September 2013. A comprehensive review maps what has been written. It does not combine results into one estimate.</p></div>
  </div>
  <ul class="clean" style="margin-top:10px">
    <li style="font-size:31px;padding:12px 0">Hospitals were studied more often than other settings, with emergency and surgery as the pioneer departments.</li>
    <li style="font-size:31px;padding:12px 0">Sustainability, measurement frameworks and critical appraisal got little attention, and few studies evaluated a system-wide approach.</li>
    <li style="font-size:31px;padding:12px 0">The authors concluded that findings so far do not allow a final word on the positive impacts or the challenges.</li>
  </ul>""",C5))
en.append(('dark',f"""<div class="kicker">My reading of the reviews</div>
  <h2 style="font-size:52px;line-height:1.3">Why do the reviews seem to disagree? Where can leaders start?</h2>
  <p class="lead" style="font-size:26px">The reviews did not count the same things. The 2020 review reported better flow in most studies, while the 2016 review found inconsistent benefits. They also differed on staff satisfaction.</p>
  <ul class="clean">
    <li style="font-size:25px;padding:8px 0"><span class="num">1</span>Name the result you want to change. Track one process measure and one outcome measure for patients or staff.</li>
    <li style="font-size:25px;padding:8px 0"><span class="num">2</span>Involve senior management, and work across departments.</li>
    <li style="font-size:25px;padding:8px 0"><span class="num">3</span>Track readmissions and satisfaction alongside speed. Try Lean first in one area, with a similar area as a comparison.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:20px">These three points condense the six steps in the article. I inferred them from the reviews, and no review tested their combined effect.</p>
  <div class="q" style="font-size:27px;margin-top:12px;padding:16px 26px">If your organization has used Lean, or any other improvement method, which results for patients and staff did it change, and how would you know?</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">Sources and limits</div>
  <h2 style="font-size:48px">What this evidence can and cannot tell us</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">The five reviews are of different types, so their numbers cannot be added together. The 2020 review counted studies by direction of change, which does not show how large the change was. The 2025 abstract gives no effect sizes.</li>
    <li style="font-size:22px;padding:6px 0">The 2010 review found only positive reports and described early implementation. The 2016 review kept 22 articles and called for more rigorous research. The 2015 review concluded that its findings do not allow a final word.</li>
    <li style="font-size:22px;padding:6px 0">The abstracts do not say whether any study took place in an Arab country, and none of the reviews tested Lean outside health care.</li>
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
open('slides-ar.html','w').write(page('ar','ما الذي وجدته خمس مراجعات علمية عن تطبيق منهج «لين» (Lean) في المستشفيات؟','family=Amiri:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;600',AR_CSS,ar))
open('slides-en.html','w').write(page('en','What Do Five Reviews Say About Lean in Hospitals?','family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&family=Inter:wght@400;600',EN_CSS,en))
