exec(open('../../kit/fx6.py').read())
# ---- 1 a strong headache, and waiting
for k in range(4): put(fx,lp(thud(1.0),260),wd(1,0)-.05+k*.62,.20); put(fx,bell(246.9,1.0,.5),wd(1,0)-.03+k*.62,.028)
say(wd(1,5),.2); tks(wd(1,6),wd(1,9)+.2,7,1300,-.3,.055,20); low_(1,9,293.7,.055)
# ---- 2 a serious condition; about two of ten
low_(2,2,329.6,.055); low_(2,5,293.7,.075); put(fx,rb(.5,1320,14)*env(1.0,.03,.5),wd(2,10)-.05,.024); nt(2,12,440); tks(wd(2,14)-.05,wd(2,14)+.75,10,1000,0,.060,40); nt(2,16,349.2,.3); nt(2,19,392)
# ---- 3 headache that stays; light before the eyes
for k in range(3): put(fx,lp(thud(1.0),260),wd(3,1)-.05+k*.6,.19)
low_(3,2,293.7,.060); wh(3,5); nt(3,7,349.2)
for k in range(9): put(fx,tick(2500+rg.integers(0,1800)),wd(3,9)+k*.13,.060,rg.uniform(-.6,.6))
put(fx,shimmer(.8,1175,12),wd(3,9)-.05,.024)
# ---- 4 under the ribs; vomiting; swelling
low_(4,2,293.7,.070); nt(4,5,349.2,-.3); up(wd(4,6)-.1,.9,.020); nt(4,9,349.2); nt(4,11,392,.3); nt(4,13,440,-.2)
# ---- 5 weight; dizziness
put(fx,lp(thud(.9),700),wd(5,0)-.05,.17); up(wd(5,1)-.05,.8,.024); nt(5,3,349.2); put(fx,np.sin(2*np.pi*np.cumsum(330+60*np.sin(2*np.pi*1.7*tt(1.0)))/SR)*env(1.0,.2,.5),wd(5,5)-.1,.020)
# ---- 6 call at once
stop(wd(6,1)-.05); ring2(wd(6,3)-.05,.026); ring2(wd(6,3)+.62,.026); ring2(wd(6,5)+.1,.022); nt(6,6,440); nt(6,8,493.9); low_(6,9,293.7,.060)
# ---- 7 it may come after birth
shm(7,5,440,8,.024); nt(7,8,440); tks(wd(7,11),wd(7,13)+.1,2,1300,.2,.095,120); nt(7,13,392,.3); tks(wd(7,14),wd(7,17)+.2,12,1200,0,.055,20); nt(7,17,440)
# ---- 8 the same signs
for k in range(2): put(fx,lp(thud(1.0),260),wd(8,4)-.05+k*.5,.16)
nt(8,4,349.2,.3); nt(8,7,392,-.3); nt(8,8,349.2,.3); put(fx,breath(.9),wd(8,13)-.05,.040); nt(8,13,329.6,-.3)
# ---- 9 what to say
ask(9,(3,6,10)); ring2(S0(9)+.02,.018,-.3); low_(9,14,349.2,.050)
# ---- 10 before leaving the hospital
put(bed,murmur(2.2),S0(10)+.1,.030); say(wd(10,8),.2); nt(10,11,493.9,.2)
# ---- 11 any time; save the number
team(11,(2,)); nt(11,5,523.3,.4); nt(11,6,440,-.4); ring2(wd(11,8)-.05,.020,.2); ok(wd(11,8)+.3,.2,.7)
# ---- 12 a photo and a number
put(fx,click(),wd(12,2)-.03,.22); put(fx,hp(whoosh(.25,1500,3500,.2),900),wd(12,2),.045); shm(12,3,523,8); tks(wd(12,6),wd(12,9)+.1,9,1700,0,.055,8); ok(wd(12,11)-.05)
