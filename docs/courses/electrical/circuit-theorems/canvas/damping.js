/* ===== Damping: Module 6's canvas for lesson i8 (second-order transients) =====
   Along the top, a series circuit switched onto DC: a supply, a switch, a resistor, a coil and a capacitor. Below it,
   what happens after the switch closes, from rest (the capacitor empty, no current): the capacitor's voltage (navy,
   the left scale) and the current (teal, the right scale) against time, a dashed line at the supply voltage where the
   capacitor ends up. A resistance slider takes it from underdamped ringing, through critical, to an overdamped creep;
   the damping ratio comes from the rule ζ = (R ÷ 2) × √(C ÷ L) (a rule written out, never a triangle), and a label
   names the kind of settling. A time cursor can show the energy in each store at one moment: ½Li² in the coil and
   ½Cv² in the capacitor, passing back and forth. Every curve is the exact response of an ideal series RLC circuit.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     V      the supply in V (default 24)
     L      the coil in H (default 0.01: 10 mH)
     C      the capacitor in F (default 0.0001: 100 µF)
     R      {min, max, step, value}: the resistance slider in Ω (default 1 to 60 Ω in 1 Ω steps, opening on 2 Ω)
     tmax   the time axis in ms (default 40)
     Vtop   the left scale's top in V (default 50); the current's scale matches it at 20 V per A unless Itop is
            given (default Vtop ÷ 20 A); the zero line sits so the current can swing below it

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     R          the slider on entering the step (left out: kept)
     controls   what Dan may use: any of 'R', 't' (the time cursor, 0 to tmax), 'play' (a "Switch on" button that
                draws the curves again from the switching) (default ['R']). Two sliders at most. The opening step needs
                one in view. A slider asked about hides until answered.
     curves     'both' (default) | 'v' (the capacitor's voltage alone) | 'i' (the current alone)
     kind       true (default): the kind of settling named top right (under the energy bars with cursor):
                "underdamped: it rings" (ζ below 1), "critically damped" (ζ = 1), "overdamped: it creeps" (ζ above 1)
     rule       true: the rule written out in one line under the circuit, "ζ = (R ÷ 2) × √(C ÷ L)", with this step's
                numbers worked in after it ("= (2 ÷ 2) × √(0.0001 ÷ 0.01) = 0.1"), a clear gap above the graph's titles
     peak       true: the first peak of the capacitor's voltage marked with its value (underdamped only)
     period     true: the first two peaks bracketed with the time between them (underdamped only)
     cursor     true: a dashed line at the 't' slider's time, dots on both curves, and two bars beside the circuit,
                the energy in the coil (½Li²) and in the capacitor (½Cv²) at that moment, in mJ
     ghost      a resistance in Ω: that curve drawn too, muted and dashed, labelled with its R (to compare)
     readouts   the card's readouts: any of 'zeta' (ζ), 'f0' (the series resonant frequency, 1 ÷ (2π√(LC)), Hz),
                'Rcrit' (the resistance that makes ζ = 1, 2 × √(L ÷ C)) (default ['zeta'])
     ask        what the open question asks; its place shows "?" and nothing gives it away:
                'zeta' (its readout and the worked rule; the kind label waits) | 'kind' (the label; the curves and the
                worked rule wait too, as the shape is the answer) | 'curve' (the curves wait) | 'peak' | 'period' |
                'R' (that slider hides) | 'f0' | 'Rcrit'. While a question is open the card shows every readout as ?.
   The curves draw themselves over about 3 s as the step opens (shown whole while a question is open), and redraw
   whole at once when R moves.
*/
const CANVAS = (function () {
  var PLAY = 3;   // seconds the curves take to draw (drawing pace only)
  var cfg, card, svg, last = null, anim = null, crop = null;
  var C = {}, RO = {};
  var CLK = { t: 1 };   // how much of the time axis is drawn, 0 to 1

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace('-', '−'); }

  // ---- the model: an ideal series RLC switched onto V from rest ----
  function zetaOf(R) { return (R / 2) * Math.sqrt(cfg.C / cfg.L); }
  // {v: the capacitor's voltage, i: the current} t seconds after switching.
  function resp(R, t) {
    var V = cfg.V, L = cfg.L, Cc = cfg.C, a = R / (2 * L), w0 = 1 / Math.sqrt(L * Cc), z = a / w0;
    if (t <= 0) return { v: 0, i: 0 };
    if (Math.abs(z - 1) < 1e-9) { var e = Math.exp(-a * t); return { v: V * (1 - e * (1 + a * t)), i: (V / L) * t * e }; }
    if (z < 1) {
      var wd = Math.sqrt(w0 * w0 - a * a), ea = Math.exp(-a * t);
      return { v: V * (1 - ea * (Math.cos(wd * t) + (a / wd) * Math.sin(wd * t))), i: (V / (wd * L)) * ea * Math.sin(wd * t) };
    }
    var r = Math.sqrt(a * a - w0 * w0), s1 = -a + r, s2 = -a - r, e1 = Math.exp(s1 * t), e2 = Math.exp(s2 * t);
    return { v: V * (1 + (s2 * e1 - s1 * e2) / (s1 - s2)), i: (V / L) * (e1 - e2) / (s1 - s2) };
  }
  // The underdamped peaks of v: at t = kπ ÷ ωd (where the current is zero).
  function peaks(R) {
    var L = cfg.L, Cc = cfg.C, a = R / (2 * L), w0 = 1 / Math.sqrt(L * Cc);
    if (a >= w0) return [];
    var wd = Math.sqrt(w0 * w0 - a * a), out = [];
    for (var k = 1; k * Math.PI / wd <= cfg.tmax / 1000; k += 2) out.push(k * Math.PI / wd);
    return out;
  }
  function hideCurve0(ask) { return ask === 'curve' || ask === 'kind'; }
  function kindOf(z) { return Math.abs(z - 1) < 1e-9 ? 'critically damped' : z < 1 ? 'underdamped: it rings' : 'overdamped: it creeps'; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function pts(list) { return list.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  function pill(g, x, y, text, cls, anchor) {
    var w = String(text).length * 8.6 + 12, x0 = anchor === 'start' ? x - 6 : anchor === 'end' ? x - w + 6 : x - w / 2;
    add(g, 'rect', { class: 'pill', x: r1(x0), y: r1(y - 18), width: r1(w), height: 25, rx: 6 });
    return add(g, 'text', { class: cls || 't', x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' }, text);
  }
  function askTag(g, x, y, w, text, h) {
    h = h || 30;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }

  // ---- the circuit along the top ----
  function drawCircuit(g, lab, R) {
    var X0 = 40, X1 = 330, T = 26, B = 112, MY = 69;
    add(g, 'path', { class: 'wire', d: 'M' + X0 + ' ' + (MY - 6) + 'V' + T + 'H96M128 ' + T + 'H148M198 ' + T + 'H222M274 ' + T + 'H' + X1 + 'V' + (MY - 6) + 'M' + X1 + ' ' + (MY + 6) + 'V' + B + 'H' + X0 + 'V' + (MY + 6) });
    add(g, 'line', { class: 'plate', x1: X0 - 16, y1: MY - 6, x2: X0 + 16, y2: MY - 6, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: X0 - 8, y1: MY + 6, x2: X0 + 8, y2: MY + 6, 'stroke-width': 6 });
    add(lab, 'text', { class: 'tb', x: X0 - 20, y: MY - 2, 'text-anchor': 'end' }, '+');
    add(lab, 'text', { class: 'tb', x: X0 + 22, y: MY + 6 }, num(cfg.V) + ' V');
    // The switch, closed.
    add(g, 'circle', { class: 'term', cx: 99, cy: T, r: 3.5 }); add(g, 'circle', { class: 'term', cx: 125, cy: T, r: 3.5 });
    add(g, 'line', { class: 'wire', x1: 99, y1: T, x2: 125, y2: T });
    add(lab, 'text', { class: 'tm', x: 112, y: T + 26, 'text-anchor': 'middle' }, 'switch');
    add(g, 'rect', { class: 'res', x: 148, y: T - 10, width: 50, height: 20 });
    add(lab, 'text', { class: 't', x: 173, y: T + 30, 'text-anchor': 'middle' }, askOf() === 'R' ? 'R' : num(R) + ' Ω');
    var d = 'M222 ' + T; for (var k = 0; k < 4; k++) d += 'a6.5 6.5 0 0 1 13 0';
    add(g, 'path', { class: 'coil', d: d });
    add(lab, 'text', { class: 't', x: 248, y: T + 30, 'text-anchor': 'middle' }, num(cfg.L * 1000) + ' mH');
    add(g, 'rect', { class: 'plateC', x: X1 - 18, y: MY - 8, width: 36, height: 4 });
    add(g, 'rect', { class: 'plateC', x: X1 - 18, y: MY + 4, width: 36, height: 4 });
    add(lab, 'text', { class: 't', x: X1 - 24, y: MY + 6, 'text-anchor': 'end' }, num(cfg.C * 1e6) + ' µF');
  }

  // ---- the graph ----
  var GX0 = 70, GX1 = 486, GY0 = 182, GY1 = 346;
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), R = +last.p.R, z = zetaOf(R), tmax = cfg.tmax / 1000;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {}), back = add(root, 'g', {}), g = add(root, 'g', {}), lab = add(root, 'g', {});
    drawCircuit(g, lab, R);
    // Scales: volts on the left, amps on the right, the zero line shared.
    var Vtop = cfg.Vtop, Itop = cfg.Itop, Vbot = -cfg.Vbot, zero = GY0 + (GY1 - GY0) * Vtop / (Vtop - Vbot);
    var showI = s.curves !== 'v', showV = s.curves !== 'i';
    var gx = function (t) { return GX0 + t / tmax * (GX1 - GX0); };
    var gyV = function (v) { return zero - K.clamp(v / Vtop, Vbot / Vtop - 0.04, 1.04) * (zero - GY0); };
    var gyI = function (i) { return zero - K.clamp(i / Itop, Vbot / Vtop - 0.04, 1.04) * (zero - GY0); };
    add(back, 'rect', { class: 'gbox', x: GX0, y: GY0, width: GX1 - GX0, height: GY1 - GY0 });
    add(back, 'line', { class: 'axis', x1: GX0, y1: r1(zero), x2: GX1, y2: r1(zero) });
    add(back, 'line', { class: 'guide', x1: GX0, y1: r1(gyV(cfg.V)), x2: GX1, y2: r1(gyV(cfg.V)) });
    add(lab, 'text', { class: 'tn', x: GX0 - 8, y: r1(gyV(cfg.V) + 5), 'text-anchor': 'end' }, num(cfg.V));
    add(lab, 'text', { class: 'tn', x: GX0 - 8, y: GY0 + 6, 'text-anchor': 'end' }, num(Vtop));
    add(lab, 'text', { class: 'tn', x: GX0 - 8, y: r1(zero + 5), 'text-anchor': 'end' }, '0');
    if (showV) add(lab, 'text', { class: 'tn', x: GX0 - 30, y: GY0 - 12 }, 'capacitor\'s voltage (V)');
    if (showI) {
      add(lab, 'text', { class: 'tc', x: GX1 + 8, y: GY0 + 6 }, num(Itop));
      add(lab, 'text', { class: 'tc', x: GX1 + 8, y: r1(zero + 5) }, '0');
      add(lab, 'text', { class: 'tc', x: GX1 + 8, y: GY1 + 2 }, '−' + num(Itop * cfg.Vbot / Vtop));
      add(lab, 'text', { class: 'tc', x: GX1 + 30, y: GY0 - 12, 'text-anchor': 'end' }, 'current (A)');
    }
    add(lab, 'text', { class: 'tm', x: GX0, y: GY1 + 22, 'text-anchor': 'middle' }, '0');
    add(lab, 'text', { class: 'tm', x: GX1, y: GY1 + 22, 'text-anchor': 'middle' }, num(cfg.tmax) + ' ms');
    add(lab, 'text', { class: 'tm', x: (GX0 + GX1) / 2, y: GY1 + 22, 'text-anchor': 'middle' }, 'time after the switch closes');
    // A muted comparison curve.
    if (s.ghost != null && !hideCurve0(ask) && showV) {
      var gp = [];
      for (var j = 0; j <= 240; j++) { var tg = tmax * j / 240; gp.push([gx(tg), gyV(resp(+s.ghost, tg).v)]); }
      add(back, 'polyline', { class: 'ghost', points: pts(gp) });
      var gend = resp(+s.ghost, tmax * 0.75);
      pill(lab, gx(tmax * 0.75), r1(gyV(gend.v) + 26), num(+s.ghost) + ' Ω', 'tm', 'middle');
    }
    // The curves, as far as the clock has run.
    var upto = card.asking() || quiet() ? 1 : CLK.t, n = 320, vp = [], ip = [];
    var hideCurve = ask === 'curve' || ask === 'kind';
    if (!hideCurve) {
      for (var k = 0; k <= n * upto; k++) { var t = tmax * k / n, q = resp(R, t); vp.push([gx(t), gyV(q.v)]); ip.push([gx(t), gyI(q.i)]); }
      if (showI) add(g, 'polyline', { class: 'curveI', points: pts(ip) });
      if (showV) add(g, 'polyline', { class: 'curveV', points: pts(vp) });
    } else askTag(lab, (GX0 + GX1) / 2, (GY0 + zero) / 2, 52, '?');
    // Marks: the first peak, the time between peaks.
    var pk = peaks(R), drawn = upto >= 1;
    if (s.peak && pk.length && drawn && !hideCurve0(ask)) {
      var p1 = resp(R, pk[0]);
      add(g, 'circle', { class: 'dotV', cx: r1(gx(pk[0])), cy: r1(gyV(p1.v)), r: 5 });
      if (ask === 'peak') askTag(lab, r1(gx(pk[0]) + 34), r1(gyV(p1.v) - 4), 48, '?', 28);
      else pill(lab, r1(gx(pk[0]) + 10), r1(gyV(p1.v) + 2), f2(p1.v) + ' V', 'tn', 'start');
    }
    if (s.period && pk.length >= 2 && drawn && !hideCurve0(ask)) {
      var xa = gx(pk[0]), xb = gx(pk[1]), yb = r1(gyV(cfg.V) + 8);
      add(g, 'line', { class: 'dim', x1: r1(xa), y1: yb, x2: r1(xb), y2: yb });
      add(g, 'line', { class: 'dim', x1: r1(xa), y1: yb - 6, x2: r1(xa), y2: yb + 6 });
      add(g, 'line', { class: 'dim', x1: r1(xb), y1: yb - 6, x2: r1(xb), y2: yb + 6 });
      [pk[0], pk[1]].forEach(function (tp) { add(g, 'line', { class: 'guide', x1: r1(gx(tp)), y1: yb - 6, x2: r1(gx(tp)), y2: r1(gyV(resp(R, tp).v) + 6) }); });
      if (ask === 'period') askTag(lab, r1((xa + xb) / 2), yb + 20, 48, '?', 26);
      else pill(lab, r1((xa + xb) / 2), yb + 26, f2((pk[1] - pk[0]) * 1000) + ' ms', 'tb', 'middle');
    }
    // The time cursor and the two stores.
    if (s.cursor) {
      var tc = K.clamp(+last.p.t / 1000, 0, tmax), qc = resp(R, tc), xc = gx(tc);
      add(back, 'line', { class: 'cur', x1: r1(xc), y1: GY0, x2: r1(xc), y2: GY1 });
      if (!hideCurve0(ask)) {
        if (showV) add(g, 'circle', { class: 'dotV', cx: r1(xc), cy: r1(gyV(qc.v)), r: 5.5 });
        if (showI) add(g, 'circle', { class: 'dotI', cx: r1(xc), cy: r1(gyI(qc.i)), r: 5.5 });
      }
      var EL = 0.5 * cfg.L * qc.i * qc.i * 1000, EC = 0.5 * cfg.C * qc.v * qc.v * 1000, Emax = 0.5 * cfg.C * Math.pow(2 * cfg.V, 2) * 1000;
      var bx = 362, bw = 96, rows = [['coil ½Li²', EL], ['capacitor ½Cv²', EC]];
      rows.forEach(function (rw, k) {
        var yy = 42 + k * 50;
        add(lab, 'text', { class: 'ta', x: bx, y: yy }, rw[0]);
        add(back, 'rect', { class: 'track', x: bx, y: yy + 8, width: bw, height: 14, rx: 3 });
        add(g, 'rect', { class: 'ebar', x: bx, y: yy + 8, width: r1(K.clamp(rw[1] / Emax, 0, 1) * bw), height: 14, rx: 3 });
        add(lab, 'text', { class: 'tb', x: bx + bw + 8, y: yy + 20 }, f2(rw[1]) + ' mJ');
      });
    }
    // The kind of settling, and the rule.
    var ky2 = s.cursor ? 140 : 52;
    if (s.kind !== false) {
      if (ask === 'kind') askTag(lab, 500, ky2 - 6, 52, '?', 28);
      else if (ask !== 'zeta' && ask !== 'curve') add(lab, 'text', { class: 'tk', x: 548, y: ky2, 'text-anchor': 'end' }, kindOf(z));
    }
    if (s.rule) {
      // The rule in one line, then this step's numbers worked in (the answer waits while ζ or the kind is asked).
      var worked = ask !== 'zeta' && ask !== 'kind' ? ' = (' + num(R) + ' ÷ 2) × √(' + num(cfg.C) + ' ÷ ' + num(cfg.L) + ') = ' + num(z) : '';
      // y 144 leaves a clear gap above the graph's axis titles (at GY0 − 12).
      add(lab, 'text', { class: 'trule', x: 30, y: 144 }, 'ζ = (R ÷ 2) × √(C ÷ L)' + worked);
    }
    svg.setAttribute('aria-label', 'A series circuit: ' + num(cfg.V) + ' V, a switch, ' + (ask === 'R' ? 'a resistor' : num(R) + ' Ω') + ', ' + num(cfg.L * 1000) + ' mH and ' + num(cfg.C * 1e6) + ' µF. Below, the capacitor\'s voltage and the current after the switch closes' +
      (ask === 'curve' || ask === 'kind' || ask === 'zeta' ? '.' : ': ' + kindOf(z) + '.'));
    fitView(root);
  }
  function fitView(root) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(b.y - 10), y1 = Math.ceil(b.y + b.height + 10);
    if (crop) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1];
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = s.controls || ['R'];
    vis(C.R, want.indexOf('R') >= 0 && ask !== 'R');
    vis(C.t, want.indexOf('t') >= 0);
    if (anim && anim.el) anim.el.style.display = want.indexOf('play') >= 0 ? '' : 'none';
    var ro = s.readouts || ['zeta'], any = false;
    Object.keys(RO).forEach(function (k) { var on = ro.indexOf(k) >= 0; RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { V: lesson.V || 24, L: lesson.L || 0.01, C: lesson.C || 0.0001, R: deep({ min: 1, max: 60, step: 1, value: 2 }, lesson.R), tmax: lesson.tmax || 40, Vtop: lesson.Vtop || 50 };
    cfg.Itop = lesson.Itop || cfg.Vtop / 20;
    cfg.Vbot = cfg.Vtop * 0.8;   // the zero line's room below for the current swinging back
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A series RLC circuit switched onto DC' });
    card.fig.appendChild(svg);
    C.R = K.control({ id: 'R', label: 'Resistance R', min: cfg.R.min, max: cfg.R.max, step: cfg.R.step, value: cfg.R.value, unit: 'Ω', snap: [20], into: card.controls });
    C.t = K.control({ id: 't', label: 'Time after switching', min: 0, max: cfg.tmax, step: 0.5, value: 3, unit: 'ms', into: card.controls });
    RO.zeta = K.readout({ id: 'zeta', label: 'Damping ratio ζ', fmt: function (v) { return K.fmt(v, { decimals: 2 }); }, into: card.readouts });
    RO.f0 = K.readout({ id: 'f0', label: 'Resonant frequency f0', fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' Hz'; }, into: card.readouts });
    RO.Rcrit = K.readout({ id: 'Rcrit', label: 'Critical resistance', fmt: function (v) { return K.fmt(v, { decimals: 1 }) + ' Ω'; }, into: card.readouts });
    K.model(function (p) {
      var w0 = 1 / Math.sqrt(cfg.L * cfg.C), ro = S().readouts || ['zeta'];
      // A readout the step does not show reads 0, so no label elsewhere ever echoes it.
      return { zeta: ro.indexOf('zeta') >= 0 ? zetaOf(+p.R) : 0, f0: ro.indexOf('f0') >= 0 ? w0 / (2 * Math.PI) : 0, Rcrit: ro.indexOf('Rcrit') >= 0 ? 2 * Math.sqrt(cfg.L / cfg.C) : 0 };
    });
    anim = K.anim({
      label: 'Switch on', into: card.controls,
      step: function (dt) {
        if (!last || card.asking()) return false;
        if (CLK.t >= 1) CLK.t = 0;
        CLK.t = Math.min(1, CLK.t + dt / PLAY);
        draw();
        return CLK.t < 1;
      },
    });
    K.update(function (p) {
      var moved = last && last.p && +last.p.R !== +p.R;
      last = { p: p };
      if (moved) { CLK.t = 1; if (anim.playing()) anim.pause(); }   // a new R draws its whole curve at once
      arrange();
      draw();
    });

    // Known answers, worked by hand.
    K.check('ζ = (R ÷ 2) × √(C ÷ L) with 10 mH and 100 µF: √(C ÷ L) = 0.1, so 2 Ω gives 0.1, 20 Ω gives 1, 40 Ω gives 2 and 60 Ω gives 3; critical at R = 2 × √(L ÷ C) = 20 Ω', function () {
      return K.near(Math.sqrt(cfg.C / cfg.L), 0.1, 1e-12) && K.near(zetaOf(2), 0.1, 1e-12) && K.near(zetaOf(20), 1, 1e-12) && K.near(zetaOf(40), 2, 1e-12) && K.near(zetaOf(60), 3, 1e-12) && K.near(2 * Math.sqrt(cfg.L / cfg.C), 20, 1e-9);
    });
    K.check('ω0 = 1 ÷ √(LC) = 1000 rad/s, about 159 Hz; at ζ = 0.1 the peaks come 2π ÷ ωd ≈ 6.3 ms apart, and the current is zero at each peak', function () {
      var pk = peaks(2), w0 = 1 / Math.sqrt(cfg.L * cfg.C);
      return K.near(w0, 1000, 1e-9) && K.near(w0 / (2 * Math.PI), 159.15, 0.01) && pk.length >= 2 && K.near((pk[1] - pk[0]) * 1000, 6.3, 0.05) && Math.abs(resp(2, pk[0]).i) < 1e-9;
    });
    K.check('Underdamped at 2 Ω the voltage shoots to 24 × (1 + e^(−πζ ÷ √(1 − ζ²))) ≈ 41.5 V, past the supply; critically damped and overdamped it never passes 24 V, and overdamped is slower', function () {
      var p1 = resp(2, peaks(2)[0]).v, over = false, slow = true;
      for (var k = 1; k <= 400; k++) { var t = 0.04 * k / 400; if (resp(20, t).v > 24 + 1e-9 || resp(40, t).v > 24 + 1e-9) over = true; if (resp(40, t).v > resp(20, t).v + 1e-9) slow = false; }
      return K.near(p1, 24 * (1 + Math.exp(-Math.PI * 0.1 / Math.sqrt(0.99))), 1e-9) && p1 > 41 && !over && slow;
    });
    K.check('From rest it starts at 0 V and 0 A and ends at the supply\'s 24 V with no current, whatever the resistance', function () {
      return [2, 20, 40].every(function (R) { var a = resp(R, 0), e = resp(R, 2); return a.v === 0 && a.i === 0 && K.near(e.v, 24, 1e-6) && Math.abs(e.i) < 1e-6; });
    });
  }

  function show(state) {
    state = state || {};
    if (!C.R) return;
    if (state.R != null) C.R.set(state.R, true);
    if (state.t != null) C.t.set(state.t, true);
    crop = null;
    CLK.t = (card && card.asking()) || quiet() ? 1 : 0;
    if (CLK.t < 1) Promise.resolve().then(function () { if (anim && !anim.playing()) anim.play(); });
  }

  return { mount: mount, show: show };
})();
