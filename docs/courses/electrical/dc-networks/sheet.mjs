#!/usr/bin/env node
// A contact sheet of a card lesson's canvas at every step (one picture per step), as the laptop shows it.
//   node build/electrical/dc-theory/sheet.mjs <body.html> <out.png> [--theme dark] [--steps 0,2,5] [--answer] [--wait 1500]
// --answer clicks Why? on quiz steps first, so the canvas shows its answer state too (a second picture).
import { readFileSync } from 'node:fs';
import { openApp } from '../../../tools/harness/page.mjs';

const file = process.argv[2], out = process.argv[3];
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const theme = arg('theme', 'light'), wait = +arg('wait', 1200), answer = process.argv.includes('--answer');
const app = await openApp({ width: 1440, height: 900 });
const { page } = app;
await page.goto(app.url('#/__eval'));
await page.evaluate((t) => { document.documentElement.dataset.muTheme = t; }, theme);
await page.evaluate(async (html) => {
  await U.rt.ready;
  document.getElementById('app').style.display = 'none';
  const box = document.createElement('div');
  box.style.cssText = 'max-width:852px;margin:16px auto;padding:0 16px;background:var(--bg)';
  document.body.appendChild(box);
  window.__m = U.sandbox.mount(box, { html });
  await Promise.race([window.__m.ready, new Promise((r) => setTimeout(r, 6000))]);
}, readFileSync(file, 'utf8'));
const info = await page.evaluate(() => window.__m.inputs());
const max = info.inputs.find((c) => c.id === 'step').max;
const steps = arg('steps') ? arg('steps').split(',').map(Number) : Array.from({ length: max + 1 }, (_, i) => i);
const fr = () => page.frames().find((f) => f !== page.mainFrame() && f.url() === 'about:srcdoc');
const fig = page.frameLocator('.kit-iframe').first().locator(arg('crop', '#scene')).first();
const cells = [];
for (const s of steps) {
  await page.evaluate((v) => window.__m.set('step', v), s);
  await page.waitForTimeout(wait);
  const name = await fr().evaluate(() => { const st = [...document.querySelectorAll('.kc-step')].find((e) => !e.hidden); return st ? st.querySelector('.kc-name').textContent + ' (' + st.dataset.mode + ')' : ''; });
  cells.push({ cap: s + ': ' + name, buf: await fig.screenshot() });
  if (answer && /quiz/.test(name)) {
    await fr().evaluate(() => { const b = [...document.querySelectorAll('.kc-whybtn')].find((x) => x.offsetParent !== null); if (b && !b.disabled) b.click(); });
    await page.waitForTimeout(wait);
    cells.push({ cap: s + ': after Why?', buf: await fig.screenshot() });
  }
}
const html = cells.map((c) => `<figure><img src="data:image/png;base64,${c.buf.toString('base64')}"><figcaption>${c.cap}</figcaption></figure>`).join('');
const sheet = await app.context.newPage();
await sheet.setViewportSize({ width: 1500, height: 900 });
await sheet.setContent(`<style>body{margin:10px;font:15px system-ui;background:#fff}main{display:grid;grid-template-columns:repeat(${arg('cols', 2)},1fr);gap:10px;align-items:start}
  figure{margin:0}img{width:100%;border:1px solid #ccc}figcaption{color:#333}</style><main>${html}</main>`);
await sheet.screenshot({ path: out, fullPage: true });
if (app.errors.length) console.log('errors', app.errors);
console.log(out, cells.length, 'pictures');
await app.close();
