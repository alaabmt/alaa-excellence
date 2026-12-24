// Episode 4 «لماذا تختلف أعراضي عن غيري؟»
const FC=[[C.iris,C.plum],[C.clay,'#8c4a5e'],[C.pine,'#4f9d83'],['#5f7fc0','#3f4f86']];
// ---------- 1: reading another woman's story at night
const bubF=(x,y,q,lb,c,b)=>q<=0?'':at(x,y,q,`<defs><clipPath id="b${lb.length}"><circle r="196"/></clipPath></defs><circle r="208" fill="#fffdfb" opacity=".9"/><circle r="196" fill="${c}"/><g clip-path="url(#b${lb.length})">${b}</g>`)+tag(x,y+206,lb,q,C.plum,48);
F[1]=t=>{const a=wd(1,5)-.1,p=wd(1,7)-.05,q=wd(1,8)-.05,z=wd(1,11)-.1,dm=ss(z,z+.4,t),w=ss(a,a+.6,t),sc=ss(.5,3,t);
 const scr=`<rect x="-62" y="-128" width="124" height="86" rx="12" fill="${C.apr}"/>${at(0,-62,.26,woman(t,{h:'#8c4a5e',d:C.clay,k:3}))}<rect x="-78" y="-42" width="156" height="192" fill="#fffdfb"/>${[0,1,2,3,4,5].map(i=>`<path d="M58 ${-14+i*26-0*sc}H${i%3==2?-10:-58}" stroke="${mix(C.lilac,C.iris,gau(sc*6,i+.5,.9))}" stroke-width="11" stroke-linecap="round"/>`).join('')}`;
 return bg(C.night)+glow(540,1500,900,C.violet,.8)+stars(t,.55,22,520)+wave(['#3b2359',C.plum],1420,t,{A:40})
 +op(1-.55*dm,bubF(806,706,L(t,p,.45),'قصتها','#ffe3cf',at(0,128,.54,fig(t,{f:C.clay,h:'#8c4a5e',k:3,rash:ss(p+.15,p+.6,t),jq:[[2,L(t,p+.2)],[3,L(t,p+.3)]],jr:18})))
 +bubF(274,706,L(t,q,.45),'قصتكِ',C.lilac,at(0,128,.54,fig(t,{f:C.violet,h:C.iris,k:1,kq:L(t,q+.2),w:.5}))))
 +(t>q+.2?op(1-dm,`<g transform="translate(540 706) scale(${L(t,q+.25)})"><path d="M-36 -18H36M-36 20H36M22 -48L-22 50" stroke="${C.gold}" stroke-width="15" stroke-linecap="round"/></g>`):'')
 +glow(540,1390,520,'#dfe9ff',.55+.08*S(t*5))+at(540,1310,1.3,woman(t,{h:C.iris,d:C.violet,k:1,w:w,tilt:2*S(t*.8)}))
 +at(540,1668,1.25,phoneB(t,scr),-4+1.2*S(t*1.1))+arm("M262 1940Q312 1800 404 1722",C.violet,86)+arm("M818 1940Q768 1800 680 1722",C.violet,86)+`<circle cx="428" cy="1700" r="38" fill="${C.skin}"/><circle cx="654" cy="1700" r="38" fill="${C.skin}"/>`
 +qm(540,706+8*S(t*3),330,L(t,wd(1,13)-.1,.45),C.gold)};
X[1]=t=>{const a=wd(1,5)-.12,z=wd(1,11)-.12;return t<a+.02?T(line('تقرئين <em>قصة امرأة</em>',t,.05,a)+line('مصابة بالذئبة',t,wd(1,3)-.05,a),'dark'):t<z+.02?T(line('فلا تشبه قصتها',t,a+.05,z)+line('<em>قصتكِ</em> في شيء',t,wd(1,8)-.05,z),'dark'):T(line('فهل تشخيصكِ',t,z+.05,999)+line('<em>خطأ؟</em>',t,wd(1,13)-.05,999),'dark')};

