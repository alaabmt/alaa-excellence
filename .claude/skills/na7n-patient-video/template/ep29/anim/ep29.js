// Episode 29 «هل أصدّق كل نصيحة عن الذئبة؟» — three questions before you trust; no cross anywhere
const FRN=(t,o={})=>woman(t,{h:'#c2611a',d:'#e8a15c',k:4,...o});
const FRH={scarf:'#c2611a',coat:'#e8a15c',top:'#c2611a',k:4};
const LEAF=`<path d="M0 62Q-74 10 -30 -66Q50 -44 40 18Q30 52 0 62Z" fill="#6fae7f"/><path d="M4 56Q0 0 -22 -48" fill="none" stroke="#fffdfb" stroke-width="7" stroke-linecap="round"/>`;
// ---------- 1: a message, then many phones
F[1]=t=>{const m=L(t,wd(1,1)-.1,.45),b=wd(1,11)-.1,sh=(t<wd(1,3)+.2&&t>-.3?5*S(t*38)*(1-ss(wd(1,2),wd(1,3)+.2,t)):0),P=[[890,640],[180,640],[930,960],[150,960],[900,1270],[180,1270],[690,612],[390,612],[700,1420],[380,1420]],u=ss(b-.15,b+.35,t);
 return BGP('li',t,1640)+PHN(540+sh,1010,lerp(1.0,.62,u),`<rect x="-252" y="-456" width="504" height="150" fill="${C.iris}"/>${TX(0,-340,'الرسائل',64,'#fff')}`+(m>0?at(0,-80,.76*m,MSG(t)):'')+(t>wd(1,10)-.1?at(0,130,L(t,wd(1,10)-.1,.4),plate(0,0,400,120,'#e2d3f5',50)+TX(0,24,'جرّبيها',66,C.violet)):''),{r:sh*.12})
 +P.map(([x,y],i)=>{const a=b+i*.12,q=ss(a,a+.45,t);return q<=0?'':(q<1?at(lerp(540,x,q),lerp(960,y,q)-70*S(q*PI),.22,MSG(t)):SPH(x,y,.95*L(t,a+.38,.35)))}).join('')};
X[1]=t=>{const b=wd(1,10)-.12;return TT(t,[['وصلتكِ <em>رسالة</em>',.02,'في الهاتف',wd(1,2)-.05,b],['«جرّبيها،',b+.05,'<em>وأرسليها»</em>',wd(1,11)-.05]])+chipS('هل هذه الرسالة صحيحة؟',t,wd(1,3),999,54)};
// ---------- 2: three windows to knowledge
F[2]=t=>{const b=wd(2,4)-.15,z=ss(b-.1,b+.4,t);let s='';
 if(z<1)s+=BGP('ye',t,1560)+at(540,1330,1.5,W0(t))+MAGN(860,1010+12*S(t*2.2),1.0*L(t,wd(2,2)-.15,.45),-8)+qm(230,900+10*S(t*2+1),220,L(t,wd(2,3)-.1,.45));
 if(z>0)s+=op(z,BGP('li',t,1640)+rowC(540,730,960,240,L(t,wd(2,11)-.12,.45),at(0,0,.56,AV(0,0,1,RHO,C.violet,t)),'يسألون الطبيب','',{fs:74})+rowC(540,1010,960,240,L(t,wd(2,13)-.12,.45),at(-6,-6,1.0,mag(C.violet)),'يبحثون في الإنترنت','',{fs:70,ib:'#d9ecfb'})+rowC(540,1290,960,240,L(t,wd(2,16)-.12,.45),at(24,0,.42,AV(0,0,1,FRH,'#c2611a',t))+at(-34,8,.42,AVW(0,0,1,t)),'يسمعون تجارب غيرهم','',{fs:66,ib:'#ffe0a3'})+(t<wd(2,11)?at(540,1000,L(t,b+.1,.45)*(1-ss(wd(2,11)-.35,wd(2,11)-.1,t)),bookBig()):''));
 return s};
