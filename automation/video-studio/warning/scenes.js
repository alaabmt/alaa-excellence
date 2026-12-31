// «آخر تحذير»: shots timed to the narration (102.1 s). Loaded after engine.js, rabbit/art.js, warning/art.js.
const SHOTS=[];const shot=(a,b,fn)=>SHOTS.push([a,b,fn]);
// camera: zoom around (cx,cy) with shake
function cam(z,cx,cy,sh,fn,rot=0){g.save();const hw=540/z,hh=960/z,x=clamp(cx,hw,1080-hw),y=clamp(cy,hh,1920-hh);g.translate(540+(sh||0),960+(sh||0)*.6);g.rotate(rot);g.scale(z,z);g.translate(-x,-y);fn();g.restore()}
const flash=(a,c='255,255,255')=>{if(a>0){g.fillStyle=`rgba(${c},${clamp(a)})`;g.fillRect(-100,-100,1280,2120)}};
const dark=a=>{if(a>0){g.fillStyle=`rgba(3,4,10,${clamp(a)})`;g.fillRect(-100,-100,1280,2120)}};
const talk=(t,a,b)=>t>a&&t<b?Math.abs(Math.sin(t*13))*.7+.15:0;
const land=(k,c)=>{sky(k);woods(k,c||1130);meadow(k)};
const vign=(a=.9,y=960)=>{g.fillStyle=rg(540,y,1150,[[0,'rgba(0,0,0,0)'],[.45,'rgba(0,0,0,0)'],[1,`rgba(2,3,10,${a})`]]);g.fillRect(-100,-100,1280,2120)};
const sparrowRock=(x,y,o)=>{rock(x,y,1);sparrow(x,y-196,.85,o)};

// hook: the whole forest drowned
function drowned(t){sky('storm');flood(1010,t);treetop(150,1060,1.1,'#2f4a3a',3);treetop(930,990,.9,'#274034',5);treetop(560,900,.6,'#22382e',9);flood(1190,t*1.2,.92);treetop(980,1420,1.25,'#35543e',11);treetop(80,1560,1.4,'#2f4a3a',13)}
shot(0,2.4,t=>{cam(kf(t,[[0,1.45],[2.4,1.0]]),540,1100,boing(t,.05,38,3)*14,()=>{drowned(t);rain(t,190,.55)});flash(.8-t*3,'200,225,255')});
shot(2.4,5.55,t=>{cam(kf(t,[[2.4,1.0],[5.55,1.5]]),540,1230,0,()=>{drowned(t);perch(540,1400+Math.sin(t*2)*12,500);sparrow(520,1385+Math.sin(t*2)*12,1.15,{t,mood:t>4?'wide':'sad',shiver:1,tear:t-3});rain(t,170,.5)});vign(.9,1200)});
// a week ago
shot(5.55,8.3,t=>{const u=ph(t,5.6,8);cam(kf(t,[[5.55,1.12],[8.3,1.0]]),540,1000,0,()=>{land('day',960);dam(.0,t);meadow('day',1430);
 sparrow(lerp(-160,560,u),lerp(600,1420,u*u)+(u<1?Math.sin(t*9)*24:0),.9,{t,fly:u<.97,mood:'calm'})});flash(1-(t-5.55)*2.2)});
shot(8.3,10.34,t=>{const c=lerp(0,.34,ph(t,8.5,9.6));cam(kf(t,[[8.3,1.2],[9.1,1.75],[10.34,1.9]]),600,1000,boing(t,8.55,50,6)*20,()=>{land('day',960);dam(c,t);
 sparrow(430,1200,.55,{t,fly:true,mood:'wide',dir:1})});vign(.7)});
// flies to the lion
shot(10.34,12.38,t=>{const u=ph(t,10.34,12.2);cam(kf(t,[[10.34,1.0],[12.38,1.12]]),600,1200,0,()=>{land('day');rock(800,1640,2.1);lion(800,1310,.8,{t,mood:'calm'});
 sparrow(lerp(-180,270,u),lerp(820,1250,u)+Math.sin(t*10)*30*(1-u),.8,{t,fly:true,mood:'wide',shiver:1})})});
