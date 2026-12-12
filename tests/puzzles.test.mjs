// Unit tests for puzzles as review cards (phase 6, docs/ARCHITECTURE.md sections 4 and 8): cards made
// from a ready-made steps lesson's guide (60-today.js), typed answers graded to the course's rounding
// (41-cards.js), the backfill for lessons quizzed through before (once, spread out), and a lesson
// read through making none. The modules run in a VM with a settable clock and an in-memory store.
// Run: node --test tests/puzzles.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (f) => readFileSync(join(root, 'app', 'src', 'js', f), 'utf8');
const clone = (o) => (o == null ? o : JSON.parse(JSON.stringify(o)));
function merge(a, b) {
  const out = a && typeof a === 'object' && !Array.isArray(a) ? { ...a } : {};
  for (const [k, v] of Object.entries(b || {})) {
    if (v === null) delete out[k];
    else if (v && typeof v === 'object' && !Array.isArray(v)) out[k] = merge(out[k], v);
    else out[k] = v;
  }
  return out;
}

// The app's review modules over an in-memory store: cards, progress, profile, topics, guides, lessons.
function load(seed = {}, { box = true } = {}) {
  const docs = { cards: {}, profile: { prefs: { cap: 15, light: false }, days: {} }, progress: {}, topics: {}, guides: {}, lessons: {}, ...clone(seed) };
  const reads = { guide: 0, lesson: 0 };
  const ctx = vm.createContext({ console: { log() {}, warn() {}, error: console.error }, document: { getElementById: () => null } });
  vm.runInContext(`var window = globalThis;
    (function () {
      var Real = Date, now = Real.now();
      function D() {
        if (!new.target) return new Real(now).toString();
        return arguments.length ? new (Function.prototype.bind.apply(Real, [null].concat([].slice.call(arguments))))() : new Real(now);
      }
      D.prototype = Real.prototype; D.UTC = Real.UTC; D.parse = Real.parse;
      D.now = function () { return now; };
      globalThis.__setNow = function (t) { now = +t; };
      globalThis.Date = D;
    })();`, ctx);
  vm.runInContext('"use strict";\n' + ['00-core.js', '40-fsrs.js', '41-cards.js', '45-calc.js', '54-problems.js', '55-practice.js', '60-today.js'].map(src).join('\n'), ctx);
  const U = ctx.U;
  // The puzzle box is off by default (U.flags.puzzleBox, 00-core.js): these tests test it, so it is
  // on unless a test turns it off (box: false).
  U.flags.puzzleBox = box;
  U.store = {
    cards: {
      all: async () => clone(docs.cards),
      get: async (tid) => clone(docs.cards[tid]) || { cards: {} },
      patch: async (tid, patch) => { docs.cards[tid] = merge(docs.cards[tid] || { cards: {} }, clone(patch)); return patch; },
      update: async (tid, id, fn) => {
        const c = docs.cards[tid] && docs.cards[tid].cards[id];
        if (!c || !c.type) return null;
        const fields = fn(clone(c));
        if (!fields) return null;
        Object.assign(c, clone(fields));
        return fields;
      },
      dropOrphan: async () => {},
    },
    topicsExist: async (tids) => Object.fromEntries(tids.map((t) => [t, true])),
    topics: { list: async () => Object.entries(docs.topics).map(([id, t]) => ({ __id: id, ...clone(t) })) },
    guide: { get: async (tid, iid) => { reads.guide++; return clone((docs.guides[tid] || {})[iid]) || null; } },
    lesson: { get: async (tid, iid) => { reads.lesson++; return clone((docs.lessons[tid] || {})[iid]) || null; } },
    profile: { get: async () => clone(docs.profile), patch: async (p) => { docs.profile = merge(docs.profile, clone(p)); } },
    progress: {
      get: async (tid) => clone(docs.progress[tid]) || null,
      patch: async (tid, p) => { docs.progress[tid] = merge(docs.progress[tid] || {}, clone(p)); },
      all: async () => clone(docs.progress),
    },
    replacing: (old, neu) => neu,
    retryLater: (e) => e,
  };
  return { U, docs, reads, at: (d) => ctx.__setNow(d) };
}
const plain = clone;
const iso = (d) => d.toISOString();

// A version 2 guide (tools/course/guide.mjs): each example says how the lesson asked it.
const GUIDE = {
  v: 2, iid: 'i1', pages: [
    { kind: 'show', text: 'Area counts squares.', svg: '<svg viewBox="0 0 1 1"></svg>' },
    { kind: 'example', name: 'Typed', task: 'A plant room is 6 m by 4 m. What is its area?', answer: '24 m²', why: '6 × 4 = 24.', input: 'typed', svg: '<svg viewBox="0 0 2 2"></svg>', alt: 'A floor' },
    { kind: 'example', name: 'Pick words', task: 'Both floors are 16 m around. Which covers more floor?', answer: 'Floor B', why: 'B is square.', input: 'pick', options: ['Floor A', 'Floor B', 'The same'] },
    { kind: 'example', name: 'Pick a figure', task: 'A 7.5 kW motor at 400 V, pf 0.85, efficiency 90%. What is Ib?', answer: '14.15 A', why: 'Ib = P ÷ (√3 × U × eff × pf).', input: 'pick', options: ['12.03 A', '12.74 A', '14.15 A'] },
    { kind: 'example', name: 'Which of these', task: 'A triangular plate is 40 cm by 30 cm. Which of these is its area?', answer: '600 cm²', why: 'Half of 40 × 30.', input: 'pick', options: ['1,200 cm²', '600 cm²', '1,000 cm²'] },
    { kind: 'example', name: 'Drag', task: 'A floor has a 3 m side and covers 12 m². Drag the corner to draw it.', answer: '4 m × 3 m', why: '12 ÷ 3 = 4.' },
    { kind: 'example', name: 'Colour', task: 'Colour 1 1/4.', answer: '5', why: 'Four quarters and one more.' },
    { kind: 'example', name: 'Section B', task: 'Explain why Ib at a sub-board uses its own voltage.', answer: '', why: 'A model answer: …', written: 'b1' },
  ],
};
const LESSON = { title: 'Design current', written: { b1: { q: 'Explain why Ib at a sub-board uses its own voltage.', points: [{ text: 'The submain drops voltage', cite: 'slides p.18' }, { text: 'Lower voltage, more current', cite: 'p.19' }], need: 2, model: 'The submain drops some voltage…' } } };

