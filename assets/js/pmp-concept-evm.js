// Original teaching content, independent of bank items; render only from existing answer-reveal branches.
export function isEvmConcept(q){
 if(!q||typeof q.question!=='string'||!Array.isArray(q.options))return false;
 const keys=Array.isArray(q.correct_indices)?q.correct_indices:Number.isInteger(q.correct_index)?[q.correct_index]:[];
 if(!keys.length||!keys.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length))return false;
 const topic=q.feedback?.topic||'';
 const text=[q.question,topic,...keys.map(i=>q.options[i])].join(' ');
 return /earned value|planned value|cost performance index|schedule performance index|estimate at completion|estimate to complete|variance at completion|budget at completion|to.complete performance index|محاكاة القيمة المكتسبة|القيمة المكتسبة|مؤشر أداء التكلفة|مؤشر أداء الجدول/i.test(text)
 ||/\b(?:EVM|CPI|SPI|EAC|TCPI|BAC|BCWP|BCWS|ACWP)\b/.test(text)
 ||/cost variance|انحراف التكلفة/i.test(topic);
}
export function renderEvmConcept(q,lang){
 return isEvmConcept(q)?renderEvmLesson(lang):null;
}
export function renderEvmLesson(lang){
 const ar=lang==='ar',L=(a,e)=>ar?a:e;
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);if(cls)n.className=cls;return n;};
 const s=el('section',undefined,'pmp-concept pmp-evm-concept');
 s.lang=ar?'ar':'en';s.dir=ar?'rtl':'ltr';
 s.append(el('h2',L('افهم المفهوم: إدارة القيمة المكتسبة (EVM)','Understand the Concept: Earned Value Management (EVM)')));
 const p=(a,e)=>s.append(el('p',L(a,e))),h=(a,e)=>s.append(el('h3',L(a,e)));
 const table=(heads,rows)=>{const t=el('table',undefined,'evm-table'),thead=el('thead'),tr=el('tr'),body=el('tbody');for(const x of heads){const th=el('th',x);th.scope='col';tr.append(th);}thead.append(tr);
 for(const row of rows){const tr=el('tr');row.forEach((v,i)=>{const cell=el(i===0?'th':'td',v);if(i===0)cell.scope='row';tr.append(cell);});body.append(tr);}t.append(thead,body);s.append(t);};
 p('إدارة القيمة المكتسبة (Earned Value Management) منهج يربط نطاق العمل والجدول الزمني والتكلفة لقياس الأداء في تاريخ محدد. فهو لا يكتفي بالسؤال عن حجم الإنفاق، بل يقارن ما كان مخططًا إنجازه بما أُنجز فعلًا وبتكلفة ذلك الإنجاز.','Earned value management integrates scope, schedule and cost to measure performance at a specific reporting date. Rather than looking at spending alone, it compares the budgeted value of planned work, the budgeted value of completed work and its actual cost.');
 h('1. المدخلات الأساسية','1. The basic inputs');
 table([L('المؤشر','Measure'),L('معناه','Meaning')],[
 ['PV — '+L('القيمة المخططة','Planned Value'),L('الميزانية المعتمدة للعمل الذي كان مقررًا إنجازه حتى تاريخ القياس.','Budgeted value of work scheduled by the reporting date.')],
 ['EV — '+L('القيمة المكتسبة','Earned Value'),L('الميزانية المعتمدة للعمل المنجز فعليًا حتى ذلك التاريخ، لا قيمته السوقية ولا الإنفاق عليه.','Budgeted value of work actually completed by that date, not revenue or actual spending.')],
 ['AC — '+L('التكلفة الفعلية','Actual Cost'),L('ما تكلفه العمل المنجز فعليًا حتى تاريخ القياس.','Actual cost incurred for work performed by the reporting date.')],
 ['BAC — '+L('الميزانية عند الإكمال','Budget at Completion'),L('إجمالي الميزانية المعتمدة للعمل في خط أساس قياس الأداء.','Total budget for the work in the performance measurement baseline.')]]);
 h('2. مثال تطبيقي مستقل عن السؤال','2. Worked example, separate from the exam question');
 p('ميزانية مشروع تركيب نظام معلومات 100,000 درهم. في تاريخ القياس كان المخطط إنجاز عمل قيمته 50,000 درهم، لكن القيمة المعتمدة للعمل المنجز بلغت 40,000 درهم، بينما بلغت تكلفته الفعلية 60,000 درهم.','An information-system installation has a budget of AED 100,000. At the reporting date, AED 50,000 worth of work was planned, AED 40,000 worth was completed, and AED 60,000 was actually spent.');
 const chart=el('figure',undefined,'evm-chart');chart.append(el('figcaption',L('مقارنة القيم الثلاث — بالدرهم','Compare the three values — AED')));
 for(const [label,value,cls] of [[L('PV — المخططة','PV — Planned'),50000,'evm-pv'],[L('EV — المكتسبة','EV — Earned'),40000,'evm-ev'],[L('AC — الفعلية','AC — Actual'),60000,'evm-ac']]){
 const row=el('div',undefined,'evm-bar-row');const bar=el('progress',undefined,cls);bar.max=100000;bar.value=value;bar.setAttribute('aria-label',label+': '+value);row.append(el('span',label),bar,el('strong',value.toLocaleString('en-US'),'evm-num'));chart.append(row);}s.append(chart);
 p('المشروع أنجز عملًا بقيمة أقل من المخطط، ودفع أكثر من القيمة المعتمدة للعمل المنجز. إذن لا يكفي أن نقارن الإنفاق بالميزانية لنحكم على الأداء.','The project has completed less work than planned and spent more than the budgeted value of that work. Spending compared with budget alone is therefore not enough to judge performance.');
 h('3. قياس الأداء الحالي','3. Measure current performance');
 table([L('المعادلة','Formula'),L('الحساب والنتيجة','Calculation and result'),L('التفسير','Interpretation')],[
 ['CV = EV − AC','40,000 − 60,000 = −20,000',L('انحراف تكلفة سالب: تجاوز تكلفة العمل المنجز.','Negative cost variance: over budget for completed work.')],
 ['SV = EV − PV','40,000 − 50,000 = −10,000',L('انحراف جدول سالب: تقدم أقل من المخطط.','Negative schedule variance: less progress than planned.')],
 ['CPI = EV ÷ AC','40,000 ÷ 60,000 ≈ 0.67',L('كل درهم إنفاق يقابله نحو 0.67 درهم قيمة عمل معتمدة.','About AED 0.67 of budgeted work per AED spent.')],
 ['SPI = EV ÷ PV','40,000 ÷ 50,000 = 0.80',L('أُنجز 80% من القيمة المخططة حتى تاريخ القياس.','80% of the planned value has been earned by the reporting date.')]]);
 p('إذا كان CPI أو SPI أقل من 1 فالأداء غير مواتٍ على البعد المعني؛ وإذا كان يساوي 1 فهو مطابق للخطة، وإذا تجاوز 1 فهو مواتٍ. أما CV وSV فتُقرأ إشاراتهما: سالب غير مواتٍ، صفر مطابق، موجب مواتٍ. انحراف الجدول هنا بوحدات نقدية، وليس عدد أيام التأخير؛ ويجب الرجوع إلى شبكة الأنشطة والمسار الحرج لتقييم تاريخ الانتهاء.','An index below 1 is unfavorable on its dimension; 1 means on plan and above 1 is favorable. For CV and SV, negative is unfavorable, zero on plan and positive favorable. SV is in budget units, not days late; use the schedule network and critical path to assess completion dates.');
 h('4. التنبؤ بالتكلفة النهائية: اختر المعادلة وفق الافتراض','4. Forecast final cost: choose the formula based on the assumption');
 table([L('الافتراض','Assumption'),L('المعادلة','Formula'),L('المثال (درهم)','Example (AED)')],[
 [L('انحراف سابق غير متكرر؛ العمل المتبقي بالمعدل المخطط','Past variance is nonrecurring; remaining work at planned rate'),'EAC = AC + (BAC − EV)','120,000'],
 [L('كفاءة التكلفة الحالية تستمر','Current cost efficiency continues'),'EAC = BAC ÷ CPI','150,000'],
 [L('كفاءة التكلفة والجدول تؤثران معًا في تكلفة العمل المتبقي','Cost and schedule efficiencies both affect remaining costs'),'EAC = AC + (BAC − EV) ÷ (CPI × SPI)','172,500'],
 [L('تقدير جديد تفصيلي للعمل المتبقي','New bottom-up estimate of remaining work'),'EAC = AC + ETC',L('إذا كان ETC = 75,000، يصبح EAC = 135,000','If ETC = 75,000, EAC = 135,000')]]);
 p('استخدمنا CPI غير المقرب (2/3) في الحسابات. تكلفة الإكمال المتوقعة (EAC) هي تقدير مشروط وليست ميزانية جديدة معتمدة أو ضمانًا.','Forecast calculations use the unrounded CPI (2/3). Estimate at Completion (EAC) is a conditional forecast, not a newly authorized budget or a guarantee.');
 h('5. تكلفة العمل المتبقي والانحراف النهائي والكفاءة المطلوبة','5. Remaining cost, final variance and required efficiency');
 p('باستخدام سيناريو استمرار كفاءة التكلفة، فإن EAC = 150,000 درهم. نحسب:','Using the continuing cost-efficiency scenario, EAC is AED 150,000. Then:');
 table([L('المؤشر والمعادلة','Measure and formula'),L('النتيجة','Result'),L('المعنى','Meaning')],[
 ['ETC = EAC − AC','90,000',L('التكلفة المتوقعة للعمل المتبقي.','Expected cost of remaining work.')],
 ['VAC = BAC − EAC','−50,000',L('تجاوز متوقع للميزانية الأصلية عند الإكمال.','Forecast overrun against original budget.')],
 ['TCPI(BAC) = (BAC − EV) ÷ (BAC − AC)','1.50',L('الكفاءة المطلوبة للالتزام بالميزانية الأصلية.','Efficiency needed to meet original budget.')],
 ['TCPI(EAC) = (BAC − EV) ÷ (EAC − AC)','0.67',L('الكفاءة المطلوبة لتحقيق التكلفة النهائية المتوقعة.','Efficiency needed to achieve the forecast EAC.')]]);
 p('مؤشر أداء التكلفة المطلوب للإكمال (TCPI) يتطلع إلى المستقبل، بينما CPI يقيس الكفاءة المحققة حتى الآن. والفرق بين 1.50 و0.67 يستدعي دراسة واقعية الهدف الأصلي وخيارات التحسين. إذا كان التمويل المتبقي صفرًا أو سالبًا مع وجود عمل متبقٍ، فلا تفسر النسبة آليًا؛ فالهدف يحتاج إلى مراجعة.','TCPI looks forward, while CPI measures efficiency achieved so far. The gap between 1.50 and 0.67 warrants reviewing the realism of the original target and improvement options. If remaining funding is zero or negative while work remains, do not interpret the ratio mechanically; review target feasibility.');
 h('6. ماذا يفعل مدير المشروع؟','6. What should the project manager do?');
 p('يتحقق من دقة البيانات وقواعد قياس الإنجاز، ويحلل أسباب الانحرافات مع الفريق، ويراجع المسار الحرج وتوقعات التكلفة، ثم يختار إجراءً تصحيحيًا ويعرض التوقعات على أصحاب الصلاحية. لا يغير خط الأساس لمجرد إخفاء الانحراف.','Validate data and progress-measurement rules, investigate causes with the team, review the critical path and cost forecasts, then select corrective actions and report forecasts to the authorized decision-makers. Do not revise the baseline merely to hide variances.');
 h('7. مصيدة الاختبار وقاعدة التفكير','7. Exam trap and mindset rule');
 const rule=el('div',undefined,'evm-rule');rule.append(el('strong',L('قاعدة التفكير المهني','PMP Mindset Rule')),el('p',L('ابدأ بتحديد المطلوب: أداء التكلفة يُقاس بمقارنة EV مع AC، وأداء الجدول بمقارنة EV مع PV. وإذا طُلب التنبؤ بالتكلفة النهائية، فاختر معادلة EAC وفق افتراض السؤال عن العمل المتبقي. لا تخلط بين كفاءة الماضي (CPI) والكفاءة المطلوبة مستقبلًا (TCPI)، ولا تعتبر مؤشر الجدول بديلًا عن تحليل المسار الحرج.','First identify what the question asks: compare EV with AC for cost and EV with PV for schedule. For a final-cost forecast, choose the EAC formula that fits the stated assumption about remaining work. Distinguish past efficiency (CPI) from required future efficiency (TCPI), and do not treat SPI as a substitute for critical-path analysis.')));s.append(rule);
 const refs=el('p',L('مراجع: ','References: '),'evm-reference');for(const [url,name] of [['https://www.pmi.org/learning/library/make-earned-value-work-project-6001','PMI — Earned value'],['https://www.acq.osd.mil/asda/dpc/api/ipm/ipm-definitions.html','DoD — IPM definitions']]){const a=el('a',name);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a,document.createTextNode(' · '));}s.append(refs);
 return s;
}
