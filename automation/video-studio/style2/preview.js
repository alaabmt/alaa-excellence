// node style2/preview.js out.jpg : the new figure style for the owner's approval
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const font=fs.readFileSync(require.resolve('@fontsource/tajawal/files/tajawal-arabic-800-normal.woff2')).toString('base64');
 const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message);process.exit(1)});
 await p.setContent(`<style>@font-face{font-family:Tajawal;font-weight:800;src:url(data:font/woff2;base64,${font})}</style><canvas id=c width=1080 height=1920></canvas>`);
 await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,'figures.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'scene.js'),'utf8')});
 const url=await p.evaluate(async()=>{await document.fonts.load('800 80px Tajawal','اترك');scene();return cv.toDataURL('image/jpeg',.94)});
 fs.writeFileSync(process.argv[2],Buffer.from(url.split(',')[1],'base64'));await b.close()})();