test('cards made from a guide: typed figures, picked choices, written questions; drags and older guides make none', () => {
  const { U } = load();
  const made = plain(U.review.puzzlesFrom('tA', 'i1', GUIDE, LESSON, { written: { b1: { k1: { text: 'first go', at: '1' }, k2: { text: 'my words', at: '2' } } } }));
  assert.deepEqual(Object.keys(made).sort(), ['i1_w_b1', 'i1_x1', 'i1_x2', 'i1_x3', 'i1_x4']);
  assert.deepEqual(made.i1_x1, { id: 'i1_x1', tid: 'tA', iid: 'i1', type: 'puzzle', spec: { q: 'A plant room is 6 m by 4 m. What is its area?', answer: '24 m²', why: '6 × 4 = 24.', input: 'typed', page: 1, loose: true, name: 'Typed' } });
  assert.equal(made.i1_x2.spec.input, 'pick', 'words are picked from the lesson\'s own options');
  assert.deepEqual(made.i1_x2.spec.options, ['Floor A', 'Floor B', 'The same']);
  assert.equal(made.i1_x3.spec.input, 'typed', 'a figure picked in the lesson is typed in review');
  assert.equal(made.i1_x3.spec.options, undefined);
  assert.equal(made.i1_x4.spec.input, 'pick', 'a task that names its options keeps them');
  assert.equal(made.i1_w_b1.type, 'written');
  assert.deepEqual(made.i1_w_b1.spec, { qid: 'b1', q: LESSON.written.b1.q, points: LESSON.written.b1.points, model: LESSON.written.b1.model, need: 2, title: 'Design current', mine: 'my words' });
  // The picture is never copied into the card (a cards doc stays small): the card keeps the page's place.
  assert.ok(!JSON.stringify(made).includes('<svg'));
  // An older guide says nothing about how an example was asked: no puzzles, only written questions.
  const old = { pages: GUIDE.pages.map((p) => { const q = { ...p }; delete q.input; delete q.options; return q; }) };
  assert.deepEqual(Object.keys(plain(U.review.puzzlesFrom('tA', 'i1', old, LESSON, null))), ['i1_w_b1']);
  assert.deepEqual(plain(U.review.puzzlesFrom('tA', 'i1', null, null, null)), {});
  // A pick whose answer is not among its options, or with one option, is not a puzzle.
  const odd = { v: 2, pages: [{ kind: 'example', task: 'Q?', answer: 'C', input: 'pick', options: ['A', 'B'] }, { kind: 'example', task: 'Q2?', answer: 'A', input: 'pick', options: ['A'] }] };
  assert.deepEqual(plain(U.review.puzzlesFrom('tA', 'i2', odd, null, null)), {});
});

test('a problem set (54-problems.js) is the guide\'s typed puzzles in order, whether or not the box is shown', () => {
  for (const box of [true, false]) {
    const { U } = load({}, { box });
    const set = plain(U.problems.from('tA', 'i1', GUIDE, LESSON, null));
    assert.deepEqual(set.map((c) => c.id), ['i1_x1', 'i1_x3'], 'figures only: words, named options and written questions stay out');
    assert.ok(set.every((c) => c.spec.input === 'typed'));
    assert.equal(U.problems.href('tA', 'i1'), '#/t/tA/i1/problems');
  }
  const about = { v: 2, pages: [{ kind: 'example', task: 'A 100 V board: 500 kΩ and 51 kΩ to the hull. What does the negative read?', answer: 'About 9.26 V', why: '100 × 51 ÷ 551.', input: 'pick', options: ['About 51 V', 'About 9.26 V'] }] };
  assert.deepEqual(plain(U_from(about)), ['typed'], 'an About figure is a problem too');
  function U_from(g) { return load().U.problems.from('tA', 'i9', g, null, null).map((c) => c.spec.input); }
});

