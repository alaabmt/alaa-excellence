// Scenes and timing of the three episodes. window.EP picks the episode.
const EPVOICE={1:57.02,2:43.27,3:47.09},EPCARD={1:2,2:2.5,3:2.5};
const epDur=n=>+(EPVOICE[n]+EPCARD[n]+1).toFixed(2);   // narration, end card, one second of references
const S2={2:[],3:[]};const add=(n,a,b,fn)=>S2[n].push([a,b,fn]);
const zoom=(t,a,b,z0,z1,cx,cy,fn,sh)=>cam(lerp(z0,z1,ph(t,a,b)),cx,cy,sh||0,fn);
const laughs=t=>{for(let i=0;i<4;i++){const q=(t*.9+i/4)%1;g.save();g.globalAlpha=Math.sin(q*Math.PI);outlined('هه',[220,860,330,760][i],1000-q*220,76,'#ffe28a');g.restore()}};
const qmarks=(t,L)=>L.forEach(([x,y],i)=>outlined('؟',x,y+Math.sin(t*3+i)*14,120,'#ffd36a'));
const damScene=(c,t,k='day')=>{land(k,960);dam(c,t);meadow(k,1430)};

// episode 1: the approved 60 s choreography, retimed, plus the accusation
const SEG1=[[0,2.12,0,2.4],[2.12,4.3,2.4,5.55],[4.3,7.02,5.55,8.3],[7.02,8.46,8.3,10.34],[8.46,10.46,10.34,12.38],[10.46,12.18,12.38,14.8],[12.18,13.4,14.8,16.6],[13.4,14.94,16.6,18.88],
 [14.94,16.18,18.88,21],[16.18,19.0,21,24.42],[19.0,21.94,24.42,27.7],[21.94,23.92,27.7,31.54],[23.92,26.1,31.54,34.74],[26.1,28.46,34.74,39.78],[28.46,32.48,39.78,44.18],[32.48,34.2,44.18,48.02],
 [34.2,35.36,48.02,49.45],[35.36,36.5,49.45,50.82],[36.5,38.86,50.82,52.86],[38.86,41.6,52.86,56.14],[41.6,44.16,56.14,60.08],[44.16,45.9,60.08,62.8],[45.9,47.6,62.8,66.2],[47.6,49.08,66.2,68.02],[49.08,50.94,68.02,70.9],[50.94,52.26,70.9,72.22]];
function ep1(t){
 if(t<52.26){const q=SEG1.find(q=>t<q[1]),u=q[2]+(t-q[0])*(q[3]-q[2])/(q[1]-q[0]);SHOTS.find(s=>u<s[1])[2](u);return}
 const hit=t>=55.5;cam(hit?kf(t,[[55.5,1.25,outQ_],[55.8,1.5]]):lerp(1,1.2,ph(t,52.3,55.4)),hit?430:540,1250,boing(t,55.5,42,3)*34,()=>{damScene(1,t,'storm');flood(1660,t,.9);
  lion(330,1640,1.05,{t,mood:hit?'angry':'calm',mouth:hit?.5+.5*Math.abs(Math.sin(t*9)):0,tilt:hit?.08:0});rock(830,1700,1.4);sparrow(830,1440,1.0,{t,dir:-1,mood:hit?'wide':'calm',shiver:hit?1.6:0})});
 if(hit){flash(.45-(t-55.5)*2,'200,40,30');tag('أنت السبب!',560,ph(t,55.6,55.9),'#ffd36a',110)}vign(.8,1200)}

