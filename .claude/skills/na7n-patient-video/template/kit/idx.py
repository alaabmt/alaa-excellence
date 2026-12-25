# literal word indices in ep.js must exist, and must belong to the scene they are used in
import json,re,sys
for e in sys.argv[1:]:
    J=json.load(open(f'ep{e}/voice/tl.json')); s=open(f'ep{e}/anim/ep.js').read()
    for i,k in re.findall(r'w[de]\((\d+),(\d+)\)',s):
        if int(k)>=len(J[i]['w']): print(e,'BAD',i,k)
    for m in re.finditer(r'(?ms)^[FX]\[(\d+)\]=.*?(?=^[FX]\[|^//|^cover)',s):
        o={i for i,_ in re.findall(r'w[de]\((\d+),(\d+)\)',m[0])}-{m[1]}
        if o: print(e,'scene',m[1],'uses words of',o)
