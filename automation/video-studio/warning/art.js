// "Last warning": animals and the dam. Loaded after engine.js and rabbit/art.js (shares inked helpers).
function sparrow(x,y,s,o={}){const t=o.t||0,br=n1(t*2.4,2)*4,m=o.mouth||0,mood=o.mood||'calm',fly=o.fly,flip=o.dir<0;
 const C='#a5663c',D='#7a4628',B='#f0dcc0';
 g.save();g.translate(x+(o.shiver||0)*n1(t*21)*6,y);g.scale(flip?-s:s,s);g.rotate(o.rot||0);
 if(!fly){for(const lx of [-34,30])path(`M${lx} -30 l0 34 l-22 10 m22 -10 l22 10`,null,INK,11)}
 const wg=fly?Math.sin(t*18):0;
 if(fly)inkParts([{p:P2(`M-20 -140 C-90 ${-220-wg*130} -180 ${-260-wg*170} -230 ${-200-wg*170} C-170 ${-120-wg*60} -100 -80 -30 -90 Z`),c:D}]);
 inkParts([{p:P2(`M-90 -90 L-206 ${-124+br} L-196 -70 L-176 -56 L-80 -46 Z`),c:D},{p:E(0,-112+br*.5,118,100,-.1),c:C}]);
 ell(22,-86+br*.5,82,66,B);hatch(24,-70,70,50,34,14,'rgba(90,56,32,.4)',7,1.6,2);
 if(!fly)inkParts([{p:P2(`M-18 ${-150+br} C-100 ${-160+br} -140 -100 -150 -52 C-90 -52 -20 -62 10 ${-104+br} Z`),c:D}],9);
 g.save();g.translate(30,-222+br+(mood==='sad'?26:0));g.rotate(o.tilt??(mood==='sad'?.2:0));
 inkParts([{p:E(0,0,96,90),c:C}]);ell(14,30,66,48,B);hatch(-20,-60,60,28,30,16,'rgba(70,36,20,.55)',9,1.5,3);
 path('M-24 -84 q-18 -38 -46 -40 M-4 -90 q-2 -34 -20 -52',null,INK,9);
 const blink=((t+.9)%3.2)<.11;
 for(const [ex,r] of [[-6,27],[58,23]]){if(mood==='closed'||blink)path(`M${ex-r} -10 Q${ex} 12 ${ex+r} -10`,null,INK,8);
  else{const R=mood==='wide'?r+6:r;ell(ex,-14,R+5,R+7,INK);ell(ex,-14,R,R+2,'#fbf7ee');ell(ex+5,-11+(mood==='sad'?7:0),R*.55,R*.6,INK);ell(ex,-20,6,7,'#fff')}
  if(mood==='sad'||mood==='wide')path(ex<20?`M${ex-28} -40 L${ex+22} -62`:`M${ex-18} -60 L${ex+26} -42`,null,INK,8)}
 inkParts([{p:P2(`M24 6 L112 ${14-m*10} L30 30 Z`),c:'#f0a232'}],9);
 inkParts([{p:P2(`M30 30 L${92-m*10} ${24+m*40} L22 ${42+m*14} Z`),c:'#c97a22'}],9);
 if(o.tear>0){const ty=12+((o.tear*.8)%1)*80;path(`M-30 ${ty} q14 22 0 30 q-14 -8 0 -30`,'#cfe9ff',INK,3)}
 g.restore();
 if(fly)inkParts([{p:P2(`M10 -130 C-30 ${-200-wg*120} -90 ${-250-wg*190} -160 ${-220-wg*200} C-130 ${-140-wg*80} -90 -90 -20 -80 Z`),c:C}]);
 g.restore()}

