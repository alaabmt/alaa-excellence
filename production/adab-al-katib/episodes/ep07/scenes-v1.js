// مشاهد الحلقة 6 — كل توقيت مأخوذ من كلمات الصوت النهائي (narration-v2) كما في audio/timings.json
const G='#f1d597',L=(a,b,t)=>a+(b-a)*t;
const who=(root,at)=>H.add(root,`<img src="${CFG_.portrait}" style="width:130px;height:130px;border-radius:50%;border:5px solid #b18a45;object-fit:cover;object-position:50% 14%"><div style="text-align:right"><div style="font-size:46px;font-weight:700">د. علاء محمد أحمد</div><div style="font-size:34px;color:#d9ebff;direction:ltr;text-align:right">tamayuz10x.com</div></div>`,'left:130px;width:820px;display:flex;align-items:center;justify-content:center;gap:26px',at,null);
let CFG_=null;
const words=(root,list,css,cls,at,dur=.3)=>{ // كلمات تُضاء عند وقتها
 const d=H.add(root,list.map(([w])=>`<span class="w">${w}</span>`).join(' '),css+';',at,null,.45);d.className='a '+cls;return t=>[...d.children].forEach((s,i)=>{const p=Math.min(1,Math.max(0,(t-list[i][1])/dur));s.style.opacity=.18+.82*p;s.style.color=p>0.5?G:'#fbfbf8'})};
