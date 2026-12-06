// Used by tests/drill.test.mjs.
// The me-mech answers worked out again from p.g, by sums separate from the fragment's.
const g9 = 9.81, rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
const area = (dmm) => Math.PI * Math.pow(dmm / 1000, 2) / 4;
const mm2 = (d) => Math.PI * d * d / 4;

export const againMech = {
  'me-resolve': (p, g) => g.forces.reduce((s, [F, a]) => s + F * (p.v === 'x' ? Math.cos(rad(a)) : Math.sin(rad(a))), 0),
  'me-resultant': (p, g) => {
    let x = g.x, y = g.y;
    if (g.forces) { x = g.forces.reduce((s, [F, a]) => s + F * Math.cos(rad(a)), 0); y = g.forces.reduce((s, [F, a]) => s + F * Math.sin(rad(a)), 0); }
    return p.v === 'size' ? Math.hypot(x, y) : (deg(Math.atan2(y, x)) + 360) % 360;
  },
  'me-beam': (p, g) => {
    // Moments about B for R_A, about A for R_B, worked separately.
    const pts = g.loads.map(([W, a]) => [W, a]);
    if (g.udl) pts.push([g.udl.w * (g.udl.to - g.udl.from), (g.udl.from + g.udl.to) / 2]);
    return g.want === 'B' ? pts.reduce((s, [W, a]) => s + W * a, 0) / g.span : pts.reduce((s, [W, a]) => s + W * (g.span - a), 0) / g.span;
  },
  'me-stress': (p, g) => ({ area: g.F * 1e3 / g.A, dia: g.F * 1e3 / mm2(g.d), ext: g.s / (g.E * 1e3) * g.len * 1e3, full: (g.F * 1e3 / mm2(g.d)) / (g.E * 1e3) * g.len * 1e3 })[p.v],
  'me-rivet': (p, g) => ({ area: g.F * 1e3 / g.A, tau: g.F * 1e3 / (g.n * mm2(g.d)), fos: g.ult / (g.F * 1e3 / (g.n * mm2(g.d))), Fmax: g.ult / g.k * g.n * mm2(g.d) / 1e3 })[p.v],
  'me-motion': (p, g) => ({ kmh: g.v * 1000 / 3600, a: (g.v - g.u) * 1000 / 3600 / g.t, s: (g.u + g.v) * 1000 / 3600 / 2 * g.t, vsq: ((g.v / 3.6) ** 2 - (g.u / 3.6) ** 2) / (2 * g.s) })[p.v],
  'me-fma': (p, g) => ({ ma: g.m * g.a, speeds: g.m * (g.v - g.u) / 3.6 / g.t / 1e3, brake: g.m * Math.abs((g.v / 3.6) ** 2 - (g.u / 3.6) ** 2) / (2 * g.s) / 1e3, push: g.m * Math.abs((g.v / 3.6) ** 2 - (g.u / 3.6) ** 2) / (2 * g.s) / 1e3 })[p.v],
  'me-momentum': (p, g) => (p.v === 'p' ? g.m1 * g.u1 : (g.m1 * g.u1 + g.m2 * g.u2) / (g.m1 + g.m2)),
  'me-tractive': (p, g) => {
    const down = g.m * g9 * (1 / g.n);
    if (p.v === 'down') return down;
    if (p.v === 'steady') return down + g.fr;
    const a = (g.v - g.u) / 3.6 / g.t;
    return (g.m * a + down + g.fr) / 1e3;
  },
  'me-work': (p, g) => ({ W: g.F * g.d, P: g.F * g.d / g.t, car: g.F * ((g.u + g.v) / 3.6 / 2) })[p.v],
  'me-forge': (p, g) => ({ PE: g.m * g9 * g.h / 1e3, v: Math.sqrt(2 * g9 * g.h), F: g.m * g9 * g.h / (g.d / 1e3) / 1e3 })[p.v],
  'me-pressure': (p, g) => ({ p: g.rho * g9 * g.h / 1e3, bar: g.rho * g9 * g.h / 1e5, depth: g.bar * 1e5 / (g.rho * g9), layers: (g.r1 * g9 * g.h1 + g.r2 * g9 * g.h2) / 1e3 })[p.v],
  'me-thrust': (p, g) => {
    if (p.v === 'third') return g.h / 3;
    if (p.v === 'pA') return g.pc * g.A;
    if (p.v === 'F') return g.rho * g9 * g.h * g.h * g.b / 2 / 1e3;
    const F1 = g.r1 * g9 * g.h1 ** 2 * g.b / 2e3, F2 = g.r2 * g9 * g.h2 ** 2 * g.b / 2e3, M = F1 * g.h1 / 3 - F2 * g.h2 / 3;
    return { net: F1 - F2, M, y: M / (F1 - F2) }[p.v];
  },
  'me-buoyancy': (p, g) => ({ U: g.rho * g9 * g.V / 1e3, T: (g.m - g.rho * g.V) * g9 / 1e3, ballast: g.rho * g.V / 1e3 - g.M, mass: (g.T * 1e3 / g9 + g.rho * g.V) / 1e3 })[p.v],
  'me-flow': (p, g) => ({ Q: area(g.d1) * g.v1 * 1e3, v2: g.v1 * area(g.d1) / area(g.d2), mass: g.rho * area(g.d1) * g.v1, 'v-narrow': g.mf / g.rho / area(g.d2) })[p.v],
  'me-expand': (p, g) => ({ dl: g.a * 1e-6 * g.len * g.dT, new: g.len * (1 + g.a * 1e-6 * g.dT), fit: g.T0 + g.gap / (g.a * 1e-6 * g.d) })[p.v],
  'me-heat': (p, g) => {
    if (p.v === 'warm') return g.m * g.c * g.dT;
    const kJ = g.m * 2.1 * (0 - g.T0) + g.m * 335 + g.m * 4.19 * g.T;
    return p.v === 'melt' ? kJ : kJ / 1e3;
  },
  'me-gaslaws': (p, g) => {
    const K = (c) => c + 273, T1 = g.T1 == null ? 1 : K(g.T1);
    if (p.v === 'V2') return g.p1 != null ? g.p1 * g.V1 / g.p2 : g.V1 * K(g.T2) / K(g.T1);
    if (p.v === 'p2') return g.T2 != null ? g.p1 * g.V1 / T1 * K(g.T2) / g.V2 : g.p1 * g.V1 / g.V2;
    if (p.v === 'T2') return (g.p2 != null ? g.p2 * g.V2 / (g.p1 * g.V1) * T1 : T1 * g.V2 / g.V1) - 273;
  },
  'me-gas-eq': (p, g) => ({ m: g.p * 1e3 * g.V / (g.R * g.K), cpcv: g.p * 1e3 * g.V / (g.R * g.K), V: g.m * g.R * g.K / (g.p * 1e3), p: g.m * g.R * g.K / g.V / 1e5 })[p.v],
  'me-held': (p, g) => {
    const s = g.E * 1e9 * g.a * 1e-6 * g.dT / 1e6;
    return p.v === 's' ? s : s * mm2(g.d) / 1e3;
  },
};

