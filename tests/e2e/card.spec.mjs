#!/usr/bin/env node
// The lesson card (K.lessonCard, app/kit/KIT.md; the electrical curriculum's lessons) and the
// laptop lesson's Practice problems (50-lesson-wide.js):
//   the card: progress bar and "Step n of N"; the words left, the canvas right (stacked under 640 px);
//   a pick question with Check and Why?, each wrong option's own misconception, the canvas held with
//   its readouts as ? until answered; a typed answer that takes another prefix (0.5 A as 500 mA);
//   the footnote; Back, Next and Finish; answers told to the app; STEPS ready for guide.mjs.
//   the Practice tab: a problem with New numbers, one more go after a wrong answer, then the answer
//   and the working; a right answer in another prefix; the lesson's tips below.
//   node tests/e2e/card.spec.mjs
import { openApp, ROOT } from '../../tools/harness/page.mjs';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const OUT = join(ROOT, 'tests', 'out');
const PAGE = join(OUT, 'card.html');
mkdirSync(OUT, { recursive: true });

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

const LESSON = `<div id="card"></div>
<script>
const STEPS = [
  { name: 'Charge goes round', mode: 'explore', section: 1, text: 'Turn the voltage up and watch the **current** rise.\\n\\nThe [[charge]] is never used up.', state: { V: 12 }, foot: 'A 12 V battery and a 6 Ω lamp.' },
  { name: 'Double the resistance', mode: 'quiz', section: 2, task: 'R doubles from 6 Ω to 12 Ω. What does the ammeter read now?', state: { V: 12 },
    options: [{ label: '1 A', right: true, why: 'Twice the resistance lets half the current through.' },
      { label: '4 A', why: 'More resistance never lets more current through. It pushes back on the flow.' },
      { label: '2 A', why: 'That is the current before the change.' }],
    why: 'Cover I in the VIR triangle: 12 ÷ 12 = 1 A.' },
  { name: 'A small current', mode: 'quiz', section: 2, task: 'A 12 V supply across 24 Ω. Find the current.', answer: { value: 0.5, unit: 'A', decimals: 2, slips: [{ value: 288, why: 'That multiplies. Cover I: V over R means divide.' }] },
    hint: 'Cover I in the VIR triangle: I = V ÷ R.', why: 'I = 12 ÷ 24 = 0.5 A.', state: { V: 12 }, foot: 'A small load.' },
  { name: 'Put together', mode: 'synthesise', text: 'Current, voltage and resistance always fit V = IR.', state: { V: 24 } },
];
const card = K.lessonCard({ into: '#card', steps: STEPS, show(state) { if (state.V != null) vc.set(state.V, true); } });
const vc = K.control({ id: 'V', label: 'Voltage', min: 0, max: 48, step: 1, value: 12, unit: 'V', into: card.controls });
K.readout({ id: 'I', label: 'Current', unit: 'A', decimals: 2, into: card.readouts });
const svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A loop' });
card.fig.appendChild(svg);
svg.appendChild(K.svg('rect', { x: 60, y: 60, width: 440, height: 300, fill: 'none', stroke: 'currentColor', 'stroke-width': 3 }));
const q = K.svg('text', { id: 'ask', x: 280, y: 220, 'text-anchor': 'middle', 'font-size': 40 }, '?');
svg.appendChild(q);
K.model((p) => ({ I: p.V / 6 }));
K.update(() => { q.style.display = card.asking() ? '' : 'none'; });
K.check('12 V across 6 Ω is 2 A', () => K.near(K.at({ V: 12 }).I, 2));
K.ready();
</script>`;

