import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=await import('playwright').catch(()=>import('/opt/node-tools/node_modules/playwright/index.mjs'));
const s=JSON.parse(readFileSync(process.argv[2],'utf8'));
if(s.portrait_verified!==true)throw Error('Approved portrait must be verified');
const here=dirname(fileURLToPath(import.meta.url));
const photo=pathToFileURL(resolve(here,'../agentic-ai/radar-card/author.jpg')).href;
const logo=pathToFileURL(resolve(here,'../../assets/images/file_0000000047188210ac6952e999d2eda7.png')).href;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if(!/^[a-z0-9-]+$/.test(s.slug))throw Error('Invalid slug');
mkdirSync(s.out_dir,{recursive:true});
const b=await chromium.launch({headless:true});
try{for(const l of ['ar','en']){const t=s[l];if(!t?.q||!t?.sub||!t?.name)throw Error('Missing copy');
const f=resolve(s.out_dir,s.slug+'-'+l+'.html');
writeFileSync(f,`<!doctype html><html lang="${l}" dir="${l==='ar'?'rtl':'ltr'}"><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#102b45;color:white;font-family:"Noto Sans Arabic","Tajawal",Arial,sans-serif;display:flex;overflow:hidden;border-bottom:12px solid #c9a24a}.copy{width:800px;padding:42px 48px;display:flex;flex-direction:column;justify-content:space-between}.brand{color:#e8c979;font-size:26px;font-weight:bold;display:flex;align-items:center;gap:20px}.brand img{width:90px;height:64px;object-fit:contain;background:white;border-radius:8px;padding:5px}h1{font-size:58px;line-height:1.24;margin:18px 0}p{font-size:30px;line-height:1.5;margin:0;color:#e6edf4}.who{font-size:23px;color:#e8c979}.portrait{width:400px;height:618px;object-fit:cover;object-position:center 35%}</style><body><section class="copy"><div class="brand"><img src="${logo}">${esc(t.eyebrow)}</div><div><h1>${esc(t.q)}</h1><p>${esc(t.sub)}</p></div><div class="who">${esc(t.name)} · <span dir="ltr">tamayuz10x.com</span></div></section><img class="portrait" src="${photo}"></body></html>`);
const p=await b.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});await p.goto(pathToFileURL(f).href);await p.evaluate(()=>document.fonts.ready);const ok=await p.evaluate(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0)&&document.querySelector('.copy').scrollHeight<=618&&document.querySelector('h1').scrollWidth<=704);if(!ok)throw Error('Asset or layout check failed '+l);await p.screenshot({path:resolve(s.out_dir,s.slug+'-'+l+'.png')});await p.close();}}finally{await b.close();}
