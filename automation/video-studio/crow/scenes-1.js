// First 13.2 s, cut and timed to the narration words. Each shot: [start,end,draw(t),camera(t)->{z,x,y},scene]
const B=BIRDS;
function layers(name,seed,cam,t,mid,o={}){
 const put=(par,fn)=>{g.save();const z=1+(cam.z-1)*par+(par-1)*.03;const x=lerp(540,cam.x,par),y=lerp(960,cam.y,par);
  g.translate(540+(cam.sx||0)*par,960+(cam.sy||0)*par);g.scale(z,z);g.translate(-clamp(x,540/z,1080-540/z),-clamp(y,960/z,1920-960/z));fn();g.restore()};
 put(.45,()=>backdrop(name,seed));put(1,mid);
 if(o.fg!==false)put(1.5,()=>g.drawImage(foreground(o.fgPal||name,seed),-120,-120,W+240,H+240));
}
const cam=(z,x,y,sx=0,sy=0)=>({z,x,y,sx,sy});
const SHOTS=[
// A. "في كل مرة كان أحدهم يؤذي" : the crow hops along happily, a jay dives and knocks him (hit at 1.55)
[0,1.95,t=>{const shake=boing(t,1.55,48,9)*26;
 layers('autumn',2,cam(kf(t,[[0,1.02],[1.5,1.16],[1.62,1.26,outQ],[1.95,1.24]]),540,1300,shake,shake*.6),t,()=>{
  fall(t,16,'leaf');
  const hop=(a,b)=>t>a&&t<b?Math.sin((t-a)/(b-a)*Math.PI):0;
  const h=hop(.2,.58)+hop(.72,1.1);
  const x=kf(t,[[0,230],[.2,230],[.58,330],[.72,330],[1.1,430],[1.55,440],[1.75,330,outQ],[1.95,310]]);
  const sq=boing(t,.58,26,9)+boing(t,1.1,26,9);
  const anticip=kf(t,[[.05,0],[.2,1],[.3,0],[.6,0],[.72,1],[.82,0]]);
  const hurt=t>1.55;
  rbird({x,y:1600,s:1.55,t,lift:h*90+(hurt?Math.sin(clamp((t-1.55)/.3)*Math.PI)*70:0),
   crouch:anticip*.8+sq*.7,sx:1+sq*.14+(hurt?boing(t,1.55,30,6)*.2:0),sy:1-sq*.14-(hurt?boing(t,1.55,30,6)*.2:0),
   lean:hurt?kf(t,[[1.55,0],[1.66,-.5,outQ],[1.95,-.2]]):h*.08,
   wing:hurt?mix(FOLD,{a:-1.0,b:-.25,c:-.4,spread:1},kf(t,[[1.55,0],[1.64,1,back],[1.95,.3]])):mix(FOLD,{a:-.5,b:-.2,c:0,spread:.35},h),both:hurt,
   hy:-sq*26+(hurt?boing(t,1.58,22,6)*40:0),hr:hurt?-.35*Math.exp(-(t-1.55)*3):Math.sin(t*5)*.06,
   lid:hurt?1:0,brow:hurt?-1:0,beak:hurt?.9:kf(t,[[0,.15],[.4,.35],[.8,.1]]),tail:boing(t,.58,18,5)*.3+boing(t,1.55,18,4)*.6,hit:1.55,wide:false});
  // the attacker
  if(t>.95){const u=t-.95,ax=kf(t,[[.95,1250],[1.55,560,inQ],[1.95,-60,outQ]]),ay=kf(t,[[.95,640],[1.55,1330,inQ],[1.95,800,outQ]]);
   rbird({x:ax,y:ay,s:1.0,t,c:B.jay,flip:true,lift:40,noShadow:true,wing:flap(t,24),both:true,brow:1,beak:.6,lean:kf(t,[[.95,.5],[1.55,.25],[1.8,-.4]])})}
  if(t>1.55&&t<1.72){g.save();g.translate(520,1260);for(let i=0;i<9;i++){g.rotate(TAU/9);path(`M0 ${70+(t-1.55)*500} L0 ${150+(t-1.55)*700}`,null,'#fff6da',12)}g.restore()}
  loose(440,1330,t,1.56,10);dust(380,1605,t,.58);dust(470,1605,t,1.1);
 })}],
// B. "الغراب" : close on the face, the hurt lands
[1.95,2.75,t=>{const u=t-1.95;layers('autumn',5,cam(lerp(1,1.1,ease(u/.8)),540,1000),t,()=>{
  rbird({x:250,y:1900,s:3.3,t,lid:kf(t,[[1.95,1],[2.12,1],[2.3,.15,back],[2.75,.35]]),brow:kf(t,[[1.95,-.3],[2.3,-1]]),
   look:[kf(t,[[2.3,.9],[2.55,-.3]]),kf(t,[[2.3,-.2],[2.6,.8]])],hr:kf(t,[[1.95,-.18],[2.25,.02],[2.75,.14]]),hy:kf(t,[[2.3,0],[2.75,34]]),beak:kf(t,[[2.0,.3],[2.3,0]]),tear:(t-2.35)/.9,noShadow:true});
  fall(t,8,'leaf')},{fg:false})}],
// C. "كان يجمع حجراً" : sees the stone, rears back, pecks, hoists it (stone word 3.34)
[2.75,4.45,t=>{const contact=3.22;layers('autumn',2,cam(kf(t,[[2.75,1.2],[3.3,1.3],[4.45,1.14]]),480,1330,0,boing(t,contact,40,10)*14),t,()=>{
  fall(t,14,'leaf');basket(830,1600,1.15,0);
  const holding=t>=contact;if(!holding)stone(625,1568,1.25,0);
  const strain=boing(t,3.45,20,4);
  rbird({x:350,y:1600,s:1.6,t,
   lean:kf(t,[[2.75,0],[3.0,-.22],[3.22,.52,inQ],[3.34,.52],[3.72,-.12,back],[4.45,-.04]]),
   crouch:kf(t,[[2.75,.1],[3.0,-.35],[3.22,.9,inQ],[3.36,1],[3.75,-.15,back],[4.1,.1]]),
   hx:kf(t,[[2.75,0],[3.0,-22],[3.22,34,inQ],[3.34,34],[3.7,-6,back]]),
   hy:kf(t,[[2.75,30],[3.0,-44],[3.22,118,inQ],[3.34,122],[3.72,-18,back],[4.0,10],[4.45,0]])+strain*26,
   hr:kf(t,[[2.75,.2],[3.0,-.2],[3.22,.55,inQ],[3.72,-.16,back],[4.45,0]]),
   sx:1+boing(t,contact,28,9)*.09,sy:1-boing(t,contact,28,9)*.09,tail:-kf(t,[[3.0,0],[3.22,.45],[3.8,-.1],[4.1,0]]),
   wing:mix(FOLD,{a:-.6,b:-.35,c:-.2,spread:.55},kf(t,[[3.3,0],[3.55,1,back],[4.0,0]])),both:t>3.3&&t<4,
   look:[.7,.7],brow:-.6,squint:t>3.4&&t<3.8?1:0,hold:holding?'stone':null,beak:holding?.38:kf(t,[[3.0,0],[3.18,.9]]),hit:contact});
  dust(625,1600,t,contact);
 })}],
// D. "كان الحجر الأول" : the stone drops into the basket and bounces
[4.45,5.45,t=>{const hit=4.86;layers('autumn',11,cam(kf(t,[[4.45,1.12],[5.45,1.26]]),540,1380,0,boing(t,hit,42,9)*24),t,()=>{
  const s=2.3,y=t<hit?lerp(520,1330,inQ((t-4.45)/(hit-4.45))):1330-Math.abs(Math.sin((t-hit)*11))*150*Math.exp(-(t-hit)*5);
  const q=boing(t,hit,26,8)*.1;
  g.save();g.translate(540,1620);g.scale(1+q,1-q);g.translate(-540,-1620);
  basket(540,1620,s,0);
  g.save();g.translate(540,y);g.rotate(t<hit?(t-4.45)*6:boing(t,hit,14,4)*.5+2.4);stone(0,0,1.9,0);g.restore();
  // basket front rim is redrawn so the stone sits inside
  if(t>hit){g.save();g.beginPath();g.rect(0,1345,W,600);g.clip();basket(540,1620,s,0,{noShadow:true});g.restore()}
  g.restore();dust(540,1340,t,hit);sparkle(t,540,1300,t>hit?260*clamp((t-hit)*3):0,t>hit&&t<5.3?10:0);fall(t,10,'leaf')})}],
// E. "لصديق أطعمه يوماً" : robin flares in, lands, offers a berry
[5.45,7.5,t=>{const land=5.98;layers('winter',4,cam(kf(t,[[5.45,1.02],[7.5,1.2]]),kf(t,[[5.45,620],[7.5,500]]),1250,0,boing(t,land,36,10)*10),t,()=>{
  branch(1440,-80,1160,'#4d3428',true);const sag=boing(t,land,17,4)*22;
  const shiver=noise1(t*14,3)*5*(t<6.9?1:0);
  rbird({x:300+shiver,y:1425+sag,s:1.2,t,crouch:.35,puff:1.2,brow:kf(t,[[6,-1],[6.9,-.2]]),
   lid:kf(t,[[5.45,.7],[5.9,.7],[6.05,0,back],[7.5,0]]),wide:t>6.05&&t<6.5,look:[.9,kf(t,[[5.45,.6],[5.9,-.6],[6.3,.2]])],
   hr:kf(t,[[5.45,.22],[6.1,-.12,back],[6.9,-.05],[7.1,.2],[7.5,.16]]),hy:kf(t,[[5.45,40],[6.1,-8,back],[7.1,22]]),hx:kf(t,[[6.8,0],[7.15,26]]),
   beak:kf(t,[[6.9,0],[7.15,.7],[7.35,.2]]),squint:t>7.2?1:0});
  const flying=t<land,u=clamp((t-5.45)/(land-5.45));
  const rx=flying?lerp(1220,810,outQ(u)):810,ry=flying?lerp(880,1425,ease(u)):1425+sag;
  const sq=boing(t,land,24,8);
  rbird({x:rx,y:ry,s:1.15,t,c:B.robin,flip:true,seed:2,lift:flying?30*(1-u):0,noShadow:flying,
   wing:flying?mix(flap(t,22),{a:-1.3,b:.1,c:.2,spread:1},clamp((u-.65)*3)):mix({a:-1.1,b:-.2,c:-.1,spread:1},FOLD,back(clamp((t-land)/.4))),both:t<land+.25,
   lean:flying?-.45*u:kf(t,[[land,-.45],[6.3,.06,back],[6.55,0],[6.85,.22],[7.2,.22],[7.5,.05]]),
   crouch:sq*1.1,sx:1+sq*.12,sy:1-sq*.12,tail:flying?-.3:boing(t,land,19,5)*.6,tailSpread:flying?.45:.18,
   hx:kf(t,[[6.5,0],[6.65,-20],[6.95,44,back],[7.3,44],[7.5,10]]),hr:kf(t,[[6.3,0],[6.55,-.15],[6.95,.2,back],[7.5,0]]),
   beak:t<7.18?.4:.1,hold:t<7.18?'berry':null,lid:t>7.25?1:0,brow:0,blush:true});
  dust(810,1430,t,land);fall(t,70,'snow');
 })}],
// F. "حين كان يتضور جوعاً" : close-up, he takes the berry, gulps, revives (~8.55)
[7.5,9.45,t=>{const gone=8.25;layers('winter',9,cam(kf(t,[[7.5,1.04],[8.5,1.12],[8.62,1.2,outQ],[9.45,1.16]]),540,1100),t,()=>{
  branch(1560,-80,1160,'#4d3428',true);
  const sh=noise1(t*16,1)*7*(t<8.4?1:0),joy=t>8.55;
  rbird({x:370+sh,y:1545-(joy?Math.abs(Math.sin((t-8.55)*9))*34*Math.exp(-(t-8.55)*2.5):0),s:2.35,t,
   hold:t<gone?'berry':null,gulp:(t-gone)/.34,
   hy:kf(t,[[7.5,36],[7.75,44],[7.95,-62,back],[8.25,-70],[8.45,6,back],[9.45,-10]]),
   hr:kf(t,[[7.5,.16],[7.95,-.58,back],[8.25,-.62],[8.5,.06,back],[9.45,-.06]]),
   beak:kf(t,[[7.5,.3],[7.95,.6],[8.15,.95],[8.32,.05],[8.6,0],[8.75,.4],[9.1,.1]]),
   lid:joy?0:t>7.9&&t<8.5?1:.4,brow:joy?0:-.9,squint:joy?1:0,puff:kf(t,[[7.5,0],[8.5,0],[8.8,1.6,back],[9.45,1.1]]),
   tail:boing(t,8.55,18,4)*.5,wing:mix(FOLD,{a:-.8,b:-.3,c:-.3,spread:.85},kf(t,[[8.5,0],[8.75,1,back],[9.15,0]])),both:t>8.5&&t<9.1,
   sx:1+boing(t,8.55,24,7)*.07,sy:1-boing(t,8.55,24,7)*.07,look:[.5,0]});
  if(joy)sparkle(t,560,900,330,9);fall(t,60,'snow');
 },{fg:false})}],
// G. "لكنه اختفى" : the friend looks away, crouches, and takes off
[9.45,10.95,t=>{const off=10.02;layers('storm',5,cam(kf(t,[[9.45,1.14],[10.0,1.18],[10.95,1.0]]),kf(t,[[9.45,640],[10.95,540]]),1200,0,boing(t,off,40,8)*14),t,()=>{
  branch(1440,-80,900,'#3d2a24');const sag=boing(t,off,19,4)*26;
  rbird({x:290,y:1425+sag,s:1.3,t,look:[.9,kf(t,[[10,0],[10.6,-1]])],brow:kf(t,[[9.7,0],[10.2,-1]]),wide:t>10.05,
   hr:kf(t,[[9.45,0],[10.0,.02],[10.3,-.3,back],[10.95,-.36]]),hx:kf(t,[[10,0],[10.4,24]]),beak:t>10.15?.5:0});
  const fly=t>off,u=clamp((t-off)/.93);
  rbird({x:fly?lerp(700,1280,inQ(u)*.6+u*.4):700,y:fly?lerp(1425,560,outQ(u)):1425+sag,s:lerp(1.15,.6,u),t,c:B.robin,seed:2,
   flip:t<9.68,lift:fly?20:0,noShadow:fly,
   crouch:kf(t,[[9.7,0],[9.98,1.2,ease],[10.08,-.4,outQ],[10.3,0]]),
   sx:kf(t,[[9.62,1],[9.68,.6],[9.76,1],[9.98,1.14],[10.1,.88],[10.4,1]]),sy:kf(t,[[9.7,1],[9.98,.85],[10.1,1.16],[10.4,1]]),
   wing:fly?flap(t-off+.1,21):mix(FOLD,{a:-1.4,b:-.2,c:-.3,spread:1},kf(t,[[9.82,0],[10.02,1,back]])),both:t>9.85,
   lean:fly?-.35:kf(t,[[9.7,0],[9.98,.3]]),tailSpread:fly?.45:.18,brow:0,hr:kf(t,[[9.45,.12],[9.6,0]]),lid:t<9.62?.5:0});
  loose(700,1330,t,off,6,'#a9704a',7);fall(t,150,'rain');
 },{fgPal:'storm'})}],
// H. "عندما احتاج الغراب إلى مساعدته" : gale hits, he loses footing, reaches with a wing, slumps
[10.95,13.2,t=>{const gust=11.4,u=t-10.95;const flashA=Math.max(0,.6-Math.abs(t-11.42)*7);
 layers('storm',27,cam(kf(t,[[10.95,1.3],[12.0,1.18],[13.2,1.42]]),kf(t,[[10.95,520],[13.2,470]]),1270,boing(t,gust,38,5)*22,0),t,()=>{
  const sway=noise1(t*4.2,2)*(t<12.2?26:8)+boing(t,gust,13,2.2)*44;
  branch(1470+sway,-80,900,'#3d2a24');
  const reach=kf(t,[[11.55,0],[11.85,1,back],[12.3,.9],[12.7,0,ease]]);
  rbird({x:400+kf(t,[[11.4,0],[11.55,-90,outQ],[12.0,-40]]),y:1455+sway,s:1.55,t:t,
   lean:kf(t,[[10.95,.04],[11.4,.04],[11.55,-.42,outQ],[11.9,.2,back],[12.4,.06],[13.2,.16]])+noise1(t*9,5)*.03*(t<12.3?1:0),
   crouch:kf(t,[[11.4,.2],[11.55,.9],[11.85,-.2,back],[12.6,.3],[13.2,.85]]),
   wing:reach>0?mix(FOLD,{a:-2.5+noise1(t*11,1)*.2,b:.2,c:.35,spread:1},reach):mix(FOLD,flap(t,26,.9),kf(t,[[11.38,0],[11.48,1],[11.7,0]])),both:t>11.4&&t<12.4,
   hr:kf(t,[[11.55,0],[11.85,-.28,back],[12.4,-.2],[12.9,.34,ease]]),hx:30*reach,hy:kf(t,[[12.4,0],[13.0,56]]),
   beak:t>11.75&&t<12.3?.35+Math.abs(Math.sin(t*17))*.5:0,wide:t>11.4&&t<12.3,brow:-1,look:[.8,kf(t,[[11.8,-.6],[12.8,1]])],
   lid:kf(t,[[12.55,0],[13.0,1]]),tail:noise1(t*8,3)*.3+boing(t,gust,16,3)*.7,tailSpread:.4,tear:(t-12.6)/.8,hit:gust});
  loose(380,1300+sway,t,11.45,7);fall(t,260,'rain');
  g.save();g.globalAlpha=.3;for(let i=0;i<7;i++){const y=600+i*170+Math.sin(i*7)*60,x=1300-((t*1900+i*430)%1900);path(`M${x} ${y} q120 -30 300 0`,null,'#dfe6ff',6)}g.restore();
 },{fgPal:'storm'});
 if(flashA>0){g.fillStyle=`rgba(225,232,255,${flashA})`;g.fillRect(0,0,W,H)}}],
];
