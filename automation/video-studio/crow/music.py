import numpy as np, wave
SR=44100; D=97.0; t=np.arange(int(SR*D))/SR; out=np.zeros_like(t)
f=lambda m:440*2**((m-69)/12)
def add(start,dur,freq,amp,att,rel,harm):
    a=int(start*SR); n=min(int((dur+rel)*SR),len(t)-a)
    if n<=0: return
    x=np.arange(n)/SR; env=np.minimum(x/att,1)*np.clip((dur+rel-x)/rel,0,1)
    w=sum(h*np.sin(2*np.pi*freq*(k+1)*x) for k,h in enumerate(harm))
    out[a:a+n]+=amp*env*w
def pluck(start,m,amp):
    a=int(start*SR); n=min(int(2.2*SR),len(t)-a)
    if n<=0: return
    x=np.arange(n)/SR; fr=f(m)
    out[a:a+n]+=amp*np.minimum(x/.006,1)*np.exp(-x*2.6)*(np.sin(2*np.pi*fr*x)+.25*np.sin(4*np.pi*fr*x)*np.exp(-x*3))
minor=[[57,60,64],[53,57,60],[55,59,62],[52,55,59]]   # Am F G Em
major=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]]   # C G Am F
BAR=4.2
for i in range(int(D/BAR)+1):
    s=i*BAR; ch=(major if s>=72 else minor)[i%4]
    for m in ch: add(s,BAR,f(m),.05,1.2,1.4,[1,.18,.05])
    add(s,BAR,f(ch[0]-12),.07,.8,1.0,[1,.1])
    for k,deg in enumerate([0,1,2,1]):
        pluck(s+k*BAR/4, ch[deg]+12, .085 if s<72 else .105)
# fire section: low rumble and crackle
rng=np.random.default_rng(4); noise=rng.standard_normal(len(t))
low=np.convolve(noise,np.ones(220)/220,'same')
env=np.clip((t-51.5)/3,0,1)*np.clip((76.5-t)/2,0,1); out+=low*env*.9
for s in rng.uniform(53,75,260):
    a=int(s*SR); n=300; out[a:a+n]+=rng.standard_normal(n)*np.exp(-np.arange(n)/45)*rng.uniform(.03,.12)
for s in [79.1,79.8,80.7,91.3,92.1,93.6,94.5]:   # fireworks
    a=int(s*SR); n=int(1.4*SR); x=np.arange(n)/SR
    out[a:a+n]+=np.convolve(rng.standard_normal(n),np.ones(60)/60,'same')*np.exp(-x*3.5)*.8
out*=np.clip(t/2,0,1)*np.clip((D-t)/2.5,0,1); out/=np.abs(out).max()/.8
with wave.open('music.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype('<i2').tobytes())
