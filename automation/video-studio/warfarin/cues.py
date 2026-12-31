# effects for «فهمنا يا دكتور» (runs inside style2/audio.py)
def beep(t,f=1000,v=.05,d=.08): q=T(d);add(t,np.sin(2*np.pi*f*q)*np.sin(np.pi*q/d)**.5,v)
def monitor(a,z):
    for t in np.arange(a,z,.95): beep(t)
def clapping(a,z):
    for t in np.arange(a,z,.055):
        q=T(.05);add(t+r.uniform(0,.03),lp(r.normal(size=len(q)),3)*np.exp(-q*90),r.uniform(.1,.24))
whoosh(.9,.3,.35);thud(2.95,1);heart(3.1,4.3);pop(6.45);whoosh(8.7,.3,.4)
for i in range(9): click(8.8+i*.14,2300,.12)
pop(10.9);pop(13);ding(13.4,.2)
for t in (14.9,15.4,15.9,16.5): pop(t,.35)
pop(19.25);ding(20.45,.35);thud(22.95,.7);buzz(23,.25);steps(24.15,24.8,.24,.4);pop(25.05)
steps(27.25,28.2,.17,.7);thud(29.4,1.2);heart(29.5,33);monitor(30.4,35.1);pop(36.45);pop(38.8,.4);pop(39.6,.4);thud(40.6,1.2);buzz(40.65,.4);whoosh(43.5,.25,.6);thud(43.7,.6);pop(47.4)
ding(49.1,.5);pop(54);whoosh(57.4,.3,.4);thud(57.5,.5);whoosh(59.2,.3,.5);ding(59.6,.2);pop(66.15);pop(68.8);pop(71);thud(72,.7);buzz(72,.3);pop(73.8);pop(75.1);pop(78.45)
pop(80.5);click(80.75,700,.4);ding(81.4,.45);ding(84.35,.5);clapping(84.7,85.6);whoosh(86,.5,.4);pop(86.35);whoosh(87.4,.5,.4)
pop(92.95);buzz(93.7,.3);pop(94.95);ding(95.8,.45);pop(97);pop(99.25);ding(102.35,.4);whoosh(104.9,.4,.4);whoosh(105.7,.4,.4);ding(107.45,.5)
