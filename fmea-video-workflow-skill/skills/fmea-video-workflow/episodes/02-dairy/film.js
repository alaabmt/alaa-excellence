import * as WD from './world.js';
const W=1080,H=1920,CX=540,TAU=Math.PI*2;
const TX='#16202E',AM='#E4570B',GD='#A8500A',RD='#C2410C',BL='#0B7A70',WA='#1767C9',DK='#FFFFFF',CH='#E6F1FB',G1='#47505F',G2='#9AA3B2',G3='#CFE1F2',OC='#5B45C9',NV='#0B2F5C';
const main=document.getElementById('c').getContext('2d');let c=main,logo,portrait,book,covImg;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sg=(t,a,d)=>cl((t-a)/d),lerp=(a,b,k)=>a+(b-a)*k;
const eo=k=>1-Math.pow(1-k,3),io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,bk=k=>k<=0?0:k>=1?1:1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2);
const E=(t,a,d=.5)=>eo(sg(t,a,d)),I=(t,a,d=.8)=>io(sg(t,a,d)),B=(t,a,d=.5)=>bk(sg(t,a,d));
const rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const rgba=(h,a)=>{if(h.length==4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
function S(fn){c.save();fn();c.restore()}
function A(a,fn){if(a<=.004)return;c.save();c.globalAlpha*=cl(a);fn();c.restore()}
function at(x,y,s,fn,r=0){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,s);fn();c.restore()}
function T(s,x,y,sz,col=TX,o={}){c.font=`${o.w||700} ${sz}px P`;c.textAlign=o.al||'center';c.textBaseline='alphabetic';c.direction=o.ltr?'ltr':'rtl';if(0){c.shadowColor=o.glow;c.shadowBlur=o.gb||34}c.fillStyle=col;c.fillText(s,x,y);c.shadowBlur=0;c.shadowColor='transparent'}
function TT(t,t0,s,x,y,sz,col,o={}){const k=E(t,t0,.45),q=o.out?1-sg(t,o.out-.22,.22):1;A(k*q,()=>T(s,x,y+(1-k)*36,sz,col,o))}
function glow(x,y,r,col,a=.5){if(a<=.003)return;c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.45,rgba(col,a*.35));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function ln(pts,col,w,o={}){c.strokeStyle=col;c.lineWidth=w;c.lineCap=o.cap||'round';c.lineJoin='round';if(o.dash)c.setLineDash(o.dash),c.lineDashOffset=o.off||0;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));if(o.close)c.closePath();c.stroke();c.setLineDash([])}
function circ(x,y,r,f,st,w=4){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=w;c.stroke()}}
function along(pts,k){let L=0,d=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);d.push(l);L+=l}let r=k*L;for(let i=0;i<d.length;i++){if(r<=d[i])return{p:[lerp(pts[i][0],pts[i+1][0],r/d[i]),lerp(pts[i][1],pts[i+1][1],r/d[i])],i};r-=d[i]}return{p:pts[pts.length-1],i:d.length-1}}
function partial(pts,k){if(k<=0)return null;const q=along(pts,cl(k));return[...pts.slice(0,q.i+1),q.p]}
function shade(fn,dy=16,bl=30,a=.55){a*=.3;c.save();c.shadowColor=`rgba(0,0,0,${a})`;c.shadowBlur=bl;c.shadowOffsetY=dy;fn();c.restore()}
function metal(x,y,w,h){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#f4f6fa');g.addColorStop(.18,'#cdd4e0');g.addColorStop(.65,'#aab4c5');g.addColorStop(1,'#8b96aa');return g}
function drop(x,y,s,col=WA){at(x,y,s,()=>{c.fillStyle=col;c.beginPath();c.moveTo(0,-42);c.bezierCurveTo(18,-10,29,4,29,20);c.arc(0,20,29,0,Math.PI);c.bezierCurveTo(-29,4,-18,-10,0,-42);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-10,22,5,11,.3,0,TAU);c.fill()})}
function mark(x,y,k,t,col=RD){if(k<=0)return;const p=(t*1.1)%1;at(x,y,bk(cl(k)),()=>{circ(0,0,38+p*40,null,rgba(AM,.6*(1-p)),5);shade(()=>circ(0,0,36,col),6,16);circ(0,0,36,null,'#FFFFFF',5);T('!',0,17,50,'#FFFFFF',{ltr:1})})}
function gauge(x,y,r,v,col,t){const a0=Math.PI*.75,sp=Math.PI*1.5;c.lineCap='round';c.lineWidth=26;c.strokeStyle=G3;c.beginPath();c.arc(x,y,r,a0,a0+sp);c.stroke();if(v>0){c.strokeStyle=col;c.beginPath();c.arc(x,y,r,a0,a0+sp*v/10);c.stroke();const e=a0+sp*v/10;glow(x+Math.cos(e)*r,y+Math.sin(e)*r,80,col,.7)}for(let i=0;i<=10;i++){const q=a0+sp*i/10;ln([[x+Math.cos(q)*(r-30),y+Math.sin(q)*(r-30)],[x+Math.cos(q)*(r-42),y+Math.sin(q)*(r-42)]],rgba(TX,.5),4)}const e=a0+sp*v/10+Math.sin(t*14)*.008;ln([[x-Math.cos(e)*14,y-Math.sin(e)*14],[x+Math.cos(e)*(r-52),y+Math.sin(e)*(r-52)]],TX,8);circ(x,y,13,TX)}
function ic3(i,x,y,s,t,col){at(x,y,s,()=>{if(i==0){c.beginPath();for(let q=0;q<16;q++){const a=q/16*TAU+.1,r=(q%2?26:56)+(q%2?0:4*Math.sin(t*8+q));q?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.strokeStyle=col;c.lineWidth=7;c.lineJoin='round';c.stroke()}if(i==1){const a=t*1.5;c.strokeStyle=col;c.lineWidth=8;c.lineCap='round';c.beginPath();c.arc(0,0,44,a,a+5);c.stroke();const e=a+5;at(Math.cos(e)*44,Math.sin(e)*44,1,()=>ln([[-16,-8],[0,8],[16,-8]],col,8),e);circ(0,0,11,col)}if(i==2){const w=Math.sin(t*2)*8;circ(w-6,-6,34,rgba(col,.15),col,8);ln([[w+20,20],[w+46,46]],col,12)}})}
function logoCard(x,y,w){const h=w*.68;shade(()=>{rr(x-w/2,y-h/2,w,h,w*.07);c.fillStyle='#ffffff';c.fill()},20,50,.6);c.strokeStyle=GD;c.lineWidth=5;c.stroke();const iw=w*.93,ih=iw*850/1276;c.drawImage(logo,130,90,1276,850,x-iw/2,y-ih/2,iw,ih)}
function sparks(x,y,t,t0,n=26,col=GD,sp=420){const d=t-t0;if(d<0||d>1.1)return;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=rnd(i+t0)*TAU,v=sp*(.35+rnd(i*7+t0)*.75),k=d/1.1,X=x+Math.cos(a)*v*eo(k)*.8,Y=y+Math.sin(a)*v*eo(k)*.8+260*k*k;circ(X,Y,(1-k)*6*(.5+rnd(i)),rgba(col,1-k))}c.restore()}
// ---------- camera
const K=[ // t, pos, target, fov  (cut:1 = jump)
 [0,-9.4,1.62,4.9,-4.6,1.35,-1.1,60,1],[3.6,-3.9,1.6,3.5,-1.0,1.75,-1,58],[5.3,2.4,1.5,5.0,5.0,1.4,-1.7,58],[8.95,4.0,.85,4.3,5.7,.75,.3,56],
 [9,60,30,38,20,0,-5,48,1],[12.0,34,11,24,12,1,-2,50],[14.9,19.5,4.2,11.5,14.5,.8,1.2,54],[16.8,34,6.5,12,26.6,.6,-2.6,56],[20.9,33.2,6.4,12.5,38.6,.8,0,56],[24.2,50.5,4.4,12.6,45.5,1.0,1.2,54],[25.0,68,55,1,12.6,0,-.5,43],[28.3,69,56,1,12.6,0,-.5,43],
 [28.4,71,58,1,12.6,0,-.5,43,1],[31.5,67.5,55,1,12.8,0,-.5,43],[42,66.5,54.4,1,12.8,0,-.5,43],[47.4,65.5,53.8,1,12.8,0,-.5,43],[49.4,11.6,2.5,7.6,7.6,.35,1.0,54],[53.3,10.4,1.7,6.1,7.2,.3,1.1,54],
 [53.35,1.0,1.62,7.7,1.75,1.36,3.9,46,1],[55.2,1.6,1.6,7.4,1.8,1.38,3.9,46],[55.9,3.0,1.6,7.5,3.0,1.38,3.9,46],[57.2,3.1,1.6,7.4,3.05,1.38,3.9,46],[57.9,4.4,1.6,7.5,4.2,1.38,3.9,46],[59.4,4.3,1.6,7.5,4.2,1.38,3.9,46],[60.5,3,1.9,11.6,3,1.55,3.9,48],[63.25,3,1.85,11.2,3,1.55,3.9,48],
 [63.3,4.4,1.1,5.6,5.8,.9,0,56,1],[78.6,8.2,1.4,6.6,8.4,1.0,0,56],[82.9,8.6,1.4,6.6,8.6,1.0,0,56],
 [82.95,7.4,1.75,9.0,10.0,1.25,3.0,54,1],[85.5,8.4,1.9,8.9,10.6,1.35,3.0,54],[87.7,9.4,3.2,12.6,11.8,1.85,1.3,56],[91,9.7,3.2,12.4,12.2,1.95,1.3,56],[93.5,15.0,2.5,10.4,14.6,1.2,2.6,56],
 [93.55,24.8,3.1,8.6,20.8,1.0,1.7,52,1],[98.2,24.4,2.9,8.2,21.0,1.1,1.8,52],[101.3,23.9,2.5,7.4,21.7,1.5,2.4,50],[105.55,23.8,2.45,7.2,21.7,1.5,2.4,50],
 [105.6,68,55,1,12.6,0,-.5,43,1],[108.3,60,13,10,42,0,1,50],[110.0,27,9,17,8,1,-1,52],[121,26,8.7,16.4,8,1,-1,52]];
