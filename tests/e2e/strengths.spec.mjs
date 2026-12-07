#!/usr/bin/env node
// Browser tests for the answer log and the Strengths and weak spots page (58-answers.js,
// 79-strengths.js; Dan, 7 Dec: "Across my entire course track which questions I get wrong from which
// categories and how often ... a weaknesses chart ... updating in real time ... its own page"):
//   - a typed answer in a ready-made steps lesson is logged from its frame, named by its guide page
//   - a problem set's goes are logged, and so are the problem generator's (with its set, topic, skill)
//   - the page draws the log weakest first, its figures from the answers alone, and updates live
//     when an answer is saved; the time and course filters scope it; a row opens to its questions
//   - an empty log says how to start; the Library, Today and a course page link to the page
// Screenshots in tests/out/strengths/.
// Usage: node tests/e2e/strengths.spec.mjs [filter]
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { openApp, readJson, ROOT } from '../../tools/harness/page.mjs';

const FILE = join(ROOT, 'tests', 'out', 'strengths.html');
const SHOTS = join(ROOT, 'tests', 'out', 'strengths');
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
    for (const app of current.apps) await app.shot('strengths/fail-' + name.replace(/\W+/g, '-').slice(0, 40)).catch(() => {});
  } finally {
    for (const app of current.apps) await app.close().catch(() => {});
  }
}

const UID = 'u_stubuser0000000000000000';
const TID = 'ready-for-me180-n176m';
const ME = 'docs/courses/supplied/me180-prep/out/';
function me180(lessons = []) {
  const db = { 'shelves/supplied': readJson('docs/shelves-supplied.json'), ['topics/' + TID]: readJson(ME + 'topic.json') };
  for (const i of lessons) { db[`topics/${TID}/lessons/${i}`] = readJson(ME + `lesson-${i}.json`); db[`topics/${TID}/guide/${i}`] = readJson(ME + `guide-${i}.json`); }
  return db;
}
async function open({ width = 360, dark = false, hash = '#/', db = {} } = {}) {
  if (dark) db[`data/users/${UID}/profile`] = { prefs: { theme: 'dark' } };
  const app = await openApp({ width, height: width < 700 ? 780 : 900, file: FILE, config: { db }, sample: () => new Promise(() => {}) });
  current.apps.push(app);
  await app.page.goto(app.url(hash));
  await app.booted();
  return app;
}
const noSideways = async (app, tag) => { const w = await app.page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]); assert(w[0] <= w[1], `${tag}: no sideways scroll (${w[0]} > ${w[1]})`); };
const shot = (app, name) => app.page.waitForTimeout(300).then(() => app.page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: true }));
const logged = (app) => app.page.waitForTimeout(700).then(() => app.page.evaluate(() => U.store.answers.list().then((d) => U.answers.records(d))));
const go = (app, hash) => app.page.evaluate((h) => U.go(h), hash);

await test('a typed answer in a steps lesson is logged from its frame, named by its guide page', async () => {
  const app = await open({ db: me180(['i7']), hash: `#/t/${TID}/i7` });
  const page = app.page;
  await page.waitForSelector('iframe.kit-iframe', { timeout: 30000 });
  await page.waitForTimeout(1500);
  const fr = page.frames().find((f) => f !== page.mainFrame());
  const steps = await fr.evaluate(() => STEPS.map((s) => ({ kind: s.kind || (s.show ? 'show' : '?'), ans: s.ans, answer: s.answer, name: s.name })));
  const k = steps.findIndex((s) => s.kind === 'typed');
  assert(k > 0 && steps.slice(0, k).every((s) => s.kind === 'show'), 'shows come before the first question');
  const press = (label) => fr.evaluate((l) => { const b = [...document.querySelectorAll('button')].find((x) => x.offsetParent && x.textContent.trim() === l && !x.disabled); if (b) b.click(); return !!b; }, label);
  for (let i = 0; i < k; i++) { assert(await press('Continue'), 'Continue on screen ' + (i + 1)); await page.waitForTimeout(250); }
  const st = steps[k];
  await fr.fill('#k-ans-a-' + st.ans, '1');
  await press('Check');
  await fr.fill('#k-ans-a-' + st.ans, String(st.answer));
  await press('Check');
  const recs = await logged(app);
  eq(recs.length, 1, 'one record for the question');
  const r = recs[0];
  eq([r.src, r.tid, r.iid, r.qid, r.step, r.first, r.ok, r.tries], ['lesson', TID, 'i7', 'a-' + st.ans, k, false, true, 2], 'wrong, then right on the second go');
  const guide = readJson(ME + 'guide-i7.json');
  const pageOf = guide.pages.find((p) => p.kind === 'example' && p.name === st.name);
  eq(r.q, pageOf.name, 'named by the guide page of that screen');
  assert(r.qx && pageOf.task.replace(/\s+/g, ' ').startsWith(r.qx.replace(/…$/, '').slice(0, 30)), 'its task from the guide: ' + r.qx);
});

