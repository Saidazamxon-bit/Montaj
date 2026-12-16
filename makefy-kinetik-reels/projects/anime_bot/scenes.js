// ===== "2 daqiqada anime Telegram bot" — 1 ovoz, 31 qator (script.md) =====
// Qator nomlari: L1..L31. PS('L5') boshi, PE('L5') oxiri, A('L5','so\'z') so'z boshi.
urgu(['ikki', 'shaxsiy', 'anime', 'kod', 'dasturchi', 'nima', 'kodini', 'darhol', 'qismlari', 'tartib', 'besh', 'birinchi', 'makefy.uz',
  'daqiqa', 'ikkinchi', 'bozor', 'tayyor', 'kino', 'uchinchi', 'botfather', 'token', 'nusxalab', 'avtomatik', "to'rtinchi", "o'rnatish",
  'soniya', 'beshinchi', 'video', 'yuz', 'tamom', 'bonus', 'katalog', 'janrlar', 'hozir', 'makefybot', 'bepul', 'telegram']);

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

// L1 · hook
bgAt(0, 'light');
textY(0, 520);
obj('3d_telegram.png', 440, PS('L1') + .05, PE('L1') + .1, 340, 1330, { from: [-900, 300], rot: -40, color: true });
obj('../poza/B07.png', 620, A('L1', 'anime') - .2, PE('L1') + .1, 760, 1330, { from: [900, 200], rot: 25, color: true, orbit: false });
// L2 · kod ham, dasturchi ham kerak emas
bgAt(PS('L2') - .3, 'dark', 'blob'); trSfx(PS('L2') - .3, 'blob');
textY(PS('L2') - .1, 560);
selBox(`${EM('274c', 64)} Kod yozish`, A('L2', 'kod') - .1, PE('L2') + .2, CX, 1180, { st: 'font-size:64px' });
selBox(`${EM('274c', 64)} Dasturchi`, A('L2', 'dasturchi') - .1, PE('L2') + .2, CX, 1400, { st: 'font-size:64px' });
// L3 · nima qiladi?
bgAt(PS('L3') - .3, 'green', 'wipe'); trSfx(PS('L3') - .3, 'wipe');
textY(PS('L3') - .1, 500);
obj('../poza/U02.png', 640, PS('L3'), PE('L3') + .2, CX, 1320, { from: [0, 1300], rot: 15, color: true, orbit: false });
// L4–L6 · foydalanuvchi kod yozadi -> anime keladi, qismlari bilan
bgAt(PS('L4') - .3, 'light', 'wipe'); trSfx(PS('L4') - .3, 'wipe');
textY(PS('L4') - .1, 330);
chat(PS('L4'), PE('L6') + .2, CX, 1180, 'Anime bot', [
  [A('L4', 'kodini') - .1, '101', true],
  [A('L5', 'darhol') - .1, `${EM('1f3ac', 46)} <b>Anime #101</b> — 1-qism<br>Yoqimli tomosha! ${EM('1f37f', 46)}`],
  [A('L6', 'qismlari') - .1, `Qismlar ${EM('1f447', 40)}<div class="kb"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b></div>`]]);
