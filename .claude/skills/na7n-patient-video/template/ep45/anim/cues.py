exec(open('../../kit/fx6.py').read())
# ---- 1 the questions fly, then become one sheet
put(bed,murmur(3.0),S0(1),.030)
for k in range(5): put(fx,paper(.35),wd(1,7)-.1+k*.33,.055,.6-.3*k)
wh(1,11,-.2,.6,.065); pg(1,12,-.3,.09); shm(1,12,523,10); tks(wd(1,13)-.05,wd(1,13)+.45,8,1200,-.3,.065,60)
# ---- 2 early, soon after the diagnosis
pg(2,1); glide(2,5,7); nt(2,5,440); nt(2,10,523.3,-.3); shm(2,13,587,8)
# ---- 3 questions one and two
num(3,0,1); sea(S0(3)-.1,wd(3,6),.055); num(3,6,2); hb(3,10)
# ---- 4 question three
num(4,0,3); nt(4,3,493.9,.2); ok(wd(4,3)+.15,-.4,.6); put(fx,clink(1500),wd(4,3),.040); nt(4,5,392,.2); wh(4,5,-.4); put(fx,clink(1350),wd(4,5),.040)
# ---- 5 question four
num(5,0,4); pg(5,1); nt(5,5,440); nt(5,7,493.9,.3); nt(5,8,523.3,-.3); drip(wd(5,2)-.05,-.3)
# ---- 6 question five
num(6,0,5); nt(6,3,440,.3); put(fx,click(),wd(6,3)+.05,.09,.3); nt(6,5,493.9,-.3); tk(6,6,3,.15,1400)
# ---- 7 question six
num(7,0,6); shld_(7,5); tks(wd(7,7),E(7)+.1,6,1700,-.3,.050,0)
# ---- 8 question seven
num(8,0,7); door(8,1,.4); door(8,2,-.4); tks(wd(8,4)-.05,wd(8,6)+.2,5,1300,0,.070,50)
# ---- 9 question eight
num(9,0,8); tks(wd(9,2)-.05,wd(9,2)+.5,4,1000,.3,.070,50); ring2(wd(9,5)-.05,.022,-.3); ring2(wd(9,6)-.02,.022,-.3); nt(9,7,440); nt(9,9,493.9)
# ---- 10 answers beside the numbers; a copy of the plan
write(10,1,3); put(fx,scratch(max(.4,we(10,5)-wd(10,4))),wd(10,4)-.05,.050); tks(wd(10,1)+.3,we(10,5)+.1,8,1300,-.3,.050,50); pg(10,7,.2,.09); wh(10,7,.1); ok(wd(10,10))
# ---- 11 even if it is far away
nt(11,2,392); pg(11,5,.3); shm(11,6,523,9); team(11,(10,12))
# ---- 12 copy, take it
tks(wd(12,3)-.1,wd(12,3)+.55,8,1200,.2,.060,45); pg(12,3,-.3,.09); nt(12,4,523.3,-.3); bagin(wd(12,11)+.2)
