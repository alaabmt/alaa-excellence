import json,re,sys,base64
W=json.load(open('words21_main.json'))
off=float(sys.argv[3])
cta=[("For",0.24,0.4),("more",0.48,0.72),("information,",0.8,1.96),("read",2.24,2.48),("my",2.56,2.72),("book.",2.8,3.24),("Mastering",4.28,4.64),("Case",4.8,5.04),("Mix",5.12,5.36),("Index.",5.44,6.24)]
W+=[[w,s+off,e+off] for w,s,e in cta]
SP=1.265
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
t_note,i=T(['patient','stable'])
t_does,i=T(['does','it','explain'],i);t_notr,i=T(['not','really'],i)
t_every,i=T(['every','daily'],i);t_q1,i=T(['what','is','happening'],i);t_q2,i=T(['how','is','the','patient'],i);t_q3,i=T(['and','what','clinical'],i)
t_ex,i=T(['example'],i);t_seps,i=T(['sepsis'],i);t_lac,i=T(['lactate'],i);t_tach,i=T(['tachycardic'],i);t_fev,i=T(['no','fever'],i);t_circ,i=T(['circulation'],i);t_need,i=T(['still','needs'],i)
t_mn,i=T(['medical','necessity'],i);t_rules,i=T(['the','rules','differ'],i);t_role,i=T(['physicians'],i);t_doc,i=T(['document'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25
# scene 1
el('s1a','lab','A NOTE YOU HAVE READ MANY TIMES',0.4,t_does-G,330,rise=10)
el('s1b','card','"Patient stable.<br>Continue same management."',t_note-0.3,t_every-G,400)
el('s1c','stamp','SAYS ALMOST NOTHING',t_notr,t_every-G,760,left=140,w=800,extra='transform:rotate(-3deg);font-size:50px;border-color:#e0566a;color:#ff8d9b;background:#2a1520')
# scene 2
el('s2h','lab','EVERY DAILY NOTE ANSWERS THREE QUESTIONS',t_every,t_ex-G,320,rise=10)
el('s2a','card','<span class=lab2>1</span>What is happening today?',t_q1,t_ex-G,400)
el('s2b','card','<span class=lab2>2</span>How is the patient responding to treatment?',t_q2,t_ex-G,590)
el('s2c','card','<span class=lab2>3</span>What clinical needs still require this level of care?',t_q3,t_ex-G,840)
# scene 3
el('s3h','lab','EXAMPLE FROM THE BOOK',t_ex,t_mn-G,300,rise=10)
el('s3a','chip g3','Sepsis improving',t_seps,t_mn-G,370,w=920)
el('s3b','chip g3','Lactate down: 4.1 → 2.3',t_lac,t_mn-G,470,w=920)
el('s3c','chip g3','Fast heart rate (tachycardic): 104',t_tach,t_mn-G,570,w=920)
el('s3d','chip g3','No fever for 18 hours',t_fev,t_mn-G,670,w=920)
el('s3e','chip g3','Circulation stable, off blood-pressure drugs',t_circ,t_mn-G,770,w=920)
el('s3f','chip g3 gold2','Still needs: IV antibiotics · close monitoring · risk of rapid deterioration',t_need,t_mn-G,870,w=920)
# scene 4
el('s4a','lab','MEDICAL NECESSITY',t_mn,t_doc-G,340,rise=10)
el('s4b','card','The reason hospital care is still needed',t_mn+0.4,t_doc-G,410)
el('s4c','chip','Rules differ by payer and country',t_rules,t_doc-G,620,w=920)
el('cl','card gold close','Document the real clinical needs. Not a reimbursement script.',t_doc,t_cta-0.3,420,rise=24)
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
tpl=open('engine21.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine21_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine21_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine21_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
