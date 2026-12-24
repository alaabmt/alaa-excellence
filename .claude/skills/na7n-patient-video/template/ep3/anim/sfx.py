"""Every sound here is synthesised from scratch (noise + oscillators). Only the narration file is a recording."""
import numpy as np, wave, json
W=json.load(open('ctaw.json'))
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve
SR=44100; OFF=2.0; T=118.586; N=int(T*SR); rg=np.random.default_rng(7)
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

TL=json.load(open('../voice/tl.json')); wd=lambda i,k: TL[str(i)]['w'][k][1]; E=lambda i: TL[str(i)]['e']; S0=lambda i: TL[str(i)]['s']; DL=TL['10']['s']-43.234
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
# ---- 1 the hug, then the question
put(bed,norm(lp(nz(7.2),260))*env(7.2,.5,.9),0,.016); put(fx,cloth(),.15,.07); put(fx,lp(heart(),220),1.15,.16); put(fx,lp(heart(),220),2.0,.13)
q=wd(1,6); put(fx,flutter(1.5,10)*env(1.5,.2,.6),q-.05,.05,-.4); put(fx,bell(440,1.8,.4),q+.02,.06,-.4); put(fx,pop(390,.2),wd(1,7),.15,.5); put(fx,bell(329.6,2.0,.4),wd(1,7)+.02,.08,.4); put(fx,flutter(1.4,11)*env(1.4,.2,.6),wd(1,10)-.1,.05,.2)
# ---- 2 touch, home, then immune fault against germ
for k in range(2): put(fx,pop(440+90*k,.12),cut(2)+.15+k*.14,.09,(-.4,.4)[k])
put(fx,pop(520,.18),wd(2,6),.12); put(fx,bell(659.3,1.8,.5),wd(2,6)+.02,.09); put(fx,bell(880,1.6,.5),wd(2,6)+.12,.06)
h=wd(2,8); put(fx,whoosh(.9,300,1800,.6),h-.15,.10); put(fx,click(1),h+.72,.13); put(fx,bell(523.3,1.8,.5),h+.74,.08); put(fx,shimmer(.4,1047,7),h+.76,.03)
b=wd(2,12); put(fx,paper(.35),b-.1,.10,.4); put(fx,crackle(1.8,30)*env(1.8,.1,.6),b,.045,.4); put(fx,bell(293.7,1.8,.4),wd(2,13),.09,.4)
g=wd(2,17); put(fx,paper(.35),g-.1,.10,-.4); put(fx,thud(.9),g+.40,.28,-.4); put(fx,bell(587.3,1.6,.5),g+.44,.08,-.4)
# ---- 3 four switches and a lamp that stays off
c=cut(3); put(fx,pop(330,.2),c+.2,.13)
for k in range(4): put(fx,pop(430+55*k,.1),c+.4+k*.13,.08,(.6,.2,-.2,-.6)[k])
g=wd(3,5); put(fx,click(1.2),g+.03,.30,.6); put(fx,tick(2300),g+.03,.12,.6); put(fx,sweep(.75,180,320,1)*env(.75,.05,.25),g+.1,.05,.3)
buzz=norm(np.sign(np.sin(2*np.pi*100*tt(.55)))*.4+np.sin(2*np.pi*200*tt(.55)))*env(.55,.02,.35)*(.4+.6*(np.sin(2*np.pi*11*tt(.55))>0)); put(fx,lp(buzz,1200),g+.2,.022)
put(fx,pop(520,.14),wd(3,7),.11,-.5); put(fx,bell(466.2,1.5,.4),wd(3,7)+.02,.06,-.5); n=wd(3,14); put(fx,sweep(.5,320,170,1)*env(.5,.03,.3),n-.02,.045); put(fx,pop(330,.16),n+.05,.12,.4); put(fx,bell(523.3,1.9,.5),n+.1,.07); put(fx,pop(440,.14),wd(3,12),.10)
# ---- 4 one hundred children
a_=wd(4,2)-.25
for i in range(25): put(fx,pop(560+14*i,.05),a_+.004*i*4,.028,(4.5-i%10)/9)
m=wd(4,8)-.05
for i in range(5): put(fx,pop(430+35*i,.12),m+i*.09,.12,-.3-.08*i)
put(fx,bell(392,1.8,.5),m+.45,.08,-.4); h=wd(4,12)-.12; put(fx,sweep(.45,294,440,1)*env(.45,.03,.25),h,.045,-.4); put(fx,pop(400,.16),h+.05,.12,-.3); put(fx,bell(440,1.6,.4),h+.1,.06,-.3)
n=wd(4,20)-.1
for i in range(48): put(fx,pop(520+9*i,.06),n+i*.021,.022,(4.5-(2*i)%10)/9)
put(fx,bell(784,1.8,.5),n+1.05,.045,.4)
put(fx,cloth(),wd(4,24),.06); f=wd(4,28); put(fx,shimmer(.9,784,12),f-.05,.05); put(fx,lp(heart(),220),f+.5,.14); put(fx,lp(heart(),220),f+1.2,.12)
# ---- 5 notice, write, tell
put(fx,whoosh(.8,500,1700,.6),cut(5)+.5,.06)
for i,(k,p) in enumerate(((7,.5),(12,-.5),(15,.5))): put(fx,pop((520,470,420)[i],.14),wd(5,k),.13,p); put(fx,bell((587.3,523.3,440)[i],1.5,.5),wd(5,k)+.02,.07,p)
put(fx,sweep(.8,440,196,1)*env(.8,.03,.4),wd(5,15)+.1,.04,.5)
w=wd(5,17)-.2; put(fx,paper(.45),w,.11); put(fx,scratch(.72),wd(5,18)-.1,.09,.1); d_=wd(5,20)-.15; put(fx,whoosh(.5,400,2000,.5),d_-.1,.10); put(fx,pop(380,.2),wd(5,22)-.05,.15,.2); put(fx,bell(523.3,1.8,.5),wd(5,22),.08,.2)
# ---- 6 three questions, then one test
for i,k in enumerate((2,4,6)): put(fx,pop(500+90*i,.14),wd(6,k)-.06,.14,.2); put(fx,bell(523.3*2**([0,4,7][i]/12),1.6,.5),wd(6,k)-.04,.08,.2)
a_=wd(6,11); put(fx,pop(300,.2),a_-.12,.14,-.4); put(fx,pour(.8),a_,.06,-.4)
for k in range(3): T_=wd(6,12+k); put(fx,pop(440+80*k,.12),T_,.11,.3); put(fx,bell(523.3*2**([0,4,7][k]/12),1.3,.5),T_+.02,.06,.3)
n=wd(6,15); put(fx,paper(.25),n-.14,.08); put(fx,thud(1.05),n+.04,.36); put(fx,bell(220,1.5,.4),n+.05,.10)
# ---- 7 the circle of care lights up, one person after another
q=wd(7,1); put(fx,pop(340,.22),cut(7)+.12,.15)
for i in range(6): put(fx,pop(420+40*i,.09),q-.05+i*.06,.06,(.6,-.6)[i%2])
for i,k in enumerate((2,5,9,12,19,22)):
    T_=wd(7,k)-.04; p=(.5,-.5)[i%2]; put(fx,whoosh(.35,600,2400,.6),T_-.2,.06,p); put(fx,pop(500+40*i,.13),T_,.12,p); put(fx,bell(M0(60+(0,4,7,12,14,16)[i]),2.2,.5),T_+.02,.11,p); put(fx,bell(M0(67+(0,4,7,12,14,16)[i]),1.8,.4),T_+.10,.05,p)
