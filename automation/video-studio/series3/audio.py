# Quiet effects and the series signature: python3 audio.py <1|2|3> -> fx.wav
import sys, wave
import numpy as np
n=int(sys.argv[1]); SR=44100; V={1:50.09,2:52.94,3:50.02}[n]; D=V+3.5
N=int(SR*D); r=np.random.default_rng(12); fx=np.zeros(N)
def x(d): return np.arange(int(d*SR))/SR
def put(at,sig):
    a=int(at*SR); m=min(len(sig),N-a)
    if m>0: fx[a:a+m]+=sig[:m]
def tone(at,m,amp,d=1.0,k=4.5):
    f=440*2**((m-69)/12); t=x(d); put(at,amp*np.minimum(t/.008,1)*np.exp(-t*k)*(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)))
def sting(at,amp):
    for i,m in enumerate((74,81,86)): tone(at+i*.13,m,amp,1.0)
def pop(at): tone(at,84,.16,.18,22)
def thud(at,f=55,amp=.6): t=x(.7); put(at,amp*np.sin(2*np.pi*f*t*(1-t*.5))*np.exp(-t*8))
sting(0,.3); sting(V+.15,.5)
for a in {1:[13.4],2:[17.0,33.4,34.6,36.5,37.9,39.0,43.0],3:[]}[n]: pop(a)
for a in {1:[48.3],2:[0.05],3:[7.1]}[n]: thud(a)
for a in {1:[],2:[31.6],3:[28.3,36.4]}[n]: tone(a,79,.14,1.4,3); tone(a+.1,86,.1,1.4,3)
for i in range(3): pop(V+.15+i*.12)
b=fx*np.clip((D-x(D)[:N])/.3,0,1); b=b/np.abs(b).max()*.6
with wave.open('fx.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((b*32767).astype('<i2').tobytes())
