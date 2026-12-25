// Episode 8 «لماذا أتعب وأنا لم أبذل جهدًا؟» — one battery runs through the whole film
// ---------- 1
F[1]=t=>{const a=wd(1,3)-.1,b=wd(1,7)-.1,q=wd(1,9)-.1,z=ss(q,q+.3,t),l=lerp(.72,.10,ss(b-.2,b+.9,t));
 return BED(t,{w:.75*ss(b-.2,b+.4,t),tilt:3*S(t*.8),rest:t<.35?1:0},'#ffe9d6','#f8c9a8',WIN(820,770,'#cfe5fb',sun(820,800,56,t,1)))+BATT(300,770,.74*back(.35,.9,t)*(1+.02*S(t*4)),l,t)+(z>0?`<g transform="translate(300 985) scale(${L(t,q)})">${qm(0,0,150,1,C.orange)}</g>`:'')};
X[1]=t=>{const b=wd(1,7)-.12,q=wd(1,9)-.12;return t<b+.02?T(line('نمتِ جيدًا',t,.05,b)+line('ولم تبذلي <em>جهدًا</em>',t,wd(1,2)-.05,b)):t<q+.02?T(line('ومع ذلك: <em>تعب</em>',t,b+.05,q)):T(line('فما <em>السبب؟</em>',t,q+.05,999))};

// ---------- 2: about two in three
F[2]=t=>{const s0=TL[2].s-.25,d=[wd(2,3)-.1,wd(2,3)+.35],n=wd(2,12)-.15,k=wd(2,13)-.1;
 const P=[[190,C.iris,C.violet,1,0],[540,'#e79a56','#c98a4b',4,1],[890,'#4f9d83','#3f7f8c',7,2]];
 return bg('#efe6fb')+wave([C.lilac,'#d3bff0'],1500,t,{A:42})+P.map(([x,h,f,kk,j])=>{const e=back(s0+.05+j*.12,s0+.6+j*.12,t),u=j<2?ss(d[j],d[j]+.7,t):0;return at(x,1330+260*(1-cl(e)),.90,woman(t,{h,d:f,k:kk,w:.9*u,tilt:j<2?-4*u:0}))+at(x,960,1.38*e*(1+.05*S(t*5)*u),batt(lerp(.86,.16,u),t))}).join('')
 +(t>n?at(300,700,L(t,n),plate(0,0,430,190,'#fffdfb',56)+at(132,0,.72,`<circle r="86" fill="#2b2150"/>${moon(-2,2,.62)}`)+TX(52,-10,'قد لا يزول',46,C.night,700,'start')+TX(52,54,'بالنوم',46,'#b0431d',700,'start')):'')+(t>k?at(790,700,L(t,k),plate(0,0,430,190,'#fffdfb',56)+at(134,0,1.1,`<circle r="50" fill="${RED}"/><path d="M-20 -20L20 20M20 -20L-20 20" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`)+TX(62,22,'ليس كسلًا',50,C.night,700,'start')):'')};
X[2]=t=>T(line('التعب يصيب نحو',t,wd(2,0),999)+line('<em>2 من كل 3</em> مصابين',t,wd(2,3)-.1,999))+srcH('المصدران: 1، 2',t,wd(2,3),999);

// ---------- 3: the battery gets smaller and empties faster
F[3]=t=>{const s0=TL[3].s-.25,i1=wd(3,5)-.1,i2=wd(3,7)-.1,a=wd(3,9)-.15,d=wd(3,13)-.1,k=lerp(1,.62,ss(a,a+.9,t)),l=lerp(.92,.10,ss(d,d+.85,t)),e=back(s0+.05,s0+.65,t);
 return bg('#e3eefb')+wave(['#c4d8f2','#a8c3e8'],1400,t,{A:44})+glow(540,880,600,'#fff',.7)+BATT(540,880,1.35*e,l,t,{k,ghost:ss(a+.2,a+.7,t),face:1,w:cl((.7-l)*2)})
 +[[i1,800,1310,'المرض',`<g transform="translate(0 4)">${bf(0,0,1.15,.95)}</g>`],[i2,280,1310,'قلة النوم',at(0,0,.72,`<circle r="88" fill="#2b2150"/>${moon(-2,2,.62)}`)]].map(([T0,x,y,l_,ic])=>{const q=L(t,T0);return q<=0?'':`<path d="M${x} ${y-120}L${lerp(x,540,.42)} ${1120}" stroke="${C.orange}" stroke-width="12" stroke-dasharray="4 24" stroke-linecap="round" stroke-dashoffset="${-t*50}" opacity="${cl(q)}"/>`+gridC(x,y,400,240,q,ic,l_,{fs:58,iy:-36})}).join('')};
