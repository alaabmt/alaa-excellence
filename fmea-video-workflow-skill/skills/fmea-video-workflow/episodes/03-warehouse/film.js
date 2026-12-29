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
const MAP=[45,47.5,1.2,2.6,0,-.2,41];
const K=[
 [0,48.2,2.4,14.6,40.6,2.4,0,53,1],[2.36,46.9,2.8,13.4,40.5,2.5,0,53],
 [2.38,11.6,2.0,3.9,10.35,1.8,.2,50,1],[5.7,11.15,1.92,3.1,10.35,1.82,.2,49],
 [5.72,1.6,1.7,-3.4,-6,1.65,-3.4,60,1],[7.1,-2.2,1.85,-3.35,-4.4,1.7,-4.9,56],[7.75,-3.6,2.12,-3.45,-4,1.58,-5,50],[9.0,-3.75,2.05,-3.75,-4,1.55,-5,47],
 [9.02,-31,17,30,-1,0,0,50,1],[13.75,-13,8.5,24,-2,1,0,52],
 [13.8,-2.2,2.0,-3.1,-4,1.62,-5,56,1],[16.75,-3.3,2.05,-2.95,-4,1.6,-5,54],
 [16.8,31.5,3.2,12.2,39.8,2,.2,54,1],[21.1,34.2,2.6,12.6,40.6,2.2,0,54],
 [21.15,6.8,2.1,13.2,6.8,1.7,4.4,48,1],[25.2,6.8,1.95,11.4,6.8,1.62,4.4,48],[31.3,6.8,1.95,10.9,6.8,1.62,4.4,48],
 [31.35,-1,2.6,13.5,-2,2,0,56,1],[35.75,.6,2.5,12.8,-1.2,2,0,56],
 [35.8,20,16,24,2,0,0,48,1],[37.7,...MAP],[45.4,...MAP],
 [45.45,.65,2.2,14.2,.65,1.75,4,49,1],[47.6,.65,2.1,13.4,.65,1.7,4,49],
 [47.65,...MAP,1],[52.8,46,48,1.2,2.6,0,-.2,41],
 [52.85,24.6,2.7,9.8,18.4,1.3,1.7,54,1],[54.3,25.2,2.7,9.8,19.6,1.3,1.7,54],[55.6,27.6,3.0,10.8,26.5,1.4,1.4,54],[58.1,28.2,3.1,11,28.6,1.5,1.2,54],
 [58.15,14.6,2.0,9.6,12.3,1.45,2.2,52,1],[62.2,14.0,1.9,8.7,12.3,1.45,2.2,52],[83.6,12.4,1.9,8.9,11.6,1.5,2,52],
 [83.65,-20,9,21,-3,1,0,52,1],[86.35,-15,6.6,16,-7,1,0,52],
 [86.4,-10.0,1.95,6.6,-13.3,1.15,2.4,50,1],[87.8,-10.4,1.85,6.0,-13.3,1.1,2.4,50],
 [87.85,.65,2.15,14.0,.65,1.72,4,49,1],[89.75,.65,2.05,13.3,.65,1.7,4,49],
 [89.8,15.2,2.1,9.6,12.1,1.4,2,52,1],[92.3,14.7,2.0,9.1,12.1,1.4,2,52],
 [92.35,26.4,3.6,15,24.6,1.5,1.4,54,1],[94.4,31.8,3.8,15.4,30.4,1.6,1,54],[100.45,31,3.4,12,32,1.5,1,54],
 [100.5,-2.6,2.05,-3.0,-4,1.62,-5,54,1],[103.4,-3.5,2.08,-3.4,-4,1.58,-5,50],
 [103.45,.65,2.15,14.0,.65,1.72,4,49,1],[105.7,.65,2.05,13.3,.65,1.7,4,49],
 [105.75,25,20,24,4,0,0,46,1],[107.2,...MAP],[121,...MAP]];
