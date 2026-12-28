exec(open('../../kit/fx6.py').read())
# ---- 1 a sign in the morning
shm(1,0,659,9,.024); low_(1,3,293.7,.055,-.3); wh(1,5); nt(1,9,440)
# ---- 2 speed helps
wh(2,0,.2,.35); up(wd(2,2)-.05,.6,.018); put(fx,lp(thud(.7),800),wd(2,5)-.03,.18); down(wd(2,7)-.05,.9,.022); nt(2,14,523.3,-.3)
# ---- 3 not a diagnosis
nt(3,1,392); nt(3,3,349.2); rw(3,(8,10,13,15),.2,329.6)
# ---- 4 write
pg(4,0); write(4,2,4); write(4,7,9); tks(wd(4,10),wd(4,12)+.2,8,900,-.4,.050,50); nt(4,12,440,-.3)
# ---- 5 call today
ring2(wd(5,0)-.05,.026); ring2(wd(5,0)+.62,.022); nt(5,3,440); pg(5,5); nt(5,11,440,.3); nt(5,14,493.9,-.3)
# ---- 6 do not change cortisone
stop(wd(6,0)-.05); nt(6,3,349.2); pg(6,10,-.3); nt(6,10,440,-.3); put(fx,lp(thud(.6),900),wd(6,12)-.03,.18,-.3); ok(wd(6,12)+.15,-.3,.6)
# ---- 7 a lighter day, in the shade
for j in range(2): put(fx,scratch(.35),wd(7,1)-.05+j*.35,.050)
sd(7,2,.6); shld_(7,3); nt(7,9,523.3)
# ---- 8 red
stop(wd(8,3)-.05); put(fx,siren(1.5)*env(1.5,.15,.6),wd(8,7)-.1,.020)
# ---- 9 on the phone
ask(9,(3,6,9)); nt(9,13,440)
# ---- 10 a nurse, or a line
ring2(wd(10,6)-.05,.020,-.3); nt(10,4,440,.3); nt(10,7,493.9,-.3)
# ---- 11 three signs
pg(11,2); for_=[(put(fx,scratch(.7),wd(11,3)+j*1.05,.050),put(fx,bell((392,440,493.9)[j],1.5,.5),wd(11,3)+.7+j*1.05,.050)) for j in range(3)]; put(fx,lp(thud(.5),900),wd(11,11)-.03,.14,-.3); shm(11,11,523,8)
