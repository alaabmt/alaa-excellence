// Scenes of «وافقنا جميعاً», timed to the narration.
const EPV={1:46.05,2:48.77,3:50.1},CARD=2.5,epDur=n=>+(EPV[n]+CARD+1).toFixed(2);
const TITLE='وافقنا جميعاً';
const speaking=(t,a,b)=>t>=a&&t<b&&EPW[window.EP].some(([x,y])=>t>=x&&t<y)?.3+.7*Math.abs(Math.sin(t*13)):0;
function outlined(s,x,y,size,col='#fff',lw){g.font=`800 ${size}px Tajawal, sans-serif`;g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw||size*.2;g.strokeStyle=INK;g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
function fit(s,x,y,size,max,col){g.font=`800 ${size}px Tajawal, sans-serif`;const w=g.measureText(s).width;outlined(s,x,y,w>max?size*max/w:size,col)}
function tag(s,y,a,col='#ffd36a',size=92){if(a<=0)return;g.save();g.font=`800 ${size}px Tajawal, sans-serif`;const w=Math.min(980,g.measureText(s).width+90);g.translate(540,y);const k=back(a);g.scale(k,k);g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=24;g.shadowOffsetY=10;fill(P(`M${-w/2} ${-size*.85}h${w}v${size*1.7}h${-w}Z`),col);g.shadowColor='transparent';line(`M${-w/2} ${-size*.85}h${w}v${size*1.7}h${-w}Z`,7);g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.fillText(s,0,4,w-60);g.restore()}
function bubble(x,y,rx,ry,tx,ty,a,fn){if(a<=0)return;g.save();g.translate(x,y);const k=back(a);g.scale(k,k);const p=E(0,0,rx,ry);g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=20;fill(p,'#fffaf0');g.shadowColor='transparent';line(p,6);fill(E(tx*.8,ty*.8,22,18),'#fffaf0');line(E(tx*.8,ty*.8,22,18),5);fill(E(tx,ty,11,9),'#fffaf0');line(E(tx,ty,11,9),4);g.save();g.clip(p);fn();g.restore();g.restore()}
function brandBar(n){fill(P('M130 1712h820v164h-820Z'),'rgba(13,23,48,.92)');line('M130 1712h820v164h-820Z',4,'#c9952b');g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#fff';g.font='800 50px Tajawal, sans-serif';g.fillText(TITLE,590,1756);
 fill(E(280,1756,34,34),'#ffd36a');g.direction='ltr';g.fillStyle=INK;g.font='800 46px sans-serif';g.fillText(String(n),280,1759);g.direction='rtl';g.fillStyle='#ffd36a';g.font='800 40px Tajawal, sans-serif';g.fillText('تميّز 10X',800,1832);g.direction='ltr';g.fillStyle='#fff';g.font='800 36px sans-serif';g.fillText('www.tamayuz10x.com',420,1835);fill(E(676,1832,7,7),'#c9952b')}
function icon(x,y,col,name,d,a){const k=back(a);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);fill(E(0,0,100,100),col);line(E(0,0,100,100),10);for(const p of d){fill(P(p),'#fff');line(p,6)}outlined(name,0,156,56);g.restore()}
function backCard(){g.fillStyle=lg(0,0,0,1920,[[0,'#0d1730'],[.5,'#14233f'],[1,'#070b16']]);g.fillRect(0,0,W,H);const r=g.createRadialGradient(540,560,20,540,560,620);r.addColorStop(0,'rgba(201,149,43,.25)');r.addColorStop(1,'rgba(201,149,43,0)');g.fillStyle=r;g.fillRect(0,0,W,H);line('M48 48h984v1824h-984Z',6,'#c9952b')}
function endCard(t,n){backCard();const k=back(clamp(t/.35));g.save();g.translate(540,480);g.scale(k,k);fill(E(0,0,188,188),'#c9952b');g.save();g.clip(E(0,0,176,176));g.drawImage(window.photo,-176,-176,352,352);g.restore();g.restore();
 outlined('الدكتور علاء محمد أحمد',540,750,78);outlined('قناة وموقع تميّز 10X',540,890,62,'#ffd36a');g.fillStyle='#fff';g.fillRect(170,950,740,110);g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.font='800 56px sans-serif';g.fillStyle='#14233f';g.fillText('www.tamayuz10x.com',540,1007);
 icon(800,1270,'#d2424c','إعجاب',['M-44 -4 H-22 V52 H-44 Z','M-14 52 V-2 C8 -18 10 -44 14 -58 C38 -58 40 -30 30 -10 L52 -10 C68 -10 66 14 56 16 C68 24 60 40 50 40 C58 52 44 56 34 52 Z'],clamp((t-.15)/.3));icon(540,1270,'#2f7fb8','تعليق',['M-54 -46 H54 Q62 -46 62 -36 V22 Q62 32 52 32 H0 L-32 58 V32 H-52 Q-62 32 -62 22 V-36 Q-62 -46 -54 -46 Z'],clamp((t-.27)/.3));icon(280,1270,'#3f8f5a','مشاركة',['M8 -58 L68 -6 L8 46 V18 C-28 16 -50 30 -66 56 C-66 4 -36 -30 8 -30 Z'],clamp((t-.39)/.3));
 if(n<3){outlined('أكمل معنا',540,1590,120,'#ffd36a');outlined(`الحلقة ${n+1}`,540,1720,58)}else outlined('تابع تميّز',540,1620,110,'#ffd36a')}
