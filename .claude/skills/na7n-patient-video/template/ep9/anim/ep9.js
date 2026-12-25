// Episode 9 «كيف أوزّع طاقتي؟» — task cards move between baskets; the battery of episode 8 keeps score
const TK={ // task pictures, about 120 units wide
 broom:`<path d="M34 -64L-8 14" stroke="#a9744f" stroke-width="13" stroke-linecap="round"/><path d="M-30 4L14 28L-6 66L-62 40Z" fill="${C.orange}"/><path d="M-22 14L-46 42M-8 20L-30 50M4 28L-12 58" stroke="#fff" stroke-opacity=".55" stroke-width="6" stroke-linecap="round"/>`,
 pot:`<rect x="-58" y="-22" width="116" height="74" rx="22" fill="${C.iris}"/><rect x="-68" y="-34" width="136" height="20" rx="10" fill="${C.violet}"/><circle cy="-46" r="11" fill="${C.violet}"/><path d="M-74 4H-58M58 4H74" stroke="${C.violet}" stroke-width="15" stroke-linecap="round"/>`,
 cart:`<path d="M-66 -46H-46L-28 24H42L60 -26H-40" fill="none" stroke="#2f7d62" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-18" cy="50" r="12" fill="#2f7d62"/><circle cx="34" cy="50" r="12" fill="#2f7d62"/><circle cx="-6" cy="-10" r="15" fill="${C.orange}"/><circle cx="26" cy="-8" r="13" fill="${RED}"/>`,
 iron:`<path d="M-66 40Q-60 -18 10 -18H36L58 40Z" fill="#5f86c4"/><path d="M-30 -18Q-26 -52 8 -52H34V-22" fill="none" stroke="${C.plum}" stroke-width="13" stroke-linejoin="round"/>`,
 pillb:at(0,-14,.52,med(C.iris,'دواء',{fs:50}))};
const taskC=(x,y,k,q,{r=0,s=1,l='',c='#fffdfb'}={})=>q<=0?'':at(x,y,s*q,plate(0,0,220,l?230:190,c,36)+at(0,l?-30:0,.95,TK[k])+(l?TX(0,88,l,42):''),r);
const basket=(x,y,s,c,lb,w=300)=>at(x,y,s,`<path d="M${-w/2} -60H${w/2}L${w/2-34} 92a22 22 0 0 1 -22 20H${-w/2+56}a22 22 0 0 1 -22 -20Z" fill="${c}"/><path d="M${-w/2+14} -20H${w/2-14}M${-w/2+24} 26H${w/2-24}" stroke="#fff" stroke-opacity=".35" stroke-width="8" stroke-linecap="round"/><rect x="${-w/2-14}" y="-78" width="${w+28}" height="34" rx="17" fill="${mix(c,C.night,.2)}"/>`+(lb?TX(0,66,lb,54,'#fff'):''));
// ---------- 1: a good day, then the price
F[1]=t=>{const b=wd(1,6)-.15,z=ss(b,b+.4,t),q=wd(1,14)-.1,K=[['broom',3,'تنظيف'],['pot',4,'طبخ'],['cart',5,'تسوق']];let s='';
 if(z<1){const l=.95-.27*K.reduce((a,[,w])=>a+ss(wd(1,w),wd(1,w)+.6,t),0);s+=bg('#fff0cf')+wave(['#ffe0a3','#fbcf7d'],1420,t,{A:44})+sun(140,540,54,t,1)+at(540,1495,1.18,woman(t,{h:C.iris,d:C.violet,k:1,tilt:5*S(t*7)}))+BATT(540,1035,.52,l,t)+K.map(([k,w,l_],i)=>{const x=[860,540,220][i];return taskC(x,775-(i==1?40:0)+8*S(t*4+i),k,L(t,wd(1,w)-.1),{l:l_,s:1.18,r:[5,0,-5][i]})}).join('')}
 if(z>0)s+=op(z,BED(t,{w:1,tilt:-6,rest:t>wd(1,12)?1:0},'#d9d4ea','#b9b0d6',WIN(820,770,'#b6c3dd',sun(820,800,50,t,.5)))+BATT(300,790,.74,.09,t)+(t>q?qm(300,1010,150,L(t,q),C.orange):''));return s};