test('new numbers (55-practice.js): the app checks Claude\'s formula against the lesson\'s answer, the old task and the new one, and works the answer and its working itself', () => {
  const { U } = load();
  const card = { id: 'i4_x2', spec: { q: 'The load draws 100 A through 7 mΩ. What are the lost volts?', answer: '0.70 V', why: 'I × r = 100 × 0.007 = 0.70 V.', input: 'typed', page: 3 } };
  const good = { id: 'i4_x2', vars: { I: { was: 100, now: 150 }, r: { was: 7, now: 5 } }, formula: '{I} * {r} / 1000', task: 'The load draws 150 A through 5 mΩ. What are the lost volts?', why: 'Claude\'s words are never shown.' };
  const v = plain(U.practice.makeVariant(card, good));
  assert.equal(v.answer, '0.75 V', 'the app\'s own sum, to the lesson\'s two places, with its unit');
  assert.equal(v.q, good.task);
  assert.equal(v.why, 'With these numbers: 150 × 5 ÷ 1000 = 0.75 V.\n\nThe lesson\'s working, with its own numbers: I × r = 100 × 0.007 = 0.70 V.', 'the working is the app\'s sum, then the lesson\'s method');
  assert.equal(v.input, 'typed'); assert.equal(v.fresh, true);
  assert.equal(U.cards.gradeTyped('0.75', v).state, 'right', 'and it is graded like any typed answer');
  const no = (patch, why) => assert.equal(U.practice.makeVariant(card, { ...good, ...patch }), null, why);
  no({ formula: '{I} * {r} / 100' }, 'a formula that does not give the lesson\'s own answer with the old values');
  no({ task: 'The load draws 150 A through 7 mΩ. What are the lost volts?' }, 'a changed value left at its old figure in the words');
  no({ vars: { I: { was: 100, now: 100 }, r: { was: 7, now: 7 } } }, 'nothing changed');
  no({ formula: '{I} * {x} / 1000' }, 'a name the formula uses but vars do not give');
  no({ vars: { I: { was: 100, now: 150 }, r: { was: 7, now: 5 }, k: { was: 2, now: 3 } } }, 'a var the formula never uses');
  no({ vars: { I: { was: 120, now: 150 }, r: { was: 7, now: 5 } }, formula: '{I} * {r} / 1000 * 100 / 120' }, 'a "was" value that is not in the old task');
  no({ vars: { I: { was: 100, now: 150000 }, r: { was: 7, now: 5 } }, task: 'The load draws 150000 A through 5 mΩ. What are the lost volts?' }, 'an answer more than twenty times the old one');
  no({ formula: 'alert({I}) * {r} / 1000' }, 'nothing but the calculator\'s own words runs');
  no({ skip: true }, 'a skipped problem');
  assert.equal(U.practice.makeVariant({ id: 'w', spec: { q: 'Which floor?', answer: 'Floor B', why: '' } }, good), null, 'a word answer has no new numbers');
  // The audit's cases (1 Nov): a number changed in the words that the formula does not use.
  const heater = { spec: { q: 'A 440 V to 115 V transformer feeds a 3 kW heater on its 115 V side. What current does it take from the 440 V supply?', answer: '6.82 A', why: 'Power in = power out, so I1 = 3000 ÷ 440 = 6.82 A.' } };
  assert.equal(U.practice.makeVariant(heater, { vars: { P: { was: 3, now: 4 } }, formula: '{P}*1000/440',
    task: 'A 400 V to 115 V transformer feeds a 4 kW heater on its 115 V side. What current does it take from the 400 V supply?' }), null, 'the voltage changed in the words but not in the formula');
  const hv = plain(U.practice.makeVariant(heater, { vars: { P: { was: 3, now: 4 } }, formula: '{P}*1000/440',
    task: 'A 440 V to 115 V transformer feeds a 4 kW heater on its 115 V side. What current does it take from the 440 V supply?' }));
  assert.equal(hv.answer, '9.09 A', 'only the power changed: 4000 ÷ 440');
  const ohm = { spec: { q: 'A 230 V supply feeds a 23 Ω heater. What current flows?', answer: '10 A', why: 'I = V ÷ R = 230 ÷ 23 = 10 A.' } };
  assert.equal(U.practice.makeVariant(ohm, { vars: { V: { was: 230, now: 240 } }, formula: '{V}/23', task: 'A 240 V supply feeds a 16 Ω heater. What current flows?' }), null, 'a number written into the formula that changed in the words');
  // A whole-number answer: the new one is not rounded to a whole number.
  const flow = { spec: { q: 'Air crosses an opening of 0.4 m² at 2.5 m/s. What is the flow?', answer: '1 m³/s', why: 'Flow = area × speed = 0.4 × 2.5 = 1 m³/s.' } };
  assert.equal(plain(U.practice.makeVariant(flow, { vars: { A: { was: 0.4, now: 0.6 } }, formula: '{A}*2.5', task: 'Air crosses an opening of 0.6 m² at 2.5 m/s. What is the flow?' })).answer, '1.5 m³/s');
  // Written in the course's style: trailing zeros and a printed minus are the same numbers.
  const st = { spec: { q: 'Two cells read 0.40 mΩ and 0.50 mΩ. What is their difference?', answer: '0.10 mΩ', why: '0.50 − 0.40 = 0.10 mΩ.' } };
  assert.equal(plain(U.practice.makeVariant(st, { vars: { a: { was: 0.4, now: 0.45 }, b: { was: 0.5, now: 0.6 } }, formula: '{b}-{a}', task: 'Two cells read 0.45 mΩ and 0.60 mΩ. What is their difference?' })).answer, '0.15 mΩ');
  // An About answer stays About (its 1% allowance); a per-unit answer keeps its unit.
  const about = { id: 'a', spec: { q: 'A 100 V board leaks 500 kΩ and 51 kΩ. What does the negative read?', answer: 'About 9.26 V', why: '100 × 51 ÷ 551.' } };
  const av = plain(U.practice.makeVariant(about, { vars: { V: { was: 100, now: 100 }, P: { was: 500, now: 500 }, N: { was: 51, now: 68 } }, formula: '{V} * {N} / ({P} + {N})',
    task: 'A 100 V board leaks 500 kΩ and 68 kΩ. What does the negative read?' }));
  assert.equal(av.answer, 'About 11.97 V');
  assert.equal(U.cards.gradeTyped('12.0', av).state, 'right', 'within 1%');
  const pu = plain(U.practice.makeVariant({ id: 'p', spec: { q: 'Xs is 1.5 per unit and the current 0.5 per unit. What is the drop?', answer: '0.75 per unit', why: '1.5 × 0.5.' } },
    { vars: { X: { was: 1.5, now: 1.2 }, I: { was: 0.5, now: 0.8 } }, formula: '{X} * {I}', task: 'Xs is 1.2 per unit and the current 0.8 per unit. What is the drop?' }));
  assert.equal(pu.answer, '0.96 per unit');
  assert.equal(plain(U.practice.makeVariant({ spec: { q: 'A 20 A load on a 40 A cable is what percentage?', answer: '50%', why: '20 ÷ 40 × 100 = 50%.' } },
    { vars: { L: { was: 20, now: 30 } }, formula: '{L}/40*100', task: 'A 30 A load on a 40 A cable is what percentage?' })).answer, '75%', 'a percentage with no space');
});

