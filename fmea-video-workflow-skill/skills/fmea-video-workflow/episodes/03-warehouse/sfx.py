# كل المؤثرات والموسيقى مولّدة رياضيًا هنا؛ لا عينات خارجية
import numpy as np, subprocess, sys
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR=48000; D=118.4; N=int(SR*D); L=1.2; rng=np.random.default_rng(7)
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

# ---- warehouse / mine sources
def hall(d):  # ventilation hum, distant trolley rumble, far knocks
    t=t_(d); x=st(lambda:bp(noise(d),60,520)*slow(d,1.3,.5,1)+.12*bp(noise(d),900,3500)*slow(d,2,.3,1))+(.12*np.sin(2*np.pi*100*t)+.07*np.sin(2*np.pi*150*t+1))[:,None]*3
    for _ in range(int(d*.55)):
        y=rev(clank(rng.uniform(160,420),.6)*.35,HALL,1.1); i=int(rng.uniform(0,max(.1,d-2.4))*SR); p=rng.uniform(.15,.85); y=y*[1-p,p]; e=min(len(x),i+len(y)); x[i:e]+=y[:e-i]
    return norm(x,.9)
def engine(d,f0=31,f1=31):
    f=np.interp(t_(d),[0,d],[f0,f1]); ph=2*np.pi*np.cumsum(f)/SR; x=sum(np.sin(ph*k+k)*a for k,a in((1,.8),(2,1),(3,.7),(4,.5),(6,.35),(8,.22)))*(1+.25*np.sin(ph/2)); return norm(np.stack([x,x],1)*.6+st(lambda:bp(noise(d),80,900)*.5),.9)
def alarm(d):
    x=np.zeros(int(d*SR)); per=.898
    for i in range(int(d/per)+1):
        y=beep(740,.22)+.5*beep(1110,.22); j=int(i*per*SR); e=min(len(x),j+len(y)); x[j:e]+=y[:e-j]
    return rev(x,HALL,.5)[:int(d*SR)]
def drive(d): # starter + pull away
    e=engine(d,27,58); n=st(lambda:bp(noise(d),200,1800)*np.interp(t_(d),[0,d],[.05,.5])); return norm(e+n,.9)
def scanb(): return np.concatenate([beep(2050,.07),np.zeros(int(.02*SR)),beep(2050,.05)*.4])
def thud(): t=t_(.4); return norm(np.sin(2*np.pi*(88*t-40*t*t))*np.exp(-t*15)+.5*bp(noise(.4),200,1600)*np.exp(-t*30))
# ================= ambience (voice time)
amb(wind(4),-1.2,2.5,.34,.5,.25); amb(engine(3.3,20,11),-1.0,2.2,.20,.3,1.2); put('fx',alarm(2.5),-.35,.085)
amb(hall(7),2.3,9.1,.34,.3,.4)
amb(wind(5),8.9,13.9,.18,.4,.4); amb(birds(5,6),8.9,13.9,.26,.4,.4); amb(hall(5),9.4,13.9,.20,.8,.3)
amb(hall(3.2),13.75,16.9,.26,.3,.3); amb(wind(4.5),16.75,21.2,.30,.3,.4); put('fx',alarm(4.2),16.9,.055)
amb(hall(15),21.1,35.9,.22,.4,.5)
amb(wind(9.8),35.7,45.5,.16,.5,.3); amb(hall(9.8),35.7,45.5,.16,.5,.3); amb(birds(9.8,9),35.7,45.5,.22,.6,.4)
amb(hall(2.4),45.35,47.7,.30,.2,.2); amb(wind(5.4),47.6,52.95,.13,.3,.3)
amb(wind(5.4),52.8,58.2,.24,.3,.4); amb(birds(5.4,6),52.8,58.2,.24,.3,.5); amb(drive(4.2),54.0,58.2,.34,.25,1.6,[.8,1])
amb(hall(3.4),58.05,61.4,.28,.3,.5); amb(hall(22.6),61.2,83.7,.09,.5,.4)
amb(hall(8.9),83.55,92.4,.30,.3,.3); amb(wind(2.4),92.25,94.6,.24,.2,.5); amb(engine(2.4,48,40),92.25,94.6,.24,.2,.6); amb(birds(8.4,8),92.3,100.5,.16,.3,.6)
amb(hall(5.4),100.4,105.8,.24,.3,.3); amb(wind(12),105.6,117.1,.14,.5,3); amb(birds(11,12),106,117,.24,1,3)
# ================= gestures
put('fx',rev(boom(),HALL,.3),-1.15,.42); put('fx',whoosh(.9),-.35,.28); put('fx',hiss(1.2),.75,.16,-.2); put('fx',rev(clank(120,1.2),HALL,.6),1.0,.20)
put('fx',whoosh(.5),2.2,.22); put('fx',beep(990,.07),3.0,.05); put('fx',rev(bell(880,1.0)),4.05,.10); put('fx',beep(1320,.1),4.05,.05)
for i,t in enumerate(np.arange(5.75,7.5,.41)): put('fx',rev(step(),HALL,.4),t,.30,(-.25,.25)[i%2])
put('fx',rev(thud(),HALL,.5),7.62,.30); put('fx',rev(boom(40,2.0),HALL,.45),7.68,.60); put('fx',rev(clank(210,.9),HALL,.9),7.7,.12)
put('fx',whoosh(1.1,160,2800),8.6,.34); put('fx',whoosh(1.0,180,2200),11.7,.14)
for j,b in enumerate((13.95,14.3)):
    for i in range(4): put('fx',rev(thud(),ROOM,.3),b+.1+i*.12,.10,(.3,-.3)[j])
