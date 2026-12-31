// «نصف القصة»: stick people, Arabic narration of 41.2 s, every scene composed and drawn here.
TITLE='نصف القصة';EPV[3]=41.2;SC[3].length=0;nightT=()=>false;
const S9=(a,fn)=>add(3,a,fn),W9='#fffaf0',sh9=(t,z,cx,cy,k,fn)=>cam(z,cx+noise(t,1)*4+Math.sin(t*71)*k,cy+noise(t,4)*4+Math.cos(t*83)*k,fn);
const t9=(L,y=310,z=100)=>{const t=window.T;let c=null;for(const q of L)if(t>=q[0])c=q;if(c)say(c[1],y,c[0],0,c[3]||z,c[2]||W9)};
const SAD={brow:-.9,sm:-.8},MAD={brow:1,sm:-.7},CRY={brow:-1,sm:-1,op:.8,cry:1,eye:0};
const pic=(kind,c='#fff')=>{shade(()=>fill(P('M-92 -112H92V112H-92Z'),c));line('M-92 -112H92V112H-92Z',7,BK);const f=(x,y,e)=>{fill(E(x,y,31,31),'#fff');line(E(x,y,31,31),6,BK);line(`M${x-12} ${y-13}L${x-2} ${y-(e>0?7:17)}M${x+12} ${y-13}L${x+2} ${y-(e>0?7:17)}`,5,BK);fill(E(x-8,y-1,4,6),BK);fill(E(x+8,y-1,4,6),BK);line(`M${x-9} ${y+16}q9 ${e>0?-7:-10} 18 0`,5,BK);line(`M${x} ${y+31}v40`,7,BK)};
 if(kind==='insult'){f(-40,-34,1);f(44,-10,-1);line('M-2 -52l18 8l-8 8l20 8',6,REDD);label('الإهانة',0,82,38,REDD)}
 if(kind==='chance'){for(let i=0;i<3;i++)at([-34+i*34,-28+i*6],1,-.2+i*.2,()=>{fill(P('M-26 -40h52v80h-52Z'),'#dff3f0');line('M-26 -40h52v80h-52Z',5,BK);heart6(0,0,.36,TEAL)});label('الفرص',0,82,40,TEAL)}
 if(kind==='shout'){fill(E(0,-26,46,46),'#fff');line(E(0,-26,46,46),7,BK);line('M-24 -46l16 8M24 -46l-16 8',7,BK);fill(E(0,-8,15,18),'#2a1c22');fill(E(-14,-32,5,7),BK);fill(E(14,-32,5,7),BK);fill(P('M-20 18h40v16h-40Z'),TEAL);line('M64 -60l16 -10M66 -26h20M-64 -60l-16 -10M-66 -26h-20',6,REDD);label('الصرخة',0,82,38,BK)}};
