// "The rabbit and the well": dark inked storybook, word-by-word Arabic captions. Loaded after engine.js.
const INK='#0e0c12';
const back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const boing=(t,t0,f=22,d=7)=>t<t0?0:Math.sin((t-t0)*f)*Math.exp(-(t-t0)*d);
const n1=(t,s=0)=>Math.sin(t*1.7+s)*.5+Math.sin(t*3.1+s*2.3)*.3+Math.sin(t*5.3+s*3.7)*.2;
function kf(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const e=K[i][2]||ease;return lerp(K[i-1][1],K[i][1],e((t-K[i-1][0])/(K[i][0]-K[i-1][0])))}return K[K.length-1][1]}

// Draw a character as parts: every outline first, then every fill, so joints merge into one inked silhouette.
function P2(d){return new Path2D(d)}
function E(x,y,rx,ry,rot=0){const p=new Path2D();p.ellipse(x,y,rx,ry,rot,0,TAU);return p}
function inkParts(parts,lw=12){g.lineJoin='round';g.lineCap='round';g.strokeStyle=INK;
 for(const p of parts){if(p.w){g.lineWidth=p.w+lw;g.stroke(p.p)}else{g.lineWidth=lw;g.stroke(p.p)}}
 for(const p of parts){if(p.w){g.lineWidth=p.w;g.strokeStyle=p.c;g.stroke(p.p)}else{g.fillStyle=p.c;g.fill(p.p)}}}
function hatch(x,y,rx,ry,n,len,col,seed,ang=1.2,lw=2.5){const r=rng(seed);g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';g.beginPath();
 for(let i=0;i<n;i++){const a=r()*TAU,d=Math.sqrt(r()),px=x+Math.cos(a)*rx*d,py=y+Math.sin(a)*ry*d,an=ang+(r()-.5)*.5;g.moveTo(px,py);g.lineTo(px+Math.cos(an)*len,py+Math.sin(an)*len)}g.stroke()}

// ---------- cached backgrounds ----------
const cache={};
function cached(key,fn){if(!cache[key]){const c=document.createElement('canvas');c.width=W+240;c.height=H+240;const old=g;g=c.getContext('2d');g.translate(120,120);fn();g=old;cache[key]=c}g.drawImage(cache[key],-120,-120)}
function stoneBlock(q,col,r){const p=new Path2D();q.forEach((v,i)=>i?p.lineTo(v[0],v[1]):p.moveTo(v[0],v[1]));p.closePath();g.fillStyle=col;g.fill(p);g.strokeStyle=INK;g.lineWidth=4+r()*3;g.stroke(p);
 const cx=(q[0][0]+q[2][0])/2,cy=(q[0][1]+q[2][1])/2,w=Math.abs(q[1][0]-q[0][0])*.4+6,h=Math.abs(q[3][1]-q[0][1])*.35+4;
 hatch(cx,cy+h*.4,w,h*.6,14,14,'rgba(8,8,12,.55)',(cx*7+cy)|0||3,.9,2);hatch(cx-w*.2,cy-h*.4,w*.7,h*.3,6,12,'rgba(210,220,235,.22)',(cx+cy*5)|0||5,.1,2)}
/* looking up a shaft: rings of stones converging on the opening at (ox,oy) radius R */
function shaft(ox,oy,R,sky){cached('shaft'+ox+oy+R+sky,()=>{const r=rng(17);g.fillStyle='#07070b';g.fillRect(-120,-120,W+240,H+240);
 const N=17;for(let k=N;k>=0;k--){const s=Math.pow(1.17,k),rad=R*s,next=R*Math.pow(1.17,k+1),cy=oy+(s-1)*R*.95,cy2=oy+(Math.pow(1.17,k+1)-1)*R*.95,m=22;
  for(let i=0;i<m;i++){const a=(i+(k%2)*.5)/m*TAU,b=(i+1+(k%2)*.5)/m*TAU;if(rad>2300)continue;
   const q=[[ox+Math.cos(a)*rad,cy+Math.sin(a)*rad],[ox+Math.cos(b)*rad,cy+Math.sin(b)*rad],[ox+Math.cos(b)*next,cy2+Math.sin(b)*next],[ox+Math.cos(a)*next,cy2+Math.sin(a)*next]];
   const light=clamp(1-k/13),v=18+light*96+r()*18;stoneBlock(q,`rgb(${v*.86|0},${v*.93|0},${v*1.04|0})`,r);
   if(r()<.09)hatch(q[0][0],q[0][1]+14,26,20,40,9,'rgba(96,128,72,.75)',i*31+k+1,1.5,3)}}
 const G=rg(ox,oy,R,sky==='night'?[[0,'#3d4f7a'],[1,'#141c38']]:sky==='grey'?[[0,'#f4f7fa'],[.7,'#c3ced8'],[1,'#8c9aa8']]:[[0,'#ffffff'],[.6,'#dbe8f2'],[1,'#9fb4c6']]);ell(ox,oy,R,R,G);
 g.lineWidth=14;g.strokeStyle=INK;g.beginPath();g.arc(ox,oy,R,0,TAU);g.stroke();
 if(sky==='night'){const q=rng(5);for(let i=0;i<60;i++)ell(ox+(q()-.5)*R*1.5,oy+(q()-.5)*R*1.5,2+q()*2,2+q()*2,'#eef2ff')}})}