function refCard(){backCard();outlined('المراجع العلمية',540,620,88,'#ffd36a');g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#eef2ff';g.font='600 38px sans-serif';['Harvey, J. B. (1974).','The Abilene Paradox:','The Management of Agreement.','Organizational Dynamics.','','Janis, I. L. (1982).','Groupthink (2nd ed.).'].forEach((l,i)=>g.fillText(l,540,820+i*68))}
let grain;function finish(){const v=g.createRadialGradient(540,1050,520,540,1000,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(30,10,20,.5)');g.fillStyle=v;g.fillRect(0,0,W,H);
 if(!grain){grain=document.createElement('canvas');grain.width=grain.height=400;const ng=grain.getContext('2d'),id=ng.createImageData(400,400);s=5;for(let i=0;i<id.data.length;i+=4){const q=80+R()*170;id.data.set([q,q,q,255],i)}ng.putImageData(id,0,0)}
 g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.18;g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,W,H);g.restore()}
let spot=(x,y,a)=>{a*=window.SOFT||1;const r=g.createRadialGradient(x,y,160,x,y,900);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,`rgba(12,6,22,${a})`);g.fillStyle=r;g.fillRect(0,0,W,H)};
const dim=a=>{a*=window.SOFT||1;g.fillStyle=`rgba(24,12,30,${a})`;g.fillRect(0,0,W,H)};
function cam(z,cx,cy,fn){g.save();g.translate(540,960);g.scale(z,z);g.translate(-clamp(cx,540/z,1080-540/z),-clamp(cy,960/z,1920-960/z));fn();g.restore()}
const who=(id,x,y,k,o={})=>{const t=window.T,open=o.talk||0;person(CAST[id],{x,y,k,...o,open:open>.5?1:open>.15?.5:0,blink:o.shut||((t+x*.011)%3.7)<.11,bob:Math.sin(t*2.1+x)*3,tilt:(o.tilt||0)+(open>.1?Math.sin(t*9)*.02:Math.sin(t*1.3+x)*.01)})};
const SEAT={rookie:140,science:405,boss:675,math:940};
function table(){const top=1370;g.save();g.filter='blur(14px)';fill(P(`M40 ${top+300}H1040V${top+340}H40Z`),'rgba(30,14,6,.45)');g.restore();
 fill(P(`M-20 ${top}H1100V${top+66}H-20Z`),lg(0,top,0,top+66,[[0,'#b98355'],[1,'#8a5a36']]));line(`M-20 ${top}H1100`,6);fill(P(`M20 ${top+66}H1060V${top+300}H20Z`),lg(0,top+66,0,top+300,[[0,'#7a4a2a'],[1,'#4a2c18']]));line(`M20 ${top+66}V${top+300}H1060V${top+66}`,5);
 for(const x of [200,520,820]){fill(P(`M${x} ${top+14}h90l14 30h-90Z`),'#fdf6e4');line(`M${x} ${top+14}h90l14 30h-90Z`,3)}for(const x of [360,720]){fill(P(`M${x} ${top-44}h40v54h-40Z`),'#e8f0f4');line(`M${x} ${top-44}h40v54h-40Z M${x+40} ${top-30}q22 10 0 26`,4)}}
