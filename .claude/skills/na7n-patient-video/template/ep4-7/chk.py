import re,json
exec(open('scripts.py').read())
A={'doris':"Ultimately, the DORIS Task Force recommended a single definition of remission in SLE, based on clinical systemic lupus erythematosus disease activitiy index (SLEDAI)=0, Evaluator's Global Assessment <0.5 (0-3), prednisolone 5 mg/day or less, and stable antimalarials, immunosuppressives, and biologics.",
'fat':"The assessment and treatment of fatigue remains a major challenge in SLE, especially in patients with no disease activity. Here, we suggest a practical algorithm for the management of fatigue in SLE. First, common but non-SLE-related causes of fatigue should be ruled out based on medical history",
'zen':"SLE flares are not uncommon after immunosuppressant discontinuation, even in remitted patients; however, antimalarial therapy",
'beca':"Fever was attributed to SLE activity and to infection in 45% and 48% of the cases, respectively.",
'rup':"A flare is a measurable increase in disease activity in one or more organ systems involving new or worse clinical signs and symptoms and/or laboratory measurements. It must be considered clinically significant"}
for k,v in A.items(): open(f'src/{k}.txt','w').write(v)
import shutil; shutil.copy('../ep3/src/talk.txt','src/talk.txt')
k=lambda x:re.sub(r'[^a-z0-9\u0621-\u064a]','',x.lower())
D={i:k(open('src/'+v[3]+'.txt').read()) for i,v in SRC.items()}
T3=json.load(open('../ep3/voice/tl.json')); ns={}; exec(open('../ep3/script.py').read(),ns)
let=lambda x:len(re.sub(r'[^\u0621-\u064A]','',x))
spk=sum(T3[str(i)]['e']-T3[str(i)]['s'] for i in range(1,10)); r=spk/sum(let(s[2]) for s in ns['S'][:9]); gap=(T3['9']['s']-sum(T3[str(i)]['e']-T3[str(i)]['s'] for i in range(1,9)))/8; tail=116.484-2-T3['9']['e']
print('s/letter %.4f gap %.2f tail %.1f'%(r,gap,tail)); n=bad=0
for e,x in E.items():
    d=[let(s[1])*r for s in x['S']]; print('ep',e,'scenes',len(d),'words',sum(len(s[1].split()) for s in x['S']),'est total %.0f s'%(2+sum(d)+gap*(len(d)-1)+tail),[round(v,1) for v in d])
    T=' '.join(s[1] for s in x['S'])
    print('  kaf before stop:',re.findall(r'\S+كِ?[،.؟:](?=\s|$)',T),' unvowelled:',[w for w in T.split() if not re.search('[\u064b-\u0652]',w)],' bad marks:',re.findall(r'\S*[\u064b-\u0650\u0652][\u064b-\u0650\u0652]\S*',T),' excl:',T.count('!'))
    for s in x['S']:
        for a,q in s[3]:
            for p in q.split(' / '):
                n+=1
                if k(p) not in D[a]: bad+=1; print('  MISS',e,s[0],a,p[:90])
print('quotes',n,'missing',bad)
