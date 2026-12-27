// ===== "2 daqiqada do'kon Telegram bot" — 1 ovoz, 30 qator (script.md) =====
// Qator nomlari: L1..L30. PS('L5') boshi, PE('L5') oxiri, A('L5','so\'z') so'z boshi.
// Uslub: har qatorda BITTA asosiy vizual; kartalar bo'sh kelmaydi — ichida doim birinchi element bor.
urgu(['uxlayapsiz', 'sotyapti', 'ikki', 'telegram', 'yaratamiz', 'krossovka', 'tunda', 'qancha', 'boshqadan', 'kuttirmaydi', 'mahsulotni',
  'sonini', 'buyurtma', 'darrov', 'bitta', 'tasdiqlash', 'besh', 'birinchi', 'makefy.uz', 'kod', 'ikkinchi', 'bozor', "do'kon", "ko'rish",
  'hoziroq', 'uchinchi', 'botfather', 'token', 'nusxalab', 'osonroq', 'avtomatik', "to'rtinchi", "o'rnatish", 'soniyada', 'beshinchi',
  'mahsulotlaringizni', 'narxini', 'tayyor', 'sinab', 'buyurtmani', 'keldi', 'ishlayapti', 'havolasini', 'ochiq', 'makefybot', 'bepul']);
TXT.modes = ['pop', 'rise', 'slam', 'type'];   // o'qilishi oson kirishlar
TXT.exits = ['up', 'shrink'];
TXT.maxWords = 3;
// matn qatori kadrdan chiqmasin: 900 px dan keng bo'lsa shrift kichrayadi
add(() => GR.forEach(g => { if (g.lf || g.el.style.visibility !== 'visible' || !g.fit) return; g.lf = true;
  g.el.querySelectorAll('.ln').forEach(l => { const ws = [...l.children], w = ws.reduce((m, x) => m + x.offsetWidth + 22, 0); if (w > 900) ws.forEach(x => x.style.fontSize = parseFloat(getComputedStyle(x).fontSize) * 900 / w + 'px'); }); }));

