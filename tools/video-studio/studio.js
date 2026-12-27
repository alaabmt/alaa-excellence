'use strict';
const $ = id=>document.getElementById(id);
const esc = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
  folder:'<path d="M3 6q0-2 2-2h5l2 3h7q2 0 2 2v9q0 2-2 2H5q-2 0-2-2Z"/><path d="M3 10h18"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  upload:'<path d="M12 15V3m-5 5 5-5 5 5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  eye:'<path d="M2 12Q6 5 12 5t10 7q-4 7-10 7T2 12Z"/><circle cx="12" cy="12" r="3.1"/>',
  edit:'<path d="m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1Zm10-10 5 5"/>',
  saved:'<path d="M6 18a5 5 0 0 1-1-9.8A7 7 0 0 1 18.5 10 4.1 4.1 0 0 1 19 18M9 16l2 2 4-5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m10 2-1 2.6-1.9 1-2.6-.4-2.2 3.6 1.8 2.1v2.2l-1.8 2.1 2.2 3.6 2.6-.4 1.9 1L10 22h4l1-2.6 1.9-1 2.6.4 2.2-3.6-1.8-2.1v-2.2l1.8-2.1-2.2-3.6-2.6.4-1.9-1L14 2Z"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',
  undo:'<path d="M4 11h11a5 5 0 0 1 0 10h-3M9 6l-5 5 5 5" transform="translate(0 -2)"/>',
  redo:'<path d="M20 11H9a5 5 0 0 0 0 10h3M15 6l5 5-5 5" transform="translate(0 -2)"/>',
  fit:'<path d="M3 4v16M21 4v16M6 12h12m-3-3 3 3-3 3m-6-6-3 3 3 3"/>',
  film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/>',
  question:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 1 1 4.2 2.2q-1.7 1-1.7 2.5m0 3h.01"/>',
  choice:'<path d="M10 6h10m-10 6h10m-10 6h10M3 6l1.3 1.3L7.5 4M3 12l1.3 1.3L7.5 10M3 18l1.3 1.3L7.5 16"/>',
  bool:'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.8 2.8 5.4-5.6"/>',
  short:'<path d="M5 8V5h14v3m-7-3v14m-4 0h8"/>',
  more:'<path d="M4 12h.1M12 12h.1M20 12h.1" stroke-width="3.5"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3m-10 0 1 14q0 1 1 1h10q1 0 1-1l1-14m-9 4v7m4-7v7"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1"/>',
  file:'<path d="M5 3h9l5 5v13H5ZM14 3v5h5M9 12h6m-6 4h5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>'
};
const icon=(key,n=20)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[key]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const types={
  choice:{name:'اختيار من متعدد',color:'#5541d6',bg:'#efedff',edge:'#d8d2ff'},
  bool:{name:'صح أو خطأ',color:'#007960',bg:'#ddf8ef',edge:'#aaead6'},
  short:{name:'إجابة قصيرة',color:'#b44e04',bg:'#fff0dc',edge:'#ffdaac'}
};
function tone(q){
  const t=types[q.type];return '--color:'+t.color+';--bg:'+t.bg+';--edge:'+t.edge;
}
const SAMPLE={
  demo:true,id:'demo',title:'رحلة في المجموعة الشمسية',duration:48,pass:75,
  captions:[
    [0.8,5,'زحل سادس الكواكب بُعدًا عن الشمس.'],
    [5,11.9,'تتكوّن حلقات زحل من قطع من الجليد والصخور والغبار.'],
    [12,17.5,'المشتري أكبر كواكب المجموعة الشمسية.'],
    [17.5,23.9,'البقعة الحمراء الكبرى على المشتري عاصفة هائلة.'],
    [24,30,'يُعرف المريخ بالكوكب الأحمر.'],
    [30,35.9,'يكتسب المريخ لونه من أكاسيد الحديد في تربته.'],
    [36,41.5,'نبتون هو الكوكب الثامن والأبعد عن الشمس.'],
    [41.5,47.9,'تتحرّك الرياح في غلاف نبتون الجوي بسرعات هائلة.']
  ],
  questions:[
    {time:8,review:1,type:'choice',prompt:'ممّ تتكوّن حلقات زحل؟',choices:['من الغازات فقط','من الجليد والصخور والغبار','من الماء السائل'],correct:1,feedback:'تدور حول زحل قطع جليدية وصخرية متفاوتة الحجم، يصاحبها الغبار.'},
    {time:19,review:12,type:'bool',prompt:'المشتري أكبر كواكب المجموعة الشمسية.',choices:['صح','خطأ'],correct:0,feedback:'يتفوّق المشتري في الحجم على جميع الكواكب الأخرى في مجموعتنا الشمسية.'},
    {time:31,review:24,type:'short',prompt:'ما اسم الكوكب الأحمر؟',choices:['المريخ','مريخ'],correct:0,feedback:'تمنح أكاسيد الحديد تربة المريخ لونها الأحمر.'},
    {time:42,review:36,type:'choice',prompt:'أيّ الكواكب أبعد عن الشمس؟',choices:['زحل','المشتري','نبتون','المريخ'],correct:2,feedback:'نبتون هو الكوكب الثامن في ترتيب الكواكب من الشمس.'}
  ]
};
const DEMO_SRC='media/space.mp4', COVER='media/cover.jpg', STRIP='media/strip.jpg';
const copy=x=>JSON.parse(JSON.stringify(x));
const uid=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const clock=(t,precise=false)=>{
  const ticks=Math.round(Math.max(0,t)*10);
  return [Math.floor(ticks/600),Math.floor(ticks/10)%60].map(n=>String(n).padStart(2,'0')).join(':')+
    (precise&&ticks%10?'.'+ticks%10:'');
};
function parseClock(str){
  const value=str.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.');
  if(!/^(?:\d+:[0-5]?\d|\d+)(?:\.\d)?$/.test(value))return NaN;
  return value.split(':').reduce((t,n)=>60*t+Number(n),0);
}
let lesson=copy(SAMPLE), media=null, url=DEMO_SRC, player, preview=false, returnTo=0;
let historyBack=[],historyNext=[],toastTimer,storeDB,volatile=false;
let clips=new Map(), localMedia=new Map(), saveQueue=Promise.resolve();
const modal=$('modal');
function toast(msg){
  clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').hidden=false;
  toastTimer=setTimeout(()=>$('toast').hidden=true,4200);
}
function saveLabel(text,warn=false){
  $('status').classList.toggle('warn',warn);
  $('status').innerHTML=(warn?'':icon('saved',19))+esc(text);
}
function dismiss(){modal.close();}
function dialog(title,body,submit,action='حفظ',extra=''){
  if(player)player.video.pause();
  modal.innerHTML=`<form id="form"><div class="modalhead"><h2 id="modalHeading">${esc(title)}</h2>
    <button class="tool" id="cancelX" type="button" aria-label="إغلاق">${icon('close')}</button></div>
    <div class="content">${body}<div class="error" role="alert" id="error" hidden></div></div>
    ${submit?`<div class="actions"><button class="${action==='حذف'?'danger':'primary'}" type="submit">${action}</button>
    <button id="cancel" class="outline" type="button">إلغاء</button>${extra}</div>`:''}</form>`;
  $('cancelX').onclick=dismiss;
  if(submit)$('cancel').onclick=dismiss;
  $('form').onsubmit=async e=>{
    e.preventDefault();
    if(!submit)return;
    const b=e.currentTarget.querySelector('[type=submit]');b.disabled=true;
    try{await submit();}catch(err){showError(err.message);}finally{b.disabled=false;}
  };
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function showError(msg){
  $('error').hidden=false;$('error').textContent=msg;$('error').scrollIntoView({block:'center'});
}
function confirmDelete(text,fn){
  dialog('تأكيد الحذف','<p>'+esc(text)+'</p>',()=>{dismiss();fn();},'حذف');
}
function menuItem(id,key,title,note=''){
  return '<button type="button" id="'+id+'">'+icon(key,22)+'<span>'+esc(title)+
    (note?'<small class="itemDetails">'+esc(note)+'</small>':'')+'</span></button>';
}

// Metadata and video blobs are kept apart so that editing a question never copies a large video.
function openDatabase(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('tamayuz-video-studio',1);
    req.onupgradeneeded=()=>['lessons','videos'].forEach(name=>req.result.createObjectStore(name));
    req.onerror=req.onblocked=()=>reject(new Error('storage'));
    req.onsuccess=()=>resolve(req.result);
  });
}
function transaction(names,mode,work){
  return new Promise((resolve,reject)=>{
    const tx=storeDB.transaction(names,mode);
    tx.onabort=tx.onerror=()=>reject(tx.error);
    const req=work(key=>tx.objectStore(key));
    tx.oncomplete=()=>resolve(req?.result);
  });
}
function fetchStore(name,key){
  return transaction([name],'readonly',s=>key?s(name).get(key):s(name).getAll());
}
function persist(withVideo=false){
  const data=copy(lesson),file=media;data.modified=Date.now();clips.set(data.id,data);
  if(withVideo&&file)localMedia.set(data.id,file);
  saveLabel('جارٍ الحفظ…');
  saveQueue=saveQueue.then(async()=>{
    try{
      const include=localMedia.has(data.id);
      await transaction(['lessons','videos'],'readwrite',s=>{
        if(include)s('videos').put(localMedia.get(data.id),data.id);
        s('lessons').put(data,data.id);
      });
      if(include)localMedia.delete(data.id);
      try{localStorage.setItem('tamayuz-last-video',data.id);}catch{}
      if(lesson.id===data.id){volatile=false;saveLabel('محفوظ على هذا الجهاز');}
    }catch{
      if(lesson.id===data.id){
        volatile=true;saveLabel('لم يُحفظ محليًا. صدّر نسخة قبل المغادرة.',true);
      }
    }
  });
  return saveQueue;
}
window.addEventListener('beforeunload',e=>{if(volatile||localMedia.size){e.preventDefault();e.returnValue=true;}});
function change(fn){
  historyBack.push(copy(lesson));if(historyBack.length>60)historyBack.shift();
  historyNext=[];fn();lesson.questions.sort((a,b)=>a.time-b.time);
  render();persist();
}
function undo(from,to){
  if(!from.length)return;
  to.push(copy(lesson));lesson=from.pop();mount(lastTime);render();persist();
}
$('undo').onclick=()=>undo(historyBack,historyNext);
$('redo').onclick=()=>undo(historyNext,historyBack);
let lastTime=0;
function mount(at=0){
  player?.dispose();
  const opt={student:preview,poster:lesson.demo?COVER:null,
    tick:t=>{if(!preview)moveNeedle(t);},
    ready:v=>{if(at>0)v.currentTime=Math.min(at,v.duration);},
    progress:i=>{
      if(preview)$('studentInfo').innerHTML='<span>الأسئلة المجاب عنها '+i+' من '+lesson.questions.length+'</span>'+
        (lesson.questions.length?'<span>درجة الاجتياز '+lesson.pass+'٪</span>':'');
    }};
  player=makePlayer($('player'),lesson,url,opt);
}
async function switchLesson(data,file){
  if(!data.demo&&!file)throw Error('لم يُعثر على الفيديو. افتح النسخة الاحتياطية واختر الفيديو الأصلي.');
  if(url.startsWith('blob:'))URL.revokeObjectURL(url);
  historyBack=[];historyNext=[];lesson=copy(data);media=file||null;url=file?URL.createObjectURL(file):DEMO_SRC;
  $('zoom').value='1';$('track').style.width='';$('scroll').scrollLeft=0;
  mount();$('zoom').oninput();render();drawFrames();await persist(Boolean(file&&!clips.has(lesson.id)));
}
async function openClip(data){
  await saveQueue;
  const file=data.demo?null:localMedia.get(data.id)||await fetchStore('videos',data.id);
  await switchLesson(data,file);
}
function togglePreview(on){
  if(on)returnTo=player.video.currentTime;
  preview=on;
  document.body.classList.toggle('preview',on);
  $('back').hidden=!on;$('studentInfo').hidden=!on;
  $('rename').disabled=on;
  $('rename').style.opacity=1;
  mount(on?0:returnTo);
  if(on)player.toggle();else{layout();$('preview').focus({preventScroll:true});}
  window.scrollTo(0,0);
}
$('preview').onclick=()=>togglePreview(true);
$('back').onclick=()=>togglePreview(false);
function render(){
  $('lessonName').textContent=lesson.title;
  $('undo').disabled=!historyBack.length;$('redo').disabled=!historyNext.length;
  $('count').textContent=lesson.questions.length;
  $('questions').innerHTML=lesson.questions.map((q,i)=>`
    <div class="item" style="${tone(q)}">
      <button class="editQ" title="${esc(q.prompt)}" aria-label="تعديل السؤال ${i+1} عند ${clock(q.time,true)}، ${esc(q.prompt)}">
        <span class="qicon">${icon(q.type,22)}</span>
        <span class="info"><span class="badge">${types[q.type].name}<time dir="ltr">${clock(q.time,true)}</time></span>
          <bdi class="prompt">${esc(q.prompt)}</bdi>
        </span>
      </button>
      <button class="tool" aria-label="خيارات السؤال ${i+1}" title="خيارات السؤال">${icon('more')}</button>
    </div>`).join('')||'<div class="empty">'+icon('question',32)+'<b>أضف سؤالك الأول</b>شغّل الفيديو، ثم اختر «إضافة سؤال» عند اللحظة المناسبة.</div>';
  document.querySelectorAll('.item').forEach((el,i)=>{
    el.firstElementChild.onclick=()=>{player.video.pause();player.jump(lesson.questions[i].time);editQuestion(i);};
    el.lastElementChild.onclick=()=>questionActions(i);
  });
  player.markers();layout();
}
function questionActions(i){
  const q=lesson.questions[i];
  dialog('خيارات السؤال',`<p>${esc(q.prompt)}</p><div class="menu">`+
    menuItem('go','clock','الانتقال إلى '+clock(q.time,true))+menuItem('edit','edit','تعديل السؤال')+
    menuItem('duplicate','copy','نسخ السؤال')+menuItem('delete','trash','حذف السؤال')+'</div>');
  $('go').onclick=()=>{dismiss();player.jump(q.time);};
  $('edit').onclick=()=>editQuestion(i);
  $('duplicate').onclick=()=>editQuestion(-1,q);
  $('delete').onclick=()=>removeQuestion(i);
}
function removeQuestion(i){
  confirmDelete('هل تريد حذف السؤال «'+lesson.questions[i].prompt+'»؟',()=>change(()=>lesson.questions.splice(i,1)));
}
function settings(titleOnly=false){
  dialog(titleOnly?'تعديل عنوان الدرس':'إعدادات الدرس',`
    <label>عنوان الدرس<input id="titleInput" maxlength="100" value="${esc(lesson.title)}" required autofocus></label>
    <div ${titleOnly?'hidden':''}><label>درجة الاجتياز من 100<input type="number" dir="ltr" id="pass" min="0" max="100" value="${lesson.pass}" required></label>
    <p class="note">لكل سؤال درجة واحدة. تتوقف المشاهدة عند كل سؤال حتى يجيب المتدرب.</p></div>`,()=>{
      const title=$('titleInput').value.trim();if(!title)throw Error('أدخل عنوان الدرس.');
      change(()=>{lesson.title=title;lesson.pass=Number($('pass').value);});dismiss();
    });
}
$('settings').onclick=()=>settings();
$('rename').onclick=()=>settings(true);

