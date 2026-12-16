---
name: makefy-kinetik-reels
description: Makefy (makefy.uz, no-code Telegram bot builder) uchun vertikal 9:16 Reels/Shorts montaj qilish — kinetik tipografiya uslubida (so'zlar ovoz bilan birga chiqadi, oq-qora 3D obyektlar, blob/diagonal/whip o'tishlar, Figma-uslub tanlash ramkalari, chat/hisob/afisha tushuntirish kartalari). Foydalanuvchi "reels", "shorts", "video montaj", "shu uslubda video", "ovozni kesib video qil" desa yoki ElevenLabs ovoz fayli yuborsa ishlating. Ssenariy yozish, ovozni avtomatik kesish/vaqtlash, sahnalarni yozish, preview, render — hammasi shu yerda.
---

# Makefy kinetik Reels — skill

Natija: 1080×1920, 30 fps MP4 — musiqali va `_musiqasiz` ikki nusxa, −14 LUFS.
Dvijok: HTML/CSS/JS kadrlar → puppeteer (Chrome) → ffmpeg. Ovoz: ElevenLabs (bitta diktor), faster-whisper bilan vaqtlanadi.

## Uy qoidalari (har doim)
1. **Narx yo'q.** Makefy tarifi, narxi, "pullik" so'zi Makefy haqida hech qachon aytilmaydi va ekranda ko'rinmaydi. Faqat **"Boshlash bepul"**. Bot egasining daromadi (homiy obuna, pullik kino, reklama) haqida gapirish mumkin.
2. **"Telegram bot"** deyiladi — yalang'och "bot" emas (bot ichidagi "bot aytadi" kabi tabiiy joylar bundan mustasno).
3. **Oddiy tilda tushuntirish:** misol bilan ("Tasavvur qiling, sizda kino Telegram bot bor"), har bir tushuncha uchun alohida vizual (chat, tugma, strelka, hisob).
4. **iOS emojilar** — faqat `assets/emoji/<kod>.png` (`EM('1f4b0', 60)`), tizim emojisi emas.
5. Oxirida doim: makefy.uz + @makefybot + "Boshlash bepul" (`endCard`).
6. Mualliflik huquqi haqida ma'ruza o'qimang; foydalanuvchi yuborgan namunalar faqat uslub uchun.