put('fx',rev(boom(46)),15.3,.36); put('fx',beep(330,.16),15.35,.08)
put('fx',whoosh(.5),16.6,.22)
for i,t in enumerate((17.45,18.2,19.15)): put('fx',rev(boom(54-5*i,.9)),t,.24+.06*i); put('fx',pop(420-40*i),t,.18)
put('fx',whoosh(.7),20.9,.24); put('fx',pop(560),22.3,.22); put('fx',pencil(.8),24.1,.10,.1); put('fx',rev(bell(587,1.4)),25.35,.11)
for t,f in((27.75,480),(29.45,620)): put('fx',pop(f),t,.26); put('fx',rev(bell(f*1.25,1.2)),t+.03,.08)
put('fx',whoosh(.6),31.1,.24); put('fx',rev(clank(300,.5),ROOM,.4),32.1,.12); put('fx',riser(1.2),33.3,.10); put('fx',rev(bell(784,1.8)),34.6,.13); put('fx',rev(bell(1175,1.8)),34.7,.07)
put('fx',whoosh(1.8,150,3000),35.65,.36)
for i,t in enumerate((37.95,39.0,40.1,41.62,42.75)): put('fx',whoosh(.6,260,2600),t-.55,.13,(-.3,.3)[i%2]); put('fx',rev(thud(),HALL,.3),t,.17); put('fx',pop(430+i*70),t,.24,(-.3,.3)[i%2]); put('fx',rev(bell([392,440,494,587,659][i],1.1)),t+.03,.085,(-.3,.3)[i%2])
put('fx',whoosh(.5),45.2,.2); put('fx',whoosh(.5),47.4,.2)
for i in range(5): put('fx',pop(700),48.1+i*.16,.14,(-.3,.3)[i%2])
put('fx',rev(boom(50,.9)),49.5,.24)
for i in range(25): put('fx',rev(clank(520+i*14,.3),ROOM,.25),50.4+i*.06,.055,((-1)**i)*.35)
put('fx',rev(boom(42)),51.9,.38)
put('fx',whoosh(.5),52.6,.22); [put('fx',rev(step(),ROOM,.3),52.95+k*.33,.22,-.4) for k in range(4)]; put('fx',rev(thud(),HALL,.4),54.15,.34,-.2); put('fx',rev(clank(150,.6),HALL,.4),54.25,.14,-.2)
put('fx',pop(480),55.2,.2); put('fx',beep(330,.16),56.6,.10); put('fx',beep(247,.24),56.8,.10); put('fx',rev(boom(44)),56.65,.30)
put('fx',whoosh(.6),57.9,.24); put('fx',pencil(1.7),58.9,.11,.2)
for i in range(10): put('fx',pop(380+i*48),62.4+i*.1,.09,.4-i*.08)
for i,(t,v) in enumerate(((66.2,8),(68.25,6),(70.3,8))):
    for k in range(v): put('fx',beep(900+k*55,.028),t+k*.055,.055,-.35)
    put('fx',rev(boom(50+v*2,.8)),t+.3,.05+.022*v); put('fx',whoosh(.4),(64.9,67.0,68.95)[i],.12)
