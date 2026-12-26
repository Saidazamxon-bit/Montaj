# Ovozni jimlik bo'yicha bo'laklarga ajratib, har bo'lakni whisper bilan o'qiydi.
# python tools/asr/asr.py projects/X/voice.mp3 0.25 /tmp/x.json
import numpy as np, subprocess, sys, json, os; sys.path.insert(0, os.path.dirname(__file__)); from _model import model
F=sys.argv[1]; gapmin=float(sys.argv[2])
r=model()
raw=subprocess.run(['ffmpeg','-v','error','-i',F,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
X=np.frombuffer(raw,np.int16).astype(np.float32)/32768
E=20*np.log10(np.sqrt(np.convolve(X**2,np.ones(320)/320,'same'))[::160]+1e-9)
q=E<np.percentile(E,95)-32; ch=[];i=0
while i<len(q):
    if not q[i]:
        j=i
        while j<len(q) and not q[j]: j+=1
        ch.append([i/100,j/100]); i=j
    else: i+=1
m=[ch[0]]
for a,b in ch[1:]:
    if a-m[-1][1]<gapmin: m[-1][1]=b
    else: m.append([a,b])
out=[]
for a,b in m:
    if b-a<.06: continue
    s=r.create_stream(); s.accept_waveform(16000,X[max(0,int((a-.05)*16000)):int((b+.05)*16000)]); r.decode_stream(s)
    t=s.result.text.strip(); out.append({'a':a,'b':b,'t':t}); print(f'{a:7.2f} {b:7.2f} | {t}',flush=True)
json.dump(out,open(sys.argv[3],'w'),ensure_ascii=False)