/* flat stone wall of the well seen from inside */
function wall(tone=1){cached('wall'+tone,()=>{const r=rng(29);g.fillStyle='#0b0b10';g.fillRect(-120,-120,W+240,H+240);
 let y=-130,row=0;while(y<H+130){const h=86+r()*44;let x=-160-(row%2)*80;while(x<W+160){const w=130+r()*120,dx=(x+w/2-540)/640,v=(62-Math.abs(dx)*46+r()*16)*tone,bend=dx*dx*40;
   stoneBlock([[x+6,y+bend+r()*8],[x+w-6,y+bend+r()*8],[x+w-8,y+h+bend-8],[x+8,y+h+bend-8]],`rgb(${v*.86|0},${v*.95|0},${v*1.1|0})`,r);
   if(r()<.1)hatch(x+w*.4,y+bend+8,w*.3,14,50,10,'rgba(96,128,72,.7)',(x*3+y)|0||7,1.5,3);x+=w}y+=h;row++}
 g.fillStyle=lg(0,0,W,0,[[0,'rgba(0,0,6,.85)'],[.3,'rgba(0,0,6,0)'],[.7,'rgba(0,0,6,0)'],[1,'rgba(0,0,6,.85)']]);g.fillRect(-120,-120,W+240,H+240)})}
function beam(x0,w0,x1,w1,y1,a){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const k=1-i*.2;g.beginPath();g.moveTo(x0-w0*k,-80);g.lineTo(x0+w0*k,-80);g.lineTo(x1+w1*k,y1);g.lineTo(x1-w1*k,y1);g.fillStyle=lg(0,0,0,y1,[[0,`rgba(170,200,230,${a*.3})`],[1,'rgba(170,200,230,0)']]);g.fill()}g.restore()}
function water(y,t,a=1){g.save();g.globalAlpha=a;g.beginPath();g.moveTo(-140,H+200);for(let x=-140;x<=W+140;x+=36)g.lineTo(x,y+Math.sin(x/95+t*2.2)*9+Math.sin(x/41-t*3.3)*4);g.lineTo(W+140,H+200);
 g.fillStyle=lg(0,y,0,y+520,[[0,'rgba(62,92,118,.8)'],[.3,'rgba(28,48,70,.93)'],[1,'rgba(6,10,20,.98)']]);g.fill();g.lineWidth=6;g.strokeStyle='rgba(205,228,245,.75)';g.stroke();
 g.lineWidth=4;for(let i=0;i<5;i++){const k=(t*.55+i*.2)%1;g.strokeStyle=`rgba(190,220,240,${(1-k)*.45})`;g.beginPath();g.ellipse(540,y+80,190+k*380,26+k*62,0,0,TAU);g.stroke()}g.restore()}
function mist(t,y,a=.3){g.save();for(let i=0;i<9;i++){const x=((i*170+t*30*(i%2?1:-1))%1300+1300)%1300-110;ell(x,y+Math.sin(t+i)*20,230,90,rg(x,y+Math.sin(t+i)*20,230,[[0,`rgba(190,205,222,${a})`],[1,'rgba(190,205,222,0)']]))}g.restore()}
function snowfall(t,n,a=.8){const r=rng(8);for(let i=0;i<n;i++){const x=r()*1150-35+Math.sin(t+i)*26,y=((r()*2000+t*(90+r()*120))%2000)-40,s=2+r()*5;ell(x,y,s,s,`rgba(235,242,250,${a*(.4+r()*.6)})`)}}
function drips(t,n=16){const r=rng(61);for(let i=0;i<n;i++){const x=60+r()*960,sp=700+r()*500,y=((r()*2100+t*sp)%2100)-60;path(`M${x} ${y} l0 ${26+r()*26}`,null,'rgba(190,215,240,.5)',4)}}

