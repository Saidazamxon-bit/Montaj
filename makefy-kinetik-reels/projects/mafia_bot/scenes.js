// ===== "2 daqiqada guruh uchun Mafia Telegram bot" — 1 ovoz, 29 qator (script.md) =====
// Qator nomlari: L1..L29. PS('L5') boshi, PE('L5') oxiri, A('L5','so\'z') so'z boshi.
urgu(['ikki', 'shaxsiy', 'mafia', 'kod', 'dasturchi', 'nima', 'guruhga', 'yashirincha', 'doktor', 'komissar', 'kechasi', 'qurbonini',
  'kunduzi', 'ovoz', 'topa', 'besh', 'birinchi', 'makefy.uz', 'daqiqa', 'ikkinchi', 'bozor', "ko'rish", 'uchinchi', 'botfather',
  'token', 'nusxalab', 'avtomatik', "to'rtinchi", "o'rnatish", 'soniya', 'beshinchi', 'guruhingizga', 'boshlash', 'tamom',
  'jonli', 'hozir', 'makefybot', 'bepul', 'telegram']);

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
// guruh chati (avatar — o'yin)
const gChat = (ic, ...a) => { const e = chat(...a); e.querySelector('.av').innerHTML = EM(ic, 54); e.querySelector('.hd small').textContent = 'guruh'; return e; };
const PL = ['Ali', 'Dilnoza', 'Sardor', 'Malika', 'Jasur', 'Aziza'];

// L1 · hook
bgAt(0, 'navy');
textY(0, 520);
obj('../poza/B02.png', 640, PS('L1') + .05, PE('L1') + .1, CX, 1320, { from: [0, 1300], rot: 20, color: true, orbit: false });
selBox(`${EM('1f60e', 64)} Mafia`, A('L1', 'mafia') - .1, PE('L1') + .1, 290, 900, { st: 'font-size:64px;background:var(--bg0);color:var(--acc)' });
// L2 · kod ham, dasturchi ham kerak emas
bgAt(PS('L2') - .3, 'dark', 'auto'); trSfx(PS('L2') - .3, 'blob');
textY(PS('L2') - .1, 560);
selBox(`${EM('274c', 64)} Kod yozish`, A('L2', 'kod') - .1, PE('L2') + .2, CX, 1180, { st: 'font-size:64px' });
selBox(`${EM('274c', 64)} Dasturchi`, A('L2', 'dasturchi') - .1, PE('L2') + .2, CX, 1400, { st: 'font-size:64px' });
// L3 · nima qiladi?
bgAt(PS('L3') - .3, 'green', 'auto'); trSfx(PS('L3') - .3, 'wipe');
textY(PS('L3') - .1, 500);
obj('../poza/U02.png', 640, PS('L3'), PE('L3') + .2, CX, 1320, { from: [0, 1300], rot: 15, color: true, orbit: false });
// L4 · do'stlar guruhga yig'iladi
bgAt(PS('L4') - .3, 'light', 'auto'); trSfx(PS('L4') - .3, 'wipe');
textY(PS('L4') - .1, 380);
broadcast(PS('L4'), PE('L4') + .2, { y: 1150, n: 6, r: 330, users: A('L4', 'guruhga') - .1, send: A('L4', "qo'shiladi") - .1, icon: '1f465' });
// L5–L6 · yashirin rollar
bgAt(PS('L5') - .3, 'dark', 'auto'); trSfx(PS('L5') - .3, 'blob');
textY(PS('L5') - .1, 380);
gChat('1f92b', PS('L5'), PE('L5') + .1, CX, 1150, 'Mafia bot → Ali', [
  [A('L5', 'yashirincha') - .1, `${EM('1f92b', 40)} Faqat senga:<br>Sening roling — <b>?</b>`]]);
{
  const b = PE('L6') + .2;
  textY(PS('L6') - .1, 380);
  selBox(`${EM('1f60e', 62)} Mafia`, A('L6', 'mafia') - .1, b, CX, 900, { st: 'font-size:64px;color:#E5484D' });
  selBox(`${EM('1f48a', 62)} Doktor`, A('L6', 'doktor') - .1, b, CX, 1110, { st: 'font-size:64px' });
  selBox(`${EM('1f575', 62)} Komissar`, A('L6', 'komissar') - .1, b, CX, 1320, { st: 'font-size:64px;color:var(--acc)' });
}
// L7 · kechasi
bgAt(PS('L7') - .3, 'navy', 'circle'); trSfx(PS('L7') - .3, 'blob');
textY(PS('L7') - .1, 330);
gChat('1f319', PS('L7'), PE('L7') + .2, CX, 1180, "Do'stlar guruhi", [
  [A('L7', 'kechasi') - .1, `${EM('1f319', 44)} <b>Tun tushdi.</b> Hamma uxlaydi…`],
  [A('L7', 'qurbonini') - .1, `${EM('1f60e', 40)} Mafia qurbon tanlamoqda ${EM('1f92b', 40)}`]]);
