// «عقاب مهذّب»: scenes keep their own clock; MAP locks it to the recording. No words on screen.
// voice clock -> scene clock: every pair ties a word of the recording to the moment drawn for it (also read by cues.py)
const MAP=[[0,0.9],[1.0,1.5],[1.84,2.04],[3.75,3.1],[4.42,4.32],[6.72,6.45],[7.65,7.2],[9.95,10.25],[11,11.72],[12.15,13.15],[13.45,14.35],[15.3,15.65],[16.25,16.3],[16.25,26.15],[18.54,28.55],[19.34,30.3],[20.14,31.5],[20.54,31.72],[21.44,32.65],[22.34,34.12],[24.39,36.05],[24.82,36.35],[25.74,37.72],[27.79,39.75],[28.79,40.95],[30.89,42.92],[33.74,45.5],[35.69,47.75],[36.04,47.94],[36.04,16.45],[37.39,17.15],[37.99,18.06],[39.49,19.92],[42.39,24.0],[42.39,49.3],[44.25,51.18],[44.37,51.2],[45.66,52.84],[46.76,54.2],[47.91,55.6],[49.31,57],[49.31,59.35],[50.51,61],[51.71,62.2],[53.22,63.7]];
const VO=51.72,REC=n=>{let i=0;while(i<MAP.length-2&&n>=MAP[i+1][0])i++;const [a,b]=MAP[i],[c,d]=MAP[i+1];return b+(d-b)*(n-a)/(c-a)};TITLE='عقاب مهذّب';EPV[3]=53.1-3.5;SC[3].length=0;nightT=()=>false;
frame=function(T0){const t=REC(T0);g.setTransform(1,0,0,1,0,0);window.T=t;let sc=SC[3][0];for(const q of SC[3])if(t>=q[0])sc=q;sc[1](t);g.setTransform(1,0,0,1,0,0);const q=g.createRadialGradient(540,1000,560,540,960,1350);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(20,30,60,.2)');g.fillStyle=q;g.fillRect(0,0,W,H)};
const S10=(a,fn)=>add(3,a,fn),cm=(t,z,cx,cy,k,fn)=>cam(z,cx+Math.sin(t*71)*k,cy+Math.cos(t*83)*k,fn);
const NV={who:'woman',veil:['#58bdb3','#2c8f87'],robe:['#8d93b8','#b6bbd8','#7b81a6'],seed:2},LV={who:'woman',veil:['#b58ac0','#835a92'],robe:['#d9c6a4','#efe2c8','#bfa982'],seed:5},BS={who:'bad',glasses:1,seed:1},CO={who:'man',hair:1,seed:4};
const act10=(c,x,fl,k,d,L,o={})=>stick({...c,x,fl,k,d,...o},L);
const to=(x,fl,k,d,X,Y)=>[(X-x)/(k*d),(Y-fl)/k+377];
const JOY={brow:-.2,sm:1,op:.5},SHO={eye:1.3,brow:-1,sm:-.6,op:.6},LOW={brow:-.8,sm:-.6},GRIN={brow:-.1,sm:1};
// things
const tickP=(k=1)=>line(`M${-24*k} ${2*k}L${-6*k} ${22*k}L${30*k} ${-26*k}`,11*k,REDD);
const sheet10=(done,k=1)=>{shade(()=>fill(P(`M${-52*k} ${-68*k}h${104*k}v${136*k}h${-104*k}Z`),'#fffdf6'));line(`M${-52*k} ${-68*k}h${104*k}v${136*k}h${-104*k}Z`,6,BK);for(let i=0;i<4;i++)line(`M${36*k} ${(-44+i*22)*k}h${(i===3?-40:-72)*k}`,5*k,'#aab3bf');if(done)at([-6*k,30*k],1,0,()=>tickP(k))};
// pile of n sheets seen from the front, bottom centre at x,y; returns the top
const pile=(x,y,n,o={})=>{const w=o.w||210,h=o.h||13;for(let i=0;i<n;i++){const j=Math.sin(i*5.3+(o.s||0))*9+(o.wob||0)*i*i*.05,Y=y-(i+1)*h;const p=P(`M${x+j-w/2} ${Y}h${w}v${h}h${-w}Z`);fill(p,i%4===3?'#dfe6ea':'#fffdf6');line(p,4,BK);if(o.done&&i%3===1)line(`M${x+j+w/2-34} ${Y+h/2}h22`,6,REDD)}return [x,y-n*h]};
const desk10=(x,y,w,o={})=>{const p=P(`M${x-w/2+22} ${y+26}h${w-44}V${o.fl||1600}h${-(w-44)}Z`);fill(p,lg(0,y,0,1620,['#d3a777','#b58656']));line(p,7,BK);const q=new Path2D();q.roundRect(x-w/2,y,w,32,10);shade(()=>fill(q,'#e6bd8c'));line(q,7,BK);if(o.dr)o.dr()};
const fly10=(t,a,x,y,n=9)=>{const u=t-a;if(u<0||u>1.6)return;for(let i=0;i<n;i++){const vx=Math.sin(i*2.4)*520,vy=-760-((i*97)%360);at([x+vx*u,y+vy*u+1100*u*u],.8,i+u*5*(i%2?1:-1),()=>sheet10(i%3===0))}};
const pen10=(p,a=.5)=>at(p,1,a,()=>{fill(P('M-9 -74h18v66l-9 22l-9 -22Z'),REDD);line('M-9 -74h18v66l-9 22l-9 -22Z',5,BK)});
const medal=(p,k=1)=>at(p,k,0,()=>{fill(E(0,0,44,44),lg(-40,-40,40,40,['#fff0b0','#f0b93a','#b9801c']));line(E(0,0,44,44),7,BK);const q=new Path2D();for(let i=0;i<10;i++){const r=i%2?11:25,a=-Math.PI/2+i*Math.PI/5;q[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}q.closePath();fill(q,'#fff7d6')});
const ball=(p,k=1)=>at(p,k,0,()=>{fill(E(0,0,112,112),(()=>{const q=g.createRadialGradient(-36,-44,10,0,0,120);q.addColorStop(0,'#8c95a6');q.addColorStop(.4,'#4a5060');q.addColorStop(1,'#1d212b');return q})());line(E(0,0,112,112),8,BK);fill(E(0,-118,26,16),'#4a5060');line(E(0,-118,26,16),7,BK)});
const chain=(a,b,sag=30)=>{const n=Math.max(3,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/30));for(let i=0;i<=n;i++){const u=i/n,x=mix(a[0],b[0],u),y=mix(a[1],b[1],u)+Math.sin(u*Math.PI)*sag;const e=E(x,y,i%2?9:13,i%2?16:12);line(e,12,BK);line(e,5,'#9aa3b3')}};
const ribbon=(a,b,c)=>{line(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}`,22,BK);line(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}`,13,REDD)};
const clock10=(x,y,r,h)=>{shade(()=>fill(E(x,y,r,r),'#fff'));line(E(x,y,r,r),8,BK);for(let i=0;i<12;i++){const a=i*TAU/12;line(`M${x+Math.sin(a)*r*.78} ${y-Math.cos(a)*r*.78}L${x+Math.sin(a)*r*.88} ${y-Math.cos(a)*r*.88}`,4,BK)}const a=h*TAU/12,b=h*TAU;line(`M${x} ${y}L${x+Math.sin(a)*r*.5} ${y-Math.cos(a)*r*.5}`,9,BK);line(`M${x} ${y}L${x+Math.sin(b)*r*.74} ${y-Math.cos(b)*r*.74}`,6,REDD)};
const lines10=(c,r,n=7,a0=3.4,da=.42)=>{const t=window.T;for(let i=0;i<n;i++){const a=a0+i*da,q=r+((t*3+i*.3)%1)*40;line(`M${c[0]+Math.cos(a)*q} ${c[1]+Math.sin(a)*q}l${Math.cos(a)*44} ${Math.sin(a)*44}`,11,REDD)}};
// ---------- 1: done first, then the pile lands ----------
function hook10(t){const H=2.04;cm(t,t<H?1.04+.1*clamp((1.25-t)/.35)**2:1.04+.07*spring(t-H,2,6),470,1020,snap(t,H,2.6),()=>{staff10();
 fly10(t,.84,640,1250,7);fly10(t,H,400,1150);const K=1.6,f=1660,nx=360;const hot=t>H;
 const u=(t*3.2)%1,tk=t<.95?[40+Math.sin(u*TAU)*16,148+Math.cos(u*TAU)*10]:null;
 const N=act10(NV,nx,f,K,1,[[0,{brow:.1,sm:.4,ly:.8,hF:tk||[70,140],hB:[-60,140],lean:.06}],[.95,{...JOY,hF:[150,-110],hB:[-150,-110],lean:-.05}],[1.75,{brow:-.5,sm:.1,hF:[110,20],hB:[-110,40],lx:.9}],[H,{...SHO,op:.9,hF:[172,-6],hB:[-150,40],lean:-.2,tilt:-.1}]]);
 desk10(400,1330,700);
 if(!hot){at([330,1316],.9,0,()=>{g.scale(1,.34);sheet10(t>.8)});pile(170,1330,7,{done:1,w:170});if(t<.95)pen10([N.hF[0]+10,N.hF[1]-10],.4)}else pen10([610,1320],1.5);
 const bx=key(t,[[1.1,1330],[1.15,880,'e',.75]]),B=act10(BS,bx,1690,1.55,-1,[[0,{...GRIN,hF:[140,60],hB:[120,76]}],[H-.16,{...GRIN,hF:[150,20],hB:[130,36],lean:-.1}],[H-.02,{...GRIN,brow:.3,hF:[172,90],hB:[150,100],lean:.24}]],{carry:1,walk:t<1.95?u=>key(u,[[1.1,1330],[1.15,880,'e',.75]]):null});
 const q=clamp((t-H+.1)/.1),px=mix((B.hF[0]+B.hB[0])/2-20,400,q),py=mix(B.hF[1]+20,1330,q*q);if(t>1)pile(px,py,16,{w:230,s:2});
 if(hot)lines10(N.head,175)})}
