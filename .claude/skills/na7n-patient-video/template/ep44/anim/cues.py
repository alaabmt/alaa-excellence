exec(open('../../kit/fx6.py').read())
# ---- 1 joy, tiredness, a question
put(fx,shimmer(.8,523,10),wd(1,0)-.05,.032); nt(1,1,523.3); put(fx,clink(1500),wd(1,3)-.05,.040,-.4); down(wd(1,4)-.05,.8,.020); su(1,6,.6); nt(1,8,440,.4)
# ---- 2 about eighteen of a hundred, in one study
low_(2,1,329.6,.055); tk(2,2,3,.13,900,.2,.060); pg(2,6); tks(wd(2,13)-.1,wd(2,15)+.3,18,1000,0,.065,24); nt(2,15,392)
# ---- 3 close follow-up
tks(wd(3,1)-.05,wd(3,1)+.5,3,1300,.2,.090,80); nt(3,2,440); ok(wd(3,8))
# ---- 4 six to twelve weeks
nt(4,3,440,.3); nt(4,5,493.9,-.3); tks(wd(4,9)-.05,wd(4,11)+.1,6,1200,.2,.070,40); tks(wd(4,12)-.05,wd(4,15)+.1,6,1440,-.2,.070,40); nt(4,15,523.3)
# ---- 5 feeding is possible; ask about each medicine
ok(wd(5,1),0,.8); shm(5,2,523,10); nt(5,3,587.3); put(fx,clink(1500),wd(5,8)-.05,.050,-.3); nt(5,8,392,-.3); nt(5,12,523.3,-.3)
# ---- 6 two that suit; a note on high doses
pg(6,1); nt(6,4,440,.2); ok(wd(6,5)+.1,-.3,.7); nt(6,6,493.9,.2); ok(wd(6,7)+.1,-.3,.7); low_(6,10,349.2,.055)
# ---- 7 three that are not recommended
rw(7,(1,2,3),.2,293.7); low_(7,5,293.7,.055)
# ---- 8 do not stop it alone; a choice for both
stop(wd(8,1)-.05,-.3); sd(8,3,.5,.2); up(wd(8,9)-.05,1.0,.022); nt(8,9,440); nt(8,11,493.9); ok(we(8,12)-.1)
# ---- 9 before going home
ask(9,(5,8,12)); put(bed,murmur(2.0),S0(9)+.1,.026)
# ---- 10 around mother and baby
team(10,(2,6)); shm(10,9,587,9); nt(10,11,523.3)
# ---- 11 book it before the birth
tk(11,1,3,.12,1300,0,.070); nt(11,2,440,.2); nt(11,7,392,-.2); ok(we(11,10)-.25)
