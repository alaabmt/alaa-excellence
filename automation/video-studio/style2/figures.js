// Original round-headed paper-theatre figures with soft volume and a warm rim light.
const W=1080,H=1920,TAU=Math.PI*2,cv=document.getElementById('c');let g=cv.getContext('2d');
let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+R()*(b-a);
const E=(x,y,rx,ry,a=0)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);return p},P=d=>new Path2D(d);
const lg=(x0,y0,x1,y1,c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>Array.isArray(v)?q.addColorStop(v[0],v[1]):q.addColorStop(i/(c.length-1),v));return q};
const fill=(p,c)=>{g.fillStyle=c;g.fill(p)};
// shape with volume: body colour, inner shade on the far side, warm rim on the lit side
let RIM=[5,.62];
function solid(p,[mid,dark,light],box,rim=1){const [x,y,w,h]=box;fill(p,lg(x,y,x+w,y+h*.6,[dark,mid,light]));g.save();g.clip(p);
 const sw=Math.min(30,Math.max(6,Math.min(w,h)*.2));g.filter=`blur(${sw*.42}px)`;g.lineWidth=sw;g.strokeStyle='rgba(28,10,40,.30)';g.translate(sw*.4,-sw*.28);g.stroke(p);g.translate(-sw*.4,sw*.28);g.filter='none';
 if(rim){g.lineWidth=RIM[0];g.strokeStyle=`rgba(255,206,142,${RIM[1]})`;g.translate(-RIM[0]*.55,RIM[0]*.3);g.stroke(p)}g.restore()}
// a limb: a tapered capsule through the given points
function limb(pts,w0,w1,col,rim=1){const L=[],Rr=[];for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,w=(w0+(w1-w0)*i/(pts.length-1))/2;L.push([pts[i][0]+nx*w,pts[i][1]+ny*w]);Rr.unshift([pts[i][0]-nx*w,pts[i][1]-ny*w])}
 const p=new Path2D();p.moveTo(...L[0]);L.slice(1).forEach(q=>p.lineTo(...q));const e=pts.at(-1),a=Math.atan2(L.at(-1)[1]-e[1],L.at(-1)[0]-e[0]);p.arc(e[0],e[1],w1/2,a,a-Math.PI,true);Rr.slice(1).forEach(q=>p.lineTo(...q));const b=Math.atan2(Rr.at(-1)[1]-pts[0][1],Rr.at(-1)[0]-pts[0][0]);p.arc(pts[0][0],pts[0][1],w0/2,b,b-Math.PI,true);p.closePath();
 const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x=Math.min(...xs)-w0,y=Math.min(...ys)-w0;solid(p,col,[x,y,Math.max(...xs)+w0-x,Math.max(...ys)+w0-y],rim)}
