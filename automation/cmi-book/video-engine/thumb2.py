import base64,subprocess,os
ph=base64.b64encode(open('photos/author2.jpg','rb').read()).decode()
cv=base64.b64encode(open('photos/book_cover.jpg','rb').read()).decode()
def make(out,line1,line2,kick,day,fs=112,kt=1555):
    h=f"""<!doctype html><meta charset=utf-8><style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800;900&display=block');
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1920px;background:#0e1830;font-family:Inter,Arial,sans-serif;color:#fff;position:relative;overflow:hidden}}
.ph{{position:absolute;left:0;top:0;width:1080px;height:1360px;background:url(data:image/jpeg;base64,{ph}) 50% 4%/1080px auto no-repeat}}
.top{{position:absolute;left:0;right:0;top:0;height:230px;background:linear-gradient(180deg,rgba(14,24,48,.92),rgba(14,24,48,0))}}
.bot{{position:absolute;left:0;right:0;top:880px;height:560px;background:linear-gradient(180deg,rgba(14,24,48,0),#0e1830 78%)}}
.brand{{position:absolute;left:64px;top:60px;font-weight:800;letter-spacing:.2em;font-size:24px}}.brand b{{color:#d4af5a}}
.play{{position:absolute;right:64px;top:48px;background:rgba(10,18,38,.85);border:2px solid #d4af5a;font-weight:800;font-size:24px;padding:12px 24px;border-radius:40px;letter-spacing:.08em}}
.badge{{position:absolute;left:64px;top:1180px;background:#d4af5a;color:#0e1830;font-weight:900;font-size:34px;padding:10px 24px;border-radius:10px;letter-spacing:.06em}}
.h{{position:absolute;left:64px;top:1262px;font-weight:900;font-size:{fs}px;line-height:1.02;letter-spacing:-.01em}}.h em{{color:#d4af5a;font-style:normal}}
.k{{position:absolute;left:64px;top:{kt}px;width:640px;font-size:36px;font-weight:600;color:#e6eaf4;line-height:1.3}}
.name{{position:absolute;left:64px;bottom:70px;font-weight:800;font-size:32px}}.name small{{display:block;font-weight:500;font-size:24px;color:#d4af5a;margin-top:6px}}
.cv{{position:absolute;right:64px;bottom:60px;width:230px;box-shadow:0 14px 44px rgba(0,0,0,.65),0 0 0 2px rgba(212,175,90,.6);border-radius:4px}}
</style><div class=ph></div><div class=top></div><div class=bot></div>
<div class=brand>MASTERING <b>CASE MIX</b> INDEX</div><div class=play>▶ 1-MIN VIDEO</div>
<div class=badge>{day}</div><div class=h>{line1}<br><em>{line2}</em></div><div class=k>{kick}</div>
<div class=name>Dr. Alaa Mohammad Ahmed<small>Author · Mastering Case Mix Index</small></div><img class=cv src='data:image/jpeg;base64,{cv}'>"""
    open('thumb2_tmp.html','w').write(h)
    open('thumb2_tmp.js','w').write(f"const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1920}}}});await p.goto('file://'+process.cwd()+'/thumb2_tmp.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);await p.screenshot({{path:'{out}'}});await b.close();}})();")
    subprocess.run(['node','thumb2_tmp.js'],check=True,env={**os.environ,'NODE_PATH':subprocess.check_output(['npm','root','-g']).decode().strip()})
if __name__=='__main__':
    make('Day20_thumb_9x16.png','Not every<br>new problem','is a complication','Comorbidities vs. hospital-course events, explained.','INSIGHT 20 · LETTER S',fs=86,kt=1575)
    make('Day21_thumb_9x16.png','This note says','almost nothing','What every daily progress note must answer.','INSIGHT 21 · LETTER I',fs=96,kt=1510)
    make('Day22_thumb_9x16.png','Close every','thread you opened','Diagnostic certainty at discharge, explained.','INSIGHT 22 · LETTER B',fs=96,kt=1510)
    make('Day23_thumb_9x16.png','Diagnoses change','Show the evidence','Link terminology across the stay, explained.','INSIGHT 23 · LETTER L',fs=92,kt=1510)
    make('Day24_thumb_9x16.png','The final story','of the stay','The discharge summary closes the loop, explained.','INSIGHT 24 · LETTER E',fs=92,kt=1510)
    make('Day25_thumb_9x16.png','One pillar','cannot carry both','Why documentation programmes fail, explained.','INSIGHT 25 · TWO PILLARS',fs=88,kt=1510)
    make('Day26_thumb_9x16.png','Most fail at','step one','The leadership staircase, explained.','INSIGHT 26 · LEADERSHIP',fs=96,kt=1510)
    make('Day27_thumb_9x16.png','More education?','Not always.','Find the real barrier first: COM-B, explained.','INSIGHT 27 · COM-B',fs=92,kt=1510)
    make('Day28_thumb_9x16.png','CMI is a signal,','not a target','Read a CMI change before you act, explained.','INSIGHT 28 · CMI SIGNAL',fs=92,kt=1510)
    make('Day29_thumb_9x16.png','A dashboard that','helps, not hurts','Three layers, 27 KPIs, one rule, explained.','INSIGHT 29 · DASHBOARD',fs=92,kt=1510)
    make('Day30_thumb_9x16.png','It began','at the bedside','The idea that closes the book.','INSIGHT 30 · THE CLOSING IDEA',fs=96,kt=1510)