S10(0,hook10);
// ---------- 2: the school, then the staff room ----------
S10(3.1,t=>cm(t,1.0,540,960,0,()=>{bg9('yard');clock10(540,780,84,7.5+(t-3.1)*.02);const r=Math.sin(t*26)*.35;at([760,660],1,r,()=>{fill(P('M-40 50Q-34 -30 0 -34Q34 -30 40 50Z'),'#f0b93a');line('M-40 50Q-34 -30 0 -34Q34 -30 40 50Z',7,BK);fill(E(0,60,13,13),BK)});
 [[420,1540,.84,430,'#d5493f'],[130,1610,.9,430,'#e0a13c'],[-180,1700,.96,430,'#4f8fb0']].forEach(([x,y,k,v,c],i)=>{const d=v>0?1:-1;const X=u=>x+(u-2.7)*v;at([X(t)-d*44,y-330*k],k,0,()=>{const q=new Path2D();q.roundRect(-46,-40,92,130,26);fill(q,c);line(q,7,BK)});act10({who:i===1?'woman':'man',hair:i!==1,seed:i+6,...(i===1?{veil:['#f4f6f8','#c9d2dc'],robe:['#6f9fc0','#9cc2dc','#5b87a6']}:{})},0,y,k,d,[[0,{...JOY}]],{walk:X})})}));
