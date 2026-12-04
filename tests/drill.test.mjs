// Unit tests for the problem generator's pure part (app/src/js/56-drill.js): every skill at every
// level makes a readable problem whose own answer the checker marks right, the answers of the
// skills with a plain rule are worked out again here from the givens, and typed answers are read
// the way the screen promises. The screen is checked in tests/e2e/generator.spec.mjs.
// Run: node --test tests/drill.test.mjs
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
const U = load(['00-core.js', '41-cards.js', '56-drill.js']);
const D = U.drill;
const skills = D.groups.flatMap((g) => g.skills);
const SEEDS = 150;
const each = (fn) => { for (const s of skills) for (let L = 1; L <= 3; L++) for (let seed = 1; seed <= SEEDS; seed++) fn(s, L, D.make(s.id, L, D.rng(seed * 7919 + L * 31)), seed); };
const typed = (p) => (p.kind === 'fraction' ? p.answer.replace('−', '-') : p.key);

test('the menu: eight groups, every skill named once, with a rule or formula to show', () => {
  assert.equal(D.groups.length, 8);
  assert.ok(skills.length >= 40, 'about forty skills in the first batch');
  assert.equal(new Set(skills.map((s) => s.id)).size, skills.length);
  assert.equal(new Set(skills.map((s) => s.name)).size, skills.length);
  for (const s of skills) {
    assert.ok(s.hint && /^(Formula|Rule)$/.test(s.hint.label) && s.hint.text.length > 4, s.id);
    assert.deepEqual(JSON.parse(JSON.stringify(D.skill(s.id))), JSON.parse(JSON.stringify(s)));
    assert.ok(s.keys.every((k) => k === '−' || k === '/'), s.id);
  }
  assert.equal(D.skill('nope'), null);
  assert.equal(D.make('nope', 1), null);
  assert.deepEqual(Array.from(D.LEVELS), ['Easy', 'Medium', 'Hard']);
});

