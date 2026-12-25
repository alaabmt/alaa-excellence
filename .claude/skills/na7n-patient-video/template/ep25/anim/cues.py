exec(open('../../kit/fx4.py').read())
# ---- 1 the leaflet unrolls; the pill in the hand
for k in range(6): put(fx,paper(.28),.05+k*.34,.075-.006*k,-.3)
put(fx,lp(whoosh(1.6,900,300,.4),1800),.1,.055,-.3); put(fx,lp(heart(),220),wd(1,3),.17,.3); put(fx,lp(heart(),220),wd(1,4)+.05,.15,.3); put(fx,pop(430,.13),wd(1,5)-.05,.11); put(fx,clink(1500),wd(1,6)-.05,.040); put(fx,bell(415.3,2.0,.5),wd(1,9)-.05,.075,.3)
# ---- 2 a heart; the cloud over eleven people; a barrier
put(fx,lp(heart(),220),wd(2,1)-.03,.16); put(fx,bell(523.3,1.9,.5),wd(2,1),.065)
for k in range(11): put(fx,pop(400+24*k,.09),wd(2,2)+k*.05,.050,.6*(-1)**k)
put(bed,wind(wd(2,12)-wd(2,6)+.8,330)*env(wd(2,12)-wd(2,6)+.8,.7,.9),wd(2,6)-.2,.042); put(fx,lp(thunder(),300),wd(2,8),.10); put(fx,lp(slide(.5,1),1600),wd(2,11)-.15,.070); put(fx,lp(thud(.9),800),wd(2,11)+.3,.17); put(fx,bell(311.1,1.7,.5),wd(2,11)+.3,.055)
# ---- 3 some have it, most do not
for k in range(10): put(fx,pop(430+18*k,.08),cut(3)-.02+k*.045,.040,.6*(-1)**k)
for k in range(4): put(fx,pop(520,.10),wd(3,1)-.05+.12*k,.080,.5*(-1)**k)
put(fx,bell(415.3,1.6,.5),wd(3,2)-.05,.060)
for k in range(8): put(fx,tick(1900+40*k),wd(3,4)+k*.09,.045,.5*(-1)**k)
ok(wd(3,6)-.02)
# ---- 4 the seesaw; the pill; two bars
put(fx,creak(.7,60,110),wd(4,1)-.08,.034); put(fx,lp(thud(.9),800),wd(4,2)+.2,.17,-.3); put(fx,bell(349.2,1.7,.5),wd(4,2),.065,-.3); put(fx,paper(.35),wd(4,5)-.1,.070); put(fx,pop(430,.14),wd(4,8)-.1,.12); put(fx,bell(523.3,1.7,.5),wd(4,8)-.05,.060)
up(wd(4,13)-.1,1.2,.032,.3); put(fx,bell(311.1,1.9,.5),wd(4,16)-.02,.080,.3); up(wd(4,17)-.1,.7,.024,-.3); put(fx,bell(523.3,1.8,.5),wd(4,18)-.02,.075,-.3)
# ---- 5 one jump; then step by step
put(fx,pop(420,.13),wd(5,1)-.08,.10,.4); put(fx,lp(whoosh(.75,1300,260,.45),2200),wd(5,3)-.05,.095); put(fx,lp(thud(1.4),700),wd(5,3)+.68,.24); put(fx,lp(thunder(1.6),320),wd(5,6)-.1,.17); put(fx,bell(277.2,1.8,.5),wd(5,7)-.03,.070)
a=wd(5,8)+.1; d=TL['5']['w'][10][2]+.1-a
for k in range(4): put(fx,lp(thud(.45),1300),a+d*(k+.83)/4,.12,.4-.25*k); put(fx,bell([392,440,523.3,587.3][k],1.5,.5),a+d*(k+.83)/4,.055,.4-.25*k)
# ---- 6 three faces behind her; a year of checks
for n in range(3): put(fx,pop(420+45*n,.14),wd(6,1)-.05+n*.16,.11,[-.5,0,.5][n]); put(fx,bell([440,523.3,587.3][n],1.8,.5),wd(6,1)+n*.16,.055,[-.5,0,.5][n])
put(fx,paper(.4),wd(6,5)-.1,.080)
for n in range(4): put(fx,clink(1500+110*n),wd(6,8)-.1+n*.14,.045,.4-.25*n)
put(fx,bell(659.3,1.9,.5),wd(6,11)-.1,.080); put(fx,pop(500,.12),wd(6,10)-.08,.09)
# ---- 7 write it down; call; the box stays
put(fx,paper(.35),cut(7)+.02,.070); rows(7,(4,6),.2); put(fx,scratch(.4),wd(7,4)+.28,.050,-.3); put(fx,scratch(.45),wd(7,6)+.28,.050,-.3); ring2(wd(7,9),.028); ring2(wd(7,9)+.62,.022); lock(wd(7,13)-.05,.3,.8)
# ---- 8 three doors open; two together
for n,k in enumerate((4,7,10)): put(fx,creak(.38,90,160),wd(8,k)-.12,.030,.5-.5*n); put(fx,bell([523.3,587.3,659.3][n],1.8,.5),wd(8,k)+.02,.070,.5-.5*n)
put(fx,bell(440,1.7,.5),wd(8,3)-.05,.055); put(fx,lp(heart(),220),wd(8,15)-.05,.16); put(fx,bell(523.3,2.1,.5),wd(8,15),.075); put(fx,bell(784,2.1,.5),wd(8,15)+.03,.035)
# ---- 9 three questions
ask(9,(2,7,11))
# ---- 10 the full box on the desk
put(fx,lp(slide(.5,1),1600),wd(10,3)-.25,.060,.3); put(fx,lp(thud(.7),900),wd(10,4)+.3,.15); say(wd(10,5)+.02,.3); put(fx,breath(.9,0),wd(10,7),.045,.3); put(fx,bell(659.3,2.0,.5),wd(10,11)-.05,.080,-.5); ent(wd(10,11)-.05)
# ---- 11 what never waits
put(fx,lp(boom(1.4),300),cut(11)+.05,.10); amb_van(11,4,9,11,12)
# ---- 12 one fear on paper; to the pharmacist
put(fx,paper(.3),cut(12)+.02,.065); write(12,3,5); put(fx,lp(whoosh(.8,500,900,.5),2000),wd(12,7)-.02,.060); put(fx,paper(.3),wd(12,9)+.1,.075,-.3); put(fx,bell(523.3,1.8,.5),wd(12,9)-.03,.075,-.4); put(fx,pop(460,.13),wd(12,11)-.1,.11); put(fx,bell(659.3,1.9,.5),wd(12,11)-.05,.070)
