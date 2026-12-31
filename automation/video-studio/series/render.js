// PHOTO=me.jpg node series/render.js <1|2|3> stills <t>... | video <out.mp4>
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),path=require('path');
const root=path.join(__dirname,'..');
(async()=>{const [n,mode,...args]=process.argv.slice(2);
 if(!['1','2','3'].includes(n)||!['stills','video'].includes(mode))throw new Error('usage: render.js <1|2|3> stills t...|video out.mp4');
 const font=fs.readFileSync(require.resolve('@fontsource/tajawal/files/tajawal-arabic-800-normal.woff2')).toString('base64');
 const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message);process.exit(1)});
 await p.setContent(`<style>@font-face{font-family:Tajawal;font-weight:800;src:url(data:font/woff2;base64,${font})}</style><canvas id=c width=1080 height=1920></canvas>`);
 await p.addScriptTag({content:['common/engine.js','rabbit/art.js','warning/art.js','warning/scenes.js','series/common.js','series/words.js','series/episodes.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n')});
 if(!process.env.PHOTO)throw new Error('set PHOTO to the presenter photo (square)');
 await p.evaluate(async([src,n])=>{window.EP=n;window.photo=new Image();photo.src=src;await photo.decode();await document.fonts.load('800 80px Tajawal','اترك')},['data:image/jpeg;base64,'+fs.readFileSync(process.env.PHOTO).toString('base64'),+n]);
 const shot=async t=>Buffer.from((await p.evaluate(t=>{frame(t);return cv.toDataURL('image/jpeg',.93)},t)).split(',')[1],'base64');
 if(mode==='stills'){fs.mkdirSync(`out/e${n}`,{recursive:true});for(let i=0;i<args.length;i++)fs.writeFileSync(`out/e${n}/${String(i).padStart(2,'0')}.jpg`,await shot(+args[i]))}
 else{const dur=await p.evaluate(()=>epDur(EP));const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p',args[0]],{stdio:['pipe','inherit','inherit']});
  for(let k=0;k<Math.round(dur*30);k++){if(!ff.stdin.write(await shot(k/30)))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();if(await new Promise(r=>ff.on('close',r)))process.exit(1)}
 await b.close()})().catch(e=>{console.error(e.message);process.exit(1)});