test('mixed problems (54-problems.js): taken in turn from each pool, so the set spreads over the courses and lessons', () => {
  const { U } = load();
  let seed = 1; const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pools = [['a1', 'a2', 'a3', 'a4', 'a5', 'a6'], ['b1', 'b2'], [], ['c1', 'c2', 'c3']];
  const got = plain(U.problems.pick(pools, 6, rand));
  assert.equal(got.length, 6);
  assert.equal(new Set(got).size, 6, 'no problem twice');
  for (const p of ['a', 'b', 'c']) assert.ok(got.filter((x) => x[0] === p).length >= 2, 'each pool gives at least two: ' + got.join());
  assert.equal(plain(U.problems.pick(pools, 50, rand)).length, 11, 'never more than there are');
  assert.equal(U.problems.mixHref(), '#/problems/mix');
  assert.equal(U.problems.mixHref('tA'), '#/problems/mix?topic=tA');
});

test('typed answers are graded to the course\'s rounding: half a unit in the last decimal shown, the unit optional', () => {
  const { U } = load();
  const g = (text, answer) => U.cards.gradeTyped(text, { answer }).state;
  assert.equal(g('28.87', '28.87 A'), 'right');
  assert.equal(g('28.87 A', '28.87 A'), 'right');
  assert.equal(g('28.874', '28.87 A'), 'right', 'within half a unit in the second decimal');
  assert.equal(g('28.866', '28.87 A'), 'right');
  assert.equal(g('28.88', '28.87 A'), 'wrong');
  assert.equal(g('28.9', '28.87 A'), 'wrong', 'rounded further than the course rounds is not the answer');
  assert.equal(g('28,87', '28.87 A'), 'right', 'a decimal comma');
  // Audit, 1 Nov: whole numbers worked from unrounded figures, prefixes, word units, unit spellings.
  assert.equal(g('4596', '4593 A'), 'right', 'within 0.1% of a whole number in the thousands');
  assert.equal(g('4610', '4593 A'), 'wrong');
  assert.equal(g('72', '72.3%'), 'wrong', 'an answer with decimals keeps its rounding');
  assert.deepEqual(plain(U.cards.gradeTyped('0.575', { answer: '575 mA' })), { state: 'wrong', value: 0.575, prefix: true }, 'right in another prefix: said so');
  assert.equal(U.cards.gradeTyped('48', { answer: '48 turns', loose: true }).state, 'right', 'a word unit, where the lesson asked it typed');
  assert.equal(U.cards.gradeTyped('48 turns', { answer: '48 turns', loose: true }).state, 'right');
  assert.equal(U.cards.figureOf('48 turns'), null, 'not a figure where the lesson picked it');
  assert.equal(g('1.25 pu', '1.25 per unit'), 'right', 'pu for per unit');
  // Audit, 13 Nov: a one-figure answer is not right half a unit away (never more than 5% out).
  assert.equal(g('2.5', '3 A'), 'wrong');
  assert.equal(g('3.5', '3 A'), 'wrong');
  assert.equal(g('3.1', '3 A'), 'right', 'still right when it rounds to the answer and is within 5%');
  assert.equal(g('0.5', '1 kW'), 'wrong');
  assert.equal(g('-0.5', '0 V'), 'wrong');
  assert.equal(g('0.04', '0 V'), 'right');
  assert.equal(g('0', '0 V'), 'right');
  assert.equal(g('0.55', '0.5'), 'wrong');
  assert.equal(g('0.52', '0.5'), 'right');
  assert.equal(g('12.4', '12 V'), 'right', 'a two-figure whole number keeps its half unit');
  assert.equal(g('12.6', '12 V'), 'wrong');
  assert.equal(g('5 \u2126', '5 Ω'), 'right', 'the Ohm sign');
  assert.equal(g('40 percent', '40%'), 'right');
  assert.equal(g('28.87 V', '28.87 A'), 'unreadable', 'another unit is not accepted as the answer');
  assert.equal(g('', '28.87 A'), 'empty');
  assert.equal(g('about 30', '28.87 A'), 'unreadable');
  assert.equal(g('24', '24 m²'), 'right');
  assert.equal(g('24.4', '24 m²'), 'right', 'a whole number: half a unit either way');
  assert.equal(g('24.6', '24 m²'), 'wrong');
  assert.equal(g('24 m2', '24 m²'), 'right', 'm2 for m²');
  assert.equal(g('1 000 000', '1,000,000 mm²'), 'right');
  assert.equal(g('-3', '−3'), 'right', 'a typed minus for the printed one');
  assert.equal(g('5 ohms', '5 Ω'), 'right');
  assert.equal(g('47 uF', '47 µF'), 'right');
  assert.equal(g('168 m/us', '168 m/µs'), 'right', 'u for µ after a slash too');
  assert.equal(g('25.21 ma', '25.21 mA'), 'right', 'case does not matter for most units');
  assert.equal(g('25.21 MA', '25.21 mA'), 'wrong', 'but M (mega) is never m (milli): 25.21 MA is far too big');
  assert.equal(g('2.5 Mohm', '2.5 MΩ'), 'right');
  assert.equal(g('2.5 mohm', '2.5 MΩ'), 'wrong');
  // The same unit in another prefix is the same answer (the electrical curriculum, 12 Dec: "accepting e.g. 0.5 A or 500 mA").
  assert.equal(g('500 mA', '0.5 A'), 'right', 'milliamps for amps');
  assert.equal(g('£2', '£2.00'), 'right', 'money with the sign first');
  assert.equal(g('2', '£2.00'), 'right');
  assert.equal(g('2.00 £', '£2.00'), 'right');
  assert.equal(g('£2.50', '£2.00'), 'wrong');
  assert.equal(g('0.5 A', '500 mA'), 'right', 'amps for milliamps');
  assert.equal(g('0.5 a', '500 mA'), 'right', 'amps in lower case');
  assert.equal(g('4.7 kohm', '4700 Ω'), 'right');
  assert.equal(g('4700 ohms', '4.7 kΩ'), 'right');
  assert.equal(g('2400 W', '2.4 kW'), 'right');
  assert.equal(g('0.0024 MW', '2.4 kW'), 'right');
  assert.equal(g('470 nF', '0.47 µF'), 'right');
  assert.equal(g('600 mA', '0.5 A'), 'wrong', 'converted, then graded');
  assert.equal(g('500 mV', '0.5 A'), 'unreadable', 'another unit is still not the answer');
  assert.equal(g('24000 mm2', '0.024 m²'), 'unreadable', 'a squared unit is never rescaled');
  assert.deepEqual(plain(U.cards.figureOf('0.5 m')), { value: 0.5, decimals: 1, unit: 'm' });
  for (const notFigure of ['9⁸', '1/3', '3 1/2', '4 times the light', 'Floor B', 'Near 70.7 V', '16a²', '200 × 10⁶ N/m²']) assert.equal(U.cards.figureOf(notFigure), null, notFigure);
  // "About" answers (Dan, 27 Oct: worked on paper and typed in): the figure, within its rounding or 1%.
  assert.deepEqual(plain(U.cards.figureOf('About 9.26 V')), { value: 9.26, decimals: 2, unit: 'V', about: true });
  assert.equal(g('9.26', 'About 9.26 V'), 'right');
  assert.equal(g('9.3', 'About 9.26 V'), 'right', 'within 1% of an About answer');
  assert.equal(g('9.4', 'About 9.26 V'), 'wrong');
  assert.equal(g('36.6', 'About 37%'), 'right', 'half a unit or 1%, whichever is wider');
  assert.equal(g('36', 'About 37%'), 'wrong');
  assert.equal(g('2.5', 'roughly 2.5 kW'), 'right');
  // "per unit" (the machine courses): a unit of two words, optional when typed.
  assert.deepEqual(plain(U.cards.figureOf('1.25 per unit')), { value: 1.25, decimals: 2, unit: 'per unit' });
  assert.equal(g('1.25', '1.25 per unit'), 'right');
  assert.equal(g('1.25 per unit', '1.25 per unit'), 'right');
  assert.equal(g('1.3', '1.25 per unit'), 'wrong');
  assert.equal(U.cards.figureOf('6.5 × rated'), null, 'times rated stays words');
});

