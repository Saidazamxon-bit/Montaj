// ===== "2 daqiqada shaxsiy AI chat Telegram bot" — 1 ovoz, 29 qator (script.md) =====
// Qator nomlari: L1..L29. PS('L5') boshi, PE('L5') oxiri, A('L5','so\'z') so'z boshi.
urgu(['ikki', 'shaxsiy', 'ai', 'kod', 'dasturchi', 'nima', 'savol', 'darhol', 'matn', 'tarjima', 'maslahat', 'eslab', 'ilova',
  'besh', 'birinchi', 'makefy.uz', 'daqiqa', 'ikkinchi', 'bozor', "ko'rish", 'uchinchi', 'botfather', 'token', 'nusxalab',
  'avtomatik', "to'rtinchi", "o'rnatish", 'soniya', 'beshinchi', 'biznes', 'zahoti', 'yordamchingiz', 'tun', 'hozir',
  'makefybot', 'bepul', 'telegram']);

// --- yordamchi: Makefy sayt ekranidan kesilgan bo'lak (karta) + yashil belgilash ramkalari ---
// crop: [x0,y0,x1,y1] — asl rasm (2160 px kenglik) koordinatalarida; hl: [[t, x0,y0,x1,y1], ...]
function scr(src, a, b, o) {
  const [x0, y0, x1, y1] = o.crop, W = o.w || 960, k = W / (x1 - x0), H = Math.round((y1 - y0) * k);
  const e = L(`<div style="width:${W}px;height:${H}px;border-radius:40px;overflow:hidden;background:#0f1330;box-shadow:0 40px 90px rgba(0,0,0,.35);outline:4px solid rgba(255,255,255,.10)"><img src="assets/img/${src}" style="position:absolute;left:${-x0 * k}px;top:${-y0 * k}px;width:${2160 * k}px;max-width:none"></div>`);
  const hs = (o.hl || []).map(h => {
    const r = L(`<div style="position:absolute;left:${(h[1] - x0) * k - 12}px;top:${(h[2] - y0) * k - 12}px;width:${(h[3] - h[1]) * k + 24}px;height:${(h[4] - h[2]) * k + 24}px;border:7px solid #3CE38A;border-radius:26px;box-shadow:0 0 40px rgba(60,227,138,.7)"></div>`, e);
    sfx(h[0], 'tick', .6); return [h[0], r];
  });
  add(t => {
    show(e, t, a, b, o.x || CX, o.y || 900, { kind: o.kind || 'zin', din: .5 });
    hs.forEach(([th, r]) => { const q = pr(t, th, .35); r.style.opacity = q > 0 ? 1 : 0; r.style.transform = `scale(${lerp(1.35, 1, eb(q)) + .02 * Math.sin(t * 7)})`; });
  });
  sfx(a, 'whoosh', .4);
  return e;
}
// qadam belgisi: "1-QADAM"
const step = (n, a, b, y = 250) => selBox(`${n}-QADAM`, a, b, CX, y, { st: 'font-size:58px;color:var(--acc);letter-spacing:4px' });
// AI chat kartasi (avatar — robot)
const aiChat = (...a) => { const e = chat(...a); e.querySelector('.av').innerHTML = EM('1f916', 54); return e; };

