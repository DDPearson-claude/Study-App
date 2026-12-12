/* ===== The single-phase motor: Module 10's canvas for lesson i7 (Electrical machines and drives) =====
   An end-on view of a small single-phase induction motor on 230 V, 50 Hz, drawn with two poles (Ns = 120 × 50 ÷ 2 =
   3000 rpm): a stator ring with the main winding's poles top and bottom (cat1) and the start winding's left and right
   (cat2, at right angles), and a squirrel-cage rotor with a mark. The field is a navy arrow from the centre: the main
   field (up and down) and the start field (left and right) added as arrows. Its tip leaves a fading trail, so the path
   it traces shows: a line with the start winding off, a narrow oval with split-phase (the start current 30° ahead), a
   circle with capacitor-start (90° ahead). Time is slowed 100 times: one supply cycle takes 2 s.
   "Show the two fields" draws the field as two thinner arrows added tip to tail, turning opposite ways at the
   synchronous speed: forward (cat3, anticlockwise, the way the start winding turns the field) and backward (cat4,
   clockwise). Off: equal (0.5 each); split-phase: 0.87 and 0.5; capacitor-start: 1 and none.
   The rotor: switched on with the start winding off, it stays still (the two pulls cancel); a push either way and it
   speeds up the way it was pushed. With a start winding it starts by itself; at 75% of its full speed of 2880 rpm
   (2160 rpm) the centrifugal switch opens, the start winding is cut out and it runs on the main winding alone.
   The run-up is slowed only while the start winding is in (a sixth of the pace on the main winding alone), so the
   capacitor-start circle shows for about 5 s (some two and a half turns of the field) and the split-phase oval for
   about 8 s before the switch opens; a push and the run on the main winding keep their pace. Picking another Start
   winding choice restarts the motor from rest (speed 0, switch closed), so every pick shows its own curves, field shape
   and run-up. The rotor is drawn small (radius 46) with its cage bars inside, so the tip's circle (radius 60) and the
   oval (long half-axis 82) run in the air gap, clear of the rotor's rim, inside the bore (84); the trail is drawn
   above the rotor. After a readout question ('N', 'sf', 'sb') is answered, the rotor is held at the step's speed for
   2 s, so the asked figure stays on the readout while he reads it, before it runs on.
   Beside it, one of: the torque from each field against rotor speed, −3000 to 3000 rpm (a sketch of the shape only,
   no values: each field's curve is the torque-slip shape, scaled by the square of that field's size; the total in
   navy, a dot where the rotor is), or a wiring sketch (the supply, the main winding, and the start winding in series
   with the centrifugal switch and, with capacitor-start, the capacitor).
   A second view, 'shaded', shows one pole of a shaded-pole motor: the main coil on the pole, a copper shading ring
   round a small part of its face, two bars for the field in the plain and the ringed part, and a marker under the face
   where the field is strongest, moving from the plain part to the ringed part each half cycle. Beside it the two
   parts' fields over one cycle, the ringed part's drawn 40° late (an example value).

   LESSON (optional `const LESSON = {...}`): none needed. Ns = 3000 rpm, full speed 2880 rpm, the switch at 75% of it,
   the split-phase lead 30°, the capacitor-start lead 90° and the shading delay 40° are the lesson's figures.

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'motor' (default) | 'shaded'
     controls   what Dan may use, any of: 'start' (Start winding: Off / Split-phase / Capacitor-start), 'two' (Show the
                two fields), 'power' (Switch on / Switch off), 'push' (two buttons: Push anticlockwise, Push clockwise:
                a spin of 600 rpm), 'play' (shaded view: Play / Pause) (default ['start', 'power'], shaded ['play']).
                A control the open question asks about is hidden until it is answered. Only the controls some step
                lists (or a view's default) are made.
     start      'off' (default) | 'split' | 'cap' on entering
     on         false: switched off on entering (no field, the rotor coasting) (default true: switched on)
     N          the rotor's speed on entering, rpm; positive anticlockwise (default 0: still). N: 2880 shows it running
                on the main winding alone (the centrifugal switch open)
     two        true: the field drawn as its two turning halves (forward and backward), with a key under the stator
     trail      false: no trail (default true)
     panel      'plot' (default) | 'wiring' | 'none'
     readouts   the card's readouts (default none): 'N' rotor speed (rpm), 'sf' slip to the forward field
                (Ns − N) ÷ Ns, 'sb' slip to the backward field (Ns + N) ÷ Ns (the speeds add: they go opposite ways).
                The canvas never prints these.
     ask        what the open question asks; time stops and its place shows "?":
                'shape' (the path the tip traces: the trail and the two fields hide) | 'turn' (which way the field
                turns: the trail and the caption hide) | 'sizes' (the two fields' sizes: the two arrows, the key's
                sizes and the plot's curves hide) | 'start' (does it start: the rotor's caption hides, and the plot
                shows its axes and a ? only: no curves, no dot)
                | 'N' | 'sf' | 'sb' (readouts) | shaded view: 'late' (which part peaks later: the waves' and bars'
                names hide) | 'peak' (which way the peak moves: the marker and its arrow hide)
   Fitting a laptop: one choice, the buttons and one row of readouts fit under the picture.
*/
const CANVAS = (function () {
  // ---- constants: the lesson's figures, and the sketch's shape ----
  var RAD = Math.PI / 180, TAU = 2 * Math.PI;
  var NS = 3000, NFULL = 2880, SWITCH = 0.75 * 2880, PUSH = 600;   // rpm: synchronous, full speed, the switch, a push
  var LEAD = { off: 0, split: 30, cap: 90 }, SHADE = 40;           // degrees: the start current's lead; the ring's delay
  var CYCLE = 2;                                                   // seconds a supply cycle takes on screen (slowed 100 times)
  var SM = 0.15;                                                   // the torque-slip shape's breakdown slip (shape only)
  var GAIN = 6000;                                                 // rpm a second per unit of spare torque (the run-up's pace only)
  var SLOW = 6;                                                    // while the start winding is in, the run-up goes 6 times slower
  var HOLD = 2;                                                    // seconds the rotor is held after a readout question is answered
  var CX = 132, CY = 146, RO = 108, RI = 84, RR = 46, UF = 60, NBAR = 16;

  var card, svg, C = {}, RO_ = {}, powerBtn = null, pushA = null, pushC = null, playBtn = null, anim, row = null;
  var vals = { start: 'off', two: false };
  var wt = 0, N = 0, on = true, cut = false, rAng = -Math.PI / 2, playing = true, lastShown = {}, hold = 0, wasAsking = false;
  var LOADC = 0;   // the load's torque at speed: fixed below so it runs at exactly 2880 rpm on the main winding

  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function pt(a, r) { return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; }
  function poly(g, cls, pts, extra) { if (pts.length > 1) { var a = { class: cls, points: pts.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') }; Object.keys(extra || {}).forEach(function (k) { a[k] = extra[k]; }); add(g, 'polyline', a); } }
  function askTag(g, x, y, w, text, h) {
    h = h || 34;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 7), 'text-anchor': 'middle' }, text);
  }
  function arrowXY(g, x0, y0, x1, y1, cls, head) {
    var len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 3) return;
    head = Math.min(head || 12, len * 0.7);
    var ux = (x1 - x0) / len, uy = (y1 - y0) / len, bx = x1 - ux * head, by = y1 - uy * head, w = head * 0.55;
    add(g, 'line', { class: 'a' + cls, x1: r1(x0), y1: r1(y0), x2: r1(bx + ux * 1.5), y2: r1(by + uy * 1.5) });
    add(g, 'path', { class: 'h' + cls, d: 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
  }

  // Round shapes as fine polygons (5° facets, too small to see): the kit's self-test reads a polygon's points
  // directly, while it samples a path or circle point by point on every look (slow for a picture redrawn each frame).
  function ringPts(cx, cy, r, a0, a1, n) { var o = []; for (var k = 0; k <= n; k++) { var a = a0 + (a1 - a0) * k / n; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; }
  function ptsStr(pts) { return pts.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  function disc(g, cls, cx, cy, r) { return add(g, 'polygon', { class: cls, points: ptsStr(ringPts(cx, cy, r, 0, 2 * Math.PI, Math.max(12, Math.round(r / 1.5))).slice(0, -1)) }); }
  // ---- the model ----
  function startOf() { return on && !cut ? vals.start : 'off'; }   // the start winding in circuit, if it is
  // The field (x to the right, y up) at electrical angle w: the start field a × cos(w + lead), the main field cos(w).
  function fieldAt(w, st) { var a = st === 'off' ? 0 : 1, l = LEAD[st] * RAD; return [a * Math.cos(w + l), Math.cos(w)]; }
  // Its two turning halves: forward F e^(jw) (anticlockwise) and backward B e^(−jw) (clockwise), as complex numbers [re, im].
  function halves(st) {
    var a = st === 'off' ? 0 : 1, l = LEAD[st] * RAD;
    return { F: [a * Math.cos(l) / 2, (a * Math.sin(l) + 1) / 2], B: [a * Math.cos(l) / 2, (1 - a * Math.sin(l)) / 2] };
  }
  function mag(z) { return Math.hypot(z[0], z[1]); }
  function T1(s) { return s <= 0 ? 0 : 2 / (s / SM + SM / s); }   // one turning field's torque at slip s (shape only)
  function torque(n, st) {   // the total, anticlockwise positive: the forward field's pull less the backward field's
    if (!on) return 0;
    var h = halves(st), f = mag(h.F), b = mag(h.B);
    return f * f * T1((NS - n) / NS) - b * b * T1((NS + n) / NS);
  }
  function loadT(n) { return LOADC * (n / NS) * Math.abs(n / NS); }
  LOADC = torque.call(null, NFULL, 'off') / Math.pow(NFULL / NS, 2);   // on the main winding alone it settles at 2880 rpm
  function slips(n) { return { sf: (NS - n) / NS, sb: (NS + n) / NS }; }
  function advance(dt) {   // the rotor's speed, in small steps
    var k = Math.max(1, Math.ceil(dt / 0.01)), h = dt / k;
    for (var i = 0; i < k; i++) {
      var st = startOf(), net = torque(N, st) - loadT(N);
      if (!on) net = -loadT(N) - Math.sign(N) * 0.004;   // switched off: it coasts to a stop
      var n2 = N + (st !== 'off' ? GAIN / SLOW : GAIN) * net * h;   // slowed while the start winding is in, so its field shape can be watched
      if (!on && N !== 0 && Math.sign(n2) !== Math.sign(N)) n2 = 0;
      N = n2;
      if (!cut && on && Math.abs(N) >= SWITCH) cut = true;          // the centrifugal switch opens
      if (cut && Math.abs(N) < SWITCH * 0.97) cut = false;          // and closes again as it slows
    }
  }

  // ---- drawing: the motor view ----
  function block(g, a, cls) {
    var half = 22 * RAD, r0 = RI + 3, r1_ = RO - 4;
    add(g, 'polygon', { class: cls, points: ptsStr(ringPts(CX, CY, r0, a - half, a + half, 9).concat(ringPts(CX, CY, r1_, a + half, a - half, 9))) });
  }
  function ring(g) { disc(g, 'ring', CX, CY, RO); disc(g, 'bore', CX, CY, RI); }
  function cage(g, ra) {
    disc(g, 'rotor', CX, CY, RR);
    disc(g, 'endring', CX, CY, RR - 10);
    for (var k = 0; k < NBAR; k++) { var q = pt(ra + k * TAU / NBAR, RR - 10); add(g, 'circle', { class: 'bar', cx: r1(q[0]), cy: r1(q[1]), r: 4.5 }); }
    var m0 = pt(ra + Math.PI / NBAR, 10), m1 = pt(ra + Math.PI / NBAR, RR - 18);
    add(g, 'line', { class: 'mark', x1: r1(m0[0]), y1: r1(m0[1]), x2: r1(m1[0]), y2: r1(m1[1]) });
    add(g, 'circle', { class: 'shaft', cx: CX, cy: CY, r: 7 });
  }
  function scr(v) { return [CX + UF * v[0], CY - UF * v[1]]; }   // a field (x right, y up) to the screen
  function drawMotor(g, s, ask) {
    var st = startOf(), back = add(g, 'g', {}), mid = add(g, 'g', {}), labs = add(g, 'g', {});
    ring(back);
    block(back, -Math.PI / 2, 'c1'); block(back, Math.PI / 2, 'c1');
    block(back, 0, 'c2'); block(back, Math.PI, 'c2');
    add(labs, 'text', { class: 'tp1', x: CX + 30, y: CY - RO - 6 }, 'main');
    var stLab = vals.start === 'off' ? 'start: off' : !on ? 'start' : cut ? 'start: cut out' : 'start';
    add(labs, 'text', { class: 'tp2', x: CX + RO + 6, y: CY - 34 }, stLab.split(': ')[0]);
    if (stLab.indexOf(': ') > 0) add(labs, 'text', { class: 'tp2', x: CX + RO + 6, y: CY - 14 }, stLab.split(': ')[1]);
    cage(back, rAng);
    var hideTrail = ask === 'shape' || ask === 'turn', hideTwo = ask === 'shape' || ask === 'sizes';
    if (on) {
      // The trail: where the tip was over most of the last cycle, fading with age.
      if (s.trail !== false && !hideTrail) {
        var n = 28, span = 0.92 * TAU;
        for (var k = 0; k < n; k++) {
          var w0 = wt - span * (k + 1) / n, w1 = wt - span * k / n, a = scr(fieldAt(w0, st)), b = scr(fieldAt(w1, st));
          if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.3) continue;
          add(mid, 'line', { class: 'trail', x1: r1(a[0]), y1: r1(a[1]), x2: r1(b[0]), y2: r1(b[1]), 'stroke-opacity': r1((1 - k / n) * 85 + 10) / 100 });
        }
      }
      var tip = scr(fieldAt(wt, st));
      if (s.two && !hideTwo) {
        var h = halves(st), c = Math.cos(wt), sn = Math.sin(wt);
        var f = [h.F[0] * c - h.F[1] * sn, h.F[0] * sn + h.F[1] * c], b2 = [h.B[0] * c + h.B[1] * sn, -h.B[0] * sn + h.B[1] * c];
        var fe = scr(f);
        arrowXY(mid, CX, CY, fe[0], fe[1], '3', 11);
        arrowXY(mid, fe[0], fe[1], fe[0] + UF * b2[0], fe[1] - UF * b2[1], '4', 11);
      } else arrowXY(mid, CX, CY, tip[0], tip[1], 'N', 15);
    }
    var cy = CY + RO + 30, bottom = cy + 12;
    if (ask === 'start') askTag(labs, CX, cy - 6, 44, '?', 30);
    else {
      var t = !on ? (Math.abs(N) > 1 ? 'switched off: coasting' : 'switched off') : Math.abs(N) < 1 ? 'rotor still' : 'rotor turns ' + (N > 0 ? 'anticlockwise' : 'clockwise');
      add(labs, 'text', { class: 'ta', x: CX, y: cy, 'text-anchor': 'middle' }, t);
    }
    if (s.two && on) {
      var hh = halves(st), sz = function (z) { return String(+mag(z).toFixed(2)); };
      add(labs, 'line', { class: 'a3', x1: 14, y1: cy + 21, x2: 36, y2: cy + 21 });
      add(labs, 'text', { class: 'tp3', x: 42, y: cy + 26 }, 'forward' + (ask === 'sizes' ? '' : ' ' + sz(hh.F)));
      add(labs, 'line', { class: 'a4', x1: 138, y1: cy + 21, x2: 160, y2: cy + 21 });
      add(labs, 'text', { class: 'tp4', x: 166, y: cy + 26 }, 'backward' + (ask === 'sizes' ? '' : ' ' + sz(hh.B)));
      if (ask === 'sizes') askTag(labs, 274, cy + 20, 30, '?', 26);
      bottom = cy + 36;
    }
    var panel = s.panel || 'plot';
    if (panel === 'plot') bottom = Math.max(bottom, drawPlot(g, st, ask));
    else if (panel === 'wiring') bottom = Math.max(bottom, drawWiring(g, st));
    return bottom;
  }
  var PX0 = 314, PX1 = 548, PY = 150, PH = 92;
  function drawPlot(g, st, ask) {
    var h = halves(on ? st : 'off'), f = mag(h.F), b = mag(h.B);
    var tf = function (n) { return f * f * T1((NS - n) / NS); }, tb = function (n) { return -b * b * T1((NS + n) / NS); };
    var top = Math.max(f * f, b * b, 0.05), xs = function (n) { return PX0 + (PX1 - PX0) * (n + NS) / (2 * NS); }, ys = function (T) { return PY - PH * T / top; };
    add(g, 'text', { class: 'ta', x: PX0 - 6, y: 34 }, 'torque (a sketch)');
    var cv = add(g, 'g', {});   // the lines the labels keep clear of
    add(cv, 'line', { class: 'zero', x1: PX0, y1: PY, x2: PX1, y2: PY });
    add(cv, 'line', { class: 'axis', x1: xs(0), y1: PY - PH - 8, x2: xs(0), y2: PY + PH + 8 });
    [[-NS, '−3000', 'start'], [0, '0', 'middle'], [NS, '3000', 'end']].forEach(function (x) { add(g, 'text', { class: 'tm', x: r1(xs(x[0]) + (x[2] === 'start' ? -4 : x[2] === 'end' ? 4 : 0)), y: PY + PH + 26, 'text-anchor': x[2] }, x[1]); });
    add(g, 'text', { class: 'tm', x: (PX0 + PX1) / 2, y: PY + PH + 48, 'text-anchor': 'middle' }, 'rotor speed (rpm)');
    var bottom = PY + PH + 54;
    if (!on) { add(g, 'text', { class: 'tm', x: r1(xs(-NS / 2)), y: PY - 20, 'text-anchor': 'middle' }, 'switched off'); return bottom; }
    if (ask === 'sizes' || ask === 'start') { askTag(g, (PX0 + PX1) / 2, PY - 46, 44, '?'); return bottom; }   // the curves would answer it
    var pf = [], pb = [], ps = [];
    for (var k = 0; k <= 120; k++) { var n = -NS + 2 * NS * k / 120; pf.push([xs(n), ys(tf(n))]); pb.push([xs(n), ys(tb(n))]); ps.push([xs(n), ys(tf(n) + tb(n))]); }
    if (f > 1e-6) poly(cv, 'w3', pf);
    if (b > 1e-6) poly(cv, 'w4', pb);
    poly(cv, 'curve', ps);
    // Names in the clear corners: forward top right, backward bottom left, the total under the zero line on the right.
    if (f > 1e-6) add(g, 'text', { class: 'tp3', x: r1(xs(NS * 0.12)), y: PY - PH + 4 }, 'forward');
    if (b > 1e-6) add(g, 'text', { class: 'tp4', x: r1(xs(-NS * 0.12)), y: PY + PH + 4, 'text-anchor': 'end' }, 'backward');
    add(g, 'text', { class: 'tn', x: r1(xs(NS * 0.5)), y: PY + 54, 'text-anchor': 'middle' }, 'total');
    if (ask !== 'start') add(g, 'circle', { class: 'opt', cx: r1(xs(K.clamp(N, -NS, NS))), cy: r1(ys(tf(N) + tb(N))), r: 6.5 });
    return bottom;
  }
  function hump(g, x, y0, n) {   // a winding (IEC): n half-circle humps down a vertical line from y0
    var d = 'M' + x + ' ' + y0;
    for (var k = 0; k < n; k++) d += 'a6 6 0 0 1 0 12';
    add(g, 'path', { class: 'hump', d: d });
    return y0 + 12 * n;
  }
  function drawWiring(g, st) {
    var X0 = 316, XM = 340, XS = 528, T = 40, B = 184, cap = vals.start === 'cap', has = vals.start !== 'off', open = cut;   // the switch is closed at rest and opens only at speed
    add(g, 'circle', { class: 'term', cx: X0, cy: T, r: 4 }); add(g, 'circle', { class: 'term', cx: X0, cy: B, r: 4 });
    add(g, 'text', { class: 'tb', x: X0 - 8, y: T + 5, 'text-anchor': 'end' }, 'L');
    add(g, 'text', { class: 'tb', x: X0 - 8, y: B + 5, 'text-anchor': 'end' }, 'N');
    add(g, 'path', { class: 'wire', d: 'M' + (X0 + 4) + ' ' + T + 'H' + (has ? XS : XM) + 'M' + (X0 + 4) + ' ' + B + 'H' + (has ? XS : XM) });
    // The main winding.
    var mid = (T + B) / 2, y = mid - 24;
    add(g, 'path', { class: 'wire', d: 'M' + XM + ' ' + T + 'V' + y });
    var ye = hump(g, XM, y, 4);
    add(g, 'path', { class: 'wire', d: 'M' + XM + ' ' + ye + 'V' + B });
    add(g, 'text', { class: 'tp1', x: XM + 14, y: mid + 5 }, 'main');
    add(g, 'text', { class: 'tm', x: (XM + XS) / 2 + 10, y: B + 26, 'text-anchor': 'middle' }, '230 V, 50 Hz');
    if (!has) { add(g, 'text', { class: 'tm', x: XM + 70, y: T + 40 }, 'no start winding'); return B + 32; }
    // The start winding: the centrifugal switch, the capacitor (capacitor-start) and the winding, in series.
    var sw0 = T + 18, sw1 = T + 44;
    add(g, 'path', { class: 'wire', d: 'M' + XS + ' ' + T + 'V' + sw0 });
    add(g, 'circle', { class: 'term', cx: XS, cy: sw0 + 3, r: 3.5 }); add(g, 'circle', { class: 'term', cx: XS, cy: sw1, r: 3.5 });
    add(g, 'line', { class: 'blade', x1: XS, y1: sw0 + 6, x2: open ? XS + 16 : XS, y2: open ? sw1 - 4 : sw1 - 3 });
    add(g, 'text', { class: 't', x: XS - 12, y: sw0 + 12, 'text-anchor': 'end' }, 'centrifugal');
    add(g, 'text', { class: 't', x: XS - 12, y: sw0 + 32, 'text-anchor': 'end' }, 'switch' + (open ? ': open' : ''));
    var yc = sw1 + 3;
    if (cap) {
      add(g, 'path', { class: 'wire', d: 'M' + XS + ' ' + yc + 'V' + (yc + 14) });
      add(g, 'line', { class: 'plate', x1: XS - 12, y1: yc + 14, x2: XS + 12, y2: yc + 14 });
      add(g, 'line', { class: 'plate', x1: XS - 12, y1: yc + 22, x2: XS + 12, y2: yc + 22 });
      add(g, 'text', { class: 't', x: XS - 18, y: yc + 24, 'text-anchor': 'end' }, 'capacitor');
      yc += 22;
    }
    add(g, 'path', { class: 'wire', d: 'M' + XS + ' ' + yc + 'V' + (yc + 8) });
    var ye2 = hump(g, XS, yc + 8, 3);
    add(g, 'path', { class: 'wire', d: 'M' + XS + ' ' + ye2 + 'V' + B });
    add(g, 'text', { class: 'tp2', x: XS - 12, y: ye2 - 12, 'text-anchor': 'end' }, 'start');
    return B + 32;
  }

  // ---- drawing: the shaded-pole view ----
  function drawShaded(g, s, ask) {
    var labs = add(g, 'g', {}), plainB = Math.cos(wt), ringB = Math.cos(wt - SHADE * RAD);
    var XA = 52, XB = 232, XR = 186, FT = 170, FB = 190;   // the pole face: plain part XA to XR, ringed part XR to XB
    add(g, 'path', { class: 'iron', d: 'M' + 92 + ' 30H' + 192 + 'V' + FT + 'H' + XB + 'V' + FB + 'H' + XA + 'V' + FT + 'H92Z' });
    add(g, 'rect', { class: 'c1', x: 70, y: 70, width: 22, height: 70, rx: 3 });
    add(g, 'rect', { class: 'c1', x: 192, y: 70, width: 22, height: 70, rx: 3 });
    add(g, 'text', { class: 'tp1', x: 64, y: 110, 'text-anchor': 'end' }, 'main');
    add(g, 'text', { class: 'tp1', x: 64, y: 130, 'text-anchor': 'end' }, 'coil');
    add(g, 'path', { class: 'copper', d: 'M' + (XR + 3) + ' ' + (FT - 6) + 'H' + (XB - 3) + 'V' + (FB - 3) + 'H' + (XR + 3) + 'Z' });
    add(g, 'line', { class: 'axis', x1: XB - 4, y1: FB + 2, x2: 242, y2: FB + 16 });
    add(g, 'text', { class: 't', x: 244, y: FB + 26 }, 'shading');
    add(g, 'text', { class: 't', x: 244, y: FB + 46 }, 'ring');
    // The two bars: the field crossing the gap under each part, up for one way, down for the other.
    var base = 262, HB = 42, xp = (XA + XR) / 2, xr = (XR + XB) / 2;
    add(g, 'line', { class: 'zero', x1: XA - 10, y1: base, x2: XB + 10, y2: base });
    [[xp, plainB, 'b1'], [xr, ringB, 'b2']].forEach(function (x) {
      var hgt = HB * x[1];
      add(g, 'rect', { class: x[2], x: x[0] - 15, y: r1(Math.min(base, base - hgt)), width: 30, height: r1(Math.max(0.5, Math.abs(hgt))), rx: 2 });
    });
    var hideNames = ask === 'late';
    add(g, 'text', { class: 'tp1', x: xp, y: base + HB + 26, 'text-anchor': 'middle' }, hideNames ? 'part A' : 'plain part');
    add(g, 'text', { class: 'tp2', x: xr + 18, y: base + HB + 26, 'text-anchor': 'middle' }, hideNames ? 'part B' : 'ringed');
    // Where the field is strongest: between the two parts, weighted by each part's field.
    if (ask !== 'peak') {
      var wp = Math.abs(plainB), wr = Math.abs(ringB), xc = (xp * wp + xr * wr) / Math.max(wp + wr, 1e-9);
      add(g, 'path', { class: 'peak', d: 'M' + r1(xc) + ' ' + (FB + 4) + 'l-8 12h16z' });
      add(g, 'text', { class: 'tn', x: XA - 6, y: FB + 16, 'text-anchor': 'end' }, 'peak');
    } else askTag(labs, (XA + XB) / 2, FB + 22, 44, '?', 28);
    // The two parts' fields over one cycle, the ringed part's 40° late.
    var WX0 = 312, WX1 = 548, WY = 150, WA = 64, xs = function (d) { return WX0 + (WX1 - WX0) * d / 360; };
    add(g, 'text', { class: 'ta', x: WX0 - 6, y: 34 }, 'field in each part');
    add(g, 'line', { class: 'zero', x1: WX0, y1: WY, x2: WX1, y2: WY });
    var pa = [], pr = [];
    for (var d = 0; d <= 360; d += 4) { pa.push([xs(d), WY - WA * Math.cos(d * RAD)]); pr.push([xs(d), WY - WA * Math.cos((d - SHADE) * RAD)]); }
    poly(g, 'w1', pa); poly(g, 'w2', pr);
    var dc = ((wt / RAD) % 360 + 360) % 360;
    add(g, 'line', { class: 'cursor', x1: r1(xs(dc)), y1: WY - WA - 6, x2: r1(xs(dc)), y2: WY + WA + 6 });
    add(g, 'circle', { class: 'pen1', cx: r1(xs(dc)), cy: r1(WY - WA * plainB), r: 5 });
    add(g, 'circle', { class: 'pen2', cx: r1(xs(dc)), cy: r1(WY - WA * ringB), r: 5 });
    add(g, 'text', { class: 'tp1', x: r1(xs(0) + 4), y: WY - WA - 10 }, hideNames ? 'A' : 'plain');
    add(g, 'text', { class: 'tp2', x: r1(xs(SHADE) + 4), y: WY - WA - 30 }, hideNames ? 'B' : 'ringed');
    add(g, 'text', { class: 'tm', x: (WX0 + WX1) / 2, y: WY + WA + 28, 'text-anchor': 'middle' }, 'one cycle');
    add(g, 'text', { class: 'tm', x: (WX0 + WX1) / 2, y: WY + WA + 52, 'text-anchor': 'middle' }, hideNames ? 'one part peaks later' : 'ringed: 40° late, an example');
    return Math.max(base + HB + 32, WY + WA + 58);
  }

  // ---- the whole picture ----
  function draw() {
    if (!svg) return;
    var s = S(), ask = askOf();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {}), bottom, words;
    if (s.view === 'shaded') {
      bottom = drawShaded(g, s, ask);
      words = 'One pole of a shaded-pole motor: a copper ring round a small part of its face. Two bars show the field in the plain and the ringed part; the ringed part peaks later, so the strongest field moves across the pole.';
    } else {
      bottom = drawMotor(g, s, ask);
      var st = startOf();
      words = 'A single-phase motor end-on, main winding top and bottom, start winding left and right. ' + (!on ? 'It is switched off.' : st === 'off' ? 'Only the main winding is in: the field swings up and down on one line.' :
        st === 'split' ? 'Split-phase: the field turns unevenly, its tip tracing an oval.' : 'Capacitor-start: the field turns evenly, its tip tracing a circle.') +
        (Math.abs(N) > 1 ? ' The rotor turns ' + (N > 0 ? 'anticlockwise.' : 'clockwise.') : ' The rotor is still.');
    }
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(bottom + 6));
    svg.setAttribute('aria-label', words);
  }
  function readouts() {
    var sl = slips(N), want = S().readouts || [];
    var shown = { N: Math.abs(N), sf: sl.sf, sb: sl.sb };
    Object.keys(RO_).forEach(function (id) {
      var v = shown[id], r = id === 'N' ? Math.round(v) : Math.round(v * 1000) / 1000;
      if (lastShown[id] !== r) { lastShown[id] = r; RO_[id].set(r); }
      RO_[id].el.style.display = want.indexOf(id) >= 0 ? '' : 'none';
    });
    card.readouts.style.display = want.length ? '' : 'none';
  }

  // ---- what the card shows around the canvas ----
  function vis(el, x) { if (el) el.style.display = x ? '' : 'none'; }
  function want(s) { return s.controls || (s.view === 'shaded' ? ['play'] : ['start', 'power']); }
  function arrange() {
    var s = S(), ask = askOf(), w = want(s), motor = s.view !== 'shaded';
    vis(C.start && C.start.el, motor && w.indexOf('start') >= 0 && ask !== 'shape' && ask !== 'sizes' && ask !== 'start');
    vis(C.two && C.two.el, motor && w.indexOf('two') >= 0 && ask !== 'sizes');
    vis(powerBtn && powerBtn.el, motor && w.indexOf('power') >= 0 && ask !== 'start');
    vis(pushA && pushA.el, motor && w.indexOf('push') >= 0 && ask !== 'start');
    vis(pushC && pushC.el, motor && w.indexOf('push') >= 0 && ask !== 'start');
    vis(playBtn && playBtn.el, !motor && w.indexOf('play') >= 0);
    if (row) vis(row, [powerBtn, pushA, pushC].some(function (b) { return b && b.el.style.display !== 'none'; }));
    if (powerBtn) powerBtn.setLabel(on ? 'Switch off' : 'Switch on');
    if (playBtn) playBtn.setLabel(playing ? 'Pause' : 'Play');
  }

  function mount(c) {
    card = c;
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 320', width: '100%', role: 'img', 'aria-label': 'A single-phase motor' });
    card.fig.appendChild(svg);
    var used = {}, list = typeof STEPS !== 'undefined' && Array.isArray(STEPS) ? STEPS : [];
    list.forEach(function (d) { want((d && d.state) || {}).forEach(function (id) { used[id] = true; }); });
    var into = card.controls;
    if (used.power || used.push) { row = K.el('div', { class: 'sp-row' }); }   // the motor's buttons share one wrapping row
    if (used.start) C.start = K.choice({ id: 'start', label: 'Start winding', options: [{ value: 'off', label: 'Off' }, { value: 'split', label: 'Split-phase' }, { value: 'cap', label: 'Capacitor-start' }], value: 'off', into: into });
    if (used.two) C.two = K.toggle({ id: 'two', label: 'Show the two fields', value: false, into: into });
    if (row) into.appendChild(row);
    if (used.power) powerBtn = K.button({ label: 'Switch off', into: row, press: function () { if (card.asking()) return; on = !on; if (on && Math.abs(N) < SWITCH) cut = false; arrange(); draw(); } });
    if (used.push) {
      pushA = K.button({ label: 'Push anticlockwise', secondary: true, into: row, press: function () { if (card.asking()) return; N = Math.max(N, PUSH); draw(); } });
      pushC = K.button({ label: 'Push clockwise', secondary: true, into: row, press: function () { if (card.asking()) return; N = Math.min(N, -PUSH); draw(); } });
    }
    if (used.play) playBtn = K.button({ label: 'Pause', secondary: true, into: into, press: function () { if (card.asking()) return; playing = !playing; arrange(); } });
    RO_.N = K.readout({ id: 'N', label: 'Rotor speed', fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' rpm'; }, into: card.readouts });
    RO_.sf = K.readout({ id: 'sf', label: 'Slip, forward field', fmt: function (v) { return String(+(+v).toFixed(2)); }, into: card.readouts });
    RO_.sb = K.readout({ id: 'sb', label: 'Slip, backward field', fmt: function (v) { return String(+(+v).toFixed(2)); }, into: card.readouts });
    K.model(function () { return { Ns: NS }; });
    K.update(function (p) {
      if (C.start && p.start !== vals.start) { N = 0; cut = false; hold = 0; }   // a new pick restarts the motor from rest
      if (C.start) vals.start = p.start;
      if (C.two) vals.two = !!p.two;
      arrange(); readouts(); draw();
    });
    anim = K.anim({
      button: false, autoplay: true,
      step: function (dt) {
        var s = S(), asking = card.asking();
        if (wasAsking && !asking && /^(N|sf|sb)$/.test(String(s.ask || ''))) hold = HOLD;   // keep the asked figure on the readout a moment
        wasAsking = asking;
        if (!asking && (s.view !== 'shaded' || playing)) {
          wt += TAU * dt / CYCLE;
          if (hold > 0) hold -= dt;
          else if (s.view !== 'shaded') advance(dt);
          if (s.view !== 'shaded') rAng -= TAU * dt / CYCLE * (N / NS);   // anticlockwise on screen for N > 0
        }
        readouts(); draw();
      },
    });

    // Known answers, worked by hand.
    var onAll = function (st, fn) { return K.linspace(0, TAU, 73).every(function (w) { return fn(fieldAt(w, st)); }); };
    K.check('Ns = 120 × 50 ÷ 2 = 3000 rpm; at 2880 rpm the slips are (3000 − 2880) ÷ 3000 = 0.04 and (3000 + 2880) ÷ 3000 = 1.96; at standstill both are 1; a four-pole motor at 1425 rpm: 0.05 and 1.95', function () {
      var a = slips(2880), b = slips(0), c = { sf: (1500 - 1425) / 1500, sb: (1500 + 1425) / 1500 };
      return 120 * 50 / 2 === NS && K.near(a.sf, 0.04, 1e-12) && K.near(a.sb, 1.96, 1e-12) && b.sf === 1 && b.sb === 1 && K.near(c.sf, 0.05, 1e-12) && K.near(c.sb, 1.95, 1e-12);
    });
    K.check('The main winding alone: the tip stays on one up-and-down line, and the two halves are equal (0.5 each); capacitor-start (90°): the tip stays on a circle and the backward half is gone; split-phase (30°): 0.87 forward, 0.5 backward', function () {
      var h0 = halves('off'), h9 = halves('cap'), h3 = halves('split');
      return onAll('off', function (v) { return Math.abs(v[0]) < 1e-12; }) && onAll('cap', function (v) { return K.near(Math.hypot(v[0], v[1]), 1, 1e-9); }) &&
        K.near(mag(h0.F), 0.5, 1e-12) && K.near(mag(h0.B), 0.5, 1e-12) && K.near(mag(h9.F), 1, 1e-12) && mag(h9.B) < 1e-12 &&
        K.near(mag(h3.F), Math.sqrt(3) / 2, 1e-12) && K.near(mag(h3.B), 0.5, 1e-12) && !onAll('split', function (v) { return K.near(Math.hypot(v[0], v[1]), 1, 0.01); });
    });
    K.check('Equal fields pull equally at standstill, so one winding gives no starting torque; pushed either way it pulls that way; a start winding gives torque at standstill, more with the capacitor', function () {
      return Math.abs(torque(0, 'off')) < 1e-12 && torque(PUSH, 'off') > loadT(PUSH) && torque(-PUSH, 'off') < loadT(-PUSH) && torque(0, 'split') > 0 && torque(0, 'cap') > torque(0, 'split');
    });
    K.check('On the main winding alone it runs at exactly 2880 rpm; the centrifugal switch opens at 75% of that, 2160 rpm', function () {
      return K.near(torque(NFULL, 'off'), loadT(NFULL), 1e-12) && torque(2800, 'off') > loadT(2800) && torque(2950, 'off') < loadT(2950) && SWITCH === 2160;
    });
    K.check('Started with the capacitor from rest, the rotor runs up past 2160 rpm, the switch opens, and it settles at 2880 rpm', function () {
      var n0 = N, c0 = cut, o0 = on, s0 = vals.start;
      N = 0; cut = false; on = true; vals.start = 'cap';
      var passed = false;
      for (var t = 0; t < 30; t += 0.05) { advance(0.05); if (cut) passed = true; }
      var ok = passed && cut && K.near(N, NFULL, 1);
      N = n0; cut = c0; on = o0; vals.start = s0;
      return ok;
    });
    K.check('With the start winding in, the run-up is slowed so its field shape can be watched: from rest the switch opens after 3 s or more with the capacitor, and later still with split-phase', function () {
      var n0 = N, c0 = cut, o0 = on, s0 = vals.start, when = {};
      ['cap', 'split'].forEach(function (st) {
        N = 0; cut = false; on = true; vals.start = st;
        for (var t = 0; t < 30 && !cut; t += 0.05) advance(0.05);
        when[st] = cut ? t : Infinity;
      });
      N = n0; cut = c0; on = o0; vals.start = s0;
      return when.cap >= 3 && when.cap < 12 && when.split > when.cap && when.split < 20;
    });
    K.check('The rotor sits inside the tip\'s circle, and the split-phase oval stays inside the bore', function () {
      var far = 0; K.linspace(0, TAU, 145).forEach(function (w) { var v = fieldAt(w, 'split'); far = Math.max(far, UF * Math.hypot(v[0], v[1])); });
      return RR + 6 < UF && far < RI;
    });
    K.check('The shading ring: the ringed part peaks 40° after the plain part, a ninth of a cycle (2.2 ms at 50 Hz)', function () {
      var best = 0, at = 0;
      for (var d = 0; d < 360; d += 0.5) { var v = Math.cos((d - SHADE) * RAD); if (v > best) { best = v; at = d; } }
      return at === 40 && K.near(40 / 360 * 20, 2.22, 0.01);
    });
  }

  function show(state) {
    state = state || {};
    vals.start = state.start === 'split' || state.start === 'cap' ? state.start : 'off';
    vals.two = !!state.two;
    if (C.start) C.start.set(vals.start, true);
    if (C.two) C.two.set(vals.two, true);
    on = state.on !== false;
    N = state.N != null ? +state.N : 0;
    cut = Math.abs(N) >= SWITCH;
    playing = true; wt = 0; lastShown = {}; hold = 0; wasAsking = false;
  }

  return { mount: mount, show: show };
})();
