// Scenes of «رحلة لا يريدها أحد», timed to the narration.
const EPV={1:50.09,2:52.94,3:50.02},CARD=2.5,epDur=n=>+(EPV[n]+CARD+1).toFixed(2);
const TITLE='رحلة لا يريدها أحد';
const speaking=(t,a,b)=>t>=a&&t<b&&EPW[window.EP].some(([x,y])=>t>=x&&t<y)?.3+.7*Math.abs(Math.sin(t*13)):0;
function outlined(s,x,y,size,col='#fff',lw){g.font=`800 ${size}px Tajawal, sans-serif`;g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw||size*.2;g.strokeStyle=INK;g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
function fit(s,x,y,size,max,col){g.font=`800 ${size}px Tajawal, sans-serif`;const w=g.measureText(s).width;outlined(s,x,y,w>max?size*max/w:size,col)}
function tag(s,y,a,col='#ffd36a',size=92){if(a<=0)return;g.save();g.font=`800 ${size}px Tajawal, sans-serif`;const w=Math.min(980,g.measureText(s).width+90);g.translate(540,y);const k=back(a);g.scale(k,k);g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=24;g.shadowOffsetY=10;fill(P(`M${-w/2} ${-size*.85}h${w}v${size*1.7}h${-w}Z`),col);g.shadowColor='transparent';line(`M${-w/2} ${-size*.85}h${w}v${size*1.7}h${-w}Z`,7);g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.fillText(s,0,4,w-60);g.restore()}
function bubble(x,y,rx,ry,tx,ty,a,fn){if(a<=0)return;g.save();g.translate(x,y);const k=back(a);g.scale(k,k);const p=E(0,0,rx,ry);g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=20;fill(p,'#fffaf0');g.shadowColor='transparent';line(p,6);fill(E(tx*.8,ty*.8,22,18),'#fffaf0');line(E(tx*.8,ty*.8,22,18),5);fill(E(tx,ty,11,9),'#fffaf0');line(E(tx,ty,11,9),4);g.save();g.clip(p);fn();g.restore();g.restore()}
// scene: camera, mood, actors (drawn in order), optional overlay
function world(m,z,cx,cy,actors,o={}){const L=land(m);view(z,cx,cy,.12,()=>put(L.sky));view(z,cx,cy,.35,()=>put(L.far));view(z,cx,cy,1,()=>{put(L.mid);actors()});view(z,cx,cy,1.5,()=>put(L.near));
 if(m==='desert'){for(let i=0;i<60;i++){const x=(i*197+window.T*(60+i%5*30))%1300-100,y=900+(i*83%800);g.globalAlpha=.3;fill(E(x,y+Math.sin(window.T*2+i)*14,3+i%4,2+i%3),'#fff0c8')}g.globalAlpha=1}
 if(o.dim){g.fillStyle=`rgba(24,12,30,${o.dim})`;g.fillRect(0,0,W,H)}}
let spot=(x,y,a)=>{a*=window.SOFT||1;const r=g.createRadialGradient(x,y,160,x,y,900);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,`rgba(12,6,22,${a})`);g.fillStyle=r;g.fillRect(0,0,W,H)};
const act=(kind,x,y,k,o={})=>actor(kind,{x,y,k,t:window.T,...o});
// the company on the road, walking right (lion in the middle)
const troop=(t,o={})=>{const w=o.still?null:t*(o.speed||6.2),m=o.mood||'sad',dx=o.dx||0;const q=a=>w==null?null:w+a;
 act('gazelle',250+dx,1300,.78,{walk:q(1.1),mood:m,head:o.head});act('lion',590+dx,1450,.92,{walk:q(0),mood:m,head:o.head});act('monkey',150+dx,1520,.9,{walk:q(2.3),mood:m});act('fox',800+dx,1590,.85,{walk:q(.7),mood:m});act('sparrow',400+dx,1640,.92,{walk:q(1.8),mood:m,head:o.head})};
