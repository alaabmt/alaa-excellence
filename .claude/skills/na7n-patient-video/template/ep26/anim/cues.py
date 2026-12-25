exec(open('../../kit/fx5.py').read())
# ---- 1 the lamp goes off; the night; the question
put(bed,crick(4.4),.6,.016,.3); put(fx,tick(1500),wd(1,1)+.05,.16,.4); put(fx,lp(thud(.4),900),wd(1,1)+.06,.10,.4); put(fx,breath(.9,0),wd(1,2)+.1,.045,-.2)
put(bed,wind(2.4,300)*env(2.4,.6,.6),wd(1,3)-.1,.040); put(fx,pop(330,.2),wd(1,5)-.08,.13); put(fx,bell(311.1,2.2,.5),wd(1,5)-.02,.085); put(fx,lp(heart(),220),wd(1,7),.16); put(fx,bell(277.2,2.2,.5),wd(1,8),.060)
# ---- 2 twenty-one lanterns, one by one
put(fx,bell(440,1.8,.5),wd(2,2)-.05,.055)
a=wd(2,7)-.05; z=(we(2,9)+.15-a)/21
for k in range(21): put(fx,bell(392*2**([0,2,4,7,9,12,14][k%7]/12)*(1+(k//7)*.5),1.1,.5),a+k*z,.034,.7*(-1)**k*(1-k/28)); put(fx,lp(whoosh(.22,900,500,.3),2600),a+k*z,.022,.7*(-1)**k)
put(bed,wind(3.2,300)*env(3.2,.7,.9),wd(2,14)-.1,.036); put(fx,bell(311.1,1.9,.5),wd(2,16)-.05,.070,-.4)
# ---- 3 a heart; calm sea, then waves; a day nobody knows
put(fx,lp(heart(),220),wd(3,1)-.04,.17); put(fx,bell(523.3,1.9,.5),wd(3,1),.065)
put(bed,lp(nz(2.9),900)*env(2.9,.6,.5)*(.55+.45*np.sin(2*np.pi*.45*tt(2.9))),wd(3,2)-.1,.030); put(bed,wind(1.3,420)*env(1.3,.3,.5),wd(3,5)+.1,.060); put(fx,lp(thunder(),320),wd(3,6),.13)
put(fx,paper(.35),wd(3,7)-.12,.065)
for k in range(8): put(fx,pop(470+30*(k%3),.10),wd(3,7)+.22+k*.42,.070,.5*(-1)**k)
put(fx,bell(415.3,1.7,.5),wd(3,9)-.05,.060)
# ---- 4 the waiting room; the thought; two roads; four lines
put(bed,murmur(3.4)*env(3.4,.5,.6),cut(4),.012); put(fx,pop(420,.13),wd(4,4)-.1,.10,-.5); put(fx,breath(1.0,0),wd(4,5)+.1,.050,-.4); put(fx,pop(360,.18),wd(4,8)-.1,.12,.3); put(fx,bell(311.1,2.0,.5),wd(4,8)-.04,.080,.3)
put(fx,pop(430,.13),wd(4,11)-.05,.10,-.5); put(fx,lp(slide(.6,1),1800),wd(4,11)-.05,.040,-.5); put(fx,bell(440,1.7,.5),wd(4,12)-.05,.060,-.5); put(fx,pop(500,.13),wd(4,13)-.02,.11,.5); put(fx,lp(slide(.7,1),2000),wd(4,13),.040,.5); put(fx,bell(587.3,2.0,.5),wd(4,14)-.02,.075,.5)
for k in range(4): put(fx,pop(420+45*k,.13),wd(4,16)+k*.16,.090,.4-.25*k); put(fx,bell([392,440,523.3,587.3][k],1.6,.5),wd(4,16)+.05+k*.16,.045,.4-.25*k)
# ---- 5 the light opens the other half
put(bed,lp(hp(nz(2.6),1200),5200)*env(2.6,.4,1.2),cut(5),.010); put(fx,lp(whoosh(1.4,500,1400,.5),3000),wd(5,1)-.1,.055); put(fx,shimmer(1.3,392,12),wd(5,2),.022); put(fx,bell(523.3,1.9,.5),wd(5,4)-.05,.070)
up(wd(5,8)-.05,.7,.032,-.3); put(fx,bell(659.3,2.0,.5),wd(5,8)+.1,.080,-.3)
for k in range(5): put(fx,pop(430+30*k,.11),wd(5,12)-.02+k*.12,.075,.5-.25*k)
for k in range(3): put(fx,pop(520-60*k,.13),wd(5,16)-.05+k*.18,.095,.4-.4*k); put(fx,bell([587.3,466.2,349.2][k],1.6,.5),wd(5,16)+k*.18,.050,.4-.4*k)
# ---- 6 not the whole road, three steps
put(bed,wind(3.0,300)*env(3.0,.5,.6),cut(6),.036); put(fx,pop(340,.18),wd(6,3)-.1,.11,.3); put(fx,bell(311.1,1.7,.5),wd(6,4)-.05,.065,.3); put(fx,lp(whoosh(.5,700,1600,.4),3200),wd(6,5)-.15,.050)
for n,t_ in enumerate((wd(6,6)-.1,wd(6,7),wd(6,10)-.05)): put(fx,lp(thud(.5),1300),t_+.12,.14,.1*n); put(fx,bell([523.3,659.3,784][n],2.0,.5),t_+.12,.080,.1*n)
# ---- 7 three lines on the fridge
put(fx,paper(.4),cut(7)+.05,.085); put(fx,tick(1300),cut(7)+.42,.10); put(fx,pop(440,.12),wd(7,1)-.02,.09,-.6); put(fx,pop(500,.12),wd(7,2)-.02,.09,-.4)
for a_,b_ in ((7,9),(10,11),(12,15)): write(7,a_,b_)
put(fx,tick(1500),we(7,15)-.02,.12); put(fx,bell(659.3,1.8,.5),we(7,15),.070)
# ---- 8 the big cloud becomes a small slice of the day
put(bed,wind(2.7,330)*env(2.7,.6,.7),cut(8),.044); put(fx,lp(thunder(1.2),260),wd(8,2)-.05,.10); down(wd(8,5)-.05,.8,.030); put(fx,pop(520,.12),wd(8,7)+.12,.11,.3)
for k in range(5): put(fx,tick(1800),wd(8,8)+k*.24,.050,.3)
put(fx,bell(587.3,1.9,.5),wd(8,8)-.03,.070); put(fx,paper(.35),wd(8,10)-.12,.070)
for k in range(3): put(fx,scratch(.45),wd(8,11)-.2+k*.38,.050,.2-.3*k)
put(fx,shimmer(1.1,523,10),wd(8,14)-.05,.024); put(fx,bell(784,2.2,.5),wd(8,17)-.05,.065); put(fx,bell(523.3,2.2,.5),wd(8,17)-.05,.070)
# ---- 9 the fear becomes three questions
put(fx,pop(350,.18),wd(9,0)-.05,.10,.3); down(wd(9,2)-.4,.45,.026,.3); ask(9,(2,6,10))
# ---- 10 the team
team(10,(1,2,8))
# ---- 11 a line, then a question
put(fx,paper(.3),cut(11)+.02,.065); write(11,3,8); put(fx,pop(480,.13),wd(11,9)-.08,.12); put(fx,lp(slide(.3,1),2200),wd(11,9),.045); write(11,10,13); put(fx,bell(659.3,2.0,.5),we(11,13)-.05,.075)
