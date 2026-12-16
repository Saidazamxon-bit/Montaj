// ================= makefy-kinetik-reels · lib.js =================
// Kinetik-tipografiya Reels kutubxonasi (1080x1920). core.js dan keyin, loyiha scenes.js dan oldin yuklanadi.
// To'liq ro'yxat va misollar: ELEMENTLAR.md
//  fon/o'tish : bgAt(t, 'light'|'dark'|'green', 'cut'|'blob'|'wipe'|'whip'), trSfx(t, kind)
//  matn       : urgu('so\'z', ...), textY(t, y), noText(a, b), TXT.maxWords
//  obyekt     : obj(png, w, a, b, x, y, {from,rot,color,spin,orbit,out}), rain(a, b, n, png, back)
//  kartalar   : selBox(html, a, b, x, y, {st}), numBox([[t,qiymat,birlik]], a, b, x, y), panel(a, b, side, y, h, w)
//  tushuntirish: chat(a, b, x, y, sarlavha, [[t, html, me]]), bill(a, b, x, y, sarlavha, [[t,nom,qiymat]], [t, jami]),
//               arrowV(a, b, x, y0, y1), flow(a, b, x, y0, y1, n), coins(t, x, y, n), phone(a, b, {screen,x,y}), endCard(a, {...}),
//               poster(a, b, {unlock}), broadcast(a, b, {users, send})
const CX = 540;
const fm = v => Math.round(v).toLocaleString('ru-RU').replace(/\s|,/g, ' ');
const stage0 = document.getElementById('stage'), trEl = document.getElementById('tr'), bgEl = document.getElementById('bg');

// ---------------- mavzu (fon) va o'tishlar ----------------
const TH = {
  light: { bg: '#EBEBE8', ink: '#111111', acc: '#1F7A50', gr: 'rgba(0,0,0,.055)', mkt: '#fff' },
  dark: { bg: '#121212', ink: '#F3F3F0', acc: '#3DDC97', gr: 'rgba(255,255,255,.05)', mkt: '#111' },
  green: { bg: '#1D7A4F', ink: '#FFFFFF', acc: '#0F1A14', gr: 'rgba(255,255,255,.07)', mkt: '#fff' }
};
const BGS = []; // [t, theme, kind]
const bgAt = (t, theme, kind = 'cut') => BGS.push([t, theme, kind]);
const BLOB = 'M50 3c9 0 13 12 13 22 7-8 19-14 26-7s1 19-7 26c10 0 22 4 22 13s-12 13-22 13c8 7 14 19 7 26s-19 1-26-7c0 10-4 22-13 22s-13-12-13-22c-7 8-19 14-26 7s-1-19 7-26C14 71 2 67 2 58s12-13 22-13c-8-7-14-19-7-26s19-1 26 7c0-10 4-22 13-22z';
const blobEl = $(`<svg viewBox="0 0 100 116" style="position:absolute;left:0;top:0;width:400px;height:464px;opacity:0;overflow:visible"><path d="${BLOB}" transform="translate(0 8)"/></svg>`); trEl.appendChild(blobEl);
const wipeEl = $(`<div style="position:absolute;left:-40%;top:-20%;width:180%;height:140%;opacity:0"></div>`); trEl.appendChild(wipeEl);
let curTheme = '';
function setTheme(n) {
  if (n === curTheme) return; curTheme = n; const T = TH[n], r = document.documentElement.style;
  bgEl.style.background = T.bg; r.setProperty('--ink', T.ink); r.setProperty('--acc', T.acc); r.setProperty('--gr', T.gr); r.setProperty('--mkt', T.mkt); r.setProperty('--bg0', T.bg);
}
add(t => {
  let th = 'light', act = null;
  BGS.forEach(b => { if (t >= b[0] + (b[2] === 'cut' || b[2] === 'whip' ? 0 : .42)) th = b[1]; if (t >= b[0] - .02 && t < b[0] + .75) act = b; });
  setTheme(th);
  blobEl.style.opacity = 0; wipeEl.style.opacity = 0; stage0.style.filter = ''; stage0.style.transform = '';
  if (!act) return;
  const [t0, n, kind] = act, k = pr(t, t0, .7), col = TH[n].bg;
  if (kind === 'blob') { // gul shaklidagi blob aylanib ekranni yopadi
    const s = lerp(.05, 7.5, eio(cl(k / .62))); blobEl.style.opacity = k < .62 ? 1 : 1 - pr(k, .62, .1);
    blobEl.querySelector('path').setAttribute('fill', col);
    blobEl.style.transform = `translate(${540 - 200}px,${960 - 232}px) scale(${s}) rotate(${k * 150}deg)`;
  }
  if (kind === 'wipe') { // diagonal panel o'tadi
    const x = lerp(-1.25, .0, eio(cl(k / .6))); wipeEl.style.background = col; wipeEl.style.opacity = k < .62 ? 1 : 0;
    wipeEl.style.transform = `translateX(${x * 1500}px) skewX(-18deg)`;
  }
  if (kind === 'whip') { // tezkor gorizontal siljish + harakat xiraligi
    const q = 1 - Math.abs(pr(t, t0 - .18, .36) * 2 - 1);
    stage0.style.filter = `blur(${q * 22}px)`; stage0.style.transform = `translateX(${(pr(t, t0 - .18, .36) - .5) * -160 * q}px)`;
  }
});
const trSfx = (t, kind) => sfx(t - .05, kind === 'whip' ? 'swipe' : 'whoosh', kind === 'blob' ? .55 : .45);

