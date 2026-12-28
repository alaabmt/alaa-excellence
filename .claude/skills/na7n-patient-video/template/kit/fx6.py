exec(open('../../kit/fx5.py').read())
# pregnancy series (36 to 45): short names for the cues, and a few new sounds. All synthesised here.
def nt(i,k,f=440,p=0,g=.062): put(fx,pop(370+f*.14,.13),wd(i,k)-.1,.11,p); put(fx,bell(f,1.7,.5),wd(i,k)-.05,g,p)          # something arrives on its word
def tk(i,k,n=4,d=.14,f=1300,p=0,g=.085,s=45):                                                                            # a row of small ticks
    for j in range(n): put(fx,tick(f+s*j),wd(i,k)-.05+j*d,g,p)
def tks(a,b,n,f=1200,p=0,g=.080,s=30):                                                                                  # n ticks between two times
    for j in range(n): put(fx,tick(f+s*j),a+j*(b-a)/max(1,n-1),g,p)
def rw(i,ks,p=.2,f0=392):
    for n,k in enumerate(ks): nt(i,k,f0*(1,1.122,1.335,1.498,1.682,1.782)[n],p,.066)
def su(i,k,d=.7,p=0,g=.045): put(fx,slide(d,1),wd(i,k)-.05,g,p)
def sd(i,k,d=.7,p=0,g=.045): put(fx,slide(d,0),wd(i,k)-.05,g,p)
def wh(i,k,p=0,d=.45,g=.055): put(fx,lp(whoosh(d,500,1500,.5),2800),wd(i,k)-.12,g,p)
def pg(i,k,p=0,g=.075): put(fx,paper(.35),wd(i,k)-.12,g,p)
def shm(i,k,b=587,n=9,g=.030): put(fx,shimmer(.7,b,n),wd(i,k)-.05,g)
def door(i,k,p=0): put(fx,creak(.7),wd(i,k)-.1,.055,p); put(fx,lp(thud(.5),700),wd(i,k)+.45,.09,p)
def hb(i,k,g=.15,p=0): put(fx,lp(heart(),220),wd(i,k)-.05,g,p)
def low_(i,k,f=293.7,g=.075,p=0): put(fx,lp(thud(.7),800),wd(i,k)-.06,.14,p); put(fx,bell(f,2.0,.5),wd(i,k)-.03,g,p)     # a serious word
def echo(a,b,g=.050):                                                                                                     # a fetal heart on the ultrasound, about 140 beats a minute
    n=max(1,int((b-a)/.43)); 
    for j in range(n): e=min(1,.35+j*.3)*min(1,(n-j)/2.5); put(bed,lp(bp(nz(.17),160,620),900)*env(.17,.02,.11)*.5,a+j*.43,g*2*e); put(bed,lp(bp(nz(.13),220,800),1100)*env(.13,.02,.09)*.35,a+j*.43+.19,g*2*e)
def cuff(t,n=4,p=0,g=.045):                                                                                               # air into the blood-pressure cuff
    for j in range(n): put(fx,bp(nz(.16),300,1500)*env(.16,.03,.10)*.4,t+j*.27,g*1.7,p)
def drip(t,p=0,g=.070,f=700): put(fx,sweep(.14,f,f*2.3,.6)*np.exp(-tt(.14)*22),t,g,p)
def sea(a,b,g=.050,c=480): put(bed,seaS(b-a,.2,.6,c),a,g)
def shld_(i,k): put(fx,lp(thud(.7),900),wd(i,k)-.08,.18); shm(i,k); put(fx,bell(587.3,2.1,.5),wd(i,k),.078)
def bagin(t,p=-.3): put(fx,lp(whoosh(.5,600,1500,.5),2600),t,.050,p); put(fx,lp(thud(.6),800),t+.42,.14,p)               # a sheet into the bag
def glide(i,a,b,g=.026): d=max(.4,TL[str(i)]['w'][b][2]-wd(i,a)); put(fx,sweep(d,262,440,1)*env(d,.12,.35),wd(i,a)-.05,g); put(fx,slide(d,1),wd(i,a)-.05,.040)   # along the pregnancy ribbon
SC8=(261.6,293.7,329.6,349.2,392,440,493.9,523.3)
def num(i,k,n,p=.3): put(fx,pop(360+22*n,.14),wd(i,k)-.12,.12,p); put(fx,bell(SC8[n-1]*2 if n<8 else 1046.5,1.6,.5),wd(i,k)-.06,.060,p)      # question number n of eight
def sq(*L):                                                                                                               # music: (start,'chord names'), each until the next one
    nm=dict(F=F_,C=C_,G=G_,Am=Am,Em=Em,Dm=Dm); A=[a for a,_ in L]+[S0(TLJ['last'])]
    return [(A[j],A[j+1],[nm[x] for x in s.split()]) for j,(_,s) in enumerate(L)]