const bolts=(x,y,d,t)=>{for(let i=0;i<3;i++){const u=(t*1.7+i/3)%1;g.save();g.globalAlpha=Math.sin(u*Math.PI);g.translate(x+d*(30+u*150),y-46+i*46);g.scale(d,1);line('M0 0l26 -12l-6 20l30 -10',8,REDD);g.restore()}};
const phone9=(p,k=1,a=0)=>at(p,k,a,()=>{const q=new Path2D();q.roundRect(-24,-42,48,84,9);fill(q,BK);const r=new Path2D();r.roundRect(-18,-34,36,66,4);fill(r,'#bfe6f5');fill(E(0,0,8,8),REDD)});
const flashes=(t,L)=>L.forEach(([x,y],i)=>{const u=(t*.9+i*.37)%1;if(u<.2){g.save();g.globalAlpha=.55*(1-u/.2);halo9(x,y,70,'rgba(255,236,180,.9)');g.restore()}});
// ---------- 0 hook: makes the mess, then plays the victim ----------
function hook9(t){const f=t-1.45,c=t>2.7;sh9(t,pushIn(t,0,4.7,1.02,1.1),540,1160,snap(t,1.55,1.3),()=>{bg9('room');lanternV(560,640);
 const jar=(x,y,a,k=1)=>at([x,y],k,a,()=>{const q=P('M-34 -100h68l-10 26q54 36 40 96q-10 44 -64 44t-64 -44q-14 -60 40 -96Z');fill(q,lg(-60,0,60,0,['#fff','#9fb9c4']));line(q,8,BK);line('M-52 6q52 20 104 0',7,TEAL)});
 const hx=850;stick({x:hx,fl:1560,k:1.12,d:-1,who:'hero',seed:2},[[0,{sm:.4}],[1.5,{eye:1.3,brow:-1,sm:-.5,op:.5,hF:[90,20],hB:[50,30],lean:-.12}],[3,{...SAD,hF:[70,60],hB:[40,80],lean:-.05}]]);
 if(f<0)jar(640,1450,0);else if(f<.32)jar(640+f*130,1450+f*60,f*4.4);else{const p=(x,y,a)=>at([x,y],1,a,()=>{fill(P('M-34 18L-20 -26L18 -34L38 12Z'),'#c3d6dd');line('M-34 18L-20 -26L18 -34L38 12Z',7,BK)});const e=spring(t-1.77,2,6);p(620+20*e,1560,.3);p(690+30*e,1584,1.9);p(560-10*e,1590,3.4);p(740+20*e,1548,5)}
 stick({walk:u=>u<2.4?430:430-20*io((u-2.4)/.4),fl:1580,k:1.2,who:'bad',seed:1},[[0,{...MAD,sm:.6,hF:[70,90]}],[1.25,{...MAD,sm:.6,hF:[182,60],lean:.2,hB:[-90,60]}],[1.9,{brow:.5,sm:.9,lx:-.7,hF:[70,110]}],[2.75,{...CRY,drop:70,hF:[140,40],hB:[-150,50],lean:-.14,tilt:-.12}]])
 });if(t<2.6)t9([[.4,'يصنع المشكلة…']],310,112);else say('ثم يصير الضحية!',310,2.75,0,112,RED)}
S9(0,hook9);
// ---------- again and again, across your line ----------
S9(4.65,t=>{const cr=u=>u<6.75?250:250+Math.min(1,(u-6.75)/1.1)*190;sh9(t,pushIn(t,4.65,8.2,1.02,1.1),540,1160,snap(t,5.4,.7)+snap(t,6.05,.8)+snap(t,7.5,.9),()=>{bg9('hall');
 const p=io((t-6.6)/.35);if(p>0){g.save();g.globalAlpha=p;line('M520 1330L470 1700',16,TEAL);for(let i=0;i<4;i++)at([512-i*13,1390+i*88],1,0,()=>{fill(E(0,0,12,8),'#fff')});g.restore();at([610,1250],back(p),0,()=>{shade(()=>fill(P('M-100 -44H100V44H-100Z'),TEAL));line('M-100 -44H100V44H-100Z',6,BK);label('حدودك',0,3,54,'#fff')});line('M610 1294V1400',10,BK)}
 stick({walk:u=>830+Math.min(1,Math.max(0,(u-7)/.8))*40,fl:1600,k:1.2,d:-1,who:'hero',seed:2},[[0,{...SAD,hF:[70,60],hB:[50,70]}],[5.4,{...SAD,hF:[90,20],hB:[70,30],lean:-.14}],[5.75,{...SAD,hF:[70,50],hB:[50,60],lean:-.04}],[6.05,{...SAD,cry:0,hF:[90,20],hB:[70,30],lean:-.2,ly:.6}],[7.4,{...SAD,eye:1.3,hF:[110,10],hB:[80,20],lean:-.16}]]);
 stick({walk:cr,fl:1620,k:1.26,who:'bad',seed:1},[[0,{...MAD,hF:[170,-30],pt:1,lean:.12}],[6.7,{...MAD,sm:.5,hF:[150,-10],pt:1,lean:.1}]].concat([]),);if(t<6.6)bolts(400,1000,1,t)
 });for(let i=0;i<3;i++){const a=[4.75,5.4,6.05][i],q=ph(t,a,a+.2);if(q>0&&t<6.65)at([400+i*140,500],back(q),-.12+i*.1,()=>{outlined('!',0,0,150,REDD)})}t9([[4.75,'يهينك مرة بعد مرة'],[6.75,'ويتجاوز حدودك',RED]])});
