# Elementlar — to'liq ro'yxat

Hamma vaqtlar soniyada. `a` — paydo bo'lish, `b` — yo'qolish boshlanishi. Koordinatalar 1080×1920 kadrda, element **markazi** bo'yicha (`CX` = 540).
Vaqtni doim ovozga bog'lang: `PS('L4')`, `PE('L4')`, `A('L4', 'kodini')`.

Tayyor kadrlar: `assets/katalog_elementlar.jpg`.

---

## 0. Harakat uslubi (MOTION v2)
Har video o'zi xilma-xil bo'ladi — `scenes.js` ni o'zgartirish shart emas:
- **O'tishlar:** `blob`, `circle` (doira ochiladi), `split` (tepa/past panellar), `wipe`, `stripes` (gorizontal chiziqlar), `bars` (vertikal ustunlar), `whip`, `zoom` (kameraga sho'ng'ish), `cut`. `bgAt(t, tema, 'auto')` — navbatdagisini o'zi tanlaydi.
- **Fon:** `light`, `dark`, `green` + yangi `navy` (Makefy sayti rangi). Fonda to'r sekin suzadi, yumshoq yashil dog'lar harakatlanadi.
- **Matn kirishi** guruhdan guruhga almashadi: `pop`, `rise` (pastdan niqob ichidan), `slam` (urg'u so'z zarba bilan tushadi + silkinish), `slide` (yondan, qiyshiq), `type` (harfma-harf), `track` (harflar oralig'i yig'iladi). Chiqishi: `blur`, `up`, `shrink`. Ro'yxat: `TXT.modes`, `TXT.exits`.
- **Kamera** har qatorda boshqacha: yaqinlashish, uzoqlashish, chapga/o'ngga panorama, qiyalik (`CAM`).
- **selBox** kirishi navbat bilan: soft, pop, left, zoom, right, drop (`o.kind` bersangiz — o'sha).
- `MOTION.remix = true` — scenes.js dagi `blob/wipe/whip/dark` ham navbat bilan yangi turlarga almashadi. Eski ko'rinish kerak bo'lsa scenes.js boshida: `MOTION.remix = false; MOTION.camera = false; MOTION.ambient = false; TXT.modes = ['pop']; TXT.exits = ['blur'];`

## 1. Fon va o'tishlar

| Funksiya | Nima qiladi |
|---|---|
| `bgAt(t, tema, turi)` | `t` vaqtda fonni almashtiradi. tema: `'light'` / `'dark'` / `'green'`. turi: `'cut'`, `'blob'` (gul-dog' aylanib yopadi), `'wipe'` (diagonal panel), `'whip'` (xira tez siljish) |
| `trSfx(t, turi)` | o'tishga mos ovoz effekti (whoosh/swipe) |

```js
bgAt(PS('L5') - .3, 'green', 'blob'); trSfx(PS('L5') - .3, 'blob');
```
Ranglar `TH` obyektida (lib.js boshida) — o'zgartirsangiz butun video rangi o'zgaradi. CSS o'zgaruvchilari: `var(--ink)` matn, `var(--acc)` urg'u rangi, `var(--bg0)` fon.

## 2. Kinetik matn (avtomatik)
Ovozdagi har bir so'z aytilgan zahoti chiqadi; guruh = 4 tagacha so'z yoki gap oxirigacha.

| Funksiya | Nima qiladi |
|---|---|
| `urgu([...so'zlar])` | shu so'zlar katta bo'lib chiqadi (bo'lmasa guruhdagi eng uzun so'z) |
| `textY(t, y)` | `t` vaqtdan boshlab matn markazi `y` da (330 tepa · 960 markaz · 1300–1560 past) |
| `noText(a, b)` | shu oraliqda boshlangan guruhlar ko'rsatilmaydi (to'liq ekran vizual uchun) |
| `TXT.maxWords = 3` | guruhdagi so'zlar soni |

5 xil ko'rinish navbat bilan almashadi: markaz · yashil "marker" · chapga · keng harfli BEBAS · o'ngga.

## 3. Obyektlar

### `obj(png, w, a, b, x, y, o)`
`assets/img/` dagi PNG, oq-qora 3D + shtrixli aylanuvchi orbita, aylanib uchib kiradi, suzib turadi.
- `o.from: [dx, dy]` qayerdan uchib keladi (`[0,-1400]` tepadan, `[-900,0]` chapdan)
- `o.rot` kirishdagi burilish (°), `o.spin` doimiy aylanish (°/s), `o.out: [dx,dy]` chiqish yo'nalishi
- `o.color: true` — rangli qoldiradi (Telegram logosi), `o.orbit: false` — aylanasiz
```js
obj('moliya_pul_xalta.png', 500, PS('L4'), PE('L4') + .2, CX, 1280, { from: [0, 1300], rot: 25 });
```

### `rain(a, b, n, png, back)` — pul yomg'iri
`n` dona, 3D aylanib tushadi. `back: true` — kartalar ortida (raqamni yopmasin).

### `coins(t, x, y, n)` — 💵 portlashi
`t` vaqtda `(x,y)` dan pullar sochiladi + "cash" ovozi.

## 4. Kartalar va belgilar

### `selBox(html, a, b, x, y, o)` — Figma uslubidagi tanlash ramkasi + kursor
```js
selBox(`${EM('1f4e2', 60)} Kanal egasi`, a, b, CX, 430, { st: 'font-size:60px;background:var(--bg0)' });
```
Ro'yxat uchun 3 tasini 0.3 s oraliq bilan ketma-ket chiqaring.

### `numBox(qadamlar, a, b, x, y)` — sanaladigan katta raqam
`qadamlar = [[t, qiymat, 'birlik'], ...]` — qiymat son bo'lsa 0 dan sanaladi, matn bo'lsa (`'1–2%'`) shundayligicha.

### `panel(a, b, tomon, y, h, w)` — chetdan kiruvchi qora kapsula (tomon: -1 chap, 1 o'ng)

## 5. Tushuntirish vizuallari

### `chat(a, b, x, y, sarlavha, xabarlar)` — Telegram chat
`xabarlar = [[t, html, menmi], ...]`. Inline tugmalar: `<div class="kb"><b>➕ Kanal</b><b>✅ Tekshirish</b></div>`.
```js
chat(A('L3', 'kino'), PE('L4') + .2, CX, 1180, 'Kino bot', [
  [A('L4', 'kodini'), '1234', true],
  [A('L4', 'kinoni'), `${EM('1f3ac', 46)} <b>Kino #1234</b>`]]);
```

### `bill(a, b, x, y, sarlavha, qatorlar, jami)` — hisob-kitob cheki
`qatorlar = [[t, 'Nomi', '45 000'], ...]`, `jami = [t, 60000]` (sanaladi, "ding" + "cash" ovozi). Qatorlar bo'sh bo'lishi mumkin — faqat jami.

### `arrowV(a, b, x, y0, y1)` + `flow(a, b, x, y0, y1, n)` — pul oqimi
Yuqoridan pastga shtrixli strelka va uning bo'ylab oqayotgan 💰.

### `poster(a, b, {unlock, title, tag, emoji})` — qulfli pullik kontent; `unlock` vaqtida qulf ochiladi.

### `broadcast(a, b, {users, send, n, icon})` — reklama tarqatish: karnay + odamlar halqasi + xatlar.

### `phone(a, b, {screen, x, y, w})` — iPhone maketi ichida sayt ekrani (`assets/img/register_mobile.png` va h.k.)

### `endCard(a, {top, big, it, btn, theme})` — yakuniy karta: "Telegram bot ochish — makefy.uz @makefybot [BOSHLASH BEPUL]"

## 6. Past darajadagi (core.js)

| | |
|---|---|
| `L(html, ota)` | element yaratadi (`.it`, sahnaga qo'shadi) |
| `show(el, t, a, b, x, y, o)` | kirish/chiqish animatsiyasi. `o.kind`: soft, pop, zin, zoom, up, down, left, right, drop, spin, blur, fade; `o.out`: soft, shrink, up, left, right; `o.float`, `o.rot`, `o.drift` |
| `add(t => {...})` | har kadrda chaqiriladigan funksiya (o'z animatsiyangiz uchun) |
| `sfx(t, tur, balandlik)` | ovoz effekti: `pop, tick, ding, cash, whoosh, swipe, boom, buzz, key` |
| `EM(kod, o'lcham)` | iOS emoji `<img>` (`assets/emoji/<kod>.png`, katalog: `assets/katalog_emoji.jpg`) |
| `pr(t, a, d)` | 0→1 progress; easing: `eo` `eo5` `eio` `eb` (overshoot); `lerp`, `cl`, `rnd` |
| `fm(son)` | "3 400 000" formatida |

## 7. Rasmlar (`assets/img/`)
- **Moliya 3D:** `moliya_pul_dasta`, `moliya_pul_xalta`, `moliya_tangalar`, `moliya_hamyon`, `moliya_karta`, `moliya_bank`, `moliya_chochqa`, `moliya_grafik`, `moliya_qalqon`, `moliya_qum_soat`
- **Rangli 3D:** `3d_telegram`, `3d_yashil_grafik`, `3d_grafik_oltin_strelka`, `3d_shisha_hamyon`, `3d_moliya_toplam`
- **Maketlar:** `iphone_maket`, `macbook_maket`
- **Makefy sayt ekranlari:** `register_mobile`, `register_desktop`, `home_desktop`, `botlarim`, `market`, `market_kino`, `kino_*`, `tahlil_*`, `panel`
- **Maskotlar:** `assets/poza/U01–U10` (Ukki), `B01–B08` (Robot)

Yangi PNG qo'shish: shaffof fonli (RGBA) bo'lsin, `assets/img/` ga tashlang va nomini `obj()` ga bering.
