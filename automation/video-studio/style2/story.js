// Scenes of «فهمنا يا دكتور», timed to the narration.
const EPV={1:36.52,2:42.55,3:41.8},CARD=2.5,epDur=n=>+(EPV[n]+CARD+1).toFixed(2);
let TITLE='فهمنا يا دكتور';
const INK='#1a1420',X=g;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ph=(t,a,b)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)},back=t=>{t=clamp(t);const k=1.7;return 1+(k+1)*(t-1)**3+k*(t-1)**2};
function line(d,w,col=INK){g.save();g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';g.stroke(typeof d==='string'?P(d):d);g.restore()}
const talking=(t,a,b)=>t>=a&&t<b&&EPW[window.EP].some(([x,y])=>t>=x&&t<y)?.3+.7*Math.abs(Math.sin(t*13)):0;
function outlined(s,x,y,size,col='#fff',lw){g.font=`800 ${size}px Tajawal, sans-serif`;g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw||size*.2;g.strokeStyle=INK;g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
function fit(s,x,y,size,max,col){g.font=`800 ${size}px Tajawal, sans-serif`;const w=g.measureText(s).width;outlined(s,x,y,w>max?size*max/w:size,col)}
function tag(s,y,a,col='#ffd36a',size=92){if(a<=0)return;g.save();g.font=`800 ${size}px Tajawal, sans-serif`;const w=Math.min(980,g.measureText(s).width+90);g.translate(540,y);const k=back(a);g.scale(k,k);g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=24;g.shadowOffsetY=10;fill(P(`M${-w/2} ${-size*.85}h${w}v${size*1.7}h${-w}Z`),col);g.shadowColor='transparent';line(`M${-w/2} ${-size*.85}h${w}v${size*1.7}h${-w}Z`,7);g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.fillText(s,0,4,w-60);g.restore()}
function bubble(x,y,rx,ry,tx,ty,a,fn){if(a<=0)return;g.save();g.translate(x,y);const k=back(a);g.scale(k,k);const p=E(0,0,rx,ry);g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=20;fill(p,lg(0,-ry,0,ry,['#1b2440','#0a0e1c']));g.shadowColor='transparent';line(p,6,'#c9952b');fill(E(tx*.8,ty*.8,22,18),'#141b32');line(E(tx*.8,ty*.8,22,18),5,'#c9952b');fill(E(tx,ty,11,9),'#141b32');line(E(tx,ty,11,9),4,'#c9952b');g.save();g.clip(p);fn();g.restore();g.restore()}
function brandBar(n){fill(P('M130 1712h820v164h-820Z'),'rgba(13,23,48,.92)');line('M130 1712h820v164h-820Z',4,'#c9952b');g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#fff';g.font='800 50px Tajawal, sans-serif';g.fillText(TITLE,590,1756);
 fill(E(280,1756,34,34),'#ffd36a');g.direction='ltr';g.fillStyle=INK;g.font='800 46px sans-serif';g.fillText(String(n),280,1759);g.direction='rtl';g.fillStyle='#ffd36a';g.font='800 40px Tajawal, sans-serif';g.fillText('تميّز 10X',800,1832);g.direction='ltr';g.fillStyle='#fff';g.font='800 36px sans-serif';g.fillText('www.tamayuz10x.com',420,1835);fill(E(676,1832,7,7),'#c9952b')}
function icon(x,y,col,name,d,a){const k=back(a);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);fill(E(0,0,100,100),col);line(E(0,0,100,100),10);for(const p of d){fill(P(p),'#fff');line(p,6)}outlined(name,0,156,56);g.restore()}
function backCard(){g.fillStyle=lg(0,0,0,1920,[[0,'#07080d'],[.5,'#0b0d15'],[1,'#030304']]);g.fillRect(0,0,W,H);const r=g.createRadialGradient(540,560,20,540,560,620);r.addColorStop(0,'rgba(201,149,43,.25)');r.addColorStop(1,'rgba(201,149,43,0)');g.fillStyle=r;g.fillRect(0,0,W,H);line('M48 48h984v1824h-984Z',6,'#c9952b')}
function endCard(t,n){backCard();const k=back(clamp(t/.35));g.save();g.translate(540,480);g.scale(k,k);fill(E(0,0,188,188),'#c9952b');g.save();g.clip(E(0,0,176,176));g.drawImage(window.photo,-176,-176,352,352);g.restore();g.restore();
 outlined('الدكتور علاء محمد أحمد',540,750,78);outlined('قناة وموقع تميّز 10X',540,890,62,'#ffd36a');g.fillStyle='#fff';g.fillRect(170,950,740,110);g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.font='800 56px sans-serif';g.fillStyle='#14233f';g.fillText('www.tamayuz10x.com',540,1007);
 icon(800,1270,'#d2424c','إعجاب',['M-44 -4 H-22 V52 H-44 Z','M-14 52 V-2 C8 -18 10 -44 14 -58 C38 -58 40 -30 30 -10 L52 -10 C68 -10 66 14 56 16 C68 24 60 40 50 40 C58 52 44 56 34 52 Z'],clamp((t-.15)/.3));icon(540,1270,'#2f7fb8','تعليق',['M-54 -46 H54 Q62 -46 62 -36 V22 Q62 32 52 32 H0 L-32 58 V32 H-52 Q-62 32 -62 22 V-36 Q-62 -46 -54 -46 Z'],clamp((t-.27)/.3));icon(280,1270,'#3f8f5a','مشاركة',['M8 -58 L68 -6 L8 46 V18 C-28 16 -50 30 -66 56 C-66 4 -36 -30 8 -30 Z'],clamp((t-.39)/.3));
 if(n<3){outlined('أكمل معنا',540,1590,120,'#ffd36a');outlined(`الحلقة ${n+1}`,540,1720,58)}else outlined('تابع تميّز 10X',540,1620,110,'#ffd36a')}
function refCard(){backCard();outlined('المراجع',540,560,88,'#ffd36a');g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#eef2ff';g.font='600 34px sans-serif';['AHRQ, Health Literacy Universal Precautions','Toolkit, Tool 5: Teach-Back.','','Kessels, R. P. C. (2003). Patients\u2019 memory','for medical information. J R Soc Med 96:219.','','MedlinePlus: Warfarin.','NHS: Warfarin and other medicines.'].forEach((l,i)=>g.fillText(l,540,760+i*62))}
let grain;function finish(){const v=g.createRadialGradient(540,1050,520,540,1000,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(30,10,20,.5)');g.fillStyle=v;g.fillRect(0,0,W,H);
 if(!grain){grain=document.createElement('canvas');grain.width=grain.height=400;const ng=grain.getContext('2d'),id=ng.createImageData(400,400);s=5;for(let i=0;i<id.data.length;i+=4){const q=80+R()*170;id.data.set([q,q,q,255],i)}ng.putImageData(id,0,0)}
 g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.18;g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,W,H);g.restore()}
// ---------- places ----------
const CACHE=new Map();
function cached(key,fn){let c=CACHE.get(key);if(!c){const m=g.getTransform();c=document.createElement('canvas');c.width=W;c.height=H;const keep=document.createElement('canvas');keep.width=W;keep.height=H;keep.getContext('2d').drawImage(cv,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);s=[...key].reduce((a,ch)=>(a*31+ch.charCodeAt(0))%2147483646,9)+1;fn();c.getContext('2d').drawImage(cv,0,0);g.clearRect(0,0,W,H);g.drawImage(keep,0,0);g.restore();g.setTransform(m);CACHE.set(key,c)}g.drawImage(c,0,0)}
function sky(){fill(P('M0 0H1080V1920H0Z'),lg(0,0,0,1100,['#07070d','#10101c','#221e30']));for(let i=0;i<110;i++){g.globalAlpha=U(.2,.8);const r=U(1,2.6);fill(E(U(0,1080),U(0,620),r,r),'#fff')}g.globalAlpha=1}
function city(y=0){house(-40,560+y,260,640,'#23222f',.3);house(190,700+y,250,500,'#2c2a38',.45);house(420,610+y,270,590,'#24232f',.25);house(670,730+y,200,470,'#2e2b3a',.5);house(850,520+y,280,680,'#262432',.4)}
function ground(){fill(P('M0 1200H1080V1920H0Z'),lg(0,1200,0,1920,['#34313c','#141319']));for(let y=1215,r=0;y<1920;y+=34+r*3,r++)for(let x=-(r%2)*40;x<1080;x+=86+r*5){g.fillStyle=`rgba(255,255,255,${U(.02,.07)})`;g.beginPath();g.roundRect(x+4,y,76+r*5,26+r*3,9);g.fill()}fill(P('M0 1196h1080v14H0Z'),'#57525e')}
function room(wall){fill(P('M0 0H1080V1920H0Z'),lg(0,0,0,1400,wall));
 g.save();fill(P('M150 420h780v560h-780Z'),'#0b0b14');g.beginPath();g.rect(150,420,780,560);g.clip();for(let i=0;i<60;i++){g.globalAlpha=U(.3,.9);fill(E(U(150,930),U(430,640),2,2),'#fff')}g.globalAlpha=1;house(150,700,210,300,'#23222f',.45);house(380,620,240,380,'#2c2a38',.4);house(640,760,190,240,'#24232f',.5);house(850,660,200,340,'#2e2b3a',.4);g.restore();
 line('M150 420h780v560h-780Z M410 420V980 M670 420V980',16,'#4a3a44');fill(P('M120 980h840v34h-840Z'),'#5a4750');
 fill(P('M0 1330H1080V1920H0Z'),lg(0,1330,0,1920,['#3a2c30','#171115']));line('M0 1330H1080',10,'#57424a');for(const y of [1420,1540,1700])line(`M0 ${y}H1080`,3,'rgba(0,0,0,.45)')}
// the house rule: a crescent, never a cross
function crescent(x,y,r,c){g.save();g.translate(x,y);g.rotate(-.35);const p=new Path2D();p.arc(0,0,r,.62,TAU-.62);p.arc(r*.34,0,r*.74,TAU-.9,.9,true);p.closePath();fill(p,c);g.restore()}
const places={
 street:()=>{sky();city();ground();fill(P('M958 700h16v560h-16Z'),'#0e0d14');glow(966,690,300,'rgba(255,180,80,.45)');fill(E(966,690,28,34),'#ffd58a')},
 clinic:()=>{room(['#1d2233','#2b3148']);crescent(130,196,62,'#3fb877');glow(540,200,520,'rgba(255,200,120,.28)')},
 home:()=>{room(['#2a1f2e','#40303c']);glow(960,1050,520,'rgba(255,170,80,.35)');fill(P('M930 1060h90l24 80h-138Z'),'#ffcf7a');line('M975 1140V1330',14,'#4a3a44')},
 er:()=>{room(['#14262a','#21393d']);fill(E(135,200,78,78),'#b8323c');crescent(135,200,50,'#ffffff');g.direction='rtl';g.textAlign='center';g.fillStyle='#fff';g.font='800 56px Tajawal';g.fillText('الطوارئ',540,300)}};
const place=k=>cached('place-'+k,places[k]);
const dim=a=>{g.fillStyle=`rgba(8,6,16,${a})`;g.fillRect(-540,-960,2160,3840)};
const red=a=>{g.fillStyle=`rgba(190,30,30,${a})`;g.fillRect(-540,-960,2160,3840)};
function cam(z,cx,cy,fn){g.save();g.translate(540,960);g.scale(z,z);g.translate(-clamp(cx,540/z,1080-540/z),-clamp(cy,960/z,1920-960/z));fn();g.restore()}
// ---------- people ----------
const who=(id,x,floor,o={})=>{const t=window.T,talk=o.talk||0;s=5;figure(x,floor,{...CAST[id],...o,open:talk,blink:((t+x*.013)%3.4)<.12,bob:Math.sin(t*2.2+x)*3,tilt:(o.tilt||0)+(talk?Math.sin(t*9)*.035:Math.sin(t*1.4+x)*.015)})};
const nod=(t,off=0)=>Math.max(0,Math.sin(t*7+off))*.2;
function box(x,y,name,col,k=1){g.save();g.translate(x,y);g.scale(k,k);solid(P('M-52 -110h104v110h-104Z'),['#e8eef6','#aab4c4','#ffffff'],[-52,-110,104,110]);fill(P('M-52 -88h104v30h-104Z'),col);outlined(name,0,-30,name.length>7?20:26,'#fff',6);g.restore()}
function pill(x,y,k,col='#e2554a',halo){if(halo)glow(x,y,130*k,'rgba(255,60,50,.75)');g.save();g.translate(x,y);g.rotate(-.6);g.scale(k,k);fill(P('M-34 -17H0V17H-34A17 17 0 0 1 -34 -17Z'),col);fill(P('M0 -17H34A17 17 0 0 1 34 17H0Z'),'#f4efe6');line(P('M-34 -17H34A17 17 0 0 1 34 17H-34A17 17 0 0 1 -34 -17Z M0 -17V17'),4,'rgba(20,10,20,.6)');g.restore()}
function table(x=520){g.save();g.filter='blur(14px)';fill(E(x,1520,200,26),'rgba(0,0,0,.6)');g.restore();fill(P(`M${x-12} 1220h24v290h-24Z`),'#18141c');fill(E(x,1512,90,16),'#18141c');solid(E(x,1215,170,34),['#e8ddcc','#a99a84','#fff6e6'],[x-170,1181,340,68])}
// the consultation: doctor on the left, family on the right
function consult(o={},bg='clinic'){place(bg);who('mother',500,1400,{k:.9,dir:-1,hand:[84,-390],hand2:[96,-330],...o.mo});chair(170,1500,1);chair(910,1500,-1);
 who('doctor',170,1500,{sit:true,k:1.02,hand:[192,-430],hand2:[186,-330],...o.dr});who('father',910,1500,{sit:true,dir:-1,...o.fa});who('daughter',705,1540,{dir:-1,k:.94,hand:[108,-340],...o.da});table();box(500,1205,'وارفارين','#c8443c',.9)}
// close-up of one person; extra drawn around them by fn
function portrait(id,bg,o={},z=1){place(bg);g.save();g.translate(540,1240);g.scale(z,z);who(id,0,900*1,{k:1.75,hand:[120,-330],...o});g.restore()}
const tick=(x,y,k)=>{fill(E(x,y,46*k,46*k),'#3f9a5a');line(`M${x-22*k} ${y} l${16*k} ${18*k} l${30*k} ${-36*k}`,12*k,'#fff')};
function bubble2(x,y,rx,ry,tx,ty,a,fn){bubble(x,y,rx,ry,tx,ty,a,fn)}
const mini=(id,x,y,k,o={})=>who(id,x,y,{k,...o});
// the bed in the emergency room / bedroom
function bed(o={}){fill(P('M90 1240h60v330h-60Z M930 1330h50v240h-50Z'),'#6a7a86');solid(P('M120 1360h850v90h-850Z'),['#d8e2ea','#9fb0c0','#ffffff'],[120,1360,850,90]);
 g.save();g.translate(500,1330);g.rotate(-1.28);who('father',0,330,{k:.98,hand:[60,-330],hand2:[40,-300],...o});g.restore();
 solid(P('M360 1300Q620 1250 940 1300V1430H360Z'),['#5f8fa0','#39606e','#8ab8c8'],[360,1260,580,170]);line('M130 1450V1570 M950 1450V1570',20,'#6a7a86')}
const SC={1:[],2:[],3:[]};const add=(n,a,fn)=>SC[n].push([a,fn]);
const gold='#ffd36a',cream='#fffaf0',coral='#ff9a7a';
// ---------- episode 1 ----------
const giving=(t,name,halo)=>{place('home');who('father',800,1560,{dir:-1,k:1.35,mood:halo?'sad':'happy',hand:[120,-330]});who('daughter',270,1580,{k:1.3,mood:'happy',hand:[190,-400]});pill(538,1052,1.5,'#e2554a',halo);if(name)tag(name,560,1,cream,58)};
add(1,0,t=>{cam(lerp(1,1.12,ph(t,0,3)),540,1100,()=>giving(t));tag('حبّة لتخفّف ألمه',400,ph(t,.4,.8),gold,84)});
add(1,3.1,t=>{cam(lerp(1.3,1.55,ph(t,3.1,5.1)),560,1050,()=>giving(t,null,true));tag('…فصارت هي الخطر',400,ph(t,3.2,3.6),coral,86)});
add(1,5.14,t=>{cam(lerp(1,1.1,ph(t,5.1,10)),500,1150,()=>consult({dr:{talk:talking(t,6,10),hand:[192,-430+Math.sin(t*(t>9?16:6))*30]},mo:{mood:'calm'},da:{mood:'calm'},fa:{mood:'calm'}}));tag(t<9.1?'دواء سيولة: وارفارين':'وبسرعة…',400,ph(t,t<9.1?7.2:9.14,t<9.1?7.6:9.4),gold,78)});
add(1,10.14,t=>{cam(1.8,240,1010,()=>consult({dr:{talk:talking(t,10.3,11.7),mood:'happy',hand:[150,-520]}}));tag('واضح؟',400,ph(t,10.9,11.2),gold,130)});
add(1,11.7,t=>{cam(lerp(1.75,1.9,ph(t,11.7,14.3)),690,1070,()=>consult({da:{mood:'happy',talk:talking(t,12.8,14.3),tilt:nod(t)},dr:{mood:'happy'}}));tag('فهمنا يا دكتور',400,ph(t,12.9,13.3),gold,96)});
add(1,14.32,t=>{portrait('daughter','clinic',{mood:'sad',dir:-1},lerp(1,1.08,ph(t,14.3,18.2)));for(const [x,y,z,a] of [[180,720,130,14.8],[880,640,170,15.4],[830,980,100,16]])if(t>a)outlined('؟',x,y+Math.sin(t*3+x)*14,z*back(ph(t,a,a+.4)),gold);tag('خجلتْ أن تسأل',300,ph(t,16.6,17),cream,82)});
add(1,18.2,t=>{place('street');for(let i=0;i<4;i++)who(['mother','father','daughter','doctor'][i],900-i*220,1500,{k:.85,dir:-1,mood:'sad',coat:['#3a3a4a','#24242f','#55556a'],pants:['#2a2a36','#17171f','#404050'],veil:i%2?undefined:['#4a4a5a','#2c2c38','#66667a'],hand:[60,-330]});dim(.25);tag('والمرضى ينتظرون',420,ph(t,18.4,18.8),cream,80)});
add(1,20.1,t=>{portrait('mother','clinic',{mood:'calm'},lerp(1,1.06,ph(t,20.1,23.2)));bubble2(770,560,230,200,-170,260,ph(t,20.8,21.2),()=>{mini('daughter',-30,250,.55,{mood:'happy'});tick(110,-60,1.1)});tag('ظنّت أن ابنتها فهمت',260,ph(t,22.2,22.6),gold,70)});
add(1,23.16,t=>{portrait('father','clinic',{mood:'calm',dir:-1},lerp(1,1.06,ph(t,23.2,26)));bubble2(300,540,250,200,190,270,ph(t,23.5,23.9),()=>{mini('mother',-100,250,.5,{mood:'happy'});mini('daughter',90,250,.5,{mood:'happy'});tick(-110,-120,.8);tick(120,-120,.8)});tag('وظنّ أنهما فهمتا',260,ph(t,25.2,25.6),gold,74)});
add(1,26.04,t=>{cam(lerp(1,1.15,ph(t,26,30)),600,1150,()=>{place('home');chair(720,1560,-1);who('father',720,1560,{sit:true,dir:-1,k:1.3,mood:'sad',hand:[150,-235],hand2:[120,-250],tilt:.08});glow(580,1250,90+Math.sin(t*8)*20,'rgba(255,70,50,.7)')});tag('بعد أسبوع',300,ph(t,26.2,26.6),cream,78);tag('آلمته ركبته',450,ph(t,27.6,28),gold,88)});
add(1,30.14,t=>{cam(1.2,540,1100,()=>giving(t));box(540,1650,'إيبوبروفين','#3f6fc0',1.7);tag('مسكّن: إيبوبروفين',400,ph(t,31.5,31.9),gold,76)});
add(1,32.8,t=>{const sh=t>34.6;cam(lerp(1,1.14,ph(t,32.8,36.5)),540,1200,()=>{place('home');dim(.45);bed({mood:'sad'});who('mother',860,1650,{k:1.05,dir:-1,mood:'wide',talk:talking(t,34,36.5),hand:[150,-470]});if(sh)red(.16+.12*Math.sin(t*10))});tag('وفي الليل…',350,ph(t,33,33.4),cream,74);tag('أبوكِ ينزف!',520,ph(t,35.6,35.9),coral,112)});
// ---------- episode 2 ----------
add(2,0,t=>{portrait('mother','home',{mood:'wide',talk:talking(t,0,2.4)},lerp(1.12,1,ph(t,0,2.4)));red(.14+.1*Math.sin(t*10));tag('أبوكِ ينزف!',320,ph(t,0,.3),coral,120)});
const er=(t,o={})=>{place('er');who('doctor',600,1560,{k:1.02,dir:-1,mood:'calm',...o.dr});bed({mood:'sad',...o.fa});who('daughter',920,1690,{k:1,dir:-1,mood:'wide',...o.da})};
add(2,2.42,t=>{cam(lerp(1,1.08,ph(t,2.4,7)),500,1200,()=>er(t,{dr:{talk:talking(t,4,7),hand:[170,-430]}}));tag('ماذا أخذ غير دوائه؟',450,ph(t,4.3,4.7),gold,76)});
add(2,6.98,t=>{portrait('daughter','er',{mood:'sad',dir:-1,talk:talking(t,7.2,10),hand:[140,-400]},1);pill(285,1440,1.6);tag('مجرّد مسكّن…',320,ph(t,8.5,8.9),cream,86)});
add(2,9.98,t=>{portrait('doctor','er',{mood:'sad',talk:talking(t,10.5,15.5)},1);box(220,720,'وارفارين','#c8443c',2);box(860,720,'إيبوبروفين','#3f6fc0',2);tag('يرفع خطر النزيف',330,ph(t,13.2,13.6),coral,86)});
add(2,15.56,t=>{portrait('daughter','er',{mood:'angry',dir:-1,talk:talking(t,15.6,17.8),hand:[150,-440]},lerp(1,1.1,ph(t,15.6,17.8)));tag('لماذا لم تخبرنا؟',320,ph(t,16.1,16.5),coral,92)});
add(2,17.8,t=>{portrait('doctor','er',{mood:'sad',talk:talking(t,17.8,20.5)},1);bubble2(770,560,240,200,-180,270,ph(t,18.8,19.2),()=>{mini('daughter',0,260,.62,{mood:'happy',dir:-1})});tag('وقلتم: فهمنا',300,ph(t,19.4,19.8),gold,92)});
add(2,20.46,t=>{cam(1,540,960,()=>consult({dr:{mood:'happy'},mo:{mood:'calm',tilt:t>23.6?nod(t,1):0},da:{mood:'happy',tilt:t>23.6?nod(t):0},fa:{mood:'calm',tilt:t>23.6?nod(t,2):0}}));bubble2(250,640,190,130,-60,200,ph(t,21.1,21.5),()=>{outlined('وصل كلامي',0,-30,46,gold);tick(0,55,.9)});tag('هو ظنّ أنه أوصل',300,ph(t,22,22.4),cream,74);tag('وهم هزّوا رؤوسهم',450,ph(t,23.7,24.1),gold,74)});
add(2,25.64,t=>{place('street');dim(.55);const n=Math.round(lerp(0,80,ph(t,30.4,31.8)));tag('مراجعة علمية',300,ph(t,26.5,26.9),cream,66);outlined(t<30.4?'المرضى قد ينسون فوراً':'ينسون فوراً',540,520,t<30.4?74:90,'#fff');if(t>30.4){outlined('من 40 إلى '+Math.max(40,n)+'٪',540,800,140,gold);
  for(let i=0;i<10;i++){const x=150+i*87,lost=i<(t>31.3?8:4);solid(P(`M${x-30} 1180q0 -70 30 -70t30 70Z`),lost?['#4a4a58','#2a2a34','#66667a']:['#ffb347','#b9781e','#ffd58a'],[x-30,1110,60,70],0);fill(E(x,1085,26,28),lost?'#56566a':'#ffd6a4')}}outlined('من المعلومات الطبية',540,960,62,'#fff');outlined('Kessels, 2003',540,1330,40,'#aab0c8',5)});
add(2,33.68,t=>{cam(lerp(1,1.1,ph(t,33.7,35.3)),600,1150,()=>consult({fa:{mood:'happy'},da:{mood:'happy'},mo:{mood:'happy'},dr:{mood:'happy'}}));tag('نجا الأب',350,ph(t,33.9,34.3),gold,110)});
add(2,35.28,t=>{cam(1.75,250,1010,()=>consult({dr:{talk:talking(t,35.5,38.6),mood:'happy',hand:[150,-520]}}));tag('واضح؟',400,ph(t,38,38.3),gold,130)});
add(2,39.52,t=>{cam(lerp(1.05,1.2,ph(t,39.5,42.5)),680,1100,()=>consult({mo:{mood:'happy',tilt:nod(t,1)},da:{mood:'happy',tilt:nod(t)},fa:{mood:'happy',tilt:nod(t,2)}}));tag('من جديد!',350,ph(t,41,41.3),coral,130)});
// ---------- episode 3 ----------
add(3,0,t=>{const stop=t>1.5;cam(1,540,960,()=>consult({mo:{mood:'happy',tilt:stop?0:nod(t,1)},da:{mood:'happy',tilt:stop?0:nod(t)},fa:{mood:'happy',tilt:stop?0:nod(t,2)},dr:stop?{mood:'sad',hand:[170,-540]}:{}}));tag(stop?'فتوقّف الطبيب':'هزّوا رؤوسهم…',350,stop?ph(t,1.5,1.9):1,gold,92)});
add(3,3.38,t=>{portrait('doctor','clinic',{mood:'happy',talk:talking(t,3.4,11.7),hand:[180,-420]},lerp(1,1.08,ph(t,3.4,11.7)));tag(t<7.1?'هل شرحتُ جيداً؟':'قولوا لي بكلماتكم',300,t<7.1?ph(t,3.8,4.2):ph(t,7.1,7.5),cream,78);if(t>8.9)tag('إذا آلمته ركبته… ماذا تفعلون؟',460,ph(t,9,9.4),gold,62)});
add(3,11.72,t=>{portrait('daughter','clinic',{mood:'sad',dir:-1,talk:talking(t,12,14.5),hand:[140,-400]},1);pill(285,1440,1.7);tag('أعطيه نصف حبّة؟',320,ph(t,13,13.4),cream,86)});
add(3,14.5,t=>{portrait('doctor','clinic',{mood:'happy',talk:talking(t,14.8,18.4),hand:[180,-470]},1);if(t<16.5)tag('جيّد أنكِ قلتِها',320,ph(t,15,15.4),gold,86);else{tag('ولا نصف',320,ph(t,16.9,17.2),coral,110);pill(540,620,2.4);line('M440 540L640 700 M640 540L440 700',26,'#e2554a')}});
add(3,18.44,t=>{portrait('doctor','clinic',{mood:'happy',talk:talking(t,18.4,21.7),hand:[180,-420]},1);fill(P('M800 640h130v46h-130Z M842 598h46v130h-46Z'),'#3fa46a');tag('اسأليني أو الصيدليّ أولاً',300,ph(t,18.6,19),gold,68);tag('قبل أي دواء أو أعشاب',450,ph(t,19.8,20.2),cream,62)});
add(3,21.66,t=>{cam(1,540,960,()=>consult({dr:{mood:'happy',hand:[170,-500]},da:{mood:'happy',talk:t>24?Math.abs(Math.sin(t*11)):0},mo:{mood:'happy'},fa:{mood:'happy'}}));tag('إعادة الشرح',260,ph(t,22.9,23.3),gold,118);tag('Teach-Back',420,ph(t,23.6,24),cream,52);if(t>24.5&&t<28.6)tag('توصي بها وكالة أمريكية لجودة الرعاية',560,ph(t,24.6,25),cream,46);if(t>=28.6)tag('نختبر الشرح لا المريض',580,ph(t,28.7,29.1),gold,70)});
add(3,30.7,t=>{portrait('doctor','clinic',{mood:'sad',talk:talking(t,31,34),hand:[190,-440]},1);box(800,760,'وارفارين','#c8443c',2.2);tag('لا توقفوه دون الطبيب',320,ph(t,31.4,31.8),coral,76)});
add(3,34.1,t=>{cam(lerp(1,1.08,ph(t,34.1,38.6)),540,1100,()=>consult({dr:{mood:'calm'},da:{mood:'calm'},mo:{mood:'calm'},fa:{mood:'calm'}},'street'));dim(.15);tag('كيف تسعون إلى التميّز؟',330,ph(t,34.3,34.7),gold,80);tag('وهذه التصرفات موجودة؟',490,ph(t,36.3,36.7),cream,68)});
add(3,38.58,t=>{cam(1.05,540,1100,()=>consult({dr:{mood:'happy'},da:{mood:'happy'},mo:{mood:'happy'},fa:{mood:'happy'}},'street'));if(t<40)tag('أرسلها إلى أهلك',380,ph(t,38.7,39.1),gold,92);else tag('تابع تميّز',380,ph(t,40,40.3),gold,120)});
// ---------- cover and frame ----------
function cover(n){window.T=1.3;
 if(n===1)giving(1,null,true);
 if(n===2)er(1,{dr:{hand:[170,-430]},da:{mood:'wide'}});
 if(n===3)consult({dr:{mood:'happy',hand:[170,-500]},da:{mood:'sad'},mo:{mood:'sad'},fa:{mood:'happy'}},'street');
 g.fillStyle=lg(0,0,0,760,['rgba(5,5,12,1)','rgba(5,5,12,.96)','rgba(5,5,12,.8)','rgba(5,5,12,0)']);g.fillRect(0,0,W,760);line('M36 36h1008v1848h-1008Z',8,'#c9952b');
 outlined('تميّز 10X • الحكاية 005',540,300,58,gold);fit(TITLE,540,460,150,960,'#fff');fill(E(540,1720,118,118),gold);line(E(540,1720,118,118),12);g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.font='800 160px sans-serif';g.fillText(String(n),540,1730)}
function frame(t){const n=window.EP,v=EPV[n];g.setTransform(1,0,0,1,0,0);window.T=t;
 if(t<.5){cover(n);return}if(t>=v+CARD){refCard();return}if(t>=v){endCard(t-v,n);return}
 let sc=SC[n][0];for(const q of SC[n])if(t>=q[0])sc=q;sc[1](t);g.setTransform(1,0,0,1,0,0);
 const since=t-sc[0];const q=g.createRadialGradient(540,1100,500,540,1000,1350);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,DAY?'rgba(20,30,60,.16)':'rgba(0,0,0,.5)');g.fillStyle=q;g.fillRect(0,0,W,H);if(since<.14&&!DAY&&sc[0]>0){g.fillStyle=`rgba(0,0,0,${.75*(1-since/.14)})`;g.fillRect(0,0,W,H)}brandBar(n)}

// approval sheet for the redrawn cast
function sheet(){window.T=1;place('clinic');const N=[['doctor','الطبيب',150,1],['daughter','الابنة',410,1],['mother','الأم',670,-1],['father','الأب',930,-1]],z=1.02;
 N.forEach(([id,n,x,d],i)=>{act(id,{x,floor:1500,k:z,dir:d},[[0,['explain','heart','agree','wave'][i],i===0?{hF:[110,-150],hB:[60,-20]}:i===3?{hF:[120,-190]}:{}]],{seed:i});g.font='800 44px Tajawal';fill(P(`M${x-95} 1590h190v78h-190Z`),'rgba(13,23,48,.92)');line(`M${x-95} 1590h190v78h-190Z`,3,'#c9952b');outlined(n,x,1632,44,'#fff',4)});outlined('الشخصيات بعد التحسين',540,300,72,gold)}
