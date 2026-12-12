/* ===== The sweep canvas: Module 5's frequency sweeps (Single-phase AC circuits and phasors), lessons i2 and i5 =====
   A frequency slider sets the supply's frequency; on the right, graphs against frequency with a dot on each curve at the
   slider's frequency and a dashed line down through them; on the left, phasors frozen at one moment, their lengths set
   by the same frequency. Coil things are teal, capacitor things magenta (labelled), the sums (Z, the supply current)
   navy, the shared reference arrow ink. Three views:
     reactance (i2): a coil and a capacitor, each on its own 230 V supply. Left: each one's V flat and its current
       arrow, the coil's IL straight down (lags 90°), the capacitor's IC straight up (leads 90°), each as long as its
       current, I = V ÷ X. Right: reactance against frequency: XL = 2πfL a straight line rising from zero, XC = 1 ÷ (2πfC)
       a curve falling from the top. They cross at one frequency (marked on request).
     series (i5): R, L and C in series on 230 V. Left: the current I flat (the reference), VR along it, VL straight up,
       VC straight down, all from one point, each with its value; VL and VC turn red (a warning) when they are more
       than the supply: at resonance each is Q times it. Right, top: XL, XC and Z = √(R² + (XL − XC)²) against
       frequency; under it the current, I = V ÷ Z, peaking where XL = XC. Q's bandwidth on request.
     parallel (i5): the coil and the capacitor in parallel on 230 V (ideal parts). Left: V flat, IL down, IC up beside
       it, and the supply current I, their difference, labelled with its value ("I supply 2.57 A") on its own arrow's
       side of V, a clear line from IL's and IC's labels. Right: XL, XC and the pair's impedance, two branches (each
       labelled Z) that run off the top near resonance; under it the supply current, falling to zero at resonance.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made):
     V                          the supply in V RMS (default 230)
     L, C, R                    the coil in H, the capacitor in µF and the series resistor in Ω (defaults 0.5 H and 10 µF,
                                lesson i2's; 10 Ω). Lesson i5 sets L: 0.1, C: 100 (fr = 50.3 Hz).
     f: {min, max, step, value} the frequency slider in Hz (default 20 to 100 in 1 Hz steps, opening on 50). It snaps to
                                the frequency where XL = XC, and to 50 and 60 Hz.
     ohms                       the reactance graph's top in Ω (default: the largest reactance in the range, rounded up)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'reactance' (default) | 'series' | 'parallel'
     f          the frequency on entering, in Hz (left out: kept as it was; within 0.05 Hz of a snap value lands on it
                exactly: 50.33 for i5's resonance, 71.18 for i2's crossing). The slider shows three figures (50.3 Hz).
     controls   what Dan may use: 'f' (the frequency slider) (default ['f']); [] for none
     cross      true: where XL = XC marked: a ring on the crossing, a dashed line down to the frequency axis and its
                frequency ("XL = XC at 71.2 Hz"; series and parallel: "fr 50.3 Hz")
     band       series: the bandwidth on the current graph: the 0.707 × peak line between the two frequencies where the
                current falls to it, "bandwidth 15.9 Hz" (fr ÷ Q) beside it, and "0.707 × peak" where it fits
     phasor     false: the phasors left out (the graphs alone, wider)
     rule       a rule's triangle in a band underneath: 'VIX' (V on top, I and X side by side: I = V ÷ X), 'VIZ', 'VIR'
     cover      with rule: the corner under a card, the rule left read out ("I = V ÷ X", "one over: divide")
     readouts   the card's readouts: reactance any of 'XL', 'XC', 'IL', 'IC' (each part's current, I = V ÷ X);
                series and parallel any of 'XL', 'XC', 'Z', 'I' (the supply current), 'Q' (XL ÷ R at resonance)
                (default: reactance ['XL', 'XC', 'IL', 'IC'], series and parallel ['XL', 'XC', 'Z', 'I']). The phasors'
                volts (series) and branch amps (parallel) have their homes on the drawing.
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                'XL' | 'XC' (that curve's dot, as a "?"; its readout) | 'cross' (the crossing's label: "?") |
                'VL' | 'VC' | 'VR' (series: that value on the phasor) | 'IL' | 'IC' (parallel: that value on the
                phasor; reactance: their readouts) |
                'bw' (the bandwidth's value; its marker reads "bandwidth ?") |
                'I' | 'Z' (series and parallel: the Z curve, the current curve and their dots are left out, since
                either reads off the answer, I = V ÷ Z; the phasors keep their names without values, since those
                give it too; the ? sits on the dashed line half way up its graph) | 'Q' (its readout).
                The frequency slider is held while it is open. The kit does not hide readouts: leave the asked one,
                and with 'Z' or 'I' the other of the two, out of the step's readouts.
                A ? marker never runs off the drawing: it takes a spot a little farther out instead.
   HEIGHT       about 600 to 620 px with the slider and four readouts; the rule's band adds about 80 px, so a step
                with a rule shows two readouts at most.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var TAU = 2 * Math.PI;
  var GX0 = 262, GX1 = 546;          // the graphs' frequency axis (x)
  var OX = 34;                       // the phasors' origin (x)

  var cfg, card, svg, art, cF;
  var RO = {};
  var last = null;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function num(v) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0';
    var s = String(+(+v).toPrecision(3));
    if (/e/.test(s)) s = (+v).toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('-', '−');
  }
  function niceTop(x) { var st = Math.pow(10, Math.floor(Math.log10(x))) / 2; return Math.ceil(x / st - 1e-9) * st; }

  // ---- the model: the reactances, the impedance and the current at frequency f ----
  function XLof(f) { return TAU * f * cfg.L; }
  function XCof(f) { return 1 / (TAU * f * cfg.C * 1e-6); }
  function frOf() { return 1 / (TAU * Math.sqrt(cfg.L * cfg.C * 1e-6)); }
  function seriesAt(f) {
    var XL = XLof(f), XC = XCof(f), X = XL - XC, Z = Math.sqrt(cfg.R * cfg.R + X * X), I = cfg.V / Z;
    return { XL: XL, XC: XC, Z: Z, I: I, VR: I * cfg.R, VL: I * XL, VC: I * XC };
  }
  function parallelAt(f) {
    var XL = XLof(f), XC = XCof(f), IL = cfg.V / XL, IC = cfg.V / XC, I = Math.abs(IL - IC);
    return { XL: XL, XC: XC, IL: IL, IC: IC, I: I, Z: I > 1e-9 ? cfg.V / I : 1e12 };
  }
  function viewOf(s) { return s.view === 'series' || s.view === 'parallel' ? s.view : 'reactance'; }
  function S() { return card ? card.state() || {} : {}; }
  function solve(p) {
    var f = +p.f, v = viewOf(S()), o;
    if (v === 'reactance') { var XL = XLof(f), XC = XCof(f); o = { XL: XL, XC: XC, IL: cfg.V / XL, IC: cfg.V / XC, Z: 0, I: 0 }; }
    else if (v === 'series') { var a = seriesAt(f); o = { XL: a.XL, XC: a.XC, Z: a.Z, I: a.I, IL: 0, IC: 0, dVR: a.VR, dVL: a.VL, dVC: a.VC }; }
    else { var b = parallelAt(f); o = { XL: b.XL, XC: b.XC, Z: b.Z, I: b.I, IL: 0, IC: 0, dIL: b.IL, dIC: b.IC }; }
    o.Q = XLof(frOf()) / cfg.R;
    return o;
  }

  // ---- what the step shows ----
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function want(s) { return s.controls || ['f']; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function poly(pts) { return 'M' + pts.map(function (q) { return r1(q[0]) + ' ' + r1(q[1]); }).join('L'); }
  function tagW(text) { return Math.round(String(text).length * 9.2 + 18); }
  function askTag(g, x, y, w, text, anchor) {
    var x0 = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 14), width: w, height: 28, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x0 + w / 2), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  var segs = [], placed = [], pend = [];
  var ASKNAME = { bw: 'bandwidth' };   // an asked key's ? marker says its name in full where the key is a short form
  function seg(p, q) { segs.push([p[0], p[1], q[0], q[1]]); }
  // Upright dashed guides (the slider's frequency, the drops from a crossing) are drawn last, in pieces round any label.
  var vls = [];
  function vline(g, cls, x, ya, yb) { vls.push([g, cls, x, Math.min(ya, yb), Math.max(ya, yb)]); }
  function drawVlines() {
    vls.forEach(function (v) {
      var parts = [[v[3], v[4]]];
      placed.forEach(function (b) {
        if (v[2] < b.x0 - 3 || v[2] > b.x1 + 3) return;
        var out = [];
        parts.forEach(function (pt) {
          if (b.y1 + 3 <= pt[0] || b.y0 - 3 >= pt[1]) { out.push(pt); return; }
          if (b.y0 - 3 > pt[0]) out.push([pt[0], b.y0 - 3]);
          if (b.y1 + 3 < pt[1]) out.push([b.y1 + 3, pt[1]]);
        });
        parts = out;
      });
      parts.forEach(function (pt) { if (pt[1] - pt[0] > 3) add(v[0], 'line', { class: v[1], x1: r1(v[2]), y1: r1(pt[0]), x2: r1(v[2]), y2: r1(pt[1]) }); });
    });
    vls = [];
  }
  function line(g, cls, p, q) { add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(q[0]), y2: r1(q[1]) }); seg(p, q); }
  function curve(g, cls, pts) { if (pts.length > 1) { add(g, 'path', { class: cls, d: poly(pts) }); for (var i = 1; i < pts.length; i++) seg(pts[i - 1], pts[i]); } }
  function arrow(g, cls, p, q, head) {
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), h = head || 11;
    if (L < 1.5) return false;
    seg(p, q);
    if (L < h + 2) { add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(q[0]), y2: r1(q[1]) }); return true; }
    var ux = dx / L, uy = dy / L, bx = q[0] - ux * h, by = q[1] - uy * h, w = h * 0.5;
    add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(bx + ux), y2: r1(by + uy) });
    add(g, 'path', { class: cls + 'h', d: 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
    return true;
  }
  // ---- labels: each asks for a few spots, best first; it takes the first clear of every line and label ----
  // gap: how far (in units) the label keeps from every other label, above and below (default 2).
  function lab(g, cls, key, text, cands, optional, gap) { pend.push({ g: g, cls: cls, key: key, text: text, cands: cands, optional: !!optional, gap: gap || 2 }); }
  function boxOf(text, x, y, anchor, tag) {
    var w = tag ? tagW(text) : String(text).length * 8.8 + 2, x0 = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
    return tag ? { x0: x0, x1: x0 + w, y0: y - 20, y1: y + 8 } : { x0: x0, x1: x0 + w, y0: y - 13, y1: y + 4 };
  }
  function cross(a, b, c, d) {
    var o = function (p, q, r) { return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); };
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
  }
  function hits(sg, bx) {
    var a = [sg[0], sg[1]], b = [sg[2], sg[3]], m = 2, B = { x0: bx.x0 - m, x1: bx.x1 + m, y0: bx.y0 - m, y1: bx.y1 + m };
    var inside = function (p) { return p[0] > B.x0 && p[0] < B.x1 && p[1] > B.y0 && p[1] < B.y1; };
    if (inside(a) || inside(b)) return true;
    var c = [[B.x0, B.y0], [B.x1, B.y0], [B.x1, B.y1], [B.x0, B.y1]];
    for (var i = 0; i < 4; i++) if (cross(a, b, c[i], c[(i + 1) % 4])) return true;
    return false;
  }
  function badness(bx, gap) {
    var n = 0, gy = gap || 2;
    if (bx.x0 < 2 || bx.x1 > 558 || bx.y0 < 2) n += 1000;   // never off the drawing, even if every other spot is crowded
    placed.forEach(function (q) { if (bx.x0 < q.x1 + 4 && bx.x1 > q.x0 - 4 && bx.y0 < q.y1 + gy && bx.y1 > q.y0 - gy) n += 10; });
    segs.forEach(function (sg) { if (hits(sg, bx)) n += 5; });
    return n;
  }
  function placeAll(ask) {
    pend.forEach(function (L) {
      var tag = !!L.key && ask === L.key, text = tag ? (ASKNAME[L.key] || L.key) + ' ?' : L.text, best = null;
      if (L.key === 'cross' && tag) text = '?';
      for (var i = 0; i < L.cands.length; i++) {
        var c = L.cands[i], bx = boxOf(text, c[0], c[1], c[2], tag), bad = badness(bx, L.gap);
        if (!best || bad < best.bad) best = { c: c, bx: bx, bad: bad };
        if (!bad) break;
      }
      if (L.optional && best.bad) return;   // a nice-to-have label with no clear spot is left out
      placed.push(best.bx);
      if (tag) askTag(L.g, best.c[0], best.c[1] - 6, tagW(text), text, best.c[2] === 'middle' ? null : best.c[2]);
      else add(L.g, 'text', { class: L.cls, x: r1(best.c[0]), y: r1(best.c[1]), 'text-anchor': best.c[2] }, text);
    });
    pend = [];
  }
  function fixed(g, cls, text, x, y, anchor) {   // a label that never moves (axis numbers, titles): drawn now and noted
    add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, text);
    placed.push(boxOf(text, x, y, anchor || 'start'));
  }
  // Spots round a point: right, left, above, below, and the corners.
  function around(x, y, d) {
    d = d || 12;
    return [[x + d, y + 6, 'start'], [x + d, y - d, 'start'], [x + d, y + d + 12, 'start'], [x - d, y + 6, 'end'], [x - d, y - d, 'end'], [x - d, y + d + 12, 'end'], [x, y - d - 2, 'middle'], [x, y + d + 16, 'middle']];
  }

  // A ? marker's spots: close round its point first, then a little farther out (never off the drawing).
  function near(x, y) { return around(x, y, 4).concat(around(x, y, 22)); }
  // Spots beside one branch of a curve (its points, left to right): by the end that leaves the top of the graph first,
  // then along it.
  function branchSpots(pts, G) {
    var out = [], n = pts.length, ends = [];
    if (n < 2) return out;
    if (pts[n - 1][1] <= G.y0 + 0.5) ends.push(pts[n - 1]);
    if (pts[0][1] <= G.y0 + 0.5) ends.push(pts[0]);
    ends.forEach(function (q) { out.push([q[0] - 10, q[1] + 16, 'end'], [q[0] + 10, q[1] + 16, 'start'], [q[0] - 10, q[1] + 34, 'end'], [q[0] + 10, q[1] + 34, 'start']); });
    [0.5, 0.25, 0.75, 0.1, 0.9].forEach(function (t) {
      var q = pts[Math.round(t * (n - 1))];
      out.push([q[0] - 10, q[1] - 4, 'end'], [q[0] + 10, q[1] + 16, 'start'], [q[0] + 10, q[1] - 6, 'start'], [q[0] - 10, q[1] + 18, 'end']);
    });
    return out;
  }

  // ---- the rule's triangle (Module 1's drawTriangle; CLAUDE.md: three single values only), its rule read beside it ----
  var RULES = { VIX: ['V', 'I', 'X'], VIZ: ['V', 'I', 'Z'], VIR: ['V', 'I', 'R'] };
  function ruleText(L3, cov) {
    var top = L3[0], lf = L3[1], rt = L3[2];
    return !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
  }
  function drawRule(g, name, cover, cx, ty) {
    var L3 = RULES[name];
    if (!L3) return ty;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = cover != null && L3.indexOf(String(cover)) >= 0 ? String(cover) : '';
    var w = 120, h = 86, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 9]; spots[lf] = [cx - w * 0.22, bot - 11]; spots[rt] = [cx + w * 0.22, bot - 11];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - 15), y: r1(at[1] - 17), width: 30, height: 22, rx: 6 });
      else add(g, 'text', { class: 'tlets', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var tx = cx + w / 2 + 24;
    add(g, 'text', { class: 'ta', x: r1(tx), y: r1(ty + 22) }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: r1(tx), y: r1(ty + 52) }, ruleText(L3, cov));
    if (cov) add(g, 'text', { class: 'tm', x: r1(tx), y: r1(ty + 78) }, cov === top ? 'side by side: multiply' : 'one over: divide');
    return bot;
  }

  // ---- a graph against frequency: its box, axis numbers and curves ----
  function graph(g, y0, y1, top, title, unit, x0) {
    var xf = function (f) { return x0 + (f - cfg.f.min) / (cfg.f.max - cfg.f.min) * (GX1 - x0); };
    var yv = function (v) { return y1 - Math.min(v, top * 1.0) / top * (y1 - y0); };
    line(g, 'axis', [x0, y1], [GX1, y1]);
    line(g, 'axis', [x0, y0], [x0, y1]);
    for (var k = 1; k <= 4; k++) add(g, 'line', { class: 'grid', x1: x0, y1: r1(y1 - k / 4 * (y1 - y0)), x2: GX1, y2: r1(y1 - k / 4 * (y1 - y0)) });
    var ticks = (y1 - y0) > 150 ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1];
    ticks.forEach(function (t) { fixed(g, 'tk', num(top * t), x0 - 7, y1 - t * (y1 - y0) + 5, 'end'); });
    fixed(g, 'ta', title + ' (' + unit + ')', x0 - 30, y0 - 12, 'start');
    return { xf: xf, yv: yv, y0: y0, y1: y1 };
  }
  function fAxis(g, G, x0) {
    var span = cfg.f.max - cfg.f.min;
    [0, 0.25, 0.5, 0.75, 1].forEach(function (t) {
      var f = cfg.f.min + t * span;
      add(g, 'line', { class: 'axis', x1: r1(G.xf(f)), y1: G.y1, x2: r1(G.xf(f)), y2: G.y1 + 5 });
      fixed(g, 'tk', num(f), G.xf(f), G.y1 + 22, t === 1 ? 'end' : 'middle');
    });
    fixed(g, 'tk', 'frequency (Hz)', (x0 + GX1) / 2, G.y1 + 44, 'middle');
  }
  function sample(fn, G, top) {   // a curve's points inside its graph (clipped at the top)
    var pts = [], out = [], n = 90;
    for (var k = 0; k <= n; k++) {
      var f = cfg.f.min + (cfg.f.max - cfg.f.min) * k / n, v = fn(f);
      if (v <= top) pts.push([G.xf(f), G.yv(v)]);
      else { if (pts.length) { pts.push([G.xf(f), G.y0]); out.push(pts); } pts = []; }
    }
    if (pts.length) out.push(pts);
    return out;
  }
  // Spots beside a curve at several points along it, over it and under it (inside its graph).
  function alongSpots(fn, G, top, shares) {
    var out = [];
    shares.forEach(function (t) {
      var f = cfg.f.min + t * (cfg.f.max - cfg.f.min), v = fn(f);
      if (v > top) return;
      var x = G.xf(f), y = G.yv(v), a = t > 0.8 ? 'end' : t < 0.15 ? 'start' : 'middle';
      out.push([x + (a === 'start' ? 8 : a === 'end' ? -8 : 0), y - 10, a], [x + (a === 'start' ? 8 : a === 'end' ? -8 : 0), y + 22, a]);
    });
    return out;
  }
  function dot(g, cls, x, y) { add(g, 'circle', { class: cls, cx: r1(x), cy: r1(y), r: 5.5 }); placed.push({ x0: x - 6, x1: x + 6, y0: y - 6, y1: y + 6 }); }

  // ---- the picture ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), v = viewOf(s), f = +p.f, showP = s.phasor !== false;
    while (art.firstChild) art.removeChild(art.firstChild);
    segs = []; placed = []; pend = []; vls = [];
    var back = add(art, 'g', {}), mid = add(art, 'g', {}), front = add(art, 'g', {}), labels = add(art, 'g', {});
    var x0 = showP ? GX0 : 66, bottom;

    if (v === 'reactance') {
      var G = graph(mid, 44, 254, cfg.ohms, 'reactance', 'Ω', x0);
      fAxis(labels, G, x0);
      var xs = G.xf(f);
      vline(back, 'guide', xs, G.y0, G.y1);
      sample(XLof, G, cfg.ohms).forEach(function (pts) { curve(front, 'cL', pts); });
      sample(XCof, G, cfg.ohms).forEach(function (pts) { curve(front, 'cC', pts); });
      var yL = G.yv(XLof(f)), yC = G.yv(XCof(f));
      if (ask === 'XL') lab(labels, '', 'XL', '', near(xs, yL)); else dot(front, 'dL', xs, yL);
      if (ask === 'XC') lab(labels, '', 'XC', '', near(xs, yC)); else if (XCof(f) <= cfg.ohms) dot(front, 'dC', xs, yC);
      // The curves' names, beside them where the spot is clear.
      lab(labels, 'tL', '', 'XL', alongSpots(XLof, G, cfg.ohms, [0.97, 0.88, 0.78, 0.66, 0.55]));
      lab(labels, 'tC', '', 'XC', alongSpots(XCof, G, cfg.ohms, [0.08, 0.14, 0.22, 0.32, 0.45, 0.9]));
      if (s.cross) drawCross(front, labels, G, ask, 'XL = XC at ');
      bottom = G.y1 + 50;
      if (showP) {   // the two parts' phasors: V flat, I up (capacitor) or down (coil), as long as the current
        var Ym = 150, ki = cfg.kiR, cx0 = OX, lx0 = OX + 104, vl = 78;
        arrow(front, 'armRef', [cx0, Ym], [cx0 + vl, Ym], 9);
        arrow(front, 'armRef', [lx0, Ym], [lx0 + vl, Ym], 9);
        arrow(front, 'armC', [cx0, Ym], [cx0, Ym - o.IC * ki]);
        arrow(front, 'armL', [lx0, Ym], [lx0, Ym + o.IL * ki]);
        fixed(labels, 'tb', 'each on ' + num(cfg.V) + ' V', 8, 22, 'start');
        // Each part's name on the side of its V arrow its current arrow leaves free; V's label at the tip, the other side.
        lab(labels, 'tb', '', 'V', [[cx0 + vl, Ym - 10, 'middle'], [cx0 + vl, Ym + 24, 'middle']]);
        lab(labels, 'tb', '', 'V', [[lx0 + vl, Ym + 24, 'middle'], [lx0 + vl, Ym - 10, 'middle']]);
        lab(labels, 'tc', '', 'C ' + num(cfg.C) + ' µF', [[cx0 + vl / 2 - 2, Ym + 24, 'middle'], [cx0 + 8, Ym + 44, 'start']]);
        lab(labels, 'tl', '', 'L ' + num(cfg.L) + ' H', [[lx0 + vl / 2 - 4, Ym - 10, 'middle'], [lx0 + 12, Ym - 30, 'start']]);
        lab(labels, 'tc', '', 'IC', around(cx0, Ym - o.IC * ki + 8, 6));
        lab(labels, 'tl', '', 'IL', around(lx0, Ym + o.IL * ki - 8, 6));
      }
    } else {
      var top1 = cfg.ohmsRes, Gz = graph(mid, 44, 154, top1, 'ohms', 'Ω', x0), Gi = graph(mid, 200, 294, cfg.Imax[v], 'current', 'A', x0);
      fAxis(labels, Gi, x0);
      var xf = Gz.xf(f);
      vline(back, 'guide', xf, Gz.y0, Gz.y1);
      vline(back, 'guide', xf, Gi.y0, Gi.y1);
      var Zof = v === 'series' ? function (q) { return seriesAt(q).Z; } : function (q) { return parallelAt(q).Z; };
      var Iof = v === 'series' ? function (q) { return seriesAt(q).I; } : function (q) { return parallelAt(q).I; };
      sample(XLof, Gz, top1).forEach(function (pts) { curve(front, 'cL', pts); });
      sample(XCof, Gz, top1).forEach(function (pts) { curve(front, 'cC', pts); });
      // Asking Z or I: the Z curve and the current curve each read off the answer (I = V ÷ Z), so both are left out
      // and the ? sits on the dashed line half way up its graph, where its height tells nothing.
      var hideZI = ask === 'Z' || ask === 'I';
      if (!hideZI) {
        sample(Zof, Gz, top1).forEach(function (pts) { curve(front, 'cZ', pts); });
        sample(Iof, Gi, cfg.Imax[v]).forEach(function (pts) { curve(front, 'cI', pts); });
      }
      if (ask === 'XL') lab(labels, '', 'XL', '', near(xf, Gz.yv(o.XL))); else if (o.XL <= top1) dot(front, 'dL', xf, Gz.yv(o.XL));
      if (ask === 'XC') lab(labels, '', 'XC', '', near(xf, Gz.yv(o.XC))); else if (o.XC <= top1) dot(front, 'dC', xf, Gz.yv(o.XC));
      if (ask === 'Z') lab(labels, '', 'Z', '', near(xf, (Gz.y0 + Gz.y1) / 2)); else if (!hideZI && o.Z <= top1) dot(front, 'dZ', xf, Gz.yv(o.Z));
      if (ask === 'I') lab(labels, '', 'I', '', near(xf, (Gi.y0 + Gi.y1) / 2)); else if (!hideZI) dot(front, 'dI', xf, Gi.yv(o.I));
      lab(labels, 'tL', '', 'XL', alongSpots(XLof, Gz, top1, [0.97, 0.9, 0.8, 0.7, 0.6]));
      lab(labels, 'tC', '', 'XC', alongSpots(XCof, Gz, top1, [0.06, 0.12, 0.2, 0.3, 0.9]));
      if (!hideZI && v === 'series') lab(labels, 'tZ', '', 'Z', alongSpots(Zof, Gz, top1, [0.04, 0.1, 0.18, 0.75, 0.85, 0.95, 0.3, 0.6]));
      // Parallel: the pair's Z runs off the top near fr, so it is two branches; each gets its own label.
      if (!hideZI && v === 'parallel') sample(Zof, Gz, top1).forEach(function (pts) { lab(labels, 'tZ', '', 'Z', branchSpots(pts, Gz)); });
      if (s.cross) drawCross(front, labels, Gz, ask, 'fr ', Gi);
      if (s.band && v === 'series') drawBand(front, labels, Gi, ask);
      bottom = Gi.y1 + 50;
      if (showP && v === 'series') drawSeriesPhasor(front, labels, o, ask, hideZI);
      if (showP && v === 'parallel') drawParallelPhasor(front, labels, o, ask, hideZI);
    }
    placeAll(ask);
    drawVlines();
    if (s.rule && RULES[s.rule]) bottom = drawRule(labels, s.rule, s.cover, 74, bottom + 14) + 8;
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(bottom));

    // What it says to a screen reader.
    var words = v === 'reactance' ? 'Reactance against frequency: the coil\'s XL a straight line rising from zero, the capacitor\'s XC a curve falling from the top, a dot on each at ' + num(f) + ' hertz. Beside it each part\'s current arrow on its own ' + num(cfg.V) + ' V supply: the coil\'s straight down, the capacitor\'s straight up.'
      : v === 'series' ? 'A resistor, a coil and a capacitor in series. Against frequency: XL rising, XC falling, Z dipping to R where they cross, and the current peaking there. Beside it the phasors at ' + num(f) + ' hertz: the resistor\'s voltage flat, the coil\'s up, the capacitor\'s down.'
        : 'A coil and a capacitor in parallel. Against frequency: XL rising, XC falling, the pair\'s impedance rising off the top where they cross, and the supply current falling to zero there. Beside it the coil\'s current down, the capacitor\'s up, and the supply current, their difference.';
    if (ask) words += ' The asked value is hidden until you answer.';
    svg.setAttribute('aria-label', words);
  }

  // Where XL = XC: a ring, a dashed line down to the frequency axis (through the current graph too), and its frequency.
  function drawCross(front, labels, G, ask, word, G2) {
    var fr = frOf();
    if (fr < cfg.f.min || fr > cfg.f.max) return;
    var x = G.xf(fr), y = G.yv(XLof(fr)), yb = (G2 || G).y1;
    add(front, 'circle', { class: 'ring', cx: r1(x), cy: r1(y), r: 9 });
    placed.push({ x0: x - 10, x1: x + 10, y0: y - 10, y1: y + 10 });
    if (ask !== 'cross') {   // the line down to the frequency axis would read off the answer
      vline(front, 'drop', x, y + 9, G.y1);
      if (G2) vline(front, 'drop', x, G2.y0, G2.y1);
    }
    var t = word + num(fr) + ' Hz';
    var cands = [];
    [12, 30, 48, 66, 84, 102, 120, 138].forEach(function (dy) { if (G.y0 + dy < G.y1 - 4) cands.push([x + 8, G.y0 + dy, 'start'], [x - 8, G.y0 + dy, 'end']); });
    lab(labels, 'tn', 'cross', t, cands.concat(around(x, y, 14), [[GX1 - 4, G.y0 + 12, 'end'], [G.xf(cfg.f.min) + 8, G.y0 + 12, 'start'], [GX1 - 4, G.y1 - 8, 'end']]));
  }
  // Series: the bandwidth on the current graph, between the frequencies where the current is 0.707 of its peak.
  function drawBand(front, labels, Gi, ask) {
    var fr = frOf(), bw = cfg.R / (TAU * cfg.L), f1 = -bw / 2 + Math.sqrt(bw * bw / 4 + fr * fr), f2 = f1 + bw;
    var y7 = Gi.yv(cfg.V / cfg.R / Math.SQRT2), xa = Gi.xf(Math.max(f1, cfg.f.min)), xb = Gi.xf(Math.min(f2, cfg.f.max));
    line(front, 'band', [xa, y7], [xb, y7]);
    var t = 'bandwidth ' + num(bw) + ' Hz';
    lab(labels, 'tn', 'bw', t, [[xb + 10, y7 + 5, 'start'], [xb + 10, y7 - 12, 'start'], [xa - 10, y7 + 5, 'end'], [xb + 10, Gi.y1 - 8, 'start'], [xa - 10, Gi.y1 - 8, 'end'], [GX1, Gi.y0 + 12, 'end'], [GX1, y7 + 5, 'end'], [GX1, Gi.y1 - 8, 'end'], [Gi.xf(cfg.f.min) + 8, Gi.y1 - 8, 'start'], [Gi.xf(cfg.f.min) + 8, Gi.y0 + 12, 'start']]);
    lab(labels, 'tk', '', '0.707 × peak', [[xa - 10, y7 + 5, 'end'], [xb + 10, y7 + 5, 'start'], [xa - 10, y7 - 12, 'end']], true);
  }
  // Series: I flat (the reference), VR along it, VL up, VC down, from one point; VL or VC red past the supply.
  function drawSeriesPhasor(g, L, o, ask, hideVals) {
    var Ym = 172, kv = cfg.kvS, O = [OX, Ym], VR = o.dVR, VL = o.dVL, VC = o.dVC;
    arrow(g, 'armRef', O, [OX + 160, Ym], 9);
    arrow(g, 'armR', O, [OX + VR * kv, Ym]);
    arrow(g, 'armL', O, [OX, Ym - VL * kv]);
    arrow(g, 'armC', O, [OX, Ym + VC * kv]);
    lab(L, 'tb', '', 'I', [[OX + 166, Ym + 6, 'start'], [OX + 160, Ym + 24, 'end']]);
    // Asking Z or I: the volts would give the current (VR = I × R), so the arrows keep their names without values.
    var val = function (v) { return hideVals ? '' : ' ' + num(v) + ' V'; };
    var hot = function (v) { return v > cfg.V + 0.5; };
    // VL and VC take their spots at their tips first; VR then finds a clear one (above the line when VC is short).
    lab(L, hot(VL) ? 'tw' : 'tl', 'VL', 'VL' + val(VL), [[OX + 10, Ym - VL * kv + 10, 'start'], [OX + 10, Ym - VL * kv / 2, 'start'], [OX + 10, Ym - 26, 'start']]);
    lab(L, hot(VC) ? 'tw' : 'tc', 'VC', 'VC' + val(VC), [[OX + 10, Ym + VC * kv - 2, 'start'], [OX + 10, Ym + VC * kv / 2 + 6, 'start'], [OX + 10, Ym + 40, 'start'], [OX + 10, Ym + VC * kv + 18, 'start'], [OX + 10, Ym + 60, 'start']]);
    lab(L, 'tsd', 'VR', 'VR' + val(VR), [[OX + 6, Ym + 24, 'start'], [OX + 6, Ym - 10, 'start'], [OX + 96, Ym + 24, 'start'], [OX + 96, Ym - 10, 'start'], [OX + 60, Ym + 24, 'start']]);
    if (hot(VL) || hot(VC)) lab(L, 'tw', '', 'over the ' + num(cfg.V) + ' V supply', [[OX + 70, Ym + 52, 'start'], [OX + 70, Ym - 40, 'start'], [8, 22, 'start']]);
  }
  // Parallel: V flat (the reference), IL down and IC up beside it, the supply current I their difference.
  function drawParallelPhasor(g, L, o, ask, hideVals) {
    var Ym = 172, ki = cfg.kiP, IL = o.dIL, IC = o.dIC, net = IC - IL;
    arrow(g, 'armRef', [OX, Ym], [OX + 160, Ym], 9);
    arrow(g, 'armL', [OX - 9, Ym], [OX - 9, Ym + IL * ki]);
    arrow(g, 'armC', [OX + 9, Ym], [OX + 9, Ym - IC * ki]);
    arrow(g, 'armS', [OX, Ym], [OX, Ym - net * ki]);
    // Asking I: IL and IC would give it (I = IC − IL), so the arrows keep their names without values.
    var amps = function (v) { return hideVals ? '' : ' ' + num(v) + ' A'; };
    lab(L, 'tl', 'IL', 'IL' + amps(IL), [[OX + 20, Ym + IL * ki - 2, 'start'], [OX + 20, Ym + IL * ki / 2 + 6, 'start'], [OX + 20, Ym + 30, 'start']]);
    lab(L, 'tc', 'IC', 'IC' + amps(IC), [[OX + 20, Ym - IC * ki + 14, 'start'], [OX + 20, Ym - IC * ki / 2 + 6, 'start'], [OX + 20, Ym - 26, 'start']]);
    // The supply current with its value, on its own arrow's side of the V line, a clear line away from IL's and IC's.
    var up = net > 1e-9, dn = net < -1e-9, tipY = Ym - net * ki, sY = [];
    if (up) sY = [tipY + 6, Ym - 10, tipY - 12, Ym - 32, Ym - 54];
    else if (dn) sY = [tipY + 6, Ym + 24, tipY + 26, Ym + 46, Ym + 68];
    else sY = [Ym - 10, Ym + 24, Ym - 32, Ym + 46];
    lab(L, 'tn', '', 'I supply' + amps(Math.abs(net)), sY.filter(function (y) { return up ? y < Ym - 6 : dn ? y > Ym + 20 : true; }).map(function (y) { return [OX + 20, y, 'start']; }), false, 9);
    lab(L, 'tb', '', 'V ' + num(cfg.V) + ' V', [[OX + 172, Ym - 10, 'end'], [OX + 172, Ym + 24, 'end'], [OX + 172, Ym - 32, 'end'], [OX + 172, Ym + 46, 'end'], [OX + 160, Ym - 54, 'end'], [OX + 160, Ym + 68, 'end']]);
  }

  // ---- what the card shows around the canvas ----
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), w = want(s), v = viewOf(s);
    vis(cF.el, w.indexOf('f') >= 0);
    card.controls.style.display = cF.el.style.display !== 'none' ? '' : 'none';
    var mine = v === 'reactance' ? ['XL', 'XC', 'IL', 'IC'] : ['XL', 'XC', 'Z', 'I', 'Q'];
    var asked = s.readouts || (v === 'reactance' ? ['XL', 'XC', 'IL', 'IC'] : ['XL', 'XC', 'Z', 'I']), any = false;
    Object.keys(RO).forEach(function (id) { var on = mine.indexOf(id) >= 0 && asked.indexOf(id) >= 0; RO[id].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { V: lesson.V || 230, L: lesson.L || 0.5, C: lesson.C || 10, R: lesson.R || 10 };
    cfg.f = deep({ min: 20, max: 100, step: 1, value: 50 }, lesson.f);
    var fr = frOf(), span = [cfg.f.min, cfg.f.max];
    // Rounded as the kit rounds a slider's snap values (12 figures), so a step's f lands on one exactly.
    cfg.snaps = [fr, 50, 60].filter(function (v) { return v >= span[0] && v <= span[1]; }).map(function (v) { return +v.toPrecision(12); });
    var fs = K.linspace(cfg.f.min, cfg.f.max, 161).concat(fr >= span[0] && fr <= span[1] ? [fr] : []);
    cfg.ohms = lesson.ohms || niceTop(Math.max(XCof(cfg.f.min), XLof(cfg.f.max)));
    cfg.ohmsRes = lesson.ohms || niceTop(Math.max(XCof(cfg.f.min), XLof(cfg.f.max), seriesAt(cfg.f.min).Z, seriesAt(cfg.f.max).Z));
    cfg.Imax = { series: niceTop(Math.max.apply(null, fs.map(function (q) { return seriesAt(q).I; }))), parallel: niceTop(Math.max.apply(null, fs.map(function (q) { return parallelAt(q).I; }))) };
    // The phasors' scales, fixed for the lesson: the longest arrow over the range fits about 110 units.
    cfg.kiR = 110 / Math.max(cfg.V / XLof(cfg.f.min), cfg.V / XCof(cfg.f.max));
    var vmax = Math.max.apply(null, fs.map(function (q) { var a = seriesAt(q); return Math.max(a.VL, a.VC, a.VR); }));
    cfg.kvS = 116 / vmax;
    cfg.kiP = 116 / Math.max.apply(null, fs.map(function (q) { var a = parallelAt(q); return Math.max(a.IL, a.IC); }));

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 360', width: '100%', role: 'img', 'aria-label': 'Reactance against frequency' });
    card.fig.appendChild(svg);
    art = add(svg, 'g', {});
    cF = K.control({ id: 'f', label: 'Frequency f', min: cfg.f.min, max: cfg.f.max, step: cfg.f.step, value: cfg.f.value, snap: cfg.snaps,
      fmt: function (v) { return num(v) + ' Hz'; }, into: card.controls });   // three figures: 50.3 Hz at resonance
    var ohm = function (v) { return v >= 1e4 ? 'over 10 kΩ' : num(v) + ' Ω'; };
    var amp = function (v) { return (Math.abs(v) < 1 ? String(+(+v).toFixed(2)) : num(v)) + ' A'; };   // 0.72 A, 1.46 A, 23 A
    RO.XL = K.readout({ id: 'XL', label: 'Coil XL', fmt: ohm, into: card.readouts });
    RO.XC = K.readout({ id: 'XC', label: 'Capacitor XC', fmt: ohm, into: card.readouts });
    RO.IL = K.readout({ id: 'IL', label: 'Coil current', fmt: amp, into: card.readouts });
    RO.IC = K.readout({ id: 'IC', label: 'Capacitor current', fmt: amp, into: card.readouts });
    RO.Z = K.readout({ id: 'Z', label: 'Impedance Z', fmt: ohm, into: card.readouts });
    RO.I = K.readout({ id: 'I', label: 'Supply current I', fmt: amp, into: card.readouts });
    RO.Q = K.readout({ id: 'Q', label: 'Q factor', fmt: num, into: card.readouts });
    K.model(solve);
    K.update(function (p, o) {
      if (+p.f !== cF.get()) { p = Object.assign({}, p, { f: cF.get() }); o = solve(p); }   // read before a step set its controls
      last = { p: p, o: o };
      arrange();
      draw();
    });

    // Known answers, worked by hand.
    var save = { L: cfg.L, C: cfg.C, R: cfg.R, V: cfg.V };
    var withParts = function (L, C, R, fn) { cfg.L = L; cfg.C = C; cfg.R = R; cfg.V = 230; try { return fn(); } finally { cfg.L = save.L; cfg.C = save.C; cfg.R = save.R; cfg.V = save.V; } };
    K.check('A 0.5 H coil and a 10 µF capacitor: at 50 Hz XL = 157 Ω (1.46 A on 230 V) and XC = 318 Ω (0.72 A); at 60 Hz 188 Ω and 265 Ω; at 100 Hz 314 Ω (0.73 A) and 159 Ω (1.45 A); they cross near 71 Hz, at 224 Ω', function () {
      return withParts(0.5, 10, 10, function () {
        return num(XLof(50)) === '157' && num(230 / XLof(50)) === '1.46' && num(XCof(50)) === '318' && K.fmt(230 / XCof(50), { decimals: 2 }) === '0.72' && num(XLof(60)) === '188' && num(XCof(60)) === '265' &&
          num(XLof(100)) === '314' && num(XCof(100)) === '159' && K.fmt(230 / XLof(100), { decimals: 2 }) === '0.73' && num(230 / XCof(100)) === '1.45' && Math.round(frOf()) === 71 && num(XLof(frOf())) === '224';
      });
    });
    K.check('Doubling the frequency doubles XL and halves XC; XL rises in a straight line from zero', function () {
      return withParts(0.5, 10, 10, function () { return K.near(XLof(80) / XLof(40), 2, 1e-12) && K.near(XCof(80) / XCof(40), 0.5, 1e-12) && K.near(XLof(0), 0, 1e-12) && K.near(XLof(30) - XLof(20), XLof(90) - XLof(80), 1e-9); });
    });
    K.check('Series resonance: 0.1 H, 100 µF and 10 Ω resonate at 50.3 Hz, where Z = R = 10 Ω and 23 A flows; the coil then has 727 V across it, Q = 3.16 times the supply; bandwidth fr ÷ Q = 15.9 Hz, its edges at 0.707 of the peak current', function () {
      return withParts(0.1, 100, 10, function () {
        var fr = frOf(), a = seriesAt(fr), bw = 10 / (TAU * 0.1), f1 = -bw / 2 + Math.sqrt(bw * bw / 4 + fr * fr);
        return num(fr) === '50.3' && K.near(a.Z, 10, 1e-9) && K.near(a.I, 23, 1e-9) && num(a.VL) === '727' && K.near(a.VL, a.VC, 1e-6) && num(XLof(fr) / 10) === '3.16' &&
          num(fr / (XLof(fr) / 10)) === '15.9' && K.near(seriesAt(f1).I, 23 / Math.SQRT2, 1e-9) && K.near(seriesAt(f1 + bw).I, 23 / Math.SQRT2, 1e-9);
      });
    });
    K.check('Off resonance on many ships\' 60 Hz: XL = 37.7 Ω, XC = 26.5 Ω, net 11.2 Ω, Z = 15 Ω and 15.3 A; a quarter of the capacitance doubles fr (25 µF: about 101 Hz)', function () {
      return withParts(0.1, 100, 10, function () {
        var a = seriesAt(60), fr25 = 1 / (TAU * Math.sqrt(0.1 * 25e-6));
        return num(a.XL) === '37.7' && num(a.XC) === '26.5' && num(a.XL - a.XC) === '11.2' && num(a.Z) === '15' && num(a.I) === '15.3' && Math.round(fr25) === 101;
      });
    });
    K.check('Parallel resonance (ideal parts): at fr the coil\'s and the capacitor\'s currents are equal and opposite, so the supply carries none and the pair\'s impedance is at its highest; either side of fr it falls', function () {
      return withParts(0.1, 100, 10, function () {
        var fr = frOf(), a = parallelAt(fr), b = parallelAt(fr * 0.8), c = parallelAt(fr * 1.2);
        return K.near(a.IL, a.IC, 1e-9) && a.I < 1e-9 && a.Z > b.Z && a.Z > c.Z && b.I > 0 && num(a.IL) === '7.27';
      });
    });
    K.check('The rule\'s triangle with X in R\'s place: cover I and I = V ÷ X; cover X and X = V ÷ I; with Z, I = V ÷ Z', function () {
      return ruleText(RULES.VIX, 'I') === 'I = V ÷ X' && ruleText(RULES.VIX, 'X') === 'X = V ÷ I' && ruleText(RULES.VIZ, 'I') === 'I = V ÷ Z';
    });
  }

  function show(state) {
    state = state || {};
    if (!cF) return;
    if (state.f != null) {
      var f = +state.f;
      cfg.snaps.forEach(function (v) { if (Math.abs(f - v) < 0.05) f = v; });
      cF.set(f, true);
    }
  }

  return { mount: mount, show: show };
})();