X[3]=t=>{const a=wd(3,8)-.12;return t<a+.02?T(line('تخيلي طاقتكِ',t,wd(3,0),a)+line('<em>مثل بطارية</em>',t,wd(3,2)-.05,a)):T(line('قد تصير <em>أصغر</em>',t,a+.05,999)+line('فتفرغ <em>بسرعة</em>',t,wd(3,13)-.05,999))};
{const x=X[3];X[3]=t=>x(t)+srcH('المصدر: 3 | البطارية تشبيه مبسّط',t,wd(3,2),999)}

// ---------- 4: lupus activity
F[4]=t=>{const s0=TL[4].s-.25,u=wd(4,3)-.1,p=wd(4,11)-.1,h=lerp(.06,.86,ss(u,u+1.4,t)),sea=SEA(1260,t,h),l=lerp(.85,.14,ss(u+.2,u+1.8,t));
 return SKY(h,t)+sea[0]+boat(t,h,{x:560,y:1230,s:.98,w:ss(u,u+.8,t)})+sea[1]+sea[2]+BATT(230,800,.66*back(s0+.1,s0+.7,t),l,t)+(t>p?waves(850,820,t,p+.2)+at(850,820,1.28*L(t,p),handset(t)):'')};
X[4]=t=>{const a=wd(4,5)-.12;return (t<a+.02?T(line('قد يكون السبب',t,wd(4,0),a)+line('<em>نشاط الذئبة</em>',t,wd(4,3)-.05,a)):T(line('أشد من المعتاد؟',t,a+.05,999)+line('<em>اتصلي بالفريق</em>',t,wd(4,11)-.05,999),'dark'))+srcH('المصدران: 2، 4 | البحر تشبيه مبسّط',t,wd(4,3),999)};

// ---------- 5: other causes, many of them treatable
const IC5=[t=>`<path d="M0 -62C30 -18 44 4 44 26A44 44 0 0 1 -44 26C-44 4 -30 -18 0 -62Z" fill="#f3c4bd" stroke="${RED}" stroke-width="7"/><path d="M-40 34Q-18 24 0 34T40 34C36 58 18 70 0 70S-36 58 -40 34Z" fill="${RED}"/>`,
 t=>`<path d="M-40 -66V-20Q-40 10 -84 34V74H84V34Q40 10 40 -20V-66Z" fill="${C.skin}"/><g transform="translate(0 8)"><path d="M-8 6C-14 -34 -46 -44 -44 -8C-43 18 -22 32 -8 18ZM8 6C14 -34 46 -44 44 -8C43 18 22 32 8 18Z" fill="#c9566a"/><rect x="-12" y="2" width="24" height="16" rx="7" fill="#c9566a"/></g>`,
 t=>`<path d="M-66 -36Q-20 -34 0 0Q20 34 66 36" fill="none" stroke="${C.iris}" stroke-width="40" stroke-linecap="round"/>`+dot([0,0],22,1,t),
 t=>`<circle r="66" fill="#2b2150"/>${moon(-4,2,.5)}<path d="M-92 26H-56M-34 26H-6M26 26H48M72 26H92" stroke="${C.gold}" stroke-width="13" stroke-linecap="round"/>`,
 t=>`<circle r="50" cy="16" fill="${C.skin}"/>${face(12,{w:1})}<g transform="translate(${5*S(t*1.5)} -54)" fill="#8d86a8"><circle cx="-30" r="22"/><circle cy="-10" r="30"/><circle cx="32" cy="2" r="22"/><rect x="-50" y="0" width="100" height="24" rx="12"/></g>`,
 t=>at(0,-4,.60,med(C.iris,'؟',{fs:72}))];
