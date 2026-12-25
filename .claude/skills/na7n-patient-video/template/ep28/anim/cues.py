exec(open('../../kit/fx5.py').read())
# ---- 1 the office; a question; silence; the street
put(bed,murmur(4.6)*env(4.6,.4,.5),0,.010)
for k in range(9): put(fx,tick(1600+rg.uniform(-200,300)),.12+k*.13,.030,-.2)
say(wd(1,2),-.4); put(fx,bell(349.2,1.7,.5),wd(1,4)-.03,.055,.3); put(fx,lp(heart(),220),wd(1,8)-.02,.16); 
for k in range(3): put(fx,pop(380,.10),wd(1,8)+.05+k*.17,.065,.3)
for k in range(3): put(fx,lp(thud(.22),1000),wd(1,10)+.12+k*.40,.12,.1*(-1)**k)
put(fx,pop(430,.15),wd(1,11)-.05,.11,.3); put(fx,bell(311.1,1.9,.5),wd(1,12)-.03,.065,.3)
# ---- 2 friends go dark
put(fx,pop(430,.13),cut(2)+.1,.10); put(fx,paper(.3),cut(2)+.1,.050); say(wd(2,9),0); put(fx,bell(311.1,1.9,.5),wd(2,11)-.03,.070)
for k in range(9): put(fx,tick(1200-70*k),wd(2,12)-.05+k*.27+.1,.100,.5*(-1)**k); put(fx,bell(587.3*2**(-k*1.5/12),1.0,.5),wd(2,12)-.05+k*.27+.1,.026,.5*(-1)**k)
put(bed,wind(2.4,280)*env(2.4,.8,.7),wd(2,15)-.2,.036)
# ---- 3 not contagious; a handshake; tea
ok(wd(3,1)-.02,0,1.1); put(fx,lp(whoosh(.5,500,1100,.5),2200),wd(3,3)-.1,.055); put(fx,lp(thud(.45),1000),wd(3,3)+.55,.17); put(fx,bell(587.3,2.0,.5),wd(3,5)-.03,.080); put(fx,lp(heart(),220),wd(3,5),.15)
for k in range(3): put(fx,clink(1650+160*k),wd(3,6)+.05+k*.22,.045,-.5+.5*k)
put(fx,bell(523.3,2.1,.5),wd(3,8)-.03,.070); put(fx,bell(659.3,2.1,.5),wd(3,8)+.05,.050)
# ---- 4 the key and three doors
put(fx,keys(1),wd(4,2)-.1,.060); put(fx,bell(659.3,2.0,.5),we(4,3)+.02,.060)
for n,k in enumerate((4,6,7)): put(fx,clink(2100),wd(4,k)-.16,.040,.6-.6*n); put(fx,creak(.35,95,165),wd(4,k)-.08,.030,.6-.6*n); put(fx,bell([523.3,587.3,659.3][n],1.8,.5),wd(4,k)+.02,.065,.6-.6*n)
# ---- 5 closed doors; the red light; one opens
put(fx,lp(thud(.8),700),cut(5)+.15,.19); put(fx,bell(311.1,1.9,.5),wd(5,3)-.03,.065); put(fx,pop(380,.16),wd(5,5)-.05,.11,.4)
for k in range(2): put(fx,bell(784,.8,.5),wd(5,8)+k*.36,.045,-.5); put(fx,bell(622.3,.8,.5),wd(5,8)+.18+k*.36,.045,-.5)
put(fx,creak(.35,95,165),wd(5,9)-.02,.032); put(fx,lp(heart(),220),wd(5,9)+.25,.16); put(fx,bell(523.3,2.0,.5),wd(5,9)+.3,.070)
# ---- 6 three circles
for n,k in enumerate((3,7,10)): put(fx,lp(whoosh(.5,500+200*n,1100+200*n,.4),2800),wd(6,k)-.15,.050); put(fx,pop([520,440,360][n],.16),wd(6,k)-.05,.12); put(fx,bell([659.3,523.3,415.3][n],1.9,.5),wd(6,k),.070)
for n,k in enumerate((5,8,12)): put(fx,tick(1500-150*n),wd(6,k)-.02,.075)
# ---- 7 not in the flare; a good day; ready words
put(fx,paper(.35),cut(7)+.05,.070); put(fx,lp(thunder(1.2),280),wd(7,2)-.05,.10); put(fx,shimmer(1.0,523,10),wd(7,4)-.05,.022); put(fx,scratch(.45),wd(7,8)-.22,.060,-.2); put(fx,bell(587.3,2.0,.5),wd(7,8)-.03,.075); put(fx,bell(440,1.6,.5),wd(7,9)-.04,.055); write(7,10,11)
# ---- 8 the ready sentence
put(fx,paper(.35),cut(8)+.02,.070)
for a_,b_ in ((2,5),(6,9),(10,12),(13,14)): write(8,a_,b_)
put(fx,bell(587.3,1.8,.5),we(8,9)-.05,.060); put(fx,bell(659.3,1.9,.5),we(8,14)-.05,.070)
# ---- 9 the door closes gently
put(fx,pop(430,.13),wd(9,1)-.05,.10,.3); put(fx,bell(349.2,1.7,.5),wd(9,4)-.03,.060); put(fx,creak(.55,80,140),wd(9,5)-.02,.030,.2); put(fx,lp(thud(.45),900),wd(9,7)+.16,.15,.2); put(fx,tick(1400),wd(9,7)+.22,.10,.2); put(fx,bell(523.3,2.0,.5),wd(9,8)-.03,.075); say(wd(9,11),-.4)
# ---- 10 what I need at work; the report
for k in range(5): put(fx,tick(1600+rg.uniform(-200,300)),cut(10)+.3+k*.15,.028,.3)
for n,k in enumerate((6,9)): put(fx,pop(420+50*n,.14),wd(10,k)-.1,.12,.2); put(fx,bell([440,523.3][n],1.7,.5),wd(10,k)-.05,.068,.2)
put(fx,paper(.4),wd(10,14)-.25,.090,-.3); put(fx,lp(slide(.6,1),1800),wd(10,14)-.05,.055); put(fx,lp(heart(),220),wd(10,16),.15,.3); ok(wd(10,16)-.02,.3)
# ---- 11 the team
team(11,(2,8,12)); put(fx,paper(.3),wd(11,3)-.08,.070,.5)
# ---- 12 one sentence, one trusted person
put(fx,paper(.3),cut(12)+.02,.065); write(12,3,5); write(12,6,8); say(wd(12,9)+.05,.3); put(fx,lp(heart(),220),wd(12,12)-.05,.16); put(fx,bell(523.3,2.1,.5),wd(12,12)-.03,.075); put(fx,bell(784,2.1,.5),wd(12,12)+.04,.040)
