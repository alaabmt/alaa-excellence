// Three-episode series: monkey, thumbnails, end card, references. Loaded after warning/scenes.js; redefines frame().
function monkey(x,y,s,o={}){const t=o.t||0,br=n1(t*2,11)*4,mood=o.mood||'calm',F='#8a5a3a',C='#e8c39a';
 at(x,y,s,()=>{inkParts([{p:P2(`M96 -60 C250 -30 270 -200 190 ${-230+n1(t*2)*20}`),c:F,w:34}]);
  inkParts([{p:P2('M-100 0 C-120 -140 -70 -240 0 -244 C70 -240 120 -140 100 0 Z'),c:F},{p:E(-92,-20,70,44),c:F},{p:E(92,-20,70,44),c:F}]);ell(0,-110+br,56,86,C);
  for(const d of [-1,1])inkParts([{p:P2(mood==='laugh'?`M${d*70} -190 Q${d*150} -140 ${d*40} -96`:`M${d*70} -190 Q${d*120} -90 ${d*34} -30`),c:F,w:38},{p:E(mood==='laugh'?d*34:d*32,mood==='laugh'?-94:-28,30,26),c:C}]);
  g.save();g.translate(0,-330+br+(mood==='sad'?22:0));g.rotate(mood==='laugh'?Math.sin(t*13)*.07-.08:mood==='sad'?.14:0);
  inkParts([{p:E(-120,-6,44,50),c:F},{p:E(120,-6,44,50),c:F}]);ell(-120,-6,24,30,C);ell(120,-6,24,30,C);
  inkParts([{p:E(0,0,116,112),c:F}]);ell(-36,-20,52,56,C);ell(36,-20,52,56,C);ell(0,46,82,54,C);
  const blink=((t+.8)%3.3)<.1;
  for(const d of [-1,1]){const ex=d*38;if(mood==='laugh'||blink)path(`M${ex-20} -20 Q${ex} ${mood==='laugh'?-42:0} ${ex+20} -20`,null,INK,9);else{ell(ex,-22,17,20,INK);ell(ex-5,-29,6,7,'#fff')}
   if(mood==='sad')path(`M${ex+d*22} -50 L${ex-d*18} -68`,null,INK,9)}
  ell(-10,26,5,7,INK);ell(10,26,5,7,INK);
  if(mood==='laugh')path('M-46 54 Q0 116 46 54 Z','#7a2630',INK,7);else path(mood==='sad'?'M-28 80 Q0 60 28 80':'M-30 62 Q0 84 30 62',null,INK,7);
  g.restore()})}
function outlined(s,x,y,size,col='#fff',lw){g.font=`800 ${size}px Tajawal, sans-serif`;g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw||size*.2;g.strokeStyle=INK;g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
function fit(s,x,y,size,max,col){g.font=`800 ${size}px Tajawal, sans-serif`;const w=g.measureText(s).width;outlined(s,x,y,w>max?size*max/w:size,col)}

function brandBar(n){g.fillStyle='rgba(13,23,48,.92)';g.fillRect(130,1712,820,164);g.strokeStyle='#c9952b';g.lineWidth=4;g.strokeRect(130,1712,820,164);
 g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.font='800 56px Tajawal, sans-serif';g.fillStyle='#fff';g.fillText('آخر تحذير',590,1756);
 ell(380,1756,34,34,'#ffd36a');g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.font='800 46px sans-serif';g.fillStyle=INK;g.fillText(String(n),380,1759);
 g.direction='rtl';g.font='800 40px Tajawal, sans-serif';g.fillStyle='#ffd36a';g.fillText('تميّز 10X',800,1832);
 g.direction='ltr';g.font='800 36px sans-serif';g.fillStyle='#fff';g.fillText('www.tamayuz10x.com',420,1835);ell(676,1832,7,7,'#c9952b')}
// ---------- social row, end card, references ----------
function iconLike(){path('M-44 -4 H-22 V52 H-44 Z M-14 52 V-2 C8 -18 10 -44 14 -58 C38 -58 40 -30 30 -10 L52 -10 C68 -10 66 14 56 16 C68 24 60 40 50 40 C58 52 44 56 34 52 Z','#fff',INK,7)}
function iconComment(){path('M-54 -46 H54 Q62 -46 62 -36 V22 Q62 32 52 32 H0 L-32 58 V32 H-52 Q-62 32 -62 22 V-36 Q-62 -46 -54 -46 Z','#fff',INK,7);for(let i=-1;i<2;i++)ell(i*28,-7,9,9,INK)}
function iconShare(){path('M8 -58 L68 -6 L8 46 V18 C-28 16 -50 30 -66 56 C-66 4 -36 -30 8 -30 Z','#fff',INK,7)}
function social(t,y){const L=[['إعجاب',iconLike,'#d2424c',800],['تعليق',iconComment,'#2f7fb8',540],['مشاركة',iconShare,'#3f8f5a',280]];
 L.forEach(([n,ic,c,x],i)=>{const k=back(clamp((t-i*.12)/.3));if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);inkParts([{p:E(0,0,100,100),c}],14);ic();outlined(n,0,156,58);g.restore()})}