const N5=[['فقر دم',5],['خمول الغدة الدرقية',8],['ألم',12],['نوم متقطع',14],['اكتئاب',17],['دواء',19]];
F[5]=t=>{const s0=TL[5].s-.25,g=wd(5,20)-.1,u=ss(g,g+1.6,t);return bg('#efe6fb')+wave([C.lilac,'#d3bff0'],1540,t,{A:36})+BATT(540,560,.70*back(s0+.05,s0+.6,t),lerp(.14,.62,u),t)
 +N5.map(([l,w],i)=>{const T0=wd(5,w)-.1,q=L(t,T0,.4),x=i%2?285:795,y=850+(i/2|0)*250,n=i<5?wd(5,N5[i+1][1])-.1:1e3,act=ss(T0,T0+.2,t)*(1-ss(n-.1,n+.1,t));return gridC(x,y,488,232,q,IC5[i](t),l,{act,fs:l.length>12?46:54,is:.98,iy:-34})}).join('')};
X[5]=t=>`<div class="t" style="top:176px">${line('أو يكون هناك <em>سبب آخر</em>',t,wd(5,0),999)}</div>`+chipH('كثير منها له علاج',t,wd(5,20)-.05,999)+srcH('المصادر: 4، 5، 6',t,wd(5,5),999);

// ---------- 6: notice and write
const PT=[[360,-40],[240,-150],[90,-60],[-60,150],[-200,190],[-350,70]];
F[6]=t=>{const s0=TL[6].s-.25,e=back(s0+.05,s0+.65,t),a=wd(6,2)-.1,u=ss(a,wd(6,5)+.5,t),m1=wd(6,3)-.05,m2=wd(6,6)-.05,m3=wd(6,9)-.1;
 let d=`M${PT[0]}`;for(let i=0;i<PT.length-1;i++){const p=PT[Math.max(0,i-1)],q=PT[i],r=PT[i+1],s=PT[Math.min(PT.length-1,i+2)];d+=`C${q[0]+(r[0]-p[0])/6} ${q[1]+(r[1]-p[1])/6} ${r[0]-(s[0]-q[0])/6} ${r[1]-(s[1]-q[1])/6} ${r}`}
 const mk=(x,y,T0,c,lb,dy)=>{const q=L(t,T0);return q<=0?'':glow(x,y,110,c,.6*q)+`<circle cx="${x}" cy="${y}" r="${24*q}" fill="${c}" stroke="#fffdfb" stroke-width="8"/>`+TG(x,y+dy,lb,q,c,42)};
 return bg(C.leaf)+wave(['#b9dccb','#9ecdb4'],1430,t,{A:46})+at(540,1000+900*(1-cl(e))-30*S(cl(e)*PI),1,book(`<path d="M-400 -190V270H400" fill="none" stroke="#cbbfe0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`+TX(-392,-206,'الطاقة',36,C.plum,600,'end')+[['صباحًا',330],['ظهرًا',90],['عصرًا',-130],['مساءً',-340]].map(([l,x])=>TX(x,330,l,40,C.plum,600)).join('')+`<path d="${d}" pathLength="1" fill="none" stroke="${C.iris}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${u} 2"/>`+mk(-200,190,m1,RED,'يشتد تعبي',-72)+mk(240,-150,m2,GRN,'تتحسن طاقتي',-70)+(t>m3?at(0,392,0,''):''),{title:'طاقتي اليوم',c:C.violet}))
 +(t>m3?at(540,1535,L(t,m3),plate(0,0,820,140,'#2b2150',70)+moon(318,0,.62)+TX(236,20,'نومي: استيقظت مرتين',58,'#fff',700,'start')):'')};
X[6]=t=>T(line('ولمعرفة السبب <em>اكتبي:</em>',t,wd(6,0),999))+srcH('المصدر: 7 | مثال للتوضيح',t,wd(6,3),999);

// ---------- 7: gentle regular movement
F[7]=t=>{const s0=TL[7].s-.25,a=wd(7,6)-.1,m=[a,a+.55,wd(7,8)-.05,wd(7,9)],sc=(t-s0)*150;
 return bg('#dcecfb')+sun(96,590,54,t,1)+[0,1,2,3].map(i=>{const x=((i*420-sc*.6)%1680+1680)%1680-240;return tree(x,1190,.95,i%2?'#7fc09a':'#96cfa8')}).join('')+`<path d="M-20 1180H1100V1960H-20Z" fill="#bfe3cb"/><path d="M-20 1235H1100V1420H-20Z" fill="#f3e2c8"/><path d="M-60 1328H1140" stroke="#fffdfb" stroke-width="10" stroke-dasharray="60 60" stroke-dashoffset="${sc%120}"/>`
 +at(290,1115,.86,WALK(t,{sm:1}))+[5,7,9,11].map((v,i)=>{const T0=m[i],q=eo(T0,T0+.5,t),x=940-i*118,h=v*34*q;return q<=0?'':`<rect x="${x-46}" y="${1130-h}" width="92" height="${h}" rx="20" fill="${mix(C.apr,GRN,i/3)}" stroke="#fffdfb" stroke-width="6"/>`+TX(x,1130-h-20,v,50,C.night,700,'middle',q)}).join('')+(t>a?TX(764,690,'دقائق المشي',46,C.plum,600,'middle',ss(a,a+.3,t)):'')};
