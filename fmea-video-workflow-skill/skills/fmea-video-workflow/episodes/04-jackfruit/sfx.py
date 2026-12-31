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
# ---- cannery sources + special gestures
def boil(d): return norm(st(lambda:norm(bubbles(d,150,140,900),2.0)+.35*bp(noise(d),120,900)*slow(d,5,.4,1)+.22*bp(noise(d),3000,10000)*slow(d,3,.5,1)),.9)
def rewindfx(d=.42):  # tape running backwards
    t=t_(d); f=np.interp(t,[0,d*.5,d],[700,3100,900]); f=f*(1+.22*np.sign(np.sin(2*np.pi*34*t))); x=np.sin(2*np.pi*np.cumsum(f)/SR)*.5+.7*bp(noise(d),900,6500)*(.4+.6*np.abs(np.sin(2*np.pi*17*t))); return norm(x*np.sin(np.pi*t/d)**.6)
def chop(): t=t_(.22); return norm(bp(noise(.22),1200,8000)*np.exp(-t*70)+.9*np.sin(2*np.pi*(150*t-120*t*t))*np.exp(-t*28))
def clink(f=2300): t=t_(.5); return norm(sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*z)*a for r,z,a in((1,14,1),(2.76,24,.5),(5.4,40,.25))))
def heart(): 
    t=t_(.5); a=np.sin(2*np.pi*(62*t-22*t*t))*np.exp(-t*15); y=np.zeros(int(.8*SR)); y[:len(a)]+=a; i=int(.24*SR); y[i:i+len(a)]+=.7*a; return norm(y)
def shimmer(d=1.8):
    x=np.zeros((int(d*SR)+SR,2))
    for i in range(38):
        y=bell(rng.choice([1175,1480,1760,2349,2960,3520]),.6)*rng.uniform(.1,.4); j=int(rng.uniform(0,d*.75)**1.15*SR); p=rng.uniform(.1,.9); x[j:j+len(y)]+=y[:,None]*[1-p,p]
    return norm(x)
def stampfx(ok): 
    y=rev(norm(boom(58 if ok else 40,1.1)+.8*np.pad(thud(),(0,int(1.1*SR)-len(thud())))),HALL,.35); return norm(y)
def flip(): t=t_(.09); return norm(bp(noise(.09),1500,6000)*np.exp(-t*60)+.6*np.sin(2*np.pi*620*t)*np.exp(-t*50))
# ================= ambience (voice time)
amb(hall(12.9),-1.2,11.7,.24,.5,.4)
amb(wind(2.4),11.5,13.7,.20,.3,.3); amb(birds(2.4,4),11.5,13.7,.28,.3,.3); amb(engine(2.4,26,18),11.5,13.7,.12,.3,.6)
amb(factory(6.6),13.45,19.95,.16,.3,.3); amb(boil(4.4),19.75,24.1,.34,.3,.4)
amb(hall(11.9),23.9,35.8,.15,.4,.5)
amb(wind(9.3),35.6,44.8,.14,.5,.4); amb(birds(9.3,9),35.6,44.8,.20,.6,.4); amb(factory(9.3),35.6,44.8,.11,.5,.4)
amb(boil(1.9),45.2,47.1,.36,.5,.4); amb(boil(12.2),46.9,59.0,.075,.3,.5)
amb(hall(15.6),58.9,74.5,.09,.4,.4); amb(hall(7),74.4,81.4,.20,.3,.3); amb(boil(3.1),81.25,84.3,.32,.3,.3)
amb(factory(3.4),84.1,87.5,.13,.3,.3); amb(hall(7.4),87.3,94.7,.08,.4,.4); amb(hall(14.6),94.5,109.1,.15,.4,.4); amb(birds(8,8),109,117,.20,.8,3); amb(wind(8),109,117,.10,.8,3)
# ================= gestures
W=lambda t,d=.5,g=.22,lo=250,hi=3800:put('fx',whoosh(d,lo,hi),t,g)
put('fx',rev(boom(),HALL,.3),-1.15,.42); W(-.35,.9,.28); put('fx',rev(bell(880,1.0)),1.25,.09); put('fx',rev(boom(52,.8)),2.16,.26)
put('fx',riser(.75),2.3,.10)
put('fx',stampfx(1),3.02,.62,.25); put('fx',rev(bell(988,1.2)),3.06,.15,.25); put('fx',rev(bell(1319,1.2)),3.13,.11,.25)
put('fx',rewindfx(),3.5,.30)
put('fx',stampfx(0),3.9,.85,-.25); put('fx',rev(clank(140,.9),HALL,.7),3.92,.20,-.25); put('fx',beep(185,.24),3.95,.09)
W(5.35,.5,.24)
for i in range(4): put('fx',pop(560),6.0+i*.2,.16,-.3+i*.2); put('fx',flip(),6.9+i*.12,.16,-.3+i*.2)
for t in(7.35,8.0): put('fx',rev(heart(),HALL,.15),t,.44)
W(8.35,.5,.22)
for t,f in((8.62,480),(9.66,600)): put('fx',pop(f),t,.26); put('fx',rev(bell(f*1.25,1.2)),t+.03,.08)
W(11.35,1.2,.34,150,2800); W(13.35,.45,.2); put('fx',rev(boom(50,.9)),14.5,.26); put('fx',rev(clink(2100),HALL,.4),14.62,.10,.3); put('fx',rev(clink(2600),HALL,.4),14.8,.07,.3)
W(15.3,.45,.2)
for r,a in enumerate((15.9,16.6)):
    for i in range(4): put('fx',pop(600-120*(r==1 and i==2)),a+i*.16,.15,.3-i*.2)
