/* ===== The rectifier bench: Module 11's canvas for lesson i4 (Electronics and power electronics) =====
   An AC supply, a rectifier, an optional smoothing capacitor and a load, over a two-trace scope (the AC going in;
   the voltage across the load) covering two cycles at 50 Hz. The rectifier is one diode (half-wave), a bridge of
   four diodes D1 to D4 (single-phase, 230 V), a three-phase bridge of six diodes (400 V) or six thyristors fired
   α degrees late. The diodes carrying current light up at the playhead's moment, which sweeps the scope; with a
   capacitor they conduct only near each peak, while the supply climbs above the capacitor's voltage. The load draws
   a steady current, so between peaks the capacitor sags in a straight slope (the ripple). A dashed line marks the
   average DC. A rule line above the scope works the step's rule with its numbers.

   Bridge numbering (the two legs, the supply between them, + rail on top): D1 top left and D3 bottom left on the left
   leg, D2 top right and D4 bottom right on the right leg. Left terminal positive: D1 and D4 conduct. Right terminal
   positive (the negative half-cycle): D2 and D3 conduct.

   Lit parts (12 Dec, after review): in the app --k-accent2 resolves to the ink colour, so a heavier line alone shows
   nothing. Every lit wire, the load, the capacitor and each conducting diode or thyristor get a wide pale band in
   --k-fill1 drawn behind them (a 17-unit stroke under wires; a rounded box behind a diode, the load and the capacitor),
   with the heavier --k-accent2 line on top. Only the real path lights: a conducting diode's own leg from its mid node
   to its rail, the rails from that leg to the load, and (diodes off, the capacitor feeding the load) the capacitor and
   the rails from it to the load. Nothing lights while a question asks which diodes conduct ('pair').

   LESSON (optional `const LESSON = {...}` in the lesson's card file). Sliders take {min, max, step?, value}:
     C       the smoothing capacitor in µF (default 100 to 10 000 µF on a log slider landing on 100, 220, 470, 1000,
             2200, 4700, 10 000; opening on 1000)
     alpha   the firing angle in degrees (default 0 to 90 in 5° steps, opening on 0)
     I       the load current in A (default 0.5 to 5 A in 0.5 A steps, opening on 2)
   and plain numbers: V1 the single-phase supply in V RMS (default 230), VL the three-phase line voltage (default 400),
   f the supply frequency (default 50), Vd one diode's forward drop on the single-phase traces (default 0.7).

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     rect       'half' | 'bridge' (default) | 'three' | 'thyristor' (the three-phase bridge of thyristors)
     cap        true: the smoothing capacitor is in, across the load (not with thyristors). Default false.
     C, alpha, I   set on entering the step (left out: kept as they were)
     controls   what Dan may use (two sliders at most): any of 'C', 'alpha', 'I', 'rect' (1 diode / Bridge /
                3-phase / Thyristors), 'cap' (the capacitor in or out). Default: ['C'] with a capacitor,
                ['alpha'] with thyristors, else ['cap']. A slider the open question asks about is hidden until answered.
                The first step must show at least one control (the self-test needs one in view when the page opens).
     readouts   the card's readouts (they show "?" while a question is open): 'avg' (average DC, by the mode's rule:
                0.318 × peak, 0.637 × peak, 1.35 × VL, or 1.35 × VL × cos α; with a capacitor, the smoothed trace's
                own mean, about 323 V for 2 A on 10 000 µF), 'peak' (smoothed DC at light load: single-phase, the
                325 V peak less two 0.7 V diode drops, 324 V; three-phase, 1.41 × 400 = 564 V), 'ripple' (≈ I ÷ (f × C)), 'f' (the ripple frequency: 50, 100
                or 300 Hz), 'gap' (time between peaks, 1 ÷ f), 'Q' (charge the load takes between peaks, I × gap).
                Default none. The rule line's result lives here: show its readout with it.
     rule       a rule line above the scope, with this step's numbers put in (its result is a readout): 'half'
                (average = 0.318 × peak), 'full' (average = 0.637 × peak), 'avg3' (Vdc = 1.35 × VL), 'alpha' (Vdc = 1.35 × VL × cos α, cos α to three decimals: 1.000, 0.866, 0.500),
                'peak' (light load: single-phase DC ≈ peak − 2 diode drops = 325 − 1.4; three-phase DC ≈ 1.41 × VL),
                'ripple' (ripple ≈ I ÷ (f × C)), 'Q' (Q = I × t),
                'V' (ripple = Q ÷ C). While a question is open it shows the rule alone with "= ?", no numbers.
     triangle   'QIt' or 'QCV': the three-letter triangle on the right of the scope (the AC trace is then left out);
                cover: the letter he wants
     input      false leaves out the AC trace (a shorter picture). Default true.
     labels     false leaves out the bridge's D1 to D4 labels. Default true.
     open       a diode number, 1 to 4 (bridge only): that diode has gone open, so it never conducts. An open D1 or D4
                loses the positive half (only D2 and D3 conduct, on the negative half); an open D2 or D3 the negative
                half. The bridge then works as half-wave: the average is 0.318 of the peak, and with a capacitor it tops
                up once a cycle, so the ripple frequency is the supply's (50 Hz). While a question is open the bridge
                looks healthy; once answered, the open diode's leg is drawn broken with a gap, labelled "D4 open" in red.
     at         where the playhead rests in ms (0 to 40) while a question is open or motion is off (default 5, the
                first positive peak; 15 is the first negative peak)
     still      true: the playhead stays at `at` (a frozen moment). Default false: it sweeps.
     ask        what the open question asks, shown as "?" (all readouts show "?" too):
                'pair' (which diodes conduct: none lights, a "?" sits on the bridge; the playhead holds at `at`) |
                'avg' (the average line hides) | 'out' (the whole output trace hides) | 'ripple' | 'peak' | 'f' |
                'gap' | 'Q' (the rule line's result hides) | 'C' | 'alpha' | 'I' (that slider hides)
   Fitting a laptop (about 650 px): the picture is about 560 × 398 (less without the AC trace); with it show two
   controls and one row of readouts at most.
*/
const CANVAS = (function () {
  var PLAY = 10, TW = 40, DT = 0.05;   // the playhead crosses the 40 ms window in 10 s (drawing pace); samples every 0.05 ms
  var cfg, card, svg, art, anim, last = null;
  var C = {}, RO = {};
  var tcur = 5;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function polyline(pts) { return pts.map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function vfmt(v) { var a = Math.abs(v) < 0.5 ? 0 : v; return K.fmt(a, { decimals: 0 }) + ' V'; }
  function rfmt(v) { return K.fmt(v, { decimals: v < 10 ? 1 : 0 }) + ' V'; }
  function ufmt(uF) { return K.fmt(uF, { decimals: 0 }).replace(',', ' ') + ' µF'; }
  function askTag(g, x, y, w, text, h) {
    h = h || 36;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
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
    add(g, 'text', { class: 'ta', x: cx, y: ty - 14, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 32, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 54, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }

  // ================= the model =================
  function three(r) { return r === 'three' || r === 'thyristor'; }
  // The open diode (bridge only): the model's own key in a check, else the step's `open` key.
  function openOf(p) { var v = p.open != null ? +p.open : +(S().open || 0); return p.rect === 'bridge' && v >= 1 && v <= 4 ? v : 0; }
  function rippleF(r, op) { return r === 'half' || (r === 'bridge' && op) ? cfg.f : r === 'bridge' ? 2 * cfg.f : 6 * cfg.f; }
  function solve(p) {
    var r = p.rect, op = openOf(p), Vpk1 = cfg.V1 * Math.SQRT2, a = (+p.alpha) * Math.PI / 180, f = rippleF(r, op), Cf = (+p.C) * 1e-6, I = +p.I;
    var avg = r === 'half' || op ? 0.318 * Vpk1 : r === 'bridge' ? 0.637 * Vpk1 : r === 'three' ? 1.35 * cfg.VL : 1.35 * cfg.VL * Math.cos(a);
    if (p.cap && r !== 'thyristor') { var tr = traces(p), m = 0; tr.forEach(function (q) { m += q.v; }); avg = m / tr.length; }   // smoothed: the trace's own mean
    if (Math.abs(avg) < 1e-9) avg = 0;
    // Smoothed DC at light load: single-phase, the 325 V peak less the two diode drops (324 V); three-phase, 1.41 × VL (564 V).
    var peak = three(r) ? 1.41 * cfg.VL : Vpk1 - 2 * cfg.Vd;
    return { avg: avg, peak: peak, ripple: I / (f * Cf), f: f, gap: 1000 / f, Q: I / f };
  }
  // The phases (three-phase: line-to-neutral, peak VL × √2 ÷ √3) at t ms.
  function phases(t) {
    var w = 2 * Math.PI * cfg.f * t / 1000, pk = cfg.VL * Math.SQRT2 / Math.sqrt(3);
    return [pk * Math.sin(w), pk * Math.sin(w - 2 * Math.PI / 3), pk * Math.sin(w + 2 * Math.PI / 3)];
  }
  function hiLo(v) { var hi = 0, lo = 0; for (var k = 1; k < 3; k++) { if (v[k] > v[hi]) hi = k; if (v[k] < v[lo]) lo = k; } return [hi, lo]; }
  // The traces over the window: the rectifier's bare output, the load voltage and which switches conduct
  // (single-phase: D1..D4 as 1..4; three-phase: the top switch on line hi and the bottom one on line lo).
  function traces(p) {
    var r = p.rect, cap = !!p.cap && r !== 'thyristor', Cf = (+p.C) * 1e-6, I = +p.I, a = (+p.alpha) / 360 * 1000 / cfg.f, op = openOf(p);
    var Vpk1 = cfg.V1 * Math.SQRT2, w = 2 * Math.PI * cfg.f / 1000, out = [], vc = null, n0 = Math.round(1000 / cfg.f / DT);
    for (var k = -n0; k <= Math.round(TW / DT); k++) {
      var t = k * DT, bare, on = null;
      if (r === 'half' || r === 'bridge') {
        var vs = Vpk1 * Math.sin(w * t);
        if (r === 'half') { bare = Math.max(vs - cfg.Vd, 0); on = bare > 0 ? [1] : []; }
        else {
          bare = Math.max(Math.abs(vs) - 2 * cfg.Vd, 0);
          // An open D1 or D4 loses the positive half; an open D2 or D3 the negative half.
          if (op && (vs > 0) === (op === 1 || op === 4)) bare = 0;
          on = bare > 0 ? (vs > 0 ? [1, 4] : [2, 3]) : [];
        }
      } else {
        var hl = hiLo(phases(r === 'thyristor' ? t - a : t)), v = phases(t);
        bare = v[hl[0]] - v[hl[1]]; on = [hl[0], hl[1]];
      }
      var vout = bare;
      if (cap) {
        if (vc == null) vc = bare;
        vc = Math.max(0, vc - I / Cf * DT / 1000);
        if (bare >= vc) vc = bare; else on = [];
        vout = vc;
      }
      if (k >= 0) out.push({ t: t, bare: bare, v: vout, on: on, vs: r === 'half' || r === 'bridge' ? Vpk1 * Math.sin(w * t) : null });
    }
    return out;
  }

  // ================= the symbols =================
  // Lit parts carry a wide pale band in --k-fill1 drawn behind them (the halo group HG, the circuit's first child), with
  // the heavier --k-accent2 line on top. In the app --k-accent2 is the ink colour, so the band is what shows the current.
  var HG = null;
  function band(d) { if (HG) add(HG, 'path', { class: 'lith', d: d }); }
  function bandBox(x, y, w, h, rx) { if (HG) add(HG, 'rect', { class: 'lithf', x: r1(x), y: r1(y), width: r1(w), height: r1(h), rx: rx == null ? 10 : rx }); }
  function wire(g, d, lit) { add(g, 'path', { class: 'wire' + (lit ? ' on' : ''), d: d }); if (lit) band(d); }
  // A diode (or thyristor) on a vertical leg at x, centred on yc, pointing up (its cathode bar at the top).
  function diodeUp(g, x, yc, lit, thy) {
    var c = lit ? ' on' : '', h = 26, w = 28, yA = yc + h / 2, yK = yc - h / 2;
    if (lit) bandBox(x - 25, yc - 22, 50, 44);
    add(g, 'path', { class: 'symf' + c, d: 'M' + (x - w / 2) + ' ' + yA + 'L' + (x + w / 2) + ' ' + yA + 'L' + x + ' ' + yK + 'Z' });
    add(g, 'line', { class: 'sym' + c, x1: x - 16, y1: yK, x2: x + 16, y2: yK });
    if (thy) add(g, 'path', { class: 'lead', d: 'M' + (x + 6) + ' ' + (yK + 4) + 'L' + (x + 15) + ' ' + (yK - 6) + 'H' + (x + 22) });
  }

  // ================= drawing =================
  function drawCircuit(g, s, p, o, ask, at) {
    var r = p.rect, cap = !!p.cap && r !== 'thyristor', TOP = 36, BOT = 150, MID = 93, XR = 480, XC = 350;
    HG = add(g, 'g', {});
    var on = ask === 'pair' ? [] : at.on, legs = three(r) ? [120, 190, 260] : [120, 250];
    var dTop = (TOP + MID) / 2, dBot = (MID + BOT) / 2;
    // Where the current joins the + rail and leaves the − rail: the conducting diodes' legs, or (diodes off, the
    // capacitor feeding the load) the capacitor itself. Nothing lights while the question asks which diodes conduct.
    var xTop = null, xBot = null;
    if (on.length) {
      if (three(r)) { xTop = legs[on[0]]; xBot = legs[on[1]]; }
      else if (r === 'half') { xTop = legs[0]; xBot = legs[1]; }
      else { xTop = on.indexOf(1) >= 0 ? legs[0] : legs[1]; xBot = on.indexOf(3) >= 0 ? legs[0] : legs[1]; }
    } else if (cap && at.v > 1 && ask !== 'pair') { xTop = XC; xBot = XC; }
    var load = xTop != null, lit = load ? ' on' : '';
    // Rails and the load.
    var x0 = legs[0], xEnd = r === 'half' ? legs[1] : x0;
    if (load) {
      if (xTop > x0) wire(g, 'M' + x0 + ' ' + TOP + 'H' + xTop, false);
      wire(g, 'M' + xTop + ' ' + TOP + 'H' + XR + 'V' + (MID - 28), true);
      wire(g, 'M' + XR + ' ' + (MID + 28) + 'V' + BOT + 'H' + xBot, true);
      if (xBot > xEnd) wire(g, 'M' + xBot + ' ' + BOT + 'H' + xEnd, false);
    } else wire(g, 'M' + x0 + ' ' + TOP + 'H' + XR + 'V' + (MID - 28) + 'M' + XR + ' ' + (MID + 28) + 'V' + BOT + 'H' + xEnd, false);
    if (load) bandBox(XR - 17, MID - 34, 34, 68, 8);
    add(g, 'rect', { class: 'res' + lit, x: XR - 11, y: MID - 28, width: 22, height: 56 });
    add(g, 'text', { class: 't', x: XR + 20, y: MID - 2 }, 'load');
    add(g, 'text', { class: 'tm', x: XR + 20, y: MID + 18 }, num(p.I) + ' A');
    if (cap) {
      wire(g, 'M' + XC + ' ' + TOP + 'V' + (MID - 6) + 'M' + XC + ' ' + (MID + 6) + 'V' + BOT, load);
      if (load) bandBox(XC - 24, MID - 13, 48, 26, 8);
      add(g, 'line', { class: 'capp' + lit, x1: XC - 18, y1: MID - 6, x2: XC + 18, y2: MID - 6 });
      add(g, 'line', { class: 'capp' + lit, x1: XC - 18, y1: MID + 6, x2: XC + 18, y2: MID + 6 });
      add(g, 'text', { class: 'tb', x: XC - 24, y: MID - 8, 'text-anchor': 'end' }, '+');
      add(g, 'text', { class: 't', x: XC + 26, y: MID - 4 }, 'C');
      add(g, 'text', { class: 'tm', x: XC + 26, y: MID + 18 }, ufmt(p.C));
      add(g, 'circle', { class: 'node', cx: XC, cy: TOP, r: 3.6 });
      add(g, 'circle', { class: 'node', cx: XC, cy: BOT, r: 3.6 });
    }
    // The open diode, once the question is answered: its leg broken, with a gap and the label in red.
    var op = openOf(p), shown = op && !(card && card.asking()) ? op : 0;
    // The legs: a switch above and below each mid node (half-wave: the right leg is a plain wire to the − rail).
    // A conducting diode lights its own leg: from the mid node, through it, to its rail.
    legs.forEach(function (x, k) {
      var top = three(r) ? on.length && on[0] === k : on.indexOf(k === 0 ? 1 : 2) >= 0;
      var bot = three(r) ? on.length && on[1] === k : on.indexOf(k === 0 ? 3 : 4) >= 0;
      if (r === 'half' && k === 0) {
        wire(g, 'M' + x + ' ' + TOP + 'V' + (dTop - 13) + 'M' + x + ' ' + (dTop + 13) + 'V' + MID, top);
        diodeUp(g, x, dTop, top, false);
        return;
      }
      if (r === 'half' && k === 1) { wire(g, 'M' + x + ' ' + MID + 'V' + BOT, on.length > 0); add(g, 'circle', { class: 'node', cx: x, cy: BOT, r: 3.6 }); return; }
      var brTop = shown && (shown === 1 || shown === 2) && k === (shown === 1 ? 0 : 1), brBot = shown && (shown === 3 || shown === 4) && k === (shown === 3 ? 0 : 1);
      var outer = function (y0, y1, lt, broken) {   // the run from a diode to its rail, broken with a gap when that diode is open
        if (!broken) { wire(g, 'M' + x + ' ' + y0 + 'V' + y1, lt); return; }
        var ym = (y0 + y1) / 2, sg = y1 > y0 ? 1 : -1;
        wire(g, 'M' + x + ' ' + y0 + 'V' + r1(ym - 5 * sg) + 'M' + x + ' ' + r1(ym + 5 * sg) + 'V' + y1, false);
        add(g, 'line', { class: 'brk', x1: x - 10, y1: r1(ym - 5 * sg), x2: x + 10, y2: r1(ym - 5 * sg) });
        add(g, 'line', { class: 'brk', x1: x - 10, y1: r1(ym + 5 * sg), x2: x + 10, y2: r1(ym + 5 * sg) });
      };
      outer(dTop - 13, TOP, top, brTop);
      wire(g, 'M' + x + ' ' + (dTop + 13) + 'V' + MID, top);
      wire(g, 'M' + x + ' ' + MID + 'V' + (dBot - 13), bot);
      outer(dBot + 13, BOT, bot, brBot);
      diodeUp(g, x, dTop, top, r === 'thyristor');
      diodeUp(g, x, dBot, bot, r === 'thyristor');
      add(g, 'circle', { class: 'node', cx: x, cy: MID, r: 3.6 });
      if (k > 0) { add(g, 'circle', { class: 'node', cx: x, cy: TOP, r: 3.6 }); add(g, 'circle', { class: 'node', cx: x, cy: BOT, r: 3.6 }); }
    });
    // The supply.
    if (three(r)) {
      legs.forEach(function (x, k) {
        wire(g, 'M' + (x - 24) + ' ' + MID + 'H' + x, !!(on.length && (on[0] === k || on[1] === k)));
        add(g, 'circle', { class: 'term', cx: x - 26, cy: MID, r: 4 });
        add(g, 'text', { class: 'tb', x: x - 34, y: MID + 6, 'text-anchor': 'end' }, 'L' + (k + 1));
      });
      add(g, 'text', { class: 'tb', x: 14, y: 50 }, num(cfg.VL) + ' V');
      add(g, 'text', { class: 'tm', x: 14, y: 70 }, num(cfg.f) + ' Hz');
    } else {
      var sx = (legs[0] + legs[1]) / 2;
      wire(g, 'M' + legs[0] + ' ' + MID + 'H' + (sx - 17) + 'M' + (sx + 17) + ' ' + MID + 'H' + legs[1], on.length > 0);
      add(g, 'circle', { class: 'src', cx: sx, cy: MID, r: 17 });
      add(g, 'path', { class: 'sym', d: 'M' + (sx - 9) + ' ' + MID + 'c3 -9 6 -9 9 0s6 9 9 0' });
      if (ask === 'pair') askTag(g, sx, MID - 36, 52, '?', 32);
      else add(g, 'text', { class: 'tb', x: sx, y: MID - 34, 'text-anchor': 'middle' }, num(cfg.V1) + ' V');
      add(g, 'text', { class: 'tm', x: sx, y: MID + 42, 'text-anchor': 'middle' }, num(cfg.f) + ' Hz');
      if (s.labels !== false && r === 'bridge') {
        [['D1', legs[0], dTop, 'end', 1], ['D3', legs[0], dBot, 'end', 3], ['D2', legs[1], dTop, 'start', 2], ['D4', legs[1], dBot, 'start', 4]].forEach(function (d) {
          var bad = shown === d[4];
          add(g, 'text', { class: bad ? 'tw' : 'tn', x: d[1] + (d[3] === 'end' ? -20 : 20), y: d[2] + 6, 'text-anchor': d[3] }, d[0] + (bad ? ' open' : ''));
        });
      } else if (s.labels !== false && r === 'half') add(g, 'text', { class: 'tn', x: legs[0] - 20, y: dTop + 6, 'text-anchor': 'end' }, 'D1');
    }
  }
  function drawScope(g, s, p, o, ask, tr, y0) {
    var r = p.rect, thy = r === 'thyristor', tri = !!s.triangle, input = s.input !== false && !tri;
    var X0 = 80, X1 = tri ? 330 : 512, sx = function (t) { return X0 + t / TW * (X1 - X0); }, y = y0;
    var ac = function (q) { return q.vs != null ? [q.vs] : phases(q.t); };
    if (input) {   // the AC going in
      var IY0 = y, IY1 = y + 70, IZ = (IY0 + IY1) / 2, ia = 31, pk = three(r) ? cfg.VL * Math.SQRT2 / Math.sqrt(3) : cfg.V1 * Math.SQRT2;
      add(g, 'rect', { class: 'gbox', x: X0, y: IY0, width: X1 - X0, height: IY1 - IY0 });
      add(g, 'line', { class: 'axis', x1: X0, y1: IZ, x2: X1, y2: IZ });
      add(g, 'text', { class: 'ta', x: X0 - 10, y: IZ + 6, 'text-anchor': 'end' }, 'AC in');
      var n = three(r) ? 3 : 1;
      for (var k = 0; k < n; k++) {
        add(g, 'path', { class: k === 0 ? 'curve' : 'curve3', d: polyline(tr.filter(function (q, j) { return j % 4 === 0; }).map(function (q) { return [sx(q.t), IZ - ia * ac(q)[k] / pk]; })) });
      }
      if (n === 3) add(g, 'text', { class: 'tn halo', x: sx(2.2), y: IY0 + 18 }, 'L1');
      y = IY1 + 14;
    }
    // The load's voltage.
    var vmax = three(r) ? 600 : 350, OY0 = y, OY1 = y + (thy ? 120 : 100), OZ = thy ? (OY0 + OY1) / 2 : OY1 - 4;
    var sy = function (v) { return OZ - v / vmax * (thy ? (OY1 - OY0) / 2 - 4 : OY1 - OY0 - 8); };
    add(g, 'rect', { class: 'gbox', x: X0, y: OY0, width: X1 - X0, height: OY1 - OY0 });
    add(g, 'line', { class: 'axis', x1: X0, y1: OZ, x2: X1, y2: OZ });
    add(g, 'text', { class: 'ta', x: X0 - 10, y: (OY0 + OY1) / 2 - 4, 'text-anchor': 'end' }, 'load');
    add(g, 'text', { class: 'ta', x: X0 - 10, y: (OY0 + OY1) / 2 + 14, 'text-anchor': 'end' }, 'volts');
    var ticks = thy ? [-500, 0, 500] : three(r) ? [0, 300, 600] : [0, 300];
    ticks.forEach(function (v) {
      var yy = r1(sy(v));
      add(g, 'line', { class: 'tick', x1: X1, y1: yy, x2: X1 + 4, y2: yy });
      add(g, 'text', { class: 'ts', x: X1 + 7, y: yy + 5 }, num(v));
    });
    if (ask === 'out') askTag(g, (X0 + X1) / 2, (OY0 + OY1) / 2, 56, '?');
    else {
      if (p.cap && !thy) add(g, 'path', { class: 'faint', d: polyline(tr.filter(function (q, j) { return j % 4 === 0; }).map(function (q) { return [sx(q.t), sy(q.bare)]; })) });
      add(g, 'path', { class: 'curve2', d: polyline(tr.filter(function (q, j) { return j % 2 === 0; }).map(function (q) { return [sx(q.t), sy(q.v)]; })) });
    }
    // The average: by the mode's rule, or the trace's own mean with a capacitor.
    var avg = o.avg;
    if (ask !== 'avg' && ask !== 'out' && ask !== 'peak') {
      var ya = r1(sy(avg));
      add(g, 'line', { class: 'avg', x1: X0, y1: ya, x2: X1, y2: ya });
      add(g, 'text', { class: 'ts halo', x: X0 + 6, y: r1(ya + (avg > vmax * 0.8 ? 20 : -8)) }, 'average');
    } else if (ask === 'avg' || ask === 'peak') askTag(g, X0 + 40, OY0 + 24, 52, '?', 32);
    // The playhead.
    var held = !!card.asking() || !!s.still || quiet(), tp = held && s.at != null ? +s.at : tcur;
    if (ask !== 'out') {
      var xc = r1(sx(K.clamp(tp, 0, TW))), at = tr[Math.round(K.clamp(tp, 0, TW) / DT)];
      add(g, 'line', { class: 'cursor', x1: xc, y1: y0 - 2, x2: xc, y2: OY1 });
      add(g, 'circle', { class: 'opt', cx: xc, cy: r1(sy(at.v)), r: 5.5 });
    }
    if (tri) { drawTriangle(g, s, 450, y0 + 34); return Math.max(OY1, y0 + 34 + 126 + (s.cover ? 60 : 36)); }
    return OY1;
  }
  // Each rule with this step's numbers put in; its result lives in a readout (each number in one place).
  var RULES = {
    half: function (o, p) { return ['average = 0.318 × peak', ' = 0.318 × ' + num(cfg.V1 * Math.SQRT2)]; },
    full: function (o, p) { return ['average = 0.637 × peak', ' = 0.637 × ' + num(cfg.V1 * Math.SQRT2)]; },
    avg3: function (o, p) { return ['Vdc = 1.35 × VL', ' = 1.35 × ' + num(cfg.VL)]; },
    alpha: function (o, p) { return ['Vdc = 1.35 × VL × cos α', ' = 1.35 × ' + num(cfg.VL) + ' × ' + K.fmt(Math.cos(p.alpha * Math.PI / 180), { decimals: 3 })]; },
    peak: function (o, p) { return three(p.rect) ? ['DC ≈ 1.41 × V', ' = 1.41 × ' + num(cfg.VL)] : ['DC ≈ peak − 2 diode drops', ' = ' + num(cfg.V1 * Math.SQRT2) + ' − ' + num(2 * cfg.Vd)]; },
    ripple: function (o, p) { return ['ripple ≈ I ÷ (f × C)', ' = ' + num(p.I) + ' ÷ (' + num(o.f) + ' × ' + num(p.C * 1e-6) + ')']; },
    Q: function (o, p) { return ['Q = I × t', ' = ' + num(p.I) + ' × ' + num(o.gap / 1000)]; },
    V: function (o, p) { return ['ripple = Q ÷ C', ' = ' + num(o.Q) + ' ÷ ' + num(p.C * 1e-6)]; },
  };
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, o = last.o, tr = traces(p);
    var held = card.asking() || !!s.still || quiet(), tp = held && s.at != null ? +s.at : tcur;
    var at = tr[Math.round(K.clamp(tp, 0, TW) / DT)];
    while (art.firstChild) art.removeChild(art.firstChild);
    var g = add(art, 'g', {});
    drawCircuit(g, s, p, o, ask, at);
    var y = 176;
    if (s.rule && RULES[s.rule]) {
      var rl = RULES[s.rule](o, p), hide = !!ask;
      add(g, 'text', { class: 'trule', x: 280, y: 190, 'text-anchor': 'middle' }, rl[0] + (hide ? ' = ?' : rl[1]));
      y = 208;
    }
    var bottom = drawScope(g, s, p, o, ask, tr, y);
    svg.setAttribute('viewBox', '0 8 560 ' + Math.ceil(bottom + 6 - 8));
    var names = { half: 'one diode, a half-wave rectifier', bridge: 'a bridge of four diodes', three: 'a three-phase bridge of six diodes', thyristor: 'a three-phase bridge of six thyristors fired ' + num(p.alpha) + '° late' };
    svg.setAttribute('aria-label', 'An AC supply feeds a load through ' + names[p.rect] + (p.cap && p.rect !== 'thyristor' ? ', with a smoothing capacitor across the load' : '') +
      '. Below, a scope shows the AC going in and the voltage across the load over two cycles' + (ask ? '; part of it is the question.' : ', with a dashed line at its average.'));
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(p) {
    var s = S(), ask = askOf();
    var want = s.controls || (p.rect === 'thyristor' ? ['alpha'] : p.cap ? ['C'] : ['cap']);
    Object.keys(C).forEach(function (k) { vis(C[k], want.indexOf(k) >= 0 && k !== ask); });
    var rs = s.readouts || [], any = false;
    Object.keys(RO).forEach(function (k) { var on = rs.indexOf(k) >= 0; RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      C: deep({ min: 100, max: 10000, value: 1000 }, lesson.C),
      alpha: deep({ min: 0, max: 90, step: 5, value: 0 }, lesson.alpha),
      I: deep({ min: 0.5, max: 5, step: 0.5, value: 2 }, lesson.I),
      V1: lesson.V1 || 230, VL: lesson.VL || 400, f: lesson.f || 50, Vd: lesson.Vd != null ? lesson.Vd : 0.7,
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 8 560 392', width: '100%', role: 'img', 'aria-label': 'A rectifier' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    var E = [1, 2.2, 4.7], snaps = [];
    for (var d = 100; d <= 1e5; d *= 10) E.forEach(function (m) { var v = Math.round(m * d); if (v >= cfg.C.min && v <= cfg.C.max) snaps.push(v); });
    C.C = cfg.C.step ? K.control({ id: 'C', label: 'Capacitor C', min: cfg.C.min, max: cfg.C.max, step: cfg.C.step, value: cfg.C.value, fmt: ufmt, into: card.controls })
      : K.control({ id: 'C', label: 'Capacitor C', min: cfg.C.min, max: cfg.C.max, value: cfg.C.value, log: true, snap: snaps, fmt: ufmt, into: card.controls });
    C.alpha = K.control({ id: 'alpha', label: 'Firing angle α', min: cfg.alpha.min, max: cfg.alpha.max, step: cfg.alpha.step, value: cfg.alpha.value, fmt: function (v) { return K.fmt(v, { decimals: 0 }) + '°'; }, into: card.controls });
    C.I = K.control({ id: 'I', label: 'Load current I', min: cfg.I.min, max: cfg.I.max, step: cfg.I.step, value: cfg.I.value, fmt: function (v) { return K.fmt(v, { decimals: 1 }) + ' A'; }, into: card.controls });
    C.rect = K.choice({ id: 'rect', label: 'Rectifier', options: [{ value: 'half', label: '1 diode' }, { value: 'bridge', label: 'Bridge' }, { value: 'three', label: '3-phase' }, { value: 'thyristor', label: 'Thyristors' }], value: 'bridge', into: card.controls });
    C.cap = K.toggle({ id: 'cap', label: 'Smoothing capacitor in', value: false, into: card.controls });
    [['avg', 'Average DC', vfmt], ['peak', 'Smoothed DC, light load', vfmt], ['ripple', 'Ripple, I ÷ (f × C)', rfmt], ['f', 'Ripple frequency', function (v) { return K.fmt(v, { decimals: 0 }) + ' Hz'; }],
      ['gap', 'Time between peaks', function (v) { return K.fmt(v, { decimals: v < 10 ? 2 : 1 }) + ' ms'; }], ['Q', 'Charge between peaks', function (v) { return num(v) + ' C'; }]].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: x[2], into: card.readouts });
    });
    K.model(solve);
    anim = K.anim({
      button: false, into: card.controls,
      step: function (dt) {
        if (!last || card.asking() || S().still) return false;
        tcur += dt * TW / PLAY;
        if (tcur > TW) tcur -= TW;
        draw();
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      arrange(p);
      draw();
      if (!card.asking() && !S().still && !quiet() && !anim.playing()) anim.play();
    });

    // Known answers, worked by hand.
    var base = { rect: 'bridge', cap: false, C: 10000, alpha: 0, I: 2, open: 0 };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    var tr2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return traces(q); };
    K.check('230 V mains peaks at 325 V; one diode averages 0.318 × 325 = 103 V, a bridge 0.637 × 325 = 207 V', function () {
      return Math.abs(at2({ rect: 'half' }).avg - 103.4) < 0.1 && Math.abs(at2().avg - 207.2) < 0.1 && Math.abs(cfg.V1 * Math.SQRT2 - 325.3) < 0.05;
    });
    K.check('A three-phase bridge on 400 V averages 1.35 × 400 = 540 V (its bare bumps really do), and sits near 1.41 × 400 = 564 V smoothed at light load; thyristors at 60° give 270 V and at 90° nothing', function () {
      var t3 = tr2({ rect: 'three' }), m = 0; t3.slice(0, 400).forEach(function (q) { m += q.bare; }); m /= 400;
      var th = tr2({ rect: 'thyristor', alpha: 60 }), m2 = 0; th.slice(0, 400).forEach(function (q) { m2 += q.v; }); m2 /= 400;
      return K.near(at2({ rect: 'three' }).avg, 540, 1e-9) && Math.abs(m - 540.2) < 0.5 && K.near(at2({ rect: 'three' }).peak, 564, 1e-9) &&
        K.near(at2({ rect: 'thyristor', alpha: 60 }).avg, 270, 1e-6) && at2({ rect: 'thyristor', alpha: 90 }).avg === 0 && Math.abs(m2 - 270.1) < 1;
    });
    K.check('A bridge on 50 Hz ripples at 100 Hz: 2 A from 10 000 µF sags 2 ÷ (100 × 0.01) = 2 V (Q = 2 × 0.01 = 0.02 C); 1 A on 4700 µF about 2.1 V; doubling C halves it', function () {
      var a = at2(), b = at2({ I: 1, C: 4700 });
      return a.f === 100 && K.near(a.ripple, 2, 1e-9) && K.near(a.Q, 0.02, 1e-12) && Math.abs(b.ripple - 2.13) < 0.01 && K.near(at2({ C: 20000 }).ripple, 1, 1e-9) && at2({ rect: 'half' }).f === 50 && at2({ rect: 'three' }).f === 300;
    });
    K.check('On the negative half-cycle D2 and D3 carry the current, on the positive D1 and D4; one diode passes nothing on the negative half', function () {
      var b = tr2(), h = tr2({ rect: 'half' });
      return b[Math.round(15 / DT)].on.join() === '2,3' && b[Math.round(5 / DT)].on.join() === '1,4' && h[Math.round(15 / DT)].v === 0 && h[Math.round(5 / DT)].v > 300;
    });
    K.check('Smoothed, the trace sags no more than the ripple rule says (it errs a little high), the diodes conduct only near the peaks, and a 230 V bridge with 2 A on 10 000 µF reads about 323 V', function () {
      var t = tr2({ cap: true, C: 1000 }), lo = Infinity, hi = 0, onCount = 0;
      t.forEach(function (q) { lo = Math.min(lo, q.v); hi = Math.max(hi, q.v); if (q.on.length) onCount++; });
      return hi - lo > 0 && hi - lo <= at2({ C: 1000 }).ripple + 1e-6 && onCount < t.length * 0.25 && Math.abs(at2({ cap: true }).avg - 323) < 0.6;
    });
    K.check('With D4 open, a bridge passes only the negative half (D2 and D3): no output on the positive half, 0.318 × 325 = 103 V average bare, and smoothed it tops up once a cycle, so it ripples at 50 Hz and sags for 20 ms; a 230 V bridge smoothed at light load reads 325 − 1.4 = 324 V', function () {
      var b = tr2({ open: 4 }), sm = tr2({ open: 4, cap: true, C: 1000 }), tops = 0;
      for (var k = 1; k < sm.length; k++) if (sm[k].on.length && !sm[k - 1].on.length) tops++;
      return b[Math.round(5 / DT)].v === 0 && b[Math.round(15 / DT)].on.join() === '2,3' && Math.abs(at2({ open: 4 }).avg - 103.4) < 0.1 && at2({ open: 4 }).f === 50 &&
        tops === 2 && Math.abs(tr2({ open: 2 })[Math.round(15 / DT)].v) === 0 && Math.round(at2().peak) === 324 && at2().f === 100;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.C) return;
    ['C', 'alpha', 'I'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    C.rect.set(state.rect || 'bridge', true);
    C.cap.set(!!state.cap, true);
    tcur = state.at != null ? +state.at : 5;
    if (!quiet() && !state.still && !(card && card.asking())) Promise.resolve().then(function () { if (anim && !anim.playing()) anim.play(); });
  }

  return { mount: mount, show: show };
})();
