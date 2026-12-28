exec(open('../../kit/fx6.py').read())
# ---- 1 two short words
pg(1,1); nt(1,4,440,.3); nt(1,5,523.3,-.3); low_(1,8,329.6,.050); hb(1,9)
# ---- 2 they may cross to the baby
tk(2,1,5,.12,1100,-.2,.060); wh(2,8); nt(2,9,392); low_(2,13,329.6,.055); shm(2,16,440,7,.022); nt(2,17,440); ok(wd(2,20)-.05,0,.7)
# ---- 3 three signs that go away
rw(3,(3,7,11),.2,349.2); tks(wd(3,17),wd(3,21)+.2,6,1300,0,.070,40); down(wd(3,16)-.05,.8,.018); ok(wd(3,23))
# ---- 4 the heart signal is blocked
hb(4,1,.15); put(fx,lp(heart(),220),wd(4,2)+.35,.13); low_(4,3,293.7,.075); put(fx,lp(heart(),220),wd(4,8)-.05,.15); nt(4,10,349.2)
# ---- 5 one or two of a hundred
nt(5,1,493.9); nt(5,3,440,.3); nt(5,5,493.9,.2); tk(5,7,6,.08,1000,0,.050,30)
# ---- 6 about sixteen
tks(wd(6,2),wd(6,6),16,1000,0,.065,30); nt(6,6,349.2); low_(6,11,329.6,.050)
# ---- 7 the test, then the heart on the screen
put(fx,clink(1800),wd(7,1)-.05,.050,-.2); nt(7,4,440); nt(7,7,493.9); echo(wd(7,9)-.1,E(7)+.3); nt(7,17,440,.2); nt(7,19,493.9,-.2)
# ---- 8 a medicine that lowers the risk
nt(8,2,440,.3); hb(8,4,.12,-.3); down(wd(8,5)-.1,.7,.020); put(fx,lp(heart(),220),wd(8,6)+.2,.11,-.3); stop(wd(8,13)-.05)
# ---- 9 two questions
ask(9,(3,6,9)); echo(wd(9,13)-.1,E(9)+.2,.035)
# ---- 10 who asks for what
team(10,(2,6)); echo(wd(10,10)-.1,E(10)+.2,.040); shm(10,8,587,8)
# ---- 11 is it in the file
pg(11,2); pg(11,4,.2); su(11,5,.5); shm(11,7,523,8); write(11,10,11)