function campos(t){let i=K.length-1;while(i>0&&t<K[i][0])i--;const a=K[i],b=K[i+1];if(!b||b[8])return a.slice(1,8);const n=K[i+2],p=K[i-1];const u=cl((t-a[0])/(b[0]-a[0])),k=.35*u+.65*u*u*(3-2*u);return[1,2,3,4,5,6,7].map(j=>lerp(a[j],b[j],k))}
const inside=t=>t<8.98||(t>53.3&&t<82.93)||(t>=82.93&&t<93.53);
function three(t,o={}){const cp=campos(t);WD.frame(t,cp,{inside:inside(t),shake:1,gush:1,...o});c.drawImage(WD.R.domElement,0,0,W,H)}
function top(a=1,h=560){A(a,()=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,rgba(CH,.97));g.addColorStop(.62,rgba(CH,.9));g.addColorStop(1,rgba(CH,0));c.fillStyle=g;c.fillRect(0,0,W,h)})}
function veil(a){A(a,()=>{c.fillStyle=CH;c.fillRect(0,0,W,H)})}
function vign(){const v=c.createRadialGradient(W/2,H*.5,700,W/2,H*.5,1250);v.addColorStop(0,'rgba(11,47,92,0)');v.addColorStop(1,'rgba(11,47,92,.16)');c.fillStyle=v;c.fillRect(0,0,W,H)}
function pill(x,y,s,k,col=NV,sz=42,o={}){if(k<=0)return;c.font=`700 ${sz}px P`;const w=c.measureText(s).width+sz*1.5,h=sz*1.75;at(x,y,k,()=>{shade(()=>{rr(-w/2,-h/2,w,h,h/2);c.fillStyle=o.bg||'#fff';c.fill()},8,20,.7);c.strokeStyle=col;c.lineWidth=4;c.stroke();T(s,0,sz*.36,sz,o.fg||col)})}
function pin(x,y,n,k,col=AM,s=1){if(k<=0)return;at(x,y,k*s,()=>{shade(()=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-14,-34,-52,-48,-52,-94);c.arc(0,-94,52,Math.PI,0);c.bezierCurveTo(52,-48,14,-34,0,0);c.fillStyle=col;c.fill()},8,18,.8);circ(0,-94,38,'#fff');T(n,0,-76,50,col,{ltr:1})})}
function card(x,y,w,h,col){shade(()=>{rr(x,y,w,h,42);c.fillStyle='rgba(255,255,255,.96)';c.fill()},14,30,.8);if(col){c.strokeStyle=rgba(col,.75);c.lineWidth=4;c.stroke()}}
const ST=['الخريطة','أوجه الفشل','المقيّمون','الدرجات','الأولوية','الحل'],SA=[28.5,42,53.3,63.3,78.6,82.9];
function strip(t){const a=E(t,28.6,.6)*(1-E(t,105.3,.3));A(a,()=>{const X=i=>930-i*156,y=88;let n=0;SA.forEach((s,i)=>{if(t>=s)n=i});const k=I(t,SA[n],.6),px=n?lerp(X(n-1),X(n),k):X(0);ln([[X(0),y],[X(5),y]],'#b9cfe4',6);ln([[X(0),y],[px,y]],GD,6);ST.forEach((s,i)=>{const on=i==n,dn=i<n;circ(X(i),y,on?19:12,on?GD:dn?GD:G2);if(on)circ(X(i),y,27+3*Math.sin(t*4),null,rgba(GD,.5),4);T(s,X(i),y+56,on?33:28,on?GD:dn?TX:G1,{w:on?700:600})})})}
// ---------- scenes
function s1(t){three(t,{walk:t<5.7});top();vign();
 TT(t,.1,'أعلى خطر في هذا المصنع؟',CX,270,80,NV,{out:2.1});
 A(1-sg(t,3.95,.2),()=>{TT(t,2.15,'ليس آلةً تعطّلت',CX,270,92,NV)});
 TT(t,4.05,'بل خطوةٌ معتادة',CX,262,84,NV,{out:5.7});TT(t,5.75,'غسل الخزانات',CX,275,122,AM,{out:7.2});TT(t,7.25,'كيف ذلك؟',CX,280,126,AM)}
