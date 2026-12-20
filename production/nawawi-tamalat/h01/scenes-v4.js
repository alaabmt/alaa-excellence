// الأربعون النووية – الحديث 1 — توقيتات من audio/ (Scribe, نص v4)
const G='#f1d597';
const who=(root,at)=>H.add(root,`<img src="${CFG_.portrait}" style="width:130px;height:130px;border-radius:50%;border:5px solid #b18a45;object-fit:cover;object-position:50% 14%"><div style="text-align:right"><div style="font-size:46px;font-weight:700">د. علاء محمد أحمد</div><div style="font-size:34px;color:#d9ebff;direction:ltr;text-align:right">tamayuz10x.com</div></div>`,'left:130px;width:820px;display:flex;align-items:center;justify-content:center;gap:26px',at,null);
let CFG_=null;
const words=(root,list,css,cls,at,dur=.3)=>{
 const d=H.add(root,list.map(([w])=>`<span class="w">${w}</span>`).join(' '),css+';',at,null,.45);d.className='a '+cls;return t=>[...d.children].forEach((s,i)=>{const p=Math.min(1,Math.max(0,(t-list[i][1])/dur));s.style.opacity=.18+.82*p;s.style.color=p>0.5?G:'#fbfbf8'})};
const SH=(r,y=260)=>{r.style.transform='translateY('+y+'px)'};
const txt=(r,s,sz,col,top,at,w=700)=>H.add(r,`<div style="font-size:${sz}px;font-weight:${w};color:${col};line-height:1.4">${s}</div>`,`left:100px;width:880px;text-align:center;top:${top}px`,at,null);
const pill=(r,cls,s,sz,h,top,at,left=100,wd=880)=>H.add(r,`<div class="pill ${cls} c" style="width:${wd}px;height:${h}px;font-size:${sz}px;line-height:1.3">${s}</div>`,`left:${left}px;top:${top}px`,at,null);
const HW=[["«إِنَّما", 22.107], ["الأَعْمالُ", 22.56], ["بِالنِّيّاتِ،", 23.24], ["وَإِنَّما", 24.36], ["لِكُلِّ", 24.96], ["امْرِئٍ", 25.44], ["ما", 26.0], ["نَوى.", 26.16], ["فَمَنْ", 26.84], ["كانَتْ", 27.24], ["هِجْرَتُهُ", 27.55], ["إِلى", 28.24], ["اللهِ", 28.4], ["وَرَسولِهِ،", 28.84], ["فَهِجْرَتُهُ", 29.8], ["إِلى", 30.72], ["اللهِ", 30.96], ["وَرَسولِهِ.", 31.4], ["وَمَنْ", 32.36], ["كانَتْ", 32.64], ["هِجْرَتُهُ", 33.04], ["لِدُنْيا", 33.68], ["يُصيبُها،", 34.24], ["أَوِ", 35.28], ["امْرَأَةٍ", 35.48], ["يَنْكِحُها،", 36.04], ["فَهِجْرَتُهُ", 37.08], ["إِلى", 38.08], ["ما", 38.4], ["هاجَرَ", 38.64], ["إِلَيْهِ.»", 39.2]];
SC.push(
{start:0,end:13.34,sec:'',build:(r,c)=>{CFG_=c;SH(r,320);
 txt(r,'كل صباح',130,G,300,0.1);
 pill(r,'c','الطريق نفسه',62,120,520,4.44);
 pill(r,'c','والتعب نفسه',62,120,670,5.72);
 txt(r,'هل عملك اليوم<br>هو عملك بالأمس؟',84,'#fbfbf8',900,7.24,800);
 txt(r,'أول حديث في الأربعين يجيبك',54,G,1200,10.36,700);
 return null}},
{start:13.34,end:22.08,sec:'الحديث الأول',build:(r,c)=>{SH(r,300);
 txt(r,'رواه',54,'#d9ebff',470,13.4,600);
 pill(r,'g','عمر بن الخطاب',74,150,570,14.6);
 txt(r,'رضي الله عنه',54,'#d9ebff',760,16.56,600);
 txt(r,'قال: سمعت رسول الله',60,'#fbfbf8',930,18.4,700);
 txt(r,'صلى الله عليه وسلم يقول',54,G,1040,19.96,700);
 return null}},
{start:22.08,end:42.26,sec:'نص الحديث',build:(r,c)=>{SH(r,200);
 H.add(r,`<div style="width:900px;height:880px;border:3px solid #b18a45;border-radius:28px;background:rgba(10,20,40,.55)"></div>`,'left:90px;top:470px',22.0,null,.3,0);
 const u=words(r,HW,'left:130px;width:820px;top:520px;font-size:58px;font-weight:700;line-height:1.8;text-align:center;direction:rtl','',22.0);
 txt(r,'رواه البخاري ومسلم',50,'#d9ebff',1420,39.96,600);
 return t=>u(t)}},
{start:42.26,end:54.6,sec:'معناه لك',build:(r,c)=>{SH(r,220);
 txt(r,'معناه لك',100,G,470,42.28,800);
 txt(r,'«إنما الأعمال بالنيات»',54,'#d9ebff',650,43.48,600);
 pill(r,'gr','قيمة عملك<br>في ما قصدته به',60,170,760,45.72);
 pill(r,'r','لا في حجمه',64,120,960,48.24);
 txt(r,'«لكل امرئ ما نوى»',54,'#d9ebff',1130,49.4,600);
 pill(r,'g','لن تنال من عملك<br>إلا ما نويته',60,170,1230,51.52);
 return null}},
{start:54.6,end:63.7,sec:'',build:(r,c)=>{SH(r,300);
 txt(r,'رجلان خرجا مهاجرَين',70,G,470,54.64,800);
 pill(r,'c','الطريق واحد',58,120,640,56.8,100,430);
 pill(r,'c','والمشقة واحدة',58,120,640,58.19,550,430);
 txt(r,'الأول',56,'#d9ebff',860,59.84,700);
 pill(r,'gr','قصد الله ورسوله',64,130,950,60.56);
 pill(r,'g','فنال ما قصد',68,130,1110,62.28);
 return null}},
{start:63.7,end:69.06,sec:'',build:(r,c)=>{SH(r,320);
 txt(r,'والثاني',56,'#d9ebff',470,63.72,700);
 pill(r,'r','خرج يطلب دنيا يصيبها',62,130,570,65.12);
 txt(r,'أو',50,'#d9ebff',730,67.0,600);
 pill(r,'r','امرأة يتزوجها',64,130,810,67.2);
 return null}},
{start:69.06,end:83.5,sec:'',build:(r,c)=>{SH(r,200);
 txt(r,'انتبه',90,G,470,69.08,800);
 txt(r,'النبي صلى الله عليه وسلم<br>لم يذكر ما طلبه باسمه',56,'#fbfbf8',640,70.0,700);
 txt(r,'بل قال',50,'#d9ebff',860,75.0,600);
 pill(r,'g','«إلى ما هاجر إليه»',68,140,940,75.96);
 txt(r,'ابن رجب',54,G,1150,77.92,700);
 pill(r,'c','في ذلك تقليل لشأن ما طلبه<br>وتهوين له',50,170,1240,79.6);
 return null}},
{start:83.5,end:99.46,sec:'عملك أنت',build:(r,c)=>{SH(r,150);
 txt(r,'وأنت أيضًا',74,G,470,83.52,800);
 txt(r,'تمشي الطريق نفسه كل يوم',56,'#d9ebff',600,85.04,600);
 H.add(r,H.I.env('#d9ebff'),'left:420px;top:740px',88.16,null);
 txt(r,'رسالة لعميلك',58,'#fbfbf8',960,89.24,700);
 pill(r,'r','لتتخلص من المهمة',62,120,1060,91.48);
 pill(r,'gr','لتخدمه بصدق',62,120,1200,94.24);
 txt(r,'الكلمات نفسها<br>والعملان مختلفان',60,G,1370,95.92,800);
 return null}},
{start:99.46,end:117.6,sec:'منا لا من الحديث',build:(r,c)=>{SH(r,110);
 txt(r,'ثلاث لحظات',84,G,460,99.48,800);
 txt(r,'منّا، وليست من الحديث',50,'#d9ebff',580,101.92,600);
 pill(r,'c','١  قبل أن تبدأ',60,110,700,103.39);
 pill(r,'g','اكتب سطرًا:<br>لماذا أعمل هذا؟',60,170,830,105.04);
 pill(r,'c','٢  منتصف النهار',60,110,1040,108.24);
 txt(r,'اقرأ السطر',54,'#d9ebff',1170,109.84,600);
 pill(r,'r','تعمل لإعجاب الناس<br>أو لتسبق زميلك؟',54,160,1260,112.64);
 pill(r,'gr','اكتبه من جديد',62,110,1450,116.13);
 return null}},
{start:117.6,end:124.69,sec:'',build:(r,c)=>{SH(r,320);
 txt(r,'قال سفيان الثوري',60,G,470,117.68,800);
 H.add(r,`<div class="pill g c" style="width:880px;height:420px;font-size:62px;line-height:1.5;padding:0 40px">«ما عالجتُ شيئًا<br>أشدّ عليّ من نيّتي<br>لأنها تتقلّب عليّ»</div>`,'left:100px;top:640px',119.33,null);
 return null}},
{start:124.69,end:129.1,sec:'',build:(r,c)=>{SH(r,320);
 pill(r,'c','٣  في آخر اليوم',60,110,470,124.69);
 txt(r,'اسأل نفسك',58,'#d9ebff',640,126.16,600);
 pill(r,'g','هل عملتُ كما نويت؟',70,150,760,127.52);
 return null}},
{start:129.1,end:134.88,sec:'',build:(r,c)=>{SH(r,300);
 txt(r,'لو اختفت المكافأة<br>واختفى التقدير',74,'#fbfbf8',470,129.12,800);
 txt(r,'فماذا يبقى<br>سببًا لعملك؟',96,G,860,132.21,800);
 return null}}
);
SC.push({start:134.88,end:145.54,sec:'',build:(r,c)=>{CFG_=c;
 const b=135.22;
 H.add(r,`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="none" stroke="#f1d597" stroke-width="5"/><path d="M85 125 C45 98 40 70 54 56 C68 43 82 50 85 62 C88 50 102 43 116 56 C130 70 125 98 85 125 Z" fill="#f1d597"/></svg>`,'left:455px;top:480px',b+.2,null);
 H.add(r,`<div style="font-size:96px;font-weight:800">إعجاب</div>`,'left:100px;width:880px;text-align:center;top:660px',b+.36,null);
 H.add(r,`<div style="font-size:58px;font-weight:700;color:#f1d597">العربية الواضحة حيّة</div>`,'left:100px;width:880px;text-align:center;top:800px',b+2.69,null);
 H.add(r,`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="none" stroke="#f1d597" stroke-width="5"/><circle cx="58" cy="85" r="13" fill="#f1d597"/><circle cx="112" cy="58" r="13" fill="#f1d597"/><circle cx="112" cy="112" r="13" fill="#f1d597"/><path d="M58 85 L112 58 M58 85 L112 112" stroke="#f1d597" stroke-width="5"/></svg>`,'left:455px;top:930px',b+6.4,null);
 H.add(r,`<div style="font-size:96px;font-weight:800">مشاركة</div>`,'left:100px;width:880px;text-align:center;top:1110px',b+6.84,null);
 H.add(r,`<div style="font-size:58px;font-weight:700;color:#f1d597">أهدِها لمن تحب</div>`,'left:100px;width:880px;text-align:center;top:1235px',b+8.56,null);
 who(r,b+8.89);r.lastChild.style.top='1385px';
 return null}});
