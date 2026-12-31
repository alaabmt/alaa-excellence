# effects for «الأول دائماً» (runs inside style2/audio.py)
def rustle(t,v=.3,k=5):
    for i in range(k): whoosh(t+i*.06,.12,v)
def clapping(a,z):
    for t in np.arange(a,z,.055):
        q=T(.05);add(t+r.uniform(0,.03),lp(r.normal(size=len(q)),3)*np.exp(-q*90),r.uniform(.1,.22))
clapping(.5,3.6);thud(2,.9);heart(2.1,3.9);ding(6.95,.4);rustle(8.8,.3,8);whoosh(10,.3,.4);thud(12.3,.6);rustle(11.7,.25)
steps(13.8,14.7,.26,.4);rustle(14.9,.3);thud(17.7,.9);buzz(17.75,.3);whoosh(20.6,.25,.5);thud(20.75,.6)
for t in np.arange(22.2,24.4,.5): click(t,1000,.12)
pop(26.1);ding(28,.3);heart(28.1,29.2);pop(33.1);steps(34.75,36.6,.27,.4);steps(35.95,37.8,.27,.4);steps(37.5,39.5,.27,.4);thud(39.6,.4)
whoosh(47,.25,.6);thud(47.15,.9);thud(54.65,1.1);heart(54.8,56);whoosh(57.1,.3,.4)
for i in range(4): click(57.2+i*.35,2300,.2)
ding(59.6,.4);thud(61.1,.9);whoosh(62,.3,.4);whoosh(64.9,1.2,.35);thud(66.2,.4)
for i in range(4): pop(67.2+i*.35,.4)
for i in range(5): click(69.1+i/3,700,.3)
for i in range(4): pop(71.2+i*.14,.35)
pop(73.2);pop(74.2);thud(75.35,.9);thud(79.5,.5)
for i in range(3): pop(81.2+i*.14,.35)
whoosh(82.4,.4,.5);thud(86,.4);ding(87.7,.25);ding(89.4,.25);pop(93.05);buzz(93.8,.3);pop(95.05);ding(96.4,.45);whoosh(98.4,.4,.4);whoosh(99.2,.4,.4);ding(100.5,.5)
