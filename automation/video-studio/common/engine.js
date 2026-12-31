// Storybook animation engine: draws one frame for time t (seconds). Canvas 1080x1920.
const W=1080,H=1920;
const cv=document.getElementById('c'),X=cv.getContext('2d');
let g=X;
const TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,k)=>a+(b-a)*k;
const ease=k=>{k=clamp(k);return k*k*(3-2*k)};
const ph=(t,a,b)=>ease((t-a)/(b-a));
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}

// ---------- primitives ----------
function lg(x0,y0,x1,y1,stops){const G=g.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>G.addColorStop(s[0],s[1]));return G}
function rg(x,y,r,stops){const G=g.createRadialGradient(x,y,0,x,y,r);stops.forEach(s=>G.addColorStop(s[0],s[1]));return G}
function ell(x,y,rx,ry,fill,rot=0){g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);g.fillStyle=fill;g.fill()}
function path(d,fill,stroke,lw){const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||3;g.lineCap='round';g.lineJoin='round';g.stroke(p)}}
function glow(x,y,r,color,a=1){g.save();g.globalAlpha*=a;g.globalCompositeOperation='lighter';ell(x,y,r,r,rg(x,y,r,[[0,color],[1,'rgba(0,0,0,0)']]));g.restore()}
function shadow(x,y,rx,ry){g.save();g.translate(x,y);g.scale(1,ry/rx);ell(0,0,rx,rx,rg(0,0,rx,[[0,'rgba(10,10,20,.45)'],[.55,'rgba(10,10,20,.3)'],[1,'rgba(10,10,20,0)']]));g.restore()}
function at(x,y,s,fn,flip=false,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(flip?-s:s,s);fn();g.restore()}

// ---------- paper grain ----------
const grain=document.createElement('canvas');grain.width=grain.height=512;
{const c=grain.getContext('2d'),im=c.createImageData(512,512),r=rng(7);
for(let i=0;i<im.data.length;i+=4){const v=110+r()*60;im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=255}c.putImageData(im,0,0)}

