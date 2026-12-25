# spot.py OUT COLS EP:expr;expr;... EP:... — render chosen moments (w(i,k)=word start, e(i)=scene end) and stack them
import json,sys,subprocess,glob
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as Q
S='/tmp/claude-0/s/339701527509/scratchpad'; o,c=sys.argv[1],int(sys.argv[2])
def go(a):
    ep,x=a.split(':',1); J=json.load(open(f'{S}/ep{ep}/voice/tl.json')); w=lambda i,k:J[str(i)]['w'][k][1]; e=lambda i:J[str(i)]['e']; b=lambda i:J[str(i)]['s']
    t=','.join('%.2f'%eval(y,{'w':w,'e':e,'b':b}) for y in x.split(';')); r=subprocess.run(['bash','sh.sh',f'{S}/spot{ep}.png',str(c),'300',t],cwd=f'{S}/ep{ep}/anim',capture_output=True,text=True)
    if 'rror' in r.stdout+r.stderr: print(ep,(r.stdout+r.stderr)[:600])
    return f'{S}/spot{ep}.png'
with Q(2) as q: I=[Image.open(p) for p in q.map(go,sys.argv[3:])]
R=Image.new('RGB',(max(i.width for i in I),sum(i.height for i in I))); y=0
for i in I: R.paste(i,(0,y)); y+=i.height
R.save(o); print(R.size)
