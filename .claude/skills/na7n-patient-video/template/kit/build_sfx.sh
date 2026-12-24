# head (synthesiser) + this episode's cues + tail (dawn, closing, music, mix); seg.py holds the chords
python3 - <<'P'
t=open('../../kit/tail.py').read(); s=open('seg.py').read(); i=t.index('CH=[]\nfor a_,b_,cs in seg'); open('sfx.py','w').write(open('../../kit/head.py').read()+open('cues.py').read()+t[:i]+s+t[i:])
P
