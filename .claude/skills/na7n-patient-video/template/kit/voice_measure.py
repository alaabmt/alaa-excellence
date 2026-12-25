import parselmouth,numpy as np,sys,subprocess,os,json,re
def go(d,files,W):
    for i in files:
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'{d}/{i}.mp3','-ac','1','-ar','44100',f'{d}/{i}.wav'],check=True)
        s=parselmouth.Sound(f'{d}/{i}.wav'); x=s.values[0]; n=441; r=np.array([20*np.log10(np.sqrt(np.mean(x[k:k+n]**2))+1e-9) for k in range(0,len(x)-n,n)]); v=np.where(r>-45)[0]
        pt=s.to_pitch(None,75,400); p=pt.selected_array['frequency']; p=p[p>0]
        runs=[];st=None
        for k in range(v[0],v[-1]+1):
            if r[k]<=-42 and st is None: st=k
            if r[k]>-42 and st is not None:
                if k-st>=18: runs.append((round(st/100,2),round((k-st)/100,2)))
                st=None
        fm=s.to_formant_burg(0.005,5,5500,0.025); out=[]
        w=W[str(i)]['w']
        for j,(t,a,b) in enumerate(w):
            if re.search(r'[كت]ِ[^\w]*$',t) :
                e=w[j+1][1] if j+1<len(w) else b
                z=[(fm.get_value_at_time(1,q),fm.get_value_at_time(2,q)) for q in np.arange(max(a,b-.16),e+.03,.01) if pt.get_value_at_time(q)==pt.get_value_at_time(q)]
                z=[y for y in z if y[1]==y[1]]; k=[y for y in z if y[0]<560 and y[1]>1800]; out.append(f"{t}@{b}:{len(k)}/{len(z)}")
        print(d[-9:],i,'%.1fs'%s.duration,'pitch %.0f'%np.median(p),'sd %.1f'%np.std(12*np.log2(p/np.median(p))),'lev %.1f'%np.mean(r[r>-35]),'pauses',runs,'| kasra',' '.join(out),flush=True)
d=sys.argv[1]; W=json.load(open(d+'/words.json')); go(d,range(1,len(W)+1),W)
