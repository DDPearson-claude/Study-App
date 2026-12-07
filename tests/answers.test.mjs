// Unit tests for the answer log's pure part (app/src/js/58-answers.js; Dan, 7 Dec: "which questions I
// get wrong from which categories and how often ... a weaknesses chart"): records are cleaned and
// flattened in time order; an area's score is right first time over its last 20 answers, with its
// band in words; areas sort weakest first; generator answers in a course's own set count towards the
// lesson they practise; the time filters, the period before, the series, the most-missed questions
// and the near misses are worked out from the records alone. The screen is checked in
// tests/e2e/strengths.spec.mjs.
// Run: node --test tests/answers.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
function load(files) {
  const ctx = { console, setTimeout, clearTimeout, Promise, Date, Math, JSON };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(readFileSync(join(root, 'app', 'src', 'js', f), 'utf8'), ctx, { filename: f });
  return ctx.U;
}
const U = load(['00-core.js', '58-answers.js']);
const A = U.answers;
// Values made in the vm's realm compare by their JSON.
const same = (a, b, msg) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b, msg);
const NOW = new Date(2026, 11, 7, 15, 0, 0).getTime();   // Mon 7 Dec 2026, 3 pm
const ago = (days, hours = 0) => new Date(NOW - days * 86400000 - hours * 3600000).toISOString();
const ME = { id: 'ready-for-me180-n176m', title: 'Ready for ME180', readyMade: { shelf: 'supplied', course: 'me180-prep' }, drillSet: 'me180',
  ideas: [{ id: 'i1', title: 'Algebra' }, { id: 'i2', title: 'Trigonometry' }, { id: 'i3', title: 'Statistics' }] };
const SETS = [
  { id: 'me180', title: 'Ready for ME180', groups: [{ id: 'm1', title: '1 Algebra', skills: [{ id: 'eq-quad', name: 'Quadratic equations' }] }, { id: 'm2', title: '2 Trigonometry', skills: [{ id: 'trig-rad', name: 'Radians' }] }, { id: 'm3', title: '3 Statistics', skills: [{ id: 'me-median', name: 'The median' }] }] },
  { id: 'all', title: 'All topics', groups: [{ id: 'frac', title: 'Fractions', skills: [{ id: 'frac-add', name: 'Adding fractions' }] }] },
];
const ctx = (o = {}) => Object.assign({ topics: [ME], sets: SETS, now: NOW, range: 'all', course: 'all' }, o);
let n = 0;
const rec = (o) => Object.assign({ key: 'k' + String(++n).padStart(4, '0'), at: ago(1), src: 'lesson', tid: ME.id, iid: 'i1', qid: 'a-p1', first: true, ok: true, tries: 1 }, o);
const many = (k, o) => Array.from({ length: k }, (_, i) => rec(Object.assign({ at: ago(2, k - i) }, typeof o === 'function' ? o(i) : o)));

test('clean keeps only known fields, safe ids and short text', () => {
  const c = A.clean({ at: '2026-12-07T10:00:00.000Z', src: 'gen', set: 'me180', grp: 'm1', skill: 'eq-quad', lv: 7, q: 'x'.repeat(300), first: 1, ok: 'yes', tries: 500,
    tid: '../bad', near: { lowest: 2, nonsense: 4 }, shown: 'no', extra: { x: 1 } });
  assert.equal(c.src, 'gen');
  assert.equal(c.lv, 3);
  assert.equal(c.tries, 99);
  assert.equal(c.first, false, 'first must be true itself');
  assert.equal(c.ok, null, 'ok is true, false or null');
  assert.equal(c.tid, undefined, 'an unsafe id is dropped');
  assert.ok(c.q.length <= 120);
  same(c.near, { lowest: 2 });
  assert.equal(c.extra, undefined);
  assert.equal(c.shown, undefined);
  assert.equal(A.clean({ src: 'weird' }).src, 'other');
});

test('records flattens day docs in time order, with their keys', () => {
  const docs = [
    { __id: '2026-12-06', items: { kb: { at: ago(1, 1), src: 'gen', first: true, ok: true, tries: 1 }, ka: { at: ago(1, 3), src: 'gen', first: false, ok: true, tries: 2 } } },
    { __id: '2026-12-07', items: { kc: { at: ago(0, 1), src: 'lesson', first: true, ok: true, tries: 1 }, bad: 'not an object' } },
  ];
  const r = A.records(docs);
  same(r.map((x) => x.key), ['ka', 'kb', 'kc']);
});

