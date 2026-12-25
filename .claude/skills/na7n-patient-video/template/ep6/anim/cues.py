B=lambda i,k,f=523.3,g=.07,p=0,u=430: (put(fx,pop(u,.14),wd(i,k)-.1,.12,p),put(fx,bell(f,1.6,.5),wd(i,k)-.07,g,p))
def ring2(t,g=.022,p=0): x=(np.sin(2*np.pi*440*tt(.5))+np.sin(2*np.pi*480*tt(.5)))*env(.5,.02,.06); put(fx,norm(lp(x,1600)),t,g,p)
def low(t,g=.18): put(fx,lp(thud(1.0),700),t,g)
# ---- 1 midnight
put(bed,lp(wind(5.6,300),900)*env(5.6,.6,.8),0,.012)
for k in range(6): put(fx,tick(1500 if k%2 else 1250),.35+k*.62,.05,-.4)
for k in range(5): put(fx,lp(heart(),220),wd(1,1)+k*.92,.17)
put(fx,pop(400,.16),wd(1,7)-.1,.11); put(fx,bell(329.6,2,.4),wd(1,9)-.08,.08,.3)
# ---- 2 the light
put(fx,whoosh(.6,250,1300,.6),cut(2)+.05,.08); put(fx,lp(thud(.7),900),cut(2)+.55,.13,-.4)
for w_,f in((3,293.7),(6,440),(10,659.3)): put(fx,click(),wd(2,w_)-.1,.13,-.4); put(fx,bell(f,2,.5),wd(2,w_)-.07,.09,-.4)
for w_ in(4,7,11): put(fx,pop(470,.12),wd(2,w_)-.12,.10,.3)
# ---- 3 five red signs
low(cut(3)+.15,.2); put(fx,lp(boom(1.3,90,40),200),cut(3)+.15,.11)
for i,w_ in enumerate((1,6,11,13,15)): low(wd(3,w_)-.08,.15); put(fx,lp(bell([293.7,329.6,349.2,392,440][i],1.4,.45),2200),wd(3,w_)-.07,.075)
# ---- 4 sudden weakness; the sign goes, the red light stays
low(cut(4)+.15,.16); a=wd(4,2)-.1; put(fx,sweep(.9,392,175,1)*env(.9,.05,.4),a,.045,-.4); low(a+.75,.13)
B(4,9,392,.07,.4,400); B(4,14,440,.07,-.4,430); c=wd(4,15)-.12; put(fx,sweep(.9,220,392,1)*env(.9,.1,.4),c+.6,.032)
for k in range(3): put(fx,lp(bell(293.7,1.1,.4),1500),c+.95+k*1.2,.06)
# ---- 5 not alone in the car
B(5,2,349.2,.05,0,380); put(fx,lp(thud(.6),1400),wd(5,5)+.12,.16,-.4); a=wd(5,6)-.12; put(fx,whoosh(.9,220,900,.6),a,.07,.4)
eng=lp(nz(3.4),190)*env(3.4,.7,.7); put(bed,norm(eng),a,.05)
for k in range(4): put(fx,lp(bell([587.3,466.2][k%2],.55,.3),1400),a+.7+k*.5,.03,.1)
put(fx,pop(420,.14),wd(5,8)-.1,.12); put(fx,lp(thud(.6),1400),wd(5,8)+.35,.15,.4); n=wd(5,12)-.12; put(fx,whoosh(.55,260,1300,.6),n-.02,.07)
for w_,f in((15,(852,1477)),(16,(852,1477)),(17,(852,1336))): x=(np.sin(2*np.pi*f[0]*tt(.2))+np.sin(2*np.pi*f[1]*tt(.2)))*env(.2,.01,.05); put(fx,norm(lp(x,2600)),wd(5,w_)-.02,.032); put(fx,tick(1700),wd(5,w_)-.02,.05)
# ---- 6 yellow: fever
put(fx,click(),cut(6)+.2,.12,.4); put(fx,bell(440,1.8,.5),cut(6)+.22,.08,.4); f=wd(6,1)-.1; put(fx,sweep(1.3,262,523,1)*env(1.3,.2,.4),f,.032,-.4)
put(fx,pop(470,.14),wd(6,2)-.1,.12,.3); ring2(wd(6,2)+.15); ring2(wd(6,2)+1.1)
for w_,p in((7,-.1),(9,.4)): put(fx,crackle(.25,60,1800,6000)*env(.25,.01,.15),wd(6,w_)+.05,.045,p); B(6,w_,493.9,.06,p)
B(6,11,349.2,.06,.2,380)
# ---- 7 yellow turns red
for i,w_ in enumerate((1,5,11)): B(7,w_,[440,392,349.2][i],.07,.3,430-20*i)
g=wd(7,15)-.12; put(fx,click(),g-.05,.15,-.4); low(g,.22); put(fx,lp(boom(1.3,90,40),200),g,.11); put(fx,bell(587.3,1.8,.5),g+.05,.09); put(fx,bell(440,1.8,.5),g+.32,.09)
# ---- 8 yellow again, then green
put(fx,click(),cut(8)+.2,.11); put(fx,bell(440,1.8,.5),cut(8)+.22,.07); B(8,2,493.9,.07,.3); B(8,5,440,.07,.3,410)
for k in range(4): put(fx,pop(380+60*k,.08),wd(8,5)+.15+k*.2,.05,-.3)
g=wd(8,7)-.12; put(fx,paper(.6),g,.10); put(fx,click(),g+.1,.11); put(fx,bell(659.3,2,.5),g+.12,.09); put(fx,scratch(.6),wd(8,12)-.05,.05,.1); put(fx,scratch(.65),wd(8,13)-.05,.05,.1)
# ---- 9 in the emergency room
put(bed,lp(bp(nz(5.0),200,900),700)*env(5.0,.5,.8),cut(9),.006); put(fx,pop(430,.15),wd(9,3)-.1,.12,.3); put(fx,paper(.45),wd(9,5)-.1,.10,.3); put(fx,whoosh(.8,300,1500,.5),wd(9,6)+.1,.06); put(fx,bell(587.3,1.7,.5),wd(9,7)+.5,.08,-.4)
c=wd(9,8)-.12; ring2(c+.15); ring2(c+.95); B(9,11,523.3,.08,.45); B(9,13,659.3,.08,-.45,470); put(fx,pop(500,.12),wd(9,13)+.1,.08,-.6)
# ---- 10 the question
put(fx,shimmer(.5,659,8),wd(10,2)-.1,.03); B(10,3,523.3,.08); put(fx,pop(480,.12),wd(10,5)-.1,.08); put(fx,pop(400,.14),wd(10,8)-.1,.10,-.5); put(fx,bell(392,1.9,.5),wd(10,8)-.07,.07,-.5); ring2(wd(10,4)+.1)
# ---- 11 the fridge door
put(fx,lp(thud(.6),900),cut(11)+.5,.11,.2); put(fx,paper(.5),wd(11,6)-.2,.11,.3); put(fx,click(),wd(11,6)+.1,.12,.3)
for w_,f in((8,587.3),(10,698.5)): put(fx,paper(.3),wd(11,w_)-.15,.08,.1); put(fx,click(),wd(11,w_)+.05,.10,.1); put(fx,bell(f,1.7,.5),wd(11,w_)+.05,.07,.1)
put(fx,bell(880,1.8,.5),E(11)-.2,.06)