// L7 · besh qadam
bgAt(PS('L7') - .3, 'dark', 'blob'); trSfx(PS('L7') - .3, 'blob');
textY(PS('L7') - .1, 460);
numBox([[A('L7', 'besh') - .1, 5, 'qadam']], A('L7', 'besh') - .2, PE('L7') + .2, CX, 1250);
// L8–L9 · 1-qadam: makefy.uz, ro'yxatdan o'tish
bgAt(PS('L8') - .3, 'light', 'wipe'); trSfx(PS('L8') - .3, 'wipe');
textY(PS('L8') - .1, 1620);
step(1, PS('L8'), PE('L9') + .2);
phone(PS('L8') + .1, PE('L9') + .2, { screen: 'register_mobile.png', y: 880, w: 360 });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L8', 'makefy.uz') - .1, PE('L9') + .2, 330, 1290, { st: 'background:var(--bg0)' });
selBox(`${EM('26a1', 54)} 1 daqiqa`, A('L9', 'bir') - .1, PE('L9') + .2, 760, 600, { st: 'background:var(--bg0);color:var(--acc)' });
// L10 · 2-qadam: Bozor bo'limi
bgAt(PS('L10') - .3, 'green', 'blob'); trSfx(PS('L10') - .3, 'blob');
textY(PS('L10') - .1, 1560);
step(2, PS('L10'), PE('L10') + .15);
scr('market.png', PS('L10') + .1, PE('L10') + .15, { crop: [0, 130, 400, 740], w: 560, y: 860, hl: [[A('L10', 'bozor') - .1, 28, 585, 376, 640]] });
// L11 · tayyor Telegram botlar
bgAt(PS('L11') - .15, 'dark', 'whip'); trSfx(PS('L11') - .15, 'whip');
textY(PS('L11') - .1, 1560);
scr('market.png', PS('L11') - .05, PE('L11') + .15, { crop: [459, 180, 2106, 1350], w: 1000, y: 860 });
// L12 · Anime / Kino bo'limi
bgAt(PS('L12') - .15, 'light', 'whip'); trSfx(PS('L12') - .15, 'whip');
textY(PS('L12') - .1, 1480);
scr('market_kino.png', PS('L12') - .05, PE('L12') + .15, { crop: [459, 680, 2106, 1350], w: 1000, y: 800, hl: [[A('L12', 'anime') - .1, 1116, 695, 1314, 757]] });
// L13 · Anime Bot -> Ko'rish
bgAt(PS('L13') - .15, 'green', 'whip'); trSfx(PS('L13') - .15, 'whip');
textY(PS('L13') - .1, 1650);
scr('market_kino.png', PS('L13') - .05, PE('L13') + .2, { crop: [1296, 783, 1688, 1350], w: 640, y: 820, hl: [[A('L13', "ko'rish") - .1, 1325, 1288, 1657, 1350]] });
// L14 · 3-qadam: Telegram bot ulash
bgAt(PS('L14') - .3, 'dark', 'blob'); trSfx(PS('L14') - .3, 'blob');
textY(PS('L14') - .1, 1500);
step(3, PS('L14'), PE('L14') + .15);
obj('3d_telegram.png', 480, PS('L14') + .1, PE('L14') + .15, CX, 800, { from: [0, -1300], rot: -30, color: true });
// L15–L16 · BotFather
bgAt(PS('L15') - .3, 'light', 'wipe'); trSfx(PS('L15') - .3, 'wipe');
textY(PS('L15') - .1, 330);
chat(PS('L15'), PE('L16') + .2, CX, 1190, 'BotFather', [
  [A('L15', 'yangi') - .1, '/newbot', true],
  [A('L16', 'botga') - .1, 'Botingizga nom bering'],
  [A('L16', 'nom') + .1, 'Mening Anime Botim', true],
  [A('L16', 'token') - .1, `${EM('2705', 40)} Tayyor! Token:<br><b>7712345678:AAH-xxxxxxxx</b>`]]);
// L17 · tokenni Makefy'ga qo'yish
bgAt(PS('L17') - .15, 'green', 'whip'); trSfx(PS('L17') - .15, 'whip');
textY(PS('L17') - .1, 1450);
scr('kino_token2.png', PS('L17') - .05, PE('L17') + .15, { crop: [715, 470, 1395, 790], w: 1000, y: 820, hl: [[A('L17', 'makefy') - .1, 733, 571, 1395, 629]] });
// L18 · avtomatik yaratish — token kerak emas
bgAt(PS('L18') - .15, 'dark', 'whip'); trSfx(PS('L18') - .15, 'whip');
textY(PS('L18') - .1, 1500);
scr('kino_token.png', PS('L18') - .05, PE('L18') + .2, { crop: [940, 790, 1625, 965], w: 1000, y: 700, hl: [[A('L18', 'avtomatik') - .1, 962, 900, 1602, 942]] });
selBox(`${EM('2705', 58)} Token kerak emas`, A('L18', 'token', 2) - .1, PE('L18') + .2, CX, 1000, { st: 'font-size:60px;color:var(--acc)' });
// L19 · 4-qadam: Botni o'rnatish
bgAt(PS('L19') - .3, 'light', 'blob'); trSfx(PS('L19') - .3, 'blob');
textY(PS('L19') - .1, 1450);
step(4, PS('L19'), PE('L19') + .15);
selBox(`${EM('1f680', 64)} BOTNI O'RNATISH`, A('L19', 'botni') - .1, PE('L19') + .15, CX, 820, { st: "font-size:64px;background:var(--acc);color:#fff;border-radius:60px;padding:30px 60px" });
// L20 · bir necha soniya — ishga tushdi
bgAt(PS('L20') - .15, 'green', 'wipe'); trSfx(PS('L20') - .15, 'wipe');
textY(PS('L20') - .1, 450);
obj('../poza/B07.png', 620, A('L20', 'telegram') - .2, PE('L20') + .2, CX, 1220, { from: [0, 1300], rot: 20, color: true, orbit: false });
selBox(`${EM('1f7e2', 52)} Bot ishlayapti`, A('L20', 'ishga') - .1, PE('L20') + .2, CX, 1640, { st: 'font-size:58px;background:var(--bg0)' });
// L21 · 5-qadam: animelarni qo'shamiz
bgAt(PS('L21') - .3, 'dark', 'blob'); trSfx(PS('L21') - .3, 'blob');
textY(PS('L21') - .1, 1560);
step(5, PS('L21'), PE('L21') + .15);
obj('../poza/U06.png', 640, PS('L21') + .1, PE('L21') + .15, CX, 880, { from: [-900, 0], rot: -20, color: true, orbit: false });
// L22–L23 · video yuklaysiz + kod berasiz
bgAt(PS('L22') - .3, 'light', 'wipe'); trSfx(PS('L22') - .3, 'wipe');
textY(PS('L22') - .1, 330);
chat(PS('L22'), PE('L23') + .2, CX, 1180, 'Anime bot · admin', [
  [A('L22', 'video') - .1, `${EM('1f39e', 46)} <b>1-qism.mp4</b>`, true],
  [A('L23', 'kod') - .1, 'Bu qismga kod bering:'],
  [A('L23', 'bir') - .1, '101', true],
  [PE('L23') - .2, `${EM('2705', 40)} Saqlandi: <b>#101</b>`]]);
