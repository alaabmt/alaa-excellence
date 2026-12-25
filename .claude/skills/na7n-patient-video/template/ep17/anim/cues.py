exec(open('../../kit/fx3.py').read())
# ---- 1 keys on the phone, a message goes, a dark cloud grows
for k in range(7): put(fx,tick(1700+90*(k%3)),wd(1,0)+.1+k*.17,.045,-.5)
put(fx,pop(560,.12),wd(1,1)-.08,.10,-.5); put(fx,pop(620,.12),wd(1,4)-.08,.10,-.5); put(fx,whoosh(.35,700,2600,.5),wd(1,5)+.1,.05,-.4)
put(bed,wind(3.4,300)*env(3.4,.8,.8),wd(1,6)-.1,.034); low(wd(1,7)-.1,.20); put(fx,lp(boom(1.8,80,36),180),wd(1,8)-.05,.10); put(fx,lp(heart(),220),wd(1,11)-.1,.16,.4)
# ---- 2 a heart, then the cloud moves aside and the light behind it appears
put(fx,pop(440,.14),wd(2,1)-.1,.10,.4); put(fx,bell(440,1.8,.5),wd(2,1)-.06,.07,.4); put(fx,lp(whoosh(1.8,220,900,.5),1500),wd(2,2)-.1,.055); put(fx,shimmer(1.0,523,11),wd(2,6)-.2,.034,-.3)
for i,(w_,p) in enumerate(((10,0),(13,.45),(14,-.45))): B(2,w_,[440,523.3,587.3][i],.078,p,390+40*i)
# ---- 3 the sheet unfolds
put(fx,bell(523.3,1.7,.5),wd(3,1)-.05,.06); a=wd(3,7)-.1
for k in range(1,4): put(fx,paper(.34),a+.1+.28*k,.085,.2-.2*k)
put(fx,click(),wd(3,9)-.08,.14,-.3)
# ---- 4 to 7 the pen, box by box
put(fx,pop(430,.13),wd(4,0)-.05,.09,.4); write(4,7,8); write(4,9,10)
put(fx,pop(450,.13),wd(5,0)-.05,.09,.4); put(fx,lp(whoosh(1.4,700,220,.5),1500),wd(5,2)-.05,.055); put(fx,lp(pop(300,.18),1600),wd(5,5)-.3,.10); write(5,5,8)
put(fx,pop(470,.13),wd(6,0)-.05,.09); put(fx,whoosh(.5,500,2200,.5),wd(6,1)-.15,.045); put(fx,bell(784,1.4,.4),wd(6,1)+.05,.05)
put(fx,step(1.2),wd(6,2)-.02,.17,.5); put(fx,creak(.5,70,110),wd(6,3),.025); put(fx,step(1.2),wd(6,5)-.02,.17,-.5); put(fx,creak(.7,70,120),wd(6,6),.025); put(fx,bell(523.3,1.6,.5),wd(6,7)-.02,.065,-.4)
put(fx,lp(heart(),220),wd(6,8),.15,-.4); B(6,10,659.3,.075,.4,460)
put(fx,pop(490,.13),wd(7,0)-.05,.09,.4); write(7,5,8); write(7,9,14); put(fx,shimmer(1.6,523,14),wd(7,9)-.1,.034); put(fx,bell(587.3,2.2,.5),wd(7,14)+.1,.075)
# ---- 8 calm; the sheet is folded
put(fx,bell(440,2.0,.45),wd(8,1)-.05,.055); put(fx,paper(.55),wd(8,6),.080); put(fx,paper(.40),wd(8,9),.060); put(fx,pop(430,.14),wd(8,12)-.12,.09); put(fx,lp(heart(),220),wd(8,12)+.05,.16)
# ---- 9 a new symptom: the exercise pauses, the phone rings
put(fx,lp(heart(),220),wd(9,3)-.05,.15,.3); put(fx,lp(bell(349.2,1.8,.45),2400),wd(9,5)-.06,.08,.3); put(fx,lp(bell(329.6,1.8,.45),2400),wd(9,6),.06,.3); stop(wd(9,7)-.05,-.4)
put(fx,pop(400,.15),wd(9,10)-.12,.11); ring2(wd(9,10)+.1,.022); ring2(wd(9,11)+.35,.020)
# ---- 10 clouds return, then the sheet is handed over
for k,p in enumerate((.4,0,-.4)): put(fx,lp(pop(300+20*k,.18),1500),cut(10)+.55+.3*k,.10,p)
put(fx,paper(.6),wd(10,4)-.1,.075); put(fx,slide(1.0,1),wd(10,4),.045); put(fx,bell(523.3,1.8,.5),wd(10,7),.07,-.4); B(10,10,587.3,.07,.3,440); B(10,13,659.3,.07,.3,470)
# ---- 11 a hand holds a hand, then help comes
put(bed,wind(3.3,260)*env(3.3,.6,.8),cut(11),.018); put(fx,cloth(),wd(11,6)-.25,.075); put(fx,lp(thud(.6),700),wd(11,6)-.05,.13); put(fx,bell(440,2.2,.5),wd(11,7)-.05,.07); put(fx,lp(heart(),220),wd(11,8),.17); put(fx,lp(heart(),220),wd(11,9),.17)
put(fx,siren(1.7),wd(11,10)-.1,.026,.35); put(fx,bell(523.3,1.6,.5),wd(11,11)-.06,.075)
# ---- 12 a grey line, a purple line
write(12,2,5); put(fx,pop(500,.12),wd(12,6)-.08,.09); write(12,7,11); put(fx,bell(659.3,1.9,.5),wd(12,12)-.05,.075); put(fx,shimmer(.6,784,9),wd(12,12)+.15,.030)