// ---------------- kinetik matn: nutq so'zlari guruhlarga ----------------
const EMPH = new Set();
const urgu = (...ws) => ws.flat().forEach(w => EMPH.add(norm(w)));  // urg'u (katta) so'zlar
const TY = []; // matn joylashuvi: [t, y]
const textY = (t, y) => TY.push([t, y]);
const yAt = t => { let y = 960; TY.forEach(([a, v]) => { if (t >= a) y = v; }); return y; };
const NOTXT = []; // matn yashiriladigan oraliqlar
const noText = (a, b) => NOTXT.push([a, b]);
const txtLayer = $('<div style="position:absolute;inset:0"></div>'); stage0.prepend(txtLayer);
const GR = []; let GRbuilt = false;
const TXT = { maxWords: 4, variants: 5 };  // guruhdagi maks so'z, uslub variantlari soni
function buildText() {
  P.forEach(p => {
    let cur = [];
    const flush = () => { if (cur.length) GR.push({ toks: cur, part: p.name }); cur = []; };
    p.toks.forEach(tk => { if (tk.w === '—') return; cur.push(tk); if (cur.length >= TXT.maxWords || /[.!?:]$/.test(tk.w) || (/,$/.test(tk.w) && cur.length >= 2)) flush(); });
    flush();
  });
  GR.forEach((g, gi) => {
    const ws = g.toks.map(x => x.w.replace(/^["«]|["»]$/g, ''));
    let ei = ws.findIndex(w => EMPH.has(norm(w)));
    if (ei < 0) { let L = -1; ws.forEach((w, i) => { if (w.length > L) { L = w.length; ei = i; } }); }
    const v = gi % TXT.variants;
    const pre = ws.slice(0, ei), post = ws.slice(ei + 1);
    const big = v === 3 ? `<span class="ln"><span class="w s2 bb" style="font-size:150px;letter-spacing:.2em">${ws[ei]}</span></span>` : `<span class="ln"><span class="w s2 ${v === 1 ? 'mk' : ''}">${ws[ei]}</span></span>`;
    const el = $(`<div class="grp it" style="text-align:${v === 2 ? 'left' : v === 4 ? 'right' : 'center'}">${pre.length ? `<span class="ln">${pre.map(w => `<span class="w s1">${w}</span>`).join(' ')}</span>` : ''}${big}${post.length ? `<span class="ln">${post.map(w => `<span class="w s3">${w}</span>`).join(' ')}</span>` : ''}</div>`);
    txtLayer.appendChild(el);
    const spans = [...el.querySelectorAll('.w')], order = [...pre.map((_, i) => i), ei, ...post.map((_, i) => ei + 1 + i)];
    g.el = el; g.a = g.toks[0].s - .06; g.spans = spans.map((s, j) => ({ s, t: g.toks[order[j]].s - .03 }));
    g.v = v; g.fit = false; g.bigEl = el.querySelector('.s2');
  });
  GR.forEach((g, gi) => { const nx = GR[gi + 1]; g.b = nx ? Math.min(nx.a, g.toks[g.toks.length - 1].e + 1.4) : g.toks[g.toks.length - 1].e + .5; });
}
add(t => {
  if (!GRbuilt) { GRbuilt = true; buildText(); }
  GR.forEach(g => {
    const off = NOTXT.some(([a, b]) => g.a >= a && g.a < b);
    if (off || t < g.a - .02 || t > g.b + .16) { if (g.el.style.opacity !== '0') { g.el.style.opacity = 0; g.el.style.visibility = 'hidden'; } return; }
    g.el.style.visibility = 'visible';
    if (!g.fit) { g.fit = true; const w = g.bigEl.offsetWidth, mx = 940; if (w > mx) g.bigEl.style.fontSize = (parseFloat(getComputedStyle(g.bigEl).fontSize) * mx / w) + 'px'; }
    const u = pr(t, g.b, .16);
    g.el.style.opacity = 1 - u; g.el.style.filter = u > 0 ? `blur(${u * 14}px)` : '';
    const y = yAt(g.a);
    g.el.style.transform = `translate(0px,${y - g.el.offsetHeight / 2 - u * 50}px)`;
    g.spans.forEach(({ s, t: ts }, j) => { const k = eo(pr(t, ts, .2)), kb = eb(pr(t, ts, .36)); s.style.opacity = k; s.style.transform = `translateY(${(1 - k) * 70}px) scale(${lerp(.55, 1, kb)}) rotate(${(1 - k) * (j % 2 ? 6 : -6)}deg)`; s.style.filter = k < 1 ? `blur(${(1 - k) * 12}px)` : ''; });
  });
});

