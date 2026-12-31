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
const MAP=[45,47.5,-1.2,.4,0,-1.2,33];
const K=[
 [0,1.5,2.75,11.0,0,1.62,4.2,46,1],[2.7,.15,2.15,8.7,0,1.45,4.3,46],[3.55,0,2.1,8.45,0,1.42,4.3,46],[5.5,0,2.05,8.2,0,1.4,4.3,46],
 [5.52,-.8,2.2,13.2,0,1.75,4,46,1],[8.5,.5,2.1,12.2,0,1.75,4,46],[11.6,.9,2.1,12,0,1.75,4,46],
 [11.62,-31,17,27,-4,0,-1,50,1],[13.55,-22,10,22,-4,1,-1,50],
 [13.57,-1.5,2.5,9.4,.05,1.55,4.6,48,1],[15.5,1.3,2.25,8.9,.05,1.5,4.6,48],
 [15.52,0,3.1,12.0,0,.85,4.4,46,1],[19.85,0,2.95,11.3,0,.8,4.4,46],
 [19.87,-3.2,3.6,4.9,-4.9,1.3,-1.6,54,1],[24,-4.3,2.9,3.1,-5,1.15,-1.6,54],
 [24.02,-.7,2.2,13,0,1.75,4,46,1],[28.05,.5,2.1,12.2,0,1.75,4,46],
 [28.07,-13,3.4,8,-9,1.2,-1.5,54,1],[35.7,-3,3.2,8,1,1.2,-1.5,54],
 [35.72,-20,18,26,-3,0,-1,48,1],[37.4,...MAP],[44.45,...MAP],[46.1,-3.3,4.4,3.6,-5,1.1,-1.6,54],[59,-4.4,3.6,3.0,-5,1.15,-1.6,54],
 [59.02,0,2.9,10.6,0,1.3,4.3,46,1],[67.9,0,2.6,9.8,0,1.3,4.3,46],
 [74.5,0,2.3,9.6,0,1.45,4.3,46,1],[77.4,0,2.2,9.2,0,1.45,4.3,46],
 [77.42,-.6,2.2,13.2,.3,1.7,4.2,46,1],[79.1,.3,2.1,12.6,.3,1.7,4.2,46],
 [79.12,-12.2,2.9,5.2,-14,.95,-1.2,54,1],[81.35,-13.2,2.5,4.4,-14,.95,-1.2,54],
 [81.37,-3.4,3.7,4.6,-5,1.2,-1.6,54,1],[84.25,-4.4,3.0,3.2,-5,1.15,-1.6,54],
 [84.27,1.2,2.6,10.4,0,1.55,4.3,46,1],[87.45,0,2.15,8.9,0,1.45,4.3,46],
 [94.6,-.9,2.2,13.2,0,1.75,4,46,1],[96.5,.2,2.1,12.4,0,1.75,4,46],[109,.4,2.1,12.2,0,1.75,4,46],
 [109.05,...MAP,1],[121,...MAP]];
