/* ===== The stator: Module 10's core canvas (Electrical machines and drives), lessons i1, i2, i3, i4 and i6 =====
   An end-on view of a machine on the left, a linked panel on the right. Three views:
     field   (i1) a three-phase stator: three coils 120° apart, L1, L2 and L3 (cat1, cat2, cat3, as in Module 7's
             pictures), a thin arrow on each coil for that coil's own field (its phase colour; its length follows the
             coil's current, 1 unit at the peak, and it flips when the current goes negative) and the thick navy
             arrow, the three added: the field. Beside it the three current waves over one cycle with a cursor at
             this instant. The field keeps 1.5 units and turns once a cycle with two poles, more slowly with more.
     torque  (i2, i3, i4) an induction motor: the stator's turning field (navy arrow), a squirrel-cage rotor whose
             bars carry the induced current (a dot: out of the page; a cross: into it; bigger for more current) and
             a mark on the rotor that turns a little slower than the field, linked to its torque-speed plot: the
             motor's curve, the load's torque line and a dot where the motor runs (where they meet). A sketch motor:
             four poles on 400 V 50 Hz, full load at 1440 rpm (4% slip), breakdown torque 2.5 times full-load
             torque, locked-rotor torque 2 times and 6 times full-load current at standstill.
     sync    (i6) a synchronous machine: a two-pole rotor with its own DC field (N and S, its field a teal arrow)
             locked to the stator's turning field (navy). Beside it the machine's voltage wave against the busbar's,
             with a breaker, or the power against the power angle δ, a sketch from 0° to 180°.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when it is made):
     poles                        the motor's poles in the torque and sync views (default 4)
     rated: {V, f}                the motor's rating (default 400 V, 50 Hz: V/f = 8 V per hertz)
     f: {min, max, step, value}   the drive's frequency slider in Hz, torque view with vf (default 2.5 to 60 Hz in
                                  0.5 Hz steps, opening on 50; it snaps to 2.5, 25, 40 and 50). The plot's speed axis
                                  runs to the synchronous speed at its max. Keep max at 65 Hz or less (past that the
                                  fan in the sketch needs more torque than the weakened motor has).
     load: {min, max, step, value} the load torque slider, × full-load torque (default 0 to 3 in 0.1 steps, opening on
                                  1; snaps to 1, 2 and 2.5)
     vs: {min, max, step, value}  the soft starter's voltage, % of full voltage (default 20 to 100 in 1% steps, opening
                                  on 50; snaps to 33.3 and 50)
     amps                         the motor's full-load current in A (default none). Set, the starting-current meter
                                  reads amps as well ("60 A, 6.0 × full load"): 10 for i3's 60 A pump motor
     Ipk                          the example peak current in the field view, A (default 10: L2 and L3 read −5 A then)
     bus: {V, f}                  the live busbar in the sync view (default 440 V, 60 Hz)
     n: {min, max, step, value}   the engine speed slider in rpm, sync waves (default 1740 to 1860 in 1 rpm steps,
                                  opening on 1782; snaps to 1782 and 1800)
     If: {min, max, step, value}  the field current slider, as % of the field current that makes the busbar's voltage
                                  (default 50 to 150 in 1% steps, opening on 80; snaps to 100). The machine's voltage
                                  follows it in a straight line (busbar V × If ÷ 100%).
     pload: {min, max, step, value} the shaft load slider, sync angle, as % of the peak power (default 0 to 120 in 1%
                                  steps, opening on 50; snaps to 50 and 100). Past 100% the rotor pulls out of step.

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'field' (default) | 'torque' | 'sync'
     controls   what Dan may use, any of:
                  field: 'play' (Spin / Pause), 'ang' (a slider for the point in the cycle, 0° = L1 at its peak; moving
                         it pauses the spin), 'hz' (50 Hz / 60 Hz), 'poles' (2 / 4 / 6 / 8), 'swap' (swap leads L2 and
                         L3), 'feed' (all three coils / coil L1 only)            (default ['play', 'ang'])
                  torque: 'load' (slider; shown only with a flat load line), 'starter' (DOL / Star-delta / Auto / Soft),
                         'tap' (50% / 65% / 80%, shown with the autotransformer), 'vs' (slider, shown with the soft
                         starter), 'f' (the drive's frequency slider)       (default ['load'] with a flat load line,
                         ['f'] with vf, ['starter'] with a pump or fan line and a starter given, else none)
                  sync:  'If', 'n' (sliders), 'seq' (the incoming machine's phase sequence reversed), 'breaker' (Close /
                         Open the breaker), 'pload' (slider)      (default ['If', 'n', 'breaker'] with panel 'waves',
                         else ['pload']: a load opens the angle between the two fields)
                Two sliders at most. A control the open question asks about is hidden until it is answered.
                Only the controls some step of the lesson lists (or a view's default) are made, so the self-test moves
                only those; a setting a step gives with no control for it (load: 2.6 with controls: []) still holds.
     readouts   the card's readouts on this step (default none), any of:
                  'Ns' synchronous speed (rpm) — field and torque views
                  torque: 'N' rotor speed (rpm), 's' slip (a decimal to three places: 0.04, 0.033, 1), 'fr' rotor frequency = s × f (Hz),
                          'I' rotor current (× full load), 'T' torque (× full load), 'V' the drive's volts,
                          'flux' (share of rated flux, V/f against 8 V per hertz), 'P' the fan's power (share of its
                          power at 50 Hz, the cube of the speed ratio)
                  sync:   'fm' the machine's frequency = n × P ÷ 120 (Hz), 'Vm' its voltage (V) (with panel 'waves' the
                          wave's key prints both, "machine 352 V, 59.4 Hz", unless either is listed here), 'delta' the
                          power angle (°; "slipping" once pulled out), 'Nr' the rotor speed (rpm: the engine speed with
                          panel 'waves', else exactly Ns)
                Each number shows in one place: the canvas never prints what these show.
     ask        what the open question asks; motion freezes and its place shows "?":
                  field:  'dir' (every arrow hides; "?" at the centre) | 'size' (the thick arrow hides; "?" under the
                          centre, and "added: ?" with units) | 'turn' (which way it turns: the
                          caption under the stator) | 'i' (the L2 and L3 currents: their waves, arrows and values hide)
                          | 'Ns' (its readout)
                  torque: 'N' | 's' | 'fr' | 'T' | 'point' (the dot and its guides hide) | 'I' | 'V' | 'P' | 'flux' |
                          'Ns' (readouts) | 'Ist' (the meter's reading) | 'Tst' (the starter's curve and the starting
                          torque under the meter hide; the direct-on-line curve stays) | 'start' (both) | 'curve' (the motor's curve,
                          its points and the dot hide) | 'stall' (the dot, the stall warning and the rotor's state hide;
                          the "?" sits under the stator, where "Stalled" / "Will not start" shows)
                          Where the ? goes on the plot (changed 12 Dec, after the i2 and i3 reviews): 'N', 's', 'fr'
                          and 'T' on a step that lists that readout draw no ? on the plot (the readout's ? marks the
                          question; the dot still hides); listed nowhere, the ? sits above the plot's middle. 'point'
                          puts its ? low in the plot's middle (0.5 × full load), clear of the curve's hump, so it
                          never reads as where the motor runs; keep a flat load line above 1 on such a step.
                  sync:   'fm' | 'Vm' | 'Nr' (readouts) | 'delta' (the dot, the angle's label and the stator's arrow,
                          so the angle cannot be read off the picture) | 'match' (the four
                          ticks under the stator) | 'surge' (what closing does: the breaker button hides) | 'pull'
                          (past the peak: the warning and the slipping hide)
   field view:
     deg        the point in the cycle on entering, in degrees (0 = L1 at its peak); left out: kept
     spin       false: still on entering (default true: it turns; a question holds it still)
     hz         50 | 60 on entering (default 50)          poles   2 | 4 | 6 | 8 on entering (default 2)
     swap       true: leads L2 and L3 swapped on entering: the coil in L2's place carries the L3 current and the
                field turns the other way, at the same speed (default false)
     feed       'three' (default) | 'L1' (coil L1 alone: the field only grows, shrinks and flips on one line; drawn
                with two poles)
     arrows     'all' (default: each coil's thin arrow and the thick sum) | 'sum' (the thick arrow only) | 'coils'
                (thin only). Thin arrows only with two poles.
     units      true: under the waves, the three currents at the cursor (L1 10 A, L2 −5 A, L3 −5 A), each coil's field
                in units ("coil fields: 1, −0.5, −0.5") and the three added ("added: 1.5 units"); with ask 'size' the
                added length shows "?"
     tags       true: N and S just inside the bore, turning with the field (default: shown with more than two poles);
                the arrows are then drawn at 0.8 of their length so they stop short of the letters
     rotor      true: a squirrel-cage rotor inside, dragged round a little slower than the field
     waves      false: no current waves on the right (default true)
   torque view:
     load       the load slider on entering (× full-load torque)
     loadline   'flat' (default: the same torque at every speed, i2) | 'pump' (starts low and rises with speed, as most
                pumps and fans do, reaching full-load torque at 1440 rpm: i3) | 'fan' (from nothing, rising with the
                speed squared, full-load torque at 1440 rpm on 50 Hz: i4) | 'none'
     run        'running' (default: the motor is running; more load moves it up the steep right-hand part, and past
                the breakdown torque it stalls, slides to standstill and shows "Stalled" in red) | 'start' (from
                standstill: it speeds up while its curve stays above the load line and stops where it first meets it;
                if the curve starts below the line, "Will not start" in red)
     lock       true: the rotor held at standstill, s = 1: locked rotor (the dot at 0 rpm)
     starter    'dol' (default) | 'stardelta' (current and torque to a third) | 'auto' (both to the tap squared) |
                'soft' (current to the voltage share, torque to its square). Not direct on line, the direct-on-line
                curve stays as a dashed line to compare
     tap        '50' | '65' (default) | '80'        vs   the soft starter's voltage % on entering
     meter      true: under the stator, paired: a meter for the line current at standstill (× full load, and amps
                with LESSON.amps: "60 A, 6.0 × full load") and under it the starting torque ("0.67 × full load", the
                curve's left end, marked there)
     marks      true: the curve's starting, breakdown and running points named on the plot
     vf         true: the drive feeds the motor: the frequency slider sets f; the drive gives 8 V per hertz up to
                400 V at 50 Hz and 400 V above it (field weakening: the curve slides right with a lower peak)
     volts      'vf' (default) | 'fixed' (the drive holds 400 V at every frequency: below 50 Hz the flux climbs past
                rated, the curve hides and a red warning says the iron saturates)
     f          the drive's frequency on entering
     ghost      true (with vf): the 50 Hz curve kept as a dashed line to compare
     tags       true: N and S round the bore, turning with the field (default false)
   sync view:
     panel      'none' (default) | 'waves' (the machine's and the busbar's voltage waves on one set of axes, one phase
                drawn, with a one-line sketch of the breaker; four ticks under the stator say whether the voltage,
                frequency, phase and sequence match) | 'angle' (the power against the power angle, 0° to 180°, a
                sketch peaking at 90°; a dot where it runs)
     machine    'generator' (default: the rotor's field ahead of the stator's) | 'motor' (behind it)
     If, n, pload  the sliders on entering
     phase      the machine's wave's lead over the busbar's, degrees, on entering (default 0). While the frequencies
                differ it drifts in real time (0.6 Hz apart: one slip every 1.7 s)
     seq        'right' (default) | 'wrong': the incoming machine's phase sequence reversed (no wait ever fixes it)
     hz         the supply frequency for Ns with panel 'angle' or 'none' (default the busbar's)
     The breaker closes cleanly only with all four matched; otherwise a red "Surge" warning shows and it opens again.
     Frequency matches within 0.2 Hz, the edge included (12 Dec: 1806 rpm, exactly 60.2 Hz, failed by rounding).
     Moving a slider while it is closed opens it.

   Fitting a laptop (about 650 px for the whole card): two sliders and one row of readouts fit, or one slider with a
   choice. The viewBox is cropped to what each view draws.
   Rules on the canvas are plain rules, never triangles: Ns = 120 × f ÷ P, s = (Ns − N) ÷ Ns, f = n × P ÷ 120.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var RAD = Math.PI / 180, TAU = 2 * Math.PI;
  // The sketch motor (lessons i2 to i4): torque as a multiple of full-load torque against slip on its rated supply.
  var TMAX = 2.5, TLR = 2.0, SFL = 0.04, ILR = 6;   // breakdown, locked-rotor torque, full-load slip, current at standstill
  var DIP = 0.25, DIP_S = 0.72, DIP_W = 0.2;         // the small dip after starting (its shape only)
  var PUMP0 = 0.1;                                    // the pump's torque at standstill, drawn low (the shape only)
  // Kloss's curve with a breakdown slip that grows with slip, fitted to the three points above (worked once here).
  var X1 = (2 * TMAX + Math.sqrt(4 * TMAX * TMAX - 4)) / 2, SM1 = SFL * X1;          // full load: T = 1 at s = 0.04
  var Y1 = (2 * TMAX / TLR + Math.sqrt(Math.pow(2 * TMAX / TLR, 2) - 4)) / 2, SML = 1 / Y1;   // standstill: T = 2
  var SMB = (SML - SM1) / (1 - SFL), SMA = SML - SMB;
  var SPK = SMA / (1 - SMB);                          // the slip at the breakdown torque (0.263)
  var IA = SFL * Math.sqrt((ILR * ILR - 1) / (1 - ILR * ILR * SFL * SFL)), IK = ILR * Math.sqrt(1 + IA * IA);
  var CX = 132, CY = 146, RO = 108, RI = 84, RR = 62;  // the machine: centre, stator outside and bore, rotor
  var U = 50;                                          // drawing units for one coil's field at its peak (1 unit)
  var CYCLE = 4, TURN = 3;                             // seconds a cycle takes in the field view; a turn at 1500 rpm
  var NBAR = 16;

  var cfg, card, svg, anim, spinBtn = null, brkBtn = null;
  var C = {}, RO_ = {}, vals = {};   // the controls the lesson uses, the readouts, and every setting (a control's or a step's)
  var last = null, lastKey = '', wasAsking = false;
  var deg = 0, seenAng = null, setAng = { snap: null, exact: 0 }, spinning = true;
  var fAng = -Math.PI / 2, rAng = -Math.PI / 2, phase = 0, brk = 'open', slipAng = 0, brkKey = '';

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'torque' || s.view === 'sync' ? s.view : 'field'; }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function num(v) { if (!isFinite(v)) return '—'; if (Math.abs(v) < 1e-9) return '0'; return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function pt(a, r) { return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; }
  function wrap180(d) { d = ((d + 180) % 360 + 360) % 360 - 180; return d; }

  // ---- the model: the sketch motor ----
  function T50(s) {   // torque (× full load) at slip s on the rated supply; s past 1 for a drive's low frequencies
    if (s <= 0) return 0;
    var sm = SMA + SMB * s, t = 2 * TMAX / (s / sm + sm / s), u = (s - DIP_S) / DIP_W;
    if (Math.abs(u) < 1) t -= DIP * (1 - u * u) * (1 - u * u);
    return t;
  }
  function I50(s) { return s <= 0 ? 0 : IK * s / Math.sqrt(IA * IA + s * s); }   // rotor current (× full load)
  function shares(p) {   // the starter's cut: torque share ts, line current share cs, the motor's voltage share v
    var t = (+p.tap || 65) / 100, v = (+p.vs || 50) / 100;
    if (p.starter === 'stardelta') return { ts: 1 / 3, cs: 1 / 3, v: 1 / Math.sqrt(3) };
    if (p.starter === 'auto') return { ts: t * t, cs: t * t, v: t };
    if (p.starter === 'soft') return { ts: v * v, cs: v, v: v };
    return { ts: 1, cs: 1, v: 1 };
  }
  function cond(p, s) {   // what the motor runs on at this step
    var P = cfg.poles, fr = cfg.rated.f, Vr = cfg.rated.V, f = fr, V = Vr, k = 1, sh = { ts: 1, cs: 1, v: 1 };
    if (s.vf) { f = +p.f; V = s.volts === 'fixed' ? Vr : Math.min(Vr, Vr / fr * f); k = (V / f) / (Vr / fr); }
    else sh = shares(p);
    var kk = Math.min(k, 1);
    return { f: f, V: V, k: k, over: k > 1.02, Ns: 120 * f / P, Ns50: 120 * fr / P, tq: kk * kk * sh.ts, iq: kk * sh.cs, sh: sh };
  }
  function motorT(m, N) { return m.tq * T50((m.Ns - N) / m.Ns50); }
  function motorI(m, N) { return m.iq * I50((m.Ns - N) / m.Ns50); }
  function nfl() { return 120 * cfg.rated.f / cfg.poles * (1 - SFL); }   // full-load speed on the rated supply (1440 rpm)
  function loadT(kind, N, L) {
    var x = N / nfl();
    if (kind === 'pump') return PUMP0 + (1 - PUMP0) * x * x;
    if (kind === 'fan') return x * x;
    if (kind === 'none') return 0;
    return L;
  }
  // Where the motor runs: a speed where its torque meets the load's and more speed would leave it short (stable).
  // 'running': the fastest such point (it got there running; none: stalled). 'start': from standstill it speeds up
  // while its torque is above the load's and stops at the first such point (none at standstill: it will not start).
  function opN(m, kind, L, rule) {
    var Ns = m.Ns, n = 360, xs = [];
    for (var k = 0; k <= n; k++) xs.push(Ns * k / n);
    var Np = Ns - SPK * m.Ns50;
    if (Np > 0 && Np < Ns) xs.push(Np);
    xs.sort(function (a, b) { return a - b; });
    var g = function (N) { var v = motorT(m, N) - loadT(kind, N, L); return Math.abs(v) < 1e-9 ? 0 : v; };
    if (loadT(kind, Ns, L) <= 1e-12) return { N: Ns, stalled: false };   // no load at all: it runs at the field's speed
    var gs = xs.map(g), found = [];
    for (var i = 0; i < xs.length - 1; i++) {
      if (gs[i] >= 0 && gs[i + 1] < 0) {
        var lo = xs[i], hi = xs[i + 1];
        for (var j = 0; j < 50; j++) { var mid = (lo + hi) / 2; if (g(mid) >= 0) lo = mid; else hi = mid; }
        found.push(lo);
      }
    }
    if (rule === 'start') return gs[0] <= 0 || !found.length ? { N: 0, stalled: true } : { N: found[0], stalled: false };
    return found.length ? { N: found[found.length - 1], stalled: false } : { N: 0, stalled: true };
  }
  function solve(p, s) {
    s = s || {};
    var view = viewOf(s);
    var o = { Ns: 0, N: 0, s: 0, fr: 0, I: 0, T: 0, V: 0, P: 0, flux: 1, Tst: 0, Ist: 0, fm: 0, Vm: 0, delta: 0, Nr: 0, stall: 0, pull: 0 };
    if (view === 'field') { o.Ns = 120 * (+p.hz || 50) / (+p.poles || 2); return o; }
    if (view === 'torque') {
      var m = cond(p, s), kind = s.loadline || 'flat';
      var r = s.lock ? { N: 0, stalled: false } : opN(m, kind, +p.load, s.run === 'start' ? 'start' : 'running');
      o.Ns = m.Ns; o.N = r.N; o.s = (m.Ns - r.N) / m.Ns; o.fr = o.s * m.f; o.T = motorT(m, r.N); o.I = motorI(m, r.N);
      o.V = m.V; o.flux = m.k; o.Tst = motorT(m, 0); o.Ist = motorI(m, 0); o.stall = r.stalled ? 1 : 0;
      if (kind === 'fan') {
        var m50 = cond({ f: cfg.rated.f }, { vf: true }), n50 = opN(m50, 'fan', 0, 'running').N;
        o.P = n50 > 0 ? Math.pow(r.N / n50, 3) : 0;
      }
      return o;
    }
    var fA = +s.hz || cfg.bus.f, x = (+p.pload) / 100;
    o.fm = +p.n * cfg.poles / 120; o.Vm = cfg.bus.V * (+p.If) / 100;
    o.pull = x > 1 + 1e-9 ? 1 : 0; o.delta = o.pull ? -1 : x >= 1 ? 90 : Math.asin(Math.max(0, x)) / RAD;   // −1: slipping
    o.Ns = 120 * fA / cfg.poles; o.Nr = s.panel === 'waves' ? +p.n : o.Ns;
    return o;
  }
  function matchOf(o, p) {   // the four things that must match before the breaker closes
    return { V: Math.abs(o.Vm - cfg.bus.V) <= 0.05 * cfg.bus.V, f: Math.abs(o.fm - cfg.bus.f) <= 0.2 + 1e-9, ph: Math.abs(wrap180(phase)) <= 10, seq: !p.seq };
  }

  // Round shapes as fine polygons (5° facets, too small to see): the kit's self-test reads a polygon's points
  // directly, while it samples a path or circle point by point on every look (slow for a picture redrawn each frame).
  function ringPts(cx, cy, r, a0, a1, n) { var o = []; for (var k = 0; k <= n; k++) { var a = a0 + (a1 - a0) * k / n; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; }
  function ptsStr(pts) { return pts.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  function disc(g, cls, cx, cy, r) { return add(g, 'polygon', { class: cls, points: ptsStr(ringPts(cx, cy, r, 0, 2 * Math.PI, Math.max(12, Math.round(r / 1.5))).slice(0, -1)) }); }
  // ---- drawing helpers ----
  function askTag(g, x, y, w, text, h) {
    h = h || 34;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 7), 'text-anchor': 'middle' }, text);
  }
  function arrow(g, x0, y0, a, len, cls, head) {   // from (x0, y0) along screen angle a; len below 0 points back
    if (Math.abs(len) < 3) return;
    if (len < 0) { a += Math.PI; len = -len; }
    head = Math.min(head || 12, len * 0.7);
    var ux = Math.cos(a), uy = Math.sin(a), tx = x0 + ux * len, ty = y0 + uy * len, bx = tx - ux * head, by = ty - uy * head;
    add(g, 'line', { class: 'a' + cls, x1: r1(x0), y1: r1(y0), x2: r1(bx + ux * 1.5), y2: r1(by + uy * 1.5) });
    var w = head * 0.55;
    add(g, 'path', { class: 'h' + cls, d: 'M' + r1(tx) + ' ' + r1(ty) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
  }
  function ring(g) { disc(g, 'ring', CX, CY, RO); disc(g, 'bore', CX, CY, RI); }
  function coilBlock(g, a, cls, half) {   // a coil's block in the stator, centred on screen angle a
    half = half || 15 * RAD;
    var r0 = RI + 3, r1_ = RO - 4, n = Math.max(2, Math.round(half / (2.5 * RAD)));
    add(g, 'polygon', { class: cls, points: ptsStr(ringPts(CX, CY, r0, a - half, a + half, n).concat(ringPts(CX, CY, r1_, a + half, a - half, n))) });
  }
  function tags(g, a, P, r) {   // N and S round the bore, turning with the field
    var pp = P / 2;
    for (var k = 0; k < P; k++) {
      var q = pt(a + k * Math.PI / pp, r);
      add(g, 'text', { class: 'pole', x: r1(q[0]), y: r1(q[1] + 5.5), 'text-anchor': 'middle' }, k % 2 ? 'S' : 'N');
    }
  }
  // A squirrel-cage rotor at angle ra: bars joined by an end ring, a mark, and each bar's current (amp: × full load),
  // in a pattern that follows the field (fa) round, lagging by lag (electrical radians) at large slip.
  function cage(g, ra, amp, fa, pp, lag) {
    disc(g, 'rotor', CX, CY, RR);
    disc(g, 'endring', CX, CY, RR - 12);
    for (var k = 0; k < NBAR; k++) {
      var b = ra + k * TAU / NBAR, q = pt(b, RR - 12);
      add(g, 'circle', { class: 'bar', cx: r1(q[0]), cy: r1(q[1]), r: 6 });
      var i = amp * Math.cos(pp * (b - fa) - (lag || 0)), size = Math.min(1, Math.abs(i) / 3);
      if (size < 0.06) continue;
      if (i > 0) add(g, 'circle', { class: 'cur', cx: r1(q[0]), cy: r1(q[1]), r: r1(1.4 + 3 * size) });
      else {
        var e = 1.6 + 2.6 * size, sw = r1(1.2 + 1.2 * size);
        add(g, 'line', { class: 'curx', x1: r1(q[0] - e), y1: r1(q[1] - e), x2: r1(q[0] + e), y2: r1(q[1] + e), 'stroke-width': sw });
        add(g, 'line', { class: 'curx', x1: r1(q[0] - e), y1: r1(q[1] + e), x2: r1(q[0] + e), y2: r1(q[1] - e), 'stroke-width': sw });
      }
    }
    var m0 = pt(ra + Math.PI / NBAR, 10), m1 = pt(ra + Math.PI / NBAR, RR - 22);
    add(g, 'line', { class: 'mark', x1: r1(m0[0]), y1: r1(m0[1]), x2: r1(m1[0]), y2: r1(m1[1]) });
    add(g, 'circle', { class: 'shaft', cx: CX, cy: CY, r: 7 });
  }
  function salient(g, ra, side) {   // a two-pole rotor with its own DC field: N and S pole faces (letters to one side)
    var A = 26 * RAD, w = 15, pp = function (u, v) { return [CX + u * Math.cos(ra) - v * Math.sin(ra), CY + u * Math.sin(ra) + v * Math.cos(ra)]; };
    var pts = [], R = RR, u0 = R * Math.cos(A), v0 = R * Math.sin(A);
    var seq = [[u0, -v0], 'arcN', [u0, v0], [u0 - 10, v0], [R - 26, w], [-(R - 26), w], [-(u0 - 10), v0], [-u0, v0], 'arcS', [-u0, -v0], [-(u0 - 10), -v0], [-(R - 26), -w], [R - 26, -w], [u0 - 10, -v0]];
    var poly2 = [];
    seq.forEach(function (x) {
      if (typeof x === 'string') { pts.push(x); return; }
      var q = pp(x[0], x[1]);
      if (!poly2.length) { poly2.push(q); pts.push(x); return; }
      else if (pts[pts.length - 1] === 'arcN' || pts[pts.length - 1] === 'arcS') {   // the pole face: an arc, as short straight pieces
        var a0 = Math.atan2(pts[pts.length - 2][1], pts[pts.length - 2][0]), a1 = Math.atan2(x[1], x[0]);
        if (a1 < a0) a1 += 2 * Math.PI;
        for (var k = 1; k <= 8; k++) { var aa = a0 + (a1 - a0) * k / 8, qq = pp(R * Math.cos(aa), R * Math.sin(aa)); poly2.push(qq); }
        pts.push(x); return;
      }
      poly2.push(q);
      pts.push(x);
    });
    add(g, 'polygon', { class: 'salient', points: ptsStr(poly2) });
    [[1, 'N'], [-1, 'S']].forEach(function (x) {   // the field winding on each pole's neck, and the pole's letter
      var a = pp(x[0] * (R - 44), -w - 4), b = pp(x[0] * (R - 30), -w - 4), c = pp(x[0] * (R - 30), w + 4), e = pp(x[0] * (R - 44), w + 4);
      add(g, 'path', { class: 'wind', d: 'M' + r1(a[0]) + ' ' + r1(a[1]) + 'L' + r1(b[0]) + ' ' + r1(b[1]) + 'L' + r1(c[0]) + ' ' + r1(c[1]) + 'L' + r1(e[0]) + ' ' + r1(e[1]) + 'Z' });
      var q = pp(x[0] * (R - 12), (side || 1) * x[0] * 17);
      add(g, 'text', { class: 'pole', x: r1(q[0]), y: r1(q[1] + 5.5), 'text-anchor': 'middle' }, x[1]);
    });
    add(g, 'circle', { class: 'shaft', cx: CX, cy: CY, r: 7 });
  }
  function poly(g, cls, pts) { if (pts.length > 1) add(g, 'polyline', { class: cls, points: pts.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') }); }
  function spinArc(g, cw, y) {   // a small curved arrow: which way the field turns
    var x = CX - 92, r = 11, a0 = cw ? -150 : -30, a1 = cw ? 60 : -240;
    var p0 = [x + r * Math.cos(a0 * RAD), y + r * Math.sin(a0 * RAD)], p1 = [x + r * Math.cos(a1 * RAD), y + r * Math.sin(a1 * RAD)];
    add(g, 'polyline', { class: 'spin', points: ptsStr(ringPts(x, y, r, a0 * RAD, (cw ? a1 : a1) * RAD, 16)) });
    var t = (a1 + (cw ? 90 : -90)) * RAD, hx = p1[0], hy = p1[1];
    add(g, 'path', { class: 'hR', d: 'M' + r1(hx + 6 * Math.cos(t)) + ' ' + r1(hy + 6 * Math.sin(t)) + 'L' + r1(hx - 5 * Math.cos(t) - 5 * Math.sin(t)) + ' ' + r1(hy - 5 * Math.sin(t) + 5 * Math.cos(t)) +
      'L' + r1(hx - 5 * Math.cos(t) + 5 * Math.sin(t)) + ' ' + r1(hy - 5 * Math.sin(t) - 5 * Math.cos(t)) + 'Z' });
  }

  // ---- the field view (i1) ----
  var WX0 = 304, WX1 = 546, WY = 136, WA = 70;
  function drawField(g, p, o, s, ask) {
    var P = +p.poles || 2, one = p.feed === 'L1', two = one ? 2 : P, pp = two / 2, sw = !!p.swap;
    var th = deg * RAD, cur = [Math.cos(th), Math.cos(th - 120 * RAD), Math.cos(th - 240 * RAD)];
    if (one) { cur[1] = 0; cur[2] = 0; }
    var feedOf = function (k) { return sw && k > 0 ? 3 - k : k; };   // which phase feeds the coil in place k
    var axis = function (k) { return -Math.PI / 2 + k * 120 * RAD; };  // the coil's axis (two poles)
    var sum = [0, 0];
    for (var k = 0; k < 3; k++) { var i = cur[feedOf(k)]; sum[0] += i * Math.cos(axis(k)); sum[1] += i * Math.sin(axis(k)); }
    var len = Math.hypot(sum[0], sum[1]), ea = Math.atan2(sum[1], sum[0]);
    var ma = -Math.PI / 2 + (ea + Math.PI / 2) / pp;   // the field's direction round the stator
    var hideSum = ask === 'dir' || ask === 'size' || ask === 'i', hideOthers = ask === 'i', hideThin = ask === 'dir';
    var back = add(g, 'g', {}), arrows = add(g, 'g', {}), labs = add(g, 'g', {});
    ring(back);
    for (var m = 0; m < pp; m++) for (var k2 = 0; k2 < 3; k2++) {
      var a = -Math.PI / 2 + (k2 * 120 * RAD) / pp + m * TAU / pp, ph = feedOf(k2) + 1;
      coilBlock(back, a, 'c' + ph, 15 * RAD / Math.max(1, pp * 0.75));
      if (m === 0 || pp <= 2) {
        var ca = Math.cos(a), side = ca > 0.3 ? 'start' : ca < -0.3 ? 'end' : 'middle', q = pt(a, side === 'middle' ? RO + 14 : RO + 7);
        add(labs, 'text', { class: 'tp' + ph, x: r1(q[0]), y: r1(q[1] + 5.5 + (side === 'middle' ? (Math.sin(a) > 0 ? 6 : -2) : 0)), 'text-anchor': side }, 'L' + ph);
      }
    }
    if (s.rotor) cage(back, rAng, 0, ma, pp, 0);
    var showTags = s.tags != null ? !!s.tags : two > 2;
    var tagOn = showTags && !hideSum && len > 0.05, scale = tagOn ? 0.8 : 1;   // with N and S inside the bore the arrow stops short of them
    if (tagOn) tags(labs, ma, two, RI - 12);
    var mode = s.arrows || 'all', units = !!s.units;
    // The thick arrow first, the coils' thin arrows over it, so a coil's arrow along the same line still shows.
    if (mode !== 'coils' && !hideSum) arrow(arrows, CX, CY, ma, U * scale * len, 'N', 16);
    else if (ask === 'dir') askTag(labs, CX, CY, 44, '?');
    else if (ask === 'size') askTag(labs, CX, CY + 44, 44, '?');
    if (two === 2 && mode !== 'sum' && !hideThin) {
      for (var k3 = 0; k3 < 3; k3++) {
        var ph3 = feedOf(k3);
        if (one && k3 > 0) continue;
        if (hideOthers && ph3 > 0) continue;
        arrow(arrows, CX, CY, axis(k3), U * scale * cur[ph3], String(ph3 + 1), 11);
      }
    }
    add(back, 'circle', { class: 'shaft', cx: CX, cy: CY, r: 4 });
    // Which way it turns, under the stator (lower when a coil label sits at the bottom).
    var cy = CY + RO + 30 + (pp === 2 ? 16 : 0);
    if (ask === 'turn') { add(labs, 'text', { class: 'ta', x: CX - 20, y: cy + 5, 'text-anchor': 'end' }, 'field turns'); askTag(labs, CX + 24, cy, 52, '?', 30); }
    else if (one) { add(labs, 'text', { class: 'ta', x: CX, y: cy + 5, 'text-anchor': 'middle' }, 'only coil L1 is fed:'); add(labs, 'text', { class: 'ta', x: CX, y: cy + 27, 'text-anchor': 'middle' }, 'the field only pulses'); cy += 22; }
    else {
      spinArc(labs, !sw, cy);
      add(labs, 'text', { class: 'ta', x: CX - 74, y: cy + 5 }, sw ? 'field turns anticlockwise' : 'field turns clockwise');
    }
    var bottom = cy + 18;
    if (s.waves !== false) bottom = Math.max(bottom, drawWaves(g, cur, one, ask, units, len));
    return { bottom: bottom, len: len, ang: ma };
  }
  function drawWaves(g, cur, one, ask, units, len) {
    var ipk = cfg.Ipk, xs = function (d) { return WX0 + (WX1 - WX0) * d / 360; }, ys = function (i) { return WY - WA * i; };
    add(g, 'text', { class: 'ta', x: WX0 - 10, y: 32 }, 'current (A)');
    add(g, 'line', { class: 'zero', x1: WX0, y1: WY, x2: WX1, y2: WY });
    add(g, 'line', { class: 'axis', x1: WX0, y1: WY - WA - 8, x2: WX0, y2: WY + WA + 8 });
    [[1, num(ipk)], [0, '0'], [-1, num(-ipk)]].forEach(function (t) { add(g, 'text', { class: 'tm', x: WX0 - 7, y: r1(ys(t[0]) + 5), 'text-anchor': 'end' }, t[1]); });
    add(g, 'text', { class: 'tm', x: (WX0 + WX1) / 2, y: WY + WA + 30, 'text-anchor': 'middle' }, 'one cycle');
    var peaks = [360, 120, 240];
    for (var k = 0; k < 3; k++) {
      if (one && k > 0) continue;
      if (ask === 'i' && k > 0) continue;
      var pts = [];
      for (var d = 0; d <= 360; d += 10) pts.push([xs(d), ys(Math.cos((d - 120 * k) * RAD))]);
      poly(g, 'w' + (k + 1), pts);
      add(g, 'text', { class: 'tp' + (k + 1), x: r1(xs(peaks[k]) + (k === 0 ? -4 : 0)), y: r1(ys(1) - 9), 'text-anchor': k === 0 ? 'end' : 'middle' }, 'L' + (k + 1));
    }
    var dc = ((deg % 360) + 360) % 360, cx = xs(dc);
    add(g, 'line', { class: 'cursor', x1: r1(cx), y1: WY - WA - 6, x2: r1(cx), y2: WY + WA + 6 });
    for (var k2 = 0; k2 < 3; k2++) {
      if ((one || ask === 'i') && k2 > 0) continue;
      add(g, 'circle', { class: 'pen' + (k2 + 1), cx: r1(cx), cy: r1(ys(cur[k2])), r: 5 });
    }
    var bottom = WY + WA + 34;
    if (units || ask === 'i') {   // the currents at this instant, each coil's field in units, and the three added
      var y = WY + WA + 60, d1 = function (v) { return String(+(+v).toFixed(1)).replace('-', '−'); }, d2 = function (v) { return String(+(+v).toFixed(2)).replace('-', '−'); };
      [0, 1, 2].forEach(function (k3) {
        var x = WX0 - 12 + k3 * 91;
        add(g, 'text', { class: 'tp' + (k3 + 1), x: x, y: y }, 'L' + (k3 + 1));
        if (ask === 'i' && k3 > 0) askTag(g, x + 46, y - 6, 44, '?', 28);
        else add(g, 'text', { class: 't', x: x + 29, y: y }, one && k3 > 0 ? 'off' : d1(cur[k3] * ipk) + ' A');
      });
      bottom = y + 14;
      if (ask !== 'i') {
        add(g, 'text', { class: 't', x: WX0 - 10, y: y + 26 }, 'coil fields: ' + [0, 1, 2].map(function (k4) { return d2(cur[k4]); }).join(', '));
        add(g, 'text', { class: 'tn', x: WX0 - 10, y: y + 50 }, 'added:');
        if (ask === 'size') askTag(g, WX0 + 82, y + 44, 44, '?', 28);
        else add(g, 'text', { class: 'tn', x: WX0 + 56, y: y + 50 }, d2(len) + ' units');
        bottom = y + 62;
      }
    }
    return bottom;
  }

  // ---- the torque view (i2, i3, i4) ----
  var TX0 = 322, TX1 = 540, TY0 = 46, TY1 = 236, YMAX = 3;
  function drawTorque(g, p, o, s, ask) {
    var m = cond(p, s), kind = s.loadline || 'flat', L = +p.load, P = cfg.poles, pp = P / 2;
    var xmax = s.vf ? 120 * cfg.f.max / P : m.Ns50;
    var xs = function (N) { return TX0 + (TX1 - TX0) * N / xmax; }, ys = function (T) { return TY1 - (TY1 - TY0) * Math.min(T, YMAX) / YMAX; };
    var back = add(g, 'g', {}), mid = add(g, 'g', {}), labs = add(g, 'g', {});
    var hideState = ask === 'stall';
    // The machine.
    ring(back);
    var lag = Math.atan2(o.s, IA);
    cage(back, rAng, ask === 'I' ? 0 : o.I, fAng, pp, lag);
    if (s.tags) tags(labs, fAng, P, (RI + RO) / 2);
    arrow(mid, CX, CY, fAng, RI - 12, 'N', 16);
    var cy = CY + RO + 30, bottom = cy + 14;
    if (!hideState) {
      if (s.lock) add(labs, 'text', { class: 'ta', x: CX, y: cy + 5, 'text-anchor': 'middle' }, 'rotor held still');
      else if (o.stall) add(labs, 'text', { class: 'tw', x: CX, y: cy + 5, 'text-anchor': 'middle' }, s.run === 'start' ? 'Will not start' : 'Stalled');
      else if (o.N >= o.Ns - 1e-6) add(labs, 'text', { class: 'ta', x: CX, y: cy + 5, 'text-anchor': 'middle' }, 'no load: no slip');
    }
    if (s.meter) bottom = drawMeter(labs, o, ask, cy + 28);
    // The plot.
    add(g, 'text', { class: 'ta', x: TX0 - 30, y: 30 }, 'torque (× full load)');
    add(mid, 'line', { class: 'axis', x1: TX0, y1: TY1, x2: TX1, y2: TY1 });
    add(mid, 'line', { class: 'axis', x1: TX0, y1: TY0 - 6, x2: TX0, y2: TY1 });
    for (var t = 1; t <= YMAX; t++) {
      add(mid, 'line', { class: 'grid', x1: TX0, y1: r1(ys(t)), x2: TX1, y2: r1(ys(t)) });
      add(g, 'text', { class: 'tm', x: TX0 - 8, y: r1(ys(t) + 5), 'text-anchor': 'end' }, String(t));
    }
    add(g, 'text', { class: 'tm', x: TX0 - 8, y: TY1 + 5, 'text-anchor': 'end' }, '0');
    [1, 2, 3].forEach(function (k) { var N = xmax * k / 3; add(g, 'text', { class: 'tm', x: r1(xs(N)), y: TY1 + 21, 'text-anchor': 'middle' }, num(N)); });
    add(g, 'text', { class: 'tm', x: (TX0 + TX1) / 2, y: TY1 + 44, 'text-anchor': 'middle' }, 'speed (rpm)');
    bottom = Math.max(bottom, TY1 + 50);
    var curveOf = function (mm) {   // denser near synchronous speed, where the curve falls steeply
      var pts = [], Np = Math.max(0, mm.Ns - SPK * mm.Ns50);
      for (var k = 0; k <= 24; k++) { var N = Np * k / 24; pts.push([xs(N), ys(motorT(mm, N))]); }
      for (var k2 = 1; k2 <= 24; k2++) { var N2 = Np + (mm.Ns - Np) * k2 / 24; pts.push([xs(N2), ys(motorT(mm, N2))]); }
      return pts;
    };
    var hideCurve = ask === 'curve' || ask === 'Tst' || ask === 'start';
    var hideDot = hideCurve || ask === 'N' || ask === 's' || ask === 'fr' || ask === 'T' || ask === 'point' || ask === 'stall';
    var ghostOn = false, pl = [];   // the plot's moving labels, placed clear of its lines by K.labels
    if (!s.vf && p.starter && p.starter !== 'dol') {   // the direct-on-line curve to compare
      var md = cond({ starter: 'dol' }, {}); poly(mid, 'ghost', curveOf(md)); ghostOn = true;
      var gp = Math.max(0, md.Ns - SPK * md.Ns50);
      if (m.tq < 0.8) pl.push({ x: xs(gp), y: ys(TMAX) - 10, text: 'direct on line', anchor: 'middle', size: 16, class: 'tm' });
    }
    if (s.vf && s.ghost) {
      var m5 = cond({ f: cfg.rated.f }, { vf: true }); poly(mid, 'ghost', curveOf(m5)); ghostOn = true;
      if (Math.abs(m.f - cfg.rated.f) > 0.01) pl.push({ x: xs(m5.Ns) - 4, y: ys(0.35), text: num(cfg.rated.f) + ' Hz', anchor: 'end', size: 16, class: 'tm' });
    }
    // The load's line.
    if (kind !== 'none') {
      var lp = [];
      for (var k = 0; k <= (kind === 'flat' ? 1 : 30); k++) { var N = xmax * k / (kind === 'flat' ? 1 : 30), T = loadT(kind, N, L); if (T <= YMAX) lp.push([xs(N), ys(T)]); }
      poly(mid, 'loadl', lp);
      add(g, 'line', { class: 'loadl', x1: TX1 - 62, y1: 25, x2: TX1 - 42, y2: 25 });   // its name in the plot's top row, always clear
      add(g, 'text', { class: 'ta', x: TX1, y: 30, 'text-anchor': 'end' }, 'load');
    }
    if (m.over) {
      add(labs, 'text', { class: 'tw', x: (TX0 + TX1) / 2 + 10, y: TY0 + 50, 'text-anchor': 'middle' }, 'Too much flux:');
      add(labs, 'text', { class: 'tw', x: (TX0 + TX1) / 2 + 10, y: TY0 + 72, 'text-anchor': 'middle' }, 'the iron saturates');
    } else if (!hideCurve) {
      poly(mid, 'curve', curveOf(m));
      var name = s.vf ? num(m.f) + ' Hz' : { stardelta: 'star-delta', auto: 'autotransformer', soft: 'soft starter' }[p.starter] || '';
      var peakN = Math.max(0, m.Ns - SPK * m.Ns50), peakT = motorT(m, peakN);
      if (name && !(s.vf && Math.abs(m.f - cfg.rated.f) < 0.01 && ghostOn)) pl.push({ x: K.clamp(xs(peakN), TX0 + 34, TX1 - 40), y: ys(peakT) - 10, text: name, anchor: 'middle', size: 16, class: 'tn' });
      if (s.marks) {
        add(mid, 'circle', { class: 'pt', cx: r1(xs(0)), cy: r1(ys(o.Tst)), r: 5 });
        pl.push({ x: xs(0) + 10, y: ys(o.Tst) - 12, text: 'starting', anchor: 'start', size: 16, class: 't' });
        if (peakN > 0) { add(mid, 'circle', { class: 'pt', cx: r1(xs(peakN)), cy: r1(ys(peakT)), r: 5 }); pl.push({ x: xs(peakN), y: ys(peakT) - 12, text: 'breakdown', anchor: 'middle', size: 16, class: 't' }); }
      }
      if (s.meter && ask !== 'Tst' && ask !== 'start') add(mid, 'circle', { class: 'pt', cx: r1(xs(0)), cy: r1(ys(o.Tst)), r: 5 });   // its value under the meter
    }
    if (ask === 'curve') askTag(labs, (TX0 + TX1) / 2, (TY0 + TY1) / 2, 44, '?');
    // Where it runs.
    if (!hideDot && !m.over) {
      var dx = r1(xs(o.N)), dy = r1(ys(o.T));
      if (o.N > 1) add(mid, 'line', { class: 'guide', x1: dx, y1: dy, x2: dx, y2: TY1 });
      add(mid, 'line', { class: 'guide', x1: dx, y1: dy, x2: TX0, y2: dy });
      add(mid, 'circle', { class: 'opt' + (o.stall ? ' warn' : ''), cx: dx, cy: dy, r: 7 });
      if (s.marks && !o.stall) pl.push({ x: dx - 12, y: dy + 22, text: 'running', anchor: 'end', size: 16, class: 'tn' });
    } else if (ask === 'stall') askTag(labs, CX, cy - 4, 52, '?', 28);   // where "Stalled" / "Will not start" shows, clear of the meter
    else if (ask === 'point') askTag(labs, (TX0 + TX1) / 2, ys(0.5), 44, '?');   // low in the middle, clear of the curve's hump
    else if ((ask === 'N' || ask === 's' || ask === 'fr' || ask === 'T') && (s.readouts || []).indexOf(ask) < 0) askTag(labs, (TX0 + TX1) / 2 + 30, ys(2.6), 44, '?');
    if (pl.length) K.labels(add(g, 'g', {}), pl, { avoid: mid });
    return { bottom: bottom, m: m };
  }
  // At standstill, paired: the line current on a meter (× full load, and amps if the lesson gives them) and, under it,
  // the starting torque (× full load), the left end of the curve.
  function drawMeter(g, o, ask, y) {
    var X0 = 28, X1 = 236, top = 8;
    add(g, 'text', { class: 'ta', x: X0, y: y }, 'line current at standstill');
    add(g, 'rect', { class: 'mbox', x: X0, y: y + 10, width: X1 - X0, height: 18, rx: 3 });
    for (var k = 2; k < top; k += 2) { var tx = r1(X0 + (X1 - X0) * k / top); add(g, 'line', { class: 'tick', x1: tx, y1: y + 10, x2: tx, y2: y + 28 }); }
    if (ask === 'Ist' || ask === 'start') askTag(g, X0 + 30, y + 44, 52, '?', 28);
    else {
      var w = (X1 - X0) * Math.min(o.Ist, top) / top;
      if (w > 1) add(g, 'rect', { class: 'mfill', x: X0, y: y + 10, width: r1(w), height: 18, rx: 3 });
      var txt = K.fmt(o.Ist, { decimals: 1 }) + ' × full load';
      if (cfg.amps) txt = num(Math.round(o.Ist * cfg.amps)) + ' A, ' + txt;
      add(g, 'text', { class: 'tb', x: X0, y: y + 50 }, txt);
    }
    add(g, 'text', { class: 'ta', x: X0, y: y + 78 }, 'starting torque');
    if (ask === 'Tst' || ask === 'start') askTag(g, X0 + 150, y + 72, 52, '?', 28);
    else add(g, 'text', { class: 'tb', x: X0 + 124, y: y + 78 }, K.fmt(o.Tst, { decimals: 2 }) + ' × full load');
    return y + 88;
  }

  // ---- the sync view (i6) ----
  function drawSync(g, p, o, s, ask) {
    var gen = s.machine !== 'motor', panel = s.panel || 'none';
    var back = add(g, 'g', {}), mid = add(g, 'g', {}), labs = add(g, 'g', {});
    ring(back);
    var off = panel === 'waves' && brk !== 'closed';   // not yet on the busbar: no load, no stator field
    var dlt = panel === 'waves' ? 0 : (o.pull && ask !== 'pull' ? 90 * RAD + slipAng : o.delta * RAD);
    var ra = off ? rAng : fAng + (gen ? dlt : -dlt);
    salient(back, ra, gen ? 1 : -1);
    if (!off && ask !== 'delta') arrow(mid, CX, CY, fAng, RI - 10, 'N', 16);   // asked, the angle between the arrows would show it
    arrow(mid, CX, CY, ra, RR - 6, 'R', 13);
    var cy = CY + RO + 30, bottom = cy + 14;
    if (!off && panel === 'angle' && ask !== 'delta' && Math.abs(dlt) > 10 * RAD && !(o.pull && ask !== 'pull')) {
      var a0 = Math.min(fAng, ra), a1 = Math.max(fAng, ra), r = 34, q0 = pt(a0, r), q1 = pt(a1, r);
      add(mid, 'polyline', { class: 'arc', points: ptsStr(ringPts(CX, CY, r, a0, a1, 12)) });
      var lq = pt((a0 + a1) / 2, r + 14);
      add(labs, 'text', { class: 'tb', x: r1(lq[0]), y: r1(lq[1] + 5), 'text-anchor': 'middle' }, 'δ');
    }
    if (panel === 'waves') {
      var mt = matchOf(o, p), items = [['voltage', mt.V], ['frequency', mt.f], ['phase', mt.ph], ['sequence', mt.seq]];
      items.forEach(function (it, k) {
        var x = 24 + (k % 2) * 118, y = cy + 4 + Math.floor(k / 2) * 26;
        add(labs, 'text', { class: 't', x: x, y: y }, it[0]);
        var tx = x + (k % 2 ? 84 : 80);
        if (ask === 'match') askTag(labs, tx + 6, y - 6, 26, '?', 24);
        else add(labs, 'text', { class: it[1] ? 'tb' : 'tw', x: tx, y: y }, it[1] ? '✓' : '✗');
      });
      bottom = cy + 40;
      bottom = Math.max(bottom, drawBusWaves(g, p, o, ask));
    } else {
      add(labs, 'text', { class: 'tn', x: CX - 4, y: cy - 2, 'text-anchor': 'end' }, 'stator field');
      add(labs, 'text', { class: 'ta', x: CX + 4, y: cy - 2 }, 'rotor field');
      if (panel === 'angle') bottom = Math.max(bottom, drawAngle(g, o, ask));
    }
    return { bottom: bottom };
  }
  var BX0 = 304, BX1 = 546, BWY = 172, BWA = 48;
  function drawBusWaves(g, p, o, ask) {
    // The one-line sketch: the machine's lead, its breaker, the busbar.
    var y = 40, closed = brk === 'closed', bad = brk === 'tripped' && ask !== 'surge';
    add(g, 'text', { class: 't', x: BX0 - 10, y: y + 5 }, 'machine');
    add(g, 'line', { class: 'wire', x1: 374, y1: y, x2: 410, y2: y });
    add(g, 'circle', { class: 'term', cx: 412, cy: y, r: 3.5 });
    add(g, 'line', { class: 'blade' + (bad ? ' warn' : ''), x1: 414, y1: y, x2: closed ? 448 : 444, y2: closed ? y : y - 17 });
    add(g, 'circle', { class: 'term', cx: 450, cy: y, r: 3.5 });
    add(g, 'line', { class: 'wire', x1: 452, y1: y, x2: 496, y2: y });
    add(g, 'line', { class: 'bus', x1: 498, y1: y - 26, x2: 498, y2: y + 26 });
    add(g, 'text', { class: 't', x: 508, y: y + 5 }, 'bus');
    add(g, 'text', { class: 'tm', x: 430, y: y + 26, 'text-anchor': 'middle' }, 'breaker');
    var msg = y + 48;
    if (ask !== 'surge') {
      if (closed) add(g, 'text', { class: 'tb', x: (BX0 + BX1) / 2, y: msg, 'text-anchor': 'middle' }, 'Closed in step: no surge');
      else if (bad) add(g, 'text', { class: 'tw', x: (BX0 + BX1) / 2, y: msg, 'text-anchor': 'middle' }, 'Surge! Closed out of step');
    }
    // The waves: the busbar's (dashed) and the machine's, one phase, over two of the busbar's cycles.
    var fb = cfg.bus.f, Tw = 2 / fb, xs = function (t) { return BX0 + (BX1 - BX0) * t / Tw; };
    add(g, 'line', { class: 'zero', x1: BX0, y1: BWY, x2: BX1, y2: BWY });
    var amp = function (V) { return BWA * V / cfg.bus.V; };
    var pb = [], pm = [], Am = closed ? amp(cfg.bus.V) : amp(o.Vm), fm = closed ? fb : o.fm, ph = closed ? 0 : phase, NW = 48;
    var hideM = ask === 'Vm' || ask === 'fm', ro = S().readouts || [], own = ro.indexOf('Vm') < 0 && ro.indexOf('fm') < 0;
    for (var k = 0; k <= NW; k++) {
      var t = Tw * k / NW;
      pb.push([xs(t), BWY - amp(cfg.bus.V) * Math.sin(TAU * fb * t)]);
      pm.push([xs(t), BWY - Am * Math.sin(TAU * fm * t + ph * RAD)]);
    }
    poly(g, 'wB', pb);
    if (!hideM) poly(g, 'wM', pm);
    var ky = BWY + BWA * 1.5 + 22;
    add(g, 'line', { class: 'wB', x1: BX0 - 6, y1: ky - 5, x2: BX0 + 18, y2: ky - 5 });
    add(g, 'text', { class: 't', x: BX0 + 24, y: ky }, 'busbar ' + num(cfg.bus.V) + ' V, ' + num(fb) + ' Hz');
    add(g, 'line', { class: 'wM', x1: BX0 - 6, y1: ky + 19, x2: BX0 + 18, y2: ky + 19 });
    add(g, 'text', { class: 't', x: BX0 + 24, y: ky + 24 }, 'machine' + (own && !hideM ? ' ' + num(Math.round(closed ? cfg.bus.V : o.Vm)) + ' V, ' + K.fmt(closed ? fb : o.fm, { decimals: 1 }) + ' Hz' : ''));
    if (hideM) askTag(g, (BX0 + BX1) / 2, BWY, 44, '?');
    return ky + 34;
  }
  var AX0 = 322, AX1 = 540, AY0 = 56, AY1 = 236;
  function drawAngle(g, o, ask) {
    var xs = function (d) { return AX0 + (AX1 - AX0) * d / 180; }, ys = function (v) { return AY1 - (AY1 - AY0) * v / 1.15; };
    add(g, 'text', { class: 'ta', x: AX0 - 12, y: 34 }, 'power (a sketch)');
    add(g, 'line', { class: 'axis', x1: AX0, y1: AY1, x2: AX1, y2: AY1 });
    add(g, 'line', { class: 'axis', x1: AX0, y1: AY0 - 6, x2: AX0, y2: AY1 });
    [0, 90, 180].forEach(function (d) { add(g, 'text', { class: 'tm', x: r1(xs(d)), y: AY1 + 21, 'text-anchor': 'middle' }, d + '°'); });
    add(g, 'text', { class: 'tm', x: (AX0 + AX1) / 2, y: AY1 + 44, 'text-anchor': 'middle' }, 'power angle δ');
    var pulled = o.pull && ask !== 'pull';
    if (!pulled) add(g, 'line', { class: 'guide', x1: r1(xs(90)), y1: r1(ys(1)), x2: r1(xs(90)), y2: AY1 });
    var pts = []; for (var d = 0; d <= 180; d += 7.5) pts.push([xs(d), ys(Math.sin(d * RAD))]);
    poly(g, 'curve', pts);
    add(g, 'text', { class: 'tn', x: r1(xs(90)), y: r1(ys(1) - 12), 'text-anchor': 'middle' }, 'peak');
    if (ask === 'delta') askTag(g, xs(45), ys(0.5), 44, '?');
    else {
      var dd = pulled ? ((90 + slipAng / RAD) % 360) : o.delta;
      if (dd <= 180) add(g, 'circle', { class: 'opt' + (pulled ? ' warn' : ''), cx: r1(xs(dd)), cy: r1(ys(Math.sin(dd * RAD))), r: 7 });
    }
    if (pulled) {
      add(g, 'text', { class: 'tw', x: (AX0 + AX1) / 2 + 10, y: AY1 - 40, 'text-anchor': 'middle' }, 'Pulled out of step:');
      add(g, 'text', { class: 'tw', x: (AX0 + AX1) / 2 + 10, y: AY1 - 18, 'text-anchor': 'middle' }, 'the rotor slips a pole');
    }
    return AY1 + 50;
  }

  // ---- the whole picture ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), view = viewOf(s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {}), r, words;
    if (view === 'field') {
      r = drawField(g, p, o, s, ask);
      words = 'An end-on stator with three coils 120 degrees apart, L1, L2 and L3' + (p.swap ? ', leads L2 and L3 swapped' : '') + (p.feed === 'L1' ? ', only coil L1 fed' : '') +
        '. ' + (ask === 'dir' || ask === 'size' ? 'The field arrow is the question.' : 'The field arrow, the coils\' fields added, ' + (p.feed === 'L1' ? 'only grows, shrinks and flips on one line.' : 'keeps its length and turns ' + (p.swap ? 'anticlockwise.' : 'clockwise.'))) +
        (s.waves !== false ? ' Beside it, the three current waves over one cycle, with a cursor at this instant.' : '');
    } else if (view === 'torque') {
      r = drawTorque(g, p, o, s, ask);
      words = 'An induction motor end-on: the stator\'s turning field and a squirrel-cage rotor ' + (s.lock ? 'held still' : 'turning a little slower') +
        ', its bars carrying current. Beside it, the torque-speed plot: the motor\'s curve, the load\'s line' + (/^(N|s|fr|T|point|stall|curve)$/.test(ask) ? '; where it runs is the question.' : ' and a dot where they meet' + (o.stall ? ': stalled.' : '.'));
    } else {
      r = drawSync(g, p, o, s, ask);
      words = 'A synchronous machine end-on: a two-pole rotor with its own DC field, locked to the stator\'s turning field.' +
        (s.panel === 'waves' ? ' Beside it, its voltage wave against the busbar\'s, and a breaker, ' + (brk === 'closed' ? 'closed.' : 'open.') : s.panel === 'angle' ? ' Beside it, power against the power angle, peaking at 90 degrees.' : '');
    }
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(r.bottom + 6));
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function want(s) {
    if (s.controls) return s.controls;
    var v = viewOf(s);
    if (v === 'field') return ['play', 'ang'];
    if (v === 'torque') return s.vf ? ['f'] : (s.loadline || 'flat') === 'flat' ? ['load'] : s.starter ? ['starter'] : [];
    return s.panel === 'waves' ? ['If', 'n', 'breaker'] : ['pload'];
  }
  var ASKS = { hz: ['Ns'], poles: ['Ns'], swap: ['turn'], f: ['curve', 'V', 'Ns'], load: ['stall'], starter: ['Ist', 'Tst', 'start'], tap: ['Ist', 'Tst', 'start'], vs: ['Ist', 'Tst', 'start'],
    n: ['fm', 'Nr'], If: ['Vm'], pload: ['delta', 'pull'], breaker: ['surge'] };
  function arrange(p) {
    var s = S(), ask = askOf(), w = want(s);
    var on = function (id) { return w.indexOf(id) >= 0 && !(ASKS[id] && ASKS[id].indexOf(ask) >= 0); };
    var flat = (s.loadline || 'flat') === 'flat';   // the load slider moves only a flat load line
    Object.keys(C).forEach(function (id) { vis(C[id].el, on(id) && (id !== 'tap' || p.starter === 'auto') && (id !== 'vs' || p.starter === 'soft') && (id !== 'load' || flat)); });
    if (spinBtn) vis(spinBtn.el, on('play'));
    if (brkBtn) vis(brkBtn.el, on('breaker'));
    var asked = s.readouts || [], any = false;
    Object.keys(RO_).forEach(function (id) { var x = asked.indexOf(id) >= 0; RO_[id].el.style.display = x ? '' : 'none'; any = any || x; });
    card.readouts.style.display = any ? '' : 'none';
    if (spinBtn) spinBtn.setLabel(spinning ? 'Pause' : 'Spin');
    if (brkBtn) brkBtn.setLabel(brk === 'closed' ? 'Open the breaker' : 'Close the breaker');
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      poles: lesson.poles || 4, rated: deep({ V: 400, f: 50 }, lesson.rated), bus: deep({ V: 440, f: 60 }, lesson.bus), Ipk: lesson.Ipk || 10, amps: lesson.amps || 0,
      f: deep({ min: 2.5, max: 60, step: 0.5, value: 50 }, lesson.f), load: deep({ min: 0, max: 3, step: 0.1, value: 1 }, lesson.load),
      vs: deep({ min: 20, max: 100, step: 1, value: 50 }, lesson.vs), n: deep({ min: 1740, max: 1860, step: 1, value: 1782 }, lesson.n),
      If: deep({ min: 50, max: 150, step: 1, value: 80 }, lesson.If), pload: deep({ min: 0, max: 120, step: 1, value: 50 }, lesson.pload),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 310', width: '100%', role: 'img', 'aria-label': 'An end-on view of a machine' });
    card.fig.appendChild(svg);
    vals = { feed: 'three', hz: '50', poles: '2', swap: false, ang: 0, starter: 'dol', tap: '65', vs: cfg.vs.value, load: cfg.load.value, f: cfg.f.value,
      If: cfg.If.value, n: cfg.n.value, seq: false, pload: cfg.pload.value };
    // Only the controls some step uses are made (the self-test moves every control on the page, in every lesson).
    var used = {}, list = typeof STEPS !== 'undefined' && Array.isArray(STEPS) ? STEPS : [];
    list.forEach(function (d) { want((d && d.state) || {}).forEach(function (id) { used[id] = true; }); });
    if (used.starter) { used.tap = true; used.vs = true; }
    var into = card.controls, mk = function (id, make) { if (used[id]) C[id] = make(); };
    mk('feed', function () { return K.choice({ id: 'feed', label: 'Coils fed', options: [{ value: 'three', label: 'All three' }, { value: 'L1', label: 'Coil L1 only' }], value: 'three', into: into }); });
    mk('hz', function () { return K.choice({ id: 'hz', label: 'Supply frequency', options: [{ value: '50', label: '50 Hz' }, { value: '60', label: '60 Hz' }], value: '50', into: into }); });
    mk('poles', function () { return K.choice({ id: 'poles', label: 'Poles', options: ['2', '4', '6', '8'].map(function (v) { return { value: v, label: v }; }), value: '2', into: into }); });
    mk('swap', function () { return K.toggle({ id: 'swap', label: 'Swap leads L2 and L3', value: false, into: into }); });
    mk('ang', function () { return K.control({ id: 'ang', label: 'Point in the cycle', min: 0, max: 359, step: 1, value: 0, snap: [0, 120, 240], fmt: function (v) { return Math.round(v) + '°'; }, into: into }); });
    mk('starter', function () { return K.choice({ id: 'starter', label: 'Starter', options: [{ value: 'dol', label: 'DOL' }, { value: 'stardelta', label: 'Star-delta' }, { value: 'auto', label: 'Auto' }, { value: 'soft', label: 'Soft' }], value: 'dol', into: into }); });
    mk('tap', function () { return K.choice({ id: 'tap', label: 'Tap', options: [{ value: '50', label: '50%' }, { value: '65', label: '65%' }, { value: '80', label: '80%' }], value: '65', into: into }); });
    mk('vs', function () { return K.control({ id: 'vs', label: 'Soft-start voltage', min: cfg.vs.min, max: cfg.vs.max, step: cfg.vs.step, value: cfg.vs.value, snap: [100 / 3, 50], fmt: function (v) { return Math.round(v) + '%'; }, into: into }); });
    mk('load', function () { return K.control({ id: 'load', label: 'Load torque', min: cfg.load.min, max: cfg.load.max, step: cfg.load.step, value: cfg.load.value, snap: [1, 2, 2.5], fmt: function (v) { return K.fmt(v, { decimals: 1 }) + ' ×'; }, into: into }); });
    mk('f', function () { return K.control({ id: 'f', label: 'Drive frequency f', min: cfg.f.min, max: cfg.f.max, step: cfg.f.step, value: cfg.f.value, snap: [2.5, 25, 40, 50], fmt: function (v) { return K.fmt(v, { decimals: v % 1 ? 1 : 0 }) + ' Hz'; }, into: into }); });
    mk('If', function () { return K.control({ id: 'If', label: 'Field current', min: cfg.If.min, max: cfg.If.max, step: cfg.If.step, value: cfg.If.value, snap: [100], fmt: function (v) { return Math.round(v) + '%'; }, into: into }); });
    mk('n', function () { return K.control({ id: 'n', label: 'Engine speed n', min: cfg.n.min, max: cfg.n.max, step: cfg.n.step, value: cfg.n.value, snap: [1782, 1800], fmt: function (v) { return Math.round(v) + ' rpm'; }, into: into }); });
    mk('seq', function () { return K.toggle({ id: 'seq', label: 'Incoming sequence reversed', value: false, into: into }); });
    mk('pload', function () { return K.control({ id: 'pload', label: 'Shaft load (% of peak)', min: cfg.pload.min, max: cfg.pload.max, step: cfg.pload.step, value: cfg.pload.value, snap: [50, 100], fmt: function (v) { return Math.round(v) + '%'; }, into: into }); });
    if (used.play) spinBtn = K.button({ label: 'Pause', secondary: true, into: into, press: function () { if (card.asking()) return; spinning = !spinning; arrange(last ? last.p : vals); } });
    if (used.breaker) brkBtn = K.button({ label: 'Close the breaker', into: into, press: function () {
      if (card.asking() || !last) return;
      if (brk === 'closed') brk = 'open';
      else { var mt = matchOf(last.o, last.p); brk = mt.V && mt.f && mt.ph && mt.seq ? 'closed' : 'tripped'; }
      brkKey = [last.p.n, last.p.If, last.p.seq].join('|');
      arrange(last.p); draw();
    } });
    var R = function (id, label, fmt) { RO_[id] = K.readout({ id: id, label: label, fmt: fmt, into: card.readouts }); };
    var dec = function (d, u) { return function (v) { return K.fmt(v, { decimals: d }) + (u ? ' ' + u : ''); }; };
    R('Ns', 'Synchronous speed Ns', dec(0, 'rpm'));
    R('N', 'Rotor speed N', dec(0, 'rpm'));
    R('s', 'Slip s', function (v) { return String(+(+v).toFixed(3)); });
    R('fr', 'Rotor frequency', dec(1, 'Hz'));
    R('I', 'Rotor current (× full load)', dec(1));
    R('T', 'Torque (× full load)', dec(2));
    R('V', 'Drive voltage', dec(0, 'V'));
    R('flux', 'Flux (share of rated)', dec(2));
    R('P', 'Fan power (share at 50 Hz)', dec(2));
    R('fm', 'Machine frequency', dec(1, 'Hz'));
    R('Vm', 'Machine voltage', dec(0, 'V'));
    R('delta', 'Power angle δ', function (v) { return v < 0 ? 'slipping' : K.fmt(v, { decimals: 0 }) + '°'; });
    R('Nr', 'Rotor speed', dec(0, 'rpm'));
    var merged = function (p) { var q = {}; Object.keys(vals).forEach(function (k) { q[k] = vals[k]; }); Object.keys(C).forEach(function (k) { if (p[k] != null) q[k] = p[k]; }); return q; };
    K.model(function (p) { return solve(merged(p), S()); });
    K.update(function (p, o) {
      var s = S(), asking = !!askOf();
      p = merged(p);
      Object.keys(C).forEach(function (k) { vals[k] = p[k]; });
      if (C.ang && (seenAng === null || +p.ang !== seenAng)) {   // the cycle slider moved: Dan's (it pauses the spin), or a step's
        if (+p.ang === setAng.snap) deg = setAng.exact;
        else { if (seenAng !== null && spinning && viewOf(s) === 'field') spinning = false; deg = +p.ang; }
        seenAng = +p.ang;
      }
      var key = [p.n, p.If, p.seq].join('|');
      if (brk !== 'open' && key !== brkKey) brk = 'open';   // a slider moved after closing: it opens again
      if (!o.pull) slipAng = 0;
      last = { p: p, o: o };
      wasAsking = asking;
      arrange(p);
      draw();
    });
    anim = K.anim({
      button: false, autoplay: true,
      step: function (dt) {
        if (!last) return;
        var s = S(), v = viewOf(s), o = last.o;
        if (!card.asking()) {
          if (v === 'field') {
            if (!spinning && !s.rotor) return;   // nothing moves: no redraw
            if (spinning) {
              deg = (deg + 360 * dt / CYCLE) % 360;
              if (C.ang) { C.ang.set(deg, true); seenAng = C.ang.get(); setAng = { snap: seenAng, exact: deg }; }
              rAng += TAU * dt / CYCLE / ((+last.p.poles || 2) / 2) * 0.95;
            }
          } else if (v === 'torque') {
            var w = TAU / TURN * o.Ns / (120 * cfg.rated.f / cfg.poles);
            fAng += w * dt; rAng += w * dt * (o.Ns > 0 ? o.N / o.Ns : 0);
          } else {
            var ws = TAU / TURN * o.Ns / (120 * cfg.rated.f / cfg.poles);
            fAng += ws * dt;
            rAng += TAU / TURN * (+last.p.n) / (120 * cfg.rated.f / cfg.poles) * dt;
            if (s.panel === 'waves' && brk !== 'closed') phase = (phase + 360 * (o.fm - cfg.bus.f) * dt) % 360;
            if (o.pull) slipAng += TAU * 0.3 * dt;
          }
        }
        draw();
      },
    });

    // Known answers, worked by hand.
    var st = function (x) { return x; };
    var field = function (th, swap, one) {   // the coils' fields added, as drawn: [length, screen angle in degrees]
      var cur = [Math.cos(th * RAD), Math.cos((th - 120) * RAD), Math.cos((th - 240) * RAD)], sx = 0, sy = 0;
      if (one) { cur[1] = 0; cur[2] = 0; }
      for (var k = 0; k < 3; k++) { var i = cur[swap && k > 0 ? 3 - k : k], a = -90 + 120 * k; sx += i * Math.cos(a * RAD); sy += i * Math.sin(a * RAD); }
      return [Math.hypot(sx, sy), Math.atan2(sy, sx) / RAD];
    };
    K.check('As L1 peaks at 10 A, L2 and L3 read −5 A; the three fields add to 1 + 0.5 × cos 60° + 0.5 × cos 60° = 1.5 units along coil L1', function () {
      var f0 = field(0, false, false);
      return K.near(10 * Math.cos(-120 * RAD), -5, 1e-9) && K.near(f0[0], 1.5, 1e-9) && K.near(f0[1], -90, 1e-9) && K.near(1 + 0.5 * 0.5 * 2, 1.5, 1e-12);
    });
    K.check('The field keeps 1.5 units at every instant and points along coil L2 a third of a cycle later (it turns clockwise); swapping L2 and L3 turns it the other way; coil L1 alone only pulses on one line', function () {
      var ok = K.linspace(0, 360, 37).every(function (th) { var a = field(th, false, false); return K.near(a[0], 1.5, 1e-9) && K.near(wrap180(a[1] - (-90 + th)), 0, 1e-7); });
      var b = field(120, false, false), c = field(120, true, false), d = field(60, false, true), e = field(150, false, true);
      return ok && K.near(b[1], 30, 1e-7) && K.near(wrap180(c[1] - (-210)), 0, 1e-7) && K.near(d[0], 0.5, 1e-9) && K.near(Math.abs(wrap180(d[1])), 90, 1e-7) && K.near(Math.abs(wrap180(e[1])), 90, 1e-7);
    });
    K.check('Ns = 120 × f ÷ P: 3000 rpm for 2 poles and 1500 rpm for 4 on 50 Hz; 1800 rpm for 4 poles and 1200 for 6 on 60 Hz; 750 rpm for 8 poles on 50 Hz', function () {
      var ns = function (hz, P) { return solve({ hz: hz, poles: P }, { view: 'field' }).Ns; };
      return ns(50, 2) === 3000 && ns(50, 4) === 1500 && ns(60, 4) === 1800 && ns(60, 6) === 1200 && ns(50, 8) === 750;
    });
    var tq = function (x, sx) { return solve(Object.assign({ load: 1, starter: 'dol', tap: '65', vs: 50, f: 50, n: 1800, If: 100, pload: 50 }, x), Object.assign({ view: 'torque' }, sx)); };
    K.check('The sketch motor: full load at 1440 rpm, s = (1500 − 1440) ÷ 1500 = 0.04, rotor frequency 0.04 × 50 = 2 Hz; at standstill s = 1, 50 Hz, 6 times full-load current and 2 times full-load torque', function () {
      var a = tq({}, {}), b = tq({}, { lock: true });
      return K.near(a.N, 1440, 1e-4) && K.near(a.s, 0.04, 1e-7) && K.near(a.fr, 2, 1e-5) && K.near(a.I, 1, 1e-5) && K.near(a.T, 1, 1e-6) &&
        b.s === 1 && K.near(b.fr, 50, 1e-9) && K.near(b.I, 6, 1e-9) && K.near(b.T, 2, 1e-9);
    });
    K.check('More load, more slip and more rotor current; the breakdown torque is 2.5 times full load near 1105 rpm; past it the motor stalls', function () {
      var a = tq({ load: 0.5 }, {}), b = tq({ load: 1 }, {}), c = tq({ load: 2 }, {}), d = tq({ load: 2.4 }, {}), e = tq({ load: 2.6 }, {});
      var peak = T50(SPK);
      return a.s < b.s && b.s < c.s && c.s < d.s && a.I < b.I && c.I < d.I && K.near(peak, 2.5, 1e-9) && K.near(1500 * (1 - SPK), 1105, 1) &&
        d.N > 1105 && !d.stall && e.stall === 1 && e.N === 0 && st(true);
    });
    K.check('Star-delta cuts the starting current and torque to a third (2 and 0.67 times full load); the 65% tap to 0.65² = 0.42; a soft starter at half voltage to half the current and a quarter of the torque', function () {
      var sd = tq({ starter: 'stardelta' }, { lock: true }), au = tq({ starter: 'auto', tap: '65' }, { lock: true }), so = tq({ starter: 'soft', vs: 50 }, { lock: true }), a8 = tq({ starter: 'auto', tap: '80' }, { lock: true });
      return K.near(sd.Ist, 2, 1e-9) && K.near(sd.Tst, 2 / 3, 1e-9) && K.near(au.Ist / 6, 0.4225, 1e-9) && K.near(au.Tst / 2, 0.4225, 1e-9) &&
        K.near(so.Ist, 3, 1e-9) && K.near(so.Tst, 0.5, 1e-9) && K.near(a8.Ist / 6, 0.64, 1e-9);
    });
    K.check('Started in star the pump stops short of full speed where the lowered curve meets its line; direct on line it runs up to full load at 1440 rpm', function () {
      var d = tq({ starter: 'dol' }, { loadline: 'pump', run: 'start' }), y = tq({ starter: 'stardelta' }, { loadline: 'pump', run: 'start' });
      return K.near(d.N, 1440, 0.01) && y.N > 1000 && y.N < 1400 && !y.stall;
    });
    K.check('A drive at 8 V per hertz: 320 V and 1200 rpm at 40 Hz, 200 V and 750 rpm at 25 Hz, 400 V held above 50 Hz; at 2.5 Hz the current at standstill stays near full load', function () {
      var a = tq({ f: 40 }, { vf: true, loadline: 'fan' }), b = tq({ f: 25 }, { vf: true, loadline: 'fan' }), c = tq({ f: 60 }, { vf: true, loadline: 'fan' }), d = tq({ f: 2.5 }, { vf: true, lock: true });
      return K.near(a.V, 320, 1e-9) && K.near(a.Ns, 1200, 1e-9) && K.near(b.V, 200, 1e-9) && K.near(b.Ns, 750, 1e-9) && c.V === 400 && c.flux < 1 && d.I > 1 && d.I < 1.5 && d.Tst > 1;
    });
    K.check('The fan on a drive: at 40 Hz it turns at about 0.8 of its 50 Hz speed and needs about half the power (0.8³ = 0.51)', function () {
      var a = tq({ f: 40 }, { vf: true, loadline: 'fan' }), b = tq({ f: 50 }, { vf: true, loadline: 'fan' });
      return K.near(b.N, 1440, 0.01) && K.near(b.P, 1, 1e-9) && a.N / b.N > 0.79 && a.N / b.N < 0.82 && a.P > 0.48 && a.P < 0.55;
    });
    K.check('f = n × P ÷ 120: a four-pole set at 1800 rpm makes 60 Hz, at 1782 rpm 59.4 Hz; the power is greatest at 90° and past it the rotor pulls out', function () {
      var sy = function (x, sx) { return solve(Object.assign({ n: 1800, If: 100, pload: 50 }, x), Object.assign({ view: 'sync' }, sx)); };
      var top = K.linspace(0, 180, 181).reduce(function (b, d) { return Math.sin(d * RAD) > Math.sin(b * RAD) ? d : b; }, 0);
      return K.near(sy({}, { panel: 'waves' }).fm, 60, 1e-9) && K.near(sy({ n: 1782 }, { panel: 'waves' }).fm, 59.4, 1e-9) && K.near(sy({}, {}).delta, 30, 1e-9) &&
        top === 90 && sy({ pload: 110 }, {}).pull === 1 && sy({ pload: 100 }, {}).pull === 0 && K.near(sy({ If: 100 }, {}).Vm, 440, 1e-9);
    });
  }

  function show(state) {
    state = state || {};
    if (!cfg) return;
    var v = viewOf(state);
    var put = function (id, x) { vals[id] = x; if (C[id]) C[id].set(x, true); };
    put('feed', state.feed === 'L1' ? 'L1' : 'three');
    put('swap', !!state.swap);
    if (v === 'field') {
      put('hz', String(state.hz || 50));
      put('poles', String(state.poles || 2));
      if (state.deg != null) {
        deg = ((+state.deg % 360) + 360) % 360; vals.ang = deg;
        if (C.ang) { C.ang.set(deg, true); seenAng = C.ang.get(); setAng = { snap: seenAng, exact: deg }; }
      }
      spinning = state.spin !== false;
    }
    put('starter', state.starter || 'dol');
    put('tap', String(state.tap || 65));
    ['vs', 'load', 'f', 'n', 'If', 'pload'].forEach(function (id) { if (state[id] != null) put(id, +state[id]); });
    put('seq', state.seq === 'wrong');
    phase = state.phase != null ? +state.phase : 0;
    brk = 'open'; slipAng = 0;
  }

  return { mount: mount, show: show };
})();