const bookBig=()=>plate(0,0,560,640,'#fffdfb',30)+`<rect x="-280" y="-320" width="560" height="170" rx="30" fill="${C.violet}"/>`+TX(0,-212,'دراسة',96,'#fff')+bf(0,0,1.9,1,C.iris,'#c5afe9')+[0,1,2].map(j=>`<path d="M200 ${140+j*56}H${[-200,-140,-180][j]}" stroke="#d3bff0" stroke-width="18" stroke-linecap="round"/>`).join('');
X[2]=t=>{const b=wd(2,4)-.12;return TT(t,[['من حقكِ',wd(2,0),'<em>البحث والسؤال</em>',wd(2,2)-.05,b],['في دراسة عن الذئبة',b+.05,'<em>قال المرضى:</em>',wd(2,8)-.05]])+srcH('المصدر: 1',t,wd(2,5),999)};
// ---------- 3: from someone who loves you, and still wrong
F[3]=t=>{const b=wd(3,11)-.15,z=ss(b-.1,b+.4,t),bad=ss(wd(3,3)-.1,wd(3,4)+.2,t),h=L(t,wd(3,7)-.1,.45);let s='';
 if(z<1)s+=BGP('pe',t,1540)+at(250,1360,1.18,FRN(t,{tilt:4}))+at(830,1360,1.18,W0(t,{tilt:-4,w:.5*bad}))+at(lerp(300,540,ss(TL[3].s,wd(3,2)+.2,t)),840+8*S(t*2),1.18*E0(3,t),MSG(t,{h,bad}))+(h>0?floatH(t,300,1080,5,.9):'');
 if(z>0)s+=op(z,BGP('li',t,1600)+at(540,830,1.2,MSG(t,{h:1,bad:.6}))+[0,1,2].map(i=>CNT(840-i*300,1310,1.25*L(t,wd(3,12)-.1+i*.26,.42),i+1,'',[C.violet,C.orange,'#4f9d83'][i])).join('')+MAGN(lerp(250,430,ss(b,b+1.6,t)),860+20*S(t*2),1.25*L(t,b+.05,.45)));
 return s};
X[3]=t=>{const a=wd(3,5)-.12,b=wd(3,11)-.12;return TT(t,[['قد تأتي',wd(3,1),'<em>معلومة خاطئة</em>',wd(3,3)-.05,a],['من شخص يحبكِ',a+.05,'<em>ويريد لكِ الخير</em>',wd(3,8)-.05,b],['فاسألي',b+.05,'<em>ثلاثة أسئلة</em>',wd(3,12)-.05]])+srcH('المصدر: 2',t,wd(3,1),999)};
// ---------- 4: who wrote it?
F[4]=t=>{const b=wd(4,3)-.15,z=ss(b-.1,b+.4,t);let s='';
 if(z<1){const u=ss(wd(4,1)-.2,wd(4,2)+.3,t);s+=BGP('li',t,1600)+at(540,900,1.35*E0(4,t),MSG(t,{h:1,bad:.6}))+PILL(540,1220,'الكاتب: ؟',L(t,wd(4,2)-.1,.42),'#b0431d',96)+MAGN(lerp(960,290,u),lerp(760,1230,u),1.15)}
 if(z>0)s+=op(z,bg('#e3eefb')+cloudBand(t)+`<rect x="-20" y="1330" width="1120" height="640" fill="#a8c3e8"/>`+[[880,0,5,'وزارة صحة','#6d4aa2'],[540,1,8,'كلية طب','#46659f'],[200,2,11,'جمعية طبية','#2f7d5b']].map(([x,k,w,l,c])=>{const on=ss(wd(4,w)-.1,wd(4,w)+.3,t);return BLDG(x,1330,1.0*L(t,b+.05+k*.12,.45),k,on)+PILL(x,1424,l,L(t,wd(4,w)-.05,.4),c,46)}).join('')+(t>wd(4,13)-.1?[880,540,200].map((x,i)=>okB(x+118,1010,1.1*L(t,wd(4,13)-.1+i*.14,.35))).join(''):''));
 return s};
