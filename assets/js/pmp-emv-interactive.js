// Original fictional project example. Integer percentage probabilities, net AED outcomes.
export const EMV_OPTIONS=Object.freeze({A:Object.freeze({gain:100000,loss:-40000}),B:Object.freeze({gain:65000,loss:-10000})});
export const EMV_BASE=Object.freeze({a:70,b:80,cap:100000});
export function calculateEmv(percent,gain,loss){
 if(!Number.isInteger(percent)||percent<0||percent>100||![gain,loss].every(Number.isFinite)||Math.abs(gain)>100000000||Math.abs(loss)>100000000)return null;
 const value=(percent*gain+(100-percent)*loss)/100;
 const possible=[...(percent>0?[gain]:[]),...(percent<100?[loss]:[])];
 return {value,lossProbability:(gain<0?percent:0)+(loss<0?100-percent:0),worstLoss:Math.max(0,-Math.min(...possible))};
}
export function compareEmv(a,b,cap){
 if(!Number.isFinite(cap)||cap<0||cap>100000000)return null;
 const A=calculateEmv(a,EMV_OPTIONS.A.gain,EMV_OPTIONS.A.loss),B=calculateEmv(b,EMV_OPTIONS.B.gain,EMV_OPTIONS.B.loss);
 if(!A||!B)return null;
 const feasible=['A','B'].filter(k=>({A,B})[k].worstLoss<=cap);
 const best=feasible.filter(k=>({A,B})[k].value===Math.max(...feasible.map(j=>({A,B})[j].value)));
 return {A,B,feasible,best};
}
export function renderEmvInteractive(lang){
 const ar=lang==='ar',L=(a,e)=>ar?a:e,fmt=n=>Number(n.toFixed(2)).toLocaleString('en-US',{maximumFractionDigits:2}),money=n=>ar?fmt(n)+' درهم':'AED '+fmt(n);
 const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n;};
 const root=el('article',undefined,'emv-learning');root.lang=ar?'ar':'en';root.dir=ar?'rtl':'ltr';
 const h=(n,tag,a,e)=>n.append(el(tag,L(a,e))),p=(n,a,e,cls)=>n.append(el('p',L(a,e),cls));
 const card=(n,cls='')=>{const x=el('div',undefined,'emv-card '+cls);n.append(x);return x;};
 const grid=n=>{const x=el('div',undefined,'emv-grid');n.append(x);return x;};
 const eq=(n,t)=>{const x=el('p',t,'emv-equation');x.dir='ltr';n.append(x);};
 const metric=(n,label,value,id)=>{const x=el('div',undefined,'emv-metric');x.append(el('span',label),el('strong',value));if(id)x.id=id;n.append(x);return x;};
 let count=0;
 function quiz(n,question,choices,key,feedback){
  const c=card(n,'emv-quiz'),f=el('fieldset'),name='emv-quiz-'+(++count),out=el('div',undefined,'emv-feedback');out.hidden=true;out.setAttribute('role','status');f.append(el('legend',question));
  choices.forEach((choice,i)=>{const label=el('label',undefined,'emv-choice'),input=el('input');input.type='radio';input.name=name;input.value=String(i);label.append(input,el('span',choice));f.append(label);input.addEventListener('change',()=>{out.hidden=false;out.dataset.state=i===key?'correct':'retry';out.replaceChildren(el('strong',i===key?L('إجابة صحيحة','Correct.'):L('حاول مرة أخرى','Try again.')),el('p',feedback[i]));});});c.append(f,out);
 }
 const intro=el('section');intro.id='emv-beginner';root.append(intro);
 h(intro,'h2','ما القيمة النقدية المتوقعة؟','What is Expected Monetary Value?');
 p(intro,'عندما يواجه مدير المشروع قرارًا له نتائج مالية غير مؤكدة، تساعده القيمة النقدية المتوقعة (Expected Monetary Value — EMV) على مقارنة الخيارات. فهي تجمع الآثار المالية المحتملة بعد ترجيح كل أثر باحتمال حدوثه. أما شجرة القرار (Decision Tree) فترسم الخيارات والنتائج المرتبطة بها لتسهيل المقارنة.','When a project manager faces a choice with uncertain financial consequences, Expected Monetary Value (EMV) helps compare the options. It adds the possible monetary outcomes after weighting each by its probability. A decision tree maps the choices and their consequences.');
 const analogy=card(intro);h(analogy,'h3','تخيّل أنك ستنقل أثاث منزلك','Imagine moving your household furniture');
 p(analogy,'في مثال افتراضي، يتقاضى ناقل الأثاث 100 درهم إضافية لضمان تحمّل تكلفة تلف قطعة من الأثاث ضمن شروط العقد. من دون هذا الخيار، يُقدّر احتمال حدوث التلف بنسبة 20%، وتبلغ تكلفة الإصلاح 300 درهم. نفترض أن الإصلاح مغطّى بالكامل إذا حدث التلف، وأن بقية تكاليف النقل متساوية.','In a fictional example, a mover offers to cover the cost of damage to an item under the contract for an extra AED 100. Without that option, the estimated chance of damage is 20%, and repair would cost AED 300. Assume full repair coverage if damage occurs and identical remaining moving costs.');
 const move=grid(analogy);metric(move,L('تكلفة الحماية الإضافية المؤكدة','Certain extra protection cost'),money(100));metric(move,L('متوسط تكلفة التلف دون الحماية','Expected damage cost without protection'),money(60));
 quiz(analogy,L('إذا كان هدفك الوحيد تقليل متوسط التكلفة، فأي خيار أفضل وفق هذه الافتراضات؟','If your only objective is lower expected cost, which option is better under these assumptions?'),[L('الحماية بتكلفة 100 درهم','Protection for AED 100'),L('عدم شراء الحماية','Do not buy protection')],1,[L('الحماية تحد من الخسارة، لكنها أعلى تكلفة في المتوسط. قد تكون مناسبة إذا لم تستطع تحمّل الإصلاح.','Protection limits loss but has a higher expected cost. It may still suit someone unable to bear the repair cost.'),L('صحيح. متوسط تكلفة الإصلاح هو 60 درهمًا، لكنك قد تدفع 300 درهم في هذه الرحلة.','Correct. Expected repair cost is AED 60, but this move could cost AED 300 in repairs.')]);
 eq(analogy,'0.20 × 300 + 0.80 × 0 = 60');
 p(analogy,'الرقم 60 ليس مبلغًا ستدفعه حتمًا؛ قد تدفع صفرًا أو 300 درهم. إنه متوسط حسابي يساعد في المقارنة. وإذا كنت لا تستطيع تحمّل خسارة قدرها 300 درهم، فقد تختار الحماية رغم ارتفاع متوسط تكلفتها.','AED 60 is not a guaranteed payment: you may pay zero or AED 300. It is a mathematical average for comparison. If AED 300 would be unaffordable, you may choose protection despite its higher expected cost.');
 const nav=el('nav',undefined,'emv-nav');nav.setAttribute('aria-label',L('مستويات التعلم','Learning levels'));
 for(const [id,num,a,e] of [['understand','01','افهم','Understand'],['apply','02','طبّق','Apply'],['master','03','أتقن','Master']]){const b=el('button',num+' '+L(a,e));b.type='button';b.addEventListener('click',()=>{const s=root.querySelector('#emv-level-'+id);s.scrollIntoView({block:'start'});s.querySelector('h2').focus({preventScroll:true});});nav.append(b);}root.append(nav);
 function level(id,num,a,e){const n=el('section',undefined,'emv-level');n.id='emv-level-'+id;const title=el('h2',num+' · '+L(a,e));title.tabIndex=-1;n.append(title);root.append(n);return n;}
 const u=level('understand','01','افهم','Understand');
 h(u,'h3','مثال مهني: اختيار طريقة إطلاق خدمة رقمية','Professional example: choosing a digital service launch strategy');
 p(u,'في مشروع افتراضي، يختار المدير بين إطلاق موسّع (A) وإطلاق محدود (B). لكل خيار نتيجتان متنافيتان وشاملتان في النموذج: نجاح أو عدم نجاح. الأرقام تمثل صافي الأثر المالي الإضافي بالدرهم خلال أفق واحد، بعد احتساب تكاليف الخيار. الاحتمالات تقديرات افتراضية وليست بيانات مقيسة. نفترض قابلية الخيارين للتنفيذ واستيفاء المتطلبات الإلزامية.','In a fictional project, the manager chooses between a broad launch (A) and a limited launch (B). Each option has two mutually exclusive, exhaustive modeled outcomes: success or failure. Figures are net incremental financial impacts in AED over the same horizon, after option costs. Probabilities are hypothetical, not measured data. Both options are assumed feasible and compliant.');
 const names={A:L('A · إطلاق موسّع','A · Broad launch'),B:L('B · إطلاق محدود','B · Limited launch')};
 function tree(n,a,b,cap){
  const r=compareEmv(a,b,cap),g=el('div',undefined,'emv-tree');
  const decision=el('div',L('اختيار طريقة الإطلاق','Choose launch strategy'),'emv-decision');g.append(decision);
  const lanes=el('div',undefined,'emv-tree-lanes');
  for(const [k,prob] of [['A',a],['B',b]]){
   const lane=el('div',undefined,'emv-lane');lane.dataset.option=k;
   const node=el('div',names[k],'emv-chance');lane.append(node,el('p',L('عقدة احتمالية','Chance node'),'emv-node-label'));
   const leaves=el('div',undefined,'emv-leaves');
   for(const [label,pr,value] of [[L('نجاح','Success'),prob,EMV_OPTIONS[k].gain],[L('عدم نجاح','Failure'),100-prob,EMV_OPTIONS[k].loss]]){
    const leaf=el('div',undefined,'emv-leaf '+(value<0?'loss':'gain'));leaf.append(el('span',label+' · '+pr+'%'),el('strong',money(value)));leaves.append(leaf);
   }
   lane.append(leaves,el('p','EMV = '+money(r[k].value),'emv-node-value'));lanes.append(lane);
  }g.append(lanes);n.append(g);
 }
 const t=card(u);h(t,'h3','شجرة القرار: من الخيارات إلى النتائج','Decision tree: from choices to outcomes');tree(t,70,80,100000);
 p(t,'يمثل المستطيل نقطة اتخاذ القرار، وتمثل الدائرة نقطة تفرّع النتائج غير المؤكدة التي لا يختارها المدير مباشرة. ينتهي كل فرع بأثر مالي. مجموع احتمالي النجاح وعدم النجاح لكل خيار يساوي 100%؛ ولا نضع احتمالًا لاختيار المدير نفسه.','The rectangle represents a decision point; a circle marks the point at which uncertain outcomes branch outside the manager’s direct control. Each branch ends in a monetary impact. Success and failure probabilities sum to 100% for each option. Do not assign probabilities to the choice itself.');
 const a=level('apply','02','طبّق','Apply');
 h(a,'h3','كيف نحسب القيمة النقدية المتوقعة؟','How do we calculate EMV?');
 p(a,'نضرب صافي الأثر المالي لكل نتيجة في احتمالها مكتوبًا كعدد عشري، ثم نجمع النتائج. الأرباح موجبة والخسائر سالبة. إذا كان الأثر صافيًا بعد التكاليف، فلا نطرح التكلفة مرة أخرى.','Multiply each net financial outcome by its probability as a decimal, then add the results. Gains are positive and losses negative. If an outcome is already net of costs, do not subtract the costs again.');
 eq(a,'EMV = Σ (probability × net monetary outcome)');
 const worked=card(a);h(worked,'h3','الحساب من نهايات الفروع إلى القرار','Fold the tree back from outcomes to the decision');
 eq(worked,'A = 0.70 × 100,000 + 0.30 × (−40,000) = 58,000');
 eq(worked,'B = 0.80 × 65,000 + 0.20 × (−10,000) = 50,000');
 p(worked,'إذا كان الهدف تعظيم صافي القيمة النقدية المتوقعة فقط، وكان الخياران مقبولين من حيث المخاطر، فإن A أعلى بمقدار 8,000 درهم. لكن احتمال خسارة A يبلغ 30%، وقد يخسر 40,000 درهم وفق النموذج. أما B فاحتمال خسارته 20% وقد يخسر 10,000 درهم وفق النموذج.','If the sole objective is to maximize expected net monetary value and both options are acceptable in terms of risk, A leads by AED 8,000. But A has a 30% loss chance and a possible AED 40,000 loss. B has a 20% loss chance and a possible AED 10,000 loss.');
 const lab=card(a,'emv-lab');lab.id='emv-lab';h(lab,'h3','مختبر القرار التفاعلي','Interactive decision lab');
 p(lab,'غيّر احتمال نجاح كل خيار وحد الخسارة الممكنة الذي تستطيع المؤسسة تحمله. تبقى الآثار المالية ثابتة. يحسب المختبر القيمة المتوقعة أولًا، ثم يستبعد أي خيار تتجاوز خسارته الممكنة الحد المحدد وفق النموذج، ويقارن الخيارات المتبقية. هذا المختبر مستقل عن المثال الثابت أعلاه.','Change each success probability and the maximum possible loss the organization can tolerate. Monetary outcomes stay fixed. The lab calculates EMV, excludes options whose possible loss exceeds the modeled limit, and compares those remaining. This lab is independent of the fixed example above.');
 const values={...EMV_BASE},controls={};
 for(const [key,label,max,step] of [['a',L('احتمال نجاح A','A success probability'),100,1],['b',L('احتمال نجاح B','B success probability'),100,1],['cap',L('حد الخسارة الممكنة المقبولة','Maximum tolerated possible loss'),100000,5000]]){
  const row=el('div',undefined,'emv-slider'),top=el('div',undefined,'emv-slider-head'),l=el('label',label),out=el('output'),input=el('input');input.id='emv-'+key;l.htmlFor=input.id;out.htmlFor=input.id;input.type='range';input.min='0';input.max=String(max);input.step=String(step);input.value=String(values[key]);input.dir='ltr';top.append(l,out);row.append(top,input);lab.append(row);controls[key]={input,out};input.addEventListener('input',()=>{values[key]=Number(input.value);update();});
 }
 const results=grid(lab),outputs={};
 for(const k of ['A','B']){const x=metric(results,names[k],'—','emv-result-'+k);const risk=el('p',undefined,'emv-risk');x.append(risk);outputs[k]={x,strong:x.querySelector('strong'),risk};}
 const verdict=el('div',undefined,'emv-insight');verdict.id='emv-verdict';verdict.setAttribute('role','status');lab.append(verdict);
 const dynamic=el('div');dynamic.id='emv-live-tree';lab.append(dynamic);
 const reset=el('button',L('إعادة ضبط المثال','Reset example'),'emv-reset');reset.type='button';reset.addEventListener('click',()=>{Object.assign(values,EMV_BASE);for(const k of Object.keys(controls))controls[k].input.value=String(values[k]);update();});lab.append(reset);
 function update(){
  const r=compareEmv(values.a,values.b,values.cap);if(!r)return;
  for(const k of Object.keys(controls)){const s=k==='cap'?money(values[k]):values[k]+'%';controls[k].out.textContent=s;controls[k].input.setAttribute('aria-valuetext',s);}
  for(const k of ['A','B']){const f=r.feasible.includes(k),o=outputs[k];o.strong.textContent=money(r[k].value);o.x.dataset.feasible=String(f);o.risk.textContent=L('احتمال الخسارة: ','Loss probability: ')+r[k].lossProbability+'% · '+L('أكبر خسارة ممكنة في النموذج: ','Maximum modeled loss: ')+money(r[k].worstLoss)+' · '+(f?L('ضمن الحد','Within limit'):L('يتجاوز الحد','Exceeds limit'));}
  verdict.dataset.best=r.best.join(',')||'none';
  verdict.textContent=r.best.length===0?L('لا خيار يستوفي حد الخسارة في النموذج. ابحث عن معالجة أو بديل جديد.','Neither option meets the modeled loss limit. Seek mitigation or another option.'):r.best.length===2?L('تعادل الخياران في القيمة المتوقعة ضمن الحد. قارن المخاطر والعوامل الأخرى.','The two eligible options tie on EMV. Compare risk and other factors.'):L('الأعلى قيمة متوقعة ضمن الحد: ','Highest EMV within the limit: ')+names[r.best[0]]+L(' — ليس قرارًا نهائيًا قبل تقييم المتطلبات الأخرى.',' — not a final decision before checking other requirements.');
  dynamic.replaceChildren();tree(dynamic,values.a,values.b,values.cap);
 }
 update();
 const m=level('master','03','أتقن','Master');
 h(m,'h3','حين يغيّر تحمّل المخاطر القرار','When risk tolerance changes the decision');
 p(m,'قارن ثلاثة حدود للخسارة الممكنة في المثال الثابت دون تغيير الاحتمالات. الحد المالي هنا شرط افتراضي، وليس طريقة رسمية وحيدة لقياس شهية المخاطر.','Compare three possible-loss limits in the fixed example without changing probabilities. This monetary cap is a hypothetical constraint, not the only formal way to assess risk appetite.');
 const sc=card(m),f=el('fieldset'),out=el('div',undefined,'emv-scenario-result');out.id='emv-scenario-result';out.setAttribute('aria-live','polite');f.append(el('legend',L('اختر الحد المقبول','Choose the tolerated limit')));
 const caps=[100000,20000,5000];function choose(i){const r=compareEmv(70,80,caps[i]);out.dataset.best=r.best.join(',')||'none';out.replaceChildren(el('strong',r.best.length?names[r.best[0]]:L('لا خيار مقبول','Neither option is eligible')),el('p',i===0?L('الخياران ضمن الحد؛ A أعلى قيمة متوقعة.','Both are within the limit; A has the higher EMV.'):i===1?L('تتجاوز خسارة A الحد، بينما B ضمنه.','A exceeds the loss limit, while B is within it.'):L('كلا الخيارين يتجاوز الحد؛ أعد النظر في البدائل.','Both exceed the limit; reconsider the alternatives.')));}
 caps.forEach((cap,i)=>{const l=el('label',undefined,'emv-choice'),input=el('input');input.type='radio';input.name='emv-scenario';input.value=String(i);input.checked=i===0;input.addEventListener('change',()=>choose(i));l.append(input,el('span',money(cap)));f.append(l);});sc.append(f,out);choose(0);
 h(m,'h3','كيف نقيّم إجراءً للحد من المخاطر؟','How do we evaluate a risk response?');
 p(m,'لنفترض خطرًا منفصلًا: احتمال حدوث إعادة عمل 25%، وتكلفتها 80,000 درهم. القيمة النقدية المتوقعة للخطر وحده هي −20,000 درهم. إذا كان إجراء وقائي يكلف 8,000 درهم ويخفض الاحتمال إلى 10% دون تغيير أثر الخسارة، فإن متوسط التكلفة بعد الإجراء يساوي 16,000 درهم، أي توفير متوقع قدره 4,000 درهم. ينبغي التحقق من فاعلية الإجراء قبل اعتماده.','Consider a separate risk: a 25% chance of rework costing AED 80,000. The risk alone has an EMV of −AED 20,000. If a preventive action costs AED 8,000 and reduces the chance to 10% without changing the loss amount, expected total cost becomes AED 16,000, an expected saving of AED 4,000. Verify the effectiveness of the action before committing.');
 eq(m,'Before: 0.25 × (−80,000) = −20,000');eq(m,'After: −8,000 + 0.10 × (−80,000) = −16,000');
 p(m,'لا تُستخدم القيمة النقدية المتوقعة وحدها لتحديد احتياطي الطوارئ أو لضمان أن الخسارة لن تتجاوز رقمًا معينًا. قد تحتاج إلى توزيع احتمالي كامل أو تحليل الترابط بين المخاطر.','EMV alone cannot determine a contingency reserve or guarantee that losses stay below a threshold. A full probability distribution or an analysis of risk dependencies may be needed.');
 h(m,'h3','اختبر الفهم','Check your understanding');
 quiz(m,L('فرصة تحقق منفعة 30,000 درهم باحتمال 40%، أو لا تحقق شيئًا. ما قيمتها المتوقعة؟','An opportunity yields AED 30,000 with a 40% chance, otherwise zero. What is its EMV?'),['12,000','30,000','−12,000'],0,[L('صحيح: 0.4 × 30,000 = 12,000.','Correct: 0.4 × 30,000 = 12,000.'),L('هذا أثر النجاح وليس المتوسط المرجّح.','That is the success outcome, not the weighted mean.'),L('الفرصة ذات أثر مالي موجب.','The opportunity has a positive financial impact.')]);
 quiz(m,L('خيار تكلفته المتوقعة 50,000 درهم وآخر 60,000 درهم. إذا كان الهدف تقليل التكلفة المتوقعة فقط وكلاهما مقبول، فما الأفضل؟','One option has expected cost AED 50,000 and another AED 60,000. If minimizing expected cost is the sole goal and both are acceptable, which is preferable?'),['50,000','60,000'],0,[L('صحيح: الأقل تكلفة متوقعة هو الأفضل وفق هذا الهدف.','Correct: the lower expected cost is preferred under that objective.'),L('نختار الأعلى عند تعظيم صافي المنفعة، لا عند تقليل التكلفة.','Choose higher when maximizing net benefits, not when minimizing costs.')]);
 quiz(m,L('هل تبرر قيمة متوقعة موجبة تجاهل شرط سلامة إلزامي؟','Does positive EMV justify ignoring a mandatory safety requirement?'),[L('نعم','Yes'),L('لا','No')],1,[L('لا يحل المتوسط المالي محل الالتزامات الإلزامية.','A financial mean does not override mandatory requirements.'),L('صحيح. استبعد الخيار غير الممتثل أولًا ثم قارن البدائل المسموحة.','Correct. Exclude noncompliant options first, then compare permitted alternatives.')]);
 const rev=el('details',undefined,'emv-revision');rev.append(el('summary',L('مرجع سريع للمراجعة','Quick revision guide')));eq(rev,'EMV = Σ (pᵢ × Vᵢ)');eq(rev,'Σ pᵢ = 1');p(rev,'استخدم النتائج الصافية على أساس زمني ومالي موحد، وابدأ من نهايات الشجرة. احسب المتوسط المرجح عند عقدة الاحتمال، واختر البديل الأفضل وفق معيار القرار عند عقدة القرار. عند تعدد المراحل استخدم الاحتمالات الشرطية الصحيحة. لا تعني النتيجة الموجبة ضمان الربح.','Use net outcomes on a consistent time and financial basis. Work backward from the leaves: calculate weighted means at chance nodes and choose the best eligible alternative at decision nodes under the decision criterion. For multiple stages use appropriate conditional probabilities. A positive result does not guarantee a gain.');root.append(rev);
 const rule=card(root,'emv-final');h(rule,'h3','قاعدة التفكير المهني','Professional mindset rule');p(rule,'حدّد الهدف والبدائل المسموحة، وراجع مصدر الاحتمالات والآثار المالية مع الفريق وأصحاب القرار. احسب القيمة المتوقعة، ثم افحص حجم الخسارة المحتملة والقيود والتكلفة والمنافع غير المالية. اختبر حساسية القرار لتغير الافتراضات قبل الالتزام به.','Define the objective and eligible alternatives. Review probability and monetary estimates with the team and decision-makers. Calculate EMV, then examine possible loss, constraints, cost and nonfinancial benefits. Test how sensitive the decision is to assumptions before committing.');
 const refs=el('section');h(refs,'h2','المراجع والمفاهيم المرتبطة','References and related concepts');for(const [href,label,external] of [['/pmp-free.html?view=monte-carlo&lang='+(ar?'ar':'en'),L('محاكاة مونت كارلو: تقدير توزيع النتائج','Monte Carlo: estimate the outcome distribution'),false],['https://www.pmi.org/learning/library/decision-tree-analysis-implementation-dta-2729','Hulett & Hillson (2006) — Branching out · PM Network',true],['https://www.pmi.org/learning/library/decision-tree-analysis-expected-utility-8214','PMI — Decision tree analysis for the risk averse organization',true],['https://www.open.edu/openlearn/money-business/decision-trees-and-dealing-uncertainty/content-section-4.1','The Open University — Decision trees and expected value',true]]){const link=el('a',label);link.href=href;if(external){link.target='_blank';link.rel='noopener noreferrer';}const row=el('p');row.append(link);refs.append(row);}root.append(refs);return root;
}
