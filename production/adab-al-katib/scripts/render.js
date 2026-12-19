// الاستخدام: node render.js storyboard.json outDir [fps]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{
  const [sbPath,out,fpsArg]=process.argv.slice(2);const fps=+fpsArg||30;
  const sb=JSON.parse(fs.readFileSync(sbPath,'utf8'));
  let acc=0;sb.offsets=sb.scenes.map(s=>{const o=acc;acc+=s.dur;return o});sb.total=acc;
  if(sb.logo)sb.logo='file://'+path.resolve(path.dirname(path.resolve(sbPath)),sb.logo);
  fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1920,height:1080}});
  await pg.goto('file://'+path.resolve(__dirname,'../template/scene.html'));
  const ok=await pg.evaluate(c=>window.setup(c),sb);
  if(!ok)throw new Error('Noto Sans Arabic did not load');
  let n=0;
  for(let i=0;i<sb.scenes.length;i++){const frames=Math.round(sb.scenes[i].dur*fps);
    for(let f=0;f<frames;f++){await pg.evaluate(([i,t])=>window.renderAt(i,t),[i,f/fps]);
      await pg.screenshot({path:path.join(out,`f${String(n++).padStart(6,'0')}.png`)});}}
  await b.close();console.log('frames',n,'total sec',sb.total);
})();
