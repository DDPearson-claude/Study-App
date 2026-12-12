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

test('the menu: sixteen groups, every skill named once, with a rule or formula to show', () => {
  assert.equal(D.groups.length, 16);
  assert.deepEqual([...D.groups.slice(9).map((g) => g.id)], ['me-maths', 'me-mech', 'me-elec', 'ee-dc', 'ee-net', 'ee-em', 'ee-ac']);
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
  'tx-ratio': (p, g, at) => near(p, { Vs: g.Vp * g.Ns / g.Np, Ns: g.Np * g.Vs / g.Vp, Is: g.Ip * g.Vp / g.Vs, Ip: g.S * 1000 / g.Vp, 'Is-kVA': g.S * 1000 / g.Vs }[p.v], at),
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
  assert.deepEqual([...ee.groups.map((g) => g.id)], ['ee-m1', 'ee-m2', 'ee-m3', 'ee-m4']);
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
