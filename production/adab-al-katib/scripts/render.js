// الاستخدام: node render.js storyboard.json outDir [fps]
// المشاهد تُحدَّد بـ start/end مطلقة من توقيت الصوت الفعلي، وعناصرها بـ at مطلقة أيضًا.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{
 const [sbPath,out,fpsArg]=process.argv.slice(2);const fps=+fpsArg||30;
 const sb=JSON.parse(fs.readFileSync(sbPath,'utf8'));const base=path.dirname(path.resolve(sbPath));
 const url=p=>'file://'+path.resolve(base,p);
 if(sb.assets)for(const k in sb.assets)sb.assets[k]=url(sb.assets[k]);sb.logo=url(sb.logo);sb.cover=url(sb.cover);sb.portrait=url(sb.portrait);
 let prev=0;sb.scenes.forEach((s,i)=>{if(Math.abs(s.start-prev)>1e-6)throw new Error(`scene ${i} not contiguous`);prev=s.end});
 const total=prev;fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
 await pg.goto('file://'+path.resolve(__dirname,'../template/scene.html'));
 if(!await pg.evaluate(c=>window.setup(c),sb))throw new Error('Fonts or logo failed to load');
 const N=Math.round(total*fps);let i=0;
 for(let f=0;f<N;f++){const t=f/fps;while(i<sb.scenes.length-1&&t>=sb.scenes[i].end)i++;
  await pg.evaluate(([i,t])=>window.renderAt(i,t),[i,t]);
  await pg.screenshot({path:path.join(out,`f${String(f).padStart(6,'0')}.png`)});}
 await b.close();console.log('frames',N,'sec',total);
})();
