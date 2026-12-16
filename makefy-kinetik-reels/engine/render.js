// node engine/render.js <loyiha> preview 1.0 7.5 ...      -> <loyiha>/prev/<t>.jpg
// node engine/render.js <loyiha> full out.mp4 [from] [to] -> ovozsiz 30fps 1080x1920
let puppeteer;
try { puppeteer = require('puppeteer-core'); } catch (e) { console.error('puppeteer-core topilmadi: to\'plam papkasida "npm install" qiling'); process.exit(2); }
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const CHROME = process.env.CHROME || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  (process.env.LOCALAPPDATA || '') + '/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'
].find(p => { try { return require('fs').existsSync(p); } catch (e) { return false; } });
if (!CHROME) { console.error('Chrome/Edge topilmadi: CHROME muhit o\'zgaruvchisiga yo\'lini yozing'); process.exit(2); }
(async () => {
  const [vid, mode, ...args] = process.argv.slice(2);
  const D = path.resolve(vid);
  // loyiha index.html ni engine/base.html dan yasash (yo'llar to'plam ildiziga nisbatan)
  const ROOT = path.resolve(__dirname, '..'), rel = path.relative(ROOT, D).split(path.sep).join('/');
  const back = path.relative(D, ROOT).split(path.sep).join('/') + '/';
  fs.writeFileSync(path.join(D, 'index.html'), fs.readFileSync(path.join(__dirname, 'base.html'), 'utf8').replace('<base href="../../">', `<base href="${back}">`).split('{{P}}').join(rel));
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-color-profile=srgb', '--autoplay-policy=no-user-gesture-required', ...(process.getuid && process.getuid() === 0 ? ['--no-sandbox'] : [])] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGEERR', e.message));
  page.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') console.log('CONSOLE', m.text()); });
  // shriftlar tarmoqdan (Google Fonts) keladi: yuklanmasa qayta urinadi, bo'lmasa xato bilan chiqadi
  const fontOk = () => page.evaluate(() => (window.FONTS || []).every(spec => {
    const fam = spec.replace(/^.*?\d+px\s+/, '').replace(/"/g, '').trim();
    return [...document.fonts].some(f => f.family.replace(/"/g, '') === fam && f.status === 'loaded');
  }));
  for (let att = 0; ; att++) {
    await page.goto('file:///' + path.join(D, 'index.html').split(path.sep).join('/'), { waitUntil: 'networkidle0', timeout: 120000 });
    await page.evaluate(async () => {
      await Promise.all((window.FONTS || []).map(f => document.fonts.load(f, "Oʻz BOT 0123456789 g'").catch(() => 0)));
      await document.fonts.ready;
      await Promise.all([...document.images].map(im => im.complete ? 1 : new Promise(r => { im.onload = im.onerror = r; setTimeout(r, 10000); })));
      await Promise.all([...document.images].map(im => im.decode ? im.decode().catch(() => 0) : 0));
    });
    if (await fontOk()) break;
    console.log('FONTS NOT LOADED, retry', att + 1);
    if (att >= 5) { console.error('FONTS FAILED'); await browser.close(); process.exit(3); }
    await new Promise(r => setTimeout(r, 5000));
  }
  console.log('fonts', await page.evaluate(() => (window.FONTS || []).map(f => f + '=' + document.fonts.check(f)).join(' | ')));
  const bad = await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.src));
  if (bad.length) console.log('BADIMG', bad.join('\n'));
  const cdp = await page.createCDPSession();
  const shot = async () => Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 93, optimizeForSpeed: true })).data, 'base64');
  if (mode === 'preview') {
    fs.mkdirSync(path.join(D, 'prev'), { recursive: true });
    for (const t of args) { await page.evaluate(x => renderAt(x), +t); await new Promise(r => setTimeout(r, 40)); fs.writeFileSync(path.join(D, 'prev', `${t}.jpg`), await shot()); }
    fs.writeFileSync(path.join(D, 'sfx.json'), JSON.stringify(await page.evaluate(() => window.SFX)));
  } else {
    const out = args[0]; const FPS = 30; const dur = await page.evaluate(() => window.DUR);
    const from = +(args[1] || 0), to = Math.min(+(args[2] || dur), dur);
    const N0 = Math.round(from * FPS), N1 = Math.round(to * FPS);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let i = N0; i < N1; i++) {
      await page.evaluate(x => renderAt(x), i / FPS);
      const b = await shot();
      if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 300 === 0) console.log(`frame ${i}/${N1} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    fs.writeFileSync(path.join(D, 'sfx.json'), JSON.stringify(await page.evaluate(() => window.SFX)));
    console.log('done', N1 - N0, 'frames');
  }
  await browser.close();
})();
