/* ===== Power networks: Module 15's network canvas (Electrical power systems and distribution), lessons i1 to i3 =====
   Single-line diagrams, one line standing for all three phases, plus the line model and the phasor sets. Every
   impedance is one number (a size), added as the lessons add them; the voltage before a fault is 1.0 per unit.
   Five views:

   'line'   (i1 parts 1 and 2) a short stretch of line between a source and a load: R and L in series along the
            top conductor, C and G across to the next conductor. A load-current arrow runs through R and L (they
            carry the load current and drop the voltage); a thinner charging-current arrow crosses through C.
   'sld'    (i1 parts 3 to 6, i3 parts 1 to 5) a vertical chain, top down: [the grid] → the HV busbar → the line →
            [the line-end busbar] → the transformer → the LV board. Labels in ohms or per unit (the 'units' switch);
            in per unit the transformer's two linked circles fade to a plain box of its impedance (its ratio drops
            out). Beside it, a panel: the line read from both sides of the transformer, the ratio, working lines,
            a triangle, the fault box, the Thevenin equivalent. Where the step offers 'fault', click a busbar to put a
            three-phase fault on it.
   'feeder' (i2 parts 1 to 4) a primary substation P and four substations A, B, C, D, each with a lamp that stays
            lit while it has supply; navy chevrons show which way each live cable is fed. Where the step offers
            'sect', click a cable to fault it.
   'board'  (i2 parts 5 and 6) one board in two halves, each fed by its own transformer from a stiff supply, joined
            by a bus-section breaker; a fault on the left half, the impedance it sees and a fault-current bar.
   'seq'    (i3 part 6) the three sets of symmetrical components, turning together: positive (order A, B, C),
            negative (order C, B, A), zero (all three in step).

   LESSON (optional `const LESSON = {...}` in the lesson's card file; every value has the lessons' default):
     base        the power base in MVA (default 1)
     hv, lv      the two levels' line voltages in kV (default 11 and 0.4); names follow ('11 kV', '400 V')
     grid        the grid's impedance behind the HV busbar, in per unit (default 0.01)
     line        the line's impedance in ohms at the HV level (default 4.84: 0.04 per unit on 1 MVA at 11 kV)
     lineName    its label (default '11 kV line'; 'cable' for a short run)
     xfs         the transformers the 'xf' switch offers: [{MVA, pct}] (default [{1, 5}, {0.5, 4}, {0.25, 4}])
     perKm       'line' view: {R: Ω per km, L: mH per km, kV, f: Hz} (default 0.024, 0.77, 380, 50: one 380 kV line)
     shortKm     'line' view: the length below which C is left out, km (default 80, about 50 miles)
     T           'board' view: the two transformers in per unit, [T1, T2] (default [0.05, 0.05]: 1 MVA, 5 %)
     openPoint   'feeder' view: the section a ring run open is open on (default 'CD', open at its C end)

   THE RING RUN OPEN: only P has breakers; the cables have plain switches. A fault trips the P-end breaker on the
   faulted section's fed side: P–A, A–B or B–C trip P–A's breaker (A, B, C dark); D–P or C–D trip D–P's breaker
   (D dark), because C–D is fed from D (its C end is the open point). Restore switches the faulted cable out,
   closes that breaker again and closes the open point (if it is not the faulted cable): every lamp lights.

   CHANGES after review (12 Dec): clicks gated on the 'fault' / 'sect' control (were live on every step); the open
   ring's trips fixed (P–A and D–P tripped nothing, C–D tripped P–A); the 'open point' label moves below its cable
   when that cable is faulted; the transformer's ? tag sits 8 lower, clear of its name; the transformer starts 20
   lower when the line is left out and base labels show; the 'level' key; the seq label "each set's three added up".

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view        'sld' (default) | 'line' | 'feeder' | 'board' | 'seq'
     controls    what Dan may use (default none): any of
                   'units' (Ohms / Per unit), 'xf' (the transformer: one button per LESSON.xfs), 'fault' (None or a
                   busbar; clicking a busbar does the same)  [sld]
                   'layout' (Radial, Open ring, Closed ring, Meshed), 'sect' (the faulted cable: None, P–A ... D–P;
                   clicking a cable does the same), 'restore' (switch out the faulty section and close the open point)
                   [feeder]
                   'bs' (bus section closed), 'lost' (T2 lost)  [board]
                 A control the open question is about is hidden until it is answered. Busbars and cables take clicks
                 (and show a pointer) only on a step whose controls include 'fault' (sld) or 'sect' (feeder), and
                 never while a question is open.
     ask         what the open question asks: its place shows "?" and nothing that gives it away shows (working
                 lines hide; chevrons, lamps and trips that would answer it wait):
                   line:   'X' (the X bar and label) | 'ratio' (X ÷ R in the working)
                   sld:    'Zhv' 'Zlv' (a level's base impedance) | 'Ihv' 'Ilv' (a level's base current) | 'line'
                           (the line's label, both rows of the seen panel) | 'seen' (the line read from the LV side)
                           | 'xf' (the transformer's label) | 'total' (the chain in per unit) | 'ohm' (the chain back
                           in ohms) | 'sq' (the ratio squared) | 'Z' 'I' 'kA' 'MVA' (the fault box: only Z stays)
                   feeder: 'lamps' (every lamp shows "?"; no breaker has opened yet)
                   board:  'Z' (the impedance the fault sees) | 'ratio' (the bar and its "× 2") | 'lamps'
                   seq:    'order' (the order under each set) | 'sum' (what the sums add to)
   'line' keys:
     values      true: the 380 kV line's R and L per km, on a line under the drawing (with 'bars', L only: the bars
                 carry R)
     short       true: a short line, just R and L in series (C and G not drawn; a label says why)
     flow        false: no current arrows (default true)
     bars        true: a bar for R and one for X = 2πfL under the line (X is about ten times R)
     work        'X': the X working under the bars
   'sld' keys:
     units       'ohm' (default) | 'pu' on entering the step
     grid        true: the grid at the top with its impedance | 'stiff': a stiff supply (no impedance) |
                 left out: no source drawn, the HV busbar at the top (taken as stiff for a fault)
     line        false: no line (the HV busbar feeds the transformer); the line-end busbar shows whenever a source
                 and the line are both drawn
     xf          the transformer on entering the step: 0, 1, 2 (index into LESSON.xfs; default 0)
     bases       'Z': each level's base impedance under its name (kV² ÷ MVA) | 'I': each level's base current
                 (MVA ÷ (√3 × kV)) | 'both'
     seen        true: a panel reading the line from both sides of the transformer (ohms differ, per unit agree)
     ratio       true: the voltage ratio and its square
     work        any of 'bases', 'convert', 'chain', 'seen', 'move' (moving the transformer's nameplate onto the base,
                 by ohms and back), 'fault' (the fault box shows its sums): working lines in the panel
     triangle    'pu' (actual on top; per unit and base side by side) | 'VIZ' (I = V ÷ Z); cover: the one he wants
                 ('actual', 'pu', 'base' or 'V', 'I', 'Z'), the rule left read out below it
     fault       'hv' | 'end' | 'lv' on entering the step (default none): a red flash on that busbar, navy arrows
                 from the source down to it, and the fault box (Z, I in per unit, I in kA, fault level in MVA)
     level       false: the fault box leaves out its fault-level row (until the lesson has taught it; default shown)
     equiv       true: the Thevenin equivalent in the panel (1.0 per unit behind Z, into the fault)
   'feeder' keys:
     layout      'radial' (default) | 'open' | 'closed' | 'mesh' on entering the step
     sect        'PA' | 'AB' | 'BC' | 'CD' | 'DP' on entering the step (default none): the faulted cable
     restore     true: the faulty section switched out and the open point closed (an open ring only)
   'board' keys:
     bs          'closed' (default) | 'open' on entering the step
     lost        true: T2 has failed (its incomer open, a red cross on it)
     fault       true: a fault on the left half, the impedance it sees, and the fault-current bar ("× 2" is against
                 one transformer alone)
     T2          T2's impedance in per unit for this step (over LESSON.T)
     lamps       false: no lamps (default: lamps unless a fault is shown)
     work        true: the product over sum working, when both transformers feed the fault
   'seq' keys:
     sets        which sets show (default ['pos', 'neg', 'zero'])
     sum         true: each set's three added up, head to tail, under it (positive and negative close up: nothing
                 left; zero adds to three times one phasor, so it needs a way back through neutral or earth)
     spin        false: the sets hold still (default: they turn)
*/
const CANVAS = (function () {
  var SQ3 = Math.sqrt(3);
  var cfg, card, svg, anim, C = {};
  var flow = 0, turn = 0, mix = 0, lastView = null;

  // ---- numbers as the canvas writes them ----
  function strip(s) { return String(s).replace('-', '−'); }
  function group(n) { var s = String(Math.abs(n)); if (s.length > 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (n < 0 ? '−' : '') + s; }
  function sig(v, n) {   // n significant figures (default 3), trailing zeros dropped; 1000 and up as whole numbers
    if (!isFinite(v)) return '—';
    if (Math.abs(v) >= 999.5) return group(Math.round(v));
    return strip(String(+(+v).toPrecision(n || 3)));
  }
  function pu(v) {       // an impedance in per unit: two figures, at least two places below 1 (0.10, 0.025, 0.0064)
    var s = sig(v, 2);
    if (Math.abs(v) < 1 && Math.abs(v) >= 0.01 && (s.split('.')[1] || '').length < 2) s = (+v).toFixed(2);
    return s;
  }
  function vname(kV) { return kV >= 1 ? sig(kV) + ' kV' : sig(kV * 1000) + ' V'; }
  function rating(M) { return M >= 1 ? sig(M) + ' MVA' : sig(M * 1000) + ' kVA'; }
  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }

  // ---- the model: bases, transformers, the chain and a fault (pure) ----
  function level(kV) { return { kV: kV, Zb: kV * kV / cfg.base, Ib: cfg.base / (SQ3 * kV) }; }   // Ib in kA
  function xfAt(i) {
    var x = cfg.xfs[i] || cfg.xfs[0], own = cfg.lv * cfg.lv / x.MVA, ohm = x.pct / 100 * own;
    return { MVA: x.MVA, pct: x.pct, own: own, ohm: ohm, pu: ohm / level(cfg.lv).Zb, name: rating(x.MVA) + ', ' + sig(x.pct) + ' %' };
  }
  function chainOf(s, xi) {
    var grid = s.grid === true ? cfg.grid : 0, hasLine = s.line !== false;
    return { grid: grid, line: hasLine ? cfg.line / level(cfg.hv).Zb : 0, xf: xfAt(xi).pu, hasGrid: s.grid === true, hasLine: hasLine, src: s.grid === true || s.grid === 'stiff' };
  }
  // A three-phase fault at a busbar: Z back to the source, I = 1 ÷ Z (per unit), amps from the level's base current.
  function faultOf(pt, q) {
    var terms = pt === 'hv' ? [q.grid] : pt === 'end' ? [q.grid, q.line] : [q.grid, q.line, q.xf];
    terms = terms.filter(function (z) { return z > 0; });
    var Z = terms.reduce(function (a, b) { return a + b; }, 0), L = level(pt === 'lv' ? cfg.lv : cfg.hv);
    return { Z: Z, Ipu: 1 / Z, IkA: L.Ib / Z, MVA: cfg.base / Z, Ib: L.Ib, terms: terms, ok: Z > 1e-9 };
  }
  function points(q) {   // the busbars a fault can go on (each needs some impedance back to the source)
    var p = ['lv'];
    if (q.grid > 0) p.unshift('hv');
    if (q.hasLine && q.src) p.splice(p.length - 1, 0, 'end');
    return p;
  }
  function par(a, b) { return a * b / (a + b); }

  // ---- 'feeder': who feeds whom ----
  var SECT = {
    PA: { a: 'P', b: 'A', pts: [[60, 132], [130, 132], [130, 76], [195, 76]] },
    AB: { a: 'A', b: 'B', pts: [[245, 76], [375, 76]] },
    BC: { a: 'B', b: 'C', pts: [[425, 76], [480, 76], [480, 296], [425, 296]] },
    CD: { a: 'C', b: 'D', pts: [[375, 296], [245, 296]] },
    DP: { a: 'D', b: 'P', pts: [[195, 296], [130, 296], [130, 240], [60, 240]] },
    AC: { a: 'A', b: 'C', pts: [[228, 76], [392, 296]], cross: true },
    BD: { a: 'B', b: 'D', pts: [[392, 76], [228, 296]], cross: true },
  };
  var SUBS = { A: [220, 76, -1], B: [400, 76, -1], C: [400, 296, 1], D: [220, 296, 1] };   // x, y, lamp side (−1 above)
  // Each section's end devices for a layout: {a: 'cb'|'sw'|null, b: ...}; which exist.
  function sectionsOf(layout) {
    var list = layout === 'radial' ? ['PA', 'AB', 'BC', 'CD'] : layout === 'mesh' ? ['PA', 'AB', 'BC', 'CD', 'DP', 'AC', 'BD'] : ['PA', 'AB', 'BC', 'CD', 'DP'];
    return list.map(function (id) {
      var s = SECT[id], d;
      if (layout === 'radial') d = { a: 'cb', b: null };   // a breaker at the end that feeds it
      else if (layout === 'open') d = { a: s.a === 'P' ? 'cb' : 'sw', b: s.b === 'P' ? 'cb' : 'sw' };
      else d = { a: 'cb', b: 'cb' };
      return { id: id, a: s.a, b: s.b, dev: d, open: { a: false, b: false } };
    });
  }
  // The network after the fault and the protection: which devices opened, which substations have supply,
  // and which way each live section is fed (from the end nearer the source).
  function feederState(layout, fault, restore) {
    var secs = sectionsOf(layout), byId = {};
    secs.forEach(function (x) { byId[x.id] = x; });
    var op = layout === 'open' ? byId[cfg.openPoint] : null;
    if (op) op.open[op.a === 'P' ? 'b' : 'a'] = true;   // the open point: a switch left open at its substation end
    var f = byId[fault] || null, tripped = [];
    function live(x) { return !(x.dev.a && x.open.a) && !(x.dev.b && x.open.b); }
    function reach(skip) {   // breadth-first from P through closed sections
      var dist = { P: 0 }, q = ['P'];
      while (q.length) {
        var n = q.shift();
        secs.forEach(function (x) {
          if (x === skip || !live(x)) return;
          var o = x.a === n ? x.b : x.b === n ? x.a : null;
          if (o && dist[o] == null) { dist[o] = dist[n] + 1; q.push(o); }
        });
      }
      return dist;
    }
    if (f) {
      if (layout === 'radial') { f.open.a = true; tripped.push([f.id, 'a']); }
      else if (layout === 'open') {
        // The source breaker feeding the faulted section trips: find the P-end breaker on its side.
        // The fed end is one P reaches through a closed device at that end (C–D's C end is the open point), and
        // when that end is P itself, the section's own breaker at P trips.
        var d0 = reach(f);
        function endLive(e) { return !(f.dev[e] && f.open[e]); }
        var feedEnd = d0[f.a] != null && endLive('a') ? f.a : d0[f.b] != null && endLive('b') ? f.b : null;
        var feeder = feedEnd === 'P' ? f : null;
        if (feedEnd && feedEnd !== 'P') {
          // walk back from feedEnd to P along decreasing distance
          var n = feedEnd, guard = 0;
          while (n !== 'P' && guard++ < 10) {
            var step = null;
            secs.forEach(function (x) { if (x === f || !live(x) || step) return; var o = x.a === n ? x.b : x.b === n ? x.a : null; if (o && d0[o] === d0[n] - 1) step = { x: x, o: o }; });
            if (!step) break;
            if (step.o === 'P') feeder = step.x;
            n = step.o;
          }
        }
        if (feeder) {
          var end = feeder.a === 'P' ? 'a' : 'b';
          if (restore) {   // switched out, the source breaker closed again, the open point closed
            f.open.a = true; f.open.b = true;
            if (op && op !== f) { op.open.a = false; op.open.b = false; }
          } else { feeder.open[end] = true; tripped.push([feeder.id, end]); }
        }
      } else { f.open.a = true; f.open.b = true; tripped.push([f.id, 'a'], [f.id, 'b']); }
    }
    var dist = reach(null), lit = {};
    ['A', 'B', 'C', 'D'].forEach(function (k) { lit[k] = dist[k] != null; });
    return { secs: secs, lit: lit, dist: dist, tripped: tripped, fault: f, op: op };
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function view() { var v = S().view; return v === 'line' || v === 'feeder' || v === 'board' || v === 'seq' ? v : 'sld'; }
  function has(list, k) { return Array.isArray(list) ? list.indexOf(k) >= 0 : list === k; }
  // Busbars (sld) and cables (feeder) take clicks only when the step offers the matching control ('fault' or
  // 'sect') and no question is open; only then are the click targets (and their pointer cursor) drawn.
  function clickable(v) {
    if (card && card.asking()) return false;
    var want = S().controls || [];
    return v === 'sld' ? has(want, 'fault') : v === 'feeder' ? has(want, 'sect') : false;
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function txt(g, x, y, cls, s, anchor) { return add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, s); }
  function askTag(g, x, y, w, text, anchor) {   // a "?" on an amber tag, (x, y) its text baseline's start (or middle)
    var h = 26, x0 = anchor === 'middle' ? x - w / 2 : x;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 19), width: w, height: h, rx: 6 });
    add(g, 'text', { class: 'q', x: r1(x0 + w / 2), y: r1(y + 1), 'text-anchor': 'middle' }, text || '?');
  }
  // A value that shows "?" while it is the question: label, then the value or a tag.
  function valued(g, x, y, label, value, asked, cls) {
    if (!asked) return txt(g, x, y, cls || 'tb', label + value);
    var t = txt(g, x, y, cls || 'tb', label);
    var w = label ? t.getComputedTextLength ? Math.max(0, t.getComputedTextLength()) : label.length * 8 : 0;
    askTag(g, x + w + 4, y, 40, '?');
    return t;
  }
  function busbar(g, x0, x1, y) { add(g, 'line', { class: 'bus', x1: x0, y1: y, x2: x1, y2: y }); }
  function source(g, x, y) {
    add(g, 'circle', { class: 'src', cx: x, cy: y, r: 16 });
    add(g, 'path', { class: 'sine', d: 'M' + (x - 9) + ' ' + y + 'c3 -9 6 -9 9 0s6 9 9 0' });
  }
  function flash(g, x, y) {   // a fault: a red lightning flash
    add(g, 'path', { class: 'flash', d: 'M' + (x + 3) + ' ' + (y - 22) + 'l-12 16h8l-9 15l17 -19h-8l9 -12z' });
  }
  function lamp(g, x, y, on) {
    add(g, 'circle', { class: 'lamp', cx: x, cy: y, r: 12 });
    if (on) add(g, 'circle', { class: 'glow', cx: x, cy: y, r: 11 });
    var d = 8.2;
    add(g, 'line', { class: 'lampx', x1: x - d, y1: y - d, x2: x + d, y2: y + d });
    add(g, 'line', { class: 'lampx', x1: x - d, y1: y + d, x2: x + d, y2: y - d });
  }
  // IEC breaker (or switch, without the ×) on a conductor at (x, y) running along (ux, uy): a gap of 20 with the
  // hinge at the far end and the fixed contact (×) at the near end; open, the blade lifts 32°.
  function breaker(g, x, y, ux, uy, open, isSwitch) {
    var h = [x + 10 * ux, y + 10 * uy], f = [x - 10 * ux, y - 10 * uy];
    var nx = uy, ny = -ux, a = open ? 0.56 : 0;   // open, the blade swings out to one side
    var bx = h[0] - 20 * (Math.cos(a) * ux - Math.sin(a) * nx), by = h[1] - 20 * (Math.cos(a) * uy - Math.sin(a) * ny);
    add(g, 'line', { class: 'blade', x1: r1(h[0]), y1: r1(h[1]), x2: r1(bx), y2: r1(by) });
    if (!isSwitch) {
      add(g, 'line', { class: 'cross', x1: r1(f[0] - 4), y1: r1(f[1] - 4), x2: r1(f[0] + 4), y2: r1(f[1] + 4) });
      add(g, 'line', { class: 'cross', x1: r1(f[0] - 4), y1: r1(f[1] + 4), x2: r1(f[0] + 4), y2: r1(f[1] - 4) });
    } else add(g, 'circle', { class: 'node', cx: r1(f[0]), cy: r1(f[1]), r: 2.4 });
  }
  function chevron(g, x, y, ux, uy, cls) {   // a ">" pointing along (ux, uy)
    var nx = -uy, ny = ux;
    add(g, 'path', { class: cls || 'chev', d: 'M' + r1(x - 5 * ux + 5 * nx) + ' ' + r1(y - 5 * uy + 5 * ny) + 'L' + r1(x + 4 * ux) + ' ' + r1(y + 4 * uy) + 'L' + r1(x - 5 * ux - 5 * nx) + ' ' + r1(y - 5 * uy - 5 * ny) });
  }
  function polyLen(pts) { var L = 0; for (var i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function along(pts, s) {   // the point and direction at distance s along a polyline
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (s <= L || i === pts.length - 1) { var t = K.clamp(s / L, 0, 1); return { x: a[0] + t * (b[0] - a[0]), y: a[1] + t * (b[1] - a[1]), ux: (b[0] - a[0]) / L, uy: (b[1] - a[1]) / L }; }
      s -= L;
    }
    return { x: pts[0][0], y: pts[0][1], ux: 1, uy: 0 };
  }
  // A polyline drawn with gaps [s0, s1] along it (where a breaker sits).
  function gapped(pts, gaps) {
    var L = polyLen(pts), cuts = [[0, L]];
    gaps.forEach(function (gp) { var out = []; cuts.forEach(function (c) { if (gp[1] <= c[0] || gp[0] >= c[1]) out.push(c); else { if (gp[0] > c[0]) out.push([c[0], gp[0]]); if (gp[1] < c[1]) out.push([gp[1], c[1]]); } }); cuts = out; });
    return cuts.map(function (c) {
      var d = '', s = c[0], first = along(pts, s);
      d += 'M' + r1(first.x) + ' ' + r1(first.y);
      var acc = 0;
      for (var i = 1; i < pts.length; i++) {
        var seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        acc += seg;
        if (acc > c[0] + 0.01 && acc < c[1] - 0.01) d += 'L' + pts[i][0] + ' ' + pts[i][1];
      }
      var last = along(pts, c[1]);
      return d + 'L' + r1(last.x) + ' ' + r1(last.y);
    }).join('');
  }
  function lines(g, x, y, list, step) {   // stacked text lines: [cls, text] or [cls, text, asked]
    step = step || 22;
    list.forEach(function (l, i) { if (l) { if (l[2]) valued(g, x, y + i * step, l[1], '', true, l[0]); else txt(g, x, y + i * step, l[0], l[1]); } });
    return y + list.length * step;
  }

  // ---- the rule's triangle (CLAUDE.md: a triangle holds three single values only) ----
  // 'pu': actual on top, per unit and base side by side; 'VIZ': V on top, I and Z (I = V ÷ Z). Covered, the
  // wanted one hides under a navy card and the rule left reads out below: side by side multiplies, one over divides.
  function drawTriangle(g, s, cx, ty) {
    var kind = s.triangle === 'VIZ' ? 'VIZ' : 'pu';
    var L3 = kind === 'VIZ' ? ['V', 'I', 'Z'] : ['actual', 'per unit', 'base'];
    var keys = kind === 'VIZ' ? ['V', 'I', 'Z'] : ['actual', 'pu', 'base'];
    var cov = keys.indexOf(s.cover), w = kind === 'VIZ' ? 150 : 210, h = kind === 'VIZ' ? 130 : 150, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = [[cx, mid - 12], [cx - w * 0.21, bot - 16], [cx + w * 0.21, bot - 16]];
    L3.forEach(function (k, i) {
      var at = spots[i], big = kind === 'VIZ';
      if (i === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - (big ? 17 : 36)), y: r1(at[1] - (big ? 24 : 19)), width: big ? 34 : 72, height: big ? 32 : 26, rx: 6 });
      else add(g, 'text', { class: big ? 'tlet' : 'th', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var n = L3, rule = cov <= 0 ? n[0] + ' = ' + n[1] + ' × ' + n[2] : cov === 1 ? n[1] + ' = ' + n[0] + ' ÷ ' + n[2] : n[2] + ' = ' + n[0] + ' ÷ ' + n[1];
    txt(g, cx, ty - 14, 'ta', cov >= 0 ? 'cover ' + n[cov] : 'the triangle', 'middle');
    txt(g, cx, bot + 30, 'trule', rule, 'middle');
    if (cov >= 0) txt(g, cx, bot + 54, 'tm', cov === 0 ? 'side by side: multiply' : 'one over the other: divide', 'middle');
    return bot + (cov >= 0 ? 62 : 40);
  }

  // =================== 'line': R, L, C and G ===================
  function drawLine(g, s, ask) {
    var T = 120, B = 250, x0 = 50, xL = 480, k = cfg.perKm;
    var short = !!s.short, X = 2 * Math.PI * k.f * k.L / 1000;
    var xR = 150, xI = 240, xC = short ? 0 : 360, xG = short ? 0 : 418;
    // conductors, broken where the parts sit
    var top = 'M' + x0 + ' ' + (T + 45) + 'V' + T + 'H' + (xR - 30) + 'M' + (xR + 30) + ' ' + T + 'H' + xI + 'M' + (xI + 64) + ' ' + T + 'H' + xL + 'V' + (175 - 30);
    var bot = 'M' + x0 + ' ' + (B - 45) + 'V' + B + 'H' + xL + 'V' + (175 + 30);
    add(g, 'path', { class: 'wire', d: top + bot });
    source(g, x0, 175); add(g, 'path', { class: 'wire', d: 'M' + x0 + ' ' + (T + 45) + 'V159M' + x0 + ' 191V' + (B - 45) });
    add(g, 'rect', { class: 'res', x: xL - 20, y: 145, width: 40, height: 60, rx: 3 });
    txt(g, xL + 28, 181, 'tm', 'load');
    add(g, 'rect', { class: 'res', x: xR - 30, y: T - 11, width: 60, height: 22 });
    var d = 'M' + xI + ' ' + T; for (var i = 0; i < 4; i++) d += 'a8 8 0 0 1 16 0';
    add(g, 'path', { class: 'coil', d: d });
    txt(g, xR, T - 22, 'let', 'R', 'middle');
    txt(g, xI + 32, T - 22, 'let', 'L', 'middle');
    if (!short) {
      add(g, 'path', { class: 'wire', d: 'M' + xC + ' ' + T + 'V171M' + xC + ' 179V' + B + 'M' + xG + ' ' + T + 'V150M' + xG + ' 200V' + B });
      add(g, 'line', { class: 'plate', x1: xC - 16, y1: 171, x2: xC + 16, y2: 171 });
      add(g, 'line', { class: 'plate', x1: xC - 16, y1: 179, x2: xC + 16, y2: 179 });
      add(g, 'rect', { class: 'res', x: xG - 10, y: 150, width: 20, height: 50 });
      [xC, xG].forEach(function (x) { add(g, 'circle', { class: 'node', cx: x, cy: T, r: 3.6 }); add(g, 'circle', { class: 'node', cx: x, cy: B, r: 3.6 }); });
      txt(g, xC - 24, 181, 'let', 'C', 'end');
      txt(g, xG + 18, 181, 'let', 'G', 'start');
      txt(g, (xC + xG) / 2, 64, 'ta', 'across', 'middle');
      add(g, 'path', { class: 'brk', d: 'M' + (xC - 14) + ' 80V74H' + (xG + 14) + 'V80' });
    } else {
      txt(g, 380, 172, 'tm', 'under ' + sig(cfg.shortKm) + ' km,', 'middle');
      txt(g, 380, 194, 'tm', 'C is left out', 'middle');
    }
    txt(g, (xR + xI + 64) / 2 - 14, 64, 'ta', 'along the line', 'middle');
    add(g, 'path', { class: 'brk', d: 'M' + (xR - 30) + ' 80V74H' + (xI + 64) + 'V80' });

    // the currents: load current along R and L (and back), charging current across C
    if (s.flow !== false) {
      var ph = ask ? 0 : (flow * 18) % 18 - 9;
      (short ? [88, 212, 350, 430] : [88, 212, 334, 389, 448]).forEach(function (x) { chevron(g, r1(x + ph), T, 1, 0); });
      [448, 389, 300, 200, 100].forEach(function (x) { chevron(g, r1(x - ph), B, -1, 0); });
      txt(g, 20, T - 22, 'tn', 'load current', 'start');
      if (!short) {
        chevron(g, xC, r1(140 + (ask ? 0 : (flow * 12) % 16)), 0, 1, 'chev2');
        txt(g, xC - 12, 146, 'ta', 'charging current', 'end');
      }
    }
    var y = B + 26;
    if (s.values) { txt(g, 30, y + 22, 't', s.bars ? 'L = ' + sig(k.L) + ' mH per km' : 'per km: R = ' + sig(k.R) + ' Ω, L = ' + sig(k.L) + ' mH'); y += 34; }
    if (s.bars) {
      var sc = 300 / Math.max(X, k.R), bx = 96;
      txt(g, 30, y + 16, 'tm', 'per km, at ' + sig(k.f) + ' Hz', 'start');
      y += 34;
      txt(g, 30, y + 14, 'let', 'R', 'start');
      add(g, 'rect', { class: 'bar2', x: bx, y: y, width: r1(Math.max(2, k.R * sc)), height: 18, rx: 2 });
      txt(g, bx + k.R * sc + 10, y + 15, 'tb', sig(k.R) + ' Ω');
      y += 30;
      txt(g, 30, y + 14, 'let', 'X', 'start');
      if (ask === 'X') askTag(g, bx, y + 14, 48, '?');
      else {
        add(g, 'rect', { class: 'bar', x: bx, y: y, width: r1(X * sc), height: 18, rx: 2 });
        txt(g, bx + X * sc + 10, y + 15, 'tb', sig(X, 2) + ' Ω');
      }
      y += 30;
    }
    if (s.work === 'X' && !ask) {
      y = lines(g, 30, y + 22, [['t', 'X = 2 × π × ' + sig(k.f) + ' × ' + sig(k.L / 1000) + ' = ' + sig(X, 2) + ' Ω'],
        ['t', 'X ÷ R = ' + sig(X, 2) + ' ÷ ' + sig(k.R) + ' = ' + sig(+sig(X, 2) / k.R, 2)]]) - 6;
    } else if (s.work === 'X' && ask === 'ratio') {
      y = lines(g, 30, y + 22, [['t', 'X = 2 × π × ' + sig(k.f) + ' × ' + sig(k.L / 1000) + ' = ' + sig(X, 2) + ' Ω'], ['t', 'X ÷ R = ', true]]) - 6;
    }
    return { h: y + 14, words: 'A short stretch of line from a source to a load: R and L in series along the top conductor' + (short ? '; C and G are left out on a short line.' : ', C and G across to the next conductor.') + (s.bars ? ' Bars compare R with X per km.' : '') };
  }

  // =================== 'sld': the chain, ohms or per unit ===================
  var XC = 104;   // the chain's column
  function drawSld(g, s, ask, layer) {
    var units = C.units.get(), xi = C.xf.get(), q = chainOf(s, xi), x = xfAt(xi), HV = level(cfg.hv), LV = level(cfg.lv);
    var fp = C.fault.get(), pts = points(q);
    if (pts.indexOf(fp) < 0) fp = 'none';
    var f = fp !== 'none' ? faultOf(fp, q) : null;
    var holdWork = !!ask, showBases = s.bases === 'Z' || s.bases === 'both', showIb = s.bases === 'I' || s.bases === 'both';
    if (has(s.work, 'bases')) showBases = false;   // the working shows them
    var Y = {}, y = 22;
    if (q.src) { Y.src = y + 18; y += 66; }
    Y.hv = y + 4; y = Y.hv;
    if (q.hasLine) { Y.lineMid = y + 54; y += 108; if (q.src) Y.end = y; }
    // the transformer starts lower when the line is left out and base labels show, clear of the HV base labels
    Y.x1 = y + (!q.hasLine && (showBases || showIb) ? 54 : 34); Y.x2 = Y.x1 + 24; y = Y.x2 + 34; Y.lv = y;
    // conductors
    var d = '';
    if (q.src) d += 'M' + XC + ' ' + (Y.src + 16) + 'V' + Y.hv;
    if (q.hasLine) d += 'M' + XC + ' ' + Y.hv + 'V' + (Y.lineMid - 22) + 'M' + XC + ' ' + (Y.lineMid + 22) + 'V' + (Y.x1 - 18);
    else d += 'M' + XC + ' ' + Y.hv + 'V' + (Y.x1 - 18);
    d += 'M' + XC + ' ' + (Y.x2 + 18) + 'V' + Y.lv;
    add(g, 'path', { class: 'wire', d: d });
    // the source
    if (q.src) {
      source(g, XC, Y.src);
      txt(g, XC + 28, Y.src - 2, 'tm', q.hasGrid ? 'grid' : 'stiff supply');
      if (q.hasGrid && units === 'pu') valued(g, XC + 28, Y.src + 18, '', pu(cfg.grid) + ' per unit', false);
    }
    // busbars, their names and bases
    function bus(key, yb, kV, name) {
      busbar(g, XC - 50, XC + 50, yb);
      txt(g, XC + 58, yb + 5, 'tb', name);
      var L = level(kV), yy = yb + 25, hv = kV === cfg.hv;
      if (showBases && key !== 'end') { valued(g, XC + 58, yy, 'base ', sig(L.Zb) + ' Ω', ask === (hv ? 'Zhv' : 'Zlv'), 'tm'); yy += 20; }
      if (showIb && key !== 'end') valued(g, XC + 58, yy, 'base ', sig(L.Ib * 1000) + ' A', ask === (hv ? 'Ihv' : 'Ilv'), 'tm');
      if (pts.indexOf(key) >= 0 && clickable('sld')) add(layer, 'rect', { class: 'hit', x: XC - 60, y: yb - 16, width: 120, height: 32, 'data-hit': key });
    }
    bus('hv', Y.hv, cfg.hv, vname(cfg.hv) + ' busbar');
    if (Y.end) bus('end', Y.end, cfg.hv, 'line end');
    bus('lv', Y.lv, cfg.lv, vname(cfg.lv) + ' board');
    // the line
    if (q.hasLine) {
      add(g, 'rect', { class: 'res', x: XC - 11, y: Y.lineMid - 22, width: 22, height: 44 });
      txt(g, XC + 24, Y.lineMid - 4, 'tm', cfg.lineName);
      var lv = units === 'pu' ? pu(q.line) + ' per unit' : sig(cfg.line) + ' Ω';
      valued(g, XC + 24, Y.lineMid + 17, '', lv, ask === 'line');
    }
    // the transformer: two linked circles (ohms) fading to a box of its impedance (per unit)
    var m = K.clamp(mix, 0, 1), ym = (Y.x1 + Y.x2) / 2;
    if (m < 0.99) {
      var c1 = add(g, 'circle', { class: 'xfc', cx: XC, cy: Y.x1, r: 18 }), c2 = add(g, 'circle', { class: 'xfc', cx: XC, cy: Y.x2, r: 18 });
      c1.setAttribute('opacity', r1(1 - m)); c2.setAttribute('opacity', r1(1 - m));
    }
    if (m > 0.01) { var bx = add(g, 'rect', { class: 'res', x: XC - 24, y: ym - 15, width: 48, height: 30, rx: 2 }); bx.setAttribute('opacity', r1(m)); }
    if (units === 'pu') {
      txt(g, XC + 34, ym - 4, 'tm', 'transformer');
      valued(g, XC + 34, ym + (ask === 'xf' ? 25 : 17), '', pu(x.pu) + ' per unit', ask === 'xf');   // the tag sits clear of the name
    } else {
      txt(g, XC + 34, ym - 4, 'tm', vname(cfg.hv) + ' / ' + vname(cfg.lv));
      valued(g, XC + 34, ym + (ask === 'xf' ? 25 : 17), '', x.name, ask === 'xf');
    }
    // the fault: a red flash on the busbar, and arrows from the source down to it
    if (f) {
      var yb = fp === 'hv' ? Y.hv : fp === 'end' ? Y.end : Y.lv;
      flash(g, XC - 30, yb - 4);
      var top = q.src ? Y.src + 22 : Y.hv, skip = function (yy) {
        if (q.hasLine && Math.abs(yy - Y.lineMid) < 30) return true;
        if (yy > Y.x1 - 24 && yy < Y.x2 + 24) return true;
        return [Y.hv, Y.end, Y.lv].some(function (b) { return b != null && Math.abs(yy - b) < 13; }) || (q.src && yy < Y.src + 24);
      };
      var ph = ask ? 0 : (flow * 26) % 26;
      for (var yy = top + 4 + ph; yy < yb - 8; yy += 26) if (!skip(yy)) chevron(g, XC - 0.01, r1(yy), 0, 1);
    }
    // ---- the panel on the right ----
    var px = 300, py = 32;
    if (s.seen) {
      txt(g, px, py, 'th', 'The ' + cfg.lineName + ', seen from'); py += 26;
      var a = units === 'pu' ? pu(q.line) + ' per unit' : sig(cfg.line) + ' Ω', b = units === 'pu' ? pu(q.line) + ' per unit' : sig(cfg.line * LV.Zb / HV.Zb) + ' Ω';
      txt(g, px, py, 't', 'the ' + vname(cfg.hv) + ' side'); valued(g, px + 140, py, '', a, ask === 'line'); py += 24;
      txt(g, px, py, 't', 'the ' + vname(cfg.lv) + ' side'); valued(g, px + 140, py, '', b, ask === 'line' || (ask === 'seen' && units !== 'pu')); py += 34;
    }
    if (s.ratio) {
      var rt = cfg.hv / cfg.lv;
      txt(g, px, py, 't', 'ratio ' + sig(cfg.hv) + ' ÷ ' + sig(cfg.lv) + ' = ' + sig(rt, 4)); py += 24;
      valued(g, px, py, sig(rt, 4) + '² = ', sig(rt * rt, 6), ask === 'sq', 't'); py += 34;
    }
    if (s.triangle) py = drawTriangle(g, s, 426, py + 18) + 26;
    if (f) {
      var where = fp === 'hv' ? 'the ' + vname(cfg.hv) + ' busbar' : fp === 'end' ? 'the line end' : 'the ' + vname(cfg.lv) + ' board';
      var w = has(s.work, 'fault') && !holdWork, hideRest = !!ask && ['Z', 'I', 'kA', 'MVA'].indexOf(ask) >= 0;
      txt(g, px, py, 'th', 'A fault at ' + where); py += 26;
      var zs = f.terms.map(pu).join(' + '), long = w && f.terms.length > 1;
      valued(g, px, py, 'Z = ' + (long ? zs + ' = ' : ''), pu(f.Z) + (long ? '' : ' per unit'), ask === 'Z'); py += 24;
      if (!hideRest || ask === 'I') { valued(g, px, py, 'I = ' + (w ? '1 ÷ ' + pu(f.Z) + ' = ' : ''), sig(f.Ipu) + ' per unit', ask === 'I'); py += 24; }
      var ib = f.Ib >= 1 ? sig(f.Ib, 4) + ' kA' : sig(f.Ib * 1000) + ' A';
      if (!hideRest || ask === 'kA') { valued(g, px, py, 'I = ' + (w ? sig(f.Ipu) + ' × ' + ib + ' = ' : ''), sig(f.IkA) + ' kA', ask === 'kA'); py += 24; }
      if (ask === 'MVA' || (!hideRest && s.level !== false)) { valued(g, px, py, 'fault level ' + (w ? sig(cfg.base) + ' ÷ ' + pu(f.Z) + ' = ' : ''), sig(f.MVA) + ' MVA', ask === 'MVA'); py += 24; }
      py += 12;
    }
    if (s.equiv) {
      var ey = py + 34, ex = px + 20, er = ex + 170;   // the loop: source left, Z on top, the fault as the right side
      add(g, 'path', { class: 'wire', d: 'M' + ex + ' ' + (ey + 24) + 'V' + ey + 'H' + (ex + 60) + 'M' + (ex + 110) + ' ' + ey + 'H' + er + 'V' + (ey + 90) + 'H' + ex + 'V' + (ey + 56) });
      source(g, ex, ey + 40);
      add(g, 'rect', { class: 'res', x: ex + 60, y: ey - 11, width: 50, height: 22 });
      txt(g, ex + 85, ey - 20, 'let', 'Z', 'middle');
      flash(g, er, ey + 50);
      txt(g, ex + 26, ey + 46, 'tb', '1.0 per unit');
      txt(g, er + 14, ey + 50, 'tw', 'fault');
      py = ey + 112;
    }
    if (s.work && !holdWork) {
      var W = [].concat(s.work), xl = xfAt(xi);
      W.forEach(function (k) {
        if (k === 'bases') py = lines(g, px, py, [['tb', 'Zbase = kV² ÷ MVA'], ['t', sig(cfg.hv) + '² ÷ ' + sig(cfg.base) + ' = ' + sig(HV.Zb) + ' Ω'], ['t', sig(cfg.lv) + '² ÷ ' + sig(cfg.base) + ' = ' + sig(LV.Zb) + ' Ω'], ['t', sig(HV.Zb) + ' ÷ ' + sig(LV.Zb) + ' = ' + sig(HV.Zb / LV.Zb, 6)]]) + 10;
        if (k === 'convert') py = lines(g, px, py, [['tb', 'Convert'], ['t', 'line: ' + sig(cfg.line) + ' ÷ ' + sig(HV.Zb) + ' = ' + pu(q.line)], ['t', 'transformer: ' + sig(xl.pct) + ' ÷ 100 = ' + pu(xl.pct / 100)]]) + 10;
        if (k === 'chain') py = lines(g, px, py, [['tb', 'Add, then back to ohms'], ['t', pu(q.line) + ' + ' + pu(xl.pu) + ' = ' + pu(q.line + xl.pu) + ' per unit'], ['t', pu(q.line + xl.pu) + ' × ' + sig(LV.Zb) + ' = ' + sig((q.line + xl.pu) * LV.Zb) + ' Ω']]) + 10;
        if (k === 'seen') py = lines(g, px, py, [['tb', 'Seen from ' + vname(cfg.lv)], ['t', sig(cfg.line) + ' ÷ ' + sig(HV.Zb / LV.Zb, 6) + ' = ' + sig(cfg.line * LV.Zb / HV.Zb) + ' Ω'], ['t', sig(cfg.line * LV.Zb / HV.Zb) + ' ÷ ' + sig(LV.Zb) + ' = ' + pu(q.line) + ' per unit']]) + 10;
        if (k === 'move') py = lines(g, px, py, [['tb', rating(xl.MVA) + ', ' + sig(xl.pct) + ' %, by ohms'], ['t', 'own base: ' + sig(cfg.lv) + '² ÷ ' + sig(xl.MVA) + ' = ' + sig(xl.own) + ' Ω'], ['t', 'ohms: ' + sig(xl.pct / 100) + ' × ' + sig(xl.own) + ' = ' + sig(xl.ohm) + ' Ω'], ['t', 'on ' + rating(cfg.base) + ': ' + sig(xl.ohm) + ' ÷ ' + sig(LV.Zb) + ' = ' + pu(xl.pu)]]) + 10;
      });
    }
    if (ask === 'total' || ask === 'ohm') {
      py = lines(g, px, py, [['tb', 'Add, then back to ohms'], ['t', pu(q.line) + ' + ' + pu(x.pu) + ' = ', ask === 'total'], ask === 'ohm' ? ['t', pu(q.line + x.pu) + ' × ' + sig(LV.Zb) + ' = ', true] : null]) + 10;
    }
    var words = 'A single-line diagram: ' + (q.src ? (q.hasGrid ? 'the grid, ' : 'a stiff supply, ') : '') + 'the ' + vname(cfg.hv) + ' busbar, ' + (q.hasLine ? 'the ' + cfg.lineName + ', ' : '') +
      'a transformer and the ' + vname(cfg.lv) + ' board, labelled in ' + (units === 'pu' ? 'per unit.' : 'ohms.') + (f ? ' A fault on ' + fp + ', with arrows from the source to it.' : '');
    return { h: Math.max(Y.lv + (showBases && showIb ? 58 : 42), py + 4), words: words };
  }

  // =================== 'feeder': radial, ring and meshed ===================
  function drawFeeder(g, s, ask, layer) {
    var layout = C.layout.get(), sect = C.sect.get(), st = feederState(layout, sect, C.restore.get()), hold = ask === 'lamps';
    if (hold) st = feederState(layout, 'none', false);
    var f = SECT[sect] && st.secs.some(function (x) { return x.id === sect; }) ? sect : null;
    // P: the primary substation, with its source
    add(g, 'line', { class: 'bus', x1: 60, y1: 112, x2: 60, y2: 260 });
    add(g, 'path', { class: 'wire', d: 'M60 112V94' });
    source(g, 60, 78);
    txt(g, 60, 286, 'tb', 'P', 'middle'); txt(g, 60, 306, 'tm', 'primary', 'middle');
    st.secs.forEach(function (x) {
      var sp = SECT[x.id], pts = sp.pts, L = polyLen(pts), gaps = [], devs = [];
      ['a', 'b'].forEach(function (e) {
        if (!x.dev[e]) return;
        var sAt = e === 'a' ? 26 : L - 26;
        gaps.push([sAt - 10, sAt + 10]);
        var p = along(pts, sAt), ux = p.ux, uy = p.uy;
        if (e === 'b') { ux = -ux; uy = -uy; }   // the hinge sits on the cable side of each end device
        devs.push({ p: p, ux: ux, uy: uy, open: x.open[e], sw: x.dev[e] === 'sw' });
      });
      if (x.id === 'BD' && layout === 'mesh') gaps.push([L / 2 - 8, L / 2 + 8]);   // a hop where it crosses A–C: no joint there
      add(g, 'path', { class: 'wire', d: gapped(pts, gaps) });
      if (x.id === 'BD' && layout === 'mesh') {
        var h1 = along(pts, L / 2 - 8), h2 = along(pts, L / 2 + 8);
        add(g, 'path', { class: 'hop', d: 'M' + r1(h1.x) + ' ' + r1(h1.y) + 'A8 8 0 0 1 ' + r1(h2.x) + ' ' + r1(h2.y) });
      }
      devs.forEach(function (v) { breaker(g, v.p.x, v.p.y, v.ux, v.uy, v.open, v.sw); });
      if (clickable('feeder')) add(layer, 'path', { class: 'hitl', d: 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join('L'), 'data-hit': x.id });
      // which way it is fed: chevrons from the end nearer the source
      if (!hold && !(f === x.id)) {
        var da = st.dist[x.a], db = st.dist[x.b], liveA = !(x.dev.a && x.open.a), liveB = !(x.dev.b && x.open.b);
        if (da != null && db != null && da !== db && liveA && liveB) {
          var fwd = da < db, ph = (flow * 30) % 30;
          for (var sAt = 46 + ph; sAt < L - 40; sAt += 30) {
            var p = along(pts, fwd ? sAt : L - sAt);
            chevron(g, p.x, p.y, fwd ? p.ux : -p.ux, fwd ? p.uy : -p.uy);
          }
        }
      }
    });
    // substations and their lamps
    Object.keys(SUBS).forEach(function (k) {
      var p = SUBS[k], up = p[2] < 0;
      busbar(g, p[0] - 25, p[0] + 25, p[1]);
      var ly = p[1] + p[2] * 34;
      add(g, 'path', { class: 'wire', d: 'M' + p[0] + ' ' + p[1] + 'V' + (ly - p[2] * 12) });
      lamp(g, p[0], ly, !hold && st.lit[k]);
      txt(g, p[0] + 22, ly + 6, 'tb', k);
      if (hold) askTag(g, p[0] - 52, ly + 6, 30, '?');
      else if (!st.lit[k]) txt(g, p[0] - 20, ly + 6, 'tw', 'off', 'end');
    });
    if (f) { var mp = along(SECT[f].pts, polyLen(SECT[f].pts) / 2); flash(g, mp.x + (SECT[f].pts.length > 2 && f === 'BC' ? 0 : 0), mp.y + (Math.abs(mp.uy) > 0.5 ? 6 : -2)); }
    if (layout === 'open' && st.op) {
      var o = SECT[st.op.id], end = st.op.a === 'P' ? 'b' : 'a', L2 = polyLen(o.pts), p2 = along(o.pts, end === 'a' ? 26 : L2 - 26);
      // above the cable, or below it when the open point's own cable is faulted (so the flash stays clear)
      if (st.op.open[end]) txt(g, p2.x, p2.y + (st.fault === st.op ? 26 : p2.y > 200 ? -16 : 32), 'ta', 'open point', 'middle');
    }
    var name = { radial: 'Radial', open: 'Ring, run open', closed: 'Ring, run closed', mesh: 'Interconnected' }[layout];
    txt(g, 552, 30, 'th', name, 'end');
    var dark = ['A', 'B', 'C', 'D'].filter(function (k) { return !st.lit[k]; });
    return { h: 350, words: name + ' feeder from P to substations A, B, C and D.' + (f ? ' A fault on ' + f.split('').join('–') + '.' : '') + (hold ? ' Which lamps stay lit is the question.' : dark.length ? ' No supply at ' + dark.join(', ') + '.' : ' Every lamp is lit.') };
  }

  // =================== 'board': two halves and a bus-section breaker ===================
  function drawBoard(g, s, ask) {
    var closed = C.bs.get(), lost = C.lost.get(), T1 = cfg.T[0], T2 = s.T2 != null ? +s.T2 : cfg.T[1];
    var both = closed && !lost, Z = both ? par(T1, T2) : T1, ratio = T1 / Z;
    var showLamps = s.lamps != null ? !!s.lamps : !s.fault, hold = ask === 'lamps';
    busbar(g, 120, 440, 42); txt(g, 448, 48, 'tm', 'stiff supply');
    [[170, 'T1', T1, false], [390, 'T2', T2, lost]].forEach(function (t) {
      var x = t[0];
      add(g, 'path', { class: 'wire', d: 'M' + x + ' 42V64M' + x + ' 116V134M' + x + ' 154V186' });
      add(g, 'circle', { class: 'xfc', cx: x, cy: 80, r: 16 }); add(g, 'circle', { class: 'xfc', cx: x, cy: 100, r: 16 });
      breaker(g, x, 144, 0, -1, t[3]);
      txt(g, x + 26, 86, 'tb', t[1]);
      txt(g, x + 26, 106, 't', pu(t[2]) + ' per unit');
      if (t[3]) { add(g, 'line', { class: 'lost', x1: x - 22, y1: 68, x2: x + 22, y2: 112 }); add(g, 'line', { class: 'lost', x1: x - 22, y1: 112, x2: x + 22, y2: 68 }); txt(g, x - 26, 94, 'tw', 'lost', 'end'); }
    });
    busbar(g, 70, 256, 186); busbar(g, 304, 490, 186);
    add(g, 'path', { class: 'wire', d: 'M256 186H270M290 186H304' });
    breaker(g, 280, 186, 1, 0, !closed);
    txt(g, 280, 222, 'tm', 'bus section', 'middle');
    txt(g, 70, 212, 'tm', 'left half'); txt(g, 490, 212, 'tm', 'right half', 'end');
    var y = 232;
    if (showLamps) {
      var liveL = true, liveR = !lost || closed;
      [[154, liveL], [226, liveL], [334, liveR], [400, liveR]].forEach(function (l) {
        add(g, 'path', { class: 'wire', d: 'M' + l[0] + ' 186V' + 232 });
        lamp(g, l[0], 244, !hold && l[1]);
        if (hold) askTag(g, l[0] - 14, 278, 28, '?');
        else if (!l[1]) txt(g, l[0], 280, 'tw', 'off', 'middle');
      });
      y = 296;
    }
    if (s.fault) {
      flash(g, 106, 182);
      var fy = showLamps ? y + 8 : 252;
      valued(g, 70, fy, 'a fault on the left half sees Z = ', pu(Z) + ' per unit', ask === 'Z', 't');
      fy += 30;
      txt(g, 70, fy, 'ta', 'fault current');
      var sc = 400 / (1 / Math.min(T1, par(T1, T2), T2) * 1.0001), w1 = sc / T1;
      fy += 10;
      add(g, 'rect', { class: 'barbox', x: 70, y: fy, width: 400, height: 20, rx: 3 });
      if (ask === 'Z' || ask === 'ratio') askTag(g, 270, fy + 17, 40, '?', 'middle');
      else {
        add(g, 'rect', { class: 'bar', x: 71, y: fy + 1, width: r1(Math.max(1, sc / Z - 2)), height: 18, rx: 2 });
        txt(g, 70 + sc / Z + 8 > 500 ? 70 + sc / Z - 8 : 70 + sc / Z + 8, fy - 6, 'tb', '× ' + sig(ratio, 2), 70 + sc / Z + 8 > 500 ? 'end' : 'start');
      }
      add(g, 'line', { class: 'tick', x1: r1(70 + w1), y1: fy - 6, x2: r1(70 + w1), y2: fy + 26 });
      txt(g, 70 + w1, fy + 44, 'tm', 'one transformer', 'middle');
      y = fy + 56;
      if (s.work && both && !ask) {
        y = lines(g, 70, y + 18, [['t', '(' + pu(T1) + ' × ' + pu(T2) + ') ÷ (' + pu(T1) + ' + ' + pu(T2) + ')'], ['t', '= ' + sig(T1 * T2, 3) + ' ÷ ' + sig(T1 + T2, 3) + ' = ' + pu(Z) + ' per unit']]);
      }
    }
    return { h: y + 8, words: 'One board in two halves, each fed by its own transformer, T1 and T2, joined by a bus-section breaker, ' + (closed ? 'closed' : 'open') + '.' + (lost ? ' T2 has failed.' : '') + (s.fault ? ' A fault on the left half.' : '') };
  }

  // =================== 'seq': symmetrical components ===================
  function arrow(g, x1, y1, x2, y2, cls, w, head) {
    var L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, hd = head || 11;
    add(g, 'line', { class: cls, x1: r1(x1), y1: r1(y1), x2: r1(x2 - hd * 0.8 * ux), y2: r1(y2 - hd * 0.8 * uy), 'stroke-width': w || 3 });
    add(g, 'path', { class: cls, d: 'M' + r1(x2) + ' ' + r1(y2) + 'L' + r1(x2 - hd * ux - hd * 0.45 * uy) + ' ' + r1(y2 - hd * uy + hd * 0.45 * ux) + 'L' + r1(x2 - hd * ux + hd * 0.45 * uy) + ' ' + r1(y2 - hd * uy - hd * 0.45 * ux) + 'Z' });
  }
  function drawSeq(g, s, ask) {
    var sets = Array.isArray(s.sets) && s.sets.length ? s.sets : ['pos', 'neg', 'zero'], n = sets.length;
    var R = 54, cy = 120, a0 = s.spin === false ? 0 : turn;
    var name = { pos: 'positive', neg: 'negative', zero: 'zero' }, order = { pos: 'order A, B, C', neg: 'order C, B, A', zero: 'all in step' };
    sets.forEach(function (k, i) {
      var cx = n === 1 ? 280 : n === 2 ? 160 + i * 240 : 100 + i * 180;
      txt(g, cx, 34, 'th', name[k], 'middle');
      add(g, 'circle', { class: 'ring', cx: cx, cy: cy, r: R + 6 });
      var ang = k === 'pos' ? [0, -120, 120] : k === 'neg' ? [0, 120, -120] : [0, 0, 0];
      ang.forEach(function (d, j) {
        var t = d * Math.PI / 180 + a0, off = k === 'zero' ? (j - 1) * 9 : 0;
        var ox = Math.sin(t) * off, oy = Math.cos(t) * off;   // the zero set: three arrows side by side, in step
        arrow(g, cx + ox, cy + oy, cx + ox + R * Math.cos(t), cy + oy - R * Math.sin(t), 'ph' + (j + 1));
        if (k !== 'zero') txt(g, cx + (R + 18) * Math.cos(t), cy - (R + 18) * Math.sin(t) + 6, 'pt' + (j + 1), 'ABC'[j], 'middle');
      });
      if (k === 'zero') ['A', 'B', 'C'].forEach(function (L, j) { txt(g, cx + 50 + j * 16, cy - 54, 'pt' + (j + 1), L, 'middle'); });   // fixed: the three are one arrow's worth apart
      if (ask === 'order') askTag(g, cx, cy + R + 44, 40, '?', 'middle');
      else txt(g, cx, cy + R + 44, 't', order[k], 'middle');
      if (s.sum) {   // laid head to tail, centred under the set
        var r = 28, pts = [[0, 0]];
        ang.forEach(function (d) { var t = d * Math.PI / 180 + a0, p = pts[pts.length - 1]; pts.push([p[0] + r * Math.cos(t), p[1] - r * Math.sin(t)]); });
        var body = k === 'zero' ? pts : pts.slice(0, 3), mx = 0, my = 0;
        body.forEach(function (p) { mx += p[0] / body.length; my += p[1] / body.length; });
        var ox2 = cx - mx, oy2 = 316 - my;
        for (var j = 0; j < 3; j++) arrow(g, pts[j][0] + ox2, pts[j][1] + oy2, pts[j + 1][0] + ox2, pts[j + 1][1] + oy2, 'ph' + (j + 1), 2.6, 9);
        if (ask === 'sum') askTag(g, cx, 386, 40, '?', 'middle');
        else txt(g, cx, 386, 't', k === 'zero' ? 'three times one' : 'adds to nothing', 'middle');
      }
    });
    if (s.sum) txt(g, 280, 256, 'ta', 'each set\'s three added up', 'middle');
    return { h: s.sum ? 400 : cy + R + 60, words: 'The three sets of symmetrical components: ' + sets.map(function (k) { return name[k] + ' (' + order[k] + ')'; }).join(', ') + '.' + (s.sum ? ' Each set\'s three added up: positive and negative add to nothing; zero adds to three times one.' : '') };
  }

  // =================== the frame ===================
  function draw() {
    if (!svg) return;
    var s = S(), ask = askOf(), v = view();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {}), hits = add(svg, 'g', {});
    var out = v === 'line' ? drawLine(g, s, ask) : v === 'feeder' ? drawFeeder(g, s, ask, hits) : v === 'board' ? drawBoard(g, s, ask) : v === 'seq' ? drawSeq(g, s, ask) : drawSld(g, s, ask, hits);
    var h = Math.ceil(Math.max(200, out.h));
    svg.setAttribute('viewBox', '0 0 560 ' + h);
    svg.setAttribute('aria-label', out.words);
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  var ASKS = { units: [], xf: ['xf'], fault: ['Z', 'I', 'kA', 'MVA'], layout: [], sect: ['lamps'], restore: ['lamps'], bs: ['Z', 'ratio', 'lamps'], lost: ['lamps'] };
  function arrange() {
    var s = S(), ask = askOf(), want = Array.isArray(s.controls) ? s.controls : [], v = view();
    var home = { units: 'sld', xf: 'sld', fault: 'sld', layout: 'feeder', sect: 'feeder', restore: 'feeder', bs: 'board', lost: 'board' };
    Object.keys(C).forEach(function (k) { vis(C[k], want.indexOf(k) >= 0 && home[k] === v && !(ask && ASKS[k].indexOf(ask) >= 0)); });
    // the fault buttons offered are the busbars that can take one
    if (C.fault && v === 'sld') {
      var p = points(chainOf(s, C.xf.get()));
      Array.prototype.forEach.call(C.fault.el.querySelectorAll('button'), function (b, i) { var val = ['none', 'hv', 'end', 'lv'][i]; b.style.display = val === 'none' || p.indexOf(val) >= 0 ? '' : 'none'; });
    }
    if (C.sect && v === 'feeder') {
      var L = C.layout.get();
      Array.prototype.forEach.call(C.sect.el.querySelectorAll('button'), function (b, i) { b.style.display = i === 5 && L === 'radial' ? 'none' : ''; });
    }
    if (C.restore) vis(C.restore, want.indexOf('restore') >= 0 && v === 'feeder' && C.layout.get() === 'open' && !ask);
  }

  function onHit(ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-hit]') : null;
    if (!t || (card && card.asking())) return;
    var k = t.getAttribute('data-hit'), v = view();
    if (!clickable(v)) return;   // only where the step offers the matching control
    if (v === 'sld') C.fault.set(C.fault.get() === k ? 'none' : k);
    else if (v === 'feeder') C.sect.set(C.sect.get() === k ? 'none' : k);
    K.reveal();
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      base: lesson.base || 1, hv: lesson.hv || 11, lv: lesson.lv || 0.4, grid: lesson.grid != null ? lesson.grid : 0.01,
      line: lesson.line != null ? lesson.line : 4.84, lineName: lesson.lineName || '11 kV line',
      xfs: Array.isArray(lesson.xfs) && lesson.xfs.length ? lesson.xfs : [{ MVA: 1, pct: 5 }, { MVA: 0.5, pct: 4 }, { MVA: 0.25, pct: 4 }],
      perKm: deep({ R: 0.024, L: 0.77, kV: 380, f: 50 }, lesson.perKm), shortKm: lesson.shortKm || 80,
      T: Array.isArray(lesson.T) ? lesson.T : [0.05, 0.05], openPoint: SECT[lesson.openPoint] ? lesson.openPoint : 'CD',
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 400', width: '100%', role: 'img', 'aria-label': 'A single-line diagram' });
    card.fig.appendChild(svg);
    svg.addEventListener('pointerdown', onHit);
    C.units = K.choice({ id: 'units', label: 'Labels', options: [{ value: 'ohm', label: 'Ohms' }, { value: 'pu', label: 'Per unit' }], value: 'ohm', into: card.controls });
    C.xf = K.choice({ id: 'xf', label: 'Transformer', options: cfg.xfs.map(function (x, i) { return { value: i, label: rating(x.MVA) + ' ' + sig(x.pct) + ' %' }; }), value: 0, into: card.controls });
    C.fault = K.choice({ id: 'fault', label: 'Fault on', options: [{ value: 'none', label: 'None' }, { value: 'hv', label: vname(cfg.hv) }, { value: 'end', label: 'Line end' }, { value: 'lv', label: vname(cfg.lv) }], value: 'none', into: card.controls });
    C.layout = K.choice({ id: 'layout', label: 'Layout', options: [{ value: 'radial', label: 'Radial' }, { value: 'open', label: 'Open ring' }, { value: 'closed', label: 'Closed ring' }, { value: 'mesh', label: 'Meshed' }], value: 'radial', into: card.controls });
    C.sect = K.choice({ id: 'sect', label: 'Fault on cable', options: [{ value: 'none', label: 'None' }, { value: 'PA', label: 'P–A' }, { value: 'AB', label: 'A–B' }, { value: 'BC', label: 'B–C' }, { value: 'CD', label: 'C–D' }, { value: 'DP', label: 'D–P' }], value: 'none', into: card.controls });
    C.restore = K.toggle({ id: 'restore', label: 'Cut out the fault, close the open point', value: false, into: card.controls });
    C.bs = K.toggle({ id: 'bs', label: 'Bus section closed', value: true, into: card.controls });
    C.lost = K.toggle({ id: 'lost', label: 'T2 lost', value: false, into: card.controls });
    K.update(function () { arrange(); draw(); });
    anim = K.anim({
      button: false, autoplay: true, into: card.controls,
      step: function (dt) {
        var s = S(), v = view(), target = v === 'sld' && C.units.get() === 'pu' ? 1 : 0;
        if (lastView !== v) { mix = target; lastView = v; }
        mix += (target - mix) * Math.min(1, dt * 3);
        if (Math.abs(target - mix) < 0.01) mix = target;
        if (!card.asking()) { flow += dt * 0.9; if (s.spin !== false) turn += dt * 0.7; }
        draw();
      },
    });

    // Known answers, worked by hand.
    var HV = function () { return level(cfg.hv); }, LV = function () { return level(cfg.lv); };
    K.check('Zbase = kV² ÷ MVA: 121 Ω at 11 kV and 0.16 Ω at 400 V on 1 MVA; their ratio is 27.5² = 756.25', function () {
      return K.near(HV().Zb, 121, 1e-9) && K.near(LV().Zb, 0.16, 1e-12) && K.near(HV().Zb / LV().Zb, 756.25, 1e-6) && K.near(Math.pow(cfg.hv / cfg.lv, 2), 756.25, 1e-6);
    });
    K.check('The 4.84 Ω line is 0.04 per unit from both sides (4.84 ÷ 121, and 0.0064 Ω ÷ 0.16 Ω); with the 5 % transformer the chain is 0.09 per unit, 0.0144 Ω at 400 V', function () {
      var q = chainOf({}, 0), seen = cfg.line * LV().Zb / HV().Zb;
      return K.near(q.line, 0.04, 1e-12) && K.near(seen, 0.0064, 1e-12) && K.near(seen / LV().Zb, 0.04, 1e-12) && K.near(q.line + q.xf, 0.09, 1e-12) && K.near((q.line + q.xf) * LV().Zb, 0.0144, 1e-12);
    });
    K.check('A 500 kVA 4 % transformer: own base 0.32 Ω, 0.0128 Ω, 0.08 per unit on 1 MVA; 250 kVA 4 % is 0.16 per unit (half the base counts double)', function () {
      var a = xfAt(1), b = xfAt(2);
      return K.near(a.own, 0.32, 1e-12) && K.near(a.ohm, 0.0128, 1e-12) && K.near(a.pu, 0.08, 1e-12) && K.near(b.pu, 0.16, 1e-12);
    });
    K.check('Faults: 400 V board 0.01 + 0.04 + 0.05 = 0.10 per unit, 10 per unit, 14.4 kA, 10 MVA; transformer alone 20 per unit, 28.9 kA; 11 kV busbar 100 MVA, 5.25 kA; line end 20 MVA, 1.05 kA; no line 24.1 kA', function () {
      var full = chainOf({ grid: true }, 0), lv = faultOf('lv', full), hv = faultOf('hv', full), end = faultOf('end', full);
      var stiff = faultOf('lv', chainOf({ grid: 'stiff', line: false }, 0)), noLine = faultOf('lv', chainOf({ grid: true, line: false }, 0));
      return K.near(lv.Z, 0.1, 1e-12) && K.near(lv.Ipu, 10, 1e-9) && K.near(lv.IkA, 14.43, 0.01) && K.near(lv.MVA, 10, 1e-9) &&
        K.near(stiff.Ipu, 20, 1e-9) && K.near(stiff.IkA, 28.87, 0.01) && K.near(hv.MVA, 100, 1e-6) && K.near(hv.IkA, 5.25, 0.005) &&
        K.near(end.MVA, 20, 1e-9) && K.near(end.IkA, 1.05, 0.001) && K.near(noLine.IkA, 24.06, 0.01) && K.near(SQ3 * 0.4 * lv.IkA, 10, 1e-9);
    });
    K.check('Two 0.05 per unit transformers in parallel give 0.025 (twice the fault current); 0.05 with 0.1 gives 0.033', function () {
      return K.near(par(0.05, 0.05), 0.025, 1e-12) && K.near(0.05 / par(0.05, 0.05), 2, 1e-9) && K.near(par(0.05, 0.1), 0.0333, 1e-4);
    });
    K.check('Radial: a fault on B–C leaves A and B lit, C and D dark; a closed ring or meshed network keeps all lit for any one cable; an open ring loses the faulted half until switched', function () {
      var r = feederState('radial', 'BC', false), all = ['PA', 'AB', 'BC', 'CD', 'DP'].every(function (k) { var c = feederState('closed', k, false).lit, m = feederState('mesh', k, false).lit; return c.A && c.B && c.C && c.D && m.A && m.B && m.C && m.D; });
      var o = feederState('open', 'BC', false), o2 = feederState('open', 'BC', true);
      return r.lit.A && r.lit.B && !r.lit.C && !r.lit.D && all && !o.lit.A && !o.lit.B && !o.lit.C && o.lit.D && o2.lit.A && o2.lit.B && o2.lit.C && o2.lit.D;
    });
    K.check('Open ring (open at C on C–D): a fault on P–A trips P–A at P (A, B, C dark); on D–P, D–P at P (D dark); on C–D, D–P at P (D dark, A, B, C lit); restored, all four light', function () {
      var pa = feederState('open', 'PA', false), dp = feederState('open', 'DP', false), cd = feederState('open', 'CD', false);
      var trip = function (st, id) { return st.tripped.length === 1 && st.tripped[0][0] === id && SECT[id][st.tripped[0][1]] === 'P'; };
      var back = ['PA', 'DP', 'CD'].every(function (k) { var l = feederState('open', k, true).lit; return l.A && l.B && l.C && l.D; });
      return trip(pa, 'PA') && !pa.lit.A && !pa.lit.B && !pa.lit.C && pa.lit.D &&
        trip(dp, 'DP') && dp.lit.A && dp.lit.B && dp.lit.C && !dp.lit.D &&
        trip(cd, 'DP') && cd.lit.A && cd.lit.B && cd.lit.C && !cd.lit.D && back;
    });
    K.check('X = 2π × 50 × 0.00077 = 0.24 Ω per km, ten times the 0.024 Ω of resistance', function () {
      var X = 2 * Math.PI * 50 * 0.00077;
      return K.near(X, 0.2419, 1e-4) && K.near(X / 0.024, 10.08, 0.01);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.units) return;
    C.units.set(state.units === 'pu' ? 'pu' : 'ohm', true);
    C.xf.set(state.xf != null ? +state.xf : 0, true);
    C.fault.set(state.fault || 'none', true);
    C.layout.set(state.layout || 'radial', true);
    C.sect.set(state.sect || 'none', true);
    C.restore.set(!!state.restore, true);
    C.bs.set(state.bs !== 'open', true);
    C.lost.set(!!state.lost, true);
    mix = state.units === 'pu' ? 1 : 0;
  }

  return { mount: mount, show: show };
})();
