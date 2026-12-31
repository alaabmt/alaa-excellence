# Effects for the motion sample: steps, handover, falls, pills and a heartbeat.
import numpy as np, wave
sr=44100;N=int(15.62*sr);b=np.zeros(N);r=np.random.default_rng(4)
def add(t,x,v):
    i=int(t*sr);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*v
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
T=lambda d:np.arange(int(d*sr))/sr
def step(t,v=.5): q=T(.12);add(t,(np.sin(2*np.pi*(95-250*q)*q)+lp(r.normal(size=len(q)),14))*np.exp(-q*42),v)
def thud(t,v=1): q=T(.7);add(t,np.sin(2*np.pi*(38*q+5*(1-np.exp(-q*14))))*np.exp(-q*6),v)
def whoosh(t,d=.35,v=.6): q=T(d);add(t,lp(r.normal(size=len(q)),9)*np.sin(np.pi*q/d)**2,v)
def click(t,f=1900,v=.35): q=T(.06);add(t,np.sin(2*np.pi*f*q)*np.exp(-q*85),v)
for t in [.15,.42,.67,.93,1.2,1.5]: step(t)
whoosh(1.75,.3,.4);click(2.42,900,.3);click(2.9,300,.5);whoosh(2.95,.25,.8);thud(3.12,1.3)
for t in [5.3,5.75,6.2,6.55]: step(t,.45)
thud(6.76,.8);thud(8.09,.8);step(7.4,.4)
for i in range(9): click(9.94+i*.083,1500+r.integers(0,900),.22)
for t in [10.49,10.86]: click(t,1100,.5)
whoosh(11.2,.3,.4)
for t in [11.98,12.15,12.33,12.5,12.69,12.88]: step(t,.8)
thud(12.95,.7);whoosh(12.95,.3,.7)
for t in [14.3,14.46,14.62,14.8]: step(t,.7)
thud(14.7,1.3)
for t in np.arange(13.1,15.5,.62): thud(t,.35);thud(t+.17,.25)
b=np.tanh(b*.8)*.8
w=wave.open('fx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((b*32767).astype('<i2').tobytes());w.close()