const app = await openApp({ width: 1000, height: 900, file: PAGE });
await app.page.goto(app.url('#/'));
await app.page.evaluate(() => U.rt.ready);
await app.page.exposeFunction('__told', (a) => { told.push(a); });
await app.page.exposeFunction('__done', () => { done++; });
const told = [];
let done = 0;
const mount = async (width) => {
  await app.page.evaluate(async (w) => {
    if (window.cm) window.cm.destroy();
    const box = document.getElementById('cardbox') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'cardbox' }));
    box.style.cssText = 'width:' + w + 'px;margin:0';
    document.getElementById('app').style.display = 'none';
    window.cm = U.sandbox.mount(box, { html: window.__lesson, onAnswer: (a) => window.__told(a), onComplete: () => window.__done() });
    window.__checks = await window.cm.ready;
    await new Promise((r) => setTimeout(r, 300));
  }, width);
  return app.page.frames().filter((f) => f !== app.page.mainFrame() && !f.isDetached() && f.url() === 'about:srcdoc').pop();
};
await app.page.evaluate((h) => { window.__lesson = h; }, LESSON);
const look = (fr) => fr.evaluate(() => {
  const r = (e) => { if (!e) return null; const b = e.getBoundingClientRect(); return { l: Math.round(b.left), r: Math.round(b.right), t: Math.round(b.top), b: Math.round(b.bottom), w: Math.round(b.width) }; };
  const vis = (e) => !!e && e.offsetParent !== null;
  const step = [...document.querySelectorAll('.kc-step')].find((e) => !e.hidden);
  const ro = document.querySelector('.kc-readouts .k-readout-value');
  return {
    count: document.querySelector('.kc-count').textContent, bar: document.querySelector('.kc-bar > i').style.width,
    name: step && step.querySelector('.kc-name').textContent, words: r(document.querySelector('.kc-words')), fig: r(document.querySelector('.kc-fig')),
    foot: document.querySelector('.kc-foot').textContent, footShown: !document.querySelector('.kc-foot').hidden,
    held: document.querySelector('.kc-fig').classList.contains('is-held'), sliderOff: document.querySelector('.kc-controls input').disabled,
    roShown: ro ? getComputedStyle(ro).visibility : null, ask: getComputedStyle(document.getElementById('ask')).display,
    picks: [...document.querySelectorAll('#picks button')].map((b) => b.textContent.replace(/\s+/g, ' ')), nbsp: [...document.querySelectorAll('#picks button')].every((b) => /\d\u00a0A/.test(b.textContent)), picksId: document.querySelectorAll('[id="picks"]').length,
    fb: step && step.querySelector('.kc-fb') ? step.querySelector('.kc-fb').textContent : '', fbState: step && step.querySelector('.kc-fb') ? step.querySelector('.kc-fb').getAttribute('data-state') : null,
    why: step && step.querySelector('.kc-why') ? !step.querySelector('.kc-why').hidden : false,
    back: document.querySelector('.kc-back').disabled, next: document.querySelector('.kc-next').textContent, nextOff: document.querySelector('.kc-next').disabled,
    strong: !!(step && step.querySelector('.kc-text b')), term: !!(step && step.querySelector('.kc-text .term')), paras: step ? step.querySelectorAll('.kc-text p').length : 0,
    want: STEPS.map((d) => d.want || null), show: STEPS.map((d) => !!d.show), S: typeof S === 'object' ? S.map((x) => x.res) : null,
    sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
  };
});
const click = (fr, sel, text) => fr.evaluate(([s, t]) => {
  const b = [...document.querySelectorAll(s)].find((x) => x.offsetParent !== null && (!t || x.textContent.replace(/\s+/g, ' ').trim() === t));
  if (!b) throw new Error('no ' + s + ' ' + (t || ''));
  b.click();
}, [sel, text || '']);
const wait = (ms = 250) => app.page.waitForTimeout(ms);

