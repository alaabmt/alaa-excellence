exec(open('../../kit/fx5.py').read())
# ---- 1 the mirror
put(fx,shimmer(.8,784,9),.05,.022); put(fx,bell(659.3,2.0,.5),wd(1,2)-.03,.060); put(fx,lp(slide(.7,0),2200),wd(1,4)-.1,.055,-.5); put(fx,bell(415.3,1.8,.5),wd(1,5),.050,-.5); put(fx,pop(430,.13),wd(1,6)-.1,.10); put(fx,bell(369.9,1.8,.5),wd(1,8)-.05,.055); put(fx,lp(thud(.6),900),wd(1,9)-.1,.17,.5); put(fx,creak(.35,150,210),wd(1,9)+.15,.022,.5); put(fx,bell(329.6,2.1,.5),wd(1,13)-.05,.075)
# ---- 2 many mirrors light up; then three changes
for k in range(6): put(fx,bell([392,440,466.2,523.3,587.3,659.3][k],1.7,.4),wd(2,2)-.05+k*.2,.050,(.5,-.5)[k%2]); put(fx,tick(1600),wd(2,2)-.08+k*.2,.05,(.5,-.5)[k%2])
rows(2,(10,11,12),.2); put(fx,pop(470,.12),wd(2,14)-.1,.10)
# ---- 3 hair falls and comes back
put(bed,wind(4.4,340)*env(4.4,.5,1.4),cut(3),.070)
for k in range(5): put(fx,lp(slide(.45,0),2400),wd(3,0)+.1+k*.32,.026,.4*(-1)**k)
up(wd(3,5)+.05,1.6,.026); put(fx,bell(523.3,2.0,.5),wd(3,6)-.03,.075); put(fx,bell(659.3,2.0,.5),wd(3,8)-.03,.070)
put(fx,lp(slide(.4,1),2000),wd(3,10)-.1,.050,.3); put(fx,pop(400,.14),wd(3,11)-.1,.10); put(fx,bell(311.1,2.2,.5),wd(3,17)-.03,.070)
# ---- 4 medicine, appetite, weight, hair
put(fx,pop(420,.14),wd(4,4)-.12,.12,.4); put(fx,lp(whoosh(.4,600,1200,.5),2600),wd(4,6)-.2,.045,.2); put(fx,clink(1750),wd(4,7)-.08,.055); put(fx,bell(440,1.6,.5),wd(4,7)-.05,.055); put(fx,lp(thud(.5),900),wd(4,8)-.1,.15,-.4); put(fx,creak(.3,150,210),wd(4,8)+.1,.020,-.4)
put(fx,pop(460,.14),wd(4,9)-.12,.12,.4); put(fx,lp(whoosh(.4,600,1200,.5),2600),wd(4,12)-.1,.045,.1); put(fx,lp(slide(.6,0),2200),wd(4,13)-.1,.050,-.4); put(fx,bell(349.2,1.8,.5),wd(4,14)-.03,.060,-.4)
# ---- 5 do not stop; ask
put(fx,lp(thud(.6),900),cut(5)+.05,.15,.3); stop(wd(5,2)-.04,-.2); put(fx,pop(480,.13),wd(5,6)-.1,.11,-.3); put(fx,bell(587.3,1.8,.5),wd(5,6)-.03,.065,-.3); say(wd(5,9),.4); put(fx,bell(659.3,1.9,.5),wd(5,13)-.03,.065)
# ---- 6 the umbrella, the tube, the hand
put(fx,lp(whoosh(.5,300,1500,.7),2600),wd(6,1)-.25,.085,.2); put(fx,lp(thud(.3),1600),wd(6,1)+.12,.12,.2); put(fx,shimmer(.8,784,9),wd(6,3)-.05,.024,-.3); put(fx,pop(430,.14),wd(6,4)-.12,.12); put(fx,pop(500,.13),wd(6,6)-.1,.11); put(fx,bell(587.3,1.8,.5),wd(6,6)-.03,.070); put(fx,lp(slide(.4,1),2200),wd(6,9)-.15,.055,-.2)
for k in range(3): put(fx,tick(1300+120*k),wd(6,11)-.08+k*.12,.085,-.2-.15*k)
put(fx,lp(whoosh(.45,500,900,.5),2200),wd(6,12)-.15,.050,-.5); stop(wd(6,12)+.02,-.4); put(fx,lp(slide(.5,0),1800),wd(6,13)+.05,.050,-.5)
# ---- 7 what would I say to my friend?
put(bed,wind(2.4,280)*env(2.4,.5,.8),cut(7),.040); put(fx,bell(293.7,2.0,.5),wd(7,1)-.03,.065); put(fx,shimmer(.6,523,8),wd(7,6)-.05,.026); say(wd(7,10),.4); put(fx,bell(659.3,2.0,.5),wd(7,11)-.03,.075); put(fx,lp(heart(),220),wd(7,12),.14,-.3)
put(fx,paper(.35),wd(7,14)-.15,.070); a_=wd(7,15)-.05; e_=we(7,21); d_=(e_-a_-.1)/5
for k in range(5): put(fx,pop(420+35*k,.11),a_+k*d_-.08,.085,.3); put(fx,scratch(max(.35,.8*d_)),a_+k*d_,.055,.1)
# ---- 8 a ready sentence; two equal columns
for n,k in enumerate((3,5,7)): say(wd(8,k),.3)
up(wd(8,11)-.05,max(.8,wd(8,14)-wd(8,11)+.4),.030); put(fx,bell(523.3,1.9,.5),wd(8,14)+.1,.070,.3); put(fx,bell(523.3,1.9,.5),wd(8,17)-.03,.070,-.3)
# ---- 9 the team
team(9,(2,4,7),(.5,-.5,0))
# ---- 10 the paper near the mirror
put(fx,paper(.4),wd(10,2)-.15,.080,.4); put(fx,lp(thud(.3),1500),wd(10,2)+.12,.10,.4); a_=wd(10,5)-.1; d_=(we(10,9)-a_)/5.4
for k in range(5): put(fx,scratch(max(.3,.75*d_)),a_+k*d_,.055,.35)
put(fx,shimmer(.9,659,10),wd(10,9)-.1,.028,-.3); put(fx,bell(659.3,2.0,.5),wd(10,9)-.03,.075,-.3)
