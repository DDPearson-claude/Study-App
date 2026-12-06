// Unit tests for the offline copy (05-offline.js, the file side; 78-offline.js, the live side).
// The file side runs in a VM page with a snapshot element and no claude.ai viewer: its db answers
// from the snapshot with the platform's contract, keeps changes, and lists them (with the copy's
// own version of each) for "Save my progress". The live side's merge decides what each changed
// document becomes in the db, and the page it writes carries any document text safely.
// Run: node --test tests/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const plain = (o) => JSON.parse(JSON.stringify(o));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UID = 'u_dan0000000000000000000000';

// A page opened from an offline copy's file: window has no claude, the document has the snapshot.
function filePage(pack, { idb = false } = {}) {
  const events = [];
  const el = { textContent: JSON.stringify(pack) };
  const ctx = vm.createContext({ console, setTimeout, clearTimeout, JSON, Math, Promise, Date, Map, Set, Object });
  vm.runInContext('var window = globalThis;', ctx);
  ctx.document = { getElementById: (id) => (id === 'mu-offline' ? el : null) };
  if (!idb) ctx.indexedDB = undefined;
  ctx.U = { emit: (e) => events.push(e) };
  vm.runInContext(read('app/src/js/05-offline.js'), ctx, { filename: '05-offline.js' });
  return { ctx, el, events, use: (n) => vm.runInContext(`window.claude.use(${JSON.stringify(n)})`, ctx) };
}
function livePage() {
  const ctx = vm.createContext({ console, setTimeout, clearTimeout, JSON, Math, Promise, Date });
  vm.runInContext('var window = globalThis;', ctx);
  ctx.U = { on: () => {}, rt: {}, offline: null };
  vm.runInContext(read('app/src/js/78-offline.js'), ctx, { filename: '78-offline.js' });
  return ctx.U.offlineCopy;
}

const P = 'data/users/' + UID + '/profile/progress/motors-ab12c';
const C = 'data/users/' + UID + '/profile/cards/motors-ab12c';
const PACK = {
  app: 'My University', kind: 'offline', v: 1, copy: 'c1', madeAt: '2026-12-06T09:00:00.000Z', build: 't', uid: UID,
  docs: {
    'topics/motors-ab12c': { id: 'motors-ab12c', title: 'Motors', status: 'ready', ideas: [{ id: 'i1' }, { id: 'i2' }] },
    'topics/motors-ab12c/lessons/i1': { iid: 'i1', status: 'ready', title: 'The rotating field' },
    'topics/motors-ab12c/lessons/i2': { iid: 'i2', status: 'ready', title: 'Slip' },
    'shelves/electrical': { v: 1, title: 'Electrical engineering' },
    [P]: { updatedAt: '2026-12-05T10:00:00.000Z', ideas: { i1: { stage: 'done', round: 0 } } },
  },
};

test('the file side stands in for the runtime: the snapshot answers, Claude does not', async () => {
  const pg = filePage(PACK);
  assert.equal(pg.el.textContent, '', 'the snapshot text is let go once read');
  const db = await pg.use('db');
  const user = await pg.use('user');
  assert.equal(await pg.use('sample'), null);
  assert.equal(await pg.use('mcp'), null);
  assert.equal(await user.id(), UID, 'the private subtree is found under the same id');
  const t = await db.doc('topics/motors-ab12c').get();
  assert.equal(t.exists, true);
  assert.equal(t.data().title, 'Motors');
  assert.ok(Object.isFrozen(t.data()), 'documents are frozen on delivery, as on the platform');
  const q = await db.collection('topics/motors-ab12c/lessons').get();
  assert.deepEqual(plain(q.docs.map((d) => d.id)), ['i1', 'i2']);
  const missing = await db.doc('topics/motors-ab12c/lessons/i9').get();
  assert.equal(missing.exists, false);
  assert.throws(() => db.doc('topics'), (e) => e.name === 'TypeError', 'odd paths are collections');
  await assert.rejects(db.doc('topics/nope').update({ a: 1 }), (e) => e.code === 'invalid_argument');
  assert.deepEqual(pg.events, ['offline-unsaved'], 'with no device storage it says, once, that changes are not kept');
  assert.equal(pg.ctx.U.offline.persistent(), false);
});

