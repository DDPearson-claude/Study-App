// Used by tests/drill.test.mjs.
// The answers of the ME180 maths skills worked out again from p.g, by other routes where there is one.
const D2R = Math.PI / 180, deg = (x) => x / D2R;
const simpson = (f, a, b, n = 200) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
const poly = (co) => (t) => co.reduce((s, [c, k]) => s + c * Math.pow(t, k), 0);
const d1 = (f, t, h = 1e-4) => (f(t + h) - f(t - h)) / (2 * h);
const d2 = (f, t, h = 1e-4) => (f(t + h) - 2 * f(t) + f(t - h)) / (h * h);
const expand = (xs, fs) => xs.flatMap((x, i) => Array(fs[i]).fill(x));
const meanOf = (xs, fs) => xs.reduce((s, x, i) => s + x * fs[i], 0) / fs.reduce((s, f) => s + f, 0);
export const wantOf = {
  'me-log-form': (p, g) => ({ eval: () => Math.log(g.N) / Math.log(g.b), 'find-x': () => Math.pow(g.b, g.k), 'solve-e': () => Math.log(g.N) / g.k, solve: () => Math.log(g.N) / (g.k * Math.log(g.a)) })[p.v](),
  'me-log-laws': (p, g) => g.terms.reduce((s, [c, A, sg]) => s + sg * c * Math.log(A), 0) / Math.log(g.b),
  'me-arc': (p, g) => ({ s: () => g.r * g.th, A: () => 0.5 * g.r * g.r * g.th, 'A-s': () => 0.5 * g.r * g.s, 'r-A': () => Math.sqrt(2 * g.A / g.th) })[p.v](),
  'me-wheel': (p, g) => ({ circ: () => Math.PI * g.d, omega: () => g.v / g.r, revs: () => g.dist / (Math.PI * g.d), revps: () => g.v / (Math.PI * g.d),
    'kmh-omega': () => (g.kmh * 1000 / 3600) / (g.d / 2), 'kmh-rpm': () => (g.kmh * 1000 / 60) / (Math.PI * g.d) })[p.v](),
  'me-sine-rule': (p, g) => ({ side: () => g.a * Math.sin(g.B * D2R) / Math.sin(g.A * D2R), side3: () => g.a * Math.sin((g.A + g.B) * D2R) / Math.sin(g.A * D2R),
    angle: () => deg(Math.asin(g.b * Math.sin(g.A * D2R) / g.a)),
    // by the cosine rule instead: a² = b² + c² − 2bc cos A solved for c (the larger root, as a > b)
    full: () => g.b * Math.cos(g.A * D2R) + Math.sqrt(g.a * g.a - Math.pow(g.b * Math.sin(g.A * D2R), 2)) })[p.v](),
  'me-cos-rule': (p, g) => ({ side: () => Math.hypot(g.c - g.b * Math.cos(g.A * D2R), g.b * Math.sin(g.A * D2R)), angle: () => deg(Math.acos((g.b ** 2 + g.c ** 2 - g.a ** 2) / (2 * g.b * g.c))),
    // phasors added as x and y parts
    res: () => Math.hypot(g.P + g.Q * Math.cos(g.phi * D2R), g.Q * Math.sin(g.phi * D2R)), 'res-angle': () => deg(Math.atan2(g.Q * Math.sin(g.phi * D2R), g.P + g.Q * Math.cos(g.phi * D2R))) })[p.v](),
  'me-solids': (p, g) => {
    const m = { 'bar-V': () => g.l * g.w * g.h, 'cyl-V': () => Math.PI * g.r ** 2 * g.h, 'ball-A': () => 4 * Math.PI * g.r ** 2, 'ball-V': () => 4 / 3 * Math.PI * g.r ** 3,
      'bar-A': () => 2 * (g.l * g.w + g.l * g.h + g.w * g.h), 'cyl-A': () => 2 * Math.PI * g.r * (g.r + g.h),
      'bar-m': () => g.rho * g.l * g.w * g.h / 1e9, 'cyl-m': () => g.rho * Math.PI * (g.d / 2) ** 2 * g.l / 1e9, 'ball-m': () => g.rho * Math.PI * g.d ** 3 / 6 / 1e9 };
    return m[p.v]();
  },
  'me-mean-grp': (p, g) => meanOf(g.xs, g.fs),
  'me-median': (p, g) => {
    const list = expand(g.xs, g.fs).sort((a, b) => a - b), n = list.length, at = (k) => list[k - 1];
    if (p.v === 'iqr') return at(3 * (n + 1) / 4) - at((n + 1) / 4);
    return n % 2 ? at((n + 1) / 2) : (at(n / 2) + at(n / 2 + 1)) / 2;
  },
  'me-skew': (p, g) => {
    if (p.v === 'given') return (g.mean - g.mode) / g.s;
    const top = Math.max(...g.fs), mode = g.xs[g.fs.indexOf(top)];
    return (meanOf(g.xs, g.fs) - mode) / g.s;
  },
  'me-diff': (p, g) => (g.order === 2 ? d2 : d1)(poly(g.co), g.t),
  'me-diff-exp': (p, g) => {
    const f = (t) => g.terms.reduce((s, [kind, a, k]) => s + a * (kind === 'e' ? Math.exp(k * t) : kind === 'sin' ? Math.sin(k * t) : Math.cos(k * t)), 0);
    return (g.order === 2 ? d2 : d1)(f, g.t);
  },
  'me-int': (p, g) => g.y0 + simpson(poly(g.co), g.t0, g.t1),
  'me-defint': (p, g) => simpson(poly(g.co), g.a, g.b),
};