put(fx,shimmer(1.0,1047,14),wd(7,23)+.3,.05)
# ---- 8 the ready sentence
put(fx,pop(360,.18),wd(8,1),.13,-.4); put(fx,flutter(1.0,11)*env(1.0,.15,.4),wd(8,1)+.1,.035,-.4); q=wd(8,5); put(fx,pop(320,.22),q,.17,.2); put(fx,bell(392,1.8,.5),q+.02,.08,.2)
put(fx,bell(523.3,1.8,.5),wd(8,6),.08); put(fx,bell(659.3,1.8,.5),wd(8,9),.08); put(fx,bell(784,2.0,.5),wd(8,11),.09); put(fx,lp(heart(),220),wd(8,13)+.1,.15); put(fx,shimmer(.6,1047,9),wd(8,13)+.05,.045)
# ---- 9 one question on paper
put(fx,whoosh(.5,500,1800,.4),cut(9)+.05,.09); put(fx,lp(thud(.6),1500),cut(9)+.5,.12)
for a__,b__ in ((wd(9,2)+.1,wd(9,3)+.45),(wd(9,4)+.05,wd(9,5)+.35)): put(fx,lp(thud(.45),1800),a__-.02,.07,.2); put(fx,scratch(b__-a__),a__,.085,.1)
ok=wd(9,5)+.40; put(fx,pop(560,.12),ok,.13,-.4); put(fx,bell(880,1.6,.5),ok+.02,.08,-.4); put(fx,bell(1318.5,1.6,.5),ok+.13,.06,-.4)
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
for t0 in [-.06]+[x-.06 for x in [cut(k) for k in range(2,10)]+[S0(10),45.75+DL,CTN]]: put(fx,whoosh(.62,260,1700,.45),t0,.13); put(fx,lp(whoosh(.7,180,700,.5),900),t0,.09)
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
c_=cut; seg=[(-2,0,[Am]),(0,wd(1,6),[C_]),(wd(1,6),c_(2),[Am,F_]),(c_(2),wd(2,12),[C_,G_]),(wd(2,12),c_(3),[Am,F_]),(c_(3),c_(4),[Dm,Am,F_,G_]),(c_(4),wd(4,12),[C_,G_]),(wd(4,12),wd(4,18),[Dm]),(wd(4,18),wd(4,24),[F_]),(wd(4,24),wd(4,28),[Am]),(wd(4,28),c_(5),[C_]),(c_(5),wd(5,17),[Am,F_,Dm]),(wd(5,17),c_(6),[F_,G_]),(c_(6),wd(6,11),[C_,G_]),(wd(6,11),c_(7),[Am,F_]),(c_(7),c_(8),[C_,G_,Am,F_,C_]),(c_(8),wd(8,5),[Am]),(wd(8,5),c_(9),[F_,G_]),(c_(9),S0(10),[C_,G_])]
CH=[]
for a_,b_,cs in seg:
    L_=(b_-a_)/len(cs)
    for n_,c_ in enumerate(cs): CH.append((a_+n_*L_,L_+.25,c_))