// ---------- backgrounds ----------
const PAL={
 spring:{sky:['#8fc3d8','#d9ecd9','#ffe9bd'],far:'#8fb29a',mid:'#668f62',ground:['#7fa35a','#4f7038'],leaf:['#5f8a3c','#7fa84a','#9dbd55'],sun:'#ffe6a0'},
 winter:{sky:['#56708f','#93a9bf','#d6dde4'],far:'#8b9db2',mid:'#6f8398',ground:['#eef3f8','#b8c8da'],leaf:['#dfe8f1','#c3d0de','#f4f8fb'],sun:'#eef4ff'},
 storm:{sky:['#2b3346','#4a566d','#7c8598'],far:'#46536a',mid:'#37445a',ground:['#4b5a4c','#2b362f'],leaf:['#34483f','#40594a','#2d3e38'],sun:'#8890a8'},
 sunset:{sky:['#5a4a7a','#d97f6b','#ffc677'],far:'#9a6a7c',mid:'#6e4a5c',ground:['#8a6248','#523a31'],leaf:['#b5562f','#d27a35','#8f4030'],sun:'#ffd48a'},
 autumn:{sky:['#8d87a8','#d9ab98','#f6d7a6'],far:'#a98a86',mid:'#8a6a60',ground:['#9c7444','#5f442c'],leaf:['#c2622c','#e09a35','#9a4a2b'],sun:'#ffe0a8'},
 night:{sky:['#0b1430','#1d2c58','#3b4a78'],far:'#1f2d52',mid:'#172244',ground:['#2a3a55','#121a2e'],leaf:['#1d3044','#25394f','#182838'],sun:'#dfe8ff'},
 fire:{sky:['#1a0b18','#6e1e1c','#f0742a'],far:'#4a1a1a',mid:'#2d0f10',ground:['#3a1c14','#150a08'],leaf:['#241210','#31170f','#1a0c0a'],sun:'#ffb040'},
 dawn:{sky:['#27366a','#c97b90','#ffd59a'],far:'#6d5f86',mid:'#4a4068',ground:['#3d3a55','#211f35'],leaf:['#3c3355','#4f4265','#2c2845'],sun:'#fff0c0'}
};
const bgCache={};
function soft(k,alpha,fn){const c=document.createElement('canvas');c.width=(W+240)/k;c.height=(H+240)/k;const old=g;g=c.getContext('2d');g.scale(1/k,1/k);g.translate(120,120);fn();g=old;g.save();g.globalAlpha*=alpha;g.drawImage(c,-120,-120,W+240,H+240);g.restore()}
function backdrop(name,seed=3){
 const key=name+seed;
 if(!bgCache[key]){
  const c=document.createElement('canvas');c.width=W+240;c.height=H+240;const old=g;g=c.getContext('2d');g.translate(120,120);
  const P=PAL[name],r=rng(seed*97+11);
  g.fillStyle=lg(0,-120,0,1350,[[0,P.sky[0]],[.55,P.sky[1]],[1,P.sky[2]]]);g.fillRect(-120,-120,W+240,H+240);
  const night=name==='night';
  if(night)for(let i=0;i<260;i++){const a=r();ell(r()*1300-110,r()*1000-100,1+a*2.2,1+a*2.2,`rgba(255,255,240,${.3+a*.6})`)}
  const sx=night?820:220+r()*640,sy=name==='sunset'?820:380;
  glow(sx,sy,520,P.sun,.55);if(name!=='storm'&&name!=='fire')ell(sx,sy,night?70:95,night?70:95,P.sun);
  if(!night&&name!=='fire')for(let i=0;i<7;i++){const x=r()*1100,y=80+r()*560;soft(16,.20+r()*.2,()=>{for(let j=0;j<6;j++)ell(x+j*55-140,y+Math.sin(j*2)*18,80,40+r()*25,name==='storm'?'#1d2434':'#ffffff')})}
  for(const [base,amp,col,blur] of [[1120,120,P.far,6],[1270,90,P.mid,3]]){
   soft(blur,1,()=>{g.beginPath();g.moveTo(-140,H+140);
   for(let x=-140;x<=W+140;x+=20)g.lineTo(x,base+Math.sin(x/190+seed+base)*amp*.6+Math.sin(x/71+base)*amp*.18);
   g.lineTo(W+140,H+140);g.fillStyle=col;g.fill();
   for(let i=0;i<24;i++){const x=r()*1300-110,h=90+r()*170,y=base+Math.sin(x/190+seed+base)*amp*.6+30;
    path(`M${x} ${y} l0 ${-h*.5}`,null,col,12);for(let j=0;j<8;j++)ell(x+(r()-.5)*90,y-h*.55-r()*h*.5,28+r()*34,30+r()*34,col)}
   });}
  g.fillStyle=lg(0,1350,0,H,[[0,P.ground[0]],[1,P.ground[1]]]);g.beginPath();g.moveTo(-140,1430);g.quadraticCurveTo(350,1340,700,1410);g.quadraticCurveTo(950,1455,W+140,1380);g.lineTo(W+140,H+140);g.lineTo(-140,H+140);g.fill();
  for(let i=0;i<900;i++){const x=r()*1300-110,y=1430+r()*600,l=10+r()*26;
   if(name==='winter')ell(x,y,2+r()*5,1+r()*3,'rgba(255,255,255,.7)');
   else path(`M${x} ${y} q${(r()-.5)*16} ${-l*.6} ${(r()-.5)*24} ${-l}`,null,P.leaf[(r()*3)|0],3)}
  // framing tree
  const trunk=night?'#15101e':name==='fire'?'#120807':'#57372a';
  path(`M-130 2040 C40 1600 -10 900 60 520 C90 300 20 80 -130 -20 Z`,trunk);
  path(`M40 640 C220 560 330 430 520 400`,null,trunk,42);path(`M45 1000 C160 960 220 900 300 890`,null,trunk,26);
  const bare=name==='winter'||name==='fire';
  for(let i=0;i<(bare?60:420);i++){const a=r(),x=a<.6?r()*520-120:700+r()*520,y=r()*(a<.6?430:300)-120;
   ell(x,y,18+r()*38,9+r()*20,P.leaf[(r()*3)|0],r()*3)}
  if(bare)for(let i=0;i<16;i++){const x=r()*560,y=r()*520;path(`M${x-70} ${y+60} q40 -20 ${90} ${-50-r()*40}`,null,trunk,7)}
  g=old;bgCache[key]=c;
 }
 g.drawImage(bgCache[key],-120,-120);
}
function branch(y,x0=-60,x1=900,col='#5d3b2b',snow=false){
 path(`M${x0} ${y+30} C${x0+250} ${y-25} ${x1-300} ${y+40} ${x1} ${y-5}`,null,col,54);
 path(`M${x0} ${y+14} C${x0+250} ${y-41} ${x1-300} ${y+24} ${x1} ${y-21}`,null,snow?'#eef3f8':'rgba(255,220,170,.28)',snow?16:8);
 path(`M${x1-230} ${y+8} q80 -40 130 -110`,null,col,18);
 for(let i=0;i<7;i++)ell(x1-100+Math.cos(i*2.4)*45,y-115+Math.sin(i*1.7)*36,30,14,snow?'#dfe8f1':['#7fa84a','#c2622c','#9dbd55'][i%3],i)}