function validate(q,duration){
  const valid=(x,n)=>typeof x==='string'&&x.trim().length>0&&x.length<=n;
  if(!Number.isFinite(q.time)||q.time<0||q.time>=duration)
    throw Error('أدخل وقتًا يسبق نهاية الفيديو، مثل 00:05 أو عدد الثواني.');
  if(q.review!=null&&(!Number.isFinite(q.review)||q.review<0||q.review>=q.time))
    throw Error('يجب أن يسبق وقت المراجعة وقت السؤال.');
  if(!Object.hasOwn(types,q.type)||!valid(q.prompt,400)||typeof q.feedback!=='string'||q.feedback.length>600)
    throw Error('تحقق من نص السؤال والشرح.');
  if(!Array.isArray(q.choices)||q.choices.length<(q.type==='short'?1:2)||q.choices.length>6||
     !q.choices.every(c=>valid(c,200))||new Set(q.choices).size!==q.choices.length||
     !Number.isInteger(q.correct)||q.correct<0||q.correct>=q.choices.length||
     (q.type==='bool'&&q.choices.join('|')!=='صح|خطأ'))
    throw Error('أدخل إجابات مختلفة وحدد الإجابة الصحيحة. الحد الأقصى ست إجابات.');
}
const snap=t=>Math.max(0,Math.min(Math.round(t*10)/10,(Math.ceil(lesson.duration*10)-1)/10));
function editQuestion(i=-1,duplicate){
  const orig=lesson.questions[i];
  const q=copy(orig||duplicate||{type:'choice',prompt:'',feedback:'',choices:['','',''],correct:0});
  if(!orig&&lesson.questions.length>=2000){toast('بلغ الدرس الحد الأقصى وهو 2000 سؤال.');return;}
  if(!orig){q.time=snap(duplicate?duplicate.time+3:player.video.currentTime);q.review=null;}
  dialog(orig?'تعديل السؤال':'إضافة سؤال',`
    <div class="line">
      <label>نوع السؤال<select id="type">${Object.entries(types).map(([key,t])=>'<option value="'+key+'">'+t.name+'</option>').join('')}</select></label>
      <label>وقت الظهور<input dir="ltr" id="when" value="${clock(q.time,true)}" required></label>
    </div>
    <label>نص السؤال<textarea id="prompt" rows="2" maxlength="400" required placeholder="اكتب سؤالك هنا…" autofocus>${esc(q.prompt)}</textarea></label>
    <div id="answers"></div>
    <label>شرح الإجابة <small>اختياري</small><textarea rows="2" id="feedback" maxlength="600" placeholder="يظهر للمتدرب بعد الإجابة">${esc(q.feedback)}</textarea></label>
    <label>بداية المقطع للمراجعة عند الخطأ <small>اختياري</small>
      <input dir="ltr" id="review" value="${q.review==null?'':clock(q.review,true)}" placeholder="00:00">
      <small>اتركه فارغًا لعرض الثواني العشر السابقة للسؤال.</small>
    </label>`,()=>{
      q.type=$('type').value;q.prompt=$('prompt').value.trim();q.time=parseClock($('when').value);
      q.review=$('review').value.trim()?parseClock($('review').value):null;
      q.feedback=$('feedback').value.trim();
      q.choices=q.type==='short'?$('short').value.split(/[،,]/).map(c=>c.trim()).filter(Boolean):
        q.type==='bool'?['صح','خطأ']:Array.from(document.querySelectorAll('.answer'),el=>el.value.trim());
      q.correct=q.type==='short'?0:Number(document.querySelector('[name=correct]:checked')?.value);
      validate(q,lesson.duration);
      change(()=>{if(orig)lesson.questions[i]=q;else lesson.questions.push(q);});
      dismiss();player.jump(q.time);toast(orig?'حُفظ التعديل':'أُضيف السؤال عند '+clock(q.time,true));
    },orig?'حفظ التعديلات':'حفظ السؤال',orig?'<button type="button" class="tool trash" id="remove" aria-label="حذف السؤال">'+icon('trash')+'</button>':'');
  if(orig)$('remove').onclick=()=>removeQuestion(i);
  $('type').value=q.type;
  let choices=q.type==='choice'?q.choices.slice():['','',''];
  let correct=q.type==='choice'?q.correct:0;
  function readChoices(){
    choices=Array.from(document.querySelectorAll('.answer'),el=>el.value);
    correct=Number(document.querySelector('[name=correct]:checked')?.value)||0;
  }
  function options(){
    const type=$('type').value;
    const radio=(i,checked)=>'<input type="radio" name="correct" aria-label="تحديد الإجابة '+(i+1)+' كإجابة صحيحة" value="'+i+'" '+(checked?'checked':'')+'>';
    if(type==='short'){
      $('answers').innerHTML='<label>الإجابات المقبولة<input id="short" required maxlength="1205" value="'+esc(q.type===type?q.choices.join('، '):'')+'" placeholder="المريخ، مريخ"></label><p class="note">افصل بين الإجابات بفاصلة. يتجاهل التصحيح التشكيل والفرق بين أ، إ، آ، ا.</p>';return;
    }
    if(type==='bool'){
      $('answers').innerHTML='<div class="label">الإجابة الصحيحة</div>'+['صح','خطأ'].map((c,i)=>'<label class="choice">'+radio(i,(q.type===type?q.correct:0)===i)+c+'</label>').join('');return;
    }
    $('answers').innerHTML='<div class="label">الخيارات <small class="note">حدّد الدائرة بجوار الإجابة الصحيحة</small></div>'+
      choices.map((c,i)=>`<div class="choice">${radio(i,correct===i)}<input class="answer" type="text" dir="auto" maxlength="200" value="${esc(c)}" required aria-label="الخيار ${i+1}" placeholder="الخيار ${i+1}">
      ${choices.length>2?'<button type="button" class="tool" aria-label="حذف الخيار '+(i+1)+'">'+icon('close',17)+'</button>':''}</div>`).join('')+
      (choices.length<6?'<button type="button" id="extra" class="link">'+icon('plus',16)+'إضافة خيار</button>':'');
    if($('extra'))$('extra').onclick=()=>{readChoices();choices.push('');options();document.querySelectorAll('.answer')[choices.length-1].focus();};
    document.querySelectorAll('.choice button').forEach((b,i)=>b.onclick=()=>{
      readChoices();choices.splice(i,1);if(correct===i)correct=0;else if(correct>i)correct--;options();
    });
  }
  $('type').onchange=()=>{if(document.querySelector('.answer'))readChoices();options();};options();
}
$('add').onclick=()=>editQuestion();

