# frame-by-frame sound probabilities from an acoustic model that never sees the text
# usage, from kit/ (beside the epN folders): mkdir -p ../ph; python voice_emit.py ../epN/voice/*.mp3   (downloads the model once, 1.3 GB)
import torch,json,sys,subprocess,numpy as np,glob,os
from transformers import Wav2Vec2ForCTC
torch.set_num_threads(2)
P=glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--facebook--wav2vec2-xlsr-53-espeak-cv-ft/snapshots/*'))[0]
m=Wav2Vec2ForCTC.from_pretrained(P).eval()
for p in sys.argv[1:]:
    o='../ph/'+p.replace('../','').replace('/voice/','_').replace('.mp3','.npy')
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p): continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32); x=(x-x.mean())/(x.std()+1e-7)
    with torch.inference_mode(): l=m(torch.tensor(x)[None]).logits[0].log_softmax(-1).numpy().astype(np.float16)
    np.save(o,l)
