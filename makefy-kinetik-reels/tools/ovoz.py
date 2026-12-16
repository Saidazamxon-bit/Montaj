"""python tools/ovoz.py <loyiha>  ->  <loyiha>/voice.wav + timing.js + timing.json

config.json:
  voice        ovoz fayli (mp3/wav), masalan "voice.mp3"
  script       ssenariy: "N. matn" qatorlari (sarlavhalar e'tiborsiz)
  order        (ixtiyoriy) qatorlar tartibi, masalan [1,2,3,30,4]; yo'q bo'lsa hammasi ketma-ket
  skip         (ixtiyoriy) tashlab yuboriladigan qator raqamlari
  pause        qatorlar orasidagi jimlik (s), standart 0.16
  extra_pause  {"3": 0.3} — shu qatordan keyin qo'shimcha pauza
  tail         oxiridagi yakuniy karta uchun vaqt (s), standart 3.6
  asr_model    faster-whisper modeli: "medium" (aniq, sekin) | "small" (tez)

Ishlash tartibi: faster-whisper so'z vaqtlari -> ssenariy so'zlari bilan NW moslash -> har qator chegarasi
energiya bo'yicha jimlikka yopishtiriladi. Ovozda qator raqamlari ("bir", "o'n beshinchi"...) o'qilgan bo'lsa ham
ular hech qaysi qatorga tegishli emas, shuning uchun kesilib qoladi. Natija: faqat kerakli gaplar, toza pauzalar bilan.
"""
import json, os, re, sys, subprocess, difflib
import numpy as np
sys.stdout.reconfigure(encoding='utf-8')
D = os.path.abspath(sys.argv[1]); C = json.load(open(os.path.join(D, 'config.json'), encoding='utf-8'))
F = os.path.join(D, C.get('voice', 'voice.mp3'))
md = open(os.path.join(D, C.get('script', 'script.md')), encoding='utf-8').read()
LINES = {int(n): t.strip() for n, t in re.findall(r'^\s*(\d+)[.)]\s+(.+)$', md, re.M)}
assert LINES, 'script.md da "1. matn" ko\'rinishidagi qator topilmadi'
nz = lambda s: re.sub(r"[^a-z0-9]", '', s.lower().replace('ʻ', "'").replace('’', "'").replace("o'", 'o').replace("g'", 'g'))

