// node shoot.js sheet t1,t2,.. cols w | node shoot.js full FPS K NP
const {chromium}=require('playwright'),fs=require('fs'),d=process.cwd();(async()=>{const [,,m,a,b,c]=process.argv,br=await chromium.launch(),g=await br.newPage({viewport:{width:1080,height:1920}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+d+'/index.html');await g.evaluate(()=>init());
if(m=='sheet'){fs.mkdirSync('st',{recursive:true});for(const f of fs.readdirSync('st'))fs.unlinkSync('st/'+f);let i=0;for(const t of a.split(',')){await g.evaluate(t=>render(t),+t);await g.screenshot({path:`st/${String(i++).padStart(3,'0')}.png`})}}
else{fs.mkdirSync('fr',{recursive:true});const N=Math.round(116.484*a);const R=(process.argv[6]||'0-9999').split(',').map(r=>r.split('-').map(x=>x*a));for(let i=+b;i<N;i+=+c){if(!R.some(([p,q])=>i>=p&&i<=q))continue;await g.evaluate(t=>render(t),i/a);await g.screenshot({path:`fr/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:96})}}
await br.close()})()
