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
SLUG = 'article-oe-evidence-intentional-rounding'
C1 = '<span class="ltr">Mitchell et al., J Nurs Adm, 2014</span>'
C2 = '<span class="ltr">Christiansen · Al-Anati</span>'
C4 = '<span class="ltr">Morgan et al., J Clin Nurs, 2017</span>'
C5 = '<span class="ltr">Di Massimo et al., J Clin Med, 2022</span>'
C15 = '<span class="ltr">Mitchell · Christiansen · Al-Anati</span>'
NAME = '<span>د. علاء محمد أحمد</span>'
EN_NAME = '<span>Dr. Alaa Mohammad Ahmed</span>'
R = 'class="ref ltr" style="font-size:16px;margin-top:3px;line-height:1.35"'
REFS = f"""<p {R}><b>[1]</b> Mitchell, M. D., et al. (2014). Hourly rounding to improve nursing responsiveness: a systematic review. <i>J Nurs Adm</i>, 44(9), 462–472.</p>
  <p {R}><b>[2]</b> Christiansen, A., et al. (2018). Intentional rounding in acute adult healthcare settings: a systematic mixed-method review. <i>J Clin Nurs</i>, 27(9–10), 1759–1792.</p>
  <p {R}><b>[3]</b> Al-Anati, A., et al. (2024). Structured interactions between nurses and patients through intentional rounding: a scoping review. <i>Int Nurs Rev</i>, 71(3), 492–503.</p>
  <p {R}><b>[4]</b> Morgan, L., et al. (2017). Intentional rounding: a staff-led quality improvement intervention in the prevention of patient falls. <i>J Clin Nurs</i>, 26(1–2), 115–124.</p>
  <p {R}><b>[5]</b> Di Massimo, D. S., et al. (2022). Intentional rounding versus standard of care for patients hospitalised in internal medicine wards: a cluster-randomised nation-based study. <i>J Clin Med</i>, 11(14), 3976.</p>"""
