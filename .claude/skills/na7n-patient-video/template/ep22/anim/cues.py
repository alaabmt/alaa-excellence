exec(open('../../kit/fx4.py').read())
# ---- 1 the kitchen: steps, a cup, then fog; a word fades away
for k in range(3): put(fx,step(.8),.02+k*.34,.12,-.3+.2*k)
put(fx,clink(1750),1.05,.045,-.5); put(fx,pop(360,.15),wd(1,2)-.1,.11,.3); put(fx,bell(415.3,1.7,.5),wd(1,2)-.05,.060,.3); put(bed,wind(6.0,420)*env(6.0,1.4,1.0),.4,.030)
say(wd(1,5)+.02); put(fx,lp(whoosh(1.3,900,260,.35),1600),wd(1,7)-.05,.080); down(wd(1,7),1.0,.024); put(fx,pop(330,.15),wd(1,9)-.05,.10)
# ---- 2 three cards come out of the fog
put(bed,wind(8.0,380)*env(8.0,.8,1.4),cut(2),.032); put(fx,bell(349.2,2.2,.45),wd(2,4)-.03,.075)
for n,k in enumerate((6,8,10)): put(fx,lp(whoosh(.6,300,1500,.6),2400),wd(2,k)-.35,.055,.4-.3*n); B(2,k,[392,440,523.3][n],.070,.2,400+40*n)
# ---- 3 a hundred people; forty-six light; most of them on and off
for k in range(20): put(fx,pop(500+12*k,.06),cut(3)+.15+k*.035,.022,.6*(-1)**k)
a=wd(3,9)-.25; d=wd(3,12)-a
for k in range(23): put(fx,pop(420+18*k,.08),a+d*k/23,.050,.5*(-1)**k)
put(fx,bell(440,1.8,.5),wd(3,11)-.05,.070); put(fx,pop(440,.13),wd(3,14)+.25,.10,.4)
for k in range(4): put(fx,flutter(.5,10)*env(.5,.12,.2),wd(3,15)+k*.55,.024,-.4)
put(fx,bell(587.3,1.7,.5),wd(3,17)-.05,.066,-.4)
# ---- 4 the fog lifts, a road, a butterfly
put(fx,lp(whoosh(1.7,300,1900,.6),2600),wd(4,2)-.2,.085); up(wd(4,3),1.3,.026); put(fx,bell(523.3,2.2,.5),wd(4,6)+.1,.075,.3); put(bed,wind(4.2,700)*env(4.2,.8,1.2),wd(4,3),.022)
put(fx,flutter(1.6,11)*env(1.6,.2,.6),wd(4,7)+.05,.034); put(fx,bell(659.3,1.9,.5),wd(4,11)-.03,.060,.3)
# ---- 5 the magnifier; then stop, and the doctor
for k in range(3): put(fx,pop(380+25*k,.10),cut(5)+.3+.1*k,.050,.2)
put(fx,lp(whoosh(.5,400,1100,.5),2200),wd(5,5)-.1,.055,-.3); rows(5,(6,9,11),-.1); put(fx,slide(.4,1),wd(5,9)-.38,.050); put(fx,slide(.35,1),wd(5,11)-.33,.050); stop(wd(5,13)+.02); lock(wd(5,18)-.05,-.3,.8)
# ---- 6 two worries, a list with three ticks, the alarm for the pill
for k in(2,3): put(fx,lp(pop(340+40*k,.15),1600),wd(6,k)-.08,.10,.5 if k==2 else -.5)
put(fx,paper(.4),wd(6,7)-.15,.080)
for j in range(3): put(fx,scratch(.22),wd(6,8)+j*.42,.050,.2); put(fx,tick(2100),wd(6,8)+.18+j*.42,.060,.3); put(fx,pop(480+50*j,.10),wd(6,8)+.18+j*.42,.070,.3)
put(fx,rb(.8),wd(6,11)-.02,.050,.1); put(fx,crackle(.25,60,1200,5000)*env(.25,.01,.1),wd(6,12)-.05,.050,-.4); put(fx,bell(587.3,1.7,.5),wd(6,12)+.02,.065,-.4)
# ---- 7 five balls, then one; the hard one waits
for k in range(5): put(fx,pop(520+60*(k%3),.08),cut(7)+.12+k*.11,.060,.6-.3*k)
put(fx,lp(whoosh(.6,1200,320,.4),2000),wd(7,1)-.1,.060); put(fx,lp(thud(.6),900),wd(7,2)+.28,.13); put(fx,bell(523.3,2.0,.5),wd(7,2)+.3,.080)
put(fx,pop(400,.14),wd(7,6)-.1,.11,-.3); put(fx,slide(.8,0),wd(7,8)-.05,.050); put(fx,lp(thud(.6),800),wd(7,10)+.05,.14); put(fx,clink(1700),wd(7,10)+.08,.035,.4); put(fx,bell(440,2.0,.45),wd(7,10)+.1,.065)
# ---- 8 quick talk slows down
put(bed,murmur(2.1,460,8),cut(8),.075); 
for k in range(7): put(fx,pop(520+45*(k%3),.07),cut(8)+.12+k*.18,.050,.6*(-1)**k)
say(wd(8,2)+.02); put(fx,bell(440,1.8,.45),wd(8,4)-.05,.055); put(fx,bell(587.3,2.0,.45),wd(8,6)-.05,.060)
# ---- 9 a short visit; then the sheet with two examples
for k in range(8): put(fx,tick(1500 if k%2 else 2100),wd(9,1)+k*.33,.050,0)
put(fx,bell(392,1.7,.5),wd(9,6)-.05,.060); say(wd(9,9)+.05,.3); put(fx,bell(440,1.7,.45),wd(9,11)-.02,.050,.3); put(fx,paper(.5),wd(9,14)-.1,.085); put(fx,bell(523.3,1.7,.5),wd(9,15),.060,-.2); put(fx,bell(659.3,1.8,.5),wd(9,16)-.03,.065,.3)
# ---- 10 the circle
team(10,(4,6,8),(.5,-.5,0)); ent(wd(10,12)-.05)
# ---- 11 what never waits
put(fx,lp(boom(1.4),300),cut(11)+.05,.10); amb_van(11,4,8,12,13)
# ---- 12 a dish near the door; keys and phone
put(fx,creak(.4,70,120),cut(12)+.35,.022,-.5); put(fx,clink(1250),wd(12,3)-.05,.090,.2); put(fx,bell(440,1.8,.5),wd(12,4)-.02,.050,.2)
put(fx,keys(),wd(12,6)+.13,.120,.1); put(fx,lp(thud(.45),1200),wd(12,7)+.12,.13,.4); ok(wd(12,7)+.25,.2)
