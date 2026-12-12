/* ===== The loss bench: Module 9's second canvas (Transformers and magnetism), lessons i4 and i5 =====
   Two views.
     'eq' (i4): at the top, a laminated core with the primary on its left limb and the secondary on its right. Navy
       lines are the shared flux, round the core through both windings; teal loops round each winding are its leaked
       flux, going back mostly through the air. They grow with the load current (none at no load). Below, the
       equivalent circuit, drawn left to right with IEC symbols (rectangular resistors, an inductor as humps):
       'full': the 440 V supply, R1 and X1 in series, the core branch Rc and Xm side by side across the primary, the
         ideal transformer, X2 and R2 in series, the load.
       'simple': the core branch moved to the supply terminals, then R = R1 + R2 × (N1 ÷ N2)² and
         X = X1 + X2 × (N1 ÷ N2)², seen from the 440 V side, then the ideal transformer and the load.
       Each part carries its symbol, its value and the physical thing it stands for ("R1, 0.22 Ω, copper"). Over each
       series part, its volt drop at the load slider's current, I × R or I × X (the secondary's at its own, larger
       current); under the core branch its steady current ("draws 1 A"). A working line, under the series parts, can
       add R and X up, or the whole drop. The simple circuit's R and X are rounded to two decimals (0.44 Ω,
       0.88 Ω), as the lesson writes them, so its drops match the hand sums (8.80 V at 10 A, 4.92 V whole at 5 A).
     'test' (i5): two benches for a 10 kVA, 440 V to 115 V transformer, each with a wattmeter (W), an ammeter (A) and
       a voltmeter (V). Open circuit: rated voltage on the 115 V winding, the 440 V winding open (and live). Short
       circuit: a link across the 115 V winding, a low voltage on the 440 V winding turned up until rated current
       flows. Each bench's name for what its wattmeter reads (iron loss, copper loss) is a "?" until named. On the
       right, against the load from 0 to 100%: the efficiency (its scale 90 to 100%) and, under it, the iron loss
       (flat) and the copper loss (rising with the load squared), with a marker at the load slider, the peak, and
       where the two losses are equal. Under it all, the working at the marker: output ÷ (output + iron + copper).
   No triangles here: R = R1 + R2 × (N1 ÷ N2)², copper loss = x² × full-load copper loss and the efficiency are rules.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when it is made):
     'eq':  V1, V2 (440, 115: the turns ratio is V1 ÷ V2), R1, R2, X1, X2 (0.22, 0.015, 0.44, 0.03 Ω), Ic (the core
            branch's current, 1 A, an example), I: {min, max, step, value} (the load slider, the current on the 440 V
            side: default 0 to 25 A in 1 A steps, opening on 25 A, full load)
     'test': kVA (10), V1, V2 (440, 115), Pfe (the open-circuit reading, 60 W), Pcu (the short-circuit reading, the
            full-load copper loss, 240 W), pf (the load's power factor, 1), effMin (the efficiency scale's foot, 90%),
            i0 (the no-load current as a share of rated, 0.05), scShare (the short-circuit test voltage as a share
            of rated, 0.05: 22 V on 440 V), x: {min, max, step, value} (the load slider in % of full load: default 0 to 100 in 5 steps,
            opening on 100; it snaps to 50)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'eq' (default) | 'test'
     I          'eq': the load current on entering (left out: kept)
     circuit    'eq': 'full' (default) | 'simple' | 'none' (the core alone, drawn bigger)
     core       'eq': false hides the core picture at the top (default shown; with circuit 'none' it always shows)
     values     'eq': false hides each part's value in ohms and the core branch's current (default shown)
     drops      'eq': false hides the volt drops (default shown)
     coreI      'eq': false hides the core branch's current, "draws 1 A" (default shown): for an opening step whose
                slider must not answer the next step's question about that current
     work       'eq': 'R' (R = 0.22 + 0.015 × 14.6 = 0.44 Ω, 14.6 being (440 ÷ 115)²) | 'X' (the same for X) | 'RX' (both) | 'V' (the whole
                drop: √(11.0² + 22.0²) = 24.6 V, the two drops being a quarter of a cycle apart) | none (default)
     x          'test': the load share in % on entering (left out: kept)
     vsc        'test': the short-circuit test voltage in V on entering (left out: kept, opening at the voltage that
                drives rated current); the slider shows the current and watts climbing to rated
     bench      'test': 'both' (default) | 'oc' | 'sc' | 'none'. With graph false, a lone 'oc' or 'sc' bench is drawn 1.4 times
                as big, to fill the column
     graph      'test': false hides the graphs and the working (default shown)
     named      'test': the benches whose wattmeter is named on the canvas: [] (default: both show "?"), ['oc'],
                ['sc'] or ['oc', 'sc']. A bench the step's question asks about is named once it is answered.
     peak       'test': false hides the peak and the "equal" marks (default shown)
     controls   what Dan may use: 'I' (eq), 'x', 'vsc' (test). Defaults: eq ['I'], test ['x']. Two sliders at most.
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                eq: 'R' | 'X' (the simple circuit's value and its working) | 'VR' | 'VX' (its drop) | 'VR1' | 'VX1' |
                  'VR2' | 'VX2' (the full circuit's drops) | 'V' (the whole drop) | 'Ic' (the core branch's current) | 'R1' | 'X1' | 'Rc' | 'Xm' | 'R2' | 'X2' | 'Rs' | 'Xs'
                  (that part's word: what it stands for; Rs and Xs are the simple circuit's R and X)
                test: 'ocLoss' | 'scLoss' (which loss that bench's wattmeter reads: its watts and the loss graph hide) |
                  'ocW' | 'scW' (a wattmeter's watts) | 'ocA' (the no-load current) | 'scV' (the test voltage) |
                  'eff' (the efficiency at the marker: its curve, dot and result hide, and so do the copper loss's
                  curve, dot and term, which the answer's working needs) | 'Pcu' (the copper loss at the
                  marker: its curve, dot and term hide) | 'best' (the best load: both curves, the peak and the
                  crossing hide)
*/
const CANVAS = (function () {
  var cfg, card, svg, cI, cX, cV;
  var last = null;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'test' ? 'test' : 'eq'; }

  // ---- numbers as the canvas writes them ----
  var PRE = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm']];
  function si(v, unit) {   // three figures and a prefix: 5.50 V, 22.7 A
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0 ' + unit;
    var a = Math.abs(v), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0] * 0.9995) { k = PRE[i]; break; }
    return (v < 0 ? '−' : '') + (a / k[0] * (1 + 1e-9)).toPrecision(3) + ' ' + k[1] + unit;
  }
  function ohm(v) { return String(+(+v).toPrecision(2)) + ' Ω'; }   // 0.44 Ω, 0.015 Ω: as the lesson writes them
  function pct(v) { return K.fmt(v * 100, { decimals: 1 }) + '%'; }
  function watts(v) { return K.fmt(Math.round(v)); }                 // 5,000

  // ---- the model ----
  function solve(p) {
    var a = cfg.V1 / cfg.V2, a2 = a * a, I = +p.I, I2 = I * a;
    // R and X rounded to the two decimals the lesson writes (0.44 Ω, 0.88 Ω), so every drop matches the hand sums.
    var R = Math.round((cfg.R1 + cfg.R2 * a2) * 100) / 100, X = Math.round((cfg.X1 + cfg.X2 * a2) * 100) / 100;
    var o = { a: a, VR1: I * cfg.R1, VX1: I * cfg.X1, VR2: I2 * cfg.R2, VX2: I2 * cfg.X2, R: R, X: X, VR: I * R, VX: I * X };
    o.V = Math.hypot(o.VR, o.VX);
    var x = +p.x / 100, out = x * cfg.kVA * 1000 * cfg.pf, cu = x * x * cfg.Pcu;
    o.out = out; o.cu = cu; o.eff = out > 0 ? out / (out + cfg.Pfe + cu) : 0;
    o.best = Math.sqrt(cfg.Pfe / cfg.Pcu);
    var vr = cfg.Vsc > 0 ? +p.vsc / cfg.Vsc : 0;
    o.scI = vr * cfg.kVA * 1000 / cfg.V1; o.scW = vr * vr * cfg.Pcu;
    o.ocI = cfg.i0 * cfg.kVA * 1000 / cfg.V2;
    return o;
  }
  function effAt(x) { var out = x * cfg.kVA * 1000 * cfg.pf; return out > 0 ? out / (out + cfg.Pfe + x * x * cfg.Pcu) : 0; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {
    h = h || 30;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function display(g, x, y, w, text) {
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: r1(y - 16), width: w, height: 32, rx: 6 });
    add(g, 'text', { class: 'rd', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function meter(g, x, y, letter, r) {
    r = r || 15;
    add(g, 'circle', { class: 'meter', cx: x, cy: y, r: r });
    add(g, 'text', { class: 'let', x: x, y: y + 6.5, 'text-anchor': 'middle' }, letter);
  }
  function head(g, x, y, ang, size, cls) {
    var c = Math.cos(ang), s = Math.sin(ang), L = size * 1.5, Wd = size * 0.85;
    add(g, 'path', { class: cls || 'ah', d: 'M' + r1(x + L * 0.5 * c) + ' ' + r1(y + L * 0.5 * s) + 'L' + r1(x - L * 0.5 * c - Wd * s) + ' ' + r1(y - L * 0.5 * s + Wd * c) + 'L' + r1(x - L * 0.5 * c + Wd * s) + ' ' + r1(y - L * 0.5 * s - Wd * c) + 'Z' });
  }
  function acSource(g, x, y, r, variable) {   // IEC: a circle with a sine; variable: an arrow through it
    r = r || 16;
    add(g, 'circle', { class: 'src', cx: x, cy: y, r: r });
    var k = r / 18;
    add(g, 'path', { class: 'sine', d: 'M' + r1(x - 10 * k) + ' ' + y + 'c' + r1(3 * k) + ' ' + r1(-11 * k) + ' ' + r1(7 * k) + ' ' + r1(-11 * k) + ' ' + r1(10 * k) + ' 0s' + r1(7 * k) + ' ' + r1(11 * k) + ' ' + r1(10 * k) + ' 0' });
    if (variable) {
      add(g, 'line', { class: 'varr', x1: r1(x - r - 4), y1: r1(y + r + 4), x2: r1(x + r + 2), y2: r1(y - r - 2) });
      head(g, x + r + 4, y - r - 4, -Math.PI / 4, 4.5, 'solid');
    }
  }
  function resH(g, x, y, w) { add(g, 'rect', { class: 'res', x: r1(x - w / 2), y: y - 9, width: w, height: 18 }); }
  function resV(g, x, y, h) { add(g, 'rect', { class: 'res', x: x - 9, y: r1(y - h / 2), width: 18, height: h }); }
  function indH(g, x, y, w) {   // an inductor along a wire: four humps above it
    var n = 4, s = w / n, d = 'M' + r1(x - w / 2) + ' ' + y;
    for (var i = 0; i < n; i++) d += 'a' + r1(s / 2) + ' ' + r1(s / 2) + ' 0 0 1 ' + r1(s) + ' 0';
    add(g, 'path', { class: 'ind', d: d });
  }
  function indV(g, x, y, h, side, n) {   // an upright inductor, humps to the right (side 1) or left (−1)
    n = n || 4;
    var s = h / n, d = 'M' + x + ' ' + r1(y - h / 2);
    for (var i = 0; i < n; i++) d += 'a' + r1(s / 2) + ' ' + r1(s / 2) + ' 0 0 ' + (side > 0 ? 1 : 0) + ' 0 ' + r1(s);
    add(g, 'path', { class: 'ind', d: d });
  }
  function node(g, x, y) { add(g, 'circle', { class: 'node', cx: x, cy: y, r: 3.4 }); }

  // ================= i4: the core and the equivalent circuit =================
  // The core picture: shared flux round the core, leaked flux round each winding (more loops with more load).
  function drawCoreBand(g, o, p, top, big) {
    var sc = big ? 1.25 : 1, X0 = big ? 170 : 196, W = 26 * sc, X1 = X0 + 170 * sc, Y0 = top + 6, Y1 = Y0 + 132 * sc;
    var back = add(g, 'g', {}), front = add(g, 'g', {});
    var outer = 'M' + X0 + ' ' + Y0 + 'H' + r1(X1) + 'V' + r1(Y1) + 'H' + X0 + 'Z';
    var inner = 'M' + r1(X0 + W) + ' ' + r1(Y0 + W) + 'V' + r1(Y1 - W) + 'H' + r1(X1 - W) + 'V' + r1(Y0 + W) + 'Z';
    add(back, 'path', { class: 'core', 'fill-rule': 'evenodd', d: outer + inner });
    [W / 3, 2 * W / 3].forEach(function (d) {
      add(back, 'path', { class: 'lam', fill: 'none', d: 'M' + r1(X0 + d) + ' ' + r1(Y0 + d) + 'H' + r1(X1 - d) + 'V' + r1(Y1 - d) + 'H' + r1(X0 + d) + 'Z' });
    });
    // Shared flux: three lines round the middle of the core, clockwise.
    var Xa = X0 + W / 2, Xb = X1 - W / 2, Ya = Y0 + W / 2, Yb = Y1 - W / 2;
    [-7, 0, 7].forEach(function (d) {
      add(back, 'path', { class: 'fl', d: 'M' + r1(Xa + d) + ' ' + r1(Ya + d) + 'H' + r1(Xb - d) + 'V' + r1(Yb - d) + 'H' + r1(Xa + d) + 'Z' });
    });
    head(front, (X0 + X1) / 2, Ya, 0, 6.5);
    head(front, (X0 + X1) / 2, Yb, Math.PI, 6.5);
    // Leaked flux: loops round each winding, through the air; more of them, and wider, as the load grows.
    var share = cfg.I.max > 0 ? K.clamp(+p.I / cfg.I.max, 0, 1) : 0, nl = Math.round(3 * share);
    var cy = (Y0 + Y1) / 2, ry = (Y1 - Y0) / 2 - W - 2;
    for (var k = 0; k < nl; k++) {
      var rx = W / 2 + 18 + 9 * k, ryk = ry + 4 * k;
      [[Xa, 1], [Xb, -1]].forEach(function (c) {
        add(back, 'ellipse', { class: 'lk', cx: r1(c[0]), cy: r1(cy), rx: r1(rx), ry: r1(ryk) });
        head(front, c[0] - c[1] * rx, cy, c[1] > 0 ? Math.PI / 2 : -Math.PI / 2, 5.5, 'lkh');
      });
    }
    // The windings: front strokes across each limb.
    var turns = function (x0, x1, n, ya, yb) {
      for (var i = 0; i < n; i++) { var y = ya + (yb - ya) * i / (n - 1); add(front, 'line', { class: 'turn', x1: r1(x0 - 6), y1: r1(y + 3), x2: r1(x1 + 6), y2: r1(y - 3) }); }
    };
    turns(X0, X0 + W, 8, Y0 + W + 8, Y1 - W - 8);
    turns(X1 - W, X1, 4, Y0 + W + 26 * sc, Y1 - W - 26 * sc);
    add(g, 'text', { class: 't', x: r1(Xa), y: r1(Y1 + 20), 'text-anchor': 'middle' }, 'primary');
    add(g, 'text', { class: 't', x: r1(Xb), y: r1(Y1 + 20), 'text-anchor': 'middle' }, 'secondary');
    // The key, right of the core.
    var kx = r1(X1 + 44);
    add(g, 'line', { class: 'fl', x1: kx, y1: Y0 + 28, x2: kx + 22, y2: Y0 + 28 });
    add(g, 'text', { class: 'tn', x: kx + 28, y: Y0 + 33 }, 'shared flux');
    add(g, 'line', { class: 'lk', x1: kx, y1: Y0 + 56, x2: kx + 22, y2: Y0 + 56 });
    add(g, 'text', { class: 'tt', x: kx + 28, y: Y0 + 61 }, 'leaked flux');
    if (nl === 0) add(g, 'text', { class: 'tm', x: kx + 28, y: Y0 + 81 }, 'none at 0 A');
    return Y1 + 30;
  }

  function word(g, ask, id, x, y, text, anchor) {   // the physical thing a part stands for, or "?" when asked
    if (ask === id) askTag(g, x + (anchor === 'start' ? 26 : 0), y - 6, 52, '?', 26);
    else add(g, 'text', { class: 'tm', x: x, y: y, 'text-anchor': anchor || 'middle' }, text);
  }
  function seriesLabels(g, s, ask, id, x, yT, sym, val, what) {
    add(g, 'text', { class: 'tn', x: x, y: yT + 28, 'text-anchor': 'middle' }, sym);
    var y = yT + 48;
    if (s.values !== false) {
      if (ask === sym && (sym === 'R' || sym === 'X')) askTag(g, x, y - 6, 52, '?', 26);
      else add(g, 'text', { class: 't', x: x, y: y, 'text-anchor': 'middle' }, val);
      y += 20;
    }
    word(g, ask, id, x, y, what);
  }
  function coreAmps(g, ask, x, y) {   // the core branch's steady current, under its words
    if (ask === 'Ic') askTag(g, x, y - 6, 56, '?', 26);
    else add(g, 'text', { class: 'ta', x: x, y: y, 'text-anchor': 'middle' }, 'draws ' + String(cfg.Ic) + ' A');
  }
  function dropLabel(g, s, ask, id, x, y, v) {
    if (s.drops === false) return;
    if (ask === id) askTag(g, x, y - 6, 56, '?', 26);
    else add(g, 'text', { class: 'tb', x: x, y: y, 'text-anchor': 'middle' }, si(v, 'V'));
  }

  function drawEq(g, s, p, o, ask) {
    var circ = s.circuit === 'simple' || s.circuit === 'none' ? s.circuit : 'full';
    var top = 4, bottom = 0;
    if (s.core !== false || circ === 'none') top = drawCoreBand(g, o, p, 4, circ === 'none');
    if (circ === 'none') return { bottom: top, words: 'A laminated core: the shared flux runs round it through both windings; leaked flux loops round each winding through the air.' };
    var parts = add(g, 'g', {}), labels = add(g, 'g', {});
    var yT = top + 34, yB = yT + 116, ym = (yT + yB) / 2, xs = 30;
    // The supply and its current.
    acSource(parts, xs, ym, 16);
    add(labels, 'text', { class: 'tb', x: xs - 4, y: yT - 12, 'text-anchor': 'middle' }, si(cfg.V1, 'V'));
    head(parts, 58, yT, 0, 6.5, 'cur');
    add(labels, 'text', { class: 'ta', x: 58, y: yT + 24, 'text-anchor': 'middle' }, 'I');
    var d = 'M' + xs + ' ' + (ym - 16) + 'V' + yT, db = 'M' + xs + ' ' + (ym + 16) + 'V' + yB;
    var xT, xLoad = 526;
    if (circ === 'full') {
      var xR1 = 98, xX1 = 168, xRc = 214, xXm = 252; xT = 316;
      var xX2 = 390, xR2 = 462;
      resH(parts, xR1, yT, 40); indH(parts, xX1, yT, 44);
      d += 'H' + (xR1 - 20) + 'M' + (xR1 + 20) + ' ' + yT + 'H' + (xX1 - 22) + 'M' + (xX1 + 22) + ' ' + yT + 'H' + (xT - 10);
      // The core branch, Rc and Xm side by side across the primary.
      add(parts, 'path', { class: 'wire', d: 'M' + xRc + ' ' + yT + 'V' + (ym - 22) + 'M' + xRc + ' ' + (ym + 22) + 'V' + yB + 'M' + xXm + ' ' + yT + 'V' + (ym - 22) + 'M' + xXm + ' ' + (ym + 22) + 'V' + yB });
      resV(parts, xRc, ym, 44); indV(parts, xXm, ym, 44, 1);
      node(parts, xRc, yT); node(parts, xXm, yT); node(parts, xRc, yB); node(parts, xXm, yB);
      head(parts, xRc, yT + 14, Math.PI / 2, 5, 'cur');
      if (s.values !== false && s.coreI !== false) coreAmps(labels, ask, (xRc + xXm) / 2, yB + 68);
      seriesLabels(labels, s, ask, 'R1', xR1, yT, 'R1', ohm(cfg.R1), 'copper');
      seriesLabels(labels, s, ask, 'X1', xX1, yT, 'X1', ohm(cfg.X1), 'leakage');
      dropLabel(labels, s, ask, 'VR1', xR1, yT - 12, o.VR1);
      dropLabel(labels, s, ask, 'VX1', xX1, yT - 12, o.VX1);
      // Under the bottom wire: what the core branch stands for.
      add(labels, 'text', { class: 'tn', x: xRc - 8, y: yB + 24, 'text-anchor': 'end' }, 'Rc');
      word(labels, ask, 'Rc', xRc + 2 - 10, yB + 44, 'core heat', 'end');
      add(labels, 'text', { class: 'tn', x: xXm + 8, y: yB + 24 }, 'Xm');
      word(labels, ask, 'Xm', xXm + 8, yB + 44, 'magnetising', 'start');
      // The secondary side.
      resH(parts, xR2, yT, 40); indH(parts, xX2, yT, 44);
      d += 'M' + (xT + 30) + ' ' + yT + 'H' + (xX2 - 22) + 'M' + (xX2 + 22) + ' ' + yT + 'H' + (xR2 - 20) + 'M' + (xR2 + 20) + ' ' + yT + 'H' + xLoad + 'V' + (ym - 24);
      seriesLabels(labels, s, ask, 'X2', xX2, yT, 'X2', ohm(cfg.X2), 'leakage');
      seriesLabels(labels, s, ask, 'R2', xR2, yT, 'R2', ohm(cfg.R2), 'copper');
      dropLabel(labels, s, ask, 'VX2', xX2, yT - 12, o.VX2);
      dropLabel(labels, s, ask, 'VR2', xR2, yT - 12, o.VR2);
    } else {
      var xRc2 = 78, xXm2 = 116, xR = 196, xX = 270; xT = 340;
      add(parts, 'path', { class: 'wire', d: 'M' + xRc2 + ' ' + yT + 'V' + (ym - 22) + 'M' + xRc2 + ' ' + (ym + 22) + 'V' + yB + 'M' + xXm2 + ' ' + yT + 'V' + (ym - 22) + 'M' + xXm2 + ' ' + (ym + 22) + 'V' + yB });
      resV(parts, xRc2, ym, 44); indV(parts, xXm2, ym, 44, 1);
      node(parts, xRc2, yT); node(parts, xXm2, yT); node(parts, xRc2, yB); node(parts, xXm2, yB);
      head(parts, xRc2, yT + 14, Math.PI / 2, 5, 'cur');
      if (s.values !== false && s.coreI !== false) coreAmps(labels, ask, (xRc2 + xXm2) / 2 + 10, yB + 68);
      add(labels, 'text', { class: 'tn', x: xRc2 - 8, y: yB + 24, 'text-anchor': 'end' }, 'Rc');
      word(labels, ask, 'Rc', xRc2 - 8, yB + 44, 'heat', 'end');
      add(labels, 'text', { class: 'tn', x: xXm2 + 8, y: yB + 24 }, 'Xm');
      word(labels, ask, 'Xm', xXm2 + 8, yB + 44, 'magnetising', 'start');
      resH(parts, xR, yT, 44); indH(parts, xX, yT, 48);
      d += 'H' + (xR - 22) + 'M' + (xR + 22) + ' ' + yT + 'H' + (xX - 24) + 'M' + (xX + 24) + ' ' + yT + 'H' + (xT - 10) + 'M' + (xT + 30) + ' ' + yT + 'H' + xLoad + 'V' + (ym - 24);
      seriesLabels(labels, s, ask, 'Rs', xR, yT, 'R', ohm(o.R), 'copper');
      seriesLabels(labels, s, ask, 'Xs', xX, yT, 'X', ohm(o.X), 'leakage');
      dropLabel(labels, s, ask, 'VR', xR, yT - 12, o.VR);
      dropLabel(labels, s, ask, 'VX', xX, yT - 12, o.VX);
    }
    // The ideal transformer: two windings facing each other across a core of two lines.
    db += 'H' + (xT - 10) + 'M' + (xT + 30) + ' ' + yB + 'H' + xLoad + 'V' + (ym + 24);
    add(parts, 'path', { class: 'wire', d: d });
    add(parts, 'path', { class: 'wire', d: db });
    add(parts, 'path', { class: 'wire', d: 'M' + (xT - 10) + ' ' + yT + 'V' + (ym - 26) + 'M' + (xT - 10) + ' ' + (ym + 26) + 'V' + yB + 'M' + (xT + 30) + ' ' + yT + 'V' + (ym - 26) + 'M' + (xT + 30) + ' ' + (ym + 26) + 'V' + yB });
    indV(parts, xT - 10, ym, 52, 1); indV(parts, xT + 30, ym, 52, -1);
    add(parts, 'line', { class: 'corel', x1: xT + 6, y1: ym - 30, x2: xT + 6, y2: ym + 30 });
    add(parts, 'line', { class: 'corel', x1: xT + 14, y1: ym - 30, x2: xT + 14, y2: ym + 30 });
    add(labels, 'text', { class: 'tm', x: xT + 10, y: yT - 12, 'text-anchor': 'middle' }, 'ideal');
    // The load.
    add(parts, 'rect', { class: 'res', x: xLoad - 10, y: ym - 24, width: 20, height: 48 });
    add(labels, 'text', { class: 't', x: xLoad, y: yB + 24, 'text-anchor': 'middle' }, 'load');
    bottom = yB + 76;
    // The working.
    var lines = [];
    var w = s.work;
    var a2t = K.fmt(o.a * o.a, { decimals: 1 });   // the turns ratio squared, 14.6 for 440 V to 115 V
    if ((w === 'R' || w === 'RX') && ask !== 'R' && ask !== 'Rs') lines.push('R = ' + String(cfg.R1) + ' + ' + String(cfg.R2) + ' × ' + a2t + ' = ' + ohm(o.R));
    if ((w === 'X' || w === 'RX') && ask !== 'X' && ask !== 'Xs') lines.push('X = ' + String(cfg.X1) + ' + ' + String(cfg.X2) + ' × ' + a2t + ' = ' + ohm(o.X));
    if (w === 'V') lines.push(ask === 'V' ? 'whole drop = √(VR² + VX²) = ?' : 'whole drop = √(' + si(o.VR, '').trim() + '² + ' + si(o.VX, '').trim() + '²) = ' + si(o.V, 'V'));
    lines.forEach(function (t, i) { add(labels, 'text', { class: 'tn', x: 340, y: bottom + 14 + i * 24, 'text-anchor': 'middle' }, t); });   // under the series parts, clear of 'draws 1 A'
    if (lines.length) bottom += 14 + lines.length * 24;
    var words = 'The ' + (circ === 'full' ? 'equivalent circuit: supply, R1 and X1 in series, the core branch Rc and Xm across the primary, the ideal transformer, X2 and R2, the load.' : 'simple equivalent circuit: the core branch across the supply, then R and X in series, the ideal transformer and the load.') +
      ' The drops across the series parts grow with the load current; the core branch draws the same small current.';
    return { bottom: bottom, words: words };
  }

  // ================= i5: the test benches and the efficiency =================
  function named(s, b, ask) {
    var n = Array.isArray(s.named) ? s.named : [];
    return n.indexOf(b) >= 0 || (s.ask === b + 'Loss' && !ask);
  }
  // One bench, 268 wide and 196 tall, its top-left corner at (ox, oy).
  function drawBench(g, s, o, ask, kind, ox, oy) {
    var parts = add(g, 'g', {}), labels = add(g, 'g', {});
    var oc = kind === 'oc', yT = oy + 82, yB = oy + 148, ym = (yT + yB) / 2;
    add(labels, 'text', { class: 'ta', x: ox + 4, y: oy + 20 }, oc ? 'Open-circuit test' : 'Short-circuit test');
    var isNamed = named(s, kind, ask), lossAsk = ask === kind + 'Loss';
    if (lossAsk || !isNamed) askTag(labels, ox + 238, oy + 15, 52, '?', 26);
    else add(labels, 'text', { class: 'tn', x: ox + 266, y: oy + 20, 'text-anchor': 'end' }, oc ? 'iron loss' : 'copper loss');
    // Fed side: the supply, the wattmeter and ammeter in the top lead, the voltmeter across.
    var xs = ox + 22, xw = ox + 62, xa = ox + 104, xv = ox + 132, xp = ox + 158, xq = ox + 192;
    acSource(parts, xs, ym, 15, !oc);
    add(parts, 'path', { class: 'wire', d: 'M' + xs + ' ' + (ym - 15) + 'V' + yT + 'H' + (xw - 15) + 'M' + (xw + 15) + ' ' + yT + 'H' + (xa - 15) + 'M' + (xa + 15) + ' ' + yT + 'H' + xp + 'V' + (ym - 24) });
    add(parts, 'path', { class: 'wire', d: 'M' + xs + ' ' + (ym + 15) + 'V' + yB + 'H' + xp + 'V' + (ym + 24) });
    add(parts, 'path', { class: 'wire', d: 'M' + xv + ' ' + yT + 'V' + (ym - 15) + 'M' + xv + ' ' + (ym + 15) + 'V' + yB });
    node(parts, xv, yT); node(parts, xv, yB);
    meter(parts, xw, yT, 'W'); meter(parts, xa, yT, 'A'); meter(parts, xv, ym, 'V');
    // The transformer: two windings and a core.
    indV(parts, xp, ym, 48, 1); indV(parts, xq, ym, oc ? 48 : 30, -1, oc ? 4 : 3);
    add(parts, 'line', { class: 'corel', x1: xp + 13, y1: ym - 28, x2: xp + 13, y2: ym + 28 });
    add(parts, 'line', { class: 'corel', x1: xp + 21, y1: ym - 28, x2: xp + 21, y2: ym + 28 });
    add(labels, 'text', { class: 'tm', x: xp - 4, y: yB + 22, 'text-anchor': 'middle' }, oc ? 'LV' : 'HV');
    add(labels, 'text', { class: 'tm', x: xq + 8, y: yB + 22, 'text-anchor': 'middle' }, oc ? 'HV' : 'LV');
    var hq = oc ? 24 : 15, xe = ox + 226;
    add(parts, 'path', { class: 'wire', d: 'M' + xq + ' ' + (ym - hq) + 'V' + yT + 'H' + xe + 'M' + xq + ' ' + (ym + hq) + 'V' + yB + 'H' + xe });
    if (oc) {
      add(parts, 'circle', { class: 'open', cx: xe + 4, cy: yT, r: 4 }); add(parts, 'circle', { class: 'open', cx: xe + 4, cy: yB, r: 4 });
      add(labels, 'text', { class: 't', x: xe - 4, y: ym - 2 }, 'open');
      add(labels, 'text', { class: 'tw', x: xe - 4, y: ym + 18 }, 'live');
    } else {
      add(parts, 'line', { class: 'link', x1: xe, y1: yT, x2: xe, y2: yB });
      add(labels, 'text', { class: 't', x: xe + 8, y: ym + 6 }, 'link');
    }
    // The readings: W and A over their meters, V under the bottom wire.
    var W = oc ? cfg.Pfe : o.scW, A = oc ? o.ocI : o.scI, V = oc ? cfg.V2 : +last.p.vsc;
    var hideW = lossAsk || ask === kind + 'W';
    if (hideW) askTag(labels, xw - 4, oy + 48, 62, '?', 28); else display(labels, xw - 4, oy + 48, 72, si(W, 'W'));
    if (ask === kind + 'A') askTag(labels, xa + 36, oy + 48, 62, '?', 28); else display(labels, xa + 36, oy + 48, 76, si(A, 'A'));
    if (ask === kind + 'V') askTag(labels, xv - 54, yB + 28, 62, '?', 28); else display(labels, xv - 54, yB + 28, 76, si(V, 'V'));
  }

  function clippedPath(fn, x0, x1, ylo, yhi, n) {   // polylines of y = fn(x) kept inside ylo..yhi (screen y), so no clip-path
    var out = [], cur = [];
    for (var k = 0; k <= n; k++) {
      var x = x0 + (x1 - x0) * k / n, y = fn(x);
      if (y >= ylo - 0.01 && y <= yhi + 0.01) cur.push(r1(x) + ' ' + r1(y));
      else if (cur.length) { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(function (c) { return 'M' + c.join('L'); });
  }

  function drawGraphs(g, s, o, ask, X0, X1, top, x) {
    var lab = add(g, 'g', {});
    var E0 = top + 26, E1 = E0 + 108, L0 = E1 + 44, L1 = L0 + 108;
    var sx = function (u) { return X0 + u * (X1 - X0); };
    var emin = cfg.effMin / 100, sy = function (e) { return E1 - (e - emin) / (1 - emin) * (E1 - E0); };
    var Pmax = Math.max(cfg.Pfe, cfg.Pcu) * 1.25, nice = Pmax <= 100 ? 100 : Pmax <= 200 ? 200 : Pmax <= 300 ? 300 : Pmax <= 400 ? 400 : Math.ceil(Pmax / 200) * 200;
    var ly = function (w) { return L1 - w / nice * (L1 - L0); };
    var hideAll = ask === 'best', hideLoss = ask === 'ocLoss' || ask === 'scLoss' || hideAll, hideEff = ask === 'eff' || hideAll, hideCu = ask === 'Pcu' || ask === 'eff' || hideLoss;
    // Efficiency.
    add(lab, 'text', { class: 'ta', x: X0, y: E0 - 10 }, 'efficiency');
    add(lab, 'rect', { class: 'gbox', x: X0, y: E0, width: X1 - X0, height: E1 - E0 });
    [cfg.effMin, (cfg.effMin + 100) / 2, 100].forEach(function (v) {
      add(lab, 'text', { class: 'tm', x: X0 - 6, y: r1(sy(v / 100) + 5), 'text-anchor': 'end' }, K.fmt(v) + '%');
    });
    if (!hideEff) {
      clippedPath(function (px) { return sy(effAt((px - X0) / (X1 - X0))); }, X0, X1, E0, E1, 120).forEach(function (d) { add(lab, 'path', { class: 'curve', d: d }); });
    }
    // Losses.
    add(lab, 'text', { class: 'ta', x: X0, y: L0 - 10 }, 'losses');
    add(lab, 'rect', { class: 'gbox', x: X0, y: L0, width: X1 - X0, height: L1 - L0 });
    [0, nice / 2, nice].forEach(function (v) { add(lab, 'text', { class: 'tm', x: X0 - 6, y: r1(ly(v) + 5), 'text-anchor': 'end' }, K.fmt(v) + ' W'); });
    [0, 50, 100].forEach(function (v) { add(lab, 'text', { class: 'tm', x: r1(sx(v / 100)), y: L1 + 20, 'text-anchor': 'middle' }, v + '%'); });
    add(lab, 'text', { class: 'tm', x: X1, y: L1 + 40, 'text-anchor': 'end' }, 'load, % of full load');
    if (hideLoss) askTag(lab, (X0 + X1) / 2, (L0 + L1) / 2, 52, '?', 28);
    else {
      add(lab, 'line', { class: 'curve3', x1: X0, y1: r1(ly(cfg.Pfe)), x2: X1, y2: r1(ly(cfg.Pfe)) });
      add(lab, 'text', { class: 'ti', x: X0 + 6, y: r1(ly(cfg.Pfe) - 8) }, 'iron');
      if (!hideCu) {
        clippedPath(function (px) { var u = (px - X0) / (X1 - X0); return ly(u * u * cfg.Pcu); }, X0, X1, L0, L1, 80).forEach(function (d) { add(lab, 'path', { class: 'curve2', d: d }); });
        add(lab, 'text', { class: 'tt', x: r1(sx(0.74)), y: r1(ly(cfg.Pfe) - 7) }, 'copper');
      }
    }
    // The peak and where the losses are equal.
    var b = o.best;
    if (s.peak !== false && !hideAll && b <= 1) {
      var bx = r1(sx(b));
      add(lab, 'line', { class: 'guide', x1: bx, y1: E0, x2: bx, y2: hideLoss ? E1 : L1 });
      if (!hideEff) add(lab, 'text', { class: 'tm', x: bx + 6, y: r1(sy(effAt(b)) + 22) }, 'peak');
      if (!hideLoss && !hideCu) add(lab, 'text', { class: 'tm', x: bx + 6, y: r1(ly(cfg.Pfe) + 22) }, 'equal');
    }
    // The marker at the slider's load.
    var mx = r1(sx(x));
    if (!hideEff && o.eff >= emin) add(lab, 'circle', { class: 'opt', cx: mx, cy: r1(sy(o.eff)), r: 6 });
    if (!hideLoss) {
      add(lab, 'circle', { class: 'opt3', cx: mx, cy: r1(ly(cfg.Pfe)), r: 5.5 });
      if (!hideCu) add(lab, 'circle', { class: 'opt2', cx: mx, cy: r1(ly(o.cu)), r: 5.5 });
    }
    return L1 + 46;
  }

  function drawTest(g, s, p, o, ask) {
    var bench = s.bench === 'oc' || s.bench === 'sc' || s.bench === 'none' ? s.bench : 'both', graph = s.graph !== false;
    var bottom = 0, x = +p.x / 100;
    if (graph) {
      if (bench === 'both') { drawBench(g, s, o, ask, 'oc', 0, 0); drawBench(g, s, o, ask, 'sc', 0, 206); bottom = 400; }
      else if (bench !== 'none') { drawBench(g, s, o, ask, bench, 0, 0); bottom = 196; }
      var gx0 = bench === 'none' ? 90 : 344;
      bottom = Math.max(bottom, drawGraphs(g, s, o, ask, gx0, 530, 0, x));
      // The working at the marker.
      var lab = add(g, 'g', {}), y = bottom + 16;
      var outT = watts(o.out), fe = watts(cfg.Pfe), cuT = (ask === 'Pcu' || ask === 'eff') ? '?' : watts(o.cu);
      var res = ask === 'eff' ? '?' : (o.out > 0 ? pct(o.eff) : '0%');
      add(lab, 'text', { class: 'tn', x: 280, y: y, 'text-anchor': 'middle' }, 'efficiency = ' + outT + ' ÷ (' + outT + ' + ' + fe + ' + ' + cuT + ') = ' + res);
      add(lab, 'text', { class: 'tm', x: 280, y: y + 22, 'text-anchor': 'middle' }, 'output + iron + copper, in watts, at the marker');
      bottom = y + 30;
    } else {
      if (bench === 'both') { drawBench(g, s, o, ask, 'oc', 0, 0); drawBench(g, s, o, ask, 'sc', 288, 0); }
      else if (bench !== 'none') { drawBench(add(g, 'g', { transform: 'translate(92 0) scale(1.4)' }), s, o, ask, bench, 0, 0); }   // a lone bench fills the column
      bottom = bench === 'both' ? 196 : bench === 'none' ? 196 : r1(196 * 1.4);
    }
    var words = 'Test benches for a ' + K.fmt(cfg.kVA) + ' kVA transformer' + (graph ? ', and its efficiency and losses against the load, with a marker at ' + K.fmt(+p.x) + '% load.' : '.');
    return { bottom: bottom, words: words };
  }

  // ---- the redraw ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), view = viewOf(s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {});
    var r = view === 'eq' ? drawEq(g, s, p, o, ask) : drawTest(g, s, p, o, ask);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(r.bottom + 4));
    svg.setAttribute('aria-label', r.words);
  }

  var DEF = { eq: ['I'], test: ['x'] };
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), view = viewOf(s), want = s.controls || DEF[view];
    var on = function (id, v) { return want.indexOf(id) >= 0 && view === v && ask !== id; };
    vis(cI, on('I', 'eq'));
    vis(cX, on('x', 'test') && s.graph !== false && ask !== 'best');
    vis(cV, on('vsc', 'test') && (s.bench || 'both') !== 'oc' && s.bench !== 'none' && ask !== 'scV' && ask !== 'scW' && ask !== 'scA');
    card.controls.style.display = [cI, cX, cV].some(function (c) { return c.el.style.display !== 'none'; }) ? '' : 'none';
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      V1: lesson.V1 || 440, V2: lesson.V2 || 115,
      R1: lesson.R1 != null ? lesson.R1 : 0.22, R2: lesson.R2 != null ? lesson.R2 : 0.015,
      X1: lesson.X1 != null ? lesson.X1 : 0.44, X2: lesson.X2 != null ? lesson.X2 : 0.03, Ic: lesson.Ic || 1,
      I: deep({ min: 0, max: 25, step: 1, value: 25 }, lesson.I),
      kVA: lesson.kVA || 10, Pfe: lesson.Pfe || 60, Pcu: lesson.Pcu || 240, pf: lesson.pf || 1, effMin: lesson.effMin || 90,
      i0: lesson.i0 || 0.05, vscShare: lesson.scShare || 0.05,
      x: deep({ min: 0, max: 100, step: 5, value: 100 }, lesson.x),
    };
    cfg.Vsc = cfg.vscShare * cfg.V1;   // the test voltage that drives rated current
    var vmax = Math.round(cfg.Vsc * 2) / 2;

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 400', width: '100%', role: 'img', 'aria-label': 'A transformer and its equivalent circuit' });
    card.fig.appendChild(svg);
    cI = K.control({ id: 'I', label: 'Load current, 440 V side', min: cfg.I.min, max: cfg.I.max, step: cfg.I.step, value: cfg.I.value, unit: 'A', into: card.controls });
    cX = K.control({ id: 'x', label: 'Load', min: cfg.x.min, max: cfg.x.max, step: cfg.x.step, value: cfg.x.value, fmt: function (v) { return K.fmt(v) + '% of full load'; }, snap: [50], into: card.controls });
    cV = K.control({ id: 'vsc', label: 'Short-circuit test voltage', min: 0, max: vmax, step: 0.5, value: vmax, unit: 'V', into: card.controls });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    var base = { I: 25, x: 100, vsc: vmax };
    var at2 = function (q) { var r = {}; Object.keys(base).forEach(function (k) { r[k] = base[k]; }); Object.keys(q || {}).forEach(function (k) { r[k] = q[k]; }); return K.at(r); };
    K.check('Seen from the 440 V side, R = 0.22 + 0.015 × 3.83² ≈ 0.44 Ω and X ≈ 0.88 Ω; at 25 A they drop about 11 V and 22 V, 24.6 V together', function () {
      var o = at2(); return Math.abs(o.R - 0.44) < 0.001 && Math.abs(o.X - 0.88) < 0.002 && Math.abs(o.VR - 11) < 0.02 && Math.abs(o.VX - 22) < 0.05 && Math.abs(o.V - 24.6) < 0.05;
    });
    K.check('R and X are the rounded 0.44 Ω and 0.88 Ω, so the drops match the hand sums: X drops 8.8 V at 10 A; at 5 A the whole drop is √(2.2² + 4.4²) ≈ 4.92 V', function () {
      var t = at2({ I: 10 }), f = at2({ I: 5 }); return K.near(t.VX, 8.8, 1e-9) && K.near(f.VR, 2.2, 1e-9) && Math.abs(f.V - 4.919) < 0.001;
    });
    K.check('With no load the series drops are all 0 V; they grow in step with the current', function () {
      var z = at2({ I: 0 }), h = at2({ I: 12.5 }); return z.VR === 0 && z.VX1 === 0 && K.near(h.VR * 2, at2().VR, 1e-9);
    });
    K.check('10 kVA, 60 W iron, 240 W copper at pf 1: 97.1% at full load; best at √(60 ÷ 240) = half load, 97.7%', function () {
      var o = at2(); return Math.abs(o.eff - 0.97087) < 1e-4 && K.near(o.best, 0.5, 1e-12) && Math.abs(at2({ x: 50 }).eff - 0.97656) < 1e-4 && K.near(at2({ x: 50 }).cu, 60, 1e-9);
    });
    K.check('Efficiency is highest where copper loss equals iron loss, lower either side', function () {
      return effAt(0.5) > effAt(0.45) && effAt(0.5) > effAt(0.55) && effAt(0.5) > effAt(1);
    });
    K.check('The short-circuit test drives rated current, 10 000 ÷ 440 ≈ 22.7 A, at 5% of 440 V (22 V); half that voltage, a quarter of the watts', function () {
      var o = at2(), h = at2({ vsc: vmax / 2 }); return Math.abs(o.scI - 22.73) < 0.01 && K.near(o.scW, 240, 1e-9) && K.near(h.scW, 60, 1e-9);
    });
  }

  function show(state) {
    state = state || {};
    if (!cI) return;
    if (state.I != null) cI.set(state.I, true);
    if (state.x != null) cX.set(state.x, true);
    if (state.vsc != null) cV.set(state.vsc, true);
  }

  return { mount: mount, show: show };
})();
