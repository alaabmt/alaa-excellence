// node thumb.js outDir  — يصنع غلاف الحلقة (نسخة: رسالة الدعاء واللعن) (عمودي 1080x1920 وأفقي 1280x720)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const A=p=>'file://'+path.resolve(__dirname,'..',p);
const css=`@font-face{font-family:NSA;src:url("${A('fonts/NotoSansArabic-VF.ttf')}");font-weight:100 900}
*{box-sizing:border-box;margin:0}body{font-family:NSA;color:#fbfbf8;direction:rtl}
.s{position:relative;overflow:hidden;background:linear-gradient(180deg,#0a1b34,#0e2948)}
.plate{position:absolute;background:#fbf6ec;border:2px solid #b18a45;border-radius:15px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.plate img{width:92%}
.gold{color:#f1d597}.soft{color:#d9ebff}
.cover{position:absolute;border:5px solid #b18a45;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.por{position:absolute;border-radius:50%;border:6px solid #b18a45;object-fit:cover;object-position:50% 14%}
.tag{position:absolute;background:#54323e;border:3px solid #f4aba2;color:#f4aba2;border-radius:24px;font-weight:800;text-align:center}`;
const V=`<div class=s style="width:1080px;height:1920px">
<div class=plate style="left:102px;top:150px;width:153px;height:109px"><img src="${A('assets/tamayuz-logo.png')}"></div>
<div style="position:absolute;left:344px;top:170px;width:574px;text-align:right;font-size:46px;font-weight:700">من أدب الكاتب</div>
<div style="position:absolute;left:102px;top:278px;width:816px;height:2px;background:#4c637a"></div>
<div style="position:absolute;left:102px;top:277px;width:174px;height:5px;background:#f1d597"></div>
<div style="position:absolute;left:90px;top:330px;width:900px;text-align:center;font-size:120px;font-weight:800;line-height:1.3">رسالةٌ تبدأ<br>بالدعاء<br><span class=gold>ثم تلعن!</span></div>
<img class=cover src="${A('assets/adab-al-katib-cover-trimmed.jpg')}" style="left:340px;top:860px;width:400px">
<div class=tag style="left:200px;top:1470px;width:680px;padding:18px 20px;font-size:58px;line-height:1.3">«فَلَعَنَكَ اللهُ وَأَخْزاكَ»<div style="font-size:38px;font-weight:600;margin-top:0;line-height:1.3">بعد «أكرمك الله وأبقاك»؟</div></div>
<img class=por src="${A('assets/dr-alaa-portrait.png')}" style="left:798px;top:1700px;width:120px;height:120px">
<div style="position:absolute;left:102px;width:672px;text-align:right;top:1715px;font-size:42px;font-weight:700">د. علاء محمد أحمد</div>
<div style="position:absolute;left:102px;width:672px;text-align:right;top:1772px;font-size:32px;direction:ltr" class=soft>tamayuz10x.com</div></div>`;
const H=`<div class=s style="width:1280px;height:720px;background:linear-gradient(90deg,#0a1b34,#0e2948)">
<div class=plate style="left:500px;top:36px;width:150px;height:106px"><img src="${A('assets/tamayuz-logo.png')}"></div>
<div style="position:absolute;left:760px;top:58px;width:460px;text-align:right;font-size:40px;font-weight:700" class=soft>من أدب الكاتب</div>
<img class=cover src="${A('assets/adab-al-katib-cover-trimmed.jpg')}" style="left:70px;top:70px;width:400px">
<div style="position:absolute;left:500px;top:150px;width:720px;text-align:right;font-size:70px;font-weight:800;line-height:1.28">رسالةٌ تبدأ<br>بالدعاء<br><span class=gold>ثم تلعن!</span></div>
<div class=tag style="left:520px;top:480px;width:620px;padding:12px;font-size:46px;line-height:1.3">«فَلَعَنَكَ اللهُ وَأَخْزاكَ»<div style="font-size:30px;font-weight:600;line-height:1.2">بعد «أكرمك الله وأبقاك»؟</div></div>
<img class=por src="${A('assets/dr-alaa-portrait.png')}" style="left:1128px;top:612px;width:92px;height:92px">
<div style="position:absolute;left:788px;top:636px;width:320px;text-align:right;font-size:34px;font-weight:700">د. علاء محمد أحمد</div></div>`;
(async()=>{const out=process.argv[2];fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
for(const [n,h,w,hh] of [['thumb-vertical-1080x1920.png',V,1080,1920],['thumb-wide-1280x720.png',H,1280,720]]){
 const pg=await b.newPage({viewport:{width:w,height:hh}});const f=path.resolve(__dirname,'_t.html');fs.writeFileSync(f,`<meta charset=utf-8><style>${css}</style>${h}`);await pg.goto('file://'+f);await pg.waitForTimeout(500);
 await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:path.join(out,n)});}
fs.unlinkSync(path.resolve(__dirname,'_t.html'));await b.close()})();
