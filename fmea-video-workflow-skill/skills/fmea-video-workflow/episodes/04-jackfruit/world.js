import * as T from './three.module.min.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(t,a,d)=>{const k=cl((t-a)/d);return k*k*(3-2*k)};
export const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.9;
const sc=new T.Scene(),SKY=new T.Color('#cfe6f7');sc.background=SKY;sc.fog=new T.Fog(SKY,45,150);
export const cam=new T.PerspectiveCamera(50,9/16,.08,400);
// environment for reflections
{const e=new T.Scene();e.background=new T.Color('#dcecf8');const p=(w,h,x,y,z,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};p(30,30,0,-6,0,'#8d8a80',.7);for(let i=0;i<5;i++)p(2.2,6,-9+i*4.5,4,-10,'#ffffff',5);p(3,14,10,6,0,'#fff3dd',4);p(8,3,0,9,4,'#ffffff',4);p(4,8,-10,1,5,'#29405c',.5);sc.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture;sc.environmentIntensity=.62}
const hemi=new T.HemisphereLight('#e3f0ff','#98a27c',.8);sc.add(hemi);
const sun=new T.DirectionalLight('#ffedcf',3.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sc.add(sun,sun.target);
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,...o});
const steel=M('#d5dae1',{metalness:.95,roughness:.24}),steelD=M('#8f99a8',{metalness:.9,roughness:.36}),white=M('#f6f8fa'),wall=M('#bfd3e4'),conc=M('#c9ced2'),concD=M('#9da5ab'),orange=M('#E4570B',{roughness:.45}),navy=M('#0B2F5C',{roughness:.5}),teal=M('#0B7A70',{roughness:.45}),wood=M('#b98d5e'),grass=M('#a9c98c',{roughness:1}),dark=M('#27303c');
const waterM=M('#8fc3d8',{roughness:.12,metalness:.1,transparent:true,opacity:.86}),dirty=M('#d8c79c',{roughness:.18,transparent:true,opacity:.93}),clean=M('#4aa7dd',{roughness:.1,transparent:true,opacity:.86}),fat=M('#f0d27a',{roughness:.35});
const glass=new T.MeshStandardMaterial({color:'#a9d3ee',roughness:.06,metalness:.1,transparent:true,opacity:.42,depthWrite:false});
function add(g,m,x,y,z,p=sc,o={}){const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=o.c??true;q.receiveShadow=true;if(o.rx)q.rotation.x=o.rx;if(o.ry)q.rotation.y=o.ry;if(o.rz)q.rotation.z=o.rz;p.add(q);return q}
const box=(w,h,d,m,x,y,z,p,o)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p,o),cyl=(r,h,m,x,y,z,p,o={})=>add(new T.CylinderGeometry(r,o.r2??r,h,o.s||36,1,!!o.open),m,x,y,z,p,o);
const tube=(pts,r,m,p=sc)=>{const c=new T.CatmullRomCurve3(pts,false,'catmullrom',.08);const q=new T.Mesh(new T.TubeGeometry(c,Math.max(24,pts.length*20),r,18),m);q.castShadow=m!==glass;q.receiveShadow=true;p.add(q);return c};
function tex(w,h,f,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const m4=new T.Matrix4(),q0=new T.Quaternion(),col=new T.Color();const put=(im,i,x,y,z,s,sy=s,sz=s)=>{m4.compose(V(x,y,z),q0,V(s,sy,sz));im.setMatrixAt(i,m4)};

// ---- ground
const gt=tex(512,512,g=>{g.fillStyle='#a9c78a';g.fillRect(0,0,512,512);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${100+rnd(i)*80},${140+rnd(i+1)*50},${80+rnd(i+2)*40},.22)`;g.fillRect(rnd(i*3)*512,rnd(i*5)*512,3,3)}},40,40);
add(new T.PlaneGeometry(400,400),new T.MeshStandardMaterial({map:gt,roughness:1}),20,-.08,0,sc,{rx:-Math.PI/2,c:false});
const yel=M('#f2b21b',{roughness:.45}),kraft=M('#c99a63',{roughness:.9}),red=M('#d8341c',{roughness:.5}),blueB=M('#2c74c4',{roughness:.45}),rub=M('#23272e',{roughness:.95}),green=M('#16a06a',{roughness:.45});
// ---- hall
const F=new T.Group();sc.add(F);
const ft=tex(512,512,g=>{g.fillStyle='#ccd4da';g.fillRect(0,0,512,512);for(let i=0;i<2600;i++){const v=185+rnd(i)*45;g.fillStyle=`rgba(${v},${v+5},${v+9},.35)`;g.fillRect(rnd(i*3)*512,rnd(i*7)*512,4,4)}g.strokeStyle='#b3bec7';g.lineWidth=3;g.strokeRect(0,0,512,512)},8,4);
add(new T.BoxGeometry(32,.2,15),new T.MeshStandardMaterial({map:ft,roughness:.34,metalness:.04}),-1,-.1,.4,F,{c:false});
box(32,6.6,.25,wall,-1,3.3,-7.1,F);box(32,.9,.06,M('#bcd3e8'),-1,.45,-6.95,F,{c:false});
box(.25,6.6,5,wall,-17,3.3,-4.6,F);box(.25,6.6,5,wall,15,3.3,-4.6,F);
for(let i=0;i<8;i++){const x=-14.4+i*3.85;add(new T.PlaneGeometry(2.6,1.1),new T.MeshBasicMaterial({color:'#fdffff'}),x,5.6,-6.95,F,{c:false});box(2.8,.09,.1,steelD,x,5.02,-6.92,F)}
for(const z of[-.15,6.3])box(30,.012,.12,yel,-1,.008,z+.4,F,{c:false});for(let i=0;i<9;i++)box(.7,.012,.12,yel,-14+i*3.4,.009,3.3,F,{c:false});
const beams=new T.Group();F.add(beams);for(let i=0;i<8;i++){const x=-15+i*4.1;box(.18,.34,14.5,M('#c5d0da'),x,6.7,0,beams,{c:false});box(.3,.08,2.6,new T.MeshBasicMaterial({color:'#fffef6'}),x+2,6.2,-3.4,beams,{c:false});box(.3,.08,2.6,new T.MeshBasicMaterial({color:'#fffef6'}),x+2,6.2,2.4,beams,{c:false})}
const roof=box(32,.2,15,M('#e3ebf1'),-1,6.95,.4,F,{c:false});
// ---- cannery
const cream=M('#f0e3b4',{roughness:.7}),rind=M('#7f9a3c',{roughness:.85}),peelM=M('#6f8d34',{roughness:.9}),core=M('#d9c389',{roughness:.8});
const flT=tex(256,256,g=>{g.fillStyle='#f3e7bb';g.fillRect(0,0,256,256);for(let i=0;i<420;i++){g.strokeStyle=`rgba(${190+rnd(i)*40},${165+rnd(i)*35},${95+rnd(i)*40},.33)`;g.lineWidth=1+rnd(i+2)*3;const a=rnd(i*3)*6.283,r=18+rnd(i*5)*30;g.beginPath();g.moveTo(128+Math.cos(a)*r,128+Math.sin(a)*r);g.lineTo(128+Math.cos(a+.05)*(r+70),128+Math.sin(a+.05)*(r+70));g.stroke()}});
const flesh=new T.MeshStandardMaterial({map:flT,roughness:.62});
// whole green jackfruit: bumpy ellipsoid
const jg=(()=>{const g=new T.IcosahedronGeometry(1,14),p=g.attributes.position,v=new T.Vector3(),c=[];const pts=[];for(let i=0;i<420;i++){const y=1-2*(i+.5)/420,r=Math.sqrt(1-y*y),a=i*2.39996;pts.push(V(Math.cos(a)*r,y,Math.sin(a)*r))}
 const a1=new T.Color('#5f7f2a'),a2=new T.Color('#b9c465');for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();let m=-1;for(const q of pts){const d=q.dot(v);if(d>m)m=d}const k=cl((Math.acos(Math.min(1,m)))/.105);const h=1+.055*(1-k);p.setXYZ(i,v.x*h*.62,v.y*h*.92,v.z*h*.62);const q=a1.clone().lerp(a2,(1-k)*.9);c.push(q.r,q.g,q.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g})();
const jm=new T.MeshStandardMaterial({vertexColors:true,roughness:.8});
function jack(x,y,z,s,p=F,o={}){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);if(o.rz)g.rotation.z=o.rz;if(o.ry)g.rotation.y=o.ry;p.add(g);add(jg,jm,0,0,0,g);cyl(.06,.26,M('#7a5a34'),0,1.0,0,g,{s:10,r2:.085});return g}
const wg=new T.CylinderGeometry(1,1,.52,18,1,false,0,1.05),wgi=(()=>{const g=new T.BufferGeometry();return g})();
function piece(x,y,z,s,p=F){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);const q=new T.Group();g.add(q);q.position.set(-.27,0,-.47);
 const a=add(wg,[rind,flesh,flesh],0,0,0,q);const sh=(ang)=>{const m=add(new T.PlaneGeometry(1,.52),cream2,Math.sin(ang)*.5,0,Math.cos(ang)*.5,q);m.rotation.y=ang-Math.PI/2;return m};sh(0);sh(1.05);
 for(let i=0;i<3;i++){const an=.28+i*.25;add(new T.SphereGeometry(.085,14,12),core,Math.sin(an)*.56,.235,Math.cos(an)*.56,q).scale.set(1,.5,1.35)}cyl(.13,.53,core,.09,0,.13,q,{s:16});return g}
const cream2=new T.MeshStandardMaterial({color:'#f1e4b5',roughness:.65,side:2});
// 1 receiving
const pal=(x,z)=>box(1.7,.14,1.5,wood,x,.08,z,F);
function crateJ(x,y,z,s){const g=new T.Group();g.position.set(x,y,z);F.add(g);box(1.5,.06,1.2,blueB,0,.03,0,g);for(const q of[-.58,.58]){box(1.5,.22,.05,blueB,0,.2,q,g);box(1.5,.14,.05,blueB,0,.5,q,g)}for(const q of[-.73,.73]){box(.05,.22,1.2,blueB,q,.2,0,g);box(.05,.14,1.2,blueB,q,.5,0,g)}for(let i=0;i<4;i++)jack(-.36+(i%2)*.72,.46,-.28+Math.floor(i/2)*.56,.42,g,{rz:1.25+rnd(i+s)*.5,ry:rnd(i*3+s)*2})}
pal(-14.6,-2.6);crateJ(-14.6,.15,-2.6,1);crateJ(-14.6,.78,-2.6,5);pal(-14.4,-.4);crateJ(-14.4,.15,-.4,9);pal(-12.6,.9);crateJ(-12.6,.15,.9,13);
// 2 peeling
function table(x,z,w,d,p,m=steel){box(w,.07,d,m,x,.98,z,p);for(const a of[-1,1])for(const b of[-1,1])box(.08,.96,.08,steelD,x+a*(w/2-.1),.48,z+b*(d/2-.1),p);box(w-.2,.04,d-.2,steelD,x,.3,z,p)}
table(-10,-1.6,3,1.3,F);jack(-10.9,1.32,-1.7,.36,F,{rz:1.4});jack(-10.3,1.32,-1.95,.34,F,{rz:1.5,ry:1});for(let i=0;i<9;i++){const q=piece(-9.7+(i%3)*.42,1.1+Math.floor(i/6)*.13,-1.85+Math.floor((i%6)/3)*.42,.26);q.rotation.y=rnd(i)*6}
cyl(.42,.8,green,-8.2,.4,-.4,F,{r2:.36});for(let i=0;i<26;i++){const q=box(.2,.03,.13,peelM,-8.2+(rnd(i)-.5)*.55,.78+rnd(i*3)*.12,-.4+(rnd(i*7)-.5)*.55,F);q.rotation.set(rnd(i)*2,rnd(i*2)*3,rnd(i*5)*2)}
// 3/4 tanks
function vat(x,w,wm){const g=new T.Group();g.position.set(x,0,-1.6);F.add(g);const z=1.7;box(w,.08,z,steel,0,.5,0,g);for(const q of[-1,1]){box(w,.72,.07,steel,0,.85,q*z/2,g);box(.07,.72,z,steel,q*w/2,.85,0,g);box(w+.1,.07,.13,steelD,0,1.22,q*z/2,g);box(.13,.07,z+.1,steelD,q*w/2,1.22,0,g);for(const r of[-1,1])box(.1,.5,.1,steelD,q*(w/2-.15),.25,r*(z/2-.15),g)}
 const s=add(new T.PlaneGeometry(w-.1,z-.1,40,24),wm,0,1.08,0,g,{rx:-Math.PI/2,c:false});const ps=[];for(let i=0;i<13;i++){const p=piece((rnd(i*3)-.5)*(w-.8),1.08,(rnd(i*5+1)-.5)*(z-.75),.24,g);ps.push(p)}g.userData={s,ps};return g}
const bl1=vat(-5,3,M('#cfd9a6',{roughness:.12,transparent:true,opacity:.8})),co1=vat(-.6,2.8,M('#5bb4e3',{roughness:.08,transparent:true,opacity:.78}));
box(.5,.7,.24,white,-3.2,2.0,-2.3,F);cyl(.05,1.9,steelD,-3.2,.95,-2.35,F);const clk=add(new T.CircleGeometry(.0,3),white,0,0,0,F);tube([V(-6.3,.7,-2.7),V(-6.3,3.2,-3.2),V(-5,3.6,-3.6),V(-5,6,-6)],.09,steel,F);
const fl=[];for(let i=0;i<7;i++){const q=add(new T.ConeGeometry(.09,.3,10),new T.MeshBasicMaterial({color:i%2?'#ffb02e':'#ff7a1a'}),-5.9+i*.3,.35,-1.3,F,{c:false});fl.push(q)}
// 5 filling: conveyor + cans
box(4.6,.14,.8,steelD,3.9,.92,-1.6,F);for(let i=0;i<4;i++)box(.1,.9,.6,steelD,2+i*1.27,.45,-1.6,F);box(4.6,.05,.05,orange,3.9,1.06,-1.18,F);
const lab=tex(512,128,g=>{g.fillStyle='#7f9a3c';g.fillRect(0,0,512,128);g.fillStyle='#f3e7bb';for(let i=0;i<2;i++){g.beginPath();g.ellipse(128+i*256,64,40,46,0,0,7);g.fill()}g.fillStyle='#5f7f2a';for(let i=0;i<2;i++){g.beginPath();g.ellipse(128+i*256,64,28,36,0,0,7);g.fill()}});
const labM=new T.MeshStandardMaterial({map:lab,roughness:.45});
const NC=12,cans=[];function can(x,y,z,s,p,open){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);cyl(.3,.72,steel,0,.36,0,g,{open:open,s:32});cyl(.306,.5,labM,0,.36,0,g,{open:true,s:32});for(const q of[.02,.71])add(new T.TorusGeometry(.302,.018,8,32),steel,0,q,0,g,{rx:Math.PI/2});if(open){const f=add(new T.CircleGeometry(.29,24),cream,0,.6,0,g,{rx:-Math.PI/2});g.userData.f=f}return g}
for(let i=0;i<NC;i++)cans.push(can(2,1,-1.6,.6,F,true));
{const h=new T.Group();h.position.set(3.9,0,-1.6);F.add(h);add(new T.CylinderGeometry(.85,.2,.9,4,1,true),new T.MeshStandardMaterial({color:'#dfe5ec',metalness:.6,roughness:.35,side:2}),0,2.55,0,h,{ry:.785});cyl(.17,.4,steelD,0,1.95,0,h);box(.12,2.9,.12,navy,-.8,1.45,-.6,h);box(.12,2.9,.12,navy,.8,1.45,-.6,h);box(1.8,.12,.12,navy,0,2.9,-.6,h);for(let i=0;i<10;i++){const q=piece((rnd(i)-.5)*.8,2.95+rnd(i*3)*.15,(rnd(i*7)-.5)*.8,.2,h);q.rotation.y=i}}
// 6 retort
{const g=new T.Group();g.position.set(8.6,0,-2);F.add(g);const b=cyl(1.05,3,steel,0,1.55,0,g,{rz:Math.PI/2,s:56});for(const q of[-1,1]){const d=add(new T.SphereGeometry(1.05,40,16,0,6.3,0,1.571),steel,q*1.5,1.55,0,g,{rz:-q*Math.PI/2});d.scale.y=.38}for(const q of[-1,0,1])cyl(1.09,.1,steelD,q*1.1,1.55,0,g,{rz:Math.PI/2,s:56});for(const q of[-1,1])box(.3,.8,1.6,navy,q,.35,0,g);cyl(.12,.7,steel,-.5,2.85,0,g);cyl(.24,.1,red,-.5,3.2,0,g,{s:24});tube([V(.6,2.5,0),V(.6,3.4,0),V(1.6,3.9,-1),V(1.6,6.4,-2)],.1,steel,g);cyl(.27,.08,white,.55,1.75,1.08,g,{rx:Math.PI/2});box(.03,.2,.02,red,.6,1.82,1.13,g,{rz:-.6})}
export const VALVE=V(8.1,3.3,-2);
// 7 packing
pal(13.2,-2.4);for(let i=0;i<12;i++){const q=box(.74,.5,.66,kraft,12.8+(i%2)*.8,.42+Math.floor(i/4)*.52,-2.75+(Math.floor(i/2)%2)*.7,F);box(.3,.2,.01,M('#7f9a3c'),12.8+(i%2)*.8,.42+Math.floor(i/4)*.52,-2.41+(Math.floor(i/2)%2)*.7,F)}
table(12.8,.3,2.4,1.1,F,M('#e8d9bf',{roughness:.6}));for(let i=0;i<5;i++)can(12.1+(i%3)*.42,1.02,.15+Math.floor(i/3)*.42,.55,F,false);{const g=new T.Group();g.position.set(13.5,1.02,.3);F.add(g);box(.7,.02,.55,kraft,0,.01,0,g);for(const q of[-.35,.35])box(.02,.34,.55,kraft,q,.17,0,g);for(const q of[-.27,.27])box(.7,.34,.02,kraft,0,.17,q,g);can(-.15,.03,0,.45,g);can(.15,.03,.02,.45,g)}
// inspection table (front)
const IT=new T.Group();IT.position.set(0,0,4.6);sc.add(IT);table(0,0,3,1.05,IT);const tray=[];for(let i=0;i<4;i++){const t=new T.Group();IT.add(t);cyl(.42,.05,white,0,1.05,0,t,{s:48});const r=add(new T.TorusGeometry(.42,.025,10,48),new T.MeshBasicMaterial({color:'#9AA3B2'}),0,1.08,0,t,{rx:Math.PI/2,c:false});const p=piece(0,1.3,0,.36,t);p.rotation.x=.5;tray.push({t,r,p})}
export const PIECE=V(0,1.35,4.6);
// big hero fruit + cans
const HR=new T.Group();HR.position.set(0,0,4.6);sc.add(HR);table(0,0,2.6,1.1,HR);jack(-.55,1.62,0,.72,HR,{rz:.12});{const p=piece(.42,1.16,.28,.36,HR);p.rotation.y=.6}can(.72,1.02,-.18,.95,HR,false);can(.2,1.02,-.34,.95,HR,false);
// truck
function wheel(x,y,z,r,w,p){const g=new T.Group();g.position.set(x,y,z);p.add(g);cyl(r,w,rub,0,0,0,g,{rx:Math.PI/2,s:40});cyl(r*.52,w+.04,steel,0,0,0,g,{rx:Math.PI/2,s:28})}
const Tr=new T.Group();Tr.position.set(-21.6,0,-1);sc.add(Tr);box(6.4,.25,2.4,steelD,0,.95,0,Tr);for(const q of[-1.17,1.17]){box(6.4,.7,.08,green,0,1.4,q,Tr)}box(.08,.7,2.4,green,-3.2,1.4,0,Tr);for(let i=0;i<14;i++)jack(-2.6+(i%7)*.86,1.65,-.55+Math.floor(i/7)*1.1,.56,Tr,{rz:1.2+rnd(i)*.5,ry:rnd(i*3)*2});box(1.8,2.1,2.3,navy,-4.4,1.6,0,Tr);box(.05,.8,2,M('#8ec3e6',{roughness:.15}),-5.32,2,0,Tr);for(const x of[-4.4,-1.2,1.7])for(const z of[-1,1])wheel(x,.5,z,.5,.3,Tr);
box(9,.05,5,M('#8d97a1',{roughness:.95}),-21.4,-.03,-1,sc,{c:false});
// jackfruit trees outside
// trees
for(let i=0;i<60;i++){let x=-34+rnd(i*3)*95,z=(rnd(i*7)>.45?-1:1)*(13+rnd(i*5)*34);if(z>0&&x>-22)z+=26;const h=1.2+rnd(i)*1.4,g=new T.Group();g.position.set(x,0,z);sc.add(g);cyl(.13,h,wood,0,h/2,0,g,{s:8});const m=M(['#7fae62','#93bd70','#6fa05c'][i%3],{roughness:1});add(new T.IcosahedronGeometry(.9+rnd(i+1)*.5,1),m,0,h+.6,0,g);add(new T.IcosahedronGeometry(.7,1),m,.4,h+1.3,.1,g)}
// stage pads
const PX=[[-14.2,-1],[-10,-1.5],[-5,-1.6],[-.6,-1.6],[3.9,-1.6],[8.6,-2],[13,-1.2]],pads=[];PX.forEach(([x,z],i)=>{const m=add(new T.RingGeometry(1.75,2.05,64),new T.MeshBasicMaterial({color:'#E4570B',transparent:true,opacity:0,depthTest:false}),x,.25,z,sc,{rx:-Math.PI/2,c:false});m.renderOrder=5;pads.push(m)});
export const STAGE=PX.map(([x,z])=>V(x,1.2,z));
// people
function man(o){const g=new T.Group();const sk=M('#d9a679',{roughness:.8});const b=add(new T.CapsuleGeometry(.29,.62,8,20),o.top,0,1.18,0,g);b.scale.z=.72;for(const q of[-.13,.13]){add(new T.CapsuleGeometry(.115,.62,6,14),o.leg,q,.44,0,g);box(.17,.1,.32,dark,q,.05,.05,g)}add(new T.SphereGeometry(.205,28,24),sk,0,1.92,0,g).scale.set(.92,1.08,.95);cyl(.09,.16,sk,0,1.69,0,g);
 for(const q of[-.075,.075])add(new T.SphereGeometry(.022,10,10),dark,q,1.95,.186,g);const nose=add(new T.SphereGeometry(.03,10,10),sk,0,1.9,.2,g);
 const arms=[];for(const q of[-1,1]){const a=new T.Group();a.position.set(q*.35,1.52,0);g.add(a);add(new T.CapsuleGeometry(.085,.46,6,14),o.top,0,-.27,0,a);add(new T.SphereGeometry(.085,14,14),sk,0,-.6,0,a);arms.push(a)}
 if(o.hat=='cap'){const c=add(new T.SphereGeometry(.235,28,16,0,6.3,0,1.45),white,0,1.96,-.01,g)}if(o.hat=='helmet'){add(new T.SphereGeometry(.245,28,16,0,6.3,0,1.5),o.hc,0,1.97,0,g);cyl(.29,.03,o.hc,0,1.985,.04,g)}if(o.hat=='hair')add(new T.SphereGeometry(.222,28,16,0,6.3,0,1.5),dark,0,1.96,-.03,g);
 if(o.vest){for(const y of[.98,1.28])cyl(.3,.06,M('#fff6b0',{emissive:'#6b6420'}),0,y,0,g).scale.z=.75}if(o.clip){const c=box(.34,.46,.03,white,0,-.56,.16,arms[1],{rx:-.5});box(.34,.05,.05,orange,0,-.36,.05,arms[1])}
 g.userData={arms};return g}
const apr=M('#ffffff',{roughness:.7}),wh=M('#f4f6f8',{roughness:.35}),bl=M('#4a5565');
function ppl(list){const g=new T.Group();sc.add(g);list.forEach(([o,x,zz,ry])=>{const p=man(o);p.position.set(x,0,zz);p.rotation.y=ry;g.add(p);if(o.apron){const a=box(.46,.86,.03,o.apron,0,1.0,.225,p);box(.5,.05,.05,navy,0,1.12,.225,p)}});return g}
const gT=M('#1f8f86',{roughness:.8}),bT=M('#2f6fb5',{roughness:.8}),oT=M('#E4570B',{roughness:.8}),pT=M('#5B45C9',{roughness:.8});
const wA={top:gT,leg:navy,hat:'cap',apron:apr},wB={top:bT,leg:navy,hat:'cap',apron:apr};
const IN=ppl([[wA,0,3.62,0]]);
const LINE=ppl([[wB,-12.6,-1.0,-1.2],[wA,-10.2,-2.75,0],[wB,-8.7,-1.5,-1.57],[wA,-3.0,-1.0,-1.2],[wB,3.0,-2.75,.2],[wA,10.6,-.6,-2.4],[wB,12.4,-.75,.1]]);
const TM=ppl([[{top:oT,leg:navy,hat:'hair'},-1.35,4.35,.55],[{top:bT,leg:bl,hat:'hair'},-.45,3.85,.15],[{top:gT,leg:navy,hat:'hair'},.5,3.85,-.15],[{top:pT,leg:bl,hat:'hair'},1.4,4.35,-.55]]);
const TR=ppl([[{top:oT,leg:navy,hat:'helmet',hc:wh,clip:1},-1.1,4.4,.75],[wA,.25,3.9,-.5],[wB,1.0,4.25,-.7],[wA,1.75,4.7,-.95]]);
const RS=ppl([[{top:white,leg:bl,hat:'hair'},-1.35,4.35,.25],[{top:bT,leg:bl,hat:'hair',clip:1},-.45,4.0,.05],[{top:M('#7b8fa6'),leg:navy,hat:'hair'},.5,4.0,-.05],[{top:white,leg:navy,hat:'hair'},1.4,4.35,-.25]]);
// trail token = glowing piece
const tkc=new T.CatmullRomCurve3([V(-19,2.6,-1),V(-14.2,2.4,-1),V(-12,3.4,-1.2),V(-10,2.2,-1.5),V(-7.5,3.4,-1.6),V(-5,2.1,-1.6),V(-2.8,3.4,-1.6),V(-.6,2.1,-1.6),V(1.6,3.4,-1.6),V(3.9,3.7,-1.2),V(6.2,3.9,-1.6),V(8.6,3.4,-1.6),V(10.8,3.6,-1.4),V(13,2.6,-1.2)]);const tkL=[0,1/13,3/13,5/13,7/13,9/13,11/13,1];
const glT=tex(128,128,g=>{const a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(.25,'rgba(255,190,90,.75)');a.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=a;g.fillRect(0,0,128,128)});
const spr=(m,o={})=>{const s=new T.Sprite(new T.SpriteMaterial({map:m,transparent:true,depthWrite:false,opacity:0,...o}));sc.add(s);return s};
const trail=[];for(let i=0;i<46;i++)trail.push(spr(glT,{depthTest:false,blending:T.NormalBlending}));
const stT=tex(128,128,g=>{const a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'rgba(255,255,255,.85)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,128,128)});
const steam=[];for(let i=0;i<54;i++)steam.push(spr(stT));
const bub=new T.InstancedMesh(new T.SphereGeometry(1,8,8),M('#ffffff',{roughness:.15,transparent:true,opacity:.75}),90);F.add(bub);
// ---- second stage: 8x8x7 risk cube, 100 tiles
const s2=new T.Scene();s2.background=new T.Color('#dcebf8');s2.environment=sc.environment;s2.environmentIntensity=.75;s2.add(new T.HemisphereLight('#ffffff','#b9cbe0',1.1));const l2=new T.DirectionalLight('#fff1da',2.6);l2.position.set(6,13,9);l2.castShadow=true;l2.shadow.mapSize.set(2048,2048);l2.shadow.normalBias=.03;Object.assign(l2.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});l2.shadow.camera.updateProjectionMatrix();s2.add(l2);
const c2=new T.PerspectiveCamera(34,9/16,.1,200);
const flo=new T.Mesh(new T.PlaneGeometry(120,120),new T.ShadowMaterial({opacity:.16}));flo.rotation.x=-Math.PI/2;flo.position.y=-3.55;flo.receiveShadow=true;s2.add(flo);
const VG=new T.Group();s2.add(VG);const vx=new T.InstancedMesh(new T.BoxGeometry(.8,.8,.8),new T.MeshStandardMaterial({color:'#fff',roughness:.35,metalness:.05}),448);vx.castShadow=vx.receiveShadow=true;VG.add(vx);{const a=new T.Color('#ffb35c'),b=new T.Color('#d23b06');for(let i=0;i<448;i++){const l=Math.floor(i/64);vx.setColorAt(i,col.copy(a).lerp(b,l/6).offsetHSL(0,0,(rnd(i)-.5)*.05))}}
const TG=new T.Group();s2.add(TG);const tG=new T.MeshStandardMaterial({color:'#12a27b',roughness:.4}),tR=new T.MeshStandardMaterial({color:'#dc4a1c',roughness:.4}),tS=new T.MeshStandardMaterial({color:'#f4f8fb',roughness:.5});const tiles=[];for(let i=0;i<100;i++){const m=new T.Mesh(new T.BoxGeometry(.8,.8,.16),[tS,tS,tS,tS,tG,tR]);m.castShadow=m.receiveShadow=true;m.position.set((4.5-i%10)*.9,(4.5-Math.floor(i/10))*.9,0);TG.add(m);tiles.push(m)}
export function vproj(x,y,z){return(p=>[(p.x+1)*540,(1-p.y)*960])(VG.localToWorld(V(x,y,z)).project(c2))}
export function stage2(t,o){VG.visible=o.vox!=null;TG.visible=!!o.tiles;flo.visible=VG.visible;
 if(o.vox!=null){c2.fov=34;c2.position.set(0,11,36);c2.lookAt(0,o.ly??.4,0);VG.rotation.y=.62+(o.spin||0);VG.updateMatrixWorld();const n=o.vox;for(let i=0;i<448;i++){const l=Math.floor(i/64),r=Math.floor(i%64/8),q=i%8;const k=cl((n-i)/14),e=1-Math.pow(1-k,3),b=o.burst||0;m4.compose(V((q-3.5)*.88*(1+b),(l-3)*.88*(1+b)+(1-e)*5,(r-3.5)*.88*(1+b)),q0,V(e||.0001,e||.0001,e||.0001));vx.setMatrixAt(i,m4)}vx.instanceMatrix.needsUpdate=true}
 if(o.tiles){c2.fov=34;c2.position.set(Math.sin(t*.5)*2,.6,33.5);c2.lookAt(0,o.ly??-.4,0);tiles.forEach((m,i)=>{const a=o.tiles(i);m.rotation.y=a.r;m.scale.setScalar(a.s);m.position.z=Math.sin(a.r)*.7*(a.r>.01&&a.r<3.13?1:0)})}
 c2.updateProjectionMatrix();c2.updateMatrixWorld();if(!window.NO3D)R.render(s2,c2)}
// ---- per-frame
export function frame(t,cp,o){
 const sh=o.shake??1,q=o.quake||0;cam.fov=cp[6];cam.position.set(cp[0]+Math.sin(t*1.1)*.018*sh+q*Math.sin(t*71)*.09,cp[1]+Math.sin(t*1.7)*.012*sh+q*Math.sin(t*83+1)*.09,cp[2]+Math.cos(t*.9)*.015*sh);cam.lookAt(cp[3],cp[4],cp[5]);cam.rotateZ((o.roll||0));cam.updateProjectionMatrix();cam.updateMatrixWorld();
 const far=cam.position.distanceTo(V(cp[3],cp[4],cp[5]));const sz=cl(far*.95,7,34);const s=sun.shadow.camera;if(Math.abs(s.right-sz)>.5){s.left=s.bottom=-sz;s.right=s.top=sz;s.near=1;s.far=140;s.updateProjectionMatrix()}const tx=V(cp[3],0,cp[5]);sun.target.position.copy(tx);sun.position.set(tx.x-12,tx.y+44,tx.z+(o.inside?24:20));
 const ins=!!o.inside;beams.visible=roof.visible=ins;sc.fog.near=ins?20:60;sc.fog.far=ins?80:190;
 IT.visible=!!o.insp;IN.visible=!!o.insp&&!o.noman;HR.visible=!!o.hero;TM.visible=!!o.team;TR.visible=!!o.train;RS.visible=!!o.rs;
 [IN,LINE,TM,TR,RS].forEach((g,j)=>g.visible&&g.children.forEach((p,i)=>{const a=p.userData.arms,br=Math.sin(t*1.6+i*2+j)*.012,tl=Math.max(0,Math.sin(t*1.25-i*1.6));p.scale.set(1,1+br*.5,1);a[0].rotation.set(-.12+Math.sin(t*1.3+i)*.06,0,-.12);a[1].rotation.set(-.12,0,.12);
  if(j==0){const w=o.work??0;a[0].rotation.set(-.95-.12*Math.sin(t*3)*w,0,.28);a[1].rotation.set(-.95-.12*Math.sin(t*3+2)*w,0,-.28)}if(j==1){a[0].rotation.x=a[1].rotation.x=-.95+Math.sin(t*3.1+i)*.16}if(j==2){a[1].rotation.x=-.2-1.0*tl;a[1].rotation.z=.12+.2*tl}if(j==3){if(i==0){a[1].rotation.set(-1.45+Math.sin(t*2.4)*.12,0,-.35);a[0].rotation.set(-1.0,0,.35)}}if(j==4&&i==1){a[1].rotation.set(-1.05,0,-.13);a[0].rotation.set(-1.0+Math.sin(t*5)*.06,0,.35)}}));
 // inspection pieces
 const np=o.np||1;tray.forEach((q,i)=>{q.t.visible=i<np;q.t.position.x=np==1?0:(i-1.5)*.92*-1;q.t.scale.setScalar(np==1?1.25:.92);q.t.position.y=np==1?-.25*1.02:.08;q.p.rotation.y=(o.pr??t*.9)+i*1.3;const l=o.lift?.[i]??0;q.p.position.y=1.32+l+.02*Math.sin(t*2+i);q.r.material.color.set(o.ring?.[i]||'#9AA3B2')});
 // vats
 const hot=o.hot??.7;[[bl1,1],[co1,.35]].forEach(([g,a],j)=>{const p=g.userData.s.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,(j?.018:.02+.035*hot)*(Math.sin(x*5+t*4.2)+.7*Math.sin(y*7.4+t*5.3+x*3)))}p.needsUpdate=true;g.userData.s.geometry.computeVertexNormals();const so=j?0:(o.soft||0);g.userData.ps.forEach((q,i)=>{q.position.y=1.12+.05*Math.sin(t*2.6*a+i*1.7)-so*.03;q.rotation.set(.35*Math.sin(t*1.5*a+i),i+t*.25*a,.35*Math.cos(t*1.3*a+i*2));q.scale.set(.26*(1+so*.12),.26*(1-so*.45),.26*(1+so*.12))})});
 fl.forEach((f,i)=>f.scale.set(1,.7+.5*Math.abs(Math.sin(t*11+i*2)),1));
 steam.forEach((s,i)=>{const k=(t*.2+i/54)%1;s.position.set(-5+(rnd(i)-.5)*2.7+Math.sin(t*.7+i)*.3,1.15+k*3.6,-1.6+(rnd(i*3)-.5)*1.4);const z=.7+k*2.3;s.scale.set(z,z,1);s.material.opacity=(o.st??.34)*Math.sin(Math.PI*Math.pow(k,.7))*hot});
 for(let i=0;i<90;i++){const k=(t*(1.1+rnd(i))+rnd(i*5))%1,r=(.018+.03*rnd(i*7))*(k<.85?k/.85:0)*hot;m4.compose(V(-5+(rnd(i*3+Math.floor(t*(1.1+rnd(i))+rnd(i*5)))-.5)*2.6,1.1,-1.6+(rnd(i*11+Math.floor(t*(1.1+rnd(i))+rnd(i*5)))-.5)*1.4),q0,V(r+1e-4,r+1e-4,r+1e-4));bub.setMatrixAt(i,m4)}bub.instanceMatrix.needsUpdate=true;
 cans.forEach((g,i)=>{const k=((t*.16+i/NC)%1);g.position.x=1.7+k*4.4;g.userData.f.visible=k>.5});
 const T0=o.tok;trail.forEach((s,i)=>{s.visible=T0!=null;if(T0==null)return;const v=Math.max(0,T0-i*.018*(1+i*.02)),n=Math.floor(v),f=v-n,k=n>=7?1:tkL[n]+(tkL[n+1]-tkL[n])*f;s.position.copy(tkc.getPoint(cl(k)));const z=(i?1.5:3.4)*(1-i/50);s.scale.set(z,z,1);s.material.opacity=i?.55*(1-i/46):1});
 pads.forEach((p,i)=>{p.material.opacity=(o.pads?.[i]||0)*.95;p.scale.setScalar(1+.03*Math.sin(t*3+i));p.visible=p.material.opacity>.01;p.material.color.set(o.padc?.[i]||'#E4570B')});
 if(!window.NO3D)R.render(sc,cam)}
export function proj(v){const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960,p.z]}
export const P3=(x,y,z)=>proj(V(x,y,z));
export function paint(){}
R.setSize(1080,1920,false);