test('changes are listed with the copy\'s own version, for Save my progress', async () => {
  const pg = filePage(PACK);
  const db = await pg.use('db');
  const seen = [];
  const off = db.doc(P).onSnapshot((s) => seen.push(plain(s.data())));
  await db.doc(P).update({ updatedAt: '2026-12-07T10:00:00.000Z', ideas: { i2: { stage: 'done', round: 0 } } });
  await db.doc(C).set({ cards: { i2_x1: { id: 'i2_x1', s: { last: '2026-12-07' } } } });
  await sleep(10);
  off();
  assert.equal(seen.length, 2, 'a watcher hears the change');
  assert.deepEqual(Object.keys(seen[1].ideas).sort(), ['i1', 'i2'], 'update merges into the document');
  const prog = pg.ctx.U.offline.progress();
  assert.equal(prog.kind, 'offline-progress');
  assert.equal(prog.uid, UID);
  assert.deepEqual(Object.keys(prog.docs).sort(), [C, P].sort());
  assert.equal(prog.docs[C].base, null, 'a document new in the copy has no base');
  assert.deepEqual(plain(prog.docs[P].base), PACK.docs[P], 'the base is the document as the copy was made');
  assert.equal(pg.ctx.U.offline.changes(), 2);
});

test('merge: the side that changed wins; both changed merges key by key', () => {
  const O = livePage();
  const base = { a: 1, b: { x: 1, y: 1 }, c: 1 };
  assert.deepEqual(plain(O.merge3(base, base, { a: 2, b: { x: 1, y: 1 }, c: 1 }, false)), { a: 2, b: { x: 1, y: 1 }, c: 1 });
  assert.deepEqual(plain(O.merge3(base, { a: 1, b: { x: 1, y: 1 }, c: 5 }, base, true)), { a: 1, b: { x: 1, y: 1 }, c: 5 }, 'a copy that left it alone gives way');
  assert.deepEqual(plain(O.merge3(base, { a: 1, b: { x: 3, y: 1 }, c: 1 }, { a: 1, b: { x: 1, y: 4 }, c: 1 }, true)), { a: 1, b: { x: 3, y: 4 }, c: 1 }, 'different keys changed: both kept');
  assert.equal(O.merge3(1, 2, 3, true), 3);
  assert.equal(O.merge3(1, 2, 3, false), 2);
  assert.deepEqual(plain(O.merge3(undefined, { p: 1 }, { q: 2 }, true)), { p: 1, q: 2 }, 'made on both sides: merged');
  assert.ok(O.same({ a: 1, b: 2 }, { b: 2, a: 1 }), 'key order does not matter');
});

test('merge: a review card changed on both sides keeps the one reviewed last, whole', () => {
  const O = livePage();
  const card = (last, reps) => ({ id: 'i1_x1', s: { due: '2026-12-20', stability: reps, reps, last }, hist: [{ at: last + 'T08:00:00.000Z', grade: 3 }] });
  const base = { cards: { i1_x1: card('2026-12-01', 1), i1_x2: card('2026-12-01', 1) } };
  const live = { cards: { i1_x1: card('2026-12-03', 2), i1_x2: card('2026-12-01', 1), i3_x1: card('2026-12-04', 1) } };
  const off = { cards: { i1_x1: card('2026-12-08', 2), i1_x2: card('2026-12-09', 2), i2_x1: card('2026-12-09', 1) } };
  const out = plain(O.mergeCards(base, live, off));
  assert.deepEqual(out.cards.i1_x1, card('2026-12-08', 2), 'reviewed later offline');
  assert.deepEqual(out.cards.i1_x2, card('2026-12-09', 2), 'changed only offline');
  assert.ok(out.cards.i2_x1 && out.cards.i3_x1, 'new cards from both sides');
});

