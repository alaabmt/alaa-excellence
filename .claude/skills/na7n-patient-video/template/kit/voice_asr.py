import sys,re,json,difflib
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
import subprocess,numpy as np
rd=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
n=lambda s:re.sub(r'\s+',' ',re.sub('[أإآٱ]','ا',re.sub('[ًٌٍَُِّْـ]','',re.sub(r'[^\w\s\u064b-\u0652]',' ',s))).replace('ى','ي').replace('ة','ه')).strip().split()
J=[(e,i) for e in map(int,sys.argv[1].split(',')) for i in range(1,12)]
for e,i in J:
    d=f'ep{e}/voice'; W=json.load(open(d+'/words.json')) 
    if str(i) not in W: continue
    a=n(' '.join(x[0] for x in W[str(i)]['w'])); s,_=m.transcribe(rd(f'{d}/{i}.mp3'),language='ar',beam_size=5); b=n(' '.join(x.text for x in s))
    df=[f"{' '.join(a[p:q])} -> {' '.join(b[r:t])}" for o,p,q,r,t in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes() if o!='equal']
    print(e,i,'ratio %.2f'%difflib.SequenceMatcher(None,''.join(a),''.join(b)).ratio(),' | '.join(df),flush=True)