function campos(t){let i=K.length-1;while(i>0&&t<K[i][0])i--;const a=K[i],b=K[i+1];if(!b||b[8])return a.slice(1,8);const n=K[i+2],p=K[i-1];const u=cl((t-a[0])/(b[0]-a[0])),k=.35*u+.65*u*u*(3-2*u);return[1,2,3,4,5,6,7].map(j=>lerp(a[j],b[j],k))}
const cam3=[[2.38,9.0],[13.8,16.78],[21.13,35.78],[45.43,47.63],[58.13,83.63],[86.38,92.33],[100.48,105.73]];
const inside=t=>cam3.some(([a,b])=>t>=a&&t<b);
function three(t,o={}){WD.frame(t,campos(t),{inside:inside(t),shake:1,...o});c.drawImage(WD.R.domElement,0,0,W,H)}
function top(a=1,h=560){A(a,()=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,rgba(CH,.97));g.addColorStop(.62,rgba(CH,.9));g.addColorStop(1,rgba(CH,0));c.fillStyle=g;c.fillRect(0,0,W,h)})}
function veil(a){A(a,()=>{c.fillStyle=CH;c.fillRect(0,0,W,H)})}
function vign(){const v=c.createRadialGradient(W/2,H*.5,700,W/2,H*.5,1250);v.addColorStop(0,'rgba(11,47,92,0)');v.addColorStop(1,'rgba(11,47,92,.16)');c.fillStyle=v;c.fillRect(0,0,W,H)}
function pill(x,y,s,k,col=NV,sz=42,o={}){if(k<=0)return;c.font=`700 ${sz}px P`;const w=c.measureText(s).width+sz*1.5,h=sz*1.75;at(x,y,k,()=>{shade(()=>{rr(-w/2,-h/2,w,h,h/2);c.fillStyle=o.bg||'#fff';c.fill()},8,20,.7);c.strokeStyle=col;c.lineWidth=4;c.stroke();T(s,0,sz*.36,sz,o.fg||col)})}
function pin(x,y,n,k,col=AM,s=1){if(k<=0)return;at(x,y,k*s,()=>{shade(()=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-14,-34,-52,-48,-52,-94);c.arc(0,-94,52,Math.PI,0);c.bezierCurveTo(52,-48,14,-34,0,0);c.fillStyle=col;c.fill()},8,18,.8);circ(0,-94,38,'#fff');T(n,0,-76,50,col,{ltr:1})})}
function card(x,y,w,h,col){shade(()=>{rr(x,y,w,h,42);c.fillStyle='rgba(255,255,255,.96)';c.fill()},14,30,.8);if(col){c.strokeStyle=rgba(col,.75);c.lineWidth=4;c.stroke()}}

const ST=['الهدف','العملية','أوجه الفشل','الدرجات','الأولويات','الإجراءات','النتيجة'],SA=[31.4,35.8,44.2,58.15,75.9,83.65,92.35];
function strip(t){const a=E(t,31.5,.6)*(1-E(t,100.2,.25));A(a,()=>{const X=i=>980-i*147,y=88;let n=0;SA.forEach((s,i)=>{if(t>=s)n=i});const k=I(t,SA[n],.6),px=n?lerp(X(n-1),X(n),k):X(0);ln([[X(0),y],[X(6),y]],'#b9cfe4',6);ln([[X(0),y],[px,y]],GD,6);ST.forEach((s,i)=>{const on=i==n,dn=i<n;circ(X(i),y,on?19:12,on||dn?GD:G2);if(on)circ(X(i),y,27+3*Math.sin(t*4),null,rgba(GD,.5),4);T(s,X(i),y+54,on?30:26,on?GD:dn?TX:G1,{w:on?700:600})})})}
const chk=(x,y,r,k,col=BL)=>{if(k>0)at(x,y,k,()=>{shade(()=>circ(0,0,r,col),6,14);ln([[-r*.42,r*.03],[-r*.12,r*.36],[r*.45,-r*.33]],'#fff',r*.21)})};
const cross=(x,y,r,k,col=RD)=>{if(k>0)at(x,y,k,()=>{shade(()=>circ(0,0,r,col),6,14);ln([[-r*.35,-r*.35],[r*.35,r*.35]],'#fff',r*.21);ln([[r*.35,-r*.35],[-r*.35,r*.35]],'#fff',r*.21)})};
function crate(x,y,s,col='#c99a63'){at(x,y,s,()=>{shade(()=>{rr(-44,-40,88,80,8);c.fillStyle=col;c.fill()},5,10);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(-9,-40,18,80)})}
// ---------- scenes
function s1(t){three(t,{walk:t>5.7&&t<7.5});top();vign();
 TT(t,.1,'تخيّل...',CX,262,84,NV,{out:.95});TT(t,1.0,'آلةٌ متوقفة',CX,275,122,RD,{out:2.25});
 TT(t,2.5,'والنظام يقول:',CX,250,76,NV,{out:5.65});TT(t,4.0,'القطعة موجودة',CX,372,104,BL,{out:5.65});
 TT(t,5.8,'تذهب إلى الرفّ...',CX,268,84,NV,{out:7.55});TT(t,7.65,'فتجده فارغًا!',CX,280,128,RD);if(t>7.7){const p=WD.P3(-4,1.58,-4.95),k=B(t,7.8,.5);circ(p[0],p[1],255*k+8*Math.sin(t*6),null,AM,12)}}
