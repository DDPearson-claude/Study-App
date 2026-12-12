/* ===== The reducer: Module 6's core canvas (Circuit analysis and theorems), lessons i1 to i6 =====
   One DC network drawn the way Module 2 draws one (IEC symbols, meters with displays, wires coloured by level, the VIR
   triangle), solved exactly by nodal analysis every time anything moves. Three views:
   'rails'   two to four branches side by side between a top rail and a bottom rail: sources (an EMF on the bottom
             rail with its own resistance above it, so the top of each resistor is the top rail), loads, ideal current
             sources, a link. The shared network of i1 to i4 (a 28 V charger behind 0.5 Ω, a 5 Ω load, a 24 V battery
             behind 1 Ω: top rail 25 V, load 5 A, charger 6 A, battery charging at 1 A) is the default. It shows
             branch-current arrows, round mesh arrows, shaded loops, rings round nodes with each current written as
             G × (difference), a kill choice that shrinks a voltage source to a wire and opens a current source, a
             Thevenin reduction (load off, sources killed, the equivalent beside or in place of the network, Norton),
             and panels under the drawing: a watts ledger, superposition shares, a load-power plot, the VIR triangle.
   'bridge'  five resistors in a diamond with a supply across it (i6), or a bridge with a voltage source in its middle
             arm and a supernode ring (i3); it swaps the top delta for a star and reduces step by step.
   'kinds'   an ideal voltage source and an ideal current source side by side, to kill: a wire and a gap (i4).

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is made, so
   the ranges are set once per lesson here. Each is {min, max, step, value, label?}:
     E1      a slider for an EMF (default 24 to 30 V in 0.5 V steps, opening on 28 V; label 'Charger EMF')
     E2      a second EMF slider (default 16 to 32 V in 1 V steps, opening on 24 V; label 'Supply B EMF')
     RL      the load slider (default 1 to 12 Ω in 0.5 Ω steps, opening on 5 Ω; label 'Load RL')
     BR      the bridge's bottom-right resistor (default 1 to 40 Ω in 1 Ω steps, opening on 2 Ω; label 'Bottom-right resistor')
   and:
     branches  the rails network for every step that does not give its own (default the charger network:
               [{kind: 'src', E: 'E1', r: 0.5, name: 'charger', box: true}, {kind: 'R', R: 5, name: 'load'},
                {kind: 'src', E: 24, r: 1, name: 'battery', box: true}])
     names     the two sources' names for the kill choice's buttons, and the share labels (default ['charger',
               'battery']): 'Both on', 'Charger only', 'Battery only', 'Both killed'. Set once per lesson (a kit
               choice's labels are fixed when made), so a lesson that kills the bridge's sources names them here.
     top       the top rail's node name (default 'A')

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'rails' (default) | 'bridge' | 'kinds'
     E1, E2, RL, BR   set those sliders on entering the step (left out: kept as they were)
     on         'both' (default) | 'only1' | 'only2' | 'none': which sources are live, set on entering the step (the 'on'
                control changes it, and the change is drawn: a killed voltage source's plates close up into a plain
                wire, a killed current source shrinks away and leaves a gap; any resistance of its own stays).
                Source 1 is the first source from the left, source 2 the second (bridge: the supply, then the middle
                source). Every number on the canvas is the network with only the live sources.
     controls   what Dan may use (two sliders at most): any of 'E1', 'E2', 'RL', 'BR', 'on', 'which', 'stage'.
                Default none. The card's opening step needs one in view (the self-test wants a control on the
                opening screen). offers: the kill choice's buttons on this step (default ['both', 'only1', 'only2'];
                'kinds' view ['both', 'none']). stages: the bridge stage buttons shown (default all six).
                A slider whose quantity is asked hides until answered.
     ---- rails view ----
     branches   left to right, 2 to 4 of (each may also take cur: its current's name for amps 'named', 'I_3'):
                {kind: 'src', E, r, name, box} (an EMF of E volts, + upward, behind r ohms; E
                a number or 'E1' / 'E2' to follow that slider; box: true draws a dashed box round it) |
                {kind: 'R', R, name} (R a number or 'RL') | {kind: 'I', I, name} (an ideal current source pushing I amps
                up, drawn as a circle with an arrow) | {kind: 'link', name} (a plain link). name: the heading above the
                branch ('charger', 'load'; '' for none). For Thevenin, the load is the right-hand branch.
     amps       true: an arrow on each branch, as long as its current and pointing the way it really flows, labelled
                in amps (a current that turns round turns its arrow round; no current, no arrow) | 'named': each label
                is the branch's current name over its value, "I_2 =" then "−1.00 A", signed against that branch's
                own reference (a source's current out of its + terminal, upward; a load's downward), so a minus shows
                when the arrow has turned round (names from each branch's cur, else I_1, I_2 ... from the left) |
                'arrows': no labels | a list of branch numbers (1 from the left) labelled, the others bare | false
     mesh       true: a round clockwise arrow in each window, I_A, I_B (I_C) with its value under it (negative: it really
                flows anticlockwise), and a shared branch labelled under the bottom rail with the difference the way it
                really flows, "I_A − I_B = 5.00 A" (down) or "I_B − I_A = 4.00 A" (up), and an arrow on it that way
     loop       1 | 2 | 3 (that window) | 'outer' (round the outside) | 'super' (round the outside, labelled
                "supermesh"; the branch inside is left out): that loop shaded
     drops      true: the drop across each resistor labelled under its value (with loop, only those in the loop)
     ring       'nodes': both rails ringed (the two nodes where branches meet) | 'top': the top rail ringed (node A),
                and above each branch the current crossing the ring written as G × (difference), "2 × (28 − V_A)",
                with the branch names moved up
     nodes      true: the top rail and the bottom rail coloured (one colour each), a tag on the top rail's right end
                giving its node voltage ("A 25.00 V"), and the earth symbol and "0 V" on the bottom rail
     earth      true: the earth symbol and "0 V" alone (on with nodes or ring 'top')
     quick      true: under the drawing, the quick way written straight down with this step's numbers:
                "(2 + 1 + 0.2) × V_A = 80" (the conductances at the node; the right side adds G × E of the live sources)
     tally      true: "2 nodes · 2 meshes · 3 branches" under the drawing
     terminals  true: terminals A and B on the rails just before the right-hand branch (the load)
     load       false: the right-hand branch taken off, the terminals left open (needs terminals)
     link       true: a link across the terminals in place of the load, its current labelled (the Norton current)
     meterA     true: an ammeter in the right-hand branch, its display under the bottom rail (10 A fuse: past it the
                display reads "Fuse blown" in red and the branch is open)
     meterV     true: a voltmeter across the terminals on the right, its display under it (with every source killed
                and the load off it is an ohmmeter, Ω, and reads the resistance looking in)
     equiv      'thevenin' | 'norton': the network drawn as its equivalent at the terminals (a dashed box "Thevenin"
                holding Vth behind Rth; or IN with Rth across it), then the load | 'swap': the 'which' control picks
                the network or its equivalent (norton: true for Norton) | 'beside': the network on the left and its
                Thevenin equivalent on the right, each with the load and an ammeter, "=" between
     sums       true: currents, drops and watts print to two decimals and the last of each sum is the total less the
                others shown, so the arrows at the top rail, the drops round a shaded loop, the ledger's columns, the
                shares and the mesh difference add up to the hundredth as drawn (default: two decimals, as worked)
     panel      under the drawing (the power plot beside it when the drawing has two branches and no voltmeter):
                'ledger' (watts delivered and watts used, a bar per part, a column each, the totals under them; a
                source taking power in sits in the used column) | 'bar' (the load's current as two
                stacked shares, source 1's and source 2's, worked one source at a time, and their total) | 'shares'
                (the load current against E1, the two shares as bands, a dot at this setting) | 'power' (the load's
                power against RL on a log scale with ticks, a dot at this load, "RL = Rth" at the peak). A panel, the drawing and one slider fill
                the card: on such a step show at most one readout row.
     triangle   'VIR' (or any three letters, 'PIV') with cover: the letter he wants: the triangle under the drawing,
                the covered letter under a card and the rule left read out beside it (the bridge view takes it too)
     ---- bridge view ----
     E          the supply in V (default 18); TL, TR, M, BL: the resistors top-left, top-right, middle, bottom-left in Ω
                (default 5, 10, 10, 10); BR is the 'BR' slider. mid: 'R' (default) | 'src' (the middle arm is a source
                of Em volts, default 2, + at the right corner, no resistor of its own)
     names      {top, left, right, bottom} (default {top: 'A', left: 'C', right: 'D', bottom: 'B'}; a bottom of '0 V'
                draws the earth symbol)
     stage      'bridge' (default) | 'delta' (the top triangle shaded) | 'star' (the star in its place: three arms to a
                centre point, each the product of the two delta resistors at its corner over the sum of all three) |
                'sides' (each side one resistor) | 'parallel' (the sides as one) | 'one' (one resistor A to B). Set on
                entering; the 'stage' control steps it. The supply ammeter reads the same at every stage.
     meters     true (default): an ammeter in the supply lead, and one in the middle arm (bridge and delta stages)
     nodes      true: each corner's voltage in a tag (and the centre point's in star stages)
     ring       'super': a dashed ring round the left and right corners and the middle source, each arm's current
                written where it crosses as G × (difference)
     amps       true: an arrow on each arm the way its current flows (no figures on the four outer arms, where the
                resistor labels sit; a middle source's current is labelled over it, "2.00 A")
     ---- every view ----
     readouts   the card's readouts: any of 'P' (the load's power), 'Pshare1' and 'Pshare2' (the load's power from each
                share alone), 'Pload' (the load's power from the total current), 'GL' (the load's conductance),
                'Req' (the resistance the bridge's supply sees). Default none. Every other number has its home on the
                canvas, so it shows in one place only.
     ask        what the open question asks; its place shows "?" and nothing else gives it away:
                rails: 'I1' to 'I4' (that branch's arrow: its label; every arrow takes one length) | 'IA' 'IB' 'IC'
                (a mesh current) | 'Ishared' (the shared branch's label) | 'VA' (the top rail's tag) | 'V1' to 'V4'
                (that branch resistor's drop) | 'Vth' (the voltmeter) | 'Rth' (the ohmmeter, or the equivalent's Rth)
                | 'IN' (the link's label, or the Norton source) | 'I' (the load's ammeter) | 'tally' | 'quick' |
                'ledger' (the used column's figures and total; the ? box on the used total) | 'ledger:<row name>'
                (that row of the used column, 'ledger:battery': the ? box on that row, every other figure a plain ?) | 'share1' 'share2' (a share in the bar or band) |
                'P' (the power plot waits) | 'E1' 'E2' 'RL' (that slider hides);
                bridge: 'Rtop' 'Rleft' 'Rright' (a star arm; or 'R' + its corner's name, 'RA') | 'Rlside' 'Rrside'
                (a side) | 'Rpar' | 'Req' | 'Is' (the supply ammeter) | 'Im' (the middle ammeter) | 'V' + a corner's
                name ('VC'), or 'Vcentre'.
                While asking: the quick line waits for 'VA'; any open question turns the ledger's figures and bars to ?;
                a current, share, node voltage or ledger question keeps the drops off and gives every arrow one
                length; a mesh current asked leaves the shared label as "I_A − I_B" with no value; a share asked
                leaves the load's arrow unlabelled.
   Every number is worked by a rule the lessons teach (Ohm's law, Kirchhoff's laws, nodal and mesh analysis,
   superposition, Thevenin and Norton, star-delta). The figure is cropped to what it draws on each step.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var FUSE = 10;       // an ammeter's fuse in A (an example rating, as Modules 1 and 2)
  var VRANGE = 600;    // the voltmeter's top range in V (past it a meter shows OL)
  var T = 70, B = 270; // the rails
  var ARR = 50;        // a full-length current arrow
  var Y_R = 118, Y_ARR = 180, Y_CELL = 230;   // a branch: resistor centre, arrow centre, cell centre
  var SUB = /([A-Za-z])_([A-Za-z0-9]+)/;
  var BOXW = 124;      // a source's dashed box: from 34 left of its wire to 90 right (room for its labels)

  var cfg, card, svg, last = null, crop = null, scaleStep = -1, Iscale = 1, anim = null;
  var C = {}, RO = {};
  var MORPH = [1, 1], lastOn = null;   // how far each source is drawn on (1) or killed (0)

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function niceUp(x) { if (!(x > 0)) return 1; var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * e; }
  function niceAxis(x) { if (!(x > 0)) return 1; var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e, steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]; for (var i = 0; i < steps.length; i++) if (m <= steps[i] + 1e-9) return steps[i] * e; return 10 * e; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function f2(v, unit) { if (!isFinite(v)) return '—'; var a = Math.abs(r2(v)).toFixed(2); return (v < 0 && +a !== 0 ? '−' : '') + a + ' ' + unit; }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function ohm(v) { return !isFinite(v) || v > 1e9 ? 'open' : num(v) + ' Ω'; }
  function par(a, b) { if (a === 0 || b === 0) return 0; if (!isFinite(a)) return b; if (!isFinite(b)) return a; return a * b / (a + b); }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }

  // ---- the state ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'bridge' || s.view === 'kinds' ? s.view : 'rails'; }
  function onFlags(p) { var o = String(p.on || 'both'); return [o === 'both' || o === 'only1', o === 'both' || o === 'only2']; }
  function DEFBR() { return [{ kind: 'src', E: 'E1', r: 0.5, name: 'charger', box: true }, { kind: 'R', R: 5, name: 'load' }, { kind: 'src', E: 24, r: 1, name: 'battery', box: true }]; }

  // ---- solving: modified nodal analysis on any small network ----
  // els: {kind: 'R', a, b, R} | {kind: 'V', a, b, E} (+ at a; its current j leaves the + terminal) | {kind: 'I', a, b, I}
  // (pushes I into node a). Node 0 is 0 V. Returns {v: node voltages, cur(el): the element's current a→b (R),
  // out of + (V), or I}.
  function gauss(A, b) {
    var n = b.length;
    for (var c = 0; c < n; c++) {
      var pv = c;
      for (var r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[pv][c])) pv = r;
      if (Math.abs(A[pv][c]) < 1e-14) return null;
      var t = A[c]; A[c] = A[pv]; A[pv] = t; var tb = b[c]; b[c] = b[pv]; b[pv] = tb;
      for (var r2_ = c + 1; r2_ < n; r2_++) {
        var f = A[r2_][c] / A[c][c];
        if (!f) continue;
        for (var k = c; k < n; k++) A[r2_][k] -= f * A[c][k];
        b[r2_] -= f * b[c];
      }
    }
    var x = new Array(n);
    for (var i = n - 1; i >= 0; i--) { var sum = b[i]; for (var j = i + 1; j < n; j++) sum -= A[i][j] * x[j]; x[i] = sum / A[i][i]; }
    return x;
  }
  function mna(nn, els) {
    var vs = els.filter(function (e) { return e.kind === 'V'; }), m = nn - 1, N = m + vs.length, A = [], b = [], i;
    for (i = 0; i < N; i++) { A.push(new Array(N).fill(0)); b.push(0); }
    var ix = function (n) { return n > 0 ? n - 1 : -1; };
    els.forEach(function (e) {
      var a = ix(e.a), c = ix(e.b);
      if (e.kind === 'R') {
        var G = 1 / e.R;
        if (a >= 0) A[a][a] += G;
        if (c >= 0) A[c][c] += G;
        if (a >= 0 && c >= 0) { A[a][c] -= G; A[c][a] -= G; }
      } else if (e.kind === 'I') {
        if (a >= 0) b[a] += e.I;
        if (c >= 0) b[c] -= e.I;
      }
    });
    vs.forEach(function (e, k) {
      var row = m + k, a = ix(e.a), c = ix(e.b);
      if (a >= 0) { A[a][row] -= 1; A[row][a] += 1; }
      if (c >= 0) { A[c][row] += 1; A[row][c] -= 1; }
      b[row] = e.E;
    });
    var x = N ? gauss(A, b) : [];
    var v = [0];
    for (i = 1; i < nn; i++) v.push(x ? x[i - 1] : 0);
    return {
      v: v, ok: !!x,
      cur: function (e) {
        if (!x) return 0;
        if (e.kind === 'R') return (v[e.a] - v[e.b]) / e.R;
        if (e.kind === 'I') return e.I;
        return x[m + vs.indexOf(e)];
      },
    };
  }

  // ---- the rails network ----
  // Resolves a step's branches against the sliders: [{kind, E, r, R, I, name, box, on (live), k (source number)}].
  function branchesOf(s) { var b = Array.isArray(s.branches) && s.branches.length >= 2 ? s.branches : cfg.branches; return b.slice(0, 4); }
  function resolve(list, p, on) {
    var src = 0;
    return list.map(function (b) {
      var o = { kind: b.kind === 'R' || b.kind === 'I' || b.kind === 'link' ? b.kind : 'src', name: b.name == null ? '' : String(b.name), box: !!b.box, load: !!b.load, cur: b.cur ? String(b.cur) : '' };
      if (o.kind === 'src') { o.E = typeof b.E === 'string' ? +p[b.E] : +b.E; o.Ekey = typeof b.E === 'string' ? b.E : null; o.r = +b.r || 0; }
      if (o.kind === 'R') { o.R = typeof b.R === 'string' ? +p[b.R] : +b.R; o.Rkey = typeof b.R === 'string' ? b.R : null; }
      if (o.kind === 'I') o.I = +b.I;
      if (o.kind === 'src' || o.kind === 'I') { o.k = src; o.on = src < 2 ? !!on[src] : true; src++; }
      else o.on = true;
      return o;
    });
  }
  // Builds the circuit; opts: {without: index taken off, killAll, inject (amps into the top rail)}.
  function railsCircuit(list, opts) {
    opts = opts || {};
    var nn = 2, els = [];
    list.forEach(function (b, k) {
      if (k === opts.without || b.off) return;
      var live = b.on && !opts.killAll;
      if (b.kind === 'src') {
        var n = nn++;
        els.push({ kind: 'V', a: n, b: 0, E: live ? b.E : 0, br: k, role: 'emf' });
        if (b.r > 0) els.push({ kind: 'R', a: n, b: 1, R: b.r, br: k, role: 'r' });
        else els.push({ kind: 'V', a: n, b: 1, E: 0, br: k, role: 'tie' });
      } else if (b.kind === 'R') els.push({ kind: 'R', a: 1, b: 0, R: b.R, br: k });
      else if (b.kind === 'I') { if (live) els.push({ kind: 'I', a: 1, b: 0, I: b.I, br: k }); }
      else if (b.kind === 'link') els.push({ kind: 'V', a: 1, b: 0, E: 0, br: k, role: 'link' });
    });
    if (opts.inject) els.push({ kind: 'I', a: 1, b: 0, I: opts.inject, br: -1 });
    return { nn: nn, els: els };
  }
  // The upward current in each branch (a link or source: out of its top), and the node voltages.
  function railsSolve(list, opts) {
    var c = railsCircuit(list, opts), r = mna(c.nn, c.els), up = list.map(function () { return 0; }), inner = list.map(function () { return null; });
    c.els.forEach(function (e) {
      if (e.br < 0) return;
      var b = list[e.br];
      if (b.kind === 'src' && e.role === 'emf') { up[e.br] = r.cur(e); inner[e.br] = r.v[e.a]; }
      else if (b.kind === 'R') up[e.br] = -r.cur(e);
      else if (b.kind === 'I') up[e.br] = e.I;
      else if (e.role === 'link') up[e.br] = r.cur(e);
    });
    up = up.map(function (x) { return Math.abs(x) < 1e-12 ? 0 : x; });
    return { up: up, VA: Math.abs(r.v[1]) < 1e-12 ? 0 : r.v[1], inner: inner, ok: r.ok };
  }
  // The load: a branch with load: true, else the last resistor (or link) from the left.
  function loadIndex(list) {
    for (var k = 0; k < list.length; k++) if (list[k].load) return k;
    for (var j = list.length - 1; j >= 0; j--) if (list[j].kind === 'R' || list[j].kind === 'link') return j;
    return list.length - 1;
  }
  // Thevenin at the terminals across the right-hand branch: Vth open-circuit, Rth with every source killed.
  function thevenin(list) {
    var L = loadIndex(list), oc = railsSolve(list, { without: L }), rt = railsSolve(list, { without: L, killAll: true, inject: 1 });
    var Vth = oc.VA, Rth = rt.ok ? rt.VA : Infinity;
    return { Vth: Vth, Rth: Rth, IN: Rth > 0 && isFinite(Rth) ? Vth / Rth : 0 };
  }
  // The equivalent's branches, with the right-hand branch kept as the load.
  function equivList(list, norton) {
    var th = thevenin(list), L = list[loadIndex(list)], out;
    if (norton) out = [{ kind: 'I', I: th.IN, name: 'Norton', on: true, k: 0, equiv: true }, { kind: 'R', R: th.Rth, name: 'Rth', on: true, equiv: true }];
    else out = [{ kind: 'src', E: th.Vth, r: th.Rth, name: 'Thevenin', box: true, on: true, k: 0, equiv: true }];
    return out.concat([deep(L, {})]);
  }

  // Everything the model reports for a rails step.
  function railsNumbers(p, s, list) {
    var on = onFlags(p), L = loadIndex(list), sol, blown = 0;
    if (s.terminals && s.load === false) list[L].off = true;
    if (s.terminals && s.link) list[L] = deep(list[L], { kind: 'link' });
    sol = railsSolve(list);
    if (s.meterA && !list[L].off && list[L].kind !== 'link' && Math.abs(sol.up[L]) > FUSE + 1e-9) { list[L].off = true; blown = 1; sol = railsSolve(list); }
    var srcIdx = []; list.forEach(function (b, k) { if (b.kind === 'src' || b.kind === 'I') srcIdx.push(k); });
    var loadI = -sol.up[L];   // down through the load
    var o = { VA: sol.VA, IL: list[L].off ? 0 : loadI, blown: blown };
    sol.up.forEach(function (u, k) { o['I' + (k + 1)] = u; });
    var acc = 0, names = ['IA', 'IB', 'IC'];
    for (var k = 0; k < list.length - 1; k++) { acc += sol.up[k]; o[names[k]] = Math.abs(acc) < 1e-12 ? 0 : acc; }
    var shares = srcIdx.slice(0, 2).map(function (si, n) {
      var only = list.map(function (b) { return deep(b, { on: b.kind === 'src' || b.kind === 'I' ? b.k === n : true }); });
      return railsSolve(only);
    });
    o.share1 = shares[0] ? -shares[0].up[L] : 0;
    o.share2 = shares[1] ? -shares[1].up[L] : 0;
    var RLv = list[L].kind === 'R' ? list[L].R : 0;
    var want = s.readouts || [];
    var ledger = s.panel === 'ledger';   // the ledger prints the load's watts itself
    o.P = want.indexOf('P') >= 0 && !ledger ? loadI * loadI * RLv : 0;
    o.Pshare1 = want.indexOf('Pshare1') >= 0 ? o.share1 * o.share1 * RLv : 0;
    o.Pshare2 = want.indexOf('Pshare2') >= 0 ? o.share2 * o.share2 * RLv : 0;
    o.Pload = want.indexOf('Pload') >= 0 && !ledger ? loadI * loadI * RLv : 0;
    o.GL = want.indexOf('GL') >= 0 && RLv > 0 ? 1 / RLv : 0;
    o.Req = 0;
    o._sol = sol; o._shares = shares; o._list = list;
    return o;
  }

  // ---- the bridge ----
  function bridgeVals(p, s) {
    return { E: s.E != null ? +s.E : 18, TL: s.TL != null ? +s.TL : 5, TR: s.TR != null ? +s.TR : 10, M: s.M != null ? +s.M : 10, BL: s.BL != null ? +s.BL : 10, BR: +p.BR, mid: s.mid === 'src' ? 'src' : 'R', Em: s.Em != null ? +s.Em : 2 };
  }
  // Nodes: 0 bottom, 1 top, 2 left, 3 right.
  function bridgeSolve(b, on) {
    var els = [{ kind: 'V', a: 1, b: 0, E: on[0] ? b.E : 0, id: 'S' }, { kind: 'R', a: 1, b: 2, R: b.TL, id: 'TL' }, { kind: 'R', a: 1, b: 3, R: b.TR, id: 'TR' },
      { kind: 'R', a: 2, b: 0, R: b.BL, id: 'BL' }, { kind: 'R', a: 3, b: 0, R: b.BR, id: 'BR' }];
    els.push(b.mid === 'src' ? { kind: 'V', a: 3, b: 2, E: on[1] ? b.Em : 0, id: 'M' } : { kind: 'R', a: 2, b: 3, R: b.M, id: 'M' });
    var r = mna(4, els), I = {};
    els.forEach(function (e) { I[e.id] = r.cur(e); });
    // Currents the way the arms run: TL top→left, TR top→right, BL left→bottom, BR right→bottom, M left→right.
    // (A source's current leaves its + terminal, at the right corner: left to right through it, as a resistor's.)
    return { v: r.v, Is: I.S, TL: I.TL, TR: I.TR, BL: I.BL, BR: I.BR, M: I.M };
  }
  function starOf(b) { var sum = b.TL + b.TR + b.M; return { RA: b.TL * b.TR / sum, RC: b.TL * b.M / sum, RD: b.TR * b.M / sum }; }
  function bridgeNumbers(p, s) {
    var b = bridgeVals(p, s), on = onFlags(p), sol = bridgeSolve(b, on), st = b.mid === 'R' ? starOf(b) : null;
    var o = { Is: sol.Is, Im: sol.M, Vtop: sol.v[1], Vleft: sol.v[2], Vright: sol.v[3], Req: 0 };
    if (st) {
      o.RA = st.RA; o.RC = st.RC; o.RD = st.RD;
      o.Rl = st.RC + b.BL; o.Rr = st.RD + b.BR; o.Rpar = par(o.Rl, o.Rr); o.Rtot = st.RA + o.Rpar;
      o.Vcentre = sol.v[1] - sol.Is * st.RA;
      if ((s.readouts || []).indexOf('Req') >= 0 && p.stage !== 'one') o.Req = o.Rtot;   // 'one' draws it
    }
    o._sol = sol; o._b = b;
    return o;
  }

  function solveAll(p, s) {
    var v = viewOf(s), o;
    if (v === 'bridge') o = bridgeNumbers(p, s);
    else if (v === 'kinds') o = { Req: 0 };
    else o = railsNumbers(p, s, resolve(branchesOf(s), p, onFlags(p)));
    ['P', 'Pshare1', 'Pshare2', 'Pload', 'GL', 'Req'].forEach(function (k) { if (!isFinite(o[k])) o[k] = 0; if (o[k] == null) o[k] = 0; });
    return o;
  }
  // The model's plain numbers (the kit takes numbers only).
  function modelOut(p) {
    var o = solveAll(p, S()), out = {};
    Object.keys(o).forEach(function (k) { if (k.charAt(0) !== '_' && typeof o[k] === 'number') out[k] = isFinite(o[k]) ? (Math.abs(o[k]) < 1e-12 ? 0 : o[k]) : 0; });
    ['P', 'Pshare1', 'Pshare2', 'Pload', 'GL', 'Req'].forEach(function (k) { if (out[k] == null) out[k] = 0; });
    return out;
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function pts(list) { return list.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  // Text with subscripts: "I_A − I_B" draws the A and B lowered (the same size, so they stay readable).
  function txt(parent, x, y, cls, anchor, s) {
    var t = add(parent, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' });
    var rest = String(s), m, down = false;
    while ((m = SUB.exec(rest))) {
      var pre = rest.slice(0, m.index) + m[1];
      var a = K.svg('tspan', down ? { dy: -4 } : {}); a.textContent = pre; t.appendChild(a);
      var b = K.svg('tspan', { dy: 4 }); b.textContent = m[2]; t.appendChild(b);
      down = true; rest = rest.slice(m.index + m[0].length);
    }
    if (rest || !t.childNodes.length) { var c = K.svg('tspan', down ? { dy: -4 } : {}); c.textContent = rest; t.appendChild(c); }
    return t;
  }
  function pill(g, x, y, s, cls, anchor, tagCls) {   // text on a backing (a tag)
    var w = String(s).replace(/_/g, '').length * 8.6 + 14, h = 26, x0 = anchor === 'start' ? x - 7 : anchor === 'end' ? x - w + 7 : x - w / 2;
    add(g, 'rect', { class: tagCls || 'pill', x: r1(x0), y: r1(y - 18), width: r1(w), height: h, rx: 6 });
    return txt(g, x, y, cls || 't', anchor, s);
  }
  function askTag(g, x, y, w, s, h) {
    h = h || 30;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    txt(g, x, y + 8, 'q', 'middle', s);
  }
  function display(g, x, y, w, s, warn) {
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: r1(y - 18), width: w, height: 36, rx: 6 });
    add(g, 'text', { class: warn ? 'rdw' : 'rd', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, s);
  }
  function meterAt(g, x, y, letter) {
    add(g, 'circle', { class: 'meter', cx: r1(x), cy: r1(y), r: 16 });
    add(g, 'text', { class: 'let', x: r1(x), y: r1(y + 7), 'text-anchor': 'middle' }, letter);
  }
  // A current arrow centred on (x, y), pointing along (dx, dy), len long (Module 2's).
  function arrow(g, x, y, dx, dy, len) {
    var nx = -dy, ny = dx, hl = Math.min(12, len), tip = [x + dx * len / 2, y + dy * len / 2], tail = [x - dx * len / 2, y - dy * len / 2];
    var neck = [tip[0] - dx * hl, tip[1] - dy * hl], P = [];
    if (len > hl + 0.5) P.push([tail[0] + nx * 3, tail[1] + ny * 3], [neck[0] + nx * 3, neck[1] + ny * 3]);
    P.push([neck[0] + nx * 8, neck[1] + ny * 8], tip, [neck[0] - nx * 8, neck[1] - ny * 8]);
    if (len > hl + 0.5) P.push([neck[0] - nx * 3, neck[1] - ny * 3], [tail[0] - nx * 3, tail[1] - ny * 3]);
    add(g, 'polygon', { class: 'arr', points: pts(P) });
  }
  function arrLen(I, asked) { if (asked) return 26; var a = Math.abs(I); return a < 1e-9 ? 0 : Math.max(10, Math.min(ARR, ARR * a / Iscale)); }
  // A cell, upright, centred on (x, y): the long thin + plate above, the short thick − plate below. m (0 to 1) is how
  // far it is drawn on: killed, its plates close up and shrink into the wire.
  function cellAt(g, x, y, m) {
    var gap = 6 * m;
    if (m > 0.04) {
      add(g, 'line', { class: 'plate', x1: r1(x - 18 * m), y1: r1(y - gap), x2: r1(x + 18 * m), y2: r1(y - gap), 'stroke-width': 2.4 });
      add(g, 'line', { class: 'plate', x1: r1(x - 9 * m), y1: r1(y + gap), x2: r1(x + 9 * m), y2: r1(y + gap), 'stroke-width': 6 });
    }
    return gap;
  }
  // An ideal current source: a circle with an arrow inside, the way it pushes; m shrinks it away (killed: a gap).
  function csrcAt(g, x, y, m, dirUp) {
    var R = 16 * m;
    if (m <= 0.04) return 0;
    add(g, 'circle', { class: 'csrc', cx: r1(x), cy: r1(y), r: r1(R) });
    var s = dirUp ? -1 : 1, L = 9 * m;
    add(g, 'line', { class: 'carr', x1: r1(x), y1: r1(y - s * L), x2: r1(x), y2: r1(y + s * (L - 3 * m)) });
    add(g, 'path', { class: 'carrh', d: 'M' + r1(x) + ' ' + r1(y + s * (L + 2 * m)) + 'L' + r1(x - 5 * m) + ' ' + r1(y + s * (L - 6 * m)) + 'L' + r1(x + 5 * m) + ' ' + r1(y + s * (L - 6 * m)) + 'Z' });
    return R;
  }
  function earthAt(g, lab, x, y, label) {
    add(g, 'line', { class: 'earth', x1: x, y1: y, x2: x, y2: y + 12 });
    [[14, 12], [9, 18], [4, 24]].forEach(function (w) { add(g, 'line', { class: 'earth', x1: x - w[0], y1: y + w[1], x2: x + w[0], y2: y + w[1] }); });
    if (label) add(lab, 'text', { class: 'tb', x: x - 20, y: y + 24, 'text-anchor': 'end' }, label);
  }
  // A resistor drawn along any line: a rectangle turned to the line's angle, centred on (x, y).
  function resAt(g, x, y, ang, len, w) {
    len = len || 50; w = w || 20;
    add(g, 'rect', { class: 'res', x: r1(x - len / 2), y: r1(y - w / 2), width: len, height: w, transform: 'rotate(' + r1(ang * 180 / Math.PI) + ' ' + r1(x) + ' ' + r1(y) + ')' });
  }
  function gtext(G) { return num(G); }

  // ---- the rule's triangle (CLAUDE.md: Ohm's law is always the VIR triangle; Module 1's drawTriangle, copied) ----
  function drawTriangle(g, s, cx, ty) {
    var L3 = String(s.triangle).match(/[A-Za-z]/g) || [];
    if (L3.length !== 3) return 0;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = s.cover && L3.indexOf(s.cover) >= 0 ? s.cover : '';
    var w = 150, h = 128, mid = ty + h * 0.52, bot = ty + h;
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
    var rx = cx + w / 2 + 40;
    add(g, 'text', { class: 'ta', x: rx, y: ty + 40 }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: rx, y: ty + 74 }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: rx, y: ty + 102 }, cov === top ? 'side by side: multiply' : 'one over the other: divide');
    return h;
  }

  // ================= the rails view =================
  // Draws one network: list (resolved), sol ({up, VA, inner}), xs (branch centres), o (options). Returns {bottom, labels}.
  function drawRails(L, list, sol, xs, o) {
    var s = o.s, ask = o.ask, n = list.length, x1 = xs[0], xn = xs[n - 1], Li = loadIndex(list);
    var term = !!o.terminals && Li === n - 1, xt = xn - 44, loadOff = !!list[Li].off, two = !!s.sums;
    var railEnd = term && loadOff ? xt : xn;
    var col = function (node) { return o.colour ? (node === 1 ? ' wc1' : node === 0 ? ' wc2' : '') : ''; };
    var under = B + 24;   // the lowest thing drawn so far

    // Shaded loop under everything.
    if (o.loop != null && n >= 2) {
      var lp = o.loop, poly;
      if (lp === 'outer' || lp === 'super') poly = [[x1, T], [railEnd, T], [railEnd, B], [x1, B]];
      else { var w = Math.max(1, Math.min(n - 1, +lp)); poly = [[xs[w - 1], T], [xs[w], T], [xs[w], B], [xs[w - 1], B]]; }
      add(L.band, 'polygon', { class: 'band', points: pts(poly) });
    }
    // The rails.
    add(L.wires, 'line', { class: 'wire' + col(1), x1: x1, y1: T, x2: railEnd, y2: T });
    add(L.wires, 'line', { class: 'wire' + col(0), x1: x1, y1: B, x2: railEnd, y2: B });
    xs.forEach(function (x, k) {
      if (k > 0 && k < n - 1 && !(list[k].off)) { add(L.parts, 'circle', { class: 'node', cx: x, cy: T, r: 4 }); add(L.parts, 'circle', { class: 'node', cx: x, cy: B, r: 4 }); }
    });
    if (term) {
      [T, B].forEach(function (y) { add(L.parts, 'circle', { class: 'term', cx: xt, cy: y, r: 5 }); });
      add(L.labels, 'text', { class: 'tb', x: xt - 10, y: T - 9, 'text-anchor': 'end' }, 'A');
      add(L.labels, 'text', { class: 'tb', x: xt - 10, y: B + 22, 'text-anchor': 'end' }, 'B');
      under = Math.max(under, B + 26);
    }

    // Which drops show, and what each label reads (with sums, the last of a loop is what is left).
    // While a current, a share or the node voltage is asked, the drops stay off (V = IR would give it away).
    var hush = /^(I[1-4]|IA|IB|IC|Ishared|VA|share1|share2|IN|I|ledger(:.+)?)$/.test(ask);
    var drops = {}, inLoop = function (k) {
      if (!s.drops) return false;
      if (o.loop == null) return true;
      if (o.loop === 'outer' || o.loop === 'super') return k === 0 || k === n - 1;
      var w = +o.loop; return k === w - 1 || k === w;
    };
    list.forEach(function (b, k) {
      if (b.off || !inLoop(k) || hush) return;
      if (b.kind === 'src' && b.r > 0) drops[k] = Math.abs(sol.up[k]) * b.r;
      if (b.kind === 'R') drops[k] = Math.abs(sol.up[k]) * b.R;
    });
    if (two && o.loop != null) {
      // Round the loop clockwise: the EMFs pushing your way = the drops in your way, so the drawn drops add up.
      var ks = Object.keys(drops).map(Number).sort(function (a, b) { return a - b; });
      if (ks.length >= 2) {
        var lk = ks[ks.length - 1], leftK = ks[0], sgn = {}, emf = 0;
        // clockwise: up the left-hand branch of the loop, down the right-hand one
        ks.forEach(function (k) { var dirUp = k === leftK; var Ialong = dirUp ? sol.up[k] : -sol.up[k]; sgn[k] = Ialong >= 0 ? 1 : -1; });
        [leftK, lk].forEach(function (k) { var b = list[k]; if (b.kind === 'src' && b.on) emf += (k === leftK ? 1 : -1) * b.E * MORPH_ON(b); });
        var shown = 0;
        ks.slice(0, -1).forEach(function (k) { drops[k] = r2(drops[k]); shown += sgn[k] * drops[k]; });
        drops[lk] = Math.abs(r2(r2(emf) - shown));
      }
    }

    // Arrow labels: with sums, the currents at the top rail add up as drawn.
    var shownI = sol.up.map(function (u) { return two ? r2(u) : u; });
    if (two) { var rest = 0, lastK = -1; list.forEach(function (b, k) { if (!b.off) { if (lastK >= 0) rest += shownI[lastK]; lastK = k; } }); if (lastK >= 0) shownI[lastK] = r2(-rest); }
    var labelled = function (k) { return s.amps === true || s.amps === 'named' || (Array.isArray(s.amps) && s.amps.indexOf(k + 1) >= 0); };
    var asking = /^(I[1-4]|IA|IB|IC|Ishared|IN|I|share1|share2|ledger(:.+)?)$/.test(ask);
    var meshAsk = /^(IA|IB|IC)$/.test(ask), shareAsk = /^share[12]$/.test(ask);

    xs.forEach(function (x, k) {
      var b = list[k];
      if (b.off) return;
      var yTop = T, m = b.kind === 'src' || b.kind === 'I' ? MORPH_ON(b) : 1;
      // Its heading.
      if (b.name && o.heads) add(L.labels, 'text', { class: 'th', x: x + (b.box ? 28 : 0), y: o.headY, 'text-anchor': 'middle' }, b.name);
      if (b.box) add(L.back, 'rect', { class: 'box', x: x - 34, y: T + 16, width: BOXW, height: B - T - 32, rx: 6 });
      var R0 = Y_R - 22, R1 = Y_R + 22;
      if (b.kind === 'src') {
        add(L.wires, 'line', { class: 'wire' + col(1), x1: x, y1: T, x2: x, y2: b.r > 0 ? R0 : Y_CELL });
        if (b.r > 0) add(L.parts, 'rect', { class: 'res', x: x - 9, y: R0, width: 18, height: 44 });
        var gp = cellAt(L.parts, x, Y_CELL, m);
        add(L.wires, 'line', { class: 'wire', x1: x, y1: b.r > 0 ? R1 : Y_CELL - gp, x2: x, y2: Y_CELL - gp });
        add(L.wires, 'line', { class: 'wire' + col(0), x1: x, y1: Y_CELL + gp, x2: x, y2: B });
        if (b.r > 0) {
          if (ask === 'Rth' && b.equiv) askTag(L.labels, x + 46, Y_R, 76, 'Rth = ?');
          else txt(L.labels, x + 18, Y_R + 5, 't', 'start', ohm(b.r));
        }
        if (m > 0.5) {
          add(L.labels, 'text', { class: 'tb', x: x - 24, y: Y_CELL - 2, 'text-anchor': 'end' }, '+');
          if (ask === 'Vth' && b.equiv) askTag(L.labels, x + 50, Y_CELL, 84, 'Vth = ?');
          else if (b.Ekey && ask === b.Ekey) askTag(L.labels, x + 40, Y_CELL, 48, '?', 28);
          else txt(L.labels, x + 18, Y_CELL + 6, 'tb', 'start', num(b.E) + ' V');
        } else txt(L.labels, x + 18, Y_CELL + 6, 'tm', 'start', 'killed');
      } else if (b.kind === 'R') {
        add(L.wires, 'line', { class: 'wire' + col(1), x1: x, y1: T, x2: x, y2: R0 });
        add(L.parts, 'rect', { class: 'res', x: x - 9, y: R0, width: 18, height: 44 });
        var meterHere = o.meterA && k === Li;
        add(L.wires, 'line', { class: 'wire' + col(0), x1: x, y1: R1, x2: x, y2: meterHere ? Y_CELL - 16 : B });
        if (meterHere) { add(L.wires, 'line', { class: 'wire' + col(0), x1: x, y1: Y_CELL + 16, x2: x, y2: B }); meterAt(L.parts, x, Y_CELL, 'A'); }
        if (ask === 'Rth' && b.equiv) askTag(L.labels, x + 46, Y_R, 76, 'Rth = ?');
        else if (b.Rkey && ask === b.Rkey) askTag(L.labels, x + 40, Y_R, 48, '?', 28);
        else txt(L.labels, x + 18, Y_R + 5, 't', 'start', ohm(b.R));
      } else if (b.kind === 'I') {
        add(L.wires, 'line', { class: 'wire' + col(1), x1: x, y1: T, x2: x, y2: Y_CELL - Math.max(16 * m, 6) });
        add(L.wires, 'line', { class: 'wire' + col(0), x1: x, y1: Y_CELL + Math.max(16 * m, 6), x2: x, y2: B });
        csrcAt(L.parts, x, Y_CELL, m, b.I >= 0);
        if (m <= 0.5) { add(L.parts, 'circle', { class: 'term', cx: x, cy: Y_CELL - 6, r: 3.5 }); add(L.parts, 'circle', { class: 'term', cx: x, cy: Y_CELL + 6, r: 3.5 }); }
        if (m > 0.5) {
          if (ask === 'IN' && b.equiv) askTag(L.labels, x + 46, Y_CELL, 76, 'IN = ?');
          else txt(L.labels, x + 22, Y_CELL + 6, 'tb', 'start', num(Math.abs(b.I)) + ' A');
        } else txt(L.labels, x + 22, Y_CELL + 6, 'tm', 'start', 'killed');
      } else if (b.kind === 'link') {
        add(L.wires, 'line', { class: 'link', x1: x, y1: T, x2: x, y2: B });
        txt(L.labels, x + 18, Y_R + 5, 'tm', 'start', 'link');
      }
      // Its current arrow: in mesh mode only on a shared branch (the difference); else with amps, or on a link.
      var shared = !!o.mesh && k > 0 && k < n - 1, showArr = shared || (!!s.amps && !o.mesh) || (b.kind === 'link' && o.linkLabel);
      if (showArr) {
        var I = sol.up[k], isAsk = ask === 'I' + (k + 1) || (b.kind === 'link' && ask === 'IN') || (shared && ask === 'Ishared');
        var len = arrLen(I, asking);
        if (len) arrow(L.marks, x, Y_ARR, 0, I >= 0 ? -1 : 1, len);
        if (shared) {
          // The shared branch: the difference of the two mesh currents, under the bottom rail.
          var nm = ['I_A', 'I_B', 'I_C', 'I_D'];
          // Written the way it really flows: I_A − I_B down, or I_B − I_A up when that is the positive one.
          var diff = two ? r2(o.mesh[k - 1]) - r2(o.mesh[k]) : o.mesh[k - 1] - o.mesh[k], up = diff < -1e-9;
          var dn = up ? nm[k] + ' − ' + nm[k - 1] : nm[k - 1] + ' − ' + nm[k];
          if (meshAsk) txt(L.labels, x, B + 28, 'tq', 'middle', nm[k - 1] + ' − ' + nm[k]);
          else if (isAsk) { txt(L.labels, x - 32, B + 28, 'tq', 'end', dn + ' ='); askTag(L.labels, x, B + 22, 50, '?', 28); }
          else txt(L.labels, x, B + 28, 'tq', 'middle', dn + ' = ' + f2(Math.abs(diff), 'A'));
          under = Math.max(under, B + 36);
        } else if ((labelled(k) || (b.kind === 'link' && o.linkLabel)) && !(shareAsk && k === Li)) {
          if (s.amps === 'named') {
            // Named: "I_2 =" over its value, signed against the branch's own reference (a source's out of its +
            // terminal, up; a load's down), while the arrow points the way it really flows.
            var ref = b.kind === 'src' || b.kind === 'I' ? 1 : -1;
            txt(L.labels, x + 18, Y_ARR - 8, 'tq', 'start', (b.cur || 'I_' + (k + 1)) + ' =');
            if (isAsk) askTag(L.labels, x + 40, Y_ARR + 14, 48, '?', 26);
            else txt(L.labels, x + 18, Y_ARR + 16, 'tn', 'start', f2(ref * shownI[k], 'A'));
          } else if (isAsk) askTag(L.labels, x + 40, Y_ARR, 48, '?', 28);
          else txt(L.labels, x + 18, Y_ARR + 6, 'tn', 'start', f2(Math.abs(shownI[k]), 'A'));
        }
      }
      // Its drop, under its value.
      if (drops[k] != null) {
        if (ask === 'V' + (k + 1)) askTag(L.labels, x + 40, Y_R + 26, 48, '?', 26);
        else add(L.labels, 'text', { class: 'tb', x: x + 18, y: Y_R + 27 }, f2(drops[k], 'V'));
      }
    });
    // Loads off: the open ends at the terminals. The meters.
    if (o.meterA && !loadOff && list[Li].kind === 'R') {
      if (ask === 'I') askTag(L.labels, xn, B + 40, 92, '?');
      else display(L.labels, xn, B + 40, 96, o.blown ? '0.00 A' : f2(Math.abs(sol.up[Li]), 'A'), o.blown);
      if (o.blown) add(L.labels, 'text', { class: 'tw', x: xn + 54, y: B + 46 }, 'Fuse blown');
      under = Math.max(under, B + 60);
    }
    if (o.meterV) {
      var xv = (term ? Math.max(xn, xt) : xn) + 96, my = (T + B) / 2, from = loadOff ? xt : xn;
      add(L.leads, 'path', { class: 'lead', d: 'M' + from + ' ' + T + 'H' + xv + 'V' + (my - 16) + 'M' + xv + ' ' + (my + 16) + 'V' + B + 'H' + from });
      var ohms = o.allKilled && loadOff;
      meterAt(L.parts, xv, my, ohms ? 'Ω' : 'V');
      var vread = o.VA;
      if ((ask === 'Vth' && !ohms) || (ask === 'Rth' && ohms)) askTag(L.labels, xv, my + 52, 92, '?');
      else display(L.labels, xv, my + 52, 100, ohms ? (isFinite(o.Rth) ? f2(o.Rth, 'Ω') : 'OL') : Math.abs(vread) > VRANGE ? 'OL' : f2(vread, 'V'));
    }
    // Mesh arrows.
    if (o.mesh) {
      var nmz = ['I_A', 'I_B', 'I_C'];
      for (var w = 0; w < n - 1; w++) {
        var cx = xs[w] + (list[w].box ? 118 : 108), cy = 154, R = 22;
        var a0 = -Math.PI * 0.62, a1 = Math.PI * 1.25, steps = 24, P = [];
        for (var j = 0; j <= steps; j++) { var a = a0 + (a1 - a0) * j / steps; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
        add(L.marks, 'polyline', { class: 'marc', points: pts(P) });
        var ae = a1, tx = -Math.sin(ae), ty = Math.cos(ae), hx = cx + R * Math.cos(ae), hy = cy + R * Math.sin(ae);
        add(L.marks, 'path', { class: 'march', d: 'M' + r1(hx + tx * 9) + ' ' + r1(hy + ty * 9) + 'L' + r1(hx - ty * 6 - tx * 2) + ' ' + r1(hy + tx * 6 - ty * 2) + 'L' + r1(hx + ty * 6 - tx * 2) + ' ' + r1(hy - tx * 6 - ty * 2) + 'Z' });
        txt(L.labels, cx, cy + 6, 'tq', 'middle', nmz[w]);
        if (ask === ['IA', 'IB', 'IC'][w]) askTag(L.labels, cx, cy + 40, 50, '?', 26);
        else txt(L.labels, cx, cy + 46, 'tn', 'middle', f2(two ? r2(o.mesh[w]) : o.mesh[w], 'A'));
      }
    }
    // Rings round nodes.
    if (o.ring === 'nodes' || o.ring === 'top') {
      add(L.marks, 'rect', { class: 'ring', x: x1 - 20, y: T - 13, width: railEnd - x1 + 40, height: 26, rx: 13 });
      if (o.ring === 'nodes') add(L.marks, 'rect', { class: 'ring', x: x1 - 20, y: B - 13, width: railEnd - x1 + 40, height: 26, rx: 13 });
    }
    if (o.ring === 'top' && s.balance !== false) {
      var Vn = o.topName;
      xs.forEach(function (x, k) {
        var b = list[k], t = null;
        if (b.off) return;
        if (b.kind === 'src' && b.r > 0) t = gtext(1 / b.r) + ' × (' + num(b.E * (b.on ? 1 : 0)) + ' − V_' + Vn + ')';
        else if (b.kind === 'R') t = gtext(1 / b.R) + ' × V_' + Vn;
        else if (b.kind === 'I' && b.on) t = f2(b.I, 'A');
        if (t) txt(L.labels, x + (b.box ? 28 : 0), o.headY + 24, 'tq', 'middle', t);
      });
    }
    // The node's tag and the earth.
    if (o.nodes) {
      var tx0 = railEnd + (list[n - 1].box ? BOXW - 22 : 28);
      if (ask === 'VA') { pill(L.labels, tx0, T + 5, o.topName + '   ', 'tb', 'start', 'tag' + col(1)); askTag(L.labels, tx0 + 44, T, 44, '?', 28); }
      else pill(L.labels, tx0, T + 5, o.topName + '  ' + f2(o.VA, 'V'), 'tb', 'start', 'tag' + col(1));
    }
    if (o.earth) { earthAt(L.parts, L.labels, x1, B, '0 V'); under = Math.max(under, B + 30); }
    return { bottom: under, right: o.meterV ? xn + 150 : xn + 66 };
  }
  function MORPH_ON(b) { return b.equiv ? 1 : b.k != null && b.k < 2 ? MORPH[b.k] : 1; }

  // Branch centres for n branches starting at x0, pitch d.
  function spread(n, x0, d) { var o = []; for (var k = 0; k < n; k++) o.push(x0 + k * d); return o; }

  function drawRailsView(L, s, p, o, ask) {
    var list = o._list, sol = o._sol, n = list.length, two = !!s.sums;
    var eq = s.equiv, showEq = eq === 'thevenin' || eq === 'norton' || (eq === 'swap' && p.which === 'equiv');
    var norton = eq === 'norton' || (eq === 'swap' && !!s.norton);
    var on = onFlags(p), allKilled = !on[0] && !on[1];
    var heads = s.ring === 'top' && s.balance !== false ? 20 : 44;
    var base = {
      s: s, ask: ask, heads: true, headY: heads, terminals: !!s.terminals, meterA: !!s.meterA, colour: !!s.nodes,
      nodes: !!s.nodes, earth: !!(s.earth || s.nodes || s.ring === 'top'), ring: s.ring, loop: s.loop, topName: cfg.top,
      linkLabel: !!s.link, blown: !!o.blown, allKilled: allKilled, VA: o.VA,
    };
    var bottom = B + 24, right = 0, words;
    if (eq === 'beside') {
      // The network on the left, its Thevenin equivalent on the right, each with the load and an ammeter.
      var th = thevenin(list), el = equivList(list, false), es = railsSolve(el);
      var xsL = spread(n, 44, n >= 3 ? 100 : 130), xsR = [384, 484];
      var r1o = drawRails(L, list, sol, xsL, deep(base, { heads: false, nodes: false, earth: false, ring: null, loop: null }));
      var r2o = drawRails(L, el.map(function (b) { return deep(b, { box: false }); }), es, xsR, deep(base, { heads: false, nodes: false, earth: false, ring: null, loop: null, mesh: null, VA: es.VA, Rth: th.Rth }));
      add(L.labels, 'text', { class: 'th', x: (xsL[0] + xsL[n - 1]) / 2, y: 30, 'text-anchor': 'middle' }, 'the network');
      add(L.labels, 'text', { class: 'th', x: 434, y: 30, 'text-anchor': 'middle' }, 'Thevenin equivalent');
      add(L.labels, 'text', { class: 'big', x: 330, y: (T + B) / 2 + 12, 'text-anchor': 'middle' }, '=');
      bottom = Math.max(r1o.bottom, r2o.bottom); right = 560;
      words = 'The network and, beside it, its Thevenin equivalent' + (ask === 'Vth' || ask === 'Rth' ? '' : ' (' + f2(th.Vth, 'V') + ' behind ' + ohm(th.Rth) + ')') + ', each feeding the same load with an ammeter in it.';
    } else {
      var dl = showEq ? equivList(list, norton) : list, dsol = showEq ? railsSolve(dl) : sol, th2 = thevenin(list);
      var nd = dl.length, xs = spread(nd, 60, nd >= 4 ? 128 : 150);
      var mesh = s.mesh && !showEq ? ['IA', 'IB', 'IC'].slice(0, nd - 1).map(function (k) { return o[k]; }) : null;
      var ro = drawRails(L, dl, dsol, xs, deep(base, { mesh: mesh, meterV: !!s.meterV, VA: dsol.VA, Rth: th2.Rth }));
      bottom = ro.bottom; right = ro.right;
      words = describeRails(dl, dsol, s, ask, showEq, norton, th2);
      // A narrow drawing (two branches, no voltmeter) leaves room for the power plot beside it.
      o._sideBox = s.panel === 'power' && nd <= 2 && !s.meterV;
      if (o._sideBox) { drawPanel(L.side, s, p, o, ask, T); s = deep(s, { panel: null }); }
    }
    // Lines under the drawing.
    var y = bottom + 30;
    if (s.loop === 'super') { add(L.labels, 'text', { class: 'ta', x: 210, y: y - 4, 'text-anchor': 'middle' }, 'supermesh: round the outside'); y += 26; }
    if (s.quick && viewOf(s) === 'rails' && !(ask === 'VA' || ask === 'quick')) {
      var Gs = [], Gl = [], rhs = 0;   // the sources' conductances first, then the loads'
      list.forEach(function (b) {
        if (b.off) return;
        if (b.kind === 'src' && b.r > 0) { Gs.push(gtext(1 / b.r)); rhs += b.on ? b.E / b.r : 0; }
        else if (b.kind === 'R') Gl.push(gtext(1 / b.R));
        else if (b.kind === 'I' && b.on) rhs += b.I;
      });
      Gs = Gs.concat(Gl);
      txt(L.labels, 30, y, 'tq', 'start', '(' + Gs.join(' + ') + ') × V_' + cfg.top + ' = ' + num(rhs)); y += 28;
    } else if (s.quick && ask === 'quick') { askTag(L.labels, 140, y - 6, 220, '(…) × V_' + cfg.top + ' = ?'); y += 30; }
    if (s.tally) {
      var nb = list.filter(function (b) { return !b.off; }).length;
      if (ask === 'tally') askTag(L.labels, 140, y - 6, 200, '? nodes · ? meshes');
      else add(L.labels, 'text', { class: 'tq', x: 30, y: y }, '2 nodes · ' + (nb - 1) + ' meshes · ' + nb + ' branches');
      y += 28;
    }
    if (s.panel) y = drawPanel(L.side, s, p, o, ask, y + 4) + 6;
    if (s.triangle) y += drawTriangle(L.side, s, 120, y + 10) + 20;
    return words;
  }

  function describeRails(list, sol, s, ask, showEq, norton, th) {
    var parts = list.filter(function (b) { return !b.off; }).map(function (b) {
      if (b.kind === 'src') return (b.name ? b.name + ': ' : '') + (MORPH_ON(b) < 0.5 ? 'killed, a plain wire' : (ask === 'Vth' && b.equiv ? 'its voltage' : f2(b.E, 'V'))) + ' behind ' + (ask === 'Rth' && b.equiv ? 'its resistance' : ohm(b.r));
      if (b.kind === 'R') return (b.name ? b.name + ' ' : '') + ohm(b.R);
      if (b.kind === 'I') return (b.name ? b.name + ': ' : '') + (MORPH_ON(b) < 0.5 ? 'a current source, killed, a gap' : 'a current source of ' + (ask === 'IN' && b.equiv ? 'the asked current' : f2(b.I, 'A')));
      return 'a link';
    });
    var w = (showEq ? (norton ? 'The Norton equivalent: ' : 'The Thevenin equivalent: ') : 'Branches between a top rail and a bottom rail: ') + parts.join('; ') + '.';
    if (s.amps && !/^I[1-4]$/.test(ask)) w += ' Arrows show each branch current the way it flows.';
    if (s.mesh) w += ' A clockwise mesh current circles each window.';
    if (s.loop != null) w += ' One loop is shaded.';
    return w;
  }

  // ---- panels under the rails drawing ----
  function drawPanel(g, s, p, o, ask, y0) {
    var list = o._list, sol = o._sol, two = !!s.sums;
    if (s.panel === 'ledger') {
      var del = [], used = [];
      list.forEach(function (b, k) {
        if (b.off) return;
        var u = sol.up[k];
        if (b.kind === 'src') {
          var Pe = b.E * (b.on ? 1 : 0) * u;
          if (Math.abs(Pe) > 1e-9) (Pe > 0 ? del : used).push({ name: b.name || 'source', W: Math.abs(Pe) });
          if (b.r > 0) used.push({ name: ohm(b.r), W: u * u * b.r });
        } else if (b.kind === 'R') used.push({ name: b.name || ohm(b.R), W: u * u * b.R });
        else if (b.kind === 'I' && b.on) { var Pi = o.VA * b.I; if (Math.abs(Pi) > 1e-9) (Pi > 0 ? del : used).push({ name: b.name || 'source', W: Math.abs(Pi) }); }
      });
      var D = 0;
      del.forEach(function (x) { x.show = two ? r2(x.W) : x.W; D += x.show; });
      var restU = D;
      used.forEach(function (x, i) { if (i < used.length - 1) { x.show = two ? r2(x.W) : x.W; restU -= x.show; } else x.show = two ? r2(restU) : x.W; });
      var big = Math.max.apply(null, [1e-9].concat(del.map(function (x) { return x.W; }), used.map(function (x) { return x.W; })));
      var scale = 96 / niceUp(big * 1.05), hide = !!ask;   // any open question: the watts would give it away
      var colDraw = function (x0, title, rows, isUsed) {
        add(g, 'text', { class: 'th', x: x0, y: y0 + 14 }, title);
        rows.forEach(function (rw, i) {
          var yy = y0 + 42 + i * 26;
          add(g, 'text', { class: 't', x: x0, y: yy }, rw.name);
          if (!hide) add(g, 'rect', { class: 'lbar', x: x0 + 82, y: yy - 13, width: r1(Math.max(2, rw.W * scale)), height: 14, rx: 2 });
          if (hide && isUsed && ask === 'ledger:' + rw.name) askTag(g, x0 + 230, yy - 4, 44, '?', 26);
          else if (hide) add(g, 'text', { class: 'tb', x: x0 + 252, y: yy, 'text-anchor': 'end' }, '?');
          else add(g, 'text', { class: 'tb', x: x0 + 252, y: yy, 'text-anchor': 'end' }, f2(rw.show, 'W'));
        });
      };
      colDraw(14, 'watts delivered', del, false);
      colDraw(290, 'watts used', used, true);
      var rows = Math.max(del.length, used.length), yt = y0 + 42 + rows * 26;
      add(g, 'line', { class: 'rule', x1: 14, y1: yt - 16, x2: 266, y2: yt - 16 });
      add(g, 'line', { class: 'rule', x1: 290, y1: yt - 16, x2: 542, y2: yt - 16 });
      add(g, 'text', { class: 'tb', x: 14, y: yt + 4 }, 'total');
      add(g, 'text', { class: 'tb', x: 266, y: yt + 4, 'text-anchor': 'end' }, hide ? '?' : f2(D, 'W'));
      add(g, 'text', { class: 'tb', x: 290, y: yt + 4 }, 'total');
      if (hide && ask === 'ledger') askTag(g, 520, yt - 2, 44, '?', 28);
      else if (hide) add(g, 'text', { class: 'tb', x: 542, y: yt + 4, 'text-anchor': 'end' }, '?');
      else add(g, 'text', { class: 'tb', x: 542, y: yt + 4, 'text-anchor': 'end' }, f2(D, 'W'));
      return yt + 12;
    }
    if (s.panel === 'bar') {
      // One row per share, each worked with the other source killed, then the load current: the two stacked.
      var a = o.share1, b2 = o.share2, sa = two ? r2(a) : a, sb = two ? r2(b2) : b2, tot = sa + sb;
      var max = niceUp(Math.max(Math.abs(a) + Math.abs(b2), 1e-9) * 1.1), bx = 170, W = 270, sc = W / max;
      var rows = [[cfg.names[0] + '\'s share', [[sa, 'seg1']], 'share1', sa], [cfg.names[1] + '\'s share', [[sb, 'seg2']], 'share2', sb], ['load current', [[sa, 'seg1'], [sb, 'seg2']], 'tot', tot]];
      rows.forEach(function (rw, i) {
        var yy = y0 + 20 + i * 32, x = bx;
        add(g, 'text', { class: i === 2 ? 'tb' : 'ta', x: 14, y: yy + 5 }, rw[0]);
        if (!(ask === rw[2] || (i === 2 && (ask === 'share1' || ask === 'share2')))) rw[1].forEach(function (sg) { var w = Math.max(0, sg[0]) * sc; add(g, 'rect', { class: sg[1], x: r1(x), y: yy - 10, width: r1(w), height: 18, rx: 2 }); x += w; });
        if (ask === rw[2]) askTag(g, 520, yy, 48, '?', 28);
        else if (i === 2 && (ask === 'share1' || ask === 'share2')) add(g, 'text', { class: 'tb', x: 546, y: yy + 5, 'text-anchor': 'end' }, '?');
        else add(g, 'text', { class: 'tb', x: 546, y: yy + 5, 'text-anchor': 'end' }, f2(rw[3], 'A'));
      });
      add(g, 'line', { class: 'rule', x1: 14, y1: y0 + 70, x2: 546, y2: y0 + 70 });
      return y0 + 96;
    }
    if (s.panel === 'shares') {
      // The load current against E1: source 2's share flat, source 1's in proportion to E1 (a straight line).
      var X0 = 80, X1 = 520, Y0 = y0 + 26, Y1 = y0 + 126, lo = cfg.E1.min, hi = cfg.E1.max;
      var at = function (E) { var l2 = resolve(branchesOf(s), deep(p, { E1: E }), [true, true]); var oo = railsNumbers(deep(p, { E1: E }), s, l2); return { a: oo.share1, b: oo.share2 }; };
      var A0 = at(lo), A1 = at(hi), top = niceAxis(Math.max(A0.a + A0.b, A1.a + A1.b, 1e-9) * 1.1);
      var sx = function (E) { return X0 + (E - lo) / (hi - lo) * (X1 - X0); }, sy = function (I) { return Y1 - I / top * (Y1 - Y0); };
      add(g, 'rect', { class: 'gbox', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });
      var hideB = ask === 'share2', hideA = ask === 'share1';
      if (!hideB) add(g, 'polygon', { class: 'band2', points: pts([[X0, Y1], [X1, Y1], [X1, sy(A1.b)], [X0, sy(A0.b)]]) });
      if (!hideA && !hideB) {
        add(g, 'polygon', { class: 'band1', points: pts([[X0, sy(A0.b)], [X1, sy(A1.b)], [X1, sy(A1.a + A1.b)], [X0, sy(A0.a + A0.b)]]) });
        add(g, 'line', { class: 'curve', x1: X0, y1: r1(sy(A0.a + A0.b)), x2: X1, y2: r1(sy(A1.a + A1.b)) });
        var E = +p.E1, cur = at(E);
        add(g, 'circle', { class: 'dot', cx: r1(sx(E)), cy: r1(sy(cur.a + cur.b)), r: 6 });
      }
      if (!hideB) add(g, 'text', { class: 'tb', x: X0 + 12, y: r1((sy(0) + sy(A0.b)) / 2 + 6) }, cfg.names[1] + '\'s share');
      if (!hideA && !hideB) add(g, 'text', { class: 'tb', x: X1 - 12, y: r1((sy(A1.b) + sy(A1.a + A1.b)) / 2 + 6), 'text-anchor': 'end' }, cfg.names[0] + '\'s share');
      add(g, 'text', { class: 'tm', x: X0 - 8, y: Y0 + 6, 'text-anchor': 'end' }, num(top));
      add(g, 'text', { class: 'tm', x: X0 - 8, y: Y1 + 5, 'text-anchor': 'end' }, '0');
      add(g, 'text', { class: 'ta', x: X0 - 8, y: Y0 - 12 }, 'load current (A)');
      add(g, 'text', { class: 'tm', x: X0, y: Y1 + 22, 'text-anchor': 'middle' }, num(lo));
      add(g, 'text', { class: 'tm', x: X1, y: Y1 + 22, 'text-anchor': 'middle' }, num(hi));
      add(g, 'text', { class: 'ta', x: (X0 + X1) / 2, y: Y1 + 22, 'text-anchor': 'middle' }, cfg.E1.label.charAt(0).toLowerCase() + cfg.E1.label.slice(1) + ' (V)');
      return Y1 + 30;
    }
    if (s.panel === 'power') {
      var th = thevenin(o._list), Rl = cfg.RL;
      var Pof = function (R) { return th.Vth * th.Vth * R / Math.pow(R + th.Rth, 2); };
      var side = !!o._sideBox, PX0 = side ? 350 : 80, PX1 = side ? 540 : 520, PY0 = side ? T + 6 : y0 + 26, PY1 = side ? B - 30 : y0 + 126, pk = niceAxis(Math.max(Pof(th.Rth), 1e-9) * 1.1);
      // RL runs on a log scale (when its range starts above 0), so the hump round Rth shows on both sides.
      var lg = Rl.min > 0, fx = function (R) { return lg ? Math.log(R / Rl.min) / Math.log(Rl.max / Rl.min) : (R - Rl.min) / (Rl.max - Rl.min); };
      var px = function (R) { return PX0 + fx(R) * (PX1 - PX0); }, py = function (P) { return PY1 - P / pk * (PY1 - PY0); };
      add(g, 'rect', { class: 'gbox', x: PX0, y: PY0, width: PX1 - PX0, height: PY1 - PY0 });
      add(g, 'text', { class: 'ta', x: side ? PX0 - 26 : PX0 - 8, y: PY0 - 12 }, 'power in the load (W)');
      add(g, 'text', { class: 'tm', x: PX0 - 8, y: PY0 + 6, 'text-anchor': 'end' }, num(pk));
      add(g, 'text', { class: 'tm', x: PX0 - 8, y: PY1 + 5, 'text-anchor': 'end' }, '0');
      var ticks = lg ? [0.5, 1, 2, 5, 10, 25, 50, 100].filter(function (t) { return t > Rl.min * 1.01 && t < Rl.max * 0.99; }) : [];
      [Rl.min].concat(ticks, [Rl.max]).forEach(function (t) {
        add(g, 'line', { class: 'axis', x1: r1(px(t)), y1: PY1, x2: r1(px(t)), y2: PY1 + 5 });
        add(g, 'text', { class: 'tm', x: r1(px(t)), y: PY1 + 22, 'text-anchor': 'middle' }, num(t));
      });
      txt(g, (PX0 + PX1) / 2, PY1 + 44, 'ta', 'middle', 'R_L (Ω)' + (lg ? ', log scale' : ''));
      if (ask === 'P') { askTag(g, (PX0 + PX1) / 2, (PY0 + PY1) / 2, 52, '?'); return PY1 + 52; }
      var line = [];
      for (var k = 0; k <= 160; k++) { var R = lg ? Rl.min * Math.pow(Rl.max / Rl.min, k / 160) : Rl.min + (Rl.max - Rl.min) * k / 160; line.push([px(R), py(Pof(R))]); }
      add(g, 'polyline', { class: 'curve', points: pts(line) });
      if (th.Rth >= Rl.min && th.Rth <= Rl.max) {
        add(g, 'line', { class: 'guide', x1: r1(px(th.Rth)), y1: r1(py(Pof(th.Rth))), x2: r1(px(th.Rth)), y2: PY1 });
        txt(g, r1(px(th.Rth) + 8), r1((py(Pof(th.Rth)) + PY1) / 2 + 6), 'tm', 'start', 'R_L = Rth');   // under the hump, clear of the curve
      }
      if (!o.blown) add(g, 'circle', { class: 'dot', cx: r1(px(+p.RL)), cy: r1(py(Pof(+p.RL))), r: 6 });
      return PY1 + 52;
    }
    return y0;
  }

  // ================= the bridge view =================
  var PA = [260, 56], PC = [140, 186], PD = [380, 186], PB = [260, 316], PS = [260, 143], XS = 44;
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  function angOf(a, b) { return Math.atan2(b[1] - a[1], b[0] - a[0]); }
  function drawBridgeView(L, s, p, o, ask) {
    var b = o._b, sol = o._sol, st = STAGES.indexOf(p.stage) >= 0 ? p.stage : 'bridge', names = deep({ top: 'A', left: 'C', right: 'D', bottom: 'B' }, s.names || {});
    var star = /^(star|sides|parallel|one)$/.test(st) && b.mid === 'R', meters = s.meters !== false, on = onFlags(p);
    var m1 = MORPH[0], m2 = MORPH[1];
    var wires = L.wires, parts = L.parts, lab = L.labels;
    var V = { top: sol.v[1], left: sol.v[2], right: sol.v[3], bottom: 0 };
    var wire = function (a, c) { add(wires, 'line', { class: 'wire', x1: a[0], y1: a[1], x2: c[0], y2: c[1] }); };
    // A resistor on the arm a–c, with its label off to the side (out: +1 one side, −1 the other).
    var arm = function (a, c, label, askKey, side, labelAt) {
      wire(a, c);
      var mm = mid(a, c), an = angOf(a, c), len = Math.hypot(c[0] - a[0], c[1] - a[1]);
      resAt(parts, mm[0], mm[1], an, Math.min(50, len - 30), 20);
      var nx = -Math.sin(an) * side, ny = Math.cos(an) * side, lx = labelAt ? labelAt[0] : mm[0] + nx * 26, ly = labelAt ? labelAt[1] : mm[1] + ny * 26;
      var anchor = Math.abs(nx) < 0.3 ? 'middle' : nx < 0 ? 'end' : 'start';
      if (askKey && askKey.indexOf(ask) >= 0 && ask) askTag(lab, lx + (anchor === 'end' ? -24 : anchor === 'start' ? 24 : 0), ly - 6, 48, '?', 28);
      else txt(lab, lx, ly + 5, 't', anchor, label);
    };
    var askKeysArm = function (pos) { return pos === 'top' ? ['Rtop', 'R' + names.top] : pos === 'left' ? ['Rleft', 'R' + names.left] : ['Rright', 'R' + names.right]; };
    // The supply: from the top corner left, down the left side, back to the bottom corner.
    var YC = 266;
    add(wires, 'path', { class: 'wire', d: 'M' + PA[0] + ' ' + PA[1] + 'H' + XS + 'V' + (YC - 6 * m1) + 'M' + XS + ' ' + (YC + 6 * m1) + 'V' + PB[1] + 'H' + PB[0] });
    cellAt(parts, XS, YC, m1);
    if (m1 > 0.5) { add(lab, 'text', { class: 'tb', x: XS - 22, y: YC - 2, 'text-anchor': 'end' }, '+'); txt(lab, XS + 22, YC + 6, 'tb', 'start', num(b.E) + ' V'); }
    else txt(lab, XS + 22, YC + 6, 'tm', 'start', 'killed');
    if (meters) {
      add(wires, 'line', { class: 'wire', x1: XS, y1: 114, x2: XS, y2: 146 });
      meterAt(parts, XS, 130, 'A');
      if (ask === 'Is') askTag(lab, XS + 64, 130, 72, '?');
      else display(lab, XS + 64, 130, 80, f2(Math.abs(sol.Is), 'A'));
    }
    // The arms.
    if (!star) {
      if (st === 'delta') add(L.band, 'polygon', { class: 'dband', points: pts([PA, PC, PD]) });
      arm(PA, PC, ohm(b.TL), null, 1, null);
      arm(PA, PD, ohm(b.TR), null, -1, null);
      arm(PC, PB, ohm(b.BL), null, 1, null);
      arm(PD, PB, o_BR(b, s), null, -1, null);
      // The middle arm: a resistor (with an ammeter in line) or a source.
      if (b.mid === 'R') {
        wire(PC, [195, 186]);
        resAt(parts, 220, 186, 0, 50, 20);
        txt(lab, 220, 168, 't', 'middle', ohm(b.M));
        if (meters) {
          wire([245, 186], [294, 186]); meterAt(parts, 310, 186, 'A'); wire([326, 186], PD);
          if (ask === 'Im') askTag(lab, 292, 216, 72, '?');
          else display(lab, 292, 216, 76, f2(Math.abs(sol.M), 'A'));
        } else wire([245, 186], PD);
        if (s.amps && Math.abs(sol.M) > 1e-9 && ask !== 'Im') arrow(L.marks, 360, 186, sol.M > 0 ? 1 : -1, 0, 22);
      } else {
        var cxm = 260, g2 = 6 * m2;
        wire(PC, [cxm - g2, 186]); wire([cxm + g2, 186], PD);
        if (m2 > 0.04) {
          add(parts, 'line', { class: 'plate', x1: r1(cxm + g2), y1: r1(186 - 18 * m2), x2: r1(cxm + g2), y2: r1(186 + 18 * m2), 'stroke-width': 2.4 });
          add(parts, 'line', { class: 'plate', x1: r1(cxm - g2), y1: r1(186 - 9 * m2), x2: r1(cxm - g2), y2: r1(186 + 9 * m2), 'stroke-width': 6 });
        }
        if (m2 > 0.5) { add(lab, 'text', { class: 'tb', x: cxm + 14, y: 172 }, '+'); txt(lab, cxm, 220, 'tb', 'middle', num(b.Em) + ' V'); }
        else txt(lab, cxm, 220, 'tm', 'middle', 'killed');
        if (s.amps && Math.abs(sol.M) > 1e-9) { arrow(L.marks, 200, 186, sol.M > 0 ? 1 : -1, 0, 26); txt(lab, 200, 174, 'tn', 'middle', f2(Math.abs(sol.M), 'A')); }
      }
    } else {
      var stv = starOf(b);
      if (st === 'star') {
        arm(PA, PS, ohm(stv.RA), askKeysArm('top'), -1, [PS[0] + 18, (PA[1] + PS[1]) / 2]);
        arm(PS, PC, ohm(stv.RC), askKeysArm('left'), 1, null);
        arm(PS, PD, ohm(stv.RD), askKeysArm('right'), -1, null);
        arm(PC, PB, ohm(b.BL), null, 1, null);
        arm(PD, PB, o_BR(b, s), null, -1, null);
        add(parts, 'circle', { class: 'node', cx: PS[0], cy: PS[1], r: 4.5 });
      } else if (st === 'sides') {
        arm(PA, PS, ohm(stv.RA), askKeysArm('top'), -1, [PS[0] + 18, (PA[1] + PS[1]) / 2]);
        wire(PS, PC); wire(PS, PD);
        arm(PC, PB, ohm(stv.RC + b.BL), ['Rlside'], 1, null);
        arm(PD, PB, ohm(stv.RD + b.BR), ['Rrside'], -1, null);
        add(parts, 'circle', { class: 'node', cx: PS[0], cy: PS[1], r: 4.5 });
      } else if (st === 'parallel') {
        arm(PA, PS, ohm(stv.RA), askKeysArm('top'), -1, [PS[0] + 18, (PA[1] + PS[1]) / 2]);
        arm(PS, PB, ohm(par(stv.RC + b.BL, stv.RD + b.BR)), ['Rpar'], -1, [PS[0] + 18, (PS[1] + PB[1]) / 2]);
        add(parts, 'circle', { class: 'node', cx: PS[0], cy: PS[1], r: 4.5 });
      } else {
        arm(PA, PB, ohm(stv.RA + par(stv.RC + b.BL, stv.RD + b.BR)), ['Req'], -1, [PS[0] + 18, 191]);
      }
    }
    // Corner dots and names (with their voltages when nodes is on).
    var corners = [['top', PA, 'start', [12, -8]], ['left', PC, 'end', [-14, 6]], ['right', PD, 'start', [14, 6]], ['bottom', PB, 'start', [12, 18]]];
    if (st === 'parallel' || st === 'one') corners = corners.filter(function (c) { return c[0] === 'top' || c[0] === 'bottom'; });
    if (st === 'sides') corners = corners.filter(function (c) { return c[0] !== 'left' && c[0] !== 'right'; });
    corners.forEach(function (c) {
      var key = c[0], P = c[1], nm = names[key];
      add(parts, 'circle', { class: 'node', cx: P[0], cy: P[1], r: 4.5 });
      if (key === 'bottom' && nm === '0 V') { earthAt(parts, lab, P[0] + 60, PB[1], null); add(lab, 'text', { class: 'tb', x: P[0] + 82, y: PB[1] + 26 }, '0 V'); return; }
      var x = P[0] + c[3][0], y = P[1] + c[3][1];
      if (s.nodes) {
        if (ask === 'V' + nm && nm) { pill(lab, x, y, nm + '   ', 'tb', c[2], 'tag'); askTag(lab, c[2] === 'end' ? x - 22 : x + 30, y - 5, 40, '?', 26); }
        else pill(lab, x, y, (nm ? nm + '  ' : '') + f2(V[key], 'V'), 'tb', c[2], 'tag');
      } else if (nm) add(lab, 'text', { class: 'tb', x: x, y: y, 'text-anchor': c[2] }, nm);
    });
    if (star && s.nodes && st !== 'one') {
      if (ask === 'Vcentre') askTag(lab, PS[0], PS[1] + 32, 44, '?', 26);
      else pill(lab, PS[0], PS[1] + 38, f2(o.Vcentre, 'V'), 'tb', 'middle', 'tag');
    }
    // Arrows on the four outer arms (labelled), the middle's drawn above.
    if (s.amps && !star) {
      [['TL', PA, PC], ['TR', PA, PD], ['BL', PC, PB], ['BR', PD, PB]].forEach(function (a) {
        var I = sol[a[0]], an = angOf(a[1], a[2]), d = I >= 0 ? 1 : -1, P = [a[1][0] + (a[2][0] - a[1][0]) * 0.24, a[1][1] + (a[2][1] - a[1][1]) * 0.24];
        if (Math.abs(I) > 1e-9) arrow(L.marks, P[0], P[1], Math.cos(an) * d, Math.sin(an) * d, 22);
      });
    }
    // The supernode ring, and each arm's current where it crosses it.
    if (s.ring === 'super' && !star) {
      add(L.marks, 'rect', { class: 'ring', x: PC[0] - 26, y: 148, width: PD[0] - PC[0] + 52, height: 80, rx: 34 });
      // Each current as G × (difference); with 1 Ω (1 S) arms just the difference.
      var vn = function (key) { return key === 'top' ? num(b.E * (on[0] ? 1 : 0)) : 'V_' + names[key]; };
      var term = function (R, a, c) { var G = 1 / R, d = c == null ? a : a + ' − ' + c; return Math.abs(G - 1) < 1e-9 ? d : gtext(G) + ' × ' + (c == null ? d : '(' + d + ')'); };
      txt(lab, 148, 136, 'tq', 'end', term(b.TL, vn('top'), vn('left')));
      txt(lab, 372, 136, 'tq', 'start', term(b.TR, vn('top'), vn('right')));
      txt(lab, 172, 250, 'tq', 'end', term(b.BL, vn('left')));
      txt(lab, 348, 250, 'tq', 'start', term(b.BR, vn('right')));
    }
    var bottom = PB[1] + 34;
    if (s.triangle) drawTriangle(L.side, s, 120, bottom + 10);
    return 'A bridge: ' + (star ? 'its top delta swapped for a star' : 'five arms in a diamond') + ', fed by a ' + num(b.E) + ' V supply' + (meters ? (ask === 'Is' ? ', an ammeter in its lead' : ', its ammeter reading ' + f2(Math.abs(sol.Is), 'A')) : '') + '.';
  }
  function o_BR(b, s) { return ohm(b.BR); }

  // ================= the kinds view =================
  function drawKindsView(L, s, p, o, ask) {
    var lab = L.labels, items = [[150, 'voltage source', 'a wire'], [410, 'current source', 'a gap']];
    items.forEach(function (it, k) {
      var x = it[0], m = MORPH[k], yT = 70, yB = 250, yc = 160;
      add(lab, 'text', { class: 'th', x: x, y: 40, 'text-anchor': 'middle' }, it[1]);
      add(L.parts, 'circle', { class: 'term', cx: x, cy: yT, r: 5 });
      add(L.parts, 'circle', { class: 'term', cx: x, cy: yB, r: 5 });
      if (k === 0) {
        var gp = cellAt(L.parts, x, yc, m);
        add(L.wires, 'line', { class: 'wire', x1: x, y1: yT + 5, x2: x, y2: yc - gp });
        add(L.wires, 'line', { class: 'wire', x1: x, y1: yc + gp, x2: x, y2: yB - 5 });
        if (m > 0.5) add(lab, 'text', { class: 'tb', x: x - 24, y: yc - 2, 'text-anchor': 'end' }, '+');
      } else {
        var R = csrcAt(L.parts, x, yc, m, true);
        add(L.wires, 'line', { class: 'wire', x1: x, y1: yT + 5, x2: x, y2: yc - Math.max(R, 18) });
        add(L.wires, 'line', { class: 'wire', x1: x, y1: yc + Math.max(R, 18), x2: x, y2: yB - 5 });
        if (m <= 0.5) { add(L.parts, 'circle', { class: 'term', cx: x, cy: yc - 18, r: 3.5 }); add(L.parts, 'circle', { class: 'term', cx: x, cy: yc + 18, r: 3.5 }); }
      }
      add(lab, 'text', { class: m > 0.5 ? 'tm' : 'tb', x: x + 30, y: yc + 6 }, m > 0.5 ? 'on' : 'killed: ' + it[2]);
    });
    return 'An ideal voltage source and an ideal current source. ' + (MORPH[0] < 0.5 ? 'The voltage source is killed: a plain wire. ' : '') + (MORPH[1] < 0.5 ? 'The current source is killed: a gap.' : '');
  }

  // ================= draw =================
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, v = viewOf(s);
    var o = solveAll(p, s);
    scaleFor(p, s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {});
    var L = { band: add(root, 'g', {}), back: add(root, 'g', {}), side: add(root, 'g', {}), wires: add(root, 'g', {}), parts: add(root, 'g', {}), marks: add(root, 'g', {}), leads: add(root, 'g', {}), labels: add(root, 'g', {}) };
    var words;
    if (v === 'bridge') words = drawBridgeView(L, s, p, o, ask);
    else if (v === 'kinds') words = drawKindsView(L, s, p, o, ask);
    else words = drawRailsView(L, s, p, o, ask);
    svg.setAttribute('aria-label', words);
    fitView(root);
  }
  function fitView(root) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(b.y - 10), y1 = Math.ceil(b.y + b.height + 10);
    if (crop) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1];
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }
  // Each step's arrow scale: a full arrow a little over the biggest current at the step's opening values.
  function scaleFor(p, s) {
    var i = card ? card.index() : 0;
    if (i === scaleStep) return;
    scaleStep = i;
    if (viewOf(s) !== 'rails') { Iscale = 1; return; }
    var o = solveAll(p, s), big = 0;
    o._sol.up.forEach(function (u) { big = Math.max(big, Math.abs(u)); });
    Iscale = Math.max(big * 1.25, 1e-6);
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(p) {
    var s = S(), ask = askOf(), v = viewOf(s), want = s.controls || [], has = function (k) { return want.indexOf(k) >= 0; };
    ['E1', 'E2', 'RL'].forEach(function (k) { vis(C[k], has(k) && v === 'rails' && ask !== k); });
    vis(C.BR, has('BR') && v === 'bridge' && ask !== 'BR');
    vis(C.on, has('on'));
    var offers = s.offers || (v === 'kinds' ? ['both', 'none'] : ['both', 'only1', 'only2']);
    if (C.on) C.on.el.querySelectorAll('button').forEach(function (b, k) { b.style.display = offers.indexOf(['both', 'only1', 'only2', 'none'][k]) >= 0 ? '' : 'none'; });
    vis(C.which, has('which') && v === 'rails' && s.equiv === 'swap');
    vis(C.stage, has('stage') && v === 'bridge');
    var stages = s.stages || ['bridge', 'delta', 'star', 'sides', 'parallel', 'one'];
    if (C.stage) C.stage.el.querySelectorAll('button').forEach(function (b, k) { b.style.display = stages.indexOf(STAGES[k]) >= 0 ? '' : 'none'; });
    var asked = s.readouts || [], any = false;
    Object.keys(RO).forEach(function (k) { var on = asked.indexOf(k) >= 0; RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }
  var STAGES = ['bridge', 'delta', 'star', 'sides', 'parallel', 'one'];

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      E1: deep({ min: 24, max: 30, step: 0.5, value: 28, label: 'Charger EMF' }, lesson.E1),
      E2: deep({ min: 16, max: 32, step: 1, value: 24, label: 'Supply B EMF' }, lesson.E2),
      RL: deep({ min: 1, max: 12, step: 0.5, value: 5, label: 'Load RL' }, lesson.RL),
      BR: deep({ min: 1, max: 40, step: 1, value: 2, label: 'Bottom-right resistor' }, lesson.BR),
      branches: Array.isArray(lesson.branches) && lesson.branches.length >= 2 ? lesson.branches : DEFBR(),
      names: Array.isArray(lesson.names) && lesson.names.length >= 2 ? lesson.names : ['charger', 'battery'],
      top: lesson.top || 'A',
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A DC network' });
    card.fig.appendChild(svg);
    var into = card.controls;
    ['E1', 'E2', 'RL', 'BR'].forEach(function (k) {
      var r = cfg[k], unit = k === 'RL' || k === 'BR' ? 'Ω' : 'V';
      C[k] = K.control({ id: k, label: r.label, min: r.min, max: r.max, step: r.step, value: r.value, unit: unit, into: into });
    });
    var cap = function (w) { return w.charAt(0).toUpperCase() + w.slice(1); };
    C.on = K.choice({ id: 'on', label: 'Sources', options: [{ value: 'both', label: 'Both on' }, { value: 'only1', label: cap(cfg.names[0]) + ' only' }, { value: 'only2', label: cap(cfg.names[1]) + ' only' }, { value: 'none', label: 'Both killed' }], value: 'both', into: into });
    C.which = K.choice({ id: 'which', label: 'Show', options: [{ value: 'real', label: 'The network' }, { value: 'equiv', label: 'Its equivalent' }], value: 'real', into: into });
    C.stage = K.choice({ id: 'stage', label: 'Stage', options: [{ value: 'bridge', label: 'Bridge' }, { value: 'delta', label: 'Delta' }, { value: 'star', label: 'Star' }, { value: 'sides', label: 'Sides' }, { value: 'parallel', label: 'Parallel' }, { value: 'one', label: 'One' }], value: 'bridge', into: into });
    [['P', 'Power in the load', 'W'], ['Pshare1', 'Load power, ' + cfg.names[0] + '\'s share', 'W'], ['Pshare2', 'Load power, ' + cfg.names[1] + '\'s share', 'W'],
      ['Pload', 'Load power, total current', 'W'], ['GL', 'Load conductance G', 'S'], ['Req', 'Resistance the supply sees', 'Ω']].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: function (v) { return x[2] === 'S' ? num(v) + ' S' : x[2] === 'Ω' ? num(v) + ' Ω' : f2(v, x[2]); }, into: card.readouts });
    });
    K.model(modelOut);   // the real network's numbers (a bridge's stage changes the drawing, not the numbers)
    anim = K.anim({
      button: false, into: card.controls,
      step: function (dt) {
        if (!last) return false;
        var tg = onFlags(last.p), done = true;
        [0, 1].forEach(function (k) { var t = tg[k] ? 1 : 0; if (MORPH[k] !== t) { var d = dt / 0.8; MORPH[k] = Math.abs(t - MORPH[k]) <= d ? t : MORPH[k] + (t > MORPH[k] ? d : -d); } if (MORPH[k] !== t) done = false; });
        draw();
        return !done;
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      var s = S();
      if (lastOn != null && p.on !== lastOn) { if (quiet()) { var f = onFlags(p); MORPH = [f[0] ? 1 : 0, f[1] ? 1 : 0]; } else anim.play(); }
      lastOn = p.on;
      arrange(p);
      draw();
    });

    // Known answers, worked by hand.
    var P0 = { E1: 28, E2: 24, RL: 5, BR: 2, on: 'both', which: 'real', stage: 'bridge' };
    var at = function (x, st) { return solveAll(deep(P0, x || {}), st || {}); };
    K.check('The charger network: 28 V behind 0.5 Ω and 24 V behind 1 Ω on 5 Ω put the top rail at 80 ÷ 3.2 = 25 V; the load takes 5 A, the charger gives 6 A and 1 A flows into the battery; 168 W delivered = 18 + 1 + 125 + 24 W used; at 24 V the load takes 4.5 A, the charger 3 A and the battery gives 1.5 A', function () {
      var o = at(), d = at({ E1: 24 }), u = o._sol.up;
      var used = u[0] * u[0] * 0.5 + u[2] * u[2] * 1 + 25 * 5 + 24 * Math.abs(u[2]);
      return K.near(o.VA, 25, 1e-9) && K.near(o.IL, 5, 1e-9) && K.near(u[0], 6, 1e-9) && K.near(u[2], -1, 1e-9) && K.near(28 * u[0], 168, 1e-9) && K.near(used, 168, 1e-9) &&
        K.near(d.IL, 4.5, 1e-9) && K.near(d.I1, 3, 1e-9) && K.near(d.I3, 1.5, 1e-9);
    });
    K.check('Mesh: 28 V behind 2 Ω and 24 V behind 4 Ω sharing 4 Ω give I_A = 4 A and I_B = −1 A, so the load carries 4 − (−1) = 5 A; a 4 A source between the meshes with 4 Ω on the right gives I_A = 2 A and I_B = 6 A', function () {
      var m = at({}, { branches: [{ kind: 'src', E: 28, r: 2 }, { kind: 'R', R: 4 }, { kind: 'src', E: 24, r: 4 }] });
      var sm = at({}, { branches: [{ kind: 'src', E: 28, r: 2 }, { kind: 'I', I: 4 }, { kind: 'R', R: 4 }] });
      return K.near(m.IA, 4, 1e-9) && K.near(m.IB, -1, 1e-9) && K.near(m.IA - m.IB, m.IL, 1e-9) && K.near(m.IL, 5, 1e-9) && K.near(sm.IA, 2, 1e-9) && K.near(sm.IB, 6, 1e-9);
    });
    K.check('Superposition: the charger alone gives the load 0.2 × 56 ÷ 3.2 = 3.5 A and the battery alone 1.5 A, which add to the 5 A; in the battery\'s branch 17.5 A down and 16.5 A up leave 1 A in; the shares\' powers, 61.25 W + 11.25 W, are not the real 125 W; the charger\'s share grows 0.125 A a volt', function () {
      var o = at(), b1 = at({ on: 'only1' }), b2 = at({ on: 'only2' }), hi = at({ E1: 30 });
      return K.near(o.share1, 3.5, 1e-9) && K.near(o.share2, 1.5, 1e-9) && K.near(o.share1 + o.share2, o.IL, 1e-9) && K.near(b1.I3, -17.5, 1e-9) && K.near(b2.I3, 16.5, 1e-9) &&
        K.near(3.5 * 3.5 * 5 + 1.5 * 1.5 * 5, 72.5, 1e-9) && !K.near(72.5, o.IL * o.IL * 5, 1) && K.near((hi.share1 - o.share1) / 2, 0.125, 1e-9);
    });
    K.check('Thevenin: 14 V and 12 V each behind 2 Ω give Vth = 13 V, Rth = 2 × 2 ÷ 4 = 1 Ω and IN = 13 A; a 12 Ω load draws 13 ÷ 13 = 1 A and 5.5 Ω draws 2 A, on the network and its equivalent alike; at RL = Rth the load takes 13² ÷ 4 = 42.25 W', function () {
      var br = [{ kind: 'src', E: 14, r: 2 }, { kind: 'src', E: 12, r: 2 }, { kind: 'R', R: 'RL' }];
      var l12 = resolve(br, deep(P0, { RL: 12 }), [true, true]), th = thevenin(l12), eq = railsSolve(equivList(l12, false)), nt = railsSolve(equivList(l12, true));
      var a = at({ RL: 12 }, { branches: br }), b5 = at({ RL: 5.5 }, { branches: br }), m = at({ RL: 1 }, { branches: br, readouts: ['P'] });
      return K.near(th.Vth, 13, 1e-9) && K.near(th.Rth, 1, 1e-9) && K.near(th.IN, 13, 1e-9) && K.near(a.IL, 1, 1e-9) && K.near(-eq.up[1], 1, 1e-9) && K.near(-nt.up[2], 1, 1e-9) && K.near(b5.IL, 2, 1e-9) && K.near(m.P, 42.25, 1e-9);
    });
    K.check('Star-delta: the delta 5, 10, 10 Ω becomes arms of 50 ÷ 25 = 2, 2 and 100 ÷ 25 = 4 Ω; the bridge is 2 + (12 ∥ 6) = 6 Ω, so 18 V drives 3 A, C sits at 10 V, D at 4 V and 0.6 A crosses the middle; at 20 Ω it balances (0 A) and draws 1.8 A; the supernode bridge puts A at 5 V and B at 7 V with 2 A through its source', function () {
      var o = at({}, { view: 'bridge', readouts: ['Req'] }), bal = at({ BR: 20 }, { view: 'bridge' });
      var sn = at({ BR: 1 }, { view: 'bridge', E: 12, TL: 1, TR: 1, BL: 1, mid: 'src', Em: 2 });
      return K.near(o.RA, 2, 1e-9) && K.near(o.RC, 2, 1e-9) && K.near(o.RD, 4, 1e-9) && K.near(o.Rtot, 6, 1e-9) && K.near(o.Req, 6, 1e-9) && K.near(o.Is, 3, 1e-9) && K.near(o.Vleft, 10, 1e-9) && K.near(o.Vright, 4, 1e-9) && K.near(o.Im, 0.6, 1e-9) && K.near(o.Vcentre, 12, 1e-9) &&
        Math.abs(bal.Im) < 1e-9 && K.near(bal.Is, 1.8, 1e-9) && K.near(sn.Vleft, 5, 1e-9) && K.near(sn.Vright, 7, 1e-9) && K.near(sn.Im, 2, 1e-9) && K.near(sn._sol.TL, 7, 1e-9);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.E1) return;
    ['E1', 'E2', 'RL', 'BR'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    var on = ['both', 'only1', 'only2', 'none'].indexOf(state.on) >= 0 ? state.on : 'both';
    C.on.set(on, true);
    var f = onFlags({ on: on });
    MORPH = [f[0] ? 1 : 0, f[1] ? 1 : 0];
    lastOn = on;
    C.which.set(state.which === 'equiv' ? 'equiv' : 'real', true);
    C.stage.set(STAGES.indexOf(state.stage) >= 0 ? state.stage : 'bridge', true);
    crop = null; scaleStep = -1;
  }

  return { mount: mount, show: show };
})();