test('every skill, every level: a question, working, and an answer its own checker marks right', () => {
  let n = 0;
  each((s, L, p, seed) => {
    const at = `${s.id} L${L} seed ${seed}: ${p.q}`;
    n++;
    assert.equal(p.skill, s.id); assert.equal(p.level, L);
    assert.ok(p.q.length > 8 && /[.?]$/.test(p.q), at);
    assert.ok(p.steps.length >= 1 && p.steps.every((x) => typeof x === 'string' && /\.$/.test(x)), at + ' steps');
    assert.doesNotMatch([p.q, p.answer, ...p.steps].join(' | '), /NaN|undefined|Infinity|null|\[object|\.\./, at);
    assert.equal(D.grade(typed(p), p).state, 'right', at + ' typed ' + typed(p));
    assert.equal(D.grade('', p).state, 'empty', at);
    if (p.kind === 'number') {
      assert.ok(Number.isFinite(p.value), at);
      assert.ok(Math.abs(p.value) < 1e7, at + ' a figure he can type');
      // A rounded answer says how far to round; an exact one never asks.
      const says = / Give your answer to /.test(p.q);
      if (says) assert.ok(p.dp >= 0 && p.dp <= 3, at);
      // The plain number without its unit is right too, and a clearly different one is wrong.
      assert.equal(D.grade(String(p.key).split(' ')[0], p).state, 'right', at + ' bare');
      const off = Math.abs(p.value) * 1.5 + 2;
      assert.equal(D.grade(String(off), p).state, 'wrong', at + ' off ' + off);
      // The last line of the working ends on the answer.
      assert.ok(p.steps.join(' ').includes(p.answer.split(' ')[0]) || /^(eq-simul|pow-laws)$/.test(s.id), at + ' working reaches ' + p.answer);
    } else {
      assert.ok(Number.isInteger(p.frac.n) && Number.isInteger(p.frac.d) && p.frac.d > 0, at);
      assert.equal(D.grade(p.frac.n * 3 + '/' + p.frac.d * 3, p).state, 'lowest', at);
      assert.equal(D.grade(p.frac.n + 1 + '/' + p.frac.d, p).state, 'wrong', at);
      assert.equal(D.grade('0.5', p).state, 'decimal', at);
    }
  });
  assert.equal(n, skills.length * 3 * SEEDS);
});

test('levels differ, and a skill does not repeat itself', () => {
  for (const s of skills) for (let L = 1; L <= 3; L++) {
    const seen = new Set();
    for (let seed = 1; seed <= 60; seed++) seen.add(D.make(s.id, L, D.rng(seed * 104729)).q);
    assert.ok(seen.size >= 10, `${s.id} L${L}: only ${seen.size} different problems in 60`);
  }
});

// The answers worked out again from the givens, by this file's own sums.
const near = (p, want, at) => assert.ok(Math.abs(p.value - want) <= 0.5 * Math.pow(10, -p.dp) + 1e-7, `${at}: ${p.value} against ${want}`);
const fracIs = (p, n, d, at) => assert.ok(p.frac.n * d === n * p.frac.d, `${at}: ${p.answer} against ${n}/${d}`);
const R3 = Math.sqrt(3), TAU = 2 * Math.PI;
const again = {
  'frac-simplify': (p, g, at) => fracIs(p, g.n, g.d, at),
  'frac-add': (p, g, at) => fracIs(p, g.a.n * g.b.d + g.b.n * g.a.d, g.a.d * g.b.d, at),
  'frac-sub': (p, g, at) => fracIs(p, g.a.n * g.b.d - g.b.n * g.a.d, g.a.d * g.b.d, at),
  'frac-mul': (p, g, at) => fracIs(p, g.a.n * g.b.n, g.a.d * g.b.d, at),
  'frac-div': (p, g, at) => fracIs(p, g.a.n * g.b.d, g.a.d * g.b.n, at),
  'frac-of': (p, g, at) => near(p, g.f.n / g.f.d * g.amount, at),
  'frac-dec': (p, g, at) => near(p, g.n / g.d, at),
  'neg-add': (p, g, at) => near(p, g.terms.reduce((a, b) => a + b, 0), at),
  'neg-sub': (p, g, at) => near(p, g.terms.slice(1).reduce((a, b) => a - b, g.terms[0]), at),
  'neg-mul': (p, g, at) => near(p, g.list.reduce((a, b) => a * b, 1), at),
  'neg-div': (p, g, at) => near(p, g.a / g.b, at),
  'neg-order': (p, g, at) => near(p, p.v === 'L1' ? g.a + g.b * g.c : p.v === 'L2' ? (g.a - g.d) * g.c : g.a * g.a - g.b * g.c, at),
  'pct-of': (p, g, at) => near(p, g.p / 100 * g.amount, at),
  'pct-change': (p, g, at) => near(p, p.v === 'one' ? g.amount * (1 + (g.up ? 1 : -1) * g.p / 100) : g.amount * (1 + (g.up ? 1 : -1) * g.p / 100) * (1 + (g.up ? -1 : 1) * g.p2 / 100), at),
  'pct-what': (p, g, at) => near(p, g.part / g.whole * 100, at),
  'pct-reverse': (p, g, at) => near(p, g.now / (1 + (g.up ? 1 : -1) * g.p / 100), at),
  'pow-eval': (p, g, at) => near(p, Math.pow(g.base, g.e), at),
  'pow-roots': (p, g, at) => near(p, p.v === 'sq' ? Math.sqrt(g.x) : p.v === 'cube' ? Math.cbrt(g.x) : Math.pow(g.x, g.m / g.n), at),
  'pow-laws': (p, g, at) => near(p, { mul: g.a + g.b, div: g.a - g.b, pow: g.a * g.c, muldiv: g.a + g.b - g.c, powdiv: g.a * g.c - g.b }[p.v], at),
  'pow-sci': (p, g, at) => near(p, p.v === 'mul' ? g.p * g.q * Math.pow(10, g.m + g.k) : p.v === 'div' ? g.p / g.q * Math.pow(10, g.m - g.k) : g.a * Math.pow(10, g.n), at),
  'pow-prefix': (p, g, at) => { const e = { M: 6, k: 3, '': 0, m: -3, 'µ': -6, n: -9, p: -12 }; near(p, g.x * Math.pow(10, e[g.from] - e[g.to]), at); },
  'eq-simul': (p, g, at) => near(p, (g.c1 * g.b2 - g.c2 * g.b1) / (g.a1 * g.b2 - g.a2 * g.b1), at),
  'eq-quad': (p, g, at) => {
    const r = Math.sqrt(g.b * g.b - 4 * g.a * g.c), hi = (-g.b + r) / (2 * g.a), lo = (-g.b - r) / (2 * g.a);
    near(p, g.larger ? Math.max(hi, lo) : Math.min(hi, lo), at);
  },
  'line-grad': (p, g, at) => near(p, (g.y2 - g.y1) / (g.x2 - g.x1), at),
  'trig-pyth': (p, g, at) => near(p, p.v === 'hyp' ? Math.hypot(g.a, g.b) : Math.sqrt(g.c * g.c - g.a * g.a), at),
  'trig-side': (p, g, at) => {
    const t = g.ang * Math.PI / 180, o = Math.sin(t), a = Math.cos(t), len = { o, a, h: 1 };
    near(p, g.len * len[g.want] / len[g.known], at);
  },
  'trig-angle': (p, g, at) => {
    const deg = (x) => x * 180 / Math.PI;
    near(p, p.v === 'power' ? deg(Math.atan2(g.Q, g.P)) : p.v === 'coil' ? deg(Math.atan2(g.X, g.R)) : deg(Math['a' + p.v](g.top / g.bot)), at);
  },
  'trig-rad': (p, g, at) => near(p, p.v === 'to-rad' ? g.deg * Math.PI / 180 : p.v === 'to-deg' ? g.rad * 180 / Math.PI : g.r * g.deg * Math.PI / 180, at),
  'el-ohm': (p, g, at) => near(p, { V: g.I * g.R, I: g.V / g.R, R: g.V / g.I, 'V-k': g.I * g.R, 'I-k': g.V / g.R }[p.v], at),
  'el-power': (p, g, at) => near(p, { VI: g.V * g.I, I2R: g.I * g.I * g.R, V2R: g.V * g.V / g.R, I: g.P * 1000 / g.V, R: g.V * g.V / (g.P * 1000) }[p.v], at),
  'el-series': (p, g, at) => { const t = g.rs.reduce((a, b) => a + b, 0); near(p, p.v === 'total' ? t : p.v === 'I' ? g.V / t : g.V * g.rs[0] / t, at); },
  'el-parallel': (p, g, at) => near(p, 1 / g.rs.reduce((a, b) => a + 1 / b, 0), at),
  'el-energy': (p, g, at) => near(p, { kWh: g.P * g.t, 'W-min': g.P / 1000 * g.t / 60, hours: g.cap / g.I, batt: g.V * g.I * g.t / 1000 }[p.v], at),
  'ac-xl': (p, g, at) => near(p, p.v === 'find-L' ? g.X / (TAU * g.f) * 1000 : TAU * g.f * g.L, at),
  'ac-xc': (p, g, at) => near(p, p.v === 'find-C' ? 1e6 / (TAU * g.f * g.X) : 1 / (TAU * g.f * g.C), at),
  'ac-z': (p, g, at) => { const z = Math.hypot(g.R, g.X == null ? g.XL - g.XC : g.X); near(p, p.v === 'RLC-I' ? g.V / z : z, at); },
  'ac-pf': (p, g, at) => near(p, { P: g.S * g.pf, pf: g.P / g.S, VIpf: g.V * g.I * g.pf, Q: Math.sqrt(g.S * g.S - g.P * g.P), I: g.P / (g.V * g.pf) }[p.v], at),
  'ac-rms': (p, g, at) => near(p, { peak: g.rms * Math.SQRT2, rms: g.peak / Math.SQRT2, p2p: 2 * g.rms * Math.SQRT2, 'from-p2p': g.p2p / 2 / Math.SQRT2 }[p.v], at),
  'ac-3ph-line': (p, g, at) => near(p, { 'star-VL': g.Vph * R3, 'delta-IL': g.Iph * R3, 'star-Vph': g.VL / R3, 'delta-Iph': g.IL / R3, 'delta-Z': g.VL / g.Z * R3, 'star-Z': g.VL / R3 / g.Z }[p.v], at),
  'ac-3ph-power': (p, g, at) => near(p, { S: R3 * g.V * g.I / 1000, P: R3 * g.V * g.I * g.pf / 1000, I: g.P * 1000 / (R3 * g.V * g.pf) }[p.v], at),
  'tx-ratio': (p, g, at) => near(p, { Vs: g.Vp * g.Ns / g.Np, Ns: g.Np * g.Vs / g.Vp, Is: g.Ip * g.Vp / g.Vs, Ip: g.S * 1000 / g.Vp, 'Is-kVA': g.S * 1000 / g.Vs }[p.v], at),
};
// The equations are checked by putting the answer back into the question as it reads.
function solves(p, at) {
  const m = /^Solve (.+?)\. What is x\?$/.exec(p.q);
  assert.ok(m, at);
  const js = (side) => side.replace(/−/g, '-').replace(/(\d)\s*\(/g, '$1*(').replace(/(\d)x/g, '$1*x').replace(/-x/g, '-1*x').replace(/\)\//g, ')/');
  const [lhs, rhs] = m[1].split(' = ').map((side) => Function('x', 'return ' + js(side))(p.value));
  assert.ok(Math.abs(lhs - rhs) < 1e-9, `${at}: x = ${p.value} gives ${lhs} against ${rhs}`);
}

test('the answers are right: worked out again here from the givens', () => {
  const unchecked = new Set(skills.map((s) => s.id));
  each((s, L, p, seed) => {
    const at = `${s.id} L${L} seed ${seed}: ${p.q}`;
    if (/^eq-(one|two|both)$/.test(s.id)) { solves(p, at); unchecked.delete(s.id); return; }
    if (s.id === 'eq-rearr') return;
    assert.ok(again[s.id], 'no second sum for ' + s.id);
    again[s.id](p, p.g, at);
    unchecked.delete(s.id);
  });
  assert.deepEqual([...unchecked], ['eq-rearr'], 'only the rearranging problems are checked apart');
});

test('rearranging a formula: the answer put back into the formula gives what the question gave', () => {
  const back = {
    'F-a': (g, x) => [g.m * x, g.F], 'F-m': (g, x) => [x * g.a, g.F], 'd-t': (g, x) => [g.s * x, g.d], 'y-c': (g, x) => [g.m * g.x + x, g.y],
    'v-a': (g, x) => [g.u + x * g.t, g.v], 'v-t': (g, x) => [g.u + g.a * x, g.v], 'y-x': (g, x) => [g.m * x + g.c, g.y], 'y-m': (g, x) => [x * g.x + g.c, g.y],
    'C-r': (g, x) => [TAU * x, g.C], 'v2-s': (g, x) => [g.u * g.u + 2 * g.a * x, g.v2], 'A-r': (g, x) => [Math.PI * x * x, g.A], 'E-v': (g, x) => [0.5 * g.m * x * x, g.E],
    's-a': (g, x) => [g.u * g.t + 0.5 * x * g.t * g.t, g.s], 'P-I': (g, x) => [x * x * g.R, g.P],
  };
  const seen = new Set();
  for (let L = 1; L <= 3; L++) for (let seed = 1; seed <= 400; seed++) {
    const p = D.make('eq-rearr', L, D.rng(seed * 613 + L));
    assert.ok(back[p.v], p.v);
    seen.add(p.v);
    const [got, want] = back[p.v](p.g, p.value);
    assert.ok(Math.abs(got - want) <= Math.max(0.02 * Math.abs(want), 0.5), `${p.q}: ${got} against ${want}`);   // rounded answers land close
  }
  assert.equal(seen.size, Object.keys(back).length, 'every formula turns up');
});

test('reading a typed fraction: proper, top-heavy, mixed, whole, and what is not a fraction', () => {
  const p = { kind: 'fraction', frac: { n: 7, d: 4 } };
  for (const ok of ['7/4', ' 7 / 4 ', '1 3/4', '+7/4', '7\u20444']) assert.equal(D.grade(ok, p).state, 'right', ok);
  for (const low of ['14/8', '1 6/8', '21/12', '0 7/4']) assert.equal(D.grade(low, p).state, 'lowest', low);
  for (const wrong of ['4/7', '-7/4', '2', '3/4', '1 1/4']) assert.equal(D.grade(wrong, p).state, 'wrong', wrong);
  assert.equal(D.grade('1.75', p).state, 'decimal');
  assert.equal(D.grade('1,75', p).state, 'decimal');
  for (const bad of ['seven quarters', '7/0', '7/', '/4', '1 2 3/4', '7/4 cm']) assert.equal(D.grade(bad, p).state, 'unreadable', bad);
  assert.equal(D.grade('   ', p).state, 'empty');
  const neg = { kind: 'fraction', frac: { n: -1, d: 6 } };
  for (const ok of ['-1/6', '−1/6', '- 1/6']) assert.equal(D.grade(ok, neg).state, 'right', ok);
  assert.equal(D.grade('1/6', neg).state, 'wrong');
  const whole = { kind: 'fraction', frac: { n: 3, d: 1 } };
  assert.equal(D.grade('3', whole).state, 'right');
  assert.equal(D.grade('6/2', whole).state, 'lowest');
  assert.equal(D.grade('3/1', whole).state, 'right');
});

test('reading a typed number: to the places asked for, a unit optional but never a wrong one', () => {
  const p = D.make('el-ohm', 2, D.rng(5));
  assert.equal(p.kind, 'number');
  const bare = p.key.split(' ')[0], unit = p.unit;
  assert.equal(D.grade(bare, p).state, 'right');
  assert.equal(D.grade(bare + ' ' + unit, p).state, 'right');
  assert.equal(D.grade(bare.replace('.', ','), p).state, 'right', 'a decimal comma');
  assert.equal(D.grade(bare + ' kg', p).state, 'unreadable');
  assert.equal(D.grade('about right', p).state, 'unreadable');
  assert.equal(D.grade(String(Number(bare) * 1000), p).prefix, true, 'a thousand times out is a prefix slip');
  const neg = D.make('neg-add', 2, D.rng(3));
  assert.equal(D.grade(String(neg.value), neg).state, 'right');
  assert.equal(D.grade(String(neg.value).replace('-', '−'), neg).state, 'right', 'the true minus sign');
  if (neg.value !== 0) assert.equal(D.grade(String(-neg.value), neg).state, 'wrong', 'the sign matters');
  const big = { kind: 'number', key: '250000', value: 250000, dp: 0, unit: '' };
  for (const ok of ['250000', '250 000', '250,000']) assert.equal(D.grade(ok, big).state, 'right', ok);
  assert.equal(D.grade('25000', big).state, 'wrong');
});

test('how the text is written: true minus signs, numbers in threes, exact answers never padded', () => {
  each((s, L, p) => {
    const all = [p.q, p.answer, ...p.steps].join(' | ');
    assert.doesNotMatch(all, /(^|[\s(=])-\d/, `${s.id}: a hyphen for a minus in "${all}"`);
    assert.doesNotMatch(all, /(^|[^\d.\u202f])\d{5,}/, `${s.id}: a long number not in threes in "${all}"`);
    if (p.kind === 'number' && !/ Give your answer to /.test(p.q)) assert.doesNotMatch(p.answer, /\.\d*0( |$|%|°)/, `${s.id}: a padded exact answer ${p.answer}`);
  });
});

test('the mix: each ticked topic as likely as another, only ticked skills, never the same skill twice running', () => {
  assert.equal(D.pick([]), null);
  assert.equal(D.pick(['no-such-skill']), null);
  assert.equal(D.pick(['frac-add']), 'frac-add', 'one skill ticked');
  assert.equal(D.pick(['frac-add'], 'frac-add'), 'frac-add', 'one skill ticked repeats, as it must');
  // Fractions whole (seven skills) and Percentages whole (four): about half each, skill by skill even within a topic.
  const frac = D.groups.find((g) => g.id === 'fractions').skills.map((s) => s.id);
  const pct = D.groups.find((g) => g.id === 'percentages').skills.map((s) => s.id);
  const ids = [...frac, ...pct], R = D.rng(42), seen = {};
  let last = null, f = 0;
  for (let i = 0; i < 20000; i++) {
    const id = D.pick(ids, last, R);
    assert.ok(ids.includes(id), 'only a ticked skill: ' + id);
    assert.notEqual(id, last, 'never the same skill twice running');
    seen[id] = (seen[id] || 0) + 1;
    if (frac.includes(id)) f++;
    last = id;
  }
  assert.equal(Object.keys(seen).length, ids.length, 'every ticked skill comes up');
  assert.ok(f > 9000 && f < 11000, `each topic about half the time: fractions ${f} of 20000`);
  // Duplicates and unknown ids are ignored; the order of the ticks does not matter.
  assert.ok(['neg-add', 'neg-sub'].includes(D.pick(['neg-add', 'neg-add', 'nope', 'neg-sub'], null, D.rng(1))));
  assert.equal(D.pick(['neg-add', 'neg-add', 'nope', 'neg-sub'], 'neg-add', D.rng(1)), 'neg-sub');
});
