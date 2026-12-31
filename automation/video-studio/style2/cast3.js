// Third design: each person has their own build and silhouette, one light source, black night, Arab interior.
// Everyone is drawn in one consistent three-quarter view; +x is the way they face, which is also the lit side.
function sp(pts,closed=true){const n=pts.length,q=new Path2D(),at=i=>closed?pts[(i+n)%n]:pts[clamp(i,0,n-1)];q.moveTo(...pts[0]);for(let i=0;i<(closed?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);q.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(closed)q.closePath();return q}
// c = [lit, middle, shadow]
function form(p,c,[x,y,w,h],s=1,dk=.42){fill(p,lg(x,y+h*.35,x+w,y+h*.1,[[0,c[2]],[.26,c[1]],[.68,c[0]],[1,c[0]]]));g.save();g.clip(p);const q=Math.min(46,Math.max(5,Math.min(w,h)*.26))*s;g.filter=`blur(${q*.5}px)`;g.lineWidth=q;g.strokeStyle=`rgba(12,6,26,${dk})`;g.translate(q*.55,-q*.25);g.stroke(p);g.translate(-q*1.05,q*.6);g.lineWidth=q*.5;g.strokeStyle='rgba(255,214,150,.38)';g.stroke(p);g.filter='none';g.restore()}
function tube(pts,wf){const n=pts.length,A=[],B=[],dir=i=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/d,(b[1]-a[1])/d]},cap=(p,[dx,dy],w,s)=>{const o=[];for(let i=1;i<10;i++){const h=i/10*Math.PI,c=Math.cos(h)*w*s,q=Math.sin(h)*w*s;o.push([p[0]-dy*c+dx*q,p[1]+dx*c+dy*q])}return o};
 pts.forEach((p,i)=>{const [dx,dy]=dir(i),w=wf(i/(n-1))/2;A.push([p[0]-dy*w,p[1]+dx*w]);B.unshift([p[0]+dy*w,p[1]-dx*w])});const all=[...A,...cap(pts[n-1],dir(n-1),wf(1)/2,1),...B,...cap(pts[0],dir(0),wf(0)/2,-1)],xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),q=new Path2D();all.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.closePath();return [q,[x,y,Math.max(...xs)-x,Math.max(...ys)-y]]}
// a fold: a soft shadow with a thin light beside it
function fold(d,w=7,a=.3){g.save();g.filter='blur(2.5px)';line(d,w,`rgba(12,4,24,${a})`);g.translate(w*.6,-w*.25);line(d,w*.35,`rgba(255,226,180,${a*.6})`);g.restore()}
const SK3=['#f6cba6','#e6ac82','#a8694a'];
const C3={
 father:{hip:262,torso:200,near:62,far:46,belly:26,hunch:.2,hs:.95,up:112,lo:108,robe:['#fbf4e4','#e6dbc4','#93866f'],vest:['#9c6640','#784b2e','#3a2216'],sleeve:[60,58],shoe:['#8b5a38','#5b3822','#2a1810']},
 daughter:{hip:318,torso:196,near:52,far:38,belly:0,hunch:0,hs:.83,up:112,lo:108,robe:['#36a0a2','#257880','#0f3a45'],inner:['#f6e8cc','#e0cba6','#8c7860'],scarf:['#f7c6b4','#e09c88','#8c5048'],sleeve:[44,50],shoe:['#caa06a','#8f6a3e','#3f2c1a']}};
