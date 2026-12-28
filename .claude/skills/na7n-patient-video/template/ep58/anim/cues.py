exec(open('../../kit/fx6.py').read())
# ---- 1 calm after the storm
put(bed,thunder(1.6),S0(1)-.1,.045); sea(S0(1)-.1,E(1)+.2,.055); shm(1,1,587,9); wh(1,3); nt(1,5,440)
# ---- 2 complement comes back
nt(2,2,392); up(wd(2,7)-.05,1.6,.026); nt(2,8,440); ok(we(2,13)-.2)
# ---- 3 the body needs time
low_(3,2,293.7,.050,-.3); tks(wd(3,6)-.1,wd(3,6)+.4,3,1300,.3,.065,80); nt(3,11,440); up(wd(3,12)-.05,1.3,.020)
# ---- 4 fewer and fewer
nt(4,2,392)
for j in range(3): put(fx,step(.7),wd(4,6)-.05+j*.75,.15,.2-.25*j)
nt(4,5,440,-.3); shm(4,10,523,8,.024)
# ---- 5 step by step
for j in range(6): put(fx,step(.55),wd(5,0)+j*.5,.10,.35-.14*j); put(fx,bell((329.6,349.2,392,440,493.9,523.3)[j],1.2,.5),wd(5,0)+.03+j*.5,.030,.35-.14*j)
nt(5,10,523.3,.2)
# ---- 6 two pages
pg(6,0); pg(6,1,-.2); nt(6,5,392,.3); write(6,5,6); nt(6,9,440,-.3); write(6,9,10)
# ---- 7 a new line in the plan
pg(7,0); write(7,1,2); nt(7,2,440); shm(7,7,587,10)
# ---- 8 calm, active; follow-up stays
sea(S0(8)-.1,wd(8,3),.045); down(wd(8,1)-.05,.6,.018); up(wd(8,2)-.05,.6,.020); pg(8,4,-.2); nt(8,5,440,-.3); shm(8,7,523,7)
# ---- 9 fear
low_(9,4,261.6,.055); wh(9,6); shm(9,9,523,9); nt(9,10,493.9); put(fx,breath(1.1,0),wd(9,14)-.05,.040)
# ---- 10
ask(10,(4,7,11))
# ---- 11 three doors
door(11,4,.4); door(11,6); door(11,9,-.4); nt(11,8,440); nt(11,11,493.9,-.3)
# ---- 12 three stars
pg(12,2); for_=[(put(fx,bell((440,493.9,587.3)[j],1.6,.5),wd(12,3)-.05+j*.75,.065,.2),put(fx,scratch(.6),wd(12,3)+.1+j*.75,.045)) for j in range(3)]; shm(12,8,587,9)