// the council: everyone turned to the middle
const council=(o={})=>{act('gazelle',190,1330,.78,o.gz);act('lion',600,1400,.82,{dir:-1,...o.li});act('monkey',160,1590,.95,o.mk);act('fox',910,1600,.82,{dir:-1,...o.fx});act('sparrow',500,1660,1.05,o.sp)};
const houses=()=>{for(const [x,k] of [[-90,1],[60,.8]]){g.save();g.translate(x,30);g.scale(k,k);fill(P('M-60 -20 h120 v80 h-120 Z'),'#e2b06a');line('M-60 -20 h120 v80 h-120 Z',5);fill(P('M-78 -16 L0 -84 L78 -16 Z'),'#b5472f');line('M-78 -16 L0 -84 L78 -16 Z',5);fill(P('M-18 14 h36 v46 h-36 Z'),'#6b3a1c');g.restore()}};
const SC={1:[],2:[],3:[]};const add=(n,a,fn)=>SC[n].push([a,fn]);
// ---- episode 1 ----
add(1,0,t=>{world('desert',lerp(1.25,1.02,ph(t,0,5.6)),540,1300,()=>troop(t,{speed:4.6,head:.14}))});
add(1,5.7,t=>{world('green',lerp(1.02,1.14,ph(t,5.7,11.4)),540,1320,()=>council({gz:{mood:'happy',shut:true},li:{mood:'happy',head:.06},mk:{mood:'happy'},fx:{mood:'happy',shut:true},sp:{mood:'happy'}}))});
add(1,11.4,t=>{world('green',lerp(1.45,1.6,ph(t,11.4,16.1)),620,1160,()=>council({li:{mood:'happy',talk:speaking(t,12.4,15.9)},gz:{look:1},fx:{},mk:{},sp:{}}));bubble(330,480,250,190,190,290,ph(t,13.4,14),()=>{fill(P('M-260 -200h520v400h-520Z'),'#9fd0e0');fill(E(90,-90,52,52),'#ffd86a');fill(P('M-260 40 L-110 -90 L30 50 L140 -40 L260 60 V200 H-260Z'),'#8d86ad');fill(P('M-260 70 Q-60 20 80 80 Q180 120 260 70 V200 H-260Z'),'#7fa13c');line('M-30 200 Q60 120 0 80',34,'#e2c088');for(const x of [-170,-110,150])fill(E(x,62,34,40),'#3f6b34')})});
add(1,16.12,t=>{world('green',lerp(1.7,1.9,ph(t,16.1,19.2)),770,1420,()=>council({fx:{mood:'happy',talk:speaking(t,17.2,18.9),head:-.05},li:{mood:'happy'}}))});
add(1,19.28,t=>{world('green',lerp(1.75,1.9,ph(t,19.3,24.1)),310,1130,()=>council({gz:{mood:'calm',talk:speaking(t,20.6,23.8),look:t<21.8?1:-1,head:t<21.8?.08:-.04},mk:{},li:{mood:'happy'}}))});
add(1,24.18,t=>{world('green',lerp(1.85,2,ph(t,24.2,27.1)),300,1400,()=>council({mk:{mood:'happy',talk:speaking(t,25.5,26.8)},gz:{}}))});
add(1,27.18,t=>{const y=t>=30.2;world('green',lerp(1.8,2.35,ph(t,27.2,33)),540,1540,()=>council({sp:{mood:y?'sad':'wide',talk:y?speaking(t,30.3,32.8):t>28.6&&t<29.6?.6:0,head:y?.16:0,shake:t<30.2?.35:0,look:t<29?-1:1},mk:{},fx:{look:1}}),{dim:.18});spot(540,1100,.7)});
add(1,33.24,t=>{world('desert',lerp(1.05,1.2,ph(t,33.2,37)),lerp(440,640,ph(t,33.2,37)),1300,()=>troop(t,{speed:5.4,mood:'sad'}))});
add(1,37.04,t=>{const u=ph(t,37,44);world('desert',lerp(1.35,1,u),540,1350,()=>{troop(t,{still:true,mood:'sad',head:.2})});g.fillStyle=`rgba(120,60,20,${.18*u})`;g.fillRect(0,0,W,H)});
add(1,44.1,t=>{world('desert',lerp(1.4,1.75,ph(t,44.1,48.2)),640,1170,()=>{act('gazelle',210,1330,.7,{mood:'wide'});act('fox',130,1650,.8,{mood:'wide'});act('lion',520,1490,1.05,{mood:'angry',head:-.04})},{dim:.12});spot(600,900,.55)});
add(1,48.28,t=>{const h=ph(t,48.28,48.6);world('desert',lerp(1.9,2.05,h),650,1140,()=>{act('lion',520,1490,1.05,{mood:'angry',talk:speaking(t,48.2,50)||(t<49.9?.5:0),head:-.06})});g.fillStyle=`rgba(200,40,20,${clamp(.4-(t-48.28))})`;g.fillRect(0,0,W,H);tag('من صاحب هذه الفكرة؟',430,ph(t,48.5,48.9))});
// ---- episode 2 ----
add(2,0,t=>{world('desert',lerp(2.1,1.8,ph(t,0,2.6)),640,1160,()=>act('lion',520,1490,1.05,{mood:'angry',talk:speaking(t,0,2.6),head:-.06}));g.fillStyle=`rgba(200,40,20,${clamp(.45-t)})`;g.fillRect(0,0,W,H);tag('من صاحب هذه الفكرة؟',430,ph(t,.15,.5))});
add(2,2.74,t=>{world('desert',lerp(1.55,1.7,ph(t,2.7,6.2)),770,1420,()=>council({fx:{mood:'wide',talk:speaking(t,3.7,6),shake:.2},li:{mood:'angry'},sp:{mood:'sad'}}))});
add(2,6.26,t=>{world('desert',lerp(1.6,1.75,ph(t,6.3,10.8)),600,1150,()=>council({li:{mood:'angry',talk:speaking(t,7.4,10.6)},gz:{mood:'wide'},fx:{mood:'sad'}}))});
add(2,10.86,t=>{world('desert',lerp(1.8,2.05,ph(t,10.9,14.3)),790,1450,()=>council({fx:{mood:'sad',talk:speaking(t,11.8,14),head:.16},li:{mood:'calm'}}),{dim:.1});spot(540,1000,.55)});
add(2,14.44,t=>{world('desert',lerp(1.55,1.7,ph(t,14.4,19)),330,1150,()=>council({gz:{mood:'sad',talk:speaking(t,16.2,18.8),look:1},mk:{mood:'sad'},li:{}}));bubble(760,470,230,180,-190,250,ph(t,17,17.5),()=>{act('fox',-70,110,.42,{mood:'happy'});act('monkey',120,110,.45,{mood:'happy'})})});
add(2,19.14,t=>{world('desert',lerp(1.8,2.2,ph(t,19.1,23.6)),540,1540,()=>council({sp:{mood:'sad',talk:speaking(t,20.4,23.4),head:.1},mk:{},fx:{}}),{dim:.3});spot(540,1100,.8)});
add(2,23.76,t=>{world('dusk',lerp(1.45,1.8,ph(t,23.8,30.8)),600,1180,()=>council({li:{mood:'sad',talk:speaking(t,25.2,30.6),head:.12},gz:{mood:'wide'},fx:{mood:'wide'},mk:{mood:'wide'},sp:{mood:'wide'}}))});
add(2,31,t=>{world('dusk',1,540,960,()=>council({gz:{mood:'sad'},li:{mood:'sad'},mk:{mood:'sad'},fx:{mood:'sad'},sp:{mood:'sad'}}),{dim:.3});
 const b=(x,y,tx,ty,at)=>bubble(x,y,130,100,tx,ty,ph(t,at,at+.5),()=>outlined('هُم يريدون',0,4,44,'#ffd36a'));b(220,850,10,150,33.4);b(820,720,-60,170,34.6);b(190,1130,20,150,36.5);b(890,1100,10,160,37.9);b(520,1210,-10,150,39);
 tag('مفارقة أبيلين',400,ph(t,31.6,32.1),'#ffd36a',108);tag('الكلّ وافق… ولا أحد أراد',580,ph(t,33.4,33.9),'#fffaf0',60)});
