exec(open('../../kit/fx6.py').read())
# ---- 1 into the body
wh(1,0,0,1.0,.050); hb(1,3); hb(1,6); nt(1,8,440)
# ---- 2 the guard makes a mistake
shm(2,2,523,8); ok(wd(2,3)); low_(2,7,293.7,.070); put(fx,lp(thud(.9),600),wd(2,8)-.02,.20,-.3); put(fx,lp(thud(.9),600),wd(2,8)+.42,.15,-.3)
# ---- 3 B and T cells wake up
nt(3,4,440,.3); nt(3,5,493.9,-.3); up(wd(3,6)-.05,.9,.024)
# ---- 4 leftovers
low_(4,1,293.7,.050); tks(wd(4,5),wd(4,8)+.5,9,700,0,.060,-20); put(fx,lp(thud(.7),700),wd(4,8)+.1,.12)
# ---- 5 antibodies against the nucleus
rw(5,(2,3),.3,440); wh(5,6,-.2); put(fx,clink(1500),wd(5,8)-.03,.045,-.2)
# ---- 6 they stick: complexes
put(fx,clink(1700),wd(6,1)-.02,.050); put(fx,clink(1450),wd(6,5)-.02,.040,-.2); nt(6,7,392); low_(6,10,329.6,.055)
# ---- 7 they swim, they settle
sea(S0(7)-.1,wd(7,6)+.3,.050); sd(7,6,.8); put(fx,lp(thud(.6),700),wd(7,7)-.03,.13); nt(7,13,349.2,.3); nt(7,14,329.6); nt(7,15,293.7,-.3)
# ---- 8 complement is used up
shm(8,3,587,8); tks(wd(8,4),wd(8,6)+.2,6,1500,.2,.050,20); down(wd(8,7)-.05,1.3,.026,-.2); nt(8,11,349.2)
# ---- 9 the signals spread
for j,k in enumerate((1,2,3,4)): put(fx,bell(440+70*j,1.3,.5),wd(9,k)-.05,.045,(-.4,.4,-.3,.3)[j])
low_(9,6,293.7,.065); up(wd(9,7)-.05,.9,.024)
# ---- 10 red, swollen, painful
put(fx,sweep(.5,300,560,1)*env(.5,.1,.2),wd(10,0)-.05,.020); nt(10,2,349.2); low_(10,3,293.7,.060); tks(wd(10,5),wd(10,8)+.3,9,1200,0,.055,0); low_(10,11,261.6,.075)
# ---- 11 the good news
shm(11,1,587,10); sd(11,4,.8); ok(wd(11,8)); shld_(11,10)
# ---- 12 which organs?
pg(12,2,-.2); write(12,5,8); nt(12,7,440); shm(12,10,523,8)
