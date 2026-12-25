exec(open('../../kit/fx3.py').read())
mv=lambda t,d=.8,u=1,p=0: (up if u else down)(t,d,.026,p)
# ---- 1 stiff fingers fumble with a button; four soft cards
for k in range(6): put(fx,cloth(),.35+k*.62,.050,.3*(-1)**k); put(fx,tick(900+70*(k%3)),.55+k*.62,.045,.2*(-1)**k)
put(fx,lp(bell(349.2,1.7,.45),2400),wd(1,1)-.05,.07); low(wd(1,5)-.05,.15)
for k in range(4): put(fx,pop(400+50*k,.13),wd(1,8)-.12+.22*k,.11,.4*(-1)**k); put(fx,bell([440,523.3,587.3,659.3][k],1.4,.5),wd(1,8)-.08+.22*k,.055,.4*(-1)**k)
# ---- 2 a warm joint, a soft pillow, a call
put(fx,lp(heart(),220),wd(2,8)-.05,.15); put(fx,lp(bell(329.6,1.8,.45),2400),wd(2,9)-.05,.08); put(fx,cloth(),wd(2,10)-.2,.09); put(fx,lp(thud(.6),500),wd(2,10)+.1,.15); put(fx,bell(440,1.9,.5),wd(2,10)+.02,.07); put(fx,pop(400,.14),wd(2,11)-.12,.10); ring2(wd(2,12)-.05,.022)
# ---- 3 chair, table; the needle stops before the limit
put(fx,creak(.4,60,90),wd(3,0)+.05,.025,.4); put(fx,step(),wd(3,0)+.25,.13,.4); put(fx,cloth(),wd(3,2)-.05,.05,-.3); put(fx,slide(1.0,1),wd(3,3),.045)
a=wd(3,5)-.05; b=wd(3,8)+.1; n=int((b-a)/.12)
for k in range(n): put(fx,tick(1000+45*k),a+k*.12,.045,-.4+.6*k/n)
stop(wd(3,8)+.05,.3)
# ---- 4 fingers: each word, one movement and one note
for w_,u,d in((2,1,.7),(6,0,.95),(9,1,.8),(13,0,1.0)): mv(wd(4,w_)-.05,d,u)
for w_,f in((3,523.3),(8,392),(11,523.3),(15,440)): put(fx,bell(f,1.7,.5),wd(4,w_)-.03,.065)
put(fx,lp(thud(.4),700),wd(4,14)+.25,.09)
# ---- 5 the palm rises, the thumb crosses and returns
mv(wd(5,2)-.05,1.0,1); put(fx,bell(587.3,1.7,.5),wd(5,6)-.05,.08); put(fx,lp(thud(.5),900),wd(5,6),.10); mv(wd(5,8)-.05,1.3,0,.3); put(fx,pop(420,.12),wd(5,11)-.05,.08); mv(wd(5,13)-.2,.8,1,.3); put(fx,bell(523.3,1.6,.5),wd(5,13)+.3,.06,.3)
# ---- 6 the forearm is laid down; the hand rises and comes down
put(fx,slide(.9,1),wd(6,2)-.1,.055,.4); put(fx,lp(thud(.7),700),wd(6,5)-.02,.13,.4); mv(wd(6,6),.7,0,-.3); mv(wd(6,9)-.05,2.4,1,-.3); put(fx,bell(587.3,1.8,.5),wd(6,14)-.02,.065,-.3); mv(wd(6,15),1.0,0,-.3); put(fx,bell(392,1.6,.5),wd(6,16)+.25,.055,-.3)
# ---- 7 the elbow bends, the palm turns up and down
put(fx,cloth(),wd(7,3)-.05,.07,.4); mv(wd(7,2),.9,1,.3); put(fx,whoosh(.9,300,1500,.55),wd(7,5)+.1,.050,-.2); put(fx,bell(659.3,1.7,.5),wd(7,8)-.02,.075,-.3); put(fx,whoosh(.8,1300,300,.4),wd(7,10)-.05,.050,-.2); put(fx,bell(440,1.7,.5),wd(7,11)-.02,.07,-.3)
# ---- 8 two times, then a little more; a new pain means stop
put(fx,pop(400,.13),wd(8,1)-.1,.11,.5); put(fx,bell(440,1.6,.5),wd(8,1)-.05,.065,.5)
for k in range(3): put(fx,pop(450+50*k,.13),wd(8,3)-.08+.32*k,.10,.2-.35*k); put(fx,bell([523.3,587.3,659.3][k],1.4,.5),wd(8,3)-.05+.32*k,.05,.2-.35*k)
put(fx,lp(heart(),220),wd(8,6),.15); put(fx,lp(bell(311.1,1.8,.45),2400),wd(8,7)-.05,.085); stop(wd(8,9)-.03); put(fx,pop(400,.14),wd(8,10)-.1,.10,-.4); ring2(wd(8,10)+.15,.022,-.4)
# ---- 9 strength climbs, pain comes down; twelve weeks
up(wd(9,5)-.1,1.3,.030,.4); put(fx,bell(587.3,1.7,.5),wd(9,7),.07,.4); down(wd(9,8)-.05,1.0,.030,-.4); put(fx,bell(523.3,1.7,.5),wd(9,9)+.1,.06,-.4)
for k in range(12): put(fx,tick(1300+60*k),wd(9,12)-.28+.07*k,.050,.5-.2*(k%6))
B(9,15,523.3,.065,-.3,430)
# ---- 10 three questions
ask(10,(5,8,11))
# ---- 11 the circle, then the jar opens easily
for i,(w_,p) in enumerate(((1,.5),(3,-.5))): put(fx,pop(430+45*i,.13),wd(11,w_)-.02,.11,p); put(fx,bell([440,523.3][i],1.8,.5),wd(11,w_)+.01,.075,p)
put(fx,step(),wd(11,5)-.05,.12); put(fx,click(),wd(11,8)-.05,.15,.3)
for k in range(5): put(fx,creak(.12,120,150),wd(11,8)+.1+.13*k,.030,.2)
put(fx,pop(330,.2),wd(11,9)+.35,.16); put(fx,shimmer(.7,587,9),wd(11,10)+.2,.036)
# ---- 12 one card is chosen; twice, slowly
for k in range(4): put(fx,pop(380+30*k,.12),cut(12)+.3+.07*k,.06,.4*(-1)**k)
lock(wd(12,4)-.02,.2,.9); A=wd(12,5)+.1
for k in range(2): down(A+1.35*k,.6,.026); up(A+1.35*k+.62,.6,.026); put(fx,pop(440+90*k,.13),A+1.35*k+(.05 if k==0 else .50),.11,-.4); put(fx,bell([523.3,659.3][k],1.6,.5),A+1.35*k+.55,.07,-.4)
