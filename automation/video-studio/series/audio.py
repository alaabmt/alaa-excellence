# Light effects for one episode: python3 audio.py <1|2|3>  -> fx.wav (the narration carries its own ambience)
import sys, wave
import numpy as np
n=int(sys.argv[1]); SR=44100
V={1:57.02,2:43.27,3:47.09}[n]; C={1:1.95,2:2.5,3:2.5}[n]; D=V+C+1
N=int(SR*D); r=np.random.default_rng(12); fx=np.zeros(N)
def x(d): return np.arange(int(d*SR))/SR
def smooth(s,k): return np.convolve(s,np.ones(k)/k,'same')
def put(at,sig):
    a=int(at*SR); m=min(len(sig),N-a)
    if m>0: fx[a:a+m]+=sig[:m]
def thud(f,amp,d=.35): t=x(d); return amp*(np.sin(2*np.pi*f*t*(1-t))*np.exp(-t*14)+smooth(r.standard_normal(len(t)),30)*np.exp(-t*28))
def noise(d,amp,k): t=x(d); return amp*smooth(r.standard_normal(len(t)),k)*np.sin(np.pi*t/d)**2*3
def crack(amp): t=x(.3); return amp*r.standard_normal(len(t))*np.exp(-t*30)*(1+np.sin(2*np.pi*38*t))
def chime(at,m=81,amp=.3):
    for i,s in enumerate((0,4,7)):
        t=x(1.2); put(at+i*.09,amp*np.exp(-t*4)*np.sin(2*np.pi*440*2**((m+s-69)/12)*t))
def roar(at): put(at,thud(48,1.0,1.1)); put(at,noise(1.0,.5,45))
if n==1:
    put(0,noise(2.0,.35,14)); put(7.0,crack(.6)); roar(12.3); put(20.6,crack(.7))
    for a in (30.0,): chime(a,76,.12)
    put(34.2,noise(1.6,.3,3)); put(35.3,crack(.8)); put(35.9,thud(45,1.0,1.5)); put(35.9,noise(2.4,.8,18)); roar(38.9); roar(55.5)
elif n==2:
    put(0.05,thud(55,1.0,.9)); roar(0); put(8.6,thud(52,.4,.3)); put(8.9,thud(52,.3,.3))
    for a in (25.5,29.3): put(a,thud(90,.5))
    put(32.6,crack(.8)); put(33.1,crack(.5)); put(38.5,noise(1.6,.3,8)); put(41.2,noise(2.1,.3,3)); put(42.1,thud(40,.9,1.4))
else:
    put(1.8,crack(.7)); put(2.9,noise(1.6,.3,3)); put(24.3,crack(.8)); chime(27.6)
    for i in range(8): put(31.4+i*.2,thud(110,.35))
    chime(38.5,84)
for i in range(3): put(V+.15+i*.12,thud(520,.3,.12))
# the series signature: the same three notes open and close every video
def sting(at,amp):
    for i,m in enumerate((74,81,86)):
        t=x(.7 if i<2 else 1.1); put(at+i*.13,amp*np.minimum(t/.006,1)*np.exp(-t*5)*(np.sin(2*np.pi*440*2**((m-69)/12)*t)+.3*np.sin(4*np.pi*440*2**((m-69)/12)*t)))
sting(0,.28); sting(V+.15,.55)
b=fx*np.clip((D-x(D)[:N])/.3,0,1); b=b/np.abs(b).max()*.8
with wave.open('fx.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((b*32767).astype('<i2').tobytes())