// --- yordamchi: Makefy sayt ekranidan kesilgan bo'lak (karta) + yashil belgilash ramkalari ---
// crop: [x0,y0,x1,y1] — asl rasm (o.iw kenglik, standart 2160) koordinatalarida; hl: [[t, x0,y0,x1,y1], ...]
function scr(src, a, b, o) {
  const [x0, y0, x1, y1] = o.crop, W = o.w || 960, IW = o.iw || 2160, k = W / (x1 - x0), H = Math.round((y1 - y0) * k);
  const e = L(`<div style="width:${W}px;height:${H}px;border-radius:40px;overflow:hidden;background:#0f1330;box-shadow:0 40px 90px rgba(0,0,0,.35);outline:4px solid rgba(255,255,255,.10)"><img src="assets/img/${src}" style="position:absolute;left:${-x0 * k}px;top:${-y0 * k}px;width:${IW * k}px;max-width:none"></div>`);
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
const go = (n, th, kind = 'auto', d = .2) => { bgAt(PS(n) - d, th, kind); trSfx(PS(n) - d, kind === 'whip' ? 'whip' : 'blob'); };

const NARX = "350 000 so'm";
// bosadigan barmoq: t vaqtda (x,y) ga kelib bosadi
function tap(t0, x, y, par) {
  const e = L(`<div>${EM('1f446', 130)}</div>`, par || front), r = L('<div style="width:120px;height:120px;border-radius:50%;border:8px solid #3CE38A"></div>', par || front);
  add(t => {
    const i = eio(pr(t, t0 - .45, .4)), u = pr(t, t0 + .3, .25), d = Math.sin(pr(t, t0 - .05, .25) * Math.PI);
    e.style.opacity = cl(i * 2) * (1 - u); e.style.transform = `translate(${x - 65 + (1 - i) * 220}px,${y - 12 + (1 - i) * 260}px) scale(${1 - d * .18})`;
    const q = pr(t, t0, .4); r.style.opacity = q > 0 && q < 1 ? 1 - q : 0; r.style.transform = `translate(${x - 60}px,${y - 60}px) scale(${.4 + q * 1.4})`;
  });
  sfx(t0, 'tick', .7);
}
// telefon ichida o'z ekranimiz. html 414x896 o'lchamda yoziladi; ekran elementini qaytaradi
function dev(a, b, x, y, W, html, o = {}) {
  const H = W * 924 / 450, k = W * 414 / 450 / 414;
  const e = L(`<div style="width:${W}px;height:${H}px;filter:drop-shadow(0 50px 50px rgba(0,0,0,.32))"><div style="position:absolute;left:${W * 17 / 450}px;top:${H * 14 / 924}px;width:${414 * k}px;height:${896 * k}px;border-radius:${52 * k}px;overflow:hidden"><div class="sc" style="position:absolute;left:0;top:0;width:414px;height:896px;transform-origin:0 0;transform:scale(${k});font-family:Poppins">${html}</div></div><img src="assets/img/iphone_maket.png" style="position:absolute;inset:0;width:100%;height:100%"></div>`);
  add(t => { show(e, t, a, b, x, y, { kind: o.kind || 'up', din: .5 }); const i = eo5(pr(t, a, .8)); e.style.transform += ` perspective(1600px) rotateY(${lerp(o.ry || -30, 0, i) + Math.sin(t * .8) * 2}deg)`; });
  if (!o.mute) sfx(a, 'whoosh', .4);
  return e.querySelector('.sc');
}
// qulflangan ekran, tunda: ns = [[t, sarlavha, matn], ...] — bildirishnomalar tepadan qo'shiladi
function lock(a, b, x, y, W, ns, o = {}) {
  const s = dev(a, b, x, y, W, `<div style="position:absolute;inset:0;background:radial-gradient(circle at 70% 12%,#2b3a7a,#0b0f2a 60%)"></div><div style="position:absolute;top:92px;width:100%;text-align:center;color:#fff"><div style="font:600 24px Poppins;opacity:.8">${EM('1f319', 26)} Yarim tun</div><div style="font:800 104px/1.1 Poppins;letter-spacing:-3px">02:47</div></div>${ns.map(n =>
    `<div class="nt" style="position:absolute;left:16px;width:382px;height:112px;border-radius:26px;background:rgba(255,255,255,.95);display:flex;align-items:center;gap:14px;padding:0 18px;color:#111;opacity:0">${EM('1f6cd', 58)}<div style="font:700 25px/1.25 Poppins;letter-spacing:-.4px">${n[1]}<div style="font:600 21px/1.3 Poppins;color:#1F7A50">${n[2]}</div></div></div>`).join('')}`, o);
  const es = [...s.querySelectorAll('.nt')];
  add(t => es.forEach((n, i) => {
    const q = eb(pr(t, ns[i][0], .4)); let y0 = 300; for (let j = i + 1; j < ns.length; j++) y0 += 124 * eo(pr(t, ns[j][0], .35));
    n.style.opacity = cl(pr(t, ns[i][0], .12)); n.style.transform = `translateY(${y0 - (1 - q) * 70}px) scale(${lerp(.8, 1, q)})`;
  }));
  ns.forEach(n => sfx(n[0], 'ding', .4));
}
// do'kon ilovasi (chizilgan namuna): c = {see, plus, buy, done} vaqtlari
function shop(a, b, x, y, W, c, o = {}) {
  const cell = (em, n, p, id = '') => `<div ${id} style="background:#fff;border-radius:24px;height:226px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:5px solid transparent;font:700 23px Poppins;color:#111">${EM(em, 104)}<div>${n}</div><div style="color:#1F7A50;font-weight:800">${p}</div></div>`;
  const s = dev(a, b, x, y, W, `<div style="position:absolute;inset:0;background:#F1F2EF"></div><div style="position:absolute;left:0;right:0;top:0;height:138px;background:#1F7A50;color:#fff;font:800 32px Poppins;padding:72px 24px 0">${EM('1f6cd', 38)} Mening do'konim</div>
   <div class="gr" style="position:absolute;left:18px;right:18px;top:158px;display:grid;grid-template-columns:1fr 1fr;gap:14px">${cell('1f45f', 'Krossovka', '350 000', 'class="hit"')}${cell('1f455', 'Futbolka', '120 000')}${cell('1f457', "Ko'ylak", '280 000')}${cell('1f3a7', 'Quloqchin', '199 000')}</div>
   <div class="pd" style="position:absolute;left:0;right:0;top:138px;bottom:0;background:#fff;text-align:center;color:#111"><div style="margin:22px 22px 0;height:290px;border-radius:30px;background:#E6F2EB;display:flex;align-items:center;justify-content:center">${EM('1f45f', 210)}</div><div style="font:800 38px Poppins;margin-top:18px">Krossovka</div><div style="font:800 34px Poppins;color:#1F7A50">${NARX}</div>
   <div style="display:flex;justify-content:center;align-items:center;gap:34px;margin-top:16px;font:800 50px Poppins"><span style="width:74px;height:74px;border-radius:50%;background:#eee;line-height:70px">−</span><span class="q" style="width:50px">1</span><span style="width:74px;height:74px;border-radius:50%;background:#1F7A50;color:#fff;line-height:70px">+</span></div>
   <div class="by" style="margin:24px 22px 0;height:92px;border-radius:28px;background:#1F7A50;color:#fff;font:800 32px/92px Poppins">Buyurtma berish</div></div>
   <div class="ok" style="position:absolute;inset:0;background:#1F7A50;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;font:800 44px/1.2 Poppins;text-align:center">${EM('2705', 190)}<div>Buyurtma<br>qabul qilindi!</div></div>`, o);
  const h = s.querySelector('.hit'), pd = s.querySelector('.pd'), q = s.querySelector('.q'), by = s.querySelector('.by'), ok = s.querySelector('.ok');
  add(t => {
    h.style.borderColor = t > c.see - .1 ? '#3CE38A' : 'transparent';
    pd.style.transform = `translateX(${(1 - eo5(pr(t, c.see + .12, .4))) * 420}px)`;
    q.textContent = t >= c.plus ? 2 : 1; q.style.transform = `scale(${1 + .5 * (1 - pr(t, c.plus, .35)) * (t >= c.plus ? 1 : 0)})`; q.style.display = 'inline-block';
    by.style.transform = `scale(${1 - .08 * Math.sin(pr(t, c.buy - .05, .25) * Math.PI)})`;
    const z = pr(t, c.buy + .18, .4); ok.style.clipPath = `circle(${eio(z) * 1050}px at 207px 780px)`;
  });
  // barmoq: ekran koordinatasi -> kadr
  const k = W / 450, X = sx => x - W / 2 + (17 + sx) * k, Y = sy => y - W * 924 / 900 + (14 + sy) * k;
  tap(c.see, X(107), Y(300)); tap(c.plus, X(292), Y(636)); tap(c.buy, X(207), Y(745)); sfx(c.buy + .25, 'ding', .55);
}
// admin uchun buyurtma xabari; o.ok — "Tasdiqlash" bosiladigan vaqt
function order(a, b, x, y, t0, o = {}) {
  const e = L(`<div class="chat" style="width:900px"><div class="hd"><div class="av">${EM('1f6cd', 54)}</div><div>Mening do'konim<small>Telegram bot</small></div></div><div class="bd" style="min-height:0"><div class="or" style="background:#fff;border-radius:34px;padding:30px 36px;font:600 44px/1.45 Poppins;color:#111;box-shadow:0 6px 16px rgba(0,0,0,.06)"><div style="font-weight:800;font-size:50px">${EM('1f514', 54)} Yangi buyurtma!</div><div>${EM('1f45f', 50)} Krossovka × 2</div><div>${EM('1f4b5', 50)} <b style="color:#1F7A50">700 000 so'm</b></div></div><div style="display:flex;gap:18px"><div class="ys" style="flex:1.25;text-align:center;border-radius:28px;padding:26px 0;font:800 40px Poppins;background:#1F7A50;color:#fff;white-space:nowrap">Tasdiqlash</div><div class="no" style="flex:1;text-align:center;border-radius:28px;padding:26px 0;font:700 40px Poppins;background:#E4E5E1;color:#555;white-space:nowrap">Bekor qilish</div></div></div></div>`);
  const or = e.querySelector('.or'), ys = e.querySelector('.ys'), no = e.querySelector('.no');
  let done = false;
  add(t => {
    show(e, t, a, b, x, y, { kind: o.kind || 'zin', din: .45 });
    const q = pr(t, t0, .4); or.style.transform = `scale(${lerp(.9, 1, eb(q))})`;
    if (o.ok) { const d = t >= o.ok; if (d !== done) { done = d; ys.innerHTML = d ? `${EM('2705', 46)} Tasdiqlandi` : 'Tasdiqlash'; }
      const z = eo(pr(t, o.ok, .3)); no.style.opacity = 1 - z; no.style.flex = `${1 - z} 1 0px`; no.style.overflow = 'hidden'; ys.style.transform = `scale(${1 - .07 * Math.sin(pr(t, o.ok - .05, .25) * Math.PI)})`; }
  });
  sfx(t0, 'ding', .6); if (o.ok) { tap(o.ok, x - 20, y + 200); sfx(o.ok + .1, 'cash', .4); }
}

// L1 · hook: siz uxlayapsiz, buyurtmalar tushyapti
bgAt(0, 'navy');
textY(0, 300);
lock(-1, PE('L1') + .05, CX, 1210, 640, [[-.5, 'Yangi buyurtma!', "Krossovka · 350 000 so'm"], [A('L1', "do'koningiz"), 'Yangi buyurtma!', "Ko'ylak · 280 000 so'm"], [A('L1', 'esa') + .1, 'Yangi buyurtma!', "Futbolka · 120 000 so'm"], [A('L1', 'sotyapti') + .1, 'Yangi buyurtma!', "Quloqchin · 199 000 so'm"]], { mute: true });
// L2 · do'kon Telegram bot yaratamiz
go('L2', 'green');
textY(PS('L2') - .1, 340);
scr('dokon_karta.png', PS('L2') - .1, PE('L2') + .1, { iw: 840, crop: [6, 6, 834, 800], w: 920, y: 1160 });
// L3 · Instagramda krossovka sotasiz
go('L3', 'light');
textY(PS('L3') - .1, 300);
{ const e = L(`<div style="width:760px;border-radius:44px;background:#fff;box-shadow:0 40px 90px rgba(0,0,0,.22);overflow:hidden;color:#111"><div style="display:flex;align-items:center;gap:20px;padding:26px 32px;font:700 40px Poppins">${EM('1f6cd', 64)} mening_dokonim</div><div style="height:560px;background:linear-gradient(135deg,#F9A45C,#E1306C 55%,#7B3FE4);display:flex;align-items:center;justify-content:center">${EM('1f45f', 330)}</div><div style="padding:26px 32px 34px;font:700 40px Poppins;display:flex;justify-content:space-between"><span>${EM('2764', 52)} <span class="lk">0</span></span><span>${EM('1f4ac', 52)} Narxi?</span></div></div>`);
  const lk = e.querySelector('.lk'), a = PS('L3') - .1;
  add(t => { show(e, t, a, PE('L3') + .1, CX, 1130, { kind: 'zin', din: .5 }); lk.textContent = Math.round(248 * eo(pr(t, a + .3, 1.8))); }); sfx(a, 'whoosh', .4); }
// L4–L5 · tundagi savol -> mijoz ketdi
go('L4', 'navy');
textY(PS('L4') - .1, 330);
kChat('1f60a', PS('L4') - .1, PE('L5') + .1, CX, 1120, 'Mijoz', [
  [PS('L4') - .1, `Assalomu alaykum! ${EM('1f44b', 46)}`],
  [A('L4', 'bu') - .1, `Bu krossovka qancha? ${EM('1f45f', 46)}`],
  [A('L5', 'javob') - .1, `Aloo? ${EM('1f440', 46)}`],
  [A('L5', 'boshqadan') - .1, `Mayli, boshqadan oldim`]]).querySelector('small').textContent = 'tunda, 02:47';
selBox(`${EM('1f634', 60)} Siz uxlayapsiz`, A('L5', "uyg'onib") - .1, PE('L5') + .1, CX, 1610, { st: 'font-size:58px', kind: 'up' });
// L6 · Telegram bot kuttirmaydi
go('L6', 'green');
textY(PS('L6') - .1, 360);
obj('../poza/B04.png', 780, PS('L6') - .1, PE('L6') + .1, CX, 1130, { from: [0, 1300], rot: 12, color: true, orbit: false });
selBox(`${EM('26a1', 58)} Darrov javob beradi`, A('L6', 'hech') - .1, PE('L6') + .1, CX, 1640, { st: 'font-size:58px;background:var(--bg0)', kind: 'up' });
// L7 · mahsulot -> soni -> buyurtma
go('L7', 'light');
textY(PS('L7') - .1, 270);
shop(PS('L7') - .15, PE('L7') + .25, CX, 1180, 640, { see: A('L7', "ko'radi"), plus: A('L7', 'tanlaydi'), buy: A('L7', 'beradi') });
// L8–L9 · buyurtma sizga keladi -> tasdiqlash
go('L8', 'navy', 'auto', .2);
textY(PS('L8') - .1, 340);
order(PS('L8') - .05, PE('L9') + .35, CX, 1130, A('L8', 'darrov') - .1, { ok: A('L9', 'tasdiqlash') });
// L10 · besh qadam
go('L10', 'green');
textY(PS('L10') - .1, 400);
obj('../poza/U04.png', 760, PS('L10') - .1, A('L10', 'hammasi') - .15, CX, 1200, { from: [0, 1300], rot: 10, color: true, orbit: false });
[['1f310', 'makefy.uz'], ['1f3ea', 'Bozor'], ['1f511', 'Token'], ['1f680', "O'rnatish"], ['1f45f', 'Mahsulotlar']].forEach(([em, n], i) => {
  const a = A('L10', 'hammasi') + i * .16;
  const e = L(`<div style="width:760px;height:150px;border-radius:40px;background:#fff;color:#111;display:flex;align-items:center;gap:30px;padding:0 36px;font:800 56px Poppins;box-shadow:0 20px 40px rgba(0,0,0,.18)"><div style="width:92px;height:92px;border-radius:50%;background:#1D7A4F;color:#fff;font:800 52px/92px Poppins;text-align:center">${i + 1}</div><div style="flex:1">${n}</div>${EM(em, 80)}</div>`);
  add(t => show(e, t, a, PE('L10') + .2, CX, 760 + i * 178, { kind: i % 2 ? 'right' : 'left', din: .45 })); sfx(a + .1, 'pop', .45);
});
// L11–L12 · 1-qadam
go('L11', 'light');
textY(PS('L11') - .1, 1640);
step(1, PS('L11') - .1, PE('L12') + .1);
phone(PS('L11') - .1, PE('L12') + .1, { screen: 'register_mobile.png', y: 900, w: 480 });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L11', 'makefy.uz') - .1, PE('L12') + .1, 290, 1310, { st: 'background:var(--bg0)', kind: 'left' });
selBox(`${EM('274c', 50)} Kod shart emas`, A('L12', 'kod') - .1, PE('L12') + .1, 700, 520, { st: 'background:var(--bg0);font-size:54px;color:var(--acc)', kind: 'right' });
// L13 · 2-qadam: Bozor
go('L13', 'navy');
textY(PS('L13') - .1, 1540);
step(2, PS('L13') - .1, PE('L13') + .1);
scr('market.png', PS('L13') - .05, PE('L13') + .1, { crop: [0, 130, 400, 740], w: 660, y: 870, hl: [[A('L13', 'bozor') - .1, 28, 585, 376, 640]] });
// L14 · Do'kon botini tanlash -> Ko'rish
go('L14', 'light', 'whip', .15);
textY(PS('L14') - .1, 1640);
scr('dokon_karta.png', PS('L14') - .15, PE('L14') + .15, { iw: 840, crop: [0, 0, 840, 1284], w: 800, y: 850, hl: [[A('L14', "do'kon") + .1, 45, 822, 305, 882], [A('L14', "ko'rish") - .1, 45, 1114, 795, 1241]] });
tap(A('L14', 'bosing'), 838, 1350);
// L15 · Hoziroq o'rnatish
go('L15', 'navy', 'whip', .15);
textY(PS('L15') - .1, 1560);
scr('dokon_mobil.png', PS('L15') - .15, PE('L15') + .1, { iw: 1290, crop: [40, 375, 1250, 1245], w: 960, y: 840, hl: [[A('L15', 'hoziroq') - .1, 99, 1055, 647, 1187]] });
tap(A('L15', 'bosing'), 60 + (600 - 40) * 960 / 1210, 840 - 345 + (1135 - 375) * 960 / 1210);
// L16 · 3-qadam: BotFather
go('L16', 'light');
textY(PS('L16') - .1, 1540);
step(3, PS('L16') - .1, PE('L16') + .1);
obj('3d_telegram.png', 560, PS('L16') - .1, PE('L16') + .1, CX, 790, { from: [0, -1300], rot: -30, color: true });
selBox(`${EM('1f50e', 56)} @BotFather`, A('L16', 'botfather') - .1, PE('L16') + .1, CX, 1230, { st: 'font-size:66px;background:var(--bg0);color:#2AABEE', kind: 'up' });
// L17 · newbot -> nom -> token
go('L17', 'navy', 'whip', .15);
textY(PS('L17') - .1, 300);
kChat('1f916', PS('L17') - .15, PE('L17') + .15, CX, 1150, 'BotFather', [
  [PS('L17') + .1, '/newbot', true],
  [A('L17', 'nom') - .35, 'Telegram botingizga nom bering'],
  [A('L17', 'bering') - .05, "Mening do'konim", true],
  [A('L17', 'token') - .1, `${EM('2705', 40)} Tayyor! Token:<br><b>7712345678:AAH-xxxx</b>`]]);
// L18 · token -> Makefy
go('L18', 'green', 'whip', .15);
textY(PS('L18') - .1, 1400);
{ const a = PS('L18') - .15, b = PE('L18') + .1, k = 940 / 680;
  scr('kino_token.png', a, b, { crop: [715, 470, 1395, 790], w: 940, y: 840, hl: [[A('L18', 'makefy') - .1, 733, 571, 1395, 629]] });
  // maydonga token yoziladi (o'z ustki yozuvimiz)
  const e = stage.lastChild, inp = L(`<div style="position:absolute;left:${22 * k}px;top:${105 * k}px;width:${640 * k}px;height:${48 * k}px;background:rgb(26,26,52);color:#fff;font:600 ${25 * k}px/${48 * k}px Poppins;padding-left:${14 * k}px"></div>`, e);
  const tk = '7712345678:AAH-xxxxxxxx', t0 = A('L18', 'makefy') + .1;
  add(t => { const n = Math.floor(pr(t, t0, .5) * tk.length); inp.style.opacity = n ? 1 : 0; inp.textContent = tk.slice(0, n); }); sfx(t0, 'key', .5); }
// L19 · avtomatik
go('L19', 'navy', 'whip', .15);
textY(PS('L19') - .1, 1420);
scr('kino_token.png', PS('L19') - .15, PE('L19') + .1, { crop: [940, 790, 1625, 965], w: 940, y: 700, hl: [[A('L19', 'avtomatik') - .1, 962, 900, 1602, 942]] });
selBox(`${EM('2705', 58)} Token kerak emas`, A('L19', 'yaratishni') - .1, PE('L19') + .1, CX, 1050, { st: 'font-size:60px;color:var(--acc)' });
// L20 · 4-qadam
go('L20', 'light');
textY(PS('L20') - .1, 1400);
step(4, PS('L20') - .1, PE('L20') + .1);
selBox(`${EM('1f680', 68)} BOTNI O'RNATISH`, PS('L20') + .1, PE('L20') + .1, CX, 860, { st: 'font-size:76px;background:var(--acc);color:#fff;border-radius:60px;padding:44px 60px', kind: 'pop' });
tap(A('L20', 'bosing'), 800, 915);
// L21 · ishga tushdi
go('L21', 'green', 'auto', .15);
textY(PS('L21') - .1, 360);
obj('../poza/B07.png', 780, PS('L21') - .1, PE('L21') + .1, CX, 1130, { from: [0, 1300], rot: 15, color: true, orbit: false });
selBox(`${EM('1f7e2', 52)} Ishlayapti`, A('L21', 'ishga') - .1, PE('L21') + .1, CX, 1650, { st: 'font-size:60px;background:var(--bg0)', kind: 'up' });
// L22–L23 · 5-qadam: mahsulot qo'shish
go('L22', 'light');
textY(PS('L22') - .1, 1590);
step(5, PS('L22') - .1, PE('L23') + .1);
{ const a = PS('L22') - .1, b = PE('L23') + .1, fld = (l, c) => `<div style="font:600 32px Poppins;color:#666;margin-bottom:-10px">${l}</div><div class="f ${c}" style="height:104px;border-radius:26px;background:#fff;border:5px solid #ddd;font:700 48px/92px Poppins;color:#111;padding:0 28px"></div>`;
  const e = L(`<div class="chat" style="width:880px"><div class="hd"><div class="av">${EM('1f6cd', 54)}</div><div>Yangi mahsulot<small>Mening do'konim</small></div></div><div class="bd" style="min-height:0"><div style="height:270px;border-radius:30px;background:#E6F2EB;display:flex;align-items:center;justify-content:center"><div class="im">${EM('1f45f', 210)}</div></div>${fld('Nomi', 'n')}${fld('Narxi', 'p')}<div class="ad" style="margin-top:8px;text-align:center;border-radius:28px;padding:26px 0;font:800 46px Poppins;background:#1F7A50;color:#fff">Qo'shish</div></div></div>`);
  const n = e.querySelector('.n'), p = e.querySelector('.p'), im = e.querySelector('.im'), ad = e.querySelector('.ad'), tn = A('L23', 'nomini') - .05, tp = A('L23', 'narxini') - .05, td = A('L23', 'tayyor');
  const ty = (el, s, t, t0) => { const c = Math.floor(pr(t, t0, .55) * s.length); el.textContent = s.slice(0, c); el.style.borderColor = t >= t0 ? '#3CE38A' : '#ddd'; };
  let dn = false;
  add(t => { show(e, t, a, b, CX, 890, { kind: 'up', din: .5 }); ty(n, 'Krossovka', t, tn); ty(p, NARX, t, tp); im.style.transform = `scale(${eb(pr(t, PS('L22') + .25, .4))})`;
    ad.style.transform = `scale(${1 - .06 * Math.sin(pr(t, td - .05, .25) * Math.PI)})`; const d = t >= td + .05; if (d !== dn) { dn = d; ad.innerHTML = d ? `${EM('2705', 50)} Qo'shildi` : "Qo'shish"; } });
  sfx(a, 'whoosh', .4); sfx(tn, 'key', .5); sfx(tp, 'key', .5); sfx(td + .1, 'ding', .5); tap(td, CX, 1290); }
// L24 · Telegramda birinchi buyurtma
go('L24', 'navy');
textY(PS('L24') - .1, 270);
shop(PS('L24') - .15, PE('L24') + .15, CX, 1180, 640, { see: A('L24', 'sinab') + .1, plus: A('L24', 'birinchi') + .2, buy: A('L24', 'bering') - .25 }, { kind: 'left', ry: 30 });
// L25 · buyurtma keldi
go('L25', 'green', 'auto', .15);
textY(PS('L25') - .1, 340);
order(PS('L25') - .1, PE('L25') + .15, CX, 1130, A('L25', 'keldi') - .1, { kind: 'drop' });
coins(A('L25', 'keldi') + .1, CX, 1100, 10);
// L26 · havola profilga
go('L26', 'light');
textY(PS('L26') - .1, 330);
{ const a = PS('L26') - .1, b = PE('L26') + .1, th = A('L26', "qo'ying") - .15;
  const e = L(`<div style="width:860px;border-radius:44px;background:#fff;box-shadow:0 40px 90px rgba(0,0,0,.22);color:#111;padding:44px 44px 48px"><div style="display:flex;align-items:center;gap:36px"><div style="width:200px;height:200px;border-radius:50%;padding:10px;background:linear-gradient(135deg,#F9A45C,#E1306C 55%,#7B3FE4)"><div style="width:100%;height:100%;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center">${EM('1f45f', 110)}</div></div><div style="font:800 46px/1.3 Poppins">mening_dokonim<div style="font:500 36px Poppins;color:#666">Krossovka va kiyimlar</div></div></div><div class="lnk" style="margin-top:36px;border-radius:28px;background:#E6F2EB;color:#1F7A50;padding:30px 34px;font:800 46px Poppins;white-space:nowrap;border:6px solid #3CE38A">${EM('1f517', 54)} Telegram do'konim</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:30px">${['1f45f', '1f455', '1f457'].map(c => `<div style="height:210px;border-radius:22px;background:#F1F2EF;display:flex;align-items:center;justify-content:center">${EM(c, 120)}</div>`).join('')}</div></div>`);
  const l = e.querySelector('.lnk'); add(t => { show(e, t, a, b, CX, 1130, { kind: 'zin', din: .5 }); const q = pr(t, A('L26', 'instagram') + .1, .4); l.style.opacity = cl(q * 3); l.style.transform = `scale(${lerp(.5, 1, eb(q))})`; });
  sfx(a, 'whoosh', .4); sfx(A('L26', 'instagram') + .1, 'pop', .6); tap(th, 800, 1110); }
// L27 · tunda ham ochiq (hook'ga qaytish)
go('L27', 'navy', 'circle');
textY(PS('L27') - .1, 300);
{ const s = PS('L27'); lock(s - .15, PE('L27') + .1, CX, 1210, 640, [[s + .1, 'Yangi buyurtma!', "Krossovka · 350 000 so'm"], [A('L27', 'tunda'), 'Yangi buyurtma!', "Futbolka · 120 000 so'm"], [A('L27', 'ochiq'), "Do'kon ochiq", 'Telegram bot ishlayapti']]); }
// L28–L29 · makefy.uz / @makefybot
go('L28', 'green');
textY(PS('L28') - .1, 340);
phone(PS('L28') - .1, PE('L29') + .1, { screen: 'register_mobile.png' });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L28', 'makefy.uz') - .1, PE('L29') + .1, 330, 700, { st: 'background:var(--bg0)', kind: 'left' });
selBox(`${EM('1f50e', 54)} @makefybot`, A('L29', 'makefybot') - .1, PE('L29') + .1, 700, 1640, { st: 'background:var(--bg0);color:#fff', kind: 'right' });
// L30 · boshlash bepul
go('L30', 'navy');
textY(PS('L30') - .1, 420);
obj('../poza/B03.png', 780, PS('L30') - .1, PE('L30') + .1, CX, 1180, { from: [0, 1300], rot: 12, color: true, orbit: false });
endCard(PE('L30') + .35);
