// One film from the three episodes of a story. Loaded after the story's own files; window.FILM is 'trip' or 'agreed'.
// Owner's current rules: no captions or signs on screen except the bottom bar, no end card, no white flash, no crossed bars.
const FILM={trip:{title:'رحلة لا يريدها أحد',no:'003',cut:[[1,0,50.06],[2,2.62,52.94],[3,0,50.02]]},
 agreed:{title:'وافقنا جميعاً',no:'004',cut:[[1,0,46.05],[2,2.76,48.77],[3,0,50.1]]}}[window.STORY];
const LEN=FILM.cut.reduce((a,[,x,y])=>a+y-x,0);
const at=T=>{for(const [ep,x,y] of FILM.cut){if(T<y-x||ep===3)return[ep,x+T];T-=y-x}};
const text0=outlined,fit0=fit,line0=line,write=CanvasRenderingContext2D.prototype.fillText;
let onPage=false; // true only while the cover or the bar is drawn
CanvasRenderingContext2D.prototype.fillText=function(...a){if(onPage)write.apply(this,a)};
tag=()=>{};
window.SOFT=.45;
const drawn=window.STORY==='trip'?{'هُم يريدون':()=>thumb(0,0,1)}:{
 'هم يريدون':()=>thumb(0,-2,.8),
 'سيغضب':()=>{who('boss',0,430,.62,{mood:'angry'})},
 'سأُعزل':()=>{for(const [x,i] of [[-105,'science'],[-50,'boss']])who(i,x,62,.19,{mood:'angry',look:-1});who('rookie',95,62,.19,{mood:'sad'})},
 'سأخسر':()=>{g.save();g.scale(.55,.55);g.translate(0,10);fill(P('M-90 -130h180v250h-180Z'),'#fffdf4');line0('M-90 -130h180v250h-180Z',6);for(const y of [-90,-50,-10])line0(`M-60 ${y}H60`,6,'#8a7458');line0('M-80 105L80 -115',16,'#c0352b');g.restore()},
 'أبي':()=>{g.save();g.beginPath();g.rect(-138,-222,276,250);g.clip();who('father',0,560,.98,{mood:'sad'});g.restore()},
 'أبيلين':()=>line0('M800 970H910M880 940L914 970L880 1000',14,'#fff')};
function thumb(x,y,k){g.save();g.translate(x,y);g.scale(k,k);const p=P('M-50 -6h28v62h-28ZM-14 54V0C6 -16 10 -40 12 -58C36 -60 40 -32 30 -10H54C70 -10 68 14 58 18C68 26 62 42 52 42C58 52 46 58 34 56Z');fill(p,'#ffd36a');line0('M-50 -6h28v62h-28ZM-14 54V0C6 -16 10 -40 12 -58C36 -60 40 -32 30 -10H54C70 -10 68 14 58 18C68 26 62 42 52 42C58 52 46 58 34 56Z',7);g.restore()}
outlined=(s,...a)=>{if(onPage)return text0(s,...a);if(drawn[s])drawn[s]()};
line=(d,...a)=>{if(typeof d==='string'){
  if(d==='M260 322 V708 M92 505 H428')d='M260 322 V708';                       // window: one bar only
  if(d==='M-55 50 L55 110 M55 50 L-55 110')d='M-62 112 L62 -112'}              // contract: one stroke
 return line0(d,...a)};
if(window.STORY==='agreed'){const room0=room;room=bd=>{room0(bd);const w='#f2efe2',y='#ffd66b',k=(bd||[''])[0];
 // chalk drawings in place of the board's words
 if(k==='رياضيات'){line0('M650 520L740 380L830 520Z',6,w);line0(E(910,450,52,52),6,y)}
 else if(k==='بعد أسبوع'||k==='اجتماع المعلّمين'&&bd[1]!=='من يوافق؟'&&bd[1]!=='دروس إضافية كل سبت؟'){line0(E(790,440,44,44),6,y);for(let i=0;i<8;i++){const a=i*Math.PI/4;line0(`M${790+60*Math.cos(a)} ${440+60*Math.sin(a)}L${790+80*Math.cos(a)} ${440+80*Math.sin(a)}`,6,y)}}
 else{for(let i=0;i<7;i++)line0(`M${640+i*44} 400h32v36h-32Z`,4,i===6?y:w);line0('M912 470V500M896 486L912 504L928 486',5,y)}}}
