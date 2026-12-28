# فحص نصوص 31 إلى 35: الاقتباسات موجودة في src/، والمدة المتوقعة، وعلامات النطق التي تعثّر فيها الصوت سابقًا.
import re,os,importlib.util as u
os.chdir(os.path.dirname(os.path.abspath(__file__)))
_s=u.spec_from_file_location('sc','scripts.py');_m=u.module_from_spec(_s);_s.loader.exec_module(_m);E,SRC=_m.E,_m.SRC
k=lambda x:re.sub(r'[^a-z0-9\u0621-\u064a]','',x.lower())
D={}
for x in E.values():
    for s in x['S']:
        for a,_ in s[3]:
            f='src/'+SRC[a][3]+'.txt'
            if not os.path.exists(f): raise SystemExit('no source file '+f)
            D[a]=k(open(f).read())
let=lambda x:len(re.sub(r'[^\u0621-\u064A]','',x)); r=.1214  # ثانية لكل حرف، مقيسة على الحلقات المسجلة بصوت أمل
n=bad=0
AV=['التهاب','العَيْش','يُنْصَحُ','نِهَائِيّ','أَعْرَاضُ الذِّئْبَةِ','مَوَاعِيدِ','عُشْبَة','وَحْدَكِ فِي','مِثْلِكِ قَدْ','أُمَّكِ عَنْ','تَعْتَذِرِين','أَمَامَ الدَّوَاء','فِعْلًا','ضَبَابَ','لَا تَحْضُر','لَكِنِ','!','يُقَدِّر','تُقَدِّر']
for e,x in E.items():
    d=[let(s[1])*r for s in x['S']]; m=len(d); est=sum(d)+.42*(m-1)+25.466
    print('ep',e,'scenes',m,'words',sum(len(s[1].split()) for s in x['S']),'est %.0f s'%est,[round(v,1) for v in d])
    T=' '.join(s[1] for s in x['S'])
    print('  kaf/ta before stop:',re.findall(r'\S+[كت]ِ?[،.؟:](?=\s|$)',T))
    print('  khitab kaf/ta before hamza:',re.findall(r'\S+[كت]ِ\s+[أإآ]\S*',T))
    print('  unvowelled:',[w for w in T.split() if not re.search('[\u064b-\u0652]',w)],' double marks:',re.findall(r'\S*[\u064b-\u0650\u0652][\u064b-\u0650\u0652]\S*',T))
    print('  helping kasra before wasl:',re.findall(r'(?:لَكِنِ|(?<=\s)أَوِ|كَانَتِ|(?<=\s)عَنِ|(?<=\s)مِنِ|(?<=\s)هَلِ|(?<=\s)إِنِ)\s+ا(?!ل)\S+',' '+T))
    print('  damma before ain:',re.findall(r'\S+[ُ]\s+ع\S+',T),' tanween before al:',re.findall(r'\S+[ًٌٍ]ا?\s+ال\S+',T))
    print('  qul not at start:',re.findall(r'(?<![.؟:]\s)(?<!^)(?<!وَ)قُولِي',T),' avoid words:',[w for w in AV if w in T])
    print('  form II verb without shadda:',re.findall(r'(?<![\u0621-\u064a])[وفل]?[َِ]?[يتنأ]ُ[\u0621-\u064a]َ[\u0621-\u064a][ِ](?!ّ)\S*',' '+T))
    ks=[]; [ks.append(a) for s in x['S'] for a,_ in s[3] if a not in ks]; print('  sources',len(ks),ks)
    for s in x['S']:
        for a,q in s[3]:
            for p in q.split(' / '):
                n+=1
                if k(p) not in D[a]: bad+=1; print('  MISS',e,s[0],a,p[:90])
print('quotes',n,'missing',bad)