const SKIN=['#e6b088','#bd8260','#ffd9b6'];
// o: k, dir (1 faces right), sit, coat, pants, veil, hair, beard, glasses, mood, hand:[x,y] front hand, steth
function figure(x,floor,o){const k=o.k||1,d=o.dir||1,sit=o.sit,hip=sit?-230:-300,sh=hip-235+(o.bob||0),hy=sh-128,sk=o.skin||SKIN;
 g.save();g.translate(x,floor);g.scale(k*d,k);
 g.save();g.filter='blur(14px)';fill(E(sit?60:0,4,150,22),'rgba(0,0,0,.55)');g.restore();
 const back=c=>c.map((v,i)=>i===2?c[0]:c[1]);
 const leg=(off,col,shoe)=>{const knee=sit?[150+off,hip+8]:[off*.5,(hip)/2],foot=sit?[150+off,-22]:[off,-22];limb([[off*.3,hip],knee,foot],62,44,col);solid(P(`M${foot[0]-28} -30 Q${foot[0]-30} 2 ${foot[0]} 2 H${foot[0]+52} Q${foot[0]+66} -28 ${foot[0]+22} -38 Z`),['#2a2026','#130d12','#54404a'],[foot[0]-30,-40,96,42])};
 const arm=(off,col,hand)=>{const s0=[off,sh+36],el=[(off+hand[0])/2-34,(sh+36+hand[1])/2+34];limb([s0,el,hand],52,36,col);solid(E(hand[0]+8,hand[1]+2,24,21,.3),sk,[hand[0]-16,hand[1]-20,48,44])};
 const coat=o.coat,pants=o.pants;
 leg(46,back(pants));arm(34,back(coat),o.hand2||[96,hip-40]);leg(-10,pants);
 if(o.veil)solid(P(`M-104 ${hy-10} C-122 ${hy-132} 116 ${hy-132} 100 ${hy-10} C108 ${hy+60} 104 ${sh+30} 128 ${sh+90} C60 ${sh+62} -70 ${sh+62} -136 ${sh+100} C-112 ${sh+30} -108 ${hy+70} -104 ${hy-10} Z`),o.veil,[-136,hy-130,264,sh-hy+230]);
 // torso
 const long=o.long?hip+(sit?36:120):hip+28;
 solid(P(`M-52 ${sh} Q0 ${sh-30} 52 ${sh} Q78 ${sh+40} ${o.long?96:68} ${long} Q0 ${long+24} ${o.long?-92:-70} ${long} Q-80 ${sh+40} -52 ${sh} Z`),coat,[-96,sh-30,192,long-sh+50]);
 if(o.shirt){fill(P(`M-6 ${sh-12} L34 ${sh+78} L52 ${sh-4} Z`),o.shirt);g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=4;g.stroke(P(`M34 ${sh+78} Q40 ${sh+150} 36 ${long}`))}
 if(o.steth){g.strokeStyle='#2b3550';g.lineWidth=10;g.lineCap='round';g.stroke(P(`M-4 ${sh-6} C-8 ${sh+70} 22 ${sh+108} 46 ${sh+108} C74 ${sh+108} 66 ${sh+50} 56 ${sh}`));fill(E(46,sh+112,17,17),'#c9d2e0');fill(E(46,sh+112,8,8),'#2b3550')}
 // neck, head
 limb([[6,sh+4],[12,sh-44]],40,36,sk);
 g.save();g.translate(12,hy);g.rotate(o.tilt||0);
 solid(E(0,0,96,102),sk,[-96,-102,192,204]);
 if(o.hair)solid(P('M-96 -6 C-116 -130 92 -150 98 -34 C72 -70 40 -78 12 -74 C-22 -68 -52 -54 -56 -10 C-58 30 -76 46 -84 44 C-92 30 -96 14 -96 -6 Z'),o.hair,[-116,-135,216,180],0);
 if(o.veil){const f=P('M-104 -8 C-122 -138 122 -138 104 -8 C110 76 66 120 8 124 C-58 120 -100 74 -104 -8 Z');const hole=P('M-44 -20 C-40 -84 84 -92 94 -16 C100 52 60 98 20 98 C-22 96 -48 50 -44 -20 Z');const both=new Path2D();both.addPath(f);both.addPath(hole);g.save();g.clip(both,'evenodd');solid(P('M-130 -150H130V140H-130Z'),o.veil,[-120,-130,240,260],0);g.restore();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=5;g.stroke(hole);g.strokeStyle='rgba(255,196,120,.7)';g.stroke(f)}
 if(o.beard)solid(P('M-18 34 C10 56 60 56 92 30 C94 90 56 122 24 120 C-8 116 -24 84 -18 34 Z'),o.beard,[-24,34,120,90],0);
 // face, turned toward dir
 const mood=o.mood||'calm';
 for(const [ex,r] of [[18,13],[68,11]]){if(o.blink){g.strokeStyle='#1b1116';g.lineWidth=6;g.stroke(P(`M${ex-r} -8 Q${ex} 2 ${ex+r} -8`));continue}fill(E(ex,-8,r*(mood==='wide'?1.35:1),r*(mood==='wide'?1.6:1.3)),'#1b1116');fill(E(ex+4,-14,r*.32,r*.32),'#fff')}
 const br={calm:[0,0],sad:[10,-12],angry:[-12,10],wide:[-12,-12],happy:[-4,-4]}[mood];g.strokeStyle='#3a2018';g.lineWidth=9;g.lineCap='round';
 g.stroke(P(`M-2 ${-38+br[0]} L36 ${-38+br[1]}`));g.stroke(P(`M54 ${-38+br[1]} L86 ${-38+br[0]}`));
 g.lineWidth=7;if(o.open){fill(E(52,52,15,5+o.open*13),'#3a1410');fill(E(52,56+o.open*7,9,3+o.open*3),'#d86a5a')}else if(mood==='happy')g.stroke(P('M32 46 Q52 66 72 44'));else if(mood==='sad')g.stroke(P('M34 58 Q52 40 70 56'));else if(mood==='wide'){fill(E(52,52,13,16),'#3a1410')}else g.stroke(P('M36 52 Q52 56 68 50'));
 if(o.glasses){g.strokeStyle='#2a1c22';g.lineWidth=6;g.stroke(E(18,-8,26,24));g.stroke(E(70,-8,22,22));g.stroke(P('M44 -10 H49 M-8 -10 L-60 -2'))}
 g.fillStyle='rgba(226,100,90,.28)';g.filter='blur(8px)';g.fill(E(0,30,20,13));g.filter='none';
 g.restore();
 arm(-22,coat,o.hand||[112,hip-14]);
 g.restore()}
function glow(x,y,r,c){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
function house(x,y,w,h,col,lit){fill(P(`M${x} ${y}h${w}v${h}h${-w}Z`),col);fill(P(`M${x-10} ${y}h${w+20}v16h${-w-20}Z`),'#3a3a4a');for(let i=0;i<Math.floor(w/70);i++)for(let j=0;j<Math.floor(h/95);j++){const wx=x+22+i*70,wy=y+40+j*95,on=R()<lit;fill(P(`M${wx} ${wy}h34v48h-34Z`),on?'#ffb347':'#14141f');if(on){glow(wx+17,wy+24,60,'rgba(255,170,60,.22)');g.strokeStyle='#5a3418';g.lineWidth=4;g.stroke(P(`M${wx+17} ${wy}v48`))}}}
