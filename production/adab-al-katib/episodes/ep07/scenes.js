// مشاهد الحلقة 6 — كل توقيت مأخوذ من كلمات الصوت النهائي (narration-v2) كما في audio/timings.json
const G='#f1d597',L=(a,b,t)=>a+(b-a)*t;
const who=(root,at)=>H.add(root,`<img src="${CFG_.portrait}" style="width:130px;height:130px;border-radius:50%;border:5px solid #b18a45;object-fit:cover;object-position:50% 14%"><div style="text-align:right"><div style="font-size:46px;font-weight:700">د. علاء محمد أحمد</div><div style="font-size:34px;color:#d9ebff;direction:ltr;text-align:right">tamayuz10x.com</div></div>`,'left:130px;width:820px;display:flex;align-items:center;justify-content:center;gap:26px',at,null);
let CFG_=null;
const words=(root,list,css,cls,at,dur=.3)=>{ // كلمات تُضاء عند وقتها
 const d=H.add(root,list.map(([w])=>`<span class="w">${w}</span>`).join(' '),css+';',at,null,.45);d.className='a '+cls;return t=>[...d.children].forEach((s,i)=>{const p=Math.min(1,Math.max(0,(t-list[i][1])/dur));s.style.opacity=.18+.82*p;s.style.color=p>0.5?G:'#fbfbf8'})};