function hand3(gr,flip){for(const [y,l,w] of [[11,31,12.5],[4,37,13.5],[-4,38,13.5],[-12,33,13]]){const [p,b]=tube(curve([8,y],[12+l*.5,y-gr*4],[12+l*(1-gr*.55),y+gr*13]),u=>w-u*3.5);fill(p,lg(0,14,40,-14,[SK3[1],SK3[0]]))}for(const y of [7.5,0,-8])line(`M17 ${y}L${32-gr*12} ${y+gr*5}`,1.8,'rgba(110,56,36,.38)');form(sp([[-20,-11],[0,-18],[18,-17],[23,0],[18,15],[0,17],[-20,11]]),SK3,[-20,-18,44,36],.7);const [t]=tube(curve([-2,-10],[10,-27+gr*5],[24-gr*2,-24+gr*17]),u=>14-u*4);fill(t,SK3[0]);line(`M4 -13 Q12 -16 ${19-gr*2} ${-16+gr*12}`,1.8,'rgba(110,56,36,.32)')}
// lip shapes read from the letters of the word being spoken
function viseme(t){const w=EPW[window.EP].find(([a,b])=>t>=a&&t<b);if(!w||!w[2])return 'M';const L=[...w[2].replace(/[^\u0621-\u064A]/g,'')];if(!L.length)return 'M';const c=L[Math.min(L.length-1,Math.floor((t-w[0])/(w[1]-w[0])*L.length))];return 'مب'.includes(c)?'M':'وؤ'.includes(c)?'O':'ف'.includes(c)?'F':'اأآعحهةخغق'.includes(c)?'A':'يىئإسزشصجك'.includes(c)?'E':'L'}
const VIS={M:[17,0,0],A:[17,17,0],E:[21,8,0],O:[10,13,1],F:[16,4,0],L:[16,9,0]};
function mouth3(x,y,s,o,lip){const v=o.vis||[17,(o.mouth||0)*17,0],sm=o.smile||0,W1=(v[0]+Math.max(0,sm)*5)*s,H1=v[1]*s;if(H1<2.2){const d=`M${x-W1} ${y-sm*6} Q${x} ${y+sm*11} ${x+W1*.9} ${y-sm*7}`;line(d,lip?6:4.5,lip?'#b4505a':'#7d3f34');if(lip)line(`M${x-W1*.5} ${y+7+sm*4}Q${x} ${y+10+sm*7} ${x+W1*.45} ${y+6+sm*4}`,3,'rgba(255,190,180,.5)');if(sm>.3)line(`M${x-W1-3} ${y-7-sm*6}q-5 5 -2 10`,2.6,'rgba(130,66,46,.5)');return}
 const p=sp([[x-W1,y-sm*5],[x-W1*.4,y-H1*.55],[x+W1*.35,y-H1*.55],[x+W1*.9,y-sm*6],[x+W1*.45,y+H1*.95],[x-W1*.45,y+H1*.95]]);g.save();g.clip(p);fill(p,'#3f1216');fill(E(x,y+H1*.95,W1*.7,H1*.55),'#cf6a64');fill(P(`M${x-W1} ${y-H1}h${W1*2}v${Math.min(H1*.85,9*s)}h${-W1*2}Z`),'#fff8ee');g.restore();line(p,lip?5:3,lip?'#b4505a':'#7d3f34')}
function eye3(x,y,rx,ry,o,w){const L=clamp(o.lid||0),wd=o.wide||0,[lx,ly]=o.look||[0,0],h=(ry+wd*6)*(1-L),r=rx+wd*2;if(h<3.5){line(`M${x-r} ${y} Q${x} ${y+9} ${x+r} ${y}`,4.5,'#2a1512');return}
 const p=P(`M${x-r} ${y+2} C${x-r*.75} ${y-h*1.15} ${x+r*.6} ${y-h*1.2} ${x+r} ${y-1} C${x+r*.6} ${y+h*.85} ${x-r*.6} ${y+h*.9} ${x-r} ${y+2} Z`);g.save();g.clip(p);fill(p,'#fdf6ea');const q=Math.min(rx*.74,h*.86)-wd*1.4,px=x+lx*r*.36,py=y-h*.1+ly*h*.34;fill(E(px,py,q,q*1.04),'#3a1d10');fill(E(px,py+q*.25,q*.8,q*.7),'#8a4f28');fill(E(px,py,q*.5,q*.54),'#120806');fill(E(px+q*.38,py-q*.42,q*.3,q*.3),'#fff');fill(E(px-q*.35,py+q*.42,q*.14,q*.14),'rgba(255,255,255,.8)');fill(E(x,y-h*.95,r*1.1,h*.42),'rgba(50,20,40,.32)');g.restore();
 line(`M${x-r} ${y+2} C${x-r*.75} ${y-h*1.18} ${x+r*.6} ${y-h*1.22} ${x+r} ${y-1}`,w?5.5:4,'#24110f');line(`M${x-r*.8} ${y-h*1.02} C${x-r*.4} ${y-h*1.45} ${x+r*.5} ${y-h*1.45} ${x+r*.9} ${y-h*.72}`,2.4,'rgba(120,62,44,.6)')}