// episode 2: everyone saw the crack
const court=(t,mood,o={})=>{sky('storm');woods('storm',1000);meadow('storm');flood(1190,t*.7,.8);g.fillStyle=lg(0,1420,0,1920,[[0,'#3a4a3c'],[1,'#101812']]);g.fillRect(-120,1440,1320,600)};
add(2,0,1.72,t=>{cam(kf(t,[[0,1.35,outQ_],[.4,1.05,outQ_],[1.72,1.18]]),540,1150,boing(t,.05,42,3)*34,()=>{court(t);lion(540,1650,1.4,{t,mood:'angry',mouth:.4+.6*Math.abs(Math.sin(t*9))})});flash(.6-t*2.5,'200,40,30');tag('أنت السبب!',640,ph(t,.1,.4),'#ffd36a',110)});
add(2,1.72,4.78,t=>{zoom(t,1.72,4.78,1,1.1,540,1250,()=>{court(t);lion(360,1620,1.0,{t,mood:'angry',mouth:talk(t,3.4,4.7)*.5});fox(890,1480,.6,{t,dir:-1,mood:'worry'});gazelle(120,1400,.55,{t,mood:'worry'});rock(860,1760,1.2);sparrow(860,1525,.9,{t,dir:-1,mood:'wide',shiver:1})})});
add(2,4.78,6.72,t=>{zoom(t,4.78,6.72,1.05,1.2,540,1150,()=>{court(t);lion(540,1660,1.4,{t,mood:'angry',mouth:talk(t,4.8,6.5),tilt:-.06})});vign(.8)});
add(2,6.72,10.52,t=>{zoom(t,6.72,10.52,1,1.3,540,1400,()=>{court(t);dark(.45);glow(540,1400,520,'#ffe2a0',.3);rock(540,1740,1.5);sparrow(540,1455,1.35,{t,mood:t<8.4?'closed':'sad',mouth:talk(t,8.5,10.4)*.5,tear:t-9})});vign(.9,1350)});
add(2,10.52,14.44,t=>{const c=ph(t,13,13.8);zoom(t,10.52,14.44,1,1.15,540,1100,()=>{damScene(.55,t,'dusk');lion(540,1660,1.0,{t,mood:'calm',mouth:talk(t,12.2,14),tilt:Math.sin(t*1.8)*.1})});if(c>0)qmarks(t,[[220,900],[860,860],[900,1250]])});
add(2,14.44,17.04,t=>{const b=back(ph(t,15.3,15.8));zoom(t,14.44,17.04,1,1.12,540,1200,()=>{damScene(.5,t);fox(520,1660,1.25,{t,mood:'worry',look:-1,mouth:0})});if(b>0){g.save();g.translate(760,720);g.scale(b,b);bubble(0,0,230,170,-110,260);at(0,30,.34,()=>lion(0,460,1,{t,mood:'happy'}));g.restore()}});
add(2,17.04,20.88,t=>{const b=back(ph(t,19,19.5));zoom(t,17.04,20.88,1,1.12,540,1200,()=>{damScene(.55,t);gazelle(440,1660,1.3,{t,mood:'worry',look:t<18.6?0:1})});if(b>0){g.save();g.translate(780,740);g.scale(b,b);bubble(0,0,230,170,-120,270);at(-70,40,.36,()=>fox(0,200,1,{t,mood:'calm'}));at(100,40,.36,()=>monkey(0,200,1,{t}));g.restore()}});
add(2,20.88,24.64,t=>{const s=t>23;zoom(t,20.88,24.64,1.02,1.15,540,1200,()=>{damScene(.55,t,'dusk');monkey(540,1640,1.55,{t,mood:s?'sad':'laugh'})});if(!s&&t>22.4)laughs(t);vign(.7,1200)});
add(2,24.64,30.82,t=>{const shut=t>29.2;zoom(t,24.64,30.82,1.0,1.1,540,1200,()=>{damScene(.6,t,'dusk');fox(200,1620,.8,{t,mood:'worry',look:shut?0:1,shut});monkey(540,1520,.8,{t,mood:'sad'});gazelle(860,1620,.8,{t,dir:-1,mood:'worry',look:shut?0:1,shut});rock(540,1800,1);sparrow(540,1605,.7,{t,mood:'sad'})});
 if(t>26.8&&!shut)qmarks(t,[[180,1000],[540,900],[900,1000]]);tag('تشتّت المسؤولية',660,ph(t,25.5,26),'#ffd36a',86);if(shut)tag('يسكت الجميع',860,ph(t,29.3,29.7),'#c9d6e8',76)});
add(2,30.82,34.06,t=>{const c=ph(t,32.1,33);cam(lerp(1,1.6,ph(t,32,33.8)),600,1010,boing(t,32.6,48,5)*24,()=>damScene(.5*c,t));flash(.7-(t-30.82)*2);if(t<32)tag('بعد أيام',700,ph(t,30.9,31.3),'#f3efe4',80)});
add(2,34.06,37.24,t=>{const look=t>36;zoom(t,34.06,37.24,1.05,1.2,540,1200,()=>{damScene(.55,t);lion(830,1600,.75,{t,mood:'happy'});rock(300,1720,1.4);sparrow(300,1455,1.1,{t,dir:look?1:-1,mood:'wide'})})});
add(2,37.24,41.2,t=>{const u=ph(t,38.4,41);zoom(t,37.24,41.2,1.15,1.0,540,1150,()=>{damScene(.65,t,'dusk');lion(860,1600,.75,{t,mood:'happy'});rock(300,1720,1.4);
  if(t<38.4)sparrow(300,1455,1.1,{t,mood:t<37.7?'sad':'closed'});else sparrow(lerp(300,-300,u),lerp(1400,560,u)+Math.sin(t*9)*22,1.1*(1-u*.45),{t,fly:true,dir:-1,mood:'sad'})});dark(ph(t,39.5,41.2)*.25)});
