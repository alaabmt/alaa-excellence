# كل المؤثرات والموسيقى مولّدة رياضيًا هنا؛ لا عينات خارجية
import numpy as np, subprocess, sys
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR=48000; D=118.2; N=int(SR*D); L=1.2; rng=np.random.default_rng(7)
def bp(x,lo=None,hi=None,o=2):
    if lo and hi: s=butter(o,[lo,hi],'band',fs=SR,output='sos')
    elif lo: s=butter(o,lo,'high',fs=SR,output='sos')
    else: s=butter(o,hi,'low',fs=SR,output='sos')
    return sosfilt(s,x)
def noise(d): return rng.standard_normal(int(d*SR))
def t_(d): return np.arange(int(d*SR))/SR
def slow(d,rate,lo=0,hi=1):
    n=int(d*rate)+3; return np.interp(np.arange(int(d*SR))/SR*rate,np.arange(n),rng.uniform(lo,hi,n))
def norm(x,p=1): return x/max(1e-9,np.abs(x).max())*p
def env(d,a,r):
    t=t_(d); return np.clip(t/max(a,1e-4),0,1)*np.clip((d-t)/max(r,1e-4),0,1)
bus={k:np.zeros((N+SR*6,2)) for k in('amb','fx','mus')}
def put(b,x,t,g=1,pan=0,raw=False):
    i=int((t+(0 if raw else L))*SR)
    if x.ndim==1:
        a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a),x*np.sin(a)],1)*1.2
    if i<0: x=x[-i:]; i=0
    e=min(len(bus[b]),i+len(x)); bus[b][i:e]+=x[:e-i]*g
def st(f): return np.stack([f(),f()],1)
def ir(d,dec,lo,hi):
    x=st(lambda:bp(noise(d),lo,hi))*np.exp(-t_(d)*dec)[:,None]; x[:int(.012*SR)]*=.2; return x/np.sqrt((x**2).sum(0))
HALL=ir(1.7,4.2,180,5200); ROOM=ir(.5,12,200,6000)
def rev(x,h=HALL,w=.35):
    if x.ndim==1: x=np.stack([x,x],1)
    y=np.stack([fftconvolve(x[:,c],h[:,c]) for c in(0,1)],1)*w; y[:len(x)]+=x; return y
# ---- water: broadband + bubbles (Minnaert)
def bubbles(d,rate,f0=350,f1=2600,s=.05):
    x=np.zeros(int(d*SR)+SR)
    for _ in range(int(d*rate)):
        f=np.exp(rng.uniform(np.log(f0),np.log(f1))); l=min(.16,rng.uniform(10,22)/f+.008); t=t_(l); i=int(rng.uniform(0,d)*SR)
        x[i:i+len(t)]+=np.sin(2*np.pi*f*(t+rng.uniform(.6,2.2)*t*t))*np.exp(-t*4.5/l)*np.clip(t*900,0,1)*rng.uniform(.2,1)*(500/f)**.35
    return x[:int(d*SR)]
def gush(d,big=1):
    a=st(lambda:bp(noise(d),300,6500)*slow(d,9,.65,1)+1.5*bp(noise(d),90,420)*slow(d,6,.5,1)*big+.5*bp(noise(d),3500,11000)*slow(d,17,.3,1))
    return norm(a+st(lambda:norm(bubbles(d,190),2.0)),.9)
def stream(d): return norm(st(lambda:.45*bp(noise(d),500,3800)*slow(d,7,.4,1)+norm(bubbles(d,120,420,2300),1.6)),.9)
def pipeflow(d):
    a=st(lambda:bp(noise(d),120,700)*slow(d,5,.5,1)); t=t_(d)
    return norm(a+st(lambda:norm(bubbles(d,60,180,900),1.8))+.05*np.sin(2*np.pi*92*t)[:,None],.9)
