import subprocess,numpy as np
b=subprocess.run(['ffmpeg','-v','error','-i','na7n-03-contagious-or-inherited.mp4','-vf','scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(b,np.uint8).reshape(-1,96,54).astype(float); m=f.mean((1,2)); print('frames',len(f),'min mean luma',m.min().round(1),'dark<12:',(m<12).sum(),'std min',f.std((1,2)).min().round(1))
d=np.abs(np.diff(f,axis=0)).mean((1,2)); top=np.argsort(-d)[:14]; print('largest jumps (s,diff):',sorted((round((i+1)/30,2),round(d[i],1)) for i in top))
# flicker = one-frame outlier: frame differs from both neighbours while neighbours agree
a=np.abs(f[1:-1]-f[:-2]).mean((1,2)); c=np.abs(f[1:-1]-f[2:]).mean((1,2)); n=np.abs(f[2:]-f[:-2]).mean((1,2)); k=np.where((np.minimum(a,c)>4)&(n<.5*np.minimum(a,c)))[0]; print('one-frame flicker:',[(round((i+1)/30,2)) for i in k])
r=np.where(d==0)[0]; print('identical neighbours',len(r))
