/* ===== The conductor: Module 8's canvas for lesson i2 (Electrical materials and cables) =====
   A conductor drawn as a bar, its length in step with the run's length and its thickness with its
   cross-section, and its round cut end beside it (the cut end grows as the area widens). Beside them, a graph.
   Three views:
   'area'  the graph is the run's resistance against its cross-section, R = ρ × L ÷ A (ρ said "rho", the
           resistivity): a solid curve for copper (0.0172 Ω·mm²/m), a dashed one for aluminium (0.0282, 1.64 times
           copper's). Each curve halves when the area doubles. A dot marks the bar's material and area.
   'temp'  the bar is the copper run warmed; heat rises off it. The graph is its resistance against its
           temperature, a straight line, R2 = R1 × (1 + α × Δt), α = 0.0039 per °C for copper: R1 marked at 20 °C,
           and Δt drawn as the stretch from 20 °C to the dot. Always copper (α is copper's).
   'skin'  the cut end becomes a large solid copper conductor (400 mm², 2 × √(400 ÷ π) = 22.6 mm across), shaded
           by how much current flows through each part, with that current per mm² (the current density) against the
           distance from the centre graphed beside it, its upright labelled "current per mm²". The copper's outline is
           drawn 2 wide just outside the disc, so it never covers the current. DC: even. 60 Hz: a little denser towards the surface, a dashed ring at the
           skin depth, 8.5 mm in from the surface (worked from the round-wire rule, |J0(kr)| ÷ |J0(kR)|). 1 MHz: a
           thin rim, 0.066 mm deep, drawn 8 units deep, thicker than scale (and said so). There is no 50 Hz setting: no 50 Hz
           figure is sourced.
   The resistance and the weight live in the card's readouts; the canvas never prints them.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a kit slider's range is fixed when made):
     A: {min, max, step, value}   the cross-section slider in mm² (default 1.5 to 10 in 0.1 steps, opening on 2.5;
                                  it snaps to 2.5 and to 4.1, aluminium's match for 2.5 mm² of copper)
     L: {min, max, step, value}   the length slider in m (default 10 to 100 in 10 m steps, opening on 50)
     T: {min, max, step, value}   the temperature slider in °C (default 20 to 90 in 5 °C steps, opening on 20)
     Aref                         the copper run the weight is compared with, in mm² (default 2.5)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'area' (default) | 'temp' | 'skin' (above)
     mat        'copper' | 'aluminium': the bar's material on entering the step (left out: kept; 'temp' is copper)
     A, L       the area in mm² and the length in m on entering the step (left out: kept as they were)
     T          the temperature in °C on entering the step (left out: 20 °C on 'area' steps, kept on 'temp' steps)
     freq       'dc' | '60' | '1M': the skin view's frequency on entering the step (left out: kept; it opens on DC)
     controls   what Dan may use: any of 'mat', 'A', 'L', 'T', 'freq'. Defaults by view: area ['mat', 'A'],
                temp ['T'], skin ['freq']. Two sliders at most (A and L can share a step with no material choice).
                A slider the open question asks about hides until it is answered.
                A given that is not a shown slider is written on the canvas ("copper, 50 m"; "2.5 mm²" by the cut end).
     match      true (area view): a dashed level line at the resistance of the 2.5 mm² copper run of this length,
                labelled "2.5 mm² copper", so the aluminium curve can be read where it meets it
     rule       true: the rule written on the canvas in one line: area "R = ρ × L ÷ A"; temp
                "R2 = R1 × (1 + α × Δt)" and "α = 0.0039 per °C". Never a triangle.
     readouts   the card's readouts: any of 'R' (resistance, Ω, 3 decimals) and 'W' (weight against the Aref copper
                run, labelled "Weight (2.5 mm² copper run = 1)": area ÷ 2.5 mm², times 0.30 for aluminium, 2 decimals). Default ['R'] on area and temp, none on skin.
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                'R'     (the readout; the graph's curves or line and its dot hide)
                'A'     (the area: its slider hides, the dot and the match line hide, the cut end's given shows "?")
                'W'     (the weight readout)
                'mat'   (the key's two names: which curve is which)
                'depth' (the skin depth's label and its ring)
                'shade' (the skin view's shading and its graph's curve: where the current flows)
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var RHO = { copper: 0.0172, aluminium: 0.0282 };   // Ω·mm²/m (qcables: "a factor of 1.64")
  var ALPHA = 0.0039;                                 // per °C, pure copper (IEEE: about 3900 ppm/°C)
  var WAL = 0.30;                                     // aluminium's weight as a share of copper's, size for size (Springer review)
  var DEPTH = { '60': 8.5, '1M': 0.066 };             // mm, copper's skin depth at 60 Hz and 1 MHz (IEEE)
  var BIG = 400;                                      // mm², the large conductor drawn for skin effect (an example size)
  var RIM = 8;                                        // drawing units: the 1 MHz rim's depth as drawn (thicker than scale)
  var GX0 = 300, GX1 = 540, GY0 = 40, GY1 = 206;      // the graph's box
  var BY = 78, BX = 16;                               // the bar's centre line and left end
  var CX = 70, CY = 174;                              // the cut end's centre
  var SKX = 122, SKY = 136, SKR = 104;                // the skin view's conductor: centre and radius

  var cfg, card, svg, cMat, cA, cL, cT, cF;
  var RO = {};
  var last = null;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function niceUp(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * e; }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function three(v) { return K.fmt(v, { decimals: 3 }); }

  // ---- the model ----
  function solve(p) {
    var mat = p.mat === 'aluminium' ? 'aluminium' : 'copper', A = +p.A, L = +p.L, T = +p.T;
    var R20 = RHO[mat] * L / A;
    var R = mat === 'copper' ? R20 * (1 + ALPHA * (T - 20)) : R20;   // α is copper's; the temperature view is copper only
    return { R: R, R20: R20, W: A / cfg.Aref * (mat === 'aluminium' ? WAL : 1) };
  }
  // The skin view: current density at r (mm from the centre) over its value at the surface, R mm.
  // Round-wire rule: |J0(kr)| ÷ |J0(kR)|, k = (1 − j) ÷ δ; J0 by its series, Σ (j q)^m ÷ (m!)², q = r² ÷ 2δ².
  function j0abs(x, d) {
    var q = x * x / (2 * d * d), re = 0, im = 0, term = 1;   // term = q^m ÷ (m!)²
    for (var m = 0; m < 80; m++) {
      if (m > 0) term *= q / (m * m);
      var c = m % 4;   // j^m: 1, j, −1, −j
      if (c === 0) re += term; else if (c === 1) im += term; else if (c === 2) re -= term; else im -= term;
      if (term < 1e-15 && m > 4) break;
    }
    return Math.hypot(re, im);
  }
  function bigR() { return Math.sqrt(BIG / Math.PI); }   // the big conductor's radius in mm (11.3)
  function density(f, r) {   // r in mm from the centre, 0 to bigR(); 1 at the surface
    var R = bigR();
    if (f === 'dc') return 1;
    if (f === '60') return j0abs(r, DEPTH['60']) / j0abs(R, DEPTH['60']);
    var dDraw = RIM / SKR * R;   // 1 MHz: the rim as drawn, an exponential fall from the surface
    return Math.exp(-(R - r) / dDraw);
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'temp' || s.view === 'skin' ? s.view : 'area'; }
  function want(s) { var v = viewOf(s); return s.controls || (v === 'temp' ? ['T'] : v === 'skin' ? ['freq'] : ['mat', 'A']); }
  function shown(s, id) { var a = askOf(); return want(s).indexOf(id) >= 0 && !(a === 'A' && id === 'A'); }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, anchor) {
    var x0 = anchor === 'start' ? x : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 14), width: w, height: 28, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x0 + w / 2), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function poly(pts) { return 'M' + pts.map(function (q) { return r1(q[0]) + ' ' + r1(q[1]); }).join('L'); }
  function graphBox(g, xticks, sx, yticks, sy, xlab, ylab, yfmt) {
    add(g, 'line', { class: 'axis', x1: GX0, y1: GY1, x2: GX1, y2: GY1 });
    add(g, 'line', { class: 'axis', x1: GX0, y1: GY0, x2: GX0, y2: GY1 });
    xticks.forEach(function (v) {
      add(g, 'line', { class: 'tick', x1: r1(sx(v)), y1: GY1, x2: r1(sx(v)), y2: GY1 + 5 });
      add(g, 'text', { class: 'tm', x: r1(sx(v)), y: GY1 + 22, 'text-anchor': 'middle' }, num(v));
    });
    yticks.forEach(function (v) {
      add(g, 'line', { class: 'tick', x1: GX0 - 5, y1: r1(sy(v)), x2: GX0, y2: r1(sy(v)) });
      add(g, 'text', { class: 'tm', x: GX0 - 9, y: r1(sy(v) + 5), 'text-anchor': 'end' }, yfmt ? yfmt(v) : num(v));
    });
    add(g, 'text', { class: 'ta', x: (GX0 + GX1) / 2, y: GY1 + 46, 'text-anchor': 'middle' }, xlab);
    add(g, 'text', { class: 'ta', x: GX0, y: GY0 - 14 }, ylab);
  }

  // ---- the bar, and its cut end ----
  function bar(g, labels, s, p, ask, view) {
    var mat = p.mat === 'aluminium' ? 'aluminium' : 'copper', d = 44 * Math.sqrt(+p.A / cfg.A.max);
    var len = 214 * +p.L / cfg.L.max, x1 = BX + len, cls = mat === 'copper' ? 'cu' : 'al';
    add(g, 'rect', { class: cls, x: BX, y: r1(BY - d / 2), width: r1(len), height: r1(d) });
    add(g, 'ellipse', { class: cls + ' cap', cx: r1(x1), cy: BY, rx: r1(d / 5), ry: r1(d / 2) });
    if (view === 'temp') {   // heat rising off the warm run, stronger the hotter it is
      var a = K.clamp((+p.T - 20) / 70, 0, 1);
      if (a > 0.01) [0.2, 0.4, 0.6, 0.8].forEach(function (f) {
        var x = BX + len * f, y = BY - d / 2 - 5;
        add(g, 'path', { class: 'heatw', d: 'M' + r1(x) + ' ' + r1(y) + 'c6 -5 -6 -9 0 -14s-6 -9 0 -14', 'stroke-opacity': r1((0.25 + 0.75 * a) * 100) / 100 });
      });
    }
    // Its name, and the givens that are not on a shown slider.
    var given = [mat];
    if (view === 'temp' && !shown(s, 'A')) given.push(num(p.A) + ' mm²');
    if (!shown(s, 'L')) given.push(num(p.L) + ' m');
    add(labels, 'text', { class: 'tb', x: BX, y: 24 }, given.join(', '));
    if (view !== 'area') return;
    var r = 46 * Math.sqrt(+p.A / cfg.A.max);
    add(g, 'circle', { class: cls, cx: CX, cy: CY, r: r1(r) });
    add(labels, 'text', { class: 't', x: 128, y: CY - 4 }, 'cut end');
    if (ask === 'A') askTag(labels, 128, CY + 18, 64, '?', 'start');
    else if (!shown(s, 'A')) add(labels, 'text', { class: 'tb', x: 128, y: CY + 20 }, num(p.A) + ' mm²');
  }

  // ---- the area view's graph: R against A, copper and aluminium ----
  function areaGraph(g, labels, s, p, o, ask) {
    var Lmax = shown(s, 'L') ? cfg.L.max : +p.L, Rmax = niceUp(RHO.aluminium * Lmax / cfg.A.min);
    var xmax = cfg.A.max, sx = function (a) { return GX0 + a / xmax * (GX1 - GX0); }, sy = function (R) { return GY1 - R / Rmax * (GY1 - GY0); };
    graphBox(g, [0, xmax / 4, xmax / 2, 3 * xmax / 4, xmax], sx, [0, Rmax / 2, Rmax], sy, 'cross-section A, mm²', 'R in Ω');
    var hideCurves = ask === 'R';
    ['aluminium', 'copper'].forEach(function (m) {
      if (hideCurves) return;
      var pts = [];
      for (var k = 0; k <= 80; k++) { var a = cfg.A.min + (xmax - cfg.A.min) * k / 80; pts.push([sx(a), sy(RHO[m] * +p.L / a)]); }
      add(g, 'path', { class: m === 'copper' ? 'ccu' : 'cal', d: poly(pts) });
    });
    // The key, in the empty top-right corner.
    [['copper', 'ccu', 62], ['aluminium', 'cal', 86]].forEach(function (k, i) {
      add(labels, 'line', { class: k[1], x1: 424, y1: k[2] - 5, x2: 448, y2: k[2] - 5 });
      if (ask === 'mat') askTag(labels, 454, k[2] - 5, 40, i ? 'B' : 'A', 'start');
      else add(labels, 'text', { class: 't', x: 454, y: k[2] }, k[0]);
    });
    // The level of the 2.5 mm² copper run, to read aluminium's match off.
    if (s.match && ask !== 'A' && !hideCurves) {
      var ym = sy(RHO.copper * +p.L / cfg.Aref);
      add(g, 'line', { class: 'match', x1: GX0, y1: r1(ym), x2: GX1, y2: r1(ym) });
      add(labels, 'text', { class: 'tm', x: GX1, y: r1(ym - 8), 'text-anchor': 'end' }, num(cfg.Aref) + ' mm² copper');
    }
    if (ask === 'R') { askTag(labels, (GX0 + GX1) / 2, (GY0 + GY1) / 2, 56, '?'); return; }
    if (ask === 'A') return;
    var mat = p.mat === 'aluminium' ? 'aluminium' : 'copper', px = sx(+p.A), py = sy(o.R20);
    if (py >= GY0) {
      add(g, 'line', { class: 'guide', x1: r1(px), y1: r1(py), x2: r1(px), y2: GY1 });
      add(g, 'line', { class: 'guide', x1: r1(px), y1: r1(py), x2: GX0, y2: r1(py) });
      add(g, 'circle', { class: mat === 'copper' ? 'dcu' : 'dal', cx: r1(px), cy: r1(py), r: 6.5 });
    }
  }

  // ---- the temperature view's graph: R against T, a straight line ----
  function tempGraph(g, labels, s, p, o, ask) {
    var t0 = cfg.T.min, t1 = cfg.T.max, R20 = o.R20, line = function (T) { return R20 * (1 + ALPHA * (T - 20)); };
    var Rmax = niceUp(line(t1)), sx = function (T) { return GX0 + (T - t0) / (t1 - t0) * (GX1 - GX0); }, sy = function (R) { return GY1 - R / Rmax * (GY1 - GY0); };
    var ticks = []; for (var T = Math.ceil(t0 / 10) * 10; T <= t1 + 1e-9; T += 10) ticks.push(T);
    graphBox(g, ticks, sx, [0, Rmax / 2, Rmax], sy, 'temperature, °C', 'R in Ω');
    var y20 = sy(line(20));
    add(g, 'circle', { class: 'dcu', cx: r1(sx(20)), cy: r1(y20), r: 4.5 });
    add(labels, 'text', { class: 'tl', x: r1(sx(20) + 8), y: r1(y20 - 12) }, 'R1');
    if (ask === 'R') { askTag(labels, (GX0 + GX1) / 2 + 30, (GY0 + GY1) / 2 + 20, 56, '?'); return; }
    add(g, 'path', { class: 'ccu', d: poly([[sx(t0), sy(line(t0))], [sx(t1), sy(line(t1))]]) });
    var px = sx(+p.T), py = sy(o.R);
    if (+p.T > 20) {
      add(g, 'line', { class: 'guide', x1: r1(px), y1: r1(py), x2: r1(px), y2: GY1 });
      // Δt: the stretch from 20 °C to here, along the bottom
      var yd = GY1 - 16, xa = sx(20), w = px - xa;
      add(g, 'line', { class: 'dim', x1: r1(xa), y1: yd, x2: r1(px), y2: yd });
      add(g, 'line', { class: 'dim', x1: r1(xa), y1: yd - 6, x2: r1(xa), y2: yd + 6 });
      add(g, 'line', { class: 'dim', x1: r1(px), y1: yd - 6, x2: r1(px), y2: yd + 6 });
      if (w > 44) add(labels, 'text', { class: 'tl', x: r1(xa + w / 2), y: yd - 8, 'text-anchor': 'middle' }, 'Δt');
    }
    add(g, 'line', { class: 'guide', x1: r1(px), y1: r1(py), x2: GX0, y2: r1(py) });
    add(g, 'circle', { class: 'dcu', cx: r1(px), cy: r1(py), r: 6.5 });
  }

  // ---- the skin view ----
  function skin(g, labels, s, p, ask) {
    var f = p.freq === '60' || p.freq === '1M' ? p.freq : 'dc', R = bigR(), k = SKR / R;   // drawing units per mm
    var hideShade = ask === 'shade', hideDepth = ask === 'depth';
    // The current density, as a radial gradient: denser shading where more current flows.
    var defs = add(g, 'defs', {}), grad = add(defs, 'radialGradient', { id: 'jgrad', cx: SKX, cy: SKY, r: SKR, gradientUnits: 'userSpaceOnUse' });
    var offs = []; for (var i = 0; i <= 40; i++) offs.push(i / 40);
    if (f === '1M') for (var j = 1; j < 30; j++) offs.push(1 - 3 * RIM / SKR * j / 30);
    offs.sort(function (a, b) { return a - b; }).forEach(function (u) {
      var J = hideShade ? 0.5 : density(f, u * R);
      add(grad, 'stop', { class: 'jstop', offset: u.toFixed(4), 'stop-opacity': (0.03 + 0.42 * J).toFixed(3) });
    });
    add(g, 'circle', { class: 'cubig', cx: SKX, cy: SKY, r: SKR });
    if (!hideShade) add(g, 'circle', { cx: SKX, cy: SKY, r: SKR, fill: 'url(#jgrad)' });
    add(g, 'circle', { class: 'cuedge', cx: SKX, cy: SKY, r: SKR + 1 });   // the copper's outline, 2 wide, just outside the disc, so it never covers the 1 MHz rim
    // The skin depth: a dashed ring that far in from the surface, and its span along a radius.
    var dmm = f === 'dc' ? null : DEPTH[f], dDraw = f === '1M' ? RIM : dmm * k;
    if (dmm && !hideDepth) {
      add(g, 'circle', { class: 'ring', cx: SKX, cy: SKY, r: r1(SKR - dDraw) });
      if (dDraw > 20) {
        var xa = SKX + SKR, xb = SKX + SKR - dDraw;
        add(g, 'line', { class: 'dimw', x1: r1(xa), y1: SKY, x2: r1(xb), y2: SKY });
        add(g, 'path', { class: 'dimh', d: 'M' + r1(xb) + ' ' + SKY + 'l9 -5v10z' });
        add(g, 'path', { class: 'dimh', d: 'M' + r1(xa) + ' ' + SKY + 'l-9 -5v10z' });
      }
    }
    var ly = SKY + SKR + 26;
    if (f === 'dc') add(labels, 'text', { class: 't', x: 16, y: ly }, 'DC: the current fills it evenly');
    else if (hideDepth) { add(labels, 'text', { class: 't', x: 16, y: ly }, 'skin depth'); askTag(labels, 106, ly - 6, 56, '?', 'start'); }
    else add(labels, 'text', { class: 't', x: 16, y: ly }, 'skin depth ' + num(dmm) + ' mm' + (f === '1M' ? ', drawn thicker' : ''));
    add(labels, 'text', { class: 'tm', x: 16, y: ly + 24 }, num(BIG) + ' mm² of solid copper, ' + num(2 * R) + ' mm across');

    // Beside it: the current density against the distance from the centre.
    var sx = function (r) { return GX0 + r / R * (GX1 - GX0); }, sy = function (J) { return GY1 - J / 1.15 * (GY1 - GY0); };
    graphBox(g, [0, 5, 10], sx, [], sy, 'from the centre, mm', 'current per mm²');
    add(g, 'line', { class: 'surf', x1: GX1, y1: GY0, x2: GX1, y2: GY1 });
    add(labels, 'text', { class: 'tm', x: GX1, y: GY0 - 14, 'text-anchor': 'end' }, 'surface');
    if (hideShade) { askTag(labels, (GX0 + GX1) / 2, (GY0 + GY1) / 2, 56, '?'); return; }
    var pts = []; for (var n = 0; n <= 200; n++) { var r = R * n / 200; pts.push([sx(r), sy(density(f, r))]); }
    add(g, 'path', { class: 'jline', d: poly(pts) });
    if (dmm && !hideDepth) add(g, 'line', { class: 'ringl', x1: r1(sx(R - dDraw / k)), y1: GY0, x2: r1(sx(R - dDraw / k)), y2: GY1 });
  }

  function draw() {
    if (!svg || !last) return;
    var s = S(), p = last.p, o = last.o, ask = askOf(), view = viewOf(s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {}), labels = add(svg, 'g', {});
    var H;
    if (view === 'skin') { skin(g, labels, s, p, ask); H = SKY + SKR + 62; }
    else {
      bar(g, labels, s, p, ask, view);
      if (view === 'area') areaGraph(g, labels, s, p, o, ask); else tempGraph(g, labels, s, p, o, ask);
      if (s.rule) {
        if (view === 'area') add(labels, 'text', { class: 'trule', x: BX, y: GY1 + 46 }, 'R = ρ × L ÷ A');
        else {
          add(labels, 'text', { class: 'trule', x: BX, y: 150 }, 'R2 = R1 × (1 + α × Δt)');
          add(labels, 'text', { class: 'tm', x: BX, y: 178 }, 'α = ' + num(ALPHA) + ' per °C, copper');
        }
      }
      H = GY1 + 58;
    }
    svg.setAttribute('viewBox', '0 0 560 ' + H);

    // What it says to a screen reader.
    var mat = p.mat === 'aluminium' ? 'aluminium' : 'copper', words;
    if (view === 'skin') {
      var f = p.freq === '60' ? '60 Hz' : p.freq === '1M' ? '1 MHz' : 'DC';
      words = 'A 400 mm² solid copper conductor cut across, carrying ' + f + '. ' + (ask === 'shade' ? 'Where the current flows is the question.' :
        f === 'DC' ? 'The current fills it evenly.' : f === '60 Hz' ? 'The current is a little denser towards the surface; a dashed ring marks the skin depth' + (ask === 'depth' ? ', its size the question.' : ', 8.5 mm in.') :
        'The current sits in a thin rim at the surface, drawn thicker than scale.') + ' Beside it, the current per mm² against the distance from the centre.';
    } else {
      words = 'A ' + mat + ' conductor ' + num(p.L) + ' m long, ' + (ask === 'A' ? 'its cross-section the question' : num(p.A) + ' mm² in cross-section') + ', with its cut end. ';
      words += view === 'area' ? 'Beside it, resistance against cross-section for copper, solid, and aluminium, dashed' + (ask === 'R' ? '; the curves are hidden until you answer.' : '; each curve halves when the area doubles.')
        : 'It is warmed to ' + num(p.T) + ' °C. Beside it, its resistance against temperature, a straight line' + (ask === 'R' ? ', hidden until you answer.' : '.');
    }
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), view = viewOf(s), w = want(s);
    vis(cMat, w.indexOf('mat') >= 0 && view === 'area' && ask !== 'mat');
    vis(cA, shown(s, 'A') && view !== 'skin');
    vis(cL, shown(s, 'L') && view !== 'skin');
    vis(cT, w.indexOf('T') >= 0 && view === 'temp');
    vis(cF, w.indexOf('freq') >= 0 && view === 'skin' && ask !== 'shade' && ask !== 'depth');
    card.controls.style.display = [cMat, cA, cL, cT, cF].some(function (c) { return c.el.style.display !== 'none'; }) ? '' : 'none';
    var asked = s.readouts || (view === 'skin' ? [] : ['R']), any = false;
    ['R', 'W'].forEach(function (id) { var on = asked.indexOf(id) >= 0 && view !== 'skin'; RO[id].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      A: deep({ min: 1.5, max: 10, step: 0.1, value: 2.5 }, lesson.A),
      L: deep({ min: 10, max: 100, step: 10, value: 50 }, lesson.L),
      T: deep({ min: 20, max: 90, step: 5, value: 20 }, lesson.T),
      Aref: lesson.Aref || 2.5,
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 264', width: '100%', role: 'img', 'aria-label': 'A conductor and its resistance' });
    card.fig.appendChild(svg);
    cMat = K.choice({ id: 'mat', label: 'Material', options: [{ value: 'copper', label: 'Copper' }, { value: 'aluminium', label: 'Aluminium' }], value: 'copper', into: card.controls });
    cA = K.control({ id: 'A', label: 'Cross-section A', min: cfg.A.min, max: cfg.A.max, step: cfg.A.step, value: cfg.A.value, unit: 'mm²', snap: [2.5, 4.1], into: card.controls });
    cL = K.control({ id: 'L', label: 'Length L', min: cfg.L.min, max: cfg.L.max, step: cfg.L.step, value: cfg.L.value, unit: 'm', into: card.controls });
    cT = K.control({ id: 'T', label: 'Temperature', min: cfg.T.min, max: cfg.T.max, step: cfg.T.step, value: cfg.T.value, unit: '°C', snap: [70, 90], into: card.controls });
    cF = K.choice({ id: 'freq', label: 'Frequency', options: [{ value: 'dc', label: 'DC' }, { value: '60', label: '60 Hz' }, { value: '1M', label: '1 MHz' }], value: 'dc', into: card.controls });
    RO.R = K.readout({ id: 'R', label: 'Resistance R', unit: 'Ω', decimals: 3, into: card.readouts });
    RO.W = K.readout({ id: 'W', label: 'Weight (' + num(cfg.Aref) + ' mm² copper run = 1)', decimals: 2, into: card.readouts });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand.
    var base = { mat: 'copper', A: 2.5, L: 50, T: 20, freq: 'dc' };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    K.check('The resistivity of copper is about 0.0172 Ω·mm²/m and aluminium\'s 0.0282, a factor of 1.64', function () {
      return RHO.copper === 0.0172 && RHO.aluminium === 0.0282 && K.fmt(RHO.aluminium / RHO.copper, { decimals: 2 }) === '1.64';
    }, { source: 'https://qcables.nl/en/knowledge/copper-or-aluminium' });
    K.check('R = ρ × L ÷ A: 50 m of 2.5 mm² copper is 0.0172 × 50 ÷ 2.5 = 0.344 Ω; 100 m is 0.688 Ω; in aluminium 0.564 Ω; twice the area halves it', function () {
      return three(at2().R) === '0.344' && three(at2({ L: 100 }).R) === '0.688' && three(at2({ mat: 'aluminium' }).R) === '0.564' && K.near(at2({ A: 5 }).R * 2, at2().R, 1e-12);
    });
    K.check('Aluminium matches the copper run at 2.5 × 1.64 = 4.1 mm² (0.344 Ω again) and weighs 4.1 ÷ 2.5 × 0.30 = 0.49 of it, about half', function () {
      var a = at2({ mat: 'aluminium', A: 4.1 });
      return three(a.R) === '0.344' && K.fmt(a.W, { decimals: 2 }) === '0.49' && K.fmt(2.5 * 1.64, { decimals: 1 }) === '4.1' && at2().W === 1;
    });
    K.check('R2 = R1 × (1 + α × Δt): the 0.344 Ω run warmed from 20 °C reads 0.344 × 1.195 = 0.411 Ω at 70 °C and 0.438 Ω at 90 °C, on a straight line', function () {
      var a = at2({ T: 70 }).R, b = at2({ T: 90 }).R, mid = at2({ T: 55 }).R;
      return three(a) === '0.411' && three(b) === '0.438' && K.near(mid, (at2().R + b) / 2, 1e-12) && K.near(a / at2().R, 1.195, 1e-12);
    });
    K.check('For copper at 60 Hz the skin depth is approximately 8.5 mm, while at 1 MHz it drops to about 0.066 mm', function () {
      return DEPTH['60'] === 8.5 && DEPTH['1M'] === 0.066;
    }, { source: 'https://technav.ieee.org/topic/skin-effect' });
    K.check('The 400 mm² solid conductor is 2 × √(400 ÷ π) = 22.6 mm across; at 60 Hz its centre carries a little less current per mm² than its surface (0.8 to 0.9 of it), at DC the same, at 1 MHz almost none (under 1% of the surface\'s halfway in)', function () {
      var R = bigR(), c60 = density('60', 0), mono = K.linspace(0, R, 23).every(function (r, i, a) { return i === 0 || density('60', r) >= density('60', a[i - 1]) - 1e-12; });
      return num(2 * R) === '22.6' && c60 > 0.8 && c60 < 0.9 && K.near(density('60', R), 1, 1e-12) && density('dc', 0) === 1 && density('1M', R / 2) < 0.01 && mono;
    });
  }

  function show(state) {
    state = state || {};
    if (!cA) return;
    var view = viewOf(state);
    if (state.A != null) cA.set(state.A, true);
    if (state.L != null) cL.set(state.L, true);
    if (view === 'temp') cMat.set('copper', true);
    else if (state.mat) cMat.set(state.mat, true);
    if (state.T != null) cT.set(state.T, true);
    else if (view === 'area') cT.set(20, true);
    if (state.freq) cF.set(state.freq, true);
  }

  return { mount: mount, show: show };
})();
