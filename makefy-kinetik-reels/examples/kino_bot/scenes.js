// ===== MISOL: "Kino Telegram bot oyiga qancha topadi?" — 1 ovoz, 33 qator (script.md) =====
// Qator nomlari: L1..L33 (script.md dagi raqamlar). Vaqtlar: PS('L5') boshi, PE('L5') oxiri, A('L5','uch') so'z boshi.
urgu(['qancha', 'oddiy', 'kino', 'kodini', 'kinoni', 'uch', 'majburiy', 'kanalga', 'egasi', 'pullik', 'yangi', 'reklama', 'raqamlar', 'yuz', 'qirq', "o'n", 'oltmish', 'boshlanishi', 'ming', 'ellik', 'yetti', 'million', 'odam', 'pul', 'birinchi', 'vaqt', 'qayerda', 'makefy.uz', 'makefybot', 'shart', 'tayyor', 'bepul', 'telegram']);
// L1 · hook
bgAt(0, 'light');
textY(0, 560);
obj('3d_telegram.png', 540, PS('L1') + .05, PE('L1') + .1, CX, 1260, { from: [700, -500], rot: 40, color: true });
rain(PS('L1') + .5, PE('L1'), 14);
// L2 · oddiy misol
bgAt(PS('L2') - .3, 'dark', 'blob'); trSfx(PS('L2') - .3, 'blob');
textY(PS('L2') - .1, 960);
// L3–L4 · kino bot qanday ishlaydi
bgAt(PS('L3') - .3, 'light', 'wipe'); trSfx(PS('L3') - .3, 'wipe');
textY(PS('L3') - .1, 330);
chat(A('L3', 'kino') - .1, PE('L4') + .2, CX, 1180, 'Kino bot', [
  [A('L4', 'kodini') - .1, '1234', true],
  [A('L4', 'kinoni') - .1, `${EM('1f3ac', 46)} <b>Kino #1234</b><br>Yoqimli tomosha! ${EM('1f37f', 46)}`]]);
// L5 · pul qayerdan — 3 yo'l
bgAt(PS('L5') - .3, 'green', 'blob'); trSfx(PS('L5') - .3, 'blob');
textY(PS('L5') - .1, 520);
{
  const t0 = A('L5', 'uch') - .1, b = PE('L5') + .25;
  selBox(`1 · Majburiy obuna`, t0, b, CX, 1020, { st: 'font-size:56px' });
  selBox(`2 · Pullik kino`, t0 + .3, b, CX, 1200, { st: 'font-size:56px' });
  selBox(`3 · Reklama`, t0 + .6, b, CX, 1380, { st: 'font-size:56px' });
}
// L6–L7 · majburiy obuna
bgAt(PS('L6') - .15, 'light', 'whip'); trSfx(PS('L6') - .15, 'whip');
textY(PS('L6') - .1, 330);
chat(PS('L6') + .2, PE('L7') + .25, CX, 1180, 'Kino bot', [
  [PS('L6') + .5, '1234', true],
  [A('L7', 'avval') - .1, `Kino olish uchun avval kanalga obuna bo'ling ${EM('1f447', 40)}<div class="kb"><b>${EM('2795', 34)} Kino Premyera</b><b>${EM('2705', 34)} Tekshirish</b></div>`]]);
