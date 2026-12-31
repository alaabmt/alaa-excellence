// Motion sample: two passages of episode 1 (narration 0-5.14 s and 26.04-36.52 s) on the jointed rig.
const FL=1580,DUR=15.62;
const loc=(o,p)=>[(p[0]-o.x)/((o.k||1)*(o.dir||1)),(p[1]-o.floor)/(o.k||1)];
function walker(fn,t,k,d,S){const v=(fn(t+.03)-fn(t-.03))/.06,lag=(fn(t)-fn(t-.14))/.14,amp=clamp(Math.abs(v)/260);return {...gait(Math.abs(fn(t)-fn(-9)),k,S,amp),v:v*d/k,sway:-clamp(lag*d/k*.13,-70,70),amp}}
const noise=(t,a)=>Math.sin(t*1.7+a)*.6+Math.sin(t*2.9+a*2.3)*.4;
function shot(t,z,cx,cy,shake,fn){const s=shake||0;cam(z,cx+noise(t,1)*5+Math.sin(t*71)*s,cy+noise(t,4)*5+Math.cos(t*83)*s,fn)}
function curtains(t){for(const d of [0,1]){g.save();if(d){g.translate(1080,0);g.scale(-1,1)}const w=Math.sin(t*1.3+d)*16,v=Math.sin(t*1.9+d*2+1)*22;solid(P(`M96 390H262 C${250+w*.4} 640 ${226+w} 860 ${262+v} 1090 Q180 ${1112+w*.4} ${92+w*.3} 1090 Z`),['#7a3a48','#421c28','#a85a66'],[96,390,170,700],0);for(const x of [135,175,215])line(`M${x} 396 C${x+w*.3} 640 ${x+w*.7} 860 ${x+v*.7} 1088`,5,'rgba(0,0,0,.25)');g.restore()}line('M80 390H1000',20,'#c9952b')}
const seat=(x,k,d)=>{g.save();g.translate(x,FL);g.scale(k,k);chair(0,0,d);g.restore()};
function burst(x,y,r,a,n=9){g.save();g.globalAlpha=a;for(let i=0;i<n;i++){const q=i/n*TAU;line(`M${x+Math.cos(q)*r} ${y+Math.sin(q)*r}L${x+Math.cos(q)*r*1.45} ${y+Math.sin(q)*r*1.45}`,9,'#ffd36a')}g.restore()}
// ---- A: she hurries in with a pill, he takes it, swallows, and it turns on him
function A(t){const K=1.25,dx=u=>mix(-190,330,io(clamp((u+.25)/1.95))),D={x:dx(t),floor:FL,k:K,dir:1},F={x:840,floor:FL,k:K,dir:-1},w=walker(dx,t,K,1,58);
 const hit=t-3.12,sh=hit>0?Math.exp(-hit*5)*26:0,M=[580,1100],pilled=t<2.42;
 const swallow=[62,-528],belly=[70,-300];
 const dH=key(t,[[0,[112,-318]],[1.62,[86,-300],'e',.14],[1.78,loc(D,M),'s'],[2.62,[96,-300],'e',.4],[3.16,[78,-520],'s']]);
 const fH=key(t,[[0,[150,-262]],[1.95,loc(F,[M[0]+22,M[1]+6]),'s'],[2.46,swallow,'e',.36],[2.98,[110,-300],'e',.14],[3.14,belly,'s']]);
 const rub=t<1.95?Math.sin(t*9)*14*(1-io((t-1.4)/.4)):0;
 const z=key(t,[[0,1.02],[.2,1.16,'e',1.8],[3.1,1.27,'s']]),cx=key(t,[[0,560],[1.9,590,'e',.8],[3.1,610,'s']]),cy=key(t,[[0,1040],[1.9,1040,'e',.8],[3.1,1080,'s']]);
 shot(t,z,cx,cy,sh,()=>{place('home');curtains(t);seat(840,K,-1);
  const gul=key(t,[[2.84,0],[2.88,.09,'e',.07],[2.97,-.04,'e',.08],[3.05,0,'e',.08]]);
  const rf=rig(CAST.father,{...F,sit:1,hip:236,fF:[158,0,0],fB:[128,0,0],lean:key(t,[[0,.2],[1.1,.02,'s'],[1.95,.05,'e',.3],[2.5,-.04,'e',.3],[3.14,.2,'s']]),bob:Math.sin(t*2.6)*2,
   hF:[fH[0]+rub,fH[1]+Math.abs(rub)*.2],hB:key(t,[[0,[120,-250]],[3.16,[46,-330],'s']]),gF:key(t,[[0,.3],[1.9,0,'e',.15],[2.4,1,'e',.08],[3.0,.2,'e',.1],[3.14,.8,'s']]),gB:.4,
   tilt:key(t,[[0,.16],[1.0,-.1,'s'],[2.6,-.3,'e',.25],[3.0,0,'e',.1],[3.14,.1,'s']])+(hit>0?Math.sin(t*40)*.02:0),squash:gul,look:key(t,[[0,[-.2,1]],[.95,[1,-.4],'e',.1],[1.8,[.8,.7],'e',.15],[2.5,[.6,-.2],'e',.2],[3.14,[.9,.2],'e',.05]]),
   lid:hit>0?0:Math.max(blinkAt(t,.9),key(t,[[2.55,0],[2.65,1,'e',.12],[3.0,0,'e',.08]])),wide:key(t,[[0,0],[3.12,1,'s']]),brow:key(t,[[0,[-.9,.7]],[1.1,[.2,.2],'s'],[3.12,[-1,.9],'s']]),smile:key(t,[[0,-.8],[1.15,1,'s'],[3.12,-1,'e',.08]]),mouth:key(t,[[2.35,0],[2.5,.9,'e',.12],[2.86,0,'e',.06],[3.12,.9,'s']]),sweat:hit>.3,
   prop:()=>{if(!pilled&&t<2.86)pill(34,-4,.62)}});
  if(hit>0){glow(rf.hF[0],rf.hF[1],150+Math.sin(t*16)*30,'rgba(255,50,40,.75)')}
  rig(CAST.daughter,{...D,fF:w.fF,fB:w.fB,bob:w.bob,sway:w.sway+(hit>0?-Math.exp(-hit*3)*40:0),lean:.05+w.amp*.1+key(t,[[1.7,0],[1.85,.06,'s'],[2.6,0,'e',.3],[3.14,-.26,'s']]),
   hF:[dH[0]+w.swing*10,dH[1]+w.bob],hB:key(t,[[0,[20-w.swing*80,-250-Math.abs(w.swing)*24]],[3.2,[56,-505],'s']]),gF:key(t,[[0,1],[2.4,0,'e',.1]]),tilt:-.02+Math.sin(t*3)*.02+w.swing*.03,look:key(t,[[0,[.8,.1]],[1.7,[.9,.6],'e',.15],[2.5,[1,-.1],'e',.2]]),lid:hit>0?0:blinkAt(t,2.2),wide:key(t,[[0,0],[3.2,1,'s']]),brow:key(t,[[0,[-.1,.7]],[3.2,[-1,.9],'s']]),smile:key(t,[[0,.9],[3.16,-.6,'e',.1]]),mouth:key(t,[[.5,0],[.6,.5,'e',.1],[1.2,0,'e',.1],[3.2,.8,'s']]),prop:()=>{if(pilled)pill(36,-4,.62)}});
 });
 if(hit>0){red(.12+.12*Math.abs(Math.sin(t*7)));if(hit<.09){g.fillStyle='rgba(255,235,220,.75)';g.fillRect(0,0,W,H)}}}
