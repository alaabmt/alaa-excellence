exec(open('../../kit/fx3.py').read())
# ---- 1 a word nobody explained
put(fx,pop(440,.13),wd(1,3)-.1,.10,.3); put(fx,bell(493.9,1.7,.5),wd(1,5)-.03,.055,.3); put(fx,pop(400,.13),wd(1,7)-.1,.10,-.3); put(fx,lp(bell(349.2,1.9,.45),2400),wd(1,9)-.03,.060,-.3); put(fx,pop(520,.14),wd(1,10)-.02,.10); put(fx,lp(bell(392,2.0,.45),2600),wd(1,13)-.03,.060)
# ---- 2 two doors
put(fx,lp(thud(.7),900),S0(2)+.05,.11,.4); put(fx,creak(.5,70,110),wd(2,2)-.05,.020,.4); put(fx,bell(523.3,1.8,.5),wd(2,3)-.02,.065,.4); put(fx,lp(thud(.7),900),wd(2,4)+.02,.11,-.4); put(fx,creak(.5,80,120),wd(2,7)-.05,.020,-.4); put(fx,bell(587.3,1.8,.5),wd(2,10)-.02,.065,-.4)
put(fx,bell(523.3,1.9,.5),wd(2,15)-.04,.060,.3); put(fx,bell(784,1.9,.45),wd(2,15)+.12,.050,-.3)
# ---- 3 licence and qualification
put(fx,pop(430,.13),wd(3,3)-.1,.10); put(fx,bell(440,1.8,.5),wd(3,3)-.02,.060); put(fx,paper(.35),wd(3,4)-.12,.070); put(fx,bell(523.3,1.8,.5),wd(3,4)-.02,.060); lock(wd(3,9)-.02,-.3,.8); lock(wd(3,10)-.02,.3,.8)
# ---- 4 a page about lupus changes hands
put(fx,pop(440,.13),wd(4,2)-.1,.10,.2); put(fx,bell(493.9,1.7,.5),wd(4,5)-.03,.055,.2); put(fx,paper(.35),wd(4,10)-.12,.075,.3); put(fx,lp(whoosh(.7,300,800,.5),2000),wd(4,14)-.05,.050); put(fx,pop(480,.13),wd(4,14)-.1,.090,.2); put(fx,paper(.4),wd(4,17)-.02,.070,-.3); put(fx,bell(587.3,1.8,.5),wd(4,18)-.02,.065,-.3)
# ---- 5 the thread becomes straight
put(fx,pop(430,.13),wd(5,3)-.1,.10); put(fx,pop(480,.13),wd(5,6)-.1,.10); put(fx,bell(523.3,1.7,.5),wd(5,8)-.03,.055); put(fx,lp(whoosh(.5,300,700,.5),1800),wd(5,9)-.12,.05); put(fx,lp(flutter(.8),2600),wd(5,11)-.1,.030)
put(fx,slide(1.0,1),wd(5,13)-.05,.055); put(fx,bell(587.3,1.7,.5),wd(5,16)-.03,.060,-.1); put(fx,bell(659.3,1.9,.5),wd(5,17)-.03,.060,.3)
# ---- 6 a road with three stops
for k,i in enumerate((5,6,9)): put(fx,pop(420+45*k,.13),wd(6,i)-.1,.11,[.3,-.3,.2][k]); put(fx,bell([440,523.3,659.3][k],1.8,.5),wd(6,i)-.02,.065,[.3,-.3,.2][k])
for k in range(5): put(fx,lp(step(.6),1500),S0(6)+.5+k*.32,.050,.4-.12*k)
put(fx,shimmer(.7,587,9),wd(6,12)+.05,.022)
# ---- 7 a locked notebook
put(fx,paper(.35),S0(7)-.02,.065); lock(wd(7,3)+.18,0,1.0); put(fx,pop(430,.13),wd(7,4)-.1,.10,.2); put(fx,bell(440,1.7,.5),wd(7,7)-.03,.055,.2); put(fx,pop(470,.13),wd(7,8)-.1,.10,.2); put(fx,bell(523.3,1.8,.5),wd(7,12)-.03,.055,.2)
# ---- 8 safe? trust? another choice
put(fx,cloth(),S0(8)+.1,.045); put(fx,pop(440,.13),wd(8,6)-.1,.10); put(fx,lp(heart(),220),wd(8,8)-.02,.14); put(fx,pop(480,.13),wd(8,9)-.1,.10); put(fx,bell(523.3,1.7,.5),wd(8,10)-.03,.055)
for k in range(3): put(fx,pop(400+40*k,.12),wd(8,12)-.1+k*.12,.075,.4-.4*k)
put(fx,lp(whoosh(.5,300,700,.5),1800),wd(8,17)-.05,.045); put(fx,click(),wd(8,19)+.02,.11); put(fx,bell(659.3,2.0,.5),wd(8,19)+.05,.070)
# ---- 9 a quiet corner; by phone or video
put(fx,creak(.4,90,60),S0(9)+.45,.016,-.4); lock(wd(9,4),-.4,.6); put(fx,pop(470,.13),wd(9,6)-.12,.10,.2); ring2(wd(9,7)-.05,.026,.2); put(fx,pop(520,.12),wd(9,10)-.08,.095,.2); put(fx,bell(587.3,1.7,.5),wd(9,10)-.02,.055,.2); put(fx,bell(523.3,1.7,.5),wd(9,12)-.03,.050)
# ---- 10 the two talk; the medicine stays
put(fx,pop(430,.13),S0(10)-.02,.090,.4); ring2(wd(10,3)+.02,.024); put(fx,pop(470,.13),wd(10,5)-.1,.10,-.4); put(fx,bell(523.3,1.8,.5),wd(10,6)-.03,.060,-.4); put(fx,pop(400,.13),wd(10,9)-.1,.10,.3); put(fx,lp(thud(.7),900),wd(10,9)+.02,.12,.3); lock(wd(10,12)-.02,.3,.9)
# ---- 11 choose three cards, write them down
for k in range(4): put(fx,paper(.25),S0(11)-.05+k*.1,.045,.4-.27*k)
for k,i in enumerate((3,4,5)): put(fx,click(),wd(11,i)-.03,.11,[.4,.3,-.4][k]); put(fx,bell([523.3,587.3,659.3][k],1.6,.5),wd(11,i)-.01,.055,[.4,.3,-.4][k])
put(fx,scratch(1.0),wd(11,7)+.1,.055); put(fx,pop(480,.13),wd(11,10)-.12,.10,-.5); ring2(wd(11,10)+.05,.022,-.5)
