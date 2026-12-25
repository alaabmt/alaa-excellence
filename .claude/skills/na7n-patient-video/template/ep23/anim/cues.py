exec(open('../../kit/fx4.py').read())
# ---- 1 the family outside; a low battery inside
put(bed,murmur(3.0),-.1,.035,.3); put(fx,bell(523.3,1.7,.5),wd(1,2)-.05,.065,.2); put(fx,pop(430,.13),wd(1,3)-.08,.09,.2)
put(fx,pop(380,.14),wd(1,4)-.1,.10,-.2); down(wd(1,8)-.05,1.1,.024); 
for k in range(3): put(fx,lp(pop(300-25*k,.14),1500),wd(1,10)+k*.32,.090,-.1)
put(fx,lp(heart(),220),wd(1,12)-.05,.16); put(fx,bell(293.7,2.2,.45),wd(1,12)+.1,.060)
# ---- 2 twenty-five women; the sticker comes off
for k in range(8): put(fx,pop(420+30*k,.09),cut(2)+.15+k*.09,.050,.6-.17*k)
say(wd(2,5)+.02,.2); put(fx,paper(.22),wd(2,10)-.08,.080); put(fx,lp(thud(.6),900),wd(2,11)-.02,.15); put(fx,bell(311.1,1.6,.5),wd(2,11),.060)
put(fx,crackle(.4,70,1400,6000)*env(.4,.02,.12),wd(2,13)-.12,.075,-.1); put(fx,lp(whoosh(.7,1100,300,.4),2200),wd(2,13)+.1,.070,-.4); put(fx,bell(587.3,2.0,.5),wd(2,14)-.02,.080)
# ---- 3 worry takes everything away; it needs time
put(fx,lp(heart(),220),wd(3,1)-.02,.15); put(fx,lp(heart(),220),wd(3,4)+.02,.14); put(fx,bell(440,1.8,.5),wd(3,6),.060)
for n,k in enumerate((9,10,11)): put(fx,lp(whoosh(.45,900,320,.45),2000),wd(3,k)-.12,.060,.6*(-1)**n); put(fx,clink(1700-150*n),wd(3,k)+.12,.040,.6*(-1)**n)
low(wd(3,12)-.05,.10); up(wd(3,14)-.05,1.1,.022)
for k in range(4): put(fx,tick(1500 if k%2 else 2000),wd(3,16)-.1+k*.3,.045)
put(fx,bell(523.3,2.0,.5),wd(3,16)+.05,.065)
# ---- 4 two cups, a phone face down, circles
put(fx,pop(430,.14),wd(4,1)-.08,.11,-.2); put(fx,clink(1800),wd(4,2)+.05,.060,.3); put(fx,clink(1620),wd(4,3)+.05,.050,-.3); put(fx,lp(heart(),220),wd(4,3)-.02,.13)
put(fx,lp(thud(.45),1300),wd(4,7)-.05,.13,.3); put(fx,bell(440,2.2,.4),wd(4,7)+.05,.060)
for n,k in enumerate((9,11,12)): put(fx,pop(400+50*n,.13),wd(4,k)-.08,.11); put(fx,bell([440,523.3,587.3][n],1.6,.5),wd(4,k)-.04,.060)
# ---- 5 card one
put(fx,paper(.35),cut(5)+.02,.075); put(fx,bell(523.3,1.8,.5),wd(5,0)-.02,.075); say(wd(5,4)+.02,.2); put(fx,crackle(.35,60,1200,5000)*env(.35,.02,.15),wd(5,7)-.08,.055); put(fx,lp(thud(.5),900),wd(5,8)-.02,.12); put(fx,bell(392,1.8,.45),wd(5,9)-.02,.060)
# ---- 6 card two: a sunny day, a cloudy day
put(fx,paper(.35),cut(6)+.02,.075); put(fx,bell(587.3,1.8,.5),wd(6,0)-.02,.075); say(wd(6,4)+.02,.2); put(fx,lp(whoosh(.6,400,1200,.5),2200),wd(6,5)-.1,.055)
put(fx,bell(659.3,1.8,.5),wd(6,8)-.05,.070,.4); put(fx,clink(1400),wd(6,7)+.05,.045,.4); put(bed,wind(2.4,360)*env(2.4,.4,.9),wd(6,9)-.05,.034,-.4); put(fx,bell(349.2,1.9,.45),wd(6,11)-.03,.070,-.4)
# ---- 7 card three: the basket changes hands
put(fx,paper(.35),cut(7)+.02,.075); put(fx,bell(659.3,1.8,.5),wd(7,0)-.02,.075); ok(wd(7,3)-.02,.2,.8); say(wd(7,5)+.02,.2); put(fx,lp(heart(),220),wd(7,8),.15)
put(fx,creak(.35,80,140),wd(7,10)-.1,.028,.3); put(fx,lp(whoosh(.8,500,900,.5),2000),wd(7,10)+.02,.060); put(fx,lp(thud(.6),900),wd(7,13)-.02,.15,-.3); put(fx,bell(587.3,1.9,.5),wd(7,13)+.05,.070,-.3)
# ---- 8 the hands give things back
put(fx,lp(heart(),220),wd(8,2),.14); say(wd(8,4)+.02,.2)
for n,k in enumerate((5,6,7)): put(fx,lp(whoosh(.4,350,900,.5),2000),wd(8,k)-.12,.050,.6*(-1)**n); put(fx,clink(1500+150*n),wd(8,k)+.12,.045,.6*(-1)**n)
put(fx,bell(523.3,1.8,.5),wd(8,7),.065); put(fx,pop(470,.13),wd(8,8)-.08,.10); put(fx,bell(659.3,1.9,.5),wd(8,12)-.05,.070)
# ---- 9 three seats; a year; two bars
for n,k in enumerate((3,5,8)): put(fx,pop(400+45*n,.14),wd(9,k)-.1,.12,.5-.5*n); put(fx,bell([440,493.9,523.3][n],1.6,.5),wd(9,k)-.05,.060,.5-.5*n)
for k in range(4): put(fx,pop(480+40*(k%2),.08),wd(9,10)+k*.24,.055,.4*(-1)**k)
for k in range(6): put(fx,tick(1500+90*k),wd(9,13)+k*.13,.055)
up(wd(9,16)-.1,.8,.024,.3); put(fx,bell(587.3,1.9,.5),wd(9,18)-.03,.075,.3); up(wd(9,20)-.1,1.0,.028,-.3); put(fx,bell(349.2,1.7,.5),wd(9,22)-.02,.060,-.3); ok(wd(9,24)-.05,.3)
# ---- 10 someone beside you; the team; explain it to them
put(fx,pop(430,.14),wd(10,2)-.1,.12,-.3); put(fx,bell(523.3,1.7,.5),wd(10,3)-.05,.065,-.3)
for n in range(3): put(fx,pop(440+45*n,.13),wd(10,7)-.1+n*.16,.10,.5-.5*n); put(fx,bell([440,523.3,587.3][n],1.6,.5),wd(10,7)-.05+n*.16,.050,.5-.5*n)
say(wd(10,8)+.02); put(fx,bell(659.3,1.9,.5),wd(10,11)-.03,.065)
# ---- 11 it stays real; a calm room
low(wd(11,2)-.05,.11); put(fx,lp(heart(),220),wd(11,6),.17); put(fx,bell(587.3,2.2,.5),wd(11,8)-.03,.085); ent(wd(11,8))
put(fx,lp(crackle(.6,40,700,2600),2200)*env(.6,.05,.2),wd(11,12)-.1,.045); put(fx,lp(thud(.8),700),wd(11,12),.12); put(fx,lp(slide(.4,1),1600),wd(11,15)-.1,.070); put(fx,bell(440,1.8,.45),wd(11,15)-.02,.065); put(fx,bell(523.3,2.2,.45),wd(11,17)-.03,.075)
# ---- 12 from phone to phone; one line of talk
put(fx,click(),wd(12,2)-.05,.15,.4); put(fx,whoosh(.6,400,1500,.6),wd(12,3)-.05,.075); put(fx,bell(659.3,1.7,.5),wd(12,6)-.05,.075,-.4); put(fx,pop(500,.12),wd(12,6)-.1,.11,-.4)
a=wd(12,10); d=max(.6,TL['12']['w'][13][2]-a)
for k in range(10): put(fx,click(),a+d*k/10,.055,.1)
ok(TL['12']['w'][13][2]-.05)
