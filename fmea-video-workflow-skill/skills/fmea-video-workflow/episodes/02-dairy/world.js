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
// ---- ground
const gt=tex(512,512,g=>{g.fillStyle='#9cc477';g.fillRect(0,0,512,512);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${90+rnd(i)*80},${140+rnd(i+1)*50},${70+rnd(i+2)*40},.25)`;g.fillRect(rnd(i*3)*512,rnd(i*5)*512,3,3)}},40,40);
add(new T.PlaneGeometry(400,400),new T.MeshStandardMaterial({map:gt,roughness:1}),20,-.06,0,sc,{rx:-Math.PI/2,c:false});
// ---- factory
const F=new T.Group();sc.add(F);
const ft=tex(512,512,g=>{g.fillStyle='#a9b8c4';g.fillRect(0,0,512,512);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=205+rnd(i*4+j)*18;g.fillStyle=`rgb(${v-4},${v+3},${v+6})`;g.fillRect(i*128+2,j*128+2,124,124)}},10,4);
add(new T.BoxGeometry(31,.2,12.4),new T.MeshStandardMaterial({map:ft,roughness:.32,metalness:.05}),-1,-.1,0,F,{c:false});
box(31,6,.25,wall,-1,3,-6.1,F);box(.25,6,12.2,wall,-16.4,3,0,F);box(31,1,.06,M('#bcdcf0'),-1,.5,-5.95,F,{c:false});
for(let i=0;i<8;i++){const x=-14+i*3.6;add(new T.PlaneGeometry(2.3,2.6),new T.MeshBasicMaterial({color:'#fdffff'}),x,3.9,-5.94,F,{c:false});box(2.5,.1,.1,steelD,x,2.55,-5.9,F);box(.07,2.6,.08,steelD,x,3.9,-5.9,F)}
const beams=new T.Group();F.add(beams);for(let i=0;i<7;i++){const x=-14+i*4.4;box(.18,.3,12,M('#c5d0da'),x,6,0,beams,{c:false});cyl(.55,.28,white,x+2,5.2,.2,beams,{r2:.2,c:false});add(new T.CircleGeometry(.5,24),new T.MeshBasicMaterial({color:'#fffdf2'}),x+2,5.05,.2,beams,{rx:Math.PI/2,c:false});box(.03,.8,.03,dark,x+2,5.7,.2,beams,{c:false})}
const roof=box(31,.2,12.4,M('#e3ebf1'),-1,6.25,0,F,{c:false});
const apron=add(new T.PlaneGeometry(31,9),new T.MeshStandardMaterial({color:'#e2e9ee',roughness:.35}),-1,-.004,10.6,F,{rx:-Math.PI/2,c:false});
const shafts=new T.Group();F.add(shafts);const shT=tex(64,256,g=>{const a=g.createLinearGradient(0,0,0,256);a.addColorStop(0,'rgba(255,255,255,.55)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,64,256)});for(let i=0;i<8;i++){const q=add(new T.PlaneGeometry(2.2,7),new T.MeshBasicMaterial({map:shT,transparent:true,opacity:.2,depthWrite:false,side:2,blending:T.AdditiveBlending}),-13.2+i*3.6,2.3,-3.1,shafts,{rx:-.95,c:false});q.receiveShadow=false}
// storage
for(let i=0;i<9;i++)box(1.15,.36,.75,M(i%2?'#f1e7d2':'#e9dcc0',{roughness:.95}),-14.2+(i%3)*1.25,.32+Math.floor(i/3)*.37,-3.8+rnd(i)*.1,F,{ry:(rnd(i+3)-.5)*.12});box(4.2,.14,1.2,wood,-13,.07,-3.8,F);
for(let i=0;i<5;i++){const x=-14.4+i*1.15;cyl(.45,1.05,i%2?M('#3f86c6',{roughness:.4}):M('#e8eef3',{roughness:.4}),x,.53,.6,F);cyl(.47,.05,dark,x,.75,.6,F)}
// mixers + pipes
function tank(x,z,r,h,p,legs=.7){const g=new T.Group();g.position.set(x,0,z);p.add(g);cyl(r,h,steel,0,legs+h/2,0,g,{s:56});const cap=add(new T.SphereGeometry(r,56,20,0,Math.PI*2,0,Math.PI/2),steel,0,legs+h,0,g);cap.scale.y=.34;const b=add(new T.ConeGeometry(r,.55,56),steel,0,legs-.27,0,g,{rx:Math.PI});for(const y of[.25,.75])cyl(r+.025,.07,steelD,0,legs+h*y,0,g,{s:56});for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;cyl(.07,legs+.3,steelD,Math.cos(a)*r*.86,(legs+.3)/2,Math.sin(a)*r*.86,g)}return g}
const mix=[];for(const x of[-7.4,-4.6]){const g=tank(x,-3.4,1.05,2.1,F);box(.5,.55,.5,navy,0,3.55,0,g);const a=cyl(.3,.12,orange,0,3.9,0,g,{s:6});mix.push(a)}
tube([V(-7.4,3.2,-3.4),V(-7.4,4.4,-3.4),V(-1.2,4.4,-3.4),V(-1.2,4.4,-1),V(-1.2,2.6,-1)],.09,steel,F);
// conveyor + cups + filler
box(9.4,.16,.75,steelD,-4,.95,-1,F);for(let i=0;i<6;i++)box(.1,.95,.6,steelD,-8.2+i*1.7,.47,-1,F);box(9.4,.05,.06,orange,-4,1.12,-.62,F);
const cups=new T.InstancedMesh(new T.CylinderGeometry(.155,.115,.27,20),M('#ffffff',{roughness:.35}),26),lids=new T.InstancedMesh(new T.CylinderGeometry(.16,.16,.03,20),M('#4f9fe0',{roughness:.3,metalness:.3}),26);cups.castShadow=true;F.add(cups,lids);
const fil=new T.Group();fil.position.set(-1.2,0,-1);F.add(fil);box(1.5,1.1,1.15,steel,0,2.15,0,fil);box(1.3,.5,.05,navy,0,2.2,.6,fil);for(let i=-1;i<2;i++)cyl(.07,.35,steelD,i*.38,1.48,0,fil);const nled=add(new T.SphereGeometry(.09,16,16),new T.MeshBasicMaterial({color:'#16c784'}),.45,2.25,.65,fil);cyl(.06,.5,steelD,.5,2.95,.3,fil);const beacon=cyl(.1,.22,new T.MeshBasicMaterial({color:'#22d38b'}),.5,3.3,.3,fil);
// wash tanks
const t1=tank(5.2,-2.4,1.5,2.7,F,1),t2=tank(9.2,-2.4,1.5,2.7,F,1);cyl(.42,.1,steelD,0,2.2,1.5,t1,{rx:Math.PI/2});cyl(.42,.1,steelD,0,2.2,1.5,t2,{rx:Math.PI/2});
tube([V(3.2,5,-3.8),V(5.2,5,-3.8),V(5.2,5,-2.4),V(5.2,4,-2.4)],.08,steel,F);tube([V(5.2,.55,-2.4),V(5.2,.5,-1.2),V(5.2,.62,-.1)],.17,steel,F);tube([V(9.2,.55,-2.4),V(9.2,.5,-1.2),V(9.2,.62,-.1)],.17,steel,F);
for(const x of[5.2,9.2]){cyl(.24,.08,orange,x,.98,-.9,F,{s:20});cyl(.04,.4,steelD,x,.78,-.9,F)}
// floor channel
box(12.4,.02,1.3,dark,8.4,.005,1.6,F,{c:false});const chan=add(new T.PlaneGeometry(12.2,1.05,60,8),dirty.clone(),8.4,.085,1.6,F,{rx:-Math.PI/2,c:false});for(const z of[.98,2.22])box(12.4,.1,.1,steelD,8.4,.05,z,F);
// gush: stream + droplets
const strm=[];for(const x of[5.2,9.2]){const pts=[];for(let i=0;i<=14;i++){const k=i/14;pts.push(V(x,.62-1.0*k*k*.6,-.1+k*1.55))}const c=new T.CatmullRomCurve3(pts);const m=new T.Mesh(new T.TubeGeometry(c,40,.15,16),M('#e6dcc0',{roughness:.12,transparent:true,opacity:.86}));m.castShadow=true;F.add(m);strm.push(m)}
const ND=520,drops=new T.InstancedMesh(new T.SphereGeometry(1,8,8),M('#f4efdf',{roughness:.1,transparent:true,opacity:.9}),ND);F.add(drops);
const foam=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M('#fffaf0',{roughness:.6}),140);F.add(foam);
// steam sprites
const stT=tex(128,128,g=>{const a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'rgba(255,255,255,.8)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,128,128)});
const steam=[];for(let i=0;i<34;i++){const s=new T.Sprite(new T.SpriteMaterial({map:stT,transparent:true,depthWrite:false,opacity:0}));sc.add(s);steam.push(s)}
// ---- upgrade station (scene 8)
const U=new T.Group();sc.add(U);const uz=3.4;const pA=[V(6.6,1.15,uz),V(10,1.15,uz),V(12.2,1.15,uz)],pS=[V(12.2,1.15,uz),V(14.5,1.15,uz),V(17.4,1.15,uz)],pT=[V(12.2,1.15,uz),V(12.2,1.9,uz-.3),V(12.2,3.6,uz-1.3),V(12.2,3.9,uz-2.6),V(12.2,3.4,uz-3.4)];
const cA=tube(pA,.3,glass,U),cS=tube(pS,.3,glass,U),cT=tube(pT,.3,glass,U);for(const x of[7,9,14.6,16.6]){cyl(.36,.12,steelD,x,1.15,uz,U,{rz:Math.PI/2});box(.12,.95,.12,steelD,x,.4,uz,U)}
const sens=[];for(const x of[9.8,10.8]){const g=new T.Group();g.position.set(x,1.15,uz);U.add(g);add(new T.TorusGeometry(.39,.09,14,36),orange,0,0,0,g,{ry:Math.PI/2});box(.34,.5,.34,navy,0,.72,0,g);const l=add(new T.SphereGeometry(.08,14,14),new T.MeshBasicMaterial({color:'#fff'}),0,.78,.2,g);const bm=add(new T.CylinderGeometry(.05,.05,.62,12),new T.MeshBasicMaterial({color:'#ff7a2a',transparent:true,opacity:.7}),0,0,0,g,{c:false});sens.push({g,l,bm})}
const nt=new T.Group();nt.position.set(12.2,0,-.9);U.add(nt);tank(0,0,1.35,2.2,nt,.7);cyl(1.38,.34,orange,0,2.0,0,nt,{s:56});
const div=add(new T.BoxGeometry(.62,.62,.62),teal,12.2,1.15,uz,U);const lever=box(.08,.7,.08,orange,12.2,1.7,uz,U);
const NF=150,flo=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M('#fff',{roughness:.25}),NF);U.add(flo);
// ---- outside route
const Y=.32;const cut=(pts,r=.5)=>tube(pts,r,glass);
const rA=cut([V(14.4,Y,1.6),V(16,Y,1.6),V(18,Y,1.6)]),rB=cut([V(23,Y,1.6),V(26,Y,1.6),V(29,Y,1.2),V(33.2,Y,0)]),rV=cut([V(28,Y,-11),V(28,Y,-6),V(27.6,Y,-2),V(28.4,Y,1.1)],.38);
const NR=420,rflo=new T.InstancedMesh(new T.SphereGeometry(1,8,8),M('#fff',{roughness:.4}),NR);sc.add(rflo);
// grease trap
const G=new T.Group();G.position.set(20.5,0,1.6);sc.add(G);for(const[a,b,w,d]of[[0,1.9,5.2,.25],[0,-1.9,5.2,.25],[-2.5,0,.25,3.8],[2.5,0,.25,3.8],[-.8,0,.14,3.6],[.9,0,.14,3.6]])box(w,1.15,d,conc,a,.55,b,G);
const tw=[];[-1.65,.05,1.7].forEach((x,i)=>tw.push(add(new T.PlaneGeometry(1.55,3.6,14,20),i==2?clean.clone():dirty.clone(),x,.86,0,G,{rx:-Math.PI/2,c:false})));
const blobs=new T.InstancedMesh(new T.SphereGeometry(1,14,10),fat,64);blobs.castShadow=true;G.add(blobs);
// beaker
const bk=new T.Group();sc.add(bk);cyl(.34,.9,glass,0,0,0,bk,{s:32,open:true});const bw=cyl(.31,.62,clean.clone(),0,-.12,0,bk,{s:32});cyl(.35,.03,white,0,.45,0,bk,{open:true});
// plant
const P=new T.Group();P.position.set(39,0,0);sc.add(P);box(16,.1,13,conc,0,0,0,P,{c:false});box(2,1.1,2.4,concD,-6,.55,0,P);box(1.4,1.5,1.6,navy,-6,1.8,0,P);
function basin(x,z,r,p){cyl(r,1.2,conc,x,.6,z,p,{s:56});const w=add(new T.CircleGeometry(r-.22,56),dirty.clone(),x,1.215,z,p,{rx:-Math.PI/2,c:false});const rail=add(new T.TorusGeometry(r-.05,.05,8,64),orange,x,1.9,z,p,{rx:Math.PI/2});for(let i=0;i<14;i++){const a=i/14*6.283;cyl(.03,.7,steelD,x+Math.cos(a)*(r-.05),1.55,z+Math.sin(a)*(r-.05),p,{s:8})}return w}
const w1=basin(-1.6,-1.6,2.9,P),w2=basin(4.2,1.4,2.5,P);const arm=box(4.4,.14,.24,orange,4.2,1.75,1.4,P);box(3,2,2.4,white,-1.2,1,4.4,P);box(3.4,.25,2.8,navy,-1.2,2.1,4.4,P);
const bub=new T.InstancedMesh(new T.SphereGeometry(1,8,8),M('#fff',{roughness:.3,transparent:true,opacity:.85}),120);P.add(bub);
const rOut=cut([V(45.8,Y,1.4),V(48,Y,1.4),V(50.5,Y,1.4)],.4);
const river=add(new T.PlaneGeometry(9,150,10,80),M('#7dbfe6',{roughness:.08,metalness:.15}),55,.03,0,sc,{rx:-Math.PI/2,c:false});
// village
const Vg=new T.Group();sc.add(Vg);const hc=['#fbf4e6','#f7e3cf','#eef3f7','#fde9d0','#e6eef0'];
for(let i=0;i<13;i++){const x=20+(i%5)*4.6+rnd(i)*1.2,z=-13-Math.floor(i/5)*5.4-rnd(i+9),g=new T.Group();g.position.set(x,0,z);g.rotation.y=(rnd(i+4)-.5)*.5;Vg.add(g);const w=2.4+rnd(i+1)*.6,h=1.7+rnd(i+2)*.5;box(w,h,2.6,M(hc[i%5]),0,h/2,0,g);const rf=add(new T.ConeGeometry(2.25,1.4,4),M(['#c8643c','#b9532f','#a94a35'][i%3]),0,h+.7,0,g,{ry:Math.PI/4});rf.scale.x=.98;box(.5,.9,.06,wood,.3,.45,1.32,g);for(const q of[-.7,.95])box(.42,.45,.06,M('#8ec3e6',{roughness:.2}),q,1.1,1.32,g);box(.3,.8,.3,concD,.6,h+1,-.4,g)}
{const g=new T.Group();g.position.set(31.5,0,-19);Vg.add(g);box(2,4.6,2,M('#fbf4e6'),0,2.3,0,g);add(new T.ConeGeometry(1.6,2.8,4),M('#a94a35'),0,6,0,g,{ry:Math.PI/4})}
for(let i=0;i<70;i++){let x=-22+rnd(i*3)*92,z=(rnd(i*7)>.5?1:-1)*(11+rnd(i*5)*34);if(z<0&&x>17&&x<43&&z>-27)z-=18;if(x>49&&x<61)x+=14;const h=1.2+rnd(i)*1.4,g=new T.Group();g.position.set(x,0,z);sc.add(g);cyl(.13,h,wood,0,h/2,0,g,{s:8});const m=M(['#7fae62','#93bd70','#6fa05c'][i%3],{roughness:1});add(new T.IcosahedronGeometry(.9+rnd(i+1)*.5,1),m,0,h+.6,0,g);add(new T.IcosahedronGeometry(.7,1),m,.4,h+1.3,.1,g)}
// stage pads for the map
const pads=[];const PX=[[-13.6,-1],[-5,-1],[6.6,.4],[20.5,1.6],[39,0]];PX.forEach(([x,z],i)=>{const m=add(new T.RingGeometry(i==4?6.2:3,i==4?6.6:3.4,64),new T.MeshBasicMaterial({color:'#E4570B',transparent:true,opacity:0,depthTest:false}),x,.25,z,sc,{rx:-Math.PI/2,c:false});m.renderOrder=5;pads.push(m)});
export const STAGE=PX.map(([x,z],i)=>V(x,i==4?1.5:1.4,z));
// people
function man(o){const g=new T.Group();const sk=M('#d9a679',{roughness:.8});const b=add(new T.CapsuleGeometry(.29,.62,8,20),o.top,0,1.18,0,g);b.scale.z=.72;for(const q of[-.13,.13]){add(new T.CapsuleGeometry(.115,.62,6,14),o.leg,q,.44,0,g);box(.17,.1,.32,dark,q,.05,.05,g)}add(new T.SphereGeometry(.205,28,24),sk,0,1.92,0,g).scale.set(.92,1.08,.95);cyl(.09,.16,sk,0,1.69,0,g);
 for(const q of[-.075,.075])add(new T.SphereGeometry(.022,10,10),dark,q,1.95,.186,g);const nose=add(new T.SphereGeometry(.03,10,10),sk,0,1.9,.2,g);
 const arms=[];for(const q of[-1,1]){const a=new T.Group();a.position.set(q*.35,1.52,0);g.add(a);add(new T.CapsuleGeometry(.085,.46,6,14),o.top,0,-.27,0,a);add(new T.SphereGeometry(.085,14,14),sk,0,-.6,0,a);arms.push(a)}
 if(o.hat=='cap'){const c=add(new T.SphereGeometry(.235,28,16,0,6.3,0,1.45),white,0,1.96,-.01,g)}if(o.hat=='helmet'){add(new T.SphereGeometry(.245,28,16,0,6.3,0,1.5),o.hc,0,1.97,0,g);cyl(.29,.03,o.hc,0,1.985,.04,g)}if(o.hat=='hair')add(new T.SphereGeometry(.222,28,16,0,6.3,0,1.5),dark,0,1.96,-.03,g);
 if(o.vest){for(const y of[.98,1.28])cyl(.3,.06,M('#fff6b0',{emissive:'#6b6420'}),0,y,0,g).scale.z=.75}if(o.clip){const c=box(.34,.46,.03,white,0,-.56,.16,arms[1],{rx:-.5});box(.34,.05,.05,orange,0,-.36,.05,arms[1])}
 g.userData={arms};return g}
const crew=new T.Group();sc.add(crew);const ppl=[man({top:white,leg:M('#e9eef2'),hat:'cap'}),man({top:M('#E4570B',{roughness:.8}),leg:navy,hat:'helmet',hc:M('#ffc531',{roughness:.35}),vest:1}),man({top:M('#2f6fb5'),leg:M('#4a5565'),hat:'hair',clip:1})];ppl.forEach((p,i)=>{p.position.set([1.75,3.0,4.25][i],0,3.9);p.rotation.y=[.22,0,-.22][i];crew.add(p)});
const wk=man({top:white,leg:M('#e9eef2'),hat:'cap'});wk.position.set(7.2,0,-.35);wk.rotation.y=-1.2;F.add(wk);
// ---- per-frame
const m4=new T.Matrix4(),q0=new T.Quaternion(),col=new T.Color();const put=(im,i,x,y,z,s,sy=s)=>{m4.compose(V(x,y,z),q0,V(s,sy,s));im.setMatrixAt(i,m4)};
function wave(m,t,a,f,sp){const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,a*(Math.sin(x*f+t*sp)+.6*Math.sin(y*f*1.4+t*sp*1.3+x)))}p.needsUpdate=true;m.geometry.computeVertexNormals()}
export function frame(t,cp,o){
 // camera
 cam.fov=cp[6];cam.position.set(cp[0]+Math.sin(t*1.1)*.018*o.shake+Math.sin(t*6.2)*.005*o.shake,cp[1]+Math.sin(t*(o.walk?7.4:1.7))*(o.walk?.03:.012)*o.shake,cp[2]+Math.cos(t*.9)*.015*o.shake);cam.lookAt(cp[3],cp[4],cp[5]);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 const far=cam.position.distanceTo(V(cp[3],cp[4],cp[5]));const sz=cl(far*.95,9,44);const s=sun.shadow.camera;if(Math.abs(s.right-sz)>.5){s.left=s.bottom=-sz;s.right=s.top=sz;s.near=1;s.far=140;s.updateProjectionMatrix()}const tx=V(cp[3],0,cp[5]);sun.target.position.copy(tx);sun.position.set(tx.x-14,tx.y+44,tx.z+(o.inside?26:20));
 const ins=o.inside;beams.visible=shafts.visible=roof.visible=ins;apron.visible=ins;chan.visible=!o.up;sc.fog.near=ins?16:60;sc.fog.far=ins?70:190;
 mix.forEach((m,i)=>m.rotation.y=t*3+i);for(let i=0;i<26;i++){const x=-8.6+((i*.36+t*.42)%9.36);put(cups,i,x,1.17,-1,1);put(lids,i,x,x>-1?1.32:-9,-1,1)}cups.instanceMatrix.needsUpdate=lids.instanceMatrix.needsUpdate=true;beacon.material.color.set(Math.sin(t*5)>0?'#22d38b':'#8ff0c6');
 // gush
 const fl=o.gush;strm.forEach((m,j)=>{m.visible=fl>.02;m.scale.set(1,1,1);m.material.opacity=.86*fl;const g=m.geometry.attributes.position;if(!m.b)m.b=g.array.slice();for(let i=0;i<g.count;i++){const z=m.b[i*3+2],k=cl((z+.1)/1.6);g.setX(i,m.b[i*3]+Math.sin(z*9-t*22+j)*.03*k+Math.sin(i*2.1+t*31)*.012);g.setY(i,m.b[i*3+1]+Math.sin(z*13-t*26)*.028*k)}g.needsUpdate=true});
 for(let i=0;i<ND;i++){const j=i%2,x0=j?9.2:5.2,k=(t*(1.25+rnd(i)*.5)+rnd(i*3))%1,imp=i%3!=0;if(imp){const a=rnd(i*5)*6.283,v=.5+rnd(i*7)*1.25;put(drops,i,x0+Math.cos(a)*v*k*.9,.06+(1.1+rnd(i*11)*1.3)*k-2.5*k*k<0?-5:.06+(1.1+rnd(i*11)*1.3)*k-2.5*k*k,1.45+Math.sin(a)*v*k*.8,fl*(.010+.021*rnd(i*13))*(1-k*.4))}else put(drops,i,x0+(rnd(i)-.5)*.3,.62-.6*k*k,-.1+k*1.55,fl*(.018+.026*rnd(i)))}drops.instanceMatrix.needsUpdate=true;
 for(let i=0;i<140;i++){const k=(t*.09*(1+rnd(i))+rnd(i*3))%1,x=4.6+k*9.6;put(foam,i,x,.1,1.6+(rnd(i*7)-.5)*.95,(.035+.075*rnd(i*9))*fl,(.02+.035*rnd(i))*fl)}foam.instanceMatrix.needsUpdate=true;
 wave(chan,t,.014,5,6);wave(river,t,.05,.9,1.2);tw.forEach((w,i)=>wave(w,t+i,.018,4,2.4));
 steam.forEach((s,i)=>{const k=(t*.16+i/34)%1,j=i%2;s.position.set((j?9.2:5.2)+(rnd(i)-.5)*1.7+Math.sin(t*.6+i)*.25,.25+k*3.2,1.2+(rnd(i*3)-.5)*1.1);const z=.7+k*2.1;s.scale.set(z,z,1);s.material.opacity=.30*Math.sin(k*Math.PI)*fl*(ins?1:0)});
 // route flow
 const NA=130,NB=190;for(let i=0;i<NR;i++){let c,k=(t*.085+rnd(i*3))%1,cc;if(i<NA){c=rA;cc=rnd(i)>.55?'#f0c95a':'#e6dab8'}else if(i<NA+NB){c=rB;cc=rnd(i)>(o.after?.93:.72)?'#f0c95a':o.after?'#8ccbe8':'#d9d2b6';if(i%2&&k>.55)cc='#a89c86'}else{c=rV;cc='#a89c86'}const p=c.getPointAt(k);const a=rnd(i*5)*6.283,r=(c==rV?.24:.34)*Math.sqrt(rnd(i*7));put(rflo,i,p.x,p.y+Math.cos(a)*r,p.z+Math.sin(a)*r,(.07+.07*rnd(i*11))*(o.up&&i<NA?0:1));rflo.setColorAt(i,col.set(cc))}rflo.instanceMatrix.needsUpdate=true;rflo.instanceColor.needsUpdate=true;
 for(let i=0;i<64;i++){const ch=i<38?0:i<58?1:2,am=o.after&&ch?0:1,x=[-1.65,.05,1.7][ch]+(rnd(i)-.5)*1.25+Math.sin(t*.5+i)*.05;put(blobs,i,x,.88,(rnd(i*3)-.5)*3.2+Math.cos(t*.4+i)*.06,(.1+.17*rnd(i*7))*am*(ch==2?.5:1),.05*am)}blobs.instanceMatrix.needsUpdate=true;
 arm.rotation.y=t*.25;for(let i=0;i<120;i++){const k=(t*.8+rnd(i))%1,a=rnd(i*3)*6.283,r=2.5*Math.sqrt(rnd(i*5));put(bub,i,-1.6+Math.cos(a)*r,1.22,-1.6+Math.sin(a)*r,.13*Math.sin(k*3.14)*(.4+rnd(i*9)))}bub.instanceMatrix.needsUpdate=true;
 pads.forEach((p,i)=>{p.material.opacity=(o.pads?.[i]||0)*.95;p.scale.setScalar(1+.03*Math.sin(t*3+i));p.visible=p.material.opacity>.01;p.material.color.set(o.padc?.[i]||'#E4570B')});
 // people
 crew.visible=!!o.crew;ppl.forEach((p,i)=>{const a=p.userData.arms,n=o.agree||0,br=Math.sin(t*1.6+i*2)*.012;p.scale.set(1,1+br*.5,1);a[0].rotation.set(-.12+Math.sin(t*1.3+i)*.06,0,-.12);a[1].rotation.set(i==2?-1.05:-.12-n*2.35,0,.12+(i==2?-.25:n*.25));if(i==2)a[0].rotation.x=-.5-n*1.9});wk.userData.arms[1].rotation.x=-1.1+Math.sin(t*2)*.1;wk.userData.arms[0].rotation.x=-.9;
 // upgrade
 const u=o.up;U.visible=!!u;if(u){sens.forEach((q,i)=>{const k=u.s[i];q.g.scale.setScalar(Math.max(.001,k));const on=Math.sin(t*6+i)>0;q.l.material.color.set(u.dirty>.5?(on?'#ff4d2e':'#ffb09f'):(on?'#19c98a':'#b6f2dc'));q.bm.material.color.set(u.dirty>.5?'#ff5a1f':'#22c993');q.bm.material.opacity=.4+.4*Math.abs(Math.sin(t*5+i))});nt.scale.set(1,Math.max(.001,u.tank),1);nt.visible=u.tank>.01;U.children[2].visible=u.tank>.9;lever.rotation.z=u.lever*1.1-.55;
  for(let i=0;i<NF;i++){const k=(t*.27+rnd(i*3))%1,L=k*2;const d=u.dirty>.5;let p;if(L<1)p=cA.getPointAt(L);else p=(d?cT:cS).getPointAt(L-1);const a=rnd(i*5)*6.283,r=.2*Math.sqrt(rnd(i*7));put(flo,i,p.x+(d&&L>1.3?Math.cos(a)*r:0),p.y+Math.cos(a)*r,p.z+Math.sin(a)*r,(.05+.05*rnd(i))*u.flow*(d&&L>1&&u.tank<.95?0:1));flo.setColorAt(i,col.set(d?(rnd(i)>.6?'#e8b93e':'#cbb98c'):(rnd(i)>.5?'#2f9fe0':'#8fd0f2')))}flo.instanceMatrix.needsUpdate=true;flo.instanceColor.needsUpdate=true}
 bk.visible=!!o.beaker;if(o.beaker){bk.position.set(22.2,1.05+o.beaker*1.25,3.2);bk.rotation.z=Math.sin(t*1.5)*.05}
 if(!window.NO3D)R.render(sc,cam)}
export function proj(v){const p=v.clone().project(cam);return[(p.x+1)*540,(1-p.y)*960,p.z]}
R.setSize(1080,1920,false);
