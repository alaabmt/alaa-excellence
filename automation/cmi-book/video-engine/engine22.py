import json,re,sys,base64
W=json.load(open('words22_main.json'))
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
t_adm,i=T(['on','admission'])
t_pe,i=T(['pulmonary'],i);t_pn,i=T(['suspected'],i);t_seps,i=T(['query'],i);t_home,i=T(['patient','goes','home'],i);t_nobody,i=T(['nobody'],i)
t_unc,i=T(['uncertainty'],i);t_nev,i=T(['not','every','question'],i);t_goal,i=T(['the','goal','is','to'],i)
t_five,i=T(['five'],i);t_conf,i=T(['confirmed'],i);t_ruled,i=T(['ruled','out'],i);t_imp,i=T(['improved'],i);t_act,i=T(['still','active'],i);t_unk,i=T(['still','uncertain'],i)
t_why,i=T(['why','does','it','matter'],i);t_clin,i=T(['next','clinician'],i);t_cod,i=T(['coder'],i);t_bef,i=T(['so','before','discharge'],i);t_close,i=T(['close','every'],i)
t_cta,i=T(['for','more','information'],i);t_title,i=T(['mastering'],i)
G=0.25
# scene 1
el('s1a','lab','ON ADMISSION WE WRITE',t_adm-0.2,t_unc-G,300,rise=10)
el('s1b','chip g3','Rule out pulmonary embolism<br><small2>(a blood clot in the lung)</small2>',t_pe,t_unc-G,370,w=920)
el('s1c','chip g3','Suspected pneumonia',t_pn,t_unc-G,520,w=920)
el('s1d','chip g3','Query sepsis',t_seps,t_unc-G,620,w=920)
el('s1e','stamp','NOBODY CLOSES THEM',t_nobody,t_unc-G,800,left=140,w=800,extra='transform:rotate(-3deg);font-size:50px;border-color:#e0566a;color:#ff8d9b;background:#2a1520')
# scene 2
el('s2h','lab','UNCERTAINTY IS NORMAL',t_unc,t_five-G,320,rise=10)
el('s2a','card','Not every question is answered before discharge.',t_nev,t_five-G,400)
el('s2b','card gold close2','The goal: state the final level of certainty, clearly.',t_goal,t_five-G,640)
# scene 3
el('s3h','lab','FIVE POSSIBLE ANSWERS',t_five,t_why-G,300,rise=10)
el('s3a','chip g3','Confirmed',t_conf,t_why-G,370,w=920)
el('s3b','chip g3','Ruled out',t_ruled,t_why-G,470,w=920)
el('s3c','chip g3','Improved or resolved',t_imp,t_why-G,570,w=920)
el('s3d','chip g3','Still active',t_act,t_why-G,670,w=920)
el('s3e','chip g3 gold2','Still uncertain, with a follow-up plan',t_unk,t_why-G,770,w=920)
# scene 4
el('s4h','lab','WHY IT MATTERS',t_why,t_bef-G,340,rise=10)
el('s4a','chip','An open thread confuses the next clinician',t_clin-0.3,t_bef-G,430,w=920,extra='font-size:38px')
el('s4b','chip','…and it confuses the coder too<br><small2>(the person who turns the record into codes)</small2>',t_cod-0.4,t_bef-G,590,w=920,extra='font-size:38px')
el('cl','card gold close','Close every thread you opened.',t_close-0.2,t_cta-0.3,430,rise=24)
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
tpl=open('engine22.html').read()
body=''.join(f'<div class="a {e["cls"]}" id="{e["id"]}" style="top:{e["top"]}px;left:{e["left"]}px;{("width:%dpx;"%e["w"]) if e["w"] else ""}{e["extra"]}">{e["html"] if e["cls"]!="bkimg" else ""}</div>' if e['cls']!='bkimg' else f'<img class="a bk" id="bk" src="data:image/jpeg;base64,{bk}">' for e in els)
data=json.dumps({"els":[{k:e[k] for k in('id','t_in','t_out','rise')} for e in els],"caps":caps,"end":END})
open('engine22_run.html','w').write(tpl.replace('/*DATA*/',data).replace('__AV__',av).replace('<!--ELS-->',body))
OFF=0.5;TAIL=2.6;FPS=30;total=END+OFF+TAIL;n=int(total*FPS)
audio=sys.argv[1];out=sys.argv[2]
js=f"""const {{chromium}}=require('playwright');const {{spawn}}=require('child_process');
(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});
await p.goto('file://'+process.cwd()+'/engine22_run.html',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','{FPS}','-c:v','mjpeg','-i','-','-i','{audio}','-filter_complex','[1:a]adelay={int(OFF*1000)}|{int(OFF*1000)},apad=pad_dur=4[a]','-map','0:v','-map','[a]','-t','{total:.2f}','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','{FPS}','-c:a','aac','-b:a','160k','-movflags','+faststart','{out}'],{{stdio:['pipe','inherit','inherit']}});
for(let f=0;f<{n};f++){{const t=f/{FPS}-{OFF};await p.evaluate(t=>render(t),t);const buf=await p.screenshot({{type:'jpeg',quality:92}});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();}})();"""
open('engine22_render.js','w').write(js)
print('frames',n,'total',round(total,2),'cta',round(t_cta,2))