// ---------- characters ----------
const CROW={b0:'#14182c',b1:'#2b3358',hi:'#5a6aa6',wing:'#1b213c',beak:'#3b3846',leg:'#3a3440',eye:'#ffb52e',string:true};
const BIRDS={
 robin:{b0:'#7a4a30',b1:'#a9704a',hi:'#d9a678',wing:'#5f3a28',beak:'#f0a63a',leg:'#8a5a3a',eye:'#4a2a16',belly:'#e2743a'},
 jay:{b0:'#2b6f9c',b1:'#48a0c8',hi:'#a5dcee',wing:'#1f5478',beak:'#3c3a44',leg:'#5a4a44',eye:'#38210f',belly:'#eef2ee',crest:true},
 dove:{b0:'#b9b2c2',b1:'#e4dee8',hi:'#ffffff',wing:'#968ea6',beak:'#e59a63',leg:'#d0786a',eye:'#4a2436'},
 finch:{b0:'#c8931f',b1:'#f0c33c',hi:'#ffe58a',wing:'#6b4a22',beak:'#e8833a',leg:'#9a6a3a',eye:'#3a2410'},
 red:{b0:'#8f2430',b1:'#c4404a',hi:'#ee8a80',wing:'#701c2a',beak:'#f0b040',leg:'#7a4a3a',eye:'#2e140c',crest:true}
};
/* bird at feet point (x,y). o: s,flip,t,fly,wing(0..1),mood(neutral|sad|happy|angry|closed|wide),head(angle),
   dip(0..1 peck),open(beak),hold('stone'|'berry'),claws(bool grip open), c palette */