// The time axis always runs left to right, including in the Arabic layout.
let drag=null;
function moveNeedle(t){
  lastTime=t;
  $('time').textContent=clock(t,true);
  $('needle').style.left=t/lesson.duration*100+'%';
  const sc=$('scroll'),x=$('track').clientWidth*t/lesson.duration;
  if(!drag&&(x<sc.scrollLeft||x>sc.scrollLeft+sc.clientWidth-8))sc.scrollLeft=x-sc.clientWidth*.25;
}
function layout(){
  if(preview)return;
  const w=$('track').clientWidth;if(!w)return;
  const steps=Math.max(2,Math.floor(w/90));
  const step=[1,2,3,4,5,6,8,10,12,15,20,30,45,60,120,180,300,600,900,1800,3600].find(s=>s>=lesson.duration/steps)||Math.ceil(lesson.duration/steps);
  let ticks='';
  for(let i=0;i*step/4<lesson.duration;i++){
    const t=i*step/4,x=t/lesson.duration;
    if(i%4===0&&(i===0||w*(1-x)>68))ticks+='<span style="left:'+x*100+'%">'+clock(t)+'</span>';
    ticks+='<i style="left:'+x*100+'%"></i>';
  }
  $('ruler').innerHTML=ticks+'<span style="left:100%">'+clock(lesson.duration)+'</span>';
  const lanes=[];
  $('cues').innerHTML=lesson.questions.map((q,i)=>{
    const pct=q.time/lesson.duration*100;
    const center=Math.max(43,Math.min(w-43,w*pct/100));
    let lane=lanes.findIndex(x=>x<center-89);if(lane<0)lane=lanes.length;
    lanes[lane]=center;
    return `<button class="marker" dir="rtl" style="${tone(q)};left:${center}px;transform:translateX(-50%);top:${lane*39}px" data-i="${i}"
      title="${clock(q.time,true)} · ${esc(q.prompt)} · اسحب لتغيير الوقت" aria-label="تعديل السؤال ${i+1} عند ${clock(q.time,true)}">
      <span>سؤال ${i+1}</span>${icon(q.type,17)}</button>`;
  }).join('');
  $('cues').style.height=Math.max(34,lanes.length*39-5)+'px';
  moveNeedle(lastTime);
}
function pointerTime(e){
  const r=$('track').getBoundingClientRect();
  return Math.max(0,Math.min(lesson.duration,(e.clientX-r.left)/r.width*lesson.duration));
}
$('track').onpointerdown=e=>{
  if(e.button!==0||drag)return;
  player.video.pause();
  const el=e.target.closest('.marker');
  const pan=!el&&e.pointerType==='touch'&&Number($('zoom').value)>1;
  drag={el,pan,x:e.clientX,id:e.pointerId,from:pointerTime(e)};
  $('track').setPointerCapture(e.pointerId);
  if(!el&&!drag.pan)player.jump(drag.from);
};
$('track').onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id||drag.pan)return;
  const time=pointerTime(e);
  if(!drag.el){player.jump(time);return;}
  if(Math.abs(drag.x-e.clientX)<4&&!drag.moved)return;
  drag.moved=true;
  drag.to=snap(lesson.questions[Number(drag.el.dataset.i)].time+time-drag.from);
  drag.el.style.left='clamp(35px,'+(drag.to/lesson.duration*100)+'%,100% - 35px)';
  drag.el.classList.add('dragging');
  player.jump(drag.to);
};
$('track').onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const {el,moved,to,pan,x,from}=drag;drag=null;
  if(pan&&Math.abs(x-e.clientX)<6)player.jump(from);
  if(!el)return;
  const i=Number(el.dataset.i);
  if(!moved){player.jump(lesson.questions[i].time);editQuestion(i);return;}
  change(()=>{const q=lesson.questions[i];q.time=to;if(q.review>=to)q.review=null;});
  toast('وقت السؤال الآن '+clock(to,true));
};
$('track').onpointercancel=()=>{drag=null;layout();};
$('track').onclick=e=>{
  const el=e.target.closest('.marker');if(el&&e.detail===0)editQuestion(Number(el.dataset.i));
};
$('zoom').oninput=()=>{
  $('track').style.touchAction=Number($('zoom').value)>1?'auto':'pan-y';
  $('track').style.width='calc('+Number($('zoom').value)*100+'% - 14px)';
  $('out').disabled=Number($('zoom').value)<=1;$('in').disabled=Number($('zoom').value)>=6;layout();
};
$('in').onclick=()=>{$('zoom').stepUp();$('zoom').oninput();};
$('out').onclick=()=>{$('zoom').stepDown();$('zoom').oninput();};
$('fit').onclick=()=>{$('zoom').value=1;$('zoom').oninput();};
new ResizeObserver(layout).observe($('scroll'));
$('time').onclick=()=>{
  dialog('الانتقال إلى وقت محدد','<label>الدقائق والثواني<input id="goto" value="'+clock(lastTime,true)+'" dir="ltr" required autofocus></label>',()=>{
    const t=parseClock($('goto').value);
    if(!Number.isFinite(t)||t<0||t>lesson.duration)throw Error('اختر وقتًا ضمن مدة الفيديو.');
    dismiss();player.jump(t);
  },'انتقال');
};
let releaseThumbs=()=>{};
function drawFrames(){
  releaseThumbs();
  const c=$('frames'),ctx=c.getContext('2d'),n=16;
  c.width=n*176;c.height=99;
  if(lesson.demo){
    const img=new Image();img.onload=()=>ctx.drawImage(img,0,0,c.width,c.height);img.src=STRIP;
    releaseThumbs=()=>{img.onload=null;};return;
  }
  const v=document.createElement('video');v.muted=true;v.playsInline=true;
  let i=0;
  releaseThumbs=()=>{v.onloadeddata=v.onseeked=null;v.removeAttribute('src');v.load();};
  const next=()=>{v.currentTime=lesson.duration*(i+.4)/n;};
  v.onloadeddata=()=>{v.onloadeddata=null;next();};
  v.onseeked=()=>{
    const w=v.videoWidth,h=v.videoHeight,scale=Math.max(176/w,99/h);
    ctx.drawImage(v,(w-176/scale)/2,(h-99/scale)/2,176/scale,99/scale,i*176,0,176,99);
    if(++i<n)next();else releaseThumbs();
  };
  v.src=url;
}

