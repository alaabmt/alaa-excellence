// ---------- people rig (two-joint limbs) ----------
function human(x,y,s,o={}){const t=o.t||0,walk=o.walk||0,ph_=t*(o.pace||6),bob=walk?Math.abs(Math.cos(ph_))*-12:noise1(t*1.4,1)*3,carry=o.carry||0;
 at(x,y,s,()=>{shadow(0,6,140,28);inked(()=>{
  const coat=o.coat||'#3d5a80',coat2=o.coat2||'#2c4263',sk=o.skin||'#d9a577',lean=(o.lean??carry*.3);
  const limb=(x0,y0,a1,a2,L1,L2,w,col)=>{const x1=x0+Math.sin(a1)*L1,y1=y0+Math.cos(a1)*L1,x2=x1+Math.sin(a1+a2)*L2,y2=y1+Math.cos(a1+a2)*L2;path(`M${x0} ${y0} L${x1} ${y1} L${x2} ${y2}`,null,col,w);return[x2,y2]};
  const hipY=-262+bob+(o.sit||0);
  for(const [i,dx] of [[0,-26],[1,26]]){const p=ph_+i*Math.PI,a=walk?Math.sin(p)*.45*walk:(i?.05:-.05),k=walk?-Math.max(0,Math.cos(p))*.8*walk-.04:0;
   const e=limb(dx,hipY,a+carry*.12,k-carry*.2,128,126,50,o.pants||'#2a2f4a');ell(e[0]+16,e[1]+4,36,17,'#3a2a26')}
  g.save();g.translate(0,hipY);g.rotate(lean);
  if(carry>0){g.save();g.translate(-108,-200+Math.sin(ph_*2)*6);g.scale(carry,carry);path('M-20 -130 C-160 -100 -175 115 -50 145 C65 172 118 58 86 -44 C62 -112 22 -132 -20 -130 Z','#7d6042');path('M-150 20 C-130 110 -60 150 20 140 C-40 120 -110 80 -150 20 Z','#5b432c');for(let i=0;i<5;i++)stone(-86+i*36,-112+(i%2)*26,.75,i);path('M-84 -78 Q0 -42 74 -86',null,'#3a2a1c',15);g.restore()}
  const arm=(side,a1,a2,col)=>{const e=limb(side*62,-226,a1,a2,100,92,36,col);ell(e[0],e[1]+6,20,22,sk)};
  const sw=walk?Math.sin(ph_)*.35*walk:noise1(t,3)*.03;
  arm(-1,o.armL?o.armL[0]:-.1-sw,o.armL?o.armL[1]:.15,coat2);
  path('M-78 6 C-94 -120 -80 -250 -30 -266 L30 -266 C80 -250 94 -120 78 6 Z',coat);path('M20 -262 C78 -244 92 -120 78 6 L40 6 C52 -100 46 -190 20 -262 Z',coat2);
  if(o.female)path('M-78 -40 L-112 66 L112 66 L78 -40 Z',coat);else path('M-26 -266 L0 -224 L26 -266',null,coat2,12);
  arm(1,o.armR?o.armR[0]:.1+sw,o.armR?o.armR[1]:.15,coat);
  g.save();g.translate(0,-336);g.rotate(o.head||0);
  path('M-20 42 L-20 78 L20 78 L20 42',sk);
  if(o.female)path('M-84 -6 C-100 -120 100 -120 84 -6 C92 60 104 92 74 108 L40 80 L-40 80 L-74 108 C-104 90 -90 40 -84 -6 Z',o.hair||'#3a241c');
  ell(0,-4,68,78,sk);ell(-66,4,13,18,sk);
  if(o.female)path('M-70 -16 C-70 -100 60 -110 72 -18 C40 -30 24 -52 14 -64 C-4 -34 -40 -18 -70 -16 Z',o.hair||'#3a241c');
  else path('M-72 -2 C-92 -106 36 -130 76 -52 C82 -30 74 -12 68 -4 C54 -52 22 -46 -2 -52 C-30 -56 -56 -40 -60 10 Z',o.hair||'#22181a');
  const m=o.mood||'neutral',blink=((t+.7)%3.1)<.11,lx=o.look||0;
  for(const ex of [-22,28]){if(m==='closed'||m==='happy'||m==='peace'||blink)path(`M${ex-13} 2 q13 ${m==='happy'?-14:11} 26 0`,null,'#2a1a18',6);else{ell(ex,2,13,15,'#fbf7ee');ell(ex+lx*5,4,8,10,'#2a1a18');ell(ex+lx*5-3,0,3,3,'#fff')}
   const inner=ex<0?1:-1,sad=m==='sad'||m==='closed';path(`M${ex-15*inner} ${sad?-17:-24} L${ex+15*inner} ${sad?-32:-25}`,null,'#2a1a18',6)}
  path('M6 10 q8 16 -4 22',null,'rgba(120,60,40,.6)',5);
  path(m==='sad'||m==='closed'?'M-16 52 q18 -15 34 0':m==='happy'||m==='peace'?'M-22 40 q24 30 48 0':'M-13 46 q15 6 28 0',null,'#7a3a32',7);
  if(m==='happy'||m==='peace')for(const ex of [-44,48])ell(ex,28,13,9,'rgba(230,100,90,.4)');
  if(o.tear>0){const ty=18+((o.tear*1.2)%1)*60;path(`M-24 ${ty} q11 16 0 22 q-12 -6 0 -22`,'#bfe6ff')}
  g.restore();g.restore();
 },4.5)},o.flip);
}
const night_=(a)=>{g.fillStyle=`rgba(14,12,48,${a})`;g.fillRect(-60,-60,1200,2040)};
const flash=(a)=>{if(a>0){g.fillStyle=`rgba(255,246,218,${clamp(a)})`;g.fillRect(-60,-60,1200,2040)}};
const shk=(t,t0,a=18)=>boing(t,t0,42,9)*a;
function group(t,o={}){[[250,B.jay,0],[540,B.finch,1],[830,B.robin,2]].forEach(([x,c,i])=>{const hop=Math.abs(Math.sin(t*7.5+i*1.4))*(o.hop??34);
 rbird({x,y:o.y-hop,s:o.s||.95,t,c,seed:i,flip:i>0,lid:o.laugh?1:0,brow:0,beak:o.laugh?.45+Math.abs(Math.sin(t*11+i))*.5:0,hr:Math.sin(t*7.5+i)*.14,wing:mix(FOLD,{a:-.8,b:-.3,c:-.2,spread:.8},hop/40),noShadow:hop>12})})}
