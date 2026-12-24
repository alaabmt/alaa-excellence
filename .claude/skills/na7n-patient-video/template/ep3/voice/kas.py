import parselmouth,numpy as np
# vowel after kaf before the next word: kasra is roughly F1<520 & F2>1900 for this voice
for f,name,a,b in((1,'طفلكِ',1.02,1.3),(1,'لكِ',3.02,3.26),(4,'لكنكِ',11.15,11.42),(4,'نفسكِ',13.5,13.76),(5,'دوركِ',.38,.66),(5,'طفلكِ',3.3,3.6),(5,'أنكِ',11.98,12.24),(7,'وحولكِ',.42,.72),(8,'أقاربكِ',1.7,2.0),(9,'خطوتكِ',.42,.72),(9,'لفريقكِ',3.7,4.0)):
    s=parselmouth.Sound(f'{f}.wav'); fm=s.to_formant_burg(0.005,5,5500,0.025); pt=s.to_pitch(None,75,400)
    v=[(int(fm.get_value_at_time(1,t)),int(fm.get_value_at_time(2,t))) for t in np.arange(a,b,.01) if pt.get_value_at_time(t)==pt.get_value_at_time(t) and fm.get_value_at_time(2,t)==fm.get_value_at_time(2,t)]
    k=[x for x in v if x[0]<560 and x[1]>1800]; print(f,name,'voiced',len(v),'kasra-like',len(k),'median',tuple(np.median(v,0).astype(int)) if v else None)
