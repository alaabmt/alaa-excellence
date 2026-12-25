exec(open('../../kit/fx4.py').read())
# ---- 1 three in the morning: crickets, a clock, sore joints, sleep drifts off
put(bed,crick(6.2),-.1,.010,.4); put(bed,wind(6.4,300)*env(6.4,.6,1.0),-.1,.016)
for k in range(12): put(fx,tick(1500 if k%2 else 2000),.1+k*.5,.050,.5)
put(fx,bell(293.7,2.4,.45),wd(1,1)-.02,.080,.4); put(fx,lp(heart(),220),wd(1,3)+.05,.16)
for k in range(5): put(fx,lp(pop(300+35*k,.13),1800),wd(1,4)-.1+k*.1,.080,.4-.2*k)
put(fx,lp(whoosh(1.4,700,240,.4),1500),wd(1,5)-.05,.075,.5); down(wd(1,6),1.0,.022,.5)
# ---- 2 a heart; eighteen papers; two bars
put(fx,lp(heart(),220),wd(2,1)-.05,.15,.3); put(fx,bell(523.3,1.8,.5),wd(2,1),.060,.3)
a=wd(2,3); d=wd(2,7)-a
for k in range(18): put(fx,paper(.16),a+d*k/18-.03,.050,.6*(-1)**k); put(fx,tick(1400+45*k),a+d*k/18+.12,.026,.4*(-1)**k)
ok(wd(2,7)+.25); up(wd(2,10)-.1,.9,.026,.3); put(fx,bell(349.2,1.7,.5),wd(2,12)+.1,.070,.3); up(wd(2,15)-.1,1.0,.030,-.3); put(fx,bell(587.3,1.8,.5),wd(2,17)+.05,.072,-.3)
# ---- 3 three causes
put(bed,crick(5),cut(3),.007,.5); rows(3,(4,5,6),.2); put(fx,lp(heart(),220),wd(3,4)+.12,.14); put(fx,crackle(.25,60,1200,5000)*env(.25,.01,.1),wd(3,8)-.05,.045,.2)
# ---- 4 the pharmacist; from the moon to the sun; do not change it alone
put(fx,click(),wd(4,3)-.02,.15); say(wd(4,6)+.02,.3); put(fx,lp(whoosh(.9,300,900,.5),1800),wd(4,10)-.05,.060); up(wd(4,10),1.0,.026); put(fx,bell(659.3,2.0,.5),wd(4,11)+.45,.080,.4); ent(wd(4,11)+.45)
stop(wd(4,13)-.02,-.3); put(fx,pop(450,.13),wd(4,16)-.08,.10); put(fx,bell(523.3,1.7,.5),wd(4,16)-.04,.065)
# ---- 5 the drawer, a book, the light goes down, cool air
put(fx,lp(slide(.45,1),1600),wd(5,3)-.3,.085,.4); put(fx,lp(thud(.6),900),wd(5,4)+.32,.15,.4); put(fx,lp(slide(.4,0),1600),wd(5,4)+.4,.085,.4); put(fx,lp(thud(.8),700),wd(5,4)+.74,.16,.4)
put(fx,paper(.5),wd(5,6)-.12,.080,-.3); put(fx,click(),wd(5,8)-.02,.16,.4); down(wd(5,8)+.05,1.1,.020); put(bed,wind(3.2,700)*env(3.2,.6,1.0),wd(5,11)-.15,.055); put(fx,bell(440,2.0,.45),wd(5,12)-.02,.060)
# ---- 6 two cups; the clock goes back six hours
for k,p in((1,.4),(2,-.4)): put(fx,clink(1850 if k==1 else 1650),wd(6,k)-.05,.075,p); put(fx,pop(430+30*k,.13),wd(6,k)-.08,.09,p)
put(fx,lp(whoosh(.5,500,1200,.5),2200),wd(6,3)-.1,.055); a=wd(6,4); d=wd(6,6)+.3-a
for k in range(6): put(fx,tick(2000-90*k),a+d*(k+.4)/6,.065,.5-.18*k); put(fx,pop(560-35*k,.10),a+d*(k+.4)/6,.065,.5-.18*k)
put(fx,bell(392,2.2,.45),wd(6,6)+.32,.080,-.5)
# ---- 7 the alarm; every day; a short rest with open eyes
put(fx,rb(.95),wd(7,0)-.05,.050); a=wd(7,4)-.1; d=.8+wd(7,5)-wd(7,4)
for k in range(7): put(fx,pop(440+32*k,.10),a+d*k/7+.05,.080,.6-.2*k)
put(fx,creak(.4,60,95),wd(7,6)-.02,.028); put(fx,cloth(),wd(7,6)+.05,.06); put(fx,bell(523.3,1.8,.5),wd(7,9)-.04,.060,.4)
for k in range(5): put(fx,tick(1700),wd(7,8)+k*.32,.045,.4)
put(fx,pop(470,.13),wd(7,12)-.1,.10); put(fx,bell(587.3,1.7,.5),wd(7,12)-.05,.065)
# ---- 8 twenty minutes; let go; the chair; back to bed
a=wd(8,1); d=wd(8,3)+.2-a
for k in range(20): put(fx,tick(1500 if k%2 else 2100),a+d*k/20,.050,.3)
low(wd(8,4)-.02,.12); put(fx,breath(1.1,0),wd(8,6)-.05,.065); put(fx,bell(392,2.0,.45),wd(8,7)-.02,.060); put(fx,creak(.45,60,95),wd(8,11)+.02,.032,-.2); put(fx,cloth(),wd(8,11)+.1,.07,-.2); put(fx,click(),wd(8,12)-.05,.12,.5); put(fx,paper(.4),wd(8,13)-.05,.060,-.2)
put(bed,crick(2.6),wd(8,15)-.2,.008,.4); put(fx,cloth(),wd(8,15)+.1,.07); put(fx,breath(1.2,0),wd(8,17)-.05,.055); put(fx,bell(440,2.2,.4),wd(8,17),.050)
# ---- 9 thoughts land on paper; the paper waits
for k in range(3): put(fx,lp(pop(330+40*k,.16),1500),cut(9)+.4+.3*k,.10,.4-.4*k)
put(fx,paper(.35),wd(9,3)-.15,.075)
for a,b in((wd(9,3)-.05,wd(9,4)+.35),(wd(9,4)+.45,wd(9,6)-.05),(wd(9,6)+.05,TL['9']['w'][7][2]-.05)): put(fx,scratch(max(.3,b-a)),a,.055,.1)
put(fx,paper(.4),wd(9,8)-.1,.080); put(fx,lp(thud(.45),1300),wd(9,9)+.12,.12,.2); up(wd(9,9)+.05,1.1,.024); put(fx,bell(587.3,2.0,.5),wd(9,10)+.05,.070); 
# ---- 10 pain, steps that fail; the call; no pill before asking
rows(10,(2,6),.2,349.2); put(fx,lp(heart(),220),wd(10,2)+.1,.15); ring2(wd(10,11),.026); ring2(wd(10,11)+.62,.020); stop(wd(10,13)+.02,-.3); put(fx,click(),wd(10,14)-.08,.15,.3); put(fx,bell(523.3,1.7,.5),wd(10,17)-.05,.065)
# ---- 11 three questions; two more of the team
ask(11,(2,6,9)); put(fx,pop(520,.12),wd(11,7)-.08,.08); put(fx,pop(560,.12),wd(11,11)-.08,.09); put(fx,bell(784,1.5,.5),wd(11,11)-.04,.045)
# ---- 12 one alarm, seven lights
a=wd(12,2)-.1; d=wd(12,5)+.2-a
for k in range(8): put(fx,tick(1400+60*k),a+d*k/8,.050,.1)
put(fx,pop(470,.13),wd(12,4)-.05,.09); put(fx,rb(.75),wd(12,7)-.02,.050); a=wd(12,9)-.1; d=TL['12']['w'][10][2]+.1-a
for k in range(7): put(fx,pop(460+36*k,.10),a+d*k/7+.05,.085,.6-.2*k); put(fx,bell([440,494,523.3,587.3,659.3,740,880][k],1.4,.5),a+d*k/7+.06,.035,.6-.2*k)