# ---- factory
def factory(d):
    t=t_(d); h=sum(a*np.sin(2*np.pi*f*t+p) for f,a,p in((50,.5,0),(100,.55,1),(150,.22,2),(200,.18,.5),(296,.09,1),(402,.05,2)))*(1+.08*np.sin(2*np.pi*.7*t))
    x=np.stack([h,h],1)*.35+st(lambda:bp(noise(d),60,900)*.5+bp(noise(d),900,4000)*.09)
    # conveyor ticks, bottle/cup clinks, pneumatics
    k=np.zeros(int(d*SR)+SR)
    for i in range(int(d/.86)):
        j=int(i*.86*SR); q=t_(.05); k[j:j+len(q)]+=bp(noise(.05),700,3200)*np.exp(-q*110)*.8
    x+=rev(k[:int(d*SR)],ROOM,.4)[:int(d*SR)]*.35
    for _ in range(int(d*.9)):
        f=rng.uniform(1500,3400); q=t_(.4); c=sum(np.sin(2*np.pi*f*r*q)*np.exp(-q*z)*a for r,z,a in((1,16,1),(2.76,28,.5),(5.4,45,.25))); y=rev(c*.09,HALL,.7); i=int(rng.uniform(0,d-2)*SR) if d>2.5 else 0; p=rng.uniform(.2,.8); y=y*[1-p,p]; e=min(len(x),i+len(y)); x[i:e]+=y[:e-i]
    for i in np.arange(1.5,d-1,3.1):
        q=t_(.32); y=bp(noise(.32),2500,9000)*np.exp(-q*13)*np.clip(q*300,0,1)*.28; j=int(i*SR); y=np.stack([y*.35,y*.8],1); e=min(len(x),j+len(y)); x[j:e]+=y[:e-j]
    return norm(x,.9)
# ---- outdoors
def birds(d,n):
    x=np.zeros((int(d*SR)+3*SR,2))
    for _ in range(n):
        s=rng.uniform(0,d); p=rng.uniform(.1,.9); f=rng.uniform(2600,4600)
        for k in range(rng.integers(2,7)):
            l=rng.uniform(.05,.13); t=t_(l); y=np.sin(2*np.pi*(f*t+rng.uniform(-9000,9000)*t*t/2+30*np.sin(2*np.pi*28*t)/28))*np.sin(np.pi*t/l)**2; i=int((s+k*rng.uniform(.11,.17))*SR); a=.25*rng.uniform(.4,1); x[i:i+len(y)]+=y[:,None]*[a*(1-p),a*p]
    return x[:int(d*SR)]
def wind(d): return norm(st(lambda:bp(noise(d),90,650)*slow(d,.7,.25,1)+.18*bp(noise(d),1800,6000)*slow(d,.9,.1,1)),.9)
# ---- gestures
def whoosh(d=.7,lo=250,hi=3800):
    n=noise(d); t=t_(d)/d; o=np.zeros_like(n); e=np.sin(np.pi*t**1.4)**2
    for a,b,c in((lo,lo*2.4,0),(lo*2.4,hi*.55,.5),(hi*.55,hi*1.6,1)): o+=bp(n,a,b)*np.exp(-((t-.35-.3*c)/.24)**2)
    return norm(o*e)
def pop(f=520): t=t_(.16); return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*34)*np.clip(t*1500,0,1)
def bell(f,d=1.4): t=t_(d); return sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*z)*a for r,z,a in((1,3.4,1),(2,5,.42),(3.01,8,.2),(4.2,12,.1)))*np.clip(t*700,0,1)
def boom(f=46,d=1.5): t=t_(d); return norm(np.sin(2*np.pi*(f*t+26*(1-np.exp(-t*18))/18*2))*np.exp(-t*3.6)+.3*bp(noise(d),40,240)*np.exp(-t*10))
def clank(f=310,d=1.0): t=t_(d); return norm(sum(np.sin(2*np.pi*f*r*t+r)*np.exp(-t*z)*a for r,z,a in((1,9,1),(1.51,11,.8),(2.32,15,.7),(3.17,19,.6),(4.7,26,.4)))+.9*bp(noise(d),900,6000)*np.exp(-t*60))
def beep(f=1320,l=.11): t=t_(l); return np.sin(2*np.pi*f*t)*np.clip(t*400,0,1)*np.clip((l-t)*400,0,1)
def step(): t=t_(.17); return norm(bp(noise(.17),70,480)*np.exp(-t*32)+.35*bp(noise(.17),1400,5200)*np.exp(-t*65))
def hiss(d=.9): t=t_(d); return norm(bp(noise(d),1800,9500)*np.clip(t*30,0,1)*np.exp(-t*4))
def riser(d): t=t_(d)/d; return norm(bp(noise(d),500,7000)*t**2.4*.6+np.sin(2*np.pi*np.cumsum(150+520*t**2)/SR)*t**2*.45)
def pencil(d): return norm(bp(noise(d),1700,7200)*(.35+.65*np.abs(np.sin(2*np.pi*3.1*t_(d))))*slow(d,24,.4,1))
def splash(): t=t_(1.1); return norm(bp(noise(1.1),350,7000)*np.exp(-t*5.5)*np.clip(t*150,0,1)+.7*norm(bubbles(1.1,90)))
def amb(x,a,b,g,fi=.5,fo=.5,pan=None):
    d=b-a; x=x[:int(d*SR)]; q=np.arange(len(x)); x=x*(np.clip(q/(fi*SR),0,1)*np.clip((len(x)-q)/(fo*SR),0,1))[:,None]
    if pan is not None: x=x*pan
    put('amb',x,a,g)
