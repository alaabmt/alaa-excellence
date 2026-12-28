exec(open('../../kit/fx5.py').read())
# ---- 1 good results, tired body
put(fx,paper(.4),wd(1,3)-.15,.080,-.4)
for k in range(4): put(fx,tick(1500+80*k),wd(1,3)+.05+k*.24,.095,-.4); put(fx,bell([523.3,587.3,659.3,784][k],1.3,.4),wd(1,3)+.06+k*.24,.038,-.4)
put(fx,lp(slide(.8,0),1500),wd(1,5)-.05,.045,.2); put(fx,bell(311.1,2.1,.5),wd(1,7)-.03,.070); put(fx,rb(.45,740,12)*env(.95,.02,.5),wd(1,9)-.05,.016,-.4); put(fx,pop(380,.15),wd(1,8)-.1,.10,-.4)
# ---- 2 a story: rash, pain, clean tests, a week, kidneys, back again
put(fx,pop(400,.14),wd(2,0),.10); put(fx,pop(430,.13),wd(2,7)-.1,.11,.3); put(fx,bell(369.9,1.7,.5),wd(2,7)-.04,.060,.3); put(fx,pop(410,.13),wd(2,10)-.1,.11,.3); put(fx,bell(329.6,1.7,.5),wd(2,10)-.04,.060,.3); put(fx,lp(heart(),220),wd(2,12)-.05,.15)
put(fx,paper(.35),wd(2,13)-.1,.080)
for k in range(4): put(fx,tick(1500+80*k),wd(2,14)+.0+k*.14,.090)
ok(wd(2,15)-.02)
for k in range(7): put(fx,lp(tick(900+30*k),2600),wd(2,16)+.05+k*.17,.12,.45-.15*k)
put(fx,lp(thunder(1.3),380),wd(2,19)-.05,.10); put(fx,bell(277.2,2.1,.5),wd(2,19)-.03,.080); put(fx,lp(whoosh(.5,500,1100,.5),2400),wd(2,21)-.15,.045,.4); put(fx,lp(thud(.6),800),wd(2,21)+.1,.14,.4)
# ---- 3 the camera; the wave keeps moving
put(fx,click(),wd(3,1)-.03,.20); put(fx,hp(whoosh(.25,1500,3500,.2),900),wd(3,1),.040); put(fx,motor(.7),wd(3,1)+.15,.050); put(fx,bell(587.3,1.7,.5),wd(3,2)-.02,.055)
rows(3,(4,),.2); put(bed,wind(6.4,380)*env(6.4,.7,1.2),wd(3,4),.052); put(fx,pop(450,.14),wd(3,6)-.1,.11,.2); put(fx,pop(480,.14),wd(3,9)-.1,.11,.2); put(fx,bell(440,1.8,.5),wd(3,11)-.03,.058); up(wd(3,13)-.1,.5,.024); down(wd(3,14)-.05,.6,.024)
# ---- 4 with the disease or soon after; three signs
put(fx,shimmer(.5,440,7),wd(4,1)-.1,.026); put(fx,pop(420,.13),wd(4,4)-.1,.11,.4); put(fx,pop(450,.13),wd(4,6)-.1,.11,-.4); put(fx,tick(1300),wd(4,8)-.05,.09,-.4)
put(fx,pop(400,.14),wd(4,11)-.1,.12); put(fx,bell(415.3,1.7,.5),wd(4,11)-.05,.065)
for k in range(7): put(fx,pop(900+90*(k%4),.06),wd(4,12)+.05+k*.09,.040,-.3)
put(fx,pop(440,.14),wd(4,14)-.1,.12); put(fx,bell(392,1.7,.5),wd(4,14)-.05,.065); put(fx,lp(slide(.6,1),1300),wd(4,14)+.1,.040,-.3); put(fx,pop(480,.14),wd(4,20)-.1,.12); put(fx,bell(349.2,1.7,.5),wd(4,20)-.05,.065)
for k in range(3): put(fx,lp(whoosh(.24,400,900,.5),1900),wd(4,21)-.05+k*.26,.060,-.3)
# ---- 5 two checks at every visit; a shield
put(fx,pop(420,.13),wd(5,4)-.1,.11,.3); put(fx,bell(523.3,1.6,.5),wd(5,4)-.05,.060,.3); put(fx,pop(460,.13),wd(5,6)-.1,.11,-.3); put(fx,bell(587.3,1.6,.5),wd(5,6)-.05,.060,-.3)
put(fx,paper(.3),wd(5,9)-.12,.070); put(fx,paper(.3),wd(5,10)-.12,.070); ok(wd(5,10)+.15,-.4); put(fx,pop(430,.13),wd(5,11)-.05,.10,.4); put(fx,pop(470,.13),wd(5,13)-.05,.10,-.4); put(fx,lp(thud(.7),900),wd(5,16)-.08,.18); put(fx,shimmer(.7,587,9),wd(5,16)-.05,.030); put(fx,bell(587.3,2.1,.5),wd(5,16),.080)
# ---- 6 write; join the dots
write(6,1,3); write(6,4,5); write(6,7,10)
for k in range(4): put(fx,pop(410+35*k,.13),wd(6,11)-.08+k*.22,.10,(.4,-.4,.4,-.4)[k])
u0=wd(6,18)-.35
for k in range(4): put(fx,bell([440,523.3,587.3,698.5][k],1.9,.5),u0+k*(wd(6,19)+.2-u0)/3,.062,(.4,-.4,.4,-.4)[k])
put(fx,lp(slide(1.0,1),2200),u0,.050)
# ---- 7 three questions
ask(7,(4,7,10))
# ---- 8 a ready sentence
for k in (2,4,8): say(wd(8,k),.3)
put(fx,paper(.35),wd(8,8)-.15,.060,-.4)
# ---- 9 how to reach them; danger signs do not wait
put(fx,pop(430,.13),wd(9,1)-.1,.11,-.2); put(fx,rb(.7,1320,16)*env(1.2,.03,.5),wd(9,3)-.05,.026,.4); put(fx,pop(450,.13),wd(9,3)-.1,.11,.4); put(fx,pop(480,.13),wd(9,6)-.1,.11,-.4); put(fx,lp(whoosh(.45,600,1500,.5),3000),wd(9,6)-.05,.050,-.4); put(fx,bell(784,1.5,.5),wd(9,6)+.1,.045,-.4)
d_=E(9)-wd(9,11)+.3; put(fx,siren(d_)*env(d_,.5,.6),wd(9,11)-.05,.030); put(fx,lp(motor(1.3),300),wd(9,11)+.1,.060,.3); put(fx,bell(293.7,2.0,.5),wd(9,14)-.03,.080)
# ---- 10 a note in the phone
put(fx,tick(1500),wd(10,2)+.12,.12,.3); put(fx,pop(500,.12),wd(10,5)-.1,.10); write(10,7,8); write(10,9,11)
for k in range(3): put(fx,tick(1300+90*k),wd(10,9)-.05+k*.3,.070)
put(fx,bell(659.3,2.0,.5),we(10,11)-.1,.065)
