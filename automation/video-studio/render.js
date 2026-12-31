// node render.js <crow|rabbit|warning> stills <t1> <t2> ...      -> out/still-00.jpg ...
// node render.js <crow|rabbit|warning> video <out.mp4>            -> silent video
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),path=require('path');
const STORIES={
 crow:{fps:24,dur:97,files:['common/engine.js','crow/rig.js','crow/style2d.js','crow/scenes-1.js','crow/scenes-2.js']},
 rabbit:{fps:30,dur:57.45,files:['common/engine.js','rabbit/art.js','rabbit/scenes.js']},
 warning:{fps:30,dur:102.6,files:['common/engine.js','rabbit/art.js','warning/art.js','warning/scenes.js']}};
(async()=>{
 const [name,mode,...args]=process.argv.slice(2),S=STORIES[name];
 if(!S||!['stills','video'].includes(mode))throw new Error('usage: node render.js <crow|rabbit|warning> <stills t...|video out.mp4>');
 const font=fs.readFileSync(require.resolve('@fontsource/tajawal/files/tajawal-arabic-800-normal.woff2')).toString('base64');
 const browser=await chromium.launch(),page=await browser.newPage();
 page.on('pageerror',e=>{console.error('PAGE',e.message);process.exit(1)});
 await page.setContent(`<style>@font-face{font-family:Tajawal;font-weight:800;src:url(data:font/woff2;base64,${font})}</style><canvas id=c width=1080 height=1920></canvas>`);
 await page.addScriptTag({content:S.files.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')});
 await page.evaluate(()=>document.fonts.load('800 80px Tajawal','اترك'));
 const shot=async t=>Buffer.from((await page.evaluate(t=>{frame(t);return cv.toDataURL('image/jpeg',.93)},t)).split(',')[1],'base64');
 if(mode==='stills'){fs.mkdirSync('out',{recursive:true});for(let i=0;i<args.length;i++)fs.writeFileSync(`out/still-${String(i).padStart(2,'0')}.jpg`,await shot(+args[i]))}
 else{const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(S.fps),'-i','-','-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p',args[0]],{stdio:['pipe','inherit','inherit']});
  for(let n=0;n<Math.round(S.dur*S.fps);n++){if(!ff.stdin.write(await shot(n/S.fps)))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();const code=await new Promise(r=>ff.on('close',r));if(code)process.exit(code)}
 await browser.close();
})().catch(e=>{console.error(e.message);process.exit(1)});
