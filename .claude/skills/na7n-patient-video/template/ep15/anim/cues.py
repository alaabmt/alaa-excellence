exec(open('../../kit/fx3.py').read())
# ---- 1 a cancel button
put(fx,pop(440,.13),wd(1,1)-.15,.10,-.4); put(fx,bell(493.9,1.7,.5),wd(1,3)-.03,.055,-.4); put(fx,lp(bell(329.6,1.8,.45),2300),wd(1,6)-.03,.055,.3); put(fx,pop(380,.14),wd(1,7)-.1,.11,-.3); put(fx,lp(bell(349.2,2.0,.45),2400),wd(1,8)-.02,.065,-.3)
# ---- 2 an early class; empty chairs
for k in range(6): put(fx,tick(1500 if k%2 else 1900),wd(2,4)-.05+k*.30,.045,.3)
put(fx,pop(420,.13),wd(2,4)-.1,.090,.3)
for k in range(3): put(fx,lp(thud(.6),800),wd(2,9)+.15+k*.14,.090,-.1-.3*k)
put(fx,lp(bell(329.6,1.9,.45),2300),wd(2,14)-.03,.060); put(fx,pop(400,.13),wd(2,16)-.1,.095,.2); put(fx,pop(440,.13),wd(2,18)-.1,.095,-.2)
# ---- 3 a little water every day
put(fx,lp(heart(),220),wd(3,1)-.02,.14); put(fx,bell(523.3,1.8,.5),wd(3,2)-.02,.060)
put(bed,lp(hp(nz(2.4),1400),4200)*env(2.4,.4,.9),wd(3,4)-.15,.010)
for k in range(5): put(fx,bell([523.3,587.3,659.3,698.5,784][k],1.2,.45),wd(3,5)+k*(wd(3,7)+.3-wd(3,5))/5,.038,.6-.3*k)
down(wd(3,9)-.05,1.0,.018); put(fx,lp(bell(329.6,1.9,.45),2300),wd(3,11)-.03,.055)
# ---- 4 call first; three options
put(fx,pop(480,.13),wd(4,4)-.12,.10,-.2); ring2(wd(4,4)+.02,.028,-.2); put(fx,bell(523.3,1.7,.5),wd(4,5)-.03,.050); put(fx,pop(430,.13),wd(4,7)-.1,.10,-.2)
for k,i in enumerate((11,14,16)): put(fx,pop(430+45*k,.13),wd(4,i)-.1,.11,-.2); put(fx,bell([523.3,587.3,659.3][k],1.7,.5),wd(4,i)-.03,.060,-.2)
# ---- 5 worse than usual; two calls
up(wd(5,2)-.1,.9,.020); put(fx,lp(bell(349.2,2.0,.45),2400),wd(5,5)-.03,.060); put(fx,pop(500,.14),wd(5,6)-.12,.10); put(fx,bell(493.9,1.8,.5),wd(5,7)-.05,.065,.4); ring2(wd(5,7)+.12,.022,.4); put(fx,bell(587.3,1.8,.5),wd(5,10)-.05,.065,-.4); ring2(wd(5,10)+.12,.022,-.4)
# ---- 6 the best hour
put(fx,slide(max(.8,wd(6,7)-wd(6,2)),1),wd(6,2)-.15,.040); put(fx,lp(thud(.7),900),wd(6,8)+.05,.12); put(fx,bell(659.3,1.9,.5),wd(6,8)+.05,.065); put(fx,pop(450,.13),wd(6,13)-.1,.095,-.2); put(fx,bell(587.3,1.7,.5),wd(6,14)-.03,.050,-.2)
# ---- 7 a place opens; a plan on the fridge
put(fx,paper(.35),S0(7)-.02,.065); put(fx,pop(480,.13),wd(7,8)-.1,.10,-.4); ring2(wd(7,8)+.05,.026,-.4); put(fx,slide(.7,1),wd(7,11)-.05,.050); put(fx,bell(587.3,1.8,.5),wd(7,13)-.02,.060)
put(fx,paper(.4),wd(7,14)-.1,.075); put(fx,click(),wd(7,14)+.25,.10)
for k in range(3): put(fx,pop(420+40*k,.12),wd(7,15)-.08+.22*k,.070)
put(fx,bell(659.3,1.8,.5),wd(7,19)-.03,.050)
# ---- 8 audio exercises, a slow breath
put(fx,pop(430,.13),wd(8,3)-.1,.090,.3); put(fx,click(),wd(8,6)-.05,.10,-.3); put(fx,breath(1.8),wd(8,6)+.2,.030,.3); put(fx,bell(523.3,2.0,.5),wd(8,8)-.03,.055,-.3); put(fx,pop(470,.13),wd(8,9)-.1,.095,.3); put(fx,lp(thud(.7),900),wd(8,13)-.02,.10); put(fx,bell(440,1.8,.5),wd(8,16)-.03,.050)
# ---- 9 what does not wait
put(fx,pop(400,.14),S0(9)-.02,.10); stop(wd(9,2)-.02); low(wd(9,9)-.03,.10); put(fx,step(.8),wd(9,12)-.02,.09,-.5); put(fx,step(.8),wd(9,12)+.32,.08,-.4); put(fx,cloth(),wd(9,14)-.05,.055); put(fx,lp(heart(),220),wd(9,14)+.02,.16); put(fx,bell(523.3,1.9,.5),wd(9,14)+.05,.060)
put(fx,siren(1.6),wd(9,16)-.1,.020); put(fx,pop(400,.14),wd(9,17)-.1,.11)
# ---- 10 whom to call; cost and travel; the social worker
put(fx,pop(440,.13),wd(10,2)-.1,.10,.2); put(fx,bell(523.3,1.7,.5),wd(10,6)-.03,.055,-.3); put(fx,pop(420,.13),wd(10,9)-.1,.10,.3)
for k in range(3): put(fx,bell(1318+90*k,.35,.3),wd(10,9)+.02+k*.09,.018,.3)
put(fx,pop(460,.13),wd(10,11)-.1,.10,-.3); put(fx,lp(whoosh(.6,250,500,.5),1500),wd(10,11)-.02,.045,-.3); put(fx,pop(520,.14),wd(10,14)-.1,.11); put(fx,bell(659.3,2.0,.5),wd(10,14)-.03,.070)
# ---- 11 save the number
put(fx,pop(430,.13),wd(11,2)-.1,.080)
for k in range(9): put(fx,click(),wd(11,3)+k*(wd(11,5)-wd(11,3))/9,.045)
put(fx,click(),wd(11,6)+.05,.11); put(fx,bell(587.3,1.6,.5),wd(11,6)+.08,.060); put(fx,bell(784,1.9,.5),wd(11,6)+.22,.055)
