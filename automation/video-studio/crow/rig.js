// Articulated bird rig + animation helpers (loaded after engine.js)
const back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const inQ=k=>{k=clamp(k);return k*k};
const outQ=k=>{k=clamp(k);return 1-(1-k)*(1-k)};
// damped wobble after an impact at t0
const boing=(t,t0,f=22,d=7)=>t<t0?0:Math.sin((t-t0)*f)*Math.exp(-(t-t0)*d);
// keyframes: [[t,value,easing?],...]
function kf(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const e=K[i][2]||ease;return lerp(K[i-1][1],K[i][1],e((t-K[i-1][0])/(K[i][0]-K[i-1][0])))}return K[K.length-1][1]}
const noise1=(t,s=0)=>Math.sin(t*1.7+s)*.5+Math.sin(t*3.1+s*2.3)*.3+Math.sin(t*5.3+s*3.7)*.2;

function feather(x,y,ang,len,w,col,line){g.save();g.translate(x,y);g.rotate(ang);
 path(`M0 ${-w*.5} C${len*.45} ${-w*.85} ${len*.9} ${-w*.35} ${len} 0 C${len*.9} ${w*.45} ${len*.45} ${w*.75} 0 ${w*.5} Z`,col);
 if(line)path(`M6 0 Q${len*.5} ${-w*.08} ${len*.86} 0`,null,line,2.5);g.restore()}

/* Wing as three joints. a: shoulder angle, b: elbow, c: wrist (radians, 0 = pointing back), spread 0..1 */
function wing(x,y,a,b,c,spread,col,dark,hi){
 const p0=[x,y],seg=(p,ang,L)=>[p[0]-Math.cos(ang)*L,p[1]+Math.sin(ang)*L];
 const L1=lerp(52,88,spread),L2=lerp(62,96,spread),L3=lerp(30,60,spread);
 const p1=seg(p0,a,L1),p2=seg(p1,a+b,L2),p3=seg(p2,a+b+c,L3);
 const back=ang=>Math.PI-ang; // direction of a segment in canvas angle
 if(spread<.14){g.save();g.translate(x-10,y);g.rotate(-(a+.12)*.7-.08);
  for(let i=0;i<4;i++)feather(-70+i*4,22+i*11,Math.PI-.14+i*.05,135-i*17,24,i%2?col:dark,hi);
  path('M46 -6 C10 -44 -80 -30 -150 36 C-96 52 -20 70 30 44 C56 30 62 8 46 -6 Z',col);
  for(let i=0;i<3;i++)path(`M${18-i*30} ${8+i*4} q-34 22 -78 ${28+i*4}`,null,hi||'#5a6aa6',3);g.restore();return}
 // primaries fan from the hand, secondaries from the forearm
 for(let i=0;i<7;i++){const k=i/6,q=[lerp(p2[0],p3[0],k),lerp(p2[1],p3[1],k)];
  feather(q[0],q[1],back(a+b+c)-lerp(.85,0,k)*spread-.12*(1-spread)*(1-k),lerp(110,150,k)*lerp(.82,1.12,spread),30,i%3?col:dark,hi)}
 for(let i=0;i<6;i++){const k=i/5,q=[lerp(p0[0],p2[0],k),lerp(p0[1],p2[1],k)];
  feather(q[0],q[1],back(a+b*.5)-lerp(.15,.95,spread)+k*.1,lerp(95,120,spread),38,col,dark)}
 path(`M${p0[0]+26} ${p0[1]-18} Q${p1[0]} ${p1[1]-34} ${p2[0]} ${p2[1]-10} L${p3[0]} ${p3[1]} L${p2[0]} ${p2[1]+24} Q${p1[0]} ${p1[1]+36} ${p0[0]-10} ${p0[1]+36} Z`,col);
 for(let i=0;i<5;i++){const k=i/5,q=[lerp(p0[0],p2[0],k),lerp(p0[1],p2[1],k)];feather(q[0],q[1]+6,back(a+b*.5)-.5*spread-.1,52,24,col)}
}
/* pose P (all optional): x,y feet; s; flip; crouch(-1..1) lean(rad) sx sy squash;
   hx,hy head offset from rest; hr head rotation; look[-1..1,-1..1]; lid(0 open..1 shut); brow(-1 sad..1 angry); wide
   beak(0..1); wing {a,b,c,spread} near; flapAll(both wings same); tail; tailSpread; lift(feet off ground); puff; tear; gulp(0..1) */