function bird(x,y,o={}){
 const c=o.c||CROW,s=o.s||1,t=o.t||0,mood=o.mood||'neutral',fly=o.fly;
 const br=Math.sin(t*2.6+(o.seed||0))*3;
 at(x,y,s,()=>{
  if(!fly&&!o.noShadow){shadow(0,6,135,28)}
  // legs
  if(!fly){for(const lx of [-28,32]){path(`M${lx} -66 L${lx+6} -8 M${lx+6} -8 l34 8 M${lx+6} -8 l16 14 M${lx+6} -8 l-26 8`,null,c.leg,11)}}
  else for(const lx of [-10,34]){path(`M${lx} -70 q-6 30 ${o.claws?-18:4} 48 m0 0 l${o.claws?-22:14} ${o.claws?14:10} m${o.claws?22:-14} ${o.claws?-14:-10} l${o.claws?18:-10} ${o.claws?20:16}`,null,c.leg,10)}
  if(c.string&&!fly){path(`M22 -34 q12 6 24 -2 M34 -32 q4 22 -8 32`,null,'#e8b530',7)}
  const fl=fly?Math.sin(t*(o.rate||11)):0;
  // far wing
  if(fly)at(-6,-150,1,()=>path(`M0 0 C-40 ${-110*fl-40} -150 ${-210*fl-30} -250 ${-190*fl} C-170 ${-80*fl+40} -90 50 20 40 Z`,c.b0));
  // tail
  path(`M-80 -110 C-150 -100 -200 -70 -250 ${-40+br} L-232 ${-22+br} L-214 ${-36+br} L-200 ${-14+br} C-150 -30 -100 -55 -50 -70 Z`,c.wing);
  // body
  g.beginPath();g.ellipse(-8,-128+br*.4,118,84+br*.3,-.28,0,TAU);g.fillStyle=rg(20,-175,190,[[0,c.hi],[.35,c.b1],[1,c.b0]]);g.fill();
  if(c.belly){ell(34,-112,66,52,c.belly,-.4)}
  // folded wing
  if(!fly){const w=o.wing||0;at(20,-160+br*.5,1,()=>{path(`M20 -5 C-30 -40 -120 -10 -170 62 C-100 60 -20 70 40 34 C62 18 52 0 20 -5 Z`,c.wing);
     for(let i=0;i<4;i++)path(`M${-10-i*24} ${16+i*4} q-30 22 -${66-i*6} ${34+i*5}`,null,c.hi,3)},false,w*1.1)}
  // head
  const dip=o.dip||0;
  at(62+dip*48,-212+br+dip*128,1,()=>{
   path(`M-70 70 C-55 20 -30 -10 0 -10 L55 30 C30 70 0 90 -30 90 Z`,c.b1);
   ell(8,-6,76,72,rg(30,-35,120,[[0,c.hi],[.4,c.b1],[1,c.b0]]));
   if(c.crest)path(`M-20 -66 q-40 -40 -70 -36 q30 16 30 48 M0 -72 q-20 -40 -44 -52 q20 30 14 56`,null,c.b0,14);
   if(o.tuft!==false)path(`M-6 -72 q-18 -30 -40 -34 M10 -76 q-6 -26 -20 -36`,null,c.b0,8);
   const open=o.open||0;
   path(`M62 -22 C104 -28 150 -4 166 18 C130 18 96 16 66 14 Z`,c.beak);
   at(66,16,1,()=>path(`M0 -2 C38 2 66 4 90 4 C62 26 24 28 -4 18 Z`,c.beak),false,open*.42);
   path(`M80 -14 q30 0 56 18`,null,'rgba(255,255,255,.22)',4);
   // eye
   const blink=((t+(o.seed||0))%3.4)<.13;
   if(mood==='closed'||blink){path(`M18 -16 q22 ${mood==='happy'?-18:16} 46 0`,null,'#e8e4f4',7)}
   else if(mood==='happy'){path(`M16 -10 q24 -30 48 0`,null,'#fff',9)}
   else{const R=mood==='wide'?30:25;
    ell(40,-16,R,R+2,'#fbf7ee');ell(46,-13,R*.68,R*.72,c.eye);ell(49,-12,R*.38,R*.4,'#120c10');ell(41,-22,6,7,'#fff');ell(53,-6,3,3,'#fff');
    if(mood==='sad'){g.save();g.beginPath();g.ellipse(40,-16,R+1,R+3,0,0,TAU);g.clip();path(`M0 -60 L90 -60 L90 -28 Q40 -22 0 -6 Z`,c.b1);g.restore();path(`M15 -10 Q36 -26 66 -30`,null,c.b0,5);path(`M10 -38 Q34 -46 54 -62`,null,c.hi,7)}
    if(mood==='angry'){path(`M10 -56 L70 -26 L76 -54 L20 -66 Z`,c.b1);path(`M10 -50 L68 -26`,null,c.b0,10)}}
   if(o.blush!==false&&c!==CROW)ell(30,24,18,11,'rgba(240,110,100,.45)');
   if(o.hold==='stone')stone(148,26,.55,o.stoneIdx||0);
   if(o.hold==='berry')berry(150,24,1.1);
  },false,(o.head||0)+(mood==='sad'?.18:0));
  // near wing when flying
  if(fly)at(-10,-145,1,()=>{const f=fl;path(`M40 -10 C10 ${-130*f-60} -90 ${-280*f-30} -230 ${-270*f} C-190 ${-200*f+40} -160 ${-120*f+40} -140 ${-100*f+50} C-110 ${-70*f+60} -60 55 30 36 Z`,c.wing);
    path(`M10 4 C-30 ${-100*f} -100 ${-190*f} -180 ${-225*f}`,null,c.hi,5)});
  // rim light
  g.save();g.globalAlpha=.45;path(`M-100 -165 C-60 -215 0 -215 40 -195`,null,c.hi,6);g.restore();
 },o.flip,o.rot||0);
}
const STONES=['#a9a6b4','#c3a98c','#8ea2ac','#b9928c','#9c9a80'];
function stone(x,y,s=1,i=0){at(x,y,s,()=>{path(`M-52 6 C-58 -30 -18 -44 16 -40 C52 -34 62 -6 50 18 C36 42 -40 44 -52 6 Z`,rg(-12,-18,90,[[0,'#ece9ee'],[.35,STONES[i%5]],[1,'#55525e']]));
 path(`M-18 -6 q16 8 30 -4 M8 14 l16 -4`,null,'rgba(60,55,70,.4)',4)})}