function brow3(x0,x1,y,o,w,c,near){const B=o.brow||[0,0],up=(o.wide||0)*11,a=y-up-(near?B[0]:B[1])*11,b=y-up-(near?B[1]:B[0])*11,[p]=tube(curve([x0,a],[(x0+x1)/2,Math.min(a,b)-9],[x1,b]),u=>w*(near?.45+u*.6:1.05-u*.6));fill(p,c)}
function fig3(id,o){const c=C3[id],k=o.k||1,d=o.dir||1,he=id==='father',sit=o.sit,HIP=sit?204:c.hip,hip=[0,-HIP+(o.drop||0)+(o.bob||0)],L=(o.lean||0)+c.hunch*.35,rot=(x,y,a=L)=>[hip[0]+x*Math.cos(a)-y*Math.sin(a),hip[1]+x*Math.sin(a)+y*Math.cos(a)],T=-c.torso;
 const N=rot(10+c.hunch*70,T-6),hd=[N[0]+14+c.hunch*70+(o.hdx||0),N[1]-(he?80:86)*c.hs-4],fF=o.fF||(sit?[136,0,0]:[20,0,0]),fB=o.fB||(sit?[112,0,0]:[-20,0,0]),sw=o.sway||0;
 g.save();g.translate(o.x,o.floor);g.scale(k*d,k);
 if(!o.bare){g.save();g.filter='blur(16px)';fill(E((sit?60:0)-24,4,sit?170:120,17),'rgba(0,0,0,.85)');g.restore()}
 const sN=rot(-c.near+20,T+30),sF=rot(c.far-6,T+28),dark=q=>[q[1],q[2],q[2]];
 const arm=(s,h,front)=>{const [j,e]=bend(s,h,c.up,c.lo,1),a=Math.atan2(e[1]-j[1],e[0]-j[0]),at=u=>[mix(j[0],e[0],u),mix(j[1],e[1],u)],col=front?c.robe:dark(c.robe),[w,b]=tube([at(.6),e],u=>27-u*3);form(w,SK3,b,.6);g.save();g.translate(...e);g.rotate(a);if(front&&o.prop)o.prop();if(!front&&he&&o.beads!==false)beads();hand3(clamp((front?o.gF:o.gB)??.4));g.restore();
  const [p,q]=tube(curve(s,j,at(.8)),u=>mix(c.sleeve[0],c.sleeve[1],u)*(1-.12*Math.sin(u*Math.PI)));form(p,col,q,.8);const m=curve(s,j,at(.8));fold(`M${m[6][0]-4} ${m[6][1]-14}Q${m[8][0]+4} ${m[8][1]} ${m[10][0]-2} ${m[10][1]+12}`,6,.3);fold(`M${m[4][0]-10} ${m[4][1]+2}Q${m[7][0]-6} ${m[7][1]+6} ${m[9][0]-6} ${m[9][1]+16}`,5,.22);
  const e1=at(.8),n=[Math.cos(a+Math.PI/2),Math.sin(a+Math.PI/2)],hw=c.sleeve[1]/2-2;line(`M${e1[0]+n[0]*hw+Math.cos(a)*12} ${e1[1]+n[1]*hw+Math.sin(a)*12}L${e1[0]-n[0]*hw+Math.cos(a)*12} ${e1[1]-n[1]*hw+Math.sin(a)*12}`,he?3:6,he?'rgba(90,74,54,.55)':(front?'#e8c27a':'#8f7444'))};
 const beads=()=>{for(let i=0;i<15;i++){const u=i/14*Math.PI*2,r=26;fill(E(14+Math.sin(u)*r*.55,22+(1-Math.cos(u))*r,4.6,4.6),i?'#7a2f22':'#e8c27a');fill(E(15+Math.sin(u)*r*.55,20.5+(1-Math.cos(u))*r,1.4,1.4),'rgba(255,230,200,.8)')}line(`M14 74v24`,3,'#e8c27a')};
 arm(sF,o.hB||[c.far+30,hip[1]-10],false);
 const shoe=(f,dk)=>{g.save();g.translate(f[0],f[1]);g.rotate(f[2]||0);form(sp([[-24,-20],[4,-26],[34,-16],[52,-6],[50,2],[-24,2]]),dk?dark(c.shoe):c.shoe,[-24,-26,78,28],.6);if(he)fill(P('M-22 -22H8V-14H-22Z'),'rgba(0,0,0,.25)');fill(P('M-26 0H52V6H-26Z'),'#0b0708');g.restore()};
 const ank=f=>{const [p,b]=tube([[f[0]-6,f[1]-64],[f[0]-6,f[1]-16]],()=>26);form(p,he?SK3:c.inner,b,.5)};
 ank(fB);shoe(fB,1);ank(fF);shoe(fF,0);
 // robe: falls from the shoulders to the ankles; the hem answers the feet
 let p,box;const nS=rot(-c.near,T+12),fS=rot(c.far,T+10),bk=rot(-c.near-(he?10:-4),T*.45),bl=rot(c.far+c.belly+4,T*.38),back0=rot(-c.near+(he?-6:6),-6);
 if(sit){const kn=[Math.max(fF[0],fB[0])+4,-206+(o.drop||0)];p=P(`M${nS} C${rot(-c.near+16,T-14)} ${rot(-16,T-20)} ${rot(12,T-16)} C${rot(34,T-12)} ${rot(c.far-8,T-4)} ${fS} C${rot(c.far+20,T+50)} ${bl} ${rot(c.far+c.belly+6,-44)} C${kn[0]-60} ${kn[1]-26} ${kn[0]-14} ${kn[1]-30} ${kn[0]+22} ${kn[1]-8} C${kn[0]+44} ${kn[1]+20} ${kn[0]+34} -120 ${fF[0]+38+sw*.3} -34 Q${(fF[0]+fB[0])/2} -16 ${Math.min(fF[0],fB[0])-46+sw*.3} -36 C${kn[0]-74} -110 ${kn[0]-90} ${hip[1]+66} -20 ${hip[1]+54} C-76 ${hip[1]+52} ${back0[0]-16} ${hip[1]+34} ${back0} C${bk} ${rot(-c.near-10,T+70)} ${nS} Z`);box=[-90,N[1]-20,kn[0]+130,-N[1]]}
 else{const hb=Math.min(-54,fB[0]-34,fF[0]-34)+sw*.9,hf=Math.max(52,fF[0]+42,fB[0]+42)+sw*.4,hy=-26;p=P(`M${nS} C${rot(-c.near+14,T-14)} ${rot(-14,T-20)} ${rot(12,T-16)} C${rot(32,T-12)} ${rot(c.far-8,T-4)} ${fS} C${rot(c.far+(he?18:8),T+50)} ${bl} ${rot(c.far+c.belly+(he?4:6),-20)} C${mix(c.far+c.belly+10,hf,.4)} ${hip[1]*.6} ${hf-6} ${hip[1]*.3} ${hf} ${hy} Q${(hb+hf)/2} ${hy+24} ${hb} ${hy+2} C${hb+8} ${hip[1]*.35} ${mix(-c.near,hb,.35)} ${hip[1]*.65} ${back0} C${rot(-c.near+(he?0:14),T*.35)} ${rot(-c.near-8,T+70)} ${nS} Z`);box=[hb,N[1]-20,hf-hb,-N[1]]}
 form(p,c.robe,box,1);g.save();g.clip(p);
 const kx=sit?Math.max(fF[0],fB[0]):0;
 if(sit){fold(`M${kx+8} -214C${kx-6} -170 ${kx} -100 ${kx+2} -30`,9,.32);fold(`M${kx-34} -196C${kx-40} -140 ${kx-30} -90 ${kx-34} -34`,8,.3);fold(`M${kx-10} -222C${kx-60} -214 60 -222 30 -238`,8,.3);fold(`M${kx-40} -178C60 -170 10 -180 -30 -196`,9,.26)}
 else{const f=(x0,x1,a)=>fold(`M${x0} ${hip[1]-30}C${x0-4} ${hip[1]*.6} ${x1} ${hip[1]*.4} ${x1+sw*.6} -20`,9,a);f(-28,-34+(fB[0]+20)*.6,.3);f(4,6+(fF[0]+fB[0])*.2,.2);f(c.far-6,30+(fF[0]-20)*.6,.3)}
 const H=(x,y)=>rot(x,y).join(' ');
 if(he){// waistcoat over the robe
  const y1=sit?-16:14,v=P(`M${H(-c.near-22,T-10)} L${H(-6,T-24)} C${H(4,T+30)} ${H(18,T+76)} ${H(22,T+104)} C${H(20,-60)} ${H(20,-30)} ${H(22,y1)} L${H(-c.near-30,y1+10)} Z`),v2=P(`M${H(26,T-20)} L${H(c.far+24,T-4)} L${H(c.far+c.belly+34,-20)} L${H(44,y1-2)} C${H(42,-40)} ${H(40,-80)} ${H(36,T+100)} C${H(36,T+60)} ${H(34,T+20)} ${H(26,T-20)} Z`);
  form(v,c.vest,[-90,N[1],120,220],.8);form(v2,c.vest,[20,N[1],90,220],.6);line(`M${H(-4,T-22)} C${H(4,T+30)} ${H(18,T+76)} ${H(22,T+104)} C${H(20,-60)} ${H(20,-30)} ${H(22,y1)}`,4,'#c79a5a');line(`M${H(36,T+100)} C${H(40,-80)} ${H(42,-40)} ${H(44,y1-2)}`,4,'#a87c44');line(`M${H(28,T+4)}L${H(31,T+96)}`,2.5,'rgba(90,74,54,.6)');for(const y of [24,50,76])fill(E(...rot(29+y*.02,T+y),3.6,3.6),'#8f7a5c');line(`M${H(-44,-52)}L${H(-12,-48)}`,4,'rgba(20,8,8,.5)')}
 else{// open abaya: a light dress shows between two embroidered edges
  const bx=sit?kx:14+(fF[0]+fB[0])*.3+sw*.5,q=P(`M${H(10,T-20)} L${H(30,T-16)} C${H(30,-90)} ${H(32,-20)} ${bx+26} ${hip[1]*.5} L${bx+34} 0 L${bx-14} 0 L${bx-10} ${hip[1]*.5} C${H(6,-20)} ${H(8,-90)} ${H(10,T-20)} Z`);form(q,c.inner,[-10,N[1],70,-N[1]],.5);fold(`M${H(20,-60)} C${bx+4} ${hip[1]*.6} ${bx+10} ${hip[1]*.3} ${bx+8} -10`,6,.28);
  const e1=`M${H(10,T-20)} C${H(8,-90)} ${H(6,-20)} ${bx-10} ${hip[1]*.5} L${bx-14} 0`,e2=`M${H(30,T-16)} C${H(30,-90)} ${H(32,-20)} ${bx+26} ${hip[1]*.5} L${bx+34} 0`;for(const e of [e1,e2]){line(e,10,'#154a52');g.save();g.setLineDash([2,9]);line(e,5,'#e8c27a');g.restore()}}
 g.restore();
 // neck
 {const [q,b]=tube([[N[0]-2,N[1]+16],[hd[0]-10,hd[1]+58]],()=>he?52:40);form(q,SK3,b,.6)}
 if(he){form(P(`M${H(-14,T-24)} Q${H(14,T-2)} ${H(34,T-16)} L${H(32,T+4)} Q${H(12,T+12)} ${H(-16,T-6)} Z`),c.robe,[N[0]-20,N[1]-10,60,40],.5)}
 else{// scarf: wraps the throat, one end over the near shoulder and down the back
  form(P(`M${hd[0]-66} ${hd[1]+10} C${hd[0]-84} ${hd[1]+70} ${H(-c.near-16,T+20)} ${H(-c.near-16,T+60)} C${H(-c.near-20+sw*.4,T+110)} ${H(-c.near-14+sw,T+150)} ${H(-c.near+4+sw,T+176)} C${H(-14+sw*.8,T+150)} ${H(-8,T+100)} ${H(-4,T+70)} C${H(20,T+66)} ${H(44,T+40)} ${H(c.far+10,T+14)} C${H(c.far+4,T-10)} ${hd[0]+52} ${hd[1]+80} ${hd[0]+50} ${hd[1]+58} Z`),c.scarf,[hd[0]-90,hd[1]+10,170,260],.9);
  fold(`M${hd[0]-44} ${hd[1]+72} C${H(-34,T+20)} ${H(10,T+34)} ${H(40,T+14)}`,7,.34);fold(`M${hd[0]-20} ${hd[1]+80} C${H(-8,T+4)} ${H(20,T+12)} ${H(c.far,T-2)}`,6,.3);fold(`M${hd[0]-62} ${hd[1]+60} C${H(-50,T+40)} ${H(-46+sw*.4,T+90)} ${H(-36+sw,T+150)}`,8,.34);fold(`M${H(-34,T+50)} C${H(-28,T+90)} ${H(-24+sw*.6,T+110)} ${H(-20+sw*.8,T+140)}`,6,.28)}
 head3(id,c,hd,L,o);
 arm(sN,o.hF||[-c.near+40,hip[1]-10],true);g.restore();
 const W2=q=>[o.x+q[0]*k*d,o.floor+q[1]*k];return {hF:W2(o.hF||[0,0]),head:W2(hd)}}
