import parselmouth,numpy as np,wave,json,subprocess
SR=44100; x=parselmouth.Sound('8a.wav').values[0]; n=441
rms=lambda x:np.array([20*np.log10(np.sqrt(np.mean(x[i:i+n]**2))+1e-9) for i in range(0,len(x)-n,n)])
r=rms(x); v=np.where(r>-45)[0]; a=max(0,v[0]*441-1300); b=min(len(x),v[-1]*441+3500); y=x[a:b]*10**((-20-np.mean(r[r>-35]))/20); f=400; y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
w=wave.open('8t.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((np.clip(y,-.99,.99)*32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','8t.wav','-af','atempo=1.08,highpass=f=70,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=400:t=q:w=1.2:g=-1.5,equalizer=f=3500:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,loudnorm=I=-14:TP=-1.5:LRA=7','-ar','44100','cta.wav'],check=True)
rd=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32)
act=lambda z:(lambda q:np.mean(q[q>-35]))(rms(z)); m=rd('lupus-instagram-amal.mp3'); c=rd('cta.wav'); g=act(m)-act(c); print('gain to match dB %.2f'%g,'len %.2f'%(len(c)/SR),'trim',round(a/SR,2))
S0=52.8; T=lambda w:round(S0+(w-a/SR)/1.08,3)
W=dict(zuri=T(1.44),nahnu=T(2.72),kum=T(3.68),iza=T(4.44),like=T(6.95),com=T(8.35),share=T(9.04),end=T(11.28)); print(W)
open('../anim/ctaw.js','w').write('window.CTAW='+json.dumps(W)); json.dump(dict(W,g=float(g),s0=S0),open('../anim/ctaw.json','w'))