// ---- B: a week later the knee gives way
function B(t){const K=1.3,u=t,fx=v=>v<1.55?mix(120,500,clamp(v/1.55)):500+30*io((v-1.55)/.4),w=walker(fx,t,K,1,54),pain=t-1.62,p2=t-2.95,limp=t<1.6?Math.max(0,Math.sin(fx(t)/(K*4*54)*TAU))*.16:0;
 const F={x:fx(t),floor:FL,k:K,dir:1};
 shot(t,key(t,[[0,1.05],[1.62,1.32,'s']]),key(t,[[0,420],[.1,560,'e',1.5]]),key(t,[[0,1040],[1.62,1160,'s']]),(pain>0?Math.exp(-pain*7)*18:0)+(p2>0?Math.exp(-p2*7)*12:0),()=>{place('home');curtains(t+5);seat(880,K,-1);
  const dip=key(t,[[0,0],[1.62,74,'s'],[2.3,26,'e',.5],[2.95,96,'s']]),knee=[92,-150+dip*.35];
  rig(CAST.father,{...F,fF:t<1.6?w.fF:key(t,[[1.6,[w.fF[0],0,0]],[1.61,[64,0,0],'e',.12]]),fB:t<1.6?w.fB:[-46,0,0],hip:292-dip,bob:w.bob+limp*60+(pain>0?Math.sin(t*34)*2:0),lean:.1+limp+key(t,[[1.6,0],[1.62,.46,'s'],[2.3,.2,'e',.5],[2.95,.42,'s']]),
   hF:t<1.62?[40+w.swing*70,-250]:key(t,[[1.62,[60,-250]],[1.66,knee,'s']]),hB:t<1.62?[20-w.swing*70,-250]:key(t,[[1.62,[20,-250]],[2.2,loc({...F,x:530},[752,FL-236*K]),'s']]),gF:key(t,[[0,.3],[1.7,.7,'e',.1]]),gB:key(t,[[0,.3],[2.3,.8,'e',.1]]),
   tilt:limp*.6+key(t,[[1.6,0],[1.64,-.22,'s'],[2.4,.05,'e',.4],[2.95,-.25,'s']]),look:key(t,[[0,[.6,.2]],[1.75,[.3,1],'e',.1],[2.3,[1,.3],'e',.2]]),lid:Math.max(blinkAt(t,1),key(t,[[1.6,0],[1.63,1,'e',.05],[2.05,.25,'e',.2],[2.95,1,'e',.06],[3.5,.35,'e',.2]])),brow:key(t,[[0,[-.4,.3]],[1.62,[.9,-.9],'s'],[2.2,[-1,1],'e',.3]]),smile:key(t,[[0,-.3],[1.62,-1,'e',.08]]),mouth:key(t,[[0,0],[1.62,1,'s'],[2.15,.15,'e',.2],[2.95,.9,'s'],[3.5,.2,'e',.3]]),sweat:pain>.4});
  if(pain>0){const kx=F.x+100*K,ky=FL-(150-dip*.3)*K,q=(pain%.62)/.62;glow(kx,ky,120+Math.sin(t*15)*26,'rgba(255,60,40,.7)');burst(kx,ky,66+q*56,(1-q)*.95)}});
 tag('بعد أسبوع',330,ph(t,.1,.45)*(1-ph(t,1.3,1.55)),'#fffaf0',78)}