function head3(id,c,hd,L,o){const he=id==='father',fx=((o.turn??1)-1)*30,sq=o.squash||0;g.save();g.translate(...hd);g.rotate(L*.35+(o.tilt||0));g.scale(c.hs*(1+sq),c.hs*(1-sq));
 if(he){// ---- an old man's head: broad, heavy brow and nose, full beard, white cap
  form(sp([[-66,-40],[-44,-84],[8,-98],[58,-86],[80,-48],[79,-14],[86,16],[80,48],[60,86],[28,100],[-10,94],[-46,64],[-66,18]]),SK3,[-68,-98,156,200],.7,.28);
  form(sp([[-70,-44],[-46,-56],[-40,-20],[-44,16],[-58,34],[-74,10],[-80,-20]]),['#cfcac2','#a09a92','#4a4648'],[-80,-56,42,90],.6);
  form(sp([[-58,-10],[-42,-16],[-32,0],[-36,20],[-48,28],[-58,14]]),SK3,[-58,-16,28,44],.8);line('M-50 -4Q-38 -4 -42 12',3,'rgba(110,56,36,.55)');
  g.save();g.translate(fx,0);const j=(o.vis?o.vis[1]/17:(o.mouth||0))*12;
  form(sp([[-44,16],[-26,34],[-2,42],[14,36],[34,40],[56,36],[72,28],[84,14],[86,44],[74,84+j],[48,116+j],[18,126+j],[-16,112+j],[-40,74],[-50,40]]),['#f4f0e8','#c4beb6','#5e5a60'],[-50,14,138,114],.9);
  for(const q of [`M-34 48Q-22 ${86+j} 4 ${112+j}`,`M-12 56Q0 ${92+j} 22 ${116+j}`,`M66 50Q62 ${84+j} 42 ${106+j}`,`M10 80Q18 ${100+j} 30 ${114+j}`])fold(q,4,.2);
  mouth3(36,62,1,o,false);form(sp([[-2,50],[10,36],[28,34],[40,40],[52,34],[66,36],[76,48],[60,54],[40,49],[18,56]]),['#fffaf0','#d3cdc4','#77727a'],[-2,34,78,22],.6);
  g.filter='blur(7px)';fill(E(-10,22,17,10),'rgba(214,92,76,.32)');g.filter='none';
  eye3(4,-13,15,14,o,false);eye3(58,-14,12,13,o,false);
  line('M-8 6Q4 14 18 7 M48 6Q58 12 68 5',2.6,'rgba(120,62,42,.5)');line('M-20 -18l-11 -6 M-21 -10l-12 1 M-19 -3l-9 7',2.4,'rgba(120,62,42,.45)');
  form(sp([[30,-22],[40,-20],[46,0],[62,20],[62,34],[50,40],[36,37],[24,34],[24,22],[30,6]]),['#f8c9a2','#e0a077','#a5653f'],[24,-22,40,62],.5);line('M28 36Q22 30 26 22 M52 38Q56 34 54 30',2.8,'rgba(110,52,32,.6)');
  brow3(-14,24,-38,o,15,'#d8d3ca',true);brow3(46,74,-39,o,13,'#d8d3ca',false);
  for(const [x,r] of [[4,27],[59,22]]){fill(E(x,-10,r,25),'rgba(200,225,255,.10)');line(E(x,-10,r,25),3.6,'#4a3426');line(`M${x-r*.5} -24l9 -7`,2.6,'rgba(255,255,255,.6)')}line('M31 -12Q36 -17 38 -12 M-23 -12L-46 -6',3.4,'#4a3426');g.restore();
  // cap with an embroidered band
  const q=P('M-78 -36 C-88 -92 -58 -134 6 -138 C62 -138 94 -104 88 -48 C60 -66 -20 -68 -78 -36 Z');form(q,['#fbf6ea','#d2cabb','#6d6660'],[-84,-138,174,104],.9);g.save();g.clip(q);line('M-80 -56 C-20 -88 60 -86 90 -68',3,'rgba(150,120,70,.7)');for(let i=0;i<11;i++){const u=i/10,x=mix(-72,84,u),y=-47-Math.sin(u*Math.PI)*22-u*10;fill(P(`M${x} ${y-8}l6 8l-6 8l-6 -8Z`),'rgba(176,132,64,.75)')}fold('M-40 -92Q0 -122 50 -112',5,.18);g.restore()}
 else{// ---- a young woman's head: oval, small chin, large eyes, layered scarf
  form(sp([[-98,16],[-104,-46],[-66,-108],[4,-128],[68,-108],[92,-54],[88,4],[80,56],[50,102],[2,112],[-64,92]]),c.scarf,[-104,-128,196,240],1);
  const hole=sp([[-48,-10],[-38,-56],[8,-78],[54,-66],[74,-28],[76,12],[66,50],[44,82],[22,90],[-8,78],[-38,44]]);
  g.save();g.clip(hole);form(hole,SK3,[-70,-78,148,170],.6,.24);g.translate(fx,0);
  g.filter='blur(8px)';fill(E(-12,34,18,11),'rgba(226,92,86,.34)');fill(E(68,32,10,10),'rgba(226,92,86,.28)');g.filter='none';
  eye3(4,0,18,20,o,true);eye3(54,-1,13.5,19,o,true);line('M-15 -3l-8 -7 M-13 -9l-6 -8',3.4,'#24110f');line('M70 -7l5 -6',3,'#24110f');
  fill(sp([[34,6],[40,14],[49,27],[46,34],[36,35],[30,31]]),'rgba(178,104,72,.28)');line('M31 31Q36 37 43 34Q50 33 48 27',3.2,'rgba(140,72,48,.75)');fill(E(43,22,3,5),'rgba(255,236,214,.65)');
  brow3(-14,24,-32,o,8,'#3a1f18',true);brow3(46,70,-33,o,7,'#3a1f18',false);mouth3(33,57,.92,o,true);g.restore();
  // inner cap edge, then the folds that wrap the head
  line(hole,7,'#7b4540');g.save();g.translate(3,-1);line(hole,2,'rgba(255,214,190,.35)');g.restore();
  fold('M-52 -20C-44 -78 20 -104 74 -60',7,.32);fold('M-82 -10C-78 -80 -20 -116 40 -112',7,.28);fold('M-86 26C-70 66 -24 96 26 100',8,.34);fold('M-58 30C-46 68 -8 94 30 96',6,.3);fold('M-98 -20C-94 -60 -74 -90 -48 -106',6,.22);
  fill(E(-58,26,6,6),'#f4dfae');fill(E(-56,24,2,2),'#fff')}
 if(o.sweat){const u=(window.T*1.2)%1;g.globalAlpha=Math.sin(Math.PI*u);fill(P(`M-20 ${-50+u*40} q9 14 0 19 q-9 -5 0 -19Z`),'#a9dcff');g.globalAlpha=1}
 g.restore()}