function s2(t){three(t);top();vign();const P=(x,y,z)=>WD.proj({clone:()=>new WD.cam.position.constructor(x,y,z)});
 TT(t,9.15,'مصنع زبادي بجوار قرية صغيرة',CX,270,68,NV,{out:12.0});TT(t,12.1,'مياه غسلٍ محمّلة بالدهون',CX,270,76,NV,{out:14.9});TT(t,15.0,'تختلط بمجاري القرية',CX,270,80,NV,{out:16.9});TT(t,17.0,'ثم إلى محطة واحدة صغيرة',CX,270,76,NV,{out:20.95});
 // load split
 A(E(t,18.4,.4)*(1-sg(t,20.8,.2)),()=>{card(150,1290,780,190,WA);T('حمل المحطة',CX,1352,44,TX);const k=I(t,18.5,.9);rr(190,1384,700,64,20);c.fillStyle=G3;c.fill();rr(890-350*k,1384,350*k,64,[0,20,20,0]);c.fillStyle='#E0A526';c.fill();rr(190,1384,350*k,64,[20,0,0,20]);c.fillStyle='#8a7a63';c.fill();A(E(t,19,.4),()=>{T('المصنع نحو النصف',715,1428,34,TX);T('السكان نحو النصف',365,1428,34,'#fff')})});
 TT(t,21.05,'لا تحقق الحدود المطلوبة',CX,275,84,RD,{out:24.2});
 A(E(t,21.6,.4)*(1-sg(t,24.05,.2)),()=>{card(210,1240,660,230,RD);const k=I(t,21.9,1.1),v=.92*k;T('المياه الخارجة',CX,1302,44,TX);rr(260,1340,560,46,23);c.fillStyle=G3;c.fill();rr(820-560*v,1340,560*v,46,23);c.fillStyle=v>.6?RD:'#E0A526';c.fill();ln([[820-560*.6,1322],[820-560*.6,1404]],NV,8);T('الحد المطلوب',820-560*.6,1446,36,NV);if(v>.7)mark(255,1363,B(t,22.9,.4),t)});
 // question
 A(E(t,24.3,.4),()=>{const f=P(4,3,0),p=P(39,2,0);TT(t,24.45,'نوسّع المحطة؟',CX,250,92,NV,{out:26.1});TT(t,26.2,'أم نبحث عن المصدر؟',CX,255,92,AM);const a=B(t,24.8,.45),b=B(t,26.5,.45);pill(p[0],p[1]+30,'المحطة',a*(1-.12*cl(b)),NV,50);if(b>0){circ(f[0],f[1]+10,170*b+8*Math.sin(t*5),null,AM,10);pill(f[0]-10,f[1]-190,'المصدر',b,AM,50)}})}
