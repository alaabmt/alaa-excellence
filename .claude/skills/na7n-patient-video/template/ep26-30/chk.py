import re,json,os,sys
from scripts import E,SRC
k=lambda x:re.sub(r'[^a-z0-9\u0621-\u064a]','',x.lower())
def src(n):
    for p in (f'src/{n}.txt',f'../ep1115/src/{n}.txt',f'../ep47/src/{n}.txt',f'../ep810/src/{n}.txt',f'../ep1620/src/{n}.txt',f'../ep2125/src/{n}.txt'):
        if os.path.exists(p): return k(open(p).read())
    raise SystemExit('no source '+n)
D={i:src(v[3]) for i,v in SRC.items() if any(a==i for x in E.values() for s in x['S'] for a,_ in s[3])}
let=lambda x:len(re.sub(r'[^\u0621-\u064A]','',x))
# pace measured on the three finished episodes recorded with the same voice
import importlib.util; ns={}; exec(open('../ep47/scripts.py').read(),ns); tot=0;L=0
for e in (4,5,7):
    T=json.load(open(f'../ep{e}/voice/tl.json')); n=len(ns['E'][e]['S'])
    tot+=sum(T[str(i)]['e']-T[str(i)]['s'] for i in range(1,n+1)); L+=sum(let(s[1]) for s in ns['E'][e]['S'])
r=tot/L; print('s/letter %.4f'%r); n=bad=0
for e,x in E.items():
    d=[let(s[1])*r for s in x['S']]; m=len(d); est=sum(d)+.42*(m-1)+.7+24.466+.3
    print('ep',e,'scenes',m,'words',sum(len(s[1].split()) for s in x['S']),'est T %.0f s'%est,[round(v,1) for v in d])
    T=' '.join(s[1] for s in x['S'])
    print('  bare kaf/ta before stop:',re.findall(r'\S+ك[،.؟:](?=\s|$)|\S*ْت[،.؟:](?=\s|$)',T)); print('  kasra before stop:',re.findall(r'\S+[كت]ِ[،.؟:](?=\s|$)',T),' unvowelled:',[w for w in T.split() if not re.search('[\u064b-\u0652]',w)],' bad marks:',re.findall(r'\S*[\u064b-\u0650\u0652][\u064b-\u0650\u0652]\S*',T),' excl:',T.count('!'),' tags:',re.findall(r'\[.*?\]',T))
    print('  helping kasra before a wasl verb/noun (the voice stretches it: lakini):',re.findall(r'(?:لَكِنِ|(?<=\s)أَوِ|كَانَتِ|(?<=\s)عَنِ|(?<=\s)هَلِ|(?<=\s)إِنِ)\s+ا(?!ل)\S+',' '+T))
    print('  damma before ain:',re.findall(r'\S+[ُ]\s+ع\S+',T),' tanween before al:',re.findall(r'\S+[ًٌٍ]ا?\s+ال\S+',T))
    ks=[]; [ks.append(a) for s in x['S'] for a,_ in s[3] if a not in ks]; print('  sources',len(ks),ks)
    for s in x['S']:
        for a,q in s[3]:
            for p in q.split(' / '):
                n+=1
                if k(p) not in D[a]: bad+=1; print('  MISS',e,s[0],a,p[:100])
print('quotes',n,'missing',bad)
