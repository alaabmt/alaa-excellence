import json,re,sys,base64
W=json.load(open('words29_main.json'))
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

t_dash,i=T(['a','dashboard','should']);t_rank,i=T(['not','rank','doctors'],i);t_three,i=T(['three','layers'],i);t_l1,i=T(['layer','one'],i);t_l2,i=T(['layer','two'],i);t_l3,i=T(['layer','three'],i)
t_sep,i=T(['keeping','the','layers'],i);t_27,i=T(['27','core'],i);t_five,i=T(['five','groups'],i);t_tri,i=T(['triangulation'],i);t_dis,i=T(['when','the','numbers','disagree'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25

el('s1a','card','A dashboard should help a leader decide.',t_dash,t_three-G,400)
el('s1b','stamp','NOT TO RANK DOCTORS',t_rank,t_three-G,640,left=140,w=800,extra='transform:rotate(-3deg);font-size:46px;border-color:#e0566a;color:#ff8d9b;background:#2a1520')
el('s2h','lab','THREE LAYERS',t_three,t_sep-G,290,rise=10)
el('s2a','card','<span class=lab2>LAYER 1 · PHYSICIAN DOCUMENTATION</span><span style="font-size:30px">timeliness · discharge reconciliation · query response</span>',t_l1,t_sep-G,340)
el('s2b','card','<span class=lab2>LAYER 2 · CDI PROGRAMME</span><span style="font-size:30px">review coverage · query quality · turnaround</span>',t_l2,t_sep-G,520)
el('s2c','card','<span class=lab2>LAYER 3 · SHARED OUTCOMES AND CONTEXT</span><span style="font-size:30px">CMI · severity of illness · risk of mortality · coding accuracy · denials</span><small2>Severity and mortality risk: how sick the patient is. Denials: claims the payer refuses.</small2>',t_l3,t_sep-G,700)
el('s3a','chip','Separate layers: no blaming one pillar for another’s signal',t_sep,t_27-G,420,w=920,extra='font-size:36px')
el('s4a','big','27',t_27,t_tri-G,380,extra='text-align:center;width:920px;font-size:150px')
el('s4b','card','core KPIs (key performance indicators) in five groups',t_27+0.3,t_tri-G,600)
el('s5a','card','Triangulation: check from several angles',t_tri-0.2,t_cta-0.3,380)
el('cl','card gold close2','When numbers disagree, investigate. Do not force them to agree.',t_dis,t_cta-0.3,600,rise=24)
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
tpl=open('engine29.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine29_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine29_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine29_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
