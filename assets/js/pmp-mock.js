import {renderRcaInteractive} from '/assets/js/pmp-rca-interactive.js?v=1';
import {renderAgileInteractive} from '/assets/js/pmp-agile-interactive.js?v=1';
import {renderStakeholderInteractive} from '/assets/js/pmp-stakeholder-interactive.js?v=1';
import {renderContractInteractive} from '/assets/js/pmp-contract-interactive.js?v=1';
import {renderSensitivityInteractive} from '/assets/js/pmp-sensitivity-interactive.js?v=1';
import {renderEmvInteractive} from '/assets/js/pmp-emv-interactive.js?v=1';
import {renderPertInteractive} from '/assets/js/pmp-pert-interactive.js?v=1';
import {renderCpmInteractive} from '/assets/js/pmp-cpm-interactive.js?v=1';
import {renderEvmInteractive} from '/assets/js/pmp-evm-interactive.js?v=2';
import {renderEvmConcept} from '/assets/js/pmp-concept-evm.js?v=2';
import {renderMonteCarloConcept} from '/assets/js/pmp-concept-monte-carlo.js?v=1';
import { createAuthClient } from '/assets/js/assessment-auth-client.js';
const $=id=>document.getElementById(id),page=$('main').dataset.page,guest=page==='guest';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const requestedMock=new URLSearchParams(location.search).get('mock');
const mockNumber=page==='registered'&&['2','3'].includes(requestedMock)?Number(requestedMock):1;
const registeredRoute=(mode,language)=>{const u=new URL('/pmp-registered.html',location.origin);if(mockNumber>1)u.searchParams.set('mock',String(mockNumber));if(mode)u.searchParams.set('mode',mode);u.searchParams.set('lang',language);return u.pathname+u.search;};
const registeredAvailable=()=>mockNumber===1?catalog?.available||0:(libraryData()?.find(x=>x.number===mockNumber&&x.launch_supported)?.available||0);
let client,user,catalog,attempt,current,pos=1,busy=false,offset=0,guestAnswers={};
let reviewing=false;
let lastStatus='';const status=t=>{lastStatus=t;$('status').textContent=tr(t);};
const message=e=>({not_ready:tr("The full exam is not yet available."),not_available:tr("This sample is not published yet."),login_required:tr("Please sign in again."),not_found:tr("This attempt is unavailable.")}[e.message]||tr("Could not connect. Please try again."));
async function rpc(name,args={}){const {data,error}=await client.rpc(name,args);if(error)throw Error('connection');if(data?.error)throw Error(data.error);return data;}
function key(m){return 'pmp-mock-'+mockNumber+':'+user.id+':'+m;}
function remember(){if(!guest)try{localStorage.setItem(key(attempt.mode),JSON.stringify({id:attempt.id,pos}));}catch{}}
function recall(m){try{return JSON.parse(localStorage.getItem(key(m))||'null');}catch{return null;}}
async function session(action,args={}){attempt=await rpc(mockNumber===1?'pmp_mock_session':'pmp_mock'+mockNumber+'_session',{p_action:action,p_attempt:attempt?.id||null,...args});offset=Date.parse(attempt.server_now)-Date.now();return attempt;}
const desktopMap=window.matchMedia('(min-width:1000px)');
function mapOpen(open){const body=$('pmp-map-body');if(!body)return;body.hidden=!open;$('see-all').setAttribute('aria-expanded',String(open));$('see-all').textContent=open?choose('Hide question map','إخفاء خريطة الأسئلة'):choose('Show question map','عرض خريطة الأسئلة');$('test').classList.toggle('map-open',open);if(open&&attempt)nav();}
function answeredPosition(n){const v=attempt?.answers?.[n];return Number.isInteger(v)&&v>=0&&v<=3;}
function reviewPositions(){return Array.from({length:attempt?.total||0},(_,i)=>i+1).filter(answeredPosition);}
function reviewNeighbor(step){const list=reviewPositions();return step<0?list.filter(n=>n<pos).pop():list.find(n=>n>pos);}
function reviewHome(focus=true){reviewing=false;current=null;$('question').replaceChildren();$('feedback').replaceChildren();coachStop();view();if(focus)$('result').querySelector('h2')?.focus();}
function nav(){if($('pmp-map-body').hidden)return;$('navigator').replaceChildren();for(let i=1;i<=attempt.total;i++){const b=el('button',String(i));b.classList.toggle('answered',attempt.answers?.[i]!==undefined);b.classList.toggle('flagged',!!attempt.flags?.[i]);b.setAttribute('aria-current',String(i===pos));b.setAttribute('aria-label',(lang==='ar'?'السؤال ':'Question ')+i+(attempt.answers?.[i]!==undefined?(lang==='ar'?'، تمت الإجابة':', answered'):'')+(attempt.flags?.[i]?(lang==='ar'?'، محدد للمراجعة':', flagged'):''));const locked=attempt.finished&&!answeredPosition(i);b.disabled=busy||locked;b.classList.toggle('review-locked',locked);if(locked)b.setAttribute('aria-label',b.getAttribute('aria-label')+choose(', review locked — unanswered','، المراجعة محجوبة لعدم الإجابة'));b.onclick=()=>{if(!desktopMap.matches)mapOpen(false);go(i);};$('navigator').append(b);}}

/* Full-attempt analytics; no client-side reconstruction from individual feedback. */
const dashboardRegistry=[{"code":"D1","en":"People","ar":"الأفراد","weight":33,"tasks":[{"code":"D1-T01","en":"Shared vision","ar":"الرؤية المشتركة"},{"code":"D1-T02","en":"Conflict resolution","ar":"إدارة النزاع"},{"code":"D1-T03","en":"Team leadership","ar":"قيادة الفريق"},{"code":"D1-T04","en":"Stakeholder engagement","ar":"إشراك أصحاب المصلحة"},{"code":"D1-T05","en":"Expectation alignment","ar":"مواءمة التوقعات"},{"code":"D1-T06","en":"Expectation management","ar":"إدارة التوقعات"},{"code":"D1-T07","en":"Knowledge continuity","ar":"نقل المعرفة"},{"code":"D1-T08","en":"Project communication","ar":"التواصل في المشروع"}]},{"code":"D2","en":"Process","ar":"العمليات","weight":41,"tasks":[{"code":"D2-T01","en":"Integrated delivery planning","ar":"التخطيط المتكامل للتسليم"},{"code":"D2-T02","en":"Scope management","ar":"إدارة نطاق المشروع"},{"code":"D2-T03","en":"Value delivery","ar":"تسليم القيمة"},{"code":"D2-T04","en":"Resource management","ar":"إدارة الموارد"},{"code":"D2-T05","en":"Procurement management","ar":"إدارة المشتريات"},{"code":"D2-T06","en":"Financial management","ar":"الإدارة المالية"},{"code":"D2-T07","en":"Deliverable quality","ar":"جودة المخرجات"},{"code":"D2-T08","en":"Schedule management","ar":"إدارة الجدول الزمني"},{"code":"D2-T09","en":"Performance assessment","ar":"تقييم حالة المشروع"},{"code":"D2-T10","en":"Project closure","ar":"إغلاق المشروع"}]},{"code":"D3","en":"Business Environment","ar":"بيئة الأعمال","weight":26,"tasks":[{"code":"D3-T01","en":"Project governance","ar":"حوكمة المشروع"},{"code":"D3-T02","en":"Compliance management","ar":"إدارة الامتثال"},{"code":"D3-T03","en":"Change control","ar":"ضبط التغييرات"},{"code":"D3-T04","en":"Issue and impediment management","ar":"إدارة المعوقات والمشكلات"},{"code":"D3-T05","en":"Risk management","ar":"إدارة المخاطر"},{"code":"D3-T06","en":"Continuous improvement","ar":"التحسين المستمر"},{"code":"D3-T07","en":"Organizational change","ar":"التغيير المؤسسي"},{"code":"D3-T08","en":"External environment","ar":"بيئة الأعمال الخارجية"}]}];
const choose=(en,ar)=>lang==='ar'?ar:en;
function validAnswerCount(a){return Array.from({length:a.total},(_,i)=>a.answers?.[i+1]).filter(v=>Number.isInteger(v)&&v>=0&&v<=3).length;}
function hasDashboard(a){return !guest&&a.finished===true&&a.total===180&&validAnswerCount(a)===180&&a.dashboard?.total===180&&Number.isInteger(a.dashboard.correct)&&Array.isArray(a.dashboard.breakdown);}
function drawDashboard(a){
 const d=a.dashboard,root=el('section',undefined,'pmp-dashboard');root.setAttribute('aria-label',choose('Personal performance analysis','تحليل الأداء الشخصي'));
 root.append(el('h2',choose('Personal performance analysis','تحليل الأداء الشخصي')),el('p',choose('All 180 questions completed. Your results reflect this attempt only.','أكملت الإجابة عن الأسئلة الـ180. تعكس النتائج أداءك في هذه المحاولة فقط.')));
 const metrics=el('div',undefined,'pmp-dashboard-metrics');
 for(const [value,label] of [[Math.round(d.correct/180*100)+'%',choose('Overall accuracy','نسبة الإجابات الصحيحة')],[d.correct+' / 180',choose('Correct answers','الإجابات الصحيحة')],[String(180-d.correct),choose('Incorrect answers','الإجابات غير الصحيحة')]]){const m=el('div',undefined,'pmp-dashboard-metric');m.append(el('strong',value),el('span',label));metrics.append(m);}
 root.append(metrics,el('p',choose('This is a practice score, not an official PMI pass mark or prediction.','هذه نتيجة تدريبية، وليست درجة نجاح رسمية من معهد إدارة المشاريع أو توقعًا لاجتياز الاختبار.'),'muted'));
 const rows=d.breakdown.filter(r=>Number.isInteger(r.total)&&r.total>0&&Number.isInteger(r.correct)&&r.correct>=0&&r.correct<=r.total);
 const rate=(r)=>Math.round(r.correct/r.total*100);
 const missed=r=>r.total-r.correct;
 const metric=(label,r)=>{const box=el('div',undefined,'pmp-dashboard-row'),line=el('div',undefined,'pmp-dashboard-row-head');line.append(el('strong',label));if(!r){line.append(el('span',choose('Not assessed','لم يُقيَّم'),'muted'));box.append(line);return box;}line.append(el('span',r.correct+' / '+r.total+' · '+rate(r)+'%'));box.append(line);const bar=el('progress');bar.max=r.total;bar.value=r.correct;bar.setAttribute('aria-label',label);box.append(bar);if(r.total<5)box.append(el('p',choose('Limited evidence: fewer than 5 questions','أدلة محدودة: أقل من 5 أسئلة'),'muted'));return box;};
 root.append(el('h3',choose('Where to focus first','أين تركز أولًا؟')));
 const priority=rows.filter(r=>r.level==='task'&&r.total>=5&&missed(r)>0).sort((x,y)=>missed(y)-missed(x)||rate(x)-rate(y)||x.code.localeCompare(y.code)).slice(0,3);
 if(priority.length){const ol=el('ol');for(const r of priority)ol.append(el('li',(r[lang]||r.en||r.code)+' — '+missed(r)+' '+choose('incorrect; review this task','إجابات غير صحيحة؛ راجع هذه المهمة')));root.append(ol);}else root.append(el('p',choose('No task meets the priority rule (at least five questions and an incorrect answer). Review individual missed topics below.','لا توجد مهمة تستوفي معيار الأولوية (خمسة أسئلة على الأقل وإجابة غير صحيحة). راجع الموضوعات التي أخطأت فيها أدناه.')));
 root.append(el('p',choose('Priorities use the number of missed questions, then accuracy. Five questions is a platform reporting rule, not a PMI standard.','تُرتب الأولويات حسب عدد الأخطاء ثم نسبة الإجابات الصحيحة. حد الخمسة أسئلة قاعدة عرض للمنصة وليس معيارًا من المعهد.'),'muted'),el('h3',choose('Performance by domain and task','الأداء حسب المجال والمهمة')));
 for(const domain of dashboardRegistry){
  const card=el('section',undefined,'pmp-dashboard-domain'),label=domain[lang],dr=rows.find(r=>r.level==='domain'&&r.code===domain.code);
  card.append(el('h4',label),el('p',choose('Official blueprint weight: ','وزن المجال في المخطط الرسمي: ')+domain.weight+'%','muted'),metric(label,dr));
  const details=el('details'),sum=el('summary',choose('View tasks and detailed learning areas','عرض المهام والمهارات والموضوعات'));details.append(sum);
  for(const task of domain.tasks){
   const trr=rows.find(r=>r.level==='task'&&r.code===task.code&&r.domain_code===domain.code);
   const tbox=el('section',undefined,'pmp-dashboard-task');tbox.append(metric(task[lang],trr));
   if(trr){
    const children=el('div',undefined,'pmp-dashboard-children');
    for(const [level,heading] of [['enabler',choose('Directly assessed skills','المهارات التي قُيّمت مباشرة')],['topic',choose('Learning topics','الموضوعات التعليمية')]]){
     const rs=rows.filter(r=>r.level===level&&r.parent===task.code&&r.domain_code===domain.code).sort((x,y)=>missed(y)-missed(x)||x.code.localeCompare(y.code));
     children.append(el('h5',heading));if(!rs.length)children.append(el('p',choose('Not directly assessed','لم تُقيَّم مباشرة'),'muted'));else for(const r of rs)children.append(metric(r[lang]||r.en||r.code,r));
    }tbox.append(children);
   }details.append(tbox);
  }card.append(details);root.append(card);
 }
 root.append(el('p',choose('Tasks classified: ','الأسئلة المصنفة حسب المهام: ')+d.classified_tasks+' / 180. '+choose('Unassessed tasks are not weaknesses. Only directly matched skills count in skill results; small samples are not mastery judgments.','المهام التي لم تُقيَّم لا تُعد نقاط ضعف. لا تدخل المهارات المرتبطة بصورة غير مباشرة في نتائج المهارات، ولا تكفي العينات الصغيرة للحكم على الإتقان.'),'muted'));
 return root;
}