function backCard(){g.fillStyle=lg(0,0,0,1920,[[0,'#0d1730'],[.5,'#14233f'],[1,'#070b16']]);g.fillRect(0,0,W,H);glow(540,560,620,'#c9952b',.22);
 g.strokeStyle='#c9952b';g.lineWidth=6;g.strokeRect(48,48,W-96,H-96)}
function endCard(t,ep){backCard();const k=back(clamp(t/.35));
 g.save();g.translate(540,480);g.scale(k,k);ell(0,0,188,188,'#c9952b');g.save();g.beginPath();g.arc(0,0,176,0,TAU);g.clip();if(window.photo)g.drawImage(window.photo,-176,-176,352,352);g.restore();g.restore();
 outlined('الدكتور علاء محمد أحمد',540,750,78);outlined('قناة وموقع تميّز 10X',540,890,62,'#ffd36a');
 g.fillStyle='#fff';g.fillRect(170,950,740,110);g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.font='800 56px sans-serif';g.fillStyle='#14233f';g.fillText('www.tamayuz10x.com',540,1007);
 social(t-.15,1270);if(ep<3){outlined('أكمل معنا',540,1590,120,'#ffd36a');outlined(`الحلقة ${ep+1}`,540,1720,58)}else outlined('تابع تميّز',540,1620,110,'#ffd36a')}
const REFS={
 ed:['Edmondson, A. (1999). Psychological Safety and','Learning Behavior in Work Teams.','Administrative Science Quarterly, 44(2), 350–383.'],
 mm:['Morrison, E. W., & Milliken, F. J. (2000).','Organizational Silence.','Academy of Management Review, 25(4), 706–725.'],
 dl:['Darley, J. M., & Latané, B. (1968). Bystander','Intervention in Emergencies.','J. of Personality and Social Psychology, 8(4), 377–383.'],
 ne:['Nembhard, I. M., & Edmondson, A. C. (2006).','Making It Safe.','J. of Organizational Behavior, 27(7), 941–966.']};
function refCard(ep){backCard();outlined('المراجع العلمية',540,560,90,'#ffd36a');
 ({1:['ed','mm'],2:['dl','ed'],3:['ne','ed']})[ep].forEach((id,i)=>{g.direction='ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#eef2ff';g.font='600 35px sans-serif';REFS[id].forEach((l,j)=>g.fillText(l,540,800+i*330+j*62))})}

// ---------- thumbnails ----------
function thumb(n){g=X;X.setTransform(1,0,0,1,0,0);
 if(n===1){land('dusk');dam(.75,1,640,1420);lion(650,1600,1.06,{t:1,mood:'angry',mouth:.8});sparrow(210,1560,.95,{t:1,mood:'wide'})}
 if(n===2){land('day',960);dam(.9,1,640,1430);meadow('day',1430);fox(215,1540,.92,{t:1,mood:'worry',look:-1});gazelle(840,1540,.95,{t:1,mood:'worry',dir:-1,look:-1});monkey(530,1560,.92,{t:1,mood:'sad'})}
 if(n===3){land('day',960);dam(0,1,640,1420);glow(540,900,700,'#ffd36a',.5);lion(400,1640,1.0,{t:1,mood:'sad',tilt:.16,hy:40});rock(840,1680,1.4);sparrow(840,1420,1.0,{t:1,dir:-1,mood:'calm'});sparkle(1,560,1100,330,14)}
 X.fillStyle=lg(0,0,0,700,[[0,'rgba(5,8,20,.92)'],[.7,'rgba(5,8,20,.5)'],[1,'rgba(5,8,20,0)']]);X.fillRect(0,0,W,700);
 X.fillStyle=lg(0,1500,0,1920,[[0,'rgba(5,8,20,0)'],[1,'rgba(5,8,20,.9)']]);X.fillRect(0,1500,W,420);
 outlined('تميّز 10X • الحكاية 002',540,310,58,'#ffd36a');g.strokeStyle='#c9952b';g.lineWidth=8;g.strokeRect(36,36,W-72,H-72);fit('آخر تحذير',540,470,170,980,'#fff');
 inkParts([{p:E(540,1790-90,118,118),c:'#ffd36a'}],16);g.fillStyle=INK;g.font='800 160px sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='ltr';g.fillText(String(n),540,1708)}