function hang(x,y,bx,by,s,n,rot=0){path(`M${x} ${y} Q${(x+bx)/2+14} ${(y+by)/2-150*s} ${bx} ${by-210*s}`,null,'#8a5a30',11);inked(()=>basket(bx,by,s,n,{noShadow:true,rot}),3)}
const bsk=(x,y,s,n,o)=>inked(()=>basket(x,y,s,n,o),3);
// crow flying: x,y is feet point, air lift fixed
const fcrow=o=>rbird({noShadow:true,lift:30,both:true,dangle:8,...o});
const CUT=[];
function shot(a,b,fn){CUT.push([a,b,fn])}
// ===== 13.2 secret turned into a joke =====
shot(13.2,15.1,t=>{layers('spring',6,cam(lerp(1.06,1.2,ph(t,13.2,15.1)),500,1150),t,()=>{branch(1420,-80,1160);const in_=back(ph(t,13.3,14.0));
 rbird({x:320,y:1405,s:1.3,t,brow:-.4,look:[1,0],hr:.1,hx:kf(t,[[14.3,0],[14.8,34,back]]),beak:t>14.5?Math.abs(Math.sin(t*13))*.3:0});
 rbird({x:lerp(1100,830,in_),y:1410,s:1.2,t,c:B.jay,flip:true,hx:kf(t,[[14.3,0],[14.8,24,back]]),hr:.12,brow:0});fall(t,8,'leaf')})});
shot(15.1,16.8,t=>{layers('spring',8,cam(kf(t,[[15.1,1.25],[16.8,1.4]]),520,1180),t,()=>{branch(1500,-80,1160);
 rbird({x:290,y:1485,s:1.75,t,brow:-.6,lid:kf(t,[[15.6,0],[16,.7],[16.4,.2]]),beak:Math.abs(Math.sin(t*12))*.35*(t<16.5?1:0),hr:.1,hx:20});
 rbird({x:830,y:1490,s:1.55,t,c:B.jay,flip:true,hr:.16,hx:20,wide:t>15.9,look:[kf(t,[[16.2,.9],[16.5,-1]]),0],beak:t>16.45?.3:0});
 if(t>15.8){g.save();g.globalAlpha=ph(t,15.8,16.3);for(let i=0;i<3;i++)heart(540+Math.sin(t*3+i*2)*50,930-((t-15.8)*160+i*90)%330,.7,'#fff3dc');g.restore()}},{fg:false})});
shot(16.8,18.0,t=>{layers('spring',8,cam(kf(t,[[16.8,1.0],[18,1.14,outQ]]),540,1150,shk(t,16.95),0),t,()=>{branch(1180,-80,1160);
 group(t,{y:1165,laugh:true,hop:60});
 rbird({x:540,y:1780,s:1.3,t,brow:-1,hr:kf(t,[[16.8,-.3],[17.4,.3,ease]]),hy:kf(t,[[16.9,0],[17.6,40]]),crouch:ph(t,17,17.8)*.6,look:[0,-1]});flash(.5-Math.abs(t-16.95)*5)})});
