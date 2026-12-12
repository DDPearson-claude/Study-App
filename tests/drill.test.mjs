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
import { wantOf as againMaths } from './drill-me180/again-me-maths.mjs';
import { againMech } from './drill-me180/again-me-mech.mjs';
import { againElec } from './drill-me180/again-me-elec.mjs';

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
// An expression as the problems write it, typed the way he would: x^2, a plain minus, no spaces.
const asTyped = (t) => t.replace(/\^\{(\d)\}/g, '^$1').replace(/−/g, '-').replace(/\s+/g, '');

test('the menu: twenty-eight groups, every skill named once, with a rule or formula to show', () => {
  assert.equal(D.groups.length, 28);
  assert.deepEqual([...D.groups.slice(9).map((g) => g.id)], ['me-maths', 'me-mech', 'me-elec', 'ee-dc', 'ee-net', 'ee-em', 'ee-ac', 'ee-1ph', 'ee-thm', 'ee-3ph', 'ee-mat',
    'ee-tx', 'ee-mach', 'ee-pe', 'ee-dig', 'ee-maths', 'ee-ctrl', 'ee-psys', 'ee-design']);
  for (const g of D.groups) assert.ok(g.skills.length > 0, g.id);
  assert.ok(skills.length >= 40, 'about forty skills in the first batch');
  assert.equal(new Set(skills.map((s) => s.id)).size, skills.length);
  assert.equal(new Set(skills.map((s) => s.name)).size, skills.length);
  for (const s of skills) {
    assert.ok(s.hint && /^(Formula|Rule)$/.test(s.hint.label) && s.hint.text.length > 4, s.id);
    assert.deepEqual(JSON.parse(JSON.stringify(D.skill(s.id))), JSON.parse(JSON.stringify(s)));
    assert.ok(s.keys.every((k) => ['−', '/', 'x', '²', '(', ')'].includes(k)), s.id);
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
    } else if (p.kind === 'expr') {
      // Algebra: the answer as written reads back right, another amount is wrong, and the
      // question's own expression typed back is the same amount, not yet finished.
      assert.equal(D.grade(asTyped(p.answer), p).state, 'right', at + ' as written');
      assert.equal(D.grade(p.key + '+1', p).state, 'wrong', at);
      assert.equal(D.grade('y', p).state, 'unreadable', at);
      assert.equal(D.grade(asTyped(p.g.expr), p).state, 'form', at + ' typed back');
      assert.ok(p.steps[p.steps.length - 1].endsWith(' = ' + p.answer + '.'), at + ' working reaches ' + p.answer);
      for (const k of p.keys || []) assert.ok(['x', 'h', '²', '³', '−'].includes(k), at + ' key ' + k);
    } else if (p.kind === 'code') {
      // A binary or hex pattern: the answer as written (in fours) reads back right, another value is
      // wrong, a digit outside the base is said, and a binary answer short of its bits is said too.
      assert.ok([2, 16].includes(p.base) && Number.isInteger(p.value) && p.value >= 0, at);
      assert.equal(parseInt(p.key, p.base), p.value, at);
      assert.equal(D.grade(p.answer, p).state, 'right', at + ' as written');
      assert.equal(D.grade((p.value + 1).toString(p.base), p).state, 'wrong', at);
      assert.equal(D.grade(p.base === 2 ? '102' : '3G', p).state, 'form', at + ' not a pattern');
      if (p.width) {
        assert.equal(p.key.length, p.width, at);
        assert.equal(D.grade('0' + p.key, p).state, 'form', at + ' a bit too many');
        if (p.key[0] === '0' && p.key.length > 1) assert.equal(D.grade(p.key.slice(1), p).state, 'form', at + ' a bit short');
      }
      assert.ok(p.steps.join(' ').includes(p.answer), at + ' working reaches ' + p.answer);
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
// A binary or hex pattern: its value, and its bits when the question asks for a number of them.
const codeIs = (p, want, w, at) => {
  assert.equal(p.kind, 'code', at);
  assert.equal(parseInt(p.key, p.base), want, `${at}: ${p.answer} against ${want}`);
  if (w) assert.equal(p.key.length, w, `${at}: ${p.answer} in ${w} bits`);
};
const fracIs = (p, n, d, at) => assert.ok(p.frac.n * d === n * p.frac.d, `${at}: ${p.answer} against ${n}/${d}`);
const R3 = Math.sqrt(3), TAU = 2 * Math.PI;
// A list of fractions [n, d] added up; a rule's terms [coefficient, power of x] at a number.
const sumOf = (list) => list.reduce((a, [n, d]) => ({ n: a.n * d + n * a.d, d: a.d * d }), { n: 0, d: 1 });
const f = (co, x) => co.reduce((s, [c, k]) => s + c * Math.pow(x, k), 0);
// Two expressions, as written in a question and as typed, turned into JavaScript here (powers as
// Math.pow, a number or bracket next to a letter or bracket multiplied) and compared at several x and h.
function js(t) {
  let s = asTyped(t);
  for (let i = 0; i < 3; i++) s = s.replace(/\(([^()]*)\)\^(\d)/g, 'Math.pow(($1),$2)');
  s = s.replace(/([xh])\^(\d)/g, 'Math.pow($1,$2)');
  for (let i = 0; i < 3; i++) s = s.replace(/(\d|[xh]|\))(\(|M|[xh])/g, '$1*$2').replace(/\)(\d)/g, ')*$1');
  return Function('x', 'h', 'return ' + s);
}
function sameAt(a, b, at) {
  const A = js(a), B = js(b);
  for (const x of [-2.5, -1, 0.5, 1.7, 3]) for (const h of [0.3, -1.1]) {
    const u = A(x, h), v = B(x, h);
    assert.ok(Number.isFinite(u) && Math.abs(u - v) < 1e-9 * Math.max(1, Math.abs(u)), `${at}: ${a} is ${u} and ${b} is ${v} at x = ${x}, h = ${h}`);
  }
}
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
  'pow-x': (p, g, at) => { const t = sumOf(g.top), b = sumOf(g.bot); fracIs(p, t.n * b.d - b.n * t.d, t.d * b.d, at); },
  'alg-expand': (p, g, at) => sameAt(g.expr, p.key, at),
  'alg-factor': (p, g, at) => sameAt(g.expr, p.key, at),
  'alg-quad': (p, g, at) => sameAt(g.expr, p.key, at),
  'fn-eval': (p, g, at) => near(p, f(g.co, g.x) - (g.x2 == null ? 0 : f(g.co, g.x2)), at),
  'fn-slope': (p, g, at) => near(p, (f(g.co, g.a + g.h) - f(g.co, g.a)) / g.h, at),
  'trig-unit': (p, g, at) => near(p, Math[g.fn](p.v === 'deg' ? g.deg * Math.PI / 180 : p.v === 'rad' ? g.rad : g.k[0] * Math.PI / g.k[1]), at),
  'trig-wave': (p, g, at) => near(p, { peak: g.Vp, freq: g.f, omega: g.f, period: 1000 / g.f, value: g.Vp * Math.sin(TAU * g.f * g.t / 1000), time: Math.asin(g.target / g.Vp) / (TAU * g.f) * 1000 }[p.v], at),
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
  'ee-charge': (p, g, at) => near(p, { Q: g.I * g.t, I: g.Q / (g.m * 60), t: g.Q / g.I / 60, mAh: g.mA / 1000 * g.h * 3600 }[p.v], at),
  'ee-volt': (p, g, at) => near(p, { W: g.Q * g.V, V: g.W / g.Q, kJ: g.W / g.Q }[p.v], at),
  'ee-prefix': (p, g, at) => { const E = { p: -12, n: -9, 'µ': -6, m: -3, '': 0, k: 3, M: 6, G: 9 }, [a, b] = p.v.split('>'); near(p, g.v * Math.pow(10, E[a] - E[b]), at); },
  'ee-ohm': (p, g, at) => near(p, { V: g.I * g.R, I: g.V / g.R, R: g.V / g.I, 'V-k': g.I * g.R, 'I-k': g.V / g.R }[p.v], at),
  'ee-cond': (p, g, at) => near(p, { G: 1 / g.R, 'G-k': 1 / g.R, I: g.G * g.V }[p.v], at),
  'ee-power': (p, g, at) => near(p, { VI: g.V * g.I, I2R: g.I * g.I * g.R, V2R: g.V * g.V / g.R, I: g.P * 1000 / g.V, R: g.V * g.V / (g.P * 1000) }[p.v], at),
  'ee-kwh': (p, g, at) => near(p, { kWh: g.P * g.h, cost: g.P * g.h * g.price, J: g.P * g.m * 60 / 1000 }[p.v], at),
  'ee-eff': (p, g, at) => near(p, { eta: g.Pout / g.Pin * 100, out: g.Pin * g.eta / 100, loss: g.Pin * (1 - g.eta / 100), in: g.Pout / (g.eta / 100) }[p.v], at),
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
  // The electrical curriculum, Modules 2 to 4: by other routes where there is one (conductances for the
  // current divider, the current then V = IR for a faulty loop, 1 − e^−1 for one time constant).
  'ee-divider': (p, g, at) => {
    const sum = (a) => a.reduce((s, x) => s + x, 0);
    if (p.v === 'V') return near(p, g.idx.reduce((s, i) => s + g.V / sum(g.rs) * g.rs[i], 0), at);
    if (p.v === 'I') return near(p, g.I * (1 / g.rs[g.i]) / sum(g.rs.map((r) => 1 / r)), at);
    near(p, g.R1 / (g.V / g.V2 - 1), at);   // V2 = V R2 / (R1 + R2)
  },
  'ee-kirchhoff': (p, g, at) => {
    const sum = (a) => (a || []).reduce((s, x) => s + x, 0);
    if (p.v === 'KCL') return near(p, Math.abs(sum(g.ins) - sum(g.outs)) * (g.k || 1), at);
    if (p.v === 'Rc') return near(p, (g.V - g.Vc) / g.I, at);
    near(p, g.V - sum(g.drops) - sum(g.rs.map((r) => r * g.I)), at);
  },
  'ee-fault': (p, g, at) => {
    if (p.v === 'drop') return near(p, g.I * g.Rj, at);
    if (p.v === 'heat') return near(p, g.I ** 2 * g.Rj, at);
    if (p.v === 'R') return near(p, g.Vd / g.I * 1000, at);
    if (p.v === 'load') return near(p, g.V * g.RL / (g.RL + g.Rj), at);
    const live = g.rs.filter((r, i) => !(g.fault === 'short' && i === g.at)), I = g.fault === 'open' ? 0 : g.V / live.reduce((s, r) => s + r, 0);
    if (g.meter === 'A') return near(p, I, at);
    if (g.fault === 'open') return near(p, g.across === g.at ? g.V : I * g.rs[g.across], at);
    near(p, g.across === g.at ? 0 : I * g.rs[g.across], at);
  },
  'ee-mmf': (p, g, at) => near(p, { F: g.N * g.I, I: g.F / g.N, N: g.F / g.I, H: g.N * g.I / g.l, 'I-H': g.H * g.l / g.N, 'N-H': g.H * g.l / g.I }[p.v], at),
  'ee-induced': (p, g, at) => near(p, { e: g.N * g.dPhi / g.dt, Blv: g.B * g.l * g.v, BA: g.N * Math.abs(g.B1 - g.B2) * g.A / g.dt, dt: g.N * g.dPhi / g.e * 1000, v: g.e / (g.B * g.l) }[p.v], at),
  'ee-stored': (p, g, at) => {
    const scale = { J: 1, mJ: 1e3, 'µJ': 1e6, A: 1, V: 1 }[p.unit];
    near(p, scale * { EL: g.L * g.I ** 2 / 2, EC: g.C * g.V ** 2 / 2, IL: Math.sqrt(2 * g.E / g.L), VC: Math.sqrt(2 * g.E / g.C) }[p.v], at);
  },
  'ee-stored-coil': (p, g, at) => again['ee-stored'](p, g, at),
  'ee-tau': (p, g, at) => {
    const one = Math.round((1 - Math.exp(-1)) * 1000) / 1000, s = { s: 1, ms: 1e3 }[p.unit];
    if (/^(V63|V37|I63)$/.test(p.v)) assert.ok(Math.abs(g.t - (p.v === 'I63' ? g.L / g.R : g.R * g.C / 1000)) < 1e-9, at + ': not one time constant');
    near(p, { RC: g.R * 1e3 * g.C * 1e-6 * s, LR: g.L / g.R * s, '5tau': 5 * g.tau * s, '5RC': 5 * g.R * 1e3 * g.C * 1e-6 * s, V63: one * g.V, V37: (1 - one) * g.V, I63: one * g.V / g.R,
      'R-for': g.tau / (g.C * 1e-6) / 1e3, 'C-for': g.t5 / 5 / (g.R * 1e3) * 1e6 }[p.v], at);
  },
  'ee-freq': (p, g, at) => near(p, { f: 1000 / g.T, T: 1000 / g.f, w: TAU * g.f, fw: g.w / TAU, scope: g.cycles * 1000 / (g.divs * g.tdiv), wT: TAU * 1000 / g.T, Tw: TAU / g.w * 1000, vt: g.Vp * Math.sin(TAU * g.f * g.t / 1000) }[p.v], at),
  'ee-coil': (p, g, at) => near(p, g.Vmax * Math.sin(g.theta * Math.PI / 180), at),
  'ee-factors': (p, g, at) => {
    const pk = g.pk != null ? g.pk : g.rms != null ? 1.414 * g.rms : g.p2p != null ? g.p2p / 2 : null;
    near(p, { peak: pk, rms: 0.707 * pk, p2p: 2 * pk, avg: 0.637 * pk, p2pR: 2 * pk, avgR: 0.637 * pk, rmsP2P: 0.707 * pk, ff: 0.707 / 0.637, cf: 1 / 0.707, meter: 1.11 * g.avg }[p.v], at);
  },
  'ee-phase': (p, g, at) => near(p, { phi: 360 * g.dt / g.T, 'phi-f': 360 * g.dt / (1000 / g.f), signed: 360 * (g.t1 - g.t2) * g.f / 1000, dt: g.phi / 360 * 1000 / g.f, div: 360 * g.d / g.cyc }[p.v], at),
  // The electrical curriculum, Modules 5 to 8: by other routes where there is one (nodal analysis for
  // the loop, mesh and superposition networks, a brute-force network for Thevenin, R ÷ 2πL for the
  // bandwidth, the identity ζ = R ÷ R_crit, cos(30° ∓ φ) for the wattmeters).
  'ee-civil': (p, g, at) => near(p, { phase: g.cap ? 90 : -90, ms: 1000 / g.f / 4, next: g.t0 + (g.later ? 1 : -1) * 1000 / g.f / 4, scope: (g.leads ? 1 : -1) * 360 * g.dt * g.f / 1000, freq: 1000 / (4 * g.dt) }[p.v], at),
  'ee-par-ac': (p, g, at) => {
    const X = g.X != null ? g.X : g.L != null ? TAU * g.f * g.L / 1000 : 1 / (TAU * g.f * g.C * 1e-6);
    if (p.v === 'IX') return near(p, Math.sqrt(g.I ** 2 - (g.V / g.R) ** 2), at);
    near(p, { I: g.V * Math.sqrt(1 / g.R ** 2 + 1 / X ** 2), phi: Math.atan(g.R / X) * 180 / Math.PI, pf: X / Math.hypot(g.R, X) }[p.v], at);
  },
  'ee-resonance': (p, g, at) => near(p, {
    fr: g.L && g.C ? 1 / (TAU * Math.sqrt(g.L / 1000 * g.C * 1e-6)) : 0, I: g.V / g.R, Q: TAU * g.f * g.L / 1000 / g.R, bw: g.R / (TAU * g.L / 1000),
    VC: TAU * g.f * g.L / 1000 * g.V / g.R, C: 1e6 / ((TAU * g.f) ** 2 * g.L / 1000) }[p.v], at),
  'ee-pfc': (p, g, at) => {
    const kvar = g.P * (Math.tan(Math.acos(g.p1)) - Math.tan(Math.acos(g.p2)));
    near(p, { Q: kvar, Ib: g.P * 1000 / (g.V * g.p1), Ia: g.P * 1000 / (g.V * g.p2), fall: g.P * 1000 / g.V * (1 / g.p1 - 1 / g.p2),
      C: kvar * 1000 / (TAU * g.f * g.V ** 2) * 1e6, Cq: g.Q * 1000 / (TAU * g.f * g.V ** 2) * 1e6 }[p.v], at);
  },
  'ee-twoloop': (p, g, at) => {
    const V = (g.E1 / g.R1 + g.E2 / g.R2) / (1 / g.R1 + 1 / g.R2 + 1 / g.R3);
    near(p, { I1: (g.E1 - V) / g.R1, I2: (g.E2 - V) / g.R2, I3: V / g.R3 }[g.ask], at);
  },
  'ee-mesh': (p, g, at) => {
    // The same network by nodal analysis: the shared R_3's top node at V, the right source driving down its side.
    const V = (g.E1 / g.R1 - g.E2 / g.R2) / (1 / g.R1 + 1 / g.R2 + 1 / g.R3), I1 = (g.E1 - V) / g.R1, I2 = (V + g.E2) / g.R2;
    near(p, { I1: I1, I2: I2, I3: Math.abs(V / g.R3) }[g.ask], at);
  },
  'ee-nodal': (p, g, at) => {
    // Superposition: each source's share of the node voltage with the other killed.
    const par = (a, b) => a * b / (a + b), V = g.E1 * par(g.R2, g.R3) / (g.R1 + par(g.R2, g.R3)) + g.E2 * par(g.R1, g.R3) / (g.R2 + par(g.R1, g.R3));
    near(p, p.v === 'V' ? V : p.v === 'I1' ? (g.E1 - V) / g.R1 : V / g.R3, at);
  },
  'ee-superpos': (p, g, at) => {
    const s = g.opp ? -1 : 1, e2 = g.only === 1 ? 0 : s * g.E2, e1 = g.only === 2 ? 0 : g.E1;
    near(p, Math.abs((e1 / g.R1 + e2 / g.R2) / (1 / g.R1 + 1 / g.R2 + 1 / g.R3) / g.R3), at);
  },
  'ee-thevenin': (p, g, at) => {
    const par = (a, b) => a * b / (a + b), Is = g.E / (g.R1 + par(g.R2, g.R3 + g.RL)), IL = (g.E - Is * g.R1) / (g.R3 + g.RL);
    const Isc = g.E / (g.R1 + (g.R3 ? par(g.R2, g.R3) : 0)) * (g.R3 ? g.R2 / (g.R2 + g.R3) : 1);
    near(p, { Vth: g.E * g.R2 / (g.R1 + g.R2), Rth: par(g.R1, g.R2) + g.R3, IL: IL, IN: Isc, VL: IL * g.RL }[p.v], at);
  },
  'ee-ydelta': (p, g, at) => {
    if (p.v === 'delta') { const a = { A: g.ra, B: g.rb, C: g.rc }, [x, y] = g.side.split(''), z = 'ABC'.replace(x, '').replace(y, ''); return near(p, a[x] + a[y] + a[x] * a[y] / a[z], at); }
    const S = g.ab + g.bc + g.ca;
    near(p, { A: g.ab * g.ca, B: g.ab * g.bc, C: g.bc * g.ca }[g.X] / S, at);
  },
  'ee-jz': (p, g, at) => {
    const r = g.r != null ? g.r : g.r1 + g.r2, x = g.x != null ? g.x : g.x1 + g.x2;
    near(p, { Z: Math.hypot(r, x), sZ: Math.hypot(r, x), phi: Math.atan2(x, r) * 180 / Math.PI, sphi: Math.atan2(x, r) * 180 / Math.PI, sI: g.V / Math.hypot(r, x) }[p.v], at);
  },
  'ee-damping': (p, g, at) => {
    if (p.v === 'Rc') return near(p, 2 * Math.sqrt(g.L / g.C), at);
    const Rcrit = 2 * Math.sqrt(g.L / 1000 / (g.C * 1e-6));
    near(p, p.v === 'z' ? g.R / Rcrit : g.z * Rcrit, at);
  },
  'ee-3ph-gen': (p, g, at) => {
    if (p.v === 'sum') return near(p, -(g.v1 + g.v2), at);
    const pk = p.v === 'line' ? g.VL / R3 * Math.SQRT2 : g.pk;
    near(p, pk * Math.sin((g.th - 120 * (g.n - 1)) * Math.PI / 180), at);
  },
  'ee-neutral': (p, g, at) => {
    // The phasor sum itself, the three currents at 0°, −120° and +120°.
    const [a, b, c] = g.I, ang = [0, -120, 120].map((d) => d * Math.PI / 180);
    near(p, Math.hypot(a * Math.cos(ang[0]) + b * Math.cos(ang[1]) + c * Math.cos(ang[2]), a * Math.sin(ang[0]) + b * Math.sin(ang[1]) + c * Math.sin(ang[2])), at);
  },
  'ee-wattmeter': (p, g, at) => {
    if (p.v === 'P') return near(p, g.w1 + g.w2, at);
    if (p.v === 'pf') return near(p, (g.w1 + g.w2) / (2 * Math.sqrt(g.w1 ** 2 - g.w1 * g.w2 + g.w2 ** 2)), at);
    const phi = Math.acos(g.pf), P = g.P != null ? g.P : R3 * g.V * g.I * g.pf / 1000, VI = P / (R3 * g.pf);
    near(p, VI * Math.cos(Math.PI / 6 + (p.v === 'W1' ? -phi : phi)), at);
  },
  'ee-resistivity': (p, g, at) => {
    const rho = { copper: 1.72e-8, aluminium: 2.82e-8 }[g.m || 'copper'];
    near(p, { R: rho * g.L / (g.A * 1e-6), mR: rho * g.L / (g.A * 1e-6) * 1000, L: g.R * g.A * 1e-6 / rho, A: rho * g.L / g.R * 1e6, match: g.A * 2.82 / 1.72, fault: g.R * g.A * 1e-6 / rho / 2 }[p.v], at);
  },
  'ee-tempco': (p, g, at) => {
    const a = 0.0039, R20 = g.Ra != null ? g.Ra / (1 + a * (g.ta - 20)) : null;
    near(p, { R2: g.R1 * (1 + a * (g.t2 - 20)), dt: (g.R2 - g.R1) / (a * g.R1), temp: 20 + (g.R2 - g.R1) / (a * g.R1), cold: g.R2 / (1 + a * (g.t2 - 20)), two: R20 * (1 + a * (g.tb - 20)) }[p.v], at);
  },
  'ee-dielectric': (p, g, at) => near(p, { Vb: g.E * g.t, t: g.V * g.SF / g.E, work: g.E * g.t / g.SF, peak: g.Vr * 1.414 * g.SF / g.E, sf: g.E * g.t / g.V }[p.v], at),
  'ee-hysteresis': (p, g, at) => near(p, { P: g.area * g.vol * g.f, E: g.area * g.vol, area: g.P / (g.vol * g.f), freq: g.P1 / g.f1 * g.f2 }[p.v], at),
  'ee-derate': (p, g, at) => {
    const k = g.f.reduce((a, b) => a * b, 1);
    near(p, { Iz: g.It * k, It: g.Ib / k, margin: g.It * k - g.Ib }[p.v], at);
  },
  'ee-ageing': (p, g, at) => near(p, { life: g.life * Math.pow(0.5, g.dT / 10), cool: g.life * Math.pow(2, g.dT / 10), rise: 10 * Math.log2(g.life / g.target), temp: g.rating + 10 * Math.log2(g.life / g.target) }[p.v], at),
  'tx-ratio': (p, g, at) => near(p, { Vs: g.Vp * g.Ns / g.Np, Ns: g.Np * g.Vs / g.Vp, Is: g.Ip * g.Vp / g.Vs, Ip: g.S * 1000 / g.Vp, 'Is-kVA': g.S * 1000 / g.Vs,
    'Ip-3ph': g.S * 1000 / (R3 * g.Vp), 'Is-3ph': g.S * 1000 / (R3 * g.Vs) }[p.v], at),
  // The electrical curriculum, Modules 9 to 12: by other routes where there is one (the two reluctances
  // each worked out for the air gap's ratio, power in = power out for a primary current, the slip speed
  // P × (N_s − N) ÷ 120 for the rotor frequency, I²R for an on-resistance, the complex phasors for a
  // circulating voltage, the patterns read back with parseInt for the digital skills).
  'ee-reluctance': (p, g, at) => {
    const mu0 = 4 * Math.PI * 1e-7, S = (l, mur, A) => l / (mu0 * mur * A);
    if (p.v === 'phi') return near(p, g.F / g.S * 1000, at);
    if (p.v === 'F') return near(p, g.phi / 1000 * g.S, at);
    if (p.v === 'S') return near(p, g.F / (g.phi / 1000), at);
    if (p.v === 'ratio') return near(p, S(g.gap / 1000, 1, 1) / S(g.l / 100, g.mur, 1), at);
    const Si = S(g.l / 100, g.mur, g.A / 1e4), St = Si + (g.gap ? S(g.gap / 1000, 1, g.A / 1e4) : 0);
    near(p, { ring: Si / 1000, phi2: g.N * g.I / Si * 1000, total: St / 1000, flux: g.N * g.I / St * 1000 }[p.v], at);
  },
  'ee-tx-emf': (p, g, at) => near(p, { E: 4.44 * g.f * g.N * g.phi / 1000, N: g.E / (4.44 * g.f * g.phi / 1000), phi: g.E / (4.44 * g.f * g.N) * 1000,
    B: g.E / (4.44 * g.f * g.N) / (g.A / 1e4), freq: g.phi * g.f1 / g.f2 }[p.v], at),
  'ee-tx-reflect': (p, g, at) => near(p, { Zp: g.Z * (g.N1 / g.N2) ** 2, Zv: g.Z * (g.V1 / g.V2) ** 2, Ip: g.V2 ** 2 / g.R / g.V1, match: Math.sqrt(g.Zp / g.Zs), N2: g.N1 * Math.sqrt(g.Zs / g.Zp) }[p.v], at),
  'ee-tx-eff': (p, g, at) => {
    const xm = Math.sqrt(g.Pi / g.Pc), out = (x) => x * g.S * g.pf * 1000;
    near(p, { cu: g.x ** 2 * g.Pc, loss: g.Pi + g.x ** 2 * g.Pc, eta: out(g.x) / (out(g.x) + g.Pi + g.x ** 2 * g.Pc) * 100, xmax: xm * 100, kva: xm * g.S,
      peak: out(xm) / (out(xm) + g.Pi + xm ** 2 * g.Pc) * 100 }[p.v], at);
  },
  'ee-vector': (p, g, at) => {
    const ph = (h, V = 1) => [V * Math.cos(-h * Math.PI / 6), V * Math.sin(-h * Math.PI / 6)], ang = (h) => Math.atan2(ph(h)[1], ph(h)[0]) * 180 / Math.PI;
    if (p.v === 'angle') return near(p, (360 - ang(g.h)) % 360, at);
    if (p.v === 'hour') return near(p, g.lag / 30, at);
    if (p.v === 'signed') return near(p, ang(g.h), at);
    if (p.v === 'ms') return near(p, Math.abs(ang(g.h)) / 360 * 1000 / g.f, at);
    const a = ph(g.h1, g.V || 1), b = ph(g.h2, g.V || 1);
    if (p.v === 'pair') return near(p, Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))) * 180 / Math.PI, at);
    near(p, Math.hypot(a[0] - b[0], a[1] - b[1]), at);
  },
  'ee-ct': (p, g, at) => near(p, { Is: g.Ip * g.sec / g.pri, Ip: g.Is * g.pri / g.sec, turns: g.pri / g.sec, rise: (g.I2 - g.I1) * g.sec / g.pri }[p.v], at),
  'ee-sync-speed': (p, g, at) => {
    // From a nameplate: the most poles whose synchronous speed is still above the full-load speed.
    let P = 2; while (120 * g.f / (P + 2) > g.N) P += 2;
    near(p, { Ns: 120 * g.f / g.P, P: 120 * g.f / g.Ns, plateP: P, plateNs: 120 * g.f / P, rad: 2 * Math.PI * (120 * g.f / P) / 60, move: 120 * g.f2 / P }[p.v], at);
  },
  'ee-slip': (p, g, at) => {
    const Ns = g.Ns || 120 * g.f / g.P;
    near(p, { s: (Ns - g.N) / Ns * 100, s2: (Ns - g.N) / Ns * 100, fr: g.P * (Ns - g.N) / 120, N: Ns * (1 - g.sp / 100), Nfr: Ns - 120 * g.fr / g.P }[p.v], at);
  },
  'ee-starting': (p, g, at) => {
    const I = g.P ? g.P * 1000 / (R3 * g.V * g.pf) : 0;
    near(p, { Isd: g.k * g.FLC / 3, Tsd: g.T / 3, Isd3: g.k * I / 3, cut: g.k * I * 2 / 3, margin: g.Td / 3 - g.Tl }[p.v], at);
  },
  'ee-vf': (p, g, at) => near(p, { V: g.V / g.f * g.f2, f: g.V2 * g.f / g.V, Ns: 120 * g.f2 / g.P, VNs: g.V * (g.Ns * g.P / 120) / g.f, weak: g.f / g.f2 * 100, NsV: 120 * (g.V2 * g.f / g.V) / g.P }[p.v], at),
  'ee-dc-motor': (p, g, at) => near(p, { E: g.V - g.Ia * g.Ra, Ia: (g.V - g.E) / g.Ra, N2: g.N1 * (g.V - g.I2 * g.Ra) / (g.V - g.I1 * g.Ra), start: g.V / g.Ra, Rs: g.V / (g.k * g.FL) - g.Ra }[p.v], at),
  'ee-alternator': (p, g, at) => near(p, { f: g.P * g.N / 120, N: 120 * g.f / g.P, P: 120 * g.f / g.N, df: Math.abs(g.P * g.N / 120 - g.f), beat: 1 / Math.abs(g.P * g.N / 120 - g.f) }[p.v], at),
  'ee-zener': (p, g, at) => {
    const Vr = g.Vin - g.Vz, I = g.R ? Vr / g.R : 0;
    near(p, { R: Vr / (g.I / 1000), I: I * 1000, R2: Vr / ((g.IL + g.Iz) / 1000), Iz: I * 1000 - g.IL, Pz: g.Vz * (I - g.IL / 1000) * 1000, Poff: g.Vz * I * 1000 }[p.v], at);
  },
  'ee-switch-loss': (p, g, at) => near(p, { on: g.V * g.I, Ron: g.I ** 2 * g.R / 1000, part: g.Vce * (g.Vs - g.Vce) / g.R }[p.v], at),
  'ee-phase-time': (p, g, at) => near(p, { thy: 500 / g.f - g.t, triac: 2 * (500 / g.f - g.t) }[p.v], at),
  'ee-rectifier': (p, g, at) => {
    const fr = (g.full ? 2 : 1) * g.f;
    near(p, { fw: 0.9 * g.V, hw: 0.45 * g.V, pk: 0.637 * g.pk, '3ph': 1.35 * g.VL, rf: g.k * g.f, peak: g.V * Math.SQRT2, dV: g.I / (fr * g.C * 1e-6), C: g.I / (fr * g.dV) * 1e6 }[p.v], at);
  },
  'ee-dcdc': (p, g, at) => near(p, { buck: g.D / 100 * g.Vin, Dbuck: g.Vo / g.Vin * 100, boost: g.Vin / (1 - g.D / 100), Dboost: (1 - g.Vin / g.Vo) * 100, ton: g.Vo / g.Vin * 1000 / g.f, boostT: g.Vin / (1 - g.ton * g.f / 1000) }[p.v], at),
  'ee-binary': (p, g, at) => {
    if (p.v === 'd2b') return codeIs(p, g.v, 8, at);
    if (p.v === 'd2h' || p.v === 'b2h') return codeIs(p, g.v, 0, at);
    if (p.v === 'd2bcd') { const s = String(g.v).split('').map((d) => Number(d).toString(2).padStart(4, '0')).join(''); return codeIs(p, parseInt(s, 2), s.length, at); }
    if (p.v === 'bcd2d') return near(p, Number(g.bcd.toString(2).padStart(g.w, '0').match(/.{4}/g).map((x) => parseInt(x, 2)).join('')), at);
    near(p, g.v, at);
  },
  'ee-twos': (p, g, at) => {
    const signed = (x) => (x & 128 ? (x & 255) - 256 : x & 255);
    if (p.v === 'val') return near(p, signed(g.p), at);
    if (p.v === 'neg') return codeIs(p, (256 - g.n) % 256, 8, at);
    if (p.v === 'sub') return codeIs(p, (g.a - g.b + 256) % 256, 8, at);
    near(p, signed(g.a + g.b), at);
  },
  'ee-adder': (p, g, at) => {
    const t = g.a + g.b;
    if (p.v === 'sum4') return codeIs(p, t, 4, at);
    if (p.v === 'sum8') return codeIs(p, t % 256, 8, at);
    if (p.v === 'sum3') return codeIs(p, (t + 1) % 16, 4, at);
    near(p, { cout8: t > 255 ? 1 : 0, cout3: t + 1 > 15 ? 1 : 0, dec3: t + 1 }[p.v], at);
  },
  'ee-counter': (p, g, at) => {
    if (p.v === 'bcd') return codeIs(p, g.k % 10, 4, at);
    let n = 0; while (2 ** n < g.M) n++;
    near(p, { mod: (g.s + g.k) % g.N, ff: n, div: g.f / 2 ** g.n, need: Math.log2(g.f / g.target) }[p.v], at);
  },  // The electrical curriculum, Modules 13 to 16: by other routes where there is one (complex numbers in
  // rectangular form for every polar sum, the rule of Sarrus and elimination for the grids, the exact
  // exponentials, the IDMT curve from its formula, the cable size picked from the list by search).
  'ee-polar': (p, g, at) => {
    const C = (re, im) => ({ re, im }), P = (r, deg) => C(r * Math.cos(deg * Math.PI / 180), r * Math.sin(deg * Math.PI / 180));
    const mul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re), add = (a, b) => C(a.re + b.re, a.im + b.im);
    const div = (a, b) => { const d = b.re ** 2 + b.im ** 2; return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
    const abs = (z) => Math.hypot(z.re, z.im), ang = (z) => Math.atan2(z.im, z.re) * 180 / Math.PI;
    if (p.v === 'r') return near(p, abs(C(g.a, g.b)), at);
    if (p.v === 'th') return near(p, ang(C(g.a, g.b)), at);
    if (p.v === 're') return near(p, P(g.r, g.th).re, at);
    if (p.v === 'im') return near(p, P(g.r, g.th).im, at);
    let z;
    if (p.v === 'mul') z = mul(P(g.I, g.Ia), P(g.r, g.th));
    else if (p.v === 'div') z = div(P(g.V, g.pv), P(g.r, g.th));
    else {
      const Z = div(mul(C(g.R, g.XL), C(0, -g.XC)), add(C(g.R, g.XL), C(0, -g.XC)));
      return near(p, { len: abs(Z), ang: ang(Z), I: g.V / abs(Z) }[g.ask], at);
    }
    near(p, g.ask === 'abs' ? abs(z) : ang(z), at);
  },
  'ee-cramer': (p, g, at) => {
    const sarrus = (M) => M[0][0] * M[1][1] * M[2][2] + M[0][1] * M[1][2] * M[2][0] + M[0][2] * M[1][0] * M[2][1] - M[0][2] * M[1][1] * M[2][0] - M[0][0] * M[1][2] * M[2][1] - M[0][1] * M[1][0] * M[2][2];
    if (p.v === 'det2') return near(p, g.M[0][0] * g.M[1][1] - g.M[1][0] * g.M[0][1], at);
    if (p.v === 'det3') return near(p, sarrus(g.M), at);
    // Solve the mesh equations by elimination, then read the current asked for.
    const n = g.M.length, A = g.M.map((row, i) => [...row, g.E[i]]);
    for (let c = 0; c < n; c++) for (let r = c + 1; r < n; r++) { const f = A[r][c] / A[c][c]; for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]; }
    const x = new Array(n).fill(0);
    for (let r = n - 1; r >= 0; r--) { let s = A[r][n]; for (let k = r + 1; k < n; k++) s -= A[r][k] * x[k]; x[r] = s / A[r][r]; }
    near(p, x[g.k], at);
  },
  'ee-dvdt': (p, g, at) => near(p, { iC: g.C * 1e-6 * g.rate * 1000, vL: g.L * g.rate, ramp: g.C * 1e-6 * (g.v2 - g.v1) / (g.ms / 1000) * 1000, kick: g.L / 1000 * g.I / (g.ms / 1000),
    time: g.dV * g.C * 1e-6 / (g.mA / 1000) * 1000, cap: TAU * g.f * g.C * 1e-6 * g.V * Math.SQRT2 * 1000, coil: TAU * g.f * g.L * g.I }[p.v], at),
  'ee-area': (p, g, at) => {
    const sum = (f) => (g.list || []).reduce((s, x) => s + f(x), 0);
    near(p, { avg: 0.637 * g.pk, rms: 0.707 * g.pk, peak: g.rms / 0.707, kWh: sum(([a, h]) => a * h), Ah: sum(([a, h]) => a * h), mins: sum(([P, m]) => P * m / 60),
      avgP: sum(([P, m]) => P * m) / sum(([, m]) => m), ramp: g.P * (g.t1 / 2 + g.t2) }[p.v], at);
  },
  'ee-first-order': (p, g, at) => near(p, { rc: g.R * 1000 * g.C * 1e-6 * 1000, rl: g.L / g.R * 1000, chg1: g.V * (1 - Math.exp(-g.n)), dec1: g.V * Math.exp(-g.n),
    chg: g.V * (1 - Math.exp(-g.ms / (g.R * g.C))), dec: g.V * Math.exp(-g.ms / (g.R * g.C)), coil: g.V / g.R * (1 - Math.exp(-g.ms / 1000 * g.R / g.L)),
    zeta: g.R / 2 * Math.sqrt(g.C * 1e-6 / (g.L / 1000)), Rc: 2 * Math.sqrt(g.L / 1000 / (g.C * 1e-6)) }[p.v], at),
  'ee-laplace': (p, g, at) => near(p, { tau: g.R * g.C, read: g.T, pole: 1000 / g.a, table: g.V * Math.exp(-g.a * g.t), sL: TAU * g.f * g.L / 1000, sC: 1 / (TAU * g.f * g.C * 1e-6),
    A: g.V / g.a, B: -g.V / g.a, rc: g.V * (1 - Math.exp(-g.t / (g.R * g.C / 1000))), rl: g.V / g.R * (1 - Math.exp(-g.R / g.L * g.ms / 1000)) }[p.v], at),
  'ee-thd': (p, g, at) => {
    const sq = (g.h || []).reduce((s, x) => s + x * x, 0);
    near(p, { freq: g.n * g.f, thd: Math.sqrt(sq) / g.I1 * 100, hrms: Math.sqrt(sq), total: Math.sqrt(g.I1 ** 2 + sq), missing: Math.sqrt((g.thd / 100 * g.I1) ** 2 - g.I5 ** 2) }[p.v], at);
  },
  'ee-opamp': (p, g, at) => {
    const G = g.inv ? -g.Rf / g.R1 : 1 + g.Rf / g.R1;
    near(p, { gain: G, out: G * g.Vin, Rf: (g.gain - 1) * g.R1, max: g.rail / Math.abs(G) * 1000, clip: Math.max(-g.rail, Math.min(g.rail, G * g.Vin)) }[p.v], at);
  },
  'ee-4-20': (p, g, at) => {
    const val = (mA) => g.lo + (mA - 4) / 16 * (g.hi - g.lo), mA = (v) => 4 + 16 * (v - g.lo) / (g.hi - g.lo);
    near(p, { val: val(g.I), mA: g.v != null && mA(g.v), V: g.I / 1000 * 250, Vval: val(g.V / 250 * 1000), valV: g.v != null && mA(g.v) / 1000 * 250 }[p.v], at);
  },
  'ee-closed-loop': (p, g, at) => near(p, { cl: g.G / (1 + g.G * g.H), out: g.S * g.K / (1 + g.K), err: g.S / (1 + g.K), pct: 100 / (1 + g.K), series: g.G1 * g.G2 / (1 + g.G1 * g.G2 * g.H),
    halve: g.S * g.K / (1 + g.K) - g.S * g.K / 2 / (1 + g.K / 2), Kfor: 100 / g.e - 1 }[p.v], at),
  'ee-zn': (p, g, at) => {
    const Tu = g.Tu != null ? g.Tu : g.span / (g.n - 1), Kp = 0.6 * g.Ku;
    near(p, { Kp, Ti: Tu / 2, Td: Tu / 8, Ki: Kp / (Tu / 2), Kd: Kp * Tu / 8 }[p.v], at);
  },
  'ee-per-unit': (p, g, at) => {
    const zb = (kV, S) => kV * kV / S;
    near(p, { zb: zb(g.kV, g.S) * (p.unit === 'mΩ' ? 1000 : 1), pu: g.ohm / g.zb, back: g.pu * g.zb, line: g.ohm / zb(g.kV, g.S), tot: g.ohm / zb(g.kV, g.S) + g.z / 100,
      ohm: (g.ohm / zb(g.kV, g.S) + g.z / 100) * zb(g.lo, g.S) * 1000, rebase: g.old * zb(g.kV, g.So) / zb(g.kV, g.Sn) }[p.v], at);
  },
  'ee-fault-level': (p, g, at) => {
    const Z = g.GF ? g.S / g.GF + g.pl + g.z / 100 : 0;
    near(p, { times: 100 / g.z, pu: 1 / g.Z, base: g.S * 1e6 / (R3 * g.kV * 1000), tx: g.S / (R3 * g.kV) * 100 / g.z, level: g.list && g.S / g.list.reduce((a, b) => a + b, 0),
      kA: g.FL / (R3 * g.kV), chainMVA: g.S / Z, chain: g.S / (R3 * g.kV) / Z }[p.v], at);
  },
  'ee-idmt': (p, g, at) => {
    const SI = (M) => 0.14 / (M ** 0.02 - 1), prim = (r) => r.rs * r.a / r.b;
    near(p, { M: g.F / g.set, tms: g.tms * g.t1, ct: g.F * g.b / g.a / g.rs, time: g.tms * SI(g.F / g.set), ctTime: g.tms * SI(g.F * g.b / g.a / g.rs),
      race: g.fd && g.Ti * SI(g.F / prim(g.ic)) - g.Tf * SI(g.F / prim(g.fd)) }[p.v], at);
  },
  'ee-it-fault': (p, g, at) => near(p, { I: g.V / g.Z, Zmax: g.V / g.In, cable: g.V / (2 * g.L * g.r / 1000) }[p.v], at),
  'ee-grading': (p, g, at) => {
    // The curve read to 3 places, as the working reads it, so a TMS on a step's edge rounds the same way.
    const SI = (M) => Math.round(0.14 / (M ** 0.02 - 1) * 1000) / 1000, step = (x) => Math.round(Math.ceil(x / 0.05 - 1e-9) * 0.05 * 100) / 100;
    if (p.v === 'need') return near(p, g.TA * g.t1A + g.mg, at);
    if (p.v === 'tms') return near(p, step(g.need / g.t1B), at);
    const t1A = g.t1A != null ? g.t1A : SI(g.F / g.sA), t1B = g.t1B != null ? g.t1B : SI(g.F / g.sB), tA = g.TA * t1A, tms = step((tA + g.mg) / t1B);
    assert.ok(Math.abs(tms / 0.05 - Math.round(tms / 0.05)) < 1e-9 && tms * t1B - tA >= g.mg - 1e-9, at + ': graded');
    near(p, { tms: tms, tB: tms * t1B, gap: tms * t1B - tA }[g.ask], at);
  },
  'ee-max-demand': (p, g, at) => {
    const pin = g.out / g.eff, md = g.light + g.heat + g.sock * g.share + pin;
    near(p, { input: pin, conn: g.list && g.list.reduce((a, b) => a + b, 0), share: g.sock * g.share, md, conn2: g.light + g.heat + g.sock + pin,
      I3: md * 1000 / (R3 * g.V * g.pf), I1: (g.lt + g.shw + g.sk * g.sh) * 1000 / 230 }[p.v], at);
  },
  'ee-adiabatic': (p, g, at) => {
    const I = g.Zs ? 230 / g.Zs : g.I, S = (t) => Math.sqrt(I * I * t) / g.k;
    if (p.v === 'std') return near(p, [1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50].find((x) => x >= S(g.t) - 1e-9), at);
    near(p, { S: S(g.t), Szs: S(g.t), tmax: (g.k * g.S / I) ** 2 }[p.v], at);
  },
  'ee-mtbf': (p, g, at) => near(p, { fail: g.N * g.h / g.m, mtbf: g.N * 8760 * g.Y / g.F, years: g.m / 8760, gap: g.m / g.N / 24, spares: g.N * 8760 / g.m * g.Y }[p.v], at),
};
// The ME180 skills (Ready for ME180): worked out again in tests/drill-me180/, by other routes where there is one.
for (const list of [againMaths, againMech, againElec]) for (const [id, fn] of Object.entries(list)) again[id] = (p, g, at) => near(p, fn(p, g), at);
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

