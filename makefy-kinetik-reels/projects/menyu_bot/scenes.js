// ===== "2 daqiqada kafe uchun menyu Telegram bot" — 1 ovoz, 31 qator (script.md) =====
// Qator nomlari: L1..L31. PS('L5') boshi, PE('L5') oxiri, A('L5','so\'z') so'z boshi.
// Uslub: har qatorda BITTA asosiy vizual, matn tepada yoki pastda alohida joyda — aniq va o'qiladigan.
urgu(['ikki', 'menyu', 'menyuni', 'menyuda', 'kod', 'dasturchi', 'kafengiz', 'savol', 'lavash', 'javob', 'telegram', 'narxlar',
  'besh', 'birinchi', 'makefy.uz', 'daqiqa', 'ikkinchi', 'bozor', "ko'rish", 'uchinchi', 'botfather', 'token', 'nusxalab',
  'avtomatik', "to'rtinchi", "o'rnatish", 'soniya', 'taomlaringizni', 'yigirma', 'sinab', 'tamom', 'telefonida', 'havolasini',
  'yopiq', 'ochiq', 'hozir', 'makefybot', 'bepul']);
TXT.modes = ['pop', 'rise', 'slam', 'type'];   // o'qilishi oson kirishlar
TXT.exits = ['up', 'shrink'];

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
// chat, avatar bilan (kafe)
const kChat = (ic, ...a) => { const e = chat(...a); e.querySelector('.av').innerHTML = EM(ic, 54); return e; };
// menyu kartasi: rows = [[t, emoji, nom, narx], ...]; o.hl = [t, qator] — yashil belgilash; o.sub — sarlavha ostidagi yozuv
function menyu(a, b, x, y, rows, o = {}) {
  const e = L(`<div class="chat" style="width:${o.w || 860}px"><div class="hd"><div class="av">${EM('1f37d', 54)}</div><div>${o.title || 'Kafe menyusi'}<small>${o.sub || 'menyu'}</small></div></div><div class="bd" style="min-height:0">${rows.map(r =>
    `<div class="mr" style="display:flex;align-items:center;gap:26px;background:#fff;border-radius:30px;padding:20px 28px;font:700 46px Poppins;color:#111;box-shadow:0 6px 16px rgba(0,0,0,.06);border:6px solid transparent">${EM(r[1], 80)}<span style="flex:1">${r[2]}</span><span class="pz" style="color:#1F7A50;font-weight:800;white-space:nowrap">${r[3]}</span></div>`).join('')}</div></div>`);
  const rs = [...e.querySelectorAll('.mr')], pz = [...e.querySelectorAll('.pz')];
  add(t => {
    show(e, t, a, b, x, y, { kind: o.kind || 'up', din: .5 });
    rs.forEach((r, i) => {
      const k = eo5(pr(t, rows[i][0], .4)); r.style.opacity = k; r.style.transform = `translateX(${(1 - k) * 120}px)`;
      if (o.price) { const q = pr(t, o.price + i * .1, .35); pz[i].style.opacity = q > 0 ? 1 : 0; pz[i].style.transform = `scale(${lerp(.4, 1, eb(q))})`; pz[i].style.display = 'inline-block'; }
      if (o.hl && o.hl[1] === i) r.style.borderColor = `rgba(60,227,138,${pr(t, o.hl[0], .25)})`;
    });
  });
  sfx(a, 'whoosh', .4); rows.forEach(r => sfx(r[0], 'pop', .45)); if (o.price) sfx(o.price, 'ding', .4);
  return e;
}
const go = (n, th, kind = 'auto', d = .3) => { bgAt(PS(n) - d, th, kind); trSfx(PS(n) - d, kind === 'whip' ? 'whip' : 'blob'); };
const mLavash = ['1f37d', 'Lavash', '25 000'], mBurger = ['1f354', 'Burger', '30 000'], mPitsa = ['1f355', 'Pitsa', '60 000'], mKofe = ['2615', 'Kofe', '12 000'];

