# Kesilgan voice.wav dagi har qatorni whisper bilan o'qib chiqadi (raqam qolmaganini tekshirish).
# python tools/asr/tekshir.py projects/X
import numpy as np, subprocess, json, sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _model import model
r=model()
P=sys.argv[1]
raw=subprocess.run(['ffmpeg','-v','error','-i',P+'/voice.wav','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
X=np.frombuffer(raw,np.int16).astype(np.float32)/32768
for p in json.load(open(P+'/timing.json'))['parts']:
    s=r.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(4000,np.float32),X[int(p['start']*16000):int(p['end']*16000)],np.zeros(4000,np.float32)])); r.decode_stream(s)
    print(f"{p['name']:>4} | {s.result.text}",flush=True)
