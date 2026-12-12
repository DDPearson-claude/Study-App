#!/usr/bin/env node
// Browser tests for the Problem generator (57-generator.js over 56-drill.js; Dan, 3 Dec): the
// Library's row opens it; topics are ticked (a topic whole, or some of its skills under Skills) with
// a level, and Generate makes a problem from one of them at random (Dan, 4 Dec); the working screen holds only the problem, the answer box and the formula behind a
// tap, with the calculator where the skill wants one; a right answer counts and Next makes a new
// problem; a wrong one gets one more go, then the answer and the working; fractions are typed as
// fractions; the ticked skills are remembered on this device; and the model is never called. Ready
// for calculus (Dan, 4 Dec) is a second set of five topics with its own ticks, and its algebra is
// typed with x, ² and brackets. Ready for ME180 is a third, a topic per ME180 lesson, opened by a link
// (#/generator?set=me180) without losing what the other sets remember. The answers typed here are worked out in this file from the question
// as it reads on the screen.
// Screenshots in tests/out/generator/.
// Usage: node tests/e2e/generator.spec.mjs [filter]
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { openApp, ROOT } from '../../tools/harness/page.mjs';

const FILE = join(ROOT, 'tests', 'out', 'generator.html');
const SHOTS = join(ROOT, 'tests', 'out', 'generator');
const FILTER = process.argv[2] || '';
const built = spawnSync(process.execPath, [join(ROOT, 'tools', 'build.mjs'), '--out', FILE], { stdio: 'inherit' });
if (built.status !== 0) process.exit(built.status || 1);
mkdirSync(SHOTS, { recursive: true });

const results = [];
let current = null;
function assert(cond, msg) { if (!cond) throw new Error(msg); }
function eq(a, b, msg) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${msg}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); }
async function test(name, fn) {
  if (FILTER && !name.includes(FILTER)) return;
  current = { name, apps: [] };
  try {
    await fn();
    for (const app of current.apps) assert(app.errors.length === 0, 'page errors:\n  ' + app.errors.join('\n  '));
    results.push({ name, ok: true });
    console.log(`ok    ${name}`);
  } catch (e) {
    results.push({ name, ok: false });
    console.log(`FAIL  ${name}\n      ${String(e && e.stack || e).split('\n').slice(0, 4).join('\n      ')}`);
    for (const app of current.apps) await app.shot('generator/fail-' + name.replace(/\W+/g, '-').slice(0, 40)).catch(() => {});
  } finally {
    for (const app of current.apps) await app.close().catch(() => {});
  }
}

let asked = 0;
async function open({ width = 360, dark = false, hash = '#/generator' } = {}) {
  const app = await openApp({ width, height: width < 700 ? 780 : 900, dark, file: FILE, config: { db: {} }, sample: () => { asked++; return new Promise(() => {}); } });
  current.apps.push(app);
  await app.page.addInitScript((v) => { try { if (!sessionStorage.getItem('__p')) { localStorage.setItem('mu-prefs', JSON.stringify(v)); sessionStorage.setItem('__p', '1'); } } catch (e) {} }, { theme: dark ? 'dark' : 'light', size: 'm' });
  await app.page.goto(app.url(hash));
  await app.booted();
  return app;
}
const noSideways = async (app, tag) => { const w = await app.page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]); assert(w[0] <= w[1], `${tag}: no sideways scroll (${w[0]} > ${w[1]})`); };
const shot = (app, name) => app.page.waitForTimeout(300).then(() => app.page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: true }));
const text = (app, sel) => app.page.locator(sel).first().innerText();
const tap = (app, sel) => (app.page.viewportSize().width < 700 ? app.page.locator(sel).first().tap() : app.page.locator(sel).first().click());
// Ticks exactly these: a topic id ticks it whole; a skill id ticks that skill (opening its topic's Skills).
async function choose(app, ids, level) {
  const page = app.page;
  await page.locator('.dr-topics').waitFor({ timeout: 20000 });
  if ((await text(app, '.dr-all')) === 'Tick all') await tap(app, '.dr-all');
  await tap(app, '.dr-all');
  eq(await page.locator('.dr-box:checked').count(), 0, 'Clear all clears every tick');
  for (const id of ids) {
    const topic = page.locator(`.dr-topic[data-group="${id}"]`);
    if (await topic.count()) { await tap(app, `.dr-topic[data-group="${id}"] .dr-tl`); continue; }
    const box = page.locator(`.dr-skill input[data-skill="${id}"]`);
    if (!(await box.isVisible())) await tap(app, `.dr-topic:has(input[data-skill="${id}"]) .dr-tog`);
    await tap(app, `.dr-skill:has(input[data-skill="${id}"])`);
  }
  await page.locator('.dr-levels .chip', { hasText: level }).click();
  await tap(app, '.dr-go');
  await page.locator('.dr-q').waitFor({ timeout: 5000 });
}
const pick = (app, skill, level) => choose(app, [skill], level);
// The eyebrow's skill name, without its level.
const skillName = (app) => app.page.evaluate(() => document.querySelector('.dr-eb span').textContent);
// Wrong twice ends a problem; then Next. A binary answer turns digits other than 0 and 1 back
// without a go, so it is given a pattern longer than any answer instead.
async function giveUp(app) {
  for (let i = 0; i < 2; i++) {
    await type(app, '987654321');
    if (/binary/.test(await text(app, '.dr-msg'))) await type(app, '111111111111111');
  }
  await app.page.locator('.dr-verdict.is-wrong').waitFor({ timeout: 4000 });
  await tap(app, '.dr-next');
  await app.page.waitForFunction(() => !document.querySelector('.dr-verdict'), null, { timeout: 4000 });
}
// The question as it reads, with fractions as a/b and the true minus as "-".
const question = (app) => app.page.evaluate(() => document.querySelector('.dr-q').textContent.replace(/−/g, '-').replace(/\s+/g, ' ').trim());
async function type(app, value) {
  await app.page.locator('.dr-input').fill(String(value));
  await tap(app, '.dr-check');
}
// "Work out -7 + (-3)." -> -10
const sumOf = (q) => { const m = /^Work out (-?\d+) \+ \(?(-?\d+)\)?\.$/.exec(q); assert(m, 'an adding problem: ' + q); return Number(m[1]) + Number(m[2]); };
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

