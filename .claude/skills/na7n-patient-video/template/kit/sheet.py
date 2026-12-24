import sys;from PIL import Image
o=sys.argv[1];c=int(sys.argv[2]);w=int(sys.argv[3]);im=[Image.open(p).convert('RGB') for p in sys.argv[4:]];h=round(w*16/9);r=-(-len(im)//c);S=Image.new('RGB',(c*w,r*h))
for i,m in enumerate(im):S.paste(m.resize((w,h),3),(i%c*w,i//c*h))
S.save(o)
