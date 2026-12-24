"""Every sound here is synthesised from scratch (noise + oscillators). Only the narration file is a recording."""
import numpy as np, wave, json
W=json.load(open('ctaw.json'))
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve
SR=44100; OFF=2.0; T=118.485; N=int(T*SR); rg=np.random.default_rng(7)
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
CTN=52.7+DL; W['g']=TL['gain_cta']
for k in list(W):
    if isinstance(W[k],(int,float)) and k!='g': W[k]+=DL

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
# ---- 1 night street, two walks, then the doctor
R=wd(1,5)-.28; put(bed,wind(5.0,380)*env(5.0,.3,1.0),0,.075)
cr=np.zeros(int(4.4*SR))
for k in np.arange(.1,4.0,.62):
    for j in range(4): d=.035; i=int((k+j*.052)*SR); t=tt(d); cr[i:i+len(t)]+=np.sin(2*np.pi*4350*t)*np.sin(np.pi*t/d)
put(bed,cr*env(4.4,.2,.7),0,.022,-.6)
for a_ in (wd(1,2),wd(1,4)):
    for q in range(3): put(fx,lp(thud(.55),1300),a_-.38+q*.24,.17,.35-.12*q); put(fx,cloth(),a_-.36+q*.24,.035,.3)
    put(fx,bell(659.3,1.3,.5),a_+.38,.06,-.4); put(fx,pop(430,.14),a_+.40,.10,-.4)
put(fx,pop(430,.14),.78,.10,-.4); put(fx,whoosh(.8,250,2600,.7),R-.05,.20,-.2); put(fx,bell(392,2.2,.4),R+.4,.08)
put(fx,pop(360,.18),wd(1,9),.17,-.1); put(fx,boom(1.5,95,40),wd(1,10),.22); put(fx,bell(293.7,2.2,.5),wd(1,10),.10)
q=wd(1,11); put(fx,whoosh(.6,600,3000,.5),q-.15,.12); put(fx,pop(520,.2),q+.12,.18); put(fx,bell(493.9,1.8,.5),q+.14,.09); put(fx,bell(698.5,1.8,.5),q+.3,.08)
for k in range(4): put(fx,pop(600+70*k,.09),q+.05+.05*k,.05,(-1)**k*.5)
# ---- 2 one tube is not enough, look-alikes, piece by piece
a_=wd(2,2); put(fx,pop(300,.2),8.35,.15); put(fx,pour(1.0),a_,.075); st=wd(2,6)
put(fx,thud(1.1),st+.06,.40); put(fx,paper(.25),st-.1,.08); put(fx,bell(220,1.5,.4),st+.06,.10)
b=wd(2,7)
for i,p in enumerate((.5,0,-.5)): put(fx,paper(.35),b+i*.14,.10,p); put(fx,click(.7),b+.28+i*.14,.09,p)
for i in range(3): put(fx,pop(480+90*i,.1),wd(2,8)+.05+i*.16,.10,0)
d_=wd(2,11)
for k in range(8): put(fx,tick(2600 if k%2 else 2050),d_+.1+k*.27,.085,.15*(-1)**k)
c=wd(2,15); put(fx,whoosh(.5,400,2200,.5),c-.2,.10)
for k,T_ in enumerate((wd(2,17)+.1,wd(2,18)+.1,wd(2,19)+.12)): lock(T_,(.35,-.35,.35)[k],.9)
# ---- 3-6 pieces: appear, fly, lock in the strip
P4=E(6)-.35
for i,go,t0 in ((3,wd(3,4)-.12,20.72),(4,wd(4,4)-.12,wd(4,0)-.2),(5,wd(5,2)-.3,wd(5,0)-.2)): put(fx,pop(340,.2),t0+.05,.16); put(fx,bell(523.3*(1,1.122,1.26)[i-3],1.6,.5),t0+.08,.06); put(fx,whoosh(.62,500,2600,.6),go,.13,.2); lock(go+.62,(.4,.15,-.15)[i-3],.85)
put(fx,whoosh(.6,500,2600,.6),P4-.62,.13,-.5); lock(P4,-.4,.95)
ft=wd(3,7); put(fx,sweep(1.0,520,196,1)*env(1.0,.03,.4),ft+.1,.045,-.5); put(fx,pop(420,.14),ft,.10,-.5)
jn=wd(3,10)
for k in range(5): put(fx,pop(560+45*k,.1),jn-.2+k*.13,.07,(-1)**k*.3)
rs,sn,cq=wd(3,11),wd(3,15),wd(3,17); put(fx,sweep(.7,330,494,1)*env(.7,.1,.3),rs+.1,.035); put(fx,shimmer(.8,1050,12),sn-.2,.075,.5); put(fx,bell(784,1.8,.5),sn+.1,.07,.5); put(fx,pop(430,.14),cq,.11,-.5); put(fx,paper(.35),cq+.05,.07,-.5); put(fx,scratch(.3),cq+.45,.06,-.5)
for T_ in (wd(4,4)+.35,): put(fx,whoosh(.4,700,2400,.5),T_,.08); put(fx,bell(1174.7,1.2,.4),T_+.15,.04)
for i,T_ in enumerate((wd(4,6),wd(4,7)+.25,wd(4,9)-.05,wd(4,12)-.15,wd(4,14)+.1)): put(fx,whoosh(.45,500,1700,.6),T_-.42,.055,(-.3,.2,0,-.3,0)[i])
for i,T_ in enumerate((wd(4,9),wd(4,12)-.1,wd(4,14)+.12)): put(fx,bell((659.3,587.3,523.3)[i],1.6,.5),T_+.03,.09,.2); put(fx,pop(560,.12),T_+.04,.10,.5)
put(fx,pour(.8),wd(5,2)+.2,.06,-.4)
for k in range(3): T_=wd(5,5+k); put(fx,pop(440+80*k,.13),T_,.12,.3); put(fx,bell(523.3*2**([0,4,7][k]/12),1.4,.5),T_+.02,.075,.3)
b,p1,h,p2,e_=wd(5,8),wd(5,9),wd(5,14),wd(5,17),wd(5,22); put(fx,paper(.35),b-.1,.09); put(fx,paper(.35),h-.1,.09)
for i in range(20):
    if i!=13: put(fx,pop(620+22*i,.07),p1-.1+i*.055,.052,(4.5-i%10)/9)