await test('a problem set\'s goes are logged as one record per problem', async () => {
  const app = await open({ db: me180(['i7']), hash: `#/t/${TID}/i7/problems` });
  const page = app.page;
  await page.locator('.pb-go .btn', { hasText: 'Start' }).first().click({ timeout: 20000 });
  await page.locator('.qc-typed-input').waitFor({ timeout: 10000 });
  const q = await page.locator('.qc-q').first().innerText();
  for (let i = 0; i < 2; i++) { await page.locator('.qc-typed-input').fill('1'); await page.locator('.qc-foot .btn', { hasText: 'Check' }).click(); await page.waitForTimeout(200); }
  await page.locator('.qc-fb.is-wrong').waitFor({ timeout: 4000 });
  const recs = await logged(app);
  eq(recs.length, 1, 'one record');
  eq([recs[0].src, recs[0].tid, recs[0].iid, recs[0].first, recs[0].ok, recs[0].tries], ['problem', TID, 'i7', false, false, 2], 'missed after two goes');
  assert(q.replace(/\s+/g, ' ').startsWith(recs[0].q.replace(/…$/, '').slice(0, 25)), 'the problem\'s own words: ' + recs[0].q);
});

await test('the problem generator logs each problem with its set, topic, skill and level', async () => {
  const app = await open({ db: me180() });
  const page = app.page;
  await page.evaluate(() => { const o = U.drill.make; U.drill.make = function () { const p = o.apply(this, arguments); window.__p = p; return p; }; });
  await go(app, '#/generator?set=me180&skills=me-median&level=1');
  await page.locator('.dr-q').waitFor({ timeout: 10000 });
  const p = await page.evaluate(() => window.__p);
  await page.locator('.dr-input').fill(p.kind === 'fraction' ? p.answer.replace('−', '-') : String(p.key));
  await page.locator('.dr-check').click();
  await page.locator('.dr-verdict.is-right').waitFor({ timeout: 4000 });
  await page.locator('.dr-next').click();
  await page.waitForFunction(() => !document.querySelector('.dr-verdict'), null, { timeout: 4000 });
  for (let i = 0; i < 2; i++) { await page.locator('.dr-input').fill('987654321'); await page.locator('.dr-check').click(); await page.waitForTimeout(150); }
  await page.locator('.dr-verdict.is-wrong').waitFor({ timeout: 4000 });
  const recs = await logged(app);
  eq(recs.map((r) => [r.src, r.set, r.grp, r.skill, r.lv, r.first, r.ok, r.tries]),
    [['gen', 'me180', 'm3', 'me-median', 1, true, true, 1], ['gen', 'me180', 'm3', 'me-median', 1, false, false, 2]], 'right first time, then missed');
  // On the page they count towards lesson 3 of the course.
  await go(app, '#/strengths');
  await page.locator('.sw-row').first().waitFor({ timeout: 10000 });
  eq(await page.locator('.sw-row-title strong').allInnerTexts(), ['Statistics'], 'the lesson the skill practises');
});

