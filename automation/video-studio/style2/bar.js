// node style2/bar.js "<episode title>" out.png : the owner's bottom bar (title, then the channel and website) as a transparent 1080x1920 layer
const {chromium}=require('playwright'),fs=require('fs'),[title,out]=process.argv.slice(2);
if(!title||!out)throw new Error('usage: bar.js "<title>" out.png');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
 const font=fs.readFileSync(require.resolve('@fontsource/tajawal/files/tajawal-arabic-800-normal.woff2')).toString('base64');
 await p.setContent(`<style>@font-face{font-family:Tajawal;font-weight:800;src:url(data:font/woff2;base64,${font})}</style><body style="margin:0;background:transparent"><canvas id=c width=1080 height=1920></canvas>`);
 const ok=await p.evaluate(async T=>{await document.fonts.load('800 52px Tajawal',T);const g=c.getContext('2d');
  g.fillStyle='rgba(13,23,48,.92)';g.fillRect(130,1712,820,164);g.strokeStyle='#c9952b';g.lineWidth=4;g.strokeRect(130,1712,820,164);
  g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#fff';let s=48;do g.font=`800 ${s--}px Tajawal, sans-serif`;while(g.measureText(T).width>760);g.fillText(T,540,1771);
  g.fillStyle='#ffd36a';g.font='800 40px Tajawal, sans-serif';g.fillText('تميّز 10X',800,1838);g.direction='ltr';g.fillStyle='#fff';g.font='800 36px sans-serif';g.fillText('www.tamayuz10x.com',420,1841);
  g.beginPath();g.arc(676,1838,7,0,7);g.fillStyle='#c9952b';g.fill();return s+1},title);
 await p.screenshot({path:out,omitBackground:true});await b.close();console.log('title size',ok)})();
