/* ===== The device bench: Module 11's canvas for lessons i1, i2 and i3 (Electronics and power electronics) =====
   One semiconductor in a simple series loop, three views.
   The diode: a DC supply, a series resistor and a diode, Zener or LED that can face the forward or the reverse way,
   beside its V–I curve drawn as a sketch (a knee from about 0.5 V, nearly upright by 0.7 V; reverse blocked;
   a Zener's breakdown at 6.2 V; an ordinary diode's breakdown off the graph), with a dot where it works now.
   The switch: a 24 V supply, a 12 Ω heater and a transistor whose drive runs from fully off through part-way to
   fully on; three bars beside it (its volts, its current, its heat) and a graph of its heat P = V × I against the
   drive: an arch that peaks half-way on, where it has half the supply across it.
   The thyristor: a supply (24 V DC or 230 V 50 Hz AC), a lamp and a thyristor, TRIAC or IGBT, over a two-trace scope
   (gate signal; lamp current, with the supply's wave faint behind it and the holding current dashed). A thyristor
   latches on when fired and drops out just before the current's zero; a TRIAC does the same in both halves; an IGBT
   conducts only while its gate is on. A playhead sweeps the scope: the lamp glows and the path lights while
   current flows at its moment; an optional inset shows the two transistors inside a thyristor keeping each other on.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is made,
   so the ranges are set once per lesson here. Sliders take {min, max, step, value}:
     V       the diode view's supply in V (default 0 to 24 V in 0.2 V steps, opening on 12 V)
     drive   the switch view's drive in % of the heater's full current (default 0 to 100 in 5 steps, opening on 0)
     fire    the firing point in ms into each half-cycle (AC), or the gate signal's start (DC)
             (default 0.5 to 9.5 ms in 0.5 ms steps, opening on 5 ms)
     stop    the gate signal's end in ms (DC; an IGBT turns off here) (default 10 to 38 ms in 1 ms steps, opening on 20)
   and plain numbers:
     R       the series resistor in Ω (default 290: the worked example's)
     Vz      the Zener's breakdown voltage in V (default 6.2)
     parts   the diode view's part choice (default ['diode', 'zener']; add 'led', a red LED dropping about 2 V)
     Imax    the V–I graph's top current in A (default 0.1)
     Vs, Rh  the switch view's supply in V and heater in Ω (default 24 and 12)
     Vsat    a bipolar transistor's fully-on drop in V (default 0.2); Ron a MOSFET's on-resistance in Ω (default 0.1)
     Vac, f  the AC supply's RMS volts and frequency (default 230 V, 50 Hz); Vdc the DC supply (default 24 V)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'diode' (default) | 'switch' | 'thyristor'
     controls   what Dan may use (two sliders at most; each shown control takes about 70 px of the card's height):
                any of 'V', 'dir' (Forward / Reverse), 'part' (Diode / Zener / LED), 'drive', 'dev' (Thyristor / TRIAC /
                IGBT), 'supply' (DC / AC 50 Hz), 'fire', 'stop'. Defaults: diode ['V', 'dir']; switch ['drive'];
                thyristor ['fire'] on AC, ['stop'] on DC. A slider the open question asks about is hidden until answered.
                The first step must show at least one control (the self-test needs one in view when the page opens).
     readouts   the card's readouts on this step (they show "?" while a question is open):
                diode view 'Vd' (diode volts), 'VR' (resistor volts), 'Id' (current, mA) (default all three);
                switch view 'VT' (volts across the transistor), 'It' (current), 'Pt' (its heat), 'VH' (heater volts),
                'PH' (heater power) (default 'VT', 'It', 'Pt'); thyristor view 'T' (one cycle takes, ms), 'on' (current
                flows each cycle, ms, AC: the ideal 10 − fire per conducting half) (default none)
     V, dir, part, drive, dev, supply, fire, stop   set on entering the step (left out: kept as they were).
                dir 'forward' | 'reverse'; part 'diode' | 'zener' | 'led'; dev 'thyristor' | 'triac' | 'igbt';
                supply 'dc' | 'ac'
     triangle   diode or switch view: a three-letter triangle on the right in place of the graph: 'VIR' (diode view,
                the series resistor: R = V ÷ I) or 'PVI' (switch view: the heat P = V × I); cover: the letter he wants
     fet        switch view: true draws a MOSFET (gate, drain, source; fully on it acts as Ron, so P = I² × R) in place
                of the bipolar transistor (base, collector, emitter; fully on it drops Vsat)
     leads      switch view: true names the three leads beside the transistor (the bars are then left out)
     arch       switch view: false leaves out the heat graph (for the steps before any words name the heat); the
                circuit and its bars then sit in the middle of the picture. Default true.
     limit      switch view: an example heat in W the transistor can shed, named as an example by the lesson: the graph
                shades the danger zone above it in red, and the heat bar is outlined red when over it. Default none.
     inside     thyristor view: true adds the inset of two transistors keeping each other on (lit while it is latched)
     cut        thyristor view, DC: the time in ms the supply is switched off (the only way to stop a latched thyristor)
     at         thyristor view: where the playhead rests in ms while a question is open or motion is off
                (default 2 ms after the first firing)
     ask        what the open question asks, shown as "?" (all readouts show "?" too):
                diode view 'Vd' | 'VR' | 'Id' | 'R' (the resistor's value) | 'point' (the graph's dot): the graph hides its
                operating point; switch view 'VT' | 'It' | 'Pt' | 'VH' | 'PH' | 'peak': the bars empty, the graph hides
                its dot ('Pt' and 'peak' hide the arch too); thyristor view 'on' | 'current' | 'latch' | 'off': the
                current trace, the lamp's glow and the inset's lights hide; 'T': the time axis loses its numbers.
   Seeing the current: every lit wire and lit symbol (the diode, the transistor, the thyristor, TRIAC or IGBT, and
   the inset's two transistors) gets a wide pale halo drawn behind it in --k-fill1 (#D6E0EB light, #2E4763 dark),
   under a heavier --k-accent2 line. --k-accent2 is the ink colour in the app, so the halo is what shows the current.
   Changes after review (12 Dec 2026): the halo above; the switch view's glow on the transistor shows only when its
   heat is over 5% of the 12 W peak (fully on, 0.4 W, shows none, as the words say it stays cool), its opacity
   0.2 + 0.8 × share; the `arch` key, so the heat arch is not on screen before the words name it.
   Fitting a laptop (about 650 px for the whole card): the picture is cropped to what it draws (diode and switch
   views 560 × 272, the thyristor view 560 × 372). Two readouts share a row and a third starts a second row (about 75 px
   more), so with two controls show at most two readouts (diode or switch view) or one (thyristor view).
*/
const CANVAS = (function () {
  var PLAY = 10;          // seconds the playhead takes to cross the scope's 40 ms (drawing pace only)
  var TW = 40;            // the scope's time window in ms: two cycles at 50 Hz
  var PW = 1;             // an AC gate pulse lasts 1 ms (a drawing choice)
  var IH = 0.08;          // the holding current, as a share of the lamp's peak current (an example level, drawn near zero)
  var I0 = 0.002;         // the sketch curve's knee: its current rises tenfold over each 0.02 V near 0.7 V (A)
  var KNEE = { diode: [0.5, 0.7], zener: [0.5, 0.7], led: [1.6, 2.0] };   // [knee starts, nearly upright] in V

  var cfg, card, svg, art, anim, last = null, HG = null;   // HG: the halo layer behind the drawing
  var C = {}, RO = {};
  var tcur = 2;           // the playhead, ms

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'switch' || s.view === 'thyristor' ? s.view : 'diode'; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function add(parent, tag, attrs, text) {
    var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n);
    var cls = attrs && attrs['class'] ? ' ' + attrs['class'] + ' ' : '';
    if (HG && / on /.test(cls) && / (wire|sym|symf) /.test(cls)) {   // a lit part: its pale halo behind everything
      var h = {}; Object.keys(attrs).forEach(function (k) { if (k !== 'stroke-width') h[k] = attrs[k]; });
      h['class'] = / symf /.test(cls) ? 'lithalo lithf' : 'lithalo';
      HG.appendChild(K.svg(tag, h));
    }
    return n;
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function polyline(pts) { return pts.map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }
  function v1(v) { return K.fmt(Math.abs(v), { decimals: Math.abs(v) < 1 ? 2 : 1 }) + ' V'; }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  var PILL = { trule: 19 };
  function pill(g, x, y, text, cls, anchor) {
    var size = PILL[cls] || 16, w = String(text).length * size * 0.56 + 10, h = size + 10;
    var x0 = anchor === 'start' ? x - 5 : anchor === 'end' ? x - w + 5 : x - w / 2;
    add(g, 'rect', { class: 'pill', x: r1(x0), y: r1(y - h / 2 - size * 0.32), width: r1(w), height: h, rx: 6 });
    return add(g, 'text', { class: cls || 't', x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' }, text);
  }
  function askTag(g, x, y, w, text, h) {
    h = h || 36;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function head(g, x, y, ang, size, cls) {   // an arrowhead pointing along ang (radians), its tip at (x, y)
    var c = Math.cos(ang), sn = Math.sin(ang), L = size * 1.5, Wd = size * 0.8;
    add(g, 'path', { class: cls || 'arr', d: 'M' + r1(x) + ' ' + r1(y) + 'L' + r1(x - L * c - Wd * sn) + ' ' + r1(y - L * sn + Wd * c) + 'L' + r1(x - L * c + Wd * sn) + ' ' + r1(y - L * sn - Wd * c) + 'Z' });
  }
  // The three-letter triangle (CLAUDE.md: three single values only, so P = V × I and V = I × R have one).
  function drawTriangle(g, s, cx, ty) {
    var L3 = Array.from(String(s.triangle)).filter(function (ch) { return /\S/.test(ch); });
    if (L3.length !== 3) return;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = s.cover && L3.indexOf(s.cover) >= 0 ? s.cover : '';
    var w = 146, h = 126, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 14]; spots[lf] = [cx - w * 0.2, bot - 18]; spots[rt] = [cx + w * 0.2, bot - 18];
    [top, lf, rt].forEach(function (k) {
      var q = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(q[0] - 17), y: r1(q[1] - 24), width: 34, height: 32, rx: 6 });
      else add(g, 'text', { class: 'tlet', x: r1(q[0]), y: r1(q[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    add(g, 'text', { class: 'ta', x: cx, y: ty - 18, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 36, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 60, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }

  // ================= the model =================
  // The diode's forward volts at a current I (A): the sketch curve, flat to the knee, nearly upright past it.
  function fwdV(I, part) { var k = KNEE[part] || KNEE.diode; return k[0] + (k[1] - k[0]) * (1 - Math.exp(-I / I0)); }
  function solveDiode(p) {
    var V = Math.max(0, +p.V), R = cfg.R, part = p.part, rev = p.dir === 'reverse', I = 0, Vd = V;
    if (!rev || part === 'led') {
      if (!rev && V > (KNEE[part] || KNEE.diode)[0]) {   // V = fwdV(I) + I × R, found by halving
        var lo = 0, hi = V / R;
        for (var k = 0; k < 60; k++) { var mid = (lo + hi) / 2; if (fwdV(mid, part) + mid * R > V) hi = mid; else lo = mid; }
        I = (lo + hi) / 2; Vd = fwdV(I, part);
      }
    } else if (part === 'zener' && V > cfg.Vz) { I = (V - cfg.Vz) / R; Vd = cfg.Vz; }
    return { Vd: Vd, VR: I * R, Id: I };
  }
  function solveSwitch(p) {
    var d = K.clamp(+p.drive / 100, 0, 1), full = cfg.Vs / cfg.Rh;
    var fet = p.fet != null ? !!p.fet : !!S().fet;
    var sat = fet ? cfg.Vs / (cfg.Rh + cfg.Ron) : (cfg.Vs - cfg.Vsat) / cfg.Rh;   // fully on: the heater sets it
    var I = Math.min(d * full, sat), VT = cfg.Vs - I * cfg.Rh;
    return { VT: VT, It: I, Pt: VT * I, VH: I * cfg.Rh, PH: I * I * cfg.Rh };
  }
  // The thyristor view's two traces over the scope's window: the gate (0 or 1), the lamp current and the supply
  // (each a share of the peak), sampled every dt ms. A thyristor or TRIAC latches when fired while its supply pushes
  // the forward way by at least the holding current, and drops out once the current falls below it.
  function traces(p, cut) {
    var dt = 0.05, n = Math.round(TW / dt), half = 500 / cfg.f, ac = p.supply === 'ac', dev = p.dev;
    var fire = +p.fire, stop = Math.max(+p.stop, fire), on = false, dir = 0, out = [];
    for (var k = 0; k <= n; k++) {
      var t = k * dt, sup = ac ? Math.sin(Math.PI * t / half) : (cut != null && t >= cut ? 0 : 1);
      var tin = t % half, gate;
      if (ac && dev !== 'igbt') gate = tin >= fire && tin < fire + PW ? 1 : 0;
      else gate = t >= fire && t < stop ? 1 : 0;
      var i = 0;
      if (dev === 'igbt') i = gate && sup > 0 ? sup : 0;
      else {
        var fwd = dev === 'triac' ? sup !== 0 : sup > 0;
        if (!on && gate && fwd && Math.abs(sup) >= IH) { on = true; dir = sup > 0 ? 1 : -1; }
        if (on) {
          if (Math.abs(sup) < IH || (sup > 0 ? 1 : -1) !== dir) { on = false; dir = 0; }
          else i = sup;
        }
      }
      out.push({ t: t, g: gate, i: i, s: sup, on: on });
    }
    return out;
  }
  function solveThy(p) {
    var half = 500 / cfg.f, fire = +p.fire, ac = p.supply === 'ac', each = Math.max(0, half - fire), on;
    if (ac) on = p.dev === 'triac' ? 2 * each : p.dev === 'thyristor' ? each : Math.max(0, Math.min(+p.stop, half) - fire);
    else on = p.dev === 'igbt' ? Math.max(0, +p.stop - fire) : Math.max(0, TW - fire);
    return { T: 2 * half, on: ac ? on : 0, run: ac ? 0 : on };
  }
  function solve(p) {
    var a = solveDiode(p), b = solveSwitch(p), c = solveThy(p), o = {};
    [a, b, c].forEach(function (x) { Object.keys(x).forEach(function (k) { o[k] = x[k]; }); });
    return o;
  }

  // ================= the symbols =================
  // A diode on a vertical wire at x, centred on yc, its triangle pointing down (down = true) or up.
  function diodeSym(g, x, yc, down, part, cls) {
    var h = 26, w = 28, yA = yc - h / 2, yK = yc + h / 2, tip = down ? yK : yA, base = down ? yA : yK;
    add(g, 'path', { class: 'symf' + cls, d: 'M' + (x - w / 2) + ' ' + base + 'L' + (x + w / 2) + ' ' + base + 'L' + x + ' ' + tip + 'Z' });
    add(g, 'line', { class: 'sym' + cls, x1: x - 17, y1: tip, x2: x + 17, y2: tip });
    if (part === 'zener') {   // the bar's bent ends
      add(g, 'line', { class: 'sym' + cls, x1: x - 17, y1: tip, x2: x - 17, y2: tip + (down ? -7 : 7) });
      add(g, 'line', { class: 'sym' + cls, x1: x + 17, y1: tip, x2: x + 17, y2: tip + (down ? 7 : -7) });
    }
    if (part === 'led') {     // two arrows for the light it gives off
      [-4, 6].forEach(function (dy) {
        add(g, 'line', { class: 'sym', x1: x + 18, y1: yc + dy, x2: x + 30, y2: yc + dy - 10 });
        head(g, x + 33, yc + dy - 12.5, -Math.PI / 4.6, 4, 'symf');
      });
    }
  }
  // A bipolar transistor on the right wire at x: base bar at x − 18, collector up, emitter down (arrow out: NPN).
  function bjtSym(g, x, yc, cls) {
    var bx = x - 18;
    add(g, 'line', { class: 'sym' + cls, x1: bx, y1: yc - 18, x2: bx, y2: yc + 18 });
    add(g, 'line', { class: 'sym' + cls, x1: bx, y1: yc - 10, x2: x, y2: yc - 24 });
    add(g, 'line', { class: 'sym' + cls, x1: bx, y1: yc + 10, x2: x - 3, y2: yc + 22 });
    head(g, x, yc + 24, Math.atan2(14, 18), 4.5, 'symf' + cls);
    add(g, 'line', { class: 'sym', x1: bx, y1: yc, x2: bx - 30, y2: yc });
  }
  // An n-channel MOSFET on the right wire at x: a broken channel, drain up, source down, the gate apart from it.
  function fetSym(g, x, yc, cls) {
    var ch = x - 16, gx = x - 24;
    [[-20, -9], [-5, 5], [9, 20]].forEach(function (s) { add(g, 'line', { class: 'sym' + cls, x1: ch, y1: yc + s[0], x2: ch, y2: yc + s[1] }); });
    add(g, 'line', { class: 'sym', x1: gx, y1: yc - 16, x2: gx, y2: yc + 16 });
    add(g, 'line', { class: 'sym', x1: gx, y1: yc, x2: gx - 24, y2: yc });
    add(g, 'path', { class: 'sym' + cls, d: 'M' + ch + ' ' + (yc - 15) + 'H' + x + 'V' + (yc - 24) });
    add(g, 'path', { class: 'sym' + cls, d: 'M' + ch + ' ' + (yc + 15) + 'H' + x + 'V' + (yc + 24) });
    add(g, 'path', { class: 'sym' + cls, d: 'M' + (ch + 4) + ' ' + yc + 'H' + x + 'V' + (yc + 15) });
    head(g, ch + 2, yc, Math.PI, 4, 'symf' + cls);
  }

  // ================= the diode view =================
  function drawDiode(g, s, p, o, ask) {
    var L = 50, R = 230, T = 70, B = 270, MY = 170, cx = 140;
    var rev = p.dir === 'reverse', part = p.part, on = o.Id > 1e-6 && !ask;
    var wl = on ? 'wire on' : 'wire';
    add(g, 'path', { class: wl, d: 'M' + L + ' ' + (MY - 6) + 'V' + T + 'H' + (cx - 32) + 'M' + (cx + 32) + ' ' + T + 'H' + R + 'V' + (MY - 13) + 'M' + R + ' ' + (MY + 13) + 'V' + B + 'H' + L + 'V' + (MY + 6) });
    add(g, 'line', { class: 'plate', x1: L - 18, y1: MY - 6, x2: L + 18, y2: MY - 6, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: L - 9, y1: MY + 6, x2: L + 9, y2: MY + 6, 'stroke-width': 6 });
    add(g, 'text', { class: 'tb', x: L - 24, y: MY - 4, 'text-anchor': 'end' }, '+');
    add(g, 'text', { class: 'tb', x: L - 24, y: MY + 18, 'text-anchor': 'end' }, '−');
    add(g, 'text', { class: 'tb', x: L + 24, y: MY + 6 }, v1(p.V));
    add(g, 'rect', { class: 'res', x: cx - 32, y: T - 11, width: 64, height: 22 });
    if (ask === 'R') askTag(g, cx, T + 36, 84, 'R = ?');
    else add(g, 'text', { class: 't', x: cx, y: T + 38, 'text-anchor': 'middle' }, num(cfg.R) + ' Ω');
    diodeSym(g, R, MY, !rev, part, on ? ' on' : '');
    var name = part === 'zener' ? num(cfg.Vz) + ' V Zener' : part === 'led' ? 'LED' : 'diode';
    add(g, 'text', { class: 't', x: R - 24, y: MY - 2, 'text-anchor': 'end' }, part === 'zener' ? 'Zener' : name);
    add(g, 'text', { class: 'tm', x: R - 24, y: MY + 18, 'text-anchor': 'end' }, part === 'zener' ? num(cfg.Vz) + ' V' : rev ? 'reverse' : 'forward');
    if (part === 'zener') add(g, 'text', { class: 'tm', x: R - 24, y: MY + 38, 'text-anchor': 'end' }, rev ? 'reverse' : 'forward');
    if (on) {   // conventional current: round the loop from the cell's +
      head(g, 90, T, 0, 6); head(g, 186, B, Math.PI, 6);
    } else if (!ask) add(g, 'text', { class: 'tm', x: cx, y: B - 16, 'text-anchor': 'middle' }, 'no current');
    var words = 'A ' + v1(p.V) + ' supply, a ' + num(cfg.R) + ' Ω resistor and a ' + name + ' facing the ' + (rev ? 'reverse' : 'forward') + ' way. ' + (o.Id > 1e-6 ? 'Current flows.' : 'No current flows.');
    if (s.triangle) { drawTriangle(g, s, 430, 96); return words + ' Beside it, the ' + s.triangle + ' triangle.'; }
    return words + ' ' + drawIV(g, p, o, ask);
  }
  function drawIV(g, p, o, ask) {
    var X0 = 300, X1 = 548, O = 400, Y0 = 70, Y1 = 270, YZ = 170, part = p.part;
    var vf = part === 'led' ? 2.4 : 0.8, vr = Math.max(cfg.V.max, 1), im = cfg.Imax;
    var sx = function (v) { return v >= 0 ? O + v / vf * (X1 - O) : O + v / vr * (O - X0); };
    var sy = function (i) { return YZ - i / im * (YZ - Y0); };
    add(g, 'line', { class: 'axis', x1: X0, y1: YZ, x2: X1, y2: YZ });
    add(g, 'line', { class: 'axis', x1: O, y1: Y0, x2: O, y2: Y1 });
    add(g, 'text', { class: 'ta', x: O + 8, y: Y0 - 8 }, 'current (mA)');
    [0.5, -0.5].forEach(function (f) {
      var y = r1(sy(f * im));
      add(g, 'line', { class: 'tick', x1: O - 4, y1: y, x2: O + 4, y2: y });
      add(g, 'text', { class: 'ts', x: O + 8, y: y + 5 }, num(f * im * 1000));
    });
    var fticks = part === 'led' ? [1, 2] : [0.5, 0.7];
    fticks.forEach(function (v) {
      var x = r1(sx(v));
      add(g, 'line', { class: 'tick', x1: x, y1: YZ - 4, x2: x, y2: YZ + 4 });
      add(g, 'text', { class: 'ts', x: x, y: YZ + 20, 'text-anchor': 'middle' }, num(v));
    });
    add(g, 'line', { class: 'tick', x1: X0, y1: YZ - 4, x2: X0, y2: YZ + 4 });
    add(g, 'text', { class: 'ts', x: X0, y: YZ - 10 }, '−' + num(vr));
    if (part === 'zener') {
      var xz = r1(sx(-cfg.Vz));
      add(g, 'line', { class: 'tick', x1: xz, y1: YZ - 4, x2: xz, y2: YZ + 4 });
      add(g, 'text', { class: 'ts', x: xz, y: YZ - 10, 'text-anchor': 'middle' }, '−' + num(cfg.Vz));
    }
    add(g, 'text', { class: 'ta', x: X1, y: Y1 - 26, 'text-anchor': 'end' }, 'diode volts (V)');
    add(g, 'text', { class: 'tm', x: X1, y: Y1 - 4, 'text-anchor': 'end' }, 'forward →');
    add(g, 'text', { class: 'tm', x: X0, y: Y0 + 8 }, '← reverse');
    // The curve, a sketch: forward flat to the knee then nearly upright; reverse blocked (a Zener breaks down).
    var pts = [[sx(0), sy(0)]], k = KNEE[part] || KNEE.diode;
    pts.push([sx(k[0]), sy(0)]);
    for (var j = 1; j <= 80; j++) { var I = im * Math.pow(j / 80, 2); pts.push([sx(fwdV(I, part)), sy(I)]); }
    add(g, 'path', { class: 'curve', d: polyline(pts) });
    if (part === 'zener') add(g, 'path', { class: 'curve', d: polyline([[sx(0), sy(0)], [sx(-cfg.Vz) + 3, sy(0)], [sx(-cfg.Vz), sy(0) + 4], [sx(-cfg.Vz), sy(-im)]]) });
    else {
      add(g, 'path', { class: 'curve', d: polyline([[sx(0), sy(0)], [X0, sy(0)]]) });
      add(g, 'text', { class: 'ts', x: X0, y: YZ + 22 }, 'breakdown');
      add(g, 'text', { class: 'ts', x: X0, y: YZ + 40 }, 'further left');
    }
    if (ask) return 'Beside it, the diode\'s current against its voltage; where it works now is the question.';
    var rev = p.dir === 'reverse', vd = rev ? -o.Vd : o.Vd, id = rev ? -o.Id : o.Id;
    var px = r1(K.clamp(sx(vd), X0, X1)), py = r1(K.clamp(sy(id), Y0, Y1));
    if (Math.abs(py - YZ) > 3) add(g, 'line', { class: 'guide', x1: px, y1: py, x2: px, y2: YZ });
    if (Math.abs(px - O) > 3 && Math.abs(py - YZ) > 3) add(g, 'line', { class: 'guide', x1: px, y1: py, x2: O, y2: py });
    add(g, 'circle', { class: 'opt', cx: px, cy: py, r: 6.5 });
    return 'Beside it, the diode\'s current against its voltage, a sketch, with a dot where it works now.';
  }

  // ================= the switch view =================
  function drawSwitch(g, s, p, o, ask) {
    var L = 50, R = 210, T = 70, B = 270, MY = 170, cx = 130, fet = !!s.fet;
    var on = o.It > 1e-6, lit = on && !ask ? ' on' : '', Ppk = cfg.Vs * cfg.Vs / (4 * cfg.Rh);
    var warmT = ask ? 0 : K.clamp(o.Pt / Ppk, 0, 1), warmH = ask ? 0 : K.clamp(o.PH / (cfg.Vs * cfg.Vs / cfg.Rh), 0, 1);
    if (warmT > 0.05) add(g, 'circle', { class: 'glow', cx: R - 8, cy: MY, r: 30, 'fill-opacity': Math.round((0.2 + 0.8 * warmT) * 100) / 100 });
    add(g, 'path', { class: 'wire' + lit, d: 'M' + L + ' ' + (MY - 6) + 'V' + T + 'H' + (cx - 32) + 'M' + (cx + 32) + ' ' + T + 'H' + R + 'V' + (MY - 24) + 'M' + R + ' ' + (MY + 24) + 'V' + B + 'H' + L + 'V' + (MY + 6) });
    add(g, 'line', { class: 'plate', x1: L - 18, y1: MY - 6, x2: L + 18, y2: MY - 6, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: L - 9, y1: MY + 6, x2: L + 9, y2: MY + 6, 'stroke-width': 6 });
    add(g, 'text', { class: 'tb', x: L - 24, y: MY - 4, 'text-anchor': 'end' }, '+');
    add(g, 'text', { class: 'tb', x: L - 24, y: MY + 18, 'text-anchor': 'end' }, '−');
    add(g, 'text', { class: 'tb', x: L + 24, y: MY + 6 }, num(cfg.Vs) + ' V');
    add(g, 'rect', { class: 'res', x: cx - 32, y: T - 11, width: 64, height: 22 });
    if (warmH > 0.01) add(g, 'rect', { class: 'warm', x: cx - 30.5, y: T - 9.5, width: 61, height: 19, 'fill-opacity': r1(warmH * 100) / 100 });
    add(g, 'text', { class: 't', x: cx, y: T + 38, 'text-anchor': 'middle' }, 'heater');
    add(g, 'text', { class: 'tm', x: cx, y: T + 58, 'text-anchor': 'middle' }, num(cfg.Rh) + ' Ω');
    if (fet) fetSym(g, R, MY, lit); else bjtSym(g, R, MY, lit);
    if (s.leads) {
      var nm = fet ? ['drain', 'gate', 'source'] : ['collector', 'base', 'emitter'];
      add(g, 'text', { class: 'ta', x: R + 12, y: MY - 26 }, nm[0]);
      add(g, 'text', { class: 'ta', x: R - 52, y: MY - 8, 'text-anchor': 'end' }, nm[1]);
      add(g, 'text', { class: 'ta', x: R + 12, y: MY + 38 }, nm[2]);
    } else add(g, 'text', { class: 'ta', x: R - 52, y: MY + 5, 'text-anchor': 'end' }, 'drive');
    if (on && !ask) { head(g, 90, T, 0, 6); head(g, 160, B, Math.PI, 6); }
    // The bars: its volts, its current, its heat (empty while a question is open).
    if (!s.leads) {
      var BY0 = 104, BH = 120, over = s.limit != null && o.Pt > +s.limit && !ask;
      [['V', o.VT / cfg.Vs, 'barV'], ['I', o.It / (cfg.Vs / cfg.Rh), 'barI'], ['P', o.Pt / Ppk, 'barP']].forEach(function (b, k) {
        var x = 236 + 30 * k, f = ask ? 0 : K.clamp(b[1], 0, 1);
        add(g, 'rect', { class: 'bar', x: x, y: BY0, width: 20, height: BH });
        if (f > 0.004) add(g, 'rect', { class: b[2], x: x + 1, y: r1(BY0 + BH * (1 - f)), width: 18, height: r1(BH * f) });
        if (k === 2 && over) add(g, 'rect', { class: 'barwarn', x: x - 2, y: BY0 - 2, width: 24, height: BH + 4 });
        add(g, 'text', { class: 'tb', x: x + 10, y: BY0 + BH + 22, 'text-anchor': 'middle' }, b[0]);
      });
      add(g, 'text', { class: 'ts', x: 276, y: BY0 - 12, 'text-anchor': 'middle' }, 'its V, I, P');
    }
    var state = o.It < 1e-6 ? 'fully off' : o.VT <= (fet ? o.It * cfg.Ron : cfg.Vsat) + 1e-9 ? 'fully on' : 'part-way on';
    var words = 'A ' + num(cfg.Vs) + ' V supply feeds a ' + num(cfg.Rh) + ' Ω heater through a ' + (fet ? 'MOSFET' : 'transistor') + ', ' + state + '.';
    if (s.triangle) { drawTriangle(g, s, 452, 96); return words + ' Beside it, the ' + s.triangle + ' triangle.'; }
    if (s.arch === false) { g.parentNode.setAttribute('transform', 'translate(120 0)'); return words; }
    return words + ' ' + drawArch(g, s, p, o, ask);
  }
  function drawArch(g, s, p, o, ask) {
    var X0 = 356, X1 = 548, Y0 = 80, Y1 = 240, Pm = 16;
    var sx = function (d) { return X0 + d / 100 * (X1 - X0); }, sy = function (P) { return Y1 - P / Pm * (Y1 - Y0); };
    var Pof = function (d) { var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; }); q.drive = d; return solveSwitch(q).Pt; };
    if (s.limit != null) {
      var yl = r1(sy(+s.limit));
      add(g, 'rect', { class: 'danger', x: X0, y: Y0, width: X1 - X0, height: r1(yl - Y0) });
      add(g, 'line', { class: 'dangerl', x1: X0, y1: yl, x2: X1, y2: yl });
      add(g, 'text', { class: 'tw', x: X1 - 4, y: Y0 + 18, 'text-anchor': 'end' }, 'over ' + num(s.limit) + ' W');
    }
    add(g, 'line', { class: 'axis', x1: X0, y1: Y1, x2: X1, y2: Y1 });
    add(g, 'line', { class: 'axis', x1: X0, y1: Y0, x2: X0, y2: Y1 });
    add(g, 'text', { class: 'ta', x: X0 - 4, y: Y0 - 14 }, 'transistor heat (W)');
    [6, 12].forEach(function (P) {
      var y = r1(sy(P));
      add(g, 'line', { class: 'tick', x1: X0 - 4, y1: y, x2: X0, y2: y });
      add(g, 'text', { class: 'ts', x: X0 - 8, y: y + 5, 'text-anchor': 'end' }, num(P));
    });
    add(g, 'text', { class: 'ts', x: X0, y: Y1 + 22 }, 'off');
    add(g, 'text', { class: 'ta', x: (X0 + X1) / 2, y: Y1 + 22, 'text-anchor': 'middle' }, 'drive');
    add(g, 'text', { class: 'ts', x: X1, y: Y1 + 22, 'text-anchor': 'end' }, 'on');
    if (ask === 'Pt' || ask === 'peak') { askTag(g, (X0 + X1) / 2, (Y0 + Y1) / 2 + 10, 56, '?'); return 'Beside it, its heat against the drive: the question.'; }
    var pts = [];
    for (var k = 0; k <= 200; k++) { var d = k / 2; pts.push([sx(d), sy(Pof(d))]); }
    add(g, 'path', { class: 'curve', d: polyline(pts) });
    if (ask) return 'Beside it, its heat against the drive, an arch highest half-way on.';
    var px = r1(sx(+p.drive)), py = r1(sy(o.Pt));
    if (Math.abs(py - Y1) > 3) add(g, 'line', { class: 'guide', x1: px, y1: py, x2: px, y2: Y1 });
    add(g, 'circle', { class: 'opt', cx: px, cy: py, r: 6.5 });
    return 'Beside it, its heat against the drive, an arch highest half-way on, with a dot at this setting.';
  }

  // ================= the thyristor view =================
  function drawThy(g, s, p, o, ask) {
    var L = 50, R = 230, T = 36, B = 150, MY = 93, cx = 140, ac = p.supply === 'ac', dev = p.dev;
    var cut = !ac && s.cut != null ? +s.cut : null, tr = traces(p, cut), hide = ask && ask !== 'T';
    var at = tr[Math.round(K.clamp(tcur, 0, TW) / 0.05)] || tr[0], cond = !hide && at.i !== 0, gateOn = !ask && at.g;
    var lit = cond ? ' on' : '', srcH = ac ? 17 : 6;
    var top = dev === 'igbt' ? MY - 20 : dev === 'triac' ? MY - 14 : MY - 13, bot = dev === 'igbt' ? MY + 20 : dev === 'triac' ? MY + 14 : MY + 13;
    if (cond) add(g, 'circle', { class: 'glow', cx: cx, cy: T, r: 28, 'fill-opacity': r1(0.3 + 0.7 * Math.abs(at.i)) });
    add(g, 'path', { class: 'wire' + lit, d: 'M' + L + ' ' + (MY - srcH) + 'V' + T + 'H' + (cx - 15) + 'M' + (cx + 15) + ' ' + T + 'H' + R + 'V' + top + 'M' + R + ' ' + bot + 'V' + B + 'H' + L + 'V' + (MY + srcH) });
    // The supply.
    if (ac) {
      add(g, 'circle', { class: 'src', cx: L, cy: MY, r: 17 });
      add(g, 'path', { class: 'sym', d: 'M' + (L - 9) + ' ' + MY + 'c3 -9 6 -9 9 0s6 9 9 0' });
      add(g, 'text', { class: 'tb', x: L + 26, y: MY - 2 }, num(cfg.Vac) + ' V');
      add(g, 'text', { class: 'tm', x: L + 26, y: MY + 18 }, num(cfg.f) + ' Hz');
    } else {
      add(g, 'line', { class: 'plate', x1: L - 18, y1: MY - 6, x2: L + 18, y2: MY - 6, 'stroke-width': 2.4 });
      add(g, 'line', { class: 'plate', x1: L - 9, y1: MY + 6, x2: L + 9, y2: MY + 6, 'stroke-width': 6 });
      add(g, 'text', { class: 'tb', x: L + 26, y: MY + 6 }, num(cfg.Vdc) + ' V');
      if (cut != null) add(g, 'text', { class: 'tm', x: L + 26, y: MY + 26 }, tcur >= cut ? 'now off' : 'on');
    }
    // The lamp.
    add(g, 'circle', { class: 'res', cx: cx, cy: T, r: 15 });
    add(g, 'line', { class: 'lampx', x1: cx - 10.6, y1: T - 10.6, x2: cx + 10.6, y2: T + 10.6 });
    add(g, 'line', { class: 'lampx', x1: cx - 10.6, y1: T + 10.6, x2: cx + 10.6, y2: T - 10.6 });
    add(g, 'text', { class: 'tm', x: cx, y: T + 36, 'text-anchor': 'middle' }, 'lamp');
    // The switch and its gate lead.
    var gw = gateOn ? 3.6 : 2.2;
    if (dev === 'thyristor') {
      diodeSym(g, R, MY, true, 'diode', lit);
      add(g, 'path', { class: 'lead', d: 'M' + (R + 6) + ' ' + (MY + 13) + 'L' + (R + 18) + ' ' + (MY + 25) + 'H' + (R + 40), 'stroke-width': gw });
    } else if (dev === 'triac') {
      add(g, 'line', { class: 'sym' + lit, x1: R - 19, y1: MY - 14, x2: R + 19, y2: MY - 14 });
      add(g, 'line', { class: 'sym' + lit, x1: R - 19, y1: MY + 14, x2: R + 19, y2: MY + 14 });
      add(g, 'path', { class: 'symf' + lit, d: 'M' + (R - 18) + ' ' + (MY - 14) + 'H' + (R - 2) + 'L' + (R - 10) + ' ' + (MY + 14) + 'Z' });
      add(g, 'path', { class: 'symf' + lit, d: 'M' + (R + 2) + ' ' + (MY + 14) + 'H' + (R + 18) + 'L' + (R + 10) + ' ' + (MY - 14) + 'Z' });
      add(g, 'path', { class: 'lead', d: 'M' + (R + 14) + ' ' + (MY + 14) + 'L' + (R + 24) + ' ' + (MY + 25) + 'H' + (R + 40), 'stroke-width': gw });
    } else {
      var ch = R + 16, gx = R + 24;
      add(g, 'line', { class: 'sym' + lit, x1: ch, y1: MY - 14, x2: ch, y2: MY + 14 });
      add(g, 'line', { class: 'sym' + lit, x1: ch, y1: MY - 8, x2: R, y2: MY - 20 });
      add(g, 'line', { class: 'sym' + lit, x1: ch, y1: MY + 8, x2: R + 3, y2: MY + 18 });
      head(g, R, MY + 20, Math.atan2(12, -16), 4.5, 'symf' + lit);
      add(g, 'line', { class: 'sym', x1: gx, y1: MY - 12, x2: gx, y2: MY + 12 });
      add(g, 'path', { class: 'lead', d: 'M' + gx + ' ' + MY + 'H' + (R + 40), 'stroke-width': gw });
    }
    add(g, 'text', { class: 'ta', x: R + 46, y: MY + (dev === 'igbt' ? 5 : 30) }, 'gate');
    add(g, 'text', { class: 't', x: R - 26, y: MY + 5, 'text-anchor': 'end' }, dev === 'triac' ? 'TRIAC' : dev === 'igbt' ? 'IGBT' : 'thyristor');
    if (dev === 'thyristor' && s.inside) drawInside(g, cond && at.on);
    // The scope.
    var X0 = 104, X1 = 540, G0 = 170, G1 = 196, Y0 = 214, Y1 = 336, YZ = 275, A = 54;
    var sx = function (t) { return X0 + t / TW * (X1 - X0); };
    add(g, 'rect', { class: 'gbox', x: X0, y: G0 - 8, width: X1 - X0, height: G1 - G0 + 16 });
    add(g, 'rect', { class: 'gbox', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });
    add(g, 'text', { class: 'ta', x: X0 - 10, y: (G0 + G1) / 2 + 5, 'text-anchor': 'end' }, 'gate');
    add(g, 'text', { class: 'ta', x: X0 - 10, y: YZ - 18, 'text-anchor': 'end' }, 'lamp');
    add(g, 'text', { class: 'ta', x: X0 - 10, y: YZ, 'text-anchor': 'end' }, 'current');
    add(g, 'text', { class: 'tm', x: X0 - 10, y: YZ + 30, 'text-anchor': 'end' }, 'supply');
    add(g, 'line', { class: 'faint', x1: X0 - 62, y1: YZ + 40, x2: X0 - 10, y2: YZ + 40 });
    add(g, 'line', { class: 'axis', x1: X0, y1: YZ, x2: X1, y2: YZ });
    add(g, 'path', { class: 'faint', d: polyline(tr.filter(function (q, k) { return k % 4 === 0; }).map(function (q) { return [sx(q.t), YZ - A * q.s]; })) });
    add(g, 'path', { class: 'curve', d: polyline(tr.filter(function (q, k) { return k % 2 === 0 || k === tr.length - 1; }).map(function (q) { return [sx(q.t), q.g ? G0 : G1]; })) });
    if (dev !== 'igbt') {
      [1].concat(dev === 'triac' && ac ? [-1] : []).forEach(function (sg) {
        add(g, 'line', { class: 'hold', x1: X0, y1: r1(YZ - sg * IH * A), x2: X1, y2: r1(YZ - sg * IH * A) });
      });
    }
    if (hide) askTag(g, (X0 + X1) / 2, YZ + 32, 56, '?');
    else add(g, 'path', { class: 'curve2', d: polyline(tr.map(function (q) { return [sx(q.t), YZ - A * q.i]; })) });
    if (!ask) {   // the playhead
      var xc = r1(sx(K.clamp(tcur, 0, TW)));
      add(g, 'line', { class: 'cursor', x1: xc, y1: G0 - 8, x2: xc, y2: Y1 });
      add(g, 'circle', { class: 'opt', cx: xc, cy: r1(YZ - A * at.i), r: 5.5 });
    }
    if (dev !== 'igbt') add(g, 'text', { class: 'ts halo', x: X1 - 4, y: r1(YZ - IH * A - 9), 'text-anchor': 'end' }, 'holding current');
    // Time: every 10 ms (no numbers while the question is the cycle's length).
    for (var t = 0; t <= TW; t += 10) {
      var x = r1(sx(t));
      add(g, 'line', { class: 'tick', x1: x, y1: Y1, x2: x, y2: Y1 + 5 });
      if (ask !== 'T') add(g, 'text', { class: 'ts', x: x, y: Y1 + 22, 'text-anchor': t === TW ? 'end' : 'middle' }, t === TW ? num(t) + ' ms' : num(t));
    }
    if (ask === 'T') askTag(g, sx(20), Y1 + 20, 56, '?', 30);
    var who = dev === 'triac' ? 'a TRIAC' : dev === 'igbt' ? 'an IGBT' : 'a thyristor';
    return 'A ' + (ac ? num(cfg.Vac) + ' V ' + num(cfg.f) + ' Hz AC' : num(cfg.Vdc) + ' V DC') + ' supply feeds a lamp through ' + who + '. Below, its gate signal and the lamp\'s current over ' + TW + ' ms' +
      (hide ? '; the current is the question.' : '.') + (cond ? ' At the playhead, current flows and the lamp glows.' : '');
  }
  // Two transistors inside a thyristor, each keeping the other on (lit while it is latched).
  function drawInside(g, on) {
    var c = on ? ' on' : '';
    add(g, 'rect', { class: 'inbox', x: 332, y: 12, width: 208, height: 140, rx: 8 });
    add(g, 'text', { class: 'ta', x: 342, y: 34 }, 'inside the thyristor');
    // Left: a PNP (emitter arrow in), right: an NPN (emitter arrow out), their bases facing.
    var a = 404, b = 468, yc = 84;
    add(g, 'line', { class: 'sym' + c, x1: a, y1: yc - 16, x2: a, y2: yc + 16 });
    add(g, 'line', { class: 'sym' + c, x1: a, y1: yc - 8, x2: a - 18, y2: yc - 20 });
    add(g, 'line', { class: 'sym' + c, x1: a, y1: yc + 8, x2: a - 18, y2: yc + 20 });
    head(g, a - 2, yc - 9, Math.atan2(11, 16), 4, 'symf' + c);
    add(g, 'line', { class: 'sym' + c, x1: b, y1: yc - 16, x2: b, y2: yc + 16 });
    add(g, 'line', { class: 'sym' + c, x1: b, y1: yc - 8, x2: b + 18, y2: yc - 20 });
    add(g, 'line', { class: 'sym' + c, x1: b, y1: yc + 8, x2: b + 16, y2: yc + 19 });
    head(g, b + 18, yc + 20, Math.atan2(12, 18), 4, 'symf' + c);
    add(g, 'path', { class: 'loop' + c, d: 'M' + (a + 8) + ' ' + (yc - 10) + 'Q' + ((a + b) / 2) + ' ' + (yc - 36) + ' ' + (b - 12) + ' ' + (yc - 12) });
    head(g, b - 8, yc - 9, Math.atan2(14, 12), 4.5, 'loophead' + c);
    add(g, 'path', { class: 'loop' + c, d: 'M' + (b - 8) + ' ' + (yc + 10) + 'Q' + ((a + b) / 2) + ' ' + (yc + 36) + ' ' + (a + 12) + ' ' + (yc + 12) });
    head(g, a + 8, yc + 9, Math.atan2(-14, -12), 4.5, 'loophead' + c);
    add(g, 'text', { class: on ? 'tn' : 'tm', x: 436, y: 140, 'text-anchor': 'middle' }, on ? 'each keeps the other on' : 'both off');
  }

  // ================= draw and arrange =================
  var CROP = { diode: '0 36 560 272', switch: '0 36 560 270', thyristor: '0 4 560 372' };
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, o = last.o, v = viewOf(s), words;
    while (art.firstChild) art.removeChild(art.firstChild);
    var root = add(art, 'g', {});
    HG = add(root, 'g', { class: 'halos' });
    var g = add(root, 'g', {});
    svg.setAttribute('viewBox', CROP[v]);
    if (v === 'switch') words = drawSwitch(g, s, p, o, ask);
    else if (v === 'thyristor') words = drawThy(g, s, p, o, ask);
    else words = drawDiode(g, s, p, o, ask);
    HG = null;
    svg.setAttribute('aria-label', words);
  }
  var DEF = { diode: { c: ['V', 'dir'], r: ['Vd', 'VR', 'Id'] }, switch: { c: ['drive'], r: ['VT', 'It', 'Pt'] }, thyristor: { c: null, r: [] } };
  var OWN = { diode: ['V', 'dir', 'part'], switch: ['drive'], thyristor: ['dev', 'supply', 'fire', 'stop'] };
  var ROWN = { diode: ['Vd', 'VR', 'Id'], switch: ['VT', 'It', 'Pt', 'VH', 'PH'], thyristor: ['T', 'on'] };
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), v = viewOf(s), ask = askOf();
    var want = s.controls || DEF[v].c || (C.supply.get() === 'ac' ? ['fire'] : ['stop']);
    Object.keys(C).forEach(function (k) { vis(C[k], OWN[v].indexOf(k) >= 0 && want.indexOf(k) >= 0 && k !== ask); });
    var rs = s.readouts || DEF[v].r, any = false;
    Object.keys(RO).forEach(function (k) { var on = ROWN[v].indexOf(k) >= 0 && rs.indexOf(k) >= 0; RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      V: deep({ min: 0, max: 24, step: 0.2, value: 12 }, lesson.V),
      drive: deep({ min: 0, max: 100, step: 5, value: 0 }, lesson.drive),
      fire: deep({ min: 0.5, max: 9.5, step: 0.5, value: 5 }, lesson.fire),
      stop: deep({ min: 10, max: 38, step: 1, value: 20 }, lesson.stop),
      R: lesson.R || 290, Vz: lesson.Vz || 6.2, parts: lesson.parts || ['diode', 'zener'], Imax: lesson.Imax || 0.1,
      Vs: lesson.Vs || 24, Rh: lesson.Rh || 12, Vsat: lesson.Vsat != null ? lesson.Vsat : 0.2, Ron: lesson.Ron || 0.1,
      Vac: lesson.Vac || 230, f: lesson.f || 50, Vdc: lesson.Vdc || 24,
    };
    svg = K.svg('svg', { id: 'scene', viewBox: CROP.diode, width: '100%', role: 'img', 'aria-label': 'A diode on a DC supply' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    var slider = function (id, label, fmt) { var r = cfg[id]; return K.control({ id: id, label: label, min: r.min, max: r.max, step: r.step, value: r.value, fmt: fmt, into: card.controls }); };
    C.V = slider('V', 'Supply', function (v) { return K.fmt(v, { decimals: 1 }) + ' V'; });
    C.dir = K.choice({ id: 'dir', label: 'The diode faces', options: [{ value: 'forward', label: 'Forward' }, { value: 'reverse', label: 'Reverse' }], value: 'forward', into: card.controls });
    var PN = { diode: 'Diode', zener: 'Zener', led: 'LED' };
    C.part = K.choice({ id: 'part', label: 'Part', options: cfg.parts.map(function (k) { return { value: k, label: PN[k] || k }; }), value: cfg.parts[0], into: card.controls });
    C.drive = slider('drive', 'Drive', function (v) { return v <= 0 ? 'Fully off' : v >= 100 ? 'Fully on' : K.fmt(v, { decimals: 0 }) + '% on'; });
    C.dev = K.choice({ id: 'dev', label: 'Switch', options: [{ value: 'thyristor', label: 'Thyristor' }, { value: 'triac', label: 'TRIAC' }, { value: 'igbt', label: 'IGBT' }], value: 'thyristor', into: card.controls });
    C.supply = K.choice({ id: 'supply', label: 'Supply', options: [{ value: 'dc', label: 'DC' }, { value: 'ac', label: 'AC ' + cfg.f + ' Hz' }], value: 'ac', into: card.controls });
    C.fire = slider('fire', 'Fire at', function (v) { return K.fmt(v, { decimals: 1 }) + ' ms'; });
    C.stop = slider('stop', 'Gate off at', function (v) { return K.fmt(v, { decimals: 0 }) + ' ms'; });
    var mA = function (v) { return K.fmt(v * 1000, { decimals: 1 }) + ' mA'; }, VV = function (v) { return v1(v); };
    var A2 = function (v) { return K.fmt(v, { decimals: 2 }) + ' A'; }, W = function (v) { return K.fmt(v, { decimals: v < 1 ? 2 : 1 }) + ' W'; };
    var ms = function (v) { return K.fmt(v, { decimals: 1 }) + ' ms'; };
    [['Vd', 'Diode volts', VV], ['VR', 'Resistor volts', VV], ['Id', 'Current', mA], ['VT', 'Volts across it', VV], ['It', 'Current', A2], ['Pt', 'Transistor heat', W],
      ['VH', 'Heater volts', VV], ['PH', 'Heater power', W], ['T', 'One cycle takes', ms], ['on', 'Current flows, each cycle', ms]].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: x[2], into: card.readouts });
    });
    K.model(solve);
    anim = K.anim({
      button: false, into: card.controls,
      step: function (dt) {
        if (!last || card.asking() || viewOf(S()) !== 'thyristor') return false;
        tcur += dt * TW / PLAY;
        if (tcur > TW) tcur -= TW;
        draw();
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      arrange();
      draw();
      if (viewOf(S()) === 'thyristor' && !card.asking() && !quiet() && !anim.playing()) anim.play();
    });

    // Known answers, worked by hand.
    var base = { V: 12, dir: 'forward', part: 'diode', drive: 0, dev: 'thyristor', supply: 'ac', fire: 5, stop: 20, fet: false };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    K.check('Forward on 12 V through 290 Ω: the diode drops 0.70 V, the resistor takes 11.3 V and about 39 mA flows; below 0.5 V almost nothing flows', function () {
      var o = at2();
      return Math.abs(o.Vd - 0.7) < 0.005 && Math.abs(o.VR - 11.3) < 0.01 && Math.abs(o.Id - 0.039) < 0.0002 && at2({ V: 0.4 }).Id === 0;
    });
    K.check('A 6.2 V Zener reversed: on 12 V the resistor takes 5.8 V and 20 mA flows; on 24 V still 6.2 V, 17.8 V and 61 mA; on 5 V it blocks; an ordinary diode reversed passes nothing', function () {
      var a = at2({ part: 'zener', dir: 'reverse' }), b = at2({ part: 'zener', dir: 'reverse', V: 24 }), c = at2({ part: 'zener', dir: 'reverse', V: 5 }), d = at2({ dir: 'reverse' });
      return K.near(a.VR, 5.8, 1e-9) && K.near(a.Id, 0.02, 1e-9) && K.near(b.Vd, 6.2, 1e-12) && K.near(b.VR, 17.8, 1e-9) && Math.abs(b.Id - 0.0614) < 0.0001 && c.Id === 0 && K.near(c.Vd, 5, 1e-12) && d.Id === 0 && K.near(d.Vd, 12, 1e-12);
    });
    K.check('A 12 Ω heater on 24 V through a transistor: fully off 0 W; fully on 0.2 V × 1.98 A = 0.40 W; half-way 12 V × 1 A = 12 W, the most; 6 V across it: 1.5 A and 9 W', function () {
      var off = at2(), full = at2({ drive: 100 }), half = at2({ drive: 50 }), q = at2({ drive: 75 });
      var most = 0; for (var d = 0; d <= 100; d += 5) most = Math.max(most, at2({ drive: d }).Pt);
      return off.Pt === 0 && K.near(full.VT, 0.2, 1e-9) && Math.abs(full.Pt - 0.4) < 0.005 && K.near(half.Pt, 12, 1e-9) && K.near(half.VT, 12, 1e-9) && K.near(most, 12, 1e-9) && K.near(q.VT, 6, 1e-9) && K.near(q.It, 1.5, 1e-9) && K.near(q.Pt, 9, 1e-9);
    });
    K.check('On 50 Hz one cycle takes 20 ms; fired 5 ms into each half a thyristor carries 5 ms each cycle and a TRIAC 10 ms; fired 2.5 ms in, a thyristor carries 7.5 ms', function () {
      var a = at2();
      return K.near(a.T, 20, 1e-9) && K.near(a.on, 5, 1e-9) && K.near(at2({ dev: 'triac' }).on, 10, 1e-9) && K.near(at2({ fire: 2.5 }).on, 7.5, 1e-9);
    });
    K.check('A thyristor on DC stays on after its gate signal ends; an IGBT stops when its gate does; on AC a thyristor drops out just before each zero and blocks the negative half, even when fired', function () {
      var dcT = traces({ supply: 'dc', dev: 'thyristor', fire: 5, stop: 12 }), dcI = traces({ supply: 'dc', dev: 'igbt', fire: 5, stop: 12 });
      var acT = traces({ supply: 'ac', dev: 'thyristor', fire: 5, stop: 20 }), acX = traces({ supply: 'ac', dev: 'triac', fire: 5, stop: 20 });
      var at = function (tr, t) { return tr[Math.round(t / 0.05)]; };
      return at(dcT, 30).i === 1 && at(dcI, 30).i === 0 && at(dcI, 10).i === 1 && at(acT, 7).i > 0 && at(acT, 9.9).i === 0 && at(acT, 17).i === 0 && at(acT, 15).g === 1 &&
        at(acT, 4).i === 0 && at(acX, 17).i < 0 && at(traces({ supply: 'dc', dev: 'thyristor', fire: 5, stop: 12 }, 25), 30).i === 0;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.V) return;
    ['V', 'drive', 'fire', 'stop'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    if (state.dir) C.dir.set(state.dir === 'reverse' ? 'reverse' : 'forward', true);
    if (state.part) C.part.set(state.part, true);
    if (state.dev) C.dev.set(state.dev, true);
    if (state.supply) C.supply.set(state.supply === 'dc' ? 'dc' : 'ac', true);
    var fire = state.fire != null ? +state.fire : +C.fire.get();
    tcur = state.at != null ? +state.at : fire + 2;
    if (viewOf(state) === 'thyristor' && !quiet() && !(card && card.asking())) Promise.resolve().then(function () { if (anim && !anim.playing()) anim.play(); });
  }

  return { mount: mount, show: show };
})();
