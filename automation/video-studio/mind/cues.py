# quiet effects for the six films, already on the voice clock
_a=add;F=os.environ['FILM'];R=range
def pops(*a):
    for t in a: pop(t);click(t,1300,.15)
if F=='parents':
    ding(.1,.3)
    for t in (.4,1.2,2.0): ding(t,.12)
    whoosh(3.3,.9,.4);whoosh(6.9,.25,.5);thud(7.05,1.1);whoosh(9.5,.4,.3);steps(11.7,12.7,.2,.45);thud(13.1,1.0)
    for t in np.arange(13.4,17.5,.5): click(t,900,.14)
    steps(17.8,20.8,.4,.4);whoosh(19.9,.3,.5);thud(20.2,1.0);steps(21.1,22.5,.24,.35);ding(22.8,.35);whoosh(24.8,.5,.3);whoosh(28.5,.6,.4);heart(29.3,31.6)
    thud(32.5,.3);ding(33.0,.3);buzz(33.95,.2);ding(34.3,.3);whoosh(36.5,.45,.5);thud(36.95,.7);steps(38.3,39.0,.22,.35);ding(39.1,.35);heart(40.6,41.9);O=[42.1,43.65,44.5,46.9,48.6,50.45]
if F=='overthink':
    buzz(.05,.25);ding(.12,.3);whoosh(1.2,.8,.4);thud(2.95,.8);heart(3.2,4.5)
    for i in R(5): click(6.9+i*.12,500+i*60,.25)
    whoosh(7.6,.5,.35);whoosh(9.1,.5,.35);buzz(11.25,.3);thud(11.3,.5)
    for t in np.arange(12.7,14.4,.5): click(t,800,.18)
    pops(15.2,15.8,16.3);whoosh(15.9,.7,.3);whoosh(18.1,.4,.3);pops(21.1,22.1,23.1)
    for t in np.arange(24.9,31.5,1.5): whoosh(t,.6,.35)
    whoosh(33.1,.2,.5);click(33.3,1800,.6);ding(33.5,.35);heart(33.9,35.2)
    for t in (35.95,36.75,37.5): thud(t,.7)
    thud(37.9,.4);buzz(39.4,.2);O=[40.9,42.45,43.35,45.7,47.35,49.35]
if F=='emotion':
    whoosh(.1,.5,.4);whoosh(1.0,.2,.6)
    for i in R(9): thud(1.35+i*.27,.35+i*.11)
    for t in np.arange(4.8,7.8,.16): click(t,1500,.16)
    buzz(8.1,.25);heart(8.3,9.8);ding(10.1,.3);ding(10.5,.3);ding(10.9,.3);whoosh(12.0,.25,.5);thud(12.25,1.5);steps(13.4,16.5,.42,.35);whoosh(16.7,.3,.4);thud(16.95,.4);whoosh(18,1.5,.2);ding(20.6,.25)
    pops(23.5,23.75,24.0);thud(24.7,1.0)
    for i in R(5): click(25.05+i*.35,420,.4)
    whoosh(28.15,.4,.4);ding(28.5,.25);whoosh(29.6,.3,.3);thud(31.9,.6);whoosh(33.2,.9,.35);ding(34.4,.35);O=[37.2,38.85,39.7,42.0,43.6,45.35]
if F=='chase':
    steps(.1,7.9,.2,.5)
    for t in (4.5,5.7,6.9): whoosh(t,.3,.35)
    whoosh(8.25,.6,.5);thud(8.9,.6);heart(8.6,10.2);click(11.2,1200,.2);pops(12.25)
    for i in R(6): whoosh(13.6+i*.46,.18,.25);click(13.8+i*.46,1200,.14)
    whoosh(16.6,.5,.25);whoosh(21.6,.3,.5);ding(21.75,.5);steps(22.4,23.3,.24,.35);ding(24.2,.35);pop(24.3)
    for i in R(5): click(26.2+i*.5,900-i*120,.3)
    thud(28.5,.5);whoosh(30.15,.2,.5);click(30.35,1800,.6);ding(30.6,.35);heart(31.0,32.0);ding(32.7,.35);O=[35.05,36.45,37.55,39.85,41.4,43.2]
if F=='strong':
    for t in np.arange(.05,1.9,.11): click(t,360+(t*977)%160,.35)
    thud(1.75,.6);pop(1.95);heart(2.2,3.9);steps(4.1,5.7,.3,.4);thud(6.15,1.2);ding(6.7,.3);whoosh(8.25,.3,.5);thud(8.45,1.1);thud(9.1,.6)
    for i in R(7): thud(9.85+i*.385,.35)
    whoosh(13.9,.3,.4);thud(14.25,1.0);whoosh(16.3,.4,.45);pop(17.1)
    for i in R(5): click(17.6+i*.45,380,.35)
    whoosh(20.9,.25,.25);whoosh(23.45,.3,.5);thud(23.65,1.0);whoosh(28.7,.8,.4);heart(29.4,31.0)
    for t in (31.5,32.5,33.5): thud(t,.35)
    whoosh(34.7,.5,.5);thud(35.4,.6);ding(35.6,.35);click(36.95,500,.5);whoosh(37.0,.5,.35);ding(37.4,.35);O=[38.5,40.0,40.95,43.2,45.0,46.75]
if F=='survival':
    def ring(a,z,v=.16):
        for t in np.arange(a,z,.17): ding(t,v)
    ring(1.45,3.3,.22);whoosh(1.35,.2,.5);thud(1.45,.8);whoosh(5.9,.9,.45);heart(7.0,9.0);click(9.4,1400,.2);click(9.7,1400,.2);click(10.6,1900,.3);click(11.0,1900,.3)
    for t in np.arange(11.6,14.6,.5): click(t,800,.2)
    for t in np.arange(15.9,17.1,.13): click(t,1900,.1)
    whoosh(17.3,.5,.35);whoosh(18.5,.5,.35);whoosh(19.7,.5,.3);thud(20.4,.5);whoosh(21.7,1.5,.35);thud(23.5,.7);thud(25.3,1.1);ring(25.5,26.6);heart(26.8,30.2);pop(30);whoosh(30.7,.8,.3)
    for i in R(4): thud(32.75+i*.28,.35);ding(33.1+i*.42,.22)
    whoosh(35.7,1.0,.25);ding(37.3,.35);steps(38.6,39.7,.3,.35);ring(38.6,39.4,.1);click(39.7,500,.5);whoosh(39.75,.5,.35);ding(41.7,.3);heart(42.4,43.6);O=[43.7,45.4,46.3,48.45,50.0,52.05]
whoosh(O[0],.4,.35);pops(O[0]+.3,O[0]+.45,O[0]+.6)
for i in R(13): click(O[1]+.15+i*.05,1200+i*45,.13)
whoosh(O[2]+.1,.5,.3);ding(O[2]+.78,.45);whoosh(O[3]+.1,.8,.3);ding(O[3]+.95,.3);ding(O[4]+.55,.28);pop(O[5]+.1);ding(O[5]+.55,.2);click(O[5]+1.6,900,.6);ding(O[5]+1.65,.5)
_s=open(f'{HERE}/../noura/cues.py').read();exec(_s[_s.index('b=np.tanh'):])
