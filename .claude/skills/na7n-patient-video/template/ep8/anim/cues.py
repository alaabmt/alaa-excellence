# ---- 1 a morning that starts empty
put(bed,bp(nz(5.6),900,2600)*env(5.6,.6,1.2),0,.0035)
for t0,f,p in((.2,2900,.6),(.8,3300,.4)):
    y=np.concatenate([sweep(.08,f*(1+.06*j),f*1.25)*env(.08,.012,.03) for j in range(3)]); put(fx,y,t0,.02,p)
charge(wd(1,7)-.3,1.2,0,.04,-.4); put(fx,lp(thud(.7),700),wd(1,8),.13,-.4); put(fx,bell(329.6,2,.4),wd(1,9)-.08,.08,-.3)
# ---- 2 two of three
for i in range(3): put(fx,pop(400+40*i,.12),cut(2)+.2+i*.12,.08,(-.5,0,.5)[i])
for i,(t0,p) in enumerate(((wd(2,3)-.1,-.5),(wd(2,3)+.35,0))): charge(t0,.8,0,.035,p); put(fx,lp(thud(.6),800),t0+.6,.11,p)
B(2,12,440,.06,-.3); B(2,13,587.3,.07,.3,470)
# ---- 3 the battery shrinks, then runs out
put(fx,pop(420,.16),cut(3)+.3,.12); put(fx,bell(523.3,1.7,.5),wd(3,3)-.05,.07); B(3,5,392,.06,.4,400); B(3,7,349.2,.06,-.4,380)
put(fx,sweep(.9,587,294,1)*env(.9,.05,.4),wd(3,9)-.15,.036); put(fx,crackle(.25,70,1500,5500)*env(.25,.01,.15),wd(3,9)+.2,.03); charge(wd(3,13)-.1,.85,0,.04); low(wd(3,13)+.65,.13)
# ---- 4 the sea of episode 5
put(bed,seaS(TL['5']['s']-cut(4),.2,.55),cut(4),.024); u=wd(4,3)-.1; put(bed,seaS(TL['5']['s']-u,.4,1,700,1),u,.042); put(fx,lp(boom(1.5),240),u+.4,.11); charge(u+.2,1.4,0,.028,-.4)
put(fx,pop(500,.14),wd(4,11)-.1,.12,.4); ring2(wd(4,11)+.1,.022,.4); ring2(wd(4,11)+1.0,.02,.4)
# ---- 5 six causes, each with its card
for i,w_ in enumerate((5,8,12,14,17,19)): p=(.45,-.45)[i%2]; put(fx,pop(430+40*i,.13),wd(5,w_)-.1,.12,p); put(fx,bell([392,440,493.9,523.3,587.3,659.3][i],1.5,.5),wd(5,w_)-.07,.065,p)
charge(wd(5,20)-.1,1.6,1,.032); put(fx,bell(784,1.9,.5),wd(5,22)+.1,.07)
# ---- 6 the curve of the day
put(fx,paper(.6),cut(6)+.05,.10); put(fx,scratch(wd(6,5)+.3-wd(6,2)),wd(6,2)-.05,.045,.1); B(6,3,392,.07,-.2,400); B(6,6,659.3,.07,.3,480); B(6,9,440,.06,.1)
# ---- 7 walking, a little more each day
stp=.52
for k in range(int((TL['8']['s']-.5-cut(7))/stp)): put(fx,lp(thud(.35),1500),cut(7)+.25+k*stp,.07,-.3+.05*(k%2))
put(bed,bp(nz(7.4),900,2600)*env(7.4,.6,1.0),cut(7),.0032)
for i,t0 in enumerate((wd(7,6)-.1,wd(7,6)+.45,wd(7,8)-.05,wd(7,9))): put(fx,pop(440+70*i,.12),t0,.11,.5-.2*i); put(fx,bell([440,523.3,587.3,698.5][i],1.5,.5),t0+.03,.06,.5-.2*i)
# ---- 8 three questions, and the box stays
for i,w_ in enumerate((3,7,11)): put(fx,pop(440+50*i,.14),wd(8,w_)-.1,.12); put(fx,bell([523.3,587.3,659.3][i],1.7,.5),wd(8,w_)-.07,.075)
m=wd(8,16)-.15; low(m+.2,.17); put(fx,lp(thud(.7),900),m+.25,.15); lock(wd(8,18)-.05,.3,.8)
# ---- 9 the circle charges it
put(fx,shimmer(.5,659,8),cut(9)+.2,.03)
for i,(w_,p) in enumerate(((1,.5),(4,-.5),(7,.5),(11,-.5))): put(fx,pop(430+45*i,.13),wd(9,w_)-.06,.12,p); put(fx,bell([440,523.3,659.3,784][i],1.8,.5),wd(9,w_)-.03,.08,p); charge(wd(9,w_)+.1,.7,1,.02,p*.4)
# ---- 10 said out loud, and a hand
put(fx,pop(430,.15),wd(10,3)-.12,.12,.3); put(fx,bell(493.9,1.8,.5),wd(10,8)-.08,.07,.3); put(fx,pop(480,.15),wd(10,10)-.12,.13,.3); b=wd(10,10); put(fx,whoosh(.9,250,1100,.6),b+.4,.05,-.3); put(fx,lp(heart(),220),b+1.3,.16); put(fx,bell(784,2,.5),b+1.35,.08)
# ---- 11 one line
put(fx,paper(.6),cut(11)+.05,.09); put(fx,pop(430,.12),wd(11,3)-.1,.09,-.5)
for k in range(7): put(fx,tick(1500+60*k),wd(11,3)+k*.19,.018,-.5)
put(fx,scratch(wd(11,6)+.3-wd(11,5)),wd(11,5)-.05,.05,.1); put(fx,scratch(wd(11,8)-.1-wd(11,6)),wd(11,6)+.35,.05,.1); put(fx,bell(880,1.8,.5),wd(11,8)+.3,.06)
