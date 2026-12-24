def sea(d,lo=.15,hi=.55,c=520,s=0): return norm(bp(nz(d),c*.4,c*2.2))*lfo(d,.16,lo,hi,s)*env(d,.8,1.0)
# ---- 1 a hard morning
put(bed,bp(nz(4.6),900,2600)*env(4.6,.6,1.2),0,.0035)
for t0,f,p in((.2,2900,.6),(.9,3300,.4),(1.9,2700,.7)):
    y=np.concatenate([sweep(.08,f*(1+.06*j),f*1.25)*env(.08,.012,.03) for j in range(3)]); put(fx,y,t0,.022,p)
a=wd(1,1)-.1; put(fx,sweep(.9,440,196,1)*env(.9,.05,.4),a+.1,.045,-.4); put(fx,lp(heart(),220),wd(1,4),.12); put(fx,pop(360,.15),wd(1,3),.09,.3)
put(fx,pop(430,.16),wd(1,8)-.1,.13,.4); put(fx,bell(440,1.6,.5),wd(1,8)-.08,.06,.4); put(fx,pop(360,.18),wd(1,11)-.1,.14,-.4); put(fx,bell(329.6,2,.4),wd(1,11)-.08,.08,-.4)
# ---- 2 the sea rises
put(bed,sea(TL['3']['s']-cut(2),.2,.55),cut(2),.024); u=wd(2,3)-.1; put(bed,sea(TL['3']['s']-u,.4,1,700,1),u,.046); put(fx,lp(boom(1.5),240),u+.4,.11); put(fx,sweep(1.3,220,392,1)*env(1.3,.2,.4),u+.2,.032,-.5)
for i,w_ in enumerate((7,10,14)): put(fx,pop(450+55*i,.14),wd(2,w_)-.1,.13,.3); put(fx,bell([440,493.9,587.3][i],1.6,.5),wd(2,w_)-.07,.07,.3)
# ---- 3 six signs
for i,w_ in enumerate((4,7,9,11,13,16)): p=(.45,-.45)[i%2]; put(fx,pop(430+45*i,.13),wd(3,w_)-.1,.12,p); put(fx,bell([392,440,493.9,523.3,587.3,659.3][i],1.5,.5),wd(3,w_)-.07,.065,p)
# ---- 4 one sign, two roads
put(fx,whoosh(.6,300,1500,.5),cut(4)+.5,.07); put(fx,pop(400,.16),wd(4,5)-.1,.12,.4); put(fx,pop(520,.14),wd(4,6)-.1,.11); put(fx,sweep(.6,330,494,1)*env(.6,.05,.3),wd(4,6),.03); put(fx,pop(470,.16),wd(4,11)-.1,.13,-.4); put(fx,bell(493.9,1.7,.5),wd(4,11)-.07,.07,-.4)
n=wd(4,12)-.12; put(fx,crackle(.2,80,1800,6500)*env(.2,.01,.12),n+.35,.05); put(fx,lp(thud(.7),900),n+.1,.12); d=wd(4,16)-.1; put(fx,pop(520,.16),d,.13,.3); put(fx,bell(659.3,1.8,.5),d+.02,.08,.3)
# ---- 5 the notebook
put(fx,paper(.6),cut(5)+.05,.10); put(fx,flutter(1.2,10)*env(1.2,.2,.5),cut(5)+.7,.035)
for i,w_ in enumerate((8,13,15)): put(fx,pop(470+55*i,.13),wd(5,w_)-.1,.12,.3)
for w_,dl,k_ in((8,.3,6),(13,.2,4)):
    for k in range(k_): put(fx,tick(1700+90*k),wd(5,w_)-.1+dl+.12+k*.12,.05,.2-.08*k)
put(fx,bell(784,1.8,.5),wd(5,18),.08,-.3)
# ---- 6 the bars
for i in range(7): put(fx,pop(360+20*[3,4,3,4,3,4,3][i],.09),cut(6)+.35+i*.17,.07,.5-.1*i)
put(fx,bell(523.3,1.8,.5),wd(6,3)-.05,.07,.3); r=wd(6,5)-.1
for i in range(3): put(fx,pop(480+90*i,.12),r+i*.32,.12,-.2-.12*i); put(fx,bell([587.3,698.5,880][i],1.5,.5),r+.02+i*.32,.06,-.2-.12*i)
put(fx,bell(784,1.8,.5),wd(6,8)+.2,.07,-.3)
# ---- 7 notes that stick to the page
for i,w_ in enumerate((4,6,9,12,14)): p=(.4,-.4,.4,-.4,0)[i]; put(fx,lp(thud(.4),1800),wd(7,w_)+.08,.12,p); put(fx,paper(.22),wd(7,w_)-.06,.07,p); put(fx,pop(430+40*i,.09),wd(7,w_)+.08,.06,p)
put(fx,bell(587.3,2,.5),wd(7,17)-.1,.08); put(fx,bell(880,2,.5),wd(7,19)-.05,.08); put(fx,lp(heart(),220),wd(7,20)+.1,.13)
# ---- 8 the call
c=wd(8,3)-.1
for k in range(2): 
    x=(np.sin(2*np.pi*440*tt(.5))+np.sin(2*np.pi*480*tt(.5)))*env(.5,.02,.06); put(fx,norm(lp(x,1600)),c+.15+k*1.1,.022,-.4)
put(fx,pop(520,.13),c,.10,-.4)
for i,w_ in enumerate((10,12,14)): put(fx,pop(450+55*i,.14),wd(8,w_)-.16,.10); put(fx,bell([523.3,587.3,659.3][i],1.6,.5),wd(8,w_)-.12,.05)
# ---- 9 the red light (serious, not frightening)
s9=cut(9); put(fx,lp(thud(1.1),600),s9+.2,.22); put(fx,lp(boom(1.4,90,40),200),s9+.2,.12)
for k in range(5): put(fx,lp(bell(293.7,1.0,.4),1500),s9+.35+k*1.26,.05)
for w_ in(1,6): put(fx,lp(thud(.8),900),wd(9,w_)-.08,.17)
q=wd(9,10)-.12; put(fx,bell(587.3,1.8,.5),q,.10); put(fx,bell(440,1.8,.5),q+.28,.10); put(fx,lp(thud(.8),900),q,.17)
# ---- 10 the team
put(fx,shimmer(.6,659,9),wd(10,1)-.1,.035)
for i,(w_,p) in enumerate(((3,.5),(5,-.5),(7,.5),(10,-.5))): put(fx,pop(430+45*i,.13),wd(10,w_)-.06,.12,p); put(fx,bell([440,523.3,659.3,784][i],1.8,.5),wd(10,w_)-.03,.08,p)
# ---- 11 the first line
put(fx,paper(.6),cut(11)+.05,.08); put(fx,paper(.6),wd(11,2)-.15,.11); a=wd(11,4)-.05; b=wd(11,7)+.1; put(fx,scratch(b-a),a,.05,.1); put(fx,flutter(1.0,11)*env(1.0,.2,.4),b+.05,.05,-.1); put(fx,bell(880,1.8,.5),b+.85,.06,-.3)
