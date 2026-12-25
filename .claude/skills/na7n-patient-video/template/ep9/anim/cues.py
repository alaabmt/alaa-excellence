# ---- 1 three quick jobs, then the bed
put(bed,bp(nz(4.6),900,2600)*env(4.6,.6,1.2),0,.0035)
for i,(w_,p) in enumerate(((3,.5),(4,0),(5,-.5))): put(fx,pop(430+60*i,.12),wd(1,w_)-.1,.13,p); put(fx,bell([523.3,587.3,659.3][i],1.3,.5),wd(1,w_)-.07,.07,p); charge(wd(1,w_),.55,0,.022,p*.5)
put(fx,flutter(.8,14)*env(.8,.1,.4),wd(1,3)+.05,.03,.5); put(fx,lp(nz(.7),1200)*env(.7,.1,.4),wd(1,4)+.1,.012); b=wd(1,6)-.15; put(fx,sweep(1.1,330,131,1)*env(1.1,.05,.5),b,.05); low(b+.6,.17); put(fx,bell(329.6,2,.4),wd(1,14)-.08,.08,-.3)
# ---- 2 up, down, and lower each time
a,b,r=wd(2,3)-.1,wd(2,8)-.1,wd(2,12)-.1; e=wd(2,15)+.4; put(fx,sweep(1.2,220,587,1)*env(1.2,.1,.3),a,.036,.5); put(fx,pop(520,.12),a+.7,.10,.4); put(fx,sweep(1.2,587,196,1)*env(1.2,.1,.4),b,.036,.3); low(b+1.0,.14)
q=(e-r)/4
for k,(f0,f1) in enumerate(((196,494),(494,185),(185,415),(415,175))): put(fx,sweep(q,f0,f1,1)*env(q,.08,.2),r+k*q,.032,.1-.2*k)
put(fx,bell(349.2,2,.5),r+1.75,.07,-.4)
# ---- 3 two batteries
B(3,3,440,.06,0,410); charge(wd(3,3),.7,0,.034); low(wd(3,5),.13)
for k in range(5): put(fx,tick(1200),wd(3,6)+.2+k*.42,.05,-.5)
B(3,8,493.9,.06,0,440); charge(wd(3,13)-.1,1.0,1,.04); put(fx,bell(784,1.8,.5),wd(3,13)+.8,.08)
# ---- 4 three baskets
for i in range(3): put(fx,lp(thud(.5),1300),cut(4)+.4+i*.1,.09,(.5,0,-.5)[i])
for i,w_ in enumerate((5,9,12)): put(fx,pop(450+50*i,.14),wd(4,w_)-.1,.12); put(fx,bell([523.3,587.3,659.3][i],1.6,.5),wd(4,w_)-.07,.07)
for t0,p in((wd(4,8)-.15,.5),(wd(4,12)-.1,0),(wd(4,12)+.25,0),(wd(4,16)-.1,-.5)): put(fx,whoosh(.5,300,1500,.5),t0,.05,p); put(fx,lp(thud(.45),1700),t0+.55,.12,p)
# ---- 5 the big basket becomes three; a chair
a,d,h=wd(5,3)-.1,wd(5,6)-.1,wd(5,9)-.15; put(fx,lp(thud(.9),800),cut(5)+.45,.14); put(fx,flutter(.7,12)*env(.7,.1,.3),a,.05)
for i in range(3): put(fx,pop(440+60*i,.12),a+.3+i*.12,.10,(.5,0,-.5)[i]); put(fx,click(),d+.1+i*.18,.10,(.5,0,-.5)[i])
put(fx,lp(thud(.7),900),h+.3,.13,-.2)
for k in range(6): put(fx,lp(tick(900),3000),h+.7+k*.32,.05,.3)
# ---- 6 rest on time
B(6,3,587.3,.06); 
for w_,p in((7,.4),(10,-.4)): put(fx,pop(450,.14),wd(6,w_)-.15,.12,p); put(fx,bell(784,1.8,.5),wd(6,w_)-.1,.075,p); put(fx,bell(587.3,1.8,.5),wd(6,w_)+.12,.05,p); charge(wd(6,w_)+.1,1.2,1,.028)
put(fx,bell(659.3,2,.5),wd(6,13)-.1,.08); put(fx,pop(480,.13),wd(6,13)-.1,.10)
# ---- 7 the violet part, then the balcony
put(fx,shimmer(.7,784,9),wd(7,1)-.05,.035); 
for i in range(3): put(fx,pop(460+60*i,.12),wd(7,4)-.1+i*.16,.10,(.5,0,-.5)[i])
h=wd(7,6)-.15; put(bed,wind(3.3,420)*env(3.3,.5,.8),h,.012)
for k in range(5): put(fx,lp(thud(.32),1500),h+.5+k*.7,.07,.1*(k%2))
y=np.concatenate([sweep(.08,3000*(1+.06*j),3700)*env(.08,.012,.03) for j in range(3)]); put(fx,y,h+.7,.02,.6)
# ---- 8 what it cannot do
B(8,2,587.3,.07); B(8,4,349.2,.07,0,380); c=wd(8,8)-.15; charge(c,1.0,0,.036); put(fx,pop(500,.14),wd(8,13)-.1,.12); ring2(wd(8,13)+.1); ring2(wd(8,13)+1.0,.018)
# ---- 9 the referral question
B(9,3,523.3,.08); put(fx,bell(659.3,1.8,.5),wd(9,7)-.05,.07); put(fx,shimmer(.5,659,8),wd(9,8)-.1,.03)
for i,(w_,p) in enumerate(((5,.5),(8,.5),(13,-.5),(18,-.5))): put(fx,pop(430+45*i,.13),wd(9,w_)-.06,.11,p); put(fx,bell([440,523.3,659.3,784][i],1.8,.5),wd(9,w_)-.03,.075,p)
# ---- 10 dinner
put(fx,pop(430,.15),wd(10,5)-.12,.12,.3); b=wd(10,8)-.12; put(fx,pop(480,.15),b,.12,.3); put(fx,bell(587.3,1.7,.5),b+.03,.07,.3)
for t0,p in((b+.55,0),(b+.72,-.4),(b+.84,.4)): put(fx,lp(thud(.45),1800),t0,.11,p); put(fx,bell(1174.7,.5,.4),t0+.01,.018,p)
put(fx,bell(784,2,.5),b+1.15,.08,-.3)
# ---- 11 one card moves
put(fx,paper(.5),cut(11)+.1,.08); B(11,3,523.3,.06,.4); put(fx,whoosh(.9,300,1500,.55),wd(11,5)-.05,.04); lock(wd(11,5)+.95,-.3,.8); put(fx,pop(450,.13),wd(11,9)-.1,.11); put(fx,bell(880,1.8,.5),wd(11,13),.06)
