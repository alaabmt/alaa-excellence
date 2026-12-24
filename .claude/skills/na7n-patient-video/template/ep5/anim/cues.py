def sea(d,lo=.15,hi=.55,c=520,s=0): return norm(bp(nz(d),c*.4,c*2.2))*lfo(d,.16,lo,hi,s)*env(d,.8,1.0)
# ---- 1 clinic, relief, question
put(bed,norm(lp(nz(5.6),240))*env(5.6,.5,.9),0,.014); put(fx,pop(430,.16),wd(1,3)-.1,.13,-.4); put(fx,bell(587.3,1.8,.5),wd(1,4),.08,-.2); put(fx,lp(heart(),220),wd(1,4)+.4,.13); z=wd(1,10)-.1; put(fx,sweep(.5,300,470,1)*env(.5,.03,.3),z,.05); put(fx,pop(360,.2),z,.12,.4); put(fx,bell(329.6,2,.4),z+.03,.07,.4)
# ---- 2 no final cure yet; control; a full life
put(fx,paper(.5),cut(2)+.1,.08); put(fx,lp(thud(.8),900),wd(2,1),.13); b=wd(2,8)-.1; put(fx,paper(.5),b,.07); put(fx,sweep(1.0,520,300,1)*env(1.0,.1,.4),wd(2,12)-.1,.035); put(fx,bell(523.3,1.9,.5),wd(2,12)+.85,.08)
for i,w_ in enumerate((14,16,18)): put(fx,pop(470+60*i,.13),wd(2,w_)-.1,.11,.5-.5*i); put(fx,bell([523.3,587.3,698.5][i],1.7,.5),wd(2,w_)-.08,.07,.5-.5*i)
# ---- 3 the sea rises, then calms
put(bed,sea(TL['4']['s']-cut(3)+.2,.2,.6),cut(3),.030); put(bed,sea(2.6,.5,1,700,1),wd(3,2)-.2,.055); put(fx,lp(boom(1.5),240),wd(3,2)+.35,.12); put(fx,whoosh(1.6,1200,260,.3),wd(3,5)-.2,.05); put(fx,shimmer(.8,659,9,False),wd(3,5)+.5,.03); put(fx,bell(523.3,2,.5),wd(3,11),.06)
# ---- 4 three checks
put(bed,sea(TL['5']['s']-cut(4),.1,.3),cut(4),.018)
for i,w_ in enumerate((7,11,13)): put(fx,pop(450+55*i,.14),wd(4,w_)-.1,.13,.2); put(fx,tick(2300),wd(4,w_)+.35,.07,-.4); put(fx,bell([587.3,698.5,880][i],1.7,.5),wd(4,w_)+.37,.08,-.4)
# ---- 5 calm sea, low battery
put(bed,sea(TL['6']['s']-cut(5),.1,.3,520,2),cut(5),.020); a=wd(5,3)-.1; put(fx,pop(420,.14),a,.10,-.4); put(fx,sweep(1.0,440,196,1)*env(1.0,.05,.4),a+.1,.045,-.4)
for k in range(2): put(fx,bell(220,.7,.5),a+1.2+k*.5,.05,-.4)
put(fx,lp(heart(),220),wd(5,7),.13); put(fx,pop(520,.16),wd(5,14)-.12,.13,-.3); put(fx,bell(587.3,1.7,.5),wd(5,14)-.1,.07,-.3)
# ---- 6 stop before the drawer; the waves return; ask first
put(fx,crackle(.5,60,1800,6500)*env(.5,.03,.3),cut(6)+.6,.05,.3); g=wd(6,3)-.1; put(fx,lp(thud(.9),700),g,.18); put(fx,bell(233.1,1.2,.6),g+.03,.08,-.3)
b=wd(6,6)-.1; put(bed,sea(wd(6,10)-b,.4,1,680,1),b,.05); put(fx,lp(boom(1.3),240),b+.7,.11); q=wd(6,10)-.12; put(fx,pop(520,.16),q+.1,.13,.3); put(fx,bell(659.3,1.8,.5),q+.12,.08,.3); put(fx,crackle(.2,80,1800,6500)*env(.2,.01,.12),q+.4,.04)
# ---- 7 the hidden current, the test finds it
put(bed,sea(wd(7,4)-cut(7),.1,.3),cut(7),.020); c=wd(7,4)-.1; put(bed,lp(sea(TL['8']['s']-c,.3,.8,240,1),500),c,.05); put(fx,sweep(1.2,150,262,1)*env(1.2,.2,.5),c,.05); k=wd(7,10)-.1; put(fx,paper(.5),k,.08,-.2); put(fx,pop(560,.12),k+.35,.10,-.3); put(fx,bell(784,1.9,.5),k+.75,.08,-.2)
# ---- 8 questions
for i,w_ in enumerate((2,9,11)): put(fx,pop(450+55*i,.14),wd(8,w_)-.08,.13,.1); put(fx,bell([523.3,587.3,698.5][i],1.7,.5),wd(8,w_)-.05,.08,.1)
put(fx,cloth(),cut(8)+.2,.06,-.4); put(fx,cloth(),cut(8)+.32,.06,.4)
# ---- 9 the team
put(fx,shimmer(.6,659,9),wd(9,1)-.1,.035)
for i,(w_,p) in enumerate(((3,.5),(5,-.5),(8,0))): put(fx,pop(430+50*i,.13),wd(9,w_)-.06,.12,p); put(fx,bell([523.3,659.3,784][i],1.8,.5),wd(9,w_)-.03,.08,p)
# ---- 10 the sister
put(fx,pop(330,.17),wd(10,3)-.12,.13,-.4); put(fx,pop(520,.17),wd(10,8)-.12,.14,.4); put(fx,bell(587.3,1.8,.5),wd(10,8)-.1,.08,.4); put(fx,bell(784,1.8,.5),wd(10,10)-.08,.07,.4); put(fx,lp(heart(),220),wd(10,13)+.05,.16); put(fx,lp(heart(),220),wd(10,13)+.6,.11)
# ---- 11 save the date
put(fx,whoosh(.6,300,1500,.5),cut(11)+.05,.08); put(fx,pop(600,.1),wd(11,3)-.05,.11); put(fx,bell(659.3,1.5,.5),wd(11,3),.06); p=wd(11,6)+.1; put(fx,click(),p,.20,-.2); put(fx,bell(880,1.6,.5),p+.05,.08,-.2); put(fx,bell(1174.7,1.6,.5),p+.16,.07,-.2); put(fx,bell(784,1.8,.5),wd(11,10),.07)
