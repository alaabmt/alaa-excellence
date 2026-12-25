exec(open('../../kit/fx3.py').read())
# ---- 1 the chair creaks, tired legs, the battery falls; then the question
put(fx,creak(.7,60,110),.15,.035,.2); put(fx,cloth(),.55,.06); put(fx,lp(heart(),220),1.7,.16); charge(wd(1,3)+.1,1.2,0,.030,-.4); low(wd(1,6)-.03,.15)
put(fx,pop(440,.14),wd(1,7)-.1,.11,-.4); put(fx,bell(523.3,1.8,.5),wd(1,8)-.05,.07,-.4); put(fx,shimmer(.7,587,9),wd(1,9)-.05,.030)
# ---- 2 the line goes down; a call; two cards
a=wd(2,3)-.1; d=wd(2,6)+.4-a; put(fx,sweep(d,494,247,1)*env(d,.12,.4),a,.030)
for k in range(5): put(fx,tick(1500-140*k),a+d*k/5,.045,.5-.22*k)
put(fx,pop(400,.14),wd(2,7)-.1,.11); ring2(wd(2,7)+.1,.022); ring2(wd(2,8)+.35,.020)
B(2,15,440,.07,.4,430); B(2,18,392,.07,-.4,400); put(fx,crackle(.25,60,1200,5000)*env(.25,.01,.1),wd(2,18)+.1,.045,-.4)
# ---- 3 twelve sheets are counted; fitness climbs, disease activity stays
for k in range(12): put(fx,paper(.16),wd(3,2)-.35+k*.085,.055,.5-.2*(k%6)); put(fx,tick(1500+55*k),wd(3,2)-.30+k*.085,.030,.5-.2*(k%6))
up(wd(3,5),1.6,.032,.4); put(fx,bell(587.3,1.8,.5),wd(3,7),.075,.4); put(fx,shimmer(.6,587,8),wd(3,9),.028,.3); put(fx,pop(420,.13),wd(3,11)-.08,.10,-.4); put(fx,bell(440,1.9,.5),wd(3,13)-.02,.07,-.4)
# ---- 4 amber lamp, three cards
put(fx,click(),wd(4,0)+.1,.14,-.4); put(fx,bell(440,1.7,.5),wd(4,1)-.04,.065,-.4)
for w_,f,u in((9,392,380),(13,440,420),(15,523.3,460)): B(4,w_,f,.070,.3,u)
put(fx,lp(heart(),220),wd(4,13)+.12,.15,.3)
# ---- 5 a steady chair; the wheeled one rolls away
put(fx,step(1.3),wd(5,1)-.05,.17); put(fx,creak(.3,60,90),wd(5,1)+.05,.025); lock(wd(5,2)-.02,.2,.7)
d=1.0; put(fx,lp(norm(bp(nz(d),200,900))*(.6+.4*np.sin(2*np.pi*9*tt(d)))*env(d,.1,.3),1600),wd(5,5)-.05,.055,-.4); put(fx,lp(thud(1.0),900),wd(5,6)-.03,.16,-.4)
# ---- 6 sit, lean, stand, sit
put(fx,pop(430,.13),wd(6,1)-.08,.09,-.3); down(wd(6,2),1.4,.024); put(fx,creak(.35,60,95),wd(6,4)+.15,.030); put(fx,lp(thud(.6),700),wd(6,4)+.15,.11)
put(fx,cloth(),wd(6,6)+.1,.055); put(fx,slide(1.2,0),wd(6,7),.045,-.2); put(fx,bell(440,1.6,.5),wd(6,9)-.03,.055,-.2)
up(wd(6,10)-.05,1.2,.032); put(fx,bell(587.3,1.8,.5),wd(6,11)+.35,.075); down(wd(6,13)-.1,1.2,.028); put(fx,lp(thud(.6),700),wd(6,14)+.35,.11); put(fx,creak(.3,60,90),wd(6,14)+.35,.025)
# ---- 7 the hand holds the chair; heels up, heels down
put(fx,pop(460,.13),wd(7,1)-.08,.09,-.3); put(fx,lp(thud(.6),900),wd(7,3)-.02,.13,-.3); put(fx,creak(.3,70,100),wd(7,3)+.05,.025,-.3)
up(wd(7,5)-.02,1.6,.032,.2); put(fx,bell(587.3,1.7,.5),wd(7,7)+.1,.070,.2); down(wd(7,8)+.1,1.1,.028,.2); put(fx,step(.8),wd(7,9)+.55,.12,.2)
# ---- 8 steps to the wall, palms on it, bend, return
put(fx,pop(490,.13),wd(8,1)-.08,.09,.3)
for k in range(3): put(fx,step(.9),wd(8,2)-.05+k*.38,.13,.3-.25*k)
put(fx,lp(thud(.45),1400),wd(8,6)+.10,.13,-.4); put(fx,lp(thud(.45),1400),wd(8,6)+.18,.10,-.4); put(fx,bell(440,1.6,.5),wd(8,7),.055,-.4)
down(wd(8,8)-.02,1.5,.028,-.2); put(fx,bell(392,1.6,.5),wd(8,10)+.1,.060,-.2); up(wd(8,11)+.05,1.0,.030,.1); put(fx,bell(587.3,1.7,.5),wd(8,12)+.4,.065)
# ---- 9 five counts, two days, then fewer
a=wd(9,3)-.1; d=TL['9']['w'][4][2]+.1-a
for k in range(5): put(fx,pop(420+45*k,.11),a+d*k/5,.11,.5-.25*k); put(fx,bell([440,494,523.3,587.3,659.3][k],1.1,.4),a+d*k/5+.02,.045,.5-.25*k)
for k,p in enumerate((.3,-.3)): put(fx,click(),wd(9,5)+k*.42,.15,p); put(fx,bell([523.3,659.3][k],1.6,.5),wd(9,5)+.03+k*.42,.065,p)
put(fx,lp(pop(320,.18),1600),wd(9,11)-.1,.09); charge(wd(9,12)-.03,.9,0,.026)
for k in range(3): put(fx,lp(pop(480-50*k,.10),2600),wd(9,12)+k*.16,.07,-.1-.2*k)
put(fx,bell(440,1.8,.5),wd(9,13)+.1,.060,.3)
# ---- 10 stop; then the ambulance
stop(wd(10,0),-.3); put(fx,lp(heart(),220),wd(10,3)-.05,.16,.3); put(fx,lp(bell(311.1,1.8,.45),2400),wd(10,5)-.05,.075,.3); amb_van(10,8,11,14,16)
# ---- 11 three questions
ask(11,(4,8,11))
# ---- 12 the steady chair is chosen; the question is written
put(fx,step(1.2),wd(12,2)-.1,.15); lock(wd(12,4)-.03,.2,.85); put(fx,paper(.35),wd(12,5)-.15,.065,.3); write(12,7,8,.2); write(12,9,10,.2); put(fx,bell(587.3,1.8,.5),wd(12,10)+.25,.065); put(fx,shimmer(.6,784,9),wd(12,10)+.4,.028)
