// Jointed figures: two-bone limbs, weight, walk cycle, gaze, and cloth that lags behind the body.
const mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*t):a+(b-a)*t;
const spring=(t,f=2.6,d=5)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(TAU*f*t);           // overshoots, then settles
const io=t=>{t=clamp(t);return t*t*(3-2*t)};
// value over time: [[time,value,'s'|'e'],...]; 's' springs into the value
function key(t,K){let v=K[0][1];for(let i=1;i<K.length;i++){const [a,b,m,len]=K[i];if(t<a)break;const u=t-a;v=mix(v,b,m==='s'?spring(u,2.2,6):io(u/(len||.3)))}return v}
function bend(a,b,l1,l2,s){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy)||1,(l1+l2)*.999),A=Math.atan2(dy,dx),c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),q=A+s*Math.acos(c),j=[a[0]+Math.cos(q)*l1,a[1]+Math.sin(q)*l1],e=[a[0]+Math.cos(A)*d,a[1]+Math.sin(A)*d];return [j,e]}
function curve(a,j,e){const o=[a],p=mix(a,j,.62),q=mix(j,e,.38);for(let i=0;i<=8;i++){const u=i/8,v=1-u;o.push([v*v*p[0]+2*v*u*j[0]+u*u*q[0],v*v*p[1]+2*v*u*j[1]+u*u*q[1]])}o.push(e);return o}
// one stride: no sliding, the planted foot moves back exactly as fast as the body moves on
function step(p,S){p=((p%1)+1)%1;if(p<.5)return [mix(S,-S,p*2),0,0];const u=(p-.5)*2;return [mix(-S,S,io(u)),-Math.sin(Math.PI*u)*S*.62,Math.sin(TAU*u)*.45]}
function gait(dist,k,S,amp){const p=dist/(k*4*S),a=step(p,S),b=step(p+.5,S);return {fF:[a[0]*amp,a[1]*amp,a[2]*amp],fB:[b[0]*amp,b[1]*amp,b[2]*amp],bob:-Math.cos(p*2*TAU)*9*amp,swing:Math.cos(p*TAU)*amp}}
function rig(c,o){const k=o.k||1,d=o.dir||1,sk=SKIN,back=c=>c.map((v,i)=>i===2?c[0]:c[1]);
 const hip=[o.hx||0,-(o.hip??292)+(o.bob||0)],L=o.lean||0,rot=(x,y,a=L,q=hip)=>[q[0]+x*Math.cos(a)-y*Math.sin(a),q[1]+x*Math.sin(a)+y*Math.cos(a)];
 const st=o.stretch||0,shl=rot(0,-222*(1+st)),fF=o.fF||[14,0,0],fB=o.fB||[-22,0,0];
 g.save();g.translate(o.x,o.floor);g.scale(k*d,k);
 g.save();g.filter='blur(14px)';fill(E(hip[0]*.5+(fF[0]+fB[0])/2,6,130+Math.abs(fF[0]-fB[0])*.4,20),'rgba(0,0,0,.5)');g.restore();
 const leg=(f,off,col)=>{const [j,e]=bend([hip[0]+off,hip[1]+6],[f[0],f[1]-26],150,146,-1);limb(curve([hip[0]+off,hip[1]+6],j,e),62,40,col);g.save();g.translate(e[0],e[1]);g.rotate(f[2]||0);solid(P('M-26 -8 Q-30 26 -2 26 H50 Q64 0 22 -12 Z'),['#2a2026','#130d12','#54404a'],[-30,-14,96,42]);g.restore();return j};
 const arm=(h,off,col,grip,front)=>{const s0=rot(off,-222*(1+st)+34),[j,e]=bend(s0,h,118,112,1);limb(curve(s0,j,e),50,34,col);const a=Math.atan2(e[1]-j[1],e[0]-j[0]);g.save();g.translate(e[0],e[1]);g.rotate(a);
  if(o.prop&&front)o.prop(grip);
  // palm, fingers and thumb: they open and close with grip
  const gr=grip||0;for(const [y,l] of [[-13,34],[-2,40],[9,36]])limb([[10,y],[10+l*(1-gr*.45),y+gr*8]],15,13,sk);solid(E(4,0,22,20),sk,[-18,-20,44,40]);limb([[2,-12],[20-gr*4,-26+gr*14]],14,12,sk);g.restore()};
 const kb=leg(fB,-12,back(c.pants)),hF=o.hF||[60,hip[1]-20],hB=o.hB||[40,hip[1]-10];
 arm(hB,30,back(c.coat),o.gB,false);const kf=leg(fF,8,c.pants);
 const hd=rot(12+(o.hdx||0),-350*(1+st*.8)+(o.hdy||0)),sw=o.sway||0;
 if(c.veil){const [sx,sy]=shl;solid(P(`M${hd[0]-108} ${hd[1]-10} C${hd[0]-126} ${hd[1]-132} ${hd[0]+110} ${hd[1]-132} ${hd[0]+92} ${hd[1]-6} C${hd[0]+96} ${hd[1]+70} ${sx+96} ${sy+20} ${sx+96+sw*.4} ${sy+84} C${sx+40+sw*.5} ${sy+64} ${sx-60+sw} ${sy+70} ${sx-140+sw} ${sy+118} C${sx-128+sw*.4} ${sy+20} ${hd[0]-114} ${hd[1]+70} ${hd[0]-108} ${hd[1]-10} Z`),c.veil,[hd[0]-140,hd[1]-130,264,380])}
 // coat: shoulders follow the spine, the hem follows the knees
 {const a=rot(-50,-222*(1+st)),b=rot(50,-222*(1+st)),n=rot(2,-250*(1+st)),w1=rot(-82,-120),w2=rot(78,-120),long=c.long,hy=long?hip[1]+(o.sit?44:104):hip[1]+30,r=long?Math.max(88,kf[0]+44,kb[0]+40):Math.max(68,hip[0]+68),l=long?Math.min(-86,kb[0]-44,kf[0]-40):Math.min(-68,hip[0]-68);
  solid(P(`M${a} Q${n} ${b} C${w2} ${r} ${hip[1]-60} ${r+sw*.3} ${hy} Q${(l+r)/2} ${hy+26} ${l+sw*.6} ${hy+4} C${l} ${hip[1]-60} ${w1} ${a} Z`),c.coat,[l,n[1],r-l,hy-n[1]+30]);
  if(c.shirt)fill(P(`M${rot(-4,-236*(1+st))} L${rot(34,-150)} L${rot(50,-222*(1+st))} Z`),c.shirt);
  if(c.steth){const q=(x,y)=>rot(x,y);g.lineCap='round';line(`M${q(-4,-226)} C${q(-8,-150)} ${q(20,-112)} ${q(44,-112)} C${q(74,-112)} ${q(66,-170)} ${q(54,-222)}`,10,'#2b3550');fill(E(...q(44,-108),17,17),'#c9d2e0')}}
 limb([rot(6,-222*(1+st)),[hd[0]-2,hd[1]+70]],40,36,sk);
 const drawHead=()=>{g.save();g.translate(...hd);g.rotate(L*.5+(o.tilt||0));const sq=o.squash||0;g.scale(1+sq,1-sq);solid(E(0,0,96,102),sk,[-96,-102,192,204]);
 const T=(o.turn??1),fx=(T-1)*44;                                   // the face slides round the head as it turns
 if(c.hair)solid(P('M-96 -6 C-116 -130 92 -150 98 -34 C72 -70 40 -78 12 -74 C-22 -68 -52 -54 -56 -10 C-58 30 -76 46 -84 44 C-92 30 -96 14 -96 -6 Z'),c.hair,[-116,-135,216,180],0);
 if(c.veil){const f=P('M-104 -8 C-122 -138 122 -138 104 -8 C110 76 66 120 8 124 C-58 120 -100 74 -104 -8 Z'),h=new Path2D();h.addPath(P('M-44 -20 C-40 -84 84 -92 94 -16 C100 52 60 98 20 98 C-22 96 -48 50 -44 -20 Z'),new DOMMatrix().translate(fx*.6,0));const b=new Path2D();b.addPath(f);b.addPath(h);g.save();g.clip(b,'evenodd');solid(P('M-130 -150H130V140H-130Z'),c.veil,[-120,-130,240,260],0);g.restore();line(h,5,'rgba(0,0,0,.3)');line(f,5,'rgba(255,196,120,.7)')}
 g.translate(fx,0);const m=o.mouth||0,jaw=m*16;
 if(c.beard)solid(P(`M-18 34 C10 56 60 56 ${92-fx*.4} 30 C94 ${90+jaw} 56 ${122+jaw} 24 ${120+jaw} C-8 ${116+jaw} -24 84 -18 34 Z`),c.beard,[-24,34,120,100],0);
 const [lx,ly]=o.look||[0,0],w=o.wide||0,lid=o.lid||0,B=o.brow||[0,0];
 for(const [ex,r] of [[18,17],[68,15]]){const ry=(23+w*9)*(1-lid),rx=r+w*4;if(ry<4){line(`M${ex-r} -6 Q${ex} 6 ${ex+r} -6`,6,'#1b1116');continue}
  g.save();g.clip(E(ex,-8,rx,ry));fill(E(ex,-8,rx,ry),'#fffaf0');const px=ex+lx*7,py=-8+ly*9,pr=11-w*2.5;fill(E(px,py,pr,pr*1.15),'#1b1116');fill(E(px+4,py-5,3.6,3.6),'#fff');g.restore();line(E(ex,-8,rx,ry),4,'rgba(60,30,20,.7)')}
 line(`M-6 ${-44-w*14-B[0]*14} Q14 ${-54-w*14} 38 ${-42-w*14-B[1]*14}`,10,'#3a2018');line(`M52 ${-42-w*14-B[1]*14} Q70 ${-54-w*14} 90 ${-44-w*14-B[0]*14}`,10,'#3a2018');
 const sm=o.smile||0;if(m>.08){const W1=15+sm*8-w*2,H1=4+m*19;g.save();g.clip(E(52,54,W1,H1));fill(E(52,54,W1,H1),'#3a1410');fill(E(52,54+H1*.7,W1*.8,H1*.55),'#d86a5a');fill(P(`M${52-W1} ${54-H1}h${W1*2}v${H1*.35}h${-W1*2}Z`),'#fffaf0');g.restore()}else line(`M32 ${52-sm*6} Q52 ${52+sm*16} 72 ${52-sm*6}`,7,'#3a2018');
 if(c.glasses){line(E(18,-8,28,29),6,'#2a1c22');line(E(70,-8,25,27),6,'#2a1c22');line('M-10 -10 L-56 -2',6,'#2a1c22')}
 g.filter='blur(8px)';fill(E(0,32,20,13),'rgba(226,100,90,.3)');g.filter='none';
 if(o.sweat){for(const [x,y,q] of [[-30,-60,0],[-62,-20,.45]]){const u=(window.T*1.3+q)%1;g.globalAlpha=Math.sin(Math.PI*u);fill(P(`M${x} ${y+u*50} q12 18 0 24 q-12 -6 0 -24Z`),'#a9dcff')}g.globalAlpha=1}
 g.restore()};
 drawHead();arm(hF,-20,c.coat,o.gF,true);g.restore();
 const toW=p=>[o.x+p[0]*k*d,o.floor+p[1]*k];return {hF:toW(hF),hB:toW(hB),head:toW(hd)}}
const blinkAt=(t,o=0)=>{const u=(t+o)%2.9;return u<.16?Math.sin(Math.PI*u/.16):0};
const speak=t=>EPW[1].some(([x,y])=>t>=x&&t<y)?.25+.75*Math.abs(Math.sin(t*11)*Math.cos(t*4.3)):0;
