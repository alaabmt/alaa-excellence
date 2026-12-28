exec(open('../../kit/fx6.py').read())
# ---- 1 from door to door
door(1,2,.4); door(1,4,-.1); put(bed,murmur(1.7),wd(1,5)-.05,.045); rw(1,(5,6,7),0,349.2); low_(1,9,329.6,.050)
# ---- 2 two doctors
nt(2,3,440); door(2,4,.4); door(2,6,-.4); nt(2,5,493.9,.4); nt(2,7,523.3,-.4); shm(2,8,587,8); nt(2,12,440,-.3)
# ---- 3 at least once every three months
nt(3,1,440); put(fx,clink(1500),wd(3,4)-.05,.040,.3); pg(3,6); tks(wd(3,12),wd(3,14)+.2,3,1200,0,.090,80); rw(3,(12,13,14),0,392); 
for k in range(3): put(fx,clink(1700+90*k),wd(3,17)+k*.28,.042,.4-.4*k)
# ---- 4 pressure and growth, then the birth plan
cuff(wd(4,3)-.1,4,.3); nt(4,3,440,.3); nt(4,4,493.9,-.3); echo(wd(4,4),wd(4,6)-.05,.045); pg(4,6); tk(4,8,3,.16,1300); nt(4,10,523.3)
# ---- 5 they talk to each other
shm(5,2,523,9); nt(5,3,440,.3); nt(5,4,523.3,-.3); pg(5,6); low_(5,10,349.2,.050); su(5,12,.7); nt(5,14,440); shm(5,16,659,8); ok(wd(5,16))
# ---- 6 a shared decision
nt(6,2,440)
for k in range(3): put(fx,paper(.3),wd(6,5)-.1+k*.25,.065,.3-.3*k); put(fx,pop(430+40*k,.12),wd(6,5)+k*.25,.07,.3-.3*k)
low_(6,6,349.2,.045); hb(6,9,.12,.3); nt(6,10,493.9,.3); shm(6,12,587,9); ok(wd(6,13))
# ---- 7 one file for every visit
pg(7,1); nt(7,2,440); door(7,4,.4); rw(7,(6,8,10),.2,440)
for k in (6,8,10): put(fx,lp(thud(.5),900),wd(7,k)+.32,.10)
# ---- 8 honest talk
nt(8,4,440,.3); shm(8,5,587,9); nt(8,10,523.3); say(wd(8,11),.2); nt(8,13,493.9,.2); down(wd(8,16)-.05,.6,.014)
# ---- 9 who do I call
ask(9,(3,6,10)); ring2(wd(9,4)-.05,.016,-.2)
# ---- 10 you are part of the team
put(fx,shimmer(.6,440,8),wd(10,0)-.05,.026); nt(10,3,440); up(wd(10,5)-.1,.8,.020); hb(10,7,.14); nt(10,8,587.3)
# ---- 11 two names, two numbers
tks(wd(11,3)-.05,wd(11,5)+.3,7,1500,.2,.055,12); nt(11,5,440,.2); tks(wd(11,6)-.05,wd(11,7)+.3,6,1500,-.2,.055,12); nt(11,7,493.9,-.2); tks(wd(11,8),wd(11,9)+.35,8,1750,0,.055,0); ok(we(11,12)-.3)