// ---------- 2: four women, four different places
F[2]=t=>{const s0=TL[2].s-.25,k=wd(2,8)-.1,g=[0,1,2,3].map(i=>k+i*.42),Y=[1090,1050,1090,1050],Xs=[934,672,410,148],LB=['المفاصل','الجلد','الكلى','الرئة'],e=i=>back(s0+.1+i*.13,s0+.65+i*.13,t);
 const O=[q=>({jq:[2,3,4,5,8,9].map(j=>[j,q])}),q=>({rash:cl(q)}),q=>({kq:q}),q=>({lq:q})];
 return bg(C.mist)+wave([C.lilac,'#efdcee'],1330,t,{A:44})+Xs.map((x,i)=>{const q=L(t,g[i]);return (q>0?glow(x,Y[i],330,C.gold,.45*cl(q)):'')+at(x,Y[i]+80*(1-cl(e(i))),.67*lerp(.7,1,e(i)),fig(t,{f:FC[i][0],h:FC[i][1],k:i+1,jr:19,...O[i](q)}))+tag(x,1420+(i%2?0:0),LB[i],L(t,g[i]+.1),C.plum,46)}).join('')};
X[2]=t=>{const k=wd(2,7)-.15;return (t<k+.02?T(line('الاختلاف وحده <em>لا يعني</em>',t,wd(2,0),k)+line('أن التشخيص خطأ',t,wd(2,4)-.05,k)):T(line('أعراض الذئبة <em>كثيرة</em>',t,k+.05,999)+line('وتختلف <em>من شخص لآخر</em>',t,wd(2,10)-.05,999),'s9'))+chipH('أمثلة لأعضاء قد تتأثر',t,wd(2,9)+.3,999)+srcH('المصدر: 1',t,wd(2,7),999)};

// ---------- 3: it depends on the affected organ
F[3]=t=>{const s0=TL[3].s-.25,b=wd(3,5)-.15,b2=wd(3,12)-.1,u=ss(b-.1,b+.55,t),r=wd(3,10)-.05,j=wd(3,11)-.05,kd=wd(3,16)-.05,ln_=wd(3,18)-.05;let s=bg(C.peach)+wave([C.apr,C.clay],1420,t,{A:44});
 const e=back(s0+.05,s0+.6,t),sq=(T0)=>gau(t,T0,.3)*(1-u),t0=wd(3,1);
 const A=fig(t,{f:C.iris,h:C.plum,k:1,jr:18,jq:u<.02?[2,3,8,9].map(q=>[q,sq(t0+.15)]):[2,3,4,5,8,9].map((q,i)=>[q,L(t,j+i*.05)]),rash:u<.02?sq(t0+.65):ss(r,r+.35,t),kq:u<.02?sq(t0+1.15):0,lq:u<.02?sq(t0+1.65):0,hq:u<.02?sq(t0+2.15):0});
 s+=(u<1?op(1-u,glow(540,1000,520,'#fff',.6)):'')+(t>b?glow(790,1010,420,'#fff',.55*u):'')+at(lerp(540,790,u),lerp(1110,1075,u)+60*(1-cl(e)),lerp(1.0,.95,u)*lerp(.8,1,e),A);
 const q=back(b2-.35,b2+.2,t);if(q>0)s+=glow(290,1010,420,'#fff',.5*cl(q))+at(290,1070+60*(1-cl(q)),.95*lerp(.7,1,q),fig(t,{f:C.pine,h:'#4f9d83',k:4,kq:L(t,kd),lq:L(t,ln_)}));
 return s+tag(907,1450,'الجلد',L(t,r),'#b0431d',46)+tag(684,1450,'المفاصل',L(t,j),'#b0431d',46)+tag(396,1450,'الكلى',L(t,kd),'#b0431d',46)+tag(186,1450,'الرئة',L(t,ln_),'#b0431d',46)};
X[3]=t=>T(line('الأعراض تعتمد على',t,wd(3,0),999)+line('<em>العضو المتأثر</em>',t,wd(3,3)-.05,999))+chipH('أمثلة، وليست كل الاحتمالات',t,wd(3,14),999)+srcH('المصدران: 1، 2',t,wd(3,6),999);

