// Night in the department: the work area is dim but readable; warm light comes from Nasser's office door.
places.workN=()=>{shell({night:1,wall:['#cfd9e2','#aebccb'],band:'#2b5f8a',low:'#a9bccb',floor:['#93a3b1','#6b7c8c'],panels:false});win(60,540,430,400,1,2);
 // open door, warm office behind it
 form(P('M610 560H1010V1290H610Z'),['#c99b68','#94663c','#4d3018'],[610,560,400,730],.6);fill(P('M640 590H980V1290H640Z'),lg(0,590,0,1290,['#ffe9b8','#ffd68a','#e8a95a']));fill(P('M640 1180H980V1290H640Z'),'#c08a55');
 form(P('M640 590L560 640V1360L640 1290Z'),['#dba66c','#ad7746','#64401f'],[560,590,80,770],.5);fill(E(582,985,9,9),'#efcf8c');sign7(640,484,340,'رئيس القسم','#24466e');
 g.save();g.filter='blur(30px)';fill(poly([640,1290],[980,1290],[1080,1920],[430,1920]),'rgba(255,205,120,.45)');g.restore()};
// Nasser alone, seen through the open door: eyes shut, tears, both hands on the desk
function cry8(t){g.save();g.beginPath();g.rect(640,590,340,700);g.clip();const s=Math.sin(t*7)*3,R=fig3('nasser',{x:800,floor:1420+s,k:1,dir:1,bare:1,hF:[96,-282],hB:[120,-276],lean:.2,tilt:.24,lid:1,smile:-1,brow:[-1.2,1],look:[0,0],gF:.7,gB:.6});
 for(const [dx,dy,p] of [[4,2,0],[4,2,.5],[56,14,.25],[56,14,.75]]){const u=((t*.7+p)%1+1)%1;g.globalAlpha=Math.min(1,(1-u)*2);fill(P(`M${R.head[0]+dx-14} ${R.head[1]+dy+u*70}q10 15 0 21q-10 -6 0 -21Z`),'#6fc3f2')}g.globalAlpha=1;
 deskBig(630,1190,380);papers(720,1182,12);fill(P('M800 1184l96 -16l10 14l-96 14Z'),'#3f86c8');g.restore()}
function night8(){DAY=1;window.EP=3;window.T=1;place('workN');
 cry8(1);
 fig3('maha',{x:250,floor:1700,k:1.36,hF:[110,-300],hB:[80,-260],wide:.7,smile:-.4,brow:[-.8,.9],look:[1,-.1],gF:.6,gB:.4,prop:()=>{g.save();g.translate(24,-34);g.rotate(-.2);fill(P('M-50 -66H50V66H-50Z'),'#fffdf6');line('M-50 -66H50V66H-50Z',3,'#9aa8b2');g.scale(-1,1);g.rotate(.0);g.scale(-1,1);label('استقالة',0,-34,28,'#a3262c',90);for(let i=0;i<3;i++)line(`M-34 ${-4+i*18}h68`,3,'rgba(70,90,110,.5)');g.restore()}});
 daylight(1)}
function sheet8(){DAY=1;window.EP=3;window.T=1;place('work');const L=[['maha',250,1,{hF:[70,-340],hB:[78,-306],smile:.8,look:[.6,.1]}],['nasser',540,1,{hF:[70,-320],hB:[80,-300],smile:-.5,brow:[-.3,.2],look:[.7,.1]}],['layla',850,-1,{hF:[70,-350],hB:[78,-316],smile:.8,look:[.6,.1]}]];for(const [id,x,d,o] of L)fig3(id,{x,floor:1520,k:1.24,dir:d,brow:[.1,.3],gF:.2,gB:.2,...o});['مها (جديدة)','ناصر','ليلى'].forEach((n,i)=>outlined(n,[250,545,840][i],1620,56,gold,6))}
