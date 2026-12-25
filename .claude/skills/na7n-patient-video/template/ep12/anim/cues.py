exec(open('../../kit/fx3.py').read())
# ---- 1 three cards laid on the table; which one
for k in range(3): put(fx,paper(.35),wd(1,1)-.10+k*.24,.070,.5-.5*k); put(fx,lp(thud(.6),900),wd(1,1)+.08+k*.24,.10,.5-.5*k)
put(fx,bell(440,1.7,.5),wd(1,3)-.05,.060)
for k in range(3): put(fx,pop(430+50*k,.12),wd(1,5)-.05+k*.16,.090,.5-.5*k)
put(fx,lp(whoosh(.6,300,700,.5),1800),wd(1,5)-.05,.045); put(fx,bell(587.3,1.7,.5),wd(1,7)-.03,.065)
# ---- 2 the sea rises; one line gets lighter
put(bed,seaS(8.6,.35,.8,520)*np.interp(np.linspace(0,1,int(8.6*SR)),[0,.25,.4,.8,1],[.3,.4,1,.8,.4]),S0(2),.055); put(fx,paper(.4),S0(2)-.05,.075)
put(fx,pop(400,.13),wd(2,4)-.08,.095,.2); put(fx,lp(bell(349.2,2.0,.5),2600),wd(2,6)-.03,.065); put(fx,step(.8),wd(2,11)-.1,.10,-.4); put(fx,pop(450,.13),wd(2,11),.075,-.4); put(fx,scratch(.6),wd(2,14)-.05,.040,.2); put(fx,bell(523.3,1.8,.5),wd(2,15)-.02,.070,.2); down(wd(2,14),.7,.014,.2)
# ---- 3 the licence and its seal; a right
put(fx,lp(whoosh(.5,300,800,.5),2000),wd(3,1)-.2,.05); put(fx,pop(430,.13),wd(3,1)-.08,.10); put(fx,bell(440,1.8,.5),wd(3,1)-.02,.065); put(fx,pop(480,.13),wd(3,3)-.1,.10,.2); lock(wd(3,5)-.02,-.4,.9); put(fx,bell(587.3,1.7,.5),wd(3,8)-.03,.055)
put(fx,lp(heart(),220),wd(3,11)-.02,.16); put(fx,bell(659.3,1.9,.5),wd(3,14)-.03,.070); put(fx,shimmer(.7,587,9),wd(3,14)+.05,.026)
# ---- 4 experience: a heavy weight becomes a light band
put(fx,step(.8),wd(4,1)-.05,.10,-.4); put(fx,bell(493.9,1.8,.5),wd(4,1)-.02,.065); put(fx,pop(440,.13),wd(4,3)-.1,.10,.2); put(fx,lp(heart(),220),wd(4,6)-.05,.13,.3); put(fx,bell(523.3,1.6,.5),wd(4,8)-.03,.050)
put(fx,pop(480,.13),wd(4,9)-.1,.10,.2); put(fx,lp(thud(1.0),700),wd(4,11)-.02,.17); put(fx,slide(.5,1),wd(4,13)-.05,.070); put(fx,bell(587.3,1.8,.5),wd(4,14)+.15,.070)
# ---- 5 a certificate; the licence is bigger
put(fx,paper(.4),wd(5,1)-.12,.080); put(fx,bell(523.3,1.8,.5),wd(5,1)-.02,.065); put(fx,pop(440,.13),wd(5,3)-.1,.10,.2); put(fx,pop(400,.12),wd(5,5)-.03,.075); put(fx,bell(440,1.6,.5),wd(5,8)-.03,.050)
put(fx,lp(whoosh(.6,300,800,.5),2000),wd(5,9)-.15,.06,.3); put(fx,lp(thud(.7),900),wd(5,9)+.25,.12,.3); lock(wd(5,12)-.02,.3,.8)
# ---- 6 three cards, three ticks
for k,(a,b) in enumerate(((3,8),(9,11),(12,15))): put(fx,pop(420+45*k,.13),wd(6,a)-.1,.10,.1); put(fx,click(),wd(6,b)+.12,.11,-.4); put(fx,bell([523.3,587.3,659.3][k],1.7,.5),wd(6,b)+.14,.060,-.4)
# ---- 7 listens, explains, shares
put(fx,creak(.4,60,90),S0(7)+.15,.016,-.3)
for k,i in enumerate((2,4,6)): put(fx,pop(430+45*k,.13),wd(7,i)-.1,.10,.5-.5*k); put(fx,bell([440,523.3,659.3][k],1.8,.5),wd(7,i)-.05,.065,.5-.5*k)
# ---- 8 a warning, then the call
stop(wd(8,1)+.02); put(fx,pop(380,.14),wd(8,4)-.1,.10,.3); put(fx,lp(bell(311.1,1.8,.45),2400),wd(8,6)-.03,.070,.3); put(fx,lp(thud(1.0),900),wd(8,7)+.02,.11,.3); put(fx,pop(380,.14),wd(8,9)-.1,.10,-.4); put(fx,lp(thud(1.0),900),wd(8,11)+.02,.11,-.4)
put(fx,pop(500,.13),wd(8,12)-.12,.10); ring2(wd(8,12)+.02,.026); ring2(wd(8,13)+.05,.024); put(fx,bell(587.3,1.8,.5),wd(8,14)-.02,.060)
# ---- 9 a letter travels from hand to hand
put(fx,paper(.4),wd(9,3)-.15,.080,-.5); put(fx,lp(whoosh(.7,300,800,.5),2000),wd(9,3)-.05,.060,-.2); put(fx,lp(whoosh(.7,300,900,.5),2000),wd(9,5)-.1,.060,.3); put(fx,bell(523.3,1.7,.5),wd(9,5)+.45,.060,.4)
put(fx,paper(.35),wd(9,6)-.05,.070); put(fx,pop(430,.13),wd(9,7)-.08,.10); put(fx,bell(523.3,1.6,.5),wd(9,8)-.03,.055); put(fx,pop(380,.13),wd(9,9)-.08,.10); put(fx,lp(thud(.7),900),wd(9,10)-.02,.12)
# ---- 10 far away; licensed and in contact; video
put(bed,wind(3.4,420)*env(3.4,.5,.9),S0(10),.020)
for k in range(7): put(fx,tick(1500 if k%2 else 1900),S0(10)+.4+k*.26,.040,.4-.13*k)
low(wd(10,5)-.02,.11); put(fx,pop(430,.14),wd(10,8)-.1,.11,.4); lock(wd(10,10)-.02,.4,.8); ring2(wd(10,12)+.02,.024); put(fx,pop(470,.13),wd(10,13)-.08,.10,-.4); put(fx,bell(523.3,1.7,.5),wd(10,14)-.03,.060,-.4)
put(fx,lp(whoosh(.5,400,900,.5),2200),wd(10,15)-.12,.055); put(fx,pop(520,.12),wd(10,18)-.08,.10); put(fx,bell(659.3,1.8,.5),wd(10,18)-.02,.065)
# ---- 11 the questions are copied, then the phone
put(fx,paper(.4),S0(11)-.05,.075)
for a,b in ((wd(11,2)-.05,wd(11,3)+.2),(wd(11,3)+.35,wd(11,5)-.05),(wd(11,5)+.1,wd(11,6)+.15)): put(fx,scratch(max(.4,b-a)),a,.060,.1)
put(fx,pop(480,.13),wd(11,7)-.12,.11,-.4); ring2(wd(11,7)+.05,.026,-.4); put(fx,bell(659.3,1.8,.5),wd(11,9)-.03,.065)
