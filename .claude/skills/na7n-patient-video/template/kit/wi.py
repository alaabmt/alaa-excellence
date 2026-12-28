import json,re,sys
st=lambda s:re.sub('[\u064b-\u0652]','',s)
for e in sys.argv[1:]:
    J=json.load(open(f'ep{e}/voice/tl.json'));W=json.load(open(f'ep{e}/voice/words.json')); print('##',e,'last',J['last'])
    for i in range(1,J['last']):
        x=J[str(i)]; print(f"{i} [{x['s']:.1f}-{x['e']:.1f}]",' '.join(f"{k}{st(w[0]).strip()}" for k,w in enumerate(W[str(i)]['w'])))
