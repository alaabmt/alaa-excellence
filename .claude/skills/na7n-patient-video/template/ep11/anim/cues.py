exec(open('../../kit/fx3.py').read())
# ---- 1 the shoes shuffle by the door; tired; a worry; a question
put(bed,wind(5.0,300)*env(5.0,.6,1.0),-.1,.020); put(fx,creak(.4,55,85),.5,.016,.4)
for k in range(3): put(fx,step(.7),wd(1,2)+.05+k*.22,.10,-.2)
put(fx,pop(330,.13),wd(1,3)-.04,.10,.4); low(wd(1,4)-.02,.13); put(fx,lp(whoosh(.6,400,200,.4),1200),wd(1,5)-.1,.045); put(fx,lp(heart(),220),wd(1,7)-.02,.15); put(fx,lp(heart(),220),wd(1,8)+.2,.12)
put(fx,pop(480,.14),wd(1,9)-.08,.11,-.2); put(fx,bell(587.3,1.7,.5),wd(1,11)-.03,.070,-.2)
# ---- 2 a heart; three women; three low batteries
for k in range(3): put(fx,pop(400+40*k,.12),S0(2)-.05+[0,.55,.85][k],.085,[0,.5,-.5][k])
put(fx,bell(523.3,1.8,.5),wd(2,1)-.05,.070); put(fx,paper(.4),wd(2,3)-.08,.060)
for k in range(3): put(fx,lp(pop(300-25*k,.13),1500),wd(2,6+k)-.06,.11,[0,.5,-.5][k])
low(wd(2,8)+.02,.13); put(fx,lp(bell(392,1.7,.45),2400),wd(2,12)-.03,.060)
# ---- 3 yes, and one low step after another; the experts
put(fx,bell(659.3,2.0,.5),wd(3,3)-.05,.085); put(fx,bell(523.3,2.0,.5),wd(3,3)+.02,.060); put(fx,shimmer(.6,523,8),wd(3,3)+.05,.026)
for a in (wd(3,4)-.1,wd(3,7)):
    for k in range(3): put(fx,step(.8),a+.2+k*.27,.11,.3)
    put(fx,bell(440 if a<wd(3,5) else 523.3,1.5,.5),a+.7,.050,.2)
