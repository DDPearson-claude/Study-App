/* ===== Sensor to signal: Module 14's canvas for lesson i2 (sensors and signal conditioning) =====
   Four views of one measurement chain. The bridge: a Wheatstone bridge on a 10 V supply drawn as two dividers side by
   side, three fixed 100 Ω arms and a Pt100 RTD (a resistor with the slanted line of a resistance that varies, marked θ)
   at the bottom left; each middle point shows its voltage and a voltmeter between them reads the difference in mV (or a
   differential amplifier of gain 100 takes the meter's place). The loop: a 4–20 mA temperature transmitter ranged 0 to
   100 °C, two long wires with their cable resistance, a 24 V supply and the controller's 250 Ω resistor, an ammeter in
   the loop, and a graph of temperature (up the side) against current (along the bottom), a straight line from 0 °C at
   4 mA to 100 °C at 20 mA, so rise over run is 100 °C over 16 mA; a broken wire drops the meter to 0 mA in red. The filter: the controller's voltage with mains hum on it, before and after a
   one-resistor, one-capacitor low-pass filter. The converter: an ADC's staircase over 0 to 5 V, its steps set by bits.
   Fixes after review (12 Dec): the graph's axes swapped to temperature against current; the transmitter box says
   "transmitter" (not the tag TT, which an electrician reads as an earthing system); the ammeter moved right so the
   cable label clears its display; the filter's capacitor and earth moved up, clear of the legend; ask 'size' hides
   the step count too; a step's `bits` above the slider's max still draws (the slider stays hidden).

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is made:
     Rrtd: {min, max, step, value}  the RTD slider in Ω (default 100 to 102 in 0.1 Ω steps, opening on 100)
     T: {min, max, step, value}     the process temperature slider in °C (default 0 to 100 in 5 °C steps, opening on 50)
     Rc: {min, max, step, value}    the cable slider in Ω, both wires together (default 0 to 200 in 20 Ω steps, on 0)
     bits: {min, max, step, value}  the ADC's bits slider (default 2 to 12, opening on 12). A step's `bits` above max
                                    draws that many bits anyway (show it with controls: [], so the slider stays hidden)
     Vb      the bridge supply in V (default 10); arm: the fixed arms in Ω (default 100); amp: the amplifier's gain (100)
     range   [bottom, top] of the transmitter's range in °C (default [0, 100])
     Rs      the controller's resistor in Ω (default 250); supply: the loop supply in V (default 24)
     span    the ADC's range in V (default 5); hum: the mains hum in Hz (default 50; 60 on many ships)
     filt: {R, C}   the filter in kΩ and µF (default 10 kΩ and 10 µF: cut-off 1 ÷ (2πRC) ≈ 1.6 Hz)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'bridge' (default) | 'loop' | 'filter' | 'adc'
     Rrtd, T, Rc, bits   the sliders on entering the step (left out: kept as they were)
     controls   what Dan may use, two sliders at most: any of 'Rrtd', 'T', 'Rc', 'broken' (a toggle: one wire open),
                'bits', 'filter' (a toggle: the filter in) (default: the view's own slider, 'Rrtd', 'T' or 'bits').
                A slider the open question needs is hidden until it is answered.
     amp        true (bridge): a differential amplifier, gain 100, in the meter's place; its output shows in volts
     broken     true (loop): the broken-wire toggle starts on (the bottom wire opens: 0 mA, the meter red, "broken")
     graph      false (loop): no temperature-against-current graph under the loop (default true)
     power      true (loop): the label "4 mA powers the transmitter too" by the transmitter; false: never. Default: shown
                while the loop is whole at the bottom of the range.
     filter     false (filter view): the filter toggle starts off, so only the trace before the filter shows (default on)
     level      (adc) a voltage in V: a dashed line where it meets the staircase and the count it gives, written out
                ("3.00 V gives a count of 2457")
     ask        what the open question asks; its place shows "?" and nothing else gives it away:
                'Vout' (the bridge meter) | 'Vmid' (the RTD side's middle) | 'Vamp' (the amplifier's output) |
                'I' (the loop's meter; the 250 Ω's voltage and the cable drop hide too, and the graph's dot) |
                'V' (the 250 Ω's voltage) | 'T' (the process temperature: its slider hides and the graph's dot too) |
                'drop' (the cable's voltage drop) | 'steps' (the number of steps) | 'size' (each step's size; the
                number of steps and the axis top hide too, since counting them is half the working) |
                'count' (the count the level gives)
*/
const CANVAS = (function () {
  var cfg, card, svg, last = null, crop = null, cropKey = '', bitsOver = null;
  var C = {};

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function neg(s) { return String(s).replace('-', '−'); }
  function fx(v, d) { return neg((Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d)); }
  function num(v) { return neg(String(+(+v).toPrecision(4))); }
  function thou(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function stepText(v) { return v >= 1 ? num(+v.toPrecision(3)) + ' V' : String(+(v * 1000).toPrecision(3)) + ' mV'; }

  // ---- the model ----
  function bridge(R) {   // the two middle points and the difference, in V
    var a = cfg.Vb * R / (cfg.arm + R), b = cfg.Vb / 2;
    return { A: a, B: b, out: a - b, amp: cfg.amp * (a - b) };
  }
  function loopOf(T, Rc, broken) {   // the loop current in mA, the controller's volts, the cable's drop
    var lo = cfg.range[0], hi = cfg.range[1], I = broken ? 0 : 4 + 16 * (T - lo) / (hi - lo);
    return { I: I, V: I * cfg.Rs / 1000, drop: I * Rc / 1000, need: I * (cfg.Rs + Rc) / 1000 };
  }
  function adcOf(n) { var steps = Math.pow(2, n); return { steps: steps, size: cfg.span / steps }; }
  function countOf(v, n) { var a = adcOf(n); return K.clamp(Math.floor(v / a.size + 1e-9), 0, a.steps - 1); }
  function fc() { return 1 / (2 * Math.PI * cfg.filt.R * 1e3 * cfg.filt.C * 1e-6); }
  function passOf(f) { return 1 / Math.sqrt(1 + Math.pow(f / fc(), 2)); }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function pts(l) { return l.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  function askTag(g, x, y, w, text, h) {
    h = h || 32;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function display(g, x, y, text, opt) {   // a reading in a small display centred on (x, y)
    opt = opt || {};
    var w = opt.w || 96;
    if (opt.ask) { askTag(g, x, y, w, '?', 32); return; }
    add(g, 'rect', { class: 'disp' + (opt.warn ? ' warn' : ''), x: r1(x - w / 2), y: r1(y - 16), width: w, height: 32, rx: 6 });
    add(g, 'text', { class: opt.warn ? 'rdw' : 'rd', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function resV(g, x, y0, y1) { add(g, 'rect', { class: 'res', x: x - 11, y: y0, width: 22, height: y1 - y0 }); }
  function resH(g, x0, x1, y) { add(g, 'rect', { class: 'res', x: x0, y: y - 11, width: x1 - x0, height: 22 }); }
  function cellV(g, lab, x, y, text, side) {   // a cell across a vertical wire: long + plate up, short − plate down
    add(g, 'line', { class: 'plate', x1: x - 18, y1: y - 6, x2: x + 18, y2: y - 6, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: x - 9, y1: y + 6, x2: x + 9, y2: y + 6, 'stroke-width': 6 });
    add(lab, 'text', { class: 'tb', x: side < 0 ? x - 24 : x + 24, y: y + 6, 'text-anchor': side < 0 ? 'end' : 'start' }, text);
  }
  function meter(g, lab, x, y, letter) {
    add(g, 'circle', { class: 'meter', cx: x, cy: y, r: 18 });
    add(lab, 'text', { class: 'let', x: x, y: y + 7, 'text-anchor': 'middle' }, letter);
  }
  function node(g, x, y) { add(g, 'circle', { class: 'node', cx: x, cy: y, r: 4 }); }
  function ground(g, x, y) {
    add(g, 'line', { class: 'wire', x1: x - 13, y1: y, x2: x + 13, y2: y });
    add(g, 'line', { class: 'wire', x1: x - 8, y1: y + 6, x2: x + 8, y2: y + 6 });
    add(g, 'line', { class: 'wire', x1: x - 3, y1: y + 12, x2: x + 3, y2: y + 12 });
  }

  // ---- the bridge ----
  function drawBridge(g, lab, p, ask) {
    var s = S(), amp = !!s.amp, R = +p.Rrtd, b = bridge(R);
    var T = 70, B = amp ? 364 : 330, XL = 190, XR = 410, MY = 200;
    // Rails and the supply.
    add(g, 'path', { class: 'wire', d: 'M56 ' + (MY - 6) + 'V' + T + 'H' + XR + 'V100M' + XR + ' 160V240M' + XR + ' 300V' + B + 'H56V' + (MY + 6) });
    add(g, 'path', { class: 'wire', d: 'M' + XL + ' ' + T + 'V100M' + XL + ' 160V240M' + XL + ' 300V' + B });
    cellV(g, lab, 56, MY, num(cfg.Vb) + ' V', 1);
    resV(g, XL, 100, 160); resV(g, XR, 100, 160); resV(g, XL, 240, 300); resV(g, XR, 240, 300);
    // The RTD: the slanted line of a resistance that changes with something, and θ for temperature.
    add(g, 'path', { class: 'var', d: 'M' + (XL - 24) + ' 312H' + (XL - 16) + 'L' + (XL + 18) + ' 228' });
    add(lab, 'text', { class: 'th', x: XL + 26, y: 232 }, 'θ');
    add(lab, 'text', { class: 't', x: XL - 20, y: 136, 'text-anchor': 'end' }, num(cfg.arm) + ' Ω');
    add(lab, 'text', { class: 'tb', x: XL - 30, y: 262, 'text-anchor': 'end' }, 'RTD');
    add(lab, 'text', { class: 't', x: XL - 30, y: 284, 'text-anchor': 'end' }, R.toFixed(1) + ' Ω');
    add(lab, 'text', { class: 't', x: XR + 20, y: 136 }, num(cfg.arm) + ' Ω');
    add(lab, 'text', { class: 't', x: XR + 20, y: 276 }, num(cfg.arm) + ' Ω');
    node(g, XL, MY); node(g, XR, MY);
    add(g, 'path', { class: 'wire', d: 'M' + XL + ' 160V240M' + XR + ' 160V240' });
    // The middles' voltages, over the wires that join them.
    var hideMid = ask === 'Vmid';
    display(lab, 250, 160, fx(b.A, 3) + ' V', { ask: hideMid, w: 92 });
    display(lab, 350, 160, fx(b.B, 3) + ' V', { w: 92 });
    add(lab, 'text', { class: 'ta', x: 250, y: 132, 'text-anchor': 'middle' }, 'RTD side');
    add(lab, 'text', { class: 'ta', x: 350, y: 132, 'text-anchor': 'middle' }, 'fixed side');
    if (!amp) {
      add(g, 'path', { class: 'wire', d: 'M' + XL + ' ' + MY + 'H282M318 ' + MY + 'H' + XR });
      meter(g, lab, 300, MY, 'V');
      display(lab, 300, 250, fx(b.out * 1000, 1) + ' mV', { ask: ask === 'Vout', w: 104 });
      add(lab, 'text', { class: 'ta', x: 300, y: 290, 'text-anchor': 'middle' }, 'bridge output');
    } else {
      // A differential amplifier pointing down: the RTD side into its plus input, the fixed side into its minus.
      add(g, 'path', { class: 'wire', d: 'M' + XL + ' ' + MY + 'H276V218M' + XR + ' ' + MY + 'H324V218' });
      add(g, 'path', { class: 'oa', d: 'M248 218H352L300 276Z' });
      add(lab, 'text', { class: 'pm', x: 285, y: 240, 'text-anchor': 'middle' }, '+');
      add(lab, 'text', { class: 'pm', x: 315, y: 240, 'text-anchor': 'middle' }, '−');
      add(lab, 'text', { class: 'tb', x: 300, y: 214 - 8, 'text-anchor': 'middle' }, '×' + num(cfg.amp));
      add(g, 'line', { class: 'wire', x1: 300, y1: 276, x2: 300, y2: 290 });
      display(lab, 300, 306, fx(b.amp, 2) + ' V', { ask: ask === 'Vamp', w: 96 });
      add(lab, 'text', { class: 'ta', x: 300, y: 344, 'text-anchor': 'middle' }, 'amplifier output');
    }
    return 'A Wheatstone bridge on ' + num(cfg.Vb) + ' V: three ' + num(cfg.arm) + ' Ω arms and an RTD at ' + R.toFixed(1) + ' Ω. The RTD side\'s middle ' +
      (hideMid ? 'is the question' : 'reads ' + fx(b.A, 3) + ' V') + ', the fixed side\'s 5 V. ' +
      (amp ? 'A differential amplifier of gain ' + num(cfg.amp) + (ask === 'Vamp' ? ' (its output is the question).' : ' gives ' + fx(b.amp, 2) + ' V.') :
        'The meter between them ' + (ask === 'Vout' ? 'is the question.' : 'reads ' + fx(b.out * 1000, 1) + ' mV.'));
  }

  // ---- the 4–20 mA loop ----
  function drawLoop(g, lab, p, ask) {
    var s = S(), T = +p.T, Rc = +p.Rc, br = !!p.broken, L = loopOf(T, Rc, br);
    var YT = 116, YB = 186, TX0 = 24, TX1 = 136, CX0 = 416, CX1 = 540, PX = (TX0 + TX1) / 2, MX = 290;
    var hideI = ask === 'I';
    // The transmitter: a box on the process, its probe in the pipe.
    add(g, 'rect', { class: 'box', x: TX0, y: YT - 22, width: TX1 - TX0, height: YB - YT + 44, rx: 6 });
    add(lab, 'text', { class: 'tb', x: (TX0 + TX1) / 2, y: (YT + YB) / 2 - 4, 'text-anchor': 'middle' }, 'transmitter');
    add(lab, 'text', { class: 'tm', x: (TX0 + TX1) / 2, y: (YT + YB) / 2 + 18, 'text-anchor': 'middle' }, num(cfg.range[0]) + '–' + num(cfg.range[1]) + ' °C');
    add(g, 'line', { class: 'wire', x1: PX, y1: YB + 22, x2: PX, y2: YB + 44 });
    add(g, 'circle', { class: 'bulb', cx: PX, cy: YB + 50, r: 6 });
    if (ask === 'T') askTag(lab, PX, YB + 84, 64, '?');
    else add(lab, 'text', { class: 'tb', x: PX, y: YB + 88, 'text-anchor': 'middle' }, num(T) + ' °C');
    // The loop's wires: top from the transmitter's + to the controller, bottom back through the supply.
    var gap = br ? [196, 228] : null;
    add(g, 'path', { class: 'wire', d: 'M' + TX1 + ' ' + YT + 'H152M200 ' + YT + 'H' + (MX - 18) + 'M' + (MX + 18) + ' ' + YT + 'H' + CX0 });
    add(g, 'path', { class: 'wire', d: 'M' + TX1 + ' ' + YB + (gap ? 'H' + gap[0] + 'M' + gap[1] + ' ' + YB : '') + 'H312M324 ' + YB + 'H' + CX0 });
    if (gap) {
      add(g, 'circle', { class: 'brk', cx: gap[0], cy: YB, r: 3.5 }); add(g, 'circle', { class: 'brk', cx: gap[1], cy: YB, r: 3.5 });
      add(lab, 'text', { class: 'tw', x: (gap[0] + gap[1]) / 2, y: YB + 26, 'text-anchor': 'middle' }, 'broken');
    }
    // The cable's resistance (both wires together), drawn once on the top wire.
    resH(g, 152, 200, YT);
    add(lab, 'text', { class: 't', x: 176, y: YT - 26, 'text-anchor': 'middle' }, 'cable ' + num(Rc) + ' Ω');
    if (Rc > 0 && !br) {
      if (ask === 'drop' || hideI) { if (ask === 'drop') askTag(lab, 176, YT + 34, 60, '?', 28); }
      else add(lab, 'text', { class: 'ta', x: 176, y: YT + 40, 'text-anchor': 'middle' }, 'drop ' + fx(L.drop, 2) + ' V');
    }
    // The ammeter in the loop.
    meter(g, lab, MX, YT, 'A');
    display(lab, MX, YT - 42, fx(L.I, 1) + ' mA', { ask: hideI, warn: br, w: 96 });
    // The supply in the bottom wire: plates across the wire, the long + plate on the right.
    add(g, 'line', { class: 'plate', x1: 324, y1: YB - 18, x2: 324, y2: YB + 18, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: 312, y1: YB - 9, x2: 312, y2: YB + 9, 'stroke-width': 6 });
    add(lab, 'text', { class: 'tb', x: 318, y: YB + 40, 'text-anchor': 'middle' }, num(cfg.supply) + ' V');
    // The controller: the loop current through its resistor, read as a voltage.
    add(g, 'rect', { class: 'box', x: CX0, y: YT - 30, width: CX1 - CX0, height: YB - YT + 60, rx: 6 });
    add(lab, 'text', { class: 'tm', x: (CX0 + CX1) / 2, y: YB + 52, 'text-anchor': 'middle' }, 'controller');
    add(g, 'path', { class: 'wire', d: 'M' + CX0 + ' ' + YT + 'H446V130M446 172V' + YB + 'H' + CX0 });
    resV(g, 446, 130, 172);
    add(lab, 'text', { class: 't', x: 466, y: YT - 8 }, num(cfg.Rs) + ' Ω');
    display(lab, 498, (YT + YB) / 2 + 6, fx(L.V, 2) + ' V', { ask: ask === 'V' || hideI, w: 70 });
    // The live zero powering the transmitter.
    var pw = s.power != null ? !!s.power : (!br && T <= cfg.range[0]);
    if (pw) add(lab, 'text', { class: 'tn', x: 108, y: YB + 70 }, num(L.I) + ' mA powers the transmitter too');
    // The graph: current against temperature.
    if (s.graph !== false) drawLine(g, lab, T, L, br, ask);
    return 'A 4–20 mA loop: a temperature transmitter at ' + (ask === 'T' ? 'a temperature that is the question' : num(T) + ' °C') + ', ' + num(Rc) + ' Ω of cable, a ' + num(cfg.supply) + ' V supply and the controller\'s ' + num(cfg.Rs) + ' Ω resistor. ' +
      (br ? 'One wire is broken, so no current flows.' : 'The meter ' + (hideI ? 'is the question.' : 'reads ' + fx(L.I, 1) + ' mA.'));
  }
  function drawLine(g, lab, T, L, br, ask) {
    // Temperature up the side, loop current along the bottom (0 to 20 mA): rise over run is 100 °C over 16 mA.
    var X0 = 104, X1 = 520, Y0 = 300, Y1 = 452, lo = cfg.range[0], hi = cfg.range[1];
    var sx = function (i) { return X0 + i / 20 * (X1 - X0); }, sy = function (t) { return Y1 - (t - lo) / (hi - lo) * (Y1 - Y0); };
    add(g, 'rect', { class: 'gbox', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });
    [4, 12, 20].forEach(function (i) {
      add(g, 'line', { class: 'grid', x1: r1(sx(i)), y1: Y0, x2: r1(sx(i)), y2: Y1 });
      add(lab, 'text', { class: 'tm', x: r1(sx(i)), y: Y1 + 22, 'text-anchor': i === 20 ? 'end' : 'middle' }, i + ' mA');
    });
    add(lab, 'text', { class: 'tm', x: X0, y: Y1 + 22, 'text-anchor': 'middle' }, '0');
    [lo, (lo + hi) / 2, hi].forEach(function (t) { add(lab, 'text', { class: 'tm', x: X0 - 14, y: r1(sy(t) + 5), 'text-anchor': 'end' }, num(t) + ' °C'); });
    add(g, 'line', { class: 'curve', x1: r1(sx(4)), y1: Y1, x2: X1, y2: Y0 });
    if (ask === 'I' || ask === 'T') return;
    var x = r1(sx(L.I)), y = r1(sy(T));
    if (Y1 - y > 3) add(g, 'line', { class: 'guide', x1: x, y1: y, x2: x, y2: Y1 });
    if (x - X0 > 3) add(g, 'line', { class: 'guide', x1: X0, y1: y, x2: x, y2: y });
    add(g, 'circle', { class: br ? 'dotw' : 'dot', cx: x, cy: y, r: 6.5 });
    if (br) add(lab, 'text', { class: 'tw', x: X0 + 14, y: K.clamp(y - 12, Y0 + 18, Y1 - 8) }, '0 mA: no real reading here');
  }

  // ---- the filter ----
  function drawFilter(g, lab, p) {
    var on = !!p.filter, Y = 96, f = cfg.hum, A = 0.5, V0 = 3;
    // The filter: in from the controller's resistor, R along the wire, C down to 0 V, out to the converter.
    add(g, 'circle', { class: 'term', cx: 56, cy: Y, r: 4.5 });
    add(lab, 'text', { class: 'tm', x: 48, y: Y - 16 }, 'from the 250 Ω');
    add(g, 'path', { class: 'wire', d: 'M60 ' + Y + 'H190M250 ' + Y + 'H490M300 ' + Y + 'V120M300 132V152' });
    resH(g, 190, 250, Y);
    add(g, 'line', { class: 'plate', x1: 282, y1: 120, x2: 318, y2: 120, 'stroke-width': 3 });
    add(g, 'line', { class: 'plate', x1: 282, y1: 132, x2: 318, y2: 132, 'stroke-width': 3 });
    ground(g, 300, 152);
    node(g, 300, Y);
    add(g, 'circle', { class: 'term', cx: 494, cy: Y, r: 4.5 });
    add(lab, 'text', { class: 'tm', x: 502, y: Y - 16, 'text-anchor': 'end' }, 'to the ADC');
    add(lab, 'text', { class: 't', x: 220, y: Y + 34, 'text-anchor': 'middle' }, num(cfg.filt.R) + ' kΩ');
    add(lab, 'text', { class: 't', x: 328, y: 133 }, num(cfg.filt.C) + ' µF');
    // The traces: 100 ms of the controller's voltage.
    var X0 = 90, X1 = 520, Y0 = 210, Y1 = 380, ms = 100;
    var sx = function (t) { return X0 + t / ms * (X1 - X0); }, sy = function (v) { return Y1 - (v - 2) / 2 * (Y1 - Y0); };
    add(g, 'rect', { class: 'gbox', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });
    [2, 3, 4].forEach(function (v) { add(lab, 'text', { class: 'tm', x: X0 - 8, y: r1(sy(v) + 5), 'text-anchor': 'end' }, v + ' V'); });
    add(lab, 'text', { class: 'tm', x: X0, y: Y1 + 22, 'text-anchor': 'middle' }, '0');
    add(lab, 'text', { class: 'tm', x: X1, y: Y1 + 22, 'text-anchor': 'middle' }, ms + ' ms');
    add(lab, 'text', { class: 'tm', x: (X0 + X1) / 2, y: Y1 + 22, 'text-anchor': 'middle' }, 'time');
    var raw = [], out = [], k = passOf(f), ph = -Math.atan(f / fc());
    for (var i = 0; i <= 500; i++) {
      var t = ms * i / 500, w = 2 * Math.PI * f * t / 1000;
      raw.push([sx(t), sy(V0 + A * Math.sin(w))]);
      out.push([sx(t), sy(V0 + A * k * Math.sin(w + ph))]);
    }
    add(g, 'polyline', { class: 'raw', points: pts(raw) });
    if (on) add(g, 'polyline', { class: 'smooth', points: pts(out) });
    var ky = Y0 - 16;
    add(g, 'line', { class: 'raw', x1: X0, y1: ky - 5, x2: X0 + 26, y2: ky - 5 });
    add(lab, 'text', { class: 'tm', x: X0 + 32, y: ky }, 'before the filter: ' + num(f) + ' Hz hum');
    if (on) {
      add(g, 'line', { class: 'smooth', x1: 380, y1: ky - 5, x2: 406, y2: ky - 5 });
      add(lab, 'text', { class: 'tn', x: 412, y: ky }, 'after');
    }
    return 'A low-pass filter of ' + num(cfg.filt.R) + ' kΩ and ' + num(cfg.filt.C) + ' µF. Below, the controller\'s 3 V with ' + num(f) + ' Hz hum on it' + (on ? ', and after the filter, almost smooth.' : '.');
  }

  // ---- the converter ----
  function drawAdc(g, lab, p, ask) {
    var s = S(), n = bitsOver != null ? bitsOver : Math.round(+p.bits), a = adcOf(n), hideSteps = ask === 'steps' || ask === 'size';
    var X0 = 96, X1 = 520, Y0 = 96, Y1 = 352;
    var sx = function (v) { return X0 + v / cfg.span * (X1 - X0); }, sy = function (c) { return Y1 - c / (a.steps - 1) * (Y1 - Y0); };
    // What the bits give, over the graph.
    var head = add(lab, 'text', { class: 'big', x: (X0 + X1) / 2, y: 52, 'text-anchor': 'middle' });
    add(head, 'tspan', {}, n + ' bits: ');
    add(head, 'tspan', { class: hideSteps ? 'qq' : '' }, hideSteps ? '?' : thou(a.steps));
    add(head, 'tspan', {}, ' steps of ');
    add(head, 'tspan', { class: ask === 'size' ? 'qq' : '' }, ask === 'size' ? '?' : stepText(a.size));
    add(g, 'rect', { class: 'gbox', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });
    add(lab, 'text', { class: 'tm', x: X0 - 8, y: Y1 + 5, 'text-anchor': 'end' }, '0');
    add(lab, 'text', { class: 'tm', x: X0 - 8, y: Y0 + 5, 'text-anchor': 'end' }, hideSteps ? '' : thou(a.steps - 1));
    add(lab, 'text', { class: 'ta', x: X0 - 8, y: Y0 - 14, 'text-anchor': 'end' }, 'count');
    [0, cfg.span / 2, cfg.span].forEach(function (v) { add(lab, 'text', { class: 'tm', x: r1(sx(v)), y: Y1 + 22, 'text-anchor': 'middle' }, num(v) + ' V'); });
    add(lab, 'text', { class: 'ta', x: (X0 + X1) / 2, y: Y1 + 46, 'text-anchor': 'middle' }, 'voltage in');
    // The staircase: each count holds for one step of voltage. Past about 300 steps it is drawn as the line it looks like.
    var line = [];
    if (a.steps <= 256) {
      for (var c = 0; c < a.steps; c++) { line.push([sx(c * a.size), sy(c)]); line.push([sx((c + 1) * a.size), sy(c)]); }
    } else line = [[sx(0), sy(0)], [sx(cfg.span), sy(a.steps - 1)]];
    add(g, 'polyline', { class: 'stair', points: pts(line) });
    if (s.level != null) {
      var v = +s.level, cnt = countOf(v, n), x = r1(sx(v)), y = r1(sy(cnt));
      add(g, 'line', { class: 'guide', x1: x, y1: Y1, x2: x, y2: y });
      add(g, 'circle', { class: 'dot', cx: x, cy: y, r: 6 });
      add(lab, 'text', { class: 'tn', x: X0 + 12, y: Y0 + 24 }, fx(v, 2) + ' V gives a count of ' + (ask === 'count' ? '?' : thou(cnt)));
    }
    return 'An ADC of ' + n + ' bits over 0 to ' + num(cfg.span) + ' V: ' + (hideSteps ? 'its number of steps is the question' : thou(a.steps) + ' steps') + ', each ' + (ask === 'size' ? 'of a size that is the question.' : stepText(a.size) + '.');
  }

  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), ask = askOf(), view = s.view || 'bridge';
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {}), g = add(root, 'g', {}), lab = add(root, 'g', {});
    var words = view === 'loop' ? drawLoop(g, lab, p, ask) : view === 'filter' ? drawFilter(g, lab, p) : view === 'adc' ? drawAdc(g, lab, p, ask) : drawBridge(g, lab, p, ask);
    svg.setAttribute('aria-label', words);
    fitView(root, view);
  }
  function fitView(root, view) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(b.y - 10), y1 = Math.ceil(b.y + b.height + 10), key = view + '|' + card.index();
    if (crop && cropKey === key) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1]; cropKey = key;
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), view = s.view || 'bridge';
    var want = s.controls || [view === 'loop' ? 'T' : view === 'adc' ? 'bits' : view === 'filter' ? 'filter' : 'Rrtd'];
    vis(C.Rrtd, want.indexOf('Rrtd') >= 0 && view === 'bridge' && ['Vout', 'Vmid', 'Vamp'].indexOf(ask) < 0);
    vis(C.T, want.indexOf('T') >= 0 && view === 'loop' && ask !== 'T' && ask !== 'I' && ask !== 'V');
    vis(C.Rc, want.indexOf('Rc') >= 0 && view === 'loop' && ask !== 'drop');
    vis(C.broken, want.indexOf('broken') >= 0 && view === 'loop');
    vis(C.bits, want.indexOf('bits') >= 0 && view === 'adc' && ask !== 'steps' && ask !== 'size' && ask !== 'count');
    vis(C.filter, want.indexOf('filter') >= 0 && view === 'filter');
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      Rrtd: deep({ min: 100, max: 102, step: 0.1, value: 100 }, lesson.Rrtd),
      T: deep({ min: 0, max: 100, step: 5, value: 50 }, lesson.T),
      Rc: deep({ min: 0, max: 200, step: 20, value: 0 }, lesson.Rc),
      bits: deep({ min: 2, max: 12, step: 1, value: 12 }, lesson.bits),
      Vb: lesson.Vb || 10, arm: lesson.arm || 100, amp: lesson.amp || 100,
      range: lesson.range || [0, 100], Rs: lesson.Rs || 250, supply: lesson.supply || 24,
      span: lesson.span || 5, hum: lesson.hum || 50, filt: deep({ R: 10, C: 10 }, lesson.filt),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A sensor and its signal' });
    card.fig.appendChild(svg);
    var unitT = function (v) { return num(v) + ' °C'; };
    C.Rrtd = K.control({ id: 'Rrtd', label: 'RTD resistance', min: cfg.Rrtd.min, max: cfg.Rrtd.max, step: cfg.Rrtd.step, value: cfg.Rrtd.value, unit: 'Ω', snap: [101], into: card.controls });
    C.T = K.control({ id: 'T', label: 'Process temperature', min: cfg.T.min, max: cfg.T.max, step: cfg.T.step, value: cfg.T.value, fmt: unitT, into: card.controls });
    C.Rc = K.control({ id: 'Rc', label: 'Cable resistance', min: cfg.Rc.min, max: cfg.Rc.max, step: cfg.Rc.step, value: cfg.Rc.value, unit: 'Ω', into: card.controls });
    C.broken = K.toggle({ id: 'broken', label: 'Break a wire', value: false, into: card.controls });
    C.bits = K.control({ id: 'bits', label: 'ADC bits', min: cfg.bits.min, max: cfg.bits.max, step: cfg.bits.step, value: cfg.bits.value, unit: 'bits', into: card.controls });
    C.filter = K.toggle({ id: 'filter', label: 'Filter in', value: true, into: card.controls });
    K.model(function (p) {
      var b = bridge(+p.Rrtd), L = loopOf(+p.T, +p.Rc, !!p.broken);
      return { bridgeMv: b.out * 1000, loopMa: L.I };
    });
    K.update(function (p) { last = { p: p }; arrange(); draw(); });

    // Known answers, worked by hand.
    K.check('Balanced at 100 Ω, both middles sit at 5 V and the bridge gives 0 mV; at 101 Ω the RTD side is 10 × 101 ÷ 201 = 5.025 V, about 25 mV; at 102 Ω about 50 mV', function () {
      var a = bridge(100), b = bridge(101), c = bridge(102);
      return K.near(a.A, 5, 1e-12) && Math.abs(a.out) < 1e-12 && K.near(b.A, 1010 / 201, 1e-12) && K.near(b.out * 1000, 24.876, 0.001) && K.near(c.out * 1000, 49.505, 0.001);
    });
    K.check('A differential amplifier of gain 100 turns about 25 mV into about 2.5 V', function () { return K.near(bridge(101).amp, 2.4876, 0.0001); });
    K.check('On a 0 to 100 °C range: 0 °C gives 4 mA, 50 °C gives 12 mA and 100 °C gives 20 mA; through 250 Ω that is 1 V, 3 V and 5 V', function () {
      return K.near(loopOf(0, 0).I, 4, 1e-12) && K.near(loopOf(50, 0).I, 12, 1e-12) && K.near(loopOf(100, 0).I, 20, 1e-12) && K.near(loopOf(0, 0).V, 1, 1e-12) && K.near(loopOf(50, 0).V, 3, 1e-12) && K.near(loopOf(100, 0).V, 5, 1e-12);
    });
    K.check('200 Ω of cable leaves 12 mA at 12 mA (it drops 12 mA × 200 Ω = 2.4 V), and 20 mA through 250 Ω and 200 Ω needs only 9 V of the 24 V; a broken wire reads 0 mA', function () {
      var a = loopOf(50, 200), b = loopOf(100, 200);
      return K.near(a.I, 12, 1e-12) && K.near(a.drop, 2.4, 1e-12) && K.near(b.need, 9, 1e-12) && b.need < cfg.supply && loopOf(50, 0, true).I === 0;
    });
    K.check('2 bits give 4 steps of 1.25 V; 12 bits give 4,096 steps of 5 ÷ 4,096 ≈ 1.22 mV', function () {
      return adcOf(2).steps === 4 && K.near(adcOf(2).size, 1.25, 1e-12) && adcOf(12).steps === 4096 && K.near(adcOf(12).size * 1000, 1.2207, 0.0001);
    });
    K.check('10 kΩ and 10 µF cut off at 1 ÷ (2π × 0.1 s) ≈ 1.6 Hz, so 50 Hz hum comes through at about 3% of its size', function () {
      return K.near(fc(), 1.5915, 0.0001) && passOf(50) < 0.035 && passOf(50) > 0.03;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.Rrtd) return;
    if (state.Rrtd != null) C.Rrtd.set(state.Rrtd, true);
    if (state.T != null) C.T.set(state.T, true);
    if (state.Rc != null) C.Rc.set(state.Rc, true);
    bitsOver = state.bits != null && +state.bits > cfg.bits.max ? Math.round(+state.bits) : null;
    if (state.bits != null) C.bits.set(Math.min(+state.bits, cfg.bits.max), true);
    C.broken.set(!!state.broken, true);
    C.filter.set(state.filter !== false, true);
    crop = null;
  }

  return { mount: mount, show: show };
})();
