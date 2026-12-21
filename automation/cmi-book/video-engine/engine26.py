import json,re,sys,base64
W=json.load(open('words26_main.json'))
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

t_most,i=T(['most','documentation','programmes']);t_five,i=T(['five','steps'],i);t_s1,i=T(['step','one'],i);t_s2,i=T(['step','two'],i);t_s3,i=T(['step','three'],i);t_s4,i=T(['step','four'],i);t_s5,i=T(['step','five'],i)
t_fail,i=T(['the','most','common','failure'],i);t_ann,i=T(['announced'],i);t_fin,i=T(['financial','order'],i);t_bet,i=T(['a','better','message'],i);t_words,i=T(['words','from','leadership'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25

el('s1a','card','Most programmes fail at the very first step.',t_most,t_s1-G,420)
el('s1b','chip','Here are the five steps',t_five,t_s1-G,640,w=920)
el('s2h','lab','THE LEADERSHIP STAIRCASE',t_s1,t_fail-G,300,rise=10)
el('s2a','chip g3','1 · ALIGN: purpose before target',t_s1,t_fail-G,370,w=920,extra='font-size:32px')
el('s2b','chip g3','2 · STRUCTURE: two pillars + governance',t_s2,t_fail-G,475,left=130,w=870,extra='font-size:32px')
el('s2c','chip g3','3 · ENGAGE: behaviour, champions, residents',t_s3,t_fail-G,580,left=180,w=820,extra='font-size:32px')
el('s2d','chip g3','4 · ENABLE: fix the workflow',t_s4,t_fail-G,685,left=230,w=770,extra='font-size:32px')
el('s2e','chip g3','5 · SUSTAIN: survives when people rotate',t_s5,t_fail-G,790,left=280,w=720,extra='font-size:32px')
el('s3h','lab r','THE MOST COMMON FAILURE: STEP 1',t_fail,t_bet-G,330,rise=10)
el('s3a','card r','Announced as a CMI or revenue project',t_ann-0.4,t_bet-G,400)
el('s3b','card r','Clinicians feel it as a financial order',t_fin,t_bet-G,610)
el('s4a','card gold close2','"Accuracy, not a predetermined CMI number, is the target."',t_bet+0.4,t_cta-0.3,400)
el('cl','card','Words from leadership set the tone for everything after.',t_words,t_cta-0.3,720)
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
tpl=open('engine26.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine26_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine26_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine26_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