// ---------- chance after chance ----------
S9(8.2,t=>{sh9(t,pushIn(t,8.2,11,1.02,1.08),540,1160,0,()=>{bg9('wall');lanternV(540,650);const A=[8.95,9.6,10.25],i=t<9.55?0:t<10.2?1:2,u=t-A[i];
 for(let j=0;j<3;j++){const v=t-A[j]-.42;if(v>0){const w=Math.min(1,v/.45);at([mix(330,110+j*66,w),mix(1230,1590+j*22,w)-Math.sin(w*Math.PI)*190],1,-v*Math.max(0,1-v)*7+j*.5,()=>card9())}}
 const H=stick({x:790,fl:1600,k:1.22,d:-1,who:'hero',seed:2},[[0,{sm:.2,brow:-.5,hF:[90,80]}],...A.flatMap((a,j)=>[[a-.15,{sm:.3-.35*j,brow:-.6-.1*j,hF:[170,10],lean:.1}],[a+.3,{sm:.1-.4*j,brow:-.7,hF:[90,70]}]])]);
 stick({x:270,fl:1600,k:1.24,who:'bad',seed:1},[[0,{brow:.4,sm:.3,hF:[80,60]}],...A.flatMap((a,j)=>[[a,{brow:.3,sm:.6,hF:[160,10]}],[a+.38,{brow:.7,sm:.8,hF:[-110,95],hB:[60,110],lean:-.06,lx:-.2}]])]);
 if(u<.42&&u>-.2)at([mix(H.hF[0]-20,440,io(u/.3)),mix(H.hF[1]-30,1230,io(u/.3))],1,-.1,card9)});t9([[8.3,'وأنت تصبر…'],[9.45,'فرصة بعد فرصة',gold]])});
const card9=()=>{shade(()=>fill(P('M-62 -42H62V42H-62Z'),'#dff3f0'));line('M-62 -42H62V42H-62Z',6,BK);label('فرصة',0,3,44,'#1f7a73')};
// ---------- the day you answer ----------
S9(11,t=>{const b=t>12.4,q=clamp((t-11)/1.4);sh9(t,key(t,[[11,1.04],[12.4,1.1,'s']]),540,1130,snap(t,12.42,2),()=>{bg9('hall');
 const h=stick({x:660,fl:1620,k:1.42,d:-1,who:'hero',seed:2},[[0,{...SAD,hF:[50,120],shake:.2}],[11.6,{brow:.5,sm:-.6,grit:1,hF:[60,100],hB:[-60,100],shake:1}],[12.4,{brow:1,sm:-.6,op:.9,hF:[150,-40],hB:[-120,10],lean:.18}]],0);
 if(b){for(let i=0;i<6;i++){const a=3.55+i*.3,r=170+((t*3+i*.3)%1)*60;line(`M${h.head[0]+Math.cos(a)*r} ${h.head[1]+Math.sin(a)*r}l${Math.cos(a)*46} ${Math.sin(a)*46}`,11,REDD)}}
 const P9=stick({x:235,fl:1610,k:1.24,who:'bad',seed:1},[[0,{brow:.6,sm:.5,hF:[90,60]}],[12.5,{brow:.3,sm:1,hF:[120,20],lean:-.08}]]);if(b)phone9([P9.hF[0]+20,P9.hF[1]-44],1.25,.06)});t9(b?[[12.45,'كفى!',RED,150]]:[[11.15,'حتى يأتي يوم…']])});
