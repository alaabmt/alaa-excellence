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
const steel=M('#d5dae1',{metalness:.95,roughness:.24}),steelD=M('#8f99a8',{metalness:.9,roughness:.36}),white=M('#f6f8fa'),wall=M('#eef4f8'),conc=M('#c9ced2'),concD=M('#9da5ab'),orange=M('#E4570B',{roughness:.45}),navy=M('#0B2F5C',{roughness:.5}),teal=M('#0B7A70',{roughness:.45}),wood=M('#b98d5e'),grass=M('#a9c98c',{roughness:1}),dark=M('#27303c');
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
// racks
const cart=new T.InstancedMesh(new T.BoxGeometry(1,1,1),M('#fff',{roughness:.92}),260);cart.castShadow=cart.receiveShadow=true;F.add(cart);let nc=0;const cc=['#c99a63','#d9b283','#b98550','#e4cfae','#8fb4d8'];
export const BIN=V(-4,1.62,-4.95);
function rack(z,face){for(let i=0;i<=6;i++)for(const q of[-.5,.5])box(.1,4.7,.1,navy,-11+i*2,2.35,z+q,F);
 [.22,1.38,2.62,3.8].forEach((y,l)=>{for(const q of[-.5,.5])box(12.1,.13,.07,orange,-5,y,z+q,F);box(12,.04,1,M('#dfe6ec'),-5,y+.05,z,F);
  for(let b=0;b<6;b++){const x0=-10+b*2;if(l==1&&face){for(let k=-1;k<2;k++)bin(x0+k*.62,y+.07,z+.12*face,b*3+k,Math.abs(x0+k*.62-BIN.x)<.45&&false)}
   else for(let k=-1;k<2;k++){if(rnd(b*7+k+l*3+z)<.1)continue;const w=.42+rnd(b+k*3+l)*.14,h=.42+rnd(b*3+k+l*5)*.42,d=.6+rnd(k+l)*.2;m4.compose(V(x0+k*.6,y+.07+h/2,z),q0,V(w,h,d));cart.setMatrixAt(nc,m4);cart.setColorAt(nc,col.set(cc[Math.floor(rnd(nc*3+1)*5)]));nc++}}})}
const gear=(p,x,y,z,s,m)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);cyl(.5,.24,m,0,0,0,g,{s:28});for(let i=0;i<10;i++){const a=i*.6283;box(.2,.24,.16,m,Math.cos(a)*.54,0,Math.sin(a)*.54,g,{ry:-a})}cyl(.18,.26,dark,0,0,0,g,{s:20});return g};
let spare;function bin(x,y,z,i){const g=new T.Group();g.position.set(x,y,z);F.add(g);const tgt=Math.abs(x-BIN.x)<.2;const m=tgt?orange:blueB;box(.54,.03,.7,m,0,.015,0,g);box(.03,.36,.7,m,-.265,.18,0,g);box(.03,.36,.7,m,.265,.18,0,g);box(.54,.36,.03,m,0,.18,-.34,g);box(.54,.16,.03,m,0,.08,.34,g);box(.3,.09,.01,white,0,.09,.36,g);
 if(tgt){spare=gear(g,0,.16,.02,.34,steel);return}
 const t=((i%4)+4)%4;if(t==0)gear(g,0,.17,.05,.34,steelD);if(t==1)for(let k=0;k<6;k++)cyl(.055,.5,steel,-.15+(k%3)*.15,.09+Math.floor(k/3)*.11,.03,g,{rx:Math.PI/2,s:14});if(t==2)for(let k=0;k<3;k++)add(new T.TorusGeometry(.15,.045,12,28),dark,0,.07+k*.09,.05,g,{rx:Math.PI/2});if(t==3)for(let k=0;k<4;k++)box(.19,.17,.24,kraft,-.11+(k%2)*.22,.11,-.1+Math.floor(k/2)*.27,g)}
