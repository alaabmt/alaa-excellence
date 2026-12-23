const W=1080,H=1920,CX=498,TAU=Math.PI*2;
const TX='#F7F3EC',AM='#FF6B1A',GD='#FFC23D',RD='#D93A0B',BL='#7CC7F2',DK='#0f0d0c',CH='#282523',G1='#8d857e',G2='#5d5650',G3='#3b3632',G4='#221f1d';
const main=document.getElementById('c').getContext('2d');
const layer=document.createElement('canvas');layer.width=W;layer.height=H;const lctx=layer.getContext('2d');
let c=main;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sg=(t,a,d)=>cl((t-a)/d),lerp=(a,b,k)=>a+(b-a)*k;
const eo=k=>1-Math.pow(1-k,3),io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,bk=k=>k<=0?0:k>=1?1:1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2);
const E=(t,a,d=.5)=>eo(sg(t,a,d)),I=(t,a,d=.8)=>io(sg(t,a,d)),B=(t,a,d=.5)=>bk(sg(t,a,d));
const rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const rgba=(h,a)=>{if(h.length==4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
function S(fn){c.save();fn();c.restore()}
function A(a,fn){if(a<=.004)return;c.save();c.globalAlpha*=cl(a);fn();c.restore()}
function at(x,y,s,fn,r=0){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,s);fn();c.restore()}
function T(s,x,y,sz,col=TX,o={}){c.font=`${o.w||700} ${sz}px P`;c.textAlign=o.al||'center';c.textBaseline='alphabetic';c.direction=o.ltr?'ltr':'rtl';if(o.glow){c.shadowColor=o.glow;c.shadowBlur=o.gb||34}c.fillStyle=col;c.fillText(s,x,y);c.shadowBlur=0;c.shadowColor='transparent'}
function TT(t,t0,s,x,y,sz,col,o={}){const k=E(t,t0,.45),q=o.out?1-sg(t,o.out-.22,.22):1;A(k*q,()=>T(s,x,y+(1-k)*36,sz,col,o))}
function glow(x,y,r,col,a=.5){if(a<=.003)return;c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.45,rgba(col,a*.35));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function ln(pts,col,w,o={}){c.strokeStyle=col;c.lineWidth=w;c.lineCap=o.cap||'round';c.lineJoin='round';if(o.dash)c.setLineDash(o.dash),c.lineDashOffset=o.off||0;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));if(o.close)c.closePath();c.stroke();c.setLineDash([])}
function circ(x,y,r,f,st,w=4){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=w;c.stroke()}}
function along(pts,k){let L=0,d=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);d.push(l);L+=l}let r=k*L;for(let i=0;i<d.length;i++){if(r<=d[i])return{p:[lerp(pts[i][0],pts[i+1][0],r/d[i]),lerp(pts[i][1],pts[i+1][1],r/d[i])],i};r-=d[i]}return{p:pts[pts.length-1],i:d.length-1}}
function partial(pts,k){if(k<=0)return null;const q=along(pts,cl(k));return[...pts.slice(0,q.i+1),q.p]}
function shade(fn,dy=16,bl=30,a=.55){c.save();c.shadowColor=`rgba(0,0,0,${a})`;c.shadowBlur=bl;c.shadowOffsetY=dy;fn();c.restore()}
function metal(x,y,w,h){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#a39a92');g.addColorStop(.18,'#6a625c');g.addColorStop(.65,'#3a3531');g.addColorStop(1,'#1d1a18');return g}
// ---------- props
function flame(x,y,s,t,k=1,seed=0){if(k<=.01)return;glow(x,y-20*s,190*s,AM,.42*k);c.save();c.translate(x,y);c.scale(s*(.6+.4*k),s*k);c.globalCompositeOperation='lighter';
 [[1,AM,.75,0],[.74,'#ff9a2a',.8,1.7],[.48,GD,.95,3.1],[.24,'#fff1c9',.9,4.4]].forEach(([q,col,a,p])=>{const w=Math.sin(t*7+p+seed)*9,w2=Math.sin(t*11+p*2+seed)*7,h=1+.09*Math.sin(t*9+p+seed);c.fillStyle=rgba(col,a);c.beginPath();c.moveTo(w*1.6,-112*q*h);c.bezierCurveTo(18*q+w,-60*q,64*q+w2,-34*q,58*q,18*q);c.bezierCurveTo(56*q,56*q,30*q,72*q,0,72*q);c.bezierCurveTo(-30*q,72*q,-56*q,56*q,-58*q,18*q);c.bezierCurveTo(-62*q+w2,-26*q,-22*q+w,-52*q,w*1.6,-112*q*h);c.fill()});c.restore()}
function flameIcon(x,y,s,col,o={}){at(x,y,s,()=>{const p=()=>{c.beginPath();c.moveTo(0,-100);c.bezierCurveTo(14,-62,58,-40,58,12);c.bezierCurveTo(58,50,32,74,0,74);c.bezierCurveTo(-32,74,-58,50,-58,12);c.bezierCurveTo(-58,-14,-40,-26,-34,-52);c.bezierCurveTo(-20,-44,-14,-32,-12,-22);c.bezierCurveTo(2,-44,4,-70,0,-100);c.closePath()};p();if(o.fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=7;c.setLineDash([13,9]);c.stroke();c.setLineDash([])}if(o.off)ln([[-66,80],[66,-90]],AM,10)})}
function drop(x,y,s,col=BL){at(x,y,s,()=>{c.fillStyle=col;c.beginPath();c.moveTo(0,-42);c.bezierCurveTo(18,-10,29,4,29,20);c.arc(0,20,29,0,Math.PI);c.bezierCurveTo(-29,4,-18,-10,0,-42);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-10,22,5,11,.3,0,TAU);c.fill()})}
function funnel(x,y,s,col,crack=0,shk=0){at(x+shk,y,s,()=>{c.fillStyle=rgba(col,.12);c.beginPath();[[-50,-44],[50,-44],[15,4],[15,48],[-15,32],[-15,4]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill();c.strokeStyle=col;c.lineWidth=6.5;c.lineJoin='round';c.stroke();for(let i=0;i<3;i++)ln([[-34+i*4,-30+i*11],[34-i*4,-30+i*11]],rgba(col,.4),2.5);const p=partial([[-24,-46],[-6,-22],[-18,-8],[6,8],[-4,26]],crack);if(p)ln(p,AM,6.5)})}
function gearI(x,y,r,rot,col,w=6){at(x,y,1,()=>{c.rotate(rot);c.beginPath();for(let i=0;i<9;i++){const a=i/9*TAU,d=TAU/9;[[r*.8,0],[r*.8,.3],[r,.38],[r,.72],[r*.8,.8]].forEach(([q,k],j)=>{const X=Math.cos(a+k*d)*q,Y=Math.sin(a+k*d)*q;i+j?c.lineTo(X,Y):c.moveTo(X,Y)})}c.closePath();c.strokeStyle=col;c.lineWidth=w;c.stroke();circ(0,0,r*.34,null,col,w)})}
function puff(x,y,s,t,n=9,col='#d8d0c8',a=.16,rise=230,spd=.28,seed=0){for(let i=0;i<n;i++){const k=(t*spd+i/n+rnd(seed+i)*.1)%1,q=Math.sin(k*Math.PI)*a;const X=x+(rnd(i+seed*3)-.5)*90*s+Math.sin(t*1.1+i*2)*26*k*s,Y=y-k*rise*s,r=(32+k*85)*s;const g=c.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,rgba(col,q));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(X-r,Y-r,2*r,2*r)}}
function sparks(x,y,t,t0,n=26,col=GD,sp=420){const d=t-t0;if(d<0||d>1.1)return;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=rnd(i+t0)*TAU,v=sp*(.35+rnd(i*7+t0)*.75),k=d/1.1,X=x+Math.cos(a)*v*eo(k)*.8,Y=y+Math.sin(a)*v*eo(k)*.8+260*k*k;circ(X,Y,(1-k)*6*(.5+rnd(i)),rgba(col,1-k))}c.restore()}
function boiler(x,y,s,t,o={}){at(x,y,s,()=>{shade(()=>{c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(0,262,340,26,0,0,TAU);c.fill()},0,30);
 [-190,150].forEach(q=>{rr(q,190,52,66,6);c.fillStyle='#2b2724';c.fill()});
 const pg=c.createLinearGradient(150,0,216,0);pg.addColorStop(0,'#2a2623');pg.addColorStop(.35,'#8b827b');pg.addColorStop(1,'#231f1d');c.fillStyle=pg;c.fillRect(150,-390,66,200);rr(134,-404,98,28,8);c.fillStyle='#a39a92';c.fill();
 ln([[-290,-10],[-392,-10],[-392,236]],'#57504a',46,{cap:'butt'});ln([[-290,-20],[-400,-20],[-400,236]],'rgba(255,255,255,.12)',7,{cap:'butt'});
 shade(()=>{rr(-300,-210,600,420,150);c.fillStyle=metal(0,-210,0,420);c.fill()},26,46);c.strokeStyle='#b8aea5';c.lineWidth=4;c.stroke();
 c.save();rr(-300,-210,600,420,150);c.clip();const sh=((t*.13)%1.6-.3)*900-450;const g=c.createLinearGradient(sh,0,sh+170,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.11)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-300,-210,600,420);c.restore();
 for(let q=-250;q<260;q+=56){circ(q,-176,6,'#b3a99f');circ(q,176,6,'#7b736c')}
 circ(0,0,156,'#0a0807','#b8aea5',15);c.save();c.beginPath();c.arc(0,0,147,0,TAU);c.clip();glow(0,60,220,o.gas?AM:RD,.35+.12*Math.sin(t*3));if(o.gas)puff(0,150,1,t,8,AM,.3,260,.35);if(o.flame)flame(0,40,1.15,t,o.flame);if(o.spark!=null){const d=o.spark;const f=d>0&&d<.34?Math.sin(d/.34*Math.PI):0;flame(0,60,.75,t*2,f*.85);sparks(0,60,d,0,16,GD,170)}c.restore();
 c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=9;c.beginPath();c.arc(0,0,130,3.7,4.6);c.stroke();
 circ(-206,-112,48,'#14110f',TX,5);const n=-2.4+(o.gauge||0)*2.6+Math.sin(t*9)*.05;ln([[-206,-112],[-206+Math.cos(n)*33,-112+Math.sin(n)*33]],AM,7)})}