function campos(t){let i=K.length-1;while(i>0&&t<K[i][0])i--;const a=K[i],b=K[i+1];if(!b||b[8])return a.slice(1,8);const u=cl((t-a[0])/(b[0]-a[0])),k=.35*u+.65*u*u*(3-2*u);return[1,2,3,4,5,6,7].map(j=>lerp(a[j],b[j],k))}
const out3=[[11.61,13.56],[35.71,45.55],[109.04,130]];const inside=t=>!out3.some(([a,b])=>t>=a&&t<b);
function three(t,o={}){WD.frame(t,campos(t),{inside:inside(t),shake:1,...o});c.drawImage(WD.R.domElement,0,0,W,H)}
function two(t,o){WD.stage2(t,o);c.drawImage(WD.R.domElement,0,0,W,H)}
function top(a=1,h=560){A(a,()=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,rgba(CH,.97));g.addColorStop(.62,rgba(CH,.9));g.addColorStop(1,rgba(CH,0));c.fillStyle=g;c.fillRect(0,0,W,h)})}
function veil(a){A(a,()=>{c.fillStyle=CH;c.fillRect(0,0,W,H)})}
function vign(){const v=c.createRadialGradient(W/2,H*.5,700,W/2,H*.5,1250);v.addColorStop(0,'rgba(11,47,92,0)');v.addColorStop(1,'rgba(11,47,92,.16)');c.fillStyle=v;c.fillRect(0,0,W,H)}
function pill(x,y,s,k,col=NV,sz=42,o={}){if(k<=0)return;c.font=`700 ${sz}px P`;const w=c.measureText(s).width+sz*1.5,h=sz*1.75;at(x,y,k,()=>{shade(()=>{rr(-w/2,-h/2,w,h,h/2);c.fillStyle=o.bg||'#fff';c.fill()},8,20,.7);c.strokeStyle=col;c.lineWidth=4;c.stroke();T(s,0,sz*.36,sz,o.fg||col)})}
function pin(x,y,n,k,col=AM,s=1){if(k<=0)return;at(x,y,k*s,()=>{shade(()=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-14,-34,-52,-48,-52,-94);c.arc(0,-94,52,Math.PI,0);c.bezierCurveTo(52,-48,14,-34,0,0);c.fillStyle=col;c.fill()},8,18,.8);circ(0,-94,38,'#fff');T(n,0,-76,50,col,{ltr:1})})}
function card(x,y,w,h,col){shade(()=>{rr(x,y,w,h,42);c.fillStyle='rgba(255,255,255,.96)';c.fill()},14,30,.8);if(col){c.strokeStyle=rgba(col,.75);c.lineWidth=4;c.stroke()}}
const ST=['العملية','أوجه الفشل','الدرجات','الأولوية','الإجراءات','النتيجة','التطبيق'],SA=[35.8,44.4,59.0,71.85,74.5,84.25,94.6];
function strip(t){const a=E(t,35.9,.6)*(1-E(t,108.7,.25));A(a,()=>{const X=i=>980-i*147,y=88;let n=0;SA.forEach((s,i)=>{if(t>=s)n=i});const k=I(t,SA[n],.6),px=n?lerp(X(n-1),X(n),k):X(0);ln([[X(0),y],[X(6),y]],'#b9cfe4',6);ln([[X(0),y],[px,y]],GD,6);ST.forEach((s,i)=>{const on=i==n,dn=i<n;circ(X(i),y,on?19:12,on||dn?GD:G2);if(on)circ(X(i),y,27+3*Math.sin(t*4),null,rgba(GD,.5),4);T(s,X(i),y+54,on?30:26,on?GD:dn?TX:G1,{w:on?700:600})})})}
const chk=(x,y,r,k,col=BL)=>{if(k>0)at(x,y,k,()=>{shade(()=>circ(0,0,r,col),6,14);ln([[-r*.42,r*.03],[-r*.12,r*.36],[r*.45,-r*.33]],'#fff',r*.21)})};
const cross=(x,y,r,k,col=RD)=>{if(k>0)at(x,y,k,()=>{shade(()=>circ(0,0,r,col),6,14);ln([[-r*.35,-r*.35],[r*.35,r*.35]],'#fff',r*.21);ln([[r*.35,-r*.35],[-r*.35,r*.35]],'#fff',r*.21)})};
// ---------- special effects
function flash(t,t0,col,a=.5,d=.35){if(t>=t0&&t<t0+d)A(a*Math.pow(1-(t-t0)/d,2),()=>{c.fillStyle=col;c.fillRect(0,0,W,H)})}
function stamp(x,y,r,t,t0,ok){if(t<t0)return;const k=cl((t-t0)/.16),s=lerp(3.4,1,eo(k)),w=t-t0-.16;A(k,()=>at(x,y,s*(w>0?1+.10*Math.exp(-w*9)*Math.sin(w*34):1),()=>{(ok?chk:cross)(0,0,r,1);circ(0,0,r+16,null,ok?BL:RD,9)},-.14));if(w>0&&w<.7){const q=w/.7;circ(x,y,r+16+eo(q)*230,null,rgba(ok?BL:RD,.65*(1-q)),16*(1-q)+1);for(let i=0;i<18;i++){const a=i/18*TAU+t0,d=r+40+eo(q)*(170+90*rnd(i+t0));circ(x+Math.cos(a)*d,y+Math.sin(a)*d+120*q*q,(1-q)*13,rgba(ok?BL:AM,1-q))}}}
const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;const tg=tmp.getContext('2d');
function grab(){tg.setTransform(1,0,0,1,0,0);tg.globalAlpha=1;tg.globalCompositeOperation='source-over';tg.drawImage(main.canvas,0,0)}
function rewind(t,a,b){if(t<a||t>b)return;const k=Math.sin(Math.PI*(t-a)/(b-a)),f=Math.floor(t*30);grab();c.save();c.setTransform(1,0,0,1,0,0);for(let y=0;y<H;y+=40){const o=Math.sin(y*.013+t*40)*46*k+(rnd(f*31+y)-.5)*90*k;c.drawImage(tmp,0,y,W,40,o,y,W,40)}c.globalAlpha=.32*k;c.globalCompositeOperation='multiply';c.fillStyle='#8fb7ff';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';for(let i=0;i<4;i++){const y=((i*.27+t*2.1)%1)*H;c.globalAlpha=.55*k;c.fillStyle='#fff';c.fillRect(0,y,W,10+22*rnd(f+i))}c.globalAlpha=k;for(const x of[0,150]){c.beginPath();c.moveTo(CX+75-x+75,860);c.lineTo(CX-75-x+75,960);c.lineTo(CX+75-x+75,1060);c.closePath();c.fillStyle='#fff';c.fill();c.strokeStyle=NV;c.lineWidth=8;c.lineJoin='round';c.stroke()}c.restore()}
function split(k){if(k<=.01)return;grab();c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=.35*k;c.drawImage(tmp,-26*k,0);c.drawImage(tmp,26*k,0);c.restore()}
function speed(t,a,b,x=CX,y=H*.52){if(t<a||t>b)return;const k=Math.sin(Math.PI*(t-a)/(b-a)),f=Math.floor(t*30);c.save();c.lineCap='round';for(let i=0;i<60;i++){const g=rnd(i*3+f)*TAU,r0=lerp(980,420,k)+rnd(i+f)*260,l=180+rnd(i*7+f)*420;c.strokeStyle=rgba('#FFFFFF',.75*k*rnd(i+3));c.lineWidth=2+rnd(i*5)*7;c.beginPath();c.moveTo(x+Math.cos(g)*r0,y+Math.sin(g)*r0*1.35);c.lineTo(x+Math.cos(g)*(r0+l),y+Math.sin(g)*(r0+l)*1.35);c.stroke()}c.restore()}
function confetti(t,t0){const d=t-t0;if(d<0||d>2.2)return;for(let i=0;i<90;i++){const s=i%2?1:-1,x=(s>0?-20:W+20)+s*(rnd(i)*760+120)*eo(cl(d/1.1)),y=1250-(500+rnd(i*3)*620)*eo(cl(d/.8))+900*Math.max(0,d-.45)*Math.max(0,d-.45);at(x,y,1,()=>{c.globalAlpha*=cl((2.2-d)/.5);c.fillStyle=[AM,BL,WA,'#F2B21B',OC][i%5];const h=20*Math.abs(Math.sin(t*9+i));c.fillRect(-9,-h/2,18,h+2)},t*4+i)}}
function clock(x,y,r,m,col,k=1){if(k<=0)return;at(x,y,k,()=>{shade(()=>circ(0,0,r,'#fff',col,14));for(let i=0;i<12;i++){const a=i/12*TAU;ln([[Math.sin(a)*r*.8,-Math.cos(a)*r*.8],[Math.sin(a)*r*.9,-Math.cos(a)*r*.9]],G2,6)}c.beginPath();c.moveTo(0,0);c.arc(0,0,r*.72,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,m));c.closePath();c.fillStyle=rgba(col,.22);c.fill();const a=m*TAU;ln([[0,0],[Math.sin(a)*r*.72,-Math.cos(a)*r*.72]],col,11);circ(0,0,14,TX)})}
function verdict(x,y,w,h,k,ok,hl){if(k<=0)return;at(x,y,k,()=>{card(-w/2,-h/2,w,h,hl||(ok?BL:RD));(ok?chk:cross)(0,0,Math.min(w,h)*.3,1)})}
const icon=(n,x,y,s,col,t)=>at(x,y,s,()=>{c.lineJoin='round';
 if(n=='man'){circ(0,-34,24,null,col,9);c.beginPath();c.arc(0,48,46,Math.PI,0);c.closePath();c.strokeStyle=col;c.lineWidth=9;c.stroke()}
 if(n=='gear'){c.rotate(t*.8);for(let i=0;i<8;i++){const a=i/8*TAU;ln([[Math.cos(a)*38,Math.sin(a)*38],[Math.cos(a)*56,Math.sin(a)*56]],col,15)}circ(0,0,38,null,col,10);circ(0,0,12,col)}
 if(n=='list'){rr(-38,-52,76,104,12);c.strokeStyle=col;c.lineWidth=9;c.stroke();for(const y of[-22,4,30])ln([[-18,y],[18,y]],col,8)}
 if(n=='fruit'){c.beginPath();c.ellipse(0,8,40,52,0,0,TAU);c.strokeStyle=col;c.lineWidth=9;c.stroke();for(const[q,w]of[[-14,-10],[14,-10],[0,10],[-14,30],[14,30]])circ(q,w,5,col);ln([[0,-44],[8,-64]],col,9)}
 if(n=='lens'){circ(-10,-10,48,rgba(col,.12),col,12);ln([[26,26],[62,62]],col,18);ln([[-34,-14],[-18,-32]],rgba('#FFFFFF',.95),8)}
 if(n=='tool'){at(0,0,1,()=>{ln([[-44,46],[22,-20]],col,22);c.beginPath();c.arc(34,-32,28,-.1,TAU*.72+.6);c.strokeStyle=col;c.lineWidth=17;c.stroke()},.12*Math.sin(t*3))}});
