# python join.py N  (run inside epN/voice): scene clips + approved closing line -> amal.wav, tl.json, ../anim/tl.js
import numpy as np,json,subprocess,re,sys,os
from scipy.io import wavfile
SR=44100;K=1.08;KIT=os.path.dirname(os.path.abspath(__file__));IG=KIT+'/../ig'
cfg=json.load(open('gap.json')) if os.path.exists('gap.json') else {}
W=json.load(open('words.json')); n=len(W); D=cfg.get('default',.5); gap={i:cfg.get(str(i),D) for i in range(1,n+1)}; gap[1]=cfg.get('1',.6); gap[n]=cfg.get(str(n),.66); gap[n+1]=.3
FIX=json.load(open('fix.json')) if os.path.exists('fix.json') else {}
st=lambda s:re.sub('[\u064b-\u0652ـ:،.؟]','',s)
def rd(p): sr,x=wavfile.read(p); assert sr==SR,(p,sr); return (x if x.ndim==1 else x.mean(1))/32768
def rms(x,n=441): return np.array([20*np.log10(np.sqrt(np.mean(x[i:i+n]**2))+1e-9) for i in range(0,len(x)-n,n)])
def prep(p):
    x=rd(p); r=rms(x); v=np.where(r>-45)[0]; a=max(0,v[0]*441-1300); b=min(len(x),v[-1]*441+3500); y=x[a:b]*10**((-20-np.mean(r[r>-35]))/20); f=400; y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f); return y,a/SR
def snap(p,w):
    # the aligner stretches words over silences: move a word's start to the end of the pause that precedes it, and a word's end to the pause that follows
    r=rms(rd(p)); q=r<=-42; runs=[];s=None
    for k in range(len(q)):
        if q[k] and s is None: s=k
        if not q[k] and s is not None:
            if k-s>=16: runs.append((s/100,k/100))
            s=None
    w=[list(x) for x in w]
    for a,b in runs:
        if a<.05: continue
        i=min(range(1,len(w)),key=lambda i:abs(w[i][1]-(a+b)/2)) if len(w)>1 else 0
        if i and abs(w[i][1]-(a+b)/2)<.8: w[i][1]=round(b-.02,3); w[i-1][2]=round(a+.03,3)
    return w
def tight(y,a,w,X):
    # shorten pauses inside a clip to X seconds (cut from the middle of the silence, 6 ms crossfade); returns new audio and a time map
    r=rms(y); q=r<=-42; cuts=[];s=None
    for k in range(len(q)):
        if q[k] and s is None: s=k
        if not q[k] and s is not None:
            if s>8 and (k-s)/100>X+.02: d=int(((k-s)/100-X)*SR); m=int((s+k)/2*441); cuts.append((m-d//2,m-d//2+d))
            s=None
    F=264; z=y[:cuts[0][0]] if cuts else y
    for j,(b,e) in enumerate(cuts):
        nx=y[e:cuts[j+1][0]] if j+1<len(cuts) else y[e:]; u=np.linspace(0,1,F); z=np.concatenate([z[:-F],z[-F:]*(1-u)+y[e-F:e]*u,nx])
    f=lambda tm:tm-sum(min(max((tm-a)*SR-b,0),e-b) for b,e in cuts)/SR
    return z,[(x,f(b),f(c)) for x,b,c in w]
X=cfg.get('maxp'); out=[];t=0;J={}
for i in range(1,n+2):
    p=f'{i}.wav' if i<=n else KIT+'/close.wav'; y,a=prep(p); s=t; w=[]
    if i<=n:
        w=snap(p,W[str(i)]['w'])
        for k,(b,c) in FIX.get(str(i),{}).items(): w[int(k)][1:]=[b,c]
        if X: y,w=tight(y,a,w,X)
        w=[(st(x),round((s+b-a)/K,3),round((s+c-a)/K,3)) for x,b,c in w]
    J[i]=dict(s=round(s/K,3),e=round((s+len(y)/SR)/K,3),w=w); g=int(gap[i]*SR); out+=[y,np.zeros(g)]; t+=len(y)/SR+g/SR
z=np.clip(np.concatenate(out),-.99,.99); wavfile.write('all.wav',SR,(z*32767).astype(np.int16))
AF='atempo=1.08,highpass=f=70,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=400:t=q:w=1.2:g=-1.5,equalizer=f=3500:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,loudnorm=I=-14:TP=-1.5:LRA=7'
subprocess.run(['ffmpeg','-v','error','-y','-i','all.wav','-af',AF,'-ar','44100','amal.wav'],check=True)
act=lambda q:(lambda r:np.mean(r[r>-35]))(rms(q)); v=rd('amal.wav'); c=rd(IG+'/cta.wav'); r=rms(v)
for i in J: k=int(J[i]['s']*100); h=np.where(r[max(0,k-20):k+60]>-42)[0]; J[i]['on']=round((max(0,k-20)+h[0])/100,2)
L=n+1; J['gain_cta']=round(float(act(v)-act(c)),2); J['len']=round(len(v)/SR,3); J['last']=L; J['T']=round(J[L]['s']+24.466,3)
json.dump(J,open('tl.json','w'),ensure_ascii=False); os.makedirs('../anim',exist_ok=True); open('../anim/tl.js','w').write('window.TL='+json.dumps(J,ensure_ascii=False))
print(os.getcwd()[-9:],'T',J['T'],'onset err max',max(abs(J[i]['on']-J[i]['s']) for i in range(1,L+1)))
if len(sys.argv)>1:
    for i in range(1,L): print(i,J[i]['s'],J[i]['e'],' '.join(f"{k}{x[0]}@{x[1]:.2f}" for k,x in enumerate(J[i]['w'])))
