# Builds slides-ar.html and slides-en.html for post 013. Edit, then: python3 build.py && node render.js <folder> ar,en
B = '../brand/tamayuz10x-'
def imgs(kind): return ''.join(f'<img class="logo {t}" src="{B}{kind}-{t}.png" alt="Tamayuz 10X">' for t in ['color', 'ondark', 'navy'])
def footer(label, i): return f'<div class="footer"><span class="brand">{imgs("wordmark")}{label}</span><span class="ltr">{i} / 8</span></div>'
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


SLUG = 'article-oe-evidence-doctor-at-triage'
C1 = '<span class="ltr">Holroyd et al., Acad Emerg Med, 2007</span>'
C12 = '<span class="ltr">Holroyd et al., 2007 · Cheng et al., 2013</span>'
C2 = '<span class="ltr">Cheng et al., BMC Emerg Med, 2013</span>'
C34 = '<span class="ltr">Abdulwahid et al., 2016 · Ming et al., 2016</span>'
C5 = '<span class="ltr">Youssef et al., Acad Emerg Med, 2024</span>'
NAME = '<span>د. علاء محمد أحمد</span>'
EN_NAME = '<span>Dr. Alaa Mohammad Ahmed</span>'
R = 'class="ref ltr" style="font-size:16px;margin-top:3px;line-height:1.35"'
REFS = f"""<p {R}><b>[1]</b> Holroyd, B. R., et al. (2007). Impact of a triage liaison physician on emergency department overcrowding and throughput: a randomized controlled trial. <i>Acad Emerg Med</i>, 14(8), 702–708.</p>
  <p {R}><b>[2]</b> Cheng, I., et al. (2013). A cluster randomized trial of the effect of a Physician-Nurse Supplementary Triage Assistance team (MDRNSTAT) on emergency department patient wait times. <i>BMC Emerg Med</i>, 13, 17.</p>
  <p {R}><b>[3]</b> Abdulwahid, M. A., et al. (2016). The impact of senior doctor assessment at triage on emergency department performance measures. <i>Emerg Med J</i>, 33(7), 504–513.</p>
  <p {R}><b>[4]</b> Ming, T., et al. (2016). Can team triage improve patient flow in the emergency department? <i>Adv Emerg Nurs J</i>, 38(3), 233–250.</p>
  <p {R}><b>[5]</b> Youssef, E., et al. (2024). Interventions to improve emergency department throughput and care delivery indicators. <i>Acad Emerg Med</i>, 31(8), 789–804.</p>"""
