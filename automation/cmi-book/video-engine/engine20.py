import json,re,sys,base64
W=json.load(open('words20_main.json'))
off=66.55
cta=[("For",0.24,0.4),("more",0.48,0.72),("information,",0.8,1.96),("read",2.24,2.48),("my",2.56,2.72),("book.",2.8,3.24),("Mastering",4.28,4.64),("Case",4.8,5.04),("Mix",5.12,5.36),("Index.",5.44,6.24)]
W+=[[w,s+off,e+off] for w,s,e in cta]
SP=1.15
W=[[w,round(s/SP,3),round(e/SP,3)] for w,s,e in W]
norm=lambda s:re.sub(r"[^a-z0-9\-]","",s.lower())
N=[norm(w[0]) for w in W]
def find(seq,after=0):
    seq=[norm(x) for x in seq]
    for i in range(after,len(N)-len(seq)+1):
        if N[i:i+len(seq)]==seq:return i
    raise SystemExit(f"cue not found {seq} after {after}")
def T(seq,after=0,off=0):
    i=find(seq,after);return W[i+off][1],i
els=[];C={}
def el(id,cls,html,t_in,t_out,top,left=80,w=None,rise=18,extra=''):
    els.append(dict(id=id,cls=cls,html=html,t_in=t_in,t_out=t_out,top=top,left=left,w=w,rise=rise,extra=extra))
# cues
t_q,i=T(['question']);t_isevery,i=T(['is','every'],i)
t_prob,i=T(['problem'],i);t_comp,i=T(['complication'],i);t_not,i=T(['not','always'],i)
t_every,i=T(['every','record'],i);t_first,i=T(['comorbidities'],i);t_diab,i=T(['diabetes'],i);t_ckd,i=T(['chronic'],i);t_hf,i=T(['heart','failure'],i)
t_second,i=T(['second'],i);t_tell,i=T(['tell','them','apart'],i);t_trap,i=T(['trap'],i)
t_cond,i=T(['a','condition'],i);t_notauto,i=T(['automatically'],i);t_compl2,i=T(['complication'],i)
t_use,i=T(['use','that','word'],i);t_dp,i=T(['disease','progression'],i);t_proc,i=T(['procedure'],i);t_tr,i=T(['treatment'],i)
t_why,i=T(['why','does','it','matter'],i);t_qi,i=T(['quality','indicators'],i);t_sr,i=T(['safety','reviews'],i);t_ml,i=T(['medical-legal'],i)
t_wrong,i=T(['use','it','wrongly'],i);t_avoid,i=T(['avoid','it'],i);t_acc,i=T(['accuracy'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25
# scene 1
el('s1a','lab','A QUESTION I HEAR A LOT',0.6,t_isevery-G,420,rise=10)
el('s1b','card','A new problem appears<br>in hospital.',t_isevery,t_not-G+0.9,330)
el('s1c','big','<span>Complication?</span>',t_comp,t_every-G,560,extra='text-align:center;width:920px')
el('s1d','stamp','NOT ALWAYS',t_not,t_every-G,800,left=200,w=680,extra='transform:rotate(-3deg)')
# scene 2
el('s2h','lab','TWO KINDS OF CONDITIONS',t_every,t_trap-G,300,rise=10)
el('s2a','box g','<small>BROUGHT WITH THEM</small>Comorbidities',t_first,t_trap-G,370,left=80,w=440)
el('s2b','chip g','Diabetes',t_diab,t_trap-G,590,left=80,w=440)
el('s2c','chip g','Chronic kidney disease',t_ckd,t_trap-G,680,left=80,w=440)
el('s2d','chip g','Heart failure',t_hf,t_trap-G,770,left=80,w=440)
el('s2e','box a','<small>APPEARED DURING THE STAY</small>Hospital-course events',t_second,t_trap-G,370,left=560,w=440)
el('s2f','note','The reader must be able to tell them apart.',t_tell,t_trap-G,900,w=920,extra='text-align:center')
# scene 3
el('s3a','lab r','THE TRAP',t_trap,t_use-G,320,rise=10)
el('s3b','card','Appeared after admission',t_cond,t_use-G,400)
el('s3c','big','≠',t_notauto,t_use-G,540,extra='text-align:center;width:920px;font-size:120px')
el('s3d','card r','Complication',t_compl2,t_use-G,700)
# scene 4
el('s4h','lab','USE THE WORD ONLY WITH A CLINICAL LINK TO',t_use,t_why-G,340,rise=10)
el('s4a','chip','Disease progression',t_dp,t_why-G,430,w=920)
el('s4b','chip','A procedure',t_proc,t_why-G,560,w=920)
el('s4c','chip','A treatment',t_tr,t_why-G,690,w=920)
# scene 5
el('s5h','lab','WHY IT MATTERS',t_why,t_wrong-G,340,rise=10)
el('s5a','chip','Quality indicators',t_qi,t_wrong-G,430,w=920)
el('s5b','chip','Safety reviews',t_sr,t_wrong-G,560,w=920)
el('s5c','chip','Medical-legal judgement',t_ml,t_wrong-G,690,w=920)
# scene 6
el('s6a','card r','<span class=lab2>USED WRONGLY</span>Hurts the team',t_wrong,t_acc-G,400)
el('s6b','card g2','<span class=lab2>AVOIDED WHEN TRUE</span>Hurts transparency',t_avoid,t_acc-G,640)
# close
el('cl','card gold close','Accuracy works in both directions.',t_acc,t_cta-0.3,430,rise=24)
# CTA
els.append(dict(id='bk',cls='bkimg',html='',t_in=t_cta,t_out=999,top=190,left=340,w=None,rise=24,extra=''))
el('bt','bt','Mastering <em>Case Mix Index</em>',t_title,999,830,rise=14)
el('bs','bs','A Practical Guide for Healthcare Professionals',t_title+0.3,999,905,rise=10)
END=W[-1][2]
chunks=[];cur=[]
for k,(t,s,e) in enumerate(W):
    cur.append(k)
    if re.search(r'[.?:]$',t) or (t.endswith(',') and len(cur)>=3) or len(cur)>=6: chunks.append(cur);cur=[]
if cur:chunks.append(cur)
caps=[]
for ci,c in enumerate(chunks):
    s=W[c[0]][1]-0.05;e=(W[chunks[ci+1][0]][1]-0.05) if ci+1<len(chunks) else W[c[-1]][2]+0.6
    e=min(e,W[c[-1]][2]+0.9)
    caps.append({"s":s,"e":e,"w":[[W[k][0],W[k][1],W[k][2]] for k in c]})
av=base64.b64encode(open('avatar.png','rb').read()).decode();bk=base64.b64encode(open('book_s.jpg','rb').read()).decode()
tpl=open('engine20.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine20_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine20_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine20_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
