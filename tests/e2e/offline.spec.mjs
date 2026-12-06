#!/usr/bin/env node
// Browser test for the offline copy (05-offline.js, 78-offline.js), on a real built course (Motor
// starting, control and protection, from docs/courses): the live app's Settings offers "Save an
// offline copy" and "Bring in offline progress"; the copy it saves opens from a file in a plain
// browser (no claude.ai, no stub) at phone size, finds the shelf, the course and its lessons with
// their interactives, keeps what Dan does across a reload (IndexedDB), says in Settings what it is,
// and saves his progress to a file; the live app brings that file in, keeping study done in both
// places. Screenshots: tests/out/offline/.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { openApp, readJson, ROOT, BOOT_MS } from '../../tools/harness/page.mjs';

const OUT = join(ROOT, 'tests', 'out');
const FILE = join(OUT, 'offline-live.html');
const COPY = join(OUT, 'offline-copy.html');
const SHOTS = join(OUT, 'offline');
const built = spawnSync(process.execPath, [join(ROOT, 'tools', 'build.mjs'), '--out', FILE], { stdio: 'inherit' });
if (built.status !== 0) process.exit(built.status || 1);
mkdirSync(SHOTS, { recursive: true });
let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok    ' : 'FAIL  ') + m); if (!c) fails++; };

// The live db: the Electrical shelf with one built course, that course's documents, and Dan's
// progress (lesson 1 done).
const UID = 'u_stubuser0000000000000000';
const DIR = join(ROOT, 'docs', 'courses', 'electrical', 'motor-control', 'out');
const manifest = JSON.parse(readFileSync(join(DIR, 'manifest.json'), 'utf8'));
const TID = manifest.tid;
const db = {};
for (const f of readdirSync(DIR)) {
  if (f === 'manifest.json') continue;
  const data = JSON.parse(readFileSync(join(DIR, f), 'utf8'));
  let m;
  if (f === 'topic.json') db['topics/' + TID] = data;
  else if (f === 'research-topic.json') db['topics/' + TID + '/research/topic'] = data;
  else if ((m = f.match(/^(lesson|guide|research)-(i\d+)\.json$/))) db['topics/' + TID + '/' + { lesson: 'lessons', guide: 'guide', research: 'research' }[m[1]] + '/' + m[2]] = data;
}
const shelf = readJson('docs/shelves-electrical.json');
shelf.folders.forEach((fo) => fo.courses.forEach((c) => { if (c.tid !== TID) c.tid = null; }));
db['shelves/electrical'] = shelf;
const PROG = 'data/users/' + UID + '/profile/progress/' + TID;
db[PROG] = { updatedAt: '2026-12-05T10:00:00.000Z', way: 'quiz', ideas: { i1: { round: 0, stage: 'done', startedAt: '2026-12-05T09:00:00.000Z', doneAt: '2026-12-05T10:00:00.000Z', readRound: 0, cardsRound: 0, quizRound: 0 } } };
db['data/users/' + UID + '/profile'] = { prefs: { theme: 'light', size: 'm' } };
ok(Object.keys(db).filter((p) => p.includes('/lessons/')).length === 8, 'the real course has its 8 lessons');

// ---- the live app ----
const live = await openApp({ width: 360, height: 760, file: FILE, config: { db } });
await live.page.goto(live.url('#/'));
await live.booted();
await live.page.click('#settings-btn');
await live.page.waitForSelector('text=Save an offline copy');
ok(await live.page.isVisible('text=Bring in offline progress'), 'live Settings offers both offline buttons');
await live.page.locator('text=Save an offline copy').scrollIntoViewIfNeeded();
await live.page.screenshot({ path: join(SHOTS, 'live-settings.png') });
await live.page.click('text=Save an offline copy');
await live.page.waitForFunction(() => window.__CLAUDE_STUB__.calls.some((c) => c.kind === 'download'), null, { timeout: 30000 });
const dl = (await live.calls()).find((c) => c.kind === 'download');
ok(/^my-university-offline-\d{4}-\d\d-\d\d\.html$/.test(dl.filename) && dl.size > 1e6, 'the button saves my-university-offline-<date>.html (' + Math.round(dl.size / 1024) + ' KB)');
await live.page.waitForSelector('text=Offline copy saved', { timeout: 10000 });
// The same page, built in the page and handed back here, to open as a file.
const html = await live.page.evaluate(async () => { const O = U.offlineCopy; return O.parts(await O.gather(), O.source()).join(''); });
writeFileSync(COPY, html);
ok(html.length > 1e6 && html.includes('id="mu-offline"'), 'the copy holds the app and its data (' + Math.round(html.length / 1024) + ' KB)');
await live.page.keyboard.press('Escape');