test('plan: what each changed document becomes in the db', () => {
  const O = livePage();
  const b = { updatedAt: '2026-12-05T10:00:00.000Z', ideas: { i1: { stage: 'done' } } };
  const o = { updatedAt: '2026-12-07T10:00:00.000Z', ideas: { i1: { stage: 'done' }, i2: { stage: 'done' } } };
  assert.equal(O.plan(P, { base: b, data: o }, b).action, 'set', 'unchanged here: the copy\'s version lands');
  assert.deepEqual(plain(O.plan(P, { base: b, data: o }, b).data), o);
  assert.equal(O.plan(P, { base: b, data: o }, o).action, 'keep', 'already here');
  assert.equal(O.plan(P, { base: b, data: o }, null).action, 'skip', 'deleted here since (a course removed): stays deleted');
  assert.equal(O.plan(P, { base: null, data: o }, null).action, 'set', 'new in the copy: created');
  assert.equal(O.plan(P, { base: b, data: null }, b).action, 'delete');
  assert.equal(O.plan(P, { base: b, data: null }, { ...b, x: 1 }).action, 'skip', 'deleted in the copy but changed here: kept');
  const live = { updatedAt: '2026-12-06T12:00:00.000Z', ideas: { i1: { stage: 'done' }, i3: { stage: 'play' } } };
  const both = O.plan(P, { base: b, data: o }, live);
  assert.equal(both.action, 'set');
  assert.equal(both.both, true);
  assert.deepEqual(Object.keys(both.data.ideas).sort(), ['i1', 'i2', 'i3'], 'study on both sides is all kept');
  assert.equal(both.data.updatedAt, o.updatedAt, 'the later write wins a clash');
});

test('the saved page carries any document text safely inside its script', () => {
  const O = livePage();
  const pack = { kind: 'offline', uid: UID, docs: { 'topics/x': { body: '</script><script>alert(1)</script> <!-- a < b' }, 'shelves/s': { title: 'S' } } };
  const html = O.parts(pack, { head: '<title>My University</title>', body: '<div id="app"></div>', css: 'body{}', js: 'var U={};' }).join('');
  const m = html.match(/<script type="application\/json" id="mu-offline">([\s\S]*?)<\/script>/);
  assert.ok(m, 'one data element');
  assert.ok(!/<\/script|<!--/i.test(m[1]), 'nothing inside it can end the element early');
  const back = JSON.parse(m[1]);
  assert.deepEqual(back.docs, pack.docs);
  assert.equal(back.uid, UID);
  assert.ok(html.indexOf('id="mu-offline"') < html.indexOf('<script id="mu-js">'), 'the data comes before the app\'s script');
  assert.match(html, /^<!doctype html>/);
  assert.match(html, /<meta name="viewport"/);
});

test('the file side reads a page the live side wrote, end to end', async () => {
  const O = livePage();
  const html = O.parts(PACK, { head: '', body: '', css: '', js: '' }).join('');
  const json = html.match(/id="mu-offline">([\s\S]*?)<\/script>/)[1];
  const pg = filePage(JSON.parse(json));
  const db = await pg.use('db');
  const s = await db.doc('shelves/electrical').get();
  assert.equal(s.data().title, 'Electrical engineering');
  await db.doc(P).update({ updatedAt: '2026-12-07T10:00:00.000Z', ideas: { i2: { stage: 'done' } } });
  const prog = pg.ctx.U.offline.progress();
  const plan = O.plan(P, prog.docs[P], PACK.docs[P]);
  assert.equal(plan.action, 'set');
  assert.deepEqual(Object.keys(plan.data.ideas).sort(), ['i1', 'i2']);
});