// the meeting: each entry of s sets one person (mood, talk, up, look...)
function meet(s={},bd){room(bd);for(const id of ['math','boss','science','rookie'])who(id,SEAT[id],1660,.96,s[id]||{});table()}
const all=o=>({rookie:{...o},science:{...o},boss:{...o},math:{...o}});
const headY=id=>1660-668*.96*CAST[id].tall;
// close-up on one seat
const close=(id,z,s,bd)=>cam(z,SEAT[id],headY(id)+80,()=>meet(s,bd));
// ---- thought pictures (drawn inside a bubble, centred on 0,0) ----
const inFather=()=>{fill(P('M-360 -310H360V310H-360Z'),lg(0,-200,0,200,[[0,'#f6c27a'],[1,'#c87a52']]));fill(E(110,-70,46,46),'#ffe08a');line('M-260 150H260',8,'#6b432a');who('father',-20,190,.36,{mood:'sad'});line('M70 40 V150 M70 40 q24 -22 40 4',9,'#5a3a22')};
const inKids=()=>{fill(P('M-360 -310H360V310H-360Z'),'#f6dcb4');who('kid1',-70,170,.55,{mood:'sad'});who('kid2',80,170,.55,{mood:'sad'})};
const inContract=()=>{fill(P('M-360 -310H360V310H-360Z'),'#d9c3a0');fill(P('M-90 -130h180v250h-180Z'),'#fffdf4');line('M-90 -130h180v250h-180Z',5);g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.font='800 38px Tajawal';g.fillText('عقد العمل',0,-90);for(const y of [-40,-5,30])line(`M-60 ${y}H60`,4,'#8a7458');line('M-55 50 L55 110 M55 50 L-55 110',14,'#c0352b')};
function phone(x,y,k,ring){g.save();g.translate(x+(ring?Math.sin(window.T*50)*9:0),y);g.rotate(ring?Math.sin(window.T*34)*.07:0);g.scale(k,k);fill(P('M-130 -260h260q30 0 30 30v460q0 30 -30 30h-260q-30 0 -30 -30v-460q0 -30 30 -30Z'),'#141c2e');fill(P('M-140 -225h280v430h-280Z'),'#24406a');outlined('أبي',0,-130,86,'#ffd36a');outlined('مكالمة واردة',0,-45,40);fill(E(-60,120,44,44),'#d2424c');fill(E(60,120,44,44),'#3f9a5a');g.restore();
 if(ring)for(let i=1;i<=3;i++){const a=((window.T*2+i/3)%1);g.globalAlpha=1-a;line(E(x,y,(200+a*130)*k,(290+a*130)*k),7,'#ffd36a');g.globalAlpha=1}}
function classroom(t){room(['رياضيات','س² + ٣س = ١٠']);who('math',420,1500,1.02,{mood:'calm',talk:Math.abs(Math.sin(t*9)),look:1,up:.55+Math.sin(t*3)*.05});
 for(let i=0;i<3;i++){const x=200+i*340;fill(E(x,1560,100,108),['#2a1a10','#4a2c18','#1c120c'][i]);part(P(`M${x-150} 1920 Q${x-140} 1660 ${x} 1650 Q${x+140} 1660 ${x+150} 1920 Z`),['#3f7a8a','#b8563c','#6a8a3c'][i],'#1a2630','#cfe0e4',[x-150,1650,300,270],{n:200})}}
function abilene(t){const u=clamp((t-32.2)/6.2);fill(P('M0 0H1080V1920H0Z'),lg(0,0,0,1200,[[0,'#d98a3a'],[1,'#fde6a6']]));fill(E(820,620,90,90),'#fff3b8');fill(P('M0 1150 L220 960 L420 1120 L640 930 L880 1110 L1080 990 V1920 H0Z'),'#c98a6a');fill(P('M0 1180H1080V1920H0Z'),'#e0b46a');fill(P('M0 1330H1080V1560H0Z'),'#6a5a4c');for(let i=0;i<9;i++)line(`M${((i*160-t*260)%1440+1440)%1440-200} 1445h80`,12,'#f4e3b0');
 // sign
 line('M860 1290V1010',20,'#5a3a22');fill(P('M690 900h340v140h-340Z'),'#2f6a4a');line('M690 900h340v140h-340Z',7,'#fff');outlined('أبيلين',860,970,72);
 // old car with four tired passengers
 g.save();g.translate(-160+u*760,1400+Math.sin(t*14)*5);part(P('M-10 0 Q0 -90 80 -100 L130 -200 Q140 -215 160 -215 H360 Q380 -215 395 -198 L450 -100 Q540 -90 545 -20 V10 H-10 Z'),'#b8402f','#7a2418','#e2705a',[-10,-215,560,230],{n:300,ang:.1});fill(P('M145 -190h105v85h-165Z'),'#cfe4ee');fill(P('M270 -190h85l52 85h-137Z'),'#cfe4ee');for(const x of [125,200,300,365]){fill(E(x,-135,27,30),'#d9a077');line(`M${x-10} -124q10 -8 20 0`,4);line(`M${x-14} -142h8 M${x+6} -142h8`,5)}for(const x of [95,440]){fill(E(x,14,60,60),'#1c120c');fill(E(x,14,24,24),'#c9c6c0')}g.restore();
 for(let i=0;i<40;i++){g.globalAlpha=.35;fill(E(((i*97-t*300)%1200+1200)%1200-60,1480+(i*37%160),5+i%5,4),'#fff0c8')}g.globalAlpha=1}
