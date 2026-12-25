# sounds shared by episodes 16 to 20, synthesised like the rest
def creak(d,f0=60,f1=130):                       # a wooden door or chair
    f=np.interp(np.linspace(0,1,int(d*SR)),[0,.5,1],[f0,f1,f0*1.2])*(1+.18*np.sin(2*np.pi*3.1*tt(d))); ph=np.cumsum(f)/SR; x=np.zeros(len(ph)); k=np.where(np.diff(np.floor(ph))>0)[0]
    for i in k: L=min(260,len(x)-i); x[i:i+L]+=np.exp(-np.arange(L)/38)*rg.uniform(.5,1)
    return norm(bp(x,350,2600)+.5*bp(x,120,500))*env(d,min(.12,d*.4),min(.2,d*.5))
def breath(d,inn=1):                             # air through the nose, or slowly out of the mouth
    x=nz(d); a=bp(x,900,3200) if inn else bp(x,380,1500); b=bp(x,1800,5200) if inn else bp(x,200,800); u=np.linspace(0,1,len(x)); m=u if inn else 1-u
    return norm(a*(1-.5*m)+b*.6*m)*(np.sin(np.pi*u**(.75 if inn else .55))**1.3)
def step(m=1): return lp(thud(.7*m),800)
def slide(d,up=1): return lp(whoosh(d,260 if up else 700,900 if up else 240,.5),2200)
def siren(d): t=tt(d); f=np.where(np.sin(2*np.pi*1.1*t)>0,622,494); f=lp(f-558.0,14)+558; return lp(np.sin(2*np.pi*np.cumsum(f)/SR)+.3*np.sin(4*np.pi*np.cumsum(f)/SR),1500)*env(d,.35,.6)
def up(t,d=1.0,g=.028,p=0): put(fx,sweep(d,262,523,1)*env(d,.1,.35),t,g,p); put(fx,slide(d,1),t,.045,p)
def down(t,d=1.0,g=.028,p=0): put(fx,sweep(d,523,262,1)*env(d,.1,.35),t,g,p); put(fx,slide(d,0),t,.045,p)
def write(i,a,b,p=.1): d=TL[str(i)]['w'][b][2]-wd(i,a); put(fx,scratch(max(.4,d)),wd(i,a)-.05,.055,p)
def stop(t,p=0): put(fx,lp(thud(1.3),900),t,.22,p); put(fx,bell(293.7,1.5,.45),t+.02,.07,p)
def amb_van(i,k1,k2,k3,k4):
    put(fx,pop(380,.15),wd(i,k1)-.1,.11,.2); put(fx,lp(heart(),220),wd(i,k1)+.05,.17); put(fx,pop(400,.15),wd(i,k2)-.1,.11,-.2); put(fx,breath(.7,1),wd(i,k2)+.05,.05)
    put(fx,bell(440,1.5,.5),wd(i,k3)-.08,.08); put(fx,siren(1.9),wd(i,k4)-.45,.030,.35); put(fx,whoosh(.8,200,900,.6),wd(i,k4)-.4,.07,.4)
PN={'c':523.3,'d':587.3,'e':659.3,'g':784,'a':440}
def ask(i,ks):
    for n,k in enumerate(ks): put(fx,pop(440+50*n,.14),wd(i,k)-.1,.12); put(fx,bell([523.3,587.3,659.3][n],1.7,.5),wd(i,k)-.07,.075)
