const CAST={
 doctor:{coat:['#dfe6ee','#9aa6bc','#ffffff'],pants:['#2f3a56','#181f33','#4d5c82'],shirt:'#4f8fb0',hair:['#4a3128','#24150f','#7a5644'],beard:['#4a3128','#24150f','#6a4838'],steth:true,long:true},
 daughter:{coat:['#c8673c','#7c3720','#ee9460'],pants:['#4a2c28','#281512','#6e4640'],veil:['#e2a33c','#9a641a','#ffcb6a'],long:true},
 mother:{coat:['#3f7468','#1f443c','#67a494'],pants:['#243a36','#10211e','#3a5c55'],veil:['#8a5a86','#52304f','#b787b2'],long:true},
 father:{coat:['#a98d66','#685238','#d6bb90'],pants:['#4d4238','#2a231d','#726252'],hair:['#d9d6d0','#96928c','#ffffff'],beard:['#e4e1da','#a09c95','#ffffff'],glasses:true,shirt:'#f0e8d8'}};
const txt=(t,x,y,z,col='#fff',lw=14)=>{g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.font=`800 ${z}px Tajawal`;g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#14101a';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y)};
function chair(x,y,d){g.save();g.translate(x,y);g.scale(d,1);for(const p of ['M-96 -440 h22 v440 h-22 Z','M-96 -222 h210 v24 h-210 Z','M92 -200 h20 v200 h-20 Z','M-96 -440 h60 v24 h-60 Z'])solid(P(p),['#57432f','#2e2218','#7a604a'],[-96,-440,210,440]);g.restore()}
function scene(){fill(P('M0 0H1080V1920H0Z'),lg(0,0,0,1100,['#07070d','#10101c','#1c1a2a']));for(let i=0;i<110;i++){g.globalAlpha=U(.2,.8);fill(E(U(0,1080),U(0,620),U(1,2.6),U(1,2.6)),'#fff')}g.globalAlpha=1;
 house(-40,560,260,640,'#23222f',.3);house(190,700,250,500,'#2c2a38',.45);house(420,610,270,590,'#24232f',.25);house(670,730,200,470,'#2e2b3a',.5);house(850,520,280,680,'#262432',.4);
 // lamp post
 fill(P('M958 700h16v560h-16Z'),'#0e0d14');glow(966,690,300,'rgba(255,180,80,.45)');fill(E(966,690,28,34),'#ffd58a');
 // cobbled ground
 fill(P('M0 1200H1080V1920H0Z'),lg(0,1200,0,1920,['#34313c','#141319']));for(let y=1215,r=0;y<1920;y+=34+r*3,r++)for(let x=-(r%2)*40;x<1080;x+=86+r*5){g.fillStyle=`rgba(255,255,255,${U(.02,.07)})`;g.beginPath();g.roundRect(x+4,y,76+r*5,26+r*3,9);g.fill()}
 fill(P('M0 1196h1080v14H0Z'),'#57525e');glow(540,1260,520,'rgba(255,165,70,.20)');
 
 // the clinic meeting: doctor on one side, the family on the other
 figure(490,1410,{...CAST.mother,k:.9,dir:-1,mood:'sad',hand:[84,-390],hand2:[96,-330]});
 chair(170,1500,1);chair(910,1500,-1);
 figure(170,1500,{...CAST.doctor,sit:true,mood:'calm',hand:[192,-430],hand2:[186,-330],k:1.02});
 figure(910,1500,{...CAST.father,sit:true,dir:-1,mood:'sad',k:1});
 figure(700,1540,{...CAST.daughter,dir:-1,mood:'happy',k:.94,hand:[108,-340]});
 // table with the medicine box
 g.save();g.filter='blur(14px)';fill(E(470,1520,200,26),'rgba(0,0,0,.6)');g.restore();fill(P('M458 1220h24v290h-24Z'),'#18141c');fill(E(470,1512,90,16),'#18141c');solid(E(470,1215,170,34),['#e8ddcc','#a99a84','#fff6e6'],[300,1181,340,68]);
 solid(P('M430 1110h86v92h-86Z'),['#e8eef6','#aab4c4','#ffffff'],[430,1110,86,92]);fill(P('M430 1130h86v26h-86Z'),'#c8443c');txt('وارفارين',473,1179,24,'#1a2030',0.1);
 const tag=(t,x,y)=>{g.font='800 36px Tajawal';const w=g.measureText(t).width+40;g.fillStyle='rgba(10,10,20,.85)';g.beginPath();g.roundRect(x-w/2,y-32,w,64,14);g.fill();g.strokeStyle='#d9a441';g.lineWidth=3;g.stroke();txt(t,x,y+2,36,'#fff',.1)};
 tag('الطبيب',170,1600);tag('الأم',480,1610);tag('الابنة',700,1640);tag('الأب',910,1600);
 const v=g.createRadialGradient(540,1100,500,540,1000,1350);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=v;g.fillRect(0,0,W,H);txt('فهمنا يا دكتور',540,190,108,'#ffd36a',18);txt('أسلوب الشخصيات للاعتماد',540,295,40,'#ffffff',8)}
