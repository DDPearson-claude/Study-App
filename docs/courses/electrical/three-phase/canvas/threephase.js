/* ===== Three-phase: Module 7's core canvas (Three-phase AC systems), lessons i1 to i6 =====
   One canvas, two views. The three phases are always told apart by colour and name (L1, L2, L3); a result
   (a line voltage, a line or neutral current, the total power) is navy; red is used only for an overvoltage
   after an open neutral.

   'turn' (lesson i1): the phasor star on the left, three equal arrows L1, L2 and L3 120° apart, turning
   anticlockwise together (one turn, one cycle; Module 4's phasor, three times). Each tip's height is carried
   across by a dashed line to a pen on its wave on the right, so the three waves run a third of a cycle apart.
   The arrows and waves are line currents (each heater's current is in step with its voltage, so one arrow
   shows both); the heaters are identical, Ipk peak and Rt each (example values). Optional: the neutral's
   trace (the three currents added at each instant: flat at zero when they match), the arrows laid head to
   tail (they close into a triangle), the peaks marked in order (the phase sequence, reversed by swapping two
   lines), and two bands under it: the power of each heater, p = i²R, as humps that touch zero, adding to a
   flat total (with a bar of the three at this instant, stacked), or the load itself: three heaters from the
   lines to one star point and a neutral, each line's current at this instant as an arrow (size and way).

   'pair' (lessons i2 to i6): frozen, nothing turns. On the left the load diagram: the supply's terminals
   L1, L2, L3 (and N), the lines, and the load: a star (a Y of three loads meeting at the star point, the
   neutral from there), a delta (three loads end to end in a triangle, a line to each corner, no neutral),
   a comb (a star drawn as three loads in a row joined by a bar, the star point, for wattmeters), a box (any
   load, for wattmeters) or a motor (IEC: a circle with M 3~), with meters and a capacitor bank. Each meter
   shows its reading beside it. Or, in its place, the rule's memory triangle (CAH or TOA). On the right the
   phasor diagram, a power triangle, or both. Under them, working lines.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made):
     VP                          the supply's phase voltage in V (default 230)
     VL                          the nominal line voltage in V (default none: √3 × VP, worked, 398.4 V from 230 V).
                                 Lessons i3 to i6 set 400: line values then use 400 V and phase values 230 V, both
                                 nominal, as the lessons do. While the VP slider is away from VP, √3 × VP is used.
     VPslider: {min, max, step, value}   the phase voltage slider (default 100 to 260 V in 5 V steps, opening on VP)
     loads: [I1, I2, I3]         what each star load draws at VP, in A (default [10, 10, 10]: example values). A
                                 load's resistance is VP ÷ its current; 0 A means that load is off (no current).
     load: {min, max, step}      each load slider's range in A (default 0 to 100 in 5 A steps). On a step showing the
                                 'load' control the current arrows are sized to fit its top: keep it to what the lesson needs.
     R                           every load's resistance in Ω, or [R1, R2, R3] (default none: from the loads).
                                 In a delta, R1 is the load across L1 and L2, R2 across L2 and L3, R3 across L3 and L1.
     pf: {min, max, step, value} the power factor slider (default 0.2 to 1 in 0.01 steps, opening on 1). Every load
                                 takes this power factor, lagging (a heater: 1). On a step showing it, the current arrows
                                 fit the current at its bottom, and the power triangle the kVAr at max(min, 0.6): keep
                                 the range to what the lesson needs (a motor lesson: from about 0.6).
     P                           the motor's power in kW (default 15); its current is P ÷ (√3 × VL × cos φ)
     bank                        the capacitor bank in kVAr (default: what takes the motor from the pf slider's opening
                                 value to the target, to 0.1 kVAr: 15 × (tan φ1 − tan φ2) = 4.4 kVAr from 0.85 to 0.95)
     target                      the power factor the bank is sized for (default 0.95); the 'Qc' working uses it
     Ipk, Rt                     'turn': each line's peak current in A (default 10) and each heater's resistance in
                                 Ω (default 10): power peaks at Ipk² × Rt = 1000 W, the three total 1500 W
     f                           the frequency in Hz (default 50; 60 on many ships): the time axis in ms
     Imax                        the current the longest current arrow is drawn for, on every step (default: worked out
                                 per step from its loads, R, connection and power factor, over the slider ranges in
                                 view, so no arrow leaves its panel). Voltage and current arrows have their own scales.
     turn                        seconds one turn takes on screen (default 4: 200 times slower at 50 Hz)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view        'pair' (default) | 'turn'
     controls    what Dan may use (default ['play'] in 'turn', none in 'pair'): any of
                   'play' (Spin / Pause), 'ang' (a slider for the angle turned), 'drag' (drag L1's tip round)  [turn]
                   'VP' (the phase voltage slider), 'load' (a choice of L1, L2 or L3 and one slider for that
                   phase's load, in A at VP), 'neutral' (a switch: neutral connected), 'conn' (Star or Delta),
                   'pf' (the power factor slider), 'bank' (the capacitor bank switch), 'swap' (swap L2 and L3),
                   'watt' (One, Two or Three wattmeters). A slider the open question asks about is hidden. A control
                   not in view holds the value the step gave it (or kept): only the controls in view move the canvas.
     readouts    the card's readouts: any of 'VL', 'VP', 'IL', 'IP', 'IN', 'P' (kW), 'S' (kVA), 'Q' (kVAr),
                 'pf' (the supply's power factor, after any bank), 'Wt' (the wattmeters added: W1 + W2 or
                 W1 + W2 + W3, a negative reading taken away), 'i' (L1, L2, L3 and neutral currents at this
                 instant, signed: four readouts), 'p' (the total power at this instant).
                 ONE HOME PER QUANTITY PER LESSON: a quantity that any step lists here is never printed on the canvas
                 in that lesson (its meter shows no reading, a result arrow or a triangle side shows just its name or
                 unit, the load band no values, and a working line that prints it is left out). A quantity no step
                 lists here has its home on the canvas. So pick, per lesson, a readout or the canvas for each.
     ask         what the open question asks; its home shows "?" and nothing that gives it away shows:
                   'VL' 'VP' 'IL' 'IP' 'IN' (a meter's display, the result arrow's label, the halves) |
                   'P' 'S' 'Q' 'Qc' (the power triangle's side or the bank) | 'pf' (its slider) |
                   'W1' 'W2' 'W3' 'Wt' (a wattmeter's display; its angle on the meters diagram) | 'angle' (the
                   meters' angles) | 'VA' (the load voltages after an open neutral: the load arrows, the star
                   point and every value) | 'iN' (the neutral trace and its pen, its arrow on the load band) |
                   'i2' 'i3' (that line's arrow, name, wave, pen and value) | 'p' (the total power line, bar and label) |
                   'seq' (the peaks' names and the order). The working lines hide while a question is open,
                   and an open neutral's red marks too.
                 Readouts show "?" by themselves.
   'turn' keys:
     deg         the angle turned, ωt, in degrees (default 0: L1 pointing right, its current 0; 90: L1 peaks)
     spin        true: the arrows turn as the step opens
     only        'L1' | 'L2' | 'L3': only that phase is loaded (the others carry nothing and are not drawn)
     ntrace      true: the neutral's trace on the waves, navy (the three currents added at each instant)
     tail        true: the arrows laid head to tail (they slide there as the step opens), the neutral the arrow
                 from the first tail to the last head (none when they close)
     seq         true: each wave's peak marked with its name, and "order L1, L2, L3" over the waves
     swap        true: L2 and L3 swapped (the order becomes L1, L3, L2)
     power       true: the power band under the waves
     load        true: the load band (under the power band, if both: too tall for one step, pick one)
     neutral     'none' on the load band: no neutral wire (a three-wire supply)
   'pair' keys:
     left        'circuit' (default) | 'rule' (the memory triangle in its place) | 'none'
     right       'phasor' (default) | 'ptri' (the power triangle) | 'both' (a smaller phasor over a smaller
                 power triangle) | 'rule' (the memory triangle 'rule' in the phasor panel's place, with the
                 circuit still on the left; only while no question is open: while one is, the phasor diagram
                 is drawn instead, so on a quiz step the triangle shows once he has answered) | 'none'
     connect     'star' (default) | 'delta' | 'comb' | 'box' | 'motor'. Star and delta use the same three corners,
                 so the 'conn' switch redraws the same loads either way. Wattmeters need comb, box or motor.
     neutral     'closed' (default) | 'open' (the switch on the neutral, open: the star point floats) |
                 'none' (a three-wire star; a box has none unless this says 'closed')
     loads       [I1, I2, I3] in A at VP on entering the step (left out: kept as they were)
     R           the loads' resistance in Ω for this step (a number or three), over LESSON.R
     VP          the phase voltage on entering the step (left out: kept)
     pf          the power factor on entering the step (left out: kept)
     bank        true: the capacitor bank switched in (drawn on a motor whenever 'bank' is in controls or this is set)
     ph          'L1' | 'L2' | 'L3': which load the load slider sets on entering the step
     meters      any of 'IL' (an ammeter on L1), 'I3' (one on each line), 'IN' (on the neutral), 'VL' (a voltmeter
                 between L1 and L2), 'VP' (a voltmeter across L2's load: star or delta)
     watt        1 | 2 | 3: wattmeters W1 (in L1), W2 (in L2), W3 (in L3). Two: both voltage coils to L3; one or
                 three: each voltage coil to the neutral. Each shows its reading in kW beside it.
     phasor      what the phasor diagram shows:
                   'V'      the three phase voltages V1, V2, V3, 120° apart (in a delta: the loads' voltages)
                   'I'      the three currents (star: I1, I2, I3; delta: the load currents I12, I23, I31)
                   'VI'     both, each current lagging its voltage by φ, the arc φ on L1 ('angle': its value)
                   'sub'    the subtraction, drawn turned so its first arrow (V1 or I12) points straight up and sized
                            to fill the panel, built up by 'build': 0 the star; 1 + the second arrow turned round
                            (it swings round as the step opens); 2 + it slides head to tail onto the first arrow's
                            tip, and the arrow closing the triangle appears ('angles': true marks 120° at the
                            joint and 30° at each end of the base); 3 + the triangle halved: the half line from
                            the joint, the right angle, the 30°s and each half's value (left out when the 'half'
                            working shows it)
                            'of': 'V' (star: V1 − V2 = VL, 30° ahead of V1) | 'I' (delta: I12 − I31 = IL, the line
                            current at corner L1). With 'I' in a star, or 'V' in a delta, it is just 'I' or 'V'.
                            Turned so its first arrow is upright, 'I' is not at the angle the 'I' and 'V' modes use.
                   'sum'    the three line currents from the centre and the neutral current, navy, their sum;
                            'chain': true lays them head to tail (they slide there as the step opens), the neutral
                            the arrow closing the gap, labelled beside its middle, away from the chain (none, and
                            "IN = 0 A", when they close; no label at all when they close and an IN meter or
                            readout holds the value). While 'IN' is asked the closing arrow is not drawn: the gap
                            and the "IN = ?" tag at the last head are the question.
                   'float'  the supply's star point N and its three 230 V arrows (dashed) to the lines, and the
                            load's star point (a ring): each load's voltage is the arrow from the ring to its line,
                            its value at the line's end ("off" for a load set to 0 A), red past VP + 10% (253 V, the
                            most the supply may be). Over the top line, under the two lower ones.
                   'meters' for two wattmeters: what each sees, the line voltage V13 or V23, the line current I1
                            or I2, and the angle between them (30° − φ and 30° + φ on a balanced load). Names and
                            angle values have a background halo; each value is pushed out until it clears every
                            arrow, arc and name (an arrow through its first figure would read as a minus sign).
                 'values': true adds V1's value to its label. 'lineAngle': true ('VI', star) adds the line voltage
                 V12 and the angle φ + 30° between it and I1 (the angle never to use).
     ptri        with right 'ptri' or 'both': 'whole' (default: kW flat, kVAr upright, kVA the slope, φ at the
                 corner; with the bank on, its kVAr down from the top and the new slope, dashed; when the new
                 slope lies within 24 px of the flat side, or below it (leading), its label goes under the flat
                 side and the kW label drops 18 px) | 'phases' (the
                 same, with the three phases' small triangles stacked along the slope: each a third). A heater has
                 no kVAr: its triangle lies flat, "12 kVA, no kVAr" over "12 kW".
     rule        with left or right 'rule': 'CAH' (A on top, C and H side by side: A = C × H) | 'TOA' (O = T × A) |
                 'VIR' (V on top, I and R side by side; cover I: I = V ÷ R, "one over: divide"; its key names
                 the letters only, no values)
     cover       the letter under the card; the rule left reads out under it
     work        a list of working lines under the picture: 'half' (half of VL = cos 30° × VP, then VL = 2 × half;
                 for a delta's currents, IL), 'VL' (VL = √3 × VP), 'IL' (IL = P ÷ (√3 × VL × cos φ), worked),
                 'S' (S = P ÷ cos φ), 'Q' (kVAr = tan φ × kW), 'Qc' (Qc = P × (tan φ1 − tan φ2), from the slider's
                 power factor to the target), 'P3' (P = 3 × VP × IP × cos φ), 'PL' (P = √3 × VL × IL × cos φ), 'W'
                 (each wattmeter's reading: volts × amps × cos of its angle). With the bank on, 'IL' and 'S' use the
                 supply's power factor after it.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var RAD = Math.PI / 180, SQ3 = Math.sqrt(3);
  var NAMES = ['L1', 'L2', 'L3'];
  var SX = 124, SY = 128, R0 = 86, WX0 = 250, WX1 = 548;     // 'turn': the star's centre and radius, the time axis
  var TX = 36, YN = 262, ROWS = [60, 120, 180];               // 'pair': the supply's terminals, the rows of L1, L2, L3 and N
  var TIP = [[265.6, 225], [205, 120], [144.4, 225]];         // the star's (and the delta's) corners, for L1, L2, L3
  var SP = [205, 190];                                        // the star point
  var RX0 = 284, RX1 = 560;                                   // the right-hand panel
  var BASE = [90, -30, 210];                                  // where V1, V2 and V3 point when frozen (degrees, anticlockwise from right)
  var TWEEN = 1.6;                                            // seconds an arrow takes to turn round or slide head to tail
  var OVER = 1.1;                                             // the supply's upper limit: +10% (ENA statutory information)

  var cfg, card, svg, art, gripA, anim, spinBtn;
  var C = {}, RO = {};
  var last = null;
  var ang = 0, seenAng = null, setAng = { snap: null, exact: 0 }, wasAsking = false, spinning = false;
  var tw = 1;   // how far the step's construction has moved, 0 to 1 (an arrow turning round, or sliding head to tail)
  // A control not in view holds the value the step gave it: only the controls Dan can see move the model.
  var held = {}, GOV = { VP: 'VP', L1: 'load', L2: 'load', L3: 'load', pf: 'pf', conn: 'conn', neutral: 'neutral', bank: 'bank', swap: 'swap', watt: 'watt' };
  function eff(p, s) {
    var w = want(s), q = Object.assign({}, p);
    Object.keys(GOV).forEach(function (k) { if (!has(w, GOV[k]) && held[k] !== undefined) q[k] = held[k]; });
    return q;
  }
  // One home per quantity per lesson: one that any step lists in its readouts is never printed on the canvas.
  var ro = {};
  function inRO(q) { return !!ro[q]; }

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function has(list, x) { return Array.isArray(list) && list.indexOf(x) >= 0; }

  // ---- numbers as the canvas writes them ----
  function num(v) {   // three figures at most, no trailing zeros, a true minus
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0';
    var s = String(+(+v).toPrecision(3));
    if (/e/.test(s)) s = String(Math.round(v));
    return s.replace('-', '−');
  }
  function dp1(v) { var r = Math.round(v * 10) / 10; return (Math.abs(r - Math.round(r)) < 1e-9 ? String(Math.round(r)) : r.toFixed(1)).replace('-', '−'); }
  function volts(v) { return (Math.abs(v) >= 100 ? dp1(v) : num(v)) + ' V'; }   // 398.4 V, 230 V, 66.7 V
  function volts3(v) { return num(v) + ' V'; }                                    // 333 V (an open neutral's shares)
  function amps(v) { return num(v) + ' A'; }
  function kw(w, unit) { return num(w / 1000) + ' ' + (unit || 'kW'); }
  function watts(w) { return num(w) + ' W'; }
  function degs(d) { return num(d) + '°'; }
  function pf2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
  function thou(w) { return String(Math.round(w)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }   // 15 000

  // ---- complex numbers, [re, im]: phasors in volts or amps ----
  function pol(m, d) { return [m * Math.cos(d * RAD), m * Math.sin(d * RAD)]; }
  function cad(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function csb(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function cml(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function cdv(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return d ? [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d] : [0, 0]; }
  function cab(a) { return Math.hypot(a[0], a[1]); }
  function cdeg(a) { return Math.atan2(a[1], a[0]) / RAD; }
  function csc(a, k) { return [a[0] * k, a[1] * k]; }
  function cj(a) { return [a[0], -a[1]]; }
  function csum(list) { return list.reduce(cad, [0, 0]); }

  // ---- the model ----
  function onlyOf(s) { return s && s.only ? NAMES.indexOf(s.only) : -1; }
  function wattOf(p, s) { return has(want(s), 'watt') ? +p.watt || 0 : +(s.watt || 0); }
  // The circuit as it stands: the supply, the loads, every current, the power and the meters.
  function circuit(p, s, cf) {
    cf = cf || cfg; s = s || {};
    var conn = /^(motor|box|comb)$/.test(s.connect) ? s.connect : (p.conn === 'delta' ? 'delta' : 'star');
    var Vp = +p.VP;
    var Vl = cf.VL != null && Math.abs(Vp - cf.VP) < 1e-9 ? cf.VL : SQ3 * Vp;
    var nst = conn === 'delta' || conn === 'motor' || s.neutral === 'none' || (conn === 'box' && s.neutral == null) ? 'none' : (p.neutral ? 'closed' : 'open');
    var th = p.swap ? [90, 210, -30] : BASE.slice();
    var u = th.map(function (d) { return pol(1, d); });
    var Vph = u.map(function (x) { return csc(x, Vp); });
    var pf = Math.min(1, Math.max(0, +p.pf)), phi = Math.acos(pf) / RAD;
    var Iset = [+p.L1, +p.L2, +p.L3];
    var Rsrc = s.R != null ? s.R : (s.loads != null ? null : cf.R);
    var R = [0, 1, 2].map(function (k) {
      if (Rsrc != null) return +(Array.isArray(Rsrc) ? Rsrc[k] : Rsrc);
      return Iset[k] > 0 ? cf.VP / Iset[k] : Infinity;
    });
    var Y = R.map(function (r) { return isFinite(r) && r > 0 ? cdv([1, 0], pol(r, phi)) : [0, 0]; });
    var c = { conn: conn, nst: nst, Vp: Vp, Vl: Vl, th: th, u: u, Vph: Vph, pf: pf, phi: phi, R: R, Iset: Iset, VN: [0, 0], IN: [0, 0], watt: wattOf(p, s), bankOn: !!p.bank, fromR: Rsrc != null };
    if (conn === 'delta') {
      c.Ve = [csb(u[0], u[1]), csb(u[1], u[2]), csb(u[2], u[0])].map(function (x) { return csc(x, Vl / SQ3); });
      c.Ie = c.Ve.map(function (v, k) { return cml(v, Y[k]); });
      c.I = [csb(c.Ie[0], c.Ie[2]), csb(c.Ie[1], c.Ie[0]), csb(c.Ie[2], c.Ie[1])];   // each line: the load leaving its corner less the load arriving
      c.Vload = c.Ve;
    } else if (conn === 'motor') {
      var Pw = cf.P * 1000, Qm = Pw * Math.tan(phi * RAD), Qc = c.bankOn ? cf.bank * 1000 : 0, Qn = Qm - Qc;
      var Sv = Math.hypot(Pw, Qn);
      c.Pm = Pw; c.Qm = Qm; c.Qc = Qc; c.phis = Math.atan2(Qn, Pw) / RAD; c.Im = Pw / (SQ3 * Vl * pf);
      c.I = th.map(function (d) { return pol(Sv / (SQ3 * Vl), d - c.phis); });
      c.Ie = c.I; c.Vload = Vph;
    } else {
      if (nst === 'closed') {
        c.Vload = Vph;
        c.I = Vph.map(function (v, k) { return cml(v, Y[k]); });
        c.IN = csum(c.I);
      } else {   // no neutral: the star point floats to where the three currents add to zero
        var sy = csum(Y), sv = csum(Vph.map(function (v, k) { return cml(v, Y[k]); }));
        c.VN = cab(sy) > 1e-12 ? cdv(sv, sy) : [0, 0];
        c.Vload = Vph.map(function (v) { return csb(v, c.VN); });
        c.I = c.Vload.map(function (v, k) { return cml(v, Y[k]); });
      }
      c.Ie = c.I;
    }
    if (conn === 'motor') { c.P = c.Pm; c.Q = c.Qm - c.Qc; }
    else { var Sc = csum(c.Vload.map(function (v, k) { return cml(v, cj(c.Ie[k])); })); c.P = Sc[0]; c.Q = Sc[1]; }
    c.S = Math.hypot(c.P, c.Q); c.pfs = c.S > 1e-9 ? c.P / c.S : 1;
    // The wattmeters: each reads its own voltage × its current × the cosine of the angle between them.
    c.V13 = csc(csb(u[0], u[2]), Vl / SQ3); c.V23 = csc(csb(u[1], u[2]), Vl / SQ3);
    if (c.watt === 2) c.W = [cml(c.V13, cj(c.I[0]))[0], cml(c.V23, cj(c.I[1]))[0], 0];
    else c.W = [0, 1, 2].map(function (k) { return k < c.watt ? cml(Vph[k], cj(c.I[k]))[0] : 0; });
    c.Wt = c.W[0] + c.W[1] + c.W[2];
    return c;
  }
  // A load's voltage, as shown: in a star with no neutral it is the arrow from the floating star point to its
  // line. Worked on a supply with exactly VL between lines; within 0.4% of the phase voltage it reads VP.
  function loadV(c, k) {
    if (c.conn === 'delta') return c.Vl;
    var r = cab(c.Vload[k]) / c.Vp;
    return Math.abs(r - 1) < 0.004 ? c.Vp : r * c.Vl / SQ3;
  }
  // 'turn': the line currents and the heaters' power at the angle turned a.
  function inst(a, swap, only, cf) {
    cf = cf || cfg;
    var off = swap ? [0, -240, -120] : [0, -120, -240];
    var i = off.map(function (o, k) { return only >= 0 && k !== only ? 0 : cf.Ipk * Math.sin((a + o) * RAD); });
    var pw = i.map(function (x) { return x * x * cf.Rt; });
    return { i: i, iN: i[0] + i[1] + i[2], p: pw, pt: pw[0] + pw[1] + pw[2], off: off };
  }
  function solve(p, s) {
    var c = circuit(p, s), t = inst(+p.ang, !!p.swap, onlyOf(s));
    return { oVL: c.Vl, oVP: c.conn === 'delta' ? c.Vl : c.Vp, oIL: cab(c.I[0]), oIP: cab(c.Ie[0]), oIN: cab(c.IN),
      oP: c.P / 1000, oS: c.S / 1000, oQ: c.Q / 1000, opf: c.pfs, oWt: c.Wt / 1000,
      oi1: t.i[0], oi2: t.i[1], oi3: t.i[2], oiN: t.iN, op: t.pt };
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function view(s) { return s.view === 'turn' ? 'turn' : 'pair'; }
  function want(s) { return s.controls || (view(s) === 'turn' ? ['play'] : []); }
  function works(s) { return Array.isArray(s.work) ? s.work : s.work ? [String(s.work)] : []; }
  function metersOf(s) { return Array.isArray(s.meters) ? s.meters : []; }
  function modeOf(s, c) {
    var m = s.phasor || 'V';
    if (m === 'sub' && ((s.of === 'I') !== (c.conn === 'delta'))) m = s.of === 'I' ? 'I' : 'V';
    return m;
  }
  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function poly(pts) { return 'M' + pts.map(function (q) { return r1(q[0]) + ' ' + r1(q[1]); }).join('L'); }
  function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function tagW(text) { return Math.round(String(text).length * 9.2 + 18); }
  function askTag(g, x, y, w, text, anchor) {   // a "?" on an amber tag, centred on x (or ending at x, or starting at x)
    var x0 = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 14), width: w, height: 28, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x0 + w / 2), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function arrow(g, cls, hcls, p, q, head) {
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), h = head || 12;
    if (L < h + 2) return false;
    var ux = dx / L, uy = dy / L, bx = q[0] - ux * h, by = q[1] - uy * h, w = h * 0.5;
    add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(bx + ux), y2: r1(by + uy) });
    add(g, 'path', { class: hcls, d: 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
    return true;
  }
  // A label just beyond the point `at`, outward along the screen direction `dir`.
  function lab(g, at, dir, text, cls, gap, mid) {
    gap = gap == null ? 12 : gap;
    var L = Math.hypot(dir[0], dir[1]) || 1, dx = dir[0] / L, dy = dir[1] / L;
    var anchor = mid ? 'middle' : dx > 0.38 ? 'start' : dx < -0.38 ? 'end' : 'middle';
    var x = at[0] + dx * gap, y = at[1] + dy * gap + 6;
    if (anchor === 'middle') y = at[1] + (dy > 0 ? gap + 14 : -gap + 2);
    add(g, 'text', { class: cls || 'tb', x: r1(x), y: r1(y), 'text-anchor': anchor }, text);
    return { x: x, y: y, anchor: anchor, w: String(text).length * 8.6 };
  }
  function labAsk(g, at, dir, text, gap, mid) {   // the same place, as an amber "?" tag
    gap = gap == null ? 12 : gap;
    var L = Math.hypot(dir[0], dir[1]) || 1, dx = dir[0] / L, dy = dir[1] / L, w = tagW(text);
    var anchor = mid ? 'middle' : dx > 0.38 ? 'start' : dx < -0.38 ? 'end' : 'middle';
    var x = at[0] + dx * gap, y = at[1] + dy * gap;
    if (anchor === 'middle') y = at[1] + (dy > 0 ? gap + 10 : -gap - 6);
    askTag(g, x, y, w, text, anchor === 'middle' ? null : anchor);
  }
  // The unit normal of the segment p→q (screen) on the side away from the point opp.
  function outN(p, q, opp) {
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, n = [-dy / L, dx / L];
    var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    if (n[0] * (opp[0] - mx) + n[1] * (opp[1] - my) > 0) n = [-n[0], -n[1]];
    return n;
  }
  function scr(O, z, k) { return [O[0] + z[0] * k, O[1] - z[1] * k]; }   // a phasor (volts or amps × k) on screen
  function dirOf(z) { return [z[0], -z[1]]; }                            // its direction on screen
  // An arc at O from screen angle a0 to a1 (degrees, anticlockwise from right), the shorter way round.
  function arcPath(O, r, a0, a1) {
    var d = ((a1 - a0) % 360 + 540) % 360 - 180, p = [O[0] + r * Math.cos(a0 * RAD), O[1] - r * Math.sin(a0 * RAD)], q = [O[0] + r * Math.cos((a0 + d) * RAD), O[1] - r * Math.sin((a0 + d) * RAD)];
    return { d: 'M' + r1(p[0]) + ' ' + r1(p[1]) + 'A' + r + ' ' + r + ' 0 0 ' + (d > 0 ? 0 : 1) + ' ' + r1(q[0]) + ' ' + r1(q[1]), mid: a0 + d / 2, span: Math.abs(d) };
  }
  // An angle's arc, and its label: in the wedge, beyond the arc (or at radius `at`); or, `out`, just outside
  // the wedge past its a0 side, clear of that arrow.
  function angLabel(g, O, r, a0, a1, text, cls, at, out) {
    var A = arcPath(O, r, a0, a1);
    if (A.span < 3) return;
    add(g, 'path', { class: 'arc', d: A.d });
    var hw = (text == null ? 0 : String(text).length * 4.4) + 7, half = Math.min(A.span, 150) * RAD / 2;
    var rr = at || Math.min(Math.max(r + 16, hw / Math.tan(half)), r + 52), dirA = A.mid;
    if (out) {
      var away = A.mid > a0 ? -1 : 1, d0 = ((A.mid - a0) % 360 + 540) % 360 - 180;
      away = d0 > 0 ? -1 : 1;
      rr = r + 20;
      dirA = a0 + away * Math.asin(Math.min(0.9, (hw * 0.95 + 5) / rr)) / RAD;
    }
    var at = [O[0] + rr * Math.cos(dirA * RAD), O[1] - rr * Math.sin(dirA * RAD) + 6];
    if (text != null) add(g, 'text', { class: cls || 'tb', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, text);
    return at;
  }
  function display(g, x, y, text, asked) {   // a meter's reading, centred on (x, y)
    if (asked) { askTag(g, x, y, 44, '?'); return; }
    var w = Math.max(54, Math.round(String(text).length * 9.6 + 14));
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: r1(y - 13), width: w, height: 26, rx: 5 });
    add(g, 'text', { class: 'rd', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function meter(g, x, y, letter, r) {
    add(g, 'circle', { class: 'meter', cx: r1(x), cy: r1(y), r: r || 13 });
    add(g, 'text', { class: letter.length > 1 ? 'letw' : 'let', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, letter);
  }
  function resistor(g, cx, cy, deg, len, hot) {   // IEC: a rectangle, turned to lie along its wire
    var co = Math.cos(deg * RAD), si = Math.sin(deg * RAD), h = 7.5, l = len / 2;
    var pts = [[-l, -h], [l, -h], [l, h], [-l, h]].map(function (q) { return [cx + q[0] * co - q[1] * si, cy + q[0] * si + q[1] * co]; });
    add(g, 'path', { class: 'res' + (hot ? ' hot' : ''), d: poly(pts) + 'Z' });
  }
  // Labels the dashed lines from the tips must not cross: each is noted as a box, and such a line is
  // drawn in pieces around the boxes at its height (Module 4's way).
  var boxes = [];
  function note(x, y, text, anchor, w) {
    w = w || String(text).length * 8.8 + 4;
    var x0 = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
    boxes.push({ x0: x0 - 4, x1: x0 + w + 4, y0: y - 16, y1: y + 5 });
  }
  function hline(g, cls, xa, xb, y) {
    var segs = [[Math.min(xa, xb), Math.max(xa, xb)]];
    boxes.forEach(function (b) {
      if (y < b.y0 || y > b.y1) return;
      var out = [];
      segs.forEach(function (sg) {
        if (b.x1 <= sg[0] || b.x0 >= sg[1]) { out.push(sg); return; }
        if (b.x0 > sg[0]) out.push([sg[0], b.x0]);
        if (b.x1 < sg[1]) out.push([b.x1, sg[1]]);
      });
      segs = out;
    });
    segs.forEach(function (sg) { if (sg[1] - sg[0] > 3) add(g, 'line', { class: cls, x1: r1(sg[0]), y1: r1(y), x2: r1(sg[1]), y2: r1(y) }); });
  }

  // ---- the rule's triangle (CLAUDE.md: a corner holds one quantity or one plain constant) ----
  // Module 1's drawTriangle, its corners given as a list and sized for words (as Module 4 has it).
  function drawTriangle(g, L3, cover, cx, ty) {
    var top = L3[0], lf = L3[1], rt = L3[2], cov = cover != null && L3.indexOf(String(cover)) >= 0 ? String(cover) : '';
    var w = 190, h = 136, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 12]; spots[lf] = [cx - w * 0.24, bot - 16]; spots[rt] = [cx + w * 0.24, bot - 16];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - 18), y: r1(at[1] - 21), width: 36, height: 28, rx: 6 });
      else add(g, 'text', { class: 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    add(g, 'text', { class: 'ta', x: cx, y: ty - 12, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 30, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 54, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
    return bot + 60;
  }

  // ================= the 'turn' view =================
  function drawTurn(L, s, p, ask) {
    var a = ((ang % 360) + 360) % 360, only = onlyOf(s), t = inst(a, !!p.swap, only);
    var on = [0, 1, 2].map(function (k) { return only < 0 || k === only; });
    var pk = cfg.Ipk, kk = R0 / pk, yv = function (i) { return SY - kk * i; };
    var xu = function (d) { return WX0 + d / 360 * (WX1 - WX0); };
    var e = K.ease(Math.min(1, Math.max(0, tw)));
    // The star: its circle (the peak), the 0° line, the arrows (or laid head to tail).
    add(L.back, 'circle', { class: 'circ', cx: SX, cy: SY, r: R0 });
    add(L.back, 'line', { class: 'ref', x1: SX, y1: SY, x2: SX + R0 + 8, y2: SY });
    var tip = t.off.map(function (o) { return [SX + R0 * Math.cos((a + o) * RAD), SY - R0 * Math.sin((a + o) * RAD)]; });
    var vec = tip.map(function (q) { return [q[0] - SX, q[1] - SY]; });
    var start = [[SX, SY], [SX, SY], [SX, SY]];
    if (s.tail) {
      var k1 = on[0] ? vec[0] : [0, 0], k2 = cad(k1, on[1] ? vec[1] : [0, 0]);
      start = [[SX, SY], lerp([SX, SY], [SX + k1[0], SY + k1[1]], e), lerp([SX, SY], [SX + k2[0], SY + k2[1]], e)];
    }
    var ends = [0, 1, 2].map(function (k) { return [start[k][0] + vec[k][0], start[k][1] + vec[k][1]]; });
    // While 'i2' or 'i3' is asked, that phase is left out of the picture: its arrow, name, wave, pen and value
    // (its arrow's height and its wave would show the answer).
    var hide = { i2: 1, i3: 2 }[ask];
    [2, 1, 0].forEach(function (k) { if (on[k] && hide !== k) arrow(L.front, 'a' + (k + 1), 'h' + (k + 1), start[k], ends[k]); });
    add(L.front, 'circle', { class: 'hub', cx: SX, cy: SY, r: 3.5 });
    // Each arrow's name: beyond its tip, or (laid head to tail) beside it, away from the triangle.
    var cen = [SX, SY];
    if (s.tail && e >= 1) { var pts = [[SX, SY]].concat(ends.filter(function (q, k) { return on[k]; })); cen = [pts.reduce(function (z, q) { return z + q[0]; }, 0) / pts.length, pts.reduce(function (z, q) { return z + q[1]; }, 0) / pts.length]; }
    [0, 1, 2].forEach(function (k) {
      if (!on[k] || hide === k) return;
      var r = s.tail && e >= 1 ? lab(L.labels, lerp(start[k], ends[k], 0.5), outN(start[k], ends[k], cen), NAMES[k], 'tb', 10) : lab(L.labels, ends[k], vec[k], NAMES[k], 'tb', k === 0 && has(want(s), 'drag') && !ask ? 17 : 12);
      note(r.anchor === 'end' ? r.x : r.anchor === 'middle' ? r.x : r.x, r.y, NAMES[k], r.anchor, 20);
    });
    var drag = has(want(s), 'drag') && !ask && !s.tail;
    if (drag && on[0]) add(L.front, 'circle', { class: 'ring', cx: r1(ends[0][0]), cy: r1(ends[0][1]), r: 13 });

    // The time axis and the waves.
    add(L.mid, 'line', { class: 'axis', x1: WX0, y1: SY - R0 - 4, x2: WX0, y2: SY + R0 + 4 });
    add(L.mid, 'line', { class: 'zero', x1: WX0, y1: SY, x2: WX1, y2: SY });
    for (var q = 1; q <= 4; q++) add(L.mid, 'line', { class: 'axis', x1: r1(xu(90 * q)), y1: SY - (q % 2 ? 3 : 5), x2: r1(xu(90 * q)), y2: SY + (q % 2 ? 3 : 5) });
    var half = 1000 / (2 * cfg.f), tickY = SY + R0 + 26;
    add(L.labels, 'text', { class: 'tm', x: WX0, y: tickY, 'text-anchor': 'middle' }, '0');
    add(L.labels, 'text', { class: 'tm', x: r1(xu(180)), y: tickY, 'text-anchor': 'middle' }, num(half));
    add(L.labels, 'text', { class: 'tm', x: WX1, y: tickY, 'text-anchor': 'end' }, num(2 * half) + ' ms');
    add(L.labels, 'text', { class: 'ta', x: WX0, y: 22 }, 'current (A)');
    add(L.labels, 'text', { class: 'tm', x: WX0 - 8, y: r1(yv(pk) + 5), 'text-anchor': 'end' }, num(pk));
    add(L.labels, 'text', { class: 'tm', x: WX0 - 8, y: r1(yv(-pk) + 5), 'text-anchor': 'end' }, num(-pk));
    [yv(pk), yv(-pk)].forEach(function (ty) { note(WX0 - 4, ty + 5, '−10', 'end', 34); });
    add(L.mid, 'line', { class: 'axis', x1: WX0 - 5, y1: r1(yv(pk)), x2: WX0, y2: r1(yv(pk)) });
    add(L.mid, 'line', { class: 'axis', x1: WX0 - 5, y1: r1(yv(-pk)), x2: WX0, y2: r1(yv(-pk)) });
    var wave = function (fn) { var pts = []; for (var j = 0; j <= 96; j++) { var d = 360 * j / 96; pts.push([xu(d), yv(fn(d))]); } return poly(pts); };
    [0, 1, 2].forEach(function (k) { if (on[k] && hide !== k) add(L.mid, 'path', { class: 'w' + (k + 1), d: wave(function (d) { return pk * Math.sin((d + t.off[k]) * RAD); }) }); });
    var hideN = ask === 'iN';
    if (s.ntrace && !hideN) {
      add(L.mid, 'path', { class: 'wN', d: wave(function (d) { var z = 0; for (var k = 0; k < 3; k++) if (on[k]) z += pk * Math.sin((d + t.off[k]) * RAD); return z; }) });
      var yEnd = yv(on.reduce(function (z, o, k) { return z + (o ? pk * Math.sin((360 + t.off[k]) * RAD) : 0); }, 0));
      add(L.labels, 'text', { class: 'tn', x: WX1 - 4, y: r1(yEnd - 8), 'text-anchor': 'end' }, 'N');
    }
    // The pens at this instant, and each tip's height carried across to its pen.
    var penX = xu(a);
    [0, 1, 2].forEach(function (k) {
      if (!on[k] || hide === k) return;
      add(L.front, 'circle', { class: 'pen' + (k + 1), cx: r1(penX), cy: r1(yv(t.i[k])), r: 5 });
    });
    if (s.ntrace && !hideN) add(L.front, 'circle', { class: 'penN', cx: r1(penX), cy: r1(yv(t.iN)), r: 4.5 });
    // The order of the peaks (the phase sequence).
    var order = [0, 1, 2].filter(function (k) { return on[k]; }).sort(function (i, j) { return ((90 - t.off[i]) % 360) - ((90 - t.off[j]) % 360); });
    if (s.seq) {
      if (ask === 'seq') askTag(L.labels, WX1, 16, tagW('order ?'), 'order ?', 'end');
      else {
        add(L.labels, 'text', { class: 'tb', x: WX1, y: 22, 'text-anchor': 'end' }, 'order ' + order.map(function (k) { return NAMES[k]; }).join(', '));
        order.forEach(function (k) {
          var d = ((90 - t.off[k]) % 360 + 360) % 360, x = xu(d);
          add(L.front, 'circle', { class: 'pen' + (k + 1), cx: r1(x), cy: r1(yv(pk)), r: 5 });
          add(L.labels, 'text', { class: 'tb', x: r1(x), y: r1(yv(pk) + 26), 'text-anchor': 'middle' }, NAMES[k]);
          note(x, yv(pk) + 26, NAMES[k], 'middle', 20);
        });
      }
    } else if (only >= 0) add(L.labels, 'text', { class: 'tm', x: WX1, y: 22, 'text-anchor': 'end' }, NAMES.filter(function (n, k) { return !on[k]; }).join(' and ') + ' carry no load');
    if (!s.tail) [0, 1, 2].forEach(function (k) { if (on[k] && hide !== k) hline(L.mid, 'proj' + (k + 1), ends[k][0], penX, ends[k][1]); });
    var bottom = tickY + 6;
    if (has(want(s), 'play') || s.spin) { add(L.labels, 'text', { class: 'tm', x: WX1, y: tickY + 22, 'text-anchor': 'end' }, 'shown ' + num(cfg.turn * cfg.f) + ' times slower'); bottom = tickY + 28; }

    // The power band: each heater's p = i²R, and their total.
    if (s.power) bottom = drawPowerBand(L, s, t, on, a, ask, bottom + 16, xu);
    if (s.load) bottom = drawLoadBand(L, s, t, on, ask, bottom + 22);

    // The grip on L1's tip.
    gripA.setAttribute('cx', r1(ends[0][0])); gripA.setAttribute('cy', r1(ends[0][1]));
    gripA.style.display = drag && on[0] ? '' : 'none';
    gripA.setAttribute('tabindex', drag && on[0] ? '0' : '-1');
    gripA.setAttribute('aria-valuenow', String(Math.round(a)));

    var words = 'Three arrows, L1, L2 and L3, 120 degrees apart, turning together about the centre of a circle, now ' + Math.round(a) + ' degrees round. Each tip\'s height is carried across to its current wave against time; the waves are a third of a cycle apart.';
    if (only >= 0) words = 'Only ' + NAMES[only] + ' is loaded: one arrow, turning, and its current wave.';
    if (s.tail) words += ' The arrows are laid head to tail' + (only < 0 ? ' and close into a triangle.' : '.');
    if (hide != null) words += ' ' + NAMES[hide] + '\'s arrow and wave are hidden: its current is the question.';
    if (s.ntrace) words += hideN ? ' The neutral current is the question.' : ' The neutral\'s current, the three added at each instant, is drawn too.';
    if (s.seq) words += ask === 'seq' ? ' The order of the peaks is the question.' : ' The peaks come in the order ' + order.map(function (k) { return NAMES[k]; }).join(', ') + '.';
    if (s.power) words += ' Under it, each heater\'s power pulses between zero and its peak; ' + (ask === 'p' ? 'the total is the question.' : 'the total is drawn as one line.');
    if (s.load) words += ' Under it, the load: three heaters from the lines to one star point, each line\'s current at this instant shown as an arrow.';
    svg.setAttribute('aria-label', words);
    return bottom;
  }
  function drawPowerBand(L, s, t, on, a, ask, top, xu) {
    var pk = cfg.Ipk * cfg.Ipk * cfg.Rt, ymax = 1.2 * 1.5 * pk, yb = top + 132, ky = 110 / ymax;
    var yp = function (w) { return yb - ky * w; }, three = on[0] && on[1] && on[2];
    add(L.labels, 'text', { class: 'ta', x: WX0, y: top + 12 }, 'power (W)');
    add(L.mid, 'line', { class: 'axis', x1: WX0, y1: top + 20, x2: WX0, y2: yb + 4 });
    add(L.mid, 'line', { class: 'zero', x1: WX0, y1: yb, x2: WX1, y2: yb });
    var ticks = [0, pk].concat(three && ask !== 'p' && !inRO('p') ? [1.5 * pk] : []);
    ticks.forEach(function (w) {
      add(L.mid, 'line', { class: 'axis', x1: WX0 - 5, y1: r1(yp(w)), x2: WX0, y2: r1(yp(w)) });
      add(L.labels, 'text', { class: 'tm', x: WX0 - 8, y: r1(yp(w) + 5), 'text-anchor': 'end' }, num(w));
    });
    var curve = function (fn) { var pts = []; for (var j = 0; j <= 96; j++) { var d = 360 * j / 96; pts.push([xu(d), yp(fn(d))]); } return poly(pts); };
    var pOf = function (k, d) { var i = cfg.Ipk * Math.sin((d + t.off[k]) * RAD); return on[k] ? i * i * cfg.Rt : 0; };
    [0, 1, 2].forEach(function (k) { if (on[k]) add(L.mid, 'path', { class: 'w' + (k + 1), d: curve(function (d) { return pOf(k, d); }) }); });
    var hideP = ask === 'p', penX = xu(a);
    if (!hideP) add(L.mid, 'path', { class: 'wN', d: curve(function (d) { return pOf(0, d) + pOf(1, d) + pOf(2, d); }) });
    [0, 1, 2].forEach(function (k) { if (on[k]) add(L.front, 'circle', { class: 'pen' + (k + 1), cx: r1(penX), cy: r1(yp(t.p[k])), r: 4.5 }); });
    if (!hideP) add(L.front, 'circle', { class: 'penN', cx: r1(penX), cy: r1(yp(t.pt)), r: 4.5 });
    // Its key, over the band at the right: the total (with its value when it holds steady).
    var steady = three && !inRO('p'), keyText = steady ? 'total ' + watts(1.5 * pk) : 'total';
    if (hideP) askTag(L.labels, WX1, top + 6, tagW('total ?'), 'total ?', 'end');
    else {
      var kw0 = keyText.length * 8.6;
      add(L.labels, 'line', { class: 'wN', x1: r1(WX1 - kw0 - 30), y1: top + 6, x2: r1(WX1 - kw0 - 8), y2: top + 6 });
      add(L.labels, 'text', { class: 'tn', x: WX1, y: top + 12, 'text-anchor': 'end' }, keyText);
    }
    // The three at this instant, stacked into one bar on the same scale.
    var bx = 64, bw = 40, y = yb;
    add(L.back, 'rect', { class: 'barbox', x: bx, y: r1(yp(1.5 * pk)) - 0.5, width: bw, height: r1(yb - yp(1.5 * pk)) + 0.5 });
    if (!hideP) [0, 1, 2].forEach(function (k) {
      var hgt = ky * t.p[k];
      if (hgt > 0.4) add(L.mid, 'rect', { class: 'seg' + (k + 1), x: bx, y: r1(y - hgt), width: bw, height: r1(hgt) });
      y -= hgt;
    });
    add(L.labels, 'text', { class: 'tm', x: bx + bw / 2, y: yb + 22, 'text-anchor': 'middle' }, 'now');
    return yb + 28;
  }
  function drawLoadBand(L, s, t, on, ask, y0) {
    var hasN = s.neutral !== 'none', ys = [y0, y0 + 32, y0 + 64], yN = y0 + 96, ax = 170, AL = 64;
    ys.forEach(function (y, k) {
      add(L.mid, 'path', { class: 'wire', d: 'M40 ' + y + 'H400' });
      add(L.front, 'circle', { class: 'term', cx: TX, cy: y, r: 4 });
      add(L.labels, 'text', { class: 'tb', x: 6, y: y + 6 }, NAMES[k]);
      resistor(L.front, 322, y, 0, 44);
    });
    add(L.mid, 'path', { class: 'wire', d: 'M400 ' + y0 + 'V' + (hasN ? yN : ys[2]) });
    ys.forEach(function (y) { add(L.front, 'circle', { class: 'node', cx: 400, cy: y, r: 3.4 }); });
    add(L.labels, 'text', { class: 'tm', x: 322, y: y0 - 14, 'text-anchor': 'middle' }, 'each ' + num(cfg.Rt) + ' Ω');
    add(L.labels, 'text', { class: 'tm', x: 410, y: y0 + 38 }, 'star point');
    if (hasN) {
      add(L.mid, 'path', { class: 'wire', d: 'M400 ' + yN + 'H40' });
      add(L.front, 'circle', { class: 'term', cx: TX, cy: yN, r: 4 });
      add(L.labels, 'text', { class: 'tb', x: 6, y: yN + 6 }, 'N');
    }
    // The currents at this instant: an arrow on each wire (towards the load when the reading is +), its size.
    var flows = [0, 1, 2].map(function (k) { return { y: ys[k], v: t.i[k], cls: k + 1, asked: { i2: 1, i3: 2 }[ask] === k, name: NAMES[k] }; });
    if (hasN) flows.push({ y: yN, v: -t.iN, cls: 'N', asked: ask === 'iN', name: 'N' });   // the neutral carries the sum back
    flows.forEach(function (f) {
      if (f.asked) { askTag(L.labels, ax, f.y - 16, 44, '?'); return; }
      var len = AL * Math.min(1, Math.abs(f.v) / cfg.Ipk), dir = f.v >= 0 ? 1 : -1;
      if (len > 14) arrow(L.front, f.cls === 'N' ? 'aN' : 'a' + f.cls, f.cls === 'N' ? 'hN' : 'h' + f.cls, [ax - dir * len / 2, f.y], [ax + dir * len / 2, f.y], 11);
      if (!inRO('i')) add(L.labels, 'text', { class: f.cls === 'N' ? 'tn' : 'tb', x: ax, y: f.y - 9, 'text-anchor': 'middle' }, amps(Math.abs(f.v) < 0.005 ? 0 : Math.abs(f.v)));
    });
    return (hasN ? yN : ys[2]) + 14;
  }

  // ================= the 'pair' view =================
  function drawPair(L, s, c, ask) {
    var left = s.left || 'circuit', right = s.right || 'phasor', lb = 0, rb = 0;
    if (left === 'rule') lb = drawRule(L, s, c);
    else if (left !== 'none') lb = drawCircuit(L, s, c, ask);
    if (right === 'both') { drawPhasor(L, s, c, ask, { x0: RX0, x1: RX1, y0: 4, y1: 160, compact: true }); rb = drawPtri(L, s, c, ask, { x0: RX0, x1: RX1, y0: 164, y1: 352 }); }
    else if (right === 'ptri') rb = drawPtri(L, s, c, ask, { x0: RX0, x1: RX1, y0: 6, y1: 292 });
    else if (right === 'rule' && !ask) { rb = drawRule(L, s, c, 422); L.words.push('The ' + (s.rule || 'CAH') + ' triangle, ' + (s.cover || 'nothing') + ' covered.'); }
    else if (right !== 'none') rb = drawPhasor(L, s, c, ask, { x0: RX0, x1: RX1, y0: 6, y1: 292 });
    var bottom = Math.max(lb, rb);
    if (works(s).length && !ask) bottom = drawWork(L, s, c, bottom);
    return bottom;
  }

  // ---- the load diagram ----
  function drawCircuit(L, s, c, ask) {
    var conn = c.conn, hasN = c.nst !== 'none', mt = metersOf(s), watt = c.watt, g = L.mid, f = L.front, lb = L.labels;
    var rows = ROWS.slice(), names = NAMES.slice();
    if (hasN) { rows.push(YN); names.push('N'); }
    rows.forEach(function (y, k) {
      add(f, 'circle', { class: 'term', cx: TX, cy: y, r: 4 });
      add(lb, 'text', { class: 'tb', x: 6, y: y + 6 }, names[k]);
    });
    var bottom = 236;
    var hot = [0, 1, 2].map(function (k) { return c.nst === 'open' && !/^VA/.test(ask) && (c.fromR ? isFinite(c.R[k]) : c.Iset[k] > 0) && loadV(c, k) > OVER * c.Vp + 0.5; });
    var setText = function (k) {   // what a load is set to: its resistance, or what it draws at VP
      if (c.fromR) return num(c.R[k]) + ' Ω';
      return c.Iset[k] > 0 ? amps(c.Iset[k]) : 'off';
    };
    var equal = c.R[0] === c.R[1] && c.R[1] === c.R[2];
    if (conn === 'star' || conn === 'delta') {
      add(g, 'path', { class: 'wire', d: 'M40 60H265.6V225M40 120H205M40 180H144.4V225' });
      if (conn === 'star') {
        TIP.forEach(function (tp, k) {
          add(g, 'path', { class: 'wire', d: 'M' + SP[0] + ' ' + SP[1] + 'L' + tp[0] + ' ' + tp[1] });
          var m = lerp(SP, tp, 0.5), d = Math.atan2(tp[1] - SP[1], tp[0] - SP[0]) / RAD;
          resistor(f, m[0], m[1], d, 34, hot[k]);
        });
        add(f, 'circle', { class: 'node', cx: SP[0], cy: SP[1], r: 3.6 });
        if (hasN) {
          var sw = c.nst === 'open' || has(want(s), 'neutral');
          if (sw) {
            add(g, 'path', { class: 'wire', d: 'M205 190V262H146M116 262H40' });
            var open = c.nst === 'open';
            add(f, 'line', { class: 'wire', x1: 116, y1: 262, x2: open ? 140 : 146, y2: open ? 246 : 262 });
            add(f, 'circle', { class: 'term', cx: 116, cy: 262, r: 3.5 });
            add(f, 'circle', { class: 'term', cx: 146, cy: 262, r: 3.5 });
            add(lb, 'text', { class: open ? 'tb' : 'tm', x: 131, y: 286, 'text-anchor': 'middle' }, open ? 'neutral open' : 'neutral switch');
            bottom = 294;
          } else { add(g, 'path', { class: 'wire', d: 'M205 190V262H40' }); bottom = 272; }
        } else bottom = 252;
        // What each load is set to, beside it.
        var at = [[240, 250, 'middle'], [216, 160, 'start'], [170, 250, 'middle']];
        at.forEach(function (q, k) { add(lb, 'text', { class: hot[k] ? 'tw' : 'tm', x: q[0], y: q[1], 'text-anchor': q[2] }, setText(k)); });
        if (!hasN) bottom = 258;
      } else {
        [[0, 1], [1, 2], [2, 0]].forEach(function (e, k) {
          var a = TIP[e[0]], b = TIP[e[1]];
          add(g, 'path', { class: 'wire', d: 'M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1] });
          var m = lerp(a, b, 0.5), d = Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD;
          resistor(f, m[0], m[1], d, 40, false);
        });
        TIP.forEach(function (tp) { add(f, 'circle', { class: 'node', cx: tp[0], cy: tp[1], r: 3.6 }); });
        add(lb, 'text', { class: 'tm', x: 205, y: 254, 'text-anchor': 'middle' }, equal ? 'each ' + setText(0) : setText(0) + ', ' + setText(1) + ', ' + setText(2));
        bottom = 262;
      }
    } else if (conn === 'comb') {
      ROWS.forEach(function (y, k) {
        add(g, 'path', { class: 'wire', d: 'M40 ' + y + 'H252' });
        resistor(f, 222, y, 0, 38, hot[k]);
        add(lb, 'text', { class: hot[k] ? 'tw' : 'tm', x: 222, y: y - 14, 'text-anchor': 'middle' }, setText(k));
        add(f, 'circle', { class: 'node', cx: 252, cy: y, r: 3.4 });
      });
      add(g, 'path', { class: 'wire', d: 'M252 60V' + (hasN ? YN : 180) + (hasN ? 'H40' : '') });
      add(lb, 'text', { class: 'tm', x: 246, y: 234, 'text-anchor': 'end' }, 'star point');
      bottom = hasN ? 272 : 196;
    } else if (conn === 'box') {
      ROWS.forEach(function (y) { add(g, 'path', { class: 'wire', d: 'M40 ' + y + 'H222' }); });
      if (hasN) add(g, 'path', { class: 'wire', d: 'M40 ' + YN + 'H222' });
      add(f, 'rect', { class: 'box', x: 222, y: 40, width: 38, height: (hasN ? YN + 16 : 200) - 40, rx: 4 });
      add(lb, 'text', { class: 'tb', x: 241, y: hasN ? 166 : 126, 'text-anchor': 'middle' }, 'load');
      bottom = hasN ? 286 : 212;
    } else {   // a motor, IEC: a circle with M and 3~; the lines meet it on its left
      add(g, 'path', { class: 'wire', d: 'M40 60H185.1V93.1M40 120H174M40 180H185.1V146.9' });
      add(f, 'circle', { class: 'meter', cx: 212, cy: 120, r: 38 });
      add(lb, 'text', { class: 'mot', x: 212, y: 124, 'text-anchor': 'middle' }, 'M');
      add(lb, 'text', { class: 'tb', x: 212, y: 146, 'text-anchor': 'middle' }, '3~');
      add(lb, 'text', { class: 'tm', x: 232, y: 182, 'text-anchor': 'middle' }, 'motor');
      bottom = 192;
      if (s.bank != null || has(want(s), 'bank')) bottom = drawBank(L, s, c, ask);
    }

    // The meters, each with its reading beside it.
    var asked = function (q) { return !!q && ask === q; };
    var ammeter = function (k, y, val, q) { meter(f, 84, y, 'A'); if (!inRO(q === 'IN' ? 'IN' : 'IL')) display(lb, 84, y - 30, amps(val), asked(q)); };
    if (!watt) {
      if (has(mt, 'I3')) [0, 1, 2].forEach(function (k) { ammeter(k, ROWS[k], cab(c.I[k]), k === 0 ? 'IL' : ''); });
      else if (has(mt, 'IL')) ammeter(0, ROWS[0], cab(c.I[0]), 'IL');
      if (has(mt, 'IN') && hasN) ammeter(3, YN, cab(c.IN), 'IN');
    }
    if (has(mt, 'VL')) {
      add(g, 'path', { class: 'lead', d: 'M150 60V77M150 103V120' });
      add(f, 'circle', { class: 'node', cx: 150, cy: 60, r: 3.4 }); add(f, 'circle', { class: 'node', cx: 150, cy: 120, r: 3.4 });
      meter(f, 150, 90, 'V');
      if (!inRO('VL')) display(lb, conn === 'motor' || conn === 'box' || conn === 'comb' ? 100 : 206, 90, volts(c.Vl), asked('VL'));
    }
    if (has(mt, 'VP') && (conn === 'star' || conn === 'delta')) {
      if (conn === 'star') {
        add(g, 'path', { class: 'lead', d: 'M168 120V142M168 168V190H205' });
        add(f, 'circle', { class: 'node', cx: 168, cy: 120, r: 3.4 });
        meter(f, 168, 155, 'V');
        if (!inRO('VP')) display(lb, 114, 155, volts(loadV(c, 1)), asked('VP'));
      } else {
        add(g, 'path', { class: 'lead', d: 'M144.4 120V137M144.4 163V180' });
        add(f, 'circle', { class: 'node', cx: 144.4, cy: 120, r: 3.4 }); add(f, 'circle', { class: 'node', cx: 144.4, cy: 180, r: 3.4 });
        meter(f, 144.4, 150, 'V');
        if (!inRO('VP')) display(lb, 96, 150, volts(c.Vl), asked('VP'));
      }
    }
    if (watt) {
      var WX = [66, 110, 154], WD = [[66, 28], [124, 88], [154, 148]], to = watt === 2 ? 180 : YN;
      for (var k = 0; k < watt; k++) {
        var y = ROWS[k];
        add(g, 'path', { class: 'lead', d: 'M' + WX[k] + ' ' + (y + 16) + 'V' + to });
        add(f, 'circle', { class: 'node', cx: WX[k], cy: to, r: 3.4 });
        meter(f, WX[k], y, 'W' + (k + 1), 16);
        display(lb, WD[k][0], WD[k][1], kw(c.W[k]), asked('W' + (k + 1)) || asked('Wt'));
      }
    }
    return bottom;
  }
  // The capacitor bank on the motor's lines: three capacitors in star behind a three-pole switch.
  function drawBank(L, s, c, ask) {
    var g = L.mid, f = L.front, lb = L.labels, xs = [100, 120, 140], on = c.bankOn;
    xs.forEach(function (x, k) {
      var y = ROWS[k];
      add(g, 'path', { class: 'wire', d: 'M' + x + ' ' + y + 'V200M' + x + ' 218V228M' + x + ' 236V252' });
      add(f, 'circle', { class: 'node', cx: x, cy: y, r: 3.4 });
      add(f, 'line', { class: 'wire', x1: x, y1: 218, x2: on ? x : x + 11, y2: on ? 200 : 203 });
      add(f, 'circle', { class: 'term', cx: x, cy: 200, r: 2.6 });
      add(f, 'circle', { class: 'term', cx: x, cy: 218, r: 2.6 });
      add(f, 'line', { class: 'plate', x1: x - 8, y1: 228, x2: x + 8, y2: 228 });
      add(f, 'line', { class: 'plate', x1: x - 8, y1: 236, x2: x + 8, y2: 236 });
    });
    add(f, 'line', { class: 'gang', x1: on ? 100 : 105, y1: on ? 209 : 211, x2: on ? 140 : 145, y2: on ? 209 : 211 });
    add(g, 'path', { class: 'wire', d: 'M100 252H140' });
    add(lb, 'text', { class: 'tb', x: 154, y: 228 }, on ? 'bank on' : 'bank off');
    if (ask === 'Qc') askTag(lb, 154, 246, tagW('? kVAr'), '? kVAr', 'start');
    else add(lb, 'text', { class: 'tm', x: 154, y: 252 }, dp1(cfg.bank) + ' kVAr');
    return 262;
  }

  // ---- the rule's memory triangle, in the load diagram's place (cx 136) or the phasor panel's (cx 422) ----
  function drawRule(L, s, c, cx) {
    cx = cx || 136;
    var r = s.rule === 'TOA' ? ['O', 'T', 'A'] : s.rule === 'VIR' ? ['V', 'I', 'R'] : ['A', 'C', 'H'];
    var bot = drawTriangle(L.labels, r, s.cover, cx, 46);
    // The key names each letter only (no values), so nothing a readout holds is printed here.
    var key = s.rule === 'TOA' ? ['T  tan φ', 'O  kVAr', 'A  kW'] :
      s.rule === 'VIR' ? ['V  volts across one load', 'I  current through it', 'R  its resistance'] :
      (s.of === 'I' ? ['C  cos 30°', 'A  half of IL', 'H  IP'] : ['C  cos 30°', 'A  half of VL', 'H  VP']);
    key.forEach(function (t, j) { add(L.labels, 'text', { class: 't', x: cx - 66, y: bot + 20 + 24 * j }, t); });
    return bot + 20 + 24 * (key.length - 1) + 10;
  }

  // ---- the phasor diagram ----
  function scaleV() { return cfg.Vref; }
  function drawPhasor(L, s, c, ask, box) {
    var m = modeOf(s, c), cx = (box.x0 + box.x1) / 2, cy = box.compact ? box.y0 + 0.56 * (box.y1 - box.y0) : (box.y0 + box.y1) / 2, O = [cx, cy];
    var LV = box.compact ? 64 : 92, kV = LV / scaleV(), kI = (box.compact ? 64 : 92) / imaxStep(s);
    if (m === 'sub') return drawSub(L, s, c, ask, box);
    if (m === 'sum') return drawSum(L, s, c, ask, O, kI, box);
    if (m === 'float') return drawFloat(L, s, c, ask, box);
    if (m === 'meters' && c.watt === 2) return drawMeters(L, s, c, ask, box);
    var delta = c.conn === 'delta', showV = m === 'V' || m === 'VI' || m === 'meters', showI = m === 'I' || m === 'VI' || m === 'meters';
    if (s.lineAngle && !delta) O = [cx + 22, cy + 30];
    var V = delta ? c.Ve : c.Vph, I = c.Ie, vk = delta ? kV / SQ3 : kV;
    var vn = delta ? ['V12', 'V23', 'V31'] : ['V1', 'V2', 'V3'], inn = delta ? ['I12', 'I23', 'I31'] : ['I1', 'I2', 'I3'];
    var g = L.front;
    if (s.lineAngle && !delta) {   // the line voltage V12 and the angle between it and I1: φ + 30°
      var V12 = csb(c.Vph[0], c.Vph[1]), p12 = scr(O, V12, kV);
      arrow(g, 'aN', 'hN', O, p12, 13);
      lab(L.labels, p12, dirOf(V12), 'V12', 'tn');
    }
    [2, 1, 0].forEach(function (k) {
      if (showV) { var pv = scr(O, V[k], vk); arrow(g, 'a' + (k + 1), 'h' + (k + 1), O, pv); }
      if (showI && cab(I[k]) > 1e-6) { var pi = scr(O, I[k], kI); arrow(g, 'i' + (k + 1), 'h' + (k + 1), O, pi, 11); }
    });
    [0, 1, 2].forEach(function (k) {
      if (showV) {
        var pv = scr(O, V[k], vk), t = vn[k] + (k === 0 && s.values && !inRO('VP') ? ' ' + volts(cab(V[0])) : '');
        if (k === 0 && s.values && ask === 'VP') labAsk(L.labels, pv, dirOf(V[k]), vn[k] + ' ?');
        else lab(L.labels, pv, dirOf(V[k]), t);
      }
      if (showI && cab(I[k]) > 1e-6) {
        var pi = scr(O, I[k], kI), dI = dirOf(I[k]);
        if (showV && Math.abs(c.phi) < 14) {   // along its voltage: the current's name beside its tip, on the lagging side
          var nn = [dI[1], -dI[0]], Lq = Math.hypot(dI[0], dI[1]) || 1;
          lab(L.labels, [pi[0] - dI[0] / Lq * 8, pi[1] - dI[1] / Lq * 8], nn, inn[k], 'tb', 10);
        } else lab(L.labels, pi, dI, inn[k]);
      }
    });
    add(g, 'circle', { class: 'hub', cx: r1(O[0]), cy: r1(O[1]), r: 3.5 });
    // The angles: φ (and φ + 30°) in their wedges; with 'angle', their values in the panel's top corner.
    var cornerY = box.y0 + 14, corner = function (text) { add(L.labels, 'text', { class: 'tb', x: box.x1 - 4, y: cornerY, 'text-anchor': 'end' }, text); cornerY += 22; };
    if (showV && showI && c.phi > 1) {
      var il = cab(I[0]) * kI;
      if (il < 44) angLabel(L.labels, O, Math.max(10, 0.5 * il), cdeg(V[0]), cdeg(I[0]), 'φ', 'tb', null, true);
      else angLabel(L.labels, O, s.lineAngle && !delta ? 26 : 30, cdeg(V[0]), cdeg(I[0]), 'φ');
      if (s.angle) { if (ask === 'angle') { askTag(L.labels, box.x1 - 4, cornerY - 6, tagW('φ = ?'), 'φ = ?', 'end'); cornerY += 30; } else corner('φ = ' + degs(c.phi)); }
    }
    if (s.lineAngle && !delta) {
      angLabel(L.labels, O, 56, cdeg(csb(c.Vph[0], c.Vph[1])), cdeg(I[0]), 'φ + 30°', 'tn', null, true);
      if (s.angle && ask !== 'angle') corner('φ + 30° = ' + degs(c.phi + 30));
    }
    var words = 'A phasor diagram: ' + (showV ? (delta ? 'the three loads\' voltages' : 'the three phase voltages') + ' 120 degrees apart' : '') + (showV && showI ? ', and ' : '') +
      (showI ? (delta ? 'the three load currents' : 'the three currents') + (showV && c.phi > 1 ? ', each lagging its voltage by ' + (ask === 'angle' ? 'an angle that is the question' : Math.round(c.phi) + ' degrees') : '') : '') + '.';
    L.words.push(words);
    return box.y1;
  }

  // The subtraction: A − B, by turning B round and adding it head to tail (V1 − V2 = VL; I12 − I31 = IL). It is
  // drawn turned so the first arrow points straight up (a phasor diagram may start anywhere), and sized to fill
  // the panel at the largest value it can take.
  function drawSub(L, s, c, ask, box) {
    var isI = s.of === 'I';
    var A0 = isI ? c.Ie[0] : c.Vph[0], B0 = isI ? c.Ie[2] : c.Vph[1], T0 = isI ? c.Ie[1] : c.Vph[2];
    var rot = 90 - cdeg(A0), rz = function (z) { return pol(cab(z), cdeg(z) + rot); };
    var A = rz(A0), B = rz(B0), T = rz(T0);
    var nA = isI ? 'I12' : 'V1', nB = isI ? 'I31' : 'V2', nT = isI ? 'I23' : 'V3', nC = isI ? 'IL' : 'VL';
    var cA = 1, cB = isI ? 3 : 2, cT = isI ? 2 : 3, unit = isI ? amps : volts;
    var nb = csc(B, -1), Cz = csb(A, B), b = s.build | 0, e = K.ease(Math.min(1, Math.max(0, tw)));
    // Its size: the arrows and their names, at the largest value the step can take, fitted to the panel.
    var ref = isI || !has(want(s), 'VP') ? 1 : scaleV() / c.Vp, valued0 = !inRO(nC) && !printedElsewhere(nC, s);
    var named = [[T, nT], [B, nB], [A, nA], [nb, '−' + nB], [Cz, nC + (valued0 ? ' = ' + unit(cab(Cz) * ref) : ' = ?')]].map(function (q) { return [csc(q[0], ref), q[1]]; });
    var W = box.x1 - box.x0 - 8, H = box.y1 - box.y0 - 6, k = 1, ext = null;
    var extent = function (kk) {
      var x0 = 0, x1 = 0, y0 = 0, y1 = 0;
      named.forEach(function (q) {
        var x = q[0][0] * kk, y = -q[0][1] * kk, L2 = Math.hypot(x, y) || 1, dx = x / L2, dy = y / L2, w = q[1].length * 8.8;
        var mid = q[0] === named[4][0], side = !mid && Math.abs(dx) > 0.38;
        var lx = side ? (dx > 0 ? [x + dx * 12, x + dx * 12 + w] : [x + dx * 12 - w, x + dx * 12]) : [x - w / 2, x + w / 2];
        var ly = side ? [y + dy * 12 - 8, y + dy * 12 + 10] : dy > 0 ? [y + 12, y + 30] : [y - 26, y - 8];
        x0 = Math.min(x0, x, lx[0]); x1 = Math.max(x1, x, lx[1]); y0 = Math.min(y0, y, ly[0]); y1 = Math.max(y1, y, ly[1]);
      });
      return { x0: x0, x1: x1, y0: y0, y1: y1 };
    };
    var span = Math.max(cab(Cz) * ref, 1e-9);
    k = Math.min(W, H) / span;
    for (var it = 0; it < 8; it++) { ext = extent(k); k *= Math.min(1, Math.min(W / (ext.x1 - ext.x0), H / (ext.y1 - ext.y0))) * (it < 7 ? 1 : 1); }
    ext = extent(k);
    var O = [r1((box.x0 + box.x1) / 2 - (ext.x0 + ext.x1) / 2), r1((box.y0 + box.y1) / 2 - (ext.y0 + ext.y1) / 2)];
    var pA = scr(O, A, k), pB = scr(O, B, k), pT = scr(O, T, k), pC = scr(O, Cz, k), g = L.front, lb = L.labels;
    var askC = ask === nC, valued = valued0;
    // The star: the arrow left alone, the second and the first.
    arrow(g, 'a' + cT, 'h' + cT, O, pT); lab(lb, pT, dirOf(T), nT);
    arrow(g, 'a' + cB, 'h' + cB, O, pB); lab(lb, pB, dirOf(B), nB);
    arrow(g, 'a' + cA, 'h' + cA, O, pA);
    if (b >= 2) lab(lb, lerp(O, pA, 0.5), outN(O, pA, pC), nA, 'tb', 10);
    else lab(lb, pA, dirOf(A), nA);
    // Turned round (it swings through 180° as the step opens), then slid head to tail onto the first arrow's tip.
    if (b >= 1) {
      var turnT = b === 1 ? e : 1, slideT = b === 2 ? e : b > 2 ? 1 : 0;
      var aNow = cdeg(B) + 180 * turnT, st = lerp(O, pA, slideT), Lb = cab(B) * k;
      var en = [st[0] + Lb * Math.cos(aNow * RAD), st[1] - Lb * Math.sin(aNow * RAD)];
      arrow(g, 'd' + cB, 'h' + cB, st, en);
      if (turnT >= 1 && (b === 1 || slideT >= 1)) {
        if (b === 1) lab(lb, en, dirOf(nb), '−' + nB);
        else lab(lb, lerp(st, en, 0.5), outN(st, en, O), '−' + nB, 'tb', 10);
      }
    }
    // The arrow closing the triangle: the difference.
    var showC = b > 2 || (b === 2 && e > 0.6);
    if (showC) {
      var gC = add(g, 'g', { opacity: b > 2 ? 1 : r1((e - 0.6) / 0.4 * 100) / 100 });
      arrow(gC, 'aN', 'hN', O, pC, 13);
      if (askC) labAsk(lb, pC, dirOf(Cz), nC + ' = ?', 12, true);
      else lab(lb, pC, dirOf(Cz), nC + (valued ? ' = ' + unit(cab(Cz)) : ''), 'tn', 12, true);
    }
    add(g, 'circle', { class: 'hub', cx: O[0], cy: O[1], r: 3.5 });
    // The angles of the whole triangle (build 2 with 'angles'): 120° at the joint, 30° at each end of the base.
    // Halved (build 3): the half line from the joint, the right angle, the 30°s again, and each half.
    var sa = function (p, q) { return Math.atan2(-(q[1] - p[1]), q[0] - p[0]) / RAD; };
    if ((b === 2 && s.angles && e >= 1) || b >= 3) {
      // The triangle is too thin to hold them inside: each 30° goes just outside its arc, past the base.
      angLabel(lb, O, 30, sa(O, pC), sa(O, pA), '30°', 'tb', null, true);
      angLabel(lb, pC, 30, sa(pC, O), sa(pC, pA), '30°', 'tb', null, true);
    }
    if (b === 2 && s.angles && e >= 1) {   // the joint's 120°: in its corner (no arc: the corner is too small to hold both)
      var bz = [lerp(O, pC, 0.5)[0] - pA[0], lerp(O, pC, 0.5)[1] - pA[1]], bzl = Math.hypot(bz[0], bz[1]) || 1;
      add(lb, 'text', { class: 'tb', x: r1(pA[0] + bz[0] / bzl * 24), y: r1(pA[1] + bz[1] / bzl * 24 + 6), 'text-anchor': 'middle' }, '120°');
    }
    if (b >= 3) {
      var M = lerp(O, pC, 0.5);
      add(L.mid, 'line', { class: 'half', x1: r1(pA[0]), y1: r1(pA[1]), x2: r1(M[0]), y2: r1(M[1]) });
      var ub = [(pC[0] - O[0]) / cab(csb(pC, O)), (pC[1] - O[1]) / cab(csb(pC, O))], ua = [(pA[0] - M[0]), (pA[1] - M[1])], la = Math.hypot(ua[0], ua[1]) || 1;
      ua = [ua[0] / la, ua[1] / la];
      add(L.mid, 'path', { class: 'rt', d: poly([[M[0] + ub[0] * 9, M[1] + ub[1] * 9], [M[0] + ub[0] * 9 + ua[0] * 9, M[1] + ub[1] * 9 + ua[1] * 9], [M[0] + ua[0] * 9, M[1] + ua[1] * 9]]) });
      if (!askC && valued && !(has(works(s), 'half') && !ask)) {
        var hv = unit(cab(Cz) / 2), n2 = outN(O, pC, pA);
        lab(lb, lerp(O, pC, 0.25), n2, hv, 't', 8);
        lab(lb, lerp(O, pC, 0.75), n2, hv, 't', 8);
      }
    }
    L.words.push('Subtracting ' + nB + ' from ' + nA + ': ' + (b < 1 ? 'the arrows of the star.' : b < 2 ? nB + ' turned round, pointing the other way.' :
      nB + ' turned round and joined head to tail to ' + nA + '; the arrow closing the triangle is ' + nC + (askC ? ', its size the question.' : valued ? ', ' + unit(cab(Cz)) + '.' : '.') + (b >= 3 ? ' Halved down the middle, it makes two right-angled triangles with 30 degrees at each end of the base.' : b === 2 && s.angles ? ' It has 120 degrees at the joint and 30 at each end of the base.' : '')));
    return box.y1;
  }
  function printedElsewhere(q, s) { return has(metersOf(s), q === 'IL' ? 'IL' : q) || (q === 'IL' && has(metersOf(s), 'I3')); }

  // The neutral current: the three line currents added head to tail.
  function drawSum(L, s, c, ask, O, k, box) {
    var I = c.I, g = L.front, lb = L.labels, chain = !!s.chain, e = K.ease(Math.min(1, Math.max(0, tw))), t = chain ? e : 0;
    var p1 = scr(O, I[0], k), p12 = scr(O, cad(I[0], I[1]), k);
    var start = [O, lerp(O, p1, t), lerp(O, p12, t)];
    var ends = [0, 1, 2].map(function (j) { return [start[j][0] + I[j][0] * k, start[j][1] - I[j][1] * k]; });
    [2, 1, 0].forEach(function (j) { if (cab(I[j]) > 0.05) arrow(g, 'a' + (j + 1), 'h' + (j + 1), start[j], ends[j]); });
    add(g, 'circle', { class: 'hub', cx: r1(O[0]), cy: r1(O[1]), r: 3.5 });
    var sumz = csum(I), pS = scr(O, sumz, k), closed = c.nst === 'closed';
    var cen = O;
    if (chain && t >= 1) { var pl = [O, ends[0], ends[1], ends[2]]; cen = [pl.reduce(function (z, q) { return z + q[0]; }, 0) / 4, pl.reduce(function (z, q) { return z + q[1]; }, 0) / 4]; }
    var name = closed ? 'IN' : 'sum', big = cab(sumz) * k > 16;
    var side = chain && t >= 1, along = -1;
    // Laid head to tail, does the closing arrow lie along a phase arrow's line (one load above two equal ones)?
    if (side && big && ask !== 'IN') {
      var dS = [pS[0] - O[0], pS[1] - O[1]], lS = Math.hypot(dS[0], dS[1]);
      [0, 1, 2].forEach(function (j) {
        var d = [ends[j][0] - start[j][0], ends[j][1] - start[j][1]], lj = Math.hypot(d[0], d[1]);
        if (cab(I[j]) <= 0.05 || lj < 1) return;
        var sin = Math.abs(d[0] * dS[1] - d[1] * dS[0]) / (lj * lS), off = Math.abs(d[0] * (O[1] - start[j][1]) - d[1] * (O[0] - start[j][0])) / lj;
        if (sin < Math.sin(2 * RAD) && off < 4) along = j;
      });
    }
    [0, 1, 2].forEach(function (j) {
      if (cab(I[j]) <= 0.05) return;
      // That phase's name goes on the inside, so the neutral's label can take the outside.
      if (side) { var nj = outN(start[j], ends[j], cen); lab(lb, lerp(start[j], ends[j], 0.5), j === along ? [-nj[0], -nj[1]] : nj, 'I' + (j + 1), 'tb', 9); }
      else if (!chain) lab(lb, ends[j], dirOf(I[j]), 'I' + (j + 1));
    });
    var showN = !chain || t > 0.6, op = chain && t < 1 ? r1((t - 0.6) / 0.4 * 100) / 100 : 1;
    if (showN) {
      var gN = add(g, 'g', { opacity: op });
      // Laid head to tail, the closing arrow is labelled beside its middle, away from the chain (as the phase
      // labels are), so its value never prints over I3's name or head. If it lies along a phase arrow's line,
      // it is drawn 6 px to one side so both show.
      var a0 = O, a1 = pS;
      if (along >= 0) { var nn = outN(O, pS, cen); a0 = [O[0] + nn[0] * 6, O[1] + nn[1] * 6]; a1 = [pS[0] + nn[0] * 6, pS[1] + nn[1] * 6]; }
      // While the neutral current is asked, its arrow is not drawn: the gap and the "?" are the question.
      if (big && ask !== 'IN') arrow(gN, 'aN', 'hN', a0, a1, 13);
      var at = big ? (side ? lerp(a0, a1, 0.5) : pS) : [O[0], O[1] + 2], dir = big ? (side ? outN(O, pS, cen) : dirOf(sumz)) : [0, 1];
      var shown = !inRO('IN') && !(closed && has(metersOf(s), 'IN'));
      if (ask === 'IN') labAsk(lb, big && side ? pS : at, big && side ? dirOf(sumz) : dir, name + ' = ?', big ? 12 : 30);
      else if (big || shown) lab(lb, at, dir, shown ? name + ' = ' + amps(cab(sumz) < 0.005 ? 0 : cab(sumz)) : name, 'tn', big ? (side ? 10 : 12) : 30);
    }
    L.words.push('The three line currents ' + (chain ? 'laid head to tail' : 'drawn from one point') + (ask !== 'IN' && cab(sumz) < 0.01 ? '; they add to zero.' : '; the arrow from the first tail to the last head is ' + (closed ? 'the neutral current' : 'their sum') + (ask === 'IN' ? ', its size the question.' : inRO('IN') ? '.' : ', ' + amps(cab(sumz)) + '.')));
    return box.y1;
  }

  // An open neutral: the load's star point floats; each load's voltage is the arrow from it to its line.
  function drawFloat(L, s, c, ask, box) {
    var g = L.front, lb = L.labels, k = (box.compact ? 64 : 108) / cfg.VP, O = [(box.x0 + box.x1) / 2, box.compact ? box.y0 + 92 : box.y0 + 136];
    var tips = c.Vph.map(function (z) { return scr(O, z, k); }), np = scr(O, c.VN, k);
    add(L.back, 'path', { class: 'tri3', d: poly(tips) + 'Z' });
    tips.forEach(function (q) { add(L.mid, 'line', { class: 'sup', x1: r1(O[0]), y1: r1(O[1]), x2: r1(q[0]), y2: r1(q[1]) }); });
    add(g, 'circle', { class: 'hub', cx: r1(O[0]), cy: r1(O[1]), r: 3.5 });
    var hide = /^VA/.test(ask), moved = Math.hypot(np[0] - O[0], np[1] - O[1]) > 16;
    var live = [0, 1, 2].map(function (j) { return c.fromR ? isFinite(c.R[j]) : c.Iset[j] > 0; });
    if (!hide) {
      [2, 1, 0].forEach(function (j) { if (live[j]) arrow(g, 'a' + (j + 1), 'h' + (j + 1), np, tips[j]); });
      add(g, 'circle', { class: 'np', cx: r1(np[0]), cy: r1(np[1]), r: 6 });
      if (moved) {   // the gaps between the supply's arrows point at 30°, 150° and 270°: the one furthest from the ring
        var away = [30, 150, 270].map(function (d) { var q = [O[0] + 22 * Math.cos(d * RAD), O[1] - 22 * Math.sin(d * RAD)]; return { q: q, far: Math.hypot(q[0] - np[0], q[1] - np[1]) }; }).sort(function (x, y) { return y.far - x.far; })[0];
        add(lb, 'text', { class: 'tb', x: r1(away.q[0]), y: r1(away.q[1] + 6), 'text-anchor': 'middle' }, 'N');
      }
    }
    // Each load's voltage at its line's end: over the top one, under the two below.
    tips.forEach(function (q, j) {
      var v = loadV(c, j), up = q[1] < O[1], at = [q[0], q[1] + (up ? -10 : 26)];
      var text = NAMES[j] + (live[j] ? ' ' + volts3(v) : ' off');
      if (hide) askTag(lb, at[0], at[1] - 6, tagW(NAMES[j] + ' ?'), NAMES[j] + ' ?');
      else add(lb, 'text', { class: live[j] && v > OVER * c.Vp + 0.5 ? 'tw' : 'tb', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, text);
    });
    // The key, under the diagram.
    var ky = box.y1 - 4;
    add(lb, 'line', { class: 'sup', x1: box.x0 + 6, y1: ky - 5, x2: box.x0 + 26, y2: ky - 5 });
    add(lb, 'text', { class: 'tm', x: box.x0 + 32, y: ky }, 'supply');
    add(lb, 'circle', { class: 'np', cx: box.x0 + 112, cy: ky - 5, r: 5 });
    add(lb, 'text', { class: 'tm', x: box.x0 + 124, y: ky }, 'load star point');
    var over = [0, 1, 2].filter(function (j) { return live[j] && loadV(c, j) > OVER * c.Vp + 0.5; });
    L.words.push(c.nst === 'closed' ? 'The neutral holds the load\'s star point at the supply\'s: each load gets ' + volts3(c.Vp) + '.' :
      hide ? 'The neutral is open and the load\'s star point has moved; the load voltages are the question.' :
      'The neutral is open: the load\'s star point has moved, so the loads get ' + [0, 1, 2].map(function (j) { return NAMES[j] + (live[j] ? ' ' + volts3(loadV(c, j)) : ' nothing, it is off'); }).join(', ') + (over.length ? '; ' + over.map(function (j) { return NAMES[j]; }).join(' and ') + ' too high.' : '.'));
    return box.y1;
  }

  // Two wattmeters: what each sees, its line voltage, its line current and the angle between them.
  // Each angle's value has a halo and is pushed out along its direction until it clears every arrow and name
  // on the diagram (an arrow through a value's first figure would read as a minus sign).
  function drawMeters(L, s, c, ask, box) {
    var g = L.front, lb = L.labels;
    var subs = [{ O: [box.x0 + 64, box.y0 + 110], V: c.V13, I: c.I[0], nv: 'V13', ni: 'I1', cls: 1, name: 'W1' },
      { O: [box.x0 + 64, box.y0 + 172], V: c.V23, I: c.I[1], nv: 'V23', ni: 'I2', cls: 2, name: 'W2' }];
    var segs = [], taken = [];
    var boxOf = function (r, text) { var w = String(text).length * 8.6, x0 = r.anchor === 'end' ? r.x - w : r.anchor === 'middle' ? r.x - w / 2 : r.x; return { x0: x0, x1: x0 + w, y0: r.y - 13, y1: r.y + 3 }; };
    // Is a box clear of every arrow and arc (by 6 px across, 4 px up and down) and of every name placed?
    var hits = function (b, px, py) {
      var inB = function (p) { return p[0] > b.x0 - px && p[0] < b.x1 + px && p[1] > b.y0 - py && p[1] < b.y1 + py; };
      if (segs.some(function (sg) { for (var t = 0; t <= 1; t += 0.02) if (inB(lerp(sg[0], sg[1], t))) return true; return false; })) return true;
      return taken.some(function (o) { return o.x0 < b.x1 + px && o.x1 > b.x0 - px && o.y0 < b.y1 + py && o.y1 > b.y0 - py; });
    };
    var clear = function (x, y, hw, tag) { return !hits(tag ? { x0: x - hw, x1: x + hw, y0: y - 20, y1: y + 8 } : { x0: x - hw, x1: x + hw, y0: y - 13, y1: y + 3 }, tag ? 3 : 6, tag ? 2 : 4); };
    subs.forEach(function (q) {
      q.aV = cdeg(q.V); q.aI = cdeg(q.I);
      var pv = [q.O[0] + 100 * Math.cos(q.aV * RAD), q.O[1] - 100 * Math.sin(q.aV * RAD)], pi = [q.O[0] + 70 * Math.cos(q.aI * RAD), q.O[1] - 70 * Math.sin(q.aI * RAD)];
      q.pv = pv; q.pi = pi;
      arrow(g, 'aN', 'hN', q.O, pv, 12); segs.push([q.O, pv]);
      if (cab(q.I) > 1e-6) { arrow(g, 'i' + q.cls, 'h' + q.cls, q.O, pi, 11); segs.push([q.O, pi]); }
      add(g, 'circle', { class: 'hub', cx: r1(q.O[0]), cy: r1(q.O[1]), r: 3.2 });
      // The angle's arc (radius 30) is an obstacle too: its end beside a value's first figure reads as a minus.
      var d = ((q.aI - q.aV) % 360 + 540) % 360 - 180;
      for (var j = 0; j < 12; j++) segs.push([[q.O[0] + 30 * Math.cos((q.aV + d * j / 12) * RAD), q.O[1] - 30 * Math.sin((q.aV + d * j / 12) * RAD)], [q.O[0] + 30 * Math.cos((q.aV + d * (j + 1) / 12) * RAD), q.O[1] - 30 * Math.sin((q.aV + d * (j + 1) / 12) * RAD)]]);
      add(lb, 'text', { class: 'ta', x: q.O[0] - 18, y: q.O[1] + 6, 'text-anchor': 'end' }, q.name);
      taken.push({ x0: q.O[0] - 44, x1: q.O[0] - 16, y0: q.O[1] - 8, y1: q.O[1] + 8 });
    });
    // The names: beyond each tip; a current's name that would sit on its voltage's arrow (a narrow angle) goes
    // beside the current's arrow instead, on the side away from the voltage.
    subs.forEach(function (q) {
      taken.push(boxOf(lab(lb, q.pv, [Math.cos(q.aV * RAD), -Math.sin(q.aV * RAD)], q.nv, 'tn halo'), q.nv));
    });
    subs.forEach(function (q) {
      var dI = [Math.cos(q.aI * RAD), -Math.sin(q.aI * RAD)], L0 = Math.hypot(dI[0], dI[1]);
      var guess = function (at, dir, gap) {   // where lab() would put it, as a box
        var dx = dir[0] / L0, dy = dir[1] / L0, anchor = dx > 0.38 ? 'start' : dx < -0.38 ? 'end' : 'middle';
        var x = at[0] + dx * gap, y = anchor === 'middle' ? at[1] + (dy > 0 ? gap + 14 : -gap + 2) : at[1] + dy * gap + 6;
        return boxOf({ x: x, y: y, anchor: anchor }, q.ni);
      };
      var at = q.pi, dir = dI, gap = 12;
      if (hits(guess(at, dir, gap), 2, 2)) { at = lerp(q.O, q.pi, 0.8); dir = outN(q.O, q.pi, q.pv); gap = 10; }
      taken.push(boxOf(lab(lb, at, dir, q.ni, 'tb halo', gap), q.ni));
    });
    var place = function (q, cands, text, tag) {   // each [direction, r0] in turn: out from r0 until clear (to r0 + 50)
      var hw = tag ? 22 : String(text).length * 4.6, best = null;
      cands.some(function (cd) {
        for (var rr = cd[1]; rr <= cd[1] + 50; rr += 2) {
          var x = q.O[0] + rr * Math.cos(cd[0] * RAD), y = q.O[1] - rr * Math.sin(cd[0] * RAD) + 6;
          if (!best) best = [x, y];
          if (clear(x, y, hw, tag)) { best = [x, y]; return true; }
        }
        return false;
      });
      taken.push({ x0: best[0] - hw, x1: best[0] + hw, y0: best[1] - (tag ? 20 : 13), y1: best[1] + (tag ? 8 : 3) });
      return best;
    };
    subs.forEach(function (q) {
      var aV = q.aV, aI = q.aI, d = ((aI - aV) % 360 + 540) % 360 - 180, between = Math.abs(d), text = degs(Math.round(between * 10) / 10);
      // A wide angle: its value in the wedge, on the line halfway between the arrows. A narrow one: just
      // outside the wedge, past the current's side. An asked angle's "?" tag goes the same way.
      var sd = d >= 0 ? 1 : -1, out = [[aI + sd * 28, 52], [aV - sd * 28, 52]], cands = between >= 28 ? [[aV + d / 2, 46]].concat(out) : out;
      if (ask === 'angle' || ask === q.name || ask === 'Wt') { var tq = place(q, cands, '?', true); askTag(lb, tq[0], tq[1] - 6, 44, '?'); return; }
      if (between >= 3) add(lb, 'path', { class: 'arc', d: arcPath(q.O, 30, aV, aI).d });
      var at = place(q, cands, text);
      add(lb, 'text', { class: 'tb halo', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, text);
    });
    L.words.push('What each wattmeter sees: W1 the line voltage from L1 to L3 and the current in L1, W2 the voltage from L2 to L3 and the current in L2, and the angle between each pair.');
    return box.y1;
  }

  // ---- the power triangle for the whole load ----
  function drawPtri(L, s, c, ask, box) {
    var g = L.front, lb = L.labels, motor = c.conn === 'motor';
    var Pw = motor ? c.Pm : c.P, Qm = motor ? c.Qm : c.Q, Qc = motor ? c.Qc : 0, bank = motor && c.bankOn;
    var Qmax = Math.max(Pw * Math.tan(Math.acos(Math.max(0.6, cfg.pf.min))), Math.abs(Qm), 1);
    var w = box.x1 - box.x0, h = box.y1 - box.y0;
    var kP = Math.min((w - 132) / Math.max(Pw, 1), (h - 52) / Qmax);
    var O = [box.x0 + 22, box.y1 - 30], A = [O[0] + Pw * kP, O[1]], T = [A[0], O[1] - Qm * kP];
    if (Pw <= 0) return box.y1;
    // The three phases' triangles, stacked along the slope: each one a third.
    if (s.ptri === 'phases') {
      for (var j = 0; j < 3; j++) {
        var a0 = lerp(O, T, j / 3), a1 = lerp(O, T, (j + 1) / 3);
        add(L.mid, 'path', { class: 'step3', d: 'M' + r1(a0[0]) + ' ' + r1(a0[1]) + 'H' + r1(a1[0]) + 'V' + r1(a1[1]) });
      }
      var q0 = lerp(O, T, 1 / 3);
      add(lb, 'text', { class: 'tm', x: r1(q0[0] + 8), y: r1(O[1] - 8) }, 'one phase');
    }
    add(g, 'line', { class: 'side', x1: r1(O[0]), y1: r1(O[1]), x2: r1(A[0]), y2: r1(A[1]) });
    if (Math.abs(Qm * kP) > 1) add(g, 'line', { class: 'side', x1: r1(A[0]), y1: r1(A[1]), x2: r1(T[0]), y2: r1(T[1]) });
    var flat = Math.abs(Qm * kP) < 4;   // a heater: no kVAr, so the slope lies on the flat side (kVA = kW)
    if (!flat) add(g, 'line', { class: 'side', x1: r1(O[0]), y1: r1(O[1]), x2: r1(T[0]), y2: r1(T[1]) });
    // Labels: the kW under its side, the kVAr beside the upright, the kVA over the slope.
    var tx = function (q, v, unit) { return inRO(q) ? unit : kw(v, unit); };
    // With the bank in and the corrected upright short (under 24 px), the new slope lies close to the flat side:
    // its label goes under the flat side, so the kW label drops 18 px (and, when leading, moves left) to keep clear.
    var lead = bank && Qc > Qm, small = bank && ask !== 'Qc' && (lead || Math.abs(Qm - Qc) * kP < 24);
    var kx = small && lead ? lerp(O, A, 0.4)[0] : (O[0] + A[0]) / 2;
    if (ask === 'P') askTag(lb, (O[0] + A[0]) / 2, O[1] + 18, tagW('? kW'), '? kW');
    else add(lb, 'text', { class: 'tn', x: r1(kx), y: r1(O[1] + (small ? 42 : 24)), 'text-anchor': 'middle' }, tx('P', Pw, 'kW'));
    var qText = tx('Q', Qm, 'kVAr'), qy = (A[1] + T[1]) / 2 + 6;
    if (ask === 'Q') askTag(lb, A[0] + 8, (A[1] + T[1]) / 2, tagW('? kVAr'), '? kVAr', 'start');
    else if (Math.abs(Qm * kP) > 1) {
      if (bank) qy = Math.max(A[1] - 6, (T[1] + Qc * kP + A[1]) / 2 + 6);   // under the bank's share, beside the upright
      add(lb, 'text', { class: 'tn', x: r1(A[0] + (bank ? 24 : 8)), y: r1(qy) }, qText);
    }
    var sn = outN(O, T, A), sm = lerp(O, T, bank ? 0.78 : 0.5), Sw = Math.hypot(Pw, Qm);
    if (ask === 'S' && !bank) labAsk(lb, flat ? [sm[0], sm[1] - 6] : sm, flat ? [0, -1] : sn, '? kVA', 10);
    else if (flat) add(lb, 'text', { class: 'tn', x: r1(sm[0]), y: r1(sm[1] - 12), 'text-anchor': 'middle' }, tx('S', Sw, 'kVA') + ', no kVAr');
    else lab(lb, sm, sn, tx('S', Sw, 'kVA'), 'tn', 8);
    if (ask !== 'angle' && Qm * kP > 8 && s.ptri !== 'phases') {
      if (bank) angLabel(lb, O, 24, Math.atan2(Qm, Pw) / RAD, 0, 'φ', 'tb', null, true);
      else angLabel(lb, O, 34, 0, Math.atan2(Qm, Pw) / RAD, 'φ');
    }
    // The bank: its kVAr down from the top, and the new slope.
    if (bank) {
      var T2 = [A[0], T[1] + Qc * kP], hideQc = ask === 'Qc';
      if (!hideQc) {
        arrow(g, 'bankA', 'bankH', [A[0] + 14, T[1]], [A[0] + 14, T2[1]], 11);
        add(lb, 'text', { class: 'ta', x: r1(A[0] + 24), y: r1(flat ? (T[1] + T2[1]) / 2 + 6 : Math.min((T[1] + T2[1]) / 2 + 6, qy - 22)) }, '−' + dp1(Qc / 1000) + ' kVAr');
        add(g, 'line', { class: 'sided', x1: r1(O[0]), y1: r1(O[1]), x2: r1(T2[0]), y2: r1(T2[1]) });
        var S2 = Math.hypot(Pw, Qm - Qc), m2 = lerp(O, T2, small && lead ? 0.9 : 0.72), n3 = outN(O, T2, T);
        if (small && !lead) { m2 = [m2[0], O[1]]; n3 = [0, 1]; }   // nearly flat: under the flat side, over the lowered kW
        if (ask === 'S') labAsk(lb, m2, n3, '? kVA', 8);
        else lab(lb, !small && Math.abs(n3[0]) < 0.38 ? [m2[0], Math.min(m2[1], O[1] - 26)] : m2, n3, tx('S', S2, 'kVA'), 'tn', 8);   // clear of the flat side
        if (T2[1] > O[1] + 2) add(lb, 'text', { class: 'tb', x: r1(A[0] + 22), y: r1(Math.max(T2[1] + 18, O[1] + 40)) }, 'leading');
      }
    }
    L.words.push('The power triangle for the whole load: ' + (ask === 'P' ? 'its kW the question' : inRO('P') ? 'the kW' : kw(Pw)) + ' along the flat side, ' + (ask === 'Q' ? 'its kVAr the question' : inRO('Q') ? 'the kVAr' : kw(Qm, 'kVAr')) + ' up the upright, the kVA the slope' + (bank ? '; the bank takes ' + (ask === 'Qc' ? 'a share that is the question' : dp1(Qc / 1000) + ' kVAr') + ' off the upright, so the slope is shorter.' : '.'));
    return box.y1;
  }

  // ---- the working lines, under the picture ----
  function drawWork(L, s, c, top) {
    var lines = [], w = works(s), pfx = c.conn === 'motor' ? c.pfs : c.pf, Vp = c.Vp, Vl = c.Vl;
    var push = function (tags) { var t = Array.prototype.slice.call(arguments, 1); if (!tags.some(inRO)) lines.push.apply(lines, t); };
    w.forEach(function (name) {
      if (name === 'half') {
        if (s.of === 'I') { var ip = cab(c.Ie[0]); push(['IP', 'IL'], 'half of IL = cos 30° × ' + amps(ip) + ' = ' + amps(ip * SQ3 / 2), 'IL = 2 × ' + amps(ip * SQ3 / 2) + ' = ' + amps(ip * SQ3)); }
        else push(['VP', 'VL'], 'half of VL = cos 30° × ' + volts(Vp) + ' = ' + volts(Vp * SQ3 / 2), 'VL = 2 × ' + volts(Vp * SQ3 / 2) + ' = ' + volts(Vp * SQ3));
      }
      if (name === 'VL') push(['VP', 'VL'], 'VL = √3 × VP = 1.732 × ' + volts(Vp) + ' = ' + volts(Vp * SQ3));
      if (name === 'IL') { var P = c.P; push(['P', 'VL', 'pf', 'IL'], 'IL = P ÷ (√3 × VL × cos φ)', 'IL = ' + thou(P) + ' ÷ (1.732 × ' + num(Vl) + ' × ' + pf2(pfx) + ') = ' + amps(cab(c.I[0]))); }
      if (name === 'S') push(['P', 'pf', 'S'], 'S = P ÷ cos φ = ' + num(c.P / 1000) + ' ÷ ' + pf2(pfx) + ' = ' + kw(c.S, 'kVA'));
      if (name === 'Q') { var tq = Math.tan(Math.acos(c.pf)); push(['P', 'Q'], 'kVAr = tan φ × kW = ' + num(tq) + ' × ' + num(c.P / 1000) + ' = ' + kw((c.conn === 'motor' ? c.Qm : c.Q), 'kVAr')); }
      if (name === 'Qc') {
        var t1 = Math.tan(Math.acos(c.pf)), t2 = Math.tan(Math.acos(cfg.target));
        push(['P'], 'Qc = P × (tan φ1 − tan φ2)', 'Qc = ' + num(c.P / 1000) + ' × (' + num(t1) + ' − ' + num(t2) + ') = ' + dp1(c.P / 1000 * (t1 - t2)) + ' kVAr');
      }
      if (name === 'P3') push(['VP', 'IP', 'P'], 'P = 3 × VP × IP × cos φ = 3 × ' + volts(c.conn === 'delta' ? Vl : Vp) + ' × ' + amps(cab(c.Ie[0])) + ' × ' + num(c.pf) + ' = ' + kw(c.P));
      if (name === 'PL') push(['VL', 'IL', 'P'], 'P = √3 × VL × IL × cos φ = 1.732 × ' + volts(Vl) + ' × ' + amps(cab(c.I[0])) + ' × ' + num(c.pf) + ' = ' + kw(c.P));
      if (name === 'W') {
        if (c.watt === 2) [[c.V13, c.I[0]], [c.V23, c.I[1]]].forEach(function (q, j) {
          var an = Math.abs(((cdeg(q[1]) - cdeg(q[0])) % 360 + 540) % 360 - 180);
          push(['VL', 'IL'], 'W' + (j + 1) + ' = ' + volts(Vl) + ' × ' + amps(cab(q[1])) + ' × cos ' + degs(Math.round(an * 10) / 10) + ' = ' + kw(c.W[j]));
        });
        else for (var j = 0; j < c.watt; j++) push(['VP'], 'W' + (j + 1) + ' = ' + volts(Vp) + ' × ' + amps(cab(c.I[j])) + ' × cos ' + degs(Math.round(c.phi * 10) / 10) + ' = ' + kw(c.W[j]));
      }
    });
    lines.forEach(function (t, j) { add(L.labels, 'text', { class: 'wk', x: 10, y: r1(top + 26 + 25 * j) }, t); });
    if (lines.length) L.words.push('Worked: ' + lines.join('; ') + '.');
    return top + 26 + 25 * (lines.length - 1) + 12;
  }

  // ---- the picture ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), ask = askOf();
    boxes = [];
    while (art.firstChild) art.removeChild(art.firstChild);
    var L = { back: add(art, 'g', {}), mid: add(art, 'g', {}), front: add(art, 'g', {}), labels: add(art, 'g', {}), words: [] };
    var bottom;
    if (view(s) === 'turn') bottom = drawTurn(L, s, p, ask);
    else {
      gripA.style.display = 'none';
      var c = circuit(p, s);
      bottom = drawPair(L, s, c, ask);
      var cw = '';
      if ((s.left || 'circuit') === 'circuit') {
        cw = { star: 'A star: three loads, each from its line to the star point' + (c.nst === 'closed' ? ', the neutral from there back to the supply.' : c.nst === 'open' ? ', the neutral switched open.' : ', no neutral.'),
          delta: 'A delta: three loads end to end in a triangle, a line to each corner, no neutral.', comb: 'A star of three loads in a row, joined at a bar, the star point' + (c.nst === 'none' ? '.' : ', the neutral from it.'),
          box: 'A load on the lines' + (c.nst === 'none' ? ', three wires.' : ', and a neutral.'), motor: 'A three-phase motor on the three lines' + (s.bank != null || has(want(s), 'bank') ? ', a capacitor bank beside it, ' + (c.bankOn ? 'switched in.' : 'switched out.') : '.') }[c.conn];
        var mt = metersOf(s);
        var rd = function (q, text) { return ask === q ? ' reads the question.' : inRO(q) ? '.' : ' reads ' + text + '.'; };
        if (has(mt, 'VL')) cw += ' A voltmeter between L1 and L2' + rd('VL', volts(c.Vl));
        if (has(mt, 'VP')) cw += ' A voltmeter across a load' + rd('VP', volts(c.conn === 'delta' ? c.Vl : loadV(c, 1)));
        if (has(mt, 'IL') || has(mt, 'I3')) cw += ' An ammeter in L1' + rd('IL', amps(cab(c.I[0])));
        if (has(mt, 'IN')) cw += ' An ammeter in the neutral' + rd('IN', amps(cab(c.IN)));
        if (c.watt) cw += ' ' + c.watt + ' wattmeter' + (c.watt > 1 ? 's' : '') + ' read ' + [0, 1, 2].slice(0, c.watt).map(function (j) { return /^W/.test(ask) ? 'a reading that is the question' : kw(c.W[j]); }).join(' and ') + '.';
      } else if (s.left === 'rule') cw = 'The ' + (s.rule || 'CAH') + ' triangle' + (s.cover ? ', ' + s.cover + ' covered.' : '.');
      svg.setAttribute('aria-label', (cw + ' ' + L.words.join(' ')).trim());
    }
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(bottom + 6));
  }

  // ---- what the card shows around the canvas ----
  var RD = { VL: ['oVL'], VP: ['oVP'], IL: ['oIL'], IP: ['oIP'], IN: ['oIN'], P: ['oP'], S: ['oS'], Q: ['oQ'], pf: ['opf'], Wt: ['oWt'], i: ['oi1', 'oi2', 'oi3', 'oiN'], p: ['op'] };
  function spinLabel(on) { if (spinBtn) spinBtn.setLabel(on ? 'Pause' : 'Spin'); }
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), w = want(s), turn = view(s) === 'turn';
    vis(spinBtn.el, turn && has(w, 'play'));
    vis(C.ang.el, turn && has(w, 'ang'));
    vis(C.VP.el, !turn && has(w, 'VP') && ask !== 'VP');
    var ld = !turn && has(w, 'load');
    vis(C.ph.el, ld);
    NAMES.forEach(function (n) { vis(C[n].el, ld && C.ph.get() === n); });
    vis(C.neutral.el, !turn && has(w, 'neutral'));
    vis(C.conn.el, !turn && has(w, 'conn'));
    vis(C.pf.el, !turn && has(w, 'pf') && ask !== 'pf');
    vis(C.bank.el, !turn && has(w, 'bank'));
    vis(C.swap.el, turn && has(w, 'swap'));
    vis(C.watt.el, !turn && has(w, 'watt'));
    var asked = Array.isArray(s.readouts) ? s.readouts : [];
    Object.keys(RD).forEach(function (q) {
      RD[q].forEach(function (id) { if (RO[id]) RO[id].el.style.display = has(asked, q) ? '' : 'none'; });
    });
  }

  // The pointer's angle round the star's centre (degrees, 0 to 360).
  function angFrom(x, y) { var d = Math.atan2(-(y - SY), x - SX) / RAD; return ((d % 360) + 360) % 360; }
  // The longest current an arrow is drawn for, worked out from what the lesson's steps use (their loads, R,
  // connections, and the power factor slider's range).
  function imaxOf() {
    if (cfg.Imaxset) return cfg.Imaxset;
    var steps = [], best = 0;
    try { steps = typeof STEPS !== 'undefined' && Array.isArray(STEPS) ? STEPS : []; } catch (e) { steps = []; }
    var hi = cfg.load.max, sets = [cfg.loads].concat(cfg.useLoad ? [[hi, hi, hi], [hi, 0, 0]] : []), Rs = cfg.R != null ? [cfg.R] : [], motor = false;
    steps.forEach(function (st) {
      var x = (st && st.state) || {};
      if (Array.isArray(x.loads)) sets.push(x.loads.map(Number));
      if (x.R != null) Rs.push(x.R);
      if (x.connect === 'motor') motor = true;
    });
    var base = { VP: cfg.VP, L1: 0, L2: 0, L3: 0, neutral: true, conn: 'star', pf: 1, bank: false, swap: false, watt: '0', ang: 0 };
    var take = function (c) { c.I.concat(c.Ie).concat([c.IN]).forEach(function (z) { best = Math.max(best, cab(z)); }); };
    [cfg.pf.min, cfg.pf.value, 1].forEach(function (pf) {
      sets.forEach(function (ld) { take(circuit(Object.assign({}, base, { pf: pf, L1: ld[0], L2: ld[1], L3: ld[2] }), { loads: ld })); });
      Rs.forEach(function (R) { ['star', 'delta'].forEach(function (conn) { take(circuit(Object.assign({}, base, { pf: pf, conn: conn }), { R: R })); }); });
      if (motor) take(circuit(Object.assign({}, base, { pf: pf }), { connect: 'motor' }));
    });
    return best > 0 ? best : 10;
  }

  // The longest current this step can show: its own loads, R and connection, at the power factors its slider can
  // reach (or the one it holds), and the load slider's top when that is in view. Worked once per step.
  var imaxMemo = {};
  function imaxStep(s) {
    if (cfg.Imaxset) return cfg.Imaxset;
    var key = card ? card.index() : 0;
    if (imaxMemo[key]) return imaxMemo[key];
    var w = want(s), hi = cfg.load.max, best = 0, p0 = Object.assign({}, last ? last.p : {});
    var pfs = has(w, 'pf') ? [cfg.pf.min, cfg.pf.max, +p0.pf] : [+p0.pf];
    var sets = [[+p0.L1, +p0.L2, +p0.L3]].concat(has(w, 'load') ? [[hi, hi, hi], [hi, 0, 0], [hi, hi, 0]] : []);
    var conns = has(w, 'conn') ? ['star', 'delta'] : [p0.conn];
    pfs.forEach(function (pf) { sets.forEach(function (ld) { conns.forEach(function (cn) {
      [true, false].forEach(function (nt) {
        var c = circuit(Object.assign({}, p0, { pf: pf, L1: ld[0], L2: ld[1], L3: ld[2], conn: cn, neutral: nt, bank: false }), s);
        c.I.concat(c.Ie).concat([c.IN]).forEach(function (z) { best = Math.max(best, cab(z)); });
      });
    }); }); });
    return (imaxMemo[key] = best > 1e-6 ? best : cfg.Imax);
  }

  function mount(cd, lesson) {
    card = cd;
    lesson = lesson || {};
    cfg = { VP: lesson.VP || 230, VL: lesson.VL != null ? +lesson.VL : null, f: lesson.f || 50, turn: lesson.turn || 4, P: lesson.P || 15, bank: lesson.bank != null ? +lesson.bank : null,
      Ipk: lesson.Ipk || 10, Rt: lesson.Rt || 10, R: lesson.R != null ? lesson.R : null, loads: (lesson.loads || [10, 10, 10]).map(Number), Imaxset: lesson.Imax || 0,
      target: lesson.target || 0.95, useLoad: !!lesson.load };
    cfg.VPs = deep({ min: 100, max: 260, step: 5, value: cfg.VP }, lesson.VPslider);
    cfg.load = deep({ min: 0, max: 100, step: 5 }, lesson.load);
    cfg.pf = deep({ min: 0.2, max: 1, step: 0.01, value: 1 }, lesson.pf);
    cfg.Vref = Math.max(cfg.VP, cfg.VPs.max);
    if (cfg.bank == null) {   // the bank that takes the motor from its opening power factor to the target, to 0.1 kVAr
      var tb = function (x) { return Math.tan(Math.acos(x)); };
      cfg.bank = cfg.pf.value < cfg.target ? Math.round(cfg.P * (tb(cfg.pf.value) - tb(cfg.target)) * 10) / 10 : 4.4;
    }
    cfg.Imax = imaxOf();

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 300', width: '100%', role: 'img', 'aria-label': 'Three-phase phasors and a load' });
    card.fig.appendChild(svg);
    art = add(svg, 'g', {});
    var ui = add(svg, 'g', {});
    gripA = add(ui, 'circle', { class: 'grip', cx: SX + R0, cy: SY, r: 15, role: 'slider', tabindex: '-1', 'aria-label': 'The angle the arrows have turned', 'aria-valuemin': '0', 'aria-valuemax': '360' });
    var into = card.controls;
    C.ang = K.control({ id: 'ang', label: 'Turned, ωt', min: 0, max: 360, step: 1, value: 0, fmt: function (v) { return degs(v); }, into: into });
    C.VP = K.control({ id: 'VP', label: 'Phase voltage VP', min: cfg.VPs.min, max: cfg.VPs.max, step: cfg.VPs.step, value: cfg.VPs.value, fmt: function (v) { return num(v) + ' V'; }, into: into });
    C.ph = K.choice({ id: 'ph', label: 'Change the load on', options: NAMES.slice(), value: 'L1', into: into });
    NAMES.forEach(function (n, k) {
      C[n] = K.control({ id: n, label: 'Load on ' + n + ', at ' + num(cfg.VP) + ' V', min: cfg.load.min, max: cfg.load.max, step: cfg.load.step, value: cfg.loads[k], fmt: function (v) { return v > 0 ? amps(v) : 'off'; }, into: into });
    });
    C.neutral = K.toggle({ id: 'neutral', label: 'Neutral connected', value: true, into: into });
    C.conn = K.choice({ id: 'conn', label: 'Connection', options: [{ value: 'star', label: 'Star' }, { value: 'delta', label: 'Delta' }], value: 'star', into: into });
    C.pf = K.control({ id: 'pf', label: 'Power factor, cos φ', min: cfg.pf.min, max: cfg.pf.max, step: cfg.pf.step, value: cfg.pf.value, fmt: pf2, into: into });
    C.bank = K.toggle({ id: 'bank', label: 'Capacitor bank on', value: false, into: into });
    C.swap = K.toggle({ id: 'swap', label: 'Swap L2 and L3', value: false, into: into });
    C.watt = K.choice({ id: 'watt', label: 'Wattmeters', options: [{ value: '1', label: 'One' }, { value: '2', label: 'Two' }, { value: '3', label: 'Three' }], value: '2', into: into });
    // The readouts the lesson's steps ask for (each is then that quantity's only home in the lesson).
    ro = {};
    try { (typeof STEPS !== 'undefined' && Array.isArray(STEPS) ? STEPS : []).forEach(function (st) { ((st && st.state && st.state.readouts) || []).forEach(function (q) { if (RD[q]) ro[q] = true; }); }); } catch (e) { ro = {}; }
    var wt = '';
    [['oVL', 'Line voltage VL', volts, 'VL'], ['oVP', 'Phase voltage VP', volts, 'VP'], ['oIL', 'Line current IL', amps, 'IL'], ['oIP', 'Phase current IP', amps, 'IP'], ['oIN', 'Neutral current IN', amps, 'IN'],
      ['oP', 'Power P', function (v) { return num(v) + ' kW'; }, 'P'], ['oS', 'Apparent power S', function (v) { return num(v) + ' kVA'; }, 'S'], ['oQ', 'Reactive power Q', function (v) { return num(v) + ' kVAr'; }, 'Q'],
      ['opf', 'Power factor', pf2, 'pf'], ['oWt', 'The meters added', function (v) { return num(v) + ' kW'; }, 'Wt'],
      ['oi1', 'L1 current now', amps, 'i'], ['oi2', 'L2 current now', amps, 'i'], ['oi3', 'L3 current now', amps, 'i'], ['oiN', 'Neutral now', amps, 'i'], ['op', 'Total power now', watts, 'p']].forEach(function (x) {
      if (!ro[x[3]]) return;
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: function (v) { return x[2](Math.abs(v) < 1e-9 ? 0 : v); }, into: card.readouts });
    });
    K.model(function (p) { var s = S(); return solve(eff(p, s), s); });
    K.update(function (p, o) {
      p = eff(p, S());
      var asking = !!askOf();
      if (seenAng === null || +p.ang !== seenAng) {   // the angle moved: Dan's slider or drag (it holds there), or a step's
        if (+p.ang === setAng.snap) ang = setAng.exact;
        else { if (seenAng !== null && spinning) { spinning = false; spinLabel(false); } ang = +p.ang; }
        seenAng = +p.ang;
      }
      if (asking) { spinning = false; tw = 1; }
      else if (wasAsking && S().spin) { spinning = true; anim.play(); }
      spinLabel(spinning);
      wasAsking = asking;
      last = { p: p, o: o };
      arrange();
      draw();
    });
    anim = K.anim({
      button: false,
      step: function (dt) {
        if (!last) return false;
        var asking = card.asking(), more = false;
        if (tw < 1) { tw = asking ? 1 : Math.min(1, tw + dt / TWEEN); more = tw < 1; }
        if (spinning && !asking && view(S()) === 'turn') {
          ang = (ang + 360 * dt / cfg.turn) % 360;
          C.ang.set(ang, true); seenAng = C.ang.get(); setAng = { snap: seenAng, exact: ang };
          var t = inst(ang, !!last.p.swap, onlyOf(S()));
          if (RO.oi1) { RO.oi1.set(t.i[0]); RO.oi2.set(t.i[1]); RO.oi3.set(t.i[2]); RO.oiN.set(t.iN); }
          if (RO.op) RO.op.set(t.pt);
          more = true;
        } else if (spinning) { spinning = false; spinLabel(false); }
        draw();
        return more ? undefined : false;
      },
    });
    spinBtn = K.button({ label: 'Spin', secondary: true, into: into, press: function () {
      if (!last || card.asking()) return;
      spinning = !spinning;
      if (spinning) anim.play();
      spinLabel(spinning);
    } });
    K.drag(gripA, { control: 'ang', toValue: function (x, y) {
      if (!last || card.asking() || !has(want(S()), 'drag')) return C.ang.get();
      return angFrom(x, y);
    } });
    gripA.addEventListener('keydown', function (ev) {
      var by = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[ev.key];
      if (by == null || !last || card.asking() || !has(want(S()), 'drag')) return;
      ev.preventDefault();
      C.ang.set(((Math.round(ang) + 15 * by) % 360 + 360) % 360);
    });

    // Known answers, worked by hand on a 230 V / 400 V supply (independent of the lesson's own settings).
    var CF = { VP: 230, VL: 400, f: 50, P: 15, bank: 4.4, Ipk: 10, Rt: 10, R: null };
    var CFw = Object.assign({}, CF, { VL: null });
    var P0 = { VP: 230, L1: 10, L2: 10, L3: 10, neutral: true, conn: 'star', pf: 1, bank: false, swap: false, watt: '0', ang: 0 };
    var at = function (over, st, cf) { return circuit(Object.assign({}, P0, over || {}), st || {}, cf || CF); };
    K.check('Two 230 V phase voltages 120° apart subtract to 2 × cos 30° × 230 = 398.4 V, 30° ahead of V1: the line voltage is √3 × VP', function () {
      var c = at({}, {}, CFw), d = csb(c.Vph[0], c.Vph[1]);
      return K.near(cab(d), 398.37, 0.01) && K.near(cab(d), 2 * Math.cos(30 * RAD) * 230, 1e-9) && K.near(cdeg(d) - cdeg(c.Vph[0]), 30, 1e-9) && K.near(c.Vl, SQ3 * 230, 1e-9) && volts(c.Vl) === '398.4 V' && volts(c.Vl / 2) === '199.2 V';
    });
    K.check('Three 40 Ω elements in delta on 400 V carry 10 A each and 17.3 A in each line (√3 × 10), 12 kW; in star they get 230 V and carry 5.75 A, line and phase, about 4 kW: a third', function () {
      var d = at({ conn: 'delta' }, { R: 40 }), y = at({}, { R: 40 });
      return K.near(cab(d.Ie[0]), 10, 1e-9) && K.near(cab(d.I[0]), 17.3205, 1e-3) && num(cab(d.I[1])) === '17.3' && K.near(d.P, 12000, 1e-6) &&
        K.near(cab(y.I[0]), 5.75, 1e-9) && K.near(cab(y.Ie[0]), cab(y.I[0]), 1e-12) && kw(y.P) === '3.97 kW' && K.near(d.P / y.P, 3, 0.03);
    });
    K.check('Balanced line currents add to zero at every instant: as L1 peaks at 10 A, L2 and L3 read −5 A each; as L1 crosses zero going up, −8.66 A and +8.66 A; three 10 Ω heaters always total 1500 W, while one alone falls to 0 W twice a cycle', function () {
      var zero = K.linspace(0, 360, 73).every(function (a) { var t = inst(a, false, -1, CF); return Math.abs(t.iN) < 1e-9 && K.near(t.pt, 1500, 1e-6); });
      var pk = inst(90, false, -1, CF), z = inst(0, false, -1, CF), one = inst(0, false, 0, CF), one2 = inst(180, false, 0, CF);
      return zero && K.near(pk.i[0], 10, 1e-9) && K.near(pk.i[1], -5, 1e-9) && K.near(pk.i[2], -5, 1e-9) && K.near(z.i[1], -8.660, 1e-3) && K.near(z.i[2], 8.660, 1e-3) &&
        K.near(pk.p[0], 1000, 1e-9) && K.near(pk.p[1], 250, 1e-9) && K.near(z.p[1], 750, 1e-9) && one.pt < 1e-9 && one2.pt < 1e-9 && K.near(inst(90, false, 0, CF).iN, 10, 1e-9);
    });
    K.check('The neutral carries the phasor sum: heaters drawing 40, 60 and 80 A put 34.6 A in it (not 80 − 40 = 40 A); 30, 30 and 50 A give 20 A; 32, 24 and 20 A give 10.6 A; equal loads give 0', function () {
      var n = function (a, b, c3) { return cab(at({ L1: a, L2: b, L3: c3 }).IN); };
      return K.near(n(40, 60, 80), Math.sqrt(1200), 1e-9) && num(n(40, 60, 80)) === '34.6' && K.near(n(30, 30, 50), 20, 1e-9) && num(n(32, 24, 20)) === '10.6' && n(25, 25, 25) < 1e-9;
    });
    K.check('An open neutral: L1 heaters drawing 10 A at 230 V and L2 heaters drawing 50 A, L3 off, are in series across 400 V and share it 5 : 1, so 333 V and 66.7 V; with equal loads each still gets 230 V; a light load beside a heavy one rises past 253 V', function () {
      var c = at({ L1: 10, L2: 50, L3: 0, neutral: false }), e2 = at({ L1: 20, L2: 20, L3: 20, neutral: false }), m = at({ L1: 5, L2: 40, L3: 40, neutral: false });
      return K.near(loadV(c, 0), 1000 / 3, 1e-6) && K.near(loadV(c, 1), 200 / 3, 1e-6) && volts3(loadV(c, 0)) === '333 V' && volts3(loadV(c, 1)) === '66.7 V' &&
        loadV(e2, 0) === 230 && loadV(e2, 2) === 230 && loadV(m, 0) > OVER * 230 && loadV(m, 1) < 230 && cab(csum(c.I)) < 1e-9;
    });
    K.check('A 15 kW motor on 400 V at a power factor of 0.85 draws 25.5 A (15 000 ÷ 589), 17.6 kVA and 9.3 kVAr; a 4.4 kVAr bank lifts the power factor to 0.95: 15.8 kVA and 22.8 A, the 15 kW unchanged', function () {
      var m = at({ pf: 0.85 }, { connect: 'motor' }), b = at({ pf: 0.85, bank: true }, { connect: 'motor' });
      return num(cab(m.I[0])) === '25.5' && kw(m.S, 'kVA') === '17.6 kVA' && kw(m.Q, 'kVAr') === '9.3 kVAr' && K.near(SQ3 * 400 * 0.85, 588.9, 0.1) &&
        pf2(b.pfs) === '0.95' && kw(b.S, 'kVA') === '15.8 kVA' && num(cab(b.I[0])) === '22.8' && K.near(b.P, 15000, 1e-9) && dp1(15 * (Math.tan(Math.acos(0.85)) - Math.tan(Math.acos(0.95)))) === '4.4';
    });
    K.check('Two wattmeters on a balanced 400 V, 20 A load: at unity each reads 400 × 20 × cos 30° = 6.93 kW; at 0.8, 7.94 and 3.14 kW; at 0.5 one reads 0; below 0.5 it reads negative; added, always √3 × 400 × 20 × cos φ', function () {
      var w = function (pf) { return at({ L1: 20, L2: 20, L3: 20, pf: pf }, { connect: 'box', watt: 2 }); };
      var u = w(1), e8 = w(0.8), h = w(0.5), lo = w(0.4);
      var sums = [1, 0.9, 0.8, 0.6, 0.5, 0.4, 0.3].every(function (pf) { var c = w(pf); return K.near(c.Wt, SQ3 * 400 * 20 * pf, 1e-6); });
      return kw(u.W[0]) === '6.93 kW' && kw(u.W[1]) === '6.93 kW' && kw(e8.W[0]) === '7.94 kW' && kw(e8.W[1]) === '3.14 kW' && Math.abs(h.W[1]) < 1e-6 && lo.W[1] < 0 && lo.W[0] > 0 && sums;
    });
    K.check('Three wattmeters on a 230 V four-wire board of heaters drawing 40, 60 and 80 A read 9.2, 13.8 and 18.4 kW: 41.4 kW in all; one meter on L1 times three gives only 27.6 kW', function () {
      var c = at({ L1: 40, L2: 60, L3: 80 }, { connect: 'comb', watt: 3 });
      return K.near(c.W[0], 9200, 1e-6) && K.near(c.W[1], 13800, 1e-6) && K.near(c.W[2], 18400, 1e-6) && K.near(c.Wt, 41400, 1e-6) && K.near(3 * c.W[0], 27600, 1e-6) && K.near(c.Wt, c.P, 1e-6);
    });
    K.check('Swapping L2 and L3 reverses the order the peaks come in: L1, L2, L3 becomes L1, L3, L2. The rule triangles read out: cover A in CAH and A = C × H; cover O in TOA and O = T × A; cover I in VIR and I = V ÷ R, one over: divide', function () {
      var peaks = function (sw) { var off = inst(0, sw, -1, CF).off; return [0, 1, 2].sort(function (i, j) { return ((90 - off[i]) % 360 + 360) % 360 - ((90 - off[j]) % 360 + 360) % 360; }).map(function (k) { return NAMES[k]; }).join(' '); };
      var g = K.svg('g'), rule = function (L3, cv) { while (g.firstChild) g.removeChild(g.firstChild); drawTriangle(g, L3, cv, 0, 40); return g.querySelector('.trule').textContent; };
      return peaks(false) === 'L1 L2 L3' && peaks(true) === 'L1 L3 L2' && rule(['A', 'C', 'H'], 'A') === 'A = C × H' && rule(['O', 'T', 'A'], 'O') === 'O = T × A' && rule(['A', 'C', 'H'], 'H') === 'H = A ÷ C' &&
        rule(['V', 'I', 'R'], 'I') === 'I = V ÷ R' && g.querySelector('.tm').textContent === 'one over: divide';
    });
  }

  function needsTween(st) { return (st.view !== 'turn' && ((st.phasor === 'sub' && (st.build | 0) >= 1 && (st.build | 0) <= 2) || (st.phasor === 'sum' && st.chain))) || (st.view === 'turn' && st.tail); }
  function show(state) {
    state = state || {};
    if (!C.ang) return;
    if (state.VP != null) C.VP.set(state.VP, true);
    if (state.loads != null) NAMES.forEach(function (n, k) { C[n].set(+state.loads[k], true); });
    if (state.pf != null) C.pf.set(state.pf, true);
    C.neutral.set(state.neutral !== 'open', true);
    C.conn.set(state.connect === 'delta' ? 'delta' : 'star', true);
    C.bank.set(!!state.bank, true);
    C.swap.set(!!state.swap, true);
    if (state.watt) C.watt.set(String(state.watt), true);
    if (state.ph) C.ph.set(state.ph, true);
    var a = state.deg != null ? +state.deg : 0;
    C.ang.set(a, true);
    ang = a; seenAng = C.ang.get(); setAng = { snap: seenAng, exact: a };
    held = { VP: C.VP.get(), L1: C.L1.get(), L2: C.L2.get(), L3: C.L3.get(), pf: C.pf.get(), conn: C.conn.get(), neutral: C.neutral.get(), bank: C.bank.get(), swap: C.swap.get(), watt: C.watt.get() };
    wasAsking = !!(card && card.asking());
    tw = needsTween(state) && !wasAsking ? 0 : 1;
    spinning = !!state.spin && !wasAsking;
    anim.pause();
    if (spinning || tw < 1) anim.play();
    spinLabel(spinning);
  }

  return { mount: mount, show: show };
})();