// ---------- scenes
const pr0=t=>t<3.55?t*1.15:t<3.9?lerp(4.08,.2,io((t-3.55)/.35)):.2+(t-3.9)*1.15;
function s1(t){const q=t>=3.92&&t<4.35?Math.exp(-(t-3.92)*9):t>=3.02&&t<3.4?.5*Math.exp(-(t-3.02)*10):0;const col=t<3.02?'#9AA3B2':t<3.62?'#0B9A6E':t<3.92?'#9AA3B2':'#d8341c';
 three(t,{insp:1,work:t<3?1:.3,pr:pr0(t),lift:[.06*Math.sin(t*2)+.16*E(t,.6,.8)],ring:[col],quake:q});top();vign();
 if(t<3.6)glow(CX,1010,520,'#FFFFFF',.35*E(t,1.2,.6));
 TT(t,.05,'موظفٌ يفحص',CX,250,92,NV,{out:2.1});TT(t,1.2,'القطعة نفسها',CX,372,112,AM,{out:2.1});TT(t,2.16,'مرّتين!',CX,300,150,AM,{out:2.98});
 TT(t,3.02,'يقبلها مرّة',CX,290,124,BL,{out:3.72});TT(t,3.9,'ويرفضها مرّة!',CX,290,124,RD);
 const g=t>3.6&&t<3.85?0:1;if(t>=3.02&&g){stamp(800,1370,96,t,3.02,1);pill(800,1545,'المرّة الأولى',B(t,3.2,.4),BL,44)}if(t>=3.9){stamp(280,1370,96,t,3.9,0);pill(280,1545,'المرّة الثانية',B(t,4.15,.4),RD,44)}
 flash(t,3.02,'#16C784',.35);flash(t,3.92,'#FF3B1F',.42);rewind(t,3.5,3.92);if(t>3.92)split(Math.exp(-(t-3.92)*7))}