test('reading typed algebra: the ways he might write it, and what is not algebra in x', () => {
  const two = { '2,0': 2, '1,0': -3 };
  for (const t of ['2x²−3x', '2x^2-3x', '2*x^2 - 3*x', 'x(2x-3)', '(2x−3)x', '2x·x − 3x', '2x×x-3x', '-3x+2x^2']) assert.deepEqual({ ...D.readExpr(t).poly }, two, t);
  assert.deepEqual({ ...D.readExpr('(x+1)/2').poly }, { '1,0': 0.5, '0,0': 0.5 }, 'dividing by a number');
  assert.deepEqual({ ...D.readExpr('(x+h)^3-x^3', ['x', 'h']).poly }, { '2,1': 3, '1,2': 3, '0,3': 1 });
  for (const bad of ['y', '2x+', 'x^', '((x)', 'x^10', '1/x', 'x²²', 'print(x)']) assert.ok(D.readExpr(bad).bad, bad);
  assert.ok(D.readExpr('xh').bad, 'h is a letter only where the problem uses it');
  assert.ok(D.readExpr('   ').empty);
});

test('algebra answers: the same amount in an unfinished form is said, not marked wrong', () => {
  const find = (id, L, ok) => { for (let seed = 1; seed < 500; seed++) { const p = D.make(id, L, D.rng(seed)); if (ok(p)) return p; } assert.fail('no ' + id); };
  const say = (t, p) => { const r = D.grade(t, p); return r.state === 'form' ? r.say : r.state; };
  // Expanding (x + 9)²: brackets left, like terms left, then right in any order.
  const sq = find('alg-expand', 2, (p) => p.key === 'x^2+18x+81');
  assert.match(say('(x+9)^2', sq), /multiply out the brackets/);
  assert.match(say('(x+9)(x+9)', sq), /multiply out the brackets/);
  assert.match(say('x^2+9x+9x+81', sq), /collect the like terms/);
  assert.equal(say('81+18x+x²', sq), 'right');
  assert.equal(say('x^2+81', sq), 'wrong');
  // The step calculus is built on: (x + h)² − x² with h a letter too.
  const h = find('alg-expand', 3, (p) => p.v === 'h2-diff');
  assert.equal(say('h^2+2xh', h), 'right');
  assert.match(say('x^2+2xh+h^2-x^2', h), /collect the like terms/);
  assert.match(say('h(2x+h)', h), /multiply out the brackets/);
  // A common factor: not taken out, only partly taken out, and done.
  const cf = find('alg-factor', 2, (p) => p.key === '4x(5x-6)');
  assert.match(say('20x^2-24x', cf), /take the common factor outside a bracket/);
  for (const part of ['2x(10x-12)', '4(5x^2-6x)', 'x(20x-24)']) assert.match(say(part, cf), /still has a common factor/, part);
  assert.equal(say('4x(5x-6)', cf), 'right');
  assert.equal(say('(5x-6)4x', cf), 'right');
  // A quadratic: two brackets in either order; a number taken out first, then split.
  const q = find('alg-quad', 3, (p) => p.key === '4(x-2)(x-2)');
  assert.match(say('4x^2-16x+16', q), /write it as two brackets/);
  assert.match(say('4(x^2-4x+4)', q), /split the bracket into two/);
  assert.match(say('(2x-4)(2x-4)', q), /still has a common factor/);
  for (const ok of ['4(x-2)(x-2)', '4(x-2)^2', '4(x−2)²']) assert.equal(say(ok, q), 'right', ok);
  const d = find('alg-quad', 2, (p) => p.key === '(x+9)(x-9)');
  assert.equal(say('(x-9)(x+9)', d), 'right');
  assert.match(say('x^2-81', d), /write it as two brackets/);
});

