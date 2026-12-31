// The school cast and teachers' room, drawn with the helpers in ../series3/art.js.
// person(cfg,{x,y,k,mood,look,open,blink}) stands with the feet at (x,y).
const CAST={
 boss:{name:'المدير',skin:['#dca57a','#b4774f','#f2c69c'],top:['#2f4368','#1b2844','#4a6293'],leg:'#26304a',shoe:'#24160f',hair:'#8d8a86',style:'short',beard:'#9a968f',tie:'#b8402f',tall:1.06},
 science:{name:'معلّمة العلوم',skin:['#e6b48a','#c08660','#f7d3ae'],top:['#2f7a70','#1c4f4a','#4fa396'],leg:'#1c4f4a',shoe:'#3a2014',veil:['#d9a441','#a8741f','#f2cb74'],dress:true,tall:.97},
 math:{name:'معلّم الرياضيات',skin:['#c98e62','#9c6440','#e3ae83'],top:['#b7a07a','#85704e','#d9c6a0'],leg:'#4a3a30',shoe:'#24160f',hair:'#231711',style:'side',beard:'#2a1b13',glasses:true,tall:1},
 rookie:{name:'المعلّم الجديد',skin:['#e0aa7e','#b97d56','#f5cda3'],top:['#d8d4c8','#a8a394','#f5f2ea'],leg:'#34557a',shoe:'#5a3a22',hair:'#3a2214',style:'wave',lanyard:true,tall:.95}};