// ---------- an Arab sitting room at night: black first, light only where it is needed ----------
function arch(x,y,w,h){const r=w/2;return P(`M${x} ${y+h}V${y+r*1.15} C${x-r*.12} ${y+r*.5} ${x+r*.55} ${y+r*.25} ${x+r} ${y-r*.12} C${x+w-r*.55} ${y+r*.25} ${x+w+r*.12} ${y+r*.5} ${x+w} ${y+r*1.15}V${y+h}Z`)}
places.majlis=()=>{fill(P('M0 0H1080V1920H0Z'),'#040406');
 const A=arch(330,430,420,640);g.save();g.clip(A);fill(P('M300 380H780V1090H300Z'),lg(0,400,0,1080,['#05060d','#0a0f20','#16203a']));for(let i=0;i<46;i++){g.globalAlpha=U(.3,.9);fill(E(U(330,750),U(440,830),U(1,2.2),U(1,2.2)),'#fff')}g.globalAlpha=1;crescent(640,560,34,'#f4dfae');glow(640,560,120,'rgba(244,223,174,.22)');
 // domes, a minaret and a palm against the sky
 const N='#070a14';fill(P('M330 1080V960H420C420 900 455 872 470 846C485 872 520 900 520 960H560V1000H640V940H700V980H750V1080Z'),N);fill(E(470,838,4,12),N);fill(P('M590 1080V740H584V724H590V690Q604 654 618 690V724H624V740H618V1080Z'),N);line('M388 1080C392 1010 384 960 376 900',11,N);for(const a of [-2.7,-2.1,-1.5,-.9,-.3,.3])line(`M376 900q${Math.cos(a)*34} ${Math.sin(a)*34-10} ${Math.cos(a)*74} ${Math.sin(a)*44+20}`,9,N);for(const [x,y] of [[440,1000],[500,1010],[660,970],[600,790],[604,860],[720,1010]]){fill(P(`M${x-6} ${y+14}V${y}Q${x} ${y-10} ${x+6} ${y}V${y+14}Z`),'#ffb347');glow(x,y+4,34,'rgba(255,170,60,.3)')}
 g.restore();line(A,20,'#1b130f');line(A,6,'#5e432a');fill(P('M300 1064H780V1090H300Z'),'#20160f');
 // carved lattice panels made of circles
 for(const x0 of [36,834]){g.save();g.beginPath();g.rect(x0,520,210,560);g.clip();for(let y=520;y<1100;y+=42)for(let x=x0,r=0;x<x0+230;x+=42){line(E(x+((y-520)/42%2)*21,y,25,25),4,'rgba(120,84,48,.34)')}g.restore();line(`M${x0} 520h210v560h-210Z`,8,'#1d1410');line(`M${x0+7} 527h196v546h-196Z`,2,'rgba(150,108,62,.4)')}
 // floor and a woven rug
 fill(P('M0 1330H1080V1920H0Z'),lg(0,1330,0,1920,['#0c0909','#030303']));const rug=P('M90 1500H990L1090 1780H-10Z');fill(rug,'#3a1218');g.save();g.clip(rug);for(let r=0;r<4;r++)for(let i=-1;i<15;i++){const y=1536+r*62,s=30+r*5,x=540+(i-6.5)*(s*2.6);fill(P(`M${x} ${y-s*.5}l${s} ${s*.5}l${-s} ${s*.5}l${-s} ${-s*.5}Z`),['#8a6a34','#1f3a44','#7a2a2a'][(i+r+9)%3]);fill(P(`M${x} ${y-s*.2}l${s*.45} ${s*.22}l${-s*.45} ${s*.22}l${-s*.45} ${-s*.22}Z`),'#d6b06a')}g.restore();line('M90 1500H990L1090 1780H-10Z',7,'#a07a3e')};
