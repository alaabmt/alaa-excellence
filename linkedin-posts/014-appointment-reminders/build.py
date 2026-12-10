# Builds slides-ar.html and slides-en.html for post 014. Edit, then: python3 build.py && node render.js <folder> ar,en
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

SLUG = 'article-oe-evidence-appointment-reminders'
C1 = '<span class="ltr">Gurol-Urganci et al., Cochrane, 2013</span>'
C2 = '<span class="ltr">Robotham et al., BMJ Open, 2016</span>'
C3 = '<span class="ltr">Junod Perron et al., BMC Health Serv Res, 2013</span>'
C4 = '<span class="ltr">Steiner et al., Med Care, 2016</span>'
C5 = '<span class="ltr">Ulloa-Pérez et al., Perm J, 2022</span>'
C15 = '<span class="ltr">Gurol-Urganci · Junod Perron · Ulloa-Pérez</span>'
NAME = '<span>د. علاء محمد أحمد</span>'
EN_NAME = '<span>Dr. Alaa Mohammad Ahmed</span>'
R = 'class="ref ltr" style="font-size:16px;margin-top:3px;line-height:1.35"'
REFS = f"""<p {R}><b>[1]</b> Gurol-Urganci, I., et al. (2013). Mobile phone messaging reminders for attendance at healthcare appointments. <i>Cochrane Database Syst Rev</i>, 2013(12), CD007458.</p>
  <p {R}><b>[2]</b> Robotham, D., et al. (2016). Using digital notifications to improve attendance in clinic: systematic review and meta-analysis. <i>BMJ Open</i>, 6(10), e012116.</p>
  <p {R}><b>[3]</b> Junod Perron, N., et al. (2013). Text-messaging versus telephone reminders to reduce missed appointments in an academic primary care clinic: a randomized controlled trial. <i>BMC Health Serv Res</i>, 13, 125.</p>
  <p {R}><b>[4]</b> Steiner, J. F., et al. (2016). Reducing missed primary care appointments in a learning health system: two randomized trials and validation of a predictive model. <i>Med Care</i>, 54(7), 689–696.</p>
  <p {R}><b>[5]</b> Ulloa-Pérez, E., et al. (2022). Pragmatic randomized study of targeted text message reminders to reduce missed clinic visits. <i>Perm J</i>, 26(1), 64–72.</p>"""
