exec(open('../../kit/fx3.py').read())
# ---- 1 a quiet clinic; a sentence; a doubt
put(fx,pop(450,.13),wd(1,3)-.1,.10,-.3); put(fx,bell(493.9,1.8,.5),wd(1,5)-.03,.060,-.3); put(fx,lp(whoosh(.6,280,650,.5),1700),wd(1,9)-.2,.05,.2); put(fx,lp(bell(349.2,2.0,.45),2400),wd(1,12)-.03,.070)
# ---- 2 a hand on the shoulder; the results stay
put(fx,paper(.35),S0(2)-.02,.065,.4); put(fx,cloth(),wd(2,0),.060); put(fx,lp(heart(),220),wd(2,1)-.02,.17); put(fx,bell(523.3,2.0,.5),wd(2,1)+.02,.070)
put(fx,lp(heart(),220),wd(2,4)-.02,.13); put(fx,bell(587.3,1.8,.5),wd(2,5)-.03,.060); put(fx,bell(440,1.7,.5),wd(2,9)-.03,.050); put(fx,pop(430,.13),wd(2,13)-.05,.080,.4); put(fx,bell(659.3,1.9,.5),wd(2,16)-.05,.060,.4)
# ---- 3 four women, one cloud
for k in range(4): put(fx,pop(400+35*k,.12),S0(3)+k*.14,.080,.5-.33*k)
put(fx,bell(523.3,1.7,.5),wd(3,2)-.03,.055); put(fx,lp(whoosh(.6,280,650,.5),1700),wd(3,10)-.15,.05,-.2); put(fx,lp(bell(349.2,2.0,.45),2400),wd(3,10)+.05,.070,-.2)
# ---- 4 three causes
for k,i in enumerate((3,9,13)): put(fx,pop(400+30*k,.14),wd(4,i)-.1,.11); put(fx,lp(bell([349.2,392,440][k],1.9,.45),2600),wd(4,i)+.05,.060)
put(bed,lp(hp(nz(3.0),900),3200)*env(3.0,.8,1.2),wd(4,3),.008); put(fx,lp(thud(.8),900),wd(4,13)+.3,.12)
# ---- 5 a circle; the clouds shrink
for k in range(6): put(fx,pop(380+30*k,.12),S0(5)-.05+k*.09,.060,[0,.3,.3,0,-.3,-.3][k])
put(fx,lp(whoosh(1.4,500,250,.5),1600),wd(5,5)-.05,.045); put(fx,bell(523.3,1.8,.5),wd(5,9)-.03,.065); put(fx,bell(659.3,1.9,.5),wd(5,10)-.03,.065); put(fx,lp(heart(),220),wd(5,9)+.02,.13); put(fx,shimmer(.7,587,9),wd(5,12)+.1,.022)
# ---- 6 two weeks; an untouched cup; the call
for k in range(14): put(fx,tick(1200 if k%2 else 1500),wd(6,2)-.05+k*(wd(6,5)+.5-wd(6,2))/14,.040,.4-.8*(k%7)/6)
put(fx,lp(bell(329.6,2.0,.45),2400),wd(6,7)-.03,.060); put(fx,lp(tick(2100),3500),wd(6,11)-.05,.060,-.4); put(fx,lp(thud(.7),900),wd(6,11)+.02,.11,-.4); put(fx,lp(bell(311.1,1.9,.45),2300),wd(6,15)-.03,.055)
put(fx,pop(500,.13),wd(6,16)-.12,.10); ring2(wd(6,16)+.02,.026); put(fx,bell(587.3,1.8,.5),wd(6,17)-.02,.060)
# ---- 7 you speak first
put(fx,pop(520,.14),wd(7,0)-.08,.11,.4); put(fx,bell(587.3,1.8,.5),wd(7,1)-.03,.065,.4)
for k in range(3): put(fx,lp(thud(.55),700),wd(7,4)-.06+k*.16,.090,.1-.3*k)
put(fx,lp(bell(349.2,1.8,.45),2400),wd(7,5)-.02,.055)
# ---- 8 what to say, in three parts
for i,f in ((2,430),(8,470),(11,510)): put(fx,pop(f,.13),wd(8,i)-.1,.11,.2)
put(fx,bell(523.3,1.7,.5),wd(8,6)-.03,.060,.2); put(fx,bell(587.3,1.7,.5),wd(8,10)-.03,.060,.2); put(fx,bell(659.3,1.8,.5),wd(8,16)-.03,.060,.2)
# ---- 9 the circle of care; the phone
put(fx,lp(whoosh(.6,300,800,.5),2000),wd(9,0)-.05,.05)
for k,(i,p) in enumerate(((2,.5),(4,-.5),(5,0))): put(fx,bell([523.3,587.3,659.3][k],1.8,.5),wd(9,i)-.03,.070,p); put(fx,pop(420+40*k,.12),wd(9,i)-.06,.080,p)
put(fx,lp(whoosh(.5,300,800,.5),2000),wd(9,6)-.15,.05); put(fx,pop(480,.13),wd(9,13)-.1,.10); ring2(wd(9,13)+.02,.026); put(fx,bell(523.3,1.7,.5),wd(9,14)-.02,.055)
# ---- 10 a door opens; the ambulance
low(wd(10,3)-.03,.10); put(fx,creak(.5,70,110),wd(10,6)-.05,.022,-.4); put(fx,step(.8),wd(10,7)-.05,.09,-.4); put(fx,step(.8),wd(10,7)+.28,.08,-.3); put(fx,lp(heart(),220),wd(10,8)-.02,.15); put(fx,bell(523.3,1.8,.5),wd(10,8)+.02,.060)
put(fx,siren(1.6),wd(10,10)-.1,.020); put(fx,pop(400,.14),wd(10,11)-.1,.11)
# ---- 11 one line in the notebook
put(fx,paper(.4),S0(11)-.05,.075); put(fx,scratch(max(.5,wd(11,5)-wd(11,3)+.1)),wd(11,3)-.05,.060,.1); put(fx,scratch(max(.4,wd(11,8)-wd(11,5)-.25)),wd(11,5)+.35,.060,.1); put(fx,bell(587.3,1.8,.5),wd(11,9)-.03,.060); put(fx,pop(470,.13),wd(11,11)-.12,.10,-.4); put(fx,bell(659.3,1.9,.5),wd(11,12)-.02,.060)