const colleague=(t,L,o)=>act10(CO,820,1610,1.3,-1,L,o);
S10(4.32,t=>cm(t,1.03,540,1000,0,()=>{staff10();const n=Math.floor((t-4.3)/.42),u=((t-4.3)%.42)/.42,end=t>6.45;
 const N=act10(NV,300,1620,1.34,1,[[0,{brow:.2,sm:.4,ly:.8,lean:.08}],[6.45,{...JOY,hF:[150,-100],hB:[-140,-60]}]].map(([a,o])=>[a,a?o:{...o,hF:[56+Math.sin(u*TAU)*18,150+Math.cos(u*TAU)*9],hB:[-90,140]}]));
 const C=colleague(t,[[0,{eye:.1,brow:-.3,sm:-.1,op:.25,tilt:.24+Math.sin(t*2.2)*.05,hF:[70,150],hB:[-60,150],ly:.5,lean:.06}]]);
 desk10(290,1330,500);desk10(820,1330,440);
 pile(120,1330,end?0:Math.max(0,6-n),{w:130,h:15});pile(480,1330,end?9:3+n,{w:130,h:15,done:1});pile(930,1330,14,{w:170,s:3});
 if(!end){at([mix(300,300,u),1316],.9,0,()=>{g.scale(1,.34);sheet10(u>.5)});if(u<.45&&n>0)at([mix(300,480,u/.45),mix(1300,1230-n*12,u/.45)-Math.sin(u/.45*Math.PI)*90],.8,u*2,()=>sheet10(1));pen10([N.hF[0]+8,N.hF[1]-10],.4)}
 const z=(t*.8)%1;for(let i=0;i<2;i++){const q=(z+i*.5)%1;g.save();g.globalAlpha=Math.sin(q*Math.PI)*.8;fill(E(C.head[0]-80-q*50,C.head[1]-90-q*120,10+q*18,10+q*18),'#cfe4ee');line(E(C.head[0]-80-q*50,C.head[1]-90-q*120,10+q*18,10+q*18),5,BK);g.restore()}}));
// ---------- 3: the colleague's papers cross the room ----------
S10(7.2,t=>{const P1=8.55,P2=10.25;cm(t,1.03,540,1000,snap(t,P2,1.1),()=>{staff10();
 act10(NV,300,1620,1.34,1,[[0,{sm:.6,brow:-.2,hF:[70,140],hB:[-90,140],lx:.7}],[8.6,{sm:0,brow:-.5,lx:.8,hF:[70,130],hB:[-90,140]}],[P2,{...SHO,lx:.5,hF:[40,150],hB:[-140,20],lean:-.12}],[11,{...LOW,hF:[40,150],hB:[-110,100]}]]);
 colleague(t,[[0,{eye:.1,brow:-.3,op:.2,tilt:.24,hF:[70,150],hB:[-60,150]}],[8.4,{eye:1.2,brow:-.5,sm:.3,hF:[110,90],hB:[-100,90]}],[9.3,{...GRIN,eye:.1,lean:-.14,hF:[150,-60],hB:[-150,-60]}]]);
 desk10(290,1330,500);desk10(820,1330,440);pile(480,1330,9,{w:130,h:15,done:1});if(t<P1)pile(930,1330,14,{w:170,s:3});
 const X=u=>key(u,[[7.2,1330],[7.25,1010,'e',1],[8.75,620,'e',1.25]]);const B=act10(BS,0,1750,1.45,-1,[[0,{...GRIN,hF:[90,80],hB:[-40,130]}],[8.15,{...GRIN,hF:[to(1010,1750,1.45,-1,930,1290)[0],60],hB:[90,70],lean:.08}],[P1+.1,{...GRIN,hF:[140,80],hB:[122,92],lean:-.06}],[P2-.15,{...GRIN,hF:[178,40],hB:[150,60],lean:.2}],[10.7,{...GRIN,hF:[80,90],hB:[-40,140]}]],{walk:X,carry:1});
 if(t>=P1){const q=io((t-P2+.2)/.2),c=[(B.hF[0]+B.hB[0])/2-14,B.hF[1]+10],a=io((t-P1)/.2);pile(mix(mix(930,c[0],a),300,q),mix(mix(1330,c[1],a),1330,q),14,{w:170,s:3})}})});
S10(11.72,t=>cm(t,1.0,540,960,0,()=>{staff10();
 act10(NV,290,1960,2.1,1,[[0,{...LOW,lx:.8,ly:-.1}],[12.1,{sm:.5,brow:-.7,lx:.7,hB:[-60,140],hF:[30,130]}]]);
 pile(330,1760,26,{w:330,h:17,s:3});desk10(330,1760,800,{fl:2000});
 act10(BS,850,1990,2.1,-1,[[0,{...GRIN,hF:[60,130]}],[11.95,{...GRIN,hF:[126,70],hB:[-60,110],lean:.05}],[12.45,{...GRIN,hF:[132,84],lean:.1}],[12.75,{...GRIN,hF:[126,66],lean:.05}]],{shout:[[11.95,12.95]]})}));
