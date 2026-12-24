"""Every sound here is synthesised from scratch (noise + oscillators). Only the narration file is a recording."""
import numpy as np, wave, json
W=json.load(open('ctaw.json'))
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve
SR=44100; OFF=2.0; T=66.7; N=int(T*SR); rg=np.random.default_rng(7)
bed=np.zeros((N,2)); fx=np.zeros((N,2)); mus=np.zeros((N,2))
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,a,o=2): return sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
def hp(x,a,o=2): return sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
def nz(d): return rg.standard_normal(int(d*SR))
def tt(d): return np.arange(int(d*SR))/SR
def env(d,a,r): 
    n=int(d*SR); e=np.ones(n); A=max(1,int(a*SR)); R=max(1,int(r*SR)); e[:A]=np.sin(np.linspace(0,np.pi/2,A))**2; e[-R:]*=np.cos(np.linspace(0,np.pi/2,R))**2; return e
def norm(x,p=1): return x/(np.abs(x).max()+1e-9)*p
def put(bus,x,t,g=1,pan=0):
    i=int((t+OFF)*SR); 
    if i<0: x=x[-i:]; i=0
    n=min(len(x),N-i); 
    if n<=0:return
    a=(pan+1)*np.pi/4; bus[i:i+n,0]+=x[:n]*g*np.cos(a)*1.2; bus[i:i+n,1]+=x[:n]*g*np.sin(a)*1.2
def lfo(d,f,lo,hi,ph=0): return lo+(hi-lo)*(.5+.5*np.sin(2*np.pi*f*tt(d)+ph))
def sweep(d,f0,f1,curve=1): u=np.linspace(0,1,int(d*SR))**curve; return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**u)/SR)
def wind(d,c=420,s=0):
    x=nz(d); a=bp(x,c*.5,c*1.3); b=bp(x,c*1.4,c*2.6); m=lfo(d,.21,0,1,s)*.6+lfo(d,.37,0,1,s+1)*.4; return norm(a*(1-m)+b*m*.8)*(.55+.45*lfo(d,.29,0,1,s+2))
def whoosh(d,f0=300,f1=2400,pk=.6):
    x=nz(d); u=np.linspace(0,1,len(x)); y=np.zeros_like(x); K=10; fs=np.geomspace(f0,f1,K)
    pos=np.interp(u,[0,pk,1],[0,K-1,K*.35]); 
    for k,f in enumerate(fs): y+=bp(x,f*.75,min(f*1.35,18000))*np.exp(-((pos-k)/1.1)**2)
    return norm(y)*np.interp(u,[0,pk,1],[0,1,0])**1.6
def boom(d=1.6,f0=110,f1=34): return norm(sweep(d,f0,f1,.35)*np.exp(-tt(d)*3.2)+.35*lp(nz(d),160)*np.exp(-tt(d)*9))
def bell(f,d=2.2,br=1):
    t=tt(d); return norm(sum(a*np.sin(2*np.pi*f*r*t+p)*np.exp(-t*k) for r,a,k,p in((1,1,2.0,0),(2.01,.45*br,3.2,1),(3.0,.22*br,5,.4),(4.17,.14*br,8,2),(5.4,.07*br,11,1))))*np.minimum(1,t/.004)
def crackle(d,dens,lo=1500,hi=7000):
    x=np.zeros(int(d*SR)); k=rg.poisson(dens*d); 
    for i in rg.integers(0,len(x)-600,k): L=rg.integers(40,500); x[i:i+L]+=rg.standard_normal(L)*np.exp(-np.arange(L)/(L*.2))*rg.uniform(.15,1)**2
    return norm(bp(x,lo,hi))
def thud(m=1): 
    d=.5; t=tt(d); f=95/m**.4; return norm(np.sin(2*np.pi*f*t*(1-.25*t))*np.exp(-t*15)+.55*lp(nz(d),900/m**.3)*np.exp(-t*38)+.25*bp(nz(d),900,3200)*np.exp(-t*60))
