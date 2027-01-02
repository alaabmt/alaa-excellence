// PHOTO is not needed. node one/render.js <trip|agreed> stills <dir> t... | cover <out.jpg> | video <out.mp4> <from> <to>   (seconds of the whole film)
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),path=require('path');
const FILES={trip:['series3/art.js','series3/land.js','series3/words.js','series3/story.js'],agreed:['series3/art.js','school/people.js','school/words.js','school/story.js']};
(async()=>{const [s,mode,out,...a]=process.argv.slice(2);if(!FILES[s]||!out)throw new Error('usage: render.js <trip|agreed> stills|cover|video <out> ...');
 const font=fs.readFileSync(require.resolve('@fontsource/tajawal/files/tajawal-arabic-800-normal.woff2')).toString('base64');
 const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message);process.exit(1)});
 await p.setContent(`<style>@font-face{font-family:Tajawal;font-weight:800;src:url(data:font/woff2;base64,${font})}</style><canvas id=c width=1080 height=1920></canvas><script>window.STORY='${s}'</script>`);
 for(const f of [...FILES[s],'one/film.js'])await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,'..',f),'utf8')});
 await p.evaluate(()=>document.fonts.load('800 80px Tajawal','اترك'));
 const shot=async(fn,t)=>Buffer.from((await p.evaluate(([fn,t])=>{window[fn](t);return cv.toDataURL('image/jpeg',.93)},[fn,t])).split(',')[1],'base64');
 if(mode==='cover')fs.writeFileSync(out,await shot('filmCover',0));
 else if(mode==='stills'){fs.mkdirSync(out,{recursive:true});for(let i=0;i<a.length;i++)fs.writeFileSync(`${out}/${String(i).padStart(2,'0')}.jpg`,await shot('film',+a[i]))}
 else{const len=await p.evaluate(()=>LEN),A=Math.round(+a[0]*30),B=Math.min(Math.round(+a[1]*30),Math.round(len*30));
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
  for(let k=A;k<B;k++)if(!ff.stdin.write(await shot('film',k/30)))await new Promise(r=>ff.stdin.once('drain',r));
  ff.stdin.end();if(await new Promise(r=>ff.on('close',r)))process.exit(1)}
 await b.close()})().catch(e=>{console.error(e.message);process.exit(1)});