// lion seated, (x,y)=ground under him. mood 'calm'|'angry'|'happy'|'shock'
function lion(x,y,s,o={}){const t=o.t||0,br=n1(t*1.5,4)*6,m=o.mouth||0,mood=o.mood||'calm';
 const F='#d99a3e',F2='#b9772a',MN='#8a4a1e',CR='#f2ddb0';
 at(x,y,s,()=>{
  inkParts([{p:P2(`M140 -60 Q330 -40 300 ${-200+n1(t*2.2)*30}`),c:F,w:40},{p:E(300,-216+n1(t*2.2)*30,46,60,.3),c:MN}]);
  inkParts([{p:P2('M-170 -10 C-200 -200 -130 -330 0 -334 C130 -330 200 -200 170 -10 Z'),c:F},{p:E(-150,-60,80,72),c:F2},{p:E(150,-60,80,72),c:F2}]);
  ell(0,-150+br,80,120,CR);hatch(0,-150,90,110,60,18,'rgba(120,70,20,.4)',31,1.6,2);
  for(const sx of [-1,1])inkParts([{p:P2(`M${sx*56} -200 L${sx*62} -20`),c:F,w:74},{p:E(sx*72,-14,62,38),c:CR}]);
  for(const sx of [-1,1])for(let i=-1;i<2;i++)path(`M${sx*72+i*24} -6 v20`,null,INK,5);
  g.save();g.translate(0,-440+br+(o.hy||0));g.rotate(o.tilt||0);
  const puff=mood==='angry'?1.14:1,mane=new Path2D(),N=22;
  for(let i=0;i<=N;i++){const a=i/N*TAU,a2=(i-.5)/N*TAU,r=(216+(i%2)*14+n1(t*3,i%N)*6)*puff;
   if(!i)mane.moveTo(r,0);else mane.quadraticCurveTo(Math.cos(a2)*(r+62*puff),Math.sin(a2)*(r+62*puff),Math.cos(a)*r,Math.sin(a)*r)}
  inkParts([{p:mane,c:MN}],14);hatch(0,0,200,200,260,34,'rgba(50,20,6,.45)',33,1.6,3);
  inkParts([{p:E(-118,-124,48,48),c:F},{p:E(118,-124,48,48),c:F}]);ell(-118,-124,22,22,MN);ell(118,-124,22,22,MN);
  inkParts([{p:P2('M-142 -20 C-146 -124 -76 -156 0 -156 C76 -156 146 -124 142 -20 C150 60 90 150 0 154 C-90 150 -150 60 -142 -20 Z'),c:F}],13);
  ell(-38,50,56,44,CR);ell(38,50,56,44,CR);
  const blink=((t+2)%3.9)<.1;
  for(const sx of [-1,1]){const ex=sx*56;
   if(mood==='happy'||blink)path(`M${ex-26} -26 Q${ex} ${mood==='happy'?-52:-8} ${ex+26} -26`,null,INK,9);
   else{const R=mood==='shock'?27:21;ell(ex,-30,R+4,R+4,INK);ell(ex,-30,R,R,mood==='angry'?'#ffd34a':'#f6efdc');ell(ex,-28,R*(mood==='shock'?.34:.55),R*.6,INK);ell(ex-6,-36,5,5,'#fff')}
   const inY=mood==='angry'?-46:mood==='shock'?-104:mood==='sad'?-100:-70,outY=mood==='angry'?-96:mood==='shock'?-80:mood==='sad'?-62:-72;
   path(`M${sx*104} ${outY} L${sx*26} ${inY}`,null,INK,15)}
  inkParts([{p:P2('M-36 8 Q0 -8 36 8 Q24 42 0 46 Q-24 42 -36 8 Z'),c:'#4a2218'}],7);
  if(m>.08){ell(0,98+m*14,44+m*34,10+m*48,INK);ell(0,104+m*40,26+m*12,m*20,'#a8404a');for(const sx of [-1,1])path(`M${sx*32} ${90} l${-sx*8} ${26+m*10} l${-sx*12} ${-24-m*8} Z`,'#fbf6e8',INK,4)}
  else path(mood==='sad'?'M-40 112 Q0 78 40 112':mood==='happy'?'M-60 78 Q0 138 60 78':mood==='angry'?'M-46 108 Q0 74 46 108':mood==='shock'?'M-24 100 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0':'M-40 88 Q-20 106 0 86 Q20 106 40 88',mood==='shock'?INK:null,INK,8);
  for(const sx of [-1,1])for(let i=0;i<3;i++)path(`M${sx*74} ${42+i*14} q${sx*50} ${-10+i*8} ${sx*100} ${-6+i*16}`,null,'rgba(255,240,210,.7)',3);
  g.restore();
 })}

