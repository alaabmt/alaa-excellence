import numpy as np,sys
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
sr,v=wavfile.read('v.wav'); v=v.astype(float)/32768
V=np.zeros(int(sr*118.2)); i=int(1.2*sr); V[i:i+len(v)]=v[:len(V)-i]
gaps=[(11.2,11.6),(23.2,24.05),(35.0,35.7),(43.6,44.3),(58.1,58.9),(73.8,74.5),(83.9,84.6),(94.2,94.9),(108.7,109.4)]
for n in sys.argv[1:]:
    _,m=wavfile.read(n); m=m.astype(float)/32768; m=m.mean(1) if m.ndim>1 else m
    print(n,[round(db(m[int((a+1.2)*sr):int((b+1.2)*sr)]),1) for a,b in gaps])
print('voice',[round(db(V[int((a+1.2)*sr):int((b+1.2)*sr)]),1) for a,b in gaps],'speech',round(db(V[np.abs(V)>.02]),1))
