exec(open('../../kit/fx6.py').read())
# ---- 1 a bottle and a worry
put(fx,clink(1450),wd(1,2)-.05,.050,-.3); tk(1,3,3,.07,900,-.3,.060); low_(1,6,329.6,.055); nt(1,8,440,.2)
# ---- 2 two kinds
nt(2,3,523.3,.2); ok(wd(2,4),-.3,.8); nt(2,5,349.2,.2); wh(2,9,-.2); put(fx,clink(1600),wd(2,9)+.2,.045,-.2); tk(2,13,3,.16,1300)
# ---- 3 four that are avoided
rw(3,(6,7,8,9),.2,293.7)
# ---- 4 five that may be used
rw(4,(5,7,9,10,11),.2,392)
# ---- 5 before and all through
nt(5,2,440); glide(5,3,6); tks(wd(5,4),we(5,6),9,1200,0,.060,40); ok(we(5,6)-.1)
# ---- 6 less medicine for a shorter time; the painkiller stops
nt(6,0,440); tks(wd(6,2),wd(6,3)+.3,4,1500,.3,.070,-90); tks(wd(6,4),wd(6,5)+.4,6,1500,-.3,.060,-60); nt(6,7,392); glide(6,8,10,.018); stop(wd(6,10)-.05); nt(6,13,349.2)
# ---- 7 one medicine for another
drip(wd(7,4)-.05,.3); low_(7,4,349.2,.055); wh(7,6); shm(7,6,440,8); put(fx,click(),wd(7,10)-.05,.10); nt(7,13,523.3)
# ---- 8 do not stop it alone
stop(wd(8,1)-.05,-.2); sd(8,3,.5,.3); hb(8,10); pg(8,14); nt(8,14,493.9,.2); tks(wd(8,15)-.1,E(8),6,1700,-.3,.045,0)
# ---- 9 three questions
ask(9,(3,7,10)); pg(9,7,-.2,.05)
# ---- 10 one list, two doctors
team(10,(2,6)); pg(10,5,.4); wh(10,9,-.2); pg(10,9,-.4)
# ---- 11 every medicine and its dose
write(11,2,5); pg(11,7); bagin(wd(11,8)-.05)