// ---------- 4: silent changes, and the two checks
F[4]=t=>{const s0=TL[4].s-.25,m=wd(4,6)-.1,b=wd(4,7)-.05,u1=wd(4,8)-.05,u2=wd(4,10)-.05,v=wd(4,12)-.05,w=wd(4,15)-.05,oA=1-ss(b-.3,b+.05,t),oB=ss(b-.2,b+.1,t);let s=bg('#e6eefb')+wave(['#cfdcf5','#b9c8ec'],1400,t,{A:46});
 if(oA>0){const e=back(s0+.05,s0+.6,t),q=ss(m-.1,m+.5,t),n=wd(4,3);
  s+=op(oA,glow(540,1000,560,'#fff',.7)+at(540,1130,1.0*lerp(.8,1,e),bodyF(C.violet,wh2(t,{h:C.iris,k:1,sm:1}))+op(ss(wd(4,1),wd(4,1)+.5,t)*lerp(.38+.1*S(t*4),1,q),kid(1,t)))+tag(226,712,'أشعر أنني بخير',L(t,n+.1),C.plum,44)+at(lerp(980,574,q),lerp(1420,1039,q),lerp(.6,2.3,q)*cl(q*3),mag(C.plum)))}
 if(oB>0){const c=(x,T0,lb,ic,k)=>{const q=L(t,T0,.45);return q<=0?'':at(x,820,q,plate(0,0,440,480)+ic+`<text y="190" text-anchor="middle" font-size="60" font-weight="700" fill="${C.night}" direction="rtl">${lb}</text>`)};
  const cals=[0,1,2,3].map(i=>{const q=L(t,v+i*.17,.35);return q<=0?'':at(885-i*230,1240,q,cal([1,6,8,3][i],C.violet))+okB(885-i*230+58,1300,.62*L(t,v+.25+i*.17))}).join('');
  s+=op(oB,c(790,u1,'فحص البول',at(0,-40,1.5,cup(.8*ss(u1,u1+.7,t))))+c(290,u2,'ضغط الدم',at(4,-50,1.22,bpm(t,ss(u2,u2+.9,t))))+cals+tag(540,1430,'في كل زيارة',L(t,wd(4,13)),'#b0431d',56))}
 return s};
X[4]=t=>{const b=wd(4,7)-.12;return (t<b+.02?T(line('بعض التأثر',t,wd(4,0),b)+line('<em>قد لا تشعرين به</em>',t,wd(4,2)-.05,b)):T(line('فحصان مهمان',t,b+.05,999)+line('<em>حتى لو كنتِ بخير</em>',t,wd(4,15)-.05,999)))+srcH('المصدر: 3',t,wd(4,7),999)};

// ---------- 5: my medicine is mine
F[5]=t=>{const s0=TL[5].s-.25,b=wd(5,6)-.05,x=wd(5,8),c=wd(5,11)-.1,y=wd(5,13)-.05,z=wd(5,15)-.1,e=back(s0+.05,s0+.6,t),go=ss(b,b+.7,t)-ss(x+1.05,x+1.6,t),dr=ss(z,z+.6,t);
 const TY=1500,yo=back(s0+.5,s0+1,t),hx=lerp(285,545,go),hy=1330-70*S(PI*cl(go))*(go<1&&go>0?1:0);
 return bg('#fde9dc')+glow(540,980,720,'#fff',.6)+at(800,1080+160*(1-cl(e)),1.12,woman(t,{h:C.iris,d:C.violet,k:1,tilt:-3,w:.8*ss(b,b+.4,t)*(1-ss(x+.6,x+1.1,t)),sm:1}))+at(285,1080+160*(1-cl(e)),1.12,woman(t,{h:'#8c4a5e',d:C.clay,k:3,tilt:3}))
 +`<rect x="-20" y="${TY}" width="1120" height="460" fill="#c98a5e"/><rect x="-20" y="${TY}" width="1120" height="26" fill="#e0a77c"/>`
 +(t>y?glow(800,1370,330,C.gold,.75*ss(y,y+.4,t)):'')+at(822,1368,1.18*yo,med(C.iris,'دوائي'))+(t>y?ring(800,1370,(t-y)/.8,260,C.gold,18):'')+okB(925,1270,1.05*L(t,y+.15))
 +at(hx,hy+42+(dr>0?0:0),1.14*yo,med(C.orange,'دواؤها',{gray:dr}))+(t>x-.05&&t<x+1.5?op(1-ss(x+1.1,x+1.4,t),xB(hx,hy+38,back(x,x+.35,t),140)):'')
 +(dr>0?tag(285,1180,'تركته',L(t,z+.1),'#6a6472',48):'')};