// ===== third: the promise =====
shot(18.0,20.75,t=>{layers('sunset',7,cam(kf(t,[[18,1.0],[20.75,1.18]]),540,1120),t,()=>{branch(1330,-80,1160,'#4a2c26');
 const land=19.3,u=ph(t,18.2,land),sq=boing(t,land,22,7);
 rbird({x:340,y:1315+boing(t,land,16,4)*14,s:1.35,t,wide:t>18.5&&t<19.2,look:[1,kf(t,[[18.4,-.8],[19.3,.3]])],lid:t>19.9?1:0,hr:kf(t,[[19.6,0],[20.2,.14]]),brow:0});
 rbird({x:lerp(1200,740,outQ(u)),y:lerp(760,1318,ease(u)),s:1.25,t,c:B.dove,flip:true,seed:1,noShadow:t<land,lift:t<land?24:0,both:t<land+.2,
  wing:t<land?flap(t,18):mix({a:-1.1,b:-.2,c:-.1,spread:1},FOLD,back(clamp((t-land)/.4))),crouch:sq,sx:1+sq*.1,sy:1-sq*.1,hx:kf(t,[[19.7,0],[20.3,30,back]]),hr:kf(t,[[19.7,0],[20.3,.14]]),lid:t>20.0?1:0,brow:0});
 fall(t,14,'leaf')})});
shot(20.75,22.85,t=>{layers('sunset',7,cam(kf(t,[[20.75,1.22],[22.85,1.34]]),540,1060),t,()=>{branch(1330,-80,1160,'#4a2c26');const sw=Math.sin(t*2.4)*.07;
 rbird({x:345,y:1315,s:1.45,t,lean:.06+sw,hr:.16+sw,hx:20,lid:1,brow:0});rbird({x:745,y:1318,s:1.35,t,c:B.dove,flip:true,lean:.06-sw,hr:.16-sw,hx:20,lid:1,brow:0});
 g.save();g.globalAlpha=ph(t,21.2,21.8);heart(545,800+Math.sin(t*3)*12,1.7+boing(t,21.8,14,4)*.5,'#ff6f74');g.restore();sparkle(t,545,800,230,10);fall(t,18,'leaf')},{fg:false})});
shot(22.85,25.45,t=>{const off=23.25;layers('sunset',12,cam(kf(t,[[22.85,1.2],[23.4,1.15],[25.45,1.0]]),kf(t,[[22.85,540],[25.45,480]]),1150),t,()=>{branch(1400,-80,900,'#4a2c26');
 const u=clamp((t-off)/2.0),fly=t>off;
 rbird({x:fly?lerp(690,1000,u):690,y:fly?lerp(1385,620,outQ(u)):1385,s:lerp(1.2,.25,ease(u)),t,c:B.dove,flip:t<23.05,noShadow:fly,lift:fly?20:0,both:t>23.1,
  crouch:kf(t,[[22.95,0],[23.2,1],[23.35,-.3]]),wing:fly?flap(t,16):mix(FOLD,{a:-1.4,b:-.2,c:-.3,spread:1},ph(t,23.05,23.25))});
 rbird({x:320,y:1385,s:1.4,t,wide:t>23.2&&t<24.2,look:[1,kf(t,[[23.3,0],[23.9,-1]])],hr:kf(t,[[23.2,0],[23.8,-.28,back],[24.6,-.22],[25.3,.22]]),brow:-ph(t,23.3,23.9),
  wing:mix(FOLD,{a:-1.6,b:.2,c:.3,spread:1},kf(t,[[23.4,0],[23.8,1,back],[24.3,.8],[24.8,0]])),both:t>23.4&&t<24.7,beak:t>23.5&&t<24.2?.5:0,tear:(t-24.7)/.9});
 loose(690,1290,t,off,5,'#e4dee8',9);fall(t,30,'leaf');night_(ph(t,23.6,25.4)*.3)})});
// ===== stones into the basket =====
shot(25.45,28.6,t=>{const drops=[26.15,26.75,27.3];let n=drops.filter(d=>t>=d).length,last=drops[n-1]??0;
 layers('autumn',11,cam(kf(t,[[25.45,1.06],[28.6,1.24]]),540,1350,0,n?shk(t,last,16):0),t,()=>{
 const q=n?boing(t,last,26,8)*.07:0;g.save();g.translate(620,1640);g.scale(1+q,1-q);g.translate(-620,-1640);bsk(620,1640,1.9,n);g.restore();
 const i=Math.min(2,n),d=drops[i];if(n<3&&t>d-.4)stone(540+i*80,lerp(940,1420,inQ((t-(d-.4))/.4)),1.4,i);
 const peck=drops.reduce((a,d)=>a+Math.max(0,1-Math.abs(t-(d-.4))*4),0);
 rbird({x:250,y:1640,s:1.45,t,hx:10+peck*55,hy:-10+peck*30,hr:peck*.4,lean:peck*.2,brow:-.4,look:[.8,.8],hold:n<3&&t<d-.4?'stone':null,stoneIdx:i,beak:n<3&&t<d-.4?.35:.6*peck});
 if(n)dust(620,1420,t,last);fall(t,10,'leaf')})});