test('finishing by quizzing through makes the puzzles once, first in the box tomorrow; an older guide only its written questions', async () => {
  const { U, docs, at } = load({ topics: { tA: { readyMade: { shelf: 'maths', course: 'a' }, guideV: 2 } } });
  at(new Date(2026, 9, 6, 12, 0));
  const n = await U.review.puzzlesFor('tA', 'i1', { guide: GUIDE, lesson: LESSON, idea: {}, round: 0 });
  assert.equal(n, 5);
  const cards = docs.cards.tA.cards;
  assert.equal(cards.i1_x1.s.due, '2026-10-07', 'ready from tomorrow');
  assert.equal(cards.i1_w_b1.type, 'written');
  assert.deepEqual(plain(docs.progress.tA.ideas.i1), { puzzleRound: 0, puzzleV: 2 });
  // Again (another device, a Start again): unchanged puzzles keep their schedule.
  cards.i1_x1.s = { due: '2026-10-20', stability: 9, difficulty: 5, reps: 2, lapses: 0, last: '2026-10-06' };
  cards.i1_x1.hist = [{ at: iso(new Date()), grade: 3, ok: true }];
  await U.review.puzzlesFor('tA', 'i1', { guide: GUIDE, lesson: LESSON, idea: {}, round: 0 });
  assert.equal(docs.cards.tA.cards.i1_x1.s.due, '2026-10-20');
  assert.equal(docs.cards.tA.cards.i1_x1.hist.length, 1);
  // The box counts them as puzzles from the day they are ready.
  at(new Date(2026, 9, 7, 12, 0));
  const box = plain(await U.review.box());
  assert.equal(box.size, 4, 'four puzzles ready: the fifth was answered and comes back later');
  assert.deepEqual(box.courses, [{ tid: 'tA', n: 4, ideas: ['i1'] }]);
  // An older guide (version 1): its examples cannot be asked, so only the written question, and
  // nothing recorded, so the guide's next version still makes the rest.
  const old = load();
  old.at(new Date(2026, 9, 6, 12, 0));
  const v1 = { pages: GUIDE.pages.map((p) => { const q = { ...p }; delete q.input; delete q.options; return q; }) };
  assert.equal(await old.U.review.puzzlesFor('tA', 'i1', { guide: v1, lesson: LESSON, idea: {}, round: 0 }), 1);
  assert.deepEqual(Object.keys(old.docs.cards.tA.cards), ['i1_w_b1']);
  assert.equal(old.docs.progress.tA, undefined);
});