// L8 · kunduzi — ovoz berish
bgAt(PS('L8') - .3, 'light', 'auto'); trSfx(PS('L8') - .3, 'wipe');
textY(PS('L8') - .1, 330);
gChat('2600', PS('L8'), PE('L8') + .2, CX, 1200, "Do'stlar guruhi", [
  [A('L8', 'kunduzi') - .1, `${EM('2600', 44)} <b>Tong otdi!</b> Kim Mafia?`],
  [A('L8', 'ovoz') - .1, `${EM('1f5f3', 40)} Ovoz bering:<div class="kb"><b>Sardor · 3</b><b>Malika · 1</b><b>Jasur · 2</b></div>`]]);
// L9 · kim mafia?
bgAt(PS('L9') - .15, 'dark', 'zoom'); trSfx(PS('L9') - .15, 'whip');
textY(PS('L9') - .1, 1450);
obj('../poza/U03.png', 620, PS('L9'), PE('L9') + .2, CX, 720, { from: [0, -1300], rot: -15, color: true, orbit: false });
selBox(`${EM('1f914', 60)} ???`, A('L9', 'topa') - .1, PE('L9') + .2, 800, 420, { st: 'font-size:62px;background:var(--bg0)' });
// L10 · besh qadam
bgAt(PS('L10') - .3, 'green', 'auto'); trSfx(PS('L10') - .3, 'blob');
textY(PS('L10') - .1, 460);
numBox([[A('L10', 'besh') - .1, 5, 'qadam']], A('L10', 'besh') - .2, PE('L10') + .2, CX, 1250);
// L11–L12 · 1-qadam
bgAt(PS('L11') - .3, 'light', 'auto'); trSfx(PS('L11') - .3, 'wipe');
textY(PS('L11') - .1, 1620);
step(1, PS('L11'), PE('L12') + .2);
phone(PS('L11') + .1, PE('L12') + .2, { screen: 'register_mobile.png', y: 880, w: 360 });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L11', 'makefy.uz') - .1, PE('L12') + .2, 330, 1290, { st: 'background:var(--bg0)' });
selBox(`${EM('26a1', 54)} 1 daqiqa`, A('L12', 'bir') - .1, PE('L12') + .2, 760, 600, { st: 'background:var(--bg0);color:var(--acc)' });
// L13 · 2-qadam: Bozor
bgAt(PS('L13') - .3, 'navy', 'auto'); trSfx(PS('L13') - .3, 'blob');
textY(PS('L13') - .1, 1560);
step(2, PS('L13'), PE('L13') + .15);
scr('market.png', PS('L13') + .1, PE('L13') + .15, { crop: [0, 130, 400, 740], w: 560, y: 860, hl: [[A('L13', 'bozor') - .1, 28, 585, 376, 640]] });
// L14 · Mafia botini tanlash -> Ko'rish
bgAt(PS('L14') - .15, 'light', 'whip'); trSfx(PS('L14') - .15, 'whip');
textY(PS('L14') - .1, 1600);
scr('market.png', PS('L14') - .05, PE('L14') + .2, { crop: [459, 680, 2106, 1350], w: 1000, y: 640 });
selBox(`${EM('1f60e', 56)} Mafia bot`, A('L14', 'mafia') - .1, PE('L14') + .2, CX, 1060, { st: 'font-size:62px;background:var(--bg0)' });
selBox(`KO'RISH →`, A('L14', "ko'rish") - .1, PE('L14') + .2, CX, 1260, { st: 'font-size:56px;background:var(--acc);color:#fff;border-radius:60px;padding:24px 60px' });
// L15 · 3-qadam
bgAt(PS('L15') - .3, 'dark', 'auto'); trSfx(PS('L15') - .3, 'blob');
textY(PS('L15') - .1, 1500);
step(3, PS('L15'), PE('L15') + .15);
obj('3d_telegram.png', 480, PS('L15') + .1, PE('L15') + .15, CX, 800, { from: [0, -1300], rot: -30, color: true });
// L16–L17 · BotFather
bgAt(PS('L16') - .3, 'light', 'auto'); trSfx(PS('L16') - .3, 'wipe');
textY(PS('L16') - .1, 330);
chat(PS('L16'), PE('L17') + .2, CX, 1190, 'BotFather', [
  [A('L16', 'yangi') - .1, '/newbot', true],
  [A('L17', 'botga') - .1, 'Botingizga nom bering'],
  [A('L17', 'nom') + .1, 'Mening Mafia Botim', true],
  [A('L17', 'token') - .1, `${EM('2705', 40)} Tayyor! Token:<br><b>7712345678:AAH-xxxxxxxx</b>`]]);
