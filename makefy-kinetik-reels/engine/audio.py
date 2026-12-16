"""python engine/audio.py <loyiha> -> music.wav + sfx.wav (48k mono): timing.js uzunligi + sfx.json hodisalari.
config.json "music": 1..4 — musiqa uslubi (akkordlar/temp)."""
import json, re, os, sys
import numpy as np
import wave

SR = 48000
H = os.path.abspath(sys.argv[1])
try: VN = int(json.load(open(os.path.join(H, 'config.json'), encoding='utf-8')).get('music', 2))
except Exception: VN = 2
DUR = json.loads(re.search(r'window\.TIMING=(.*);', open(os.path.join(H, 'timing.js'), encoding='utf-8').read()).group(1))['dur']
N = int(DUR * SR) + SR
rng = np.random.default_rng(7)


def env(n, a=.005, r=.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / r)


def tone(f, d, a=.005, r=.3, kind='sine'):
    n = int(d * SR); t = np.arange(n) / SR
    w = np.sin(2 * np.pi * f * t) if kind == 'sine' else (2 * (t * f % 1) - 1)
    return w * env(n, a, r)


# ---------------- music: warm lo-fi pop, 96 BPM, C - Am - F - G ----------------
STY = {
 1: (92, [[220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [261.6, 329.6, 392.0], [196.0, 246.9, 293.7]], [55.0, 43.7, 65.4, 49.0]),   # Am F C G
 2: (100, [[261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6]], [65.4, 49.0, 55.0, 43.7]), # C G Am F
 3: (104, [[293.7, 349.2, 440.0], [233.1, 293.7, 349.2], [261.6, 329.6, 392.0], [220.0, 277.2, 329.6]], [73.4, 58.3, 65.4, 55.0]), # Dm Bb C A
 4: (90, [[174.6, 220.0, 261.6], [261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [220.0, 261.6, 329.6]], [43.7, 65.4, 49.0, 55.0]),  # F C G Am
 5: (96, [[196.0, 246.9, 293.7], [164.8, 196.0, 246.9], [261.6, 329.6, 392.0], [293.7, 370.0, 440.0]], [49.0, 41.2, 65.4, 73.4]),  # G Em C D
}
bpm, chords, bass = STY.get(VN, STY[1]); beat = 60 / bpm
mus = np.zeros(N)
bar = 4 * beat
nb = int(DUR / bar) + 2
for b in range(nb):
    t0 = b * bar; ch = chords[b % 4]
    i0 = int(t0 * SR)
    # pad
    n = int(bar * SR); t = np.arange(n) / SR
    pad = sum(np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.003 * t) for f in ch) / 3
    pad *= np.minimum(1, t / .4) * np.minimum(1, (bar - t) / .4) * .10
    seg = mus[i0:i0 + n]; seg += pad[:len(seg)]
    # pluck arps on 8ths
    for k in range(8):
        f = ch[[0, 1, 2, 1, 0, 2, 1, 2][k]] * 2
        s = tone(f, .35, r=.12) * .07
        j = i0 + int(k * beat / 2 * SR); seg2 = mus[j:j + len(s)]; seg2 += s[:len(seg2)]
    # bass + kick on beats 1,3 ; snare-ish noise on 2,4 ; hats on 8ths
    for k in range(4):
        j = i0 + int(k * beat * SR)
        if k in (0, 2):
            n2 = int(.25 * SR); tt = np.arange(n2) / SR
            kick = np.sin(2 * np.pi * (50 + 90 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14) * .32
            s = mus[j:j + n2]; s += kick[:len(s)]
            bs = tone(bass[b % 4], beat * 1.8, a=.01, r=.9) * .22
            s = mus[j:j + len(bs)]; s += bs[:len(s)]
        else:
            n2 = int(.18 * SR); sn = rng.normal(0, 1, n2) * env(n2, .002, .05) * .10
            s = mus[j:j + n2]; s += sn[:len(s)]
        for hh in (0, .5):
            jh = j + int(hh * beat * SR); n3 = int(.05 * SR)
            h = np.diff(rng.normal(0, 1, n3 + 1)) * env(n3, .001, .015) * .035
            s = mus[jh:jh + n3]; s += h[:len(s)]
fade = np.ones(N); fi = int(1.5 * SR); fo = int(3 * SR)
fade[:fi] = np.linspace(0, 1, fi); end = int(DUR * SR); fade[end - fo:end] = np.linspace(1, 0, fo); fade[end:] = 0
mus *= fade

# ---------------- sfx ----------------
sfx = np.zeros(N)


def put(t, s, g=1.0):
    i = int(t * SR)
    if i < 0 or i >= N: return
    seg = sfx[i:i + len(s)]; seg += s[:len(seg)] * g


def whoosh():
    n = int(.55 * SR); x = rng.normal(0, 1, n)
    t = np.arange(n) / SR
    # sweep a simple one-pole lowpass cutoff
    y = np.zeros(n); a = 0
    cut = .02 + .5 * np.sin(np.pi * t / .55) ** 2
    for k in range(n):
        a += cut[k] * (x[k] - a); y[k] = a
    return y * np.sin(np.pi * t / .55) ** 2 * .5


W = whoosh()
KIT = {
    'whoosh': W * .8,
    'swipe': W[::2] * .6,
    'pop': (tone(880, .12, r=.04) + tone(1320, .12, r=.03) * .5) * .35,
    'tick': tone(1760, .08, r=.02) * .25,
    'key': np.concatenate([np.diff(rng.normal(0, 1, int(.03 * SR) + 1)) * env(int(.03 * SR), .001, .008) * .25 if k % 2 == 0 else np.zeros(int(.09 * SR)) for k in range(6)]),
    'ding': (tone(1318.5, .9, r=.35) + tone(1975.5, .9, r=.25) * .5) * .25,
    'cash': (tone(1568, .5, r=.15) + tone(2093, .5, r=.12)) * .22,
    'buzz': tone(110, .35, a=.01, r=.25, kind='saw') * .18,
}
n = int(.9 * SR); tt = np.arange(n) / SR
KIT['boom'] = (np.sin(2 * np.pi * (40 + 120 * np.exp(-tt * 18)) * tt) * np.exp(-tt * 5) * .6 + rng.normal(0, 1, n) * np.exp(-tt * 20) * .12)

# ---- namuna videolardan kesilgan effektlar (sfx_kit/) — bo'lsa sintez o'rniga ----
KD = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'sfx_kit')
SAMP = {'whoosh': (['whoosh1', 'whoosh2', 'whoosh3'], .55, -.08), 'swipe': (['swipe1'], .5, -.02), 'pop': (['pop2', 'pop1'], .6, 0),
        'tick': (['tick1'], .45, 0), 'ding': (['ding1'], .5, 0), 'boom': (['boom1'], .75, 0), 'buzz': (['buzz1'], .35, 0), 'key': (['key1'], .35, 0)}
def wav(n):
    with wave.open(os.path.join(KD, n + '.wav')) as wf: return np.frombuffer(wf.readframes(wf.getnframes()), np.int16) / 32768
USE = {}
if os.path.isdir(KD) and os.environ.get('SYNTH') != '1':
    for k, (ns, g, off) in SAMP.items(): USE[k] = ([wav(n) * g for n in ns], off)
cnt = {}
ev = json.load(open(os.path.join(H, 'sfx.json')))
for t, k, v in ev:
    if k in USE:
        vs, off = USE[k]; i = cnt.get(k, 0); cnt[k] = i + 1
        put(t + off, vs[i % len(vs)], v)
    elif k in KIT: put(t, KIT[k], v)

for name, x in (('music', mus), ('sfx', sfx)):
    x = x / max(1e-9, np.abs(x).max()) * .8
    with wave.open(os.path.join(H, name + '.wav'), 'wb') as wf: wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((x * 32767).astype(np.int16).tobytes())
print('ok', DUR, len(ev), 'events')