add(2,40.88,t=>{world('morning',lerp(1.15,1.4,ph(t,40.9,46)),560,1280,()=>council({li:{mood:'happy',talk:speaking(t,42.8,45.9)},gz:{},mk:{},fx:{},sp:{}}));bubble(330,520,250,180,210,280,ph(t,43,43.6),houses)});
add(2,46.26,t=>{world('morning',lerp(1.7,1.85,ph(t,46.3,49.4)),780,1420,()=>council({fx:{mood:'happy',talk:speaking(t,47.2,49)},li:{mood:'happy'}}))});
add(2,49.56,t=>{world('morning',lerp(1.15,2.25,ph(t,49.6,52.9)),520,lerp(1300,1560,ph(t,49.6,52.9)),()=>council({gz:{look:1,head:.1},li:{mood:'calm',head:.12},mk:{look:1},fx:{head:.1},sp:{mood:'wide',shake:.4}}),{dim:.15});spot(540,1050,.75*ph(t,50,52))});
// ---- episode 3 ----
add(3,0,t=>{const z=lerp(1.2,1.5,ph(t,0,5));world('morning',z,520,1420,()=>council({gz:{look:1,head:.1},li:{head:.12},mk:{look:1},fx:{head:.1},sp:{mood:'wide',shake:.8,look:t%1.6<.8?-1:1}}),{dim:.15});spot(540,1150,.7)});
add(3,5.16,t=>{const no=t>6.1;world('morning',lerp(2.1,2.4,ph(t,5.2,8.6)),540,1570,()=>council({sp:{mood:no?'calm':'wide',talk:speaking(t,6.1,8.3),head:-.05,shake:no?0:.5}}),{dim:.2});spot(540,1100,.7);tag('أنا لا أوافق',420,ph(t,7.1,7.5),'#ffd36a',110)});
add(3,8.66,t=>{world('morning',lerp(1.12,1.0,ph(t,8.7,10.7)),540,1200,()=>council({gz:{mood:'wide'},li:{mood:'wide'},mk:{mood:'wide'},fx:{mood:'wide'},sp:{}}))});
add(3,10.8,t=>{world('morning',1.8,320,1150,()=>council({gz:{talk:speaking(t,11.8,13.3),look:1},mk:{},li:{}}))});
add(3,13.52,t=>{world('morning',1.9,300,1410,()=>council({mk:{talk:speaking(t,13.6,15.9),mood:'calm'},gz:{}}))});
add(3,16.1,t=>{world('morning',lerp(1.7,1.95,ph(t,16.1,19.6)),780,1430,()=>council({fx:{mood:'sad',head:.2*ph(t,16.6,17.6),talk:speaking(t,18.3,19.6)},li:{}}),{dim:.1})});
add(3,19.76,t=>{world('morning',lerp(1.5,1.7,ph(t,19.8,24.8)),600,1180,()=>council({li:{mood:'happy',talk:speaking(t,21.3,24.6),head:.06},gz:{mood:'happy'},fx:{mood:'calm'},sp:{mood:'happy',look:1}}))});
add(3,24.94,t=>{world('green',lerp(1.05,1.2,ph(t,25,32.6)),540,1330,()=>council({gz:{mood:'happy',talk:t>28&&t<29.2?.5:0},li:{mood:'calm',shut:t>30},mk:{mood:'happy'},fx:{mood:'calm',talk:speaking(t,30.1,32)*0},sp:{mood:'happy',talk:speaking(t,30.1,31.8)*0}}));tag('من لا يوافق؟',430,ph(t,28.3,28.8),'#ffd36a',100);tag('والقائد يقول رأيه أخيراً',610,ph(t,30.2,30.7),'#fffaf0',62)});
add(3,32.72,t=>{world('dusk',lerp(1.5,1.3,ph(t,32.7,36)),600,1300,()=>council({fx:{mood:'sad',head:.14},sp:{mood:'calm'},li:{}}),{dim:.25});tag('ليس كل من قال «نعم»',430,ph(t,33,33.4),'#fffaf0',78);tag('يريد ذلك',590,ph(t,34.5,34.9),'#ffd36a',96)});
add(3,36.08,t=>{world('dusk',lerp(1,1.15,ph(t,36.1,41.6)),540,1100,()=>troop(t,{speed:5,mood:'calm'}),{dim:.2});tag('كيف تسعون إلى التميّز؟',430,ph(t,36.4,36.9),'#ffd36a',84)});
add(3,41.7,t=>{const d=t>=48;world('morning',lerp(1.02,1.18,ph(t,41.7,50)),540,1330,()=>council({gz:{mood:'happy'},li:{mood:'happy'},mk:{mood:'happy'},fx:{mood:'happy'},sp:{mood:'happy'}}));if(!d){tag('أرسلها إلى فريقك',420,ph(t,41.9,42.4),'#ffd36a',88);tag('من لا يوافق؟',600,ph(t,46.3,46.8),'#fffaf0',76)}else tag('تابع تميّز',450,ph(t,48,48.4),'#ffd36a',120)});
// ---------- brand bar, end card, reference, cover ----------
function brandBar(n){fill(P('M130 1712h820v164h-820Z'),'rgba(13,23,48,.92)');line('M130 1712h820v164h-820Z',4,'#c9952b');g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#fff';g.font='800 50px Tajawal, sans-serif';g.fillText(TITLE,590,1756);
 fill(E(280,1756,34,34),'#ffd36a');g.direction='ltr';g.fillStyle=INK;g.font='800 46px sans-serif';g.fillText(String(n),280,1759);g.direction='rtl';g.fillStyle='#ffd36a';g.font='800 40px Tajawal, sans-serif';g.fillText('تميّز 10X',800,1832);g.direction='ltr';g.fillStyle='#fff';g.font='800 36px sans-serif';g.fillText('www.tamayuz10x.com',420,1835);fill(E(676,1832,7,7),'#c9952b')}
