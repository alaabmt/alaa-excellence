const SHOTS=[];const shot=(a,b,fn)=>SHOTS.push([a,b,fn]);
// camera: zoom around (cx,cy) with shake
function cam(z,cx,cy,sh,fn,rot=0){g.save();const hw=540/z,hh=960/z,x=clamp(cx,hw,1080-hw),y=clamp(cy,hh,1920-hh);g.translate(540+(sh||0),960+(sh||0)*.6);g.rotate(rot);g.scale(z,z);g.translate(-x,-y);fn();g.restore()}
const flash=(a,c='255,255,255')=>{if(a>0){g.fillStyle=`rgba(${c},${clamp(a)})`;g.fillRect(-100,-100,1280,2120)}};
const dark=a=>{if(a>0){g.fillStyle=`rgba(3,4,10,${clamp(a)})`;g.fillRect(-100,-100,1280,2120)}};
const talk=(t,a,b)=>t>a&&t<b?Math.abs(Math.sin(t*13))*.7+.15:0;
function well(t,level=1650,o={}){wall(o.tone||1);beam(540,190,540,430,1500,o.light??.5);drips(t)}

// 0.0 falling
shot(0,1.75,t=>{cam(kf(t,[[0,1.15],[1.75,1.0]]),540,960,0,()=>{const sp=t*1500;g.save();g.translate(0,-(sp%620));wall(.9);g.translate(0,1400);wall(.9);g.restore();
 for(let i=0;i<22;i++){const x=(i*197)%1080,y=2000-((i*311+t*2600)%2100);path(`M${x} ${y} l0 150`,null,'rgba(200,220,245,.35)',5)}
 g.save();g.translate(540+Math.sin(t*5)*60,kf(t,[[0,500],[1.75,1150,x=>x*x]]));g.rotate(Math.sin(t*4)*.5+t*.25);rabbit(0,190,1.15,{t,arms:'fall',eyes:'wide',mouth:.8,ear:-.05,earL:-.1,earR:.1,look:[0,1]});g.restore()})});
// 1.75 dark well, looking down as he shrinks into it
shot(1.75,3.14,t=>{const hit=2.75;cam(kf(t,[[1.75,1.0],[3.14,1.25]]),540,1200,boing(t,hit,50,7)*34,()=>{well(t,1500,{light:.6,tone:.8});water(1560,t);
 const k=ph(t,1.75,hit);g.save();g.translate(540,lerp(200,1600,k*k));g.rotate((1-k)*2.4);rabbit(0,0,lerp(.95,.8,k),{t,arms:t<hit?'fall':'down',eyes:t<hit?'wide':'closed',mouth:t<hit?.8:.3,earL:t<hit?0:.7,earR:t<hit?.1:.6});g.restore();
 if(t>hit){const u=t-hit;for(let i=0;i<26;i++){const a=-Math.PI*(i+.5)/26;ell(540+Math.cos(a)*u*(500+i%5*130),1590+Math.sin(a)*u*(900+i%3*200)+u*u*1700,11,16,'#d4ecff')}water(1640,t,.85)}})});
// 3.14 broken leg
shot(3.14,4.36,t=>{cam(kf(t,[[3.14,1.3],[4.36,1.5]]),600,1370,boing(t,3.2,55,6)*40,()=>{well(t);
 rabbit(520,1560,1.25,{t,arms:'hurt',hurt:true,eyes:t<3.8?'closed':'sad',mouth:t<3.9?.75:.3,ear:.55,shiver:1,look:[.8,1],tilt:.14,tear:t-3.7});water(1575,t);
 if(t<3.55){g.save();g.translate(700,1520);for(let i=0;i<9;i++){g.rotate(TAU/9);path(`M0 ${90+(t-3.14)*300} L${i%2*14} ${170+(t-3.14)*420}`,null,'#fff',13)}g.restore()}});flash(.45-(t-3.14)*3,'190,30,40')});
