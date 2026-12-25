exec(open('../../kit/fx3.py').read())
# ---- 1 a grey morning, sore joints, a low battery; stay or move
put(bed,wind(5.2,300)*env(5.2,.6,1.0),-.1,.022); put(fx,cloth(),.3,.05); put(fx,creak(.5,50,80),.4,.020)
for k in range(5): put(fx,lp(pop(300+35*k,.13),1800),wd(1,2)-.05+k*.12,.095,.4-.2*k)
put(fx,lp(heart(),220),wd(1,3)+.1,.16); put(fx,lp(heart(),220),wd(1,3)+.95,.13); charge(wd(1,4)+.05,1.1,0,.030,.4); low(wd(1,5)-.02,.14)
B(1,8,440,.065,.4,400); B(1,11,587.3,.070,-.4,480)
# ---- 2 the call; then fever climbs and the phone rings at once
put(fx,pop(400,.14),wd(2,0)-.02,.11); ring2(wd(2,0)+.2,.022); ring2(wd(2,2),.022)
a=wd(2,7)-.02; d=wd(2,9)+.4-a; put(fx,sweep(d,294,587,1)*env(d,.15,.3),a,.032,.3)
for k in range(6): put(fx,tick(1300+130*k),a+d*k/6,.045,.3)
put(fx,pop(520,.13),wd(2,10)-.08,.12,-.4); ring2(wd(2,10)+.05,.028,-.4); ring2(wd(2,11)-.02,.028,-.4); put(fx,bell(659.3,1.6,.5),wd(2,11)+.05,.065,-.4)
# ---- 3 stop sign, the shoe slides aside; a warm blanket
stop(wd(3,0)+.05,-.2); put(fx,slide(.9,0),wd(3,2)-.05,.075,.3); put(fx,lp(thud(.6),900),wd(3,4)+.1,.12,.4)
put(fx,cloth(),wd(3,7)-.1,.09); put(fx,lp(whoosh(.8,500,240,.4),1400),wd(3,7)-.1,.055); put(fx,bell(440,2.0,.5),wd(3,8)-.05,.075); put(fx,lp(heart(),220),wd(3,9)-.05,.15)
# ---- 4 the knee settles on the pillow; a question
put(fx,lp(whoosh(.9,600,220,.5),1300),wd(4,0)-.05,.055); put(fx,lp(thud(.6),420),wd(4,1)+.25,.17); put(fx,cloth(),wd(4,1)+.2,.07); put(fx,bell(440,1.9,.5),wd(4,2)-.04,.070)
put(fx,step(.8),wd(4,4)-.05,.10,-.4); put(fx,pop(450,.14),wd(4,7)-.1,.12); put(fx,bell(523.3,1.7,.5),wd(4,7)-.06,.070); put(fx,bell(587.3,1.7,.5),wd(4,10)-.02,.060)
# ---- 5 one red joint, the others calm; the doctor agrees; three cards
put(fx,lp(heart(),220),wd(5,0)-.02,.15)
for k in range(7): put(fx,pop(460+30*k,.09),wd(5,1)-.05+k*.085,.055,.4*(-1)**k)
put(fx,bell(523.3,2.0,.5),wd(5,2),.060); lock(wd(5,10)-.02,-.4,.9)
for k in range(3): B(5,13+k,[523.3,587.3,659.3][k],.062,.3,430+45*k)
# ---- 6 one slow breath in, one slow breath out
put(fx,breath(3.6,1),wd(6,1)+.05,.075); put(fx,sweep(3.4,220,330,1)*env(3.4,1.0,1.0),wd(6,1)+.1,.022); put(fx,bell(440,2.0,.45),wd(6,5)-.02,.050); put(fx,bell(523.3,2.0,.45),wd(6,9)-.02,.060)
put(fx,breath(2.6,0),wd(6,11)-.02,.080); put(fx,sweep(2.5,330,220,1)*env(2.5,.6,1.1),wd(6,11),.022); put(fx,bell(392,2.2,.45),wd(6,14)-.02,.055)
# ---- 7 feet up, feet down; the swollen one stays
put(fx,cloth(),wd(7,1)-.02,.05,-.3); up(wd(7,1)+.05,1.6,.030,-.3); put(fx,bell(587.3,1.7,.5),wd(7,4)-.02,.065,-.3); down(wd(7,5)+.12,1.3,.028,-.3); put(fx,bell(392,1.7,.5),wd(7,7)+.1,.060,-.3)
stop(wd(7,8)+.02,-.4); put(fx,lp(heart(),220),wd(7,12)-.05,.14,-.3)
# ---- 8 five seconds counted, then the muscle lets go
a=wd(8,3)-.05; st=(wd(8,10)-.05-a)/5; put(fx,sweep(st*5,196,262,.4)*env(st*5,.3,.3),a,.030)
for k in range(5): put(fx,tick(2100),a+k*st,.060,.5-.25*k); put(fx,pop(430+40*k,.11),a+k*st,.085,.5-.25*k)
put(fx,breath(1.3,0),wd(8,10)+.1,.060); down(wd(8,11)-.05,1.0,.026); put(fx,bell(523.3,2.0,.5),wd(8,12)-.02,.070); put(fx,shimmer(.6,523,8),wd(8,12)+.1,.026)
# ---- 9 pain: stop; severe chest pain: ambulance
put(fx,lp(heart(),220),wd(9,1)-.02,.16); put(fx,lp(bell(311.1,1.8,.45),2400),wd(9,2)-.05,.080); stop(wd(9,3)-.05); amb_van(9,6,10,12,14)
# ---- 10 the family brings the basket
put(fx,pop(440,.14),wd(10,2)-.1,.11,.3); put(fx,bell(523.3,1.7,.5),wd(10,2)-.05,.060,.3)
for k in range(6): put(fx,step(.8),wd(10,4)-.05+k*.30,.10,-.7+.08*k)
put(fx,creak(.5,90,140),wd(10,7)+.1,.020,-.4); put(fx,cloth(),wd(10,8),.06,-.4); put(fx,pop(500,.13),wd(10,9)-.08,.10,.3)
for k in range(4): put(fx,bell([440,523.3,587.3,659.3][k],1.3,.45),wd(10,11)-.02+k*.17,.045,.2)
# ---- 11 the sea grows calm; two faces; small steps; the clock
d=wd(11,3)-cut(11)+.2; put(bed,seaS(d,.55,.9,520)*np.interp(np.linspace(0,1,int(d*SR)),[0,.4,1],[1,.8,.2]),cut(11),.075)
for k,p in enumerate((-.5,0)): put(fx,pop(430+45*k,.13),wd(11,4)-.1+.25*k,.11,p); put(fx,bell([440,523.3][k],1.7,.5),wd(11,4)-.06+.25*k,.065,p)
for k in range(4): put(fx,lp(thud(.4),1100),wd(11,6)-.05+.14*k,.08,.5-.3*k)
a=wd(11,7); d=wd(11,11)+.3-a
for k in range(3): put(fx,flutter(.35,12)*env(.35,.05,.15),a+d*(k+.35)/3,.040,.4-.35*k); put(fx,pop(520+70*k,.10),a+d*(k+.75)/3,.070,.4-.35*k)
for k in range(4): put(fx,tick(1500 if k%2 else 2100),wd(11,9)+k*.22,.050,.3)
put(fx,bell(659.3,1.8,.5),wd(11,11)+.2,.060)
# ---- 12 the plan on the fridge, line by line
put(fx,paper(.4),wd(12,2)-.1,.075); put(fx,click(),wd(12,2)+.25,.14); put(fx,bell(440,1.8,.5),wd(12,3)-.03,.060); write(12,6,7); write(12,8,9); write(12,10,12); put(fx,bell(587.3,1.8,.5),wd(12,12)+.35,.065)