shot(28.6,31.25,t=>{layers('autumn',13,cam(kf(t,[[28.6,1.0],[31.25,1.12]]),540,1150),t,()=>{branch(980,-80,1160);
 [[220,B.finch],[520,B.jay],[830,B.red]].forEach(([x,c],i)=>{const a=28.75+i*.25,u=ph(t,a,a+.5),sq=boing(t,a+.5,22,8);
  rbird({x,y:lerp(560,965,u),s:.9,t,c,seed:i,flip:i===2,noShadow:u<1,lift:u<1?20:0,both:u<1,wing:u<1?flap(t+i,22):FOLD,crouch:sq,brow:0,wide:t>29.6,hr:(t>29.6?.28:0)+Math.sin(t*3+i*2)*.06,beak:t>29.8&&t<30.9&&((t*3+i)|0)%3===0?.5:0,look:[0,1]})});
 bsk(690,1700,1.15,3);rbird({x:300,y:1700,s:1.45,t,hr:kf(t,[[29.3,.1],[30,-.25,back]]),look:[.6,-1],brow:-.3})})});
// ===== so that I never forget =====
shot(31.25,33.0,t=>{layers('sunset',14,cam(kf(t,[[31.25,1.05],[33,1.2]]),480,1200),t,()=>{bsk(820,1660,1.25,3);
 rbird({x:380,y:1620,s:2.2,t,brow:kf(t,[[31.3,-1],[32.0,-1],[32.5,.9,back]]),hr:kf(t,[[31.3,.25],[32,.25],[32.5,-.12,back]]),beak:t>32.05?Math.abs(Math.sin(t*12))*.55:0,crouch:kf(t,[[32,.4],[32.45,-.3,back]]),puff:ph(t,32.2,32.6)})},{fg:false})});
shot(33.0,35.5,t=>{layers('sunset',14,cam(kf(t,[[33,1.5],[35.5,1.75]]),560,1120,shk(t,33.75,14),0),t,()=>{
 rbird({x:250,y:1800,s:3.2,t,brow:1,lid:.22,look:[.6,0],beak:t<34.9?Math.abs(Math.sin(t*11))*.5:0,hr:-.06+boing(t,33.75,16,5)*.12,noShadow:true});night_(0);g.fillStyle=`rgba(90,0,40,${ph(t,33.3,34.5)*.22})`;g.fillRect(-60,-60,1200,2040)},{fg:false})});
// ===== months pass =====
shot(35.5,39.15,t=>{const seq=['spring','sunset','winter','autumn'],i=Math.min(3,((t-35.5)/.91)|0),t0=35.5+i*.91;
 layers(seq[i],20+i,cam(1.04+(t-35.5)*.04,560,1250,0,i?shk(t,t0,22):0),t,()=>{if(i===2)fall(t,80,'snow');if(i===3)fall(t,30,'leaf');
 const n=4+Math.min(14,((t-35.5)*4.2)|0);bsk(640,1660,1.9,n,{rot:boing(t,t0,20,4)*.05});
 const top=1660-1.9*(150+((n/5)|0)*32);const d=((t-35.5)*4.2)%1;stone(560+(n%5)*36,lerp(top-520,top,inQ(d)),1.3,n);
 rbird({x:210,y:1660,s:1.25,t,hr:-.25+i*.14,brow:-.3-i*.2,crouch:i*.18,look:[.8,-.6+i*.4],lid:i*.12});flash((t0+.22-t)*2.6*(i?1:0))},{fgPal:seq[i]})});
// ===== flying is exhausting =====
shot(39.15,41.55,t=>{const u=ph(t,39.15,41.55);layers('autumn',24,cam(kf(t,[[39.15,1.05],[41.55,1.25]]),500,kf(t,[[39.15,950],[41.55,1220]])),t,()=>{
 const p=t*8,y=860+u*300+Math.cos(p)*38,x=360+u*200;hang(x+10,y-60,x-10-Math.sin(t*3)*30,y+430,1.15,18,Math.sin(t*3)*.12);
 fcrow({x,y,s:1.45,t,wing:flap(t,8,.95),brow:-1,lid:.55,beak:.3+Math.abs(Math.sin(t*9))*.4,hr:.14,hy:20+Math.sin(p-1)*14});
 for(let i=0;i<4;i++){const k=((t*1.6+i*.27)%1);g.save();g.globalAlpha=1-k;path(`M${x+150+i*26} ${y-330+k*150} q12 18 0 26 q-14 -8 0 -26`,'#cfeeff');g.restore()}
 loose(x,y-160,t,40.3,5)})});
// ===== watches them laugh =====
shot(41.55,44.3,t=>{layers('spring',25,cam(kf(t,[[41.55,1.35],[43,1.0,ease],[44.3,1.02]]),kf(t,[[41.55,300],[43,540]]),kf(t,[[41.55,1500],[43,1050]])),t,()=>{branch(880,120,1180);group(t,{y:865,s:.66,laugh:true,hop:22});
 branch(1680,-80,760);bsk(560,1680,.9,15);rbird({x:250,y:1665,s:1.55,t,hr:kf(t,[[42.4,.1],[43.1,-.34,back]]),look:[.8,-1],brow:-.8})})});
