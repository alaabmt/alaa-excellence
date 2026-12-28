exec(open('../../kit/fx7.py').read())
# 1 the words fly away
door(1,0,.3); steps(wd(1,0)+.1,wd(1,2)+.3,4)
for j in range(6): put(fx,lp(whoosh(.5,500,1700,.5),2800),wd(1,3)-.05+j*.22,.040,.2-.12*j)
low_(1,8,293.7,.045); nt(1,10,349.2)
# 2 eight of ten
for j in range(8): put(fx,paper(.3),wd(2,2)-.05+j*.24,.050,(-1)**j*.35); put(fx,tick(1250-60*j),wd(2,2)-.05+j*.24,.055)
nt(2,7,392); low_(2,7,277.2,.055); nt(2,10,440); nt(2,14,349.2)
# 3 one is wrong
nt(3,1,440); flip(wd(3,4)-.05,-.3); low_(3,6,277.2,.060,-.3); ok(wd(3,6)+.3,.3,.5)
# 4 in your own words
nt(4,2,440); say(wd(4,5)); shm(4,6,523,8); nt(4,8,392,.3); nt(4,10,440); nt(4,12,493.9,-.3)
# 5 not an exam
pg(5,0); stop(wd(5,1)-.05); put(fx,paper(.6),wd(5,4)-.3,.075); put(fx,click(.8),wd(5,6)-.05,.18); put(fx,bell(784,1.8,.5),wd(5,6),.055); shm(5,7,659,9)
# 6 yes is not enough
say(wd(6,2)); nt(6,3,440); low_(6,5,293.7,.050); nt(6,7,349.2,.3)
# 7 an example
bot(7,1,440); pg(7,3); lock(wd(7,7)-.05,.3,.8); say(wd(7,9)); nt(7,11,440,-.2); nt(7,13,392); ok(wd(7,14))
# 8 a card
pg(8,3); nt(8,4,392,.3); nt(8,6,440,.3); put(fx,pop(500,.12),wd(8,7)+.1,.11,.3); low_(8,11,293.7,.045); ok(we(8,14)-.2)
# 9 three questions
pg(9,0); num(9,7,1); num(9,9,3); num(9,13,5); nt(9,15,523.3)
# 10 five situations
for j in range(5): put(fx,pop(420+40*j,.12),wd(10,3)-.05+j*.13,.11,.4-.2*j); put(fx,bell(SC8[j]*1.5,1.2,.5),wd(10,3)+j*.13,.035,.4-.2*j)
say(wd(10,5)); wh(10,9); lock(wd(10,11)-.05,0,1); nt(10,13,392,-.3)
# 11
ask(11,(4,7,9))
# 12
steps(wd(12,2)-.05,we(12,4),4,-.6,-.3); nt(12,5,440,-.2); nt(12,7,493.9,.2); put(fx,scratch(.9),wd(12,8)-.05,.060,-.3)
# 13
bot(13,3,440,.3); say(wd(13,6)); nt(13,9,392); nt(13,10,493.9,-.2); shm(13,10,523,9)
