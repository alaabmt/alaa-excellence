import numpy as np, wave
SR=44100; D=57.45; N=int(SR*D); r=np.random.default_rng(12)
mus=np.zeros(N); fx=np.zeros(N); T=np.arange(N)/SR
def x(d): return np.arange(int(d*SR))/SR
def smooth(s,k): return np.convolve(s,np.ones(k)/k,'same')
def put(buf,at,sig):
    a=int(at*SR); n=min(len(sig),N-a)
    if n>0: buf[a:a+n]+=sig[:n]
f=lambda m:440*2**((m-69)/12)
def pad(at,d,m,amp):
    t=x(d+1.2); env=np.minimum(t/1.2,1)*np.clip((d+1.2-t)/1.2,0,1)
    put(mus,at,amp*env*(np.sin(2*np.pi*f(m)*t)+.5*np.sin(2*np.pi*f(m)*1.004*t)+.15*np.sin(4*np.pi*f(m)*t)))
def piano(at,m,amp):
    t=x(2.6); put(mus,at,amp*np.minimum(t/.008,1)*np.exp(-t*1.9)*(np.sin(2*np.pi*f(m)*t)+.3*np.sin(4*np.pi*f(m)*t)*np.exp(-t*3)+.1*np.sin(6*np.pi*f(m)*t)*np.exp(-t*5)))
BAR=4.0
for i in range(int(D/BAR)+1):
    s=i*BAR
    ch=([50,53,57],[46,50,53],[43,46,50],[45,49,52])[i%4] if s<52 else ([53,57,60],[50,53,57])[i%2]
    for m in ch: pad(s,BAR,m,.05)
    pad(s,BAR,ch[0]-12,.07)
    for k,(beat,deg) in enumerate([(0,2),(1.5,1),(2.5,0)]): piano(s+beat,ch[deg]+24,.09 if s<52 else .12)
def thud(fr,amp,d=.35): t=x(d); return amp*(np.sin(2*np.pi*fr*t*(1-t))*np.exp(-t*14)+smooth(r.standard_normal(len(t)),30)*np.exp(-t*28))
def whoosh(d,amp,k=25): t=x(d); return amp*smooth(r.standard_normal(len(t)),k)*np.sin(np.pi*t/d)**2*3
def drip(amp): t=x(.18); return amp*np.sin(2*np.pi*(900*t+2600*t*t))*np.exp(-t*26)
def splash(amp): t=x(.9); return amp*smooth(r.standard_normal(len(t)),5)*np.exp(-t*5)*np.minimum(t/.01,1)
for at in r.uniform(1.8,29,46): put(fx,at,drip(.09))
put(fx,0.1,whoosh(2.6,.5,40)); put(fx,2.75,splash(.8)); put(fx,2.75,thud(70,.8,.6))
put(fx,3.2,thud(180,.5,.2)); put(fx,4.4,whoosh(1.9,.25,80))
put(fx,10.7,thud(60,.7,.6))
for i in range(5): put(fx,15.35+i*.42,thud(130,.14,.15))
t=x(2.6); put(fx,15.2,smooth(r.standard_normal(len(t)),90)*np.sin(np.pi*t/2.6)**2*.8)
put(fx,17.5,thud(90,.5,.5))
for i in range(4): put(fx,18.9+i*.33,thud(75,.3/(1+i*.5),.3))
t=x(3.4); put(fx,20.3,smooth(r.standard_normal(len(t)),120)*np.sin(np.pi*t/3.4)**2*.9)
for at in (22.1,23.0): put(fx,at,thud(52,.45,.3)); put(fx,at+.28,thud(52,.3,.3))
put(fx,26.05,splash(.35)); put(fx,26.05,thud(300,.25,.2))
put(fx,26.9,whoosh(1.1,.45,30))
for k in (0,.09,.2): put(fx,28.42+k,thud(220,.18,.15))
put(fx,29.4,thud(65,.8,.7))
t=x(.9); put(fx,27.9,.06*np.sin(2*np.pi*1175*t)*np.exp(-t*4))
put(fx,36.8,thud(120,.3)); put(fx,37.55,thud(55,.9,.7))
put(fx,41.3,whoosh(.25,.4,6)); put(fx,43.45,thud(100,.4)); put(fx,44.2,thud(60,.7,.5))
for at in (45.2,45.9,46.8,47.6): put(fx,at,splash(.22))
put(fx,49.9,thud(70,.3,.4)); put(fx,51.8,thud(55,1.0,.8))
t=x(1.6); put(fx,55.85,.07*(np.sin(2*np.pi*698*t)+np.sin(2*np.pi*880*t)+np.sin(2*np.pi*1047*t))*np.exp(-t*2))
for name,buf,peak in (('rmusic',mus,.7),('rsfx',fx,.8)):
    b=buf*np.clip(T/.4,0,1)*np.clip((D-T)/.8,0,1); b=b/np.abs(b).max()*peak
    with wave.open(name+'.wav','wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((b*32767).astype('<i2').tobytes())