SL = 'style="font-size:84px;min-width:260px"'
L = lambda x: f'<span class="ltr">{x}</span>'
LI = 'style="font-size:28px;padding:12px 0"'
ar=[]
ar.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">التميّز التشغيلي · من الدراسات العلمية</div>
  <h1 style="font-size:60px;line-height:1.6">بدأت عيادات ترسل رسالة تذكير قبل الموعد.</h1>
  <h1 class="dim" style="margin-top:12px;font-size:44px;line-height:1.8">وفي مراجعة نُشرت عام {L('2013')}، كان الحضور أعلى مع الرسائل النصية منه دون تذكير. لكن في دراسة بمدينة دينفر، غاب ربع المرضى الأعلى خطرًا للغياب عن نحو {L('24%')} من مواعيدهم في عيادة، وعن نحو {L('29%')} في الأخرى، وغاب الباقون عن أقل من {L('1%')} من مواعيدهم.</h1>
  <p class="lead">فماذا تقول خمس دراسات نُشرت بين عامَي {L('2013')} و{L('2022')}؟</p>
  <div class="swipe">← اسحب للمتابعة</div>""",NAME))
ar.append(('',f"""<div class="kicker">الفكرة</div>
  <h2>ما الغياب عن الموعد، ولماذا يُذكَّر المرضى؟</h2>
  <p class="lead">الغياب أن يحجز المريض موعدًا ثم لا يحضره دون أن يلغيه أو يؤجله. فتُهدر موارد النظام الصحي، ويتأخر تشخيص بعض المرضى وعلاجهم.</p>
  <div class="box">
    <p>ولهذا بدأت عيادات تذكّر المرضى برسالة نصية أو مكالمة قبل الموعد. وسؤال هذه الدراسات: هل ينفع التذكير، وأي أسلوب أنفع، ومن يحتاج إلى أكثر منه؟</p>
  </div>""",C15))
ar.append(('',f"""<div class="kicker">مراجعة كوكرين</div>
  <h2 style="line-height:1.8">كان الحضور أعلى مع الرسائل النصية منه دون تذكير</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>14%</span><p>هو مقدار ارتفاع نسبة الحضور مع الرسائل النصية، قياسًا إلى نسبتها دون تذكير، في {L('7')} تجارب شملت {L('5,841')}&nbsp;مشاركًا.</p></div>
  </div>
  <p class="small" style="margin-top:16px">أي أنه إذا حضر {L('100')}&nbsp;موعد دون تذكير، حضر نحو {L('114')} مع الرسائل النصية، بين عدد مماثل من المواعيد. ووصف الباحثون جودة هذا الدليل بأنها متوسطة، أي أن الأثر الحقيقي قريب على الأرجح مما وجدته الدراسات، لكنه قد يختلف عنه. وفي مقارنة شملت ثلاث تجارب، كان أثر الرسائل النصية قريبًا من أثر المكالمات الهاتفية.</p>""",C1))
ar.append(('',f"""<div class="kicker">مراجعة عام {L('2016')}</div>
  <h2 style="line-height:1.8">في مراجعة أخرى، ارتفع الحضور مع الإشعارات النصية</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>67%</span><p>هي نسبة حضور المرضى الذين تلقوا إشعارات نصية، مقابل {L('54%')} ممن لم يتلقوا شيئًا، في {L('21')}&nbsp;دراسة دخلت في التحليل الرئيسي.</p></div>
  </div>
  <p class="small" style="margin-top:16px">وغاب {L('15%')} ممن تلقوا إشعارات، مقابل {L('21%')} ممن لم يتلقوا شيئًا. وكانت الإشعارات المتعددة أكثر فعالية من الإشعار الواحد، وهذا فرق يُستبعَد أن يكون صدفةً.</p>""",C2))
ar.append(('',f"""<div class="kicker">تجربة في جنيف</div>
  <h2 style="line-height:1.8">هل تغني الرسالة عن المكالمة؟</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>1.5</span><p>نقطة مئوية هي الفرق في نسبة الغياب دون عذر: {L('11.7%')} مع الرسالة، مقابل {L('10.2%')} مع المكالمة، وقد يكون صدفةً.</p></div>
  </div>
  <p class="small" style="margin-top:16px">وُزّع {L('6,450')}&nbsp;مريضًا لديهم رقم هاتف محمول مسجّل بالقرعة بين رسالة نصية ومكالمة هاتفية، في قسم الرعاية الأولية بمستشفيات جامعة جنيف. وحدّد الباحثون سلفًا أن الرسالة تُعدّ غير أقل فعالية من المكالمة إذا كان الفرق أقل من نقطتين مئويتين، وخلصوا إلى أن نوعي التذكير متكافئان. وقالوا أيضًا إن الرسالة وحدها كانت فعالة مقابل التكلفة.</p>""",C3))
ar.append(('amber',f"""<div class="kicker">تجربتان في دينفر</div>
  <div class="stat" style="margin-top:14px"><span class="n" style="font-size:84px;min-width:260px;color:#14284b">0.4%</span><p>هي نسبة المواعيد التي غاب عنها المرضى في المجموعات الثلاث الأقل خطرًا، في العيادتين. وغاب ربع المرضى الأعلى خطرًا عن {L('24.1%')} من مواعيدهم في عيادة، وعن {L('28.9%')} في الأخرى.</p></div>
  <ul class="clean">
    <li {LI}>قسّم الباحثون المرضى بحسب خطر الغياب إلى أربع مجموعات متساوية العدد، بنموذج تنبؤ يستعمل {L('10')} عوامل عن المريض وموعده.</li>
    <li {LI}>وفي العيادة الثانية، لم يُحضَر {L('8.2%')} من المواعيد مع التذكير، وهو مكالمة آلية مسجلة ورسالة نصية، مقابل {L('10.5%')} دونه. وهذا انخفاض يُستبعَد أن يكون صدفةً. وفي الأولى، لم يُحضَر {L('6.5%')} مقابل {L('7.5%')}، وقد يكون هذا الفرق صدفةً.</li>
  </ul>""",C4))
ar.append(('',f"""<div class="kicker">مشروع في نظام Kaiser Permanente Washington</div>
  <h2 style="line-height:1.8">هل تنفع رسالة ثانية للمرضى الأعلى خطرًا؟</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>93</span><p>هو نحو عدد المواعيد التي غاب عنها المرضى مع رسالتين، من كل {L('100')}&nbsp;موعد غاب عنه المرضى مع رسالة واحدة، في {L('125,076')}&nbsp;زيارة رعاية أولية.</p></div>
  </div>
  <p class="small" style="margin-top:16px">وهذا الانخفاض، بنحو {L('7%')} بعد مراعاة خطر غياب كل مريض، يُستبعَد أن يكون صدفةً. وفي {L('33,593')}&nbsp;زيارة صحة نفسية، غاب نحو {L('89')} مع رسالتين من كل {L('100')} مع رسالة واحدة، وهذا أيضًا يُستبعَد أن يكون صدفةً. لكن المشروع قارن رسالة برسالتين لزيارات مرتفعة الخطر، ولم يقارن التذكير الموجَّه بتذكير كل المرضى.</p>""",C5))
ar.append(('dark',f"""<div class="kicker">ما يستنتجه الكاتب من الدراسات</div>
  <h2>ما الذي يستطيع القائد فعله؟</h2>
  <ul class="clean">
    <li><span class="num">1</span>يقيس نسبة الغياب كل شهر، ولا يكتفي بأن التذكيرات تُرسل.</li>
    <li><span class="num">2</span>ويفضّل الرسالة النصية حين تهمّ التكلفة، لأن أثرها قريب من أثر المكالمة، وتكلفتها أقل.</li>
    <li><span class="num">3</span>ويجرّب تذكيرًا إضافيًّا للمرضى الذين يرتفع خطر غيابهم، ويقيس أثره قبل تعميمه.</li>
  </ul>
  <p class="small" style="margin-top:10px">هذه ثلاث من ست خطوات في المقال، استنتجها الكاتب من الدراسات، ولم تختبر أي دراسة أثرها مجتمعةً.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">بعد ثلاث سنوات، هل ستبقى مؤسستكم تعامل كل من يغيب عن موعده بالطريقة نفسها؟ أم ستعرف أي المرضى أكثر عرضة للغياب، وتجرّب ما يناسبهم؟</div>""",NAME))
