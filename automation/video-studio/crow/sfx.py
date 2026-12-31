import numpy as np, wave
SR=44100; D=97.0; out=np.zeros(int(SR*D)); r=np.random.default_rng(9)
def put(at,sig):
    a=int(at*SR); n=min(len(sig),len(out)-a); out[a:a+n]+=sig[:n]
def x(d): return np.arange(int(d*SR))/SR
def smooth(s,k): return np.convolve(s,np.ones(k)/k,'same')
def thud(f,amp,d=.3): t=x(d); return amp*(np.sin(2*np.pi*f*t*(1-t))*np.exp(-t*16)+smooth(r.standard_normal(len(t)),30)*np.exp(-t*30))
def whoosh(d,amp,k=25): t=x(d); return amp*smooth(r.standard_normal(len(t)),k)*np.sin(np.pi*t/d)**2*3
for at in (.58,1.10): put(at,thud(120,.25))
put(1.2,whoosh(.4,.5)); put(1.55,thud(85,.9,.4)); put(3.22,thud(200,.45,.2))
put(4.6,whoosh(.28,.3)); put(4.86,thud(150,.8,.4))
for k in range(3): put(4.87+k*.29,thud(900,.12/(k+1),.1))
for k in range(5): put(5.45+k*.11,whoosh(.09,.3,12))
put(5.98,thud(140,.3))
t=x(.5); put(8.55,.12*np.sin(2*np.pi*(880+600*t)*t)*np.exp(-t*7))
for k in range(8): put(10.0+k*.11,whoosh(.09,.35,12))
t=x(3.75); env=np.clip((t-.0)/.4,0,1)*np.clip((3.75-t)/.5,0,1)
put(9.45,smooth(r.standard_normal(len(t)),6)*env*.10+smooth(r.standard_normal(len(t)),150)*env*(.8+.5*np.sin(t*4))*.9)
put(11.38,whoosh(.9,.9,90)); put(11.45,thud(60,.6,.9))

for d in (16.95,):  put(d,whoosh(.35,.4,15))
put(19.3,thud(140,.25)); put(23.1,whoosh(.3,.5,14))
for k in range(9): put(23.3+k*.19,whoosh(.12,.25/(1+k*.25),14))
for d in (26.15,26.75,27.3): put(d,thud(160,.55,.35)); put(d+.02,thud(850,.09,.1))
for i in range(3): put(29.25+i*.25,thud(150,.18))
put(33.75,thud(75,.5,.5))
for i in range(1,4): put(35.5+i*.91,whoosh(.4,.35,40))
for k in range(int((41.5-39.2)*1.3)): put(39.2+k*.77,whoosh(.35,.45,40))
put(49.3,thud(90,.7,.4)); put(53.55,whoosh(.4,.3,20)); put(53.8,whoosh(1.4,.9,120)); put(54.65,thud(55,.6,.9))
for k in range(22): put(56.0+k*.08,whoosh(.12,.22,18))
for d in (59.0,59.5,60.05): put(d,whoosh(.4,.5,45))
put(60.0,thud(90,.55)); put(60.98,thud(90,.55))
put(72.85,thud(500,.25,.15)); put(73.0,whoosh(1.3,.5,60)); put(74.4,thud(60,1.0,1.0)); 
for k in range(12): put(74.45+k*.06,thud(300+(k*137)%600,.12,.15))
for k in range(5): put(75.1+k*.48,whoosh(.45,.4,50))
for k in range(3): put(77.4+k*.63,whoosh(.45,.3,50))
for d in (86.2,87.1): put(d,thud(110,.5,.35))
for i in range(5): put(87.45+i*.47,thud(70,.25,.3))
put(91.05,thud(80,.8,.5)); put(91.07,thud(420,.15,.2))
t=x(.9); put(94.5,.07*(np.sin(2*np.pi*784*t)+np.sin(2*np.pi*988*t))*np.exp(-t*3))
out=np.tanh(out)*.8
with wave.open('sfx_full.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype('<i2').tobytes())