const cloudBand=t=>at(240+20*S(t*.5),730,1.0,cloudI('#fffdfb',1.6))+at(820-20*S(t*.4),660,1,cloudI('#fffdfb',1.3));
X[4]=t=>{const b=wd(4,3)-.12;return TT(t,[['أولًا:',wd(4,0),'<em>من كتبها؟</em>',wd(4,1)-.05,b],['ابحثي عن',b+.05,'<em>جهة معروفة</em>',wd(4,5)-.05]])+srcH('المصدر: 2',t,wd(4,2),999)};
// ---------- 5: source and date; the same question for us
const SRL=['دراسة نوعية، 2023','MedlinePlus','هيئة الصحة البريطانية','مركز جونز هوبكنز','استطلاع المرضى، 2022'];
F[5]=t=>{const b=wd(5,5)-.15,z=ss(b-.1,b+.4,t);let s='';
 if(z<1)s+=BGP('ye',t,1600)+at(540,770,1.12*E0(5,t),MSG(t,{h:1,bad:.6}))+rowC(540,1110,900,220,L(t,wd(5,1)-.1,.42),LNKI(),'المصدر: ؟','',{fs:96})+rowC(540,1370,900,220,L(t,wd(5,3)-.1,.42),`<g transform="scale(.72)">${cal(5,C.orange,1)}</g>`,'التاريخ: ؟','',{fs:96,ib:'#ffe0a3'});
 if(z>0){const q=wd(5,9)-.15;s+=op(z,BGP('li',t,1640)+PHN(540,1040,1.12*L(t,b,.5),(t<q?`<rect x="-252" y="-456" width="504" height="912" fill="${C.violet}"/>`+bf(0,-60,3.0,.94+.06*S(t*5),C.lilac,'#fffdfb')+TX(0,190,'نَحْنُ والذئبة',72,'#fff'):op(ss(q,q+.3,t),TX(0,-320,'مصادر هذا الفيديو',54,C.night)+SRL.map((l,i)=>op(ss(q+.15+i*.22,q+.45+i*.22,t),`<g transform="translate(0 ${-220+i*122})"><circle cx="196" cy="-12" r="30" fill="${C.violet}"/><text x="196" y="2" text-anchor="middle" font-size="36" font-weight="700" fill="#fff">${i+1}</text>${TX(150,2,l,36,C.night,700,'start')}<path d="M-216 52H226" stroke="${C.lilac}" stroke-width="4"/></g>`)).join(''))))+(t>wd(5,14)-.3?MAGN(lerp(200,430,ss(wd(5,14)-.3,wd(5,14)+.6,t)),lerp(760,1210,ss(wd(5,14)-.3,wd(5,14)+.6,t)),1.05*L(t,wd(5,14)-.3,.35)):''))}
 return s};
X[5]=t=>{const b=wd(5,5)-.12,c=wd(5,9)-.12;return TT(t,[['ثانيًا: ما <em>المصدر؟</em>',wd(5,0),'وما <em>التاريخ؟</em>',wd(5,3)-.05,b],['وهذا السؤال',b+.05,'<em>لنا أيضًا</em>',wd(5,7)-.05,c],['مصادرنا في آخر',c+.05,'<em>كل فيديو</em>',wd(5,12)-.05]])+srcH('المصدر: 2',t,wd(5,1),999)};
// ---------- 6: are they selling something?
const SGN=(t,x,y,q,l,off)=>q<=0?'':(off<1?glow(x,y,430,C.gold,.6*(1-off)):'')+at(x,y,q,`<rect x="-420" y="-104" width="840" height="208" rx="52" fill="${mix('#c2411c','#c9c3d4',off)}"/>${[...Array(18)].map((_,i)=>{const p=i<9;return `<circle cx="${-368+(i%9)*92}" cy="${p?-82:82}" r="11" fill="${mix((Math.floor(t*6)+i)%2?'#ffe9a8':'#ffb84d','#8b8599',off)}"/>`}).join('')}${TX(0,30,l,92,mix('#fffdfb','#4f4960',off))}${off>0?`<path d="M${330} 0H${330-660*off}" stroke="#c2411c" stroke-width="12" stroke-linecap="round"/>`:''}`);
F[6]=t=>{const b=wd(6,4)-.15,z=ss(b-.1,b+.4,t);let s='';
 if(z<1){const q=L(t,wd(6,2)-.12,.45);s+=BGP('pe',t,1600)+at(540,850,1.3*E0(6,t),MSG(t,{h:1,bad:.6}))+at(770,1240,1.5,herbB)+(q>0?at(350,1220,1.25*q,`<g transform="rotate(${-8+5*S(t*3)})"><path d="M-190 0L-120 -90H170Q194 -90 194 -66V66Q194 90 170 90H-120Z" fill="${C.gold}"/><circle cx="-116" r="16" fill="#fffdfb"/>${TX(36,30,'السعر؟',84,C.night)}</g>`):'')}
 if(z>0)s+=op(z,bg('#2f2856')+glow(540,1000,900,'#6d4aa2',.5)+[[740,'شفاء كامل',7,8],[1010,'خلطة سرية',9,10],[1280,'نتيجة مضمونة',11,12]].map(([y,l,a,e],i)=>SGN(t,540,y,L(t,wd(6,a)-.12,.42),l,ss(we(6,e)-.02+(i==2?-.25:0),we(6,e)+.3+(i==2?-.25:0),t))).join(''));
 return s};