await test('the Library row opens the menu: a tick box for each topic, its skills behind Skills, three levels, Generate', async () => {
  const app = await open({ hash: '#/' });
  const page = app.page;
  const row = page.locator('a.lib-gen');
  await row.waitFor({ timeout: 20000 });
  eq(await row.getAttribute('href'), '#/generator', 'the row links to the generator');
  assert(/Problem generator/.test(await row.innerText()), 'the row is named');
  await noSideways(app, 'library');
  await shot(app, 'library-360-light');
  await row.tap();
  await page.locator('.dr-topics').waitFor({ timeout: 10000 });
  const menu = await page.evaluate(() => ({
    topics: [...document.querySelectorAll('.dr-tt')].map((t) => t.textContent),
    ticked: [...document.querySelectorAll('.dr-tl .dr-box')].map((b) => b.checked),
    counts: [...document.querySelectorAll('.dr-n')].slice(0, 2).map((n) => n.textContent),
    open: [...document.querySelectorAll('.dr-skills')].filter((l) => !l.hidden).length,
    skills: document.querySelectorAll('.dr-skill').length, all: document.querySelector('.dr-all').textContent,
    levels: [...document.querySelectorAll('.dr-levels .chip')].map((c) => [c.textContent, c.getAttribute('aria-pressed')]),
    calc: document.querySelector('.dr .calc-btn').hidden, count: !!document.querySelector('.dr-count'),
    h: Math.min(...[...document.querySelectorAll('.dr-tl, .dr-tog')].map((e) => Math.round(e.getBoundingClientRect().height))),
  }));
  eq(menu.topics, ['Fractions', 'Negative numbers', 'Percentages', 'Powers and roots', 'Algebra', 'Equations and graphs', 'Trigonometry', 'Circuits', 'AC and three-phase',
    'ME180 maths', 'Mechanical principles', 'Electrical and electronic principles', 'DC theory', 'DC networks', 'Electromagnetism', 'AC fundamentals',
    'Single-phase AC', 'Circuit theorems', 'Three-phase', 'Materials and cables', 'Transformers', 'Machines and drives', 'Power electronics', 'Digital systems',
    'Engineering maths', 'Control and instrumentation', 'Power systems', 'Design and capstone'], 'the topics, grouped as the courses are');
  eq(menu.ticked, [true].concat(new Array(27).fill(false)), 'the first topic ticked to start');
  eq(await page.evaluate(() => [...document.querySelectorAll('.dr-sets .chip')].map((c) => [c.textContent, c.getAttribute('aria-pressed')])), [['All topics', 'true'], ['Ready for calculus', 'false'], ['Ready for ME180', 'false'], ['Electrical engineering', 'false']], 'All topics open to start');
  eq(menu.counts, ['All 7 skills', '5 skills'], 'each topic says how many skills it holds');
  eq([menu.open, menu.all], [0, 'Tick all'], 'the skills folded away');
  assert(menu.skills >= 40, 'about forty skills: ' + menu.skills);
  eq(menu.levels, [['Easy', 'true'], ['Medium', 'false'], ['Hard', 'false']], 'three levels, Easy first');
  eq([menu.calc, menu.count], [true, false], 'no calculator and no count on the menu before a problem');
  assert(menu.h >= 44, 'ticks and buttons a thumb can hit: ' + menu.h);
  await noSideways(app, 'menu');
  await shot(app, 'menu-360-light');

  // Skills opens a topic; ticking one skill leaves the topic part-ticked.
  await tap(app, '.dr-topic[data-group="percentages"] .dr-tog');
  eq(await page.locator('.dr-topic[data-group="percentages"] .dr-tog').getAttribute('aria-expanded'), 'true', 'Skills says it is open');
  eq(await page.locator('.dr-topic[data-group="percentages"] .dr-skill').allInnerTexts(), ['A percentage of an amount', 'Percentage increase and decrease', 'One amount as a percentage of another', 'Finding the amount before a change'], 'named as Dan would say them');
  await tap(app, '.dr-skill:has(input[data-skill="pct-change"])');
  const part = await page.evaluate(() => { const t = document.querySelector('.dr-topic[data-group="percentages"]'); const b = t.querySelector('.dr-tl .dr-box'); return [b.checked, b.indeterminate, t.querySelector('.dr-n').textContent]; });
  eq(part, [false, true, '1 of 4 skills'], 'a topic with some skills ticked shows it');
  await noSideways(app, 'skills open');
  await shot(app, 'menu-skills-360-light');
  // The topic's own tick takes all its skills, and takes them away again.
  await tap(app, '.dr-topic[data-group="percentages"] .dr-tl');
  eq(await page.locator('.dr-topic[data-group="percentages"] .dr-skill input:checked').count(), 4, 'the topic ticked whole');
  await tap(app, '.dr-topic[data-group="percentages"] .dr-tl');
  eq(await page.locator('.dr-topic[data-group="percentages"] .dr-skill input:checked').count(), 0, 'and cleared whole');
  // Tick all, then Clear all, then Generate with nothing ticked.
  await tap(app, '.dr-all');
  eq([await page.locator('.dr-tl .dr-box:checked').count(), await text(app, '.dr-all')], [28, 'Clear all'], 'Tick all ticks every topic');
  await tap(app, '.dr-all');
  eq(await page.locator('.dr-box:checked').count(), 0, 'Clear all clears them');
  await tap(app, '.dr-go');
  eq(await text(app, '.dr-warn'), 'Tick at least one topic.', 'nothing ticked is said');
  eq(await page.locator('.dr-q').count(), 0, 'and no problem is made');
  await tap(app, '.dr-topic[data-group="circuits"] .dr-tl');
  eq(await page.locator('.dr-warn').isVisible(), false, 'a tick clears the note');
  eq(asked, 0, 'the model is never called');
});

