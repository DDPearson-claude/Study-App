/* ===== The live loop: Module 1's core canvas (DC theory and fundamentals) =====
   A closed DC loop: a cell on the left, a load on the top wire, a meter. The charges drift round at a
   speed set by the current, the same number in every part of the loop (nothing piles up or is used
   up); the load warms with its power; a linked I–V graph, a charge counter, meters and the water-pipe
   analogy come and go with each step. Lessons i1, i2, i4, i5 and i7.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed
   when it is made, so the ranges are set once per lesson here, not per step:
     V: {min, max, step, value}   the supply slider (default 0 to 24 V in 0.5 V steps, opening on 12 V).
                                  A min below 0 lets the cell turn round; the graph then shows all four quadrants.
     R: {min, max, step, value}   the resistance slider (default 1 to 48 Ω in 1 Ω steps, opening on 6 Ω)
     lamp: {V, W}                 the filament lamp's rating (default 12 V, 24 W)
     Imax                         the graph's top current in A (default twice the opening current, rounded up)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     V, R       the supply and the resistance on entering the step (left out: kept as they were)
     controls   what Dan may use: any of 'V', 'R', 'load', 'meter', 'burden', 'switch' (default ['V', 'R']).
                R is hidden with a lamp; a slider the open question asks about is hidden until it is answered.
     load       'resistor' (default) | 'lamp' (a filament: its resistance rises as it heats, so its graph bends) |
                'diode' (drawn after a series resistor R that limits its current; it conducts one way only,
                past about 0.6 to 0.7 V)
     meter      'ammeter' (default: in series on the right, reads I) | 'none' |
                'voltmeter' (across the load, reads the voltage across it) | 'both' (the ammeter and the voltmeter) |
                'ammeters' (one ammeter before the load and one after: they read the same, nothing is used up) |
                'ohmmeter' (the supply taken out, reads the load's resistance; a lamp reads cold) |
                'ammeter-parallel' (an ammeter wrongly across the supply: V ÷ 0.1 Ω surges through it, its
                10 A fuse blows, and a red warning says "Fuse blown")
     burden     true: the ammeter's own 0.1 Ω counts, so it reads a little low (instrument loading).
                Default false: an ideal meter.
     switch     'open' | 'closed': a switch on the top wire (left out: no switch). Open, the current stops but the
                charges stay where they are in the wire: nothing drains out.
     flow       'electron' (default: dots drift from − to +) | 'conventional' (arrows from + to −) | 'both' | 'none'
     graph      true: the load's I–V graph on the right, with its operating point
     heat       true: the load glows with its power, and a heat meter on the right shows P = VI;
                'glow': the glow only, no meter (before power is taught)
     counter    true: a charge counter on the bottom wire counts the coulombs passing as time runs (Q = It).
                It starts again from 0 whenever the current changes.
     time       with counter: it stops at this many seconds and holds there (shown at once when nothing plays)
     triangle   the rule's triangle on the right (when no graph or pipe shows): its three letters, top first,
                'VIR' | 'QIt' | 'WQV' | 'PVI'; cover: the letter he wants, under a card, the rule left read out
                below it ('I' with 'VIR': I = V ÷ R, one over: divide)
     view       'pipe': the water-pipe analogy on the right in place of the graph: a pump for the cell, a
                narrow pipe for the resistor, a flow meter for the ammeter, a pressure gauge for the voltmeter
     emf        true: the cell is labelled EMF and the voltmeter's display p.d.
     readouts   the card's readouts on this step: 'R' (the load's resistance: a lamp's rises as it heats) and/or
                'G' (conductance, 1 ÷ R) (default none). Current, voltage, power and charge have their homes on
                the canvas instead (the ammeter, the voltmeter, the heat meter, the counter), so each number shows
                in one place only.
     ask        what the open question asks: 'I' | 'V' | 'R' | 'P' | 'Q' | 'G'. Its place on the canvas shows
                "?" (a meter's display, the heat meter, the counter, else a tag by the load), the charges
                stop, and the graph hides its line and point until the answer. Ask 'Q' with a counter `time`.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var RA = 0.1;          // the ammeter's own resistance, shunt, fuse and leads together (an example, as in Measurement lesson 2)
  var FUSE = 10;         // the meter's amps fuse in A (an example rating)
  var SURGE = 0.9;       // seconds the surge shows before the fuse goes (drawing pace only)
  var IS = 1e-12, VT = 0.026;   // the diode: I = IS × (e^(V/VT) − 1), as Electronics lesson 1 draws it
  var LAMP_POW = 0.4;    // a filament's power goes as V^1.6 near its rating, so its resistance as V^0.4 (Wikipedia, Incandescent light bulb)
  var LAMP_COLD = 15;    // cold, the filament has about 1/15 of its working resistance (Wikipedia, Incandescent light bulb)
  var SPACING = 40;      // drawing units between charges
  var BASE = 26;         // drawing units a second the charges drift at the lesson's opening current (kept gentle,
                         // and capped at four times that so a big current never races)
  var T = 130, B = 320, MY = 225;   // the loop's top wire, bottom wire and the cell's height (geo() sets them per step)

  var cfg, card, svg, cV, cR, cLoad, cMeter, cBurden, cSwitch, anim;
  var RO = {};                       // the readouts by output id
  var last = null;                   // {p, o} of the latest redraw
  var phase = 0, wphase = 0, rot = 0; // where the charges, the water and the flow meter's rotor are
  var count = { t: 0, I: null };     // the charge counter's time and the current it counts
  var mclock = 0, lastMeter = null; var wasAsking = false, askedQ = false;  // seconds since the meter went across the supply

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function niceUp(x) {
    var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 4 ? 4 : m <= 5 ? 5 : 10) * e;
  }

  // ---- numbers as the canvas writes them: three figures and an SI prefix (2.00 A, 167 mS, 3.00 kW) ----
  var PRE = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
  function si(v, unit) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-12) return '0.00 ' + unit;
    var a = +Math.abs(v).toPrecision(3), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0]) { k = PRE[i]; break; }
    return (v < 0 ? '−' : '') + (a / k[0]).toPrecision(3) + ' ' + k[1] + unit;
  }
  function num(v) { var s = String(+(+v).toPrecision(3)); return s.replace('-', '−'); }
  function tenths(t) { return K.fmt(t, { decimals: 1 }) + ' s'; }

  // ---- the model ----
  function lampRhot() { return cfg.lamp.V * cfg.lamp.V / cfg.lamp.W; }
  function lampR(v) { var Rh = lampRhot(); return Math.max(Rh * Math.pow(Math.abs(v) / cfg.lamp.V, LAMP_POW), Rh / LAMP_COLD); }
  // The current through the lamp or diode with v across it.
  function loadI(load, v) {
    if (load === 'lamp') return v / lampR(v);
    return v > 0 ? IS * (Math.exp(Math.min(v / VT, 200)) - 1) : 0;   // reverse: it blocks (its leakage is far too small to show)
  }
  function solve(p) {
    var V = +p.V, R = +p.R, load = p.load, meter = p.meter;
    if (meter === 'ohmmeter') { var Rm = load === 'lamp' ? lampR(0) : R; return { I: 0, Vl: 0, Rl: Rm, P: 0, G: 1 / Rm }; }
    if (p.sw === false) { var Ro = load === 'lamp' ? lampR(0) : R; return { I: 0, Vl: 0, Rl: Ro, P: 0, G: 1 / Ro }; }   // the switch is open
    var rs = p.burden && (meter === 'ammeter' || meter === 'both' || meter === 'ammeters') ? RA * (meter === 'ammeters' ? 2 : 1) : 0;   // in series with the load
    var I, Vl, Rl;
    if (load === 'lamp' || load === 'diode') {
      if (load === 'diode') rs += R;
      if (rs > 0) {   // V = Vl + I(Vl) × rs, found by halving
        var lo = Math.min(0, V), hi = Math.max(0, V);
        for (var k = 0; k < 64; k++) { var mid = (lo + hi) / 2; if (mid + loadI(load, mid) * rs > V) hi = mid; else lo = mid; }
        Vl = (lo + hi) / 2;
      } else Vl = V;
      I = loadI(load, Vl);
      Rl = load === 'lamp' ? lampR(Vl) : R;
    } else { I = V / (R + rs); Vl = I * R; Rl = R; }
    if (Math.abs(I) < 1e-9) I = 0;
    return { I: I, Vl: Vl, Rl: Rl, P: Vl * I, G: 1 / Rl };
  }
  var surgeOf = function (V) { return Math.abs(V) / RA; };   // the current an ammeter across the supply would pass

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  // Each quantity's home on the canvas, if it has one (then its readout stays out of the card).
  function printed(q, p, s) {
    if (q === 'I') return p.meter === 'ammeter' || p.meter === 'both' || p.meter === 'ammeters';
    if (q === 'V') return p.meter === 'voltmeter' || p.meter === 'both';
    if (q === 'R') return p.meter === 'ohmmeter';
    if (q === 'P') return !!s.heat && s.heat !== 'glow';
    if (q === 'Q') return !!s.counter && p.meter !== 'ammeter-parallel';
    return false;
  }
  function geo(s, p) {
    var side = !!(s.graph || (s.heat && s.heat !== 'glow') || s.view === 'pipe' || s.triangle);
    var L = side ? 50 : 70, R = side ? 306 : 490;
    var above = p && (p.meter === 'voltmeter' || p.meter === 'both' || p.meter === 'ohmmeter');
    T = above ? 130 : 100; MY = (T + B) / 2;   // room above the top wire for a meter's leads and display
    return { L: L, R: R, cx: (L + R) / 2, side: side };
  }
  // The loop as the charges travel it (conventional direction, clockwise): out of + at the top of the cell.
  function pathOf(g) {
    var pts = [[g.L, MY - 6], [g.L, T], [g.R, T], [g.R, B], [g.L, B], [g.L, MY + 6], [g.L, MY - 6]];
    var segs = [], tot = 0;
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      segs.push({ a: a, b: b, s0: tot, len: len });
      tot += len;
    }
    return { segs: segs, len: tot };
  }
  function at(path, s) {
    s = ((s % path.len) + path.len) % path.len;
    for (var i = 0; i < path.segs.length; i++) {
      var g = path.segs[i];
      if (s <= g.s0 + g.len) { var t = (s - g.s0) / g.len; return { x: g.a[0] + t * (g.b[0] - g.a[0]), y: g.a[1] + t * (g.b[1] - g.a[1]), dx: (g.b[0] - g.a[0]) / g.len, dy: (g.b[1] - g.a[1]) / g.len }; }
    }
    return { x: path.segs[0].a[0], y: path.segs[0].a[1], dx: 0, dy: -1 };
  }
  function speedOf(I) { return Math.min(BASE * Math.abs(I) / cfg.Iref, 4 * BASE); }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {   // a "?" on an amber tag: what the open question asks
    h = h || 36;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: y - h / 2, width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: x, y: y + 8, 'text-anchor': 'middle' }, text);
  }
  function electron(g, x, y) {   // an electron: a dot with a minus sign
    add(g, 'circle', { class: 'dot', cx: r1(x), cy: r1(y), r: 6 });
    add(g, 'line', { class: 'minus', x1: r1(x - 3), y1: r1(y), x2: r1(x + 3), y2: r1(y) });
  }
  function display(g, x, y, w, text, warn) {   // a meter's display, centred on (x, y)
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: y - 18, width: w, height: 36, rx: 6 });
    add(g, 'text', { class: warn ? 'rdw' : 'rd', x: x, y: y + 6, 'text-anchor': 'middle' }, text);
  }

  // ---- the side panel: the I–V graph ----
  function clipped(fn, x0, x1, y0, y1, n) {   // a curve's polylines inside the box (no clip-path: the self-test reads real ends)
    var lines = [], cur = [], prev = null;
    for (var k = 0; k <= n; k++) {
      var x = x0 + (x1 - x0) * k / n, y = fn(x), inside = y >= y0 && y <= y1;
      if (prev && prev.inside !== inside) {   // where it crosses the edge
        var edge = inside ? (prev.y > y1 ? y1 : y0) : (y > y1 ? y1 : y0);
        var t = (edge - prev.y) / (y - prev.y), xe = prev.x + t * (x - prev.x);
        cur.push([xe, edge]);
        if (!inside) { lines.push(cur); cur = []; }
      }
      if (inside) cur.push([x, y]);
      prev = { x: x, y: y, inside: inside };
    }
    if (cur.length) lines.push(cur);
    return lines.filter(function (l) { return l.length > 1; });
  }
  function drawGraph(g, p, o, ask) {
    var four = cfg.V.min < 0, dio = p.load === 'diode';
    var X0 = 392, X1 = 540, Y0 = 58, Y1 = 246;
    var xmax = dio ? 1 : Math.max(Math.abs(cfg.V.min), cfg.V.max), xmin = four ? -xmax : 0;
    var ymax = cfg.Imax, ymin = four ? -ymax : 0;
    var sx = function (v) { return X0 + (v - xmin) / (xmax - xmin) * (X1 - X0); };
    var sy = function (i) { return Y1 - (i - ymin) / (ymax - ymin) * (Y1 - Y0); };
    add(g, 'rect', { class: 'gbox', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });
    add(g, 'line', { class: 'axis', x1: X0, y1: r1(sy(0)), x2: X1, y2: r1(sy(0)) });
    add(g, 'line', { class: 'axis', x1: r1(sx(0)), y1: Y0, x2: r1(sx(0)), y2: Y1 });
    (four ? [xmin, 0, xmax] : [0, xmax / 2, xmax]).forEach(function (v) { add(g, 'text', { class: 'tm', x: r1(sx(v)), y: Y1 + 22, 'text-anchor': 'middle' }, num(v)); });
    (four ? [ymin, 0, ymax] : [ymax / 2, ymax]).forEach(function (v) { add(g, 'text', { class: 'tm', x: X0 - 12, y: r1(sy(v) + 5), 'text-anchor': 'end' }, num(v)); });
    add(g, 'text', { class: 'ta', x: X0, y: 40 }, 'current (A)');
    add(g, 'text', { class: 'ta', x: (X0 + X1) / 2, y: 296, 'text-anchor': 'middle' }, dio ? 'diode voltage (V)' : 'load voltage (V)');
    if (ask) { askTag(g, (X0 + X1) / 2, (Y0 + Y1) / 2, 56, '?'); return; }
    var fn = p.load === 'resistor' ? function (v) { return v / p.R; } : function (v) { return loadI(p.load, v); };
    clipped(function (x) { return sy(fn(xmin + (x - X0) / (X1 - X0) * (xmax - xmin))); }, X0, X1, Y0, Y1, 160).forEach(function (l) {
      add(g, 'polyline', { class: 'curve', points: l.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') });
    });
    var vx = K.clamp(o.Vl, xmin, xmax);
    if (o.I <= ymax && o.I >= ymin) {
      var px = r1(sx(vx)), py = r1(sy(o.I));
      if (Math.abs(py - sy(0)) > 3) add(g, 'line', { class: 'guide', x1: px, y1: py, x2: px, y2: r1(sy(0)) });
      if (Math.abs(px - sx(0)) > 3 && Math.abs(py - sy(0)) > 3) add(g, 'line', { class: 'guide', x1: px, y1: py, x2: r1(sx(0)), y2: py });
      add(g, 'circle', { class: 'opt', cx: px, cy: py, r: 6.5 });
    }
  }

  // ---- the side panel: the heat meter ----
  function drawHeat(g, o, ask) {
    add(g, 'text', { class: 'ta', x: 340, y: 356 }, 'heat, P = VI');
    add(g, 'rect', { class: 'hbox', x: 340, y: 368, width: 208, height: 22, rx: 4 });
    if (ask === 'P') { askTag(g, 512, 351, 56, '?'); return; }
    add(g, 'text', { class: 'tb', x: 548, y: 356, 'text-anchor': 'end' }, si(o.P, 'W'));
    var w = 208 * K.clamp(o.P / cfg.Pscale, 0, 1);
    if (w > 0.5) add(g, 'rect', { class: 'hfill', x: 341, y: 369, width: r1(w - 2 > 0 ? w - 2 : w), height: 20, rx: 3 });
  }

  // ---- the side panel: the rule's triangle (CLAUDE.md: Ohm's law is always the VIR triangle) ----
  // `triangle` names its three letters, top first then bottom left and right ('VIR', 'QIt', 'WQV',
  // 'PVI'); `cover` the one he wants. Covered, that letter hides under a navy card, and the rule
  // that is left reads out below: side by side multiplies, one over the other divides.
  function drawTriangle(g, s) {
    var L3 = String(s.triangle).match(/[A-Za-z]/g) || [];
    if (L3.length !== 3) return;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = s.cover && L3.indexOf(s.cover) >= 0 ? s.cover : '';
    var cx = 462, ty = 70, w = 164, h = 142, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 14]; spots[lf] = [cx - w * 0.2, bot - 18]; spots[rt] = [cx + w * 0.2, bot - 18];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - 17), y: r1(at[1] - 24), width: 34, height: 32, rx: 6 });
      else add(g, 'text', { class: 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    add(g, 'text', { class: 'ta', x: cx, y: 46, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 40, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 66, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }

  // ---- the side panel: the water-pipe analogy ----
  var PX0 = 362, PX1 = 534, PY0 = 72, PY1 = 316, NX0 = 410, NX1 = 486;
  function drawPipe(g, p, o, ask) {
    var lr = Math.log(cfg.R.max / cfg.R.min) || 1;
    var w = 3 + 12 * K.clamp(Math.log(cfg.R.max / p.R) / lr, 0, 1);   // the narrow pipe: narrower for more resistance
    var wide = 'M' + NX1 + ' ' + PY0 + 'H' + PX1 + 'V' + PY1 + 'H' + PX0 + 'V' + PY0 + 'H' + NX0;
    add(g, 'path', { class: 'pwall', d: wide, 'stroke-width': 24 });
    add(g, 'path', { class: 'pwall', d: 'M' + NX0 + ' ' + PY0 + 'H' + NX1, 'stroke-width': r1(w + 8) });
    add(g, 'path', { class: 'pwater', d: wide, 'stroke-width': 16 });
    add(g, 'path', { class: 'pwater', d: 'M' + (NX0 - 1) + ' ' + PY0 + 'H' + (NX1 + 1), 'stroke-width': r1(w) });
    add(g, 'text', { class: 'ta', x: (NX0 + NX1) / 2, y: 52, 'text-anchor': 'middle' }, 'narrow pipe');
    // The water: drops the same distance apart all round, moving the way the pump pushes.
    var per = 2 * (PX1 - PX0 + PY1 - PY0), n = Math.round(per / SPACING), wp = { segs: [], len: 0 };
    [[PX0, PY1, PX0, PY0], [PX0, PY0, PX1, PY0], [PX1, PY0, PX1, PY1], [PX1, PY1, PX0, PY1]].forEach(function (s) {
      var len = Math.hypot(s[2] - s[0], s[3] - s[1]);
      wp.segs.push({ a: [s[0], s[1]], b: [s[2], s[3]], s0: wp.len, len: len }); wp.len += len;
    });
    var my = 230, fm = p.meter === 'ammeter' || p.meter === 'both' || p.meter === 'ammeters', gauge = p.meter === 'voltmeter' || p.meter === 'both';
    for (var k = 0; k < n; k++) {
      var q = at(wp, wphase + k * wp.len / n);
      if (Math.abs(q.x - PX0) < 2 && Math.abs(q.y - my) < 22) continue;   // inside the pump
      if (fm && Math.abs(q.x - PX1) < 2 && Math.abs(q.y - my) < 17) continue;
      add(g, 'circle', { class: 'dot', cx: r1(q.x), cy: r1(q.y), r: 3.6 });
    }
    // The pump: it pushes the way conventional current goes from the cell.
    add(g, 'circle', { class: 'pump', cx: PX0, cy: my, r: 20 });
    var up = p.V >= 0 ? -1 : 1;
    add(g, 'path', { class: 'solid', d: 'M' + PX0 + ' ' + (my + 11 * up) + 'L' + (PX0 - 9) + ' ' + (my - 7 * up) + 'L' + (PX0 + 9) + ' ' + (my - 7 * up) + 'Z' });
    add(g, 'text', { class: 'ta', x: PX0 + 30, y: my + 6 }, 'pump');
    if (fm) {
      add(g, 'circle', { class: 'pump', cx: PX1, cy: my, r: 15 });
      for (var b = 0; b < 3; b++) {
        var an = rot + b * 2 * Math.PI / 3;
        add(g, 'line', { class: 'rotor', x1: PX1, y1: my, x2: r1(PX1 + 10 * Math.cos(an)), y2: r1(my + 10 * Math.sin(an)) });
      }
      add(g, 'text', { class: 'ta', x: PX1 - 24, y: 274, 'text-anchor': 'end' }, 'flow meter');
    }
    if (gauge) {
      var gx = (NX0 + NX1) / 2, gy = 136;
      add(g, 'path', { class: 'tube', d: 'M' + (gx - 18) + ' ' + gy + 'H' + (NX0 - 6) + 'V' + (PY0 + 12) });
      add(g, 'path', { class: 'tube', d: 'M' + (gx + 18) + ' ' + gy + 'H' + (NX1 + 6) + 'V' + (PY0 + 12) });
      add(g, 'circle', { class: 'pump', cx: gx, cy: gy, r: 18 });
      var frac = ask ? 0 : K.clamp(Math.abs(o.Vl) / Math.max(Math.abs(cfg.V.min), cfg.V.max), 0, 1), th = (-120 + 240 * frac) * Math.PI / 180;
      if (!ask) add(g, 'line', { class: 'needle', x1: gx, y1: gy, x2: r1(gx + 13 * Math.sin(th)), y2: r1(gy - 13 * Math.cos(th)) });
      add(g, 'text', { class: 'ta', x: gx, y: 182, 'text-anchor': 'middle' }, 'pressure gauge');
    }
  }

  // ---- the loop ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), g = geo(s, p), L = g.L, R = g.R, cx = g.cx;
    var meter = p.meter, load = p.load;
    // While a question is open the fuse holds (its blowing would hint at the answer); once it is
    // answered the surge shows, then the fuse goes SURGE seconds later.
    if (meter !== lastMeter || (wasAsking && !ask)) { lastMeter = meter; mclock = 0; }
    wasAsking = !!ask;
    var playing = !!(anim && anim.playing());
    var blown = meter === 'ammeter-parallel' && !ask && (!playing || mclock >= SURGE);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var side = add(svg, 'g', {}), back = add(svg, 'g', {}), wires = add(svg, 'g', {}), parts = add(svg, 'g', {}), moving = add(svg, 'g', {}), labels = add(svg, 'g', {});

    // The side panel.
    if (s.view === 'pipe') drawPipe(side, p, o, ask);
    else if (s.graph) drawGraph(side, p, o, ask);
    else if (s.triangle) drawTriangle(side, s);
    if (s.heat && s.heat !== 'glow') drawHeat(side, o, ask);

    // The load's ends on the top wire.
    var ends = load === 'lamp' ? [[cx - 16, cx + 16]] : load === 'diode' ? [[cx - 64, cx - 16], [cx + 12, cx + 34]] : [[cx - 34, cx + 34]];
    var two = meter === 'ammeters', ax2 = (L + ends[0][0]) / 2, swX = s.switch ? [cx + 62, cx + 100] : null, swOpen = p.sw === false;
    var ohm = meter === 'ohmmeter', amm = meter === 'ammeter' || meter === 'both' || two, volt = meter === 'voltmeter' || meter === 'both', par = meter === 'ammeter-parallel', above = volt || ohm;
    var warmth = s.heat && ask !== 'P' ? K.clamp(o.P / cfg.Pscale, 0, 1) : 0;

    // Heat: a glow behind the load, and wavy lines rising off it when nothing sits above.
    if (warmth > 0.002) {
      var a = Math.round((0.25 + 0.75 * warmth) * 100) / 100;
      if (load === 'lamp') add(back, 'circle', { class: 'glow', cx: cx, cy: T, r: 28, 'fill-opacity': a });
      else if (load === 'diode') add(back, 'circle', { class: 'glow', cx: cx + 23, cy: T, r: 22, 'fill-opacity': a });
      else add(back, 'rect', { class: 'glow', x: cx - 43, y: T - 20, width: 86, height: 40, rx: 10, 'fill-opacity': a });
      if (!above) {
        [-16, 0, 16].forEach(function (dx) {
          var x = cx + (load === 'diode' ? 23 : 0) + dx, y = T - 24;
          add(back, 'path', { class: 'heatw', d: 'M' + x + ' ' + y + 'c6 -5 -6 -9 0 -14s-6 -9 0 -14', 'stroke-opacity': a });
        });
        add(labels, 'text', { class: 'ta', x: cx + (load === 'diode' ? 23 : 0) + 30, y: T - 32 }, 'heat');
      }
    }

    // Wires: round the loop, broken where a part sits.
    var d = (ohm ? 'M' + L + ' ' + (MY - 16) : 'M' + L + ' ' + (MY - 6)) + 'V' + T;
    if (two) d += 'H' + (ax2 - 17) + 'M' + (ax2 + 17) + ' ' + T;
    ends.forEach(function (e) { d += 'H' + e[0] + 'M' + e[1] + ' ' + T; });
    if (swX) d += 'H' + swX[0] + 'M' + swX[1] + ' ' + T;
    d += 'H' + R + 'V' + (amm ? MY - 17 + 'M' + R + ' ' + (MY + 17) + 'V' + B : B) + 'H' + L + 'V' + (ohm ? MY + 16 : MY + 6);
    if (load === 'diode') d += 'M' + (cx - 16) + ' ' + T + 'H' + (cx + 12);
    add(wires, 'path', { class: 'wire', d: d });

    // The cell: the long thin plate is +, the short thick plate −. Turned round when V is below 0.
    var up = p.V >= 0;
    if (ohm) {
      add(parts, 'circle', { class: 'term', cx: L, cy: MY - 16, r: 4 });
      add(parts, 'circle', { class: 'term', cx: L, cy: MY + 16, r: 4 });
      add(labels, 'text', { class: 'tm', x: L + 16, y: MY + 6 }, 'supply out');
    } else {
      var yl = up ? MY - 6 : MY + 6, ys = up ? MY + 6 : MY - 6;
      add(parts, 'line', { class: 'plate', x1: L - 18, y1: yl, x2: L + 18, y2: yl, 'stroke-width': 2.4 });
      add(parts, 'line', { class: 'plate', x1: L - 9, y1: ys, x2: L + 9, y2: ys, 'stroke-width': 6 });
      add(labels, 'text', { class: 'tb', x: L - 24, y: up ? MY - 6 : MY + 16, 'text-anchor': 'end' }, '+');
      add(labels, 'text', { class: 'tb', x: L - 24, y: up ? MY + 16 : MY - 6, 'text-anchor': 'end' }, '−');
      var hideV = ask === 'V' && !volt;
      if (s.emf) add(labels, 'text', { class: 'ta', x: L + 24, y: MY - 12 }, 'EMF');
      if (hideV) askTag(labels, L + 58, MY + 12, 72, 'V = ?', 30);
      else add(labels, 'text', { class: 'tb', x: L + 24, y: MY + 8 }, si(Math.abs(p.V), 'V'));
    }

    // The load.
    if (load === 'lamp') {
      add(parts, 'circle', { class: 'res', cx: cx, cy: T, r: 16 });
      if (warmth > 0.002) add(parts, 'circle', { class: 'warm', cx: cx, cy: T, r: 15, 'fill-opacity': r1(warmth * 100) / 100 });
      add(parts, 'line', { class: 'lampx', x1: cx - 11.3, y1: T - 11.3, x2: cx + 11.3, y2: T + 11.3 });
      add(parts, 'line', { class: 'lampx', x1: cx - 11.3, y1: T + 11.3, x2: cx + 11.3, y2: T - 11.3 });
    } else {
      var rx0 = load === 'diode' ? cx - 64 : cx - 34, rw = load === 'diode' ? 48 : 68;
      add(parts, 'rect', { class: 'res', x: rx0, y: T - 11, width: rw, height: 22 });
      if (warmth > 0.002 && load !== 'diode') add(parts, 'rect', { class: 'warm', x: rx0 + 1.5, y: T - 9.5, width: rw - 3, height: 19, 'fill-opacity': r1(warmth * 100) / 100 });
      if (load === 'diode') {
        add(parts, 'path', { class: 'solid', d: 'M' + (cx + 12) + ' ' + (T - 12) + 'L' + (cx + 34) + ' ' + T + 'L' + (cx + 12) + ' ' + (T + 12) + 'Z' });
        add(parts, 'line', { class: 'plate', x1: cx + 34, y1: T - 13, x2: cx + 34, y2: T + 13, 'stroke-width': 3 });
      }
    }
    // Its label under it, or a "?" when the question asks for something with no home on the canvas.
    var homeless = ask && !printed(ask, p, s) && ask !== 'I' && ask !== 'V' && ask !== 'Q';
    if (homeless) askTag(labels, cx, T + 34, 84, ask + ' = ?');
    else if (load === 'lamp') {
      add(labels, 'text', { class: 't', x: cx, y: T + 38, 'text-anchor': 'middle' }, 'lamp');
      add(labels, 'text', { class: 'tm', x: cx, y: T + 58, 'text-anchor': 'middle' }, num(cfg.lamp.V) + ' V ' + num(cfg.lamp.W) + ' W');
    }
    else if (load === 'diode') {
      add(labels, 'text', { class: 't', x: cx - 40, y: T + 38, 'text-anchor': 'middle' }, si(p.R, 'Ω'));
      add(labels, 'text', { class: 't', x: cx + 23, y: T + 38, 'text-anchor': 'middle' }, 'diode');
    } else add(labels, 'text', { class: 't', x: cx, y: T + 38, 'text-anchor': 'middle' }, si(p.R, 'Ω'));

    // A switch on the top wire: open, its blade lifts and the current stops.
    if (swX) {
      add(parts, 'line', { class: 'wire', x1: swX[0], y1: T, x2: swOpen ? swX[0] + 33 : swX[1], y2: swOpen ? T - 19 : T });
      add(parts, 'circle', { class: 'term', cx: swX[0], cy: T, r: 3.5 });
      add(parts, 'circle', { class: 'term', cx: swX[1], cy: T, r: 3.5 });
      add(labels, 'text', { class: 'tm', x: (swX[0] + swX[1]) / 2, y: T + 38, 'text-anchor': 'middle' }, 'switch');
    }
    // Meters.
    if (two) {   // a second ammeter before the load, its display above it
      add(parts, 'circle', { class: 'meter', cx: ax2, cy: T, r: 17 });
      add(parts, 'text', { class: 'let', x: ax2, y: T + 7, 'text-anchor': 'middle' }, 'A');
      if (ask === 'I') askTag(labels, ax2, T - 42, 92, '?');
      else display(labels, ax2, T - 42, 92, si(o.I, 'A'));
    }
    if (amm) {   // in series on the right wire
      add(parts, 'circle', { class: 'meter', cx: R, cy: MY, r: 17 });
      add(parts, 'text', { class: 'let', x: R, y: MY + 7, 'text-anchor': 'middle' }, 'A');
      if (ask === 'I') askTag(labels, R - 84, MY, 104, '?');
      else display(labels, R - 84, MY, 104, si(o.I, 'A'));
    } else if (ask === 'I' && !par) askTag(labels, R - 70, MY, 96, 'I = ?');
    if (above) {   // across the load (or across the diode alone), on leads from above
      var span = load === 'lamp' ? [cx - 40, cx + 40] : load === 'diode' ? [cx + 2, cx + 46] : [cx - 52, cx + 52];
      var mx = (span[0] + span[1]) / 2, my2 = T - 50;
      add(wires, 'path', { class: 'lead', d: 'M' + span[0] + ' ' + T + 'V' + my2 + 'H' + (mx - 17) + 'M' + (mx + 17) + ' ' + my2 + 'H' + span[1] + 'V' + T });
      add(parts, 'circle', { class: 'node', cx: span[0], cy: T, r: 3.6 });
      add(parts, 'circle', { class: 'node', cx: span[1], cy: T, r: 3.6 });
      add(parts, 'circle', { class: 'meter', cx: mx, cy: my2, r: 17 });
      add(parts, 'text', { class: 'let', x: mx, y: my2 + 7, 'text-anchor': 'middle' }, ohm ? 'Ω' : 'V');
      var q = ohm ? 'R' : 'V';
      if (ask === q) askTag(labels, mx, 40, 116, '?');
      else display(labels, mx, 40, 116, (s.emf && !ohm ? 'p.d. ' : '') + (ohm ? si(o.Rl, 'Ω') : si(o.Vl, 'V')));
    }
    if (par) {   // an ammeter wrongly across the supply, its fuse in its lead
      var ax = L + 104, fy = MY - 44, by = MY + 44;
      var dl = 'M' + L + ' ' + fy + 'H' + (blown ? L + 49 : ax) + (blown ? 'M' + (L + 61) + ' ' + fy + 'H' + ax : '') + 'V' + (MY - 17) + 'M' + ax + ' ' + (MY + 17) + 'V' + by + 'H' + L;
      add(wires, 'path', { class: 'lead', d: dl });
      // IEC fuse: a box with the conductor through it; blown, the conductor is broken.
      add(parts, 'rect', { class: 'fuse' + (blown ? ' blown' : playing && !ask ? ' hot' : ''), x: L + 38, y: fy - 8, width: 34, height: 16, rx: 1 });
      if (!blown) add(parts, 'line', { class: 'lead', x1: L + 38, y1: fy, x2: L + 72, y2: fy });
      else { add(parts, 'line', { class: 'lead', x1: L + 38, y1: fy, x2: L + 49, y2: fy }); add(parts, 'line', { class: 'lead', x1: L + 61, y1: fy, x2: L + 72, y2: fy }); }
      add(parts, 'circle', { class: 'node', cx: L, cy: fy, r: 3.6 });
      add(parts, 'circle', { class: 'node', cx: L, cy: by, r: 3.6 });
      add(parts, 'circle', { class: 'meter', cx: ax, cy: MY, r: 17 });
      add(parts, 'text', { class: 'let', x: ax, y: MY + 7, 'text-anchor': 'middle' }, 'A');
      if (ask === 'I') askTag(labels, ax + 72, MY, 92, '?');
      else display(labels, ax + 72, MY, 92, blown ? si(0, 'A') : si(surgeOf(p.V), 'A'), !blown);
      if (blown) add(labels, 'text', { class: 'tw', x: cx, y: B + 38, 'text-anchor': 'middle' }, 'Fuse blown');
      add(labels, 'text', { class: 't', x: cx, y: B + 64, 'text-anchor': 'middle' },
        ask ? 'fuse ' + num(FUSE) + ' A' : si(Math.abs(p.V), 'V') + ' ÷ ' + num(RA) + ' Ω = ' + si(surgeOf(p.V), 'A') + ', fuse ' + num(FUSE) + ' A');
    }

    // The charges: the same distance apart all round the loop, drifting at a speed set by the current.
    var flow = s.flow || 'electron', path = pathOf(g), n = Math.round(path.len / SPACING);
    var hideAt = function (x, y) {
      if (Math.abs(x - L) < 3 && Math.abs(y - MY) < (ohm ? 18 : 12)) return true;
      if (amm && Math.abs(x - R) < 3 && Math.abs(y - MY) < 19) return true;
      if (Math.abs(y - T) < 3 && load === 'lamp' && Math.abs(x - cx) < 18) return true;
      if (Math.abs(y - T) < 3 && load === 'diode' && x > cx + 10 && x < cx + 36) return true;
      if (two && Math.abs(y - T) < 3 && Math.abs(x - ax2) < 19) return true;
      if (swX && swOpen && Math.abs(y - T) < 3 && x > swX[0] + 2 && x < swX[1] - 2) return true;
      return false;
    };
    if (flow === 'electron' || flow === 'both') {
      for (var k = 0; k < n; k++) {
        var c = at(path, phase + k * path.len / n);
        if (!hideAt(c.x, c.y)) electron(moving, c.x, c.y);
      }
    }
    var dirI = o.I > 0 ? 1 : o.I < 0 ? -1 : 0;
    if ((flow === 'conventional' || flow === 'both') && dirI) {
      var arrowAt = (two ? [] : [[(L + ends[0][0]) / 2, T]]).concat([[R, (MY + 18 + B) / 2], [cx + 64, B]]);
      arrowAt.forEach(function (xy) {
        var s0 = 0, best = Infinity;
        path.segs.forEach(function (sg) {   // the arrow's place along the loop, for its direction
          var t = K.clamp(((xy[0] - sg.a[0]) * (sg.b[0] - sg.a[0]) + (xy[1] - sg.a[1]) * (sg.b[1] - sg.a[1])) / (sg.len * sg.len), 0, 1);
          var dd = Math.hypot(sg.a[0] + t * (sg.b[0] - sg.a[0]) - xy[0], sg.a[1] + t * (sg.b[1] - sg.a[1]) - xy[1]);
          if (dd < best) { best = dd; s0 = sg.s0 + t * sg.len; }
        });
        var c2 = at(path, s0), ux = c2.dx * dirI, uy = c2.dy * dirI;
        add(moving, 'path', { class: 'arr', d: 'M' + r1(xy[0] + 8 * ux) + ' ' + r1(xy[1] + 8 * uy) + 'L' + r1(xy[0] - 6 * ux - 7 * uy) + ' ' + r1(xy[1] - 6 * uy + 7 * ux) + 'L' + r1(xy[0] - 6 * ux + 7 * uy) + ' ' + r1(xy[1] - 6 * uy - 7 * ux) + 'Z' });
      });
    }
    // What the dots and arrows are.
    var items = [];
    if (flow === 'electron' || flow === 'both') items.push('e');
    if ((flow === 'conventional' || flow === 'both') && dirI) items.push('c');
    var twoRows = items.length === 2 && g.side;
    if (items.length && !(par && twoRows)) {
      var lx = L + 18, ly = twoRows ? B - 44 : B - 22;
      items.forEach(function (it) {
        if (it === 'e') {
          electron(labels, lx + 6, ly - 5);
          add(labels, 'text', { class: 'tn', x: lx + 19, y: ly }, 'electrons');
          if (twoRows) ly += 22; else lx += 112;
        } else {
          add(labels, 'path', { class: 'arr', d: 'M' + (lx + 12) + ' ' + (ly - 5) + 'L' + lx + ' ' + (ly - 12) + 'L' + lx + ' ' + (ly + 2) + 'Z' });
          add(labels, 'text', { class: 'ta', x: lx + 18, y: ly }, g.side ? 'conventional current' : (items.length === 2 ? 'conventional current' : 'current'));
        }
      });
    }

    // The charge counter on the bottom wire: Q = It, from 0 whenever the current changes.
    if (s.counter && !par) {
      if (count.I !== o.I) { count.I = o.I; count.t = 0; }
      var tEnd = s.time != null ? +s.time : Infinity;
      // Answered: the count it asked for shows at once (never a wait of the whole time).
      if (askedQ && ask !== 'Q' && isFinite(tEnd)) count.t = tEnd;
      askedQ = ask === 'Q';
      var tShow = ask === 'Q' && isFinite(tEnd) ? tEnd : (!playing && isFinite(tEnd) ? tEnd : Math.min(count.t, tEnd));
      tShow = Math.floor(tShow * 10 + 1e-9) / 10;
      add(parts, 'line', { class: 'gate', x1: cx, y1: B - 15, x2: cx, y2: B + 15 });
      add(labels, 'text', { class: 'ta', x: cx, y: B + 38, 'text-anchor': 'middle' }, 'charge counter');
      if (ask === 'Q') { askTag(labels, cx - 46, B + 62, 56, '?'); add(labels, 'text', { class: 'tb', x: cx - 12, y: B + 68 }, 'C in ' + tenths(tShow)); }
      else add(labels, 'text', { class: 'tb', x: cx, y: B + 66, 'text-anchor': 'middle' }, si(Math.abs(o.I) * tShow, 'C') + ' in ' + tenths(tShow));
    }

    // What it says to a screen reader: the parts, and each reading the canvas is the home of.
    var words = 'A closed loop: a ' + (ohm ? 'gap where the cell was taken out' : si(Math.abs(p.V), 'V') + ' cell') + ', ' +
      (load === 'lamp' ? 'a filament lamp' : load === 'diode' ? 'a ' + si(p.R, 'Ω') + ' resistor and a diode' : 'a ' + si(p.R, 'Ω') + ' resistor') + ' on the top wire';
    if (swX) words += ', a switch, ' + (swOpen ? 'open' : 'closed');
    if (two) words += ', an ammeter before the load and one after it, reading the same';
    else if (amm) words += ', an ammeter in series' + (ask === 'I' ? ' (its reading is the question)' : ' reading ' + si(o.I, 'A'));
    if (volt) words += ', a voltmeter across the load' + (ask === 'V' ? ' (its reading is the question)' : ' reading ' + si(o.Vl, 'V'));
    if (ohm) words += ', an ohmmeter across the load' + (ask === 'R' ? ' (its reading is the question)' : ' reading ' + si(o.Rl, 'Ω'));
    if (par) words += ', an ammeter wrongly across the supply' + (blown ? ', its fuse blown' : '');
    words += '. ' + (o.I === 0 ? 'No current flows.' : (flow === 'none' ? '' : 'Charges drift round, the same number in every part of the loop.'));
    if (s.heat === 'glow') words += ' The load glows as it warms.';
    else if (s.heat) words += ' The load warms; a heat meter shows its power' + (ask === 'P' ? ' (the question).' : ', ' + si(o.P, 'W') + '.');
    if (s.view === 'pipe') words += ' Beside it, the same loop as water in a pipe, pushed by a pump through a narrow pipe.';
    else if (!s.graph && s.triangle) words += ' Beside it, the ' + String(s.triangle) + ' triangle' + (s.cover ? ' with ' + s.cover + ' covered.' : '.');
    else if (s.graph) words += ' Beside it, the load\'s current against its voltage' + (ask ? ', hidden until you answer.' : ', with a dot at this setting.');
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(p) {
    var s = S(), ask = askOf(), want = s.controls || ['V', 'R'];
    vis(cV, want.indexOf('V') >= 0 && ask !== 'V');
    vis(cR, want.indexOf('R') >= 0 && p.load !== 'lamp' && ask !== 'R' && ask !== 'G');
    vis(cLoad, want.indexOf('load') >= 0);
    vis(cMeter, want.indexOf('meter') >= 0);
    vis(cBurden, want.indexOf('burden') >= 0);
    vis(cSwitch, want.indexOf('switch') >= 0 && !!s.switch);
    var asked = s.readouts || [], any = false;
    [['Rl', 'R'], ['G', 'G']].forEach(function (x) {   // hidden, not taken off the page (the self-test wants every readout on it)
      var on = asked.indexOf(x[1]) >= 0 && !printed(x[1], p, s);
      RO[x[0]].el.style.display = on ? '' : 'none';
      any = any || on;
    });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      V: deep({ min: 0, max: 24, step: 0.5, value: 12 }, lesson.V),
      R: deep({ min: 1, max: 48, step: 1, value: 6 }, lesson.R),
      lamp: deep({ V: 12, W: 24 }, lesson.lamp),
    };
    cfg.Iref = Math.max(Math.abs(cfg.V.value) / cfg.R.value, 1e-3);
    cfg.Imax = lesson.Imax || niceUp(2 * cfg.Iref);
    cfg.Pscale = Math.max(Math.abs(cfg.V.min), cfg.V.max) * cfg.Imax;

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A closed loop with a cell and a load' });
    card.fig.appendChild(svg);
    cV = K.control({ id: 'V', label: 'Supply voltage V', min: cfg.V.min, max: cfg.V.max, step: cfg.V.step, value: cfg.V.value, unit: 'V', into: card.controls });
    cR = K.control({ id: 'R', label: 'Resistance R', min: cfg.R.min, max: cfg.R.max, step: cfg.R.step, value: cfg.R.value, unit: 'Ω', into: card.controls });
    cLoad = K.choice({ id: 'load', label: 'Load', options: [{ value: 'resistor', label: 'Resistor' }, { value: 'lamp', label: 'Lamp' }, { value: 'diode', label: 'Diode' }], value: 'resistor', into: card.controls });
    cMeter = K.choice({ id: 'meter', label: 'Meter', options: [{ value: 'none', label: 'None' }, { value: 'ammeter', label: 'Ammeter' }, { value: 'voltmeter', label: 'Voltmeter' }, { value: 'both', label: 'Both' }, { value: 'ammeters', label: 'Two ammeters' },
      { value: 'ohmmeter', label: 'Ohmmeter' }, { value: 'ammeter-parallel', label: 'Ammeter across supply' }], value: 'ammeter', into: card.controls });
    cBurden = K.toggle({ id: 'burden', label: 'Count the ammeter\'s own 0.1 Ω', value: false, into: card.controls });
    cSwitch = K.toggle({ id: 'sw', label: 'Switch closed', value: true, into: card.controls });
    [['Rl', 'Resistance R', 'Ω'], ['G', 'Conductance G', 'S']].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: function (v) { return si(v, x[2]); }, into: card.readouts });
    });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(p); draw(); });
    anim = K.anim({
      label: 'Play', autoplay: true, into: card.controls,
      step: function (dt) {
        if (!last) return;
        mclock += dt;
        if (!card.asking()) {
          var I = last.o.I, v = speedOf(I) * (I > 0 ? 1 : I < 0 ? -1 : 0);
          phase -= v * dt;   // electrons drift against the conventional direction
          wphase += v * dt;  // the water goes the way the pump pushes
          rot += v * dt / 12;
          count.t += dt;
        }
        draw();
      },
    });

    // Known answers, worked by hand.
    var base = { V: 12, R: 6, load: 'resistor', meter: 'ammeter', burden: false, sw: true };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    K.check('12 V across 6 Ω drives 2 A (V = IR) and makes 24 W of heat (P = VI)', function () { var o = at2(); return K.near(o.I, 2, 1e-9) && K.near(o.P, 24, 1e-9); });
    K.check('Twice the resistance lets half the current through; an open switch stops it', function () { return K.near(at2({ R: 12 }).I / at2().I, 0.5, 1e-12) && at2({ sw: false }).I === 0; });
    K.check('A 12 V 24 W lamp draws 2 A at 12 V; cold, an ohmmeter reads a fifteenth of its hot 6 Ω (0.4 Ω)', function () {
      return K.near(at2({ load: 'lamp' }).I, 2, 1e-9) && K.near(at2({ load: 'lamp', meter: 'ohmmeter' }).Rl, 0.4, 1e-9) && at2({ load: 'lamp', V: 6 }).I > 1;
    });
    K.check('A diode drops about 0.7 V once it conducts, and passes nothing the other way', function () {
      var f = at2({ load: 'diode' }), r = at2({ load: 'diode', V: -12 });
      return f.Vl > 0.6 && f.Vl < 0.8 && r.I === 0 && K.near(f.I, (12 - f.Vl) / 6, 1e-6);
    });
    K.check('An ammeter across 12 V passes 12 ÷ 0.1 = 120 A, far past its 10 A fuse; the ammeter\'s own 0.1 Ω in series reads 12 ÷ 6.1 = 1.97 A', function () {
      return K.near(surgeOf(12), 120, 1e-9) && surgeOf(12) > FUSE && K.near(at2({ burden: true }).I, 12 / 6.1, 1e-9) && at2({ meter: 'voltmeter', burden: true }).I === 2;
    });
  }

  function show(state) {
    state = state || {};
    if (!cV) return;
    if (state.V != null) cV.set(state.V, true);
    if (state.R != null) cR.set(state.R, true);
    cLoad.set(state.load || 'resistor', true);
    cMeter.set(state.meter || 'ammeter', true);
    cBurden.set(!!state.burden, true);
    cSwitch.set(state.switch !== 'open', true);
    count.t = 0; count.I = null; mclock = 0;
  }

  return { mount: mount, show: show };
})();