X[7]=t=>{const a=wd(7,5)-.12;return (t<a+.02?T(line('وقد تخفف <em>الحركة</em>',t,wd(7,0),a)+line('المنتظمة التعب',t,wd(7,3)-.05,a)):T(line('ابدئي <em>بدقائق قليلة</em>',t,a+.05,999)+line('وزيديها بالتدريج',t,wd(7,8)-.05,999)))+chipH('بعد سؤال الفريق',t,wd(7,10)-.05,999)+srcH('المصادر: 1، 8، 9 | الأرقام مثال',t,wd(7,2),999)};

// ---------- 8: three questions, and the medicine stays
F[8]=t=>{const m=wd(8,16)-.15,o=ss(m-.05,m+.3,t);let s=o<1?ask3(t,8,[['هل الذئبة|نشطة الآن؟',3,66],['هل نفحص|الدم والغدة؟',7,66],['هل أحد أدويتي|يسبب التعب؟',11,62]],{c:'#e3eefb',cs:['#c4d8f2','#a8c3e8'],y0:535,st:214}):'';
 if(o>0)s+=op(o,bg('#fde3dc')+wave(['#f7c3b4','#f0a692'],1420,t,{A:42})+glow(540,980,560,'#fff',.8)+at(540,960,2.3*L(t,m,.45),med(C.iris,'دوائي',{fs:50}))+`<g transform="translate(540 1270)"><path d="M-330 14H330" stroke="${C.plum}" stroke-width="18" stroke-linecap="round"/></g>`+(t>wd(8,18)-.1?okB(790,790,1.5*L(t,wd(8,18)-.1)):''));return s};
X[8]=t=>{const m=wd(8,16)-.15;return (t<m+.02?`<div class="t" style="top:180px">${line('اسألي طبيبكِ <em>بثقة</em>',t,wd(8,0),m)}</div>`:T(line('<em>لا توقفي</em> أي دواء',t,m+.05,999)+line('قبل سؤال الطبيب',t,wd(8,20)-.05,999)))+srcH(t<m?'المصدران: 1، 6':'المصدر: 1',t,wd(8,3),999)};

// ---------- 9: the circle charges the battery
const CR=[[815,585,'طبيب الروماتيزم','يبحث عن السبب',1,'joint',C.violet,{hair:'#3a2a24',beard:1,sk:C.skin2,k:2}],[265,585,'الصيدلي','يراجع الأدوية',4,'pill','#2f6b56',{hair:'#5b3a29',sk:C.skin,k:5}],[815,1175,'العلاج الطبيعي','يختار التمارين',7,'move','#c26a12',{hair:'#2b2230',sk:C.skin2,k:8}],[265,1175,'الأخصائي النفسي','عند الاكتئاب',11,'talk','#e2717d',{hair:'#8b8296',sk:C.skin,k:11}]];
F[9]=t=>circle(t,9,CR,{cy:930,q:wd(9,0)+.1,hw:190,hh:115,lb:'طاقتكِ',ty:142,ring0:0,mid:t=>{const l=.14+[1,4,7,11].reduce((a,k)=>a+.17*ss(wd(9,k)+.1,wd(9,k)+.9,t),0);return glow(0,0,330,C.gold,.35+.12*S(t*2.4))+BATT(0,0,.60,l,t)}});
X[9]=t=>T(line('والفريق <em>معكِ</em> في هذا',t,wd(9,0),999))+chipH('دائرة الرعاية: حسب حاجتكِ',t,wd(9,1)+.3,999)+srcH('المصدران: 1، 9',t,wd(9,4),999);