const PT=[34.3,35.76,36.95,38.65,40.2],PN=['تخزين المواد','الإنتاج','غسل الخزانات','حجز الدهون','معالجة المياه'],PS=[1,-1,1,1,1];
function mapPins(t,o={}){WD.STAGE.forEach((v,i)=>{const p=WD.proj(v),k=B(t,PT[i],.5);if(k<=0)return;const x=p[0],y=p[1],lx=i%2?x+250:x-250;A(cl(k)*(o.a??1),()=>{ln([[x,y-60],[lx,y-60]],AM,5);pin(x,y+6,String(i+1),k,AM,.86);pill(lx,y-60,PN[i],k,i==2&&o.hot?AM:NV,o.sz||42)})})}
function s3(t){const pads=PT.map(q=>E(t,q,.5));three(t,{pads});top(1,470);
 TT(t,28.55,'منهجية هندسة الوقاية (FMEA)',CX,268,66,AM,{out:31.3});TT(t,31.4,'رسموا الطريق كلَّه',CX,262,74,NV,{out:33.2});TT(t,33.25,'في 5 مراحل',CX,268,88,AM);
 mapPins(t);}
const RP=[1,3,2,1,3];
function s4(t){const f=I(t,47.4,2),pads=[1,1,1,1,1].map((q,i)=>(1-f)*(1));three(t,{pads});top(1,470+90*f);
 A(1-sg(t,47.3,.3),()=>{let n=0;WD.STAGE.forEach((v,i)=>{const p=WD.proj(v),x=p[0],y=p[1],q=E(t,42+i*.3,.35)*(1-E(t,45.6,.3));pin(x,y+6,String(i+1),1,AM,.86);A(q,()=>{const lx=i%2?x+170:x-170;at(lx,y-50+Math.sin(t*4+i)*5,1,()=>{shade(()=>circ(0,0,46,'#fff',AM,5),6,14);T('؟',0,20,62,AM)})});for(let j=0;j<RP[i];j++){const k=B(t,45.95+n*.11,.35);n++;if(k>0){const s=i%2?1:-1;at(x+s*(125+j*82),y-52,k,()=>{shade(()=>circ(0,0,34,RD),5,12);circ(0,0,34,null,'#fff',4);T('!',0,15,46,'#fff',{ltr:1})})}}})});
 TT(t,43.9,'أين يمكن أن يقع الخلل؟',CX,268,78,NV,{out:45.85});TT(t,46.0,'10 مواضع',CX,272,104,RD,{out:47.7});
 TT(t,47.95,'عند الغسل',CX,262,66,NV,{w:600,out:49.2});TT(t,49.3,'تُصرَّف المياه',CX,268,84,NV,{out:50.6});TT(t,50.65,'ولا أحد يقيس عكارتها',CX,272,84,RD);
 A(E(t,50.7,.4),()=>{const k=B(t,50.7,.5);at(CX,1390,k,()=>{card(-250,-105,500,210,RD);circ(130,0,72,'#fff',G2,8);const n=-2.2+Math.sin(t*3)*.25;ln([[130,0],[130+Math.cos(n)*50,Math.sin(n)*50]],G2,8);const x=E(t,51.4,.35);ln([[130-62*x,-62*x],[130+62*x,62*x]],RD,14);T('العكارة',-85,-10,52,TX);T('غير مقيسة',-85,52,44,RD)})})}