// ---------- 4: alone until evening ----------
S10(13.15,t=>{const n=io((t-14.35)/1.3);cm(t,1.03,520,1010,0,()=>{staff10(n);clock10(560,420,74,1+n*6);
 const X=u=>key(u,[[13.1,800],[13.3,1330,'e',1.5]]);if(t<14.9)act10(CO,0,1600,1.35,1,[[0,{...GRIN,hF:[165,-30],hB:[-40,120]}]],{walk:X,carry:1});
 const u=(t*(2.6-n*1.2))%1,N=act10(NV,430,1660,1.6,1,[[0,{sm:.8,brow:-.5,lx:.6}],[14.1,{...LOW,ly:.8,lean:.1,drop:10}],[15.3,{...LOW,eye:.6,ly:.9,lean:.2,drop:26,tilt:.14}]].map(([a,o])=>[a,{...o,hF:a?[60+Math.sin(u*TAU)*16,142+Math.cos(u*TAU)*8]:[90,120],hB:[-80,130]}]));
 desk10(470,1330,820);pile(760,1330,Math.round(21-n*5),{w:210,s:3});pile(240,1330,Math.round(2+n*5),{w:170,done:1});at([500,1316],.9,0,()=>{g.scale(1,.34);sheet10(u>.5)});if(t>14.1)pen10([N.hF[0]+8,N.hF[1]-10],.4);
 if(n>.3){g.save();g.globalAlpha=clamp((n-.3)*2);halo9(190,1240,330,'rgba(255,205,120,.55)');g.restore()}g.save();g.translate(-200,0);line('M300 1330V1190Q300 1120 350 1110',10,BK);fill(P('M316 1120L390 1076L430 1150L340 1176Z'),n>.3?'#ffd77a':'#9aa9c4');line('M316 1120L390 1076L430 1150L340 1176Z',7,BK);g.restore()})});
// ---------- 5: peak: a medal that turns into a weight ----------
const peakB=(t,M)=>{cm(t,t<M?1.05:1.05+.07*spring(t-M,2,6),570,1060,snap(t,M+.12,3.4),()=>{bg9(t<M?'stage':'stageR');
 const put=17.15,on=t>put,hv=t>M,N=act10(NV,340,1640,1.6,1,[[0,{sm:.2,brow:-.4,lx:.7}],[put,{sm:.7,brow:-.3,ly:.6,hF:[60,100],hB:[-60,110]}],[M+.06,{...SHO,ly:.9,lean:.42,drop:60,hF:[70,150],hB:[40,160],tilt:.1}],[M+.9,{...LOW,ly:.8,lean:.42,drop:60,shake:.5,grit:1,hF:[70,150],hB:[40,160]}]]);
 const B=act10(BS,870,1660,1.6,-1,[[0,{...GRIN,hF:[110,10],hB:[90,20]}],[16.75,{...GRIN,hF:[185,20],hB:[170,40],lean:.16}],[put+.1,{...GRIN,hF:[70,110],hB:[56,120]}],[M+.3,{...GRIN,eye:.1,hF:[74+Math.sin(t*16)*16,64],hB:[74-Math.sin(t*16)*16,74]}]]);
 const nk=[N.head[0],N.head[1]+150],ch=[nk[0]+14,nk[1]+190];
 if(!hv){const q=io((t-put+.25)/.25),p=[mix(B.hF[0]-10,ch[0],q),mix(B.hF[1]+70,ch[1],q)];ribbon([mix(B.hF[0]-30,nk[0]-44,q),mix(B.hF[1],nk[1],q)],p,[mix(B.hB[0]+10,nk[0]+48,q),mix(B.hB[1],nk[1],q)]);if(on)for(let i=0;i<8;i++){const a=i*TAU/8+t,r=74+Math.sin(t*9+i)*10;line(`M${p[0]+Math.cos(a)*r} ${p[1]+Math.sin(a)*r}l${Math.cos(a)*22} ${Math.sin(a)*22}`,7,'#f0b93a')}medal(p,1.15)}
 else{const q=clamp((t-M)/.14),p=[mix(ch[0],560,q),mix(ch[1],1560,q*q)];chain([nk[0]+10,nk[1]+14],[p[0],p[1]-120],16);ball(p,mix(.4,1.15,q));if(t>M+.12)for(let i=0;i<6;i++)line(`M${560+(i-2.5)*74} 1690l${(i-2.5)*16} ${34-Math.abs(i-2.5)*6}`,9,BK)}})};
S10(16.45,t=>peakB(t,18.06));
// ---------- 6: what to do tomorrow morning ----------
S10(19.92,t=>{const lift=24.4,g1=io((t-lift)/.35);cm(t,key(t,[[20,1.03],[24.2,1.0,'e',.3]]),540,1060,0,()=>{bg9('klass');
 const W0=act10({who:'man',hair:1,seed:7,tie:0},300,1650,1.6,1,[[0,{...LOW,hF:[136,104],hB:[116,116],lean:-.14,drop:26,shake:.35}],[21.9,{...SHO,hF:[136,106],hB:[116,118],lean:-.18,drop:34,shake:.5,lx:.9}],[lift+.15,{sm:.2,brow:-.5,hF:[130,90],hB:[110,102],lean:-.04,lx:.8}],[25.2,{...JOY,hF:[130,90],hB:[110,102],lean:0,lx:.8}]]);
 const X=u=>key(u,[[19.9,1330],[20.1,850,'e',1.3],[lift+.15,905,'e',.5]]);const L=act10(LV,0,1670,1.6,-1,[[0,{...GRIN,hF:[90,20],hB:[-40,120]}],[21.7,{...GRIN,op:.3,hF:[150,-10],hB:[-40,120],lean:.1}],[22.9,{brow:-.4,sm:0,eye:1.2,hF:[70,70],hB:[-30,120],ly:.2}],[lift-.35,{sm:.3,hF:[182,-20],hB:[165,10],lean:.16}],[lift+.1,{...GRIN,hF:[140,84],hB:[122,98],lean:-.05}]],{walk:X,carry:1});
 const c=[(W0.hF[0]+W0.hB[0])/2+6,W0.hF[1]-8];pile(c[0],c[1],6,{w:190,s:1});const wob=t<lift?Math.sin(t*5)*3:0;const c2=[(L.hF[0]+L.hB[0])/2,L.hF[1]-8];pile(mix(c[0]+wob,c2[0],g1),mix(c[1]-78,c2[1],g1)-Math.sin(g1*Math.PI)*60,15,{w:190,s:4,wob:t<lift?Math.sin(t*5)*.7:0});
 if(t<lift-.3)at([L.hF[0]-26,L.hF[1]-60],1.05,-.1+Math.sin(t*3)*.04,()=>sheet10(0))})});
