import json,re,sys,base64
W=json.load(open('words30_main.json'))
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

t_num,i=T(['the','number','on','the','dashboard']);t_idea,i=T(['the','idea','that','closes'],i);t_every,i=T(['every','cmi','value'],i);t_real,i=T(['clinical','reality'],i);t_reas,i=T(['clinical','reasoning'],i);t_doc,i=T(['documentation'],i);t_cdi,i=T(['cdi','clarification'],i)
t_cod,i=T(['coding'],i);t_cls,i=T(['classification'],i);t_dat,i=T(['data'],i);t_cm,i=T(['and','then','cmi'],i);t_hi,i=T(['a','higher','cmi'],i);t_lo,i=T(['a','lower','cmi'],i);t_ri,i=T(['cmi','should','rise'],i);t_fa,i=T(['it','should','fall'],i);t_so,i=T(['sometimes'],i)
t_obj,i=T(['the','objective','is','not'],i);t_mot,i=T(['clinical','truth','first'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25

el('s1a','card','The number on the dashboard began at the bedside.',t_num,t_every-G,400)
el('s1b','chip','The idea that closes the book',t_idea,t_every-G,640,w=920)
el('s2h','lab','THE JOURNEY OF EVERY CMI VALUE',t_every,t_hi-G,290,rise=10)
for k,(nm,tt) in enumerate([('Clinical reality',t_real),('Clinical reasoning',t_reas),('Documentation',t_doc),('CDI clarification',t_cdi),('Coding',t_cod),('Classification',t_cls),('Data',t_dat)]):
    el('j%d'%k,'chip g3',nm,tt,t_hi-G,350+k*80,w=920,extra='font-size:30px;padding:8px 30px')
el('j7','chip g3 gold2','CMI',t_cm,t_hi-G,350+7*80,w=920,extra='font-size:30px;padding:8px 30px')
el('s3a','chip g3','A higher CMI is not automatically better',t_hi,t_obj-G,350,w=920)
el('s3b','chip g3','A lower CMI is not automatically worse',t_lo,t_obj-G,450,w=920)
el('s3c','chip g3','Rises: patients truly more complex, or hidden complexity accurately documented',t_ri,t_obj-G,550,w=920)
el('s3d','chip g3','Falls: patients less complex',t_fa,t_obj-G,700,w=920)
el('s3e','chip g3','Sometimes: stays exactly where it is',t_so,t_obj-G,800,w=920)
el('s4a','card gold close2','The objective is not movement.<br>The objective is truthful representation.',t_obj,t_cta-0.3,380)
el('s4b','bt','Clinical truth first.<br><em>Classification follows.</em>',t_mot,t_cta-0.3,720,rise=14)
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
tpl=open('engine30.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine30_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine30_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine30_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
