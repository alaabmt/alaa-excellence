# python sync.py video.mp4 : position of the narration and the closing call inside the finished file
import subprocess,sys,json,numpy as np
from scipy.signal import fftconvolve
rd=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','8000','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
T=json.load(open('../voice/tl.json')); L=T.get('last',10); DL=T[str(L)]['s']-43.234; import os
m=rd(sys.argv[1]); v=rd('../voice/amal.wav' if os.path.exists('../voice/amal.wav') else '../voice/amal3.wav'); c=rd('../../ig/cta.wav')
l0=min(80,len(v)//8000-12)  # short episodes end before 90 s
for n,x,exp in (('start',v[:80000],2.0),('mid',v[45*8000:55*8000],47.0),('late',v[l0*8000:(l0+10)*8000],l0+2.0),('cta',c,2+52.8+1+DL)):
    r=fftconvolve(m,x[::-1]); print(n,'offset error ms',round(((r.argmax()-len(x)+1)/8000-exp)*1000,1))
print('duration',round(len(m)/8000,2))
