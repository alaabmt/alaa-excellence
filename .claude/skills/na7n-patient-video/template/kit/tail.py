PUT=put
def put(b,x,t,g=1,pan=0): PUT(b,x,t+DL,g,pan)
# ---- 7 dawn (43.23-end)
put(fx,whoosh(.9,300,3000,.5),42.85,.13); put(bed,wind(9,700,1)*env(9,.8,4),43.0,.045)
def bird(f,k): 
    x=np.zeros(int(.9*SR)); 
    for j in range(k): d=rg.uniform(.05,.11); y=sweep(d,f*rg.uniform(.9,1.2),f*rg.uniform(1.1,1.5))*env(d,.012,.03); i=int(j*.13*SR); x[i:i+len(y)]+=y
    return x
for t0,f,k,p in((43.35,2900,4,-.7),(44.3,3500,3,.7),(45.3,2700,5,-.4),(46.7,3300,3,.6),(48.6,2900,4,-.6),(50.2,3500,3,.5),(51.6,2800,4,-.3)): put(bed,bird(f,k),t0,.030,p)
put(fx,flutter(1.7,10)*env(1.7,.2,.7),43.3,.06,.3); put(fx,shimmer(.7,1050,9),44.45,.05); put(fx,whoosh(.6,700,2600,.45),45.62,.13)
for i in range(7): put(fx,pop(700+i*45,.07),46.02+i*.16,.055,.3)
put=PUT
for t0 in [-.06]+[x-.06 for x in [cut(k) for k in range(2,NL)]+[S0(NL),45.75+DL,CTN]]: put(fx,whoosh(.62,260,1700,.45),t0,.13); put(fx,lp(whoosh(.7,180,700,.5),900),t0,.09)
# ---- cover and closing call
put(fx,bell(440,2.4,.5),-1.95,.13,-.2); put(fx,bell(659.3,2.4,.5),-1.80,.10,.2); put(fx,crackle(2.0,40)*env(2.0,.1,.4),-1.98,.05,.3); put(fx,shimmer(.5,880,8),-1.5,.04)
put(fx,whoosh(.8,240,1500,.55),CTN+.15,.13); put(fx,lp(thud(.7),900),CTN+.9,.13)
for k in range(12): put(fx,lp(pop(900+40*(k%3),.05),5000),W['nahnu']+k*(W['kum']-W['nahnu']+.35)/12,.05,(-1)**k*.2)
put(fx,bell(784,1.6,.5),W['kum']+.42,.08)
put(fx,whoosh(.6,1500,350,.4),W['iza']-.05,.09)
for i,p in enumerate((.5,0,-.5)): put(fx,pop(480+i*70,.12),W['iza']+.37+i*.15,.09,p)
put(fx,pop(420,.18),W['like'],.17,.5); put(fx,bell(880,1.4,.5),W['like']+.03,.09,.5); put(fx,bell(1108.7,1.4,.5),W['like']+.12,.07,.5)
for k in range(3): put(fx,pop(620+k*90,.09),W['com']+k*.11,.12,0)
put(fx,bell(987.8,1.4,.5),W['com']+.03,.06)
put(fx,whoosh(.7,500,2600,.5),W['share']+.1,.13,-.4); put(fx,flutter(1.8,10)*env(1.8,.2,.8),W['share']+.3,.05,-.2); put(fx,bell(1174.7,1.5,.5),W['share']+.14,.07,-.5)
put(fx,shimmer(.9,1050,11),W['end']+.05,.06)
# ---- music: soft synthesised felt-piano + pad, tuned to the sound effects
def pad(fr,d):
    t=tt(d); L=np.zeros(len(t)); R=np.zeros(len(t))
    for f in fr:
        for h,a in((1,1),(2,.32),(3,.12),(4,.05)):
            for s,b in((-1,L),(1,R)): b+=a/len(fr)*np.sin(2*np.pi*f*h*(1+s*.0016)*t+rg.uniform(0,6)+.6*np.sin(2*np.pi*.17*t+s))
    e=env(d,1.0,1.3); return np.c_[lp(L,1500)*e,lp(R,1500)*e]