function s1b(t){three(t,{team:1});top();vign();
 TT(t,5.6,'وقد يحدث هذا',CX,250,88,NV,{out:8.45});TT(t,6.6,'في فريقك!',CX,378,124,AM,{out:7.3});TT(t,7.4,'وأنت لا تدري',CX,378,112,RD,{out:8.45});
 const f=E(t,7.4,.5);A(1-E(t,8.4,.25),()=>{[[-1.35,4.35],[-.45,3.85],[.5,3.85],[1.4,4.35]].forEach(([x,z],i)=>{const p=WD.P3(x,2.42,z),k=B(t,6.0+i*.2,.4),y=p[1]-60+6*Math.sin(t*3+i);if(k<=0)return;const flip=t>6.9+i*.12?1:0,ok=(i%2==0)!=(flip&&i!=1);A(1-f,()=>{(ok?chk:cross)(p[0],y,58,k*(1+.2*Math.exp(-Math.abs(t-6.9-i*.12)*12)))});A(f,()=>at(p[0],y,1+.05*Math.sin(t*5+i),()=>{shade(()=>circ(0,0,58,G1),6,14);T('؟',0,26,82,'#fff')}))})});
 const v=E(t,8.45,.35);veil(.84*v);if(t>8.45){[[8.62,'كيف تكشفه؟','lens',AM],[9.66,'وكيف تعالجه؟','tool',BL]].forEach(([a,s,ic,col],i)=>{const k=B(t,a,.5),y=690+i*460;if(k>0)at(CX,y,k,()=>{card(-430,-175,860,350,col);icon(ic,285,0,1.5,col,t);T(s,-90,34,96,TX)})})}}
const V1=[1,0,1,1],V2=[1,0,0,1];
function s2(t){
 if(t<13.56){three(t);top();vign();TT(t,11.7,'حدث هذا في',CX,240,80,NV);TT(t,12.55,'مصنعٍ في تايلاند',CX,378,112,AM);return}
 if(t<15.51){three(t,{hero:1});top();vign();TT(t,13.62,'يعلّب فاكهة',CX,250,84,NV);TT(t,14.5,'الجاك فروت',CX,380,128,BL);pill(CX,1500,'فاكهة استوائية كبيرة',B(t,14.4,.45),NV,54);return}
 if(t<19.86){const h=E(t,17.4,.3);three(t,{insp:1,np:4,work:1,ring:V1.map((a,i)=>i==2&&t>17.5?'#d8341c':t>15.9?(a?'#0B9A6E':'#d8341c'):'#9AA3B2'),lift:[0,0,.22*E(t,17.4,.4),0]});top();vign();
  TT(t,15.6,'عند الاختبار...',CX,268,96,NV,{out:16.25});TT(t,16.3,'غيّر الموظفون قرارهم',CX,250,82,NV);TT(t,17.75,'مرّة من كل 4 تقريبًا',CX,378,104,RD);
  A(E(t,15.7,.35),()=>{card(60,1130,960,430,NV);[['الأولى',V1,15.9,1255],['الثانية',V2,16.6,1435]].forEach(([n,v,a,y],r)=>{T(n,905,y+18,54,TX);v.forEach((ok,i)=>{const x=725-i*175,k=B(t,a+i*.16,.35);const ch=r==1&&i==2;(ok?chk:cross)(x,y,56,k*(ch&&t>17.5?1.12+.08*Math.sin(t*9):1))})});A(E(t,17.5,.3),()=>{rr(725-350-84,1168,168,354,34);c.strokeStyle=RD;c.lineWidth=9;c.setLineDash([22,14]);c.lineDashOffset=-t*50;c.stroke();c.setLineDash([])})});flash(t,17.5,'#FF3B1F',.22);return}
 const so=E(t,20.9,1.6);three(t,{soft:so,hot:1,st:.42});top();vign();TT(t,19.95,'وكان السلق يطول',CX,262,96,NV,{out:21.95});A(1-sg(t,21.75,.2),()=>TT(t,20.94,'فتلين القطع',CX,385,100,AM));TT(t,22.0,'ويقلّ وزنها',CX,290,124,RD);
 A(1-sg(t,21.8,.2),()=>clock(CX,1370,170,Math.max(0,t-19.95)*.55,AM,B(t,20.05,.45)));
 const k=B(t,22.05,.45);if(k>0)at(CX,1370,k,()=>{card(-300,-190,600,380,RD);const a=.16*E(t,22.3,.7);at(0,-40,1,()=>{ln([[-190,0],[190,0]],TX,14)},-a);ln([[0,-40],[0,110]],TX,14);ln([[-90,112],[90,112]],TX,14);const y1=-40+190*Math.sin(a),y2=-40-190*Math.sin(a);for(const[x,y,q]of[[-190,y1,1],[190,y2,.62]]){ln([[x-62,y+62],[x,y],[x+62,y+62]],G2,5);c.beginPath();c.arc(x,y+62,64,0,Math.PI);c.fillStyle=x<0?G2:RD;c.fill()}T('الوزن بعد السلق الطويل',0,168,40,TX,{w:600})})}
function s3(t){
 if(t<28.06){three(t,{rs:1});top();vign();TT(t,24.2,'من درس الحالة؟',CX,268,96,NV,{out:25.1});TT(t,25.2,'4 باحثين',CX,280,128,AM,{out:26.15});TT(t,26.2,'منهجية هندسة الوقاية',CX,250,90,AM);A(E(t,26.6,.4),()=>T('FMEA',CX,356,84,AM,{ltr:1}));pill(CX,1500,'دراسة منشورة عام 2026',B(t,25.3,.45),NV,52);return}
 three(t);veil(.72*E(t,28.07,.4));TT(t,28.15,'عقليّتها بسيطة',CX,330,110,NV);
 [[30.13,'لا تنتظر الخطأ',NV],[31.65,'ابحث عنه قبل أن يقع',WA],[33.37,'وابدأ بالأخطر',AM]].forEach(([a,s,col],i)=>{const k=B(t,a,.5),y=640+i*300,on=i==2||t<[31.65,33.37][i];if(k>0)at(CX,y,k*(on?1:.95),()=>{card(-455,-115,910,230,col);circ(345,0,68,col);T(String(i+1),345,29,82,'#fff',{ltr:1});T(s,235,28,s.length>16?64:80,TX,{al:'right'});if(i==0)A(E(t,30.9,.3),()=>cross(-360,0,46,1));if(i==1)icon('lens',-385+8*Math.sin(t*3),-2,.6,col,t);if(i==2)A(1,()=>{for(let q=0;q<3;q++){const h=(40+q*36)*E(t,33.6+q*.12,.4);rr(-400+q*38,56-h,28,h,8);c.fillStyle=q==2?RD:G2;c.fill()}})})})}