// A log with known figures: lesson 4 weak (3 of 10), lesson 1 strong (9 of 10), lesson 2 getting there
// (7 of 10, five of them 20 days ago), and 3 answers in the generator's own Fractions topic.
function seedLog() {
  const now = Date.now(), H = 3600000, out = [];
  const at = (h) => new Date(now - h * H).toISOString();
  for (let i = 0; i < 10; i++) out.push({ src: 'lesson', tid: TID, iid: 'i4', qid: 'a-p' + (i % 3), q: ['Differentiate a power', 'The gradient at a point', 'Area under a curve'][i % 3], first: i < 3, ok: i < 6, tries: i < 3 ? 1 : 2, at: at(30 - i) });
  for (let i = 0; i < 10; i++) out.push({ src: 'gen', set: 'me180', grp: 'm1', skill: 'eq-quad', lv: 2, q: 'Solve x^{2} − 5x + 6 = 0', first: i !== 4, ok: true, tries: i !== 4 ? 1 : 2, at: at(20 - i) });
  for (let i = 0; i < 10; i++) out.push({ src: 'problem', tid: TID, iid: 'i2', qid: TID + ':i2_x1', q: 'Find the arc length', first: i < 7, ok: true, tries: i < 7 ? 1 : 2, at: i < 5 ? at(20 * 24 + i) : at(10 - i) });
  for (let i = 0; i < 3; i++) out.push({ src: 'gen', set: 'all', grp: 'fractions', skill: 'frac-add', lv: 1, q: 'Work out 1/2 + 1/3', first: i > 0, ok: true, tries: i > 0 ? 1 : 2, near: i === 1 ? { lowest: 1 } : undefined, at: at(2 + i) });
  return out;
}
async function seed(app, recs) {
  await app.page.evaluate(async (list) => { for (const r of list) await U.store.answers.put(U.answers.docId(new Date(r.at)), U.key(), U.answers.clean(r)); }, recs);
}

await test('the page draws the log weakest first, from the answers alone, and updates live', async () => {
  const app = await open({ db: me180() });
  const page = app.page;
  const groups = await page.evaluate(() => U.drill.sets.find((s) => s.id === 'all').groups.map((g) => g.id));
  assert(groups.includes('fractions'), 'the generator has a fractions topic: ' + groups.join(','));
  await seed(app, seedLog());
  await go(app, '#/strengths');
  await page.locator('.sw-row').first().waitFor({ timeout: 10000 });
  const view = await page.evaluate(() => ({
    h1: document.querySelector('.sw h1').textContent,
    rows: [...document.querySelectorAll('.sw-row')].map((r) => [r.querySelector('.sw-row-title strong').textContent, r.querySelector('.sw-score').textContent, r.querySelector('.sw-band').textContent]),
    hero: document.querySelector('.sw-hero .sw-big').textContent,
    figs: [...document.querySelectorAll('.sw-figs .sw-mid')].map((x) => x.textContent),
    next: document.querySelector('.sw-next-h') && document.querySelector('.sw-next-h').textContent,
    live: document.querySelector('.sw-live-text').textContent,
    cells: document.querySelectorAll('.sw-row')[0].querySelectorAll('.sw-c').length,
  }));
  eq(view.h1, 'Where you\'re strong, and where to work', 'the heading');
  eq(view.rows, [['Calculus', '30%', 'Needs work'], ['Trigonometry, circles and solids', '70%', 'Getting there'], ['Algebra', '90%', 'Strong'], ['Fractions', '—', 'Too few to tell']], 'weakest first, each scored and banded in words');
  eq(view.hero, Math.round(100 * (3 + 9 + 7 + 2) / 33) + '%', 'right first time over every answer');
  eq(view.figs, ['33', Math.round(100 * (6 + 10 + 10 + 3) / 33) + '%', '1'], 'answers, right in the end, areas to work on');
  eq(view.next, '4Calculus', 'practise next: the weakest');
  eq(view.live, 'Live · 33 answers counted', 'the live line');
  eq(view.cells, 10, 'a strip cell per answer');
  assert(await page.locator('.sw-next-go a', { hasText: 'Fresh problems' }).getAttribute('href').then((h) => h.startsWith('#/generator?set=me180&skills=')), 'fresh problems for lesson 4 in its set');
  await noSideways(app, 'strengths');
  await shot(app, 'page-360-light');

  // An answer saved now (here, or on another device) redraws the page without a reload.
  await page.evaluate(() => { const h = U.answers.begin({ src: 'lesson', tid: 'ready-for-me180-n176m', iid: 'i4', qid: 'a-p1', q: 'The gradient at a point' }); h.go(false); h.go(true, { final: true }); });
  await page.waitForFunction(() => document.querySelector('.sw-live-text').textContent === 'Live · 34 answers counted', null, { timeout: 5000 });
  eq(await page.evaluate(() => document.querySelectorAll('.sw-row')[0].querySelectorAll('.sw-c').length), 11, 'the new answer joins the strip');
  eq(await page.locator('.sw-row').first().locator('.sw-c').last().getAttribute('class'), 'sw-c is-later is-new', 'right on a later go, brought in');

  // A row opens to its questions, missed most first, with links.
  await page.locator('.sw-row-head').first().click();
  const subs = await page.locator('.sw-row').first().locator('.sw-sub-title').allInnerTexts();
  eq(subs[0], 'The gradient at a point', 'the question missed most first');
  eq(await page.locator('.sw-row-head').first().getAttribute('aria-expanded'), 'true', 'the row says it is open');

  // The filters scope everything: 7 days leaves out the five answers 20 days ago.
  await page.locator('.sw-seg .chip', { hasText: '7 days' }).click();
  eq(await page.locator('.sw-figs .sw-mid').first().innerText(), '29', 'answers in the last 7 days');
  eq(await page.locator('.sw-trend tbody tr').count() > 0, true, 'the numbers behind the line');
  await page.locator('.sw-courses .chip', { hasText: 'Problem generator' }).click();
  eq(await page.locator('.sw-row-title strong').allInnerTexts(), ['Fractions'], 'one course at a time');
  eq(await page.locator('.sw-near li').allInnerTexts().then((x) => x.map((t) => t.replace(/\s+/g, ' '))), ['The right amount, not yet in its lowest terms ×1'], 'nearly there');
  await page.locator('.sw-courses .chip', { hasText: 'Everything' }).click();
  await page.locator('.sw-seg .chip', { hasText: 'All time' }).click();

  // The line chart answers the keyboard.
  await page.locator('.sw-plot').focus();
  await page.keyboard.press('End');
  assert(/right first time/.test(await page.locator('.sw-plot-tip').innerText()), 'the crosshair tells the figure');
  await page.keyboard.press('Escape');
});