SL = 'style="font-size:84px;min-width:260px"'
L = lambda x: f'<span class="ltr">{x}</span>'
LI = 'style="font-size:28px;padding:12px 0"'
ar=[]
ar.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">التميّز التشغيلي · من الدراسات العلمية</div>
  <h1 style="font-size:60px;line-height:1.6">جرّبت أقسام طوارئ أن تضع طبيبًا مع ممرض الفرز.</h1>
  <h1 class="dim" style="margin-top:12px;font-size:44px;line-height:1.8">وفي تجربة وُزّعت فيها الأيام بالقرعة، قلّت مدة بقاء المرضى في القسم بنحو {L('36')}&nbsp;دقيقة في أيام الطبيب، مقارنة بالأيام الأخرى. لكن في مراجعة لأربع تجارب عن الفرز بفريق بدل ممرض واحد، لم يظهر انخفاض يُستبعَد أن يكون صدفةً في مدة بقاء المرضى كلهم.</h1>
  <p class="lead">فمتى تنفع الفكرة؟ تعرض خمس دراسات نُشرت بين عامَي {L('2007')} و{L('2024')} ما يساعد على فهم ذلك.</p>
  <div class="swipe">← اسحب للمتابعة</div>""",NAME))
ar.append(('',f"""<div class="kicker">الفكرة</div>
  <h2>ما الفرز، ولماذا يُوضع عنده طبيب؟</h2>
  <p class="lead">الفرز هو الخطوة الأولى في قسم الطوارئ، ويحدد فيها ممرض أي المرضى يحتاج إلى العلاج أولًا. وحين يزدحم القسم، يطول انتظار المرضى حتى يراهم طبيب، ويغادر بعضهم قبل أن يُفحص.</p>
  <div class="box">
    <p>ومع وجود طبيب عند الفرز، يبدأ التعامل مع المريض مبكرًا، ويساعد الطبيب ممرضي الفرز. وفي تجربة أخرى عمل فيها طبيب وممرض معًا عند الفرز، أخرج هذا الفريق بعض المرضى إلى بيوتهم من الفرز مباشرة.</p>
  </div>""",C12))
ar.append(('',f"""<div class="kicker">التجربة الأولى</div>
  <h2 style="line-height:1.8">قلّت مدة بقاء المرضى في القسم في الأيام التي وُجد فيها الطبيب</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>36</span><p>هو عدد الدقائق التي قلّت بها مدة بقاء المرضى في القسم في أيام الطبيب، مقارنة بالأيام الأخرى.</p></div>
  </div>
  <p class="small" style="margin-top:16px">جرت التجربة ستة أسابيع، واختيرت بالقرعة الأيام التي يعمل فيها الطبيب عند الفرز. وغادر قبل اكتمال فحصهم {L('5.4%')} من المرضى في أيامه، و{L('6.6%')} في الأيام الأخرى. وكانت التجربة في قسم واحد.</p>""",C1))
ar.append(('',f"""<div class="kicker">التجربة الثانية</div>
  <h2 style="line-height:1.8">رأى الطبيب المرضى أبكر في الأيام التي عمل فيها فريق عند الفرز</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>55</span><p>هو عدد الدقائق حتى رأى الطبيب المريض الذي يقع في منتصف الترتيب، من الأقصر انتظارًا إلى الأطول، في أيام الفريق، وكان ساعة و{L('21')}&nbsp;دقيقة في الأيام الأخرى.</p></div>
  </div>
  <p class="small" style="margin-top:16px">والفريق طبيب وممرض، واختيرت أيامه بالقرعة خلال {L('26')}&nbsp;أسبوعًا. ولم يعد إلى القسم أي مريض أخرجه الفريق من الفرز.</p>""",C2))
ar.append(('',f"""<div class="kicker">مراجعتان عام {L('2016')}</div>
  <h2 style="line-height:1.8">اختلفت نتائج المراجعتين</h2>
  <ul class="clean">
    <li {LI}>في تجربتين كنديتين جمعتهما المراجعة الأولى، كانت مدة بقاء المرضى الذين حالتهم متوسطة الخطورة أقصر بنحو {L('26')}&nbsp;دقيقة مع طبيب طوارئ أتمّ تدريبه التخصصي عند الفرز، منها مع ممرض الفرز وحده. لكن الباحثين قالوا إن خطر التحيز في هذه الأدلة قد يكون مرتفعًا، أي أن طريقة إجراء بعض الدراسات قد تجعل نتائجها تبدو أفضل أو أسوأ من الحقيقة.</li>
    <li {LI}>وفي أربع تجارب جمعتها المراجعة الثانية عن الفرز بفريق، لم يظهر انخفاض يُستبعَد أن يكون صدفةً في مدة بقاء المرضى كلهم. ولا يذكر ملخصها من كان في الفريق.</li>
  </ul>""",C34))
ar.append(('amber',f"""<div class="kicker">مراجعة جمعت {L('20')}&nbsp;تجربة، عام {L('2024')}</div>
  <div class="stat" style="margin-top:14px"><span class="n" {SL}>28</span><p>هو عدد الدقائق التي قلّ بها الوقت حتى يتقرر خروج المريض أو دخوله المستشفى، مع وجود طبيب عند الفرز، مقارنة بالفرز المعتاد.</p></div>
  <ul class="clean">
    <li {LI}>وقلّت نسبة من غادروا قبل أن يراهم أحد: فمن كل {L('100')}&nbsp;مريض غادروا مع الفرز المعتاد، غادر نحو {L('76')}&nbsp;مع وجود الطبيب، بين عدد مماثل من المرضى.</li>
    <li {LI}>ووصف الباحثون جودة هذا الدليل بأنها متوسطة، أي أن الأثر الحقيقي قريب على الأرجح مما وجدته الدراسات، لكنه قد يختلف عنه.</li>
  </ul>""",C5))
ar.append(('dark',f"""<div class="kicker">ما يستنتجه الكاتب من الدراسات</div>
  <h2>ما الذي يستطيع القائد فعله؟</h2>
  <ul class="clean">
    <li><span class="num">1</span>يقيس الأثر في كل فئة من المرضى وحدها، لأنه اختلف بين الحالات الأشد والأخف.</li>
    <li><span class="num">2</span>ويراقب الضرر المحتمل، كعودة المرضى بعد خروجهم من الفرز.</li>
    <li><span class="num">3</span>ويحسب تكلفة وقت الطبيب، لأن فائدة الفكرة مقارنة بتكلفتها لم تكن واضحة.</li>
  </ul>
  <p class="small" style="margin-top:10px">هذه ثلاث من ست خطوات في المقال، استنتجها الكاتب من الدراسات، ولم تختبر أي دراسة أثرها مجتمعةً.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">بعد ثلاث سنوات، هل سيبقى من يملك القرار في مؤسستكم بعيدًا عن الباب الذي يدخل منه الناس، فيطول انتظارهم؟</div>""",NAME))
