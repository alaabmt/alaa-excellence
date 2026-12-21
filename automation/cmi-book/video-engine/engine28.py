import json,re,sys,base64
W=json.load(open('words28_main.json'))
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

t_cmi,i=T(['your','case','mix','index']);t_succ,i=T(['documentation','success'],i);t_maybe,i=T(['maybe','not'],i);t_ch7,i=T(['chapter','seven'],i)
t_one,i=T(['one','a','true'],i);t_two,i=T(['two','a','change','in','measurement'],i);t_three,i=T(['three','a','change','in','documentation'],i);t_seq,i=T(['simple','sequence'],i)
t_sg,i=T(['signal'],i);t_st,i=T(['stratify'],i);t_va,i=T(['validate'],i);t_ac,i=T(['act'],i);t_ex,i=T(['in','the','books','example'],i);t_never,i=T(['never','diagnose'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25

el('s1a','big','CMI ↑',t_cmi,t_ch7-G,340,extra='text-align:center;width:920px;font-size:130px')
el('s1b','card','Documentation success?',t_succ,t_ch7-G,540)
el('s1c','stamp','MAYBE NOT',t_maybe,t_ch7-G,740,left=240,w=600,extra='transform:rotate(-3deg);font-size:46px;border-color:#e0566a;color:#ff8d9b;background:#2a1520')
el('s2h','lab','THREE COMMON SOURCES OF A CMI CHANGE',t_ch7,t_seq-G,290,rise=10)
el('s2a','chip g3','1 · True change in the patients<br><small2>seasons · referral patterns · new services · surgical volume</small2>',t_one,t_seq-G,350,w=920)
el('s2b','chip g3','2 · Change in measurement<br><small2>new grouper version (software that sorts patients into groups) · weight table · attribution rule</small2>',t_two,t_seq-G,540,w=920)
el('s2c','chip g3','3 · Change in documentation or coding process',t_three,t_seq-G,780,w=920)
el('s3h','lab','THE SEQUENCE',t_seq,t_ex-G,320,rise=10)
el('s3a','chip g3','Signal: see the change',t_sg,t_ex-G,390,w=920)
el('s3b','chip g3','Stratify: by service and population',t_st,t_ex-G,495,w=920)
el('s3c','chip g3','Validate: with case review',t_va,t_ex-G,600,w=920)
el('s3d','chip g3 gold2','Act: only then',t_ac,t_ex-G,705,w=920)
el('s4a','card','<span class=lab2>EXAMPLE FROM THE BOOK</span><span style="font-size:36px">Respiratory surge → CMI up.<br>Documentation metrics stable.<br>Most likely: a real change in the patients.</span>',t_ex,t_never-G,400)
el('cl','card gold close','Never diagnose a documentation problem from CMI alone.',t_never,t_cta-0.3,430,rise=24)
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
tpl=open('engine28.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine28_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine28_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine28_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
