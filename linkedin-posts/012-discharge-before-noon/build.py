# Builds slides-ar.html and slides-en.html for post 012. Edit, then: python3 build.py && node render.js <folder> ar,en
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


SLUG = 'article-oe-evidence-discharge-before-noon'
C1 = '<span class="ltr">Wertheimer et al., J Hosp Med, 2014</span>'
C12 = '<span class="ltr">Wertheimer et al., 2014 · 2015</span>'
C15 = '<span class="ltr">Wertheimer et al., 2014 · Kausar et al., 2024</span>'
C34 = '<span class="ltr">Rajkomar et al., 2016 · James et al., 2019</span>'
C5 = '<span class="ltr">Kausar et al., Jt Comm J Qual Patient Saf, 2024</span>'
NAME = '<span>د. علاء محمد أحمد</span>'
EN_NAME = '<span>Dr. Alaa Mohammad Ahmed</span>'
R = 'class="ref ltr" style="font-size:16px;margin-top:3px;line-height:1.35"'
REFS = f"""<p {R}><b>[1]</b> Wertheimer, B., et al. (2014). Discharge before noon: an achievable hospital goal. <i>J Hosp Med</i>, 9(4), 210–214.</p>
  <p {R}><b>[2]</b> Wertheimer, B., et al. (2015). Discharge before noon: effect on throughput and sustainability. <i>J Hosp Med</i>, 10(10), 664–669.</p>
  <p {R}><b>[3]</b> Rajkomar, A., et al. (2016). The association between discharge before noon and length of stay in medical and surgical patients. <i>J Hosp Med</i>, 11(12), 859–861.</p>
  <p {R}><b>[4]</b> James, H. J., et al. (2019). The association of discharge before noon and length of stay in hospitalized pediatric patients. <i>J Hosp Med</i>, 14(1), 28–32.</p>
  <p {R}><b>[5]</b> Kausar, K., et al. (2024). Implementing and evaluating a discharge before noon initiative in a large tertiary care urban hospital. <i>Jt Comm J Qual Patient Saf</i>, 50(2), 127–138.</p>"""