X[5]=t=>{const b=wd(5,6)-.12,c=wd(5,11)-.12;return (t<b+.02?T(line('الحالات تختلف',t,wd(5,0),b)+line('<em>والعلاج يختلف</em>',t,wd(5,3)-.05,b)):t<c+.02?T(line('<em>لا تأخذي</em>',t,b+.05,c)+line('دواء مريضة أخرى',t,wd(5,8)-.05,c)):T(line('<em>ولا تتركي</em> دواءكِ',t,c+.05,999)+line('لأنها تركت دواءها',t,wd(5,14)-.05,999)))+srcH('المصادر: 4، 5، 6',t,wd(5,3),999)};

// ---------- 6: my own body map
const mapC=(t,o={})=>mapFig()+kid(o.kq||0,t)+heart(o.hq||0,t)+(o.jq||[]).map(([j,q])=>dot(J[j],18,q,t)).join('')+(o.rash?op(o.rash,`<path d="M-18 -484Q0 -496 18 -484V-470Q0 -480 -18 -470Z" fill="${C.orange}"/><ellipse cx="-27" cy="-471" rx="21" ry="15" fill="${C.orange}"/><ellipse cx="27" cy="-471" rx="21" ry="15" fill="${C.orange}"/>`):'');
F[6]=t=>{const s0=TL[6].s-.25,en=back(s0+.05,s0+.65,t),dq=ss(s0+.45,s0+1.5,t),q1=wd(6,4)-.08,q2=wd(6,7)-.08,q3=wd(6,10)-.08,nx=[q2,q3,1e3];
 const R=[[['أي عضو','تأثر؟'],q1,770],[['أي أعراض','تتكرر؟'],q2,1010],[['ما الذي يزيدها','أو يخففها؟'],q3,1250]];
 return bg(C.leaf)+wave(['#b9dccb','#9ecdb4'],1420,t,{A:46})+`<g transform="translate(0 ${(1-en)*900}) rotate(${-1.5-6*(1-en)} 540 1000)">${plate(540,1000,950,960,'#fffdfb',50)}<path d="M540 590V1410" stroke="${C.lilac}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/><defs><clipPath id="mp"><rect x="60" y="480" width="480" height="${1000*dq}"/></clipPath></defs><g clip-path="url(#mp)">${at(300,1120,.98,mapC(t,{kq:L(t,q1+.15),jq:[2,3,8,9].map((j,i)=>[j,L(t,q2+.1+i*.1)])}))}</g>`
 +(t>q2?[2,3,8,9].map(j=>[0,.5].map(o=>{const u=((t-q2)*.8+o)%1;return ring(300+J[j][0]*.98,1120+J[j][1]*.98,u,80,C.orange,9)}).join('')).join(''):'')
 +(t>q3?sun(152,612,42,t,L(t,q3))+at(140,1270,.62*L(t,q3+.55),`<circle r="78" fill="${C.iris}"/>${at(6,0,.7,`<path d="M12 -62a64 64 0 1 0 54 96a54 54 0 0 1 -54 -96Z" fill="${C.peach}"/>`)}`)+`<g transform="translate(152 728) scale(${L(t,q3+.1)})"><path d="M0 26V-22M-18 -4L0 -24L18 -4" stroke="${RED}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(140 1352) scale(${L(t,q3+.65)})"><path d="M0 -26V22M-18 4L0 24L18 4" stroke="${GR}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`:'')
 +R.map(([tx,T0,y],i)=>{const q=L(t,T0,.4),act=ss(T0,T0+.2,t)*(1-ss(nx[i]-.15,nx[i],t));return q<=0?'':`<g transform="translate(772 ${y}) scale(${q})"><rect x="-216" y="-104" width="432" height="208" rx="40" fill="${mix('#f7f1fd',C.gold,.75*act)}"/><circle cx="196" cy="-92" r="38" fill="${mix(C.iris,C.orange,act)}"/><text x="196" y="-77" text-anchor="middle" font-size="44" font-weight="700" fill="#fff">${i+1}</text>${tx.map((l,j)=>`<text y="${j?70:-8}" text-anchor="middle" font-size="${tx[0].length>10?54:62}" font-weight="700" fill="${C.night}" direction="rtl">${l}</text>`).join('')}</g>`}).join('')+'</g>'};
