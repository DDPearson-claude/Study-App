/* ===== The AC network: Module 6's canvas for lesson i7 (the same methods on AC) =====
   On the left, a network on AC: a supply (a circle with a sine in it) feeding a resistor along the top wire and a
   capacitor (or a coil) down to the return; terminals A and B sit across the capacitor. On the right, a phasor
   diagram, drawn first: the impedance triangle (R across, the reactance up or down, the slope its size and angle), the
   open-circuit voltages tip to tail (the resistor's in step with the current, the capacitor's 90° behind it, closing on
   the supply), the short-circuit current, then the Thevenin equivalent with a load and its current arrow. Under both,
   the working in rectangular and polar form, one line at a time: add in rectangular, multiply and divide in polar.
   Every number is worked from the LESSON values and the load slider by those rules; angles in degrees, j not i.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     E     the supply in V (default 24), at f Hz (default 50: it is only named; the reactance is given)
     R     the series resistor in Ω (default 30)
     X     the reactance across A and B in Ω: negative for a capacitor, −jX (default −40), positive for a coil
     RL    {min, max, step, value}: the load slider in Ω (default 0 to 100 Ω in 0.2 Ω steps, opening on 22.8 Ω)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     stage     'network' (default: the network and the supply's phasor alone) |
               'Z' (the impedance triangle: R across, X down, the slope 50∠−53.13° Ω, its angle marked) |
               'V' (A and B open: the current arrow, the resistor's voltage along it, the capacitor's 90° behind it,
               tip to tail closing on the supply; the capacitor's arrow labelled Vth) |
               'zth' (the supply swapped for a plain wire labelled "link", so the resistor and the capacitor both run
               from A round to B; the impedance triangle as on 'Z', its slope the sum; the working for Zth by product
               over sum: Zth = (30∠0° × 40∠−90°) ÷ (30 − j40), = 1200∠−90° ÷ 50∠−53.13°, = 24∠−36.87° Ω) |
               'short' (A and B joined by a link: the Norton current, in step with the supply, beside Vth; the working
               for Zth = Vth ÷ IN) |
               'equiv' (the Thevenin equivalent, Vth behind Zth, with a load across A and B: Vth and the load's current)
     RL        the load slider on entering the step (left out: kept)
     loadX     the load's reactance in Ω on this step (default 0, a plain resistor; positive draws a coil under it,
               negative a capacitor): the "now you" coil, 10.8 + j14.4 Ω, is RL 10.8 with loadX 14.4
     currentOnly  true, on stage 'V': the supply's arrow and the current's arrow alone (the resistor's and the
               capacitor's arrows wait), for the step that works I = E ÷ Z before asking the resistor's voltage; use it
               with work: 1, so only the line I = 24∠0° ÷ 50∠−53.13° = 0.48∠53.13° A shows
     controls  'RL' (the load slider; equiv stage only) and/or 'stage' (a choice that steps the picture through the
               stages: Network, Impedance, Open, Zth, Short, Equivalent; stages: the ones offered, default all six).
               Default none. The card's opening step needs one of them in view (the self-test wants a control on the
               opening screen). A slider asked about hides until answered.
     work      how many of the stage's working lines show (default all), each arriving about 0.6 s after the last as
               the step opens. 'Z': size by Pythagoras, angle by TOA, the two forms; 'V': I = E ÷ Z, Vth = I × the
               capacitor; 'zth': the rule on the example, the top multiplied, the sizes divided; 'short': IN,
               Zth = Vth ÷ IN, its polar form, its rectangular form; 'equiv': add the load in rectangular, turn it to
               polar, divide.
     ask       what the open question asks; its place shows "?" and no working line gives it away:
               'Zmag' (the slope's size) | 'Zang' (its angle) | 'Iopen' (the open-circuit current) | 'VR' (the
               resistor's voltage; the capacitor's arrow is then labelled VC alone, with no value and no "Vth =") |
               'Vth' (the capacitor's arrow and its working) | 'IN' (the short-circuit current) |
               'Zth' (its working, and the 'zth' stage's lines) | 'Ztot' (the load added, in either form) |
               'I' (the load current: its arrow and working wait, and an "I = ?" tag sits under the network) |
               'equiv' (the equivalent itself: "Vth = ?" and "Zth = ?" together, the current arrow and working wait) |
               'RL' (that slider hides)
   The arrows are drawn standing still at one instant; volts navy, amps teal, impedances ink. Each arrow's length is to
   its own scale (volts, amps or ohms), so only arrows of one kind compare by length.
*/
const CANVAS = (function () {
  var cfg, card, svg, last = null, anim = null, crop = null;
  var C = {};
  var WK = { t: 0, n: 0, step: -1 };   // the working lines' clock on this step
  var lastStage = null;
  var GAP = 0.6;                        // seconds between working lines

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  var STAGES = ['network', 'Z', 'V', 'zth', 'short', 'equiv'];
  // The stage drawn is the 'stage' control's (set from the step's state on entering), so Dan can step through it.
  function stageOf() { var v = last && last.p ? last.p.stage : S().stage; return STAGES.indexOf(v) >= 0 ? v : 'network'; }

  // ---- complex numbers, angles in degrees ----
  var D = Math.PI / 180;
  function cx(re, im) { return { re: re, im: im }; }
  function pol(m, deg) { return cx(m * Math.cos(deg * D), m * Math.sin(deg * D)); }
  function cadd(a, b) { return cx(a.re + b.re, a.im + b.im); }
  function cmul(a, b) { return cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re); }
  function cdiv(a, b) { var d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); }
  function mag(a) { return Math.hypot(a.re, a.im); }
  function ang(a) { var g = Math.atan2(a.im, a.re) / D; return Math.abs(g) < 1e-9 ? 0 : g; }
  // As the lesson writes them: sizes to three figures (0.432, 44.4, 24), angles to two decimals (−53.13°).
  function n3(v) { if (Math.abs(v) < 1e-9) return '0'; return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function dg(v) { var r = Math.round(v * 100) / 100; if (Math.abs(r) < 0.005) return '0°'; var s = String(Math.abs(r)); return (r < 0 ? '−' : '') + s + '°'; }
  function P(a, unit) { return n3(mag(a)) + '∠' + dg(ang(a)) + (unit ? ' ' + unit : ''); }
  function Rect(a, unit) {
    var im = Math.abs(a.im) < 1e-9 ? 0 : a.im, re = Math.abs(a.re) < 1e-9 ? 0 : a.re, u = unit ? ' ' + unit : '';
    if (!re && im) return (im < 0 ? '−j' : 'j') + n3(Math.abs(im)) + u;
    return n3(re) + (im ? (im < 0 ? ' − j' : ' + j') + n3(Math.abs(im)) : '') + u;
  }

  // ---- the model ----
  function solve(p, s) {
    var E = cx(cfg.E, 0), Zr = cx(cfg.R, 0), Zx = cx(0, cfg.X), Z = cadd(Zr, Zx);
    var I0 = cdiv(E, Z), VR = cmul(I0, Zr), Vth = cmul(I0, Zx), IN = cdiv(E, Zr), Zth = cdiv(Vth, IN);
    var ZL = cx(+p.RL, +(s.loadX || 0)), Zt = cadd(Zth, ZL), I = cdiv(Vth, Zt);
    return { E: E, Z: Z, I0: I0, VR: VR, Vth: Vth, IN: IN, Zth: Zth, ZL: ZL, Zt: Zt, I: I };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  var SUB = /([A-Za-z])_([A-Za-z0-9]+)/;
  function txt(parent, x, y, cls, anchor, s) {
    var t = add(parent, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' });
    var rest = String(s), m, down = false;
    while ((m = SUB.exec(rest))) {
      var a = K.svg('tspan', down ? { dy: -4 } : {}); a.textContent = rest.slice(0, m.index) + m[1]; t.appendChild(a);
      var b = K.svg('tspan', { dy: 4 }); b.textContent = m[2]; t.appendChild(b);
      down = true; rest = rest.slice(m.index + m[0].length);
    }
    if (rest || !t.childNodes.length) { var c = K.svg('tspan', down ? { dy: -4 } : {}); c.textContent = rest; t.appendChild(c); }
    return t;
  }
  function askTag(g, x, y, w, s, h) {
    h = h || 30;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    txt(g, x, y + 8, 'q', 'middle', s);
  }
  // An arrow from (x0, y0) to (x1, y1) with a head at the tip.
  function vec(g, x0, y0, x1, y1, cls, hcls) {
    var L = Math.hypot(x1 - x0, y1 - y0);
    if (L < 2) return;
    var ux = (x1 - x0) / L, uy = (y1 - y0) / L, hl = Math.min(13, L * 0.5), bx = x1 - ux * hl, by = y1 - uy * hl;
    add(g, 'line', { class: cls, x1: r1(x0), y1: r1(y0), x2: r1(bx), y2: r1(by) });
    add(g, 'path', { class: hcls, d: 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(bx - uy * 6.5) + ' ' + r1(by + ux * 6.5) + 'L' + r1(bx + uy * 6.5) + ' ' + r1(by - ux * 6.5) + 'Z' });
  }
  function acSource(g, x, y) {
    add(g, 'circle', { class: 'src', cx: x, cy: y, r: 18 });
    add(g, 'path', { class: 'sine', d: 'M' + (x - 11) + ' ' + y + 'q5.5 -11 11 0t11 0' });
  }
  function capV(g, x, y) {   // a capacitor across a vertical wire
    add(g, 'rect', { class: 'plateC', x: x - 18, y: y - 8, width: 36, height: 4 });
    add(g, 'rect', { class: 'plateC', x: x - 18, y: y + 4, width: 36, height: 4 });
  }
  function coilV(g, x, y0) {  // a coil down a vertical wire, four bumps, 52 long
    var d = 'M' + x + ' ' + y0; for (var k = 0; k < 4; k++) d += 'a13 13 0 0 1 0 13';
    add(g, 'path', { class: 'coil', d: d });
  }

  // ---- the network on the left ----
  var TY = 70, BY = 230, XS = 40, XT = 200;
  function drawNetwork(L, s, o, ask, st) {
    var w = L.wires, pt = L.parts, lab = L.labels, equiv = st === 'equiv', XR = equiv ? 0 : 0;
    if (st === 'zth') {
      // The supply killed: a plain wire in its place, so the resistor and the capacitor both join A to B.
      add(w, 'path', { class: 'link', d: 'M' + XS + ' 132V168' });
      txt(lab, XS - 10, 155, 'tm', 'end', 'link');   // left of the wire, clear of the capacitor's label
    } else acSource(pt, XS, 150);
    add(w, 'path', { class: 'wire', d: 'M' + XS + ' 132V' + TY + 'H' + (equiv ? 74 : 84) + 'M' + XS + ' 168V' + BY + 'H' + XT });
    if (equiv && ask === 'equiv') askTag(lab, XS + 38, BY + 30, 104, 'Vth = ?', 28);
    else if (st !== 'zth') txt(lab, XS - 18, BY + 26, 'tb', 'start', equiv ? (ask === 'Vth' ? 'Vth = ?' : 'Vth ' + P(o.Vth, 'V')) : n3(cfg.E) + ' V, ' + n3(cfg.f) + ' Hz');
    if (!equiv) {
      add(pt, 'rect', { class: 'res', x: 84, y: TY - 10, width: 52, height: 20 });
      txt(lab, 110, TY - 18, 't', 'middle', n3(cfg.R) + ' Ω');
      add(w, 'path', { class: 'wire', d: 'M136 ' + TY + 'H' + XT + 'M168 ' + TY + 'V' + (cfg.X < 0 ? 142 : 124) + 'M168 ' + (cfg.X < 0 ? 158 : 176) + 'V' + BY });
      if (cfg.X < 0) capV(pt, 168, 150); else coilV(pt, 168, 124);
      txt(lab, 148, 156, 't', 'end', Rect(cx(0, cfg.X), 'Ω'));
      add(pt, 'circle', { class: 'node', cx: 168, cy: TY, r: 4 });
      add(pt, 'circle', { class: 'node', cx: 168, cy: BY, r: 4 });
    } else {
      // The Thevenin equivalent: Zth as a box on the top wire.
      add(pt, 'rect', { class: 'res', x: 74, y: TY - 12, width: 92, height: 24, rx: 3 });
      if (ask === 'Zth' || ask === 'equiv') askTag(lab, 120, TY - 30, 92, 'Zth = ?', 28);
      else txt(lab, 120, TY - 22, 't', 'middle', Rect(o.Zth, 'Ω'));
      txt(lab, 120, TY + 5, 'ta', 'middle', 'Zth');
      add(w, 'path', { class: 'wire', d: 'M166 ' + TY + 'H' + XT });
    }
    // The terminals, and what joins them.
    [TY, BY].forEach(function (y) { add(pt, 'circle', { class: 'term', cx: XT, cy: y, r: 5 }); });
    add(lab, 'text', { class: 'tb', x: XT, y: TY - 12, 'text-anchor': 'middle' }, 'A');
    add(lab, 'text', { class: 'tb', x: XT, y: BY + 26, 'text-anchor': 'middle' }, 'B');
    if (st === 'short') {
      add(w, 'path', { class: 'link', d: 'M' + XT + ' ' + (TY + 5) + 'V' + (BY - 5) });
      txt(lab, XT + 12, 155, 'tm', 'start', 'link');
    }
    if (equiv) {
      var XL = 244, lx = +s.loadX || 0;
      add(w, 'path', { class: 'wire', d: 'M' + (XT + 5) + ' ' + TY + 'H' + XL + 'V' + (lx ? 92 : 124) + 'M' + XL + ' ' + (lx ? 136 : 176) + 'V' + (lx ? 156 : BY) + 'H' + (XT + 5) });
      add(pt, 'rect', { class: 'res', x: XL - 10, y: lx ? 92 : 124, width: 20, height: 44 });
      if (lx > 0) { coilV(pt, XL, 156); add(w, 'path', { class: 'wire', d: 'M' + XL + ' 208V' + BY }); }
      else if (lx < 0) { add(w, 'path', { class: 'wire', d: 'M' + XL + ' 156V' + 174 + 'M' + XL + ' 190V' + BY }); capV(pt, XL, 182); }
      txt(lab, XL - 16, lx ? 120 : 154, 't', 'end', ask === 'RL' ? '?' : n3(+last.p.RL) + ' Ω');
      if (lx) txt(lab, XL - 18, 188, 't', 'end', Rect(cx(0, lx), 'Ω'));
      txt(lab, XL, TY - 12, 'ta', 'middle', 'load');
      // The load current asked: its tag sits where the hidden working would start, under the network.
      if (ask === 'I') askTag(lab, 120, BY + 62, 72, 'I = ?', 28);
    }
  }

  // ---- the phasor diagram on the right ----
  function drawPhasors(L, s, o, ask, st) {
    var g = L.marks, lab = L.labels;
    if (st === 'Z' || st === 'zth') {
      // The impedance triangle: R across, X up (coil) or down (capacitor), the slope the whole impedance.
      var k = 4.5, ox = 322, oy = 72, xr = ox + cfg.R * k, yx = oy - cfg.X * k;
      vec(g, ox, oy, xr, oy, 'zarr', 'zhead');
      vec(g, xr, oy, xr, yx, 'zarr', 'zhead');
      vec(g, ox, oy, xr, yx, 'varr', 'vhead');
      txt(lab, (ox + xr) / 2, oy - 12, 't', 'middle', n3(cfg.R) + ' Ω');
      txt(lab, xr + 10, (oy + yx) / 2 + 6, 't', 'start', Rect(cx(0, cfg.X), 'Ω'));
      var a = ang(o.Z), mx = (ox + xr) / 2 - 12, my = (oy + yx) / 2 + 10;
      if (ask === 'Zmag') askTag(lab, mx - 44, my, 52, '?', 28);
      else txt(lab, mx - 8, my + 6, 'tn', 'end', ask === 'Zang' ? n3(mag(o.Z)) + ' Ω' : P(o.Z, 'Ω'));
      // The angle, an arc at the origin, its label inside the wedge.
      var R = 34, a0 = 0, a1 = -a, sweep = a < 0 ? 1 : 0, ex = ox + R * Math.cos(a1 * D), ey = oy + R * Math.sin(a1 * D);
      add(g, 'path', { class: 'arc', d: 'M' + (ox + R) + ' ' + oy + 'A' + R + ' ' + R + ' 0 0 ' + sweep + ' ' + r1(ex) + ' ' + r1(ey) });
      var mid = a1 / 2, lx = ox + 54 * Math.cos(mid * D), ly = oy + 54 * Math.sin(mid * D);
      if (ask === 'Zang') askTag(lab, lx + 14, ly, 44, '?', 26);
      else txt(lab, lx, ly + 6, 'tm', 'start', dg(Math.abs(a)));
      return 'The impedance triangle: ' + n3(cfg.R) + ' Ω across, ' + n3(Math.abs(cfg.X)) + ' Ω ' + (cfg.X < 0 ? 'down' : 'up') + (ask === 'Zmag' || ask === 'Zang' ? ', and the slope.' : ', and the slope ' + P(o.Z, 'Ω') + '.');
    }
    var sv = 9, si = 180, ox2 = 318, oy2 = st === 'V' ? 226 : 110;
    var at = function (z, k) { return [ox2 + z.re * k, oy2 - z.im * k]; };
    // The 0° line: the supply's direction, the reference.
    add(g, 'line', { class: 'guide', x1: ox2, y1: oy2, x2: 548, y2: oy2 });
    if (st === 'network') {
      var e = at(o.E, sv); vec(g, ox2, oy2, e[0], e[1], 'varr', 'vhead');
      txt(lab, e[0], oy2 + 26, 'tn', 'end', 'supply ' + n3(cfg.E) + ' V at 0°');
      return 'The supply\'s phasor, ' + n3(cfg.E) + ' V, pointing right at 0°.';
    }
    if (st === 'V') {
      // Tip to tail: the resistor's voltage along the current, the capacitor's 90° behind, closing on the supply.
      var t1 = at(o.VR, sv), t2 = [t1[0] + o.Vth.re * sv, t1[1] - o.Vth.im * sv], e2 = at(o.E, sv);
      vec(g, ox2, oy2, e2[0], e2[1], 'sarr', 'shead');
      txt(lab, (ox2 + e2[0]) / 2, oy2 + 24, 'tm', 'middle', 'supply ' + n3(cfg.E) + ' V');
      if (s.currentOnly) {
        // Only the current so far: I = E ÷ Z, ahead of the supply (the voltages' arrows wait for the next steps).
        var uc = at(o.I0, si);
        vec(g, ox2, oy2, uc[0], uc[1], 'iarr', 'ihead');
        txt(lab, uc[0] + 8, uc[1] + 6, 'tc', 'start', 'I ' + P(o.I0, 'A'));
        return 'With A and B open: the supply\'s phasor and the current, ' + P(o.I0, 'A') + ', ahead of it.';
      }
      vec(g, ox2, oy2, t1[0], t1[1], 'varr', 'vhead');
      if (ask === 'VR') askTag(lab, (ox2 + t1[0]) / 2 - 30, (oy2 + t1[1]) / 2 - 6, 48, '?', 28);
      else txt(lab, (ox2 + t1[0]) / 2 - 12, (oy2 + t1[1]) / 2, 'tn', 'end', 'V_R ' + n3(mag(o.VR)) + ' V');
      if (ask !== 'Vth') {
        vec(g, t1[0], t1[1], t2[0], t2[1], 'varr', 'vhead');
        if (ask === 'VR') txt(lab, 552, t1[1] + 4, 'tn', 'end', 'V_C');
        else {
          txt(lab, 552, t1[1] - 6, 'tn', 'end', 'Vth = V_C');
          txt(lab, 552, t1[1] + 14, 'tn', 'end', P(o.Vth, 'V'));
        }
      } else askTag(lab, (t1[0] + t2[0]) / 2 + 36, (t1[1] + t2[1]) / 2, 52, '?', 28);
      // The current, along the resistor's voltage (beside it, so both show), in its own scale.
      if (ask !== 'Iopen') {
        var u = [o.I0.re / mag(o.I0), -o.I0.im / mag(o.I0)], off = [-u[1] * 11, u[0] * 11], ti = at(o.I0, si);
        vec(g, ox2 + off[0], oy2 + off[1], ti[0] + off[0], ti[1] + off[1], 'iarr', 'ihead');
        txt(lab, ti[0] + off[0] + 8, ti[1] + off[1] + 18, 'tc', 'start', 'I');
      }
      return 'Phasors with A and B open: the resistor\'s voltage along the current and the capacitor\'s voltage 90° behind it, tip to tail, closing on the supply.';
    }
    if (st === 'short') {
      var v = at(o.Vth, sv), n = at(o.IN, si);
      if (ask !== 'Vth') { vec(g, ox2, oy2, v[0], v[1], 'varr', 'vhead'); txt(lab, v[0] + 8, v[1] + 20, 'tn', 'start', 'Vth'); }
      if (ask !== 'IN') { vec(g, ox2, oy2 - 2, n[0], n[1] - 2, 'iarr', 'ihead'); txt(lab, n[0] - 4, n[1] - 14, 'tc', 'end', 'IN, in step'); }
      return 'Phasors with A and B shorted: the Norton current, in step with the supply, and Vth behind it.';
    }
    // equiv: Vth and the load's current.
    var v2 = at(o.Vth, sv), ii = at(o.I, si);
    vec(g, ox2, oy2, v2[0], v2[1], 'varr', 'vhead');
    txt(lab, v2[0] + 8, v2[1] + 6, 'tn', 'start', 'Vth');
    var noI = ask === 'I' || ask === 'Ztot' || ask === 'equiv';
    if (!noI) { vec(g, ox2, oy2, ii[0], ii[1], 'iarr', 'ihead'); txt(lab, ii[0] + 4, ii[1] + 24, 'tc', 'start', 'I'); }
    txt(lab, 548, oy2 - 10, 'tm', 'end', '0°, the supply');
    return 'The Thevenin equivalent with a load of ' + n3(+last.p.RL) + ' Ω: Vth and ' + (noI ? 'the load current (the question).' : 'the load current, ' + P(o.I, 'A') + '.');
  }

  // ---- the working under both ----
  // Each line: [text, the asks that keep it off]. While a question is open, no working line that leads to its
  // answer shows (a line such as "Zth = Vth ÷ IN = 19.2∠−36.87° ÷ 0.8∠0°" would give it away).
  function lines(s, o, ask, st) {
    var E = cx(cfg.E, 0), Zx = cx(0, cfg.X), Zr = cx(cfg.R, 0);
    if (st === 'Z') {
      var a = ang(o.Z);
      return [
        ['√(' + n3(cfg.R) + '² + ' + n3(Math.abs(cfg.X)) + '²) = √' + n3(cfg.R * cfg.R + cfg.X * cfg.X) + ' = ' + n3(mag(o.Z)) + ' Ω', ['Zmag']],
        ['tan⁻¹(' + n3(Math.abs(cfg.X)) + ' ÷ ' + n3(cfg.R) + ') = ' + dg(Math.abs(a)) + ', ' + (a < 0 ? 'down' : 'up') + ': ' + dg(a), ['Zang']],
        [Rect(o.Z, 'Ω') + ' = ' + P(o.Z, 'Ω'), ['Zmag', 'Zang']],
      ];
    }
    if (st === 'V') return [
      ['I = ' + P(E) + ' ÷ ' + P(o.Z) + ' = ' + P(o.I0, 'A'), ['Iopen']],
      ['Vth = ' + P(o.I0) + ' × ' + P(Zx) + ' = ' + P(o.Vth, 'V'), ['Iopen', 'Vth', 'VR']],
    ];
    if (st === 'zth') {
      var top = cmul(Zr, Zx);
      return [
        ['Zth = (' + P(Zr) + ' × ' + P(Zx) + ') ÷ (' + Rect(o.Z) + ')', ['Zth']],
        ['Zth = ' + P(top) + ' ÷ ' + P(o.Z), ['Zth']],
        ['Zth = ' + P(cdiv(top, o.Z), 'Ω'), ['Zth']],
      ];
    }
    if (st === 'short') return [
      ['IN = ' + P(E) + ' ÷ ' + P(Zr) + ' = ' + P(o.IN, 'A'), ['IN']],
      ['Zth = Vth ÷ IN = ' + P(o.Vth) + ' ÷ ' + P(o.IN), ['IN', 'Zth', 'Vth']],
      ['Zth = ' + P(o.Zth, 'Ω'), ['IN', 'Zth', 'Vth']],
      ['Zth = ' + Rect(o.Zth, 'Ω'), ['IN', 'Zth', 'Vth']],
    ];
    if (st === 'equiv') return [
      ['Z = ' + Rect(o.Zth) + ' + ' + Rect(o.ZL) + ' = ' + Rect(o.Zt, 'Ω'), ['Ztot', 'I', 'Zth', 'equiv']],
      ['Z = ' + P(o.Zt, 'Ω'), ['Ztot', 'I', 'Zth', 'equiv']],
      ['I = ' + P(o.Vth) + ' ÷ ' + P(o.Zt) + ' = ' + P(o.I, 'A'), ['Ztot', 'I', 'Zth', 'equiv']],
    ];
    return [];
  }

  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), o = solve(last.p, s), st = stageOf();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {});
    var L = { wires: add(root, 'g', {}), parts: add(root, 'g', {}), marks: add(root, 'g', {}), labels: add(root, 'g', {}) };
    drawNetwork(L, s, o, ask, st);
    var words = drawPhasors(L, s, o, ask, st);
    var ls = lines(s, o, ask, st), cap = s.work != null ? Math.max(0, Math.min(ls.length, +s.work)) : ls.length;
    var shown = card.asking() || quiet() ? cap : Math.min(cap, WK.n);
    var y = 290;
    for (var i = 0; i < cap; i++) {
      if (ask && ls[i][1].indexOf(ask) >= 0) continue;
      // A line not yet arrived keeps its place (so nothing jumps); it fades in as the clock reaches it.
      var t = txt(L.labels, 18, y, 'wk', 'start', ls[i][0]);
      if (i >= shown) t.style.opacity = 0;
      else if (!card.asking() && !quiet()) K.fade(t, K.arrive(WK.t, i * GAP, 0.5));
      y += 28;
    }
    svg.setAttribute('aria-label', 'An AC network: ' + n3(cfg.E) + ' V feeding ' + n3(cfg.R) + ' Ω and ' + Rect(cx(0, cfg.X), 'Ω') + '. ' + words);
    fitView(root);
  }
  function fitView(root) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(b.y - 10), y1 = Math.ceil(b.y + b.height + 10);
    if (crop) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1];
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { E: lesson.E || 24, f: lesson.f || 50, R: lesson.R || 30, X: lesson.X || -40, RL: deep({ min: 0, max: 100, step: 0.2, value: 22.8 }, lesson.RL) };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'An AC network and its phasors' });
    card.fig.appendChild(svg);
    C.RL = K.control({ id: 'RL', label: 'Load resistance', min: cfg.RL.min, max: cfg.RL.max, step: cfg.RL.step, value: cfg.RL.value, unit: 'Ω', into: card.controls });
    C.stage = K.choice({ id: 'stage', label: 'Show', options: [{ value: 'network', label: 'Network' }, { value: 'Z', label: 'Impedance' }, { value: 'V', label: 'Open' }, { value: 'zth', label: 'Zth' }, { value: 'short', label: 'Short' }, { value: 'equiv', label: 'Equivalent' }], value: 'network', into: card.controls });
    K.model(function (p) {
      var o = solve(p, S());
      return { Imag: mag(o.I), Iang: ang(o.I), Ztmag: mag(o.Zt) };
    });
    anim = K.anim({
      button: false, into: card.controls,
      step: function (dt) {
        if (!last) return false;
        var n = lines(S(), solve(last.p, S()), askOf(), stageOf()).length;
        WK.t += dt;
        WK.n = Math.min(n, Math.floor(WK.t / GAP) + 1);
        draw();
        return WK.t < (n - 1) * GAP + 0.6;
      },
    });
    K.update(function (p) {
      last = { p: p };
      var s = S(), ask = askOf(), want = s.controls || [];
      C.RL.el.style.display = want.indexOf('RL') >= 0 && stageOf() === 'equiv' && ask !== 'RL' ? '' : 'none';
      C.stage.el.style.display = want.indexOf('stage') >= 0 ? '' : 'none';
      var offer = s.stages || STAGES;
      C.stage.el.querySelectorAll('button').forEach(function (b, k) { b.style.display = offer.indexOf(STAGES[k]) >= 0 ? '' : 'none'; });
      if (lastStage != null && p.stage !== lastStage) { WK.t = 0; WK.n = 1; crop = null; if (!quiet() && !card.asking()) { anim.reset(); anim.play(); } }
      lastStage = p.stage;
      card.readouts.style.display = 'none';
      draw();
    });

    // Known answers, worked by hand.
    var at = function (RL, lx) { var keep = cfg; cfg = { E: 24, f: 50, R: 30, X: -40, RL: keep.RL }; var o = solve({ RL: RL }, { loadX: lx || 0 }); cfg = keep; return o; };
    K.check('30 − j40 Ω is 50∠−53.13° Ω (√2500 = 50, tan⁻¹(40 ÷ 30) = 53.13°); the plain sum, 70 Ω, is not its size', function () {
      var o = at(22.8);
      return K.near(mag(o.Z), 50, 1e-9) && K.near(ang(o.Z), -53.1301, 1e-4) && !K.near(mag(o.Z), 70, 1);
    });
    K.check('Open: I = 24∠0° ÷ 50∠−53.13° = 0.48∠53.13° A; the resistor drops 14.4 V along it, the capacitor 19.2∠−36.87° V, 90° behind it; tip to tail they make the 24 V supply', function () {
      var o = at(22.8), sum = cadd(o.VR, o.Vth);
      return K.near(mag(o.I0), 0.48, 1e-9) && K.near(ang(o.I0), 53.1301, 1e-4) && K.near(mag(o.VR), 14.4, 1e-9) && K.near(mag(o.Vth), 19.2, 1e-9) && K.near(ang(o.Vth), -36.8699, 1e-4) &&
        K.near(ang(o.I0) - ang(o.Vth), 90, 1e-9) && K.near(sum.re, 24, 1e-9) && Math.abs(sum.im) < 1e-9;
    });
    K.check('Short: IN = 24 ÷ 30 = 0.8∠0° A and Zth = Vth ÷ IN = 24∠−36.87° Ω = 19.2 − j14.4 Ω, the same as 30 Ω and −j40 Ω side by side, product over sum', function () {
      var o = at(22.8), ps = cdiv(cmul(cx(30, 0), cx(0, -40)), cx(30, -40));
      return K.near(mag(o.IN), 0.8, 1e-9) && Math.abs(ang(o.IN)) < 1e-9 && K.near(mag(o.Zth), 24, 1e-9) && K.near(o.Zth.re, 19.2, 1e-9) && K.near(o.Zth.im, -14.4, 1e-9) && K.near(ps.re, 19.2, 1e-9) && K.near(ps.im, -14.4, 1e-9);
    });
    K.check('Zth by product over sum: (30∠0° × 40∠−90°) ÷ (30 − j40) = 1200∠−90° ÷ 50∠−53.13° = 24∠−36.87° Ω, the same as Vth ÷ IN', function () {
      var o = at(22.8), top = cmul(cx(30, 0), cx(0, -40)), q = cdiv(top, o.Z);
      return K.near(mag(top), 1200, 1e-9) && K.near(ang(top), -90, 1e-9) && K.near(mag(o.Z), 50, 1e-9) && K.near(ang(o.Z), -53.1301, 1e-4) &&
        K.near(mag(q), 24, 1e-9) && K.near(ang(q), -36.8699, 1e-4) && K.near(q.re, o.Zth.re, 1e-9) && K.near(q.im, o.Zth.im, 1e-9);
    });
    K.check('A 22.8 Ω load: Z = 42 − j14.4 = 44.4∠−18.92° Ω, I = 0.432∠−17.95° A; at 0 Ω it is 0.8∠0° A (IN again); at 100 Ω 0.16 A, near 30° behind; a coil of 10.8 + j14.4 Ω gives 0.64∠−36.87° A', function () {
      var a = at(22.8), z = at(0), h = at(100), cl = at(10.8, 14.4);
      return K.near(a.Zt.re, 42, 1e-9) && K.near(a.Zt.im, -14.4, 1e-9) && K.near(mag(a.Zt), 44.4, 0.01) && K.near(ang(a.Zt), -18.92, 0.005) && K.near(mag(a.I), 0.432, 0.0005) && K.near(ang(a.I), -17.95, 0.005) &&
        K.near(mag(z.I), 0.8, 1e-9) && Math.abs(ang(z.I)) < 1e-9 && K.near(mag(h.I), 0.16, 0.0005) && K.near(ang(h.I), -30, 0.1) && K.near(mag(cl.I), 0.64, 1e-9) && K.near(ang(cl.I), -36.8699, 1e-4);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.RL) return;
    if (state.RL != null) C.RL.set(state.RL, true);
    C.stage.set(STAGES.indexOf(state.stage) >= 0 ? state.stage : 'network', true);
    lastStage = C.stage.get();
    crop = null;
    WK.t = 0; WK.n = 1;
    if (!(card && card.asking()) && !quiet()) Promise.resolve().then(function () { if (anim) { anim.reset(); WK.t = 0; WK.n = 1; anim.play(); } });
  }

  return { mount: mount, show: show };
})();