const SC={1:[],2:[],3:[]};const add=(n,a,fn)=>SC[n].push([a,fn]);
const gold='#ffd36a',cream='#fffaf0';
// ---- episode 1 ----
add(1,0,t=>{close('math',lerp(2.2,2.45,ph(t,0,2.3)),{math:{mood:'happy'}});tag('وافق على ما سيحرمه من أبيه',430,ph(t,.5,.9),gold,66)});
add(1,2.3,t=>{close('math',lerp(1.75,1.9,ph(t,2.3,4.6)),{math:{mood:'happy'}});bubble(380,370,300,240,380,460,ph(t,2.4,2.9),inFather)});
add(1,4.62,t=>{close('math',lerp(2.5,2.75,ph(t,4.6,5.9)),{math:{mood:'happy'}});tag('وهو يبتسم',450,ph(t,4.8,5.2),gold,100)});
add(1,5.92,t=>{cam(lerp(1,1.12,ph(t,5.9,10.3)),560,1100,()=>meet({boss:{mood:'happy',talk:speaking(t,6,10.3)},math:{look:-1},science:{look:1},rookie:{look:1}}))});
add(1,10.26,t=>{close('science',lerp(1.75,1.9,ph(t,10.3,13.9)),{science:{mood:'happy',talk:speaking(t,11.2,13.9)},boss:{mood:'happy'}})});
add(1,13.86,t=>{close('science',lerp(1.6,1.7,ph(t,13.9,17.5)),{science:{mood:'sad',look:-1}});dim(.15);bubble(700,430,260,200,-270,380,ph(t,14.2,14.7),inKids);tag('ما لم تقله',250,ph(t,14.4,14.8),cream,64)});
add(1,17.5,t=>{close('rookie',lerp(1.8,1.95,ph(t,17.5,20.3)),{rookie:{mood:'calm',tilt:t>19?Math.sin((t-19)*11)*.07:0}})});
add(1,20.26,t=>{close('rookie',lerp(1.6,1.75,ph(t,20.3,24.9)),{rookie:{mood:'wide',look:1}});dim(.18);bubble(690,420,250,210,-270,400,ph(t,20.6,21.1),inContract)});
add(1,24.9,t=>{close('boss',lerp(1.8,2.05,ph(t,24.9,28.5)),{boss:{mood:'happy',look:t>26?1:0,tilt:t>26?.05:0},math:{look:-1}},['اجتماع المعلّمين','من يوافق؟'])});
add(1,28.48,t=>{close('math',lerp(1.9,2.3,ph(t,28.5,30)),{math:{mood:'wide',look:-1,talk:0},boss:{mood:'happy'}});if(t>28.9)tag('وأنت؟',470,ph(t,28.9,29.2),gold,120);spot(540,1000,.6)});
add(1,29.98,t=>{close('math',lerp(1.7,1.85,ph(t,30,31.5)),{math:{mood:'sad'}});dim(.25);bubble(380,370,300,240,380,460,ph(t,30,30.4),inFather)});
add(1,31.48,t=>{cam(1.5,lerp(720,360,ph(t,31.5,34.3)),1100,()=>meet(all({mood:'happy'})))});
add(1,34.32,t=>{close('math',lerp(2.1,2.55,ph(t,34.3,37.5)),{math:{mood:t<36?'sad':'happy',talk:speaking(t,35.4,37.4),tilt:t<35.4?.09:0}});tag('وأنا معكم',450,ph(t,36,36.4),gold,108);spot(540,1000,.55)});
add(1,37.48,t=>{cam(lerp(1,1.12,ph(t,37.5,40.4)),460,1050,()=>classroom(t));tag('أول سبت',240,ph(t,37.6,38),cream,70)});
add(1,40.34,t=>{cam(1.3,460,1050,()=>classroom(40.3));dim(.55);phone(540,900,1.25,true)});
add(1,42.32,t=>{fill(P('M0 0H1080V1920H0Z'),'#2a1c30');g.save();g.beginPath();g.rect(0,0,1080,930);g.clip();g.translate(540,400);g.scale(2.3,2.3);inFather();g.restore();g.save();g.beginPath();g.rect(0,930,1080,990);g.clip();cam(2.3,SEAT.math,headY('math')-200,()=>meet({math:{mood:'wide'}}));g.restore();line('M0 930H1080',14,'#c9952b');tag('أين أنت؟',930,ph(t,45,45.3),gold,120)});
// ---- episode 2 ----
add(2,0,t=>{cam(lerp(1.25,1,ph(t,0,3)),540,960,()=>{g.save();g.translate(540,900);g.scale(3.9,3.9);inFather();g.restore()});tag('أين أنت يا بني؟',300,ph(t,.1,.5),gold,92)});
add(2,2.98,t=>{const z=lerp(1.5,2.1,ph(t,3,6.7)),sh=t>4.4&&t<6.7?Math.sin(t*40)*7:0;g.save();g.translate(sh,0);close('math',z,{math:{mood:'angry',talk:speaking(t,4.3,6.7)},boss:{mood:'wide'},science:{mood:'wide'},rookie:{mood:'wide'}},['غرفة المعلّمين','السبت']);g.restore();tag('كلّكم وافقتم!',450,ph(t,5.4,5.7),'#ff9a7a',96)});
add(2,6.74,t=>{close('science',lerp(1.8,2.05,ph(t,6.7,10)),{science:{mood:'sad',talk:speaking(t,7.9,10)},math:{mood:'angry'}},['غرفة المعلّمين','السبت']);tag('أنا لم أردها يوماً',450,ph(t,8.2,8.6),cream,74)});
add(2,10.02,t=>{close('boss',lerp(1.8,2.3,ph(t,10,14.7)),{boss:{mood:'sad',talk:speaking(t,11.2,14.6),tilt:.05}},['غرفة المعلّمين','السبت']);dim(.12);spot(540,1000,.55);tag('ظننتُ أنكم تريدونها',450,ph(t,12.6,13),gold,74)});
add(2,14.66,t=>{cam(1,540,960,()=>meet(all({mood:'sad'}),['غرفة المعلّمين','؟']));dim(.3);tag('مفارقة أبيلين',430,ph(t,15.6,16),gold,112)});
add(2,17.24,t=>{cam(1,540,960,()=>meet(all({mood:'sad'}),['غرفة المعلّمين','؟']));dim(.35);tag('مفارقة أبيلين',260,1,gold,100);tag('المجموعة تقرّر ما لا يريده أفرادها',430,ph(t,18,18.4),cream,54);
 const b=(x,y,tx,ty,at)=>bubble(x,y,128,80,tx,ty,ph(t,at,at+.4),()=>outlined('هم يريدون',0,4,44,gold));b(150,830,10,130,22);b(420,690,0,150,22.7);b(690,830,0,120,23.4);b(930,660,10,160,24.1)});