put('fx',rev(boom(42)),17.5,.42); put('fx',beep(220,.18),17.55,.09); put('fx',beep(175,.22),17.76,.09)
W(19.65,.45,.2)
for k in range(9): put('fx',rev(flip(),ROOM,.2),20.1+k*.2,.10,.1)
put('fx',splash(),20.95,.22); put('fx',rev(boom(46,.9)),22.05,.30); put('fx',hiss(1.1),22.3,.10)
W(23.8,.5,.2); put('fx',pop(560),25.2,.22); put('fx',pencil(.8),25.35,.10,.1); put('fx',rev(bell(587,1.5)),26.2,.13); put('fx',rev(bell(880,1.5)),26.32,.08)
W(27.9,.5,.2)
for t,f in((30.13,440),(31.65,554),(33.37,659)): put('fx',pop(f),t,.26); put('fx',rev(bell(f*1.25,1.3)),t+.03,.09)
put('fx',beep(220,.14),30.92,.08); put('fx',rev(boom(46)),33.6,.28)
W(35.5,1.9,.36,150,3000)
ST=[37.75,38.71,39.71,40.4,41.09,41.99,42.73]
for i,t in enumerate(ST): W(t-.5,.5,.12,260,2600); put('fx',rev(thud(),HALL,.3),t,.16); put('fx',rev(bell([392,440,494,523,587,659,784][i],1.1)),t+.03,.10,(-.3,.3)[i%2])
put('fx',rev(thud(),HALL,.4),37.8,.20); [put('fx',rev(chop(),ROOM,.3),38.78+k*.16,.24,.2) for k in range(4)]; put('fx',boil(.6),39.75,.18); put('fx',splash(),40.42,.24,.2); [put('fx',rev(clink(2000+k*240),HALL,.4),41.12+k*.13,.11,-.2) for k in range(4)]; put('fx',hiss(.9),42.02,.20,.2); put('fx',rev(thud(),ROOM,.4),42.76,.26,-.2)
W(44.2,1.9,.50,140,4200); put('fx',riser(1.2),44.6,.18); put('fx',splash(),45.85,.42); put('fx',rev(boom(40,1.4),HALL,.4),45.88,.42)
W(46.85,.5,.18); put('fx',pencil(.8),47.3,.12); put('fx',rev(thud(),HALL,.4),47.75,.22)
for i,t in enumerate((48.3,49.4,50.3,51.75)): put('fx',pencil(.3),t-.18,.08); put('fx',pop(440+i*70),t,.24,(.3,-.3)[i%2]); put('fx',rev(bell([392,440,494,587][i],1.1)),t+.03,.08,(.3,-.3)[i%2])
W(52.5,.5,.2); put('fx',rev(boom(44)),52.85,.36)
for i in range(6): put('fx',rev(clank(420-i*22,.4),ROOM,.3),53.3+i*.3,.13,((-1)**i)*.25)
W(58.8,.5,.2)
for i in range(10): put('fx',pop(380+i*48),59.75+i*.09,.10,.4-i*.08)
for i,(t,v) in enumerate(((63.17,8),(64.89,8),(66.83,7))):
    W((62.2,63.75,65.5)[i],.4,.12)
    for k in range(v): put('fx',beep(900+k*55,.028),t-.1+k*.05,.055,-.35)
    put('fx',rev(boom(66,.8)),t+.3,.22)
W(67.7,.5,.22)
for i in range(56):
    q=(i/55)**(1/1.6); put('fx',rev(pop(300+i*13),ROOM,.15),68.12+2.7*q,.075,((-1)**i)*.35)
