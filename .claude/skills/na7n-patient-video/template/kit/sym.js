// node det.js EPDIR STEP : walk the finished scene code and report shapes with 6-fold or 4-fold geometry
const {chromium}=require('playwright');(async()=>{const d=process.argv[2],st=+process.argv[3]||.4,b=await chromium.launch(),g=await b.newPage({viewport:{width:1080,height:1920}});
await g.goto('file://'+d+'/index.html');await g.evaluate(()=>init());
const T=await g.evaluate(()=>typeof TL!='undefined'&&TL.T||80);const out={};
for(let t=0;t<T;t+=st){await g.evaluate(t=>render(t),t);
const r=await g.evaluate(()=>{const R=[];const svg=[...document.querySelectorAll('svg')];
const vis=e=>{for(let p=e;p&&p.getAttribute;p=p.parentNode){const o=p.getAttribute('opacity');if(o!=null&&+o<.15)return false;if(p.tagName=='clipPath'||p.tagName=='defs')return false}return true};
const P=(m,x,y)=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f];
const parse=D=>{const k=D.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g)||[];let i=0,c='',x=0,y=0,sx=0,sy=0;const subs=[];let cur=null,curved=false;const n=()=>+k[i++];
while(i<k.length){if(/[a-zA-Z]/.test(k[i]))c=k[i++];const rel=c==c.toLowerCase(),C=c.toUpperCase();
if(C=='M'){const a=n(),b=n();x=rel?x+a:a;y=rel?y+b:b;cur={p:[[x,y]],cv:false,z:false};subs.push(cur);c=rel?'l':'L'}
else if(C=='L'){const a=n(),b=n();x=rel?x+a:a;y=rel?y+b:b;cur&&cur.p.push([x,y])}
else if(C=='H'){const a=n();x=rel?x+a:a;cur&&cur.p.push([x,y])}else if(C=='V'){const a=n();y=rel?y+a:a;cur&&cur.p.push([x,y])}
else if(C=='Z'){if(cur){cur.z=true;[x,y]=cur.p[0]}}
else{const m={C:6,S:4,Q:4,T:2,A:7}[C];if(!m)break;const v=[];for(let j=0;j<m;j++)v.push(n());x=(rel?x:0)+v[m-2];y=(rel?y:0)+v[m-1];if(cur){cur.cv=true;cur.p.push([x,y])}}}return subs};
const segs=[],els=[...document.querySelectorAll('svg path,svg line,svg rect,svg polygon')];
for(const e of els){if(!vis(e))continue;const m=e.getScreenCTM();if(!m)continue;const sc=Math.hypot(m.a,m.b);if(sc<.02)continue;const s=getComputedStyle(e),sw=(s.stroke!='none'?parseFloat(s.strokeWidth)||0:0)*sc;
if(e.tagName=='rect'){const x=+e.getAttribute('x')||0,y=+e.getAttribute('y')||0,w=+e.getAttribute('width')||0,h=+e.getAttribute('height')||0;if(s.fill=='none')continue;const W=w*sc,H=h*sc;if(Math.max(W,H)<14||Math.max(W,H)>1000)continue;if(W>H*2)segs.push([...P(m,x,y+h/2),...P(m,x+w,y+h/2),H,e]);else if(H>W*2)segs.push([...P(m,x+w/2,y),...P(m,x+w/2,y+h),W,e]);continue}
let subs;if(e.tagName=='line')subs=[{p:[[+e.getAttribute('x1')||0,+e.getAttribute('y1')||0],[+e.getAttribute('x2')||0,+e.getAttribute('y2')||0]],cv:false}];else if(e.tagName=='polygon')subs=[{p:(e.getAttribute('points')||'').trim().split(/\s+/).map(q=>q.split(',').map(Number)),z:true}];else subs=parse(e.getAttribute('d')||'');
for(const q of subs){const p=q.p.map(([x,y])=>P(m,x,y));if(q.cv)continue;
if(p.length==2&&sw>0){const L=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(L>12&&L<1100)segs.push([...p[0],...p[1],sw,e])}
if((q.z||p.length>8)&&p.length>=6){let v=p.slice();if(Math.hypot(v[0][0]-v[v.length-1][0],v[0][1]-v[v.length-1][1])<.5)v.pop();const cx=v.reduce((a,b)=>a+b[0],0)/v.length,cy=v.reduce((a,b)=>a+b[1],0)/v.length,r=v.map(a=>Math.hypot(a[0]-cx,a[1]-cy)),mx=Math.max(...r);if(mx<8||mx>700)continue;let k=0;for(let i=0;i<r.length;i++){const a=r[(i+r.length-1)%r.length],c=r[(i+1)%r.length];if(r[i]>a*1.08&&r[i]>c*1.08)k++}
if(k==6||k==4)R.push(['POLY'+k,cx,cy,mx,(e.getAttribute('fill')||s.fill)+' '+(e.getAttribute('d')||'').slice(0,50)]);if(v.length==6&&k==0&&Math.min(...r)>mx*.93)R.push(['HEX',cx,cy,mx,(e.getAttribute('d')||'').slice(0,50)])}
if(q.z&&p.length==3||q.z&&p.length==4&&Math.hypot(p[0][0]-p[3][0],p[0][1]-p[3][1])<.5){}}}
// crossings and radial groups
const X=(a,b)=>{const [x1,y1,x2,y2]=a,[x3,y3,x4,y4]=b,D=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4);if(Math.abs(D)<1e-6)return null;const t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/D,u=((x1-x3)*(y1-y2)-(y1-y3)*(x1-x2))/D;return [t,u,x1+t*(x2-x1),y1+t*(y2-y1)]};
const N=segs.length;if(N<900)for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const A=segs[i],B=segs[j],a=Math.atan2(A[3]-A[1],A[2]-A[0]),c=Math.atan2(B[3]-B[1],B[2]-B[0]);let d=Math.abs(a-c)%Math.PI;d=Math.min(d,Math.PI-d);if(d<1.4)continue;const q=X(A,B);if(!q)continue;const la=Math.hypot(A[2]-A[0],A[3]-A[1]),lb=Math.hypot(B[2]-B[0],B[3]-B[1]);if(q[0]>.12&&q[0]<.88&&q[1]>.12&&q[1]<.88&&Math.max(la,lb)/Math.min(la,lb)<4){const ang=Math.min(Math.abs(a)%(Math.PI/2),Math.PI/2-Math.abs(a)%(Math.PI/2));R.push([ang<.3?'CROSS+':'CROSSx',q[2],q[3],la,A[5].tagName+' '+(A[5].getAttribute('stroke')||A[5].getAttribute('fill'))+' '+la.toFixed(0)+'x'+lb.toFixed(0)+' '+(A[5].getAttribute('d')||'').slice(0,40)])}}
// radial: segments sharing a parent
const by=new Map();for(const s of segs){const p=s[5].parentNode;by.has(p)||by.set(p,[]);by.get(p).push(s)}
for(const [p,S] of by){if(S.length<3||S.length>40)continue;const q=X(S[0],S[1]);let c=null;for(let i=1;i<S.length&&!c;i++){const z=X(S[0],S[i]);if(z)c=z}if(!c)continue;const dir=new Set();let ok=0;for(const s of S){const dx=s[2]-s[0],dy=s[3]-s[1],L=Math.hypot(dx,dy),dist=Math.abs((c[2]-s[0])*dy-(c[3]-s[1])*dx)/L;if(dist<3){ok++;const t=((c[2]-s[0])*dx+(c[3]-s[1])*dy)/L/L;const a=Math.round(Math.atan2(dy,dx)*180/Math.PI);if(t>.1&&t<.9){dir.add((a+360)%360);dir.add((a+180)%360)}else dir.add(((t<=.1?a:a+180)+360)%360)}}
if(ok>=3&&ok/S.length>.6&&(dir.size==6||dir.size==4))R.push(['RAD'+dir.size,c[2],c[3],0,[...dir].sort((a,b)=>a-b).join(',')+' '+(S[0][5].getAttribute('d')||'').slice(0,40)])}
return R});
for(const [k,x,y,s,i] of r){const key=k+'|'+i.replace(/-?\d+\.\d+/g,'#');(out[key]=out[key]||{n:0,t:t.toFixed(1),x:x|0,y:y|0,s:s|0}).n++;out[key].e=t.toFixed(1)}}
for(const [k,v] of Object.entries(out))console.log(d.split('/').slice(-2)[0],k.replace('|',' '),`t=${v.t}-${v.e} n=${v.n} @${v.x},${v.y} r${v.s}`);await b.close()})()