// L1 · hook
bgAt(0, 'green');
textY(0, 430);
menyu(PS('L1') + .05, PE('L1') + .1, CX, 1240, [[PS('L1') + .3, ...mLavash], [PS('L1') + .5, ...mBurger], [PS('L1') + .7, ...mPitsa], [PS('L1') + .9, ...mKofe]], { sub: 'Telegram bot' });
// L2 · kod ham, dasturchi ham kerak emas
go('L2', 'dark');
textY(PS('L2') - .1, 560);
selBox(`${EM('274c', 64)} Kod yozish`, A('L2', 'kod') - .1, PE('L2') + .2, CX, 1130, { st: 'font-size:68px', kind: 'left' });
selBox(`${EM('274c', 64)} Dasturchi`, A('L2', 'dasturchi') - .1, PE('L2') + .2, CX, 1350, { st: 'font-size:68px', kind: 'right' });
// L3 · kichkina kafe
go('L3', 'light');
textY(PS('L3') - .1, 430);
obj('../poza/U02.png', 760, PS('L3') + .1, PE('L3') + .2, CX, 1200, { from: [0, 1300], rot: 10, color: true, orbit: false });
selBox(`${EM('2615', 60)} Sizning kafengiz`, A('L3', 'kafengiz') - .1, PE('L3') + .2, CX, 1690, { st: 'font-size:62px;background:var(--bg0)', kind: 'up' });
// L4–L5 · bir xil savollar
go('L4', 'navy');
textY(PS('L4') - .1, 330);
kChat('1f4ac', PS('L4'), PE('L5') + .15, CX, 1130, 'Mijozlar', [
  [A('L4', 'bir') - .1, `Assalomu alaykum!`],
  [A('L5', 'menyuda') - .1, `Menyuda nima bor? ${EM('1f914', 46)}`],
  [A('L5', 'lavash') - .1, `Lavash qancha turadi?`]]).querySelector('small').textContent = 'har kuni';
// L6 · qayta-qayta javob
go('L6', 'light', 'whip', .15);
textY(PS('L6') - .1, 330);
kChat('1f62a', PS('L6'), PE('L6') + .2, CX, 1130, 'Siz', [
  [A('L6', 'har') - .1, 'Lavash 25 000', true],
  [A('L6', 'qayta') - .1, 'Lavash 25 000', true],
  [A('L6', 'javob') - .1, `Lavash 25 000 ${EM('1f62a', 46)}`, true]]).querySelector('small').textContent = 'yana javob yozyapsiz…';
// L7 · endi buni Telegram bot qiladi
go('L7', 'green');
textY(PS('L7') - .1, 430);
obj('../poza/B04.png', 780, PS('L7') + .1, PE('L7') + .2, CX, 1240, { from: [0, 1300], rot: 12, color: true, orbit: false });
// L8 · mijoz botga kiradi -> menyuni ochadi
go('L8', 'light');
textY(PS('L8') - .1, 330);
kChat('1f37d', PS('L8'), PE('L8') + .1, CX, 1130, 'Kafe', [
  [A('L8', 'telegram') - .1, '/start', true],
  [A('L8', 'kiradi') - .1, `Xush kelibsiz! ${EM('1f44b', 46)}<div class="kb"><b>${EM('1f4d6', 38)} Menyuni ochish</b></div>`]]);
// L9 · taomlar va narxlar
go('L9', 'light', 'cut', .1);
textY(PS('L9') - .05, 330);
{ const s = PS('L9');
  menyu(s, PE('L9') + .2, CX, 1130, [[s + .1, ...mLavash], [s + .2, ...mBurger], [s + .3, ...mPitsa], [s + .4, ...mKofe]], { sub: 'Telegram bot', price: A('L9', 'narxlar') - .1, kind: 'zin' }); }