function s2(t){three(t);top();vign();
 TT(t,9.2,'مستودعٌ حقيقي لقطع الغيار',CX,268,78,NV,{out:11.85});TT(t,11.95,'يخدم قطاع التعدين',CX,268,90,AM,{out:13.6});
 A(E(t,13.85,.3)*(1-sg(t,16.6,.15)),()=>{TT(t,13.85,'ما على الرفّ',CX,250,84,NV);TT(t,15.2,'لا يطابق السجلّ',CX,372,100,RD);
  card(90,1130,900,400,NV);const k=t-13.9;[['السجلّ',765,4,NV],['الرفّ',315,3,AM]].forEach(([n,x,q,col],j)=>{T(n,x,1210,60,col);for(let i=0;i<4;i++){const X=x+63-(i%2)*126,Y=1300+Math.floor(i/2)*118,b=B(k,.15+j*.35+i*.12,.35);if(i<q)crate(X,Y,1.05*b);else if(b>0)at(X,Y,b,()=>{c.strokeStyle=RD;c.lineWidth=6;c.setLineDash([14,10]);rr(-46,-42,92,84,8);c.stroke();c.setLineDash([]);T('؟',0,24,62,RD)})}});at(CX,1355,B(t,15.3,.45),()=>{circ(0,0,62,RD);T('≠',0,26,82,'#fff',{ltr:1})})});
 if(t>16.8){TT(t,16.9,'والنتيجة؟',CX,265,92,NV);[[17.45,'ارتبكت الصيانة',NV],[18.2,'وارتبك الإنتاج',NV],[19.15,'وزادت الكلفة',RD]].forEach(([a,s,col],i)=>pill(CX,1215+i*135,s,B(t,a,.45),col,60,i==2?{bg:RD,fg:'#fff'}:{}))}}
function s3(t){three(t,{rs:1});top();vign();
 TT(t,21.3,'من درس الحالة؟',CX,262,82,NV,{out:23.55});TT(t,23.65,'جامعة في إندونيسيا',CX,268,88,AM,{out:25.2});TT(t,25.35,'منهجية هندسة الوقاية',CX,250,86,AM);A(E(t,25.6,.4),()=>T('FMEA',CX,350,76,AM,{ltr:1}));
 A(1-sg(t,25.15,.2),()=>{pill(CX,1400,'3 باحثين',B(t,22.3,.45),NV,66)});
 A(E(t,24.0,.4)*(1-sg(t,27.4,.2)),()=>{if(t>25.2||t>24){const y=1530;pill(CX,y,'دراسة منشورة عام 2025',B(t,24.1,.4),WA,44)}});
 [[27.75,'1','نكشف مواضع الخلل',NV],[29.45,'2','ونبدأ بالأخطر',AM]].forEach(([a,n,s,col],i)=>{const k=B(t,a,.5);if(k>0)at(CX,1290+i*165,k,()=>{card(-430,-70,860,140,col);circ(350,0,44,col);T(n,350,19,54,'#fff',{ltr:1});T(s,275,23,64,TX,{al:'right'})})})}
function s4(t){three(t);veil(.66*E(t,31.35,.3));TT(t,31.6,'البداية: هدفٌ واضح',CX,300,92,NV);
 A(E(t,32.1,.4),()=>{card(90,470,900,900,NV);T('الفرق بين السجلّ والرفوف',CX,575,62,TX);
  const k=I(t,33.3,1.4),y0=700;T('في 2024',800,y0+75,50,G1,{w:600});T('0.94%',300,y0+88,120,RD,{ltr:1});rr(150,y0+130,780,54,27);c.fillStyle=G3;c.fill();rr(930-780*E(t,32.4,.8),y0+130,780*E(t,32.4,.8),54,27);c.fillStyle=RD;c.fill();
  A(E(t,33.2,.4),()=>{T('الهدف',820,y0+355,74,BL);T('0.5%',320,y0+365,168,BL,{ltr:1});rr(150,y0+430,780,54,27);c.fillStyle=G3;c.fill();const w=780*lerp(1,.532,k);rr(930-w,y0+430,w,54,27);c.fillStyle=BL;c.fill()});A(E(t,34.4,.4),()=>T('أي نصفٌ بالمئة',CX,y0+585,56,TX,{w:600}))})}