/* Only server-verified totals from the owned active practice attempt.
 * Do not infer wrong answers from missing feedback or reveal active exam results. */
function practiceMapCounts(answered,ended){
 const box=$('pmp-practice-counts');if(!box)return;
 const show=!guest&&attempt.mode==='practice'&&!ended;
 box.hidden=!show;
 const s=show?attempt.practice_summary:null;
 const valid=!!s&&s.answered===answered&&Number.isInteger(s.correct)&&Number.isInteger(s.incorrect)&&s.correct>=0&&s.incorrect>=0&&s.correct+s.incorrect===answered;
 $('pmp-count-correct').textContent=show&&(valid||answered===0)?String(valid?s.correct:0):'—';
 $('pmp-count-incorrect').textContent=show&&(valid||answered===0)?String(valid?s.incorrect:0):'—';
 $('pmp-count-correct-label').textContent=choose('Correct','إجابات صحيحة');
 $('pmp-count-incorrect-label').textContent=choose('Incorrect','إجابات خاطئة');
 const measured=show&&valid&&answered>0;
 // Compare exact ratios before formatting; the denominator is answered, not the full exam.
 const band=!measured?'none':s.correct*100<70*answered?'low':s.correct*100<80*answered?'medium':'high';
 box.dataset.readiness=band;
 const pct=n=>((n/answered*100).toFixed(1).replace(/\.0$/,''))+'%';
 $('pmp-pct-correct').textContent=measured?'('+pct(s.correct)+')':'—';
 $('pmp-pct-incorrect').textContent=measured?'('+pct(s.incorrect)+')':'—';
 $('pmp-practice-readiness').textContent=band==='high'?choose('Ready range · 80–100%','نطاق الجاهزية · 80–100%'):band==='medium'?choose('Almost ready · 70–<80%','قريب من الجاهزية · 70–أقل من 80%'):band==='low'?choose('Needs improvement · below 70%','يحتاج إلى تحسين · أقل من 70%'):choose('No accuracy score yet','لا توجد نسبة أداء بعد');
 $('pmp-practice-basis').textContent=choose('Based on answered questions only. Practice guide, not an official passing score.','تُحسب من الأسئلة المجاب عنها فقط. مؤشر تدريبي وليس درجة النجاح الرسمية.');

}
function view(){
 if(!attempt)return;
 const answered=validAnswerCount(attempt),ended=!!attempt.finished,locked=attempt.total-answered;
 $('counter').textContent=answered+(lang==='ar'?' إجابة':' answered')+choose(' of ',' من ')+attempt.total;
 $('pmp-progress-pct').textContent=(answered===attempt.total?'100':(answered/attempt.total*100).toFixed(1).replace(/\.0$/,''))+'%';
 $('pmp-count-answered').textContent=answered;$('pmp-count-left').textContent=locked;$('pmp-count-flagged').textContent=Object.values(attempt.flags||{}).filter(Boolean).length;
 practiceMapCounts(answered,ended);
 $('pmp-time-block').hidden=guest||attempt.mode!=='exam'||ended||!attempt.deadline;
 $('progress').max=attempt.total;$('progress').value=answered;$('mode-label').textContent=ended?choose('Review mode','وضع المراجعة'):guest?tr("Free sample"):attempt.mode==='exam'?tr("Exam Mode"):tr("Practice Mode");
 $('finish').hidden=guest||ended;$('flag').hidden=guest||ended;$('flag').setAttribute('aria-pressed',String(!!attempt.flags?.[pos]));$('flag').textContent=attempt.flags?.[pos]?tr("Flagged — remove flag"):tr("Flag for review");
 $('back').disabled=busy||(ended?reviewNeighbor(-1)==null:pos<=1);$('next').disabled=busy||(ended?reviewNeighbor(1)==null:pos>=attempt.total);
 $('next').textContent=ended?choose('Next answered question →','السؤال المجاب عنه التالي ←'):attempt.answers?.[pos]!==undefined?tr("Next →"):tr("Skip →");
 $('finish').disabled=busy;$('flag').disabled=busy;
 $('test').classList.toggle('pmp-review-home',ended&&!reviewing);
 $('test').classList.toggle('pmp-review-active',ended&&reviewing);
 $('result').hidden=!ended||reviewing;
 if(ended&&!reviewing){
  const result=$('result');result.replaceChildren();const title=el('h2',choose('Post-Exam Review Center','مركز مراجعة الاختبار'));title.tabIndex=-1;
  result.append(title,el('p',choose('Attempt ended. Review only the questions you answered.','انتهت المحاولة. يمكنك مراجعة الأسئلة التي أجبت عنها فقط.')));
  const summary=attempt.review_summary,grid=el('div',undefined,'pmp-review-grid');
  const values=[[answered,choose('Answered','تمت الإجابة')],[locked,choose('Unanswered · locked','دون إجابة · محجوبة')]];
  if(summary&&summary.answered===answered&&Number.isInteger(summary.correct)&&Number.isInteger(summary.incorrect)&&summary.correct+summary.incorrect===answered){values.push([summary.correct,choose('Correct answers','الإجابات الصحيحة')],[summary.incorrect,choose('Incorrect answers','الإجابات غير الصحيحة')]);}
  for(const [v,label] of values){const cell=el('div',undefined,'pmp-review-metric');cell.append(el('strong',String(v)),el('span',label));grid.append(cell);}
  result.append(grid,el('p',answered+' / '+attempt.total+' · '+choose('Completion','نسبة الإكمال')+' '+(answered/attempt.total*100).toFixed(1)+'%'));
  const options=el('div',undefined,'pmp-review-options'),review=el('button',choose('Review answered questions','مراجعة الأسئلة المجاب عنها'));review.id='review-start';review.disabled=busy||!answered;review.onclick=()=>go(reviewPositions()[0]);
  options.append(review,el('p',choose('Unanswered questions stay locked in this attempt. Start a new attempt to answer them.','تبقى الأسئلة غير المجاب عنها محجوبة في هذه المحاولة. ابدأ محاولة جديدة للإجابة عنها.')));
  const b=el('button',tr("Start a new attempt"),'secondary');b.id='review-new';b.disabled=busy;b.onclick=()=>{const m=attempt.mode;reviewing=false;attempt=null;current=null;pos=1;start(m,false);};options.append(b);result.append(options);
  if(hasDashboard(attempt))result.append(drawDashboard(attempt));else result.append(el('h3',choose('Readiness analysis','تحليل الجاهزية')),el('p',choose('A complete performance analysis requires all 180 answers in one finished attempt. Partial results are not a readiness assessment.','يتطلب تحليل الأداء الشامل الإجابة عن جميع الأسئلة الـ180 في محاولة واحدة مكتملة. ولا تمثل نتائج المحاولة الجزئية تقييمًا للجاهزية.')));
 }else $('result').replaceChildren();
 let home=$('review-home');if(!home){home=el('button',choose('Return to review center','العودة إلى مركز المراجعة'),'secondary');home.id='review-home';home.type='button';home.onclick=()=>reviewHome();$('question-number').parentElement.before(home);}
 home.hidden=!ended||!reviewing;home.disabled=busy;home.textContent=choose('Return to review center','العودة إلى مركز المراجعة');
 nav();
}