// ---------- the whole story becomes your reaction ----------
S9(14,t=>{const r=io((t-17)/.9);sh9(t,key(t,[[14,1.12],[14.8,1.02,'e',.8],[17,1.1,'e',1]]),mix(540,330,r),1100,snap(t,14.05,.8),()=>{bg9('dark');
 g.save();g.globalAlpha=.5;fill(poly([500,300],[620,300],[900,1660],[420,1660]),'rgba(255,240,200,.55)');g.restore();
 at([640,690],.85+.015*Math.sin(t*3),0,()=>{shade(()=>fill(P('M-300 -240H300V240H-300Z'),BK));fill(P('M-280 -220H280V220H-280Z'),'#fff');at([0,-26],1.65,0,()=>{g.save();g.beginPath();g.rect(-160,-112,320,170);g.clip();fill(E(0,-26,56,56),'#fff');line(E(0,-26,56,56),8,BK);line('M-30 -52l20 10M30 -52l-20 10',8,BK);const o=16+Math.abs(Math.sin(t*9))*8;fill(E(0,-2,17,o),'#2a1c22');fill(E(-17,-32,6,8),BK);fill(E(17,-32,6,8),BK);fill(P('M-24 28h48v18h-48Z'),TEAL);line('M80 -70l20 -12M84 -28h24M-80 -70l-20 -12M-84 -28h-24',7,REDD);g.restore()});label('ردّ فعلك!',0,168,76,REDD)});
 [[470,1480,.92,1,'man'],[1010,1480,.92,-1,'woman'],[860,1500,.94,-1,'man']].forEach(([x,y,k,d,w],i)=>{const s=stick({x,fl:y,k,d,who:w,hair:i===0,seed:i+3},[[0,{brow:-.3,sm:-.4,ly:-.6,hF:[100,-30]}],[15,{brow:.5,sm:-.6,ly:-.5,hF:[110,-40]}]]);phone9([s.hF[0]+8*d,s.hF[1]-30],.8,.1*d)});flashes(t,[[540,1100],[930,1080],[790,1120]]);
 stick({x:690,fl:1640,k:1.02,d:-1,who:'hero',seed:2},[[0,{...SAD,eye:1.3,hF:[70,70],hB:[50,80],lx:-.2}],[16,{...SAD,ly:.7,hF:[40,110],hB:[-30,120],lean:.08}]]);
 // what came first stays in the shadow
 g.save();g.globalAlpha=.35+.65*r;at([140,mix(1120,985,r)],1+.16*r,-.08,()=>pic('insult','#e9ebee'));g.restore();const u=stick({x:370-80*r,fl:1670,k:1.06,d:-1,who:'bad',seed:1},[[0,{brow:.4,sm:.8,hF:[60,110]}],[17,{brow:.5,sm:.9,hF:[90,60],lx:-.3}]])});t9([[14.1,'وفجأة…'],[15.1,'القصة كلها: ردّ فعلك!',RED,92],[17.15,'لا إساءته الأولى',gold]])});