put('fx',riser(1.3),72.2,.17); put('fx',rev(boom(38,2.2),HALL,.45),73.48,.60); put('fx',rev(clank(170),HALL,.6),73.5,.14)
put('fx',whoosh(.6),75.6,.22)
for i in range(5): put('fx',whoosh(.35,400,3000),76.3+i*.16,.07); put('fx',pop(620-i*40),76.5+i*.16,.10,-.2)
for t,f in((80.1,46),(81.95,52)): put('fx',rev(boom(f)),t,.36); put('fx',rev(bell(f*12,1.2)),t,.08)
put('fx',whoosh(.7),83.4,.26)
for i in range(9): put('fx',pop(480+i*45),84.6+i*.12,.15,.4-i*.1)
put('fx',rev(bell(659,1.6)),84.35,.11); put('fx',whoosh(.4),86.2,.18)
put('fx',rev(scanb(),HALL,.35),86.95,.24,-.15); put('fx',rev(scanb(),HALL,.35),87.45,.16,-.15)
put('fx',whoosh(.4),87.65,.18); put('fx',pop(520),88.5,.18); put('fx',whoosh(.4),89.6,.18)
for t,f in((90.5,587),(91.2,784)): put('fx',rev(thud(),ROOM,.4),t,.30); put('fx',rev(bell(f,1.5)),t+.05,.13)
put('fx',whoosh(.6),92.1,.24); put('fx',beep(330,.1),94.6,.07,.4); put('fx',beep(330,.1),95.3,.07,.25)
for i,t in enumerate((96.6,97.1,97.85)): put('fx',whoosh(.7,300,3600),t,.13,-.1*i); put('fx',rev(bell((587,740,880)[i],1.6)),t+.5,.10,-.15*i)
for i,f in enumerate((587,740,880,1175)): put('fx',rev(bell(f,2.2)),98.55+i*.09,.10,-.3+i*.2)
put('fx',rev(boom(46,1.6)),98.55,.36)
put('fx',whoosh(1.0,180,3000),100.2,.28); put('fx',rev(boom(50)),100.7,.26); put('fx',whoosh(.5),103.2,.20); put('fx',whoosh(1.5,150,2600),105.5,.30); put('fx',rev(boom(50)),106.2,.30)
for i in range(5): put('fx',pop(430+i*70),107.0+i*.05,.09)
put('fx',whoosh(.7),108.1,.22)
for i,f in enumerate((392,494,587,784,988)): put('fx',rev(bell(f,2.6)),108.7+i*.13,.10,-.4+i*.2)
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
seq=[(-1.2,Dm),(4,Gm),(7.6,A),(9,Bb),(13.8,Gm),(16.8,A),(21.2,Dm),(25.3,F),(31.4,Bb),(35.8,F),(40.0,C),(44.3,Gm),(47.6,A),(52.9,Dm),(58.2,F),(61.3,C),(64.9,Dm),(69,Gm),(71.2,A),(75.9,Bb),(80,Gm),(83.7,F),(87.9,C),(92.4,Dm),(94.4,Bb),(97.8,F),(100.6,C),(103.5,Dm),(105.8,Bb),(108.6,F),(113,[53,57,60,65,72]),(117,None)]
for (a,ch),(b,_) in zip(seq,seq[1:]):
    d=b-a+1.4; x=pad(ch,d,1.0 if a<92 else 1.12); q=np.arange(len(x)); x=x*(np.clip(q/(1.2*SR),0,1)*np.clip((len(x)-q)/(1.4*SR),0,1))[:,None]; put('mus',x,a,.9)
    root=note(ch[0]-12); 
    if 21<a<104:
        for q in np.arange(a,b-.05,.6): t=t_(.5); put('mus',np.sin(2*np.pi*root*t)*np.exp(-t*8)*np.clip(t*200,0,1),q,.12)
        for k,q in enumerate(np.arange(a,b-.05,.3)): t=t_(.5); f=note(ch[1:][k%(len(ch)-1)]+12); put('mus',np.sin(2*np.pi*f*t)*np.exp(-t*11)*np.clip(t*500,0,1),q,.022,.4*(-1)**k)
# ================= mix
subprocess.run(['ffmpeg','-v','error','-y','-i','warehouse-v4-voice-B-paced.mp3','-ar','48000','-ac','1','v.wav'],check=True)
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