def pop(f=520,d=.16): t=tt(d); return norm(sweep(d,f,f*2.6,.7)*np.exp(-t*30)+.35*hp(nz(d),2500)*np.exp(-t*80))
def heart(): 
    def th(f): t=tt(.22); return np.sin(2*np.pi*f*t*(1-.8*t))*np.exp(-t*22)*np.minimum(1,t/.006)
    x=np.zeros(int(.6*SR)); a=th(58); x[:len(a)]+=a; i=int(.19*SR); b=th(70)*.65; x[i:i+len(b)]+=b; return norm(x)
def flutter(d,f=13): t=tt(d); g=np.maximum(0,np.sin(2*np.pi*f*t*(1+.06*np.sin(3*t))))**3; return norm(bp(nz(d),700,4200)*g)
def shimmer(d,base=1400,n=16,up=True):
    x=np.zeros(int((d+1.6)*SR)); sc=[0,2,4,7,9,12,14,16,19,21,24]
    for i in range(n):
        u=i/n if up else 1-i/n; f=base*2**(sc[int(u*(len(sc)-1))]/12); b=bell(f,1.5,.6)*rg.uniform(.35,1); k=int((i/n*d+rg.uniform(0,.03))*SR); x[k:k+len(b)]+=b[:len(x)-k]
    return norm(x)
def rev(x,d=1.8,wet=.25,dk=3.2):
    n=int(d*SR); out=x.copy()
    for c in(0,1): ir=rg.standard_normal(n)*np.exp(-np.arange(n)/SR*dk); ir=lp(hp(ir,220),5200); ir/=np.sqrt((ir**2).sum()); out[:,c]+=wet*fftconvolve(x[:,c],ir)[:len(x)]
    return out
# ---- 1 night (0-4.25)
put(bed,wind(5.2,380)*env(5.2,.3,1.2),0,.10)
cr=np.zeros(int(4.6*SR)); 
for k in np.arange(.1,4.2,.62):
    for j in range(4): d=.035; i=int((k+j*.052)*SR); t=tt(d); cr[i:i+len(t)]+=np.sin(2*np.pi*4350*t)*np.sin(np.pi*t/d)
put(bed,cr*env(4.6,.2,.9),0,.030,-.6); put(bed,np.roll(cr,9000)*env(4.6,.2,.9),0,.018,.7)
put(fx,crackle(4.2,26)*env(4.2,.2,.3),0,.05,.35); put(fx,whoosh(1.1,200,2600,.72),.42,.30,.2); put(fx,boom(),1.22,.55); put(fx,crackle(2.6,120)*np.exp(-tt(2.6)*.9),1.2,.13,.3); put(fx,sweep(1.6,392,349,1)*env(1.6,.05,1.2)*.5+sweep(1.6,415,370,1)*env(1.6,.05,1.2)*.5,1.25,.055)
for k in range(3): put(fx,lp(thud(.6),900),.24*(k+1),.13,.4)
for k in range(2): put(fx,lp(pop(300,.12),1800),1.75+k*.3,.07,-.4)
put(fx,whoosh(.95,250,5200,.85),3.45,.42)
# ---- 2 inside the vessel (4.25-12.18): muffled, liquid, heartbeat
hb=heart(); tk=4.55
while tk<11.9: put(bed,hb,tk,.22 if tk<9.4 else .36); tk+=.86 if tk<9.4 else .62
for t0,p in((7.75,-.4),(8.2,.4),(8.7,0),(9.0,-.1)): put(fx,pop(430+rg.uniform(-60,60),.2),t0,.24,p); put(fx,shimmer(.2,1500,5),t0+.02,.06,p)
put(fx,whoosh(.8,1800,240,.35),9.40,.26); put(fx,sweep(1.0,440,311,1)*env(1.0,.03,.7),9.5,.06)
for t0,p in((10.15,-.7),(10.72,.7),(11.25,0)): put(fx,boom(1.1,140,42),t0,.42,p*.4); put(fx,crackle(.8,170,1200,6000)*np.exp(-tt(.8)*4),t0,.10,p); put(fx,lp(thud(1.4),900),t0,.30,p)
# ---- 3 scan (12.18-20.59)
t=tt(8.6); put(bed,norm(sum(np.sin(2*np.pi*f*t+i)*a for i,(f,a) in enumerate(((55,1),(110.4,.5),(164.8,.25),(220.6,.12)))))*env(8.6,.8,.9),12.1,.055)
put(fx,whoosh(.7,3000,400,.3),12.02,.20); 
for j in range(5): 
    for q,p in((0,-.5),(1,.5)): put(fx,bell(523.25*2**([0,2,4,7,9][j]/12),1.0,.4),12.82+j*.155+q*.02,.075,p)