// ---------- rabbit: (x,y)=seat. o: s, t, arms 'down'|'up'|'hug'|'hurt'|'fall', eyes 'open'|'wide'|'closed'|'sad', mouth 0..1, ear -0..1 droop, look, tear, hurt ----------
const FUR='#b9bcc4',FUR2='#8f939e',BELLY='#e4e5e8',PINK='#c98d92';
function rabbit(x,y,s,o={}){const t=o.t||0,sh=(o.shiver||0)*n1(t*19,1)*6,br=n1(t*2,3)*4,droop=o.ear??.2,up=o.arms==='up',fall=o.arms==='fall';
 at(x+sh,y,s,()=>{
  const ear=(sx,dr,w)=>{g.save();g.translate(sx*62,-372+br);g.rotate(sx*(.16+dr*1.55)+n1(t*3,sx+2)*.04);
   const p=P2('M-34 14 C-72 -90 -60 -238 -4 -262 C48 -246 62 -100 36 14 Z');inkParts([{p,c:FUR}]);path('M-14 -10 C-36 -100 -30 -198 -2 -226 C26 -200 32 -90 18 -10 Z',PINK);hatch(0,-130,24,90,22,18,'rgba(60,40,50,.3)',sx+9,1.55,2);g.restore()};
  ear(-1,o.earL??droop,1);ear(1,o.earR??droop*.5,1);
  const parts=[];
  // legs / feet
  if(fall){const f=n1(t*13,4)*30;parts.push({p:P2(`M-70 -60 Q-160 ${-10+f} -170 ${70+f}`),c:FUR,w:70},{p:P2(`M70 -60 Q180 ${-70-f} 205 ${-10-f}`),c:FUR,w:70},{p:E(-180,86+f,58,36,.9),c:BELLY},{p:E(214,4-f,58,36,-.9),c:BELLY})}
  else parts.push({p:E(-118,-42,92,66,-.4),c:FUR2},{p:E(118,-42,92,66,.4),c:FUR2},{p:E(-150,14,96,36,.12),c:BELLY},{p:E(o.hurt?186:150,o.hurt?-2:14,96,36,o.hurt?-.55:-.12),c:BELLY});
  parts.push({p:P2(`M-105 -30 C-128 -170 -80 -262 0 -266 C80 -262 128 -170 105 -30 C60 30 -60 30 -105 -30 Z`),c:FUR});
  inkParts(parts);
  ell(0,-108+br,58,94,BELLY);hatch(0,-100,66,100,60,16,'rgba(70,72,86,.35)',3,1.65,2);hatch(-86,-130,30,90,28,18,'rgba(30,30,44,.45)',4,1.9);hatch(86,-130,30,90,28,18,'rgba(30,30,44,.45)',5,1.2);
  if(o.hurt){ell(150,-40,30,22,'rgba(150,40,52,.75)',-.5);path('M130 -52 l18 16 m-4 -28 l8 22 m22 -12 l-14 20',null,'#5c101c',6)}
  // head
  g.save();g.translate(0,-305+br+(o.dy||0));g.rotate(o.tilt||0);
  inkParts([{p:P2('M-112 -12 C-118 -110 -60 -140 0 -140 C60 -140 118 -110 112 -12 C142 20 112 62 74 70 C44 108 -44 108 -74 70 C-112 62 -142 20 -112 -12 Z'),c:FUR}]);
  ell(-32,44,44,34,BELLY);ell(32,44,44,34,BELLY);hatch(0,-96,80,34,30,16,'rgba(40,40,56,.4)',11,1.55);hatch(-92,24,24,40,16,20,'rgba(40,40,56,.45)',12,2.6);hatch(92,24,24,40,16,20,'rgba(40,40,56,.45)',13,.5);
  const lk=o.look||[0,-1],ey=o.eyes||'open',blink=((t+.4)%3.3)<.1;
  for(const sx of [-1,1]){const ex=sx*50;
   if(ey==='closed'||blink){path(`M${ex-30} -20 Q${ex} 4 ${ex+30} -20`,null,INK,9)}
   else{const rr=ey==='wide'?38:33;ell(ex,-24,rr+5,rr+9,INK);ell(ex,-24,rr,rr+4,'#f6f4ef');const ix=ex+lk[0]*9,iy=-24+lk[1]*11;ell(ix,iy,rr*.66,rr*.72,'#5a3a2a');ell(ix,iy,rr*.4,rr*.44,INK);ell(ix-9,iy-11,9,10,'#fff');ell(ix+9,iy+9,4,4,'#fff')}
   if(ey==='sad'||ey==='wide'||ey==='closed')path(`M${ex-sx*-36} ${-62} L${ex-sx*30} ${-84}`,null,INK,10)}
  path('M-16 26 Q0 16 16 26 L0 44 Z',PINK,INK,5);
  const m=o.mouth||0;if(m>.08){ell(0,66+m*10,22+m*10,8+m*24,INK);ell(0,74+m*22,13,m*10,'#a85a60');path('M-10 56 l0 14 l10 0 l0 -14 m0 14 l10 0 l0 -14',null,'#f6f4ef',5)}else path('M0 44 L0 58 M0 58 Q-20 74 -34 60 M0 58 Q20 74 34 60',null,INK,6);
  for(const sx of [-1,1])for(let i=0;i<3;i++)path(`M${sx*54} ${34+i*12} q${sx*50} ${-10+i*8} ${sx*104} ${-8+i*18}`,null,'rgba(240,240,245,.65)',3);
  if(o.tear>0)for(const sx of [-1,1]){const ty=10+((o.tear*.9+(sx>0?.4:0))%1)*90;path(`M${sx*66} ${ty} q14 22 0 30 q-14 -8 0 -30`,'#cfe9ff',INK,3)}
  g.restore();
  // arms
  const arm=(sx)=>{let d,hx,hy;
   if(up){const w=n1(t*9,sx)*26;d=`M${sx*78} -210 Q${sx*178} ${-300} ${sx*(150)+w} ${-480}`;hx=sx*150+w;hy=-492}
   else if(o.arms==='hug'){d=`M${sx*92} -200 Q${sx*130} -90 ${-sx*42} ${-138+sx*24}`;hx=-sx*48;hy=-140+sx*24}
   else if(o.arms==='hurt'){const tx=sx>0?140:96;d=`M${sx*88} -196 Q${sx*150} -110 ${tx} -52`;hx=tx;hy=-48}
   else if(fall){const w=n1(t*15,sx*2)*40;d=`M${sx*88} -200 Q${sx*190} -250 ${sx*200+w} -350`;hx=sx*200+w;hy=-362}
   else{d=`M${sx*86} -198 Q${sx*104} -100 ${sx*44} -46`;hx=sx*40;hy=-36}
   inkParts([{p:P2(d),c:FUR,w:48},{p:E(hx,hy,36,32),c:BELLY}]);if(up||fall){ell(hx,hy+8,13,10,PINK);for(let i=-1;i<2;i++)ell(hx+i*17,hy-14,7,8,PINK)}else path(`M${hx-10} ${hy+8} v18 M${hx+10} ${hy+8} v18`,null,INK,4)};
  arm(-1);arm(1);
 })}

