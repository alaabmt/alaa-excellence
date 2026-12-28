exec(open('../../kit/fx7.py').read())
# 1 the mirror
nt(1,1,349.2,.2); low_(1,1,277.2,.045); bot(1,3,392,-.2); nt(1,6,440)
# 2 the brake
put(bed,lp(motor(1.8),300),wd(2,1)-.1,.050); warn(2,3,-.3); bot(2,4,440,.3); put(fx,lp(whoosh(.7,900,260,.3),2200),wd(2,6)-.05,.075); stop(wd(2,8)-.05); nt(2,11,440)
# 3 a bridge for a while
glide(3,1,3); steps(wd(3,3),we(3,5),5); lock(wd(3,1)-.05,0,.6); nt(3,6,392); ok(we(3,7)-.2)
# 4 down the stairs
for j in range(5): put(fx,step(.6),wd(4,2)-.05+j*.42,.11,.4-.2*j); put(fx,bell((523.3,493.9,440,392,349.2)[j],1.3,.5),wd(4,2)-.02+j*.42,.045,.4-.2*j)
nt(4,7,440); sd(4,12); ok(wd(4,14))
# 5 never suddenly
stop(wd(5,1)-.05); low_(5,3,261.6,.070); pg(5,4); tks(wd(5,5)-.05,we(5,8),6,1000,.1,.070,40); down(wd(5,9)-.05,1.1,.026); nt(5,12,349.2)
# 6 the fear is real
hb(6,1); nt(6,4,349.2,.3); nt(6,6,329.6,-.3); hb(6,8,.10); put(fx,breath(.9),wd(6,9),.040); say(wd(6,11)); ok(we(6,14)-.2)
# 7 what helps the bones
put(fx,pour(.7),wd(7,2)-.1,.040,.3); nt(7,2,440,.3); nt(7,4,493.9); beep(wd(7,5),784); nt(7,6,392); steps(wd(7,7),wd(7,9),4); shm(7,10,523,8)
# 8 infection can hide
low_(8,0,293.7,.060); sd(8,3); hb(8,5); put(fx,lp(whoosh(.7,900,300,.5),1800),wd(8,7)-.05,.060); nt(8,8,329.6); rng(8,9,.3); ok(we(8,13)-.2)
# 9
ask(9,(2,4,5)); stop(wd(9,6)-.05)
for j in range(4): put(fx,step(.6),wd(9,7)-.05+j*.38,.11,.3-.2*j); put(fx,bell((523.3,440,392,349.2)[j],1.3,.5),wd(9,7)+j*.38,.045)
ok(we(9,12)-.2)
# 10
ask(10,(3,5,7))
# 11
team(11,(2,3,4)); nt(11,7,392)
# 12
pg(12,2); write(12,3,4); write(12,5,7); shm(12,8,523,8)