ar.append(('',f"""<div class="kicker">المصادر وحدود الدليل</div>
  <h2 style="font-size:46px">حدود هذه الأدلة</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">أُجريت كل من التجربتين في قسم واحد، ووُزّعت فيهما الأيام بالقرعة، لا الأقسام.</li>
    <li style="font-size:22px;padding:6px 0">وقالت المراجعة الأولى إن خطر التحيز في أدلتها قد يكون مرتفعًا، أي أن طريقة إجراء بعض الدراسات قد تُميل نتائجها. ولم يظهر في الثانية انخفاض يُستبعَد أن يكون صدفةً في مدة بقاء المرضى كلهم.</li>
    <li style="font-size:22px;padding:6px 0">ولا تذكر الملخصات المنشورة للدراسات الخمس أي مستشفى عربي، ولم تختبر أيٌّ منها الفكرة خارج أقسام الطوارئ.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:18px;line-height:1.5"><b>تنويه تحريري:</b> الآراء والتحليلات الواردة في هذا المقال تمثل رأي الكاتب وتحليله المهني استنادًا إلى المصادر المشار إليها، ولا تمثل بالضرورة المواقف الرسمية للجهات المذكورة. وللاطلاع على المعلومات والمراجع الأصلية والكاملة والأحدث، يُرجى الرجوع مباشرة إلى المصادر الأصلية والوثائق الرسمية الواردة في قائمة المراجع.</p>
  {REFS}
  <p class="small" style="margin-top:6px;font-size:21px"><b>المقال الكامل:</b> <span class="ltr">tamayuz10x.com/{SLUG}.html</span></p>
  <div class="end-logo" style="margin-bottom:2px">{imgs("logo")}<span class="ltr">tamayuz10x.com</span></div>""",'<span>د. علاء محمد أحمد · التميّز التشغيلي</span>'))
