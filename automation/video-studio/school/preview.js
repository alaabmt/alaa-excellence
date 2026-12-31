// node school/preview.js out.jpg : the cast portrait for the owner's approval
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const font=fs.readFileSync(require.resolve('@fontsource/tajawal/files/tajawal-arabic-800-normal.woff2')).toString('base64');
 const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message);process.exit(1)});
 await p.setContent(`<style>@font-face{font-family:Tajawal;font-weight:800;src:url(data:font/woff2;base64,${font})}</style><canvas id=c width=1080 height=1920></canvas>`);
 await p.addScriptTag({content:[path.join(__dirname,'../series3/art.js'),path.join(__dirname,'people.js')].map(f=>fs.readFileSync(f,'utf8')).join('\n')});
 const url=await p.evaluate(async()=>{await document.fonts.load('800 80px Tajawal','اترك');room();
  const tag=(t,x,y,z=40)=>{g.save();g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.font=`800 ${z}px Tajawal`;const w=g.measureText(t).width+30;g.fillStyle='rgba(16,26,48,.93)';g.beginPath();g.roundRect(x-w/2,y-34,w,68,16);g.fill();g.strokeStyle='#d9a441';g.lineWidth=3;g.stroke();g.fillStyle='#fff';g.fillText(t,x,y+2);g.restore()};
  [['rookie',140,'wide'],['science',405,'calm'],['boss',675,'happy'],['math',945,'sad']].forEach(([id,x,m])=>{person(CAST[id],{x,y:1370,k:.84,mood:m});tag(CAST[id].name,x,1432,id==='math'||id==='science'?30:34)});
  const face=(x,m,cap,open)=>{g.save();g.beginPath();g.roundRect(x-190,1500,380,330,24);g.clip();g.fillStyle='#f3e2bd';g.fillRect(x-190,1500,380,330);person(CAST.math,{x,y:1700+668*1.15,k:1.15,mood:m,open});g.restore();g.strokeStyle='#d9a441';g.lineWidth=6;g.beginPath();g.roundRect(x-190,1500,380,330,24);g.stroke();tag(cap,x,1845,34)};
  face(300,'sad','ما يخفيه',0);face(780,'happy','ما يقوله: «وأنا معكم»',.4);
  g.save();g.direction='rtl';g.textAlign='center';g.font='800 76px Tajawal';g.lineWidth=14;g.strokeStyle=INK;g.lineJoin='round';g.strokeText('وافقنا جميعاً',540,150);g.fillStyle='#ffd66b';g.fillText('وافقنا جميعاً',540,150);g.font='800 38px Tajawal';g.fillStyle=INK;g.fillText('الشخصيات للاعتماد',540,225);g.restore();
  return cv.toDataURL('image/jpeg',.93)});
 fs.writeFileSync(process.argv[2],Buffer.from(url.split(',')[1],'base64'));await b.close()})();
