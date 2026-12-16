"""python tools/new.py <nom>  -> projects/<nom>/ (config.json, script.md, scenes.js shablon)
Keyin: voice.mp3 ni shu papkaga qo'ying -> python tools/ovoz.py projects/<nom>"""
import os, sys, json
sys.stdout.reconfigure(encoding='utf-8')
n = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'projects', n)
os.makedirs(D, exist_ok=True)
w = lambda f, s: (not os.path.exists(os.path.join(D, f))) and open(os.path.join(D, f), 'w', encoding='utf-8').write(s)
w('config.json', json.dumps({'name': n, 'voice': 'voice.mp3', 'script': 'script.md', 'pause': .16, 'extra_pause': {}, 'tail': 3.6, 'music': 2, 'asr_model': 'medium'}, indent=2, ensure_ascii=False))
w('script.md', "1. Birinchi gap.\n2. Ikkinchi gap.\n3. Boshlash bepul.\n")
w('scenes.js', """// ===== %s =====
// Qatorlar: L1, L2 ... (script.md raqamlari). PS('L2') boshi, PE('L2') oxiri, A('L2', 'so\\'z') so'z boshi.
urgu(['bepul']);                     // katta bo'lib chiqadigan so'zlar
bgAt(0, 'light');
textY(0, 560);                       // matn qayerda turadi (y, piksel)
obj('3d_telegram.png', 520, PS('L1'), PE('L1') + .1, CX, 1250, { color: true });

bgAt(PS('L2') - .3, 'dark', 'blob'); trSfx(PS('L2') - .3, 'blob');
textY(PS('L2') - .1, 960);

bgAt(PS('L3') - .3, 'green', 'wipe'); trSfx(PS('L3') - .3, 'wipe');
textY(PS('L3') - .1, 960);

endCard(PE('L3') + .35);
""" % n)
print('yaratildi:', os.path.normpath(D))