function berry(x,y,s=1){at(x,y,s,()=>{for(const [a,b] of [[0,0],[24,6],[10,-18]]){ell(a,b,17,17,rg(a-5,b-5,24,[[0,'#ff8f80'],[1,'#9d1f30']]))}path('M10 -30 q6 -20 26 -24',null,'#4f7038',6)})}
function basket(x,y,s=1,n=0,o={}){at(x,y,s,()=>{
 if(!o.noShadow)shadow(0,8,160,30);
 path(`M-105 -120 C-100 -250 100 -250 105 -120`,null,'#8a5a30',18);
 ell(0,-120,125,38,'#5f3d22');
 for(let i=0;i<n;i++){const row=(i/5)|0,k=i%5;stone(-72+k*36+(row%2)*14,-118-row*32+(k%2)*8,.72,i)}
 path(`M-128 -118 C-115 -20 -80 4 0 6 C80 4 115 -20 128 -118 C60 -82 -60 -82 -128 -118 Z`,lg(-128,0,128,0,[[0,'#7a4c26'],[.45,'#c8904e'],[1,'#6c421f']]));
 for(let r=0;r<4;r++)path(`M${-120+r*8} ${-92+r*26} Q0 ${-52+r*26} ${120-r*8} ${-92+r*26}`,null,'#8d5c2e',7);
 for(let i=-4;i<=4;i++)path(`M${i*27} -86 L${i*20} 0`,null,'rgba(95,60,30,.65)',7);
 path(`M-128 -118 C-60 -80 60 -80 128 -118`,null,'#dca966',13)},false,o.rot||0)}

// ---------- particles ----------
function fall(t,n,kind,seed=5){const r=rng(seed);for(let i=0;i<n;i++){const a=r(),b=r(),c=r();
 const sp=kind==='rain'?1500:kind==='snow'?110+c*120:140+c*90;
 const y=((b*2100+t*sp)%2100)-90,x=a*1200-60+Math.sin(t*1.5+i)*(kind==='rain'?0:40);
 if(kind==='rain')path(`M${x} ${y} l-14 56`,null,'rgba(200,215,240,.45)',3);
 else if(kind==='snow')ell(x,y,3+c*6,3+c*6,`rgba(255,255,255,${.5+c*.4})`);
 else ell(x,y,15+c*10,7+c*4,['#c2622c','#e09a35','#9a4a2b'][i%3],t*2+i);}}