// ---------- he cuts pieces out ----------
S9(18.6,t=>{const a1=20.15,a2=21.8;sh9(t,pushIn(t,18.6,23.9,1.02,1.1),540,1100,snap(t,a1,.8)+snap(t,a2,.8),()=>{bg9('wall');line('M60 720Q540 780 1020 720',8,'#7c838f');
 const pin=(x,k,a)=>{const v=a?t-a:-1;at([x,870+(v>0?v*v*1900:0)],1.32,Math.sin(t*1.5+x)*.03+(v>0?v*2.4:0),()=>{pic(k);fill(P('M-12 -132h24v38h-24Z'),'#c99b68');line('M-12 -132h24v38h-24Z',5,BK)})};
 pin(870,'insult',a1);pin(540,'chance',a2);pin(210,'shout');
 for(const [x,a] of [[870,a1],[540,a2]])if(t>a+.1){g.save();g.setLineDash([18,16]);g.globalAlpha=.7;line(`M${x-120} 722H${x+120}V1018H${x-120}Z`,5,'#8b93a0');g.restore();label('؟',x,880,130,'#9aa2ae')}
 const w=u=>key(u,[[18.5,180],[18.6,690,'e',.95]]),d=t>21&&t<22.7?-1:1,s=stick({walk:w,fl:1640,k:1.2,d,who:'bad',seed:1},[[0,{brow:.6,sm:.6,hF:[130,70],hB:[-60,110],ly:-.3}],[19.6,{brow:.7,sm:.6,hF:[150,-125],ly:-1}],[20.35,{brow:.5,sm:.9,hF:[90,-70]}],[21.4,{brow:.7,sm:.6,hF:[150,-125],ly:-1}],[22.1,{brow:.4,sm:1,hF:[100,-40]}]]);
 const sn=Math.abs(Math.sin(t*9))*.4*(t<22.2?1:.2)+.12;at([s.hF[0]+12*d,s.hF[1]-34],1.1,0,()=>{for(const m of [-1,1]){g.save();g.rotate(m*sn);line('M0 24L0 -74',13,'#8d97a5');line('M0 24L0 -74',5,'#eef1f4');line(E(m*16,42,16,20),8,REDD);g.restore()}});
 });t9([[18.7,'يحذف من حكايته…'],[20.2,'ما فعله هو',RED],[21.85,'والفرص التي أعطيتَه',RED,92]])});
// ---------- crying to people ----------
S9(23.95,t=>{const w=u=>key(u,[[23.9,-90],[24,310,'e',1.6]]);sh9(t,pushIn(t,24.4,28.4,1.02,1.07),540,1140,0,()=>{bg9('square');
 [[640,1520,.98,'woman'],[968,1490,.96,'man'],[804,1500,.98,'man']].forEach(([x,y,k,wh],i)=>stick({x,fl:y,k,d:-1,who:wh,hair:i===1,seed:i+4},[[0,{sm:.2}],[25.4+i*.15,{...SAD,eye:1.2,hF:[100,20],hB:[60,30],lean:.06}],[26.6+i*.2,{...SAD,hF:[130,40],lean:.12}]]));
 stick({walk:w,fl:1620,k:1.26,who:'bad',seed:1,shout:[[26.35,28.3]]},[[0,{...CRY,op:.4,hF:[60,110]}],[25.7,{...CRY,hF:[150,20],hB:[-120,40],lean:-.05}],[26.4,{...CRY,hF:[60,60],hB:[130,50],lean:.08}]])});
 const b=ph(t,26.35,26.65);if(b>0){const q=back(b);at([420,560],q,0,()=>{const p=new Path2D();p.roundRect(-330,-90,660,180,60);p.moveTo(-90,86);p.lineTo(-90,170);p.lineTo(-20,86);shade(()=>fill(p,'#fff6df'));line('M-20 88L-90 170L-90 88',7,BK);const r=new Path2D();r.roundRect(-330,-90,660,180,60);line(r,7,BK);fill(P('M-86 78h62v14h-62Z'),'#fff6df');label('انظروا ماذا فعل بي!',0,4,68,REDD,600)})}t9([[24.1,'ثم يذهب إلى الناس باكياً'],[27.35,'اسمه: قلب الأدوار',gold]],300,88);if(t>27.5)say('DARVO',418,27.5,0,50,W9)});
// ---------- two sides ----------
S9(28.45,t=>{sh9(t,pushIn(t,28.45,30.4,1.02,1.08),540,1150,0,()=>{bg9('square');const q=ph(t,28.5,28.8);g.save();g.translate(540,1560);g.scale(1,.42);fill(E(0,0,205,205),'rgba(255,255,255,.85)');line(E(0,0,205,205),12,TEAL);line('M-110 -120L0 130L110 -120',46,BK);g.restore();
 stick({x:190,fl:1590,k:1.2,who:'hero',seed:2},[[0,{sm:.1,ly:.6,hF:[140,50],pt:1}]]);stick({x:890,fl:1590,k:1.2,d:-1,who:'bad',seed:1},[[0,{sm:-.2,brow:.3,ly:.6,hF:[140,50],pt:1}]]);
 at([300,740],back(q),0,()=>{fill(E(0,0,112,100),'#fff6df');line(E(0,0,112,100),7,BK);line('M-38 -44L0 44L38 -44',18,TEAL)});at([780,740],back(ph(t,28.9,29.2)),0,()=>{fill(E(0,0,112,100),'#fff6df');line(E(0,0,112,100),7,BK);line('M-38 44L0 -44L38 44',18,REDD)})});say('لكل خلاف جانبان',310,28.6,0,104,W9)});