// L10 · besh qadam
go('L10', 'green');
textY(PS('L10') - .1, 460);
obj('../poza/B02.png', 740, PS('L10'), A('L10', 'hammasi') - .15, CX, 1240, { from: [0, 1300], rot: 10, color: true, orbit: false });
numBox([[A('L10', 'besh') - .1, 5, 'qadam']], A('L10', 'besh') - .2, PE('L10') + .2, CX, 1200);
// L11–L12 · 1-qadam
go('L11', 'light');
textY(PS('L11') - .1, 1640);
step(1, PS('L11'), PE('L12') + .2);
phone(PS('L11') + .1, PE('L12') + .2, { screen: 'register_mobile.png', y: 900, w: 460 });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L11', 'makefy.uz') - .1, PE('L12') + .2, 290, 1330, { st: 'background:var(--bg0)', kind: 'left' });
selBox(`${EM('26a1', 54)} 1 daqiqa`, A('L12', 'bir') - .1, PE('L12') + .2, 800, 520, { st: 'background:var(--bg0);color:var(--acc)', kind: 'right' });
// L13 · 2-qadam: Bozor
go('L13', 'navy');
textY(PS('L13') - .1, 1560);
step(2, PS('L13'), PE('L13') + .15);
scr('market.png', PS('L13') + .1, PE('L13') + .15, { crop: [0, 130, 400, 740], w: 640, y: 870, hl: [[A('L13', 'bozor') - .1, 28, 585, 376, 640]] });
// L14 · Kafe botini tanlash -> Ko'rish
go('L14', 'light', 'whip', .15);
textY(PS('L14') - .1, 1620);
scr('market_kafe.png', PS('L14') - .05, PE('L14') + .2, { crop: [190, 628, 640, 1350], w: 700, y: 820, hl: [[A('L14', 'kafe') - .1, 222, 1112, 540, 1150], [A('L14', "ko'rish") - .1, 226, 1265, 602, 1327]] });
// L15 · 3-qadam
go('L15', 'dark');
textY(PS('L15') - .1, 1500);
step(3, PS('L15'), PE('L15') + .15);
obj('3d_telegram.png', 520, PS('L15') + .1, PE('L15') + .15, CX, 860, { from: [0, -1300], rot: -30, color: true });
// L16–L17 · BotFather
go('L16', 'light');
textY(PS('L16') - .1, 330);
chat(PS('L16'), PE('L17') + .2, CX, 1190, 'BotFather', [
  [A('L16', 'yangi') - .1, '/newbot', true],
  [A('L17', 'telegram') - .1, 'Botingizga nom bering'],
  [A('L17', 'nom') + .1, 'Mening Kafem', true],
  [A('L17', 'token') - .1, `${EM('2705', 40)} Tayyor! Token:<br><b>7712345678:AAH-xxxxxxxx</b>`]]).querySelector('.av').innerHTML = EM('1f916', 54);