// ---------- 7: next day, finished early, and hidden ----------
const drawer=(x,y,o,papers)=>{const w=250,h=110;if(o>0){fill(P(`M${x-w/2+8} ${y-h/2+4}h${w-16}l10 ${o*58}h${-w+4-8}Z`),'#3a2a1c');line(`M${x-w/2+8} ${y-h/2+4}h${w-16}l10 ${o*58}h${-w+4-8}Z`,6,BK);if(papers)papers()}const q=new Path2D(),s=1+o*.08;q.roundRect(x-w*s/2,y-h/2+o*54,w*s,h*s,10);shade(()=>fill(q,'#dbae7c'));line(q,7,BK);line(`M${x-34} ${y+o*58}h68`,13,BK);line(`M${x-34} ${y+o*58}h68`,5,'#e9c987')};
S10(26.15,t=>{const a=30.35,o=io((t-a)/.25)*(1-io((t-31.2)/.16));cm(t,key(t,[[26,1.03],[30.2,1.14,'e',.3]]),key(t,[[26,520],[30.2,600,'e',.3]]),1080,snap(t,31.34,.7),()=>{staff10();const n=Math.floor((t-26.1)/.36),u=((t-26.1)%.36)/.36,end=t>28.55;clock10(560,420,74,9+(t-26)*.06);
 const put=io((t-30.65)/.45),N=act10(NV,420,1660,1.6,1,[[0,{brow:.2,sm:.5,ly:.8,lean:.08}],[28.55,{...GRIN,hF:[80,120],hB:[-90,110],lean:-.05}],[29.85,{eye:1.3,brow:-.6,sm:-.1,lx:-1,hF:[90,130],hB:[-80,130]}],[30.15,{eye:1.3,brow:-.6,sm:-.1,lx:1.3,hF:[110,130],hB:[-60,130]}],[30.6,{brow:-.5,sm:-.1,ly:1,lx:.9,lean:.22,hF:[168,110],hB:[80,150]}],[31.4,{brow:-.5,sm:.3,lx:-.8,lean:0,hF:[90,135],hB:[-80,135]}]].map(([a,o])=>[a,a?o:{...o,hF:[56+Math.sin(u*TAU)*18,146+Math.cos(u*TAU)*9],hB:[-90,135]}]));
 desk10(480,1330,860);const sy=mix(1330,1470,put),sx=mix(680,740,put);if(t<30.65)pile(680,1330,end?13:Math.min(13,5+n),{w:190,done:1});
 drawer(740,1470,o,()=>{if(put>0){g.save();g.beginPath();g.rect(500,900,500,572);g.clip();pile(sx,sy+30,13,{w:mix(190,200,put),done:1});g.restore()}});
 if(!end){at([450,1316],.9,0,()=>{g.scale(1,.34);sheet10(u>.5)});if(u<.45)at([mix(450,680,u/.45),mix(1290,1240-n*10,u/.45)-Math.sin(u/.45*Math.PI)*80],.8,u*2,()=>sheet10(1));pen10([N.hF[0]+8,N.hF[1]-10],.4)}else if(t<30.3)at([680,1330-13*13-70],1,0,()=>{g.scale(back((t-28.55)/.25),back((t-28.55)/.25));tickP(1.5)})})});
// ---------- 8: have you finished? ----------
const ask=(t,z,cx,cy)=>cm(t,z,cx,cy,0,()=>{staff10();
 const no=t>36.3?Math.sin((t-36.3)*13)*.12*Math.exp(-(t-36.3)*.8):0;act10(NV,310,1660,1.6,1,[[0,{brow:-.3,sm:.2,lx:-.2,hF:[80,135],hB:[-80,135]}],[31.95,{eye:1.25,brow:-.7,sm:-.1,lx:.9}],[34.1,{brow:-.6,sm:-.3,ly:1.2,lx:.6,lean:.1,tilt:.12,hF:[80,140],hB:[-80,140]}],[35.95,{brow:-.4,sm:0,lx:.9}],...[[36.35,.3],[36.58,.05],[36.72,.28],[36.95,0]].map(([a,op])=>[a,{brow:-.45,sm:.15,op,lx:.8,tilt:0,hF:[90,90],hB:[-80,120]}])].map(([a,o])=>[a,{...o,tilt:(o.tilt||0)+no}]));
 desk10(370,1330,700);drawer(480,1470,.34,()=>{g.save();g.beginPath();g.rect(300,1300,400,160);g.clip();pile(480,1478,6,{w:200,done:1});at([440,1420],.62,-.12,()=>sheet10(1));at([520,1424],.62,.1,()=>sheet10(1));g.restore()});
 const X=u=>key(u,[[31.6,1330],[31.65,850,'e',.9]]);act10(BS,0,1700,1.6,-1,[[0,{...GRIN,hF:[90,60],hB:[-40,130]}],[32.6,{brow:-.5,sm:.5,hF:[140,40],hB:[-50,120],lean:.1}],[34,{brow:-.5,sm:.3,hF:[80,90],hB:[-50,120]}],[36.9,{eye:1.2,brow:-.9,sm:-.3,hF:[60,110],lean:-.05}]],{walk:X,shout:[[32.65,33.75]]})});
