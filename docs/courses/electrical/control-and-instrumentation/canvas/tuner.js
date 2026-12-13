/* ===== The loop tuner: Module 14's canvas for lessons i3 to i6 (closed loops, step responses, PID and tuning) =====
   One simulated speed loop on a motor drive, seen four ways.
   'step' (i4 to i6): the motor's speed against time after the setpoint jumps from 0 to 1500 rpm at time zero (a dashed
   line). The controller is PID: P pushes on the error now (Kp), I on the error added up over time (Ki, per second), D
   against how fast the measured speed changes (Kd, in seconds; on the measured speed only, so the setpoint's jump
   gives it no kick, through a small filter of Td ÷ 10, where Td = Kd ÷ Kp). The drive and motor are a teaching model:
   three equal first-order lags in a row, each 1.1 s, unity gain (a steady demand gives an equal steady speed). So with
   P alone the speed settles at 1500 × Kp ÷ (1 + Kp), the swings hold steady at Kp = 8 (one swing about every 4.0 s)
   and grow above it; with I it settles on 1500 rpm. Marks read the curve: the final value, the steady-state error,
   10% and 90% of the final value (the rise time), the peak and the overshoot, the 5% band and the settling time, the
   time between two neighbouring peaks. A small loop diagram can sit above it.
   'blocks' (i3): a block diagram along the top, setpoint → circle (takes the feedback away: the error) → G (the
   controller, drive and motor) → speed, with H (the speed sensor) carrying the speed back, each arrow showing its value
   live; below, the speed against time after start-up, from one simple lag (no times marked). A switch opens the loop
   (the drive is then simply set for the setpoint) and a Load button adds a load that costs 200 rpm with the loop open:
   closed, it costs only 200 ÷ (1 + GH). 'nest' (i3): a loop inside a loop, folded one part per press. 'tank' (i5): a
   level loop on a tank emptied by a pump, P alone leaving the level high by push ÷ Kp, and I taking over.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is made:
     Kp: {min, max, step, value, label}  the P slider (default 0.5 to 5 in 0.1 steps, opening on 2, label 'Kp').
                                          i4: {min: 0.5, max: 8, value: 2, label: 'Gain K'}; i6: {min: 0.5, max: 10}
     Ki: {min, max, step, value}   the I slider, per second (default 0 to 1 in 0.05 steps, opening on 0)
     Kd: {min, max, step, value}   the D slider, in s (default 0 to 2 in 0.1 steps, opening on 0)
     G: {min, max, step, value}    the blocks view's G slider (default 1 to 100 in steps of 1, opening on 9)
     sp      the step's setpoint (default 1500); unit: the speed's unit (default 'rpm')
     tmax    the step graph's time axis in s (default 20; i5 30, i6 25); ymax: its top (default 2500)
     tau     each lag's time constant in s (default 1.1); N: the D filter's divisor (default 10: Td ÷ 10; 0: no filter)
     blocks: {sp, H, load}   the blocks view (default setpoint 1000 rpm, H = 1, a load costing 200 rpm open-loop)
     nest: {G1, H1, G2, H2}  the loop inside a loop (default inner G 4 and H 1, then a box of 10, outer H 0.5)
     tank: {Kp: {min, max, step, value}, need}   the tank's Kp slider in % of full speed per metre (default 25 to 200
             in steps of 25, opening on 50) and the extra pump speed the extra inflow needs, in % (default 10)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'step' (default) | 'blocks' | 'nest' | 'tank'
     Kp, Ki, Kd, G, Kt   the sliders on entering the step (left out: kept as they were)
     controls   what Dan may use (two sliders at most; any more listed are not shown):
                step: 'Kp', 'Ki', 'Kd', 'play' (a button that draws the response again from the jump);
                blocks: 'G', 'loop' (a toggle, Loop closed), 'load' (a button, Add load / Take the load off);
                nest: 'fold' (a button: fold the next part, then Start again); tank: 'Kt', 'inflow' (a toggle, Extra
                inflow), 'I' (a toggle, Add I). Default: ['Kp'], ['G', 'loop', 'load'], ['fold'], ['inflow', 'I'].
                A slider the open question needs is hidden until it is answered.
     marks      (step) any of 'final' (a dashed line at the final value, labelled), 'error' (a bracket from the final
                value up to the setpoint: the steady-state error, or "no error left"), 'rise' (dots at 10% and 90% of
                the final value, their times under the axis, a bracket: the rise time), 'peak' (a dot, its speed to the
                nearest 10 rpm), 'overshoot' (a bracket from the final value to the peak, in % of the final value),
                'band' (5% either side of the final value, shaded), 'settle' (a dashed line where it enters the band
                and stays; "never settles" when the swings hold or grow), 'period' (a bracket over two neighbouring
                peaks, the time between them) (default none)
     strip      (step) true, or the controller box's own name ('PID controller', 'gain K'): a small loop diagram over
                the graph, setpoint → circle → controller → drive and motor → speed, a sensor carrying it back
     ghost      (step) {Kp, Ki, Kd, label}: that response too, muted and dashed, with its label (to compare)
     loop       (blocks) 'closed' (default) | 'open': where the loop switch starts
     load       (blocks) true: the load starts on (it arrives halfway along the time axis)
     check      (blocks) true: the check round the loop written under the diagram: "G × error = 9 × 100 = 900 rpm"
     fold       (nest) 0 to 3: how many parts are folded on entering (default 0). Each fold's sum is written under it.
     inflow, I  (tank) true: the toggles start on. With inflow on and I off the level settles push ÷ Kp high (0.2 m at
                Kp 50 and 10%); with I on as well it comes back to the setpoint and I gives the whole push
     triangle   (tank) true: the push = Kp × error triangle beside the tank (three single values); cover: the one he
                wants ('error', 'push' or 'Kp'), hidden under a card, the rule left read out under it
     readouts   the card's readouts: (step) 'Ti' (Kp ÷ Ki, s) and 'Td' (Kd ÷ Kp, s); (blocks) 'cl' (the closed-loop
                gain G ÷ (1 + GH)) (default none)
     ask        what the open question asks; its place shows "?" and nothing else gives it away:
                step: 'curve' (the curve and its marks wait) | 'final' | 'error' | 'rise' | 'peak' | 'overshoot' |
                'settle' | 'period' | 'what' (the rise or settling mark shown, its name and value a "?", the band and the
                10%/90% labels hidden). blocks: 'speed' | 'error' | 'feedback' (each: every value but the setpoint
                waits, and the curve) | 'cl' (its readout). nest: 'whole' (the last box). tank: 'sag' (the level's
                error) | 'P' | 'I' (that push's value).
   The step response draws itself over about 3 s as the step opens (whole at once while a question is open, and when a
   slider moves); the blocks view's trace too, and again from the load when the load goes on.
   LABELS: every mark label (class 'h': the setpoint, final, error, 10%/90%, rise, peak, overshoot, band, settling,
   period, comparison and "load on" labels) sits on a plate of the card's background (a rect, class 'plate', drawn
   just behind it), so a curve, a bracket or the band passing behind never cuts the words. The "5% band" label sits
   at the band's right end, where the curve is flat: below the band when the final value is the setpoint (under the
   setpoint label, which then sits above the band), above it when a final label sits below the final line; with an error bracket on the right, it
   moves left of the bracket's label. The tank's level label ("0.40 m high") and its ? sit inside the tank, left of
   the double arrow, over the water, clear of the bars' labels. The blocks view's ? on its trace sits left of the
   "load on" line, so the two never overlap.
*/
const CANVAS = (function () {
  var PLAY = 3;   // seconds a trace takes to draw (drawing pace only)
  var cfg, card, svg, last = null, anim = null, crop = null, cropKey = '';
  var C = {}, RO = {}, cache = {}, cacheKeys = [];
  var CLK = { t: 1, from: 0 };            // how much of the time axis is drawn, 0 to 1, and where this draw started
  var NEST = { k: 0 };                    // parts folded
  var TANK = { e: 0, I: 0 };              // the tank's level error (m, + is high) and I's push (%)
  var BLK = { load: false };              // the blocks view's load

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf() { return S().view || 'step'; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function neg(s) { return String(s).replace('-', '−'); }
  function num(v) { return neg(String(+(+v).toPrecision(4))); }
  function thou(v) { return neg(String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')); }
  function secs(t) { return (t < 10 ? t.toFixed(1) : String(Math.round(t))) + ' s'; }

  // ---- the model: three equal lags, PID with D on the measured speed (filtered), solved by RK4 ----
  function simulate(Kp, Ki, Kd, tmax) {
    var key = [Kp, Ki, Kd, tmax, cfg.tau, cfg.N, cfg.sp].join('|');
    if (cache[key]) return cache[key];
    var tau = cfg.tau, r = cfg.sp, dt = 0.002, n = Math.round(tmax / dt), every = Math.round(0.05 / dt);
    var exact = !(cfg.N > 0), Tf = Kd > 0 && !exact ? Math.max((Kp > 0 ? Kd / Kp : 1) / cfg.N, 0.004) : 1;
    var x0 = 0, x1 = 0, x2 = 0, I = 0, yf = 0;
    var final = Ki > 0 ? r : r * Kp / (1 + Kp), band = 0.05 * Math.abs(final);
    function f(a0, a1, a2, aI, af) {
      var e = r - a2, D = Kd > 0 ? (exact ? -Kd * (a1 - a2) / tau : -Kd * (a2 - af) / Tf) : 0, u = Kp * e + Ki * aI + D;
      return [(u - a0) / tau, (a0 - a1) / tau, (a1 - a2) / tau, e, Kd > 0 && !exact ? (a2 - af) / Tf : 0];
    }
    var pts = [[0, 0]], t10 = null, t90 = null, peak = -Infinity, tpeak = 0, peaks = [], ts = 0, prev = [0, 0], prev2 = null;
    for (var k = 1; k <= n; k++) {
      var a = f(x0, x1, x2, I, yf);
      var b = f(x0 + dt / 2 * a[0], x1 + dt / 2 * a[1], x2 + dt / 2 * a[2], I + dt / 2 * a[3], yf + dt / 2 * a[4]);
      var c = f(x0 + dt / 2 * b[0], x1 + dt / 2 * b[1], x2 + dt / 2 * b[2], I + dt / 2 * b[3], yf + dt / 2 * b[4]);
      var d = f(x0 + dt * c[0], x1 + dt * c[1], x2 + dt * c[2], I + dt * c[3], yf + dt * c[4]);
      x0 += dt / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); x1 += dt / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
      x2 += dt / 6 * (a[2] + 2 * b[2] + 2 * c[2] + d[2]); I += dt / 6 * (a[3] + 2 * b[3] + 2 * c[3] + d[3]); yf += dt / 6 * (a[4] + 2 * b[4] + 2 * c[4] + d[4]);
      var t = k * dt, y = x2;
      if (!isFinite(y)) break;
      if (final > 0) {
        if (t10 == null && y >= 0.1 * final) t10 = prev[0] + (0.1 * final - prev[1]) / (y - prev[1]) * dt;
        if (t90 == null && y >= 0.9 * final) t90 = prev[0] + (0.9 * final - prev[1]) / (y - prev[1]) * dt;
      }
      if (y > peak) { peak = y; tpeak = t; }
      if (prev2 && prev[1] > prev2[1] && prev[1] >= y && prev[1] > final) peaks.push([prev[0], prev[1]]);
      if (Math.abs(y - final) > band) ts = t;
      prev2 = prev; prev = [t, y];
      if (k % every === 0) pts.push([t, y]);
    }
    // How it ends: settled inside the band, or swings that hold, grow or are still dying away.
    var amps = peaks.map(function (q) { return q[1] - final; }), trend = 'slow';
    if (amps.length >= 3) { var rto = amps[amps.length - 1] / amps[amps.length - 2]; trend = rto > 1.02 ? 'grows' : rto > 0.97 ? 'holds' : 'slow'; }
    var settled = final > 0 && ts < tmax - 0.5 && trend !== 'grows' && trend !== 'holds';
    var out = { pts: pts, final: final, t10: t10, t90: t90, peak: peak, tpeak: tpeak, peaks: peaks, ts: ts, settled: settled, trend: trend,
      over: final > 0 && peak > final * 1.005 ? (peak - final) / final * 100 : 0 };
    cache[key] = out; cacheKeys.push(key);
    if (cacheKeys.length > 12) delete cache[cacheKeys.shift()];
    return out;
  }
  // The blocks view: one lag (τ = 1 on a sketch time axis of 10), the load arriving at 5. Values at time t.
  var BT = 10, BL = 5, BR = 1.4;   // the sketch's time axis, when the load arrives, how fast the lag is
  function blocksAt(G, closed, load, t) {
    var b = cfg.blocks, r = b.sp, H = b.H, D = load ? b.load : 0;
    var k = closed ? 1 + G * H : 1, drive = closed ? G * r : r;   // the speed obeys y' = drive − D − k y (τ = 1)
    var y1 = drive / k, y;
    if (!load || t <= BL) y = y1 * (1 - Math.exp(-BR * k * t));
    else { var yL = y1 * (1 - Math.exp(-BR * k * BL)), y2 = (drive - D) / k; y = y2 + (yL - y2) * Math.exp(-BR * k * (t - BL)); }
    var e = closed ? r - H * y : r;
    return { y: y, e: e, ge: closed ? G * e : r, fb: H * y };
  }
  function blocksFinal(G, closed, load) { return blocksAt(G, closed, load, 60); }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var nn = K.svg(tag, attrs); if (text != null) nn.textContent = text; parent.appendChild(nn); return nn; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function ptsOf(l) { return l.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  function askTag(g, x, y, w, text, h) {
    h = h || 30;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function head(g, x, y, dx, dy) {   // an arrowhead at (x, y) pointing along (dx, dy)
    var s = 10, w = 5.5;
    add(g, 'path', { class: 'ahd', d: 'M' + r1(x) + ' ' + r1(y) + 'L' + r1(x - dx * s - dy * w) + ' ' + r1(y - dy * s + dx * w) + 'L' + r1(x - dx * s + dy * w) + ' ' + r1(y - dy * s - dx * w) + 'Z' });
  }
  function block(g, lab, x0, y0, w, h, text, cls) {
    add(g, 'rect', { class: 'blk', x: x0, y: y0, width: w, height: h, rx: 5 });
    if (text != null) add(lab, 'text', { class: cls || 'tb', x: r1(x0 + w / 2), y: r1(y0 + h / 2 + 6), 'text-anchor': 'middle' }, text);
  }
  function sumCircle(g, lab, x, y, r, signs) {   // the comparing circle: + on the left, − below
    add(g, 'circle', { class: 'sum', cx: x, cy: y, r: r });
    add(g, 'line', { class: 'wire', x1: x - r * 0.7, y1: y - r * 0.7, x2: x + r * 0.7, y2: y + r * 0.7 });
    add(g, 'line', { class: 'wire', x1: x - r * 0.7, y1: y + r * 0.7, x2: x + r * 0.7, y2: y - r * 0.7 });
    if (signs !== false) {
      add(lab, 'text', { class: 'sg', x: x - 8, y: y - r - 4, 'text-anchor': 'end' }, '+');
      add(lab, 'text', { class: 'sg', x: x - 10, y: y + r + 20, 'text-anchor': 'end' }, '−');
    }
  }
  // A curve's polylines inside the box (no clip-path: the self-test reads real ends).
  function clippedPolys(pp, y0, y1) {
    var lines = [], cur = [], prev = null;
    pp.forEach(function (q) {
      var inside = q[1] >= y0 && q[1] <= y1;
      if (prev && prev.inside !== inside) {
        var edge = inside ? (prev.q[1] < y0 ? y0 : y1) : (q[1] < y0 ? y0 : y1);
        var tt = (edge - prev.q[1]) / (q[1] - prev.q[1]), xe = prev.q[0] + tt * (q[0] - prev.q[0]);
        cur.push([xe, edge]);
        if (!inside) { lines.push(cur); cur = []; }
      }
      if (inside) cur.push(q);
      prev = { q: q, inside: inside };
    });
    if (cur.length) lines.push(cur);
    return lines.filter(function (l) { return l.length > 1; });
  }

  // ---- 'step': the step response ----
  function drawStep(g, lab, p, ask) {
    var s = S(), marks = s.marks || [], has = function (m) { return marks.indexOf(m) >= 0; };
    var Kp = +p.Kp, Ki = +p.Ki, Kd = +p.Kd, tmax = cfg.tmax, ymax = cfg.ymax, sp = cfg.sp, u = cfg.unit;
    var R = simulate(Kp, Ki, Kd, tmax);
    var top = 0;
    if (s.strip) { drawStrip(g, lab, typeof s.strip === 'string' ? s.strip : 'controller'); top = 118; }
    var GX0 = 84, GX1 = 530, GY0 = 46 + top, GY1 = GY0 + 232;
    var sx = function (t) { return GX0 + t / tmax * (GX1 - GX0); }, sy = function (v) { return GY1 - v / ymax * (GY1 - GY0); };
    add(g, 'rect', { class: 'gbox', x: GX0, y: GY0, width: GX1 - GX0, height: GY1 - GY0 });
    for (var v = 0; v <= ymax + 1e-9; v += 500) {
      if (v > 0) add(g, 'line', { class: 'grid', x1: GX0, y1: r1(sy(v)), x2: GX1, y2: r1(sy(v)) });
      add(lab, 'text', { class: 'tm', x: GX0 - 8, y: r1(sy(v) + 5), 'text-anchor': 'end' }, thou(v));
    }
    add(lab, 'text', { class: 'ta', x: GX0 - 8, y: GY0 - 14, 'text-anchor': 'end' }, u);
    for (var tt = 0; tt <= tmax + 1e-9; tt += 5) add(lab, 'text', { class: 'tm', x: r1(sx(tt)), y: GY1 + 22, 'text-anchor': 'middle' }, tt >= tmax - 1e-9 ? tmax + ' s' : String(tt));
    add(lab, 'text', { class: 'ta', x: GX0, y: GY0 - 14 }, 'speed against time');
    // The setpoint.
    add(g, 'line', { class: 'spl', x1: GX0, y1: r1(sy(sp)), x2: GX1, y2: r1(sy(sp)) });
    var bandOnSp = has('band') && ask !== 'curve' && ask !== 'what' && Math.abs(R.final - sp) <= 1;   // the label then clears the band
    add(lab, 'text', { class: 'tn h', x: GX1 - 6, y: r1((bandOnSp ? sy(sp * 1.05) : sy(sp)) - 8), 'text-anchor': 'end' }, 'setpoint ' + thou(sp) + ' ' + u);
    var hideAll = ask === 'curve', F = R.final;
    var hide = {
      final: ask === 'final' || ask === 'error', error: ask === 'error' || ask === 'final', over: ask === 'overshoot' || ask === 'peak' || ask === 'final',
      peak: ask === 'peak', rise: ask === 'rise', settle: ask === 'settle', period: ask === 'period',
    };
    var what = ask === 'what';
    // The band, under everything.
    if (has('band') && !what && !hideAll && F > 0) {
      add(g, 'rect', { class: 'band', x: GX0, y: r1(sy(F * 1.05)), width: GX1 - GX0, height: r1(sy(F * 0.95) - sy(F * 1.05)) });
      // At the band's right end, where the curve is flat: under the setpoint label when the final value is the
      // setpoint, else above the band (the final label sits under the final line); left of an error label.
      var onSp = Math.abs(F - sp) <= 1, bx2 = has('error') && !onSp ? sx(tmax * 0.62) : GX1 - 6;
      add(lab, 'text', { class: 'tm h', x: r1(bx2), y: r1(onSp ? sy(F * 0.95) + 20 : sy(F * 1.05) - 7), 'text-anchor': 'end' }, '5% band');
    }
    // A comparison curve.
    if (s.ghost && !hideAll) {
      var gh = s.ghost, GR = simulate(+gh.Kp, +(gh.Ki || 0), +(gh.Kd || 0), tmax);
      clippedPolys(GR.pts.map(function (q) { return [sx(q[0]), sy(q[1])]; }), GY0, GY1).forEach(function (l) { add(g, 'polyline', { class: 'ghost', points: ptsOf(l) }); });
      if (gh.label) {
        var gi = Math.round(GR.pts.length * 0.72), gq = GR.pts[gi] || GR.pts[GR.pts.length - 1];
        add(lab, 'text', { class: 'tm h', x: r1(sx(gq[0])), y: r1(K.clamp(sy(gq[1]) + 24, GY0 + 16, GY1 - 8)), 'text-anchor': 'middle' }, gh.label);
      }
    }
    if (hideAll) { askTag(lab, (GX0 + GX1) / 2, (GY0 + GY1) / 2 + 30, 56, '?', 34); return wordsStep(R, ask); }
    // The curve, as far as the clock has run.
    var upto = card.asking() || quiet() ? 1 : CLK.t, cut = R.pts.filter(function (q) { return q[0] <= upto * tmax + 1e-9; });
    clippedPolys(cut.map(function (q) { return [sx(q[0]), sy(q[1])]; }), GY0, GY1).forEach(function (l) { add(g, 'polyline', { class: 'curve', points: ptsOf(l) }); });
    if (upto < 1) return wordsStep(R, ask);
    // The final value and the error.
    if (has('final') && F > 0 && Math.abs(F - sp) > 1) {
      add(g, 'line', { class: 'fin', x1: GX0, y1: r1(sy(F)), x2: GX1, y2: r1(sy(F)) });
      add(lab, 'text', { class: 'tn h', x: GX1 - 6, y: r1(sy(F) + 22), 'text-anchor': 'end' }, 'final ' + (hide.final ? '?' : thou(F) + ' ' + u));
    }
    if (has('error')) {
      if (Math.abs(F - sp) > 1) {
        var ex = GX1 - 26, ya = sy(sp), yb = sy(F);
        add(g, 'line', { class: 'dim', x1: ex, y1: r1(ya + 3), x2: ex, y2: r1(yb - 3) });
        head(g, ex, ya + 1, 0, -1); head(g, ex, yb - 1, 0, 1);
        add(lab, 'text', { class: 'tb h', x: ex - 10, y: r1((ya + yb) / 2 + 6), 'text-anchor': 'end' }, 'error ' + (hide.error ? '?' : thou(sp - F) + ' ' + u));
      } else add(lab, 'text', { class: 'tb h', x: GX1 - 6, y: r1(sy(sp) + 26), 'text-anchor': 'end' }, hide.error ? 'error ?' : 'no error left');
    }
    // The rise: 10% and 90% of the final value.
    if (has('rise') && R.t10 != null && R.t90 != null) {
      var x10 = sx(R.t10), x90 = sx(R.t90), y10 = sy(0.1 * F), y90 = sy(0.9 * F), by = GY1 - 30;
      [[x10, y10], [x90, y90]].forEach(function (q) {
        add(g, 'line', { class: 'guide', x1: r1(q[0]), y1: r1(q[1]), x2: r1(q[0]), y2: GY1 });
        add(g, 'circle', { class: 'dot', cx: r1(q[0]), cy: r1(q[1]), r: 5.5 });
      });
      if (!what) {
        add(lab, 'text', { class: 'ta h', x: r1(x10 + 9), y: r1(y10 + 2) }, '10%');
        add(lab, 'text', { class: 'ta h', x: r1(x90 + 9), y: r1(y90 + 18) }, '90%');
      }
      add(lab, 'text', { class: 'tm', x: r1(x10 - 3), y: GY1 + 44, 'text-anchor': 'end' }, R.t10.toFixed(2) + ' s');
      add(lab, 'text', { class: 'tm', x: r1(x90 + 3), y: GY1 + 44 }, R.t90.toFixed(2) + ' s');
      add(g, 'line', { class: 'dim', x1: r1(x10), y1: by, x2: r1(x90), y2: by });
      add(g, 'line', { class: 'dim', x1: r1(x10), y1: by - 6, x2: r1(x10), y2: by + 6 });
      add(g, 'line', { class: 'dim', x1: r1(x90), y1: by - 6, x2: r1(x90), y2: by + 6 });
      if (what) askTag(lab, r1(x90 + 34), by, 44, '?', 28);
      else add(lab, 'text', { class: 'tb h', x: r1(x90 + 10), y: by + 6 }, 'rise ' + (hide.rise ? '?' : secs(R.t90 - R.t10)));
    }
    // The peak and the overshoot.
    if ((has('peak') || has('overshoot')) && R.over > 0) {
      var xp = sx(R.tpeak), yp = sy(Math.min(R.peak, ymax));
      var clipped = R.peak > ymax;
      if (!clipped) add(g, 'circle', { class: 'dot', cx: r1(xp), cy: r1(yp), r: 5.5 });
      if (has('peak')) add(lab, 'text', { class: 'tb h', x: r1(xp + 10), y: r1(Math.max(yp - 8, GY0 + 18)) }, 'peak ' + (hide.peak ? '?' : thou(Math.round(R.peak / 10) * 10) + ' ' + u));
      if (has('overshoot') && !clipped) {
        var ox = xp - 12, yf2 = sy(F);
        add(g, 'line', { class: 'dim', x1: r1(ox), y1: r1(yp + 3), x2: r1(ox), y2: r1(yf2 - 3) });
        head(g, ox, yp + 1, 0, -1); head(g, ox, yf2 - 1, 0, 1);
        if (!has('final')) add(g, 'line', { class: 'fin', x1: r1(ox - 30), y1: r1(yf2), x2: r1(ox + 30), y2: r1(yf2) });
        add(lab, 'text', { class: 'tb h', x: r1(xp + 12), y: r1(Math.max((yp + yf2) / 2 + 6, yp + 30)) }, (hide.over ? '?' : Math.round(R.over) + '%') + ' over');
      }
    } else if (has('overshoot') && R.over === 0 && R.t90 != null) {
      add(lab, 'text', { class: 'tb h', x: GX0 + 10, y: GY0 + 22 }, hide.over ? 'overshoot ?' : 'no overshoot');
    }
    // The settling time.
    if (has('settle')) {
      if (R.settled) {
        var xs = sx(R.ts);
        add(g, 'line', { class: 'setl', x1: r1(xs), y1: GY0, x2: r1(xs), y2: GY1 });
        if (what) askTag(lab, r1(xs + 30), GY1 - 12, 44, '?', 28);
        else add(lab, 'text', { class: 'tb h', x: r1(xs + 8), y: GY1 - 8 }, 'settles ' + (hide.settle ? '?' : secs(R.ts)));
      } else add(lab, 'text', { class: 'tb h', x: GX1 - 6, y: GY1 - 8, 'text-anchor': 'end' },
        hide.settle ? 'settles ?' : R.trend === 'holds' ? 'never settles: the swings hold' : R.trend === 'grows' ? 'never settles: the swings grow' : 'not settled by ' + tmax + ' s');
    }
    // Two neighbouring peaks.
    if (has('period') && R.peaks.length >= 2) {
      var pa = R.peaks[0], pb = R.peaks[1], xa = sx(pa[0]), xb = sx(pb[0]);
      var yy = Math.max(GY0 + 16, Math.min(sy(pa[1]), sy(pb[1])) - 18);
      [pa, pb].forEach(function (q) { var yq = sy(Math.min(q[1], ymax)); if (yq - yy > 8) add(g, 'line', { class: 'guide', x1: r1(sx(q[0])), y1: r1(yy + 6), x2: r1(sx(q[0])), y2: r1(yq - 4) }); });
      add(g, 'line', { class: 'dim', x1: r1(xa), y1: r1(yy), x2: r1(xb), y2: r1(yy) });
      add(g, 'line', { class: 'dim', x1: r1(xa), y1: r1(yy - 6), x2: r1(xa), y2: r1(yy + 6) });
      add(g, 'line', { class: 'dim', x1: r1(xb), y1: r1(yy - 6), x2: r1(xb), y2: r1(yy + 6) });
      if (hide.period) askTag(lab, r1((xa + xb) / 2), r1(yy + 22), 44, '?', 26);
      else add(lab, 'text', { class: 'tb h', x: r1((xa + xb) / 2), y: r1(yy + 24), 'text-anchor': 'middle' }, (pb[0] - pa[0]).toFixed(1) + ' s');
    }
    return wordsStep(R, ask);
  }
  function wordsStep(R, ask) {
    if (ask === 'curve') return 'The speed against time after the setpoint jumps to ' + thou(cfg.sp) + ' ' + cfg.unit + '; the curve is the question.';
    var w = 'The speed against time after the setpoint jumps from 0 to ' + thou(cfg.sp) + ' ' + cfg.unit + '. ';
    if (R.trend === 'holds') return w + 'It swings about the setpoint, and the swings never die away.';
    if (R.trend === 'grows') return w + 'It swings, and the swings grow.';
    return w + 'It climbs' + (R.over > 0 ? ', swings past' : '') + ' and settles' + (ask === 'final' || ask === 'error' ? '.' : ' at ' + thou(R.final) + ' ' + cfg.unit + '.');
  }
  // The small loop diagram over the step graph.
  function drawStrip(g, lab, name) {
    var y = 56, cx = 118;
    add(lab, 'text', { class: 'ta', x: 20, y: y - 14 }, 'setpoint');
    add(g, 'line', { class: 'wire', x1: 20, y1: y, x2: cx - 14, y2: y }); head(g, cx - 14, y, 1, 0);
    sumCircle(g, lab, cx, y, 14, false);
    add(g, 'line', { class: 'wire', x1: cx + 14, y1: y, x2: 156, y2: y }); head(g, 156, y, 1, 0);
    block(g, lab, 156, y - 20, 124, 40, name, 'tbs');
    add(g, 'line', { class: 'wire', x1: 280, y1: y, x2: 308, y2: y }); head(g, 308, y, 1, 0);
    block(g, lab, 308, y - 20, 136, 40, 'drive and motor', 'tbs');
    add(g, 'line', { class: 'wire', x1: 444, y1: y, x2: 540, y2: y }); head(g, 540, y, 1, 0);
    add(lab, 'text', { class: 'ta', x: 500, y: y - 14, 'text-anchor': 'middle' }, 'speed');
    add(g, 'circle', { class: 'nd', cx: 478, cy: y, r: 3.5 });
    add(g, 'path', { class: 'wire', d: 'M478 ' + y + 'V104H350M270 104H' + cx + 'V' + (y + 14) }); head(g, cx, y + 14, 0, -1);
    block(g, lab, 270, 88, 80, 32, 'sensor', 'tbs');
  }

  // ---- 'blocks': the block diagram and its trace ----
  function drawBlocks(g, lab, p, ask) {
    var b = cfg.blocks, G = +p.G, closed = !!p.loop, load = BLK.load, u = cfg.unit;
    var tnow = (card.asking() || quiet() ? 1 : CLK.t) * BT, v = tnow >= BT - 1e-9 ? blocksFinal(G, closed, load) : blocksAt(G, closed, load, tnow);
    var hideV = ask === 'speed' || ask === 'error' || ask === 'feedback' || ask === 'cl';
    var val = function (x) { return thou(x) + ' ' + u; };
    var Y = 84, cx = 126, FX = 470, YB = 160;
    // The setpoint in.
    add(lab, 'text', { class: 'ta', x: 8, y: Y - 34 }, 'setpoint');
    add(lab, 'text', { class: 'tb', x: 8, y: Y - 12 }, val(b.sp));
    var fx0 = closed ? 208 : 150, fx1 = fx0 + (closed ? 82 : 96);
    if (closed) {
      add(g, 'line', { class: 'wire', x1: 8, y1: Y, x2: cx - 16, y2: Y }); head(g, cx - 16, Y, 1, 0);
      sumCircle(g, lab, cx, Y, 16);
      add(g, 'line', { class: 'wire', x1: cx + 16, y1: Y, x2: fx0, y2: Y }); head(g, fx0, Y, 1, 0);
      add(lab, 'text', { class: 'ta', x: (cx + 16 + fx0) / 2, y: Y - 34, 'text-anchor': 'middle' }, 'error');
      add(lab, 'text', { class: 'tb', x: (cx + 16 + fx0) / 2, y: Y - 12, 'text-anchor': 'middle' }, hideV ? '?' : val(v.e));
      block(g, lab, fx0, Y - 24, fx1 - fx0, 48, 'G = ' + num(G), 'tbig');
      add(lab, 'text', { class: 'tm', x: (fx0 + fx1) / 2, y: Y + 46, 'text-anchor': 'middle' }, 'controller, drive, motor');
    } else {
      add(g, 'line', { class: 'wire', x1: 8, y1: Y, x2: fx0, y2: Y }); head(g, fx0, Y, 1, 0);
      block(g, lab, fx0, Y - 24, fx1 - fx0, 48, 'drive', 'tbig');
      add(lab, 'text', { class: 'tm', x: (fx0 + fx1) / 2, y: Y + 46, 'text-anchor': 'middle' }, 'set for ' + val(b.sp));
    }
    // The load: a second circle after G, taking its cost away.
    var lx = 388;
    if (load) {
      add(g, 'line', { class: 'wire', x1: fx1, y1: Y, x2: lx - 14, y2: Y }); head(g, lx - 14, Y, 1, 0);
      add(lab, 'text', { class: 'tb', x: (fx1 + lx - 14) / 2, y: Y - 12, 'text-anchor': 'middle' }, hideV ? '?' : val(v.ge));
      sumCircle(g, lab, lx, Y, 14, false);
      add(lab, 'text', { class: 'sg', x: lx + 18, y: Y - 18 }, '−');
      add(g, 'line', { class: 'wire', x1: lx, y1: Y - 44, x2: lx, y2: Y - 14 }); head(g, lx, Y - 14, 0, 1);
      add(lab, 'text', { class: 'tw', x: lx - 8, y: Y - 42, 'text-anchor': 'end' }, 'load ' + val(b.load));
      add(g, 'line', { class: 'wire', x1: lx + 14, y1: Y, x2: 540, y2: Y }); head(g, 540, Y, 1, 0);
    } else { add(g, 'line', { class: 'wire', x1: fx1, y1: Y, x2: 540, y2: Y }); head(g, 540, Y, 1, 0); }
    add(lab, 'text', { class: 'ta', x: 538, y: Y - 34, 'text-anchor': 'end' }, 'speed');
    add(lab, 'text', { class: 'tb', x: 538, y: Y - 12, 'text-anchor': 'end' }, hideV ? '?' : val(v.y));
    // The feedback: from the speed, through H, back to the circle; open, a switch cuts it.
    add(g, 'circle', { class: 'nd', cx: FX, cy: Y, r: 3.5 });
    var hx0 = 300, hx1 = 360, swx0 = 196, swx1 = 232;
    add(g, 'path', { class: 'wire', d: 'M' + FX + ' ' + Y + 'V' + YB + 'H' + hx1 + 'M' + hx0 + ' ' + YB + 'H' + swx1 + (closed ? 'M' + swx0 + ' ' + YB + 'H' + cx + 'V' + (Y + 16) : '') });
    head(g, hx1, YB, -1, 0);
    if (closed) head(g, cx, Y + 16, 0, -1);
    block(g, lab, hx0, YB - 20, hx1 - hx0, 40, 'H = ' + num(b.H), 'tbs');
    add(lab, 'text', { class: 'tm', x: (hx0 + hx1) / 2, y: YB + 38, 'text-anchor': 'middle' }, 'speed sensor');
    add(g, 'circle', { class: 'term', cx: swx0, cy: YB, r: 3.5 }); add(g, 'circle', { class: 'term', cx: swx1, cy: YB, r: 3.5 });
    add(g, 'line', { class: 'wire', x1: swx1, y1: YB, x2: closed ? swx0 : swx0 + 6, y2: closed ? YB : YB - 22 });
    add(lab, 'text', { class: closed ? 'tm' : 'tw', x: (swx0 + swx1) / 2, y: YB + 38, 'text-anchor': 'middle' }, closed ? 'loop closed' : 'loop open');
    if (closed) {
      add(lab, 'text', { class: 'ta', x: 410, y: YB - 34, 'text-anchor': 'middle' }, 'feedback');
      add(lab, 'text', { class: 'tb', x: 410, y: YB - 12, 'text-anchor': 'middle' }, hideV ? '?' : val(v.fb));
    }
    // The check round the loop.
    if (S().check && closed && !hideV) add(lab, 'text', { class: 'tn', x: 280, y: YB + 66, 'text-anchor': 'middle' }, 'check: G × error = ' + num(G) + ' × ' + thou(v.e) + ' = ' + val(G * v.e));
    // The trace: speed against time, no times marked.
    var GX0 = 84, GX1 = 530, GY0 = YB + (S().check ? 92 : 66), GY1 = GY0 + 112, ymax = Math.max(1200, b.sp * 1.2);
    var sx = function (t) { return GX0 + t / BT * (GX1 - GX0); }, sy = function (x) { return GY1 - x / ymax * (GY1 - GY0); };
    add(g, 'rect', { class: 'gbox', x: GX0, y: GY0, width: GX1 - GX0, height: GY1 - GY0 });
    [0, b.sp / 2, b.sp].forEach(function (x) { add(lab, 'text', { class: 'tm', x: GX0 - 8, y: r1(sy(x) + 5), 'text-anchor': 'end' }, thou(x)); });
    add(lab, 'text', { class: 'ta', x: GX0 - 8, y: GY0 - 12, 'text-anchor': 'end' }, u);
    add(lab, 'text', { class: 'tm', x: (GX0 + GX1) / 2, y: GY1 + 22, 'text-anchor': 'middle' }, 'time');
    add(g, 'line', { class: 'spl', x1: GX0, y1: r1(sy(b.sp)), x2: GX1, y2: r1(sy(b.sp)) });
    add(lab, 'text', { class: 'tn h', x: GX0 + 8, y: r1(sy(b.sp) - 8) }, 'setpoint');
    if (load) {
      add(g, 'line', { class: 'guide', x1: r1(sx(BL)), y1: GY0, x2: r1(sx(BL)), y2: GY1 });
      add(lab, 'text', { class: 'tw h', x: r1(sx(BL) + 6), y: GY1 - 10 }, 'load on');
    }
    if (hideV) askTag(lab, GX0 + (GX1 - GX0) * 0.3, (GY0 + GY1) / 2 + 20, 56, '?', 32);   // left of the "load on" line and label
    else {
      var pp = [];
      for (var k = 0; k <= 300; k++) { var t = BT * k / 300; if (t > tnow + 1e-9) break; pp.push([sx(t), sy(blocksAt(G, closed, load, t).y)]); }
      if (pp.length > 1) add(g, 'polyline', { class: 'curve', points: ptsOf(pp) });
    }
    return 'A block diagram of a speed loop, ' + (closed ? 'closed: the setpoint, a circle taking away the feedback, G = ' + num(G) + ', the speed, and the speed sensor H = ' + num(b.H) + ' carrying it back' : 'open: the drive simply set for ' + val(b.sp) + ', the feedback cut') +
      (load ? ', with a load costing ' + val(b.load) : '') + '. ' + (hideV ? 'The values are the question.' : 'The speed ' + (tnow >= BT - 1e-9 ? 'settles at ' : 'is at ') + val(v.y) + '.');
  }

  // ---- 'nest': a loop inside a loop, folded one part at a time ----
  function drawNest(g, lab, ask) {
    var nz = cfg.nest, k = NEST.k, Y = 80;
    var inner = nz.G1 / (1 + nz.G1 * nz.H1), fwd = inner * nz.G2, whole = fwd / (1 + fwd * nz.H2);
    add(lab, 'text', { class: 'ta', x: 16, y: Y - 18 }, 'in');
    add(lab, 'text', { class: 'ta', x: 540, y: Y - 18, 'text-anchor': 'end' }, 'out');
    if (k >= 3) {
      add(g, 'line', { class: 'wire', x1: 16, y1: Y, x2: 230, y2: Y }); head(g, 230, Y, 1, 0);
      if (ask === 'whole') { add(g, 'rect', { class: 'blk', x: 230, y: Y - 24, width: 100, height: 48, rx: 5 }); askTag(lab, 280, Y, 60, '?', 32); }
      else block(g, lab, 230, Y - 24, 100, 48, num(whole), 'tbig');
      add(g, 'line', { class: 'wire', x1: 330, y1: Y, x2: 540, y2: Y }); head(g, 540, Y, 1, 0);
    } else {
      var ox = 60, OY = 196;
      add(g, 'line', { class: 'wire', x1: 16, y1: Y, x2: ox - 14, y2: Y }); head(g, ox - 14, Y, 1, 0);
      sumCircle(g, lab, ox, Y, 14);
      var x = ox + 14;
      if (k === 0) {
        var ix = 130;
        add(g, 'line', { class: 'wire', x1: x, y1: Y, x2: ix - 14, y2: Y }); head(g, ix - 14, Y, 1, 0);
        sumCircle(g, lab, ix, Y, 14);
        add(g, 'line', { class: 'wire', x1: ix + 14, y1: Y, x2: 176, y2: Y }); head(g, 176, Y, 1, 0);
        block(g, lab, 176, Y - 22, 64, 44, num(nz.G1), 'tbig');
        add(g, 'circle', { class: 'nd', cx: 268, cy: Y, r: 3.5 });
        add(g, 'path', { class: 'wire', d: 'M240 ' + Y + 'H300M268 ' + Y + 'V140H238M178 140H' + ix + 'V' + (Y + 14) });
        head(g, 238, 140, -1, 0); head(g, ix, Y + 14, 0, -1);
        block(g, lab, 178, 122, 60, 36, num(nz.H1), 'tbs');
        add(lab, 'text', { class: 'tm', x: 282, y: 146 }, 'inner loop');
        x = 300;
      } else if (k === 1) {
        add(g, 'line', { class: 'wire', x1: x, y1: Y, x2: 150, y2: Y }); head(g, 150, Y, 1, 0);
        block(g, lab, 150, Y - 22, 90, 44, num(inner), 'tbig');
        add(g, 'line', { class: 'wire', x1: 240, y1: Y, x2: 300, y2: Y });
        x = 300;
      }
      if (k <= 1) {
        head(g, 300, Y, 1, 0);
        block(g, lab, 300, Y - 22, 64, 44, num(nz.G2), 'tbig');
        x = 364;
      } else {
        add(g, 'line', { class: 'wire', x1: x, y1: Y, x2: 200, y2: Y }); head(g, 200, Y, 1, 0);
        block(g, lab, 200, Y - 22, 90, 44, num(fwd), 'tbig');
        add(g, 'line', { class: 'wire', x1: 290, y1: Y, x2: 364, y2: Y });
        x = 364;
      }
      add(g, 'circle', { class: 'nd', cx: 430, cy: Y, r: 3.5 });
      add(g, 'line', { class: 'wire', x1: x, y1: Y, x2: 540, y2: Y }); head(g, 540, Y, 1, 0);
      add(g, 'path', { class: 'wire', d: 'M430 ' + Y + 'V' + OY + 'H290M230 ' + OY + 'H' + ox + 'V' + (Y + 14) });
      head(g, 290, OY, -1, 0); head(g, ox, Y + 14, 0, -1);
      block(g, lab, 230, OY - 18, 60, 36, num(nz.H2), 'tbs');
      add(lab, 'text', { class: 'tm', x: 260, y: OY + 40, 'text-anchor': 'middle' }, 'outer loop');
    }
    // The sums done so far.
    var lines = ['1. Fold the inner loop: ' + num(nz.G1) + ' ÷ (1 + ' + num(nz.G1) + ' × ' + num(nz.H1) + ') = ' + num(inner),
      '2. Multiply the boxes in a row: ' + num(inner) + ' × ' + num(nz.G2) + ' = ' + num(fwd),
      '3. Fold the outer loop: ' + num(fwd) + ' ÷ (1 + ' + num(fwd) + ' × ' + num(nz.H2) + ') = ' + num(whole)];
    var ly = k >= 3 ? 150 : 270;
    for (var i = 0; i < k; i++) {
      if (i === 2 && ask === 'whole') continue;
      add(lab, 'text', { class: 'tn', x: 24, y: ly + i * 28 }, lines[i]);
    }
    return 'A loop inside a loop: ' + ['nothing folded yet', 'the inner loop folded into one box of ' + num(inner), 'the boxes in a row multiplied into ' + num(fwd), ask === 'whole' ? 'everything folded into one box, its gain the question' : 'everything folded into one box of ' + num(whole)][Math.min(k, 3)] + '.';
  }

  // ---- 'tank': a level loop, P alone and then I ----
  function tankTarget(p) {   // where the level settles: (error in m, I's push in %)
    var need = p.inflow ? cfg.tank.need : 0, Kt = +p.Kt;
    return p.I ? { e: 0, I: need } : { e: need / Kt, I: 0 };
  }
  var MPU = 200;   // drawing units per metre (a sketch: the tank's depth is not to scale)
  function drawTank(g, lab, p, ask) {
    var s = S(), Kt = +p.Kt, need = p.inflow ? cfg.tank.need : 0;
    var e = TANK.e, Ip = p.I ? TANK.I : 0, P = Kt * e;
    var TX0 = 50, TX1 = 230, TB = 330, YS = 210, yl = YS - e * MPU;
    // Water, then the tank's walls over it.
    add(g, 'rect', { class: 'water', x: TX0, y: r1(yl), width: TX1 - TX0, height: r1(TB - yl) });
    add(g, 'path', { class: 'tank', d: 'M' + TX0 + ' 70V' + TB + 'H' + TX1 + 'V70' });
    add(g, 'line', { class: 'spl', x1: TX0 - 8, y1: YS, x2: TX1 + 8, y2: YS });
    add(lab, 'text', { class: 'tn', x: TX0 + 8, y: YS + 22 }, 'setpoint');
    // The inflow, and the extra inflow.
    add(g, 'path', { class: 'pipe', d: 'M20 46H96V80' });
    head(g, 96, 96, 0, 1);
    add(lab, 'text', { class: 'ta', x: 110, y: 52 }, p.inflow ? 'inflow, plus extra' : 'inflow');
    // The outlet pump: a circle with its triangle.
    add(g, 'path', { class: 'pipe', d: 'M' + TX1 + ' 312H262M294 312H316' });
    add(g, 'circle', { class: 'pump', cx: 278, cy: 312, r: 16 });
    add(g, 'path', { class: 'solid', d: 'M271 302L289 312L271 322Z' });
    head(g, 330, 312, 1, 0);
    add(lab, 'text', { class: 'tm', x: 278, y: 348, 'text-anchor': 'middle' }, 'pump');
    // How far off the level is.
    if (Math.abs(e) * MPU > 4) {
      var bx = TX1 - 24;
      add(g, 'line', { class: 'dim', x1: bx, y1: r1(yl + 2), x2: bx, y2: YS - 2 });
      head(g, bx, yl + 1, 0, -1); head(g, bx, YS - 1, 0, 1);
    }
    // Inside the tank, left of the double arrow, over the water: clear of the bars' labels on the right.
    var lx2 = TX1 - 32, ly2 = Math.min((yl + YS) / 2, YS - 14);
    if (ask === 'sag') askTag(lab, lx2 - 28, r1(ly2), 56, '?', 28);
    else add(lab, 'text', { class: 'tb', x: lx2, y: r1(ly2 + 6), 'text-anchor': 'end' }, Math.abs(e) < 0.0005 ? 'on the setpoint' : e.toFixed(2) + ' m ' + (e > 0 ? 'high' : 'low'));
    // The pump's extra speed: P's push and I's push.
    var BX = 330, BW = 180, scale = BW / 20;
    add(lab, 'text', { class: 'ta', x: BX, y: 84 }, 'the pump\'s extra speed');
    [['P', 'P: Kp × error', P, 'barP', ask === 'P'], ['I', 'I: the running total', Ip, 'barI', ask === 'I']].forEach(function (rw, i) {
      var yy = 112 + i * 54;
      add(lab, 'text', { class: 't', x: BX, y: yy }, rw[1]);
      add(g, 'rect', { class: 'track', x: BX, y: yy + 8, width: BW, height: 16, rx: 3 });
      var w = K.clamp(rw[2] * scale, 0, BW);
      if (w > 0.5) add(g, 'rect', { class: rw[3], x: BX, y: yy + 8, width: r1(w), height: 16, rx: 3 });
      if (rw[4]) askTag(lab, BX + BW + 2, yy - 4, 44, '?', 26);
      else add(lab, 'text', { class: 'tb', x: BX + BW, y: yy, 'text-anchor': 'end' }, Math.round(rw[2]) + '%');
    });
    if (need > 0) {
      var nx = BX + need * scale;
      [116, 170].forEach(function (yy) { add(g, 'line', { class: 'need', x1: r1(nx), y1: yy, x2: r1(nx), y2: yy + 24 }); });
      add(lab, 'text', { class: 'tm', x: r1(nx), y: 214, 'text-anchor': 'middle' }, 'needed ' + num(need) + '%');
    }
    if (s.triangle) drawTriangle(g, lab, ['push', 'Kp', 'error'], s.cover);
    return 'A tank emptied by a pump, its level held by a level loop. ' + (need > 0 ? 'Extra water flows in, so the pump must run ' + num(need) + '% faster. ' : 'No extra inflow. ') +
      (ask === 'sag' ? 'How far the level sits off the setpoint is the question.' : Math.abs(e) < 0.0005 ? 'The level is on the setpoint.' : 'The level sits ' + e.toFixed(2) + ' m ' + (e > 0 ? 'high' : 'low') + '.') +
      (p.I ? ' I is switched on.' : ' P alone.');
  }
  // The rule's triangle (CLAUDE.md): three single values, top first; the covered one under a card, the rule left below.
  function drawTriangle(g, lab, L3, cov) {
    var cx = 440, ty = 236, w = 150, h = 112, mid = ty + h * 0.52, bot = ty + h;
    var top = L3[0], lf = L3[1], rt = L3[2];
    cov = L3.indexOf(cov) >= 0 ? cov : '';
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 10]; spots[lf] = [cx - w * 0.2, bot - 16]; spots[rt] = [cx + w * 0.2, bot - 16];
    [top, lf, rt].forEach(function (k2) {
      var at = spots[k2];
      if (k2 === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - 26), y: r1(at[1] - 20), width: 52, height: 26, rx: 6 });
      else add(lab, 'text', { class: 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k2);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    add(lab, 'text', { class: 'trule', x: cx, y: bot + 30, 'text-anchor': 'middle' }, rule);
  }

  function draw() {
    if (!svg || !last) return;
    var p = last.p, ask = askOf(), view = viewOf();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {}), g = add(root, 'g', {}), lab = add(root, 'g', {});
    var words = view === 'blocks' ? drawBlocks(g, lab, p, ask) : view === 'nest' ? drawNest(g, lab, ask) : view === 'tank' ? drawTank(g, lab, p, ask) : drawStep(g, lab, p, ask);
    plates(lab);
    svg.setAttribute('aria-label', words);
    fitView(root, view);
  }
  // A plate of the card's background behind each mark label, so no curve or bracket runs through its words.
  function plates(lab) {
    Array.prototype.forEach.call(lab.querySelectorAll('text.h'), function (t) {
      var b = null;
      try { b = t.getBBox(); } catch (e) { b = null; }
      if (!b || b.width < 1) return;
      lab.insertBefore(K.svg('rect', { class: 'plate', x: r1(b.x - 3), y: r1(b.y - 1), width: r1(b.width + 6), height: r1(b.height + 2), rx: 3 }), t);
    });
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
    var s = S(), ask = askOf(), view = viewOf();
    var dflt = { step: ['Kp'], blocks: ['G', 'loop', 'load'], nest: ['fold'], tank: ['inflow', 'I'] }[view] || [];
    var want = s.controls || dflt, sliders = 0;
    var slider = function (id, ok) { var on = want.indexOf(id) >= 0 && ok && sliders < 2; if (on) sliders++; vis(C[id], on); };
    var stepAsk = ['curve', 'final', 'error', 'rise', 'peak', 'overshoot', 'settle', 'period', 'what'].indexOf(ask) >= 0;
    slider('Kp', view === 'step' && !stepAsk); slider('Ki', view === 'step' && !stepAsk); slider('Kd', view === 'step' && !stepAsk);
    slider('G', view === 'blocks' && !ask);
    slider('Kt', view === 'tank' && ask !== 'sag' && ask !== 'P');
    vis(C.loop, want.indexOf('loop') >= 0 && view === 'blocks');
    vis(C.load, want.indexOf('load') >= 0 && view === 'blocks');
    vis(C.fold, want.indexOf('fold') >= 0 && view === 'nest');
    vis(C.inflow, want.indexOf('inflow') >= 0 && view === 'tank');
    vis(C.I, want.indexOf('I') >= 0 && view === 'tank');
    vis(C.play, want.indexOf('play') >= 0 && view === 'step');
    var ro = s.readouts || [], any = false;
    Object.keys(RO).forEach(function (k) {
      var on = ro.indexOf(k) >= 0 && (k === 'cl' ? view === 'blocks' && !!(last && last.p.loop) : view === 'step');
      RO[k].el.style.display = on ? '' : 'none'; any = any || on;
    });
    card.readouts.style.display = any ? '' : 'none';
    C.load.setLabel(BLK.load ? 'Take the load off' : 'Add load');
    C.fold.setLabel(NEST.k >= 3 ? 'Start again' : 'Fold the next part');
  }
  function startClock(from) {   // draw the trace again from `from` (0 to 1) over the rest of PLAY seconds
    if (card.asking() || quiet()) { CLK.t = 1; return; }
    CLK.t = from; CLK.from = from;
    if (anim && !anim.playing()) anim.play();
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      Kp: deep({ min: 0.5, max: 5, step: 0.1, value: 2, label: 'Kp' }, lesson.Kp),
      Ki: deep({ min: 0, max: 1, step: 0.05, value: 0 }, lesson.Ki),
      Kd: deep({ min: 0, max: 2, step: 0.1, value: 0 }, lesson.Kd),
      G: deep({ min: 1, max: 100, step: 1, value: 9 }, lesson.G),
      sp: lesson.sp || 1500, unit: lesson.unit || 'rpm', tmax: lesson.tmax || 20, ymax: lesson.ymax || 2500,
      tau: lesson.tau || 1.1, N: lesson.N != null ? +lesson.N : 10,
      blocks: deep({ sp: 1000, H: 1, load: 200 }, lesson.blocks),
      nest: deep({ G1: 4, H1: 1, G2: 10, H2: 0.5 }, lesson.nest),
      tank: deep({ Kp: { min: 25, max: 200, step: 25, value: 50 }, need: 10 }, lesson.tank),
    };
    cfg.tank.Kp = deep({ min: 25, max: 200, step: 25, value: 50 }, cfg.tank.Kp);
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A speed loop' });
    card.fig.appendChild(svg);
    var one = function (v) { return num(v); };
    C.Kp = K.control({ id: 'Kp', label: cfg.Kp.label, min: cfg.Kp.min, max: cfg.Kp.max, step: cfg.Kp.step, value: cfg.Kp.value, fmt: one, snap: [8].filter(function (x) { return x <= cfg.Kp.max; }), into: card.controls });
    C.Ki = K.control({ id: 'Ki', label: 'Ki, per second', min: cfg.Ki.min, max: cfg.Ki.max, step: cfg.Ki.step, value: cfg.Ki.value, fmt: function (v) { return num(v) + ' /s'; }, into: card.controls });
    C.Kd = K.control({ id: 'Kd', label: 'Kd, in seconds', min: cfg.Kd.min, max: cfg.Kd.max, step: cfg.Kd.step, value: cfg.Kd.value, fmt: function (v) { return num(v) + ' s'; }, into: card.controls });
    C.G = K.control({ id: 'G', label: 'Forward gain G', min: cfg.G.min, max: cfg.G.max, step: cfg.G.step, value: cfg.G.value, fmt: one, into: card.controls });
    C.Kt = K.control({ id: 'Kt', label: 'Kp, % of full speed per metre', min: cfg.tank.Kp.min, max: cfg.tank.Kp.max, step: cfg.tank.Kp.step, value: cfg.tank.Kp.value, fmt: function (v) { return num(v) + '% per m'; }, into: card.controls });
    C.loop = K.toggle({ id: 'loop', label: 'Loop closed', value: true, into: card.controls });
    C.inflow = K.toggle({ id: 'inflow', label: 'Extra inflow', value: false, into: card.controls });
    C.I = K.toggle({ id: 'I', label: 'Add I', value: false, into: card.controls });
    C.load = K.button({ label: 'Add load', secondary: true, into: card.controls, press: function () {
      if (card.asking()) return;
      BLK.load = !BLK.load;
      if (BLK.load) startClock(BL / BT); else CLK.t = 1;
    } });
    C.fold = K.button({ label: 'Fold the next part', secondary: true, into: card.controls, press: function () { if (card.asking()) return; NEST.k = NEST.k >= 3 ? 0 : NEST.k + 1; } });
    C.play = K.button({ label: 'Step the setpoint again', secondary: true, into: card.controls, press: function () { if (!card.asking()) startClock(0); } });
    RO.Ti = K.readout({ id: 'Ti', label: 'Integral time Ti', fmt: function (v) { return v > 0 ? num(+v.toPrecision(3)) + ' s' : 'off'; }, into: card.readouts });
    RO.Td = K.readout({ id: 'Td', label: 'Derivative time Td', fmt: function (v) { return num(+v.toPrecision(3)) + ' s'; }, into: card.readouts });
    RO.cl = K.readout({ id: 'cl', label: 'Closed-loop gain G ÷ (1 + GH)', fmt: function (v) { return v.toFixed(2); }, into: card.readouts });
    // A readout the step does not show reads 0, so no label elsewhere ever echoes it.
    K.model(function (p) {
      var ro = S().readouts || [], on = function (k) { return ro.indexOf(k) >= 0; };
      return { Ti: on('Ti') && +p.Ki > 0 ? +p.Kp / +p.Ki : 0, Td: on('Td') && +p.Kp > 0 ? +p.Kd / +p.Kp : 0, cl: on('cl') ? +p.G / (1 + +p.G * cfg.blocks.H) : 0 };
    });
    anim = K.anim({
      label: 'Play', button: false, into: card.controls,
      step: function (dt) {
        if (!last) return false;
        var view = viewOf();
        if (card.asking()) { CLK.t = 1; draw(); return false; }
        if (view === 'tank') {   // the level and I's running total, until they settle
          var p = last.p, Kt = +p.Kt, need = p.inflow ? cfg.tank.need : 0, c = 0.025, Ki = c * Kt * Kt / 4, moved = false;
          for (var k = 0; k < 4; k++) {
            var h = dt / 4, push = Kt * TANK.e + (p.I ? TANK.I : 0);
            TANK.e += h * c * (need - push);
            if (p.I) TANK.I += h * Ki * TANK.e; else TANK.I = 0;
          }
          var tg = tankTarget(p);
          moved = Math.abs(TANK.e - tg.e) > 1e-4 || Math.abs((p.I ? TANK.I : 0) - tg.I) > 0.02;
          if (!moved) { TANK.e = tg.e; TANK.I = tg.I; }
          draw();
          return moved;
        }
        CLK.t = Math.min(1, CLK.t + dt / PLAY);
        draw();
        return CLK.t < 1;
      },
    });
    var prevP = null;
    K.update(function (p) {
      var view = viewOf();
      if (prevP && view === 'step' && (prevP.Kp !== p.Kp || prevP.Ki !== p.Ki || prevP.Kd !== p.Kd)) CLK.t = 1;   // a slider draws its whole curve at once
      if (prevP && view === 'blocks' && (prevP.G !== p.G || prevP.loop !== p.loop)) CLK.t = 1;
      if (prevP && view === 'tank' && (prevP.Kt !== p.Kt || prevP.inflow !== p.inflow || prevP.I !== p.I)) {
        if (card.asking() || quiet()) { var tg = tankTarget(p); TANK.e = tg.e; TANK.I = tg.I; }
        else if (anim && !anim.playing()) Promise.resolve().then(function () { anim.play(); });
      }
      prevP = { Kp: p.Kp, Ki: p.Ki, Kd: p.Kd, G: p.G, loop: p.loop, Kt: p.Kt, inflow: p.inflow, I: p.I };
      last = { p: p };
      arrange(); draw();
    });

    // Known answers, worked by hand or from the lessons.
    K.check('P alone settles at 1500 × K ÷ (1 + K): K = 2 gives 1000 rpm (500 rpm short), K = 4 gives 1200 rpm overshooting about 54%', function () {
      var a = simulate(2, 0, 0, 20), b = simulate(4, 0, 0, 20);
      return K.near(a.final, 1000, 1e-9) && Math.abs(a.pts[a.pts.length - 1][1] - 1000) < 5 && K.near(b.final, 1200, 1e-9) && Math.abs(b.over - 54) < 1;
    });
    K.check('At K = 2: 10% of the final value at about 0.76 s, 90% at about 2.25 s (rise about 1.5 s), a peak near 1300 rpm (30% over), inside 950 to 1050 rpm from about 8 s', function () {
      var a = simulate(2, 0, 0, 20);
      return Math.abs(a.t10 - 0.76) < 0.02 && Math.abs(a.t90 - 2.25) < 0.02 && Math.abs(a.peak - 1300) < 5 && Math.round(a.over) === 30 && Math.abs(a.ts - 8.0) < 0.15 && a.settled;
    });
    K.check('Three equal lags give 60° each at √3 ÷ τ, where each halves the swing: so K = 8 swings steadily, every 2π × 1.1 ÷ √3 ≈ 4.0 s; above 8 the swings grow', function () {
      var a = simulate(8, 0, 0, 20), b = simulate(9, 0, 0, 20);
      return a.trend === 'holds' && Math.abs(a.peaks[1][0] - a.peaks[0][0] - 2 * Math.PI * 1.1 / Math.sqrt(3)) < 0.03 && b.trend === 'grows';
    });
    K.check('Ziegler–Nichols from Ku = 8, Tu = 4 s: Kp 4.8, Ki 2.4 /s, Kd 2.4 s overshoot about 52% and settle in about 8 s; halving Ki gives about 27%; Kp 1 and Ki 0.2 creep in without overshoot in about 19 s', function () {
      var z = simulate(4.8, 2.4, 2.4, 25), h = simulate(4.8, 1.2, 2.4, 25), soft = simulate(1, 0.2, 0, 25);
      return Math.round(z.over) === 52 && Math.abs(z.ts - 8.3) < 0.3 && Math.round(h.over) === 27 && soft.over === 0 && Math.abs(soft.ts - 18.8) < 0.3;
    });
    K.check('PI at Kp 2, Ki 0.6 settles on 1500 rpm, peaking near 1880 rpm (25%) in about 9 s; Ki 0.2 never overshoots and takes about 25 s', function () {
      var a = simulate(2, 0.6, 0, 30), b = simulate(2, 0.2, 0, 30);
      return K.near(a.final, 1500, 1e-9) && Math.abs(a.peak - 1880) < 5 && Math.round(a.over) === 25 && Math.abs(a.ts - 9.1) < 0.2 && b.over === 0 && Math.abs(b.ts - 25) < 0.5;
    });
    K.check('G ÷ (1 + GH) with H = 1: G = 9 gives 900 rpm (error 100), G = 1 gives 500, G = 100 gives 990; a 200 rpm load costs 200 ÷ 10 = 20 rpm closed at G = 9 (880 rpm), all 200 open (800 rpm)', function () {
      var a = blocksFinal(9, true, false), b = blocksFinal(9, true, true), o = blocksFinal(9, false, true);
      return K.near(a.y, 900, 1e-6) && K.near(a.e, 100, 1e-6) && K.near(blocksFinal(1, true, false).y, 500, 1e-6) && K.near(blocksFinal(100, true, false).y, 100000 / 101, 1e-6) && K.near(b.y, 880, 1e-6) && K.near(o.y, 800, 1e-6);
    });
    K.check('The loop inside a loop folds to 4 ÷ 5 = 0.8, then 0.8 × 10 = 8, then 8 ÷ (1 + 8 × 0.5) = 1.6; the tank at Kp 50% per m needing 10% sits 10 ÷ 50 = 0.2 m high with P alone', function () {
      var nz = cfg.nest, inner = nz.G1 / (1 + nz.G1 * nz.H1), fwd = inner * nz.G2;
      return K.near(inner, 0.8, 1e-12) && K.near(fwd, 8, 1e-12) && K.near(fwd / (1 + fwd * nz.H2), 1.6, 1e-12) && K.near(tankTarget({ inflow: true, I: false, Kt: 50 }).e, 0.2, 1e-12);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.Kp) return;
    ['Kp', 'Ki', 'Kd', 'G', 'Kt'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    C.loop.set(state.loop !== 'open', true);
    C.inflow.set(!!state.inflow, true);
    C.I.set(!!state.I, true);
    BLK.load = !!state.load;
    NEST.k = K.clamp(+state.fold || 0, 0, 3);
    crop = null;
    var view = state.view || 'step';
    if (view === 'tank') {   // P alone rises to its sag from the setpoint; with I it starts from P's sag
      var Kt = state.Kt != null ? +state.Kt : C.Kt.get(), need = state.inflow ? cfg.tank.need : 0;
      var settled = card.asking() || quiet();
      if (settled) { var tg = tankTarget({ inflow: !!state.inflow, I: !!state.I, Kt: Kt }); TANK.e = tg.e; TANK.I = tg.I; }
      else { TANK.e = state.I ? need / Kt : 0; TANK.I = 0; Promise.resolve().then(function () { if (anim && !anim.playing() && !card.asking()) anim.play(); }); }
    } else if (view === 'step' || view === 'blocks') {
      CLK.t = 1;
      Promise.resolve().then(function () { startClock(0); });
    }
  }

  return { mount: mount, show: show };
})();