function icon(x,y,col,name,d,a){const k=back(a);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);fill(E(0,0,100,100),col);line(E(0,0,100,100),10);for(const p of d){fill(P(p),'#fff');line(p,6)}outlined(name,0,156,56);g.restore()}
function backCard(){g.fillStyle=lg(0,0,0,1920,[[0,'#0d1730'],[.5,'#14233f'],[1,'#070b16']]);g.fillRect(0,0,W,H);const r=g.createRadialGradient(540,560,20,540,560,620);r.addColorStop(0,'rgba(201,149,43,.25)');r.addColorStop(1,'rgba(201,149,43,0)');g.fillStyle=r;g.fillRect(0,0,W,H);line('M48 48h984v1824h-984Z',6,'#c9952b')}
function endCard(t,n){backCard();const k=back(clamp(t/.35));g.save();g.translate(540,480);g.scale(k,k);fill(E(0,0,188,188),'#c9952b');g.save();g.clip(E(0,0,176,176));g.drawImage(window.photo,-176,-176,352,352);g.restore();g.restore();
 outlined('الدكتور علاء محمد أحمد',540,750,78);outlined('قناة وموقع تميّز 10X',540,890,62,'#ffd36a');g.fillStyle='#fff';g.fillRect(170,950,740,110);g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.font='800 56px sans-serif';g.fillStyle='#14233f';g.fillText('www.tamayuz10x.com',540,1007);
 icon(800,1270,'#d2424c','إعجاب',['M-44 -4 H-22 V52 H-44 Z','M-14 52 V-2 C8 -18 10 -44 14 -58 C38 -58 40 -30 30 -10 L52 -10 C68 -10 66 14 56 16 C68 24 60 40 50 40 C58 52 44 56 34 52 Z'],clamp((t-.15)/.3));icon(540,1270,'#2f7fb8','تعليق',['M-54 -46 H54 Q62 -46 62 -36 V22 Q62 32 52 32 H0 L-32 58 V32 H-52 Q-62 32 -62 22 V-36 Q-62 -46 -54 -46 Z'],clamp((t-.27)/.3));icon(280,1270,'#3f8f5a','مشاركة',['M8 -58 L68 -6 L8 46 V18 C-28 16 -50 30 -66 56 C-66 4 -36 -30 8 -30 Z'],clamp((t-.39)/.3));
 if(n<3){outlined('أكمل معنا',540,1590,120,'#ffd36a');outlined(`الحلقة ${n+1}`,540,1720,58)}else outlined('تابع تميّز',540,1620,110,'#ffd36a')}
