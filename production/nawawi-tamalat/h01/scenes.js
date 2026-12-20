// الأربعون النووية – الحديث 1 — توقيتات من audio/ (Scribe, نص v4)
const G='#f1d597';
const who=(root,at)=>H.add(root,`<img src="${CFG_.portrait}" style="width:130px;height:130px;border-radius:50%;border:5px solid #b18a45;object-fit:cover;object-position:50% 14%"><div style="text-align:right"><div style="font-size:46px;font-weight:700">د. علاء محمد أحمد</div><div style="font-size:34px;color:#d9ebff;direction:ltr;text-align:right">tamayuz10x.com</div></div>`,'left:130px;width:820px;display:flex;align-items:center;justify-content:center;gap:26px',at,null);
let CFG_=null;
const words=(root,list,css,cls,at,dur=.3)=>{
 const d=H.add(root,list.map(([w])=>`<span class="w">${w}</span>`).join(' '),css+';',at,null,.45);d.className='a '+cls;return t=>[...d.children].forEach((s,i)=>{const p=Math.min(1,Math.max(0,(t-list[i][1])/dur));s.style.opacity=.18+.82*p;s.style.color=p>0.5?G:'#fbfbf8'})};
const SH=(r,y=260)=>{r.style.transform='translateY('+y+'px)'};
const txt=(r,s,sz,col,top,at,w=700)=>H.add(r,`<div style="font-size:${sz}px;font-weight:${w};color:${col};line-height:1.4">${s}</div>`,`left:100px;width:880px;text-align:center;top:${top}px`,at,null);
const pill=(r,cls,s,sz,h,top,at,left=100,wd=880)=>H.add(r,`<div class="pill ${cls} c" style="width:${wd}px;height:${h}px;font-size:${sz}px;line-height:1.3">${s}</div>`,`left:${left}px;top:${top}px`,at,null);
const HW=[["«إِنَّما", 19.087], ["الأَعْمالُ", 19.54], ["بِالنِّيّاتِ،", 20.22], ["وَإِنَّما", 21.34], ["لِكُلِّ", 21.94], ["امْرِئٍ", 22.42], ["ما", 22.98], ["نَوى.", 23.14], ["فَمَنْ", 23.82], ["كانَتْ", 24.22], ["هِجْرَتُهُ", 24.53], ["إِلى", 25.22], ["اللهِ", 25.38], ["وَرَسولِهِ،", 25.82], ["فَهِجْرَتُهُ", 26.78], ["إِلى", 27.7], ["اللهِ", 27.94], ["وَرَسولِهِ.", 28.38], ["وَمَنْ", 29.34], ["كانَتْ", 29.62], ["هِجْرَتُهُ", 30.02], ["لِدُنْيا", 30.66], ["يُصيبُها،", 31.22], ["أَوِ", 32.26], ["امْرَأَةٍ", 32.46], ["يَنْكِحُها،", 33.02], ["فَهِجْرَتُهُ", 34.06], ["إِلى", 35.06], ["ما", 35.38], ["هاجَرَ", 35.62], ["إِلَيْهِ.»", 36.18]];
SC.push(
{start:0,end:10.28,sec:'',build:(r,c)=>{CFG_=c;SH(r,320);
 txt(r,'رجلان',130,G,300,0.44,800);
 pill(r,'c','تعب واحد',64,120,520,1.12);
 pill(r,'c','طريق واحد',64,120,670,2.8);
 txt(r,'فلماذا لم يكن<br>جزاؤهما واحدًا؟',84,'#fbfbf8',900,4.28,800);
 txt(r,'أول حديث في الأربعين يجيبك',54,G,1220,7.24,700);
 return null}},
{start:10.28,end:19.09,sec:'الحديث الأول',build:(r,c)=>{SH(r,300);
 txt(r,'رواه',54,'#d9ebff',470,10.34,600);
 pill(r,'g','عمر بن الخطاب',74,150,570,12.34);
 txt(r,'رضي الله عنه',54,'#d9ebff',760,13.54,600);
 txt(r,'قال: سمعت رسول الله',60,'#fbfbf8',930,15.38,700);
 txt(r,'صلى الله عليه وسلم يقول',54,G,1040,16.66,700);
 return null}},
{start:19.09,end:39.22,sec:'نص الحديث',build:(r,c)=>{SH(r,200);
 H.add(r,`<div style="width:900px;height:880px;border:3px solid #b18a45;border-radius:28px;background:rgba(10,20,40,.55)"></div>`,'left:90px;top:470px',19.0,null,.3,0);
 const u=words(r,HW,'left:130px;width:820px;top:520px;font-size:58px;font-weight:700;line-height:1.8;text-align:center;direction:rtl','',19.0);
 txt(r,'رواه البخاري ومسلم',50,'#d9ebff',1420,36.94,600);
 return t=>u(t)}},
{start:39.22,end:48.05,sec:'الرجلان',build:(r,c)=>{SH(r,320);
 txt(r,'انظر كيف تكلّم النبي<br>عن الرجلين',66,G,470,39.53,800);
 txt(r,'الأول',56,'#d9ebff',760,44.69,700);
 pill(r,'gr','وجهته: الله ورسوله',66,140,850,46.41);
 return null}},
{start:48.05,end:55.17,sec:'',build:(r,c)=>{SH(r,320);
 txt(r,'والثاني',64,'#d9ebff',470,48.05,700);
 pill(r,'r','طلب دنيا يصيبها',64,130,570,49.61);
 txt(r,'أو',50,'#d9ebff',730,51.0,600);
 pill(r,'r','امرأة يتزوجها',64,130,810,51.24);
 txt(r,'ولم يسمِّ النبي<br>ما طلب',66,G,1010,53.01,800);
 return null}},
{start:55.17,end:63.29,sec:'عبارة واحدة',build:(r,c)=>{SH(r,320);
 txt(r,'قال فقط',58,'#d9ebff',470,55.17,700);
 pill(r,'g','«إلى ما هاجر إليه»',72,160,570,56.2);
 txt(r,'ابن رجب',56,G,820,58.25,700);
 pill(r,'c','تقليل لشأن ما طلب<br>وتهوين له',58,190,920,59.93);
 return null}},
{start:63.29,end:72.77,sec:'منا',build:(r,c)=>{SH(r,260);
 txt(r,'هذا حالنا كل يوم',66,G,470,63.29,800);
 pill(r,'c','طريق واحد',62,120,620,65.09);
 pill(r,'c','تعب واحد',62,120,770,66.33);
 pill(r,'g','ووجهتان',72,140,920,67.69);
 txt(r,'اسأل نفسك قبل أن تبدأ',54,'#d9ebff',1140,68.69,600);
 pill(r,'gr','إلى أين وجهتي؟',74,150,1240,71.33);
 return null}},
{start:72.77,end:78.3,sec:'',build:(r,c)=>{SH(r,320);
 txt(r,'لو غابت المكافأة<br>وغاب التقدير',74,'#fbfbf8',470,72.77,800);
 txt(r,'فماذا يبقى<br>سببًا لعملك؟',96,G,860,75.65,800);
 return null}}
);
SC.push({start:78.3,end:88.96,sec:'',build:(r,c)=>{CFG_=c;
 const b=78.64;
 H.add(r,`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="none" stroke="#f1d597" stroke-width="5"/><path d="M85 125 C45 98 40 70 54 56 C68 43 82 50 85 62 C88 50 102 43 116 56 C130 70 125 98 85 125 Z" fill="#f1d597"/></svg>`,'left:455px;top:480px',b+.2,null);
 H.add(r,`<div style="font-size:96px;font-weight:800">إعجاب</div>`,'left:100px;width:880px;text-align:center;top:660px',b+.36,null);
 H.add(r,`<div style="font-size:58px;font-weight:700;color:#f1d597">العربية الواضحة حيّة</div>`,'left:100px;width:880px;text-align:center;top:800px',b+2.69,null);
 H.add(r,`<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="none" stroke="#f1d597" stroke-width="5"/><circle cx="58" cy="85" r="13" fill="#f1d597"/><circle cx="112" cy="58" r="13" fill="#f1d597"/><circle cx="112" cy="112" r="13" fill="#f1d597"/><path d="M58 85 L112 58 M58 85 L112 112" stroke="#f1d597" stroke-width="5"/></svg>`,'left:455px;top:930px',b+6.4,null);
 H.add(r,`<div style="font-size:96px;font-weight:800">مشاركة</div>`,'left:100px;width:880px;text-align:center;top:1110px',b+6.84,null);
 H.add(r,`<div style="font-size:58px;font-weight:700;color:#f1d597">أهدِها لمن تحب</div>`,'left:100px;width:880px;text-align:center;top:1235px',b+8.56,null);
 who(r,b+8.89);r.lastChild.style.top='1385px';
 return null}});