function s5(t){const ag=E(t,61.2,.7);three(t,{crew:1,agree:ag});top();vign();
 TT(t,53.45,'من وضع الدرجات؟',CX,260,72,NV,{out:55.25});
 [[53.6,55.25,'المسؤول الفني عن الإنتاج',NV],[55.5,57.4,'المسؤول عن تشغيل المحطة',AM],[57.6,59.4,'باحث متخصص',WA]].forEach(([a,b,s,col],i)=>{const k=B(t,a,.45)*(1-sg(t,b-.15,.15));pill(CX,1420,s,k,col,58);if(i)TT(t,a,i==1?'من المحطة':'من فريق الدراسة',CX,265,80,col,{out:b});else{}});
 TT(t,59.6,'لا تُعتمد أي درجة',CX,262,78,NV,{out:61.2});TT(t,61.3,'حتى يتفق الثلاثة',CX,268,92,BL);
 A(E(t,61.7,.3),()=>[880,540,200].forEach((x,i)=>{const k=B(t,61.7+i*.18,.45);at(x,1400,k,()=>{shade(()=>circ(0,0,66,BL),8,18);ln([[-28,2],[-8,24],[30,-22]],'#fff',14)})}))}
function s6(t){three(t);veil(.8*E(t,63.3,.3)+.02);const m=I(t,73.35,.7);
 TT(t,63.45,'ثلاثية تحديد الخطر',CX,292,92,AM,{out:73.3});A(1-sg(t,73.1,.2),()=>TT(t,63.8,'Severity, Occurrence, Detection — S/O/D',CX,352,34,TX,{ltr:1,w:600}));
 A(E(t,64.6,.4)*(1-E(t,66.65,.3)),()=>{const k=E(t,64.8,1.3);T('الدرجة من 1 إلى 10',CX,780,66,TX);for(let i=1;i<=10;i++){const x=CX+400-(i-1)*89,on=k*10>=i-.3,h=80+i*22;rr(x-36,1120-h,72,h,14);c.fillStyle=on?(i<4?BL:i<8?'#C97700':AM):G3;c.fill();T(String(i),x,1172,40,TX,{ltr:1})}T('الأعلى أشدّ خطرًا',CX,1262,48,TX,{w:600})});
 const Q=[[66.8,'الشدة','ما حجم الضرر؟',6,AM,68.2],[68.75,'الحدوث','ما احتمال وقوعه؟',10,OC,70.3],[71.0,'الكشف','ما صعوبة اكتشافه؟',3,BL,72.6]];
 Q.forEach(([a,n,q,v,col,tv],i)=>{const k=E(t,a,.45);A(k*(1-cl(m*2)),()=>at((1-k)*240,0,1,()=>{const y=580+i*330;card(80,y-148,920,296,col);const val=v*B(t,tv,.7);gauge(250,y+16,104,Math.max(0,val),col,t);if(t>tv-.05)T(String(Math.max(0,Math.round(val))),250,y+132,52,TX,{ltr:1});ic3(i,902,y-52,.92,t,col);T(n,820,y-34,68,col,{al:'right'});T(q,950,y+68,49,TX,{al:'right',w:600})}))});
 A((1-m)*E(t,69.2,.5),()=>T('مثال: مياه الغسل دون قياس العكارة',CX,1476,40,G1,{w:600}));
 // multiply
 A(cl(m*2-1)*(1-sg(t,76.2,.25)),()=>{T('نضرب الدرجات الثلاث',CX,300,80,NV);[[AM,'الشدة',6,850],[OC,'الحدوث',10,540],[BL,'الكشف',3,230]].forEach(([col,n,v,x])=>{shade(()=>circ(x,640,104,'#fff',col,9));T(String(v),x,680,116,TX,{ltr:1});T(n,x,820,52,TX)});T('×',695,668,80,TX,{ltr:1});T('×',385,668,80,TX,{ltr:1});
  const k=I(t,74.6,1.2),n=Math.round(180*k),p=1+.16*Math.exp(-Math.max(0,t-75.8)*7)*(t>75.8?1:0);if(k>0){A(E(t,74.6,.3),()=>{at(CX,1180,p,()=>T(String(n),0,0,300,AM,{ltr:1}));T('رقم أولوية الخطر (RPN)',CX,1290,50,TX,{w:600})})}sparks(CX,1090,t,75.8,36,AM,560)});
 bars(t,76.35)}
