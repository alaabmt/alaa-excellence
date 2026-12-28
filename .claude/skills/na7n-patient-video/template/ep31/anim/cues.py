exec(open('../../kit/fx5.py').read())
# ---- 1 an empty cradle; a gentle question
for k in range(3): put(fx,creak(.5,70,110),.1+k*1.55,.020,-.3)
put(fx,shimmer(.9,659,10),wd(1,1)-.1,.032,-.2); put(fx,bell(659.3,2.0,.5),wd(1,1)-.03,.075,-.2); put(fx,pop(430,.14),wd(1,4)-.1,.12); put(fx,bell(349.2,2.0,.5),wd(1,4)-.05,.075); put(fx,lp(heart(),220),wd(1,8),.15)
# ---- 2 mothers and babies
for n,(a_,b_) in enumerate(((2,10),(4,9),(5,8))): put(fx,pop(420+40*n,.14),wd(2,a_)-.12,.11,.5-.5*n)
for n,k in enumerate((8,9,10)): put(fx,bell([523.3,587.3,659.3][n],2.0,.5),wd(2,k)-.05,.075,.4-.4*n); put(fx,shimmer(.6,784,8),wd(2,k)-.05,.022,.4-.4*n)
# ---- 3 high risk is a name; closer visits
put(fx,pop(400,.15),cut(3)+.1,.11); put(fx,tick(1100),wd(3,6)-.05,.10); put(fx,bell(293.7,2.0,.5),wd(3,7)-.03,.080); put(fx,paper(.4),wd(3,9)-.2,.075)
for k in range(9): put(fx,tick(1400+45*k),wd(3,10)-.05+k*.13,.080,.3-.07*k)
# ---- 4 six quiet months; the doctor decides; high waves
put(bed,wind(3.6,420)*env(3.6,.6,1.6),cut(4)+.3,.040)
for k in range(6): put(fx,bell([392,440,493.9,523.3,587.3,659.3][k],1.6,.5),wd(4,3)+(wd(4,8)-wd(4,3))*(k+.6)/6,.052,.6-.24*k)
put(fx,shimmer(.7,784,9),wd(4,10)-.05,.026,-.4); put(fx,pop(440,.14),wd(4,12)-.1,.12); put(fx,bell(523.3,1.8,.5),wd(4,13)-.03,.065)
put(bed,wind(3.9,300)*env(3.9,.5,.8),wd(4,15)-.1,.095); put(fx,lp(thunder(1.6),420),wd(4,17)-.05,.12); put(fx,bell(233.1,1.8,.5),wd(4,19)-.03,.080,-.4)
# ---- 5 who needs more care
for n,k in enumerate((4,7,11,13,15)): put(fx,pop(400+35*n,.14),wd(5,k)-.1,.11,.2); put(fx,bell([392,370,349.2,329.6,311.1][n],1.5,.5),wd(5,k)-.05,.060,.2)
for k in range(2): put(fx,lp(heart(),220),wd(5,11)+k*.6,.13,-.4)
# ---- 6 a story, quietly
put(bed,wind(13,260)*env(13,1.2,1.6),cut(6),.026); put(fx,pop(400,.14),wd(6,8)-.1,.09); put(fx,bell(349.2,1.8,.5),wd(6,10)-.03,.050); put(fx,lp(slide(.8,0),1500),wd(6,17)-.1,.045,-.4); put(fx,bell(261.6,2.4,.4),wd(6,22)-.03,.055)
# ---- 7 the plan has three lines; ask for another way
put(fx,bell(329.6,2.0,.5),wd(7,1)-.03,.050); put(fx,paper(.4),wd(7,4)-.3,.070)
for n,k in enumerate((4,7,9)): put(fx,tick(1500+90*n),wd(7,k)-.03,.10,.2); put(fx,bell([523.3,587.3,659.3][n],1.7,.5),wd(7,k),.062,.2)
say(wd(7,14),.4); put(fx,bell(659.3,1.9,.5),wd(7,17)-.03,.065)
# ---- 8 never alone
put(fx,lp(thud(.5),900),cut(8)+.1,.15); put(fx,lp(whoosh(.4,500,1000,.5),2200),cut(8)+.1,.045,.4); stop(wd(8,1)-.02); rows(8,(7,11),.2); ok(wd(8,9)-.05,-.4); put(fx,lp(whoosh(.5,500,1100,.5),2400),wd(8,12)-.1,.045,-.4); put(fx,bell(587.3,1.8,.5),wd(8,12),.060,-.4)
# ---- 9 three questions
ask(9,(8,13,16))
# ---- 10 the two doctors work together
team(10,(2,5)); up(wd(10,7)-.1,.7,.022); put(fx,bell(659.3,2.0,.5),wd(10,8)-.03,.080); put(fx,bell(880,1.8,.5),wd(10,8)+.08,.055)
# ---- 11 the question goes into the bag
put(fx,scratch(1.7),wd(11,2)+.2,.060,.1); put(fx,paper(.45),wd(11,6)-.3,.085); put(fx,lp(slide(.45,0),1700),wd(11,6)+.05,.055); put(fx,lp(thud(.4),1000),wd(11,7)+.1,.15); put(fx,pop(470,.13),wd(11,8)-.1,.11,.4); put(fx,bell(587.3,1.9,.5),wd(11,8)-.03,.070,.4)