SL = 'style="font-size:84px;min-width:260px"'
L = lambda x: f'<span class="ltr">{x}</span>'
LI = 'style="font-size:28px;padding:12px 0"'
ar=[]
ar.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">التميّز التشغيلي · من الدراسات العلمية</div>
  <h1 style="font-size:58px;line-height:1.6">بدأت أقسام في المستشفيات تطلب من التمريض أن يمرّ على كل مريض في أوقات ثابتة.</h1>
  <h1 class="dim" style="margin-top:12px;font-size:42px;line-height:1.8">ووصفت مراجعة نُشرت عام {L('2014')} الدليل على انخفاض السقوط بأنه متوسط القوة، لكن مراجعة نُشرت عام {L('2018')} وصفت جودة دراساتها بأنها ضعيفة. وفي تجربة وُزّعت فيها الأقسام بالقرعة، وقعت {L('4')} سقطات بين {L('400')} مريض مع هذا المرور، مقابل {L('19')} بين {L('379')} مع الرعاية المعتادة. لكن الحالات قليلة، وحين جُمع السقوط وقرح الفراش معًا، قد يكون الفرق صدفةً.</h1>
  <p class="lead">فماذا تقول خمس دراسات نُشرت بين عامَي {L('2014')} و{L('2024')}؟</p>
  <div class="swipe">← اسحب للمتابعة</div>""",NAME))
ar.append(('',f"""<div class="kicker">الفكرة</div>
  <h2>ما المرور المقصود على المرضى، ولماذا يهم؟</h2>
  <p class="lead">أن يمرّ العاملون في التمريض على كل مريض في أوقات ثابتة، كل ساعة أو ساعتين، وفق بروتوكول مكتوب، ليتأكدوا من تلبية حاجاته الأساسية.</p>
  <div class="box">
    <p>فقد يضغط المريض زر الاستدعاء وينتظر طويلًا، وقد يحاول النهوض وحده فيسقط. وسؤال هذه الدراسات: هل ينفع هذا المرور في السقوط، واستعمال زر الاستدعاء، وقرح الفراش، ورضا المرضى؟ وقرح الفراش جروح في الجلد تنشأ من بقاء المريض في وضع واحد طويلًا.</p>
  </div>""",C15))
ar.append(('',f"""<div class="kicker">المراجعة الأولى ({L('2014')})</div>
  <h2 style="line-height:1.8">وصف الباحثون الدليل بأنه متوسط القوة</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>2014</span><p>مراجعة منهجية، وهي دراسة تجمع ما نُشر عن سؤال واحد وتقيّم جودته، عن المرور على المرضى كل ساعة.</p></div>
  </div>
  <p class="small" style="margin-top:16px">لم تقس الدراسات النتائج بطريقة واحدة، فتعذّر جمع أرقامها في نتيجة واحدة. وقدّر الباحثون قوة الدليل بطريقة تُسمّى {L('GRADE')}، وهي طريقة معتمدة لتقدير مدى الثقة بنتائج الدراسات، فكان الدليل متوسط القوة على تحسّن إحساس المرضى باستجابة التمريض، وعلى انخفاض السقوط واستعمال زر الاستدعاء. وقالوا إن على مديري التمريض أن ينظروا في تطبيق برنامج للمرور كل ساعة، إلى أن تبيّن تجارب منضبطة أي الطرق أكثر فعالية مقابل تكلفتها.</p>""",C1))
ar.append(('',f"""<div class="kicker">مراجعتان لاحقتان</div>
  <h2 style="line-height:1.8">وصفت المراجعتان الدليل بأنه ضعيف أو مختلط</h2>
  <ul class="clean">
    <li {LI}>في عام {L('2018')}، جمعت مراجعة {L('21')} دراسة منشورة بالإنجليزية. ذكرت {L('6')} دراسات انخفاضًا في السقطات، و{L('5')} انخفاضًا في استعمال زر الاستدعاء. وقال الباحثون إن جودة الدراسات ضعيفة وإن الدليل مختلط.</li>
    <li {LI}>وفي عام {L('2024')}، جمعت مراجعة استكشافية {L('16')} دراسة. والمراجعة الاستكشافية تصف ما نُشر عن موضوع واسع، دون أن تجمع الأرقام في نتيجة واحدة. وأبلغت {L('4')} دراسات عن انخفاض في السقوط يُستبعَد أن يكون صدفةً، وقال الباحثون إن الدليل ضعيف.</li>
  </ul>""",C2))
ar.append(('amber',f"""<div class="kicker">قسم واحد</div>
  <div class="stat" style="margin-top:14px"><span class="n" style="font-size:84px;min-width:260px;color:#14284b">50%</span><p>هي نسبة انخفاض السقطات في قسم للعلوم العصبية بعد أن نفّذ التمريض المرور المقصود بنفسه، أي أن كل {L('100')} سقطة قبل التدخل قابلها نحو {L('50')} بعده.</p></div>
  <ul class="clean">
    <li {LI}>ارتفعت السقطات بنسبة طفيفة قدرها {L('3.48%')} في {L('50')} قسمًا آخر في المؤسسة الصحية نفسها.</li>
    <li {LI}>لكنها مقارنة لقسم واحد قبل التدخل وبعده، ولم تُوزَّع فيها الأقسام بالقرعة، ولا يذكر الملخص هل كان الفرق يُستبعَد أن يكون صدفةً.</li>
  </ul>""",C4))
ar.append(('',f"""<div class="kicker">تجربة عشوائية عنقودية</div>
  <h2 style="line-height:1.8">كيف اختُبرت الفكرة في تجربة عشوائية؟</h2>
  <ul class="clean">
    <li {LI}>وُزّعت أقسام الباطنة بالقرعة، لا المرضى فرادى، بين المرور المقصود والرعاية المعتادة، بنسبة {L('1')} إلى {L('1')}.</li>
    <li {LI}>في أقسام المرور المقصود، مرّ العاملون على كل مريض كل ساعتين على مدار الساعة، وتناوب على ذلك الممرضون ومساعدو التمريض. وفي الليل، اقتصر المرور على المرضى النائمين على فحص بصري.</li>
    <li {LI}>شملت التجربة {L('1,822')} مريضًا في {L('26')} موقعًا، لكن التحليل الرئيسي ضمّ {L('779')} مريضًا فقط أقاموا {L('10')} أيام على الأقل. وأُغلقت التجربة قبل اكتمالها بسبب جائحة كوفيد-{L('19')}.</li>
  </ul>""",C5))
ar.append(('',f"""<div class="kicker">نتائج التجربة</div>
  <h2 style="line-height:1.8">كان السقوط أقل مع المرور المقصود، لكن الحالات قليلة</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" dir="rtl" style="font-size:72px;min-width:300px;direction:rtl;unicode-bidi:isolate">{L('4')} مقابل {L('19')}</span><p>هو عدد حالات السقوط: {L('4')} بين {L('400')} مريض مع المرور المقصود، مقابل {L('19')} بين {L('379')} مع الرعاية المعتادة، وهذا انخفاض يُستبعَد أن يكون صدفةً.</p></div>
  </div>
  <p class="small" style="margin-top:16px">وبعد مراعاة مدة البقاء في المستشفى والفروق بين المواقع، وقعت نحو {L('14')} سقطة مع المرور المقصود مقابل كل {L('100')} مع الرعاية المعتادة، لكن المدى الذي يرجَّح أن يقع فيه الأثر الحقيقي واسع: من نحو {L('2')} إلى نحو {L('78')}. وفي النتيجة الرئيسية التي حدّدها الباحثون سلفًا، وهي السقوط وقرح الفراش الجديدة معًا، وقعت {L('28')} حالة مع المرور المقصود مقابل {L('42')} مع الرعاية المعتادة، وقد يكون الفرق صدفةً. ولم يظهر فرق يُستبعَد أن يكون صدفةً في قرح الفراش ({L('24')} مقابل {L('23')})، ولا في استعمال زر الاستدعاء.</p>""",C5))
ar.append(('dark',f"""<div class="kicker">ما يستنتجه الكاتب من الدراسات</div>
  <h2>ما الذي يستطيع القائد فعله؟</h2>
  <ul class="clean">
    <li><span class="num">1</span>يحدد قبل البدء ما يريد تغييره، ويقيسه قبل التنفيذ وبعده.</li>
    <li><span class="num">2</span>ويقيس التزام الفريق بالمرور فعلًا، ويشرك العاملين في تصميمه.</li>
    <li><span class="num">3</span>ويجرّب الفكرة في بضعة أقسام مع أقسام للمقارنة، ويراقب أكثر من نتيجة.</li>
  </ul>
  <p class="small" style="margin-top:10px">هذه ثلاث من ست خطوات في المقال، استنتجها الكاتب من الدراسات، ولم تختبر أي دراسة أثرها مجتمعةً.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">بعد ثلاث سنوات، هل ستبقى زيارات فريقكم الدورية للمرضى عادةً لا يُعرف أثرها؟ أم ستعرفون ما الذي تغيّر بسببها وما الذي لم يتغيّر، وتقيسونه قبل تعميمها؟</div>""",NAME))