const RP10=[['غسل: دون مراقبة',180],['محركات الصمامات',147],['مجس محطة الضخ',144],['الحمأة الزائدة',126],['غسل: فصل بالخبرة',112],['مصيدة الدهون',84],['توزيع الهواء',63],['انسكاب المواد',60],['محركات الخلاط',30],['صمامات التعبئة',24]];
function bars(t,t0){A(E(t,t0,.3),()=>{const th=t>78.65,k0=I(t,79.9,.8);if(!th)TT(t,t0+.1,'الأعلى بين العشرة',CX,300,88,AM);else{TT(t,78.75,'القاعدة بسيطة',CX,290,80,NV,{out:79.95});TT(t,80.05,'ما تجاوز 100 يُعالج أولًا',CX,295,80,AM)}
  const x0=640,wd=520,sc=wd/190;RP10.forEach(([n,v],i)=>{const y=440+i*102,k=E(t,t0+.1+i*.07,.5),hot=v>100,first=i==0;const col=th?(hot?lc(G2,AM,k0):G2):first?AM:G2;T(n,1010,y+16,35,(th?hot:first)?TX:G1,{al:'right',w:(th?hot:first)?700:600});rr(x0-v*sc*k,y-28,v*sc*k,58,14);c.fillStyle=col;c.fill();T(String(Math.round(v*k)),88,y+18,46,(th?hot:first)?AM:G1,{ltr:1})});
  if(th){const x=x0-100*sc,k=E(t,79.0,.6);ln([[x,386],[x,386+1040*k]],NV,7,{dash:[20,14]});A(k,()=>T('100',x,1478,56,NV,{ltr:1}))}})}
