# python3 audio.py <trip|agreed> <voice1> <voice2> <voice3> -> mix.wav : the owner's three recordings joined, repeated line once, quiet effects, about -14 LUFS
import sys, subprocess, re
import numpy as np
s,*V=sys.argv[1:]; SR=44100
CUT={'trip':[(0,50.06),(2.62,52.94),(0,50.02)],'agreed':[(0,46.05),(2.76,48.77),(0,50.1)]}[s]
CLEAN={'trip':'highpass=f=85,highpass=f=85,afftdn=nr=14:nf=-42:tn=1,lowpass=f=12000,deesser=i=0.3','agreed':'highpass=f=80,afftdn=nr=8:nf=-45:tn=1,lowpass=f=13000'}[s]
parts=[];off=[];T=0
for f,(a,b) in zip(V,CUT):
    d=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',f'aresample=48000,{CLEAN},aresample={SR}','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4')
    d=d[int(a*SR):int(b*SR)].copy(); d=np.pad(d,(0,int(round((b-a)*SR))-len(d))); k=int(.03*SR); r=np.linspace(0,1,k); d[:k]*=r; d[-k:]*=r[::-1]
    off.append(T-a); T+=b-a; parts.append(d)
v=np.concatenate(parts); N=len(v); fx=np.zeros(N)
x=lambda d:np.arange(int(d*SR))/SR
def put(at,g):
    a=int(at*SR); m=min(len(g),N-a)
    if m>0: fx[a:a+m]+=g[:m]
def pop(at): t=x(.18); f=1046.5; put(at,.16*np.minimum(t/.008,1)*np.exp(-t*22)*np.sin(2*np.pi*f*t))
def thud(at): t=x(.7); put(at,.6*np.sin(2*np.pi*55*t*(1-t*.5))*np.exp(-t*8))
def ring(at):
    for i in range(2):
        t=x(.55); put(at+i*.85,.11*(np.sin(2*np.pi*950*t)+np.sin(2*np.pi*1200*t))*(np.sin(2*np.pi*22*t)>0)*np.minimum(t/.02,1)*np.clip((.55-t)/.05,0,1))
E={'trip':[(pop,1,[13.4]),(pop,2,[33.4,34.6,36.5,37.9,39,43]),(thud,1,[48.3])],
 'agreed':[(pop,1,[2.4,14.3,20.6,30]),(pop,2,[22,22.7,23.4,24.1,25.6,28.6,45.6,46,46.5]),(pop,3,[6.9,8,8.8]),(thud,1,[28.9]),(thud,2,[5.4]),(thud,3,[22.6]),(ring,1,[40.45])]}[s]
for f,n,ts in E:
    for t in ts: f(t+off[n-1])
m=(v+fx*.2).astype('<f4').tobytes()
run=lambda af,*o:subprocess.run(['ffmpeg','-hide_banner','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',af,*o],input=m,capture_output=True,check=True).stderr.decode()
g=0
for _ in range(3):
    af=f'volume={g:.2f}dB,alimiter=limit=0.83:level=0:attack=3:release=60'; L=float(re.findall(r'I:\s+(-[\d.]+) LUFS',run(af+',ebur128','-f','null','/dev/null'))[-1]); g+=-14-L
run(f'volume={g:.2f}dB,alimiter=limit=0.83:level=0:attack=3:release=60','mix.wav'); print(s,'length',round(N/SR,2),'gain',round(g,2),'offsets',[round(o,2) for o in off])