X[6]=t=>T(line('اعرفي <em>خريطة جسمكِ</em>',t,wd(6,0),999)+line('أنتِ',t,wd(6,3)-.05,999))+srcH('المصدر: 7',t,wd(6,4),999);

// ---------- 7: three questions over the map
F[7]=t=>ask3(t,7,[['أي أعضائي تأثر؟',3,66],['كيف نراقبها معًا؟',6,66],['أي عرض جديد أخبركم به فورًا؟',9,56]],{mid:(t,e)=>at(540,1432+200*(1-cl(e)),1,plate(0,0,240,360,'#fffdfb',34)+at(0,54,.355,mapC(t,{kq:1,jq:[[2,1],[3,1]]}))),y0:560,st:172});
X[7]=t=>T(line('واسألي <em>بثقة</em>',t,wd(7,0),999))+srcH('المصدران: 1، 7',t,wd(7,3),999);

// ---------- 8: my team may differ
const CR=[ // x, y, name, role, word, badge, colour, person, only if needed
 [868,560,'طبيب الروماتيزم','للذئبة',10,'joint','#6d4aa2',{hair:'#3a2a24',beard:1,sk:C.skin2,k:2}],
 [212,560,'طبيب الكلى','عند الحاجة',15,'kidn','#a8433f',{hair:'#6a6472',k:6},1],
 [868,885,'طبيبة الجلدية','عند الحاجة',17,'skin','#d0627a',{scarf:'#c9788c',k:3},1],
 [212,885,'طبيب القلب','عند الحاجة',19,'hrt','#c9444b',{hair:'#2f2430',beard:1,k:9},1],
 [868,1210,'الصيدلي','للأدوية',21,'pill','#2f7d6b',{hair:'#57402f',sk:C.skin2,k:4}],
 [212,1210,'العلاج الطبيعي','للحركة',22,'move','#2f6b56',{scarf:'#4f9d83',coat:'#cfe8dc',top:'#4f9d83',k:7}],
 [540,1290,'الأخصائي النفسي','للدعم',24,'talk','#3f86a8',{hair:'#4a3426',coat:'#5aa0bf',top:'#fffdfb',k:5}]];
F[8]=t=>circle(t,8,CR,{cy:850,q:wd(8,2),hw:164,hh:234,lb:'خريطتكِ',ty:232,ring0:0,mid:t=>glow(0,0,330,C.gold,.35+.12*S(t*2.4))+plate(0,0,300,440,'#fffdfb',46)+`<rect x="-150" y="-220" width="300" height="440" rx="46" fill="none" stroke="${C.violet}" stroke-width="11"/>`+at(0,62,.43,mapC(t,{jq:[2,3,8,9].map(j=>[j,1.25*L(t,wd(8,10))]),kq:1.15*L(t,wd(8,15)),rash:ss(wd(8,17),wd(8,17)+.3,t),hq:1.1*L(t,wd(8,19))}))});
X[8]=t=>T(line('وفريقكِ <em>قد يختلف</em>',t,wd(8,0),999))+chipH('دائرة الرعاية: حسب حالتكِ',t,wd(8,2)+.35,999)+srcH('المصدران: 1، 3',t,wd(8,8),999);

// ---------- 9: a ready answer
F[9]=t=>reply(t,9,{them:t=>man(t,{tilt:3}),say:['فلانة عندها ذئبة','ولا تشكو'],sk:4,me:[`أعراض الذئبة <tspan fill="${GR}">تختلف</tspan>،`,`<tspan fill="${GR}">وتعبي حقيقي</tspan>`],mk:[10,13],end:wd(9,14)});
X[9]=t=>T(line('إذا قال لكِ أحد…',t,wd(9,0),999))+chipH('جملة جاهزة لكِ',t,wd(9,9)+.1,999)+srcH('المصدر: 1',t,wd(9,10)+.2,999);