# ================= ambience timeline (voice time)
amb(factory(10.6),-1.2,9.15,.36,.7,.5)
g=gush(6.0); sw=np.interp(t_(6.0),[0,1.6,4.4,6],[.06,.30,.95,1]); pl=np.interp(t_(6),[0,2,4.5],[.45,.75,1]); amb(g*np.stack([sw*pl,sw],1),3.1,9.1,.46,.4,.4)
amb(wind(45),8.8,53.4,.20,.6,.8); amb(birds(38,42),8.9,46.5,.36,.8,1.2)
amb(stream(4.4),11.6,16.0,.34,.7,.8); amb(pipeflow(5),14.6,19.4,.34,.8,.9); 
plant=norm(st(lambda:bp(noise(8),150,1500)*slow(8,4,.6,1)+norm(bubbles(8,260,300,1500),2))); amb(plant,17.0,24.8,.36,1.1,.9)
amb(gush(6.4),47.3,53.4,.42,1.5,.3); amb(factory(5.5),48,53.4,.20,1.4,.3)
amb(factory(10.2),53.2,63.4,.21,.3,.4); amb(stream(10.2),53.2,63.4,.09,.3,.4)
amb(factory(19.8),63.2,82.9,.085,.3,.4); amb(pipeflow(19.8),63.2,82.9,.06,.4,.4)
amb(factory(10.8),82.8,93.6,.22,.3,.4); amb(pipeflow(10.8),82.8,93.6,.33,.4,.4); amb(gush(3.6,.8),87.6,91.1,.26,.35,.3); amb(stream(2.8),90.9,93.7,.40,.25,.3)
amb(wind(24),93.4,117,.15,.4,2.5); amb(birds(23,26),93.6,117,.30,1,2.5); amb(stream(12.2),93.4,105.6,.24,.4,.5)
amb(plant[:int(3.4*SR)],106.6,109.9,.20,.6,.7); amb(stream(3.2),109.2,112.2,.22,.5,1.3)
# ================= gestures
for i,t in enumerate(np.arange(.15,5.3,.43)): put('fx',rev(step(),HALL,.35),t,.24,(-.25,.25)[i%2])
put('fx',rev(boom(),HALL,.3),-1.15,.42); put('fx',whoosh(.9),-.35,.30)
put('fx',rev(clank(420,.7),HALL,.6),2.1,.13,.4); put('fx',beep(990,.09),2.9,.05,.5)
put('fx',rev(clank(210),HALL,.7),4.75,.20,.35); put('fx',hiss(1.1),4.95,.12,.35); put('fx',rev(boom(52),HALL,.3),5.72,.38)
put('fx',whoosh(1.0,180,3000),8.55,.40); put('fx',whoosh(1.2,150,1800),13.6,.20); put('fx',splash(),16.4,.15,.35); put('fx',whoosh(.9,180,2200),24.0,.24)
put('fx',rev(boom(41,1.8)),21.05,.40); put('fx',rev(bell(196,1.6)),22.9,.10); put('fx',pop(420),24.8,.22,.1); put('fx',pop(640),26.5,.26,-.1); put('fx',bell(784),26.55,.08)
put('fx',whoosh(.8),28.05,.30); put('fx',pencil(1.7),31.4,.09,.1)
for i,t in enumerate((34.3,35.76,36.95,38.65,40.2)): put('fx',pop(430+i*70),t,.30,(-.3,.3)[i%2]); put('fx',rev(bell([392,440,494,587,659][i],1.1)),t+.03,.085,(-.3,.3)[i%2])
for i in range(5): put('fx',pop(700),42+i*.3,.12,(-.3,.3)[i%2])
for i in range(10): put('fx',rev(clank(560+i*18,.35),ROOM,.3),45.95+i*.11,.085,((-1)**i)*.35)
put('fx',whoosh(1.7,160,3600),47.4,.42); put('fx',rev(boom(44)),50.65,.34); put('fx',beep(330,.16),51.4,.10); put('fx',beep(247,.24),51.6,.10)
put('fx',whoosh(.6),53.05,.24)
for t,p in((55.3,.2),(57.3,.3),(59.5,-.2)): put('fx',whoosh(.8,220,2600),t,.15,p); [put('fx',rev(step(),HALL,.3),t+.08+k*.3,.14,p) for k in(0,1)]
for i in range(3): put('fx',pop(500+i*90),61.7+i*.18,.24,(.4,0,-.4)[i]); put('fx',rev(bell([523,659,784][i],1.3)),61.72+i*.18,.10,(.4,0,-.4)[i])
put('fx',whoosh(.6),63.0,.22)
for i in range(10): put('fx',pop(380+i*48),64.9+i*.1,.09,.4-i*.08)
for i,(t,v) in enumerate(((68.2,6),(70.3,10),(72.6,3))):
    for k in range(v): put('fx',beep(900+k*55,.028),t+k*.06,.055,-.35)
    put('fx',rev(boom(50+v*2,.8)),t+.3,.05+.022*v)
    put('fx',whoosh(.4),(66.8,68.75,71.0)[i],.12)
