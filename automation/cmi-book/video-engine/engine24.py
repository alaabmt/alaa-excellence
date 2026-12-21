import json,re,sys,base64
W=json.load(open('words24_main.json'))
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

t_home,i=T(['patient','is','going','home']);t_who,i=T(['who','tells'],i);t_final,i=T(['final','story'],i);t_hand,i=T(['handoff'],i);t_five,i=T(['reconciles','five'],i)
t_main,i=T(['the','main','diagnosis'],i);t_sig,i=T(['significant'],i);t_imp,i=T(['important','problems'],i);t_excl,i=T(['meaningful','exclusions'],i);t_unres,i=T(['unresolved'],i)
t_notlist,i=T(['not','a','list'],i);t_clear,i=T(['a','clear','clinical'],i);t_loop,i=T(['closes','the','defensible'],i);t_every,i=T(['everything'],i);t_comp,i=T(['completes'],i);t_which,i=T(['which','letter'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25

el('s1a','card','Who tells the next doctor what really happened?',t_who,t_five-G,380)
el('s1b','card gold close2','The discharge summary: the final story of the stay',t_final,t_five-G,590)
el('s1c','chip g3','The handoff to the next doctor<br><small2>(family physician · clinic · next admission team)</small2>',t_hand,t_five-G,780,w=920)
el('s2h','lab','IT RECONCILES FIVE THINGS',t_five,t_notlist-G,290,rise=10)
el('s2a','chip g3','Main diagnosis that drove the admission',t_main,t_notlist-G,350,w=920)
el('s2b','chip g3','Significant secondary conditions',t_sig,t_notlist-G,445,w=920)
el('s2c','chip g3','Important problems that resolved',t_imp,t_notlist-G,540,w=920)
el('s2d','chip g3','Meaningful exclusions<br><small2>(what was ruled out)</small2>',t_excl,t_notlist-G,635,w=920)
el('s2e','chip g3','Unresolved issues and follow-up needs',t_unres,t_notlist-G,765,w=920)
el('s2f','note','Reconcile = bring them together and check they agree.',t_five,t_notlist-G,890,w=920,extra='text-align:center;font-size:30px')
el('s3a','stamp','NOT A LIST OF EVERY CODE',t_notlist,t_loop-G,420,left=140,w=800,extra='transform:rotate(-3deg);font-size:46px;border-color:#e0566a;color:#ff8d9b;background:#2a1520')
el('s3b','card gold close2','A clear clinical handoff.',t_clear,t_loop-G,640)
el('s4a','chip','Closes the DEFENSIBLE loop',t_loop,t_which-G,400,w=920)
el('s4b','card','Everything defined, supported, specified and linked comes together in one picture.',t_every,t_which-G,560)
el('s4c','chip g3','The ten letters are complete',t_comp,t_which-G,830,w=920)
el('cl','card gold close','Which letter is the hardest in your team?',t_which,t_cta-0.3,430,rise=24)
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
tpl=open('engine24.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine24_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine24_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine24_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
