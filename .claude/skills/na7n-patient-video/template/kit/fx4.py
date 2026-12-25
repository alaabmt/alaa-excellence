exec(open('../../kit/fx3.py').read())
# sounds shared by episodes 21 to 25, synthesised like the rest
def rb(d,f=2093,r=11):                           # a small clock bell, struck r times a second
    x=np.zeros(int((d+.5)*SR)); b=norm(np.sin(2*np.pi*f*tt(.45))*np.exp(-tt(.45)*9)+.5*np.sin(2*np.pi*f*1.51*tt(.45))*np.exp(-tt(.45)*13))
    for k in range(int(d*r)): i=int(k/r*SR); x[i:i+len(b)]+=b*(.8+.2*(k%2))
    return lp(norm(x),4200)
def crick(d): t=tt(d); return norm(np.sin(2*np.pi*4100*t)*np.maximum(0,np.sin(2*np.pi*15*t))**2*(np.sin(2*np.pi*.8*t)>.1))*env(d,.4,.6)
def keys(m=1):                                   # a bunch of keys in a dish
    x=np.zeros(int(.9*SR))
    for k in range(11): i=int((.02+.45*rg.uniform(0,1)**1.6)*SR); f=rg.uniform(2400,5200); b=np.sin(2*np.pi*f*tt(.18))*np.exp(-tt(.18)*rg.uniform(22,45)); x[i:i+len(b)]+=b*rg.uniform(.3,1)
    return norm(x)*m
def clink(f=1850): t=tt(.6); return norm(np.sin(2*np.pi*f*t)*np.exp(-t*11)+.5*np.sin(2*np.pi*f*2.32*t)*np.exp(-t*17)+.3*hp(nz(.6),3000)*np.exp(-t*90))
def murmur(d,c=420,r=5.5):                       # people talking far away, no words
    x=bp(nz(d),c*.6,c*2.4); t=tt(d); return norm(x*(.35+.65*np.abs(np.sin(2*np.pi*r*t+1.3*np.sin(2.1*t))))*(.6+.4*np.sin(2*np.pi*.7*t)))*env(d,.2,.35)
def motor(d): t=tt(d); return norm(lp(np.sign(np.sin(2*np.pi*46*t))*.4+np.sin(2*np.pi*92*t)+.6*nz(d),260))*env(d,.4,.6)
def thunder(d=1.4): return norm(lp(nz(d),210)*np.exp(-tt(d)*2.6)*(.6+.4*np.abs(np.sin(2*np.pi*3*tt(d)))))
def team(i,ks,ps=None):                          # members of the care circle light up one after another
    for n,k in enumerate(ks): p=(ps or [.5,-.5,.3,-.3])[n]; put(fx,pop(430+40*n,.13),wd(i,k)-.08,.11,p); put(fx,bell([440,523.3,587.3,659.3][n],1.8,.5),wd(i,k)-.04,.070,p)
def rows(i,ks,p=.2,f0=392):                      # cards that arrive on their word
    for n,k in enumerate(ks): put(fx,pop(400+45*n,.14),wd(i,k)-.1,.12,p); put(fx,bell([f0,f0*1.122,f0*1.335,f0*1.498][n],1.6,.5),wd(i,k)-.06,.068,p)
def flip(t,p=0): put(fx,paper(.3),t-.05,.07,p); put(fx,pop(470,.12),t+.05,.08,p)
def say(t,p=0): put(fx,pop(420,.14),t-.1,.12,p); put(fx,bell(523.3,1.6,.5),t-.05,.060,p)
def ok(t,p=0,g=1): put(fx,bell(587.3,1.6,.5),t,.075*g,p); put(fx,bell(880,1.6,.5),t+.08,.060*g,p)
def ent(t): put(fx,shimmer(.6,523,8),t,.026)