// fox seated; mood 'calm'|'worry'|'laugh'
function fox(x,y,s,o={}){const t=o.t||0,br=n1(t*1.9,6)*4,mood=o.mood||'calm',d=o.dir||1,lk=o.look||0;const F='#d4612a',W2='#f4ece0',D='#3a2018';
 at(x,y,s,()=>{g.scale(d,1);
  inkParts([{p:P2(`M-90 -40 C-260 -20 -300 -170 -230 ${-270+n1(t*2)*20} C-210 -180 -160 -130 -90 -140 Z`),c:F}]);ell(-240,-240,30,44,W2,-.3);
  inkParts([{p:P2('M-110 0 C-130 -150 -70 -260 10 -262 C80 -250 108 -140 96 0 Z'),c:F}]);ell(28,-130+br,50,104,W2);
  for(const fx_ of [-10,66])inkParts([{p:P2(`M${fx_} -150 L${fx_+4} -18`),c:F,w:40},{p:E(fx_+14,-12,36,22),c:D}]);
  g.save();g.translate(20+lk*10,-340+br);g.rotate((o.tilt||0)+(mood==='laugh'?-.14+Math.sin(t*13)*.05:0));
  for(const sx of [-1,1]){inkParts([{p:P2(`M${sx*30} -70 L${sx*104} -196 L${sx*112} -40 Z`),c:F}]);path(`M${sx*54} -76 L${sx*94} -154 L${sx*96} -60 Z`,D)}
  inkParts([{p:P2('M-122 -30 C-100 -110 100 -110 122 -30 L150 30 L66 56 L14 108 L-14 108 L-66 56 L-150 30 Z'),c:F}]);
  path('M-146 30 L-60 4 L0 70 L60 4 L146 30 L66 56 L14 108 L-14 108 L-66 56 Z',W2);
  const blink=((t+.3)%3.4)<.1;
  for(const sx of [-1,1]){const ex=sx*48;if(mood==='laugh'||blink||o.shut)path(`M${ex-22} -20 Q${ex} ${mood==='laugh'?-44:-2} ${ex+22} -20`,null,INK,8);else{ell(ex,-24,23,23,INK);ell(ex,-24,19,19,'#ffe27a');ell(ex+lk*9,-24,6,15,INK)}
   if(mood==='worry')path(`M${ex-sx*-24} -52 L${ex-sx*24} -70`,null,INK,8)}
  ell(0,86,20,15,INK);if(mood==='laugh'){path('M-38 112 Q0 178 38 112 Z','#7a2630',INK,7)}else path(mood==='worry'?'M-24 128 Q0 110 24 128':'M-26 118 Q0 134 26 118',null,INK,7);
  g.restore()})}

function gazelle(x,y,s,o={}){const t=o.t||0,br=n1(t*1.7,8)*4,mood=o.mood||'calm',d=o.dir||1,lk=o.look||0;const F='#c89a68',W2='#f3ead9',D='#3c2a20';
 at(x,y,s,()=>{g.scale(d,1);
  for(const lx of [-96,-44,44,92])inkParts([{p:P2(`M${lx} -190 L${lx+(lx<0?-8:8)} -8`),c:F,w:26},{p:E(lx+(lx<0?-6:10),-6,22,14),c:D}],10);
  inkParts([{p:E(0,-220+br,138,88),c:F}]);ell(10,-188+br,100,48,W2);path(`M-130 ${-250+br} q-40 -20 -44 -54`,null,INK,16);
  inkParts([{p:P2(`M60 -250 Q96 -340 ${96+lk*8} -420`),c:F,w:62}]);
  g.save();g.translate(108+lk*16,-450+br);g.rotate(o.tilt||0);
  for(const sx of [-1,1]){path(`M${sx*26} -54 C${sx*40} -120 ${sx*92} -140 ${sx*70} -206`,null,INK,24);path(`M${sx*26} -54 C${sx*40} -120 ${sx*92} -140 ${sx*70} -206`,null,'#5a4636',12);
   inkParts([{p:E(sx*84,-44,56,22,sx*-.4),c:F}]);ell(sx*88,-44,30,9,'#d89a8c',sx*-.4)}
  inkParts([{p:P2('M-60 -40 C-50 -82 50 -82 60 -40 C62 20 40 100 0 108 C-40 100 -62 20 -60 -40 Z'),c:F}]);ell(0,66,30,36,W2);
  const blink=((t+1.7)%3.6)<.1;
  for(const sx of [-1,1]){const ex=sx*30;if(blink||o.shut||mood==='laugh')path(`M${ex-16} -14 Q${ex} ${mood==='laugh'?-32:2} ${ex+16} -14`,null,INK,7);else{ell(ex,-18,16,19,INK);ell(ex+lk*6-4,-24,6,7,'#fff')}
   if(mood==='worry')path(`M${ex-sx*-18} -42 L${ex-sx*18} -56`,null,INK,7)}
  ell(0,82,18,11,INK);if(mood==='laugh')path('M-20 94 Q0 128 20 94 Z','#7a2630',INK,5);
  g.restore()})}