function embers(t,n,I=1){const r=rng(33);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n*I;i++){const a=r(),b=r(),c=r();
 const y=2000-((b*2100+t*(220+c*420))%2100),x=a*1200-60+Math.sin(t*3+i)*50;ell(x,y,3+c*5,3+c*7,`rgba(255,${130+c*110|0},40,${.5+c*.5})`)}g.restore()}
function flames(t,base,h,I=1){g.save();g.globalAlpha=clamp(I);
 glow(540,base,1100,'#ff6a10',.6);
 [['#a82a10',1,0],['#e4561a',.7,1.7],['#ff9a22',.45,3.1],['#ffd75a',.2,4.4]].forEach(([col,k,off],L)=>{
  g.beginPath();g.moveTo(-60,H+40);g.lineTo(-60,base-h*k*.3);const n=9+L*2,w=1200/n;
  for(let i=0;i<n;i++){const x=-60+i*w,tall=h*k*(.5+.4*Math.abs(Math.sin(i*2.3+t*3.6+off))+.18*Math.sin(t*7+i*3+off)),low=h*k*(.22+.1*Math.sin(i*1.7+t*4)),sw=Math.sin(t*5+i*1.3+off)*w*.45;
   g.bezierCurveTo(x+w*.55,base-low-tall*.15,x-w*.1+sw*.3,base-tall*.62,x+w*.5+sw,base-tall);
   g.bezierCurveTo(x+w*.45+sw*.4,base-tall*.55,x+w*1.05,base-tall*.45,x+w,base-low)}
  g.lineTo(W+60,H+40);g.fillStyle=col;g.fill()});g.fillStyle=lg(0,base-90,0,base+200,[[0,'rgba(90,20,8,0)'],[1,'rgba(45,10,6,.92)']]);g.fillRect(-60,base-90,W+120,H);g.restore()}
function firework(x,y,p,col,R=300){if(p<=0||p>=1)return;g.save();g.globalCompositeOperation='lighter';
 glow(x,y,R*1.3,col,(1-p)*.45);const r=R*(1-Math.pow(1-p,3));
 for(let i=0;i<34;i++){const a=i*TAU/34,k=i%2?1:.68;const ex=x+Math.cos(a)*r*k,ey=y+Math.sin(a)*r*k+p*p*90;
  g.globalAlpha=1-p*p;path(`M${x+Math.cos(a)*r*k*.62} ${y+Math.sin(a)*r*k*.62+p*p*60} L${ex} ${ey}`,null,col,5);ell(ex,ey,6,6,'#fff')}g.restore()}
function sparkle(t,x,y,R,n=14,col='#ffe9a0'){for(let i=0;i<n;i++){const a=i*2.4+t*.5,r=R*(.4+((i*37)%60)/100),k=.5+.5*Math.sin(t*4+i*2);glow(x+Math.cos(a)*r,y+Math.sin(a)*r,18+k*20,col,k)}}
function heart(x,y,s,col){at(x,y,s,()=>path('M0 30 C-60 -10 -50 -62 -18 -60 C-6 -60 0 -46 0 -40 C0 -46 6 -60 18 -60 C50 -62 60 -10 0 30 Z',col))}