// 4.36 cold water rising
shot(4.36,6.36,t=>{const lv=lerp(1650,1390,ph(t,4.4,6.3));cam(kf(t,[[4.36,1.02],[6.36,1.14]]),540,1250,0,()=>{well(t);
 rabbit(540,1540,1.2,{t,arms:'hug',hurt:true,eyes:'wide',mouth:talk(t,5.5,6.2)*.3,ear:.4,shiver:1.8,look:[0,t<5.3?1:-.4]});water(lv,t*1.4);mist(t,lv-30,.34)})});
// 6.36 "help me" seen from above: arms up
shot(6.36,8.14,t=>{cam(kf(t,[[6.36,1.22],[6.8,1.04,outQ_],[8.14,1.12]]),540,1100,boing(t,7.25,30,5)*14,()=>{well(t,1500,{light:.75});
 rabbit(540,1600,1.3,{t,arms:t>6.9?'up':'hug',hurt:true,eyes:'wide',mouth:talk(t,6.4,8.1),ear:.15,look:[0,-1],shiver:.5});water(1600,t);mist(t,1600,.22);
 if(t>7.2)for(let i=0;i<3;i++){const k=((t-7.2)*1.2+i/3)%1;g.strokeStyle=`rgba(230,242,255,${(1-k)*.55})`;g.lineWidth=8;g.beginPath();g.arc(540,760,120+k*420,Math.PI*1.2,Math.PI*1.8);g.stroke()}})});
// 8.14 "I can't get out": tiny in the deep
shot(8.14,9.76,t=>{cam(kf(t,[[8.14,1.45],[9.76,1.0]]),540,1350,0,()=>{shaft(540,420,190,'day');beam(540,130,540,300,1700,.55);rabbit(540,1700,.55,{t,arms:'up',hurt:true,eyes:'sad',mouth:talk(t,8.14,9.4),ear:.3,look:[0,-1]});water(1700,t);snowfall(t,30,.4)})});
// 9.76 the bear arrives (from below)
shot(9.76,11.8,t=>{const inn=back(ph(t,10.1,10.8));cam(kf(t,[[9.76,1.0],[11.8,1.18]]),540,800,boing(t,10.7,28,6)*12,()=>{shaft(540,560,330,'day');
 g.save();g.beginPath();g.arc(540,560,326,0,TAU);g.clip();bear(540,lerp(1500,850,inn),.95,{t,pose:'rim',ly:1});g.restore();beam(540,260,540,480,1600,.4);
 rabbit(540,1900,.8,{t,arms:'hug',eyes:'open',ear:.1,look:[0,-1],shiver:.6});snowfall(t,40,.45)})});
// 11.8 he looks down
shot(11.8,13.3,t=>{cam(kf(t,[[11.8,1.15],[13.3,1.32]]),540,740,0,()=>{shaft(540,700,520,'grey');bear(540,1120,1.3,{t,pose:'rim',ly:1,mouth:talk(t,12.8,13.3),tilt:kf(t,[[11.8,-.12],[12.6,.1]])});snowfall(t,50,.6)})});
// 13.3 "me too, I broke my leg"
shot(13.3,15.28,t=>{cam(kf(t,[[13.3,1.0],[15.28,1.14]]),540,820,0,()=>{shaft(540,660,430,'grey');bear(540,1000,1.05,{t,pose:t>13.9?'self':'rim',mouth:talk(t,13.3,15.2),mood:'calm',ly:0,tilt:.06});snowfall(t,50,.6);
 rabbit(540,1920,.75,{t,arms:'hug',eyes:'sad',ear:.35,look:[0,-1],shiver:1})})});