// ---------- places ----------
function sky(kind){cached('sky'+kind,()=>{const r=rng(kind.length*13);const C={day:['#5f9ab8','#b9d8d0','#ffe6b0'],dusk:['#3a3a62','#9c6674','#e6a868'],night:['#070b18','#141f38','#2a3a54'],storm:['#141a28','#2c3850','#566478']}[kind];
  g.fillStyle=lg(0,-120,0,1300,[[0,C[0]],[.55,C[1]],[1,C[2]]]);g.fillRect(-120,-120,W+240,H+240);
  if(kind==='day')glow(830,640,520,'#ffe2a0',.6);
  for(let i=0;i<34;i++){const x=r()*1300-110,y=r()*640-60;ell(x,y,90+r()*190,22+r()*46,kind==='day'?`rgba(255,255,255,${.1+r()*.2})`:`rgba(10,14,28,${.15+r()*.3})`)}})}
function woods(kind,base=1150){cached('woods'+kind+base,()=>{const r=rng(base);const cols={day:['#7fa58a','#4f7a54','#31543a'],dusk:['#6a5668','#4a3a4a','#2c2430'],night:['#1b2a3c','#122030','#0a1420'],storm:['#344458','#233244','#152030']}[kind];
  cols.forEach((col,d)=>{for(let i=0;i<13;i++){const x=i*100-90+r()*60,b=base+d*90+r()*40,h=190+r()*240-d*20;path(`M${x} ${b} v${-h*.5}`,null,col,18+d*4);
    for(let j=0;j<9;j++){const px=x+(r()-.5)*130,py=b-h*.55-r()*h*.55,rr=34+r()*40;ell(px,py,rr,rr,col)}hatch(x,b-h*.75,70,h*.3,26,20,'rgba(0,0,0,.25)',i*5+d+1,1.1,3)}
   g.fillStyle=col;g.fillRect(-120,base+d*90,W+240,H)})})}
function meadow(kind,y=1420){cached('meadow'+kind+y,()=>{const r=rng(y+3);const C={day:['#86a352','#4d6a30'],dusk:['#7a5a46','#3c2c24'],night:['#1c2c2c','#0a1214'],storm:['#3a4a3c','#18221c']}[kind];
  g.fillStyle=lg(0,y,0,H,[[0,C[0]],[1,C[1]]]);g.beginPath();g.moveTo(-140,y+20);g.quadraticCurveTo(400,y-60,800,y+10);g.quadraticCurveTo(1000,y+40,1220,y-10);g.lineTo(1220,2100);g.lineTo(-140,2100);g.fill();g.lineWidth=6;g.strokeStyle=INK;g.stroke();
  for(let i=0;i<900;i++){const x=r()*1300-110,py=y+30+r()*(H-y),l=10+r()*24;path(`M${x} ${py} q${(r()-.5)*14} ${-l*.6} ${(r()-.5)*20} ${-l}`,null,i%3?'rgba(20,30,12,.45)':'rgba(230,230,160,.3)',3)}})}
// the dam: stone wall with water behind; c = crack size 0..1
function dam(c,t,top=760,bot=1430){cached('dam'+top+bot,()=>{const r=rng(91);
  g.fillStyle=lg(0,top-90,0,top+40,[[0,'#8fc4d6'],[1,'#3d6f8a']]);g.fillRect(-120,top-70,W+240,100);path(`M-120 ${top-70} H1200`,null,'rgba(230,248,255,.8)',7);
  let y=top,row=0;while(y<bot){const h=92+r()*26;let x=-170-(row%2)*80;while(x<1220){const w=150+r()*90,v=104+r()*26-(y-top)*.04;stoneBlock([[x+5,y+r()*7],[x+w-5,y+r()*7],[x+w-8,y+h-8],[x+8,y+h-8]].map(p=>[p[0],p[1]]),`rgb(${v*1.02|0},${v*.96|0},${v*.86|0})`,r);x+=w}y+=h;row++}
  inkParts([{p:P2(`M-130 ${top-26} H1210 V${top+22} H-130 Z`),c:'#8a7a66'}],12)});
 if(c>0){const x=600,y0=top+60,L=(bot-top-140)*c;const pts=[[0,0],[-36,.14],[22,.3],[-30,.48],[34,.66],[-14,.82],[16,1]];
  const d=pts.map((p,i)=>`${i?'L':'M'}${x+p[0]*(.4+c)} ${y0+p[1]*L}`).join(' ');path(d,null,'#05060a',10+c*34);
  if(c>.35){path(`M${x-20} ${y0+L*.4} l${-90*c} ${50*c} l${-20*c} ${60*c}`,null,'#05060a',6+c*12);path(`M${x+14} ${y0+L*.6} l${100*c} ${24*c} l${40*c} ${60*c}`,null,'#05060a',6+c*12)}
  path(d,null,'rgba(150,215,245,.85)',3+c*8);
  if(c>.25)for(let i=0;i<22*c;i++){const k=(t*1.3+i*.137)%1,sy=y0+L*(.35+.5*((i*7)%10)/10);ell(x+((i%2)?1:-1)*k*90*c+(i%5)*5,sy+k*k*430,6,11,`rgba(180,228,250,${1-k*.6})`)}}}