CH+=[(t0+(DC if t0>50 else DL),d,c_) for t0,d,c_ in [(43.1,2.8,(41,53,57,60)),(45.5,2.8,(43,55,59,62)),(47.9,5.9,(48,60,64,67,72)),(52.6,3.0,(41,53,57,60)),(55.4,2.8,(43,55,59,62)),(58.0,2.8,(45,57,60,64)),(60.6,4.1,(48,60,64,67,72))]]
for t0,d,c_ in CH:
    p=pad([M(n) for n in c_],d+.6); i=int((t0+OFF)*SR); n=min(len(p),N-i); mus[i:i+n]+=p[:n]*.10
    ar=list(c_[1:])+[c_[1]+12]; st=.62 if t0<wd(1,6) else .5 if t0<S0(10) else .46
    for k in range(int(d/st)): put(mus,key(M(ar[k%len(ar)]+(12 if t0>=wd(2,0) else 0))),t0+.1+k*st,.046 if t0<wd(2,0) else .058,(-1)**k*.25)
# ---- mix
def rd(p):
    import subprocess; b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(b,np.float32).astype(float)
vo=np.zeros(N); v=rd('../voice/amal3.wav'); i=int(OFF*SR); vo[i:i+len(v)]=v
c_=rd('../../ig/cta.wav')*10**(W['g']/20); i=int((OFF+W['s0'])*SR); vo[i:i+len(c_)]+=c_
e=np.sqrt(np.maximum(0,sosfiltfilt(butter(2,5,'low',fs=SR,output='sos'),vo**2))); g=np.clip(e/.06,0,1); k=int(.12*SR); g=np.convolve(g,np.hanning(k)/np.hanning(k).sum(),'same')
fx=rev(fx,1.8,.22); mus=rev(mus,2.4,.35,2.2); fade=np.ones(N); q=int(2.2*SR); fade[-q:]=np.cos(np.linspace(0,np.pi/2,q))**2
duck=lambda a:(1-a*g)[:,None]*1.2
amb=(bed*duck(.45)*.95+fx*duck(.42)*1.0+mus*duck(.35)*.95)*fade[:,None]
mix=vo[:,None]*np.array([[1,1]])+amb; np.save('amb.npy',amb.astype(np.float32))
def w(p,x): x=np.clip(x,-.985,.985); f=wave.open(p,'wb'); f.setparams((2,2,SR,0,'NONE','')); f.writeframes((x*32767).astype('<i2').tobytes())
w('mix_raw.wav',mix/max(1,np.abs(mix).max()/.98)); w('amb.wav',amb)
act=e>.03; r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print('voice',round(r(vo[act]),1),'amb under voice',round(r(amb[act]),1),'amb in gaps',round(r(amb[~act]),1),'peak',round(np.abs(mix).max(),2))
B_=[-2,0]+[cut(k) for k in range(2,10)]+[S0(10),CTN,CTN+12]
for a,b in zip(B_,B_[1:]): s=slice(int((a+OFF)*SR),int((b+OFF)*SR)); print(round(a,1),'amb',round(r(amb[s]),1),'bed',round(r(bed[s]),1),'fx',round(r(fx[s]),1),'mus',round(r(mus[s]),1))

from scipy.signal import butter as _b
so=_b(4,[900,4500],'band',fs=SR,output='sos'); a=sosfilt(so,vo); m=sosfilt(so,amb.mean(1)); print('speech band 0.9-4.5k: voice',round(r(a[act]),1),'amb',round(r(m[act]),1))
wn=int(.4*SR); W_=[(round(i/SR-OFF,1),round(r(a[i:i+wn])-r(m[i:i+wn]),1)) for i in range(0,N-wn,wn) if act[i:i+wn].mean()>.6]; print('lowest speech/ambience margins (s, dB):',sorted(W_,key=lambda x:x[1])[:8])
