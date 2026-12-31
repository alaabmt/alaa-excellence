// Shared by lit stories: framing, bubbles, props and close-ups.
DAY=1;
let nightT=()=>false;
shot=function(t,z,cx,cy,shake,fn){const s=shake||0;cam(z,cx+noise(t,1)*5+Math.sin(t*71)*s,cy+noise(t,4)*5+Math.cos(t*83)*s,fn);g.save();g.setTransform(1,0,0,1,0,0);daylight(nightT());g.restore()};
bubble=function(x,y,rx,ry,tx,ty,a,fn){if(a<=0)return;g.save();g.translate(x,y);const k=back(a);g.scale(k,k);const p=E(0,0,rx,ry),c=lg(0,-ry,0,ry,['#ffe6b4','#f7c983']);g.shadowColor='rgba(40,30,20,.35)';g.shadowBlur=22;fill(p,c);g.shadowColor='transparent';line(p,6,'#b9812f');for(const [u,r] of [[.8,20],[1,11]]){fill(E(tx*u,ty*u,r,r*.82),'#f7c983');line(E(tx*u,ty*u,r,r*.82),4,'#b9812f')}g.save();g.clip(p);fn();g.restore();g.restore()};
const RED='#ff9a7a',say=(s,y,a,b,z,c)=>{const t=window.T;tag(s,y,ph(t,a,a+.32),c||gold,z)};
const still=(k,fn)=>cached('still-'+k,fn);
// the same room out of focus, for close-ups
const soft=k=>{if(!CACHE.has('place-'+k))place(k);cached('soft-'+k,()=>{g.filter='blur(12px)';g.drawImage(CACHE.get('place-'+k),-160,-330,1400,2489);g.filter='none'})};
const close=(id,k,o,L,q)=>{soft(k);return near(id,o,L,q)};
// pose coordinates that put a hand on a point of the picture
const aim=(id,b,[X,Y])=>{const c=C3[id],k=b.k||1,h=b.sit?204:c.hip;return [(X-b.x)/(k*(b.dir||1))-(c.belly>10?10:0),((Y-b.floor)/k+h)/.87]};
const clap=(t,h=-210,s=0)=>{const q=Math.abs(Math.sin(t*11+s));return {hF:[112,h-q*26],hB:[92,h+20+q*24],gF:0,gB:0,smile:1,brow:[.2,.6],look:[1,-.1]}};
// ---------- things ----------
const at=(p,k,a,fn)=>{g.save();g.translate(p[0],p[1]);g.rotate(a||0);g.scale(k,k);fn();g.restore()};
const shade=fn=>{g.save();g.shadowColor='rgba(20,30,50,.35)';g.shadowBlur=14;g.shadowOffsetY=7;fn();g.restore()};
const coin=(x,y,r)=>{form(E(x,y,r,r),['#ffe9a0','#f0b93a','#b07a18'],[x-r,y-r,r*2,r*2],.4);line(E(x,y,r*.68,r*.68),r*.12,'#c48a1e');fill(E(x-r*.3,y-r*.3,r*.16,r*.16),'#fff6d8')};
const envelope=()=>{shade(()=>fill(P('M-78 -46h156v92h-156Z'),'#4aa36c'));fill(P('M-78 -46h156L0 18Z'),'#3a8a59');line('M-78 -46L0 18L78 -46',3,'#2a6a43');label('الراتب',0,24,38,'#fff',140)};
const plate=s=>{shade(()=>form(P('M-120 -36H120L130 34H-130Z'),['#f3d595','#c99c4c','#7d5a22'],[-130,-36,260,70],.3));label(s,0,2,44,'#3a2408',220)};
const heart6=(x,y,k,c='#e2554a')=>at([x,y],k,0,()=>{form(P('M0 34C-60 -6 -44 -46 -20 -44C-8 -43 0 -34 0 -26C0 -34 8 -43 20 -44C44 -46 60 -6 0 34Z'),[c,c,'#8a2630'],[-50,-46,100,82],.3)});
const steth=()=>{line('M-16 -62C-34 -20 -20 14 0 22C20 14 34 -20 16 -62',8,'#26324a');line('M0 22C2 48 26 52 30 76',8,'#26324a');fill(E(30,88,17,17),'#dbe3ee');fill(E(30,88,10,10),'#8d9bb2');fill(E(-16,-66,6,6),'#8d9bb2');fill(E(16,-66,6,6),'#8d9bb2')};
const sheetP=(s,w=120,h=156)=>{shade(()=>fill(P(`M${-w/2} ${-h/2}h${w}v${h}h${-w}Z`),'#fffdf6'));label(s,0,-h*.3,w*.27,'#a3262c',w-12);for(let i=0;i<4;i++)line(`M${-w*.38} ${-h*.08+i*h*.12}h${w*(i===3?.4:.76)}`,2.6,'rgba(70,90,110,.55)')};
const cert=()=>{shade(()=>form(P('M-140 -96h280v192h-280Z'),['#f0cd85','#c3933f','#7a5720'],[-140,-96,280,192],.3));fill(P('M-124 -80h248v160h-248Z'),'#fffaf0');label('خبير',0,-18,82,'#14666d');label('تمريض',0,46,34,'#7a5a22');fill(E(94,52,17,17),'#c23b45');crescent(95,52,11,'#fff')};
const handset=()=>{form(P('M-16 -74Q-34 -70 -32 -44L-14 -38Q-6 0 -14 38L-32 44Q-34 70 -16 74Q12 60 14 0Q12 -60 -16 -74Z'),['#5a646c','#2c3338','#121618'],[-34,-74,50,148],.4)};
const houseI=(x,y,k)=>at([x,y],k,0,()=>{fill(P('M-70 60V-10H70V60Z'),'#e3b982');fill(P('M-88 -6L0 -78L88 -6Z'),'#b9484e');fill(P('M-16 60V20q16 -18 32 0V60Z'),'#6b4526');for(const x of [-46,46])fill(P(`M${x-12} 26v-20q12 -12 24 0v20Z`),'#4a86b0')});
// a staircase of n steps going up to the left or right
const stairs=(x,y,n,w,h,d,c)=>{for(let i=0;i<n;i++){const X=x+d*i*w,H=(i+1)*h;form(P(`M${Math.min(X,X+d*w)} ${y-H}h${w}v${H}h${-w}Z`),c,[Math.min(X,X+d*w),y-H,w,H],.5);fill(P(`M${Math.min(X,X+d*w)-3} ${y-H}h${w+6}v14h${-w-6}Z`),'rgba(255,255,255,.55)')}};
const stackN=(x,y,n)=>papers(x,y,Math.max(0,Math.round(n)));
const fly=(t,a,n=10)=>{const u=t-a;if(u<0)return;for(let i=0;i<n;i++){const vx=Math.sin(i*2.4)*420,vy=-520-((i*97)%240);at([540+vx*u*.8+Math.sin(i)*120,1240+vy*u+760*u*u],1,i+u*5*(i%2?1:-1),()=>{fill(P('M-44 -58h88v116h-88Z'),i%2?'#fff':'#eef2f4');for(let q=0;q<4;q++)line(`M-30 ${-34+q*20}h60`,3,'rgba(80,100,120,.4)')})}};
const alarm=t=>{const a=.5+.5*Math.sin(t*10);g.fillStyle=`rgba(220,40,40,${.05+.11*a})`;g.fillRect(-540,-960,2160,3840)};
// one full film (no episode number) in slot 3: bottom bar and cover
const oneFilm=(no,draw,q)=>{brandBar=function(){fill(P('M130 1712h820v164h-820Z'),'rgba(13,23,48,.92)');line('M130 1712h820v164h-820Z',4,'#c9952b');g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#fff';g.font='800 52px Tajawal, sans-serif';g.fillText(TITLE,540,1757);g.fillStyle='#ffd36a';g.font='800 40px Tajawal, sans-serif';g.fillText('تميّز 10X',800,1832);g.direction='ltr';g.fillStyle='#fff';g.font='800 36px sans-serif';g.fillText('www.tamayuz10x.com',420,1835);fill(E(676,1832,7,7),'#c9952b')};
 cover=function(){window.T=q;g.save();g.translate(0,170);draw(q);g.restore();g.setTransform(1,0,0,1,0,0);g.fillStyle=lg(0,0,0,700,[[0,'#0f3f4a'],[.86,'#14666d'],[1,'#14666d']]);g.fillRect(0,0,W,620);fill(P('M0 612H1080V640H0Z'),'#e9c987');for(let x=24;x<1100;x+=48)fill(poly([x,608],[x+17,626],[x,644],[x-17,626]),'#c9952b');line('M36 36h1008v1848h-1008Z',8,'#e9c987');outlined('تميّز 10X • الحكاية '+no,540,250,58,gold);fit(TITLE,540,430,170,960,'#fff')}};