// ---- C: insert, the pill falls into the palm and the fingers close on it
function palm(x,y,k,a,close,d=1){g.save();g.translate(x,y);g.scale(k*d,k);g.rotate(a);limb([[-70,6],[-260,50],[-520,130]],78,120,CAST.father.coat);limb([[-10,0],[-90,10]],62,66,SKIN);
 [[-30,-6],[-10,2],[12,8],[32,12]].forEach(([q,z],i)=>{const c=close*1.9,b=[58,q*.8],m=[b[0]+44*Math.cos(c*.45),b[1]+z-44*Math.sin(c*.45)],e=[m[0]+38*Math.cos(c),m[1]-38*Math.sin(c)];limb(curve(b,m,e),27,22,SKIN)});
 solid(E(20,4,62,42),SKIN,[-42,-38,124,84]);fill(E(26,-6,38,18),'rgba(120,60,30,.18)');limb([[-14,-26],[14-close*4,-60+close*18],[42,-66+close*34]],27,21,SKIN);g.restore()}
function bottle(x,y,a,k,cap){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);solid(P('M-74 -40 Q-74 -66 -48 -70 V-104 H48 V-70 Q74 -66 74 -40 V150 Q74 166 58 166 H-58 Q-74 166 -74 150 Z'),['#e8a35a','#a5622a','#ffd09a'],[-74,-104,148,270]);fill(P('M-74 -10h148v112h-148Z'),'#f6f2ea');fill(P('M-74 -10h148v26h-148Z'),'#3f6fc0');g.font='800 34px Tajawal';g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1a2030';g.fillText('إيبوبروفين',0,60);fill(E(0,-104,48,10),'#5a2f12');g.restore()}
function C(t){const L=[[.95,-26],[1.32,26]];shot(t,mix(1.02,1.1,io(t/2.6)),540,1000,0,()=>{cached('soft-home',()=>{g.filter='blur(16px)';g.drawImage(CACHE.get('place-home'),-60,-100,1200,2130);g.filter='none'});dim(.18);glow(620,1100,560,'rgba(255,180,90,.28)');
 const a=key(t,[[0,.5],[.45,2.35,'s']])+(t>.7&&t<1.5?Math.sin(t*38)*.07:0),bx=key(t,[[0,180],[.02,420,'e',.45]]),by=key(t,[[0,560],[.02,720,'e',.45]])+(t>.7&&t<1.5?Math.sin(t*38)*16:0),dip=L.reduce((s,[q])=>s+(t>q+.3?Math.exp(-(t-q-.3)*9)*Math.sin((t-q-.3)*26)*20:0),0),px=600,py=1260+dip+key(t,[[0,160],[.1,0,'s']]);
 bottle(bx,by,a,1.5);limb(curve([-60,420],[170,by-190],[bx-60,by-30]),96,76,CAST.daughter.coat);solid(E(bx-34,by-14,56,52),SKIN,[bx-90,by-66,112,104]);for(const q of [-40,-8,24,54])limb([[bx-20,by+q],[bx+70,by+q-10]],34,29,SKIN);
 const close=key(t,[[0,0],[1.95,1,'e',.4]]);const items=()=>{for(const [q,o] of L){const u=(t-q)/.3;if(u<0)continue;const sx=bx+118,sy=by+118,ex=px-18+o,ey=py-34;if(u<1){g.save();g.translate(mix(sx,ex,u),mix(sy,ey,u*u));g.rotate(u*7);pill(0,0,1.15);g.restore()}else{const b=Math.max(0,Math.sin(Math.min(1,(t-q-.3)/.24)*Math.PI))*46;g.save();g.translate(ex,ey-b);g.rotate(7+b*.02);pill(0,0,1.15);g.restore()}}};
 palm(px,py,1.75,-.08,close,-1);if(close<.75)items();if(close>.3){g.save();g.globalAlpha=1;palm(px,py,1.75,-.08,close,-1);g.restore()}})}