SL = 'style="font-size:84px;min-width:260px"'
L = lambda x: f'<span class="ltr">{x}</span>'
LI = 'style="font-size:28px;padding:12px 0"'
ar=[]
ar.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">التميّز التشغيلي · من الدراسات العلمية</div>
  <h1 style="font-size:60px;line-height:1.6">حدّدت مستشفيات كثيرة هدفًا: أن يخرج عدد أكبر من المرضى قبل الظهر.</h1>
  <h1 class="dim" style="margin-top:12px;font-size:44px;line-height:1.8">وفي قسمين بمركز طبي جامعي، ارتفعت نسبة الخروج قبل الظهر من {L('11%')} قبل مبادرة لتحقيق الهدف، إلى {L('38%')} في المتوسط بعدها. لكن في مستشفى آخر طبّق مبادرة مماثلة، صار مرضى الطوارئ ينتظرون سريرًا مدةً أطول مما كانوا ينتظرون قبلها.</h1>
  <p class="lead">فهل يحقق الهدف ما وُضع من أجله؟ تعرض خمس دراسات نُشرت بين عامَي {L('2014')} و{L('2024')} ما يساعد على فهم ذلك.</p>
  <div class="swipe">← اسحب للمتابعة</div>""",NAME))
ar.append(('',f"""<div class="kicker">الفكرة</div>
  <h2>لماذا تهتم المستشفيات بوقت خروج المرضى؟</h2>
  <p class="lead">حين يخرج المريض متأخرًا في النهار، يبقى سريره مشغولًا ساعات أطول. ويُعتقد أن ذلك يؤخر دخول مرضى جدد، ومنهم مرضى ينتظرون في قسم الطوارئ.</p>
  <div class="box">
    <p>والفكرة أن يُفرَغ السرير في الصباح، فيُجهَّز لمريض جديد في وقت أبكر من النهار.</p>
  </div>""",C15))
ar.append(('',f"""<div class="kicker">مركز طبي جامعي</div>
  <h2 style="line-height:1.8">ارتفعت نسبة الخروج قبل الظهر في قسمين بعد مبادرة شارك فيها العاملون</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>38%</span><p>هي نسبة المرضى الذين خرجوا قبل الظهر في المتوسط خلال {L('13')}&nbsp;شهرًا من المبادرة، وكانت {L('11%')} قبلها.</p></div>
  </div>
  <p class="small" style="margin-top:16px">ووضع العاملون معًا قائمة بالمهام اليومية، وبدأ عاملون من تخصصات مختلفة جولة على المرضى بعد الظهر، يحددون فيها من يمكن أن يخرج قبل ظهر اليوم التالي. وكان المرضى يبقون أطول من المدة المتوقعة لمرضى مثلهم بنحو 6%، فصاروا يبقون أقصر منها بنحو 4%. لكنها دراسة قبل وبعد، أي أنها قارنت القسمين نفسيهما قبل المبادرة وبعدها، دون قسم آخر للمقارنة.</p>""",C12))
ar.append(('',f"""<div class="kicker">مدة الإقامة</div>
  <h2 style="line-height:1.8">لم يرتبط الخروج قبل الظهر دائمًا بإقامة أقصر</h2>
  <ul class="clean">
    <li {LI}>في {L('38,365')}&nbsp;حالة دخول لبالغين في الأقسام الباطنية والجراحية بمركز طبي جامعي، وبعد مراعاة الاختلاف بين المرضى، ارتبط الخروج قبل الظهر بإقامة أطول قليلًا، لا أقصر، مقارنة بالخروج بعد الظهر.</li>
    <li {LI}>وفي {L('8,226')}&nbsp;حالة دخول لمرضى في سن {L('21')}&nbsp;عامًا فأقل في مركز آخر، وبعد مراعاة الاختلاف بين المرضى، ارتبط الخروج قبل الظهر بإقامة أقصر بنحو ست ساعات ونصف في المجمل، وبنحو سبع ساعات لدى مرضى الأمراض الباطنية، مقارنة بالخروج بعد الظهر. ولم يظهر لدى مرضى الجراحة اختلاف يُستبعَد أن يكون صدفةً.</li>
  </ul>
  <p class="small" style="margin-top:16px">والدراستان تبيّنان ارتباطًا، لا سببًا. ولم يعرف الباحثون في الأولى هل أُخِّر خروج بعض المرضى إلى الصباح.</p>""",C34))
ar.append(('',f"""<div class="kicker">مستشفى كبير آخر</div>
  <h2 style="line-height:1.8">ارتفعت نسبة الخروج قبل الظهر من {L('5%')} إلى {L('11.4%')} بعد المبادرة</h2>
  <p class="lead" style="margin-top:18px">وأدخل المستشفى الخروج المبكر في الجولات اليومية على المرضى، وسرّع نتائج التحاليل والاستشارات، ووفّر سيارة لنقل بعض المرضى.</p>
  <div class="box">
    <p>ولم يرتبط الخروج قبل الظهر بمدة الإقامة، ولا بعودة المرضى إلى المستشفى خلال {L('30')}&nbsp;يومًا.</p>
  </div>""",C5))
ar.append(('amber',f"""<div class="kicker">مرضى الطوارئ في المستشفى نفسه</div>
  <div class="stat" style="margin-top:14px"><span class="n" {SL}>41</span><p>هو عدد الدقائق التي زاد بها وسيط انتظار مرضى الطوارئ حتى يُنقلوا إلى سرير في القسم، بعد المبادرة. وهي زيادة يُستبعَد أن تكون صدفةً.</p></div>
  <ul class="clean">
    <li {LI}>والوسيط هو القيمة التي يقع نصف الحالات قبلها ونصفها بعدها.</li>
    <li {LI}>وقال الباحثون إن الأمر يحتاج إلى بحث أكثر، لمعرفة طرق تجعل الخروج في وقته، وتقلّل انتظار مرضى الطوارئ معًا.</li>
  </ul>""",C5))
ar.append(('dark',f"""<div class="kicker">ما يستنتجه الكاتب من الدراسات</div>
  <h2>ما الذي يستطيع القائد فعله؟</h2>
  <ul class="clean">
    <li><span class="num">1</span>يقيس ما وُضع الهدف من أجله، كانتظار مرضى الطوارئ ومدة الإقامة، ولا يكتفي بنسبة الخروج قبل الظهر.</li>
    <li><span class="num">2</span>ويراقب هل صار بعض المرضى يبقون ليلة إضافية حتى يخرجوا في الصباح.</li>
    <li><span class="num">3</span>ويحدد لكل قسم هدفًا يناسبه.</li>
  </ul>
  <p class="small" style="margin-top:10px">هذه ثلاث من ست خطوات في المقال، استنتجها الكاتب من الدراسات، ولم تختبر أي دراسة أثرها مجتمعةً.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">بعد ثلاث سنوات، هل ستبقى مؤسستكم تحتفل بتحقيق رقم في لوحة المؤشرات، حتى لو لم يتحسن ما وُضع الرقم من أجله؟</div>""",NAME))