shot(44.3,47.35,t=>{layers('spring',26,cam(kf(t,[[44.3,1.05],[47.35,1.22]]),540,1150,shk(t,45.0,12),0),t,()=>{branch(1350,-80,1160);
 group(t,{y:1335,s:1.05,laugh:true,hop:70});sparkle(t,540,860,400,16);
 for(let i=0;i<6;i++){const k=((t*.7+i/6)%1);g.save();g.globalAlpha=Math.sin(k*Math.PI);ell(150+i*150+Math.sin(t*2+i)*40,1000-k*520,13,13,['#ff6f74','#ffd166','#7ad7ff'][i%3]);g.restore()}})});
shot(47.35,50.75,t=>{const slip=49.3;layers('storm',27,cam(kf(t,[[47.35,1.08],[50.75,1.32]]),kf(t,[[47.35,540],[50.75,460]]),1350,shk(t,slip,26),0),t,()=>{branch(1700,-80,1160,'#3d2a24');
 const pull=Math.sin(t*4.2),s=ph(t,47.6,50.4);bsk(830,1680+ (t>slip?14:0),1.35,18,{rot:boing(t,slip,18,4)*.1});
 const x=440-s*30+Math.max(0,pull)*-46+(t>slip?-30*Math.exp(-(t-slip)*3):0);path(`M${x+170} ${1500+ph(t,slip,slip+.3)*80} Q${(x+830)/2} ${1600} 790 1410`,null,'#8a5a30',12);
 rbird({x,y:1690,s:1.6,t,lean:-.22-Math.max(0,pull)*.2+ph(t,slip,slip+.3)*.55,crouch:.4+Math.max(0,pull)*.4+ph(t,slip,slip+.4)*.5,brow:-1,lid:t>50?1:.3,beak:.35+Math.max(0,pull)*.4,hr:.1-pull*.1,wing:mix(FOLD,{a:-.5,b:.5,c:.3,spread:.6},Math.max(0,pull)),both:pull>0,look:[1,.6]});
 dust(x+60,1690,t,slip);fall(t,90,'rain')},{fgPal:'storm'})});
// ===== the last night =====
shot(50.75,53.8,t=>{layers('night',30,cam(kf(t,[[50.75,1.0],[53.8,1.16]]),500,1150),t,()=>{branch(1350,-80,950,'#141020');bsk(720,1340,.85,18,{noShadow:true});
 const wake=ph(t,53.35,53.55);rbird({x:380,y:1335,s:1.25,t,lid:1-wake,wide:wake>.5,crouch:.5-wake*.6,hr:lerp(.3,-.2,wake),hy:lerp(30,0,wake),brow:-.3});
 if(!wake)for(let i=0;i<3;i++){const k=((t*.5+i/3)%1);g.save();g.globalAlpha=Math.sin(k*Math.PI)*.8;path(`M${560+k*90} ${1010-k*180} l34 0 l-34 36 l34 0`,null,'#dfe8ff',7);g.restore()}
 g.fillStyle=`rgba(255,90,10,${ph(t,52.9,53.8)*.25})`;g.fillRect(-60,-60,1200,2040);flames(t,2040,lerp(0,300,ph(t,52.8,53.8)),ph(t,52.8,53.2))})});
shot(53.8,56.0,t=>{layers('fire',31,cam(kf(t,[[53.8,1.2,outQ],[56,1.0]]),540,1200,shk(t,53.85,40),shk(t,54.65,30)),t,()=>{flames(t,1780,lerp(420,920,back(ph(t,53.8,55.2))));embers(t,170)},{fg:false});flash(.8-(t-53.8)*4)});
shot(56.0,57.75,t=>{layers('fire',32,cam(kf(t,[[56,1.05],[57.75,1.15]]),540,900,shk(t,56.05,20),0),t,()=>{flames(t,1880,620);
 [B.jay,B.finch,B.red,B.robin,B.dove,B.jay,B.finch,B.red].forEach((c,i)=>{const u=t-56+i*.12,x=1250-((u*760+i*210)%1600),y=360+(i%4)*260+Math.sin(t*5+i)*40-u*90;
  rbird({x,y,c,s:.55+(i%3)*.14,flip:true,t,seed:i,noShadow:true,lift:30,both:true,wing:flap(t+i*.17,20),wide:true,beak:.5,lean:-.2,brow:0})});embers(t,140)},{fg:false})});
// ===== he can barely lift off =====
shot(57.75,60.8,t=>{const h=(a)=>{const k=(t-a)/1.0;return k>0&&k<1?Math.sin(k*Math.PI):0},up=h(59.0)*190+h(60.05)*110;
 layers('fire',33,cam(kf(t,[[57.75,1.0],[60.8,1.16]]),520,1300,shk(t,60.0,20)+shk(t,60.95,20),0),t,()=>{flames(t,1600,lerp(340,520,ph(t,57.75,60.8)));branch(1660,-80,1160,'#160b09');
 const prep=kf(t,[[58.4,0],[58.95,1],[59.15,0],[59.9,0],[60.05,.9],[60.2,0]]),y=1645-up,air=up>8,sq=boing(t,60.0,20,6);
 hang(470,y-150,800,1650,1.25,18);
 rbird({x:420,y,s:1.55,t,noShadow:air,lift:air?12:0,both:air||prep>.3,wing:air?flap(t,11):mix(FOLD,{a:-1.5,b:-.2,c:-.3,spread:1},prep),crouch:prep+sq,lean:air?-.15:sq*.2,brow:-1,beak:.3+Math.abs(Math.sin(t*8))*.3,lid:t<58.4?.5:0,sx:1+sq*.08,sy:1-sq*.08,look:[.3,air?-1:.3]});
 loose(420,1550,t,59.1,6);dust(420,1650,t,60.0);embers(t,110)},{fg:false})});