// ---- the offline copy, from a file, in a plain browser (Android phone size) ----
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 360, height: 760 }, deviceScaleFactor: 2, hasTouch: true, acceptDownloads: true });
await context.route(/^https?:/, (r) => r.abort());   // no network at all
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + (e.stack || e.message || e)));
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text())) errors.push('console: ' + m.text()); });
const url = (h) => pathToFileURL(COPY).href + h;
const boot = () => page.waitForFunction(() => window.U && U.boot && U.boot.ready === true, null, { timeout: BOOT_MS });
await page.goto(url('#/'));
await boot();
const rt = await page.evaluate(() => ({ off: !!U.offline, db: !!U.rt.db, uid: U.rt.uid, sample: U.rt.sample, mcp: U.rt.mcp, kept: U.offline && U.offline.persistent() }));
ok(rt.off && rt.db && rt.uid === UID && rt.sample === null && rt.mcp === null, 'the copy runs on its own data, with Claude switched off');
ok(rt.kept === true, 'this browser keeps changes made in the copy (IndexedDB from a file)');
await page.waitForSelector('text=Electrical engineering', { timeout: 15000 });
ok(true, 'the Library shows the Electrical shelf');
await page.screenshot({ path: join(SHOTS, 'copy-library.png') });
await page.goto(url('#/t/' + TID));
await page.waitForSelector('text=Motor starting', { timeout: 15000 });
await page.screenshot({ path: join(SHOTS, 'copy-course.png'), fullPage: true });
ok(await page.isVisible('text=Motor starting'), 'the course page opens');
await page.goto(url('#/t/' + TID + '/i2'));
await page.waitForSelector('iframe.kit-iframe', { timeout: 30000 });
await page.waitForTimeout(1500);
await page.screenshot({ path: join(SHOTS, 'copy-lesson.png') });
ok(await page.locator('iframe.kit-iframe').count() > 0, 'lesson 2 opens with its interactive');
await page.goto(url('#/t/' + TID + '/i2/read'));
await page.waitForTimeout(1500);
await page.screenshot({ path: join(SHOTS, 'copy-guide.png') });
// Study in the copy: lesson 2 finished.
await page.evaluate((tid) => U.store.progress.patch(tid, { ideas: { i2: { round: 0, stage: 'done', startedAt: U.now(), doneAt: U.now(), readRound: 0, cardsRound: 0, quizRound: 0 } } }), TID);
await page.waitForTimeout(300);
await page.reload();
await boot();
const after = await page.evaluate((tid) => U.store.progress.get(tid).then((p) => Object.keys(p.ideas).sort()), TID);
ok(JSON.stringify(after) === '["i1","i2"]', 'progress made in the copy is still there after a reload (' + after + ')');
await page.goto(url('#/'));
await page.waitForSelector('#settings-btn', { state: 'visible' });
await page.click('#settings-btn');
await page.waitForSelector('text=This is your offline copy');
const made = await page.textContent('.set-offline-made');
ok(/made \d+ \w{3} \d{4}\. 1 thing has changed since\./.test(made), 'Settings says what the copy is: "' + made + '"');
ok(!(await page.isVisible('text=Save an offline copy')), 'a copy does not offer to copy itself');
await page.locator('text=Save my progress').scrollIntoViewIfNeeded();
await page.screenshot({ path: join(SHOTS, 'copy-settings.png') });
const [download] = await Promise.all([page.waitForEvent('download'), page.click('text=Save my progress')]);
const PROGRESS = join(OUT, 'offline-progress.json');
await download.saveAs(PROGRESS);
const prog = JSON.parse(readFileSync(PROGRESS, 'utf8'));
ok(/^my-university-progress-\d{4}-\d\d-\d\d\.json$/.test(download.suggestedFilename()) && prog.kind === 'offline-progress' && prog.docs[PROG], 'Save my progress downloads the changed progress');
ok(errors.length === 0, 'no errors in the offline copy' + (errors.length ? ': ' + errors.join(' | ') : ''));
await browser.close();

// ---- back online: study done here meanwhile, then bring the copy's progress in ----
await live.page.evaluate((tid) => U.store.progress.patch(tid, { ideas: { i3: { round: 0, stage: 'play', startedAt: U.now() } } }), TID);
await live.page.waitForTimeout(300);
await live.page.click('#settings-btn');
await live.page.waitForSelector('text=Bring in offline progress');
await live.page.setInputFiles('.set-offline-btns input[type=file]', PROGRESS);
await live.page.waitForSelector('text=Brought in 1 change', { timeout: 15000 });
await live.page.screenshot({ path: join(SHOTS, 'live-brought-in.png') });
const merged = (await live.stub())[PROG];
ok(merged && merged.ideas.i1 && merged.ideas.i2 && merged.ideas.i2.stage === 'done' && merged.ideas.i3 && merged.ideas.i3.stage === 'play', 'the live app keeps both: i2 from the copy, i3 from here');
await live.page.waitForTimeout(500);
await live.page.setInputFiles('.set-offline-btns input[type=file]', []);
await live.page.setInputFiles('.set-offline-btns input[type=file]', PROGRESS);
try { await live.page.waitForSelector('text=Nothing new to bring in', { timeout: 15000 }); } catch (e) { console.log('toasts:', await live.page.evaluate(() => document.getElementById('toasts').innerText)); throw e; }
ok(true, 'bringing the same file in again changes nothing');
ok(live.errors.length === 0, 'no errors in the live app' + (live.errors.length ? ': ' + live.errors.join(' | ') : ''));
await live.close();

console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
