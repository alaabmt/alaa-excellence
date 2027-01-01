# effects for «عقاب مهذّب», written on the scene clock and moved to the voice clock with MAP from story.js
import re,json
MAP=json.loads(re.search(r'const MAP=(\[\[.*?\]\]);',open(f'{HERE}/../noura/story.js').read())[1])
_a=add
def add(t,x,v):
    for (a,b),(c,d) in zip(MAP,MAP[1:]):
        if c>a and b<=t<=d: return _a(a+(c-a)*(t-b)/(d-b),x,v)
for t in (.2,.5,.8): whoosh(t,.16,.25)
pop(1.0);steps(1.25,1.95,.2,.5);whoosh(1.85,.2,.6);thud(2.04,1.3);click(2.06,500,.4);whoosh(2.1,.6,.4)
for i in range(6): ding(3.1+i*.14,.16)
steps(3.2,4.2,.19,.2)
for i in range(5): whoosh(4.35+i*.42,.18,.3);click(4.7+i*.42,1500,.12)
ding(6.5,.4);steps(7.3,8.2,.24,.45);whoosh(8.5,.25,.4);steps(8.8,9.9,.24,.45);thud(10.25,.9);pop(12.05)
steps(13.35,14.7,.25,.3)
for t in np.arange(14.4,16.3,.45): click(t,900,.12)
whoosh(14.5,1.0,.2);whoosh(16.8,.3,.4);ding(17.17,.5);whoosh(17.95,.2,.7);thud(18.2,1.6);click(18.2,260,.5);heart(18.7,19.8)
steps(20.1,21.3,.24,.35);whoosh(24.35,.35,.5);ding(25.0,.4)
for i in range(6): whoosh(26.2+i*.36,.16,.28)
ding(28.57,.35);whoosh(30.3,.25,.4);whoosh(30.7,.4,.35);thud(31.34,.7);click(31.35,420,.4)
steps(31.75,32.5,.24,.45);whoosh(34.7,.3,.3);heart(34.9,36.1)
whoosh(39.05,.25,.3);whoosh(39.75,.2,.4);buzz(39.95,.15);thud(40.25,.8);whoosh(40.95,.2,.4);buzz(41.1,.18);thud(41.4,1.3)
steps(43.4,45.4,.3,.3)
for t in np.arange(43.1,45.3,.5): click(t,2600,.08)
whoosh(45.55,.25,.35);thud(46.8,.4)
heart(48,49.3);whoosh(49.5,.3,.5);thud(50.02,1.5);click(50.03,280,.5);steps(50.4,51.2,.22,.4)
whoosh(51.25,.4,.4);pop(51.5);pop(51.68);pop(51.86);thud(52.9,.3);pass
for i in range(21): click(53.0+i*.045,1200+i*45,.14)
ding(54.0,.3)
whoosh(54.35,.8,.3);ding(55.2,.35);pop(55.65);ding(56.12,.3)
pop(59.5);ding(59.95,.2);click(61.0,900,.6);ding(61.05,.5)
b=np.tanh(b*.8)*.8
# soft pad under the voice: slow warm chords, gentle edges, no percussion
def pad(a,z,notes,v):
    q=T(z-a);e=np.minimum(1,np.minimum(q/1.6,(z-a-q)/1.8)).clip(0);x=sum(np.sin(2*np.pi*f*q+.4*np.sin(2*np.pi*.17*q+i))+.25*np.sin(2*np.pi*2.003*f*q) for i,f in enumerate(notes));_a(a,x*e*e*(3-2*e),v)
C={'C':(130.8,196,261.6,329.6),'F':(174.6,220,261.6,349.2),'Am':(110,220,261.6,329.6),'Em':(123.5,164.8,246.9,329.6),'Dm':(146.8,220,293.7,349.2),'G':(98,196,246.9,293.7)}
for i,c in enumerate(['C','Am','F','Am','Dm','F','C','Am','Dm','Em','F','Am','C','F','C']):
    a=i*3.7-.4
    if a<V+1: pad(max(0,a),min(V+1.7,a+4.9),C[c],.034)
pop=lambda *a:None