shot(12.38,14.8,t=>{const b=back(ph(t,12.9,13.5));cam(kf(t,[[12.38,1.1],[14.8,1.2]]),480,1180,0,()=>{land('day');rock(800,1640,2.1);lion(800,1310,.8,{t,mood:'calm'});rock(270,1650,1.4);sparrow(270,1372,.9,{t,mood:'wide',mouth:talk(t,12.4,14.4),shiver:.6});
 if(b>0){g.save();g.translate(430,860);g.scale(b,b);g.translate(-430,-720);bubble(430,720,300,200,320,960);g.save();g.beginPath();g.ellipse(430,720,270,172,0,0,TAU);g.clip();at(430,720,.5,()=>{g.translate(-540,-1100);sky('day');dam(1,t,860,1400);flood(lerp(1500,1180,ph(t,13.4,14.6)),t)});g.restore();g.restore()}})});
// the roar
shot(14.8,16.6,t=>{cam(kf(t,[[14.8,1.0],[15.3,1.3,outQ_],[16.6,1.38]]),560,1000,boing(t,15.25,34,3)*16,()=>{land('dusk');lion(560,1700,1.45,{t,mood:'angry',mouth:t>15.2?.55+.45*Math.abs(Math.sin(t*11)):0,tilt:n1(t*14)*.03})});vign(.85)});
shot(16.6,18.88,t=>{const k=ph(t,16.7,17.3);cam(kf(t,[[16.6,1.05],[18.88,1.0]]),540,1100,boing(t,16.7,44,3)*40,()=>{land('dusk');lion(790,1640,1.05,{t,mood:'angry',mouth:.7+.3*Math.abs(Math.sin(t*12)),tilt:-.1});
 for(let i=0;i<4;i++){const q=(t*1.8+i/4)%1;g.strokeStyle=`rgba(255,238,200,${(1-q)*.8})`;g.lineWidth=16;g.beginPath();g.arc(700,1190,150+q*520,Math.PI*.72,Math.PI*1.28);g.stroke()}
 sparrow(lerp(330,150,k),1560-Math.sin(k*Math.PI)*90,.8,{t,mood:'wide',shiver:2,rot:-.35*k*(1-ph(t,18,18.6))})});flash(.4-(t-16.7)*2,'200,40,30');vign(.8)});
// everyone laughs; something breaks
shot(18.88,21.0,t=>{cam(kf(t,[[18.88,1.0],[21,1.1]]),540,1200,0,()=>{land('dusk');fox(190,1560,.85,{t,mood:'laugh'});gazelle(850,1560,.85,{t,mood:'laugh',dir:-1});lion(540,1330,.62,{t,mood:'happy',mouth:.3+.3*Math.abs(Math.sin(t*12))});
 sparrow(540,1720,.8,{t,mood:'sad'});for(let i=0;i<6;i++){const q=(t*.9+i/6)%1;g.save();g.translate([200,840,380,720,130,940][i],1000-q*220);g.rotate((i%2?1:-1)*.18);g.globalAlpha=Math.sin(q*Math.PI);arTag('هه',0,0,76);g.restore()}})});
function arTag(s,x,y,size){g.font=`800 ${size}px Tajawal`;g.textAlign='center';g.direction='rtl';g.lineJoin='round';g.lineWidth=16;g.strokeStyle=INK;g.strokeText(s,x,y);g.fillStyle='#ffe28a';g.fillText(s,x,y)}
shot(21.0,24.42,t=>{const br=ph(t,21.9,22.5);cam(kf(t,[[21,1.15],[24.42,1.45]]),540,1250,0,()=>{land('dusk');sparrow(510,1520,1.45,{t,mood:t<22.6?'sad':'closed',tear:t-22.4});
 g.save();g.translate(720,960);const s=back(ph(t,21.2,21.7));g.scale(s,s);for(const d of [-1,1]){g.save();g.translate(d*br*46,br*br*30);g.rotate(d*br*.3);g.beginPath();g.rect(d<0?-200:0,-200,200,400);g.clip();heart(0,0,2.6,'#d2424c');g.restore()}
 if(br>0)path('M0 -100 L-24 -50 L20 -10 L-14 30 L4 78',null,INK,12);g.restore()});dark(ph(t,23.4,24.4)*.5);vign(.9,1150)});
// next day
shot(24.42,27.7,t=>{cam(kf(t,[[24.42,1.0],[27.7,1.45]]),600,1010,boing(t,26.3,48,6)*22,()=>{land('day',960);dam(lerp(.34,.62,ph(t,25.9,26.8)),t)});
 g.save();g.translate(540,700);g.globalAlpha=1-ph(t,25.6,26);tagAt('اليوم التالي',ph(t,24.5,25));g.restore();flash(.9-(t-24.42)*2)});