// ---------- bear: (x,y)=chest base. o: t, pose 'rim'|'self'|'wave'|'rope'|'hold', mouth, mood 'calm'|'proud'|'sad'|'wide' ----------
const B1='#3b2a22',B2='#56402f',B3='#9a7a5c';
function bear(x,y,s,o={}){const t=o.t||0,br=n1(t*1.5,7)*6,m=o.mouth||0,mood=o.mood||'calm';
 at(x,y,s,()=>{
  inkParts([{p:P2('M-230 60 C-260 -150 -170 -300 0 -300 C170 -300 260 -150 230 60 Z'),c:B1}],14);
  ell(0,-70,120,130,B2);hatch(0,-130,200,150,230,30,'rgba(10,6,6,.55)',21,1.65,3);hatch(-60,-200,110,80,60,26,'rgba(170,135,105,.35)',22,1.9,3);
  g.save();g.translate((o.hx||0),-330+br+(o.hy||0));g.rotate(o.tilt||0);
  inkParts([{p:E(-112,-96,48,48),c:B1},{p:E(112,-96,48,48),c:B1},{p:P2('M-150 0 C-156 -100 -80 -138 0 -138 C80 -138 156 -100 150 0 C146 90 80 138 0 138 C-80 138 -146 90 -150 0 Z'),c:B1}],14);
  ell(-112,-96,22,22,B3);ell(112,-96,22,22,B3);hatch(0,-30,140,100,170,24,'rgba(10,6,6,.5)',23,1.55,3);hatch(-50,-70,80,40,30,22,'rgba(180,145,112,.4)',24,1.9,3);
  ell(0,58,80,66,B3);hatch(0,70,70,50,40,14,'rgba(60,40,30,.45)',25,1.5,2);
  const blink=((t+1.3)%3.7)<.11;
  for(const sx of [-1,1]){if(blink||mood==='proud')path(`M${sx*58-20} -26 Q${sx*58} ${mood==='proud'?-46:-10} ${sx*58+20} -26`,null,INK,9);else{const rr=mood==='wide'?21:16;ell(sx*58,-24,rr+4,rr+4,INK);ell(sx*58,-24,rr,rr,'#f1e6d4');ell(sx*58+(o.lx||0)*6,-20+(o.ly??.6)*7,rr*.62,rr*.62,'#1c0f0a');ell(sx*58-5,-29,4,4,'#fff')}
   path(`M${sx*92} ${mood==='sad'?-44:-66} L${sx*30} ${mood==='sad'?-72:mood==='wide'?-72:-56}`,null,INK,13)}
  inkParts([{p:P2('M-32 30 Q0 14 32 30 Q24 62 0 66 Q-24 62 -32 30 Z'),c:'#17100e'}],6);ell(-10,32,10,6,'rgba(255,255,255,.35)');
  if(m>.08){ell(0,98+m*8,30+m*8,8+m*24,INK);ell(0,104+m*20,18,m*11,'#8a3b3f');path('M-24 86 l8 14 l8 -13 M8 87 l8 13 l8 -14',null,'#efe6d8',6)}else path(mood==='sad'?'M-34 108 Q0 82 34 108':'M-36 92 Q0 116 36 92',null,INK,7);
  g.restore();
  const paw=(px,py)=>{inkParts([{p:E(px,py,64,56),c:B1}],14);for(let i=-1;i<2;i++)path(`M${px+i*26} ${py+34} q${i*4} 22 ${i*2} 34`,null,'#d8c8a8',9)};
  const arm=(d,px,py)=>{inkParts([{p:P2(d),c:B1,w:104}],14);paw(px,py)};
  const w=n1(t*6,9)*22;
  if(o.pose==='self'){arm('M-190 -170 Q-330 -20 -250 40',-240,40);arm(`M190 -180 Q300 -40 ${60+w*.4} ${-100+w*.3}`,48+w*.4,-102+w*.3)}
  else if(o.pose==='wave'){arm('M-190 -170 Q-320 -10 -230 50',-220,52);arm(`M190 -190 Q330 -260 ${250+w} -430`,250+w,-446)}
  else if(o.pose==='flex'){arm(`M-190 -180 Q-390 -180 ${-300} ${-400+w*.4}`,-298,-412+w*.4);arm(`M190 -180 Q390 -180 300 ${-400-w*.4}`,298,-412-w*.4)}
  else if(o.pose==='hold'){arm('M-190 -170 Q-280 40 -96 40',-82,44);arm('M190 -170 Q280 40 96 40',82,44)}
  else{arm('M-195 -160 Q-290 -10 -170 66',-160,70);arm('M195 -160 Q290 -10 170 66',160,70)}
 })}