await test('several topics: each problem comes from one of them at random, never the same skill twice running', async () => {
  const app = await open();
  const page = app.page;
  await choose(app, ['negative-numbers', 'trig-rad'], 'Easy');
  const neg = ['Adding negatives', 'Subtracting negatives', 'Multiplying negatives', 'Dividing negatives', 'Negatives in a longer sum'];
  const names = [await skillName(app)];
  for (let i = 0; i < 13; i++) { await giveUp(app); names.push(await skillName(app)); }
  for (const n of names) assert(neg.includes(n) || n === 'Degrees and radians', 'only the ticked skills: ' + n);
  assert(names.some((n) => neg.includes(n)) && names.includes('Degrees and radians'), 'both topics come up: ' + names.join(', '));
  for (let i = 1; i < names.length; i++) assert(names[i] !== names[i - 1], 'never the same skill twice running: ' + names.join(', '));
  eq(await text(app, '.dr-count'), '0 of 13 right this sitting', 'one count for the whole mix');
  eq(await page.evaluate(() => { const o = JSON.parse(localStorage.getItem('mu.drill')); return [o.set, o.sets.all, o.level]; }), ['all', ['neg-add', 'neg-sub', 'neg-mul', 'neg-div', 'neg-order', 'trig-rad'], 1], 'kept on this device');
  await noSideways(app, 'mixed');
  await shot(app, 'mixed-360-light');
  // Change goes back to the ticks as they were: Trigonometry part-ticked and open.
  await tap(app, '.dr-change');
  await page.locator('.dr-topics').waitFor({ timeout: 4000 });
  const back = await page.evaluate(() => ({
    neg: document.querySelector('.dr-topic[data-group="negative-numbers"] .dr-tl .dr-box').checked,
    trig: document.querySelector('.dr-topic[data-group="trigonometry"] .dr-tl .dr-box').indeterminate,
    open: [...document.querySelectorAll('.dr-skills')].filter((l) => !l.hidden).map((l) => l.id),
    rad: document.querySelector('input[data-skill="trig-rad"]').checked,
  }));
  eq(back, { neg: true, trig: true, open: ['dr-sk-trigonometry'], rad: true }, 'the menu keeps the ticks');
  // A link can name several skills, and goes straight to a problem from one of them.
  const link = await page.evaluate(() => U.generator.href(['frac-add', 'el-ohm'], 2));
  eq(link, '#/generator?skills=frac-add+el-ohm&level=2', 'a link for a mix');
  await page.goto(app.url(link));
  await page.locator('.dr-q').waitFor({ timeout: 20000 });
  const linked = await page.evaluate(() => document.querySelector('.dr-eb').textContent);
  assert(['Adding fractionsMedium', "Ohm's lawMedium"].includes(linked), 'a problem from the link\'s skills: ' + linked);
  await tap(app, '.dr-change');
  eq(await page.locator('.dr-skill input:checked').evaluateAll((b) => b.map((x) => x.dataset.skill)), ['frac-add', 'el-ohm'], 'the link\'s skills ticked');
  eq(asked, 0, 'the model is never called');
});

for (const [width, dark] of [[360, false], [360, true], [1280, false]]) {
  await test(`a run of problems at ${width} ${dark ? 'dark' : 'light'}: right, wrong twice, right on the second go`, async () => {
    const app = await open({ width, dark });
    const page = app.page;
    await pick(app, 'neg-add', 'Easy');
    // Only the problem, the box and the formula behind a tap.
    const seen = await page.evaluate(() => ({
      menu: !!document.querySelector('.dr-topics'), eb: document.querySelector('.dr-eb').textContent, calc: document.querySelector('.dr .calc-btn').hidden,
      check: document.querySelector('.dr-check').disabled, hint: document.querySelector('.dr-hint').open, summary: document.querySelector('.dr-hint summary').textContent,
      keys: [...document.querySelectorAll('.dr-key')].map((k) => k.textContent), after: document.querySelector('.dr-after').children.length,
      focused: document.activeElement === document.querySelector('.dr-input'), title: document.title,
    }));
    eq([seen.menu, seen.eb, seen.calc, seen.check, seen.hint, seen.summary, seen.keys, seen.after],
      [false, 'Adding negativesEasy', true, true, false, 'Show the rule', ['−'], 0], 'the working screen');
    assert(seen.focused, 'the box is ready to type in: a sum done in the head');
    assert(/Adding negatives/.test(seen.title), 'the tab names the skill: ' + seen.title);
    await noSideways(app, 'problem');
    await shot(app, `problem-${width}-${dark ? 'dark' : 'light'}`);
    // The rule opens on a tap.
    await tap(app, '.dr-hint summary');
    eq(await text(app, '.dr-hint-text'), 'Adding a negative number is the same as subtracting it.', 'the rule');

    // 1. Right first time.
    const q1 = await question(app);
    await type(app, sumOf(q1));
    await page.locator('.dr-verdict.is-right').waitFor({ timeout: 4000 });
    eq(await text(app, '.dr-verdict'), 'Right.', 'said plainly');
    eq(await text(app, '.dr-count'), '1 of 1 right this sitting', 'the count');
    const done = await page.evaluate(() => ({
      ro: document.querySelector('.dr-input').readOnly, check: document.querySelector('.dr-check').hidden, work: document.querySelector('details.dr-work').open,
      next: document.activeElement === document.querySelector('.dr-next'), cls: document.querySelector('.dr-answer').className,
    }));
    eq([done.ro, done.check, done.work, done.next], [true, true, false, true], 'the box is closed, the working waits behind a tap, Next has the focus');
    assert(/is-right/.test(done.cls), 'the box shows right');
    await tap(app, 'details.dr-work summary');
    assert((await page.locator('.dr-steps li').count()) >= 1, 'the working opens');
    await shot(app, `right-${width}-${dark ? 'dark' : 'light'}`);

    // 2. Next: a new problem, then wrong twice.
    await tap(app, '.dr-next');
    await page.waitForFunction((old) => document.querySelector('.dr-q') && document.querySelector('.dr-q').textContent.replace(/−/g, '-').replace(/\s+/g, ' ').trim() !== old && !document.querySelector('.dr-verdict'), q1, { timeout: 4000 });
    const q2 = await question(app);
    eq(await page.locator('.dr-input').inputValue(), '', 'an empty box');
    eq(await page.locator('.dr-check').isDisabled(), true, 'nothing typed: Check waits');
    await type(app, 'lots');
    assert(/Type a number/.test(await text(app, '.dr-msg')), 'words are not marked wrong');
    await type(app, sumOf(q2) + 3);
    assert(/Not quite/.test(await text(app, '.dr-msg')), 'one more go: ' + await text(app, '.dr-msg'));
    eq(await page.locator('.dr-verdict').count(), 0, 'the answer is not shown yet');
    assert(/is-retry/.test(await page.locator('.dr-answer').getAttribute('class')), 'the box marks the miss');
    await shot(app, `retry-${width}-${dark ? 'dark' : 'light'}`);
    await type(app, sumOf(q2) - 5);
    await page.locator('.dr-verdict.is-wrong').waitFor({ timeout: 4000 });
    const want = String(sumOf(q2)).replace('-', '−');
    eq(await text(app, '.dr-verdict'), `The answer is ${want}.`, 'the answer, with its true minus');
    assert((await page.locator('.dr-work:not(details) .dr-steps li').count()) >= 1, 'the working shows at once');
    eq(await text(app, '.dr-count'), '1 of 2 right this sitting', 'the count');
    eq(await page.locator('.dr-hint:not(.dr-work)').isVisible(), false, 'the rule gives way to the working');
    await noSideways(app, 'wrong');
    await shot(app, `wrong-${width}-${dark ? 'dark' : 'light'}`);

    // 3. Wrong, then right.
    await tap(app, '.dr-next');
    await page.waitForFunction(() => !document.querySelector('.dr-verdict'), null, { timeout: 4000 });
    const q3 = await question(app);
    assert(q3 !== q2, 'a different problem');
    await type(app, sumOf(q3) + 1);
    await type(app, sumOf(q3));
    eq(await text(app, '.dr-verdict'), 'Right on the second go.', 'right second time');
    eq(await text(app, '.dr-count'), '2 of 3 right this sitting', 'the count');

    // Enter on Next (it has the focus) goes on. Change goes back to the menu with the tick and the count kept.
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => !document.querySelector('.dr-verdict'), null, { timeout: 4000 });
    await tap(app, '.dr-change');
    await page.locator('.dr-topics').waitFor({ timeout: 4000 });
    eq([await page.locator('.dr-box:checked').evaluateAll((b) => b.map((x) => x.dataset.skill || x.dataset.group)), await text(app, '.dr-count')], [['neg-add'], '2 of 3 right this sitting'], 'the menu keeps the tick and the count');
    eq(asked, 0, 'the model is never called');
  });
}