function person(x,y,s,t,o={}){const L=o.lit??1,col=o.col||TX,br=Math.sin(t*1.7+(o.ph||0))*3;at(x,y,s,()=>{if(L>.05)glow(0,-60,170,o.gl||AM,.2*L);c.globalAlpha*=.22+.78*L;
 c.fillStyle='#1a1715';c.strokeStyle=col;c.lineWidth=6;c.lineJoin='round';c.lineCap='round';
 c.beginPath();c.moveTo(-62,96);c.bezierCurveTo(-66,20,-52,-14+br,-20,-20+br);c.lineTo(20,-20+br);c.bezierCurveTo(52,-14+br,66,20,62,96);c.closePath();c.fill();c.stroke();
 if(o.vest){ln([[-26,-16+br],[-20,94]],o.acc||GD,8);ln([[26,-16+br],[20,94]],o.acc||GD,8);ln([[-58,52],[58,52]],rgba(o.acc||GD,.6),6)}
 if(o.tie){ln([[-16,-18+br],[0,2+br],[16,-18+br]],col,5);c.fillStyle=col;c.beginPath();c.moveTo(-7,4+br);c.lineTo(7,4+br);c.lineTo(12,56);c.lineTo(0,70);c.lineTo(-12,56);c.closePath();c.fill()}
 c.fillStyle='#1a1715';circ(0,-62+br,33,'#1a1715',col,6);
 const bl=((t+(o.ph||0)*1.3)%3.1)<.12?.15:1;[-11,11].forEach(q=>{c.fillStyle=col;c.beginPath();c.ellipse(q,-58+br,3.8,5*bl,0,0,TAU);c.fill()});
 if(o.helmet){c.fillStyle=o.acc||GD;c.beginPath();c.arc(0,-68+br,38,Math.PI,0);c.closePath();c.fill();rr(-47,-72+br,94,10,5);c.fill();c.fillStyle='rgba(0,0,0,.22)';c.fillRect(-6,-106+br,12,34)}
 if(o.tool){at(74,40+br,.8,()=>wrench(col),-.35+Math.sin(t*2.4)*.16)}if(o.clip){at(66,44+br,1,()=>{rr(-25,-34,50,66,6);c.fillStyle='#f3ead9';c.fill();for(let i=0;i<4;i++)ln([[-15,-18+i*13],[15,-18+i*13]],G2,4);rr(-11,-41,22,12,4);c.fillStyle=o.acc||AM;c.fill()},.08)}})}
function wrench(col){c.strokeStyle=col;c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(0,48);c.lineTo(0,-24);c.stroke();c.lineWidth=10;c.beginPath();c.arc(0,-46,22,-Math.PI*.28,Math.PI*1.28);c.stroke()}
function carBody(x,y,s,col='#cfc6bd'){at(x,y,s,()=>{c.fillStyle=col;c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(-105,28);c.lineTo(-105,-8);c.quadraticCurveTo(-100,-22,-70,-24);c.lineTo(-44,-60);c.quadraticCurveTo(-38,-66,-26,-66);c.lineTo(30,-66);c.quadraticCurveTo(42,-66,50,-56);c.lineTo(72,-24);c.quadraticCurveTo(104,-20,106,-2);c.lineTo(106,28);c.lineTo(84,28);c.arc(60,28,24,0,Math.PI,true);c.lineTo(-36,28);c.arc(-60,28,24,0,Math.PI,true);c.closePath();c.fill();c.fillStyle='#1c1917';c.beginPath();c.moveTo(-36,-26);c.lineTo(-22,-53);c.lineTo(-2,-53);c.lineTo(-2,-26);c.closePath();c.moveTo(8,-26);c.lineTo(8,-53);c.lineTo(30,-53);c.lineTo(48,-26);c.closePath();c.fill()})}
function mark(x,y,k,t,col=RD){if(k<=0)return;const p=(t*1.1)%1;at(x,y,bk(cl(k)),()=>{circ(0,0,38+p*40,null,rgba(AM,.6*(1-p)),5);shade(()=>circ(0,0,36,col),6,16);circ(0,0,36,null,TX,5);T('!',0,17,50,TX,{ltr:1})})}
function qmark(x,y,s,t,a=1){A(a,()=>at(x,y+Math.sin(t*1.8)*8,s,()=>T('؟',0,0,230,GD,{glow:AM,gb:50})))}
// ---------- backdrop / grade
function bg(t,warm=0){const g=c.createRadialGradient(500,800,0,500,800,1350);g.addColorStop(0,'#453f3a');g.addColorStop(.42,CH);g.addColorStop(1,'#0c0a09');c.fillStyle=g;c.fillRect(-60,-40,W+120,H+80);
 c.save();c.globalAlpha=.05;c.strokeStyle=TX;c.lineWidth=2;const o=(t*7)%120;for(let y=-120;y<H;y+=120){c.beginPath();c.moveTo(-60,y+o);c.lineTo(W,y+o);c.stroke()}for(let x=60;x<W;x+=120){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}c.restore();
 const sw=Math.sin(t*.33)*70;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const w=130+i*70,lg=c.createLinearGradient(0,0,0,1500);lg.addColorStop(0,'rgba(255,236,210,.06)');lg.addColorStop(1,'rgba(255,236,210,0)');c.fillStyle=lg;c.beginPath();c.moveTo(CX-w*.5+sw*.3,0);c.lineTo(CX+w*.5+sw*.3,0);c.lineTo(CX+w*2.1+sw,1500);c.lineTo(CX-w*2.1+sw,1500);c.fill()}c.restore();
 if(warm)glow(CX,1000,900,AM,.2*warm)}