const mirror=(x,who,d,L)=>{const q=archP(x-150,760,300,800);fill(archP(x-176,730,352,850),'#c9a566');line(archP(x-176,730,352,850),7,BK);fill(q,lg(x-150,760,x+150,1560,['#f4fbff','#d3e3ea']));g.save();g.clip(q);stick({x:x+10*d,fl:1560,k:1.02,d:-d,who,seed:3,a:.72},L);line(`M${x-120} 1100L${x+20} 860M${x-90} 1190L${x+90} 890`,10,'rgba(255,255,255,.7)');g.restore();line(q,6,BK)};
S9(30.42,t=>{sh9(t,key(t,[[30.4,1.02],[33.4,1.1,'e',1.5]]),540,1140,0,()=>{bg9('wall');
 const h=[[0,{sm:0,brow:-.3}],[31.8,{sm:-.2,brow:-.6,ly:.2}],[33.4,{sm:.6,brow:-.1,hF:[40,60]}]],b=[[0,{sm:-.5,brow:.5,lx:-.7}],[33.5,{sm:-.4,brow:-.6,ly:.2,lx:.5}]];
 mirror(885,'hero',1,h);mirror(195,'bad',-1,b);
 stick({x:655,fl:1660,k:1.1,who:'hero',seed:3},h);stick({x:425,fl:1660,k:1.1,d:t<33.45?1:-1,who:'bad',seed:3,a:1},t<33.45?[[0,{sm:-.5,brow:.6,hF:[20,120],hB:[-60,110]}]]:b)});t9([[30.55,'المسؤولية الحقيقية'],[32.2,'أن ينظر كلّ إنسان',W9],[33.45,'إلى دوره أيضاً',gold]])});
// ---------- do not let anyone rewrite it ----------
const mega=(p,a,k=1)=>at(p,k,a,()=>{const q=P('M-40 -26L120 -96V96L-40 26Z');fill(q,lg(0,-90,0,90,['#f07d6a','#b8382f']));line(q,8,BK);fill(E(120,0,26,96),'#7d211b');line(E(120,0,26,96),8,BK);const r=new Path2D();r.roundRect(-74,-28,40,56,10);fill(r,'#fff');line(r,7,BK)});
S9(34.95,t=>{const n=clamp((t-35.9)/2);sh9(t,pushIn(t,35,37.9,1.02,1.05),540,1150,0,()=>{bg9('wall');at([400,900],1,-.02,()=>{shade(()=>fill(P('M-310 -260H310V280H-310Z'),'#fffdf4'));line('M-310 -260H310V280H-310Z',8,BK);label('القصة',0,-196,66,BK);for(let i=0;i<4;i++){line(`M250 ${-110+i*92}H-250`,12,'#c7ccd4');const u=clamp(n*4-i);if(u>0)line(`M260 ${-110+i*92}${Array.from({length:Math.ceil(u*13)},(_,j)=>`L${260-(j+1)*40} ${-110+i*92+(j%2?16:-16)}`).join('')}`,13,REDD)}});
 const i=Math.min(3,Math.floor(n*4)),u=clamp(n*4-i),X=mix(660,140,u),Y=790+i*92;const stopH=io((t-37.1)/.5);
 const b=stick({x:mix(690,540,u*.7),fl:1650,k:1.24,d:-1,who:'bad',seed:1},[[0,{brow:.8,sm:.6,hF:[150,-95],ly:-.6}]]);at([b.hF[0]-14,b.hF[1]-20],1.2,-.7,()=>{fill(P('M-13 -16H13V130H-13Z'),REDD);line('M-13 -16H13V130H-13Z',6,BK);fill(P('M-13 -16L0 -52L13 -16Z'),BK)});
 stick({walk:u=>1190-262*io((u-35.2)/1),fl:1670,k:1.24,d:-1,who:'hero',seed:2},[[0,{brow:.2,sm:-.2}],[36.4,{brow:.5,sm:-.2,hF:[70,60],lean:-.04}]])});t9([[35.1,'لا تدع أحداً…'],[36.0,'يعيد كتابة القصة!',RED]])});
