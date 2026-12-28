exec(open('../../kit/fx6.py').read())
# ---- 1 the waves become small; is it enough
sea(wd(1,1),E(1)+.2,.045); down(wd(1,2)-.05,.9,.022); nt(1,3,523.3,.3); su(1,4,.6); nt(1,6,587.3,-.3)
# ---- 2 an active disease before pregnancy raises the risk
su(2,1,1.0,.4); up(wd(2,7)-.1,.9,.024,-.4); low_(2,8,293.7,.060,-.4); nt(2,10,392,-.4); nt(2,11,440,-.2); wh(2,12); put(fx,lp(heart(),220),wd(2,14)-.05,.15); nt(2,14,349.2)
# ---- 3 sixty of a hundred, one article
pg(3,1); tks(wd(3,7),wd(3,11)+.2,14,1000,0,.070,35); nt(3,9,349.2); low_(3,16,293.7,.055)
# ---- 4 a calm sea
sea(S0(4)-.2,wd(4,11),.060); wh(4,9,.3); down(wd(4,10)-.05,.7,.018); nt(4,11,523.3); shm(4,13); ok(wd(4,13))
# ---- 5 six months; six months to a year; each woman her own time
tks(wd(5,3)-.05,wd(5,5)+.2,6,1300,.2); nt(5,5,440,.2); pg(5,8); tks(wd(5,11),wd(5,16)+.2,12,1200,-.1,.070,28); nt(5,16,493.9); say(wd(5,18),.2); nt(5,20,523.3,-.2)
# ---- 6 four things the doctor reads
nt(6,6,392,.3); nt(6,7,440,-.3); nt(6,10,493.9,.3); drip(wd(6,10)+.12,.3); nt(6,11,523.3,-.3); drip(wd(6,11)+.12,-.3,.06,560)
# ---- 7 the medicine stays in the bag; stopping it wakes the waves
put(fx,clink(1500),wd(7,4)-.05,.050,.2); bagin(wd(7,5)-.1,0); ok(wd(7,9)); stop(wd(7,11)-.05); sea(wd(7,12),E(7)+.3,.080,420); put(fx,lp(thunder(1.3),380),wd(7,14)-.1,.075); nt(7,14,329.6)
# ---- 8 waiting is time
tks(wd(8,3),wd(8,5)+.6,7,1700,.3,.050,0); low_(8,6,349.2,.050); put(fx,creak(.8,70,110),wd(8,10)-.1,.040,-.4); put(fx,creak(.8,75,105),wd(8,12),.035,-.4); shm(8,11,523,8); ok(wd(8,13),-.2)
# ---- 9 two questions
ask(9,(3,6,9))
# ---- 10 two doctors who plan together
team(10,(2,6)); shm(10,9,659,8); nt(10,11,587.3)
# ---- 11 write it
nt(11,4,440,-.3); write(11,6,9); write(11,11,12); put(fx,bell(659.3,1.8,.5),we(11,12)-.1,.050)
