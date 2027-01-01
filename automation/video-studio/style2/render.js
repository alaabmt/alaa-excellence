// PHOTO=me.jpg node style2/render.js <1|2|3> stills <dir> t... | cover <out.jpg> | video <out.mp4> [from to]
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),path=require('path');
(async()=>{const [n,mode,out,...args]=process.argv.slice(2);
 if(!['1','2','3'].includes(n)||!['stills','cover','video','frames'].includes(mode)||!out||!process.env.PHOTO)throw new Error('usage: PHOTO=p.jpg render.js <1|2|3> stills <dir> t...|cover out.jpg|video out.mp4');
 const font=fs.readFileSync(require.resolve('@fontsource/tajawal/files/tajawal-arabic-800-normal.woff2')).toString('base64');
 const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message);process.exit(1)});
 await p.setContent(`<style>@font-face{font-family:Tajawal;font-weight:800;src:url(data:font/woff2;base64,${font})}</style><canvas id=c width=1080 height=1920></canvas>`);
 await p.addScriptTag({content:`window.FILM=${JSON.stringify(process.env.FILM||'')};`});
 await p.addScriptTag({content:['figures.js','cast.js','words.js','story.js','rig.js','motion.js','cast3.js','demo3.js','acting.js',...(process.env.STORY?['cast','places','kit'].map(f=>`../salem/${f}.js`).concat((({maha:['nasser/cast','nasser/places'],noura:['victim/cast','victim/places'],mind:['victim/cast','victim/places','noura/places','noura/words','noura/story']})[process.env.STORY]||[]).map(f=>`../${f}.js`)).concat(['cast','places','words','story','films1','films3','kit4','films4','films5','films6','films7','films8','films9','films10','films11','films12','films13','films14','films15','films16','films17','films18','films19','fauna','lands','films20','films21','films22','films2'].map(f=>`../${process.env.STORY}/${f}.js`).filter(f=>!/salem.(cast|places)/.test(f))).filter(f=>fs.existsSync(path.join(__dirname,f))):[])].map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')});
 await p.evaluate(async([src,n])=>{window.EP=n;window.photo=new Image();photo.src=src;await photo.decode();await document.fonts.load('800 80px Tajawal','اترك')},['data:image/jpeg;base64,'+fs.readFileSync(process.env.PHOTO).toString('base64'),+n]);
 const shot=async(fn,t)=>Buffer.from((await p.evaluate(([fn,t])=>{window[fn](t);return cv.toDataURL('image/jpeg',.93)},[fn,t])).split(',')[1],'base64');
 if(mode==='frames')console.log(Math.round(await p.evaluate(()=>epDur(EP))*30));
 else if(mode==='cover')fs.writeFileSync(out,await shot(args[0]||'cover',+n));
 else if(mode==='stills'){fs.mkdirSync(out,{recursive:true});for(let i=0;i<args.length;i++)fs.writeFileSync(`${out}/${String(i).padStart(2,'0')}.jpg`,await shot(process.env.FN||'frame',+args[i]))}
 else{const dur=await p.evaluate(d=>d?DEMO:epDur(EP),process.env.FN==='demo');const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','22','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
  const N=Math.round(dur*30),[a0,b0]=args.length?[+args[0],Math.min(N,+args[1])]:[0,N];for(let k=a0;k<b0;k++){if(!ff.stdin.write(await shot(process.env.FN||'frame',k/30)))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();if(await new Promise(r=>ff.on('close',r)))process.exit(1)}
 await b.close()})().catch(e=>{console.error(e.message);process.exit(1)});