// L18 · token -> Makefy
go('L18', 'green', 'whip', .15);
textY(PS('L18') - .1, 1450);
scr('kino_token2.png', PS('L18') - .05, PE('L18') + .15, { crop: [715, 470, 1395, 790], w: 1000, y: 820, hl: [[A('L18', 'makefy') - .1, 733, 571, 1395, 629]] });
// L19 · avtomatik
go('L19', 'navy', 'whip', .15);
textY(PS('L19') - .1, 1500);
scr('kino_token.png', PS('L19') - .05, PE('L19') + .2, { crop: [940, 790, 1625, 965], w: 1000, y: 700, hl: [[A('L19', 'avtomatik') - .1, 962, 900, 1602, 942]] });
selBox(`${EM('2705', 58)} Token kerak emas`, A('L19', 'yaratishni') - .1, PE('L19') + .2, CX, 1040, { st: 'font-size:60px;color:var(--acc)' });
// L20 · 4-qadam
go('L20', 'light');
textY(PS('L20') - .1, 1400);
step(4, PS('L20'), PE('L20') + .15);
selBox(`${EM('1f680', 64)} BOTNI O'RNATISH`, A('L20', 'botni') - .1, PE('L20') + .15, CX, 860, { st: 'font-size:68px;background:var(--acc);color:#fff;border-radius:60px;padding:34px 64px', kind: 'pop' });
// L21 · ishga tushdi
go('L21', 'green', 'auto', .15);
textY(PS('L21') - .1, 430);
obj('../poza/B07.png', 740, A('L21', 'telegram') - .2, PE('L21') + .2, CX, 1180, { from: [0, 1300], rot: 15, color: true, orbit: false });
selBox(`${EM('1f7e2', 52)} Ishlayapti`, A('L21', 'ishga') - .1, PE('L21') + .2, CX, 1680, { st: 'font-size:60px;background:var(--bg0)', kind: 'up' });
// L22–L23 · 5-qadam: taom + narx
go('L22', 'light');
textY(PS('L22') - .1, 1560);
step(5, PS('L22'), PE('L23') + .1);
menyu(PS('L22') + .15, PE('L23') + .1, CX, 850, [[A('L23', 'lavash') - .1, '1f37d', 'Lavash', "25 000 so'm"]], { title: "Taom qo'shish", sub: 'nomi va narxi', price: A('L23', 'yigirma') - .1, hl: [A('L23', "so'm"), 0] });
// L24 · Telegramda sinash
go('L24', 'navy');
textY(PS('L24') - .1, 330);
kChat('1f37d', PS('L24'), PE('L24') + .1, CX, 1130, 'Mening Kafem', [
  [A('L24', 'sinab') - .1, '/start', true],
  [A('L24', "ko'ring") - .1, `Xush kelibsiz! ${EM('1f44b', 46)}<div class="kb"><b>${EM('1f4d6', 38)} Menyuni ochish ${EM('1f446', 38)}</b></div>`]]);
// L25 · tamom
go('L25', 'green', 'auto', .15);
textY(PS('L25') - .1, 330);
{ const s = PS('L25');
  menyu(s, PE('L25') + .2, CX, 1130, [[s + .1, ...mLavash], [s + .2, ...mBurger], [s + .3, ...mPitsa], [s + .4, ...mKofe]], { title: 'Mening Kafem', sub: 'Telegram bot', kind: 'zin' }); }
// L26 · havolani kanalga
go('L26', 'light');
textY(PS('L26') - .1, 380);
broadcast(PS('L26'), PE('L26') + .2, { y: 1160, n: 8, r: 350, send: A('L26', 'kanalingizga') - .1, users: A('L26', 'havolasini') - .1, icon: '1f517' });
// L27 · kafe yopiq, menyu ochiq
go('L27', 'navy', 'circle');
textY(PS('L27') - .1, 430);
selBox(`${EM('1f319', 70)} Kafe yopiq`, A('L27', 'kafe') - .05, PE('L27') + .2, CX, 1020, { st: 'font-size:72px', kind: 'left' });
selBox(`${EM('1f7e2', 62)} Menyu ochiq`, A('L27', 'menyu') - .1, PE('L27') + .2, CX, 1270, { st: 'font-size:72px;color:var(--acc)', kind: 'right' });
// L28 · hozir sinab ko'ring
go('L28', 'light', 'whip', .15);
textY(PS('L28') - .1, 1540);
obj('../poza/U04.png', 780, PS('L28'), PE('L28') + .2, CX, 800, { from: [0, -1300], rot: -12, color: true, orbit: false });
// L29–L30 · makefy.uz / @makefybot
go('L29', 'green');
textY(PS('L29') - .1, 380);
phone(PS('L29') - .1, PE('L30') + .2, { screen: 'register_mobile.png' });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L29', 'makefy.uz') - .1, PE('L30') + .2, 330, 700, { st: 'background:var(--bg0)', kind: 'left' });
selBox(`${EM('1f50e', 54)} @makefybot`, A('L30', 'makefybot') - .1, PE('L30') + .2, 700, 1640, { st: 'background:var(--bg0);color:#2AABEE', kind: 'right' });
// L31 · boshlash bepul
go('L31', 'dark');
textY(PS('L31') - .1, 960);
endCard(PE('L31') + .35);