const PT=[37.75,38.71,39.71,40.4,41.09,41.99,42.73],PN=['الاستلام','التقشير','السلق','التبريد','التعبئة','التعقيم','التغليف'];
function pins(t,o={}){WD.STAGE.forEach((v,i)=>{const p=WD.proj(v),k=(o.all?1:B(t,PT[i],.45));if(k<=0)return;const x=p[0],y=p[1],s=i%2?1:-1,lx=x+s*285,hot=o.hot===i;ln([[x,y-50],[lx,y-50]],hot?RD:AM,5);pin(x,y+8,String(i+1),k,hot?RD:AM,.8*(hot?1.15:1));pill(lx,y-50,PN[i],k,hot?RD:NV,48,hot?{bg:RD,fg:'#fff'}:{})})}
function s4(t){let tok=0;for(let i=0;i<7;i++)tok+=I(t,PT[i]-.5,.6);three(t,{pads:PT.map(q=>E(t,q,.4)),tok:t>37.1&&t<43.9?tok:null});top(1,470);
 TT(t,35.9,'خطوات العمل كلها',CX,270,96,AM,{out:37.6});TT(t,37.65,'7 مراحل',CX,270,104,NV);pins(t);PT.forEach((q,i)=>{const d=t-q;if(d>0&&d<.6){const p=WD.proj(WD.STAGE[i]);circ(p[0],p[1],40+eo(d/.6)*170,null,rgba(AM,.7*(1-d/.6)),10)}})}
const BO=[['الموظف','man',48.3,815,860,AM],['الآلة','gear',49.4,265,860,WA],['الطريقة','list',50.3,815,1290,OC],['المادة الخام','fruit',51.75,265,1290,BL]];
const MD=['ضعف مهارة اتخاذ القرار','رداءة جودة الثمار الواردة','زمن السلق: زيادة أو نقص','الإفراط في تصريف الماء','غمر القطع على مراحل','ارتفاع حرارة ماء السلق'];
function s5(t){if(t<46.1){const e=1-E(t,44.45,.35);three(t,{pads:[0,0,1,0,0,0,0].map((q,i)=>i==2?1-sg(t,45.4,.3):e),padc:[,,'#C2410C']});top(1,470);TT(t,44.5,'التركيز على السلق',CX,272,96,RD);A(e,()=>pins(t,{all:1,hot:2}));speed(t,44.7,45.95);return}
 three(t,{hot:1,st:.4});const v=E(t,46.9,.4);top(1-v);vign();veil(.78*v);if(t<47)TT(t,46.1,'وسألوا...',CX,280,116,NV,{out:46.95});
 const q=1-E(t,52.6,.3);A(q,()=>{TT(t,47.03,'من أين يأتي الخلل؟',CX,300,104,NV);const k=I(t,47.3,.8);
  if(k>0){ln([[CX,1560],[CX,lerp(1560,560,k)]],TX,12);at(CX,520,B(t,47.7,.45),()=>{shade(()=>{rr(-190,-70,380,140,44);c.fillStyle=RD;c.fill()});T('خلل السلق',0,24,64,'#fff')})}
  BO.forEach(([n,ic,a,x,y,col],i)=>{const b=E(t,a-.15,.35),s=x>CX?1:-1;if(b<=0)return;ln([[x-s*140,y+20],[lerp(x-s*140,CX,b),lerp(y+20,y-190,b)]],col,11);at(x,y,B(t,a,.45),()=>{card(-215,-125,430,250,col);icon(ic,0,-38,.92,col,t);T(n,0,92,62,TX)})})});
 A(E(t,52.75,.35),()=>{TT(t,52.8,'6 أوجه فشل',CX,300,124,RD);A(E(t,55.5,.4),()=>T('طرقٌ قد يختلّ بها العمل',CX,398,60,TX,{w:600}));MD.forEach((s,i)=>{const k=B(t,53.3+i*.3,.4),y=540+i*172;if(k>0)at(CX,y,k,()=>{card(-460,-70,920,140,i==0&&t>57.2?AM:null);mark(385,0,1,0,i==0?RD:'#C97700');T(s,315,22,58,TX,{al:'right'})})})})}