add(2,41.2,99,t=>{zoom(t,41.2,45.8,1,1.15,540,900,()=>{sky('storm');woods('storm',960);meadow('storm');dam(.75,t);const c=ph(t,41.2,43);for(const [x,y] of [[-200,420],[1280,500],[-320,600]])ell(lerp(x,x<0?300:780,c),y,330,115,'#141c2e');rain(t,160*c,.55)});dark(.2)});

// episode 3: thank you for telling me
const nest=(t,o)=>{land('day');perch(560,1420,560);if(o)sparrow(540,1405,1.2,o)};
add(3,0,4.4,t=>{cam(kf(t,[[0,1.35],[4.4,1.05]]),600,1100,boing(t,1.8,44,4)*20,()=>{sky('storm');woods('storm',960);meadow('storm');dam(lerp(.6,.82,ph(t,1.6,2.4)),t);rock(230,1760,1.2);const u=ph(t,0,1.6);if(u<1)sparrow(lerp(230,-260,u),lerp(1525,760,u),.9,{t,fly:true,dir:-1,mood:'sad'});for(const [x,y] of [[-200,420],[1280,500]])ell(lerp(x,x<0?300:780,ph(t,2.9,4.3)),y,330,115,'#141c2e');rain(t,150*ph(t,3,4),.5)})});
add(3,4.4,7.18,t=>{const u=ph(t,4.4,6.5),f=t>5.9;cam(lerp(1,1.12,ph(t,6,7.1)),540,1200,0,()=>{land('dusk');perch(820,1060,420);sparrow(800,1045,.8,{t,dir:-1,mood:f?'wide':'sad'});lion(lerp(-200,370,u),1650-Math.abs(Math.sin(t*7))*26*(1-u),.9,{t,mood:'sad',tilt:f?-.1:0})})});
add(3,7.18,9.98,t=>{zoom(t,7.18,9.98,1,1.18,540,1200,()=>{land('dusk');lion(540,1650,1.3,{t,mood:'sad',mouth:talk(t,7.5,9.8)*.6,hy:30,tilt:.08})});vign(.8)});
add(3,9.98,13.48,t=>{zoom(t,9.98,13.48,1.05,1.3,540,1300,()=>nest(t,{t,mood:'sad',mouth:talk(t,11.3,12.8),tilt:-.1}));vign(.8,1250)});
add(3,13.48,17.2,t=>{zoom(t,13.48,17.2,1.15,1.0,540,1150,()=>{land('dusk');perch(820,1060,420);sparrow(800,1045,.8,{t,dir:-1,mood:'calm'});lion(370,1650,1.0,{t,mood:t<16?'sad':'calm',mouth:talk(t,13.7,16.9)*.6,tilt:-.1})})});
add(3,17.2,19.76,t=>{zoom(t,17.2,19.76,1,1.12,540,1200,()=>{damScene(.7,t);fox(170,1560,.7,{t,mood:'worry',look:1});gazelle(900,1560,.7,{t,dir:-1,mood:'worry',look:1});monkey(860,1780,.55,{t});lion(500,1650,.95,{t,mood:'sad',hy:lerp(0,70,ph(t,18.1,18.7)),tilt:.14*ph(t,18.1,18.7)});sparrow(150,1790,.65,{t,mood:'wide'})})});
add(3,19.76,22.16,t=>{zoom(t,19.76,22.16,1.05,1.18,540,1150,()=>{damScene(.7,t,'dusk');lion(540,1680,1.3,{t,mood:'calm',mouth:talk(t,20.8,21.9)})});qmarks(t,[[190,880],[890,880]]);vign(.7)});
add(3,22.16,26.18,t=>{const u=ph(t,23.6,24.6);cam(lerp(1,1.18,u),lerp(540,620,u),lerp(1200,1300,u),boing(t,24.3,48,5)*20,()=>{damScene(0,t);
  if(u>0){g.save();g.translate(230,260);dam(.45*u,t);g.restore()}rock(850,1560,2.0);if(u>.3)path('M760 1200 l-20 60 l30 40 l-24 70 l18 50',null,'#05060a',16),path('M760 1200 l-20 60 l30 40 l-24 70 l18 50',null,'#8fd0f0',5);
  rock(230,1740,1.2);sparrow(230,1505,.9,{t,mood:'wide',mouth:talk(t,23.4,25.8)})})});
