# F1/F2 across every form of «قول»: right after the qaf F1 must be about 340-440 Hz (damma). About 590 Hz means an open vowel (qawli).
# usage, from the folder that holds epN/: python kit/voice_qul.py 6 8
import parselmouth,numpy as np,json,sys,os,re
strip=lambda s:re.sub('[\u064b-\u0652]','',s)
for e in map(int,sys.argv[1:]):
    p=f'ep{e}/voice/words.json'
    if not os.path.exists(p): continue
    W=json.load(open(p))
    for i in W:
        for t,a,b in W[i]['w']:
            if re.search('قول(ي|وا)?$',re.sub('[^\u0621-\u064a]','',strip(t))) and os.path.exists(f'ep{e}/voice/{i}.wav'):
                s=parselmouth.Sound(f'ep{e}/voice/{i}.wav'); s=s.convert_to_mono() if s.n_channels>1 else s
                fm=s.to_formant_burg(0.005,5,5500,0.025); pt=s.to_pitch(None,75,400); it=s.to_intensity(100)
                print(f'ep{e} s{i} {t} {a}-{b}'); print('  ',' '.join('--' if pt.get_value_at_time(q)!=pt.get_value_at_time(q) else f"{fm.get_value_at_time(1,q):.0f}/{fm.get_value_at_time(2,q):.0f}" for q in np.arange(max(a-.02,.01),b+.02,.02)))
