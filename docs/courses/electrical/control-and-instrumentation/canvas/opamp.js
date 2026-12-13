/* ===== The op-amp bench: Module 14's canvas for lesson i1 (op-amps) =====
   An ideal op-amp drawn as a triangle pointing right: its minus input at the top left, its plus input at the bottom left,
   its output at the tip. Each of the three points shows its voltage in a small display. R_f, the feedback resistor, runs
   along the top from the output back to the minus input. Teal arrows on the wires show the current, sized by how much
   flows, each labelled in mA; a small "0 mA" at each input pin shows rule 1 (no current goes in). With negative feedback
   the output moves until the two inputs read the same (rule 2), unless it reaches the supply limit: then it stops there,
   the supply pins and their voltages appear, the output display and a "supply limit" label turn red, and the minus input
   no longer matches the plus input. The integrator and differentiator add a trace of input and output against time.
   Fixes after review (12 Dec): in the non-inverting drawing the V_in label sits below its terminal, so R1's earth and
   its mA label no longer stack on top of it.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is made:
     Rf: {min, max, step, value}    the R_f slider in kΩ (default 0 to 190 in 10 kΩ steps, opening on 90)
     R1: {min, max, step, value}    the R_1 slider in kΩ (default 10 to 100 in 10 kΩ steps, opening on 10)
     Vin: {min, max, step, value}   the input slider in V (default 0 to 1 V in 0.05 V steps, opening on 0.5)
     supply   the chip's supply in V, either way (default 15: +15 V and −15 V, an example value the card names as one).
              The output can never go past it.
     sum: {V1, V2, R1, R2, Rf}      the summing amplifier (default 0.5 V and 0.3 V in through 10 kΩ each, R_f 10 kΩ:
                                    out −0.8 V; the 0.05 mA and 0.03 mA join into 0.08 mA through R_f)
     diff: {V1, V2, R1, Rf}         the differential amplifier (default 5 V and 5.05 V, R_1 10 kΩ, R_f 100 kΩ, both
                                    pairs: out = R_f ÷ R_1 × (V2 − V1) = 10 × 0.05 = 0.5 V; both inputs at 4.59 V)
     cap: {R, C}                    the integrator's and differentiator's resistor in kΩ and capacitor in µF
                                    (default 100 kΩ and 10 µF: RC = 1 s)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     circuit    'noninv' (default: V_in on the plus input; R_1 from the minus input to 0 V; R_f from the output back to
                the minus input. Gain = 1 + R_f ÷ R_1. At R_f = 0 the resistor is drawn as a plain wire: a buffer) |
                'inv' (V_in through R_1 into the minus input; the plus input to 0 V; gain = −R_f ÷ R_1) |
                'buffer' (the output wired straight back to the minus input, no R_1: gain 1) |
                'summing' (two inputs, each through its own resistor, join at the virtual earth: out = −R_f × (V1 ÷ R1
                + V2 ÷ R2)) | 'diff' (V1 through R_1 to the minus input, V2 through R_1 to the plus input with R_f from
                there to 0 V: out = R_f ÷ R_1 × (V2 − V1)) |
                'integrator' (R_f swapped for a capacitor: a steady input pushes a steady current into it, so the output
                creeps down steadily, −V_in ÷ RC volts a second, until it stops at the supply limit) |
                'differentiator' (the capacitor at the input, R in the feedback: the input ramps up, holds, ramps down
                and holds, every 8 s; the output is −RC × how fast the input changes, so it sits at −0.5 V on the way up,
                0 V on the holds, +0.5 V on the way down)
     Rf, R1, Vin   the sliders on entering the step, in kΩ, kΩ and V (left out: kept as they were). V_in may be minus.
     controls   what Dan may use, two sliders at most: any of 'Rf', 'R1', 'Vin', 'circuit' (a choice: Non-inverting |
                Inverting), 'noise' (a toggle: noise on the differentiator's input), 'reset' (a button that empties the
                integrator's capacitor and starts the clock again) (default ['Rf']). A slider the open question needs is
                hidden until it is answered.
     currents   false: no current arrows or mA labels (default true)
     rule1      false: no "0 mA" tags at the input pins (default true)
     ve         true: the minus input is tagged "virtual earth" (default true for 'inv', 'summing' and 'integrator')
     rails      true: the supply pins drawn with their voltages (default false; they show anyway while the output sits at
                the supply limit)
     noise      true: the noise toggle starts on (the differentiator's input gets a small fast wiggle, 0.01 V at 5 Hz, and
                the output a large one, RC × 2π × 5 × 0.01 = 0.31 V)
     t          the integrator's or differentiator's clock on entering the step, in s (default 0; the clock then runs).
                While a question is open the clock holds at t.
     readouts   the card's readouts: 'gain' (the closed-loop gain, from the rule shown: 1 + R_f ÷ R_1 or −R_f ÷ R_1)
                (default none). Every voltage and current has its home on the canvas.
     ask        what the open question asks; its place shows "?" and nothing else gives it away:
                'Vout' (the output display; the mA labels and the trace's output hide too) | 'Vminus' | 'Vplus' |
                'I' (every mA label; the output display hides too) | 'gain' (its readout, and the output display)
*/
const CANVAS = (function () {
  var IREF = 0.05;   // mA: the current that draws a full-size arrow (the lessons' 0.05 mA)
  var DPER = 8;      // the differentiator's input repeats every 8 s: up for 2 s, hold 2 s, down 2 s, hold 2 s
  var cfg, card, svg, last = null, anim = null, crop = null, cookey = '';
  var C = {}, RO = {};
  var clock = { t: 0 };

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function neg(s) { return String(s).replace('-', '−'); }
  function v2(v) { return neg((Math.abs(v) < 0.005 ? 0 : v).toFixed(2)) + ' V'; }
  function mA(v) { var a = Math.abs(v); return a < 1e-9 ? '0 mA' : neg(String(+a.toPrecision(2))) + ' mA'; }
  function kohm(v) { return v === 0 ? '0 Ω' : String(+(+v).toPrecision(3)) + ' kΩ'; }
  function g3(v) { return neg(String(+(+v).toPrecision(3))); }

  // ---- the model: an ideal op-amp whose output cannot pass the supply ----
  function clampV(v) { return K.clamp(v, -cfg.supply, cfg.supply); }
  function circuitOf(p) { var s = S(); return s.circuit === 'noninv' || s.circuit === 'inv' ? p.circuit : (s.circuit || p.circuit || 'noninv'); }
  // Node voltages and currents for the steady circuits (mA, with kΩ and V). For the two with a capacitor, at time t.
  function solve(p, ckt, t) {
    var Rf = +p.Rf, R1 = +p.R1, Vin = +p.Vin, o = { Vp: 0, Vm: 0, Vout: 0, I1: 0, I2: 0, If: 0, gain: 0, lim: false, Vin: Vin };
    if (ckt === 'noninv' || ckt === 'buffer') {
      var gain = ckt === 'buffer' ? 1 : 1 + Rf / R1, ideal = Vin * gain;
      o.gain = gain; o.Vp = Vin; o.Vout = clampV(ideal); o.lim = Math.abs(ideal) > cfg.supply + 1e-9;
      o.Vm = ckt === 'buffer' ? o.Vout : (o.lim ? o.Vout * R1 / (R1 + Rf) : Vin);
      o.I1 = ckt === 'buffer' ? 0 : o.Vm / R1;                       // down through R_1 to 0 V
      o.If = ckt === 'buffer' ? 0 : (Rf > 0 ? (o.Vout - o.Vm) / Rf : o.I1);   // from the output back to the minus input
    } else if (ckt === 'inv') {
      var gi = -Rf / R1, id = Vin * gi;
      o.gain = gi; o.Vp = 0; o.Vout = clampV(id); o.lim = Math.abs(id) > cfg.supply + 1e-9;
      o.Vm = o.lim ? (Vin * Rf + o.Vout * R1) / (R1 + Rf) : 0;
      o.I1 = (Vin - o.Vm) / R1;                                      // from the input into the minus input's node
      o.If = Rf > 0 ? (o.Vm - o.Vout) / Rf : o.I1;                   // on through R_f to the output
    } else if (ckt === 'summing') {
      var sm = cfg.sum, idl = -sm.Rf * (sm.V1 / sm.R1 + sm.V2 / sm.R2);
      o.Vout = clampV(idl); o.lim = Math.abs(idl) > cfg.supply + 1e-9; o.Vm = 0; o.Vp = 0;
      o.I1 = sm.V1 / sm.R1; o.I2 = sm.V2 / sm.R2; o.If = o.I1 + o.I2; o.gain = -sm.Rf / sm.R1;
    } else if (ckt === 'diff') {
      var df = cfg.diff, k = df.Rf / df.R1, idd = k * (df.V2 - df.V1);
      o.Vout = clampV(idd); o.lim = Math.abs(idd) > cfg.supply + 1e-9;
      o.Vp = df.V2 * df.Rf / (df.R1 + df.Rf); o.Vm = o.Vp; o.gain = k;
      o.I1 = (df.V1 - o.Vm) / df.R1; o.If = (o.Vm - o.Vout) / df.Rf; o.I2 = (df.V2 - o.Vp) / df.R1;
    } else if (ckt === 'integrator') {
      var RC = cfg.cap.R * cfg.cap.C / 1000, ramp = -Vin * t / RC, tc = Vin !== 0 ? cfg.supply * RC / Math.abs(Vin) : Infinity;
      o.Vout = clampV(ramp); o.lim = Math.abs(ramp) > cfg.supply + 1e-9; o.Vp = 0;
      o.Vm = o.lim ? Vin * (1 - Math.exp(-(t - tc) / RC)) : 0;       // stuck: the capacitor charges on from the input
      o.I1 = (Vin - o.Vm) / cfg.cap.R; o.If = o.I1; o.rate = -Vin / RC;
    } else if (ckt === 'differentiator') {
      var RCd = cfg.cap.R * cfg.cap.C / 1000, w = wave(t, !!p.noise);
      var idf = -RCd * w.d;
      o.Vin = w.v; o.Vout = clampV(idf); o.lim = Math.abs(idf) > cfg.supply + 1e-9; o.Vm = 0; o.Vp = 0;
      o.I1 = cfg.cap.C * w.d / 1000; o.If = o.I1;   // C × how fast V changes: µF × V/s is µA, ÷ 1000 for mA
    }
    return o;
  }
  // The differentiator's input: up 0.5 V/s for 2 s, hold at 1 V for 2 s, down for 2 s, hold at 0 V for 2 s.
  function wave(t, noisy) {
    var u = ((t % DPER) + DPER) % DPER, v, d;
    if (u < 2) { v = 0.5 * u; d = 0.5; } else if (u < 4) { v = 1; d = 0; } else if (u < 6) { v = 1 - 0.5 * (u - 4); d = -0.5; } else { v = 0; d = 0; }
    if (noisy) { var a = 0.01, f = 5; v += a * Math.sin(2 * Math.PI * f * t); d += a * 2 * Math.PI * f * Math.cos(2 * Math.PI * f * t); }
    return { v: v, d: d };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {
    h = h || 32;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function display(g, x, y, text, warn, ask, w) {   // a node's voltage in a small display, centred on (x, y)
    w = w || 84;
    if (ask) { askTag(g, x, y, w, '?', 32); return; }
    add(g, 'rect', { class: 'disp' + (warn ? ' warn' : ''), x: r1(x - w / 2), y: r1(y - 16), width: w, height: 32, rx: 6 });
    add(g, 'text', { class: warn ? 'rdw' : 'rd', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function label(g, x, y, name, value, anchor, cls) {   // "R1 10 kΩ" with the 1 or f set low
    var t = add(g, 'text', { class: cls || 't', x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' });
    var m = /^([A-Z])([0-9a-z]+)?$/.exec(name);
    if (m) {
      add(t, 'tspan', {}, m[1]);
      if (m[2]) add(t, 'tspan', { dy: 4 }, m[2]);
      add(t, 'tspan', { dy: m[2] ? -4 : 0 }, value ? ' ' + value : '');
    } else t.textContent = name + (value ? ' ' + value : '');
    return t;
  }
  function resH(g, x0, x1, y) { add(g, 'rect', { class: 'res', x: x0, y: y - 11, width: x1 - x0, height: 22 }); }
  function resV(g, x, y0, y1) { add(g, 'rect', { class: 'res', x: x - 11, y: y0, width: 22, height: y1 - y0 }); }
  function capH(g, xc, y) {   // a capacitor across a horizontal wire: two plates
    add(g, 'line', { class: 'plate', x1: xc - 6, y1: y - 16, x2: xc - 6, y2: y + 16, 'stroke-width': 3 });
    add(g, 'line', { class: 'plate', x1: xc + 6, y1: y - 16, x2: xc + 6, y2: y + 16, 'stroke-width': 3 });
  }
  function ground(g, x, y) {   // 0 V: three shortening bars
    add(g, 'line', { class: 'wire', x1: x - 13, y1: y, x2: x + 13, y2: y });
    add(g, 'line', { class: 'wire', x1: x - 8, y1: y + 6, x2: x + 8, y2: y + 6 });
    add(g, 'line', { class: 'wire', x1: x - 3, y1: y + 12, x2: x + 3, y2: y + 12 });
  }
  function term(g, x, y) { add(g, 'circle', { class: 'term', cx: x, cy: y, r: 4.5 }); }
  function node(g, x, y) { add(g, 'circle', { class: 'node', cx: x, cy: y, r: 4 }); }
  // A current arrow at (x, y) pointing along (dx, dy), sized by the current (a tiny current still shows a small one).
  function arrow(g, x, y, dx, dy, I) {
    var s = K.clamp(13 * Math.abs(I) / IREF, 6, 20), w = s * 0.62;
    add(g, 'path', { class: 'arr', d: 'M' + r1(x + dx * s / 2) + ' ' + r1(y + dy * s / 2) + 'L' + r1(x - dx * s / 2 - dy * w) + ' ' + r1(y - dy * s / 2 + dx * w) + 'L' + r1(x - dx * s / 2 + dy * w) + ' ' + r1(y - dy * s / 2 - dx * w) + 'Z' });
  }

  // ---- the op-amp ----
  var X0 = 300, YM = 170, YP = 230, XT = 400, YT = 200;   // input side, minus and plus pins, the tip
  function opamp(g, lab) {
    add(g, 'path', { class: 'oa', d: 'M' + X0 + ' 140L' + X0 + ' 260L' + XT + ' ' + YT + 'Z' });
    add(lab, 'text', { class: 'pm', x: X0 + 12, y: YM + 7 }, '−');
    add(lab, 'text', { class: 'pm', x: X0 + 12, y: YP + 7 }, '+');
  }

  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), ask = askOf(), ckt = circuitOf(p), timed = ckt === 'integrator' || ckt === 'differentiator';
    var t = timed ? clock.t : 0, o = solve(p, ckt, t);
    var showI = s.currents !== false, rule1 = s.rule1 !== false;
    var ve = s.ve != null ? !!s.ve : (ckt === 'inv' || ckt === 'summing' || ckt === 'integrator');
    var hideOut = ask === 'Vout' || ask === 'I' || ask === 'gain', hideI = hideOut;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {}), g = add(root, 'g', {}), parts = add(root, 'g', {}), lab = add(root, 'g', {});
    var TOP = ckt === 'summing' ? 70 : 90, JX = 450, OUTX = 470;   // the feedback wire's height, the output junction, the output's end
    opamp(parts, lab);
    // The output: from the tip to its display, with the feedback taken off at JX.
    add(g, 'path', { class: 'wire', d: 'M' + XT + ' ' + YT + 'H' + OUTX });
    node(parts, JX, YT);
    if (s.rails || o.lim) {   // the supply pins, on the triangle's sloping sides
      add(g, 'line', { class: 'wire', x1: 350, y1: 175, x2: 350, y2: 150 });
      add(g, 'line', { class: 'wire', x1: 350, y1: 225, x2: 350, y2: 250 });
      add(lab, 'text', { class: 'ta', x: 360, y: 154 }, '+' + cfg.supply + ' V');
      add(lab, 'text', { class: 'ta', x: 360, y: 260 }, '−' + cfg.supply + ' V');
    }
    display(lab, 514, YT, v2(o.Vout), o.lim, hideOut);
    add(lab, 'text', { class: 'ta', x: 514, y: YT - 26, 'text-anchor': 'middle' }, 'output');
    if (o.lim && !hideOut) add(lab, 'text', { class: 'tw', x: 514, y: YT + 40, 'text-anchor': 'middle' }, 'supply limit');

    var M = [250, YM];   // the minus input's node
    var vmShow = function (x, y, name) {
      display(lab, x, y, v2(o.Vm), false, ask === 'Vminus');
      if (name !== false) add(lab, 'text', { class: 'ta', x: x, y: y - 26, 'text-anchor': 'middle' }, 'minus input');
    };
    var vpShow = function (x, y) {
      display(lab, x, y, v2(o.Vp), false, ask === 'Vplus');
      add(lab, 'text', { class: 'ta', x: x, y: y + 36, 'text-anchor': 'middle' }, 'plus input');
    };
    var curLab = function (x, y, I, anchor) { if (showI && !hideI) add(lab, 'text', { class: 'ta', x: x, y: y, 'text-anchor': anchor || 'middle' }, mA(I)); };
    var arr = function (x, y, dx, dy, I) { if (showI && Math.abs(I) > 1e-12) arrow(parts, x, y, dx * Math.sign(I), dy * Math.sign(I), I); };
    // The feedback path along the top: R_f (a box, a plain wire at 0 Ω, or the integrator's capacitor).
    function feedback(kind, name, value) {
      if (kind === 'wire') add(g, 'path', { class: 'wire', d: 'M' + M[0] + ' ' + M[1] + 'V' + TOP + 'H' + JX + 'V' + YT });
      else {
        add(g, 'path', { class: 'wire', d: 'M' + M[0] + ' ' + M[1] + 'V' + TOP + 'H' + (kind === 'cap' ? 344 : 320) + 'M' + (kind === 'cap' ? 356 : 380) + ' ' + TOP + 'H' + JX + 'V' + YT });
        if (kind === 'cap') capH(parts, 350, TOP); else resH(parts, 320, 380, TOP);
      }
      if (name) label(lab, 350, TOP + 34, name, value);
      node(parts, M[0], M[1]);
      add(g, 'line', { class: 'wire', x1: M[0], y1: M[1], x2: X0, y2: YM });
    }
    function pins0() {   // rule 1: no current into either input
      if (!rule1) return;
      add(lab, 'text', { class: 'tz', x: 275, y: YM - 9, 'text-anchor': 'middle' }, '0 mA');
      add(lab, 'text', { class: 'tz', x: 275, y: YP - 9, 'text-anchor': 'middle' }, '0 mA');
    }
    function inTerm(x, y, name, value, below) {   // an input terminal, its name and voltage above it (or below it)
      term(parts, x, y);
      label(lab, x - 8, below ? y + 28 : y - 14, name, value, 'start');
    }
    function plusToEarth() {   // the plus input straight to 0 V
      add(g, 'path', { class: 'wire', d: 'M' + X0 + ' ' + YP + 'H268V258' });
      ground(parts, 268, 258);
    }

    if (ckt === 'noninv' || ckt === 'buffer') {
      var Rf = +p.Rf, R1 = +p.R1;
      if (ckt === 'buffer') feedback('wire');
      else if (Rf === 0) feedback('wire', 'Rf', '0 Ω: a plain wire');
      else feedback('res', 'Rf', kohm(Rf));
      if (ckt === 'noninv') {
        // R_1 from the minus input's node, left, down to 0 V.
        add(g, 'path', { class: 'wire', d: 'M' + M[0] + ' ' + YM + 'H210M150 ' + YM + 'H110V198' });
        resH(parts, 150, 210, YM);
        ground(parts, 110, 198);
        label(lab, 180, YM + 32, 'R1', kohm(R1));
        arr(110, 186, 0, 1, o.I1); curLab(98, 192, o.I1, 'end');
        arr(420, TOP, -1, 0, o.If); curLab(420, TOP - 12, o.If);
      }
      add(g, 'path', { class: 'wire', d: 'M' + X0 + ' ' + YP + 'H64' });
      inTerm(60, YP, 'Vin', '', true);   // below the wire, clear of R1's earth and its mA label above
      vmShow(196, 120);
      vpShow(196, YP + 40);
      pins0();
    } else if (ckt === 'inv' || ckt === 'integrator' || ckt === 'differentiator') {
      var cap = ckt === 'integrator', dif = ckt === 'differentiator';
      if (cap) feedback('cap', 'C', num(cfg.cap.C) + ' µF');
      else feedback('res', dif ? 'R' : 'Rf', kohm(dif ? cfg.cap.R : +p.Rf));
      if (dif) {
        add(g, 'path', { class: 'wire', d: 'M44 ' + YM + 'H154M166 ' + YM + 'H' + M[0] });
        capH(parts, 160, YM);
        label(lab, 160, YM + 38, 'C', num(cfg.cap.C) + ' µF');
      } else {
        add(g, 'path', { class: 'wire', d: 'M44 ' + YM + 'H130M190 ' + YM + 'H' + M[0] });
        resH(parts, 130, 190, YM);
        label(lab, 154, YM + 32, cap ? 'R' : 'R1', kohm(cap ? cfg.cap.R : +p.R1));
      }
      inTerm(40, YM, 'Vin', dif ? '' : v2(+p.Vin));
      plusToEarth();
      arr(88, YM, 1, 0, o.I1); curLab(74, YM + 26, o.I1);
      arr(420, TOP, 1, 0, o.If); curLab(420, TOP - 12, o.If);
      vmShow(196, 120);
      if (ve) add(lab, 'text', { class: 'tn', x: 247, y: 204, 'text-anchor': 'middle' }, 'virtual earth');
      vpShow(334, 292);
      pins0();
    } else if (ckt === 'summing') {
      var sm = cfg.sum;
      feedback('res', 'Rf', kohm(sm.Rf));
      add(g, 'path', { class: 'wire', d: 'M44 110H130M190 110H' + M[0] + 'V' + YM + 'M44 250H130M190 250H' + M[0] + 'V' + YM });
      resH(parts, 130, 190, 110); resH(parts, 130, 190, 250);
      label(lab, 160, 142, 'R1', kohm(sm.R1)); label(lab, 160, 230, 'R2', kohm(sm.R2));
      inTerm(40, 110, 'V1', v2(sm.V1)); inTerm(40, 250, 'V2', v2(sm.V2));
      plusToEarth();
      arr(212, 110, 1, 0, o.I1); curLab(206, 96, o.I1);
      arr(212, 250, 1, 0, o.I2); curLab(206, 276, o.I2);
      arr(420, TOP, 1, 0, o.If); curLab(420, TOP - 12, o.If);
      vmShow(196, YM, false);
      if (ve) add(lab, 'text', { class: 'tn', x: 196, y: 206, 'text-anchor': 'middle' }, 'virtual earth');
      vpShow(334, 300);
      pins0();
    } else if (ckt === 'diff') {
      var df = cfg.diff;
      feedback('res', 'Rf', kohm(df.Rf));
      add(g, 'path', { class: 'wire', d: 'M44 ' + YM + 'H130M190 ' + YM + 'H' + M[0] });
      resH(parts, 130, 190, YM);
      add(g, 'path', { class: 'wire', d: 'M44 ' + YP + 'H130M190 ' + YP + 'H' + X0 + 'M250 ' + YP + 'V256M250 316V332' });
      resH(parts, 130, 190, YP); resV(parts, 250, 256, 316);
      node(parts, 250, YP);
      ground(parts, 250, 332);
      label(lab, 160, YM + 32, 'R1', kohm(df.R1)); label(lab, 160, YP + 32, 'R1', kohm(df.R1));
      label(lab, 236, 292, 'Rf', kohm(df.Rf), 'end');
      inTerm(40, YM, 'V1', v2(df.V1)); inTerm(40, YP, 'V2', v2(df.V2));
      arr(88, YM, 1, 0, o.I1); curLab(74, YM + 26, o.I1);
      arr(420, TOP, 1, 0, o.If); curLab(420, TOP - 12, o.If);
      vmShow(196, 112);
      vpShow(334, 292);
      pins0();
    }

    if (timed) drawTrace(root, p, ckt, t, ask);

    // What it says to a screen reader.
    var names = { noninv: 'a non-inverting amplifier', inv: 'an inverting amplifier', buffer: 'a buffer', summing: 'a summing amplifier', diff: 'a differential amplifier', integrator: 'an integrator', differentiator: 'a differentiator' };
    var words = 'An op-amp wired as ' + names[ckt] + '. Minus input ' + (ask === 'Vminus' ? 'asked' : v2(o.Vm)) + ', plus input ' + (ask === 'Vplus' ? 'asked' : v2(o.Vp)) + ', output ' + (hideOut ? 'asked' : v2(o.Vout)) + '.';
    if (o.lim && !hideOut) words += ' The output has stopped at the supply limit, so the two inputs no longer match.';
    svg.setAttribute('aria-label', words);
    fitView(root);
  }
  function num(v) { return String(+(+v).toPrecision(3)); }

  // ---- the trace under the integrator and differentiator: input and output against time ----
  function drawTrace(root, p, ckt, t, ask) {
    var g = add(root, 'g', {}), lab = add(root, 'g', {});
    var X1 = 90, X2 = 520, Y1 = 372, Y2 = 492;
    var integ = ckt === 'integrator', span = integ ? 40 : 2 * DPER;
    var vmin = integ ? -cfg.supply - 1 : -1.2, vmax = integ ? 2 : 1.6;
    var sx = function (u) { return X1 + u / span * (X2 - X1); }, sy = function (v) { return Y2 - (v - vmin) / (vmax - vmin) * (Y2 - Y1); };
    add(g, 'rect', { class: 'gbox', x: X1, y: Y1, width: X2 - X1, height: Y2 - Y1 });
    add(g, 'line', { class: 'axis', x1: X1, y1: r1(sy(0)), x2: X2, y2: r1(sy(0)) });
    add(lab, 'text', { class: 'tm', x: X1 - 8, y: r1(sy(0) + 5), 'text-anchor': 'end' }, '0 V');
    if (integ) add(lab, 'text', { class: 'tm', x: X1 - 8, y: r1(sy(-cfg.supply) + 5), 'text-anchor': 'end' }, '−' + cfg.supply + ' V');
    else { add(lab, 'text', { class: 'tm', x: X1 - 8, y: r1(sy(1) + 5), 'text-anchor': 'end' }, '1 V'); }
    add(lab, 'text', { class: 'tm', x: X1, y: Y2 + 22, 'text-anchor': 'middle' }, '0');
    add(lab, 'text', { class: 'tm', x: X2, y: Y2 + 22, 'text-anchor': 'middle' }, span + ' s');
    add(lab, 'text', { class: 'tm', x: (X1 + X2) / 2, y: Y2 + 22, 'text-anchor': 'middle' }, 'time');
    var now = integ ? Math.min(t, span) : ((t % span) + span) % span;
    var inPts = [], outPts = [], upto = integ ? now : span;
    for (var k = 0; k <= 400; k++) {
      var u = span * k / 400; if (u > upto + 1e-9) break;
      var tt = integ ? u : u;
      var q = solve(p, ckt, tt);
      inPts.push([sx(u), sy(integ ? +p.Vin : q.Vin)]); outPts.push([sx(u), sy(q.Vout)]);
    }
    var pts = function (l) { return l.map(function (z) { return r1(z[0]) + ',' + r1(z[1]); }).join(' '); };
    if (inPts.length > 1) add(g, 'polyline', { class: 'tin', points: pts(inPts) });
    var hideOut = ask === 'Vout' || ask === 'I' || ask === 'gain';
    if (outPts.length > 1 && !hideOut) add(g, 'polyline', { class: 'tout', points: pts(outPts) });
    if (!integ) add(g, 'line', { class: 'cur', x1: r1(sx(now)), y1: Y1, x2: r1(sx(now)), y2: Y2 });
    // The key.
    var ky = Y1 - 14;
    add(g, 'line', { class: 'tin', x1: X1, y1: ky - 5, x2: X1 + 24, y2: ky - 5 });
    add(lab, 'text', { class: 'ta', x: X1 + 30, y: ky }, 'input');
    add(g, 'line', { class: 'tout', x1: X1 + 110, y1: ky - 5, x2: X1 + 134, y2: ky - 5 });
    add(lab, 'text', { class: 'tn', x: X1 + 140, y: ky }, 'output');
    if (integ && !hideOut) {
      var o = solve(p, ckt, t);
      add(lab, 'text', { class: 'tm', x: X2, y: ky, 'text-anchor': 'end' }, o.lim ? 'stopped at the limit' : 'falls ' + num(Math.abs(o.rate)) + ' V each second');
    }
  }

  function fitView(root) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(b.y - 10), y1 = Math.ceil(b.y + b.height + 10);
    var key = String(S().circuit || '') + '|' + card.index();
    if (crop && cookey === key) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1]; cookey = key;
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(p) {
    var s = S(), ask = askOf(), want = s.controls || ['Rf'], ckt = circuitOf(p);
    var steady = ckt === 'noninv' || ckt === 'inv';
    vis(C.Rf, want.indexOf('Rf') >= 0 && steady && ask !== 'gain');
    vis(C.R1, want.indexOf('R1') >= 0 && steady && ask !== 'gain');
    vis(C.Vin, want.indexOf('Vin') >= 0 && ckt !== 'summing' && ckt !== 'diff' && ckt !== 'differentiator');
    vis(C.circuit, want.indexOf('circuit') >= 0 && steady);
    vis(C.noise, want.indexOf('noise') >= 0 && ckt === 'differentiator');
    vis(C.reset, want.indexOf('reset') >= 0 && ckt === 'integrator');
    var ro = s.readouts || [], any = false;
    Object.keys(RO).forEach(function (k) { var on = ro.indexOf(k) >= 0; RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      Rf: deep({ min: 0, max: 190, step: 10, value: 90 }, lesson.Rf),
      R1: deep({ min: 10, max: 100, step: 10, value: 10 }, lesson.R1),
      Vin: deep({ min: 0, max: 1, step: 0.05, value: 0.5 }, lesson.Vin),
      supply: lesson.supply || 15,
      sum: deep({ V1: 0.5, V2: 0.3, R1: 10, R2: 10, Rf: 10 }, lesson.sum),
      diff: deep({ V1: 5, V2: 5.05, R1: 10, Rf: 100 }, lesson.diff),
      cap: deep({ R: 100, C: 10 }, lesson.cap),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'An op-amp circuit' });
    card.fig.appendChild(svg);
    C.Rf = K.control({ id: 'Rf', label: 'Feedback resistor Rf', min: cfg.Rf.min, max: cfg.Rf.max, step: cfg.Rf.step, value: cfg.Rf.value, unit: 'kΩ', into: card.controls });
    C.R1 = K.control({ id: 'R1', label: 'Resistor R1', min: cfg.R1.min, max: cfg.R1.max, step: cfg.R1.step, value: cfg.R1.value, unit: 'kΩ', into: card.controls });
    C.Vin = K.control({ id: 'Vin', label: 'Input voltage Vin', min: cfg.Vin.min, max: cfg.Vin.max, step: cfg.Vin.step, value: cfg.Vin.value, unit: 'V', into: card.controls });
    C.circuit = K.choice({ id: 'circuit', label: 'Circuit', options: [{ value: 'noninv', label: 'Non-inverting' }, { value: 'inv', label: 'Inverting' }], value: 'noninv', into: card.controls });
    C.noise = K.toggle({ id: 'noise', label: 'Noise on the input', value: false, into: card.controls });
    C.reset = K.button({ label: 'Empty the capacitor', secondary: true, into: card.controls, press: function () { if (card.asking()) return; clock.t = 0; if (anim && !anim.playing()) anim.play(); } });
    RO.gain = K.readout({ id: 'gain', label: 'Gain', fmt: function (v) { return (v > 0 ? '+' : '') + g3(v); }, into: card.readouts });
    // A readout the step does not show reads 0, so no label elsewhere ever echoes it.
    K.model(function (p) { var ckt = circuitOf(p), on = (S().readouts || []).indexOf('gain') >= 0; return { gain: on && (ckt === 'noninv' || ckt === 'inv' || ckt === 'buffer') ? solve(p, ckt, 0).gain : 0 }; });
    anim = K.anim({
      label: 'Run', button: false, into: card.controls,
      step: function (dt) {
        if (!last) return false;
        var ckt = circuitOf(last.p);
        if (ckt !== 'integrator' && ckt !== 'differentiator') return false;
        if (card.asking()) { draw(); return false; }
        clock.t += dt;
        if (ckt === 'integrator' && clock.t > 40) { clock.t = 40; draw(); return false; }
        draw();
        return true;
      },
    });
    K.update(function (p) { last = { p: p }; arrange(p); draw(); });

    // Known answers, worked by hand.
    var base = { Rf: 90, R1: 10, Vin: 0.5, circuit: 'noninv', noise: false };
    var at = function (x, ckt, t) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return solve(q, ckt || 'noninv', t || 0); };
    K.check('Non-inverting, 0.5 V in, R1 10 kΩ, Rf 90 kΩ: gain 1 + 90 ÷ 10 = 10, so 5 V out, the minus input held at 0.5 V, 0.05 mA through both resistors', function () {
      var o = at(); return K.near(o.gain, 10, 1e-12) && K.near(o.Vout, 5, 1e-12) && K.near(o.Vm, 0.5, 1e-12) && K.near(o.I1, 0.05, 1e-12) && K.near(o.If, 0.05, 1e-12) && !o.lim;
    });
    K.check('Inverting, 0.5 V in, R1 10 kΩ, Rf 100 kΩ: the minus input sits at 0 V, 0.05 mA flows on through Rf, the output is −5 V (gain −10)', function () {
      var o = at({ Rf: 100 }, 'inv'); return K.near(o.Vm, 0, 1e-12) && K.near(o.I1, 0.05, 1e-12) && K.near(o.If, 0.05, 1e-12) && K.near(o.Vout, -5, 1e-12) && K.near(o.gain, -10, 1e-12);
    });
    K.check('Ratio, not size: 10 kΩ and 10 kΩ, or 100 kΩ and 100 kΩ, both give a gain of 2 and 1 V out; the current drops to a tenth', function () {
      var a = at({ Rf: 10, R1: 10 }), b = at({ Rf: 100, R1: 100 });
      return K.near(a.Vout, 1, 1e-12) && K.near(b.Vout, 1, 1e-12) && K.near(b.I1 / a.I1, 0.1, 1e-12);
    });
    K.check('Rf at 190 kΩ gives a gain of 20 (10 V out); Rf at 0 Ω gives 1, a buffer; 1 V at a gain of 20 asks for 20 V, so the output stops at the 15 V supply and the inputs no longer match', function () {
      var hi = at({ Rf: 190 }), buf = at({ Rf: 0 }), lim = at({ Rf: 190, Vin: 1 });
      return K.near(hi.Vout, 10, 1e-12) && K.near(buf.Vout, 0.5, 1e-12) && K.near(buf.gain, 1, 1e-12) && lim.lim && lim.Vout === cfg.supply && lim.Vm < lim.Vp - 0.1;
    });
    K.check('Summing 0.5 V and 0.3 V through 10 kΩ each into Rf 10 kΩ: 0.05 + 0.03 = 0.08 mA through Rf, out −0.8 V; the differential amplifier gives 10 × (5.05 − 5) = 0.5 V; the integrator falls 0.5 V a second (RC = 1 s) and stops at −15 V', function () {
      var s1 = at({}, 'summing'), d1 = at({}, 'diff'), i1 = at({}, 'integrator', 4), i2 = at({}, 'integrator', 35);
      return K.near(s1.If, 0.08, 1e-12) && K.near(s1.Vout, -0.8, 1e-12) && K.near(d1.Vout, 0.5, 1e-9) && K.near(i1.Vout, -2, 1e-9) && i2.Vout === -cfg.supply && i2.lim;
    });
    K.check('The differentiator gives −RC × the rate: −0.5 V while the input climbs 0.5 V a second, 0 V while it holds, +0.5 V on the way down', function () {
      return K.near(at({}, 'differentiator', 1).Vout, -0.5, 1e-12) && Math.abs(at({}, 'differentiator', 3).Vout) < 1e-12 && K.near(at({}, 'differentiator', 5).Vout, 0.5, 1e-12);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.Rf) return;
    if (state.Rf != null) C.Rf.set(state.Rf, true);
    if (state.R1 != null) C.R1.set(state.R1, true);
    if (state.Vin != null) C.Vin.set(state.Vin, true);
    if (state.circuit === 'noninv' || state.circuit === 'inv') C.circuit.set(state.circuit, true);
    C.noise.set(!!state.noise, true);
    crop = null;
    clock.t = +state.t || 0;
    var timed = state.circuit === 'integrator' || state.circuit === 'differentiator';
    if (timed && !quiet()) Promise.resolve().then(function () { if (anim && !anim.playing() && !card.asking()) anim.play(); });
    else if (timed) clock.t = state.t != null ? +state.t : (state.circuit === 'integrator' ? 12 : 1);
  }

  return { mount: mount, show: show };
})();