X[1]=t=>{const b=wd(1,6)-.12,q=wd(1,14)-.12;return t<b+.02?T(line('في يوم <em>جيد</em>',t,.05,b)):t<q+.02?T(line('وفي <em>اليوم التالي</em>',t,b+.05,q)):T(line('فأين ذهبت',t,q+.05,999)+line('<em>الطاقة؟</em>',t,wd(1,16)-.05,999))};

// ---------- 2: the known circle
const CY=[[900,1180],[770,700],[655,1190],[530,810],[415,1200],[300,930],[185,1210]];
F[2]=t=>{const s0=TL[2].s-.25,a=wd(2,3)-.1,b=wd(2,8)-.1,r=wd(2,12)-.1,e=wd(2,15)+.4,u=t<b?ss(a,a+1.2,t)*1/6:t<r?1/6+ss(b,b+1.3,t)/6:2/6+cl((t-r)/(e-r))*4/6;let d=`M${CY[0]}`,P=[];
 for(let i=0;i<6;i++){const p=CY[i],q=CY[i+1],m=(p[0]+q[0])/2;d+=`C${m} ${p[1]} ${m} ${q[1]} ${q}`}
 const j=Math.min(5.999,u*6),n=j|0,f=j-n,p=CY[n],q=CY[n+1],m=(p[0]+q[0])/2,B=(a,b,c,d_)=>(1-f)**3*a+3*(1-f)**2*f*b+3*(1-f)*f*f*c+f**3*d_,x=B(p[0],m,m,q[0]),y=B(p[1],p[1],q[1],q[1]);let pl=`M${CY[0]}`;for(let v=.04;v<=u*6;v+=.04){const n=Math.min(5,v|0),f=v-n,p=CY[n],q=CY[n+1],m=(p[0]+q[0])/2,g=1-f,X_=g**3*p[0]+3*g*g*f*m+3*g*f*f*m+f**3*q[0],Y_=g**3*p[1]+3*g*g*f*p[1]+3*g*f*f*q[1]+f**3*q[1];pl+=`L${X_.toFixed(1)} ${Y_.toFixed(1)}`}pl+=`L${x.toFixed(1)} ${y.toFixed(1)}`;
 return bg('#e3eefb')+wave(['#c4d8f2','#a8c3e8'],1470,t,{A:40})+at(540,960,back(s0+.05,s0+.6,t),plate(0,0,960,800,'#fffdfb',60)+`<path d="M400 -330V310H-420" fill="none" stroke="#cbbfe0" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`+TX(388,-346,'الجهد',42,C.plum,600,'middle')+TX(-340,366,'الأيام',42,C.plum,600))
 +(t>a?`<path d="${pl}" fill="none" stroke="${C.iris}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`+glow(x,y,120,C.orange,.7)+`<circle cx="${x}" cy="${y}" r="24" fill="${C.orange}" stroke="#fffdfb" stroke-width="9"/>`:'')
 +(t>a+.6?TG(585,640,'جهد كبير',L(t,a+.7),'#b0431d',46):'')+(t>b+.9?TG(655,1290,'توقف كامل',L(t,b+.9),C.plum,42):'')+(t>r+1.6?`<path d="M700 730L330 890" stroke="${RED}" stroke-width="9" stroke-dasharray="4 20" stroke-linecap="round" opacity="${ss(r+1.6,r+2,t)}"/>`+TG(300,790,'أقل كل مرة',L(t,r+1.7),'#b0251d',42):'')};
X[2]=t=>{const r=wd(2,12)-.12;return (t<r+.02?T(line('هذه دائرة <em>معروفة</em>',t,wd(2,0),r)):T(line('وتكرارها قد يزيد',t,r+.05,999)+line('<em>الإرهاق</em>',t,wd(2,15)-.05,999)))+srcH('المصدر: 1 | رسم مبسّط',t,wd(2,2),999)};