function flood(y,t,a=1){g.save();g.globalAlpha=a;for(const [off,sp,c0,c1] of [[0,1.6,'#4a7a94','#173048'],[90,-2.1,'#35607c','#0c1c30']]){g.beginPath();g.moveTo(-140,H+200);for(let x=-140;x<=1220;x+=30)g.lineTo(x,y+off+Math.sin(x/120+t*sp)*22+Math.sin(x/47-t*sp*1.7)*9);g.lineTo(1220,H+200);
  g.fillStyle=lg(0,y+off,0,y+off+600,[[0,c0],[1,c1]]);g.fill();g.lineWidth=7;g.strokeStyle='rgba(215,240,255,.7)';g.stroke()}g.restore()}
function rain(t,n=150,a=.5){const r=rng(19);g.strokeStyle=`rgba(200,222,250,${a})`;g.lineWidth=3;g.beginPath();for(let i=0;i<n;i++){const x=r()*1300-60,sp=1900+r()*700,y=((r()*2100+t*sp)%2100)-90;g.moveTo(x,y);g.lineTo(x-16,y+60)}g.stroke()}
function treetop(x,y,s,col,seed){const r=rng(seed);at(x,y,s,()=>{path('M0 40 v200',null,INK,46);path('M0 40 v200',null,'#4a3324',30);for(let i=0;i<9;i++)inkParts([{p:E((r()-.5)*190,(r()-.5)*110,54+r()*30,48+r()*26),c:col}],9);hatch(0,0,110,80,60,18,'rgba(0,0,0,.35)',seed,1.1,3)})}
function perch(x,y,w=520){inkParts([{p:P2(`M${x-w/2} ${y+20} Q${x} ${y-14} ${x+w/2} ${y+8}`),c:'#6a482e',w:52},{p:P2(`M${x+w*.2} ${y+2} l90 -80`),c:'#6a482e',w:20}],14);for(let i=0;i<5;i++)inkParts([{p:E(x+w*.2+90+Math.cos(i*2)*34,y-92+Math.sin(i*2.6)*26,34,17,i),c:'#55703c'}],7)}
function tag(str,y,k,col='#ffd36a',size=92){if(k<=0)return;const s=back(k);g.save();g.translate(540,y);g.scale(s,s);g.font=`800 ${size}px Tajawal, sans-serif`;g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
 const w=g.measureText(str).width+110;inkParts([{p:P2(`M${-w/2} -90 H${w/2} V90 H${-w/2} Z`),c:col}],16);g.fillStyle=INK;g.fillText(str,0,6);g.restore()}
function room(){cached('room',()=>{g.fillStyle=lg(0,0,0,1300,[[0,'#3e4656'],[1,'#8a8478']]);g.fillRect(-120,-120,W+240,H+240);
 for(let i=0;i<3;i++){const x=40+i*350;g.fillStyle=lg(0,180,0,620,[[0,'#24324a'],[1,'#566a84']]);g.fillRect(x,180,300,440);g.lineWidth=16;g.strokeStyle=INK;g.strokeRect(x,180,300,440);g.beginPath();g.moveTo(x+150,180);g.lineTo(x+150,620);g.stroke()}
 g.fillStyle='#544638';g.fillRect(-120,1350,W+240,800);for(let i=0;i<14;i++)path(`M-120 ${1362+i*i*4} H1200`,null,'rgba(20,12,8,.35)',4)})}
