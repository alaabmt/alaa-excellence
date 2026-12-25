# formants of one vowel slot: fm.py ; list of (ep, scene, word prefix, vowel number in the word)
import parselmouth,numpy as np,json,re,sys
from voice_vow import *
st=lambda s:re.sub('[\u064b-\u0652:،.؟]','',s)
def slots(e,i):
    w=json.load(open(f'../ep{e}/voice/words.json'))[str(i)]['w']; l=np.load(f'../ph/ep{e}_{i}.npy').astype(float)
    ws=[(x[0],bool(re.search('[:،.؟]$',x[0])),k==0 or bool(re.search('[:،.؟]$',w[k-1][0]))) for k,x in enumerate(w)]
    P=g2p(ws); return w,l,P,align(l,P)
def show(e,i,pre,which=-1,nth=0):
    w,l,P,seg=slots(e,i); c=[k for k,x in enumerate(w) if st(x[0]).startswith(pre)][nth]
    vs=[k for k,p in enumerate(P) if p[2]==c and p[0] in('V','VV')]; k=vs[which]
    a=max(seg.get(k-1,[0])); nb=[t for q in (k+1,k+2,k+3) for t in seg.get(q,[])]; b=min(nb) if nb else a+10
    s=parselmouth.Sound(f'../ep{e}/voice/{i}.wav'); s=s.convert_to_mono() if s.n_channels>1 else s
    fm=s.to_formant_burg(.005,5,5500,.025); pt=s.to_pitch(None,75,400); it=s.to_intensity(100)
    print(f'ep{e} s{i} {w[c][0]} + {w[c+1][0] if c+1<len(w) else "|"} vowel /{P[k][1]}/ {a*.02:.2f}-{b*.02:.2f}  model:',' '.join(f'{IV[int(l[t].argmax())]}' for t in range(max(a-1,0),b+2)).replace('<pad>','.'))
    print('   ',' '.join('--' if pt.get_value_at_time(q)!=pt.get_value_at_time(q) else f"{fm.get_value_at_time(1,q):.0f}/{fm.get_value_at_time(2,q):.0f}" for q in np.arange(a*.02,b*.02+.03,.012)))
if __name__=='__main__':
    for x in json.loads(sys.argv[1]): 
        try: show(*x)
        except Exception as ex: print(x,'ERR',repr(ex))
