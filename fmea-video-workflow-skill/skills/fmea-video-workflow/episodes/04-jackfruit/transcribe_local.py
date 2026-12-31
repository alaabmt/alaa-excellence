import sys,json,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel(sys.argv[1],device='cpu',compute_type='int8',cpu_threads=4)
seg,_=m.transcribe(np.fromfile('v16.raw',np.float32),language='ar',word_timestamps=True,beam_size=5,condition_on_previous_text=False)
W=[]
for s in seg:
    print(round(s.start,2),round(s.end,2),s.text,flush=True)
    W+=[(round(w.start,2),round(w.end,2),w.word.strip()) for w in s.words]
json.dump(W,open('words.json','w'),ensure_ascii=False)