const PT=[37.95,39.0,40.1,41.62,42.75],PN=['الاستلام','التخزين','تجهيز الطلب','الصرف','التسليم'],PS=[1,-1,1,-1,1];
function pins(t,o={}){WD.STAGE.forEach((v,i)=>{const p=WD.proj(v),k=o.all?1:B(t,PT[i],.5);if(k<=0)return;const x=p[0],y=p[1],s=i%2?1:-1,lx=x+s*255,hot=o.hot===i;ln([[x,y-60],[lx,y-60]],hot?RD:AM,5);pin(x,y+6,String(i+1),k,hot?RD:AM,.82);pill(lx,y-60,PN[i],k,hot?RD:NV,44,hot?{bg:RD,fg:'#fff'}:{})})}
function s5(t){let tok=0;for(let i=0;i<5;i++)tok+=I(t,PT[i]-.55,.75);three(t,{pads:PT.map(q=>E(t,q,.5)),tok:t>37.2&&t<43.9?tok:null});top(1,470);
 TT(t,36.0,'رحلة القطعة',CX,265,100,AM,{out:37.8});TT(t,37.9,'5 مراحل',CX,268,96,NV);pins(t)}
function s6(t){
 if(t<45.43){three(t,{pads:[1,1,1,1,1]});top(1,470);TT(t,44.35,'في كل مرحلة',CX,268,92,NV);pins(t,{all:1});return}
 if(t<47.63){three(t,{team:1});top();vign();TT(t,45.55,'سألوا العاملين أنفسهم',CX,268,86,AM);pill(CX,1440,'جميع العاملين في المستودع',B(t,46.1,.45),NV,52);return}
 if(t<52.83){three(t,{pads:[1,1,1,1,1]});top(1,470);const v=E(t,50.22,.35);
  A(1-v,()=>{WD.STAGE.forEach((q,i)=>{const p=WD.proj(q);pin(p[0],p[1]+6,String(i+1),1,AM,.82);const k=B(t,48.1+i*.16,.4),s=i%2?1:-1;at(p[0]+s*185,p[1]-52,k*(1+.05*Math.sin(t*5+i)),()=>{shade(()=>circ(0,0,54,RD),5,12);T('؟',0,24,74,'#fff')})});});
  A(1-v,()=>{TT(t,47.7,'أوجه الفشل',CX,262,100,RD,{out:48.05});TT(t,48.1,'أين يقع الخلل؟',CX,262,92,NV,{out:49.45});TT(t,49.5,'ولماذا؟',CX,268,116,AM,{out:50.22})});
  veil(.86*v);A(v,()=>{const n=Math.round(25*sg(t,50.4,1.5));T(String(n),CX,470,250,RD,{ltr:1});TT(t,50.9,'سببًا للخلل',CX,590,84,NV);for(let i=0;i<25;i++)mark(860-(i%5)*160,760+Math.floor(i/5)*150,sg(t,50.4+i*.06,.35),0)});return}
 const vk=I(t,54.25,3.4);three(t,{pick:t<54.3?sg(t,52.85,1.45):0,van:vk});top();vign();
 TT(t,52.95,'مثال من مرحلة التسليم',CX,262,72,NV,{out:53.75});TT(t,53.8,'القطعة تخرج',CX,268,108,NV,{out:54.95});TT(t,55.05,'ولا تطبيق يؤكّد',CX,250,92,RD);TT(t,56.6,'أنها وصلت',CX,372,100,RD);
 A(E(t,55.2,.4),()=>{const k=B(t,55.2,.5);at(CX,1350,k,()=>{shade(()=>{rr(-330,-170,660,340,46);c.fillStyle='#16202E';c.fill()},14,30,.8);rr(-308,-148,616,296,30);c.fillStyle='#fff';c.fill();T('تأكيد التسليم',0,-66,62,TX);c.strokeStyle=RD;c.lineWidth=7;c.setLineDash([18,13]);c.lineDashOffset=-t*30;rr(-240,-20,480,130,26);c.stroke();c.setLineDash([]);T('غير موجود',0,68,66,RD)})})}