function rope(x0,y0,x1,y1,sway=0){const d=`M${x0} ${y0} Q${(x0+x1)/2+sway} ${(y0+y1)/2} ${x1} ${y1}`;path(d,null,INK,30);path(d,null,'#a8854c',18);g.setLineDash([8,16]);path(d,null,'#5d4524',18);g.setLineDash([])}
function coil(x,y,s=1){for(let i=0;i<5;i++){g.lineWidth=20*s;g.strokeStyle=INK;g.beginPath();g.ellipse(x,y+i*12*s,(92-i*4)*s,40*s,.1,0,TAU);g.stroke();g.lineWidth=11*s;g.strokeStyle='#a8854c';g.stroke()}}

// ---------- forest with the well mouth ----------
function forest(){cached('forest',()=>{const r=rng(43);g.fillStyle=lg(0,-120,0,1100,[[0,'#2c3a44'],[.55,'#8a7a5e'],[1,'#e8c890']]);g.fillRect(-120,-120,W+240,H+240);glow(820,620,620,'#ffd890',.7);
 for(let d=0;d<3;d++){const col=['#6d6a55','#474a3a','#23291f'][d];for(let i=0;i<13-d*3;i++){const x=r()*1300-110,w=14+d*18+r()*16,base=950+d*110;g.fillStyle=col;g.fillRect(x,-120,w,base+120);
   if(d>0)hatch(x+w/2,500,w/2,520,90,30,'rgba(0,0,0,.45)',i*7+d+1,1.57,3);for(let j=0;j<5;j++){const by=r()*700;path(`M${x} ${by} q${-60-r()*60} ${-30} ${-110-r()*70} ${-90}`,null,col,6+d*3)}}}
 g.fillStyle=lg(0,1000,0,2040,[[0,'#6c6038'],[.35,'#3c3a22'],[1,'#14150d']]);g.fillRect(-120,1010,W+240,1100);
 path('M470 1010 C560 1150 300 1300 420 2040 L760 2040 C640 1400 700 1150 540 1010 Z','#8a7248');
 for(let i=0;i<2600;i++){const x=r()*1300-110,y=1020+r()*1000,l=8+(y-1000)/34;path(`M${x} ${y} q${(r()-.5)*12} ${-l*.6} ${(r()-.5)*20} ${-l}`,null,['#2c3318','#59612c','#8d8a40','#1b200f'][i%4],3)}
 for(let i=0;i<26;i++){const x=r()*1200-60,y=1150+r()*800,s=14+r()*40;inkParts([{p:E(x,y,s*1.4,s*.8,r()*.4),c:'#6d6b62'}],7);hatch(x,y+s*.2,s,s*.5,16,10,'rgba(0,0,0,.45)',i+2,.9,2)}})}
