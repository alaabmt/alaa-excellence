# compare every short/long vowel of the vocalised text with what an independent acoustic model heard
# usage, from kit/: python voice_vow.py R 11 ...   (needs ../ph/epN_i.npy from voice_emit.py)
import numpy as np,json,re,sys,glob,os
V=json.load(open(glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--facebook--wav2vec2-xlsr-53-espeak-cv-ft/snapshots/*'))[0]+'/vocab.json')); IV={b:a for a,b in V.items()}
C={'ب':['b','bː'],'ت':['t','t̪','tː'],'ث':['θ','s','t'],'ج':['dʒ','ʒ','d'],'ح':['ħ','h','x'],'خ':['x','χ','h'],'د':['d','dː'],'ذ':['ð','z','d'],'ر':['r','ɹ','ɾ'],'ز':['z','s'],'س':['s','sː'],'ش':['ʃ'],'ص':['s','sː'],'ض':['d','dˤ','ð'],'ط':['t','t̪','tː'],'ظ':['ð','z','d'],'ع':['ʕ','ʔ'],'غ':['ɣ','ʁ','ɡ'],'ف':['f'],'ق':['q','k'],'ك':['k','kʰ'],'ل':['l','ɫ','lː'],'م':['m'],'ن':['n','ŋ','m'],'ه':['h','ħ'],'و':['w','v','ʊ'],'ي':['j','i'],'ء':['ʔ'],'ڤ':['v','f']}
A={'a':['a','aː','æ','ɐ','ɑː','ɑ','ʌ','ɛ','ə','a5','ä','ɔ','ɒ'],'i':['i','iː','ɪ','e','eː','ᵻ','i.','ɨ'],'u':['u','uː','ʊ','o','oː','ɯ','u.']}
CI={k:[V[x] for x in v if x in V] for k,v in C.items()}; AI={k:[V[x] for x in v if x in V] for k,v in A.items()}; DI=AI['a']+[V[x] for x in('aɪ','eɪ','eː','e','aʊ','oʊ','oː','o','ɔː')]
SUN='تثدذرزسشصضطظلن'
def g2p(words):
    # words: list of (text, pause_after) -> list of (phone, word index, kind)
    out=[]
    for wi,(t,pz,first) in enumerate(words):
        t=re.sub('[^\u0621-\u0652\u0671]','',t); t=t.replace('آ','ءَا').replace('ٱ','ا'); t=re.sub('[أإؤئ]','ء',t); t=t.replace('ى','ا')
        for a,b in (('هَذَا','هَاذَا'),('هَذِهِ','هَاذِهِ'),('لَكِن','لَاكِن'),('ذَلِكَ','ذَالِكَ')): t=t.replace(a,b)
        t=re.sub('([\u064b-\u0650])\u0651','\u0651\\1',t)
        if t in('الَّتِي',): t='اَلَّتِي'
        u=[]; k=0
        while k<len(t):
            c=t[k]; m=''; k+=1
            while k<len(t) and '\u064b'<=t[k]<='\u0652': m+=t[k]; k+=1
            u.append([c,m])
        P=[]; j=0
        # definite article (also after wa/fa/bi/ka, and لِلْ keeps its letters)
        for j,(c,m) in enumerate(u):
            nx=u[j+1] if j+1<len(u) else None; last=j==len(u)-1; pv=u[j-1] if j else None
            if c=='ا':
                if '\u064b' in m: continue
                if j==0 or (j==1 and u[0][0] in 'وفبكل' and nx and nx[0]=='ل' and '\u0652' not in (u[0][1]) and nx[1] in('','\u0652','\u0651\u0650') ) :
                    if j==0 and first: P.append(('ʔ?',None)); P.append(('V?','u' if '\u064f' in m else 'i' if '\u0650' in m else 'a'))
                    continue
                if j==1 and u[0][0] in 'وفل' and nx and ('\u0652' in nx[1] or '\u0651' in nx[1]) : continue   # hamzat wasl: وَاسْأَلِي
                if pv and pv[1].endswith('\u064b'): continue
                if pv and pv[0]=='و' and last and not pv[1]: continue     # silent alif of the plural waw
                if pv and pv[0]=='و' and last and '\u0652' in pv[1]: continue
                if P and P[-1][0]=='V' and P[-1][1]=='a': P[-1]=('VV','a')
                continue
            if c=='ل' and m=='' and nx and nx[0] in SUN and '\u0651' in nx[1] and pv and pv[0]=='ا': continue
            if c=='و' and m=='' and P and P[-1]==('V','u'): P[-1]=('VV','u'); continue
            if c=='ي' and m=='' and P and P[-1]==('V','i'): P[-1]=('VV','i'); continue
            if c=='ة':
                if last and pz: P.append(('H?',None)); continue
                c='ت'
            P.append((c,None))
            v=next((x for x in m if x in '\u064b\u064c\u064d\u064e\u064f\u0650'),None)
            if v is None: continue
            q={'\u064b':'a','\u064c':'u','\u064d':'i','\u064e':'a','\u064f':'u','\u0650':'i'}[v]
            if v in '\u064c\u064d' : P+= [] if (last and pz) else [('V',q),('ن?',None)]
            elif v=='\u064b': P+=[('V','a')]+([] if pz else [('ن?',None)])
            elif last and pz: pass
            else: P.append(('V',q))
        out+=[(a,b,wi) for a,b in P]
    return out
def align(l,P):
    # states: phone k with set of ids; CTC-like Viterbi with optional blanks
    T=len(l); bl=np.logaddexp.reduce(l[:,[0,1,2,3]],1); S=[]
    for a,b,wi in P:
        if a in('V','VV'): ids=AI['a']+AI['i']+AI['u']; opt=False
        elif a=='V?': ids=AI[b]; opt=True
        elif a in('H?',): ids=CI['ه']+[V['t']]; opt=True
        elif a=='ʔ?': ids=CI['ء']; opt=True
        elif a=='ن?': ids=CI['ن']; opt=True
        else: ids=CI[a]; opt=a in 'ءعهويل'
        S.append((np.max(l[:,ids],1),opt))
    N=len(S); NEG=-1e9; D=np.full((2*N+1,),NEG); D[0]=bl[0]; D[1]=S[0][0][0]; B=np.zeros((T,2*N+1),int)
    em=np.full((T,2*N+1),0.); em[:,0::2]=bl[:,None]
    for k in range(N): em[:,2*k+1]=S[k][0]
    # missing-phone penalty instead of failure
    pen=[-3. if o else -9. for _,o in S]
    for t in range(1,T):
        E=np.full(2*N+1,NEG); 
        for s in range(2*N+1):
            c=[(D[s],s)]
            if s>=1: c.append((D[s-1],s-1))
            if s>=2 and s%2==1: c.append((D[s-2],s-2))
            if s>=3 and s%2==1: c.append((D[s-3]+pen[(s-2)//2],s-3)); 
            if s>=4 and s%2==1: c.append((D[s-4]+pen[(s-2)//2],s-4))
            if s>=2 and s%2==0: c.append((D[s-2]+pen[s//2-1],s-2))
            b=max(c); E[s]=b[0]+em[t,s]; B[t,s]=b[1]
        D=E
    s=2*N if D[2*N]>D[2*N-1] else 2*N-1; path=[0]*T
    for t in range(T-1,-1,-1): path[t]=s; s=B[t,s]
    seg={}
    for t,s in enumerate(path):
        if s%2: seg.setdefault(s//2,[]).append(t)
    return seg
def heard(l,a,b):
    o=[];q=-1
    for k in l[max(a,0):b].argmax(1):
        if k!=q and k>3: o.append(IV[k])
        q=k
    return ' '.join(o)
if __name__=='__main__':
    for e in sys.argv[1:]:
        W=json.load(open(f'../ep{e}/voice/words.json'))
        for i in sorted(W,key=int):
            w=W[i]['w']; f=f'../ph/ep{e}_{i}.npy'
            if not os.path.exists(f): print(e,i,'no data'); continue
            l=np.load(f).astype(float); dt=.02
            ws=[(x[0],bool(re.search('[:،.؟]$',x[0])),k==0 or bool(re.search('[:،.؟]$',w[k-1][0]))) for k,x in enumerate(w)]
            P=g2p(ws); seg=align(l,P); bad=[]
            for k,(a,b,wi) in enumerate(P):
                if a not in('V','VV'): continue
                ks=[t for t in seg.get(k,[])]
                if not ks: bad.append((wi,f'{b}: missing')); continue
                dip=b=='a' and k+1<len(P) and P[k+1][0] in 'وي' and P[k+1][2]==wi and not(k+2<len(P) and P[k+2][0] in('V','VV')); pr={c:np.exp(np.max([l[t,DI if c=='a' and dip else AI[c]].max() for t in ks])) for c in 'aiu'}; z=max(pr,key=pr.get)
                if z!=b: bad.append((wi,f"{b}->{z} {pr[b]:.2f}/{pr[z]:.2f}"))
            for wi in sorted({x[0] for x in bad}):
                ks=[t for k,p in enumerate(P) if p[2]==wi for t in seg.get(k,[])]; a,b=(min(ks),max(ks)+1) if ks else (0,0)
                n=w[wi+1][0] if wi+1<len(w) else '|'
                print(e,i,w[wi][0],'(',n,')',' ; '.join(x[1] for x in bad if x[0]==wi),f'[{a*dt:.2f}-{b*dt:.2f}] heard:',heard(l,a-2,b+3))
