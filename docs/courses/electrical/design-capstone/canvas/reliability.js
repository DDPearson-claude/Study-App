/* ===== Designing for reliability: Module 16's canvas for lesson i5 =====
   Three views (state key `view`), each worked by a rule the lesson teaches; every number is a control, an example value
   from the lesson, or worked from them.
   'mtbf'   a block of power supplies (40 by default), each running day and night. Under it, one bar: the running hours
            of a year with every unit's hours added up, 40 × 8,760 = 350,400 h, cut by a tick at every MTBF's worth of
            hours: each tick is one failure to expect. Under that, a thin bar for one supply alone, 8,760 h a year, on
            the same scale: forty supplies add up hours forty times as fast. Then the rule worked:
            failures a year = 40 × 8,760 ÷ 200,000 = 1.75, and MTBF in years = 200,000 ÷ 8,760 = 22.8 years, "an
            average over many units, not one unit's lifetime". The 'mtbf' slider sets the MTBF (default 50,000 to
            500,000 h in 10,000 h steps, opening on 200,000).
   'paths'  a supply feeding a board and its load (a motor) by one path, or by two paths (path A and path B, each a
            breaker and a cable): N + 1, "the load needs 1 path, and has 2". The 'fail' choice fails one part (a red
            cross): with two paths the load stays on (the teal arrows run along the path still working); with one path,
            or with both paths through one shared switch that fails, the load goes off (its motor outlined red, "load
            off"), and the shared switch is named as a single point of failure.
   'loss'   the workshop submain: 30 m of three-phase cable, its three line cores drawn side by side, each carrying 25 A
            (teal arrows), each glowing amber with its I²R heat. The 'size' choice picks 10, 16 or 25 mm² (the cores
            thicken). Worked under them: R = ρ × L ÷ A = 0.0172 × 30 ÷ 10 = 0.0516 Ω a core, and
            P = 3 × I² × R = 3 × 25² × 0.0516 = 96.75 W (60.5 W at 16 mm², 38.7 W at 25 mm²). Then the energy over 40
            years at 2,000 h a year (96.75 W × 2,000 h × 40 ÷ 1,000 = 7,740 kWh: the ÷ 1,000 turns watt-hours into kWh,
            added after review) and a bar of its cost at 25p a kWh: £1,935 at
            10 mm², £1,209 at 16 mm², £774 at 25 mm². Above 10 mm² a dashed line marks the 10 mm² cost and the saving
            is written: £726 over 40 years at 16 mm². Resistances at 20 °C.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is made:
     mtbf    {min, max, step, value} the MTBF slider in hours (default 50,000 to 500,000 in 10,000 steps, opening 200,000)
     I       {min, max, step, value} a current slider for the loss view in A (default 5 to 40 in 2.5 A steps, opening 25)
     units   the power supplies in the 'mtbf' view (default 40)
     view    the view for every step that does not name one (default 'mtbf')

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'mtbf' | 'paths' | 'loss' (default LESSON.view)
     mtbf, I    set those sliders on entering the step (left out: kept as they were)
     units      the power supplies drawn and counted on this step (default LESSON.units: 80 for the "now you": 3.5 a year)
     size       10 | 16 | 25: set the cable size on entering the step (default 10)
     fail       'none' | 'A' | 'B' | 'shared': set the fail choice on entering the step (default 'none')
     paths      1 | 2: one path or two (default 2)
     shared     true: both paths run through one shared switch before they split
     offers     the fail choice's buttons on this step (default: ['none', 'A', 'B'], with shared ['none', 'A', 'shared'],
                with one path ['none', 'A'])
     controls   what Dan may use (two sliders at most): any of 'mtbf', 'I' (sliders), 'fail', 'size' (choices).
                Default none. A slider whose quantity is asked hides until answered.
     ask        what the open question asks; its place shows "?" and nothing else gives it away (no working line):
                mtbf: 'fail' (the failures a year; the ticks hide) | 'years' (the MTBF in years) | 'hours' (the hours
                added up; the failures line hides too)
                paths: 'load' (whether the load stays on: its status, the arrows and the notes hide)
                loss: 'R' (a core's resistance, and what follows it) | 'P' (the loss; the glow and the cost hide) |
                'cost' (the energy and the cost bar) | 'save' (the saving)
   The figure is cropped to what it draws on each step.
*/
const CANVAS = (function () {
  // ---- constants: the lesson's example values ----
  var HY = 8760;                       // hours in a year, 24 × 365
  var RHO = 0.0172, LEN = 30;          // copper's resistivity in Ω·mm²/m (at 20 °C) and the submain's length in m
  var HOURS = 2000, PRICE = 0.25, YEARS = 40;   // running hours a year, £ a kWh, the cable's life in years

  var cfg, card, svg, last = null, crop = null, scaleStep = -1, costTop = 2000;
  var C = {};

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function niceUp(x) { if (!(x > 0)) return 1; var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 1.5 ? 1.5 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 3 ? 3 : m <= 4 ? 4 : m <= 5 ? 5 : m <= 6 ? 6 : m <= 8 ? 8 : 10) * e; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function nf(v, d, keep) { var s = K.fmt(v, { decimals: d == null ? 2 : d }); if (!keep && s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s; }

  // ---- the models (pure) ----
  function failuresOf(units, mtbf) { var hrs = units * HY; return { hours: hrs, fails: hrs / mtbf, years: mtbf / HY }; }
  function lossOf(S, I) {
    var R = RHO * LEN / S, P = 3 * I * I * R, kWh = P * HOURS * YEARS / 1000;
    return { R: R, P: P, kWh: kWh, cost: kWh * PRICE };
  }
  function pathsOf(n, shared, fail) {
    var aOk = fail !== 'A' && fail !== 'shared', bOk = n >= 2 && fail !== 'B' && fail !== 'shared';
    if (!shared && fail === 'shared') { aOk = true; bOk = n >= 2; }
    return { aOk: aOk, bOk: bOk, on: aOk || bOk };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function tx(g, x, y, cls, s, anchor) { return add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, s); }
  function askTag(g, x, y, w, s, h) {
    h = h || 26;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 7 });
    tx(g, x, y + 7, 'q', s || '?', 'middle');
  }
  // A line of text ending in a "?" tag: the tag sits just after the words.
  function textAsk(g, x, y, cls, s) {
    var t = tx(g, x, y, cls, s), w = 0;
    try { w = t.getComputedTextLength(); } catch (e) { w = 0; }
    if (!(w > 0)) w = s.length * 8.2;
    askTag(g, x + w + 30, y - 6, 48);
  }
  function arrowR(g, x, y) { add(g, 'path', { class: 'arr', d: 'M' + (x + 8) + ' ' + y + 'l-12 -7v14z' }); }
  function cross(g, x, y) { add(g, 'path', { class: 'x', d: 'M' + (x - 9) + ' ' + (y - 9) + 'l18 18M' + (x + 9) + ' ' + (y - 9) + 'l-18 18' }); }

  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { var v = s.view || cfg.view; return ['mtbf', 'paths', 'loss'].indexOf(v) >= 0 ? v : 'mtbf'; }
  function unitsOf(s) { return Math.max(1, Math.round(+(s.units || cfg.units))); }

  // ==== MTBF: failures a year ====
  function drawMtbf(L, s, p, ask) {
    var n = unitsOf(s), m = +p.mtbf, f = failuresOf(n, m), cols = n <= 40 ? 10 : 20, rows = Math.ceil(n / cols);
    var cw = 520 / cols, iw = cols === 10 ? 36 : 18, ih = 18, gy = 40;
    tx(L.labels, 8, 22, 'th', nf(n, 0) + ' power supplies, each running day and night');
    for (var k = 0; k < n; k++) {
      var x = 20 + (k % cols) * cw + (cw - iw) / 2, y = gy + Math.floor(k / cols) * 26;
      add(L.parts, 'rect', { class: 'unit', x: r1(x), y: y, width: iw, height: ih, rx: 3 });
      if (iw > 20) add(L.parts, 'path', { class: 'unitl', d: 'M' + r1(x + 8) + ' ' + (y + 9) + 'q4 -6 8 0t8 0' });
    }
    // The year's running hours, every unit's added up, cut at every MTBF's worth.
    var by = gy + rows * 26 + 40, BW = 520, bh = 28, sx = function (h) { return 20 + BW * h / f.hours; };
    tx(L.labels, 20, by - 10, 'ta', 'running hours in a year, all ' + nf(n, 0) + ' added up');
    if (ask === 'hours') askTag(L.labels, 510, by - 16, 48);
    else tx(L.labels, 540, by - 10, 'tb', nf(f.hours, 0) + ' h', 'end');
    add(L.parts, 'rect', { class: 'bar', x: 20, y: by, width: BW, height: bh });
    var ticks = Math.floor(f.fails + 1e-9), hideTicks = ask === 'fail' || ask === 'hours', step = BW * m / f.hours;
    if (!hideTicks) {
      for (var t = 1; t <= ticks; t++) {
        var xt = sx(t * m);
        if (xt > 538) continue;
        add(L.parts, 'line', { class: 'cut', x1: r1(xt), y1: by, x2: r1(xt), y2: by + bh });
        add(L.parts, 'line', { class: 'tick', x1: r1(xt), y1: by + bh, x2: r1(xt), y2: by + bh + 8 });
        if (step >= 22 || t % 2 === 0) tx(L.labels, xt, by + bh + 26, 't', String(t), 'middle');
      }
      tx(L.labels, 20, by + bh + 50, 'tm', 'each tick: one failure to expect, every ' + nf(m, 0) + ' h');
    }
    // One supply alone, on the same scale.
    var oy = by + bh + 96;
    tx(L.labels, 20, oy - 10, 'ta', 'one supply alone: ' + nf(HY, 0) + ' h a year');
    add(L.back, 'rect', { class: 'barbox', x: 20, y: oy, width: BW, height: 14 });
    add(L.parts, 'rect', { class: 'bar one', x: 20, y: oy, width: r1(Math.max(2, BW / n)), height: 14 });
    // The rule worked.
    var ly = oy + 46;
    if (ask === 'fail' || ask === 'hours') textAsk(L.labels, 8, ly, 'tb', 'failures a year =');
    else tx(L.labels, 8, ly, 'tb', 'failures a year = ' + nf(n, 0) + ' × ' + nf(HY, 0) + ' ÷ ' + nf(m, 0) + ' = ' + nf(f.fails, 2, true));
    if (ask === 'years') textAsk(L.labels, 8, ly + 28, 'tb', 'MTBF in years =');
    else tx(L.labels, 8, ly + 28, 'tb', 'MTBF in years = ' + nf(m, 0) + ' ÷ ' + nf(HY, 0) + ' = ' + nf(f.years, 1, true));
    tx(L.labels, 8, ly + 54, 'tm', 'an average over many units, not one unit\'s lifetime');
    return nf(n, 0) + ' power supplies running day and night add up ' + nf(f.hours, 0) + ' hours a year. With an MTBF of ' + nf(m, 0) + ' hours, ' +
      (ask ? 'the asked figure is hidden.' : 'expect ' + nf(f.fails, 2) + ' failures a year. The MTBF is ' + nf(f.years, 1) + ' years of one unit\'s hours, an average, not a lifetime.');
  }

  // ==== redundancy: one path or two ====
  function drawPaths(L, s, p, ask) {
    var n = +s.paths === 1 ? 1 : 2, shared = !!s.shared && n === 2, fail = p.fail, st = pathsOf(n, shared, fail), hush = ask === 'load';
    var ym = 130, yA = n === 2 ? 78 : ym, yB = 182, xj = 150, xb = 400;
    // The supply, and the shared switch when there is one.
    add(L.back, 'rect', { class: 'boardbox', x: 8, y: ym - 26, width: 78, height: 52, rx: 6 });
    tx(L.labels, 47, ym + 6, 'tb', 'supply', 'middle');
    if (shared) {
      add(L.wires, 'line', { class: 'wire', x1: 86, y1: ym, x2: 100, y2: ym });
      add(L.wires, 'line', { class: 'wire', x1: 100, y1: ym, x2: 124, y2: ym - 14 });
      add(L.parts, 'circle', { class: 'term', cx: 100, cy: ym, r: 4 }); add(L.parts, 'circle', { class: 'term', cx: 128, cy: ym, r: 4 });
      add(L.wires, 'line', { class: 'wire', x1: 132, y1: ym, x2: xj, y2: ym });
      tx(L.labels, 114, ym + 30, 'tm', 'shared', 'middle');
      tx(L.labels, 114, ym + 50, 'tm', 'switch', 'middle');
      if (fail === 'shared') cross(L.marks, 114, ym - 6);
    } else add(L.wires, 'line', { class: 'wire', x1: 86, y1: ym, x2: xj, y2: ym });
    // The paths: each a breaker and a cable.
    var drawPath = function (y, name, ok, failed) {
      if (y !== ym) { add(L.wires, 'line', { class: 'wire', x1: xj, y1: ym, x2: xj, y2: y }); add(L.wires, 'line', { class: 'wire', x1: xb, y1: y, x2: xb, y2: ym }); }
      add(L.wires, 'line', { class: 'wire', x1: xj, y1: y, x2: 196, y2: y });
      add(L.parts, 'rect', { class: 'res', x: 196, y: y - 10, width: 34, height: 20 });
      add(L.wires, 'line', { class: 'wire', x1: 230, y1: y, x2: xb, y2: y });
      tx(L.labels, 213, y + (y < ym || n === 1 ? -18 : 34), 'tm', 'breaker', 'middle');
      tx(L.labels, 316, y + (y < ym || n === 1 ? -12 : 26), 'ta', name, 'middle');
      if (failed) { cross(L.marks, 316, y); tx(L.labels, 316, y + (y < ym || n === 1 ? 32 : -16), 'tw', 'failed', 'middle'); }
      if (ok && st.on && !hush) { arrowR(L.marks, 270, y); arrowR(L.marks, 366, y); }
    };
    drawPath(yA, n === 2 ? 'cable A' : 'cable', st.aOk, fail === 'A');
    if (n === 2) {
      drawPath(yB, 'cable B', st.bOk, fail === 'B');
      add(L.parts, 'circle', { class: 'node', cx: xj, cy: ym, r: 4 });
      add(L.parts, 'circle', { class: 'node', cx: xb, cy: ym, r: 4 });
    }
    // The board and the load.
    add(L.wires, 'line', { class: 'wire', x1: xb, y1: ym, x2: 416, y2: ym });
    add(L.back, 'rect', { class: 'boardbox', x: 416, y: ym - 24, width: 56, height: 48, rx: 6 });
    tx(L.labels, 444, ym + 6, 'tm', 'board', 'middle');
    add(L.wires, 'line', { class: 'wire', x1: 472, y1: ym, x2: 494, y2: ym });
    add(L.parts, 'circle', { class: 'motor' + (!st.on && !hush ? ' off' : ''), cx: 520, cy: ym, r: 24 });
    tx(L.labels, 520, ym + 7, 'tt', 'M', 'middle');
    if (hush) askTag(L.labels, 520, ym + 46, 48);
    else tx(L.labels, 520, ym + 52, st.on ? 'tb' : 'tw', st.on ? 'load on' : 'load off', 'middle');
    // What it shows.
    var ny = (n === 2 ? yB : ym) + 62;
    if (!hush) {
      tx(L.labels, 8, ny, 'ta', n === 2 ? 'the load needs 1 path and has 2: N + 1' : 'one path: any part that fails stops the load');
      if (shared) tx(L.labels, 8, ny + 26, fail === 'shared' ? 'tw' : 'tm', 'the shared switch is a single point of failure');
    }
    return (n === 2 ? 'A supply feeds a board by two paths, each a breaker and a cable' + (shared ? ', both through one shared switch' : '') : 'A supply feeds a board by one path, a breaker and a cable') +
      '; the board feeds a motor. ' + (fail === 'none' ? 'Nothing has failed.' : (fail === 'shared' ? 'The shared switch' : 'Cable ' + fail) + ' has failed.') + (hush ? ' Whether the load stays on is the question.' : st.on ? ' The load stays on.' : ' The load is off.');
  }

  // ==== a cable's lifetime loss ====
  function drawLoss(L, s, p, ask) {
    var Sz = +p.size || 10, I = +p.I, o = lossOf(Sz, I), base = lossOf(10, I), hideP = /^(R|P)$/.test(ask), hideCost = /^(R|P|cost)$/.test(ask);
    var ys = [62, 104, 146], x0 = 64, x1 = 468, th = 3 * Math.sqrt(Sz), top = lossOf(10, cfg.Imax).P / 3;
    tx(L.labels, 8, 22, 'th', 'workshop submain: 30 m, three line cores, ' + nf(I, 1) + ' A each');
    ys.forEach(function (y, k) {
      if (!hideP) { var g = 4 + 12 * Math.min(1, (o.P / 3) / top); add(L.back, 'rect', { class: 'glow', x: x0 - 4, y: r1(y - th / 2 - g), width: x1 - x0 + 8, height: r1(th + 2 * g), rx: 8, 'fill-opacity': r1(0.35 + 0.65 * Math.min(1, (o.P / 3) / top)) / 1 }); }
      add(L.parts, 'rect', { class: 'core', x: x0, y: r1(y - th / 2), width: x1 - x0, height: r1(th), rx: r1(th / 2) });
      tx(L.labels, x0 - 14, y + 6, 'tb', 'L' + (k + 1), 'end');
      arrowR(L.marks, x1 + 22, y);
      if (k === 0) tx(L.labels, x1 + 36, y + 6, 'tn', nf(I, 1) + ' A');
    });
    add(L.back, 'line', { class: 'dim', x1: x0, y1: 184, x2: x1, y2: 184 });
    add(L.back, 'line', { class: 'dim', x1: x0, y1: 177, x2: x0, y2: 191 });
    add(L.back, 'line', { class: 'dim', x1: x1, y1: 177, x2: x1, y2: 191 });
    tx(L.labels, (x0 + x1) / 2 - 60, 206, 'tm', '30 m', 'middle');
    tx(L.labels, (x0 + x1) / 2 + 60, 206, 'tm', nf(Sz, 0) + ' mm² each', 'middle');
    // The rule worked.
    var y1 = 240, y2 = 268;
    if (ask === 'R') textAsk(L.labels, 8, y1, 'tb', 'R = ρ × L ÷ A =');
    else tx(L.labels, 8, y1, 'tb', 'R = ρ × L ÷ A = ' + RHO + ' × ' + LEN + ' ÷ ' + nf(Sz, 0) + ' = ' + nf(o.R, 4) + ' Ω a core');
    if (ask === 'R') tx(L.labels, 8, y2, 'tm', 'P = 3 × I² × R, worked once you answer');
    else if (hideP) textAsk(L.labels, 8, y2, 'tb', 'P = 3 × I² × R =');
    else tx(L.labels, 8, y2, 'tb', 'P = 3 × I² × R = 3 × ' + nf(I, 1) + '² × ' + nf(o.R, 4) + ' = ' + nf(o.P, 2) + ' W');
    // Its cost over the cable's life.
    var cy = 310, BW = 420, sc = function (v) { return BW * Math.min(v, costTop) / costTop; };
    tx(L.labels, 8, cy - 12, 'ta', 'over ' + YEARS + ' years at ' + nf(HOURS, 0) + ' h a year, 25p a kWh:');
    if (hideCost) {
      add(L.back, 'rect', { class: 'slot', x: 20, y: cy, width: BW, height: 26 });
      if (ask === 'cost') askTag(L.labels, 20 + BW / 2, cy + 13, 48);
    } else {
      add(L.parts, 'rect', { class: 'bar', x: 20, y: cy, width: r1(Math.max(2, sc(o.cost))), height: 26 });
      tx(L.labels, 28 + sc(o.cost), cy + 19, 'tb', '£' + nf(o.cost, 0));
      if (Sz !== 10) {
        add(L.marks, 'line', { class: 'ref', x1: r1(20 + sc(base.cost)), y1: cy - 4, x2: r1(20 + sc(base.cost)), y2: cy + 34 });
        var xr = 20 + sc(base.cost);
        tx(L.labels, xr > 200 ? xr - 6 : xr + 6, cy + 52, 'tm', '10 mm²: £' + nf(base.cost, 0), xr > 200 ? 'end' : 'start');
      }
    }
    var ey = cy + (Sz !== 10 && !hideCost ? 80 : 56);
    if (hideCost) tx(L.labels, 8, ey, 'tm', 'energy and cost shown once you answer');
    else tx(L.labels, 8, ey, 't', nf(o.P, 2) + ' W × ' + nf(HOURS, 0) + ' h × ' + YEARS + ' ÷ 1,000 = ' + nf(o.kWh, 0) + ' kWh, at £0.25 a kWh');
    if (Sz !== 10 && !hideCost) {
      if (ask === 'save') textAsk(L.labels, 8, ey + 28, 'tb', 'it saves, against 10 mm²:');
      else tx(L.labels, 8, ey + 28, 'tb', 'it saves £' + nf(base.cost - o.cost, 0) + ' over ' + YEARS + ' years against 10 mm²');
    }
    return 'Three line cores of ' + nf(Sz, 0) + ' mm², 30 m long, each carrying ' + nf(I, 1) + ' A and warming with its loss. ' +
      (ask ? 'The asked figure is hidden.' : 'Each core is ' + nf(o.R, 4) + ' ohms, so the three lose ' + nf(o.P, 2) + ' watts, which costs £' + nf(o.cost, 0) + ' over 40 years.');
  }

  // ---- drawing ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), ask = askOf(), v = viewOf(s);
    if (card.index() !== scaleStep) {   // the cost bar's scale: this step's dearest case
      scaleStep = card.index();
      var want = s.controls || [];
      costTop = niceUp(lossOf(10, want.indexOf('I') >= 0 ? cfg.I.max : +p.I).cost);
    }
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {});
    var L = { back: add(root, 'g', {}), wires: add(root, 'g', {}), parts: add(root, 'g', {}), marks: add(root, 'g', {}), labels: add(root, 'g', {}) };
    var words = v === 'paths' ? drawPaths(L, s, p, ask) : v === 'loss' ? drawLoss(L, s, p, ask) : drawMtbf(L, s, p, ask);
    svg.setAttribute('aria-label', words);
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(Math.min(0, b.y - 6)), y1 = Math.ceil(b.y + b.height + 10);
    if (crop) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1];
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = s.controls || [], has = function (k) { return want.indexOf(k) >= 0; };
    vis(C.mtbf, has('mtbf'));
    vis(C.I, has('I'));
    vis(C.fail, has('fail'));
    vis(C.size, has('size'));
    var n = +s.paths === 1 ? 1 : 2, shared = !!s.shared && n === 2;
    var offers = Array.isArray(s.offers) ? s.offers : n === 1 ? ['none', 'A'] : shared ? ['none', 'A', 'shared'] : ['none', 'A', 'B'];
    if (C.fail) C.fail.el.querySelectorAll('button').forEach(function (b, k) { b.style.display = offers.indexOf(['none', 'A', 'B', 'shared'][k]) >= 0 ? '' : 'none'; });
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      mtbf: deep({ min: 50000, max: 500000, step: 10000, value: 200000 }, lesson.mtbf),
      I: deep({ min: 5, max: 40, step: 2.5, value: 25 }, lesson.I),
      units: lesson.units || 40,
      view: lesson.view || 'mtbf',
    };
    cfg.Imax = cfg.I.max;
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'Reliability, redundancy and a cable\'s lifetime loss' });
    card.fig.appendChild(svg);
    var into = card.controls;
    C.mtbf = K.control({ id: 'mtbf', label: 'MTBF', min: cfg.mtbf.min, max: cfg.mtbf.max, step: cfg.mtbf.step, value: cfg.mtbf.value, fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' h'; }, into: into });
    C.I = K.control({ id: 'I', label: 'Current in each line', min: cfg.I.min, max: cfg.I.max, step: cfg.I.step, value: cfg.I.value, unit: 'A', into: into });
    C.fail = K.choice({ id: 'fail', label: 'Fail', options: [{ value: 'none', label: 'Nothing' }, { value: 'A', label: 'Path A' }, { value: 'B', label: 'Path B' }, { value: 'shared', label: 'Shared switch' }], value: 'none', into: into });
    C.size = K.choice({ id: 'size', label: 'Cable size', options: [{ value: 10, label: '10 mm²' }, { value: 16, label: '16 mm²' }, { value: 25, label: '25 mm²' }], value: 10, into: into });
    K.model(function (p) { var f = failuresOf(cfg.units, +p.mtbf), o = lossOf(+p.size || 10, +p.I); return { fails: f.fails, years: f.years, loss: o.P, cost: o.cost }; });
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand.
    K.check('40 supplies running day and night add up 40 × 8,760 = 350,400 h a year; at an MTBF of 200,000 h that is 1.75 failures a year (80 supplies: 3.5); 200,000 ÷ 8,760 = 22.8 years', function () {
      var a = failuresOf(40, 200000), b = failuresOf(80, 200000);
      return a.hours === 350400 && K.near(a.fails, 1.752, 1e-9) && K.near(b.fails, 3.504, 1e-9) && K.near(a.years, 22.83, 0.005);
    });
    K.check('Ten times the MTBF means a tenth of the failures: 500,000 h gives 0.70 a year, 50,000 h gives 7.0', function () {
      return K.near(failuresOf(40, 500000).fails, 0.7008, 1e-9) && K.near(failuresOf(40, 50000).fails, 7.008, 1e-9);
    });
    K.check('The submain\'s loss: 0.0172 × 30 ÷ 10 = 0.0516 Ω a core, 3 × 25² × 0.0516 = 96.75 W; 16 mm² loses ten sixteenths, 60.5 W; 25 mm² 38.7 W; half the current, a quarter of the loss', function () {
      var a = lossOf(10, 25), b = lossOf(16, 25), c2 = lossOf(25, 25);
      return K.near(a.R, 0.0516, 1e-12) && K.near(a.P, 96.75, 1e-9) && K.near(b.P, 60.47, 0.005) && K.near(b.P / a.P, 0.625, 1e-12) && K.near(c2.P, 38.7, 1e-9) && K.near(lossOf(10, 12.5).P, a.P / 4, 1e-9);
    });
    K.check('Over 40 years at 2,000 h a year and 25p a kWh: £1,935 at 10 mm², £1,209 at 16 mm², so 16 mm² saves about £726', function () {
      var a = lossOf(10, 25), b = lossOf(16, 25);
      return K.near(a.kWh, 7740, 1e-9) && K.near(a.cost, 1935, 1e-9) && K.near(b.cost, 1209.4, 0.05) && K.near(a.cost - b.cost, 725.6, 0.05);
    });
    K.check('Two paths keep the load on when one fails; one path, or a shared switch that fails, puts it off', function () {
      return pathsOf(2, false, 'A').on && pathsOf(2, false, 'B').on && !pathsOf(1, false, 'A').on && !pathsOf(2, true, 'shared').on && pathsOf(2, true, 'A').on && pathsOf(2, false, 'none').on;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.mtbf) return;
    if (state.mtbf != null) C.mtbf.set(state.mtbf, true);
    if (state.I != null) C.I.set(state.I, true);
    C.fail.set(['none', 'A', 'B', 'shared'].indexOf(state.fail) >= 0 ? state.fail : 'none', true);
    C.size.set([10, 16, 25].indexOf(+state.size) >= 0 ? +state.size : 10, true);
    crop = null; scaleStep = -1;
  }

  return { mount: mount, show: show };
})();