await test('dark, and a laptop, and the empty page', async () => {
  const dark = await open({ db: me180(), dark: true });
  await seed(dark, seedLog());
  await go(dark, '#/strengths');
  await dark.page.locator('.sw-row').first().waitFor({ timeout: 10000 });
  await noSideways(dark, 'dark');
  await shot(dark, 'page-360-dark');
  const wide = await open({ db: me180(), width: 1280 });
  await seed(wide, seedLog());
  await go(wide, '#/strengths');
  await wide.page.locator('.sw-row').first().waitFor({ timeout: 10000 });
  await shot(wide, 'page-1280-light');
  const none = await open({ db: me180(), hash: '#/strengths' });
  await none.page.locator('.sw-empty').waitFor({ timeout: 10000 });
  eq(await none.page.locator('.sw-empty h2').innerText(), 'Nothing counted yet', 'says nothing is counted yet');
  eq(await none.page.locator('.sw-empty a').evaluateAll((a) => a.map((x) => x.getAttribute('href'))), ['#/generator?set=me180', '#/generator'], 'the ways to start');
  eq(await none.page.locator('.sw-filters .chip').count(), 0, 'no filters with nothing to filter');
  await shot(none, 'empty-360-light');
});

await test('the Library, Today and the course page link to it', async () => {
  const app = await open({ db: me180() });
  const page = app.page;
  await page.locator('a.lib-weak').waitFor({ timeout: 20000 });
  eq(await page.locator('a.lib-weak').getAttribute('href'), '#/strengths', 'the Library row');
  await go(app, '#/today');
  await page.locator('a.td-weak').waitFor({ timeout: 20000 });
  eq(await page.locator('a.td-weak').getAttribute('href'), '#/strengths', 'Today\'s row');
  await go(app, '#/t/' + TID);
  await page.locator('a.tp-weak').waitFor({ timeout: 20000 });
  eq(await page.locator('a.tp-weak').getAttribute('href'), '#/strengths?topic=' + TID, 'the course page, opening on that course');
  await page.locator('a.tp-weak').click();
  await page.locator('.sw-empty').waitFor({ timeout: 10000 });
});

console.log('\n' + results.map((r) => `${r.ok ? 'PASS' : 'FAIL'}  ${r.name}`).join('\n'));
process.exit(results.every((r) => r.ok) ? 0 : 1);
