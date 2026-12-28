exec(open('../../kit/fx6.py').read())
# ---- 1 three checks every visit
cuff(wd(1,3)-.1,4,.3); nt(1,4,440,.3); nt(1,6,493.9); put(fx,pour(.7),wd(1,6),.030); nt(1,8,523.3,-.3); drip(wd(1,8)-.05,-.3); su(1,9,.6)
# ---- 2 pressure and protein, often without a feeling
up(wd(2,3)-.1,.9,.024); cuff(wd(2,3)-.1,4); nt(2,6,392); 
for k in range(5): drip(wd(2,7)+k*.17,-.2+.1*k,.050,620+60*k)
low_(2,12,329.6,.050); put(bed,wind(2.6,320)*env(2.6,.6,.8),wd(2,12),.035)
# ---- 3 week twenty
glide(3,3,6); tks(wd(3,4),wd(3,6)+.1,10,1100,0,.055,35); nt(3,6,440); su(3,7,.7); tk(3,10,6,.12,1000,0,.050,60)
# ---- 4 kidneys and lupus tests
nt(4,2,392,.3); nt(4,3,440,.3); put(fx,clink(1800),wd(4,4)-.05,.050,-.3); nt(4,5,493.9,-.3); sd(4,7,.6); wh(4,10); nt(4,11,440,.3); nt(4,13,392,-.3)
# ---- 5 two different roads
nt(5,2,392,.3); put(fx,creak(.8,70,110),wd(5,4)-.05,.040,.3); ok(wd(5,6),.3,.8); nt(5,8,349.2,-.3); put(fx,clink(1500),wd(5,11)-.05,.055,-.3); nt(5,11,440,-.3)
# ---- 6 growth on the screen
echo(wd(6,1),E(6)+.3); nt(6,1,392); nt(6,5,493.9); up(wd(6,8)-.05,.9,.016)
# ---- 7 the example plan
nt(7,3,392); tks(wd(7,5),wd(7,9)+.1,4,1200,.2,.065,50); nt(7,9,440); tks(wd(7,11),wd(7,14)+.1,5,1300,0,.065,50); nt(7,14,493.9); tks(wd(7,16),wd(7,20)+.2,4,1500,-.2,.070,60); nt(7,20,523.3)
# ---- 8 a small dose, only from the doctor
nt(8,3,440,.3); put(fx,click(),wd(8,3)+.05,.10,.3); shld_(8,6); stop(wd(8,10)-.05); sd(8,12,.5,.3)
# ---- 9 which number means call
ask(9,(3,7,11)); cuff(wd(9,4)-.05,3,0,.035)
# ---- 10 the team
team(10,(2,5)); shm(10,9,659,9); nt(10,10,587.3)
# ---- 11 two dates in the phone
tks(wd(11,2),wd(11,3),3,1500,0,.055,0); nt(11,4,440,.2); put(fx,click(),wd(11,5)-.05,.08); nt(11,7,493.9,-.2); put(fx,click(),wd(11,8)-.05,.08); tks(wd(11,9),wd(11,10)+.2,4,1600,0,.050,20); ok(wd(11,11)+.05)