function s6(t){
 if(t<67.9){three(t,{insp:1,work:1});veil(.8);TT(t,59.15,'3 درجات لكل وجه فشل',CX,292,88,AM,{out:61.2});TT(t,61.3,'ثلاثية تحديد الخطر',CX,292,94,AM);A(E(t,61.4,.4),()=>T('Severity, Occurrence, Detection — S/O/D',CX,358,36,TX,{ltr:1,w:600}));
  A(E(t,59.5,.35)*(1-E(t,61.2,.25)),()=>{T('الدرجة من 1 إلى 10',CX,740,70,TX);for(let i=1;i<=10;i++){const x=CX+400-(i-1)*89,on=I(t,59.7,1)*10>=i-.3,h=(80+i*24)*(on?1:.9);rr(x-36,1120-h,72,h,14);c.fillStyle=on?(i<4?BL:i<8?'#C97700':AM):G3;c.fill();T(String(i),x,1172,42,TX,{ltr:1})}T('الأعلى أشدّ خطرًا',CX,1262,52,TX,{w:600})});
  [[62.2,'الشدة','حجم الضرر',8,AM,63.17],[63.75,'الحدوث','احتمال وقوعه',8,OC,64.89],[65.5,'الكشف','صعوبة اكتشافه',7,BL,66.83]].forEach(([a,n,q,v,col,tv],i)=>{const k=E(t,a,.45);A(k,()=>at((1-k)*240,0,1,()=>{const y=590+i*330;card(80,y-148,920,296,col);const val=v*E(t,tv-.1,.5);gauge(250,y+16,104,val,col,t);if(t>tv-.1)T(String(Math.min(v,Math.round(val))),250,y+134,60,TX,{ltr:1});ic3(i,902,y-52,.92,t,col);T(n,820,y-34,70,col,{al:'right'});T(q,950,y+72,60,TX,{al:'right',w:600})}))});A(E(t,62.2,.5),()=>T('المثال: قرار الموظف',CX,1492,52,G1,{w:600}));return}
 const n=Math.round(448*Math.pow(sg(t,68.1,2.75),1.6)),ex=t>71.0?Math.exp(-(t-71)*5):0;two(t,{vox:n+14*sg(t,70.75,.3),spin:(t-67.9)*.16,burst:.16*ex,ly:-.4});vign();
 TT(t,67.95,'نضرب الدرجات الثلاث',CX,285,90,NV,{out:71.8});TT(t,71.9,'الأعلى بين الستّة',CX,285,106,RD);
 [[AM,8,790],[OC,8,540],[BL,7,290]].forEach(([col,v,x],i)=>at(x,420,B(t,68.0+i*.18,.4),()=>{shade(()=>circ(0,0,62,'#fff',col,8));T(String(v),0,27,76,TX,{ltr:1})}));A(E(t,68.3,.3),()=>{T('×',665,446,70,TX,{ltr:1});T('×',415,446,70,TX,{ltr:1})});
 A(E(t,68.1,.3),()=>{at(CX,1500,1+.18*ex,()=>T(String(n),0,0,230,AM,{ltr:1}))});A(1-E(t,72.6,.2),()=>TT(t,69.2,'رقم أولوية الخطر (RPN)',CX,1585,48,TX,{w:600}));pill(CX,1620,'فبدؤوا به',B(t,72.8,.45),RD,60,{bg:RD,fg:'#fff'});
 flash(t,71.0,'#FFB35C',.4,.45);sparks(CX,1420,t,71.0,46,AM,680)}
function rule(x,y,k,t){at(x,y,k,()=>{card(-440,-330,880,660,BL);T('قاعدة القبول والرفض',0,-222,70,TX);ln([[-380,-170],[380,-170]],G3,6);ln([[0,-130],[0,280]],G3,6);[[215,1,'نقبل',BL],[-215,0,'نرفض',RD]].forEach(([q,ok,s,col],i)=>{(ok?chk:cross)(q,-70,62,B(t,75.3+i*.55,.4));T(s,q,62,66,col);for(let j=0;j<3;j++){const w=300*E(t,75.6+i*.5+j*.15,.4)*(1-.12*j);rr(q+150-w,108+j*52,w,24,12);c.fillStyle=rgba(col,.28);c.fill()}})})}
function s7(t){
 if(t<77.41){three(t,{insp:1,work:1});veil(.78);TT(t,74.65,'كتبوا قاعدةً واضحة',CX,300,102,BL);rule(CX,930,B(t,74.8,.5),t);return}
 if(t<79.11){three(t,{train:1});top();vign();TT(t,77.45,'ودرّبوا الموظفين عليها',CX,285,92,BL);pill(CX,1520,'بأمثلة وتطبيق تحت الإشراف',B(t,77.9,.45),NV,50);return}
 if(t<81.36){three(t);top();vign();TT(t,79.2,'معايير للثمار',CX,285,112,BL);[[80.0,'تقييم المورّدين'],[80.5,'تصنيف الثمار']].forEach(([a,s],i)=>{const k=B(t,a,.4);if(k>0)at(CX,1330+i*165,k,()=>{card(-360,-70,720,140,BL);T(s,190,22,62,TX,{al:'right'});chk(275,0,46,1)})});return}
 three(t,{hot:1,st:.4,soft:0});top();vign();TT(t,81.45,'زمن السلق',CX,262,96,NV);const k=I(t,82.75,.6);A(1,()=>TT(t,82.2,'دقيقة بدل ثلاث',CX,388,106,BL));
 at(CX,1340,B(t,81.5,.45),()=>{card(-420,-220,840,440,BL);clock(225,0,150,lerp(1,.3333,k),k>.5?BL:RD);at(-190,40,1+.25*Math.sin(Math.PI*k),()=>T(k<.5?'3':'1',0,30,240,k<.5?RD:BL,{ltr:1}));T(k<.5?'دقائق':'دقيقة',-190,150,60,TX)})}