test('the sets: All topics is every group; Ready for calculus is five topics, each mixed evenly', () => {
  assert.deepEqual([...D.sets.map((x) => x.id)], ['all', 'calculus', 'me180', 'ee']);
  assert.equal(D.sets[0].groups, D.groups);
  const calc = D.sets[1];
  assert.equal(calc.title, 'Ready for calculus');
  assert.deepEqual([...calc.groups.map((g) => g.title)], ['Fractions and negative numbers', 'Powers', 'Algebra', 'Gradient and functions', 'Trigonometry']);
  const ids = calc.groups.flatMap((g) => g.skills.map((s) => s.id));
  assert.equal(new Set(ids).size, ids.length, 'a skill in one topic only');
  for (const id of ids) assert.ok(D.skill(id), id);
  for (const id of ['pow-x', 'alg-expand', 'alg-factor', 'alg-quad', 'fn-eval', 'fn-slope', 'trig-unit', 'trig-wave']) assert.ok(ids.includes(id), id);
  // Nine fraction and negative skills with the three gradient ones: by this set's topics about half
  // each; by All topics' groups (fractions, negatives, equations) about a third each.
  const num = calc.groups[0].skills.map((s) => s.id), grad = calc.groups[3].skills.map((s) => s.id), both = [...num, ...grad];
  const share = (setId) => { const R = D.rng(7); let last = null, n = 0; for (let i = 0; i < 12000; i++) { last = D.pick(both, last, R, setId); if (grad.includes(last)) n++; } return n / 12000; };
  const c = share('calculus'), a = share('all');
  assert.ok(c > 0.45 && c < 0.55, 'calculus: gradient about half, ' + c);
  assert.ok(a > 0.28 && a < 0.39, 'all: gradient about a third, ' + a);
  assert.equal(D.pick(both, null, D.rng(3), 'no-such-set') !== null, true, 'an unknown set mixes as All topics');
});

