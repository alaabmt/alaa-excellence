// Jointed figures: two-bone limbs, weight, walk cycle, gaze, and cloth that lags behind the body.
const mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*t):a+(b-a)*t;
const spring=(t,f=2.6,d=5)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(TAU*f*t);           // overshoots, then settles
const io=t=>{t=clamp(t);return t*t*(3-2*t)};
// value over time: [[time,value,'s'|'e'],...]; 's' springs into the value
function key(t,K){let v=K[0][1];for(let i=1;i<K.length;i++){const [a,b,m,len]=K[i];if(t<a)break;const u=t-a;v=mix(v,b,m==='s'?spring(u,2.2,6):io(u/(len||.3)))}return v}
function bend(a,b,l1,l2,s){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy)||1,(l1+l2)*.999),A=Math.atan2(dy,dx),c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),q=A+s*Math.acos(c),j=[a[0]+Math.cos(q)*l1,a[1]+Math.sin(q)*l1],e=[a[0]+Math.cos(A)*d,a[1]+Math.sin(A)*d];return [j,e]}
function curve(a,j,e){const o=[a],p=mix(a,j,.42),q=mix(j,e,.58);for(let i=0;i<=14;i++){const u=i/14,v=1-u;o.push([v*v*p[0]+2*v*u*j[0]+u*u*q[0],v*v*p[1]+2*v*u*j[1]+u*u*q[1]])}o.push(e);return o}
// one stride: no sliding, the planted foot moves back exactly as fast as the body moves on
function step(p,S){p=((p%1)+1)%1;if(p<.5)return [mix(S,-S,p*2),0,0];const u=(p-.5)*2;return [mix(-S,S,io(u)),-Math.sin(Math.PI*u)*S*.62,Math.sin(TAU*u)*.45]}
function gait(dist,k,S,amp){const p=dist/(k*4*S),a=step(p,S),b=step(p+.5,S);return {fF:[a[0]*amp,a[1]*amp,a[2]*amp],fB:[b[0]*amp,b[1]*amp,b[2]*amp],bob:-Math.cos(p*2*TAU)*9*amp,swing:Math.cos(p*TAU)*amp}}
const tone=(c,a)=>`rgba(${c},${a})`;
function rig(c,o){const k=o.k||1,d=o.dir||1,sk=SKIN,back=c=>[c[1],c[1],c[0]],woman=!!c.veil,HS=.9;
 const hip=[o.hx||0,-(o.hip??292)+(o.bob||0)],L=o.lean||0,rot=(x,y,a=L,q=hip)=>[q[0]+x*Math.cos(a)-y*Math.sin(a),q[1]+x*Math.sin(a)+y*Math.cos(a)];
 const st=o.stretch||0,TH=-222*(1+st),shl=rot(0,TH),fF=o.fF||[14,0,0],fB=o.fB||[-22,0,0];
 g.save();g.translate(o.x,o.floor);g.scale(k*d,k);
 if(!o.noShadow){g.save();g.filter='blur(14px)';fill(E(hip[0]*.5+(fF[0]+fB[0])/2,6,130+Math.abs(fF[0]-fB[0])*.4,20),'rgba(0,0,0,.5)');g.restore()}
 const leg=(f,off,col)=>{const [j,e]=bend([hip[0]+off,hip[1]+6],[f[0],f[1]-26],138,134,-1);limb(curve([hip[0]+off,hip[1]+6],j,e),64,40,col);g.save();g.translate(e[0],e[1]);g.rotate(f[2]||0);
  const s=woman?['#5b3b46','#2e1b22','#8a6070']:['#3a2a26','#1a110f','#6b5148'];solid(P('M-25 -6 Q-32 22 -26 24 H56 Q62 6 34 -2 Q20 -8 16 -14 H-20 Z'),s,[-30,-14,96,40]);fill(P('M-28 19H58V27H-28Z'),'#120c10');g.restore();return j};
 // hand: one soft shape, fingers read by fine lines
 const hand=(gr,front)=>{for(const [y,l,w] of [[-11,31,14],[0,37,14.5],[11,33,13.5]]){const m=[12+l*.55,y-gr*3],e=[12+l*(1-gr*.52),y+gr*11];limb(curve([8,y],m,e),w+2,w-2.5,sk,0)}solid(P('M-16 -15 Q4 -24 20 -18 Q28 0 20 18 Q2 24 -16 14 Z'),sk,[-16,-22,44,44],0);limb(curve([0,-12],[12,-27+gr*4],[25-gr*3,-25+gr*16]),14.5,11,sk,0);line('M14 -5L26 -5.5 M14 6L26 6',2,'rgba(120,64,40,.35)')};
 const arm=(h,off,col,grip,front)=>{const s0=rot(off,TH+34),[j,e]=bend(s0,h,118,112,1),a=Math.atan2(e[1]-j[1],e[0]-j[0]),at=u=>[mix(j[0],e[0],u),mix(j[1],e[1],u)];limb([at(.7),e],30,27,sk,0);{const C=curve(s0,j,at(.84));limb(C,54,41,col,0);g.save();g.beginPath();const O=C.map((q,i)=>{const a=C[Math.max(0,i-1)],b=C[Math.min(C.length-1,i+1)],n=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=(54-13*i/(C.length-1))/2-2;return [q[0]-(b[1]-a[1])/n*w,q[1]+(b[0]-a[0])/n*w]});g.restore();const lp=new Path2D();O.forEach((q,i)=>i?lp.lineTo(...q):lp.moveTo(...q));line(lp,3.5,front?'rgba(255,214,160,.6)':'rgba(255,214,160,.25)')}limb([at(.77),at(.86)],43,43,c.cuff?(front?c.cuff:back(c.cuff)):[col[1],col[1],col[0]],0);
  g.save();g.translate(e[0],e[1]);g.rotate(a);if(o.prop&&front)o.prop(grip);hand(clamp(grip||0),front);g.restore()};
 const hF=o.hF||[60,hip[1]-20],hB=o.hB||[40,hip[1]-10],kb=leg(fB,-12,back(c.pants));
 arm(hB,30,back(c.coat),o.gB,false);const kf=leg(fF,8,c.pants),hd=rot(12+(o.hdx||0),-338*(1+st*.8)+(o.hdy||0)),sw=o.sway||0;
 // back of the scarf
 if(woman){const [sx,sy]=shl;solid(P(`M${hd[0]-96} ${hd[1]-8} C${hd[0]-112} ${hd[1]-118} ${hd[0]+98} ${hd[1]-118} ${hd[0]+82} ${hd[1]-6} C${hd[0]+80} ${hd[1]+60} ${sx+70} ${sy+20} ${sx+70} ${sy+70} C${sx+30+sw*.5} ${sy+70} ${sx-50+sw} ${sy+96} ${sx-112+sw} ${sy+150} C${sx-104+sw*.4} ${sy+40} ${hd[0]-104} ${hd[1]+64} ${hd[0]-96} ${hd[1]-8} Z`),back(c.veil),[hd[0]-120,hd[1]-118,230,370]);line(`M${hd[0]-70} ${hd[1]+60} Q${sx-84} ${sy+40} ${sx-88+sw} ${sy+124} M${hd[0]-46} ${hd[1]+80} Q${sx-52} ${sy+50} ${sx-54+sw*.9} ${sy+98}`,4,'rgba(20,6,20,.25)')}
 // garment: shoulders follow the spine, the hem follows the knees
 {const a=rot(-56,TH+6),b=rot(54,TH+6),n=rot(2,TH-26),w1=rot(-76,-110),w2=rot(74,-110),long=c.long,hy=long?hip[1]+(o.sit?44:112):hip[1]+34,r=long?Math.max(84,kf[0]+40,kb[0]+36):Math.max(70,hip[0]+70),l=long?Math.min(-82,kb[0]-40,kf[0]-36):Math.min(-70,hip[0]-70),hem=`${r+sw*.3} ${hy}`;
  const p=P(`M${a} C${rot(-40,TH-20)} ${rot(-20,TH-24)} ${n} C${rot(24,TH-24)} ${rot(42,TH-18)} ${b} C${rot(80,TH+50)} ${w2} ${w2} C${rot(80,-60)} ${r} ${hip[1]+10} ${hem} Q${(l+r)/2} ${hy+22} ${l+sw*.6} ${hy+4} C${l} ${hip[1]+10} ${rot(-80,-60)} ${w1} C${w1} ${rot(-82,TH+50)} ${a} Z`);
  solid(p,c.coat,[l,n[1],r-l,hy-n[1]+30]);g.save();g.clip(p);
  const mx=(l+r)/2+20+sw*.4,down=(x0,y0,x1)=>`M${rot(x0,y0)} C${rot(x0+3,-60)} ${mix(rot(x0,0)[0],x1,.4)} ${hip[1]+20} ${x1} ${hy+20}`;
  // soft folds of the cloth
  line(`${down(-44,-90,l+34)} ${down(56,-70,r-26)}`,5,'rgba(20,8,34,.13)');
  g.save();g.translate(...hip);g.rotate(L);
  if(c.kind==='doctor'){fill(P(`M-14 ${TH-24} L52 ${TH-10} L32 -112 Z`),'#a9cfe6');fill(P(`M20 ${TH-4} L36 ${TH-4} L33 ${TH+14} L40 -138 L31 -120 L22 -138 L24 ${TH+14} Z`),'#1f4f68');fill(P(`M-14 ${TH-24} L20 ${TH-2} L6 ${TH+16} Z M52 ${TH-12} L36 ${TH-2} L46 ${TH+14} Z`),'#d4e9f5');
   for(const q of [`M-24 ${TH-22} L-34 ${TH+44} L-14 ${TH+52} L-20 ${TH+66} L30 -108 L-10 ${TH-14} Z`,`M56 ${TH-10} L72 ${TH+40} L56 ${TH+50} L60 ${TH+62} L33 -108 L50 ${TH-6} Z`]){fill(P(q),'#f7fafd');line(q,3,'rgba(70,86,120,.45)')}
   fill(P('M-62 -132h42v44q-21 8 -42 0Z'),'#eef3f8');line('M-62 -132h42v44q-21 8 -42 0Z',3,'rgba(70,86,120,.45)');line('M-52 -130v-16 M-44 -130v-12',5,'#2f6fb0');solid(P('M-37 -122h30v38h-30Z'),['#ffffff','#dfe6ee','#ffffff'],[-37,-122,30,38],0);fill(P('M-37 -122h30v9h-30Z'),'#3fa46a');fill(E(-22,-104,5,5.5),'#c98f66');line('M-31 -92h18',2.5,'#8a97a8');
   line('M-66 -36h48v40',3,'rgba(70,86,120,.4)')}
  if(c.kind==='father'){fill(P(`M-14 ${TH-24} L54 ${TH-10} L32 -128 Z`),c.shirt||'#f0e8d8');fill(P(`M-16 ${TH-24} L22 ${TH-2} L2 ${TH+18} Z M54 ${TH-12} L34 ${TH-2} L48 ${TH+16} Z`),'#fffaf0');line(`M30 ${TH+4}L32 -132`,2.5,'rgba(120,90,60,.4)');line(`M-20 ${TH-20} L31 -126 L58 ${TH-6} M32 -126V20`,11,c.coat[1]);line(`M-20 ${TH-20} L31 -126 L58 ${TH-6}`,2,'rgba(255,230,190,.35)');for(const y of [-100,-66,-32,2])fill(E(34,y,5,5),'#3b2a1c');line('M-58 -44h40',4,'rgba(40,24,10,.4)')}
  if(woman)line(`M34 -120V-60`,3,'rgba(30,10,20,.35)');
  g.restore();
  if(c.kind==='doctor')line(down(32,-108,mx),3.5,'rgba(70,86,120,.5)');if(woman){line(down(34,-120,mx),7,c.trim||'#f2cf8a');line(down(34,-120,mx),2,'rgba(60,20,20,.4)');line(`M${l} ${hy-8} Q${(l+r)/2} ${hy+12} ${r} ${hy-10}`,7,c.trim||'#f2cf8a')}
  if(c.kind==='father')for(let i=0;i<14;i++){const x=l+(r-l)*i/13;line(`M${x} ${hy-14}V${hy+22}`,2.5,'rgba(40,24,10,.28)')}
  g.restore();
  if(c.steth){const q=(x,y)=>rot(x,y);line(`M${q(-18,TH-14)} C${q(-30,-160)} ${q(-8,-120)} ${q(10,-112)} M${q(54,TH-8)} C${q(70,-160)} ${q(52,-118)} ${q(36,-104)}`,7,'#26324a');line(`M${q(-18,TH-14)} C${q(-30,-160)} ${q(-8,-120)} ${q(10,-112)}`,2,'rgba(150,180,220,.5)');fill(E(...q(8,-106),14,14),'#dbe3ee');fill(E(...q(8,-106),8,8),'#8d9bb2');line(`M${q(36,-104)} l-7 10 M${q(36,-104)} l8 9`,5,'#c3cddb')}}
 limb([rot(4,TH+4),[hd[0]-4,hd[1]+60]],44,40,[sk[1],sk[1],sk[0]],0);
 // scarf draped over the chest
 if(woman){const q=(x,y)=>rot(x,y);solid(P(`M${hd[0]-66} ${hd[1]+46} C${q(-74,TH-20)} ${q(-72,TH+30)} ${q(-46,TH+62)} C${q(-10,TH+92)} ${q(34,TH+100)} ${q(48,TH+70)} C${q(66,TH+40)} ${q(70,TH)} ${hd[0]+58} ${hd[1]+56} Z`),c.veil,[hd[0]-80,hd[1]+40,160,150]);line(`M${hd[0]-40} ${hd[1]+84} Q${q(-10,TH+34)} ${q(46,TH+34)} M${hd[0]-54} ${hd[1]+80} Q${q(-30,TH+60)} ${q(38,TH+66)} M${hd[0]-10} ${hd[1]+94} Q${q(20,TH+12)} ${q(56,TH+6)}`,4,'rgba(30,8,20,.24)')}
 g.save();g.translate(...hd);g.rotate(L*.5+(o.tilt||0));const sq=o.squash||0;g.scale(HS*(1+sq),HS*(1-sq));
 const T=(o.turn??1),fx=(T-1)*44,m=o.mouth||0,jaw=m*13,sm=o.smile||0,hc=c.hair||['#4a3128','#24150f','#7a5644'];
 const face=P(`M-90 -14 C-92 -84 -52 -104 2 -104 C58 -104 94 -74 94 -12 C94 40 ${70} ${92+jaw} 22 ${100+jaw} C-34 ${100+jaw} -88 54 -90 -14 Z`);solid(face,sk,[-92,-104,188,206]);
 if(!woman){solid(P('M-52 -16 C-74 -34 -92 -14 -84 10 C-80 28 -62 34 -52 22 Z'),sk,[-90,-34,40,66],0);line('M-62 -8 Q-80 -6 -70 12',4,'rgba(130,70,40,.5)');
  // hair: a swept side part with strands
  solid(P('M-94 6 C-120 -70 -72 -134 4 -132 C70 -132 108 -92 98 -34 C92 -58 78 -72 58 -76 C22 -66 -14 -66 -36 -74 C-44 -56 -52 -40 -54 -14 C-66 -28 -84 -20 -86 4 C-86 16 -82 30 -78 38 C-88 32 -92 20 -94 6 Z'),hc,[-112,-134,216,172]);g.save();g.lineCap='round';line('M-78 -56 C-56 -106 0 -122 56 -108 M-60 -56 C-40 -92 10 -104 70 -90 M-86 -28 C-84 -52 -76 -70 -64 -84',4,tone('255,235,215',.16));line('M-34 -78 C-10 -112 40 -118 80 -84',4,'rgba(0,0,0,.18)');g.restore()}
 else{const f=P('M-100 -4 C-116 -128 116 -130 100 -6 C104 66 62 112 10 116 C-54 112 -96 66 -100 -4 Z'),h=new Path2D();h.addPath(P('M-46 -14 C-44 -76 84 -84 92 -14 C96 46 62 90 24 90 C-18 88 -50 44 -46 -14 Z'),new DOMMatrix().translate(fx*.6,0));const b=new Path2D();b.addPath(f);b.addPath(h);
  // underscarf, then the wrapped scarf with folds
  line(h,15,back(c.veil)[1]);g.save();g.clip(b,'evenodd');solid(f,c.veil,[-116,-128,232,244]);line('M-84 -44 C-60 -104 20 -116 82 -62 M-92 -14 C-86 -70 -40 -98 0 -100 M-88 30 C-76 70 -30 104 14 106 M-72 14 C-62 62 -20 96 30 100',5,'rgba(40,10,20,.20)');line('M-70 -64 C-40 -104 26 -110 72 -70 M-80 44 C-60 80 -20 102 20 106',3,'rgba(255,250,235,.28)');g.restore()}
 g.translate(fx,0);
 g.filter='blur(9px)';fill(E(-4,34,19,12),'rgba(232,96,86,.30)');fill(E(82,32,10,11),'rgba(232,96,86,.22)');g.filter='none';
 if(c.beard){const bd=c.beard;solid(P(`M-56 18 C-50 40 -34 46 -14 42 C4 30 22 26 44 28 C62 26 78 26 91 14 C92 54 76 ${92+jaw} 24 ${108+jaw} C-26 ${106+jaw} -58 66 -56 18 Z`),bd,[-58,14,150,98]);line(`M-34 56 Q-20 ${84+jaw} 8 ${96+jaw} M-10 60 Q4 ${82+jaw} 26 ${98+jaw} M72 50 Q66 ${78+jaw} 44 ${94+jaw}`,3,tone('255,240,220',.16));solid(P('M18 42 C30 28 44 30 52 34 C62 28 76 30 86 38 C76 46 62 46 52 43 C42 48 28 48 18 42 Z'),[bd[0],bd[1],bd[0]],[18,28,70,20],0)}
 const [lx,ly]=o.look||[0,0],w=o.wide||0,lid=clamp(o.lid||0),B=o.brow||[0,0],bc=c.browc||hc[1];
 for(const [ex,r] of [[18,17.5],[69,15]]){const ry=(21+w*8)*(1-lid),rx=r+w*2.5;if(ry<4){line(`M${ex-r} -5 Q${ex} 6 ${ex+r} -5`,5,'#2a1712');if(woman)line(`M${ex-r+2} -3l-7 5`,4,'#2a1712');continue}
  const e=P(`M${ex-rx} -5 C${ex-rx*.7} ${-8-ry} ${ex+rx*.7} ${-8-ry} ${ex+rx} -6 C${ex+rx*.6} ${-6+ry*.95} ${ex-rx*.6} ${-6+ry*.95} ${ex-rx} -5 Z`);g.save();g.clip(e);fill(e,'#fffdf8');fill(E(ex,-8-ry*.85,rx,ry*.4),'rgba(90,60,80,.22)');const px=ex+lx*6,py=-7+ly*7,pr=11.5-w*2;fill(E(px,py,pr,pr*1.08),c.eye||'#6b3f22');fill(E(px,py,pr*.58,pr*.64),'#150c0a');fill(E(px+3.6,py-4.5,3.4,3.4),'#fff');fill(E(px-3.5,py+4,1.7,1.7),'rgba(255,255,255,.7)');g.restore();
  line(`M${ex-rx-1} -5 C${ex-rx*.7} ${-9-ry} ${ex+rx*.7} ${-9-ry} ${ex+rx+1} -7`,woman?5.5:5,'#2a1712');if(woman)line(ex<40?`M${ex-rx} -7l-7 -5`:`M${ex+rx} -8l6 -5`,4,'#2a1712');line(`M${ex-rx*.6} ${-3+ry*.72} Q${ex} ${1+ry*.74} ${ex+rx*.6} ${-4+ry*.72}`,2.5,'rgba(150,84,60,.5)')}
 const by=-42-w*13,bw=woman?7.5:10.5;limb(curve([-6,by+2-B[0]*13],[14,by-9-B[0]*4-B[1]*5],[37,by+1-B[1]*13]),bw*.55,bw,[bc,bc,bc],0);limb(curve([90,by+2-B[0]*13],[74,by-9-B[0]*4-B[1]*5],[54,by+1-B[1]*13]),bw*.5,bw*.9,[bc,bc,bc],0);
 line('M50 4 C58 14 66 22 58 27 C54 30 48 29 45 27',4.5,'rgba(158,92,62,.75)');fill(E(58,16,3.4,5),'rgba(255,240,220,.5)');
 const my=58;if(m>.08){const W1=17+sm*6-w*2,H1=4+m*16,mp=P(`M${52-W1} ${my-sm*3} Q52 ${my-H1*.75} ${52+W1} ${my-sm*3} Q${52+W1*.7} ${my+H1*1.25} 52 ${my+H1*1.25} Q${52-W1*.7} ${my+H1*1.25} ${52-W1} ${my-sm*3} Z`);g.save();g.clip(mp);fill(mp,'#4a1518');fill(E(52,my+H1*1.1,W1*.75,H1*.6),'#dc7068');fill(P(`M${52-W1} ${my-H1}h${W1*2}v${H1*.72}h${-W1*2}Z`),'#fffdf6');g.restore();line(mp,3.5,woman?'#b04a4c':'rgba(120,56,44,.8)')}
 else{line(`M${33-sm*2} ${my-sm*5} Q52 ${my+sm*13} ${71+sm*2} ${my-sm*6}`,woman?6:5,woman?'#b5484c':(c.beard?'#7a3a30':'#8a4636'));if(sm>.4)line(`M${29-sm*2} ${my-5-sm*5}q-4 4 -2 8`,3,'rgba(150,84,60,.6)')}
 if(c.glasses){for(const [x,r] of [[18,28],[70,25]]){fill(E(x,-6,r,r+1),'rgba(210,230,255,.12)');line(E(x,-6,r,r+1),4.5,'#3a2a2e');line(`M${x-r*.5} -20l8 -7`,3,'rgba(255,255,255,.6)')}line('M46 -8Q48 -12 46 -8 M-10 -8L-58 -4',4.5,'#3a2a2e')}
 if(c.kind==='mother')line('M24 40Q20 50 24 60 M4 14Q12 20 24 18',3,'rgba(150,84,60,.38)');
 if(o.sweat){for(const [x,y,q] of [[-24,-66,0],[-40,-30,.45]]){const u=(window.T*1.3+q)%1;g.globalAlpha=Math.sin(Math.PI*u);fill(P(`M${x} ${y+u*50} q12 18 0 24 q-12 -6 0 -24Z`),'#a9dcff')}g.globalAlpha=1}
 g.restore();arm(hF,-22,c.coat,o.gF,true);g.restore();
 const toW=p=>[o.x+p[0]*k*d,o.floor+p[1]*k];return {hF:toW(hF),hB:toW(hB),head:toW(hd)}}
const blinkAt=(t,o=0)=>{const u=(t+o)%2.9;return u<.16?Math.sin(Math.PI*u/.16):0};
const speak=t=>EPW[1].some(([x,y])=>t>=x&&t<y)?.25+.75*Math.abs(Math.sin(t*11)*Math.cos(t*4.3)):0;
