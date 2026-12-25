exec(open('../../kit/fx3.py').read())
# ---- 1 a quiet corridor, the door opens in two moves, warm light
put(bed,wind(6.5,300)*env(6.5,.6,1.2),0,.012)
put(fx,creak(.9,55,105),wd(1,1)-.05,.040,.3); put(fx,creak(1.5,60,140),wd(1,9)-.1,.045,.3); put(fx,lp(heart(),220),wd(1,7)-.05,.15,-.4); put(fx,lp(heart(),220),wd(1,8)+.1,.15,-.4)
put(fx,shimmer(.9,523,10),wd(1,10),.030,.3); put(fx,bell(440,1.9,.5),wd(1,9)-.05,.07,-.4)
# ---- 2 two chairs, the tangled thread opens
put(fx,step(),cut(2)+.35,.12,.4); put(fx,step(),cut(2)+.5,.12,-.4); put(fx,cloth(),cut(2)+.4,.05); put(fx,bell(523.3,1.7,.5),wd(2,1)-.05,.06)
put(fx,scratch(.6)*.6,wd(2,4)-.15,.035); a=wd(2,8); n=int((wd(2,13)-a)/.16)
for k in range(n): put(fx,pop(330+22*k,.09),a+k*.16,.035,.5-.9*k/n)
put(fx,shimmer(.7,587,9),wd(2,13),.036)
# ---- 3 two cards are filled in
for i,(w_,p) in enumerate(((6,.5),(9,-.5))): put(fx,paper(.3),wd(3,w_)-.2,.06,p); B(3,w_,[392,587.3][i],.065,p,400+60*i); put(fx,scratch(1.0),wd(3,w_)+.2,.035,p)
# ---- 4 the circles light with their words
put(fx,pop(360,.13),cut(4)+.2,.08); low(wd(4,4)-.05,.13)
for i,(w_,p) in enumerate(((7,0),(8,.45),(9,-.45))): B(4,w_,[392,466.2,523.3][i],.080,p,380+40*i)
# ---- 5 one changes, the others follow
charge(wd(5,6)-.05,1.0,1,.030); put(fx,bell(587.3,2.0,.5),wd(5,8),.085); put(fx,bell(698.5,1.7,.5),wd(5,8)+.45,.05,.45)
charge(wd(5,10)-.05,1.2,1,.028,-.4); put(fx,bell(659.3,1.9,.5),wd(5,13)-.02,.08,-.45); put(fx,shimmer(.7,784,9),wd(5,13)+.15,.032)
# ---- 6 a high wave that grows calm; then today
put(bed,seaS(3.4,.55,.9,520)*np.interp(np.linspace(0,1,int(3.4*SR)),[0,.35,1],[1,.9,.25]),cut(6),.070); put(fx,flutter(2.2,10)*env(2.2,.3,.8),cut(6)+.3,.030,.3)
put(fx,paper(.3),wd(6,6)-.1,.06,.3); put(fx,pop(520,.10),wd(6,11)-.12,.12,-.3); put(fx,bell(587.3,1.9,.5),wd(6,11)-.05,.08,-.3)
# ---- 7 the clock, then the sessions one by one
a=wd(7,0)-.1; n=int((wd(7,5)+.4-a)/.25)
for k in range(n): put(fx,tick(1500 if k%2 else 2100),a+k*.25,.050,.1)
put(fx,bell(523.3,1.6,.5),wd(7,3)+.1,.06); put(fx,bell(659.3,1.7,.5),wd(7,5)+.15,.07)
a=wd(7,10)-.1; b=wd(7,11)+.2
for k in range(5): put(fx,pop(420+30*k,.10),a+(b-a)*k/5,.085,.5-.25*k)
a=wd(7,12)-.15; b=TL['7']['w'][12][2]+.2
for k in range(15): put(fx,pop(520+18*k,.08),a+(b-a)*k/15,.050,.5-.25*(k%5))
# ---- 8 exercises ticked, then the battery falls and one remains
for k in range(4): put(fx,tick(1900+120*k),wd(8,2)+k*.42,.055,.3); put(fx,pop(430+35*k,.10),wd(8,2)+k*.42,.06,.3)
charge(wd(8,8)-.05,1.0,0,.030,-.5); put(fx,lp(bell(329.6,1.6,.45),2200),wd(8,10),.07,-.5); put(fx,paper(.5),wd(8,11)-.1,.05,.3); lock(wd(8,13)-.05,.3,.75)
# ---- 9 two bars come down, the third stays
for i,(w_,p) in enumerate(((7,.5),(8,0))): B(9,w_,[440,392][i],.06,p,400)
down(wd(9,9)-.1,1.0,.030,.5); down(wd(9,9)+.2,1.0,.028,0); put(fx,bell(587.3,1.8,.5),wd(9,12),.075); B(9,15,349.2,.065,-.5,360); put(fx,lp(thud(.8),900),wd(9,18)-.05,.13,-.5)
# ---- 10 three questions
ask(10,(3,6,11))
# ---- 11 the circle, then the medicine
for i,(w_,p) in enumerate(((1,.5),(4,-.5))): put(fx,pop(430+45*i,.13),wd(11,w_)-.02,.11,p); put(fx,bell([440,523.3][i],1.8,.5),wd(11,w_)+.01,.075,p)
put(fx,crackle(.25,60,1200,5000)*env(.25,.01,.1),wd(11,7)-.1,.05); lock(wd(11,8)-.05,.2,.8)
# ---- 12 one line on paper
write(12,2,4); write(12,5,8); put(fx,bell(587.3,1.8,.5),wd(12,8)-.05,.07); put(fx,shimmer(.6,784,9),wd(12,10)+.1,.030)