console.log('\nthe card at 860 px');
let fr = await mount(860);
const checks = await app.page.evaluate(() => window.__checks);
expect('the self-test passes', Array.isArray(checks) && checks.every((c) => c.ok), checks);
let s = await look(fr);
expect('the top says Step 1 of 4 and the bar is a quarter full', s.count === 'Step 1 of 4' && parseFloat(s.bar) === 25, s);
expect('the words sit left of the canvas, side by side', s.words.r <= s.fig.l && Math.abs(s.words.t - s.fig.t) < 40, s);
expect('bold, a key term and two paragraphs', s.strong && s.term && s.paras === 2, s);
expect('the footnote shows', s.footShown && /12 V battery/.test(s.foot), s.foot);
expect('Back is off on the first step; Next says Next', s.back && s.next === 'Next', s);
expect('the canvas is live on an explore step', !s.held && !s.sliderOff && s.ask === 'none', s);
expect('STEPS are ready for the guide: show steps marked, a quiz names its right answer', s.show.join() === 'true,false,false,true' && s.want[1] === '1 A' && s.want[2] === '0.50 A', s);
expect('nothing overflows sideways', s.sw <= s.cw, s);

console.log('\na pick question');
await click(fr, '.kc-next');
await wait();
s = await look(fr);
expect('step 2 says Question, the bar at half', s.count === 'Step 2 of 4 · Question' && parseFloat(s.bar) === 50, s);
expect('the canvas is held: its slider off, its readout ?, its ? marker drawn', s.held && s.sliderOff && s.roShown === 'hidden' && s.ask !== 'none', s);
expect('the options are in #picks (one on the page), shown in an order of their own', s.picks.slice().sort().join() === '1 A,2 A,4 A' && s.picks.join() !== '1 A,4 A,2 A' && s.picksId === 1, s);
expect('a number keeps its unit on its line (no-break space)', s.nbsp, s);
await click(fr, '#picks button', '4 A');
await click(fr, '.kc-check');
await wait();
s = await look(fr);
expect('a wrong pick explains its own misconception, never a bare "try again"', s.fbState === 'wrong' && /Not that one/.test(s.fb) && /pushes back on the flow/.test(s.fb), s.fb);
expect('still held after a wrong answer', s.held, s);
await click(fr, '#picks button', '1 A');
await click(fr, '.kc-check');
await wait();
s = await look(fr);
expect('the right pick says Right, on another go, with its reason', s.fbState === 'right' && /Right, on another go/.test(s.fb) && /half the current/.test(s.fb), s.fb);
expect('the canvas lets go: slider on, readout back, ? gone', !s.held && !s.sliderOff && s.roShown === 'visible' && s.ask === 'none', s);
expect('S marks it right for the guide', s.S[1] === 'right', s.S);
await click(fr, '.kc-whybtn');
await wait();
s = await look(fr);
expect('Why? shows the summary', s.why, s);
expect('each Check was told to the app (wrong, then right)', told.length === 2 && told[0].state === 'wrong' && told[1].state === 'right' && told[0].id === 'kc2' && told[0].step === 1, told);

console.log('\na typed answer');
await click(fr, '.kc-next');
await wait();
const type = async (text) => { await fr.evaluate((t) => { const i = [...document.querySelectorAll('.k-answer-input')].find((x) => x.offsetParent !== null); i.value = t; i.dispatchEvent(new Event('input', { bubbles: true })); }, text); await click(fr, '.kc-check'); await wait(); };
await type('288');
s = await look(fr);
expect('a named slip gets its own reason', s.fbState === 'wrong' && /V over R means divide/.test(s.fb), s.fb);
await type('7');
s = await look(fr);
expect('any other figure gets the step\'s hint', s.fbState === 'wrong' && /Cover I in the VIR triangle/.test(s.fb), s.fb);
await type('500 mA');
s = await look(fr);
expect('500 mA is right for 0.5 A', s.fbState === 'right' && !s.held, s);

console.log('\nback, finish and a narrow frame');
await click(fr, '.kc-back');
await wait();
s = await look(fr);
expect('Back returns to the pick question with its answer kept', s.name === 'Double the resistance' && s.fbState === 'right' && !s.held, s);
await app.page.evaluate(() => window.cm.set('step', 3));
await wait();
s = await look(fr);
expect('the host can set the step (the outline): the last step shows Finish', s.name === 'Put together' && s.next === 'Finish', s);
await click(fr, '.kc-next');
await wait();
s = await look(fr);
expect('Finish completes the lesson once', done === 1 && s.next === 'Finished' && s.nextOff, { done, s });
fr = await mount(420);
s = await look(fr);
expect('under 640 px the canvas stacks under the words', s.fig.t >= s.words.b - 2 && s.sw <= s.cw, s);
await app.close();