S10(31.72,t=>ask(t,1.03,540,1040));
S10(34.12,t=>ask(t,key(t,[[34.1,1.5],[34.75,1.62,'e',.45]]),key(t,[[34.1,360],[34.75,400,'e',.45]]),key(t,[[34.1,960],[34.75,1290,'e',.45]])));
S10(36.05,t=>ask(t,1.12,520,1060));
// ---------- 9: the price of finishing ----------
S10(37.72,t=>{const a=39.75,b=40.95,D=[a+.5,b+.45];cm(t,key(t,[[37.7,1.5],[39.1,1.03,'e',.35]]),key(t,[[37.7,300],[39.1,540,'e',.35]]),key(t,[[37.7,980],[39.1,1040,'e',.35]]),snap(t,D[0],1.4)+snap(t,D[1],2.6),()=>{bg9('stage');
 const jig=(t>a+.1&&t<D[0])||(t>b+.1&&t<D[1])?Math.sin(t*60)*5:0;
 g.save();g.translate(jig,0);const m=new Path2D();m.roundRect(600,760,400,420,36);shade(()=>fill(m,lg(600,0,1000,0,['#c8d0da','#eef1f4','#aab4c2'])));line(m,8,BK);fill(P('M630 850h130v26h-130Z'),BK);for(let i=0;i<3;i++)fill(E(850+i*52,863,16,16),[REDD,'#f0b93a',TEAL][(i+Math.floor(t*6))%3]);line(E(800,1000,64,64),8,BK);const ga=t*4*(jig?4:1);for(let i=0;i<3;i++){const q=ga+i*TAU/3;line(`M800 1000L${800+Math.cos(q)*54} ${1000+Math.sin(q)*54}`,9,BK)}fill(P('M660 1180h280l30 60h-340Z'),'#5d6470');line('M660 1180h280l30 60h-340Z',7,BK);g.restore();
 const N=act10(NV,290,1660,1.6,1,[[0,{...LOW,hF:[92,50],hB:[-60,130],ly:.5,lx:.5}],[38.5,{brow:-.5,sm:-.2,eye:1.1,hF:[92,40],ly:-.1,lx:.2}],[a-.25,{sm:.3,brow:-.3,hF:[188,-50],lean:.1}],[D[0],{...SHO,hF:[90,40],hB:[-120,60],lean:-.1}],[b-.2,{sm:.1,brow:-.6,hF:[188,-50],lean:.1}],[D[1],{...SHO,hF:[150,20],hB:[-140,40],lean:-.16}],[42.0,{brow:.2,sm:-.5,hF:[50,140],hB:[-110,120],lx:.8,lean:-.04}]]);
 const has=t<a||(t>D[0]+.1&&t<b);if(has)at([N.hF[0]+20,N.hF[1]-50],.95,.08,()=>sheet10(1));for(const q of [a,b]){const v=(t-q)/.16;if(v>=0&&v<1){g.save();g.beginPath();g.rect(0,0,1080,864);g.clip();at([690,mix(790,960,v)],.9,0,()=>sheet10(1));g.restore()}}
 const pl=(q,n,base,s)=>{const v=clamp((t-q+.14)/.14);if(v>0)pile(800,mix(1250,base,v*v),n,{w:250,s,h:14})};pl(D[0],9,1680,2);pl(D[1],20,1680-126,5);
 if(t>D[1])fly10(t,D[1],800,1400,7)})});
// ---------- 10: the leader honours an empty chair ----------
const cup=(p,k=1)=>at(p,k,0,()=>{fill(P('M-50 -90H50Q50 -10 12 6V40H34V62H-34V40H-12V6Q-50 -10 -50 -90Z'),lg(-50,0,50,0,['#fff0b0','#f0b93a','#b9801c']));line('M-50 -90H50Q50 -10 12 6V40H34V62H-34V40H-12V6Q-50 -10 -50 -90Z',7,BK);line('M-50 -74q-44 4 -34 40q8 22 44 22M50 -74q44 4 34 40q-8 22 -44 22',8,BK)});
S10(42.92,t=>cm(t,1.03,540,1020,0,()=>{staff10();fill(P('M860 760H1100V1470H860Z'),lg(860,0,1080,0,['#fff3cf','#ffe3a0']));line('M860 1470V760H1100',16,'#a97a4a');line('M860 1470V760H1100',5,BK);
 const X=u=>key(u,[[42.9,690],[43.1,1290,'l',2.5]]);if(t<46.1){const N=act10(NV,0,1540,1.42,1,[[0,{...LOW,hF:[96,70],hB:[80,84]}],[44.9,{brow:-.2,sm:.3,hF:[96,70],hB:[80,84]}]],{walk:X,carry:1});const c=[(N.hF[0]+N.hB[0])/2+8,N.hF[1]];line(`M${c[0]+20} ${c[1]-100}q-6 -60 10 -90`,8,'#5a9a72');fill(E(c[0]+44,c[1]-176,28,14),'#5a9a72');fill(E(c[0]+4,c[1]-160,26,13),'#6cb387');fill(P(`M${c[0]-86} ${c[1]-96}h172v104h-172Z`),'#d9b07a');line(`M${c[0]-86} ${c[1]-96}h172v104h-172Z`,7,BK);line(`M${c[0]-86} ${c[1]-66}h172`,5,BK)}
 desk10(700,1380,420,{fl:1610});if(t>43.2)pen10([690,1372],1.5);
 const B=act10(BS,330,1700,1.6,t<45.55?-1:1,t<45.55?[[0,{...GRIN,ly:.4,hF:[126,92],hB:[104+Math.sin(t*12)*14,66+Math.cos(t*12)*14]}]]:[[45.5,{...GRIN,hF:[176,40],hB:[160,56],lean:.06}],[46.75,{eye:1.35,brow:-1,sm:-.2,op:.3,hF:[140,10],hB:[110,40],lean:.04}],[47.3,{...LOW,eye:1.2,hF:[90,80],hB:[70,90],drop:14}]]);cup([(B.hF[0]+B.hB[0])/2+(t<45.55?-8:8),B.hF[1]-50],1.05)}));