en=[]
en.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">Operational Excellence · What the research says</div>
  <h1 style="font-size:60px">Some emergency departments added a doctor to work with the triage nurse.</h1>
  <h1 class="dim" style="margin-top:16px;font-size:44px">In one trial in which days were assigned by chance, patients spent about 36 fewer minutes in the department on doctor days than on other days. But a review of four team-triage trials found no clear reduction in length of stay or waiting time for all patients.</h1>
  <p class="lead">When does the idea help? Here is what five studies, published from 2007 to 2024, show.</p>
  <div class="swipe">Swipe →</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">The idea</div>
  <h2>What is triage, and why put a doctor there?</h2>
  <p class="lead">Triage is the first step in an emergency department, where a nurse decides which patients need treatment first. When the department is crowded, patients wait longer for a doctor, and some leave before they are examined.</p>
  <div class="box"><p>With a doctor at triage, patient care can start early and the doctor can help the triage nurses. In one trial, a doctor-and-nurse team also sent some patients home directly from triage.</p></div>""",C12))
en.append(('',f"""<div class="kicker">The first trial</div>
  <h2>Patients spent less time in the department on doctor days</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>36</span><p>fewer minutes in the department on days with the doctor, compared with days without.</p></div>
  </div>
  <p class="small" style="margin-top:16px">The trial lasted six weeks, and the days with a doctor at triage were chosen by chance. 5.4% of patients left before their assessment was complete on doctor days, compared with 6.6% on other days. The trial took place in one department.</p>""",C1))
en.append(('',f"""<div class="kicker">The second trial</div>
  <h2>A doctor saw patients sooner on days when a team worked at triage</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>55</span><p>minutes until a doctor saw the median patient on team days, compared with 1 hour 21 minutes on other days.</p></div>
  </div>
  <p class="small" style="margin-top:16px">The team was a doctor and a nurse, and team days were chosen by chance over 26 weeks. The median patient is the one in the middle when waits are ranked. No patient discharged by the team at triage came back.</p>""",C2))
en.append(('',f"""<div class="kicker">Two reviews in 2016</div>
  <h2>The two reviews reached different results</h2>
  <ul class="clean">
    <li {LI}>In two Canadian trials pooled by the first review, the stay of medium-acuity patients was about 26 minutes shorter with an emergency doctor who had completed specialist training at triage than with nurse triage. But the authors said the evidence may be at high risk of bias, meaning the way some studies were done could make results look better or worse than they are.</li>
    <li {LI}>In four team-triage trials pooled by the second review, there was no statistically significant reduction in length of stay for all patients. The abstract does not say who made up the teams.</li>
  </ul>""",C34))
en.append(('amber',f"""<div class="kicker">A 2024 review of 20 trials</div>
  <div class="stat" style="margin-top:14px"><span class="n" {SL}>28</span><p>fewer minutes until a decision to discharge or admit the patient with a doctor at triage, compared with routine triage.</p></div>
  <ul class="clean">
    <li {LI}>Fewer patients left before being seen: for every 100 who left with routine triage, about 76 left with a doctor at triage, out of a similar number of patients.</li>
    <li {LI}>The authors rated the quality of this evidence as moderate, meaning the true effect is probably close to what they found but may differ.</li>
  </ul>""",C5))
en.append(('dark',f"""<div class="kicker">The author's reading of the studies</div>
  <h2>What can leaders do?</h2>
  <ul class="clean">
    <li style="font-size:33px"><span class="num">1</span>Measure the effect for each patient group separately, because it differed between sicker and less sick patients.</li>
    <li style="font-size:33px"><span class="num">2</span>Watch for possible harm, such as patients returning after discharge from triage.</li>
    <li style="font-size:33px"><span class="num">3</span>Count the cost of the doctor's time, because its cost-effectiveness was not clear.</li>
  </ul>
  <p class="small" style="margin-top:10px">These are three of the six steps in the article. The author inferred them from the studies, and no study tested their combined effect.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">Three years from now, will the people who make decisions in your organization still sit far from the door where people come in?</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">Sources and limits</div>
  <h2 style="font-size:48px">What this evidence can and cannot tell us</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">Each of the two trials took place in one department, and days, not departments, were assigned by chance.</li>
    <li style="font-size:22px;padding:6px 0">The first review said its evidence may be at high risk of bias, meaning study methods may have skewed results; the second found no clear reduction in length of stay or waiting time for all patients.</li>
    <li style="font-size:22px;padding:6px 0">The published abstracts of the five studies do not mention any Arab hospital, and none of the studies tested the idea outside emergency departments.</li>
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
open('slides-ar.html','w').write(page('ar','ماذا حدث حين وضعت أقسام طوارئ طبيبًا عند فرز المرضى؟','family=Amiri:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;600',AR_CSS,ar))
open('slides-en.html','w').write(page('en','What Happened When Emergency Departments Put a Doctor at Triage?','family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&family=Inter:wght@400;600',EN_CSS,en))
