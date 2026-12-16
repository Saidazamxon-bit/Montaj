"""python tools/sheet.py <loyiha> 1.5 4 8 ...  -> kadrlarni render qilib bitta varaqqa (<loyiha>/prev/sheet.jpg) yig'adi"""
import os, sys, subprocess
from PIL import Image, ImageDraw
D = sys.argv[1]; ts = sys.argv[2:]
subprocess.check_call(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'engine', 'render.js'), D, 'preview', *ts])
cols = min(10, len(ts)); rows = (len(ts) + cols - 1) // cols; W, H = 216, 384
S = Image.new('RGB', (cols * W, rows * (H + 24)), 'white'); d = ImageDraw.Draw(S)
for i, t in enumerate(ts):
    x, y = (i % cols) * W, (i // cols) * (H + 24)
    S.paste(Image.open(os.path.join(D, 'prev', t + '.jpg')).resize((W, H)), (x, y)); d.text((x + 6, y + H + 4), t + ' s', fill=(0, 0, 0))
S.save(os.path.join(D, 'prev', 'sheet.jpg'), quality=88); print(os.path.join(D, 'prev', 'sheet.jpg'))
