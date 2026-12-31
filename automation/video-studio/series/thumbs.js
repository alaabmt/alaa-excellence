const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const font=fs.readFileSync(require.resolve('@fontsource/tajawal/files/tajawal-arabic-800-normal.woff2')).toString('base64');
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.setContent(`<style>@font-face{font-family:Tajawal;font-weight:800;src:url(data:font/woff2;base64,${font})}</style><canvas id=c width=1080 height=1920></canvas>`);
await p.addScriptTag({content:['common/engine.js','rabbit/art.js','warning/art.js','warning/scenes.js','series/common.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')});
await p.evaluate(()=>document.fonts.load('800 80px Tajawal','اترك'));
for(const n of [1,2,3])fs.writeFileSync(`${process.argv[2]}/thumb-${n}.jpg`,Buffer.from((await p.evaluate(n=>{thumb(n);return cv.toDataURL('image/jpeg',.93)},n)).split(',')[1],'base64'));
await b.close()})();