// ---------- 11: she takes it off ----------
S10(47.95,t=>{const off=49.62,hit=50.02;cm(t,key(t,[[48,1.1],[49.5,1.03,'e',.3]]),key(t,[[48,570],[49.5,540,'e',.3]]),1080,snap(t,hit,3),()=>{bg9(t<off?'stageR':'stage');
 const X=t<50.3?null:u=>key(u,[[50.3,340],[50.35,-60,'e',1.3]]);const N=act10(NV,340,1640,1.6,X?-1:1,X?[[0,{brow:-.1,sm:.7}]]:[[0,{...LOW,ly:.8,lean:.42,drop:60,shake:.3,hF:[70,150],hB:[40,160]}],[48.9,{brow:.6,sm:-.3,lx:.9,ly:-.1,lean:.3,drop:40,hF:[60,110],hB:[30,120]}],[off-.2,{brow:.4,sm:-.1,lean:0,drop:0,hF:[150,-40],hB:[130,0],lx:.9}],[off+.2,{brow:0,sm:.5,lx:.8,hF:[120,40],hB:[-50,120]}]],X?{walk:X}:{});
 act10(BS,815,1660,1.6,-1,[[0,{...GRIN,eye:.1,hF:[74+Math.sin(t*16)*16,64],hB:[74-Math.sin(t*16)*16,74]}],[off,{...SHO,hF:[130,-20],hB:[-110,20],lean:-.16}],[50.6,{...LOW,eye:1.2,hF:[60,130],hB:[-50,130]}]]);
 const nk=[N.head[0]+10,N.head[1]+164];if(t<off){chain(nk,[560,1440],16);ball([560,1560],1.15)}else{const q=clamp((t-off)/(hit-off)),p=[mix(560,590,q),1560];const h=[mix(N.hF[0],590,q),mix(N.hF[1],1400,q*q)];if(t<hit)chain(h,[p[0],1440],10);else for(let i=0;i<7;i++){const e=E(430+i*22,1650+Math.sin(i*2)*9,14,10);line(e,11,BK);line(e,5,'#9aa3b3')}ball(p,1.15)}})});
// ---------- 12: the series ----------
const mini10=(c,x,y,k,d,L)=>act10(c,x,y,k,d,L);
S10(51.2,t=>{const o=spring(t-51.25,1.4,6);cm(t,1,540,960,0,()=>{bg9('stage');halo9(540,1000,420,'rgba(255,215,130,.6)');
 [[NV,540,1.25,1,51.5],[BS,850,1.1,-1,51.68],[CO,230,1.1,1,51.86]].forEach(([c,x,k,d,a],i)=>{const q=back((t-a)/.35);if(q>0){g.save();g.beginPath();g.rect(0,0,1080,1330-(i?0:20));g.clip();mini10(c,x,1330+(1-q)*600,k,d,[[0,{...GRIN,hF:[70,80],hB:i?[-140,-60+Math.sin(t*9+i)*24]:[-70,120]}]]);g.restore()}});
 for(const m of [-1,1]){const p=P(`M540 1300Q${540+m*210*o} 1230 ${540+m*420*o} 1290V1560Q${540+m*210*o} 1500 540 1570Z`);shade(()=>fill(p,m<0?'#fffdf4':'#f4efdf'));line(p,8,BK);for(let i=0;i<4;i++)line(`M${540+m*60*o} ${1350+i*46}Q${540+m*200*o} ${1318+i*46} ${540+m*360*o} ${1340+i*46}`,6,'#c7ccd4')}line('M540 1300V1570',9,BK);line(`M${540-430*o} 1310V1590Q540 1540 ${540+430*o} 1590V1310`,14,TEAL)})});
// one tick for every single day
S10(52.84,t=>cm(t,1,540,960,0,()=>{bg9('stage');at([540,940],back((t-52.84)/.22),0,()=>{const q=new Path2D();q.roundRect(-410,-330,820,660,40);shade(()=>fill(q,'#fffdf6'));g.save();g.clip(q);fill(P('M-410 -330H410V-180H-410Z'),REDD);g.restore();line(q,9,BK);line('M-410 -180H410',8,BK);for(const x of [-220,220]){line(`M${x} -380v110`,26,BK);line(`M${x} -376v102`,12,'#c8d0da')}
 for(let r=0;r<3;r++)for(let i=0;i<7;i++){const x=324-i*108,y=-96+r*140,a=53.0+(r*7+i)*.045,on=t>a,c=new Path2D();c.roundRect(x-42,y-50,84,100,14);fill(c,on?TEAL:'#e6eaee');line(c,5,BK);if(on)at([x-2,y+2],back((t-a)/.2),0,()=>line('M-24 2L-6 22L28 -24',15,'#fff'))}})}));