// ---------- 10: three symptoms, one paper, into the bag
const L10=[{t:'تعب بعد النوم',y:815,a:wd(10,2)+.05,b:wd(10,2)+.95},{t:'ألم في اليدين',y:955,a:wd(10,2)+1.08,b:wd(10,2)+1.95},{t:'صداع متكرر',y:1095,a:wd(10,2)+2.08,b:wd(10,2)+2.8}];LINES.push([L10,80]);
F[10]=t=>{const s0=TL[10].s-.25,en=back(s0+.05,s0+.65,t),k=wd(10,7)-.05,f1=ss(k,k+.4,t),gx=ss(k+.4,k+1.15,t),[px,py]=penAt(L10,770,t),wr=L10.some(l=>t>l.a&&t<l.b),hi=Math.max(1-eo(s0+.5,s0+1.2,t),ss(k-.25,k+.2,t)),bq=back(k-.05,k+.5,t),pw=lerp(1,.30,gx),X0=lerp(540,540,gx),Y0=lerp(930,1330,gx)-230*S(gx*PI);
 const paper=`<g transform="translate(${X0} ${Y0+(1-en)*900}) rotate(${-8*(1-en)+10*S(gx*PI)}) scale(${pw} ${pw*lerp(1,.52,f1)}) translate(-540 -930)">${plate(540,930,760,640,'#fffdfb',36)}<path d="M160 646a36 36 0 0 1 36 -36H884a36 36 0 0 1 36 36V722H160Z" fill="${C.violet}"/><text x="540" y="686" text-anchor="middle" font-size="50" font-weight="700" fill="#fff" direction="rtl">ما يزعجني أنا</text><path d="M220 858H860M220 998H860M220 1138H860" stroke="${C.lilac}" stroke-width="6" stroke-linecap="round"/>${L10.map((l,i)=>(t>l.a-.1?`<circle cx="832" cy="${l.y-26}" r="30" fill="${C.orange}"/><text x="832" y="${l.y-12}" text-anchor="middle" font-size="38" font-weight="700" fill="#fff">${i+1}</text>`:'')+wrT(l,i,770,80,t)).join('')}</g>`;
 const showBag=bq>0;return bg('#efe9fb')+wave(['#ddd0f3','#cdbbea'],1400,t,{A:46})+(showBag?at(540,1500+260*(1-cl(bq)),1.18*lerp(.7,1,bq)*(1+.05*dec(t,k+1.15,6)*(t>k+1.15)),bag(C.orange,gx>.62?'':'')):'')
 +(gx<.999?(gx>.55?`<defs><clipPath id="bgc"><rect x="0" y="0" width="1080" height="1385"/></clipPath></defs><g clip-path="url(#bgc)">${paper}</g>`:paper):'')+(hi<1?pen(px+12,py+6,wr,t,hi):'')
 +(t>k+1.1?ring(540,1400,(t-k-1.1)/.7,300,C.gold,20)+sparks(540,1380,(t-k-1.1)/.8,16,C.gold,300,4,12)+at(540,930,1.9*L(t,wd(10,10)-.1),cal(6,C.violet))+okB(660,1040,1.1*L(t,wd(10,11))):'')};
X[10]=t=>{const k=wd(10,7)-.12;return (t<k+.02?T(line('خطوتكِ اليوم: اكتبي',t,wd(10,0),k)+line('<em>ثلاثة أعراض تزعجكِ</em>',t,wd(10,3)-.05,k),'s9'):T(line('وخذي الورقة',t,k+.05,999)+line('<em>إلى موعدكِ القادم</em>',t,wd(10,9)-.05,999)))+(t<k?chipH('أمثلة، واكتبي ما يخصّكِ',t,wd(10,2)+.6,k):'')+srcH('المصدر: 7',t,wd(10,2)+.2,999)};

cover('الحلقة الرابعة','لماذا <em>تختلف</em><br>أعراضي<br><em>عن غيري؟</em>','هل تشخيصي خطأ؟','e3',(t,u)=>at(292,1810,1.06,fig(t,{f:C.clay,h:'#c98a4b',k:3,rash:1,jq:[[2,1],[3,1]],jr:17}))+at(788,1810,1.06,fig(t,{f:C.iris,h:'#a98ad6',k:1,kq:1,lq:1}))+qm(540,1480+8*S(u*2.4),240,1,C.gold));
finish(['MedlinePlus: الذئبة','وزارة الصحة السعودية: الذئبة','إرشادات الجمعية البريطانية (BSR) للذئبة، 2026','مراكز مكافحة الأمراض الأمريكية (CDC): الذئبة','MedlinePlus: دواء ميكوفينولات','MedlinePlus: دواء بريدنيزون (كورتيزون)','MedlinePlus: التحدث مع طبيبك']);
