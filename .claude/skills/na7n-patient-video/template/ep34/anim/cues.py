exec(open('../../kit/fx5.py').read())
# ---- 1 the door opens, coffee; then a heavy question
put(fx,creak(.7,80,150),wd(1,1)-.1,.032,-.4); put(fx,shimmer(.8,659,10),wd(1,2)-.05,.028,-.3); put(fx,bell(659.3,2.0,.5),wd(1,2)-.03,.070,-.3); put(fx,clink(1700),wd(1,2)+.1,.050,-.4); put(fx,clink(2050),wd(1,3)-.05,.040,-.1); put(fx,lp(heart(),220),wd(1,4)-.02,.14)
put(fx,lp(thud(.9),500),wd(1,5)-.08,.17,.2); put(fx,bell(311.1,2.2,.5),wd(1,5)-.03,.080,.2); put(fx,bell(277.2,2.2,.5),wd(1,9)-.03,.070)
# ---- 2 his mother does it all; the box closes
for k in range(3): put(fx,lp(slide(.5,k%2),1500),cut(2)+.4+k*.75,.040,-.2)
for k in range(6): put(fx,lp(thud(.25),1200),wd(2,8)-.05+k*(wd(2,13)-wd(2,8)+.2)/6,.095,.35)
put(fx,pop(430,.12),wd(2,9)-.1,.09,.5); put(fx,pop(460,.12),wd(2,10)-.1,.09,.3); put(fx,shimmer(.7,784,8),wd(2,14)-.1,.028); put(fx,creak(.35,120,90),wd(2,16)-.15,.024); put(fx,lp(thud(.45),1100),wd(2,16)+.35,.17); put(fx,bell(261.6,2.3,.5),wd(2,17)-.03,.070)
# ---- 3 a feeling, not a verdict
put(bed,wind(3.8,270)*env(3.8,.5,1.0),cut(3),.046); put(fx,lp(thud(.6),500),cut(3)+.15,.12); put(fx,lp(whoosh(.8,350,1100,.5),2200),wd(3,6)-.1,.070); put(fx,bell(440,1.9,.5),wd(3,7)-.03,.070); put(fx,bell(523.3,1.9,.5),wd(3,8)-.03,.060); up(wd(3,12)-.15,1.0,.030); put(fx,bell(659.3,2.1,.5),wd(3,14)-.03,.085); put(fx,shimmer(.9,659,10),wd(3,14)-.05,.024)
# ---- 4 two questions
put(fx,lp(slide(.5,1),1900),wd(4,1)-.1,.060); put(fx,paper(.35),wd(4,2)-.1,.060); put(fx,pop(430,.14),wd(4,3)-.1,.12,.3); put(fx,bell(523.3,1.8,.5),wd(4,3)-.05,.065,.3); put(fx,pop(390,.14),wd(4,6)-.1,.12,.3); put(fx,bell(369.9,1.8,.5),wd(4,6)-.05,.065,.3)
put(fx,shimmer(.5,523,8),wd(4,11)-.05,.026); put(fx,pop(470,.13),wd(4,12)-.1,.10,-.2); put(fx,bell(587.3,1.8,.5),wd(4,12)-.03,.062); put(fx,shimmer(.5,440,8),wd(4,16)-.05,.024); put(fx,pop(430,.13),wd(4,17)-.1,.10,-.2); put(fx,bell(466.2,1.8,.5),wd(4,17)-.03,.062)
# ---- 5 two cups; the thread straightens
put(fx,clink(1700),cut(5)+.15,.048,-.3); put(fx,clink(1950),cut(5)+.35,.044,.3); put(fx,murmur(2.6),wd(5,7)-.05,.034); put(fx,lp(slide(max(1.2,wd(5,14)-wd(5,7)),1),1700),wd(5,7),.050); put(fx,bell(523.3,1.9,.5),wd(5,9)-.03,.055); put(fx,bell(659.3,2.0,.5),wd(5,13)-.03,.080); put(fx,bell(784,2.0,.5),wd(5,14)-.03,.060)
# ---- 6 my decision; a sunny day
put(fx,pop(440,.13),wd(6,0)-.05,.10,.4); put(fx,pop(480,.13),wd(6,2)-.1,.10,-.4); put(fx,lp(thud(.4),1200),wd(6,3)-.05,.14); put(fx,bell(587.3,1.9,.5),wd(6,3)-.03,.070)
for k in range(9): put(fx,pop(420+25*k,.09),wd(6,5)-.08+k*.05,.055,.4-.4*(k%3))
put(fx,shimmer(.7,659,9),wd(6,8)-.05,.032); put(fx,bell(659.3,2.0,.5),wd(6,8)-.03,.075); ok(wd(6,11)-.03,-.2,.8); put(fx,lp(whoosh(.6,700,350,.4),1700),wd(6,12)-.1,.060)
# ---- 7 four clear lines
for k in (2,4,7,13): say(wd(7,k),.3)
# ---- 8 the umbrella leaves her hand
put(bed,hp(lp(nz(E(8)-cut(8)+.3),5200),900)*env(E(8)-cut(8)+.3,.7,.8)*.25,cut(8),.050); put(fx,lp(whoosh(.5,300,1500,.7),2600),cut(8)+.05,.080); put(fx,lp(thud(.3),1600),cut(8)+.4,.11); put(fx,bell(349.2,1.9,.5),wd(8,3)-.03,.060); put(fx,pop(430,.13),wd(8,8)-.08,.09); put(fx,lp(slide(.7,1),1700),wd(8,16)-.3,.055); put(fx,bell(415.3,1.9,.5),wd(8,16)-.03,.060); put(fx,bell(311.1,2.1,.5),wd(8,18)-.02,.070,.3)
# ---- 9 the team; the group
team(9,(2,4))
for k in range(5): put(fx,pop(400+30*k,.11),wd(9,10)-.35+k*.1,.080,(0,-.5,.5,-.3,.3)[k])
put(fx,murmur(4.6,460,5),wd(9,11)-.1,.036); put(fx,bell(523.3,1.9,.5),wd(9,14)-.03,.060); put(fx,shimmer(.8,587,9),wd(9,15)-.05,.026); put(fx,pop(450,.13),wd(9,18)-.1,.10,.3); put(fx,bell(587.3,1.8,.5),wd(9,18)-.03,.060,.3); put(fx,pop(490,.13),wd(9,19)-.1,.10,-.3); put(fx,bell(659.3,1.9,.5),wd(9,19)-.03,.065,-.3)
# ---- 10 one line, far from fear
put(fx,paper(.4),wd(10,2)-.15,.080); write(10,6,9); write(10,10,11); put(fx,lp(slide(1.0,0),1300),wd(10,12)-.1,.050,-.5); up(wd(10,12)-.05,.8,.018); put(fx,bell(659.3,2.1,.5),wd(10,14)-.03,.055)
