exec(open('../../kit/fx6.py').read())
# ---- 1 a cold, then symptoms
put(fx,lp(whoosh(.5,500,1200,.3),1800),wd(1,0)-.05,.060); up(wd(1,3)-.05,.9,.022); low_(1,4,293.7,.055); wh(1,6); nt(1,8,440)
# ---- 2 it may trigger
low_(2,2,293.7,.065); nt(2,6,349.2,.3); nt(2,8,392,-.3)
# ---- 3 a spark on dry wood
say(wd(3,0),.2); put(fx,clink(2300),wd(3,7)-.22,.045); put(fx,lp(whoosh(1.0,300,1100,.35),1800),wd(3,7)-.05,.075)
for j in range(12): put(fx,tick(900+rg.integers(0,900)),wd(3,7)+.2+j*.17,.045,rg.uniform(-.4,.4))
nt(3,12,349.2); pg(3,15); tks(wd(3,16),wd(3,18)+.3,7,1100,0,.045,0); nt(3,20,440)
# ---- 4 a smaller shield
nt(4,3,349.2); wh(4,4); sd(4,6,.6); down(wd(4,8)-.05,.9,.022)
# ---- 5 they look alike
nt(5,0,392,.4); nt(5,3,392,-.4); tks(wd(5,5),wd(5,9),7,1000,0,.050,0); nt(5,10,349.2)
# ---- 6 why it matters
stop(wd(6,1)-.05); nt(6,4,392); down(wd(6,5)-.05,.8,.020); low_(6,8,293.7,.070); nt(6,12,329.6,-.3)
# ---- 7 fever: call today
up(wd(7,1)-.05,.9,.024); low_(7,5,293.7,.055); ring2(wd(7,6)-.05,.026); ring2(wd(7,6)+.62,.022); nt(7,10,493.9)
# ---- 8 wash, clean
put(bed,lp(hp(nz(1.8),900),5200)*env(1.8,.25,.5)*.35,wd(8,2)-.1,.050)
for j in range(4): drip(wd(8,3)+j*.24,rg.uniform(-.4,.4),.045,800+j*60)
nt(8,6,392,-.3); ok(wd(8,8))
# ---- 9 once a year
pg(9,3); tks(wd(9,2),wd(9,3)+.3,6,1200,.2,.055,30); shld_(9,5); nt(9,8,440)
# ---- 10 before changing a medicine
nt(10,1,440); put(fx,click(),wd(10,4)-.03,.10); nt(10,6,392); stop(wd(10,10)-.05)
# ---- 11
ask(11,(3,5,8)); nt(11,12,440)
# ---- 12
pg(12,2); write(12,3,6); nt(12,9,523.3); shm(12,9,523,8)
