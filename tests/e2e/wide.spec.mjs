#!/usr/bin/env node
// Wide mode (app/kit/kit.js, "wide mode"): a steps lesson (.pz > #prog, #stepbox, #nav) in a frame
// at least 700 px wide lays out in two columns, its pictures and their controls on the right; a
// screen with no picture keeps one column at a calm measure; a narrow frame gets the body's own
// DOM back exactly. A body that moves its own pieces between screens keeps working.
//   node tests/e2e/wide.spec.mjs
import { openApp, ROOT } from '../../tools/harness/page.mjs';
import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const OUT = join(ROOT, 'tests', 'out');
const PAGE = join(OUT, 'wide.html');
mkdirSync(join(OUT, 'kit'), { recursive: true });

let passed = 0;
const failures = [];
function expect(name, ok, detail) {
  if (ok) { passed++; console.log('  ok   ' + name); return; }
  failures.push(name);
  const d = detail === undefined ? '' : (typeof detail === 'string' ? detail : JSON.stringify(detail));
  console.log('  FAIL ' + name + (d ? '\n       ' + d.slice(0, 900) : ''));
}

const built = spawnSync(process.execPath, [join(ROOT, 'tools', 'build.mjs'), '--only', '32,33', '--out', PAGE], { encoding: 'utf8' });
if (built.status !== 0) { console.error(built.stdout, built.stderr); process.exit(1); }
console.log(built.stdout.trim());

// A small steps lesson in the ready-made lessons' skeleton. Its script moves its own pieces the way
// some lessons do: the words after the Play again row on a show screen, the readouts after the
// feedback on one screen, a paragraph added before the controls, the picture put back before the
// Play again row when it is not there (checked with nextElementSibling).
const LESSON = `<style>
  .pz { max-width: 30rem; }
  .pz > * + *, #stepbox > * + * { margin-top: 14px; }
  .task { font-size: 1.2rem; font-weight: 700; }
  .scene { display: block; width: 100%; }
</style>
<p class="lead">A bar cut into equal pieces, one step at a time.</p>
<div class="pz" id="pz">
  <div id="prog"></div>
  <div id="stepbox">
    <p class="k-label count" id="count"></p>
    <p class="task" id="task"></p>
    <svg class="scene" id="scene" viewBox="0 0 340 200" width="100%" role="img" aria-label="A bar"><rect id="bar" x="20" y="60" width="300" height="80" fill="var(--k-fill1)" stroke="var(--k-ink)"></rect></svg>
    <div class="replay" id="replay"></div>
    <div class="k-controls" id="ctl"></div>
    <p class="say" id="say"></p>
    <div class="k-readouts" id="outs"></div>
    <div class="row picks" id="picks"></div>
    <p class="fb" id="fb"></p>
  </div>
  <div class="row nav" id="nav"></div>
</div>
<p class="caption">Every bar here is one whole.</p>
<script>
  const el = (id) => document.getElementById(id);
  const stepper = K.stepper({ id: 'step', label: 'Step', steps: ['Look', 'Cut', 'Words only', 'Again'], value: 0, compact: true, into: '#prog' });
  K.control({ id: 'n', label: 'Pieces', min: 1, max: 8, step: 1, value: 4, into: '#ctl' });
  K.readout({ id: 'size', label: 'Each piece', decimals: 3, into: '#outs' });
  K.button({ label: 'Play again', secondary: true, into: '#replay', press: () => {} });
  K.button({ label: 'Half', secondary: true, into: '#picks', press: () => { el('fb').textContent = 'Not quite.'; } });
  K.button({ label: 'Continue', into: '#nav', press: () => stepper.set(Math.min(3, stepper.get() + 1), true) });
  K.model((p) => ({ size: 1 / p.n }));
  const box = el('stepbox'), task = el('task'), scene = el('scene'), outs = el('outs');
  let added = false;
  K.update((p) => {
    const s = p.step;
    el('count').textContent = 'Step ' + (s + 1) + ' of 4';
    task.textContent = ['This bar is one whole.', 'Cut it into equal pieces.', 'Words only on this screen. A fraction names a piece and then counts them.', 'The bar again.'][s];
    scene.toggleAttribute('hidden', s === 2);   // an <svg> has no .hidden property
    el('ctl').hidden = s === 2;
    el('replay').hidden = s !== 0;
    if (s === 0) { if (el('replay').nextElementSibling !== task) el('replay').after(task); }
    else if (el('count').nextElementSibling !== task) el('count').after(task);
    if (s === 1) { if (el('fb').nextElementSibling !== outs) el('fb').after(outs); }
    else if (el('say').nextElementSibling !== outs) el('say').after(outs);
    if (s === 1 && !added) { added = true; box.insertBefore(K.el('p', { id: 'late' }, 'Added before the controls.'), el('ctl')); }
    if (scene.nextElementSibling !== el('replay')) box.insertBefore(scene, el('replay'));
    const bar = el('bar');
    bar.setAttribute('width', String(Math.round(300 / p.n) * p.n));
    el('say').textContent = 'Each piece is one of ' + p.n + '.';
  });
  K.check('one piece of 4 is 0.25', () => K.near(K.at({ n: 4 }).size, 0.25, 1e-9));
  K.check('one piece of 2 is 0.5', () => K.near(K.at({ n: 2 }).size, 0.5, 1e-9));
  K.check('one piece of 1 is the whole', () => K.near(K.at({ n: 1 }).size, 1, 1e-9));
  K.ready();
</script>`;