test('the backfill: lessons quizzed through before get their puzzles once, spread over days within the daily limit; read-throughs get none', async () => {
  const ago = (d) => iso(new Date(2026, 9, 6 - d, 10, 0));
  // Six worked examples a lesson, each typed.
  const guideOf = (iid) => ({ v: 2, iid, pages: [1, 2, 3, 4, 5, 6].map((k) => ({ kind: 'example', task: iid + ' task ' + k + '?', answer: String(k * 10) + ' V', why: 'w', input: 'typed' })) });
  const seed = {
    topics: {
      tA: { readyMade: { shelf: 'maths', course: 'a' }, guideV: 2 },
      tB: { readyMade: { shelf: 'maths', course: 'b' }, guideV: 2 },
      tOld: { readyMade: { shelf: 'maths', course: 'c' } },          // guides not yet version 2: wait
      tMine: { title: 'Made in the page' },                           // not a ready-made course
    },
    guides: { tA: { i1: guideOf('i1'), i2: guideOf('i2'), i3: guideOf('i3'), i4: guideOf('i4') }, tB: { i1: guideOf('i1') }, tOld: { i1: guideOf('i1') } },
    progress: {
      tA: { ideas: {
        i1: { round: 0, stage: 'done', doneAt: ago(9), readRound: 0, cardsRound: 0, quizRound: 0 },     // quizzed
        i2: { round: 0, stage: 'done', doneAt: ago(8), readRound: 0, cardsRound: 0 },                   // before there were two ways: quizzed
        i3: { round: 0, stage: 'done', doneAt: ago(7), readRound: 0, cardsRound: 0, readThrough: 0 },   // read through only
        i4: { round: 0, stage: 'play' },                                                                 // not finished
      } },
      tB: { ideas: { i1: { round: 0, stage: 'done', doneAt: ago(1), readRound: 0, cardsRound: 0, quizRound: 0, readThrough: 0 } } },   // read, then quizzed
      tOld: { ideas: { i1: { round: 0, stage: 'done', doneAt: ago(3), readRound: 0, cardsRound: 0, quizRound: 0 } } },
      tMine: { ideas: { i1: { round: 0, stage: 'done', doneAt: ago(3), cardsRound: 0 } } },
    },
  };
  const { U, docs, reads, at } = load(seed);
  at(new Date(2026, 9, 6, 12, 0));
  const made = plain(await U.review.mendCards(true));
  assert.deepEqual(made.map((x) => x.tid + '/' + x.iid).sort(), ['tA/i1', 'tA/i2', 'tB/i1']);
  assert.equal(reads.guide, 3, 'only the guides of lessons quizzed through are read');
  const all = [...Object.values(docs.cards.tA.cards), ...Object.values(docs.cards.tB.cards)];
  assert.equal(all.length, 18);
  assert.ok(!Object.keys(docs.cards.tA.cards).some((id) => id.startsWith('i3_')), 'a read-through makes no puzzles');
  assert.equal(docs.cards.tOld, undefined, 'a course whose guides cannot be asked yet waits');
  // Spread: half the daily limit (15) of new puzzles a day, from tomorrow, a puzzle from each lesson in turn.
  const perDay = {};
  for (const c of all) perDay[c.s.due] = (perDay[c.s.due] || 0) + 1;
  assert.deepEqual(perDay, { '2026-10-07': 8, '2026-10-08': 8, '2026-10-09': 2 });
  const first = all.filter((c) => c.s.due === '2026-10-07').map((c) => c.tid + '/' + c.iid);
  assert.ok(first.includes('tA/i1') && first.includes('tA/i2') && first.includes('tB/i1'), 'the first day mixes the lessons: ' + first);
  assert.equal(docs.cards.tA.cards.i1_x1.learnedAt, ago(9), 'learned when he finished the lesson');
  assert.equal(docs.progress.tA.ideas.i1.puzzleRound, 0);
  assert.equal(docs.progress.tA.ideas.i1.puzzleV, 2);
  assert.equal(docs.progress.tA.ideas.i3.puzzleRound, undefined);
  // Once: the next open makes nothing and reads no guide.
  assert.deepEqual(plain(await U.review.mendCards(true)), []);
  assert.equal(reads.guide, 3);
  // Today's box the next day holds that day's share, and a session the daily limit.
  at(new Date(2026, 9, 7, 12, 0));
  assert.equal((await U.review.box()).size, 8);
  // The course's guides become version 2 later: that course's lessons get theirs then.
  docs.topics.tOld.guideV = 2;
  assert.deepEqual(plain(await U.review.mendCards(true)).map((x) => x.tid), ['tOld']);
  // New cards already waiting count towards each day: tomorrow (the 8th) has 8 already, the 9th 2,
  // so these six join the 9th.
  assert.deepEqual([...new Set(Object.values(docs.cards.tOld.cards).map((c) => c.s.due))].sort(), ['2026-10-09']);
});