function rbird(P){const c=P.c||CROW,t=P.t||0,s=P.s||1;
 const cr=(P.crouch||0),lift=P.lift||0;
 at(P.x,P.y,s,()=>{
  if(!P.noShadow){g.save();g.globalAlpha=clamp(1-lift/300);shadow(0,6,150-lift*.2,30);g.restore()}
  g.translate(0,-lift);
  const hipY=-92+cr*34,breath=noise1(t*1.6,P.seed||0)*3;
  // legs (two segments, knee bends with crouch)
  const leg=(hx,fx,col)=>{const air=lift>5,fy=air?hipY+66+(P.dangle||0):0,ffx=air?hx-26:fx;
   const kx=(hx+ffx)/2-20-cr*22,ky=(hipY+fy)/2+4;
   path(`M${hx} ${hipY} Q${kx} ${ky} ${ffx} ${fy-8}`,null,col,12);
   if(air)path(`M${ffx} ${fy-8} q-4 20 -20 28 M${ffx} ${fy-8} q8 18 2 34 M${ffx} ${fy-8} q18 12 24 28`,null,col,9);
   else path(`M${ffx} ${fy-8} l36 9 M${ffx} ${fy-8} l18 16 M${ffx} ${fy-8} l-28 10`,null,col,10)};
  leg(-22,-34,'#2a2632');
  g.save();g.translate(0,hipY);g.rotate(P.lean||0);g.scale(P.sx||1,P.sy||1);g.translate(0,-hipY);
  const by=-140+cr*40+breath,pf=(P.puff||0)*10+breath*.6;
  const W_=P.wing||{a:-.12,b:.12,c:.05,spread:0};
  // far wing
  if(P.both)g.save(),g.globalAlpha=1,wing(34,by-26,W_.a+.18,W_.b,W_.c,W_.spread,c.b0,c.b0),g.restore();
  // tail: feathers with their own delay
  const ts=P.tailSpread||.18;for(let i=0;i<5;i++){const k=(i-2)/2;
   feather(-86,by+30+i*3,Math.PI-.2+k*ts+(P.tail||0)*(1+i*.12)+noise1(t*2.2,i)*.02,170-Math.abs(k)*26,34,i%2?c.wing:c.b0,c.hi+'66')}
  // body
  g.beginPath();g.ellipse(-10,by,112+pf,86+pf,-.34,0,TAU);g.fillStyle=rg(30,by-46,200,[[0,c.hi],[.32,c.b1],[1,c.b0]]);g.fill();
  if(c.belly)ell(34,by+18,66,54,c.belly,-.4);
  for(let i=0;i<3;i++)path(`M${42+i*12} ${by+24+i*16} q14 8 8 24`,null,c.b0,5);
  // neck joins body to the head
  const hx=64+(P.hx||0),hy=-236+cr*48+(P.hy||0)+breath*1.3;
  path(`M-30 ${by-62} C${hx-92} ${by-92} ${hx-74} ${hy-40} ${hx-30} ${hy-58} L${hx+52} ${hy+6} C${hx+34} ${hy+62} ${108} ${by-44} ${74} ${by+30} Z`,lg(0,hy,0,by,[[0,c.b1],[1,c.b1]]));
  if(P.gulp>0&&P.gulp<1)ell(lerp(hx+28,60,P.gulp),lerp(hy+40,by-10,P.gulp),22,24,c.b1);
  // near wing
  wing(30,by-18,W_.a,W_.b,W_.c,W_.spread,c.wing,c.b0,c.hi+'99');
  // head
  g.save();g.translate(hx,hy);g.rotate(P.hr||0);
  ell(2,-4,74,70,rg(26,-34,118,[[0,c.hi],[.38,c.b1],[1,c.b0]]));
  for(let i=0;i<3;i++)feather(-8-i*14,-62+i*6,-2.55-i*.22+boing(t,P.hit??-9,26,5)*.4+noise1(t*3,i)*.07,62-i*8,13,c.b0);
  const op=P.beak||0;
  g.save();g.translate(62,-2);g.rotate(-op*.14);path(`M-4 -22 C36 -34 86 -10 108 16 C90 14 82 20 82 30 C62 10 30 10 -4 12 Z`,c.beak);path(`M10 -18 Q52 -22 90 6`,null,'rgba(255,255,255,.28)',5);g.restore();
  g.save();g.translate(64,14);g.rotate(op*.5);path(`M-6 -6 C24 -2 56 4 78 8 C52 26 20 28 -8 14 Z`,c.beak);g.restore();
  if(P.hold==='stone')stone(146,22,.6,P.stoneIdx||0);
  if(P.hold==='berry')berry(148,22,1.1);
  // eye: white, iris follows look, lids move, brow shows feeling
  const R=(P.wide?31:26),lid=clamp(Math.max(P.lid||0,((t+(P.seed||0)*1.3)%2.9)<.11?1:0)),lk=P.look||[0,0];
  g.save();g.beginPath();g.ellipse(34,-14,R,R+3,0,0,TAU);g.clip();
  ell(34,-14,R+2,R+5,'#fbf7ee');const ix=38+lk[0]*9,iy=-12+lk[1]*10;
  ell(ix,iy,R*.66,R*.7,c.eye);ell(ix+2,iy+1,R*.38,R*.4,'#120c10');ell(ix-7,iy-9,7,8,'#fff');ell(ix+8,iy+9,3,3,'#fff');
  const br=P.brow||0,top=-14-R-4+lid*(R*2+8);
  g.beginPath();g.moveTo(-10,-70);g.lineTo(84,-70);g.lineTo(84,top+(br<0?br*-14:br*12));g.quadraticCurveTo(34,top+6,-10,top+(br<0?br*12:br*-10));g.fillStyle=c.b1;g.fill();
  if(lid>.85){g.restore();g.save();path(`M8 -12 Q34 ${br<0?-18:2} 64 -12`,null,'#aeb8e8',7)}
  else if(lid>.02){path(`M-4 ${top+(br<0?6:-4)} Q34 ${top+12} 72 ${top+(br<0?6:4)}`,null,c.b0,5)}
  path(`M0 ${-14+R+6} Q34 ${-14+R-6+(P.squint||0)*-18} 70 ${-14+R+6}`,null,c.b1,6+(P.squint||0)*14);
  g.restore();
  if(Math.abs(br)>.05)path(`M6 ${-48+(br<0?-br*4:-br*6)} Q36 ${-56} 66 ${-48+(br<0?br*16:br*16)}`,null,br<0?c.hi:c.b0,br<0?7:11);
  if(P.tear>0){const y=10+P.tear*70;g.save();g.globalAlpha=clamp(3-P.tear*3);path(`M50 ${y-16} q14 18 0 26 q-14 -8 0 -26`,'#bfe6ff');g.restore()}
  g.restore();g.restore();
  leg(26,30,c.leg);if(c.string&&lift<=5)path(`M20 -40 q14 8 26 -2 M34 -36 q4 24 -10 36`,null,'#e8b530',7);
 },P.flip);
}
// wing poses
const FOLD={a:-.12,b:.12,c:.05,spread:0};
const mix=(A,B,k)=>({a:lerp(A.a,B.a,k),b:lerp(A.b,B.b,k),c:lerp(A.c,B.c,k),spread:lerp(A.spread,B.spread,k)});
// flap cycle: elbow and wrist lag behind the shoulder, wing spreads on the downstroke
function flap(t,rate=13,amp=1){const p=t*rate;return{a:(Math.sin(p)*1.15-.25)*amp,b:Math.sin(p-.85)*.6*amp-.05,c:Math.sin(p-1.6)*.75*amp,spread:.72+.28*Math.cos(p)}}
function loose(x,y,t,t0,n=8,col='#2b3358',seed=2){const u=t-t0;if(u<0||u>2)return;const r=rng(seed*13+5);
 for(let i=0;i<n;i++){const vx=(r()-.6)*560,vy=-120-r()*380,px=x+vx*(1-Math.exp(-u*2.2))/1.4+Math.sin(u*5+i)*26,py=y+vy*(1-Math.exp(-u*3))/2+u*u*150;
  g.save();g.globalAlpha=clamp(2-u);feather(px,py,r()*6+Math.sin(u*4+i)*1.2,54+r()*30,14,col,'#5a6aa6');g.restore()}}
function dust(x,y,t,t0){const u=t-t0;if(u<0||u>.6)return;g.save();g.globalAlpha=(1-u/.6)*.55;for(let i=0;i<9;i++){const d=(i-4)/4;ell(x+d*(60+u*260),y-Math.abs(Math.sin(i))*30-u*50,16+u*46,12+u*30,'#e6d2b4')}g.restore()}
// blurred foreground foliage for depth
const fgc={};
function foreground(name,seed){const k=name+seed;if(!fgc[k]){const c=document.createElement('canvas');c.width=(W+240)/7;c.height=(H+240)/7;const old=g;g=c.getContext('2d');g.scale(1/7,1/7);g.translate(120,120);const r=rng(seed+51),L=PAL[name].leaf;
  for(let i=0;i<70;i++){const left=i%2;ell(left?-90+r()*230:940+r()*260,1620+r()*460,50+r()*70,20+r()*34,L[i%3],r()*3)}
  for(let i=0;i<22;i++)ell(880+r()*330,-120+r()*250,50+r()*60,24+r()*30,L[i%3],r()*3);g=old;fgc[k]=c}
 return fgc[k]}