const app = await openApp({ width: 900, height: 900, file: PAGE });
await app.page.goto(app.url('#/'));
await app.page.evaluate(() => U.rt.ready);
const kitErrors = [];
await app.page.exposeFunction('__kitError', (m) => kitErrors.push(m));
const mount = async (html, width) => {
  await app.page.evaluate(async ([h, w]) => {
    if (window.wm) window.wm.destroy();
    const box = document.getElementById('widebox') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'widebox' }));
    box.style.cssText = 'width:' + w + 'px;margin:0';
    document.getElementById('app').style.display = 'none';
    window.wm = U.sandbox.mount(box, { html: h, onError: (m) => window.__kitError(m) });
    await window.wm.ready;
    await new Promise((r) => setTimeout(r, 300));
  }, [html, width]);
  return app.page.frames().filter((f) => f !== app.page.mainFrame() && !f.isDetached() && f.url() === 'about:srcdoc').pop();
};
const setStep = async (v) => { await app.page.evaluate((s) => window.wm.set('step', s), v); await app.page.waitForTimeout(200); };
const resize = async (w) => { await app.page.evaluate((x) => { document.getElementById('widebox').style.width = x + 'px'; }, w); await app.page.waitForTimeout(400); };
// The layout as the frame sees it.
const look = (fr) => fr.evaluate(() => {
  const sb = document.getElementById('stepbox'), col = sb.querySelector(':scope > .k-figcol'), de = document.documentElement;
  const r = (e) => { const b = e.getBoundingClientRect(); return { l: Math.round(b.left), r: Math.round(b.right), t: Math.round(b.top), w: Math.round(b.width) }; };
  const ids = (parent) => Array.from(parent.childNodes).filter((n) => n.nodeType === 1 || n.nodeType === 8).map((n) => n.nodeType === 8 ? '#comment' : n.id || n.className);
  return {
    wide: de.classList.contains('k-wide'), solo: de.classList.contains('k-wide-solo'), col: !!col,
    colIds: col ? Array.from(col.children).map((e) => e.id) : [], kids: ids(sb), comments: ids(sb).filter((x) => x === '#comment').length,
    sb: r(sb), task: r(document.getElementById('task')), count: r(document.getElementById('count')), scene: r(document.getElementById('scene')),
    colBox: col ? r(col) : null, prog: r(document.getElementById('prog')), nav: r(document.getElementById('nav')), cw: de.clientWidth, sw: de.scrollWidth,
    late: document.getElementById('late') ? document.getElementById('late').parentNode.id || document.getElementById('late').parentNode.className : null,
  };
});

console.log('\ntwo columns at 800 px');
let fr = await mount(LESSON, 800);
let s = await look(fr);
expect('at 800 px the page is in wide mode with a picture column first in #stepbox', s.wide && !s.solo && s.col && s.kids[0] === 'k-figcol', s);
expect('the picture, its Play again row, its controls and its readouts are in the column, in the body\'s order', s.colIds.join() === 'scene,replay,ctl,outs', s.colIds);
expect('the words sit left of the picture, the picture in the right half, level with the words', s.task.r <= s.colBox.l - 20 && s.colBox.l > s.sb.l + s.sb.w * 0.4 && Math.abs(s.scene.t - s.task.t) <= 30, s);
expect('the progress bar and Back/Continue span the full width, the count line sits above both columns', s.prog.w >= s.cw - 60 && s.nav.w >= s.cw - 60 && s.sb.w >= s.cw - 60 &&
  s.count.l === s.sb.l && s.count.t < s.colBox.t && s.count.t < s.task.t, s);