put(fx,shimmer(.5,1050,12),13.9,.10); put(fx,bell(293.7,1.8,.5),14.88,.15); put(fx,lp(boom(.9,90,50),300),14.88,.22)
for k in range(4): put(fx,hb,15.85+k*.42,.24)
for i,p in enumerate((-.6,0,.6)): put(fx,bell((440,523.3,659.3)[i],1.7,.5),17.5+i*.55,.10,p); put(fx,pop(380+i*60,.14),17.47+i*.55,.12,p)
for t0,p in((13.02,-.5),(13.94,.5),(14.92,.5)): put(fx,pop(620,.1),t0,.10,p)
# ---- 4 room, rain, falling stones, butterflies (20.59-27.65)
r=norm(bp(nz(6.4),900,7000)); put(bed,r*env(6.4,.35,1.5)*(.85+.15*lfo(6.4,.4,0,1)),20.4,.060); put(bed,crackle(6.0,75,2200,9000)*env(6,.3,1.8),20.5,.055)
for i,(T_,p) in enumerate(((20.62,-.3),(20.78,.3),(20.95,-.6),(21.1,.6),(21.25,-.2),(21.4,.2))): put(fx,thud(1.0+.35*(i%3)),T_+.33,.34,p); put(fx,thud(.6),T_+.55,.10,p)
put(fx,norm(lp(nz(1.1),110))*env(1.1,.6,.3),24.9,.24); put(fx,crackle(.9,45,300,2200)*env(.9,.3,.2),24.95,.12)
for n in range(6): tb=25.55+.17*n; p=(-1)**n*.5; put(fx,crackle(.22,60,500,3500)*np.exp(-tt(.22)*14),tb-.02,.09,p); put(fx,pop(520+40*n,.12),tb,.08,p); put(fx,bell(1046.5*2**([0,2,4,7,9,12][n%6]/12),1.3,.5),tb+.03,.045,p)
for k in range(5): put(fx,flutter(1.5,11+k)*env(1.5,.15,.9),25.95+k*.17,.036,rg.uniform(-.8,.8))
put(fx,wind(2.2,900)*env(2.2,.8,1.0),25.6,.10); put(fx,shimmer(1.1,1050,18),26.95,.075)
# ---- 5 storm to calm (27.65-36.92)
c=1-np.clip((tt(9.8)-2.9)/3.4,0,1); c=c*c*(3-2*c)
sea=norm(lp(nz(9.8),700))*(.45+.55*np.maximum(0,np.sin(2*np.pi*.42*tt(9.8)+.4))**1.5); put(bed,sea*env(9.8,.35,.9)*(.28+.72*c),27.4,.30)
hiss=norm(bp(nz(9.8),2000,8000))*(.2+.8*np.maximum(0,np.sin(2*np.pi*.42*tt(9.8)-.3))**3); put(bed,hiss*env(9.8,.35,.9)*(.18+.82*c),27.4,.060); put(bed,wind(6.0,520,2)*env(6,.3,2.2),27.4,.12)
put(fx,bell(784,1.8,.6),27.72,.12,-.5); put(fx,shimmer(.3,1175,6),27.74,.05,-.5); put(fx,bell(987.8,1.8,.6),28.62,.12,.5); put(fx,shimmer(.3,1318,6),28.64,.05,.5)
put(fx,whoosh(.85,400,4200,.8),29.68,.18); put(fx,boom(2.2,80,36),30.40,.36); put(fx,shimmer(1.5,880,20,False),30.42,.075); put(fx,bell(392,3,.4),30.42,.16)
for k in range(4): w=lp(nz(1.6),900)*env(1.6,.6,.9); put(bed,norm(w),32.6+k*1.05,.055,(-1)**k*.4)
for k in range(3): d=.35; put(bed,norm(bp(nz(d),250,700)*env(d,.1,.2)+.3*sweep(d,210,180)*env(d,.1,.2)),31.3+k*1.7,.028,.2)
# ---- 6 desk (36.92-43.23)
put(bed,norm(lp(nz(6.6),300))*env(6.6,.4,.6),36.8,.022); put(fx,whoosh(.5,500,1800,.4),37.0,.09)
for k in range(8): d=.018; put(bed,hp(nz(d),3500)*np.exp(-tt(d)*300),36.95+k*.8,.05,-.4)
put(fx,whoosh(.8,350,1500,.45),38.0,.09,.5)
def scratch(d):
    x=bp(nz(d),2300,7200)*.7+bp(nz(d),700,1600)*.35; t=tt(d); st=np.abs(np.sin(2*np.pi*4.6*t+.7*np.sin(9*t)))**.7*(.6+.4*np.sin(2*np.pi*1.7*t)); return norm(x*st)*env(d,.03,.05)