// L1 · hook
bgAt(0, 'light');
textY(0, 520);
obj('../poza/B04.png', 640, PS('L1') + .05, PE('L1') + .1, CX, 1320, { from: [0, 1300], rot: 20, color: true, orbit: false });
selBox(`${EM('1f916', 60)} AI chat`, A('L1', 'ai') - .1, PE('L1') + .1, 300, 860, { st: 'font-size:60px;background:var(--bg0);color:var(--acc)' });
// L2 · kod ham, dasturchi ham kerak emas
bgAt(PS('L2') - .3, 'dark', 'blob'); trSfx(PS('L2') - .3, 'blob');
textY(PS('L2') - .1, 560);
selBox(`${EM('274c', 64)} Kod yozish`, A('L2', 'kod') - .1, PE('L2') + .2, CX, 1180, { st: 'font-size:64px' });
selBox(`${EM('274c', 64)} Dasturchi`, A('L2', 'dasturchi') - .1, PE('L2') + .2, CX, 1400, { st: 'font-size:64px' });
// L3 · nima qiladi?
bgAt(PS('L3') - .3, 'green', 'wipe'); trSfx(PS('L3') - .3, 'wipe');
textY(PS('L3') - .1, 500);
obj('../poza/U02.png', 640, PS('L3'), PE('L3') + .2, CX, 1320, { from: [0, 1300], rot: 15, color: true, orbit: false });
// L4–L5 · savol -> darhol javob
bgAt(PS('L4') - .3, 'light', 'wipe'); trSfx(PS('L4') - .3, 'wipe');
textY(PS('L4') - .1, 330);
aiChat(PS('L4'), PE('L5') + .2, CX, 1180, 'Mening AI chatim', [
  [A('L4', 'savol') - .1, 'Instagram uchun post yozib ber', true],
  [A('L5', 'darhol') - .1, `${EM('270d', 40)} Albatta! Mana tayyor post:<br><b>"Yangi hafta — yangi imkoniyat ${EM('1f680', 36)}"</b>`]]);
// L6 · matn, tarjima, maslahat
bgAt(PS('L6') - .3, 'dark', 'blob'); trSfx(PS('L6') - .3, 'blob');
textY(PS('L6') - .1, 420);
selBox(`${EM('1f4dd', 60)} Matn yozadi`, A('L6', 'matn') - .1, PE('L6') + .2, CX, 1000, { st: 'font-size:62px' });
selBox(`${EM('1f30d', 60)} Tarjima qiladi`, A('L6', 'tarjima') - .1, PE('L6') + .2, CX, 1200, { st: 'font-size:62px' });
selBox(`${EM('1f4a1', 60)} Maslahat beradi`, A('L6', 'maslahat') - .1, PE('L6') + .2, CX, 1400, { st: 'font-size:62px;color:var(--acc)' });
// L7 · suhbatni eslab qoladi
bgAt(PS('L7') - .15, 'green', 'whip'); trSfx(PS('L7') - .15, 'whip');
textY(PS('L7') - .1, 1500);
obj('../poza/B06.png', 600, PS('L7'), PE('L7') + .15, 330, 800, { from: [-900, 0], rot: -20, color: true, orbit: false });
selBox(`${EM('1f9e0', 60)} Xotira`, A('L7', 'eslab') - .1, PE('L7') + .15, 780, 700, { st: 'font-size:62px;background:var(--bg0)' });
// L8 · hammasi Telegram ichida
bgAt(PS('L8') - .15, 'light', 'whip'); trSfx(PS('L8') - .15, 'whip');
textY(PS('L8') - .1, 1500);
obj('3d_telegram.png', 520, PS('L8'), PE('L8') + .2, CX, 760, { from: [0, -1300], rot: -30, color: true });
selBox(`${EM('274c', 54)} boshqa ilova`, A('L8', 'ilova') - .1, PE('L8') + .2, CX, 1180, { st: 'font-size:56px;background:var(--bg0)' });
// L9 · besh qadam
bgAt(PS('L9') - .3, 'dark', 'blob'); trSfx(PS('L9') - .3, 'blob');
textY(PS('L9') - .1, 460);
numBox([[A('L9', 'besh') - .1, 5, 'qadam']], A('L9', 'besh') - .2, PE('L9') + .2, CX, 1250);
// L10–L11 · 1-qadam
bgAt(PS('L10') - .3, 'light', 'wipe'); trSfx(PS('L10') - .3, 'wipe');
textY(PS('L10') - .1, 1620);
step(1, PS('L10'), PE('L11') + .2);
phone(PS('L10') + .1, PE('L11') + .2, { screen: 'register_mobile.png', y: 880, w: 360 });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L10', 'makefy.uz') - .1, PE('L11') + .2, 330, 1290, { st: 'background:var(--bg0)' });
selBox(`${EM('26a1', 54)} 1 daqiqa`, A('L11', 'bir') - .1, PE('L11') + .2, 760, 600, { st: 'background:var(--bg0);color:var(--acc)' });
// L12 · 2-qadam: Bozor
bgAt(PS('L12') - .3, 'green', 'blob'); trSfx(PS('L12') - .3, 'blob');
textY(PS('L12') - .1, 1560);
step(2, PS('L12'), PE('L12') + .15);
scr('market.png', PS('L12') + .1, PE('L12') + .15, { crop: [0, 130, 400, 740], w: 560, y: 860, hl: [[A('L12', 'bozor') - .1, 28, 585, 376, 640]] });
// L13 · AI bo'limi
bgAt(PS('L13') - .15, 'dark', 'whip'); trSfx(PS('L13') - .15, 'whip');
textY(PS('L13') - .1, 1480);
scr('market.png', PS('L13') - .05, PE('L13') + .15, { crop: [459, 680, 2106, 1350], w: 1000, y: 800, hl: [[A('L13', 'ai') - .1, 876, 695, 959, 757]] });
// L14 · AI Chat Bot -> Ko'rish
bgAt(PS('L14') - .15, 'light', 'whip'); trSfx(PS('L14') - .15, 'whip');
textY(PS('L14') - .1, 1650);
scr('market.png', PS('L14') - .05, PE('L14') + .2, { crop: [459, 783, 851, 1350], w: 640, y: 820, hl: [[A('L14', "ko'rish") - .1, 488, 1288, 820, 1350]] });
// L15 · 3-qadam
bgAt(PS('L15') - .3, 'dark', 'blob'); trSfx(PS('L15') - .3, 'blob');
textY(PS('L15') - .1, 1500);
step(3, PS('L15'), PE('L15') + .15);
obj('3d_telegram.png', 480, PS('L15') + .1, PE('L15') + .15, CX, 800, { from: [0, -1300], rot: -30, color: true });
// L16–L17 · BotFather
bgAt(PS('L16') - .3, 'light', 'wipe'); trSfx(PS('L16') - .3, 'wipe');
textY(PS('L16') - .1, 330);
chat(PS('L16'), PE('L17') + .2, CX, 1190, 'BotFather', [
  [A('L16', 'yangi') - .1, '/newbot', true],
  [A('L17', 'botga') - .1, 'Botingizga nom bering'],
  [A('L17', 'nom') + .1, 'Mening AI Botim', true],
  [A('L17', 'token') - .1, `${EM('2705', 40)} Tayyor! Token:<br><b>7712345678:AAH-xxxxxxxx</b>`]]);
