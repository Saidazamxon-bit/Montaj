# Qo'llanma — Makefy kinetik Reels to'plami

Bu to'plam bilan shu uslubdagi Reels'ni (so'zlar ovoz bilan chiqadi, 3D obyektlar, chat/hisob kartalari) bir necha buyruqda yasaysiz.
Eng oson yo'l — **Claude Code** ga shu papkani ochib, `PROMPTLAR.md` dagi promptni berish. Claude hammasini o'zi qiladi (`SKILL.md` ni o'qib).

## 1. O'rnatish (bir marta)
Kerak bo'ladi:
| Dastur | Tekshirish | Qayerdan |
|---|---|---|
| Node.js 18+ | `node -v` | nodejs.org |
| Python 3.10+ | `python --version` | python.org |
| ffmpeg | `ffmpeg -version` | `winget install ffmpeg` |
| Google Chrome yoki Edge | — | odatda bor |
| Git Bash (Windows) | `bash --version` | git-scm.com |

To'plam papkasida:
```powershell
npm install
```
```powershell
pip install numpy pillow faster-whisper
```
Birinchi ovoz tahlilida faster-whisper modelni (~1.5 GB, `medium`) bir marta yuklab oladi. Internet kerak (shriftlar Google Fonts'dan keladi).

## 2. Yangi video — 6 qadam
**1) Ssenariy.** Claude'ga `PROMPTLAR.md` → "Ssenariy" promptini bering. Natija — raqamlangan qisqa qatorlar.

**2) Ovoz.** ElevenLabs'ga **faqat qatorlarni** qo'ying (sarlavha qo'ymang — uni ham o'qiydi). Qator raqamlari o'qilsa ham muammo emas, avtomatik kesiladi. Ovoz: Akmal – Reels & Shorts. MP3 yuklab oling.

**3) Loyiha:**
```powershell
python tools/new.py mening_videom
```
`projects/mening_videom/` ichiga: ovozni `voice.mp3` nomi bilan qo'ying, ssenariyni `script.md` ga yozing.

**4) Ovozni kesish va vaqtlash:**
```powershell
python tools/ovoz.py projects/mening_videom
```
Har qatorning vaqti chiqadi. Qatorlar tartibini o'zgartirish yoki tashlab yuborish — `config.json` dagi `order`, `skip`; qator orasidagi pauza — `extra_pause`.

**5) Sahnalar.** `projects/mening_videom/scenes.js` — qaysi qatorda qaysi fon, obyekt, karta chiqishi. Buni Claude yozadi (`PROMPTLAR.md` → "Montaj"). Ko'rib chiqish:
```powershell
python tools/sheet.py projects/mening_videom 1 4 8 12 16 20
```
`projects/mening_videom/prev/sheet.jpg` — tanlangan soniyalardagi kadrlar.

**6) Render** (Git Bash'da):
```bash
bash engine/make.sh projects/mening_videom 3
```
Natija: `projects/mening_videom/out/<nom>.mp4` va `<nom>_musiqasiz.mp4`. 90 soniyalik video ~5–8 daqiqada tayyor bo'ladi. Xato bo'lsa — buyruqni qayta ishga tushiring, tayyor bo'laklar saqlanib qoladi.

## 3. Misolni sinab ko'rish
`examples/kino_bot/` — "Kino Telegram bot oyiga qancha topadi?" (90 s, to'liq tayyor):
```bash
bash engine/make.sh examples/kino_bot 3
```

## 4. Sozlamalar (`config.json`)
| Kalit | Ma'nosi |
|---|---|
| `name` | chiqadigan fayl nomi |
| `voice`, `script` | ovoz va ssenariy fayli |
| `order` / `skip` | qatorlar tartibi / tashlanadigan qatorlar |
| `pause`, `extra_pause` | qatorlar orasidagi jimlik |
| `tail` | oxirgi kartaga qoldiriladigan vaqt |
| `music` | fon musiqasi uslubi 1–4 |
| `asr_model` | `medium` (aniq) yoki `small` (tez) |
| `numbers_spoken` | ovozda qator raqamlari o'qilganmi (avtomatik aniqlanadi) |

## 5. Papka tuzilishi
```
engine/    core.js (animatsiya yadrosi) · lib.js (hamma elementlar) · base.html (dizayn, shriftlar)
           render.js (Chrome orqali kadrlar) · audio.py (musiqa + effektlar) · make.sh (to'liq render)
tools/     new.py (yangi loyiha) · ovoz.py (ovozni kesish/vaqtlash) · sheet.py (preview varag'i)
assets/    img (3D obyektlar, maketlar, sayt ekranlari) · emoji (iOS) · poza (maskotlar) · sfx_kit (ovoz effektlari)
examples/  kino_bot — to'liq misol
projects/  sizning videolaringiz
```

## 6. Qoidalar
- Makefy narxi hech qachon aytilmaydi — faqat **"Boshlash bepul"**.
- "bot" emas — **"Telegram bot"**.
- Oddiy tilda, misol bilan tushuntiring.
- Oxirida: makefy.uz + @makefybot.

## 7. Muammolar
| Xabar | Yechim |
|---|---|
| `puppeteer-core topilmadi` | to'plam papkasida `npm install` |
| `Chrome/Edge topilmadi` | `$env:CHROME="C:\...\chrome.exe"` |
| `FONTS FAILED` | internetni tekshiring |
| `!! qator topilmadi: 12` | ovozda shu qator yo'q yoki juda boshqacha o'qilgan — script.md ni ovozga moslang |
| `BO'LAKLAR XATO` | `make.sh` ni qayta ishga tushiring |
| video ovozdan oldinroq/kechroq | `tools/ovoz.py` ni qayta ishga tushirib, `prev` ni qayta ko'ring |
