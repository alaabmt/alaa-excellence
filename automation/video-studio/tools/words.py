# python3 words.py voice.mp3 ... -> voice.mp3.json with the time of each word (pip install faster-whisper)
import sys,json
from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8',cpu_threads=2)
for k in sys.argv[1:]:
    o=[f'== {k}'];w=[]
    for s in m.transcribe(f'{k}',language='ar',word_timestamps=True,beam_size=5)[0]:
        o.append(f'{s.start:.2f} {s.end:.2f} {s.text}');w+=[[round(x.start,2),round(x.end,2),x.word.strip()] for x in s.words]
    json.dump(w,open(k+'.json','w'),ensure_ascii=False);print('\n'.join(o),flush=True)
