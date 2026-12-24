import parselmouth,numpy as np,wave
SR=44100; out=[]; t=0; tl=[]
gap={1:.65,2:.5,3:.5,4:.55,5:.5,6:.6,7:.3}
def rms(x): 
    n=int(.01*SR); return np.array([20*np.log10(np.sqrt(np.mean(x[i:i+n]**2))+1e-9) for i in range(0,len(x)-n,n)])
for i in range(1,8):
    s=parselmouth.Sound(f'{i}.wav'); s=s if s.sampling_frequency==SR else s.resample(SR); x=s.values[0]
    r=rms(x); v=np.where(r>-45)[0]; a=max(0,v[0]*441-1300); b=min(len(x),v[-1]*441+3500); 
    lev=np.mean(r[r>-35]); g=10**((-20-lev)/20); y=x[a:b]*g
    f=400; y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    if i==4:
        q=(np.array([1.35,1.9])*SR).astype(int)-a; rr=rms(y[q[0]:q[1]]); m=np.argmin(np.convolve(rr,np.ones(5)/5,'same')); c=q[0]+m*441
        print('scene4 cut',round((c+a)/SR,2),'level %.0f'%rr[m]); y=np.concatenate([y[:c],np.zeros(int(.4*SR)),y[c:]])
    tl.append((i,round(t/1.08,2),round((t+len(y)/SR)/1.08,2))); print(i,'lev %.1f'%lev,'len %.2f'%(len(y)/SR)); out+=[y,np.zeros(int(gap[i]*SR))]; t+=len(y)/SR+gap[i]
z=np.concatenate(out); z=np.clip(z,-.99,.99); w=wave.open('all.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((z*32767).astype('<i2').tobytes()); print(tl)