for dd,f in((0,620),(.35,740)): put(fx,pop(f,.12),p2+dd,.13,-.1); put(fx,bell(f*.94,1.2,.5),p2+dd+.02,.05)
put(fx,boom(1.2,100,45),e_,.24); put(fx,bell(293.7,1.8,.5),e_+.02,.10); put(fx,pop(340,.16),wd(5,24),.12)
a_,u,k_,m,sk,kd=wd(6,4),wd(6,7),wd(6,10),wd(6,14),wd(6,16),wd(6,18)
put(fx,paper(.4),54.72,.09,.4); put(fx,whoosh(.6,300,1500,.5),a_-.45,.11)
for i in range(3): put(fx,bell(1568*2**(i*2/12),.7,.9),a_+.12+i*.13,.05,.5); 
put(fx,pour(.8),a_+.3,.05,.5); put(fx,click(.9),u+.08,.12); put(fx,pour(.8),u+.2,.055); put(fx,bell(587.3,1.7,.5),k_,.09); put(fx,shimmer(.4,1175,7),k_+.02,.035)
put(fx,click(1.1),m-.5,.15,-.5); put(fx,paper(.3),m+.05,.06,-.5); put(fx,click(.4),m+.42,.12,-.5); put(fx,pop(520,.12),sk,.11,-.5); put(fx,pop(600,.12),kd,.11,-.5)
# ---- 7 everything together
kz=wd(7,7); jn=wd(7,9)+.12; ok=wd(7,12)+.05
for k in range(4): put(fx,pop(400+60*k,.13),64.4+k*.12,.09,(.6,-.6,.6,-.6)[k]); T_=kz+k*.17+.6; put(fx,whoosh(.55,500,2400,.75),T_-.5,.09,(.6,-.6,.6,-.6)[k]); put(fx,click(.8),T_,.16,(.3,-.3,.3,-.3)[k])
put(fx,whoosh(.9,250,4600,.9),jn-.85,.16); put(fx,boom(2.0,92,38),jn,.34); put(fx,shimmer(1.2,880,20),jn+.02,.10)
for i,f in enumerate((392,523.3,659.3,784)): put(fx,bell(f,2.6,.5),jn+.03*i,.075,(-.4,.4,-.2,.2)[i])
for k in range(2): put(fx,flutter(1.6,10+k)*env(1.6,.2,.8),jn+.5+k*.3,.045,(-.5,.5)[k])
put(fx,pop(560,.12),ok,.13); put(fx,bell(880,1.6,.5),ok+.02,.09,.3); put(fx,bell(1318.5,1.6,.5),ok+.13,.07,.3)
# ---- 8 signs come with time, then the notebook
put(fx,sweep(.8,440,349,1)*env(.8,.05,.5),wd(8,3)+.05,.04); tm=wd(8,7)-.1; pl=wd(8,12)+.15
for k in range(12): T_=tm+(pl+.1-tm)*np.interp((k+.5)/12,[0,.5,1],[.12,.5,.88]); put(fx,tick(2600 if k%2 else 2050),T_,.06,.5)
for k in range(3): put(fx,paper(.3),tm+(pl-tm)*(.3+.22*k),.055,.5)
put(fx,whoosh(.7,400,2600,.8),pl-.7,.13,-.4); lock(pl,-.2,1.05); put(fx,flutter(1.4,11)*env(1.4,.15,.8),pl+.2,.04)
put(bed,norm(lp(nz(7.0),300))*env(7.0,.4,.6),77.0,.018); put(fx,whoosh(.5,500,1800,.4),77.1,.09); put(fx,lp(thud(.6),1500),77.55,.12); put(fx,whoosh(.7,350,1500,.45),77.9,.07,.5)
for k,L_ in ((19,.72),(21,.92),(23,.85)): T_=wd(8,k); put(fx,lp(thud(.45),1800),T_-.02,.07,.3); put(fx,scratch(L_),T_,.085,.2); put(fx,pop(760,.08),T_+L_+.03,.07,-.4); put(fx,bell(1046.5,1.0,.5),T_+L_+.05,.04,-.4)
# ---- 9 the question card
put(fx,whoosh(.5,500,2000,.5),84.0,.10); put(fx,pop(480,.12),wd(9,1),.09)
for i,k in enumerate((5,11,15)): put(fx,pop(520+90*i,.12),wd(9,k)-.02,.12,.4); put(fx,bell(523.3*2**([0,4,7][i]/12),1.6,.5),wd(9,k),.07,.4)
sh=E(9)+.18; put(fx,tick(3200),sh,.20); put(fx,norm(bp(nz(.06),1500,6000)*env(.06,.004,.04)),sh+.03,.16); put(fx,tick(2400),sh+.12,.16)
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
for t0 in [-.06]+[x-.06 for x in (8.147,20.674,31.793,40.931,54.282,64.114,71.15,77.0,83.955,95.019,97.535,CTN)]: put(fx,whoosh(.62,260,1700,.45),t0,.13); put(fx,lp(whoosh(.7,180,700,.5),900),t0,.09)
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
seg=[(-2,0,[Am]),(0,3.7,[Am]),(3.7,8.15,[F_,G_]),(8.15,20.67,[Am,Em,F_,G_]),(20.67,31.79,[C_,G_,Am,F_]),(31.79,40.93,[Dm,F_,G_]),(40.93,54.28,[Am,F_,C_,G_]),(54.28,64.11,[F_,G_,Am]),(64.11,jn,[F_,G_]),(jn,71.15,[C_]),(71.15,77.0,[Am,F_]),(77.0,83.95,[C_,G_]),(83.95,95.02,[Am,F_,C_,G_])]
CH=[]
for a_,b_,cs in seg:
    L_=(b_-a_)/len(cs)
    for n_,c_ in enumerate(cs): CH.append((a_+n_*L_,L_+.25,c_))
