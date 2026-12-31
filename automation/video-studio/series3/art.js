// Hand-built 2D storybook art: cached nature layers and puppet characters (walking, blinking, talking).
const W=1080,H=1920,TAU=Math.PI*2,INK='#3a2014';
const cv=document.getElementById('c'),X=cv.getContext('2d');let g=X;
let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+R()*(b-a),pick=a=>a[(R()*a.length)|0];
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),ph=(t,a,b)=>ease(clamp((t-a)/(b-a))),back=t=>{t=clamp(t);const k=1.7;return 1+(k+1)*(t-1)**3+k*(t-1)**2};
const P=d=>new Path2D(d),E=(x,y,rx,ry,a=0)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);return p};
const lg=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([a,b])=>q.addColorStop(a,b));return q};
const fill=(p,c)=>{g.fillStyle=c;g.fill(p)};
function line(d,w,col=INK,a=1){g.save();g.globalAlpha=a;g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';g.stroke(typeof d==='string'?P(d):d);g.restore()}
function stroke(x,y,ang,len,w,col,a=1,bend=.25){g.save();g.globalAlpha*=a;g.fillStyle=col;const ex=x+Math.cos(ang)*len,ey=y+Math.sin(ang)*len,nx=-Math.sin(ang),ny=Math.cos(ang),mx=(x+ex)/2+nx*len*bend,my=(y+ey)/2+ny*len*bend;g.beginPath();g.moveTo(x+nx*w,y+ny*w);g.quadraticCurveTo(mx+nx*w*.6,my+ny*w*.6,ex,ey);g.quadraticCurveTo(mx-nx*w*.6,my-ny*w*.6,x-nx*w,y-ny*w);g.fill();g.restore()}
function part(p,base,dark,light,box,o={}){const [x,y,w,h]=box;fill(p,lg(x,y,x+w*.25,y+h,[[0,light],[.45,base],[1,dark]]));g.save();g.clip(p);
 const n=o.n??Math.min(1400,w*h/70);for(let i=0;i<n;i++){const px=U(x,x+w),py=U(y,y+h),top=(py-y)/h<.5;stroke(px,py,(o.ang??2.2)+U(-.35,.35),U(7,18),U(.8,1.8),R()<(top?.65:.25)?light:dark,.55)}
 g.filter='blur(16px)';g.globalAlpha=.38;g.strokeStyle=dark;g.lineWidth=30;g.translate(0,-12);g.stroke(p);g.filter='none';g.restore();line(p,3.2,INK,.75)}
function eye(x,y,r,iris,o={}){if(o.blink){line(`M${x-r} ${y} Q${x} ${y+(o.happy?-r*.8:r*.6)} ${x+r} ${y}`,4.5);return}
 const p=P(`M${x-r} ${y} Q${x} ${y-r*(o.wide?1.45:.95)} ${x+r} ${y-r*.1} Q${x} ${y+r*(o.wide?1.1:.75)} ${x-r} ${y}`);fill(p,'#fff6e4');g.save();g.clip(p);const k=o.wide?.82:1,lx=(o.look||0)*r*.3;fill(E(x+r*.12+lx,y-r*.02,r*.56*k,r*.6*k),iris);fill(E(x+r*.14+lx,y,r*.28*k,r*.32*k),'#120a06');fill(E(x+r*.34+lx,y-r*.24,r*.16,r*.15),'#fff');g.restore();line(p,3.4);
 line(`M${x-r*1.15} ${y-r*.05} Q${x} ${y-r*(o.wide?1.75:1.25)} ${x+r*1.15} ${y-r*.3}`,4.5)}
// brows: inner end up = sad, inner end down = angry
function brows(x1,x2,y,len,mood,w,col){const d={sad:[-13,8],angry:[13,-4],wide:[-10,-10],happy:[-4,-2],calm:[0,0]}[mood]||[0,0];
 line(`M${x1-len} ${y+d[1]} Q${x1} ${y+(d[0]+d[1])/2-7} ${x1+len} ${y+d[0]}`,w,col);line(`M${x2-len} ${y+d[0]} Q${x2} ${y+(d[0]+d[1])/2-7} ${x2+len} ${y+d[1]}`,w,col)}
function mouth(x,y,w,mood,open){if(open>.15){const p=P(`M${x-w} ${y} Q${x} ${y-4} ${x+w} ${y} Q${x} ${y+w*(.5+open*1.3)} ${x-w} ${y}`);fill(p,'#5a1a14');g.save();g.clip(p);fill(E(x,y+w*(.3+open*.75),w*.6,w*.35),'#d86a5a');g.restore();line(p,3.6)}
 else line(mood==='happy'?`M${x-w} ${y-4} Q${x} ${y+w*.7} ${x+w} ${y-4}`:mood==='sad'?`M${x-w} ${y+10} Q${x} ${y-w*.4} ${x+w} ${y+10}`:mood==='angry'?`M${x-w} ${y+7} L${x} ${y} L${x+w} ${y+7}`:`M${x-w} ${y} Q${x} ${y+w*.3} ${x+w} ${y}`,4.4)}
// ---------- sprites ----------
const CACHE=new Map();
function sprite(key,box,fn){let v=CACHE.get(key);if(v)return v;const c=document.createElement('canvas');c.width=box[2];c.height=box[3];const keep=g,ks=s;g=c.getContext('2d');g.translate(-box[0],-box[1]);s=[...key.split('|')[0]].reduce((a,ch)=>a*31+ch.charCodeAt(0),7)%2147483646+1;fn();g=keep;s=ks;v={c,x:box[0],y:box[1]};CACHE.set(key,v);return v}
function put(sp,px=0,py=0,rot=0,dx=0,dy=0){g.save();g.translate(px+dx,py+dy);g.rotate(rot);g.translate(-px,-py);g.drawImage(sp.c,sp.x,sp.y);g.restore()}
function legSprite(key,[x0,y0,kx,ky,fx,fy,w0,w1],base,dark,light,hoof){return sprite(key,[Math.min(x0-w0,kx-w1*3,fx-w1*2)-20,y0-20,Math.abs(fx-x0)+Math.abs(kx-x0)+w0*2+100,fy-y0+50],()=>{
 const p=P(`M${x0-w0} ${y0} C${x0-w0} ${y0+(ky-y0)*.6} ${kx-w1*1.5} ${ky-20} ${kx-w1*1.1} ${ky} Q${fx-w1*1.2} ${(ky+fy)/2} ${fx-w1} ${fy-6} Q${fx-w1} ${fy+3} ${fx} ${fy+3} L${fx+w1} ${fy+3} Q${fx+w1*1.6} ${fy+2} ${fx+w1*1.4} ${fy-8} Q${fx+w1*.9} ${(ky+fy)/2} ${kx+w1*1.3} ${ky} C${kx+w1*1.8} ${ky-30} ${x0+w0} ${y0+(ky-y0)*.5} ${x0+w0} ${y0} Z`);
 part(p,base,dark,light,[Math.min(x0-w0,fx-w1),y0,w0*2+40,fy-y0],{n:110,ang:1.5});
 if(hoof){g.save();g.clip(p);fill(P(`M${fx-60} ${fy-13}H${fx+60}V${fy+20}H${fx-60}Z`),hoof);g.restore()}
 const d=(fy-y0)*.3;g.globalCompositeOperation='destination-out';g.fillStyle=lg(0,y0-4,0,y0+d,[[0,'rgba(0,0,0,1)'],[.35,'rgba(0,0,0,.85)'],[1,'rgba(0,0,0,0)']]);g.fillRect(x0-w0*2,y0-60,w0*4,d+56);g.globalCompositeOperation='source-over'})}
function contact(w){g.save();g.filter='blur(12px)';g.globalAlpha=.34;fill(E(0,6,w,w*.14),'#2a1408');g.restore()}
// o: x,y,k,dir, walk(phase or null), t, mood, talk(0..1), blink auto, head(extra tilt), look
function actor(kind,o){const t=o.t||0,mood=o.mood||'calm',blink=o.shut||((t+(o.x||0)*.011)%3.7)<.11,open=o.talk>.5?2:o.talk>.15?1:0,wk=o.walk!=null,p=o.walk||0;
 g.save();g.translate(o.x,o.y);g.scale((o.k||1)*(o.dir||1),o.k||1);
 const sw=a=>wk?Math.sin(p+a)*.3:0,bob=wk?-Math.abs(Math.sin(p))*10:Math.sin(t*2.1+o.x)*2.5;
 ACT[kind]({t,mood,blink,open:open/2,sw,bob,wk,p,head:(o.head||0)+(o.talk>.1?Math.sin(t*9)*.025:Math.sin(t*1.3+o.x)*.012),look:o.look||0,shake:o.shake||0});g.restore()}
const hk=o=>`${o.mood}|${o.blink?1:0}|${o.open}|${o.look}`;
const ACT={
 gazelle(o){const b='#c98a4e',d='#8a5128',l='#efc488';contact(170);
  put(legSprite('gz-f1',[-80,-250,-112,-112,-88,-4,24,9],d,'#5f351a',b,'#2a170c'),-80,-230,o.sw(Math.PI));put(legSprite('gz-f2',[70,-250,58,-118,96,-10,20,8],d,'#5f351a',b,'#2a170c'),70,-230,o.sw(0));
  g.save();g.translate(0,o.bob);
  put(sprite('gz-body',[-200,-360,360,200],()=>{part(P('M-150 -268 C-160 -330 -70 -340 10 -322 C70 -312 108 -330 122 -300 C140 -250 100 -196 40 -196 C-30 -184 -130 -196 -150 -268 Z'),b,d,l,[-160,-340,300,160]);fill(P('M-132 -228 C-70 -196 30 -200 104 -240 C80 -196 -90 -176 -132 -228 Z'),'#f8ead0');line('M-122 -252 C-60 -230 20 -238 96 -270',15,'#6e3c1c',.75);line('M-148 -285 q-34 6 -36 46',12,'#5f351a')}));
  g.restore();
  put(legSprite('gz-n1',[-110,-262,-150,-118,-116,0,34,10],b,d,l,'#3a2014'),-108,-236,o.sw(0),0,o.bob*.5);put(legSprite('gz-n2',[92,-262,108,-122,138,-6,28,9],b,d,l,'#3a2014'),92,-236,o.sw(Math.PI),0,o.bob*.5);
  put(sprite('gz-neck',[40,-490,170,240],()=>part(P('M58 -300 C96 -350 104 -420 122 -462 L172 -452 C168 -390 168 -320 116 -262 Z'),b,d,l,[58,-465,115,200],{ang:1.9})),90,-300,o.head*.4,0,o.bob);
  put(sprite('gz-head|'+hk(o),[0,-680,300,310],()=>{for(const [a,off] of [['M140 -504 C118 -560 120 -610 152 -656',0],['M166 -502 C156 -562 170 -610 206 -640',34]]){line(a,15,'#2f1e14');for(let i=0;i<6;i++)fill(E(136-i*3+off+(off?i*4:0),-525-i*20,9,3.4,-.3),'#6b4a31')}
   part(P('M118 -484 C96 -522 66 -544 44 -548 C58 -508 82 -480 122 -464 Z'),b,d,l,[44,-550,80,90],{n:40});
   part(P('M110 -470 C112 -512 164 -522 188 -496 C206 -470 236 -446 252 -426 C262 -406 240 -392 218 -398 C180 -404 112 -418 110 -470 Z'),b,d,l,[110,-520,150,130],{ang:3});
   fill(E(232,-412,22,15,.5),'#f8ead0');fill(E(249,-420,9,7,.5),INK);mouth(233,-402,14,o.mood,o.open);line('M168 -482 C190 -458 212 -440 244 -428',6,'#5f351a',.7);
   eye(170,-468,16,'#5a2f12',{blink:o.blink,wide:o.mood==='wide',happy:o.mood==='happy',look:o.look});brows(170,170,-494,0,'calm',0,INK);line(o.mood==='sad'?'M150 -488 Q166 -498 188 -488':o.mood==='wide'?'M152 -500 Q170 -512 190 -500':'M150 -492 Q170 -500 188 -494',6,'#5f351a')}),140,-460,o.head,0,o.bob)},
 lion(o){const b='#dc9a43',d='#9c5a22',l='#f8cd7c';contact(250);
  put(legSprite('li-f1',[-150,-250,-186,-100,-160,-12,48,21],d,'#6b3a16',b),-150,-220,o.sw(Math.PI));put(legSprite('li-f2',[70,-240,62,-100,96,-16,40,21],d,'#6b3a16',b),70,-210,o.sw(0));
  put(sprite('li-tail',[-430,-290,260,230],()=>{line('M-200 -262 C-292 -250 -268 -140 -322 -104 C-352 -84 -378 -108 -372 -138',20,d);for(let i=0;i<90;i++)stroke(-372+U(-12,12),-140+U(-10,10),U(-2.6,-.9),U(18,48),U(3,6),pick(['#6e2c12','#9b4418','#4a1d0c']),.95)}),-200,-262,Math.sin(o.t*2.4)*.07,0,o.bob);
  put(sprite('li-body',[-260,-390,480,280],()=>{part(P('M-214 -238 C-224 -332 -130 -352 -40 -322 C30 -300 80 -352 130 -316 C190 -268 176 -150 90 -142 C20 -124 -60 -150 -100 -148 C-170 -132 -210 -168 -214 -238 Z'),b,d,l,[-225,-355,410,230]);line('M-188 -190 C-170 -250 -110 -262 -84 -224',4,d,.7)}),0,0,0,0,o.bob);
  put(legSprite('li-n1',[-160,-262,-204,-92,-150,0,62,25],b,d,l),-160,-220,o.sw(0),0,o.bob*.5);put(legSprite('li-n2',[108,-262,124,-96,166,-2,56,26],b,d,l),108,-220,o.sw(Math.PI),0,o.bob*.5);
  const paw=(x,y,a,hip)=>{g.save();g.translate(hip[0],hip[1]);g.rotate(a);g.translate(-hip[0],-hip[1]);put(sprite('li-paw',[-60,-40,130,60],()=>{part(E(0,0,46,20),l,d,'#ffe0a0',[-46,-20,94,40],{n:30});for(const k of [-8,10,28])line(`M${k} 4 q4 8 0 13`,3.4)}),0,0,0,x,y+o.bob*.5);g.restore()};
  paw(-136,-8,o.sw(0),[-160,-220]);paw(180,-10,o.sw(Math.PI),[108,-220]);
  const hx=132,hy=-372;
  put(sprite('li-mane',[-130,-640,520,530],()=>{const mc=['#5c240e','#7e3512','#a34b18','#c2661f','#d9832c'];for(let ring=0;ring<5;ring++){const r=168-ring*24;for(let i=0;i<170-ring*14;i++){const a=U(0,6.28),rr=r*U(.55,.92),x=hx-14+Math.cos(a)*rr,y=hy+12+Math.sin(a)*rr*1.05+(Math.sin(a)>0?34:0);stroke(x,y,Math.atan2(y-hy+30,x-hx-10)+U(-.25,.25),U(38,82),U(6,11),mc[Math.min(4,ring+((R()*2)|0))],1,U(.1,.34))}}}),hx,hy+60,o.head*.6,0,o.bob);
  put(sprite('li-head|'+hk(o),[-20,-520,330,300],()=>{for(const dx of [-72,86]){part(E(hx+dx,hy-92,30,32),b,d,l,[hx+dx-30,hy-124,60,64],{n:30});fill(E(hx+dx,hy-88,15,19),'#6e2c12')}
   part(P(`M${hx-78} ${hy-44} C${hx-70} ${hy-112} ${hx+74} ${hy-118} ${hx+92} ${hy-46} C${hx+102} ${hy+6} ${hx+136} ${hy+22} ${hx+128} ${hy+58} C${hx+118} ${hy+106} ${hx+62} ${hy+120} ${hx+22} ${hy+112} C${hx-46} ${hy+96} ${hx-86} ${hy+22} ${hx-78} ${hy-44} Z`),'#e6a64c',d,'#fbd58a',[hx-90,hy-115,230,240],{ang:1.6,n:420});
   fill(P(`M${hx+4} ${hy-60} C${hx+26} ${hy-30} ${hx+28} ${hy+6} ${hx+44} ${hy+32} L${hx+84} ${hy+28} C${hx+66} ${hy} ${hx+62} ${hy-36} ${hx+58} ${hy-60} Z`),'rgba(255,224,160,.75)');
   part(E(hx+50,hy+66,34,28),'#fbe4b6','#d1a468','#fff2d4',[hx+16,hy+38,68,56],{n:30});part(E(hx+102,hy+62,30,26),'#fbe4b6','#d1a468','#fff2d4',[hx+72,hy+36,60,52],{n:20});
   fill(P(`M${hx+50} ${hy+30} Q${hx+82} ${hy+18} ${hx+112} ${hy+32} Q${hx+100} ${hy+56} ${hx+82} ${hy+60} Q${hx+62} ${hy+54} ${hx+50} ${hy+30} Z`),'#4b2114');fill(E(hx+74,hy+32,12,5),'#8a5444');
   line(`M${hx+82} ${hy+60} v12`,4.2);mouth(hx+76,hy+82,o.open?30:28,o.mood,o.open);if(o.mood==='angry'&&o.open)for(const dx of [58,94])fill(P(`M${hx+dx-7} ${hy+84} h14 l-7 18 Z`),'#fff6e4');
   for(let i=0;i<4;i++){line(`M${hx+36} ${hy+62+i*7} q-46 ${-6+i*8} -92 ${-2+i*16}`,2,'#fff0cf',.9);line(`M${hx+112} ${hy+60+i*7} q34 ${-8+i*7} 62 ${-4+i*14}`,2,'#fff0cf',.9)}
   const eo={blink:o.blink,wide:o.mood==='wide',happy:o.mood==='happy',look:o.look};eye(hx-12,hy-20,26,'#b5701c',eo);eye(hx+78,hy-22,22,'#b5701c',eo);brows(hx-14,hx+80,hy-62,30,o.mood,11,'#6e2c12')}),hx,hy+60,o.head,0,o.bob)},
 fox(o){const b='#dd6a26',d='#97360f',l='#f9a052';contact(160);
  put(sprite('fx-tail',[-320,-260,250,230],()=>{part(P('M-96 -150 C-180 -240 -292 -214 -296 -118 C-298 -66 -260 -44 -232 -52 C-250 -96 -190 -112 -92 -104 Z'),b,d,l,[-298,-240,210,200],{ang:2.8,n:600});fill(P('M-296 -118 C-298 -66 -260 -44 -232 -52 C-240 -72 -240 -88 -226 -104 C-258 -96 -282 -102 -296 -118 Z'),'#fff0d6')}),-96,-130,Math.sin(o.t*2.8)*.08,0,o.bob);
  put(legSprite('fx-f1',[-66,-150,-96,-62,-76,-6,22,9],'#97360f','#3d1707','#dd6a26'),-66,-130,o.sw(Math.PI));put(legSprite('fx-f2',[46,-150,42,-60,66,-8,18,8],'#97360f','#3d1707','#dd6a26'),46,-130,o.sw(0));
  put(sprite('fx-body',[-130,-215,270,150],()=>{part(P('M-112 -140 C-112 -200 -40 -196 10 -180 C50 -170 80 -196 100 -168 C118 -120 80 -86 30 -90 C-40 -80 -106 -92 -112 -140 Z'),b,d,l,[-115,-200,235,120]);fill(P('M52 -110 C80 -100 108 -120 106 -168 C130 -130 112 -80 70 -84 Z'),'#fff0d6')}),0,0,0,0,o.bob);
  put(legSprite('fx-n1',[-80,-156,-112,-58,-84,0,32,10],b,d,l,'#3d1707'),-80,-130,o.sw(0),0,o.bob*.5);put(legSprite('fx-n2',[68,-156,82,-60,108,-2,26,9],b,d,l,'#3d1707'),68,-130,o.sw(Math.PI),0,o.bob*.5);
  put(sprite('fx-head|'+hk(o),[20,-380,290,260],()=>{for(const [a,c] of [['M74 -268 L60 -350 L126 -290 Z','M80 -278 L72 -326 L108 -290 Z'],['M128 -290 L170 -356 L180 -262 Z','M140 -290 L164 -328 L168 -274 Z']]){part(P(a),b,d,l,[55,-358,130,100],{n:30});fill(P(c),'#3d1707')}
   const h=P('M54 -236 C56 -296 134 -312 174 -276 C200 -250 224 -232 268 -214 C276 -196 252 -180 228 -180 C196 -160 140 -148 106 -160 C70 -172 52 -196 54 -236 Z');part(h,b,d,l,[52,-312,225,165],{ang:2.9});
   g.save();g.clip(h);fill(P('M50 -196 C100 -204 150 -176 190 -200 C220 -212 250 -204 280 -200 L280 -120 L50 -120 Z'),'#fff0d6');g.restore();line(h,3.2,INK,.75);fill(E(266,-207,13,11),INK);mouth(218,-190,24,o.mood,o.open);
   const eo={blink:o.blink,wide:o.mood==='wide',happy:o.mood==='happy',look:o.look};eye(132,-240,18,'#c8881c',eo);eye(192,-242,14,'#c8881c',eo);brows(132,192,-272,20,o.mood,7,'#6b2a10')}),100,-190,o.head,0,o.bob)},
 monkey(o){const b='#8a5a3c',d='#4f2f1d',l='#bd8a60';contact(100);
  put(sprite('mk-tail',[-220,-220,190,210],()=>line('M-54 -46 C-176 -26 -186 -190 -108 -194 C-64 -194 -62 -142 -98 -138',19,d)),-54,-46,Math.sin(o.t*2.2)*.1,0,o.bob);
  put(legSprite('mk-f1',[-26,-70,-52,-36,-30,-2,24,13],d,'#2f1a0e',b),-26,-60,o.sw(Math.PI));put(legSprite('mk-f2',[26,-70,44,-36,36,-2,24,13],b,d,l),26,-60,o.sw(0));
  put(sprite('mk-body',[-100,-210,200,215],()=>{part(P('M-62 -20 C-90 -110 -46 -184 14 -182 C70 -178 90 -94 66 -20 C30 4 -30 4 -62 -20 Z'),b,d,l,[-90,-185,180,185]);fill(E(20,-90,36,60,.08),'#e8bd8e')}),0,0,0,0,o.bob);
  for(const [sx,a,key] of [[-44,o.sw(0),'mk-a1'],[58,o.sw(Math.PI),'mk-a2']])put(sprite(key,[sx-50,-170,110,150],()=>{line(`M${sx} -150 Q${sx+(sx<0?-26:26)} -96 ${sx+(sx<0?-6:8)} -48`,26,d);line(`M${sx} -150 Q${sx+(sx<0?-26:26)} -96 ${sx+(sx<0?-6:8)} -48`,19,b);fill(E(sx+(sx<0?-6:8),-44,15,17),'#e0ad7c')}),sx,-150,a*.9,0,o.bob);
  put(sprite('mk-head|'+hk(o),[-100,-330,240,200],()=>{for(const x of [-60,92]){part(E(x,-232,28,32),b,d,l,[x-28,-264,56,64],{n:25});fill(E(x,-232,15,19),'#e8bd8e')}
   part(E(16,-232,74,72),b,d,l,[-58,-304,148,144],{ang:-1.6});const f=P('M22 -268 C4 -300 -44 -276 -28 -236 C-52 -186 -10 -162 30 -164 C76 -162 100 -188 78 -236 C92 -278 42 -298 22 -268 Z');fill(f,'#efc99b');line(f,3,INK,.6);
   const eo={blink:o.blink,wide:o.mood==='wide',happy:o.mood==='happy',look:o.look};eye(-2,-236,15,'#4a2a12',eo);eye(50,-238,15,'#4a2a12',eo);line('M14 -208 l4 5 M32 -209 l-3 6',4);mouth(24,-188,22,o.mood,o.open);brows(-2,50,-264,16,o.mood,6,d)}),16,-180,o.head,0,o.bob)},
 sparrow(o){const b='#a9693a',d='#62391d',l='#d79b62';const hop=o.wk?-Math.abs(Math.sin(o.p))*26:0,sh=o.shake?Math.sin(o.t*46)*4*o.shake:0;contact(90);
  g.save();g.translate(sh,-78+hop);
  put(sprite('sp-back',[-190,-40,240,140],()=>{for(let i=0;i<5;i++)stroke(-44,-6,2.75+i*.11,110-i*7,11,pick([d,'#7c4a26']),1,.06)}));
  line('M-14 44 l-10 34 m0 0 l-20 6 m20 -6 l8 14 M28 44 l-2 34 m0 0 l-18 8 m18 -8 l16 8',7,'#7a4620');
  put(sprite('sp-body',[-90,-75,180,150],()=>{part(E(0,0,76,58,-.25),b,d,l,[-80,-65,160,125],{ang:2.7,n:260});fill(E(18,14,46,38,-.25),'#f6e4c6')}));
  put(sprite('sp-wing',[-150,-55,180,130],()=>{for(let i=0;i<8;i++)stroke(-6+i*3,-22+i*5,2.75-i*.04,118-i*9,10,i%2?'#62391d':'#8a5129',1,-.12);line('M-4 -30 C-40 -34 -72 -10 -96 24',5,'#f2dab4',.8)}),-4,-20,o.shake?Math.sin(o.t*30)*.22*o.shake:o.wk?Math.sin(o.p*2)*.2:0);
  put(sprite('sp-head|'+hk(o),[-20,-160,180,160],()=>{part(E(46,-60,52,50),'#b8743f',d,l,[-6,-110,105,100],{ang:3,n:150});fill(E(60,-42,34,25,-.2),'#f8e9cd');
   if(o.open){fill(P('M90 -70 L130 -62 L90 -52 Z'),'#e79a22');fill(P('M90 -46 L122 -32 L90 -34 Z'),'#a85d12');line('M90 -70 L130 -62 L90 -52 M90 -46 L122 -32 L90 -34',3)}else{fill(P('M90 -66 L130 -52 L90 -44 Z'),'#e79a22');fill(P('M90 -52 L124 -51 L90 -40 Z'),'#a85d12');line('M90 -66 L130 -52 L90 -40',3)}
   eye(66,-66,16,'#3a1c0c',{blink:o.blink,wide:o.mood==='wide',happy:o.mood==='happy',look:o.look});line(o.mood==='sad'?'M46 -84 Q62 -96 84 -82':o.mood==='wide'?'M46 -96 Q66 -106 86 -94':'M46 -88 Q66 -96 86 -86',5,d);line('M34 -108 q-4 -22 14 -30 M50 -108 q8 -18 28 -18',5)}),40,-40,o.head);
  g.restore()}};
