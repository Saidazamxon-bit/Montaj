// ============ Umumiy dvigatel: vaqt, animatsiya, qahramonlar, subtitr ============
// Har video: index.html (uslub CSS + #bg #stage #chars #cap #front) -> timing.js -> ../core.js -> scenes.js
const $ = h => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const pr = (t, a, d) => cl((t - a) / d);
const eo = x => 1 - Math.pow(1 - x, 3);
const eo5 = x => 1 - Math.pow(1 - x, 5);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eb = x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { let x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const stage = document.getElementById('stage'), front = document.getElementById('front');
const L = (h, par = stage) => { const e = $(h); e.classList.add('it'); par.appendChild(e); return e; };
const EL = 'assets/';
const I = (set, name, w, st = '') => `<img class="el" src="${EL}${set}/${name}.png" style="width:${w}px;${st}">`;
const EM = (c, s = 40, st = '') => `<img src="assets/emoji/${c}.png" style="width:${s}px;height:${s}px;vertical-align:-${Math.round(s*.18)}px;${st}">`;
const T = window.TIMING, P = T.parts, DUR = T.dur; window.DUR = DUR;
const PI = n => { const i = P.findIndex(p => p.name === n); if (i < 0) console.error('NOPART', n); return i; };
const PS = n => P[PI(n)].start, PE = n => P[PI(n)].end;
const norm = s => s.toLowerCase().replace(/[ʻ’‘`]/g, "'").replace(/[^a-z0-9']/g, '');
function A(n, w, k = 1) { const p = P[PI(n)]; let c = 0; for (const t of p.toks) if (norm(t.w).startsWith(norm(w)) && ++c === k) return t.s; console.error('NOWORD', n, w); return p.start; }
function AE(n, w, k = 1) { const p = P[PI(n)]; let c = 0; for (const t of p.toks) if (norm(t.w).startsWith(norm(w)) && ++c === k) return t.e; console.error('NOWORD', n, w); return p.end; }
const SFX = []; const sfx = (t, k, v = 1) => SFX.push([+t.toFixed(3), k, v]); window.SFX = SFX;
const SC = []; const add = f => SC.push(f);

// el ni [a,b] oralig'ida (x,y) markazda ko'rsatish
function show(el, t, a, b, x, y, o = {}) {
  const kind = o.kind || 'soft', din = o.din || .45, dout = o.dout || .3, S = o.s || 1, out = o.out || 'soft';
  const i = pr(t, a, din), u = pr(t, b, dout);
  if (t < a || t > b + dout) { if (el.style.visibility !== 'hidden') { el.style.opacity = 0; el.style.visibility = 'hidden'; } return 0; }
  el.style.visibility = 'visible';
  let s = 1, dx = 0, dy = 0, op = cl(i * 2.5) * (1 - u), r = o.r || 0;
  if (kind === 'pop') s = lerp(.2, 1, eb(i));
  if (kind === 'up') { dy = 140 * (1 - eo(i)); }
  if (kind === 'down') dy = -140 * (1 - eo(i));
  if (kind === 'left') dx = -1000 * (1 - eo5(i));
  if (kind === 'right') dx = 1000 * (1 - eo5(i));
  if (kind === 'zoom') s = lerp(1.7, 1, eo5(i));
  if (kind === 'zin') s = lerp(.55, 1, eo5(i));
  if (kind === 'drop') dy = -700 * (1 - eb(i));
  if (kind === 'fade') { }
  if (kind === 'soft') { s = lerp(.965, 1, eo(i)); dy = 26 * (1 - eo(i)); el.style.filter = i < 1 ? `blur(${(1 - eo(i)) * 16}px)` : ''; }
  if (kind === 'spin') { s = lerp(.2, 1, eb(i)); r += -90 * (1 - eo(i)); }
  if (kind === 'blur') el.style.filter = `blur(${(1 - eo(i)) * 26}px)`;
  if (out === 'shrink') s *= lerp(1, .7, eo(u));
  if (out === 'soft') { dy -= 14 * eo(u); if (u > 0) el.style.filter = `blur(${eo(u) * 12}px)`; }
  if (out === 'up') dy -= 200 * eo(u);
  if (out === 'left') dx -= 1100 * eio(u);
  if (out === 'right') dx += 1100 * eio(u);
  if (o.float) dy += Math.sin(t * 1.8 + (o.ph || 0)) * o.float;
  if (o.rot) r += Math.sin(t * 1.3 + (o.ph || 0)) * o.rot;
  if (o.drift) s *= 1 + (t - a) * o.drift;
  el.style.opacity = op;
  el.style.transform = `translate(${x + dx}px,${y + dy}px) translate(-50%,-50%) scale(${s * S}) rotate(${r}deg)`;
  return i;
}

// ---------- qahramonlar ----------
const CH = { B: { el: document.getElementById('cBot'), im: {}, pz: [] }, U: { el: document.getElementById('cUk'), im: {}, pz: [] } };
['B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08'].forEach(p => { const i = $(`<img src="assets/poza/${p}.png">`); CH.B.el.appendChild(i); CH.B.im[p] = i; });
['U01', 'U02', 'U03', 'U04', 'U05', 'U06', 'U07', 'U08', 'U09', 'U10'].forEach(p => { const i = $(`<img src="assets/poza/${p}.png">`); CH.U.el.appendChild(i); CH.U.im[p] = i; });
const pose = (c, t, p) => CH[c].pz.push([t, p]);
const HIDE = []; // [a,b] — qahramonlar pastga yashirinadi (to'liq ekran sahnalar)
const hideChars = (a, b) => HIDE.push([a, b]);
const actK = (c, t) => P.reduce((m, p) => p.name[0] !== c ? m : Math.max(m, Math.min(eo(pr(t, p.start - .3, .3)), 1 - eo(pr(t, p.end + .05, .3)))), 0);
const CHCFG = { dim: true, scaleIdle: .8, scaleAct: 1.1 };
function chars(t) {
  const hid = HIDE.reduce((m, [a, b]) => Math.max(m, Math.min(eo(pr(t, a - .35, .35)), 1 - eo(pr(t, b, .4)))), 0);
  ['B', 'U'].forEach((c, ci) => {
    const C = CH[c]; let cur = C.pz[0] || [0, c === 'B' ? 'B01' : 'U10']; C.pz.forEach(p => { if (t >= p[0]) cur = p; });
    const k = pr(t, cur[0], .25), a = actK(c, t);
    const intro = eo(pr(t, .1 + ci * .2, .6));
    Object.entries(C.im).forEach(([id, im]) => {
      if (id !== cur[1]) { if (im.style.opacity !== '0') im.style.opacity = 0; return; }
      im.style.opacity = 1;
      const bob = Math.sin(t * lerp(1.6, 3.4, a) + ci) * lerp(3, 9, a), sq = lerp(.94, 1, eb(k));
      im.style.transform = `translateY(${bob + (1 - k) * 18 + (1 - intro) * 800 + hid * 900}px) scale(${sq},${2 - sq})`;
      im.style.transformOrigin = '50% 100%';
    });
    if (CHCFG.dim) C.el.style.filter = `saturate(${lerp(.75, 1, a)}) brightness(${lerp(.93, 1, a)})`;
    C.el.style.transform = `scale(${lerp(CHCFG.scaleIdle, CHCFG.scaleAct, a)})`; C.el.style.transformOrigin = '50% 100%';
    C.el.style.zIndex = a > .5 ? 2 : 1;
    const sh = document.getElementById(c === 'B' ? 'shB' : 'shU'); if (sh) { sh.style.transform = `scale(${lerp(.8, 1.15, a)})`; sh.style.opacity = 1 - hid; }
  });
}

// ---------- subtitr: so'zma-so'z, 3–4 so'zdan guruh ----------
const capEl = document.getElementById('cap'), GROUPS = [];
const CAP = { max: 4, emph: new Set(), who: { B: 'ROBOT', U: 'USTOZ' } };
function buildCaps() {
  P.forEach(p => {
    let cur = [];
    const flush = () => { if (!cur.length) return; GROUPS.push({ who: p.name[0], toks: cur }); cur = []; };
    p.toks.forEach(tk => { cur.push(tk); if (cur.length >= CAP.max || /[.!?:—…]$/.test(tk.w) || (/,$/.test(tk.w) && cur.length >= 2)) flush(); });
    flush();
  });
  GROUPS.forEach(g => {
    const el = $(`<div class="grp ${g.who === 'B' ? 'bot' : 'uk'}">${CAP.who[g.who] ? `<div class="who">${CAP.who[g.who]}</div>` : ''}</div>`);
    g.ws = g.toks.filter(tk => tk.w !== '—').map(tk => {
      const w = $(`<span class="w">${tk.w}</span>`);
      const p = CAP.emph.has(norm(tk.w)); if (p) w.classList.add('em');
      el.appendChild(w); return { w, t: tk.s, p };
    });
    capEl.appendChild(el); g.el = el; g.a = g.toks[0].s - .08;
  });
  GROUPS.forEach((g, gi) => { const nx = GROUPS[gi + 1]; g.b = Math.min(g.toks[g.toks.length - 1].e + .6, nx ? nx.toks[0].s - .08 : DUR); });
}
const CAPHIDE = []; const hideCaps = (a, b) => CAPHIDE.push([a, b]);
function caps(t) {
  const off = CAPHIDE.some(([a, b]) => t >= a && t < b);
  GROUPS.forEach(g => {
    if (off || t < g.a || t >= g.b) { if (g.el.style.opacity !== '0') g.el.style.opacity = 0; return; }
    const k = eo(pr(t, g.a, .14)), u = pr(t, g.b - .12, .12);
    g.el.style.opacity = k * (1 - u); g.el.style.transform = `translateY(${(1 - k) * 26}px)`;
    g.ws.forEach(w => { const on = t >= w.t - .04; w.w.classList.toggle('on', on); });
  });
}

// ---------- fon / hud: scenes.js o'zi to'ldiradi ----------
let BG = () => { }, HUD = () => { };
const VIDS = [];
function clip(el, a, b, c0 = 0, sp = 1) { VIDS.push({ v: el.querySelector('video'), a, b, c0, sp }); }
async function vids(t) {
  const ps = [];
  VIDS.forEach(o => {
    if (t < o.a - .5 || t > o.b + .5) return;
    const want = Math.max(0, Math.min((o.v.duration || 999) - .05, o.c0 + Math.max(0, t - o.a) * o.sp));
    if (Math.abs(o.v.currentTime - want) > .001) ps.push(new Promise(r => { const done = () => { o.v.removeEventListener('seeked', done); r(); }; o.v.addEventListener('seeked', done); o.v.currentTime = want; setTimeout(r, 1500); }));
  });
  await Promise.all(ps);
}
window.renderAt = async function (t) { BG(t); SC.forEach(f => f(t)); chars(t); caps(t); HUD(t); await vids(t); };
window.ready = Promise.all([...document.images].map(im => im.complete ? 1 : new Promise(r => { im.onload = im.onerror = r; setTimeout(r, 8000); })));

// ---------- "Qanday boshlayman?": Telegram qidiruv (@makefybot) + brauzer (makefy.uz), matn yozilib chiqadi ----------
// ta: Telegram qatori, tb: brauzer qatori, b: tugash. o: {w, s, font, par, dark}
function howTo(ta, tb, b, x = 540, y = 600, o = {}) {
  const font = o.font || 'Inter, Poppins, Montserrat, sans-serif', W = o.w || 800;
  const row = (ico, lab, cls) => `<div class="${cls}" style="display:flex;align-items:center;gap:24px;background:#fff;border-radius:34px;padding:20px 28px;box-shadow:0 20px 44px rgba(0,0,0,.16),0 0 0 2px rgba(0,0,0,.05)">${ico}<div style="flex:1;min-width:0"><div style="font:600 24px ${font};color:#8a8a8a;letter-spacing:1px">${lab}</div><div style="font:800 54px ${font};color:#151515;line-height:1.12;white-space:nowrap"><span class="tx"></span><span class="cu" style="color:#2AABEE;font-weight:400">|</span></div></div></div>`;
  const tg = `<div style="width:88px;height:88px;border-radius:50%;background:linear-gradient(180deg,#37BBFE,#1E96C8);display:flex;align-items:center;justify-content:center;flex:none"><svg width="50" height="50" viewBox="0 0 24 24"><path fill="#fff" d="M2.6 11.2l17.6-6.8c.8-.3 1.6.2 1.3 1.5l-3 14.2c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.7 14.1 2.1 12.7c-1-.3-1-1 .5-1.5z"/></svg></div>`;
  const gl = `<div style="width:88px;height:88px;border-radius:50%;background:#151515;display:flex;align-items:center;justify-content:center;flex:none"><svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7"><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.6 3.8 5.6 3.8 9.2s-1.2 6.6-3.8 9.2c-2.6-2.6-3.8-5.6-3.8-9.2S9.4 5.4 12 2.8z"/></svg></div>`;
  const e = L(`<div style="width:${W}px;text-align:left">${row(tg, 'Telegram qidiruv', 'r1')}<div class="yk" style="text-align:center;font:800 30px ${font};color:#9a9a9a;margin:16px 0;letter-spacing:6px">YOKI</div>${row(gl, 'Brauzer', 'r2')}</div>`, o.par);
  const r2 = e.querySelector('.r2'), yk = e.querySelector('.yk'), t1 = e.querySelector('.r1 .tx'), t2 = e.querySelector('.r2 .tx'), c1 = e.querySelector('.r1 .cu'), c2 = e.querySelector('.r2 .cu');
  const S1 = '@makefybot', S2 = 'makefy.uz';
  add(t => {
    show(e, t, ta, b, x, y, { kind: 'up', din: .4, s: o.s || 1 });
    const k2 = eo(pr(t, tb, .35));
    r2.style.opacity = yk.style.opacity = k2; r2.style.transform = `translateY(${(1 - k2) * 40}px)`;
    t1.textContent = S1.slice(0, Math.round(pr(t, ta + .2, .75) * S1.length));
    t2.textContent = S2.slice(0, Math.round(pr(t, tb + .2, .6) * S2.length));
    const blink = (Math.floor(t * 2.5) % 2) ? 1 : 0;
    c1.style.opacity = t < tb ? blink : 0; c2.style.opacity = t >= tb ? blink : 0;
  });
  sfx(ta, 'pop', .7); sfx(ta + .2, 'key', .6); sfx(tb, 'pop', .7); sfx(tb + .2, 'key', .6);
  return e;
}