function lc(a,b,k){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return`rgb(${p.map((v,i)=>Math.round(lerp(v,q[i],k))).join()})`}
function s7(t){three(t);veil(.82);bars(t,70)}
function s8(t){const d=t<91.0?1:0;three(t,{gush:0,up:{s:[B(t,83.2,.5),B(t,83.75,.5)],tank:B(t,86.2,.8),lever:d?I(t,87.7,.5):1-I(t,91.0,.5),dirty:d,flow:E(t,82.95,.6)*(1-.9*Math.max(0,1-Math.abs(t-91)/.3))}});top();vign();
 const P=(x,y,z)=>WD.proj({clone:()=>new WD.cam.position.constructor(x,y,z)});
 TT(t,83.05,'جهازان يقيسان العكارة',CX,270,84,NV,{out:85.7});TT(t,85.9,'وخزان فصلٍ جديد',CX,270,92,AM,{out:87.6});TT(t,87.75,'شديدة العكارة: إلى الخزان',CX,268,78,'#8A5A00',{out:90.95});TT(t,91.1,'وغيرها يكمل طريقه',CX,270,88,WA);
 A(E(t,84.2,.4)*(1-sg(t,85.7,.2)),()=>{pill(CX,1400,'يكشفان المياه شديدة العكارة',B(t,84.2,.4),AM,50)});
 A(E(t,88.4,.4)*(1-sg(t,90.85,.2)),()=>pill(CX,1420,'خزان الفصل الجديد',B(t,88.4,.4),AM,52));A(E(t,91.6,.4),()=>pill(CX,1420,'إلى مصيدة الدهون',B(t,91.6,.4),WA,52))}
function s9(t){const bk=I(t,98.6,1.2);three(t,{after:1,beaker:t>98.5?.02+bk:0});const cd=1-sg(t,98.1,.3);veil(.72*cd*E(t,93.6,.3));top(1-.9*cd);vign();
 A(cd,()=>{TT(t,93.7,'أعادوا التقييم',CX,300,92,NV);const k=I(t,95.7,1.9),v=Math.round(lerp(180,12,k));T(String(v),CX,900,360,k>.95?BL:AM,{ltr:1});T('رقم أولوية الخطر (RPN)',CX,1010,52,TX,{w:600});rr(140,1110,800,70,35);c.fillStyle=G3;c.fill();rr(940-800*v/190,1110,800*v/190,70,35);c.fillStyle=k>.95?BL:AM;c.fill();A(E(t,97.4,.4),()=>pill(CX,1300,'من 180 إلى 12',B(t,97.4,.4),BL,70))});
 A(1-cd,()=>{TT(t,98.5,'ثم قاسوا المياه نفسها',CX,268,78,NV,{out:101.2});TT(t,101.35,'تركيز الدهون أقل',CX,250,78,NV);TT(t,103.3,'بنحو 40%',CX,372,122,BL);
  A(E(t,99.4,.4)*(1-sg(t,101.1,.2)),()=>pill(CX,1420,'عند مخرج مصيدة الدهون',B(t,99.4,.4),WA,50));
  A(E(t,101.4,.4),()=>{card(130,1160,820,370,BL);const k=I(t,102.2,1.4);[[735,1,'قبل','#E0A526'],[365,lerp(1,.605,k),'بعد',BL]].forEach(([x,v,n,col])=>{const h=230*v;rr(x-105,1450-h,210,h,[18,18,0,0]);c.fillStyle=col;c.fill();T(n,x,1505,44,TX)});A(E(t,103.4,.4),()=>T('−39.5%',365,1290,58,BL,{ltr:1}))})})}
function s10(t){const e=I(t,110.6,.5);three(t);top(1-e,620);vign();
 A(1-e,()=>{TT(t,105.75,'وفي مؤسستك؟',CX,268,96,NV,{out:107.0});TT(t,107.1,'هل تعالج المشكلة في آخر الطريق',CX,262,62,NV);TT(t,109.35,'أم من أوّله؟',CX,390,108,AM);
  const P=(x,y,z)=>WD.proj({clone:()=>new WD.cam.position.constructor(x,y,z)});pill(CX,1420,'آخر الطريق: المحطة',B(t,107.9,.4)*(1-sg(t,109.0,.2)),NV,54);pill(CX,1420,'أوّله: خطوة الغسل',B(t,109.7,.4),AM,58)});
 if(e>.01){veil(e);A(e,()=>endc(t))}}
