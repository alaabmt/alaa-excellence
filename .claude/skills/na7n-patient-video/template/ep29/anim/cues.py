exec(open('../../kit/fx5.py').read())
def buzz(d=.32): t=tt(d); return norm(lp(np.sign(np.sin(2*np.pi*150*t)),600))*env(d,.02,.05)
# ---- 1 the phone buzzes; the message multiplies
for k in range(3): put(fx,buzz(),.02+k*.42,.060)
put(fx,bell(880,1.0,.5),wd(1,1)-.05,.055); put(fx,bell(1174.7,1.0,.5),wd(1,1)+.05,.045); put(fx,pop(430,.14),wd(1,3)-.1,.11); put(fx,pop(470,.13),wd(1,10)-.08,.11)
for k in range(10): put(fx,lp(whoosh(.35,900,1800,.35),3600),wd(1,11)-.1+k*.12,.034,.7*(-1)**k); put(fx,pop(560+22*k,.08),wd(1,11)+.32+k*.12,.060,.7*(-1)**k)
# ---- 2 my right to search; three windows
put(fx,bell(523.3,1.9,.5),wd(2,1)-.03,.070); put(fx,lp(whoosh(.4,600,1300,.4),2800),wd(2,2)-.15,.045,.4); put(fx,pop(500,.13),wd(2,3)-.1,.10,-.4); put(fx,paper(.35),wd(2,4)-.1,.070); rows(2,(11,13,16),.3)
# ---- 3 from someone who loves you
put(fx,lp(slide(.5,1),2000),cut(3)+.1,.050,-.3); put(fx,pop(420,.13),wd(3,2)-.05,.10); put(fx,bell(311.1,1.9,.5),wd(3,4)-.03,.075); put(fx,lp(heart(),220),wd(3,7)-.04,.17,-.3); put(fx,bell(523.3,1.9,.5),wd(3,10)-.03,.060)
for n in range(3): put(fx,pop(440+60*n,.14),wd(3,12)-.05+n*.26,.12,.4-.4*n); put(fx,bell([523.3,587.3,659.3][n],1.7,.5),wd(3,12)-.02+n*.26,.070,.4-.4*n)
# ---- 4 who wrote it
put(fx,bell(523.3,1.7,.5),wd(4,0),.065); put(fx,lp(whoosh(.5,500,1200,.4),2600),wd(4,1)-.1,.050); put(fx,pop(400,.15),wd(4,2)-.08,.12); put(fx,bell(349.2,1.8,.5),wd(4,2),.060)
for k in range(3): put(fx,lp(thud(.45),900),wd(4,3)+.05+k*.12,.12,.6-.6*k)
for n,k in enumerate((5,8,11)): put(fx,tick(1500),wd(4,k)-.08,.10,.6-.6*n); put(fx,shimmer(.6,440+80*n,8),wd(4,k)-.05,.022,.6-.6*n); put(fx,bell([523.3,587.3,659.3][n],1.9,.5),wd(4,k),.075,.6-.6*n)
ok(wd(4,13)-.05)
# ---- 5 the source, the date; the same for us
put(fx,bell(587.3,1.7,.5),wd(5,0),.065); put(fx,pop(430,.14),wd(5,1)-.05,.12,.2); put(fx,pop(480,.14),wd(5,3)-.05,.12,.2); put(fx,lp(thud(.35),1500),wd(5,4)-.03,.15,.2); put(fx,pop(520,.14),wd(5,5)-.05,.11); put(fx,shimmer(.9,523,10),wd(5,6),.022)
for k in range(5): put(fx,tick(1500+60*k),wd(5,9)+.1+k*.22,.075,.2)
put(fx,bell(659.3,1.9,.5),wd(5,13)-.03,.070); put(fx,lp(whoosh(.6,500,1200,.4),2600),wd(5,14)-.25,.045)
# ---- 6 are they selling; three signs go out
put(fx,bell(659.3,1.7,.5),wd(6,0),.065); put(fx,clink(1750),wd(6,2)-.05,.055,-.3); put(fx,clink(2050),wd(6,2)+.10,.045,-.3); put(fx,lp(whoosh(.5,900,400,.5),2000),wd(6,4)-.1,.050)
for n,(a_,e_) in enumerate(((7,8),(9,10),(11,12))): put(fx,shimmer(.55,784,9),wd(6,a_)-.1,.034); put(fx,bell(880,1.2,.5),wd(6,a_)-.06,.045); q_=we(6,e_)+(-.2 if n==2 else .05); put(fx,tick(900),q_,.16); put(fx,lp(thud(.6),600),q_+.03,.17); put(fx,bell(233.1,1.4,.5),q_+.03,.050)
# ---- 7 her key does not open my door
put(fx,clink(1700),cut(7)+.3,.042,-.3); put(fx,clink(1950),cut(7)+.55,.038,.3); put(fx,lp(heart(),220),wd(7,5)-.05,.17); put(fx,bell(523.3,2.0,.5),wd(7,5),.070)
put(fx,keys(.8),wd(7,7)-.05,.045); put(fx,creak(.35,95,165),wd(7,9)-.08,.032,-.4); put(fx,bell(587.3,1.8,.5),wd(7,9)+.05,.070,-.4); put(fx,lp(whoosh(.4,600,1200,.4),2600),wd(7,10)-.05,.040)
for k in range(5): put(fx,lp(tick(700),2400),wd(7,11)+.12+k*.16,.12,.4)
put(fx,bell(311.1,2.0,.5),wd(7,12)-.02,.070,.4)
# ---- 8 ask before you try
rows(8,(0,1,2),.1); put(fx,bell(415.3,1.6,.5),wd(8,3),.075); put(fx,bell(415.3,1.6,.5),wd(8,3)+.32,.065)
put(fx,lp(slide(.4,1),1600),wd(8,9)-.35,.060); put(fx,clink(980),wd(8,9)+.04,.075); put(fx,lp(thunder(1.0),420),wd(8,9)+.04,.13); put(fx,bell(277.2,1.9,.5),wd(8,11)-.03,.060); say(wd(8,12),.3); put(fx,bell(659.3,1.9,.5),wd(8,15)-.03,.070)
# ---- 9 the medicine stays; the message passes
put(fx,lp(thud(.6),900),cut(9)+.3,.17); ok(wd(9,2),.2); put(fx,lp(whoosh(1.9,700,350,.55),1900),wd(9,5)-.1,.080); put(fx,bell(523.3,1.9,.5),wd(9,8)-.02,.060)
# ---- 10 to the pharmacist, to the doctor, with two questions
put(fx,pop(430,.13),wd(10,0)-.02,.10); put(fx,lp(whoosh(.4,600,1200,.4),2600),wd(10,2)-.3,.045,.3); team(10,(2,4)); ask(10,(6,8,11))
# ---- 11 the finger stops
put(fx,lp(slide(.8,1),1500),cut(11)+.1,.040,.3); put(fx,lp(heart(),220),wd(11,2),.14); put(fx,lp(thud(.35),1300),wd(11,4)-.02,.17); put(fx,bell(440,1.7,.5),wd(11,4),.080); put(fx,bell(880,1.0,.5),wd(11,9)-.05,.040,.4); put(fx,buzz(.25),wd(11,9)+.02,.045,.4); put(bed,wind(1.9,300)*env(1.9,.5,.5),wd(11,10)-.1,.044); put(fx,bell(293.7,2.0,.5),wd(11,12)-.03,.070)
# ---- 12 one trusted site, saved
for k in range(3): put(fx,pop(420+45*k,.11),cut(12)+.2+k*.12,.075,.2)
put(fx,shimmer(.8,659,10),wd(12,5)-.05,.026); put(fx,bell(659.3,2.0,.5),wd(12,5),.085); put(fx,bell(523.3,1.8,.5),wd(12,6)-.03,.050); put(fx,tick(1500),wd(12,8)-.02,.12); ok(wd(12,8)+.05)