function tagAt(s,k){g.translate(-540,0);tag(s,0,k,'#f3efe4',72)}
// the fox, the gazelle, the sparrow
shot(27.7,31.54,t=>{const lk=t<28.6?1:-1;cam(kf(t,[[27.7,1.05],[31.54,1.3]]),430,1220,0,()=>{land('day',960);dam(.62,t);meadow('day',1430);
 fox(360,1600,1.15,{t,mood:t<28.2?'calm':'worry',look:t<29.2?1:-1,dir:1,shut:t>30,tilt:t>29.3?-.12:0})});vign(.6,1200)});
shot(31.54,34.74,t=>{cam(kf(t,[[31.54,1.05],[34.74,1.28]]),640,1180,0,()=>{land('day',960);dam(.68,t);meadow('day',1430);
 gazelle(700,1640,1.15,{t,dir:-1,mood:t<32.2?'calm':'worry',look:t<33.2?1:-1,shut:t>33.6,tilt:t>33.3?.2:0})});vign(.6,1200)});
shot(34.74,39.78,t=>{const sh=t>38.4;cam(kf(t,[[34.74,1.0],[37,1.12],[39.78,1.55]]),540,1330,0,()=>{land('dusk',960);dam(.74,t);meadow('dusk',1430);
 sparrowRock(520,1700,{t,mood:sh?'closed':t<36?'wide':'sad',tilt:sh?.25:0})});dark(ph(t,38.6,39.7)*.55);vign(.85,1300)});
// "all is well"
shot(39.78,44.18,t=>{cam(kf(t,[[39.78,1.35],[41.2,1.3],[44.18,1.0]]),620,1150,0,()=>{land('day',960);dam(lerp(.74,.84,ph(t,40,44)),t);meadow('day',1430);
 rock(330,1780,1.8);lion(330,1490,.78,{t,mood:'happy',mouth:talk(t,39.8,43.3)*.5,tilt:-.08+Math.sin(t*2)*.03});sparkle(t,330,1000,250,9)})});
// that night
shot(44.18,48.02,t=>{cam(kf(t,[[44.18,1.0],[48.02,1.25]]),600,960,0,()=>{sky('night');ell(820,480,80,80,'#e8eefc');const c=ph(t,44.6,47);for(const [x,y,w] of [[1300,460,300],[1420,560,360],[-260,420,330]]){const nx=lerp(x,x>0?800+(x-1300)*1.5:260,c);ell(nx,y,w,110,'#1a2236')}woods('night',960);meadow('night');dam(.84,t)});dark(.18);
 if(t>47.3)rain(t,120*ph(t,47.3,48),.6);flash(t>46.9&&t<47.05?.55:0,'215,230,255')});
// the dam breaks
shot(48.02,50.82,t=>{const br=ph(t,49.3,49.9),u=Math.max(0,t-49.45);cam(kf(t,[[48.02,1.15],[49.4,1.4],[49.8,1.0]]),600,1000,(t<49.45?ph(t,48.4,49.4)*10*Math.sin(t*70):boing(t,49.45,40,2)*36),()=>{sky('storm');woods('storm',960);meadow('storm');dam(lerp(.84,1,ph(t,48.1,49.4)),t);
 if(br>0){g.fillStyle='#0c1c30';g.beginPath();g.moveTo(600-260*br,734);g.lineTo(600+270*br,734);g.lineTo(600+150*br,1430);g.lineTo(600-170*br,1430);g.fill();
  const q=rng(12);for(let i=0;i<18;i++){const vx=(q()-.5)*1100,vy=-q()*500,sx=600+(q()-.5)*300,sy=850+q()*420;g.save();g.translate(sx+vx*u,sy+vy*u+900*u*u);g.rotate(u*4*(q()-.5));inkParts([{p:P2('M-60 -34 L56 -44 L66 30 L-48 42 Z'),c:'#8c8272'}],10);g.restore()}
  path(`M${600-200*br} 760 C${600-260*br} 1150 ${600-520*br} 1400 ${600-640*br} 2040 L${600+640*br} 2040 C${600+520*br} 1400 ${600+260*br} 1150 ${600+200*br} 760 Z`,lg(0,760,0,1900,[[0,'#8fc4dc'],[1,'#2a5474']]),INK,9);
  for(let i=0;i<26;i++){const k=(t*2.2+i*.19)%1;path(`M${600+((i*97)%360-180)*(1+k*2)} ${780+k*1100} l${((i*97)%360-180)*.2} 110`,null,'rgba(235,248,255,.8)',8)}}
 });rain(t,190,.55);flash(t>49.45?.7-(t-49.45)*3:0)});