// L18 · token -> Makefy
bgAt(PS('L18') - .15, 'green', 'whip'); trSfx(PS('L18') - .15, 'whip');
textY(PS('L18') - .1, 1450);
scr('kino_token2.png', PS('L18') - .05, PE('L18') + .15, { crop: [715, 470, 1395, 790], w: 1000, y: 820, hl: [[A('L18', 'makefy') - .1, 733, 571, 1395, 629]] });
// L19 · avtomatik
bgAt(PS('L19') - .15, 'dark', 'whip'); trSfx(PS('L19') - .15, 'whip');
textY(PS('L19') - .1, 1500);
scr('kino_token.png', PS('L19') - .05, PE('L19') + .2, { crop: [940, 790, 1625, 965], w: 1000, y: 700, hl: [[A('L19', 'avtomatik') - .1, 962, 900, 1602, 942]] });
selBox(`${EM('2705', 58)} Token kerak emas`, A('L19', 'yaratishni') - .1, PE('L19') + .2, CX, 1000, { st: 'font-size:60px;color:var(--acc)' });
// L20 · 4-qadam
bgAt(PS('L20') - .3, 'light', 'blob'); trSfx(PS('L20') - .3, 'blob');
textY(PS('L20') - .1, 1450);
step(4, PS('L20'), PE('L20') + .15);
selBox(`${EM('1f680', 64)} BOTNI O'RNATISH`, A('L20', 'botni') - .1, PE('L20') + .15, CX, 820, { st: "font-size:64px;background:var(--acc);color:#fff;border-radius:60px;padding:30px 60px" });
// L21 · ishga tushdi
bgAt(PS('L21') - .15, 'green', 'wipe'); trSfx(PS('L21') - .15, 'wipe');
textY(PS('L21') - .1, 450);
obj('../poza/B07.png', 620, A('L21', 'telegram') - .2, PE('L21') + .2, CX, 1220, { from: [0, 1300], rot: 20, color: true, orbit: false });
selBox(`${EM('1f7e2', 52)} Bot ishlayapti`, A('L21', 'ishga') - .1, PE('L21') + .2, CX, 1640, { st: 'font-size:58px;background:var(--bg0)' });
// L22 · 5-qadam: savol yozing
bgAt(PS('L22') - .3, 'dark', 'blob'); trSfx(PS('L22') - .3, 'blob');
textY(PS('L22') - .1, 1560);
step(5, PS('L22'), PE('L22') + .15);
obj('../poza/U06.png', 640, PS('L22') + .1, PE('L22') + .15, CX, 880, { from: [-900, 0], rot: -20, color: true, orbit: false });
// L23–L24 · misol savol -> javob
bgAt(PS('L23') - .3, 'light', 'wipe'); trSfx(PS('L23') - .3, 'wipe');
textY(PS('L23') - .1, 330);
aiChat(PS('L23'), PE('L24') + .2, CX, 1180, 'Mening AI chatim', [
  [A('L23', 'menga') - .1, "Menga biznes uchun 3 ta g'oya ber", true],
  [A('L24', 'javob') - .1, `${EM('1f4a1', 40)} <b>3 ta g'oya:</b><br>1. Kino Telegram bot<br>2. Onlayn do'kon boti<br>3. Navbat yozish boti`]]);