S9(37.88,t=>{const o=io((t-38.7)/.9),m=1-.55*o;sh9(t,key(t,[[37.9,1.08],[38.8,1.02,'e',.8]]),540,1140,(1-o)*2.2,()=>{bg9('square');
 const b=stick({x:150,fl:1560,k:1.08,who:'bad',seed:1,shout:[[37.9,41.2]]},[[0,{...MAD,hF:[110,-10],hB:[90,20],lean:.06}],[39.9,{brow:-.6,sm:-.8,hF:[100,20],hB:[80,40]}]]);mega([b.hF[0]+20,b.hF[1]-20],-.1,1.0*mix(1,.78,o));for(let i=0;i<4;i++){const u=(t*1.4+i/4)%1;g.save();g.globalAlpha=(1-u)*m;const R=90+u*230;const p=new Path2D();p.arc(b.hF[0]+110,b.hF[1]-30,R,-.6,.45);line(p,12,REDD);g.restore()}
 // the full story, unrolled
 if(o>0)at([690,840],1,0,()=>{g.save();const w=330*o;shade(()=>fill(P(`M${-w} -150H${w}V170H${-w}Z`),'#fffdf4'));line(`M${-w} -150H${w}V170H${-w}Z`,8,BK);g.beginPath();g.rect(-w,-150,w*2,320);g.clip();['insult','chance','shout'].forEach((k,i)=>at([208-i*208,8],.98,0,()=>pic(k)));g.restore();for(const x of [-w,w]){const r=new Path2D();r.roundRect(x-18,-176,36,372,16);fill(r,'#c99b68');line(r,7,BK)}});
 [[1040,1480,'woman'],[915,1510,'man']].forEach(([x,y,wh],i)=>{const turn=t>39.1+i*.18;stick({x,fl:y,k:.86,d:-1,who:wh,hair:i===1,seed:i+4},[[0,{brow:-.3,sm:-.3}],[39.2+i*.18,{brow:-.2,sm:.5,ly:-.8,hF:[80,40]}]])});
 stick({x:605,fl:1670,k:1.16,d:1,who:'hero',seed:2},[[0,{brow:-.1,sm:0}],[38.6,{brow:-.1,sm:.7,hF:[128,-128],ly:-.3}],[40.2,{brow:0,sm:1,hF:[128,-124],hB:[-100,20]}]])});t9([[38.0,'لأنه الأعلى صوتاً',RED],[39.3,'احكِ القصة كاملة',gold,112]])});
// ---------- cover, references ----------
oneFilm('009',hook9,3.5);
refCard=function(){backCard();outlined('المراجع',540,560,88,'#ffd36a');g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#eef2ff';g.font='600 34px sans-serif';['Harsey, S. J., & Freyd, J. J. (2020).','Deny, Attack, and Reverse Victim','and Offender (DARVO). Journal of Aggression,','Maltreatment & Trauma.'].forEach((l,i)=>g.fillText(l,540,740+i*62));outlined('الفكرة مستوحاة من',540,1110,56);g.direction='ltr';g.fillStyle='#ffd36a';g.font='800 46px sans-serif';g.fillText('Mind Decoded',540,1190);outlined('الرسوم والإنتاج: تميّز 10X',540,1330,52)};