// hi-res sprite cache, so close-ups stay sharp and the texture does not shimmer between frames
const HQ=new Map();
function hq(key,fn){let c=HQ.get(key);if(!c){c=document.createElement('canvas');c.width=880;c.height=1920;const keep=g,ks=s;g=c.getContext('2d');g.scale(2,2);g.translate(220,880);s=[...key].reduce((a,ch)=>(a*31+ch.charCodeAt(0))%2147483646,7)+1;fn();g=keep;s=ks;HQ.set(key,c)}g.drawImage(c,-220,-880,440,960)}
function person(c,o){const [sb,sd,sl]=c.skin,[tb,td,tl]=c.top,k=(o.k||1)*c.tall,mood=o.mood||'calm',up=o.up||0;
 g.save();g.translate(o.x,o.y);g.scale(k,k);contact(150);
 const id=c.name;
 hq(id+'|back',()=>{
  if(!c.dress)for(const d of [-1,1])part(P(`M${d*8} -330 L${d*84} -330 L${d*70} -24 L${d*22} -24 Z`),c.leg,'#141a28',c.leg,[Math.min(d*8,d*84),-330,80,306],{n:60,ang:1.5});
  for(const d of [-1,1])part(E(d*52,-14,42,19),c.shoe,'#0e0805','#7a5a40',[d*52-42,-33,84,38],{n:12});
  if(c.veil)part(P('M-112 -650 C-130 -790 130 -790 112 -650 C122 -560 150 -500 160 -430 C60 -470 -60 -470 -160 -430 C-150 -500 -122 -560 -112 -650 Z'),c.veil[0],c.veil[1],c.veil[2],[-160,-760,320,330],{ang:1.6,n:260});
  const body=c.dress?'M-86 -548 C-40 -572 40 -572 86 -548 C112 -470 96 -380 112 -300 L144 -34 C60 -14 -60 -14 -144 -34 L-112 -300 C-96 -380 -112 -470 -86 -548 Z':'M-100 -546 C-50 -574 50 -574 100 -546 C122 -470 98 -400 100 -300 C40 -284 -40 -284 -100 -300 C-98 -400 -122 -470 -100 -546 Z';
  part(P(body),tb,td,tl,[-145,-572,290,c.dress?550:290],{ang:1.6,n:c.dress?520:300});
  if(c.tie){fill(P('M-36 -562 L0 -470 L36 -562 Z'),'#f6f1e6');fill(P('M-10 -548 h20 l8 118 l-18 22 l-18 -22 Z'),c.tie);line('M-40 -562 L-2 -440 L40 -562 M0 -440 V-304',4,td);for(const y of [-412,-372])fill(E(14,y,6,6),'#caa257')}
  else if(c.dress){line('M-112 -300 C-40 -280 40 -280 112 -300',7,td);line('M0 -520 V-60',4,td,.6)}
  else{line('M-34 -564 L0 -522 L34 -564',5,td);line('M0 -522 V-304',4,td,.7)}
  if(c.lanyard){line('M-44 -556 L-6 -420 M44 -556 L6 -420',6,'#c0452f');fill(P('M-30 -424 h60 v72 h-60 Z'),'#fdf6e4');line('M-30 -424 h60 v72 h-60 Z M-18 -380 h36 M-18 -368 h26',3)}
  part(P('M-30 -610 H30 L34 -552 Q0 -530 -34 -552 Z'),sb,sd,sl,[-34,-610,68,70],{n:6})});
 // arms: the right arm swings up from the shoulder when a hand is raised (then it is drawn over the head)
 const arm=d=>{const a=d>0?up:0;g.save();g.translate(d*84,-520);g.rotate(-d*2.78*a);g.translate(-d*84,520);
  hq(id+'|arm'+d,()=>{part(P(`M${d*84} -540 C${d*140} -520 ${d*158} -420 ${d*146} -318 L${d*104} -314 C${d*110} -390 ${d*100} -440 ${d*74} -470 Z`),tb,td,tl,[Math.min(d*70,d*190),-545,120,235],{ang:1.5,n:90});part(E(d*126,-296,23,29,d*.15),sb,sd,sl,[d*126-23,-325,46,58],{n:6})});g.restore()};
 arm(-1);if(up<.3)arm(1);g.save();
 g.translate(0,-668+(o.bob||0));g.rotate(o.tilt||0);g.translate(0,668);
 hq(id+'|head',()=>{g.translate(0,-668);
  if(!c.veil)for(const d of [-1,1])part(E(d*86,4,17,24),sb,sd,sl,[d*86-17,-20,34,48],{n:4});
  const face=P(c.veil?'M-74 -34 C-70 -96 70 -96 74 -34 C80 30 46 86 0 90 C-46 86 -80 30 -74 -34 Z':'M-86 -30 C-86 -112 86 -112 86 -30 C92 36 52 94 0 98 C-52 94 -92 36 -86 -30 Z');
  fill(face,lg(-60,-90,70,100,[[0,sl],[.55,sb],[1,sd]]));line(face,3.4,INK,.75);
  g.save();g.globalAlpha=.28;g.filter='blur(7px)';for(const d of [-1,1])fill(E(d*48,30,20,13),'#e2664f');g.restore();
  if(c.beard)part(P('M-80 8 C-72 66 -34 106 0 108 C34 106 72 66 80 8 C62 36 44 38 30 36 C14 30 -14 30 -30 36 C-44 38 -62 36 -80 8 Z'),c.beard,'#1a100a',c.beard,[-82,8,164,100],{ang:1.6,n:150});
  line('M4 -4 C8 14 18 24 2 30',4,sd,.9)});
 g.translate(0,-668);
 const eo={blink:o.blink,wide:mood==='wide',happy:mood==='happy',look:o.look||0};eye(-34,-14,17,'#4a2a12',eo);eye(34,-14,17,'#4a2a12',eo);
 brows(-35,35,-45,20,mood,8,c.hair==='#8d8a86'||c.hair==='#e8e4dc'?'#6f6b66':'#2a1a10');
 mouth(0,54,c.beard?22:26,mood,o.open||0);
 if(c.glasses){for(const d of [-1,1]){fill(E(d*34,-13,28,25),'rgba(200,230,255,.14)');line(E(d*34,-13,28,25),5,'#1c120c')}line('M-7 -18 Q0 -24 7 -18 M-62 -16 L-86 -8 M62 -16 L86 -8',4.5,'#1c120c')}
 g.translate(0,668);
 hq(id+'|front',()=>{g.translate(0,-668);
  if(c.veil){const f=P('M-104 -20 C-116 -150 116 -150 104 -20 C106 60 80 104 0 128 C-80 104 -106 60 -104 -20 Z M-70 -30 C-78 30 -46 84 0 90 C46 84 78 30 70 -30 C64 -94 -64 -94 -70 -30 Z');g.save();g.clip(f,'evenodd');part(P('M-130 -160 H130 V140 H-130 Z'),c.veil[0],c.veil[1],c.veil[2],[-110,-140,220,270],{ang:1.6,n:420});g.restore();line('M-104 -20 C-116 -150 116 -150 104 -20 C106 60 80 104 0 128 C-80 104 -106 60 -104 -20 Z',3.4,INK,.75);line('M-70 -30 C-78 30 -46 84 0 90 C46 84 78 30 70 -30 C64 -94 -64 -94 -70 -30 Z',3.4,INK,.6);line('M-60 96 C-20 130 30 128 66 98',4,c.veil[1])}
  else{const h=c.style==='short'?'M-90 -24 C-106 -118 -50 -132 0 -126 C56 -134 108 -110 90 -24 C76 -52 76 -72 56 -82 C20 -68 -34 -70 -60 -88 C-76 -70 -74 -48 -90 -24 Z':c.style==='side'?'M-92 -16 C-112 -116 -40 -150 30 -132 C92 -124 108 -82 90 -20 C80 -56 66 -76 44 -84 C0 -66 -52 -70 -70 -90 C-82 -68 -80 -44 -92 -16 Z':'M-92 -18 C-118 -96 -76 -146 -20 -136 C0 -166 70 -150 68 -126 C110 -116 110 -70 90 -20 C82 -54 72 -70 56 -76 C28 -58 -14 -96 -34 -72 C-60 -84 -84 -52 -92 -18 Z';
   part(P(h),c.hair,'#120a06',c.style==='short'?'#c9c6c0':'#6b4730',[-115,-165,230,150],{ang:-.5,n:260})}});
 g.restore();if(up>=.3)arm(1);g.restore()}