expect('the picture column is as wide as a phone\'s column (308 px), the words get the rest', s.colBox.w === 308 && s.task.w >= 380, s);
expect('nothing overflows sideways', s.sw <= s.cw, s);

console.log('\na body that moves its own pieces');
await setStep(1);
s = await look(fr);
expect('the words the body moved after the Play again row went back among the words (not into the picture column)', s.task.r <= s.colBox.l && !s.colIds.includes('task'), s);
expect('a paragraph inserted before a moved control lands among the words, at the control\'s place', s.late === 'stepbox' && s.kids.indexOf('late') >= 0, s);
expect('readouts the body moved after its feedback stay in the picture column', s.colIds.includes('outs'), s.colIds);
await setStep(3);
s = await look(fr);
expect('screen 4: two columns again, the picture first in its column', s.wide && !s.solo && s.colIds[0] === 'scene', s);
expect('no errors from the body\'s DOM moves', !kitErrors.length, kitErrors);

console.log('\na screen with no picture');
await setStep(2);
s = await look(fr);
expect('no picture showing: one column (k-wide-solo), the column gone, the DOM as the body wrote it', s.wide && s.solo && !s.col && !s.comments, s);
expect('...its words at a calm measure, wider than a phone column (46rem at most)', s.sb.w <= 46 * 16 + 1 && s.sb.w >= 600 && s.task.w >= 500, s);
await setStep(0);
s = await look(fr);
expect('back on a screen with a picture: two columns', s.wide && !s.solo && s.col, s);

console.log('\nnarrow again');
await setStep(1);
await resize(340);
s = await look(fr);
// The same body opened at 340 px and taken to the same screen, never wide: the order to match.
const frN = await (async () => {
  const keep = fr;
  const f2 = await mount(LESSON, 340);
  await setStep(1);
  const want = await look(f2);
  return { keep, want };
})();
expect('below 700 px: no wide mode, no column, no comments left', !s.wide && !s.col && !s.comments, s);
expect('...and #stepbox holds exactly what the body built, in its order', s.kids.join() === frN.want.kids.join(), { got: s.kids, want: frN.want.kids });

console.log('\nwidening again');
fr = await mount(LESSON, 340);
await setStep(1);
await resize(800);
s = await look(fr);
expect('a frame that widens past 700 px gets the two columns', s.wide && !s.solo && s.col && s.colIds.includes('scene'), s);
await resize(1040);
s = await look(fr);
expect('at 1040 px, with room beside it, the picture column is as wide as the page\'s own column (30rem)', s.colBox.w === 480 && s.task.w >= 340 && s.task.r <= s.colBox.l - 20, s);
await resize(340);
s = await look(fr);
expect('...and loses them again when it narrows', !s.wide && !s.col && s.kids.join() === frN.want.kids.join(), s.kids);

console.log('\nthe self-test');
const rep = await app.page.evaluate((h) => U.sandbox.test(h, { widths: [340, 720, 1040] }), LESSON);
expect('the lesson passes the self-test at 340, 720 and 1040 px (two columns at 720 and 1040)', rep.ok, { errors: rep.errors, clipped: rep.clipped, problems: rep.sweep && rep.sweep.problems, overflow: rep.overflowDetail });

console.log('\npages without #stepbox');
const exDir = join(ROOT, 'app', 'kit', 'examples');
const ex = readdirSync(exDir).filter((f) => f.endsWith('.html')).sort()[0];
fr = await mount(readFileSync(join(exDir, ex), 'utf8'), 800);
const plain = await fr.evaluate(() => ({ wide: document.documentElement.className, col: !!document.querySelector('.k-figcol'), stepbox: !!document.getElementById('stepbox') }));
expect('an interactive with no #stepbox (' + ex + ') is left alone at 800 px', !plain.stepbox && !/k-wide/.test(plain.wide) && !plain.col, plain);
await app.page.screenshot({ path: join(OUT, 'kit', 'wide-plain-800.png') });
fr = await mount(LESSON, 800);
await (await app.page.$('#widebox iframe')).screenshot({ path: join(OUT, 'kit', 'wide-lesson-800.png') });

const pageErrors = app.errors.filter((e) => !/Failed to load/.test(e));
expect('no page errors', !pageErrors.length, pageErrors);
await app.close();
console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log(failures.map((f) => '  - ' + f).join('\n')); process.exit(1); }
