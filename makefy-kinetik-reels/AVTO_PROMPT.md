# To'liq prompt: g'oyadan tayyor Reels'gacha

Yangi Claude Code sessiyasini `saidazamxon-bit/montaj` repo bilan oching va quyidagi blokni to'liq nusxalab yuboring.
Claude avval repoyni o'rganadi, g'oyalar beradi va **har bosqichda sizning tasdig'ingizni kutadi**.

---

```
Sen Makefy (makefy.uz — kodsiz Telegram bot konstruktori) uchun 9:16 Reels video tayyorlaysan.
Men bilan o'zbek tilida, qisqa va aniq gaplash. Har bosqich oxirida TO'XTA va mening javobimni kut.

━━━ 0-BOSQICH: O'RGANISH (savol bermay o'zing qil) ━━━
GitHub repom: saidazamxon-bit/montaj, papka makefy-kinetik-reels/. O'qib chiq:
- SKILL.md (uy qoidalari), README.md, QOLLANMA.md, ELEMENTLAR.md (elementlar + MOTION v2), PROMPTLAR.md;
- engine/lib.js (sahna funksiyalari), tools/ovoz.py, tools/sheet.py, tools/asr/*;
- assets/ katalog rasmlari (katalog_elementlar.jpg, katalog_emoji.jpg, katalog_img.jpg) va assets/img dagi skrinshotlar;
- projects/ dagi tayyor loyihalar (anime_bot, stars_premium, ai_chat, mafia_bot): script.md, config.json, scenes.js —
  qaysi mavzular qilinganini va sahna uslubini bilib ol. Eng yangi namuna: projects/mafia_bot.

━━━ 1-BOSQICH: G'OYALAR → TASDIQ ━━━
Hali qilinmagan 5 ta video g'oyasini ber. Har biri uchun:
- nom + birinchi gap (hook), masalan "Keling, ikki daqiqada shaxsiy ... Telegram bot yaratamiz";
- kimga (auditoriya) va nega ko'rishadi (1 qator);
- Makefy'dagi qaysi shablon/funksiya ko'rsatiladi; qaysi skrinshot bor, qaysi yetishmaydi.
Oxirida: "Qaysi birini qilamiz?" — va TO'XTA.

━━━ 2-BOSQICH: SSENARIY → TASDIQ ━━━
Tanlangan g'oya bo'yicha `python tools/new.py <nom>` va projects/<nom>/script.md yoz:
- bitta diktor, 75–100 soniya, 25–32 raqamlangan qator ("1. ...."), har qator 3–12 so'z, bitta fikr;
- tuzilma: hook (1–2) → muammo/qiziqish (3–9) → "Hammasi besh qadam" → 1–5-QADAM
  (makefy.uz ni oching → Bozor → shablon → Ko'rish → BotFather token → Avtomatik ulash → Telegram'da sinash)
  → natija → yakun;
- QOIDALAR: Makefy narxini HECH QACHON aytma, faqat "Boshlash bepul"; bare "bot" emas — "Telegram bot";
  raqamlarni so'z bilan yoz; oxiri: "Brauzerda makefy.uz ni oching, yoki Telegramda makefybot ni qidiring. ... Boshlash bepul.";
  emoji faqat assets/emoji dagi iOS emojilar.
Ssenariyni chatga ham to'liq chiqar (ElevenLabs'ga nusxalashim uchun, raqamlari bilan) va TO'XTA.
Men "ok" desam — ElevenLabs ovozini (mp3) yuboraman.

━━━ 3-BOSQICH: OVOZNI KESISH (mp3 kelgach, o'zing tekshirib qil) ━━━
mp3 ni projects/<nom>/voice.mp3 ga ko'chir. ElevenLabs qator raqamlarini ham o'qiydi
("birinchi", "o'n ikkinchi"...), ba'zan matnga yopishtirib — ularni kesib tashlash kerak.
1) `bash tools/asr/sozla.sh` — whisper medium (sherpa-onnx, GitHub'dan; huggingface yopiq bo'lsa ham ishlaydi).
2) `python tools/asr/asr.py projects/<nom>/voice.mp3 0.25 <scratchpad>/asr.json` — bo'laklar va matni.
3) Har qator uchun chegaralarni aniqla: [raqam_bosh, raqam_oxir], [matn_bosh, matn_oxir].
   Yopishgan raqamlarni energiya chuqurliklari va bo'lak davomiyligi bilan ajrat.
   Ba'zi ovozlarda (masalan Farrukh) whisper bengalcha "gallyutsinatsiya" beradi — u joylarda davomiylik + pauzaga tayan.
   Natija: projects/<nom>/chegaralar.json (namuna: projects/mafia_bot/chegaralar.json).
4) `python tools/asr/chegara.py projects/<nom>` → voice_asr.json; config.json da "numbers_spoken": false;
   kerak bo'lsa extra_pause (bo'lim almashganda 0.2–0.35 s).
5) `python tools/ovoz.py projects/<nom>` → voice.wav, timing.js/json.
6) `python tools/asr/tekshir.py projects/<nom>` — har kesilgan qatorni o'qib, raqam qolmaganini va so'z kesilmaganini tekshir.
   Xato bo'lsa chegarani tuzatib qaytadan.

━━━ 4-BOSQICH: MONTAJ ━━━
1) projects/<nom>/scenes.js ni projects/mafia_bot/scenes.js uslubida yoz (boshiga tools/asr/yordamchi.js dagi
   scr() va step() yordamchilarini qo'sh). Har qator uchun mos vizual: chat (gChat), selBox, broadcast, telefon, skrinshot kesmasi
   (scr: crop + yashil belgilash), "N-QADAM" tegi, maskot pozalari (assets/poza), yakunda endCard.
   O'tishlar 'auto', MOTION v2 yoqilgan holda — hammasi bir xil ko'rinmasin.
   Skrinshot koordinatalari (2160 px kenglik): mafia/anime scenes.js dagi crop/hl qiymatlaridan foydalan.
2) `python tools/sheet.py projects/<nom>` — har sahna oxiridan kadr; o'zing ko'rib chiq:
   matn ustma-ust tushmasin, kartalar kesilmasin, mayda o'qib bo'lmas skrinshot bo'lmasin. Tuzat.
3) `export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` (yoki mavjud Chrome yo'li),
   `bash engine/make.sh projects/<nom> 3`.
4) ffprobe (1080×1920, davomiylik) + ffmpeg kontakt varag'i (fps=1/3, tile) bilan tekshir.
5) Ikkala faylni yubor: out/<nom>_reels.mp4 va _musiqasiz.mp4.

━━━ 5-BOSQICH: YAKUN ━━━
- Loyihani commit qil va o'z ishchi branchingga push qil (out/ gitignore'da). PR ochma.
- Menga qisqa hisobot: nima qilinding, nimani tekshirib bo'lmadi (masalan whisper o'qiy olmagan qatorlar,
  skrinshot yo'qligi sababli qo'yilgan ustki yozuv), ovoz balandligi.
- Post uchun qisqa matn (3–4 qator, emoji bilan, oxirida makefy.uz | @makefybot va "Boshlash bepul ✅").
```

---

**Qisqasi:** 1-bosqichdan keyin g'oyani tanlaysiz, 2-bosqichdan keyin ssenariyni tasdiqlab mp3 yuborasiz — qolganini Claude o'zi qiladi.