// 15.28 memory of last winter
shot(15.28,17.5,t=>{const x=lerp(280,640,ph(t,15.3,17.3));cam(kf(t,[[15.28,1.12],[17.5,1.0]]),540,1000,0,()=>{g.fillStyle=lg(0,0,0,1920,[[0,'#8fa3b8'],[.6,'#d9e2ea'],[.6001,'#eef3f8'],[1,'#b9c8d8']]);g.fillRect(-120,-120,1320,2160);
 for(let i=0;i<9;i++){const tx=(i*157+40)%1120,b=1100+(i%3)*30;path(`M${tx} ${b} l${(i%2)*10-5} ${-420-(i%4)*60}`,null,'#3a4250',26-i%3*5);for(let j=0;j<4;j++)path(`M${tx} ${b-140-j*90} l${j%2?90:-90} -70`,null,'#3a4250',9)}
 const lim=Math.abs(Math.sin(t*4.5))*46;bear(x,1420+lim,.78,{t,pose:'rim',mood:'sad',tilt:.16,mouth:talk(t,16.2,17.4)*.5});ell(x,1500,330,70,'#e6edf4');snowfall(t*2,240,.95)});g.fillStyle=rg(540,960,1150,[[0,'rgba(0,0,0,0)'],[.55,'rgba(20,30,50,0)'],[1,'rgba(12,18,32,.95)']]);g.fillRect(0,0,1080,1920)});
// 17.5 "and I survived" : proud
shot(17.5,18.3,t=>{cam(kf(t,[[17.5,1.3,outQ_],[17.75,1.1,outQ_],[18.3,1.18]]),540,900,boing(t,17.55,40,8)*22,()=>{shaft(540,700,500,'day');g.save();g.translate(540,760);for(let i=0;i<18;i++){g.rotate(TAU/18);path(`M0 240 L0 ${560+boing(t,17.55,18,4)*60}`,null,'rgba(255,240,200,.45)',22)}g.restore();
 bear(540,1180,1.15,{t,pose:'flex',mood:'proud',mouth:.5})});flash(.6-(t-17.5)*5)});
// 18.3 then left
shot(18.3,20.22,t=>{const u=ph(t,18.9,20.2);cam(kf(t,[[18.3,1.1],[20.22,1.0]]),540,800,0,()=>{shaft(540,560,330,'grey');g.save();g.beginPath();g.arc(540,560,326,0,TAU);g.clip();
 bear(lerp(540,940,u),850-Math.abs(Math.sin(t*7))*26*u+u*90,lerp(.92,.6,u),{t,pose:'wave',mouth:talk(t,18.3,19),mood:'calm',tilt:u*.3,lx:1});g.restore();rabbit(540,1900,.8,{t,arms:u>.3?'up':'down',eyes:'wide',mouth:u>.4?.5:0,ear:.2,look:[0,-1]});snowfall(t,50,.5)});dark(ph(t,19.7,20.22)*.3)});
// 20.22 alone, shivering in the dark
shot(20.22,22.02,t=>{cam(kf(t,[[20.22,1.0],[22.02,1.2]]),540,1250,0,()=>{well(t,1500,{light:kf(t,[[20.22,.55],[22,.2]]),tone:.75});
 rabbit(540,1560,1.15,{t,arms:'hug',hurt:true,eyes:'sad',ear:.6,shiver:2,look:[0,kf(t,[[20.5,-1],[21.6,1]])],tilt:.08});water(1470,t);mist(t,1440,.3);snowfall(t,60,.45)});dark(ph(t,20.6,22)*.25)});
