/* ===== The network: Module 2's core canvas (Resistive circuits and DC networks) =====
   One DC network drawn the way an electrician reads a drawing: a supply on the left, resistors in series on the
   top wire, or in parallel as rungs between two rails, or one in series with a parallel pair. Every number on it is
   worked from the controls by Ohm's law and Kirchhoff's two laws (the canvas solves the network exactly, node by
   node). Wires can be coloured by their voltage level, current arrows scale with the current they carry, an ammeter
   and a voltmeter with probes read it like a real meter, and a fault can hide in a part or a joint. Lessons i1 to i6.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is made,
   so the ranges are set once per lesson here, not per step. Each is {min, max, step, value}:
     V          the supply (default 0 to 24 V in 0.5 V steps, opening on 12 V)
     R1, R2, R3 the three resistors (default 1 to 48 Ω in 1 Ω steps, opening on 4, 8 and 8 Ω)
     E          the cell's EMF in the 'cell' net (default 1 to 24 V in 0.5 V steps, opening on 12 V)
     r          its internal resistance (default 0.1 to 5 Ω in 0.1 Ω steps, opening on 1 Ω)
     RL         its load (default 0.5 to 20 Ω in 0.5 Ω steps, opening on 5 Ω)
     cells      {max, value}: the battery of cells (default up to 6, opening on 1)
   And single values:
     cellV      one cell's voltage in a battery of cells (default 2 V, a lead-acid cell's nominal voltage)
     Rj         a high-resistance joint's resistance in Ω (default 1 Ω: an example figure, say so in the foot)
     load       the cell net's load name on the drawing (default 'R')
     across     the voltmeter's places, in the order its buttons show (default
                ['supply', 'R1', 'R2', 'R3', 'S', 'J']; only those on the drawing show on a step)
     Imax       the current in A that draws a full-length arrow (default: worked out per step, a little over the
                largest current the step's network draws at its opening values, so arrows grow when he adds load)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     net        'series' (default: resistors in a row on the top wire) | 'parallel' (rungs between two rails) |
                'mixed' (R1 in series with the pair R2 and R3 in parallel) | 'cell' (a cell with internal resistance r
                in a dashed box, its + and − terminals, a load R, and a voltmeter across the terminals)
     n          series: 2 or 3 resistors; parallel: 1, 2 or 3 branches (default 2). Set on entering the step.
     V, R1, R2, R3, E, r, RL, cells   set those controls on entering the step (left out: kept as they were)
     cells      a number: the supply is a battery of that many cells in series, each cellV (the 'cells' slider adds
                or takes away cells; the supply's label gives the total and "n × 2.00 V")
     controls   what Dan may use (default series ['V', 'R1'], parallel ['n', 'R1'], mixed ['R1', 'R2'],
                cell ['RL', 'r']). Any of: 'V', 'cells', 'R1', 'R2', 'R3', 'n' (resistors or branches),
                'reduce', 'across' (moves the voltmeter's probes), 'switch', 'reveal' (shows a hidden fault),
                'E', 'r', 'RL'. Show two sliders at most. A slider the open question asks about hides until answered.
     reduce     0 (default) | 1 | 2, set on entering the step, and the 'reduce' control steps it:
                mixed: 1 draws R2 and R3 combined into one resistor "R2 ∥ R3", 2 draws one resistor RT for the whole
                network; series and parallel: 1 or 2 draws one resistor RT. The numbers (outputs, readouts) are
                always the real network's.
     drops      true: each resistor's voltage drop labelled above it (a lower branch's under its own name, so it never
                reads as the name of the branch above; with kcl on, the top branch's on its wire to the right, as
                the junction's "out" label sits above it), and the lost volts Ir under r in the cell. A third
                branch's drop sits close above the branch below it: prefer two branches with drops
     amps       true: current arrows, each as long as its current, labelled with it (a series loop: the same arrow
                twice, labelled once; parallel and mixed: the total in the main line, one arrow per branch, and an
                unlabelled return arrow) | 'arrows': the arrows without numbers | a list of the ones labelled, of
                'total', 'R1', 'R2', 'R3', 'rail' (the others drawn bare) | false (default). While a current is
                asked every arrow takes one fixed length, so no length hints at it.
     nodes      true: every wire coloured by its voltage level (one colour per level, measured from the supply's −
                terminal at 0 V), a lettered square tag on each level (A highest) and a key giving each level's voltage.
                Colours are the kit's cat1 to cat4: they tell levels apart and mean nothing else. More than four
                levels (three resistors and a high-resistance joint) colour nothing. Inside the cell's box the
                wires stay plain.
     kcl        true: the first junction ringed, the current in labelled "in" and the two leaving it "out", with an
                arrow down the rail (parallel or mixed with two or more branches; needs amps). Mixed: R1's drop stays
                off while it is on (its place holds the "in" label).
     kvl        true: one loop shaded, and the drop across every part in it labelled. loop: which branch the loop
                goes through in parallel (1 to 3) or mixed (2 or 3) (default the first)
     sums       true: for a step whose sums must visibly add up (kvl, kcl, amps with the ammeter). Every drop, current
                label, meter display and the supply's label print in plain units to two decimals, never a prefix
                (16.55 V, 0.52 A), and the last label of each sum is the shown total less the other shown labels:
                round each loop the drops add up to the supply's figure (R1's drop, then the rung's), and at the
                junction the branches add up to the current in (the last branch, and the rail arrow, take what is
                left). A sum with a part unlabelled (asked, under the voltmeter, or off) is left as worked. Default
                false: three figures and a prefix, as everywhere else. For currents of about 0.1 A and up.
     meter      'none' (default) | 'A': an ammeter on the bottom wire, its display under it, with a 10 A fuse: a
                current past it blows the fuse, the display reads 0 A in red and "Fuse blown", and the loop is open |
                'V': a voltmeter with two probes, placed by `across` | 'AV': both. In the cell net 'V' is always
                across the terminals (the terminal p.d.). The voltmeter is ideal (it takes no current) and shows OL
                past 600 V. With a voltmeter the key moves under the drawing; 'AV' with nodes is the tallest figure
                (about 300 px), so such a step has room for one slider and no readouts.
     across     where the probes go: 'supply' (default) | 'R1' | 'R2' | 'R3' | 'S' (the switch) | 'J' (the joint).
                In parallel and mixed nets a branch's probes touch the two rails at its ends. A part not on the
                drawing reads across the supply. Set on entering the step; the 'across' control moves them.
     hideV      true: the supply's voltage label (and a battery's "n × 2.00 V") is left off the drawing and out of its
                description, for a step where he is told only the current going in (default false: labelled). The
                canvas still solves with V; a voltmeter across the supply, the nodes key or a drop label would still
                show it, so leave those off such a step. Not for the 'cell' net (its E label is its own).
     switch     'closed' | 'open': a switch on the top wire, after the resistors (series and cell nets only; in the
                cell net its label sits above it, clear of the load's name)
     joint      true: a joint J on the top wire, after the resistors and switch (series net only). Three resistors,
                a switch and a joint make a full row: it fits, but with nodes on the tags fill the gaps, so prefer
                two resistors there.
     fault      'open' | 'short' | 'hrj' (a high-resistance joint of Rj ohms: needs joint), with at: 'R1' | 'R2' |
                'R3' | 'S' (open only: a switch that shows closed but whose contacts are open). Series and mixed
                nets; parallel takes 'open' only (a short there would short the supply).
     hidden     true: the fault is drawn as a healthy part with its own value (but behaves as faulty) until a quiz
                on the step is answered, or 'reveal' is switched on. The RT and Rpair readouts give the faulty
                network's real values, so leave them off such a step. Revealed, it shows in red with its name ("open", "shorted",
                "high resistance") and a hot joint glows amber.
     out        the voltage-divider readout's part: 'R1' | 'R2' | 'R3' (default the last series resistor, or R2,
                the pair, in the mixed net)
     triangle   'VIR' with cover: 'V' | 'I' | 'R': the VIR triangle on the right, the covered letter under a card and
                the rule left read out under it (drawTriangle as Module 1). The network moves left to make room.
     plot       true (cell net): the power in the load against R on the right, with a dot at this load, the peak
                at R = r marked "R = r". It replaces the triangle.
     readouts   the card's readouts: any of 'RT' (total resistance), 'Rpair' (R2 ∥ R3), 'I' (supply current), 'Vout'
                (the divider's output, across `out`), 'lost' (lost volts Ir), 'P' (power to the load), 'Pr' (power
                heating the cell). One that the canvas already prints (RT on a reduced drawing, I on an ammeter or
                a labelled arrow, Vout on a voltmeter across that part, lost beside r) stays out of the card, so
                each number shows in one place only.
     ask        what the open question asks; its place shows "?" and nothing else gives it away:
                'V' the supply (its label) | 'E' the EMF | 'r' the internal resistance | 'RT' | 'Rpair' |
                'I' (the ammeter, else the main arrow's label, else a tag) | 'I1' 'I2' 'I3' (that branch's arrow) |
                'V1' 'V2' 'V3' (that drop: the voltmeter if it is across that part, else the drop's place) |
                'Vm' (the voltmeter) | 'Vt' (the terminal voltmeter) | 'Vout' | 'lost' | 'P' | 'Pr' |
                'Rbest' (the plot's curve waits) | 'fault' (a hidden fault stays hidden) | 'node' (the key's volts).
                While asking: an asked current's arrow takes a fixed length; the key hides its volts when a voltage
                is asked; the wire colours, the joint's glow and a hidden fault stay off when the step has a fault.
   Every number is worked by a rule the lessons teach: series and parallel totals, Ohm's law, the divider, the
   two Kirchhoff laws and V = E − Ir. The figure is cropped to what it draws on each step.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var FUSE = 10;       // the ammeter's fuse in A (an example rating, as Module 1)
  var VRANGE = 600;    // the voltmeter's top range in V (an example; past it a meter shows OL)
  var OPEN = 1e12;     // how an open circuit's resistance is reported (the kit takes finite numbers only)
  var T = 130;         // the top wire
  var ARR = 60;        // a full-length current arrow, in drawing units
  var PITCH = 76;      // between parallel rungs
  var LETTERS = 'ABCD';

  var cfg, card, svg, last = null, crop = null, scaleStep = -1, Iscale = 1, Pscale = 1;
  var C = {}, RO = {};

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function niceUp(x) {
    var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * e;
  }

  // ---- numbers as the canvas writes them: three figures and an SI prefix (2.00 A, 750 mA); resistances as set ----
  var PRE = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n']];
  function si(v, unit) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0.00 ' + unit;
    var a = +Math.abs(v).toPrecision(3), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0]) { k = PRE[i]; break; }
    return (v < 0 ? '−' : '') + (a / k[0]).toPrecision(3) + ' ' + k[1] + unit;
  }
  // With `sums`: plain units to two decimals (16.55 V, 0.52 A), so the drawn sums can add up to the hundredth.
  function r2(v) { return Math.round(v * 100) / 100; }
  function f2(v, unit) {
    if (!isFinite(v)) return '—';
    var a = Math.abs(r2(v)).toFixed(2);
    return (v < 0 && +a !== 0 ? '−' : '') + a + ' ' + unit;
  }
  function num(v) { var s = String(+(+v).toPrecision(3)); return s.replace('-', '−'); }
  function ohm(v) { return !isFinite(v) || v >= OPEN / 10 ? 'open' : num(v) + ' Ω'; }
  function par(a, b) { if (a === 0 || b === 0) return 0; if (!isFinite(a)) return b; if (!isFinite(b)) return a; return a * b / (a + b); }

  // ---- the state ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function netOf(s) { return ['series', 'parallel', 'mixed', 'cell'].indexOf(s.net) >= 0 ? s.net : 'series'; }
  function compact(s) { return !!(s.triangle || (netOf(s) === 'cell' && s.plot)); }
  function faultOf(s, net) {
    var f = s.fault;
    if (f !== 'open' && f !== 'short' && f !== 'hrj') return '';
    if (net === 'cell') return '';
    if (net === 'parallel' && f !== 'open') return '';
    if (f === 'hrj' && !(s.joint && net === 'series')) return '';
    return f;
  }
  function faultAt(s) { return s.fault === 'hrj' ? 'J' : String(s.at || ''); }
  // A hidden fault shows once the step's question is answered, or once 'reveal' is on.
  function revealed(s, p) { return !s.hidden || !!(p && p.reveal) || (card && card.step() && card.step().mode === 'quiz' && card.answered()); }

  // ---- the network: its parts, nodes and (for drawing) where everything sits ----
  // Nodes 0 and 1 are the supply's − and +; every part joins two nodes. full: the real network (the model's);
  // otherwise the drawn one, which may be reduced.
  function make(p, s, full) {
    var net = netOf(s), cmp = compact(s), red = full ? 0 : Math.round(+p.reduce || 0);
    var fault = faultOf(s, net), at = faultAt(s), amm = s.meter === 'A' || s.meter === 'AV';
    var g = { net: net, cmp: cmp, nn: 2, els: [], segs: [], dots: [], tags: {}, order: [], arrows: [], probes: {}, ref: 0, loops: {} };
    g.Vs = net === 'cell' ? +p.E : s.cells ? Math.max(1, Math.round(+p.cells)) * cfg.cellV : +p.V;
    function nd() { return g.nn++; }
    function eff(id) {
      var v = id === 'S' ? (p.sw === false ? Infinity : 0) : id === 'J' ? 0 : +p[id];
      if (fault && at === id) v = fault === 'open' ? Infinity : fault === 'short' ? 0 : cfg.Rj;
      return v;
    }
    function part(id, kind) { return { id: id, kind: kind || 'R', R: eff(id), nom: id === 'S' || id === 'J' ? 0 : +p[id] }; }
    function el(q) { g.els.push(q); return q; }
    function seg(node, pts) { g.segs.push({ node: node, pts: pts }); }
    function tag(node, xy) { if (node != null && !(node in g.tags)) { g.tags[node] = xy; g.order.push(node); } }
    function width(q, many) { return q.kind === 'S' ? 40 : q.kind === 'J' ? 28 : cmp || many ? 50 : 56; }
    // Parts in a row on the top wire, with equal gaps.
    function row(list, x0, x1) {
      var W = 0; list.forEach(function (q) { q.w = width(q, list.length >= 5); W += q.w; });
      var gap = (x1 - x0 - W) / (list.length + 1), x = x0 + gap;
      list.forEach(function (q) { q.x0 = x; q.x1 = x + q.w; q.cx = x + q.w / 2; q.y = T; q.dir = 'h'; x = q.x1 + gap; });
      return gap;
    }
    function cellGeo(L, MY) {
      var n = s.cells ? Math.max(1, Math.round(+p.cells)) : 1, pitch = n > 4 ? 16 : 22, span = (n - 1) * pitch;
      g.cell = { n: n, L: L, MY: MY, y0: MY - span / 2, pitch: pitch, top: MY - span / 2 - 6, bot: MY + span / 2 + 6 };
      return g.cell;
    }
    function ammeter(a, cx, B) { var A = el({ id: 'A', kind: 'A', R: 0, a: a, b: 0, cx: cx, y: B, dir: 'h' }); A.x0 = cx - 17; A.x1 = cx + 17; return A; }

    // One loop with its parts on the top wire (series; mixed reduced to RT).
    function loopNet(list) {
      var L = cmp ? 90 : 96, Rx = cmp ? 340 : 500, B = 290, MY = 210;
      g.L = L; g.Rx = Rx; g.B = B; g.MY = MY;
      var cell = cellGeo(L, MY), gap = row(list, L, Rx), cur = 1;
      list.forEach(function (q, i) { q.a = cur; q.b = i === list.length - 1 && !amm ? 0 : nd(); cur = q.b; el(q); });
      var A = amm ? ammeter(cur, (L + Rx) / 2, B) : null;
      seg(1, [[L, cell.top], [L, T], [list[0].x0, T]]);
      tag(1, [L, (T + cell.top) / 2]);
      list.forEach(function (q, i) {
        if (i < list.length - 1) { seg(q.b, [[q.x1, T], [list[i + 1].x0, T]]); tag(q.b, [q.x1 + gap / 2, T]); }
        else { seg(q.b, [[q.x1, T], [Rx, T], [Rx, B]].concat(A ? [[A.x1, B]] : [[L, B], [L, cell.bot]])); tag(q.b, [Rx, MY + 34]); }
        g.probes[q.id] = { a: q.a, b: q.b, tips: [[q.x0 - gap / 2, T], [q.x1 + gap / 2, T]], route: 'top' };
      });
      if (A) { seg(0, [[A.x0, B], [L, B], [L, cell.bot]]); tag(0, [L, (cell.bot + B) / 2]); }
      g.probes.supply = { a: 1, b: 0, tips: [[L, T], [L, B]], route: 'supply' };
      g.arrows.push({ x: Rx, y: MY - 34, dx: 0, dy: 1, q: 'total', max: 50 });
      g.arrows.push({ x: Rx - 56, y: B, dx: -1, dy: 0, q: 'total', label: 'below', max: 56 });
      g.loops[0] = [[L, T], [Rx, T], [Rx, B], [L, B]];
      g.labelRow = list;
    }

    // Rungs between two rails, after an optional part in the main line (mixed's R1).
    function rungNet(lead, rungs) {
      var L = cmp ? 90 : 96, xr = cmp ? 340 : 480, B = Math.max(320, T + PITCH * (rungs.length - 1) + 62), MY = (T + B) / 2;
      var xl = lead ? (cmp ? 230 : 270) : (cmp ? 176 : 214), rx = lead ? (cmp ? 295 : 385) : (cmp ? 278 : 360);
      g.L = L; g.Rx = xr; g.B = B; g.MY = MY; g.xl = xl;
      var cell = cellGeo(L, MY), na = 1;
      if (lead) {
        lead.w = width(lead); lead.cx = cmp ? 128 : 150; lead.x0 = lead.cx - lead.w / 2; lead.x1 = lead.cx + lead.w / 2; lead.y = T; lead.dir = 'h';
        lead.a = 1; lead.b = na = nd(); el(lead);
      }
      var nR = amm ? nd() : 0;
      rungs.forEach(function (q, k) { q.w = width(q); q.y = T + PITCH * k; q.cx = rx; q.x0 = rx - q.w / 2; q.x1 = rx + q.w / 2; q.dir = 'h'; q.a = na; q.b = nR; el(q); });
      var yl = rungs[rungs.length - 1].y, A = amm ? ammeter(nR, (L + xr) / 2, B) : null;
      if (lead) { seg(1, [[L, cell.top], [L, T], [lead.x0, T]]); seg(na, [[lead.x1, T], [xl, T]]); }
      else seg(1, [[L, cell.top], [L, T], [xl, T]]);
      if (rungs.length > 1) seg(na, [[xl, T], [xl, yl]]);
      rungs.forEach(function (q) { seg(na, [[xl, q.y], [q.x0, q.y]]); seg(nR, [[q.x1, q.y], [xr, q.y]]); });
      seg(nR, [[xr, T], [xr, B]].concat(A ? [[A.x1, B]] : [[L, B], [L, cell.bot]]));
      if (A) seg(0, [[A.x0, B], [L, B], [L, cell.bot]]);
      rungs.forEach(function (q, k) {
        if (rungs.length > 1 && k < rungs.length - 1) g.dots.push([xl, q.y]);
        if (k > 0) g.dots.push([xr, q.y]);
        g.probes[q.id] = { a: na, b: nR, tips: [[xl, q.y], [xr, q.y]], route: k ? 'side' : 'top' };
      });
      tag(1, [L, (T + cell.top) / 2]);
      if (lead) tag(na, [lead.x1 + 16, T]);
      tag(nR, [xr, (yl + B) / 2]);
      if (A) tag(0, [L, (cell.bot + B) / 2]);
      if (lead) g.probes[lead.id] = { a: 1, b: na, tips: [[(L + lead.x0) / 2, T], [lead.x1 + 16, T]], route: 'top' };
      g.probes.supply = { a: 1, b: 0, tips: [[L, T], [L, B]], route: 'supply' };
      if (lead) g.arrows.push({ x: (lead.x1 + 34 + xl - 8) / 2, y: T, dx: 1, dy: 0, q: 'total', label: 'above', max: xl - 8 - lead.x1 - 34, kcl: 'in' });
      else g.arrows.push({ x: (L + xl) / 2, y: T, dx: 1, dy: 0, q: 'total', label: 'above', max: xl - L - 40, kcl: 'in' });
      rungs.forEach(function (q, k) { g.arrows.push({ x: (xl + q.x0) / 2, y: q.y, dx: 1, dy: 0, q: q.id, label: 'above', max: Math.min(ARR, q.x0 - xl - 18), kcl: k === 0 ? 'out' : null }); });
      g.arrows.push({ x: xr - 50, y: B, dx: -1, dy: 0, q: 'total', max: 56 });
      if (rungs.length > 1) {
        g.arrows.push({ x: xl, y: T + 50, dx: 0, dy: 1, q: 'rail', label: 'left', max: 34, kcl: 'out', only: 'kcl' });
        g.junction = [xl, T];
      }
      rungs.forEach(function (q, k) {
        g.loops[q.id] = k === 0 ? [[L, T], [xr, T], [xr, B], [L, B]] : [[L, T], [xl, T], [xl, q.y], [xr, q.y], [xr, B], [L, B]];
      });
      g.loops[0] = g.loops[rungs[0].id];
      g.rungs = rungs; g.lead = lead;
    }

    // A cell with its internal resistance in a dashed box, a voltmeter across its terminals, then the load.
    function cellNet() {
      var L = 60, bx = cmp ? 160 : 176, vx = cmp ? 192 : 214, Rx = cmp ? 350 : 500, B = 290, MY = 210;
      g.L = L; g.Rx = Rx; g.B = B; g.MY = MY; g.bx = bx; g.vx = vx;
      g.cell = { n: 1, L: L, MY: MY - 34, y0: MY - 34, pitch: 22, top: MY - 40, bot: MY - 28 };
      var nm = nd();          // the − terminal (the drawing's 0 V); node 0 is the point between the cell and r
      g.ref = nm;
      var list = (s.switch ? [part('S', 'S')] : []).concat([{ id: 'RL', kind: 'R', R: +p.RL }]);
      var gap = row(list, vx + 12, Rx), cur = 1;
      list.forEach(function (q, i) { q.a = cur; q.b = i === list.length - 1 && !amm ? nm : nd(); cur = q.b; el(q); });
      var A = null;
      if (amm) { A = el({ id: 'A', kind: 'A', R: 0, a: cur, b: nm, cx: (bx + Rx) / 2, y: B, dir: 'h' }); A.x0 = A.cx - 17; A.x1 = A.cx + 17; }
      el({ id: 'r', kind: 'R', R: +p.r, a: nm, b: 0, cx: L, cy: MY + 38, dir: 'v', w: 40 });
      seg(null, [[L, MY - 40], [L, T], [bx, T]]);
      seg(1, [[bx, T], [list[0].x0, T]]);
      list.forEach(function (q, i) {
        if (i < list.length - 1) { seg(q.b, [[q.x1, T], [list[i + 1].x0, T]]); tag(q.b, [q.x1 + gap / 2, T]); }
        else seg(q.b, [[q.x1, T], [Rx, T], [Rx, B]].concat(A ? [[A.x1, B]] : [[bx, B]]));
      });
      if (A) seg(nm, [[A.x0, B], [bx, B]]);
      seg(null, [[bx, B], [L, B], [L, MY + 58]]);
      seg(null, [[L, MY + 18], [L, MY - 28]]);
      tag(1, [(bx + vx) / 2, T]);
      tag(list[list.length - 1].b, [Rx, MY + 34]);
      if (A) tag(nm, [(bx + A.x0) / 2, B]);
      g.dots.push([vx, T], [vx, B]);
      g.vm = { x: vx, a: 1, b: nm };
      g.arrows.push({ x: Rx, y: MY - 34, dx: 0, dy: 1, q: 'total', max: 50 });
      g.arrows.push({ x: Rx - 50, y: B, dx: -1, dy: 0, q: 'total', label: 'below', max: 56 });
      g.loops[0] = [[L, T], [Rx, T], [Rx, B], [L, B]];
      g.labelRow = list;
    }

    if (net === 'cell') cellNet();
    else if (net === 'parallel') {
      var nb = Math.max(1, Math.min(3, Math.round(+p.branches || 1)));
      var rs = []; for (var k = 1; k <= nb; k++) rs.push(part('R' + k));
      if (red >= 1) {
        var tot = Infinity, tn = Infinity;
        rs.forEach(function (q) { tot = isFinite(tot) ? par(tot, q.R) : q.R; tn = isFinite(tn) ? par(tn, q.nom) : q.nom; });
        rungNet(null, [{ id: 'RT', kind: 'R', R: tot, nom: tn }]);
      }
      else rungNet(null, rs);
    } else if (net === 'mixed') {
      var r1 = part('R1'), r2 = part('R2'), r3 = part('R3');
      if (red >= 2) loopNet([{ id: 'RT', kind: 'R', R: r1.R + par(r2.R, r3.R), nom: r1.nom + par(r2.nom, r3.nom) }]);
      else if (red === 1) rungNet(r1, [{ id: 'Rp', kind: 'R', R: par(r2.R, r3.R), nom: par(r2.nom, r3.nom) }]);
      else rungNet(r1, [r2, r3]);
    } else {
      var ns = Math.max(2, Math.min(3, Math.round(+p.n || 2))), list = [];
      for (var j = 1; j <= ns; j++) list.push(part('R' + j));
      if (red >= 1) { var sum = 0, sn = 0; list.forEach(function (q) { sum += q.R; sn += q.nom; }); list = [{ id: 'RT', kind: 'R', R: sum, nom: sn }]; }
      if (s.switch) list.push(part('S', 'S'));
      if (s.joint) list.push(part('J', 'J'));
      loopNet(list);
    }
    g.fault = fault; g.at = at;
    return g;
  }

  // ---- solving it: modified nodal analysis (a part of 0 Ω is a link carrying its own current; an open part
  // carries none; a node with no path to the supply floats and reads nothing) ----
  function gauss(A, b) {
    var n = b.length;
    for (var c = 0; c < n; c++) {
      var pv = c;
      for (var r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[pv][c])) pv = r;
      if (Math.abs(A[pv][c]) < 1e-14) return null;
      var t = A[c]; A[c] = A[pv]; A[pv] = t; var tb = b[c]; b[c] = b[pv]; b[pv] = tb;
      for (var r2 = c + 1; r2 < n; r2++) {
        var f = A[r2][c] / A[c][c];
        if (!f) continue;
        for (var k = c; k < n; k++) A[r2][k] -= f * A[c][k];
        b[r2] -= f * b[c];
      }
    }
    var x = new Array(n);
    for (var i = n - 1; i >= 0; i--) { var sum = b[i]; for (var j = i + 1; j < n; j++) sum -= A[i][j] * x[j]; x[i] = sum / A[i][i]; }
    return x;
  }
  function mna(g) {
    var nn = g.nn, Vs = g.Vs, adj = [], i;
    for (i = 0; i < nn; i++) adj.push([]);
    g.els.forEach(function (e) { if (isFinite(e.R)) { adj[e.a].push(e.b); adj[e.b].push(e.a); } });
    var seen = [true, true], stack = [0, 1];
    while (stack.length) { var k = stack.pop(); adj[k].forEach(function (j) { if (!seen[j]) { seen[j] = true; stack.push(j); } }); }
    var idx = [], m = 0;
    for (i = 2; i < nn; i++) if (seen[i]) idx[i] = m++;
    var links = g.els.filter(function (e) { return e.R === 0; }), N = m + links.length;
    var A = [], b = [];
    for (i = 0; i < N; i++) { A.push(new Array(N).fill(0)); b.push(0); }
    var fixed = function (n) { return n === 0 ? 0 : n === 1 ? Vs : null; };
    g.els.forEach(function (e) {
      if (!isFinite(e.R) || e.R === 0) return;
      var G = 1 / e.R;
      [[e.a, e.b], [e.b, e.a]].forEach(function (pq) {
        var x = pq[0], y = pq[1];
        if (fixed(x) !== null || idx[x] == null) return;
        A[idx[x]][idx[x]] += G;
        if (fixed(y) !== null) b[idx[x]] += G * fixed(y); else if (idx[y] != null) A[idx[x]][idx[y]] -= G;
      });
    });
    links.forEach(function (e, li) {
      var row = m + li;
      if (fixed(e.a) === null && idx[e.a] != null) { A[idx[e.a]][row] += 1; A[row][idx[e.a]] += 1; } else b[row] -= fixed(e.a) || 0;
      if (fixed(e.b) === null && idx[e.b] != null) { A[idx[e.b]][row] -= 1; A[row][idx[e.b]] -= 1; } else b[row] += fixed(e.b) || 0;
    });
    var x = N ? gauss(A, b) : [];
    var v = [];
    for (i = 0; i < nn; i++) v.push(fixed(i) !== null ? fixed(i) : idx[i] != null && x ? x[idx[i]] : NaN);
    var cur = {};
    g.els.forEach(function (e) {
      if (!isFinite(e.R)) cur[e.id] = 0;
      else if (e.R === 0) { var li = links.indexOf(e); cur[e.id] = x ? x[m + li] : 0; }
      else cur[e.id] = (v[e.a] - v[e.b]) / e.R;
      if (!isFinite(cur[e.id])) cur[e.id] = 0;
    });
    var I = 0;
    g.els.forEach(function (e) { if (e.a === 1) I += cur[e.id]; if (e.b === 1) I -= cur[e.id]; });
    return { v: v, i: cur, I: Math.abs(I) < 1e-12 ? 0 : I };
  }
  // The network solved; an ammeter past its fuse blows and opens the loop.
  function solveG(g) {
    var r = mna(g), A = g.els.filter(function (e) { return e.id === 'A'; })[0];
    g.blown = false;
    if (A && Math.abs(r.i.A) > FUSE + 1e-9) { A.R = Infinity; g.blown = true; r = mna(g); }
    r.drop = function (id) {
      var e = g.els.filter(function (q) { return q.id === id; })[0];
      if (!e) return 0;
      var d = r.v[e.a] - r.v[e.b];
      return isFinite(d) ? d : 0;
    };
    r.between = function (a, b) { var d = r.v[a] - r.v[b]; return isFinite(d) ? d : 0; };
    return r;
  }

  // ---- the model: the real network's numbers ----
  function solveNet(p, s) {
    var g = make(p, s, true), r = solveG(g), net = g.net;
    var Re = function (id) { var e = g.els.filter(function (q) { return q.id === id; })[0]; return e ? e.R : 0; };
    var cap = function (x) { return isFinite(x) && x < OPEN ? x : OPEN; };
    var RT;
    if (net === 'cell') RT = +p.r + +p.RL;
    else if (net === 'parallel') { RT = Infinity; ['R1', 'R2', 'R3'].forEach(function (id) { var e = g.els.filter(function (q) { return q.id === id; })[0]; if (e) RT = isFinite(RT) ? par(RT, e.R) : e.R; }); }
    else if (net === 'mixed') RT = Re('R1') + par(Re('R2'), Re('R3'));
    else { RT = 0; g.els.forEach(function (e) { if (e.id !== 'A') RT += e.R; }); }
    var o = { Vs: g.Vs, I: r.I, RT: cap(RT), Rpair: cap(net === 'mixed' ? par(Re('R2'), Re('R3')) : RT), blown: g.blown ? 1 : 0 };
    ['R1', 'R2', 'R3'].forEach(function (id, k) { o['I' + (k + 1)] = Math.abs(r.i[id] || 0); o['V' + (k + 1)] = Math.abs(r.drop(id)); });
    o.VJ = Math.abs(r.drop('J')); o.VS = Math.abs(r.drop('S'));
    var pr = probeOf(g, p, s);
    o.Vm = net === 'cell' ? r.between(1, g.ref) : pr ? r.between(pr.a, pr.b) : 0;
    var outId = outOf(s, net, p);
    o.Vout = Math.abs(r.drop(outId));
    o.Vt = net === 'cell' ? r.between(1, g.ref) : g.Vs;
    o.lost = net === 'cell' ? Math.abs(r.drop('r')) : 0;
    o.P = net === 'cell' ? Math.pow(r.i.RL || 0, 2) * +p.RL : g.Vs * r.I;
    o.Pr = net === 'cell' ? Math.pow(r.I, 2) * +p.r : 0;
    Object.keys(o).forEach(function (k) { if (!isFinite(o[k])) o[k] = 0; if (Math.abs(o[k]) < 1e-12) o[k] = 0; });
    return o;
  }
  function outOf(s, net, p) { return s.out ? String(s.out) : net === 'series' && Math.round(+p.n || 2) === 3 ? 'R3' : 'R2'; }
  function probeOf(g, p, s) {
    if (g.net === 'cell') return null;
    var want = String(p.across || 'supply');
    return g.probes[want] || g.probes.supply;
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function pts(list) { return list.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  function askTag(g, x, y, w, text, h) {   // a "?" on an amber tag: what the open question asks
    h = h || 32;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function display(g, x, y, w, text, warn) {   // a meter's display, centred on (x, y)
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: r1(y - 18), width: w, height: 36, rx: 6 });
    add(g, 'text', { class: warn ? 'rdw' : 'rd', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function meterAt(g, x, y, letter) {
    add(g, 'circle', { class: 'meter', cx: r1(x), cy: r1(y), r: 17 });
    add(g, 'text', { class: 'let', x: r1(x), y: r1(y + 7), 'text-anchor': 'middle' }, letter);
  }
  // A current arrow centred on (x, y), pointing along (dx, dy), len long.
  function arrow(g, x, y, dx, dy, len) {
    var nx = -dy, ny = dx, hl = Math.min(12, len), tip = [x + dx * len / 2, y + dy * len / 2], tail = [x - dx * len / 2, y - dy * len / 2];
    var neck = [tip[0] - dx * hl, tip[1] - dy * hl];
    var P = [];
    if (len > hl + 0.5) P.push([tail[0] + nx * 3, tail[1] + ny * 3], [neck[0] + nx * 3, neck[1] + ny * 3]);
    P.push([neck[0] + nx * 8, neck[1] + ny * 8], tip, [neck[0] - nx * 8, neck[1] - ny * 8]);
    if (len > hl + 0.5) P.push([neck[0] - nx * 3, neck[1] - ny * 3], [tail[0] - nx * 3, tail[1] - ny * 3]);
    add(g, 'polygon', { class: 'arr', points: pts(P) });
  }
  // A label in two colours: the part's name (teal) and its value (ink).
  function nameVal(g, x, y, name, val, warn) {
    var t = add(g, 'text', { class: 't', x: r1(x), y: r1(y), 'text-anchor': 'middle' });
    var a = K.svg('tspan', { class: warn ? 'tw' : 'ta' }); a.textContent = name; t.appendChild(a);
    if (val) { var b = K.svg('tspan', { class: warn ? 'tw' : 't', dx: 6 }); b.textContent = val; t.appendChild(b); }
    return t;
  }
  function partName(id) { return id === 'Rp' ? 'R2 ∥ R3' : id === 'RT' ? 'RT' : id === 'RL' ? cfg.load : id; }

  // ---- the side panel: the rule's triangle (CLAUDE.md: Ohm's law is always the VIR triangle) ----
  // `triangle` names its three letters, top first then bottom left and right ('VIR'); `cover` the one he
  // wants. Covered, that letter hides under a navy card, and the rule that is left reads out below: side by
  // side multiplies, one over the other divides. (Module 1's drawTriangle, copied.)
  function drawTriangle(g, s) {
    var L3 = String(s.triangle).match(/[A-Za-z]/g) || [];
    if (L3.length !== 3) return;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = s.cover && L3.indexOf(s.cover) >= 0 ? s.cover : '';
    var cx = 462, ty = 70, w = 164, h = 142, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 14]; spots[lf] = [cx - w * 0.2, bot - 18]; spots[rt] = [cx + w * 0.2, bot - 18];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - 17), y: r1(at[1] - 24), width: 34, height: 32, rx: 6 });
      else add(g, 'text', { class: 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    add(g, 'text', { class: 'ta', x: cx, y: 46, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 40, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 66, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }

  // ---- the side panel: power in the load against its resistance (cell net) ----
  function drawPlot(g, p, ask) {
    var X0 = 400, X1 = 544, Y0 = 74, Y1 = 236, Rmax = cfg.RL.max, E = +p.E, r = +p.r;
    var Pof = function (R) { return E * E * R / Math.pow(R + r, 2); };
    var sx = function (R) { return X0 + R / Rmax * (X1 - X0); }, sy = function (P) { return Y1 - P / Pscale * (Y1 - Y0); };
    add(g, 'rect', { class: 'gbox', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });
    [0, Rmax].forEach(function (v) { add(g, 'text', { class: 'tm', x: r1(sx(v)), y: Y1 + 22, 'text-anchor': 'middle' }, num(v)); });
    [Pscale / 2, Pscale].forEach(function (v) { add(g, 'text', { class: 'tm', x: X0 - 8, y: r1(sy(v) + 5), 'text-anchor': 'end' }, num(v)); });
    add(g, 'text', { class: 'ta', x: X0 - 30, y: 38 }, 'power in ' + cfg.load + ' (W)');
    add(g, 'text', { class: 'ta', x: (X0 + X1) / 2, y: Y1 + 46, 'text-anchor': 'middle' }, cfg.load + ' (Ω)');
    if (ask === 'P' || ask === 'Rbest') { askTag(g, (X0 + X1) / 2, (Y0 + Y1) / 2, 56, '?'); return; }
    var line = [], cut = false;
    for (var k = 0; k <= 120; k++) {
      var R = Rmax * k / 120, P = Pof(R);
      if (P > Pscale) { cut = true; continue; }
      line.push([sx(R), sy(P)]);
    }
    add(g, 'polyline', { class: 'curve', points: pts(line) });
    if (r <= Rmax && Pof(r) <= Pscale) {
      add(g, 'line', { class: 'guide', x1: r1(sx(r)), y1: r1(sy(Pof(r))), x2: r1(sx(r)), y2: Y1 });
      add(g, 'text', { class: 'tm', x: r1(Math.min(X1 - 26, Math.max(X0 + 26, sx(r)))), y: Y0 - 10, 'text-anchor': 'middle' }, cfg.load + ' = r');
    }
    var P0 = Pof(+p.RL);
    if (+p.RL <= Rmax && P0 <= Pscale && !(last && last.o && last.o.blown)) add(g, 'circle', { class: 'opt', cx: r1(sx(+p.RL)), cy: r1(sy(P0)), r: 6.5 });
    return cut;
  }

  // ---- the drawing ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), g = make(p, s, false), sol = solveG(g);
    var net = g.net, L = g.L, Rx = g.Rx, B = g.B, MY = g.MY;
    var amm = s.meter === 'A' || s.meter === 'AV', volt = s.meter === 'V' || s.meter === 'AV';
    var faulty = !!g.fault, shown = faulty && revealed(s, p) && ask !== 'fault';
    var hushed = !!ask && faulty;   // while asking on a faulty network, nothing hints at where it is
    var voltQ = /^(V|V1|V2|V3|Vm|Vt|Vout|E|lost|node)$/.test(ask);
    scaleFor(p, s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {});
    var band = add(root, 'g', {}), side = add(root, 'g', {}), back = add(root, 'g', {}), wires = add(root, 'g', {}), parts = add(root, 'g', {}),
      marks = add(root, 'g', {}), leads = add(root, 'g', {}), labels = add(root, 'g', {});
    var placed = [];   // tags drawn, so a probe tip on one sits on its top

    if (net === 'cell' && s.plot) drawPlot(side, p, ask);
    else if (s.triangle) drawTriangle(side, s);

    // The voltage levels: one colour per level (cat1 the highest, cat2 0 V, cat3 and cat4 between).
    var levels = [];
    var lev = function (n) { if (n == null) return null; var v = sol.v[n] - sol.v[g.ref]; return isFinite(v) ? v : null; };
    if (s.nodes && !hushed) {
      var tol = 1e-6 * Math.max(1, Math.abs(g.Vs));
      g.segs.forEach(function (sg) {
        var v = lev(sg.node);
        if (v == null) return;
        if (!levels.some(function (x) { return Math.abs(x.v - v) < tol; })) levels.push({ v: v });
      });
      levels.sort(function (a, b) { return b.v - a.v; });
      if (levels.length > 4) levels = [];
      levels.forEach(function (x, k) { x.cat = k === 0 ? 1 : k === levels.length - 1 ? 2 : k + 2; x.letter = LETTERS[k]; });
    }
    var levelOf = function (n) {
      var v = lev(n);
      if (v == null) return null;
      for (var k = 0; k < levels.length; k++) if (Math.abs(levels[k].v - v) < 1e-6 * Math.max(1, Math.abs(g.Vs))) return levels[k];
      return null;
    };

    // The loop Kirchhoff's voltage law walks round, shaded under its wires.
    var loopId = null;
    if (s.kvl) {
      var lk = s.loop != null ? String(s.loop) : '';
      loopId = net === 'parallel' ? 'R' + (lk || '1') : net === 'mixed' && g.rungs ? (lk === '3' ? 'R3' : lk === '2' ? 'R2' : g.rungs[0].id) : 0;
      var lp = g.loops[loopId] || g.loops[0];
      if (!g.loops[loopId]) loopId = 0;
      add(band, 'polygon', { class: 'band', points: pts(lp) });
    }
    var inLoop = function (q) {
      if (loopId == null) return false;
      if (!g.rungs) return true;
      return q === g.lead || q.id === (loopId === 0 ? g.rungs[0].id : loopId);
    };

    // What each part's drop and current label will read. With `sums`, every drop and current prints to two
    // decimals in plain units, and the last label of each sum is the shown total less the other shown labels:
    // round a loop, the drops add up to the supply; at the junction, the branches add up to what comes in.
    var dropAt = {}, Ipart = {};
    g.els.forEach(function (q) { dropAt[q.id] = Math.abs(sol.drop(q.id)); Ipart[q.id] = Math.abs(sol.i[q.id] || 0); });
    var readouts = s.readouts || [];
    var outId = outOf(s, net, p);
    var vProbe = volt && net !== 'cell' ? probeOf(g, p, s) : null;
    var vOn = vProbe ? (g.probes[String(p.across)] ? String(p.across) : 'supply') : null;
    var two = !!s.sums, fmt = function (v, unit) { return two ? f2(v, unit) : si(v, unit); };
    var dropPlan = function (q) {   // asked: its drop shows "?"; want: its drop is labelled
      var k = /^R[123]$/.test(q.id) ? q.id.slice(1) : null;
      var asked = !!k && ask === 'V' + k, metered = vOn === q.id, outHome = readouts.indexOf('Vout') >= 0 && q.id === outId && !metered;
      var want = (s.drops || (s.kvl && inLoop(q))) && !metered && !outHome && !(s.kcl && q === g.lead);
      return { asked: asked, metered: metered, want: want && !(asked && !metered) };
    };
    var lostShown = net === 'cell' && !!(s.drops || s.kvl) && ask !== 'lost';
    var shownV = {}, shownI = {}, Itot = Math.abs(sol.I);
    g.els.forEach(function (q) { shownV[q.id] = two ? r2(dropAt[q.id]) : dropAt[q.id]; shownI[q.id] = two ? r2(Ipart[q.id]) : Ipart[q.id]; });
    shownI.total = two ? r2(Itot) : Itot;
    shownI.rail = g.rungs ? g.rungs.slice(1).reduce(function (m, q) { return m + Ipart[q.id]; }, 0) : 0;
    if (two) {
      shownI.rail = r2(shownI.rail);
      var tolV = 1e-6 * Math.max(1, Math.abs(g.Vs));
      var labelled = function (q) { return q.id === 'r' ? lostShown : q.kind === 'R' && dropPlan(q).want; };
      var sumsV = g.rungs ? g.rungs.map(function (q) { return (g.lead ? [g.lead] : []).concat([q]); })
        : [(net === 'cell' ? g.els.filter(function (q) { return q.id === 'r'; }) : []).concat((g.labelRow || []).filter(function (q) { return q.kind === 'R'; }))];
      sumsV.forEach(function (lp) {
        if (lp.length < 2 || !lp.every(labelled)) return;
        var raw = lp.reduce(function (m, q) { return m + dropAt[q.id]; }, 0);
        if (Math.abs(raw - Math.abs(g.Vs)) > tolV) return;
        var rest = r2(Math.abs(g.Vs));
        lp.slice(0, -1).forEach(function (q) { rest -= shownV[q.id]; });
        shownV[lp[lp.length - 1].id] = r2(rest);
      });
      if (g.rungs && g.rungs.length > 1) {
        var rawI = g.rungs.reduce(function (m, q) { return m + Ipart[q.id]; }, 0);
        if (Math.abs(rawI - Itot) <= 1e-6 * Math.max(1, Itot)) {
          var restI = shownI.total;
          g.rungs.slice(0, -1).forEach(function (q) { restI -= shownI[q.id]; });
          shownI[g.rungs[g.rungs.length - 1].id] = r2(restI);
          shownI.rail = r2(shownI.total - shownI[g.rungs[0].id]);
        }
      }
    }

    // Wires, coloured by level when nodes is on.
    g.segs.forEach(function (sg) {
      var x = levelOf(sg.node);
      add(wires, 'polyline', { class: x ? 'wire wc' + x.cat : 'wire', points: pts(sg.pts) });
    });
    g.dots.forEach(function (d) { add(parts, 'circle', { class: 'node', cx: d[0], cy: d[1], r: 4 }); });

    // The supply: a cell, or a battery of cells, on the left wire (the long thin plate is +).
    var cl = g.cell;
    for (var c = 0; c < cl.n; c++) {
      var yc = cl.y0 + c * cl.pitch;
      add(parts, 'line', { class: 'plate', x1: L - 18, y1: r1(yc - 6), x2: L + 18, y2: r1(yc - 6), 'stroke-width': 2.4 });
      add(parts, 'line', { class: 'plate', x1: L - 9, y1: r1(yc + 6), x2: L + 9, y2: r1(yc + 6), 'stroke-width': 6 });
      if (c < cl.n - 1) add(wires, 'line', { class: 'wire', x1: L, y1: r1(yc + 6), x2: L, y2: r1(yc + cl.pitch - 6) });
    }
    add(labels, 'text', { class: 'tb', x: L - 22, y: r1(cl.top + 5), 'text-anchor': 'end' }, '+');
    add(labels, 'text', { class: 'tb', x: L - 22, y: r1(cl.bot + 12), 'text-anchor': 'end' }, '−');
    if (net === 'cell') {
      add(back, 'rect', { class: 'box', x: 16, y: T - 24, width: g.bx - 16, height: B + 24 - (T - 24), rx: 6 });
      add(labels, 'text', { class: 'ta', x: 22, y: T - 6 }, 'cell');
      if (ask === 'E') askTag(labels, L + 56, MY - 34, 64, 'E = ?', 30);
      else nameVal(labels, L + 22 + 30, MY - 28, 'E', fmt(g.Vs, 'V'));
      var re = g.els.filter(function (e) { return e.id === 'r'; })[0];
      add(parts, 'rect', { class: 'res', x: L - 9, y: MY + 18, width: 18, height: 40 });
      if (ask === 'r') askTag(labels, L + 54, MY + 38, 64, 'r = ?', 30);
      else nameVal(labels, L + 18 + 24, MY + 44, 'r', ohm(re.R));
      if (s.drops || s.kvl) {
        if (ask === 'lost') askTag(labels, L + 42, MY + 61, 48, '?', 26);
        else add(labels, 'text', { class: 'tb', x: L + 18, y: MY + 67 }, two ? f2(shownV.r, 'V') : si(o.lost, 'V'));
      }
      add(parts, 'circle', { class: 'term', cx: g.bx, cy: T, r: 4.5 });
      add(parts, 'circle', { class: 'term', cx: g.bx, cy: B, r: 4.5 });
    } else {
      var hideV = ask === 'V', noV = !!s.hideV && !hideV;   // noV: the step leaves the supply's voltage unlabelled
      if (cl.n > 1) {
        if (hideV) askTag(labels, L + 58, MY - 6, 72, 'V = ?', 30);
        else if (!noV) add(labels, 'text', { class: 'tb', x: L + 22, y: MY - 2 }, fmt(g.Vs, 'V'));
        if (!noV) add(labels, 'text', { class: 'tm', x: L + 22, y: MY + 20 }, cl.n + ' × ' + si(cfg.cellV, 'V'));
      } else if (hideV) askTag(labels, L + 58, MY, 72, 'V = ?', 30);
      else if (!noV) add(labels, 'text', { class: 'tb', x: L + 22, y: MY + 6 }, fmt(g.Vs, 'V'));
    }

    // The parts.
    g.els.forEach(function (q) {
      if (q.id === 'A' || q.id === 'r') return;
      var isF = faulty && g.at === q.id, showF = isF && shown;
      var x0 = q.x0, x1 = q.x1, y = q.y, cx = q.cx;
      if (q.kind === 'S') {
        var open = p.sw === false;
        add(parts, 'line', { class: 'wire', x1: r1(x0 + 3), y1: y, x2: open ? r1(x0 + 34) : r1(x1 - 3), y2: open ? y - 19 : y });
        add(parts, 'circle', { class: 'term', cx: r1(x0 + 3), cy: y, r: 3.5 });
        add(parts, 'circle', { class: 'term', cx: r1(x1 - 3), cy: y, r: 3.5 });
        if (showF) add(marks, 'path', { class: 'fx', d: 'M' + r1(x1 - 12) + ' ' + (y - 9) + 'l12 18M' + r1(x1 - 12) + ' ' + (y + 9) + 'l12 -18' });
        // The cell net's row is short, so there the label goes above the switch (clear of an open blade), not
        // beside the load's name.
        add(labels, 'text', { class: showF ? 'tw' : 'tm', x: r1(cx), y: net === 'cell' ? y - 28 : y + 36, 'text-anchor': 'middle' }, showF ? 'contacts open' : 'switch');
        return;
      }
      if (q.kind === 'J') {
        var hot = showF && g.fault === 'hrj' && Ipart.J > 1e-9;
        if (hot) add(back, 'rect', { class: 'glow', x: r1(x0 - 8), y: y - 18, width: q.w + 16, height: 36, rx: 10 });
        add(parts, 'rect', { class: showF ? 'jbox bad' : 'jbox', x: r1(x0), y: y - 9, width: q.w, height: 18, rx: 4 });
        add(parts, 'circle', { class: 'screw', cx: r1(x0 + 8), cy: y, r: 3 });
        add(parts, 'circle', { class: 'screw', cx: r1(x1 - 8), cy: y, r: 3 });
        if (showF) nameVal(labels, cx, y + 36, 'joint', ohm(cfg.Rj), true);
        else add(labels, 'text', { class: 'ta', x: r1(cx), y: y + 36, 'text-anchor': 'middle' }, 'joint');
        return;
      }
      // A resistor: horizontal on a wire.
      add(parts, 'rect', { class: 'res', x: r1(x0), y: y - 10, width: q.w, height: 20 });
      if (showF && g.fault === 'open') add(marks, 'path', { class: 'fx', d: 'M' + r1(cx - 8) + ' ' + (y - 16) + 'l16 32M' + r1(cx + 8) + ' ' + (y - 16) + 'l-16 32' });
      if (showF && g.fault === 'short') add(marks, 'path', { class: 'flink', d: 'M' + r1(x0 - 4) + ' ' + y + 'V' + (y + 20) + 'H' + r1(x1 + 4) + 'V' + y });
      var nm = partName(q.id), askR = (ask === 'RT' && q.id === 'RT') || (ask === 'Rpair' && q.id === 'Rp');
      var ly = y + (showF && g.fault === 'short' ? 44 : 36);
      if (askR) askTag(labels, cx, ly - 6, 92, nm + ' = ?', 30);
      else if (showF) nameVal(labels, cx, ly, nm, g.fault === 'open' ? 'open' : 'shorted', true);
      else nameVal(labels, cx, ly, nm, ohm(faulty && !shown && q.nom != null ? q.nom : q.R));   // a hidden fault keeps its part's own value
      // Its drop above it (the voltmeter is its home when it is across this part; the divider readout when it reads it).
      // A drop sits above its part. A lower rung's sits under its own name instead, so it never reads as the name
      // of the rung above. With kcl on, the top rung's goes on its wire to the right (the "out" label is above it).
      var dp = dropPlan(q), ri = g.rungs ? g.rungs.indexOf(q) : -1, dx0 = cx, dy0 = y - 18, under = ri > 0;
      if (under) dy0 = ly + 26;
      else if (ri === 0 && s.kcl && !g.cmp) { dx0 = (q.x1 + g.Rx) / 2; dy0 = y - 10; }
      if (dp.asked && !dp.metered) askTag(labels, dx0, under ? dy0 - 6 : dy0 - 8, 48, '?', 28);
      else if (dp.want) add(labels, 'text', { class: 'tb', x: r1(dx0), y: dy0, 'text-anchor': 'middle' }, fmt(shownV[q.id], 'V'));
    });

    // Lettered tags on each level, and the key.
    if (levels.length) {
      var done = {};
      g.order.forEach(function (n) {
        var x = levelOf(n);
        if (!x || done[x.letter]) return;
        done[x.letter] = true;
        var xy = g.tags[n];
        add(marks, 'rect', { class: 'tag wc' + x.cat, x: r1(xy[0] - 12), y: r1(xy[1] - 11), width: 24, height: 22, rx: 5 });   // square: only meters are circles
        add(labels, 'text', { class: 'tl', x: r1(xy[0]), y: r1(xy[1] + 5.5), 'text-anchor': 'middle' }, x.letter);
        placed.push(xy);
      });
    }

    // Current arrows: each as long as its current (an asked one takes a fixed length and shows "?").
    var homeI = amm, curQ = /^I[123]?$/.test(ask);
    var named = function (q) { return s.amps === true || (Array.isArray(s.amps) && s.amps.indexOf(q) >= 0); };
    g.arrows.forEach(function (a) {
      if (a.only === 'kcl' && !s.kcl) return;
      var Iv = a.q === 'total' ? Itot : a.q === 'rail' ? g.rungs.slice(1).reduce(function (m, q) { return m + Ipart[q.id]; }, 0) : Ipart[a.q] || 0;
      var askQ = a.q === 'total' ? ask === 'I' : /^R[123]$/.test(a.q) ? ask === 'I' + a.q.slice(1) : a.q === 'rail' ? g.rungs.length === 2 && ask === 'I' + g.rungs[1].id.slice(1) : false;
      var homed = a.q === 'total' && homeI;
      if (!s.amps && !(askQ && a.label && !homed)) return;
      var len = curQ ? 26 : Iv > 1e-9 ? Math.max(10, Math.min(a.max || ARR, ARR * Iv / Iscale)) : 0;
      if (len) arrow(marks, a.x, a.y, a.dx, a.dy, len);
      if (!a.label || homed) return;
      var kc = s.kcl && a.kcl && g.junction ? ' ' + a.kcl : '';
      // Round the ringed junction the labels stand clear of the ring: "in" to its left, the first branch's "out" to its right.
      var anc = a.label === 'left' ? 'end' : 'middle', lx = a.label === 'left' ? a.x - 14 : a.x, ly = a.label === 'below' ? a.y + 28 : a.label === 'left' ? a.y + 5 : a.y - 14;
      if (kc && a.kcl === 'in') { anc = 'end'; lx = g.junction[0] - 18; }
      if (kc && a.kcl === 'out' && a.label === 'above') { anc = 'start'; lx = g.junction[0] + 18; }
      if (askQ) askTag(labels, a.label === 'left' ? a.x - 36 : anc === 'end' ? lx - 22 : anc === 'start' ? lx + 22 : a.x, a.label === 'below' ? a.y + 24 : a.label === 'left' ? a.y : a.y - 24, 44, '?', 28);
      else if (named(a.q)) add(labels, 'text', { class: 'tn', x: r1(lx), y: r1(ly), 'text-anchor': anc }, (two ? f2(a.q in shownI ? shownI[a.q] : Iv, 'A') : si(Iv, 'A')) + kc);
    });
    if (s.kcl && g.junction && (s.amps || ask)) add(marks, 'circle', { class: 'ring', cx: g.junction[0], cy: g.junction[1], r: 15 });

    // The ammeter on the bottom wire, its display under it.
    if (amm) {
      var A = g.els.filter(function (e) { return e.id === 'A'; })[0];
      meterAt(parts, A.cx, B, 'A');
      if (ask === 'I') askTag(labels, A.cx, B + 42, 96, '?');
      else display(labels, A.cx, B + 42, 104, g.blown ? fmt(0, 'A') : two ? f2(shownI.total, 'A') : si(Math.abs(sol.i.A), 'A'), g.blown);
      if (g.blown) add(labels, 'text', { class: 'tw', x: r1(A.cx + 62), y: B + 48 }, 'Fuse blown');
    } else if (ask === 'I' && !s.amps && !g.arrows.some(function (a) { return a.label && a.q === 'total'; })) askTag(labels, (L + Rx) / 2, B + 34, 84, 'I = ?');

    // The voltmeter: two probes on the parts' ends, leads up to the meter, its display above it.
    var vReading = null;
    if (volt && net === 'cell') {
      var vx = g.vx;
      add(leads, 'path', { class: 'lead', d: 'M' + vx + ' ' + T + 'V' + (MY - 17) + 'M' + vx + ' ' + (MY + 17) + 'V' + B });
      meterAt(parts, vx, MY, 'V');
      vReading = sol.between(g.vm.a, g.vm.b);
      if (ask === 'Vt' || ask === 'Vm') askTag(labels, vx + 64, MY, 92, '?');
      else display(labels, vx + 64, MY, 100, Math.abs(vReading) > VRANGE ? 'OL' : fmt(vReading, 'V'));
      add(labels, 'text', { class: 'ta', x: vx + 64, y: MY + 40, 'text-anchor': 'middle' }, 'terminal p.d.');
    } else if (vProbe) {
      var tips = vProbe.tips.map(function (t) {
        var onTag = placed.some(function (xy) { return Math.abs(xy[0] - t[0]) < 2 && Math.abs(xy[1] - t[1]) < 2; });
        return [t[0], onTag ? t[1] - 12 : t[1]];
      });
      var my = T - 54, a0 = tips[0], b0 = tips[1], d, mx;
      if (vProbe.route === 'supply') {
        mx = L - 46;
        d = 'M' + (mx + 17) + ' ' + my + 'H' + L + 'V' + a0[1] + 'M' + (mx - 17) + ' ' + my + 'H' + (L - 78) + 'V' + B + 'H' + L;
      } else if (vProbe.route === 'side') {
        mx = (a0[0] + b0[0]) / 2;
        d = 'M' + a0[0] + ' ' + a0[1] + 'H' + (a0[0] - 16) + 'V' + my + 'H' + (mx - 17) + 'M' + (mx + 17) + ' ' + my + 'H' + (b0[0] + 16) + 'V' + b0[1] + 'H' + b0[0];
      } else {
        mx = (a0[0] + b0[0]) / 2;
        d = 'M' + r1(a0[0]) + ' ' + a0[1] + 'V' + my + 'H' + r1(mx - 17) + 'M' + r1(mx + 17) + ' ' + my + 'H' + r1(b0[0]) + 'V' + b0[1];
      }
      add(leads, 'path', { class: 'lead', d: d });
      tips.forEach(function (t) { add(leads, 'circle', { class: 'tip', cx: r1(t[0]), cy: r1(t[1]), r: 4.5 }); });
      meterAt(parts, mx, my, 'V');
      vReading = sol.between(vProbe.a, vProbe.b);
      var dx = Math.max(mx, 50);
      var askVm = ask === 'Vm' || (/^V[123]$/.test(ask) && vOn === 'R' + ask.slice(1));
      if (askVm) askTag(labels, dx, my - 40, 92, '?');
      else display(labels, dx, my - 40, 100, Math.abs(vReading) > VRANGE ? 'OL' : fmt(vReading, 'V'));
    }

    // A question with no place of its own on the drawing.
    var tagSpot = [(L + Rx) / 2, B + (amm ? 92 : 34)];
    if (ask === 'RT' && !g.els.some(function (e) { return e.id === 'RT'; }) && readouts.indexOf('RT') < 0) askTag(labels, tagSpot[0], tagSpot[1], 96, 'RT = ?');
    if (ask === 'Rpair' && !g.els.some(function (e) { return e.id === 'Rp'; }) && readouts.indexOf('Rpair') < 0) askTag(labels, tagSpot[0], tagSpot[1], 120, 'R2 ∥ R3 = ?');

    // The key: each level's letter, colour and voltage (from the supply's − terminal).
    if (levels.length) {
      var ky = vProbe ? Math.max(B + (amm ? 94 : 40), B + 40) : T - 50, kx = 18;
      if (vProbe && amm) ky = B + 94;
      levels.forEach(function (x) {
        add(labels, 'line', { class: 'kline wc' + x.cat, x1: kx, y1: ky - 5, x2: kx + 18, y2: ky - 5 });
        add(labels, 'text', { class: 'tk', x: kx + 24, y: ky }, x.letter + (voltQ ? '' : ' ' + si(x.v, 'V')));
        kx += voltQ ? 58 : 108;
      });
    }

    svg.setAttribute('aria-label', describe(g, sol, s, p, ask, levels, vReading));
    fitView(root);
  }

  function describe(g, sol, s, p, ask, levels, vReading) {
    var net = g.net, w;
    // A hidden fault keeps its part's own value here too, as the drawing does, so the words never give it away.
    var hideF = !!g.fault && !revealed(s, p);
    var rs = g.els.filter(function (e) { return e.kind === 'R' && e.id !== 'r'; }).map(function (e) {
      var v = ohm(hideF && e.nom != null ? e.nom : e.R);
      return partName(e.id) + (v === 'open' ? ' open' : ' of ' + v);
    });
    if (net === 'cell') w = 'A cell of EMF ' + (ask === 'E' ? 'unknown' : si(g.Vs, 'V')) + ' with internal resistance ' + (ask === 'r' ? 'unknown' : ohm(+p.r)) + ', feeding a load ' + ohm(+p.RL);
    else w = (g.cell.n > 1 ? 'A battery of ' + g.cell.n + ' cells' : 'A ' + (ask === 'V' || s.hideV ? '' : si(g.Vs, 'V') + ' ') + 'supply') +
      (net === 'parallel' ? ' feeding ' + rs.length + ' branch' + (rs.length > 1 ? 'es' : '') + ' in parallel: ' : net === 'mixed' ? ' feeding ' : ' feeding in series: ') + rs.join(', ');
    if (s.switch) w += '; a switch, ' + (p.sw === false ? 'open' : 'closed');
    if (s.joint) w += '; a joint';
    w += '.';
    if (s.meter === 'A' || s.meter === 'AV') w += g.blown ? ' The ammeter\'s fuse has blown.' : ask === 'I' ? ' An ammeter reads the current (the question).' : ' An ammeter reads ' + si(Math.abs(sol.i.A || 0), 'A') + '.';
    if (vReading != null) w += /^(Vm|Vt|V1|V2|V3)$/.test(ask) ? ' A voltmeter reads the question.' : ' A voltmeter reads ' + si(vReading, 'V') + '.';
    if (levels.length) w += ' Wires are coloured by voltage: ' + levels.map(function (x) { return x.letter + (/^(V|V1|V2|V3|Vm|Vt|Vout|E|lost|node)$/.test(ask) ? '' : ' at ' + si(x.v, 'V')); }).join(', ') + '.';
    if (g.fault && revealed(s, p) && ask !== 'fault') w += ' Fault: ' + (g.fault === 'hrj' ? 'a high-resistance joint' : partName(g.at) + ' ' + (g.fault === 'open' ? 'open' : 'shorted')) + '.';
    return w;
  }

  // The figure's height follows what it draws (it only grows within a step, so it never jumps as he plays).
  function fitView(root) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(b.y - 10), y1 = Math.ceil(b.y + b.height + 10);
    if (crop) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1];
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  // Each step's arrow scale (a full arrow a little over its biggest opening current) and the plot's power scale.
  function scaleFor(p, s) {
    var i = card ? card.index() : 0;
    if (i === scaleStep) return;
    scaleStep = i;
    // Fit: the biggest current a little short of a full arrow, and every arrow short of its slot, so lengths
    // stay in proportion at the opening values (adding a branch can grow the total arrow to full length).
    var fit = function (q) {
      var g = make(q, s, false), r = solveG(g), need = 0;
      g.arrows.forEach(function (a) {
        var Iv = a.q === 'total' ? Math.abs(r.I) : a.q === 'rail' ? 0 : Math.abs(r.i[a.q] || 0);
        need = Math.max(need, Iv * 1.25, Iv * ARR / Math.max(a.max || ARR, 10));
      });
      return need;
    };
    var big = fit(p);
    if (netOf(s) === 'parallel' && (s.controls || DEF.parallel).indexOf('n') >= 0) { var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; }); q.branches = 3; big = Math.max(big, fit(q)); }
    Iscale = cfg.Imax || Math.max(big, 1e-6);
    Pscale = niceUp(Math.max(1.15 * (+p.E) * (+p.E) / (4 * Math.max(+p.r, 1e-3)), 1e-3));
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  var DEF = { series: ['V', 'R1'], parallel: ['n', 'R1'], mixed: ['R1', 'R2'], cell: ['RL', 'r'] };
  function arrange(p) {
    var s = S(), ask = askOf(), net = netOf(s), want = s.controls || DEF[net], has = function (k) { return want.indexOf(k) >= 0; };
    var g = make(p, s, false);
    vis(C.V, has('V') && !s.cells && net !== 'cell' && ask !== 'V');
    vis(C.cells, has('cells') && !!s.cells && net !== 'cell' && ask !== 'V');
    ['R1', 'R2', 'R3'].forEach(function (id) { vis(C[id], has(id) && net !== 'cell'); });
    vis(C.n, has('n') && net === 'series');
    vis(C.branches, has('n') && net === 'parallel');
    vis(C.reduce, has('reduce') && net !== 'cell');
    if (C.reduce) C.reduce.el.querySelectorAll('button').forEach(function (b, k) { b.style.display = k === 1 && net !== 'mixed' ? 'none' : ''; });
    vis(C.across, has('across') && net !== 'cell' && (s.meter === 'V' || s.meter === 'AV'));
    if (C.across) C.across.el.querySelectorAll('button').forEach(function (b, k) { b.style.display = g.probes[cfg.across[k]] ? '' : 'none'; });
    vis(C.sw, has('switch') && !!s.switch && (net === 'series' || net === 'cell'));
    vis(C.reveal, has('reveal') && !!faultOf(s, net) && !!s.hidden && ask !== 'fault');
    vis(C.E, has('E') && net === 'cell' && ask !== 'E');
    vis(C.r, has('r') && net === 'cell' && ask !== 'r');
    vis(C.RL, has('RL') && net === 'cell');
    var asked = s.readouts || [], any = false, amm = s.meter === 'A' || s.meter === 'AV';
    var printed = {
      RT: g.els.some(function (e) { return e.id === 'RT'; }),
      Rpair: g.els.some(function (e) { return e.id === 'Rp'; }),
      I: amm || ((s.amps === true || (Array.isArray(s.amps) && s.amps.indexOf('total') >= 0)) && g.arrows.some(function (a) { return a.label && a.q === 'total'; })),
      Vout: (s.meter === 'V' || s.meter === 'AV') && String(p.across) === outOf(s, net, p) && !!g.probes[String(p.across)],
      lost: net === 'cell' && !!(s.drops || s.kvl),
    };
    Object.keys(RO).forEach(function (k) {
      var on = asked.indexOf(k) >= 0 && !printed[k];
      RO[k].el.style.display = on ? '' : 'none';
      any = any || on;
    });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      V: deep({ min: 0, max: 24, step: 0.5, value: 12 }, lesson.V),
      R1: deep({ min: 1, max: 48, step: 1, value: 4 }, lesson.R1),
      R2: deep({ min: 1, max: 48, step: 1, value: 8 }, lesson.R2),
      R3: deep({ min: 1, max: 48, step: 1, value: 8 }, lesson.R3),
      E: deep({ min: 1, max: 24, step: 0.5, value: 12 }, lesson.E),
      r: deep({ min: 0.1, max: 5, step: 0.1, value: 1 }, lesson.r),
      RL: deep({ min: 0.5, max: 20, step: 0.5, value: 5 }, lesson.RL),
      cells: deep({ max: 6, value: 1 }, lesson.cells),
      cellV: lesson.cellV || 2, Rj: lesson.Rj || 1, load: lesson.load || 'R', Imax: lesson.Imax || 0,
      across: Array.isArray(lesson.across) && lesson.across.length >= 2 ? lesson.across : ['supply', 'R1', 'R2', 'R3', 'S', 'J'],
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A DC network' });
    card.fig.appendChild(svg);
    var into = card.controls;
    C.V = K.control({ id: 'V', label: 'Supply voltage V', min: cfg.V.min, max: cfg.V.max, step: cfg.V.step, value: cfg.V.value, unit: 'V', into: into });
    C.cells = K.control({ id: 'cells', label: 'Cells in series', min: 1, max: cfg.cells.max, step: 1, value: cfg.cells.value, fmt: function (v) { return Math.round(v) + (Math.round(v) === 1 ? ' cell' : ' cells'); }, into: into });
    ['R1', 'R2', 'R3'].forEach(function (id) { C[id] = K.control({ id: id, label: 'Resistor ' + id, min: cfg[id].min, max: cfg[id].max, step: cfg[id].step, value: cfg[id].value, unit: 'Ω', into: into }); });
    C.n = K.choice({ id: 'n', label: 'Resistors in series', options: [{ value: 2, label: 'Two' }, { value: 3, label: 'Three' }], value: 2, into: into });
    C.branches = K.choice({ id: 'branches', label: 'Branches in parallel', options: [{ value: 1, label: 'One' }, { value: 2, label: 'Two' }, { value: 3, label: 'Three' }], value: 2, into: into });
    C.reduce = K.choice({ id: 'reduce', label: 'Reduce the network', options: [{ value: 0, label: 'As built' }, { value: 1, label: 'Pair combined' }, { value: 2, label: 'One resistor' }], value: 0, into: into });
    var names = { supply: 'Supply', R1: 'R1', R2: 'R2', R3: 'R3', S: 'Switch', J: 'Joint' };
    C.across = K.choice({ id: 'across', label: 'Voltmeter across', options: cfg.across.map(function (k) { return { value: k, label: names[k] || k }; }), value: cfg.across[0], into: into });
    C.sw = K.toggle({ id: 'sw', label: 'Switch closed', value: true, into: into });
    C.reveal = K.toggle({ id: 'reveal', label: 'Show the fault', value: false, into: into });
    C.E = K.control({ id: 'E', label: 'EMF E', min: cfg.E.min, max: cfg.E.max, step: cfg.E.step, value: cfg.E.value, unit: 'V', into: into });
    C.r = K.control({ id: 'r', label: 'Internal resistance r', min: cfg.r.min, max: cfg.r.max, step: cfg.r.step, value: cfg.r.value, unit: 'Ω', into: into });
    C.RL = K.control({ id: 'RL', label: 'Load resistance ' + cfg.load, min: cfg.RL.min, max: cfg.RL.max, step: cfg.RL.step, value: cfg.RL.value, unit: 'Ω', into: into });
    [['RT', 'Total resistance RT', 'Ω'], ['Rpair', 'R2 ∥ R3', 'Ω'], ['I', 'Supply current I', 'A'], ['Vout', 'Divider output', 'V'],
      ['lost', 'Lost volts Ir', 'V'], ['P', 'Power to the load', 'W'], ['Pr', 'Power heating the cell', 'W']].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: function (v) { return x[2] === 'Ω' ? (v >= OPEN / 10 ? 'open circuit' : num(v) + ' Ω') : si(v, x[2]); }, into: card.readouts });
    });
    K.model(function (p) { return solveNet(p, S()); });
    K.update(function (p, o) { last = { p: p, o: o }; arrange(p); draw(); });

    // Known answers, worked by hand.
    var base = { V: 12, cells: 1, R1: 4, R2: 8, R3: 8, n: 2, branches: 2, reduce: 0, across: 'supply', sw: true, reveal: false, E: 12, r: 1, RL: 5 };
    var at = function (x, s) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return solveNet(q, s || {}); };
    K.check('Series: 4 Ω + 8 Ω on 12 V make 12 Ω (more than the largest), 1 A flows, the divider puts 12 × 8 ÷ 12 = 8 V across R2, and six cells make 6 × ' + num(cfg.cellV) + ' V', function () {
      var o = at({}, { net: 'series' });
      return K.near(o.RT, 12, 1e-9) && o.RT > 8 && K.near(o.I, 1, 1e-9) && K.near(o.V1, 4, 1e-9) && K.near(o.V2, 8, 1e-9) && K.near(o.V1 + o.V2, 12, 1e-9) && K.near(at({ cells: 6 }, { net: 'series', cells: 6 }).Vs, 6 * cfg.cellV, 1e-12);
    });
    K.check('Parallel: 6 Ω and 3 Ω on 12 V take 2 A + 4 A = 6 A, product over sum gives 18 ÷ 9 = 2 Ω (less than the smallest), and a third branch lowers it', function () {
      var o = at({ R1: 6, R2: 3 }, { net: 'parallel' }), o3 = at({ R1: 6, R2: 3, R3: 6, branches: 3 }, { net: 'parallel' });
      return K.near(o.I1, 2, 1e-9) && K.near(o.I2, 4, 1e-9) && K.near(o.I, 6, 1e-9) && K.near(o.RT, 2, 1e-9) && o.RT < 3 && K.near(o3.RT, 1.5, 1e-9) && K.near(o3.I, 8, 1e-9);
    });
    K.check('Series-parallel: 4 Ω + (8 Ω ∥ 8 Ω) = 8 Ω takes 1.5 A from 12 V; 0.75 A in each branch adds back to 1.5 A (KCL), and 6 V + 6 V make the 12 V (KVL)', function () {
      var o = at({}, { net: 'mixed' });
      return K.near(o.RT, 8, 1e-9) && K.near(o.Rpair, 4, 1e-9) && K.near(o.I, 1.5, 1e-9) && K.near(o.I2, 0.75, 1e-9) && K.near(o.I2 + o.I3, o.I1, 1e-9) && K.near(o.V1 + o.V2, 12, 1e-9);
    });
    K.check('A 12 V cell with r = 1 Ω into 5 Ω: 2 A, terminal p.d. 12 − 2 × 1 = 10 V; open, it reads the full 12 V; at R = r the load gets E² ÷ 4r = 36 W and the cell heats as much', function () {
      var o = at({}, { net: 'cell', meter: 'V' }), op = at({ sw: false }, { net: 'cell', switch: 'open', meter: 'V' }), m = at({ RL: 1 }, { net: 'cell' });
      var below = at({ RL: 0.9 }, { net: 'cell' }).P, above = at({ RL: 1.1 }, { net: 'cell' }).P;
      return K.near(o.I, 2, 1e-9) && K.near(o.Vt, 10, 1e-9) && K.near(o.Vm, 10, 1e-9) && K.near(op.Vt, 12, 1e-9) && K.near(m.P, 36, 1e-9) && K.near(m.Pr, m.P, 1e-9) && m.P > below && m.P > above;
    });
    K.check('Faults on 4 Ω + 8 Ω at 12 V: R2 open stops the current and puts all 12 V across the gap; R2 shorted reads 0 V and lets 3 A through; a ' + num(cfg.Rj) + ' Ω joint drops 12 × ' + num(cfg.Rj) + ' ÷ (12 + ' + num(cfg.Rj) + ') V; an ammeter never reads past its 10 A fuse', function () {
      var op = at({ across: 'R2' }, { net: 'series', meter: 'V', fault: 'open', at: 'R2' }), op1 = at({ across: 'R1' }, { net: 'series', meter: 'V', fault: 'open', at: 'R2' });
      var sh = at({ across: 'R2' }, { net: 'series', meter: 'V', fault: 'short', at: 'R2' });
      var j = at({ across: 'J' }, { net: 'series', joint: true, meter: 'V', fault: 'hrj' });
      var big = at({ V: 24, R1: 1, R2: 1 }, { net: 'series', meter: 'A' }), ok = at({ V: 12, R1: 1, R2: 1 }, { net: 'series', meter: 'A' });
      return op.I === 0 && K.near(op.Vm, 12, 1e-9) && op1.Vm === 0 && K.near(sh.I, 3, 1e-9) && Math.abs(sh.Vm) < 1e-9 && K.near(j.Vm, 12 * cfg.Rj / (12 + cfg.Rj), 1e-9) && K.near(j.I, 12 / (12 + cfg.Rj), 1e-9) &&
        big.blown === 1 && big.I === 0 && ok.blown === 0 && K.near(ok.I, 6, 1e-9);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.V) return;
    ['V', 'R1', 'R2', 'R3', 'E', 'r', 'RL'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    if (typeof state.cells === 'number') C.cells.set(state.cells, true);
    if (state.n != null) { if (netOf(state) === 'parallel') C.branches.set(state.n, true); else C.n.set(state.n, true); }
    C.reduce.set(state.reduce || 0, true);
    if (state.across != null) C.across.set(state.across, true);
    else C.across.set('supply', true);
    C.sw.set(state.switch !== 'open', true);
    C.reveal.set(false, true);
    crop = null; scaleStep = -1;
  }

  return { mount: mount, show: show };
})();