for k in range(4): put(fx,pop(430+35*k,.11),wd(3,9)-.23+k*.16,.080,.5-.33*k)
put(fx,bell(587.3,1.7,.5),wd(3,12)-.03,.060)
# ---- 4 footsteps in the park, a calm heart, the battery fills; the medicine stays
for k in range(9): put(fx,step(.55),S0(4)+.1+k*.56,.070,.15*(-1)**k)
put(bed,wind(4.6,420)*env(4.6,.6,.9),S0(4)-.1,.018)
for k in range(3): put(fx,lp(heart(),220),wd(4,2)+k*1.3,.14)
charge(wd(4,6)-.05,1.2,1,.030,-.4); put(fx,bell(587.3,1.7,.5),wd(4,7)+.2,.060,-.3)
put(fx,lp(thud(.7),900),wd(4,8)+.05,.13,.2); put(fx,click(),wd(4,8)+.35,.09,-.3); lock(wd(4,12)-.02,.3,.9)
# ---- 5 amber light, then heart, lungs, muscles; the doctor first
put(fx,click(),wd(5,1)-.05,.12,-.4); put(fx,lp(bell(349.2,2.0,.5),2600),wd(5,1)-.02,.080,-.4)
put(fx,lp(heart(),220),wd(5,8)-.05,.18,.2); put(fx,lp(heart(),220),wd(5,8)+.55,.14,.2); put(fx,breath(.8,1),wd(5,10)-.05,.070,.2); put(fx,lp(thud(.7),500),wd(5,12)-.03,.14,.2)
for k,i in enumerate((8,10,12)): put(fx,pop(400+40*k,.12),wd(5,i)-.08,.09,-.4)
put(fx,bell(523.3,1.8,.5),wd(5,13)-.03,.070); put(fx,bell(659.3,1.8,.5),wd(5,15)-.03,.065)
# ---- 6 steps from room to room, three bars; sun, hat, sunscreen
for k in range(7): put(fx,step(.8),S0(6)+.05+k*.42,.10,.5-.13*k)
for k in range(3): put(fx,pop(430+60*k,.12),wd(6,5)-.02+k*.42,.10,.4); put(fx,bell([440,523.3,587.3][k],1.4,.5),wd(6,5)+.02+k*.42,.050,.4)
put(fx,shimmer(.9,523,10),wd(6,8)+.1,.030,.4); put(fx,lp(whoosh(.55,700,300,.4),1800),wd(6,11)-.05,.065,.1); put(fx,cloth(),wd(6,12)+.1,.08,.1); put(fx,pop(480,.13),wd(6,14)-.12,.11,-.4); put(fx,bell(587.3,1.7,.5),wd(6,14)-.05,.060,-.4)
# ---- 7 the hand settles on the pillow, a call; the foot moves gently; it calms down
put(fx,lp(heart(),220),wd(7,1)-.02,.16); put(fx,lp(whoosh(.7,600,220,.5),1300),wd(7,3)-.08,.055); put(fx,cloth(),wd(7,3)+.2,.08); put(fx,lp(thud(.6),420),wd(7,3)+.32,.15); put(fx,pop(430,.13),wd(7,4)-.1,.10,-.4); ring2(wd(7,4)+.05,.024,-.4); ring2(wd(7,5)-.02,.024,-.4)
for k in range(3): up(wd(7,6)-.1+k*1.5,.65,.018,-.2); down(wd(7,6)+.65+k*1.5,.65,.016,-.2)
put(fx,sweep(1.0,440,262,1)*env(1.0,.2,.5),wd(7,11)-.02,.030,.3); put(fx,bell(523.3,2.0,.5),wd(7,12)+.25,.070,.3)
# ---- 8 ambulance
amb_van(8,2,7,11,12)
# ---- 9 three questions
ask(9,(3,7,10))
# ---- 10 three drawings; no appointment; the sheet on the fridge
put(fx,paper(.4),S0(10)-.05,.075)
for k,a in enumerate((wd(10,3),wd(10,4)+.1,wd(10,5)+.1)): put(fx,scratch(.45),a-.08,.060,.1); put(fx,pop(430+45*k,.12),a+.1,.075,.1)
low(wd(10,7)-.02,.10); put(fx,paper(.4),wd(10,11)-.12,.080); put(fx,click(),wd(10,11)+.22,.14); put(fx,bell(523.3,1.8,.5),wd(10,11)+.05,.060)
for k in range(3): put(fx,pop(440+45*k,.11),wd(10,12)-.06+k*.16,.075,.1)
put(fx,bell(659.3,1.8,.5),wd(10,13),.060)
# ---- 11 four feet in the corridor
for k in range(12): put(fx,step(.7 if k%2 else .5),S0(11)+.05+k*.39,.090 if k%2 else .065,.25 if k%2 else -.25)
put(fx,pop(440,.14),wd(11,2)-.1,.11,.2); put(fx,bell(523.3,1.7,.5),wd(11,2)-.05,.060,.2); put(fx,bell(587.3,1.7,.5),wd(11,4)-.03,.050,.2); put(fx,bell(659.3,1.9,.5),wd(11,8)-.03,.070)
# ---- 12 two cards: a calm sea and a rough one
put(fx,pop(440,.14),wd(12,1)+.36,.11,.2); put(bed,seaS(3.6,.35,.5,520)*env(3.6,.6,.9),wd(12,1)+.3,.035)
for k in range(4): put(fx,step(.7),wd(12,6)-.05+k*.42,.090,-.3)
put(fx,bell(523.3,1.7,.5),wd(12,10)-.05,.060); put(fx,pop(400,.14),wd(12,11)-.1,.11,.2); put(bed,seaS(3.0,.55,.9,620)*env(3.0,.5,1.0),wd(12,11)-.05,.060); put(fx,pop(500,.12),wd(12,14)-.08,.10,-.4); ring2(wd(12,14)+.05,.024,-.4); put(fx,bell(659.3,1.8,.5),wd(12,15)-.03,.065)