add(3,26.18,29.32,t=>{zoom(t,26.18,29.32,1,1.15,540,1200,()=>{damScene(.7,t);glow(540,1200,800,'#ffc766',.5*ph(t,26.8,28));rock(850,1720,1.4);sparrow(850,1455,1.0,{t,dir:-1,mood:t>28?'calm':'wide'});lion(360,1650,1.0,{t,mood:t>27.5?'happy':'calm',mouth:talk(t,27.5,29),tilt:.08})});if(t>27.6)sparkle(t,560,1100,300,14)});
add(3,29.32,33.12,t=>{const u=ph(t,30.4,32.8);zoom(t,29.32,33.12,1,1.08,540,1150,()=>{land('day',960);dam(.7*(1-u),t);meadow('day',1430);
  for(let i=0;i<8;i++){const k=ph(t,30.8+i*.2,31.4+i*.2);if(k>0){const y0=830+i*62;at(600+(i%2?26:-26),lerp(1500,y0,k),.62,()=>inkParts([{p:P2('M-90 -44 L84 -54 L96 40 L-78 52 Z'),c:'#9c9282'}],14))}}
  fox(190+Math.sin(t*6)*20,1620,.8,{t,mood:'calm',look:1});gazelle(880-Math.sin(t*5)*20,1640,.8,{t,dir:-1,mood:'calm',look:1});monkey(330,1790,.6,{t});lion(640,1810,.55,{t,mood:'happy'});sparrow(560+Math.sin(t*3)*200,640+Math.sin(t*5)*60,.6,{t,fly:true,dir:Math.cos(t*3)>0?1:-1})});sparkle(t,600,1100,330,10)});
add(3,33.12,37.28,t=>{const u=ph(t,33.3,35.2);zoom(t,33.12,37.28,1.0,1.14,540,1150,()=>{land('day');lion(540,1700,1.15,{t,mood:'happy'});sparrow(lerp(1200,540,u),lerp(600,830,u)+(u<1?Math.sin(t*9)*20:0),.75,{t,fly:u<.98,dir:-1,mood:'calm'})})});
add(3,37.28,42.04,t=>{const up=ph(t,38,39.5),c=ph(t,40,41.6);cam(lerp(1,1.12,ph(t,37.28,42)),540,1100,0,()=>{sky('night');woods('night',1180);dam(.25+.5*c,t,1050,1640);meadow('night',1640);
  g.save();g.translate(540,660);glow(0,0,380,'#ffd36a',.35+.4*up);const k=back(ph(t,38.2,39))*.72;g.scale(k,k);const s=new Path2D();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?64:150;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}s.closePath();inkParts([{p:s,c:'#ffd36a'}],16);g.restore();
  for(const [i,x,col] of [[0,230,'#d9b99a'],[1,540,'#d7d8dc'],[2,850,'#a9acb6']]){g.save();g.translate(x,1045);g.scale(.42,.42);standing(0,0,{t:t+i,c:col,seed:i,mood:t>40.5?'sad':'calm',elbR:[110,-640],handR:[70,-800-up*40]});g.restore()}});dark(c*.2)});
add(3,42.04,45.84,t=>{zoom(t,42.04,45.84,1,1.12,540,1200,()=>{team(t,{m1:t>44.2?'soft':'sad',m2:t>43?'soft':'calm',say1:talk(t,44,45.6)*.5,up:t>43.8&&t<45.6})});tag('اشكر أول من يخبرك',720,ph(t,43.1,43.6),'#ffd36a',80)});
add(3,45.84,99,t=>{zoom(t,45.84,47.1,1,1.08,540,1150,()=>{land('day');lion(360,1700,.9,{t,mood:'happy'});rock(830,1740,1.3);sparrow(830,1495,1.0,{t,dir:-1,mood:'calm'});sparkle(t,540,1100,300,12)});tag('تابع تميّز',700,ph(t,45.9,46.3),'#ffd36a',110)});

function epCaption(t,n){const L=EPW[n];let i=-1;while(i+1<L.length&&L[i+1][0]<=t)i++;if(i<0)return;const [a,w,b]=L[i];if(t>b+.7)return;const k=.82+.18*back((t-a)/.14);
 X.save();X.translate(540,370);X.scale(k,k);g=X;outlined(w,0,0,112,'#fff',22);X.restore()}
function frame(t){const n=window.EP,v=EPVOICE[n];g=X;X.setTransform(1,0,0,1,0,0);
 if(t>=v+EPCARD[n]){refCard(n);return}if(t>=v){endCard(t-v,n);return}
 if(n===1)ep1(t);else S2[n].find(s=>t<s[1])[2](t);X.setTransform(1,0,0,1,0,0);g=X;
 X.save();X.globalCompositeOperation='overlay';X.globalAlpha=.2;X.fillStyle=X.createPattern(grain,'repeat');X.fillRect(0,0,W,H);X.restore();
 X.fillStyle=rg(540,960,1200,[[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,0)'],[1,'rgba(4,3,10,.6)']]);X.fillRect(0,0,W,H);
 epCaption(t,n);brandBar(1820);if(t<2.4){g.save();g.globalAlpha=1-ph(t,2,2.4);outlined(`الحلقة ${n} من 3`,540,1700,66,'#ffd36a');g.restore()}}
