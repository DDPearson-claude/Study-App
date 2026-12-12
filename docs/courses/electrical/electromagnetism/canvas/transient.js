/* ===== The transient: Module 3's canvas for lessons i6 and i7 (Electromagnetism and passive components) =====
   Three views. The plates: a capacitor filling with charge from a cell through a resistor, its plates gaining
   + and − charges and an electric field between them while a voltmeter across it climbs to the cell's voltage
   (Q = CV, energy ½CV²); a two-way switch charges it, discharges it through the resistor, or leaves it holding
   its charge (a warning says it is still charged). The combination: two or three capacitors in series or in
   parallel, each drawn with plates as big as its capacitance, and the one capacitor they act as. The curves: an
   RC or RL circuit switched to charge or discharge, its voltage and current drawn together against time with
   the time constant τ marked, 63.2% of the change at 1τ and about 99% at 5τ.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is
   made, so the ranges are set once per lesson here. Each is {min, max, step?, value}:
     V      the supply in V (default 1 to 24 V in 1 V steps, opening on 12 V)
     R      the resistance in Ω (default 10 Ω to 100 kΩ on a log slider that lands on 10, 22, 47, 100, 220, 470, ...
            opening on 10 kΩ)
     C      the capacitance in µF (default 1 to 1000 µF, log, landing on 1, 2.2, 4.7, 10, 22, 47, ..., opening on 100 µF)
     L      the inductance in H (default 0.5 to 10 H in 0.5 H steps, opening on 2 H)
     C1, C2, C3   the capacitors combined, in µF (default 10 to 470 µF in 10 µF steps, opening on 100, 220 and 100 µF)
   and plain numbers:
     tmax   {RC, RL}: the curve view's time axis in s for each circuit (default {RC: 5, RL: 1})

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'plates' (default) | 'combine' | 'curve'
     V, R, C, L, C1, C2, C3   set on entering the step (left out: kept as they were)
     controls   what Dan may use (two sliders at most): any of 'V', 'R', 'C', 'L', 'C1', 'C2', 'C3', 'sw' (the
                switch: charge, hold or discharge), 'circ' (RC or RL), 'arr' (series or parallel), 'n' (2 or 3).
                Defaults: plates ['V', 'C', 'sw'], combine ['C1', 'C2', 'arr'], curve ['R', 'C', 'sw'] (['R', 'L',
                'sw'] for RL). A slider the open question asks about is hidden until it is answered.
     sw         'charge' (default: from empty, it charges) | 'discharge' (from full, it discharges through R) |
                'hold' (full, the switch in neither place: it keeps its charge). The motion runs on entering the step
                (shown at its end at once while a question is open); Dan switching starts again from where it is.
     circ       curve view: 'RC' (default) | 'RL'
     arr        combine view: 'parallel' (default) | 'series'
     n          combine view: 2 (default) | 3
     triangle   plates view: 'QCV', the three-letter triangle (Q on top, C and V below); cover: the letter he wants
     size       plates view: true draws the plates wider and closer together as C rises (half-width 40 + 32 × √(C ÷ C.max),
                gap 74 down to 42), with a small 'plate area' span under them and a 'gap' span beside them. Default false:
                the plates keep one size and C shows only in the charge they hold.
     marks      curve view: false hides the 1τ and 5τ guide lines, their labels, dots and % labels (a graph shown before
                τ is taught). Default true. (An 'ask' of 'tau' or 'pct' needs the marks, so leave it on there.)
     rule       a rule in one line: 'q' (Q = C × V), 'energyC' (E = ½ × C × V²), 'energyL' (E = ½ × L × I²),
                'tauRC' (τ = R × C), 'tauRL' (τ = L ÷ R), 'parallel' (C = C1 + C2 + …), 'series' (two: product over
                sum; three: 1 ÷ C = 1 ÷ C1 + 1 ÷ C2 + 1 ÷ C3)
     readouts   the card's readouts on this step, any of 'Q' (the charge when full, CV), 'energy' (labelled "Energy when
                full": ½CV², or ½LI² for an RL circuit, at the steady state), 'tau' (the time constant), 'I0' (the starting current V ÷ R), 'Ct'
                (the combination's total). Default none. The capacitor's voltage lives on the plates view's voltmeter;
                the curves' values on the curve view's axes.
     ask        what the open question asks, shown as "?": 'V' (the voltmeter) | 'Q' | 'energy' | 'tau' (the τ and 5τ
                marks; the ? sits at the graph's top centre, or at mid-height for an RL charge, clear of its current) | 'I0' (the current's curve) | 'pct' (the 63.2% and 99% labels) | 'Ct' (the combination's
                plates and total) | 'C' | 'R' | 'L' | 'C1' | 'C2' (that slider hides)
   The 1τ and 5τ labels and the % labels sit on a background, so a curve passes behind them.
   The plates fill at a drawing pace (8τ, full to the eye, in about 4 s); the curve view's time axis is real time, drawn slowly.
   Fitting a laptop (about 650 px for the whole card): the picture with two sliders and the switch fills it, so on such a
   step show no readouts; with readouts, use one slider and the switch (or two sliders and no switch).
*/
const CANVAS = (function () {
  var PLAY = 4;   // seconds the motion takes to draw (drawing pace only)
  var cfg, card, svg, art, anim, last = null;
  var C = {}, RO = {};
  // The latest switching: what it does, where it started (vC for RC, i for RL), and its clock.
  var EV = { mode: 'charge', x0: 0, t: 0, lastSw: null, lastCirc: null };

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view || 'plates'; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  var PRE = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n']];
  function si(v, unit) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-15) return '0 ' + unit;
    var a = +Math.abs(v).toPrecision(3), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0] * 0.9995) { k = PRE[i]; break; }
    return (v < 0 ? '−' : '') + String(+(a / k[0]).toPrecision(3)) + ' ' + k[1] + unit;
  }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function niceUp(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * e; }

  // ---- the model ----
  function tauOf(p) { return p.circ === 'RL' ? +p.L / +p.R : +p.R * +p.C * 1e-6; }
  function totalC(p) {
    var cs = [+p.C1, +p.C2].concat(+p.n === 3 ? [+p.C3] : []);
    if (p.arr === 'series') return 1 / cs.reduce(function (a, c) { return a + 1 / c; }, 0);
    return cs.reduce(function (a, c) { return a + c; }, 0);
  }
  function solve(p) {
    var V = +p.V, R = +p.R, Cf = +p.C * 1e-6, I0 = V / R;
    return { tau: tauOf(p), I0: I0, Q: Cf * V, energy: p.circ === 'RL' ? 0.5 * +p.L * I0 * I0 : 0.5 * Cf * V * V, Ct: totalC(p) * 1e-6 };
  }
  // The state t seconds after the latest switching: {x (vC, or i for RL), v (the part's voltage), i (the current)}.
  function at(p, t) {
    var V = +p.V, R = +p.R, tau = tauOf(p), e = Math.exp(-t / tau), RL = p.circ === 'RL';
    if (!RL) {
      var vc = EV.mode === 'charge' ? V + (EV.x0 - V) * e : EV.mode === 'discharge' ? EV.x0 * e : EV.x0;
      var ic = EV.mode === 'charge' ? (V - vc) / R : EV.mode === 'discharge' ? -vc / R : 0;
      return { x: vc, v: vc, i: ic };
    }
    var I = V / R, il = EV.mode === 'charge' ? I + (EV.x0 - I) * e : EV.mode === 'discharge' ? EV.x0 * e : 0;
    return { x: il, v: EV.mode === 'charge' ? V - il * R : EV.mode === 'discharge' ? -il * R : 0, i: il };
  }
  // The full end of a step (what the curve heads for).
  function fullOf(p) { return p.circ === 'RL' ? +p.V / +p.R : +p.V; }

  // ---- drawing helpers ----
  function head(g, x, y, ang, size, cls) {
    var c = Math.cos(ang), sn = Math.sin(ang), L = size * 1.5, Wd = size * 0.85;
    add(g, 'path', { class: cls || 'ah', d: 'M' + r1(x + L * 0.5 * c) + ' ' + r1(y + L * 0.5 * sn) + 'L' + r1(x - L * 0.5 * c - Wd * sn) + ' ' + r1(y - L * 0.5 * sn + Wd * c) + 'L' + r1(x - L * 0.5 * c + Wd * sn) + ' ' + r1(y - L * 0.5 * sn - Wd * c) + 'Z' });
  }
  var PILL = { trule: 19 };
  function pill(g, x, y, text, cls, anchor) {
    var size = PILL[cls] || 16, w = String(text).length * size * 0.56 + 10, h = size + 10;
    var x0 = anchor === 'start' ? x - 5 : anchor === 'end' ? x - w + 5 : x - w / 2;
    add(g, 'rect', { class: 'pill', x: r1(x0), y: r1(y - h / 2 - size * 0.32), width: r1(w), height: h, rx: 6 });
    return add(g, 'text', { class: cls || 't', x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' }, text);
  }
  function askTag(g, x, y, w, text, h) {
    h = h || 36;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function display(g, x, y, w, text) {
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: y - 18, width: w, height: 36, rx: 6 });
    add(g, 'text', { class: 'rd', x: r1(x), y: y + 6, 'text-anchor': 'middle' }, text);
  }
  function polyline(pts) { return pts.map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }
  // The three-letter triangle (CLAUDE.md: three single values, so Q = CV has one).
  function drawTriangle(g, s, cx, ty) {
    var L3 = Array.from(String(s.triangle)).filter(function (ch) { return /\S/.test(ch); });
    if (L3.length !== 3) return;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = s.cover && L3.indexOf(s.cover) >= 0 ? s.cover : '';
    var w = 146, h = 126, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 14]; spots[lf] = [cx - w * 0.2, bot - 18]; spots[rt] = [cx + w * 0.2, bot - 18];
    [top, lf, rt].forEach(function (k) {
      var at2 = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at2[0] - 17), y: r1(at2[1] - 24), width: 34, height: 32, rx: 6 });
      else add(g, 'text', { class: 'tlet', x: r1(at2[0]), y: r1(at2[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    add(g, 'text', { class: 'ta', x: cx, y: ty - 18, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 36, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 60, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }
  var RULES = { q: 'Q = C × V', energyC: 'E = ½ × C × V²', energyL: 'E = ½ × L × I²', tauRC: 'τ = R × C', tauRL: 'τ = L ÷ R', parallel: 'C = C1 + C2', series: 'C = C1 × C2 ÷ (C1 + C2)' };
  function ruleText(key, p) {
    if (key === 'parallel' && +p.n === 3) return 'C = C1 + C2 + C3';
    if (key === 'series' && +p.n === 3) return '1 ÷ C = 1 ÷ C1 + 1 ÷ C2 + 1 ÷ C3';
    return RULES[key] || '';
  }
  // A two-way switch: its common terminal and two contacts, the blade to one of them or to neither (hold).
  function twoWay(g, lab, cx, cy, ax, ay, bx, by, mode) {
    add(g, 'circle', { class: 'term', cx: cx, cy: cy, r: 4 });
    add(g, 'circle', { class: 'term', cx: ax, cy: ay, r: 4 });
    add(g, 'circle', { class: 'term', cx: bx, cy: by, r: 4 });
    var tx = mode === 'charge' ? ax + 3 : mode === 'discharge' ? bx + 3 : (ax + bx) / 2 + 12, ty = mode === 'charge' ? ay + 3 : mode === 'discharge' ? by - 3 : (ay + by) / 2;
    add(g, 'line', { class: 'wire', x1: cx, y1: cy, x2: r1(tx), y2: r1(ty) });
  }
  function cellAt(g, lab, x, y, V, showV) {   // a cell upright: the long thin + plate above, the short thick − plate below
    add(g, 'line', { class: 'plate', x1: x - 16, y1: y - 6, x2: x + 16, y2: y - 6, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: x - 8, y1: y + 6, x2: x + 8, y2: y + 6, 'stroke-width': 6 });
    add(lab, 'text', { class: 'tb', x: x - 22, y: y - 2, 'text-anchor': 'end' }, '+');
    if (showV) add(lab, 'text', { class: 'tb', x: x + 22, y: y + 6 }, num(V) + ' V');
  }

  // ---- what a step shows ----
  function DEF(s) { var v = viewOf(s); return v === 'combine' ? ['C1', 'C2', 'arr'] : v === 'curve' ? ((s.circ === 'RL') ? ['R', 'L', 'sw'] : ['R', 'C', 'sw']) : ['V', 'C', 'sw']; }
  function wants(s) { return s.controls || DEF(s); }
  function shownCtl(id) { return wants(S()).indexOf(id) >= 0 && askOf() !== id; }
  function shownRO(id) { return (S().readouts || []).indexOf(id) >= 0; }

  // ================= the plates =================
  function drawPlates(g, s, p, o, ask) {
    var V = +p.V, tau = o.tau, now = at(p, EV.t * tau), vc = now.x, wires = add(g, 'g', {}), parts = add(g, 'g', {}), lab = add(g, 'g', {});
    var X = 40, Ty = 44, By = 296, Rx0 = 186, Rx1 = 236, CX = 270, P1 = 154, P2 = 216, half = 60, MX = 374;
    if (s.size) {   // plates wider and closer together as C rises: area and gap drawn, not just the charge
      var f = Math.sqrt(K.clamp(+p.C / cfg.C.max, 0, 1)), gp = 74 - 32 * f;
      half = r1(40 + 32 * f); P1 = r1(185 - gp / 2); P2 = r1(185 + gp / 2);
    }
    // The loop: the cell on the left, the two-way switch, R along the top, the capacitor down the right.
    add(wires, 'path', { class: 'wire', d: 'M' + X + ' ' + 180 + 'V' + Ty + 'H104M108 96V' + By + 'M154 68H' + Rx0 + 'M' + Rx1 + ' 68H' + CX + 'V' + P1 + 'M' + CX + ' ' + P2 + 'V' + By + 'H' + X + 'V' + 192 });
    cellAt(parts, lab, X, 186, V, !shownCtl('V') && ask !== 'V');
    twoWay(parts, lab, 154, 68, 108, Ty, 108, 96, EV.mode === 'hold' ? 'hold' : EV.mode);
    add(lab, 'text', { class: 'tm', x: 108, y: Ty - 12, 'text-anchor': 'middle' }, 'charge');
    add(lab, 'text', { class: 'tm', x: 116, y: 122 }, 'discharge');
    add(parts, 'rect', { class: 'res', x: Rx0, y: 57, width: Rx1 - Rx0, height: 22 });
    add(lab, 'text', { class: 't', x: (Rx0 + Rx1) / 2, y: 106, 'text-anchor': 'middle' }, shownCtl('R') ? 'R' : si(+p.R, 'Ω'));
    // The plates, their charges and the field between them.
    add(parts, 'rect', { class: 'plateC', x: CX - half, y: P1 - 4, width: 2 * half, height: 5 });
    add(parts, 'rect', { class: 'plateC', x: CX - half, y: P2 - 1, width: 2 * half, height: 5 });
    var qref = cfg.C.value * 1e-6 * cfg.V.value, n = K.clamp(Math.round(6 * (+p.C * 1e-6 * Math.abs(vc)) / qref), 0, 24), rows = n > 12 ? 2 : 1;
    for (var k = 0; k < n; k++) {
      var row = rows === 2 && k >= 12 ? 1 : 0, j = row ? k - 12 : k, cnt = rows === 2 ? (row ? n - 12 : 12) : n, x = CX - half + (j + 0.5) * 2 * half / cnt;
      var y1 = P1 + 9 + row * 10, y2 = P2 - 9 - row * 10, sp = vc >= 0;
      add(parts, 'path', { class: 'chgP', d: 'M' + r1(x - 3.5) + ' ' + y1 + 'H' + r1(x + 3.5) + (sp ? 'M' + r1(x) + ' ' + (y1 - 3.5) + 'V' + (y1 + 3.5) : '') });
      add(parts, 'path', { class: 'chgN', d: 'M' + r1(x - 3.5) + ' ' + y2 + 'H' + r1(x + 3.5) + (!sp ? 'M' + r1(x) + ' ' + (y2 - 3.5) + 'V' + (y2 + 3.5) : '') });
    }
    if (Math.abs(vc) > V * 0.03 && ask !== 'V' && !(s.size && !n)) [-36, 0, 36].forEach(function (dx) {   // the electric field, + to −, between the rows of charge
      var off = rows === 2 ? 26 : s.size ? 14 : 17, ya = P1 + off, yb = P2 - off;
      if (yb - ya < 12) return;
      add(parts, 'line', { class: 'efl', x1: CX + dx, y1: ya, x2: CX + dx, y2: yb - 4 });
      head(parts, CX + dx, yb - 3, Math.PI / 2, 4.5, 'efh');
    });
    if (s.size) {   // the plate area as a span under the bottom plate (broken round its wire), the gap as a span beside them
      var ay = P2 + 14, gx0 = CX - half - 12;
      add(parts, 'line', { class: 'dim', x1: CX - half + 6, y1: ay, x2: CX - 6, y2: ay });
      add(parts, 'line', { class: 'dim', x1: CX + 6, y1: ay, x2: CX + half - 6, y2: ay });
      head(parts, CX - half + 4, ay, Math.PI, 3.5, 'dimh'); head(parts, CX + half - 4, ay, 0, 3.5, 'dimh');
      add(lab, 'text', { class: 'tm', x: CX - half - 6, y: ay + 5, 'text-anchor': 'end' }, 'plate area');
      add(parts, 'line', { class: 'dim', x1: gx0, y1: P1 + 4, x2: gx0, y2: P2 - 4 });
      head(parts, gx0, P1 + 2, -Math.PI / 2, 3.5, 'dimh'); head(parts, gx0, P2 - 2, Math.PI / 2, 3.5, 'dimh');
      add(lab, 'text', { class: 'tm', x: gx0 - 8, y: (P1 + P2) / 2 + 6, 'text-anchor': 'end' }, 'gap');
    } else add(lab, 'text', { class: 't', x: CX - half - 8, y: (P1 + P2) / 2 + 6, 'text-anchor': 'end' }, shownCtl('C') ? 'C' : num(+p.C) + ' µF');
    // The current's way, its arrows as big as it is.
    var fwd = now.i > 0;
    if (Math.abs(now.i) > (V / +p.R) * 0.02) {
      var sz = 5 + 5 * Math.sqrt(K.clamp(Math.abs(now.i) / (V / +p.R), 0, 1));
      head(parts, 254, 68, fwd ? 0 : Math.PI, sz, 'iarrh');
      head(parts, 190, By, fwd ? Math.PI : 0, sz, 'iarrh');
    }
    // A voltmeter across the capacitor, its display under it.
    add(wires, 'path', { class: 'lead', d: 'M' + CX + ' 124H' + MX + 'V' + 169 + 'M' + MX + ' ' + 203 + 'V250H' + CX });
    add(parts, 'circle', { class: 'node', cx: CX, cy: 124, r: 3.5 });
    add(parts, 'circle', { class: 'node', cx: CX, cy: 250, r: 3.5 });
    add(parts, 'circle', { class: 'meter', cx: MX, cy: 186, r: 17 });
    add(parts, 'text', { class: 'let', x: MX, y: 193, 'text-anchor': 'middle' }, 'V');
    if (ask === 'V') askTag(lab, MX, 280, 96, '?', 36);
    else display(lab, MX, 280, 104, si(vc, 'V'));
    if (EV.mode === 'hold' && vc > V * 0.02 && ask !== 'V') pill(lab, MX + 60, 286, 'Still charged', 'tw', 'start');
    if (s.triangle) drawTriangle(lab, s, 478, 72);
    else if (s.rule) pill(lab, 548, 20, ruleText(s.rule, p), 'trule', 'end');
    return 'A cell, a two-way switch (' + (EV.mode === 'charge' ? 'set to charge' : EV.mode === 'discharge' ? 'set to discharge through the resistor' : 'in neither place') + '), a resistor and a capacitor, with a voltmeter across the capacitor reading ' +
      (ask === 'V' ? 'the question.' : si(vc, 'V') + '. ') + (n ? 'Its top plate holds + charge and its bottom plate − charge, ' + (Math.abs(now.i) > 1e-12 ? 'more arriving as current flows.' : 'and no current flows.') : 'Its plates hold no charge.') +
      (s.size ? ' The plates are drawn wider and closer together the bigger C is.' : '') + (s.triangle ? ' Beside it, the QCV triangle.' : '');
  }

  // ================= capacitors combined =================
  function capH(g, x, y, len, gap) {   // a capacitor with its plates across a horizontal wire (gap along x)
    add(g, 'rect', { class: 'plateC', x: r1(x - gap / 2 - 4), y: r1(y - len / 2), width: 4, height: r1(len) });
    add(g, 'rect', { class: 'plateC', x: r1(x + gap / 2), y: r1(y - len / 2), width: 4, height: r1(len) });
  }
  function capV(g, x, y, len, gap) {   // its plates across a vertical wire
    add(g, 'rect', { class: 'plateC', x: r1(x - len / 2), y: r1(y - gap / 2 - 4), width: r1(len), height: 4 });
    add(g, 'rect', { class: 'plateC', x: r1(x - len / 2), y: r1(y + gap / 2), width: r1(len), height: 4 });
  }
  function drawCombine(g, s, p, o, ask) {
    var ser = p.arr === 'series', n = +p.n === 3 ? 3 : 2, cs = [+p.C1, +p.C2, +p.C3].slice(0, n), Ct = totalC(p);
    var big = cfg.C1.max + cfg.C2.max + (n === 3 ? cfg.C3.max : 0), plen = function (c) { return 22 + 96 * Math.sqrt(K.clamp(c / big, 0, 1)); };
    var wires = add(g, 'g', {}), parts = add(g, 'g', {}), lab = add(g, 'g', {});
    var names = ['C1', 'C2', 'C3'], lbl = function (i) { return shownCtl(names[i]) ? names[i] : names[i] + ' = ' + num(cs[i]) + ' µF'; };
    if (ser) {
      var y = 150, xs = n === 3 ? [96, 186, 276] : [120, 240], gap = 16;
      var d = 'M24 ' + y; xs.forEach(function (x) { d += 'H' + (x - gap / 2) + 'M' + (x + gap / 2) + ' ' + y; }); d += 'H330';
      add(wires, 'path', { class: 'wire', d: d });
      xs.forEach(function (x, i) { capH(parts, x, y, plen(cs[i]), gap); pill(lab, x, n === 3 && i === 1 ? y - 70 : y + 76, lbl(i), 't'); });   // three: the middle label above, so none touch
      [24, 330].forEach(function (x) { add(parts, 'circle', { class: 'term', cx: x, cy: y, r: 4.5 }); });
    } else {
      var T = 64, B = 236, xs2 = n === 3 ? [80, 180, 280] : [110, 250];
      add(wires, 'path', { class: 'wire', d: 'M24 ' + T + 'H' + xs2[n - 1] + 'M24 ' + B + 'H' + xs2[n - 1] });
      xs2.forEach(function (x, i) {
        add(wires, 'path', { class: 'wire', d: 'M' + x + ' ' + T + 'V' + 141 + 'M' + x + ' ' + 159 + 'V' + B });
        capV(parts, x, 150, plen(cs[i]), 14);
        if (i < n - 1) { add(parts, 'circle', { class: 'node', cx: x, cy: T, r: 3.5 }); add(parts, 'circle', { class: 'node', cx: x, cy: B, r: 3.5 }); }
        pill(lab, x, B + 30, lbl(i), 't');
      });
      [T, B].forEach(function (yy) { add(parts, 'circle', { class: 'term', cx: 24, cy: yy, r: 4.5 }); });
    }
    // The one capacitor they act as.
    var ex = 466;
    add(lab, 'text', { class: 'big', x: 376, y: 160, 'text-anchor': 'middle' }, '=');
    if (ask === 'Ct') askTag(lab, ex, 150, 56, '?', 36);
    else {
      add(wires, 'path', { class: 'wire', d: 'M' + ex + ' 72V' + 142 + 'M' + ex + ' ' + 158 + 'V' + 228 });
      capV(parts, ex, 150, plen(Ct), 12);
      [72, 228].forEach(function (yy) { add(parts, 'circle', { class: 'term', cx: ex, cy: yy, r: 4.5 }); });
    }
    add(lab, 'text', { class: 'ta', x: ex, y: 262, 'text-anchor': 'middle' }, 'acts as one');
    if (s.rule) pill(lab, ser ? 12 : 548, ser ? 30 : 296, ruleText(s.rule, p), 'trule', ser ? 'start' : 'end');
    return n + ' capacitors in ' + (ser ? 'series, one after another' : 'parallel, side by side') + ', each drawn with plates as big as its capacitance. ' +
      (ask === 'Ct' ? 'The one capacitor they act as is the question.' : 'They act as one capacitor ' + (ser ? 'smaller than the smallest of them.' : 'as big as all of them added.'));
  }

  // ================= the curves =================
  var GB = { x0: 64, y0: 118, x1: 490, y1: 262 };
  function drawCurves(g, s, p, o, ask) {
    var RL = p.circ === 'RL', V = +p.V, R = +p.R, tau = o.tau, tmax = RL ? cfg.tmax.RL : cfg.tmax.RC, tnow = Math.min(EV.t * tmax, tmax);
    var wires = add(g, 'g', {}), parts = add(g, 'g', {}), gg = add(g, 'g', {}), lab = add(g, 'g', {});
    // The circuit, small, along the top.
    var X = 36, Ty = 16, By = 92, cy = 56, Px = 272;
    add(wires, 'path', { class: 'wire', d: 'M' + X + ' ' + (cy - 6) + 'V' + Ty + 'H' + 104 + 'M108 50V' + By + 'M150 34H176M226 34H' + Px + 'V' + (RL ? 34 : 46) + 'M' + Px + ' ' + (RL ? 86 : 62) + 'V' + By + 'H' + X + 'V' + (cy + 6) });
    cellAt(parts, lab, X, cy, V, !shownCtl('V'));
    twoWay(parts, lab, 150, 34, 108, Ty, 108, 50, EV.mode === 'hold' ? 'hold' : EV.mode);
    add(parts, 'rect', { class: 'res', x: 176, y: 24, width: 50, height: 20 });
    add(lab, 'text', { class: 't', x: 201, y: 14, 'text-anchor': 'middle' }, shownCtl('R') ? 'R' : si(R, 'Ω'));
    if (RL) {
      var hd = 'M' + Px + ' 34'; for (var k = 0; k < 4; k++) hd += 'a13 13 0 0 1 0 13';
      add(parts, 'path', { class: 'coil', d: hd });
      add(lab, 'text', { class: 't', x: Px + 18, y: 66 }, shownCtl('L') ? 'L' : num(+p.L) + ' H');
    } else {
      add(parts, 'rect', { class: 'plateC', x: Px - 20, y: 44, width: 40, height: 4 });
      add(parts, 'rect', { class: 'plateC', x: Px - 20, y: 60, width: 40, height: 4 });
      add(lab, 'text', { class: 't', x: Px + 28, y: 60 }, shownCtl('C') ? 'C' : num(+p.C) + ' µF');
    }
    add(lab, 'text', { class: 'tm', x: 124, y: 76, 'text-anchor': 'start' }, EV.mode === 'discharge' ? 'discharging' : EV.mode === 'hold' ? 'holding' : 'charging');
    // The key, right of the circuit.
    add(gg, 'line', { class: 'curveV', x1: 384, y1: 24, x2: 412, y2: 24 });
    add(lab, 'text', { class: 'tn', x: 420, y: 30 }, RL ? 'volts across L' : 'volts across C');
    add(gg, 'line', { class: 'curveI', x1: 384, y1: 52, x2: 412, y2: 52 });
    add(lab, 'text', { class: 'tc', x: 420, y: 58 }, 'current');
    // The axes: volts on the left, amps on the right, time along the bottom. A discharge's current (and an
    // RL discharge's voltage) runs the other way, so its axes go below zero.
    // The scales are round numbers above the supply and the starting current (which have their own homes).
    var neg = EV.mode === 'discharge', Imax = niceUp(V / R), Vmax = niceUp(V);
    var mid = neg ? (GB.y0 + GB.y1) / 2 : GB.y1, span = neg ? (GB.y1 - GB.y0) / 2 - 6 : GB.y1 - GB.y0 - 10;
    var gx = function (t) { return GB.x0 + t / tmax * (GB.x1 - GB.x0); }, gyV = function (v) { return mid - K.clamp(v / Vmax, -1.05, 1.05) * span; }, gyI = function (i) { return mid - K.clamp(i / Imax, -1.05, 1.05) * span; };
    add(gg, 'rect', { class: 'gbox', x: GB.x0, y: GB.y0, width: GB.x1 - GB.x0, height: GB.y1 - GB.y0 });
    add(gg, 'line', { class: 'axis', x1: GB.x0, y1: mid, x2: GB.x1, y2: mid });
    add(lab, 'text', { class: 'tn', x: GB.x0 - 6, y: r1(gyV(Vmax) + 5), 'text-anchor': 'end' }, num(Vmax));
    add(lab, 'text', { class: 'tn', x: GB.x0 - 6, y: r1(mid + 5), 'text-anchor': 'end' }, '0');
    if (neg) add(lab, 'text', { class: 'tn', x: GB.x0 - 6, y: r1(gyV(-Vmax) + 5), 'text-anchor': 'end' }, '−' + num(Vmax));
    add(lab, 'text', { class: 'tn', x: GB.x0 - 6, y: GB.y0 - 6, 'text-anchor': 'end' }, 'V');
    if (ask !== 'I0') {
      add(lab, 'text', { class: 'tc', x: GB.x1 + 6, y: r1(gyI(Imax) + 5) }, si(Imax, 'A').replace(' ', ' '));
      add(lab, 'text', { class: 'tc', x: GB.x1 + 6, y: GB.y0 - 6, 'text-anchor': 'end' }, 'amps');
    }
    add(lab, 'text', { class: 'tm', x: GB.x0, y: GB.y1 + 22, 'text-anchor': 'middle' }, '0');
    add(lab, 'text', { class: 'tm', x: GB.x1, y: GB.y1 + 22, 'text-anchor': 'end' }, si(tmax, 's'));
    add(lab, 'text', { class: 'tm', x: (GB.x0 + GB.x1) / 2, y: GB.y1 + 22, 'text-anchor': 'middle' }, 'time');
    // The marks at 1τ and 5τ, once the trace has reached them.
    var x0 = EV.x0, full = EV.mode === 'charge' ? fullOf(p) : 0, mainV = !RL, marks = [];
    // (5τ is left out when it would sit on top of 1τ: a time constant too short for this time axis.)
    [[1, EV.mode === 'charge' ? '63.2%' : '36.8%'], [5, EV.mode === 'charge' ? '99.3%' : '0.7%']].forEach(function (m) {
      var tm = m[0] * tau;
      if (tm > tmax || EV.mode === 'hold' || s.marks === false || (m[0] === 5 && gx(5 * tau) - gx(tau) < 44)) return;
      marks.push(m[0]);
      if (ask === 'tau') return;
      var xm = gx(tm), right = xm > GB.x1 - 72;
      add(gg, 'line', { class: 'guide', x1: r1(xm), y1: GB.y0, x2: r1(xm), y2: GB.y1 });
      pill(lab, r1(xm + (right ? -5 : 5)), GB.y1 - 8, m[0] === 1 ? '1τ' : '5τ', 'tb', right ? 'end' : 'start');
      if (tnow + 1e-12 < tm) return;
      var q = at(p, tm), yv = mainV ? gyV(q.v) : gyI(q.i);
      add(lab, 'circle', { class: mainV ? 'dotV' : 'dotI', cx: r1(xm), cy: r1(yv), r: 5 });
      var ly = r1(K.clamp(yv + (EV.mode === 'charge' ? 26 : -12), GB.y0 + 18, GB.y1 - 30));
      if (ask === 'pct') { if (m[0] === 1) askTag(lab, r1(xm + (right ? -34 : 34)), ly - 6, 52, '?', 32); }
      else pill(lab, r1(xm + (right ? -10 : 10)), ly, m[1], mainV ? 'tn' : 'tc', right ? 'end' : 'start');
    });
    if (ask === 'tau') askTag(lab, (GB.x0 + GB.x1) / 2, RL && EV.mode === 'charge' ? (GB.y0 + GB.y1) / 2 : GB.y0 + 24, 52, '?', 32);
    void x0; void full;
    // The two curves, drawn as far as the clock has run.
    var nS = 160, vp = [], ip = [];
    for (var j = 0; j <= nS; j++) { var tt = tnow * j / nS, q2 = at(p, tt); vp.push([gx(tt), gyV(q2.v)]); ip.push([gx(tt), gyI(q2.i)]); }
    add(gg, 'path', { class: 'curveV', d: polyline(vp) });
    if (ask === 'I0') askTag(lab, GB.x0 + 40, GB.y0 + 24, 52, '?', 32);
    else add(gg, 'path', { class: 'curveI', d: polyline(ip) });
    if (s.rule) pill(lab, 548, 88, ruleText(s.rule, p), 'trule', 'end');
    var main = RL ? 'the coil\'s current' : 'the capacitor\'s voltage';
    return 'An ' + (RL ? 'RL' : 'RC') + ' circuit ' + (EV.mode === 'discharge' ? 'discharging' : EV.mode === 'hold' ? 'holding' : 'charging') + '. Below it, ' + main + ' and ' + (RL ? 'the coil\'s voltage' : 'the current') +
      ' against time' + (ask === 'tau' ? '; the time constant is the question.' : marks.length ? ', marked at ' + marks.map(function (m) { return m + 'τ'; }).join(' and ') + ': after one time constant ' + main + ' has gone 63.2% of the way, after five about 99%.' : '.');
  }

  // ================= draw =================
  var CROP = { plates: '0 0 560 304', combine: '0 0 560 306', curve: '0 0 560 292' };
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, o = last.o, v = viewOf(s), words;
    while (art.firstChild) art.removeChild(art.firstChild);
    var g = add(art, 'g', {});
    svg.setAttribute('viewBox', CROP[v] || CROP.plates);
    if (v === 'combine') words = drawCombine(g, s, p, o, ask);
    else if (v === 'curve') words = drawCurves(g, s, p, o, ask);
    else words = drawPlates(g, s, p, o, ask);
    svg.setAttribute('aria-label', words);
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), v = viewOf(s);
    vis(C.V, v !== 'combine' && shownCtl('V'));
    vis(C.R, v !== 'combine' && shownCtl('R'));
    vis(C.C, v !== 'combine' && shownCtl('C') && !(v === 'curve' && C.circ.get() === 'RL'));
    vis(C.L, v === 'curve' && shownCtl('L') && C.circ.get() === 'RL');
    vis(C.sw, v !== 'combine' && shownCtl('sw'));
    vis(C.circ, v === 'curve' && shownCtl('circ'));
    ['C1', 'C2', 'C3', 'arr', 'n'].forEach(function (k) { vis(C[k], v === 'combine' && shownCtl(k)); });
    var any = false;
    Object.keys(RO).forEach(function (k) { var on = shownRO(k); RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      V: deep({ min: 1, max: 24, step: 1, value: 12 }, lesson.V),
      R: deep({ min: 10, max: 100000, value: 10000 }, lesson.R),
      C: deep({ min: 1, max: 1000, value: 100 }, lesson.C),
      L: deep({ min: 0.5, max: 10, step: 0.5, value: 2 }, lesson.L),
      C1: deep({ min: 10, max: 470, step: 10, value: 100 }, lesson.C1),
      C2: deep({ min: 10, max: 470, step: 10, value: 220 }, lesson.C2),
      C3: deep({ min: 10, max: 470, step: 10, value: 100 }, lesson.C3),
      tmax: deep({ RC: 5, RL: 1 }, lesson.tmax),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: CROP.plates, width: '100%', role: 'img', 'aria-label': 'A capacitor charging' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    var E = [1, 2.2, 4.7];
    var series = function (lo, hi) { var out = []; for (var d = 1e-3; d <= 1e7; d *= 10) E.forEach(function (m) { var v = +(m * d).toPrecision(3); if (v >= lo - 1e-9 && v <= hi + 1e-9) out.push(v); }); return out; };
    var lin = function (id, label, unit, d) { var r = cfg[id]; return K.control({ id: id, label: label, min: r.min, max: r.max, step: r.step, value: r.value, fmt: function (v) { return K.fmt(v, { decimals: d }) + ' ' + unit; }, into: card.controls }); };
    var logc = function (id, label, unit, f) {
      var r = cfg[id];
      if (r.step) return K.control({ id: id, label: label, min: r.min, max: r.max, step: r.step, value: r.value, fmt: function (v) { return si(v * f, unit); }, into: card.controls });
      return K.control({ id: id, label: label, min: r.min, max: r.max, value: r.value, log: true, snap: series(r.min, r.max), fmt: function (v) { return si(v * f, unit); }, into: card.controls });
    };
    C.V = lin('V', 'Supply V', 'V', 0);
    C.R = logc('R', 'Resistance R', 'Ω', 1);
    C.C = logc('C', 'Capacitance C', 'F', 1e-6);
    C.L = lin('L', 'Inductance L', 'H', 1);
    C.C1 = lin('C1', 'C1', 'µF', 0);
    C.C2 = lin('C2', 'C2', 'µF', 0);
    C.C3 = lin('C3', 'C3', 'µF', 0);
    C.sw = K.choice({ id: 'sw', label: 'Switch', options: [{ value: 'charge', label: 'Charge' }, { value: 'hold', label: 'Neither' }, { value: 'discharge', label: 'Discharge' }], value: 'charge', into: card.controls });
    C.circ = K.choice({ id: 'circ', label: 'Circuit', options: [{ value: 'RC', label: 'R and C' }, { value: 'RL', label: 'R and L' }], value: 'RC', into: card.controls });
    C.arr = K.choice({ id: 'arr', label: 'Joined', options: [{ value: 'parallel', label: 'In parallel' }, { value: 'series', label: 'In series' }], value: 'parallel', into: card.controls });
    C.n = K.choice({ id: 'n', label: 'How many', options: [{ value: 2, label: 'Two' }, { value: 3, label: 'Three' }], value: 2, into: card.controls });
    var fm = { Q: function (v) { return si(v, 'C'); }, energy: function (v) { return si(v, 'J'); }, tau: function (v) { return si(v, 's'); }, I0: function (v) { return si(v, 'A'); }, Ct: function (v) { return si(v, 'F'); } };
    [['Q', 'Charge when full Q'], ['energy', 'Energy when full'], ['tau', 'Time constant τ'], ['I0', 'Starting current V ÷ R'], ['Ct', 'Total capacitance']].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: fm[x[0]], into: card.readouts });
    });
    K.model(solve);
    anim = K.anim({
      button: false, into: card.controls,
      step: function (dt) {
        if (!last || card.asking()) return false;
        if (viewOf(S()) === 'combine' || EV.t >= 1) return false;
        var v = viewOf(S());
        // The plates run 5τ in PLAY seconds; the curves run their whole time axis in PLAY seconds.
        EV.t = Math.min(v === 'plates' ? 8 : 1, EV.t + dt * (v === 'plates' ? 8 : 1) / PLAY);
        draw();
        return v === 'plates' ? EV.t < 8 : EV.t < 1;
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      var v = viewOf(S()), swNow = C.sw.get(), circNow = C.circ.get();
      // Dan switching starts again from where the capacitor (or coil) is now.
      if (EV.lastSw != null && (swNow !== EV.lastSw || circNow !== EV.lastCirc)) {
        var tNow = v === 'plates' ? EV.t * o.tau : Math.min(EV.t, 1) * (p.circ === 'RL' ? cfg.tmax.RL : cfg.tmax.RC);
        var from = circNow !== EV.lastCirc ? 0 : at(p, tNow).x;
        EV.mode = swNow; EV.x0 = from; EV.t = 0;
        if (quiet()) EV.t = v === 'plates' ? 8 : 1; else anim.play();
      }
      EV.lastSw = swNow; EV.lastCirc = circNow;
      if (v !== 'combine' && !card.asking() && !quiet() && EV.t < (v === 'plates' ? 8 : 1)) anim.play();
      arrange();
      draw();
    });

    // Known answers, worked by hand.
    var base = { V: 12, R: 10000, C: 100, L: 2, C1: 100, C2: 220, C3: 100, sw: 'charge', circ: 'RC', arr: 'parallel', n: 2 };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    K.check('Q = CV: 100 µF at 12 V holds 1.2 mC, and ½CV² = 7.2 mJ', function () { var o = at2(); return K.near(o.Q, 0.0012, 1e-12) && K.near(o.energy, 0.0072, 1e-12); });
    K.check('In parallel 100 µF and 220 µF make 320 µF; in series 100 × 220 ÷ 320 = 68.75 µF, less than the smaller; three 100 µF in series make 33.3 µF', function () {
      return K.near(at2().Ct, 320e-6, 1e-12) && K.near(at2({ arr: 'series' }).Ct, 68.75e-6, 1e-12) && at2({ arr: 'series' }).Ct < 100e-6 && K.near(at2({ arr: 'series', n: 3, C2: 100 }).Ct, 100e-6 / 3, 1e-12);
    });
    K.check('τ = RC = 10 kΩ × 100 µF = 1 s; τ = L ÷ R = 2 H ÷ 10 Ω = 0.2 s', function () { return K.near(at2().tau, 1, 1e-12) && K.near(at2({ circ: 'RL', R: 10 }).tau, 0.2, 1e-12); });
    K.check('Charging from empty: 63.2% of 12 V (7.59 V) after one τ, 99.3% after five; an RL current reaches 63.2% of V ÷ R after one τ', function () {
      var keep = { mode: EV.mode, x0: EV.x0 }, P = { V: 12, R: 10000, C: 100, circ: 'RC' }, Q = { V: 12, R: 10, L: 2, circ: 'RL' };
      EV.mode = 'charge'; EV.x0 = 0;
      var a = at(P, 1).x, b = at(P, 5).x, c = at(Q, 0.2).x, i0 = at(P, 0).i;
      EV.mode = keep.mode; EV.x0 = keep.x0;
      return K.near(a, 7.585, 0.001) && K.near(a / 12, 0.632, 0.0005) && K.near(b / 12, 0.993, 0.0005) && K.near(c / 1.2, 0.632, 0.0005) && K.near(i0, 0.0012, 1e-12);
    });
    K.check('Discharging, 36.8% is left after one τ and the current flows the other way; held, it keeps its voltage', function () {
      var keep = { mode: EV.mode, x0: EV.x0 }, P = { V: 12, R: 10000, C: 100, circ: 'RC' };
      EV.mode = 'discharge'; EV.x0 = 12;
      var a = at(P, 1), b = at(P, 0);
      EV.mode = 'hold';
      var h = at(P, 30);
      EV.mode = keep.mode; EV.x0 = keep.x0;
      return K.near(a.x / 12, 0.368, 0.0005) && b.i < 0 && K.near(b.i, -0.0012, 1e-12) && h.x === 12 && h.i === 0;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.V) return;
    ['V', 'R', 'C', 'L', 'C1', 'C2', 'C3'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    C.circ.set(state.circ === 'RL' ? 'RL' : 'RC', true);
    C.arr.set(state.arr === 'series' ? 'series' : 'parallel', true);
    C.n.set(+state.n === 3 ? 3 : 2, true);
    var mode = state.sw === 'discharge' || state.sw === 'hold' ? state.sw : 'charge';
    C.sw.set(mode, true);
    EV.lastSw = mode; EV.lastCirc = C.circ.get();
    EV.mode = mode;
    var full = state.circ === 'RL' ? +C.V.get() / +C.R.get() : +C.V.get();
    EV.x0 = mode === 'charge' ? 0 : full;
    EV.t = 0;
    var v = state.view || 'plates', end = v === 'plates' ? 8 : 1;
    if ((card && card.asking()) || quiet() || mode === 'hold') EV.t = end;
    else Promise.resolve().then(function () { anim.play(); });
  }

  return { mount: mount, show: show };
})();