await test('fractions: drawn stacked, typed as a fraction, lowest terms asked for without costing a go', async () => {
  const app = await open();
  const page = app.page;
  await pick(app, 'frac-add', 'Medium');
  assert((await page.locator('.dr-q .dr-frac').count()) === 2, 'two stacked fractions in the problem');
  eq(await text(app, '.dr-how'), 'Give your answer in its lowest terms.', 'how to answer sits under the sum');
  eq(await page.evaluate(() => [...document.querySelectorAll('.dr-key')].map((k) => k.textContent)), ['/', 'space'], 'the keys a number pad lacks');
  const q = await question(app);
  const m = /^Work out (\d+)\/(\d+) \+ (\d+)\/(\d+)\.$/.exec(q);
  assert(m, 'an adding problem: ' + q);
  const [a, b, c, d] = m.slice(1).map(Number), n = a * d + c * b, den = b * d, g = gcd(n, den);
  await shot(app, 'fraction-360-light');
  await type(app, (n / den).toFixed(3));
  eq(await text(app, '.dr-msg'), 'Give it as a fraction, like 3/4.', 'a decimal is turned back');
  await type(app, `${n * 2}/${den * 2}`);
  eq(await text(app, '.dr-msg'), 'That is the right amount. Now give it in its lowest terms.', 'the right value, not yet simplified');
  eq(await page.locator('.dr-verdict').count(), 0, 'and it is not over');
  // The fraction-bar key types at the caret.
  await page.locator('.dr-input').fill(String(n / g));
  await tap(app, '.dr-key');
  await page.locator('.dr-input').pressSequentially(String(den / g));
  eq(await page.locator('.dr-input').inputValue(), `${n / g}/${den / g}`, 'the key typed the bar');
  await tap(app, '.dr-check');
  eq(await text(app, '.dr-verdict'), 'Right.', 'the fraction in lowest terms, first go still');
  eq(await text(app, '.dr-count'), '1 of 1 right this sitting', 'neither message cost a go');
  await tap(app, 'details.dr-work summary');
  assert((await page.locator('.dr-steps .dr-frac').count()) >= 2, 'the working draws its fractions too');
  await shot(app, 'fraction-right-360-light');
  // A mixed number is read: 1 1/2 for 3/2.
  eq(await page.evaluate(() => [U.drill.grade('1 1/2', { kind: 'fraction', frac: { n: 3, d: 2 } }).state, U.drill.grade('3/2', { kind: 'fraction', frac: { n: 3, d: 2 } }).state]), ['right', 'right'], 'mixed or top-heavy');
});

await test('a skill with a formula: the calculator shows, Insert fills the box, the unit sits beside it', async () => {
  const app = await open({ hash: '#/generator?skill=ac-xl&level=2' });
  const page = app.page;
  await page.locator('.dr-q').waitFor({ timeout: 20000 });
  const seen = await page.evaluate(() => ({
    calc: document.querySelector('.dr .calc-btn').hidden, unit: document.querySelector('.qc-typed-unit').textContent, eb: document.querySelector('.dr-eb').textContent,
    summary: document.querySelector('.dr-hint summary').textContent, focused: document.activeElement === document.querySelector('.dr-input'), how: document.querySelector('.dr-how').textContent,
  }));
  eq([seen.calc, seen.unit, seen.eb, seen.summary, seen.how], [false, 'Ω', 'Inductive reactanceMedium', 'Show the formula', 'Give your answer to 2 decimal places.'], 'a link straight to the skill');
  eq(seen.focused, false, 'a phone keeps its keyboard down for a sum worked on the calculator');
  await tap(app, '.dr-hint summary');
  eq(await page.evaluate(() => { const p = document.querySelector('.dr-hint-text'); return [p.textContent, p.querySelector('sub') ? p.querySelector('sub').textContent : null]; }), ['XL = 2πfL', 'L'], 'the formula, with its subscript');
  const q = await question(app);
  const m = /^Find the reactance of a (\d+) mH inductor at (\d+) Hz\.$/.exec(q);
  assert(m, 'a reactance problem: ' + q);
  const want = 2 * Math.PI * Number(m[2]) * Number(m[1]) / 1000;
  // Work it on the calculator and insert it.
  await tap(app, '.dr .calc-btn');
  await page.waitForTimeout(400);
  await page.locator('.calc-insert').waitFor({ state: 'visible', timeout: 4000 });
  const digits = (s) => String(s).split('').map((ch) => (ch === '.' ? 'dot' : 'd' + ch));
  for (const id of ['d2', 'mul', 'pi', 'mul', ...digits(m[2]), 'mul', ...digits(Number(m[1]) / 1000), 'eq']) await page.locator(`.calc-key[data-key="${id}"]`).tap();
  await page.locator('.calc-insert').tap();
  const typed = Number(await page.locator('.dr-input').inputValue());
  assert(Math.abs(typed - want) < 1e-6, `the calculator's figure went into the box: ${typed} against ${want}`);
  await shot(app, 'calc-360-light');
  await page.evaluate(() => U.calcSheet.close());
  await tap(app, '.dr-check');
  eq(await text(app, '.dr-verdict'), 'Right.', 'the unrounded figure is right');
  await noSideways(app, 'formula skill');
  await shot(app, 'formula-right-360-light');
  // A thousand times out is a prefix slip, said without costing a go.
  await tap(app, '.dr-next');
  await page.waitForFunction(() => !document.querySelector('.dr-verdict'), null, { timeout: 4000 });
  const m2 = /^Find the reactance of a (\d+) mH inductor at (\d+) Hz\.$/.exec(await question(app));
  await type(app, (2 * Math.PI * Number(m2[2]) * Number(m2[1])).toFixed(2));
  eq(await text(app, '.dr-msg'), 'Check the prefix: this answer is in Ω.', 'the prefix slip');
  eq(await page.locator('.dr-verdict').count(), 0, 'not counted');
  eq(asked, 0, 'the model is never called');
});

