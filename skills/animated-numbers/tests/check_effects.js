// Browser check for number-effects.js. Needs Playwright: node check_effects.js [screenshot-dir]
const path = require('path');
const { chromium } = require('playwright');
const shots = process.argv[2];
const url = 'file://' + path.join(__dirname, '..', 'assets', 'gallery.html');
const CASES = [
  [984, 1284, {}], [1284, 984, {}], [0, 48250, {}], [999, 1000, {}], [1000, 999, {}], [0, 0, {}],
  [9.5, 10.25, {}], [-120, 45, {}], [45, -120, {}], [0.1, 0.3, { intl: { style: 'percent' }, decimals: 1 }],
  [999.99, 1000, { locale: 'en-US', decimals: 2, intl: { style: 'currency', currency: 'USD' } }],
  [80, 1250.5, { locale: 'pt-BR', decimals: 2, intl: { style: 'currency', currency: 'BRL' } }],
];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1500 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  const fails = await page.evaluate(async (CASES) => {
    const out = [], host = document.createElement('div');
    host.style.cssText = 'font-size:40px;position:fixed;top:0;left:0';
    document.body.append(host);
    const fmt = (n, a, b, o) => {
      const d = o.decimals ?? Math.max(...[a, b].map((x) => (String(x).split('.')[1] || '').length));
      return new Intl.NumberFormat(o.locale, { minimumFractionDigits: d, maximumFractionDigits: d, ...o.intl }).format(n);
    };
    for (const [name, fx] of Object.entries(NumberFX.effects)) for (const [a, b, o] of CASES) {
      const id = `${name} ${a}->${b}`;
      const mk = () => { const e = document.createElement('span'); host.replaceChildren(e); return e; };
      // 1. ends on the exact value
      let el = mk();
      const draw = NumberFX.create(el, name, a, b, o);
      const plain = document.createElement('span'); plain.style.fontVariantNumeric = 'tabular-nums'; plain.textContent = fmt(a, a, b, o); host.append(plain);
      const was = plain.getBoundingClientRect().width; plain.remove();
      for (const p of [0, .2, .5, .8, .999]) {
        draw(p);
        const w = el.getBoundingClientRect().width;
        if (p === 0 && ['count', 'roll', 'swap'].includes(fx.group) && Math.abs(w - was) > 6) out.push(id + ` width jumps ${(w - was).toFixed(1)}px at the start`);
        if (['ring', 'spark'].includes(name) && !el.querySelector('svg')) out.push(id + ' lost its shape');
        if (/NaN|undefined|Infinity/.test(el.innerHTML)) out.push(id + ' bad output at ' + p);
      }
      const nearly = el.getBoundingClientRect().width;
      draw(1);
      if (!el.textContent.includes(fmt(b, a, b, o))) out.push(id + ' ended on ' + el.textContent);
      // 2. no width jump when it lands
      const jump = Math.abs(el.getBoundingClientRect().width - nearly);
      if (jump > 6) out.push(id + ' width jumps ' + jump.toFixed(1) + 'px on landing');
      // 3. frames are repeatable, in any order (video)
      const frame = (order) => { const e = mk(), d = NumberFX.create(e, name, a, b, o); let r; for (const p of order) { d(p); if (p === .37) r = e.innerHTML; } return r; };
      if (frame([.1, .2, .37]) !== frame([.9, 1, .37])) out.push(id + ' frame .37 depends on what was drawn before');
    }
    // 4. a newer play wins
    const el = document.createElement('span'); host.replaceChildren(el);
    const first = NumberFX.play(el, 'count', 0, 100, { duration: 400 });
    const second = NumberFX.play(el, 'ticker', 100, 205, { duration: 100 });
    if (await first !== false || await second !== true || el.textContent !== '205') out.push('interrupt: ' + el.textContent);
    // 5. screen readers get the final value at once
    const spoken = document.createElement('span'); host.replaceChildren(spoken);
    NumberFX.play(spoken, 'slot', 0, 777, { duration: 300 });
    if (spoken.lastChild.textContent !== '777' || spoken.firstChild.getAttribute('aria-hidden') !== 'true') out.push('screen reader text wrong');
    // 6. playOnView waits
    const low = document.createElement('p'); low.textContent = '500'; low.style.marginTop = '3000px'; document.body.append(low);
    const done = NumberFX.playOnView(low, 'count', 0, 500, { duration: 80 });
    await new Promise((r) => setTimeout(r, 150));
    if (low.textContent !== '500') out.push('playOnView started off screen');
    const box = low.getBoundingClientRect();
    scrollBy(0, box.top - innerHeight + box.height * 0.3);
    await new Promise((r) => setTimeout(r, 100));
    if (low.firstChild.textContent !== '0') out.push('playOnView shows ' + low.firstChild.textContent + ' while entering');
    low.scrollIntoView(); await done;
    if (low.textContent !== '500') out.push('playOnView ended on ' + low.textContent);
    low.remove(); host.remove(); scrollTo(0, 0);
    return out;
  }, CASES);
  if (shots) {
    for (const p of [0.25, 0.5, 0.75, 1]) {
      await page.evaluate((p) => cards.forEach(([n, el]) => {
        const fx = NumberFX.effects[n], g = fx.group === 'graphic';
        const s = document.createElement('span'); el.replaceChildren(s);
        NumberFX.create(s, n, g ? 0 : 984, 1284, { max: 1600, data: [984, 1100, 1000, 1200, 1150, 1284] })(p);
      }), p);
      await page.screenshot({ path: path.join(shots, `p${p * 100}.png`), fullPage: true });
    }
  }
  const calm = await browser.newPage({ reducedMotion: 'reduce' });
  await calm.goto(url);
  const t = await calm.evaluate(() => { const e = document.createElement('span'); document.body.append(e); NumberFX.play(e, 'slot', 0, 9000); return e.textContent; });
  if (t.replace(/\D/g, '') !== '9000') fails.push('reduced motion showed ' + t);
  await calm.setViewportSize({ width: 360, height: 700 });
  if (await calm.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fails.push('gallery scrolls sideways at 360px');
  await browser.close();
  fails.push(...errors);
  console.log(fails.length ? fails.join('\n') : `OK: 24 effects x ${CASES.length} cases`);
  process.exit(fails.length ? 1 : 0);
})();