/* Optional visual explanation: only called inside the permitted reveal branch.
   Accept a fixed data-only template, never HTML/SVG supplied by a question. */
function renderVisual(v){
 if(!v||v.kind!=='fishbone-scatter-v1')return null;
 const keys=['title','intro','causeTitle','effect','causeCaption','scatterTitle','xLabel','yLabel','scatterCaption','takeaway','sampleLabel'];
 if(!keys.every(k=>typeof v[k]==='string'&&v[k].trim()&&v[k].length<=600)||!Array.isArray(v.causes)||v.causes.length!==4||!v.causes.every(t=>typeof t==='string'&&t.length>0&&t.length<=55))return null;
 const ns='http://www.w3.org/2000/svg',rtl=lang==='ar';
 const shape=(tag,attrs={},value)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,a])=>n.setAttribute(k,String(a)));if(value!==undefined)n.textContent=value;return n;};
 const canvas=(label,height)=>{const s=shape('svg',{viewBox:'0 0 360 '+height,role:'img','aria-label':label,focusable:'false',direction:'ltr'});return s;};
 const label=(x,y,t,size=15)=>shape('text',{x,y,'font-size':size,'text-anchor':'middle',fill:'currentColor',direction:rtl?'rtl':'ltr','unicode-bidi':'plaintext'},t);
 const line=(x1,y1,x2,y2)=>shape('line',{x1,y1,x2,y2,stroke:'#64748b','stroke-width':2,'stroke-linecap':'round'});
 const block=el('section',undefined,'learning-section pmp-visual');block.append(el('h3',v.title),el('p',v.intro));
 const grid=el('div',undefined,'pmp-visual-grid');
 const cause=el('figure',undefined,'pmp-visual-card');cause.append(el('h4',v.causeTitle));
 const fish=canvas(v.causeTitle+': '+v.causes.join(' / ')+' — '+v.effect,180),mx=x=>rtl?360-x:x;
 fish.append(line(mx(22),90,mx(244),90));
 for(const [i,x,y,end] of [[0,45,35,100],[1,154,35,209],[2,45,145,100],[3,154,145,209]]){
  fish.append(line(mx(x),y<90?y+12:y-12,mx(end),90),label(mx(x+13),y,v.causes[i],14));
 }
 fish.append(shape('path',{d:'M'+mx(233)+' 84 L'+mx(244)+' 90 L'+mx(233)+' 96',stroke:'#64748b','stroke-width':2,fill:'none'}));
 fish.append(shape('rect',{x:rtl?6:246,y:67,width:108,height:46,rx:8,fill:'#e9eff5',stroke:'#94a6b8'}),label(mx(300),95,v.effect,14));
 cause.append(fish,el('figcaption',v.causeCaption));
 const scatter=el('figure',undefined,'pmp-visual-card');scatter.append(el('h4',v.scatterTitle));
 const plot=canvas(v.scatterTitle+': '+v.xLabel+' / '+v.yLabel+' — '+v.sampleLabel,218);
 for(const y of [40,75,110,145])plot.append(shape('line',{x1:49,y1:y,x2:335,y2:y,stroke:'#dce4ed','stroke-width':1}));
 plot.append(line(49,20,49,173),line(49,173,337,173));
 for(const [x,y] of [[68,153],[85,141],[103,150],[125,117],[144,129],[165,102],[185,109],[209,78],[231,88],[251,56],[275,68],[296,36],[319,25]])plot.append(shape('circle',{cx:x,cy:y,r:4.8,fill:'#237b56'}));
 plot.append(label(190,200,v.xLabel,14));
 const ylabel=label(17,97,v.yLabel,13);ylabel.setAttribute('transform','rotate(-90 17 97)');plot.append(ylabel);
 scatter.append(plot,el('p',v.sampleLabel,'muted pmp-visual-note'),el('figcaption',v.scatterCaption));
 grid.append(cause,scatter);block.append(grid,el('p',v.takeaway,'pmp-visual-takeaway'));return block;
}

/* Case studies use the existing bilingual question payload. Only the heading,
 * shared scenario and prompt are parsed; no key or feedback is read here. */
function parseCaseQuestion(text,language){
 if(typeof text!=='string')return null;
 const blocks=text.replace(/\r\n/g,'\n').split(/\n[ \t]*\n/);
 const header=blocks.shift()?.trim()||'';
 const match=(language==='ar'?/^دراسة الحالة ([1-9]\d{0,2}) — السؤال ([1-9]\d{0,2}) من ([1-9]\d{0,2})$/:/^Case Study ([1-9]\d{0,2}) — Question ([1-9]\d{0,2}) of ([1-9]\d{0,2})$/).exec(header);
 if(!match||blocks.length<2)return null;
 const [id,number,total]=match.slice(1).map(Number),prompt=blocks.pop().trim(),scenario=blocks.join('\n\n').trim();
 if(total<2||number>total||!scenario||!prompt)return null;
 return {id,number,total,scenario,prompt};
}
function caseForQuestion(original,translated){
 const en=parseCaseQuestion(original?.question,'en'),ar=parseCaseQuestion(original?.ar?.question,'ar');
 if(!en||!ar||en.id!==ar.id||en.number!==ar.number||en.total!==ar.total)return null;
 return translated?ar:en;
}
function renderCaseStudy(c){
 const section=el('section',undefined,'pmp-case-study');
 const title=el('h2',choose('Case Study '+c.id,'دراسة الحالة '+c.id));
 title.id='pmp-case-title';section.setAttribute('aria-labelledby',title.id);
 const meta=el('p',choose('Question '+c.number+' of '+c.total+' in this case','السؤال '+c.number+' من '+c.total+' في هذه الحالة'),'pmp-case-progress');
 const details=el('details',undefined,'pmp-case-context');details.open=true;
 details.append(el('summary',choose('Shared scenario','السيناريو المشترك')));
 for(const paragraph of c.scenario.split(/\n[ \t]*\n/))details.append(el('p',paragraph,'pmp-case-paragraph'));
 section.append(title,meta,details);
 return section;
}


/* Smart Time Coach: optional, practice-only, browser-local. No answer keys or
 * question text are persisted; no new RPC or change to exam scoring/deadline. */