// L25 · shaxsiy yordamchi, kun-u tun
bgAt(PS('L25') - .3, 'green', 'blob'); trSfx(PS('L25') - .3, 'blob');
textY(PS('L25') - .1, 420);
obj('../poza/B05.png', 600, PS('L25'), PE('L25') + .2, 330, 1250, { from: [-900, 200], rot: -15, color: true, orbit: false });
selBox(`${EM('2600', 56)} Kunduzi`, A('L25', 'kun') - .1, PE('L25') + .2, 780, 1120, { st: 'font-size:58px;background:var(--bg0)' });
selBox(`${EM('1f319', 56)} Kechasi`, A('L25', 'tun') - .1, PE('L25') + .2, 780, 1320, { st: 'font-size:58px;background:var(--bg0);color:var(--acc)' });
// L26 · hozir sinab ko'ring
bgAt(PS('L26') - .15, 'light', 'whip'); trSfx(PS('L26') - .15, 'whip');
textY(PS('L26') - .1, 1480);
obj('../poza/U04.png', 660, PS('L26'), PE('L26') + .2, CX, 760, { from: [0, -1300], rot: -20, color: true, orbit: false });
// L27–L28 · makefy.uz / @makefybot
bgAt(PS('L27') - .3, 'green', 'blob'); trSfx(PS('L27') - .3, 'blob');
textY(PS('L27') - .1, 380);
phone(PS('L27') - .1, PE('L28') + .2, { screen: 'register_mobile.png' });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L27', 'makefy.uz') - .1, PE('L28') + .2, 330, 700, { st: 'background:var(--bg0)' });
selBox(`${EM('1f50e', 54)} @makefybot`, A('L28', 'makefybot') - .1, PE('L28') + .2, 700, 1640, { st: 'background:var(--bg0);color:#2AABEE' });
// L29 · boshlash bepul
bgAt(PS('L29') - .3, 'dark', 'wipe'); trSfx(PS('L29') - .3, 'wipe');
textY(PS('L29') - .1, 960);
endCard(PE('L29') + .35);
