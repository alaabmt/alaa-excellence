exec(open('../../kit/fx6.py').read())
# ---- 1 a long word in the result
pg(1,1); sd(1,2,.6,.3); write(1,4,6,.2); nt(1,6,440); su(1,7,.6); nt(1,9,523.3,-.2)
# ---- 2 sticky blood
hb(2,0,.12); drip(wd(2,2),.3); drip(wd(2,2)+.3,-.1); drip(wd(2,3)+.1,.2); low_(2,6,329.6,.055); hb(2,7,.12); wh(2,9); rw(2,(11,),0,440)
# ---- 3 three problems
nt(3,1,349.2); rw(3,(6,8,10),.2,329.6)
# ---- 4 a gauge that rises
up(wd(4,4)-.05,.8,.022); nt(4,8,349.2,.3); nt(4,11,392,-.3); nt(4,14,440,.3); nt(4,16,493.9,-.3); tks(wd(4,5),wd(4,8),5,1100,0,.055,60)
# ---- 5 before or early; twice, weeks apart
put(fx,clink(1900),wd(5,1)-.05,.050,-.2); nt(5,1,440,-.2); nt(5,4,493.9,.2); nt(5,9,392,.3); put(fx,clink(1700),wd(5,9)+.2,.045,-.3); tks(wd(5,10),we(5,12),12,1200,0,.055,25); ok(we(5,12)-.15)
# ---- 6 a small dose, early
say(wd(6,5),-.3); nt(6,8,523.3,.3); put(fx,click(),wd(6,8)+.05,.10,.3); glide(6,13,20); nt(6,20,587.3)
# ---- 7 both together
pg(7,1); ok(wd(7,3)); nt(7,7,440,.3); nt(7,8,493.9,-.3); shld_(7,10); echo(wd(7,11)-.1,E(7)+.2,.030)
# ---- 8 never alone
stop(wd(8,1)-.05,-.1); sd(8,3,.5,.3); say(wd(8,7),-.2); nt(8,10,440); nt(8,11,523.3)
# ---- 9 two questions
ask(9,(3,6,8))
# ---- 10 the team
team(10,(2,4)); nt(10,11,587.3,-.3)
# ---- 11 look in the old papers
pg(11,2); pg(11,4,.2); put(fx,paper(.3),wd(11,4)+.25,.06,-.2); su(11,6,.5); shm(11,8,523,8); write(11,10,11)
