// Stick people drawn for us: round white head, ink limbs, one colour accent each. Everything is jointed and moves.
const BK='#1d2027',PAPER='#fbfbf8',TEAL='#2fa39b',REDD='#d5493f';
const inkL=(pts,w,c=BK)=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));line(p,w+9,'rgba(251,251,248,.9)');line(p,w,c)};
const S0={hF:[52,150],hB:[-46,150],lean:0,tilt:0,brow:-.1,eye:1,sm:.1,op:0,grit:0,cry:0,lx:.5,ly:0,drop:0,pt:0,shake:0};
const seqS=(t,L)=>{let v=null;for(const [a,o] of L){const p={...S0,...o};if(!v){v=p;continue}if(t<a)break;const w=spring(t-a,1.6,7),q={};for(const k in S0)q[k]=mix(v[k],p[k],w);v=q}return v};
// o: pace (steps in place, turns per second; S = half a step), x|walk, fl, k, d, L, who:'hero'|'bad'|'man'|'woman', seed, shout:[[a,b]], tone
function stick(o,L){const t=window.T,k=o.k||1,d=o.d||1,sd=o.seed||0,p=seqS(t,L);let x=o.x,fF=[30,0],fB=[-26,0],bob=0;
 if(o.sit){fF=[104,0];fB=[74,0]}
 if(o.walk){x=o.walk(t);const v=(o.walk(t+.03)-o.walk(t-.03))/.06/k,a=o.pace?1:clamp(Math.abs(v)/160),S=o.pace?o.S||34:52,q=o.pace?t*o.pace:x*d/k/(4*S),A=step(q,S),B=step(q+.5,S);fF=mix(fF,[A[0],A[1]],a);fB=mix(fB,[B[0],B[1]],a);bob=Math.abs(Math.sin(TAU*q))*8*a;const w=Math.sin(TAU*q)*70*a;if(!o.carry){p.hF=[p.hF[0]-w,p.hF[1]];p.hB=[p.hB[0]+w,p.hB[1]]}p.lean+=.06*a}
 const sh=(o.shout||[]).some(([a,b])=>t>=a&&t<b);if(sh){p.op=.45+.5*Math.abs(Math.sin(t*10.5+sd));p.hF=[p.hF[0]+Math.sin(t*9)*9,p.hF[1]+Math.cos(t*8)*12];p.tilt+=Math.sin(t*9)*.05}
 const jx=p.shake*Math.sin(t*46)*4,br=Math.sin(t*2.3+sd)*3;
 g.save();g.translate(x+jx,o.fl);g.save();g.scale(k,k);g.filter='blur(7px)';fill(E(10,6,92,13),'rgba(40,46,60,.28)');g.filter='none';g.restore();g.scale(k*d,k);if(o.a!=null)g.globalAlpha=o.a;
 const hip=[0,-205+p.drop-bob],c=Math.cos(p.lean),s=Math.sin(p.lean),up=(h,off=0)=>[hip[0]+s*h+off*c,hip[1]-c*h+off*s],neck=up(196+br*.5),sho=up(172+br*.5);
 const W0=13,leg=(f,b)=>{const [j,e]=bend(hip,[f[0],f[1]-10],112,112,-1);inkL(curve(hip,j,e),W0);fill(E(e[0]+15,e[1]+3,31,13),PAPER);line(E(e[0]+15,e[1]+3,31,13),7,BK)};
 const hands=[];const arm=(h,q,pt)=>{const T0=[sho[0]+h[0],sho[1]+h[1]+Math.sin(t*2+sd+q)*3],[j,e]=bend(sho,T0,98,98,q);inkL(curve(sho,j,e),W0-1);const a=Math.atan2(e[1]-j[1],e[0]-j[0]);g.save();g.translate(e[0],e[1]);g.rotate(a);const f=P(pt>.5?'M-8 -14C6 -18 14 -12 18 -7L48 -6Q54 0 48 5L18 6C12 16 -2 18 -10 12Z':'M-10 -13C2 -18 12 -18 18 -15Q30 -22 34 -14Q42 -10 38 -3Q44 4 36 9Q32 18 20 15C8 19 -4 17 -10 12Z');fill(f,PAPER);line(f,6,BK);g.restore();hands.push(e)};
 leg(fB);arm(p.hB,1,0);
 if(o.who==='woman'){const q=P(`M${sho[0]-26} ${sho[1]-8}C${hip[0]-60} ${hip[1]} -74 -90 -78 -16H78C72 -90 ${hip[0]+58} ${hip[1]} ${sho[0]+26} ${sho[1]-8}Z`);leg(fF);fill(q,lg(-80,0,80,0,o.robe||['#c3c9d2','#e6e9ed','#b4bbc6']));line(q,8,BK)}else{inkL([hip,neck],W0+1);leg(fF)}
 // head
 const R=88,hc=[neck[0]+s*78+Math.sin(p.tilt)*22,neck[1]-c*78];g.save();g.translate(hc[0],hc[1]);g.rotate(p.lean*.5+p.tilt+Math.sin(t*1.7+sd)*.012);
 if(o.who==='woman'){const dr=P('M-70 40C-84 104 -60 128 0 124C52 124 66 96 58 50Z');fill(dr,o.veil?o.veil[1]:'#aab2bf');line(dr,8,BK);fill(E(0,-2,R+8,R+8),lg(-90,-90,60,90,o.veil||['#c8ced7','#9da6b5']));line(E(0,-2,R+8,R+8),9,BK);if(!o.rear){fill(E(13,6,68,71),PAPER);line(E(13,6,68,71),6,BK)}else line('M-54 -52Q-20 20 -44 92M20 -84Q34 10 14 96',6,'rgba(90,80,90,.45)')}
 else{fill(E(0,0,R,R),(()=>{const q=g.createRadialGradient(24,-30,20,0,0,R*1.15);q.addColorStop(0,o.back&&!o.rear?'#8b93a3':'#ffffff');q.addColorStop(.7,o.back&&!o.rear?'#737b8c':'#f3f4f4');q.addColorStop(1,o.back&&!o.rear?'#4f5668':'#c9ced6');return q})());line(E(0,0,R,R),10,BK);if(o.hair)for(const [a,l] of [[-1.95,30],[-1.65,40],[-1.35,32]])line(`M${Math.cos(a)*R} ${Math.sin(a)*R}q8 -${l*.6} 22 -${l}`,8,BK)}
 if(o.beard&&!o.rear){const q=P('M-62 44C-60 104 -24 128 10 126C46 124 76 92 78 34C66 66 44 78 14 78C-18 78 -46 70 -62 44Z');fill(q,'#dfe3e8');line(q,6,BK)}
 if(o.cap){const q=P('M-80 -34C-74 -92 -34 -112 4 -112C44 -112 76 -88 82 -34C40 -54 -40 -54 -80 -34Z');fill(q,'#f4f1e8');line(q,7,BK)}
 if(!o.back){const bl=(()=>{const u=(t+sd*1.3)%3.4;return u<.13?.08:1})(),ex=14+p.lx*17,ey=-6+p.ly*14,eo=Math.max(.06,Math.min(p.eye,1.3)*bl)*(1-p.cry*.93);
 for(const m of [-1,1]){const X=ex+m*29;if(eo<.2)line(`M${X-13} ${ey+(p.cry>.4?-3:0)}Q${X} ${ey+(p.cry>.4?9:4)} ${X+13} ${ey+(p.cry>.4?-3:0)}`,7,BK);else{fill(E(X,ey,10,17*eo),BK);fill(E(X+3,ey-6*eo,3.4,4.4*eo),'#fff')}
  const b=p.brow,yi=b>0?b*13:b*13,yo=b>0?-b*9:-b*9;line(`M${X-m*17} ${ey-32+yi}L${X+m*17} ${ey-32+yo}`,8,BK)}
 if(o.glasses)for(const m of [-1,1]){line(E(ex+m*29,ey,25,25),6,BK);if(m>0)line(`M${ex-5} ${ey-3}q5 -6 10 0`,6,BK)}
 const mx=ex-1,my=40;
 if(p.grit>.5){const q=new Path2D();q.roundRect(mx-27,my-11,54,23,10);fill(q,'#fff');line(q,6,BK);for(const u of [-13,0,13])line(`M${mx+u} ${my-10}v21`,4,BK);line(`M${mx-25} ${my}h50`,3.5,BK)}
 else if(p.op>.1){const w=20+p.op*9,h=p.op*31,q=p.sm>=0?P(`M${mx-w} ${my-6}Q${mx} ${my-6+4} ${mx+w} ${my-6}Q${mx+w*.8} ${my+h} ${mx} ${my+h}Q${mx-w*.8} ${my+h} ${mx-w} ${my-6}Z`):P(`M${mx-w} ${my+h*.8}Q${mx-w} ${my-12} ${mx} ${my-12}Q${mx+w} ${my-12} ${mx+w} ${my+h*.8}Q${mx} ${my+h*.45} ${mx-w} ${my+h*.8}Z`);fill(q,'#2a1c22');line(q,6,BK)}
 else line(`M${mx-24} ${my-p.sm*8}Q${mx} ${my+p.sm*20} ${mx+24} ${my-p.sm*8}`,8,BK);
 if(p.cry>.4)for(const m of [-1,1])for(const f of [0,.5]){const u=(t*1.25+f+m*.13+sd)%1;g.save();g.globalAlpha=(1-u)*p.cry;g.translate(ex+m*(31+u*20),ey+14+u*66);fill(P('M0 -13q11 15 0 21q-11 -6 0 -21Z'),'#5fb4e8');line(P('M0 -13q11 15 0 21q-11 -6 0 -21Z'),3,'#2b6e9c');g.restore()}
 }
 g.restore();
 if(o.who==='hero'){const n=up(182),w=Math.sin(t*3+sd)*6+(o.walk?-10:0),q=P(`M${n[0]-12} ${n[1]}q-24 28 ${-30+w} 74l22 4q2 -40 22 -66Z`);fill(q,o.scarf||TEAL);line(q,5,BK);const r=new Path2D();r.roundRect(n[0]-27,n[1]-13,54,25,12);fill(r,o.scarf||TEAL);line(r,6,BK)}
 if(o.who==='bad'||o.tie){const n=up(172),w=Math.sin(t*3.3+sd)*4,q=P(`M${n[0]-9} ${n[1]-9}h18l-3 16l11 58l-16 18l-14 -20l8 -56Z`);g.save();g.translate(n[0],n[1]);g.rotate(p.lean+w*.01);g.translate(-n[0],-n[1]);fill(q,REDD);line(q,5,BK);g.restore()}
 arm(p.hF,1,p.pt);const W1=q=>[x+jx+q[0]*k*d,o.fl+q[1]*k];const out={hB:W1(hands[0]),hF:W1(hands[1]),head:W1(hc),k};g.restore();return out}
