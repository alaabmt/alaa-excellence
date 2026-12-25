# ---- 1 the jar will not open; an hour later it does
put(bed,bp(nz(7.2),900,2600)*env(7.2,.6,1.2),0,.003)
for k in range(3): put(fx,lp(crackle(.5,45,500,2600),3000)*env(.5,.05,.2),wd(1,2)+k*.85,.05,.1)
low(wd(1,7)-.1,.10); b=wd(1,8)-.15
for k in range(8): put(fx,tick(1300+70*(k%2)),b+k*.12,.05,.5)
put(fx,sweep(1.0,330,523,1)*env(1.0,.1,.4),b,.026); put(fx,pop(320,.22),wd(1,10)+.12,.20,.1); put(fx,shimmer(.5,784,8),wd(1,10)+.2,.04,.1); put(fx,bell(440,1.9,.5),wd(1,12)-.08,.07,-.4)
# ---- 2 inside the joint
put(fx,pop(430,.14),cut(2)+.3,.10); put(fx,bell(493.9,1.8,.5),wd(2,1),.06); put(fx,whoosh(.8,250,1400,.6),wd(2,7)-.3,.06); 
B(2,11,392,.07,0,400); put(fx,crackle(.3,70,1500,6000)*env(.3,.01,.15),wd(2,11)-.05,.035); B(2,12,349.2,.07,0,380); put(fx,crackle(.3,70,1500,6000)*env(.3,.01,.15),wd(2,12)-.05,.035)
for p in(-.4,.4): put(fx,pop(450,.12),wd(2,15)-.1+.06*(p>0),.09,p)
# ---- 3 night, then the sun and movement
charge(wd(3,3)-.1,1.1,0,.03); put(bed,lp(wind(3.8,300),900)*env(3.8,.6,.8),wd(3,5)-.2,.010); put(fx,bell(293.7,2.4,.4),wd(3,8)-.05,.06)
m=wd(3,10)-.15; put(fx,shimmer(.9,523,11),m,.038,.4)
for k in range(3): put(fx,lp(whoosh(.45,240,700,.5),1800),m+.55+k*.62,.03,.2); put(fx,pop(400+60*k,.10),m+.6+k*.62,.06,.2)
# ---- 4 usually no lasting damage
lock(wd(4,4)-.05,.3,.8); low(wd(4,8)-.05,.12); B(4,10,440,.06,.2); B(4,13,587.3,.07)
# ---- 5 the stopwatch
put(fx,click(),cut(5)+.35,.14)
a=wd(5,2)-.1; n=int((TL['6']['s']-.5-a)/.36)
for k in range(n): put(fx,tick(1450 if k%2 else 1250),a+k*.36,.036,.1)
put(fx,bell(880,1.5,.6),wd(5,11),.09); put(fx,bell(880,1.5,.6),wd(5,11)+.16,.07); B(5,13,392,.07,.1,400)
# ---- 6 warm water, slow hands
w6=lp(crackle(2.6,60,300,1500),1800); put(bed,norm(w6)*env(len(w6)/SR,.5,.9),cut(6)+.1,.030); put(fx,shimmer(.6,523,7),wd(6,2)-.05,.028)
a=wd(6,4)-.15
for k in range(2): put(fx,lp(whoosh(.8,220,620,.5),1500),a+.45+k*1.37,.04)
put(fx,bell(659.3,1.9,.5),wd(6,6),.06); B(6,11,392,.06,0,400); B(6,12,523.3,.07)
# ---- 7 yellow, then red
put(fx,click(),cut(7)+.2,.11); put(fx,bell(440,1.8,.5),cut(7)+.22,.07); B(7,4,392,.06,.3,410); b=wd(7,6)-.15; put(fx,click(),b,.14); low(b+.05,.2); put(fx,lp(boom(1.3,90,40),200),b+.05,.10)
for i,w_ in enumerate((8,11,12)): low(wd(7,w_)-.08,.12); put(fx,lp(bell([293.7,329.6,392][i],1.4,.45),2200),wd(7,w_)-.07,.07,.3)
g=wd(7,14)-.12; put(fx,bell(587.3,1.8,.5),g,.09); put(fx,bell(440,1.8,.5),g+.28,.09); put(fx,lp(thud(.8),900),g,.15); put(fx,pop(400,.13),wd(7,18)-.1,.10)
# ---- 8 three questions
for i,w_ in enumerate((3,6,9)): put(fx,pop(440+50*i,.14),wd(8,w_)-.1,.12); put(fx,bell([523.3,587.3,659.3][i],1.7,.5),wd(8,w_)-.07,.075)
m=wd(8,13)-.15; put(fx,lp(thud(.7),900),m+.25,.15,.3); B(8,18,349.2,.07,-.4,380)
# ---- 9 the circle
put(fx,shimmer(.5,659,8),wd(9,1)-.1,.03)
for i,(w_,p) in enumerate(((1,.5),(2,-.5),(6,.5),(11,-.5))): put(fx,pop(430+45*i,.13),wd(9,w_)-.06,.12,p); put(fx,bell([440,523.3,659.3,784][i],1.8,.5),wd(9,w_)-.03,.08,p)
put(fx,bell(1174.7,.7,.4),wd(9,8)-.02,.03,.2); put(fx,pop(500,.12),wd(9,8)-.1,.09,.1)
# ---- 10 the daughter opens it
put(fx,pop(430,.15),wd(10,3)-.12,.12,.3); put(fx,pop(480,.15),wd(10,9)-.12,.12,.3); put(fx,pop(320,.22),wd(10,11)+.18,.19); put(fx,shimmer(.5,784,8),wd(10,11)+.26,.04); put(fx,lp(heart(),220),wd(10,12)+.3,.15)
# ---- 11 a paper by the bed
put(fx,paper(.6),wd(11,2)-.12,.10); m=wd(11,6)-.2; put(fx,shimmer(.8,523,10),m,.035,-.4); put(fx,scratch(wd(11,9)+.3-wd(11,8)),wd(11,8)-.05,.05,.1); put(fx,bell(880,1.8,.5),wd(11,9)+.45,.06)