function wellRing(cx,cy,rx,ry,front){ // stone rim; call with front=false (back half + hole) then front=true
 const r=rng(71),m=18;
 if(!front){ell(cx,cy,rx,ry,'#05060a');g.save();g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,TAU);g.clip();for(let k=0;k<5;k++)for(let i=0;i<14;i++){const a=Math.PI+(i+(k%2)*.5)*Math.PI/13,v=70-k*14;
   const q=[[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry+k*66],[cx+Math.cos(a+.24)*rx,cy+Math.sin(a+.24)*ry+k*66],[cx+Math.cos(a+.24)*rx,cy+Math.sin(a+.24)*ry+k*66+62],[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry+k*66+62]];stoneBlock(q,`rgb(${v*.9|0},${v|0},${v*1.1|0})`,r)}g.restore()}
 for(let i=0;i<m;i++){const a=i/m*TAU,b=(i+1)/m*TAU,isF=Math.sin((a+b)/2)>0;if(isF!==front)continue;const o=1.24,v=112+r()*40;
  const top=[[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry],[cx+Math.cos(b)*rx,cy+Math.sin(b)*ry],[cx+Math.cos(b)*rx*o,cy+Math.sin(b)*ry*o-22],[cx+Math.cos(a)*rx*o,cy+Math.sin(a)*ry*o-22]];
  if(front)stoneBlock([top[3],top[2],[top[2][0],top[2][1]+210],[top[3][0],top[3][1]+210]],`rgb(${v*.5|0},${v*.52|0},${v*.5|0})`,r);
  stoneBlock(top,`rgb(${v|0},${v*1.02|0},${v*.97|0})`,r);if(r()<.45)hatch(top[3][0],top[3][1]+8,34,18,36,9,'rgba(104,132,62,.85)',i+40,1.5,3)}}

// ---------- mannequin people ----------
function man(o){const c=o.c||'#d7d8dc',J=o.j,W_=o.w||50,line=(a)=>{const p=new Path2D();a.forEach((v,i)=>i?p.lineTo(v[0],v[1]):p.moveTo(v[0],v[1]));return p};
 const t=o.t||0,br=n1(t*1.8,o.seed||0)*4,S=J.sh,Hp=J.hip,Hd=[J.head[0],J.head[1]+br];
 g.save();shadow((J.footL[0]+J.footR[0])/2,Math.max(J.footL[1],J.footR[1])+14,170,36);g.restore();
 const parts=(side)=>[{p:line([Hp,J['knee'+side],J['foot'+side]]),c,w:W_},{p:E(J['foot'+side][0]+(o.dir||1)*24,J['foot'+side][1]+6,46,22),c},{p:line([S,J['elb'+side],J['hand'+side]]),c,w:W_*.74},{p:E(J['hand'+side][0],J['hand'+side][1],25,25),c}];
 inkParts(parts('L'),11);
 inkParts([{p:line([S,[(S[0]+Hp[0])/2+(o.bend||0),(S[1]+Hp[1])/2],Hp]),c,w:W_*1.75},{p:line([S,Hd]),c,w:W_*.6}],11);
 inkParts(parts('R'),11);
 const R=o.r||100;inkParts([{p:E(Hd[0],Hd[1],R,R),c}],12);
 g.save();g.beginPath();g.arc(Hd[0],Hd[1],R,0,TAU);g.clip();ell(Hd[0]-R*.55,Hd[1]+R*.45,R*1.1,R*1.1,'rgba(40,40,60,.16)');hatch(Hd[0]-R*.6,Hd[1]+R*.55,R*.6,R*.45,34,18,'rgba(30,26,44,.32)',(o.seed||1)+50,2.3);g.restore();
 const f=o.face||1,fx=Hd[0]+f*(o.turn??34),fy=Hd[1]+(o.nod||0),m=o.mood||'calm',blink=((t+(o.seed||0)*.7)%3.1)<.1;
 for(const sx of [-1,1]){const ex=fx+sx*32;if(blink||m==='closed'||m==='soft')path(`M${ex-15} ${fy+2} q15 ${m==='soft'?-13:12} 30 0`,null,INK,7);else{ell(ex,fy+2,9,13,INK);ell(ex-3,fy-3,3,3,'#fff')}
  path(`M${ex-sx*18} ${fy-(m==='sad'||m==='closed'?38:m==='talk'?38:30)} L${ex+sx*16} ${fy-(m==='sad'||m==='closed'?20:m==='talk'?42:30)}`,null,INK,7)}
 if(o.mouth>.08)ell(fx,fy+46,14+o.mouth*5,6+o.mouth*15,INK);else path(m==='sad'||m==='closed'?`M${fx-20} ${fy+52} q20 -17 40 0`:m==='soft'?`M${fx-22} ${fy+40} q22 24 44 0`:`M${fx-15} ${fy+46} q15 4 30 0`,null,INK,7);
 if(o.tear>0){const ty=fy+20+((o.tear*.9)%1)*60;path(`M${fx-36} ${ty} q12 18 0 26 q-12 -8 0 -26`,'#bfe2ff',INK,3)}}