function refCard(){backCard();outlined('المرجع العلمي',540,700,90,'#ffd36a');g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#eef2ff';g.font='600 40px sans-serif';['Harvey, J. B. (1974).','The Abilene Paradox:','The Management of Agreement.','Organizational Dynamics.'].forEach((l,i)=>g.fillText(l,540,920+i*74))}
let grain;function finish(){const v=g.createRadialGradient(540,1050,520,540,1000,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(30,10,20,.5)');g.fillStyle=v;g.fillRect(0,0,W,H);
 if(!grain){grain=document.createElement('canvas');grain.width=grain.height=400;const ng=grain.getContext('2d'),id=ng.createImageData(400,400);s=5;for(let i=0;i<id.data.length;i+=4){const q=80+R()*170;id.data.set([q,q,q,255],i)}ng.putImageData(id,0,0)}
 g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.18;g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,W,H);g.restore()}
function cover(n){window.T=1.3;
 if(n===1)world('desert',1.12,540,1300,()=>troop(.4,{speed:4,mood:'sad'}));
 if(n===2)world('desert',1.18,520,1300,()=>council({gz:{mood:'wide',look:1},li:{mood:'angry',talk:.8},mk:{mood:'sad'},fx:{mood:'sad',head:.14},sp:{mood:'wide'}}));
 if(n===3)world('morning',1.5,520,1420,()=>council({gz:{mood:'wide'},li:{mood:'wide'},mk:{mood:'wide'},fx:{mood:'wide'},sp:{mood:'calm',talk:.8}}));
 finish();g.fillStyle=lg(0,0,0,760,[[0,'rgba(8,10,24,.92)'],[.65,'rgba(8,10,24,.6)'],[1,'rgba(8,10,24,0)']]);g.fillRect(0,0,W,760);line('M36 36h1008v1848h-1008Z',8,'#c9952b');
 outlined('تميّز 10X • الحكاية 003',540,300,58,'#ffd36a');fit(TITLE,540,450,150,960,'#fff');fill(E(540,1720,118,118),'#ffd36a');line(E(540,1720,118,118),12);g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.font='800 160px sans-serif';g.fillText(String(n),540,1730)}
function frame(t){const n=window.EP,v=EPV[n];g=X;X.setTransform(1,0,0,1,0,0);window.T=t;
 if(t<.5){cover(n);return}if(t>=v+CARD){refCard();return}if(t>=v){endCard(t-v,n);return}
 let sc=SC[n][0];for(const q of SC[n])if(t>=q[0])sc=q;sc[1](t);X.setTransform(1,0,0,1,0,0);
 const since=t-sc[0];finish();if(since<.14&&sc[0]>0){g.fillStyle=`rgba(255,244,220,${.5*(1-since/.14)})`;g.fillRect(0,0,W,H)}brandBar(n)}