// L8 · kanal egasi to'laydi
bgAt(PS('L8') - .3, 'dark', 'blob'); trSfx(PS('L8') - .3, 'blob');
textY(PS('L8') - .1, 1560);
{
  const a = PS('L8') - .05, b = PE('L8') + .25;
  selBox(`${EM('1f4e2', 60)} Kanal egasi`, a, b, CX, 430, { st: 'font-size:60px;background:var(--bg0)' });
  arrowV(a + .3, b, CX - 3, 520, 1060);
  flow(a + .5, b, CX, 540, 1040, 4);
  selBox(`${EM('1f4b0', 60)} Siz`, A('L8', 'sizga') - .15, b, CX, 1150, { st: 'font-size:70px;color:var(--acc);background:var(--bg0)' });
}
// L9–L10 · pullik kino
bgAt(PS('L9') - .3, 'green', 'wipe'); trSfx(PS('L9') - .3, 'wipe');
textY(PS('L9') - .1, 1560);
poster(PS('L9'), PE('L10') + .25, { unlock: A('L10', 'kichik') - .1, pop: A('L9', 'pullik') });
coins(A('L10', 'pulga') - .05, CX, 760, 8);
// L11–L12 · reklama
bgAt(PS('L11') - .15, 'light', 'whip'); trSfx(PS('L11') - .15, 'whip');
textY(PS('L11') - .1, 1560);
broadcast(PS('L11'), PE('L12') + .25, { users: A('L12', 'hamma') - .15, send: A('L12', 'xabarini') - .1 });
coins(A('L12', 'pul') - .05, CX, 760, 8);
// L13 · endi raqamlar
bgAt(PS('L13') - .3, 'dark', 'blob'); trSfx(PS('L13') - .3, 'blob');
textY(PS('L13') - .1, 960);
// L14–L18 · 300 odam
bgAt(PS('L14') - .3, 'light', 'wipe'); trSfx(PS('L14') - .3, 'wipe');
textY(PS('L14') - .1, 1500);
bill(A('L14', 'uch') - .15, PE('L18') + .2, CX, 780, '300 odam / oy', [[A('L15', 'qirq') - .1, 'Majburiy obuna', '45 000'], [A('L16', "o'n") - .1, 'Pullik kino', '15 000']], [A('L17', 'oltmish') - .1, 60000]);
// L19–L23 · 3 000 odam
bgAt(PS('L19') - .3, 'green', 'wipe'); trSfx(PS('L19') - .3, 'wipe');
textY(PS('L19') - .1, 1540);
bill(A('L19', 'uch') - .15, PE('L23') + .2, CX, 800, '3 000 odam / oy', [[A('L20', "to'rt") - .1, 'Majburiy obuna', '450 000'], [A('L21', 'bir') - .1, 'Pullik kino', '150 000'], [A('L22', 'yuz') - .1, 'Reklama', '100 000']], [A('L23', 'yetti') - .1, 700000]);
rain(A('L23', 'yetti'), PE('L23') + .2, 10, undefined, true);
// L24–L25 · 15 000 odam
bgAt(PS('L24') - .3, 'dark', 'blob'); trSfx(PS('L24') - .3, 'blob');
textY(PS('L24') - .1, 1500);
bill(A('L24', "o'n") - .15, PE('L25') + .25, CX, 820, '15 000 odam / oy', [], [A('L25', 'uch') - .1, 3400000]);
rain(A('L25', 'uch'), PE('L25') + .3, 22, undefined, true);
// L26–L27 · odam ko'p — pul ko'p
bgAt(PS('L26') - .2, 'light', 'whip'); trSfx(PS('L26') - .2, 'whip');
textY(PS('L26') - .1, 1420);
obj('moliya_grafik.png', 600, PS('L26'), PE('L27') + .2, CX, 700, { from: [0, 1300], rot: 20 });
coins(A('L27', 'pul') - .05, CX, 700, 10);
// L28 · lekin vaqt kerak
bgAt(PS('L28') - .15, 'dark', 'whip'); trSfx(PS('L28') - .15, 'whip');
textY(PS('L28') - .2, 1380);
obj('moliya_qum_soat.png', 520, PS('L28') - .1, PE('L28') + .3, CX, 660, { from: [-900, -200], rot: -40, spin: 6 });
// L29 · qayerda ochamiz
bgAt(PS('L29') - .35, 'light', 'blob'); trSfx(PS('L29') - .35, 'blob');
textY(PS('L29') - .1, 960);
// L30–L31 · telefon + makefy.uz / @makefybot
textY(PS('L30') - .1, 380);
phone(PS('L30') - .1, PE('L31') + .2, { screen: 'register_mobile.png' });
selBox(`${EM('1f310', 54)} makefy.uz`, A('L30', 'makefy.uz') - .1, PE('L31') + .2, 330, 700, { st: 'background:var(--bg0)' });
selBox(`${EM('1f50e', 54)} @makefybot`, A('L31', 'makefybot') - .1, PE('L31') + .2, 700, 1640, { st: 'background:var(--bg0);color:#2AABEE' });
// L32 · kod shart emas
bgAt(PS('L32') - .3, 'green', 'wipe'); trSfx(PS('L32') - .3, 'wipe');
textY(PS('L32') - .1, 1340);
obj('3d_telegram.png', 480, PS('L32'), PE('L33') + .1, CX, 640, { from: [0, -1300], rot: -30, color: true });
// L33 · boshlash bepul
textY(PS('L33') - .1, 1340);
// yakun
endCard(PE('L33') + .35);