add(2,25.26,t=>{close('math',lerp(1.55,1.65,ph(t,25.3,28.4)),{math:{mood:'calm',look:-1}});dim(.12);bubble(580,500,330,200,-60,310,ph(t,25.6,26),()=>{fill(P('M-340 -220H340V220H-340Z'),'#fdf0d2');for(const [id,x] of [['rookie',-190],['science',0],['boss',190]])who(id,x,580,.72,{mood:'happy'})});tag('رأى ابتساماتهم… فظنّها موافقة',240,ph(t,27,27.4),gold,58)});
add(2,28.38,t=>{close('boss',lerp(1.55,1.65,ph(t,28.4,32.2)),{boss:{mood:'happy',look:-1}});dim(.12);bubble(500,480,330,200,60,310,ph(t,28.6,29),()=>{fill(P('M-340 -220H340V220H-340Z'),'#fdf0d2');for(const [id,x] of [['rookie',-190],['science',0],['math',190]])who(id,x,580,.72,{mood:'happy',up:1})});tag('سمع موافقتهم… فظنّها حماسة',240,ph(t,30.6,31),gold,58)});
add(2,32.16,t=>{cam(1,540,960,()=>abilene(t));tag('جيري هارفي',330,ph(t,33.2,33.6),gold,88);tag('رحلة لم يردها أحد',500,ph(t,36.4,36.8),cream,66)});
add(2,38.42,t=>{cam(lerp(1.5,1.65,ph(t,38.4,41)),720,900,()=>meet({boss:{mood:'calm',up:.6},math:{mood:'happy'},science:{mood:'happy'}},['دروس السبت','أُلغي القرار']));tag('أُلغي القرار',1500,ph(t,39.4,39.8),gold,88)});
add(2,41.04,t=>{cam(lerp(1,1.1,ph(t,41,45.4)),600,1100,()=>meet({boss:{mood:'happy',talk:speaking(t,42.2,45.4)},math:{look:-1,mood:'calm'}},['بعد أسبوع','نشاط جديد؟']));tag('من يوافق؟',190,ph(t,43.7,44),cream,80)});
add(2,45.42,t=>{const u=a=>clamp(back(ph(t,a,a+.35)),0,1.04);cam(lerp(1.05,1,ph(t,45.4,48.7)),540,1000,()=>meet({rookie:{up:u(45.6),mood:'happy'},science:{up:u(46),mood:'happy'},math:{up:u(46.5),mood:t>47?'sad':'happy'},boss:{mood:'happy'}},['بعد أسبوع','نشاط جديد؟']));tag('من جديد!',430,ph(t,47.8,48.1),'#ff9a7a',120)});
// ---- episode 3 ----
const hands=(u,o={})=>({rookie:{up:u.r,...o.rookie},science:{up:u.s,...o.science},math:{up:u.m,...o.math},boss:{...o.boss}});
const BD=['بعد أسبوع','نشاط جديد؟'],one={r:1,s:1,m:1};
add(3,0,t=>{cam(lerp(1.08,1,ph(t,0,4.5)),540,1100,()=>meet(hands(one,{boss:{mood:'happy'},rookie:{mood:'sad'},math:{mood:'sad'},science:{mood:'sad'}}),BD));tag('يعرفون اسمها… ويرفعون أيديهم',300,ph(t,1,1.4),gold,60)});
add(3,4.58,t=>{cam(1,540,960,()=>meet(hands(one,{boss:{mood:'happy'},rookie:{mood:'wide'},math:{mood:'sad'},science:{mood:'sad'}}),BD));dim(.3);
 const b=(x,y,tx,ty,at,w)=>bubble(x,y,165,100,tx,ty,ph(t,at,at+.35),()=>outlined(w,0,4,56,'#ff9a7a'));b(200,720,-20,170,6.9,'سيغضب');b(540,560,-80,200,8,'سأُعزل');b(870,720,40,170,8.8,'سأخسر')});
