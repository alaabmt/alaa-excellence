exec(open('../../kit/fx6.py').read())
# ---- 1 two friends
nt(1,0,440,-.3); ok(wd(1,4),-.3,.8); su(1,5,.6); nt(1,9,523.3,.3)
# ---- 2 every pregnancy with lupus is followed
nt(2,1,440); low_(2,4,349.2,.050); tk(2,7,4,.13,1200)
# ---- 3 the kidneys
nt(3,1,392); up(wd(3,2)-.05,.9,.020); hb(3,3,.13); nt(3,5,349.2,-.2); low_(3,12,329.6,.055)
# ---- 4 the pressure
cuff(S0(4)+.05,4); up(wd(4,1)-.05,.8,.022); rw(4,(4,5),-.2,329.6); cuff(wd(4,7)-.05,5,.1); nt(4,10,523.3); ok(wd(4,10)+.15)
# ---- 5 blood that clots easily; a special plan
drip(wd(5,2)-.05); nt(5,2,392); drip(wd(5,5)-.05,-.2,.07,560); nt(5,5,349.2,-.2); pg(5,8); nt(5,8,440); shld_(5,10)
# ---- 6 tell the team about the last time
pg(6,0,.3); write(6,4,5); write(6,7,7); wh(6,11,-.2); put(fx,lp(thud(.5),900),wd(6,12),.10,-.3); shm(6,14,494,8); ok(wd(6,15))
# ---- 7 general things that count
rw(7,(4,5,6,8,10),.1,349.2)
# ---- 8 more visits; two checks each time
tks(wd(8,3)-.05,wd(8,4)+.35,4,1300,0,.085,60); cuff(wd(8,5),3,.3,.040); nt(8,5,440,.3); nt(8,7,493.9,-.3); drip(wd(8,8)-.05,-.3); ok(wd(8,11))
# ---- 9 not forbidden, nobody's fault, a better plan
nt(9,1,392); wh(9,4); nt(9,8,440); down(wd(9,11)-.05,.6,.016); shm(9,13,523,9); tks(wd(9,13),wd(9,15),4,1300,0,.070,60); ok(wd(9,15)+.05)
# ---- 10 two questions
ask(10,(3,6,10))
# ---- 11 the team, and one more if needed
team(11,(2,4)); nt(11,10,349.2,-.1); nt(11,14,587.3,-.1)
# ---- 12 a short list
pg(12,3)
for k in (5,6,7): write(12,k,k)
write(12,8,9); bagin(we(12,9)-.35)
