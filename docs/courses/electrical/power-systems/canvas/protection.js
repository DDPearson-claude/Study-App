/* ===== Protection: Module 15's switchgear and protection canvas (Electrical power systems and distribution), lessons i4 to i6 =====
   On the left a single-line diagram of a board, one line standing for all three phases; on the right a panel:
   one breaker opened up with its current wave, a time-current chart, or one feeder drawn with all three lines.

   The left side has two layouts:
   'board' (i4) sources across the top (the 11 kV network through a transformer, and/or generators G1 and G2), each
           through its own breaker onto the main board; two feeders below. Every breaker carries a tag with its
           breaking capacity in kA. Click a busbar to put a three-phase fault on it: its prospective current shows
           beside it, worked from the fault level by I = S ÷ (√3 × VL) (a rule, never a triangle). Fault levels from
           sources feeding the same board add. A tag turns red when the prospective current there is more than it.
   'chain' (i5, i6) the source (generators G1 and G2 joined, or a transformer) through the incomer breaker, worked by
           relay B, onto the board; feeder 1 through its breaker, worked by relay A, down a cable to a distribution
           board with two final circuits on MCBs; feeder 2 with its own lamp. A CT sits beside each relayed breaker
           and feeds its relay. Click a point to put a fault there: navy arrows run from the source through every
           breaker on the way, each relay on the path starts its wait (a bar fills under its box), and the first to
           finish opens its breaker; the current stops, so the others never finish. Optional: a dashed differential
           zone round G1 with a CT on each side (a fault inside trips G1's breaker with no added wait; outside, in
           equals out and it does nothing).

   The right side ('panel'):
   'arc'   one breaker opened up: the contacts, an arc between them once they part, the medium (air with its arc
           chute, a vacuum bottle with its shield, or SF6 gas), and the current against time in ms below. Press Open:
           the contacts part, the arc carries the current on until the next current zero, then it goes out and the
           trace stays flat. Zeros come every 10 ms at 50 Hz (8.3 ms at 60 Hz).
   'tcc'   time against current on log-log axes, each main grid line ten times the last. Each relay's standard inverse
           curve, t = TMS × 0.14 ÷ (M^0.02 − 1) (IEC 60255; a rule, never a triangle), M = current ÷ its setting. A red
           dashed line marks the fault current, with a dot where it crosses each curve; a red runner climbs the line as
           time passes, and the lowest crossing trips first. Under the chart: each relay's trip time (read at its
           crossing), the gap between them (the two times as shown, subtracted) and the grading margin. When the gap is under the margin, a "?" opens a note on why discrimination
           fails. Or, in multiples ('M'), one relay's curve against the multiple of setting, with its 3 s point.
   'ef'    one three-wire feeder drawn with all three lines, a CT on each, the phase relays and the earth-fault relay
           on the CTs' sum (residual): load current sums to zero; current leaking to earth does not.
   'none'  no panel: the board's working sits on the right instead.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     kV          the board's line voltage in kV (default 0.44); its name follows ('440 V board')
     sources     'board' layout: [{id: 'T' | 'G1' | 'G2', MVA: fault level it feeds onto the board, cap: kA}] (default
                 G1 and G2, 20 MVA each, 50 kA breakers). 'T' is a transformer from the 11 kV network.
     hv          {kV, MVA, cap}: the HV network's voltage, its design fault level at its busbar, and the HV breaker's
                 capacity in kA (default 11 kV and 250 MVA; with no cap the HV breaker has no tag)
     feeders     'board' layout: the feeder breakers' capacities in kA (default [50, 50])
     source      'chain' layout: 'gens' (G1 and G2, default) | 'gen' (G1 alone) | 'xf' (a transformer)
     relays      {A: {ct, set, tms} or {pickup, tms}, B: {...}}: A on feeder 1, B on the incomer. pickup in line amps
                 (default ct × set). Default A {ct: 400, set: 1, tms: 0.1}, B {ct: 2000, set: 1, tms: 0.2}.
     faults      'chain': the fault current at each point, in A: {near (just past feeder 1's breaker), far (further
                 down its cable), bus (on the board: only B sees it)} (default {near: 3000, far: 1000}); a point with
                 no current is not offered, except 'final' (past an MCB: the MCB opens) and 'gen' (inside G1's zone)
     axes        the chart's ranges: {I: [min, max] in A, t: [min, max] in s} (default I 100 to 10 000, t 0.01 to 10)
     margin      the grading margin in s (default 0.4)
     tmsRange    {min, max, step} for the TMS sliders (default 0.05 to 1 in steps of 0.05)
     Irange      {min, max} for the fault current slider in A (default the I axis)
     f           the supply frequency in Hz (default 50; 60 on many ships)
     ef          the 'ef' panel's feeder: {load: A per line, leak: A to earth, ct, set: phase relay A, efSet: A}
                 (default 300, 60, 400, 1, 0.1: an 11 kV three-wire feeder)
     why         the lines of the "?" note when discrimination fails (default three short lines)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     layout      'chain' (default) | 'board' | 'none' (no diagram: the panel takes the whole width)
     panel       'tcc' (default in 'chain') | 'arc' (default in 'board') | 'ef' | 'none'
     controls    what Dan may use (default none): any of
                   'fault' (where the fault goes; clicking the diagram does the same), 'G2' (the second generator in
                   parallel)  [board]
                   'open' (the Open button), 'medium' (Air, Vacuum, SF6)  [arc]
                   'I' (the fault current slider, log), 'tA', 'tB' (each relay's TMS slider), 'M' (the multiple of
                   setting slider, in 'M' charts)  [tcc]
                   'leak' (the earth leak on or off)  [ef]
                 Two sliders at most. A control the open question is about is hidden until it is answered.
     ask         what the open question asks; its place shows "?" and nothing that gives it away shows:
                   board: 'kA' (the prospective current; the tags wait) | 'S' (the board's fault level) | 'fit' (the
                          tags: none turns red until answered)
                   arc:   'zero' (when the arc goes out: the trace after the contacts part hides) | 'gap' (the time
                          between zeros)
                   chain: 'first' (which trips: no breaker opens, no bar fills; the chart keeps its curves and the fault
                          line, so he reads it, but its crossing dots, times and verdict hide) | 'iA' 'mA' 'iB' 'mB'
                          (a relay's current or multiple of setting) | 'tA' 'tB' (a trip time on the chart) | 'gap'
                          (the gap and the verdict) | 'tms' (the TMS sliders hide) | 'diff' (the differential relay's
                          verdict)
                   M chart: 'tM' (the trip time at the dot)
                   ef:    'ef' (the earth-fault relay's current) | 'efM' (its multiple) | 'phase' (whether the phase
                          relays start)
   'board' keys:
     sources     which of LESSON.sources are drawn (default all); G2 runs when its switch is on
     G2          true: G2 running in parallel on entering the step (default false)
     fault       'board' | 'hv' on entering the step (default none)
     work        true: the working, I = S ÷ (√3 × VL), with the sum of the fault levels when more than one source runs
   'arc' keys:
     medium      'air' (default: an ACB and its arc chute) | 'vacuum' | 'sf6'
     opened      true: the step opens already opened (contacts apart, the arc out, the trace finished)
     t           freeze at this time in ms (e.g. mid-arc); no button
     hot         true: the gap is still hot at the first zero, so the arc runs on to the next one
     zeros       true: a bracket between two current zeros, with the time between them
     temp        true: the arc's core temperature in one high-voltage breaker, 20 000 K to 25 000 K
   'chain' keys:
     fault       'near' | 'far' | 'bus' | 'final' | 'gen' on entering the step (default none)
     I           the fault current in A on entering the step (default: the point's LESSON value)
     tms         {A, B} the relays' TMS on entering the step (default LESSON.relays)
     relays      'values': each relay's current (fault ÷ CT ratio) and multiple of setting beside its box
     ratios      true: each CT's ratio beside it (e.g. 2000/1)
     diff        true: the dashed differential zone round G1, its two CTs and its relay
     plot        which curves the chart draws: ['A', 'B'] (default) or one of them
     floor       true: the curves level off above 20 times setting (the definite minimum time, drawn as a floor)
     tcc         'A' (default: current in amps across) | 'M' (multiple of setting across, one relay's curve)
     relay       'M' chart: which relay's curve (default 'A'); M: the multiple on entering the step
     mark10      'M' chart: the standard inverse 3 s point at ten times setting (TMS 1)
     verdict     false: under the chart, the trip times and the gap only, with no margin line (default true)
     half        true: a dashed line halfway along the first decade of current, labelled (316 from 100: each half of a
                 decade multiplies by about 3.16)
   'ef' keys:
     leak        false: no leak to earth on entering the step (default: LESSON.ef.leak)
     leakA       this step's leak to earth in A (default LESSON.ef.leak), e.g. a question's own figure

   CHANGES AFTER REVIEW (Module 15, i4 to i6, 12 Dec):
     - Fault points (and the board's busbar) are click targets only on a step whose controls include 'fault'.
     - The Fault on buttons set the fault current to that point's LESSON value, as clicking the point does (a step's
       own `I` still wins on entering it).
     - The multiples chart's dot shows no seconds on the floor (multiple over 20 with `floor`): the floor has no figure.
     - The board's working writes 1.732 × kV to three figures below 1 (0.762) and four above (19.05).
     - A running set is labelled with its fault level at the board ('20 MVA' over 'fault level'); the words list the
       sets once ('fed by G1 and G2, with G2 running in parallel').
     - With no panel ('none'), the board's fault flash and its current sit at the busbar's right end ('fault 26.2 kA');
       while ask is 'fit', the fault current is not shown.
     - Ask 'zero' puts its ? on the time axis just past the hidden trace, not at the answer's own time.
     - 'chain' key `verdict: false` leaves out the margin line under the chart (the gap stays).
     - Ask 'tM' marks the multiple on the axis with its ?, and holds the dot back until answered.
     - The arc is drawn in the warning red with a pale grey glow (amber is kept for what is due).
     - 'ef': `leakA` per step; 'load' sits under its box, clear of the leak's flash; while ask is 'ef' the earth-fault
       relay shows one line, 'EF: ?', with none of its working.
     - Relay B's values (relays: 'values') start at the left edge, so a four-figure value is never clipped.
     - With no motion (reduced motion, as the read-through's capture runs), Open draws the finished state at once
       (contacts apart, the arc out at its zero, the trace done), and the relay race is drawn finished.
*/
const CANVAS = (function () {
  var SQ3 = Math.sqrt(3);
  var cfg, card, svg, anim, C = {}, openBtn = null;
  var flow = 0, raceKey = '', raceD = 0, arcT = 0, arcRun = false, arcKey = '', whyOpen = false;

  // ---- numbers as the canvas writes them ----
  function strip(s) { return String(s).replace('-', '−'); }
  function group(n) { var s = String(Math.abs(n)); if (s.length > 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (n < 0 ? '−' : '') + s; }
  function sig(v, n) { if (!isFinite(v)) return '—'; if (Math.abs(v) >= 999.5) return group(Math.round(v)); return strip(String(+(+v).toPrecision(n || 3))); }
  function secs(t) { return !isFinite(t) ? 'never' : t < 10 ? (+t).toFixed(2) + ' s' : sig(t, 3) + ' s'; }
  function amps(I) { return I >= 10000 ? group(Math.round(I)) + ' A' : sig(I, 4) + ' A'; }
  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function vname(kV) { return kV >= 1 ? sig(kV) + ' kV' : sig(kV * 1000) + ' V'; }

  // ---- the model (pure) ----
  function tSI(M, tms) { return M > 1 ? tms * 0.14 / (Math.pow(M, 0.02) - 1) : Infinity; }   // IEC standard inverse
  function pickup(r) { return r.pickup != null ? +r.pickup : r.ct * r.set; }
  function tripTime(r, I, tms, floor) { var M = I / pickup(r); if (floor && M > 20) M = 20; return tSI(M, tms); }
  function faultKA(MVA, kV) { return MVA / (SQ3 * kV); }   // I = S ÷ (√3 × VL): MVA over kV gives kA
  // 'chain': who sees a fault at a point, and who trips first.
  function chainResult(pt, I, tms, floor) {
    var res = { seen: [], times: {}, first: null, also: false, open: [] };
    if (pt === 'gen') { res.first = 'diff'; res.open = ['G1']; return res; }
    if (pt === 'final') { res.first = 'MCB'; res.open = ['MCB']; return res; }
    var path = pt === 'bus' ? ['B'] : pt === 'near' || pt === 'far' ? ['A', 'B'] : [];
    path.forEach(function (k) { var t = tripTime(cfg.relays[k], I, tms[k], floor); res.times[k] = t; if (isFinite(t)) res.seen.push(k); });
    res.seen.sort(function (a, b) { return res.times[a] - res.times[b]; });
    res.first = res.seen[0] || null;
    if (res.first) res.open.push(res.first);
    if (res.first === 'A' && res.seen.length > 1 && res.times.B - res.times.A < cfg.margin) res.also = true;   // B could trip too
    return res;
  }
  function supply(open) {   // which loads keep their supply once the breakers in `open` have opened
    var inc = open.indexOf('B') >= 0 || (open.indexOf('G1') >= 0 && cfg.source === 'gen');
    return { c1: !inc && open.indexOf('A') < 0 && open.indexOf('MCB') < 0, c2: !inc && open.indexOf('A') < 0, F2: !inc };
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function layout() { var l = S().layout; return l === 'board' || l === 'none' ? l : 'chain'; }
  function panel() { var p = S().panel, l = layout(); return p === 'arc' || p === 'tcc' || p === 'ef' || p === 'none' ? p : l === 'board' ? 'arc' : 'tcc'; }
  function tmsNow() { return { A: C.tA.get(), B: C.tB.get() }; }
  function offers(k) { var c = S().controls; return Array.isArray(c) && c.indexOf(k) >= 0; }
  var still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);   // no motion: finished states

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function txt(g, x, y, cls, s, anchor) { return add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, s); }
  function askTag(g, x, y, w, text, anchor) {
    var h = 26, x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 19), width: w, height: h, rx: 6 });
    add(g, 'text', { class: 'q', x: r1(x0 + w / 2), y: r1(y + 1), 'text-anchor': 'middle' }, text || '?');
  }
  function valued(g, x, y, label, value, asked, cls, anchor) {
    if (!asked) return txt(g, x, y, cls || 'tb', label + value, anchor);
    var t = txt(g, x, y, cls || 'tb', label, anchor);
    var w = label && t.getComputedTextLength ? t.getComputedTextLength() : 0;
    askTag(g, x + w + 4, y, 40, '?');
    return t;
  }
  function busbar(g, x0, x1, y) { add(g, 'line', { class: 'bus', x1: x0, y1: y, x2: x1, y2: y }); }
  function source(g, x, y, r) {
    r = r || 16;
    add(g, 'circle', { class: 'src', cx: x, cy: y, r: r });
    add(g, 'path', { class: 'sine', d: 'M' + (x - 9) + ' ' + y + 'c3 -9 6 -9 9 0s6 9 9 0' });
  }
  function gen(g, x, y) { add(g, 'circle', { class: 'src', cx: x, cy: y, r: 18 }); txt(g, x, y + 6, 'tb', 'G', 'middle'); }
  function xfm(g, x, y) { add(g, 'circle', { class: 'xfc', cx: x, cy: y, r: 15 }); add(g, 'circle', { class: 'xfc', cx: x, cy: y + 20, r: 15 }); }
  function flash(g, x, y) { add(g, 'path', { class: 'flash', d: 'M' + (x + 3) + ' ' + (y - 22) + 'l-12 16h8l-9 15l17 -19h-8l9 -12z' }); }
  function lamp(g, x, y, on) {
    add(g, 'circle', { class: 'lamp', cx: x, cy: y, r: 11 });
    if (on) add(g, 'circle', { class: 'glow', cx: x, cy: y, r: 10 });
    var d = 7.5;
    add(g, 'line', { class: 'lampx', x1: x - d, y1: y - d, x2: x + d, y2: y + d });
    add(g, 'line', { class: 'lampx', x1: x - d, y1: y + d, x2: x + d, y2: y - d });
  }
  // IEC breaker on a vertical conductor at (x, y): a gap of 20, the hinge below, the fixed contact (×) above.
  function breaker(g, x, y, open, kind) {
    var a = open ? 0.56 : 0, hx = x, hy = y + 10;
    add(g, 'line', { class: 'blade', x1: hx, y1: hy, x2: r1(hx + 20 * Math.sin(a)), y2: r1(hy - 20 * Math.cos(a)) });
    if (kind !== 'switch') {
      add(g, 'line', { class: 'cross', x1: x - 4, y1: y - 14, x2: x + 4, y2: y - 6 });
      add(g, 'line', { class: 'cross', x1: x - 4, y1: y - 6, x2: x + 4, y2: y - 14 });
    }
  }
  function chevron(g, x, y, ux, uy, cls) {
    var nx = -uy, ny = ux;
    add(g, 'path', { class: cls || 'chev', d: 'M' + r1(x - 5 * ux + 5 * nx) + ' ' + r1(y - 5 * uy + 5 * ny) + 'L' + r1(x + 4 * ux) + ' ' + r1(y + 4 * uy) + 'L' + r1(x - 5 * ux - 5 * nx) + ' ' + r1(y - 5 * uy - 5 * ny) });
  }
  function vChevrons(g, x, y0, y1, skip, still) {   // arrows down a vertical conductor from y0 to y1
    var ph = still ? 0 : (flow * 26) % 26;
    for (var y = y0 + 6 + ph; y < y1 - 6; y += 26) if (!skip(y)) chevron(g, x, r1(y), 0, 1);
  }
  function tag(g, x, y, kA, bad) {   // a breaking-capacity tag, its left edge at x
    var w = 54;
    add(g, 'rect', { class: 'tag' + (bad ? ' bad' : ''), x: x, y: y - 12, width: w, height: 24, rx: 5 });
    add(g, 'text', { class: 'tagt' + (bad ? ' bad' : ''), x: x + w / 2, y: y + 6, 'text-anchor': 'middle' }, sig(kA) + ' kA');
  }
  function earth(g, x, y) {
    add(g, 'line', { class: 'earth', x1: x - 10, y1: y, x2: x + 10, y2: y });
    add(g, 'line', { class: 'earth', x1: x - 6, y1: y + 5, x2: x + 6, y2: y + 5 });
    add(g, 'line', { class: 'earth', x1: x - 2, y1: y + 10, x2: x + 2, y2: y + 10 });
  }
  function lines(g, x, y, list, step) {
    step = step || 22;
    list.forEach(function (l, i) { if (l) txt(g, x, y + i * step, l[0], l[1], l[2]); });
    return y + list.length * step;
  }

  // =================== 'board' (i4): sources, breakers and their tags ===================
  function drawBoard(g, s, ask, hits) {
    var ids = Array.isArray(s.sources) ? s.sources : cfg.sources.map(function (x) { return x.id; });
    var src = cfg.sources.filter(function (x) { return ids.indexOf(x.id) >= 0; });
    var g2 = C.G2.get(), running = src.filter(function (x) { return x.id !== 'G2' || g2; });
    var hasT = src.some(function (x) { return x.id === 'T'; });
    var fp = C.fault.get(); if (fp !== 'board' && !(fp === 'hv' && hasT)) fp = 'none';
    var Sboard = running.reduce(function (a, x) { return a + x.MVA; }, 0), Iboard = faultKA(Sboard, cfg.kV);
    var Ihv = hasT ? faultKA(cfg.hv.MVA, cfg.hv.kV) : 0;
    var holdTags = ask === 'kA' || ask === 'fit' || ask === 'S';
    var xs = src.length === 1 ? [135] : src.length === 2 ? [80, 190] : [45, 120, 195];
    var YB = 206, top = 22, yBrk = 156;
    // the board
    busbar(g, 12, 262, YB);
    txt(g, 140, YB + 26, 'tb', vname(cfg.kV) + ' board', 'middle');
    if (offers('fault')) add(hits, 'rect', { class: 'hit', x: 10, y: YB - 14, width: 254, height: 28, 'data-hit': 'board' });
    src.forEach(function (x, i) {
      var cx = xs[i], on = x.id !== 'G2' || g2;
      if (x.id === 'T') {
        busbar(g, cx - 36, cx + 36, top + 10);
        txt(g, cx + 42, top + 16, 'tb', vname(cfg.hv.kV));
        if (offers('fault')) add(hits, 'rect', { class: 'hit', x: cx - 40, y: top - 4, width: 80, height: 28, 'data-hit': 'hv' });
        add(g, 'path', { class: 'wire', d: 'M' + cx + ' ' + (top + 10) + 'V' + (top + 24) + 'M' + cx + ' ' + (top + 44) + 'V' + (top + 56) + 'M' + cx + ' ' + (top + 106) + 'V' + (yBrk - 14) + 'M' + cx + ' ' + (yBrk + 10) + 'V' + YB });
        breaker(g, cx, top + 34, false);
        if (cfg.hv.cap) tag(g, cx + 10, top + 36, cfg.hv.cap, !holdTags && fp === 'hv' && Ihv > cfg.hv.cap);
        xfm(g, cx, top + 71);
        txt(g, cx + 22, top + 80, 'tb', 'T');
        txt(g, cx + 22, top + 102, 'tm', sig(x.MVA) + ' MVA');
      } else {
        gen(g, cx, 60);
        txt(g, cx + 24, 56, 'tb', x.id);
        txt(g, cx + 24, 78, 'tm', on ? sig(x.MVA) + ' MVA' : 'off');
        if (on) txt(g, cx + 24, 98, 'tm', 'fault level');
        add(g, 'path', { class: 'wire', d: 'M' + cx + ' 78V' + (yBrk - 14) + 'M' + cx + ' ' + (yBrk + 10) + 'V' + YB });
      }
      breaker(g, cx, yBrk, !on);
      tag(g, cx + 10, yBrk + 2, x.cap, !holdTags && fp === 'board' && Iboard > x.cap);
      if (fp === 'board' && on && !ask) vChevrons(g, cx, x.id === 'T' ? top + 106 : 78, YB, function (y) { return Math.abs(y - yBrk) < 18; });
    });
    // feeders
    [[40, 1], [236, -1]].forEach(function (q, i) {
      var fx = q[0], cap = cfg.feeders[i] != null ? cfg.feeders[i] : cfg.feeders[0];
      add(g, 'path', { class: 'wire', d: 'M' + fx + ' ' + YB + 'V' + (YB + 34) + 'M' + fx + ' ' + (YB + 54) + 'V' + (YB + 96) });
      breaker(g, fx, YB + 44, false);
      tag(g, q[1] > 0 ? fx + 10 : fx - 64, YB + 46, cap, !holdTags && fp === 'board' && Iboard > cap);
      busbar(g, fx - 24, fx + 24, YB + 96);
      txt(g, fx + (q[1] > 0 ? 30 : -30), YB + 102, 'tm', 'DB', q[1] > 0 ? 'start' : 'end');
    });
    var names = src.map(function (x) { return x.id; }), nameList = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names.join('');
    var out = { bottom: YB + 112, words: 'A ' + vname(cfg.kV) + ' board fed by ' + nameList + (names.indexOf('G2') >= 0 ? (g2 ? ', with G2 running in parallel' : ', with G2 off') : '') + '. Each breaker has a tag with its breaking capacity.' };
    if (fp !== 'none') {
      var tx = xs[src.map(function (z) { return z.id; }).indexOf('T')] || xs[0];
      var roomy = panel() === 'none';   // no panel: the fault and its current sit at the busbar's right end
      var yb = fp === 'hv' ? top + 10 : YB, xf = fp === 'hv' ? tx - 46 : roomy ? 250 : 24, I = fp === 'hv' ? Ihv : Iboard, Sx = fp === 'hv' ? cfg.hv.MVA : Sboard;
      flash(g, xf, yb - 4);
      if (fp === 'board' && ask !== 'fit') {
        if (roomy) { if (ask === 'kA') { txt(g, 272, YB + 6, 'tb', 'fault'); askTag(g, 318, YB + 6, 40, '?'); } else txt(g, 272, YB + 6, 'tb', 'fault ' + sig(I) + ' kA'); }
        else if (ask === 'kA') askTag(g, 268, YB - 13, 40, '?', 'end'); else txt(g, 268, YB - 12, 'tb', sig(I) + ' kA', 'end');
      }
      out.fault = { I: I, S: Sx, kV: fp === 'hv' ? cfg.hv.kV : cfg.kV, n: running.length, hv: fp === 'hv' };
      if (fp === 'hv') { if (ask === 'kA') askTag(g, tx + 90, top + 16, 40, '?'); else txt(g, tx + 90, top + 16, 'tb', sig(I) + ' kA'); }
      out.words += ' A fault on the ' + (fp === 'hv' ? vname(cfg.hv.kV) + ' busbar' : 'board') + '.';
      var bad = !holdTags && (fp === 'hv' ? cfg.hv.cap && Ihv > cfg.hv.cap : running.concat(cfg.feeders.map(function (c) { return { cap: c }; })).some(function (x) { return Iboard > x.cap; }));
      if (bad) out.words += ' A tag is red: that breaker cannot break this fault.';
    }
    return out;
  }
  function boardWork(g, x, y, f, s, ask) {   // I = S ÷ (√3 × VL), as numbered lines
    if (!f || !s.work || ask) return y;
    var L = [];
    if (f.n > 1 && !f.hv) {
      var parts = cfg.sources.filter(function (q) { return (Array.isArray(S().sources) ? S().sources : cfg.sources.map(function (z) { return z.id; })).indexOf(q.id) >= 0 && (q.id !== 'G2' || C.G2.get()); });
      L.push(['t', 'S = ' + parts.map(function (q) { return sig(q.MVA); }).join(' + ') + ' = ' + sig(f.S) + ' MVA']);
    } else L.push(['t', 'S = ' + sig(f.S) + ' MVA']);
    L.push(['tb', 'I = S ÷ (√3 × VL)']);
    L.push(['t', '= ' + sig(f.S) + ' ÷ (1.732 × ' + sig(f.kV) + ')']);
    var bot = 1.732 * f.kV;   // three figures below 1 (0.762 at 440 V), four above (19.05 at 11 kV), as the words write it
    L.push(['t', '= ' + sig(f.S) + ' ÷ ' + sig(bot, bot < 1 ? 3 : 4) + ' = ' + sig(f.I) + ' kA']);
    return lines(g, x, y, L);
  }

  // =================== 'chain' (i5, i6): relays, CTs and the race ===================
  function drawChain(g, s, ask, hits, res, I) {
    var fp = C.fault.get(), srcKind = cfg.source, still = !!ask, hold = !!ask;
    if (!pointOK(fp)) fp = 'none';
    var showRes = res && !hold, done = showRes && raceDone(res);
    var open = done ? res.open : [], sup = supply(open), tms = tmsNow();
    var XI = 150, YJ = 124, YB = 200, XA = 60, XF2 = 240;
    // ---- the source ----
    if (srcKind === 'xf') {
      source(g, XI, 22, 14);
      add(g, 'path', { class: 'wire', d: 'M' + XI + ' 36V48M' + XI + ' 88V' + (YB - 70) });
      xfm(g, XI, 63);
      txt(g, XI + 24, 70, 'tm', '11 kV / ' + vname(cfg.kV));
    } else {
      var gs = srcKind === 'gens' ? [[100, 'G1'], [200, 'G2']] : [[XI, 'G1']];
      gs.forEach(function (q) {
        var gx = q[0];
        gen(g, gx, 58);
        txt(g, gx + (s.diff && q[1] === 'G1' ? 34 : 24), 52, 'tb', q[1]);
        add(g, 'path', { class: 'wire', d: 'M' + gx + ' 76V' + 90 + 'M' + gx + ' 110V' + YJ + 'M' + gx + ' 40V22' });
        earth(g, gx, 22);
        breaker(g, gx, 100, open.indexOf(q[1]) >= 0);
      });
      if (gs.length > 1) busbar(g, 84, 216, YJ); else add(g, 'path', { class: 'wire', d: 'M' + XI + ' ' + YJ + 'V' + YJ });
      add(g, 'path', { class: 'wire', d: 'M' + XI + ' ' + YJ + 'V' + (YB - 70) });
      if (s.diff) {   // the differential zone round G1: a CT each side, its relay
        var gx1 = gs[0][0];
        add(g, 'rect', { class: 'zone', x: gx1 - 30, y: 26, width: 60, height: 60, rx: 6 });
        add(g, 'circle', { class: 'ct', cx: gx1, cy: 33, r: 6 });
        add(g, 'circle', { class: 'ct', cx: gx1, cy: 82, r: 6 });
        add(g, 'rect', { class: 'relay' + (done && res.first === 'diff' ? ' hot' : ''), x: 8, y: 46, width: 46, height: 24, rx: 4 });
        txt(g, 31, 64, 'rlet', 'diff', 'middle');
        add(g, 'path', { class: 'sig', d: 'M' + (gx1 - 6) + ' 33H44V46M' + (gx1 - 6) + ' 82H44V70' });
        if (ask === 'diff') askTag(g, 8, 104, 40, '?');
        else if (fp !== 'none' && fp !== 'final') {
          var inside = fp === 'gen';
          txt(g, 8, 104, inside ? 'tw' : 'tm', inside ? 'in ≠ out' : 'in = out');
        }
      }
    }
    // ---- the incomer, its CT and relay B ----
    var yBk = YB - 52, yCT = YB - 26, bOpen = open.indexOf('B') >= 0;
    add(g, 'path', { class: 'wire', d: 'M' + XI + ' ' + (yBk + 10) + 'V' + YB });
    breaker(g, XI, yBk, bOpen);
    relayBox(g, s, 'B', XI, yCT, res, done, ask, I, tms, -1);
    // ---- the board ----
    busbar(g, 20, 262, YB);
    txt(g, 264, YB - 12, 'tb', vname(cfg.kV) + ' board', 'end');
    if (cfg.faults.bus && offers('fault')) add(hits, 'rect', { class: 'hit', x: 160, y: YB - 14, width: 104, height: 28, 'data-hit': 'bus' });
    // ---- feeder 1: breaker, CT, relay A, cable, DB, two MCBs ----
    var aOpen = open.indexOf('A') >= 0, yA = YB + 26, yCTa = YB + 50, yDB = YB + 124;
    add(g, 'path', { class: 'wire', d: 'M' + XA + ' ' + YB + 'V' + (yA - 14) + 'M' + XA + ' ' + (yA + 10) + 'V' + yDB });
    breaker(g, XA, yA, aOpen);
    relayBox(g, s, 'A', XA, yCTa, res, done, ask, I, tms, 1);
    busbar(g, XA - 40, XA + 40, yDB);
    txt(g, XA + 46, yDB + 6, 'tm', 'DB');
    [[XA - 22, 'c1'], [XA + 22, 'c2']].forEach(function (c, i) {
      var mOpen = i === 0 && open.indexOf('MCB') >= 0;
      add(g, 'path', { class: 'wire', d: 'M' + c[0] + ' ' + yDB + 'V' + (yDB + 12) + 'M' + c[0] + ' ' + (yDB + 32) + 'V' + (yDB + 50) });
      breaker(g, c[0], yDB + 22, mOpen);
      lamp(g, c[0], yDB + 61, sup[c[1]]);
    });
    txt(g, XA + 44, yDB + 30, 'tm', 'MCB');
    // ---- feeder 2 ----
    add(g, 'path', { class: 'wire', d: 'M' + XF2 + ' ' + YB + 'V' + (yA - 14) + 'M' + XF2 + ' ' + (yA + 10) + 'V' + (yDB - 11) });
    breaker(g, XF2, yA, false);
    lamp(g, XF2, yDB, sup.F2);
    txt(g, XF2 + 16, yDB + 30, 'tm', 'feeder 2', 'middle');
    // ---- fault points ----
    var P = { near: [XA, YB + 82], far: [XA, YB + 104], bus: [196, YB], final: [XA - 22, yDB + 40], gen: [cfg.source === 'xf' ? -99 : (srcKind === 'gens' ? 100 : XI), 58] };
    Object.keys(P).forEach(function (k) {
      if (!pointOK(k) || !offers('fault')) return;
      add(hits, 'circle', { class: 'hit', cx: P[k][0], cy: P[k][1], r: 16, 'data-hit': k });
    });
    if (fp !== 'none' && pointOK(fp)) {
      var pt = P[fp];
      flash(g, pt[0] - 12, pt[1] + 4);
      if (fp === 'near' || fp === 'far') txt(g, pt[0] + 10, pt[1] + 6, 'tb', amps(I));
      if (fp === 'bus') txt(g, pt[0] - 10, pt[1] + 26, 'tb', amps(I), 'end');
      // the fault current's path, while it flows
      if (!done || !res.first) {
        var srcs = srcKind === 'gens' ? [100, 200] : [XI];
        if (fp !== 'gen') {
          srcs.forEach(function (x) { vChevrons(g, x, srcKind === 'xf' ? 92 : 78, YJ, function (y) { return Math.abs(y - 100) < 16; }, still); });
          vChevrons(g, XI, YJ, YB, function (y) { return Math.abs(y - yBk) < 16 || Math.abs(y - yCT) < 10; }, still);
          if (fp !== 'bus') vChevrons(g, XA, YB, pt[1], function (y) { return Math.abs(y - yA) < 16 || Math.abs(y - yCTa) < 10 || Math.abs(y - YB) < 8; }, still);
        }
      }
    }
    return { bottom: yDB + 76, words: 'A single-line diagram: ' + (srcKind === 'xf' ? 'a transformer' : srcKind === 'gens' ? 'generators G1 and G2' : 'generator G1') + ' through the incomer, worked by relay B, onto the ' + vname(cfg.kV) + ' board; feeder 1, worked by relay A, to a DB with two MCBs; feeder 2.' +
      (fp !== 'none' ? ' A fault ' + ({ near: 'just past feeder 1\'s breaker', far: 'further down feeder 1', bus: 'on the board', final: 'on a final circuit', gen: 'inside G1' })[fp] + '.' : '') +
      (done && res.first ? ' ' + ({ A: 'Feeder 1\'s breaker opens.', B: 'The incomer opens: the whole board loses supply.', MCB: 'Only that circuit\'s MCB opens.', diff: 'The differential relay opens G1\'s breaker.' })[res.first] : '') };
  }
  function pointOK(k) {
    if (k === 'final') return true;
    if (k === 'gen') return !!S().diff && cfg.source !== 'xf';
    return !!cfg.faults[k];
  }
  function relayBox(g, s, k, x, yct, res, done, ask, I, tms, side) {
    var r = cfg.relays[k], bx = side > 0 ? x + 14 : x - 42, by = yct - 12, hot = done && res && (res.first === k || (k === 'B' && res.also));
    add(g, 'circle', { class: 'ct', cx: x, cy: yct, r: 7 });
    add(g, 'path', { class: 'sig', d: 'M' + (x + 7 * side) + ' ' + yct + 'H' + (side > 0 ? bx : bx + 28) });
    add(g, 'rect', { class: 'relay' + (hot ? ' hot' : ''), x: bx, y: by, width: 28, height: 24, rx: 4 });
    txt(g, bx + 14, by + 18, 'rlet', k, 'middle');
    add(g, 'path', { class: 'trip', d: 'M' + (bx + 14) + ' ' + by + 'V' + (yct - 26) + 'H' + (x + 6 * side) });   // it trips its breaker
    if (s.ratios && r.ct) {
      if (side > 0) txt(g, x - 12, yct + 6, 'tm', sig(r.ct, 4) + '/1', 'end');
      else txt(g, x + 12, yct - 12, 'tm', sig(r.ct, 4) + '/1');
    }
    // its wait: a bar that fills as the wait runs
    var fill = 0;
    if (res && !ask && isFinite(res.times[k])) fill = K.clamp(raceTau(res) / res.times[k], 0, 1);
    add(g, 'rect', { class: 'prog', x: bx, y: by + 28, width: 28, height: 6, rx: 2 });
    if (fill > 0.01) add(g, 'rect', { class: 'progf', x: bx, y: by + 28, width: r1(28 * fill), height: 6, rx: 2 });
    var tx = side > 0 ? bx + 36 : bx - 8, an = side > 0 ? 'start' : 'end';
    if (s.relays === 'values' && side < 0) { tx = 2; an = 'start'; }   // B's figures start at the left edge, so a long one is never clipped
    if (s.relays === 'values' && I > 0 && r.ct) {
      var ir = I / r.ct, M = I / pickup(r);
      if (ask === 'i' + k) askTag(g, tx, yct - 2, 40, '?', an); else txt(g, tx, yct - 2, 't', sig(ir) + ' A', an);
      if (ask === 'm' + k) askTag(g, tx, yct + 20, 40, '?', an); else txt(g, tx, yct + 18, 't', sig(M) + ' × setting', an);
    } else {
      var vx = side > 0 ? tx : 4, vy = side > 0 ? yct + 6 : yct - 22, va = side > 0 ? 'start' : 'start';   // B's verdict sits up and left, clear of its box
      if (hot && k === 'B' && res.also) txt(g, vx, vy, 'tw', 'could trip too', va);
      else if (done && res && res.first === k && res.seen.length > 1) txt(g, vx, vy, 'tn', 'trips first', va);
    }
  }

  // ---- the race: a runner climbs the fault line on the chart, log time ----
  var DEC = 1.4;   // decades of time a display second
  function tFirst(res) { return res.first === 'A' || res.first === 'B' ? res.times[res.first] : NaN; }
  function raceTau(res) {   // the time reached so far, s (with no motion, the race is over)
    var t0 = cfg.axes.t[0], tf = tFirst(res);
    var tau = still ? Infinity : t0 * Math.pow(10, raceD * DEC);
    return isFinite(tf) ? Math.min(tau, tf) : tau;
  }
  function raceDone(res) {
    if (!res.first) return false;
    if (res.first === 'MCB' || res.first === 'diff') return still || raceD > 0.7;
    return raceTau(res) >= tFirst(res) - 1e-12;
  }

  // =================== 'tcc': the time-current chart ===================
  function drawTcc(g, s, ask, hits, box, res, I) {
    var mode = s.tcc === 'M' ? 'M' : 'A', X0 = box.x0, X1 = box.x1, Y0 = box.y0, Y1 = box.y1;
    var xr = mode === 'M' ? [1, 100] : cfg.axes.I, tr = cfg.axes.t;
    var lx = function (v) { return X0 + (Math.log10(v) - Math.log10(xr[0])) / (Math.log10(xr[1]) - Math.log10(xr[0])) * (X1 - X0); };
    var ly = function (t) { return Y1 - (Math.log10(t) - Math.log10(tr[0])) / (Math.log10(tr[1]) - Math.log10(tr[0])) * (Y1 - Y0); };
    // grid: each main line ten times the last
    for (var e = Math.ceil(Math.log10(xr[0]) - 1e-9); e <= Math.floor(Math.log10(xr[1]) + 1e-9); e++) {
      var v = Math.pow(10, e), x = r1(lx(v));
      add(g, 'line', { class: 'gridl', x1: x, y1: Y0, x2: x, y2: Y1 });
      txt(g, x, Y1 + 20, 'tm', mode === 'M' ? sig(v) : group(v), 'middle');
    }
    for (var e2 = Math.ceil(Math.log10(tr[0]) - 1e-9); e2 <= Math.floor(Math.log10(tr[1]) + 1e-9); e2++) {
      var tv = Math.pow(10, e2), y = r1(ly(tv));
      add(g, 'line', { class: 'gridl', x1: X0, y1: y, x2: X1, y2: y });
      txt(g, X0 - 6, y + 5, 'tm', String(+tv.toPrecision(2)), 'end');
    }
    add(g, 'rect', { class: 'axis', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });
    txt(g, X0 - 6, Y0 - 10, 'ta', 'time (s)', 'start');
    if (s.half && mode !== 'M') {   // halfway along the first decade on a log axis: 10^0.5 times its start, about 316 from 100
      var hv = xr[0] * Math.sqrt(10), hx = r1(lx(hv));
      add(g, 'line', { class: 'guide', x1: hx, y1: Y0 + 28, x2: hx, y2: Y1 });
      txt(g, hx + 4, Y1 - 8, 'tb', sig(hv));
    }
    txt(g, (X0 + X1) / 2, Y1 + 42, 'ta', mode === 'M' ? 'multiple of setting' : 'current (A)', 'middle');
    var tms = tmsNow(), floor = !!s.floor;
    function curve(cls, fnT, xmin) {   // t(x) on the chart, clipped to the box (no clip-path: the self-test reads real ends)
      var pts = [], n = 140, prev = null;
      for (var k = 0; k <= n; k++) {
        var xv = Math.pow(10, Math.log10(Math.max(xr[0], xmin)) + (Math.log10(xr[1]) - Math.log10(Math.max(xr[0], xmin))) * k / n);
        var t = fnT(xv), inside = isFinite(t) && t <= tr[1] && t >= tr[0];
        if (inside && prev && !prev.inside && isFinite(prev.t) && prev.t > tr[1]) {   // enters at the top
          var lo = prev.x, hi = xv;
          for (var j = 0; j < 40; j++) { var mid = Math.sqrt(lo * hi); if (fnT(mid) > tr[1]) lo = mid; else hi = mid; }
          pts.push([lx(hi), ly(Math.min(tr[1], fnT(hi)))]);
        }
        if (inside) pts.push([lx(xv), ly(t)]);
        prev = { x: xv, t: t, inside: inside };
      }
      if (pts.length > 1) add(g, 'polyline', { class: cls, points: pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') });
      return pts;
    }
    var labels = [];
    if (mode === 'M') {
      var rk = s.relay === 'B' ? 'B' : 'A', tm1 = s.mark10 ? 1 : tms[rk];
      var fnM = function (M) { return tSI(floor && M > 20 ? 20 : M, tm1); };
      var pm = curve('cA', fnM, 1.0001);
      var tEndM = fnM(xr[1]);
      if (pm.length) labels.push([X1 - 6, ly(tEndM) + 24, 'TMS ' + sig(tm1), 'end']);
      if (floor) { txt(g, lx(40), ly(fnM(40)) - 10, 'tn', 'floor', 'middle'); }
      if (s.mark10) {
        var p10 = [lx(10), ly(tSI(10, 1))];
        add(g, 'line', { class: 'guide', x1: r1(p10[0]), y1: r1(p10[1]), x2: r1(p10[0]), y2: Y1 });
        add(g, 'line', { class: 'guide', x1: X0, y1: r1(p10[1]), x2: r1(p10[0]), y2: r1(p10[1]) });
        add(g, 'circle', { class: 'dA', cx: r1(p10[0]), cy: r1(p10[1]), r: 6 });
        txt(g, p10[0] - 10, p10[1] + 24, 'tb', '3 s at 10 ×', 'end');
      }
      if (C.M && (Array.isArray(s.controls) && s.controls.indexOf('M') >= 0 || s.M != null)) {
        var Mv = C.M.get(), tM = fnM(Mv);
        if (ask === 'tM') {   // the multiple marked on the axis, its dot held back until answered
          var ax = r1(lx(Mv));
          add(g, 'line', { class: 'guide', x1: ax, y1: Y1 - 34, x2: ax, y2: Y1 });
          askTag(g, ax, Y1 - 40, 40, '?', 'middle');
          txt(g, ax + 6, Y1 - 8, 'tb', sig(Mv, 2) + ' ×');
        } else if (isFinite(tM) && tM >= tr[0] && tM <= tr[1] && !(s.mark10 && Math.abs(Mv - 10) < 0.5)) {
          add(g, 'circle', { class: 'dB', cx: r1(lx(Mv)), cy: r1(ly(tM)), r: 7 });
          var mxp = lx(Mv), myp = ly(tM);
          if (ask === 'tM') askTag(g, mxp + 12, myp - 14, 40, '?'); else if (!(floor && Mv > 20)) txt(g, mxp + 10, myp - 12, 'tb', secs(tM));   // on the floor: no figure
        }
      }
      labels.forEach(function (l) { txt(g, l[0], l[1], 'tn', l[2], l[3]); });
      return { bottom: Y1 + 50, words: 'The standard inverse curve against the multiple of setting: the bigger the multiple, the shorter the wait' + (floor ? ', levelling off at a floor.' : '.') };
    }
    var plot = Array.isArray(s.plot) ? s.plot : s.plot ? [s.plot] : ['A', 'B'];
    var cls = { A: 'cA', B: 'cB' };
    var ends = [];
    plot.forEach(function (k) {
      var r = cfg.relays[k], P = pickup(r);
      var pts = curve(cls[k], function (Iv) { return tripTime(r, Iv, tms[k], floor); }, P * 1.0001);
      if (pts.length) { var e = pts[pts.length - 1]; ends.push({ k: k, x: e[0] >= X1 - 1 ? X1 + 5 : e[0] + 6, y: e[0] >= X1 - 1 ? e[1] + 6 : e[1] - 8 }); }
    });
    // each curve's letter just past its right-hand end, outside the box; nudged apart when the two ends meet
    if (ends.length === 2 && Math.abs(ends[0].y - ends[1].y) < 17) { var hi = ends[0].y < ends[1].y ? 0 : 1; ends[hi].y = ends[1 - hi].y - 17; }
    ends.forEach(function (e) { txt(g, e.x, e.y, e.k === 'A' ? 'tn' : 'ta', e.k); });
    // the fault line, the crossings, the runner
    var out = { bottom: Y1 + 50, words: 'Time against current on log-log axes: ' + plot.map(function (k) { return 'relay ' + k + '\'s curve'; }).join(' and ') + '.' };
    if (res && I > 0 && (res.seen.length || res.first === 'A' || res.first === 'B' || Object.keys(res.times).length)) {
      var fx = r1(lx(K.clamp(I, xr[0], xr[1])));
      add(g, 'line', { class: 'fline', x1: fx, y1: Y0, x2: fx, y2: Y1 });
      var dots = [];
      plot.forEach(function (k) {
        var t = res.times[k];
        if (t == null || !isFinite(t) || t > tr[1] || t < tr[0]) return;
        dots.push({ k: k, t: t, y: ly(t) });
      });
      dots.sort(function (a, b) { return b.y - a.y; });
      if (ask !== 'first') dots.forEach(function (d) { add(g, 'circle', { class: d.k === 'A' ? 'dA' : 'dB', cx: fx, cy: r1(d.y), r: 6 }); });
      if (!ask && res.first !== 'MCB' && res.first !== 'diff') {
        var tau = raceTau(res);
        if (tau >= tr[0]) add(g, 'circle', { class: 'runner', cx: fx, cy: r1(Math.max(Y0, ly(Math.min(tau, tr[1])))), r: 5 });
      }
      // the gap and the margin, under the chart
      var y = Y1 + 66, tl = X0 - 40;
      if (ask !== 'first') plot.forEach(function (k) {   // each relay's trip time, read where the line crosses its curve
        var t = res.times[k];
        if (t == null) return;
        var lab = (k === 'A' ? 'A' : 'B') + ' trips in ';
        if (ask === 't' + k) { var tt = txt(g, tl, y, k === 'A' ? 'tn' : 'ta', lab); askTag(g, tl + (tt.getComputedTextLength ? tt.getComputedTextLength() : 90) + 4, y, 40, '?'); }
        else txt(g, tl, y, k === 'A' ? 'tn' : 'ta', isFinite(t) ? lab + secs(t) : k + ' never starts: under its setting');
        y += 24;
      });
      if (ask !== 'first' && res.times.A != null && res.times.B != null && isFinite(res.times.A) && isFinite(res.times.B) && plot.length > 1) {
        var gap = res.times.B - res.times.A, ok = gap >= cfg.margin;
        var shown = +secs(res.times.B).replace(' s', '') - +secs(res.times.A).replace(' s', '');   // the two times as shown, subtracted
        if (gap >= 0 || ask) { valued(g, X0 - 40, y, 'gap ' + (ask === 'gap' || ask === 'tA' || ask === 'tB' ? '' : secs(res.times.B).replace(' s', '') + ' − ' + secs(res.times.A).replace(' s', '') + ' = '), secs(Math.max(0, shown)), ask === 'gap' || ask === 'tA' || ask === 'tB', 't'); y += 24; }
        if (!ask && s.verdict !== false) {   // verdict: false leaves out the margin's line (before the margin is taught)
          if (gap < 0) txt(g, X0 - 40, y, 'tw', 'crossed: B trips first');
          else if (ok) txt(g, X0 - 40, y, 'tn', 'margin ' + sig(cfg.margin) + ' s: they grade');
          else {
            txt(g, X0 - 40, y, 'tw', 'under the ' + sig(cfg.margin) + ' s margin');
            add(g, 'circle', { class: 'why', cx: X1 - 10, cy: y - 6, r: 13 });
            txt(g, X1 - 10, y, 'q', '?', 'middle');
            add(hits, 'circle', { class: 'hit', cx: X1 - 10, cy: y - 6, r: 18, 'data-hit': 'why' });
            if (whyOpen) {
              var W = cfg.why, nx = X0 - 46, ny = Y0 + 8, nw = X1 - nx + 4;
              add(g, 'rect', { class: 'note', x: nx, y: ny, width: nw, height: 16 + W.length * 22, rx: 8 });
              W.forEach(function (l, i) { txt(g, nx + 10, ny + 26 + i * 22, 't', l); });
            }
          }
          y += 24;
        }
        out.words += ' At ' + amps(I) + ', A trips in ' + secs(res.times.A) + ' and B in ' + secs(res.times.B) + '.';
      }
      out.bottom = Math.max(out.bottom, y - 8);
    }
    return out;
  }

  // =================== 'arc': one breaker opened up ===================
  function arcTimes(s) {
    var half = 1000 / (2 * cfg.f), tOpen = 2.15 * half, tOut = (s.hot ? 4 : 3) * half, tEnd = (s.hot ? 5 : 4.6) * half;
    return { half: half, tOpen: tOpen, tOut: tOut, tEnd: tEnd };
  }
  function drawArc(g, s, ask, box) {
    var T = arcTimes(s), wide = box.wide, now = s.t != null ? +s.t : s.opened ? T.tEnd : arcRun ? arcT : T.tOpen;
    if (ask === 'zero') now = Math.min(now, T.tOpen + 0.35 * (T.tOut - T.tOpen));
    var gap = 46 * K.clamp((now - T.tOpen) / (0.4 * T.half), 0, 1), live = now > T.tOpen && now < T.tOut, med = C.medium.get();
    // ---- the contacts, centred in their area ----
    var A = wide ? { x0: 20, x1: 280 } : { x0: box.x0, x1: box.x1 }, mid = (A.x0 + A.x1) / 2, cy = 132;
    var fx = mid - 30, mx = fx + 6 + gap;
    var names = { air: 'An air circuit breaker', vacuum: 'A vacuum breaker', sf6: 'An SF6 breaker' };
    txt(g, A.x0 + 4, 34, 'th', names[med]);
    if (med === 'air') {   // the arc chute: splitter plates above the contacts
      for (var i = 0; i < 6; i++) add(g, 'rect', { class: 'plateS', x: fx - 14 + i * 16, y: cy - 82, width: 6, height: 44 });
      txt(g, fx - 22, cy - 54, 'tm', 'arc chute', 'end');
    } else add(g, 'rect', { class: 'shell', x: fx - 76, y: cy - 46, width: 198, height: 100, rx: med === 'vacuum' ? 22 : 8 });
    if (med === 'vacuum') add(g, 'rect', { class: 'brk', x: fx - 14, y: cy - 20, width: 86, height: 40, rx: 6 });
    add(g, 'path', { class: 'wire', d: 'M' + (A.x0 + 6) + ' ' + cy + 'H' + (fx - 20) + 'M' + (mx + 56) + ' ' + cy + 'H' + (A.x1 - 4) });
    add(g, 'rect', { class: 'contact', x: fx - 20, y: cy - 14, width: 20, height: 28, rx: 2 });
    add(g, 'rect', { class: 'contact', x: mx, y: cy - 8, width: 56, height: 16, rx: 2 });
    txt(g, fx - 22, cy + 38, 'tm', 'fixed', 'end');
    txt(g, mx + 4, cy + 38, 'tm', 'moving');
    if (live && gap > 1) {   // the arc between the faces
      var rise = med === 'air' ? 46 * K.clamp((now - T.tOpen) / (T.tOut - T.tOpen), 0, 1) : 0, x1 = fx, x2 = mx, n = 8, d = 'M' + x1 + ' ' + cy;
      add(g, 'ellipse', { class: 'arcglow', cx: r1((x1 + x2) / 2), cy: r1(cy - rise * 0.6), rx: r1((x2 - x1) / 2 + 8), ry: r1(10 + rise * 0.5), opacity: 0.7 });
      for (var k = 1; k < n; k++) { var u = k / n, bow = Math.sin(Math.PI * u) * rise; d += 'L' + r1(x1 + (x2 - x1) * u) + ' ' + r1(cy - bow + ((k % 2) ? -4 : 4)); }
      add(g, 'path', { class: 'arc', d: d + 'L' + x2 + ' ' + cy });
      if (med === 'vacuum') for (var v = 0; v < 7; v++) add(g, 'circle', { class: 'vap', cx: r1(x1 + 4 + ((v * 37 + flow * 40) % Math.max(4, x2 - x1 - 8))), cy: r1(cy - 18 + ((v * 23) % 36)), r: 2 });
      if (med === 'sf6') { var gx = (x1 + x2) / 2; add(g, 'path', { class: 'gas', d: 'M' + r1(gx) + ' ' + (cy + 30) + 'V' + (cy + 14) + 'M' + r1(gx - 5) + ' ' + (cy + 21) + 'L' + r1(gx) + ' ' + (cy + 14) + 'L' + r1(gx + 5) + ' ' + (cy + 21) }); }
      if (med !== 'air') txt(g, (x1 + x2) / 2, cy - 20, 'tb', 'arc', 'middle');
      else txt(g, fx + 96, cy - rise - 8, 'tb', 'arc');
    }
    var yl = cy + 78;
    if (med !== 'air') { txt(g, mid, yl, 't', med === 'vacuum' ? 'a vacuum, and a metal shield' : 'SF6 gas under pressure', 'middle'); yl += 24; }
    if (s.temp) { txt(g, mid, yl, 't', 'core 20 000 to 25 000 K', 'middle'); yl += 24; }
    // ---- the current against time ----
    var py0 = wide ? 60 : yl + 22, P = wide ? { x0: 312, x1: 545, y0: py0, y1: py0 + 170 } : { x0: box.x0 + 10, x1: box.x1 - 4, y0: py0, y1: py0 + 140 };
    var zy = (P.y0 + P.y1) / 2, amp = (P.y1 - P.y0) / 2 - 10, tx = function (t) { return P.x0 + t / T.tEnd * (P.x1 - P.x0); };
    add(g, 'line', { class: 'axis', x1: P.x0, y1: P.y0, x2: P.x0, y2: P.y1 });
    add(g, 'line', { class: 'axis', x1: P.x0, y1: zy, x2: P.x1, y2: zy });
    txt(g, P.x0, P.y0 - 10, 'ta', 'current');
    for (var tk = 0; tk <= T.tEnd + 1e-9; tk += 20) txt(g, tx(tk), P.y1 + 20, 'tm', String(tk), 'middle');
    txt(g, P.x1, P.y1 + 42, 'ta', 'time (ms)', 'end');
    var pts = [], stop = Math.min(now, T.tEnd), out = T.tOut;
    for (var q = 0; q <= 240; q++) {
      var t = T.tEnd * q / 240; if (t > stop) break;
      var iv = t >= out ? 0 : Math.sin(2 * Math.PI * cfg.f * t / 1000);
      pts.push(r1(tx(t)) + ',' + r1(zy - amp * iv));
    }
    if (pts.length > 1) add(g, 'polyline', { class: 'wave', points: pts.join(' ') });
    var xo = r1(tx(T.tOpen));
    if (now > T.tOpen - 1e-9 && (arcRun || s.opened || s.t != null || ask)) {
      add(g, 'line', { class: 'guide', x1: xo, y1: P.y0, x2: xo, y2: P.y1 });
      txt(g, xo + 4, P.y0 - 10, 'tm', 'contacts part');
    }
    if (ask === 'zero') askTag(g, tx(now) + 26, zy + 6, 40, '?', 'middle');   // on the axis past the hidden trace: not at the answer's time
    else if (now >= T.tOut) {
      var xz = r1(tx(T.tOut));
      add(g, 'line', { class: 'guide', x1: xz, y1: P.y0 + 10, x2: xz, y2: P.y1 });
      txt(g, xz + 4, P.y1 - 4, 'tb', 'arc out');
    }
    if (s.zeros) {   // the time between two current zeros, under the first loop
      var za = r1(tx(T.half)), zb = r1(tx(2 * T.half)), yb = zy - 8;
      add(g, 'path', { class: 'gapb', d: 'M' + za + ' ' + (yb + 6) + 'V' + yb + 'H' + zb + 'V' + (yb + 6) });
      if (ask === 'gap') askTag(g, (za + zb) / 2, yb - 8, 40, '?', 'middle');
      else txt(g, (za + zb) / 2, yb - 8, 't', sig(T.half, 2) + ' ms', 'middle');
    }
    var state = now < T.tOpen + 1e-9 ? 'closed, the current flowing' : now < T.tOut ? 'parting, the arc carrying the current' : 'open, the arc out at a current zero';
    return { bottom: P.y1 + 50, words: names[med] + ', opened up: its contacts ' + state + '. Below, the current against time.' };
  }

  // =================== 'ef': one feeder, all three lines ===================
  function drawEf(g, s, ask, box) {
    var e = cfg.ef, leak = C.leak.get() ? (s.leakA != null ? +s.leakA : e.leak) : 0, x0 = box.x0 + 8, x1 = box.x1 - 6;
    var ys = [60, 94, 128], xct = x0 + 70, xl = x1 - 26, worst = e.load + leak;
    txt(g, x0, 26, 'th', 'One feeder, all three lines');
    ys.forEach(function (y, i) {
      add(g, 'path', { class: 'wire', d: 'M' + x0 + ' ' + y + 'H' + (xct - 8) + 'M' + (xct + 8) + ' ' + y + 'H' + xl });
      add(g, 'circle', { class: 'ct', cx: xct, cy: y, r: 8 });
      txt(g, x0, y - 6, 'tb', 'L' + (i + 1));
      txt(g, xct + 16, y - 6, 't', i === 2 && leak ? sig(e.load) + ' + ' + sig(leak) + ' A' : sig(e.load) + ' A');
      chevron(g, xct + 30 + ((flow * 20) % 20), y, 1, 0);
    });
    add(g, 'rect', { class: 'res', x: xl, y: ys[0] - 14, width: 26, height: ys[2] - ys[0] + 28, rx: 3 });
    txt(g, xl + 13, ys[2] + 34, 'tm', 'load', 'middle');   // under its box, clear of the leak's flash
    if (leak) {   // a leak from L3 to earth
      var lx = xl - 46;
      add(g, 'circle', { class: 'node', cx: lx, cy: ys[2], r: 3.5 });
      add(g, 'path', { class: 'wire', d: 'M' + lx + ' ' + ys[2] + 'V' + (ys[2] + 46) });
      flash(g, lx + 14, ys[2] + 30);
      earth(g, lx, ys[2] + 46);
      txt(g, lx - 8, ys[2] + 40, 'tw', 'leak', 'end');
    }
    // the three CTs together feed the phase relays, and their sum the earth-fault relay
    add(g, 'rect', { class: 'brk', x: xct - 14, y: ys[0] - 14, width: 28, height: ys[2] - ys[0] + 28, rx: 8 });
    var yr = ys[2] + 84, ph = worst / e.ct, efI = leak / e.ct, M = efI / e.efSet;
    add(g, 'path', { class: 'sig', d: 'M' + xct + ' ' + (ys[2] + 14) + 'V' + (yr - 30) + 'H' + (x0 + 40) + 'V' + (yr - 12) + 'M' + xct + ' ' + (yr - 30) + 'H' + (x0 + 160) + 'V' + (yr - 12) });
    add(g, 'rect', { class: 'relay', x: x0, y: yr - 12, width: 80, height: 26, rx: 4 });
    txt(g, x0 + 40, yr + 6, 'rlet', 'phase', 'middle');
    add(g, 'rect', { class: 'relay' + (M > 1 && !ask ? ' hot' : ''), x: x0 + 110, y: yr - 12, width: 100, height: 26, rx: 4 });
    txt(g, x0 + 160, yr + 6, 'rlet', 'EF: the sum', 'middle');
    var y = yr + 42;
    if (ask === 'phase') { txt(g, x0, y, 't', 'phase relays:'); askTag(g, x0 + 112, y, 40, '?'); y += 24; }
    else { txt(g, x0, y, 't', 'phase: ' + sig(worst) + ' ÷ ' + sig(e.ct) + ' = ' + sig(ph) + ' A'); y += 22; txt(g, x0, y, ph > e.set ? 'tw' : 'tm', ph > e.set ? 'over its ' + sig(e.set) + ' A: it starts' : 'under its ' + sig(e.set) + ' A: no start'); y += 26; }
    if (ask !== 'ef') { valued(g, x0, y, 'EF: ' + sig(leak) + ' ÷ ' + sig(e.ct) + ' = ', sig(efI) + ' A', false, 't'); y += 24; }   // asking 'ef': one 'EF: ?' line
    valued(g, x0, y, 'EF: ' + (ask === 'ef' ? '' : sig(efI) + ' ÷ ' + sig(e.efSet) + ' = '), sig(M) + ' × setting', ask === 'efM' || ask === 'ef', M > 1 && !ask ? 'tw' : 't');
    return { bottom: y + 14, words: 'One three-wire feeder: three lines, a CT on each, the phase relays, and the earth-fault relay on their sum.' + (leak ? ' ' + sig(leak) + ' A leaks to earth from L3.' : ' No leak: the three currents sum to zero.') };
  }

  // =================== the frame ===================
  var lastRes = null;
  function currentI() { return C.I.get(); }
  function draw() {
    if (!svg) return;
    var s = S(), ask = askOf(), L = layout(), Pn = panel();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {}), hits = add(svg, 'g', {});
    var I = currentI(), fp = C.fault.get(), res = null;
    if (L === 'chain' && fp !== 'none' && pointOK(fp)) res = chainResult(fp, I, tmsNow(), !!s.floor);
    lastRes = res;
    var bottom = 0, words = '';
    var left = null;
    if (L === 'board') left = drawBoard(g, s, ask, hits);
    else if (L === 'chain') left = drawChain(g, s, ask, hits, res, I);
    if (left) { bottom = left.bottom; words = left.words; }
    var box = L === 'none' ? { x0: 70, x1: 520, y0: 40, y1: 300, wide: true } : { x0: 300, x1: 548, y0: 40, y1: 300 };
    var right = null;
    if (Pn === 'arc') right = drawArc(g, s, ask, L === 'none' ? { x0: 20, x1: 545, wide: true } : box);
    else if (Pn === 'tcc') right = drawTcc(g, s, ask, hits, L === 'none' ? { x0: 90, x1: 520, y0: 40, y1: 290 } : { x0: 346, x1: 528, y0: 34, y1: 262 }, res, I);
    else if (Pn === 'ef') right = drawEf(g, s, ask, box);
    else if (L === 'board' && left && left.fault) { var yy = boardWork(g, 300, 60, left.fault, s, ask); right = { bottom: yy, words: '' }; }
    if (Pn !== 'none' && L === 'board' && left && left.fault && s.work) bottom = Math.max(bottom, boardWork(g, 12, bottom + 14, left.fault, s, ask));
    if (right) { bottom = Math.max(bottom, right.bottom); words += (words ? ' ' : '') + right.words; }
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(Math.max(220, bottom + 6)));
    svg.setAttribute('aria-label', words);
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = Array.isArray(s.controls) ? s.controls : [], L = layout(), Pn = panel();
    var home = { fault: L !== 'none', G2: L === 'board', I: Pn === 'tcc' && s.tcc !== 'M', tA: Pn === 'tcc', tB: Pn === 'tcc', M: Pn === 'tcc' && s.tcc === 'M', medium: Pn === 'arc', leak: Pn === 'ef' };
    var askHides = { fault: ['first', 'kA', 'fit', 'S', 'diff'], G2: ['kA', 'fit', 'S'], I: ['first', 'tA', 'tB', 'gap', 'iA', 'iB', 'mA', 'mB'], tA: ['tms', 'tA', 'tB', 'gap', 'first'], tB: ['tms', 'tA', 'tB', 'gap', 'first'], M: ['tM'], medium: ['zero'], leak: ['ef', 'efM', 'phase'] };
    Object.keys(home).forEach(function (k) { vis(C[k], want.indexOf(k) >= 0 && home[k] && !(ask && askHides[k].indexOf(ask) >= 0)); });
    if (openBtn) openBtn.el.style.display = want.indexOf('open') >= 0 && Pn === 'arc' && s.t == null && !ask ? '' : 'none';
    // the fault buttons offered are the points this layout has
    var vals = ['none', 'hv', 'board', 'bus', 'near', 'far', 'final', 'gen'];
    var hasT = (Array.isArray(s.sources) ? s.sources : cfg.sources.map(function (x) { return x.id; })).indexOf('T') >= 0 && cfg.sources.some(function (x) { return x.id === 'T'; });
    Array.prototype.forEach.call(C.fault.el.querySelectorAll('button'), function (b, i) {
      var v = vals[i], ok = v === 'none' || (L === 'board' ? v === 'board' || (v === 'hv' && hasT) : L === 'chain' && ['bus', 'near', 'far', 'final', 'gen'].indexOf(v) >= 0 && pointOK(v));
      b.style.display = ok ? '' : 'none';
    });
  }

  function onHit(ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-hit]') : null;
    if (!t || (card && card.asking())) return;
    var k = t.getAttribute('data-hit');
    if (k === 'why') { whyOpen = !whyOpen; K.reveal(); return; }
    if (!offers('fault')) return;   // no clicking fault points on a step without the Fault on control
    var now = C.fault.get();
    setFault(now === k ? 'none' : k, false);
    K.reveal();
  }
  function setFault(k, silent) {
    C.fault.set(k, silent);
    var v = cfg.faults[k];
    if (v) C.I.set(v, silent);
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    var ax = deep({ I: [100, 10000], t: [0.01, 10] }, lesson.axes);
    cfg = {
      kV: lesson.kV || 0.44, f: lesson.f || 50, margin: lesson.margin != null ? lesson.margin : 0.4,
      sources: Array.isArray(lesson.sources) && lesson.sources.length ? lesson.sources.map(function (x) { return deep({ MVA: 20, cap: 50 }, x); }) : [{ id: 'G1', MVA: 20, cap: 50 }, { id: 'G2', MVA: 20, cap: 50 }],
      hv: deep({ kV: 11, MVA: 250, cap: null }, lesson.hv), feeders: Array.isArray(lesson.feeders) ? lesson.feeders : [50, 50],
      source: lesson.source === 'gen' || lesson.source === 'xf' ? lesson.source : 'gens',
      relays: { A: deep({ ct: 400, set: 1, tms: 0.1 }, lesson.relays && lesson.relays.A), B: deep({ ct: 2000, set: 1, tms: 0.2 }, lesson.relays && lesson.relays.B) },
      faults: deep({ near: 3000, far: 1000 }, lesson.faults), axes: ax,
      tmsRange: deep({ min: 0.05, max: 1, step: 0.05 }, lesson.tmsRange), Irange: deep({ min: ax.I[0], max: ax.I[1] }, lesson.Irange),
      ef: deep({ load: 300, leak: 60, ct: 400, set: 1, efSet: 0.1 }, lesson.ef),
      why: Array.isArray(lesson.why) ? lesson.why : ['Too close. A\'s breaker is still', 'opening when B\'s wait runs out.', 'So both breakers could trip.'],
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 400', width: '100%', role: 'img', 'aria-label': 'A single-line diagram' });
    card.fig.appendChild(svg);
    svg.addEventListener('pointerdown', onHit);
    C.fault = K.choice({ id: 'fault', label: 'Fault on', options: [{ value: 'none', label: 'None' }, { value: 'hv', label: vname(cfg.hv.kV) }, { value: 'board', label: 'Board' }, { value: 'bus', label: 'Busbar' },
      { value: 'near', label: 'Feeder' }, { value: 'far', label: 'Further' }, { value: 'final', label: 'Final' }, { value: 'gen', label: 'In G1' }], value: 'none', into: card.controls });
    ['none', 'hv', 'board', 'bus', 'near', 'far', 'final', 'gen'].forEach(function (v, i) { var b = C.fault.el.querySelectorAll('button')[i]; if (b) b.addEventListener('click', function () { if (cfg.faults[v]) C.I.set(cfg.faults[v]); }); });
    C.G2 = K.toggle({ id: 'G2', label: 'Second generator in parallel', value: false, into: card.controls });
    C.medium = K.choice({ id: 'medium', label: 'Breaker', options: [{ value: 'air', label: 'Air' }, { value: 'vacuum', label: 'Vacuum' }, { value: 'sf6', label: 'SF6' }], value: 'air', into: card.controls });
    openBtn = K.button({ label: 'Open', into: card.controls, press: function () { var T = arcTimes(S()); arcT = still ? T.tEnd : T.tOpen; arcRun = true; openBtn.setLabel('Open again'); K.refresh(); } });
    C.I = K.control({ id: 'I', label: 'Fault current', min: cfg.Irange.min, max: cfg.Irange.max, value: cfg.faults.near || 1000, log: true, unit: 'A', fmt: function (v) { return amps(v); }, snap: Object.keys(cfg.faults).map(function (k) { return cfg.faults[k]; }).filter(Boolean), into: card.controls });
    var tr = cfg.tmsRange;
    C.tA = K.control({ id: 'tA', label: 'Relay A\'s TMS', min: tr.min, max: tr.max, step: tr.step, value: cfg.relays.A.tms, into: card.controls });
    C.tB = K.control({ id: 'tB', label: 'Relay B\'s TMS', min: tr.min, max: tr.max, step: tr.step, value: cfg.relays.B.tms, into: card.controls });
    C.M = K.control({ id: 'M', label: 'Multiple of setting', min: 1.5, max: 50, value: 10, log: true, fmt: function (v) { return sig(v, 2) + ' ×'; }, snap: [10, 20], into: card.controls });
    C.leak = K.toggle({ id: 'leak', label: 'Leak to earth on L3', value: true, into: card.controls });
    K.update(function () { arrange(); draw(); });
    anim = K.anim({
      button: false, autoplay: true, into: card.controls,
      step: function (dt) {
        var asking = card.asking();
        if (!asking) flow += dt * 0.9;
        // the relay race restarts whenever what it depends on changes
        var key = [layout(), C.fault.get(), Math.round(C.I.get()), C.tA.get(), C.tB.get(), !!S().floor, card.index(), asking].join('|');
        if (key !== raceKey) { raceKey = key; raceD = 0; whyOpen = false; }
        else if (!asking) raceD += dt;
        if (arcRun) {
          var T = arcTimes(S());
          arcT += dt * (arcT < T.tOut ? 3 : 12);
          if (arcT >= T.tEnd) { arcT = T.tEnd; }
        }
        draw();
      },
    });

    // Known answers, worked by hand.
    K.check('Fault levels add: two 20 MVA sets give 40 MVA; at 440 V, I = S ÷ (√3 × VL) gives 26.2 kA for one and 52.5 kA for two (over 50 kA)', function () {
      return K.near(faultKA(20, 0.44), 26.24, 0.01) && K.near(faultKA(40, 0.44), 52.49, 0.01) && faultKA(40, 0.44) > 50 && faultKA(20, 0.44) < 50;
    });
    K.check('250 MVA at 11 kV is 13.1 kA; 30 MVA at 440 V is 39.4 kA', function () { return K.near(faultKA(250, 11), 13.12, 0.01) && K.near(faultKA(30, 0.44), 39.36, 0.01); });
    K.check('Standard inverse: 10 times setting at TMS 1 trips in 2.97 s (about 3 s); 6 times in 3.84 s; TMS 0.1 makes every time ten times shorter', function () {
      return K.near(tSI(10, 1), 2.971, 0.001) && K.near(tSI(6, 1), 3.84, 0.005) && K.near(tSI(10, 0.1) / tSI(10, 1), 0.1, 1e-12) && tSI(20, 1) < tSI(10, 1) && tSI(1, 1) === Infinity;
    });
    K.check('8000 A on the feeder: 400/1 and 2000/1 CTs set at 1 A see 20 A (20 times) and 4 A (4 times); the feeder trips first', function () {
      var A = { ct: 400, set: 1 }, B = { ct: 2000, set: 1 };
      return K.near(8000 / A.ct, 20, 1e-12) && K.near(8000 / pickup(A), 20, 1e-12) && K.near(8000 / pickup(B), 4, 1e-12) && tripTime(A, 8000, 1) < tripTime(B, 8000, 1);
    });
    K.check('Grading at 3000 A: A (300 A, TMS 0.1) trips in 0.30 s; B (500 A) needs TMS 0.7 ÷ 3.84 = 0.18, so 0.2: 0.77 s, a gap of 0.47 s; at TMS 0.1 the gap is under 0.4 s', function () {
      var A = { pickup: 300 }, B = { pickup: 500 }, tA = tripTime(A, 3000, 0.1), tB = tripTime(B, 3000, 0.2);
      return K.near(tA, 0.297, 0.001) && K.near(0.7 / tSI(6, 1), 0.182, 0.001) && K.near(tB, 0.768, 0.002) && tB - tA >= 0.4 && tripTime(B, 3000, 0.1) - tA < 0.4;
    });
    K.check('Earth fault: 60 A leaking with 300 A load and 400/1 CTs: the phase relays see at most 0.9 A (under 1 A); the earth-fault relay 0.15 A, 1.5 times its 0.1 A', function () {
      return K.near(360 / 400, 0.9, 1e-12) && 360 / 400 < 1 && K.near(60 / 400, 0.15, 1e-12) && K.near(60 / 400 / 0.1, 1.5, 1e-9);
    });
    K.check('Crossed curves: with the incomer on a lower TMS than the feeder, a big fault trips the incomer first and the whole board loses supply', function () {
      var save = cfg.relays; cfg.relays = { A: { ct: 400, set: 1, tms: 1 }, B: { ct: 2000, set: 1, tms: 0.1 } };
      var r = chainResult('near', 20000, { A: 1, B: 0.1 }, false), sp = supply(r.open);
      cfg.relays = save;
      return r.first === 'B' && !sp.c1 && !sp.c2 && !sp.F2;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.fault) return;
    C.G2.set(!!state.G2, true);
    C.medium.set(state.medium || 'air', true);
    var t = state.tms || {};
    C.tA.set(t.A != null ? t.A : cfg.relays.A.tms, true);
    C.tB.set(t.B != null ? t.B : cfg.relays.B.tms, true);
    C.fault.set(state.fault || 'none', true);
    var fI = state.I != null ? +state.I : cfg.faults[state.fault] || cfg.faults.near || 1000;
    C.I.set(fI, true);
    C.M.set(state.M != null ? +state.M : 10, true);
    C.leak.set(state.leak !== false, true);
    arcRun = false; arcT = 0; whyOpen = false; raceD = 0;
    if (openBtn) openBtn.setLabel('Open');
  }

  return { mount: mount, show: show };
})();