brandBar=()=>{onPage=true;fill(P('M130 1712h820v164h-820Z'),'rgba(13,23,48,.92)');line0('M130 1712h820v164h-820Z',4,'#c9952b');g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#fff';g.font='800 48px Tajawal, sans-serif';g.fillText(FILM.title,540,1771);
 g.fillStyle='#ffd36a';g.font='800 40px Tajawal, sans-serif';g.fillText('تميّز 10X',800,1838);g.direction='ltr';g.fillStyle='#fff';g.font='800 36px sans-serif';g.fillText('www.tamayuz10x.com',420,1841);fill(E(676,1838,7,7),'#c9952b');onPage=false};
function film(T){const [n,t]=at(T);window.EP=n;window.T=t;g=X;X.setTransform(1,0,0,1,0,0);let sc=SC[n][0];for(const q of SC[n])if(t>=q[0])sc=q;sc[1](t);X.setTransform(1,0,0,1,0,0);finish();brandBar()}
function filmCover(){g=X;X.setTransform(1,0,0,1,0,0);window.T=1.3;window.EP=1;
 if(window.STORY==='trip')world('desert',1.12,540,1250,()=>troop(.4,{speed:4,mood:'sad'}));
 else close('math',1.04,{math:{mood:'sad'},boss:{mood:'happy',talk:.8},science:{mood:'happy'},rookie:{mood:'happy'}});
 X.setTransform(1,0,0,1,0,0);finish();onPage=true;fill(P('M0 0H1080V620H0Z'),lg(0,0,0,620,[[0,'#0f3f47'],[1,'#14606a']]));fill(P('M0 612H1080V630H0Z'),'#c9952b');line0('M36 36h1008v1848h-1008Z',8,'#e8c77a');
 text0('حكايا تميّز • '+FILM.no,540,240,62,'#ffd36a');fit0(FILM.title,540,420,140,900,'#fff');onPage=false}

// softer shade than the three-part version: places stay lit
if(window.STORY==='trip'){const w0=world;world=(m,z,x,y,f,o={})=>w0(m,z,x,y,f,{dim:(o.dim||0)*.4})}
else{
 // thought bubbles sit above every head, and their two dots never touch a face: [y, ry, dot1 x, y, dot2 x, y]
 const AIR={'380,370':[296,210,712,462,776,520],'700,430':[300,190,570,530,540,590],'690,420':[310,205,430,545,335,590],'580,500':[375,190,800,560,830,610],'500,480':[385,190,545,606,545,648]},b0=bubble;
 bubble=(x,y,rx,ry,tx,ty,a,fn)=>{const v=AIR[x+','+y];if(!v)return b0(x,y,rx,ry,tx,ty,a,fn);if(a<=0)return;const k=back(a);
  g.save();g.translate(x,v[0]);g.scale(k,k);const p=E(0,0,rx,v[1]);fill(p,'#fffaf0');g.save();g.clip(p);g.translate(0,v[1]-ry);fn();g.restore();line0(p,6);g.restore();
  for(const [dx,dy,r] of [[v[2],v[3],18],[v[4],v[5],10]]){fill(E(dx,dy,r*k,r*.8*k),'#fffaf0');line0(E(dx,dy,r*k,r*.8*k),4)}};
 // the boss's arm used to swing across the next face
 SC[2].find(q=>q[0]===38.42)[1]=t=>cam(lerp(1.5,1.65,ph(t,38.4,41)),720,900,()=>meet({boss:{mood:'happy',talk:0,tilt:Math.sin(t*5)*.05},math:{mood:'happy'},science:{mood:'happy'}},['دروس السبت','أُلغي القرار']));
}