await test('this device remembers the ticks and level, an older single skill too; a hard problem with powers reads right', async () => {
  const app = await open();
  const page = app.page;
  await pick(app, 'pow-eval', 'Hard');
  eq(await page.evaluate(() => { const o = JSON.parse(localStorage.getItem('mu.drill')); return [o.set, o.sets.all, o.level]; }), ['all', ['pow-eval'], 3], 'kept on this device');
  assert((await page.locator('.dr-q sup').count()) === 1, 'the power is raised');
  await shot(app, 'power-360-light');
  await page.goto(app.url('#/'));
  await page.locator('a.lib-gen').waitFor({ timeout: 20000 });
  // What release 47 kept ({skill}) reads as that one skill ticked, its topic open.
  await page.evaluate(() => localStorage.setItem('mu.drill', JSON.stringify({ skill: 'pow-sci', level: 3 })));
  await page.goto(app.url('#/generator'));
  await page.locator('.dr-topics').waitFor({ timeout: 20000 });
  const kept = await page.evaluate(() => ({
    ticked: [...document.querySelectorAll('.dr-skill input:checked')].map((b) => b.dataset.skill),
    open: [...document.querySelectorAll('.dr-skills')].filter((l) => !l.hidden).map((l) => l.id),
    level: document.querySelector('.dr-levels .chip[aria-pressed="true"]').textContent,
  }));
  eq(kept, { ticked: ['pow-sci'], open: ['dr-sk-powers-and-roots'], level: 'Hard' }, 'the menu opens on what he chose last');
  // Every skill at every level draws without an error and without a sideways scroll.
  const wide = await page.evaluate(() => {
    const out = [];
    for (const g of U.drill.groups) for (const s of g.skills) for (let L = 1; L <= 3; L++) for (let i = 0; i < 8; i++) {
      const p = U.drill.make(s.id, L), box = document.createElement('div');
      box.className = 'dr-problem'; box.style.cssText = 'position:absolute;left:0;top:0;width:328px;visibility:hidden';
      const h = document.createElement('h1'); h.className = 'dr-q'; U.generator.draw(h, p.q); box.appendChild(h);
      const ol = document.createElement('ol'); ol.className = 'dr-steps';
      p.steps.forEach((line) => { const li = document.createElement('li'); U.generator.draw(li, line); ol.appendChild(li); });
      if (s.hint) { const hp = document.createElement('p'); hp.className = 'dr-hint-text'; U.generator.draw(hp, s.hint.text); box.appendChild(hp); }
      box.appendChild(ol); document.body.appendChild(box);
      if (box.scrollWidth > 329) out.push(s.id + ' L' + L + ': ' + box.scrollWidth + ' px: ' + p.q);
      if (/\^\{|\{\{|_\w/.test(box.textContent)) out.push(s.id + ' L' + L + ': a mark left undrawn in "' + box.textContent.slice(0, 120) + '"');
      box.remove();
    }
    return out;
  });
  eq(wide, [], 'every problem, its working and its rule fit a phone and leave no marks');
});

await test('Ready for calculus: five topics with their own ticks, and algebra typed with x, ² and brackets', async () => {
  const app = await open();
  const page = app.page;
  await page.locator('.dr-topics').waitFor({ timeout: 20000 });
  await tap(app, '.dr-topic[data-group="circuits"] .dr-tl');   // All topics: Fractions and Circuits
  await tap(app, '.dr-sets .chip[data-set="calculus"]');
  await page.locator('.dr-topic[data-group="c-algebra"]').waitFor({ timeout: 4000 });
  const menu = await page.evaluate(() => ({
    sets: [...document.querySelectorAll('.dr-sets .chip')].map((c) => c.getAttribute('aria-pressed')),
    focused: document.activeElement && document.activeElement.dataset.set,
    lede: document.querySelector('.lsn-one').textContent,
    topics: [...document.querySelectorAll('.dr-tt')].map((t) => t.textContent),
    counts: [...document.querySelectorAll('.dr-n')].map((n) => n.textContent),
    all: document.querySelector('.dr-all').textContent,
  }));
  eq([menu.sets, menu.focused], [['false', 'true', 'false', 'false'], 'calculus'], 'the switch shows the set, and keeps the focus');
  assert(/five topics calculus is built on/.test(menu.lede), 'the set says what it is: ' + menu.lede);
  eq(menu.topics, ['Fractions and negative numbers', 'Powers', 'Algebra', 'Gradient and functions', 'Trigonometry'], 'the five topics');
  eq(menu.counts, ['All 9 skills', 'All 4 skills', 'All 5 skills', 'All 3 skills', 'All 6 skills'], 'every skill ticked to start');
  eq(menu.all, 'Clear all', 'all ticked');
  await noSideways(app, 'calculus menu');
  await shot(app, 'calculus-menu-360-light');

  // Factorising a quadratic: the keys, the unfinished form said without a go, then brackets typed.
  await choose(app, ['alg-quad'], 'Easy');
  const keys = await page.evaluate(() => [...document.querySelectorAll('.dr-key')].map((k) => [k.textContent, k.getAttribute('aria-label')]));
  eq(keys, [['x', 'x'], ['²', 'Squared'], ['(', 'Open bracket'], [')', 'Close bracket'], ['−', 'Minus']], 'the keys algebra needs');
  eq(await page.locator('.dr-input').getAttribute('inputmode'), 'text', 'a full keyboard for letters');
  const q = await question(app);
  const m = /^Factorise x2 \+ (\d+)x \+ (\d+)\.$/.exec(q);
  assert(m, 'a quadratic: ' + q);
  const b = Number(m[1]), c = Number(m[2]);
  let r = 1; while (r * (b - r) !== c) r++;
  await shot(app, 'algebra-360-light');
  await type(app, 'y + 2');
  eq(await text(app, '.dr-msg'), 'Type it with x, numbers, brackets and powers, like 2x² − 3x.', 'a letter it does not know is said');
  // x² typed with the keys, then the rest.
  await page.locator('.dr-input').fill('');
  await tap(app, '.dr-key[aria-label="x"]');
  await tap(app, '.dr-key[aria-label="Squared"]');
  await page.locator('.dr-input').pressSequentially(`+${b}x+${c}`);
  eq(await page.locator('.dr-input').inputValue(), `x²+${b}x+${c}`, 'the keys type at the caret');
  await tap(app, '.dr-check');
  eq(await text(app, '.dr-msg'), 'That is the same amount. Now write it as two brackets.', 'the question typed back is the same amount, not finished');
  eq(await page.locator('.dr-verdict').count(), 0, 'and not a go');
  await page.locator('.dr-input').fill('');
  for (const part of ['(', 'x', `+${r}`, ')', '(', 'x', `+${b - r}`, ')']) {
    const key = { '(': 'Open bracket', ')': 'Close bracket', x: 'x' }[part];
    if (key) await tap(app, `.dr-key[aria-label="${key}"]`); else await page.locator('.dr-input').pressSequentially(part);
  }
  eq(await page.locator('.dr-input').inputValue(), `(x+${r})(x+${b - r})`, 'brackets typed with the keys');
  await tap(app, '.dr-check');
  eq(await text(app, '.dr-verdict'), 'Right.', 'factorised, first go');
  eq(await text(app, '.dr-count'), '1 of 1 right this sitting', 'neither message cost a go');
  await tap(app, 'details.dr-work summary');
  await noSideways(app, 'algebra right');
  await shot(app, 'algebra-right-360-light');

  // Each set keeps its own ticks; the set itself is remembered.
  const kept = await page.evaluate(() => JSON.parse(localStorage.getItem('mu.drill')));
  eq([kept.set, kept.sets.calculus, kept.sets.all.includes('el-ohm'), kept.level], ['calculus', ['alg-quad'], true, 1], 'kept on this device, set by set');
  await tap(app, '.dr-change');
  await page.locator('.dr-topics').waitFor({ timeout: 4000 });
  eq(await page.locator('.dr-skill input:checked').evaluateAll((x) => x.map((b) => b.dataset.skill)), ['alg-quad'], 'the calculus ticks as left');
  await tap(app, '.dr-sets .chip[data-set="all"]');
  eq(await page.locator('.dr-tl .dr-box:checked').evaluateAll((x) => x.map((b) => b.dataset.group)), ['fractions', 'circuits'], 'All topics keeps its own');
  // A link can open the set.
  const link = await page.evaluate(() => U.generator.href(['alg-expand'], 3, 'calculus'));
  eq(link, '#/generator?set=calculus&skills=alg-expand&level=3', 'a link names the set');
  await page.goto(app.url(link));
  await page.locator('.dr-q').waitFor({ timeout: 20000 });
  eq(await page.evaluate(() => document.querySelector('.dr-eb').textContent), 'Expanding bracketsHard', 'straight to the problem');
  await noSideways(app, 'expand hard');
  eq(asked, 0, 'the model is never called');
});

await test('Ready for ME180: a link opens the set, twelve lessons all ticked, and the other sets keep their ticks', async () => {
  const app = await open();
  const page = app.page;
  await page.locator('.dr-topics').waitFor({ timeout: 20000 });
  await tap(app, '.dr-sets .chip[data-set="calculus"]');
  await page.locator('.dr-topic[data-group="c-trig"]').waitFor({ timeout: 4000 });
  await tap(app, '.dr-topic[data-group="c-trig"] .dr-tl');   // Ready for calculus: Trigonometry unticked
  await tap(app, '.dr-sets .chip[data-set="all"]');           // and remembered with All topics open
  await page.goto(app.url('#/generator?set=me180'));
  await page.locator('.dr-topic[data-group="m12"]').waitFor({ timeout: 20000 });
  const menu = await page.evaluate(() => ({
    sets: [...document.querySelectorAll('.dr-sets .chip')].map((c) => c.getAttribute('aria-pressed')),
    lede: document.querySelector('.lsn-one').textContent,
    topics: [...document.querySelectorAll('.dr-tt')].map((t) => t.textContent),
    ticked: [...document.querySelectorAll('.dr-tl .dr-box')].every((b) => b.checked),
    all: document.querySelector('.dr-all').textContent,
  }));
  eq(menu.sets, ['false', 'false', 'true', 'false'], 'the link opens Ready for ME180');
  assert(/ME180 lesson/.test(menu.lede), 'the set says what it is: ' + menu.lede);
  eq(menu.topics, ['1 Algebra', '2 Trigonometry, circles and solids', '3 Statistics', '4 Calculus', '5 Forces, moments and stress', '6 Motion, energy and power',
    '7 Liquids: thrust, floating and flow', '8 Heat and gases', '9 DC networks, Kirchhoff and diodes', '10 Capacitors and the charging curve',
    '11 Magnetism, induction and machines', '12 AC: sine waves, phasors and the power supply'], 'a topic per lesson, in order');
  eq([menu.ticked, menu.all], [true, 'Clear all'], 'every lesson ticked to start');
  await noSideways(app, 'me180 menu');
  await shot(app, 'me180-menu-360-light');
  // A lesson's problem at Hard, and every one of its skills makes problems that fit a phone.
  await choose(app, ['m7'], 'Hard');
  const names = await page.evaluate(() => [...document.querySelectorAll('.dr-eb')].map((e) => e.textContent));
  assert(/^(Pressure at depth|Thrust on a vertical wall|Up-thrust and ballast|Flow in a tapered pipe)Hard$/.test(names[0]), 'a lesson 7 skill: ' + names[0]);
  await noSideways(app, 'me180 problem');
  await giveUp(app);
  // The other sets kept what they had.
  await tap(app, '.dr-change');
  await page.locator('.dr-topics').waitFor({ timeout: 4000 });
  const kept = await page.evaluate(() => JSON.parse(localStorage.getItem('mu.drill')));
  eq([kept.set, kept.sets.calculus.includes('trig-wave'), kept.sets.calculus.includes('alg-quad'), kept.sets.me180, kept.level],
    ['me180', false, true, ['me-pressure', 'me-thrust', 'me-buoyancy', 'me-flow'], 3], 'each set keeps its own ticks');
  // With no set in the link, the set he used last comes back.
  await page.goto(app.url('#/generator'));
  await page.locator('.dr-topic[data-group="m7"]').waitFor({ timeout: 20000 });
  eq(await page.locator('.dr-tl .dr-box:checked').evaluateAll((x) => x.map((b) => b.dataset.group)), ['m7'], 'Ready for ME180 as he left it');
  eq(asked, 0, 'the model is never called');
});

await test('Electrical engineering: a topic per module, Modules 2 to 16 among them, each module\'s problems fit a phone', async () => {
  const app = await open({ hash: '#/generator?set=ee' });
  const page = app.page;
  await page.locator('.dr-topic[data-group="ee-m16"]').waitFor({ timeout: 20000 });
  const menu = await page.evaluate(() => ({
    sets: [...document.querySelectorAll('.dr-sets .chip')].map((c) => c.getAttribute('aria-pressed')),
    topics: [...document.querySelectorAll('.dr-tt')].map((t) => t.textContent),
    counts: [...document.querySelectorAll('.dr-n')].map((n) => n.textContent),
    ticked: [...document.querySelectorAll('.dr-tl .dr-box')].every((b) => b.checked),
  }));
  eq(menu.sets, ['false', 'false', 'false', 'true'], 'the link opens Electrical engineering');
  eq(menu.topics, ['Module 1: DC theory', 'Module 2: DC networks', 'Module 3: Electromagnetism', 'Module 4: AC fundamentals',
    'Module 5: Single-phase AC', 'Module 6: Circuit theorems', 'Module 7: Three-phase', 'Module 8: Materials and cables',
    'Module 9: Transformers', 'Module 10: Machines and drives', 'Module 11: Power electronics', 'Module 12: Digital systems',
    'Module 13: Engineering maths', 'Module 14: Control and instrumentation', 'Module 15: Power systems', 'Module 16: Design and capstone'], 'a topic per module, in order');
  eq(menu.counts, ['All 9 skills', 'All 7 skills', 'All 9 skills', 'All 7 skills', 'All 9 skills', 'All 8 skills', 'All 5 skills', 'All 6 skills',
    'All 7 skills', 'All 6 skills', 'All 5 skills', 'All 4 skills', 'All 7 skills', 'All 4 skills', 'All 5 skills', 'All 3 skills'], 'each module says how many skills it holds');
  eq(menu.ticked, true, 'every module ticked to start');
  await noSideways(app, 'ee menu');
  await shot(app, 'ee-menu-360-light');
  // Module 3 at Medium: every problem is one of its skills, and fits a phone.
  await choose(app, ['ee-m3'], 'Medium');
  const m3 = ['Flux density', 'Magnetomotive force and field strength', 'Relative permeability', 'Force on a conductor', 'Induced EMF',
    'Energy stored in a coil', 'Energy stored in a coil or a capacitor', 'Capacitors in parallel and series', 'Time constants'];
  const names = [await skillName(app)];
  for (let i = 0; i < 6; i++) { await giveUp(app); names.push(await skillName(app)); }
  for (const n of names) assert(m3.includes(n), 'a Module 3 skill: ' + n);
  await noSideways(app, 'ee problem');
  await shot(app, 'ee-m3-360-light');
  eq(asked, 0, 'the model is never called');
});

await test('Electrical engineering, Modules 5 to 8: each module\'s problems are its own skills and fit a phone, and a right answer counts', async () => {
  const app = await open({ hash: '#/generator?set=ee' });
  const page = app.page;
  // Module 6 at Hard, then Module 7 at Medium: every problem one of the module's skills, with no sideways scroll.
  const mods = {
    'ee-m6': ['Two sources: Kirchhoff on two loops', 'Mesh analysis', 'Nodal analysis', 'Superposition', 'Thevenin and Norton', 'Star-delta transformation',
      'Impedance with j: rectangular and polar', 'Damping in a series RLC circuit'],
    'ee-m7': ['Three-phase voltages at an instant', 'Three-phase line and phase values', 'Three-phase power', 'Neutral current in an unbalanced star', 'The two-wattmeter method'],
  };
  for (const [id, level] of [['ee-m6', 'Hard'], ['ee-m7', 'Medium']]) {
    if (id !== 'ee-m6') { await tap(app, '.dr-change'); await page.locator('.dr-topics').waitFor({ timeout: 4000 }); }
    await choose(app, [id], level);
    const names = [await skillName(app)];
    for (let i = 0; i < 6; i++) { await giveUp(app); names.push(await skillName(app)); }
    for (const n of names) assert(mods[id].includes(n), `a ${id} skill: ${n}`);
    await noSideways(app, id + ' problem');
    await shot(app, id + '-360-light');
  }
  // Module 8's breakdown sum, worked out here from the question as it reads: kV/mm times mm gives kV.
  await tap(app, '.dr-change');
  await choose(app, ['ee-dielectric'], 'Easy');
  const q = await question(app), m = /is ([\d.]+) mm thick\. Take its dielectric strength as (\d+) kV\/mm/.exec(q);
  assert(m, 'a breakdown problem: ' + q);
  await type(app, String(Math.round(Number(m[1]) * Number(m[2]) * 1000) / 1000) + ' kV');
  await page.locator('.dr-verdict.is-right').waitFor({ timeout: 4000 });
  assert(/^1 of \d+ right this sitting$/.test(await text(app, '.dr-count')), 'a right answer counts: ' + await text(app, '.dr-count'));
  await shot(app, 'ee-m8-right-360-light');
  eq(asked, 0, 'the model is never called');
});

await test('Electrical engineering, Modules 9 to 12: each module\'s problems are its own skills and fit a phone, and binary is typed as a pattern', async () => {
  const app = await open({ hash: '#/generator?set=ee' });
  const page = app.page;
  // Module 9 at Hard, then Module 10 at Medium: every problem one of the module's skills, with no sideways scroll.
  const mods = {
    'ee-m9': ['Reluctance and the magnetic circuit', 'The transformer EMF equation', 'Transformer ratios', 'A load seen from the primary', 'Transformer efficiency and its peak',
      'Vector groups: the clock method', 'Current transformers: ratio and burden'],
    'ee-m10': ['Synchronous speed and poles', 'Slip and rotor frequency', 'DOL and star-delta starting', 'V/f control in a drive', 'DC motor: back-EMF and speed', 'Alternator frequency and speed'],
    'ee-m12': ['Binary, hex and BCD', 'Two\'s complement in 8 bits', 'Binary addition and the carry out', 'Counters and flip-flops'],
  };
  for (const [id, level] of [['ee-m9', 'Hard'], ['ee-m10', 'Medium'], ['ee-m12', 'Medium']]) {
    if (id !== 'ee-m9') { await tap(app, '.dr-change'); await page.locator('.dr-topics').waitFor({ timeout: 4000 }); }
    await choose(app, [id], level);
    const names = [await skillName(app)];
    for (let i = 0; i < 6; i++) { await giveUp(app); names.push(await skillName(app)); }
    for (const n of names) assert(mods[id].includes(n), `a ${id} skill: ${n}`);
    await noSideways(app, id + ' problem');
    await shot(app, id + '-360-light');
  }
  // Module 12: a binary answer worked out here from the question as it reads, typed as a pattern.
  await tap(app, '.dr-change');
  await choose(app, ['ee-binary'], 'Easy');
  let q = await question(app);
  for (let i = 0; i < 12 && !/^Write \d+ in binary/.test(q); i++) { await giveUp(app); q = await question(app); }
  const m = /^Write (\d+) in binary, as 8 bits\.$/.exec(q);
  assert(m, 'a decimal to binary problem: ' + q);
  const bin = Number(m[1]).toString(2).padStart(8, '0');
  if (bin[0] === '0') {
    await type(app, Number(m[1]).toString(2));
    assert(/8 bits/.test(await text(app, '.dr-msg')), 'short of 8 bits is said: ' + await text(app, '.dr-msg'));
  }
  await type(app, bin.slice(0, 4) + ' ' + bin.slice(4));
  await page.locator('.dr-verdict.is-right').waitFor({ timeout: 4000 });
  assert(/^1 of \d+ right this sitting$/.test(await text(app, '.dr-count')), 'a right answer counts: ' + await text(app, '.dr-count'));
  await shot(app, 'ee-m12-right-360-light');
  eq(asked, 0, 'the model is never called');
});

await test('Electrical engineering, Modules 13 to 16: each module\'s problems are its own skills and fit a phone, and a right answer counts', async () => {
  const app = await open({ hash: '#/generator?set=ee' });
  const page = app.page;
  await page.locator('.dr-topic[data-group="ee-m16"]').waitFor({ timeout: 20000 });
  // Module 13 at Hard, Module 14 at Medium, Module 15 at Hard and Module 16 at Easy: every problem one of
  // the module's skills, with no sideways scroll.
  const mods = {
    'ee-m13': ['Complex numbers: polar form and parallel impedances', 'Determinants and Cramer\'s rule', 'Rates of change: i = C × dv/dt and v = L × di/dt',
      'Areas: average, RMS and energy', 'Switching transients: τ, charging and damping', 'Laplace: the s-domain and partial fractions', 'Harmonics and THD'],
    'ee-m14': ['Op-amp gain and output', 'The 4–20 mA loop', 'Closed-loop gain and steady error', 'Ziegler–Nichols tuning'],
    'ee-m15': ['The per-unit system', 'Fault current and fault level', 'IDMT relay trip times', 'Grading two relays', 'Insulated systems: the second earth fault'],
    'ee-m16': ['Maximum demand and line current', 'The adiabatic check', 'MTBF and failures a year'],
  };
  for (const [id, level] of [['ee-m13', 'Hard'], ['ee-m14', 'Medium'], ['ee-m15', 'Hard'], ['ee-m16', 'Easy']]) {
    if (id !== 'ee-m13') { await tap(app, '.dr-change'); await page.locator('.dr-topics').waitFor({ timeout: 4000 }); }
    await choose(app, [id], level);
    const names = [await skillName(app)];
    for (let i = 0; i < 6; i++) { await giveUp(app); names.push(await skillName(app)); }
    for (const n of names) assert(mods[id].includes(n), `a ${id} skill: ${n}`);
    await noSideways(app, id + ' problem');
    await shot(app, id + '-360-light');
  }
  // Module 16's failures a year, worked out here from the question as it reads: units × 8760 ÷ MTBF.
  await tap(app, '.dr-change');
  await choose(app, ['ee-mtbf'], 'Easy');
  const q = await question(app), m = /has (\d+) .*?MTBF of ([\d ]+) hours/.exec(q);
  assert(m, 'a failures-a-year problem: ' + q);
  await type(app, (Number(m[1]) * 8760 / Number(m[2].replace(/ /g, ''))).toFixed(2));
  await page.locator('.dr-verdict.is-right').waitFor({ timeout: 4000 });
  assert(/^1 of \d+ right this sitting$/.test(await text(app, '.dr-count')), 'a right answer counts: ' + await text(app, '.dr-count'));
  await shot(app, 'ee-m16-right-360-light');
  eq(asked, 0, 'the model is never called');
});

console.log('\n' + results.map((r) => `${r.ok ? 'PASS' : 'FAIL'}  ${r.name}`).join('\n'));
process.exit(results.every((r) => r.ok) ? 0 : 1);