// ---------- 10: say it clearly
F[10]=t=>{const s0=TL[10].s-.25,a=wd(10,3)-.12,b=wd(10,10)-.12,h=ss(b+.5,b+1.5,t),e=back(s0+.05,s0+.6,t),f=1-ss(b-.1,b+.2,t);
 return bg('#fbe6d6')+wave(['#f7cfb0',C.clay],1390,t,{A:44})+at(250,1330+220*(1-cl(e)),1.12,man(t,{d:'#4f86a6',tilt:lerp(-2,5,h),k:8}))+at(835,1330+220*(1-cl(e)),1.12,woman(t,{h:C.iris,d:C.violet,k:1,tilt:-4,w:.42*(1-h)}))
 +(h>0?arm(`M390 1470Q${lerp(400,480,h)} 1560 ${lerp(410,560,h)} ${lerp(1560,1440,h)}`,'#4f86a6',84)+`<circle cx="${lerp(412,574,h)}" cy="${lerp(1552,1428,h)}" r="42" fill="${C.skin2}"/>`+arm(`M745 1500Q700 1560 ${lerp(720,640,h)} ${lerp(1570,1430,h)}`,C.violet,78)+`<circle cx="${lerp(716,628,h)}" cy="${lerp(1560,1420,h)}" r="38" fill="${C.skin}"/>`+hrt(600,1290-20*h+8*S(t*3),.8*back(b+1.2,b+1.7,t),'#ff7a5c'):'')
 +(f>0?op(f,speech(560,750,940,['تعبي لا يظهر على وجهي','لكنه حقيقي'],L(t,a,.45),{fs:76,tail:[270,120],o:[1,ss(wd(10,8)-.1,wd(10,8)+.2,t)]})):'')+(t>b?speech(560,750,860,['ساعدوني اليوم','في أمر واحد'],L(t,b,.45),{fs:92,tail:[260,120],o:[1,ss(wd(10,12)-.1,wd(10,12)+.2,t)]}):'')};
X[10]=t=>T(line('وقولي لعائلتكِ <em>بوضوح</em>',t,wd(10,0),999))+srcH('المصدر: 5',t,wd(10,3),999);

// ---------- 11: today's step
const L11=[{t:'اليوم: يشتد تعبي',y:1035,a:wd(11,5)-.05,b:wd(11,6)+.25},{t:'الساعة 3 عصرًا',y:1185,a:wd(11,6)+.35,b:wd(11,8)+.25}];LINES.push([L11,72]);
F[11]=t=>{const s0=TL[11].s-.25,o=back(s0+.05,s0+.65,t),[px,py]=penAt(L11,900,t),wr=L11.some(l=>t>l.a&&t<l.b),b=L11[1].b,hi=Math.max(1-eo(L11[0].a-.5,L11[0].a-.05,t),ss(b+.1,b+.6,t)),k=wd(11,3)-.1;
 return bg('#ffe9d6')+wave(['#f8c9a8',C.clay],1480,t,{A:44})+at(540,1080+900*(1-o),1,book(`<path d="M-370 -20H370M-370 130H370M-370 280H370" stroke="${C.lilac}" stroke-width="7" stroke-linecap="round"/>`,{title:'دفتري'}))+(t>k?clock(195,1475,1.25*L(t,k),lerp(360,720,ss(k,k+1.4,t))):'')+wrT(L11[0],0,900,72,t)+wrT(L11[1],1,900,72,t)+(hi<1?pen(px+12,py+6,wr,t,hi):'')};
X[11]=t=>T(line('خطوتكِ اليوم: <em>اكتبي</em>',t,wd(11,0),999)+line('متى يشتد تعبكِ؟',t,wd(11,3)-.05,999))+srcH('المصدر: 7 | مثال للتوضيح',t,wd(11,3),999);

cover('الحلقة الثامنة','لماذا أتعب وأنا<br>لم أبذل <em>جهدًا؟</em>','أسباب نستطيع أن نبحث عنها','e8',(t,u)=>BATT(540,1085,.70,.12,t,{})+at(540,1545,1.28,woman(t,{h:C.iris,d:C.violet,k:1,w:.8,tilt:-4})));
finish(['إرشادات الجمعية البريطانية (BSR) للذئبة، 2026','مكتب صحة المرأة الأمريكي: أعراض الذئبة','مستشفى رويال بيركشاير (NHS): التعب، 2026','مركز جونز هوبكنز للذئبة: الأعراض','دراسة FAME عن التعب في الذئبة، 2017','MedlinePlus: التعب، الأسباب والفحوص','MedlinePlus: التعب','مراجعة علمية لتوصيات EULAR، 2023','جمعية التهاب المفاصل (Arthritis UK): الذئبة']);
