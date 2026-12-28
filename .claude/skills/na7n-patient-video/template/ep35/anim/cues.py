exec(open('../../kit/fx5.py').read())
# ---- 1 what raises it, what eases it
for k in range(3): put(fx,pop(400+40*k,.10),wd(1,3)-.05+k*.16,.080,.3)
put(fx,pop(430,.14),wd(1,8)-.1,.11); put(fx,lp(thud(.5),900),wd(1,11)+.1,.15,.5); put(fx,lp(thud(.45),1000),wd(1,11)+.4,.13,.5); down(wd(1,11)+.05,.8,.026,.4); put(fx,bell(311.1,1.9,.5),wd(1,13)-.03,.070,.4)
put(fx,lp(thud(.45),900),wd(1,15)+.1,.14,-.5); put(fx,lp(thud(.45),1000),wd(1,15)+.4,.12,-.5); up(wd(1,15)+.05,.9,.028,-.4); put(fx,bell(587.3,2.0,.5),wd(1,16)-.03,.075,-.4)
# ---- 2 seven triggers
for n,k in enumerate((3,4,6,8,9,10)): put(fx,pop(400+30*n,.14),wd(2,k)-.1,.12,(.4,-.4)[n%2]); put(fx,bell([440,415.3,392,370,349.2,329.6][n],1.5,.5),wd(2,k)-.05,.058,(.4,-.4)[n%2])
put(fx,lp(thunder(.9),420),wd(2,6),.09,.4); put(fx,pop(430,.14),wd(2,11)-.1,.12); stop(wd(2,12)-.1,-.4)
# ---- 3 the wave comes in spite of care
put(bed,wind(5.0,330)*env(5.0,.6,1.0),cut(3),.095); put(fx,lp(thunder(1.4),400),wd(3,2)-.05,.10); put(fx,lp(whoosh(.45,300,1500,.7),2600),wd(3,3)-.15,.070,.4); put(fx,pop(430,.13),wd(3,4)-.1,.10,-.4); put(fx,lp(heart(),220),wd(3,7)-.05,.18); put(fx,bell(523.3,2.1,.5),wd(3,8)-.03,.080)
# ---- 4 the light turns amber; signs; the wave calms
put(fx,tick(900),wd(4,4)-.08,.14,-.5); put(fx,bell(440,1.8,.5),wd(4,4)-.05,.070,-.4)
for n,k in enumerate((4,9,11,13)): put(fx,pop(400+35*n,.14),wd(4,k)-.1,.11,.3); put(fx,bell([392,370,349.2,329.6][n],1.5,.5),wd(4,k)-.05,.055,.3)
put(bed,wind(5.2,360)*env(5.2,.4,2.4),wd(4,14)-.1,.075); put(fx,shimmer(.5,523,8),wd(4,15)-.05,.024); put(fx,pop(470,.14),wd(4,17)-.1,.12); put(fx,bell(523.3,1.9,.5),wd(4,17)-.03,.070); ok(wd(4,20)-.03); put(fx,bell(659.3,2.0,.5),wd(4,23)-.03,.060)
# ---- 5 a small notebook, page after page
put(fx,lp(thud(.35),1300),wd(5,1)-.05,.14); put(fx,paper(.35),wd(5,1)-.1,.070); put(fx,pop(480,.13),wd(5,3)-.1,.11); put(fx,bell(587.3,1.8,.5),wd(5,3)-.03,.060); b_=wd(5,4)-.15
for k in range(6): put(fx,paper(.26),b_+.05+k*(wd(5,8)-b_)/6,.070,.2-.08*k)
write(5,9,10); write(5,11,13)
# ---- 6 the pattern appears
for k in range(9): put(fx,pop(420+22*k,.09),cut(6)+k*.09,.055,.4-.4*(k%3))
put(fx,lp(slide(.6,1),1900),wd(6,1)+.1,.050); put(fx,bell(523.3,1.9,.5),wd(6,3)-.03,.060); put(fx,lp(slide(.35,1),2200),wd(6,8)-.2,.045,.4)
for k in range(3): put(fx,bell([587.3,659.3,784][k],1.6,.5),wd(6,8)-.02+k*.14,.055,.4); put(fx,bell([349.2,392,440][k],1.8,.5),wd(6,11)+k*.18,.055,-.4)
# ---- 7 what helps me; three pieces of guidance
write(7,1,3); write(7,4,5); write(7,6,7); put(fx,pop(420,.14),wd(7,10)-.1,.12); put(fx,bell(523.3,1.7,.5),wd(7,10)-.05,.066); put(fx,pop(455,.14),wd(7,14)-.1,.12); put(fx,bell(587.3,1.7,.5),wd(7,14)-.05,.066)
for k in range(4): put(fx,lp(step(.5),1400),wd(7,14)+.15+k*.36,.070,-.3)
put(fx,pop(490,.14),wd(7,17)-.1,.12); put(fx,bell(659.3,1.7,.5),wd(7,17)-.05,.066); put(fx,lp(tick(700),2400),wd(7,18)+.05,.16,-.3); put(fx,crackle(.25,60),wd(7,18)+.05,.030,-.3)
# ---- 8 the notebook goes to the visit
put(fx,lp(slide(.6,1),1500),wd(8,2)-.35,.055); put(fx,lp(thud(.35),1300),wd(8,3)+.1,.13)
for k in (5,8,11,14): say(wd(8,k),.3)
# ---- 9 the team; stress and flares
team(9,(2,4,5),(.5,-.5,0)); put(fx,shimmer(.6,440,8),wd(9,12)-.05,.022); put(fx,pop(430,.13),wd(9,18)-.15,.11,.4); put(fx,lp(thunder(1.0),420),wd(9,18),.085,.4); put(fx,pop(460,.13),wd(9,19)-.15,.11,-.4); put(fx,bell(415.3,2.0,.5),wd(9,19)-.03,.065)
# ---- 10 the first page
put(fx,lp(thud(.35),1200),cut(10)+.1,.12); put(fx,paper(.45),wd(10,2)-.25,.090); put(fx,bell(587.3,1.9,.5),wd(10,3)-.03,.065); write(10,9,11); write(10,12,14); put(fx,bell(659.3,2.1,.5),we(10,14)-.15,.070)
