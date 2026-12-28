exec(open('../../kit/fx6.py').read())
# treatment series (59 to 70): a few more sounds, all synthesised here
def pills(i,k,p=0,n=5,g=.060):                                                      # tablets moving inside a bottle
    for j in range(n): put(fx,lp(hp(nz(.05),1500),5200)*np.exp(-tt(.05)*95),wd(i,k)-.08+j*.065+.02*(j%2),g*(1-.1*j),p)
def bot(i,k,f=440,p=0): put(fx,lp(thud(.6),900),wd(i,k)-.08,.12,p); put(fx,bell(f,1.6,.5),wd(i,k)-.05,.055,p); pills(i,k,p,4,.045)      # a bottle is put down
def warn(i,k,p=0): put(fx,bell(622.3,1.0,.4),wd(i,k)-.08,.050,p); put(fx,bell(466.2,1.5,.4),wd(i,k)+.10,.055,p); put(fx,lp(thud(.8),800),wd(i,k)-.08,.15,p)   # the warning sign
def rng(i,k,p=.2,n=2,g=.022):                                                       # the phone rings, softly
    for j in range(n): ring2(wd(i,k)+j*.62,g,p)
def beep(t,f=880,p=0,g=.026): put(fx,lp(np.sin(2*np.pi*f*tt(.09))*env(.09,.01,.04),3000),t,g,p); put(fx,lp(np.sin(2*np.pi*f*1.25*tt(.09))*env(.09,.01,.04),3000),t+.11,g,p)
def fan(a,b,g=.050,p=.3): d=b-a; put(fx,bp(nz(d),180,900)*lfo(d,9,.45,1)*env(d,.3,.5),a,g,p)
def fire_(a,b,g=.040,p=-.3): d=b-a; put(fx,crackle(d,26,700,4200)*env(d,.3,.5),a,g,p); put(fx,lp(nz(d),320)*env(d,.4,.6)*.4,a,g*1.4,p)
def turn(i,k,p=0): put(fx,click(.8),wd(i,k)-.05,.16,p); put(fx,click(.6),wd(i,k)+.12,.12,p)                     # a key turns
def steps(a,b,n,p0=.3,p1=-.3,g=.10):
    for j in range(n): put(fx,step(.55),a+j*(b-a)/max(1,n-1),g,p0+(p1-p0)*j/max(1,n-1))
def flash(i,k): put(fx,click(1),wd(i,k)-.05,.24); put(fx,hp(nz(.06),2500)*np.exp(-tt(.06)*70),wd(i,k),.05)       # the camera
def cl_(t,p=0,g=.045): put(fx,clink(),t,g,p)
def rbe(d,f,r,a,z): x=rb(d,f,r)[:int(d*SR)]; return x*env(len(x)/SR,a,z)[:len(x)]                             # the alarm bell with soft edges