ar.append(('',f"""<div class="kicker">المصادر وحدود الدليل</div>
  <h2 style="font-size:46px">حدود هذه الأدلة</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">وصفت مراجعة {L('2018')} جودة الدراسات بأنها ضعيفة، ووصفت مراجعة {L('2024')} الدليل بأنه ضعيف، بينما وصفته مراجعة {L('2014')} بأنه متوسط القوة.</li>
    <li style="font-size:22px;padding:6px 0">وكانت دراسة القسم الواحد مقارنة قبل التدخل وبعده. وأُغلقت التجربة قبل اكتمالها، وحُلّلت نتائج {L('779')} مريضًا فقط من {L('1,822')}، وكانت حالات السقوط قليلة، واختلفت المجموعتان في حال مرضاهما عند البداية.</li>
    <li style="font-size:22px;padding:6px 0">ولا تذكر الملخصات المنشورة للدراسات الخمس أي مستشفى أو قسم عربي، ولم تختبر أيٌّ منها الفكرة خارج الرعاية الصحية.</li>
  </ul>
  <p class="small" style="margin-top:6px;font-size:18px;line-height:1.5"><b>تنويه تحريري:</b> الآراء والتحليلات الواردة في هذا المقال تمثل رأي الكاتب وتحليله المهني استنادًا إلى المصادر المشار إليها، ولا تمثل بالضرورة المواقف الرسمية للجهات المذكورة. وللاطلاع على المعلومات والمراجع الأصلية والكاملة والأحدث، يُرجى الرجوع مباشرة إلى المصادر الأصلية والوثائق الرسمية الواردة في قائمة المراجع.</p>
  {REFS}
  <p class="small" style="margin-top:6px;font-size:21px"><b>المقال الكامل:</b> <span class="ltr">tamayuz10x.com/{SLUG}.html</span></p>
  <div class="end-logo" style="margin-bottom:2px">{imgs("logo")}<span class="ltr">tamayuz10x.com</span></div>""",'<span>د. علاء محمد أحمد · التميّز التشغيلي</span>'))