test('the backfill waits for a guide still to be published: no stamp, and the puzzles come once it arrives', async () => {
  const guide = { v: 2, iid: 'i2', pages: [1, 2].map((k) => ({ kind: 'example', task: 'Task ' + k + '?', answer: String(k * 10) + ' V', why: 'w', input: 'typed' })) };
  const { U, docs, at } = load({
    topics: { tP: { readyMade: { shelf: 'electrical', course: 'p' }, guideV: 3 } },
    guides: { tP: {} },
    progress: { tP: { ideas: { i2: { round: 0, stage: 'done', doneAt: iso(new Date(2026, 9, 5, 10, 0)), readRound: 0, cardsRound: 0, quizRound: 0 } } } },
  });
  at(new Date(2026, 9, 6, 12, 0));
  assert.deepEqual(plain(await U.review.mendCards(true)), []);
  assert.equal(docs.progress.tP.ideas.i2.puzzleRound, undefined, 'not recorded as made');
  docs.guides.tP.i2 = guide;
  assert.deepEqual(plain(await U.review.mendCards(true)).map((x) => x.tid + '/' + x.iid), ['tP/i2']);
  assert.equal(Object.keys(docs.cards.tP.cards).length, 2);
});

test('puzzles of a lesson only read through are never counted; quizzed ones are, and never as slipping', async () => {
  const day = '2026-10-06', ago = (d) => iso(new Date(2026, 9, 6 - d, 10, 0));
  const due = (id, iid, extra = {}) => ({ id, tid: 'tA', iid, type: 'puzzle', spec: { q: id + '?', answer: '5 V', why: 'w', input: 'typed', page: 1 }, learnedAt: ago(20), s: { due: day, stability: 3, difficulty: 5, reps: 1, lapses: 0, last: '2026-10-03' }, hist: [], ...extra });
  const slipped = [{ at: ago(3), grade: 1, ok: false }, { at: ago(2), grade: 1, ok: false }];
  const cards = { i1_x1: due('i1_x1', 'i1', { hist: slipped }), i1_x2: due('i1_x2', 'i1'), i2_x1: due('i2_x1', 'i2') };
  const progress = { tA: { ideas: {
    i1: { round: 0, stage: 'done', doneAt: ago(20), readRound: 0, cardsRound: 0, quizRound: 0, puzzleRound: 0 },
    // Somehow carrying puzzles, but finished this round by reading it through only: left out.
    i2: { round: 0, stage: 'done', doneAt: ago(20), readRound: 0, cardsRound: 0, readThrough: 0 },
  } } };
  const { U, at } = load({ cards: { tA: { cards } }, progress });
  at(new Date(2026, 9, 6, 12, 0));
  assert.equal(await U.review.dueCount(), 2, 'a quizzed lesson\'s puzzles count, though the lesson is a read lesson');
  assert.deepEqual(plain((await U.review.queue({})).map((c) => c.iid).sort()), ['i1', 'i1']);
  assert.equal((await U.review.slipping()).length, 0, 'two Agains on a puzzle never offer Learn it again');
  const o = await U.review.outlook();
  assert.equal(o.minutes, 1, '40 s a puzzle');
});

// ---------- the switch (U.flags.puzzleBox, 00-core.js; Dan, 25 Oct: hide the box for now) ----------

test('the puzzle box switch is off by default, and on only when this device says "1" or something set it first', () => {
  const core = src('00-core.js');
  function flagWith(storage, preset) {
    const ctx = vm.createContext({ console });
    if (storage !== undefined) ctx.localStorage = storage;
    vm.runInContext('var window = globalThis;' + (preset !== undefined ? ' window.U = { flags: { puzzleBox: ' + preset + ' } };' : ''), ctx);
    vm.runInContext('"use strict";\n' + core, ctx);
    return ctx.U.flags.puzzleBox;
  }
  const store = (v) => ({ getItem: (k) => (k === 'mu.puzzleBox' ? v : null) });
  assert.equal(flagWith(undefined), false, 'no browser storage (node): off');
  assert.equal(flagWith(store(null)), false, 'nothing saved on the device: off');
  assert.equal(flagWith(store('0')), false);
  assert.equal(flagWith(store('true')), false, 'only "1" turns it on');
  assert.equal(flagWith(store('1')), true, '"1": on (the tests that test the box)');
  assert.equal(flagWith({ getItem() { throw new Error('blocked'); } }), false, 'storage that throws: off');
  assert.equal(flagWith(store(null), true), true, 'set before the app ran: kept');
});