// ---------- 3: two batteries
F[3]=t=>{const s0=TL[3].s-.25,a=wd(3,3)-.1,b=wd(3,8)-.1,c1=wd(3,6),c2=wd(3,13)-.1,l1=lerp(.62,0,ss(a,wd(3,5)+.2,t))+.16*cl((t-c1)/(TL[3].e-c1)),l2=lerp(.9,.45,ss(b,wd(3,10)+.1,t))+.50*ss(c2,c2+1.0,t);
 const plug=(x,y,on)=>at(x,y,.8,`<path d="M-120 0H-40" stroke="${C.plum}" stroke-width="16" stroke-linecap="round"/><rect x="-44" y="-34" width="70" height="68" rx="18" fill="${C.plum}"/><path d="M26 -16H52M26 16H52" stroke="${C.plum}" stroke-width="12" stroke-linecap="round"/><path d="M8 -70L-14 -40H4L-6 -10" fill="none" stroke="${C.orange}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="${on*(.5+.5*Math.abs(S(t*6)))}" transform="translate(-66 -30)"/>`);
 return bg('#efe6fb')+wave([C.lilac,'#d3bff0'],1480,t,{A:42})+(t>a?at(560,760,1.02*L(t,a),BATT(0,0,1,Math.max(.02,l1),t))+(t>c1?plug(196,760,1)+TG(560,968,'شحن طويل',L(t,c1),'#b0431d',54):TG(560,968,'فرغت تمامًا',L(t,wd(3,4)-.1),RED,54)):'')
 +(t>b?at(560,1215,1.02*L(t,b),BATT(0,0,1,l2,t))+(t>c2?plug(196,1215,1)+TG(560,1423,'شحن أسهل',L(t,c2),GRN,54):TG(560,1423,'توقفتِ مبكرًا',L(t,wd(3,9)-.1),C.violet,54)):'')};
X[3]=t=>T(line('طاقتكِ <em>مثل بطارية</em>',t,wd(3,0),999))+srcH('المصدر: 1 | البطارية تشبيه مبسّط',t,wd(3,2),999);

// ---------- 4: plan — three baskets
const BK=[[860,'اليوم',C.orange],[540,'الغد',C.iris],[220,'غيري','#4f9d83']],QS=[['هل هي ضرورية اليوم؟',5],['هل تنتظر إلى الغد؟',9],['هل يقوم بها غيري؟',12]];
F[4]=t=>{const s0=TL[4].s-.25,e=back(s0+.05,s0+.6,t),K=[['pillb',860,wd(4,8)-.15,0],['broom',540,wd(4,12)-.1,-20],['iron',540,wd(4,12)+.25,30],['cart',220,wd(4,16)-.1,0]],n=t>wd(4,12)-.15?2:t>wd(4,9)-.15?1:0;
 return bg(C.leaf)+wave(['#b9dccb','#9ecdb4'],1500,t,{A:44})+K.map(([k,x,T0,dx],i)=>{const u=eo(T0,T0+.6,t),x0=[830,610,400,190][i];if(u>=1)return taskC(x+dx,1238,k,1,{s:.78,r:dx/4});const f=u;return f>0?'':''}).join('')
 +BK.map(([x,l,c],i)=>basket(x,1390,back(s0+.1+i*.1,s0+.6+i*.1,t)*1.0,c,l,276)).join('')
 +K.map(([k,x,T0,dx],i)=>{const u=eo(T0,T0+.6,t),x0=[860,646,432,218][i],e0=back(s0+.35+i*.1,s0+.8+i*.1,t);return u>=1?'':taskC(lerp(x0,x+dx,u),lerp(985,1238,u)-180*S(u*PI),k,e0,{s:lerp(.92,.78,u),r:lerp([4,-3,3,-4][i],dx/4,u)})}).join('')
 +QS.map(([l,w],i)=>{const T0=wd(4,w)-.1,nx=i<2?wd(4,QS[i+1][1])-.15:1e3,o=1-ss(nx,nx+.2,t),q=L(t,T0);return q<=0||o<=0?'':op(o,at(540,650,q,plate(0,0,920,190,BK[i][2],70)+TX(0,30,l,78,'#fff')))}).join('')};
X[4]=t=>T(line('<em>خططي،</em> واسألي عن كل مهمة',t,wd(4,0),999)).replace('class="t"','class="t" style="font-size:78px"')+srcH('المصدران: 1، 2',t,wd(4,3),999);