shot(50.82,52.86,t=>{const lv=lerp(1750,820,ph(t,50.8,52.6));cam(kf(t,[[50.82,1.0],[52.86,1.1]]),540,1100,n1(t*30)*10,()=>{sky('storm');woods('storm',960);meadow('storm');treetop(220,1180,1.2,'#2f4a3a',3);treetop(880,1260,1.4,'#35543e',7);flood(lv,t*2.4,.96);
 for(let i=0;i<5;i++){const x=((i*300+t*380)%1400)-160;path(`M${x} ${lv+80+i*60} l170 ${n1(t*5,i)*20}`,null,INK,44);path(`M${x} ${lv+80+i*60} l170 ${n1(t*5,i)*20}`,null,'#7a5636',28)}});rain(t,200,.55)});
// "why did nobody tell me?"
shot(52.86,56.14,t=>{cam(kf(t,[[52.86,1.0],[53.7,1.25,outQ_],[56.14,1.4]]),540,1150,boing(t,53.75,34,3)*16,()=>{sky('storm');flood(1050,t);treetop(980,1120,.9,'#274034',5);rock(540,1700,2.6);lion(540,1330,.95,{t,mood:'shock',mouth:t>53.7&&t<55.7?.5+.4*Math.abs(Math.sin(t*10)):0,tilt:n1(t*9)*.04});flood(1590,t*1.3,.94)});rain(t,190,.55);vign(.8,1150)});
// "I told you... once"
shot(56.14,60.08,t=>{cam(kf(t,[[56.14,1.05],[60.08,1.4]]),540,1220,0,()=>{drowned(t);perch(540,1400,520);sparrow(520,1385,1.2,{t,mood:'sad',mouth:talk(t,57.2,59.8)*.6,tear:t-58});rain(t,110,.4)});vign(.9,1220)});
shot(60.08,62.8,t=>{const m=ph(t,60.9,61.2)*(1-ph(t,62.2,62.7));cam(kf(t,[[60.08,1.4],[62.8,1.65]]),540,1210,0,()=>{drowned(t);perch(540,1400,520);sparrow(520,1385,1.2,{t,mood:t<61.3?'sad':'closed',tear:t-60});rain(t,60,.3)});
 if(m>0){g.save();g.globalAlpha=m*.85;g.beginPath();g.arc(540,780,290,0,TAU);g.clip();land('dusk');lion(540,1090,.72,{t,mood:'angry',mouth:.8});g.restore();g.save();g.globalAlpha=m;g.lineWidth=14;g.strokeStyle='#e8ddc8';g.beginPath();g.arc(540,780,290,0,TAU);g.stroke();g.restore()}vign(.92,1100);dark(ph(t,62.3,62.8))});
// the meaning, among people
const team=(t,o={})=>{room();
 sitting(150,1650,1,{t,c:'#d9b99a',seed:1,mood:o.m1||'sad',hd:o.hd||0,nod:o.nod||0,mouth:o.say1||0,handR:o.up?[190,-560]:null,elbR:o.up?[150,-380]:null});
 sitting(940,1650,-1,{t,seed:4,mood:o.m2||'calm',hd:o.hd||0,nod:o.nod||0});
 g.save();g.translate(545,1340);g.scale(1.12,1);g.translate(-545,-1340);table(545,1400);g.restore()};
shot(62.8,68.02,t=>{cam(kf(t,[[62.8,1.12],[68.02,1.0]]),540,1100,0,()=>{team(t,{m1:'sad',up:t>63.4&&t<66,say1:talk(t,63.4,64.6)*.5,hd:t>66.2?40:0})});dark(1-(t-62.8)*3);
 tag('غياب',560,ph(t,65.6,66),'#f3efe4',76);tag('السلامة النفسية',760,ph(t,66.2,66.7))});
