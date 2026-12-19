// node render2.js cfg.json scenes.js outDir [fps] [t1,t2,...]  — محرّك المشاهد الجديد (توقيت مطلق)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [cfgP,scP,out,fpsA,only]=process.argv.slice(2);const fps=+fpsA||30;
 const cfg=JSON.parse(fs.readFileSync(cfgP,'utf8'));const base=path.dirname(path.resolve(cfgP));const U=p=>'file://'+path.resolve(base,p);
 cfg.logo=U(cfg.logo);cfg.cover=U(cfg.cover);cfg.portrait=U(cfg.portrait);for(const k in cfg.assets)cfg.assets[k]=U(cfg.assets[k]);
 fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
 pg.on('pageerror',e=>console.log('PAGEERR',e.message));
 await pg.goto('file://'+path.resolve(__dirname,'../template/scene2.html'));
 if(!await pg.evaluate(c=>window.setup(c),cfg))throw new Error('fonts/logo');
 await pg.addScriptTag({content:fs.readFileSync(scP,'utf8').replace(/^const G=/,'var G=').replace(/\nlet CFG_=null;/,'\nvar CFG_=null;').replace(/^const who=/m,'var who=').replace(/\nconst words=/,'\nvar words=')});
 const total=cfg.total;const times=only?only.split(',').map(Number):[...Array(Math.round(total*fps)).keys()].map(f=>f/fps);
 let n=0;for(const t of times){await pg.evaluate(t=>window.renderAt(t),t);await pg.screenshot({path:path.join(out,only?`t${t}.png`:`f${String(n).padStart(6,'0')}.png`)});n++}
 await b.close();console.log('frames',n)})();