test('Ready for ME180: twelve lessons in order, each with skills that exist, every new skill in its lesson', () => {
  const me = D.sets.find((x) => x.id === 'me180');
  assert.equal(me.title, 'Ready for ME180');
  assert.deepEqual([...me.groups.map((g) => g.title)], ['1 Algebra', '2 Trigonometry, circles and solids', '3 Statistics', '4 Calculus',
    '5 Forces, moments and stress', '6 Motion, energy and power', '7 Liquids: thrust, floating and flow', '8 Heat and gases',
    '9 DC networks, Kirchhoff and diodes', '10 Capacitors and the charging curve', '11 Magnetism, induction and machines',
    '12 AC: sine waves, phasors and the power supply']);
  for (const g of me.groups) {
    assert.ok(g.skills.length > 0, g.title + ' has skills');
    for (const s of g.skills) assert.ok(D.skill(s.id), s.id);
  }
  const ids = me.groups.flatMap((g) => g.skills.map((s) => s.id));
  assert.equal(new Set(ids).size, ids.length, 'a skill in one lesson only');
  // Every skill of the three ME180 groups is in the set, and in the lesson it drills.
  const lessonOf = (id) => me.groups.findIndex((g) => g.skills.some((s) => s.id === id)) + 1;
  const mine = D.groups.filter((g) => g.id.startsWith('me-')).flatMap((g) => g.skills.map((s) => s.id));
  assert.equal(mine.length, 48);
  for (const id of mine) assert.ok(lessonOf(id) > 0, id + ' is in a lesson');
  const expect = { 'me-log-form': 1, 'me-arc': 2, 'me-skew': 3, 'me-defint': 4, 'me-rivet': 5, 'me-forge': 6, 'me-flow': 7, 'me-held': 8,
    'me-two-src': 9, 'me-rc': 10, 'me-emf': 11, 'me-phasor': 12, 'pow-laws': 1, 'trig-rad': 2, 'el-series': 9, 'trig-wave': 12, 'ac-rms': 12 };
  for (const [id, n] of Object.entries(expect)) assert.equal(lessonOf(id), n, id);
  // Each lesson as likely as any other, whatever its number of skills.
  const R = D.rng(11), hits = new Array(13).fill(0);
  let last = null;
  for (let i = 0; i < 24000; i++) { last = D.pick(ids, last, R, 'me180'); hits[lessonOf(last)]++; }
  for (let n = 1; n <= 12; n++) assert.ok(hits[n] > 1600 && hits[n] < 2400, 'lesson ' + n + ': ' + hits[n]);
});