function lantern(t){const a=Math.sin(t*1.1)*.035;g.save();g.translate(560,-20);g.rotate(a);line('M0 0V330',5,'#6b4c24');glow(0,420,430,'rgba(255,176,80,.34)');const b=['#d9a14c','#8a5c22','#38220c'];form(P('M-26 350Q0 312 26 350L44 372H-44Z'),b,[-44,320,88,52],.6);fill(P('M-44 372H44L56 400L40 480H-40L-56 400Z'),'#ffcf7a');glow(0,430,90,'rgba(255,240,190,.9)');for(const x of [-28,0,28])line(`M${x*1.2} 372L${x*1.6} 402L${x*1.05} 480`,5,'#8a5c22');line('M-44 372H44L56 400L40 480H-40L-56 400Z',7,'#b9822f');form(P('M-44 480H44L26 504Q0 526 -26 504Z'),b,[-44,480,88,44],.6);g.restore()}
function sofa(){form(P('M690 1130Q690 1100 720 1100H1100V1420H690Z'),['#5c1d28','#40131c','#16060a'],[690,1100,400,320],1);for(const x of [800,930])fold(`M${x} 1110V1330`,6,.3);form(P('M620 1322Q620 1300 646 1300H1100V1470H620Z'),['#7a2a34','#541a24','#1c080c'],[620,1300,480,170],.8);line('M624 1398H1100',9,'#b98a3e');for(let i=0;i<13;i++)fill(P(`M${646+i*38} 1420l12 12l-12 12l-12 -12Z`),'#c79a4a');fill(P('M640 1470H1080V1486H640Z'),'#0a0607');form(P('M930 1140Q1000 1120 1070 1146Q1086 1220 1066 1300Q1000 1312 936 1296Q918 1220 930 1140Z'),['#2f7a80','#1c525a','#0a2228'],[920,1130,160,180],.8);fill(P('M1000 1170l36 46l-36 46l-36 -46Z'),'#d6b06a');fill(P('M1000 1192l19 24l-19 24l-19 -24Z'),'#5c1d28')}
function coffee(x,y){g.save();g.translate(x,y);g.save();g.filter='blur(12px)';fill(E(0,104,110,16),'rgba(0,0,0,.8)');g.restore();const b=['#f0bf66','#a9742a','#3f260c'];form(P('M-62 14L-44 104H-34L-40 14Z M62 14L44 104H34L40 14Z'),b,[-62,14,124,90],.4);form(E(0,8,100,20),b,[-100,-12,200,40],.5);fill(E(0,4,84,13),'#6b4316');
 // dallah
 form(P('M-34 0C-52 -22 -40 -52 -22 -66L-16 -92H12L16 -66C34 -50 42 -20 28 0Z'),b,[-46,-92,86,92],.7);form(P('M-20 -92Q-2 -124 16 -92Z'),b,[-20,-116,36,26],.5);fill(E(-2,-118,5,7),b[0]);line('M22 -60C46 -70 58 -86 66 -98',9,b[1]);line('M-24 -84C-70 -92 -72 -34 -38 -22',8,b[1]);
 for(const q of [56,-66]){form(P(`M${q-13} -18H${q+13}L${q+8} 4H${q-8}Z`),['#fffaf0','#d8cdb8','#7a6e5c'],[q-13,-18,26,22],.4);line(`M${q-11} -12H${q+11}`,3,'#b4505a')}g.restore()}
