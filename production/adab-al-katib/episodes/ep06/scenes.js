// مشاهد الحلقة 6 — كل توقيت مأخوذ من كلمات الصوت النهائي (narration-v2) كما في audio/timings.json
const G='#f1d597',L=(a,b,t)=>a+(b-a)*t;
const who=(root,at)=>H.add(root,`<img src="${CFG_.portrait}" style="width:130px;height:130px;border-radius:50%;border:5px solid #b18a45;object-fit:cover;object-position:50% 14%"><div style="text-align:right"><div style="font-size:46px;font-weight:700">د. علاء محمد أحمد</div><div style="font-size:34px;color:#d9ebff;direction:ltr;text-align:right">tamayuz10x.com</div></div>`,'left:130px;width:820px;display:flex;align-items:center;justify-content:center;gap:26px',at,null);
let CFG_=null;
const words=(root,list,css,cls,at,dur=.3)=>{ // كلمات تُضاء عند وقتها
 const d=H.add(root,list.map(([w])=>`<span class="w">${w}</span>`).join(' '),css+';',at,null,.45);d.className='a '+cls;return t=>[...d.children].forEach((s,i)=>{const p=Math.min(1,Math.max(0,(t-list[i][1])/dur));s.style.opacity=.18+.82*p;s.style.color=p>0.5?G:'#fbfbf8'})};
