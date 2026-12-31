import json, os, wave
import numpy as np
SR=44100; D=60.0; N=int(SR*D); r=np.random.default_rng(12)
mus=np.zeros(N); fx=np.zeros(N); T=np.arange(N)/SR
def x(d): return np.arange(int(d*SR))/SR
def smooth(s,k): return np.convolve(s,np.ones(k)/k,'same')
SEG=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'timing.json')))
def scene_to_voice(u):   # effects are listed in scene time; cut parts have no sound
    for a,b,c,d in SEG:
        if c<=u<d: return a+(u-c)*(b-a)/(d-c)
def put(buf,at,sig):
    if buf is fx:
        at=scene_to_voice(at)
        if at is None: return
    a=int(at*SR); n=min(len(sig),N-a)
    if n>0: buf[a:a+n]+=sig[:n]
f=lambda m:440*2**((m-69)/12)
def pad(at,d,m,amp):
    t=x(d+1.2); env=np.minimum(t/1.2,1)*np.clip((d+1.2-t)/1.2,0,1)
    put(mus,at,amp*env*(np.sin(2*np.pi*f(m)*t)+.5*np.sin(2*np.pi*f(m)*1.004*t)+.15*np.sin(4*np.pi*f(m)*t)))
def piano(at,m,amp):
    t=x(2.6); put(mus,at,amp*np.minimum(t/.008,1)*np.exp(-t*1.9)*(np.sin(2*np.pi*f(m)*t)+.3*np.sin(4*np.pi*f(m)*t)*np.exp(-t*3)+.1*np.sin(6*np.pi*f(m)*t)*np.exp(-t*5)))
BAR=4.0
# the narration already carries its own bed: keep the music very quiet and the effects few
for i in range(int(D/BAR)+1):
    s=i*BAR
    ch=([50,53,57],[46,50,53],[43,46,50],[45,49,52])[i%4] if s<52 else ([53,57,60],[50,53,57])[i%2]
    for m in ch: pad(s,BAR,m,.05)
    if s>=52:
        for beat,deg in [(0,2),(1.5,1),(2.5,0)]: piano(s+beat,ch[deg]+24,.11)
def thud(fr,amp,d=.35): t=x(d); return amp*(np.sin(2*np.pi*fr*t*(1-t))*np.exp(-t*14)+smooth(r.standard_normal(len(t)),30)*np.exp(-t*28))
def noise(d,amp,k): t=x(d); return amp*smooth(r.standard_normal(len(t)),k)*np.sin(np.pi*t/d)**2*3
def crack(amp): t=x(.3); return amp*r.standard_normal(len(t))*np.exp(-t*30)*(1+np.sin(2*np.pi*38*t))
put(fx,0.05,thud(55,.9,.9)); put(fx,0,noise(3.0,.35,14))          # flood hit
put(fx,8.55,crack(.6)); put(fx,25.95,crack(.7)); put(fx,26.4,crack(.45))
put(fx,15.25,thud(48,1.0,1.1)); put(fx,15.25,noise(1.3,.55,45))   # roar
put(fx,22.0,crack(.35))                                           # heart
for at in (35.2,36.6,38.0): put(fx,at,thud(52,.45,.3)); put(fx,at+.28,thud(52,.3,.3))
put(fx,44.6,noise(3.4,.25,120)); put(fx,46.9,thud(40,.9,1.6)); put(fx,46.9,noise(1.6,.5,60))
put(fx,47.5,noise(5.5,.22,3))                                     # rain
put(fx,48.5,crack(.6)); put(fx,49.0,crack(.8)); put(fx,49.45,thud(45,1.0,1.5)); put(fx,49.45,noise(3.6,.8,18))
put(fx,66.2,thud(110,.4)); put(fx,70.9,thud(90,.4)); put(fx,80.4,thud(65,.7,.5)); put(fx,90.5,crack(.5))
for at in (96.0,96.35,96.7,97.05): put(fx,at,thud(520,.16,.12))
for name,buf,peak in (('wmusic',mus,.6),('wsfx',fx,.8)):
    b=buf*np.clip(T/.2,0,1)*np.clip((D-T)/.8,0,1); b=b/np.abs(b).max()*peak
    with wave.open(name+'.wav','wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((b*32767).astype('<i2').tobytes())