ar.append(('',f"""<div class="kicker">المصادر وحدود الدليل</div>
  <h2 style="font-size:46px">حدود هذه الأدلة</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">قالت مراجعة كوكرين إن دراساتها متباينة، وإن الدليل ما زال غير كافٍ لتحديد السياسات، ولم تُبلغ دراساتها عن أثر الرسائل في صحة المرضى.</li>
    <li style="font-size:22px;padding:6px 0">وأُجريت تجربة جنيف في قسم واحد، وتجربتا دينفر في عيادتين من نظام صحي واحد، ومشروع Kaiser Permanente Washington في نظام صحي واحد. وكانت دراسة واحدة فقط في مراجعة {L('2016')} من أمريكا.</li>
    <li style="font-size:22px;padding:6px 0">ولا تذكر الملخصات المنشورة للدراسات الخمس أي مستشفى أو عيادة عربية، ولم تختبر أيٌّ منها الفكرة خارج الرعاية الصحية.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:18px;line-height:1.5"><b>تنويه تحريري:</b> الآراء والتحليلات الواردة في هذا المقال تمثل رأي الكاتب وتحليله المهني استنادًا إلى المصادر المشار إليها، ولا تمثل بالضرورة المواقف الرسمية للجهات المذكورة. وللاطلاع على المعلومات والمراجع الأصلية والكاملة والأحدث، يُرجى الرجوع مباشرة إلى المصادر الأصلية والوثائق الرسمية الواردة في قائمة المراجع.</p>
  {REFS}
  <p class="small" style="margin-top:6px;font-size:21px"><b>المقال الكامل:</b> <span class="ltr">tamayuz10x.com/{SLUG}.html</span></p>
  <div class="end-logo" style="margin-bottom:2px">{imgs("logo")}<span class="ltr">tamayuz10x.com</span></div>""",'<span>د. علاء محمد أحمد · التميّز التشغيلي</span>'))
en=[]
en.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">Operational Excellence · What the research says</div>
  <h1 style="font-size:60px">Many clinics began sending patients a reminder before the visit.</h1>
  <h1 class="dim" style="margin-top:16px;font-size:44px">A 2013 review found higher attendance with text message reminders than with no reminder. But in a Denver study, the quarter of patients at highest risk missed about 24% of their appointments in one clinic and about 29% in the other, while everyone else missed less than 1%.</h1>
  <p class="lead">So what do five studies published from 2013 to 2022 show?</p>
  <div class="swipe">Swipe →</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">The idea</div>
  <h2>What is a missed appointment, and why remind patients?</h2>
  <p class="lead">A patient books an appointment and then does not come, without canceling or rescheduling. When that happens, health system resources go to waste, and some patients' diagnosis and treatment are delayed.</p>
  <div class="box"><p>That is why many clinics began reminding patients by text message or phone call. These studies ask whether reminders work, which kind works better, and who needs more than one.</p></div>""",C15))
en.append(('',f"""<div class="kicker">The Cochrane review</div>
  <h2>Attendance was higher with text messages than with no reminder</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>14%</span><p>higher attendance with text message reminders than with no reminder, in relative terms, across 7 trials with 5,841 participants.</p></div>
  </div>
  <p class="small" style="margin-top:16px">In other words, if 100 appointments were attended with no reminder, about 114 were attended with text messages, out of a similar number of appointments. The reviewers rated the quality of this evidence as moderate, meaning the true effect is probably close to what the studies found but may differ. In three of the review's trials, text messages had an effect similar to phone calls.</p>""",C1))