function endc(t){const o=110.75;at(CX,215,B(t,o,.5),()=>logoCard(0,0,226));
 TT(t,o+.15,'منهجية هندسة الوقاية (FMEA)',CX,384,62,GD);
 const b=E(t,o+.3,.6);A(b,()=>at(302-(1-b)*140,722,1,()=>{const w=352,h=w*1584/993;c.save();c.shadowColor='rgba(10,30,60,.45)';c.shadowBlur=44;c.shadowOffsetY=22;c.fillStyle='#04142a';rr(-w/2,-h/2,w,h,8);c.fill();c.restore();c.save();rr(-w/2,-h/2,w,h,8);c.clip();c.imageSmoothingQuality='high';c.drawImage(book,-w/2,-h/2,w,h);const x=lerp(-w,w*1.3,I(t,o+1.6,1.4)),q=c.createLinearGradient(x-70,0,x+70,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(-w/2,-h/2,w,h);c.restore()}));
 TT(t,o+.5,'لمعلومات أكثر',752,612,58,TX,{w:600});TT(t,o+.65,'تابع صدور كتاب',752,704,58,TX,{w:600});TT(t,o+.8,'«هندسة الوقاية»',752,814,68,AM);
 TT(t,o+1,'المقال كاملًا بجداوله على',CX,1094,46,TX,{w:600});const p=B(t,o+1.1,.5);if(p>0)at(CX,1180,p*(1+.014*Math.sin(t*5)),()=>{shade(()=>{rr(-350,-56,700,112,56);c.fillStyle=AM;c.fill()},10,22);T('tamayuz10x.com/fmea',0,18,56,'#FFFFFF',{ltr:1})});
 A(E(t,o+1.3,.4),()=>{T('شاركنا رأيك في التعليقات',CX,1306,56,GD);T('هذا تحليلي الشخصي، ولا يعبّر عن رأي أي مؤسسة',CX,1380,41,TX,{w:600});T('المصدر: Carnevale Miino et al. (2026)',CX,1448,31,G1,{w:600});T('Water, Air, & Soil Pollution 237:816 · CC BY 4.0',CX,1492,28,G1,{w:600,ltr:1});T('المشاهد رسوم توضيحية وليست تصويرًا من الموقع',CX,1538,28,G1,{w:600})})}
const SC=[[s1,0,8.97],[s2,8.97,28.35],[s3,28.35,42],[s4,42,53.32],[s5,53.32,63.28],[s6,63.28,78.6],[s7,78.6,82.92],[s8,82.92,93.52],[s9,93.52,105.57],[s10,105.57,130]],HARD=new Set([2+1,6]);// no dip on continuous scenes
function dip(a){if(a>.004){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=cl(a);c.fillStyle=CH;c.fillRect(0,0,W,H);c.restore()}}
function render(t){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const F=.2;let i=SC.findIndex(s=>t>=s[1]&&t<s[2]);if(i<0)i=0;S(()=>SC[i][0](t));if(i>0&&!HARD.has(i))dip(1-(t-SC[i][1])/F);if(i<SC.length-1&&!HARD.has(i+1))dip(1-(SC[i][2]-t)/F);strip(t)}
window.DUR=118.2;
window.render2=T0=>{const L=1.2,d=T0-L;if(d<0){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const z=1+.02*T0/L;c.save();c.translate(W/2,H/2);c.scale(z,z);c.drawImage(covImg,-W/2,-H/2);c.restore();dip(1+d/.2);return}render(d);dip(1-d/.2)};
window.ready=(async()=>{for(const w of[400,600,700])for(const[s,u]of[['arabic','U+0600-06FF,U+200C-200F,U+FB50-FEFF'],['latin','U+0000-00FF,U+2010-2027,U+2212']]){const f=new FontFace('P',`url(ibm-plex-sans-arabic-${s}-${w}-normal.woff2)`,{weight:String(w),unicodeRange:u});await f.load();document.fonts.add(f)}
 const im=async s=>{const i=new Image();i.src=s;await i.decode();return i};logo=await im('logo.png');book=await im('book.png');covImg=await im('cover-final.png');for(const w of[400,600,700]){main.font=`${w} 20px P`;main.fillText('أ1x',0,0)}return true})();