const coach={owner:null,id:null,mode:'off',seconds:80,visible:true,alert:true,retain:false,paused:false,history:[],entries:new Map(),started:null,error:false};
const modes=['off','awareness','challenge','adaptive','case'],limits=[60,80,90,120];
const coachKey=()=> 'pmp-time-coach-v1:'+(mockNumber>1?'mock'+mockNumber+':':'')+coach.owner;
const coachAvailable=()=>!guest&&page==='registered'&&!!user&&attempt?.mode==='practice';
function coachPersist(){
 if(!coach.owner||!coach.retain)return;
 try{localStorage.setItem(coachKey(),JSON.stringify({v:1,mode:coach.mode,seconds:coach.seconds,visible:coach.visible,alert:coach.alert,history:coach.history.slice(-1440)}));coach.error=false;}catch{coach.error=true;}
}
function coachLoad(){
 if(!user||coach.owner===user.id)return;
 coachStop();Object.assign(coach,{owner:user.id,id:null,mode:'off',seconds:80,visible:true,alert:true,retain:false,paused:false,history:[],entries:new Map(),error:false});
 try{const raw=localStorage.getItem(coachKey());if(!raw||raw.length>400000)return;const s=JSON.parse(raw);if(s?.v!==1||!Array.isArray(s.history))return;
 coach.mode=modes.includes(s.mode)?s.mode:'off';coach.seconds=limits.includes(s.seconds)?s.seconds:80;coach.visible=s.visible!==false;coach.alert=s.alert!==false;coach.retain=true;
 coach.history=s.history.slice(-1440).filter(x=>x&&typeof x.attempt==='string'&&x.attempt.length<=80&&Number.isInteger(x.position)&&x.position>=1&&x.position<=180&&Number.isFinite(x.sec)&&x.sec>=0&&x.sec<=3600&&Number.isFinite(x.target)&&x.target>=30&&x.target<=240&&typeof x.correct==='boolean').map(x=>({attempt:x.attempt,position:x.position,sec:x.sec,target:x.target,correct:x.correct}));}catch{coach.error=true;}
}
function coachRemove(){coach.retain=false;try{localStorage.removeItem(coachKey());coach.error=false;}catch{coach.error=true;}}
function coachStop(){if(coach.started){const {e,at}=coach.started;e.ms=Math.min(3600000,e.ms+Math.max(0,performance.now()-at));coach.started=null;}}
function coachElapsed(e){return Math.min(3600,(e.ms+(coach.started?.e===e?Math.max(0,performance.now()-coach.started.at):0))/1000);}
function coachBase(){
 if(coach.mode==='challenge')return coach.seconds;
 if(coach.mode!=='adaptive')return 80;
 const recent=coach.history.slice(-60),good=recent.filter(x=>x.correct).map(x=>x.sec).sort((a,b)=>a-b);
 if(good.length<5)return 80;
 const median=(good[Math.floor((good.length-1)/2)]+good[Math.ceil((good.length-1)/2)])/2;
 return Math.min(150,Math.max(good.length/recent.length<.7?100:45,Math.round(median*1.15/5)*5));
}
function coachSync(){
 if(!coachAvailable()||coach.mode==='off'||busy||coach.paused||document.hidden||!current?.question||attempt.finished||Number.isInteger(current.correct_index)||attempt.answers?.[pos]!==undefined){coachStop();coachTick();return;}
 if(coach.id!==attempt.id){coachStop();coach.id=attempt.id;coach.entries.clear();}
 let e=coach.entries.get(pos);
 if(!e&&!coach.history.some(x=>x.attempt===attempt.id&&x.position===pos)){
 const c=caseForQuestion(current,false),group=c&&coach.mode==='case',extra=coach.mode==='adaptive'&&!c&&current.question.trim().split(/\s+/).length>110?15:0;
 e={ms:0,target:group?80+40/c.total:coachBase()+extra,group:group?c.id:null,budget:group?80*c.total+40:null,recorded:false};coach.entries.set(pos,e);
 }
 if(e&&!e.recorded&&!coach.started)coach.started={e,at:performance.now()};
 coachTick();
}
function coachRecord(q){
 coachStop();if(!coachAvailable()||coach.mode==='off'||!Number.isInteger(q?.correct_index)||!Number.isInteger(q.selected))return;
 const e=coach.entries.get(pos);if(!e||e.recorded||coach.history.some(x=>x.attempt===attempt.id&&x.position===pos))return;
 e.recorded=true;coach.history.push({attempt:attempt.id,position:pos,sec:Math.round(coachElapsed(e)*10)/10,target:e.target,correct:q.selected===q.correct_index});
 coach.history=coach.history.slice(-1440);coachPersist();
}
function coachFormat(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function coachTick(){
 const panel=$('pmp-coach'),clock=$('coach-clock'),notice=$('coach-notice');if(!panel||panel.hidden||!clock||!notice)return;
 const e=coach.entries.get(pos);let sec=e?coachElapsed(e):0,target=e?.target||coachBase();
 if(e?.group!=null){sec=[...coach.entries.values()].filter(x=>x.group===e.group).reduce((n,x)=>n+coachElapsed(x),0);target=e.budget;}
 const timed=coach.mode!=='off'&&!!e,hasTarget=coach.mode!=='awareness';
 clock.hidden=!timed||!coach.visible;
 if(timed)clock.textContent=hasTarget?coachFormat(Math.max(0,target-sec))+' / '+coachFormat(target):coachFormat(sec);
 const msg=coach.paused?choose('Timing paused.','التوقيت متوقف مؤقتًا.'):!timed?'':hasTarget&&coach.alert&&sec>=target?choose('Target reached. Continue; no score penalty.','بلغت الوقت المستهدف. تابع دون خصم من الدرجة.'):e?.group!=null?choose('Shared case budget, including scenario reading.','ميزانية مشتركة للحالة تشمل قراءة السيناريو.'):hasTarget?choose('Remaining / target.','المتبقي / المستهدف.'):choose('Elapsed visible question time.','وقت عرض السؤال المستغرق.');
 if(notice.textContent!==msg)notice.textContent=msg;
}
function coachStats(panel){
 const rows=coach.history.filter(x=>x.attempt===attempt.id),n=rows.length,box=el('section',undefined,'pmp-coach-analysis');box.append(el('h3',choose('Time and accuracy','الوقت ودقة الإجابات')));
 if(!n){box.append(el('p',choose('Timed answers appear here after submission.','تظهر الإجابات المقيسة زمنيًا هنا بعد اعتمادها.')));panel.append(box);return;}
 const good=rows.filter(x=>x.correct).length,mean=rows.reduce((s,x)=>s+x.sec,0)/n;
 const counts=[rows.filter(x=>x.correct&&x.sec<=x.target).length,rows.filter(x=>x.correct&&x.sec>x.target).length,rows.filter(x=>!x.correct&&x.sec<=x.target).length,rows.filter(x=>!x.correct&&x.sec>x.target).length];
 const grid=values=>{const g=el('div',undefined,'pmp-coach-grid');for(const [v,label] of values){const cell=el('div',undefined,'pmp-coach-metric');cell.append(el('strong',String(v)),el('span',label));g.append(cell);}return g;};
 box.append(grid([[good+'/'+n,choose('Correct timed answers','الإجابات الصحيحة المقيسة')],[Math.round(mean)+' '+choose('s','ث'),choose('Average answer time','متوسط زمن الإجابة')],[counts[0]+'/'+n,choose('Correct within target','صحيحة ضمن الوقت المستهدف')]]),el('h4',choose('Accuracy–speed matrix','مصفوفة الدقة والسرعة')),grid(counts.map((v,i)=>[v,[choose('Correct · within target','صحيحة ضمن الوقت'),choose('Correct · beyond target','صحيحة بعد الوقت'),choose('Incorrect · within target','غير صحيحة ضمن الوقت'),choose('Incorrect · beyond target','غير صحيحة بعد الوقت')][i]])));
 if(n<5)box.append(el('p',choose('At least five timed answers are needed for a coaching estimate.','يلزم خمس إجابات مقيسة زمنيًا على الأقل لتقديم تقدير تدريبي.')));
 else{
  const advice=good/n<.7?choose('Prioritize accuracy; review explanations before trying to answer faster.','أعطِ الأولوية للدقة وراجع التفسيرات قبل محاولة زيادة السرعة.'):counts[1]>counts[0]?choose('Practice identifying the decision required before evaluating alternatives.','تدرّب على تحديد القرار المطلوب قبل تقييم البدائل.'):counts[2]>counts[3]&&counts[2]>0?choose('Before submitting, check the constraint and strongest alternative.','قبل الاعتماد، تحقق من القيد وأقوى بديل.'):choose('Keep a steady pace without sacrificing careful reasoning.','حافظ على وتيرة ثابتة دون التضحية بالتحليل المتأني.');
  box.append(el('p',advice));const remaining=Math.max(0,attempt.total-validAnswerCount(attempt)),forecast=remaining*mean,benchmark=remaining*80;
  if(remaining&&!attempt.finished)box.append(el('h4',choose('Estimated remaining active practice time','تقدير وقت التدريب النشط المتبقي')),el('p',coachFormat(forecast)+' '+choose('minutes:seconds','دقيقة:ثانية')+' · '+remaining+' '+choose('unanswered','سؤالًا دون إجابة')),el('p',choose('Against an 80-second planning benchmark per remaining question: ','مقارنة بمرجع تخطيطي قدره 80 ثانية لكل سؤال متبقٍ: ')+(forecast<=benchmark?choose('estimated margin ','هامش تقديري '):choose('estimated extra time ','وقت إضافي تقديري '))+coachFormat(Math.abs(benchmark-forecast))));
 }
 box.append(el('p',choose('Based on timed answers on this device; not a mastery diagnosis or PMI pass prediction. Excludes feedback, hidden-tab time and network waits. Case allocations and the 80-second reference are planning estimates.','يستند التحليل إلى الإجابات المقيسة على هذا الجهاز، ولا يشخّص الإتقان أو يتنبأ بالنجاح في اختبار المعهد. لا يشمل قراءة التفسيرات أو وقت إخفاء الصفحة أو انتظار الاتصال. مخصصات الحالات ومرجع الثمانين ثانية تقديرات تخطيطية.'),'muted'));
 const past=coach.history.filter(x=>x.attempt!==attempt.id);
 if(past.length){const last=past[past.length-1].attempt,prior=past.filter(x=>x.attempt===last);box.append(el('p',choose('Previous recorded attempt: ','المحاولة المسجلة السابقة: ')+prior.filter(x=>x.correct).length+'/'+prior.length+' · '+Math.round(prior.reduce((s,x)=>s+x.sec,0)/prior.length)+' '+choose('s average','ثانية في المتوسط'),'muted'));}
 panel.append(box);
}
function coachResetPending(){coachStop();for(const [p,e] of coach.entries)if(!e.recorded)coach.entries.delete(p);}
function coachRender(){
 let panel=$('pmp-coach');if(!coachAvailable()){coachStop();if(panel)panel.hidden=true;return;}
 if(coach.id!==attempt.id){coachStop();coach.id=attempt.id;coach.entries.clear();coach.paused=false;}
 if(!panel){panel=el('section',undefined,'pmp-coach');panel.id='pmp-coach';$('question-number').parentElement.before(panel);}
 const open=panel.querySelector('details')?.open;panel.hidden=false;panel.replaceChildren();
 const settings=el('details');settings.open=open??false;settings.append(el('summary',choose('Smart Time Coach (optional)','المدرّب الذكي لإدارة الوقت (اختياري)')),el('p',choose('Practice only. Timing never changes your score or submits an answer.','في التدريب فقط. لا يغيّر التوقيت درجتك ولا يعتمد إجابة تلقائيًا.')));
 const select=el('select');select.id='coach-mode';select.setAttribute('aria-label',choose('Timing mode','نمط التوقيت'));
 for(const [i,label] of [choose('Learning without timing','التعلم دون توقيت'),choose('Time awareness','الوعي بالوقت'),choose('Custom time challenge','تحدي الوقت المخصص'),choose('Adaptive time coach','المدرّب الزمني التكيفي'),choose('Shared case timing','توقيت مشترك لدراسة الحالة')].entries()){const opt=el('option',label);opt.value=modes[i];select.append(opt);}
 select.value=coach.mode;select.onchange=()=>{coachResetPending();coach.mode=select.value;coach.paused=false;coachPersist();coachRender();coachSync();};settings.append(select);
 if(coach.mode==='challenge'){const target=el('select');target.id='coach-target';target.setAttribute('aria-label',choose('Target seconds','الثواني المستهدفة'));for(const s of limits){const o=el('option',s+' '+choose('seconds','ثانية'));o.value=String(s);target.append(o);}target.value=String(coach.seconds);target.onchange=()=>{coachResetPending();coach.seconds=Number(target.value);coachPersist();coachRender();coachSync();};settings.append(target);}
 const check=(id,label,value,onChange)=>{const l=el('label',undefined,'pmp-coach-check'),input=el('input');input.id=id;input.type='checkbox';input.checked=value;input.onchange=()=>onChange(input.checked);l.append(input,el('span',label));return l;};
 settings.append(check('coach-visible',choose('Show timer','إظهار العدّاد'),coach.visible,v=>{coach.visible=v;coachPersist();coachTick();}),check('coach-alert',choose('Notify at target','التنبيه عند بلوغ الوقت المستهدف'),coach.alert,v=>{coach.alert=v;coachPersist();coachTick();}),check('coach-retain',choose('Remember timing history on this browser (optional)','حفظ سجل التوقيت في هذا المتصفح (اختياري)'),coach.retain,v=>{if(v){coach.retain=true;coachPersist();}else coachRemove();coachRender();}));
 const clear=el('button',choose('Clear timing history','مسح سجل التوقيت'),'secondary');clear.type='button';clear.id='coach-clear';clear.onclick=()=>{if(confirm(choose('Clear timing data on this browser? Test answers are not affected.','هل تريد مسح بيانات التوقيت من هذا المتصفح؟ لن تتأثر إجابات الاختبار.'))){coachStop();coach.history=[];coach.entries.clear();coachRemove();coachRender();coachSync();}};
 settings.append(clear,el('p',choose('History is stored locally only if you opt in; not synced across devices. Other people with access to this browser profile may access it. Clear it on shared devices. Changing timing mode resets unfinished timing; reload does not restore unfinished intervals.','لا يُحفظ السجل محليًا إلا بموافقتك، ولا يتزامن بين الأجهزة. قد يصل إليه من يستخدم ملف المتصفح نفسه؛ امسحه على الأجهزة المشتركة. يؤدي تغيير نمط التوقيت إلى إعادة قياس الأسئلة غير المكتملة، ولا تستعيد إعادة التحميل الفترات غير المكتملة.'),'muted'));
 if(coach.error)settings.append(el('p',choose('Browser storage is unavailable; history may not be saved or cleared.','التخزين في المتصفح غير متاح؛ قد يتعذر حفظ السجل أو مسحه.'),'muted'));
 panel.append(settings);
 if(coach.mode!=='off'){const line=el('div',undefined,'pmp-coach-clockline'),clock=el('span');clock.id='coach-clock';clock.setAttribute('role','timer');clock.setAttribute('dir','ltr');clock.setAttribute('aria-label',choose('Training time','الوقت التدريبي'));
 const pause=el('button',coach.paused?choose('Resume timing','استئناف التوقيت'):choose('Pause timing','إيقاف التوقيت مؤقتًا'),'secondary');pause.type='button';pause.id='coach-pause';pause.disabled=!!attempt.finished||Number.isInteger(current?.correct_index);pause.onclick=()=>{coachStop();coach.paused=!coach.paused;coachRender();coachSync();};line.append(clock,pause);panel.append(line);
 const notice=el('p');notice.id='coach-notice';notice.setAttribute('role','status');panel.append(notice);
 if(coach.mode==='adaptive')panel.append(el('p',choose('Adaptive targets use at least five recent correct timed answers, bounded estimates and a long-prompt allowance, not a measured difficulty score.','تستند الأوقات التكيفية إلى خمس إجابات صحيحة مقيسة حديثًا على الأقل، ضمن حدود تقديرية مع وقت إضافي للنص الطويل؛ وليست قياسًا لصعوبة السؤال.'),'muted'));
 coachStats(panel);}
 coachTick();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)coachStop();else coachSync();});