const SH=r=>{r.style.transform='translateY(150px)'},NOSH=r=>{r.style.transform=''};
SC.push(
{start:0,end:9.38,sec:'',build:(r,c)=>{CFG_=c;SH(r);
 H.add(r,`<div style="font-size:150px;font-weight:800;color:${G}">تخيَّل</div>`,'left:100px;width:880px;text-align:center;top:300px',0.1,null,.35,20);
 H.add(r,H.I.env(G),'left:420px;top:700px',1.5,null);
 H.add(r,`<div class="pill gr c" style="width:880px;height:140px;font-size:70px">أكرمك الله وأبقاك</div>`,'left:100px;top:800px',3.79,null);
 H.add(r,`<div style="font-size:52px;font-weight:600;color:#d9ebff">أي: أطال الله عمرك</div>`,'left:100px;width:880px;text-align:center;top:975px',7.92,null);
 return null}},
{start:9.38,end:17.14,sec:'',build:(r,c)=>{SH(r);
 H.add(r,`<div class="pill gr c" style="width:880px;height:120px;font-size:56px;opacity:.55">أكرمك الله وأبقاك</div>`,'left:100px;top:450px;opacity:.5',0,null,.01,0);
 H.add(r,`<div style="font-size:50px;font-weight:600;color:#d9ebff">وفي وسطها:</div>`,'left:100px;width:880px;text-align:center;top:620px',10.2,null);
 H.add(r,`<div class="pill r c" style="width:880px;height:150px;font-size:74px">فلعنك الله وأخزاك</div>`,'left:100px;top:740px',11.23,null);
 H.add(r,`<div style="font-size:54px;font-weight:600;color:#d9ebff;line-height:1.5">أي: دعا عليك<br>وتمنّى لك الذل</div>`,'left:100px;width:880px;text-align:center;top:950px',14.32,null);
 return null}},
{start:17.14,end:20.1,sec:'',build:(r,c)=>{SH(r);
 H.add(r,`<div style="font-size:300px;font-weight:800;color:${G};line-height:1">؟</div>`,'left:440px;top:470px',17.16,null,.5,30);
 H.add(r,`<div style="font-size:84px;font-weight:800;line-height:1.35">كيف يجتمع هذا<br>في رسالة واحدة؟</div>`,'left:100px;width:880px;text-align:center;top:900px',17.44,null);
 return null}},
{start:20.1,end:29.3,sec:'',build:(r,c)=>{SH(r);
 H.add(r,`<div style="font-size:60px;font-weight:700;color:${G}">يحدث لنا شيء يشبهه</div>`,'left:100px;width:880px;text-align:center;top:480px',20.4,null);
 H.add(r,H.I.env('#d9ebff'),'left:420px;top:620px',22.52,null);
 H.add(r,`<div class="pill gr c" style="width:880px;height:140px;font-size:68px">تحية طيبة وبعد</div>`,'left:100px;top:860px',24.08,null);
 H.add(r,`<div style="font-size:50px;font-weight:600;color:#d9ebff">ثم في وسطها</div>`,'left:100px;width:880px;text-align:center;top:1035px',26.4,null);
 H.add(r,`<div class="pill r c" style="width:880px;height:140px;font-size:68px">كلام غاضب</div>`,'left:100px;top:1130px',27.92,null);
 return null}},
{start:29.3,end:35.3,sec:'من كتاب',build:(r,c)=>{CFG_=c;NOSH(r);
 H.add(r,`<img src="${c.cover}" style="width:500px;border:5px solid #b18a45;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,.5)">`,'left:290px;top:480px',29.4,null,.6);
 H.add(r,`<div style="font-size:74px;font-weight:800">أدب الكاتب</div>`,'left:100px;width:880px;text-align:center;top:1240px',30.96,null);
 H.add(r,`<div style="font-size:60px;font-weight:600;color:#d9ebff">ابن قتيبة</div>`,'left:100px;width:880px;text-align:center;top:1335px',32.16,null);
 H.add(r,`<div style="font-size:60px;font-weight:700;color:${G}">ص ١٩</div>`,'left:100px;width:880px;text-align:center;top:1410px',33.32,null);
 return null}},
{start:35.3,end:47.85,sec:'من نص الكتاب',build:(r,c)=>{SH(r);
 const sc=880/1840,hh=Math.round(285*sc);
 H.add(r,`<div style="position:relative;width:880px;height:${hh}px;overflow:hidden;border:4px solid #b18a45;border-radius:16px;background:#f4f1ea"><div style="position:absolute;left:0;top:0;width:1840px;height:285px;transform:scale(${sc});transform-origin:0 0"><img src="${c.assets.excerpt}" style="width:1840px;display:block"><div id="b0" class="band" style="left:325px;top:30px;width:415px;height:105px"></div><div id="b1" class="band" style="left:80px;top:140px;width:470px;height:115px"></div></div></div>`,'left:100px;top:520px',35.4,null,.5);
 H.add(r,`<div style="font-size:34px;color:#d9ebff">من كتاب أدب الكاتب – ص ١٩</div>`,'left:100px;width:880px;text-align:center;top:'+(520+hh+24)+'px',35.6,null);
 H.add(r,`<div class="pill gr c" style="width:880px;height:130px;font-size:66px">يبدأ بالدعاء له</div>`,'left:100px;top:860px',40.45,null);
 H.add(r,`<div class="pill c" style="width:880px;height:110px;font-size:52px;color:#d9ebff">وفي وسط الرسالة: يعدّد ذنوبه</div>`,'left:100px;top:1020px',42.27,null);
 H.add(r,`<div class="pill r c" style="width:880px;height:150px;font-size:70px">ثم يدعو عليه باللعن</div>`,'left:100px;top:1170px',45.66,null);
 const on='rgba(214,160,40,.42)',off='rgba(214,160,40,0)';
 return t=>{const g=id=>document.getElementById(id);
  g('b0').style.background=(t>=38.19&&t<40.45)?on:off;
  g('b1').style.background=(t>=45.66)?on:off}}},
{start:47.85,end:57.53,sec:'',build:(r,c)=>{SH(r);
 H.add(r,`<div style="font-size:60px;font-weight:700;color:${G}">بالعربية السهلة</div>`,'left:100px;width:880px;text-align:center;top:480px',47.87,null);
 H.add(r,`<div class="pill gr c" style="width:880px;height:150px;font-size:60px;line-height:1.3">يبدأ بالدعاء للشخص<br>بالخير</div>`,'left:100px;top:640px',50.39,null);
 H.add(r,`<div class="pill c" style="width:880px;height:130px;font-size:56px;color:#d9ebff">وفي وسطها: يذكر أخطاءه</div>`,'left:100px;top:830px',53.63,null);
 H.add(r,`<div class="pill r c" style="width:880px;height:150px;font-size:66px">ثم يدعو عليه بالسوء</div>`,'left:100px;top:1000px',55.91,null);
 return null}},
{start:57.53,end:63.45,sec:'',build:(r,c)=>{SH(r);
 H.add(r,`<div style="font-size:56px;font-weight:700;color:${G}">ابن قتيبة يستغرب</div>`,'left:100px;width:880px;text-align:center;top:480px',57.55,null);
 H.add(r,`<div class="pill gr c" style="width:430px;height:140px;font-size:58px">يدعو له بالخير</div>`,'left:550px;top:650px',59.59,null);
 H.add(r,`<div class="pill r c" style="width:430px;height:140px;font-size:58px">ويدعو عليه</div>`,'left:100px;top:650px',60.95,null);
 H.add(r,`<div style="font-size:90px;font-weight:800;color:${G}">في رسالة واحدة؟</div>`,'left:100px;width:880px;text-align:center;top:900px',62.07,null,.4);
 return null}},
{start:63.45,end:68.41,sec:'',build:(r,c)=>{SH(r);
 H.add(r,`<div style="font-size:60px;font-weight:700;color:${G}">ونقول نحن</div>`,'left:100px;width:880px;text-align:center;top:480px',63.46,null);
 H.add(r,H.I.env('#d9ebff'),'left:420px;top:620px',64.82,null);
 H.add(r,`<div class="pill r c" style="width:880px;height:150px;font-size:66px;line-height:1.3">لا يُصدَّق الدعاء الأول</div>`,'left:100px;top:880px',66.55,null);
 return null}},
{start:68.41,end:75.39,sec:'',build:(r,c)=>{SH(r);
 H.add(r,`<div style="font-size:54px;font-weight:600;color:#d9ebff">وقبل ذلك بسطور</div>`,'left:100px;width:880px;text-align:center;top:480px',68.43,null);
 H.add(r,H.I.pen(G),'left:425px;top:620px',70.19,null);
 H.add(r,`<div class="pill g c" style="width:880px;height:140px;font-size:66px">يكتب بما يناسب</div>`,'left:100px;top:930px',72.26,null);
 H.add(r,`<div class="pill c" style="width:880px;height:130px;font-size:60px">من يخاطبه</div>`,'left:100px;top:1110px',73.62,null);
 return null}},
{start:75.39,end:86.59,sec:'الحكمة',build:(r,c)=>{SH(r);
 H.add(r,`<div style="font-size:50px;font-weight:600;color:#d9ebff">منّا لا من ابن قتيبة</div>`,'left:100px;width:880px;text-align:center;top:470px',76.27,null);
 H.add(r,`<div style="font-size:84px;font-weight:800">قبل «إرسال»</div>`,'left:100px;width:880px;text-align:center;top:570px',77.51,null);
 H.add(r,`<div class="pill c" style="width:400px;height:170px;font-size:70px">أولها</div>`,'left:580px;top:790px',79.23,null);
 H.add(r,`<div class="pill c" style="width:400px;height:170px;font-size:70px">آخرها</div>`,'left:100px;top:790px',80.27,null);
 H.add(r,`<div style="font-size:80px;font-weight:800;color:${G}">=</div>`,'left:518px;top:815px',81.29,null,.4);
 H.add(r,`<div class="pill g c" style="width:880px;height:150px;font-size:62px;line-height:1.3">هل يقولان الكلام نفسه؟</div>`,'left:100px;top:1010px',81.47,null);
 H.add(r,`<div class="pill r c" style="width:420px;height:130px;font-size:56px">إن تناقضا</div>`,'left:560px;top:1210px',83.51,null);
 H.add(r,`<div class="pill gr c" style="width:420px;height:130px;font-size:56px">أعد كتابتها</div>`,'left:100px;top:1210px',84.76,null);
 return null}}
);
SC.push({start:86.59,end:97.21,sec:'',build:(r,c)=>{CFG_=c;
 H.add(r,`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="none" stroke="#f1d597" stroke-width="5"/><path d="M85 125 C45 98 40 70 54 56 C68 43 82 50 85 62 C88 50 102 43 116 56 C130 70 125 98 85 125 Z" fill="#f1d597"/></svg>`,'left:455px;top:480px',87.29,null,.5);
 H.add(r,`<div style="font-size:96px;font-weight:800">إعجاب</div>`,'left:100px;width:880px;text-align:center;top:660px',87.29,null);
 H.add(r,`<div style="font-size:58px;font-weight:700;color:#f1d597">العربية الواضحة حيّة</div>`,'left:100px;width:880px;text-align:center;top:800px',89.62,null);
 H.add(r,`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="none" stroke="#f1d597" stroke-width="5"/><circle cx="58" cy="85" r="13" fill="#f1d597"/><circle cx="112" cy="58" r="13" fill="#f1d597"/><circle cx="112" cy="112" r="13" fill="#f1d597"/><path d="M58 85 L112 58 M58 85 L112 112" stroke="#f1d597" stroke-width="5"/></svg>`,'left:455px;top:930px',93.42,null,.5);
 H.add(r,`<div style="font-size:96px;font-weight:800">مشاركة</div>`,'left:100px;width:880px;text-align:center;top:1110px',93.77,null);
 H.add(r,`<div style="font-size:58px;font-weight:700;color:#f1d597">أهدِها لمن تحب</div>`,'left:100px;width:880px;text-align:center;top:1235px',95.49,null);
 who(r,95.82);r.lastChild.style.top='1385px';
 return null}});