function s7(t){three(t,{ob:1});const v=E(t,61.2,.35);top(1-v);vign();TT(t,58.35,'باحثٌ يراقب العمل',CX,268,90,NV,{out:61.0});veil(.84*v);if(t<61.1)return;const m=I(t,71.15,.7);
 TT(t,61.25,'ثلاثية تحديد الخطر',CX,292,92,AM,{out:71.1});A(1-sg(t,70.9,.2),()=>TT(t,61.6,'Severity, Occurrence, Detection — S/O/D',CX,352,34,TX,{ltr:1,w:600}));
 A(E(t,62.1,.35)*(1-E(t,64.4,.3)),()=>{const k=E(t,62.3,1.1);T('الدرجة من 1 إلى 10',CX,780,66,TX);for(let i=1;i<=10;i++){const x=CX+400-(i-1)*89,on=k*10>=i-.3,h=80+i*22;rr(x-36,1120-h,72,h,14);c.fillStyle=on?(i<4?BL:i<8?'#C97700':AM):G3;c.fill();T(String(i),x,1172,40,TX,{ltr:1})}T('الأعلى أشدّ خطرًا',CX,1262,48,TX,{w:600})});
 const Q=[[64.9,'الشدة','ما حجم الضرر؟',8,AM,66.2],[67.0,'الحدوث','ما احتمال وقوعه؟',6,OC,68.25],[68.95,'الكشف','ما صعوبة اكتشافه؟',8,BL,70.3]];
 Q.forEach(([a,n,q,v,col,tv],i)=>{const k=E(t,a,.45);A(k*(1-cl(m*2)),()=>at((1-k)*240,0,1,()=>{const y=580+i*330;card(80,y-148,920,296,col);const val=v*E(t,tv,.5);gauge(250,y+16,104,Math.max(0,val),col,t);if(t>tv-.05)T(String(Math.max(0,Math.round(val))),250,y+132,52,TX,{ltr:1});ic3(i,902,y-52,.92,t,col);T(n,820,y-34,68,col,{al:'right'});T(q,950,y+68,49,TX,{al:'right',w:600})}))});
 A((1-m)*E(t,64.9,.5),()=>T('مثال: لا تطبيق يؤكّد التسليم',CX,1476,44,G1,{w:600}));
 A(cl(m*2-1),()=>{T('نضرب الدرجات الثلاث',CX,300,80,NV);[[AM,'الشدة',8,850],[OC,'الحدوث',6,540],[BL,'الكشف',8,230]].forEach(([col,n,v,x])=>{shade(()=>circ(x,640,104,'#fff',col,9));T(String(v),x,680,116,TX,{ltr:1});T(n,x,820,52,TX)});T('×',695,668,80,TX,{ltr:1});T('×',385,668,80,TX,{ltr:1});
  const k=I(t,72.3,1.2),n=Math.round(384*k),p=1+.16*Math.exp(-Math.max(0,t-73.5)*7)*(t>73.5?1:0);if(k>0){A(E(t,72.3,.3),()=>{at(CX,1180,p,()=>T(String(n),0,0,300,AM,{ltr:1}));T('رقم أولوية الخطر (RPN)',CX,1290,50,TX,{w:600})})}sparks(CX,1090,t,73.5,36,AM,560)})}
const BR=[['الاستلام',2368],['التسليم',1912],['الصرف',1437],['التخزين',1052],['تجهيز الطلب',768]];
function s8(t){three(t,{ob:1});veil(.86);TT(t,76.05,'مجموع أرقام كل مرحلة',CX,300,84,NV,{out:78.05});TT(t,78.15,'من أين نبدأ؟',CX,300,104,AM);
 BR.forEach(([n,v],i)=>{const y=480+i*190,k=E(t,76.3+i*.16,.7),h=i==0?I(t,80.1,.5):i==1?I(t,81.95,.5):0,col=i<2?lc(G2,i?'#E07A1F':AM,h):G2,w=640*v/2368*k;card(60,y-78,960,160,h>.5?AM:null);T(n,985,y-14,52,h>.5?TX:G1,{al:'right'});rr(985-w,y+12,w,44,14);c.fillStyle=col;c.fill();T(String(Math.round(v*k)),200,y+24,70,h>.5?AM:G1,{ltr:1});if(h>0&&i<2)at(100,y,B(t,i?81.95:80.1,.45),()=>{});});
 A(E(t,82.3,.4),()=>T('الأعلى مجموعًا',CX,1480,62,AM))}