shot(68.02,72.22,t=>{cam(kf(t,[[68.02,1.0],[72.22,1.12]]),540,1200,0,()=>{team(t,{m1:'closed',m2:'closed',hd:lerp(0,56,ph(t,68.3,69.8)),nod:14});
 for(const [i,x] of [250,840].entries()){const k=ph(t,69.3+i*.2,69.8+i*.2);if(k>0){const y=1110;g.save();g.translate(x,y);g.scale(back(k),back(k));bubble(0,-120,120,80,i?30:-30,10);path('M-60 -150 L60 -90 M60 -150 L-60 -90',null,'#c53b3b',18);g.restore()}}});dark(ph(t,69,71)*.3);
 tag('الصمت التنظيمي',740,ph(t,70.9,71.4),'#c9d6e8')});
shot(72.22,75.54,t=>{cam(kf(t,[[72.22,1.3],[75.54,1.5]]),kf(t,[[72.22,330],[75.54,760]]),1200,0,()=>{team(t,{m1:'soft',m2:'soft'})});vign(.7,1100)});
shot(75.54,78.32,t=>{cam(kf(t,[[75.54,1.5,outQ_],[76.1,2.0,outQ_],[78.32,2.15]]),230,1120,boing(t,76.9,40,6)*10,()=>{team(t,{m1:'closed',m2:'soft',nod:8})});
 g.fillStyle=rg(540,900,lerp(1100,620,ph(t,76.2,77.6)),[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,8,.92)']]);g.fillRect(0,0,1080,1920)});
shot(78.32,81.34,t=>{const x=back(ph(t,80.3,80.8));cam(kf(t,[[78.32,1.0],[81.34,1.1]]),540,1150,boing(t,80.45,40,7)*18,()=>{team(t,{m1:'sad',m2:'sad',hd:40})});dark(.25);
 tag('لماذا سكتوا؟',720,ph(t,79.4,79.9),'#f3efe4',96);if(x>0){g.save();g.translate(540,720);g.scale(x,x);for(const [w,c] of [[64,INK],[38,'#c53b3b']])path('M-250 -120 L250 120 M250 -120 L-250 120',null,c,w);g.restore()}});
shot(81.34,86.42,t=>{cam(kf(t,[[81.34,1.0],[86.42,1.35]]),540,1250,0,()=>{room();
 for(const [x,d,c] of [[110,-1,'#8f929b'],[300,-1,'#7d818c'],[790,1,'#8f929b'],[980,1,'#7d818c']]){g.save();g.translate(x,1520);g.scale(.62,.62);standing(0,0,{t:t+x,dir:d,c,mood:'closed',seed:x%5});g.restore()}
 g.fillStyle='rgba(6,8,16,.55)';g.fillRect(-120,-120,1320,2160);g.save();g.globalCompositeOperation='lighter';path('M460 -60 L620 -60 L860 1720 L220 1720 Z',lg(0,0,0,1720,[[0,'rgba(255,230,170,.34)'],[1,'rgba(255,230,170,.08)']]));g.restore();ell(540,1700,330,66,'rgba(255,230,170,.28)');
 standing(540,1690,{t,c:'#d9b99a',mood:'sad',seed:1,mouth:talk(t,84.8,86)*.3,elbR:[120,-420],handR:[50,-470]})});vign(.85,1200)});
// striving for excellence, with these behaviours
shot(86.42,92.28,t=>{const up=ph(t,87,89),c=ph(t,89.6,91.4);cam(kf(t,[[86.42,1.0],[92.28,1.12]]),540,1100,boing(t,90.5,44,4)*16,()=>{sky('night');woods('night',1180);dam(.3+.6*c,t,1050,1640);meadow('night',1640);
 g.save();g.translate(540,680);glow(0,0,380,'#ffd36a',.35+.4*up);const s=back(ph(t,87.4,88.2))*.72;g.scale(s,s);const star=new Path2D();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?64:150;star[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}star.closePath();inkParts([{p:star,c:'#ffd36a'}],16);g.restore();
 for(const [i,x,col] of [[0,230,'#d9b99a'],[1,540,'#d7d8dc'],[2,850,'#a9acb6']]){g.save();g.translate(x,1045-(i===1?16:0));g.scale(.42,.42);standing(0,0,{t:t+i,c:col,seed:i,mood:t>90?'sad':'calm',elbR:[110,-640],handR:[70,-800-up*40]});g.restore()}
 sparkle(t,540,680,220,10)});dark(c*.2)});
// call to action
shot(92.28,95.18,t=>{cam(kf(t,[[92.28,1.0],[95.18,1.18]]),540,1150,0,()=>{room();g.save();g.beginPath();g.rect(360,560,660,800);g.clip();dam(.55,t,640,1360);g.restore();g.lineWidth=18;g.strokeStyle=INK;g.strokeRect(360,560,660,800);
 standing(230,1720,{t,c:'#d9b99a',dir:1,mood:t>94?'closed':'sad',seed:1,elbR:[110,-470],handR:t<94.3?[170,-560]:[40,-610]})});vign(.7,1100)});
shot(95.18,99.16,t=>{cam(kf(t,[[95.18,1.0],[99.16,1.08]]),540,1150,0,()=>{room();dark(.3);standing(540,1760,{t,c:'#d9b99a',mood:'soft',seed:1,elbR:[140,-500],handR:[120+Math.sin(t*6)*20,-640]});
 for(const [i,x,y] of [[0,240,760],[1,830,860],[2,260,1180],[3,850,1280]]){const k=back(ph(t,96+i*.35,96.5+i*.35));if(k>0){g.save();g.translate(x,y+Math.sin(t*2+i)*14);g.scale(k,k);bubble(0,0,150,96,i%2?-110:110,150);for(let j=-1;j<2;j++)ell(j*48,0,15,15,((t*3|0)%3)===j+1?'#c9952b':INK);g.restore()}}});
 tag('شاركنا في التعليقات',520,ph(t,96.2,96.7),'#ffd36a',76)});
shot(99.16,102.6,t=>{const u=ph(t,99.2,101.4);cam(kf(t,[[99.16,1.12],[102.6,1.0]]),540,1000,0,()=>{land('day');rock(540,1720,1.5);sparrow(lerp(-160,540,u),lerp(700,1420,u)+(u<1?Math.sin(t*9)*26:0),1.0,{t,fly:u<.98,mood:'calm',mouth:u>.98?talk(t,101.5,102)*.5:0});sparkle(t,540,1200,300,10)});
 tag('تابع تميّز',640,ph(t,99.6,100.1),'#ffd36a',110);tag('حكايا تميّز 10X',860,ph(t,101,101.5),'#f3efe4',70)});

// ---------- word captions ----------
const WORDS=[[0.0,"غرقت",0.7],[0.7,"الغابة",1.4],[1.4,"كلها",2.42],[2.42,"وكان",3.02],[3.02,"هناك",3.54],[3.54,"من",3.92],[3.92,"يعرف",5.0],[5.62,"قبل",6.06],[6.06,"أسبوع",6.72],[6.72,"رأى",7.26],[7.26,"عصفور",7.76],[7.76,"صغير",8.4],[8.4,"شرخا",9.1],[9.1,"في",9.18],[9.18,"السد",9.82],[9.82,"طار",10.34],[10.34,"خائفا",11.02],[11.02,"إلى",11.1],[11.1,"الأسد",11.58],[11.58,"وقال",12.38],[12.38,"السد",13.02],[13.02,"سوف",13.5],[13.5,"ينهار",14.4],[14.4,"صرخ",14.84],[14.84,"الأسد",15.24],[15.24,"أمام",15.52],[15.52,"الجميع",16.18],[16.18,"لا",16.68],[16.68,"تأتني",17.1],[17.1,"بالمشاكل",18.12],[18.12,"ضحك",18.88],[18.88,"الجميع",20.16],[20.16,"فانكسر",21.0],[21.0,"شيء",21.6],[21.6,"في",21.9],[21.9,"قلب",22.26],[22.26,"العصفور",23.88],[23.88,"في",24.42],[24.42,"اليوم",24.7],[24.7,"التالي",25.34],[25.34,"صار",25.7],[25.7,"الشرخ",26.2],[26.2,"أكبر",27.04],[27.04,"رآه",27.7],[27.7,"الثعلب",28.58],[28.58,"فسكت",29.2],[29.2,"ورأته",31.54],[31.54,"الغزالة",32.7],[32.7,"فسكتت",33.36],[34.74,"ورآه",35.86],[35.86,"العصفور",37.02],[37.02,"فأغمض",38.52],[38.52,"عينيه",39.44],[39.44,"قال",39.78],[39.78,"الأسد",40.22],[40.22,"سعيدا",41.2],[41.2,"لا",41.34],[41.34,"شكاوى",41.7],[41.7,"اليوم",42.16],[42.16,"فريقي",42.64],[42.64,"بخير",43.3],[44.18,"وفي",45.24],[45.24,"تلك",45.6],[45.6,"الليلة",47.48],[47.48,"نزل",48.02],[48.02,"المطر",48.68],[48.94,"انهار",49.48],[49.48,"السد",50.12],[50.12,"وغطى",50.82],[50.82,"الماء",51.18],[51.18,"كل",51.64],[51.64,"شيء",52.56],[52.56,"صرخ",52.86],[52.86,"الأسد",53.52],[53.72,"لماذا",54.2],[54.2,"لم",54.36],[54.36,"يخبرني",54.96],[54.96,"أحد",55.64],[56.14,"قال",56.72],[56.72,"العصفور",57.22],[57.22,"بصوت",57.68],[57.68,"حزين",58.56],[58.56,"أخبرتك",60.08],[60.08,"مرة",60.96],[60.96,"واحدة",62.8],[62.8,"في",63.12],[63.12,"علم",63.44],[63.44,"النفس",63.72],[63.72,"التنظيمي",64.62],[64.62,"يسمى",65.1],[65.1,"هذا",65.6],[65.6,"غياب",66.2],[66.2,"السلامة",66.82],[66.82,"النفسية",67.54],[67.54,"حين",68.02],[68.02,"يخاف",68.44],[68.44,"الناس",68.88],[68.88,"من",69.06],[69.06,"الكلام",69.98],[69.98,"يبدأ",70.54],[70.54,"الصمت",70.98],[70.98,"التنظيمي",71.64],[72.22,"الفريق",72.78],[72.78,"الصامت",73.5],[73.5,"ليس",73.98],[73.98,"دائما",74.6],[74.6,"راضيا",75.54],[75.54,"فقد",76.46],[76.46,"يكون",76.84],[76.84,"خائفا",77.64],[78.32,"فلا",78.66],[78.66,"تسأل",79.5],[79.5,"لماذا",80.16],[80.16,"سكتوا",80.74],[81.34,"بل",81.6],[81.6,"اسأل",82.28],[82.28,"ماذا",82.74],[82.74,"فعلنا",83.24],[83.24,"أول",83.84],[83.84,"من",84.06],[84.06,"تكلم",84.82],[84.82,"فكيف",86.42],[86.42,"تسعون",87.22],[87.22,"إلى",87.5],[87.5,"التميّز",88.6],[88.6,"وهذه",89.58],[89.58,"التصرفات",90.48],[90.48,"موجودة",91.24],[92.28,"هل",92.6],[92.6,"رأيت",92.94],[92.94,"يوما",93.36],[93.36,"خطأ",94.16],[94.16,"ولم",94.54],[94.54,"تتكلم",95.18],[95.18,"أخبرنا",96.0],[96.0,"في",96.1],[96.1,"التعليقات",97.22],[97.22,"ما",97.46],[97.46,"الذي",97.86],[97.86,"منعك",99.16],[99.16,"وتابع",99.92],[99.92,"تميّز",100.7],[100.7,"لحكاية",101.46],[101.46,"جديدة",102.06]];
function caption(t){let i=-1;while(i+1<WORDS.length&&WORDS[i+1][0]<=t)i++;if(i<0)return;const [a,w,b]=WORDS[i];if(t>b+.7)return;const k=.82+.18*back((t-a)/.14);
 X.save();X.translate(540,370);X.scale(k,k);X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.font='800 112px Tajawal';X.lineJoin='round';X.lineWidth=22;X.strokeStyle='#0b090f';X.strokeText(w,0,0);X.fillStyle='#fff';X.fillText(w,0,0);X.restore()}
const DUR=102.6;
function frame(t){let i=SHOTS.findIndex(s=>t<s[1]);if(i<0)i=SHOTS.length-1;g=X;X.setTransform(1,0,0,1,0,0);SHOTS[i][2](t);X.setTransform(1,0,0,1,0,0);g=X;
 X.save();X.globalCompositeOperation='overlay';X.globalAlpha=.2;X.fillStyle=X.createPattern(grain,'repeat');X.fillRect(0,0,W,H);X.restore();
 X.fillStyle=rg(540,960,1200,[[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,0)'],[1,'rgba(4,3,10,.6)']]);X.fillRect(0,0,W,H);
 caption(t);const f=(t-(DUR-.35))/.35;if(f>0){X.fillStyle=`rgba(0,0,0,${clamp(f)})`;X.fillRect(0,0,W,H)}}
function outQ_(k){k=clamp(k);return 1-(1-k)*(1-k)}