// ---------- people ----------
/* person standing with feet at (x,y). o: coat, hair, skin, mood, walk, carry(0..1 sack), female, flip, head tilt, armsUp */
function person(x,y,s,o={}){const t=o.t||0,sk=o.skin||'#d9a577',w=o.walk?Math.sin(t*6)*.28:0,bend=(o.carry||0)*.34;
 at(x,y,s,()=>{
  shadow(0,6,130,28);
  for(const [dx,a] of [[-30,w],[30,-w]])at(dx,-250,1,()=>{path('M0 0 L0 232',null,o.pants||'#2d3350',52);ell(14,240,38,17,'#3a2a26')},false,a);
  at(0,-240,1,()=>{
   if(o.carry){at(-105,-190,o.carry,()=>{path('M-10 -130 C-150 -100 -170 110 -50 140 C60 170 110 60 80 -40 C60 -110 30 -130 -10 -130 Z',rg(-40,-10,200,[[0,'#a88a64'],[1,'#57402c']]));for(let i=0;i<5;i++)stone(-80+i*34,-100+(i%2)*24,.7,i);path('M-70 -74 Q0 -40 70 -82',null,'#3a2a1c',14)})}
   path('M-82 0 C-96 -130 -80 -250 -34 -268 L34 -268 C80 -250 96 -130 82 0 Z',lg(-90,0,90,0,[[0,o.coat||'#3d5a80'],[1,o.coat2||'#263b57']]));
   if(o.female)path('M-82 -40 L-112 60 L112 60 L82 -40 Z',o.coat||'#8a3d4a');
   for(const [dx,a] of [[-66,(o.armA??0.08)+w],[66,(o.armB??-0.08)-w]])at(dx,-232,1,()=>{path('M0 0 Q8 85 4 170',null,o.coat2||'#263b57',38);ell(4,190,20,23,sk)},false,a);
   at(0,-340,1,()=>{
    path('M-20 40 L-20 74 L20 74 L20 40',sk);
    ell(0,-4,68,78,sk);
    if(o.female){path('M-78 -10 C-90 -110 90 -112 78 -10 C90 60 100 90 70 104 C62 40 66 -20 30 -46 C0 -22 -40 -20 -62 -14 C-66 30 -58 80 -72 104 C-104 90 -88 40 -78 -10 Z',o.hair||'#3a241c')}
    else path('M-72 -6 C-90 -108 40 -124 74 -50 C80 -30 72 -14 68 -6 C50 -54 20 -48 -4 -52 C-30 -54 -56 -40 -60 8 Z',o.hair||'#22181a');
    const m=o.mood||'neutral';
    for(const ex of [-24,26]){
     if(m==='closed'||m==='happy')path(`M${ex-13} 0 q13 ${m==='happy'?-13:11} 26 0`,null,'#2a1a18',6);
     else{ell(ex,0,8,10,'#2a1a18');ell(ex-2,-4,3,3,'#fff')}
     const inner=ex<0?1:-1;
     path(`M${ex-15*inner} ${m==='sad'?-18:-24} L${ex+15*inner} ${m==='sad'?-30:-24}`,null,'#2a1a18',6)}
    path(m==='sad'?'M-16 44 q18 -14 34 0':m==='happy'?'M-22 32 q23 28 46 0':'M-14 38 q15 7 30 0',null,'#7a3a32',7);
    if(m==='happy')for(const ex of [-44,46])ell(ex,22,13,9,'rgba(230,100,90,.4)');
   },false,o.head||0);
  },false,bend);
 },o.flip);
}
function city(y,lit=1){const r=rng(21);for(let i=0;i<26;i++){const x=i*46-40,h=90+r()*230;g.fillStyle=i%2?'#141c3a':'#1a2448';g.fillRect(x,y-h,52,h+40);
 for(let k=0;k<10;k++)if(r()<.45*lit){g.fillStyle='#ffd477';g.fillRect(x+8+(k%2)*22,y-h+14+((k/2)|0)*36,11,15)}}}
function arText(str,y,size,a=1,col='#fff6da'){g.save();g.globalAlpha=clamp(a);g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.font=`800 ${size}px Tajawal`;g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=22;g.shadowOffsetY=4;g.fillStyle=col;g.fillText(str,540,y);g.restore()}
