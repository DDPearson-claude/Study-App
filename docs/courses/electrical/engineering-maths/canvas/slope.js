/* ===== Slopes and areas: Module 13's canvas for lessons i3 and i4 (Engineering mathematics: calculus in circuits) =====
   Two views of a curve against time.
   'tangent' (i3) A dot on a curve, moved by a slider, with the tangent through it (the straight line that just touches
              the curve there; amber) and its slope in a readout. Below, on the same time axis, a second graph plots
              that slope as the dot moves, so the slopes build up a second wave. Curves: a capacitor's voltage climbing
              steadily from 0 V to 12 V in 0.1 s and then held (its rise and run shaded: 12 ÷ 0.1 = 120 V/s, then 0);
              one cycle of the 230 V, 50 Hz mains (a sine of peak 325 V; its slope is a cosine of peak ω × 325, about
              102,000 V/s, a quarter cycle ahead); a 0.5 H coil's current on the mains (peak 2.07 A). The lower graph
              may be the slope itself, a capacitor's current i = C × dv/dt (10 µF on the mains: peak 1.02 A; 470 µF
              on the ramp: 56 mA) or a coil's voltage v = L × di/dt (peak about 325 V). A secant through the dot and a
              second point shows rise over run settling onto the tangent as the gap shrinks. A bracket marks the quarter
              cycle (5 ms at 50 Hz) between the two waves' peaks: why C leads and L lags (CIVIL).
   'area'    (i4) A curve with the area under it shaded from the start to a marker that an End slider moves; readouts
              give the area, the width so far and the average (area ÷ width), drawn as a dashed level and a rectangle of
              the same area. Strips show the area being added up. Curves: a battery's steady 5 A for 4 hours (a
              rectangle of 20 Ah); a falling current (a sketch, no numbers, for the strips); a sine of peak 1 against
              its angle in radians (area 1 − cos θ: 1 at a quarter cycle, 2 at half; average 2 ÷ π = 0.637 there; the
              second hump counts as minus, so a whole cycle comes to 0); sin² with cos² on top (they add to 1; average
              ½ over a cycle, RMS √½ = 0.707); a 1 kW heater's power on 230 V mains (0 to 2 kW twice a cycle, average
              1 kW); a 1000 µF capacitor charged at a steady 12 mA (power climbing from 0 to 0.144 W in 1 s: a
              triangle of 0.072 J, ½CV²).
   Changes after review (12 Dec): the heater's average level and same-area rectangle are drawn at 1 kW (the area
   in joules over the End in seconds, not milliseconds); the heater's power axis reads in kW (0, 1, 2); the
   tangent's label is placed by K.labels, clear of the curve, its line and the "steepest" and "flat" marks.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made). Each slider
   is {min, max, step, value}:
     tr     the dot's time on the ramp, in s (default 0.01 to 0.19 in 0.02 s steps, opening on 0.05: never on the corner)
     ts     the dot's time on the mains, in ms (default 0 to 20 in 0.5 ms steps, opening on 0)
     gap    the secant's second point, this many ms after the dot (default 0.5 to 5 in 0.5 ms steps, opening on 4)
     eh     the End on the battery's graph, in hours (default 0 to 4 in 0.25 h steps, opening on 4)
     ed     the End on the sine's graph, in degrees (default 0 to 360 in 5° steps, opening on 180; it snaps to 90, 180,
            270 and 360)
     em     the End on the heater's power, in ms (default 0 to 20 in 0.5 ms steps, opening on 20)
     es     the End on the capacitor's power, in s (default 0 to 2 in 0.05 s steps, opening on 1)
     n      the number of strips (default 2 to 24, opening on 6)
   and plain numbers: f (Hz, default 50), peak (the mains peak in V, default 325), coilI (the coil's peak current in A,
   default 2.07), L (the coil in H, default 0.5), Cramp and Csine (the capacitors in µF, defaults 470 and 10).
   Only the sliders the lesson's STEPS use are made (the self-test sweeps every slider, shown or not, and has 9 s).

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'tangent' (default) | 'area'
     curve      tangent: 'ramp' (default) | 'sine' | 'coil'; area: 'battery' (default) | 'falling' | 'sine' | 'sin2' |
                'power' | 'capP'
     t          the dot's time on entering (s on the ramp, ms on the mains) (left out: kept as it was)
     end        the End on entering, in the curve's own units (h, degrees, ms or s) (left out: kept as it was)
     gap, n     the secant's gap (ms) and the strips on entering (left out: kept)
     controls   what Dan may use (two sliders at most): 't' (the dot), 'gap' (the secant), 'end' (the End), 'n' (the
                strips) (default: tangent ['t'], area ['end']). The right slider for the curve shows.
     readouts   the card's readouts: tangent any of 'slope' (the tangent's slope), 'value' (the curve at the dot),
                'below' (the lower graph's value at the dot), 'secant' (the secant's slope) (default ['slope']);
                area any of 'area', 'width', 'avg', 'rms', 'strips' (the strips' total), 'Vc' (the capacitor's voltage
                at the End), 'P' (its power at the End) (default ['area', 'width', 'avg']; none for 'falling').
                Each number has one home: the lower graph's value is in 'below' only, never labelled on the graph.
     ---- tangent ----
     below      'slope' (default on the ramp and the mains) | 'current' (i = C × slope) | 'voltage' (v = L × slope:
                the default for the coil) | false (no lower graph)
     trace      'pen' (the lower graph drawn only up to the dot, so it builds as the dot moves) | 'full' (default)
     tangent    false: no tangent line (default shown)
     secant     true: the secant through the dot and a point gap ms later, with its run and rise dashed
     rise       true (ramp): the rise and run of the climb shaded, "rise 12 V" and "run 0.1 s"
     hold       false (ramp): the graph stops at 0.1 s, the end of the climb (default: held at 12 V until 0.2 s)
     marks      true (mains): "flat" at the peak and trough, "steepest" where it crosses zero
     lead       true: the two waves' peaks dotted and the quarter cycle between them bracketed, with what leads ("the
                current peaks 5 ms sooner: I leads V", "V leads I", or for the slope itself "90° ahead")
     ---- area ----
     strips     true: the area from the start to the End cut into n strips (midpoint heights), drawn over the shading
     avg        true: the average as a dashed level, and the rectangle of the same area and width outlined
     bounds     true (sine): the triangle inside the first hump (1.57) and the box round it (3.14), outlined
     cos2       true (sin2): cos² dashed on top, and the level at 1 where the two always add up; fill: true shades the
                part between sin² and 1, which is cos²
     ask        what the open question asks; it shows "?" and nothing that gives it away shows:
                tangent: 'slope' | 'shape' | 'lead' (the lower graph's curve, dot and scale wait; "?" on it) | 'peak' |
                'below' (the lower graph's scale waits, "?" at its top) | 'value' | 'secant' (that readout);
                area: 'area' | 'width' | 'rms' | 'strips' | 'Vc' | 'P' (that readout) | 'avg' (its readout, level and
                rectangle). A held card shows every readout as "?".
*/
const CANVAS = (function () {
  var TAU = 2 * Math.PI;
  var GX0 = 96, GX1 = 546;
  var TOP = { y0: 34, y1: 176 }, BOT = { y0: 232, y1: 358 }, AREA = { y0: 40, y1: 282 };

  var cfg, card, svg, art, last = null;
  var C = {}, RO = {}, LBL = [], AV = [];   // labels K.labels places at the end of a redraw, clear of the lines in AV

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'area' ? 'area' : 'tangent'; }
  function curveOf(s) { var v = viewOf(s), c = s.curve; if (v === 'area') return ['battery', 'falling', 'sine', 'sin2', 'power', 'capP'].indexOf(c) >= 0 ? c : 'battery'; return ['ramp', 'sine', 'coil'].indexOf(c) >= 0 ? c : 'ramp'; }

  // ---- numbers as the canvas writes them ----
  function sep(str) { var p = str.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.'); }
  function s3(v) {   // three figures, thousands marked, a true minus
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0';
    var a = Math.abs(v), d = a >= 100 ? 0 : Math.max(0, 2 - Math.floor(Math.log10(a)));
    var r = +(+a.toPrecision(3)).toFixed(d);
    return (v < 0 ? '−' : '') + sep(String(r));
  }
  function fx(v, d) { var p = Math.pow(10, d), r = Math.round(v * p) / p; if (Math.abs(r) < 1e-12) r = 0; return sep(String(r)).replace('-', '−'); }

  // ---- the curves (time in the slider's unit; a slope is per second) ----
  function tangentSpec(s) {
    var c = curveOf(s), w = TAU * cfg.f, ms = c !== 'ramp';
    var T = cfg.ramp.T, V = cfg.ramp.V, hold = s.hold !== false;
    var sp = { c: c, ms: ms, xmax: ms ? 1000 / cfg.f : (hold ? 2 * T : T), xu: ms ? 'ms' : 's' };
    if (c === 'ramp') {
      sp.f = function (x) { return V * Math.min(x / T, 1); };
      sp.d = function (x) { return x < T - 1e-12 ? V / T : 0; };
      sp.yu = 'V'; sp.du = 'V/s'; sp.top = 'capacitor voltage, V'; sp.M = V; sp.one = true;
    } else {
      var pk = c === 'coil' ? cfg.coilI : cfg.peak;
      sp.f = function (x) { return pk * Math.sin(w * x / 1000); };
      sp.d = function (x) { return pk * w * Math.cos(w * x / 1000); };
      sp.yu = c === 'coil' ? 'A' : 'V'; sp.du = c === 'coil' ? 'A/s' : 'V/s'; sp.top = c === 'coil' ? 'coil current, A' : 'mains voltage, V'; sp.M = pk;
    }
    var below = s.below === false ? null : s.below || (c === 'coil' ? 'voltage' : 'slope');
    sp.below = below;
    if (below === 'current') { var Cf = (c === 'ramp' ? cfg.Cramp : cfg.Csine) * 1e-6; sp.g = function (x) { return Cf * sp.d(x); }; sp.gu = 'A'; sp.bot = 'current, i = C × slope, A'; sp.Cf = Cf; }
    else if (below === 'voltage') { sp.g = function (x) { return cfg.L * sp.d(x); }; sp.gu = 'V'; sp.bot = 'coil voltage, v = L × slope, V'; }
    else if (below) { sp.g = sp.d; sp.gu = sp.du; sp.bot = 'slope, ' + sp.du; }
    sp.G = below ? (c === 'ramp' ? sp.g(0) : Math.abs(sp.g(0))) : 1;
    return sp;
  }
  function areaSpec(s) {
    var c = curveOf(s), sp = { c: c };
    if (c === 'battery' || c === 'falling') {
      sp.xmax = 4; sp.xu = 'h'; sp.slider = 'eh'; sp.toX = function (v) { return v; };
      sp.f = c === 'battery' ? function () { return 5; } : function (x) { return 1.4 + 3.6 * Math.exp(-x / 2.2); };
      sp.A = c === 'battery' ? function (x) { return 5 * x; } : function (x) { return 1.4 * x + 3.6 * 2.2 * (1 - Math.exp(-x / 2.2)); };
      sp.y = [0, 6]; sp.ticks = c === 'battery' ? [0, 5] : []; sp.xt = c === 'battery' ? [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4 h']] : [];
      sp.ylab = c === 'battery' ? 'current, A' : 'current (a sketch)'; sp.xlab = c === 'battery' ? 'time, hours' : 'time';
      sp.au = 'Ah'; sp.wu = 'h'; sp.avgu = 'A';
    } else if (c === 'sine' || c === 'sin2') {
      sp.xmax = TAU; sp.xu = 'rad'; sp.slider = 'ed'; sp.toX = function (deg) { return deg * Math.PI / 180; };
      sp.f = c === 'sine' ? Math.sin : function (x) { var v = Math.sin(x); return v * v; };
      sp.A = c === 'sine' ? function (x) { return 1 - Math.cos(x); } : function (x) { return x / 2 - Math.sin(2 * x) / 4; };
      sp.y = c === 'sine' ? [-1.25, 1.25] : [0, 1.25]; sp.ticks = c === 'sine' ? [-1, 0, 1] : [0, 0.5, 1];
      sp.xt = [[0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π'], [1.5 * Math.PI, '3π/2'], [TAU, '2π']];
      sp.ylab = c === 'sine' ? 'sin θ' : 'sin² θ'; sp.xlab = 'angle θ, radians'; sp.au = ''; sp.wu = 'rad'; sp.avgu = '';
    } else if (c === 'power') {
      var w = TAU * cfg.f, P2 = 2 * cfg.heater;
      sp.xmax = 1000 / cfg.f; sp.xu = 'ms'; sp.slider = 'em'; sp.toX = function (v) { return v; };
      sp.f = function (x) { var v = Math.sin(w * x / 1000); return P2 * v * v; };
      sp.A = function (x) { var t = x / 1000; return P2 * (t / 2 - Math.sin(2 * w * t) / (4 * w)); };   // joules
      sp.y = [0, P2 * 1.2]; sp.ticks = [0, cfg.heater, P2]; sp.xt = [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20 ms']];
      sp.ylab = 'heater power, kW'; sp.xlab = 'time, ms'; sp.au = 'J'; sp.wu = 'ms'; sp.avgu = 'W'; sp.kilo = true;
    } else {   // capP: a steady current I into C: v = It ÷ C, p = v × I
      var I = cfg.capI, Cf = cfg.capC * 1e-6, k = I * I / Cf;
      sp.xmax = 2; sp.xu = 's'; sp.slider = 'es'; sp.toX = function (v) { return v; };
      sp.f = function (x) { return k * x; }; sp.A = function (x) { return k * x * x / 2; };
      sp.y = [0, k * 2 * 1.1]; sp.ticks = [0, 0.1, 0.2]; sp.xt = [[0, '0'], [0.5, '0.5'], [1, '1'], [1.5, '1.5'], [2, '2 s']];
      sp.ylab = 'power into the capacitor, W'; sp.xlab = 'time, s'; sp.au = 'J'; sp.wu = 's'; sp.avgu = 'W';
      sp.V = function (x) { return I * x / Cf; };
    }
    return sp;
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, s, anchor) {
    var h = 30, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - h / 2), width: r1(w), height: h, rx: 7 });
    add(g, 'text', { class: 'q', x: r1(x0 + w / 2), y: r1(y + 7), 'text-anchor': 'middle' }, s);
  }
  function text(g, x, y, cls, anchor, s) { return add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' }, s); }
  function path(pts) { return pts.map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }
  function clip(x1, y1, x2, y2, b) {   // a line clipped to a box (Liang–Barsky), or null
    var dx = x2 - x1, dy = y2 - y1, t0 = 0, t1 = 1, P = [-dx, dx, -dy, dy], Q = [x1 - b.x0, b.x1 - x1, y1 - b.y0, b.y1 - y1];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-12) { if (Q[i] < 0) return null; continue; }
      var t = Q[i] / P[i];
      if (P[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; }
    }
    return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
  }
  function niceTick(M) { var e = Math.pow(10, Math.floor(Math.log10(M))), m = M / e; return (m >= 5 ? 5 : m >= 2.5 ? 2.5 : m >= 2 ? 2 : 1) * e; }
  function head(g, x, y, ang, size, cls) {
    var c = Math.cos(ang), s = Math.sin(ang), L = size * 1.6, W = size * 0.8;
    add(g, 'path', { class: cls, d: 'M' + r1(x) + ' ' + r1(y) + 'L' + r1(x - L * c - W * s) + ' ' + r1(y - L * s + W * c) + 'L' + r1(x - L * c + W * s) + ' ' + r1(y - L * s - W * c) + 'Z' });
  }

  // ================= the tangent =================
  function val(id) { return C[id] ? +C[id].get() : +cfg[id].value; }   // a slider's value (its opening value if the lesson never uses it)
  function dotX(s, sp) { return val(sp.ms ? 'ts' : 'tr'); }
  function drawTangent(g, s, ask) {
    var sp = tangentSpec(s), x = dotX(s, sp), two = !!sp.below;
    var back = add(g, 'g', {}), mid = add(g, 'g', {}), lab = add(g, 'g', {});
    var X = function (v) { return GX0 + v / sp.xmax * (GX1 - GX0); };
    var topHi = sp.M * 1.18, topLo = sp.one ? 0 : -topHi;
    var Ya = function (v) { return TOP.y1 - (v - topLo) / (topHi - topLo) * (TOP.y1 - TOP.y0); };
    var boxA = { x0: GX0, x1: GX1, y0: TOP.y0, y1: TOP.y1 };
    // The top graph: its box, zero line, scale and name.
    add(back, 'rect', { class: 'gbox', x: GX0, y: TOP.y0, width: GX1 - GX0, height: TOP.y1 - TOP.y0 });
    add(back, 'line', { class: 'axis', x1: GX0, y1: r1(Ya(0)), x2: GX1, y2: r1(Ya(0)) });
    (sp.one ? [0, sp.M / 2, sp.M] : [-sp.M, 0, sp.M]).forEach(function (v) { text(lab, GX0 - 8, Ya(v) + 5, 'tm', 'end', s3(v)); });
    text(lab, GX1, TOP.y0 - 12, 'tn', 'end', sp.top);
    // The time axis, under the lower graph (or the top one alone).
    var ty = two ? BOT.y1 : TOP.y1, ticks = sp.ms ? [0, 5, 10, 15, 20].map(function (v) { return v * 50 / cfg.f; }) : (sp.xmax > 0.15 ? [0, 0.05, 0.1, 0.15, 0.2] : [0, 0.025, 0.05, 0.075, 0.1]);
    ticks.forEach(function (v, i) { text(lab, X(v), ty + 21, 'tm', i === ticks.length - 1 ? 'end' : i === 0 ? 'start' : 'middle', s3(v) + (i === ticks.length - 1 ? ' ' + sp.xu : '')); });
    // The curve, the rise and run, the marks.
    var pts = [];
    for (var k = 0; k <= 120; k++) { var u = sp.xmax * k / 120; pts.push([X(u), Ya(sp.f(u))]); }
    if (s.rise && sp.c === 'ramp') {
      var T = cfg.ramp.T;
      add(back, 'path', { class: 'step', d: path([[X(0), Ya(0)], [X(T), Ya(0)], [X(T), Ya(cfg.ramp.V)]]) + 'Z' });
      text(lab, X(T / 2), TOP.y1 + 19, 'tb h', 'middle', 'run ' + s3(T) + ' s');
      text(lab, X(T) + 8, Ya(cfg.ramp.V / 2) + 5, 'tb h', 'start', 'rise ' + s3(cfg.ramp.V) + ' V');
    }
    AV.push(add(mid, 'path', { class: 'curve', d: path(pts) }));
    if (s.marks && sp.ms) {
      var q = sp.xmax / 4;
      [[q, 'flat', -14], [3 * q, 'flat', 24], [0, 'steepest', -12], [2 * q, 'steepest', -12]].forEach(function (m) {
        add(mid, 'circle', { class: 'dotk', cx: r1(X(m[0])), cy: r1(Ya(sp.f(m[0]))), r: 4.5 });
        text(lab, X(m[0]) + (m[0] === 0 ? 8 : m[0] === 2 * q ? 8 : 0), Ya(sp.f(m[0])) + m[2], 'tm h', m[0] === 0 || m[0] === 2 * q ? 'start' : 'middle', m[1]);
      });
    }
    // The secant: through the dot and a point gap ms later, with its run and rise.
    var px = X(x), py = Ya(sp.f(x)), slope = sp.d(x), per = sp.ms ? 1000 : 1;
    if (s.secant && sp.ms) {
      var x2 = Math.min(x + val('gap'), sp.xmax), qx = X(x2), qy = Ya(sp.f(x2));
      if (x2 > x + 1e-9) {
        var ms2 = (qy - py) / (qx - px), L = 400, cl = clip(px - L, py - ms2 * L, px + L, py + ms2 * L, boxA);
        if (cl) AV.push(add(mid, 'line', { class: 'sec', x1: r1(cl[0]), y1: r1(cl[1]), x2: r1(cl[2]), y2: r1(cl[3]) }));
        AV.push(add(mid, 'line', { class: 'leg', x1: r1(px), y1: r1(py), x2: r1(qx), y2: r1(py) }));
        AV.push(add(mid, 'line', { class: 'leg', x1: r1(qx), y1: r1(py), x2: r1(qx), y2: r1(qy) }));
        add(mid, 'circle', { class: 'dotk', cx: r1(qx), cy: r1(qy), r: 5 });
        if (qx - px > 30) LBL.push({ x: r1((px + qx) / 2), y: r1(py + (qy < py ? 20 : -9)), text: 'run', class: 'tm h', anchor: 'middle', size: 16 });
        if (Math.abs(qy - py) > 22) LBL.push({ x: r1(qx + 7), y: r1((py + qy) / 2 + 5), text: 'rise', class: 'tm h', anchor: 'start', size: 16 });
      }
    }
    // The tangent: the straight line with the curve's slope at the dot.
    if (s.tangent !== false) {
      var span = sp.ms ? sp.xmax * 0.16 : sp.xmax * 0.2, sl = slope / per;   // slope per slider unit
      var c2 = clip(X(x - span), Ya(sp.f(x) - sl * span), X(x + span), Ya(sp.f(x) + sl * span), boxA);
      if (c2) {
        AV.push(add(mid, 'line', { class: 'tan', x1: r1(c2[0]), y1: r1(c2[1]), x2: r1(c2[2]), y2: r1(c2[3]) }));
        // Its label rides beside it, on the side away from the curve: above where the curve bends down (a sine's top
        // half, the ramp), below where it bends up; along the line towards the middle of the graph.
        var along = X(x) < (GX0 + GX1) / 2 ? 0.75 : -0.75, ux = (c2[2] - c2[0]) * along, uy = (c2[3] - c2[1]) * along;
        var L0 = Math.hypot(c2[2] - c2[0], c2[3] - c2[1]) || 1, mx = px + ux / 2, my = py + uy / 2;
        var nx = -(c2[3] - c2[1]) / L0, ny = (c2[2] - c2[0]) / L0, up = sp.c === 'ramp' || sp.f(x) >= 0;
        if ((ny < 0) !== up) { nx = -nx; ny = -ny; }
        mx = K.clamp(mx + nx * 18, GX0 + 34, GX1 - 34); my = K.clamp(my + ny * 18 + (ny > 0 ? 10 : 0), TOP.y0 + 14, TOP.y1 - 4);
        LBL.push({ x: r1(mx), y: r1(my), text: 'tangent', class: 'ta h', anchor: 'middle', size: 16 });   // K.labels keeps it off the marks
      }
    }
    add(mid, 'circle', { class: 'dot', cx: r1(px), cy: r1(py), r: 6.5 });
    var words = 'A graph of the ' + sp.top.replace(/, [A-Z]$/, '') + ' against time, with a dot at ' + s3(x) + ' ' + sp.xu + (s.tangent !== false ? ' and the tangent through it' : '') + '.';
    if (!two) return { words: words, y: TOP.y1 + 34 };
    // The lower graph: the slope (or C × slope, or L × slope) as the dot moves.
    var waits = ask === 'slope' || ask === 'shape' || ask === 'lead', noScale = waits || ask === 'peak' || ask === 'below';
    var botHi = sp.G * 1.2, botLo = sp.c === 'ramp' ? 0 : -botHi;
    var Yb = function (v) { return BOT.y1 - (v - botLo) / (botHi - botLo) * (BOT.y1 - BOT.y0); };
    add(back, 'rect', { class: 'gbox', x: GX0, y: BOT.y0, width: GX1 - GX0, height: BOT.y1 - BOT.y0 });
    add(back, 'line', { class: 'axis', x1: GX0, y1: r1(Yb(0)), x2: GX1, y2: r1(Yb(0)) });
    text(lab, GX1, BOT.y0 - 10, 'ta', 'end', sp.bot);
    if (!noScale) {
      var tk = niceTick(sp.G);
      (sp.c === 'ramp' ? [0, tk] : [-tk, 0, tk]).forEach(function (v) { text(lab, GX0 - 8, Yb(v) + 5, 'tm', 'end', s3(v)); });
    } else text(lab, GX0 - 8, Yb(0) + 5, 'tm', 'end', '0');
    // The dashed line joining the two dots, broken between the graphs (where their names sit).
    AV.push(add(back, 'line', { class: 'guide', x1: r1(px), y1: r1(py), x2: r1(px), y2: TOP.y1 }));
    AV.push(add(back, 'line', { class: 'guide', x1: r1(px), y1: BOT.y0, x2: r1(px), y2: BOT.y1 }));
    if (waits) askTag(lab, (GX0 + GX1) / 2, (BOT.y0 + BOT.y1) / 2, 56, '?');
    else {
      var lp = [], until = s.trace === 'pen' ? x : sp.xmax;
      for (var j = 0; j <= 120; j++) {
        var uu = until * j / 120;
        if (sp.c === 'ramp' && uu > cfg.ramp.T && lp.length && lp[lp.length - 1][0] < X(cfg.ramp.T) - 0.5) { lp.push([X(cfg.ramp.T), Yb(sp.g(cfg.ramp.T - 1e-9))]); lp.push([X(cfg.ramp.T), Yb(0)]); }
        lp.push([X(uu), Yb(sp.g(uu))]);
      }
      if (until > 0) add(mid, 'path', { class: 'curve2', d: path(lp) });
      add(mid, 'circle', { class: 'dot2', cx: r1(px), cy: r1(Yb(sp.g(x))), r: 6 });
      if (ask === 'peak' || ask === 'below') askTag(lab, GX0 + 4, BOT.y0 + 20, 44, '?', 'start');
    }
    // The quarter cycle between the two waves' peaks.
    if (s.lead && sp.ms && !waits) {
      var qc = sp.xmax / 4, yb = (TOP.y1 + BOT.y0) / 2 + 2;
      add(mid, 'circle', { class: 'dot', cx: r1(X(qc)), cy: r1(Ya(sp.f(qc))), r: 5 });
      add(mid, 'circle', { class: 'dot2', cx: r1(X(0)), cy: r1(Yb(sp.g(0))), r: 5 });
      add(back, 'line', { class: 'guide', x1: r1(X(qc)), y1: r1(Ya(sp.f(qc))), x2: r1(X(qc)), y2: TOP.y1 });
      add(mid, 'path', { class: 'brk', d: 'M' + r1(X(0)) + ' ' + (yb - 7) + 'V' + (yb + 7) + 'M' + r1(X(0)) + ' ' + yb + 'H' + r1(X(qc)) + 'M' + r1(X(qc)) + ' ' + (yb - 7) + 'V' + (yb + 7) });
      var who = sp.below === 'current' ? 'current peaks ' : sp.below === 'voltage' ? 'voltage peaks ' : 'slope peaks ';
      var why = sp.below === 'current' ? ': I leads V' : sp.below === 'voltage' ? ': V leads I' : ': 90° ahead';
      text(lab, X(qc) + 8, yb + 6, 'tt', 'start', s3(qc) + ' ms');
      text(lab, (GX0 + GX1) / 2, BOT.y1 + 46, 'tt', 'middle', 'The ' + who + 'a quarter cycle sooner' + why + '.');
    }
    words += ' Below, ' + sp.bot.replace(/, [A-Z/s]+$/, '') + (waits ? ', which is the question.' : ' as the dot moves' + (s.lead ? ', peaking a quarter cycle sooner.' : '.'));
    return { words: words, y: BOT.y1 + (s.lead && sp.ms && !waits ? 58 : 34) };
  }

  // ================= the area =================
  function endOf(sp) { return sp.toX(val(sp.slider)); }
  // The average, area ÷ width, in the graph's own units (the heater: its joules over the End in seconds, in W).
  function avgOf(sp, e) { return sp.kilo ? sp.A(e) / (e / 1000) : sp.A(e) / e; }
  function drawArea(g, s, ask) {
    var sp = areaSpec(s), e = endOf(sp), back = add(g, 'g', {}), mid = add(g, 'g', {}), lab = add(g, 'g', {});
    var X = function (v) { return GX0 + v / sp.xmax * (GX1 - GX0); }, Y = function (v) { return AREA.y1 - (v - sp.y[0]) / (sp.y[1] - sp.y[0]) * (AREA.y1 - AREA.y0); };
    add(back, 'rect', { class: 'gbox', x: GX0, y: AREA.y0, width: GX1 - GX0, height: AREA.y1 - AREA.y0 });
    add(back, 'line', { class: 'axis', x1: GX0, y1: r1(Y(0)), x2: GX1, y2: r1(Y(0)) });
    sp.ticks.forEach(function (v) { text(lab, GX0 - 8, Y(v) + 5, 'tm', 'end', sp.kilo ? s3(v / 1000) : s3(v)); });
    sp.xt.forEach(function (q, i) { text(lab, X(q[0]), AREA.y1 + 21, 'tm', i === sp.xt.length - 1 ? 'end' : i === 0 ? 'start' : 'middle', q[1]); });
    text(lab, GX0, AREA.y0 - 14, 'tn', 'start', sp.ylab);
    if (sp.xt.length) text(lab, (GX0 + GX1) / 2, AREA.y1 + 44, 'tm', 'middle', sp.xlab);
    else text(lab, (GX0 + GX1) / 2, AREA.y1 + 21, 'tm', 'middle', sp.xlab);
    // The shaded area from the start to the End: above the line counts plus, below it minus.
    var N = 100;
    if (e > 0) {
      var up = [[X(0), Y(0)]], dn = [[X(0), Y(0)]];
      for (var k = 0; k <= N; k++) { var u = e * k / N, v = sp.f(u); up.push([X(u), Y(Math.max(v, 0))]); dn.push([X(u), Y(Math.min(v, 0))]); }
      up.push([X(e), Y(0)]); dn.push([X(e), Y(0)]);
      add(back, 'path', { class: 'area', d: path(up) + 'Z' });
      if (sp.c === 'sine' && e > Math.PI + 0.05) {
        add(back, 'path', { class: 'areaNeg', d: path(dn) + 'Z' });
        text(lab, X((Math.PI + Math.min(e, TAU)) / 2), Y(-0.45) + 5, 'tb h', 'middle', 'counts as minus');
      }
    }
    // cos² on top, the gap to 1 shaded, the level at 1.
    if (s.cos2 && sp.c === 'sin2') {
      if (s.fill) {
        var gp = [];
        for (var m = 0; m <= N; m++) { var uu = sp.xmax * m / N; gp.push([X(uu), Y(sp.f(uu))]); }
        gp.push([X(sp.xmax), Y(1)]); gp.push([X(0), Y(1)]);
        add(back, 'path', { class: 'areaNeg', d: path(gp) + 'Z' });
      }
      add(back, 'line', { class: 'level', x1: GX0, y1: r1(Y(1)), x2: GX1, y2: r1(Y(1)) });
      var cp = [];
      for (var j = 0; j <= N; j++) { var w = sp.xmax * j / N, c = Math.cos(w); cp.push([X(w), Y(c * c)]); }
      add(mid, 'path', { class: 'curve3', d: path(cp) });
      text(lab, X(Math.PI / 2), Y(1) - 10, 'tb h', 'middle', 'sin² + cos² = 1');
      text(lab, X(Math.PI) + 10, Y(0.92) + 5, 'ta h', 'start', 'cos²');
    }
    // Strips: each one's height at its middle, times its width.
    if (s.strips && e > 0) {
      var n = val('n'), wdt = e / n;
      for (var i = 0; i < n; i++) {
        var hgt = sp.f((i + 0.5) * wdt), y0 = Y(Math.max(hgt, 0)), y1 = Y(Math.min(hgt, 0));
        add(mid, 'rect', { class: 'strip', x: r1(X(i * wdt)), y: r1(y0), width: r1(Math.max(X(wdt) - X(0), 0.5)), height: r1(Math.max(y1 - y0, 0.5)) });
      }
    }
    // The triangle inside the hump and the box round it.
    if (s.bounds && sp.c === 'sine') {
      add(mid, 'path', { class: 'outline', d: path([[X(0), Y(0)], [X(Math.PI / 2), Y(1)], [X(Math.PI), Y(0)]]) });
      add(mid, 'rect', { class: 'box', x: r1(X(0)), y: r1(Y(1)), width: r1(X(Math.PI) - X(0)), height: r1(Y(0) - Y(1)) });
      text(lab, X(Math.PI / 2), Y(0.3) + 5, 'tb h', 'middle', 'triangle ' + fx(Math.PI / 2, 2));
      text(lab, X(Math.PI) + 8, Y(1) + 18, 'tb h', 'start', 'box ' + fx(Math.PI, 2));
    }
    var cp2 = [];
    for (var q = 0; q <= 150; q++) { var x = sp.xmax * q / 150; cp2.push([X(x), Y(sp.f(x))]); }
    add(mid, 'path', { class: 'curve', d: path(cp2) });
    // The End marker.
    add(mid, 'line', { class: 'endl', x1: r1(X(e)), y1: AREA.y0, x2: r1(X(e)), y2: AREA.y1 });
    text(lab, X(e) + (X(e) > GX1 - 50 ? -6 : 6), AREA.y0 + 18, 'tn h', X(e) > GX1 - 50 ? 'end' : 'start', 'End');
    // The average: a dashed level, and the rectangle of the same area and width.
    if (s.avg && e > 0 && ask !== 'avg') {
      var av = avgOf(sp, e), ya = Y(av);
      add(mid, 'rect', { class: 'avgbox', x: r1(X(0)), y: r1(Math.min(ya, Y(0))), width: r1(X(e) - X(0)), height: r1(Math.abs(Y(0) - ya)) });
      add(mid, 'line', { class: 'level', x1: GX0, y1: r1(ya), x2: r1(X(e)), y2: r1(ya) });
      text(lab, X(e) - 6, ya + (av >= 0 ? -8 : 20), 'tb h', 'end', 'average');
    }
    return { words: 'A graph of ' + sp.ylab.replace(/, [A-Za-z]+$/, '') + ' against ' + sp.xlab.replace(/, .*$/, '') + ', the area under it shaded up to the End marker' + (s.strips ? ', cut into strips' : '') + (s.avg ? ', with the average as a dashed level' : '') + '.', y: AREA.y1 + (sp.xt.length ? 54 : 32) };
  }

  // ---- draw ----
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf();
    while (art.firstChild) art.removeChild(art.firstChild);
    LBL = []; AV = [];
    var g = add(art, 'g', {}), r = viewOf(s) === 'area' ? drawArea(g, s, ask) : drawTangent(g, s, ask);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.round(r.y));
    if (LBL.length) K.labels(add(art, 'g', {}), LBL, { avoid: AV, size: 16, gap: 3 });
    svg.setAttribute('aria-label', r.words);
    readouts(s, ask);
  }
  // The card's readouts: their labels follow the curve; each shows only where the step asks for it.
  var RL = {
    slope: function (sp) { return 'Slope at the dot'; }, value: function (sp) { return sp.c === 'coil' ? 'Current at the dot' : 'Voltage at the dot'; },
    below: function (sp) { return sp.below === 'current' ? 'Current, C × slope' : sp.below === 'voltage' ? 'Voltage, L × slope' : 'Slope'; }, secant: function () { return 'Secant\'s rise ÷ run'; },
    area: function (sp) { return sp.c === 'battery' ? 'Charge given out' : sp.c === 'power' ? 'Energy used' : sp.c === 'capP' ? 'Energy stored' : 'Shaded area'; },
    width: function (sp) { return sp.c === 'sine' || sp.c === 'sin2' ? 'Width, θ' : 'Time so far'; }, avg: function (sp) { return 'Average, area ÷ width'; },
    rms: function () { return 'RMS, √average'; }, strips: function () { return 'The strips added up'; }, Vc: function () { return 'Capacitor voltage'; }, P: function () { return 'Power at the End'; },
  };
  var slider = function (id) { return val(id); };
  function readouts(s, ask) {
    var v = viewOf(s), sp = v === 'area' ? areaSpec(s) : tangentSpec(s), want = s.readouts || (v === 'area' ? (sp.c === 'falling' ? [] : ['area', 'width', 'avg']) : ['slope']), any = false;
    var val = {};
    if (v === 'tangent') {
      var x = dotX(s, sp);
      val.slope = s3(sp.d(x)) + ' ' + sp.du; val.value = s3(sp.f(x)) + ' ' + sp.yu;
      if (sp.below) val.below = s3(sp.g(x)) + ' ' + sp.gu;
      if (s.secant && sp.ms) { var x2 = Math.min(x + slider('gap'), sp.xmax); val.secant = x2 > x ? s3((sp.f(x2) - sp.f(x)) / ((x2 - x) / 1000)) + ' ' + sp.du : '—'; }
    } else {
      var e = endOf(sp), A = sp.A(e), unit = function (n, u) { return s3(n) + (u ? ' ' + u : ''); };
      val.area = sp.c === 'falling' ? '—' : unit(A, sp.au);
      val.width = sp.c === 'sine' || sp.c === 'sin2' ? s3(e) + ' rad' : unit(slider(sp.slider), sp.wu);
      val.avg = e > 0 ? unit(avgOf(sp, e), sp.avgu) : '—';
      if (sp.c === 'sin2' && e > 0) val.rms = s3(Math.sqrt(A / e));
      if (s.strips && e > 0) { var n = slider('n'), w = e / n, tot = 0; for (var i = 0; i < n; i++) tot += sp.f((i + 0.5) * w) * w; val.strips = unit(sp.kilo ? tot / 1000 : tot, sp.au); }
      if (sp.c === 'capP') { val.Vc = s3(sp.V(e)) + ' V'; val.P = s3(sp.f(e)) + ' W'; }
    }
    Object.keys(RO).forEach(function (k) {
      var on = want.indexOf(k) >= 0 && val[k] != null;
      RO[k].el.style.display = on ? '' : 'none';
      if (on) { RO[k].el.querySelector('.k-readout-label').textContent = RL[k](sp); RO[k].set(val[k]); }
      any = any || on;
    });
    card.readouts.style.display = any ? '' : 'none';
  }
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), v = viewOf(s), want = s.controls || (v === 'area' ? ['end'] : ['t']), c = curveOf(s);
    var slider = v === 'area' ? areaSpec(s).slider : null;
    vis(C.tr, v === 'tangent' && c === 'ramp' && want.indexOf('t') >= 0);
    vis(C.ts, v === 'tangent' && c !== 'ramp' && want.indexOf('t') >= 0);
    vis(C.gap, v === 'tangent' && c !== 'ramp' && !!s.secant && want.indexOf('gap') >= 0);
    ['eh', 'ed', 'em', 'es'].forEach(function (k) { vis(C[k], v === 'area' && slider === k && want.indexOf('end') >= 0); });
    vis(C.n, v === 'area' && !!s.strips && want.indexOf('n') >= 0);
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      f: lesson.f || 50, peak: lesson.peak || 325, coilI: lesson.coilI || 2.07, L: lesson.L || 0.5, Cramp: lesson.Cramp || 470, Csine: lesson.Csine || 10,
      ramp: { V: 12, T: 0.1 }, heater: 1000, capI: 0.012, capC: 1000,
      tr: deep({ min: 0.01, max: 0.19, step: 0.02, value: 0.05 }, lesson.tr), ts: deep({ min: 0, max: 20, step: 0.5, value: 0 }, lesson.ts),
      gap: deep({ min: 0.5, max: 5, step: 0.5, value: 4 }, lesson.gap), eh: deep({ min: 0, max: 4, step: 0.25, value: 4 }, lesson.eh),
      ed: deep({ min: 0, max: 360, step: 5, value: 180 }, lesson.ed), em: deep({ min: 0, max: 20, step: 0.5, value: 20 }, lesson.em),
      es: deep({ min: 0, max: 2, step: 0.05, value: 1 }, lesson.es), n: deep({ min: 2, max: 24, step: 1, value: 6 }, lesson.n),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 392', width: '100%', role: 'img', 'aria-label': 'A curve and its slope' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    // Only the sliders this lesson's steps use are made (the self-test sweeps every slider, shown or not).
    var used = null;
    try {
      if (typeof STEPS !== 'undefined' && Array.isArray(STEPS)) {
        used = {};
        STEPS.forEach(function (d) {
          var st = (d && d.state) || {};
          if (viewOf(st) === 'area') { used[areaSpec(st).slider] = true; if (st.strips) used.n = true; }
          else { used[curveOf(st) === 'ramp' ? 'tr' : 'ts'] = true; if (st.secant) used.gap = true; }
        });
      }
    } catch (e) { used = null; }
    var mk = function (id, label, f, snap) {
      if (used && !used[id]) return null;
      var r = cfg[id]; return K.control({ id: id, label: label, min: r.min, max: r.max, step: r.step, value: r.value, snap: snap, fmt: f, into: card.controls });
    };
    C.tr = mk('tr', 'Dot, time', function (v) { return s3(v) + ' s'; });
    C.ts = mk('ts', 'Dot, time', function (v) { return s3(v) + ' ms'; });
    C.gap = mk('gap', 'Second point, later by', function (v) { return s3(v) + ' ms'; });
    C.eh = mk('eh', 'End', function (v) { return s3(v) + ' h'; });
    C.ed = mk('ed', 'End, θ', function (v) { return fx(v, 0) + '°, ' + s3(v * Math.PI / 180) + ' rad'; }, [90, 180, 270, 360]);
    C.em = mk('em', 'End', function (v) { return s3(v) + ' ms'; });
    C.es = mk('es', 'End', function (v) { return s3(v) + ' s'; }, [1, 2]);
    C.n = mk('n', 'Strips', function (v) { return fx(v, 0); });
    ['slope', 'value', 'below', 'secant', 'area', 'width', 'avg', 'rms', 'strips', 'Vc', 'P'].forEach(function (k) {
      RO[k] = K.readout({ id: k, label: k, fmt: function (v) { return String(v); }, into: card.readouts });
    });
    K.model(function () { return { ready: 1 }; });
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand (and slopes and areas measured from the curves themselves, not the rules).
    var num = function (f, x, h) { return (f(x + h) - f(x - h)) / (2 * h); };
    var integ = function (f, a, b, n) { var t = 0, w = (b - a) / n; for (var i = 0; i < n; i++) t += f(a + (i + 0.5) * w) * w; return t; };
    K.check('Rise over run: 0 V to 12 V in 0.1 s is 120 V each second; on 470 µF that drives 0.00047 × 120 = 56 mA; held at 12 V the slope and the current are 0', function () {
      var sp = tangentSpec({ curve: 'ramp', below: 'current' });
      return K.near(sp.d(0.05), 120, 1e-9) && s3(sp.g(0.05)) === '0.0564' && sp.g(0.15) === 0 && sp.d(0.15) === 0 && K.near(num(sp.f, 0.05, 1e-4), 120, 1e-6);
    });
    K.check('The mains peaks at 325 V; its slope is steepest crossing zero, ω × 325 = 314 × 325, about 102,000 V/s, zero at the peak (5 ms) and most negative at 10 ms; the measured slope agrees', function () {
      var sp = tangentSpec({ curve: 'sine' });
      return s3(sp.d(0)) === '102,000' && K.near(sp.d(5), 0, 1e-6) && K.near(sp.d(10), -sp.d(0), 1e-6) && K.near(num(sp.f, 2.5, 1e-4) * 1000, sp.d(2.5), 1e-3) && K.near(230 / 0.707, 325, 0.4);
    });
    K.check('The slope of a sine is a cosine, a quarter cycle (5 ms) ahead: at every instant the slope at t equals ω × 325 × sin(ω(t + 5 ms))', function () {
      var sp = tangentSpec({ curve: 'sine' }), w = TAU * 50;
      return K.linspace(0, 20, 41).every(function (t) { return K.near(sp.d(t), w * 325 * Math.sin(w * (t + 5) / 1000), 1e-6); });
    });
    K.check('i = C × dv/dt: 10 µF on the mains peaks at 0.00001 × 102,000 = 1.02 A, RMS 0.72 A, the same as 230 V ÷ 318 Ω; a 0.5 H coil with a 2.07 A peak: di/dt up to 650 A/s, so v = 0.5 × 650, about 325 V', function () {
      var c = tangentSpec({ curve: 'sine', below: 'current' }), L = tangentSpec({ curve: 'coil' }), Xc = 1 / (TAU * 50 * 10e-6);
      return s3(c.g(0)) === '1.02' && fx(c.g(0) * 0.707, 2) === '0.72' && fx(Xc, 0) === '318' && K.near(230 / Xc, c.g(0) * 0.707, 0.002) && s3(L.d(0)) === '650' && s3(L.g(0)) === '325';
    });
    K.check('Areas: the battery\'s 5 A for 4 h is 20 Ah; a sine of peak 1 encloses 1 up to a quarter cycle and 2 under one hump (between the triangle\'s 1.57 and the box\'s 3.14), so its half-cycle average is 2 ÷ π = 0.637; a whole cycle comes to 0; the strips agree', function () {
      var b = areaSpec({ view: 'area', curve: 'battery' }), sn = areaSpec({ view: 'area', curve: 'sine' });
      return b.A(4) === 20 && K.near(sn.A(Math.PI / 2), 1, 1e-12) && K.near(sn.A(Math.PI), 2, 1e-12) && 2 > Math.PI / 2 && 2 < Math.PI && s3(sn.A(Math.PI) / Math.PI) === '0.637' &&
        K.near(sn.A(TAU), 0, 1e-12) && K.near(integ(Math.sin, 0, Math.PI, 2000), 2, 1e-5) && fx(0.637 * 325, 0) === '207';
    });
    K.check('The average is drawn where the readout puts it: the heater\'s level is 1000 W (20 J over 0.02 s), at the 1 kW tick, not at 0; the sine\'s half-cycle level is 0.637; the battery\'s is 5 A', function () {
      var pw = areaSpec({ view: 'area', curve: 'power' }), sn = areaSpec({ view: 'area', curve: 'sine' }), b = areaSpec({ view: 'area', curve: 'battery' });
      return K.near(avgOf(pw, 20), 1000, 1e-6) && K.near(avgOf(pw, 20), pw.ticks[1], 1e-6) && s3(avgOf(sn, Math.PI)) === '0.637' && avgOf(b, 4) === 5;
    });
    K.check('sin² averages ½ over a cycle (sin² + cos² = 1 everywhere), so the RMS is √½ = 0.707; a 1 kW heater on 230 V swings 0 to 2 kW and averages 1 kW (20 J a cycle at 50 Hz); 1000 µF on 12 mA holds 12 V and 0.072 J after 1 s (½CV²), 24 V and 0.288 J after 2 s', function () {
      var q = areaSpec({ view: 'area', curve: 'sin2' }), pw = areaSpec({ view: 'area', curve: 'power' }), cp = areaSpec({ view: 'area', curve: 'capP' });
      var one = K.linspace(0, TAU, 37).every(function (x) { return K.near(Math.pow(Math.sin(x), 2) + Math.pow(Math.cos(x), 2), 1, 1e-12); });
      return one && K.near(q.A(TAU) / TAU, 0.5, 1e-12) && s3(Math.sqrt(0.5)) === '0.707' && K.near(pw.f(5), 2000, 1e-6) && K.near(pw.A(20) / 0.02, 1000, 1e-6) && K.near(pw.A(20), 20, 1e-9) &&
        K.near(cp.V(1), 12, 1e-9) && K.near(cp.f(1), 0.144, 1e-12) && K.near(cp.A(1), 0.072, 1e-12) && K.near(0.5 * 0.001 * 144, cp.A(1), 1e-12) && K.near(cp.V(2), 24, 1e-9) && K.near(cp.A(2), 0.288, 1e-12) && K.near(integ(cp.f, 0, 1, 10), 0.072, 1e-12);
    });
  }

  function show(state) {
    state = state || {};
    if (!cfg) return;
    var v = viewOf(state), c = curveOf(state), set = function (id, x) { if (C[id]) C[id].set(x, true); };
    if (state.t != null) set(c === 'ramp' ? 'tr' : 'ts', state.t);
    if (state.gap != null) set('gap', state.gap);
    if (state.n != null) set('n', state.n);
    if (v === 'area' && state.end != null) set(areaSpec(state).slider, state.end);
  }

  return { mount: mount, show: show };
})();
