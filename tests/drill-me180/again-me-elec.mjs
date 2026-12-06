// Used by tests/drill.test.mjs.
// The me-elec answers worked out again from p.g, by sums separate from the fragment's: the networks
// by Cramer's rule or plain reciprocals, the waves with Math.atan2, the units read from p.unit.
const MU0 = 4e-7 * Math.PI, rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
const par = (...r) => 1 / r.reduce((s, x) => s + 1 / x, 0);
const micro = (p, x) => (p.unit === 'mC' || p.unit === 'mJ' ? x / 1000 : x);   // µC or µJ worked out, shown as asked

export const againElec = {
  'me-sp-net': (p, g) => {
    const rp = par(g.r2, g.r3), rt = g.r1 + rp + g.r4, i = g.V / rt;
    return { RT: rt, I: i, Vp: i * rp, V1: i * g.r1, Ib: i * rp / (g.b === 2 ? g.r2 : g.r3) }[p.v];
  },
  'me-int-r': (p, g) => {
    if (p.v === 'V') return g.E - g.I * g.r;
    if (p.v === 'r') return g.R * (g.E / g.V - 1);   // E = V (R + r) / R
    const i = g.E / (g.R + g.r);
    return { I: i, Vt: i * g.R, Pr: i * i * g.r, P: i * i * g.R }[p.v];
  },
  'me-two-src': (p, g) => {
    if (p.v === 'sum') return g.I1 + g.I2;
    if (p.v === 'diff') return g.IL - g.I2;
    if (p.v === 'eqs') return (g.c1 * g.b2 - g.b1 * g.c2) / (g.a1 * g.b2 - g.b1 * g.a2);
    // Millman for the load voltage, then each source's current from its own drop.
    const VL = (g.E1 / g.r1 + g.E2 / g.r2) / (1 / g.r1 + 1 / g.r2 + 1 / g.R);
    return { VL, IL: VL / g.R, I1: (g.E1 - VL) / g.r1 }[p.v];
  },
  'me-cap-comb': (p, g) => {
    if (p.v === 'par') return g.cs.reduce((a, b) => a + b, 0);
    if (p.v === 'ser') return par(...g.cs);
    if (p.v === 'W-one') return micro(p, 0.5 * g.c * g.V ** 2);
    if (p.v === 'Q-par') return micro(p, g.cs.reduce((a, b) => a + b, 0) * g.V);
    if (p.v === 'W-par') return micro(p, 0.5 * g.cs.reduce((a, b) => a + b, 0) * g.V ** 2);
    return par(...g.cs) * g.V / g.cs[g.i];   // V-ser
  },
  'me-cap-mix': (p, g) => {
    const cp = g.C2 + g.C3, ct = par(g.C1, cp), q = ct * g.V, vp = g.V * g.C1 / (g.C1 + cp);
    return { CT: ct, Q: micro(p, q), V1: g.V - vp, Vp: vp, Q2: micro(p, (g.k === 2 ? g.C2 : g.C3) * vp) }[p.v];
  },
  'me-rc': (p, g) => {
    const tau = g.R * 1e3 * g.C * 1e-6;
    if (p.v === 'tau') return tau;
    if (p.v === 'tau-ms') return tau * 1e3;
    const t = g.ms ? g.t / 1e3 : g.t, k = Math.exp(-t / tau);
    if (p.v === 'v-chg') return g.V * (1 - k);
    if (p.v === 'v-dis') return g.V * k;
    const amps = g.V / (g.R * 1e3) * k;
    return p.unit === 'mA' ? amps * 1e3 : amps * 1e6;
  },
  'me-flux': (p, g) => ({ m2: g.phi / g.A, cm2: g.phi / g.A, uWb: g.phi / g.A * 1e3, circ: g.phi / (Math.PI * (g.d / 1e3) ** 2 / 4), 'find-Phi': g.B * (g.a / 1e3) * (g.b / 1e3) * 1e3 })[p.v],
  'me-perm': (p, g) => {
    const H = g.N ? g.N * g.I / g.l : g.H;
    return { air: MU0 * H * 1e3, B: MU0 * g.mur * H, mur: g.B / (MU0 * H), 'coil-mur': g.B / (MU0 * H), 'coil-B': MU0 * g.mur * H }[p.v];
  },
  'me-force': (p, g) => ({ F: g.B * g.I * g.l, mm: g.B * g.I * g.l, 'find-I': g.F / (g.B * g.l), coil: g.N * g.B * g.I * g.l, 'find-B': g.F / (g.I * g.l) * 1e3 })[p.v],
  'me-torque': (p, g) => ({ T: g.B * g.I * g.A * g.N, cm: g.B * g.I * g.A * g.N, 'find-I': g.T / (g.B * g.A * g.N), 'find-B': g.T / (g.I * g.A * g.N) })[p.v],
  'me-emf': (p, g) => {
    if (p.v === 'find-n') return g.E / (2 * Math.PI * g.N * g.B * g.A);
    const e = 2 * Math.PI * g.n * g.N * g.B * g.A;
    return p.v === 'angle' ? e * Math.sin(rad(g.th)) : e;
  },
  'me-sine-eq': (p, g) => ({ amp: g.Vm, f: g.w / (2 * Math.PI), T: 2 * Math.PI / g.w * 1e3, phase: deg(g.phi), v: g.Vm * Math.sin(g.w * g.t / 1e3 + g.phi) })[p.v],
  'me-rc-ac': (p, g) => {
    const xc = g.XC != null ? g.XC : 1 / (2 * Math.PI * g.f * g.C * 1e-6);
    return { Z: Math.hypot(g.R, xc), lag: deg(Math.atan2(g.R, xc)), Vc: g.V * xc / Math.hypot(g.R, xc) }[p.v];
  },
  'me-phasor': (p, g) => {
    const s = g.sub ? -1 : 1, x = g.A * Math.cos(rad(g.a)) + s * g.B * Math.cos(rad(g.b)), y = g.A * Math.sin(rad(g.a)) + s * g.B * Math.sin(rad(g.b));
    return /size/.test(p.v) ? Math.hypot(x, y) : deg(Math.atan2(y, x));
  },
};