// sitting on a rock, facing dir (+1 right)
function sitting(x,y,dir,o={}){const t=o.t||0,lean=o.lean||0,d=dir,hip=[x,y-200],sh=[x+d*(20+lean),y-440+Math.abs(lean)*.4],head=[x+d*(34+lean*1.5),y-590+Math.abs(lean)*.7+(o.hd||0)];
 const P=(a)=>a&&[x+d*a[0],y+a[1]];
 man({t,c:o.c,seed:o.seed,mood:o.mood,mouth:o.mouth,tear:o.tear,face:d,nod:o.nod,dir:d,bend:-d*24,
  j:{sh,hip,head,kneeL:[x+d*150,y-206],footL:[x+d*140,y-10],kneeR:[x+d*178,y-190],footR:[x+d*196,y+4],
   elbL:P(o.elbL)||[x+d*78,y-308],handL:P(o.handL)||[x+d*140,y-226],elbR:P(o.elbR)||[x+d*110,y-296],handR:P(o.handR)||[x+d*168,y-214]}})}
function standing(x,y,o={}){const t=o.t||0,d=o.dir||1,w=o.walk||0,p=t*(o.pace||7),lean=o.lean||0,bob=w?-Math.abs(Math.cos(p))*14:0;
 const hip=[x,y-290+bob],sh=[x+lean,y-520+bob+Math.abs(lean)*.3],head=[x+lean*1.45,y-680+bob+Math.abs(lean)*.7];
 const leg=(i)=>{const a=w?Math.sin(p+i*Math.PI)*.45*w:(i?.06:-.06),b=w?-Math.max(0,Math.cos(p+i*Math.PI))*.8:0,k=[x+d*Math.sin(a)*150,hip[1]+Math.cos(a)*150];return[k,[k[0]+d*Math.sin(a+b)*140,k[1]+Math.cos(a+b)*140]]};
 const[kl,fl]=leg(0),[kr,fr]=leg(1),sw=w?Math.sin(p)*60:n1(t*1.3,x)*6,P=a=>a&&[x+a[0],y+a[1]];
 man({t,c:o.c,seed:o.seed,mood:o.mood,mouth:o.mouth,tear:o.tear,face:d,turn:o.turn,nod:o.nod,dir:d,bend:o.bend,
  j:{sh,hip,head,kneeL:kl,footL:fl,kneeR:kr,footR:fr,elbL:P(o.elbL)||[sh[0]-70-sw*.4,sh[1]+130],handL:P(o.handL)||[sh[0]-74-sw,sh[1]+250],elbR:P(o.elbR)||[sh[0]+70+sw*.4,sh[1]+130],handR:P(o.handR)||[sh[0]+74+sw,sh[1]+250]}})}