test('Electrical engineering: Module 1 practises its own skills; a conversion is answered in the unit it asks for', () => {
  const ee = D.sets.find((x) => x.id === 'ee');
  assert.equal(ee.title, 'Electrical engineering');
  assert.deepEqual([...ee.groups.map((g) => g.id)], ['ee-m1', 'ee-m2', 'ee-m3', 'ee-m4', 'ee-m5', 'ee-m6', 'ee-m7', 'ee-m8', 'ee-m9', 'ee-m10', 'ee-m11', 'ee-m12',
    'ee-m13', 'ee-m14', 'ee-m15', 'ee-m16']);
  for (const s of ee.groups[0].skills) assert.ok(D.skill(s.id), s.id);
  for (const id of ['ee-charge', 'ee-volt', 'ee-prefix', 'ee-ohm', 'ee-cond', 'ee-power', 'ee-kwh', 'ee-eff']) assert.ok(ee.groups[0].skills.some((s) => s.id === id), id);
  // 4.7 kΩ in Ω: 4700 is right; "4.7 kΩ" typed back is the question's figure, not a conversion.
  let p = null;
  for (let seed = 1; seed < 400 && !p; seed++) { const q = D.make('ee-prefix', 1, D.rng(seed)); if (q.v === 'k>' && q.unit === 'Ω') p = q; }
  assert.ok(p, 'a kΩ to Ω problem');
  const k = p.g.v;
  assert.equal(D.grade(String(k * 1000), p).state, 'right');
  assert.equal(D.grade(k * 1000 + ' Ω', p).state, 'right');
  assert.equal(D.grade(k + ' kΩ', p).state, 'unreadable', 'typed back in kΩ');
  // Any other skill takes the answer in another prefix: 0.5 A or 500 mA.
  const o = D.make('ee-ohm', 3, D.rng(11));
  if (o.unit === 'mA') assert.equal(D.grade(String(o.value / 1000) + ' A', o).state, 'right', o.q);
  // Steps are the How to explain kind: the VIR triangle for Ohm's law, never "both sides".
  for (let seed = 1; seed < 80; seed++) for (let L = 1; L <= 3; L++) {
    const q = D.make('ee-ohm', L, D.rng(seed));
    assert.ok(q.steps.some((x) => /triangle/.test(x)), q.q);
    assert.ok(!q.steps.some((x) => /both sides/.test(x)), q.q);
  }
});

