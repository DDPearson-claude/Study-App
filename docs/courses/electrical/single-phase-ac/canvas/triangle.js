/* ===== The triangle canvas: Module 5's phasors added tip to tail (Single-phase AC circuits and phasors), lessons i3, i4, i7 =====
   On the left, a phasor diagram frozen at one moment; on the right, the same arrows laid into a right-angled triangle.
   The shared quantity is the thin flat reference arrow (ink), each part's own arrow is teal (a capacitor's magenta),
   and the sum, the slope, is navy. Each side carries its value; the rule's triangle may sit underneath. Three circuits:
     series (i3): a heater R and a coil (or a capacitor) of reactance X in series on the supply. The current I is the
       flat reference; the heater's voltage VR lies along it; the coil's voltage VL starts at VR's tip and points
       straight up (a capacitor's VC straight down); the supply V runs from the start to the last tip, always 230 V.
       Right: the impedance triangle, R flat, X upright, Z the slope: the voltage triangle with each side ÷ I. An arc
       marks φ in both. Readouts: the current, the two voltages added as plain numbers, φ.
     parallel (i4): a heater, a coil and a capacitor in parallel, each switched in or out. The supply V is the flat
       reference; the heater's current IR lies along it, the coil's IL points straight down (lags 90°), the
       capacitor's IC straight up (leads 90°). Right: the current triangle, IR flat, IL and IC sharing the upright
       (IL down from IR's tip, IC up beside it from IL's tip), the supply current I the slope.
     pfc (i7): a lagging load (a fluorescent fitting) and a capacitor switched in stages across it. Left: V flat, the
       fitting's current lagging by φ1, the capacitor's current straight up from its tip, the supply current from the
       start to the end. Right: the power triangle, P flat (W), the fitting's Q up (VAr), the capacitor's VAr down
       beside it, the supply's S the slope (VA). Past the fitting's VAr the slope goes below the base: leading.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made):
     V                          the supply in V RMS (default 230)
     R                          series: the heater's resistance in Ω (default 30)
     X: {min, max, step, value} series: the reactance slider in Ω (default 0 to 80 in 5 Ω steps, opening on 40)
     RP, XL, XC                 parallel: the heater's resistance and the coil's and the capacitor's reactance in Ω
                                (defaults 23, 46 and 57.5: 10 A, 5 A and 4 A on 230 V)
     P, pf                      pfc: the load's real power in W and its power factor, lagging (defaults 69 and 0.6:
                                0.5 A, 92 VAr, 115 VA on 230 V)
     stage, stages              pfc: one capacitor stage's VAr and the most stages (defaults 46 and 4)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     circuit    'series' (default) | 'parallel' | 'pfc'
     controls   what Dan may use: series 'X' (the reactance slider) and 'part' (Coil / Capacitor);
                parallel 'heater', 'coil', 'cap' (a switch for each branch); pfc 'n' (the capacitor stages slider)
                (defaults: series ['X', 'part'], parallel ['heater', 'coil', 'cap'], pfc ['n'])
     X          series: the reactance on entering, in Ω (left out: kept as it was)
     from       series, on a quiz step: while the question is open, the picture is drawn at X = from (the opening
                picture he predicts from); a right answer or Why? redraws it at the step's X
     part       series: 'L' (default, a coil: its voltage up, V leads I) | 'C' (a capacitor: its voltage down, V lags I)
     on         parallel: the branches switched in on entering, any of 'R', 'L', 'C' (default ['R', 'L'])
     RP, XL, XC parallel: this step's heater resistance or reactances in Ω, for a "now you" (default the lesson's)
     n          pfc: the capacitor stages switched in on entering, 0 to stages (default 0)
     phasor     false: the phasor diagram left out (the triangle alone; pfc draws it 1.6 times larger)
     triangle   false: the triangle left out (the phasor diagram alone)
     rule       a rule's triangle in a band underneath: 'VIR', 'VIX' and 'VIZ' (V on top, I and R, X or Z side by side),
                'TOA' (O on top, T and A side by side: O = T × A), 'SOH', 'CAH', 'SVI' (S = V × I)
     cover      with rule: the corner under a card, the rule left read out ("I = V ÷ Z", "one over: divide")
     readouts   the card's readouts, any of: series 'I' (the current), 'sum' (the two voltages added as plain
                numbers), 'phi' (φ, "53.1°, V leads I"); parallel 'sum' (the branch currents added as plain
                numbers), 'phi', 'Z' (the circuit's impedance, V ÷ I); pfc 'I' (the supply current), 'pf' (the
                power factor, "0.83 lagging") (default none). The rest have their homes on the drawing.
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                series 'V' | 'VR' | 'VX' | 'R' | 'X' (the X label and the slider) | 'Z' |
                'way' (which way the upright points: no upright, slope or φ arc in either picture, the layout the
                same above and below the line, the upright's size as "X 60 Ω" in ink with a "which way ?" tag);
                parallel 'IR' | 'IL' | 'IC' | 'I' (the supply current, the slope; the branch labels lose their values,
                and with the heater off the supply's own arrow is left out);
                pfc 'P' | 'Qf' (the fitting's VAr) | 'Qc' (the capacitor's VAr) | 'S' |
                'lead' (which way the slope goes: the supply current, S, φ and the capacitor's arrows hidden, its
                VAr label beside the top of the fitting's arrow, a "which way ?" tag);
                any readout's id ('I', 'sum', 'phi', 'Z', 'pf'): the card shows its readout as "?".
   LAYOUT       parallel with the heater off: the coil's and the capacitor's arrows stand 16 apart, and the supply
                current is its own upright arrow off to the right. φ's label sits in its wedge, or under the base
                when the wedge is too narrow; under 25° it is left out if no spot is clear.
   HEIGHT       series about 650 px with the slider, the buttons and three readouts; parallel about 530 to 610 px;
                pfc about 480 px; the rule's band adds about 80 px.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var RAD = Math.PI / 180;
  var LX = 56, RXO = 318;            // the phasor diagram's origin, and the triangle's (x); y is set per step
  var LW = 180, RW = 150, VH = 120;  // longest flat arrow on the left, widest flat side on the right, tallest upright
  var PFC_BIG = 1.6, PFC_BIGX = 190; // pfc with the phasor left out: the power triangle 1.6 times larger, its base from x = 190

  var cfg, card, svg, art, cX, cPart, cHeat, cCoil, cCap, cN;
  var RO = {};   // the readouts by output id
  var last = null;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function num(v) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0';
    var s = String(+(+v).toPrecision(3));
    if (/e/.test(s)) s = (+v).toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('-', '−');
  }
  function amps(v) { return Math.abs(v) < 1 ? String(+(+v).toFixed(2)) + ' A' : num(v) + ' A'; }   // 0.36 A, 0.3 A; 4.6 A, 11.2 A
  function degs(d) { return num(Math.round(d * 10) / 10) + '°'; }

  // ---- the model ----
  function S() { return card ? card.state() || {} : {}; }
  function circuitOf(s) { return s.circuit === 'parallel' || s.circuit === 'pfc' ? s.circuit : 'series'; }
  function branchVals(s) { return { R: +(s.RP || cfg.RP), XL: +(s.XL || cfg.XL), XC: +(s.XC || cfg.XC) }; }
  function series(R, X, part) {
    var Z = Math.sqrt(R * R + X * X), I = cfg.V / Z;
    return { Z: Z, I: I, VR: I * R, VX: I * X, sum: I * R + I * X, phiv: Math.atan2(X, R) / RAD, lead: part === 'C' ? -1 : 1 };
  }
  function parallel(b, on) {
    var IR = on.R ? cfg.V / b.R : 0, IL = on.L ? cfg.V / b.XL : 0, IC = on.C ? cfg.V / b.XC : 0, net = IL - IC;
    var I = Math.sqrt(IR * IR + net * net);
    return { IR: IR, IL: IL, IC: IC, net: net, I: I, sum: IR + IL + IC, Z: I > 1e-12 ? cfg.V / I : 0, phiv: Math.atan2(Math.abs(net), IR) / RAD };
  }
  function pfc(n) {
    var P = cfg.P, Qf = P * Math.tan(Math.acos(cfg.pf)), Qc = n * cfg.stage, Qn = Qf - Qc, Sva = Math.sqrt(P * P + Qn * Qn);
    return { P: P, Qf: Qf, Qc: Qc, Qn: Qn, S: Sva, I: Sva / cfg.V, If: P / (cfg.V * cfg.pf), pfv: P / Sva, phiv: Math.atan2(Math.abs(Qn), P) / RAD };
  }
  function sideOf(lead, phiv) { return phiv < 0.05 ? '' : lead > 0 ? ' lagging' : ' leading'; }
  // Every output is there in every circuit (0 or '' where it does not apply), so each readout always has its value.
  // The supply current the parallel triangle prints is Is, not I: the I readout belongs to series and pfc.
  function solve(p) {
    var s = S(), c = circuitOf(s), o, out = { I: 0, sum: 0, phi: '', Zp: 0, pf: '' };
    if (c === 'series') {
      o = series(cfg.R, +p.X, p.part === 'C' ? 'C' : 'L');
      out.I = o.I; out.sum = o.sum;
      out.phi = degs(o.phiv) + (o.phiv < 0.05 ? '' : o.lead > 0 ? ', V leads I' : ', V lags I');
    } else if (c === 'parallel') {
      o = parallel(branchVals(s), { R: !!p.heater, L: !!p.coil, C: !!p.cap });
      out.sum = o.sum; out.Zp = o.Z;   // 0 with nothing switched in: no current (the readout says so)
      out.phi = degs(o.phiv) + (o.phiv < 0.05 ? '' : o.net > 0 ? ', I lags V' : ', I leads V');
      o.Is = o.I;
    } else {
      o = pfc(+p.n);
      out.I = o.I;
      out.pf = K.fmt(o.pfv, { decimals: 2 }) + sideOf(o.Qn >= 0 ? 1 : -1, o.phiv);
    }
    // The drawing's own numbers ride along under names no readout uses.
    Object.keys(o).forEach(function (k) { if (!(k in out)) out['d' + k] = o[k]; });
    return out;
  }
  function drawn(o) { var d = {}; Object.keys(o).forEach(function (k) { if (k.charAt(0) === 'd') d[k.slice(1)] = o[k]; }); return d; }

  // ---- drawing helpers ----
  function want(s) { var c = circuitOf(s); return s.controls || (c === 'series' ? ['X', 'part'] : c === 'parallel' ? ['heater', 'coil', 'cap'] : ['n']); }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function tagW(text) { return Math.round(String(text).length * 9.2 + 18); }
  function askTag(g, x, y, w, text, anchor) {
    var x0 = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 14), width: w, height: 28, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x0 + w / 2), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  // Every drawn line is noted (segs), so labels can be placed clear of them and of each other (placed).
  var segs = [], placed = [], pend = [];
  function seg(p, q) { segs.push([p[0], p[1], q[0], q[1]]); }
  function line(g, cls, p, q) { add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(q[0]), y2: r1(q[1]) }); seg(p, q); }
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
  // lab(g, cls, key, text, [[x, y, anchor], ...]): while `key` is asked, a "key ?" tag goes there instead.
  function lab(g, cls, key, text, cands) { pend.push({ g: g, cls: cls, key: key, text: text, cands: cands }); }
  function boxOf(text, x, y, anchor, tag) {
    var w = tag ? tagW(text) : String(text).length * 8.8 + 2, x0 = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
    return tag ? { x0: x0, x1: x0 + w, y0: y - 20, y1: y + 8 } : { x0: x0, x1: x0 + w, y0: y - 13, y1: y + 4 };
  }
  function cross(a, b, c, d) {   // do segments ab and cd cross?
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
  function badness(bx) {
    var n = 0;
    if (bx.x0 < 2 || bx.x1 > 558 || bx.y0 < 2) n += 20;
    placed.forEach(function (q) { if (bx.x0 < q.x1 + 4 && bx.x1 > q.x0 - 4 && bx.y0 < q.y1 + 2 && bx.y1 > q.y0 - 2) n += 10; });
    segs.forEach(function (sg) { if (hits(sg, bx)) n += 5; });
    return n;
  }
  function placeAll(ask) {
    // Labels marked late (φ) go after the rest; an optional one is left out when it has no clear spot.
    pend.filter(function (L) { return !L.late; }).concat(pend.filter(function (L) { return L.late; })).forEach(function (L) {
      var tag = !!L.key && ask === L.key, text = tag ? L.key + ' ?' : L.text, best = null;
      for (var i = 0; i < L.cands.length; i++) {
        var c = L.cands[i], bx = boxOf(text, c[0], c[1], c[2], tag), bad = badness(bx);
        if (!best || bad < best.bad) best = { c: c, bx: bx, bad: bad };
        if (!bad) break;
      }
      if (L.optional && best.bad) return;
      placed.push(best.bx);
      if (tag) askTag(L.g, best.c[0], best.c[1] - 6, tagW(text), text, best.c[2] === 'middle' ? null : best.c[2]);
      else add(L.g, 'text', { class: L.cls, x: r1(best.c[0]), y: r1(best.c[1]), 'text-anchor': best.c[2] }, text);
    });
    pend = [];
  }
  // Spots off a sloping line a→b: beside its middle on the side n points to, then near its far end b.
  function slopeSpots(a, b, n) {
    var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], anchor = n[0] < -0.3 ? 'end' : n[0] > 0.3 ? 'start' : 'middle';
    var dy = function (ny) { return ny > 0.3 ? 14 : ny < -0.3 ? -2 : 5; };
    var out = [[m[0] + 14 * n[0], m[1] + 14 * n[1] + dy(n[1]), anchor]];
    var q = [a[0] + 0.72 * (b[0] - a[0]), a[1] + 0.72 * (b[1] - a[1])];
    out.push([q[0] + 14 * n[0], q[1] + 14 * n[1] + dy(n[1]), anchor]);
    q = [a[0] + 0.3 * (b[0] - a[0]), a[1] + 0.3 * (b[1] - a[1])];
    out.push([q[0] + 14 * n[0], q[1] + 14 * n[1] + dy(n[1]), anchor]);
    out.push([m[0] + 22 * n[0], m[1] + 22 * n[1] + dy(n[1]), anchor]);
    return out;
  }
  // The left-hand normal of a→b, turned to point away from a given point (the triangle's other corner).
  function awayFrom(a, b, c) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, n = [dy / L, -dx / L];
    var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (n[0] * (c[0] - m[0]) + n[1] * (c[1] - m[1]) > 0) n = [-n[0], -n[1]];
    return n;
  }
  // Spots beside an upright from (x, ya) to (x, yb): right of its middle, near each end, then left.
  function uprightSpots(x, ya, yb, right) {
    var m = (ya + yb) / 2, lo = Math.min(ya, yb), hi = Math.max(ya, yb), r = right === false ? [] : [[x + 10, m + 6, 'start'], [x + 10, lo + 16, 'start'], [x + 10, hi - 2, 'start']];
    var l = [[x - 10, m + 6, 'end'], [x - 10, lo + 16, 'end'], [x - 10, hi - 2, 'end']];
    return right === false ? l.concat([[x + 10, m + 6, 'start']]) : r.concat(l);
  }
  function arc(g, O, toDeg, up, r) {   // an arc from the flat line to a line toDeg above (up) or below it, "φ" in its wedge
    if (toDeg < 3) return;
    var t = toDeg * RAD * (up ? 1 : -1), q = [O[0] + r * Math.cos(t), O[1] - r * Math.sin(t)];
    add(g, 'path', { class: 'arc', d: 'M' + (O[0] + r) + ' ' + O[1] + 'A' + r + ' ' + r + ' 0 0 ' + (up ? 0 : 1) + ' ' + r1(q[0]) + ' ' + r1(q[1]) });
    for (var k = 0; k < 4; k++) { var t0 = t * k / 4, t1 = t * (k + 1) / 4; seg([O[0] + r * Math.cos(t0), O[1] - r * Math.sin(t0)], [O[0] + r * Math.cos(t1), O[1] - r * Math.sin(t1)]); }
    // φ's label: in the wedge when it is wide enough to be clear of the slope; else under the base (the far side of
    // the flat line from the wedge). Placed after every other label; under 25° it is left out if no spot is clear.
    var h = t / 2, c = [];
    if (toDeg > 16) c.push([O[0] + (r + 13) * Math.cos(h), O[1] - (r + 13) * Math.sin(h) + 6, 'middle']);
    var yb = up ? O[1] + 20 : O[1] - 8;
    c.push([O[0] + r * 0.6, yb, 'middle'], [O[0] + r + 8, yb, 'middle'], [O[0] - 8, O[1] + 6, 'end']);
    pend.push({ g: g, cls: 'tn', key: '', text: 'φ', cands: c, late: true, optional: toDeg < 25 });
  }
  function rtMark(g, corner, dirUp, dirLeft) {   // a right-angle mark in the corner, into the triangle
    var sx = dirLeft ? -9 : 9, sy = dirUp ? -9 : 9;
    add(g, 'path', { class: 'rt', d: 'M' + r1(corner[0] + sx) + ' ' + r1(corner[1]) + 'V' + r1(corner[1] + sy) + 'H' + r1(corner[0]) });
  }

  // ---- the rule's triangle (Module 1's drawTriangle; CLAUDE.md: three single values only), its rule read beside it ----
  var RULES = { VIR: ['V', 'I', 'R'], VIX: ['V', 'I', 'X'], VIZ: ['V', 'I', 'Z'], TOA: ['O', 'T', 'A'], SOH: ['O', 'S', 'H'], CAH: ['A', 'C', 'H'], SVI: ['S', 'V', 'I'] };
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

  // ---- series: the voltage phasors (left) and the impedance triangle (right) ----
  function drawSeries(L, R, o, s, ask, y0, up) {
    var dir = up ? -1 : 1, kv = cfg.kv, kz = cfg.kz, capx = s.partNow === 'C', xName = capx ? 'VC' : 'VL', Xn = capx ? 'XC' : 'XL';
    var xcls = capx ? 'armC' : 'armX', scls = capx ? 'sideC' : 'sideX', tcls = capx ? 'tsc' : 'tsd';
    var away = up ? 24 : -10, near = up ? -14 : 28;   // under the flat line (away from the triangle), or over it
    var way = ask === 'way';   // which way the upright points is the question: no upright, slope or arc anywhere
    var later = [];            // the phasor's labels, placed after the triangle's so the triangle's keep their spots
    if (s.phasor !== false) {
      var O = [LX, y0], tipR = [LX + o.VR * kv, y0], tip = [tipR[0], y0 + dir * o.VX * kv], Iend = [LX + LW + 24, y0];
      arrow(L, 'armRef', O, Iend, 10);
      arrow(L, 'armR', O, tipR);
      later.push([L, 'tb', '', 'I', [[Iend[0] + 6, y0 + 6, 'start'], [Iend[0], y0 + (up ? 24 : -10), 'end']]]);
      later.push([L, 'tsd', 'VR', 'VR ' + num(o.VR) + ' V', [[LX + o.VR * kv / 2, y0 + away, 'middle'], [LX + 6, y0 + away, 'start']]]);
      if (!way) {
        arc(L, O, o.phiv, up, 34);
        arrow(L, xcls, tipR, tip);
        arrow(L, 'armS', O, tip);
        // A short upright: right of its foot, then over (or under) its tip, then left of it.
        var vxS = [[tip[0] + 8, y0 + near, 'start'], [tip[0], tip[1] + (up ? -12 : 24), 'middle'], [tip[0] - 8, tip[1] + (up ? -4 : 16), 'end']];
        var ups = uprightSpots(tip[0], y0, tip[1]);
        later.push([L, tcls, 'VX', xName + ' ' + num(o.VX) + ' V', o.VX * kv < 24 ? vxS.concat(ups) : ups.concat(vxS)]);
        later.push([L, 'tsl', 'V', 'V ' + num(cfg.V) + ' V', [[tip[0] - 8, tip[1] + (up ? -8 : 20), 'end']].concat(slopeSpots(O, tip, awayFrom(O, tip, tipR)))]);
      }
    }
    if (s.triangle !== false) {
      var Q = [s.phasor === false ? 200 : way ? RXO - 20 : RXO, y0], cR = [Q[0] + cfg.R * kz, y0], cX2 = [cR[0], y0 + dir * (+o.X) * kz];
      line(R, 'sideR', Q, cR);
      lab(R, 'tsd', 'R', 'R ' + num(cfg.R) + ' Ω', [[(Q[0] + cR[0]) / 2, y0 + away, 'middle'], [Q[0], y0 + away, 'start']]);
      if (way) {
        // The upright's size in ink, with no direction, and the question beside it.
        add(R, 'text', { class: 'tsd', x: r1(cR[0] + 10), y: r1(y0 + 6), 'text-anchor': 'start' }, 'X ' + num(+o.X) + ' Ω');
        placed.push(boxOf('X ' + num(+o.X) + ' Ω', cR[0] + 10, y0 + 6, 'start'));
        var wx = cR[0] + 10 + boxOf('X ' + num(+o.X) + ' Ω', 0, 0, 'start').x1 + 8;
        askTag(R, wx, y0, tagW('which way ?'), 'which way ?', 'start');
        placed.push(boxOf('which way ?', wx, y0 + 6, 'start', true));
      } else {
        if (Math.abs(cX2[1] - y0) > 1) line(R, scls, cR, cX2);
        line(R, 'slope', Q, cX2);
        if (Math.abs(cX2[1] - y0) > 16) rtMark(R, cR, up, true);
        arc(R, Q, o.phiv, up, 26);
        var xS = [[cR[0] + 8, y0 + near, 'start']], upx = uprightSpots(cR[0], y0, cX2[1]);
        lab(R, tcls, 'X', Xn + ' ' + num(+o.X) + ' Ω', +o.X * kz < 24 ? xS.concat(upx) : upx.concat(xS));
        lab(R, 'tsl', 'Z', 'Z ' + num(o.Z) + ' Ω', [[cX2[0] - 8, cX2[1] + (up ? -8 : 20), 'end']].concat(slopeSpots(Q, cX2, awayFrom(Q, cX2, cR))));
      }
    }
    later.forEach(function (a) { lab.apply(null, a); });
  }

  // ---- parallel: the branch currents from one point (left) and the current triangle (right) ----
  function drawParallel(L, R, o, s, ask, y0) {
    var ki = cfg.ki, O = [LX, y0];
    if (s.phasor !== false) {
      var Vend = [LX + LW + 24, y0];
      arrow(L, 'armRef', O, Vend, 10);
      if (o.IR > 0) arrow(L, 'armR', O, [LX + o.IR * ki, y0]);
      if (o.IL > 0) arrow(L, 'armX', O, [LX, y0 + o.IL * ki]);
      if (o.IC > 0) arrow(L, 'armC', O, [LX, y0 - o.IC * ki]);
      lab(L, 'tb', '', 'V ' + num(cfg.V) + ' V', [[Vend[0], y0 - 10, 'end'], [Vend[0], y0 + 24, 'end']]);
      if (o.IR > 0) lab(L, 'ta', '', 'IR', [[LX + o.IR * ki / 2, y0 + 24, 'middle'], [LX + o.IR * ki / 2, y0 - 10, 'middle']]);
      if (o.IL > 0) lab(L, 'ta', '', 'IL', [[LX + 10, y0 + o.IL * ki - 2, 'start'], [LX - 10, y0 + o.IL * ki - 2, 'end']]);
      if (o.IC > 0) lab(L, 'tc', '', 'IC', [[LX + 10, y0 - o.IC * ki + 14, 'start'], [LX - 10, y0 - o.IC * ki + 14, 'end']]);
    }
    if (s.triangle !== false) {
      var Q = [s.phasor === false ? 180 : RXO, y0], xt = Q[0] + o.IR * ki, both = o.IL > 0 && o.IC > 0, off = both ? 6 : 0;
      var end = [xt, y0 + o.net * ki], yL = y0 + o.IL * ki, flat = Math.abs(o.net * ki) <= 14;
      // While the supply current is asked, the branch labels carry names only: the task gives the values it means him to use.
      var val = function (v) { return ask === 'I' ? '' : ' ' + amps(v); };
      if (o.IR > 0) {
        line(R, 'sideR', Q, [xt, y0]);
        if (o.IL > 0) arrow(R, 'armX', [xt - off, y0], [xt - off, yL]);
        if (both) line(R, 'join', [xt - off + 2, yL], [xt + off - 2, yL]);
        if (o.IC > 0) arrow(R, 'armC', [xt + off, yL], [xt + off, end[1]]);
        if (o.Is > 1e-9) arrow(R, 'armS', Q, end);
        if (Math.abs(o.net * ki) > 16) rtMark(R, [xt, y0], o.net < 0, true);
        arc(R, Q, o.phiv, o.net < 0, 26);
        var sideIR = o.net * ki > 14 ? -10 : 24;   // IR's value on the side away from the slope
        lab(R, 'tsd', 'IR', 'IR' + val(o.IR), [[(Q[0] + xt) / 2, y0 + sideIR, 'middle'], [(Q[0] + xt) / 2, y0 + (sideIR < 0 ? 24 : -10), 'middle']]);
        var Itext = 'I ' + (o.Is > 1e-9 ? amps(o.Is) : '0 A');
        if (o.Is > 1e-9 && !flat) lab(R, 'tsl', 'I', Itext, slopeSpots(Q, end, awayFrom(Q, end, [xt, y0])).concat([[Q[0] - 6, y0 + 6, 'end']]));
        else lab(R, 'tsl', 'I', Itext, [[(Q[0] + xt) / 2, y0 + (sideIR < 0 ? 24 : -10), 'middle'], [Q[0] - 6, y0 + 6, 'end'], [xt + off + 12, end[1] + 6, 'start']]);
        if (o.IL > 0) lab(R, 'tsd', 'IL', 'IL' + val(o.IL), both ? uprightSpots(xt - off, y0, yL, false) : uprightSpots(xt, y0, yL));
        if (o.IC > 0) lab(R, 'tsc', 'IC', 'IC' + val(o.IC), uprightSpots(xt + off, yL, end[1]));
      } else {
        // No heater: the coil's and the capacitor's arrows stand 16 apart, each label on its own side, and the supply
        // current is its own upright arrow off to the right (left out while it is asked: its length would say it).
        var x0 = Q[0] + 30, xC = both ? x0 + 16 : x0, xI = xC + 96, yE = y0 + o.net * ki;
        if (o.IL > 0) arrow(R, 'armX', [x0, y0], [x0, yL]);
        if (both) line(R, 'join', [x0 + 2, yL], [xC - 2, yL]);
        if (o.IC > 0) arrow(R, 'armC', [xC, o.IL > 0 ? yL : y0], [xC, yE]);
        var drawI = o.Is > 1e-9 && ask !== 'I' && Math.abs(yE - y0) >= 1.5;
        if (drawI) arrow(R, 'armS', [xI, y0], [xI, yE]);
        var mI = drawI ? (y0 + yE) / 2 : y0;
        lab(R, 'tsl', 'I', 'I ' + (o.Is > 1e-9 ? amps(o.Is) : '0 A'), [[xI + 10, mI + 6, 'start'], [xI, y0 + (o.net > 0 ? -10 : 24), 'middle'], [xI + 10, y0 + 6, 'start']]);
        if (o.IL > 0) lab(R, 'tsd', 'IL', 'IL' + val(o.IL), uprightSpots(x0, y0, yL, false));
        if (o.IC > 0) lab(R, 'tsc', 'IC', 'IC' + val(o.IC), uprightSpots(xC, o.IL > 0 ? yL : y0, yE));
      }
    }
  }

  // ---- pfc: the currents (left) and the power triangle (right) ----
  function drawPfc(L, R, o, s, ask, y0) {
    var ki = cfg.kiPfc, kp = cfg.kp * (s.phasor === false ? PFC_BIG : 1), O = [LX, y0], f1 = Math.acos(cfg.pf), hideDir = ask === 'lead';
    if (s.phasor !== false) {
      var Vend = [LX + LW + 24, y0];
      arrow(L, 'armRef', O, Vend, 10);
      var tf = [LX + o.If * ki * Math.cos(f1), y0 + o.If * ki * Math.sin(f1)], tc = [tf[0], tf[1] - (o.Qc / cfg.V) * ki];
      arrow(L, 'armR', O, tf);
      // While "which way" is asked, the capacitor's arrow is left out too: where it ends would give the answer away.
      if (o.Qc > 0 && !hideDir) arrow(L, 'armC', tf, tc);
      if (!hideDir) arrow(L, 'armS', O, tc);
      lab(L, 'tb', '', 'V ' + num(cfg.V) + ' V', [[Vend[0], y0 - 10, 'end'], [Vend[0], y0 + 24, 'end']]);
      lab(L, 'ta', '', 'fitting', [[tf[0] + 12, tf[1] + 6, 'start'], [tf[0] + 12, tf[1] - 8, 'start'], [tf[0] - 12, tf[1] + 14, 'end']]);
      if (o.Qc > 0 && !hideDir) lab(L, 'tc', '', 'capacitor', uprightSpots(tf[0], tf[1], tc[1]).map(function (c) { return [c[0] + (c[2] === 'start' ? 2 : 0), c[1], c[2]]; }));
      if (!hideDir) {
        var n = Math.abs(tc[1] - y0) < 10 ? [0, -1] : awayFrom(O, tc, tf);
        lab(L, 'tn', '', 'supply', slopeSpots(O, tc, n).concat([[LX - 8, y0 + 6, 'end']]));
      }
    }
    if (s.triangle !== false) {
      var Q = [s.phasor === false ? PFC_BIGX : RXO, y0], xt = Q[0] + o.P * kp, topF = y0 - o.Qf * kp, endY = y0 - o.Qn * kp, end = [xt, endY];
      // `below` (the slope under the base) moves labels; while "which way" is asked it is taken as false, so they don't tell.
      var below = !hideDir && o.Qn * kp < -14, flat = Math.abs(o.Qn * kp) <= 14, capOn = o.Qc > 0 && !hideDir, off = capOn ? 6 : 0;
      line(R, 'sideR', Q, [xt, y0]);
      arrow(R, 'armX', [xt - off, y0], [xt - off, topF]);
      if (capOn) { line(R, 'join', [xt - off + 2, topF], [xt + off - 2, topF]); arrow(R, 'armC', [xt + off, topF], [xt + off, endY]); }
      if (!hideDir) {
        if (o.S > 1e-9) line(R, 'slope', Q, end);
        arc(R, Q, o.phiv, o.Qn > 0, 26);
      } else { askTag(R, xt + 76, y0 + 6, tagW('which way ?'), 'which way ?'); placed.push(boxOf('which way ?', xt + 76, y0 + 12, 'middle', true)); }
      // P's value: under the base, or over it when the slope is below, ending clear of the upright.
      lab(R, 'tsd', 'P', 'P ' + num(o.P) + ' W', below ? [[xt - off - 10, y0 - 10, 'end'], [(Q[0] + xt) / 2, y0 + 24, 'middle']] : [[(Q[0] + xt) / 2, y0 + 24, 'middle'], [(Q[0] + xt) / 2, y0 - 10, 'middle']]);
      lab(R, 'tsd', 'Qf', 'fitting ' + num(o.Qf) + ' VAr', [[xt + off + 12, topF + 16, 'start'], [xt - off - 10, topF + 16, 'end'], [xt + off + 12, (y0 + topF) / 2 + 6, 'start']]);
      // The capacitor's VAr: beside its arrow's end; while "which way" is asked, beside the top of the fitting's arrow.
      if (o.Qc > 0) lab(R, 'tsc', 'Qc', 'capacitor ' + num(o.Qc) + ' VAr', hideDir ? [[xt + 12, topF + 38, 'start'], [xt + 12, topF + 58, 'start']] :
        [[xt + off + 12, endY - 6, 'start'], [xt + off + 12, endY + 18, 'start'], [xt + off + 12, (topF + endY) / 2 + 6, 'start']]);
      if (!hideDir) {
        if (flat) lab(R, 'tsl', 'S', 'S ' + num(o.S) + ' VA', [[(Q[0] + xt) / 2, below ? y0 + 24 : y0 - 10, 'middle'], [Q[0] - 8, y0 + 6, 'end']]);
        else lab(R, 'tsl', 'S', 'S ' + num(o.S) + ' VA', slopeSpots(Q, end, awayFrom(Q, end, [xt, y0])).concat([[Q[0] - 8, y0 + 6, 'end']]));
      }
    }
  }

  // ---- the picture ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = drawn(last.o), s = Object.assign({}, S()), ask = askOf(), c = circuitOf(s);
    s.partNow = p.part;
    while (art.firstChild) art.removeChild(art.firstChild);
    segs = []; placed = []; pend = [];
    var Lg = add(art, 'g', {}), Rg = add(art, 'g', {}), labels = add(art, 'g', {});
    // How far the drawing reaches above and below the flat line (the lesson's largest, so nothing jumps as he plays).
    var upExt, downExt, y0, bottom;
    if (c === 'series') {
      var up = p.part !== 'C';
      var ext = Math.max(cfg.X.max * cfg.kz, cfg.vxMax * cfg.kv);
      upExt = up ? ext + 30 : 36; downExt = up ? 34 : ext + 30;
      if (ask === 'way') { upExt = 40; downExt = 40; }   // nothing above or below the line to say which way
      y0 = 14 + upExt; bottom = y0 + downExt;
      o = Object.assign({}, o, { X: +p.X });
      // `from`: while the question is open, the picture stays as it opened, at X = from; the answer redraws at X.
      if (ask && s.from != null && isFinite(+s.from)) o = Object.assign({}, series(cfg.R, +s.from, p.part), { X: +s.from });
      drawSeries(Lg, Rg, o, s, ask, y0, up);
    } else if (c === 'parallel') {
      var b = branchVals(s), ki = cfg.ki;
      upExt = cfg.V / b.XC * ki + 26; downExt = cfg.V / b.XL * ki + 32;
      y0 = 14 + Math.max(upExt, 36); bottom = y0 + Math.max(downExt, 34);
      drawParallel(Lg, Rg, o, s, ask, y0);
    } else {
      var h = cfg.pfH * (s.phasor === false ? PFC_BIG : 1);   // the triangle alone is drawn larger
      y0 = 14 + h + 26; bottom = y0 + h + 34;
      drawPfc(Lg, Rg, o, s, ask, y0);
    }
    placeAll(ask);
    if (s.rule && RULES[s.rule]) bottom = drawRule(labels, s.rule, s.cover, 74, bottom + 16) + 8;
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(bottom + 4));

    // What it says to a screen reader.
    var words;
    if (c === 'series' && ask === 'way') words = 'A heater and one other part in series on ' + num(cfg.V) + ' V. The current flat, and the heater\'s voltage along it. Beside it the impedance triangle\'s flat side, R, and the size of its upright, X; which way the upright points is the question.';
    else if (c === 'series') words = 'A heater and a ' + (p.part === 'C' ? 'capacitor' : 'coil') + ' in series on ' + num(cfg.V) + ' V. The phasor diagram: the current flat, the heater\'s voltage along it, the ' + (p.part === 'C' ? 'capacitor\'s voltage straight down' : 'coil\'s voltage straight up') + ' from its tip, and the supply voltage the slope. Beside it the impedance triangle: R flat, X upright, Z the slope.';
    else if (c === 'parallel') words = 'Branches in parallel on ' + num(cfg.V) + ' V: ' + [p.heater ? 'a heater' : '', p.coil ? 'a coil' : '', p.cap ? 'a capacitor' : ''].filter(Boolean).join(', ') + '. The supply voltage flat; the heater\'s current along it, the coil\'s straight down, the capacitor\'s straight up. Beside it the current triangle, the supply current the slope' + (ask === 'I' ? ', its size the question.' : '.');
    else words = 'A fluorescent fitting with ' + num(+p.n) + ' capacitor stages across it. Its current lags the supply voltage; the capacitor\'s current points straight up from its tip. Beside it the power triangle: real power flat, the fitting\'s reactive power up, the capacitor\'s down beside it, and the supply\'s apparent power the slope' + (ask === 'lead' ? ', which way it goes the question.' : '.');
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), w = want(s), c = circuitOf(s);
    vis(cX.el, c === 'series' && w.indexOf('X') >= 0 && ask !== 'X');
    vis(cPart.el, c === 'series' && w.indexOf('part') >= 0);
    vis(cHeat.el, c === 'parallel' && w.indexOf('heater') >= 0);
    vis(cCoil.el, c === 'parallel' && w.indexOf('coil') >= 0);
    vis(cCap.el, c === 'parallel' && w.indexOf('cap') >= 0);
    vis(cN.el, c === 'pfc' && w.indexOf('n') >= 0 && ask !== 'Qc');
    card.controls.style.display = [cX.el, cPart.el, cHeat.el, cCoil.el, cCap.el, cN.el].some(function (el) { return el.style.display !== 'none'; }) ? '' : 'none';
    var mine = { series: ['I', 'sum', 'phi'], parallel: ['sum', 'phi', 'Z'], pfc: ['I', 'pf'] }[c], asked = s.readouts || [], any = false;
    Object.keys(RO).forEach(function (id) {
      var key = id === 'Zp' ? 'Z' : id, on = mine.indexOf(key) >= 0 && asked.indexOf(key) >= 0;
      RO[id].el.style.display = on ? '' : 'none';
      any = any || on;
    });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { V: lesson.V || 230, R: lesson.R || 30, RP: lesson.RP || 23, XL: lesson.XL || 46, XC: lesson.XC || 57.5,
      P: lesson.P || 69, pf: lesson.pf || 0.6, stage: lesson.stage || 46, stages: lesson.stages || 4 };
    cfg.X = deep({ min: 0, max: 80, step: 5, value: 40 }, lesson.X);
    // Scales, fixed for the lesson. Series: the supply's 230 V spans LW; X's largest fits VH.
    cfg.kv = LW / cfg.V;
    cfg.vxMax = cfg.V * cfg.X.max / Math.sqrt(cfg.R * cfg.R + cfg.X.max * cfg.X.max);
    cfg.kz = Math.min(VH * 1.3 / Math.max(cfg.X.max, 1e-9), RW / cfg.R);
    // Parallel: the heater's current fits RW, the larger of the coil's and capacitor's fits VH.
    cfg.ki = Math.min(RW / (cfg.V / cfg.RP), VH / Math.max(cfg.V / cfg.XL, cfg.V / cfg.XC));
    // pfc: the fitting's current and VAr, and the leading VAr past them, fit about ±90 units.
    var p0 = pfc(0), pN = pfc(cfg.stages), qmax = Math.max(p0.Qf, Math.abs(pN.Qn));
    cfg.pfH = 92;
    cfg.kp = Math.min(cfg.pfH / qmax, RW / cfg.P);
    cfg.pfH = qmax * cfg.kp;
    cfg.kiPfc = Math.min(cfg.pfH / Math.max(p0.If * Math.sin(Math.acos(cfg.pf)), Math.abs(pN.Qn) / cfg.V, 1e-9), LW * 0.6 / (p0.If * cfg.pf));

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 300', width: '100%', role: 'img', 'aria-label': 'A phasor diagram and its triangle' });
    card.fig.appendChild(svg);
    art = add(svg, 'g', {});
    cX = K.control({ id: 'X', label: 'Reactance X', min: cfg.X.min, max: cfg.X.max, step: cfg.X.step, value: cfg.X.value, unit: 'Ω', into: card.controls });
    cPart = K.choice({ id: 'part', label: 'In series with the heater', options: [{ value: 'L', label: 'Coil' }, { value: 'C', label: 'Capacitor' }], value: 'L', into: card.controls });
    cHeat = K.toggle({ id: 'heater', label: 'Heater branch', value: true, into: card.controls });
    cCoil = K.toggle({ id: 'coil', label: 'Coil branch', value: true, into: card.controls });
    cCap = K.toggle({ id: 'cap', label: 'Capacitor branch', value: false, into: card.controls });
    cN = K.control({ id: 'n', label: 'Capacitor stages', min: 0, max: cfg.stages, step: 1, value: 0,
      fmt: function (v) { return num(v) + (v === 1 ? ' stage, ' : ' stages, ') + num(v * cfg.stage) + ' VAr'; }, into: card.controls });
    // One readout per output id (I and sum serve two circuits: their units follow the circuit).
    RO.I = K.readout({ id: 'I', label: 'Current I', fmt: function (v) { return amps(v); }, into: card.readouts });
    RO.sum = K.readout({ id: 'sum', label: 'Added plainly', fmt: function (v) { return num(v) + (circuitOf(S()) === 'series' ? ' V' : ' A'); }, into: card.readouts });
    RO.phi = K.readout({ id: 'phi', label: 'Phase angle φ', into: card.readouts });
    RO.Zp = K.readout({ id: 'Zp', label: 'Impedance Z', fmt: function (v) { return v > 0 ? num(v) + ' Ω' : 'no current'; }, into: card.readouts });
    RO.pf = K.readout({ id: 'pf', label: 'Power factor', into: card.readouts });
    K.model(solve);
    K.update(function (p, o) {
      var now = { X: cX.get(), part: cPart.get(), heater: cHeat.get(), coil: cCoil.get(), cap: cCap.get(), n: cN.get() };
      if (Object.keys(now).some(function (k) { return p[k] !== now[k]; })) { p = Object.assign({}, p, now); o = solve(p); }   // read before a step set its controls
      var bv = branchVals(S());   // parallel: the arrows' scale follows this step's branches
      cfg.ki = Math.min(RW / (cfg.V / bv.R), VH / Math.max(cfg.V / bv.XL, cfg.V / bv.XC));
      last = { p: p, o: o };
      arrange();
      draw();
    });

    // Known answers, worked by hand.
    K.check('Series: a 30 Ω heater and a 40 Ω coil on 230 V: Z = √(30² + 40²) = 50 Ω, I = 4.6 A, VR = 138 V, VL = 184 V; added plainly 322 V, as arrows √(138² + 184²) = 230 V; φ = 53.1°', function () {
      var o = series(30, 40, 'L');
      return K.near(o.Z, 50, 1e-9) && K.near(o.I, 4.6, 1e-9) && K.near(o.VR, 138, 1e-9) && K.near(o.VX, 184, 1e-9) && K.near(o.sum, 322, 1e-9) &&
        K.near(Math.sqrt(o.VR * o.VR + o.VX * o.VX), 230, 1e-9) && degs(o.phiv) === '53.1°';
    });
    K.check('Series at the slider\'s ends: at 0 Ω, Z = 30 Ω and I = 7.67 A (φ 0°); at 80 Ω, Z = 85.4 Ω, I = 2.69 A, VR = 80.8 V, VL = 215 V, φ = 69.4°; the drawn slope is 230 V long at every setting', function () {
      var a = series(30, 0, 'L'), b = series(30, 80, 'L');
      var slope = [0, 15, 40, 65, 80].every(function (X) { var o = series(30, X, 'L'); return K.near(Math.hypot(o.VR * cfg.kv, o.VX * cfg.kv), 230 * cfg.kv, 1e-9); });
      return K.near(a.Z, 30, 1e-12) && num(a.I) === '7.67' && a.phiv === 0 && num(b.Z) === '85.4' && num(b.I) === '2.69' && num(b.VR) === '80.8' && num(b.VX) === '215' && degs(b.phiv) === '69.4°' && slope;
    });
    K.check('Parallel on 230 V: a 23 Ω heater draws 10 A and a 46 Ω coil 5 A; the supply carries √(10² + 5²) = 11.2 A, not 15 A, at 26.6°; a 57.5 Ω capacitor draws 4 A, so the coil and capacitor alone need just 1 A, and all three 10.05 A', function () {
      var b = { R: 23, XL: 46, XC: 57.5 }, two = parallel(b, { R: true, L: true }), lc = parallel(b, { L: true, C: true }), all = parallel(b, { R: true, L: true, C: true });
      return K.near(two.IR, 10, 1e-12) && K.near(two.IL, 5, 1e-12) && num(two.I) === '11.2' && K.near(two.sum, 15, 1e-12) && degs(two.phiv) === '26.6°' &&
        K.near(lc.IC, 4, 1e-12) && K.near(lc.I, 1, 1e-12) && lc.I < lc.IL && K.near(all.I, Math.sqrt(101), 1e-12) && num(all.I) === '10' && Math.round(all.I * 100) / 100 === 10.05;
    });
    K.check('Correction: a 69 W fitting at a power factor of 0.6 draws 0.5 A with 92 VAr (115 VA); one 46 VAr stage gives 0.83 and 0.36 A; two cancel to 69 VA, 1.00 and 0.3 A; four leave 92 VAr leading, 0.5 A at 0.6 leading', function () {
      var c0 = pfc(0), c1 = pfc(1), c2 = pfc(2), c4 = pfc(4);
      return cfg.P !== 69 || cfg.stage !== 46 || (K.near(c0.If, 0.5, 1e-9) && K.near(c0.Qf, 92, 1e-9) && K.near(c0.S, 115, 1e-9) && K.fmt(c1.pfv, { decimals: 2 }) === '0.83' && amps(c1.I) === '0.36 A' &&
        K.near(c2.S, 69, 1e-9) && K.near(c2.pfv, 1, 1e-12) && K.near(c2.I, 0.3, 1e-12) && K.near(c4.Qn, -92, 1e-9) && K.near(c4.I, 0.5, 1e-9) && K.near(c4.pfv, 0.6, 1e-9) && c0.P === c4.P);
    });
    K.check('The rule\'s triangles read out: with Z in R\'s place, cover I and I = V ÷ Z; cover V and V = I × Z; TOA: cover T and T = O ÷ A, cover O and O = T × A', function () {
      return ruleText(RULES.VIZ, 'I') === 'I = V ÷ Z' && ruleText(RULES.VIZ, 'V') === 'V = I × Z' && ruleText(RULES.TOA, 'T') === 'T = O ÷ A' && ruleText(RULES.TOA, 'O') === 'O = T × A' && ruleText(RULES.VIX, 'X') === 'X = V ÷ I';
    });
  }

  function show(state) {
    state = state || {};
    if (!cX) return;
    var c = circuitOf(state);
    if (state.X != null) cX.set(state.X, true);
    if (c === 'series') cPart.set(state.part === 'C' ? 'C' : 'L', true);
    if (c === 'parallel') {
      var on = state.on || ['R', 'L'];
      cHeat.set(on.indexOf('R') >= 0, true); cCoil.set(on.indexOf('L') >= 0, true); cCap.set(on.indexOf('C') >= 0, true);
    }
    if (c === 'pfc') cN.set(state.n != null ? +state.n : 0, true);
  }

  return { mount: mount, show: show };
})();