window.addEventListener('pagehide',coachStop);
setInterval(coachTick,250);

function render(q,focus=false){
 coachStop();
 if(attempt.finished&&(!reviewing||!answeredPosition(pos)||q?.review_locked)){reviewHome(false);return;}
 current=q;const original=q;const translated=lang==='ar'&&q?.ar?.question&&Array.isArray(q.ar.options);if(translated)q={...q,...q.ar};view();$('question-number').textContent=(lang==='ar'?'السؤال ':'Question ')+pos;$('question').replaceChildren();$('feedback').replaceChildren();if(!q?.question)return;if(lang==='ar'&&!translated)$('feedback').append(el('p','الترجمة غير متاحة لهذا السؤال؛ يُعرض النص الإنجليزي.','muted'));
 const caseItem=caseForQuestion(original,translated);if(caseItem)$('question').append(renderCaseStudy(caseItem));
  const revealed=Number.isInteger(q.correct_index)&&(!attempt.finished||answeredPosition(pos)),form=el('form'),fs=el('fieldset');fs.append(el('legend',caseItem?caseItem.prompt:q.question));
 q.options.forEach((t,i)=>{const l=el('label',undefined,'choice'),r=el('input');r.type='radio';r.name='answer';r.value=String(i);r.required=true;r.checked=q.selected===i;r.disabled=busy||!!attempt.finished||revealed;const body=el('span',undefined,'option-body');if(revealed&&i===q.correct_index){l.classList.add('option-correct');body.append(el('strong',q.selected===i?tr("Correct — well done!"):tr("Correct answer"),'option-label'));}else if(revealed&&q.selected===i){l.classList.add('option-wrong');body.append(el('strong',tr("Your choice — keep learning"),'option-label'));}const line=el('span',undefined,'option-line');if(revealed&&i===q.correct_index){const star=el('span','★','answer-star');star.setAttribute('aria-hidden','true');line.append(star);}line.append(el('span',letter(i)+'. '+t));body.append(line);l.append(r,body);fs.append(l);if(!guest&&attempt.mode==='exam')r.onchange=()=>save(i);});
 form.append(fs);if((guest||attempt.mode==='practice')&&!attempt.finished&&!revealed){const b=el('button',tr("Submit answer"));b.type='submit';b.disabled=busy;form.append(b);}form.onsubmit=e=>{e.preventDefault();const r=form.querySelector('input:checked');if(r)save(Number(r.value));};$('question').append(form);
 if(revealed){
 const f=$('feedback'),correct=q.selected===q.correct_index,fb=q.feedback||{},summary=el('section',undefined,'answer-summary '+(correct?'answer-success':'answer-coaching'));summary.setAttribute('role','status');
 summary.append(el('h2',correct?tr("Well done! You got it right."):q.selected===null||q.selected===undefined?tr("Review this question"):tr("Every question is a learning opportunity.")),el('p',(lang==='ar'?'الإجابة الصحيحة: ':'Correct answer: ')+letter(q.correct_index)+'. '+q.options[q.correct_index]));
 if(!correct&&Number.isInteger(q.selected))summary.append(el('p',(lang==='ar'?'اختيارك: ':'Your choice: ')+letter(q.selected)+'. '+q.options[q.selected]),el('p',tr("Let’s see what makes the correct option the better choice.")));f.append(summary);
 const section=(title,body)=>{if(typeof body==='string'&&body.trim()){const s=el('section',undefined,'learning-section');s.append(el('h3',title),el('p',body));f.append(s);}};
 section(tr("Overall explanation"),fb.justification);
 const visual=renderVisual(fb.visual);if(visual)f.append(visual);
 const options=el('section',undefined,'learning-section');options.append(el('h3',tr("Explanation of each option")));q.rationales.forEach((r,i)=>{const b=el('div',undefined,'explain'+(i===q.correct_index?' correct':q.selected===i?' wrong':''));b.append(el('strong',letter(i)+'. '+q.options[i]+' — '+(i===q.correct_index?tr("Correct"):tr("Incorrect"))),el('p',r));options.append(b);});f.append(options);
 const evm=renderEvmConcept(original,lang);if(evm)f.append(evm);
 section(tr("Think Like a PMP"),fb.thinking);section(tr("Exam Trap"),fb.trap);if(q.lesson){const rule=el('section',undefined,'mind-rule');rule.append(el('h3',tr("PMP Mindset Rule")),el('p',q.lesson));f.append(rule);}
 const meta=[fb.domain&&(lang==='ar'?'المجال: ':'Domain: ')+fb.domain,fb.topic&&(lang==='ar'?'الموضوع: ':'Topic: ')+fb.topic,fb.difficulty&&(lang==='ar'?'الصعوبة: ':'Difficulty: ')+fb.difficulty].filter(Boolean).join(' · ');if(meta)f.append(el('p',meta,'muted'));
 if(guest){const b=el('button',tr("Try this question again"),'secondary');b.type='button';b.onclick=()=>{if(busy)return;delete guestAnswers[pos];attempt.answers=guestAnswers;go(pos);};f.append(b);}
 }
 coachRender();coachSync();
 if(focus)$('question-number').focus({preventScroll:false});
}
function lock(v){if(v)coachStop();busy=v;for(const n of document.querySelectorAll('#pmp-coach select,#pmp-coach input,#pmp-coach button'))n.disabled=v;if(attempt)view();$('question').querySelectorAll('input,button').forEach(n=>n.disabled=v||!!attempt?.finished||current?.correct_index!==undefined);}
async function go(n){if(busy||!attempt||!Number.isInteger(n)||n<1||n>attempt.total||(attempt.finished&&!answeredPosition(n)))return;const wasEnded=attempt.finished;lock(true);status(tr("Loading question…"));try{let q;if(guest){q=await rpc('pmp_mock_preview',{p_position:n,p_choice:guestAnswers[n]??null});q.selected=guestAnswers[n]??null;}else q=await session('question',{p_position:n});pos=n;remember();if(attempt.finished&&(!wasEnded||q.review_locked||!answeredPosition(n))){reviewing=false;lock(false);reviewHome();status(tr('Time expired. Test ended.'));return;}if(attempt.finished)reviewing=true;lock(false);render(q,true);status('');}catch(e){lock(false);status(message(e));coachSync();}}
async function save(i){if(busy||!current||attempt.finished||current.correct_index!==undefined)return;lock(true);status(tr("Saving answer…"));try{let q;if(guest){q=await rpc('pmp_mock_preview',{p_position:pos,p_choice:i});guestAnswers[pos]=i;attempt.answers=guestAnswers;}else q=await session('answer',{p_position:pos,p_choice:i});coachRecord(q);if(attempt.finished){reviewing=false;lock(false);reviewHome();remember();status(tr('Time expired. Test ended.'));return;}lock(false);render(q);status(attempt.mode==='exam'&&!attempt.finished?tr("Answer saved."):tr("Answer submitted."));}catch(e){lock(false);render(current);status(message(e));}}
function show(){ $('entry').hidden=true;$('test').hidden=false;document.body.classList.add('pmp-in-session');mapOpen(desktopMap.matches);}
async function start(mode,resume=true){if(busy)return;reviewing=false;coachStop();busy=true;$('auth-status').textContent=tr("Opening your test…");try{const old=resume?recall(mode):null;attempt=null;pos=1;if(old?.id){try{await session('state',{p_attempt:old.id});pos=Math.max(1,Math.min(attempt.total,old.pos||1));}catch(e){if(e.message!=='not_found')throw e;attempt=null;}}if(!attempt)await session('start',{p_mode:mode});show();busy=false;if(attempt.finished){reviewHome();remember();}else await go(pos);}catch(e){busy=false;$('entry').hidden=false;$('test').hidden=true;document.body.classList.remove('pmp-in-session');$('auth-status').textContent=message(e);}}
function confirmFinish(){
 return new Promise(resolve=>{
  const d=el('dialog',undefined,'pmp-finish-dialog');d.setAttribute('aria-labelledby','finish-title');
  const title=el('h2',choose('Finish this test?','هل تريد إنهاء الاختبار؟'));title.id='finish-title';
  const n=validAnswerCount(attempt),left=attempt.total-n;
  d.append(title,el('p',choose('Answered: ','تمت الإجابة عن: ')+n+' / '+attempt.total),el('p',choose('Unanswered: ','دون إجابة: ')+left),el('p',choose('Completion: ','نسبة الإكمال: ')+(n/attempt.total*100).toFixed(1)+'%'));
  d.append(el('p',left?choose('After finishing, you can review answered questions only. Unanswered questions stay locked.','بعد الإنهاء، يمكنك مراجعة الأسئلة التي أجبت عنها فقط. وتبقى الأسئلة غير المجاب عنها محجوبة.'):choose('You can review all answered questions after finishing.','يمكنك مراجعة جميع الأسئلة المجاب عنها بعد الإنهاء.')));
  const actions=el('div',undefined,'actions'),cancel=el('button',choose('Continue test','متابعة الاختبار')),end=el('button',left?choose('End incomplete attempt','إنهاء المحاولة غير المكتملة'):choose('Finish and review','إنهاء الاختبار والمراجعة'),'secondary');cancel.id='finish-cancel';end.id='finish-confirm';cancel.type=end.type='button';cancel.autofocus=true;
  let settled=false;const close=v=>{if(settled)return;settled=true;d.close();d.remove();resolve(v);};
  cancel.onclick=()=>close(false);end.onclick=()=>close(true);d.addEventListener('cancel',e=>{e.preventDefault();close(false);});
  actions.append(cancel,end);d.append(actions);document.body.append(d);d.showModal();cancel.focus();
 });
}
let finishPrompt=false;
async function finish(expired=false){
 if(busy||!attempt||attempt.finished||finishPrompt&&!expired)return;
 if(!expired){finishPrompt=true;try{if(!await confirmFinish())return;}finally{finishPrompt=false;}}
 if(busy||!attempt||attempt.finished)return;
 if(expired){const d=document.querySelector('.pmp-finish-dialog');if(d)d.querySelector('#finish-cancel')?.click();}
 lock(true);try{await session('finish');reviewing=false;lock(false);reviewHome();remember();status(expired?tr("Time expired. Test ended."):choose("Attempt ended. Open the review center to review your answers.","انتهت المحاولة. يمكنك مراجعة إجاباتك من مركز المراجعة."));}catch(e){lock(false);status(message(e));coachSync();}
}

