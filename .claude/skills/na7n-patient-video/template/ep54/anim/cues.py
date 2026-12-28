exec(open('../../kit/fx6.py').read())
# ---- 1 I feel fine: why go on?
shm(1,2,587,8,.024); put(fx,click(),wd(1,6)-.03,.10,-.3); nt(1,3,392); nt(1,6,440,-.2)
# ---- 2 calm is a fruit of the medicine
shm(2,1,523,8); nt(2,5,493.9,.2); stop(wd(2,6)-.05); low_(2,10,293.7,.055)
# ---- 3 two groups
tks(wd(3,4)-.05,wd(3,7)+.3,14,900,0,.045,20); nt(3,9,440,.4); nt(3,10,493.9,.4); nt(3,13,349.2,-.4); low_(3,16,329.6,.045,-.4)
# ---- 4 after six months
tks(wd(4,1),wd(4,2)+.2,6,1200,0,.060,0); up(wd(4,6)-.05,1.0,.026); low_(4,7,293.7,.065); nt(4,12,349.2,-.3)
# ---- 5 a large study
nt(5,2,392); nt(5,6,440); up(wd(5,8)-.05,1.0,.026); nt(5,12,349.2)
# ---- 6 for everyone, unless
rw(6,(2,4,5),.2,392); ok(we(6,5)-.1); wh(6,6)
# ---- 7 cortisone never suddenly
put(fx,sweep(.7,700,200,1)*env(.7,.03,.3),wd(7,3)-.05,.030); put(fx,lp(thud(1.0),500),wd(7,3)+.6,.20,.3); low_(7,6,293.7,.055); low_(7,11,261.6,.065)
# ---- 8 step by step
for j in range(4): put(fx,step(.7),wd(8,3)-.15+j*.36,.14,.3-.2*j)
nt(8,4,440); ok(wd(8,6))
# ---- 9 the card
pg(9,3); nt(9,3,440); nt(9,7,392); bagin(wd(9,8)-.05,0); nt(9,10,493.9)
# ---- 10 talk first
stop(wd(10,2)-.1); say(wd(10,5),.2); nt(10,10,493.9); sd(10,12,.5); say(wd(10,15),.2); shm(10,17,523,7)
# ---- 11 the pharmacist
team(11,(0,)); pg(11,3); tks(wd(11,3),wd(11,3)+.7,4,1300,-.2,.060,50); ok(wd(11,6))
# ---- 12 beside the toothbrush
put(fx,lp(thud(.5),900),wd(12,3)-.03,.15,.2); nt(12,3,440,.2); shm(12,8,659,9); put(fx,clink(1900),wd(12,9)-.02,.045,-.3); nt(12,10,523.3,-.3)
