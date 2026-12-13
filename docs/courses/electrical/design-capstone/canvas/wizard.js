/* ===== The design wizard: Module 16's core canvas (Engineering design and capstone), lessons i1, i2, i4 and i6 =====
   One small workshop on a 400 V three-phase supply, followed from brief to handover: its load schedule, the design chain
   of one circuit (Ib ≤ In ≤ Iz, derating, voltage drop, fault heat, discrimination), the test sequence (dead tests before
   live tests, with a padlock on the supply switch between them), the capstone's milestone checklist, and the earth fault
   loop worked by hand beside a model. Every table figure is a labelled example ("use your own tables"); no BS 7671 table
   is reproduced. I = P ÷ (√3 × V), Zs = Ze + (R1 + R2) and S = √(I²t) ÷ k are drawn as rules in one line, never as
   triangles; the VIR triangle appears only for I = V ÷ Zs in the 'loop' view. Five views (state key `view`):
   'schedule'   (i1, i6) the load schedule: a table with one row a load (lighting 2 kW, heaters 6 kW, hand tools on the
                sockets 8 kW, the compressor's 11 kW plate turned into 11 ÷ 0.88 = 12.5 kW drawn from the supply), each with
                its share running at once and the kW it adds; on the right, connected load and maximum demand as two bars
                on one kW scale (28.5 kW and 22.5 kW at a sockets' share of 0.25); under them the current per line,
                I = P ÷ (√3 × V) with the power factor taken as 1 (32.5 A). The 'share' slider sets the sockets' share.
   'chain'      (i2, i6) one circuit's design chain as six boxes down the picture, joined by a spine: 1 design current Ib,
                2 device In, 3 cable (Ca × Cg × Ci, the table figure It needed, the example cables as chips with the
                smallest that passes picked, Iz, and Ib ≤ In ≤ Iz with its values), 4 voltage drop (mV/A/m × Ib × length ÷
                1000 against a budget), 5 fault heat (S = √(I²t) ÷ k against the cable's protective core, the same size as
                its line cores), 6 discrimination (a sketch of two time-current curves, not makers' curves). Each box has a
                pass or fail mark: a fail is red; the marks turn green only when the whole chain passes ("whole chain
                passes" in the header). When the picked cable changes, boxes 3 to 6 light up in turn (rechecked).
                For the compressor circuit the header reads "example table figures" instead, and box 6 has no tick:
                the chain has no Zs box, and its discrimination sketch is not a checked pass (after i6's review).
                circuit 'submain' (default): Ib 32.5 A, a 40 A fuse, Ca 0.94, Cg from the 'cg' slider, Ci 1, example
                cables 10 mm² (57 A, 3.8 mV/A/m), 16 mm² (76 A, 2.4) and 25 mm² (96 A, 1.5), length from the 'len'
                slider, a 6 V budget (1.5% of 400 V), a 300 A fault cleared in 0.4 s, k = 115, rounded up to a standard
                size. The cable jumps to 16 mm² past about 49 m and to 25 mm² past about 77 m (Cg 0.8), and off 10 mm²
                below Cg 0.75 (30 m).
                circuit 'compressor': Ib 21 A (its plate's full-load current), a 25 A device made to ride through the
                start, Ca 0.94 alone (it runs alone), example cables 2.5 mm² (26 A: just short) and 4 mm² (35 A,
                9.5 mV/A/m), 15 m, the 14 V left for power circuits, the submain's drop added (2.3 V at 16 mm², 3.7 V at
                10 mm², from the 'sub' choice), the maker's I²t of 10,000 A²s, so S = 100 ÷ 115 = 0.87 mm² against 4 mm².
   'tests'      (i4, i6) one circuit drawn at the top (a board with its breaker, a cable of three separate wires L, N and
                cpc, a metal-clad socket), the handover pack beside it (certificate, test results, circuit chart, each
                ticking as its tests pass), and under it the tests as cards in order: the dead row (Inspect, Continuity,
                Insulation, Polarity), the supply switch with a padlock, and the live row (Ze and Zs, RCD, Functional,
                Handover). The lit card's meter clips onto the drawing: continuity (R1 + R2, L linked to the cpc at the
                board, read at the socket), insulation (500 V DC from L to the cpc, reads off the scale), polarity (the
                breaker ringed: it sits in L), Ze at the origin, and the line under the cards works
                Zs = Ze + (R1 + R2) = 0.35 + 0.48 = 0.83 Ω. The padlock opens only once continuity, insulation and
                polarity have passed. With the fault on, the cpc breaks halfway along and, beyond the break, a nicked L
                touches the socket's case: insulation still passes (its meter returns through the cpc, and the fault is
                beyond the break); continuity first reads open and the padlock stays shut; skip continuity and nothing
                warns you, the supply goes on, and the case is live with the breaker holding (red).
                circuit 'compressor' (always a plan): the compressor circuit (workshop board, 4 mm² for 15 m, a local isolator,
                the motor), every card showing the reading the design predicts: R1 + R2 0.13 Ω, Zs 0.35 + 0.0645 + 0.129
                = 0.54 Ω (0.58 Ω with the 10 mm² submain).
                The board's "supply off" / "supply on" (plan: "board") label sits inside the board box, clear of its
                bottom edge and the cpc terminal (box 140 tall, label at y 162; after i4's review).
   'milestones' (i6) seven milestone cards down the picture: Specification, Load schedule, Calculation pack, Protection,
                Simulation, Test plan, Handover, each with its key figures and a green tick once it passes. Protection
                reads "fault heat 0.87 mm² ≤ 4 mm² · Zs 0.54 Ω cold, check hot": the expected Zs is the cold figure, still
                to be worked hot against the device's limit, so its tick is never a Zs pass (after i6's review). The 'sub'
                choice picks the submain's cable, 10 or 16 mm²: change it and every tick from the calculation pack down
                clears, then each card rechecks in turn, top to bottom, and ticks again (about 0.6 s apart). At 10 mm²:
                drop 3.7 V, Zs 0.58 Ω, fault current 230 ÷ 0.5822 = 395 A; at 16 mm²: 2.3 V, 0.54 Ω, 423 A. The
                specification and load schedule never reopen.
   'loop'       (i6) the earth fault loop at the compressor as a series circuit: a 230 V source, line to earth, through
                Ze 0.35 Ω, the submain's R1 + R2 (0.0645 Ω at 16 mm², 0.1032 Ω at 10 mm²) and the compressor cable's
                0.129 Ω, closed by a fault at the compressor; the VIR triangle with I covered (I = V ÷ R, here R is Zs);
                under it Zs added up, the fault current by hand and the model's answer side by side. With `netlist`, the
                nodes are numbered (1 to 4 round the top, 0 the earth path) and the loop's netlist is listed under it:
                V supply 1 0 230 V, R Ze 1 2, R submain 2 3, R compressor 3 4, R fault 4 0 0 Ω.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is made,
   so the ranges are set once per lesson here, each {min, max, step, value}:
     share   the sockets' share running at once (default 0 to 1 in 0.05 steps, opening on 0.25)
     len     the submain's run length in m (default 10 to 120 in 5 m steps, opening on 30)
     cg      the grouping factor Cg (default 0.5 to 1 in 0.05 steps, opening on 0.8)
     r12     the socket circuit's R1 + R2 reading in Ω (default 0.1 to 1.5 in 0.01 steps, opening on 0.48)
   and:
     view    the view for every step that does not name one (default 'schedule')
     sub     the submain's cable on the 'sub' choice when the lesson opens, 10 or 16 (default 10)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'schedule' | 'chain' | 'tests' | 'milestones' | 'loop' (default LESSON.view)
     share, len, cg, r12, sub   set those controls on entering the step (left out: kept as they were)
     controls   what Dan may use on this step (two sliders at most): any of 'share', 'len', 'cg', 'r12' (sliders),
                'sub' (the submain cable choice, 10 or 16 mm²), 'fault' (the Fault switch: a broken cpc), 'order'
                (Test order: Continuity first or Skip continuity), 'next' (a Next test button that lights the next card;
                at the end it reads Start again). Default none. A slider whose quantity is asked hides until answered.
     ask        what the open question asks; its place shows "?" and nothing else gives it away (no working line):
                schedule: 'P1' (the compressor's input; its plate line keeps 11 kW and 0.88 only) | 'cl' (connected
                load) | 'md' (maximum demand; the adds column empties) | 'I' (the current per line) | 'adds' (the
                sockets' row adds). Every ask hides the bars' values and the current that would give it away.
                chain: 'In' | 'need' (the table figure It needed) | 'Iz' | 'cable' (which cable is picked) | 'vd' (the
                drop) | 'S' (the fault heat size) | 'pass' or 'link' (every mark and the verdict hide). Boxes after the
                asked one show their titles only. Ask 'vd' or 'S' with `cable` pinned, so the pick gives nothing away.
                tests: 'order' (the second and third dead cards' names) | 'next' (the card after the lit one) | 'R12'
                (the continuity reading) | 'ins' (the insulation result) | 'lock' (the padlock, and the live cards'
                locks) | 'Zs' (the Zs card; the line under the cards keeps the rule only) | 'case' (the live case warning)
                milestones: 'md' | 'vd' (the submain's drop) | 'Zs' | 'If' (the fault current, hand and model) | 'S' |
                'save' (the £726) | 'reopen' (every card's tick shows "?", all seven, so the marks never show which
                reopen; after i6's review)
                loop: 'Zs' | 'If'
     focus      a box, row or card to outline in navy: chain 1 to 6; schedule 'light' | 'heat' | 'sock' | 'comp';
                milestones 1 to 7
     ---- schedule ----
     parts      what shows besides the loads and their kW: any of 'share' (the share and adds columns), 'md' (the
                maximum demand bar), 'current' (the current per line) (default all three)
     plate      true: the compressor listed at its 11 kW plate figure, with a red note that the plate is the shaft's
                output (the common mistake); the totals follow it (27 kW and 21 kW)
     own        true: a note under the compressor's row that its own circuit is still sized for the full 12.5 kW
    noinput    true: the compressor's input is not listed yet: its kW and adds read "—", its plate line reads "plate
               11 kW, efficiency 0.88", and the bars carry no values (no scale is drawn, so a bar's height gives no
               figure). For an opening step that comes before the plate question (i1, after review: a card may not
               open on a quiz, because no control would be in reach when the page opens)
     ---- chain ----
     circuit    'submain' (default) | 'compressor'
     cable      pin the cable (10, 16 or 25; compressor 2.5 or 4): the chain checks that cable, and a link it fails is
                red (60 m on 10 mm²: 7.4 V, over the 6 V budget). Left out: the smallest cable that passes is picked.
     upto       show boxes 1 to upto only (default 6)
     ---- tests ----
     circuit    'socket' (default) | 'compressor' (drawn as the test plan: plan is implied)
     at         the lit card on entering the step: 'inspect' (default) | 'continuity' | 'insulation' | 'polarity' |
                'switch' | 'zs' | 'rcd' | 'functional' | 'handover'. Cards before it show their results; it shows its
                meter. A shut padlock stops the sequence at 'switch'; the live case stops it at 'zs'.
     fault      true | false: set the Fault switch on entering the step (default false)
     skip       true: set Test order to Skip continuity on entering the step (default Continuity first)
     plan       true: no card lit and no meter; every card shows the reading the design predicts (the test plan)
     ---- loop ----
     netlist    true: the nodes numbered and the loop's netlist listed under the answers
     ---- milestones ----
     upto       milestones 1 to upto ticked (default 7); the next one is outlined as the one in hand (its figures
                shown, no tick yet) and those after it read "to come"
   Every number on the canvas is a control, an example value from the lessons, or worked by a rule the lessons show.
   The figure is cropped to what it draws on each step.
*/
const CANVAS = (function () {
  // ---- constants: every number is an example from the lessons, or worked from them ----
  var VLL = 400, VLE = 230, SQ3 = Math.sqrt(3);
  var LOADS = [
    { id: 'light', name: 'Lighting', kW: 2 },
    { id: 'heat', name: 'Heaters', kW: 6 },
    { id: 'sock', name: 'Sockets: hand tools', kW: 8, slider: true },
    { id: 'comp', name: 'Compressor', plate: 11, eff: 0.88 },
  ];
  var KCU = 115;                 // k for a copper core in a PVC cable (check it in your own tables)
  var RHO = 0.0172;              // copper's resistivity in Ω·mm²/m, at 20 °C
  var ZE = 0.35;                 // Ze at the main board, an example
  var SUBLEN = 30, SUBIB = 32.5; // the submain's length in m and its design current in A
  var SUBMV = { 10: 3.8, 16: 2.4 };   // example mV/A/m of the two submain cables
  var COMPLEN = 15, COMPS = 4;   // the compressor cable: 15 m of 4 mm²
  var STD = [1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95];
  var HOURS = 2000, PRICE = 0.25, YEARS = 40, ILOSS = 25;   // i5's lifetime loss: 2,000 h a year, 25p a kWh, 40 years, 25 A
  var CIRC = {
    submain: { title: 'Submain: main board to workshop board', Ib: SUBIB, IbNote: 'the maximum demand', In: 40, InNote: 'next fuse size above Ib',
      Ca: 0.94, Ci: 1, cg: true, cables: [{ S: 10, It: 57, mv: 3.8 }, { S: 16, It: 76, mv: 2.4 }, { S: 25, It: 96, mv: 1.5 }],
      budget: 6, budgetNote: '1.5% of 400 V', fault: { I: 300, t: 0.4 }, round: true, down: 'final', up: '40 A fuse' },
    compressor: { title: 'Compressor circuit from the workshop board', Ib: 21, IbNote: 'its plate full-load current', In: 25, InNote: 'rides through the start',
      Ca: 0.94, Ci: 1, cg: false, cables: [{ S: 2.5, It: 26, mv: null }, { S: 4, It: 35, mv: 9.5 }], len: COMPLEN,
      budget: 14, budgetNote: 'left for power circuits', fault: { I2t: 10000 }, round: false, down: '25 A', up: '40 A fuse', addSub: true },
  };
  var TESTS = [
    { id: 'inspect', name: 'Inspect' }, { id: 'continuity', name: 'Continuity' }, { id: 'insulation', name: 'Insulation' }, { id: 'polarity', name: 'Polarity' },
    { id: 'switch', name: 'Switch on' },
    { id: 'zs', name: 'Ze and Zs' }, { id: 'rcd', name: 'RCD' }, { id: 'functional', name: 'Functional' }, { id: 'handover', name: 'Handover' },
  ];
  var TI = {}; TESTS.forEach(function (t, i) { TI[t.id] = i; });
  var YL = 74, YN = 104, YE = 134, MY = 196;   // the test drawing: the L, N and cpc wires, and the meters' row

  var cfg, card, svg, last = null, crop = null, anim = null;
  var C = {};
  var tcur = 0, tstart = 0;                  // the lit test card, and where this step started it
  var pulse = null, lastPick = null;         // the chain's recheck cascade, and the cable it last picked
  var recheck = null, lastSub = null;        // the milestones' recheck cascade (seconds since the change), the last submain

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function niceUp(x) { if (!(x > 0)) return 1; var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 1.5 ? 1.5 : m <= 2 ? 2 : m <= 3 ? 3 : m <= 4 ? 4 : m <= 5 ? 5 : 10) * e; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  // Numbers as the canvas writes them: d decimals, trailing zeros dropped unless keep, thousands with commas.
  function nf(v, d, keep) {
    if (!isFinite(v)) return '—';
    var s = K.fmt(v, { decimals: d == null ? 2 : d });
    if (!keep && s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  }
  function stdUp(s) { for (var i = 0; i < STD.length; i++) if (STD[i] >= s - 1e-9) return STD[i]; return STD[STD.length - 1]; }

  // ---- the models (pure) ----
  function schedOf(share, plate) {
    var rows = LOADS.map(function (L) {
      var kW = L.plate ? (plate ? L.plate : L.plate / L.eff) : L.kW, sh = L.slider ? share : 1;
      return { id: L.id, name: L.name, kW: kW, share: sh, adds: kW * sh };
    });
    var cl = 0, md = 0;
    rows.forEach(function (r) { cl += r.kW; md += r.adds; });
    return { rows: rows, cl: cl, md: md, I: md * 1000 / (SQ3 * VLL) };
  }
  function subDrop(sub) { return (SUBMV[sub] || SUBMV[10]) * SUBIB * SUBLEN / 1000; }
  function subR12(sub) { return 2 * RHO * SUBLEN / (+sub || 10); }
  var COMPR12 = 2 * RHO * COMPLEN / COMPS;
  function lossW(S, I) { return 3 * I * I * RHO * SUBLEN / S; }
  function lifeCost(W) { return W * HOURS * YEARS / 1000 * PRICE; }
  function chainOf(name, len, cg, pin, sub) {
    var c = CIRC[name] || CIRC.submain, L = c.cg ? len : c.len, G = c.cg ? cg : 1, f = c.Ca * G * c.Ci, need = c.In / f;
    var cands = c.cables.map(function (k) {
      var Iz = k.It * f, okI = Iz >= c.In - 1e-9, vd = k.mv != null ? k.mv * c.Ib * L / 1000 : NaN, okV = isFinite(vd) && vd <= c.budget + 1e-9;
      return { S: k.S, It: k.It, mv: k.mv, Iz: Iz, okI: okI, vd: vd, okV: okV, ok: okI && okV };
    });
    var pick = null, pinned = false;
    if (pin != null) cands.forEach(function (k) { if (k.S === +pin) { pick = k; pinned = true; } });
    if (!pick) for (var i = 0; i < cands.length; i++) if (cands[i].ok) { pick = cands[i]; break; }
    var root = c.fault.I2t != null ? Math.sqrt(c.fault.I2t) : Math.sqrt(c.fault.I * c.fault.I * c.fault.t);
    var Smin = root / KCU, Sneed = c.round ? stdUp(Smin) : Smin;
    var links = [true, c.In >= c.Ib, !!pick && pick.okI, !!pick && pick.okV, !!pick && pick.S >= Sneed - 1e-9, true];
    var failAt = 0; for (var j = 0; j < links.length; j++) if (!links[j]) { failAt = j + 1; break; }
    return { c: c, L: L, G: G, f: f, need: need, cands: cands, pick: pick, pinned: pinned, root: root, Smin: Smin, Sneed: Sneed,
      links: links, failAt: failAt, pass: !failAt, subVd: c.addSub ? subDrop(sub) : 0 };
  }
  function testsOf(circuit, fault, skip, r12, sub) {
    var comp = circuit === 'compressor', R = comp ? COMPR12 : r12, out = comp ? ZE + subR12(sub) : ZE, zs = out + R;
    var cont = skip ? 'skip' : fault ? 'fail' : 'pass', deadOk = cont !== 'fail', danger = !!fault && !!skip;
    return { comp: comp, r12: R, outside: out, zs: zs, cont: cont, deadOk: deadOk, danger: danger, allOk: deadOk && !danger,
      limit: !deadOk ? TI['switch'] : danger ? TI.zs : TESTS.length - 1 };
  }
  function milesOf(sub) {
    var sc = schedOf(0.25, false), s16 = +sub === 16, R1 = subR12(sub), zs = ZE + R1 + COMPR12;
    return { cl: sc.cl, md: sc.md, I: sc.I, sub: s16 ? 16 : 10, vd: subDrop(sub), comp: chainOf('compressor', 0, 1, null, sub),
      S: Math.sqrt(10000) / KCU, subR12: R1, zs: zs, If: VLE / zs, save: lifeCost(lossW(10, ILOSS)) - lifeCost(lossW(16, ILOSS)) };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function tx(g, x, y, cls, s, anchor) { return add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, s); }
  function askTag(g, x, y, w, s, h) {
    h = h || 28;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 7 });
    tx(g, x, y + 7, 'q', s || '?', 'middle');
  }
  // A pass mark (a tick) or a fail mark (a cross), centred on (x, y).
  function mark(g, x, y, ok, cls) {
    if (ok) add(g, 'path', { class: 'mk' + (cls ? ' ' + cls : ''), d: 'M' + (x - 7) + ' ' + y + 'l5 6l10 -12' });
    else add(g, 'path', { class: 'mk warn', d: 'M' + (x - 6) + ' ' + (y - 6) + 'l12 12M' + (x + 6) + ' ' + (y - 6) + 'l-12 12' });
  }
  function display(g, x, y, w, s, warn) {
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: r1(y - 17), width: w, height: 34, rx: 6 });
    tx(g, x, y + 6, warn ? 'rdw' : 'rd', s, 'middle');
  }
  function meterAt(g, x, y, letter) {
    add(g, 'circle', { class: 'meter', cx: x, cy: y, r: 17 });
    tx(g, x, y + 6, 'let', letter, 'middle');
  }
  function dot(g, x, y) { add(g, 'circle', { class: 'node', cx: x, cy: y, r: 3.6 }); }

  // ---- the state ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { var v = s.view || cfg.view; return ['schedule', 'chain', 'tests', 'milestones', 'loop'].indexOf(v) >= 0 ? v : 'schedule'; }

  // ==== the load schedule ====
  function drawSchedule(L, s, p, ask) {
    var sc = schedOf(p.share, !!s.plate), parts = Array.isArray(s.parts) ? s.parts : ['share', 'md', 'current'];
    var showShare = parts.indexOf('share') >= 0, showMd = parts.indexOf('md') >= 0, showI = parts.indexOf('current') >= 0;
    // What an open question hides: a bar whose value gives the answer away, and the current under them.
    var hideCL = ask === 'cl' || ask === 'P1', hideMD = /^(P1|cl|md|adds)$/.test(ask), hideBars = hideMD, live = (s.controls || []).indexOf('share') >= 0;
    var noIn = !!s.noinput && !s.plate;     // the compressor's input not given yet: no kW, no adds, no bar values
    var XN = 12, XK = 212, XS = 282, XA = 356;
    tx(L.labels, 8, 20, 'th', 'Workshop load schedule · 400 V three-phase');
    tx(L.labels, XN, 54, 'tm', 'load');
    tx(L.labels, XK, 54, 'tm', 'kW', 'end');
    if (showShare) { tx(L.labels, XS, 54, 'tm', 'share', 'end'); tx(L.labels, XA, 54, 'tm', 'adds kW', 'end'); }
    add(L.back, 'line', { class: 'rule', x1: 8, y1: 64, x2: 362, y2: 64 });
    var y = 92;
    sc.rows.forEach(function (r) {
      var comp = r.id === 'comp', h = comp ? 54 + (s.own ? 22 : 0) : 32;
      if ((r.id === 'sock' && live) || s.focus === r.id) add(L.back, 'rect', { class: 'band', x: 4, y: y - 22, width: 362, height: comp ? h - 2 : 32, rx: 6 });
      tx(L.labels, XN, y, 't', r.name);
      if (comp && ask === 'P1') askTag(L.labels, XK - 22, y - 6, 48, '?');
      else if (comp && noIn) tx(L.labels, XK, y, 'tm', '—', 'end');
      else tx(L.labels, XK, y, 'tb', nf(r.kW, 2));
      if (showShare) {
        tx(L.labels, XS, y, 't', nf(r.share, 2, r.id === 'sock'), 'end');
        if ((ask === 'adds' && r.id === 'sock')) askTag(L.labels, XA - 22, y - 6, 48, '?');
        else if (comp && noIn) tx(L.labels, XA, y, 'tm', '—', 'end');
        else if (ask !== 'md' && !(comp && ask === 'P1')) tx(L.labels, XA, y, 'tb', nf(r.adds, 2), 'end');
      }
      if (comp) {
        if (s.plate) tx(L.labels, XN, y + 24, 'tw', 'plate figure: the shaft\'s output, too low');
        else tx(L.labels, XN, y + 24, 'tm', ask === 'P1' || noIn ? 'plate 11 kW, efficiency 0.88' : 'plate 11 kW ÷ 0.88 efficiency');
        if (s.own) tx(L.labels, XN, y + 46, 'tn', 'its own circuit: sized for the full ' + nf(r.kW, 2) + ' kW');
      }
      y += h;
    });
    var tableEnd = y - 22;

    // The two bars on one kW scale.
    var top = niceUp(schedOf(1, !!s.plate).cl), Yb = 258, Yt = 92, H = Yb - Yt, sy = function (v) { return Yb - H * Math.min(v, top) / top; };
    var bars = [{ x: 394, v: sc.cl, l1: 'connected', l2: 'load', cls: 'bar3', hide: hideCL, q: ask === 'cl' }];
    if (showMd) bars.push({ x: 478, v: sc.md, l1: 'maximum', l2: 'demand', cls: 'bar', hide: hideMD, q: ask === 'md' });
    add(L.back, 'line', { class: 'axis', x1: 382, y1: Yb, x2: 548, y2: Yb });
    bars.forEach(function (b) {
      if (b.hide) {
        add(L.back, 'rect', { class: 'slot', x: b.x, y: Yt, width: 60, height: H });
        if (b.q) askTag(L.labels, b.x + 30, Yt + H / 2, 48, '?');
      } else {
        add(L.parts, 'rect', { class: b.cls, x: b.x, y: r1(sy(b.v)), width: 60, height: r1(Yb - sy(b.v)) });
        if (!noIn) tx(L.labels, b.x + 30, sy(b.v) - 10, 'tb', nf(b.v, 2) + ' kW', 'middle');   // no scale is drawn, so a bar with no value gives no figure
      }
      tx(L.labels, b.x + 30, Yb + 24, 'tm', b.l1, 'middle');
      tx(L.labels, b.x + 30, Yb + 44, 'tm', b.l2, 'middle');
    });

    // The current per line.
    var yc = Math.max(tableEnd, Yb + 44) + 36;
    if (showI && showMd) {
      tx(L.labels, 8, yc, 'ta', 'current per line, I = P ÷ (√3 × V), power factor 1');
      if (ask === 'I') { tx(L.labels, 8, yc + 28, 'tb', 'I = '); askTag(L.labels, 62, yc + 22, 48, '?'); }
      else if (hideBars || ask === 'md' || noIn) tx(L.labels, 8, yc + 28, 'tm', noIn ? 'shown once the compressor is listed' : 'shown once you answer');
      else tx(L.labels, 8, yc + 28, 'tb', nf(sc.md * 1000, 0) + ' W ÷ (√3 × 400 V) = ' + nf(sc.I, 1, true) + ' A');
    }
    return 'A load schedule for a workshop on 400 V three-phase: lighting 2 kW, heaters 6 kW, hand tools on the sockets 8 kW at a share of ' +
      nf(p.share, 2) + ', a compressor of 11 kW at its shaft' + (s.plate ? ', listed at that plate figure.' : noIn ? ', its efficiency 0.88; its input is not listed yet.' : ', drawing 12.5 kW from the supply.') +
      (noIn ? ' The bars show no values yet.' : hideBars ? ' The totals are hidden until you answer.' : ' Connected load ' + nf(sc.cl, 2) + ' kW' + (showMd ? ', maximum demand ' + nf(sc.md, 2) + ' kW' + (showI && ask !== 'I' ? ', ' + nf(sc.I, 1) + ' A per line.' : '.') : '.'));
  }

  // ==== the design chain ====
  function chainBox(L, y, h, k, cls) {
    add(L.back, 'rect', { class: 'cbox' + (cls ? ' ' + cls : ''), x: 8, y: y, width: 544, height: h, rx: 8 });
    add(L.parts, 'circle', { class: 'badge', cx: 27, cy: y + 18, r: 12 });
    tx(L.labels, 27, y + 24, 'bnum', String(k), 'middle');
  }
  function drawChain(L, s, p, ask) {
    var name = s.circuit === 'compressor' ? 'compressor' : 'submain';
    var ch = chainOf(name, p.len, p.cg, s.cable, p.sub), c = ch.c, pk = ch.pick;
    var askBox = { In: 2, need: 3, Iz: 3, cable: 3, vd: 4, S: 5 }[ask] || 0, allMarks = ask === 'pass' || ask === 'link';
    var upto = s.upto ? Math.max(1, Math.min(6, +s.upto)) : 6;
    var hideFrom = askBox ? askBox + 1 : 99;        // boxes after the asked one show their titles only
    var green = ch.pass && !askBox && !allMarks && upto === 6;
    var mk = function (k, ok, y) { if (allMarks || (askBox && k >= askBox)) return; mark(L.marks, 536, y, ok, green ? 'good' : ''); };
    var cls = function (k) { var x = []; if (+s.focus === k) x.push('focus'); if (!allMarks && !(askBox && k >= askBox) && !ch.links[k - 1] && (k < 3 || ch.pick || k === 3)) x.push('fail'); if (pulse && pulse.on(k)) x.push('pulse'); return x.join(' '); };
    var gap = 8, y = 32, tops = [], hs = [36, 36, 102, 80, 58, 78];
    // The header and the verdict.
    tx(L.labels, 8, 20, 'th', c.title);
    if (!askBox && !allMarks && upto === 6) {
      if (ch.pass && name === 'compressor') tx(L.labels, 548, 20, 'tm', 'example table figures', 'end');   // no Zs box, and box 6 is a sketch
      else if (ch.pass) {
        var vt = tx(L.labels, 548, 20, 'tg', 'whole chain passes', 'end'), vw = 0;
        try { vw = vt.getComputedTextLength(); } catch (e) { vw = 0; }
        mark(L.marks, 548 - (vw > 0 ? vw : 150) - 16, 14, true, 'good');
      }
      else tx(L.labels, 548, 20, 'tw', 'fails at link ' + ch.failAt, 'end');
    }
    for (var k = 1; k <= upto; k++) { tops.push(y); y += hs[k - 1] + gap; }
    // The spine joining the badges, between them so it crosses no number.
    for (var j = 0; j < tops.length - 1; j++) add(L.back, 'line', { class: 'spine', x1: 27, y1: tops[j] + 30, x2: 27, y2: tops[j + 1] + 6 });
    var hush = function (k) { return k >= hideFrom; };
    var Lt = function (k, title) { tx(L.labels, 48, tops[k - 1] + 24, 'tb', title); };
    var R = function (k, cl, s2) { tx(L.labels, 520, tops[k - 1] + 24, cl, s2, 'end'); };

    // 1. Design current.
    chainBox(L, tops[0], hs[0], 1, cls(1)); Lt(1, 'Design current');
    tx(L.labels, 206, tops[0] + 24, 'tb', 'Ib = ' + nf(c.Ib, 1) + ' A'); R(1, 'tm', c.IbNote); mk(1, true, tops[0] + 18);
    // 2. Device.
    if (upto >= 2) {
      chainBox(L, tops[1], hs[1], 2, cls(2)); Lt(2, 'Device');
      if (ask === 'In') { tx(L.labels, 206, tops[1] + 24, 'tb', 'In = '); askTag(L.labels, 268, tops[1] + 18, 48, '?'); }
      else { tx(L.labels, 206, tops[1] + 24, 'tb', 'In = ' + c.In + ' A'); R(2, 'tm', c.InNote); }
      mk(2, ch.links[1], tops[1] + 18);
    }
    // 3. Cable: the factors, the table figure needed, the example cables, Iz and Ib ≤ In ≤ Iz.
    if (upto >= 3) {
      var t3 = tops[2];
      chainBox(L, t3, hs[2], 3, cls(3)); Lt(3, 'Cable');
      var fac = c.cg ? nf(c.Ca, 2, true) + ' × ' + nf(ch.G, 2, true) + ' × ' + nf(c.Ci, 0) : nf(c.Ca, 2, true) + ', runs alone';
      if (ask === 'need') { tx(L.labels, 48, t3 + 48, 't', 'It ≥ ' + c.In + ' ÷ (' + fac + ') ='); askTag(L.labels, 360, t3 + 42, 48, '?'); }
      else tx(L.labels, 48, t3 + 48, 't', 'It ≥ ' + c.In + ' ÷ ' + (c.cg ? '(' + fac + ')' : nf(c.Ca, 2, true)) + ' = ' + nf(ch.need, 1, true) + ' A');
      var hideCable = ask === 'need' || ask === 'cable' || ask === 'Iz';
      // The example cables, as chips: the picked one outlined, the smaller ones it passed over marked why.
      var cx0 = 48, cw = 128;
      ch.cands.forEach(function (k2, n) {
        var x = cx0 + n * (cw + 8), picked = !hideCable && pk && k2.S === pk.S, failChip = picked && !k2.ok && ch.pinned && !allMarks;
        add(L.parts, 'rect', { class: 'chip' + (picked ? ' pick' : '') + (failChip ? ' fail' : ''), x: x, y: t3 + 58, width: cw, height: 28, rx: 6 });
        tx(L.labels, x + cw / 2, t3 + 78, picked ? 'tb' : 't', nf(k2.S, 1) + ' mm² · ' + k2.It + ' A', 'middle');
      });
      if (!hideCable && pk) {
        var why = '';
        if (!ch.pinned) ch.cands.forEach(function (k2) { if (k2.S < pk.S && !why) why = nf(k2.S, 1) + ' mm² ' + (!k2.okI ? 'too small' : 'drop too big'); });
        else why = 'pinned to ' + nf(pk.S, 1) + ' mm²';
        var x4 = cx0 + ch.cands.length * (cw + 8);
        if (why && x4 + 100 < 552) tx(L.labels, 548, t3 + 78, 'tm', why, 'end');
        // Ib ≤ In ≤ Iz with its values, and Iz worked.
        R(3, 'tb', 'Iz = ' + pk.It + ' × ' + nf(ch.f, 3) + ' = ' + nf(pk.Iz, 1, true) + ' A');
        tx(L.labels, 548, t3 + 48, pk.okI ? 'tn' : 'tw', nf(c.Ib, 1) + ' ≤ ' + c.In + ' ≤ ' + nf(pk.Iz, 1, true) + (pk.okI ? '' : ': fails'), 'end');
        mk(3, ch.links[2], t3 + 18);
      } else if (!hideCable && !pk) {
        R(3, 'tw', 'no cable in the list passes');
        mk(3, false, t3 + 18);
      } else if (ask === 'Iz') { tx(L.labels, 330, t3 + 24, 'tb', 'Iz ='); askTag(L.labels, 400, t3 + 18, 48, '?'); }
      else if (ask === 'cable') askTag(L.labels, 470, t3 + 18, 60, '?');
    }
    // 4. Voltage drop.
    if (upto >= 4) {
      var t4 = tops[3];
      chainBox(L, t4, hs[3], 4, cls(4)); Lt(4, 'Voltage drop');
      if (!hush(4)) {
        R(4, 'tm', 'budget ' + c.budget + ' V: ' + c.budgetNote);
        if (!pk) tx(L.labels, 48, t4 + 48, 'tm', 'not checked: no cable yet');
        else if (!isFinite(pk.vd)) tx(L.labels, 48, t4 + 48, 'tm', 'no example drop figure for ' + nf(pk.S, 1) + ' mm²');
        else if (ask === 'vd') { tx(L.labels, 48, t4 + 48, 't', pk.mv + ' mV/A/m × ' + nf(c.Ib, 1) + ' A × ' + ch.L + ' m ÷ 1000 ='); askTag(L.labels, 430, t4 + 42, 48, '?'); }
        else {
          tx(L.labels, 48, t4 + 48, pk.okV ? 't' : 'tw', pk.mv + ' mV/A/m × ' + nf(c.Ib, 1) + ' A × ' + ch.L + ' m ÷ 1000 = ' + nf(pk.vd, 1, true) + ' V');
          if (c.addSub) tx(L.labels, 48, t4 + 70, 'tn', 'with the submain\'s ' + nf(ch.subVd, 1, true) + ' V: ' + nf(pk.vd + ch.subVd, 1, true) + ' V in all');
          else if (!ch.pinned) {
            // A smaller cable that carried the current but dropped too much: why the pick jumped.
            var over = null; ch.cands.forEach(function (k2) { if (k2.S < pk.S && k2.okI && !k2.okV && !over) over = k2; });
            if (over) tx(L.labels, 48, t4 + 70, 'tm', nf(over.S, 1) + ' mm² would drop ' + nf(over.vd, 1, true) + ' V: over the budget');
          }
          mk(4, ch.links[3], t4 + 18);
        }
      }
    }
    // 5. Fault heat: S = √(I²t) ÷ k against the protective core.
    if (upto >= 5) {
      var t5 = tops[4];
      chainBox(L, t5, hs[4], 5, cls(5)); Lt(5, 'Fault heat');
      if (!hush(5)) {
        var top5 = c.fault.I2t != null ? 'S = √' + nf(c.fault.I2t, 0) + ' ÷ ' + KCU : 'S = √(' + c.fault.I + ' × ' + c.fault.I + ' × ' + c.fault.t + ') ÷ ' + KCU;
        if (ask === 'S') { tx(L.labels, 48, t5 + 48, 't', top5 + ' ='); askTag(L.labels, c.fault.I2t != null ? 260 : 330, t5 + 42, 48, '?'); }
        else {
          tx(L.labels, 48, t5 + 48, 't', top5 + ' = ' + nf(ch.Smin, 2, true) + ' mm²');
          tx(L.labels, 548, t5 + 48, 'tm', c.fault.I2t != null ? 'maker\'s I²t' : c.fault.I + ' A for ' + c.fault.t + ' s', 'end');
          if (pk) {
            R(5, ch.links[4] ? 'tb' : 'tw', 'needs ' + nf(ch.Sneed, 2) + ' mm², cpc ' + nf(pk.S, 1) + ' mm²');
            mk(5, ch.links[4], t5 + 18);
          }
        }
      }
    }
    // 6. Discrimination: a sketch of two time-current curves, the upstream one above and to the right.
    if (upto >= 6) {
      var t6 = tops[5];
      chainBox(L, t6, hs[5], 6, cls(6)); Lt(6, 'Discrimination');
      if (!hush(6)) {
        tx(L.labels, 48, t6 + 48, 't', 'only the nearest device opens');
        tx(L.labels, 48, t6 + 70, 'tm', 'sketch: check makers\' curves');
        var gx0 = 334, gy0 = t6 + 8, gy1 = t6 + 70;
        add(L.back, 'path', { class: 'axis', d: 'M' + gx0 + ' ' + gy0 + 'V' + gy1 + 'H' + 532 });
        add(L.parts, 'path', { class: 'curve1', d: 'M' + (gx0 + 8) + ' ' + (gy0 + 4) + 'C' + (gx0 + 14) + ' ' + (gy0 + 40) + ' ' + (gx0 + 30) + ' ' + (gy1 - 10) + ' ' + (gx0 + 70) + ' ' + (gy1 - 4) });
        add(L.parts, 'path', { class: 'curve2', d: 'M' + (gx0 + 70) + ' ' + (gy0 + 2) + 'C' + (gx0 + 80) + ' ' + (gy0 + 34) + ' ' + (gx0 + 100) + ' ' + (gy1 - 14) + ' ' + (gx0 + 160) + ' ' + (gy1 - 6) });
        tx(L.labels, gx0 - 6, gy0 + 16, 'c1', c.down, 'end');
        tx(L.labels, gx0 + 92, gy0 + 20, 'c2', c.up);
        if (name !== 'compressor') mk(6, true, t6 + 18);   // the compressor's pair is not checked here: no tick
      }
    }
    if (ask === 'cable' || ask === 'need' || ask === 'Iz') { /* the pick and every box after it wait for the answer */ }
    return 'The design chain for the ' + (name === 'compressor' ? 'compressor circuit' : 'submain') + ': design current ' + nf(c.Ib, 1) + ' A, device ' + c.In + ' A' +
      (askBox || allMarks ? '; the rest is hidden until you answer.' : pk ? ', cable ' + nf(pk.S, 1) + ' mm² with Iz ' + nf(pk.Iz, 1) + ' A' + (isFinite(pk.vd) ? ', voltage drop ' + nf(pk.vd, 1) + ' V against ' + c.budget + ' V' : '') + ', fault heat needs ' + nf(ch.Sneed, 2) + ' mm². ' + (ch.pass ? (name === 'compressor' ? 'Boxes 1 to 5 pass on example table figures; discrimination is a sketch, to check on the makers\' curves.' : 'The whole chain passes.') : 'It fails at link ' + ch.failAt + '.') : ', and no cable in the list passes.');
  }

  // ==== the test sequence ====
  function drawCircuit(L, s, t, i, ask, plan) {
    var comp = t.comp, yL = YL, yN = YN, yE = YE, xb0 = 12, xb1 = 104, xs0 = 300, xs1 = 372;
    var on = !plan && i >= TI['switch'] && t.deadOk, danger = t.danger && on && ask !== 'case';
    // The board.
    add(L.back, 'rect', { class: 'boardbox', x: xb0, y: 30, width: xb1 - xb0, height: 140, rx: 6 });
    tx(L.labels, (xb0 + xb1) / 2, 46, 'ta', comp ? 'workshop' : 'board', 'middle');
    tx(L.labels, (xb0 + xb1) / 2, 162, plan ? 'tm' : on ? 'tb' : 'tm', plan ? 'board' : on ? 'supply on' : 'supply off', 'middle');
    // The breaker in the line.
    add(L.parts, 'rect', { class: 'res', x: 50, y: yL - 9, width: 30, height: 18 });
    add(L.wires, 'line', { class: 'wire', x1: 34, y1: yL, x2: 50, y2: yL });
    add(L.wires, 'line', { class: 'wire', x1: 80, y1: yL, x2: xb1, y2: yL });
    add(L.parts, 'circle', { class: 'term', cx: 34, cy: yL, r: 4 });
    if (!plan && i === TI.polarity && ask !== 'next') add(L.marks, 'circle', { class: 'ring', cx: 65, cy: yL, r: 20 });
    if (comp) {
      // Three line conductors drawn as one line with three strokes (IEC), and the cpc; a local isolator; the motor.
      add(L.wires, 'line', { class: 'wire', x1: xb1, y1: yL, x2: 244, y2: yL });
      [0, 1, 2].forEach(function (n) { add(L.wires, 'line', { class: 'wire thin', x1: 150 + n * 8, y1: yL + 7, x2: 158 + n * 8, y2: yL - 7 }); });
      tx(L.labels, 116, yL - 12, 'tm', 'L1 L2 L3');
      add(L.wires, 'line', { class: 'wire', x1: 244, y1: yL, x2: 266, y2: yL - 14 });
      add(L.parts, 'circle', { class: 'term', cx: 244, cy: yL, r: 3.6 });
      add(L.parts, 'circle', { class: 'term', cx: 270, cy: yL, r: 3.6 });
      add(L.wires, 'line', { class: 'wire', x1: 270, y1: yL, x2: 306, y2: yL });
      tx(L.labels, 256, yL + 30, 'tm', 'isolator', 'middle');
      add(L.wires, 'line', { class: 'wire', x1: 34, y1: yE, x2: 338, y2: yE });
      add(L.parts, 'circle', { class: 'term', cx: 34, cy: yE, r: 4 });
      tx(L.labels, 116, yE - 10, 'tm', 'cpc');
      tx(L.labels, 176, 186, 't', '4 mm², 15 m', 'middle');
      add(L.parts, 'circle', { class: 'motor', cx: 338, cy: 104, r: 30 });
      tx(L.labels, 338, 111, 'tt', 'M', 'middle');
      add(L.wires, 'line', { class: 'wire', x1: 306, y1: yL, x2: 318, y2: 84 });
      tx(L.labels, 338, 158, 'tm', 'compressor', 'middle');
      return { on: on, danger: false };
    }
    add(L.wires, 'line', { class: 'wire', x1: xb1, y1: yL, x2: 322, y2: yL });
    add(L.wires, 'line', { class: 'wire', x1: 34, y1: yN, x2: 322, y2: yN });
    add(L.parts, 'circle', { class: 'term', cx: 34, cy: yN, r: 4 });
    // The cpc, broken halfway when the fault is on.
    var brk = !!t.fault;
    if (brk) {
      add(L.wires, 'line', { class: 'wire', x1: 34, y1: yE, x2: 196, y2: yE });
      add(L.wires, 'line', { class: 'wire', x1: 214, y1: yE, x2: 322, y2: yE });
      add(L.marks, 'path', { class: 'fault', d: 'M196 ' + (yE - 8) + 'V' + (yE + 8) + 'M214 ' + (yE - 8) + 'V' + (yE + 8) });
      tx(L.labels, 205, yE + 26, 'tw', 'cpc broken', 'middle');
    } else add(L.wires, 'line', { class: 'wire', x1: 34, y1: yE, x2: 322, y2: yE });
    add(L.parts, 'circle', { class: 'term', cx: 34, cy: yE, r: 4 });
    tx(L.labels, 118, yL - 9, 'tm', 'L');
    tx(L.labels, 118, yN - 9, 'tm', 'N');
    tx(L.labels, 118, yE - 9, 'tm', 'cpc');
    // The metal-clad socket: its earth terminal bonded to the case.
    add(L.back, 'rect', { class: 'case' + (danger ? ' live' : ''), x: xs0, y: 46, width: xs1 - xs0, height: 108, rx: 6 });
    [yL, yN, yE].forEach(function (yy) { add(L.parts, 'circle', { class: 'term', cx: 322, cy: yy, r: 4.4 }); });
    add(L.wires, 'line', { class: 'wire', x1: 326, y1: yE, x2: xs1, y2: yE });
    tx(L.labels, 344, yL + 6, 'tm', 'L');
    tx(L.labels, 344, yN + 6, 'tm', 'N');
    tx(L.labels, 330, 40, 'ta', 'metal-clad socket', 'middle');
    if (brk) {
      // Beyond the break, a nicked line core touches the case.
      add(L.marks, 'path', { class: 'fault', d: 'M288 ' + yL + 'l5 9l-6 4l13 10' });
      tx(L.labels, 284, yL - 10, 'tw', 'nick', 'end');
    }
    if (danger) tx(L.labels, 336, 176, 'tw', 'case live, breaker holds', 'middle');
    return { on: on, danger: danger };
  }
  function drawPack(L, t, i, ask, plan) {
    var x0 = 410;
    add(L.back, 'rect', { class: 'pbox', x: x0, y: 30, width: 142, height: 128, rx: 8 });
    tx(L.labels, x0 + 10, 52, 'th', 'handover pack');
    var got = {
      cert: !plan && i >= TI.handover && t.allOk,
      results: !plan && i >= TI.rcd && t.allOk,
      chart: !plan && i >= TI.functional && t.allOk,
    };
    [['cert', 'certificate'], ['results', 'test results'], ['chart', 'circuit chart']].forEach(function (it, n) {
      var y = 82 + n * 28;
      add(L.parts, 'rect', { class: 'pbox', x: x0 + 10, y: y - 13, width: 16, height: 16, rx: 3 });
      if (got[it[0]]) mark(L.marks, x0 + 18, y - 6, true, 'good');
      tx(L.labels, x0 + 34, y, 't', it[1]);
    });
  }
  function drawTests(L, s, p, ask) {
    var circuit = s.circuit === 'compressor' ? 'compressor' : 'socket', plan = !!s.plan || circuit === 'compressor';
    var t = testsOf(circuit, p.fault, p.order === 'skip', p.r12, p.sub);
    t.fault = !!p.fault && circuit === 'socket';
    var i = plan ? -1 : Math.min(tcur, t.limit);
    var st = drawCircuit(L, s, t, i, ask, plan);
    drawPack(L, t, i, ask, plan);
    // The meter on the lit card's test.
    if (!plan && i === TI.inspect) { add(L.back, 'rect', { class: 'look', x: 4, y: 22, width: 400, height: 154, rx: 10 }); tx(L.labels, 8, MY + 6, 'ta', 'look first, power off: cable, fittings, labels'); }
    if (!plan && i === TI.continuity && t.cont !== 'skip') {
      add(L.leads, 'path', { class: 'lead', d: 'M96 ' + YL + 'C118 ' + (YL + 16) + ' 118 ' + (YE - 16) + ' 96 ' + YE });
      dot(L.leads, 96, YL); dot(L.leads, 96, YE);
      tx(L.labels, 48, YE - 10, 'ta', 'link');
      add(L.leads, 'path', { class: 'lead', d: 'M314 ' + YL + 'H292V' + (MY - 20) + 'H326V' + (MY - 15) });
      add(L.leads, 'path', { class: 'lead', d: 'M314 ' + YE + 'H302V' + (MY - 26) + 'H346V' + (MY - 15) });
      dot(L.leads, 314, YL); dot(L.leads, 314, YE);
      meterAt(L.parts, 336, MY, 'Ω');
      if (ask === 'R12') askTag(L.labels, 240, MY, 96, '?', 32);
      else display(L.labels, 240, MY, 110, t.cont === 'fail' ? 'open' : nf(t.r12, 2, true) + ' Ω', t.cont === 'fail');
    }
    if (!plan && i === TI.insulation) {
      add(L.leads, 'path', { class: 'lead', d: 'M160 ' + YL + 'V' + (MY - 16) });
      add(L.leads, 'path', { class: 'lead', d: 'M136 ' + YE + 'V' + MY + 'H143' });
      dot(L.leads, 160, YL); dot(L.leads, 136, YE);
      meterAt(L.parts, 160, MY, 'MΩ');
      tx(L.labels, 124, MY + 6, 'ta', '500 V DC', 'end');
      if (ask === 'ins') askTag(L.labels, 262, MY, 96, '?', 32);
      else display(L.labels, 262, MY, 120, 'off scale');
    }
    if (!plan && i === TI.zs && !t.danger) {
      meterAt(L.parts, 34, MY, 'Ω');
      add(L.leads, 'path', { class: 'lead', d: 'M34 ' + (MY - 17) + 'V170' });
      display(L.labels, 132, MY, 140, 'Ze ' + nf(t.outside, 2, true) + ' Ω');
    }
    if (!plan && i === TI.rcd) {
      add(L.leads, 'path', { class: 'lead', d: 'M314 ' + YL + 'H292V' + (MY - 20) + 'H326V' + (MY - 19) });
      add(L.leads, 'path', { class: 'lead', d: 'M314 ' + YN + 'H302V' + (MY - 26) + 'H346V' + (MY - 19) });
      dot(L.leads, 314, YL); dot(L.leads, 314, YN);
      add(L.parts, 'rect', { class: 'meter', x: 312, y: MY - 19, width: 50, height: 34, rx: 8 });
      tx(L.parts, 337, MY + 5, 'let', 'RCD', 'middle');
      display(L.labels, 230, MY, 120, 'it trips');
    }

    // The cards: the dead row, the padlock, the live row.
    var Y1 = 226, Y2 = 342, CW = 128, CH = 50, xs = [8, 144, 280, 416];
    var resText = function (id) {
      if (plan) return { comp: t.comp, txt: { inspect: 'look first', continuity: 'expect ' + nf(t.r12, 2, true) + ' Ω', insulation: 'off scale', polarity: 'devices in L',
        zs: 'expect ' + nf(t.zs, 2, true) + ' Ω', rcd: t.comp ? 'if fitted' : 'it trips', functional: t.comp ? 'the isolator' : 'every switch', handover: 'the pack' }[id], ok: null };
      switch (id) {
        case 'inspect': return { txt: 'looks right', ok: true };
        case 'continuity': return t.cont === 'skip' ? { txt: 'skipped', ok: null } : t.cont === 'fail' ? { txt: 'open', ok: false } : { txt: nf(t.r12, 2, true) + ' Ω', ok: true };
        case 'insulation': return { txt: 'off scale', ok: true };
        case 'polarity': return { txt: 'breaker in L', ok: true };
        case 'zs': return t.danger ? { txt: 'open', ok: false } : { txt: 'Zs ' + nf(t.zs, 2, true) + ' Ω', ok: true };
        case 'rcd': return { txt: 'it trips', ok: true };
        case 'functional': return { txt: 'all work', ok: true };
        case 'handover': return { txt: 'pack filled', ok: true };
      }
      return { txt: '', ok: null };
    };
    var locked = !plan && !(i >= TI['switch'] && t.deadOk);
    var drawCard = function (n, x, y) {
      var tt = TESTS[n], lit = n === i, done = !plan && n < i, r = resText(tt.id), live = n > TI['switch'];
      var hideName = (ask === 'order' && (tt.id === 'continuity' || tt.id === 'insulation')) || (ask === 'next' && n === i + 1);
      var c = lit ? 'lit' : (done || lit) && r.ok === false ? 'fail' : (tt.id === 'continuity' && t.cont === 'skip' && done) ? 'wait' : '';
      if (ask === 'order' && (tt.id === 'continuity' || tt.id === 'insulation')) c = '';
      add(L.back, 'rect', { class: 'cbox ' + c, x: x, y: y, width: CW, height: CH, rx: 7 });
      if (hideName) { askTag(L.labels, x + CW / 2, y + CH / 2, 56, '?'); return; }
      tx(L.labels, x + 10, y + 21, 'tb', tt.name);
      var show = plan || done || lit, line = '', cls = 'tm';
      if (show) {
        var asked = (ask === 'R12' && tt.id === 'continuity') || (ask === 'ins' && tt.id === 'insulation') || (ask === 'Zs' && tt.id === 'zs') || (ask === 'case' && tt.id === 'zs') || (ask === 'lock' && live);
        if (asked) { if (ask !== 'lock') askTag(L.labels, x + 40, y + 36, 48, '?', 22); else tx(L.labels, x + 10, y + 41, 'tm', '…'); return; }
        line = r.txt; cls = r.ok === false ? 'tw' : plan ? 'tn' : 't';
        if (r.ok === true) mark(L.marks, x + CW - 16, y + 16, true, 'good');
        if (r.ok === false) mark(L.marks, x + CW - 16, y + 16, false);
      } else if (live && locked && ask !== 'lock') line = 'locked';
      else if (ask === 'lock' && live) line = '…';
      else line = 'to do';
      tx(L.labels, x + 10, y + 41, cls, line);
    };
    for (var n = 0; n < 4; n++) drawCard(n, xs[n], Y1);
    for (var m = 5; m < 9; m++) drawCard(m, xs[m - 5], Y2);
    // The supply switch's padlock, between the rows.
    var py = 312, open = !plan && i >= TI['switch'] && t.deadOk, shutRed = !plan && i >= TI['switch'] && !t.deadOk;
    tx(L.labels, 250, py + 6, 'ta', 'dead tests: supply off', 'end');
    tx(L.labels, 312, py + 6, 'ta', 'live tests: supply on');
    if (ask === 'lock') askTag(L.labels, 281, py, 40, '?', 30);
    else {
      add(L.parts, 'path', { class: 'shackle', d: open ? 'M273 ' + (py - 12) + 'V' + (py - 24) + 'a8 8 0 0 1 16 0V' + (py - 20) : 'M273 ' + (py - 4) + 'V' + (py - 14) + 'a8 8 0 0 1 16 0V' + (py - 4) });
      add(L.parts, 'rect', { class: 'lock' + (open ? '' : ' shut') + (shutRed ? ' red' : ''), x: 268, y: py - 4, width: 26, height: 20, rx: 3 });
    }
    // The line under the cards: what the lit test does, or the plan's Zs.
    var yi = Y2 + CH + 28, info = '', icls = 't';
    if (plan) info = 'expected Zs = ' + (t.comp ? nf(ZE, 2, true) + ' + ' + nf(subR12(p.sub), 4) + ' + ' + nf(COMPR12, 3) : nf(ZE, 2, true) + ' + ' + nf(t.r12, 2, true)) + ' = ' + nf(t.zs, 2, true) + ' Ω';
    else if (ask === 'order' || ask === 'next' || ask === 'case' || ask === 'lock' || ask === 'ins' || ask === 'R12') info = '';
    else if (i === TI.inspect) info = 'Inspect first, with the supply off.';
    else if (i === TI.continuity) { info = t.cont === 'skip' ? 'Continuity skipped: nobody sees the break.' : t.cont === 'fail' ? 'R1 + R2 reads open: the cpc is broken.' : 'R1 + R2 along the line and the cpc.'; icls = t.cont === 'fail' ? 'tw' : 't'; }
    else if (i === TI.insulation) info = '500 V DC from L to the cpc: a pass.';
    else if (i === TI.polarity) info = 'The breaker sits in L, so off really means off.';
    else if (i === TI['switch']) { info = t.deadOk ? (t.danger ? 'Switched on: the case is now live.' : 'Dead tests passed: the padlock opens.') : 'Padlock stays shut: find the break first.'; icls = t.deadOk && !t.danger ? 't' : 'tw'; }
    else if (i === TI.zs) {
      if (t.danger) { info = 'No path back through the cpc: the breaker holds.'; icls = 'tw'; }
      else if (ask === 'Zs') info = 'Zs = Ze + (R1 + R2)';
      else info = 'Zs = Ze + (R1 + R2) = ' + nf(t.outside, 2, true) + ' + ' + nf(t.r12, 2, true) + ' = ' + nf(t.zs, 2, true) + ' Ω';
    }
    else if (i === TI.rcd) info = 'Test the RCD at its rated residual current.';
    else if (i === TI.functional) info = 'Work every switch, isolator and interlock.';
    else if (i === TI.handover) info = 'Certificate, test results and circuit chart.';
    if (info) tx(L.labels, 8, yi, icls, info);
    else add(L.back, 'line', { class: 'rule', x1: 8, y1: yi - 6, x2: 9, y2: yi - 6 });
    return 'The ' + (t.comp ? 'compressor circuit' : 'socket circuit') + (t.fault ? ' with a broken cpc and a nicked line core touching the case' : '') +
      ', and the tests in order: inspect, continuity, insulation, polarity, then the supply switch with its padlock, then Ze and Zs, RCD, functional checks and handover. ' +
      (plan ? 'Each card shows the reading the design predicts.' : 'The lit test is ' + TESTS[i].name + '.') + (st.danger ? ' The socket\'s case is live and the breaker holds.' : '');
  }

  // ==== the capstone's milestones ====
  function drawMilestones(L, s, p, ask) {
    var M = milesOf(p.sub), upto = s.upto != null ? Math.max(0, Math.min(7, +s.upto)) : 7, y = 4;
    var subTxt = 'submain: 40 A fuse, ' + M.sub + ' mm², drop ';
    var cards = [
      { t: 'Specification', l: ['400 V three-phase · lighting, heaters, sockets, compressor'] },
      { t: 'Load schedule', l: [ask === 'md' ? ['connected ' + nf(M.cl, 2) + ' kW · maximum demand ', '?'] : 'connected ' + nf(M.cl, 2) + ' kW · maximum demand ' + nf(M.md, 2) + ' kW, ' + nf(M.I, 1, true) + ' A a line'] },
      { t: 'Calculation pack', re: true, l: [ask === 'vd' ? [subTxt, '?'] : subTxt + nf(M.vd, 1, true) + ' V',
        'compressor: 21 ≤ 25 ≤ ' + nf(M.comp.pick.Iz, 1, true) + ' A, 4 mm², drop ' + nf(M.comp.pick.vd, 1, true) + ' V',
        ask === 'save' ? ['16 mm² instead: less loss in 40 years, by £', '?'] : '16 mm² instead: £' + nf(M.save, 0) + ' less loss in 40 years'] },
      { t: 'Protection', re: true, l: [ask === 'S' ? ['fault heat ', '?'] : ask === 'Zs' ? ['fault heat ' + nf(M.S, 2) + ' mm² ≤ 4 mm² · Zs ', '?'] : 'fault heat ' + nf(M.S, 2) + ' mm² ≤ 4 mm² · Zs ' + nf(M.zs, 2, true) + ' Ω cold, check hot'] },
      { t: 'Simulation', re: true, l: [ask === 'If' || ask === 'Zs' ? ['fault current at the compressor: hand and model ', '?'] : 'fault current at the compressor: hand ' + nf(M.If, 0) + ' A, model ' + nf(M.If, 0) + ' A'] },
      { t: 'Test plan', re: true, l: [ask === 'Zs' ? ['in order · expect R1 + R2 ' + nf(COMPR12, 2, true) + ' Ω and Zs ', '?'] : 'in order · expect R1 + R2 ' + nf(COMPR12, 2, true) + ' Ω and Zs ' + nf(M.zs, 2, true) + ' Ω'] },
      { t: 'Handover', re: true, l: ['certificate · results · circuit chart · calc pack · model'] },
    ];
    cards.forEach(function (cd, n) {
      var k = n + 1, h = 30 + 22 * cd.l.length, done = k <= upto, inHand = k === upto + 1, rechecking = cd.re && recheck && recheck.t < 0.6 * (k - 2);
      add(L.back, 'rect', { class: 'cbox' + (+s.focus === k || inHand ? ' focus' : ''), x: 8, y: y, width: 544, height: h, rx: 8 });
      add(L.parts, 'circle', { class: 'badge', cx: 27, cy: y + 18, r: 12 });
      tx(L.labels, 27, y + 24, 'bnum', String(k), 'middle');
      tx(L.labels, 48, y + 24, 'tb', cd.t);
      if (n < 6) add(L.back, 'line', { class: 'spine', x1: 27, y1: y + 30, x2: 27, y2: y + h + 14 });
      if (!done && !inHand) { tx(L.labels, 48, y + 46, 'tm', 'to come'); y += h + 8; return; }
      if (rechecking) tx(L.labels, 48, y + 46, 'tm', 'rechecking…');
      else cd.l.forEach(function (line, j) {
        var yy = y + 46 + 22 * j;
        if (Array.isArray(line)) {
          var tnode = tx(L.labels, 48, yy, 't', line[0]);
          var w = 0; try { w = tnode.getComputedTextLength(); } catch (e) { w = line[0].length * 8; }
          if (!(w > 0)) w = line[0].length * 8;
          askTag(L.labels, 48 + w + 26, yy - 6, 44, line[1], 24);
        } else tx(L.labels, 48, yy, 't', line);
      });
      var asked = ask === 'reopen';   // all seven ask, so the ? marks never pick out the cards that reopen
      if (asked) askTag(L.labels, 526, y + 18, 40, '?', 24);
      else if (done && !rechecking && !(ask && cd.l.some(Array.isArray))) mark(L.marks, 532, y + 18, true, 'good');
      y += h + 8;
    });
    return 'The capstone milestones from brief to handover, with the submain at ' + M.sub + ' mm²' +
      (ask ? '; the asked figure is hidden.' : ': maximum demand ' + nf(M.md, 2) + ' kW, submain drop ' + nf(M.vd, 1) + ' V, expected Zs ' + nf(M.zs, 2) + ' Ω, fault current ' + nf(M.If, 0) + ' A by hand and in the model.') +
      ' ' + Math.min(upto, 7) + ' of 7 ticked.';
  }

  // ==== the earth fault loop and the VIR triangle ====
  function drawTriangle(g, cx, ty, cov) {
    var w = 150, h = 128, mid = ty + h * 0.52, bot = ty + h, spots = { V: [cx, mid - 14], I: [cx - w * 0.2, bot - 18], R: [cx + w * 0.2, bot - 18] };
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    ['V', 'I', 'R'].forEach(function (k) {
      var at = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - 17), y: r1(at[1] - 24), width: 34, height: 32, rx: 6 });
      else tx(g, at[0], at[1], 'tlet', k, 'middle');
    });
    tx(g, cx, bot + 32, 'trule', cov === 'I' ? 'I = V ÷ R' : cov === 'R' ? 'R = V ÷ I' : 'V = I × R', 'middle');
    tx(g, cx, bot + 56, 'tm', cov === 'V' ? 'side by side: multiply' : 'one over: divide', 'middle');
  }
  function drawLoop(L, s, p, ask) {
    var M = milesOf(p.sub), x0 = 40, x1 = 330, yT = 70, yB = 200;
    tx(L.labels, 8, 20, 'th', 'Earth fault loop at the compressor');
    // The source, line to earth.
    add(L.wires, 'path', { class: 'wire', d: 'M' + x0 + ' ' + (yT + 58) + 'V' + yT + 'H' + x1 + 'V' + yB + 'H' + x0 + 'V' + (yT + 70) });
    add(L.parts, 'line', { class: 'plate', x1: x0 - 18, y1: yT + 58, x2: x0 + 18, y2: yT + 58, 'stroke-width': 2.4 });
    add(L.parts, 'line', { class: 'plate', x1: x0 - 9, y1: yT + 70, x2: x0 + 9, y2: yT + 70, 'stroke-width': 6 });
    tx(L.labels, x0 + 24, yT + 70, 'tb', '230 V');
    tx(L.labels, x0 + 24, yT + 92, 'tm', 'line to earth');
    // The three resistances in series along the top.
    var rs = [{ x: 112, a: 'Ze', v: nf(ZE, 2, true) + ' Ω' }, { x: 196, a: 'submain', v: nf(M.subR12, 4) + ' Ω' }, { x: 280, a: 'compressor', v: nf(COMPR12, 3) + ' Ω' }];
    rs.forEach(function (r) {
      add(L.parts, 'rect', { class: 'res', x: r.x - 24, y: yT - 10, width: 48, height: 20 });
      tx(L.labels, r.x, yT - 20, 'tm', r.a, 'middle');
      tx(L.labels, r.x, yT + 40, 't', r.v, 'middle');
    });
    tx(L.labels, 238, yT + 64, 'ta', 'R1 + R2 of each cable', 'middle');
    // The fault at the compressor closes the loop.
    add(L.marks, 'path', { class: 'fault', d: 'M' + x1 + ' ' + (yT + 66) + 'l-10 10l20 12l-10 10' });
    tx(L.labels, x1 - 18, yT + 92, 'tw', 'fault', 'end');
    tx(L.labels, 185, yB + 26, 'tm', 'back through the earth path to the source', 'middle');
    drawTriangle(L.parts, 462, 44, 'I');
    tx(L.labels, 462, 254, 'ta', 'here R is Zs', 'middle');
    var y1 = yB + 70, y2 = y1 + 30;
    if (ask === 'Zs') { tx(L.labels, 8, y1, 'tb', 'Zs = Ze + (R1 + R2) ='); askTag(L.labels, 226, y1 - 6, 48, '?'); }
    else tx(L.labels, 8, y1, 'tb', 'Zs = ' + nf(ZE, 2, true) + ' + ' + nf(M.subR12, 4) + ' + ' + nf(COMPR12, 3) + ' = ' + nf(M.zs, 4) + ' Ω');
    if (ask === 'Zs' || ask === 'If') {
      tx(L.labels, 8, y2, 't', 'by hand:'); askTag(L.labels, 110, y2 - 6, 48, '?');
      tx(L.labels, 300, y2, 't', 'model:'); askTag(L.labels, 386, y2 - 6, 48, '?');
    } else {
      tx(L.labels, 8, y2, 't', 'by hand: I = 230 ÷ ' + nf(M.zs, 4) + ' = ' + nf(M.If, 0) + ' A');
      tx(L.labels, 360, y2, 't', 'model: ' + nf(M.If, 0) + ' A');
      mark(L.marks, 500, y2 - 6, true, '');
      tx(L.labels, 514, y2, 'tm', 'agree');
    }
    if (s.netlist) {
      // The loop as the simulator reads it: one line a part, the two nodes it joins, its value.
      [[64, '1'], [154, '2'], [238, '3']].forEach(function (n) { tx(L.labels, n[0], yT + 18, 'tn', n[1], 'middle'); });
      tx(L.labels, x1 + 10, yT + 6, 'tn', '4');
      tx(L.labels, x0 - 12, yB + 6, 'tn', '0', 'end');
      var ny = y2 + 30, rows = [['V supply', '1 0', '230 V'], ['R Ze', '1 2', nf(ZE, 2, true) + ' Ω'], ['R submain', '2 3', nf(M.subR12, 4) + ' Ω'],
        ['R compressor', '3 4', nf(COMPR12, 3) + ' Ω'], ['R fault', '4 0', '0 Ω']];
      add(L.back, 'rect', { class: 'pbox', x: 8, y: ny, width: 544, height: 34 + 22 * rows.length, rx: 8 });
      tx(L.labels, 18, ny + 22, 'th', 'netlist');
      tx(L.labels, 540, ny + 22, 'tm', 'nodes   value', 'end');
      rows.forEach(function (r, k) {
        var yy = ny + 46 + 22 * k;
        tx(L.labels, 18, yy, 'mono', r[0]);
        tx(L.labels, 400, yy, 'mono', r[1], 'middle');
        tx(L.labels, 540, yy, 'monob', r[2], 'end');
      });
    }
    return 'The earth fault loop at the compressor: 230 V through Ze 0.35 Ω, the submain\'s R1 + R2 and the compressor cable\'s 0.129 Ω, closed by a fault. The VIR triangle with I covered: I = V ÷ R.' +
      (ask ? ' The answer is hidden.' : ' Zs is ' + nf(M.zs, 4) + ' Ω, so ' + nf(M.If, 0) + ' A flows, by hand and in the model.');
  }

  // ---- drawing ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), ask = askOf(), v = viewOf(s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {});
    var L = { back: add(root, 'g', {}), wires: add(root, 'g', {}), parts: add(root, 'g', {}), leads: add(root, 'g', {}), marks: add(root, 'g', {}), labels: add(root, 'g', {}) };
    var words;
    if (v === 'chain') words = drawChain(L, s, p, ask);
    else if (v === 'tests') words = drawTests(L, s, p, ask);
    else if (v === 'milestones') words = drawMilestones(L, s, p, ask);
    else if (v === 'loop') words = drawLoop(L, s, p, ask);
    else words = drawSchedule(L, s, p, ask);
    svg.setAttribute('aria-label', words);
    fitView(root);
  }
  function fitView(root) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(Math.min(0, b.y - 6)), y1 = Math.ceil(b.y + b.height + 10);
    if (crop) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1];
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = s.controls || [], has = function (k) { return want.indexOf(k) >= 0; };
    var hideAsk = { share: false, len: false, cg: false, r12: ask === 'R12' };
    ['share', 'len', 'cg', 'r12'].forEach(function (k) { vis(C[k], has(k) && !hideAsk[k]); });
    vis(C.sub, has('sub'));
    vis(C.fault, has('fault'));
    vis(C.order, has('order'));
    vis(C.next, has('next'));
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      share: deep({ min: 0, max: 1, step: 0.05, value: 0.25 }, lesson.share),
      len: deep({ min: 10, max: 120, step: 5, value: 30 }, lesson.len),
      cg: deep({ min: 0.5, max: 1, step: 0.05, value: 0.8 }, lesson.cg),
      r12: deep({ min: 0.1, max: 1.5, step: 0.01, value: 0.48 }, lesson.r12),
      view: lesson.view || 'schedule',
      sub: +lesson.sub === 16 ? 16 : 10,
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'An electrical design, from load schedule to handover' });
    card.fig.appendChild(svg);
    var into = card.controls, two = function (v) { return K.fmt(v, { decimals: 2 }); };
    C.share = K.control({ id: 'share', label: 'Sockets\' share running at once', min: cfg.share.min, max: cfg.share.max, step: cfg.share.step, value: cfg.share.value, fmt: two, into: into });
    C.len = K.control({ id: 'len', label: 'Run length', min: cfg.len.min, max: cfg.len.max, step: cfg.len.step, value: cfg.len.value, unit: 'm', into: into });
    C.cg = K.control({ id: 'cg', label: 'Grouping factor Cg', min: cfg.cg.min, max: cfg.cg.max, step: cfg.cg.step, value: cfg.cg.value, fmt: two, into: into });
    C.r12 = K.control({ id: 'r12', label: 'R1 + R2 reading', min: cfg.r12.min, max: cfg.r12.max, step: cfg.r12.step, value: cfg.r12.value, fmt: function (v) { return two(v) + ' Ω'; }, into: into });
    C.sub = K.choice({ id: 'sub', label: 'Submain cable', options: [{ value: 10, label: '10 mm²' }, { value: 16, label: '16 mm²' }], value: cfg.sub, into: into });
    C.fault = K.toggle({ id: 'fault', label: 'Fault: a broken cpc', value: false, into: into });
    C.order = K.choice({ id: 'order', label: 'Test order', options: [{ value: 'first', label: 'Continuity first' }, { value: 'skip', label: 'Skip continuity' }], value: 'first', into: into });
    C.next = K.button({ label: 'Next test', secondary: true, into: into, press: function () {
      if (!last) return;
      var t = testsOf(S().circuit === 'compressor' ? 'compressor' : 'socket', last.p.fault, last.p.order === 'skip', last.p.r12, last.p.sub);
      if (tcur >= t.limit) tcur = tstart; else tcur++;
      C.next.setLabel(tcur >= t.limit ? 'Start again' : 'Next test');
    } });
    lastSub = cfg.sub;
    K.model(function (p) {
      var sc = schedOf(p.share, false), ch = chainOf('submain', p.len, p.cg, null, p.sub), t = testsOf('socket', p.fault, p.order === 'skip', p.r12, p.sub), M = milesOf(p.sub);
      return { md: sc.md, I: sc.I, cable: ch.pick ? ch.pick.S : 0, vd: ch.pick ? ch.pick.vd : 0, zs: t.zs, Ifault: M.If };
    });
    anim = K.anim({
      button: false, into: card.controls,
      step: function (dt) {
        var going = false;
        if (pulse) { pulse.t += dt; if (pulse.t > 2.2) pulse = null; else going = true; }
        if (recheck) { recheck.t += dt; if (recheck.t > 0.6 * 6 + 0.2) recheck = null; else going = true; }
        draw();
        return going;
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      var s = S(), v = viewOf(s);
      // The chain: a new cable lights boxes 3 to 6 in turn.
      if (v === 'chain') {
        var ch = chainOf(s.circuit === 'compressor' ? 'compressor' : 'submain', p.len, p.cg, s.cable, p.sub), now = ch.pick ? ch.pick.S : 0;
        if (lastPick != null && now !== lastPick && !quiet()) {
          pulse = { t: 0, on: function (k) { if (k < 3 || !pulse) return false; var a = (k - 3) * 0.3; return pulse.t >= a && pulse.t < a + 0.7; } };
          anim.play();
        }
        lastPick = now;
      }
      // The milestones: a new submain clears the ticks from the calculation pack down, then each rechecks in turn.
      if (+p.sub !== lastSub) { if (v === 'milestones' && !quiet()) { recheck = { t: 0 }; anim.play(); } lastSub = +p.sub; }
      arrange();
      draw();
    });

    // ---- known answers, worked by hand ----
    K.check('The schedule: 11 ÷ 0.88 = 12.5 kW; connected 2 + 6 + 8 + 12.5 = 28.5 kW; at a sockets\' share of 0.25 the maximum demand is 22.5 kW and 22,500 ÷ (√3 × 400) = 32.5 A; at 0, 20.5 kW and 29.6 A; at 0.5, 24.5 kW and 35.4 A; at 1, about 41 A', function () {
      var a = schedOf(0.25), z = schedOf(0), h = schedOf(0.5), o = schedOf(1);
      return K.near(a.rows[3].kW, 12.5, 1e-9) && K.near(a.cl, 28.5, 1e-9) && K.near(a.md, 22.5, 1e-9) && K.near(a.I, 32.476, 1e-3) &&
        K.near(z.md, 20.5, 1e-9) && K.near(z.I, 29.59, 0.01) && K.near(h.md, 24.5, 1e-9) && K.near(h.I, 35.36, 0.01) && K.near(o.I, 41.1, 0.05) && K.near(o.cl, a.cl, 1e-12);
    });
    K.check('The submain chain at 30 m and Cg 0.8: It ≥ 40 ÷ 0.752 = 53.2 A, so 10 mm² (57 A) with Iz = 42.9 A; drop 3.8 × 32.5 × 30 ÷ 1000 = 3.7 V; S = √(300² × 0.4) ÷ 115 = 1.65 mm², rounded up to 2.5 mm²', function () {
      var c = chainOf('submain', 30, 0.8);
      return K.near(c.need, 53.19, 0.01) && c.pick.S === 10 && K.near(c.pick.Iz, 42.86, 0.01) && K.near(c.pick.vd, 3.705, 1e-9) && K.near(c.Smin, 1.6496, 1e-3) && c.Sneed === 2.5 && c.pass;
    });
    K.check('The cable jumps with length near 49 m and 77 m: 45 m keeps 10 mm² (5.6 V), 50 m takes 16 mm², 75 m keeps 16 mm², 80 m takes 25 mm²; Cg 0.75 keeps 10 mm², 0.7 takes 16 mm²; 10 mm² pinned at 60 m drops 7.4 V and fails at link 4; 25 mm² passes at 120 m and Cg 0.5', function () {
      var at = function (l, g) { return chainOf('submain', l, g).pick.S; }, pin = chainOf('submain', 60, 0.8, 10), end = chainOf('submain', 120, 0.5);
      return at(45, 0.8) === 10 && at(50, 0.8) === 16 && at(75, 0.8) === 16 && at(80, 0.8) === 25 && at(30, 0.75) === 10 && at(30, 0.7) === 16 &&
        K.near(pin.pick.vd, 7.41, 1e-9) && pin.failAt === 4 && end.pass && end.pick.S === 25 && K.near(6000 / (3.8 * 32.5), 48.6, 0.05) && K.near(6000 / (2.4 * 32.5), 76.9, 0.05);
    });
    K.check('The compressor: It ≥ 25 ÷ 0.94 = 26.6 A, so 2.5 mm² (26 A) is short and 4 mm² gives Iz = 32.9 A; drop 9.5 × 21 × 15 ÷ 1000 = 3.0 V, 5.3 V with the 16 mm² submain\'s 2.3 V; S = 100 ÷ 115 = 0.87 mm²; Zs = 0.35 + 0.0645 + 0.129 = 0.5435 Ω, so 423 A (0.58 Ω and 395 A on 10 mm²)', function () {
      var c = chainOf('compressor', 0, 1, null, 16), m16 = milesOf(16), m10 = milesOf(10);
      return K.near(c.need, 26.6, 0.01) && !c.cands[0].okI && c.pick.S === 4 && K.near(c.pick.Iz, 32.9, 1e-9) && K.near(c.pick.vd, 2.9925, 1e-9) && K.near(c.subVd + c.pick.vd, 5.33, 0.01) &&
        K.near(c.Smin, 0.8696, 1e-3) && c.pass && K.near(m16.zs, 0.5435, 1e-9) && K.near(m16.If, 423.2, 0.1) && K.near(m10.zs, 0.5822, 1e-9) && K.near(m10.If, 395.05, 0.05) &&
        K.near(m10.vd, 3.705, 1e-9) && K.near(m16.vd, 2.34, 1e-9) && K.near(m16.save, 725.6, 0.5);
    });
    K.check('The tests: Zs = 0.35 + 0.48 = 0.83 Ω (0.62 gives 0.97 Ω); a broken cpc with continuity first reads open and keeps the padlock shut; skip continuity and the padlock opens, then the case is live; with no fault every card passes', function () {
      var ok = testsOf('socket', false, false, 0.48), nyou = testsOf('socket', false, false, 0.62), first = testsOf('socket', true, false, 0.48), skip = testsOf('socket', true, true, 0.48);
      return K.near(ok.zs, 0.83, 1e-9) && K.near(nyou.zs, 0.97, 1e-9) && ok.allOk && ok.limit === TESTS.length - 1 &&
        first.cont === 'fail' && !first.deadOk && first.limit === TI['switch'] && skip.deadOk && skip.danger && skip.limit === TI.zs && !skip.allOk && K.near(testsOf('compressor', false, false, 0, 16).zs, 0.5435, 1e-9);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.share) return;
    ['share', 'len', 'cg', 'r12'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    if (state.sub != null) { C.sub.set(+state.sub === 16 ? 16 : 10, true); lastSub = +state.sub === 16 ? 16 : 10; }
    else lastSub = +C.sub.get();
    C.fault.set(!!state.fault, true);
    C.order.set(state.skip ? 'skip' : 'first', true);
    tstart = TI[state.at] != null ? TI[state.at] : 0;
    tcur = tstart;
    C.next.setLabel('Next test');
    crop = null; pulse = null; recheck = null; lastPick = null;
  }

  return { mount: mount, show: show };
})();