function dust(t){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<64;i++){const z=.35+rnd(i)*1.2,x=(rnd(i*3)*1180+Math.sin(t*.4+i)*30*z+t*9*z)%1180-50,y=H+40-((rnd(i*5)*2000+t*(18+26*z))%2000),hot=i%5==0;circ(x,y,(hot?2.6:1.9)*z*1.4,rgba(hot?AM:TX,(.12+.3*rnd(i*9))*(.6+.4*Math.sin(t*2+i))))}c.restore()}
let grain;function grade(t){const v=c.createRadialGradient(W/2,H*.46,520,W/2,H*.46,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.62)');c.fillStyle=v;c.fillRect(0,0,W,H);
 if(!grain){grain=document.createElement('canvas');grain.width=grain.height=256;const q=grain.getContext('2d'),d=q.createImageData(256,256);for(let i=0;i<65536;i++){const n=rnd(i)*255;d.data.set([n,n,n,255],i*4)}q.putImageData(d,0,0)}
 c.save();c.globalAlpha=.035;c.globalCompositeOperation='overlay';const f=Math.floor(t*12);c.translate(-(rnd(f)*256),-(rnd(f+9)*256));c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,W+256,H+256);c.restore()}
const ST=['الخريطة','الأعطال','المقيّمون','الدرجات','الأولوية','الخطة'],SA=[18.2,34.7,52.7,64.8,77.5,90.8];
function strip(t){const a=E(t,18.2,.6)*(1-E(t,105.8,.4));A(a,()=>{const X=i=>848-i*140,y=112;let n=0;SA.forEach((s,i)=>{if(t>=s)n=i});const k=I(t,SA[n],.6),px=n?lerp(X(n-1),X(n),k):X(0);ln([[X(0),y],[X(5),y]],G3,6);ln([[X(0),y],[px,y]],GD,6);ST.forEach((s,i)=>{const on=i==n,dn=i<n;circ(X(i),y,on?19:12,on?GD:dn?GD:G2);if(on){circ(X(i),y,27+3*Math.sin(t*4),null,rgba(GD,.5),4)}T(s,X(i),y+62,on?35:30,on?GD:dn?TX:'#b5aca4',{w:on?700:600})})})}
// ---------- scenes
function s1(t){bg(t);const z=lerp(.9,1.1,I(t,0,5.6)),sh=t>2.2&&t<2.5?Math.sin(t*90)*4:0;puff(690,440,1.1,t,7,'#cfc6bd',.09);at(CX+sh,870,z,()=>boiler(0,0,1,t,{gas:1,spark:(t+.2)%1.5,gauge:.25+.2*Math.sin(t*2)}));
 const d=(t*.9)%1;A(1-d,()=>drop(CX-392*z,870+262*z+d*150,.62));
 TT(t,.05,'مرجلٌ واحد',CX,300,88,TX,{out:2.2});TT(t,1.0,'وثلاثة أعطال',CX,400,70,GD,{out:2.2});
 const y=1290;[[790,1.0,AM,()=>flameIcon(0,4,.66,TX,{off:1}),'لا يشتعل'],[498,1.35,BL,()=>drop(0,0,1.4),'يتسرّب'],[206,1.7,G1,()=>funnel(0,0,1.1,TX,E(t,2,.5)),'هشّة']].forEach(([x,a,col,f,l],i)=>{const k=B(t,a,.5);if(k>0)at(x,y+Math.sin(t*2+i)*5,k,()=>{shade(()=>circ(0,0,106,'#1a1715',col,6));glow(0,0,150,col,.16);f();T(l,0,160,42,TX,{w:600})})});
 TT(t,2.35,'أيَّها نُصلح أولًا؟',CX,340,104,GD,{glow:AM,out:4.1});TT(t,4.2,'ومَن يقرّر؟',CX,345,122,GD,{glow:AM})}
function s2(t){bg(t);const z=lerp(1.05,1,E(t,5.5,2));
 A(1-E(t,8.75,.4),()=>at(CX,900,z,()=>{TT(t,5.7,'في مصنع مركبات',0,-590,76,TX);
  // paint line
  const y=-250;ln([[-560,y-150],[600,y-150]],G2,12);for(let i=0;i<5;i++){const x=((i*300+t*95)%1500)-750,dip=x>-190&&x<190?Math.cos(x/190*Math.PI/2)*120:0;ln([[x,y-150],[x,y-80+dip]],G1,6);c.save();carBody(x,y+dip,1.02,dip>40?'#e8b48d':'#cfc6bd');c.restore()}
  shade(()=>{rr(-270,y+75,540,150,22);c.fillStyle='#2f2a27';c.fill()});c.strokeStyle=G1;c.lineWidth=5;c.stroke();c.save();c.globalAlpha*=.78;rr(-256,y+90,512,122,14);const g=c.createLinearGradient(0,y+80,0,y+210);g.addColorStop(0,'#4d86a6');g.addColorStop(1,'#1c3a4b');c.fillStyle=g;c.fill();c.restore();puff(0,y+90,1.7,t,10,'#e9e2da',.15,200);T('حوض المعالجة قبل الطلاء',0,y+275,38,TX,{w:600});
  // five boilers
  for(let i=0;i<5;i++){const x=-360+i*180,bad=i==3,k=B(t,7.1+i*.13,.5),fl=bad&&t>7.8;at(x,290,k*.27*(fl?1.18:1),()=>boiler(0,0,1,t+i,{gas:1}));if(fl){const q=B(t,7.8,.45);glow(x,285,210,GD,.4*cl(q));circ(x,285,(112+5*Math.sin(t*5))*q,null,GD,7)}}TT(t,7.3,'خمسة مراجل، وهذا أطولها توقفًا',0,460,46,TX,{w:600})}));
 // calendar: real dates
 const a=E(t,8.8,.5)*(1-E(t,10.75,.35));A(a,()=>{const n=Math.floor(cl((t-9)/1.0)*8+.001);T(String(Math.max(1,n)),CX,505,300,GD,{ltr:1,glow:AM,gb:60});T('أعطال في شهرين',CX,600,66,TX);
  [['يوليو 2024',1,[3,8,17,19,22],715],['أغسطس 2024',4,[7,12,24],0]].forEach(([m,off,ev],q)=>{const x0=q?90:525,y0=760;T(m,x0+190,y0-40,40,TX,{w:600});for(let d=1;d<=31;d++){const p=d-1+off,x=x0+355-(p%7)*55,y=y0+Math.floor(p/7)*62,e=ev.indexOf(d),hot=e>=0,ap=hot?B(t,8.95+(q*5+e)*.14,.35):0;rr(x-22,y-22,46,50,10);c.fillStyle='#2f2b28';c.fill();if(hot&&ap>0){glow(x,y,70,AM,.5*cl(ap));at(x,y+3,ap,()=>{rr(-25,-27,50,54,11);c.fillStyle=AM;c.fill()})}T(String(d),x+1,y+13,24,hot&&ap>.5?DK:G1,{ltr:1,w:600})}});T('سجلّ صيانة المرجل',CX,1190,40,G1,{w:600})});
 // method
 const m=E(t,10.8,.5);A(m,()=>{[-1,1].forEach((q,i)=>person(CX+q*110,470+(1-E(t,10.9+i*.15,.5))*80,1.25,t,{ph:i*2,gl:BL,clip:i==0,lit:E(t,10.9+i*.15,.5)}));T('باحثان',CX,650,44,TX,{w:600});
  TT(t,11.9,'منهجية هندسة الوقاية',CX,770,92,GD,{glow:AM});TT(t,12.4,'(FMEA)',CX,850,62,TX,{ltr:1});
  const R=225,cy=1165;A(E(t,13.6,.5),()=>{for(let i=1;i<4;i++)circ(CX,cy,R*i/3,i==3?'rgba(0,0,0,.25)':null,rgba(TX,.22),3);ln([[CX-R,cy],[CX+R,cy]],rgba(TX,.14),2);ln([[CX,cy-R],[CX,cy+R]],rgba(TX,.14),2);const an=(t-13.6)*2.3-1.4;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<26;i++){c.fillStyle=rgba(GD,.022);c.beginPath();c.moveTo(CX,cy);c.arc(CX,cy,R,an-i*.035,an);c.fill()}c.restore();ln([[CX,cy],[CX+Math.cos(an)*R,cy+Math.sin(an)*R]],GD,5);
   [[-120,-60,.5,0],[90,120,.5,0],[95,-95,1,1]].forEach(([x,y,s,h],i)=>{const k=B(t,14.4+i*.35,.5);if(k>0){if(h){const b=E(t,15.4,.5);flame(CX+x,cy+y+10,.35+.4*b,t,1);circ(CX+x,cy+y,(56+8*Math.sin(t*6))*b,null,AM,5)}else circ(CX+x,cy+y,15*k,G1,TX,3)}});});
  TT(t,15.4,'تكشف أخطر الأعطال لنبدأ بها',CX,1478,54,TX,{w:600})})}