// ---------------- obyektlar ----------------
const ORB = (r) => `<svg class="orb" width="${r * 2 + 20}" height="${r * 2 + 20}" style="left:50%;top:50%;margin:-${r + 10}px 0 0 -${r + 10}px"><circle cx="${r + 10}" cy="${r + 10}" r="${r}" fill="none" stroke="var(--ink,#111)" stroke-width="3" stroke-dasharray="14 12" pathLength="${Math.round(2 * Math.PI * r)}"/></svg>`;
// o: {orbit, from:[dx,dy], rot, color}
function obj(src, w, a, b, x, y, o = {}) {
  const r = Math.round(w * .62);
  const e = L(`<div style="width:${w}px;height:${w}px;position:absolute">${o.orbit !== false ? ORB(r) : ''}<img class="${o.color ? '' : 'obj'}" src="assets/img/${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;${o.color ? 'filter:drop-shadow(0 40px 40px rgba(0,0,0,.28))' : ''}"></div>`);
  const im = e.querySelector('img'), ob = e.querySelector('.orb'), fr = o.from || [0, -1400], rt = o.rot || -35;
  add(t => {
    if (t < a - .05 || t > b + .6) { e.style.opacity = 0; return; }
    const i = eo5(pr(t, a, .75)), u = eio(pr(t, b, .5));
    e.style.opacity = 1;
    const dx = fr[0] * (1 - i) + (o.out || [0, 1500])[0] * u, dy = fr[1] * (1 - i) + (o.out || [0, 1500])[1] * u;
    const fl = Math.sin(t * 1.3 + a) * 12;
    e.style.transform = `translate(${x - w / 2 + dx}px,${y - w / 2 + dy + fl}px)`;
    im.style.transform = `rotate(${rt * (1 - i) + Math.sin(t * .9 + a) * 4 + (o.spin || 0) * (t - a)}deg) scale(${lerp(1.25, 1, i)})`;
    if (i < 1) im.style.filter = (o.color ? '' : 'grayscale(1) contrast(1.12) ') + `blur(${(1 - i) * 18}px) drop-shadow(0 40px 40px rgba(0,0,0,.28))`; else im.style.filter = '';
    if (ob) { const k = eo(pr(t, a + .35, .8)); ob.style.opacity = k * (1 - u); ob.style.transform = `rotate(${t * 18}deg) scale(${lerp(.85, 1, k)})`; ob.querySelector('circle').style.strokeDashoffset = 0; ob.querySelector('circle').style.strokeDasharray = `${14 * k} ${12 + (1 - k) * 40}`; }
  });
  sfx(a, 'whoosh', .35);
  return e;
}
// pul yomg'iri
function rain(a, b, n = 14, src = 'moliya_pul_dasta.png', back = false) {
  for (let i = 0; i < n; i++) {
    const z = .35 + rnd(i * 7.1) * .9, w = 120 + z * 160, x0 = rnd(i * 3.3) * 1080, sp = 900 + z * 700, ph = rnd(i * 5.7) * 3, r0 = rnd(i * 9.1) * 360;
    const e = L(`<img class="obj" src="assets/img/${src}" style="width:${w}px">`, back ? stage0 : document.getElementById('front')); if (back) stage0.prepend(e);
    add(t => {
      if (t < a || t > b + 3) { e.style.opacity = 0; return; }
      const tt = t - a + ph, y = -300 + (tt * sp) % 2500;
      e.style.opacity = t > b ? 1 - pr(t, b, .5) : pr(t, a, .3);
      e.style.transform = `translate(${x0 + Math.sin(tt * 1.4 + i) * 90}px,${y}px) rotate(${r0 + tt * (60 + z * 80)}deg) rotateX(${tt * 140}deg)`;
      e.style.filter = `grayscale(1) blur(${z > 1 ? (z - 1) * 18 : (1 - z) * 3}px)`;
      e.style.zIndex = !back && z > 1 ? 5 : 0;
    });
  }
}
// Figma uslubidagi shtrixli tanlash ramkasi + kursor
const SEL = '<div class="sel"><i style="left:-10px;top:-10px"></i><i style="right:-10px;top:-10px"></i><i style="left:-10px;bottom:-10px"></i><i style="right:-10px;bottom:-10px"></i></div>';
const CUR = `<svg class="cur" viewBox="0 0 24 24"><path d="M4 2l15 9-6.5 1.6L16 20l-3 1.4-3.4-7.3L4 18z" fill="var(--ink,#111)" stroke="var(--bg0,#fff)" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
function selBox(html, a, b, x, y, o = {}) {
  const e = L(`<div class="box" style="${o.st || ''}">${html}${SEL}${CUR}</div>`);
  const sel = e.querySelector('.sel'), cu = e.querySelector('.cur');
  add(t => {
    show(e, t, a, b, x, y, { kind: o.kind || 'soft', din: .35 });
    const k = eo(pr(t, a + .15, .4)); sel.style.clipPath = `inset(0 ${(1 - k) * 100}% 0 0)`;
    const m = eio(pr(t, a, .55)); cu.style.right = `${lerp(-160, -40, m)}px`; cu.style.bottom = `${lerp(-150, -46, m)}px`; cu.style.opacity = m;
  });
  sfx(a + .45, 'tick', .55);
  return e;
}
// raqam hisoblagich: st = [[t, qiymat, birlik]]
function numBox(st, a, b, x, y) {
  const e = L(`<div class="box" style="padding:30px 50px;text-align:center"><div class="num"><span class="v">0</span><small class="u"></small></div>${SEL}${CUR}</div>`);
  const v = e.querySelector('.v'), u = e.querySelector('.u'), cu = e.querySelector('.cur'), sel = e.querySelector('.sel');
  add(t => {
    show(e, t, a, b, x, y, { kind: 'soft', din: .4 });
    let i = 0; st.forEach((s, j) => { if (t >= s[0]) i = j; });
    const p0 = i ? st[i - 1][1] : 0, s = st[i], k = eo(pr(t, s[0], .7));
    v.textContent = typeof s[1] === 'string' ? s[1] : fm(lerp(typeof p0 === 'number' && s[3] ? p0 : 0, s[1], k));
    u.textContent = s[2] || '';
    const m = eio(pr(t, a, .55)); cu.style.right = `${lerp(-160, -40, m)}px`; cu.style.bottom = `${lerp(-150, -46, m)}px`; cu.style.opacity = m;
    sel.style.clipPath = `inset(0 ${(1 - eo(pr(t, a + .15, .4))) * 100}% 0 0)`;
  });
  st.forEach(s => sfx(s[0], 'tick', .5));
  return e;
}
// qora panellar (namunadagi katta qora shakllar)
function panel(a, b, side, y, h, w = 760) {
  const e = L(`<div style="width:${w}px;height:${h}px;background:var(--ink,#111);border-radius:${h / 2}px"></div>`);
  add(t => { if (t < a || t > b + .5) { e.style.opacity = 0; return; } e.style.opacity = 1; const k = eo5(pr(t, a, .45)), u = eio(pr(t, b, .4)); const x0 = side < 0 ? -w : 1080; const xt = side < 0 ? -w * .08 : 1080 - w * .92; e.style.transform = `translate(${lerp(x0, xt, k) + side * u * w}px,${y - h / 2}px)`; });
  sfx(a, 'swipe', .5);
  return e;
}

// =================== yordamchi: kamera, chat, hisob, afisha, reklama ===================
// kamera: har qator boshida yengil "punch" + sekin suzish
add(t => {
  let k = 0; P.forEach(p => { const d = t - p.start; if (d >= 0 && d < .45) k = Math.max(k, Math.pow(1 - d / .45, 2)); });
  stage0.style.transform += ` scale(${1 + .028 * k + .01 * Math.sin(t * .5)}) rotate(${.25 * Math.sin(t * .37)}deg)`;
});
// Telegram chat kartasi: ms = [[t, html, me?]]
function chat(a, b, x, y, title, ms) {
  const e = L(`<div class="chat"><div class="hd"><div class="av">${EM('1f3ac', 50)}</div><div>${title}<small>bot</small></div></div><div class="bd">${ms.map(m => `<div class="msg ${m[2] ? 'me' : ''}">${m[1]}</div>`).join('')}</div></div>`);
  const els = [...e.querySelectorAll('.msg')];
  add(t => {
    show(e, t, a, b, x, y, { kind: 'zin', din: .5 });
    e.style.transform += ` rotate(${lerp(-4, 0, eo5(pr(t, a, .6)))}deg)`;
    els.forEach((m, i) => { const ti = ms[i][0], k = pr(t, ti, .42); m.style.display = t < ti ? 'none' : ''; m.style.opacity = cl(k * 3); m.style.transform = `scale(${lerp(.3, 1, eb(k))})`; });
  });
  sfx(a, 'whoosh', .4); ms.forEach(m => sfx(m[0], 'pop', .55));
  return e;
}
// hisob kartasi: rows = [[t, nom, qiymat]], tot = [t, son]
function bill(a, b, x, y, head, rows, tot) {
  const e = L(`<div class="bill"><div class="h">${EM('1f465', 72)}<span>${head}</span></div>${rows.map(r => `<div class="r"><span>${r[1]}</span><span>${r[2]}</span></div>`).join('')}<div class="tt"><span>Jami</span><b>0</b></div></div>`);
  const rs = [...e.querySelectorAll('.r')], tt = e.querySelector('.tt'), tb = tt.querySelector('b');
  add(t => {
    show(e, t, a, b, x, y, { kind: 'zin', din: .5 });
    rs.forEach((r, i) => { const k = eo5(pr(t, rows[i][0], .45)); r.style.opacity = k; r.style.transform = `translateX(${(1 - k) * 160}px)`; });
    const k = pr(t, tot[0], .9); tt.style.opacity = eo(pr(t, tot[0], .25));
    tb.textContent = fm(lerp(0, tot[1], eo(k))) + " so'm"; tb.style.transform = `scale(${lerp(.6, 1, eb(pr(t, tot[0], .4)))})`; tb.style.display = 'inline-block';
  });
  sfx(a, 'whoosh', .4); rows.forEach(r => sfx(r[0], 'pop', .5)); sfx(tot[0], 'ding', .5); sfx(tot[0] + .9, 'cash', .5);
  return e;
}
function arrowV(a, b, x, y0, y1) {
  const e = L(`<div class="arrow" style="height:${y1 - y0}px"></div>`);
  add(t => { show(e, t, a, b, x, (y0 + y1) / 2, { kind: 'fade', din: .01 }); e.style.clipPath = `inset(0 0 ${(1 - eo(pr(t, a, .6))) * 100}% 0)`; e.style.backgroundPosition = `0 ${(t * 60) % 32}px`; });
  return e;
}
// pul arra bo'ylab oqadi
function flow(a, b, x, y0, y1, n = 4) {
  for (let i = 0; i < n; i++) {
    const e = L(`<div>${EM('1f4b0', 96)}</div>`);
    add(t => { if (t < a + i * .35 || t > b) { e.style.opacity = 0; return; } const q = ((t - a - i * .35) / 1.4) % 1; e.style.opacity = Math.sin(q * Math.PI); e.style.transform = `translate(${x - 48 + Math.sin(q * 6 + i) * 30}px,${lerp(y0, y1, eio(q)) - 48}px) scale(${lerp(.7, 1.1, Math.sin(q * Math.PI))})`; });
  }
}
// tanga "pop"lari
function coins(t0, x, y, n = 6) {
  for (let i = 0; i < n; i++) {
    const e = L(`<div>${EM('1f4b5', 96)}</div>`, document.getElementById('front')), an = rnd(i * 3.7 + t0) * Math.PI * 2, dist = 220 + rnd(i * 5.1 + t0) * 200;
    add(t => { const k = pr(t, t0 + i * .05, 1.1); if (k <= 0 || k >= 1) { e.style.opacity = 0; return; } e.style.opacity = 1 - pr(k, .7, .3); e.style.transform = `translate(${x - 45 + Math.cos(an) * dist * eo(k)}px,${y - 45 + Math.sin(an) * dist * eo(k) + 500 * k * k}px) rotate(${k * 400}deg) scale(${lerp(.3, 1, eb(cl(k * 3)))})`; });
  }
  sfx(t0, 'cash', .5);
}

// telefon maketi + ekran rasmi (assets/img/...). o: {x, y, w, screen}
function phone(a, b, o = {}) {
  const x = o.x || CX, y = o.y || 1150, W = o.w || 470, H = W * 924 / 450, scr = o.screen || 'register_mobile.png';
  const ph = L(`<div style="width:${W}px;height:${H}px;perspective:1600px"><div class="pi" style="position:absolute;inset:0;transform-style:preserve-3d;filter:drop-shadow(0 50px 50px rgba(0,0,0,.3))"><div style="position:absolute;left:${W * 17 / 450}px;top:${H * 14 / 924}px;width:${W * 414 / 450}px;height:${H * 896 / 924}px;border-radius:${W * 52 / 450}px;overflow:hidden;background:#0b0f0d"><img src="assets/img/${scr}" style="width:100%;height:100%;object-fit:cover;object-position:top"></div><img src="assets/img/iphone_maket.png" style="position:absolute;inset:0;width:100%;height:100%"></div></div>`);
  const pi = ph.querySelector('.pi');
  add(t => { const i = eo5(pr(t, a, .8)); show(ph, t, a, b, x + 150 * (1 - i), y, { kind: 'fade', din: .2 }); pi.style.transform = `rotateY(${lerp(-55, -14, i) + Math.sin(t * .8) * 4}deg) rotateZ(${lerp(18, 6, i)}deg)`; });
  sfx(a, 'whoosh', .45);
  return ph;
}
// yakuniy karta: kichik satr + katta satr + kursiv satr + tanlash ramkali tugma
function endCard(a, o = {}) {
  const top = o.top || 'Telegram bot ochish —', big = o.big || 'makefy.uz', it = o.it || '@makefybot', btn = o.btn || 'BOSHLASH BEPUL';
  bgAt(a - .35, o.theme || 'light', 'blob'); trSfx(a - .35, 'blob');
  const e = L(`<div style="text-align:left"><div class="s1" style="color:var(--ink)">${top}</div><div class="s2" style="color:var(--ink);font-size:150px">${big}</div><div class="s3" style="font-size:78px">${it}</div></div>`);
  const sp = [...e.children];
  add(t => { show(e, t, a, DUR + 1, CX, 940, { kind: 'fade', din: .01 }); sp.forEach((s, i) => { const k = eo(pr(t, a + .1 + i * .3, .3)); s.style.opacity = k; s.style.transform = `translateY(${(1 - k) * 40}px)`; s.style.filter = k < 1 ? `blur(${(1 - k) * 12}px)` : ''; }); });
  selBox(btn, a + 1.2, DUR + 1, CX, 1260, { st: 'font-size:48px;color:var(--acc)' });
}

// pullik kontent afishasi: qulf bilan chiqadi, o.unlock vaqtida qulf ochiladi. o: {x, y, title, tag, emoji, unlock, pop}
function poster(a, b, o = {}) {
  const x = o.x || CX, y = o.y || 760;
  const e = L(`<div class="poster">${EM(o.emoji || '1f3ac', 170)}<div>${o.title || 'YANGI KINO'}</div><div class="lk">${EM('1f512', 150)}<div class="tag">${EM('2b50', 40)} ${o.tag || 'Pullik'}</div></div></div>`);
  const lk = e.querySelector('.lk');
  add(t => {
    show(e, t, a, b, x, y, { kind: 'zin', din: .55 });
    e.style.transform += ` rotate(${lerp(12, -3, eo5(pr(t, a, .7))) + Math.sin(t * 1.2) * 1.5}deg)`;
    const u = o.unlock ? pr(t, o.unlock, .5) : 0; lk.style.opacity = 1 - u; lk.style.transform = `scale(${1 + u * .3})`;
  });
  sfx(a, 'whoosh', .4); if (o.pop) sfx(o.pop, 'pop', .5);
  return e;
}
// tarqatish (reklama xabari): markazda karnay, atrofda odamlar halqasi, xatlar uchib boradi. o: {y, n, r, users, send, icon}
function broadcast(a, b, o = {}) {
  const cy = o.y || 760, N = o.n || 10, R = o.r || 360, tu = o.users || a + .5, tx = o.send || a + 1.2;
  const FACES = ['1f600', '1f60a', '1f60e', '1f642', '1f929', '1f603', '1f60d', '1f604', '1f609', '1f601'];
  const mg = L(`<div style="width:260px;height:260px;border-radius:50%;background:var(--ink);display:flex;align-items:center;justify-content:center">${EM(o.icon || '1f4e3', 150)}</div>`);
  add(t => { show(mg, t, a, b, CX, cy, { kind: 'pop', din: .5 }); mg.style.transform += ` scale(${1 + .06 * Math.max(0, Math.sin(t * 9)) * (t > tx ? 1 : 0)})`; });
  for (let r = 0; r < 3; r++) { const rg = L(`<div class="ring" style="width:260px;height:260px"></div>`); add(t => { const q = ((t - a) / 1.6 + r / 3) % 1; if (t < a || t > b) { rg.style.opacity = 0; return; } rg.style.opacity = (1 - q) * .8; rg.style.transform = `translate(${CX - 130}px,${cy - 130}px) scale(${1 + q * 2.2})`; }); }
  for (let i = 0; i < N; i++) {
    const an = -Math.PI / 2 + i * Math.PI * 2 / N, ux = CX + Math.cos(an) * R, uy = cy + Math.sin(an) * R;
    const u = L(`<div class="usr">${EM(FACES[i % FACES.length], 76)}</div>`), m = L(`<div>${EM('1f4e9', 70)}</div>`);
    add(t => { show(u, t, tu + i * .05, b, ux, uy, { kind: 'pop', din: .4 }); const q = pr(t, tx + i * .06, .55); m.style.opacity = q > 0 && q < 1 ? 1 : 0; m.style.transform = `translate(${lerp(CX, ux, eio(q)) - 35}px,${lerp(cy, uy, eio(q)) - 35 - Math.sin(q * Math.PI) * 60}px) rotate(${q * 30}deg)`; });
  }
  sfx(tu, 'pop', .4); sfx(tx, 'whoosh', .5);
}