// 22.02 close up: trembling in the darkness
shot(22.02,23.52,t=>{cam(kf(t,[[22.02,1.55],[23.52,1.8]]),540,1190,0,()=>{well(t,1500,{light:.3,tone:.65});rabbit(540,1560,1.2,{t,arms:'hug',eyes:t<22.9?'sad':'closed',mouth:t<22.9?.25:0,ear:.7,shiver:2.6,tear:t-22.2,look:[0,1]});snowfall(t,50,.5)});
 g.fillStyle=rg(540,900,lerp(1100,640,ph(t,22.4,23.5)),[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,4,.96)']]);g.fillRect(0,0,1080,1920)});
// 23.52 he did not need a story about another's pain
shot(23.52,26.74,t=>{const gone=ph(t,26.0,26.6);cam(kf(t,[[23.52,1.0],[26.74,1.1]]),540,900,boing(t,26.05,40,7)*16,()=>{well(t,1500,{light:.35,tone:.7});
 bubble(540,560+gone*500,390*back(ph(t,23.6,24.1))+1,330*back(ph(t,23.6,24.1))+1,900,120,1-gone);
 g.save();g.globalAlpha=1-gone;if(t>23.9){bear(560,690+gone*500,.55,{t,pose:'self',mouth:talk(t,23.9,26),mood:'proud'})}g.restore();
 if(gone>0){const q=rng(3);for(let i=0;i<30;i++){const a=q()*TAU,v=200+q()*600;const px=540+Math.cos(a)*v*gone,py=560+Math.sin(a)*v*gone+gone*gone*500;path(`M${px} ${py} l${30+q()*40} ${q()*30} l${-q()*40} ${30+q()*30} Z`,'#f3efe4',INK,5)}}
 rabbit(540,1700,1.0,{t,arms:'hug',eyes:'closed',ear:.7,shiver:1.2,tilt:.12});water(1640,t)})});
// 26.74 what he needed: a rope
shot(26.74,28.42,t=>{const y=kf(t,[[26.9,-100],[27.9,1120,x=>back(x)*.6+x*.4]]);cam(kf(t,[[26.74,1.05],[28.42,1.22]]),540,1000,0,()=>{wall(1.25);beam(540,230,540,460,1600,1);glow(540,y,460,'#ffd98a',.6);
 rope(560,-200,540,y,Math.sin(t*6)*30);inkParts([{p:E(540,y+46,46,58),c:'#a8854c'}],14);ell(540,y+46,22,30,'#0b0b10');
 rabbit(540,1760,1.05,{t,arms:'up',eyes:'wide',mouth:.4,ear:0,look:[0,-1]});water(1690,t);sparkle(t,540,y,240,14)})});
// 28.42 a hand
shot(28.42,29.4,t=>{const k=back(ph(t,28.45,29.0));cam(kf(t,[[28.42,1.1],[29.4,1.25]]),540,960,0,()=>{wall(1.3);glow(540,700,700,'#ffd98a',.65);
 inkParts([{p:P2(`M1000 -200 Q${760} ${260} ${lerp(820,610,k)} ${lerp(200,700,k)}`),c:B1,w:190},{p:E(lerp(820,600,k),lerp(220,740,k),124,104,-.5),c:B1}],16);
 for(let i=0;i<4;i++)path(`M${lerp(820,600,k)-90+i*52} ${lerp(220,740,k)+56+Math.abs(i-1.5)*-8} q-12 40 -26 58`,null,'#e2d4b6',15);
 inkParts([{p:P2(`M120 2100 Q260 1500 ${lerp(300,500,k)} ${lerp(1300,900,k)}`),c:FUR,w:130},{p:E(lerp(300,505,k),lerp(1300,880,k),86,76),c:BELLY}],14);
 for(let i=-1;i<2;i++)ell(lerp(300,505,k)+i*46,lerp(1300,880,k)-34,17,20,PINK);sparkle(t,550,800,300,16)})});
// 29.4 help, now
shot(29.4,30.94,t=>{cam(kf(t,[[29.4,1.3,outQ_],[29.7,1.02,outQ_],[30.94,1.12]]),540,960,boing(t,29.45,44,6)*30,()=>{shaft(540,620,400,'day');g.save();g.translate(540,620);g.rotate(t*.4);for(let i=0;i<20;i++){g.rotate(TAU/20);path('M0 420 L-36 1500 L36 1500 Z','rgba(255,225,150,.2)')}g.restore();
 bear(540,900,.82,{t,pose:'hold',mood:'wide',mouth:.4});rope(540,930,540,1500,Math.sin(t*5)*24);
 rabbit(540,1780,.9,{t,arms:'up',eyes:'wide',mouth:talk(t,29.5,30.9),ear:0})});flash(.8-(t-29.4)*4,'255,230,170')});
// 30.94 many do this to us
shot(30.94,33.84,t=>{cam(kf(t,[[30.94,1.0],[33.84,1.14]]),540,1150,0,()=>{hills(0);
 for(let i=0;i<5;i++){const d=i%2?1:-1,x=((i*330+d*(t-30.94)*150+200)%1500+1500)%1500-200;g.save();g.translate(x,1250+(i%3)*40);g.scale(.52,.52);standing(0,0,{t:t+i,dir:d,walk:1,seed:i,c:'#8f929b'});g.restore()}
 rock(470,1720,1.15);sitting(440,1720,1,{t,c:'#e8c33c',mood:'sad',lean:40,hd:44,nod:14,handL:[120,-480],elbL:[170,-330],seed:2});mist(t,1180,.22)})});
// 33.84 you tell them you hurt
const pairT=(t,a,b)=>{office();};
shot(33.84,35.64,t=>{cam(kf(t,[[33.84,1.3],[35.64,1.12]]),360,1150,0,()=>{office();
 sitting(230,1580,1,{t,c:'#d9b99a',mood:'sad',mouth:talk(t,34.0,35.5),handR:[120,-420],elbR:[60,-280],lean:20,seed:1});sitting(860,1580,-1,{t,seed:4});table(545,1330)})});
// 35.64 they compare
shot(35.64,38.54,t=>{cam(kf(t,[[35.64,1.0],[38.54,1.1]]),560,1000,boing(t,37.55,36,7)*24,()=>{office();
 const talkB=talk(t,35.7,38.4),k=back(ph(t,36.8,37.3)),K=back(ph(t,37.55,38.0));
 sitting(230,1620,1,{t,c:'#d9b99a',mood:'sad',hd:t>37.6?50:0,nod:t>37.6?14:0,seed:1});
 sitting(850,1620,-1,{t,mood:'talk',mouth:talkB,lean:40,handR:[60+Math.sin(t*8)*20,-400],elbR:[-20,-270],handL:[200,-640-Math.sin(t*6)*30],elbL:[150,-450],seed:4});table(540,1370);
 if(k>0){boulder(330,640,.55*k);}if(K>0){boulder(760,520,1.75*K)}})});
// 38.54 you ask for help, they give advice
shot(38.54,42.14,t=>{const pap=back(ph(t,40.9,41.4));cam(kf(t,[[38.54,1.18],[40.9,1.02],[42.14,1.12]]),540,1150,0,()=>{hills(0);rock(230,1680,1);rock(860,1680,1);
 sitting(230,1680,1,{t,c:'#d9b99a',mood:'sad',mouth:talk(t,38.7,39.8),handR:t<40.9?[330,-400-Math.sin(t*4)*16]:null,elbR:t<40.9?[180,-340]:null,lean:36,seed:1,tear:t-41.2});
 sitting(860,1680,-1,{t,mood:'talk',mouth:t>40?talk(t,40,42.1):0,handL:t>40.3?[170,-660-Math.abs(Math.sin(t*7))*30]:null,elbL:t>40.3?[140,-420]:null,handR:pap>0?[300,-380]:null,elbR:pap>0?[180,-300]:null,seed:4});
 if(pap>0){g.save();g.translate(560,1270);g.rotate(-.12+boing(t,41.3,18,5)*.1);g.scale(pap,pap);inkParts([{p:P2('M-90 -120 L90 -120 L90 110 L-90 110 Z'),c:'#f3efe4'}],12);for(let i=0;i<6;i++)path(`M-60 ${-80+i*30} h${i%2?100:120}`,null,'#55505a',8);g.restore()}
 if(t>40.3)for(let i=0;i<4;i++){const k=((t-40.3)*.8+i/4)%1;g.save();g.globalAlpha=Math.sin(k*Math.PI);bubble(760-k*200+i*40,760-k*330,70,48,800-k*180,850-k*330);path(`M${730-k*200+i*40} ${750-k*330} h60 m-52 20 h40`,null,INK,7);g.restore()}})});
// 42.14 pain is not a competition
shot(42.14,45.12,t=>{const no=back(ph(t,43.4,43.9));cam(kf(t,[[42.14,1.0],[45.12,1.14]]),540,1150,boing(t,44.2,40,7)*26,()=>{hills(0);
 [[190,'#d7d8dc',1],[540,'#d9b99a',2],[890,'#a9acb6',3]].forEach(([x,c,i])=>{const y=1620+(i===2?-40:0);g.save();g.translate(x,y);g.scale(.72,.72);const w=Math.sin(t*8+i)*14;boulder(20,-830+Math.abs(w),1.15+i*.16);
  standing(0,w*.4,{t,c,seed:i,mood:'sad',walk:.5,pace:5+i,lean:30,elbL:[-120,-640],handL:[-60,-760+w],elbR:[150,-640],handR:[100,-760+w]});g.restore()});
 path('M-80 1700 L1160 1700',null,'rgba(240,240,240,.5)',10);
 if(no>0){g.save();g.translate(540,620);g.scale(no,no);g.rotate(boing(t,44.2,20,5)*.08);for(const [w,c] of [[96,INK],[64,'#c53b3b']])path('M-190 -190 L190 190 M190 -190 L-190 190',null,c,w);g.restore()}})});
// 45.12 the drowning one does not need a lecture
shot(45.12,48.52,t=>{const lv=1330;cam(kf(t,[[45.12,1.2],[46.3,1.0],[48.52,1.08]]),kf(t,[[45.12,360],[46.3,540]]),1150,0,()=>{hills(0);
 // lecturer on the bank
 inkParts([{p:P2('M560 700 L1000 700 L1000 1010 L560 1010 Z'),c:'#f3efe4'}],16);path('M620 800 q40 -50 80 0 t80 0 t80 0 t80 0',null,'#3f6a8a',12);ell(700,890,30,30,INK);path('M730 900 l90 20 m-60 -10 l-30 50 m60 -44 l40 -46',null,INK,14);path(`M600 960 h${clamp((t-46.7)*220,0,340)}`,null,'#55505a',10);
 standing(900,1560,{t,dir:-1,mood:'talk',mouth:t>46.3?talk(t,46.3,48.4):0,elbL:[-130,-520],handL:[-230,-650+Math.sin(t*5)*40],seed:4});
 g.fillStyle='#4a3f36';path('M660 1560 L1200 1540 L1200 2040 L720 2040 Z','#453a32',INK,10);
 const bob=Math.sin(t*5)*40;g.save();g.translate(300,lv+bob);man({t,c:'#d9b99a',mood:'sad',mouth:.8,seed:1,face:1,turn:12,j:{sh:[0,40],hip:[-20,260],head:[10,-90],kneeL:[-90,360],footL:[-60,470],kneeR:[60,370],footR:[90,480],elbL:[-150,-40],handL:[-190+Math.sin(t*9)*40,-220],elbR:[150,-30],handR:[200-Math.sin(t*9)*40,-230]}});g.restore();
 g.save();g.beginPath();g.ellipse(250,lv+330,460,390,0,0,TAU);g.clip();water(lv,t*1.6,.96);g.restore();
 for(let i=0;i<14;i++){const k=(t*1.7+i/14)%1;ell(300+Math.cos(i*2.4)*(70+k*190),lv-k*130*Math.abs(Math.sin(i))+k*k*150,8,11,`rgba(215,238,255,${1-k})`)}})});
// 48.52 no need to be strong
shot(48.52,50.46,t=>{cam(kf(t,[[48.52,1.0],[50.46,1.18]]),540,1150,boing(t,49.9,30,6)*14,()=>{hills(0);const sag=ph(t,48.8,50.3);
 g.save();boulder(540,760+sag*190+n1(t*18)*8,1.9);g.restore();standing(540,1650+sag*20,{t,c:'#d9b99a',mood:'sad',tear:t-49.2,bend:30*sag,elbL:[-170,-620+sag*180],handL:[-110,-790+sag*200],elbR:[170,-620+sag*180],handR:[110,-790+sag*200],seed:1})})});
// 50.46 to be strong -> lets go, sits
shot(50.46,52.2,t=>{const f=ph(t,51.2,51.8);cam(kf(t,[[50.46,1.18],[52.2,1.05]]),540,1200,boing(t,51.8,42,6)*34,()=>{hills(0);boulder(lerp(540,860,f),lerp(930,1600,f*f),1.6);
 if(f<.5)standing(540,1670,{t,c:'#d9b99a',mood:'closed',bend:36,elbL:[-170,-440],handL:[-110,-590],elbR:[170,-440],handR:[110,-590],seed:1});else{rock(330,1690);sitting(300,1690,1,{t,c:'#d9b99a',mood:'closed',hd:50,lean:30,seed:1})}})});
// 52.2 only someone who sees him
shot(52.2,53.94,t=>{const k=ph(t,52.2,53.3);cam(kf(t,[[52.2,1.0],[53.94,1.16]]),540,1200,0,()=>{hills(1);rock(250,1690);rock(830,1690);
 sitting(250,1690,1,{t,c:'#d9b99a',mood:'sad',hd:kf(t,[[53.2,50],[53.8,0]]),lean:24,seed:1});
 if(k<.96){g.save();standing(lerp(1250,860,k),1690,{t,dir:-1,walk:1-ph(t,53,53.3),mood:'soft',seed:4});g.restore()}else sitting(830,1690,-1,{t,mood:'soft',lean:36,seed:4})})});
// 53.94 and listens
shot(53.94,55.0,t=>{cam(kf(t,[[53.94,1.35],[55.0,1.5]]),540,1180,0,()=>{hills(1);rock(250,1690);rock(830,1690);
 sitting(250,1690,1,{t,c:'#d9b99a',mood:'sad',mouth:talk(t,54,55),lean:30,seed:1});sitting(830,1690,-1,{t,mood:'soft',lean:56+boing(t,54.3,9,3)*14,hd:boing(t,54.5,9,3)*20,seed:4})})});
// 55.0 reaches out before it is too late
shot(55.0,57.45,t=>{const k=back(ph(t,55.1,55.9));cam(kf(t,[[55.0,1.22],[57.45,1.0]]),540,1150,0,()=>{hills(1);glow(540,1360,620,'#ffb060',.3+.3*ph(t,55.8,56.6));rock(250,1690);rock(830,1690);
 sitting(250,1690,1,{t,c:'#d9b99a',mood:t>56?'soft':'sad',lean:30+k*20,handR:[lerp(168,292,k),lerp(-214,-330,k)],elbR:[lerp(110,170,k),lerp(-296,-290,k)],seed:1});
 sitting(830,1690,-1,{t,mood:'soft',lean:40+k*20,handR:[lerp(168,292,k),lerp(-214,-330,k)],elbR:[lerp(110,170,k),lerp(-296,-290,k)],seed:4});
 if(k>.95){sparkle(t,540,1360,190,16)}mist(t,1220,.18)})});
function outQ_(k){k=clamp(k);return 1-(1-k)*(1-k)}

// ---------- word captions ----------
const WORDS=[[0,'سقط'],[.58,'الأرنب'],[1.16,'في'],[1.6,'بئر'],[2.16,'مظلمة'],[3.14,'كسرت'],[3.66,'ساقه'],[4.36,'والماء'],[4.96,'البارد'],[5.5,'يرتفع'],[6.36,'صرخ:'],[7.2,'ساعدوني'],[8.14,'لا'],[8.3,'أستطيع'],[8.76,'الخروج'],[9.76,'جاء'],[10.16,'الدب'],[10.82,'ونظر'],[11.8,'من'],[12.04,'الأعلى'],[12.78,'قال:'],[13.3,'أنا'],[14,'أيضاً'],[14.62,'كسرت'],[14.92,'ساقي'],[15.28,'يوماً'],[16.12,'وتحملت'],[17.5,'ونجوت'],[18.3,'ثم'],[19.14,'رحل'],[20.22,'ترك'],[20.66,'الأرنب'],[21.12,'وحيداً'],[22.02,'يرتجف'],[22.64,'في'],[22.74,'الظلام'],[23.52,'لم'],[23.98,'يكن'],[24.2,'يحتاج'],[24.66,'قصة'],[25.2,'عن'],[25.58,'ألم'],[25.88,'غيره'],[26.74,'كان'],[27.04,'يحتاج'],[27.52,'حبلاً'],[28.42,'يداً'],[29.4,'نجدةً'],[30.2,'الآن'],[30.94,'هكذا'],[31.72,'يفعل'],[32.32,'كثيرون'],[33.16,'بنا'],[33.84,'تخبرهم'],[34.44,'أنك'],[34.86,'تتألم'],[35.64,'فيقارنون'],[36.78,'ألمك'],[37.54,'بألمهم'],[38.54,'تطلب'],[39.06,'العون'],[39.8,'فيعطونك'],[40.98,'نصيحة'],[42.14,'الألم'],[43.36,'ليس'],[44.16,'مسابقة'],[45.12,'ومن'],[45.48,'يغرق'],[46.04,'لا'],[46.34,'يحتاج'],[46.7,'محاضرة'],[47.28,'عن'],[47.5,'السباحة'],[48.52,'أحياناً'],[49.3,'لا'],[49.44,'يحتاج'],[49.86,'الإنسان'],[50.46,'أن'],[50.84,'يكون'],[51.12,'قوياً'],[52.2,'يحتاج'],[52.62,'فقط'],[52.98,'من'],[53.18,'يراه'],[53.94,'ويسمعه'],[55,'ويمد'],[55.46,'يده'],[56.02,'قبل'],[56.46,'فوات'],[56.9,'الأوان']];
function caption(t){let i=-1;while(i+1<WORDS.length&&WORDS[i+1][0]<=t)i++;if(i<0)return;const [a,w]=WORDS[i],k=.82+.18*back((t-a)/.14);
 X.save();X.translate(540,t>30.9?800:1010);X.scale(k,k);X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.font='800 104px Tajawal';X.lineJoin='round';X.lineWidth=20;X.strokeStyle='#0b090f';X.strokeText(w,0,0);X.fillStyle='#fff';X.fillText(w,0,0);X.restore()}
const DUR=57.45;
function frame(t){let i=SHOTS.findIndex(s=>t<s[1]);if(i<0)i=SHOTS.length-1;g=X;X.setTransform(1,0,0,1,0,0);SHOTS[i][2](t);X.setTransform(1,0,0,1,0,0);g=X;
 X.save();X.globalCompositeOperation='overlay';X.globalAlpha=.2;X.fillStyle=X.createPattern(grain,'repeat');X.fillRect(0,0,W,H);X.restore();
 X.fillStyle=rg(540,960,1200,[[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,0)'],[1,'rgba(4,3,10,.68)']]);X.fillRect(0,0,W,H);
 caption(t);const f=(t-(DUR-.3))/.3;if(f>0){X.fillStyle=`rgba(0,0,0,${clamp(f)})`;X.fillRect(0,0,W,H)}}