// ---- process map world
const N={water:[745,470],filter:[745,690],tubes:[690,985],gas:[165,470],air:[395,470],burn:[285,985],steam:[498,1175],bath:[498,1360]};
const P={w1:[[745,520],[745,625]],w2:[[745,755],[745,860]],g:[[165,520],[165,650],[285,650],[285,860]],a:[[395,520],[395,650],[285,650],[285,860]],s:[[498,1108],[498,1262]]};
function pipe(pts,k,t,col,on=1){const p=partial(pts,k);if(!p)return;ln(p,'#171412',34,{cap:'butt'});ln(p,'#5d5650',26,{cap:'butt'});ln(p,'#8d857e',7,{cap:'butt'});ln(p,rgba(col,.4),14,{cap:'butt'});if(on)for(let i=0;i<6;i++){const q=((t*.55+i/6)%1);if(q<k){const r=along(pts,q).p;circ(r[0],r[1],6.5,col);glow(r[0],r[1],26,col,.5)}}}
function node(x,y,r,k,col,fn,label,ly){if(k<=0)return;at(x,y,k,()=>{shade(()=>circ(0,0,r,'#1a1715',col,6));fn();if(label)T(label,0,ly||r+48,40,TX,{w:600})})}
function pmap(t,o={}){const f=o.fail||{};
 pipe(P.w1,E(t,23.2,.6),t,BL);pipe(P.w2,E(t,24.5,.6),t,BL);pipe(P.g,E(t,26.4,.8),t,AM);pipe(P.a,E(t,27.0,.8),t,'#dfe9ee');
 const b=E(t,20.4,.8);A(b,()=>{shade(()=>{rr(80,850,836,262,96);c.fillStyle=metal(0,850,0,262);c.fill()},22,40);c.strokeStyle='#b8aea5';c.lineWidth=4;c.stroke();for(let x=170;x<850;x+=62){circ(x,872,5,'#b3a99f');circ(x,1092,5,'#6b635d')}});
 pipe(P.s,E(t,30.8,.6),t,'#efe6dc');
 node(...N.water,54,B(t,23,.5),BL,()=>drop(0,-4,.95),null);A(E(t,23,.4),()=>T('ماء',N.water[0],385,42,TX,{w:600}));
 node(...N.filter,66,B(t,23.8,.5),TX,()=>funnel(0,0,.92,TX,f.filter||0,(f.filter||0)>0&&(f.filter<1)?Math.sin(t*70)*4:0),null);A(E(t,23.9,.4),()=>T('مصفاة',N.filter[0]-160,704,42,TX,{w:600}));
 node(...N.gas,54,B(t,26.1,.5),AM,()=>{[-16,0,16].forEach((q,i)=>{const w=Math.sin(t*3+i)*4;c.strokeStyle=AM;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(q,24);c.bezierCurveTo(q-14+w,8,q+14+w,-8,q,-26);c.stroke()})},null);A(E(t,26.1,.4),()=>T('غاز',165,385,42,TX,{w:600}));
 node(...N.air,54,B(t,27.2,.5),'#dfe9ee',()=>{[-15,3,21].forEach((q,i)=>{const w=Math.sin(t*4+i)*5;ln([[-26+w,q],[20+w-i*9,q]],'#dfe9ee',6)})},null);A(E(t,27.2,.4),()=>T('هواء',395,385,42,TX,{w:600}));
 // tubes: heated color
 const ht=E(t,29.4,1),k=E(t,25.1,.7);A(k,()=>{rr(505,890,360,186,60);c.fillStyle='#14110f';c.fill();c.save();rr(505,890,360,186,60);c.clip();glow(560,985,260,AM,.4*ht);c.restore();for(let i=0;i<4;i++){const y=920+i*42;ln([[545,y],[825,y]],'#6d655e',20);ln([[545,y],[825,y]],ht>.05?`rgba(255,${Math.round(150-50*ht)},60,${.75*ht})`:rgba(BL,.55),10);for(let j=0;j<4;j++){const q=((t*.5+j/4+i*.13)%1);circ(545+280*(i%2?q:1-q),y,4.5,ht>.5?'#fff0d8':BL)}}});
 A(k,()=>T('أنابيب',690,1106-(-46),42,TX,{w:600}));
 A(E(t,20.8,.6),()=>{circ(...N.burn,92,'#0a0807','#b8aea5',9);c.save();c.beginPath();c.arc(...N.burn,86,0,TAU);c.clip();const fk=o.burn??B(t,28.2,.5);if(f.burn>0)puff(285,1070,.7,t,8,AM,.36*f.burn,190,.4);flame(285,1010,.78,t,fk);if(t>28.1&&t<29.4)sparks(285,990,t,28.2,24,GD,200);if(f.burn>.3){flameIcon(285,993,.62*bk(f.burn),TX,{off:1})}c.restore()});A(E(t,28.7,.4),()=>T('موقد',285,1152,42,TX,{w:600}));
 const st=E(t,30.9,.6);A(st,()=>{puff(498,1262,.8,t,7,'#efe6dc',.2,120);T('بخار',600,1216,42,TX,{w:600})});
 A(E(t,31.8,.6),()=>{const dp=Math.sin(I(t,32.3,2.2)*Math.PI*.5)*52;ln([[498,1240],[498,1290+dp-40]],G1,0.01);shade(()=>{rr(275,1318,446,128,22);c.fillStyle='#2f2a27';c.fill()});c.strokeStyle=G1;c.lineWidth=5;c.stroke();carBody(498,1300+dp,.92,dp>25?'#eab58c':'#cfc6bd');c.save();c.globalAlpha*=.66;rr(287,1346,422,92,14);c.fillStyle='#3f7897';c.fill();c.restore();puff(498,1340,1.2,t,8,'#fff',.12,130);T('حوض معالجة الهياكل',498,1492,40,TX,{w:600})})}
