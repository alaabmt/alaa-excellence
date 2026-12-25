# formants every 10 ms with intensity in a time window: ft.py file.mp3 t0 t1
import parselmouth,sys,subprocess,numpy as np
import tempfile,os; TMP=os.path.join(tempfile.mkdtemp(),'ft.wav')
for a in sys.argv[1:]:
    p,t0,t1=a.split('@'); t0,t1=float(t0),float(t1); subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ac','1',TMP])
    s=parselmouth.Sound(TMP); f=s.to_formant_burg(.005,5,5500,.025); pt=s.to_pitch(None,75,400); it=s.to_intensity(100)
    print(p); 
    for t in np.arange(t0,t1,.012):
        v=pt.get_value_at_time(t); print(f"{t:.2f}:{('~' if v!=v else '')+ '%d/%d'%(f.get_value_at_time(1,t),f.get_value_at_time(2,t))}({it.get_value(t):.0f})",end=' ')
    print()