test('Electrical engineering, Modules 2 to 4: each module its skills in order, worked the How to explain way', () => {
  const ee = D.sets.find((x) => x.id === 'ee');
  const mods = Object.fromEntries(ee.groups.map((g) => [g.id, [g.title, [...g.skills.map((s) => s.id)]]]));
  assert.deepEqual(mods['ee-m2'], ['Module 2: DC networks', ['el-series', 'el-parallel', 'ee-divider', 'me-sp-net', 'ee-kirchhoff', 'me-int-r', 'ee-fault']]);
  assert.deepEqual(mods['ee-m3'], ['Module 3: Electromagnetism', ['me-flux', 'ee-mmf', 'me-perm', 'me-force', 'ee-induced', 'ee-stored-coil', 'ee-stored', 'me-cap-comb', 'ee-tau']]);
  assert.deepEqual(mods['ee-m4'], ['Module 4: AC fundamentals', ['ee-coil', 'trig-wave', 'ee-freq', 'me-sine-eq', 'ac-rms', 'ee-factors', 'ee-phase']]);
  const ids = ee.groups.flatMap((g) => g.skills.map((s) => s.id));
  assert.equal(new Set(ids).size, ids.length, 'a skill in one module only');
  // The new skills, each in its topic on All topics.
  const fresh = { 'ee-net': ['ee-divider', 'ee-kirchhoff', 'ee-fault'], 'ee-em': ['ee-mmf', 'ee-induced', 'ee-stored-coil', 'ee-stored', 'ee-tau'], 'ee-ac': ['ee-coil', 'ee-freq', 'ee-factors', 'ee-phase'] };
  const titles = { 'ee-net': 'DC networks', 'ee-em': 'Electromagnetism', 'ee-ac': 'AC fundamentals' };
  for (const [gid, list] of Object.entries(fresh)) {
    const g = D.groups.find((x) => x.id === gid);
    assert.equal(g.title, titles[gid]);
    assert.deepEqual([...g.skills.map((s) => s.id)], list);
  }
  // Ohm's law always by the triangle, never "both sides"; a triangle only on single values, never
  // on a product or power; supplies DC or single-phase only, never 400, 415, 440 or 115 V.
  const ohm = /(^|[\s:(])(I|R|r) = V ÷|(^|[\s:])V = I ×|(^|[\s:])V_\w+ = I ×|I_\w+ = V_?\w* ÷/;
  for (const id of [...Object.values(fresh).flat(), 'el-series', 'me-sp-net', 'me-int-r']) for (let L = 1; L <= 3; L++) for (let seed = 1; seed <= 120; seed++) {
    const p = D.make(id, L, D.rng(seed * 4099 + L)), at = `${id} L${L} seed ${seed}: ${p.q}`;
    for (const x of p.steps) {
      assert.doesNotMatch(x, /both sides/, at);
      if (ohm.test(x)) assert.match(x, /triangle/, at + ' | ' + x);
      if (/triangle/.test(x)) assert.doesNotMatch(x, /½|²|Blv|NI ÷|360/, at + ' | ' + x);
    }
    if (/supply|mains/.test(p.q)) assert.doesNotMatch(p.q, /\b(400|415|440|115) V\b/, at);
  }
  // An answer in another prefix counts: a time constant in ms typed in seconds.
  let t = null;
  for (let seed = 1; seed < 300 && !t; seed++) { const q = D.make('ee-tau', 1, D.rng(seed)); if (q.unit === 'ms' && q.value >= 1) t = q; }
  assert.ok(t, 'a time constant in ms');
  assert.equal(D.grade(String(t.value / 1000) + ' s', t).state, 'right', t.q);
  // A meter on a faulty loop: across an open resistor the whole supply, across a short 0 V.
  let open = null, short = null;
  for (let seed = 1; seed < 600 && !(open && short); seed++) {
    const q = D.make('ee-fault', 1, D.rng(seed));
    if (q.g.meter === 'V' && q.g.across === q.g.at) { if (q.g.fault === 'open') open = q; else short = q; }
  }
  assert.ok(open && short, 'both faults turn up');
  assert.equal(open.value, open.g.V, open.q);
  assert.equal(short.value, 0, short.q);
});

test('Electrical engineering, Modules 5 to 8: each module its skills in order, worked the How to explain way', () => {
  const ee = D.sets.find((x) => x.id === 'ee');
  const mods = Object.fromEntries(ee.groups.map((g) => [g.id, [g.title, [...g.skills.map((s) => s.id)]]]));
  assert.deepEqual(mods['ee-m5'], ['Module 5: Single-phase AC', ['ee-civil', 'ac-xl', 'ac-xc', 'ac-z', 'me-rc-ac', 'ee-par-ac', 'ee-resonance', 'ac-pf', 'ee-pfc']]);
  assert.deepEqual(mods['ee-m6'], ['Module 6: Circuit theorems', ['ee-twoloop', 'ee-mesh', 'ee-nodal', 'ee-superpos', 'ee-thevenin', 'ee-ydelta', 'ee-jz', 'ee-damping']]);
  assert.deepEqual(mods['ee-m7'], ['Module 7: Three-phase', ['ee-3ph-gen', 'ac-3ph-line', 'ac-3ph-power', 'ee-neutral', 'ee-wattmeter']]);
  assert.deepEqual(mods['ee-m8'], ['Module 8: Materials and cables', ['ee-resistivity', 'ee-tempco', 'ee-dielectric', 'ee-hysteresis', 'ee-derate', 'ee-ageing']]);
  const ids = ee.groups.flatMap((g) => g.skills.map((s) => s.id));
  assert.equal(new Set(ids).size, ids.length, 'a skill in one module only');
  // The new skills, each in its topic on All topics.
  const fresh = { 'ee-1ph': ['ee-civil', 'ee-par-ac', 'ee-resonance', 'ee-pfc'], 'ee-thm': ['ee-twoloop', 'ee-mesh', 'ee-nodal', 'ee-superpos', 'ee-thevenin', 'ee-ydelta', 'ee-jz', 'ee-damping'],
    'ee-3ph': ['ee-3ph-gen', 'ee-neutral', 'ee-wattmeter'], 'ee-mat': ['ee-resistivity', 'ee-tempco', 'ee-dielectric', 'ee-hysteresis', 'ee-derate', 'ee-ageing'] };
  const titles = { 'ee-1ph': 'Single-phase AC', 'ee-thm': 'Circuit theorems', 'ee-3ph': 'Three-phase', 'ee-mat': 'Materials and cables' };
  for (const [gid, list] of Object.entries(fresh)) {
    const g = D.groups.find((x) => x.id === gid);
    assert.equal(g.title, titles[gid]);
    assert.deepEqual([...g.skills.map((s) => s.id)], list);
  }
  // Ohm's law always by the triangle (with X or Z in R's place), never "both sides"; a triangle only on
  // single values; single-phase sums on 230 or 110 V, never 400, 415, 440 or 115 V; and never P = VI
  // on a three-phase supply. The reused skills are held to the same rules.
  const single = [...fresh['ee-1ph'], 'ac-xl', 'ac-xc', 'ac-z', 'me-rc-ac', 'ac-pf'], three = [...fresh['ee-3ph'], 'ac-3ph-line', 'ac-3ph-power'];
  const ohm = /(^|[\s:(])(I|R|r) = V ÷|(^|[\s:])V = I ×|(^|[\s:])I(_\w+)? = [\d.]+ ÷ [\d.]+ = /;
  for (const id of [...Object.values(fresh).flat(), ...single.slice(4), ...three.slice(3)]) for (let L = 1; L <= 3; L++) for (let seed = 1; seed <= 120; seed++) {
    const p = D.make(id, L, D.rng(seed * 4099 + L)), at = `${id} L${L} seed ${seed}: ${p.q}`;
    for (const x of p.steps) {
      assert.doesNotMatch(x, /both sides/, at);
      if (ohm.test(x)) assert.match(x, /triangle/, at + ' | ' + x);
      if (/Cover \S+ in the (\w+ )?triangle/.test(x)) assert.doesNotMatch(x, /½|²|√|π|ζ/, at + ' | ' + x);
      if (three.includes(id)) assert.doesNotMatch(x, /P = V ?I\b|P = V ×|P sits over V/, at + ' | ' + x);
    }
    if (single.includes(id)) assert.doesNotMatch(p.q, /\b(400|415|440|115) V\b/, at);
    if (id === 'ee-resistivity') assert.match(p.q, /1\.72 × 10\^\{−8\}|2\.82 × 10\^\{−8\}/, at + ': the resistivity is given');
    if (id === 'ee-tempco') assert.match(p.q, /0\.0039 per °C/, at + ': α is given');
  }
  const find = (id, L, ok) => { for (let seed = 1; seed < 800; seed++) { const q = D.make(id, L, D.rng(seed)); if (ok(q)) return q; } return null; };
  // CIVIL: a capacitor's current leads (+90°), a coil's lags (−90°).
  const cap = find('ee-civil', 1, (q) => q.v === 'phase' && q.g.cap), coil = find('ee-civil', 1, (q) => q.v === 'phase' && !q.g.cap);
  assert.ok(cap && coil, 'both components turn up');
  assert.equal(cap.value, 90, cap.q); assert.equal(coil.value, -90, coil.q);
  assert.equal(D.grade('-90', coil).state, 'right', coil.q);
  // A battery being charged reads negative, and a minus sign typed is read.
  const charged = find('ee-twoloop', 3, (q) => q.g.ask === 'I2' && q.value < 0);
  assert.ok(charged, 'a battery on charge');
  assert.equal(D.grade(String(charged.value), charged).state, 'right', charged.q);
  assert.ok(charged.steps.some((x) => /being charged/.test(x)), charged.q);
  // Damping is named from ζ.
  const over = find('ee-damping', 2, (q) => q.v === 'z' && q.value > 1.05), under = find('ee-damping', 1, (q) => q.v === 'z' && q.value < 0.95);
  assert.ok(over && under, 'both kinds of damping turn up');
  assert.match(over.steps[over.steps.length - 1], /overdamped/); assert.match(under.steps[under.steps.length - 1], /underdamped/);
  // An answer in another prefix counts: a core's resistance in mΩ typed in Ω.
  const mr = find('ee-resistivity', 2, (q) => q.v === 'mR');
  assert.ok(mr, 'an answer in mΩ');
  assert.equal(D.grade(String(mr.value / 1000) + ' Ω', mr).state, 'right', mr.q);
  // The three phase voltages of a balanced supply add to zero.
  for (let seed = 1; seed < 40; seed++) {
    const q = D.make('ee-3ph-gen', 2, D.rng(seed)), g = q.g, v = [0, 1, 2].map((k) => g.pk * Math.sin((g.th - 120 * k) * Math.PI / 180));
    assert.ok(Math.abs(v[0] + v[1] + v[2]) < 1e-9, q.q);
  }
});

test('Electrical engineering, Modules 9 to 12: each module its skills in order, worked the How to explain way', () => {
  const ee = D.sets.find((x) => x.id === 'ee');
  const mods = Object.fromEntries(ee.groups.map((g) => [g.id, [g.title, [...g.skills.map((s) => s.id)]]]));
  assert.deepEqual(mods['ee-m9'], ['Module 9: Transformers', ['ee-reluctance', 'ee-tx-emf', 'tx-ratio', 'ee-tx-reflect', 'ee-tx-eff', 'ee-vector', 'ee-ct']]);
  assert.deepEqual(mods['ee-m10'], ['Module 10: Machines and drives', ['ee-sync-speed', 'ee-slip', 'ee-starting', 'ee-vf', 'ee-dc-motor', 'ee-alternator']]);
  assert.deepEqual(mods['ee-m11'], ['Module 11: Power electronics', ['ee-zener', 'ee-switch-loss', 'ee-phase-time', 'ee-rectifier', 'ee-dcdc']]);
  assert.deepEqual(mods['ee-m12'], ['Module 12: Digital systems', ['ee-binary', 'ee-twos', 'ee-adder', 'ee-counter']]);
  const ids = ee.groups.flatMap((g) => g.skills.map((s) => s.id));
  assert.equal(new Set(ids).size, ids.length, 'a skill in one module only');
  // The new skills, each in its topic on All topics.
  const fresh = { 'ee-tx': ['ee-reluctance', 'ee-tx-emf', 'ee-tx-reflect', 'ee-tx-eff', 'ee-vector', 'ee-ct'], 'ee-mach': mods['ee-m10'][1], 'ee-pe': mods['ee-m11'][1], 'ee-dig': mods['ee-m12'][1] };
  const titles = { 'ee-tx': 'Transformers', 'ee-mach': 'Machines and drives', 'ee-pe': 'Power electronics', 'ee-dig': 'Digital systems' };
  for (const [gid, list] of Object.entries(fresh)) {
    const g = D.groups.find((x) => x.id === gid);
    assert.equal(g.title, titles[gid]);
    assert.deepEqual([...g.skills.map((s) => s.id)], list);
  }
  // Ohm's law by the triangle, never "both sides"; a triangle only on three single values, never on a
  // product, a power, a root or a constant; never P = VI or a single-phase current on a 400, 440 or 115 V
  // supply; µ0 given wherever a reluctance is worked from sizes; nothing about any boat or the sea.
  const ohm = /(^|[\s:(])(I|R|r) = V ÷|(^|[\s:])V = I ×|(^|[\s:])I(_\w+)? = [\d.]+ ÷ [\d.]+ = /;
  const big = /\b(380|400|415|440|460|690|115|3300|6600|11 ?000) V\b/;
  for (const id of [...Object.values(fresh).flat(), 'tx-ratio']) for (let L = 1; L <= 3; L++) for (let seed = 1; seed <= 120; seed++) {
    const p = D.make(id, L, D.rng(seed * 4099 + L)), at = `${id} L${L} seed ${seed}: ${p.q}`, all = [p.q, ...p.steps].join(' | ');
    for (const x of p.steps) {
      assert.doesNotMatch(x, /both sides/, at);
      if (ohm.test(x)) assert.match(x, /triangle/, at + ' | ' + x);
      if (/Cover \S+ in the (\w+ )?triangle/.test(x)) assert.doesNotMatch(x.split(':')[0], /½|²|√|π|4\.44|120 ×/, at + ' | ' + x);
    }
    if (big.test(p.q)) {
      assert.doesNotMatch(all, /P = V ?I\b|P = V ×|I = [PS] ÷ V\b|I = [PS] ÷ \(V |V_p I_p/, at);
      assert.doesNotMatch(p.q, /single-phase/, at);
    }
    assert.doesNotMatch(all, /\b(boat|ship|ships|submarine|navy)\b|at sea/i, at);
    if (id === 'ee-reluctance' && /iron/.test(p.q) && p.v !== 'ratio') assert.match(p.q, /µ0 = 4π × 10\^\{−7\} H\/m/, at + ': µ0 is given');
  }
  const find = (id, L, ok) => { for (let seed = 1; seed < 2000; seed++) { const q = D.make(id, L, D.rng(seed)); if (ok(q)) return q; } return null; };
  // A 440 V to 115 V transformer turns up only as a plain step-down: ratios and impedance, no current or power on either supply.
  const step = find('ee-tx-reflect', 2, (q) => q.g.V1 === 440);
  assert.ok(step && step.v === 'Zv', step && step.q);
  const tx3 = find('tx-ratio', 3, (q) => q.g.Vp === 440);
  assert.ok(tx3 && /three-phase/.test(tx3.q) && tx3.steps.some((x) => /√3/.test(x)), tx3 && tx3.q);
  // Star-delta: a third of DOL's current and torque.
  const sd = find('ee-starting', 1, (q) => q.v === 'Isd');
  assert.ok(Math.abs(sd.value - sd.g.k * sd.g.FLC / 3) < 0.05, sd.q);
  // The clock: Dyn11 is 330°, so its LV leads by 30°; Dyn1's LV lags by 30°.
  const d11 = find('ee-vector', 1, (q) => q.v === 'angle' && q.g.h === 11), s11 = find('ee-vector', 2, (q) => q.v === 'signed' && q.g.h === 11), s1 = find('ee-vector', 2, (q) => q.v === 'signed' && q.g.h === 1);
  assert.equal(d11.value, 330, d11.q); assert.equal(s11.value, 30, s11.q); assert.equal(s1.value, -30, s1.q);
  assert.equal(D.grade('-30', s1).state, 'right', s1.q);
  // Two's complement: −5 is 1111 1011.
  const m5 = find('ee-twos', 2, (q) => q.g.n === 5);
  assert.equal(m5.answer, '1111 1011', m5.q);
  // Patterns typed the ways he might: in fours or not, with 0b, 0x or h, in either case.
  for (const t of ['1111 1011', '11111011', '0b11111011', '1111_1011']) assert.equal(D.grade(t, m5).state, 'right', t);
  assert.equal(D.grade('1111 1010', m5).state, 'wrong');
  assert.match(D.grade('251', m5).say, /binary/, 'a decimal number is said, not marked wrong');
  const pos = find('ee-binary', 1, (q) => q.v === 'd2b' && q.value < 64);
  assert.match(D.grade(pos.key.replace(/^0+/, ''), pos).say, /8 bits/, 'the right value short of 8 bits is said: ' + pos.q);
  const hx = find('ee-binary', 2, (q) => q.v === 'd2h' && /[A-F]/.test(q.answer));
  for (const t of [hx.answer, hx.answer.toLowerCase(), '0x' + hx.answer, hx.answer + 'h', '0' + hx.answer]) assert.equal(D.grade(t, hx).state, 'right', t);
  assert.match(D.grade('3G', hx).say, /hex/);
  assert.equal(D.grade('', hx).state, 'empty');
  // A carry out is asked as 0 or 1, and the 8-bit sum leaves it out.
  const c8 = find('ee-adder', 2, (q) => q.v === 'cout8' && q.value === 1);
  assert.ok(c8.g.a + c8.g.b > 255, c8.q);
  const s8 = find('ee-adder', 2, (q) => q.v === 'sum8' && q.g.a + q.g.b > 255);
  assert.equal(parseInt(s8.key, 2), s8.g.a + s8.g.b - 256, s8.q);
});

test('Electrical engineering, Modules 13 to 16: each module its skills in order, worked the How to explain way', () => {
  const ee = D.sets.find((x) => x.id === 'ee');
  const mods = Object.fromEntries(ee.groups.map((g) => [g.id, [g.title, [...g.skills.map((s) => s.id)]]]));
  assert.deepEqual(mods['ee-m13'], ['Module 13: Engineering maths', ['ee-polar', 'ee-cramer', 'ee-dvdt', 'ee-area', 'ee-first-order', 'ee-laplace', 'ee-thd']]);
  assert.deepEqual(mods['ee-m14'], ['Module 14: Control and instrumentation', ['ee-opamp', 'ee-4-20', 'ee-closed-loop', 'ee-zn']]);
  assert.deepEqual(mods['ee-m15'], ['Module 15: Power systems', ['ee-per-unit', 'ee-fault-level', 'ee-idmt', 'ee-grading', 'ee-it-fault']]);
  assert.deepEqual(mods['ee-m16'], ['Module 16: Design and capstone', ['ee-max-demand', 'ee-adiabatic', 'ee-mtbf']]);
  const ids = ee.groups.flatMap((g) => g.skills.map((s) => s.id));
  assert.equal(new Set(ids).size, ids.length, 'a skill in one module only');
  // The new skills, each in its topic on All topics.
  const fresh = { 'ee-maths': mods['ee-m13'][1], 'ee-ctrl': mods['ee-m14'][1], 'ee-psys': mods['ee-m15'][1], 'ee-design': mods['ee-m16'][1] };
  const titles = { 'ee-maths': 'Engineering maths', 'ee-ctrl': 'Control and instrumentation', 'ee-psys': 'Power systems', 'ee-design': 'Design and capstone' };
  for (const [gid, list] of Object.entries(fresh)) {
    const g = D.groups.find((x) => x.id === gid);
    assert.equal(g.title, titles[gid]);
    assert.deepEqual([...g.skills.map((s) => s.id)], list);
  }
  // Ohm's law by the triangle (with Z, Zs or a 250 Ω resistor in R's place), never "both sides"; a
  // triangle only on three single values, never on a product, a power, a root or a constant; never
  // P = VI or a single-phase current on a 400 or 440 V supply; no 115 V; 60 Hz only "on many ships", never
  // at sea; every k value given as a "say" value; nothing about any boat or the Navy.
  const ohm = /(^|[\s:(])(I|R|V)(\(s\))? = (?!1 ÷)[\d.]+ ÷ [\d.]+ = |(^|[\s:])V = [\d.]+ × 250 = |I = 230 ÷/;
  for (const id of Object.values(fresh).flat()) for (let L = 1; L <= 3; L++) for (let seed = 1; seed <= 120; seed++) {
    const p = D.make(id, L, D.rng(seed * 4099 + L)), at = `${id} L${L} seed ${seed}: ${p.q}`, all = [p.q, ...p.steps].join(' | ');
    for (const x of p.steps) {
      assert.doesNotMatch(x, /both sides/, at);
      if (ohm.test(x)) assert.match(x, /triangle/, at + ' | ' + x);
      if (/Cover \S+ in the (\w+ )?triangle/.test(x)) assert.doesNotMatch(x.split(':')[0], /½|²|√|π|0\.14|e\^|0\.637|0\.707/, at + ' | ' + x);
    }
    if (/\b(400|440) V\b/.test(p.q)) assert.doesNotMatch(all, /P = V ?I\b|P = V ×|P sits over V|single-phase/, at);
    assert.doesNotMatch(all, /\b115 V\b/, at);
    assert.doesNotMatch(all, /\b(boat|submarine|navy)\b|at sea/i, at);
    assert.doesNotMatch(all.replace(/as on many ships/g, ''), /\bships?\b/, at + ': ships only as "on many ships"');
    if (/ships/.test(p.q)) assert.match(p.q, /60 Hz/, at);
    if (id === 'ee-adiabatic') assert.match(p.q, /Say k = \d+ for this conductor\./, at + ': k is given');
    if (/three-phase/.test(p.q) && /I = P ÷/.test(all)) assert.match(all, /√3/, at);
  }
  const find = (id, L, ok) => { for (let seed = 1; seed < 3000; seed++) { const q = D.make(id, L, D.rng(seed)); if (ok(q)) return q; } return null; };
  // Polar: multiply the lengths, add the angles; a capacitor's j part points down.
  const mul = find('ee-polar', 2, (q) => q.v === 'mul' && q.g.ask === 'ang');
  assert.ok(mul && Math.abs(mul.value - (mul.g.Ia + mul.g.th)) < 0.006, mul && mul.q);
  const capTh = find('ee-polar', 1, (q) => q.v === 'th' && q.g.b < 0);
  assert.ok(capTh.value < 0 && capTh.steps.some((x) => /points down/.test(x)), capTh.q);
  // The mesh grids: a 3 × 3 determinant is worked plus, minus, plus, and Cramer's rule divides by the grid's own.
  const d3 = find('ee-cramer', 2, (q) => q.v === 'det3');
  assert.match(d3.steps[d3.steps.length - 1], /plus, minus, plus/, d3.q);
  const c3 = find('ee-cramer', 3, (q) => q.v === 'cr3');
  assert.match(c3.steps[c3.steps.length - 1], /Divide by the grid's determinant/, c3.q);
  // Damping is named from ζ; a critically damped circuit needs R = 2√(L ÷ C).
  const under = find('ee-first-order', 3, (q) => q.v === 'zeta' && q.value < 0.95), over = find('ee-first-order', 3, (q) => q.v === 'zeta' && q.value > 1.05);
  assert.ok(under && over, 'both kinds of damping turn up');
  assert.match(under.steps[under.steps.length - 1], /underdamped: it rings/); assert.match(over.steps[over.steps.length - 1], /overdamped/);
  // Laplace: the cover-up rule's B is minus A.
  const B = find('ee-laplace', 2, (q) => q.v === 'B');
  assert.ok(B.value < 0 && Math.abs(B.value + B.g.V / B.g.a) < 0.006, B.q);
  assert.equal(D.grade(String(B.value), B).state, 'right', 'a minus sign typed is read');
  // THD: the harmonics add by their squares, never straight.
  const thd = find('ee-thd', 1, (q) => q.v === 'thd' && q.g.h[0] * 4 === q.g.h[1] * 3);
  assert.ok(thd && Math.abs(thd.value - 5 * thd.g.h[0] / 3 / thd.g.I1 * 100) < 0.06, thd && thd.q);
  // Op-amps: the output stops at the rail; an inverting gain is negative.
  const clip = find('ee-opamp', 3, (q) => q.v === 'clip' && Math.abs(q.value) === q.g.rail);
  assert.ok(clip && clip.steps.some((x) => /stops there/.test(x)), clip && clip.q);
  const inv = find('ee-opamp', 1, (q) => q.g.inv);
  assert.ok(inv.value < 0, inv.q);
  // 4–20 mA: 12 mA is half the range; 4 mA through 250 Ω is 1 V.
  const half = find('ee-4-20', 1, (q) => q.v === 'val' && q.g.I === 12);
  assert.equal(half.value, (half.g.lo + half.g.hi) / 2, half.q);
  const V = find('ee-4-20', 1, (q) => q.v === 'V');
  assert.ok(Math.abs(V.value - V.g.I / 4) < 0.006 && V.steps.some((x) => /Cover V in the triangle/.test(x)), V.q);
  // IDMT: about 3 s at ten times setting and TMS 1; a grading TMS is a step of 0.05 and keeps the margin.
  const ten = find('ee-idmt', 2, (q) => q.v === 'time' && q.g.F === 10 * q.g.set);
  assert.ok(ten && Math.abs(ten.value - ten.g.tms * 2.97) < 0.01, ten && ten.q);
  for (let seed = 1; seed < 200; seed++) {
    const q = D.make('ee-grading', 3, D.rng(seed));
    if (q.g.ask === 'tms') assert.ok(Math.abs(q.value * 20 - Math.round(q.value * 20)) < 1e-9, q.q);
    if (q.g.ask === 'gap') assert.ok(q.value >= q.g.mg - 0.005, q.q);
  }
  // Per unit: a nameplate moved onto another base is worked by ohms and back, then as the one-line formula.
  const rb = find('ee-per-unit', 3, (q) => q.v === 'rebase');
  assert.ok(rb.steps.some((x) => /Go to ohms/.test(x)) && /written another way/.test(rb.steps[rb.steps.length - 1]), rb.q);
  // A z% transformer lets through 100 ÷ z times full load.
  const tz = find('ee-fault-level', 1, (q) => q.v === 'times' && q.g.z === 5);
  assert.equal(tz.value, 20, tz.q);
  // The adiabatic size is the first standard size at or above the sum.
  const std = find('ee-adiabatic', 3, (q) => q.v === 'std');
  assert.ok([1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50].includes(std.value), std.q);
  // An MTBF in years is said not to be a service life.
  const yrs = find('ee-mtbf', 3, (q) => q.v === 'years');
  assert.match(yrs.steps[yrs.steps.length - 1], /not how long one drive lasts/, yrs.q);
  // Three-phase demand by √3; single-phase at unity power factor by the triangle.
  const i3 = find('ee-max-demand', 3, (q) => q.v === 'I3'), i1 = find('ee-max-demand', 3, (q) => q.v === 'I1');
  assert.ok(i3.steps.some((x) => /√3 × V_L × pf/.test(x)), i3.q);
  assert.ok(i1.steps.some((x) => /Cover I in the triangle\. P sits over V/.test(x)), i1.q);
});