function cam(x,y,z,fn){c.save();c.translate(CX,870);c.scale(z,z);c.translate(-x,-y);fn();c.restore()}
function scrim(top,bot){if(top>0){const g=c.createLinearGradient(0,0,0,560);g.addColorStop(0,`rgba(16,14,13,${top})`);g.addColorStop(.78,`rgba(16,14,13,${top*.96})`);g.addColorStop(1,'rgba(16,14,13,0)');c.fillStyle=g;c.fillRect(-60,-40,W+120,600)}if(bot>0){const g=c.createLinearGradient(0,1380,0,1500);g.addColorStop(0,'rgba(16,14,13,0)');g.addColorStop(1,`rgba(16,14,13,${bot})`);c.fillStyle=g;c.fillRect(-60,1380,W+120,560)}}
function windowed(top,fn){const m=c;c=lctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.translate(42,20);fn();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-in';const v=c.createLinearGradient(0,0,0,H);[[0,0],[top,0],[top+75,1],[1500,1],[1570,0],[H,0]].forEach(([y,a])=>v.addColorStop(y/H,`rgba(0,0,0,${a})`));c.fillStyle=v;c.fillRect(0,0,W,H);const h=c.createLinearGradient(0,0,W,0);[[0,0],[95,1],[985,1],[W,0]].forEach(([x,a])=>h.addColorStop(x/W,`rgba(0,0,0,${a})`));c.fillStyle=h;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';c=m;S(()=>{c.setTransform(1,0,0,1,0,0);c.drawImage(layer,0,0)})}
function s3(t){bg(t,E(t,28.2,2)*.5);const big=1-I(t,22.0,.9);
 // blueprint title
 A(big,()=>{T('لنرسم أولًا',CX,560,70,TX,{w:600});TT(t,19.0,'خريطة العملية',CX,700,124,GD,{glow:AM});const pts=[[850,900],[680,900],[680,1040],[498,1040],[498,900],[316,900],[316,1040],[140,1040]],k=E(t,19.6,2.2);const q=partial(pts,k);if(q)ln(q,GD,9,{dash:[26,18],off:-t*50});pts.forEach((p,i)=>{const s=B(t,19.7+i*.24,.4);if(s>0)at(p[0],p[1],s,()=>{shade(()=>circ(0,0,30,'#1a1715',GD,6));circ(0,0,10,GD)})});TT(t,21.6,'خطوةً خطوة',CX,1210,68,TX,{w:600})});
 const a=I(t,22.1,.8);const keys=[[22.2,560,760,1.0],[23,700,600,1.45],[25.2,640,840,1.3],[26.3,300,600,1.4],[28.3,300,930,1.55],[29.6,600,960,1.35],[31,498,1180,1.4],[32.7,498,815,.8]];const K=interp(keys,t);
 A(a,()=>{windowed(225+230*I(t,32.7,.8),()=>cam(...K,()=>pmap(t)));const h=sg(t,33.0,.7);TT(t,33.1,'خريطة العملية',CX,292,72,GD)});A(a,()=>T('رسم توضيحي من إعداد تميّز 10X',CX,1530,32,'#b5aca4',{w:400}))}
function interp(ks,t){let i=0;while(i<ks.length-1&&t>=ks[i+1][0])i++;if(i==0&&t<ks[0][0])return ks[0].slice(1);const a=i?ks[i-1]:ks[0],b=ks[i],k=io(sg(t,b[0]-.0,.95));return[1,2,3].map(j=>lerp(a[j],b[j],k))}
function s4(t){bg(t);const F={filter:E(t,41.6,.6),tubes:E(t,43.6,.5),burn:E(t,45.8,.6)};
 const K=interp([[34,498,815,.8],[40.5,720,650,1.7],[42.75,690,925,1.5],[44.6,300,930,1.6],[47.2,498,815,.8]],t);
 const lg=E(t,38.4,.5)*(1-E(t,40.4,.4))+E(t,49.2,.45);
 A(1-cl(lg),()=>windowed(t<38.2?455:440,()=>cam(...K,()=>{pmap(t,{fail:F,burn:t<45.8?.9:Math.max(0,1-E(t,45.8,.35))});
  // moving search light
  if(t<38.5){const q=[N.filter,N.tubes,N.burn][Math.floor((t-35.2)/.95)%3]||N.filter;if(t>35.2){const p=(t-35.2)%.95;circ(q[0],q[1],92-12*eo(cl(p*3)),null,rgba(GD,1-p*.7),8);glow(q[0],q[1],210,GD,.3)}}
  if(F.tubes>0){for(let i=0;i<4;i++){const d=(t*1.0+i/4)%1;A(F.tubes*(1-d*.8),()=>drop(770+Math.sin(i*4)*24,1064+d*150,.42))}ln([[752,1040],[768,1050],[782,1040],[798,1052]],AM,7);glow(775,1050,90,BL,.5*F.tubes)}
  mark(805,628,sg(t,41.9,.4),t);mark(862,895,sg(t,44.0,.4),t);mark(372,905,sg(t,46.5,.4),t)})));
 TT(t,34.8,'عند كل خطوة نسأل',CX,236,46,TX,{w:600,out:38.2});TT(t,37.0,'ما الذي تعطّل هنا؟',CX,335,84,GD,{glow:AM,out:38.2});
 [[40.7,42.65,'المصفاة','صارت هشّة',41.6],[42.75,44.45,'الأنابيب','تسرّب',43.7],[44.6,47.1,'الموقد','غازٌ لا يشتعل',45.8]].forEach(([a,b,n,m,q])=>{A(E(t,a,.3)*(1-sg(t,b-.22,.22)),()=>{T(n,CX,285,62,TX,{w:600})});A(1-sg(t,b-.22,.22),()=>TT(t,q,m,CX,400,100,AM,{glow:RD}))});
 A(1-sg(t,48.85,.25),()=>TT(t,47.3,'هذه هي الأعطال الثلاثة',CX,300,76,GD));
 // log book
 if(lg>.01){const up=t<45?E(t,38.4,.55):E(t,49.2,.5);A(cl(lg),()=>at(CX,900+(1-up)*260,1,()=>{shade(()=>{rr(-330,-430,660,860,30);c.fillStyle='#efe5d3';c.fill()},30,60,.7);rr(-110,-470,220,76,20);c.fillStyle='#3b3632';c.fill();T('سجلّ الصيانة',0,-300,66,DK);const rows=[['موقدٌ لا يشتعل','6',()=>flameIcon(0,0,.42,RD,{fill:1})],['أنبوبٌ يتسرّب','1',()=>drop(0,0,.8,'#2f7fa8')],['مصفاةٌ هشّة','1',()=>funnel(0,0,.7,'#3b3632',1)]],t0=t<45?38.9:48.6;rows.forEach(([l,n,ic],i)=>{const k=E(t,t0+i*.3,.4),y=-150+i*165;A(k,()=>{ln([[-280,y+82],[280,y+82]],'#cbbfa9',3);at(230+(1-k)*60,y,1,ic);T(l,150,y+16,48,DK,{al:'right',w:600});T(n,-235,y+20,62,RD,{ltr:1})})});A(E(t,t0+.9,.4),()=>T('عدد المرات في شهرين',0,368,34,'#6b635d',{w:600}))}));
  if(t>49){TT(t,49.5,'ليست تخمينًا',CX,330,72,TX,{out:50.5,w:600});TT(t,50.7,'بل ممّا وقع فعلًا',CX,335,90,GD,{glow:AM})}}}
function s5(t){bg(t);qmark(CX,760,2.0,t,E(t,52.7,.4)*(1-E(t,54.8,.4)));A(1-sg(t,54.6,.25),()=>[[770,AM,()=>flameIcon(0,4,.7,TX,{off:1})],[498,BL,()=>drop(0,0,1.5)],[226,G1,()=>funnel(0,0,1.15,TX,1)]].forEach(([x,col,f],i)=>at(x,1180+Math.sin(t*2+i)*6,B(t,52.9+i*.15,.5),()=>{shade(()=>circ(0,0,112,'#1a1715',col,6));f()})));TT(t,52.8,'فمن قيَّم خطرها؟',CX,360,108,GD,{glow:AM,out:54.8});
 // management leaves
 const m=E(t,55.0,.45),x=I(t,56.0,.6);A(m*(1-x)*(1-.68*E(t,55.6,.4)),()=>at(CX-x*700,820,1,()=>{shade(()=>{rr(-300,-330,600,640,24);c.fillStyle='#2f2b28';c.fill()});c.strokeStyle=G2;c.lineWidth=5;c.stroke();for(let i=0;i<12;i++){rr(-250+(i%4)*132,-285+Math.floor(i/4)*92,100,62,8);c.fillStyle=i%5==1?'#6e5a35':'#3f3a36';c.fill()}person(0,190,1.35,t,{tie:1,col:G1,gl:G1,lit:.8});T('الإدارة',0,-370,72,TX);}));
 // eight
 const a=E(t,56.2,.5);A(a,()=>{const bz=lerp(1,.94,I(t,62.8,.8));at(CX,900,bz,()=>{boiler(0,-20,.62,t,{gas:1,gauge:.4});const n=8;for(let i=0;i<n;i++){const row=i<3?0:i<6?1:2;const pos=[[-330,-330],[0,-395],[330,-330],[-345,40],[345,40],[-300,400],[0,440],[300,400]][i];const role=i<6&&i!==5||i==5?null:null;const kind=i==6?'m':i==7?'l':'o';const s0=56.5+i*.17,ph=E(t,s0,.35);const act=kind=='o'?t>58.6&&t<60.2:kind=='m'?t>60.1&&t<61.4:t>61.3&&t<62.9;const near=I(t,63,.8)*.1;const px=pos[0]*(1-near),py=pos[1]*(1-near);
    if(t>62.9){const l=E(t,63+i*.05,.5);ln([[px,py],[lerp(px,0,l*.62),lerp(py,-20,l*.62)]],rgba(GD,.75),6,{dash:[14,12],off:-t*60})}
    person(px,py,(1.06+(act?.14:0))*bk(ph),t,{ph:i,lit:ph*(t>58.6&&t<62.9?(act?1:.35):1),helmet:1,vest:1,acc:kind=='o'?GD:kind=='m'?BL:AM,tool:kind=='m',clip:kind=='l'})}})});
 A(1-sg(t,58.35,.22),()=>TT(t,56.4,'ثمانية من محطّة المرجل نفسها',CX,300,64,GD));
 [[58.6,60.15,'6 مشغّلين',GD],[60.15,61.35,'عامل صيانة',BL],[61.35,62.85,'رئيس فريق الصيانة',AM]].forEach(([p,q,s,col])=>A(1-sg(t,q-.2,.2),()=>TT(t,p,s,CX,310,92,col)));
 TT(t,62.95,'هم الأقرب إلى العطل',CX,310,88,GD,{glow:AM})}
