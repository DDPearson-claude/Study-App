/* ===== The cable: Module 8's canvas for lessons i3, i5 and i6 (Electrical materials and cables) =====
   Cables cut across, and what heat and voltage do to their insulation. Four views:
   'core'  (i3) one core of an XLPE cable cut across: a copper conductor in the middle, a ring of XLPE round it
           (drawn thick enough to see, thicker as the thickness slider rises), an earthed metal layer touching its
           outside. Arrows cross the ring from conductor to metal layer, thicker as the field grows. The field is
           drawn even across the ring, as between flat plates: field = voltage ÷ thickness. Beside it a field
           scale, 0 to 100 kV/mm, with XLPE's ideal strength band, 20 to 40 kV/mm, and a pointer at the field now.
           Below the band the insulation "holds"; inside it a red warning says it "may break down"; above 40 kV/mm
           it "breaks down": a spark crosses the ring and the ring is drawn red.
   'heat'  (i3) a thermometer for the conductor, 20 to 200 °C, its column at the temperature slider. Marks: PVC
           70 °C and XLPE, EPR 90 °C (bracketed "cable insulation"); thermal classes B 130 °C, F 155 °C, H 180 °C
           (bracketed "machine windings"). A mark the column passes is labelled in red, "over its limit". While
           ask 'over' is open the column stays empty (its height would answer the question at a glance).
   'swa'   (i5, i6) a three-core steel wire armoured cable cut across: three copper conductors, each in its
           insulation (XLPE, or PVC with ins 'pvc'), the PVC bedding, a ring of steel armour wires, the PVC sheath,
           each layer named on the right. Amber arrows carry heat from the conductors out through every layer,
           thicker for more heat (heat made goes with the current squared, P = I²R). The conductors warm in amber
           with their temperature, and are edged red past the insulation's limit. The way out: alone in air (open
           air), in a bunch (neighbouring cables pressed against it, warm too) or in thermal insulation (a hatched
           layer round it). A thermometer on the right, 0 to 150 °C, shows the conductor temperature, with a line
           at the limit (90 °C for XLPE, 70 °C for PVC) and a tick at the air temperature. The rule: the conductor
           settles where the heat escaping equals the heat made, so its rise above the air is the reference rise
           (the limit minus 30 °C, reached at the example rating, 100 A alone in 30 °C air) × (I ÷ 100 A)² × how
           hard the way out is (alone 1, in a bunch 2, in thermal insulation 4: example values). The rating here
           is the current that just reaches the limit: 100 × √(headroom ÷ (reference rise × hardness)),
           headroom = limit − air. With life, a life bar beside it: the insulation's life as a share of its life at
           the limit, halving for every halving step over it (10, 8 or 5 °C), full at or below the limit (the
           readout carries on past 1), stands upright where the layers' names were (they give way to it), and
           small ticks mark each step over the limit on the thermometer. Ticks at "half" and "a quarter" mark the
           bar (left out while ask 'L' is open, so the "?" marks the whole bar, not a level). Under the bar,
           "full: its life at" the limit and, when the Halving step choice is hidden, the step in use: "halving step:
           10 °C" (left out while ask 'L' is open, where the task names the step or the question is a guess).
   'ir'    (i6) a chart of five yearly insulation resistance readings, each corrected to 20 °C by doubling it
           for every 10 °C it was taken above 20 °C: example values 2000, 1900, 1800, 1200 and 700 MΩ (read as
           2000 at 20 °C, 950 at 30 °C, 1800 at 20 °C, 600 at 30 °C, 700 at 20 °C). With raw, the readings as
           taken show as well (hollow dots, each with its test temperature under the axis).
   Every number on the canvas is a control, a constant from the lessons, an example value named as one, or
   worked by the rule shown. A given that is not on a slider in view (hidden by the step, or by the question)
   is written on the canvas: "45 kV" on the conductor, "1 mm thick", "conductor 85 °C", "50 A, in a bunch,
   30 °C air". Readings live in the card's readouts, never on the canvas as well.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a kit slider's range is fixed when made).
   Each range is {min, max, step, value}:
     V      the voltage across the ring in kV (default 0 to 50 in 1 kV steps, opening on 10)
     t      the ring's thickness in mm (default 0.5 to 2 in 0.1 mm steps, opening on 1)
     temp   the heat view's conductor temperature in °C (default 20 to 200 in 5 °C steps, opening on 70)
     I      the current in A (default 0 to 150 in 5 A steps, opening on 50; i6 opens on 100)
     Ta     the air temperature in °C (default 10 to 50 in 5 °C steps, opening on 30)
   and plain values:
     rating the example rating alone in 30 °C air, in A (default 100)
     ir     {raw: [5 readings in MΩ], temps: [their test temperatures in °C]} (default the lesson's example)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'core' (default) | 'heat' | 'swa' | 'ir' (above)
     V, t, temp, I, Ta   set on entering the step (left out: kept as they were)
     way        'alone' | 'bunched' | 'insulation': the way out on entering the step (left out: kept; opens alone)
     halve      10 | 8 | 5: the halving step in °C on entering the step (left out: kept; opens on 10)
     ins        'xlpe' (default) | 'pvc': the swa view's insulation (PVC: limit 70 °C, rated 100 A in 30 °C air too)
     corr       false: the ir view shows the readings as taken, uncorrected (default true: corrected to 20 °C)
     raw        true (ir view): the readings as taken show too, hollow, each corrected one joined to its raw
                reading by an arrow marked "× 2"; their test temperatures under the axis
     layer      swa view: 'conductor' | 'insulation' | 'bedding' | 'armour' | 'sheath': that layer outlined in
                navy and its name in bold, the one the step is about
     arrows     false: no heat arrows (default true in the swa view)
     life       true (swa view): the life bar in place of the layer names, and the halving-step ticks on the thermometer
     triangle   swa view: 'VIR' (Ohm's law for the volt drop), drawn on the right in place of the layer names and
                the thermometer, V on top; cover: the letter he wants ('V' leaves V = I × R read out under it)
     controls   what Dan may use: any of 'V', 't', 'temp', 'I', 'Ta', 'way', 'halve', 'corr'. Defaults by view:
                core ['V', 't'], heat ['temp'], swa ['I', 'way'], ir []. The card fits a laptop with two sliders,
                or one slider and one choice, plus a row of readouts; a slider the question asks about hides.
     readouts   the card's readouts: any of 'E' (field, kV/mm), 'Vb' (breakdown voltage, strength × thickness:
                "20 to 40 kV"), 'T' (conductor temperature, °C; "over 150 °C" past the thermometer), 'Iz' (rating
                here, A), 'L' (life against its life at the limit: 0.50 is half). Defaults by view: core ['E'],
                heat none, swa ['T', 'Iz'] (['T', 'L'] with life), ir none. Three tiles wrap to two rows: keep to two.
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                core: 'E' (the readout; the pointer, the arrows' strength, the verdict and the spark) | 'Vb' (the
                  readout) | 'verdict' (holds, may break or breaks: the pointer, the verdict, the spark)
                heat: 'over' (which marks are over: the red labels, and the temperature slider)
                swa: 'T' (the readout; the thermometer's column, the conductors' warmth, the warning) |
                  'Iz' (the readout; the sliders) | 'L' (the readout, the life bar, its "half" and "a quarter"
                  ticks, the written halving step and the halving-step choice) | 'layer' (the name of `layer`)
                ir: 'corr' (the corrected values of the readings taken warm: their dots, labels and the line)
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var BAND = [20, 40];                 // kV/mm, XLPE's dielectric strength under ideal conditions (IEEE)
  var EMAX = 100;                      // kV/mm, the field scale's top (50 kV across 0.5 mm)
  var LIMIT = { xlpe: 90, pvc: 70 };   // °C, maximum working temperatures (Prysmian)
  var MARKS = [['PVC', 70], ['XLPE, EPR', 90], ['class B', 130], ['class F', 155], ['class H', 180]];   // °C (Prysmian; IEC 60364-5-52; ZVEI)
  var TREF = 30;                       // °C, the air the example rating is quoted in
  var HARD = { alone: 1, bunched: 2, insulation: 4 };   // how hard each way out is (example values from the lesson)
  var WAYNAME = { alone: 'alone in air', bunched: 'in a bunch', insulation: 'in thermal insulation' };
  var TTOP = 150;                      // °C, the swa thermometer's top
  var IRBASE = 20;                     // °C, the base the readings are corrected to (a reading halves for each 10 °C above it: Fluke)
  // Geometry.
  var CC = [150, 138], RC = 40;        // the core view's conductor
  var SC = [150, 128], SR = 92;        // the swa view's cable: centre and outer radius
  var TX = 506;                        // the swa thermometer's tube centre

  var cfg, card, svg, cV, cTh, cTemp, cI, cTa, cWay, cStep, cCorr;
  var RO = {};
  var last = null;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function deg(v) { return K.fmt(v, { decimals: 0 }) + ' °C'; }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return ['heat', 'swa', 'ir'].indexOf(s.view) >= 0 ? s.view : 'core'; }
  function want(s) { var v = viewOf(s); return s.controls || { core: ['V', 't'], heat: ['temp'], swa: ['I', 'way'], ir: [] }[v]; }
  function insOf(s) { return s.ins === 'pvc' ? 'pvc' : 'xlpe'; }
  function readoutsOf(s) { var v = viewOf(s); return s.readouts || (v === 'core' ? ['E'] : v === 'swa' ? (s.life ? ['T', 'L'] : ['T', 'Iz']) : []); }

  // ---- the model ----
  // The heat balance: rise above the air = reference rise × (I ÷ rating)² × how hard the way out is.
  function riseOf(ins, I, way) { return (LIMIT[ins] - TREF) * Math.pow(I / cfg.rating, 2) * HARD[way]; }
  function ratingOf(ins, Ta, way) { var head = LIMIT[ins] - Ta; return head <= 0 ? 0 : cfg.rating * Math.sqrt(head / ((LIMIT[ins] - TREF) * HARD[way])); }
  function lifeOf(ins, T, step) { return Math.pow(0.5, (T - LIMIT[ins]) / step); }
  function corrected(v, T) { return v * Math.pow(2, (T - IRBASE) / 10); }
  function solve(p) {
    var ins = insOf(S()), way = HARD[p.way] ? p.way : 'alone', st = +p.halve || 10, t = +p.t, V = +p.V;
    var T = +p.Ta + riseOf(ins, +p.I, way);
    return { E: V / t, Vb: num(BAND[0] * t) + ' to ' + num(BAND[1] * t) + ' kV', T: T, Iz: ratingOf(ins, +p.Ta, way), L: lifeOf(ins, T, st) };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, anchor) {
    var x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 14), width: w, height: 28, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x0 + w / 2), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function polar(c, r, a) { var t = a * Math.PI / 180; return [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)]; }
  function ring(g, cls, c, r0, r1_) {   // an annulus as one path (even-odd)
    add(g, 'path', { class: cls, 'fill-rule': 'evenodd', d: 'M' + (c[0] + r1_) + ' ' + c[1] + 'a' + r1_ + ' ' + r1_ + ' 0 1 0 ' + (-2 * r1_) + ' 0a' + r1_ + ' ' + r1_ + ' 0 1 0 ' + (2 * r1_) + ' 0Z' +
      'M' + (c[0] + r0) + ' ' + c[1] + 'a' + r0 + ' ' + r0 + ' 0 1 0 ' + (-2 * r0) + ' 0a' + r0 + ' ' + r0 + ' 0 1 0 ' + (2 * r0) + ' 0Z' });
  }
  function arrow(g, cls, hcls, p, q, head, sw) {   // a line from p with a head at q; sw: its stroke width
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), h = Math.min(head || 10, L * 0.55);
    if (L < 6) return;
    var ux = dx / L, uy = dy / L, bx = q[0] - ux * h, by = q[1] - uy * h, w = h * 0.55;
    var ln = add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(bx + ux), y2: r1(by + uy) });
    if (sw) ln.setAttribute('stroke-width', r1(sw));
    add(g, 'path', { class: hcls, d: 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
  }
  function leader(g, labels, x, y, to, text, cls) {
    add(g, 'line', { class: 'lead', x1: x - 4, y1: y - 5, x2: r1(to[0]), y2: r1(to[1]) });
    add(g, 'circle', { class: 'leadDot', cx: r1(to[0]), cy: r1(to[1]), r: 2.6 });
    add(labels, 'text', { class: cls || 't', x: x, y: y }, text);
  }
  function earth(g, x, y) {   // an earth symbol hanging from (x, y)
    add(g, 'line', { class: 'wire', x1: x, y1: y, x2: x, y2: y + 12 });
    [[14, 12], [9, 17], [4, 22]].forEach(function (k) { add(g, 'line', { class: 'wire', x1: x - k[0], y1: y + k[1], x2: x + k[0], y2: y + k[1] }); });
  }

  // ---- the rule's triangle (Module 1's drawTriangle; CLAUDE.md: a corner holds one single value) ----
  function drawTriangle(g, s, cx, ty) {
    var L3 = String(s.triangle).match(/[A-Za-z]/g) || [];
    if (L3.length !== 3) return;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = s.cover && L3.indexOf(s.cover) >= 0 ? s.cover : '';
    var w = 164, h = 142, mid = ty + h * 0.52, bot = ty + h;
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
    add(g, 'text', { class: 'ta', x: cx, y: ty - 12, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 32, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 56, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }

  // ---- 'core': one XLPE core, its field, and the strength band ----
  function core(g, labels, s, p, o, ask) {
    var tf = (+p.t - cfg.t.min) / (cfg.t.max - cfg.t.min), rIn = RC, rOut = RC + 18 + 28 * tf, rScr = rOut + 6;
    var E = o.E, hideE = ask === 'E' || ask === 'verdict', broken = !hideE && E > BAND[1], warn = !hideE && E >= BAND[0] && !broken;
    ring(g, 'scr', CC, rOut, rScr);
    ring(g, broken ? 'xlpe broken' : 'xlpe', CC, rIn, rOut);
    add(g, 'circle', { class: 'cubg', cx: CC[0], cy: CC[1], r: rIn });
    add(g, 'circle', { class: 'cu', cx: CC[0], cy: CC[1], r: rIn });
    // The field across the ring: even, from the conductor to the earthed layer, thicker as it grows.
    var wE = hideE ? 1.6 : 0.8 + 3.2 * K.clamp(E / BAND[1], 0, 1.4);
    for (var a = 0; a < 360; a += 30) {
      if (broken && a === 300) continue;
      arrow(g, 'fld', 'fldh', polar(CC, rIn + 3, a), polar(CC, rOut - 2, a), 6 + wE * 1.2, wE);
    }
    if (broken) {   // a spark across the ring
      var pts = []; for (var k = 0; k <= 6; k++) { var q = polar(CC, rIn + (rOut - rIn) * k / 6, 300 + (k % 2 ? 7 : -7) * (k > 0 && k < 6 ? 1 : 0)); pts.push(r1(q[0]) + ' ' + r1(q[1])); }
      add(g, 'path', { class: 'spark', d: 'M' + pts.join('L') });
    }
    earth(g, CC[0], CC[1] + rScr);
    if (!seen(cV)) add(labels, 'text', { class: 'tb', x: CC[0], y: CC[1] + 6, 'text-anchor': 'middle' }, num(p.V) + ' kV');
    // Names, on the right.
    leader(g, labels, 262, 50, polar(CC, rOut + 3, 42), 'earthed metal layer');
    leader(g, labels, 262, 84, polar(CC, (rIn + rOut) / 2, 22), 'XLPE insulation');
    leader(g, labels, 262, 118, polar(CC, rIn * 0.7, 15), 'copper conductor');
    if (!seen(cTh)) add(labels, 'text', { class: 'tm', x: 262, y: 142 }, num(p.t) + ' mm thick');
    // The verdict.
    var vy = 232;
    if (!hideE) add(labels, 'text', { class: broken ? 'tw' : warn ? 'tw' : 't', x: 262, y: vy }, broken ? 'breaks down' : warn ? 'may break down' : 'holds');
    else if (ask === 'verdict') askTag(labels, 262, vy - 6, 56, '?', 'start');
    // The field scale, 0 to 100 kV/mm, and XLPE's band.
    var X = 472, y = function (e) { return 236 - e / EMAX * 196; };
    add(g, 'rect', { class: 'sbar', x: X, y: y(EMAX), width: 16, height: 196 });
    add(g, 'rect', { class: 'band', x: X, y: r1(y(BAND[1])), width: 16, height: r1(y(BAND[0]) - y(BAND[1])) });
    add(g, 'rect', { class: 'bandx', x: X, y: y(EMAX), width: 16, height: r1(y(BAND[1]) - y(EMAX)) });
    [0, 20, 40, 60, 80, 100].forEach(function (e) {
      add(g, 'line', { class: 'tick', x1: X + 16, y1: r1(y(e)), x2: X + 21, y2: r1(y(e)) });
      add(labels, 'text', { class: 'tm', x: X + 25, y: r1(y(e) + 5) }, String(e));
    });
    add(labels, 'text', { class: 'ta', x: X + 8, y: 26, 'text-anchor': 'middle' }, 'field, kV/mm');
    add(labels, 'text', { class: 'tm', x: X - 18, y: r1((y(BAND[0]) + y(BAND[1])) / 2 + 5), 'text-anchor': 'end' }, 'XLPE strength');
    if (ask === 'E' || ask === 'verdict') askTag(labels, X - 18, 214, 44, '?', 'end');
    else { var py = r1(y(Math.min(E, EMAX))); add(g, 'path', { class: 'ptr', d: 'M' + (X - 1) + ' ' + py + 'l-12 -7v14z' }); }
    return 262;
  }

  // ---- 'heat': the limits thermometer ----
  function thermo(g, labels, s, p, ask) {
    var X = 214, lo = cfg.temp.min, hi = cfg.temp.max, y = function (T) { return 236 - (T - lo) / (hi - lo) * 196; }, T = +p.temp;
    tube(g, X, y(hi) - 8, 236, 252, ask === 'over' ? null : y(K.clamp(T, lo, hi)));   // its height would answer 'over'
    MARKS.forEach(function (m) {
      var ym = r1(y(m[1])), over = T > m[1] && ask !== 'over';
      add(g, 'line', { class: over ? 'markw' : 'mark', x1: X - 8, y1: ym, x2: X + 22, y2: ym });
      add(labels, 'text', { class: over ? 'tw' : 't', x: X + 28, y: ym + 5 }, m[0] + ' ' + m[1] + ' °C' + (over ? ': over its limit' : ''));
    });
    [['cable insulation', 70, 90], ['machine windings', 130, 180]].forEach(function (gp) {
      var ya = y(gp[2]), yb = y(gp[1]);
      add(g, 'path', { class: 'brk', d: 'M' + (X - 20) + ' ' + r1(ya) + 'h-6V' + r1(yb) + 'h6' });
      add(labels, 'text', { class: 'ta', x: X - 34, y: r1((ya + yb) / 2 + 5), 'text-anchor': 'end' }, gp[0]);
    });
    if (!seen(cTemp)) add(labels, 'text', { class: 'tb', x: X - 34, y: 248, 'text-anchor': 'end' }, 'conductor ' + deg(T));
    return 276;
  }
  // A thermometer: its tube from yTop to yBot, a bulb at yBulb, the column up to yCol (null: empty, "?").
  function tube(g, x, yTop, yBot, yBulb, yCol) {
    add(g, 'rect', { class: 'tube', x: x - 8, y: r1(yTop), width: 16, height: r1(yBot - yTop + 6), rx: 8 });
    add(g, 'circle', { class: 'tube', cx: x, cy: yBulb, r: 14 });
    if (yCol != null) {
      add(g, 'rect', { class: 'col', x: x - 4, y: r1(yCol), width: 8, height: r1(yBulb - yCol) });
      add(g, 'circle', { class: 'col', cx: x, cy: yBulb, r: 10 });
    }
  }

  // ---- 'swa': the three-core armoured cable and its heat balance ----
  function swa(g, labels, s, p, o, ask) {
    var ins = insOf(s), lim = LIMIT[ins], way = HARD[p.way] ? p.way : 'alone', T = o.T, hideT = ask === 'T';
    var Imax = cfg.I.max, heat = Math.pow(+p.I / Imax, 2);
    // The way out: neighbouring cables, or thermal insulation round it.
    if (way === 'bunched') [180, 90].forEach(function (a) {   // two neighbouring cables pressed against it, loaded and warm too
      var c = polar(SC, 2 * SR + 4, a);
      add(g, 'circle', { class: 'sheath', cx: r1(c[0]), cy: r1(c[1]), r: SR });
      add(g, 'circle', { class: 'armbed', cx: r1(c[0]), cy: r1(c[1]), r: 81 });
      for (var nw = 0; nw < 42; nw++) { var qn = polar(c, 75.5, nw * 360 / 42); if (qn[0] > -6 && qn[1] > -6) add(g, 'circle', { class: 'wirearm', cx: r1(qn[0]), cy: r1(qn[1]), r: 5 }); }
      add(g, 'circle', { class: 'bedding', cx: r1(c[0]), cy: r1(c[1]), r: 70 });
      [90, 210, 330].forEach(function (b) { var q = polar(c, 29.5, b); add(g, 'circle', { class: 'nbcore', cx: r1(q[0]), cy: r1(q[1]), r: 18 }); });
    });
    if (way === 'insulation') {   // a hatched layer round it
      var pat = add(add(g, 'defs', {}), 'pattern', { id: 'hatch', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
      add(pat, 'rect', { class: 'hatchbg', x: 0, y: 0, width: 7, height: 7 });
      add(pat, 'line', { class: 'hatchl', x1: 0, y1: 0, x2: 0, y2: 7 });
      ring(g, 'tins', SC, SR + 2, SR + 30);
      g.lastChild.setAttribute('fill', 'url(#hatch)');
    }
    // The layers, outside in.
    add(g, 'circle', { class: 'sheath' + (s.layer === 'sheath' ? ' hi' : ''), cx: SC[0], cy: SC[1], r: SR });
    add(g, 'circle', { class: 'armbed', cx: SC[0], cy: SC[1], r: 81 });
    for (var w = 0; w < 42; w++) { var q = polar(SC, 75.5, w * 360 / 42); add(g, 'circle', { class: 'wirearm', cx: r1(q[0]), cy: r1(q[1]), r: 5 }); }
    if (s.layer === 'armour') { add(g, 'circle', { class: 'hiline', cx: SC[0], cy: SC[1], r: 81 }); add(g, 'circle', { class: 'hiline', cx: SC[0], cy: SC[1], r: 70 }); }
    add(g, 'circle', { class: 'bedding' + (s.layer === 'bedding' ? ' hi' : ''), cx: SC[0], cy: SC[1], r: 70 });
    var warm = hideT ? 0 : K.clamp((T - +p.Ta) / (lim - +p.Ta + 1e-9), 0, 1), over = !hideT && T > lim;
    [90, 210, 330].forEach(function (a) {
      var c = polar(SC, 29.5, a);
      add(g, 'circle', { class: 'ins' + (s.layer === 'insulation' ? ' hi' : ''), cx: r1(c[0]), cy: r1(c[1]), r: 25 });
      add(g, 'circle', { class: 'cu' + (s.layer === 'conductor' ? ' hi' : ''), cx: r1(c[0]), cy: r1(c[1]), r: 18 });
      if (warm > 0.01) add(g, 'circle', { class: 'warm', cx: r1(c[0]), cy: r1(c[1]), r: 16.5, 'fill-opacity': r1(warm * 90) / 100 });
      if (over) add(g, 'circle', { class: 'overl', cx: r1(c[0]), cy: r1(c[1]), r: 18 });
    });
    // Heat out through every layer: thicker arrows for more heat made.
    if (s.arrows !== false && heat > 0.002) {
      var sw = 1.4 + 4.6 * heat;
      [[90, 29.5], [150, 40], [210, 29.5], [270, 40]].forEach(function (k) {
        arrow(g, 'harr', 'harrh', polar(SC, k[1], k[0]), polar(SC, SR + 30, k[0]), 9 + sw * 1.6, sw);
      });
    }
    // The givens not on a shown control.
    var gv = [];
    if (!seen(cI)) gv.push(num(p.I) + ' A');
    if (!seen(cWay)) gv.push(WAYNAME[way]);
    if (!seen(cTa)) gv.push(num(p.Ta) + ' °C air');
    if (way === 'insulation' && gv.indexOf(WAYNAME[way]) < 0) gv.push('hatched: thermal insulation');
    if (gv.length) add(labels, 'text', { class: 'tb', x: 16, y: 272 }, gv.join(', '));

    if (s.triangle) { drawTriangle(labels, s, 430, 46); return 284; }
    if (!s.life) {   // the layers' names
      var nm = [['sheath', 'PVC sheath', polar(SC, 86.5, 40)], ['armour', 'steel wire armour', polar(SC, 75.5, 22)], ['bedding', 'PVC bedding', polar(SC, 63, 2)],
        ['insulation', (ins === 'pvc' ? 'PVC' : 'XLPE') + ' insulation', polar(polar(SC, 29.5, 330), 21.5, -15)], ['conductor', 'copper conductor', polar(polar(SC, 29.5, 330), 10, -60)]];
      nm.forEach(function (n, i) {
        var yy = 44 + 36 * i;
        if (ask === 'layer' && s.layer === n[0]) { add(g, 'line', { class: 'lead', x1: 270, y1: yy - 5, x2: r1(n[2][0]), y2: r1(n[2][1]) }); askTag(labels, 274, yy - 6, 56, '?', 'start'); }
        else leader(g, labels, 274, yy, n[2], n[1], s.layer === n[0] ? 'tn' : 't');
      });
    } else {   // the life bar, upright where the names were: a share of its life at the limit, full at or below it
      var LX = 318, LW = 28, LT = 48, LB = 214, Lf = K.clamp(o.L, 0, 1), ly = function (f) { return LB - f * (LB - LT); };
      add(labels, 'text', { class: 'tb', x: LX + LW / 2, y: 30, 'text-anchor': 'middle' }, 'insulation life');
      add(g, 'rect', { class: 'lbox', x: LX, y: LT, width: LW, height: LB - LT, rx: 4 });
      if (ask === 'L') askTag(labels, LX + LW / 2, (LT + LB) / 2, 44, '?');
      else if (Lf * (LB - LT) > 0.5) add(g, 'rect', { class: 'lfill', x: LX, y: r1(ly(Lf)), width: LW, height: r1(Lf * (LB - LT)), rx: 4 });
      [[1, 'full'], [0.5, 'half'], [0.25, 'a quarter']].forEach(function (k) {
        if (ask === 'L' && k[0] < 1) return;   // the ? would sit on a level and read as an answer
        var yk = r1(ly(k[0]));
        if (k[0] < 1) add(g, 'line', { class: 'ltick', x1: LX - 4, y1: yk, x2: LX + LW + 4, y2: yk });
        add(labels, 'text', { class: 'tm', x: LX + LW + 10, y: yk + 5 }, k[1]);
      });
      add(labels, 'text', { class: 'tm', x: LX - 54, y: 234 }, 'full: its life at ' + lim + ' °C');
      if (!seen(cStep) && ask !== 'L') add(labels, 'text', { class: 'tm', x: LX - 54, y: 254 }, 'halving step: ' + (+p.halve || 10) + ' °C');
    }
    // The thermometer: 0 to 150 °C, the limit's line, the air's tick, the halving steps.
    var y = function (t) { return 214 - K.clamp(t, 0, TTOP) / TTOP * 180; };
    tube(g, TX, 26, 214, 232, hideT ? null : y(T));
    if (hideT) askTag(labels, TX, 150, 40, '?');
    add(g, 'line', { class: 'limit', x1: TX - 16, y1: r1(y(lim)), x2: TX + 16, y2: r1(y(lim)) });
    add(labels, 'text', { class: 'tb', x: TX - 20, y: r1(y(lim) + 5), 'text-anchor': 'end' }, lim + ' °C');
    add(g, 'line', { class: 'airt', x1: TX + 8, y1: r1(y(+p.Ta)), x2: TX + 17, y2: r1(y(+p.Ta)) });
    add(labels, 'text', { class: 'ta', x: TX + 20, y: r1(y(+p.Ta) + 5) }, 'air');
    if (s.life) for (var k2 = 1; lim + k2 * (+p.halve || 10) <= TTOP; k2++) { var yk2 = r1(y(lim + k2 * (+p.halve || 10))); add(g, 'line', { class: 'stept', x1: TX + 8, y1: yk2, x2: TX + 15, y2: yk2 }); }
    if (over) add(labels, 'text', { class: 'tw', x: 548, y: 272, 'text-anchor': 'end' }, 'over its limit');
    return 284;
  }

  // ---- 'ir': five yearly insulation resistance readings ----
  function irChart(g, labels, s, p, ask) {
    var raw = cfg.ir.raw, temps = cfg.ir.temps, cor = raw.map(function (v, i) { return corrected(v, temps[i]); });
    var showCorr = p.corr !== false && p.corr !== 'false', vals = showCorr ? cor : raw;
    var X0 = 84, X1 = 540, Y0 = 46, Y1 = 220, top = 2500;
    var x = function (i) { return X0 + (i + 0.5) / raw.length * (X1 - X0); }, y = function (v) { return Y1 - v / top * (Y1 - Y0); };
    add(g, 'line', { class: 'axisl', x1: X0, y1: Y1, x2: X1, y2: Y1 });
    add(g, 'line', { class: 'axisl', x1: X0, y1: Y0, x2: X0, y2: Y1 });
    [0, 1000, 2000].forEach(function (v) {
      add(g, 'line', { class: 'gridl', x1: X0, y1: r1(y(v)), x2: X1, y2: r1(y(v)) });
      add(labels, 'text', { class: 'tm', x: X0 - 8, y: r1(y(v) + 5), 'text-anchor': 'end' }, String(v));
    });
    add(labels, 'text', { class: 'ta', x: X0, y: Y0 - 22 }, showCorr ? 'MΩ, each corrected to ' + IRBASE + ' °C' : 'MΩ, as read');
    var warmIdx = function (i) { return temps[i] > IRBASE; }, hideC = function (i) { return ask === 'corr' && showCorr && warmIdx(i); };
    raw.forEach(function (v, i) {
      add(labels, 'text', { class: 't', x: r1(x(i)), y: Y1 + 22, 'text-anchor': 'middle' }, 'year ' + (i + 1));
      if (s.raw || !showCorr) add(labels, 'text', { class: 'tm', x: r1(x(i)), y: Y1 + 44, 'text-anchor': 'middle' }, 'at ' + temps[i] + ' °C');
    });
    // The joining line (hidden while a corrected value is asked).
    if (!(ask === 'corr' && showCorr)) add(g, 'path', { class: showCorr ? 'irline' : 'irraw', d: 'M' + vals.map(function (v, i) { return r1(x(i)) + ' ' + r1(y(v)); }).join('L') });
    // The raw readings beside the corrected ones, each warm one lifted by × 2 per 10 °C.
    if (showCorr && s.raw) raw.forEach(function (v, i) {
      if (!warmIdx(i)) return;
      add(g, 'circle', { class: 'rawdot', cx: r1(x(i)), cy: r1(y(v)), r: 6 });
      add(labels, 'text', { class: 'tm', x: r1(x(i) + 12), y: r1(y(v) + 18) }, String(v));
      if (!hideC(i)) {
        arrow(g, 'liftl', 'lifth', [x(i), y(v) - 9], [x(i), y(cor[i]) + 10], 8);
        add(labels, 'text', { class: 'ta', x: r1(x(i) + 10), y: r1((y(v) + y(cor[i])) / 2 + 5) }, '× ' + num(Math.pow(2, (temps[i] - IRBASE) / 10)));
      }
    });
    // Each value beside its dot, on the side no line runs through (above, below, right, then left).
    var segs = [];
    if (!(ask === 'corr' && showCorr)) for (var k = 1; k < vals.length; k++) segs.push([x(k - 1), y(vals[k - 1]), x(k), y(vals[k])]);
    if (showCorr && s.raw) raw.forEach(function (v, i) { if (warmIdx(i)) segs.push([x(i), y(v), x(i), y(cor[i])]); });
    var boxes = [];
    if (showCorr && s.raw) raw.forEach(function (v, i) { if (warmIdx(i)) { boxes.push([x(i) + 10, y(v) + 4, x(i) + 14 + String(v).length * 9, y(v) + 20]); boxes.push([x(i) + 8, (y(v) + y(cor[i])) / 2 - 10, x(i) + 40, (y(v) + y(cor[i])) / 2 + 8]); } });
    vals.forEach(function (v, i) {
      if (hideC(i)) { askTag(labels, x(i), y(raw[i]) - 30, 40, '?'); return; }
      add(g, 'circle', { class: showCorr ? 'irdot' : 'rawdot', cx: r1(x(i)), cy: r1(y(v)), r: 6.5 });
      var at = clearSpot(x(i), y(v), String(v), segs, boxes);
      boxes.push(at.box);
      add(labels, 'text', { class: 'tb', x: r1(at.x), y: r1(at.y), 'text-anchor': at.anchor }, String(v));
    });
    return Y1 + (s.raw || !showCorr ? 56 : 34);
  }

  // A spot for a label beside a dot at (x, y): the first of above, below, right, left whose box no segment
  // crosses and no box already taken overlaps (viewBox units; 16 px bold digits are about 9.6 wide).
  function clearSpot(x, y, text, segs, boxes) {
    var w = text.length * 9.6 + 4, tries = [[x, y - 13, 'middle'], [x, y + 25, 'middle'], [x + 12, y + 6, 'start'], [x - 12, y + 6, 'end']];
    for (var i = 0; i < tries.length; i++) {
      var t = tries[i], x0 = t[2] === 'middle' ? t[0] - w / 2 : t[2] === 'start' ? t[0] : t[0] - w, box = [x0 - 2, t[1] - 15, x0 + w + 2, t[1] + 4];
      var hit = segs.some(function (sg) {
        for (var k = 0; k <= 24; k++) { var px = sg[0] + (sg[2] - sg[0]) * k / 24, py = sg[1] + (sg[3] - sg[1]) * k / 24; if (px >= box[0] && px <= box[2] && py >= box[1] && py <= box[3]) return true; }
        return false;
      }) || boxes.some(function (b) { return b[0] < box[2] && b[2] > box[0] && b[1] < box[3] && b[3] > box[1]; });
      if (!hit) return { x: t[0], y: t[1], anchor: t[2], box: box };
    }
    return { x: x, y: y - 13, anchor: 'middle', box: [x - w / 2, y - 28, x + w / 2, y - 9] };
  }

  function draw() {
    if (!svg || !last) return;
    var s = S(), p = last.p, o = last.o, ask = askOf(), view = viewOf(s), H;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {}), labels = add(svg, 'g', {});
    if (view === 'core') { core(g, labels, s, p, o, ask); H = 262; }
    else if (view === 'heat') H = thermo(g, labels, s, p, ask);
    else if (view === 'swa') H = swa(g, labels, s, p, o, ask);
    else H = irChart(g, labels, s, p, ask);
    svg.setAttribute('viewBox', '0 0 560 ' + H);

    // What it says to a screen reader.
    var words;
    if (view === 'core') words = 'One core of an XLPE cable cut across: a copper conductor, a ring of XLPE ' + num(p.t) + ' mm thick, and an earthed metal layer round it, with ' + num(p.V) + ' kV across the ring. ' +
      (ask === 'E' || ask === 'verdict' ? 'Whether it holds is the question.' : o.E > BAND[1] ? 'The field is past XLPE\'s strength band: a spark crosses the ring and it breaks down.' : o.E >= BAND[0] ? 'The field is inside XLPE\'s strength band: it may break down.' : 'The field is below XLPE\'s strength band: it holds.');
    else if (view === 'heat') words = 'A thermometer for the conductor at ' + deg(p.temp) + ', marked at PVC 70 °C, XLPE and EPR 90 °C, and the thermal classes B 130 °C, F 155 °C and H 180 °C' +
      (ask === 'over' ? '; which it passes is the question.' : '; ' + (MARKS.filter(function (m) { return +p.temp > m[1]; }).map(function (m) { return m[0]; }).join(', ') || 'none') + ' over the limit.');
    else if (view === 'swa') words = 'A three-core steel wire armoured cable cut across: copper conductors in ' + (insOf(s) === 'pvc' ? 'PVC' : 'XLPE') + ' insulation, PVC bedding, steel armour wires and a PVC sheath, ' + WAYNAME[HARD[p.way] ? p.way : 'alone'] + ', carrying ' + num(p.I) + ' A in ' + num(p.Ta) + ' °C air. ' +
      (ask === 'T' ? 'Its temperature is the question.' : 'Heat flows out through every layer; the conductors sit ' + (o.T > LIMIT[insOf(s)] ? 'over the insulation\'s limit.' : 'within the limit.')) +
      (s.life ? ' A life bar shows ' + (ask === 'L' ? 'a share that is the question.' : 'its life against its life at the limit.') : '');
    else words = 'Five yearly insulation resistance readings, ' + (p.corr === false ? 'as read' : 'corrected to 20 °C') + ': ' + (ask === 'corr' ? 'the corrected values of the warm readings are the question.' : (p.corr === false ? cfg.ir.raw : cfg.ir.raw.map(function (v, i) { return corrected(v, cfg.ir.temps[i]); })).join(', ') + ' MΩ.');
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function seen(c) { return !!(c && c.el && c.el.style.display !== 'none'); }   // shown on this step (arrange runs before draw)
  function arrange() {
    var s = S(), ask = askOf(), view = viewOf(s), w = want(s);
    var on = function (id, v) { return w.indexOf(id) >= 0 && view === v; };
    vis(cV, on('V', 'core') && ask !== 'E' && ask !== 'verdict');
    vis(cTh, on('t', 'core') && ask !== 'E' && ask !== 'verdict' && ask !== 'Vb');
    vis(cTemp, on('temp', 'heat') && ask !== 'over');
    vis(cI, on('I', 'swa') && ask !== 'T' && ask !== 'Iz' && ask !== 'L');
    vis(cTa, on('Ta', 'swa') && ask !== 'T' && ask !== 'Iz' && ask !== 'L');
    vis(cWay, on('way', 'swa') && ask !== 'T' && ask !== 'Iz' && ask !== 'L');
    vis(cStep, on('halve', 'swa') && ask !== 'L');
    vis(cCorr, on('corr', 'ir') && ask !== 'corr');
    card.controls.style.display = [cV, cTh, cTemp, cI, cTa, cWay, cStep, cCorr].some(function (c) { return c.el.style.display !== 'none'; }) ? '' : 'none';
    var asked = readoutsOf(s), any = false, home = { core: ['E', 'Vb'], swa: ['T', 'Iz', 'L'] }[view] || [];
    ['E', 'Vb', 'T', 'Iz', 'L'].forEach(function (id) { var sh = asked.indexOf(id) >= 0 && home.indexOf(id) >= 0; RO[id].el.style.display = sh ? '' : 'none'; any = any || sh; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      V: deep({ min: 0, max: 50, step: 1, value: 10 }, lesson.V),
      t: deep({ min: 0.5, max: 2, step: 0.1, value: 1 }, lesson.t),
      temp: deep({ min: 20, max: 200, step: 5, value: 70 }, lesson.temp),
      I: deep({ min: 0, max: 150, step: 5, value: 50 }, lesson.I),
      Ta: deep({ min: 10, max: 50, step: 5, value: 30 }, lesson.Ta),
      rating: lesson.rating || 100,
      ir: deep({ raw: [2000, 950, 1800, 600, 700], temps: [20, 30, 20, 30, 20] }, lesson.ir),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 262', width: '100%', role: 'img', 'aria-label': 'A cable cut across' });
    card.fig.appendChild(svg);
    cV = K.control({ id: 'V', label: 'Voltage across the ring', min: cfg.V.min, max: cfg.V.max, step: cfg.V.step, value: cfg.V.value, unit: 'kV', snap: [20, 40], into: card.controls });
    cTh = K.control({ id: 't', label: 'Thickness', min: cfg.t.min, max: cfg.t.max, step: cfg.t.step, value: cfg.t.value, unit: 'mm', into: card.controls });
    cTemp = K.control({ id: 'temp', label: 'Conductor temperature', min: cfg.temp.min, max: cfg.temp.max, step: cfg.temp.step, value: cfg.temp.value, unit: '°C', snap: [70, 90, 130, 155, 180], into: card.controls });
    cI = K.control({ id: 'I', label: 'Current', min: cfg.I.min, max: cfg.I.max, step: cfg.I.step, value: cfg.I.value, unit: 'A', snap: [cfg.rating], into: card.controls });
    cTa = K.control({ id: 'Ta', label: 'Air temperature', min: cfg.Ta.min, max: cfg.Ta.max, step: cfg.Ta.step, value: cfg.Ta.value, unit: '°C', into: card.controls });
    cWay = K.choice({ id: 'way', label: 'Way out', options: [{ value: 'alone', label: 'Alone in air' }, { value: 'bunched', label: 'In a bunch' }, { value: 'insulation', label: 'In insulation' }], value: 'alone', into: card.controls });
    cStep = K.choice({ id: 'halve', label: 'Halving step', options: [{ value: '10', label: '10 °C' }, { value: '8', label: '8 °C' }, { value: '5', label: '5 °C' }], value: '10', into: card.controls });
    cCorr = K.toggle({ id: 'corr', label: 'Correct each reading to 20 °C', value: true, into: card.controls });
    RO.E = K.readout({ id: 'E', label: 'Field', fmt: function (v) { return num(v) + ' kV/mm'; }, into: card.readouts });
    RO.Vb = K.readout({ id: 'Vb', label: 'Breakdown voltage', into: card.readouts });
    RO.T = K.readout({ id: 'T', label: 'Conductor temperature', fmt: function (v) { return v > TTOP ? 'over ' + TTOP + ' °C' : deg(v); }, into: card.readouts });
    RO.Iz = K.readout({ id: 'Iz', label: 'Rating here', fmt: function (v) { return num(v) + ' A'; }, into: card.readouts });
    RO.L = K.readout({ id: 'L', label: 'Life, 1 = life at limit', fmt: function (v) { return v < 0.01 ? 'under 0.01' : v < 10 ? K.fmt(v, { decimals: 2 }) : K.fmt(+v.toPrecision(3)); }, into: card.readouts });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand.
    // (No {source} links on checks a lesson's Sources lack: i5 lists neither IEEE's nor ZVEI's page, and i6 lists
    // ZVEI's but not IEEE's. One canvas serves all three lessons, and a page may name only its own lesson's
    // sources. The facts stay checked; i3's sources carry them.)
    K.check('Polymeric materials such as XLPE used in power cables have dielectric strengths of 20 to 40 kV/mm under ideal conditions', function () { return BAND[0] === 20 && BAND[1] === 40; });
    K.check('Field = voltage ÷ thickness: 10 kV across 1 mm is 10 kV/mm and holds; 10 kV across 0.5 mm reaches the band at 20 kV/mm; 50 kV across 1 mm is past it. Breakdown voltage = strength × thickness: 20 to 40 kV for 1 mm, 10 to 20 kV for 0.5 mm', function () {
      var a = solve({ V: 10, t: 1, I: 0, Ta: 30, way: 'alone', halve: 10 }), b = solve({ V: 10, t: 0.5, I: 0, Ta: 30, way: 'alone', halve: 10 }), c = solve({ V: 50, t: 1, I: 0, Ta: 30, way: 'alone', halve: 10 });
      return a.E === 10 && a.E < BAND[0] && b.E === 20 && c.E > BAND[1] && a.Vb === '20 to 40 kV' && b.Vb === '10 to 20 kV';
    });
    K.check('PVC has a maximum working temperature of 70 °C, XLPE 90 °C', function () { return LIMIT.pvc === 70 && LIMIT.xlpe === 90 && MARKS[0][1] === 70 && MARKS[1][1] === 90; },
      { source: 'https://uk.prysmian.com/media/news/pvc-vs-xlpe' });
    K.check('Insulation materials are divided into thermal classes, B = 130 °C, F = 155 °C, H = 180 °C', function () { return MARKS[2][1] === 130 && MARKS[3][1] === 155 && MARKS[4][1] === 180; });
    K.check('The heat balance: 100 A alone in 30 °C air settles at 90 °C; 50 A at 30 + 60 ÷ 4 = 45 °C; 50 A in thermal insulation at 30 + 4 × 15 = 90 °C. Ratings: 100 × √(1 ÷ 4) = 50 A in insulation, 70.7 A in a bunch, 100 × √(40 ÷ 60) = 81.6 A alone in 50 °C air; PVC rated 100 A in 30 °C air: 70.7 A in 50 °C air', function () {
      var T = function (I, Ta, w) { return Ta + riseOf('xlpe', I, w); };
      return K.near(T(100, 30, 'alone'), 90, 1e-9) && K.near(T(50, 30, 'alone'), 45, 1e-9) && K.near(T(50, 30, 'insulation'), 90, 1e-9) &&
        K.near(ratingOf('xlpe', 30, 'insulation'), 50, 1e-9) && num(ratingOf('xlpe', 30, 'bunched')) === '70.7' && num(ratingOf('xlpe', 50, 'alone')) === '81.6' &&
        num(ratingOf('pvc', 50, 'alone')) === '70.7' && K.near(ratingOf('xlpe', 30, 'alone'), 100, 1e-9) && ratingOf('pvc', 70, 'alone') === 0;
    });
    K.check('Life halves for each step over the limit: 100 A in 40 °C air runs at 100 °C, life 0.50; in 50 °C air at 110 °C, 0.25; at 100 °C an 8 °C step gives 0.42 and a 5 °C step 0.25; at 90 °C it is 1', function () {
      var L = function (Ta, st) { return lifeOf('xlpe', Ta + riseOf('xlpe', 100, 'alone'), st); };
      return K.near(L(40, 10), 0.5, 1e-12) && K.near(L(50, 10), 0.25, 1e-12) && K.fmt(L(40, 8), { decimals: 2 }) === '0.42' && K.near(L(40, 5), 0.25, 1e-12) && K.near(L(30, 10), 1, 1e-12) && lifeOf('pvc', 80, 10) === 0.5;
    });
    K.check('Corrected to 20 °C, doubling for each 10 °C a reading was taken above it, 2000, 950 at 30 °C, 1800, 600 at 30 °C and 700 MΩ read 2000, 1900, 1800, 1200 and 700 MΩ', function () {
      var c = [2000, 950, 1800, 600, 700].map(function (v, i) { return corrected(v, [20, 30, 20, 30, 20][i]); });
      return c.join() === '2000,1900,1800,1200,700' && corrected(1000, 30) === 2000;
    });
    K.check('The VIR triangle reads out V = I × R with V covered, and I = V ÷ R with I covered', function () {
      var g = K.svg('g'), rule = function (cv) { while (g.firstChild) g.removeChild(g.firstChild); drawTriangle(g, { triangle: 'VIR', cover: cv }, 0, 0); return g.querySelector('.trule').textContent; };
      return rule('V') === 'V = I × R' && rule('I') === 'I = V ÷ R' && rule('R') === 'R = V ÷ I';
    });
  }

  function show(state) {
    state = state || {};
    if (!cV) return;
    ['V', 't', 'temp', 'I', 'Ta'].forEach(function (k) { var c = { V: cV, t: cTh, temp: cTemp, I: cI, Ta: cTa }[k]; if (state[k] != null) c.set(state[k], true); });
    if (state.way) cWay.set(state.way, true);
    if (state.halve != null) cStep.set(String(state.halve), true);
    cCorr.set(state.corr !== false, true);
  }

  return { mount: mount, show: show };
})();