// L18 · token -> Makefy
bgAt(PS('L18') - .15, 'green', 'whip'); trSfx(PS('L18') - .15, 'whip');
textY(PS('L18') - .1, 1450);
scr('kino_token2.png', PS('L18') - .05, PE('L18') + .15, { crop: [715, 470, 1395, 790], w: 1000, y: 820, hl: [[A('L18', 'makefy') - .1, 733, 571, 1395, 629]] });
// L19 · avtomatik
bgAt(PS('L19') - .15, 'navy', 'whip'); trSfx(PS('L19') - .15, 'whip');
textY(PS('L19') - .1, 1500);
scr('kino_token.png', PS('L19') - .05, PE('L19') + .2, { crop: [940, 790, 1625, 965], w: 1000, y: 700, hl: [[A('L19', 'avtomatik') - .1, 962, 900, 1602, 942]] });
selBox(`${EM('2705', 58)} Token kerak emas`, A('L19', 'yaratishni') - .1, PE('L19') + .2, CX, 1000, { st: 'font-size:60px;color:var(--acc)' });
// L20 · 4-qadam
bgAt(PS('L20') - .3, 'light', 'auto'); trSfx(PS('L20') - .3, 'blob');
textY(PS('L20') - .1, 1450);
step(4, PS('L20'), PE('L20') + .15);
selBox(`${EM('1f680', 64)} BOTNI O'RNATISH`, A('L20', 'botni') - .1, PE('L20') + .15, CX, 820, { st: "font-size:64px;background:var(--acc);color:#fff;border-radius:60px;padding:30px 60px" });
// L21 · ishga tushdi
bgAt(PS('L21') - .15, 'green', 'auto'); trSfx(PS('L21') - .15, 'wipe');
textY(PS('L21') - .1, 450);
obj('../poza/B07.png', 620, A('L21', 'telegram') - .2, PE('L21') + .2, CX, 1220, { from: [0, 1300], rot: 20, color: true, orbit: false });
selBox(`${EM('1f7e2', 52)} Bot ishlayapti`, A('L21', 'ishga') - .1, PE('L21') + .2, CX, 1640, { st: 'font-size:58px;background:var(--bg0)' });
// L22–L24 · guruhga qo'shish -> o'yin boshlandi
bgAt(PS('L22') - .3, 'light', 'auto'); trSfx(PS('L22') - .3, 'blob');
textY(PS('L22') - .1, 330);
step(5, PS('L22'), PE('L22'), 560);
gChat('1f3ae', PS('L22') + .2, PE('L24') + .2, CX, 1220, "Do'stlar guruhi", [
  [A('L22', 'guruhingizga') - .1, `${EM('2795', 36)} <b>Mafia bot</b> guruhga qo'shildi`],
  [A('L23', 'boshlash') - .1, `Tayyormisiz? ${EM('1f447', 40)}<div class="kb"><b>${EM('1f3ae', 36)} O'yinni boshlash</b></div>`],
  [A('L24', 'tamom') - .1, `${EM('1f389', 44)} <b>O'yin boshlandi!</b> ${PL.length} o'yinchi`]]);
// L25 · har kecha jonli
bgAt(PS('L25') - .3, 'navy', 'circle'); trSfx(PS('L25') - .3, 'blob');
textY(PS('L25') - .1, 380);
broadcast(PS('L25'), PE('L25') + .2, { y: 1180, n: 8, r: 340, users: PS('L25') + .2, send: A('L25', 'jonli') - .1, icon: '1f319' });
// L26 · hozir sinab ko'ring
bgAt(PS('L26') - .15, 'light', 'whip'); trSfx(PS('L26') - .15, 'whip');
textY(PS('L26') - .1, 1480);
obj('../poza/U04.png', 660, PS('L26'), PE('L26') + .2, CX, 760, { from: [0, -1300], rot: -20, color: true, orbit: false });
// L27–L28 · makefy.uz / @makefybot
bgAt(PS('L27') - .3, 'green', 'auto'); trSfx(PS('L27') - .3, 'blob');
textY(PS('L27') - .1, 380);
phone(PS('L27') - .1, PE('L28') + .2, { screen: 'register_mobile.png' });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L27', 'makefy.uz') - .1, PE('L28') + .2, 330, 700, { st: 'background:var(--bg0)' });
selBox(`${EM('1f50e', 54)} @makefybot`, A('L28', 'makefybot') - .1, PE('L28') + .2, 700, 1640, { st: 'background:var(--bg0);color:#2AABEE' });
// L29 · boshlash bepul
bgAt(PS('L29') - .3, 'dark', 'auto'); trSfx(PS('L29') - .3, 'wipe');
textY(PS('L29') - .1, 960);
endCard(PE('L29') + .35);