// a mind that grows
const plant10=(x,y,q,t)=>{const h=300*q,sw=Math.sin(t*3)*10*q;line(`M${x} ${y}Q${x-20} ${y-h*.5} ${x+sw} ${y-h}`,20,BK);line(`M${x} ${y}Q${x-20} ${y-h*.5} ${x+sw} ${y-h}`,11,'#5a9a72');[[.3,-1],[.48,1],[.66,-1],[.82,1]].forEach(([u,s])=>{const k=clamp((q-u)*5);if(k>0)at([x-12*Math.sin(u*3)+sw*u,y-h*u],k,s*.5+Math.sin(t*4+u*9)*.06,()=>{const p=P(`M0 0Q${s*40} -56 ${s*104} -34Q${s*62} 20 0 0Z`);fill(p,s>0?'#6cb387':'#58a678');line(p,6,BK)})});const b=back(clamp((q-.85)*7));if(b>0)at([x+sw,y-h-60],b,0,()=>{halo9(0,0,170,'rgba(255,215,110,.9)');fill(P('M-44 -6a44 44 0 1 1 88 0q0 26 -20 42v20h-48v-20q-20 -16 -20 -42Z'),'#ffe08a');line(P('M-44 -6a44 44 0 1 1 88 0q0 26 -20 42v20h-48v-20q-20 -16 -20 -42Z'),7,BK);line('M-22 66h44M-16 80h32',7,BK);line('M-14 30l-6 -30l20 12l20 -12l-6 30',5,'#c9952b')})};
S10(54.2,t=>cm(t,1,540,960,0,()=>{bg9('stage');const q=io((t-54.3)/1);const N=act10(NV,540,1700,1.6,1,[[0,{sm:.3,brow:-.2,ly:-.3,hF:[80,130],hB:[-80,130]}],[54.9,{...GRIN,ly:-.9,hF:[150,-40],hB:[-150,-40]}]]);plant10(N.head[0],N.head[1]-146,q,t)}));
// knowing yourself: the reflection stands up straight
S10(55.6,t=>cm(t,1,540,960,0,()=>{bg9('stage');const Q=archP(620,620,380,1010);fill(archP(586,580,448,1070),'#c9a566');line(archP(586,580,448,1070),8,BK);fill(Q,lg(620,620,1000,1630,['#f4fbff','#cfe3ea']));const up=t>56.1;
 g.save();g.clip(Q);line('M640 1300L760 1080M900 1000L985 850',12,'rgba(255,255,255,.8)');act10(NV,800,1640,1.5,-1,[[0,{sm:0,brow:-.5,hF:[40,140],hB:[-50,140]}],[56.1,{...GRIN,hF:[66,70],hB:[-90,60]}]]);if(up)for(let i=0;i<5;i++){const k=Math.max(0,back(clamp((t-56.1-i*.08)/.2)))*(.8+.2*Math.sin(t*9+i)),p=[[668,800],[722,742],[800,716],[878,742],[944,800]][i];fill(E(p[0],p[1],15*k,15*k),'#f0b93a');line(E(p[0],p[1],15*k,15*k),4,'#b9801c')};g.restore();line(Q,7,BK);
 act10(NV,300,1690,1.6,1,[[0,{sm:0,brow:-.5,lx:.9,hF:[40,140],hB:[-50,140]}],[56.1,{...GRIN,lx:.9,hF:[66,70],hB:[-90,60]}]])}));
const MAD10={brow:1,sm:-.6};
S10(59.35,t=>cm(t,1,540,960,0,()=>{bg9('stage');halo9(540,800,470,'rgba(255,205,110,.65)');const k=back((t-59.44)/.35);
 act10(NV,200,1740,1.4,1,[[0,{...JOY,hF:[120,-60],hB:[-60,120]}]],{});act10(CO,880,1740,1.4,-1,[[0,{...JOY,hF:[130,-70+Math.sin(t*9)*18],hB:[-60,120]}]]);
 at([540,700],k,0,()=>{fill(E(0,0,250,250),'#c9952b');line(E(0,0,250,250),8,BK);g.save();g.clip(E(0,0,230,230));g.drawImage(window.photo,-230,-230,460,460);g.restore()});
 const tap=61.0,on=t>tap,q=back((t-59.9)/.3);at([540,1090],q*(1-.14*Math.max(0,1-Math.abs(t-tap)/.12)),0,()=>{const b=new Path2D();b.roundRect(-150,-78,300,156,78);shade(()=>fill(b,on?TEAL:REDD));line(b,9,BK);if(on)at([0,4],back((t-tap)/.25),0,()=>line('M-46 2L-12 36L52 -40',24,'#fff'));else at([0,0],1,Math.sin(t*16)*.16,()=>{fill(P('M-44 30Q-32 14 -32 -10Q-32 -44 0 -46Q32 -44 32 -10Q32 14 44 30Z'),'#fff');fill(E(0,42,13,11),'#fff');fill(E(0,-50,9,9),'#fff')})});
 const h=io((t-60.3)/.6)*(1-io((t-61.35)/.4));if(h>0)at([mix(900,600,h),mix(1560,1180,h)-(Math.abs(t-tap)<.12?14:0)],1.5,-.35,()=>{const p=P('M-16 -60Q0 -84 16 -60V6Q40 -8 56 8Q66 40 50 92H-26Q-66 44 -62 20Q-50 4 -16 30Z');shade(()=>fill(p,PAPER));line(p,7,BK)})}));
// cover picture, separate from the film; the title lives only here
cover=function(){window.T=2.62;g.save();g.translate(0,190);hook10(2.62);g.restore();g.setTransform(1,0,0,1,0,0);g.fillStyle=lg(0,0,0,700,[[0,'#0f3f4a'],[1,'#14666d']]);g.fillRect(0,0,W,620);fill(P('M0 612H1080V640H0Z'),'#e9c987');for(let x=24;x<1100;x+=48)fill(poly([x,608],[x+17,626],[x,644],[x-17,626]),'#c9952b');line('M36 36h1008v1848h-1008Z',8,'#e9c987');outlined('حكايا تميّز • 010',540,250,62,gold);fit(TITLE,540,430,190,960,'#fff')};