function inspectVideo(file){
  return new Promise((resolve,reject)=>{
    const video=document.createElement('video'),src=URL.createObjectURL(file);
    const timeout=setTimeout(done,20000);
    function done(){
      const d=video.duration,ok=video.videoWidth>0&&Number.isFinite(d)&&d>.1&&!video.error;
      video.onloadeddata=video.onerror=null;clearTimeout(timeout);
      video.removeAttribute('src');video.load();URL.revokeObjectURL(src);
      if(ok)resolve(d);else reject(new Error('تعذّرت قراءة الفيديو. جرّب ملف MP4 بترميز H.264 أو WebM متوافقًا مع متصفحك.'));
    }
    video.muted=true;video.playsInline=true;video.preload='auto';
    video.onloadeddata=video.onerror=done;video.src=src;
  });
}
let pending=null;
function chooseFile(data=null){
  player.video.pause();pending=data;$('mediaInput').value='';$('mediaInput').click();
}
$('new').onclick=()=>chooseFile();
$('mediaInput').onchange=async()=>{
  const file=$('mediaInput').files[0];if(!file)return;
  const data=pending;pending=null;
  try{
    const d=await inspectVideo(file);
    if(data&&(Math.abs(d-data.duration)>.25||file.size!==data.size))
      throw Error('الملف مختلف عن الفيديو الأصلي. اختر الملف الذي صدّرت أسئلته.');
    if(data)data.questions.forEach(q=>validate(q,d));
    const lessonData=data||{title:file.name.replace(/\.[^.]+$/,'').slice(0,100)||'درس جديد',pass:75,questions:[]};
    Object.assign(lessonData,{id:uid(),demo:false,fileName:file.name,size:file.size,duration:d});
    dismiss();await switchLesson(lessonData,file);
    toast('فتحنا درسًا جديدًا. يمكنك الآن إضافة الأسئلة.');
  }catch(e){if(modal.open)showError(e.message);else toast(e.message);}
};
function showLibrary(){
  const list=[...clips.values()].sort((a,b)=>b.modified-a.modified);
  dialog('دروسي',`<p class="note">تُحفظ الدروس والفيديوهات في هذا المتصفح على جهازك. احتفظ بالفيديو الأصلي وصدّر الأسئلة قبل مسح بيانات الموقع أو تغيير الجهاز.</p>
    <div class="menu">${menuItem('create','upload','فيديو جديد')}${menuItem('restore','file','استيراد ملف الأسئلة')}${menuItem('resetSample','copy','فتح نسخة جديدة من الدرس التجريبي')}</div>
    <h3>الدروس المحلية</h3><div class="menu">`+list.map((item,i)=>`
      <div class="saved">${menuItem('open'+i,'film',item.title,(item.id===lesson.id?'مفتوح الآن · ':'')+clock(item.duration)+' · عدد الأسئلة '+item.questions.length)}
      <button class="trash" type="button" id="del${i}" title="حذف الدرس" aria-label="حذف ${esc(item.title)}">${icon('trash',19)}</button></div>`).join('')+'</div>');
  $('create').onclick=()=>chooseFile();
  $('restore').onclick=()=>{$('jsonInput').value='';$('jsonInput').click();};
  $('resetSample').onclick=()=>{dismiss();switchLesson({...SAMPLE,id:uid()});};
  list.forEach((item,i)=>{
    $('open'+i).onclick=async()=>{try{await openClip(item);dismiss();}catch{showError('تعذر فتح الفيديو، اختر النسخة الاحتياطية والملف الأصلي.');}};
    $('del'+i).onclick=()=>dialog('حذف الدرس','<p>سيُحذف درس «'+esc(item.title)+'» وأسئلته ونسخة الفيديو المحفوظة في المتصفح. سيبقى ملف الفيديو الأصلي على جهازك.</p>',async()=>{
      await saveQueue;
      if(storeDB)await transaction(['lessons','videos'],'readwrite',s=>{
        s('lessons').delete(item.id);s('videos').delete(item.id);
      });
      clips.delete(item.id);localMedia.delete(item.id);
      if(item.id===lesson.id){
        const other=clips.values().next().value;
        if(other)await openClip(other);else await switchLesson(SAMPLE);
      }
      dismiss();toast('حُذف الدرس من هذا المتصفح.');
    },'حذف');
  });
}
$('library').onclick=showLibrary;