const nightfall=(x=560,y=1080,r=960)=>{const q=g.createRadialGradient(x,y,r*.32,x,y,r);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.6,'rgba(0,0,0,.35)');q.addColorStop(1,'rgba(0,0,0,.94)');g.fillStyle=q;g.fillRect(-540,-960,2160,3840)};
// ---------- the approval sheet ----------
const SHOW={father:{hF:[58,-300],hB:[96,-250],gF:.3,gB:.75,smile:.5,brow:[.1,.3],look:[.6,.1]},daughter:{hF:[70,-352],hB:[74,-318],gF:.2,gB:.2,smile:.8,brow:[.1,.4],look:[.6,.1],tilt:-.03}};
function sheet3(){window.T=1;fill(P('M0 0H1080V1920H0Z'),'#030304');glow(540,760,760,'rgba(255,170,80,.16)');g.save();g.filter='blur(30px)';fill(E(540,1240,470,60),'rgba(255,180,90,.16)');g.restore();
 fig3('daughter',{x:290,floor:1240,k:1.36,...SHOW.daughter});fig3('father',{x:800,floor:1240,k:1.36,dir:-1,...SHOW.father});
 const t=document.createElement('canvas');t.width=W;t.height=H;const keep=document.createElement('canvas');keep.width=W;keep.height=H;keep.getContext('2d').drawImage(cv,0,0);g.clearRect(0,0,W,H);fig3('daughter',{x:290,floor:1800,k:.56,bare:1,...SHOW.daughter});fig3('father',{x:800,floor:1800,k:.56,bare:1,dir:-1,...SHOW.father});g.save();g.globalCompositeOperation='source-in';g.fillStyle='#e8c27a';g.fillRect(0,0,W,H);g.restore();t.getContext('2d').drawImage(cv,0,0);g.drawImage(keep,0,0);g.drawImage(t,0,0);
 outlined('الابنة',290,1330,54,gold,6);outlined('الأب',800,1330,54,gold,6);outlined('الظلّ وحده يكفي لتمييز كل شخصية',540,1862,34,'#cfc6b4',4);outlined('التصميم الجديد',540,150,76,'#fff',8)}
