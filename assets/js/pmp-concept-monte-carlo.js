// Original teaching example shared by the public concept library and revealed private feedback.
export function renderMonteCarloConcept(lang){
 const ar=lang==='ar',L=(a,e)=>ar?a:e;
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);if(cls)n.className=cls;return n;};
 const s=el('section',undefined,'pmp-concept dr-section dr-mc');s.lang=ar?'ar':'en';s.dir=ar?'rtl':'ltr';
 s.append(el('h2',L('افهم المفهوم: محاكاة مونت كارلو','Understand the Concept: Monte Carlo Simulation')));
 const paragraph=(ar,en)=>s.append(el('p',L(ar,en)));
 const heading=(ar,en)=>s.append(el('h3',L(ar,en)));
 const table=(headers,rows)=>{
  const t=el('table',undefined,'dr-mc-table'),head=el('thead'),hr=el('tr'),body=el('tbody');
  for(const value of headers){const th=el('th',value);th.scope='col';hr.append(th);}head.append(hr);
  for(const row of rows){const tr=el('tr');row.forEach((value,i)=>{const cell=el(i===0?'th':'td',String(value));if(i===0)cell.scope='row';tr.append(cell);});body.append(tr);}
  t.append(head,body);s.append(t);
 };
 paragraph('محاكاة مونت كارلو (Monte Carlo Simulation) أسلوب للتحليل الكمي للمخاطر، يستخدم عينات عشوائية متكررة من توزيعات احتمالية لمدخلات غير مؤكدة، ثم يحسب نتائج المشروع في كل تجربة. سُمّي بهذا الاسم نسبة إلى مونت كارلو في موناكو، ارتباطًا بفكرة الاحتمال والصدفة، لا لأنه يقوم على التخمين دون بيانات.','Monte Carlo simulation is a quantitative risk analysis technique. It repeatedly samples uncertain inputs from probability distributions and calculates the project outcome for each trial. Named after Monte Carlo in Monaco because of its association with chance, it is a data-based method, not guesswork.');
 paragraph('بدل توقع تاريخ انتهاء واحد أو تكلفة واحدة، تقدر المحاكاة توزيع المدد والتكاليف واحتمال تحقيق الأهداف. تعتمد موثوقيتها على جودة البيانات والافتراضات والتبعيات في النموذج.','Instead of predicting a single completion date or cost, the simulation estimates distributions of durations and costs and the probability of meeting targets. Its reliability depends on the quality of inputs, assumptions and dependencies.');
 heading('مثال تطبيقي: مشروع تنفيذ برمجيات','Worked example: software implementation project');
 paragraph('لنفترض ثلاثة أنشطة متتابعة، لكل منها تقدير متفائل وأرجح ومتشائم، بالأيام. الهدف هو معرفة احتمال إنجاز المشروع خلال 60 يومًا.','Suppose three sequential activities have optimistic, most likely and pessimistic duration estimates in days. The goal is to estimate the chance of finishing within 60 days.');
 table([L('النشاط','Activity'),L('متفائل','Optimistic'),L('أرجح','Most likely'),L('متشائم','Pessimistic')],[
 [L('تصميم النظام','System design'),10,15,20],[L('تطوير البرمجيات','Software development'),20,30,50],[L('الاختبار','Testing'),5,10,15],[L('المجموع','Total'),35,55,85]]);
 heading('كيف تعمل المحاكاة؟','How does the simulation work?');
 const flow=el('ol',undefined,'dr-mc-flow');
 for(const pair of [
 ['المدخلات: تقديرات الأنشطة الثلاثة وتوزيع احتمالي مثلثي لكل نشاط.','Input: three duration estimates and a triangular probability distribution for each activity.'],
 ['المحاكاة: سحب مدة عشوائية لكل نشاط وجمع المدد، وتكرار ذلك 10,000 مرة.','Simulation: randomly sample each activity duration, add the three durations and repeat 10,000 times.'],
 ['المخرجات: توزيع مدد المشروع وحساب نسبة التجارب التي تحقق الموعد.','Output: a distribution of total project durations and the proportion of trials meeting the deadline.']])flow.append(el('li',L(...pair)));s.append(flow);
 paragraph('مثلاً، قد تنتج تجربة واحدة مددًا تبلغ 14 و32 و11 يومًا، فيكون مجموعها 57 يومًا؛ وتجربة أخرى 18 و43 و12 يومًا، فيكون مجموعها 73 يومًا. المثالان لتوضيح طريقة الحساب فقط.','For example, one illustrative trial could sample 14, 32 and 11 days, totaling 57 days; another could sample 18, 43 and 12 days, totaling 73 days. These two trials illustrate the arithmetic only.');
 heading('نتائج 10,000 تجربة','Results of 10,000 trials');
 paragraph('حُسبت النتائج من نموذج مبسط يفترض استقلال مدد الأنشطة وتتابعها، باستخدام توزيعات مثلثية. هذه بيانات تعليمية وليست نتائج مشروع حقيقي.','Results were computed from a simplified model of independent, sequential activities using triangular distributions. These are teaching data, not actual project performance.');
 const fig=el('figure',undefined,'dr-mc-figure');
 fig.append(el('figcaption',L('توزيع مدد الإنجاز: عدد التجارب في كل نطاق (بالأيام)','Distribution of completion times: trials per duration range (days)')));
 // Reproducible teaching run: seed 54022; 32-bit LCG (1664525, 1013904223), inverse-CDF triangular samples, 10000 trials.
 const counts=[4,134,1014,2335,2587,2085,1269,492,78,2];
 counts.forEach((count,i)=>{
  const row=el('div',undefined,'dr-mc-bar-row'),lab=el('span',(35+i*5)+'–'+(40+i*5),'dr-mc-range');
  lab.dir='ltr';const bar=el('progress',undefined,i<5?'dr-mc-on':'dr-mc-late');bar.max=Math.max(...counts);bar.value=count;bar.setAttribute('aria-label',L('عدد التجارب','Number of trials')+' '+lab.textContent+': '+count);
  row.append(lab,bar,el('span',String(count),'dr-mc-number'));fig.append(row);
 });
 fig.append(el('p',L('الأخضر: نطاقات تنتهي عند الموعد أو قبله. البرتقالي: نطاقات تتجاوز 60 يومًا.','Green: ranges ending on or before the deadline. Amber: ranges beyond 60 days.'),'dr-mc-note'));s.append(fig);
 heading('احتمال الإنجاز في الموعد','Probability of meeting the deadline');
 for(const [days,count] of [[60,6074],[65,8159],[70,9428]]){
  const row=el('div',undefined,'dr-mc-bar-row'),lab=el('span',days+L(' يومًا',' days'));
  const bar=el('progress',undefined,'dr-mc-on');bar.max=10000;bar.value=count;bar.setAttribute('aria-label',lab.textContent+': '+(count/100).toFixed(2)+'%');
  const pct=el('strong',(count/100).toFixed(2)+'%','dr-mc-number');pct.dir='ltr';row.append(lab,bar,pct);s.append(row);
 }
 paragraph('احتمال الإنجاز في الموعد = عدد التجارب التي لم تتجاوز الموعد ÷ إجمالي التجارب × 100. مثلًا: 6,074 ÷ 10,000 × 100 = 60.74%.','Probability of meeting the deadline = trials completed by the deadline ÷ total trials × 100. For example: 6,074 ÷ 10,000 × 100 = 60.74%.');
 heading('ماذا تعني النتائج لمدير المشروع؟','What does this mean for the project manager?');
 paragraph('إن الالتزام بموعد 60 يومًا يقترن باحتمال إنجاز يقارب 61% وفق هذه الافتراضات، أي احتمال تأخر يقارب 39%. وإذا تطلب القرار مستوى ثقة لا يقل عن 80%، فإن 65 يومًا يحقق نحو 82%، أو يمكن العمل على تقليل المخاطر للوصول إلى الموعد الأصلي. لا تُعد هذه النسب ضمانًا.','A 60-day commitment has about a 61% probability of on-time completion under these assumptions, leaving about a 39% chance of delay. If at least 80% confidence is required, 65 days gives about 82%, or the team can reduce risks to improve the original deadline. These probabilities are not guarantees.');
 paragraph('يمكن تطبيق المبدأ نفسه على التكلفة بسحب قيم التكلفة غير المؤكدة وحساب احتمال البقاء ضمن الميزانية. ويتطلب تقدير احتمال تحقيق الموعد والميزانية معًا نموذجًا مشتركًا يراعي العلاقة بين الوقت والتكلفة.','The same principle applies to cost: sample uncertain costs and estimate the probability of staying within budget. Estimating the joint probability of meeting both cost and schedule requires a joint model that captures relevant dependencies.');
 heading('الفرق بين الأساليب','How the techniques differ');
 table([L('الأسلوب','Technique'),L('السؤال الذي يجيب عنه','Question it answers')],[
 [L('محاكاة مونت كارلو','Monte Carlo simulation'),L('ما احتمال تحقيق أهداف المشروع؟','How likely are we to meet project targets?')],
 [L('تحليل الحساسية','Sensitivity analysis'),L('أي متغير أشد تأثيرًا في النتائج؟','Which input has the greatest influence on outcomes?')],
 [L('هيكل تجزئة المخاطر','Risk breakdown structure'),L('كيف نصنف المخاطر؟','How should risks be categorized?')],
 [L('مخطط السبب والأثر','Cause-and-effect diagram'),L('ما الأسباب المحتملة للمشكلة؟','What are the potential causes of the problem?')]]);
 paragraph('الأسلوبان الأولان متكاملان: تقدر المحاكاة احتمالات النتائج، ويمكن تحليل حساسية مدخلات النموذج ومخرجاته لتحديد المحركات المؤثرة. المحاكاة وحدها لا ترتب المتغيرات بالضرورة.','The first two techniques complement each other: simulation estimates outcome probabilities, while sensitivity analysis of model inputs and outputs can rank influential drivers. Simulation alone does not necessarily provide that ranking.');
 const ref=el('p',undefined,'dr-mc-note');const a=el('a',L('مرجع تعليمي: تحليل مخاطر الجدول الزمني (PMI)','Further reading: PMI — Schedule risk analysis simplified'));a.href='https://www.pmi.org/learning/library/schedule-risk-analysis-simplified-10742';a.target='_blank';a.rel='noopener noreferrer';ref.append(a);s.append(ref);
 return s;
}