console.log('\nthe Practice tab');
const full = await openApp({ width: 1440, height: 900 });
await full.page.goto(full.url('#/'));
await full.page.evaluate(() => U.rt.ready);
const P = await full.page.evaluate(async () => {
  document.getElementById('app').style.display = 'none';
  const root = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'lsn' }));
  root.id = 'lsnbox';
  const made = [];
  const real = U.drill.make;
  U.drill.make = function () { const p = real.apply(U.drill, arguments); made.push(p); window.__p = p; return p; };
  window.__made = made;
  window.lw = U.lessonWide.attach({ root, tid: 't1', iid: 'i1', topic: { title: 'DC theory', drillSet: 'ee', ideas: [{ id: 'i1', title: 'Ohm\'s law' }] },
    lesson: { practiceSkills: ['ee-ohm', 'not-a-skill'], practice: { text: '- Use the VIR triangle.' }, explain: { text: '**1. The rule**\nV = IR.' } } });
  const tab = [...document.querySelectorAll('.lw-tab')].find((b) => b.textContent === 'Practice');
  tab.click();
  await new Promise((r) => setTimeout(r, 100));
  return { tabs: [...document.querySelectorAll('.lw-tab')].map((b) => b.textContent), q: (document.querySelector('.lw-drill-text') || {}).textContent, tips: !!document.querySelector('.lw-practice .lw-read'), skill: (document.querySelector('.lw-drill-skill') || {}).textContent };
});
expect('Explanation and Practice tabs; Practice shows a problem, then the lesson\'s tips', P.tabs.join() === 'Explanation,Practice' && P.q && P.q.length > 10 && P.tips && P.skill === 'Ohm\'s law with the triangle', P);
const typeP = async (text) => full.page.evaluate((t) => {
  const i = document.querySelector('.lw-drill .qc-typed-input'); i.value = t; i.dispatchEvent(new Event('input', { bubbles: true }));
  [...document.querySelectorAll('.lw-drill button')].find((b) => b.textContent === 'Check').click();
  return { msg: document.querySelector('.lw-drill .qc-typed-msg').textContent, after: document.querySelector('.lw-drill-after').textContent, open: !!document.querySelector('.lw-drill-work:not(details)'), folded: !!document.querySelector('details.lw-drill-work') };
}, text);
let r = await typeP('99999');
expect('a wrong answer gets one more go', /one more go/.test(r.msg) && !r.after, r);
r = await typeP('99998');
expect('a second wrong answer shows the answer and the working, open', /The answer is/.test(r.after) && r.open, r);
await full.page.evaluate(() => [...document.querySelectorAll('.lw-drill button')].find((b) => b.textContent === 'Next problem').click());
const second = await full.page.evaluate(() => ({ n: window.__made.length, q: document.querySelector('.lw-drill-text').textContent }));
expect('Next problem makes a new one', second.n === 2, second);
// A right answer, in another prefix where the problem's unit has one.
const p = await full.page.evaluate(() => ({ value: window.__p.value, unit: window.__p.unit }));
const alt = p.unit === 'mA' ? (p.value / 1000) + ' A' : p.unit === 'V' ? (p.value * 1000) + ' mV' : p.unit === 'A' ? (p.value * 1000) + ' mA' : String(p.value);
r = await typeP(alt);
expect('a right answer (here typed as ' + alt + ' for ' + p.value + ' ' + p.unit + ') says Right, the working folded', /Right/.test(r.after) && r.folded && !r.open, r);
const lv = await full.page.evaluate(() => { const b = [...document.querySelectorAll('.lw-lv')].find((x) => x.textContent === 'Hard'); b.click(); return { pressed: b.getAttribute('aria-pressed'), lv: window.__p.level }; });
expect('the level buttons make a problem at that level', lv.pressed === 'true' && lv.lv === 3, lv);
await full.close();

console.log(`\n${passed} passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