shot(60.8,62.9,t=>{layers('fire',33,cam(kf(t,[[60.8,1.5],[62.9,1.65]]),460,1350),t,()=>{flames(t,1750,480);branch(1720,-80,1160,'#160b09');
 rbird({x:400,y:1705,s:2.3,t,crouch:kf(t,[[60.8,.3],[61.6,-.1],[62.4,1.2]]),wing:mix(FOLD,{a:-1.1,b:.4,c:.3,spread:.9},kf(t,[[60.8,0],[61.5,1],[62.3,0]])),both:t<62.3,brow:-1,lid:ph(t,62,62.6)*.8,hy:ph(t,62,62.7)*50,hr:ph(t,62,62.7)*.3,beak:.4});embers(t,90)},{fg:false})});
shot(62.9,65.8,t=>{layers('fire',34,cam(kf(t,[[62.9,1.0],[65.8,1.3]]),520,1300),t,()=>{flames(t,1760,lerp(430,780,ph(t,62.9,65.8)));bsk(800,1700,1.55,18);
 rbird({x:330,y:1700,s:1.9,t,look:[kf(t,[[64.2,-1],[64.6,1]]),kf(t,[[64.2,.2],[64.6,.7]])],hr:kf(t,[[63.2,-.2],[64.2,-.2],[64.9,.2,back]]),brow:-.8,crouch:.3});glow(820,1440,380,'#ff8a20',.3);embers(t,100)})});
shot(65.8,67.15,t=>{layers('fire',34,cam(kf(t,[[65.8,1.6],[67.15,1.75]]),560,1120),t,()=>{flames(t,1850,500);
 rbird({x:240,y:1820,s:3.2,t,brow:-1,lid:.3,look:[.8,.8],beak:t>65.9&&t<66.6?Math.abs(Math.sin(t*10))*.28:0,hr:.1,noShadow:true});embers(t,60)},{fg:false})});
shot(67.15,69.3,t=>{layers('fire',35,cam(kf(t,[[67.15,1.02],[69.3,1.1]]),540,960),t,()=>{flames(t,1800,620);bsk(790,1700,1.3,18);
 rbird({x:320,y:1700,s:1.7,t,brow:kf(t,[[67.3,-1],[68.4,.3]]),hr:kf(t,[[67.2,.15],[67.7,-.3,back]]),beak:t<68.9?Math.abs(Math.sin(t*10))*.45:0,wing:mix(FOLD,{a:-1,b:.3,c:.3,spread:.8},kf(t,[[67.3,0],[67.7,1,back],[68.6,0]])),look:[.5,-.8]});embers(t,80)})});
shot(69.3,72.1,t=>{layers('fire',35,cam(kf(t,[[69.3,1.0],[72.1,1.14]]),540,kf(t,[[69.3,960],[72.1,860]])),t,()=>{flames(t,1800,640);bsk(790,1700,1.3,18);
 rbird({x:300,y:1700,s:1.7,t,brow:-.8,hr:-.3,look:[.8,-1]});
 const k=back(ph(t,69.4,70.0));ell(330,1180,26*k,26*k,'#fff3dc');ell(385,1060,44*k,44*k,'#fff3dc');
 if(k>.02){g.save();g.beginPath();g.ellipse(590,630,430*k,380*k,0,0,TAU);g.lineWidth=22;g.strokeStyle='#fff3dc';g.stroke();g.clip();
  g.save();g.translate(150,220);g.scale(.82,.52);backdrop('spring',36);g.restore();branch(830,150,1060);group(t*.8,{y:815,s:.72,laugh:true,hop:30});
  g.fillStyle=`rgba(255,240,210,${ph(t,70.9,72)*.6})`;g.fillRect(0,0,W,H);g.restore()}embers(t,70)},{fg:false})});
// ===== he lets go =====
shot(72.1,73.35,t=>{const open=72.85;layers('fire',37,cam(kf(t,[[72.1,1.08],[73.35,1.2]]),540,1080,shk(t,open,24),0),t,()=>{flames(t,1900,700);
 if(t<open)hang(540,1030,560,1650,1.2,18);else{const f=t-open;inked(()=>basket(560+f*60,1650+f*f*900,1.2,18,{noShadow:true,rot:f*.6}),3)}
 fcrow({x:520,y:1070,s:1.8,t,wing:flap(t,7,.8),claws:t>open,dangle:t<open?8:22,brow:t<open?-1:0,lid:t<open?.5:1,hr:t<open?.2:-.15});embers(t,90);flash(.55-Math.abs(t-open)*5)},{fg:false})});
