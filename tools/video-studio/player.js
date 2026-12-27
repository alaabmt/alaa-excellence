// This function is also embedded, unchanged, in a downloaded learner copy.
// Keep the player independent of editor storage, paths and network access.
function makePlayer(host, lesson, src, options = {}) {
  const $ = s => host.querySelector(s);
  const icons = {
    play:'<path d="M6 4q0-1 1.3-.5l13 7.7q1 .8 0 1.6l-13 7.7Q6 21 6 20Z" fill="currentColor" stroke="none"/>',
    pause:'<path d="M7 4v16M17 4v16" stroke-width="5" stroke-linecap="butt"/>',
    volume:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5ZM15 9q3 3 0 6M18 5.5q6.5 6.5 0 13"/>',
    mute:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5ZM16 9l6 6M22 9l-6 6"/>',
    full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    cc:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 10c-4-3-5 7 0 4m7-4c-4-3-5 7 0 4"/>',
    rewind:'<path d="M3 10a9 9 0 1 1 1.5 7M3 4v6h6"/><text x="6.8" y="16" stroke="none" font-size="9" font-weight="bold" font-family="Arial" fill="currentColor">10</text>'
  };
  const icon = k => '<svg width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>';
  const ctrl = (cls,label,key) => '<button type="button" class="'+cls+'" title="'+label+'" aria-label="'+label+'">'+(key?icon(key):'')+'</button>';
  const pad = n => String(n).padStart(2,'0');
  const clock = t => [Math.floor(t/60),Math.floor(t%60)].map(pad).join(':');
  const norm = s => s.trim().toLowerCase().normalize('NFKC').replace(/[ـً-ْٰ]/g,'').replace(/[أإآ]/g,'ا')
    .replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s+/g,' ');
  const colors = {choice:'#a5a0ff',bool:'#4cdeb8',short:'#ffb05d'};
  host.className='vp';
  host.innerHTML=`
    <style>
      .vp{background:#090e1d;position:relative;isolation:isolate;aspect-ratio:16/9;align-self:center;width:100%;min-width:0;border-radius:17px;overflow:hidden;color:white;text-align:center;box-shadow:0 2px 5px #0001}
      .vp:fullscreen,.vp.vpwide{width:100%;height:100%;border-radius:0}
      .vp.vpwide{position:fixed;inset:0;z-index:10}
      .vp *{box-sizing:border-box}.vp [hidden]{display:none!important}
      .vp video{width:100%;height:100%;position:absolute;inset:0;object-fit:contain;cursor:pointer;background:#090e1d}
      .vp button{cursor:pointer;touch-action:manipulation;display:inline-flex;align-items:center;justify-content:center;border:0;color:inherit;font:inherit;background:none;padding:0}
      .vp button:focus-visible,.vp input:focus-visible{outline:3px solid #9c94ff;outline-offset:2px}
      .vp .big{width:74px;height:74px;border-radius:50%;left:50%;top:50%;transform:translate(-50%,-50%);background:#10132570;backdrop-filter:blur(10px);border:1.5px solid #fffc;position:absolute;box-shadow:0 3px 12px #1010202b}
      .vp .big svg{width:37px;height:37px;margin-left:4px}
      .vp .big:hover{background:#1a1453ad}
      .vp .demo{position:absolute;right:19px;top:17px;font-size:.85rem;background:#0d122677;border:1px solid #fff4;color:white;border-radius:8px;padding:4px 12px;backdrop-filter:blur(6px);pointer-events:none}
      .vp .subtitle{position:absolute;bottom:23%;width:92%;left:4%;pointer-events:none;font-size:clamp(.9rem,1.5vw,1.4rem);line-height:1.85}
      .vp .subtitle span{padding:1px 12px 3px;border-radius:5px;background:#000c;box-decoration-break:clone;-webkit-box-decoration-break:clone}
      .vp .transport{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:30px 16px 10px;background:linear-gradient(transparent,#030819ce);font:500 .91rem/1.5 Arial,sans-serif;transition:opacity .2s}
      .vp.idle .transport:not(:focus-within){opacity:0}
      .vp .scrub{position:absolute;left:2.6%;width:94.8%;top:14px;height:5px;background:#ffffff65;border-radius:8px}
      .vp .scrub input{position:absolute;inset:-8px 0;width:100%;height:21px;margin:0;opacity:0;cursor:pointer;z-index:2}
      .vp .scrub:focus-within{outline:1px solid white;outline-offset:3px}
      .vp .fill{position:absolute;inset:0 auto 0 0;background:#8376ff;border-radius:5px;width:0}
      .vp .fill:after{content:'';width:12px;height:12px;position:absolute;right:0;top:50%;border-radius:50%;background:white;transform:translate(50%,-50%)}
      .vp .dot{width:8px;height:8px;position:absolute;transform:translate(-50%,-50%);top:50%;background:white;border-radius:50%;box-shadow:0 0 0 1.5px #15192f88}
      .vp .transport button{min-width:34px;height:35px;border-radius:6px}
      .vp .transport button:hover{background:#fff2}
      .vp .speed{font-weight:600;padding:0 4px}
      .vp .elapsed{direction:ltr;font-variant-numeric:tabular-nums}
      .vp .transport small{font-size:inherit;color:#e2e5ee}
      .vp .ccOff{opacity:.56}
      .vp .task{position:absolute;inset:0;background:#070e20a8;backdrop-filter:blur(6px);display:flex;padding:16px;overflow:auto;overscroll-behavior:contain}
      .vp .paper{background:#fff;border-radius:16px;padding:22px;color:#151e38;width:min(100%,540px);margin:auto;text-align:start;display:grid;gap:12px;overflow-wrap:anywhere;min-width:0}
      .vp .paper h3{margin:0;font-size:1.25rem;line-height:1.55}
      .vp .paper p{margin:0;line-height:1.6}
      .vp .paper small{color:#5146df;font-weight:bold;font-size:.94rem}
      .vp .paper label{display:flex;align-items:center;gap:10px;border:1px solid #dce1ea;border-radius:9px;padding:8px 12px;cursor:pointer;min-width:0}
      .vp .paper label:has(input:checked){background:#f0eeff;border-color:#5447e5}
      .vp .paper input{accent-color:#5146df;font:inherit}
      .vp .paper input[type=text]{width:100%;padding:8px;border:1px solid #cdd3e0;border-radius:8px}
      .vp .paper button{background:#5146df;color:#fff;padding:10px 14px;font-weight:600;border-radius:10px;font-size:1rem}
      .vp .paper button.review{background:#edecff;color:#483dbd}
      .vp .paper .correct{color:#067457}.vp .paper .wrong{color:#b43624}
      .vp .paper button:disabled{opacity:.55}
      .vp .errorMedia{position:absolute;inset:35% 5% auto;color:white}
      @media(max-width:700px){
        .vp .transport{gap:4px;padding:22px 7px 3px;font-size:12px}
        .vp .transport button{min-width:28px;height:33px}.vp .transport svg{width:19px}
        .vp .scrub{height:4px;top:10px;left:4%;width:92%}
        .vp .big{width:51px;height:51px}.vp .big svg{width:26px}
        .vp .subtitle{bottom:28%;font-size:14px}
        .vp .demo{top:9px;right:10px;font-size:12px;padding:2px 7px}
        .vp:not(:fullscreen):not(.vpwide):has(.task:not([hidden])){aspect-ratio:auto;min-height:315px}
        .vp .task{padding:9px}.vp:not(:fullscreen):not(.vpwide) .task{position:relative}
        .vp .paper{padding:14px;gap:8px}.vp .paper h3{font-size:1.1rem}
      }
    </style>
    <video preload="auto" playsinline disablepictureinpicture aria-label="فيديو الدرس"></video>
    <div class="demo" hidden>درس تجريبي</div>
    <div class="subtitle" hidden><span></span></div>
    ${ctrl('big','تشغيل الفيديو','play')}
    <div class="transport" dir="ltr">
      <div class="scrub"><div class="fill"></div><input aria-label="موضع التشغيل" type="range" min="0" max="100" step="any" value="0"></div>
      ${ctrl('pp','تشغيل','play')}${ctrl('rw','رجوع 10 ثوانٍ','rewind')}${ctrl('vol','كتم الصوت','volume')}
      <span class="elapsed">00:00</span><small>/</small><small class="length"></small>
      <div style="flex:1"></div>${ctrl('speed','سرعة التشغيل')}${ctrl('cc','نص الشرح','cc')}${ctrl('fs','ملء الشاشة','full')}
    </div>
    <div class="task" role="region" aria-label="نشاط الدرس" hidden><form class="paper"></form></div>
    <div class="errorMedia" hidden>تعذر تشغيل هذا الفيديو في المتصفح. جرّب ملفًا آخر.</div>`;
  const v=$('video'), big=$('.big'), pp=$('.pp'), overlay=$('.task'), form=$('.paper'), seek=$('.scrub input');
  const questions=lesson.questions;
  let duration=lesson.duration, index=0, points=0, state='play', captions=true, timer, frame;
  const student=Boolean(options.student);
  const notify=()=>options.progress?.(index,points);
  function wake(){
    host.classList.remove('idle');
    clearTimeout(timer);
    if (!v.paused) timer=setTimeout(()=>host.classList.add('idle'),2600);
  }
  host.onpointermove=host.ontouchstart=wake;
  function toggle(){
    if(state!=='play')return;
    if(!v.paused){v.pause();return;}
    if(student && check())return;
    v.play().catch(e=>{if(e.name!=='AbortError')$('.errorMedia').hidden=false;});
  }
  function jump(t){
    if(state!=='play'||!Number.isFinite(t))return;
    t=Math.max(0,Math.min(t,duration));
    if(student && questions[index] && t>=questions[index].time)t=questions[index].time;
    v.currentTime=t;
    tick();
  }
  function update(){
    const playing=!v.paused;
    big.hidden=playing||state!=='play';
    pp.innerHTML=icon(playing?'pause':'play');
    pp.title=playing?'إيقاف مؤقت':'تشغيل';
    pp.setAttribute('aria-label',pp.title);
    wake();tick();
  }
  function markers(){
    host.querySelectorAll('.dot').forEach(el=>el.remove());
    for(const q of questions){
      const dot=document.createElement('span');
      dot.className='dot';dot.style.left=(q.time/duration*100)+'%';
      dot.style.background=colors[q.type];$('.scrub').append(dot);
    }
  }
  function tick(){
    const time=v.currentTime;
    $('.elapsed').textContent=clock(time);
    $('.length').textContent=clock(duration);
    seek.value=time/duration*100;
    seek.setAttribute('aria-valuetext',clock(time));
    $('.fill').style.width=seek.value+'%';
    const sub=lesson.captions?.find(s=>time>=s[0]&&time<s[1]);
    $('.subtitle').hidden=!captions||!sub;
    if(sub)$('.subtitle span').textContent=sub[2];
    options.tick?.(time);
    if(student)check();
  }
  function loop(){
    if(v.paused)return;
    tick();frame=requestAnimationFrame(loop);
  }
  function part(tag,str,cls=''){
    const el=document.createElement(tag);el.className=cls;el.textContent=str;form.append(el);return el;
  }
  function action(label,fn,cls=''){
    const el=part('button',label,cls);el.type='button';el.onclick=fn;return el;
  }
  function show(phase){
    state=phase;v.pause();overlay.hidden=false;big.hidden=true;form.replaceChildren();overlay.scrollTop=0;
    $('.transport').inert=true;
    form.onsubmit=e=>e.preventDefault();
  }
  function resume(time){
    state='play';overlay.hidden=true;$('.transport').inert=false;
    if(time!=null)v.currentTime=time;
    if(!check())toggle();
  }
  function check(){
    if(state!=='play')return true;
    const q=questions[index];
    if(q&&(v.currentTime+.001>=q.time||v.ended)){
      show('ask');
      v.currentTime=q.time;
      part('small','السؤال '+(index+1)+' من '+questions.length);
      const heading=part('h3',q.prompt);heading.tabIndex=-1;heading.focus({preventScroll:true});
      if(q.type==='short'){
        const input=part('input','');input.type='text';input.name='answer';input.maxLength=200;
        input.setAttribute('aria-label','إجابتك');input.placeholder='اكتب إجابتك هنا';input.required=true;input.pattern='.*\\S.*';input.dir='auto';
      }else{
        q.choices.forEach((c,i)=>{
          const label=part('label',''), radio=document.createElement('input');
          radio.type='radio';radio.value=i;radio.name='answer';radio.required=true;
          const text=document.createElement('bdi');text.textContent=c;label.append(radio,text);
        });
      }
      part('button','تحقق من الإجابة').type='submit';
      form.onsubmit=e=>{
        e.preventDefault();if(state!=='ask')return;
        const a=new FormData(form).get('answer');
        const ok=q.type==='short'?q.choices.some(c=>norm(c)===norm(a)):Number(a)===q.correct;
        if(ok)points++;index++;notify();
        show('feedback');
        part('h3',ok?'إجابة صحيحة':'إجابة غير صحيحة',ok?'correct':'wrong');
        if(!ok)part('p','الإجابة الصحيحة هي '+q.choices[q.correct]+'.');
        if(q.feedback)part('p',q.feedback);
        const next=action('متابعة الدرس',()=>resume());
        if(!ok && q.time>0) action('إعادة المقطع',()=>resume(q.review??Math.max(0,q.time-10)),'review');
        next.focus({preventScroll:true});
      };
      return true;
    }
    if(v.ended){
      show('results');
      const score=questions.length?Math.round(points*100/questions.length):0;
      part('small','اكتمل الدرس');
      if(questions.length){
        part('h3',score>=lesson.pass?'اجتزت الدرس':'لم تبلغ درجة الاجتياز');
        part('p','عدد الإجابات الصحيحة '+points+' من '+questions.length+'. نتيجتك '+score+'٪، ودرجة الاجتياز '+lesson.pass+'٪.');
      }else part('h3','انتهت المشاهدة');
      action('إعادة الدرس',()=>{index=points=0;notify();resume(0);}).focus({preventScroll:true});
      return true;
    }
    return false;
  }
  v.onplay=()=>{if(state!=='play'){v.pause();return;}update();cancelAnimationFrame(frame);loop();};
  v.onpause=v.onended=update;
  v.ontimeupdate=v.onseeking=v.onseeked=tick;
  v.onloadedmetadata=()=>{
    if(Number.isFinite(v.duration)&&v.duration>0)duration=v.duration;
    tick();markers();options.ready?.(v);
  };
  v.onerror=()=>{$('.errorMedia').hidden=false;big.hidden=true;};
  v.onclick=big.onclick=pp.onclick=toggle;
  $('.rw').onclick=()=>jump(v.currentTime-10);
  $('.vol').onclick=()=>{
    v.muted=!v.muted;$('.vol').innerHTML=icon(v.muted?'mute':'volume');
    $('.vol').title=v.muted?'تشغيل الصوت':'كتم الصوت';$('.vol').setAttribute('aria-label',$('.vol').title);
  };
  seek.oninput=()=>jump(Number(seek.value)/100*duration);
  $('.speed').textContent='1×';
  $('.speed').onclick=()=>{
    const rates=[.5,.75,1,1.25,1.5,1.75,2];
    v.playbackRate=rates[(rates.indexOf(v.playbackRate)+1)%rates.length];$('.speed').textContent=v.playbackRate+'×';
  };
  $('.cc').hidden=!lesson.captions;
  $('.cc').onclick=()=>{captions=!captions;$('.cc').classList.toggle('ccOff',!captions);tick();};
  $('.fs').onclick=async()=>{
    if(document.fullscreenElement){await document.exitFullscreen();return;}
    if(host.classList.contains('vpwide')){host.classList.remove('vpwide');return;}
    try{await host.requestFullscreen();}catch{host.classList.add('vpwide');}
  };
  $('.demo').hidden=student||!lesson.demo;
  $('.vol').hidden=Boolean(lesson.demo);
  if(options.poster)v.poster=options.poster;
  v.src=src;markers();notify();tick();
  return {video:v,jump,toggle,markers,dispose(){
    state='disposed';v.pause();clearTimeout(timer);cancelAnimationFrame(frame);
    for(const e of ['pause','play','ended','error','loadedmetadata','timeupdate','seeking','seeked'])v['on'+e]=null;
    v.removeAttribute('src');v.load();host.onpointermove=host.ontouchstart=null;
  }};
}
