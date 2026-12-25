# contact sheet from rendered frames: csheet.py EP out.png [step seconds] [from] [to]
import sys,glob
from PIL import Image
e,o=sys.argv[1:3]; st=float(sys.argv[3]) if len(sys.argv)>3 else 3; f=sorted(glob.glob(f'ep{e}/anim/fr/*.jpg')); a=int(float(sys.argv[4])*30) if len(sys.argv)>4 else 45; b=int(float(sys.argv[5])*30) if len(sys.argv)>5 else len(f)
k=list(range(a,b,int(st*30))); W,H,C=230,409,11; R=-(-len(k)//C); s=Image.new('RGB',(W*C,H*R),'white')
for i,j in enumerate(k): s.paste(Image.open(f[j]).convert('RGB').resize((W,H)),(i%C*W,i//C*H))
s.save(o); print(len(k),s.size)