// ---------- 5: split the big job, sit down
F[5]=t=>{const s0=TL[5].s-.25,a=wd(5,3)-.1,d=wd(5,6)-.1,h=wd(5,9)-.15,o=ss(h-.05,h+.3,t),u=ss(a,a+.7,t),v=ss(d,d+.7,t);let s='';
 const cl_=(n,c=[C.apr,'#7fa6d8',C.lilac,'#e79a9f'])=>[...Array(n)].map((_,i)=>`<ellipse cx="${(i-(n-1)/2)*62}" cy="${-88-16*(i%2)}" rx="58" ry="40" fill="${c[i%4]}"/>`).join('');
 if(o<1)s+=bg('#e3eefb')+wave(['#c4d8f2','#a8c3e8'],1480,t,{A:42})+(u<1?op(1-u,at(540,960,1.9*back(s0+.05,s0+.6,t)*(1+.05*S(u*PI)),cl_(5)+basket(0,0,1,C.iris,'غسيل كثير',360))):'')
  +(u>0?[['السبت',860],['الاثنين',540],['الأربعاء',220]].map(([l,x],i)=>{const y=lerp(960,1010,u),xx=lerp(540,x,back(a,a+.7,t));return at(xx,y,lerp(.4,1,u),cl_(2+i%2)+basket(0,0,1,[C.orange,C.iris,'#4f9d83'][i],'',250))+(v>0?at(x,1230,back(d+i*.18,d+.4+i*.18,t),plate(0,0,280,130,'#fffdfb',34)+`<path d="M-140 -31a34 34 0 0 1 34 -34H106a34 34 0 0 1 34 34V-26H-140Z" fill="${[C.orange,C.iris,'#4f9d83'][i]}"/>`+TX(0,38,l,50)):'')}).join(''):'');
 if(o>0)s+=op(o,bg('#ffe9d6')+`<rect x="-10" y="1470" width="1100" height="500" fill="#f3c6a2"/><path d="M0 1470H1080" stroke="#fff6ee" stroke-width="14"/>`+
  `<path d="M250 1080V1620M250 1370H560M282 1370V1620M530 1370V1620" stroke="#a9744f" stroke-width="30" stroke-linecap="round" fill="none"/>`
  +at(400,1090,1.0,woman(t,{h:C.iris,d:C.violet,k:1,tilt:3}).replace('V900H-190Z','V300H-190Z'))+`<path d="M212 1330Q230 1420 330 1424H560Q640 1424 640 1500V1610H540V1470" fill="${C.violet}"/><path d="M210 1330H590V1430H260Q210 1420 210 1330Z" fill="${C.violet}"/><ellipse cx="600" cy="1622" rx="62" ry="24" fill="${C.night}"/>`
  +`<rect x="560" y="1240" width="500" height="34" rx="14" fill="#c98a5e"/><path d="M1000 1274V1620M640 1274V1330" stroke="#a9744f" stroke-width="28" stroke-linecap="round"/>`+arm('M520 1190Q600 1250 690 1206',C.violet,66)+`<circle cx="704" cy="1200" r="32" fill="${C.skin}"/>`
  +`<ellipse cx="850" cy="1236" rx="130" ry="18" fill="#fffdfb"/>`+[[800,1200,'#6bb07a'],[860,1190,RED],[912,1206,C.orange]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="38" fill="${c}"/><path d="M${x} ${y-36}q4 -16 16 -20" fill="none" stroke="#2f6b56" stroke-width="8" stroke-linecap="round"/>`).join('')+`<path d="M${712+10*S(t*7)} ${1196+6*S(t*14)}L${790+10*S(t*7)} ${1160+6*S(t*14)}" stroke="#b9c6dc" stroke-width="13" stroke-linecap="round"/>`);
 return s};
X[5]=t=>{const h=wd(5,9)-.15;return (t<h+.02?T(line('قسّمي <em>العمل الكبير</em>',t,wd(5,0),h)+line('ووزّعيه على الأسبوع',t,wd(5,6)-.05,h)):T(line('واعملي وأنتِ <em>جالسة</em>',t,h+.05,999)+line('كلما أمكن',t,wd(5,12)-.05,999)))+srcH('المصدران: 1، 3',t,wd(5,3),999)};

// ---------- 6: rest before you are tired
F[6]=t=>{const s0=TL[6].s-.25,a=wd(6,7)-.15,b=wd(6,10)-.15,p=wd(6,13)-.1,e=back(s0+.05,s0+.6,t),l=.52-.10*cl((t-s0)/3)+.22*ss(a+.2,a+1.4,t)-.08*ss(a+1.4,b,t)+.22*ss(b+.2,b+1.4,t);
 const c1=(T0,x,ang,ic,l1,l2,cc)=>{const q=L(t,T0),y=720;return q<=0?'':at(x,y,q,glow(0,0,300,C.gold,.6*gau(t,T0+.4,.6))+plate(0,0,480,440,'#fffdfb',56)+at(0,-66,1,clock(0,0,1.0,ang))+at(160,-160,.8,ic)+TX(0,112,l1,60,cc)+TX(0,184,l2,54,C.night,600))};
 return bg('#fff0cf')+wave(['#ffe0a3','#fbcf7d'],1420,t,{A:44})+(t<a?op(1-ss(a-.2,a,t),at(540,760,e,plate(0,0,860,300,'#fffdfb',70)+TX(20,-20,'قبل أن تتعبي',84,GRN)+TX(20,96,'لا بعده',84,'#b0251d',700,'middle',ss(wd(6,4)-.1,wd(6,4)+.2,t)))):'')
 +c1(a,800,2160,sun(0,0,26,t,.8),'10 دقائق','صباحًا','#b0431d')+c1(b,280,720,`<circle r="30" fill="${C.orange}"/><path d="M-52 22H52" stroke="${C.orange}" stroke-width="10" stroke-linecap="round"/>`,'10 دقائق','بعد الظهر','#b0431d')
 +BATT(540,1200,1.12*e,l,t)+(t>p?TG(540,1430,'الراحة جزء من الخطة',L(t,p),C.night,58):'')};
X[6]=t=>T(line('واستريحي <em>مبكرًا</em>',t,wd(6,0),999))+srcH('المصدر: 1 | الوقتان مثال',t,wd(6,6),999);

// ---------- 7: something you love; and a little movement
F[7]=t=>{const s0=TL[7].s-.25,h=wd(7,6)-.15,o=ss(h-.05,h+.3,t),r=ss(wd(7,1),wd(7,3)+.3,t),k=wd(7,4)-.1,e=back(s0+.05,s0+.6,t);let s='';
 if(o<1)s+=bg('#f7f1fd')+wave([C.lilac,'#d3bff0'],1460,t,{A:42})+BATT(540,790,1.38*e,.66,t,{resv:.26*r})+(r>.6?TG(300,1045,'محجوز لما أحب',L(t,wd(7,3)),C.violet,48):'')+(t>k?`<path d="M250 1090Q300 1150 420 1180" fill="none" stroke="${C.iris}" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round"/>`+[[820,1290,at(0,8,1.0,`<rect x="-62" y="-44" width="124" height="88" rx="12" fill="${C.iris}"/><path d="M0 -44V44" stroke="#fff" stroke-width="7"/><path d="M-46 -20H-16M-46 4H-16M16 -20H46M16 4H46" stroke="#fff" stroke-opacity=".7" stroke-width="7" stroke-linecap="round"/>`),'قراءة'],[540,1310,`<path d="M0 60V-6" stroke="#4f9d83" stroke-width="11" stroke-linecap="round"/><path d="M0 34Q-40 30 -44 0Q-8 0 0 34M0 24Q40 20 44 -10Q8 -10 0 24" fill="#6bb07a"/>${[0,72,144,216,288].map(a=>`<circle cx="${24*Math.cos(a*PI/180)}" cy="${-34+24*S(a*PI/180)}" r="17" fill="${C.apr}"/>`).join('')}<circle cy="-34" r="13" fill="${C.gold}"/>`,'زراعة'],[260,1290,hrt(0,0,1.0,'#ff7a5c'),'لقاء من أحب']].map(([x,y,ic,l],i)=>gridC(x,y,264,240,L(t,k+i*.16),ic,l,{fs:l.length>8?42:50,is:.9,iy:-36})).join(''):'');
 if(o>0){const tt_=t-h,x=540+150*S(tt_*.7);s+=op(o,bg('#dcecfb')+sun(180,640,70,t,1)+[[860,640,.8],[600,590,.55]].map(([x_,y,z],i)=>`<g transform="translate(${x_+14*S(t*.4+i)} ${y}) scale(${z})" fill="#fff"><circle cx="-60" r="42"/><circle r="60" cy="-18"/><circle cx="66" cy="2" r="46"/><rect x="-104" y="-2" width="214" height="46" rx="23"/></g>`).join('')
  +`<path d="M-20 1080H1100" stroke="#c98a5e" stroke-width="30"/>${[...Array(12)].map((_,i)=>`<path d="M${40+i*92} 1090V1400" stroke="#d9a47c" stroke-width="18"/>`).join('')}<rect x="-20" y="1390" width="1120" height="600" fill="#f3e2c8"/>`+[[110,1440],[970,1440]].map(([x_,y])=>at(x_,y,1.0,`<path d="M-60 -70H60L44 40H-44Z" fill="${C.clay}"/><path d="M0 -70Q-70 -110 -66 -190Q-6 -160 0 -70Q-10 -190 30 -240Q56 -160 0 -70Q60 -120 84 -190Q84 -100 0 -70" fill="#6bb07a"/>`)).join('')+at(x,1175,.94,WALK(t,{sp:4.2,w:.15,sm:1})))}
 return s};
X[7]=t=>{const h=wd(7,6)-.15;return (t<h+.02?T(line('واحفظي جزءًا',t,wd(7,0),h)+line('لشيء <em>تحبينه</em>',t,wd(7,4)-.05,h)):T(line('وفي اليوم الصعب',t,h+.05,999)+line('تحركي <em>ولو قليلًا</em>',t,wd(7,9)-.05,999)))+srcH(t<h?'المصدر: 1':'المصدر: 4',t,wd(7,3),999)};

// ---------- 8: the limits of the method
F[8]=t=>{const s0=TL[8].s-.25,n=wd(8,4)-.1,c=wd(8,8)-.15,p=wd(8,13)-.1,o=ss(c-.05,c+.3,t),e=back(s0+.05,s0+.6,t);let s=bg(mix('#e3eefb','#fde3dc',o))+wave([mix('#c4d8f2','#f7c3b4',o),mix('#a8c3e8','#f0a692',o)],1480,t,{A:42});
 const card=(y,q,ok,l1,l2)=>q<=0?'':at(540,y,q,plate(0,0,900,300,'#fffdfb',70)+(ok?okB(330,0,1.5):at(330,0,1.5,`<circle r="50" fill="${RED}" stroke="#fffdfb" stroke-width="9"/><path d="M-19 -19L19 19M19 -19L-19 19" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`))+TX(218,-14,l1,74,C.night,700,'start')+TX(218,84,l2,74,ok?'#1f6b4c':'#b0251d',700,'start'));
 if(o<1)s+=op(1-o,card(760,L(t,wd(8,2)-.1),1,'هذه الطريقة','تنظم يومكِ')+card(1130,L(t,n),0,'ولا تعالج','سبب التعب'));
 if(o>0)s+=op(o,BATT(540,760,1.1,lerp(.5,.10,ss(c,c+1,t)),t)+(t>p?waves(540,1200,t,p+.2,GRN)+at(540,1200,2.0*L(t,p,.45),handset(t)):''));return s};
X[8]=t=>{const c=wd(8,8)-.15;return (t<c+.02?T(line('ما حدود <em>هذه الطريقة؟</em>',t,wd(8,0),c)):T(line('أشد من المعتاد؟',t,c+.05,999)+line('<em>اتصلي بالفريق</em>',t,wd(8,13)-.05,999)))+srcH(t<c?'المصدر: 5':'المصدر: 6',t,wd(8,2),999)};

// ---------- 9: the referral question, then the circle
BG.home=`<path d="M-26 2L0 -24L26 2M-18 -4V24H18V-4" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;BG.hand=`<path d="M-22 16Q-24 -4 -10 -2V-22a6 6 0 0 1 12 0V-4a6 6 0 0 1 11 2a6 6 0 0 1 10 4V12Q22 30 4 30H-4Q-14 30 -22 16Z" fill="#fff"/>`;
const CR=[[845,900,'العلاج الوظيفي','يبسّط المهام',8,'hand','#c26a12',{scarf:'#4f9d83',coat:'#fffdfb',top:'#4f9d83',k:5}],[235,900,'الأخصائي الاجتماعي','أمور العمل',13,'home','#2f6b56',{hair:'#3a2a24',sk:C.skin2,k:8},1],[845,1260,'الطبيب','يكتب التحويل',5,'joint',C.violet,{hair:'#3a2a24',beard:1,sk:C.skin2,k:2}],[235,1260,'العائلة','تشارككِ العمل',18,'talk','#e2717d',{scarf:'#e79a56',top:'#e79a56',coat:'#c98a4b',k:4}]];
F[9]=t=>circle(t,9,CR,{cy:1085,q:wd(9,0)+.1,r0:132,lb:'أنتِ',ty:140,ring0:0,mid:t=>`<g transform="scale(.72)">`+glow(0,0,300,C.gold,.35+.15*S(t*2.4))+`<defs><clipPath id="me9"><circle r="164"/></clipPath></defs><circle r="164" fill="${C.lilac}"/><g clip-path="url(#me9)">${at(0,66,.98,woman(t,{h:C.iris,d:C.violet,k:1}))}</g><circle r="164" fill="none" stroke="${C.violet}" stroke-width="14"/></g>`})
 +speech(540,580,980,['هل يمكن تحويلي إلى','العلاج الوظيفي؟'],L(t,wd(9,3)-.1,.45),{fs:74,tail:[-40,70],o:[1,ss(wd(9,7)-.1,wd(9,7)+.2,t)]});
X[9]=t=>`<div class="t" style="top:200px">${line('اسألي فريقكِ <em>بثقة</em>',t,wd(9,0),999)}</div>`+chipH('دائرة الرعاية: حسب حاجتكِ',t,wd(9,9)+.2,999)+srcH('المصدران: 2، 7',t,wd(9,5),999);

// ---------- 10: ask clearly, share the work
F[10]=t=>{const s0=TL[10].s-.25,a=wd(10,5)-.12,b=wd(10,8)-.12,e=back(s0+.05,s0+.6,t),h=ss(b+.5,b+1.1,t);
 return bg('#ffe9d6')+[150,930].map(x=>`<rect x="${x-130}" y="1010" width="260" height="190" rx="22" fill="#f0c6a4"/><circle cx="${x+(x<540?100:-100)}" cy="1105" r="11" fill="#c98a5e"/>`).join('')+`<rect x="-10" y="1540" width="1100" height="420" fill="#c98a5e"/><rect x="-10" y="1510" width="1100" height="46" fill="#a9744f"/>`
 +at(225,1360+220*(1-cl(e)),1.0,man(t,{d:'#4f86a6',tilt:4*h}))+at(540,1440+220*(1-cl(e)),.90,child(t,{tilt:-3*h}))+at(860,1360+220*(1-cl(e)),1.0,woman(t,{h:C.iris,d:C.violet,k:1,w:.35*(1-h),tilt:-3}))+`<rect x="-10" y="1560" width="1100" height="420" fill="#c98a5e"/><rect x="-10" y="1510" width="1100" height="50" fill="#a9744f"/>`
 +(h>0?steam(540,1400,t,3)+at(540,1480,1.0*back(b+.5,b+.9,t),`<g transform="scale(1.15)">${TK.pot}</g>`)+[[250,1488],[830,1488]].map(([x,y],i)=>at(x,y,back(b+.7+i*.12,b+1.1+i*.12,t),`<ellipse rx="112" ry="26" fill="#fffdfb"/><ellipse rx="70" ry="14" fill="#e2d3f5"/>`)).join(''):'')
 +(t<b+.1?op(1-ss(b-.15,b+.1,t),speech(600,790,760,['طاقتي قليلة','اليوم'],L(t,a,.45),{fs:92,tail:[230,110],o:[1,ss(wd(10,7)-.1,wd(10,7)+.2,t)]})):'')+(t>b?speech(560,790,860,['من يجهّز العشاء؟'],L(t,b,.45),{fs:92,tail:[270,130]}):'')+(h>.9?at(225,1000,L(t,b+1.1),`<circle r="62" fill="${GR}" stroke="#fffdfb" stroke-width="10"/><path d="M-26 2L-8 22L28 -20" fill="none" stroke="#fffdfb" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`):'')};
X[10]=t=>T(line('اطلبي من العائلة',t,wd(10,0),999)+line('<em>طلبًا واضحًا</em>',t,wd(10,3)-.05,999))+srcH('المصدران: 2، 4',t,wd(10,3),999);

// ---------- 11: one card moves to tomorrow
F[11]=t=>{const s0=TL[11].s-.25,e=back(s0+.05,s0+.6,t),a=wd(11,3)-.1,m=wd(11,5)-.05,g=wd(11,9)-.1,u=ss(m,m+1.0,t),q=ss(g,g+.8,t);
 const day=(x,l,c)=>at(x,900,e,plate(0,0,460,620,'#fffdfb',50)+`<path d="M-230 -260a50 50 0 0 1 50 -50H180a50 50 0 0 1 50 50V-190H-230Z" fill="${c}"/>`+TX(0,-226,l,66,'#fff')),K=[['broom','تنظيف',770],['pot','طبخ',1010]];
 return bg(C.leaf)+wave(['#b9dccb','#9ecdb4'],1420,t,{A:46})+day(800,'اليوم',C.orange)+day(280,'الغد',C.iris)+taskC(800,1078,'pot',back(s0+.3,s0+.7,t),{s:.92,l:'طبخ',c:'#efe6fb'})+(u>.02&&u<.98?`<path d="M700 690Q540 560 380 690" fill="none" stroke="${C.orange}" stroke-width="12" stroke-dasharray="4 24" stroke-linecap="round"/>`:'')
 +taskC(lerp(800,280,u),838-150*S(u*PI),'iron',back(s0+.4,s0+.8,t)*(1+.09*gau(t,a+.35,.25)),{s:.92,l:'كيّ',c:'#efe6fb',r:-10*S(u*PI)})+(t>a&&t<m+.1?`<rect x="690" y="724" width="220" height="228" rx="40" fill="none" stroke="${C.gold}" stroke-width="13" opacity="${ss(a,a+.3,t)*(1-u)}"/>`:'')
 +(u>=.98?okB(376,740,1.1*L(t,m+1.0)):'')+(q>0?at(540,1370,L(t,g),plate(0,0,820,190,'#fffdfb',80)+`<defs><clipPath id="hh11"><circle cx="300" r="74"/></clipPath></defs><circle cx="300" r="74" fill="#ffe9d6"/><g clip-path="url(#hh11)">${at(300,46,.52,man(t,{d:'#4f86a6'}))}</g>`+TX(200,28,'أو اطلبيها من غيركِ',66,C.night,700,'start')):'')};
X[11]=t=>T(line('خطوتكِ اليوم:',t,wd(11,0),999)+line('<em>مهمة واحدة</em> إلى الغد',t,wd(11,2)-.05,999))+srcH('المصدران: 2، 3',t,wd(11,3),999);

cover('الحلقة التاسعة','كيف أوزّع<br><em>طاقتي؟</em>','خطة بسيطة ليوم أخف','e9',(t,u)=>BATT(540,1160,1.0,.62,t,{resv:.22})+BK.map(([x,l,c],i)=>taskC(x,1420-10*Math.abs(S(u*2+i)),['pot','iron','cart'][i],1,{s:.82,r:[5,-3,4][i]})+basket(x,1590,1,c,l,276)).join(''));
finish(['مستشفى رويال بيركشاير (NHS): التعب، 2026','LUPUS UK: الذئبة والتعب ونمط الحياة، 2015','الكلية الملكية للعلاج الوظيفي (RCOT): إدارة الطاقة','هيئة الصحة البريطانية (NHS): الذئبة','دراسة FAME عن التعب في الذئبة، 2017','مكتب صحة المرأة الأمريكي: الحياة مع الذئبة','هيئة الصحة البريطانية (NHS): العلاج الوظيفي']);