function s9(t){
 if(t<86.38){three(t);top();vign();const k=B(t,84.3,.5);TT(t,83.75,'والحلّ؟',CX,265,104,NV,{out:84.3});A(E(t,84.3,.3),()=>at(CX,275,k,()=>T('9 إجراءات',0,0,124,BL)));A(E(t,84.6,.3),()=>{for(let i=0;i<9;i++)chk(860-(i%5)*160-(i>4?80:0),1300+Math.floor(i/5)*150,54,B(t,84.6+i*.12,.35))});return}
 if(t<87.83){three(t,{scan:1});top();vign();TT(t,86.5,'مسح رمز القطعة',CX,268,96,BL);pill(CX,1440,'بجهاز محمول',B(t,86.9,.4),NV,56);return}
 if(t<89.78){three(t,{team:1});top();vign();TT(t,87.95,'اجتماع يومي قصير',CX,268,96,BL);pill(CX,1440,'بين الفرق',B(t,88.5,.4),NV,56);return}
 three(t,{ob:1});top();vign();TT(t,89.9,'موافقة من مستويين',CX,268,92,BL);[['المستوى الأول',90.5],['المستوى الثاني',91.2]].forEach(([s,a],i)=>{const k=B(t,a,.45);if(k>0)at(CX,1290+i*165,k,()=>{card(-380,-70,760,140,BL);T(s,190,22,62,TX,{al:'right'});chk(290,0,46,1)})})}
const MO=[['يناير',0],['فبراير',0],['مارس',95],['أبريل',98],['مايو',100]];
function s10(t){const vk=.35+.5*I(t,92.4,3);three(t,{van:vk});const v=E(t,94.25,.35);top(1-v);vign();TT(t,92.6,'وأخيرًا: القياس',CX,268,98,NV,{out:94.2});veil(.86*v);A(v,()=>{TT(t,94.35,'التسليم المؤكَّد',CX,300,96,NV);
  card(60,420,960,960,null);MO.forEach(([n,q],i)=>{const x=900-i*180,a=[94.6,95.3,96.6,97.1,97.85][i],k=I(t,a,.7),h=640*q/100*k,last=i==4;A(E(t,a,.3),()=>{rr(x-62,1240-h-8,124,h+8,14);c.fillStyle=q==0?RD:last?BL:'#5FA9A1';c.fill();A(q?E(t,a+.45,.25):1,()=>T(q+'%',x,1240-h-34,last?62:50,q==0?RD:last?BL:TX,{ltr:1}))});T(n,x,1318,46,TX,{w:last||i==0?700:600})});ln([[110,1244],[970,1244]],G2,5);sparks(180,620,t,98.6,40,BL,560);
  A(E(t,98.5,.4),()=>pill(CX,1475,'من صفر إلى 100%',B(t,98.5,.45),BL,64,{bg:BL,fg:'#fff'}))})}
function s11(t){const e=I(t,108.3,.45);
 if(t<103.43){three(t);top();vign();TT(t,100.7,'وأنت؟',CX,262,116,AM,{out:101.5});TT(t,101.6,'حين لا يطابق السجلّ الواقع',CX,268,74,NV)}
 else if(t<105.73){three(t,{team:1});top();vign();TT(t,103.55,'هل تبحث عن',CX,245,76,NV);TT(t,104.35,'الشخص الذي أخطأ؟',CX,372,100,NV)}
 else{three(t,{pads:[1,1,1,1,1],padc:[,,,,'#C2410C']});top(1-e,560);A(1-e,()=>{TT(t,105.85,'أم عن',CX,205,70,NV);TT(t,106.15,'الخطوة التي تعطّلت؟',CX,312,100,AM);if(t>107.0)A(E(t,107,.3),()=>pins(t,{all:1,hot:4}))});if(e>.01){veil(e);A(e,()=>endc(t))}}}