const bad=i=>i>=74,back=i=>i>=74&&i<90;
function s8(t){
 if(t<87.46){const k=(t-84.3)/3;three(t,{insp:1,work:1,ring:[t>85.9?'#0B9A6E':'#9AA3B2'],lift:[.16]});top();vign();TT(t,84.3,'وأعادوا الاختبار',CX,285,112,NV);const p=WD.P3(0,1.35,4.6);A(E(t,84.7,.3)*(1-E(t,87.1,.25)),()=>{const r=235,y=p[1]-70+r*Math.sin(t*3.4);c.strokeStyle=BL;c.lineWidth=11;c.lineCap='round';for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){ln([[p[0]+a*r,p[1]-70+b*(r-70)],[p[0]+a*r,p[1]-70+b*r],[p[0]+a*(r-70),p[1]-70+b*r]],BL,11)}ln([[p[0]-r+20,y],[p[0]+r-20,y]],'#16C784',8);glow(p[0],y,240,'#16C784',.35)});pill(CX,1530,'القطع نفسها... مرّتين لكل موظف',B(t,86.2,.4),BL,50);return}
 const f=i=>{const a=87.6+(i%10)*.05+Math.floor(i/10)*.06,s=bk(cl((t-a)/.35));let r=bad(i)?Math.PI:0;if(back(i))r=Math.PI*(1-io(cl((t-92.35-(i-74)*.055)/.5)));return{r,s:Math.max(.001,s)}};two(t,{tiles:f,ly:1.1});vign();
 const v=t<92.35?74*E(t,89.9,.6):lerp(74,90,io(cl((t-92.35)/1.35)));TT(t,87.6,'الموظف يكرّر قراره نفسه',CX,285,84,NV);
 A(E(t,89.9,.3),()=>{at(CX,470,1+.16*(t>93.6?Math.exp(-(t-93.6)*6):0),()=>T((t>93.6?'نحو \u200e':'')+Math.round(v)+'%',0,0,t>93.6?150:170,t>92.6?BL:AM))});
 A(E(t,88.4,.4),()=>{circ(790,1580,20,'#12a27b');T('القرار نفسه',755,1596,46,TX,{al:'right',w:600});circ(400,1580,20,'#dc4a1c');T('قرار مختلف',365,1596,46,TX,{al:'right',w:600})});flash(t,93.6,'#16C784',.25);confetti(t,93.6)}
function s9(t){
 if(t<96.51){three(t,{team:1});top();vign();TT(t,94.75,'جرّبها',CX,240,100,NV);TT(t,95.5,'مع فريقك',CX,385,128,AM);return}
 if(t<102.1){three(t,{team:1});veil(.86);const h=E(t,100.0,.3);A(1-h,()=>{TT(t,96.6,'30 حالة سابقة',CX,300,116,NV);for(let i=0;i<30;i++){const x=890-(i%6)*140,y=560+Math.floor(i/6)*178,k=B(t,96.75+i*.035,.4),q=sg(t,98.6+(i%6)*.05,.25)-0,q2=sg(t,99.4+(i%6)*.05,.25);if(k<=0)continue;const fx=(1-k)*(i%2?700:-700);at(x+fx,y,1,()=>{const p=1+.1*Math.sin(Math.PI*q)+.1*Math.sin(Math.PI*q2);c.scale(p,p);shade(()=>{rr(-56,-72,112,144,16);c.fillStyle='#fff';c.fill()},6,14);c.strokeStyle=q2>0?AM:q>0?WA:G2;c.lineWidth=5;c.stroke();for(let j=0;j<3;j++)ln([[34,-36+j*26],[-34+j*12,-36+j*26]],G3,9);if(q>0)circ(20,44,13,WA);if(q2>0)circ(-16,44,13,AM)})}
   A(E(t,98.5,.3),()=>pill(CX,1510,'اعرضها على فريقك مرّتين',B(t,98.5,.45),NV,58))});
  A(h,()=>{TT(t,100.07,'قارن القرارين',CX,310,116,AM);[[790,'القرار الأول',1,WA],[290,'القرار الثاني',0,AM]].forEach(([x,s,ok,col],i)=>{const k=B(t,100.25+i*.2,.45);if(k>0)at(x,930,k,()=>{card(-215,-290,430,580,col);T(s,0,-190,60,TX);(ok?chk:cross)(0,40,112,B(t,100.9,.4))})});at(CX,930,B(t,101.1,.4)*(1+.06*Math.sin(t*8)),()=>{shade(()=>circ(0,0,72,RD));T('≠',0,30,96,'#fff',{ltr:1})})});return}
 const g=E(t,105.75,.35);three(t,{team:1});A(1-g,()=>{const j=Math.floor(sg(t,103.6,1.4)*3.99)%4,L=[[-1.35,4.35],[-.45,3.85],[.5,3.85],[1.4,4.35]];if(t>103.5&&t<105.6){const q=(t-103.6)*2.2,x=lerp(-1.35,1.4,.5+.5*Math.sin(q*1.5-1.5)),p=WD.P3(x,1.55,4.1);c.save();c.globalAlpha*=E(t,103.5,.3);c.beginPath();c.rect(0,0,W,H);c.arc(p[0],p[1],250,0,TAU,true);c.fillStyle='rgba(11,30,60,.42)';c.fill();c.restore();circ(p[0],p[1],250,null,RD,10)}});top(1-g);vign();A(1-g,()=>{TT(t,102.15,'فإن اختلفا...',CX,290,112,NV,{out:102.7});TT(t,102.78,'لا تسأل أولًا:',CX,250,80,NV);TT(t,104.45,'من المخطئ؟',CX,395,136,RD);const k=I(t,105.05,.35);if(k>0)ln([[CX+330,360],[CX+330-660*k,340]],RD,16);
   });
 veil(.86*g);A(g,()=>{TT(t,105.87,'بل اسأل:',CX,330,96,NV);TT(t,106.6,'هل القاعدة واضحة؟',CX,490,122,BL);at(CX,980,B(t,106.75,.5),()=>{glow(0,0,560,'#16C784',.25*(1+.3*Math.sin(t*4)));card(-330,-290,660,580,BL);icon('list',0,-70,3.0,BL,t);T('القاعدة',0,240,80,TX)});stamp(300,760,84,t,107.85,1)})}