put(fx,lp(thud(.5),1800),40.29,.10,.4); put(fx,scratch(1.42),40.30,.085,.2); put(fx,scratch(.70),41.92,.055,.1); put(fx,lp(thud(.5),1800),42.62,.09)
put(fx,bell(880,1.6,.5),42.72,.09); put(fx,bell(1318.5,1.6,.5),42.76,.07)
# ---- 7 dawn (43.23-end)
put(fx,whoosh(.9,300,3000,.5),42.85,.13); put(bed,wind(9,700,1)*env(9,.8,4),43.0,.045)
def bird(f,k): 
    x=np.zeros(int(.9*SR)); 
    for j in range(k): d=rg.uniform(.05,.11); y=sweep(d,f*rg.uniform(.9,1.2),f*rg.uniform(1.1,1.5))*env(d,.012,.03); i=int(j*.13*SR); x[i:i+len(y)]+=y
    return x
for t0,f,k,p in((43.35,2900,4,-.7),(44.3,3500,3,.7),(45.3,2700,5,-.4),(46.7,3300,3,.6),(48.6,2900,4,-.6),(50.2,3500,3,.5),(51.6,2800,4,-.3)): put(bed,bird(f,k),t0,.030,p)
put(fx,flutter(1.7,10)*env(1.7,.2,.7),43.3,.06,.3); put(fx,shimmer(.7,1050,9),44.45,.05); put(fx,whoosh(.6,700,2600,.45),45.62,.13)
for i in range(7): put(fx,pop(700+i*45,.07),46.02+i*.16,.055,.3)
for t0 in(-.06,52.64,12.12,20.53,27.59,36.86,43.17,45.70): put(fx,whoosh(.62,260,1700,.45),t0,.15); put(fx,lp(whoosh(.7,180,700,.5),900),t0,.10)
# ---- cover and closing call
put(fx,bell(440,2.4,.5),-1.95,.13,-.2); put(fx,bell(659.3,2.4,.5),-1.80,.10,.2); put(fx,crackle(2.0,40)*env(2.0,.1,.4),-1.98,.05,.3); put(fx,shimmer(.5,880,8),-1.5,.04)
put(fx,whoosh(.8,240,1500,.55),52.85,.13); put(fx,lp(thud(.7),900),53.6,.13)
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
CH=[(0,4.6,(45,57,60,64)),(4.2,4.4,(41,53,57,60)),(8.3,4.2,(40,52,55,59)),(12.1,4.4,(45,57,60,64)),(16.2,4.6,(43,55,59,62)),(20.5,2.8,(45,57,60,64)),(22.9,2.9,(41,53,57,60)),(25.4,2.7,(48,60,64,67)),(27.6,3.2,(45,57,60,64)),(30.3,3.3,(48,60,64,67)),(33.1,4.2,(41,53,57,60,64)),(36.8,3.4,(43,55,59,62)),(39.8,3.7,(45,57,60,64)),(43.1,2.8,(41,53,57,60)),(45.5,2.8,(43,55,59,62)),(47.9,4.9,(48,60,64,67,72)),(52.6,3.0,(41,53,57,60)),(55.4,2.8,(43,55,59,62)),(58.0,2.8,(45,57,60,64)),(60.6,4.1,(48,60,64,67,72)),(-2,2.2,(45,57,60,64))]
for t0,d,c_ in CH:
    p=pad([M(n) for n in c_],d+.6); i=int((t0+OFF)*SR); n=min(len(p),N-i); mus[i:i+n]+=p[:n]*.105
    if t0>=20 or t0<1 or 12<t0<20:
        ar=list(c_[1:])+[c_[1]+12]; st=.62 if t0<43 else .46
        for k in range(int(d/st)): put(mus,key(M(ar[k%len(ar)]+(12 if t0>=25 else 0))),t0+.1+k*st,.050 if t0<25 else .066,(-1)**k*.25)
