// ===== "2 daqiqada Stars va Premium sotadigan Telegram bot" — 1 ovoz, 29 qator (script.md) =====
// Qator nomlari: L1..L29. PS('L5') boshi, PE('L5') oxiri, A('L5','so\'z') so'z boshi.
urgu(['ikki', 'stars', 'premium', 'kod', 'dasturchi', 'nima', 'tanlaydi', 'ellik', 'uch', "to'lovni", 'buyurtmani', 'tasdiqlaysiz', 'oladi',
  'narxni', 'daromadingiz', 'besh', 'birinchi', 'makefy.uz', 'daqiqa', 'ikkinchi', 'bozor', "ko'rish", 'uchinchi', 'botfather', 'token',
  'nusxalab', 'avtomatik', "to'rtinchi", "o'rnatish", 'soniya', 'beshinchi', 'paketlar', 'yuz', 'tamom', 'darhol', 'tun', 'hozir',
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

// L1 · hook
bgAt(0, 'light');
textY(0, 520);
obj('3d_telegram.png', 440, PS('L1') + .05, PE('L1') + .1, 340, 1330, { from: [-900, 300], rot: -40, color: true });
selBox(`${EM('2b50', 64)} Stars`, A('L1', 'stars') - .1, PE('L1') + .1, 780, 1160, { st: 'font-size:64px;background:var(--bg0)' });
selBox(`${EM('1f48e', 64)} Premium`, A('L1', 'premium') - .1, PE('L1') + .1, 770, 1440, { st: 'font-size:64px;background:var(--bg0);color:var(--acc)' });
// L2 · kod ham, dasturchi ham kerak emas
bgAt(PS('L2') - .3, 'dark', 'blob'); trSfx(PS('L2') - .3, 'blob');
textY(PS('L2') - .1, 560);
selBox(`${EM('274c', 64)} Kod yozish`, A('L2', 'kod') - .1, PE('L2') + .2, CX, 1180, { st: 'font-size:64px' });
selBox(`${EM('274c', 64)} Dasturchi`, A('L2', 'dasturchi') - .1, PE('L2') + .2, CX, 1400, { st: 'font-size:64px' });
// L3 · nima qiladi?
bgAt(PS('L3') - .3, 'green', 'wipe'); trSfx(PS('L3') - .3, 'wipe');
textY(PS('L3') - .1, 500);
obj('../poza/U02.png', 640, PS('L3'), PE('L3') + .2, CX, 1320, { from: [0, 1300], rot: 15, color: true, orbit: false });
// L4–L5 · mijoz tanlaydi
bgAt(PS('L4') - .3, 'light', 'wipe'); trSfx(PS('L4') - .3, 'wipe');
textY(PS('L4') - .1, 330);
chat(PS('L4'), PE('L5') + .2, CX, 1180, 'Stars bot', [
  [A('L4', 'stars') - .1, `Nima olasiz? ${EM('1f447', 40)}<div class="kb"><b>${EM('2b50', 34)} Stars</b><b>${EM('1f48e', 34)} Premium</b></div>`],
  [A('L5', 'ellik') - .1, `${EM('2b50', 40)} 50 Stars`, true],
  [A('L5', 'uch') - .1, `yoki ${EM('1f48e', 40)} Premium · 3 oy`, true]]);
// L6–L7 · to'lov -> buyurtma sizga -> tasdiqlaysiz
bgAt(PS('L6') - .3, 'green', 'blob'); trSfx(PS('L6') - .3, 'blob');
textY(PS('L6') - .1, 330);
chat(PS('L6'), PE('L7') + .2, CX, 1200, 'Stars bot · admin', [
  [A('L6', 'buyurtmani') - .1, `${EM('1f514', 40)} <b>Yangi buyurtma</b><br>${EM('2b50', 36)} 50 Stars · ${EM('1f4b3', 36)} to'landi<div class="kb"><b>${EM('2705', 34)} Tasdiqlash</b></div>`],
  [A('L7', 'tasdiqlaysiz') - .1, `${EM('2705', 40)} Tasdiqlandi`, true],
  [A('L7', 'oladi') - .2, `${EM('2b50', 36)} Mijozga yuborildi`]]);
// L8 · narx sizda, farqi — daromad
bgAt(PS('L8') - .15, 'dark', 'whip'); trSfx(PS('L8') - .15, 'whip');
textY(PS('L8') - .1, 1500);
obj('moliya_pul_xalta.png', 520, PS('L8'), PE('L8') + .2, CX, 720, { from: [0, -1300], rot: -25 });
coins(A('L8', 'daromadingiz') - .05, CX, 720, 10);
// L9 · besh qadam
bgAt(PS('L9') - .3, 'light', 'blob'); trSfx(PS('L9') - .3, 'blob');
textY(PS('L9') - .1, 460);
numBox([[A('L9', 'besh') - .1, 5, 'qadam']], A('L9', 'besh') - .2, PE('L9') + .2, CX, 1250);
// L10–L11 · 1-qadam: makefy.uz, ro'yxatdan o'tish
bgAt(PS('L10') - .3, 'green', 'wipe'); trSfx(PS('L10') - .3, 'wipe');
textY(PS('L10') - .1, 1620);
step(1, PS('L10'), PE('L11') + .2);
phone(PS('L10') + .1, PE('L11') + .2, { screen: 'register_mobile.png', y: 880, w: 360 });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L10', 'makefy.uz') - .1, PE('L11') + .2, 330, 1290, { st: 'background:var(--bg0)' });
selBox(`${EM('26a1', 54)} 1 daqiqa`, A('L11', 'bir') - .1, PE('L11') + .2, 760, 600, { st: 'background:var(--bg0);color:var(--acc)' });
// L12 · 2-qadam: Bozor
bgAt(PS('L12') - .3, 'dark', 'blob'); trSfx(PS('L12') - .3, 'blob');
textY(PS('L12') - .1, 1560);
step(2, PS('L12'), PE('L12') + .15);
scr('market.png', PS('L12') + .1, PE('L12') + .15, { crop: [0, 130, 400, 740], w: 560, y: 860, hl: [[A('L12', 'bozor') - .1, 28, 585, 376, 640]] });
// L13 · Stars va Premium botini tanlash -> Ko'rish
bgAt(PS('L13') - .15, 'light', 'whip'); trSfx(PS('L13') - .15, 'whip');
textY(PS('L13') - .1, 1600);
scr('market.png', PS('L13') - .05, PE('L13') + .2, { crop: [459, 680, 2106, 1350], w: 1000, y: 640 });
selBox(`${EM('2b50', 56)} Stars & Premium`, A('L13', 'stars') - .1, PE('L13') + .2, CX, 1060, { st: 'font-size:62px;background:var(--bg0)' });
selBox(`KO'RISH →`, A('L13', "ko'rish") - .1, PE('L13') + .2, CX, 1260, { st: 'font-size:56px;background:var(--acc);color:#fff;border-radius:60px;padding:24px 60px' });
// L14 · 3-qadam: Telegram bot ulash
bgAt(PS('L14') - .3, 'green', 'blob'); trSfx(PS('L14') - .3, 'blob');
textY(PS('L14') - .1, 1500);
step(3, PS('L14'), PE('L14') + .15);
obj('3d_telegram.png', 480, PS('L14') + .1, PE('L14') + .15, CX, 800, { from: [0, -1300], rot: -30, color: true });
// L15–L16 · BotFather
bgAt(PS('L15') - .3, 'light', 'wipe'); trSfx(PS('L15') - .3, 'wipe');
textY(PS('L15') - .1, 330);
chat(PS('L15'), PE('L16') + .2, CX, 1190, 'BotFather', [
  [A('L15', 'yangi') - .1, '/newbot', true],
  [A('L16', 'botga') - .1, 'Botingizga nom bering'],
  [A('L16', 'nom') + .1, 'Mening Stars Botim', true],
  [A('L16', 'token') - .1, `${EM('2705', 40)} Tayyor! Token:<br><b>7712345678:AAH-xxxxxxxx</b>`]]);
// L17 · tokenni Makefy'ga qo'yish
bgAt(PS('L17') - .15, 'dark', 'whip'); trSfx(PS('L17') - .15, 'whip');
textY(PS('L17') - .1, 1450);
scr('kino_token2.png', PS('L17') - .05, PE('L17') + .15, { crop: [715, 470, 1395, 790], w: 1000, y: 820, hl: [[A('L17', 'makefy') - .1, 733, 571, 1395, 629]] });
// L18 · avtomatik yaratish
bgAt(PS('L18') - .15, 'green', 'whip'); trSfx(PS('L18') - .15, 'whip');
textY(PS('L18') - .1, 1500);
scr('kino_token.png', PS('L18') - .05, PE('L18') + .2, { crop: [940, 790, 1625, 965], w: 1000, y: 700, hl: [[A('L18', 'avtomatik') - .1, 962, 900, 1602, 942]] });
selBox(`${EM('2705', 58)} Token kerak emas`, A('L18', 'yaratishni') - .1, PE('L18') + .2, CX, 1000, { st: 'font-size:60px;background:var(--bg0)' });
// L19 · 4-qadam: Botni o'rnatish
bgAt(PS('L19') - .3, 'light', 'blob'); trSfx(PS('L19') - .3, 'blob');
textY(PS('L19') - .1, 1450);
step(4, PS('L19'), PE('L19') + .15);
selBox(`${EM('1f680', 64)} BOTNI O'RNATISH`, A('L19', 'botni') - .1, PE('L19') + .15, CX, 820, { st: "font-size:64px;background:var(--acc);color:#fff;border-radius:60px;padding:30px 60px" });
// L20 · ishga tushdi
bgAt(PS('L20') - .15, 'green', 'wipe'); trSfx(PS('L20') - .15, 'wipe');
textY(PS('L20') - .1, 450);
obj('../poza/B07.png', 620, A('L20', 'telegram') - .2, PE('L20') + .2, CX, 1220, { from: [0, 1300], rot: 20, color: true, orbit: false });
selBox(`${EM('1f7e2', 52)} Bot ishlayapti`, A('L20', 'ishga') - .1, PE('L20') + .2, CX, 1640, { st: 'font-size:58px;background:var(--bg0)' });
// L21 · 5-qadam: paketlar va narxlar
bgAt(PS('L21') - .3, 'dark', 'blob'); trSfx(PS('L21') - .3, 'blob');
textY(PS('L21') - .1, 1560);
step(5, PS('L21'), PE('L21') + .15);
obj('../poza/U06.png', 640, PS('L21') + .1, PE('L21') + .15, CX, 880, { from: [-900, 0], rot: -20, color: true, orbit: false });
// L22 · paketlar ro'yxati
bgAt(PS('L22') - .3, 'light', 'wipe'); trSfx(PS('L22') - .3, 'wipe');
textY(PS('L22') - .1, 400);
{
  const b = PE('L22') + .2;
  selBox(`${EM('2b50', 58)} 50 Stars`, A('L22', 'ellik') - .1, b, CX, 900, { st: 'font-size:60px' });
  selBox(`${EM('2b50', 58)} 100 Stars`, A('L22', 'yuz') - .1, b, CX, 1080, { st: 'font-size:60px' });
  selBox(`${EM('1f48e', 58)} Premium · 1 oy`, A('L22', 'bir') - .1, b, CX, 1260, { st: 'font-size:60px;color:var(--acc)' });
  selBox(`${EM('2795', 50)} yana qo'shish`, A('L22', 'qancha') - .1, b, CX, 1440, { st: 'font-size:52px' });
}
// L23–L24 · buyurtma -> xabar darhol sizga
bgAt(PS('L23') - .3, 'green', 'blob'); trSfx(PS('L23') - .3, 'blob');
textY(PS('L23') - .1, 330);
chat(PS('L23'), PE('L24') + .2, CX, 1150, 'Stars bot · admin', [
  [A('L24', 'xabar') - .1, `${EM('1f514', 40)} <b>Yangi buyurtma!</b><br>${EM('1f48e', 36)} Premium · 1 oy · ${EM('1f4b3', 36)} to'landi`],
  [A('L24', 'keladi') - .1, `${EM('1f514', 40)} <b>Yangi buyurtma!</b><br>${EM('2b50', 36)} 100 Stars · ${EM('1f4b3', 36)} to'landi`]]);
// L25 · kun-u tun
bgAt(PS('L25') - .15, 'dark', 'whip'); trSfx(PS('L25') - .15, 'whip');
textY(PS('L25') - .1, 420);
selBox(`${EM('2600', 58)} Kunduzi`, A('L25', 'kun') - .1, PE('L25') + .2, CX, 1100, { st: 'font-size:62px' });
selBox(`${EM('1f319', 58)} Kechasi ham`, A('L25', 'tun') - .1, PE('L25') + .2, CX, 1300, { st: 'font-size:62px;color:var(--acc)' });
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