/* Smart library: only public aggregate metadata; launch requires both server and
 * client support. A future published count never routes to Mock 1 by mistake. */
const libraryRoutes={1:{practice:'/pmp-registered.html?mode=practice',exam:'/pmp-registered.html?mode=exam',sample:'/pmp-guest.html'},2:{practice:'/pmp-registered.html?mock=2&mode=practice',exam:'/pmp-registered.html?mock=2&mode=exam'},3:{practice:'/pmp-registered.html?mock=3&mode=practice',exam:'/pmp-registered.html?mock=3&mode=exam'}};
const libraryNumbers=[1,2,3,4,5];
function libraryData(){
 const a=catalog?.exams;
 if(!Array.isArray(a)||a.length!==libraryNumbers.length||catalog.target!==180||catalog.minutes!==240)return null;
 if(!libraryNumbers.every(n=>a.filter(x=>x?.number===n).length===1&&a.some(x=>x?.number===n&&x.target===180&&x.minutes===240&&Number.isInteger(x.available)&&x.available>=0&&x.available<=180&&Number.isInteger(x.preview)&&x.preview>=0&&x.preview<=Math.min(5,x.available)&&typeof x.launch_supported==='boolean')))return null;
 const first=a.find(x=>x.number===1);
 return first.available===catalog.available&&first.preview===catalog.preview?a:null;
}
const centerParams=new URLSearchParams(location.search);
const centerView=['exams','exam','knowledge','concepts','evm','monte-carlo','cpm','pert','emv','sensitivity','contracts','stakeholders','agile-metrics','rca','articles'].includes(centerParams.get('view'))?centerParams.get('view'):'home';
const librarySelected=/^[1-5]$/.test(centerParams.get('mock')||'')?Number(centerParams.get('mock')):null;
let libraryFailed=false;
function renderCenter(){
 if(page!=='catalog')return;
 const home=centerView==='home',isExam=centerView==='exams'||centerView==='exam',detail=centerView==='exam';
 for(const n of ['.pmp-initiative-hero','#center-destinations','#initiative','.pmp-initiative-contribute']){const el=document.querySelector(n);if(el)el.hidden=!home;}
 for(const [id,visible] of [['exam-catalog',isExam],['knowledge-catalog',centerView==='knowledge'],['concept-catalog',centerView==='concepts'],['concept-detail',['evm','monte-carlo','cpm','pert','emv','sensitivity','contracts','stakeholders','agile-metrics','rca'].includes(centerView)],['articles-catalog',centerView==='articles'],['exam-list-heading',isExam],['library-count',isExam&&!detail],['exam-list-intro',isExam&&!detail],['exam-list',isExam&&!detail],['exam-detail-back',detail]]){const n=$(id);if(n)n.hidden=!visible;}
 const content=$('concept-content');if(content&&['evm','monte-carlo','cpm','pert','emv','sensitivity','contracts','stakeholders','agile-metrics','rca'].includes(centerView)){
  const lesson=centerView==='evm'?renderEvmInteractive(lang):centerView==='cpm'?renderCpmInteractive(lang):centerView==='pert'?renderPertInteractive(lang):centerView==='emv'?renderEmvInteractive(lang):centerView==='sensitivity'?renderSensitivityInteractive(lang):centerView==='contracts'?renderContractInteractive(lang):centerView==='stakeholders'?renderStakeholderInteractive(lang):centerView==='agile-metrics'?renderAgileInteractive(lang):centerView==='rca'?renderRcaInteractive(lang):renderMonteCarloConcept(lang);content.replaceChildren(lesson);
  if(centerView==='evm'){$('concept-detail-title').textContent=choose('Earned Value Management (EVM)','إدارة القيمة المكتسبة (EVM)');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
  if(centerView==='cpm'){$('concept-detail-title').textContent=choose('Critical Path Method (CPM)','طريقة المسار الحرج (CPM)');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
  if(centerView==='pert'){$('concept-detail-title').textContent=choose('Program Evaluation and Review Technique (PERT)','تقنية تقييم ومراجعة البرنامج (PERT)');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
  if(centerView==='emv'){$('concept-detail-title').textContent=choose('Expected Monetary Value (EMV) and Decision Tree','القيمة النقدية المتوقعة (EMV) وشجرة القرار');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
  if(centerView==='sensitivity'){$('concept-detail-title').textContent=choose('Sensitivity Analysis and Tornado Diagram','تحليل الحساسية ومخطط الإعصار');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
  if(centerView==='contracts'){$('concept-detail-title').textContent=choose('Contract Types and Risk Allocation','أنواع العقود وتوزيع المخاطر');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
  if(centerView==='stakeholders'){$('concept-detail-title').textContent=choose('Power–Interest Matrix','مصفوفة القوة والاهتمام');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
  if(centerView==='agile-metrics'){$('concept-detail-title').textContent=choose('Agile Performance Metrics','مؤشرات الأداء في المشاريع الرشيقة');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
  if(centerView==='rca'){$('concept-detail-title').textContent=choose('Root Cause Analysis','تحليل الأسباب الجذرية');document.title=$('concept-detail-title').textContent+' | Tamayuz 10X';}
 }
 if(detail&&$('exam-catalog-title'))$('exam-catalog-title').textContent=librarySelected?choose('Mock Exam '+librarySelected,'الاختبار التجريبي '+librarySelected):choose('Mock exam unavailable','الاختبار غير متاح');
}
function renderLibrary(){
 const entries=libraryData(),list=$('exam-list'),mode=$('library-mode');
 if(!list||!mode)return;
 list.replaceChildren();
 const title=n=>choose('Mock Exam '+n,'الاختبار التجريبي '+n);
 const supported=x=>!!(x?.launch_supported&&libraryRoutes[x.number]&&x.available>0);
 const count=entries?.filter(supported).length;
 $('library-count').textContent=entries?choose(count+' of 5 available',count+' من 5 متاحة'):'';
 $('availability').textContent=entries?choose('Choose an exam from the list below.','اختر الاختبار من القائمة أدناه.'):libraryFailed||catalog?choose('Availability could not be verified. Please reload the page.','تعذّر التحقق من حالة الإتاحة. يرجى إعادة تحميل الصفحة.'):choose('Checking question availability…','جارٍ التحقق من الأسئلة المتاحة…');
 for(const n of libraryNumbers){
  const x=entries?.find(v=>v.number===n),ready=supported(x),li=el('li',undefined,'pmp-library-row');
  li.dataset.exam=String(n);li.classList.toggle('library-selected',false);
  const index=el('span',String(n).padStart(2,'0'),'pmp-library-number');index.setAttribute('aria-hidden','true');
  const desc=el('div',undefined,'pmp-library-desc'),label=el('h3',title(n));
  const detail=x?choose(x.available+' / '+x.target+' questions published',x.available+' / '+x.target+' سؤالًا منشورًا'):choose('Availability not verified','لم يُتحقق من الإتاحة');
  desc.append(label,el('p',detail));
  const state=el('span',!x?choose('Checking availability','التحقق من الإتاحة'):ready?x.available===x.target?choose('Available','متاح'):choose('Practice available','التدريب متاح'):x.available?choose('Awaiting launch approval','بانتظار اعتماد التشغيل'):(n===2||n===3)?choose('Under review — not public','قيد المراجعة — غير متاح للعامة'):choose('Not published yet','لم يُنشر بعد'),'pmp-library-state');
  state.classList.toggle('library-ready',ready);
  li.append(index,desc,state);
  if(ready){const link=el('a',choose('Open exam','افتح الاختبار'),'pmp-library-select pmp-exam-open');const u=new URL('/pmp-free.html',location.origin);u.searchParams.set('view','exam');u.searchParams.set('mock',String(n));u.searchParams.set('lang',lang);link.href=u.pathname+u.search;link.setAttribute('aria-label',choose('Open Mock Exam '+n,'فتح الاختبار التجريبي '+n));li.append(link);}
  list.append(li);
 }
 const selected=entries?.find(x=>x.number===librarySelected),ready=centerView==='exam'&&supported(selected),routes=ready?libraryRoutes[librarySelected]:null;
 mode.hidden=!ready;
 const access=$('library-access');if(access)access.hidden=centerView==='exam'&&!ready;
 if(centerView==='exam'){ $('availability').textContent=ready?'':entries?choose('This exam is not publicly available yet.','هذا الاختبار غير متاح للعامة بعد.'):$('availability').textContent; }
 $('library-sample').hidden=!(ready&&routes?.sample&&selected.preview===5);
 $('library-practice').hidden=!ready;
 $('library-exam').hidden=!(ready&&selected.available===selected.target);
 $('library-practice-locked').hidden=ready;
 $('library-exam-locked').hidden=!(ready&&selected.available!==selected.target);
 if(ready){
  $('library-mode-title').textContent=title(librarySelected)+' — '+choose('Choose your mode','اختر طريقة التدريب');
  $('library-mode-meta').textContent=choose(selected.available+' of '+selected.target+' questions · '+selected.minutes+' min for the full exam',selected.available+' من '+selected.target+' سؤالًا · '+selected.minutes+' دقيقة للاختبار الكامل');
  $('bank-progress').max=selected.target;$('bank-progress').value=selected.available;
  for(const [id,route] of [['library-practice',routes.practice],['library-exam',routes.exam],['library-sample',routes.sample]]){if(!route){$(id).removeAttribute('href');continue;}const u=new URL(route,location.origin);u.searchParams.set('lang',lang);$(id).href=u.pathname+u.search;}
 }
}

async function init(){if(page==='catalog'&&!['exams','exam'].includes(centerView))return;try{client=await createAuthClient();catalog=await rpc('pmp_mock_catalog');if(page==='catalog'){renderLibrary();return;}
 if(page==='registered'&&requestedMock!==null&&!['1','2','3'].includes(requestedMock)){throw Error('not_ready');}
 if(page==='registered'&&mockNumber>1&&!registeredAvailable()){throw Error('not_ready');}
 $('back').onclick=()=>go(attempt.finished?reviewNeighbor(-1):pos-1);$('next').onclick=()=>go(attempt.finished?reviewNeighbor(1):pos+1);$('see-all').onclick=()=>mapOpen($('pmp-map-body').hidden);desktopMap.addEventListener('change',e=>{if(attempt&&!$('test').hidden)mapOpen(e.matches);});$('finish').onclick=()=>finish();$('flag').onclick=async()=>{if(busy)return;lock(true);try{const q=await session('flag',{p_position:pos,p_flag:!attempt.flags?.[pos]});if(attempt.finished){reviewing=false;lock(false);reviewHome();remember();status(tr('Time expired. Test ended.'));return;}lock(false);render(q);}catch(e){lock(false);status(message(e));coachSync();}};
if(guest){if(!catalog.preview){$('auth-status').textContent=tr("Sample questions will appear when published.");return;}attempt={mode:'practice',total:catalog.preview,answers:guestAnswers,flags:{},finished:false};show();await go(1);return;}
const {data,error}=await client.auth.getUser();const m=new URLSearchParams(location.search).get('mode');if(error||!data?.user||data.user.is_anonymous){$('auth-status').textContent=tr("Sign in or register free for unlimited mock exam attempts.");$('auth-links').hidden=false;if(['practice','exam'].includes(m)||mockNumber>1)for(const a of $('auth-links').querySelectorAll('a[href*="next="]'))a.href=a.href.split('next=')[0]+'next='+encodeURIComponent(registeredRoute(['practice','exam'].includes(m)?m:null,lang));return;}
user=data.user;coachLoad();const available=registeredAvailable();$('mode-buttons').hidden=false;$('auth-status').textContent=available+(lang==='ar'?' / 180 سؤال منشور. ':' / 180 questions published. ')+(available===180?tr("Both modes available."):tr("Exam Mode opens when all 180 questions are published."));$('practice').disabled=!available;$('exam').disabled=available!==180;$('practice').onclick=()=>start('practice');$('exam').onclick=()=>start('exam');if(m==='practice'&&available||m==='exam'&&available===180)await start(m);
setInterval(()=>{if(!attempt?.deadline||attempt.finished){$('timer').textContent='';return;}const s=Math.max(0,Math.ceil((Date.parse(attempt.deadline)-Date.now()-offset)/1000));$('timer').textContent=[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':');if(!s&&!busy)finish(true);},1000);
}catch(e){if(page==='catalog'){libraryFailed=true;renderLibrary();}else $('auth-status').textContent=message(e);}}
const translations={"My PMP Learning Center":"مركز التدريب الشخصي","Skip to content":"انتقل إلى المحتوى","← PMP Mock Exams":"الاختبارات التجريبية ←","Mock Exam 1":"الاختبار التجريبي الأول","Five free sample questions":"خمسة أسئلة تدريبية مجانية","Loading…":"جارٍ التحميل…","Register for unlimited attempts":"سجّل لإعادة الاختبار دون حد","Choose your test mode":"اختر وضع الاختبار","Sign in":"تسجيل الدخول","Register free":"التسجيل مجانًا","Try five sample questions":"جرّب خمسة أسئلة","Practice Mode":"وضع التدريب","Exam Mode":"وضع الاختبار","Finish test":"إنهاء الاختبار","Flag for review":"تحديد للمراجعة","Flagged — remove flag":"إلغاء التحديد للمراجعة","See all":"عرض جميع الأسئلة","Back":"السابق","Skip →":"تجاوز ←","Next →":"التالي ←","Return to Mock Exams":"العودة إلى الاختبارات التجريبية","© Tamayuz 10X · Independent educational resource. Not affiliated with or endorsed by PMI. Single-best-answer practice; not an official examination.":"© التميّز 10X · مورد تعليمي مستقل، لا يتبع معهد إدارة المشاريع (PMI) ولا يحظى باعتماده. أسئلة تدريبية ذات إجابة واحدة هي الأفضل، وليست اختبارًا رسميًا.","Privacy":"الخصوصية","Terms":"الشروط","PMP Learning Center":"مركز التدريب على اختبار إدارة المشاريع (PMP)","Tamayuz 10X":"التميّز 10X","Capacity Building":"بناء القدرات","TAMAYUZ 10X · FREE LEARNING CENTER":"التميّز 10X · مركز التدريب المجاني","PMP Mock Exams":"الاختبارات التجريبية لإدارة المشاريع (PMP)","Prepare at your own pace or take a timed mock examination.":"تدرّب بالوتيرة التي تناسبك، أو اختبر نفسك ضمن الوقت المحدد.","PMP Mock Exam 1":"الاختبار التجريبي الأول لإدارة المشاريع (PMP)","180 questions planned · 240 minutes in Exam Mode":"180 سؤالًا عند اكتمال البنك · 240 دقيقة في وضع الاختبار","Checking question availability…":"جارٍ التحقق من الأسئلة المتاحة…","Learn at your own pace with explanations after every answer.":"تدرّب بالوتيرة التي تناسبك، واطّلع على تفسير كل إجابة بعد اعتمادها.","Open Practice Mode":"ابدأ التدريب","Timed practice, flag and revisit questions, and review answers after finishing.":"اختبر نفسك ضمن الوقت المحدد، وحدد الأسئلة للمراجعة، واطّلع على التفسيرات بعد الانتهاء.","Open Exam Mode":"ابدأ الاختبار","Free registration unlocks all published questions and unlimited attempts. No daily question limit.":"يتيح لك التسجيل المجاني جميع الأسئلة المنشورة ومحاولات غير محدودة، دون حد يومي للأسئلة.","Try five free sample questions":"جرّب خمسة أسئلة مجانًا","Create a free account":"أنشئ حسابًا مجانيًا","About the mock exam":"عن الاختبار التجريبي","The July 2026 PMP blueprint specifies 180 questions in 240 minutes. This independent single-best-answer mock is not a replica of every official question format or break rule.":"يحدد مخطط اختبار إدارة المشاريع الصادر في يوليو 2026 عدد الأسئلة بـ180 سؤالًا خلال 240 دقيقة. يقدّم هذا الاختبار المستقل أسئلة ذات إجابة واحدة هي الأفضل، ولا يحاكي جميع أنماط الأسئلة الرسمية أو قواعد الاستراحة.","People (33%) · Process (41%) · Business Environment (26%)":"الأفراد (33%) · العمليات (41%) · بيئة الأعمال (26%)","Official PMI exam information":"المعلومات الرسمية للاختبار من معهد إدارة المشاريع (PMI)","The full exam is not yet available.":"الاختبار الكامل غير متاح بعد.","This sample is not published yet.":"لم يُنشر هذا السؤال بعد.","Please sign in again.":"يرجى تسجيل الدخول مجددًا.","This attempt is unavailable.":"هذه المحاولة غير متاحة.","Could not connect. Please try again.":"تعذّر الاتصال. يرجى إعادة المحاولة.","Free sample":"عينة مجانية","Test results":"نتائج الاختبار","Start a new attempt":"ابدأ محاولة جديدة","Correct — well done!":"أحسنت، إجابتك صحيحة!","Correct answer":"الإجابة الصحيحة","Your choice — keep learning":"اختيارك — فرصة لتطوير فهمك","Submit answer":"اعتماد الإجابة","Well done! You got it right.":"أحسنت! إجابتك صحيحة.","Review this question":"راجع هذا السؤال","Every question is a learning opportunity.":"كل سؤال فرصة للتعلم.","Let’s see what makes the correct option the better choice.":"لنتعرّف على سبب صحة الخيار الآخر.","Overall explanation":"التفسير العام","Explanation of each option":"تفسير كل خيار","Correct":"صحيح","Incorrect":"غير صحيح","Think Like a PMP":"فكّر كمدير مشاريع محترف","Exam Trap":"خطأ شائع في الاختبار","PMP Mindset Rule":"قاعدة التفكير في إدارة المشاريع","Try this question again":"إعادة المحاولة","Loading question…":"جارٍ تحميل السؤال…","Saving answer…":"جارٍ حفظ الإجابة…","Answer saved.":"حُفظت الإجابة.","Answer submitted.":"اعتُمدت الإجابة.","Opening your test…":"جارٍ فتح الاختبار…","Finish test? Unanswered questions count as incorrect.":"هل تريد إنهاء الاختبار؟ تُحسب الأسئلة التي لم تجب عنها ضمن الإجابات غير الصحيحة.","Time expired. Test ended.":"انتهى الوقت وانتهى الاختبار.","Test completed. Review your answers.":"اكتمل الاختبار. راجع إجاباتك.","Full mock exam available.":"الاختبار الكامل متاح.","Practice Mode is available.":"وضع التدريب متاح.","Question bank is being prepared.":"يجري إعداد بنك الأسئلة.","Sample questions will appear when published.":"ستظهر الأسئلة التدريبية عند نشرها.","Sign in or register free for unlimited mock exam attempts.":"سجّل الدخول أو أنشئ حسابًا مجانيًا لمحاولات غير محدودة.","Both modes available.":"الوضعان متاحان.","Exam Mode opens when all 180 questions are published.":"يتاح وضع الاختبار عند نشر الأسئلة الـ180 كاملة."};
Object.assign(translations,{"Time remaining":"الوقت المتبقي","Question map":"خريطة الأسئلة","Show question map":"عرض خريطة الأسئلة","Hide question map":"إخفاء خريطة الأسئلة","Answered":"تمت الإجابة","Unanswered":"دون إجابة","Flagged":"للمراجعة","Current question":"السؤال الحالي"});
const reverse=Object.fromEntries(Object.entries(translations).map(([a,b])=>[b,a]));
function tr(s){return lang==='ar'?(translations[s]||s):(reverse[s]||s);}
function letter(i){return lang==='ar'?['أ','ب','ج','د'][i]:String.fromCharCode(65+i);}
let lang=new URLSearchParams(location.search).get('lang');if(!['en','ar'].includes(lang)){try{const saved=localStorage.getItem('pmp-language');lang=['ar','en'].includes(saved)?saved:page==='catalog'?'ar':'en';}catch{lang=page==='catalog'?'ar':'en';}}
const catalogNodes=page==='catalog'?[...document.querySelectorAll('[data-en]')].map(n=>[n,n.textContent,n.dataset.en]):[];
const staticNodes=[];
for(const root of [document.querySelector('.pmp-workspace-header')||document.querySelector('header'),$('main'),document.querySelector('footer'),document.querySelector('.skip')]){if(!root)continue;for(const n of [root,...root.querySelectorAll('*')]){if(n.children.length===0&&translations[n.textContent.trim()]&&!['auth-status','availability','status','question-number','mode-label','counter','timer'].includes(n.id)){staticNodes.push([n,n.textContent.trim()]);}}}
function applyLanguage(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=(page==='catalog'?choose('Project Management Center — Free Learning','مركز إدارة المشاريع — التعلّم المجاني'):tr('PMP Mock Exam 1'))+' | '+tr('Tamayuz 10X');
 for(const [n,t] of staticNodes)n.textContent=tr(t);
 if(page==='registered'&&mockNumber>1){const arTitle=mockNumber===2?'الاختبار التجريبي الثاني':'الاختبار التجريبي الثالث';document.title=choose('PMP Mock Exam '+mockNumber,arTitle+' لإدارة المشاريع (PMP)')+' | Tamayuz 10X';const h=document.querySelector('.pmp-header-title h1');if(h)h.textContent=choose('Mock Exam '+mockNumber,arTitle);for(const a of $('main').querySelectorAll('a[href*="/pmp-profile.html"]')){const u=new URL(a.href,location.origin);u.searchParams.set('mock',String(mockNumber));a.href=u.pathname+u.search;}for(const a of $('auth-links').querySelectorAll('a[href*="/pmp-guest.html"]'))a.hidden=true;}
 if(page==='catalog'){
  for(const [n,a,e] of catalogNodes)n.textContent=choose(e,a);
  $('library-language').setAttribute('aria-label',choose('Language','اللغة'));
  $('library-crumb').setAttribute('aria-label',choose('Breadcrumb','المسار الملاحي'));
  $('library-training').href=choose('/en/training.html','/training.html');
  const articleLink=$('pmp-monte-carlo-article-link');if(articleLink)articleLink.href=choose('/en/article-pmp-monte-carlo.html','/article-pmp-monte-carlo.html');
  {const gameLink=$('pmp-sailboat-article-link');if(gameLink)gameLink.href=choose('/en/article-pmp-sailboat.html','/article-pmp-sailboat.html');const alternate=$('pmp-sailboat-article-link-alternate');if(alternate){alternate.href=choose('/article-pmp-sailboat.html','/en/article-pmp-sailboat.html');alternate.lang=choose('ar','en');alternate.hreflang=alternate.lang;alternate.textContent=choose('النسخة العربية','English edition');}}
  {const gameLink=$('pmp-product-box-article-link');if(gameLink)gameLink.href=choose('/en/article-pmp-product-box.html','/article-pmp-product-box.html');const alternate=$('pmp-product-box-article-link-alternate');if(alternate){alternate.href=choose('/article-pmp-product-box.html','/en/article-pmp-product-box.html');alternate.lang=choose('ar','en');alternate.hreflang=alternate.lang;alternate.textContent=choose('النسخة العربية','English edition');}}
  {const gameLink=$('pmp-remember-future-article-link');if(gameLink)gameLink.href=choose('/en/article-pmp-remember-the-future.html','/article-pmp-remember-the-future.html');const alternate=$('pmp-remember-future-article-link-alternate');if(alternate){alternate.href=choose('/article-pmp-remember-the-future.html','/en/article-pmp-remember-the-future.html');alternate.lang=choose('ar','en');alternate.hreflang=alternate.lang;alternate.textContent=choose('النسخة العربية','English edition');}}
  const productTreeArticleLink=$('pmp-product-tree-article-link');if(productTreeArticleLink)productTreeArticleLink.href=choose('/en/article-pmp-prune-product-tree.html','/article-pmp-prune-product-tree.html');
  const costArticleLink=$('pmp-cost-aggregation-article-link');if(costArticleLink)costArticleLink.href=choose('/en/article-pmp-cost-aggregation.html','/article-pmp-cost-aggregation.html');
  const benefitsArticleLink=$('pmp-benefits-article-link');if(benefitsArticleLink)benefitsArticleLink.href=choose('/en/article-pmp-project-success-benefits-realization.html','/article-pmp-project-success-benefits-realization.html');
  const pizzaArticleLink=$('pmp-pizza-workload-article-link');if(pizzaArticleLink)pizzaArticleLink.href=choose('/en/article-pmp-pizza-party-team-workload.html','/article-pmp-pizza-party-team-workload.html');
  const rbsArticleLink=$('pmp-rbs-article-link');if(rbsArticleLink)rbsArticleLink.href=choose('/en/article-pmp-risk-breakdown-structure.html','/article-pmp-risk-breakdown-structure.html');
  const gaoArticleLink=$('pmp-gao-schedule-article-link');if(gaoArticleLink)gaoArticleLink.href=choose('/en/article-pmp-gao-las-vegas-schedule-risk.html','/article-pmp-gao-las-vegas-schedule-risk.html');
  $('library-privacy').href=choose('/en/privacy-data-use.html','/privacy-data-use.html');
  $('library-terms').href=choose('/en/terms-of-use.html','/terms-of-use.html');
  const contribution=$('initiative-contact');if(contribution)contribution.href=choose('/en/contact.html#contact-form','/contact.html#contact-form');
  const desc=document.querySelector('meta[name="description"]');if(desc)desc.content=choose('Free project management learning in Arabic and English through the One Million Arab Project Managers Initiative.','مركز مجاني لتعلّم إدارة المشاريع بالعربية والإنجليزية، ضمن مبادرة مليون مدير مشروع عربي من التميّز 10X.');
 }if($('pmp-map-body'))$('see-all').textContent=$('pmp-map-body').hidden?choose('Show question map','عرض خريطة الأسئلة'):choose('Hide question map','إخفاء خريطة الأسئلة');
 for(const n of [$('lang-en'),$('lang-ar')])n.setAttribute('aria-pressed',String(n.id==='lang-'+lang));
 for(const a of document.querySelectorAll('main a[href*="/pmp-"],main a[href*="/account/"],footer a[href*="/pmp-"],.pmp-workspace-header a[href*="/pmp-"]')){const u=new URL(a.href,location.origin);u.searchParams.set('lang',lang);if(u.searchParams.has('next')){const v=new URL(u.searchParams.get('next'),location.origin);v.searchParams.set('lang',lang);u.searchParams.set('next',v.pathname+v.search);}a.href=u.pathname+u.search;}
 const mindsetLink=$('pmp-mindset-link');if(mindsetLink)mindsetLink.href=choose('/en/pmp-mindset.html','/pmp-mindset.html');
 for(const [id,en,ar] of [['progress','Answered questions','الأسئلة المجاب عنها'],['bank-progress','Published questions','الأسئلة المنشورة'],['navigator','Question navigator','قائمة الأسئلة'],['feedback','Answer explanations','تفسير الإجابات']])if($(id))$(id).setAttribute('aria-label',lang==='ar'?ar:en);
 if(page==='catalog'){renderCenter();renderLibrary();}
 if($('auth-status')){const n=$('auth-status');if(user&&catalog)n.textContent=registeredAvailable()+(lang==='ar'?' / 180 سؤال منشور. ':' / 180 questions published. ')+tr(registeredAvailable()===180?'Both modes available.':'Exam Mode opens when all 180 questions are published.');else n.textContent=tr(n.textContent);}
 if(attempt?.finished&&!reviewing)view();
 if(current){const pending=$('question').querySelector('input:checked')?.value;render(current);if(pending!==undefined&&!Number.isInteger(current.correct_index)){const input=$('question').querySelector('input[value="'+pending+'"]');if(input)input.checked=true;}}
 if($('status'))$('status').textContent=tr(lastStatus);
}
function changeLanguage(next){if(busy||lang===next)return;lang=next;
 if(page==='catalog'){const u=new URL(location.href);u.searchParams.set('lang',lang);try{localStorage.setItem('pmp-language',lang);}catch{}location.replace(u.href);return;}try{localStorage.setItem('pmp-language',lang);const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);}catch{}applyLanguage();}
$('lang-en').onclick=()=>changeLanguage('en');$('lang-ar').onclick=()=>changeLanguage('ar');applyLanguage();init();
