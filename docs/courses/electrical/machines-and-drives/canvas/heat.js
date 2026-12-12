/* ===== The hot spot: Module 10's canvas for lesson i8 (Protection, duty and thermal limits) =====
   On the left, a motor's winding as a tall thermometer reading the hot spot, the hottest point inside the winding,
   on a scale from 20 °C to 220 °C. Dashed lines across mark 130 °C, the class B limit, and 155 °C, the class F
   limit. Under it the reading and the zone it is in: "within class B" (up to 130 °C), "into the margin" (130 to
   155 °C) or "over the class F limit" (red). The motor is drawn with class F insulation and a class B rise: at full
   load the winding rises 80 K above the air, and the hot spot sits 10 K above that. Heat goes with current squared, so
     hot spot = air + 80 × (load ÷ 100%)² + 10      (at its balance temperature, on S1)
   100% load in 40 °C air: 130 °C, 25 °C to spare; 110%: 147 °C; near 115%: 155 °C; 120%: 165 °C; 50 °C air: 140 °C.
   On the right, on the same scale, the hot spot against time over three hours for the duty picked: the winding warms
   along a curve that flattens as it nears its balance temperature, two thirds of the way in 30 minutes (an example
   time scale). S1: the set load all the time. S2: 20 minutes on, then off, cooling back towards the air. S3: 2 minutes
   in every 10, over and over (both examples). The thermometer shows the curve's highest point (on S1, the balance
   temperature itself): lower on S2 and S3, so the same motor takes more load before it reaches 155 °C.
   A start button adds a start: 5 s (an example) at the starting current. Direct on line, 6 times full-load current,
   the winding heats 6² = 36 times as fast as at full load: 36 × 0.044 K a second × 5 s ≈ 8 K a start. Star-delta: the
   line current falls to 2 times full load, but each winding carries 1 ÷ √3 of its direct-on-line current, so its heat
   falls to a third: 36 ÷ 3 = 12 times as fast, about 2.7 K a start. Each start's heat stacks on the last (it has not
   gone in the few seconds between presses), shown on top of the fluid as a dashed segment, its total named above.
   While a question about the reading is open ('hot', 'zone', 'spare'), that name drops its figure ("2 starts: ?"):
   the starts' total is half the working, so it shows only with the answer.

   LESSON (optional `const LESSON = {...}`):
     load: {min, max, step, value}   the load slider, % of full-load current (default 0 to 130 in 1% steps, opening on
                                     100; snaps to 100, 110, 115 and 120)
     air: {min, max, step, value}    the air temperature slider, °C (default 20 to 60 in 1 °C steps, opening on 40;
                                     snaps to 40 and 50)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     load, air  the sliders on entering (left out: kept)
     duty       'S1' (default) | 'S2' | 'S3'; also a choice (controls 'duty')
     plot       false: the thermometer alone (default true: the time plot beside it)
     compare    true: the other two duties' curves dashed behind the one picked
     starter    'dol' (default) | 'stardelta': what the start button does (its label says which)
     starts     how many starts are stacked on entering (default 0); the button adds one, "Let it cool" clears them
     working    true (S1): the rule and its numbers under the plot, "= 40 + 80 × 1.00² + 10 = 130 °C" (then the
                reading under the thermometer is left off: the working line is its home)
     controls   what Dan may use: 'load', 'air' (sliders), 'duty', 'start' (the start button and Let it cool)
                (default ['load', 'air']). Two sliders at most; the first step must show one.
     readouts   the card's readouts (default none): 'rise' (the winding's rise above the air, 80 × (load ÷ 100%)², K),
                'spare' (°C below 155 °C at the reading; "over by 10 °C" past it), 'Iline' (the line current while
                starting, × full load: 6 direct on line, 2 star-delta), 'heat' (how many times faster than at full load
                the winding heats while starting: 36 direct on line, 12 star-delta). The canvas never prints these.
     ask        what the open question asks; its place shows "?": 'hot' | 'zone' | 'spare' (the fluid, the reading,
                the zone, the time curve and the starts' total hide) | 'jump' (the starts' heat: its segment, total and the reading hide) | 'duty'
                (the time curves hide) | 'rise' | 'Iline' | 'heat' (readouts)
*/
const CANVAS = (function () {
  var TAU_MIN = 30, RISE = 80, MARGIN = 10, LIM_B = 130, LIM_F = 155;   // the lesson's figures
  var START_S = 5, DOL = 6;                                               // a start's length (s) and current (× full load), examples
  var S2_ON = 20, S3_ON = 2, S3_CYC = 10, HOURS = 3;                     // minutes: example run times; the plot's length
  var T0 = 20, T1 = 220, TX = 140, TY0 = 34, TY1 = 226;                  // the scale (°C) and the tube (drawing units)
  var PX0 = 238, PX1 = 548;
  var cfg, card, svg, C = {}, RO_ = {}, vals = {}, startBtn = null, coolBtn = null, starts = 0, last = null;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function ys(T) { return TY1 - (TY1 - TY0) * (Math.min(Math.max(T, T0), T1) - T0) / (T1 - T0); }
  function askTag(g, x, y, w, text, h) {
    h = h || 32;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 7), 'text-anchor': 'middle' }, text);
  }

  // ---- the model ----
  function riseOf(load) { return RISE * Math.pow(load / 100, 2); }                  // K above the air, at balance
  function balance(load, air) { return air + riseOf(load) + MARGIN; }               // the rule
  function curve(load, air, duty) {   // the hot spot over three hours, one point a half minute: [[minutes, °C], ...]
    var R = riseOf(load) + MARGIN, T = air, pts = [[0, air]], dt = 0.5;
    for (var t = dt; t <= HOURS * 60 + 1e-9; t += dt) {
      var on = duty === 'S2' ? t <= S2_ON + 1e-9 : duty === 'S3' ? ((t - dt / 2) % S3_CYC) < S3_ON : true;
      var target = on ? air + R : air;
      T = target + (T - target) * Math.exp(-dt / TAU_MIN);
      pts.push([t, T]);
    }
    return pts;
  }
  function heatRatio(st) { return st === 'stardelta' ? DOL * DOL / 3 : DOL * DOL; }   // the winding's current squared
  function lineI(st) { return st === 'stardelta' ? DOL / 3 : DOL; }
  function jumpOf(st) { return heatRatio(st) * (RISE / (TAU_MIN * 60)) * START_S; }   // K a start: ratio × 0.044 K/s × 5 s
  function solve(p, s) {
    s = s || {};
    var load = +p.load, air = +p.air, duty = p.duty || 'S1', st = s.starter === 'stardelta' ? 'stardelta' : 'dol';
    var peak = duty === 'S1' ? balance(load, air) : curve(load, air, duty).reduce(function (m, q) { return Math.max(m, q[1]); }, -Infinity);
    var hot = peak + (s.nStarts || 0) * jumpOf(st);
    return { hot: hot, peak: peak, rise: riseOf(load), spare: LIM_F - hot, Iline: lineI(st), heat: heatRatio(st) };
  }
  function zoneOf(T) { return T <= LIM_B + 1e-9 ? 'within class B' : T <= LIM_F + 1e-9 ? 'into the margin' : 'over the class F limit'; }

  // ---- drawing ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), st = s.starter === 'stardelta' ? 'stardelta' : 'dol';
    var hide = ask === 'hot' || ask === 'zone' || ask === 'spare', plotOn = s.plot !== false;
    TX = plotOn ? 140 : 270;   // alone, the thermometer stands in the middle
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {});
    // The limits, across the thermometer and the plot.
    [[LIM_F, 'class F 155 °C'], [LIM_B, 'class B 130 °C']].forEach(function (x) {
      add(g, 'line', { class: 'lim', x1: TX - 18, y1: r1(ys(x[0])), x2: plotOn ? PX1 : TX + 26, y2: r1(ys(x[0])) });
      add(g, 'text', { class: 'tb', x: TX - 24, y: r1(ys(x[0]) + 5), 'text-anchor': 'end' }, x[1]);
    });
    [20, 60, 100, 180, 220].forEach(function (T) {
      add(g, 'line', { class: 'tick', x1: TX - 18, y1: r1(ys(T)), x2: TX - 12, y2: r1(ys(T)) });
      add(g, 'text', { class: 'tm', x: TX - 24, y: r1(ys(T) + 5), 'text-anchor': 'end' }, T + ' °C');
    });
    // The thermometer.
    add(g, 'rect', { class: 'tube', x: TX - 11, y: TY0 - 8, width: 22, height: TY1 - TY0 + 14, rx: 11 });
    add(g, 'circle', { class: 'tube', cx: TX, cy: TY1 + 20, r: 18 });
    var nS = starts;
    if (!hide) {
      var yTop = ys(o.peak);
      add(g, 'rect', { class: 'fluid', x: TX - 6, y: r1(yTop), width: 12, height: r1(TY1 + 14 - yTop), rx: 4 });
      add(g, 'circle', { class: 'fluid', cx: TX, cy: TY1 + 20, r: 13 });
      if (nS && ask !== 'jump' && o.hot > o.peak) add(g, 'rect', { class: 'extra', x: TX - 6, y: r1(ys(o.hot)), width: 12, height: r1(yTop - ys(o.hot)) });
    }
    if (nS) {
      var j = jumpOf(st), txt = nS + (nS === 1 ? ' start' : ' starts') + (ask === 'jump' ? '' : hide ? ': ?' : ': +' + K.fmt(nS * j, { decimals: 1 }) + ' K');   // asking the reading: the total would give half of it
      add(g, 'text', { class: 'tb', x: TX + 20, y: 20 }, txt);
      if (ask === 'jump') askTag(g, TX + 110, 14, 40, '?', 26);
    }
    // The reading and its zone, under the bulb.
    var y = TY1 + 62;
    if (hide) askTag(g, TX - 40, y - 6, 52, '?');
    else {
      var z = zoneOf(o.hot);
      if (!s.working && ask !== 'jump') add(g, 'text', { class: 'rd', x: TX - 40, y: y, 'text-anchor': 'middle' }, 'hot spot ' + K.fmt(o.hot, { decimals: 0 }) + ' °C');   // asking the starts' heat: the reading would give it
      add(g, 'text', { class: z.indexOf('over') === 0 ? 'tw' : 'tb', x: TX - 40, y: y + (s.working ? 0 : 24), 'text-anchor': 'middle' }, z);
    }
    var bottom = y + 30;
    if (plotOn) bottom = Math.max(bottom, drawPlot(g, p, o, s, ask, hide));
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(bottom + 6));
    svg.setAttribute('aria-label', 'A thermometer for the winding\'s hot spot, with lines at 130 and 155 degrees' + (hide ? '; its reading is the question.' : ask === 'jump' ? '; the heat the starts add is the question.' : ', reading ' + Math.round(o.hot) + ' degrees, ' + zoneOf(o.hot) + '.') +
      (plotOn ? ' Beside it, the hot spot against time over three hours on duty ' + (p.duty || 'S1') + '.' : ''));
  }
  function drawPlot(g, p, o, s, ask, hide) {
    var xs = function (m) { return PX0 + (PX1 - PX0) * m / (HOURS * 60); }, duty = p.duty || 'S1';
    add(g, 'line', { class: 'axis', x1: PX0, y1: TY1, x2: PX1, y2: TY1 });
    add(g, 'line', { class: 'axis', x1: PX0, y1: TY0 - 6, x2: PX0, y2: TY1 });
    for (var h = 0; h <= HOURS; h++) add(g, 'text', { class: 'tm', x: r1(xs(h * 60)), y: TY1 + 21, 'text-anchor': h === 0 ? 'start' : h === HOURS ? 'end' : 'middle' }, h ? h + ' h' : '0');
    add(g, 'text', { class: 'tm', x: (PX0 + PX1) / 2, y: TY1 + 44, 'text-anchor': 'middle' }, 'time (hours)');
    var names = { S1: 'S1: runs all the time', S2: 'S2: 20 min on, then off', S3: 'S3: 2 min in every 10' };
    add(g, 'text', { class: 'tn', x: PX0 + 10, y: TY0 + 6 }, names[duty]);
    add(g, 'line', { class: 'air', x1: PX0, y1: r1(ys(+p.air)), x2: PX1, y2: r1(ys(+p.air)) });
    var line = function (d) { return curve(+p.load, +p.air, d).map(function (q) { return r1(xs(q[0])) + ',' + r1(ys(q[1])); }).join(' '); };
    if (ask === 'duty' || hide) askTag(g, (PX0 + PX1) / 2, TY1 - 40, 44, '?');
    else {
      if (s.compare) ['S1', 'S2', 'S3'].forEach(function (d) { if (d !== duty) add(g, 'polyline', { class: 'other', points: line(d) }); });
      add(g, 'polyline', { class: 'curve', points: line(duty) });
      var pk = curve(+p.load, +p.air, duty).reduce(function (m, q) { return q[1] > m[1] ? q : m; }, [0, -Infinity]);
      add(g, 'circle', { class: 'opt', cx: r1(xs(pk[0])), cy: r1(ys(duty === 'S1' ? o.peak : pk[1])), r: 6 });
    }
    var bottom = TY1 + 50;
    if (s.working && duty === 'S1') {
      add(g, 'text', { class: 't', x: PX0 - 6, y: TY1 + 72 }, 'hot spot = air + 80 × (load ÷ 100%)² + 10');
      if (hide || ask === 'rise') askTag(g, PX0 + 60, TY1 + 90, 44, '?', 28);
      else add(g, 'text', { class: 'tn', x: PX0 + 4, y: TY1 + 96 }, '= ' + K.fmt(+p.air, { decimals: 0 }) + ' + 80 × ' + K.fmt(+p.load / 100, { decimals: 2 }) + '² + 10 = ' + K.fmt(o.peak, { decimals: 0 }) + ' °C');
      bottom = TY1 + 104;
    }
    return bottom;
  }

  // ---- what the card shows around the canvas ----
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function want(s) { return s.controls || ['load', 'air']; }
  function arrange() {
    var s = S(), ask = askOf(), w = want(s), hideQ = ask === 'hot' || ask === 'zone' || ask === 'spare';
    vis(C.load && C.load.el, w.indexOf('load') >= 0);
    vis(C.air && C.air.el, w.indexOf('air') >= 0);
    vis(C.duty && C.duty.el, w.indexOf('duty') >= 0 && ask !== 'duty');
    vis(startBtn && startBtn.el, w.indexOf('start') >= 0 && ask !== 'jump' && !hideQ);
    vis(coolBtn && coolBtn.el, w.indexOf('start') >= 0 && ask !== 'jump' && !hideQ);
    if (startBtn) startBtn.setLabel(s.starter === 'stardelta' ? 'Star-delta start' : 'DOL start');
    var asked = s.readouts || [], any = false;
    Object.keys(RO_).forEach(function (id) { var on = asked.indexOf(id) >= 0; RO_[id].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { load: deep({ min: 0, max: 130, step: 1, value: 100 }, lesson.load), air: deep({ min: 20, max: 60, step: 1, value: 40 }, lesson.air) };
    vals = { load: cfg.load.value, air: cfg.air.value, duty: 'S1' };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 320', width: '100%', role: 'img', 'aria-label': 'A thermometer for a motor winding' });
    card.fig.appendChild(svg);
    var used = {}, list = typeof STEPS !== 'undefined' && Array.isArray(STEPS) ? STEPS : [];
    list.forEach(function (d) { want((d && d.state) || {}).forEach(function (id) { used[id] = true; }); });
    var into = card.controls;
    if (used.load) C.load = K.control({ id: 'load', label: 'Load (% of full-load current)', min: cfg.load.min, max: cfg.load.max, step: cfg.load.step, value: cfg.load.value, snap: [100, 110, 115, 120], fmt: function (v) { return Math.round(v) + '%'; }, into: into });
    if (used.air) C.air = K.control({ id: 'air', label: 'Air temperature', min: cfg.air.min, max: cfg.air.max, step: cfg.air.step, value: cfg.air.value, snap: [40, 50], fmt: function (v) { return Math.round(v) + ' °C'; }, into: into });
    if (used.duty) C.duty = K.choice({ id: 'duty', label: 'Duty', options: [{ value: 'S1', label: 'S1' }, { value: 'S2', label: 'S2' }, { value: 'S3', label: 'S3' }], value: 'S1', into: into });
    if (used.start) {
      startBtn = K.button({ label: 'DOL start', into: into, press: function () { if (card.asking()) return; starts++; K.refresh(); } });
      coolBtn = K.button({ label: 'Let it cool', secondary: true, into: into, press: function () { if (card.asking()) return; starts = 0; K.refresh(); } });
    }
    var dec = function (d, u) { return function (v) { return K.fmt(v, { decimals: d }) + u; }; };
    RO_.rise = K.readout({ id: 'rise', label: 'Rise above the air', fmt: dec(1, ' K'), into: card.readouts });
    RO_.spare = K.readout({ id: 'spare', label: 'Spare below 155 °C', fmt: function (v) { return v < 0 ? 'over by ' + K.fmt(-v, { decimals: 0 }) + ' °C' : K.fmt(v, { decimals: 0 }) + ' °C'; }, into: card.readouts });
    RO_.Iline = K.readout({ id: 'Iline', label: 'Line current (× full load)', fmt: dec(0, ''), into: card.readouts });
    RO_.heat = K.readout({ id: 'heat', label: 'Heating rate (× full load)', fmt: dec(0, ''), into: card.readouts });
    var merged = function (p) { var q = { load: vals.load, air: vals.air, duty: vals.duty }; Object.keys(C).forEach(function (k) { if (p[k] != null) q[k] = p[k]; }); return q; };
    var withStarts = function (s) { var o = {}; Object.keys(s || {}).forEach(function (k) { o[k] = s[k]; }); o.nStarts = starts; return o; };
    K.model(function (p) { var o = solve(merged(p), withStarts(S())); return { rise: o.rise, spare: o.spare, Iline: o.Iline, heat: o.heat }; });
    K.update(function (p) { p = merged(p); Object.keys(C).forEach(function (k) { vals[k] = p[k]; }); last = { p: p, o: solve(p, withStarts(S())) }; arrange(); draw(); });

    // Known answers, worked by hand.
    var at = function (load, air, duty, s) { return solve({ load: load, air: air, duty: duty || 'S1' }, s || {}); };
    K.check('hot spot = air + 80 × (load ÷ 100%)² + 10: 40 + 80 + 10 = 130 °C at full load in 40 °C air (25 °C to spare); 147 °C at 110%; 165 °C at 120%; 140 °C in 50 °C air', function () {
      return K.near(at(100, 40).hot, 130, 1e-9) && K.near(at(100, 40).spare, 25, 1e-9) && K.near(at(110, 40).rise, 96.8, 1e-9) && Math.round(at(110, 40).hot) === 147 &&
        K.near(at(120, 40).rise, 115.2, 1e-9) && Math.round(at(120, 40).hot) === 165 && K.near(at(100, 50).hot, 140, 1e-9);
    });
    K.check('The hot spot crosses 155 °C near 115% load in 40 °C air; the zones read within class B at 130 °C, into the margin at 147 °C and over the limit at 165 °C', function () {
      return at(114, 40).hot < 155 && at(116, 40).hot > 155 && zoneOf(130) === 'within class B' && zoneOf(147) === 'into the margin' && zoneOf(165).indexOf('over') === 0;
    });
    K.check('The winding warms two thirds of the way in 30 minutes, first at 80 ÷ 1800 = 0.044 K a second from cold at full load; S2 and S3 peak lower than S1', function () {
      var c = curve(100, 40, 'S1'), at30 = c[60][1], R = 90;
      return K.near((at30 - 40) / R, 1 - Math.exp(-1), 1e-9) && K.near(80 / 1800, 0.0444, 1e-4) && at(100, 40, 'S2').peak < at(100, 40, 'S1').peak && at(100, 40, 'S3').peak < at(100, 40, 'S2').peak;
    });
    K.check('A direct-on-line start at 6 times full-load current heats the winding 36 times as fast: 5 s adds about 8 K; star-delta: line current 2 times, heat 36 ÷ 3 = 12 times as fast', function () {
      return heatRatio('dol') === 36 && K.near(jumpOf('dol'), 8, 1e-9) && K.near(36 * 0.0444 * 5, 8, 0.01) && K.near(lineI('stardelta'), 2, 1e-12) && K.near(heatRatio('stardelta'), 12, 1e-12) &&
        K.near(Math.pow(1 / Math.sqrt(3), 2) * 36, 12, 1e-9) && K.near(at(100, 40, 'S1', { nStarts: 3 }).hot, 154, 1e-9);
    });
  }

  function show(state) {
    state = state || {};
    if (!cfg) return;
    vals.duty = state.duty === 'S2' || state.duty === 'S3' ? state.duty : 'S1';
    if (C.duty) C.duty.set(vals.duty, true);
    if (state.load != null) { vals.load = +state.load; if (C.load) C.load.set(vals.load, true); }
    if (state.air != null) { vals.air = +state.air; if (C.air) C.air.set(vals.air, true); }
    starts = state.starts != null ? +state.starts : 0;
  }

  return { mount: mount, show: show };
})();