## Ish tartibi
1. **Ssenariy** (`script.md`): faqat raqamlangan qisqa qatorlar, har biri 1 fikr, 3–12 so'z. Sarlavha/izoh yozmang — ElevenLabs ularni ham o'qib yuboradi. Qator raqamlari o'qilsa ham `tools/ovoz.py` ularni o'zi kesadi. Shablon: `PROMPTLAR.md` → "Ssenariy".
2. **Loyiha:** `python tools/new.py <nom>` → `projects/<nom>/`. Ovozni `voice.mp3` qilib shu papkaga qo'ying, `script.md` ni to'ldiring.
3. **Ovoz + vaqt:** `python tools/ovoz.py projects/<nom>` → `voice.wav`, `timing.js/json`. Chiqishdagi qator vaqtlarini ko'zdan kechiring; bo'sh qolgan qator ("!! qator topilmadi") bo'lsa ssenariy matnini ovozga moslang. Tartibni o'zgartirish/qator tashlash: `config.json` → `order`, `skip`; pauza: `extra_pause`.
4. **Sahnalar** (`scenes.js`): pastdagi "Sahna grammatikasi" bo'yicha. Misol: `examples/kino_bot/scenes.js` (to'liq 90 s Reels).
5. **Preview:** `python tools/sheet.py projects/<nom> 1 4 8 12 ...` → `prev/sheet.jpg` ni o'qib ko'ring. Har sahnadan kamida 1 kadr. Tekshiring: matn obyekt ustiga tushmaganmi, kartalar ekrandan chiqmaganmi, raqamlar to'g'ri, konsolda `NOWORD`/`NOPART`/`BADIMG` yo'qmi.
6. **Render:** `bash engine/make.sh projects/<nom> 3` → `projects/<nom>/out/<name>.mp4` + `_musiqasiz.mp4`. Xato bo'lak bo'lsa shu buyruqni qayta ishga tushiring (tayyor bo'laklar saqlanadi). Boshqa og'ir jarayon (whisper) bilan parallel yurgizmang — sahifa timeout bo'ladi.
7. **Tekshiruv:** `ffprobe` (1080×1920, uzunlik), 1/3 fps kontakt varag'i, ovoz balandligi. So'ng foydalanuvchiga ikkala faylni yuboring.

## Sahna grammatikasi (namunalardan olingan uslub)
- **Fon 3 xil, almashib turadi:** `light` (och kulrang + to'r), `dark` (qora), `green` (Makefy yashili). Har 1–2 qatorda fon yoki kompozitsiya o'zgarsin.
- **O'tishlar:** `blob` (gul shaklidagi dog' aylanib yopadi — katta bo'lim almashganda), `wipe` (diagonal panel — ro'yxat/bosqich), `whip` (xiralashgan tez siljish — bir mavzu ichida), `cut`. Har o'tishga `trSfx(t, kind)`. O'tish qator boshidan 0.1–0.35 s oldin.
- **Matn = nutq.** So'zlar aytilgan zahoti chiqadi (avtomatik). Har guruh: kichik so'zlar + **bitta katta urg'u so'z** + yashil kursiv davomi. Urg'u so'zlar: `urgu([...])` — raqamlar, kalit tushunchalar, "bepul", "telegram". Joylashuv: `textY(t, y)` — obyekt tepada bo'lsa matn pastda (1300–1560), aksincha tepada (330–560), yolg'iz bo'lsa markazda (960).
- **Bitta asosiy obyekt:** oq-qora 3D PNG + shtrixli aylana (`obj`). Rangli bo'lishi kerak bo'lsa (Telegram logosi) `{color:true}`. Kirish yo'nalishini har safar o'zgartiring (`from`).
- **Tushuntirish = vizual dalil:** jarayon → `chat`; tanlov/ro'yxat → `selBox` ketma-ket; pul oqimi → `selBox` + `arrowV` + `flow`; pullik kontent → afisha (misoldagi `.poster`); reklama/tarqatish → karnay + odamlar halqasi; hisob-kitob → `bill` (qatorlar ovoz bilan birga qo'shiladi, "Jami" sanaladi); katta summa → `rain`/`coins`.
- **Kamera:** har qator boshida yengil "punch" + sekin suzish — lib.js da avtomatik.
- **Temp:** 60–90 s, 25–35 qator. Hech bir kadr 2.5 s dan ortiq "jim" turmasin — yangi element, fon yoki harakat qo'shing.

## Vaqt API
`PS('L5')` qator boshi · `PE('L5')` qator oxiri · `A('L5', "so'z")` so'z boshi (prefiks bo'yicha, apostrof farqsiz) · `AE(...)` so'z oxiri · `DUR` umumiy uzunlik · `CX` = 540 (markaz).
Qator nomi = `L` + script.md dagi raqam.

## Elementlar
To'liq ro'yxat, parametrlar va misollar: **ELEMENTLAR.md**. Rasmlar: `assets/img/` (katalog: `assets/katalog_img.jpg`), emojilar: `assets/emoji/` (katalog: `assets/katalog_emoji.jpg`), ovoz effektlari: `pop, tick, ding, cash, whoosh, swipe, boom, buzz, key`.

## Xatolar
- `NOWORD L5 xyz` — so'z qatorda yo'q (A() ga qatordagi so'zning boshini bering).
- `NOPART L40` — bunday qator yo'q (skip/order yoki script.md ni tekshiring).
- `FONTS FAILED` — internet yo'q (Google Fonts). Ulanib qayta urinib ko'ring.
- `puppeteer-core topilmadi` — to'plam papkasida `npm install`.
- `Chrome/Edge topilmadi` — `CHROME` muhit o'zgaruvchisiga brauzer yo'lini yozing.