rack(-5.1,1);rack(-1.7,0);cart.count=nc;cart.instanceColor.needsUpdate=true;
// receiving: truck + pallets
function wheel(x,y,z,r,w,p,hub=yel){const g=new T.Group();g.position.set(x,y,z);p.add(g);cyl(r,w,rub,0,0,0,g,{rx:Math.PI/2,s:40});cyl(r*.52,w+.04,hub,0,0,0,g,{rx:Math.PI/2,s:28});for(let i=0;i<18;i++){const a=i/18*6.283;box(r*.16,r*.09,w+.02,rub,Math.cos(a)*r,Math.sin(a)*r,0,g,{rz:a})}return g}
const Tr=new T.Group();Tr.position.set(-21.6,0,2.2);sc.add(Tr);box(6.4,.25,2.4,steelD,0,.95,0,Tr);box(6.4,.08,2.4,M('#eef3f7'),0,3.55,0,Tr);box(6.4,2.5,.08,white,0,2.3,-1.17,Tr);box(6.4,2.5,.08,white,0,2.3,1.17,Tr);box(.08,2.5,2.4,white,-3.2,2.3,0,Tr);box(6.42,.35,.02,orange,0,1.5,1.22,Tr);box(1.8,2.1,2.3,navy,-4.4,1.6,0,Tr);box(.05,.8,2,M('#8ec3e6',{roughness:.15}),-5.32,2,0,Tr);for(const x of[-4.4,-1.2,1.7])for(const z of[-1,1])wheel(x,.5,z,.5,.3,Tr,steel);
function pallet(x,z,n,s,p=F){box(1.25,.13,1.1,wood,x,.075,z,p);for(let i=0;i<n;i++){box(.56,.46,.5,M(cc[(i+s)%4],{roughness:.92}),x-.3+(i%2)*.6,.38+Math.floor(i/4)*.47,z-.26+(Math.floor(i/2)%2)*.53,p);}}
pallet(-14.6,.6,8,0);pallet(-14.5,2.5,6,1);pallet(-12.6,4.6,8,2);pallet(-19.5,2.2,4,1);box(2.6,.08,2.2,steelD,-17.4,.55,2.2,sc,{rz:.33});
// packing bench
function bench(x,z,w,p){box(w,.09,1.15,M('#e8d9bf',{roughness:.6}),x,.95,z,p);for(const a of[-1,1])for(const b of[-.45,.45])box(.08,.95,.08,navy,x+a*(w/2-.12),.47,z+b,p);box(w-.2,.04,.9,steelD,x,.3,z,p)}
bench(4.2,.9,3.2,F);for(const[a,b,s]of[[3.2,.8,.5],[5.2,1.0,.42]])box(s,s*.75,s,kraft,a,1+s*.375,b,F);cyl(.12,.07,M('#e0b25a'),4.75,1.03,1.25,F,{s:24});
const openB=new T.Group();openB.position.set(4.15,1,.95);F.add(openB);box(.62,.02,.5,kraft,0,.01,0,openB);for(const q of[-.31,.31])box(.02,.36,.5,kraft,q,.18,0,openB);for(const q of[-.25,.25])box(.62,.36,.02,kraft,0,.18,q,openB);box(.62,.02,.24,kraft,0,.4,.36,openB,{rx:.5});box(.62,.02,.24,kraft,0,.4,-.36,openB,{rx:-.5});gear(openB,0,.17,0,.38,steel);
// issue counter + screen
box(.9,1.05,3.8,M('#f1f6fa'),10.4,.52,1.0,F);box(1.1,.07,4,navy,10.4,1.08,1.0,F);box(.03,.18,3.8,orange,10.86,.75,1.0,F,{c:false});
const scr=document.createElement('canvas');scr.width=960;scr.height=600;const scT=new T.CanvasTexture(scr);scT.colorSpace=T.SRGBColorSpace;scT.anisotropy=8;
const Mo=new T.Group();Mo.position.set(10.35,1.12,.2);Mo.rotation.y=.25;F.add(Mo);box(1.36,.88,.06,dark,0,.72,0,Mo);const sp=add(new T.PlaneGeometry(1.28,.8),new T.MeshBasicMaterial({map:scT,toneMapped:false}),0,.72,.035,Mo,{c:false});box(.1,.3,.08,dark,0,.2,-.03,Mo);box(.5,.03,.3,dark,0,.02,0,Mo);box(.95,.03,.3,M('#e6ebf0'),0,.02,.45,Mo);
export function paint(){const g=scr.getContext('2d');g.direction='rtl';g.fillStyle='#f5faff';g.fillRect(0,0,960,600);g.fillStyle='#0B2F5C';g.fillRect(0,0,960,120);g.fillStyle='#fff';g.font='700 58px P';g.textAlign='center';g.fillText('سجلّ المخزون',480,80);g.textAlign='right';g.fillStyle='#16202E';g.font='700 66px P';g.fillText('قطعة غيار',890,230);g.font='600 46px P';g.fillStyle='#47505F';g.fillText('الحالة في النظام',890,320);g.fillStyle='#0B7A70';g.beginPath();g.roundRect(70,370,820,160,30);g.fill();g.fillStyle='#fff';g.font='700 92px P';g.textAlign='center';g.fillText('موجودة ✓',480,484);scT.needsUpdate=true}
// delivery van + road + mine
box(17,.05,5.2,M('#8d97a1',{roughness:.95}),23.6,-.03,1.8,sc,{c:false});for(let i=0;i<6;i++)box(1.2,.012,.14,white,17.2+i*2.6,.01,1.8,sc,{c:false});
const Vn=new T.Group();sc.add(Vn);box(3.1,1.9,1.9,white,-.5,1.45,0,Vn);box(1.3,1.15,1.86,white,1.6,1.05,0,Vn);{const w=box(.9,.8,1.75,M('#7fb3d8',{roughness:.12}),1.28,1.85,0,Vn,{rz:-.0})}box(3.12,.3,1.93,orange,-.5,1.1,0,Vn);box(.06,.2,1.5,dark,2.27,.65,0,Vn);for(const x of[-1.35,1.45])for(const z of[-.85,.85])wheel(x,.4,z,.4,.24,Vn,steel);for(const z of[-.65,.65])box(.05,.18,.26,new T.MeshBasicMaterial({color:'#fff6d0'}),2.27,1.05,z,Vn);
const Mn=new T.Group();Mn.position.set(40,0,-.5);sc.add(Mn);add(new T.CylinderGeometry(10.5,11.5,.12,56),M('#d9bd8d',{roughness:1}),0,-.03,0,Mn,{c:false});
for(let i=0;i<34;i++){const a=rnd(i)*6.283,r=6.8+rnd(i*3)*3.2;if(Math.cos(a)<-.55||Math.sin(a)>.35)continue;const s=.35+rnd(i*5)*1.2;add(new T.IcosahedronGeometry(s,0),M(['#b59a6c','#a38a60','#c6aa79'][i%3],{roughness:1,flatShading:true}),Math.cos(a)*r,s*.45,Math.sin(a)*r,Mn,{ry:i})}
for(const[x,z,r,h]of[[4.5,-8,5.5,5.2],[-2.5,-9.5,4.6,3.9],[10,-4.5,4.5,4.3]])add(new T.ConeGeometry(r,h,9),M('#bfa172',{roughness:1,flatShading:true}),x,h/2-.1,z,Mn);
// haul truck, one front wheel off: waiting for a spare part
const H=new T.Group();H.position.set(0,0,.3);H.rotation.y=-.35;Mn.add(H);box(6.2,.7,1.9,dark,0,1.75,0,H);box(2.1,1.5,3,yel,2.6,2.3,0,H);box(1.5,1.35,1.3,yel,2.35,3.75,.8,H);box(.06,.8,1.05,M('#7fb3d8',{roughness:.1}),3.12,3.85,.8,H);box(1.1,.7,.06,M('#7fb3d8',{roughness:.1}),2.35,3.9,1.47,H);box(2.2,.1,3.2,steelD,2.6,3.08,0,H);for(let i=0;i<5;i++)box(.07,1,.1,dark,3.68,2.2,-1+i*.45,H);
{const b=new T.Group();b.position.set(-1.35,3.1,0);b.rotation.z=-.06;H.add(b);box(4.8,.22,3.3,yel,0,0,0,b);for(const z of[-1.6,1.6])box(4.8,1.3,.16,yel,0,.65,z,b);box(.18,1.6,3.3,yel,2.3,.8,0,b);box(1.9,.14,3.3,yel,3.1,1.62,0,b);for(const z of[-1.7,1.7])for(let i=0;i<4;i++)box(.16,1.35,.1,M('#d99a10'),-1.9+i*1.2,.62,z,b);for(let i=0;i<16;i++)add(new T.IcosahedronGeometry(.4+rnd(i)*.4,0),M('#a38a60',{roughness:1,flatShading:true}),-1.9+rnd(i*3)*3.7,.65+rnd(i*7)*.45,-1.1+rnd(i*5)*2.2,b)}
wheel(-1.9,1.35,1.45,1.35,.9,H);wheel(-1.9,1.35,-1.45,1.35,.9,H);wheel(2.4,1.35,-1.45,1.35,.8,H);cyl(.42,.5,steel,2.4,1.35,1.2,H,{rx:Math.PI/2});for(let i=0;i<8;i++){const a=i*.785;cyl(.05,.2,steelD,2.4+Math.cos(a)*.3,1.35+Math.sin(a)*.3,1.5,H,{rx:Math.PI/2,s:8})}
box(.8,1.0,.7,red,1.35,.5,1.15,H);cyl(.16,.5,steel,1.35,1.2,1.15,H);{const w=wheel(5.2,.42,2.6,1.3,.8,H);w.rotation.x=Math.PI/2}
const bea=cyl(.17,.3,new T.MeshBasicMaterial({color:'#ff3b1f'}),2.35,4.6,.8,H);const halo=new T.Sprite(new T.SpriteMaterial({map:tex(128,128,g=>{const a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'rgba(255,70,30,.95)');a.addColorStop(.35,'rgba(255,70,30,.35)');a.addColorStop(1,'rgba(255,70,30,0)');g.fillStyle=a;g.fillRect(0,0,128,128)}),transparent:true,depthWrite:false}));halo.position.copy(bea.position);H.add(halo);
for(const[x,z]of[[3.9,3.6],[1.4,4.2],[-1.3,3.9],[6.3,1.0]]){add(new T.ConeGeometry(.2,.62,20),orange,x,.36,z,H);cyl(.135,.1,white,x,.38,z,H,{r2:.105,s:20});box(.46,.05,.46,dark,x,.03,z,H)}
// trees
for(let i=0;i<60;i++){let x=-34+rnd(i*3)*95,z=(rnd(i*7)>.45?-1:1)*(13+rnd(i*5)*34);if(z>0&&x>-22)z+=26;if(Math.hypot(x-40,z)<14)z-=16;const h=1.2+rnd(i)*1.4,g=new T.Group();g.position.set(x,0,z);sc.add(g);cyl(.13,h,wood,0,h/2,0,g,{s:8});const m=M(['#7fae62','#93bd70','#6fa05c'][i%3],{roughness:1});add(new T.IcosahedronGeometry(.9+rnd(i+1)*.5,1),m,0,h+.6,0,g);add(new T.IcosahedronGeometry(.7,1),m,.4,h+1.3,.1,g)}
// stage pads
const PX=[[-14.4,1.8],[-5,-3.4],[4.2,1.6],[10.6,1.6],[19.6,1.8]],pads=[];PX.forEach(([x,z],i)=>{const m=add(new T.RingGeometry(2.35,2.75,64),new T.MeshBasicMaterial({color:'#E4570B',transparent:true,opacity:0,depthTest:false}),x,.25,z,sc,{rx:-Math.PI/2,c:false});m.renderOrder=5;pads.push(m)});
export const STAGE=PX.map(([x,z])=>V(x,1.2,z));
// people
function man(o){const g=new T.Group();const sk=M('#d9a679',{roughness:.8});const b=add(new T.CapsuleGeometry(.29,.62,8,20),o.top,0,1.18,0,g);b.scale.z=.72;for(const q of[-.13,.13]){add(new T.CapsuleGeometry(.115,.62,6,14),o.leg,q,.44,0,g);box(.17,.1,.32,dark,q,.05,.05,g)}add(new T.SphereGeometry(.205,28,24),sk,0,1.92,0,g).scale.set(.92,1.08,.95);cyl(.09,.16,sk,0,1.69,0,g);
 for(const q of[-.075,.075])add(new T.SphereGeometry(.022,10,10),dark,q,1.95,.186,g);const nose=add(new T.SphereGeometry(.03,10,10),sk,0,1.9,.2,g);
 const arms=[];for(const q of[-1,1]){const a=new T.Group();a.position.set(q*.35,1.52,0);g.add(a);add(new T.CapsuleGeometry(.085,.46,6,14),o.top,0,-.27,0,a);add(new T.SphereGeometry(.085,14,14),sk,0,-.6,0,a);arms.push(a)}
 if(o.hat=='cap'){const c=add(new T.SphereGeometry(.235,28,16,0,6.3,0,1.45),white,0,1.96,-.01,g)}if(o.hat=='helmet'){add(new T.SphereGeometry(.245,28,16,0,6.3,0,1.5),o.hc,0,1.97,0,g);cyl(.29,.03,o.hc,0,1.985,.04,g)}if(o.hat=='hair')add(new T.SphereGeometry(.222,28,16,0,6.3,0,1.5),dark,0,1.96,-.03,g);
 if(o.vest){for(const y of[.98,1.28])cyl(.3,.06,M('#fff6b0',{emissive:'#6b6420'}),0,y,0,g).scale.z=.75}if(o.clip){const c=box(.34,.46,.03,white,0,-.56,.16,arms[1],{rx:-.5});box(.34,.05,.05,orange,0,-.36,.05,arms[1])}
 g.userData={arms};return g}

