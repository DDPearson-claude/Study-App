/* ===== The phase canvas: Module 5's turning V and I (Single-phase AC circuits and phasors), lessons i1 and i6 =====
   Module 4's phasor (docs/courses/electrical/ac-fundamentals/canvas/phasor.js) with two arrows: the supply voltage V
   (navy) and the current I (teal) turn anticlockwise together about the centre of a circle on the left; each tip's
   height is carried across by a dashed line to a pen on the time axis on the right, so the pens draw the two waves
   over one cycle. The current sits ahead of V (leads), with it, or behind it (lags), by the part's angle; a label
   over the waves names the timing ("I leads V by 90°"). Under it, one of:
     the circuit: a 230 V supply feeding one part, a resistor, a coil or a capacitor (IEC symbols). The capacitor's
       plates carry + and − marks that grow with its voltage (Q = CV); the coil has rings of magnetic field that
       grow with its current; the resistor stores nothing. A small arrow on the top wire shows the current's size
       and direction at this instant. Beside it, CIVIL with the half that applies picked out.
     the power triangle (a load whose current lags by φ, lesson i6): real power P along the base (kW), reactive
       power Q upright (kVAr), apparent power S the slope (kVA), φ between P and S, each side with its value.
       The real power is held (the default) or the current is.
   The rule's triangle (CLAUDE.md: three single values only) may sit beside the power triangle or the circuit.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made):
     V                            the supply in V RMS (default 230: UK mains). Its peak (V × √2, 325 V) labels the wave.
     f                            the frequency in Hz (default 50; 60 on many ships). Sets the time axis in ms.
     turn                         seconds one turn takes on screen (default 3: shown 150 times slower at 50 Hz)
     P                            the load's real power in W, held as φ opens (default 1840: lesson i6's motor)
     I                            the load's current in A when the current is held instead (default 10)
     phi: {min, max, step, value} the φ slider in degrees, how far the load's current lags V (default 0 to 60 in 1°
                                  steps, opening on 0; it snaps to 36.9° and 53.1°, power factors of 0.8 and 0.6). With the real power
                                  held, keep max at 75° or less (the current needed grows without limit near 90°).

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     part       'R' (default) | 'L' | 'C': the part on the supply (its current in step, 90° behind, 90° ahead), drawn
                the same height for every part, on its own scale (timing only) | 'load': a load with a coil in it,
                its current lagging V by the φ slider's angle, its arrow and wave as long as its current
     deg        the angle V has turned, ωt, in degrees, where the arrows sit on entering (default 0: V pointing right)
     spin       true: the arrows turn steadily as the step opens (default false: they sit still)
     controls   what Dan may use: any of 'part' (Resistor / Coil / Capacitor buttons), 'play' (the Spin button),
                'ang' (a slider for the angle turned), 'phi' (the φ slider, with part 'load')
                (default ['part', 'play'], or ['phi', 'play'] with part 'load'). Two sliders at most: 'ang' and 'phi'.
     trace      'full' (default: both waves drawn across the cycle, the pens at the arrows' angle) | 'pen' (drawn
                from 0 to the pens, so the waves grow as the arrows turn)
     timing     false: no timing label over the waves (default: shown, "I leads V by 90°", "I in step with V")
     dt         true: each wave's peak marked and the time between them bracketed, "Δt = 5 ms"
     below      'circuit' (the default with R, L or C) | 'power' (the power triangle; the default with 'load') | 'none'
     civil      true, with the circuit: CIVIL beside it, the half that applies picked out ("in a C, I leads V",
                "V leads I in an L", or for a resistor "R: in step", no letter in the word)
     rule       a rule's triangle in the band under the waves, at the right (in place of CIVIL): 'PF' (P on top,
                PF and S side by side: P = PF × S), 'SVI' (S = V × I), 'CAH' (A = C × H), 'TOA', 'SOH', 'VIR'
     cover      with rule: the corner under a card, and the rule left read out ("PF = P ÷ S", "one over: divide")
     pwave      true: the power at each instant, p = v × i, shaded on the wave axis (its own scale): above the axis,
                power into the load; below, power back to the supply; a dashed line at its average, the real power.
                A key row under the time axis names them.
     hold       with part 'load': 'P' (default: the real power held at LESSON.P, so the current is P ÷ (V × cos φ)) |
                'I' (the current held at LESSON.I, so the real power V × I × cos φ falls as φ opens)
     phi        φ in degrees on entering the step (left out: kept as it was; 36.87 or 53.13 lands exactly on
                a power factor of 0.8 or 0.6)
     readouts   the card's readouts: any of 'I' (the load's current) and 'pf' (its power factor, "0.80 lagging")
                (default none). P, Q and S have their homes on the power triangle.
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                'lead' (the timing label: "I ? V"; the Δt bracket goes) | 'dt' (the Δt value) |
                'part' (the part, its charge or field, its name and the CIVIL highlight: a "?" box in its place; the
                part buttons go) | 'phi' (the angle in the timing label; the φ slider goes) |
                'P' | 'Q' | 'S' (that side's value on the power triangle) | 'I' | 'pf' (their readouts).
                The arrows hold still until it is answered.
     hideI      true: while the question is open, the current's arrow, wave, pen and dashed line (and the small arrow
                on the circuit's top wire, which would give its sign) are left out; they come back once he answers or
                presses Why? (so a question on I's angle is not answered by the picture)
   HEIGHT       the circuit steps run to about 550 to 600 px; with the power triangle, one slider, Spin and both
                readouts about 650 px; both sliders as well, or the Δt bracket, about 700: drop Spin or a readout there.
                pwave adds a key row (about 20 px).
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var TAU = 2 * Math.PI, RAD = Math.PI / 180;
  var PCX = 90, CY = 146, R0 = 74;          // the phasor's centre and the circle (V's peak); CY 124 without the Δt bracket over it
  var X0 = 196, X1 = 548;                   // the time axis
  var IFRAC = 0.7;                          // R, L or C: the current drawn at 0.7 of V's height (timing only)
  var QH = 130, PW = 200;                   // the power triangle's tallest upright and widest base, in drawing units
  var SNAPS = [+(Math.acos(0.8) / RAD).toPrecision(12), +(Math.acos(0.6) / RAD).toPrecision(12)];   // the φ slider lands exactly on a power factor of 0.8 or 0.6 (12 figures, as the kit keeps them)

  var cfg, card, svg, art, cAng, cPhi, cPart, anim, spinBtn;
  var RO = {};
  var last = null;
  var ang = 0, seenAng = null, setAng = { snap: null, exact: 0 }, wasAsking = false;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  // ---- numbers as the canvas writes them: three figures, a true minus, an SI prefix where it helps ----
  function num(v) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0';
    var s = String(+(+v).toPrecision(3));
    if (/e/.test(s)) s = (+v).toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('-', '−');
  }
  var PRE = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm']];
  function si(v, unit) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0 ' + unit;
    var a = Math.abs(v), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0] * 0.9995) { k = PRE[i]; break; }
    var t = (a / k[0]).toPrecision(3);
    if (k[1] === '' || k[1] === 'm') t = String(+t);   // 1840 W, 8 A; but 1.84 kW and 2.30 kVA keep their figures
    return (v < 0 ? '−' : '') + t + ' ' + k[1] + unit;
  }
  function ms(t) { return num(t * 1000) + ' ms'; }
  function degs(d) { return num(Math.round(d * 10) / 10) + '°'; }

  // ---- the model ----
  function partOf(p, s) { return s.part === 'load' ? 'load' : (p.part === 'L' || p.part === 'C' ? p.part : 'R'); }
  // How far I sits ahead of V, in degrees (+ leads, − lags).
  function leadOf(part, phi) { return part === 'C' ? 90 : part === 'L' ? -90 : part === 'load' ? -phi : 0; }
  function currentOf(phi, hold) { return hold === 'I' ? cfg.I : cfg.P / (cfg.V * Math.cos(phi * RAD)); }
  function solve(p) {
    var phi = +p.phi, s = S(), part = partOf(p, s), hold = s.hold === 'I' ? 'I' : 'P';
    var lead = leadOf(part, phi), o = { lead: lead, dt: Math.abs(lead) / 360 / cfg.f };
    if (part === 'load') {
      var I = currentOf(phi, hold), Sva = cfg.V * I;
      o.I = I; o.S = Sva; o.P = Sva * Math.cos(phi * RAD); o.Q = Sva * Math.sin(phi * RAD); o.pfv = Math.cos(phi * RAD);
    } else { o.I = 0; o.S = 0; o.P = 0; o.Q = 0; o.pfv = Math.cos(lead * RAD); }
    o.pf = K.fmt(o.pfv, { decimals: 2 }) + (phi >= 0.5 && part === 'load' ? ' lagging' : '');   // in words, so it wraps
    return o;
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function want(s) { return s.controls || (s.part === 'load' ? ['phi', 'play'] : ['part', 'play']); }
  function belowOf(s) { return s.below || (s.part === 'load' ? 'power' : 'circuit'); }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function poly(pts) { return 'M' + pts.map(function (q) { return r1(q[0]) + ' ' + r1(q[1]); }).join('L'); }
  function tagW(text) { return Math.round(String(text).length * 9.2 + 18); }
  function askTag(g, x, y, w, text, anchor) {   // a "?" on an amber tag, centred on x (or ending at x, or starting at x)
    var x0 = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 14), width: w, height: 28, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x0 + w / 2), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function arrow(g, cls, hcls, p, q, head) {
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), h = head || 11;
    if (L < h + 2) return false;
    var ux = dx / L, uy = dy / L, bx = q[0] - ux * h, by = q[1] - uy * h, w = h * 0.5;
    add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(bx + ux), y2: r1(by + uy) });
    add(g, 'path', { class: hcls, d: 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
    return true;
  }
  // Labels the dashed lines from the tips must not cross: each noted as a box; such a line is drawn in pieces round them.
  var boxes = [];
  function note(x, y, text, anchor, w) {
    w = w || String(text).length * 8.6 + 4;
    var x0 = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
    boxes.push({ x0: x0 - 4, x1: x0 + w + 4, y0: y - 16, y1: y + 5 });
  }
  function hline(g, cls, xa, xb, y) {
    var segs = [[Math.min(xa, xb), Math.max(xa, xb)]];
    boxes.forEach(function (b) {
      if (y < b.y0 || y > b.y1) return;
      var out = [];
      segs.forEach(function (sg) {
        if (b.x1 <= sg[0] || b.x0 >= sg[1]) { out.push(sg); return; }
        if (b.x0 > sg[0]) out.push([sg[0], b.x0]);
        if (b.x1 < sg[1]) out.push([b.x1, sg[1]]);
      });
      segs = out;
    });
    segs.forEach(function (sg) { if (sg[1] - sg[0] > 3) add(g, 'line', { class: cls, x1: r1(sg[0]), y1: r1(y), x2: r1(sg[1]), y2: r1(y) }); });
  }

  // ---- the rule's triangle (Module 1's drawTriangle; CLAUDE.md: a corner holds one quantity or one plain constant) ----
  // Its "cover X" above it, the rule left read out under it, and how to read it.
  var RULES = { PF: ['P', 'PF', 'S'], SVI: ['S', 'V', 'I'], CAH: ['A', 'C', 'H'], TOA: ['O', 'T', 'A'], SOH: ['O', 'S', 'H'], VIR: ['V', 'I', 'R'] };
  function ruleText(L3, cov) {
    var top = L3[0], lf = L3[1], rt = L3[2];
    return !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
  }
  function drawRule(g, name, cover, cx, ty) {
    var L3 = RULES[name];
    if (!L3) return 0;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = cover != null && L3.indexOf(String(cover)) >= 0 ? String(cover) : '';
    var w = 124, h = 88, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'text', { class: 'ta', x: cx, y: ty - 12, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 9]; spots[lf] = [cx - w * 0.22, bot - 11]; spots[rt] = [cx + w * 0.22, bot - 11];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k], cw = 34, ch = 24;
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - cw / 2), y: r1(at[1] - ch * 0.75), width: cw, height: ch, rx: 6 });
      else add(g, 'text', { class: 'tlets', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    add(g, 'text', { class: 'trule', x: cx, y: bot + 30, 'text-anchor': 'middle' }, ruleText(L3, cov));
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 54, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
    return bot + (cov ? 58 : 36);
  }

  // ---- the circuit under the waves: the supply and one part ----
  // v and i are this instant's voltage and current as shares of their peaks (−1 to 1).
  function marksOf(frac) { return Math.round(4 * Math.min(Math.abs(frac), 1)); }   // charge marks on each plate, rings round the coil
  function drawCircuit(g, part, v, i, ask, s, B0, noI) {
    var LX = 56, RX = 236, T = B0 + 8, Bt = B0 + 128, MY = B0 + 68, hide = ask === 'part';
    var span = part === 'R' ? 30 : part === 'L' ? 28 : 7;
    if (hide) span = 26;
    add(g, 'path', { class: 'wire', d: 'M' + LX + ' ' + (MY - 18) + 'V' + T + 'H' + RX + 'V' + (MY - span) + 'M' + RX + ' ' + (MY + span) + 'V' + Bt + 'H' + LX + 'V' + (MY + 18) });
    // The supply: a circle with a sine in it (IEC 60617: an AC source).
    add(g, 'circle', { class: 'src', cx: LX, cy: MY, r: 18 });
    add(g, 'path', { class: 'sine', d: 'M' + (LX - 11) + ' ' + MY + 'c3.5 -11 7.5 -11 11 0s7.5 11 11 0' });
    add(g, 'text', { class: 't', x: LX + 30, y: MY + 4 }, num(cfg.V) + ' V');
    add(g, 'text', { class: 'tm', x: LX + 30, y: MY + 24 }, num(cfg.f) + ' Hz');
    // The current at this instant: an arrow along the top wire, as long as the current, pointing the way it flows.
    var al = 64 * Math.abs(i), cxA = 156, ya = T + 18;
    if (al > 6 && !noI) arrow(g, 'armI', 'armIh', [cxA - al / 2 * Math.sign(i), ya], [cxA + al / 2 * Math.sign(i), ya], 9);
    add(g, 'text', { class: 'ta', x: cxA, y: T + 42, 'text-anchor': 'middle' }, 'current');
    if (hide) {
      askTag(g, RX, MY, 44, '?');
      return Bt + 8;
    }
    var name = '', what = '';
    if (part === 'R') {
      add(g, 'rect', { class: 'res', x: RX - 11, y: MY - 30, width: 22, height: 60 });
      name = 'resistor'; what = 'stores nothing';
    } else if (part === 'L') {
      // Its field: rings round the coil that grow with the current (none at zero, four at the peak).
      var n = marksOf(i);
      for (var k = 0; k < n; k++) add(g, 'ellipse', { class: 'ring', cx: RX + 4, cy: MY, rx: 18 + 7 * k, ry: 36 + 6 * k });
      var d = 'M' + RX + ' ' + (MY - 28);
      for (var h = 0; h < 4; h++) d += 'a7 7 0 0 1 0 14';
      add(g, 'path', { class: 'coil', d: d });
      name = 'coil'; what = 'stores a field';
    } else {
      add(g, 'line', { class: 'plate', x1: RX - 26, y1: MY - 7, x2: RX + 26, y2: MY - 7 });
      add(g, 'line', { class: 'plate', x1: RX - 26, y1: MY + 7, x2: RX + 26, y2: MY + 7 });
      // Its charge, Q = CV: + marks on one plate and − marks on the other, as many as the voltage is high.
      var m = marksOf(v), xs = [-22, -9, 9, 22];   // 13 apart, so the marks (7 wide) keep a clear gap and never run together
      var order = [1, 2, 0, 3];   // fill from the middle out
      for (var j = 0; j < m; j++) {
        var x = RX + xs[order[j]];
        var plusUp = v > 0;
        mark(g, x, MY - 17, plusUp);
        mark(g, x, MY + 18, !plusUp);
      }
      name = 'capacitor'; what = 'stores charge';
    }
    add(g, 'text', { class: 'tb', x: RX + 48, y: MY - 4 }, name);
    add(g, 'text', { class: 'tm', x: RX + 48, y: MY + 16 }, what);
    if (s.civil) drawCivil(g, part, MY);
    return Bt + 8;
  }
  function mark(g, x, y, plus) {   // a + or − drawn with lines (no text, so nothing to clip)
    add(g, 'line', { class: 'chg', x1: x - 3.5, y1: y, x2: x + 3.5, y2: y });
    if (plus) add(g, 'line', { class: 'chg', x1: x, y1: y - 3.5, x2: x, y2: y + 3.5 });
  }
  function drawCivil(g, part, MY) {
    var x0 = 432, gap = 26, L = ['C', 'I', 'V', 'I', 'L'];
    L.forEach(function (c, k) { add(g, 'text', { class: 'civ', x: x0 + gap * k, y: MY - 4, 'text-anchor': 'middle' }, c); });
    var a = part === 'C' ? 0 : part === 'L' ? 2 : -1;
    if (a >= 0) {
      var xa = x0 + gap * a - 11, xb = x0 + gap * (a + 2) + 11;
      add(g, 'path', { class: 'brk', d: 'M' + xa + ' ' + (MY + 2) + 'V' + (MY + 8) + 'H' + xb + 'V' + (MY + 2) });
      if (part === 'C') add(g, 'text', { class: 'tn', x: 404, y: MY + 30 }, 'in a C, I leads V');
      else add(g, 'text', { class: 'tn', x: 548, y: MY + 30, 'text-anchor': 'end' }, 'V leads I in an L');
    } else add(g, 'text', { class: 'tn', x: x0 + gap * 2, y: MY + 30, 'text-anchor': 'middle' }, 'R: in step');
  }

  // ---- the power triangle: P along the base, Q upright, S the slope, φ between P and S ----
  function drawPower(g, o, phi, ask, OX, OY) {
    var k = cfg.kp, b = o.P * k, q = o.Q * k, top = [OX + b, OY - q];
    var corner = [OX + b, OY];
    if (q > 2) add(g, 'line', { class: 'sideQ', x1: r1(corner[0]), y1: OY, x2: r1(top[0]), y2: r1(top[1]) });
    add(g, 'line', { class: 'sideP', x1: OX, y1: OY, x2: r1(corner[0]), y2: OY });
    add(g, 'line', { class: 'slope', x1: OX, y1: OY, x2: r1(top[0]), y2: r1(top[1]) });
    if (q > 16 && b > 16) add(g, 'path', { class: 'rt', d: 'M' + r1(corner[0] - 9) + ' ' + OY + 'V' + (OY - 9) + 'H' + r1(corner[0]) });
    if (phi > 3) {
      var ra = 30, qa = [OX + ra * Math.cos(phi * RAD), OY - ra * Math.sin(phi * RAD)];
      add(g, 'path', { class: 'arc', d: 'M' + (OX + ra) + ' ' + OY + 'A' + ra + ' ' + ra + ' 0 0 0 ' + r1(qa[0]) + ' ' + r1(qa[1]) });
      if (phi > 14) add(g, 'text', { class: 'tn', x: r1(OX + 44 * Math.cos(phi / 2 * RAD)), y: r1(OY - 44 * Math.sin(phi / 2 * RAD) + 6), 'text-anchor': 'middle' }, 'φ');
    }
    // The values: P under the base, Q right of the upright, S off the slope's middle (kW and kVAr the sides, kVA the slope).
    var lab = function (key, text, x, y, anchor) {
      if (ask === key) askTag(g, x, y - 6, tagW(key + ' ?'), key + ' ?', anchor === 'middle' ? null : anchor);
      else add(g, 'text', { class: key === 'S' ? 'tsl' : 'tsd', x: r1(x), y: r1(y), 'text-anchor': anchor }, text);
    };
    lab('P', 'P ' + si(o.P, 'W'), OX + b / 2, OY + 24, 'middle');
    lab('Q', 'Q ' + si(o.Q, 'VAr'), corner[0] + 12, OY - q / 2 + 6, 'start');
    var mid = [(OX + top[0]) / 2, (OY + top[1]) / 2];
    // Up and to the left of the slope's middle, clear of it (above it when the slope lies nearly flat).
    if (phi >= 12) lab('S', 'S ' + si(o.S, 'VA'), mid[0] - 10, mid[1] - 10, 'end');
    else lab('S', 'S ' + si(o.S, 'VA'), mid[0], mid[1] - 18, 'middle');
    return OY + 32;
  }

  // ---- the picture ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), part = partOf(p, s), full = s.trace !== 'pen', noI = !!(s.hideI && ask);
    CY = s.dt ? 146 : 124;
    var phi = +p.phi, lead = o.lead, a = ((ang % 360) + 360) % 360, th = a * RAD, thI = (a + lead) * RAD, uNow = a / 360;
    var W = X1 - X0, xU = function (u) { return X0 + u * W; };
    var aV = R0, aI = part === 'load' ? R0 * 0.92 * o.I / cfg.Imax : R0 * IFRAC;
    boxes = [];
    while (art.firstChild) art.removeChild(art.firstChild);
    var back = add(art, 'g', {}), mid = add(art, 'g', {}), front = add(art, 'g', {}), labels = add(art, 'g', {});

    // Over the circle: V and I keyed.
    add(labels, 'line', { class: 'wV', x1: 8, y1: 19, x2: 30, y2: 19 }); add(labels, 'text', { class: 'tb', x: 36, y: 24 }, 'V');
    add(labels, 'line', { class: 'wI', x1: 62, y1: 19, x2: 84, y2: 19 }); add(labels, 'text', { class: 'tb', x: 90, y: 24 }, 'I');

    // The phasor: its circle, the 0° line, the two arrows.
    add(back, 'circle', { class: 'circ', cx: PCX, cy: CY, r: R0 });
    add(back, 'line', { class: 'ref', x1: PCX, y1: CY, x2: PCX + R0 + 8, y2: CY });
    var tipV = [PCX + aV * Math.cos(th), CY - aV * Math.sin(th)], tipI = [PCX + aI * Math.cos(thI), CY - aI * Math.sin(thI)];
    if (Math.abs(lead) > 2 && s.timing !== false && ask !== 'lead' && ask !== 'phi' && ask !== 'part') {   // the angle between them, from V to I
      var rw = 26, qf = [PCX + rw * Math.cos(th), CY - rw * Math.sin(th)], qt = [PCX + rw * Math.cos(thI), CY - rw * Math.sin(thI)];
      add(mid, 'path', { class: 'wedge', d: 'M' + r1(qf[0]) + ' ' + r1(qf[1]) + 'A' + rw + ' ' + rw + ' 0 0 ' + (lead > 0 ? 0 : 1) + ' ' + r1(qt[0]) + ' ' + r1(qt[1]) });
    }
    if (!noI) arrow(front, 'armI', 'armIh', [PCX, CY], tipI);
    arrow(front, 'armV', 'armVh', [PCX, CY], tipV);
    add(front, 'circle', { class: 'hub', cx: PCX, cy: CY, r: 3.5 });
    var tickY = CY + R0 + 24;
    if (want(s).indexOf('play') >= 0 || s.spin) add(labels, 'text', { class: 'tm', x: PCX, y: tickY, 'text-anchor': 'middle' }, num(cfg.turn * cfg.f) + ' times slower');

    // The time axis: zero line, quarter ticks, the times under it; V's peak on the left.
    add(mid, 'line', { class: 'axis', x1: X0, y1: CY - R0 - 4, x2: X0, y2: CY + R0 + 4 });
    add(mid, 'line', { class: 'zero', x1: X0, y1: CY, x2: X1, y2: CY });
    for (var q4 = 1; q4 <= 4; q4++) add(mid, 'line', { class: 'axis', x1: r1(xU(q4 / 4)), y1: CY - 4, x2: r1(xU(q4 / 4)), y2: CY + 4 });
    for (var h = 0; h <= 4; h++) {
      var lab = ms(h / (4 * cfg.f));
      add(labels, 'text', { class: 'tk', x: r1(xU(h / 4)), y: tickY, 'text-anchor': h === 4 ? 'end' : 'middle' }, h === 4 ? lab : lab.replace(' ms', ''));
    }
    var pk = cfg.V * Math.SQRT2;
    add(mid, 'line', { class: 'axis', x1: X0 - 5, y1: CY - aV, x2: X0, y2: CY - aV });
    add(mid, 'line', { class: 'axis', x1: X0 - 5, y1: CY + aV, x2: X0, y2: CY + aV });
    [[CY - aV + 5, num(pk) + ' V'], [CY + 5, '0'], [CY + aV + 5, num(-pk) + ' V']].forEach(function (t) {
      add(labels, 'text', { class: 'tk', x: X0 - 8, y: r1(t[0]), 'text-anchor': 'end' }, t[1]);
      note(X0 - 8, t[0], t[1], 'end');
    });

    // The power at each instant, p = v × i (its own scale), shaded behind the waves; its average, the real power.
    var pwave = !!s.pwave, kp = 0;
    if (pwave) {
      kp = R0 * 0.92;   // p as a share of (V peak × I peak at the largest current drawn)
      var share = part === 'load' ? o.I / cfg.Imax : 1;
      var pAt = function (u) { return share * Math.sin(TAU * u) * Math.sin(TAU * u + lead * RAD); };
      var ups = [], downs = [];
      for (var j = 0; j <= 192; j++) { var u = j / 192, pv = pAt(u); ups.push([xU(u), CY - kp * Math.max(pv, 0)]); downs.push([xU(u), CY - kp * Math.min(pv, 0)]); }
      add(back, 'path', { class: 'pin', d: poly([[X0, CY]].concat(ups, [[X1, CY]])) + 'Z' });
      add(back, 'path', { class: 'pout', d: poly([[X0, CY]].concat(downs, [[X1, CY]])) + 'Z' });
      var yAvg = CY - kp * share * Math.cos(lead * RAD) / 2;
      if (Math.abs(yAvg - CY) > 2) hline(mid, 'avg', X0, X1, yAvg);
    }

    // The waves: V's and I's, each drawn to the pen or across the whole axis, a pen at the arrows' angle.
    var upto = full ? 1 : uNow;
    var wave = function (cls, amp, off) {
      var n = Math.max(2, Math.ceil(upto * 96) + 1), pts = [];
      for (var k = 0; k < n; k++) { var u = upto * k / (n - 1); pts.push([xU(u), CY - amp * Math.sin(TAU * u + off)]); }
      if (upto > 0) add(front, 'path', { class: cls, d: poly(pts) });
    };
    if (!noI) wave('wI', aI, lead * RAD);
    wave('wV', aV, 0);
    var penX = xU(uNow);
    if (!noI) add(front, 'circle', { class: 'penI', cx: r1(penX), cy: r1(tipI[1]), r: 5 });
    add(front, 'circle', { class: 'penV', cx: r1(penX), cy: r1(tipV[1]), r: 5 });

    // The timing, over the waves; the peaks marked and the time between them.
    var L = Math.round(lead), lagged = L < 0;
    var timing = L === 0 ? 'I in step with V' : 'I ' + (L > 0 ? 'leads' : 'lags') + ' V by ' + degs(Math.abs(lead));
    if (s.timing !== false) {
      if (ask === 'lead' || (ask === 'part' && L !== 0)) askTag(labels, X1, 18, tagW('I ? V'), 'I ? V', 'end');
      else if (ask === 'phi') { var qt2 = 'I ' + (lagged ? 'lags' : 'leads') + ' V by ?'; askTag(labels, X1, 18, tagW(qt2), qt2, 'end'); }
      else add(labels, 'text', { class: 'tb', x: X1, y: 24, 'text-anchor': 'end' }, timing);
    }
    if (s.dt && L !== 0 && ask !== 'lead' && ask !== 'part') {
      var uV = 0.25, uI = 0.25 - lead / 360;
      uI = ((uI % 1) + 1) % 1;
      if (Math.abs(uI - 1 - uV) < Math.abs(uI - uV)) uI -= 1;
      var topY = CY - Math.max(aV, aI) - 14;
      add(mid, 'line', { class: 'dropV', x1: r1(xU(uV)), y1: CY - aV, x2: r1(xU(uV)), y2: CY });
      add(front, 'circle', { class: 'pkV', cx: r1(xU(uV)), cy: CY - aV, r: 5 });
      if (uI >= 0 && uI <= 1) {
        add(mid, 'line', { class: 'dropI', x1: r1(xU(uI)), y1: r1(CY - aI), x2: r1(xU(uI)), y2: CY });
        add(front, 'circle', { class: 'pkI', cx: r1(xU(uI)), cy: r1(CY - aI), r: 5 });
        var xa = xU(Math.min(uV, uI)), xb = xU(Math.max(uV, uI));
        add(mid, 'path', { class: 'brk', d: 'M' + r1(xa) + ' ' + r1(topY + 6) + 'V' + r1(topY) + 'H' + r1(xb) + 'V' + r1(topY + 6) });
        var dtText = 'Δt = ' + ms(o.dt), dw = dtText.length * 8.3, dx = K.clamp((xa + xb) / 2, X0 + dw / 2, X1 - dw / 2);
        if (ask === 'dt') askTag(labels, dx, r1(topY - 16), tagW('Δt = ?'), 'Δt = ?');
        else add(labels, 'text', { class: 'tn', x: r1(dx), y: r1(topY - 8), 'text-anchor': 'middle' }, dtText);
        note(dx, topY - 8, dtText, 'middle');
      }
    }
    var bottom = tickY + 6;
    if (pwave) {   // the key to the shading, under the time axis
      var ky = bottom + 20;
      add(labels, 'rect', { class: 'pin', x: 8, y: ky - 12, width: 16, height: 14, rx: 2 });
      add(labels, 'text', { class: 'tk', x: 30, y: ky }, 'power in');
      add(labels, 'rect', { class: 'pout', x: 120, y: ky - 12, width: 16, height: 14, rx: 2 });
      add(labels, 'text', { class: 'tk', x: 142, y: ky }, 'power back');
      add(labels, 'line', { class: 'avg', x1: 250, y1: ky - 5, x2: 272, y2: ky - 5 });
      add(labels, 'text', { class: 'tk', x: 278, y: ky }, 'its average: the real power');
      bottom = ky + 8;
    }

    // Under the waves: the circuit, or the power triangle; the rule beside it.
    var below = belowOf(s), B0 = bottom + 10, end = bottom;
    var vNow = Math.sin(th), iNow = Math.sin(thI);
    if (below === 'circuit' && part !== 'load') end = drawCircuit(labels, part, vNow, iNow, ask, s.rule ? {} : s, B0, noI);
    else if (below === 'power' && part === 'load') end = drawPower(labels, o, phi, ask, s.rule ? 110 : 200, B0 + 24 + QH);
    if (s.rule && below !== 'none') end = Math.max(end, drawRule(labels, s.rule, s.cover, 470, B0 + 34));
    else if (s.rule) end = drawRule(labels, s.rule, s.cover, 280, bottom + 44);

    // The dashed lines carrying each tip's height across to its pen, in pieces round any label they meet.
    if (!noI) hline(mid, 'projI', tipI[0], penX, tipI[1]);
    hline(mid, 'projV', tipV[0], penX, tipV[1]);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(end + 6));

    // What it says to a screen reader.
    var who = { R: 'a resistor', L: 'a coil', C: 'a capacitor', load: 'a load with a coil in it' }[part];
    var words = 'Two arrows turning together about the centre of a circle: the supply voltage V and the current I, now ' + Math.round(a) + ' degrees round. Their tips draw two waves over one cycle. ';
    words += ask === 'part' ? 'The part on the supply is the question. ' : 'The supply feeds ' + who + '. ';
    words += ask === 'lead' || ask === 'phi' || (ask === 'part' && L !== 0) ? 'How the current is timed against the voltage is the question.' : timing + '.';
    if (below === 'power' && part === 'load') words += ' Under it the power triangle: real power along the base, reactive power upright, apparent power the slope.';
    if (pwave) words += ' The power at each instant is shaded: above the axis it flows into the load, below it flows back.';
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function spinLabel(on) { if (spinBtn) spinBtn.setLabel(on ? 'Pause' : 'Spin'); }
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), w = want(s), load = s.part === 'load';
    vis(spinBtn.el, w.indexOf('play') >= 0);
    vis(cAng.el, w.indexOf('ang') >= 0);
    vis(cPhi.el, w.indexOf('phi') >= 0 && load && ask !== 'phi');
    vis(cPart.el, w.indexOf('part') >= 0 && !load && ask !== 'part');
    card.controls.style.display = [spinBtn.el, cAng.el, cPhi.el, cPart.el].some(function (el) { return el.style.display !== 'none'; }) ? '' : 'none';
    var asked = s.readouts || [], any = false;
    ['I', 'pf'].forEach(function (id) { var on = asked.indexOf(id) >= 0 && load; RO[id].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { V: lesson.V || 230, f: lesson.f || 50, turn: lesson.turn || 3, P: lesson.P || 1840, I: lesson.I || 10 };
    cfg.phi = deep({ min: 0, max: 60, step: 1, value: 0 }, lesson.phi);
    var phiP = Math.min(cfg.phi.max, 75), phiM = Math.min(cfg.phi.max, 90);
    cfg.Imax = Math.max(cfg.I, cfg.P / (cfg.V * Math.cos(phiP * RAD)));   // the largest current drawn in the lesson: the arrows' scale
    var Qmax = Math.max(cfg.P * Math.tan(phiP * RAD), cfg.V * cfg.I * Math.sin(phiM * RAD)), Wmax = Math.max(cfg.P, cfg.V * cfg.I);
    cfg.kp = Math.min(QH / Math.max(Qmax, 1e-9), PW / Wmax);               // drawing units per W, VAr or VA

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'Two turning arrows and the waves they draw' });
    card.fig.appendChild(svg);
    art = add(svg, 'g', {});
    cPart = K.choice({ id: 'part', label: 'Part on the supply', options: [{ value: 'R', label: 'Resistor' }, { value: 'L', label: 'Coil' }, { value: 'C', label: 'Capacitor' }], value: 'R', into: card.controls });
    cAng = K.control({ id: 'ang', label: 'Turned, ωt', min: 0, max: 359, step: 1, value: 0, fmt: function (v) { return degs(v); }, into: card.controls });
    cPhi = K.control({ id: 'phi', label: 'Current lags by φ', min: cfg.phi.min, max: cfg.phi.max, step: cfg.phi.step, value: cfg.phi.value,
      snap: SNAPS, fmt: function (v) { return degs(v); }, into: card.controls });
    RO.I = K.readout({ id: 'I', label: 'Current I', fmt: function (v) { return si(v, 'A'); }, into: card.readouts });
    RO.pf = K.readout({ id: 'pf', label: 'Power factor', into: card.readouts });
    K.model(solve);
    K.update(function (p, o) {
      if (+p.ang !== cAng.get() || +p.phi !== cPhi.get() || p.part !== cPart.get()) {   // read before a step set its controls
        p = Object.assign({}, p, { ang: cAng.get(), phi: cPhi.get(), part: cPart.get() });
        o = solve(p);
      }
      var asking = !!askOf();
      if (seenAng === null || +p.ang !== seenAng) {   // the angle moved: Dan's slider (it holds there), or a step's
        if (+p.ang === setAng.snap) ang = setAng.exact;
        else { if (seenAng !== null && anim.playing()) { anim.pause(); spinLabel(false); } ang = +p.ang; }
        seenAng = +p.ang;
      }
      last = { p: p, o: o };
      if (asking) anim.pause();
      else if (wasAsking && S().spin) anim.play();
      spinLabel(anim.playing());
      wasAsking = asking;
      arrange();
      draw();
    });
    anim = K.anim({
      button: false,
      step: function (dt) {
        if (!last || card.asking()) { spinLabel(false); return false; }
        ang += 360 * dt / cfg.turn;
        if (ang >= 360) ang -= 360;   // round again: the pens start again at the left
        cAng.set(ang, true); seenAng = cAng.get(); setAng = { snap: seenAng, exact: ang };
        draw();
      },
    });
    spinBtn = K.button({ label: 'Spin', secondary: true, into: card.controls, press: function () {
      if (!last || card.asking()) return;
      if (anim.playing()) anim.pause(); else anim.play();
      spinLabel(anim.playing());
    } });

    // Known answers, worked by hand (and the waves' timing measured from the waves themselves).
    var peakAt = function (lead) { var best = 0, at = 0; for (var k = 0; k < 2000; k++) { var u = k / 2000, v = Math.sin(TAU * u + lead * RAD); if (v > best) { best = v; at = u; } } return at; };
    K.check('CIVIL at 50 Hz (T = 20 ms): a capacitor\'s current peaks 5 ms before its voltage (at 0 ms against 5 ms), a coil\'s 5 ms after (at 10 ms), a resistor\'s with it; the timing label reads so', function () {
      var T = 1 / 50, vPk = peakAt(0) * T, cPk = peakAt(leadOf('C', 0)) * T, lPk = peakAt(leadOf('L', 0)) * T, rPk = peakAt(leadOf('R', 0)) * T;
      return K.near(vPk, 0.005, 2e-5) && K.near(vPk - cPk, 0.005, 2e-5) && K.near(lPk - vPk, 0.005, 2e-5) && K.near(rPk, vPk, 1e-9) &&
        ms(90 / 360 * T) === '5 ms' && leadOf('C', 0) === 90 && leadOf('L', 0) === -90 && leadOf('R', 0) === 0;
    });
    K.check('What each part stores follows the rule: a capacitor\'s charge marks follow its voltage (Q = CV: none as v crosses zero, the most at the peak), a coil\'s rings follow its current; with a capacitor the current is at its peak just as the voltage crosses zero', function () {
      var vAt = function (d) { return Math.sin(d * RAD); }, iAt = function (d) { return Math.sin((d + 90) * RAD); };
      return marksOf(vAt(0)) === 0 && marksOf(vAt(90)) === 4 && marksOf(vAt(30)) === 2 && K.near(Math.abs(iAt(0)), 1, 1e-12) && K.near(iAt(90), 0, 1e-12) &&
        marksOf(Math.sin((90 - 90) * RAD)) === 0 && marksOf(Math.sin((180 - 90) * RAD)) === 4;
    });
    K.check('The power triangle, with 1840 W held on 230 V: at 0° the current is 8 A; at a power factor of 0.8 (36.9°) it is 10 A, S = 2.30 kVA and Q = 1.38 kVAr (S² = P² + Q²); at 60° (power factor 0.5) it is 16 A, twice 8 A', function () {
      var I0 = 1840 / 230, I8 = 1840 / (230 * 0.8), I60 = 1840 / (230 * Math.cos(60 * RAD));
      var S8 = 230 * I8, Q8 = Math.sqrt(S8 * S8 - 1840 * 1840);
      var o = cfg.P === 1840 && cfg.V === 230 ? solve({ phi: Math.acos(0.8) / RAD, part: 'R' }) : null;
      return K.near(I0, 8, 1e-9) && K.near(I8, 10, 1e-9) && K.near(I60, 16, 1e-9) && si(S8, 'VA') === '2.30 kVA' && si(Q8, 'VAr') === '1.38 kVAr' && si(1840, 'W') === '1.84 kW' &&
        K.near(S8 * S8, 1840 * 1840 + Q8 * Q8, 1e-6) && num(Math.acos(0.8) / RAD) === '36.9';
    });
    K.check('Real power is the average of v × i over a cycle: for a heater (in step) it is V × I; with the current 90° behind it averages to zero (the power goes back and forth); at 60° it is V × I × 0.5', function () {
      var mean = function (lead) { var t = 0, n = 4000; for (var k = 0; k < n; k++) { var u = (k + 0.5) / n; t += 230 * Math.SQRT2 * Math.sin(TAU * u) * 10 * Math.SQRT2 * Math.sin(TAU * u + lead * RAD); } return t / n; };
      return K.near(mean(0), 2300, 1e-6) && K.near(mean(-90), 0, 1e-6) && K.near(mean(-60), 1150, 1e-6) && K.near(mean(90), 0, 1e-6);
    });
    K.check('The rule\'s triangles read out: cover PF and PF = P ÷ S; cover P and P = PF × S; cover S and S = P ÷ PF; S = V × I', function () {
      return ruleText(RULES.PF, 'PF') === 'PF = P ÷ S' && ruleText(RULES.PF, 'P') === 'P = PF × S' && ruleText(RULES.PF, 'S') === 'S = P ÷ PF' && ruleText(RULES.SVI, '') === 'S = V × I';
    });
    K.check('The picture follows the rule: at every angle each tip\'s height above the centre equals its wave\'s height at the pen, so the dashed lines are level', function () {
      return K.linspace(0, 360, 73).every(function (d) {
        return [0, 90, -90, -37].every(function (lead) {
          var tipY = CY - R0 * IFRAC * Math.sin((d + lead) * RAD), waveY = CY - R0 * IFRAC * Math.sin(TAU * (d / 360) + lead * RAD);
          return K.near(tipY, waveY, 1e-9);
        });
      });
    });
  }

  function show(state) {
    state = state || {};
    if (!cAng) return;
    if (state.phi != null) {   // a step's φ near a snap value (36.87 for a power factor of 0.8) lands on it exactly
      var ph = +state.phi;
      SNAPS.forEach(function (v) { if (Math.abs(ph - v) < 0.05) ph = v; });
      cPhi.set(ph, true);
    }
    if (state.part && state.part !== 'load') cPart.set(state.part, true);
    var a = state.deg != null ? +state.deg : 0;
    cAng.set(a, true);
    ang = a; seenAng = cAng.get(); setAng = { snap: seenAng, exact: a };
    anim.pause();
    wasAsking = !!(card && card.asking());
    if (state.spin && !wasAsking) anim.play();
    spinLabel(anim.playing());
  }

  return { mount: mount, show: show };
})();