function lc(a,b,k){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return`rgb(${p.map((v,i)=>Math.round(lerp(v,q[i],k))).join()})`}
function endc(t){const o=108.55;at(CX,215,B(t,o,.5),()=>logoCard(0,0,226));
 TT(t,o+.15,'منهجية هندسة الوقاية (FMEA)',CX,384,62,GD);
 const b=E(t,o+.3,.6);A(b,()=>at(302-(1-b)*140,722,1,()=>{const w=352,h=w*1584/993;c.save();c.shadowColor='rgba(10,30,60,.45)';c.shadowBlur=44;c.shadowOffsetY=22;c.fillStyle='#04142a';rr(-w/2,-h/2,w,h,8);c.fill();c.restore();c.save();rr(-w/2,-h/2,w,h,8);c.clip();c.imageSmoothingQuality='high';c.drawImage(book,-w/2,-h/2,w,h);const x=lerp(-w,w*1.3,I(t,o+1.6,1.4)),q=c.createLinearGradient(x-70,0,x+70,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(-w/2,-h/2,w,h);c.restore()}));
 TT(t,o+.5,'لمعلومات أكثر',752,612,58,TX,{w:600});TT(t,o+.65,'تابع صدور كتاب',752,704,58,TX,{w:600});TT(t,o+.8,'«هندسة الوقاية»',752,814,68,AM);
 TT(t,o+1,'المقال كاملًا بجداوله على',CX,1094,46,TX,{w:600});const p=B(t,o+1.1,.5);if(p>0)at(CX,1180,p*(1+.014*Math.sin(t*5)),()=>{shade(()=>{rr(-350,-56,700,112,56);c.fillStyle=AM;c.fill()},10,22);T('tamayuz10x.com/fmea',0,18,56,'#FFFFFF',{ltr:1})});
 A(E(t,o+1.3,.4),()=>{T('شاركنا رأيك في التعليقات',CX,1306,56,GD);T('هذا تحليلي الشخصي، ولا يعبّر عن رأي أي مؤسسة',CX,1380,41,TX,{w:600});T('المصدر: Ferdira, Santoso, Baskoro (2025)',CX,1448,31,G1,{w:600});T('Integrasi 10(2):127–139 · CC BY-SA 4.0',CX,1492,28,G1,{w:600,ltr:1});T('المشاهد رسوم توضيحية وليست تصويرًا من الموقع',CX,1538,28,G1,{w:600})})}
const SC=[[s1,0,9.01],[s2,9.01,21.13],[s3,21.13,31.33],[s4,31.33,35.78],[s5,35.78,44.2],[s6,44.2,58.13],[s7,58.13,75.85],[s8,75.85,83.63],[s9,83.63,92.33],[s10,92.33,100.48],[s11,100.48,130]],HARD=new Set([5,7]);
function dip(a){if(a>.004){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=cl(a);c.fillStyle=CH;c.fillRect(0,0,W,H);c.restore()}}
function render(t){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const F=.2;let i=SC.findIndex(s=>t>=s[1]&&t<s[2]);if(i<0)i=0;S(()=>SC[i][0](t));if(i>0&&!HARD.has(i))dip(1-(t-SC[i][1])/F);if(i<SC.length-1&&!HARD.has(i+1))dip(1-(SC[i][2]-t)/F);strip(t)}
window.DUR=118.4;
window.render2=T0=>{const L=1.2,d=T0-L;if(d<0){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const z=1+.02*T0/L;c.save();c.translate(W/2,H/2);c.scale(z,z);c.drawImage(covImg,-W/2,-H/2);c.restore();dip(1+d/.2);return}render(d);dip(1-d/.2)};
window.ready=(async()=>{for(const w of[400,600,700])for(const[s,u]of[['arabic','U+0600-06FF,U+200C-200F,U+FB50-FEFF'],['latin','U+0000-00FF,U+2010-2027,U+2212']]){const f=new FontFace('P',`url(ibm-plex-sans-arabic-${s}-${w}-normal.woff2)`,{weight:String(w),unicodeRange:u});await f.load();document.fonts.add(f)}
 const im=async s=>{const i=new Image();i.src=s;await i.decode();return i};logo=await im('logo.png');book=await im('book.png');covImg=await im('cover-final.png');for(const w of[400,600,700]){main.font=`${w} 20px P`;main.fillText('أ1x',0,0)}WD.paint();return true})();