en.append(('',f"""<div class="kicker">A 2016 review</div>
  <h2>Another review found higher attendance with text notifications than with none</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>67%</span><p>of patients who received text notifications attended, compared with 54% of those who received nothing, in the 21 studies in the main analysis.</p></div>
  </div>
  <p class="small" style="margin-top:16px">15% of patients with notifications missed their appointment, compared with 21% of those with none. Multiple notifications worked better than a single one, a difference unlikely to be due to chance.</p>""",C2))
en.append(('',f"""<div class="kicker">A trial in Geneva</div>
  <h2>Can a text message replace a phone call?</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>1.5</span><p>percentage points separated the two groups in missed appointments without an explanation: 11.7% with a text message and 10.2% with a call.</p></div>
  </div>
  <p class="small" style="margin-top:16px">In the primary care division of the Geneva University Hospitals, 6,450 patients with a cell phone number on file were assigned by chance to a text message or a phone call. The researchers had set in advance that the text message would count as no less effective if the difference was below 2 percentage points, and they concluded that the two reminders were equivalent. They also said only the text message was cost-effective.</p>""",C3))
en.append(('amber',f"""<div class="kicker">Two trials in Denver</div>
  <h2 style="line-height:1.3">Who misses most?</h2>
  <div class="stat" style="margin-top:14px"><span class="n" style="font-size:84px;min-width:260px;color:#14284b">0.4%</span><p>of appointments were missed by patients in the three lowest-risk groups, in both clinics. The highest-risk quarter of patients missed 24.1% of theirs in one clinic and 28.9% in the other.</p></div>
  <ul class="clean">
    <li {LI}>The researchers ranked patients by their risk of missing, using a prediction model built on 10 factors about the patient and the appointment, and split them into four equal-sized groups.</li>
    <li {LI}>The reminder was a single automated interactive voice call and text message. In the second clinic, 8.2% of appointments were missed with the reminder, compared with 10.5% without it. In the first clinic, the figures were 6.5% and 7.5%, a difference that may be due to chance.</li>
  </ul>""",C4))
en.append(('',f"""<div class="kicker">A project at Kaiser Permanente Washington</div>
  <h2 style="line-height:1.3">Does a second text help for visits at high risk of being missed?</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>93</span><p>appointments were missed with two messages for every 100 missed with one, out of a similar number of appointments, among 125,076 primary care visits.</p></div>
  </div>
  <p class="small" style="margin-top:16px">That reduction of about 7% is unlikely to be due to chance. Across 33,593 mental health visits, about 89 were missed with two messages for every 100 missed with one. But the project compared one message with two for high-risk visits. It did not compare targeted reminders with reminders for everyone.</p>""",C5))
en.append(('dark',f"""<div class="kicker">The author's reading of the studies</div>
  <h2>What can leaders do?</h2>
  <ul class="clean">
    <li style="font-size:33px"><span class="num">1</span>Measure the no-show rate every month, rather than assuming that sending reminders is enough.</li>
    <li style="font-size:33px"><span class="num">2</span>Prefer text messages when cost matters, because their effect was close to that of calls.</li>
    <li style="font-size:33px"><span class="num">3</span>Try an extra reminder for patients at higher risk of missing, and measure it before rolling it out.</li>
  </ul>
  <p class="small" style="margin-top:10px">These are three of the six steps in the article. The author inferred them from the studies, and no study tested their combined effect.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">Three years from now, will your organization still treat everyone who might miss an appointment the same way? Or will it know who is most likely to miss, and test what works for them?</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">Sources and limits</div>
  <h2 style="font-size:48px">What this evidence can and cannot tell us</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">The Cochrane reviewers said the studies differed from one another and that the evidence was still not enough to settle policy. Their studies did not report on patients' health outcomes.</li>
    <li style="font-size:22px;padding:6px 0">The Geneva trial took place in one department, the two Denver trials in two clinics of one health system, and the Washington project in one health system. Only one study in the 2016 review was from America.</li>
    <li style="font-size:22px;padding:6px 0">The published abstracts of the five studies do not mention any Arab hospital or clinic, and none of the studies tested the idea outside health care.</li>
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
open('slides-ar.html','w').write(page('ar','ماذا حدث حين بدأت عيادات ترسل رسائل تذكير بالمواعيد؟','family=Amiri:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;600',AR_CSS,ar))
open('slides-en.html','w').write(page('en','What Happened When Clinics Began Sending Appointment Reminders?','family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&family=Inter:wght@400;600',EN_CSS,en))