X[6]=t=>{const b=wd(6,4)-.12;return TT(t,[['ثالثًا: هل',wd(6,0),'<em>يبيعون شيئًا؟</em>',wd(6,2)-.05,b],['احذري كلمات',b+.05,'<em>مثل هذه</em>',wd(6,6)-.05,999,'dark']])+srcH('المصدران: 2، 3',t,wd(6,2),999)};
// ---------- 7: the friend's key opens the friend's door only
F[7]=t=>{const b=wd(7,7)-.15,z=ss(b-.1,b+.4,t);let s='';
 if(z<1)s+=BGP('pe',t,1500)+at(262,1330,1.25,FRN(t,{tilt:4}))+at(818,1330,1.25,W0(t,{tilt:-4}))+TBL(1500)+TCUP(t,390,1440,.74,'#c0692a','#e8a15c')+TCUP(t,690,1440,.74,'#c0692a','#8fb3e6')+(t>wd(7,5)-.1?hrt(540,900-12*S(t*3),2.2*L(t,wd(7,5)-.1,.45),'#ff7a5c')+floatH(t,540,1000,5,.9):'');
 if(z>0){const o=ss(wd(7,9)-.1,wd(7,9)+.4,t),m=ss(wd(7,10)-.05,wd(7,11)+.05,t),n=t>wd(7,11)+.05&&t<we(7,13)+.2?7*S(t*34):0;s+=op(z,BGP('bl',t,1290)+DOR(300,1290,330,560,'#c2611a',{op:.85*o,lt:'#fff3d6',in_:glow(270,1000,330,C.gold,.6*o)})+DOR(780,1290,330,560,C.violet,{op:0})+(t>wd(7,11)-.1?qm(780,625,230,L(t,wd(7,11)-.05,.4),C.gold):'')+at(lerp(300,790,m)+n,lerp(1080,1050,m)-120*S(m*PI),1.05*L(t,b+.05,.4),KEY('#e0a12b',1),-90)+at(270,1590,.98,FRN(t))+at(810,1590,.98,W0(t,{w:.35})))}
 return s};
X[7]=t=>{const b=wd(7,7)-.12;return TT(t,[['الحديث مع مريضة',wd(7,0),'<em>قد يريحكِ كثيرًا</em>',wd(7,5)-.05,b],['لكن ما نفعها',b+.05,'<em>قد لا ينفع غيرها</em>',wd(7,11)-.05]])+srcH('المصدران: 2، 4',t,wd(7,2),999)};
// ---------- 8: amber light at herbs, supplements and cupping
F[8]=t=>{const b=wd(8,7)-.15,c=wd(8,12)-.15,z=ss(b-.1,b+.4,t),y=ss(c-.1,c+.4,t);let s='';
 if(z<1)s+=BGP('ye',t,1560)+[[860,'أعشاب',0,herbB,.82],[540,'مكمّلات',1,vitB(),.92],[220,'حجامة',2,HJC(.98),1]].map(([x,l,k,ic,v])=>{const q=L(t,wd(8,k)-.1,.42);return q<=0?'':at(x,1190,q,plate(0,0,300,420,'#fffdfb',44)+at(0,-46,v,ic)+TX(0,170,l,68,C.night))}).join('')+ASKL(540,760,1.25*E0(8,t),t,ss(wd(8,3)-.1,wd(8,4)+.1,t));
 if(z>0&&y<1){const k=ss(wd(8,9)-.35,wd(8,9)+.05,t),sh=k>=1&&t<c?6*S(t*30):0;s+=op(z,BGP('pe',t,1560)+at(lerp(250,372,k)-Math.abs(sh),1130,1.45,herbB)+at(lerp(830,708,k)+Math.abs(sh),1130,1.45,med(C.iris,'دوائي'))+(k>=1?glow(540,1080,360,'#ff7a5c',.75)+[-54,-18,18,54].map(a=>`<path d="M540 960L540 ${900-16*Math.abs(S(t*9))}" stroke="${C.orange}" stroke-width="18" stroke-linecap="round" transform="rotate(${a} 540 1120)"/>`).join(''):''))}
 if(y>0)s+=op(y,BGP('gr',t,1500)+at(262,1330,1.22,pharm(t))+at(818,1330,1.22,W0(t,{tilt:-4}))+SAYB(t,600,800,800,[['قبل أن أجرّب:',wd(8,12)],['هل يناسبني؟',wd(8,13),'#b93f1c']],L(t,wd(8,12)-.12,.42),{fs:86,tail:[210,160]}));
 return s};
