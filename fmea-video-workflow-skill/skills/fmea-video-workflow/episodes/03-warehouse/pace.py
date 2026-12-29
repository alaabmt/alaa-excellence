import subprocess,re,sys,numpy as np
R=44100
for f in 'AB':
    src=f'warehouse-v4-voice-{f}.mp3'
    log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=n=-32dB:d=0.42','-f','null','-'],capture_output=True,text=True).stderr
    g=[(float(a),float(b)) for a,b in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)',log)]
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    out=[];p=0;n=int(.012*R);fi=np.linspace(1,0,n)
    for e,d in g:
        add=1.0-d
        if add<=.05: continue
        # quietest 24 ms inside the gap
        a,b=int((e-d+.05)*R),int((e-.08)*R); w=np.convolve(x[a:b]**2,np.ones(2*n)/(2*n),'valid'); m=a+int(w.argmin())+n
        s=x[p:m].copy(); s[-n:]*=fi
        if p: s[:n]*=fi[::-1]
        out+=[s,np.zeros(int(add*R),np.float32)]; p=m
    s=x[p:].copy(); s[:n]*=fi[::-1]; out.append(s); y=np.concatenate(out)
    o=f'warehouse-v4-voice-{f}-paced.mp3'
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','192k',o],input=y.astype(np.float32).tobytes(),check=True)
    print(f,len(g),'gaps',round(len(x)/R,1),'->',round(len(y)/R,1))