function transferData(){
  const {title,pass,questions,demo,fileName,size,duration}=lesson;
  return {format:'tamayuz-video-v1',title,pass,questions,demo,fileName,size,duration};
}
function parseImport(raw){
  const v=JSON.parse(raw);
  if(v?.format!=='tamayuz-video-v1'||typeof v.title!=='string'||!v.title.trim()||v.title.length>100||
    typeof v.demo!=='boolean'||!Number.isInteger(v.pass)||v.pass<0||v.pass>100||
    !Number.isFinite(v.duration)||v.duration<=0||!Array.isArray(v.questions)||v.questions.length>2000||
    (v.demo?v.duration!==SAMPLE.duration:!Number.isSafeInteger(v.size)||typeof v.fileName!=='string'))
    throw Error('ملف غير صالح. اختر ملف الأسئلة الذي صدّرته من المحرر.');
  const questions=v.questions.map(q=>{
    validate(q,v.duration);
    const {type,prompt,time,choices,correct,feedback,review}=q;
    return {type,prompt,time,choices,correct,feedback,review};
  }).sort((a,b)=>a.time-b.time);
  const {title,pass,demo,fileName,size,duration}=v;
  return {id:uid(),title,pass,demo,fileName,size,duration,questions,...(demo?{captions:SAMPLE.captions}:{})};
}
$('jsonInput').onchange=async()=>{
  const f=$('jsonInput').files[0];if(!f)return;
  try{
    if(f.size>16000000)throw Error();
    const v=parseImport(await f.text());
    if(v.demo){dismiss();await switchLesson(v);toast('استوردنا الدرس بنجاح.');}
    else{
      dialog('اختر الفيديو الأصلي','<p>تحتاج أسئلة الدرس إلى الفيديو «<bdi>'+esc(v.fileName)+'</bdi>». سيُفتح الدرس في نسخة مستقلة.</p><button type="button" id="attach" class="primary">اختيار الفيديو</button>');
      $('attach').onclick=()=>chooseFile(v);
    }
  }catch{showError('تعذر استيراد الملف. اختر ملف أسئلة صالحًا من هذا المحرر.');}
};
function download(parts,type,extension){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(parts,{type}));
  a.download=lesson.title.replace(/[\\/:*?"<>|]/g,'-')+'.'+extension;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
function asDataURL(file){
  return new Promise((resolve,reject)=>{
    const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('تعذر قراءة الفيديو.'));r.readAsDataURL(file);
  });
}
async function standalone(){
  const data={...transferData(),captions:lesson.captions};
  delete data.fileName;
  const source=media||await (async()=>{
    const r=await fetch(DEMO_SRC);if(!r.ok)throw Error('تعذر تحميل فيديو الدرس التجريبي.');
    return r.blob();
  })();
  if(source.size>100*1024*1024)throw Error('تصدير نسخة المتدرب متاح للفيديوهات حتى 100 ميغابايت. يمكنك تصدير الأسئلة لأي حجم.');
  const mime=['video/mp4','video/webm','video/ogg','video/quicktime'].includes(source.type)?source.type:'video/mp4';
  const encoded=(await asDataURL(source)).split(',')[1];
  const json=JSON.stringify(data).replace(/</g,'\\u003c');
  download([`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(data.title)}</title>
    <style>body{background:#f5f7fc;color:#151e38;margin:4vh auto;padding:0 3%;font:16px/1.6 Tahoma,Arial,sans-serif;max-width:1000px}h1{font-size:1.45rem;overflow-wrap:anywhere}p{color:#50607a}</style>
    <h1 dir="auto">${esc(data.title)}</h1><div id="lesson"></div><p id="done"></p>
    <script>${makePlayer.toString()}
    const lesson=${json};
    makePlayer(document.getElementById('lesson'),lesson,'data:${mime};base64,`,encoded,`',{student:true,progress:i=>{
      document.getElementById('done').textContent=lesson.questions.length?'الأسئلة المجاب عنها '+i+' من '+lesson.questions.length+' · درجة الاجتياز '+lesson.pass+'٪':'';
    }});<\/script></html>`],'text/html;charset=utf-8','html');
}
$('export').onclick=()=>{
  dialog('تصدير الدرس',`<div class="menu">
    ${menuItem('studentDownload','film','نسخة المتدرب (HTML)','ملف واحد يشمل الفيديو والأسئلة ويعمل دون إنترنت. الحد الأقصى للفيديو 100 ميغابايت.')}
    ${menuItem('backup','file','نسخة الأسئلة (JSON)','تشمل الإعدادات والتوقيتات دون الفيديو. يمكنك استعادتها من «دروسي» مع الفيديو الأصلي.')}
    </div><p class="note">نسخة المتدرب مخصّصة للتدريب الذاتي. يمكن الاطلاع على الإجابات في الملف، ولا تُرسل النتائج إلى المدرب.</p>`);
  $('backup').onclick=()=>{download([JSON.stringify(transferData(),null,2)],'application/json','json');dismiss();};
  $('studentDownload').onclick=async e=>{
    const b=e.currentTarget;b.disabled=true;
    try{await standalone();dismiss();}catch(err){showError(err.message||'تعذر التصدير.');}finally{b.disabled=false;}
  };
};
document.addEventListener('keydown',e=>{
  if(modal.open||e.target.closest('input,button,select,textarea,a')||!player)return;
  if(e.code==='Space'){e.preventDefault();player.toggle();}
  if(e.key==='Escape'&&preview&&!document.fullscreenElement)togglePreview(false);
  if(!preview&&(e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){
    e.preventDefault();$(e.shiftKey?'redo':'undo').click();
  }
});
async function init(){
  try{
    storeDB=await openDatabase();
    const data=await fetchStore('lessons');
    clips=new Map(data.map(item=>[item.id,item]));
    let recent;
    try{recent=localStorage.getItem('tamayuz-last-video');}catch{}
    const current=clips.get(recent)||data.sort((a,b)=>b.modified-a.modified)[0];
    if(current){await openClip(current);return;}
  }catch{
    if(clips.size)toast('تعذّرت استعادة آخر درس. يمكنك فتح درس آخر من «دروسي».');
  }
  await switchLesson({...SAMPLE,id:clips.has('demo')?uid():'demo'});
}
init();