shot(73.35,75.0,t=>{const f=t-73.35,hit=74.4;layers('fire',37,cam(1.05,540,1100,0,shk(t,hit,34)),t,()=>{flames(t,1850,640);
 const by=Math.min(1700,760+inQ(f/1.05)*940);if(t<hit){inked(()=>basket(560,by,1.25,Math.max(5,18-(f*11|0)),{noShadow:true,rot:f*1.3}),3);for(let i=0;i<9;i++)stone(560+(i-4)*f*95,by-200+(i%3)*40+f*f*(200+i*46),1.1,i)}
 else{const u=t-hit;glow(560,1640,600,'#ffd166',1-u*1.4);const q=rng(91);for(let i=0;i<14;i++){const vx=(q()-.5)*1700,vy=-300-q()*1100;stone(560+(q()-.5)*120+vx*u,1640+vy*u+u*u*2200,.7+q()*.55,i)}}
 fcrow({x:540,y:lerp(860,520,ph(t,73.35,75)),s:1.2,t,wing:flap(t,14),lid:0,look:[0,1],brow:0});embers(t,130)},{fg:false})});
shot(75.0,77.4,t=>{const u=ph(t,75,77.4);layers('dawn',38,cam(kf(t,[[75,1.2],[77.4,1.0]]),540,kf(t,[[75,1200],[77.4,850]])),t,()=>{flames(t,2000+u*520,520,1-u*.6);
 const x=lerp(330,600,u),y=lerp(1600,820,u);glow(x,y-160,520,'#ffe9a0',.6*u);fcrow({x,y,s:1.7,t,wing:flap(t,13),lean:-.3,lid:t>76.3?1:0,brow:0,tailSpread:.4});sparkle(t,x-120,y-60,400,18);embers(t,60,1-u)},{fg:false})});
shot(77.4,78.8,t=>{layers('dawn',39,cam(kf(t,[[77.4,1.25],[78.8,1.4]]),540,900),t,()=>{const y=1150-Math.sin((t-77.4)*2.4)*130;
 for(let i=0;i<14;i++){const k=((t*2.2+i/14)%1);path(`M${1200-k*1500} ${300+i*95} l220 0`,null,`rgba(255,248,225,${.5*Math.sin(k*Math.PI)})`,6)}
 fcrow({x:520,y,s:2.0,t,wing:flap(t,10),lid:1,brow:0,beak:.35,lean:-.18,tailSpread:.4});sparkle(t,520,y-150,430,20)},{fg:false})});
// ===== new year, the human side =====
function snowHill(col){path('M-80 1640 C220 1470 720 1440 1160 1620 L1160 2040 L-80 2040 Z',col)}
shot(78.8,82.1,t=>{layers('night',40,cam(kf(t,[[78.8,1.0],[82.1,1.16]]),500,kf(t,[[78.8,800],[82.1,1150]])),t,()=>{city(1420);
 firework(300,520,(t-79.0)/1.6,'#ffd166',320);firework(790,380,(t-79.7)/1.6,'#7ad7ff',290);firework(600,760,(t-80.6)/1.5,'#ff8fb1',280);snowHill('#141d38');
 human(430,1690,1.15,{t,carry:.85,mood:t<80.8?'closed':'sad',head:kf(t,[[80.2,.22],[81.0,-.18,back]]),look:1});
 rbird({x:830,y:1620,s:.8,t,flip:true,hr:-.2,lift:Math.abs(Math.sin(clamp((t-81.1)*2.5)*Math.PI))*50,brow:0})},{fg:false});arText('عامٌ جديد',200,112,ph(t,79.5,80.3))});
shot(82.1,84.75,t=>{const u=ph(t,82.3,84.7);layers('autumn',41,cam(kf(t,[[82.1,1.05],[84.75,1.2]]),kf(t,[[82.1,560],[84.75,420]]),1300),t,()=>{fall(t,36,'leaf');
 human(lerp(660,960,u),lerp(1640,1500,u),lerp(1.12,.8,u),{t,female:true,coat:'#9a4550',coat2:'#76303c',walk:1,pace:7,mood:'neutral'});
 human(320,1740,1.3,{t,mood:'sad',look:1,head:kf(t,[[83.0,0],[84.2,.16]]),armR:t<84.0?[kf(t,[[82.4,.1],[82.9,1.25,back],[83.6,1.25],[84.0,.1]]),.2]:null})},{fgPal:'autumn'})});
shot(84.75,87.45,t=>{layers('storm',42,cam(kf(t,[[84.75,1.0],[87.45,1.14]]),540,1250),t,()=>{fall(t,90,'rain',8);
 human(540+Math.sin(t*1.5)*20,1760,1.55,{t,walk:.7,pace:4.2,carry:kf(t,[[84.75,.7],[85.9,.75],[86.3,1.0,back],[86.9,1.0],[87.2,1.25,back]]),mood:'sad',head:.2});
 for(const [d,i] of [[86.2,0],[87.1,1]]){const k=(t-(d-.45))/.45;if(k>0&&k<1)stone(380+i*40,lerp(500,1080,inQ(k)),1.7,i)}},{fgPal:'storm'})});