function room(bd=['اجتماع المعلّمين','دروس إضافية كل سبت؟']){const W2=1080;fill(P('M0 0H1080V1920H0Z'),lg(0,0,0,1350,[[0,'#d8b98c'],[1,'#ecd7ad']]));
 // window with morning light
 fill(P('M70 300 h380 v430 h-380 Z'),'#6b432a');fill(P('M92 322 h336 v386 h-336 Z'),lg(0,322,0,708,[[0,'#7fb4d4'],[1,'#fde4b4']]));
 for(const [x,y,r] of [[140,690,80],[240,710,95],[360,680,85]])fill(E(x,y,r,r*.7),'#5c8a45');fill(P('M92 708h336v14H92Z'),'#6b432a');line('M260 322 V708 M92 505 H428',12,'#6b432a');
 // board
 fill(P('M570 320 h440 v330 h-440 Z'),'#7a4a2a');fill(P('M590 340 h400 v290 h-400 Z'),lg(590,340,990,630,[[0,'#2f5a48'],[1,'#1f3f34']]));
 g.fillStyle='#f2efe2';g.textAlign='center';g.direction='rtl';g.font='800 46px Tajawal';g.textBaseline='alphabetic';g.fillText(bd[0],790,420);g.font='800 35px Tajawal';g.fillStyle='#ffd66b';g.fillText(bd[1],790,500);line('M650 540 H930 M700 575 H880',5,'#f2efe2',.35);
 // clock
 fill(E(510,300,52,52),'#fdf6e4');line(E(510,300,52,52),8,'#6b432a');line('M510 300 V266 M510 300 L534 312',6);
 fill(P('M0 1230H1080V1920H0Z'),lg(0,1230,0,1920,[[0,'#a8764a'],[1,'#6a4128']]));for(let x=-300;x<1400;x+=150)line(`M540 900 L${x+(x-540)*1.4} 1920`,3,'#5a351f',.0);for(const y of [1300,1420,1600,1830])line(`M0 ${y} H1080`,3,'#5a351f',.45);line('M0 1230 H1080',10,'#7a4a2a')}

CAST.father={name:'الأب',skin:['#c89470','#9a6a48','#e2b392'],top:['#8a7458','#5c4a36','#b09a78'],leg:'#5c4a36',shoe:'#3a2014',hair:'#e8e4dc',style:'short',beard:'#d8d4cc',dress:true,tall:.93};
CAST.kid1={name:'طفل',skin:['#eab78e','#c28a62','#fbd5ae'],top:['#d96b4a','#a4452c','#f2936f'],leg:'#34557a',shoe:'#3a2014',hair:'#3a2214',style:'wave',tall:.62};
CAST.kid2={name:'طفلة',skin:['#eab78e','#c28a62','#fbd5ae'],top:['#7a5aa8','#4f3874','#a084cc'],leg:'#4f3874',shoe:'#3a2014',veil:['#e58aa0','#b75c74','#f6b6c4'],dress:true,tall:.55};