ar.append(('',f"""<div class="kicker">المصادر وحدود الدليل</div>
  <h2 style="font-size:46px">حدود هذه الأدلة</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">أُجريت كل دراسة من الخمس في مستشفى واحد، وليس فيها تجربة وُزّعت فيها المستشفيات بالقرعة.</li>
    <li style="font-size:22px;padding:6px 0">والدراسات الثلاث عن المبادرتين قارنت المكان نفسه قبل المبادرة وبعدها، دون مكان آخر للمقارنة، ودراستا مدة الإقامة تبيّنان ارتباطًا، لا سببًا.</li>
    <li style="font-size:22px;padding:6px 0">ولا تذكر الملخصات المنشورة للدراسات الخمس أي مستشفى عربي، ولم تختبر أيٌّ منها الفكرة خارج المستشفيات.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:18px;line-height:1.5"><b>تنويه تحريري:</b> الآراء والتحليلات الواردة في هذا المقال تمثل رأي الكاتب وتحليله المهني استنادًا إلى المصادر المشار إليها، ولا تمثل بالضرورة المواقف الرسمية للجهات المذكورة. وللاطلاع على المعلومات والمراجع الأصلية والكاملة والأحدث، يُرجى الرجوع مباشرة إلى المصادر الأصلية والوثائق الرسمية الواردة في قائمة المراجع.</p>
  {REFS}
  <p class="small" style="margin-top:6px;font-size:21px"><b>المقال الكامل:</b> <span class="ltr">tamayuz10x.com/{SLUG}.html</span></p>
  <div class="end-logo" style="margin-bottom:2px">{imgs("logo")}<span class="ltr">tamayuz10x.com</span></div>""",'<span>د. علاء محمد أحمد · التميّز التشغيلي</span>'))