// ---- D: night. The mother runs in, sees him, and screams
function D(t){const K=1.12,mx=v=>v<1.05?mix(1330,600,Math.sin(clamp(v/1.05)*Math.PI/2)):600,w=walker(mx,t,K,-1,72),see=t-1.05,cry=t-1.5,dx=v=>mix(1460,935,Math.sin(clamp((v-2.35)/.75)*Math.PI/2)),w2=walker(dx,t,1.15,-1,72),seen2=t-3.0,face=t<1.42?-1:1;
 const sh=(see>0?Math.exp(-see*6)*14:0)+(cry>0?Math.exp(-cry*4)*18:0)+(t>2.8?Math.exp(-(t-2.8)*4)*26:0);
 shot(t,key(t,[[0,1.02],[1.05,1.1,'s'],[2.3,1.02,'e',.4],[2.82,1.09,'s']]),key(t,[[0,540],[1.05,500,'e',.4],[2.4,545,'e',.4]]),key(t,[[0,1130],[2.82,1090,'e',.3]]),sh,()=>{place('home');curtains(t*1.6+2);dim(.5);
  g.save();g.globalAlpha=io(t/.35)*.9;g.fillStyle=lg(1080,0,180,0,['rgba(255,190,100,.75)','rgba(255,170,80,.15)','rgba(255,170,80,0)']);g.fill(P('M1080 600L200 1500L330 1920H1080Z'));g.restore();
  const weak=key(t,[[0,[96,-420]],[.75,[120,-330],'e',.25],[1.0,[60,-280],'s']]);bed({mood:'sad',hand:[weak[0]+Math.sin(t*28)*3,weak[1]+Math.cos(t*31)*4],hand2:[46,-300],tilt:Math.sin(t*(t<1?7:2))*(t<1?.13:.04)});glow(430,1310,110+Math.sin(t*9)*18,'rgba(255,40,40,.45)');
  const tw=clamp(Math.abs(t-1.42)/.1),turn=face<0?mix(.1,1,tw):mix(.1,1,tw),ks=K;
  rig(CAST.mother,{x:mx(t),floor:1660,k:ks,dir:face,turn,fF:t<1.05?w.fF:[key(t,[[1.05,60],[1.4,22,'e',.2]]),0,0],fB:t<1.05?w.fB:[-34,0,0],bob:w.bob+(cry>0?Math.sin(t*22)*2:0),hip:key(t,[[1.0,292],[1.05,262,'s'],[1.4,290,'s']]),sway:(t<1.05?w.sway:key(t,[[1.05,-60],[1.06,46,'s'],[1.45,0,'s']])),
   lean:t<1.05?.2:key(t,[[1.05,.2],[1.06,-.24,'s'],[1.5,.14,'s'],[2.75,.24,'s']]),hF:t<1.05?[60+w.swing*80,-330-w.swing*50]:key(t,[[1.05,[90,-330]],[1.1,[92,-560],'s'],[1.55,[168,-560],'s'],[2.8,[150,-420],'s']]),hB:t<1.05?[40-w.swing*80,-330+w.swing*50]:key(t,[[1.05,[40,-330]],[1.12,[-40,-590],'s'],[1.55,[-96,-540],'s'],[2.8,[-120,-430],'s']]),gF:t<1.05?.9:.05,gB:t<1.05?.9:.05,
   tilt:t<1.05?-.05:key(t,[[1.05,0],[1.1,-.12,'s'],[1.55,-.08,'s']])+(cry>0?Math.sin(t*17)*.03:0),look:key(t,[[0,[.8,.4]],[1.5,[1,-.2],'e',.1]]),wide:key(t,[[0,.3],[1.08,1.1,'s']]),brow:key(t,[[0,[-.6,.5]],[1.08,[-1.1,1],'s']]),smile:-.5,mouth:cry>0?(t<2.5||t>2.8?.55+.45*Math.abs(Math.sin(t*10)):.4):key(t,[[0,.2],[1.08,.9,'s']]),stretch:cry>0?.03*Math.sin(t*9):0});
  if(t>2.3)rig(CAST.daughter,{x:dx(t),floor:1720,k:1.15,dir:-1,fF:seen2<0?w2.fF:[50,0,0],fB:seen2<0?w2.fB:[-34,0,0],bob:w2.bob,hip:key(t,[[2.95,292],[3.0,266,'s']]),sway:seen2<0?w2.sway:key(t,[[3,-50],[3.01,30,'s'],[3.3,0,'s']]),lean:key(t,[[2.9,.2],[3.0,-.2,'s']]),hF:key(t,[[2.9,[60+w2.swing*80,-330]],[3.05,[84,-520],'s']]),hB:key(t,[[2.9,[40-w2.swing*80,-330]],[3.05,[64,-500],'s']]),gF:.3,gB:.3,look:[.9,.5],wide:key(t,[[2.9,.2],[3.0,1.1,'s']]),brow:[-1,.9],smile:-.5,mouth:key(t,[[2.9,.1],[3.0,.9,'s']])})});
 red(t>2.8?.1+.1*Math.abs(Math.sin(t*8)):.04);if(t>2.8)tag('أبوكِ ينزف!',330,ph(t,2.82,3.05),'#ff9a7a',120)}
const CUT=[[0,A,0],[5.14,B,0],[9.24,C,0],[11.9,D,0]];
function motion(t){g.setTransform(1,0,0,1,0,0);window.T=t;if(!CACHE.has('place-home'))place('home');let c=CUT[0];for(const q of CUT)if(t>=q[0])c=q;g.save();c[1](t-c[0]);g.restore();g.setTransform(1,0,0,1,0,0);const q=g.createRadialGradient(540,1000,480,540,1000,1300);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=q;g.fillRect(0,0,W,H);brandBar(1)}