test('an area scores right first time over its last 20 answers, with its band in words', () => {
  // 30 answers: the first 10 all missed, the last 20 with 17 right first time -> 85%, Strong.
  const list = many(30, (i) => (i < 10 ? { first: false, ok: false } : { first: i % 7 !== 0 }));
  const m = A.model(list, ctx());
  assert.equal(m.areas.length, 1);
  const a = m.areas[0];
  assert.equal(a.n, 30);
  assert.equal(a.recent.length, 20);
  assert.equal(a.firstRecent, list.slice(-20).filter((r) => r.first).length);
  assert.equal(a.rate, a.firstRecent / 20);
  assert.equal(a.band, a.rate >= 0.8 ? 'strong' : a.rate >= 0.6 ? 'there' : 'work');
  assert.equal(a.title, 'Algebra');
  assert.equal(a.num, 1);
  // Overall figures count every answer in the time shown.
  assert.equal(m.total, 30);
  assert.equal(m.first, list.filter((r) => r.first).length);
});

test('fewer than 5 answers is too few to tell; bands and order go weakest first', () => {
  const list = [
    ...many(10, (i) => ({ iid: 'i1', first: i < 9 })),            // 90%: strong
    ...many(10, (i) => ({ iid: 'i2', first: i < 4 })),            // 40%: needs work
    ...many(10, (i) => ({ iid: 'i3', first: i < 7 })),            // 70%: getting there
    ...many(3, () => ({ src: 'gen', tid: undefined, iid: undefined, set: 'all', grp: 'frac', skill: 'frac-add', first: false })),   // 3: too few
  ];
  const m = A.model(list, ctx());
  same(m.areas.map((a) => [a.title, a.band]), [['Trigonometry', 'work'], ['Statistics', 'there'], ['Algebra', 'strong'], ['Fractions', 'few']]);
  assert.equal(m.areas[3].rate, null);
  assert.equal(m.next.title, 'Trigonometry', 'practise next: the weakest area with enough answers');
  same(m.work.map((a) => a.title), ['Trigonometry']);
  same(m.strong.map((a) => a.title), ['Algebra']);
});

test('generator answers in a course\'s own set count towards the lesson they practise', () => {
  const list = [
    rec({ src: 'gen', tid: undefined, iid: undefined, qid: undefined, set: 'me180', grp: 'm2', skill: 'trig-rad', first: false, q: 'Turn 30° into radians' }),
    rec({ src: 'lesson', iid: 'i2', qid: 'a-p3', q: 'The arc length' }),
    rec({ src: 'gen', tid: undefined, iid: undefined, qid: undefined, set: 'all', grp: 'frac', skill: 'frac-add', first: true }),
  ];
  const m = A.model(list, ctx());
  const trig = m.areas.find((a) => a.title === 'Trigonometry');
  assert.ok(trig, 'one area for lesson 2');
  assert.equal(trig.n, 2);
  assert.equal(trig.course, 'c|' + ME.id);
  assert.equal(trig.set, 'me180');
  const sk = trig.subs.find((s) => s.kind === 'skill');
  assert.equal(sk.title, 'Radians');
  assert.equal(sk.wrong, 1);
  assert.equal(sk.example, 'Turn 30° into radians');
  const frac = m.areas.find((a) => a.title === 'Fractions');
  assert.equal(frac.course, 'g|all');
  assert.equal(frac.courseTitle, 'Problem generator');
  same(m.courses.map((c) => c.id).sort(), ['c|' + ME.id, 'g|all'].sort());
  // Without the course (deleted), the set's topics are areas of their own.
  const m2 = A.model(list, ctx({ topics: [] }));
  assert.ok(m2.areas.some((a) => a.key === 'g|me180|m2' && a.title === 'Trigonometry'));
});