// A ready-made course mid-way: a puzzle and a written card already in the box (one answered), a
// lesson quizzed through whose puzzles were never made (the backfill's work), and one whose puzzles
// came from an older guide version (made again from the newer one).
function hiddenSeed() {
  const ago = (d) => iso(new Date(2026, 9, 6 - d, 10, 0));
  const guideOf = (iid) => ({ v: 2, iid, pages: [1, 2, 3].map((k) => ({ kind: 'example', task: iid + ' task ' + k + '?', answer: String(k * 10) + ' V', why: 'w', input: 'typed' })) });
  return {
    topics: { tA: { readyMade: { shelf: 'electrical', course: 'a' }, guideV: 2 } },
    guides: { tA: { i1: GUIDE, i2: guideOf('i2'), i3: guideOf('i3') } },
    lessons: { tA: { i1: { status: 'ready', lesson: LESSON } } },
    progress: { tA: { updatedAt: ago(1), lastIdea: 'i3', ideas: {
      i1: { round: 0, stage: 'done', doneAt: ago(9), readRound: 0, cardsRound: 0, quizRound: 0, puzzleRound: 0, puzzleV: 2 },
      i2: { round: 0, stage: 'done', doneAt: ago(5), readRound: 0, cardsRound: 0, quizRound: 0 },
      i3: { round: 0, stage: 'done', doneAt: ago(2), readRound: 0, cardsRound: 0, quizRound: 0, puzzleRound: 0, puzzleV: 1 },
    } } },
    cards: { tA: { cards: {
      i1_x1: { id: 'i1_x1', tid: 'tA', iid: 'i1', type: 'puzzle', spec: { q: GUIDE.pages[1].task, answer: '24 m²', why: '6 × 4 = 24.', input: 'typed', page: 1, name: 'Typed' },
        createdAt: ago(9), learnedAt: ago(9), s: { due: '2026-10-06', stability: 3, difficulty: 5, reps: 1, lapses: 0, last: '2026-10-03' }, hist: [{ at: ago(3), grade: 3, ok: true }] },
      i1_w_b1: { id: 'i1_w_b1', tid: 'tA', iid: 'i1', type: 'written', spec: { qid: 'b1', q: LESSON.written.b1.q, points: LESSON.written.b1.points, model: LESSON.written.b1.model, need: 2 },
        createdAt: ago(9), learnedAt: ago(9), s: { due: '2026-10-08', stability: 2, difficulty: 5, reps: 0, lapses: 0, last: null }, hist: [] },
    } } },
  };
}

test('with the box hidden: finishing a lesson makes no puzzles, the backfill makes none, the badge reads nothing, and nothing saved changes', async () => {
  const { U, docs, reads, at } = load(hiddenSeed(), { box: false });
  at(new Date(2026, 9, 6, 12, 0));
  const before = clone(docs);
  let cardReads = 0;
  const all = U.store.cards.all;
  U.store.cards.all = () => { cardReads++; return all(); };
  // Finishing i2 by quizzing through it (the lesson screen's call): none made, nothing recorded.
  assert.equal(await U.review.puzzlesFor('tA', 'i2', { guide: hiddenSeed().guides.tA.i2, lesson: null, idea: {}, round: 0 }), 0);
  // The backfill, asked directly and as part of mendCards (boot and Today): nothing.
  assert.deepEqual(plain(await U.review.mendPuzzles(true)), []);
  assert.deepEqual(plain(await U.review.mendCards(true)), []);
  assert.equal(reads.guide, 0, 'no guide is read');
  assert.equal(reads.lesson, 0, 'no lesson is read for its written questions');
  // The badge counts nothing and reads no cards.
  cardReads = 0;
  assert.equal(await U.review.refreshBadge(), 0);
  assert.equal(cardReads, 0, 'refreshBadge reads no cards while the box is hidden');
  // Every saved card (its schedule and history), and every progress field, exactly as it was.
  assert.deepEqual(docs.cards, before.cards);
  assert.deepEqual(docs.progress, before.progress);
  assert.equal(docs.progress.tA.ideas.i2.puzzleRound, undefined, 'i2 still waits for its puzzles');
  assert.equal(docs.progress.tA.ideas.i3.puzzleV, 1, 'i3 still says its puzzles came from version 1');
});

test('switched back on, the box is as it was and the backfill makes what was held back', async () => {
  const { U, docs, reads, at } = load(hiddenSeed(), { box: false });
  at(new Date(2026, 9, 6, 12, 0));
  const before = clone(docs);
  assert.deepEqual(plain(await U.review.mendCards(true)), []);
  U.flags.puzzleBox = true;
  // What was in the box is in it again: the answered puzzle due today, the written card later.
  assert.deepEqual(plain(await U.review.box()), { size: 1, courses: [{ tid: 'tA', n: 1, ideas: ['i1'] }] });
  const made = plain(await U.review.mendCards(true)).map((x) => x.tid + '/' + x.iid).sort();
  assert.deepEqual(made, ['tA/i2', 'tA/i3'], 'the lesson whose puzzles were held back, and the one from an older guide');
  assert.equal(reads.guide, 2);
  assert.deepEqual([docs.progress.tA.ideas.i2.puzzleRound, docs.progress.tA.ideas.i2.puzzleV], [0, 2]);
  assert.deepEqual([docs.progress.tA.ideas.i3.puzzleRound, docs.progress.tA.ideas.i3.puzzleV], [0, 2]);
  // The cards saved before are untouched by it: same schedule, same history.
  assert.deepEqual(docs.cards.tA.cards.i1_x1, before.cards.tA.cards.i1_x1);
  assert.deepEqual(docs.cards.tA.cards.i1_w_b1, before.cards.tA.cards.i1_w_b1);
  assert.deepEqual(docs.progress.tA.ideas.i1, before.progress.tA.ideas.i1);
  assert.equal(Object.keys(docs.cards.tA.cards).filter((id) => /^i[23]_x/.test(id)).length, 6, 'three puzzles each for i2 and i3');
});
