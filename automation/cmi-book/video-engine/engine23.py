import json,re,sys,base64
W=json.load(open('words23_main.json'))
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
t_one,i=T(['look','at','one'])
t_d1,i=T(['day','one'],i);t_d3,i=T(['day','three'],i);t_dis,i=T(['discharge','summary'],i);t_bet,i=T(['between'],i)
t_good,i=T(['a','good','record'],i);t_exp,i=T(['diagnoses','are','expected'],i);t_tr,i=T(['traceability'],i);t_when,i=T(['when','the','diagnosis'],i)
t_why,i=T(['why','does','it','matter'],i);t_contra,i=T(['contradict'],i);t_clin,i=T(['next','clinician'],i);t_cod,i=T(['coder'],i);t_aud,i=T(['auditor'],i);t_chg,i=T(['changing','a','diagnosis'],i);t_jump,i=T(['unexplained'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25
# scene 1
el('s1a','lab','ONE PATIENT, THREE NOTES',t_one,t_good-G,300,rise=10)
el('s1b','chip g3','<b>Day 1:</b> chest pain, likely ACS<br><small2>(acute coronary syndrome: a heart problem)</small2>',t_d1,t_good-G,370,w=920)
el('s1c','chip g3','<b>Day 3:</b> musculoskeletal chest pain<br><small2>(pain from muscles or bones)</small2>',t_d3,t_good-G,540,w=920)
el('s1d','chip g3','<b>Discharge:</b> chest pain',t_dis,t_good-G,710,w=920)
el('s1e','stamp','WHAT CHANGED?',t_bet-0.3,t_good-G,850,left=200,w=680,extra='transform:rotate(-3deg);font-size:54px;border-color:#e0566a;color:#ff8d9b;background:#2a1520')
# scene 2
el('s2h','lab','DIAGNOSES ARE EXPECTED TO CHANGE',t_good,t_why-G,320,rise=10)
el('s2a','card','A good record does not repeat the same words forever.',t_good,t_why-G,380)
el('s2b','card gold close2','Traceability: you can follow the reasoning.',t_tr,t_why-G,570)
el('s2c','card','When it changes, the record<br>shows the new evidence',t_when,t_why-G,780)
# scene 3
el('s3h','lab','WHY IT MATTERS',t_why,t_chg-G,340,rise=10)
el('s3a','chip','The notes contradict each other',t_contra-0.3,t_chg-G,430,w=920,extra='font-size:40px')
el('s3b','chip','The next clinician is confused',t_clin-0.3,t_chg-G,560,w=920,extra='font-size:40px')
el('s3c','chip','The coder is confused',t_cod-0.3,t_chg-G,690,w=920,extra='font-size:40px')
el('s3d','chip','The auditor<br><small2>(the person who reviews the record)</small2>',t_aud-0.3,t_chg-G,820,w=920,extra='font-size:40px')
el('cl','card gold close','Changing a diagnosis is fine. An unexplained jump is the problem.',t_chg,t_cta-0.3,420,rise=24)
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
tpl=open('engine23.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine23_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine23_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine23_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