en=[]
en.append(('dark',f"""<div class="cover-logo">{imgs("logo")}</div>
  <div class="kicker">Operational Excellence · What the research says</div>
  <h1 style="font-size:54px">Some hospital units began asking nurses to check on every patient at set times, an approach called intentional rounding.</h1>
  <h1 class="dim" style="margin-top:12px;font-size:37px">A 2014 review rated the evidence that rounding reduces falls as moderate in strength, but a 2018 review described the quality of its studies as weak. In a trial that assigned units by chance, there were 4 falls among 400 patients with rounding, compared with 19 among 379 with usual care. But falls were few, and the difference in the trial's main outcome may have been due to chance.</h1>
  <p class="lead">So what do five studies published from 2014 to 2024 show?</p>
  <div class="swipe">Swipe →</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">The idea</div>
  <h2>What is intentional rounding, and why does it matter?</h2>
  <p class="lead">Nursing staff check on every patient at set times, every hour or two, following a written protocol, to make sure the patient's basic needs are met.</p>
  <div class="box"><p>A patient may press the call bell, the button that summons a nurse, and wait a long time. Or the patient may try to get up alone and fall. These studies ask whether rounding affects falls, call bell use, pressure ulcers, and patient satisfaction. Pressure ulcers are skin sores that form when a patient stays in one position for too long.</p></div>""",C15))
en.append(('',f"""<div class="kicker">The first systematic review</div>
  <h2>The researchers rated the evidence that hourly rounding reduces falls as moderate in strength</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" {SL}>2014</span><p>A systematic review, a study that gathers what has been published on one question and assesses its quality, looked at hourly rounding.</p></div>
  </div>
  <p class="small" style="margin-top:16px">The studies did not measure results in the same way, so their numbers could not be combined. The reviewers rated the evidence with GRADE, a standard method for judging how much confidence a body of evidence deserves. They found moderate-strength evidence that hourly rounding improves patients' perception of nursing responsiveness and reduces falls and use of the call bell. They said nurse administrators should consider an hourly rounding program while controlled trials work out the most cost-effective approach.</p>""",C1))
en.append(('',f"""<div class="kicker">Two later reviews</div>
  <h2 style="line-height:1.3">Both described the evidence as weak or mixed</h2>
  <ul class="clean">
    <li {LI}>In 2018, a review of 21 studies in acute adult hospital settings, published in English, found that 6 reported fewer falls and 5 reported less call bell use. The researchers said study quality was weak and the evidence mixed.</li>
    <li {LI}>In 2024, a scoping review gathered 16 studies on hospitalized adults. A scoping review describes what has been published on a broad topic without combining the numbers. Four studies reported a reduction in falls unlikely to be due to chance, and the researchers said the evidence was weak.</li>
  </ul>""",C2))