X[8]=t=>{const a=wd(8,3)-.12,b=wd(8,7)-.12,c=wd(8,12)-.12;return TT(t,[['أعشاب ومكمّلات',wd(8,0),'<em>وحجامة</em>',wd(8,2)-.05,a],['لا تناسب',a+.05,'<em>كل مريضة</em>',wd(8,5)-.05,b],['بعض الأعشاب',b+.05,'<em>يتعارض مع الأدوية</em>',wd(8,9)-.05,c],['اسألي',c+.05,'<em>قبل أن تجرّبي</em>',wd(8,13)-.05]])+box2('الإكيناسيا <em>قد تثير نوبة</em><br>أدوات الحجامة غير المعقمة <em>قد تنقل العدوى</em>',t,wd(8,2),999)+srcH('المصادر: 5، 6، 7',t,wd(8,2),999)};
// ---------- 9: the medicine stays, the message passes
F[9]=t=>{const u=ss(wd(9,5)-.3,we(9,8)-.1,t);return BGP('gr',t,1480)+TBL(1380)+glow(540,1130,560,C.gold,.55*L(t,wd(9,1)-.1,.5))+at(540,1210,1.75*E0(9,t),med(C.iris,'دوائي'))+(t>wd(9,1)-.1?okB(735,970,1.6*L(t,wd(9,2)-.05,.4)):'')+(u>0&&u<1?at(lerp(1420,-360,u),800+30*S(u*9),1.05,`<g transform="rotate(${-7+8*S(u*7)})">${MSG(t,{h:0,bad:1})}</g>`):'')};
X[9]=t=>TT(t,[['لا توقفي <em>دواءكِ</em>',wd(9,0),'من أجل رسالة',wd(9,5)-.05]])+srcH('المصدر: 3',t,wd(9,1),999);
// ---------- 10: take it to the pharmacist or the doctor
const CR=[[862,680,'الصيدلي','الأعشاب والأدوية',2,'pill',GRN,PHO],[218,680,'الطبيب','يعرف حالتكِ',4,'joint',C.violet,RHO]];
F[10]=t=>{const b=wd(10,5)-.15,z=ss(b-.1,b+.4,t);let s='';if(z<1){const k=L(t,wd(10,0)-.05,.4),u=ss(wd(10,2)-.3,wd(10,2)+.2,t);s+=circle(t,10,CR,{cy:1010,q:wd(10,0)-.1,r0:144,ty:158,mid:t=>ME(t)})+SPH(lerp(650,700,u),lerp(1090,740,u),.72*k,1)}
 if(z>0)s+=op(z,ASK(t,10,[['قرأت هذا.',6,84],['هل هو صحيح؟',8,84],['وهل يناسب حالتي وأدويتي؟',11,64]],{who:pharm,c:'gr',y0:640,st:200,dy:90,s0:b-.1})+SPH(560,1440,1.15*L(t,b+.2,.4)));return s};
X[10]=t=>{const b=wd(10,5)-.12;return TT(t,[['خذيها إلى',wd(10,0),'<em>الصيدلي أو الطبيب</em>',wd(10,2)-.05,b],['وقولي:',b+.05,'',0]])+srcH('المصادر: 2، 5، 8',t,wd(10,1),999)};
// ---------- 11: the finger stops before «send»
F[11]=t=>{const b=wd(11,7)-.1,z=ss(b-.1,b+.45,t);let s='';
 if(z<1){const k=ss(TL[11].s-.1,wd(11,3)+.2,t),bk=ss(wd(11,4)-.05,wd(11,5)+.1,t),hx=lerp(lerp(1150,650,k),880,bk),hy=lerp(lerp(1700,1420,k),1530,bk);s+=BGP('li',t,1660)+PHN(540,1030,1.12,`<rect x="-252" y="-456" width="504" height="150" fill="${C.iris}"/>${TX(0,-340,'أرسلي إلى…',58,'#fff')}`+at(0,-110,.76,MSG(t,{h:1,bad:.6}))+BTNR(270,'إرسال',mix(GRN,'#a9a3b5',bk),1,{fs:74,w:400,h:140}))+(bk>0?at(540,1080,bk,PILL(0,0,'توقفي قليلًا',1,'#b0431d',88)):'')+HIN(hx,hy,1,C.violet,C.skin,1.15)}
 if(z>0){const q=L(t,wd(11,9)-.1,.45),w=ss(wd(11,11)-.1,wd(11,12)+.2,t);s+=op(z,bg(mix('#e3eefb','#2f2856',w))+`<rect x="-20" y="1520" width="1120" height="460" fill="${mix('#a8c3e8','#231d44',w)}"/>`+at(540,1390,1.5,woman(t,{h:'#d5628f',d:'#a9476f',k:7,w:lerp(.2,1,w),tilt:-6*w}))+(q>0?at(830,1330,1.15*q,SPH(0,0,1.25)):'')+(w>0?CLD(540,800,1.0*L(t,wd(11,12)-.15,.4),['هل أترك علاجي؟'],{fs:70,tail:0,c:'#6d66a8'}):''))}
 return s};
