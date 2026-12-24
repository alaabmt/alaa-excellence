# ---- 1 night, phone, two different stories
put(bed,norm(lp(nz(7.6),240))*env(7.6,.5,.9),0,.016); 
for k in range(4): put(fx,tick(1900+80*k),.75+k*.55,.05,.1)
put(fx,whoosh(.5,300,1600,.5),wd(1,5)-.1,.06); put(fx,pop(430,.16),wd(1,7),.13,.4); put(fx,bell(523.3,1.6,.4),wd(1,7)+.02,.06,.4); put(fx,pop(380,.16),wd(1,8),.13,-.4); put(fx,bell(392,1.6,.4),wd(1,8)+.02,.06,-.4)
z=wd(1,13)-.1; put(fx,sweep(.5,300,470,1)*env(.5,.03,.3),z,.05); put(fx,pop(360,.2),z,.13); put(fx,bell(329.6,2,.4),z+.03,.08)
# ---- 2 four women, four lights
for i in range(4): put(fx,lp(thud(.5),1200),cut(2)+.35+i*.13,.09,.6-.4*i); put(fx,pop(500+70*i,.12),wd(2,8)-.1+i*.42,.11,.6-.4*i); put(fx,bell([523.3,587.3,659.3,784][i],1.7,.5),wd(2,8)-.07+i*.42,.075,.6-.4*i)
# ---- 3 the affected organ
for i in range(5): put(fx,bell([440,493.9,523.3,587.3,659.3][i],1.1,.4),wd(3,1)+.15+i*.5,.045,(-1)**i*.2)
put(fx,whoosh(.6,350,1900,.5),wd(3,5)-.2,.08,.3)
for w_,p,f in((10,.5,523.3),(11,.3,587.3),(16,-.3,440),(18,-.5,493.9)): put(fx,pop(f*.9,.12),wd(3,w_)-.05,.11,p); put(fx,bell(f,1.6,.5),wd(3,w_)-.03,.07,p)
put(fx,lp(thud(.6),1000),wd(3,12)-.15,.10,-.4)
# ---- 4 a change she cannot feel, then two checks
put(fx,lp(heart(),220),wd(4,1),.12); put(fx,lp(heart(),220),wd(4,1)+.85,.10); put(fx,whoosh(.55,500,2200,.6),wd(4,6)-.15,.07,.3); put(fx,bell(698.5,1.8,.5),wd(4,6)+.4,.07)
put(fx,lp(thud(.6),1300),wd(4,8)-.05,.12,.4); put(fx,pour(.7),wd(4,8),.05,.4); put(fx,lp(thud(.6),1300),wd(4,10)-.05,.12,-.4)
for k in range(3): put(fx,lp(nz(.16),1500)*env(.16,.03,.1),wd(4,10)+.05+k*.24,.012,-.4)
for k in range(4): put(fx,tick(2200),wd(4,12)-.05+k*.17,.06,.5-.33*k); put(fx,pop(620+40*k,.09),wd(4,12)+.2+k*.17,.06,.5-.33*k)
put(fx,bell(784,1.8,.5),wd(4,15),.07)
# ---- 5 two bottles
for k in range(2): put(fx,crackle(.18,90,1800,6500)*env(.18,.01,.12),cut(5)+.75+k*.12,.07,.5-k); put(fx,lp(thud(.45),1600),cut(5)+.78+k*.1,.12,.5-k)
b=wd(5,6)-.05; put(fx,whoosh(.65,260,1100,.5),b,.07,-.2); put(fx,crackle(.3,80,1800,6500)*env(.3,.02,.2),b+.4,.05); x=wd(5,8); put(fx,lp(thud(.9),700),x,.20); put(fx,bell(196,1.0,.6),x+.02,.08); put(fx,whoosh(.55,900,300,.5),x+1.05,.06,-.3)
y=wd(5,13)-.05; put(fx,bell(784,1.9,.5),y,.09,.4); put(fx,shimmer(.35,1175,6),y+.05,.03,.4); put(fx,pop(560,.12),y+.15,.10,.4); put(fx,sweep(.5,330,220,1)*env(.5,.03,.3),wd(5,15)-.1,.035,-.4)
# ---- 6 body map
put(fx,paper(.6),cut(6)+.05,.09); put(fx,scratch(1.0),cut(6)+.45,.035,-.3)
for i,w_ in enumerate((4,7,10)): put(fx,pop(470+60*i,.13),wd(6,w_)-.08,.12,.4); put(fx,bell([523.3,587.3,659.3][i],1.6,.5),wd(6,w_)-.05,.07,.4)
for k in range(4): put(fx,lp(heart(),240),wd(6,7)+.1+k*.62,.07,-.3)
put(fx,shimmer(.5,1175,7),wd(6,10),.03,-.5); put(fx,shimmer(.5,784,7,False),wd(6,14),.03,-.5)
# ---- 7 three questions
for i,w_ in enumerate((3,6,9)): put(fx,pop(450+55*i,.14),wd(7,w_)-.08,.13,.1); put(fx,bell([523.3,587.3,698.5][i],1.7,.5),wd(7,w_)-.05,.08,.1)
put(fx,cloth(),cut(7)+.2,.06,-.4); put(fx,cloth(),cut(7)+.32,.06,.4)
# ---- 8 circle of care
put(fx,shimmer(.6,659,9),wd(8,2)-.1,.035)
for i,(w_,p) in enumerate(((10,.5),(15,-.5),(17,.5),(19,-.5),(21,.5),(22,-.5),(24,0))): put(fx,pop(430+35*i,.13),wd(8,w_)-.06,.12,p); put(fx,bell([440,523.3,587.3,659.3,698.5,784,880][i],1.8,.5),wd(8,w_)-.03,.075,p)
# ---- 9 a remark, a calm answer
put(fx,pop(330,.17),wd(9,4)-.12,.13,-.4); put(fx,lp(thud(.5),900),wd(9,4)-.1,.08,-.4); put(fx,pop(520,.17),wd(9,10)-.12,.14,.4); put(fx,bell(587.3,1.8,.5),wd(9,10)-.1,.08,.4); put(fx,bell(784,1.8,.5),wd(9,13)-.08,.07,.4); put(fx,lp(heart(),220),wd(9,14)+.05,.16); put(fx,lp(heart(),220),wd(9,14)+.6,.11)
# ---- 10 write three, take the paper along
put(fx,paper(.6),cut(10)+.05,.09); w0=wd(10,2)
for a,d in((.05,.9),(1.08,.87),(2.08,.72)): put(fx,scratch(d),w0+a,.05,.1); put(fx,pop(560+80*a,.09),w0+a-.08,.07,.4)
k=wd(10,7)-.05; put(fx,paper(.4),k,.10); put(fx,lp(thud(.7),900),k+.05,.11); put(fx,whoosh(.7,400,1800,.5),k+.4,.08); put(fx,cloth(),k+1.1,.09); put(fx,bell(880,1.8,.5),k+1.15,.08); put(fx,bell(1108.7,1.6,.5),wd(10,11),.06,.2)