const VEST=M('#E4570B',{roughness:.8}),hc=M('#ffc531',{roughness:.35}),wh=M('#f4f6f8',{roughness:.35}),bl=M('#4a5565');
function ppl(list,z=0){const g=new T.Group();sc.add(g);list.forEach(([o,x,zz,ry])=>{const p=man(o);p.position.set(x,0,zz);p.rotation.y=ry;g.add(p)});return g}
const wO={top:VEST,leg:navy,hat:'helmet',hc,vest:1},wT={top:M('#1f8f86',{roughness:.8}),leg:navy,hat:'helmet',hc:wh,vest:1};
const RS=ppl([[{top:white,leg:bl,hat:'hair'},5.55,4.3,.2],[{top:M('#2f6fb5'),leg:bl,hat:'hair',clip:1},6.8,4.55,0],[{top:M('#7b8fa6'),leg:navy,hat:'hair'},8.05,4.3,-.2]]);
const TM=ppl([[wO,-.9,4.3,.75],[wT,.12,3.8,.15],[wO,1.18,3.85,-.3],[wT,2.2,4.45,-.85]]);
const OB=ppl([[{top:M('#2f6fb5'),leg:bl,hat:'helmet',hc:wh,clip:1},13.2,3.7,.75]]);
const ST=ppl([[wO,-13.2,1.3,-1.4],[wT,4.2,-.25,0],[wO,9.4,1.5,1.5]]);
const PK=ppl([[wO,17.0,3.35,1.9]]);const pkB=box(.62,.48,.55,kraft,0,0,0,sc);
// scanner worker at receiving pallet
const SC=ppl([[wT,-12.95,2.5,-1.57]]);const gun=new T.Group();SC.children[0].userData.arms[1].add(gun);box(.09,.2,.09,dark,0,-.66,.02,gun);box(.1,.1,.26,yel,0,-.8,.03,gun);
const beam=add(new T.PlaneGeometry(1,.62),new T.MeshBasicMaterial({color:'#ff2a12',transparent:true,opacity:.3,side:2,depthWrite:false}),0,0,0,sc,{c:false});const line=box(.02,.035,.5,new T.MeshBasicMaterial({color:'#ff2a12'}),-13.92,.8,2.5,sc,{c:false});
const bcT=tex(256,160,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,160);g.fillStyle='#111';let x=20;for(let i=0;x<232;i++){const w=3+Math.floor(rnd(i)*4)*2;g.fillRect(x,18,w,124);x+=w+3+Math.floor(rnd(i+9)*3)*2}});add(new T.PlaneGeometry(.44,.28),new T.MeshBasicMaterial({map:bcT}),-13.915,.85,2.5,F,{ry:Math.PI/2,c:false});
// token
const tk=new T.Group();sc.add(tk);box(1,1,1,orange,0,0,0,tk);box(1.02,.16,1.02,white,0,0,0,tk);
const tkc=new T.CatmullRomCurve3([V(-20.5,2.2,2.2),V(-14.4,1.5,1.8),V(-9,2,1.2),V(-5,5.2,-3.4),V(.6,2.2,.6),V(4.2,2,1.4),V(7.6,1.8,1.8),V(10.6,1.9,1.6),V(15,1.8,1.8),V(19.6,3.2,1.8)]);const tkL=[.0,.17,.42,.645,.79,1];
// ---- per-frame
export function frame(t,cp,o){
 cam.fov=cp[6];cam.position.set(cp[0]+Math.sin(t*1.1)*.018*o.shake+Math.sin(t*6.2)*.005*o.shake,cp[1]+Math.sin(t*(o.walk?7.4:1.7))*(o.walk?.03:.012)*o.shake,cp[2]+Math.cos(t*.9)*.015*o.shake);cam.lookAt(cp[3],cp[4],cp[5]);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 const far=cam.position.distanceTo(V(cp[3],cp[4],cp[5]));const sz=cl(far*.95,8,34);const s=sun.shadow.camera;if(Math.abs(s.right-sz)>.5){s.left=s.bottom=-sz;s.right=s.top=sz;s.near=1;s.far=140;s.updateProjectionMatrix()}const tx=V(cp[3],0,cp[5]);sun.target.position.copy(tx);sun.position.set(tx.x-12,tx.y+44,tx.z+(o.inside?24:20));
 const ins=!!o.inside;beams.visible=roof.visible=ins;roof.castShadow=false;sc.fog.near=ins?22:60;sc.fog.far=ins?90:190;
 const on=Math.sin(t*7)>0?1:.25;bea.material.color.set(on>.5?'#ff3b1f':'#8d1a0b');halo.scale.setScalar(1.2+2.4*on);halo.material.opacity=on;
 spare.visible=!!o.full;RS.visible=!!o.rs;TM.visible=!!o.team;OB.visible=!!o.ob;SC.visible=beam.visible=line.visible=!!o.scan;PK.visible=pkB.visible=!!o.pick;ST.children[0].visible=!o.scan;
 [RS,TM,OB,ST,PK,SC].forEach((g,j)=>g.visible&&g.children.forEach((p,i)=>{const a=p.userData.arms,br=Math.sin(t*1.6+i*2+j)*.012,tl=Math.max(0,Math.sin(t*1.25-i*1.6));p.scale.set(1,1+br*.5,1);a[0].rotation.set(-.12+Math.sin(t*1.3+i)*.06,0,-.12);a[1].rotation.set(-.12,0,.12);
  if(j==0&&i==1||j==2){a[1].rotation.set(-1.05,0,-.13);a[0].rotation.set(-1.0+Math.sin(t*5)*.06,0,.35)}if(j==1&&o.team){a[1].rotation.x=-.2-1.0*tl;a[1].rotation.z=.12+.2*tl}if(j==3){a[0].rotation.x=a[1].rotation.x=-1.0+Math.sin(t*2.2+i)*.12}if(j==4){a[0].rotation.x=a[1].rotation.x=-1.25;a[0].rotation.z=.12;a[1].rotation.z=-.12}if(j==5){a[1].rotation.set(-1.2,0,0);a[0].rotation.x=-.4}}));
 if(o.scan){const k=.5+.5*Math.sin(t*6);line.position.y=.74+.22*k;const g=V(0,-.8,.16).applyMatrix4(SC.children[0].userData.arms[1].matrixWorld);const e=V(-13.9,line.position.y,2.5);const L=g.distanceTo(e);beam.position.copy(g).lerp(e,.5);beam.scale.set(L,.55,1);beam.rotation.set(Math.PI/2,0,0);beam.rotation.set(-Math.PI/2,-Math.atan2(g.y-e.y,g.x-e.x),0);beam.material.opacity=.16+.16*k}
 const vk=o.van||0;Vn.position.set(19.6+vk*11.4,Math.abs(Math.sin(t*13))*.02*(vk>0&&vk<1?1:0),1.8);
 if(o.pick){const p=o.pick;PK.children[0].position.set(13.6+p*2.6,0,1.9);PK.children[0].rotation.y=1.57;PK.position.y=Math.abs(Math.sin(p*14))*.035;pkB.position.set(13.6+p*2.6+.55,1.2+PK.position.y,1.9)}
 tk.visible=o.tok!=null;if(tk.visible){const n=Math.floor(o.tok),f=o.tok-n,k=n>=5?1:tkL[n]+(tkL[n+1]-tkL[n])*f;const p=tkc.getPoint(cl(k));tk.position.copy(p);const z=1.35+.08*Math.sin(t*6);tk.scale.setScalar(z);tk.rotation.y=t*1.6}
 pads.forEach((p,i)=>{p.material.opacity=(o.pads?.[i]||0)*.95;p.scale.setScalar(1+.03*Math.sin(t*3+i));p.visible=p.material.opacity>.01;p.material.color.set(o.padc?.[i]||'#E4570B')});
 if(!window.NO3D)R.render(sc,cam)}
export function proj(v){const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960,p.z]}
export const P3=(x,y,z)=>proj(V(x,y,z));
R.setSize(1080,1920,false);