function s10(t){three(t,{pads:[0,0,0,0,0,0,0]});veil(1);endc(t)}
function lc(a,b,k){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return`rgb(${p.map((v,i)=>Math.round(lerp(v,q[i],k))).join()})`}
function endc(t){const o=109.2;at(CX,215,B(t,o,.5),()=>logoCard(0,0,226));
 TT(t,o+.15,'منهجية هندسة الوقاية (FMEA)',CX,384,62,GD);
 const b=E(t,o+.3,.6);A(b,()=>at(302-(1-b)*140,722,1,()=>{const w=352,h=w*1584/993;c.save();c.shadowColor='rgba(10,30,60,.45)';c.shadowBlur=44;c.shadowOffsetY=22;c.fillStyle='#04142a';rr(-w/2,-h/2,w,h,8);c.fill();c.restore();c.save();rr(-w/2,-h/2,w,h,8);c.clip();c.imageSmoothingQuality='high';c.drawImage(book,-w/2,-h/2,w,h);const x=lerp(-w,w*1.3,I(t,o+1.6,1.4)),q=c.createLinearGradient(x-70,0,x+70,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(-w/2,-h/2,w,h);c.restore()}));
 TT(t,o+.5,'لمعلومات أكثر',752,612,58,TX,{w:600});TT(t,o+.65,'تابع صدور كتاب',752,704,58,TX,{w:600});TT(t,o+.8,'«هندسة الوقاية»',752,814,68,AM);
 TT(t,o+1,'المقال كاملًا بجداوله على',CX,1094,46,TX,{w:600});const p=B(t,o+1.1,.5);if(p>0)at(CX,1180,p*(1+.014*Math.sin(t*5)),()=>{shade(()=>{rr(-350,-56,700,112,56);c.fillStyle=AM;c.fill()},10,22);T('tamayuz10x.com/fmea',0,18,56,'#FFFFFF',{ltr:1})});
 A(E(t,o+1.3,.4),()=>{T('شاركنا رأيك في التعليقات',CX,1306,56,GD);T('هذا تحليلي الشخصي، ولا يعبّر عن رأي أي مؤسسة',CX,1380,41,TX,{w:600});T('المصدر: Dechampai et al. (2026)',CX,1448,31,G1,{w:600});T('AgriEngineering 8(4):123 · CC BY 4.0',CX,1492,28,G1,{w:600,ltr:1});T('المشاهد رسوم توضيحية وليست تصويرًا من الموقع',CX,1538,28,G1,{w:600})})}
const SC=[[s1,0,5.51],[s1b,5.51,11.61],[s2,11.61,24.01],[s3,24.01,35.71],[s4,35.71,44.45],[s5,44.45,59.01],[s6,59.01,74.5],[s7,74.5,84.26],[s8,84.26,94.6],[s9,94.6,109.04],[s10,109.04,130]],HARD=new Set([5]);
const SUB=[13.56,15.51,19.86,28.06,67.9,77.41,79.11,81.36,87.46,96.51,102.1];
function dip(a){if(a>.004){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=cl(a);c.fillStyle=CH;c.fillRect(0,0,W,H);c.restore()}}
function wipe(t){for(const s of SUB){const d=t-s;if(d>-.22&&d<.28){const k=(d+.22)/.5;c.save();c.setTransform(1,0,0,1,0,0);const x=lerp(W+500,-900,k);const g=c.createLinearGradient(x,0,x+560,0);g.addColorStop(0,rgba(CH,0));g.addColorStop(.5,rgba('#FFFFFF',.96));g.addColorStop(1,rgba(CH,0));c.transform(1,0,-.22,1,210,0);c.fillStyle=g;c.fillRect(x,0,560,H);c.restore();dip(.75*(1-Math.min(1,Math.abs(d)/.16)))}}}
function render(t){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const F=.18;let i=SC.findIndex(s=>t>=s[1]&&t<s[2]);if(i<0)i=0;S(()=>SC[i][0](t));wipe(t);if(i>0&&!HARD.has(i))dip(1-(t-SC[i][1])/F);if(i<SC.length-1&&!HARD.has(i+1))dip(1-(SC[i][2]-t)/F);strip(t)}
window.DUR=118.2;
window.render2=T0=>{const L=1.2,d=T0-L;if(d<0){c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const z=1+.02*T0/L;c.save();c.translate(W/2,H/2);c.scale(z,z);c.drawImage(covImg,-W/2,-H/2);c.restore();dip(1+d/.2);return}render(d);dip(1-d/.2)};
window.ready=(async()=>{for(const w of[400,600,700])for(const[s,u]of[['arabic','U+0600-06FF,U+200C-200F,U+FB50-FEFF'],['latin','U+0000-00FF,U+2010-2027,U+2212']]){const f=new FontFace('P',`url(ibm-plex-sans-arabic-${s}-${w}-normal.woff2)`,{weight:String(w),unicodeRange:u});await f.load();document.fonts.add(f)}
 const im=async s=>{const i=new Image();i.src=s;await i.decode();return i};logo=await im('logo.png');book=await im('book.png');covImg=await im('cover-final.png');for(const w of[400,600,700]){main.font=`${w} 20px P`;main.fillText('أ1x',0,0)}WD.paint();return true})();

