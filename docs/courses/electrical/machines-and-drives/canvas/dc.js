/* ===== The DC machine: Module 10's canvas for lesson i5 (Electrical machines and drives) =====
   On the left, an end-on view of a simple two-pole DC motor: the field poles, N on the left and S on the right (the
   field runs from N to S), the armature with one coil (its two sides: a cross, current into the page; a dot, out of
   it), a two-segment commutator in the middle touched by two brushes, and a navy push arrow on each coil side
   (Fleming's left hand: the side under N is pushed down, the side under S up, so it turns anticlockwise). As a coil
   side passes between the poles its brush crosses a gap and its current reverses: the push stays one way.
   On the right, one of:
     circuit   the armature circuit (IEC symbols): the DC supply V, the armature resistance Ra and the back-EMF E drawn
               as a source pushing against the supply, the armature current Ia; the field winding as the connection
               picks it (shunt: across the supply; series: in the top wire, carrying Ia; compound: both). Under it,
               with `working`, the rule and its numbers: E = V − Ia × Ra = 220 − 20 × 1 = 200 V, redone as the load moves.
     plot      speed against load for the connection picked (a sketch with the right shapes: shunt nearly flat, series
               very high at light load and falling steeply, compound between), a dot where it runs; the others dashed.
     triangle  the VIR triangle (V on top, I and R below), for the current at standstill: I = V ÷ R = 220 ÷ 1 = 220 A.
   The model (example values from the lesson): V = 220 V, Ra = 1 Ω, 2 A at no load and 20 A at full load (shunt:
   E = 218 V and 200 V, so it runs at 200 ÷ 218 = 0.92 of its no-load speed). The motor's torque grows with field ×
   current (shunt: the field steady; series: the field is Ia's, so torque goes as Ia²; compound: 60% shunt, 40% series,
   an example split); the speed grows with E ÷ field. Speeds are % of the shunt motor's no-load speed.

   LESSON (optional `const LESSON = {...}`):
     V      the supply in volts (default 220)        Ra   the armature resistance in ohms (default 1)
     Inl, Ifl  the shunt motor's current at no load and full load, A (default 2 and 20)
     load: {min, max, step, value}  the load slider, % of full-load torque (default 0 to 150 in 5% steps, opening on
            100; snaps to 0, 50 and 100)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     conn       'shunt' (default) | 'series' | 'compound'; also a choice (controls 'conn')
     load       the load slider on entering (% of full-load torque)
     start      true: at standstill, just switched on: E = 0, so Ia = V ÷ Ra (220 A, 11 times full load), the rush shown
                in red (no starting resistance)
     fieldOpen  true (shunt): the field circuit broken (a red break in the shunt field): a tenth of the field is left,
                so at light load the speed climbs ("Field lost: the speed climbs and it can run away", speed "runs
                away"), and at heavy load the current soars instead ("Field lost: the current soars"); while the speed is
                asked at light load, both warnings hide (the soaring-current line shows only when it is not running away)
     panel      'circuit' (default) | 'plot' | 'triangle'
     working    true: the rule and its numbers under the circuit or the triangle (the home of E and Ia on that step)
     cover      with panel 'triangle': the letter under the card (default 'I': I = V ÷ R, "one over: divide")
     controls   what Dan may use: 'load' (slider), 'conn' (Shunt / Series / Compound) (default ['load'])
     readouts   the card's readouts (default none): 'N' speed (% of no-load speed), 'E' back-EMF (V), 'Ia' armature
                current (A), 'T' the motor's torque (% of full load: once steady it equals the load, so show it on a
                step whose load slider is hidden). E and Ia are left out while `working` prints them.
     ask        what the open question asks; motion stops and its place shows "?": 'E' | 'Ia' | 'N' | 'T' (their
                readouts, and the working line's result) | 'dir' (which way it turns: the push arrows and the turning
                caption hide) | 'cur' (the current's direction in the coil sides: their dots and crosses hide) | 'speed'
                (the plot's line and dot, and any runaway warning, hide) | 'I' (the triangle's rule and the working)
   The lesson's first step must show a control (the self-test wants one in reach when the page opens).
   A series motor below 10% load shows "Runaway: never run it with no load" in red and its speed as "runs away"; its
   line is not drawn there. Fitting a laptop: one slider, the choice and one row of readouts fit.
   E = V − Ia × Ra is a plain rule, never a triangle; only I = V ÷ R gets the triangle.
   Change after review (12 Dec): the "current soars" warning no longer shows on a broken field that is running away
   (it read wrongly at light load when a step asks the speed).
*/
const CANVAS = (function () {
  var RAD = Math.PI / 180, TAU = 2 * Math.PI;
  var LOSS = 10;          // % of full-load torque the motor spends on itself (so it draws 2 A at no load)
  var SHARE = 0.6;        // compound: the shunt winding's share of the full-load field (an example split)
  var RUN = 10;           // % load below which a series motor's speed is drawn as running away
  var LOST = 0.1;         // a shunt motor's field once its circuit breaks: a tenth is left (a drawing value)
  var CX = 128, CY = 140, RA_ = 72, RS = 56;   // the armature: centre, core radius, coil sides' radius
  var cfg, card, svg, C = {}, RO_ = {}, vals = {}, ang = -Math.PI / 4, last = null, anim;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function num(v) { if (!isFinite(v)) return '—'; if (Math.abs(v) < 1e-9) return '0'; return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function askTag(g, x, y, w, text, h) {
    h = h || 32;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 7), 'text-anchor': 'middle' }, text);
  }
  function arrow(g, x0, y0, x1, y1, cls, head) {
    var len = Math.hypot(x1 - x0, y1 - y0); if (len < 3) return;
    head = Math.min(head || 11, len * 0.7);
    var ux = (x1 - x0) / len, uy = (y1 - y0) / len, bx = x1 - ux * head, by = y1 - uy * head, w = head * 0.55;
    add(g, 'line', { class: 'a' + cls, x1: r1(x0), y1: r1(y0), x2: r1(bx + ux), y2: r1(by + uy) });
    add(g, 'path', { class: 'h' + cls, d: 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
  }

  // Round shapes as fine polygons (5° facets, too small to see): the kit's self-test reads a polygon's points
  // directly, while it samples a path or circle point by point on every look (slow for a picture redrawn each frame).
  function ringPts(cx, cy, r, a0, a1, n) { var o = []; for (var k = 0; k <= n; k++) { var a = a0 + (a1 - a0) * k / n; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; }
  function ptsStr(pts) { return pts.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  function disc(g, cls, cx, cy, r) { return add(g, 'polygon', { class: cls, points: ptsStr(ringPts(cx, cy, r, 0, 2 * Math.PI, Math.max(12, Math.round(r / 1.5))).slice(0, -1)) }); }
  // ---- the model ----
  function solve(p, s) {
    s = s || {};
    var V = cfg.V, Ra = cfg.Ra, Ifl = cfg.Ifl, load = +p.load, conn = p.conn;
    var loss = 100 * cfg.Inl / Ifl;   // the torque it spends on itself, % of full load (10%: it draws 2 A at no load)
    if (s.start) return { Ia: V / Ra, E: 0, N: 0, T: 0, phi: 1, run: 0 };
    var Td = loss + (100 - loss) / 100 * load, x, phi;   // its own torque, % of full load
    if (conn === 'series') { x = Math.sqrt(Td / 100); phi = x; }
    else if (conn === 'compound') { x = (-SHARE + Math.sqrt(SHARE * SHARE + 4 * (1 - SHARE) * Td / 100)) / (2 * (1 - SHARE)); phi = SHARE + (1 - SHARE) * x; }
    else { phi = s.fieldOpen ? LOST : 1; x = Td / 100 / phi; }
    var Ia = Ifl * x, E = Math.max(0, V - Ia * Ra), E0 = V - cfg.Inl * Ra, N = 100 * (E / phi) / E0;
    var run = (conn === 'series' && load < RUN) || (conn === 'shunt' && s.fieldOpen && N > 150) ? 1 : 0;
    return { Ia: Ia, E: E, N: N, T: load, phi: phi, run: run };
  }

  // ---- the motor ----
  function drawMotor(g, o, s, ask) {
    var back = add(g, 'g', {}), mid = add(g, 'g', {}), labs = add(g, 'g', {});
    // The poles, their faces curved round the armature.
    [[-1, 'N'], [1, 'S']].forEach(function (x) {
      var xo = CX + x[0] * 114, xi = CX + x[0] * 82, y0 = CY - 64, y1 = CY + 64, rf = 82, a = Math.asin(64 / rf);
      var face = x[0] < 0 ? ringPts(CX, CY, rf, Math.PI + a, Math.PI - a, 16) : ringPts(CX, CY, rf, -a, a, 16);   // the face, curved round the armature
      add(back, 'polygon', { class: 'polep', points: ptsStr([[xo, y0]].concat(face, [[xo, y1]])) });
      add(labs, 'text', { class: 'pole', x: r1((xo + xi) / 2 - x[0] * 4), y: CY + 7, 'text-anchor': 'middle' }, x[1]);
    });
    arrow(back, CX - 50, CY - 88, CX + 50, CY - 88, 'B', 10);
    add(labs, 'text', { class: 'tm', x: CX, y: CY - 98, 'text-anchor': 'middle' }, 'field');
    disc(back, 'core', CX, CY, RA_);
    // The coil: two sides joined at the far end, and the commutator's two segments with a gap each side.
    var sides = [ang, ang + Math.PI], q = sides.map(function (a) { return [CX + RS * Math.cos(a), CY + RS * Math.sin(a)]; });
    add(back, 'line', { class: 'endc', x1: r1(q[0][0]), y1: r1(q[0][1]), x2: r1(q[1][0]), y2: r1(q[1][1]) });
    var gap = 14 * RAD, rc = 20;
    [ang + Math.PI / 2, ang - Math.PI / 2].forEach(function (a0) {
      var s0 = a0 + gap / 2, s1 = a0 + Math.PI - gap / 2;
      add(back, 'polyline', { class: 'seg', points: ptsStr(ringPts(CX, CY, rc, s0, s1, 14)) });
    });
    [-1, 1].forEach(function (x) { add(back, 'rect', { class: 'brush', x: CX + x * 25 - (x < 0 ? 14 : 0), y: CY - 6, width: 14, height: 12, rx: 2 }); });
    add(back, 'circle', { class: 'shaft', cx: CX, cy: CY, r: 5 });
    // Each side: its current (into the page under N, out under S; reversing between the poles) and its push.
    var push = s.start ? 1 : Math.min(1.4, (o.phi * o.Ia / cfg.Ifl));
    sides.forEach(function (a, k) {
      var x = q[k][0], y = q[k][1], c = Math.cos(a);
      add(mid, 'circle', { class: 'side', cx: r1(x), cy: r1(y), r: 9 });
      if (Math.abs(c) < 0.17) return;   // between the poles: the brush is on the gap, the current reversing
      if (ask !== 'cur') {
        if (c > 0) add(mid, 'circle', { class: 'dotc', cx: r1(x), cy: r1(y), r: 3.2 });
        else { add(mid, 'line', { class: 'crs', x1: r1(x - 5), y1: r1(y - 5), x2: r1(x + 5), y2: r1(y + 5) }); add(mid, 'line', { class: 'crs', x1: r1(x - 5), y1: r1(y + 5), x2: r1(x + 5), y2: r1(y - 5) }); }
      }
      if (ask !== 'dir' && o.Ia > 0.01) { var dy = (c > 0 ? -1 : 1) * (14 + 20 * Math.min(1, push)); arrow(mid, x, y + (dy > 0 ? 11 : -11), x, y + (dy > 0 ? 11 : -11) + dy, 'F', 10); }
    });
    var cy = CY + 106;
    if (ask === 'dir') askTag(labs, CX, cy - 6, 44, '?', 28);
    else if (s.start) add(labs, 'text', { class: 'tw', x: CX, y: cy, 'text-anchor': 'middle' }, 'at standstill: E = 0');
    else {
      var x0 = CX - 84, yy = cy - 5, r = 9;
      add(labs, 'polyline', { class: 'spin', points: ptsStr(ringPts(x0, yy, r, -30 * RAD, -300 * RAD, 16)) });
      add(labs, 'text', { class: 'ta', x: x0 + 16, y: cy }, 'turns anticlockwise');
    }
    return cy + 12;
  }

  // ---- the circuit ----
  function hump(g, x0, y0, n, horiz) {
    var d = 'M' + x0 + ' ' + y0;
    for (var k = 0; k < n; k++) d += horiz ? 'a6 6 0 0 1 12 0' : 'a6 6 0 0 1 0 12';
    add(g, 'path', { class: 'hump', d: d });
  }
  function drawCircuit(g, o, s, p, ask) {
    var XL = 306, XR = 528, T = 40, B = 178, conn = p.conn, ser = conn === 'series' || conn === 'compound', sh = conn === 'shunt' || conn === 'compound';
    var wire = 'M' + XL + ' ' + (T + 0) + (ser ? 'H346M394 ' + T : '') + 'H' + XR + 'V54M' + XR + ' 92V108M' + XR + ' 144V' + B + 'H' + XL + 'V114M' + XL + ' 102V' + T;
    add(g, 'path', { class: 'wire', d: wire });
    // The supply: the long thin plate +, the short thick plate −.
    add(g, 'line', { class: 'plate', x1: XL - 16, y1: 102, x2: XL + 16, y2: 102, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: XL - 8, y1: 114, x2: XL + 8, y2: 114, 'stroke-width': 6 });
    add(g, 'text', { class: 'tb', x: XL - 20, y: 101, 'text-anchor': 'end' }, '+');
    add(g, 'text', { class: 't', x: XL + 22, y: 114 }, 'V ' + num(cfg.V) + ' V');
    // The armature: Ra, then the back-EMF E, a source whose + faces the supply's +.
    add(g, 'rect', { class: 'res', x: XR - 10, y: 54, width: 20, height: 38 });
    add(g, 'text', { class: 't', x: XR - 16, y: 78, 'text-anchor': 'end' }, 'Ra ' + num(cfg.Ra) + ' Ω');
    add(g, 'circle', { class: 'src', cx: XR, cy: 126, r: 18 });
    add(g, 'text', { class: 'tb', x: XR, y: 122, 'text-anchor': 'middle' }, '+');
    add(g, 'text', { class: 'tb', x: XR, y: 139, 'text-anchor': 'middle' }, '−');
    add(g, 'text', { class: 'tn', x: XR - 24, y: 132, 'text-anchor': 'end' }, 'E');
    // The current: out of the supply's + along the top wire, into the armature.
    add(g, 'path', { class: 'arr', d: 'M492 ' + T + 'l-12 -7v14z' });
    add(g, 'text', { class: 'tn', x: 478, y: T - 12, 'text-anchor': 'middle' }, 'Ia');
    if (ser) { hump(g, 346, T, 4, true); add(g, 'text', { class: 'ta', x: 370, y: T - 14, 'text-anchor': 'middle' }, 'series field'); }
    if (sh) {
      var xs = 420;
      add(g, 'path', { class: 'wire', d: 'M' + xs + ' ' + T + 'V' + 86 + 'M' + xs + ' ' + 134 + 'V' + B });
      add(g, 'circle', { class: 'node', cx: xs, cy: T, r: 3.6 }); add(g, 'circle', { class: 'node', cx: xs, cy: B, r: 3.6 });
      if (s.fieldOpen) { add(g, 'line', { class: 'brk', x1: xs - 8, y1: 92, x2: xs + 8, y2: 104 }); add(g, 'line', { class: 'brk', x1: xs - 8, y1: 116, x2: xs + 8, y2: 128 }); }
      hump(g, xs, 86, 4);
      add(g, 'text', { class: 'ta', x: xs + 12, y: 106 }, 'shunt');
      add(g, 'text', { class: 'ta', x: xs + 12, y: 126 }, 'field');
    }
    return B + 8;
  }
  function drawWorking(g, o, s, ask, y) {
    var x = 300, hide = ask === 'E' || ask === 'Ia' || ask === 'I';
    add(g, 'text', { class: 'rule', x: x, y: y }, s.start ? 'Ia = V ÷ Ra' : 'E = V − Ia × Ra');
    if (hide) { askTag(g, x + 150, y + 20, 44, '?', 28); return y + 34; }
    var line = s.start ? '= ' + num(cfg.V) + ' ÷ ' + num(cfg.Ra) + ' = ' + num(o.Ia) + ' A' : '= ' + num(cfg.V) + ' − ' + num(+o.Ia.toFixed(1)) + ' × ' + num(cfg.Ra) + ' = ' + num(+o.E.toFixed(1)) + ' V';
    add(g, 'text', { class: 'rule', x: x + 8, y: y + 24 }, line);
    return y + 32;
  }
  // The rule's triangle (CLAUDE.md: Ohm's law is always the VIR triangle), as Module 1 draws it.
  function drawTriangle(g, cov) {
    var cx = 430, ty = 30, w = 150, h = 128, mid = ty + h * 0.52, bot = ty + h, L3 = ['V', 'I', 'R'];
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = { V: [cx, mid - 12], I: [cx - w * 0.2, bot - 16], R: [cx + w * 0.2, bot - 16] };
    L3.forEach(function (k) {
      var at = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - 16), y: r1(at[1] - 23), width: 32, height: 30, rx: 6 });
      else add(g, 'text', { class: 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = cov === 'V' ? 'V = I × R' : cov === 'R' ? 'R = V ÷ I' : 'I = V ÷ R';
    add(g, 'text', { class: 'trule', x: cx, y: bot + 32, 'text-anchor': 'middle' }, rule);
    add(g, 'text', { class: 'tm', x: cx, y: bot + 56, 'text-anchor': 'middle' }, cov === 'V' ? 'side by side: multiply' : 'one over: divide');
    return bot + 62;
  }
  // ---- the speed plot ----
  var PX0 = 334, PX1 = 540, PY0 = 40, PY1 = 196, NMAX = 300;
  function drawPlot(g, p, s, ask) {
    var lmax = cfg.load.max, xs = function (l) { return PX0 + (PX1 - PX0) * l / lmax; }, ys = function (n) { return PY1 - (PY1 - PY0) * Math.min(n, NMAX) / NMAX; };
    add(g, 'text', { class: 'ta', x: PX0 - 34, y: 26 }, 'speed (% of no-load)');
    add(g, 'line', { class: 'axis', x1: PX0, y1: PY1, x2: PX1, y2: PY1 });
    add(g, 'line', { class: 'axis', x1: PX0, y1: PY0 - 6, x2: PX0, y2: PY1 });
    [100, 200, 300].forEach(function (n) { add(g, 'line', { class: 'grid', x1: PX0, y1: ys(n), x2: PX1, y2: ys(n) }); add(g, 'text', { class: 'tm', x: PX0 - 8, y: ys(n) + 5, 'text-anchor': 'end' }, String(n)); });
    add(g, 'text', { class: 'tm', x: PX0 - 8, y: PY1 + 5, 'text-anchor': 'end' }, '0');
    [50, 100, 150].filter(function (l) { return l <= lmax; }).forEach(function (l) { add(g, 'text', { class: 'tm', x: r1(xs(l)), y: PY1 + 21, 'text-anchor': 'middle' }, String(l)); });
    add(g, 'text', { class: 'tm', x: (PX0 + PX1) / 2, y: PY1 + 44, 'text-anchor': 'middle' }, 'load (% of full-load torque)');
    if (ask === 'speed') { askTag(g, (PX0 + PX1) / 2, (PY0 + PY1) / 2, 44, '?'); return PY1 + 50; }
    var line = function (conn) {
      var pts = [];
      for (var l = conn === 'series' ? RUN : 0; l <= lmax + 1e-9; l += lmax / 60) { var o = solve({ load: l, conn: conn }, {}); pts.push([xs(l), ys(o.N)]); }
      return pts;
    };
    ['shunt', 'series', 'compound'].forEach(function (c) {
      var pts = line(c);
      add(g, 'polyline', { class: c === p.conn ? 'curve' : 'other', points: pts.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') });
    });
    add(g, 'text', { class: 'tn', x: PX1, y: PY0 + 8, 'text-anchor': 'end' }, p.conn);   // the solid line; the other two dashed
    add(g, 'text', { class: 'tm', x: PX1, y: PY0 + 30, 'text-anchor': 'end' }, 'dashed: the others');
    var o = solve(p, s);
    if (!o.run) add(g, 'circle', { class: 'opt', cx: r1(xs(+p.load)), cy: r1(ys(o.N)), r: 6.5 });
    return PY1 + 50;
  }

  // ---- the whole picture ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {}), bottom = drawMotor(g, o, s, ask), panel = s.panel || 'circuit';
    if (panel === 'plot') bottom = Math.max(bottom, drawPlot(g, p, s, ask));
    else {
      var y = panel === 'triangle' ? drawTriangle(g, s.cover || 'I') : drawCircuit(g, o, s, p, ask);
      if (s.working) y = drawWorking(g, o, s, ask, y + 22);
      bottom = Math.max(bottom, y);
    }
    if (o.run && ask !== 'speed' && ask !== 'N') {
      var w1 = s.fieldOpen ? 'Field lost: the speed climbs' : 'Runaway: never run a series', w2 = s.fieldOpen ? 'and it can run away' : 'motor with no load';
      add(g, 'text', { class: 'tw', x: CX, y: bottom + 16, 'text-anchor': 'middle' }, w1);
      add(g, 'text', { class: 'tw', x: CX, y: bottom + 38, 'text-anchor': 'middle' }, w2);
      bottom += 44;
    } else if (s.fieldOpen && !o.run && ask !== 'Ia') {
      add(g, 'text', { class: 'tw', x: CX, y: bottom + 16, 'text-anchor': 'middle' }, 'Field lost: the current soars');
      bottom += 22;
    } else if (s.start && ask !== 'Ia' && ask !== 'I') {
      add(g, 'text', { class: 'tw', x: CX, y: bottom + 16, 'text-anchor': 'middle' }, num(o.Ia / cfg.Ifl) + ' times full-load current');
      bottom += 22;
    }
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(bottom + 6));
    svg.setAttribute('aria-label', 'A two-pole DC motor end-on: N and S poles, one coil with a two-segment commutator and brushes; the coil is pushed round anticlockwise. ' +
      (panel === 'plot' ? 'Beside it, speed against load for shunt, series and compound connections.' : panel === 'triangle' ? 'Beside it, the VIR triangle.' : 'Beside it, the armature circuit: the supply, Ra, and the back-EMF E pushing against the supply.'));
  }

  // ---- what the card shows around the canvas ----
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function want(s) { return s.controls || ['load']; }
  function arrange() {
    var s = S(), ask = askOf(), w = want(s), work = !!s.working && (s.panel || 'circuit') !== 'plot';
    vis(C.load && C.load.el, w.indexOf('load') >= 0 && !s.start && ask !== 'speed');
    vis(C.conn && C.conn.el, w.indexOf('conn') >= 0);
    var asked = s.readouts || [], any = false;
    Object.keys(RO_).forEach(function (id) { var on = asked.indexOf(id) >= 0 && !(work && (id === 'E' || id === 'Ia')); RO_[id].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { V: lesson.V || 220, Ra: lesson.Ra || 1, Inl: lesson.Inl || 2, Ifl: lesson.Ifl || 20, load: deep({ min: 0, max: 150, step: 5, value: 100 }, lesson.load) };
    vals = { load: cfg.load.value, conn: 'shunt' };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 260', width: '100%', role: 'img', 'aria-label': 'A DC motor' });
    card.fig.appendChild(svg);
    var used = {}, list = typeof STEPS !== 'undefined' && Array.isArray(STEPS) ? STEPS : [];
    list.forEach(function (d) { want((d && d.state) || {}).forEach(function (id) { used[id] = true; }); });
    if (used.load) C.load = K.control({ id: 'load', label: 'Load', min: cfg.load.min, max: cfg.load.max, step: cfg.load.step, value: cfg.load.value, snap: [0, 50, 100], fmt: function (v) { return Math.round(v) + '% of full'; }, into: card.controls });
    if (used.conn) C.conn = K.choice({ id: 'conn', label: 'Field connection', options: [{ value: 'shunt', label: 'Shunt' }, { value: 'series', label: 'Series' }, { value: 'compound', label: 'Compound' }], value: 'shunt', into: card.controls });
    RO_.N = K.readout({ id: 'N', label: 'Speed (% of no-load)', fmt: function (v) { return v < 0 ? 'runs away' : K.fmt(v, { decimals: 0 }) + '%'; }, into: card.readouts });
    RO_.E = K.readout({ id: 'E', label: 'Back-EMF E', fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' V'; }, into: card.readouts });
    RO_.Ia = K.readout({ id: 'Ia', label: 'Armature current Ia', fmt: function (v) { return K.fmt(v, { decimals: v < 10 ? 1 : 0 }) + ' A'; }, into: card.readouts });
    RO_.T = K.readout({ id: 'T', label: 'Torque (% of full load)', fmt: function (v) { return K.fmt(v, { decimals: 0 }) + '%'; }, into: card.readouts });
    var merged = function (p) { var q = { load: vals.load, conn: vals.conn }; Object.keys(C).forEach(function (k) { if (p[k] != null) q[k] = p[k]; }); return q; };
    K.model(function (p) { var o = solve(merged(p), S()); return { N: o.run ? -1 : o.N, T: o.T }; });
    // E and Ia are set here, not as outputs: on a step with `working` the working line is their one home and these hide.
    K.update(function (p) { p = merged(p); Object.keys(C).forEach(function (k) { vals[k] = p[k]; }); last = { p: p, o: solve(p, S()) }; RO_.E.set(last.o.E); RO_.Ia.set(last.o.Ia); arrange(); draw(); });
    anim = K.anim({
      button: false, autoplay: true,
      step: function (dt) {
        if (!last) return;
        if (!card.asking()) ang -= TAU * dt * 0.35 * Math.min(last.o.run ? 300 : last.o.N, 300) / 100;   // anticlockwise, faster with speed
        draw();
      },
    });

    // Known answers, worked by hand.
    var at = function (load, conn, s) { return solve({ load: load, conn: conn }, s || {}); };
    K.check('E = V − Ia × Ra: at full load E = 220 − 20 × 1 = 200 V; at no load 2 A and 218 V; at standstill E = 0 and Ia = 220 ÷ 1 = 220 A, 11 times full load', function () {
      var f = at(100, 'shunt'), n = at(0, 'shunt'), z = at(0, 'shunt', { start: true });
      return K.near(f.Ia, 20, 1e-9) && K.near(f.E, 200, 1e-9) && K.near(n.Ia, 2, 1e-9) && K.near(n.E, 218, 1e-9) && z.E === 0 && K.near(z.Ia, 220, 1e-9) && K.near(z.Ia / 20, 11, 1e-12);
    });
    K.check('A shunt motor slows only a little: full load runs at 200 ÷ 218 = 0.92 of its no-load speed, about 8% slower; more load, more current', function () {
      var f = at(100, 'shunt'), h = at(50, 'shunt');
      return K.near(f.N / 100, 200 / 218, 1e-9) && f.N > 90 && f.N < 93 && h.Ia > 2 && h.Ia < 20 && h.N > f.N;
    });
    K.check('A series motor: torque goes as current squared, so twice the current gives four times the torque; at 10% load it runs more than twice as fast as a shunt motor', function () {
      var a = at(15, 'series'), b = at(100, 'series'), tq = function (o) { return 100 * o.phi * o.Ia / 20; };
      var i1 = 10, i2 = 20, t1 = 100 * Math.pow(i1 / 20, 2), t2 = 100 * Math.pow(i2 / 20, 2);
      return K.near(t2 / t1, 4, 1e-12) && K.near(tq(b), 100, 1e-9) && at(10, 'series').N > 2 * at(10, 'shunt').N && a.N > at(15, 'shunt').N && at(5, 'series').run === 1;
    });
    K.check('A compound motor sits between: faster than shunt at light load, slower than series, and all three share the full-load point', function () {
      var l = 20, sh = at(l, 'shunt').N, se = at(l, 'series').N, co = at(l, 'compound').N;
      return co > sh && co < se && K.near(at(100, 'compound').N, at(100, 'shunt').N, 1e-9) && K.near(at(100, 'series').N, at(100, 'shunt').N, 1e-9);
    });
    K.check('Losing a shunt motor\'s field: at light load it races to several times its speed; at full load the current soars instead', function () {
      var l = at(10, 'shunt', { fieldOpen: true }), f = at(100, 'shunt', { fieldOpen: true });
      return l.run === 1 && l.N > 4 * at(10, 'shunt').N && f.run === 0 && f.Ia > 5 * 20;
    });
  }

  function show(state) {
    state = state || {};
    if (!cfg) return;
    vals.conn = state.conn === 'series' || state.conn === 'compound' ? state.conn : 'shunt';
    if (C.conn) C.conn.set(vals.conn, true);
    if (state.load != null) { vals.load = +state.load; if (C.load) C.load.set(vals.load, true); }
  }

  return { mount: mount, show: show };
})();