SC.push(
{start:0,end:8.8,sec:'',build:(r,c)=>{CFG_=c;
 who(r,0.1);r.lastChild.style.top='440px';
 H.add(r,H.I.pen(G),'left:425px;top:660px',0.56,null);
 H.add(r,`<div class="pill g c" style="width:380px;height:120px;font-size:66px;gap:16px;flex-direction:row-reverse">علمٌ ${H.I.book(G)}</div>`,'left:540px;top:960px',1.8,null);
 H.add(r,`<div class="pill g c" style="width:380px;height:120px;font-size:66px;gap:16px;flex-direction:row-reverse">لسانٌ ${H.I.tongue(G)}</div>`,'left:140px;top:960px',2.96,null);
 H.add(r,`<div class="pill r c" style="width:640px;height:130px;font-size:76px">عيبٌ واحد</div>`,'left:220px;top:1130px',6.4,null);
 H.add(r,`<div style="font-size:300px;font-weight:800;color:${G};line-height:1">؟</div>`,'left:440px;top:1230px',7.8,null,.5,30);
 return null}},
{start:8.8,end:13.51,sec:'من كتاب',build:(r,c)=>{CFG_=c;
 H.add(r,`<img src="${c.cover}" style="width:500px;border:5px solid #b18a45;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,.5)">`,'left:290px;top:500px',9.0,null,.6);
 H.add(r,`<div style="font-size:74px;font-weight:800">أدب الكاتب</div>`,'left:100px;width:880px;text-align:center;top:1250px',9.52,null);
 H.add(r,`<div style="font-size:60px;font-weight:600;color:#d9ebff">ابن قتيبة</div>`,'left:100px;width:880px;text-align:center;top:1345px',11.5,null);
 H.add(r,`<div style="font-size:60px;font-weight:700;color:${G}">ص ١٧</div>`,'left:100px;width:880px;text-align:center;top:1425px',12.4,null);
 return null}},
{start:13.51,end:21.41,sec:'',build:(r,c)=>{
 H.add(r,`<div style="font-size:60px;font-weight:700;color:${G}">ما أراد قوله</div>`,'left:100px;width:880px;text-align:center;top:480px',13.7,null);
 H.add(r,`${H.I.env('#d9ebff')}<div style="font-size:52px;font-weight:600;color:#d9ebff">إلى من فوقه</div>`,'left:100px;width:880px;display:flex;align-items:center;justify-content:center;gap:24px;top:600px',14.55,null);
 const w=words(r,[['أصابني',17.29],['ألمٌ',18.07],['عارضٌ،',18.55],['فأبلغتك',19.31],['به',20.07],['عذرًا',20.39]],'left:110px;top:760px;width:860px;height:480px;padding:60px 40px;font-size:96px;font-weight:700;line-height:1.5;text-align:center;border:2px solid #b18a45;background:#193451;border-radius:30px;display:flex;flex-wrap:wrap;gap:0 24px;align-content:center;justify-content:center','',15.6);
 H.add(r,`<div style="font-size:50px;font-weight:600;color:#d9ebff">جملة بسيطة</div>`,'left:100px;width:880px;text-align:center;top:1290px',15.59,null);
 return w}},
{start:21.41,end:28.63,sec:'',build:(r,c)=>{
 H.add(r,`<div style="font-size:50px;font-weight:500;color:#d9ebff;line-height:1.5">أصابني ألمٌ عارض، فأبلغتك به عذرًا</div>`,'left:100px;width:880px;text-align:center;top:500px;opacity:.6',0,null,.01,0);
 H.add(r,`<div class="pill r c" style="width:760px;height:120px;font-size:64px">لكنه لم يكتبها هكذا</div>`,'left:160px;top:700px',21.47,null);
 const w=words(r,[['«عَضَبَ',24.59],['عارِضُ',25.19],['أَلَمٍ',25.75],['أَلَمَّ،',26.31],['فَأَنْهَيْتُهُ',27.15],['عُذْرًا»',27.95]],'left:110px;top:900px;width:860px;height:480px;padding:50px 30px;font-size:104px;line-height:1.7;text-align:center;border:2px solid #b18a45;background:#193451;border-radius:30px;display:flex;flex-wrap:wrap;gap:0 26px;align-content:center;justify-content:center','nk',23.6);
 return w}},
{start:28.63,end:34.22,sec:'',build:(r,c)=>{
 H.add(r,`<div class="c" style="width:330px;height:330px;border-radius:50%;border:6px solid ${G};font-size:260px;font-weight:800;color:${G};padding-bottom:30px">؟</div>`,'left:375px;top:540px',28.63,null,.5,30);
 H.add(r,`<div style="font-size:120px;font-weight:800">لستَ وحدك</div>`,'left:100px;width:880px;text-align:center;top:960px',29.75,null);
 H.add(r,`<div class="pill g c" style="width:800px;height:150px;font-size:80px">هذا هو العيب</div>`,'left:140px;top:1170px',30.99,null);
 H.add(r,`<div style="font-size:48px;font-weight:600;color:#d9ebff">الذي يتحدث عنه ابن قتيبة</div>`,'left:100px;width:880px;text-align:center;top:1350px',31.91,null);
 return null}},
{start:34.22,end:45.35,sec:'من نص الكتاب',build:(r,c)=>{
 const vw=900,vh=470,top=500;
 const box=H.add(r,`<div style="position:relative;width:${vw}px;height:${vh}px;overflow:hidden;border:4px solid #b18a45;border-radius:16px;background:#f4f1ea"><div id="pg" style="position:absolute;left:0;top:0;width:1307px;height:1842px;transform-origin:0 0"><img src="${c.assets.page}" style="width:1307px;display:block"><div id="b1" class="band" style="left:60px;top:818px;width:600px;height:72px"></div><div id="b2" class="band" style="left:690px;top:895px;width:560px;height:72px"></div></div></div>`,`left:90px;top:${top}px`,34.3,null,.5);
 H.add(r,`<div style="font-size:34px;color:#d9ebff">من كتاب أدب الكاتب – ص ١٧</div>`,'left:100px;width:880px;text-align:center;top:'+(top+vh+14)+'px',34.5,null);
 H.add(r,`<div class="pill r c" style="width:840px;height:130px;font-size:62px;gap:20px">ليس نقصَ علم</div>`,'left:120px;top:1060px',36.91,null);
 H.add(r,`<div class="pill g c" style="width:840px;height:190px;font-size:66px;line-height:1.4">ترك السهل من الألفاظ<br>والمستعمل من المعاني</div>`,'left:120px;top:1230px',41.6,null);
 const K=[[34.2,655,880,.7],[38.0,330,860,1.45],[41.6,960,930,1.45],[44.4,900,930,1.45]];
 return t=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1]||a;const p=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));const e=p*p*(3-2*p);
  const cx=L(a[1],b[1],e),cy=L(a[2],b[2],e),s=L(a[3],b[3],e);
  document.getElementById('pg').style.transform=`translate(${vw/2-cx*s}px,${vh/2-cy*s}px) scale(${s})`;
  document.getElementById('b1').style.background=(t>=40.0&&t<42.6)?'rgba(214,160,40,.38)':'rgba(214,160,40,0)';
  document.getElementById('b2').style.background=(t>=42.67)?'rgba(214,160,40,.38)':'rgba(214,160,40,0)'}}},
{start:45.35,end:56.87,sec:'الحكاية',build:(r,c)=>{
 H.add(r,H.I.person(G)+`<div style="font-size:38px;font-weight:700;margin-top:6px;white-space:nowrap">الحسن بن سهل</div>`,'left:690px;width:320px;text-align:center;top:480px',46.39,null);
 H.add(r,`<div class="pill c" style="width:600px;height:170px;font-size:84px">ما هذا؟</div>`,'left:90px;top:520px',53.27,null);
 H.add(r,H.I.person('#d9ebff')+`<div style="font-size:44px;font-weight:700;margin-top:6px">الكاتب</div><div style="font-size:34px;color:#d9ebff">يكتب…</div>`,'left:80px;width:300px;text-align:center;top:880px',47.55,null);
 H.add(r,`<div class="pill g c nk" style="width:620px;height:190px;font-size:90px;color:${G}">طُغيانٌ في القلم!</div>`,'left:380px;top:900px',55.2,null);
 H.add(r,`<div class="pill c" style="width:760px;height:110px;font-size:54px;color:#d9ebff">عند كلمة «اللهِ»</div>`,'left:160px;top:1230px',49.79,null);
 return null}},
{start:56.87,end:64.22,sec:'',build:(r,c)=>{
 H.add(r,`<div style="font-size:50px;font-weight:600;color:#d9ebff">ويضيف ابن قتيبة</div>`,'left:100px;width:880px;text-align:center;top:480px',56.87,null);
 H.add(r,H.I.serious(G),'left:360px;top:600px',58.35,60.43);
 H.add(r,H.I.nosmile('#f4aba2'),'left:360px;top:600px',60.43,null,.4);
 H.add(r,`<div class="pill gr c" style="width:700px;height:130px;font-size:78px">جادٌّ وَرِع</div>`,'left:190px;top:1050px',59.15,60.43);
 H.add(r,`<div class="pill r c" style="width:760px;height:130px;font-size:70px">لم يقلها مازحًا</div>`,'left:160px;top:1050px',60.43,null);
 H.add(r,`<div class="pill c" style="width:840px;height:120px;font-size:56px;color:#d9ebff">ولا الحسن ممن يُمازَح</div>`,'left:120px;top:1260px',62.99,null);
 return null}},
{start:64.22,end:70.51,sec:'الحكمة',build:(r,c)=>{CFG_=c;
 const svg=`<svg id="bal" width="880" height="420" viewBox="0 0 880 420"><path d="M440 400 V120" stroke="#b18a45" stroke-width="12"/><path d="M360 404 H520" stroke="#b18a45" stroke-width="12" stroke-linecap="round"/><g id="beam"><path d="M110 120 H770" stroke="${G}" stroke-width="12" stroke-linecap="round"/>
 <g id="pl"><path d="M110 120 L50 270 M110 120 L170 270 M40 270 H180 Q110 330 40 270 Z" fill="#193451" stroke="${G}" stroke-width="5"/></g><g id="pr"><path d="M770 120 L710 270 M770 120 L830 270 M700 270 H840 Q770 330 700 270 Z" fill="#193451" stroke="${G}" stroke-width="5"/></g></g></svg>`;
 H.add(r,svg,'left:100px;top:470px',64.3,null);
 H.add(r,`<div id="tl" style="font-size:60px;font-weight:800;text-align:center;width:300px">علم</div>`,'left:100px;top:420px',64.3,null);
 H.add(r,`<div style="font-size:60px;font-weight:800;text-align:center;width:300px;color:${G}">وضوح</div>`,'left:680px;top:420px',66.23,null);
 H.add(r,`<div style="font-size:84px;font-weight:800">العلم وحده لا يكفي</div>`,'left:100px;width:880px;text-align:center;top:930px',64.3,66.2);
 H.add(r,`<div style="font-size:76px;font-weight:800;line-height:1.4">أن يصل ما تعرفه<br>إلى من يقرؤك</div>`,'left:100px;width:880px;text-align:center;top:900px',66.23,null);
 H.add(r,`<div style="font-size:96px;font-weight:800;color:${G}">هذه هي البراعة</div>`,'left:100px;width:880px;text-align:center;top:1130px',69.11,null,.4);
 who(r,68.2);r.lastChild.style.top='1330px';
 return t=>{ // الكفة اليسرى (العلم) ثقيلة ثم تتوازن عند ظهور «الوضوح»
  const k=Math.min(1,Math.max(0,(t-66.23)/1.0)),e=k*k*(3-2*k),ang=L(-9,0,e);
  const b=document.getElementById('beam');if(b)b.setAttribute('transform',`rotate(${ang} 440 120)`);
  const pr=document.getElementById('pr');if(pr)pr.style.opacity=t>=66.23?1:0;
  const pl=document.getElementById('pl');if(pl)pl.style.opacity=1}}}
);
