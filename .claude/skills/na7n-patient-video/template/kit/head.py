"""Every sound here is synthesised from scratch (noise + oscillators). Only the narration file is a recording."""
import numpy as np, wave, json
W=json.load(open('ctaw.json'))
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve
SR=44100; OFF=2.0; TLJ=json.load(open('../voice/tl.json')); T=TLJ['T']; N=int(T*SR); rg=np.random.default_rng(7)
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

TL=json.load(open('../voice/tl.json')); wd=lambda i,k: TL[str(i)]['w'][k][1]; E=lambda i: TL[str(i)]['e']; S0=lambda i: TL[str(i)]['s']; NL=TL['last']; DL=TL[str(NL)]['s']-43.234
DC=DL+1; CTN=52.7+DC; W['g']=TL['gain_cta']
for k in list(W):
    if isinstance(W[k],(int,float)) and k!='g': W[k]+=DC

def click(m=1): return norm(.8*lp(thud(.5*m),2600)+.5*np.pad(pop(700,.1),(0,int(.5*SR)-int(.1*SR))))
def lock(t,p=0,g=1): put(fx,click(),t,.26*g,p); put(fx,bell(587.3,1.5,.5),t+.02,.08*g,p); put(fx,bell(880,1.5,.5),t+.09,.07*g,p); put(fx,shimmer(.25,1175,6),t+.04,.035*g,p)
def paper(d=.5): return whoosh(d,900,4200,.4)
def scratch(d):
    x=bp(nz(d),2300,7200)*.7+bp(nz(d),700,1600)*.35; t=tt(d); st=np.abs(np.sin(2*np.pi*4.6*t+.7*np.sin(9*t)))**.7*(.6+.4*np.sin(2*np.pi*1.7*t)); return norm(x*st)*env(d,.03,.05)
def tick(f=2600): t=tt(.05); return norm(np.sin(2*np.pi*f*t)*np.exp(-t*160)+.4*hp(nz(.05),3500)*np.exp(-t*260))
def pour(d):
    x=norm(bp(nz(d),350,1400))*(.5+.5*np.abs(np.sin(2*np.pi*9*tt(d)+2*np.sin(5*tt(d)))))
    for k in range(int(d*14)): i=int(rg.uniform(0,d-.1)*SR); b=sweep(.07,rg.uniform(380,700),rg.uniform(800,1300))*env(.07,.005,.05); x[i:i+len(b)]+=b[:len(x)-i]*.5
    return norm(x)*env(d,.05,.2)
def cloth(): return norm(bp(nz(.22),300,2200))*env(.22,.04,.14)
M0=lambda n:440*2**((n-69)/12)
cut=lambda i:S0(i)-.25

def B(i,k,f=523.3,g=.07,p=0,u=430): put(fx,pop(u,.14),wd(i,k)-.1,.12,p); put(fx,bell(f,1.6,.5),wd(i,k)-.07,g,p)
def ring2(t,g=.022,p=0): x=(np.sin(2*np.pi*440*tt(.5))+np.sin(2*np.pi*480*tt(.5)))*env(.5,.02,.06); put(fx,norm(lp(x,1600)),t,g,p)
def low(t,g=.18): put(fx,lp(thud(1.0),700),t,g)
def charge(t,d=1.0,up=1,g=.03,p=0): put(fx,sweep(d,262 if up else 523,523 if up else 196,1)*env(d,.08,.35),t,g,p)
def seaS(d,lo=.15,hi=.55,c=520,s=0): return norm(bp(nz(d),c*.4,c*2.2))*lfo(d,.16,lo,hi,s)*env(d,.8,1.0)