SC.push(
{start:0,end:9.1,sec:'',build:(r,c)=>{CFG_=c;
 who(r,0.1);r.lastChild.style.top='400px';
 H.add(r,H.I.env(G),'left:420px;top:600px',0.3,null);
 H.add(r,`<div class="pill gr c" style="width:880px;height:140px;font-size:70px">أكرمك الله وأبقاك</div>`,'left:100px;top:800px',1.44,null);
 H.add(r,`<div class="pill r c" style="width:880px;height:140px;font-size:70px">فلعنك الله وأخزاك</div>`,'left:100px;top:990px',5.28,null);
 H.add(r,`<div style="font-size:290px;font-weight:800;color:${G};line-height:1">؟</div>`,'left:440px;top:1170px',8.0,null,.5,30);
 return null}},
{start:9.1,end:14.18,sec:'من كتاب',build:(r,c)=>{CFG_=c;
 H.add(r,`<img src="${c.cover}" style="width:500px;border:5px solid #b18a45;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,.5)">`,'left:290px;top:480px',9.2,null,.6);
 H.add(r,`<div style="font-size:74px;font-weight:800">أدب الكاتب</div>`,'left:100px;width:880px;text-align:center;top:1250px',9.84,null);
 H.add(r,`<div style="font-size:60px;font-weight:700;color:${G}">ص ١٩</div>`,'left:100px;width:880px;text-align:center;top:1425px',11.0,null);
 H.add(r,`<div style="font-size:60px;font-weight:600;color:#d9ebff">ابن قتيبة</div>`,'left:100px;width:880px;text-align:center;top:1345px',13.08,null);
 return null}},
{start:14.18,end:26.02,sec:'من نص الكتاب',build:(r,c)=>{
 // قصاصة ثابتة من ص ١٩ (٤٠٠dpi) بلا زوم؛ التظليل بإحداثيات القصاصة (1840×285)
 const sc=880/1840,hh=Math.round(285*sc);
 H.add(r,`<div style="position:relative;width:880px;height:${hh}px;overflow:hidden;border:4px solid #b18a45;border-radius:16px;background:#f4f1ea"><div style="position:absolute;left:0;top:0;width:1840px;height:285px;transform:scale(${sc});transform-origin:0 0"><img src="${c.assets.excerpt}" style="width:1840px;display:block"><div id="b0" class="band" style="left:325px;top:30px;width:415px;height:105px"></div><div id="b1" class="band" style="left:80px;top:140px;width:470px;height:115px"></div></div></div>`,'left:100px;top:520px',14.3,null,.5);
 H.add(r,`<div style="font-size:34px;color:#d9ebff">من كتاب أدب الكاتب – ص ١٩</div>`,'left:100px;width:880px;text-align:center;top:'+(520+hh+24)+'px',14.5,null);
 H.add(r,`<div class="pill gr c" style="width:880px;height:130px;font-size:66px">يبدأ بالدعاء له</div>`,'left:100px;top:860px',18.75,null);
 H.add(r,`<div class="pill c" style="width:880px;height:110px;font-size:52px;color:#d9ebff">وفي وسط الرسالة: يعدّد ذنوبه</div>`,'left:100px;top:1020px',20.52,null);
 H.add(r,`<div class="pill r c" style="width:880px;height:150px;font-size:70px">ثم يدعو عليه باللعن</div>`,'left:100px;top:1170px',24.2,null);
 const on='rgba(214,160,40,.42)',off='rgba(214,160,40,0)';
 return t=>{const g=id=>document.getElementById(id);
  g('b0').style.background=(t>=16.68&&t<18.9)?on:off;
  g('b1').style.background=(t>=23.86)?on:off}}},
{start:26.02,end:33.62,sec:'',build:(r,c)=>{
 H.add(r,`<div style="font-size:54px;font-weight:600;color:#d9ebff">ابن قتيبة يتساءل مستنكرًا</div>`,'left:100px;width:880px;text-align:center;top:480px',26.1,null);
 H.add(r,`<div class="pill gr c" style="width:400px;height:140px;font-size:66px">يُكرمه الله</div>`,'left:580px;top:640px',28.28,null);
 H.add(r,`<div class="pill r c" style="width:400px;height:140px;font-size:66px">ويلعنه</div>`,'left:100px;top:640px',29.28,null);
 H.add(r,`<div style="font-size:230px;font-weight:800;color:${G};line-height:1">؟</div>`,'left:440px;top:830px',30.0,null,.5,30);
 H.add(r,`<div style="font-size:66px;font-weight:800;line-height:1.4">كيف يُجمع بين هذين</div>`,'left:100px;width:880px;text-align:center;top:1130px',31.28,null);
 H.add(r,`<div style="font-size:96px;font-weight:800;color:${G}">في كتاب واحد؟</div>`,'left:100px;width:880px;text-align:center;top:1260px',32.8,null,.4);
 return null}},
{start:33.62,end:39.42,sec:'المعنى',build:(r,c)=>{
  H.add(r,`<div class="pill gr c" style="width:880px;height:150px;font-size:72px">دعا له بالخير</div>`,'left:100px;top:620px',34.64,null);
 H.add(r,`<div class="pill r c" style="width:880px;height:150px;font-size:72px">ثم دعا عليه بالشر</div>`,'left:100px;top:810px',36.4,null);
 H.add(r,`<div class="pill g c" style="width:880px;height:150px;font-size:72px">في الرسالة نفسها</div>`,'left:100px;top:1010px',37.96,null);
 H.add(r,H.I.env(G),'left:420px;top:1220px',38.5,null);
 return null}},
{start:39.42,end:43.82,sec:'',build:(r,c)=>{
 H.add(r,`<div style="font-size:54px;font-weight:600;color:#d9ebff">وهذا من عنايته</div>`,'left:100px;width:880px;text-align:center;top:480px',39.5,null);
 H.add(r,H.I.pen(G),'left:425px;top:620px',40.0,null);
 H.add(r,`<div class="pill g c" style="width:880px;height:140px;font-size:70px">باختيار الألفاظ</div>`,'left:100px;top:950px',41.4,null);
 H.add(r,`<div class="pill c" style="width:880px;height:130px;font-size:64px">في الرسائل</div>`,'left:100px;top:1130px',42.68,null);
 return null}},
{start:43.82,end:51.02,sec:'الحكمة',build:(r,c)=>{
  H.add(r,`<div style="font-size:84px;font-weight:800">قبل أن ترسل</div>`,'left:100px;width:880px;text-align:center;top:570px',44.76,null);
 H.add(r,`<div class="pill c" style="width:400px;height:170px;font-size:70px">أولها</div>`,'left:580px;top:790px',46.52,null);
 H.add(r,`<div class="pill c" style="width:400px;height:170px;font-size:70px">آخرها</div>`,'left:100px;top:790px',47.68,null);
 H.add(r,`<div style="font-size:80px;font-weight:800;color:${G}">=</div>`,'left:518px;top:815px',48.76,null,.4);
 H.add(r,`<div class="pill g c" style="width:880px;height:150px;font-size:66px;line-height:1.3">هل يقولان الشيء نفسه؟</div>`,'left:100px;top:1060px',48.96,null);
 H.add(r,`<div style="font-size:34px;font-weight:500;color:#d9ebff;line-height:1.5">حكمة مستخلَصة لنا، وليست من نص ابن قتيبة</div>`,'left:100px;width:880px;text-align:center;top:1330px',44.0,null);
 return null}}
);
SC.push({start:51.02,end:61.3,sec:'',build:(r,c)=>{CFG_=c;
 H.add(r,`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="none" stroke="#f1d597" stroke-width="5"/><path d="M85 125 C45 98 40 70 54 56 C68 43 82 50 85 62 C88 50 102 43 116 56 C130 70 125 98 85 125 Z" fill="#f1d597"/></svg>`,'left:455px;top:480px',51.38,null,.5);
 H.add(r,`<div style="font-size:96px;font-weight:800">إعجاب</div>`,'left:100px;width:880px;text-align:center;top:660px',51.38,null);
 H.add(r,`<div style="font-size:58px;font-weight:700;color:#f1d597">العربية الواضحة حيّة</div>`,'left:100px;width:880px;text-align:center;top:800px',53.71,null);
 H.add(r,`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="none" stroke="#f1d597" stroke-width="5"/><circle cx="58" cy="85" r="13" fill="#f1d597"/><circle cx="112" cy="58" r="13" fill="#f1d597"/><circle cx="112" cy="112" r="13" fill="#f1d597"/><path d="M58 85 L112 58 M58 85 L112 112" stroke="#f1d597" stroke-width="5"/></svg>`,'left:455px;top:930px',57.51,null,.5);
 H.add(r,`<div style="font-size:96px;font-weight:800">مشاركة</div>`,'left:100px;width:880px;text-align:center;top:1110px',57.86,null);
 H.add(r,`<div style="font-size:58px;font-weight:700;color:#f1d597">أهدِها لمن تحب</div>`,'left:100px;width:880px;text-align:center;top:1235px',59.59,null);
 who(r,59.9);r.lastChild.style.top='1385px';
 return null}});