function hills(warm){cached('hills'+warm,()=>{const r=rng(83);g.fillStyle=lg(0,-120,0,1100,warm?[[0,'#2b3550'],[.6,'#a0706a'],[1,'#e2a878']]:[[0,'#20242e'],[.6,'#4a5262'],[1,'#8c94a0']]);g.fillRect(-120,-120,W+240,H+240);
 for(let i=0;i<60;i++){const x=r()*1300-110,y=r()*620-80;ell(x,y,90+r()*200,20+r()*50,`rgba(${warm?'90,70,100':'16,18,28'},${.12+r()*.2})`)}
 [['#7b8494',830,70],['#59606e',960,90],['#3b3f49',1100,60]].forEach(([c,base,amp],k)=>{g.beginPath();g.moveTo(-140,2100);for(let x=-140;x<=1220;x+=30)g.lineTo(x,base+Math.sin(x/160+k*2)*amp+Math.sin(x/63+k)*amp*.25);g.lineTo(1220,2100);g.fillStyle=c;g.fill();g.lineWidth=4;g.strokeStyle='rgba(10,10,16,.5)';g.stroke();hatch(540,base+110,620,90,260,20,'rgba(10,10,18,.28)',k+90,1.1,2)});
 g.fillStyle=lg(0,1180,0,2040,[[0,'#5a5048'],[1,'#1c1816']]);g.fillRect(-120,1190,W+240,900);hatch(540,1600,660,420,1400,22,'rgba(8,6,6,.35)',93,.15,3);
 for(let i=0;i<60;i++){const x=r()*1250-85,y=1210+r()*780,h=20+r()*70;for(let j=0;j<6;j++)path(`M${x} ${y} q${(j-3)*8} ${-h*.6} ${(j-3)*17} ${-h*(.6+r()*.5)}`,null,'#14110f',4)}})}
function rock(x,y,s=1){at(x,y,s,()=>{inkParts([{p:P2('M-130 10 L-112 -150 L-30 -196 L96 -176 L136 -70 L118 14 Z'),c:'#5d554e'}],12);hatch(20,-70,100,80,80,24,'rgba(0,0,0,.45)',(x|0)+3,.9,3);path('M-112 -150 L-20 -140 L96 -176 M-20 -140 L-6 6',null,INK,6)})}
function office(){cached('office',()=>{const r=rng(97);g.fillStyle=lg(0,0,0,1300,[[0,'#8d8f92'],[1,'#b9ab97']]);g.fillRect(-120,-120,W+240,H+240);
 for(let i=0;i<4;i++){const x=-60+i*300;g.fillStyle=lg(0,80,0,820,[[0,'#cfe0ea'],[1,'#f2e8d4']]);g.fillRect(x,70,250,760);for(let b=0;b<7;b++){const h=120+r()*330,bx=x+b*36;g.fillStyle='#8da2b4';g.fillRect(bx,830-h,34,h)}g.lineWidth=16;g.strokeStyle=INK;g.strokeRect(x,70,250,760);g.beginPath();g.moveTo(x+125,70);g.lineTo(x+125,830);g.stroke()}
 g.fillStyle='#6a5b4c';g.fillRect(-120,1180,W+240,940);for(let i=0;i<16;i++)path(`M${-120} ${1190+i*i*4} L1200 ${1190+i*i*4}`,null,'rgba(20,12,8,.35)',4);
 for(const px of [40,1010]){inkParts([{p:P2(`M${px-70} 1180 L${px+70} 1180 L${px+50} 1330 L${px-50} 1330 Z`),c:'#7a5240'}],12);for(let i=0;i<26;i++){const a=-Math.PI*r(),l=90+r()*190;inkParts([{p:E(px+Math.cos(a)*l*.6,1160+Math.sin(a)*l,62,22,a),c:['#48603c','#5d7a47','#33482c'][i%3]}],7)}}})}
function table(x,y){inkParts([{p:P2(`M${x-120} ${y} L${x-135} ${y+320}`),c:'#4a3428',w:30},{p:P2(`M${x+120} ${y} L${x+135} ${y+320}`),c:'#4a3428',w:30},{p:P2(`M${x-170} ${y-30} L${x+170} ${y-30} L${x+185} ${y+10} L${x-185} ${y+10} Z`),c:'#8a6248'}],12);
 inkParts([{p:P2(`M${x-52} ${y-92} h46 v58 h-46 Z`),c:'#3f5866'},{p:P2(`M${x+22} ${y-84} h40 v50 h-40 Z`),c:'#a8a49a'}],8)}
function bubble(x,y,rx,ry,tx,ty,a=1){g.save();g.globalAlpha=a;const p=E(x,y,rx,ry),q=P2(`M${x-40} ${y+ry-20} L${tx} ${ty} L${x+40} ${y+ry-20} Z`);inkParts([{p:q,c:'#f3efe4'},{p,c:'#f3efe4'}],14);g.restore()}
function boulder(x,y,s){at(x,y,s,()=>{inkParts([{p:P2('M-100 20 L-112 -52 L-56 -108 L40 -112 L108 -50 L96 40 L20 78 L-62 68 Z'),c:'#3b3740'}],14);hatch(10,0,80,70,90,24,'rgba(0,0,0,.5)',31,.9,3);path('M-56 -108 L-20 -40 L108 -50 M-20 -40 L-30 68',null,'rgba(150,140,160,.45)',6)})}