put('fx',riser(1.3),74.5,.17); put('fx',rev(boom(38,2.2),HALL,.45),75.78,.62); put('fx',rev(clank(170),HALL,.6),75.8,.14)
for i in range(10): put('fx',pop(620-i*32),76.45+i*.07,.09,-.2)
put('fx',pencil(.6),79.0,.12); put('fx',rev(boom(48)),80.05,.34)
put('fx',whoosh(.6),82.65,.26)
for t,p in((83.2,-.2),(83.75,.1)): put('fx',rev(clank(480,.6),HALL,.5),t,.20,p); put('fx',beep(1480,.09),t+.35,.10,p); put('fx',beep(1980,.12),t+.48,.10,p)
put('fx',rev(boom(36,2.0),HALL,.5),86.35,.55); put('fx',rev(clank(140,1.4),HALL,.7),86.4,.20)
put('fx',beep(760,.12),87.62,.10); put('fx',rev(clank(330,.8),HALL,.5),87.8,.22,.2); put('fx',hiss(),87.85,.13,.2); put('fx',beep(1760,.12),90.9,.10); put('fx',rev(clank(360,.8),HALL,.5),91.0,.20,.2)
put('fx',whoosh(.6),93.25,.24)
for i in range(19): put('fx',beep(1150-i*32,.03),95.7+1.9*(i/19)**.9,.055)
for i,f in enumerate((523,659,784,1047)): put('fx',rev(bell(f,1.8)),97.5+i*.09,.095,-.3+i*.2)
put('fx',splash(),98.65,.26,.1); put('fx',whoosh(1.0,250,2500),98.8,.12)
for i in range(6): put('fx',np.concatenate([pop(1100+i*60)*.6]),99.6+i*.17,.09,.15)
for i,f in enumerate((587,740,880,1175)): put('fx',rev(bell(f,2)),103.35+i*.1,.095,.3-i*.2)
put('fx',whoosh(1.0,180,3000),105.2,.30); put('fx',whoosh(1.5,150,2600),108.5,.32); put('fx',rev(boom(50)),109.4,.32)
put('fx',whoosh(.7),110.45,.22)
for i,f in enumerate((392,494,587,784,988)): put('fx',rev(bell(f,2.6)),110.9+i*.13,.10,-.4+i*.2)
# ================= music: soft pad + pulse (tension -> resolution)
A4=440
def note(m): return A4*2**((m-69)/12)
def pad(ms,d,br=1):
    t=t_(d); x=np.zeros((len(t),2))
    for m in ms:
        f=note(m)
        for c,de in((0,-.0021),(1,.0021),(0,.0009),(1,-.0009)):
            x[:,c]+=sum(np.sin(2*np.pi*f*(1+de)*k*t+rng.uniform(0,6))/k**(1.9/br) for k in range(1,6))
    x*=(.8+.2*np.sin(2*np.pi*.13*t))[:,None]; return x/len(ms)*.12
