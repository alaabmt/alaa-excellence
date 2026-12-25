# print, word by word, what the acoustic model heard:  say.py R/12 11/5 ...
import sys; ARGS=sys.argv[1:]; sys.argv=['x']
from voice_vow import *
for q in ARGS:
    ep,sc=q.split('/'); W=json.load(open(f'../ep{ep}/voice/words.json')); l=np.load(f'../ph/ep{ep}_{sc}.npy').astype(float); w=W[sc]['w']
    print(f'== {ep} s{sc} {W[sc]["dur"]}s')
    for k,(t,a,b) in enumerate(w):
        e=w[k+1][1] if k+1<len(w) else b+.1; r=l[max(0,int((a-.03)/.02)):int((e-.0)/.02)].argmax(1); o=[]; p=-1
        for c in r:
            if c!=p and IV[int(c)] not in('<pad>','<s>','</s>','<unk>'): o.append(IV[int(c)])
            p=c
        print(f'{t}[{"".join(o)}]',end='  ')
    print()
