// grey-wash rooms with Arab details and one warm light
const wash=(c)=>{g.fillStyle=lg(0,0,0,1920,c);g.fillRect(-300,-300,1700,2600)};
const edge=(p,w=5)=>line(p,w,'#5d6470');
const archP=(x,y,w,h)=>P(`M${x} ${y+h}V${y+w*.52}Q${x} ${y+w*.12} ${x+w/2} ${y}Q${x+w} ${y+w*.12} ${x+w} ${y+w*.52}V${y+h}Z`);
const archWin=(x,y,w,h)=>{const p=archP(x,y,w,h);fill(archP(x-16,y-20,w+32,h+36),'#d5d9df');edge(archP(x-16,y-20,w+32,h+36));fill(p,lg(0,y,0,y+h,['#eef4f8','#fff1d2']));g.save();g.clip(p);fill(P(`M${x} ${y+h}v-70h50v-40h44v26h40v-60q24 -34 48 0v50h60v-26h70v120Z`),'#c3c9d1');line(`M${x+w*.74} ${y+h}q8 -80 -4 -120`,8,'#9aa2ae');for(const a of [-2.6,-2.1,-1.57,-1,-.5])line(`M${x+w*.74-4} ${y+h-120}q${Math.cos(a)*30} ${Math.sin(a)*34-10} ${Math.cos(a)*54} ${Math.sin(a)*30+12}`,7,'#9aa2ae');g.restore();edge(p,6)};
const lanternV=(x,y,k=1)=>at([x,y],k,Math.sin((window.T||0)*1.1+x)*.03,()=>{line('M0 -260V-62',4,'#7c838f');halo9(0,0,150,'rgba(255,205,120,.5)');const p=P('M-26 -44L0 -66L26 -44L38 30L0 58L-38 30Z');fill(p,lg(0,-60,0,60,['#fff0c4','#ffcf7a']));line(p,6,'#6b5a3a');line('M-26 -44H26M-38 30H38M-10 -44L-14 30M10 -44L14 30',4,'#6b5a3a')});
const halo9=(x,y,r,c)=>{g.save();g.filter=`blur(${r*.28}px)`;fill(E(x,y,r*.6,r*.6),c);g.restore()};
const floor9=(y,c=['#e3e6ea','#c4cad3'])=>{fill(P(`M-300 ${y}H1400V2300H-300Z`),lg(0,y,0,1900,c));line(`M-300 ${y}H1400`,6,'#7c838f');for(let i=-6;i<8;i++)line(`M${540+i*110} ${y}L${540+i*330} 2200`,3,'rgba(110,120,136,.22)')};
const band9=y=>{fill(P(`M-300 ${y}H1400v46H-300Z`),'#cdd3db');for(let x=-280;x<1400;x+=56){const q=poly([x,y+23],[x+18,y+7],[x+36,y+23],[x+18,y+39]);fill(q,'#eef0f3');line(q,3,'#8b93a0')}};
const R9={room(){wash(['#f1f3f5','#dfe3e8']);band9(470);archWin(80,620,300,470);floor9(1270);fill(P('M720 1010h290v26h-290Z'),'#b9c0ca');edge(P('M720 1010h290v26h-290Z'));for(const x of [740,970])line(`M${x} 1036v234`,12,'#8b93a0')},
 hall(){wash(['#eceff3','#d6dbe2']);band9(450);for(const x of [-60,300,660,1020]){fill(archP(x,600,250,680),'#cfd5dd');edge(archP(x,600,250,680));fill(archP(x+24,640,202,640),lg(0,640,0,1280,['#e6eaee','#f3efe4']))}floor9(1280)},
 wall(){wash(['#f3f4f5','#e2e5ea']);band9(450);floor9(1340)},
 dark(){wash(['#78818f','#a4acb8']);band9(450);floor9(1320,['#a3abb7','#7d8593'])},
 square(){wash(['#e4ebf1','#f3f0e6']);for(const [x,y,w] of [[-40,720,300],[240,800,240],[620,770,250],[850,690,300]]){fill(P(`M${x} ${y}h${w}v600h${-w}Z`),lg(x,0,x+w,0,['#c9cfd8','#dde1e6']));edge(P(`M${x} ${y}h${w}v600h${-w}Z`));for(let i=0;i<2;i++)for(let j=0;j<2;j++){fill(archP(x+36+i*w*.46,y+60+j*170,64,104),'#ffe3a8');edge(archP(x+36+i*w*.46,y+60+j*170,64,104),4)}}fill(P('M470 800q74 -120 148 0v400h-148Z'),'#d3d8df');edge(P('M470 800q74 -120 148 0v400h-148Z'));line('M544 742v-44',7,'#8b93a0');line('M556 664a22 22 0 1 0 4 34a26 26 0 0 1 -4 -34Z',5,'#8b93a0');floor9(1230,['#e8e6df','#cbcfd6'])}};
const bg9=k=>cached('v9-'+k,R9[k]);
