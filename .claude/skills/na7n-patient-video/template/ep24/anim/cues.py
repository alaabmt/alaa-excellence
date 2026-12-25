exec(open('../../kit/fx4.py').read())
# ---- 1 months turn, a door closes; the car and the forgotten question
a=wd(1,1); d=wd(1,2)+.7-a
for k in range(3): flip(a+d*(k+1)/4,.4)
for k in range(5): put(fx,tick(1500 if k%2 else 2100),wd(1,3)+k*.21,.060,.4)
put(fx,creak(.45,90,150),wd(1,3)-.05,.030,-.4); put(fx,lp(thud(1.0),800),wd(1,5)+.12,.19,-.4)
put(bed,motor(cut(2)-wd(1,6)+.3),wd(1,6)-.2,.040); put(bed,wind(cut(2)-wd(1,6)+.3,600)*env(cut(2)-wd(1,6)+.3,.5,.7),wd(1,6)-.2,.022)
put(fx,pop(430,.14),wd(1,9)-.08,.12,-.3); put(fx,bell(415.3,1.6,.5),wd(1,9)-.03,.070,-.3); put(fx,bell(622.3,1.9,.5),wd(1,11)-.05,.070,-.2)
# ---- 2 two notebooks; twenty-one doctors, fewer than half
put(fx,paper(.3),wd(2,1)-.05,.075,.4); put(fx,paper(.3),wd(2,2)-.05,.075,-.4); put(fx,scratch(.45),wd(2,9)-.05,.055,.4); put(fx,scratch(.4),wd(2,10)-.05,.055,.4); put(fx,scratch(.6),wd(2,10)+.38,.045,-.4)
put(fx,lp(whoosh(.5,500,1200,.5),2200),wd(2,12)-.3,.055)
for n,k,p in((10,14,.2),(9,16,-.2)):
    for j in range(n): put(fx,pop(420+26*j,.08),wd(2,k)-.1+.7*j/n,.060,p)
put(fx,bell(349.2,2.0,.5),wd(2,13),.085); down(wd(2,17),.9,.020)
# ---- 3 two days back; three questions
put(fx,bell(440,1.7,.5),wd(3,2)-.05,.055); flip(wd(3,6)-.05,.2); flip(wd(3,7)+.05,0); ok(wd(3,8)+.2,0,.9); put(fx,paper(.35),wd(3,9)-.15,.080)
ask(3,(10,11,12))
# ---- 4 when, what eases it, what makes it worse
put(fx,paper(.35),cut(4)+.02,.070); put(fx,pop(420,.13),wd(4,3)-.08,.10); rows(4,(5,7,9),.2); 
for k in(5,7,9): put(fx,scratch(.38),wd(4,k)+.33,.050,-.3)
# ---- 5 things fall into the clear bag
put(fx,lp(crackle(.6,60,1500,5200),4200)*env(.6,.1,.3),cut(5)+.05,.045); put(fx,paper(.3),wd(5,2)+.12,.080,.3)
for t,p in((wd(5,4)+.18,-.3),(wd(5,4)+.46,0),(wd(5,6)+.18,.3),(wd(5,7)+.18,-.1)): put(fx,lp(thud(.5),1200),t,.13,p); put(fx,lp(crackle(.25,90,1800,6000),5200)*env(.25,.01,.12),t+.02,.045,p)
put(fx,bell(523.3,1.7,.5),wd(5,6)+.02,.065,.3); put(fx,bell(587.3,1.8,.5),wd(5,7)+.02,.070,-.1)
# ---- 6 the sheet on the desk; the first line lights
put(fx,lp(slide(.5,1),1800),wd(6,0)-.05,.060); put(fx,bell(659.3,2.0,.5),wd(6,3)-.05,.085,.2); ent(wd(6,3)-.05); say(wd(6,5)+.02,.2); put(fx,pop(500,.12),wd(6,8)-.08,.09,.2); put(fx,bell(587.3,1.8,.5),wd(6,9)-.03,.060,.2)
# ---- 7 a hard word opens
put(fx,pop(340,.15),cut(7)+.05,.11,-.4); put(fx,bell(415.3,1.7,.5),wd(7,1)-.03,.065,.4); say(wd(7,6)+.02,.3); put(fx,pop(470,.12),wd(7,9)-.08,.08,.3); up(wd(7,10)-.05,1.1,.024,-.3); put(fx,bell(587.3,1.9,.5),wd(7,13)-.05,.070,-.3)
say(wd(7,15)+.02,.3); ok(wd(7,18)-.05,-.3)
# ---- 8 three cards on the door open
for n,k in enumerate((4,7,8)): put(fx,lp(slide(.4,1),1800),wd(8,k)-.14,.070,.1); put(fx,lp(thud(.5),1300),wd(8,k)+.22,.11,.1); put(fx,bell([523.3,587.3,659.3][n],1.7,.5),wd(8,k)-.02,.075)
put(fx,bell(440,1.7,.5),wd(8,3)-.05,.055)
# ---- 9 the circle
team(9,(5,7,10,18),(.5,-.5,.6,-.2)); ent(wd(9,19)-.05)
# ---- 10 it does not wait; the call
rows(10,(2,5),.2,349.2); put(fx,lp(heart(),220),wd(10,5)+.1,.14); put(fx,lp(thud(.9),800),wd(10,8)-.02,.15); put(fx,lp(whoosh(.5,500,1200,.5),2200),wd(10,9)-.2,.055); ring2(wd(10,11),.028); ring2(wd(10,11)+.62,.022); put(fx,bell(523.3,1.9,.5),wd(10,12)-.02,.065)
# ---- 11 one line in the phone
put(fx,click(),wd(11,2)-.02,.14); put(fx,lp(whoosh(.4,500,1200,.5),2400),wd(11,3)-.1,.050); put(fx,bell(523.3,1.6,.5),wd(11,4)-.05,.055); a=wd(11,5); d=TL['11']['w'][7][2]-a
for k in range(12): put(fx,click(),a+d*k/12,.055,.1)
ok(TL['11']['w'][9][2]-.05,.2)