Dm,Bb,F,C,Gm,A=[50,57,62,65],[46,58,62,65],[53,57,60,65],[48,55,64,67],[55,58,62,67],[45,57,61,64]
seq=[(-1.2,Dm),(4,Bb),(9,F),(14.5,C),(20.5,Gm),(24.3,A),(28.4,Dm),(33.2,Bb),(37.5,F),(42,Gm),(46,A),(49.3,Dm),(53.3,F),(58,C),(63.3,Dm),(68.7,Gm),(73.4,A),(78.6,Bb),(82.9,F),(87.7,Gm),(91,C),(93.5,Dm),(95.6,Bb),(97.6,F),(101.3,C),(105.6,Dm),(109.3,Bb),(110.8,F),(114.4,[53,57,60,65,72]),(117,None)]
for (a,ch),(b,_) in zip(seq,seq[1:]):
    d=b-a+1.4; x=pad(ch,d,1.0 if a<91 else 1.12); q=np.arange(len(x)); x=x*(np.clip(q/(1.2*SR),0,1)*np.clip((len(x)-q)/(1.4*SR),0,1))[:,None]; put('mus',x,a,.9)
    root=note(ch[0]-12); 
    if 28<a<105:
        for q in np.arange(a,b-.05,.6): t=t_(.5); put('mus',np.sin(2*np.pi*root*t)*np.exp(-t*8)*np.clip(t*200,0,1),q,.12)
        for k,q in enumerate(np.arange(a,b-.05,.3)): t=t_(.5); f=note(ch[1:][k%(len(ch)-1)]+12); put('mus',np.sin(2*np.pi*f*t)*np.exp(-t*11)*np.clip(t*500,0,1),q,.022,.4*(-1)**k)
# ================= mix
subprocess.run(['ffmpeg','-v','error','-y','-i','../dairy-voice-B.mp3','-ar','48000','-ac','1','v.wav'],check=True)
v=wavfile.read('v.wav')[1].astype(float)/32768; V=np.zeros(N+SR*6); i=int(L*SR); V[i:i+len(v)]=v
e=np.sqrt(sosfilt(butter(1,6,fs=SR,output='sos'),V**2).clip(0)); duck=1/(1+3.0*np.clip(e/.12,0,1)); duck=np.minimum(duck,np.roll(duck,-int(.08*SR)))
am=bus['amb']*(duck**.80)[:,None]; fx=bus['fx']*(duck**.42)[:,None]; mu=bus['mus']*(duck**.70)[:,None]
def dip(x):  # clear 1.5-4 kHz for speech
    b=np.stack([bp(x[:,c],1400,4200) for c in(0,1)],1); return x-.5*b*np.clip(e/.08,0,1)[:,None]
bed=dip(am*1.2+mu*.85)+fx*.85
mix=(np.stack([V,V],1)*.92+bed)[:N]
mix[-int(.9*SR):]*=np.linspace(1,0,int(.9*SR))[:,None]; bed=bed[:N]
mix=np.tanh(mix*.98)/np.tanh(.98)*.93
def rms(x): return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
sp=e[:N]>.05
print('voice(speech) %.1f  bed under speech %.1f  bed in gaps %.1f dB'%(rms(V[:N][sp]*.92),rms(bed[sp]),rms(bed[~sp])))
for n,x in(('mix',mix),('bed',bed)): wavfile.write(n+'.wav',SR,(np.clip(x,-1,1)*32767).astype(np.int16))