// L24–L25 · 101 deb yozsa — anime keladi
bgAt(PS('L24') - .15, 'green', 'whip'); trSfx(PS('L24') - .15, 'whip');
textY(PS('L24') - .1, 330);
chat(PS('L24'), PE('L25') + .2, CX, 1150, 'Anime bot', [
  [A('L24', 'bir') - .1, '101', true],
  [A('L25', 'yuboradi') - .2, `${EM('1f3ac', 46)} <b>Anime #101</b> — 1-qism ${EM('1f37f', 46)}`]]);
// L26–L27 · bonus: katalog, qidiruv, janrlar, web pleer
bgAt(PS('L26') - .3, 'dark', 'blob'); trSfx(PS('L26') - .3, 'blob');
textY(PS('L26') - .1, 400);
{
  const b = PE('L27') + .2;
  selBox(`${EM('1f5c2', 58)} Katalog`, A('L26', 'katalog') - .1, b, CX, 900, { st: 'font-size:60px' });
  selBox(`${EM('1f50e', 58)} Qidiruv`, A('L27', 'qidiruv') - .1, b, CX, 1080, { st: 'font-size:60px' });
  selBox(`${EM('2728', 58)} Janrlar`, A('L27', 'janrlar') - .1, b, CX, 1260, { st: 'font-size:60px' });
  selBox(`${EM('1f4fa', 58)} Web pleer`, A('L27', 'web') - .1, b, CX, 1440, { st: 'font-size:60px;color:var(--acc)' });
}
// L28 · hozir sinab ko'ring
bgAt(PS('L28') - .15, 'light', 'whip'); trSfx(PS('L28') - .15, 'whip');
textY(PS('L28') - .1, 1480);
obj('../poza/U04.png', 660, PS('L28'), PE('L28') + .2, CX, 760, { from: [0, -1300], rot: -20, color: true, orbit: false });
// L29–L30 · makefy.uz / @makefybot
bgAt(PS('L29') - .3, 'green', 'blob'); trSfx(PS('L29') - .3, 'blob');
textY(PS('L29') - .1, 380);
phone(PS('L29') - .1, PE('L30') + .2, { screen: 'register_mobile.png' });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L29', 'makefy.uz') - .1, PE('L30') + .2, 330, 700, { st: 'background:var(--bg0)' });
selBox(`${EM('1f50e', 54)} @makefybot`, A('L30', 'makefybot') - .1, PE('L30') + .2, 700, 1640, { st: 'background:var(--bg0);color:#2AABEE' });
// L31 · boshlash bepul
bgAt(PS('L31') - .3, 'dark', 'wipe'); trSfx(PS('L31') - .3, 'wipe');
textY(PS('L31') - .1, 960);
// yakun
endCard(PE('L31') + .35);