put('fx',riser(2.7),68.25,.20); put('fx',rev(boom(36,2.4),HALL,.5),71.0,.72); put('fx',rev(clank(160),HALL,.6),71.0,.16); put('fx',shimmer(1.2),71.05,.10)
put('fx',rev(boom(50,.9)),71.9,.24); put('fx',pop(420),72.8,.24); put('fx',rev(thud(),HALL,.4),72.8,.30)
W(74.3,.5,.22); put('fx',pencil(1.3),75.4,.13,.1); put('fx',rev(bell(784,1.3)),75.3,.10,.25); put('fx',beep(250,.12),75.88,.07,-.25)
W(77.2,.45,.2); put('fx',pop(520),77.9,.18); W(78.9,.45,.2)
for t,f in((80.0,587),(80.5,740)): put('fx',rev(thud(),ROOM,.4),t,.28); put('fx',rev(bell(f,1.4)),t+.05,.12)
W(81.15,.45,.2)
for k in range(6): put('fx',rev(flip(),ROOM,.2),81.6+k*.19,.12,.2)
put('fx',rewindfx(.6),82.72,.22,.2); put('fx',rev(bell(880,1.6)),83.3,.14); put('fx',rev(thud(),HALL,.4),83.28,.26)
W(84.05,.5,.24); put('fx',beep(1320,.06),84.85,.05); put('fx',beep(1320,.06),85.05,.05); put('fx',rev(bell(1047,1.4)),85.9,.13)
W(87.25,.45,.2)
for i in range(30): put('fx',flip(),87.62+i*.034,.07,.5-i*.033)
put('fx',rev(boom(50,.9)),89.95,.26); put('fx',riser(1.4),92.2,.15)
for i in range(16): put('fx',rev(flip(),ROOM,.2),92.4+(i)*.055,.17,.4-(i%10)*.08); put('fx',bell(523*2**([0,2,4,7,9,12,14,16,19,21,24,24,26,26,28,28][i]/12)/1.0,.35),92.45+i*.055,.035,.3)
for i,f in enumerate((587,740,880,1175)): put('fx',rev(bell(f,2.2)),93.6+i*.07,.13,-.3+i*.2)
put('fx',rev(boom(46,1.6)),93.6,.44); put('fx',shimmer(1.8),93.65,.17)
W(94.4,.5,.2); put('fx',pop(520),95.5,.2); W(96.3,.45,.2)
for i in range(30): put('fx',flip(),96.8+i*.035,.10,((-1)**i)*.4)
for t in(98.6,99.4): W(t,.45,.16,400,4200); put('fx',rev(bell(660 if t<99 else 880,1.0)),t+.05,.08)
W(99.85,.45,.2); put('fx',pop(480),100.25,.2,.3); put('fx',pop(420),100.45,.2,-.3); put('fx',rev(boom(46)),101.1,.36); put('fx',beep(220,.18),101.12,.08)
W(101.9,.45,.2)
for t in(103.55,104.3): put('fx',rev(heart(),HALL,.15),t,.36)
put('fx',rev(boom(48,.9)),104.5,.24); W(105.02,.35,.30,700,5200); put('fx',rev(chop(),HALL,.4),105.3,.22)
W(105.6,.6,.26); put('fx',rev(bell(587,1.6)),105.9,.11); put('fx',rev(bell(880,1.8)),106.7,.13); put('fx',stampfx(1),107.85,.55,-.15); put('fx',rev(bell(1175,1.8)),107.92,.13)
W(108.85,.7,.24)
for i,f in enumerate((392,494,587,784,988)): put('fx',rev(bell(f,2.6)),109.35+i*.13,.10,-.4+i*.2)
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
seq=[(-1.2,Dm),(3.0,F),(3.9,A),(5.5,Gm),(8.5,A),(11.6,Bb),(15.5,Gm),(17.5,A),(19.9,Gm),(22,A),(24,Dm),(26.2,F),(30.1,Bb),(33.4,C),(35.7,F),(40.0,C),(44.4,Gm),(46.9,Dm),(50.3,Gm),(52.7,A),(56,Bb),(59,F),(62.2,Dm),(65.5,Gm),(67.9,A),(71,Bb),(74.5,F),(77.4,C),(79.1,Bb),(81.4,C),(84.3,Dm),(87.5,Gm),(90,A),(93.6,F),(96.5,Bb),(100,Gm),(102.2,A),(105.8,Bb),(107.8,C),(109.3,F),(113,[53,57,60,65,72]),(117,None)]
for (a,ch),(b,_) in zip(seq,seq[1:]):
    d=b-a+1.4; x=pad(ch,d,1.0 if a<93 else 1.12); q=np.arange(len(x)); x=x*(np.clip(q/(1.2*SR),0,1)*np.clip((len(x)-q)/(1.4*SR),0,1))[:,None]; put('mus',x,a,.9)
    root=note(ch[0]-12); 
    if 11<a<108:
        for q in np.arange(a,b-.05,.6): t=t_(.5); put('mus',np.sin(2*np.pi*root*t)*np.exp(-t*8)*np.clip(t*200,0,1),q,.12)
        for k,q in enumerate(np.arange(a,b-.05,.3)): t=t_(.5); f=note(ch[1:][k%(len(ch)-1)]+12); put('mus',np.sin(2*np.pi*f*t)*np.exp(-t*11)*np.clip(t*500,0,1),q,.022,.4*(-1)**k)
# ================= mix
subprocess.run(['ffmpeg','-v','error','-y','-i','../../ep4/voice-raw.mp3','-af','highpass=f=70,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=-22dB:ratio=2.2:attack=8:release=140:makeup=1.5,volume=4.5dB,alimiter=limit=0.9','-ar','48000','-ac','1','v.wav'],check=True)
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