shot(87.45,89.8,t=>{const day=((t-87.45)/.47)|0,n=day%2;layers(n?'night':'storm',n?43:42,cam(kf(t,[[87.45,1.35],[89.8,1.6]]),560,1150,0,shk(t,87.45+day*.47,16)),t,()=>{fall(t,60,'rain',8);
 human(520,1900,2.1,{t,carry:1.2,mood:'closed',head:.2,tear:(t-88.4)/1.2});flash((87.45+day*.47+.12-t)*3*(day?1:0))},{fg:false})});
function home(t){g.fillStyle='#4a3038';g.fillRect(640,1040,440,640);path('M610 1052 L860 860 L1110 1052 Z','#6a3a3c');
 g.fillStyle='#ffd98a';g.fillRect(765,1240,190,440);glow(860,1450,540,'#ffb850',.5);g.fillStyle='#ffd98a';g.fillRect(670,1120,70,90);g.fillRect(980,1120,70,90)}
shot(89.8,91.65,t=>{const drop=ph(t,90.45,91.05),hit=91.05;layers('night',43,cam(kf(t,[[89.8,1.25],[91.65,1.12]]),460,1350,0,shk(t,hit,22)),t,()=>{city(1350,1.6);snowHill('#1b2544');home(t);
 if(t>=90.45){const x=lerp(330,190,drop),y=lerp(1420,1790,inQ(drop));inked(()=>basket(x,y,1.2,14,{noShadow:t<hit,rot:(1-drop)*-.4}),3)}
 human(470,1780,1.25,{t,carry:t<90.45?1.0:0,lean:kf(t,[[89.8,.3],[90.5,.34],[91.3,-.04,back]]),mood:t<90.9?'sad':'peace',armL:t>90.45&&t<91.2?[-1.2,.3]:null,head:kf(t,[[90.8,.15],[91.4,-.14,back]])});
 dust(190,1790,t,hit);sparkle(t,460,1250,t>hit?300:0,t>hit?10:0)},{fg:false});arText('اترك الحجارة خلفك',190,94,ph(t,90.0,90.6))});
shot(91.65,97.0,t=>{const k=ph(t,91.8,94.2);layers('night',43,cam(kf(t,[[91.65,1.14],[97,1.0]]),560,1150),t,()=>{city(1350,1.6);
 firework(280,560,((t-92.6)%2.1)/1.6,'#ffd166',260);firework(800,470,((t-93.4)%2.3)/1.6,'#ff8fb1',260);snowHill('#1b2544');home(t);bsk(160,1820,1.05,14);
 const hug=ph(t,94.1,94.8);
 human(860,1680,.86,{t,female:true,coat:'#a8606a',coat2:'#84424e',hair:'#8d8790',mood:'happy',armL:[lerp(-.2,-1.35,hug),lerp(.2,-.5,hug)]});
 human(lerp(390,710,k),lerp(1800,1700,k),lerp(1.15,.98,k),{t,walk:k<.97?1-ph(t,93.8,94.2):0,mood:'happy',look:1,armR:hug>0?[lerp(.1,1.35,hug),lerp(.15,.5,hug)]:null});
 const bx=lerp(-150,640,ph(t,91.8,95.5));fcrow({x:bx,y:720+Math.sin(t*2)*50,s:.75,t,wing:flap(t,9),lid:t>95?1:0,brow:0});sparkle(t,bx-80,590,190,9)},{fg:false});
 arText('اترك الحجارة خلفك',190,94,1);arText('وخذ الدروس معك',320,94,ph(t,91.7,92.4));arText('عام جديد سعيد ٢٠٢٧',1850,74,ph(t,94.4,95.2),'#ffd477')});
SHOTS.push(...CUT);
const DUR=97.0;
function frame(t){let i=SHOTS.findIndex(s=>t<s[1]);if(i<0)i=SHOTS.length-1;g=X;X.setTransform(1,0,0,1,0,0);SHOTS[i][2](Math.min(t,SHOTS[i][1]));
 g=X;X.setTransform(1,0,0,1,0,0);
 X.save();X.globalCompositeOperation='overlay';X.globalAlpha=.14;X.fillStyle=X.createPattern(grain,'repeat');X.fillRect(0,0,W,H);X.restore();
 X.fillStyle=rg(540,960,1200,[[0,'rgba(0,0,0,0)'],[.6,'rgba(0,0,0,0)'],[1,'rgba(10,5,20,.5)']]);X.fillRect(0,0,W,H);
 const f=Math.max(1-t/.25,(t-96.4)/.6);if(f>0){X.fillStyle=`rgba(0,0,0,${clamp(f)})`;X.fillRect(0,0,W,H)}}