en.append(('amber',f"""<div class="kicker">One ward</div>
  <h2 style="line-height:1.3">What happened on one ward?</h2>
  <div class="stat" style="margin-top:14px"><span class="n" style="font-size:84px;min-width:260px;color:#14284b">50%</span><p>drop in falls on a neuroscience ward after its nursing staff introduced rounding themselves, with a training and support plan: for every 100 falls before, 50 after.</p></div>
  <ul class="clean">
    <li {LI}>Falls rose slightly, by 3.48%, across 50 other wards in the same hospital organization.</li>
    <li {LI}>But this compares one ward before and after, the wards were not assigned by chance, and the abstract does not say whether the difference is unlikely to be due to chance.</li>
  </ul>""",C4))
en.append(('',f"""<div class="kicker">A cluster-randomized trial</div>
  <h2 style="line-height:1.3">How was the idea tested in a randomized trial?</h2>
  <ul class="clean">
    <li {LI}>Internal medicine units, not individual patients, were assigned by chance to rounding or usual care, in equal numbers.</li>
    <li {LI}>In the rounding units, staff checked on every patient every two hours around the clock, with nurses and nursing assistants taking turns.</li>
    <li {LI}>The trial enrolled 1,822 patients at 26 sites, but the main analysis included only the 779 who stayed in hospital for at least 10 days. The trial was closed early because of the COVID-19 pandemic.</li>
  </ul>""",C5))
en.append(('',f"""<div class="kicker">What the trial found</div>
  <h2 style="line-height:1.3">Falls were lower with rounding, but there were few of them</h2>
  <div style="margin-top:18px">
    <div class="stat"><span class="n" style="font-size:72px;min-width:300px">4 vs 19</span><p>falls: 4 among 400 patients with rounding, compared with 19 among 379 with usual care, a difference unlikely to be due to chance.</p></div>
  </div>
  <p class="small" style="margin-top:16px">After adjusting for length of stay and site, about 14 falls occurred with rounding for every 100 with usual care, but the range in which the true effect probably lies is wide: from about 2 to about 78. For the main outcome the researchers set in advance, falls and new pressure ulcers combined, there were 28 events with rounding compared with 42 with usual care, a difference that may be due to chance. New pressure ulcers (24 and 23) and call bell use did not differ in a statistically significant way.</p>""",C5))
en.append(('dark',f"""<div class="kicker">The author's reading of the studies</div>
  <h2>What can leaders do?</h2>
  <ul class="clean">
    <li style="font-size:33px"><span class="num">1</span>Decide what you want to change, and measure it before and after.</li>
    <li style="font-size:33px"><span class="num">2</span>Measure whether the team actually makes the rounds, and involve staff in designing them.</li>
    <li style="font-size:33px"><span class="num">3</span>Try it first in a few units with comparison units, and watch more than one outcome.</li>
  </ul>
  <p class="small" style="margin-top:10px">These are three of the six steps in the article. The author inferred them from the studies, and no study tested their combined effect.</p>
  <div class="q" style="font-size:32px;margin-top:20px;padding:22px 32px">Three years from now, will your team's regular visits to patients still be a habit whose effect nobody knows? Or will you know what changed because of them and what did not, and measure it before you roll it out?</div>""",EN_NAME))
en.append(('',f"""<div class="kicker">Sources and limits</div>
  <h2 style="font-size:48px">What this evidence can and cannot tell us</h2>
  <ul class="clean" style="margin-top:2px">
    <li style="font-size:22px;padding:6px 0">The 2018 review described study quality as weak and the 2024 review described the evidence as weak, while the 2014 review rated it moderate in strength.</li>
    <li style="font-size:22px;padding:6px 0">The single-ward study compared one ward before and after. The trial was closed early, analyzed 779 of 1,822 patients, recorded few falls, and patients in its two groups differed at the start.</li>
    <li style="font-size:22px;padding:6px 0">The published abstracts of the five studies do not mention any Arab hospital or ward, and none of the studies tested the idea outside health care.</li>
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
open('slides-ar.html','w').write(page('ar','ماذا حدث حين بدأ التمريض يمرّ على المرضى في أوقات ثابتة؟','family=Amiri:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;600',AR_CSS,ar))
open('slides-en.html','w').write(page('en','What Happened When Nurses Began Checking on Patients at Set Times?','family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&family=Inter:wght@400;600',EN_CSS,en))