def key(f,d=2.6): t=tt(d); return norm(sum(a*np.sin(2*np.pi*f*h*t)*np.exp(-t*(1.5+h*.9)) for h,a in((1,1),(2,.38),(3,.13),(4,.06),(5,.025))))*np.minimum(1,t/.008)
M=lambda n:440*2**((n-69)/12)
Am,F_,C_,G_,Em,Dm=(45,57,60,64),(41,53,57,60),(48,60,64,67),(43,55,59,62),(40,52,55,59),(50,57,62,65)
CH=[]
for a_,b_,cs in seg:
    L_=(b_-a_)/len(cs)
    for n_,c_ in enumerate(cs): CH.append((a_+n_*L_,L_+.25,c_))
CH+=[(t0+(DC if t0>50 else DL),d,c_) for t0,d,c_ in [(43.1,2.8,(41,53,57,60)),(45.5,2.8,(43,55,59,62)),(47.9,5.9,(48,60,64,67,72)),(52.6,3.0,(41,53,57,60)),(55.4,2.8,(43,55,59,62)),(58.0,2.8,(45,57,60,64)),(60.6,4.1,(48,60,64,67,72))]]
for t0,d,c_ in CH:
    p=pad([M(n) for n in c_],d+.6); i=int((t0+OFF)*SR); n=min(len(p),N-i); mus[i:i+n]+=p[:n]*.10
    ar=list(c_[1:])+[c_[1]+12]; st=.62 if t0<cut(2)-1 else .5 if t0<S0(NL) else .46
    for k in range(int(d/st)): put(mus,key(M(ar[k%len(ar)]+(12 if t0>=S0(2) else 0))),t0+.1+k*st,.046 if t0<S0(2) else .058,(-1)**k*.25)
# ---- mix
def rd(p):
    import subprocess; b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(b,np.float32).astype(float)
vo=np.zeros(N); v=rd('../voice/amal.wav'); i=int(OFF*SR); vo[i:i+len(v)]=v
c_=rd('../../ig/cta.wav')*10**(W['g']/20); i=int((OFF+W['s0'])*SR); vo[i:i+len(c_)]+=c_
e=np.sqrt(np.maximum(0,sosfiltfilt(butter(2,5,'low',fs=SR,output='sos'),vo**2))); g=np.clip(e/.06,0,1); k=int(.12*SR); g=np.convolve(g,np.hanning(k)/np.hanning(k).sum(),'same')
fx=rev(fx,1.8,.22); mus=rev(mus,2.4,.35,2.2); fade=np.ones(N); q=int(2.2*SR); fade[-q:]=np.cos(np.linspace(0,np.pi/2,q))**2
duck=lambda a:(1-a*g)[:,None]*1.2
amb=(bed*duck(.45)*.95+fx*duck(.42)*1.0+mus*duck(.35)*.95)*fade[:,None]
mix=vo[:,None]*np.array([[1,1]])+amb; np.save('amb.npy',amb.astype(np.float32))
def w(p,x): x=np.clip(x,-.985,.985); f=wave.open(p,'wb'); f.setparams((2,2,SR,0,'NONE','')); f.writeframes((x*32767).astype('<i2').tobytes())
w('mix_raw.wav',mix/max(1,np.abs(mix).max()/.98)); w('amb.wav',amb)
act=e>.03; r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print('voice',round(r(vo[act]),1),'amb under voice',round(r(amb[act]),1),'amb in gaps',round(r(amb[~act]),1),'peak',round(np.abs(mix).max(),2))
B_=[-2,0]+[cut(k) for k in range(2,NL)]+[S0(NL),CTN,CTN+12]
for a,b in zip(B_,B_[1:]): s=slice(int((a+OFF)*SR),int((b+OFF)*SR)); print(round(a,1),'amb',round(r(amb[s]),1),'bed',round(r(bed[s]),1),'fx',round(r(fx[s]),1),'mus',round(r(mus[s]),1))

from scipy.signal import butter as _b
so=_b(4,[900,4500],'band',fs=SR,output='sos'); a=sosfilt(so,vo); m=sosfilt(so,amb.mean(1)); print('speech band 0.9-4.5k: voice',round(r(a[act]),1),'amb',round(r(m[act]),1))
wn=int(.4*SR); W_=[(round(i/SR-OFF,1),round(r(a[i:i+wn])-r(m[i:i+wn]),1)) for i in range(0,N-wn,wn) if act[i:i+wn].mean()>.6]; print('lowest speech/ambience margins (s, dB):',sorted(W_,key=lambda x:x[1])[:8])