add(3,9.88,t=>{cam(lerp(1.05,1.15,ph(t,9.9,14.7)),400,1100,()=>meet(hands(one,{boss:{mood:'happy'},rookie:{mood:'calm'}}),BD));dim(.25);tag('واجِه أمام المجموعة كلها',330,ph(t,11.6,12),cream,66);tag('وابدأ بنفسك',490,ph(t,13.5,13.9),gold,90);tag('نصيحة هارفي',200,ph(t,10.4,10.8),gold,54)});
add(3,14.74,t=>{const r=1-ph(t,15.6,15.9);close('rookie',lerp(1.5,1.95,ph(t,14.7,21.7)),hands({r,s:1,m:1},{rookie:{mood:'sad',talk:speaking(t,16.8,21.7),look:1},science:{mood:'wide',look:-1}}),BD);tag('أنا قلق',460,ph(t,17.9,18.3),gold,96);tag('ماذا عنكم؟',1520,ph(t,20.3,20.7),cream,70)});
add(3,21.74,t=>{close('boss',lerp(1.7,2.6,ph(t,21.7,24.9)),hands({r:0,s:1,m:1},{boss:{mood:t>22.6?'angry':'wide',look:-1}}),BD);dim(.1);spot(540,1000,.5+.3*ph(t,22,24.9))});
add(3,24.94,t=>{const h=t>25.7;close('boss',lerp(2.4,2.1,ph(t,25,28)),{boss:{mood:h?'happy':'calm',talk:speaking(t,26.1,28),look:-1}},BD);tag('شكراً… أكمل',450,ph(t,26.2,26.6),gold,100)});
add(3,28.0,t=>{const d=a=>1-ph(t,a,a+.35);cam(lerp(1.05,1,ph(t,28,31.5)),540,1000,()=>meet(hands({r:0,s:d(28.7),m:d(30)},{boss:{mood:'happy'},rookie:{mood:'happy'},science:{mood:t>29.4?'happy':'sad'},math:{mood:t>30.6?'happy':'sad'}}),BD))});
add(3,31.56,t=>{close('math',lerp(1.45,1.65,ph(t,31.6,37)),{math:{mood:'calm',talk:0}},['اجتماع المعلّمين','الرأي أولاً']);dim(.2);tag('المصارحة ليست بلا مخاطرة',330,ph(t,32.3,32.7),cream,64);tag('والسكوت له ثمن أيضاً',500,ph(t,34.6,35),gold,72)});
add(3,36.96,t=>{close('boss',lerp(1.45,1.6,ph(t,37,42)),{boss:{mood:'happy',shut:t>40},math:{talk:speaking(0,0,0)}},['اجتماع المعلّمين','المدير آخر من يتكلم']);tag('أيها القائد: لا تبدأ برأيك',330,ph(t,40.5,40.9),gold,68);tag('من نصائح إرفنغ جانيس',500,ph(t,38.9,39.3),cream,56)});
add(3,42.04,t=>{cam(lerp(1,1.12,ph(t,42,46.9)),540,1100,()=>meet(all({mood:'calm'}),['اجتماع المعلّمين','ما الذي يقلقكم؟']));dim(.2);tag('كيف تسعون إلى التميّز؟',300,ph(t,42.7,43.1),gold,80);tag('وهذه التصرفات موجودة؟',460,ph(t,44.8,45.2),cream,68)});
add(3,46.9,t=>{cam(1.05,540,1100,()=>meet(all({mood:'happy'}),['اجتماع المعلّمين','ما الذي يقلقكم؟']));if(t<48.5)tag('أرسلها إلى زميل',380,ph(t,47,47.4),gold,92);else tag('تابع تميّز',380,ph(t,48.6,48.9),gold,120)});
function cover(n){window.T=1.3;
 if(n===1)close('math',1.04,{math:{mood:'sad'},boss:{mood:'happy',talk:.8},science:{mood:'happy'},rookie:{mood:'happy'}});
 if(n===2)close('math',1.04,{math:{mood:'angry',talk:.8},boss:{mood:'sad'},science:{mood:'wide'},rookie:{mood:'wide'}},['غرفة المعلّمين','السبت']);
 if(n===3)cam(1.02,540,1100,()=>meet({rookie:{up:0,mood:'calm',talk:.8},science:{up:1,mood:'wide'},math:{up:1,mood:'wide'},boss:{mood:'wide'}},['بعد أسبوع','نشاط جديد؟']));
 finish();g.fillStyle=lg(0,0,0,760,[[0,'rgba(8,10,24,.94)'],[.65,'rgba(8,10,24,.65)'],[1,'rgba(8,10,24,0)']]);g.fillRect(0,0,W,760);line('M36 36h1008v1848h-1008Z',8,'#c9952b');
 outlined('تميّز 10X • الحكاية 004',540,300,58,gold);fit(TITLE,540,460,160,960,'#fff');fill(E(540,1720,118,118),gold);line(E(540,1720,118,118),12);g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.font='800 160px sans-serif';g.fillText(String(n),540,1730)}
function frame(t){const n=window.EP,v=EPV[n];g=X;X.setTransform(1,0,0,1,0,0);window.T=t;
 if(t<.5){cover(n);return}if(t>=v+CARD){refCard();return}if(t>=v){endCard(t-v,n);return}
 let sc=SC[n][0];for(const q of SC[n])if(t>=q[0])sc=q;sc[1](t);X.setTransform(1,0,0,1,0,0);
 const since=t-sc[0];finish();if(since<.14&&sc[0]>0){g.fillStyle=`rgba(255,244,220,${.5*(1-since/.14)})`;g.fillRect(0,0,W,H)}brandBar(n)}
