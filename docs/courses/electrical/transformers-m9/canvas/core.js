/* ===== The transformer core: Module 9's first canvas (Transformers and magnetism), lessons i1, i2 and i3 =====
   A closed, laminated iron core drawn as a square frame, with navy flux lines running round inside it. Three views:
     'magnetic' (i1): one coil on the left limb, fed from a cell; an air gap that opens in the right limb as the gap
       slider moves (drawn far wider than it is, and labelled so); the rule's triangle on the right (MMF on top, Φ and
       S side by side) and, under it, a ledger of MMF, the iron's and the gap's reluctance and the flux. More flux,
       more lines (a picture of the size only; the numbers live in the ledger). Past 1.6 T in the steel (an example
       limit, reached above about 0.77 A with no gap) Φ holds there and a red warning reads "The iron saturates: Φ falls
       short". It names no figure (fix after review, 12 Dec: the 1.6 T is the model's own example, not a sourced fact).
     'ideal' (i2): two windings on the core, drawn in their turns ratio: the primary on the left limb, fed through an
       ammeter from a supply that is AC or DC; the secondary on the right limb with a voltmeter across it. On AC the
       flux lines swell, shrink and reverse (shown slowed down) and a trace under the core draws the flux against time
       with its peak, Φmax = E ÷ (4.44 × f × N). On DC the flux holds steady, the trace goes flat, the secondary reads
       0 V and the primary, with no back-EMF, draws V ÷ R through its copper alone: the ammeter turns red and
       "overheats" shows in red by the winding, which glows with heat (the only red on this view). On AC the ammeter
       reads 0 A, labelled "ideal, no load".
     'ratio' (i3): a single-phase step-down, 440 V to 115 V by default, the windings drawn in the turns ratio (19
       turns to 5 for 3.8 : 1), a heater on the secondary. Meters both sides (V1 and I1, V2 and I2), a power bar each
       side (they stay level: an ideal transformer loses nothing), the turns ratio in the core's window, and a panel
       with the ohms the supply sees, the load × (N1 ÷ N2)², written with the ratio already squared and rounded to
       two decimals ("5 Ω × 14.64 = 73.2 Ω"), and the ohms worked from that printed 14.64, so every product on the
       panel checks by hand (fix after review, 12 Dec: it printed "× 3.83²" and squared the unrounded 3.826, so
       5 × 3.83² read 73.2 against 73.3 on a calculator).
   Rules (CLAUDE.md): Φ = MMF ÷ S is the triangle (three single values). E = 4.44 × f × N × Φmax, S = l ÷ (μ × A) and
   the reflected load Z1 = Z2 × (N1 ÷ N2)² are rules written in one line, never triangles.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when it is made):
     I: {min, max, step, value}    'magnetic': the coil current slider in A (default 0 to 3 A in 0.1 A steps, opening
                                   on 0.6 A; it snaps to 0.6 and 2.6)
     gap: {min, max, step, value}  'magnetic': the air gap slider in mm (default 0 to 2 mm in 0.5 mm steps, opening on 0;
                                   it snaps to 1 mm)
     N                             'magnetic': the coil's turns (default 500)
     l, A, mur                     'magnetic': the core's flux path in m (0.3), its cross-section in m² (0.0008, which
                                   the canvas writes as 8 cm²) and the steel's relative permeability (1000), example
                                   values. μ × A is rounded to two figures as the worked example does (1.257 × 10⁻³ ×
                                   0.0008 ≈ 1.0 × 10⁻⁶), so S = 300,000 At/Wb and a 1 mm gap 1,000,000 At/Wb exactly.
     V, f, N1, N2, R1              'ideal': the supply in V (230), its frequency in Hz (50; the 'f' choice offers 50 and
                                   60), the turns (500 and 100) and the primary's copper resistance in Ω (2, an example)
     V1, V2                        'ratio': the two voltages (440 and 115, example values); the turns ratio is V1 ÷ V2
     R: {min, max, step, value}    'ratio': the heater slider in Ω (default 2.5 to 50 Ω in 0.5 Ω steps, opening on 5 Ω;
                                   it snaps to 5 and 10)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'magnetic' (default) | 'ideal' | 'ratio'
     I, gap     'magnetic': the current and the gap on entering the step (left out: kept as they were)
     supply     'ideal': 'ac' (default) | 'dc' on entering the step
     f          'ideal': 50 | 60 on entering the step (left out: kept)
     R          'ratio': the heater's resistance on entering the step (left out: kept)
     controls   what Dan may use: any of 'I', 'gap' (magnetic), 'supply', 'f' (ideal), 'R' (ratio). Defaults: magnetic
                ['gap'], ideal ['supply'], ratio ['R']. Two sliders at most. A control the open question asks about
                is hidden until it is answered.
     triangle   'magnetic': false hides the triangle (default shown)
     cover      'magnetic': the triangle's letter he wants under a card, the rule left read out below it:
                'Φ' (Φ = MMF ÷ S) | 'MMF' (MMF = Φ × S) | 'S' (S = MMF ÷ Φ). Left out: no card, "MMF = Φ × S".
     ledger     'magnetic': false hides the ledger of numbers (default shown). Its rows: MMF; S, iron; and with a gap
                S, gap and S, total; then Φ. They are the only home of those numbers.
     sizes      'magnetic': false hides the core's example sizes under it (default shown: "path 0.3 m, area 8 cm²,
                μr 1000" and "500 turns" by the coil)
     trace      'ideal': false hides the flux trace (default shown)
     turn       'ideal': true writes "each turn 0.46 V" in the core's window (the volts per turn, V ÷ N1, on AC)
     meters     'ratio': false hides the four meters (default shown)
     power      'ratio': true shows the two power bars, power in and power out, each with its kVA
     reflect    'ratio': true shows the panel with the ohms the supply sees: "5 Ω × 14.64 = 73.2 Ω"
     ratio      'ratio': false hides the turns ratio in the window (default shown: "turns ratio 3.83 : 1")
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                magnetic: 'mmf' | 'Si' (the iron's reluctance) | 'Sg' (the gap's) | 'S' (the total) | 'phi' (its row,
                  and the flux lines, whose number would hint) | 'I' (the current slider hides; its value shows on the
                  coil as "I = ?")
                ideal: 'phimax' (the trace's peak label) | 'V2' (the voltmeter) | 'I1' (the ammeter: on DC it stays
                  plain, neither red nor glowing, until answered) | 'turn' (the volts per turn)
                ratio: 'ratio' (the turns ratio) | 'I1' | 'I2' | 'V2' | 'V1' (their meters) | 'P' (both power bars'
                  kVA) | 'Z1' (the reflected ohms and their working)
                The flux holds still while a question is open.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var MU0 = 1.257e-6;     // H/m, the permeability of empty space as the lesson writes it
  var BSAT = 1.6;         // T: where the steel saturates, an example limit (as Module 3's field canvas uses)
  var K444 = 4.44;        // the EMF equation's number for a sine wave
  var CYCLE = 2;          // seconds one AC cycle takes on screen (shown 100 times slower at 50 Hz)

  var cfg, card, svg, cI, cGap, cSupply, cF, cR, anim;
  var last = null, tAC = 0.25;   // the AC cycle's place (in cycles): a quarter in, so the flux opens at its peak

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'ideal' || s.view === 'ratio' ? s.view : 'magnetic'; }

  // ---- numbers as the canvas writes them ----
  var PRE = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm']];
  function si(v, unit) {   // three figures and a prefix: 6.01 A, 2.65 kVA, 73.2 Ω
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0 ' + unit;
    var a = Math.abs(v), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0] * 0.9995) { k = PRE[i]; break; }
    return (v < 0 ? '−' : '') + (a / k[0] * (1 + 1e-9)).toPrecision(3) + ' ' + k[1] + unit;   // 2644.9999 VA prints as 2.65 kVA
  }
  function grp(v) { return K.fmt(Math.round(v)); }                     // 300,000
  function two(v) { return (+v).toPrecision(2); }                        // 1.0, 0.23, 0.13
  function amps(v) { return v >= 100 ? K.fmt(v, { decimals: 0 }) + ' A' : si(v, 'A'); }

  // ---- the model ----
  function magnetic(p) {
    var N = cfg.N, I = +p.I, g = +p.gap / 1000, muA = +(MU0 * cfg.mur * cfg.A).toPrecision(2), muA0 = muA / cfg.mur;
    var Si = cfg.l / muA, Sg = g / muA0, St = Si + Sg, mmf = N * I, phiRule = mmf / St, phiSat = BSAT * cfg.A;
    var sat = phiRule > phiSat ? 1 : 0;
    return { mmf: mmf, Si: Si, Sg: Sg, S: St, phi: sat ? phiSat : phiRule, sat: sat };
  }
  function solve(p) {
    var o = magnetic(p);
    var f = +p.f, ac = p.supply !== 'dc';
    o.phimax = cfg.V / (K444 * f * cfg.N1);
    o.vt = cfg.V / cfg.N1;                       // volts per turn: the supply sets the back-EMF
    o.E2 = ac ? o.vt * cfg.N2 : 0;
    o.Iid = ac ? 0 : cfg.V / cfg.R1;             // ideal on AC: no load, no current; DC: only the copper holds it
    var a = cfg.V1 / cfg.V2, R = +p.R;
    o.a = a; o.I2 = cfg.V2 / R; o.I1 = o.I2 / a; o.P1 = cfg.V1 * o.I1; o.P2 = cfg.V2 * o.I2; o.a2 = Math.round(a * a * 100) / 100; o.Z1 = R * o.a2;   // the panel's 14.64, so its sum checks by hand
    return o;
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {   // a "?" on an amber tag: what the open question asks
    h = h || 34;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function display(g, x, y, w, text, warn) {   // a meter's display, centred on (x, y)
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: r1(y - 17), width: w, height: 34, rx: 6 });
    add(g, 'text', { class: warn ? 'rdw' : 'rd', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function meter(g, x, y, letter) {
    add(g, 'circle', { class: 'meter', cx: x, cy: y, r: 16 });
    add(g, 'text', { class: 'let', x: x, y: y + 6.5, 'text-anchor': 'middle' }, letter);
  }
  function head(g, x, y, ang, size, cls) {   // a filled arrowhead with its tip at (x, y), pointing along ang
    var c = Math.cos(ang), s = Math.sin(ang), L = size * 1.5, Wd = size * 0.85;
    add(g, 'path', { class: cls || 'ah', d: 'M' + r1(x + L * 0.5 * c) + ' ' + r1(y + L * 0.5 * s) + 'L' + r1(x - L * 0.5 * c - Wd * s) + ' ' + r1(y - L * 0.5 * s + Wd * c) + 'L' + r1(x - L * 0.5 * c + Wd * s) + ' ' + r1(y - L * 0.5 * s - Wd * c) + 'Z' });
  }
  function acSource(g, x, y) {   // IEC: a circle with a sine in it
    add(g, 'circle', { class: 'src', cx: x, cy: y, r: 18 });
    add(g, 'path', { class: 'sine', d: 'M' + (x - 10) + ' ' + y + 'c3 -11 7 -11 10 0s7 11 10 0' });
  }
  function cell(g, x, y) {   // IEC: the long thin plate is +, the short thick plate −
    add(g, 'line', { class: 'plate', x1: x - 16, y1: y - 5, x2: x + 16, y2: y - 5, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: x - 8, y1: y + 5, x2: x + 8, y2: y + 5, 'stroke-width': 6 });
  }

  // ---- the core ----
  // A square frame (X0..X1, Y0..Y1), limbs W wide; gap: the drawn height of a cut across the right limb.
  function geo(view) {
    return view === 'magnetic' ? { X0: 84, X1: 300, Y0: 40, Y1: 256, W: 36 } : { X0: 200, X1: 380, Y0: 40, Y1: 230, W: 34 };
  }
  function drawCore(g, c, gapH) {
    var X0 = c.X0, X1 = c.X1, Y0 = c.Y0, Y1 = c.Y1, W = c.W, gy = (Y0 + Y1) / 2;
    var outer = 'M' + X0 + ' ' + Y0 + 'H' + X1 + 'V' + Y1 + 'H' + X0 + 'Z';
    var inner = 'M' + (X0 + W) + ' ' + (Y0 + W) + 'V' + (Y1 - W) + 'H' + (X1 - W) + 'V' + (Y0 + W) + 'Z';
    if (gapH > 0.5) {   // two C shapes either side of the cut
      var h = gapH / 2;
      add(g, 'path', { class: 'core', 'fill-rule': 'evenodd', d: 'M' + X0 + ' ' + Y0 + 'H' + X1 + 'V' + r1(gy - h) + 'H' + (X1 - W) + 'V' + (Y0 + W) + 'H' + (X0 + W) + 'V' + (Y1 - W) + 'H' + (X1 - W) + 'V' + r1(gy + h) + 'H' + X1 + 'V' + Y1 + 'H' + X0 + 'Z' });
    } else add(g, 'path', { class: 'core', 'fill-rule': 'evenodd', d: outer + inner });
    // The laminations' edges: thin lines along each limb.
    [W / 3, 2 * W / 3].forEach(function (d) {
      add(g, 'line', { class: 'lam', x1: X0 + d, y1: Y0 + d, x2: X0 + d, y2: Y1 - d });
      add(g, 'line', { class: 'lam', x1: X0 + d, y1: Y0 + d, x2: X1 - d, y2: Y0 + d });
      add(g, 'line', { class: 'lam', x1: X0 + d, y1: Y1 - d, x2: X1 - d, y2: Y1 - d });
      if (gapH > 0.5) {
        add(g, 'line', { class: 'lam', x1: X1 - d, y1: Y0 + d, x2: X1 - d, y2: r1(gy - gapH / 2) });
        add(g, 'line', { class: 'lam', x1: X1 - d, y1: r1(gy + gapH / 2), x2: X1 - d, y2: Y1 - d });
      } else add(g, 'line', { class: 'lam', x1: X1 - d, y1: Y0 + d, x2: X1 - d, y2: Y1 - d });
    });
  }
  // n flux lines round the core's middle, dir +1 up the left limb (clockwise on screen), −1 the other way.
  // rightY: where the right limb's arrowhead sits (clear of any winding there); the left limb always carries a coil.
  function drawFlux(g, c, n, dir, rightY) {
    if (n < 1) return;
    var span = c.W - 12, Xa = c.X0 + c.W / 2, Xb = c.X1 - c.W / 2, Ya = c.Y0 + c.W / 2, Yb = c.Y1 - c.W / 2;
    for (var k = 0; k < n; k++) {
      var d = n === 1 ? 0 : -span / 2 + span * k / (n - 1);
      var x0 = Xa + d, x1 = Xb - d, y0 = Ya + d, y1 = Yb - d, rr = 6;
      add(g, 'path', { class: 'fl', d: 'M' + r1(x0) + ' ' + r1(y0 + rr) + 'Q' + r1(x0) + ' ' + r1(y0) + ' ' + r1(x0 + rr) + ' ' + r1(y0) + 'H' + r1(x1 - rr) + 'Q' + r1(x1) + ' ' + r1(y0) + ' ' + r1(x1) + ' ' + r1(y0 + rr) +
        'V' + r1(y1 - rr) + 'Q' + r1(x1) + ' ' + r1(y1) + ' ' + r1(x1 - rr) + ' ' + r1(y1) + 'H' + r1(x0 + rr) + 'Q' + r1(x0) + ' ' + r1(y1) + ' ' + r1(x0) + ' ' + r1(y1 - rr) + 'Z' });
    }
    // Arrowheads on the middle line of each limb: up the left, along the top, down the right, back along the bottom.
    var mx = (c.X0 + c.X1) / 2, up = -Math.PI / 2;
    head(g, mx, Ya, dir > 0 ? 0 : Math.PI, 7);
    head(g, Xb, rightY, dir > 0 ? -up : up, 7);
    head(g, mx, Yb, dir > 0 ? Math.PI : 0, 7);
  }
  // A winding: n front strokes across a vertical limb (lx0..lx1) between ya and yb, its leads leaving on `side`.
  function coil(g, lx0, lx1, ya, yb, n, side) {
    var dy = n > 1 ? (yb - ya) / (n - 1) : 0, out = side === 'left' ? lx0 - 7 : lx1 + 7, inn = side === 'left' ? lx1 + 7 : lx0 - 7;
    for (var k = 0; k < n; k++) {
      var y = ya + k * dy;
      add(g, 'line', { class: 'turn', x1: out, y1: r1(y + 3), x2: inn, y2: r1(y - 3) });
    }
    return { top: [out, ya + 3], bot: [out, yb + 3] };
  }
  function drawnTurns(ratio, max) {   // windings drawn in their turns ratio (19 to 5 for 3.8 : 1)
    var n2 = ratio >= 4.6 ? 3 : ratio >= 3 ? 5 : 6, n1 = Math.round(ratio * n2);
    if (n1 > max) { n1 = max; n2 = Math.max(1, Math.round(max / ratio)); }
    return [n1, n2];
  }

  // ---- the rule's triangle: MMF on top, Φ and S side by side (three single values) ----
  function drawTriangle(g, s, cx, ty) {
    var top = 'MMF', lf = 'Φ', rt = 'S', cov = s.cover === 'Φ' || s.cover === 'MMF' || s.cover === 'S' ? s.cover : '';
    var w = 180, h = 150, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 8]; spots[lf] = [cx - w * 0.21, bot - 16]; spots[rt] = [cx + w * 0.21, bot - 16];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k], cw = k === 'MMF' ? 62 : 34;
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - cw / 2), y: r1(at[1] - 24), width: cw, height: 32, rx: 6 });
      else add(g, 'text', { class: k === 'MMF' ? 'tlet2' : 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? 'MMF = Φ × S' : cov === lf ? 'Φ = MMF ÷ S' : 'S = MMF ÷ Φ';
    add(g, 'text', { class: 'ta', x: cx, y: ty - 12, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 32, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 54, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
    return bot + (cov ? 54 : 32);
  }

  // ================= the views =================
  function drawMagnetic(g, s, p, o, ask) {
    var c = geo('magnetic'), gy = (c.Y0 + c.Y1) / 2, gmm = +p.gap, gapH = gmm > 0 ? 6 + 10 * gmm : 0;
    var parts = add(g, 'g', {}), flux = add(g, 'g', {}), front = add(g, 'g', {}), labels = add(g, 'g', {});
    drawCore(parts, c, gapH);
    var hidePhi = ask === 'phi' || ask === 'S';
    var nLines = hidePhi ? 0 : (o.phi > 0 ? K.clamp(Math.round(5 * o.phi / cfg.phiRef), 1, 7) : 0);
    drawFlux(flux, c, nLines, 1, c.Y0 + (c.Y1 - c.Y0) * 0.28);
    // The coil on the left limb, its leads down to a cell on the left.
    var w = coil(front, c.X0, c.X0 + c.W, c.Y0 + 64, c.Y1 - 64, 9, 'left');
    var xs = 34, yc = gy;
    add(parts, 'path', { class: 'wire', d: 'M' + w.top[0] + ' ' + w.top[1] + 'H' + xs + 'V' + (yc - 5) });
    add(parts, 'path', { class: 'wire', d: 'M' + w.bot[0] + ' ' + w.bot[1] + 'H' + xs + 'V' + (yc + 5) });
    cell(front, xs, yc);
    // The current on the top lead (conventional, from the cell's + into the coil).
    if (+p.I > 0) head(front, (xs + w.top[0]) / 2 + 6, w.top[1], 0, 7, 'cur');
    if (ask === 'I') askTag(labels, (xs + w.top[0]) / 2 + 4, w.top[1] - 28, 80, 'I = ?', 30);
    if (s.sizes !== false) {
      add(labels, 'text', { class: 'tm', x: 6, y: w.bot[1] + 26 }, num0(cfg.N) + ' turns');
      add(labels, 'text', { class: 'tm', x: (c.X0 + c.X1) / 2, y: c.Y1 + 28, 'text-anchor': 'middle' }, 'path ' + plainN(cfg.l) + ' m, area ' + plainN(cfg.A * 1e4) + ' cm², μr ' + plainN(cfg.mur));
    }
    // The gap's label, inside the window beside the cut.
    if (gmm > 0) {
      add(labels, 'text', { class: 't', x: c.X1 - c.W - 10, y: gy - 2, 'text-anchor': 'end' }, K.fmt(gmm, { decimals: gmm % 1 ? 1 : 0 }) + ' mm gap');
      add(labels, 'text', { class: 'tm', x: c.X1 - c.W - 10, y: gy + 18, 'text-anchor': 'end' }, '(drawn wider)');
    }
    if (o.sat && !hidePhi && ask !== 'I') {
      add(labels, 'text', { class: 'tw', x: (c.X0 + c.X1) / 2, y: c.Y0 - 14, 'text-anchor': 'middle' }, 'The iron saturates: Φ falls short');
    }
    var bottom = c.Y1 + 36;
    // The triangle and the ledger on the right.
    var cx = 444, y = 60;
    if (s.triangle !== false) y = drawTriangle(labels, s, cx, 52) + 30;
    if (s.ledger !== false) {
      var rows = [['MMF', 'mmf', grp(o.mmf) + ' At'], ['S, iron', 'Si', grp(o.Si) + ' At/Wb']];
      if (gmm > 0) rows.push(['S, gap', 'Sg', grp(o.Sg) + ' At/Wb'], ['S, total', 'S', grp(o.S) + ' At/Wb']);
      rows.push(['Φ', 'phi', two(o.phi * 1000) + ' mWb']);
      var x0 = 334, x1 = 552;
      add(labels, 'rect', { class: 'panel', x: x0 - 8, y: y - 22, width: x1 - x0 + 14, height: rows.length * 26 + 14, rx: 8 });
      rows.forEach(function (rw, i) {
        var yy = y + i * 26;
        add(labels, 'text', { class: rw[1] === 'phi' ? 'tn' : 't', x: x0, y: yy }, rw[0]);
        if (ask === rw[1]) askTag(labels, x1 - 26, yy - 6, 48, '?', 24);
        else add(labels, 'text', { class: rw[1] === 'phi' ? 'tn' : 'tb', x: x1, y: yy, 'text-anchor': 'end' }, rw[2]);
      });
      bottom = Math.max(bottom, y + rows.length * 26);
    } else bottom = Math.max(bottom, y);
    var words = 'A closed iron core with a ' + num0(cfg.N) + '-turn coil on its left limb' + (gmm > 0 ? ' and a ' + K.fmt(gmm) + ' mm air gap cut in its right limb' : '') + '. ' +
      (hidePhi ? 'Its flux is the question.' : 'Flux lines run round the core' + (o.sat ? '; the iron is saturated.' : '.'));
    return { bottom: bottom, words: words };
  }

  // Flux in the core on AC at this moment: lines and direction from sin(2π t).
  function acNow() { return Math.sin(2 * Math.PI * tAC); }

  function drawTwo(g, s, p, o, ask, view) {
    var c = geo(view), ac = view === 'ratio' || p.supply !== 'dc', back = add(g, 'g', {}), parts = add(g, 'g', {}), flux = add(g, 'g', {}), front = add(g, 'g', {}), labels = add(g, 'g', {});
    var ratio = view === 'ratio' ? o.a : cfg.N1 / cfg.N2, nt = drawnTurns(ratio, 19);
    var dc = !ac, hold = !!ask, warnDC = dc && ask !== 'I1';
    // Heat on the primary on DC: an amber glow behind the winding.
    if (warnDC) add(parts, 'rect', { class: 'warm', x: c.X0 - 14, y: c.Y0 + 22, width: c.W + 28, height: c.Y1 - c.Y0 - 44, rx: 10 });
    drawCore(parts, c, 0);
    var sn = ac ? acNow() : 1;
    var nLines = ac ? Math.round(5 * Math.abs(sn)) : 6;
    drawFlux(flux, c, nLines, sn >= 0 ? 1 : -1, c.Y1 - c.W - 12);
    var pw = coil(front, c.X0, c.X0 + c.W, c.Y0 + 26, c.Y1 - 26, nt[0], 'left');
    var sy0 = view === 'ratio' ? c.Y0 + 62 : c.Y0 + 60, sy1 = view === 'ratio' ? c.Y1 - 62 : c.Y1 - 60;
    var sw = coil(front, c.X1 - c.W, c.X1, sy0, sy1, nt[1], 'right');
    // The primary circuit: supply on the left, an ammeter in its top lead.
    var xs = 46, ys = (c.Y0 + c.Y1) / 2, ya = 125, yT = pw.top[1], yB = pw.bot[1];
    add(parts, 'path', { class: 'wire', d: 'M' + pw.top[0] + ' ' + yT + 'H' + (ya + 16) + 'M' + (ya - 16) + ' ' + yT + 'H' + xs + 'V' + (ys - (dc ? 5 : 18)) });
    add(parts, 'path', { class: 'wire', d: 'M' + pw.bot[0] + ' ' + yB + 'H' + xs + 'V' + (ys + (dc ? 5 : 18)) });
    if (dc) cell(front, xs, ys); else acSource(front, xs, ys);
    meter(front, ya, yT, 'A');
    // The secondary circuit.
    var xr = 540, yt2 = view === 'ratio' ? yT : sw.top[1], yb2 = view === 'ratio' ? yB : sw.bot[1];
    var vX = view === 'ratio' ? 468 : 446;
    if (view === 'ratio') {
      add(parts, 'path', { class: 'wire', d: 'M' + sw.top[0] + ' ' + sw.top[1] + 'H' + (sw.top[0] + 10) + 'V' + yt2 + 'H' + (422 - 16) + 'M' + (422 + 16) + ' ' + yt2 + 'H' + xr + 'V' + (ys - 30) });
      add(parts, 'path', { class: 'wire', d: 'M' + sw.bot[0] + ' ' + sw.bot[1] + 'H' + (sw.bot[0] + 10) + 'V' + yb2 + 'H' + xr + 'V' + (ys + 30) });
      // The heater: a resistor that glows with its power.
      add(parts, 'rect', { class: 'res', x: xr - 11, y: ys - 30, width: 22, height: 60 });
      var warm = K.clamp(o.P2 / cfg.Pmax, 0, 1);
      if (warm > 0.01) add(parts, 'rect', { class: 'warm', x: xr - 9.5, y: ys - 28.5, width: 19, height: 57, 'fill-opacity': r1(0.25 + 0.75 * warm) });
      add(labels, 'text', { class: 't', x: xr + 4, y: yt2 - 14, 'text-anchor': 'end' }, 'heater');
      meter(front, 422, yt2, 'A');
      add(parts, 'path', { class: 'wire', d: 'M' + vX + ' ' + yt2 + 'V' + (ys - 16) + 'M' + vX + ' ' + (ys + 16) + 'V' + yb2 });
      add(front, 'circle', { class: 'node', cx: vX, cy: yt2, r: 3.6 }); add(front, 'circle', { class: 'node', cx: vX, cy: yb2, r: 3.6 });
      meter(front, vX, ys, 'V');
      // V1 across the primary leads.
      var v1x = 160;
      add(parts, 'path', { class: 'wire', d: 'M' + v1x + ' ' + yT + 'V' + (ys - 16) + 'M' + v1x + ' ' + (ys + 16) + 'V' + yB });
      add(front, 'circle', { class: 'node', cx: v1x, cy: yT, r: 3.6 }); add(front, 'circle', { class: 'node', cx: v1x, cy: yB, r: 3.6 });
      meter(front, v1x, ys, 'V');
    } else {
      add(parts, 'path', { class: 'wire', d: 'M' + sw.top[0] + ' ' + yt2 + 'H' + vX + 'V' + (ys - 16) + 'M' + vX + ' ' + (ys + 16) + 'V' + yb2 + 'H' + sw.bot[0] });
      meter(front, vX, ys, 'V');
    }
    // Readings.
    var shown = s.meters !== false;
    if (view === 'ratio') {
      if (shown) {
        if (ask === 'I1') askTag(labels, ya, yT - 34, 92, '?'); else display(labels, ya, yT - 34, 92, si(o.I1, 'A'));
        if (ask === 'V1') askTag(labels, v1x, yB + 34, 92, '?'); else display(labels, v1x, yB + 34, 92, si(cfg.V1, 'V'));
        if (ask === 'I2') askTag(labels, 422, yT - 34, 92, '?'); else display(labels, 422, yT - 34, 92, si(o.I2, 'A'));
        if (ask === 'V2') askTag(labels, vX, yB + 34, 92, '?'); else display(labels, vX, yB + 34, 92, si(cfg.V2, 'V'));
      }
      add(labels, 'text', { class: 't', x: xs, y: yB + 40, 'text-anchor': 'middle' }, 'supply');
    } else {
      if (ask === 'I1') askTag(labels, ya, yT - 34, 92, '?');
      else display(labels, ya, yT - 34, 92, dc ? amps(o.Iid) : '0 A', warnDC);
      if (ask === 'V2') askTag(labels, vX + 66, ys, 92, '?'); else display(labels, vX + 66, ys, 92, si(o.E2, 'V'));
      add(labels, 'text', { class: 'tb', x: xs + 6, y: yB + 30, 'text-anchor': 'middle' }, si(cfg.V, 'V') + (dc ? ' DC' : ' AC'));
      add(labels, 'text', { class: 'tm', x: xs + 6, y: yB + 50, 'text-anchor': 'middle' }, dc ? 'steady' : K.fmt(+p.f) + ' Hz');
      add(labels, 'text', { class: 'tm', x: (c.X0 + c.X0 + c.W) / 2, y: c.Y1 + 22, 'text-anchor': 'middle' }, num0(cfg.N1) + ' turns');
      add(labels, 'text', { class: 'tm', x: (c.X1 - c.W + c.X1) / 2, y: c.Y1 + 22, 'text-anchor': 'middle' }, num0(cfg.N2) + ' turns');
      if (!dc) add(labels, 'text', { class: 'tm', x: ya + 8, y: yT + 32, 'text-anchor': 'middle' }, 'ideal, no load');
    }
    if (warnDC && view === 'ideal') add(labels, 'text', { class: 'tw', x: (c.X0 + c.X1) / 2, y: c.Y1 - c.W - 14, 'text-anchor': 'middle' }, 'overheats');
    // In the window: the volts per turn, or the turns ratio.
    var wx = (c.X0 + c.X1) / 2, wy = (c.Y0 + c.Y1) / 2;
    if (s.turn && !dc && view === 'ideal') {
      add(labels, 'text', { class: 'tm', x: wx, y: wy - 8, 'text-anchor': 'middle' }, 'each turn');
      if (ask === 'turn') askTag(labels, wx, wy + 16, 60, '?', 28);
      else add(labels, 'text', { class: 'tb', x: wx, y: wy + 16, 'text-anchor': 'middle' }, two(o.vt) + ' V');
    } else if (view === 'ratio' && s.ratio !== false) {
      add(labels, 'text', { class: 'tm', x: wx, y: wy - 8, 'text-anchor': 'middle' }, 'turns ratio');
      if (ask === 'ratio') askTag(labels, wx, wy + 16, 60, '?', 28);
      else add(labels, 'text', { class: 'tb', x: wx, y: wy + 16, 'text-anchor': 'middle' }, K.fmt(o.a, { decimals: 2 }) + ' : 1');
    }
    var bottom = view === 'ratio' ? yB + (shown ? 52 : 50) : yB + 56;
    // i2: the flux trace under the core.
    if (view === 'ideal' && s.trace !== false) bottom = drawTrace(labels, p, o, ask, bottom + 6, dc);
    // i3: the power bars and the reflected load.
    if (view === 'ratio' && s.power) {
      var by = bottom + 18;
      [['power in', 20, o.P1], ['power out', 300, o.P2]].forEach(function (b) {
        add(labels, 'text', { class: 'ta', x: b[1], y: by }, b[0]);
        if (ask === 'P') askTag(labels, b[1] + 216, by - 6, 48, '?', 24);
        else add(labels, 'text', { class: 'tb', x: b[1] + 240, y: by, 'text-anchor': 'end' }, si(b[2], 'VA'));
        add(labels, 'rect', { class: 'hbox', x: b[1], y: by + 8, width: 240, height: 20, rx: 4 });
        var wv = 240 * K.clamp(b[2] / cfg.Pmax, 0, 1);
        if (wv > 1 && ask !== 'P') add(labels, 'rect', { class: 'hfill', x: b[1] + 1, y: by + 9, width: r1(wv - 2), height: 18, rx: 3 });
      });
      bottom = by + 36;
    }
    if (view === 'ratio' && s.reflect) {
      var ry = bottom + 16, rh = 64;
      add(back, 'rect', { class: 'panel', x: 10, y: ry, width: 540, height: rh, rx: 8 });
      // A little circuit: the supply and the one resistor it seems to feed.
      var cy0 = ry + rh / 2, sx = 44;
      add(parts, 'path', { class: 'wire', d: 'M' + sx + ' ' + (cy0 - 14) + 'V' + (ry + 12) + 'H' + 120 + 'V' + (cy0 - 16) + 'M' + 120 + ' ' + (cy0 + 16) + 'V' + (ry + rh - 12) + 'H' + sx + 'V' + (cy0 + 14) });
      add(front, 'circle', { class: 'src', cx: sx, cy: cy0, r: 14 });
      add(front, 'path', { class: 'sine', d: 'M' + (sx - 8) + ' ' + cy0 + 'c2.4 -9 5.6 -9 8 0s5.6 9 8 0' });
      add(front, 'rect', { class: 'res', x: 111, y: cy0 - 16, width: 18, height: 32 });
      add(labels, 'text', { class: 'ta', x: 146, y: cy0 - 8 }, 'what the supply sees');
      if (ask === 'Z1') askTag(labels, 180, cy0 + 16, 60, '?', 26);
      else add(labels, 'text', { class: 'tb', x: 146, y: cy0 + 18 }, K.fmt(+p.R, { decimals: +p.R % 1 ? 1 : 0 }) + ' Ω × ' + K.fmt(o.a2, { decimals: 2 }) + ' = ' + si(o.Z1, 'Ω'));
      bottom = ry + rh + 4;
    }
    var words = view === 'ratio'
      ? 'A step-down transformer, ' + si(cfg.V1, 'V') + ' to ' + si(cfg.V2, 'V') + ', its windings drawn in the turns ratio, feeding a heater. Meters read the volts and amps on each side.'
      : 'An iron core with a ' + num0(cfg.N1) + '-turn primary fed from ' + si(cfg.V, 'V') + (dc ? ' DC' : ' AC') + ' and a ' + num0(cfg.N2) + '-turn secondary with a voltmeter across it. ' +
        (dc ? 'The flux is steady, so the secondary reads nothing.' : 'The flux rises, falls and reverses.');
    return { bottom: bottom, words: words };
  }

  function drawTrace(g, p, o, ask, top, dc) {
    var X0 = 66, X1 = 540, Y0 = top + 26, H = 104, Y1 = Y0 + H, mid = (Y0 + Y1) / 2, A = 34;
    var refPhi = cfg.V / (K444 * 50 * cfg.N1);   // the 50 Hz peak sets the scale, so 60 Hz shows smaller
    add(g, 'text', { class: 'ta', x: X0, y: top + 12 }, dc ? 'flux in the core: steady' : 'flux in the core, against time');
    add(g, 'line', { class: 'axis', x1: X0, y1: Y0, x2: X0, y2: Y1 });
    add(g, 'line', { class: 'axis', x1: X0, y1: mid, x2: X1, y2: mid });
    if (dc) {
      var yl = mid - A - 8;
      add(g, 'path', { class: 'curve', d: 'M' + X0 + ' ' + mid + 'L' + (X0 + 18) + ' ' + yl + 'H' + X1 });
      add(g, 'text', { class: 't', x: (X0 + X1) / 2, y: yl + 26, 'text-anchor': 'middle' }, 'no change, so no EMF');
      add(g, 'text', { class: 'tm', x: X0 + 2, y: Y1 + 20 }, 'time');
      return Y1 + 26;
    }
    var f = +p.f, cyc = 2 * f / 50, amp = A * o.phimax / refPhi, pts = [];
    for (var k = 0; k <= 160; k++) { var u = k / 160; pts.push(r1(X0 + u * (X1 - X0)) + ' ' + r1(mid - amp * Math.sin(2 * Math.PI * cyc * u))); }
    add(g, 'path', { class: 'curve', d: 'M' + pts.join('L') });
    var xp = X0 + (X1 - X0) * (1 / 4) / cyc, yp = mid - amp;
    add(g, 'line', { class: 'guide', x1: X0, y1: r1(yp), x2: r1(xp - 4), y2: r1(yp) });
    if (ask === 'phimax') askTag(g, xp + 70, yp - 4, 60, '?', 28);
    else add(g, 'text', { class: 'tn', x: r1(xp + 12), y: r1(yp - 2) }, 'Φmax ' + si(o.phimax, 'Wb'));
    // The pen: where the flux is now (the core above shows the same moment).
    var xn = X0 + (tAC % cyc + cyc) % cyc / cyc * (X1 - X0);
    add(g, 'circle', { class: 'pen', cx: r1(xn), cy: r1(mid - amp * Math.sin(2 * Math.PI * tAC)), r: 5.5 });
    add(g, 'text', { class: 'tm', x: X0 + 2, y: Y1 + 20 }, 'time: ' + K.fmt(1000 * cyc / f, { decimals: 0 }) + ' ms shown, slowed down');
    return Y1 + 26;
  }
  function num0(v) { return K.fmt(v); }
  function plainN(v) { return String(+(+v).toPrecision(4)); }   // 0.3, 8, 1000: as the lesson writes them

  // ---- the redraw ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), view = viewOf(s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {});
    var r = view === 'magnetic' ? drawMagnetic(g, s, p, o, ask) : drawTwo(g, s, p, o, ask, view);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(r.bottom + 6));
    svg.setAttribute('aria-label', r.words);
  }

  // ---- what the card shows around the canvas ----
  var DEF = { magnetic: ['gap'], ideal: ['supply'], ratio: ['R'] };
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), view = viewOf(s), want = s.controls || DEF[view];
    var on = function (id, v) { return want.indexOf(id) >= 0 && view === v && ask !== id; };
    vis(cI, on('I', 'magnetic')); vis(cGap, on('gap', 'magnetic'));
    vis(cSupply, on('supply', 'ideal')); vis(cF, on('f', 'ideal'));
    vis(cR, on('R', 'ratio'));
    var any = [cI, cGap, cSupply, cF, cR].some(function (c) { return c.el.style.display !== 'none'; });
    card.controls.style.display = any ? '' : 'none';
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      I: deep({ min: 0, max: 3, step: 0.1, value: 0.6 }, lesson.I),
      gap: deep({ min: 0, max: 2, step: 0.5, value: 0 }, lesson.gap),
      R: deep({ min: 2.5, max: 50, step: 0.5, value: 5 }, lesson.R),
      N: lesson.N || 500, l: lesson.l || 0.3, A: lesson.A || 0.0008, mur: lesson.mur || 1000,
      V: lesson.V || 230, f: lesson.f || 50, N1: lesson.N1 || 500, N2: lesson.N2 || 100, R1: lesson.R1 || 2,
      V1: lesson.V1 || 440, V2: lesson.V2 || 115,
    };
    cfg.phiRef = magnetic({ I: cfg.I.value, gap: 0 }).phi || 1e-3;     // the opening flux draws five lines
    cfg.Pmax = cfg.V2 * cfg.V2 / cfg.R.min;                             // the power bars' full scale: the slider's least R

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 400', width: '100%', role: 'img', 'aria-label': 'An iron transformer core' });
    card.fig.appendChild(svg);
    cGap = K.control({ id: 'gap', label: 'Air gap', min: cfg.gap.min, max: cfg.gap.max, step: cfg.gap.step, value: cfg.gap.value, unit: 'mm', snap: [1], into: card.controls });
    cI = K.control({ id: 'I', label: 'Coil current I', min: cfg.I.min, max: cfg.I.max, step: cfg.I.step, value: cfg.I.value, unit: 'A', snap: [0.6, 2.6], into: card.controls });
    cSupply = K.choice({ id: 'supply', label: 'Supply', options: [{ value: 'ac', label: 'AC' }, { value: 'dc', label: 'DC' }], value: 'ac', into: card.controls });
    cF = K.choice({ id: 'f', label: 'Frequency', options: [{ value: '50', label: '50 Hz' }, { value: '60', label: '60 Hz' }], value: String(cfg.f), into: card.controls });
    cR = K.control({ id: 'R', label: 'Heater resistance', min: cfg.R.min, max: cfg.R.max, step: cfg.R.step, value: cfg.R.value, unit: 'Ω', snap: [5, 10], into: card.controls });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });
    anim = K.anim({
      button: false, autoplay: true,
      step: function (dt) {
        if (!last) return;
        var s = S(), view = viewOf(s);
        var acOn = view === 'ratio' || (view === 'ideal' && last.p.supply !== 'dc');
        if (!acOn || card.asking()) return;
        tAC += dt / CYCLE * (+last.p.f || 50) / 50;   // 60 Hz turns a fifth faster than 50 Hz
        draw();
      },
    });

    // Known answers, worked by hand.
    var base = { I: 0.6, gap: 0, supply: 'ac', f: '50', R: 5 };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    K.check('500 turns × 0.6 A = 300 At; the core\'s S = 0.3 ÷ (1.0 × 10⁻⁶) = 300,000 At/Wb; Φ = 300 ÷ 300,000 = 1 mWb', function () {
      var o = at2(); return K.near(o.mmf, 300, 1e-9) && K.near(o.Si, 300000, 1e-3) && K.near(o.phi, 0.001, 1e-12);
    });
    K.check('A 1 mm gap adds 1,000,000 At/Wb, so S = 1,300,000 At/Wb and Φ = 300 ÷ 1,300,000 ≈ 0.23 mWb; 2 mm gives about 0.13 mWb', function () {
      var o = at2({ gap: 1 }), o2 = at2({ gap: 2 });
      return K.near(o.Sg, 1e6, 1e-3) && K.near(o.S, 1.3e6, 1e-3) && two(o.phi * 1000) === '0.23' && two(o2.phi * 1000) === '0.13' && o.phi < at2().phi / 4;
    });
    K.check('With the 1 mm gap, 2.6 A on 500 turns (1300 At) puts the 1 mWb back', function () { return K.near(at2({ gap: 1, I: 2.6 }).phi, 0.001, 1e-9); });
    K.check('230 V, 50 Hz on 500 turns: Φmax = 230 ÷ (4.44 × 50 × 500) ≈ 2.07 mWb; 0.46 V a turn, so 100 turns give 46 V; on DC 0 V and 230 ÷ 2 = 115 A', function () {
      var o = at2(), d = at2({ supply: 'dc' });
      return K.near(o.phimax, 230 / 111000, 1e-12) && K.near(o.vt, 0.46, 1e-12) && K.near(o.E2, 46, 1e-9) && d.E2 === 0 && K.near(d.Iid, 115, 1e-9);
    });
    K.check('440 V to 115 V: ratio 3.83; a 5 Ω heater draws 23 A, the supply about 6.0 A, the same VA both sides, and the supply sees 5 × 14.64 = 73.2 Ω', function () {
      var o = at2();
      return K.near(o.a, 440 / 115, 1e-12) && K.near(o.I2, 23, 1e-9) && Math.abs(o.I1 - 6.0) < 0.02 && K.near(o.P1, o.P2, 1e-9) && Math.abs(o.Z1 - 73.2) < 0.05 && Math.abs(at2({ R: 10 }).Z1 - 146.4) < 0.1;
    });
    K.check('The reflect panel checks by hand: for every heater on the slider, R × 14.64 gives the ohms it prints', function () {
      for (var R = 2.5; R <= 50; R += 0.5) { var o = at2({ R: R }); if (o.a2 !== 14.64 || si(o.Z1, 'Ω') !== si(R * 14.64, 'Ω')) return false; }
      return true;
    });
  }

  function show(state) {
    state = state || {};
    if (!cI) return;
    if (state.I != null) cI.set(state.I, true);
    if (state.gap != null) cGap.set(state.gap, true);
    cSupply.set(state.supply === 'dc' ? 'dc' : 'ac', true);
    if (state.f != null) cF.set(String(state.f), true);
    if (state.R != null) cR.set(state.R, true);
    tAC = 0.25;
  }

  return { mount: mount, show: show };
})();
