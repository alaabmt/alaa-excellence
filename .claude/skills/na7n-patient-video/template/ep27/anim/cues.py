exec(open('../../kit/fx5.py').read())
# ---- 1 the kitchen; she works alone; the weight comes down
put(bed,lp(hp(nz(4.2),900),3800)*(.7+.3*np.sin(2*np.pi*7*tt(4.2)))*env(4.2,.5,.6),.1,.014,-.3); 
for k in range(6): put(fx,clink(1500+130*(k%3)),1.0+k*.52,.028,-.4+.12*k)
put(fx,lp(whoosh(.5,1100,500,.4),2600),wd(1,5)-.1,.050,.4); put(fx,clink(1250),wd(1,5)+.35,.040,.4)
put(fx,bell(349.2,1.8,.5),wd(1,7)-.05,.060); put(fx,lp(thud(1.2),500),wd(1,10)+.25,.20); put(fx,lp(thunder(1.4),260),wd(1,10)+.1,.12); put(fx,pop(340,.18),wd(1,11)-.1,.12); put(fx,bell(293.7,2.2,.5),wd(1,12)-.03,.075)
# ---- 2 many people with the same weight
for k in range(9): put(fx,pop(400+26*k,.10),(wd(2,1) if k<3 else wd(2,3))-.08+k*.10,.075,.6*(-1)**k)
for k in range(8): put(fx,lp(thud(.4),700),wd(2,2)+.1+k*.14,.070,.5*(-1)**k)
put(fx,bell(415.3,1.8,.5),wd(2,5)-.05,.060)
# ---- 3 the weight leaves her; many hands lift it
put(fx,bell(440,1.7,.5),wd(3,2)-.05,.060); put(fx,lp(whoosh(.8,400,900,.5),1900),wd(3,4)-.1,.080); put(fx,lp(thud(.9),700),wd(3,6)+.18,.19,.4); put(fx,bell(349.2,1.8,.5),wd(3,6)-.02,.065,.4)
ok(wd(3,9)-.05,0,1.1); put(fx,shimmer(1.0,523,10),wd(3,8),.020)
for k in range(4): put(fx,pop(420+40*k,.13),wd(3,10)-.02+k*.13,.090,.5-.33*k)
up(wd(3,11)-.05,.9,.034); put(fx,bell(523.3,2.2,.5),wd(3,12)-.02,.085); put(fx,bell(784,2.2,.5),wd(3,12)+.05,.045)
# ---- 4 knock, knock; the door opens gladly
for k in range(3): put(fx,lp(thud(.22),1500),cut(4)+.38+k*.24,.22,-.3)
put(fx,creak(.5,90,160),wd(4,3)-.12,.034,.1); put(fx,shimmer(1.2,440,11),wd(4,3)+.1,.022); put(fx,bell(587.3,2.0,.5),wd(4,3)+.15,.080); say(wd(4,6),-.4); put(fx,lp(heart(),220),wd(4,8),.15)
# ---- 5 three lines, three names
put(fx,paper(.35),cut(5)+.05,.070)
for n,t_ in enumerate((wd(5,3),wd(5,7),we(5,10)+.05)): put(fx,pop(400+45*n,.14),t_-.1,.11,.2); put(fx,bell([392,440,523.3][n],1.6,.5),t_-.06,.060,.2)
for n in range(3): put(fx,tick(1400),wd(5,11)-.05+n*.38,.10,-.3); put(fx,bell([523.3,587.3,659.3][n],1.8,.5),wd(5,11)-.04+n*.38,.070,-.3)
put(fx,bell(784,2.0,.5),wd(5,16),.055)
# ---- 6 the family's week
put(fx,lp(thud(.5),900),cut(6)+.25,.12); put(fx,paper(.4),wd(6,4)-.1,.080); put(fx,bell(440,1.7,.5),wd(6,5)-.05,.060); put(fx,breath(.8,0),wd(6,9)-.1,.036)
for n,t_ in enumerate((wd(6,10),wd(6,11)+.05,wd(6,12),wd(6,13)-.05)): put(fx,lp(slide(.3,1),2200),t_-.4,.040,.2-.2*n); put(fx,tick(1500+90*n),t_+.08,.11,.2-.2*n); put(fx,bell([523.3,587.3,659.3,784][n],1.5,.5),t_+.08,.050,.2-.2*n)
# ---- 7 two cups of tea; a kind word
put(fx,clink(1700),cut(7)+.3,.045,-.3); put(fx,clink(1950),cut(7)+.55,.040,.3)
for k in range(3): put(fx,lp(heart(),220),wd(7,2)+.1+k*1.1,.12)
say(wd(7,8)-.1,.3); put(fx,bell(523.3,1.8,.5),wd(7,10)-.03,.060); say(wd(7,13),.3); put(fx,bell(659.3,2.2,.5),wd(7,13)+.05,.080); put(fx,lp(heart(),220),wd(7,16),.15)
# ---- 8 the basket goes and comes back
say(wd(8,2),.3); put(fx,lp(slide(.9,1),1500),wd(8,4)-.05,.060,.1); put(fx,lp(thud(.5),1000),wd(8,6)+.18,.13,-.4); say(wd(8,7),.3); put(fx,lp(slide(.9,1),1700),wd(8,8)-.02,.060,-.1); put(fx,lp(thud(.5),1000),wd(8,10)+.1,.13,.4); put(fx,bell(587.3,1.8,.5),wd(8,11)-.03,.065); say(wd(8,12),.3); put(fx,bell(523.3,2.0,.5),wd(8,14)-.03,.070)
# ---- 9 the team
team(9,(6,12,18))
# ---- 10 the thought; a hand held at once
put(bed,wind(3.8,260)*env(3.8,.6,.9),cut(10),.046); put(fx,lp(heart(),200),wd(10,1),.14); put(fx,pop(320,.2),wd(10,4)-.3,.11); put(fx,bell(277.2,2.3,.5),wd(10,5)-.05,.075); put(fx,lp(heart(),200),wd(10,7),.14)
put(fx,shimmer(1.8,392,14),wd(10,8)-.05,.026); put(fx,bell(440,2.0,.5),wd(10,10)-.05,.070); put(fx,lp(whoosh(.6,500,1100,.5),2200),wd(10,12)-.3,.055); put(fx,lp(thud(.5),900),wd(10,14)+.05,.15); put(fx,lp(heart(),220),wd(10,14)+.1,.17); put(fx,bell(587.3,2.2,.5),wd(10,15)-.03,.085); ok(wd(10,17)-.03)
# ---- 11 one task in two halves
put(fx,paper(.35),cut(11)+.05,.070); put(fx,scratch(.6),wd(11,3)-.05,.045); put(fx,bell(440,1.7,.5),wd(11,5)-.05,.055); put(fx,lp(slide(.5,1),1800),wd(11,8)-.05,.050); put(fx,paper(.45),wd(11,12)-.1,.110); put(fx,bell(523.3,2.0,.5),wd(11,13)+.05,.080); put(fx,bell(659.3,2.0,.5),wd(11,13)+.16,.070); put(fx,lp(heart(),220),wd(11,14)-.05,.15)
