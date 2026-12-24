import subprocess,numpy as np
from scipy.signal import fftconvolve
rd=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','8000','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
m=rd('na7n-03-contagious-or-inherited.mp4'); v=rd('../voice/amal3.wav'); c=rd('../../ig/cta.wav')
for n,x,exp in(('start',v[:80000],2.0),('mid',v[45*8000:55*8000],47.0),('late',v[85*8000:95*8000],87.0),('cta',c,2+52.8+1+92.018-43.234)):
    r=fftconvolve(m,x[::-1]); print(n,'offset error ms',round((( r.argmax()-len(x)+1)/8000-exp)*1000,1))
