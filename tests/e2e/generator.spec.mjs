#!/usr/bin/env node
// Browser tests for the Problem generator (57-generator.js over 56-drill.js; Dan, 3 Dec): the
// Library's row opens it; a skill and a level are picked from a drop-down and Generate makes a
// problem; the working screen holds only the problem, the answer box and the formula behind a
// tap, with the calculator where the skill wants one; a right answer counts and Next makes a new
// problem; a wrong one gets one more go, then the answer and the working; fractions are typed as
// fractions; the last skill is remembered on this device; and the model is never called. The
// answers typed here are worked out in this file from the question as it reads on the screen.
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
async function pick(app, skill, level) {
  await app.page.locator('.dr-select').waitFor({ timeout: 20000 });
  await app.page.selectOption('.dr-select', skill);
  await app.page.locator('.dr-levels .chip', { hasText: level }).click();
  await tap(app, '.dr-go');
  await app.page.locator('.dr-q').waitFor({ timeout: 5000 });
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

await test('the Library row opens the menu: a drop-down of skills by course, three levels, Generate', async () => {
  const app = await open({ hash: '#/' });
  const row = app.page.locator('a.lib-gen');
  await row.waitFor({ timeout: 20000 });
  eq(await row.getAttribute('href'), '#/generator', 'the row links to the generator');
  assert(/Problem generator/.test(await row.innerText()), 'the row is named');
  await noSideways(app, 'library');
  await shot(app, 'library-360-light');
  await row.tap();
  await app.page.locator('.dr-select').waitFor({ timeout: 10000 });
  const menu = await app.page.evaluate(() => ({
    groups: [...document.querySelectorAll('.dr-select optgroup')].map((g) => g.label),
    options: document.querySelectorAll('.dr-select option').length,
    names: [...document.querySelectorAll('.dr-select option')].slice(0, 3).map((o) => o.textContent),
    levels: [...document.querySelectorAll('.dr-levels .chip')].map((c) => [c.textContent, c.getAttribute('aria-pressed')]),
    calc: document.querySelector('.dr .calc-btn').hidden, count: !!document.querySelector('.dr-count'),
    h: Math.round(document.querySelector('.dr-select').getBoundingClientRect().height),
  }));
  eq(menu.groups, ['Fractions', 'Negative numbers', 'Percentages', 'Powers and roots', 'Equations and graphs', 'Trigonometry', 'Circuits', 'AC and three-phase'], 'the skills grouped as the courses are');
  assert(menu.options >= 40, 'about forty skills: ' + menu.options);
  eq(menu.names, ['Simplifying fractions', 'Adding fractions', 'Subtracting fractions'], 'named as Dan would say them');
  eq(menu.levels, [['Easy', 'true'], ['Medium', 'false'], ['Hard', 'false']], 'three levels, Easy first');
  eq([menu.calc, menu.count], [true, false], 'no calculator and no count on the menu before a problem');
  assert(menu.h >= 44, 'a drop-down a thumb can hit');
  await noSideways(app, 'menu');
  await shot(app, 'menu-360-light');
  eq(asked, 0, 'the model is never called');
});

for (const [width, dark] of [[360, false], [360, true], [1280, false]]) {
  await test(`a run of problems at ${width} ${dark ? 'dark' : 'light'}: right, wrong twice, right on the second go`, async () => {
    const app = await open({ width, dark });
    const page = app.page;
    await pick(app, 'neg-add', 'Easy');
    // Only the problem, the box and the formula behind a tap.
    const seen = await page.evaluate(() => ({
      select: !!document.querySelector('.dr-select'), eb: document.querySelector('.dr-eb').textContent, calc: document.querySelector('.dr .calc-btn').hidden,
      check: document.querySelector('.dr-check').disabled, hint: document.querySelector('.dr-hint').open, summary: document.querySelector('.dr-hint summary').textContent,
      keys: [...document.querySelectorAll('.dr-key')].map((k) => k.textContent), after: document.querySelector('.dr-after').children.length,
      focused: document.activeElement === document.querySelector('.dr-input'), title: document.title,
    }));
    eq([seen.select, seen.eb, seen.calc, seen.check, seen.hint, seen.summary, seen.keys, seen.after],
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

    // Enter on Next (it has the focus) goes on. Change goes back to the menu with the skill and the count kept.
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => !document.querySelector('.dr-verdict'), null, { timeout: 4000 });
    await tap(app, '.dr-change');
    await page.locator('.dr-select').waitFor({ timeout: 4000 });
    eq([await page.locator('.dr-select').inputValue(), await text(app, '.dr-count')], ['neg-add', '2 of 3 right this sitting'], 'the menu keeps the skill and the count');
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

await test('this device remembers the last skill and level; a hard problem with powers reads right', async () => {
  const app = await open();
  const page = app.page;
  await pick(app, 'pow-eval', 'Hard');
  eq(await page.evaluate(() => JSON.parse(localStorage.getItem('mu.drill'))), { skill: 'pow-eval', level: 3 }, 'kept on this device');
  assert((await page.locator('.dr-q sup').count()) === 1, 'the power is raised');
  await shot(app, 'power-360-light');
  await page.goto(app.url('#/'));
  await page.locator('a.lib-gen').waitFor({ timeout: 20000 });
  await page.goto(app.url('#/generator'));
  await page.locator('.dr-select').waitFor({ timeout: 20000 });
  eq([await page.locator('.dr-select').inputValue(), await page.locator('.dr-levels .chip[aria-pressed="true"]').innerText()], ['pow-eval', 'Hard'], 'the menu opens on what he chose last');
  // Every skill at every level draws without an error and without a sideways scroll.
  const wide = await page.evaluate(() => {
    const out = [];
    for (const g of U.drill.groups) for (const s of g.skills) for (let L = 1; L <= 3; L++) for (let i = 0; i < 4; i++) {
      const p = U.drill.make(s.id, L), box = document.createElement('div');
      box.className = 'dr-problem'; box.style.cssText = 'position:absolute;left:0;top:0;width:328px;visibility:hidden';
      const h = document.createElement('h1'); h.className = 'dr-q'; U.generator.draw(h, p.q); box.appendChild(h);
      const ol = document.createElement('ol'); ol.className = 'dr-steps';
      p.steps.forEach((line) => { const li = document.createElement('li'); U.generator.draw(li, line); ol.appendChild(li); });
      box.appendChild(ol); document.body.appendChild(box);
      if (box.scrollWidth > 329) out.push(s.id + ' L' + L + ': ' + box.scrollWidth + ' px: ' + p.q);
      if (/\^\{|_\w/.test(box.textContent)) out.push(s.id + ' L' + L + ': a mark left undrawn in "' + box.textContent.slice(0, 120) + '"');
      box.remove();
    }
    return out;
  });
  eq(wide, [], 'every problem and its working fit a phone and leave no marks');
});

console.log('\n' + results.map((r) => `${r.ok ? 'PASS' : 'FAIL'}  ${r.name}`).join('\n'));
process.exit(results.every((r) => r.ok) ? 0 : 1);
