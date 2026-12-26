# python tools/asr/chegara.py projects/X  — qo'lda tekshirilgan chegaralar (whisper medium + energiya chuqurliklari) -> voice_asr.json
import numpy as np, subprocess, re, json, sys
P=sys.argv[1]; F=P+'/voice.mp3'
LINES={int(n):t.strip() for n,t in re.findall(r'^\s*(\d+)[.)]\s+(.+)$',open(P+'/script.md',encoding='utf-8').read(),re.M)}
# projects/X/chegaralar.json: {"1": [[raqam_bosh, raqam_oxir], [matn_bosh, matn_oxir]], ...} (soniyada)
B={int(k):v for k,v in json.load(open(P+'/chegaralar.json')).items()}
raw=subprocess.run(['ffmpeg','-v','error','-i',F,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
X=np.frombuffer(raw,np.int16).astype(np.float32)/32768
E=20*np.log10(np.sqrt(np.convolve(X**2,np.ones(320)/320,'same'))[::160]+1e-9); Q=np.percentile(E,95)-32
L=lambda s:len(re.sub(r"[^a-zA-Z']",'',s))
W=[]
for k in sorted(LINES):
    (na,nb),(a,b)=B[k]; W.append({'w':f'{k}.','s':na,'e':nb})
    v=E[int(a*100):int(b*100)]>=Q; tv=[a+i/100 for i in range(len(v)) if v[i]]  # ovozli 10ms kadrlar
    ws=[w for w in LINES[k].split() if L(w)]; tot=sum(max(1,L(w)) for w in ws); acc=0
    at=lambda f: tv[min(len(tv)-1,int(f*len(tv)))]
    for w in ws:
        n=max(1,L(w)); s=at(acc/tot); acc+=n; e=at(acc/tot-1e-6)+.01
        W.append({'w':w,'s':round(s,3),'e':round(e,3)})
json.dump({'words':W},open(P+'/voice_asr.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(W),'words')
