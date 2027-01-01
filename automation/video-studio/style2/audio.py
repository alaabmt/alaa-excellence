# Effects matched to the acting. Usage: python3 motion_audio.py <1|2|3>  -> fx.wav
import sys, os, numpy as np, wave
n=int(sys.argv[1]);STORY=os.environ.get('STORY');HERE=os.path.dirname(os.path.abspath(__file__))
V={'salem':{1:47.1,2:44.9,3:54.7},'warfarin':{3:109.2},'nasser':{3:102.8},'maha':{3:141.9},'victim':{3:41.2},'noura':{3:51.72},'mind':{3:{'parents':53.02,'overthink':51.77,'emotion':48.22,'chase':45.98,'strong':49.68,'survival':54.67}.get(os.environ.get('FILM'))}}.get(STORY,{1:36.52,2:42.55,3:41.8})[n]
sr=44100;N=int((V+3.6)*sr);b=np.zeros(N);r=np.random.default_rng(4)
def add(t,x,v):
    i=int(t*sr);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*v
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
T=lambda d:np.arange(int(d*sr))/sr
def step(t,v=.5): q=T(.12);add(t,(np.sin(2*np.pi*(95-250*q)*q)+lp(r.normal(size=len(q)),14))*np.exp(-q*42),v)
def thud(t,v=1): q=T(.7);add(t,np.sin(2*np.pi*(38*q+5*(1-np.exp(-q*14))))*np.exp(-q*6),v)
def whoosh(t,d=.35,v=.6): q=T(d);add(t,lp(r.normal(size=len(q)),9)*np.sin(np.pi*q/d)**2,v)
def click(t,f=1900,v=.35): q=T(.06);add(t,np.sin(2*np.pi*f*q)*np.exp(-q*85),v)
def pop(t,v=.5): q=T(.12);add(t,np.sin(2*np.pi*(420+1500*q)*q)*np.exp(-q*34),v)
def ding(t,v=.35): q=T(.8);add(t,(np.sin(2*np.pi*1046*q)+.5*np.sin(2*np.pi*1568*q))*np.exp(-q*6),v)
def buzz(t,v=.4): q=T(.3);add(t,np.sign(np.sin(2*np.pi*130*q))*np.exp(-q*9)*.5,v)
def steps(a,z,gap,v=.5):
    for t in np.arange(a,z,gap): step(t,v)
def heart(a,z):
    for t in np.arange(a,z,.62): thud(t,.3);thud(t+.17,.2)
if STORY: exec(open(f'{HERE}/../{STORY}/cues.py').read())
else:
    if n==1:
        steps(.15,1.7,.27);whoosh(1.75,.3,.4);click(2.42,900,.3);click(2.9,300,.5);whoosh(2.95,.25,.8);thud(3.12,1.3)
        whoosh(6.95,.4,.4);click(7.95,700,.4);whoosh(9.1,.3,.6)
        for i in range(12): click(9.0+i*.16,2400,.12)
        pop(10.9)
        for t in (14.7,15.1,15.5,15.9): pop(t,.4)
        steps(18.3,20.0,.24,.3)
        for i in range(8): click(18.25+i*.23,2400,.14)
        pop(20.85);ding(22.15);pop(23.65);ding(25.05,.25);ding(25.3,.25)
        steps(26.2,27.6,.42,.45);thud(27.66,.8);thud(28.99,.8);step(28.3,.4)
        for i in range(9): click(30.84+i*.083,1500+r.integers(0,900),.22)
        click(31.39,1100,.5);click(31.76,1100,.5);whoosh(32.1,.3,.4)
        steps(32.88,33.85,.18,.8);thud(33.85,.7);whoosh(33.85,.3,.7);steps(35.2,35.75,.16,.7);thud(35.6,1.3);heart(34,36.4)
    if n==2:
        thud(.1,1.1);heart(.3,2.3);thud(1.2,.9)
        for t in np.arange(2.42,3.4,.09): click(t,500+r.integers(0,200),.12)
        steps(2.45,3.4,.17,.6);thud(3.42,.6);steps(3.0,3.75,.17,.5)
        for t in np.arange(3.5,9.9,.95): click(t,1000,.12)
        pop(8.0);whoosh(10.65,.3,.4);pop(11.5);whoosh(12.7,.25,.7);thud(12.95,1.3);buzz(13)
        steps(15.6,16.1,.24);whoosh(15.8,.3,.6);thud(16.15,.6);pop(18.8);pop(21.15);ding(21.5)
        for i in range(10): whoosh(26+i*.32,.3,.2);click(26.66+i*.32,1300,.25)
        for i in range(8): whoosh(30.4+i*.13+(.2 if i>3 else 0),.3,.35)
        thud(31.2,.6);steps(33.7,34.4,.19,.6);ding(33.95,.5);pop(37.95);thud(41.02,1.1);buzz(41.05)
    if n==3:
        whoosh(1.4,.25,.6);thud(1.6,.8);pop(6.9);pop(8.95);pop(12);click(13,1700,.7);click(13.03,900,.6);click(13.9,1100,.3)
        ding(15,.3);whoosh(16.7,.25,.5);buzz(16.92,.6);thud(16.92,.7);pop(19.8);pop(20.75);click(18.7,1200,.3)
        ding(22.9,.5);pop(24.65);pop(28.65);ding(29.1,.4);whoosh(31.2,.3,.6);thud(31.5,.7)
        steps(34.1,36.5,.36,.45);whoosh(38.6,.4,.5);whoosh(39.1,.4,.4);ding(40.05,.5)
for i in range(3): pop(V+.15+i*.12)
b=np.tanh(b*.8)*.8
w=wave.open('fx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((b*32767).astype('<i2').tobytes());w.close()