X[11]=t=>{const b=wd(11,7)-.12;return TT(t,[['لستِ متأكدة؟',wd(11,0),'<em>لا ترسليها</em>',wd(11,4)-.05,b],['فقد تصل إلى',b+.05,'<em>مريضة خائفة</em>',wd(11,11)-.05]]).replace(/class="t "/g,t>wd(11,11)?'class="t dark"':'class="t "')+srcH('المصدر: 2',t,wd(11,4),999)};
// ---------- 12: one trusted site, saved
F[12]=t=>{const u=ss(wd(12,8)-.1,wd(12,9)+.3,t),st=L(t,wd(12,5)-.1,.5);return BGP('ye',t,1620)+PHN(540,1010,1.08*E0(12,t),`<rect x="-252" y="-456" width="504" height="150" fill="${C.violet}"/>${TX(0,-340,'مواقع صحية',62,'#fff')}`+[0,1,2].map(i=>{const h=i==1?ss(wd(12,5)-.1,wd(12,5)+.3,t):0;return at(0,-190+i*170,1+.06*h,plate(0,0,440,144,mix('#f3eefb','#fff0c4',h),32)+`<circle cx="160" r="42" fill="${['#8fb3e6',C.violet,'#8fcfae'][i]}"/>`+TX(100,20,'موقع '+['1','2','3'][i],56,C.night,700,'start')+(i==1?STAR(-160,0,.72*st):''))}).join('')+(u>0?at(0,350,L(t,wd(12,8)-.1,.4),plate(0,0,400,120,GRN,56)+TX(0,24,'محفوظ',68,'#fff')):''))+(st>0?glow(330,1010,260,C.gold,.5):'')};
X[12]=t=>{const b=wd(12,8)-.12;return TT(t,[['خطوتكِ اليوم: اختاري',wd(12,0),'<em>موقعًا صحيًا واحدًا</em>',wd(12,3)-.05,b],['واحفظيه',b+.05,'<em>في الهاتف</em>',wd(12,9)-.05]])+box2('اسألي فريقكِ عن مواقع <em>يثقون بها</em>',t,wd(12,6),999)+srcH('المصدر: 9',t,wd(12,3),999)};
cover('الحلقة التاسعة والعشرون','هل أصدّق<br><em>كل نصيحة</em><br>عن الذئبة؟','ثلاثة أسئلة قبل أن تصدّقي','e2',(t,u)=>at(540,1330,1.12,MSG(u,{h:1}))+MAGN(330,1560,1.15)+qm(860,1560,260,1,C.gold));
finish(['دراسة نوعية: عدم اليقين مع الذئبة (21 مريضًا ومريضة، إيران)، 2023','MedlinePlus: كيف أقيّم المعلومة الصحية؟','MedlinePlus: الاحتيال الصحي','MedlinePlus: الحياة مع مرض مزمن، التواصل مع الآخرين','هيئة الصحة البريطانية (NHS): الأعشاب والعلاجات المكمّلة','المركز الوطني الأمريكي للصحة التكميلية (NCCIH): الحجامة','مركز جونز هوبكنز للذئبة: خمسة أشياء يتجنبها المصاب','استطلاع دولي: مصادر معلومات مرضى الذئبة (2111 مشاركًا)، 2022','MedlinePlus: الحياة مع مرض مزمن، التعامل مع المشاعر']);
