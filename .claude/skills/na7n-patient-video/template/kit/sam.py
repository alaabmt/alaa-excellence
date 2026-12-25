# sample times for a contact sheet: sam.py EP
import json,sys;J=json.load(open(f'ep{sys.argv[1]}/voice/tl.json'));L=J['last'];o=[-1]
for i in range(1,L):
    s,e=J[str(i)]['s'],J[str(i)]['e']; o+=[s+(e-s)*k for k in ((.25,.60,.97) if e-s<8 else (.17,.45,.72,.98))]
o+=[J[str(L)]['s']+5.5,J['T']-4.5]
print(','.join(f'{x:.2f}' for x in o))