CH+=[(t0+DL,d,c_) for t0,d,c_ in [(43.1,2.8,(41,53,57,60)),(45.5,2.8,(43,55,59,62)),(47.9,4.9,(48,60,64,67,72)),(52.6,3.0,(41,53,57,60)),(55.4,2.8,(43,55,59,62)),(58.0,2.8,(45,57,60,64)),(60.6,4.1,(48,60,64,67,72))]]
for t0,d,c_ in CH:
    p=pad([M(n) for n in c_],d+.6); i=int((t0+OFF)*SR); n=min(len(p),N-i); mus[i:i+n]+=p[:n]*.10
    ar=list(c_[1:])+[c_[1]+12]; st=.62 if t0<20 else .5 if t0<95 else .46
    for k in range(int(d/st)): put(mus,key(M(ar[k%len(ar)]+(12 if t0>=20.6 else 0))),t0+.1+k*st,.046 if t0<20.6 else .058,(-1)**k*.25)
# ---- mix
def rd(p):
    import subprocess; b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(b,np.float32).astype(float)
vo=np.zeros(N); v=rd('../voice/amal2.wav'); i=int(OFF*SR); vo[i:i+len(v)]=v
c_=rd('../../ig/cta.wav')*10**(W['g']/20); i=int((OFF+W['s0'])*SR); vo[i:i+len(c_)]+=c_
e=np.sqrt(np.maximum(0,sosfiltfilt(butter(2,5,'low',fs=SR,output='sos'),vo**2))); g=np.clip(e/.06,0,1); k=int(.12*SR); g=np.convolve(g,np.hanning(k)/np.hanning(k).sum(),'same')
fx=rev(fx,1.8,.22); mus=rev(mus,2.4,.35,2.2); fade=np.ones(N); q=int(2.2*SR); fade[-q:]=np.cos(np.linspace(0,np.pi/2,q))**2
duck=lambda a:(1-a*g)[:,None]*1.2
amb=(bed*duck(.45)*.95+fx*duck(.42)*1.0+mus*duck(.35)*.95)*fade[:,None]
mix=vo[:,None]*np.array([[1,1]])+amb; np.save('amb.npy',amb.astype(np.float32))
def w(p,x): x=np.clip(x,-.985,.985); f=wave.open(p,'wb'); f.setparams((2,2,SR,0,'NONE','')); f.writeframes((x*32767).astype('<i2').tobytes())
w('mix_raw.wav',mix/max(1,np.abs(mix).max()/.98)); w('amb.wav',amb)
act=e>.03; r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print('voice',round(r(vo[act]),1),'amb under voice',round(r(amb[act]),1),'amb in gaps',round(r(amb[~act]),1),'peak',round(np.abs(mix).max(),2))
for a,b in((-2,0),(0,8.147),(8.147,20.674),(20.674,31.793),(31.793,40.931),(40.931,54.282),(54.282,64.114),(64.114,71.15),(71.15,77),(77,83.955),(83.955,95.019),(95.019,CTN),(CTN,CTN+12)): s=slice(int((a+OFF)*SR),int((b+OFF)*SR)); print(a,'amb',round(r(amb[s]),1),'bed',round(r(bed[s]),1),'fx',round(r(fx[s]),1),'mus',round(r(mus[s]),1))

from scipy.signal import butter as _b
so=_b(4,[900,4500],'band',fs=SR,output='sos'); a=sosfilt(so,vo); m=sosfilt(so,amb.mean(1)); print('speech band 0.9-4.5k: voice',round(r(a[act]),1),'amb',round(r(m[act]),1))
wn=int(.4*SR); W_=[(round(i/SR-OFF,1),round(r(a[i:i+wn])-r(m[i:i+wn]),1)) for i in range(0,N-wn,wn) if act[i:i+wn].mean()>.6]; print('lowest speech/ambience margins (s, dB):',sorted(W_,key=lambda x:x[1])[:8])