test('the course filter and the time filters scope everything', () => {
  const list = [
    ...many(6, () => ({ at: ago(2) })),
    ...many(4, () => ({ at: ago(10), first: false })),
    ...many(5, () => ({ at: ago(40), iid: 'i3' })),
    rec({ src: 'gen', tid: undefined, iid: undefined, set: 'all', grp: 'frac', skill: 'frac-add', at: ago(1) }),
  ];
  assert.equal(A.model(list, ctx()).total, 16);
  const week = A.model(list, ctx({ range: '7' }));
  assert.equal(week.total, 7);
  assert.equal(week.series.length, 7);
  assert.equal(week.series.reduce((s, b) => s + b.n, 0), 7);
  assert.equal(week.prev.total, 4, 'the 7 days before');
  assert.equal(week.prev.rate, 0);
  const month = A.model(list, ctx({ range: '30' }));
  assert.equal(month.total, 11);
  assert.equal(month.series.length, 30);
  const mine = A.model(list, ctx({ course: 'c|' + ME.id }));
  assert.equal(mine.total, 15);
  assert.ok(mine.areas.every((a) => a.course === 'c|' + ME.id));
  const gen = A.model(list, ctx({ course: 'g|all' }));
  assert.equal(gen.total, 1);
});

test('all time goes week by week, Monday to Sunday; the last 7 days are said beside it', () => {
  const list = [rec({ at: ago(0, 2) }), rec({ at: ago(8), first: false }), rec({ at: ago(20) })];
  const m = A.model(list, ctx());
  assert.ok(m.series.every((b) => b.unit === 'week'));
  assert.equal(m.series.reduce((s, b) => s + b.n, 0), 3);
  for (const b of m.series) assert.equal(new Date(b.start - 4 * 3600000).getDay(), 1, 'weeks start on a Monday');
  same(m.week, { total: 1, rate: 1 });
});

test('the questions missed most, getting better, near misses and slips', () => {
  const list = [
    ...many(4, (i) => ({ qid: 'a-p1', q: 'Pressure at the bottom', first: i === 3 })),        // missed 3 of 4
    ...many(3, (i) => ({ qid: 'a-p2', q: 'The net thrust', first: i !== 0, slip: i === 0 })),   // missed 1 of 3
    ...many(2, () => ({ qid: 'a-p3', q: 'Speed at the exit' })),
    rec({ src: 'gen', tid: undefined, iid: undefined, set: 'all', grp: 'frac', skill: 'frac-add', near: { lowest: 2 } }),
    rec({ src: 'gen', tid: undefined, iid: undefined, set: 'all', grp: 'frac', skill: 'frac-add', near: { lowest: 1, form: 1 } }),
  ];
  const m = A.model(list, ctx());
  same(m.missed.map((s) => [s.title, s.wrong, s.n]), [['Pressure at the bottom', 3, 4], ['The net thrust', 1, 3]]);
  same(m.near.map((x) => [x.kind, x.n]), [['lowest', 3], ['form', 1]]);
  assert.equal(m.slips, 1);
  // Getting better: 10 answers, the first half all missed, the second all right.
  const up = A.model(many(10, (i) => ({ first: i >= 5 })), ctx());
  assert.equal(up.areas[0].change.points, 100);
  assert.equal(up.better.length, 1);
});

test('right in the end and a question left unfinished', () => {
  const list = [rec({ first: false, ok: true, tries: 2 }), rec({ first: false, ok: null, tries: 1 }), rec({ first: false, ok: false, shown: true, tries: 2 }), rec({})];
  const m = A.model(list, ctx());
  assert.equal(m.okRate, 0.5);
  assert.equal(m.rate, 0.25);
  assert.equal(m.areas[0].missed, 2, 'unfinished and shown both count as missed');
});

test('each record goes in a doc for its study day and its six hours, from 4 am', () => {
  const at = (d, h, m = 0) => new Date(2026, 11, d, h, m);
  assert.equal(A.docId(at(7, 4)), '2026-12-07-0');
  assert.equal(A.docId(at(7, 9, 59)), '2026-12-07-0');
  assert.equal(A.docId(at(7, 10)), '2026-12-07-1');
  assert.equal(A.docId(at(7, 21)), '2026-12-07-2');
  assert.equal(A.docId(at(7, 22)), '2026-12-07-3');
  assert.equal(A.docId(at(8, 3, 59)), '2026-12-07-3', 'before 4 am is still the day before');
});