# ---- mix
def rd(p):
    import subprocess; b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(b,np.float32).astype(float)
vo=np.zeros(N); v=rd('../ig/lupus-instagram-amal.mp3'); i=int(OFF*SR); vo[i:i+len(v)]=v
c_=rd('../ig/cta.wav')*10**(W['g']/20); i=int((OFF+W['s0'])*SR); vo[i:i+len(c_)]+=c_
e=np.sqrt(np.maximum(0,sosfiltfilt(butter(2,5,'low',fs=SR,output='sos'),vo**2))); g=np.clip(e/.06,0,1); k=int(.12*SR); g=np.convolve(g,np.hanning(k)/np.hanning(k).sum(),'same')
fx=rev(fx,1.8,.22); mus=rev(mus,2.4,.35,2.2); fade=np.ones(N); q=int(2.2*SR); fade[-q:]=np.cos(np.linspace(0,np.pi/2,q))**2
duck=lambda a:(1-a*g)[:,None]*1.2
amb=(bed*duck(.45)*.95+fx*duck(.42)*1.0+mus*duck(.35)*.95)*fade[:,None]
mix=vo[:,None]*np.array([[1,1]])+amb; np.save('amb.npy',amb.astype(np.float32))
def w(p,x): x=np.clip(x,-.985,.985); f=wave.open(p,'wb'); f.setparams((2,2,SR,0,'NONE','')); f.writeframes((x*32767).astype('<i2').tobytes())
w('mix_raw.wav',mix/max(1,np.abs(mix).max()/.98)); w('amb.wav',amb)
act=e>.03; r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print('voice',round(r(vo[act]),1),'amb under voice',round(r(amb[act]),1),'amb in gaps',round(r(amb[~act]),1),'peak',round(np.abs(mix).max(),2))
for a,b in((0,4.25),(4.25,12.18),(12.18,20.59),(20.59,27.65),(27.65,36.92),(36.92,43.23),(43.23,52.7),(52.7,64.7),(-2,0)): s=slice(int((a+OFF)*SR),int((b+OFF)*SR)); print(a,'amb',round(r(amb[s]),1),'bed',round(r(bed[s]),1),'fx',round(r(fx[s]),1),'mus',round(r(mus[s]),1))

from scipy.signal import butter as _b
so=_b(4,[900,4500],'band',fs=SR,output='sos'); a=sosfilt(so,vo); m=sosfilt(so,amb.mean(1)); print('speech band 0.9-4.5k: voice',round(r(a[act]),1),'amb',round(r(m[act]),1))
wn=int(.4*SR); W_=[(round(i/SR-OFF,1),round(r(a[i:i+wn])-r(m[i:i+wn]),1)) for i in range(0,N-wn,wn) if act[i:i+wn].mean()>.6]; print('lowest speech/ambience margins (s, dB):',sorted(W_,key=lambda x:x[1])[:8])
