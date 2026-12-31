# effects for «رقّوه... فخسروه» (runs inside style2/audio.py)
def rustle(t,v=.3,k=5):
    for i in range(k): whoosh(t+i*.06,.12,v)
def beep(t,f=880,v=.12,d=.12): q=T(d);add(t,np.sin(2*np.pi*f*q)*np.sin(np.pi*q/d)**.5,v)
def alarm(a,z):
    for t in np.arange(a,z,.5): beep(t,980,.16);beep(t+.16,780,.16)
def monitor(a,z):
    for t in np.arange(a,z,.95): beep(t,1000,.05,.08)
def clapping(a,z):
    for t in np.arange(a,z,.055):
        q=T(.05);add(t+r.uniform(0,.03),lp(r.normal(size=len(q)),3)*np.exp(-q*90),r.uniform(.12,.3))
if n==1:
    rustle(1.35);whoosh(2.7,.3,.5);thud(2.96,.5);steps(4.65,5.95,.3,.4);pop(4.8);monitor(7.5,8.7);beep(8.82,1250,.2,.3);whoosh(17.15,.3,.4);pop(17.3)
    for i in range(6): click(18.6+i*.18,2600,.16)
    pop(21.5);rustle(23.4,.35,8);pop(24.45)
    for i in range(3): click(25.5+i*.15,2600,.25)
    thud(27.5,.35);clapping(28.75,30.2);pop(31.3);pop(33.3)
    for t in np.arange(35,38.8,.22): rustle(t,.14,2)
    monitor(39.1,42.9);thud(42.98,1.1);alarm(43,47);heart(43.2,46);rustle(46.05,.5,9);thud(46.05,.8)
if n==2:
    alarm(.1,4.5);thud(.1,.9);heart(.4,2.2);steps(2.35,3.3,.15,.8);rustle(2.6,.35,8)
    for t in np.arange(3.45,5.5,1.25): whoosh(t,.5,.35)
    ding(4.65,.45);monitor(4.7,5.6);steps(5.7,6.7,.3,.4);rustle(7.75,.35);whoosh(8.5,.35,.5);thud(8.95,.5);pop(11.12);pop(20.7)
    for i in range(3): step(21.5+i*.5,.35)
    thud(24.78,.4);thud(27.45,.5);heart(30.7,37);pop(32.5);whoosh(35.6,.8,.3);click(38.35,700,.6);beep(38.5,420,.1,.5);thud(42.75,1.2)
if n==3:
    thud(2,1.2);pop(5.5);thud(7.4,.4);whoosh(15.8,.3,.5);thud(16,.6);pop(17.95)
    for i in range(3): step(19.8+i*.6,.4);ding(20.2+i*.4,.14)
    thud(23.05,.8);buzz(23.1,.4)
    for i in range(3): pop(26.2+i*.3,.35)
    ding(27.3,.3);whoosh(28.6,.3,.5);thud(28.8,.4)
    for i in range(3): thud(30.5+i*.18,.35)
    rustle(34);whoosh(35.7,.35,.5);steps(37.9,39.3,.4,.35);steps(39.3,40.7,.4,.35);ding(39.3,.2);ding(40.7,.3);clapping(41.3,43.4);rustle(42.6);ding(43.45,.5);clapping(43.5,44.5);monitor(44.6,46.1);pop(44.75)
    steps(46.2,48.5,.36,.4);whoosh(51.1,.4,.5);whoosh(51.6,.4,.4);ding(52.55,.5)
