import {renderMonteCarloConcept} from '/assets/js/pmp-concept-monte-carlo.js?v=1';
import {renderEvmConcept} from '/assets/js/pmp-concept-evm.js?v=1';
import {createAuthClient} from '/assets/js/assessment-auth-client.js';
const $=id=>document.getElementById(id),L=(ar,en)=>lang==='ar'?ar:en;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'ar',client,position=1,choice=[],item=null,busy=false,authorized=false,statusKind='loading';
const arText=new Map([...document.querySelectorAll('[data-en]')].map(n=>[n,n.textContent]));
let total=0;const target=180,letters=Array.from({length:26},(_,i)=>String.fromCharCode(65+i));
const revealed=()=>Array.isArray(item?.correct_indices);
const ready=()=>!!item&&choice.length===item.required_selections;
const validIndices=(a,n,k)=>Array.isArray(a)&&a.length===k&&new Set(a).size===k&&a.every(i=>Number.isInteger(i)&&i>=0&&i<n);
const sameIndices=(a,b)=>a.length===b.length&&a.every(i=>b.includes(i));
const textArray=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(x=>typeof x==='string');
const revealKeys=['correct_index','correct_indices','visual_analysis','feedback','rationales','lesson','selected','selected_indices'];
const hasReveal=x=>revealKeys.some(k=>Object.hasOwn(x,k));
const roleLabels={context:['سياق المشروع','Project context'],problem:['المشكلة','Problem'],cause:['السبب المثبت','Established cause'],constraint:['القيد أو الدليل','Constraint or evidence'],ask:['المطلوب','Requested decision'],analysis:['التحليل','Analysis'],solution:['الحل','Solution']};
function label(role){const t=roleLabels[role];return t?L(...t):'';}
function setLanguage(next){lang=next;document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';for(const [n,ar] of arText)n.textContent=L(ar,n.dataset.en);for(const v of ['ar','en'])$('lang-'+v).setAttribute('aria-pressed',String(v===lang));document.title=L('معاينة الاختبار التجريبي الثالث | التميّز 10X','Mock Exam 3 — draft review | Tamayuz 10X');const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);$('dr-login').href='/account/login.html?lang='+lang+'&next='+encodeURIComponent('/pmp-mock3-draft-review.html?lang='+lang);if(authorized&&item)render();else showStatus(statusKind);}
function showStatus(kind){statusKind=kind;const messages={loading:L('جارٍ التحقق من صلاحية المعاينة…','Checking review access…'),access:L('سجّل الدخول بحساب المالك لعرض المسودات.','Sign in with the owner account to view the drafts.'),denied:L('المعاينة متاحة لحساب المالك المخوّل فقط.','This preview is available only to the authorized owner account.'),error:L('تعذر تحميل السؤال. أعد المحاولة.','Could not load the question. Please try again.')};$('dr-status').textContent=messages[kind]||'';}
function buttons(){for(const id of ['dr-position','dr-prev','dr-next','dr-reset','dr-reveal'])$(id).disabled=busy||!authorized||!item||(id==='dr-prev'&&position===1)||(id==='dr-next'&&position===total)||(id==='dr-reveal'&&(!ready()||revealed()));$('dr-choices').disabled=busy||revealed();if(item&&!revealed()){const multi=item.required_selections>1;for(const r of $('dr-options').querySelectorAll('input'))r.disabled=busy||(multi&&!r.checked&&ready());const hint=$('dr-selection-hint');if(hint)hint.textContent=multi?L('اختر '+item.required_selections+' إجابات ('+choice.length+' مختارة).','Select '+item.required_selections+' answers ('+choice.length+' selected).'):L('اختر إجابة واحدة.','Select one answer.');}}
function section(title,cls=''){const s=el('section',undefined,'dr-section '+cls);s.append(el('h2',title));$('dr-feedback').append(s);return s;}
function highlighted(stem,v){const out=el('p',undefined,'dr-highlighted');const h=Array.isArray(v?.highlights)?v.highlights:[];const spans=h.filter(x=>['context','problem','cause','constraint','ask'].includes(x.role)&&typeof x.quote==='string'&&x.quote&&stem.split(x.quote).length===2).map(x=>({...x,start:stem.indexOf(x.quote),end:stem.indexOf(x.quote)+x.quote.length})).sort((a,b)=>a.start-b.start);let cursor=0;for(const x of spans){if(x.start<cursor)continue;out.append(document.createTextNode(stem.slice(cursor,x.start)));const m=el('mark',x.quote,'dr-mark dr-'+x.role);m.title=label(x.role);out.append(m);cursor=x.end;}out.append(document.createTextNode(stem.slice(cursor)));return out;}
function step(x){if(!x||!Object.hasOwn(roleLabels,x.role)||typeof x.text!=='string')return null;const n=el('div',undefined,'dr-step dr-'+x.role);n.append(el('strong',label(x.role)),el('div',x.text));return n;}
function breakdownRow(x){if(!x||!['context','problem','cause','constraint','ask'].includes(x.role)||typeof x.text!=='string')return null;const n=el('div',undefined,'dr-breakdown-row');const dot=el('span',undefined,'dr-dot dr-dot-'+x.role);dot.setAttribute('aria-hidden','true');const words=el('div');words.append(el('strong',label(x.role)),el('p',x.text));n.append(dot,words);return n;}
// Generic original educational supplement; no question identifiers or answer mappings.
function monteCarloConcept(){
 if(!revealed()||!item.correct_indices.some(i=>/\bmonte[\s-]+carlo\b/i.test(item.options[i])))return;
 $('dr-feedback').append(renderMonteCarloConcept(lang));
}
function feedback(local){
 const root=$('dr-feedback');root.replaceChildren();const correct=item.correct_indices,f=local.feedback||{},v=local.visual_analysis;
 const stem=section(L('نص السؤال بعد التحليل','Question after analysis'),'dr-analysed-stem');stem.append(highlighted(local.question,v));
 const breakdown=section(L('1. تفكيك السؤال','1. Question breakdown'),'dr-breakdown');
 if(v?.version===1){for(const x of v.breakdown||[]){const n=breakdownRow(x);if(n)breakdown.append(n);}}
 else{breakdown.append(el('p',L('لا يتوفر تفكيك بصري موثّق لهذا السؤال بعد.','Verified visual breakdown is not yet available for this question.'),'dr-unavailable'));}
 const options=section(L('2. تحليل الخيارات','2. Option analysis'),'dr-options-analysis');
 local.options.forEach((t,i)=>{const best=correct.includes(i),selected=choice.includes(i)&&!best,n=el('article',undefined,'dr-rationale'+(best?' dr-best':selected?' dr-selected-wrong':''));
 const h=el('h3');const sign=el('span',best?'✓':'×','dr-answer-sign '+(best?'dr-sign-right':'dr-sign-wrong'));sign.setAttribute('aria-hidden','true');
 const words=el('span',letters[i]+' — '+t,'dr-answer-title');h.append(sign,words);
 if(best){const star=el('span','★','dr-star');star.setAttribute('aria-hidden','true');h.append(star);}
 n.append(h);
 if(best||selected)n.append(el('p',best?L('إجابة صحيحة','Correct answer'):L('اختيارك — واصل التعلّم','Your choice — keep learning'),'dr-answer-state'));
 n.append(el('p',local.rationales[i]));if(best&&f.justification&&f.justification!==local.rationales[i])n.append(el('p',f.justification,'dr-justification'));options.append(n);});
 const evm=renderEvmConcept(item,lang);if(evm)root.append(evm);
 monteCarloConcept();
 const think=section(L('3. فكّر كمحترف في إدارة المشاريع','3. Think Like a PMP'),'dr-thinking');
 if(v?.version===1){let count=0;for(const x of v.reasoning||[]){const n=step(x);if(n){if(count++){const arrow=el('span','↓','dr-reason-arrow');arrow.setAttribute('aria-hidden','true');think.append(arrow);}think.append(n);}}}
 else think.append(el('p',f.thinking||''));
 const trap=section(L('4. مصيدة الاختبار | (Exam Trap)','4. Exam Trap'),'dr-trap');trap.append(el('p',f.trap||''));
 const rule=section(L('5. قاعدة التفكير المهني | (PMP Mindset)','5. PMP Mindset Rule'),'dr-rule');rule.append(el('p',local.lesson,'dr-rule-primary'));const other=lang==='ar'?item.lesson:item.ar?.lesson;
 if(typeof other==='string'&&other.trim()){const p=el('p',other,'dr-rule-secondary');p.lang=lang==='ar'?'en':'ar';p.dir=lang==='ar'?'ltr':'rtl';rule.append(p);}
 root.hidden=false;
}
function render(){
 const q=lang==='ar'?item.ar:item,shown=revealed(),multi=item.question_type==='multiple_response';
 populatePositions();$('dr-review').hidden=false;$('dr-counter').textContent=L('السؤال ','Question ')+position+L(' من ',' of ')+total;
 $('dr-kind').textContent=position<=12?L('دراسات الحالة','Case studies'):L('منهجية التميّز 10X للتفكير البصري','Tamayuz 10X Visual Mindset');
 $('dr-position').value=String(position);$('dr-stem').textContent=q.question;$('dr-options').replaceChildren();
 $('dr-selection-hint').textContent=multi?L('اختر '+item.required_selections+' إجابات ('+choice.length+' مختارة).','Select '+item.required_selections+' answers ('+choice.length+' selected).'):L('اختر إجابة واحدة.','Select one answer.');
 q.options.forEach((t,i)=>{const n=el('label',undefined,'dr-option'),r=el('input');r.type=multi?'checkbox':'radio';r.name='draft-answer';r.value=String(i);r.checked=choice.includes(i);r.disabled=shown;r.setAttribute('aria-describedby','dr-selection-hint');
 r.addEventListener('change',()=>{if(shown||busy)return;if(multi){if(r.checked&&!choice.includes(i)&&choice.length<item.required_selections)choice=[...choice,i].sort((a,b)=>a-b);else if(!r.checked)choice=choice.filter(x=>x!==i);else r.checked=choice.includes(i);}else choice=[i];buttons();});
 n.append(r,el('span',letters[i]+'.','dr-option-label'),el('span',t));if(shown&&item.correct_indices.includes(i))n.classList.add('dr-right');else if(shown&&choice.includes(i))n.classList.add('dr-wrong');$('dr-options').append(n);});
 $('dr-feedback').hidden=true;$('dr-feedback').replaceChildren();if(shown)feedback(q);buttons();
}
function validPayload(data,n,selected){
 if(!data||data.error||data.position!==n||!Number.isInteger(data.total)||data.total<n||data.total>target||data.target!==target||typeof data.question!=='string'||typeof data.ar?.question!=='string')return false;
 const count=data.options?.length,k=data.required_selections;
 if(!Number.isInteger(count)||count<2||count>letters.length||!textArray(data.options,count)||!textArray(data.ar.options,count)||!Number.isInteger(k)||k<1||k>count)return false;
 if(data.question_type==='single_answer'?(count!==4||k!==1):(data.question_type!=='multiple_response'||k<2))return false;
 if(selected===null)return !hasReveal(data)&&!hasReveal(data.ar);
 return validIndices(selected,count,k)&&validIndices(data.selected_indices,count,k)&&sameIndices(data.selected_indices,selected)&&validIndices(data.correct_indices,count,k)&&textArray(data.rationales,count)&&textArray(data.ar.rationales,count)&&typeof data.lesson==='string'&&typeof data.ar.lesson==='string';
}
async function load(n,selected=null){
 if(busy)return;busy=true;buttons();showStatus('loading');
 try{const {data,error}=await client.rpc('pmp_mock3_draft_review_v2',{p_position:n,p_choices:selected});if(error)throw Error('connection');
 if(data?.error==='review_access_required'){authorized=false;item=null;choice=[];$('dr-review').hidden=true;$('dr-options').replaceChildren();$('dr-feedback').replaceChildren();$('dr-feedback').hidden=true;$('dr-stem').textContent='';showStatus('denied');$('dr-login').hidden=false;return;}
 if(!validPayload(data,n,selected))throw Error('invalid');
 authorized=true;total=data.total;position=n;choice=selected===null?[]:[...data.selected_indices];item=data;populatePositions();showStatus('');$('dr-login').hidden=true;render();
 if(selected===null){$('dr-counter').focus({preventScroll:true});window.scrollTo(0,0);}else $('dr-feedback').scrollIntoView({block:'start'});
 }catch{showStatus('error');if(!item)$('dr-login').hidden=false;else $('dr-position').value=String(position);}finally{busy=false;buttons();}
}
function populatePositions(){const select=$('dr-position');if(select.options.length!==total){select.replaceChildren();for(let i=1;i<=total;i++){const o=el('option',String(i));o.value=String(i);select.append(o);}}$('dr-progress').textContent=L('المسودات المتاحة: ','Available drafts: ')+total+' / '+target;}
$('dr-position').addEventListener('change',()=>load(Number($('dr-position').value)));$('dr-prev').onclick=()=>load(position-1);$('dr-next').onclick=()=>load(position+1);$('dr-reset').onclick=()=>load(position);$('dr-reveal').onclick=()=>{if(ready()&&!revealed())load(position,[...choice]);};$('lang-ar').onclick=()=>setLanguage('ar');$('lang-en').onclick=()=>setLanguage('en');
setLanguage(lang);
(async()=>{try{client=await createAuthClient();const {data,error}=await client.auth.getUser();if(error||!data?.user||data.user.is_anonymous){showStatus('access');$('dr-login').hidden=false;return;}await load(1);}catch{showStatus('error');$('dr-login').hidden=false;}})();
