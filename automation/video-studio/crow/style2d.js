// True 2D look: flat cel colours, hard shadow shapes, ink outline around each character
const _rbird=rbird;
const layer=document.createElement('canvas'),sil=document.createElement('canvas');
layer.width=sil.width=W;layer.height=sil.height=H;
rbird=function(P){
 const main=g,m=main.getTransform(),lc=layer.getContext('2d'),sc=sil.getContext('2d');
 lc.setTransform(1,0,0,1,0,0);lc.clearRect(0,0,W,H);lc.setTransform(m);
 const c=P.c||CROW, flat={...c,hi:c.b1,b0:c.b0};
 const oRG=rg; rg=(x,y,r,st)=>!st.some(q=>q[1]===c.hi)?oRG(x,y,r,st):c===CROW?'#2e3763':c.b1;
 g=lc;_rbird({...P,noShadow:true});
 // one hard cel shadow and one light patch, clipped to the character
 g.save();g.globalCompositeOperation='source-atop';g.translate(P.x,P.y-(P.lift||0));g.scale((P.flip?-1:1)*(P.s||1),P.s||1);
 path('M-280 -95 C-120 -55 40 -60 260 -150 L260 90 L-280 90 Z','rgba(12,10,40,.34)');
 g.restore();
 rg=oRG;g=main;
 sc.setTransform(1,0,0,1,0,0);sc.globalCompositeOperation='source-over';sc.clearRect(0,0,W,H);sc.drawImage(layer,0,0);
 sc.globalCompositeOperation='source-in';sc.fillStyle='#160f1f';sc.fillRect(0,0,W,H);
 main.save();main.setTransform(1,0,0,1,0,0);
 const w=Math.max(3,3.2*(P.s||1)*Math.hypot(m.a,m.b));
 if(!P.noShadow){main.save();main.setTransform(m);shadow(P.x,P.y+6,150*(P.s||1),30*(P.s||1));main.restore()}
 for(let i=0;i<16;i++)main.drawImage(sil,Math.cos(i*TAU/16)*w,Math.sin(i*TAU/16)*w);
 main.drawImage(layer,0,0);main.restore();
};

// same ink outline for any drawing (people, basket)
function inked(fn,w=6){const main=g,m=main.getTransform(),lc=layer2.getContext('2d'),sc=sil2.getContext('2d');
 lc.setTransform(1,0,0,1,0,0);lc.clearRect(0,0,W,H);lc.setTransform(m);g=lc;fn();g=main;
 sc.globalCompositeOperation='source-over';sc.clearRect(0,0,W,H);sc.drawImage(layer2,0,0);sc.globalCompositeOperation='source-in';sc.fillStyle='#160f1f';sc.fillRect(0,0,W,H);
 main.save();main.setTransform(1,0,0,1,0,0);const k=w*Math.hypot(m.a,m.b);for(let i=0;i<12;i++)main.drawImage(sil2,Math.cos(i*TAU/12)*k,Math.sin(i*TAU/12)*k);main.drawImage(layer2,0,0);main.restore()}
const layer2=document.createElement('canvas'),sil2=document.createElement('canvas');layer2.width=sil2.width=W;layer2.height=sil2.height=H;
