# Tayyor promptlar

Claude Code'da shu to'plam papkasini oching va kerakli promptni nusxalang. `[...]` joylarini o'zingiz to'ldirasiz.

> To'liq avtomatik jarayon (g'oya → tasdiq → ssenariy → ovoz → video): **AVTO_PROMPT.md**

---

## 1. Ssenariy (ovoz uchun matn)
```
SKILL.md ni o'qi. Menga Makefy uchun Reels ssenariysi yoz: mavzu — [masalan: navbat Telegram boti sartaroshxonaga qanday mijoz olib keladi].
Talablar:
- bitta diktor, 60–90 soniya, 25–35 qator;
- faqat raqamlangan qatorlar, har biri 3–12 so'z, bitta fikr; sarlavha yoki izoh yozma;
- oddiy odam tushunadigan tilda, aniq misol bilan ("Tasavvur qiling, sizda ... Telegram bot bor");
- "bot" emas, "Telegram bot" de;
- raqamlarni so'z bilan yoz ("uch ming", "yetti yuz ming so'm");
- Makefy narxini aytma, oxiri: "Brauzerda makefy.uz ni oching, yoki Telegramda makefybot ni qidiring. ... Boshlash bepul."
Natijani projects/[nom]/script.md ga ham saqla (avval python tools/new.py [nom]).
```

## 2. Montaj (ovoz tayyor bo'lgach)
```
SKILL.md va ELEMENTLAR.md ni o'qi. projects/[nom]/voice.mp3 — ElevenLabs ovozi, script.md — matn.
1) python tools/ovoz.py projects/[nom] bilan kes va vaqtla;
2) examples/kino_bot/scenes.js uslubida scenes.js yoz: har tushuncha uchun vizual (chat, tugma, strelka, hisob kartasi, afisha, reklama),
   fonlar light/dark/green almashsin, blob/wipe/whip o'tishlar, urgu() ga kalit so'zlar va raqamlar;
3) tools/sheet.py bilan har sahnadan kadr olib tekshir, xatolarni tuzat;
4) bash engine/make.sh projects/[nom] 3 bilan render qil, ffprobe va kontakt varag'i bilan tekshir;
5) tayyor ikkala faylni menga yubor.
```

## 3. Tuzatish
```
projects/[nom] videosida: [masalan: 0:24 dagi chat kichik ko'rinyapti, 0:41 da raqam matn ustiga tushgan, oxirgi karta tezroq chiqsin].
Tuzat, o'sha joylardan preview olib ko'rsat, keyin qayta render qil.
```

## 4. Bir ovozdan bir nechta video
```
projects/[nom]/voice.mp3 dan 30 soniyalik qisqa versiya ham kerak: faqat [3–8, 14–17, 29–33] qatorlar.
projects/[nom]_qisqa loyihasini yarat, config.json da order bilan shu qatorlarni tanla va montaj qil.
```

## 5. Yangi element
```
lib.js ga yangi element qo'sh: [masalan: "oldin/keyin" taqqoslash kartasi — chapda qizil ✗, o'ngda yashil ✓].
Uslub boshqa kartalar bilan bir xil bo'lsin (oq karta, 44px radius, Poppins). ELEMENTLAR.md ga ham yoz va namunada sinab ko'rsat.
```

## ElevenLabs maslahatlari
- Ovoz: **Akmal – Reels & Shorts**, Stability ~50, Similarity ~75.
- Matnga faqat qatorlarni qo'ying. "Qo'llanma", "Qo'shimcha qatorlar" kabi sarlavhalar ham o'qiladi.
- Raqamlarni so'z bilan yozing: "45 000" emas, "qirq besh ming".
- "makefy.uz" ni "makefy nuqta uz" deb o'qitmoqchi bo'lsangiz, shunday yozing.
