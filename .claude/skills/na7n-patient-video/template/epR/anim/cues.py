# ---- 1 night in the old town, the lantern is lit
put(bed,wind(5.0,320)*env(5.0,.6,1.2),0,.010)
def cricket(d): t=tt(d); return norm(np.sin(2*np.pi*4200*t)*np.maximum(0,np.sin(2*np.pi*22*t))*(np.sin(2*np.pi*1.4*t)>.35))*env(d,.4,.8)
put(bed,cricket(4.8),0,.006,-.5); put(bed,cricket(4.4),.3,.004,.6)
put(fx,crackle(.5,60,900,4000)*env(.5,.02,.3),.15,.05,.5); put(fx,bell(587.3,2.2,.5),.2,.07,.5); put(fx,shimmer(.8,587,9),.25,.030,-.2)
put(fx,bell(440,1.9,.5),wd(1,3)-.08,.07,-.4)
# ---- 2 three lanterns
for k,p in((0,.5),(1,0),(2,-.5)): put(fx,pop(330+20*k,.13),cut(2)+.3+.08*k,.07,p)
for i,(w_,p) in enumerate(((8,.5),(10,0),(12,-.5))): put(fx,crackle(.3,70,900,4500)*env(.3,.01,.15),wd(2,w_)-.12,.05,p); put(fx,bell([523.3,587.3,698.5][i],2.0,.5),wd(2,w_)-.06,.085,p)
# ---- 3 the kidneys, then the glass empties
put(fx,lp(heart(),220),wd(3,3)-.1,.16); put(fx,lp(heart(),220),wd(3,5)+.05,.16); put(fx,bell(349.2,1.8,.45),wd(3,4),.06); low(wd(3,6)-.1,.14); put(fx,bell(440,1.8,.5),wd(3,8)-.07,.07)
put(fx,whoosh(.6,250,1400,.5),wd(3,10)-.2,.05); charge(wd(3,11)-.1,1.2,0,.03,.4); put(fx,pour(.9)*.8,wd(3,11)-.05,.035,.4)
# ---- 4 high waves, then the dial climbs
put(bed,seaS(3.0,.4,1.0,520),cut(4),.075); put(bed,wind(2.6,380)*env(2.6,.4,.6),cut(4),.030); put(fx,pop(400,.15),wd(4,4)-.12,.10)
a=wd(4,6)-.1; n=int((wd(4,8)+.3-a)/.13)
for k in range(n): put(fx,tick(1000+60*k),a+k*.13,.045,.1)
put(fx,bell(349.2,1.8,.45),wd(4,8)+.25,.07,.3); low(wd(4,9)-.12,.18); put(fx,pop(480,.14),wd(4,9)+.25,.08)
# ---- 5 calm water, three conditions
put(bed,seaS(TL['5']['e']-cut(5)+.4,.15,.45,430),cut(5),.040)
for i,(w_,p) in enumerate(((4,.5),(5,0),(13,-.5))): B(5,w_,[440,523.3,659.3][i],.065,p,420+40*i)
lock(wd(5,8)-.08,-.5,.8)
# ---- 6 calendar pages, then the phone
for k in range(4): put(fx,paper(.28),cut(6)+.28+.1*k,.06,.5-.33*k)
for i,(w_,p) in enumerate(((5,-.2),(6,.2),(7,.5))): put(fx,pop(430+45*i,.13),wd(6,w_)-.08,.11,p); put(fx,bell([523.3,587.3,698.5][i],1.6,.5),wd(6,w_)-.05,.06,p)
put(fx,pop(380,.15),wd(6,13)-.15,.10); ring2(wd(6,13)-.02,.020)
# ---- 7 the bottles, the box with two halves, the fall
for k in range(3): put(fx,pop(360+40*k,.13),cut(7)+.28+.1*k,.09,.4-.4*k)
low(wd(7,1)-.12,.15); a=wd(7,4)-.15; put(fx,click(),a+.15,.15)
for k in range(4): put(fx,tick(1150+120*(k%2)),wd(7,5)-.1+k*.26,.045,.2)
put(fx,bell(440,1.8,.5),wd(7,8)-.1,.07)
b=wd(7,10)-.15; put(fx,lp(boom(1.2,90,40),200),b,.09); u=wd(7,12)-.12; put(fx,sweep(.42,520,130,1)*env(.42,.03,.1),u,.045,-.3); put(fx,thud(1.4),u+.42,.22,-.3); put(fx,lp(bell(293.7,1.6,.45),2200),wd(7,13)-.1,.09,.3)
# ---- 8 yes from the doctor, suhoor, water through the night
lock(wd(8,2)-.05,0,.8); a=wd(8,4)-.15; put(fx,click(),a+.18,.12); put(fx,bell(587.3,1.9,.5),wd(8,6)-.06,.06,-.2)
for i in range(6): T0=wd(8,8)-.15+i*(TL['8']['w'][11][2]-wd(8,8))/7.4; put(fx,pour(.34),T0,.040,.6-.24*i); put(fx,pop(520+55*i,.10),T0+.22,.055,.6-.24*i)
# ---- 9 four signs, then eat, drink and call
for i,(w_,p) in enumerate(((2,.4),(4,-.4),(7,.4),(9,-.4))): put(fx,pop(400+25*i,.13),wd(9,w_)-.1,.11,p); put(fx,lp(bell([392,370,349.2,329.6][i],1.5,.45),2400),wd(9,w_)-.07,.065,p)
g=wd(9,12)-.12; put(fx,bell(587.3,1.8,.5),g,.085,.4); put(fx,pour(.5),g+.05,.045,.4); put(fx,pop(430,.14),wd(9,13)-.1,.10,-.4); ring2(wd(9,13)+.02,.020,-.4)
# ---- 10 three questions
for i,w_ in enumerate((2,6,12)): put(fx,pop(440+50*i,.14),wd(10,w_)-.1,.12); put(fx,bell([523.3,587.3,659.3][i],1.7,.5),wd(10,w_)-.07,.075)
# ---- 11 the circle, then the arch
for i,(w_,p) in enumerate(((0,.5),(1,-.5),(3,0))): put(fx,pop(430+45*i,.13),wd(11,w_)-.02,.11,p); put(fx,bell([440,523.3,659.3][i],1.8,.5),wd(11,w_)+.01,.075,p)
b=wd(11,4)-.15; put(fx,shimmer(.8,523,9),b,.034); put(fx,paper(.6),wd(11,6)-.05,.08); put(fx,bell(587.3,2.2,.5),wd(11,7)-.05,.06)
# ---- 12 the cloud fades; the family table
put(fx,lp(thud(.7),700),wd(12,3)-.2,.13); put(fx,lp(whoosh(1.1,240,800,.5),1600),wd(12,5)-.05,.05); put(fx,shimmer(.7,587,9),wd(12,8)-.1,.036); put(fx,lp(heart(),220),wd(12,8)+.2,.15)
b=wd(12,9)-.15
for k,p in((.35,-.5),(.62,.4)): put(fx,bell(1760+240*k,.5,.3),b+k,.022,p)
put(fx,pop(460,.15),wd(12,11)-.12,.12,.3); put(fx,lp(heart(),220),wd(12,13)+.1,.15)
# ---- 13 booked
put(fx,pop(520,.10),wd(13,2)-.05,.12); lock(wd(13,2)+.22,0,1); put(fx,shimmer(.6,784,9),wd(13,2)+.3,.04); put(fx,pop(440,.14),wd(13,5)-.1,.09,.4)