# ---------- 1) ASR (bir marta, keshlanadi) ----------
AJ = os.path.splitext(F)[0] + '_asr.json'
if not os.path.exists(AJ) or os.path.getmtime(AJ) < os.path.getmtime(F):
    from faster_whisper import WhisperModel
    print('ASR...', C.get('asr_model', 'medium'), flush=True)
    m = WhisperModel(C.get('asr_model', 'medium'), device='cpu', compute_type='int8')
    segs, _ = m.transcribe(F, language=C.get('lang', 'uz'), word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    W = []
    for s in segs:
        print(f'  {s.start:6.2f} {s.text}', flush=True)
        W += [{'w': x.word.strip(), 's': round(x.start, 3), 'e': round(x.end, 3)} for x in s.words]
    json.dump({'words': W}, open(AJ, 'w', encoding='utf-8'), ensure_ascii=False)
W = json.load(open(AJ, encoding='utf-8'))['words']

# ---------- 2) audio energiyasi (10 ms) ----------
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', F, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
X = np.frombuffer(raw, np.int16).astype(np.float32) / 32768; FL = len(X) / 16000
E = 20 * np.log10(np.sqrt(np.convolve(X ** 2, np.ones(320) / 320, 'same'))[::160] + 1e-9)
QUIET = np.percentile(E, 95) - 32
quiet = lambda t: (lambda i: i < 0 or i >= len(E) or E[i] < QUIET)(int(t * 100))

# ---------- 3) ssenariy <-> ASR moslash (Needleman-Wunsch, noaniq so'z o'xshashligi) ----------
def nw(a, b):
    n, m = len(a), len(b); G = -.4
    S = np.zeros((n + 1, m + 1)); S[:, 0] = np.arange(n + 1) * G; S[0, :] = np.arange(m + 1) * G
    bt = np.zeros((n + 1, m + 1), np.int8); sm = {}
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            k2 = (a[i - 1], b[j - 1])
            if k2 not in sm: sm[k2] = difflib.SequenceMatcher(None, *k2).ratio() * 2 - .75
            d, u, l = S[i - 1, j - 1] + sm[k2], S[i - 1, j] + G, S[i, j - 1] + G
            if d >= u and d >= l: S[i, j] = d; bt[i, j] = 0
            elif u >= l: S[i, j] = u; bt[i, j] = 1
            else: S[i, j] = l; bt[i, j] = 2
    i, j, mp = n, m, [None] * n
    while i > 0 and j > 0:
        if bt[i, j] == 0: mp[i - 1] = j - 1; i -= 1; j -= 1
        elif bt[i, j] == 1: i -= 1
        else: j -= 1
    return mp
names = sorted(LINES)
sw, own = [], []
for k in names:
    sw.append(str(k)); own.append(None)                      # aytilgan qator raqami — hech kimga tegishli emas
    for w in LINES[k].split():
        if nz(w): sw.append(nz(w)); own.append((k, w))
mp = nw(sw, [nz(w['w']) for w in W])

# nutq bo'laklari (>=0.15 s jimlik bilan ajralgan)
q = E < QUIET; CHK = []; i = 0
while i < len(q):
    if not q[i]:
        j = i
        while j < len(q) and (not q[j] or (j + 15 < len(q) and not q[j:j + 15].all())): j += 1
        CHK.append((i / 100, j / 100)); i = j
    else: i += 1
digits = sum(1 for w in W if re.match(r'^\d+[.,]?$', w['w']) or nz(w['w']) in ('inchi', 'nchi'))
NUMS = C.get('numbers_spoken', digits >= len(LINES) * .4)
if NUMS: print('ovozda qator raqamlari o\'qilgan — kesib tashlanadi')
SEG = {}; prev_end = 0.0
for k in names:
    idx = [i for i, o in enumerate(own) if o and o[0] == k]
    hit = [mp[i] for i in idx if mp[i] is not None]
    if not hit: print('!! qator topilmadi:', k, LINES[k]); continue
    s0, s1 = W[min(hit)]['s'], W[max(hit)]['e']
    # chegarani eng yaqin jimlikka surish (raqam yopishib qolgan bo'lsa ham kesadi)
    if quiet(s0): a0 = next((s0 + d / 100 for d in range(0, 60) if not quiet(s0 + d / 100)), s0) - .06
    else: a0 = next((s0 - d / 100 for d in range(0, 30) if quiet(s0 - d / 100)), s0 - .03) - .03
    if quiet(s1): a1 = next((s1 - d / 100 for d in range(0, 60) if not quiet(s1 - d / 100)), s1) + .12
    else: a1 = next((s1 + d / 100 for d in range(0, 35) if quiet(s1 + d / 100)), s1 + .05) + .08
    if NUMS:  # oldingi qatordan keyingi 1-bo'lak = aytilgan raqam, matn 2-bo'lakdan boshlanadi
        cs = [c for c in CHK if c[0] >= prev_end - .02 and c[0] < s1 - .3]
        if len(cs) >= 2 and cs[0][1] - cs[0][0] < 1.3: a0 = cs[1][0] - .06
        nxt = [c for c in CHK if c[0] > s1 - .05]
    # qo'shni so'zga (masalan yopishib aytilgan qator raqamiga) kirib ketmasin
    if min(hit) > 0: a0 = max(a0, W[min(hit) - 1]['e'])
    if max(hit) + 1 < len(W): a1 = min(a1, W[max(hit) + 1]['s'])
    a0 = max(0, a0); a1 = min(FL, a1); prev_end = a1 - .1
    # so'z vaqtlari: mos kelganlari ASR dan, qolganlari oraliqda taqsimlanadi
    ws = [o[1] for o in own if o and o[0] == k and o[1] not in ('—', '–')]
    ii = [i for i in idx if own[i][1] not in ('—', '–')]
    ts = [(W[mp[i]]['s'], W[mp[i]]['e']) if mp[i] is not None else None for i in ii]
    for j in range(len(ts)):
        if ts[j] is None:
            pv = next((ts[q][1] for q in range(j - 1, -1, -1) if ts[q]), a0); nx = next((ts[q][0] for q in range(j + 1, len(ts)) if ts[q]), a1)
            run = 1
            while j + run < len(ts) and ts[j + run] is None: run += 1
            st = (nx - pv) / run; ts[j] = (pv, pv + st)
    SEG[k] = (a0, a1, [{'w': w.strip('…'), 's': s, 'e': e} for w, (s, e) in zip(ws, ts)])

# ---------- 4) yig'ish ----------
order = C.get('order') or [k for k in names if k not in set(C.get('skip', []))]
P0, XP, TAIL = C.get('pause', .16), {int(k): v for k, v in C.get('extra_pause', {}).items()}, C.get('tail', 3.6)
t = .3; parts = []; segs = []
for i, n in enumerate(order):
    if n not in SEG: continue
    a0, a1, toks = SEG[n]; d = a1 - a0
    parts.append({'name': f'L{n}', 'start': round(t, 3), 'end': round(t + d, 3),
                  'toks': [{'w': x['w'], 's': round(t + min(d, max(0, x['s'] - a0)), 3), 'e': round(t + min(d, max(0, x['e'] - a0)), 3)} for x in toks]})
    segs.append((a0, a1, t)); t += d + (P0 + XP.get(n, 0) if i + 1 < len(order) else 0)
DUR = round(t + TAIL, 3)
J = {'parts': parts, 'dur': DUR}
json.dump(J, open(os.path.join(D, 'timing.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
open(os.path.join(D, 'timing.js'), 'w', encoding='utf-8').write('window.TIMING=' + json.dumps(J, ensure_ascii=False) + ';')
inp = []; flt = ''
for k, (a0, a1, at) in enumerate(segs):
    inp += ['-i', F]; d = a1 - a0
    flt += f'[{k}:a]atrim={a0:.3f}:{a1:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={max(0, d - .05):.3f}:d=0.05,adelay={int(at * 1000)}|{int(at * 1000)}[a{k}];'
flt += ''.join(f'[a{k}]' for k in range(len(segs))) + f'amix=inputs={len(segs)}:normalize=0,alimiter=limit=0.95:level=0,apad,atrim=0:{DUR:.3f},aresample=48000[o]'
subprocess.check_call(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', flt, '-map', '[o]', '-ac', '1', os.path.join(D, 'voice.wav')])
for p in parts: print(f"{p['name']:>4} {p['start']:6.2f}-{p['end']:6.2f}  {' '.join(x['w'] for x in p['toks'])}")
print('DUR', DUR)
if os.environ.get('DEBUG'): [print(k, round(v[0], 2), round(v[1], 2)) for k, v in SEG.items()]