function gauge(x,y,r,v,col,t){const a0=Math.PI*.75,sp=Math.PI*1.5;c.lineCap='round';c.lineWidth=26;c.strokeStyle=G3;c.beginPath();c.arc(x,y,r,a0,a0+sp);c.stroke();if(v>0){c.strokeStyle=col;c.beginPath();c.arc(x,y,r,a0,a0+sp*v/10);c.stroke();const e=a0+sp*v/10;glow(x+Math.cos(e)*r,y+Math.sin(e)*r,80,col,.7)}for(let i=0;i<=10;i++){const q=a0+sp*i/10;ln([[x+Math.cos(q)*(r-30),y+Math.sin(q)*(r-30)],[x+Math.cos(q)*(r-42),y+Math.sin(q)*(r-42)]],rgba(TX,.5),4)}const e=a0+sp*v/10+Math.sin(t*14)*.008;ln([[x-Math.cos(e)*14,y-Math.sin(e)*14],[x+Math.cos(e)*(r-52),y+Math.sin(e)*(r-52)]],TX,8);circ(x,y,13,TX)}
function ic3(i,x,y,s,t,col){at(x,y,s,()=>{if(i==0){c.beginPath();for(let q=0;q<16;q++){const a=q/16*TAU+.1,r=(q%2?26:56)+(q%2?0:4*Math.sin(t*8+q));q?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.strokeStyle=col;c.lineWidth=7;c.lineJoin='round';c.stroke()}if(i==1){const a=t*1.5;c.strokeStyle=col;c.lineWidth=8;c.lineCap='round';c.beginPath();c.arc(0,0,44,a,a+5);c.stroke();const e=a+5;at(Math.cos(e)*44,Math.sin(e)*44,1,()=>ln([[-16,-8],[0,8],[16,-8]],col,8),e);circ(0,0,11,col)}if(i==2){const w=Math.sin(t*2)*8;circ(w-6,-6,34,rgba(col,.15),col,8);ln([[w+20,20],[w+46,46]],col,12)}})}
function s6(t){bg(t);const top=I(t,74.45,.4);
 A(1-sg(t,74.15,.3),()=>{TT(t,64.9,'أجاب كلٌّ منهم',CX,290,58,TX,{w:600});TT(t,66.2,'عن ثلاثة أسئلة',CX,382,82,GD)});
 A(top,()=>{T('ثلاثية تحديد الخطر',CX,300,96,GD,{glow:AM});T('Severity, Occurrence, Detection — S/O/D',CX,362,36,TX,{ltr:1,w:400})});
 // eight people + ruler
 const ru=E(t,67.2,.5)*(1-E(t,69.0,.35));A(E(t,64.9,.4)*(1-E(t,69.0,.35)),()=>{for(let i=0;i<8;i++){const x=150+(i%4)*232,y=570+Math.floor(i/4)*270;person(x,y,.98*B(t,64.9+i*.07,.4),t,{ph:i,helmet:1,vest:1,acc:i<6?GD:i==6?BL:AM});for(let j=0;j<3;j++){const k=B(t,66.2+j*.2+i*.03,.3);if(k>0)circ(x-34+j*34,y+126,11*k,[AM,GD,BL][j])}}});
 A(ru,()=>{const y=1200,k=E(t,67.4,1.3);T('من 1 إلى 10',CX,1080,60,TX);for(let i=1;i<=10;i++){const x=CX+390-(i-1)*86.6,on=k*10>=i-.3;rr(x-34,y-i*3,68,70+i*6,12);const col=i<4?BL:i<8?GD:AM;c.fillStyle=on?col:G3;c.fill();T(String(i),x,y+40+i*1.5,36,on?DK:G1,{ltr:1})}T('الأعلى أشدّ خطرًا',CX,1400,44,TX,{w:600})});
 const Q=[[69.2,'الشدة','ما حجم الضرر؟',7,AM],[70.6,'الحدوث','ما احتمال وقوعه؟',7,GD],[72.0,'الكشف','ما صعوبة اكتشافه؟',5,BL]];
 Q.forEach(([a,n,q,v,col],i)=>{const k=E(t,a,.5);A(k,()=>at((1-k)*260,0,1,()=>{const y=560+i*325;shade(()=>{rr(70,y-145,856,290,46);c.fillStyle='#1d1a18';c.fill()});c.strokeStyle=rgba(col,.75);c.lineWidth=4;c.stroke();const val=v*B(t,a+.35,.9);gauge(232,y+16,104,Math.max(0,val),col,t);T(String(Math.max(0,Math.round(val))),232,y+132,50,TX,{ltr:1});ic3(i,838,y-52,.92,t,col);T(n,760,y-34,66,col,{al:'right'});T(q,884,y+66,47,TX,{al:'right',w:600})}))});
 A(E(t,73.4,.5),()=>T('مثال: درجات تعطّل الإشعال',CX,1470,42,'#c9c0b7',{w:600}))}
function s7(t){bg(t,E(t,86.2,.5));const sk=t>87.5&&t<87.95?(1-sg(t,87.5,.45))*12:0;c.save();c.translate(Math.sin(t*95)*sk,Math.cos(t*83)*sk);
 // average
 A(1-sg(t,80.95,.3),()=>{TT(t,77.6,'متوسط درجاتهم',CX,300,80,GD,{out:79.6});TT(t,79.8,'نضرب الدرجات الثلاث',CX,300,76,GD);
  const k=I(t,78.2,1.1),m=I(t,79.8,.7);[[AM,'الشدة',7,760],[GD,'الحدوث',7,498],[BL,'الكشف',5,236]].forEach(([col,n,v,x],i)=>{for(let j=0;j<8;j++){const a=j/8*TAU+t*.6+i,r=150*(1-k);circ(x+Math.cos(a)*r,780+Math.sin(a)*r,17*(1-k*.4),rgba(col,.9))}const q=B(t,79.0,.5);if(q>0)at(lerp(x,498+(x-498)*1.1,m),780,q,()=>{glow(0,0,190,col,.3);shade(()=>circ(0,0,92,'#1d1a18',col,8));T(String(v),0,39,112,TX,{ltr:1})});T(n,lerp(x,498+(x-498)*1.1,m),950,48,TX,{w:600})});A(m,()=>{T('×',642,806,76,TX,{ltr:1});T('×',354,806,76,TX,{ltr:1})});A(E(t,80.3,.4),()=>T('تعطّل الإشعال',CX,1130,44,G1,{w:600}))});
 // bars
 const a=E(t,81.3,.4)*sg(t,81.25,.1);A(a,()=>{const Y=1330,HH=760;T('رقم أولوية الخطر (RPN)',CX,282,50,TX,{w:600});ln([[80,Y+4],[916,Y+4]],G2,6);
  const h1=B(t,83.0,.8)*96,h2=B(t,83.2,.8)*96,h3=I(t,86.1,1.5)*245;
  [[215,h1,'المصفاة',0],[470,h2,'الأنابيب',0],[765,h3,'الموقد',1]].forEach(([x,v,l,hot],i)=>{const h=Math.max(2,HH*v/245),w=190;const g=c.createLinearGradient(0,Y-h,0,Y);if(hot){g.addColorStop(0,GD);g.addColorStop(.5,AM);g.addColorStop(1,RD)}else{g.addColorStop(0,'#8d857e');g.addColorStop(1,'#443e3a')}if(v>0)shade(()=>{c.beginPath();c.roundRect(x-w/2,Y-h,w,h,[22,22,0,0]);c.fillStyle=g;c.fill()});A(E(t,[81.5,82.3,85.4][i],.4),()=>{T(l,x,Y+68,50,hot&&t>86?GD:TX,{w:600});at(x,Y-62,.8,()=>i==0?funnel(0,0,1,v>40?DK:TX,1):i==1?drop(0,0,1.2,v>40?DK:BL):flameIcon(0,0,.8,v>30?DK:TX,{fill:1}))});if(!hot&&v>4)T(String(Math.round(v)),x,Y-h-26,76,TX,{ltr:1})});
  if(h3>5){const hh=HH*h3/245;{const f=sg(t,86.3,1);flame(700,Y-hh-22,.72,t,f,1);flame(832,Y-hh-20,.66,t,f,5);flame(768,Y-hh-40,1.02,t,f,3)};glow(765,Y-hh,420,AM,.35)}
  if(t>86.1){const n=Math.round(h3),k=E(t,86.1,.4),p=1+.12*Math.exp(-Math.max(0,t-87.55)*7)*(t>87.55?1:0);A(k,()=>at(335,700,p,()=>T(String(n),0,0,250,GD,{ltr:1,glow:AM,gb:70})));A(E(t,87.6,.4),()=>T('7 × 7 × 5',335,790,62,TX,{ltr:1,w:600}))}sparks(765,Y-HH-30,t,87.55,40,GD,560);
  TT(t,88.3,'البداية من الموقد',CX,1490,72,GD,{glow:AM})});c.restore()}
function s8(t){bg(t);const pl=E(t,96.05,.45);
 A(1-sg(t,95.7,.35),()=>{person(CX,560,1.7,t,{helmet:1,vest:1,tool:1,acc:BL,gl:BL});TT(t,91.0,'سُئل فنّيو الصيانة',CX,282,66,TX,{w:600,out:92.7});TT(t,92.85,'لماذا لا يشتعل الغاز؟',CX,290,86,GD,{glow:AM});
  // fishbone
  const y=1090,k=E(t,92.2,1);const sp=partial([[880,y],[250,y]],k);if(sp)ln(sp,TX,10);A(E(t,93.0,.4),()=>{shade(()=>circ(170,y,88,'#1d1a18',AM,7));flameIcon(170,y+4,.62,TX,{off:1})});
  [['الإنسان',800,-1],['الطريقة',580,-1],['الآلة',362,-1],['البيئة',700,1],['النظام',480,1]].forEach(([n,x,d],i)=>{const q=E(t,93.2+i*.28,.45);if(q>0){const p=partial([[x+62,y+d*200],[x-40,y]],q);ln(p,GD,7);A(q,()=>{const Y=y+d*232;shade(()=>{rr(x-28,Y-42,188,78,22);c.fillStyle='#1d1a18';c.fill()},8,16);c.strokeStyle=GD;c.lineWidth=4;c.stroke();T(n,x+66,Y+14,42,TX,{w:600})})}});A(E(t,94.4,.4),()=>T('مخطط السبب والأثر',CX,1450,44,G1,{w:600}))});
 A(pl,()=>{T('الخطة المقترحة',CX,310,96,BL);const X=812,ys=[500,745,990,1235],ts=[97.1,99.2,101.3,103.0];const k=t<97?0:cl(ts.reduce((s,a,i)=>s+I(t,a-.1,.7)*(i?1/3:.0),0));
  ln([[X,410],[X,1360]],'#171412',62,{cap:'butt'});ln([[X,410],[X,1360]],'#5d5650',50,{cap:'butt'});ln([[X-12,410],[X-12,1360]],'#a39a92',7,{cap:'butt'});const fy=lerp(ys[0],ys[3],k);if(t>97)ln([[X,415],[X,fy]],rgba(BL,.75),20,{cap:'butt'});for(let i=0;i<9;i++){const q=415+((t*170+i*110)%950);if(t>97&&q<fy)circ(X,q,7,'#fff')}
  [['تنظيف خط الغاز','قبل التشغيل'],['ضبط النسبة','بين الهواء والوقود'],['معايرة الحسّاسات','الضغط والتدفق واللهب'],['مراقبة الكفاءة','كل يوم']].forEach(([a,b],i)=>{const q=E(t,ts[i],.5),o=.16+.84*q,y=ys[i];A(o,()=>{shade(()=>{rr(70+(1-q)*40,y-100,640,200,40);c.fillStyle='#1d1a18';c.fill()});c.strokeStyle=rgba(BL,.3+.6*q);c.lineWidth=4;c.stroke();if(q>0){T(a,668,y-4,60,TX,{al:'right'});T(b,668,y+62,42,BL,{al:'right',w:600})}});if(q>0)glow(X,y,190,BL,.4*q);shade(()=>circ(X,y,86,'#161311',q>0?BL:G2,8));A(.3+.7*q,()=>at(X,y,.95*(q?bk(sg(t,ts[i],.5)):1)||.95,()=>plan(i,t,q?BL:G1)))});});}
function plan(i,t,col){if(i==0){[-20,4,28].forEach((q,j)=>{const w=((t*1.3+j*.3)%1)*22;ln([[-48+w,q],[14+w-j*8,q]],col,8)});ln([[40,-30],[40,36]],TX,7)}if(i==1){const w=Math.sin(t*1.8)*.16*Math.exp(-((t-99.2)%9)*.35);ln([[0,-42],[0,42]],col,7);ln([[-26,44],[26,44]],col,7);at(0,-34,1,()=>{ln([[-48,0],[48,0]],col,7);[-48,48].forEach((q,j)=>{ln([[q,0],[q-20,38],[q+20,38]],col,5,{close:1});j?flameIcon(q,30,.17,AM,{fill:1}):ln([[q-9,26],[q+9,26]],TX,5)})},w)}if(i==2){circ(0,0,13,col);[28,48].forEach((r,j)=>{const a=.45+.55*Math.max(0,Math.sin(t*4-j));c.strokeStyle=rgba(col,a);c.lineWidth=8;c.lineCap='round';[0,Math.PI].forEach(q=>{c.beginPath();c.arc(0,0,r,q-.75,q+.75);c.stroke()})})}if(i==3){for(let j=0;j<5;j++){const h=[30,46,38,54,44][j]*E(t,103.1+j*.12,.4);rr(-46+j*20,38-h,13,h,3);c.fillStyle=col;c.fill()}ln([[-52,42],[52,42]],TX,5)}}
function s9(t){bg(t);TT(t,106.1,'في مؤسستك',CX,262,58,TX,{w:600});TT(t,107.5,'من يقيَّم الأعطال؟'.replace('يقيَّم','يُقيِّم'),CX,420,96,GD,{glow:AM});const a=E(t,109.0,.5),b=E(t,110.5,.5);A(E(t,106.1,.5)*(1-E(t,108.95,.3)),()=>{at(CX,930,1.15,()=>{glow(0,0,420,AM,.28);gearI(-70,40,170,t*.7,TX,10);gearI(142,-128,112,-t*1.06+.2,GD,9);gearI(150,170,84,-t*1.4,G1,8);mark(-70,40,sg(t,107.6,.4),t)})});
 A(a*(1-.62*b),()=>at(728+(1-a)*220,900,1.12,()=>{shade(()=>{rr(-190,-290,380,620,44);c.fillStyle='#24211f';c.fill()});c.strokeStyle=G2;c.lineWidth=4;c.stroke();person(0,-20,1.55,t,{tie:1,clip:1,col:'#cfc6bd',gl:G1,acc:G1});T('من يقرأ عنها',0,250,52,TX,{w:600})}));
 A(b,()=>at(268-(1-b)*220,900,1.12+.05*b,()=>{glow(0,0,430,AM,.35);shade(()=>{rr(-190,-290,380,620,44);c.fillStyle='#24211f';c.fill()});c.strokeStyle=GD;c.lineWidth=7;c.stroke();at(-100,-160,1,()=>gearI(0,0,56,t*.9,G1));person(0,-20,1.55,t,{helmet:1,vest:1,tool:1,ph:1});T('من يتعامل معها',0,250,52,GD)}))}
let logo,portrait;
function logoCard(x,y,w){const h=w*.68;shade(()=>{rr(x-w/2,y-h/2,w,h,w*.07);c.fillStyle='#fefefe';c.fill()},20,50,.6);c.strokeStyle=GD;c.lineWidth=5;c.stroke();const iw=w*.93,ih=iw*850/1276;c.drawImage(logo,130,90,1276,850,x-iw/2,y-ih/2,iw,ih)}
function s10(t){bg(t,.45);const k=B(t,113.15,.6);at(CX,352,k,()=>{glow(0,0,430,GD,.3);logoCard(0,0,360)});
 TT(t,113.45,'منهجية هندسة الوقاية (FMEA)',CX,600,66,GD);
 TT(t,113.7,'اقرأ المقال كاملًا بجداوله،',CX,722,58,TX,{w:600});TT(t,113.85,'وتطبيقات من مصانع ومستشفيات',CX,802,58,TX,{w:600});
 const b=B(t,114.1,.5),pu=1+.018*Math.sin(t*5);if(b>0)at(CX,930,b*pu,()=>{glow(0,0,430,AM,.32);shade(()=>{rr(-370,-66,740,132,66);const g=c.createLinearGradient(-370,0,370,0);g.addColorStop(0,AM);g.addColorStop(1,GD);c.fillStyle=g;c.fill()},14,30);T('tamayuz10x.com/fmea',0,20,60,DK,{ltr:1})});
 TT(t,114.5,'إذا أعجبتك الحلقة، فاضغط زر الإعجاب وشاركها',CX,1098,46,TX,{w:600});
 A(E(t,114.7,.5),()=>{ln([[230,1158],[766,1158]],rgba(GD,.6),3);rr(76,1196,844,156,26);c.fillStyle='rgba(0,0,0,.34)';c.fill();T('هذا تحليلي الشخصي،',CX,1258,44,TX,{w:600});T('ولا يعبّر عن رأي أي مؤسسة',CX,1322,44,TX,{w:600});
  T('المصدر: Kavindra & Surahmanto (2026)',CX,1418,32,'#c9c0b7',{w:400});T('Journal of Engineering and Applied Technology 7(1), 33–43 · CC BY-SA',CX,1464,28,'#c9c0b7',{w:400,ltr:1})})}
function cover(){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const t=3.1;bg(t,.35);
 c.strokeStyle=rgba(GD,.09);c.lineWidth=3;[[1010,170,[290,330,370,410]],[-60,1560,[300,345,390,435]],[1060,1560,[290,330]]].forEach(([x,y,r])=>r.forEach(q=>{c.beginPath();c.arc(x,y,q,0,TAU);c.stroke()}));
 dust(t);const X=W/2,Y=735,R=262;glow(X,Y+40,640,AM,.42);
 T('منهجية هندسة الوقاية (FMEA)',962,352,47,TX,{al:'right'});shade(()=>{rr(112,294,188,84,42);c.fillStyle=GD;c.fill()},6,14);T('الحلقة ١',206,350,40,DK);
 for(let i=0;i<90;i++){const a=i/90*TAU,m=i%9==0,r=R+44;ln([[X+Math.cos(a)*r,Y+Math.sin(a)*r],[X+Math.cos(a)*(r+(m?20:9)),Y+Math.sin(a)*(r+(m?20:9))]],rgba(GD,m?.7:.35),m?4:3)}
 c.lineWidth=7;c.lineCap='round';c.strokeStyle=AM;[[3.35,5.25],[.15,.55],[1.15,2.15]].forEach(([a,b])=>{c.beginPath();c.arc(X,Y,R+26,a,b);c.stroke()});
 shade(()=>circ(X,Y,R+4,'#111'),14,50,.7);c.save();c.beginPath();c.arc(X,Y,R,0,TAU);c.clip();c.imageSmoothingQuality='high';c.drawImage(portrait,722,92,590,590,X-R,Y-R,2*R,2*R);c.restore();circ(X,Y,R,null,GD,9);
 logoCard(X+R-8,Y+R-62,186);
 [[X-R-6,Y+118,AM,()=>flameIcon(0,3,.46,TX,{off:1})],[X-R+74,Y+232,BL,()=>drop(0,0,.95)],[X-R+186,Y+300,'#b5aca4',()=>funnel(0,0,.72,TX,1)]].forEach(([x,y,col,f])=>at(x,y,1,()=>{shade(()=>circ(0,0,62,'#1a1715',col,5),6,16);f()}));
 T('ثلاثة أعطال...',X,1190,100,TX);T('أيَّها نُصلح أولًا؟',X,1345,116,GD,{glow:AM,gb:26});
 ln([[404,1412],[676,1412]],GD,5);T('الدكتور علاء محمد أحمد',X,1484,48,TX,{w:600});grade(t)}
window.cover=cover;
const SC=[[s1,0,5.45],[s2,5.45,18.05],[s3,18.05,34.6],[s4,34.6,52.6],[s5,52.6,64.7],[s6,64.7,77.4],[s7,77.4,90.7],[s8,90.7,105.95],[s9,105.95,113.1],[s10,113.1,121]];
const DUR=119.8;
function dip(a){if(a>.004){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=cl(a);c.fillStyle='#1b1816';c.fillRect(0,0,W,H);c.restore()}}
function render(t){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,W,H);const F=.22;let i=SC.findIndex(s=>t>=s[1]&&t<s[2]);if(i<0)i=SC.length-1;S(()=>{c.translate(42,20);SC[i][0](t)});
 if(i>0)dip(1-(t-SC[i][1])/F);if(i<SC.length-1)dip(1-(SC[i][2]-t)/F);S(()=>{c.translate(42,0);strip(t)});dust(t);grade(t)}
window.ready=(async()=>{for(const w of[400,600,700]){for(const[s,u]of[['arabic','U+0600-06FF,U+200C-200F,U+FB50-FEFF'],['latin','U+0000-00FF,U+2010-2027']]){const f=new FontFace('P',`url(ibm-plex-sans-arabic-${s}-${w}-normal.woff2)`,{weight:String(w),unicodeRange:u});await f.load();document.fonts.add(f)}}logo=new Image();logo.src='logo.png';await logo.decode();portrait=new Image();portrait.src='portrait.png';await portrait.decode();
 // prime both unicode ranges
 for(const w of[400,600,700]){main.font=`${w} 20px P`;main.fillText('أ1x',0,0)}return true})();
window.render=render;

let cov;window.render2=T0=>{const L=1.2,d=T0-L;c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;if(d<0){if(!cov){cover();cov=document.createElement('canvas');cov.width=W;cov.height=H;cov.getContext('2d').drawImage(main.canvas,0,0)}c=main;c.setTransform(1,0,0,1,0,0);const z=1+.02*T0/L;c.save();c.translate(W/2,H/2);c.scale(z,z);c.drawImage(cov,-W/2,-H/2);c.restore();dip(1+d/.2);return}render(d);dip(1-d/.2)}