en=[]
en.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">Operational Excellence · What the research says</div>
  <h1 style="font-size:60px">Many hospitals set a target: discharge more patients before noon.</h1>
  <h1 class="dim" style="margin-top:16px;font-size:44px">On two units of an academic medical center, the before-noon rate rose from 11% before an initiative to an average of 38% during it. But at another hospital with a similar initiative, emergency patients waited longer for a bed than before.</h1>
  <p class="lead">Does the target achieve what it was set for? Here is what five studies, published from 2014 to 2024, show.</p>
  <div class="swipe">Swipe →</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">The idea</div>
  <h2>Why do hospitals care about discharge time?</h2>
  <p class="lead">When a patient leaves late in the day, the bed stays occupied for longer. This is thought to delay new admissions and add to crowding.</p>
  <div class="box"><p>A before-noon target is meant to free beds in the morning, so they are ready earlier in the day for new patients, including those waiting in the emergency department.</p></div>""",C15))
en.append(('',f"""<div class="kicker">An academic medical center</div>
  <h2>The before-noon rate rose on two units after an initiative that involved all staff</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>38%</span><p>of patients left before noon, on average, over the 13 months of the initiative, compared with 11% before.</p></div>
  </div>
  <p class="small" style="margin-top:16px">Staff wrote a checklist of daily tasks together and started afternoon rounds to identify patients who could leave before noon the next day. Stays went from about 6% longer than expected for similar patients to about 4% shorter. But this was a before-and-after study: it compared the same two units before and after, with no other unit for comparison.</p>""",C12))
en.append(('',f"""<div class="kicker">Length of stay</div>
  <h2>Discharge before noon was not always linked to a shorter stay</h2>
  <ul class="clean">
    <li {LI}>In 38,365 adult medical and surgical hospitalizations at an academic medical center, after adjusting for differences between patients, discharge before noon had a small link to a longer stay, not a shorter one.</li>
    <li {LI}>In 8,226 hospitalizations of patients aged 21 or younger at another center, after adjusting for differences between patients, it was linked to a stay about six and a half hours shorter than afternoon discharge overall, and about seven hours shorter for medical patients. For surgical patients, there was no statistically significant difference.</li>
  </ul>
  <p class="small" style="margin-top:16px">Both studies show links, not causes. In the first, the researchers could not tell whether some discharges were delayed to the next morning.</p>""",C34))
en.append(('',f"""<div class="kicker">Another large hospital</div>
  <h2>The before-noon rate rose from 5% to 11.4% after the initiative</h2>
  <p class="lead" style="margin-top:18px">The hospital built early discharge into its daily patient rounds, sped up lab results and consultations, and arranged car transport for some patients.</p>
  <div class="box"><p>Discharge before noon was not linked to length of stay or to readmissions within 30 days.</p></div>""",C5))
en.append(('amber',f"""<div class="kicker">Emergency patients at the same hospital</div>
  <div class="stat" style="margin-top:14px"><span class="n" {SL}>41</span><p>more minutes: the statistically significant rise in the median time emergency patients waited to be moved to a ward bed after the initiative.</p></div>
  <ul class="clean">
    <li {LI}>The median is the value with half the cases before it and half after it.</li>
    <li {LI}>The researchers said more research is needed to find ways to make discharges timely while also reducing these waits.</li>
  </ul>""",C5))
en.append(('dark',f"""<div class="kicker">The author's reading of the studies</div>
  <h2>What can leaders do?</h2>
  <ul class="clean">
    <li style="font-size:33px"><span class="num">1</span>Measure what the target was set to improve, such as emergency waits and length of stay, not just the before-noon rate.</li>
    <li style="font-size:33px"><span class="num">2</span>Watch whether some patients now stay an extra night so they can leave in the morning.</li>
    <li style="font-size:33px"><span class="num">3</span>Set a target that suits each service.</li>
  </ul>
  <p class="small" style="margin-top:10px">These are three of the six steps in the article. The author inferred them from the studies, and no study tested their combined effect.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">Three years from now, will your organization still celebrate hitting a number on its dashboard, even when the thing it was meant to improve has not improved?</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">Sources and limits</div>
  <h2 style="font-size:48px">What this evidence can and cannot tell us</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">Each of the five studies was done in a single hospital, and none was a trial in which hospitals were assigned by chance.</li>
    <li style="font-size:22px;padding:6px 0">The three studies of the two initiatives compared the same place before and after, with no other place for comparison; the two length-of-stay studies show links, not causes.</li>
    <li style="font-size:22px;padding:6px 0">The published abstracts of the five studies do not mention any Arab hospital, and none of the studies tested the idea outside hospitals.</li>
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
open('slides-ar.html','w').write(page('ar','ماذا حدث حين حدّدت مستشفيات هدفًا لخروج المرضى قبل الظهر؟','family=Amiri:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;600',AR_CSS,ar))
open('slides-en.html','w').write(page('en','What Happened When Hospitals Set Targets to Discharge Patients Before Noon?','family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&family=Inter:wght@400;600',EN_CSS,en))
