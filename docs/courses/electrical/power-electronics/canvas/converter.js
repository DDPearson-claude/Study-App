/* ===== The converter bench: Module 11's canvas for lessons i5 and i6 (Electronics and power electronics) =====
   Switches, a coil and a scope. Five circuits, each over a scope whose playhead sweeps it; the parts carrying
   current at the playhead's moment light up, and a switch is drawn closed while it is on.
   DC-DC (four switching cycles on the scope, slowed right down): the buck (24 V in: switch, diode from the negative
   line, series coil, capacitor and load; Vout = D × Vin), the boost (5 V in: the coil on the input side, the switch
   across the line, a diode to the output; Vout = Vin ÷ (1 − D)) and the buck-boost (24 V in: the coil across the
   line, the diode reversed, the output the other way up; Vout = −Vin × D ÷ (1 − D)). Traces: the pulses after the
   switch (the buck's dashed average), the coil's current (its shape: up while the switch is on, down while off),
   and the output voltage, nearly steady.
   Inverters (two cycles at 50 Hz on the scope): an H-bridge of four IGBTs (drawn as switches) on a 540 V DC supply
   with a motor winding across the middle, and one inverter leg (two switches, its output to the winding, which
   returns to the middle of the DC supply through two capacitors; the return half lights with the leg). The scope
   shows the sine the control circuit wants against a fast triangle (or a flat level for a fixed duty), the leg's pulses (each as high as the DC supply), each pulse's average
   joined into a line, and the motor current smoothing into a near-sine with a small ripple. Optional gate traces
   show the dead time; one leg can be shown shorted plus to minus.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). Sliders take {min, max, step, value}:
     D       the duty cycle in % (default 10 to 90 in 5 steps, opening on 50)
     m       inverter: how far the pulse widths swing, in % (default 0 to 100 in 5 steps, opening on 60: widths 20 to 80 %)
     fo      inverter: the output frequency in Hz, how often the pattern repeats (default 10 to 100 in 5 steps, opening 50)
   and plain numbers: Vin (buck and buck-boost input, default 24 V), VinB (boost input, default 5 V), Vdc (the
   inverter's DC supply, default 540 V: a three-phase bridge on 400 V), fc (the drawn pulse rate in Hz, default 600:
   12 pulses each 50 Hz cycle, far fewer than a real drive's), tau (the winding's L ÷ R in ms, default 15.9).

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     topo       'buck' (default) | 'boost' | 'buckboost' | 'hbridge' | 'leg'
     D, m, fo   set on entering the step (left out: kept as they were)
     controls   what Dan may use (two sliders at most): any of 'D', 'm', 'fo', 'topo' (Buck / Boost / Buck-boost),
                'pair' (H-bridge, manual: which switches are on). Defaults: DC-DC ['D']; leg ['m'] (['D'] with pwm
                'fixed'); H-bridge ['pair'] when manual, else ['fo']. The first step must show at least one control.
     readouts   the card's readouts (they show "?" while a question is open): DC-DC 'Vout' (output voltage, by the
                rule); inverter 'Dat' (the duty of the pulse at the marked moment), 'avg' (its average, D × Vdc, from
                the DC minus), 'swing' (that average above or below the middle, Vdc ÷ 2), 'n' (pulses in each cycle).
                Default none. (The DC-DC traces' scales fit each duty: a round figure above the largest voltage.)
     rule       a rule line above the scope with this step's numbers put in (its result is a readout): 'buck'
                (Vout = D × Vin), 'boost' (Vout = Vin ÷ (1 − D)), 'buckboost' (Vout = −Vin × D ÷ (1 − D)), 'leg'
                (average = D × Vdc, at the marked moment). While a question is open: the rule alone with "= ?".
     scope      false: the circuit alone (a short picture). 'ask': the scope hides only while a question is open (so
                the pulses' width cannot give D away), then shows. Default true.
     hold       DC-DC: where the playhead rests while a question is open or motion is off (the still pictures):
                'on' (default: the middle of the switch's on-time) | 'off' (the middle of its off-time, when the coil's
                current loops round through the diode and the load)
     still      true: the playhead stays at its resting point (DC-DC: `hold`; inverters: `at`), a frozen moment, so a
                step can show the switch on without showing what happens when it opens. Default false: it sweeps.
     inverter keys:
     drive      H-bridge: 'manual' (a pair stays on, chosen by `pair`), 'square' (it swaps every half-cycle, no change
                of width: the winding gets a square wave and its current zigzags) or 'spwm' (default: the widths follow a
                sine, plus and minus the DC supply)
     pair       H-bridge, manual: 'a' (top left and bottom right: current left to right through the winding, default)
                | 'b' (top right and bottom left: right to left)
     pwm        leg: 'sine' (default: sinusoidal PWM, sine against triangle) | 'fixed' (every pulse the same width, D:
                a flat level against the triangle)
     three      leg: true draws three legs (six switches) feeding a motor's U, V and W, and the three sines 120° apart
     gates      leg: true shows the two gate signals (top, bottom) in place of the sine and triangle, with the dead time
                after each change drawn wider than real so it can be seen; the playhead opens both switches there
     avgs       true: each pulse's average drawn as a short bar, joined by a line (default false)
     current    true: the motor current drawn over the pulses (shape only, no scale) (default false)
     at         the marked moment in ms (0 to 40): the readouts read its pulse, which is shaded when `at` is set or a
                'Dat', 'avg' or 'swing' readout or question is on the step (default 5, the top of
                the sine at 50 Hz; 0 or 10 a zero crossing, 15 the bottom). The playhead rests there while a question
                is open or motion is off.
     short      true: both switches of one leg on at once, the DC supply shorted plus to minus, drawn red with a warning
     ask        what the open question asks, shown as "?" (all readouts show "?" too): DC-DC 'Vout' (the output trace,
                the average line and the scales' figures hide; for a boost or buck-boost the pulses hide too) | 'iL'
                (the coil current hides) | 'pulses'; inverter 'avg' | 'Dat' | 'swing' (the averages hide; the marked
                pulse stays shaded) | 'current' (the current hides) | 'dir' (the winding's current arrow hides) |
                'short' (the short's path and warning hide); any slider's id hides that slider.
   Fitting a laptop (about 650 px): the picture is about 560 × 400 with the scope (DC-DC three traces, inverters two),
   about 560 × 180 without; with the scope show two controls and one row of readouts at most.
   Lit parts (12 Dec, after review): in the app --k-accent2 resolves to the ink colour, so a heavier line alone shows
   nothing. Every lit wire, coil, closed switch, conducting diode, capacitor and load gets a wide pale band in --k-fill1
   drawn behind it (a 17-unit stroke under wires, coils and closed switch blades; a rounded box behind a diode, the
   capacitor and the load), with the heavier --k-accent2 line on top. Only the real path lights: in the boost and the
   buck-boost, while the switch is on, the capacitor alone feeds the load, so the run from the diode to the capacitor
   is dark; in the buck, the run from the switch to the diode's node is dark while the coil's current loops round. The bands live in one group drawn first, so they
   never cover a symbol. This holds for the inverters too (W, blade, coilH, capV); a shorted path stays red, unbanded.
   The inverter traces are thinned before drawing (Ramer-Douglas-Peucker, within 0.15 units of every sample): the same
   picture with far fewer points, so a lesson's still guide stays under the 250 KB document limit (i6, 12 Dec). The
   DC-DC traces are drawn unthinned, as before.
*/
const CANVAS = (function () {
  var NP = 4, NDC = 400;          // DC-DC: four switching cycles, 400 samples
  var TW = 40, DT = 0.02;         // inverters: 40 ms (two cycles at 50 Hz), sampled every 0.02 ms
  var PLAY_DC = 8, PLAY_INV = 12; // seconds the playhead takes to cross (drawing pace only)
  var RIP = 1.44;                 // the coil current's ripple: R × T ÷ L, so the current never falls to zero at 10 %
  var DEAD = 0.08;                // the dead time drawn, as a share of a pulse period (far wider than real)

  var cfg, card, svg, art, anim, last = null;
  var C = {}, RO = {};
  var tcur = 0;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  // The circuit: the Converter choice holds the DC-DC three; an inverter comes from the step's state (or p.inv in a check:
  // 'hbridge', 'leg', or 'dc' to read the choice alone).
  function topoOf(p) {
    var st = p.inv ? (p.inv === 'dc' ? '' : p.inv) : S().topo;
    if (st === 'hbridge' || st === 'leg') return st;
    return ['buck', 'boost', 'buckboost'].indexOf(p.topo) >= 0 ? p.topo : 'buck';
  }
  function isDC(t) { return t === 'buck' || t === 'boost' || t === 'buckboost'; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function polyline(pts) { return pts.map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }
  // The inverter traces are sampled far finer than they are drawn (2000 samples across a 410-unit scope), so each one
  // keeps only the points it needs to stay within 0.15 units of every sample (Ramer-Douglas-Peucker): a flat run keeps
  // its ends, a jump keeps both sides. The picture looks the same and a dossier still of a step stays small. The DC-DC
  // traces (400 samples) are drawn as they were.
  function thin(pts, eps) {
    var n = pts.length;
    if (n < 3) return pts;
    var keep = new Array(n), stack = [[0, n - 1]];
    keep[0] = keep[n - 1] = true;
    while (stack.length) {
      var s = stack.pop(), i0 = s[0], i1 = s[1], a = pts[i0], b = pts[i1];
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-9, best = -1, at = -1;
      for (var i = i0 + 1; i < i1; i++) {
        var d = Math.abs(dy * (pts[i][0] - a[0]) - dx * (pts[i][1] - a[1])) / L;
        if (d > best) { best = d; at = i; }
      }
      if (best > eps) { keep[at] = true; stack.push([i0, at], [at, i1]); }
    }
    return pts.filter(function (q, i) { return keep[i]; });
  }
  function invLine(pts) { return polyline(thin(pts, 0.15)); }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function vfmt(v) { var a = Math.abs(v) < 0.05 ? 0 : v; return K.fmt(a, { decimals: Math.abs(a) < 100 && Math.abs(a - Math.round(a)) > 0.05 ? 1 : 0 }) + ' V'; }
  function askTag(g, x, y, w, text, h) {
    h = h || 36;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function head(g, x, y, ang, size, cls) {
    var c = Math.cos(ang), sn = Math.sin(ang), L = size * 1.5, Wd = size * 0.8;
    add(g, 'path', { class: cls || 'arr', d: 'M' + r1(x) + ' ' + r1(y) + 'L' + r1(x - L * c - Wd * sn) + ' ' + r1(y - L * sn + Wd * c) + 'L' + r1(x - L * c + Wd * sn) + ' ' + r1(y - L * sn - Wd * c) + 'Z' });
  }

  // ================= the model =================
  function nice(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }
  function vout(t, D) { return t === 'boost' ? cfg.VinB / (1 - D) : t === 'buckboost' ? -cfg.Vin * D / (1 - D) : cfg.Vin * D; }
  function atOf(p) { return p.at != null ? +p.at : S().at != null ? +S().at : 5; }
  function pwmOf(p) { return p.pwm || S().pwm || 'sine'; }
  // The duty of the pulse at the marked moment: the reference at the middle of that pulse period.
  function dutyAt(p) {
    var Tc = 1000 / cfg.fc, tc = Math.round(atOf(p) / Tc) * Tc;
    return pwmOf(p) === 'fixed' ? +p.D / 100 : 0.5 + 0.5 * (+p.m / 100) * Math.sin(2 * Math.PI * (+p.fo) * tc / 1000);
  }
  function solve(p) {
    var D = +p.D / 100, t = topoOf(p), Dat = dutyAt(p);
    return { Vout: vout(t === 'boost' || t === 'buckboost' ? t : 'buck', D), Dat: Dat, avg: Dat * cfg.Vdc, swing: Dat * cfg.Vdc - cfg.Vdc / 2, n: cfg.fc / (+p.fo) };
  }
  // DC-DC over NP switching cycles: the switch, the voltage after it, the coil's current (its own scale, average 1)
  // and the output's small ripple (its own scale, −1 to 1).
  function simDC(t, D) {
    var r = t === 'boost' ? RIP * D * (1 - D) * (1 - D) : t === 'buckboost' ? RIP * (1 - D) * (1 - D) : RIP * (1 - D), out = [], vo = vout(t, D), vin = t === 'boost' ? cfg.VinB : cfg.Vin;
    var q = 0, qs = [];
    var SP = NDC / NP, Dn = Math.round(D * SP);   // samples a cycle, and how many of them the switch is on
    for (var k = 0; k <= NDC; k++) {
      var x = k / SP, kk = k % SP, u = kk / SP, on = kk < Dn;
      if (k === NDC) { u = 1; on = false; }
      var iL = on ? 1 - r / 2 + r * u / D : 1 + r / 2 - r * (u - D) / (1 - D);
      var ic = t === 'buck' ? iL - 1 : on ? -1 : D / (1 - D);   // what the capacitor takes, in shape
      if (k) q += ic;
      qs.push(q);
      out.push({ x: x, on: on, vx: t === 'buck' ? (on ? vin : 0) : t === 'boost' ? (on ? 0 : vo) : (on ? vin : vo), iL: iL });
    }
    var mean = qs.reduce(function (a, b) { return a + b; }, 0) / qs.length, mx = 0;
    qs.forEach(function (v) { mx = Math.max(mx, Math.abs(v - mean)); });
    out.forEach(function (o, k) { o.rip = mx > 0 ? (qs[k] - mean) / mx : 0; });
    return out;
  }
  // The inverter over TW ms: the reference(s), the triangle, the leg's switch states and pulses, the motor current.
  function simInv(p, s) {
    var hb = topoOf(p) === 'hbridge', drive = hb ? (s.drive || 'spwm') : 'leg', fixed = !hb && pwmOf(p) === 'fixed';
    var m = +p.m / 100, fo = +p.fo, D = +p.D / 100, Tc = 1000 / cfg.fc, w = 2 * Math.PI * fo / 1000, n = Math.round(TW / DT), dl = Math.round(DEAD * Tc / DT);
    var cmpOf = function (t) {
      if (hb && drive === 'manual') return (s.pair || 'a') === 'a';
      if (hb && drive === 'square') return Math.sin(w * t) >= 0;
      var u = t / Tc - Math.round(t / Tc), tri = 4 * Math.abs(u) - 1;
      return (fixed ? 2 * D - 1 : m * Math.sin(w * t)) > tri;
    };
    var i = 0, warm = 3 * n, out = [], cm = [];
    for (var k = -warm; k <= n; k++) {
      var t = k * DT, c = cmpOf(t), v = hb ? (c ? 1 : -1) : (c ? 0.5 : -0.5);
      i += (v - i) * DT / cfg.tau;
      if (k < 0) continue;
      var u2 = t / Tc - Math.round(t / Tc);
      cm.push(c);
      out.push({ t: t, c: c, i: i, ref: fixed ? 2 * D - 1 : m * Math.sin(w * t), tri: 4 * Math.abs(u2) - 1 });
    }
    var mx = 0; out.forEach(function (q) { mx = Math.max(mx, Math.abs(q.i)); });
    out.forEach(function (q, k) {
      q.i = mx > 0 ? q.i / mx : 0;
      var before = k >= dl ? cm[k - dl] : cmpOf(q.t - dl * DT);
      q.top = q.c && before; q.bot = !q.c && !before;
    });
    return out;
  }

  // ================= the symbols =================
  // Lit parts carry a wide pale band in --k-fill1 drawn behind them (the halo group HG, the picture's first child), with
  // the heavier --k-accent2 line on top. In the app --k-accent2 is the ink colour, so the band is what shows the current.
  var HG = null;
  function band(d) { if (HG) add(HG, 'path', { class: 'lith', d: d }); }
  function bandBox(x, y, w, h, rx) { if (HG) add(HG, 'rect', { class: 'lithf', x: r1(x), y: r1(y), width: r1(w), height: r1(h), rx: rx == null ? 10 : rx }); }
  function coilH(g, x0, x1, y, lit) {   // a coil (IEC: humps) along a horizontal wire
    var n = 4, rr = (x1 - x0) / (2 * n), d = 'M' + x0 + ' ' + y;
    for (var k = 0; k < n; k++) d += 'a' + rr + ' ' + rr + ' 0 0 1 ' + 2 * rr + ' 0';
    if (lit) band(d);
    add(g, 'path', { class: 'coil' + (lit ? ' on' : ''), d: d });
  }
  function coilV(g, x, y0, y1, lit) {
    var n = 4, rr = (y1 - y0) / (2 * n), d = 'M' + x + ' ' + y0;
    for (var k = 0; k < n; k++) d += 'a' + rr + ' ' + rr + ' 0 0 1 0 ' + 2 * rr;
    if (lit) band(d);
    add(g, 'path', { class: 'coil' + (lit ? ' on' : ''), d: d });
  }
  // A switch (a make contact): pivot to contact along a line; open, the blade lifts off.
  function blade(g, ax, ay, bx, by, closed, cls) {
    add(g, 'circle', { class: 'term', cx: ax, cy: ay, r: 3.5 });
    add(g, 'circle', { class: 'term', cx: bx, cy: by, r: 3.5 });
    var L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, ang = 0.5;
    var ex = closed ? bx : ax + L * (ux * Math.cos(ang) + uy * Math.sin(ang)), ey = closed ? by : ay + L * (uy * Math.cos(ang) - ux * Math.sin(ang));
    if (closed && / on\b/.test(cls || '')) band('M' + ax + ' ' + ay + 'L' + bx + ' ' + by);
    add(g, 'line', { class: cls || 'wire', x1: ax, y1: ay, x2: r1(ex), y2: r1(ey) });
  }
  function diodeAt(g, x, y, ang, lit) {   // a diode whose current flows along ang (radians), centred on (x, y)
    var c = Math.cos(ang), s = Math.sin(ang), h = 13, w = 14;
    var P = function (a, b) { return r1(x + a * c - b * s) + ' ' + r1(y + a * s + b * c); };
    if (lit) bandBox(x - 24, y - 24, 48, 48);
    add(g, 'path', { class: 'symf' + (lit ? ' on' : ''), d: 'M' + P(-h, -w) + 'L' + P(-h, w) + 'L' + P(h, 0) + 'Z' });
    add(g, 'path', { class: 'sym' + (lit ? ' on' : ''), d: 'M' + P(h, -16) + 'L' + P(h, 16) });
  }
  function cell(g, x, y, label) {
    add(g, 'line', { class: 'plate', x1: x - 18, y1: y - 6, x2: x + 18, y2: y - 6, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: x - 9, y1: y + 6, x2: x + 9, y2: y + 6, 'stroke-width': 6 });
    add(g, 'text', { class: 'tb', x: x + 24, y: y + 6 }, label);
  }
  function capV(g, x, y, lit, flip) {
    if (lit) bandBox(x - 22, y - 13, 44, 26, 8);
    add(g, 'line', { class: 'capp' + (lit ? ' on' : ''), x1: x - 16, y1: y - 6, x2: x + 16, y2: y - 6 });
    add(g, 'line', { class: 'capp' + (lit ? ' on' : ''), x1: x - 16, y1: y + 6, x2: x + 16, y2: y + 6 });
    add(g, 'text', { class: 'tb', x: x - 22, y: flip ? y + 24 : y - 8, 'text-anchor': 'end' }, '+');
  }
  function W(g, d, lit, bad) { if (lit && !bad) band(d); add(g, 'path', { class: 'wire' + (bad ? ' bad' : lit ? ' on' : ''), d: d }); }
  function node(g, x, y) { add(g, 'circle', { class: 'node', cx: x, cy: y, r: 3.6 }); }

  // ================= the DC-DC circuits =================
  function drawDCcircuit(g, t, p, o, ask, on) {
    var T = 40, B = 150, M = 95, vin = t === 'boost' ? cfg.VinB : cfg.Vin, lit = !ask || ask === 'Vout';
    var A = lit && on, F = lit && !on;   // the switch's path, the diode's path
    var vinL = num(vin) + ' V';
    if (t === 'buck') {
      cell(g, 40, M, vinL);
      W(g, 'M40 ' + (M - 6) + 'V' + T + 'H92', A); W(g, 'M128 ' + T + 'H170', A); W(g, 'M170 ' + T + 'H200', A || F); W(g, 'M290 ' + T + 'H450V' + (M - 28), lit);
      W(g, 'M450 ' + (M + 28) + 'V' + B + 'H170', lit); W(g, 'M170 ' + B + 'H40V' + (M + 6), A);
      W(g, 'M170 ' + T + 'V' + (M - 13) + 'M170 ' + (M + 13) + 'V' + B, F);
      blade(g, 92, T, 128, T, on, 'wire' + (A ? ' on' : ''));
      diodeAt(g, 170, M, -Math.PI / 2, F);
      coilH(g, 200, 290, T, lit);
      W(g, 'M360 ' + T + 'V' + (M - 6) + 'M360 ' + (M + 6) + 'V' + B, lit); capV(g, 360, M, lit);
      node(g, 170, T); node(g, 170, B); node(g, 360, T); node(g, 360, B);
      add(g, 'text', { class: 'tm', x: 110, y: T - 20, 'text-anchor': 'middle' }, 'switch');
      add(g, 'text', { class: 'tm', x: 184, y: M + 6 }, 'diode');
      add(g, 'text', { class: 'tm', x: 245, y: T - 20, 'text-anchor': 'middle' }, 'coil');
    } else if (t === 'boost') {
      cell(g, 40, M, vinL);
      W(g, 'M40 ' + (M - 6) + 'V' + T + 'H80', lit); W(g, 'M170 ' + T + 'H190', lit);
      W(g, 'M190 ' + T + 'V60', A); W(g, 'M190 96V' + B, A);
      W(g, 'M190 ' + T + 'H222', F); W(g, 'M250 ' + T + 'H340', F); W(g, 'M340 ' + T + 'H430V' + (M - 28), lit); W(g, 'M430 ' + (M + 28) + 'V' + B + 'H340', lit); W(g, 'M340 ' + B + 'H190', F); W(g, 'M190 ' + B + 'H40V' + (M + 6), lit);
      coilH(g, 80, 170, T, lit);
      blade(g, 190, 96, 190, 60, on, 'wire' + (A ? ' on' : ''));
      diodeAt(g, 236, T, 0, F);
      W(g, 'M340 ' + T + 'V' + (M - 6) + 'M340 ' + (M + 6) + 'V' + B, lit); capV(g, 340, M, lit);
      node(g, 190, T); node(g, 190, B); node(g, 340, T); node(g, 340, B);
      add(g, 'text', { class: 'tm', x: 125, y: T - 20, 'text-anchor': 'middle' }, 'coil');
      add(g, 'text', { class: 'tm', x: 176, y: 84, 'text-anchor': 'end' }, 'switch');
      add(g, 'text', { class: 'tm', x: 236, y: T + 30, 'text-anchor': 'middle' }, 'diode');
    } else {
      cell(g, 40, M, vinL);
      W(g, 'M40 ' + (M - 6) + 'V' + T + 'H92', A); W(g, 'M128 ' + T + 'H170', A);
      W(g, 'M170 ' + T + 'V' + 52, lit); W(g, 'M170 ' + 138 + 'V' + B, lit);
      W(g, 'M170 ' + T + 'H216', F); W(g, 'M244 ' + T + 'H340', F); W(g, 'M340 ' + T + 'H430V' + (M - 28), lit); W(g, 'M430 ' + (M + 28) + 'V' + B + 'H340', lit); W(g, 'M340 ' + B + 'H170', F); W(g, 'M170 ' + B + 'H40V' + (M + 6), A);
      blade(g, 92, T, 128, T, on, 'wire' + (A ? ' on' : ''));
      coilV(g, 170, 52, 138, lit);
      diodeAt(g, 230, T, Math.PI, F);
      W(g, 'M340 ' + T + 'V' + (M - 6) + 'M340 ' + (M + 6) + 'V' + B, lit); capV(g, 340, M, lit, true);
      node(g, 170, T); node(g, 170, B); node(g, 340, T); node(g, 340, B);
      add(g, 'text', { class: 'tm', x: 110, y: T - 20, 'text-anchor': 'middle' }, 'switch');
      add(g, 'text', { class: 'tm', x: 186, y: M + 6 }, 'coil');
      add(g, 'text', { class: 'tm', x: 230, y: T + 30, 'text-anchor': 'middle' }, 'diode');
    }
    var xl = t === 'buck' ? 450 : 430;
    if (lit) bandBox(xl - 17, M - 34, 34, 68, 8);
    add(g, 'rect', { class: 'res' + (lit ? ' on' : ''), x: xl - 11, y: M - 28, width: 22, height: 56 });
    add(g, 'text', { class: 't', x: xl + 20, y: M + 6 }, 'load');
    add(g, 'text', { class: 't', x: (t === 'buck' ? 360 : 340) + 24, y: M + 6 }, 'C');
    if (t === 'buckboost') { add(g, 'text', { class: 'tm', x: xl + 20, y: T + 4 }, 'out −'); }
  }
  function drawDCscope(g, s, t, p, o, ask, tr, y0, px) {
    var X0 = 96, X1 = 512, sx = function (x) { return X0 + x / NP * (X1 - X0); }, D = +p.D / 100;
    // Each trace's scale fits this duty: a round figure above the largest voltage (like a scope's volts per division).
    var vin = t === 'boost' ? cfg.VinB : cfg.Vin, sc = nice(1.25 * Math.max(t === 'buck' ? vin : 0, Math.abs(o.Vout))), hideV = ask === 'Vout';
    var lo = t === 'buckboost' ? -sc : 0, hi = t === 'boost' ? sc : vin;
    var H = 56, gap = 12, y = y0;
    // 1: the pulses after the switch
    var sy1 = function (v) { return y + H - 4 - (v - lo) / (hi - lo) * (H - 8); };
    add(g, 'rect', { class: 'gbox', x: X0, y: y, width: X1 - X0, height: H });
    add(g, 'text', { class: 'ta', x: X0 - 10, y: y + H / 2 + 6, 'text-anchor': 'end' }, 'pulses');
    [lo, hi].forEach(function (v) { var yy = r1(sy1(v)); add(g, 'line', { class: 'tick', x1: X1, y1: yy, x2: X1 + 4, y2: yy }); if (!hideV || v === vin) add(g, 'text', { class: 'ts', x: X1 + 7, y: yy + 5 }, num(v)); });
    if (ask === 'pulses' || (hideV && t !== 'buck')) askTag(g, (X0 + X1) / 2, y + H / 2, 52, '?', 32);
    else {
      add(g, 'path', { class: 'curve', d: polyline(tr.map(function (q) { return [sx(q.x), sy1(q.vx)]; })) });
      if (t === 'buck' && ask !== 'Vout') {
        var ya = r1(sy1(D * vin));
        add(g, 'line', { class: 'avg', x1: X0, y1: ya, x2: X1, y2: ya });
        add(g, 'text', { class: 'ts halo', x: X1 - 6, y: ya - 6, 'text-anchor': 'end' }, 'average');
      }
    }
    var y1 = y + H; y = y1 + gap;
    // 2: the coil's current (shape only)
    add(g, 'rect', { class: 'gbox', x: X0, y: y, width: X1 - X0, height: H });
    add(g, 'text', { class: 'ta', x: X0 - 10, y: y + H / 2 - 3, 'text-anchor': 'end' }, 'coil');
    add(g, 'text', { class: 'ta', x: X0 - 10, y: y + H / 2 + 15, 'text-anchor': 'end' }, 'current');
    var imax = 0; tr.forEach(function (q) { imax = Math.max(imax, q.iL); });
    var sy2 = function (i) { return y + H - 4 - i / Math.max(imax, 1.2) * (H - 8); };
    add(g, 'line', { class: 'axis', x1: X0, y1: r1(sy2(0)), x2: X1, y2: r1(sy2(0)) });
    if (ask === 'iL') askTag(g, (X0 + X1) / 2, y + H / 2, 52, '?', 32);
    else add(g, 'path', { class: 'curve2', d: polyline(tr.map(function (q) { return [sx(q.x), sy2(q.iL)]; })) });
    var y2 = y + H; y = y2 + gap;
    // 3: the output voltage, nearly steady
    var olo = t === 'buckboost' ? -sc : 0, ohi = t === 'buckboost' ? 0 : t === 'buck' ? vin : sc;
    var sy3 = function (v) { return y + H - 4 - (v - olo) / (ohi - olo) * (H - 8); };
    add(g, 'rect', { class: 'gbox', x: X0, y: y, width: X1 - X0, height: H });
    add(g, 'text', { class: 'ta', x: X0 - 10, y: y + H / 2 + 6, 'text-anchor': 'end' }, 'output');
    [olo, ohi].forEach(function (v) { var yy = r1(sy3(v)); add(g, 'line', { class: 'tick', x1: X1, y1: yy, x2: X1 + 4, y2: yy }); if (!hideV || v === 0 || v === vin) add(g, 'text', { class: 'ts', x: X1 + 7, y: yy + 5 }, num(v)); });
    if (ask === 'Vout') askTag(g, (X0 + X1) / 2, y + H / 2, 52, '?', 32);
    else add(g, 'path', { class: 'curve', d: polyline(tr.map(function (q) { return [sx(q.x), sy3(o.Vout) - 2.5 * q.rip]; })) });
    var y3 = y + H;
    if (!ask || ask === 'D') {
      var xc = r1(sx(px));
      add(g, 'line', { class: 'cursor', x1: xc, y1: y0, x2: xc, y2: y3 });
    }
    return y3;
  }

  // ================= the inverter circuits =================
  function sw(g, x, y0, y1, closed, lit, bad) { blade(g, x, y1, x, y0, closed, 'wire' + (bad ? ' bad' : lit ? ' on' : '')); }
  function drawInvCircuit(g, s, p, o, ask, at) {
    var hb = topoOf(p) === 'hbridge', T = 30, B = 160, M = 95, short = !!s.short && ask !== 'short';
    var top = at.top, bot = at.bot, manual = hb && (s.drive === 'manual');
    var curOn = !ask || ask === 'avg' || ask === 'Dat' || ask === 'swing';
    var dirSign = manual ? ((s.pair || 'a') === 'a' ? 1 : -1) : s.current ? (at.i >= 0 ? 1 : -1) : (at.c ? 1 : -1);
    cell(g, 40, M, num(cfg.Vdc) + ' V');
    if (hb) {
      var xl = 200, xr = 360, aOn = manual ? (s.pair || 'a') === 'a' : top, bOn = manual ? (s.pair || 'a') === 'b' : bot;
      if (short) { aOn = true; }
      var tl = aOn, br = aOn && !short, tr2 = bOn && !short, bl = bOn || short;
      W(g, 'M40 ' + (M - 6) + 'V' + T + 'H' + xl, curOn && (tl || tr2) && !short, false);
      W(g, 'M' + xl + ' ' + T + 'H' + xr, curOn && tr2 && !short, false);
      W(g, 'M40 ' + (M + 6) + 'V' + B + 'H' + xl, curOn && (br || bl) && !short, false);
      W(g, 'M' + xl + ' ' + B + 'H' + xr, curOn && br && !short, false);
      if (short) { W(g, 'M40 ' + (M - 6) + 'V' + T + 'H' + xl + 'V44', false, true); W(g, 'M40 ' + (M + 6) + 'V' + B + 'H' + xl + 'V146', false, true); }
      [[xl, tl, bl], [xr, tr2, br]].forEach(function (L, k) {
        var x = L[0];
        W(g, 'M' + x + ' ' + T + 'V44M' + x + ' 76V' + M, curOn && L[1] && !short, short && k === 0);
        W(g, 'M' + x + ' ' + M + 'V114M' + x + ' 146V' + B, curOn && L[2] && !short, short && k === 0);
        sw(g, x, 44, 76, L[1], curOn && L[1], short && k === 0);
        sw(g, x, 114, 146, L[2], curOn && L[2], short && k === 0);
        node(g, x, M); node(g, x, T); node(g, x, B);
      });
      W(g, 'M' + xl + ' ' + M + 'H230M330 ' + M + 'H' + xr, curOn && !short, false);
      coilH(g, 230, 330, M, curOn && !short);
      add(g, 'text', { class: 'tm', x: 280, y: M + 30, 'text-anchor': 'middle' }, 'motor winding');
      if (!short) {
        if (ask === 'dir') askTag(g, 280, M - 32, 52, '?', 30);
        else if (curOn) { add(g, 'line', { class: 'seg', x1: 262, y1: M - 22, x2: 298, y2: M - 22 }); head(g, dirSign > 0 ? 306 : 254, M - 22, dirSign > 0 ? 0 : Math.PI, 6, 'symf on'); }
      }
      add(g, 'text', { class: 'tm', x: xr + 22, y: 64 }, 'IGBTs,');
      add(g, 'text', { class: 'tm', x: xr + 22, y: 84 }, 'drawn as');
      add(g, 'text', { class: 'tm', x: xr + 22, y: 104 }, 'switches');
      if (short) add(g, 'text', { class: 'tw', x: 280, y: M - 22, 'text-anchor': 'middle' }, 'short: + to −');
      return;
    }
    // One leg (or three), returning to the middle of the DC supply.
    var three = !!s.three, legs = three ? [150, 210, 270] : [170];
    var lt = curOn && !short && !three && top, lb = curOn && !short && !three && bot;
    // One leg's current comes back through the middle: with the top switch on, from the middle through the lower
    // capacitor to the − rail (rT); with the bottom on, from the + rail through the upper capacitor (rB). Lit too.
    var rT = lt, rB = lb;
    W(g, 'M40 ' + (M - 6) + 'V' + T + 'H' + legs[0], lt || rB, short);
    W(g, 'M' + legs[0] + ' ' + T + 'H' + (three ? legs[2] : 360), rB, false);
    W(g, 'M40 ' + (M + 6) + 'V' + B + 'H' + legs[0], lb || rT, short);
    W(g, 'M' + legs[0] + ' ' + B + 'H' + (three ? legs[2] : 360), rT, false);
    legs.forEach(function (x, k) {
      var tp = short && k === 0 ? true : top, bt = short && k === 0 ? true : bot;
      if (three && k > 0) { tp = false; bt = false; }
      W(g, 'M' + x + ' ' + T + 'V44M' + x + ' 76V' + M, k === 0 && lt, short && k === 0);
      W(g, 'M' + x + ' ' + M + 'V114M' + x + ' 146V' + B, k === 0 && lb, short && k === 0);
      sw(g, x, 44, 76, tp, curOn && tp && k === 0, short && k === 0);
      sw(g, x, 114, 146, bt, curOn && bt && k === 0, short && k === 0);
      node(g, x, M); if (k > 0 || !three) { node(g, x, T); node(g, x, B); }
      if (three) {
        add(g, 'line', { class: 'wire', x1: x, y1: M, x2: x + 18, y2: M });
        add(g, 'circle', { class: 'term', cx: x + 22, cy: M, r: 4 });
        add(g, 'text', { class: 'tb', x: x + 30, y: M + 6 }, 'UVW'[k]);
      }
    });
    if (three) {
      add(g, 'circle', { class: 'motor', cx: 420, cy: M, r: 36 });
      add(g, 'text', { class: 'tb', x: 420, y: M - 2, 'text-anchor': 'middle' }, 'M');
      add(g, 'text', { class: 'tm', x: 420, y: M + 18, 'text-anchor': 'middle' }, '3~');
      [['U', -26], ['V', 0], ['W', 26]].forEach(function (q) { add(g, 'circle', { class: 'term', cx: 380, cy: M + q[1], r: 4 }); add(g, 'text', { class: 'tb', x: 372, y: M + q[1] + 6, 'text-anchor': 'end' }, q[0]); });
      add(g, 'text', { class: 'tm', x: 470, y: 40, 'text-anchor': 'end' }, 'motor');
      if (short) add(g, 'text', { class: 'tw', x: 360, y: B + 22, 'text-anchor': 'middle' }, 'short: + to −');
      return;
    }
    var xm = 360;
    W(g, 'M170 ' + M + 'H220', curOn && !short && (top || bot), false); W(g, 'M310 ' + M + 'H' + xm, curOn && !short && (top || bot), false);
    coilH(g, 220, 310, M, curOn && !short && (top || bot));
    W(g, 'M' + xm + ' ' + T + 'V' + (62 - 6) + 'M' + xm + ' ' + (62 + 6) + 'V' + M, rB, false);
    W(g, 'M' + xm + ' ' + M + 'V' + (128 - 6) + 'M' + xm + ' ' + (128 + 6) + 'V' + B, rT, false);
    capV(g, xm, 62, rB); capV(g, xm, 128, rT);
    node(g, xm, M);
    add(g, 'text', { class: 'tm', x: xm + 22, y: M + 6 }, 'middle');
    add(g, 'text', { class: 'tm', x: 265, y: M + 30, 'text-anchor': 'middle' }, 'motor winding');
    add(g, 'text', { class: 'tm', x: 156, y: 66, 'text-anchor': 'end' }, 'top');
    add(g, 'text', { class: 'tm', x: 156, y: 136, 'text-anchor': 'end' }, 'bottom');
    if (!short && (top || bot) && curOn) {
      if (ask === 'dir') askTag(g, 265, M - 30, 52, '?', 30);
      else { add(g, 'line', { class: 'seg', x1: 248, y1: M - 22, x2: 284, y2: M - 22 }); head(g, dirSign > 0 ? 292 : 240, M - 22, dirSign > 0 ? 0 : Math.PI, 6, 'symf on'); }
    }
    if (short) add(g, 'text', { class: 'tw', x: 258, y: M - 22, 'text-anchor': 'middle' }, 'short: + to −');
    if (!top && !bot && !short) add(g, 'text', { class: 'ta', x: 265, y: M - 18, 'text-anchor': 'middle' }, 'both off');
  }
  function drawInvScope(g, s, p, o, ask, tr, y0, tp) {
    var hb = topoOf(p) === 'hbridge', X0 = 96, X1 = 506, sx = function (t) { return X0 + t / TW * (X1 - X0); };
    var Tc = 1000 / cfg.fc, at = atOf(p), tc = Math.round(at / Tc) * Tc, y = y0, manual = hb && s.drive === 'manual';
    var H1 = 64, H2 = 104, gap = 12;
    // 1: the sine against the triangle, or the two gate signals
    if (s.gates && !hb) {
      add(g, 'rect', { class: 'gbox', x: X0, y: y, width: X1 - X0, height: H1 });
      add(g, 'text', { class: 'ta', x: X0 - 10, y: y + 20, 'text-anchor': 'end' }, 'top gate');
      add(g, 'text', { class: 'ta', x: X0 - 10, y: y + 52, 'text-anchor': 'end' }, 'bottom');
      add(g, 'path', { class: 'curve', d: invLine(tr.filter(function (q, k) { return k % 2 === 0; }).map(function (q) { return [sx(q.t), q.top ? y + 8 : y + 26]; })) });
      add(g, 'path', { class: 'curve2', d: invLine(tr.filter(function (q, k) { return k % 2 === 0; }).map(function (q) { return [sx(q.t), q.bot ? y + 38 : y + 56]; })) });
      // Point at one dead time: the first fall of the top gate after the marked moment's start.
      for (var k = Math.round((tc - Tc / 2) / DT) + 1; k < tr.length; k++) {
        if (tr[k - 1].c && !tr[k].c) { var xd = r1(sx(tr[k].t + DEAD * Tc / 2)); add(g, 'text', { class: 'ts halo', x: xd, y: y - 6, 'text-anchor': 'middle' }, 'dead time'); add(g, 'line', { class: 'guide', x1: xd, y1: y + 2, x2: xd, y2: y + H1 - 2 }); break; }
      }
      y += H1 + gap;
    } else if (!manual) {
      add(g, 'rect', { class: 'gbox', x: X0, y: y, width: X1 - X0, height: H1 });
      var my = y + H1 / 2, ra = H1 / 2 - 5, sq = hb && s.drive === 'square';
      add(g, 'text', { class: 'ta', x: X0 - 10, y: my - 3, 'text-anchor': 'end' }, sq ? 'swap' : 'sine and');
      add(g, 'text', { class: 'ta', x: X0 - 10, y: my + 15, 'text-anchor': 'end' }, sq ? 'each half' : 'triangle');
      if (!sq) add(g, 'path', { class: 'tri2', d: invLine(tr.filter(function (q, k) { return k % 5 === 0 || Math.abs(Math.abs(q.tri) - 1) < 0.02; }).map(function (q) { return [sx(q.t), my - ra * q.tri]; })) });
      if (s.three && !hb) [1, 2].forEach(function (k) {
        add(g, 'path', { class: 'curve3', d: invLine(tr.filter(function (q, j) { return j % 10 === 0; }).map(function (q) { return [sx(q.t), my - ra * (+p.m / 100) * Math.sin(2 * Math.PI * (+p.fo) * q.t / 1000 - k * 2 * Math.PI / 3)]; })) });
      });
      add(g, 'path', { class: 'curve', d: invLine(tr.filter(function (q, k) { return k % 5 === 0; }).map(function (q) { return [sx(q.t), my - ra * (sq ? (Math.sin(2 * Math.PI * (+p.fo) * q.t / 1000) >= 0 ? 0.8 : -0.8) : q.ref)]; })) });
      if (s.three && !hb) add(g, 'text', { class: 'tn halo', x: X0 + 6, y: y + 16 }, 'U');
      y += H1 + gap;
    }
    // 2: the leg's pulses (or the winding's volts), their averages and the motor current
    var lo = hb ? -cfg.Vdc : 0, hi = cfg.Vdc, Y0 = y, Y1 = y + H2;
    var sy = function (v) { return Y1 - 5 - (v - lo) / (hi - lo) * (H2 - 10); };
    var marked = S().at != null || ['avg', 'Dat', 'swing'].some(function (k) { return ask === k || (s.readouts || []).indexOf(k) >= 0; });
    if (!manual && ask !== 'current' && marked) {   // the marked pulse
      add(g, 'rect', { class: 'band', x: r1(sx(Math.max(0, tc - Tc / 2))), y: Y0, width: r1(sx(Math.min(TW, tc + Tc / 2)) - sx(Math.max(0, tc - Tc / 2))), height: H2 });
    }
    add(g, 'rect', { class: 'gbox', x: X0, y: Y0, width: X1 - X0, height: H2 });
    add(g, 'text', { class: 'ta', x: X0 - 10, y: (Y0 + Y1) / 2 - 3, 'text-anchor': 'end' }, hb ? 'winding' : 'leg');
    add(g, 'text', { class: 'ta', x: X0 - 10, y: (Y0 + Y1) / 2 + 15, 'text-anchor': 'end' }, 'volts');
    (hb ? [-cfg.Vdc, 0, cfg.Vdc] : [0, cfg.Vdc / 2, cfg.Vdc]).forEach(function (v) { var yy = r1(sy(v)); add(g, 'line', { class: 'tick', x1: X1, y1: yy, x2: X1 + 4, y2: yy }); add(g, 'text', { class: 'ts', x: X1 + 7, y: yy + 5 }, num(v)); });
    var mid = hb ? 0 : cfg.Vdc / 2;
    add(g, 'line', { class: 'guide', x1: X0, y1: r1(sy(mid)), x2: X1, y2: r1(sy(mid)) });
    if (ask === 'pulses') askTag(g, (X0 + X1) / 2, (Y0 + Y1) / 2, 52, '?', 32);
    else add(g, 'path', { class: 'curve', d: invLine(tr.map(function (q) { return [sx(q.t), sy(hb ? (q.c ? cfg.Vdc : -cfg.Vdc) : (q.c ? cfg.Vdc : 0))]; })) });
    var hideAvg = ask === 'avg' || ask === 'Dat' || ask === 'swing';
    if (s.avgs && !hideAvg) {
      var pts = [];
      for (var c = 0; c <= TW + 1e-9; c += Tc) {
        var a0 = Math.max(0, c - Tc / 2), a1 = Math.min(TW, c + Tc / 2), sum = 0, nn = 0;
        tr.forEach(function (q) { if (q.t >= a0 && q.t < a1) { sum += hb ? (q.c ? 1 : -1) : (q.c ? 1 : 0); nn++; } });
        if (!nn) continue;
        var v = sum / nn * cfg.Vdc;
        add(g, 'line', { class: 'seg', x1: r1(sx(a0) + 2), y1: r1(sy(v)), x2: r1(sx(a1) - 2), y2: r1(sy(v)) });
        pts.push([sx(c), sy(v)]);
      }
      add(g, 'path', { class: 'avg', d: invLine(pts), fill: 'none' });
    }
    if (s.current) {
      if (ask === 'current') askTag(g, (X0 + X1) / 2, (Y0 + Y1) / 2, 144, 'current ?', 32);   // says what is asked
      else add(g, 'path', { class: 'curve2', d: invLine(tr.filter(function (q, k) { return k % 2 === 0; }).map(function (q) { return [sx(q.t), (Y0 + Y1) / 2 - q.i * (H2 / 2 - 12)]; })) });
    }
    if (hideAvg) askTag(g, r1(sx(K.clamp(tc, Tc, TW - Tc))), Y0 - 2, 44, '?', 30);
    var labs = [];
    if (s.avgs && !hideAvg) labs.push(['averages', 'seg']);
    if (s.current && ask !== 'current') labs.push(['motor current', 'curve2']);
    labs.forEach(function (L, k) {   // a key under the panel
      var x = X0 + 10 + k * 180, yy = Y1 + 20;
      add(g, 'line', { class: L[1], x1: x, y1: yy - 5, x2: x + 26, y2: yy - 5 });
      add(g, 'text', { class: 'ts', x: x + 34, y: yy }, L[0]);
    });
    if (!ask) {
      var xc = r1(sx(K.clamp(tp, 0, TW)));
      add(g, 'line', { class: 'cursor', x1: xc, y1: y0, x2: xc, y2: Y1 });
    }
    return Y1 + (labs.length ? 26 : 0);
  }

  // ================= draw =================
  var RULES = {
    buck: function (o, p) { return ['Vout = D × Vin', ' = ' + num(p.D / 100) + ' × ' + num(cfg.Vin)]; },
    boost: function (o, p) { return ['Vout = Vin ÷ (1 − D)', ' = ' + num(cfg.VinB) + ' ÷ (1 − ' + num(p.D / 100) + ')']; },
    buckboost: function (o, p) { return ['Vout = −Vin × D ÷ (1 − D)', ' = −' + num(cfg.Vin) + ' × ' + num(p.D / 100) + ' ÷ ' + num(1 - p.D / 100)]; },
    leg: function (o, p) { return ['average = D × Vdc', ' = ' + num(Math.round(o.Dat * 100) / 100) + ' × ' + num(cfg.Vdc)]; },
  };
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, o = last.o, t = topoOf(p), dc = isDC(t);
    var held = card.asking() || quiet() || !!s.still, y = 176, bottom = 176;
    while (art.firstChild) art.removeChild(art.firstChild);
    var g = add(art, 'g', {});
    HG = add(g, 'g', {});
    var showScope = s.scope !== false && !(s.scope === 'ask' && ask);
    if (dc) {
      var Dd = +p.D / 100, tr = simDC(t, Dd), px = held ? (s.hold === 'off' ? Dd + (1 - Dd) / 2 : 0.5 * Dd) : tcur, q = tr[Math.round(K.clamp(px, 0, NP) / NP * NDC)];
      drawDCcircuit(g, t, p, o, ask, q.on);
      bottom = 170;
      if (s.rule && RULES[s.rule]) { var rl = RULES[s.rule](o, p); add(g, 'text', { class: 'trule', x: 290, y: 196, 'text-anchor': 'middle' }, rl[0] + (ask ? ' = ?' : rl[1])); y = 214; bottom = 204; }
      if (showScope) bottom = drawDCscope(g, s, t, p, o, ask, tr, y, px);
    } else {
      var tri = simInv(p, s), tp = held ? atOf(p) : tcur, qi = tri[Math.round(K.clamp(tp, 0, TW) / DT)];
      drawInvCircuit(g, s, p, o, ask, qi);
      bottom = 178;
      if (s.rule && RULES[s.rule]) { var rl2 = RULES[s.rule](o, p); add(g, 'text', { class: 'trule', x: 290, y: 200, 'text-anchor': 'middle' }, rl2[0] + (ask ? ' = ?' : rl2[1])); y = 216; bottom = 208; }
      else y = 190;
      if (showScope) bottom = drawInvScope(g, s, p, o, ask, tri, y, tp);
    }
    var top = dc ? 2 : 12;
    svg.setAttribute('viewBox', '0 ' + top + ' 560 ' + Math.ceil(bottom + 6 - top));
    var names = { buck: 'a buck converter: a ' + num(cfg.Vin) + ' V supply, a switch, a diode, a coil, a capacitor and a load', boost: 'a boost converter: a ' + num(cfg.VinB) + ' V supply, a coil, a switch across the line, a diode, a capacitor and a load',
      buckboost: 'a buck-boost converter: a ' + num(cfg.Vin) + ' V supply, a switch, a coil across the line, a reversed diode, a capacitor and a load', hbridge: 'an H-bridge of four switches on a ' + num(cfg.Vdc) + ' V DC supply with a motor winding across the middle',
      leg: (s.three ? 'three inverter legs feeding a motor' : 'one inverter leg feeding a motor winding that returns to the middle of the DC supply') + ', on ' + num(cfg.Vdc) + ' V DC' };
    svg.setAttribute('aria-label', 'The circuit is ' + names[t] + '. ' + (!showScope ? '' : dc ? 'Below, a scope shows the pulses after the switch, the coil\'s current and the output over four switching cycles.' :
      'Below, a scope shows the sine the control circuit wants against a fast triangle, and the pulses it makes' + (s.current ? ', with the motor current drawn over them.' : '.')) + (ask ? ' Part of it is the question.' : ''));
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(p) {
    var s = S(), ask = askOf(), t = topoOf(p);
    var def = isDC(t) ? ['D'] : t === 'leg' ? (pwmOf(p) === 'fixed' ? ['D'] : ['m']) : (s.drive === 'manual' ? ['pair'] : ['fo']);
    var want = s.controls || def;
    Object.keys(C).forEach(function (k) { vis(C[k], want.indexOf(k) >= 0 && k !== ask); });
    var rs = s.readouts || [], any = false;
    Object.keys(RO).forEach(function (k) { var on = rs.indexOf(k) >= 0; RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      D: deep({ min: 10, max: 90, step: 5, value: 50 }, lesson.D),
      m: deep({ min: 0, max: 100, step: 5, value: 60 }, lesson.m),
      fo: deep({ min: 10, max: 100, step: 5, value: 50 }, lesson.fo),
      Vin: lesson.Vin || 24, VinB: lesson.VinB || 5, Vdc: lesson.Vdc || 540, fc: lesson.fc || 600, tau: lesson.tau || 15.9,
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 12 560 390', width: '100%', role: 'img', 'aria-label': 'A converter' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    var pct = function (v) { return K.fmt(v, { decimals: 0 }) + '%'; };
    C.D = K.control({ id: 'D', label: 'Duty cycle D', min: cfg.D.min, max: cfg.D.max, step: cfg.D.step, value: cfg.D.value, fmt: pct, into: card.controls });
    C.m = K.control({ id: 'm', label: 'Width swing', min: cfg.m.min, max: cfg.m.max, step: cfg.m.step, value: cfg.m.value, fmt: pct, into: card.controls });
    C.fo = K.control({ id: 'fo', label: 'Pattern repeats', min: cfg.fo.min, max: cfg.fo.max, step: cfg.fo.step, value: cfg.fo.value, fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' Hz'; }, into: card.controls });
    C.topo = K.choice({ id: 'topo', label: 'Converter', options: [{ value: 'buck', label: 'Buck' }, { value: 'boost', label: 'Boost' }, { value: 'buckboost', label: 'Buck-boost' }], value: 'buck', into: card.controls });
    C.pair = K.choice({ id: 'pair', label: 'Switches on', options: [{ value: 'a', label: 'Top left, bottom right' }, { value: 'b', label: 'Top right, bottom left' }], value: 'a', into: card.controls });
    [['Vout', 'Output voltage', vfmt], ['Dat', 'Duty of this pulse', function (v) { return K.fmt(v * 100, { decimals: 0 }) + '%'; }], ['avg', 'Its average', vfmt],
      ['swing', 'From the middle', function (v) { return (v > 0.05 ? '+' : '') + vfmt(v); }], ['n', 'Pulses each cycle', function (v) { return K.fmt(v, { decimals: 0 }); }]].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: x[2], into: card.readouts });
    });
    K.model(solve);
    anim = K.anim({
      button: false, into: card.controls,
      step: function (dt) {
        if (!last || card.asking() || S().still) return false;
        var dc = isDC(topoOf(last.p)), span = dc ? NP : TW;
        tcur += dt * span / (dc ? PLAY_DC : PLAY_INV);
        if (tcur > span) tcur -= span;
        draw();
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      arrange(p);
      draw();
      if (!card.asking() && !S().still && !quiet() && !anim.playing()) anim.play();
    });

    // Known answers, worked by hand.
    var base = { topo: 'buck', inv: 'dc', D: 50, m: 60, fo: 50, pair: 'a', at: 5, pwm: 'sine' };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    K.check('A buck from 24 V gives D × Vin: 6 V at 25 %, 12 V at 50 %; 5 V needs D = 5 ÷ 24 = 0.21, 18 V needs 0.75', function () {
      return K.near(at2({ D: 25 }).Vout, 6, 1e-9) && K.near(at2().Vout, 12, 1e-9) && Math.abs(5 / cfg.Vin - 0.21) < 0.005 && K.near(at2({ D: 75 }).Vout, 18, 1e-9);
    });
    K.check('A boost from 5 V gives Vin ÷ (1 − D): 10 V at 50 %, 25 V at 80 %; a buck-boost from 24 V at 25 % gives −8 V, at 50 % −24 V', function () {
      return K.near(at2({ topo: 'boost' }).Vout, 10, 1e-9) && K.near(at2({ topo: 'boost', D: 80 }).Vout, 25, 1e-9) && K.near(at2({ topo: 'buckboost', D: 25 }).Vout, -8, 1e-9) && K.near(at2({ topo: 'buckboost' }).Vout, -24, 1e-9);
    });
    K.check('The buck\'s pulses average D × 24 V, and its coil current rises while the switch is on, falls while it is off, and never reaches zero (10 % to 90 %)', function () {
      var ok = true;
      [10, 50, 90].forEach(function (d) {
        var tr = simDC('buck', d / 100), sum = 0, lo = Infinity;
        tr.slice(0, NDC).forEach(function (q) { sum += q.vx; lo = Math.min(lo, q.iL); });
        ok = ok && Math.abs(sum / NDC - d / 100 * cfg.Vin) < 0.1 && lo > 0 && tr[5].iL > tr[1].iL === (d / 100 > 5 / NDC * NP);
      });
      return ok;
    });
    K.check('On 540 V the leg averages D × 540: 50 % at a zero crossing gives 270 V (the middle), 80 % at the top 432 V (162 V above), 20 % at the bottom 108 V; a quarter of the time gives 135 V; 70 % gives 378 V', function () {
      var z = at2({ inv: 'leg', at: 0 }), tp = at2({ inv: 'leg', at: 5 }), bt = at2({ inv: 'leg', at: 15 });
      return K.near(z.Dat, 0.5, 1e-9) && K.near(z.avg, 270, 1e-9) && K.near(tp.Dat, 0.8, 1e-9) && K.near(tp.avg, 432, 1e-9) && K.near(tp.swing, 162, 1e-9) && K.near(bt.avg, 108, 1e-9) &&
        K.near(at2({ inv: 'leg', pwm: 'fixed', D: 25 }).avg, 135, 1e-9) && K.near(at2({ inv: 'leg', pwm: 'fixed', D: 70 }).avg, 378, 1e-9) && K.near(at2().n, 12, 1e-9);
    });
    K.check('Sine-shaped widths give the winding a near-sine current (a lagging 50 Hz sine fits it, leaving only a small ripple), while swapping each half-cycle gives a zigzag that turns at each swap; the two switches in a leg are never on together', function () {
      var sp = simInv({ inv: 'hbridge', m: 60, fo: 50, D: 50 }, { drive: 'spwm' }), sq = simInv({ inv: 'hbridge', m: 60, fo: 50, D: 50 }, { drive: 'square' }), lg = simInv({ inv: 'leg', m: 60, fo: 50, D: 50, pwm: 'sine' }, {});
      // The best-fitting 50 Hz sine (least squares): what is left over is the small ripple.
      var a = 0, b = 0, ss = 0, rr = 0, n = sp.length;
      sp.forEach(function (q) { var w = 2 * Math.PI * 50 * q.t / 1000; a += q.i * Math.sin(w); b += q.i * Math.cos(w); ss += q.i * q.i; });
      a *= 2 / n; b *= 2 / n;
      sp.forEach(function (q) { var w = 2 * Math.PI * 50 * q.t / 1000, e = q.i - a * Math.sin(w) - b * Math.cos(w); rr += e * e; });
      var turns = []; for (var k = 2; k < sq.length; k++) if ((sq[k].i - sq[k - 1].i) * (sq[k - 1].i - sq[k - 2].i) < 0) turns.push(sq[k - 1].t);
      var onSwaps = turns.every(function (t) { return Math.abs(t / 10 - Math.round(t / 10)) < 0.05; });
      return Math.sqrt(rr / ss) < 0.2 && b < 0 && turns.length >= 3 && turns.length <= 5 && onSwaps && lg.every(function (q) { return !(q.top && q.bot); });
    });
  }

  function show(state) {
    state = state || {};
    if (!C.D) return;
    ['D', 'm', 'fo'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    var t = state.topo || 'buck';
    C.topo.set(isDC(t) ? t : 'buck', true);
    C.pair.set(state.pair === 'b' ? 'b' : 'a', true);
    tcur = isDC(t) ? 0 : state.at != null ? +state.at : 5;
    if (!quiet() && !state.still && !(card && card.asking())) Promise.resolve().then(function () { if (anim && !anim.playing()) anim.play(); });
  }

  return { mount: mount, show: show };
})();
