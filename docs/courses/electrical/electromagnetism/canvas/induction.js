/* ===== The induction bench: Module 3's canvas for lessons i4 and i5 (Electromagnetism and passive components) =====
   Three benches. The magnet: a bar magnet Dan drags into and out of a coil, or pushes at a set speed, with the
   coil's leads on a centre-zero meter and the meter's EMF traced against time (the run before stays as a
   dashed line to compare). The flux in the coil rises as the magnet goes in; the EMF is the turns times how
   fast that flux changes, so faster gives more, reversing reverses it, more turns give more. The coil's own
   pole at the end facing the magnet opposes the motion (Lenz). The rod: a conductor slid along two rails
   through a field (e = Blv), a voltmeter across the rails and Fleming's right-hand rule. The switch: a coil in
   a DC circuit with a switch: closed, its current rises slowly while its back-EMF opposes the supply; opened,
   it kicks back far beyond the supply, unless a diode across it gives the current a way round; the energy
   it holds is ½LI².

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when it is
   made, so the ranges are set once per lesson here. Each is {min, max, step, value}:
     N      the coil's turns (default 50 to 300 in steps of 50, opening on 100)
     v      the rod's speed in m/s (default 0.5 to 5 m/s in 0.5 m/s steps, opening on 2 m/s)
     B      the field across the rails in T (default 0.1 to 1 T in 0.05 T steps, opening on 0.5 T)
     l      the rod's length between the rails in m (default 0.1 to 0.5 m in 0.05 m steps, opening on 0.2 m)
     L      the coil's inductance in H (default 0.2 to 2 H in 0.1 H steps, opening on 1.2 H)
     R      the coil's resistance in Ω (default 12 to 120 Ω in 6 Ω steps, opening on 24 Ω)
   and plain numbers:
     phimax the flux in the coil with the magnet fully in, in Wb, an example value (default 0.001, 1 mWb)
     speeds [slow, fast] the push speeds in m/s (default [0.1, 0.4]); the magnet travels 0.2 m from out to in
     E      the switch bench's supply in V (default 12)
     tmax   the switch bench's time axis in s (default 0.3: 300 ms)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'magnet' (default) | 'rod' | 'switch'
     N, v, B, l, L, R   set on entering the step (left out: kept as they were)
     controls   what Dan may use (two sliders at most). Defaults: magnet ['push', 'speed'] (the Push in and Pull out
                buttons and the slow/fast choice; 'x' adds the position slider, 'N' the turns, 'pole' the choice of
                which pole faces the coil); rod ['v', 'B'] (and 'l'; 'move', the toggle that stops and starts the rod);
                switch ['sw', 'diode'] (the switch and diode toggles; 'L' and 'R' the sliders).
                A slider the open question asks about is hidden until it is answered.
   The magnet bench:
     x          where the magnet sits on entering the step, in m pushed in (0 = out, 0.2 = fully in)
     speed      'slow' | 'fast' (default 'fast')
     pole       'N' (default) | 'S': the magnet's pole that faces the coil
     play       'in' | 'out' | 'inout': a push run once on entering the step (not while a question is open); a push
                starts from out (a pull from in), so 'in' with x: 0.2 plays the whole push. Push in with the magnet
                already in, or Pull out with it already out, does the same.
     moving     'in' | 'out': a snapshot of the magnet moving at the set speed at x: an arrow on it, and the meter
                and the coil's pole as they are at that instant (what a question can ask about)
     lenz       true: the coil's own pole at the end facing the magnet, while a current flows (default true)
     trace      false: no EMF trace (default true)
   The rod bench:
     lenz       true: the push back on the rod (its current in the field pushes against its motion)
     fleming    true: Fleming's right-hand rule beside it: first finger field, second finger current, thumb motion
     still      true: the rod at rest (no EMF) on entering the step (default: it moves). While a question is open
                a moving rod pauses but keeps its reading and its current.
   The switch bench:
     sw         'closed' | 'open': the switch on entering the step. Closed, the current rises from zero; open, a
                current that had reached its steady value is cut off. The trace runs on entering the step (shown at
                its end at once while a question is open)
     diode      true: a diode across the coil (default false)
   Every bench:
     rule       a rule in one line: 'faraday' (e = N × ΔΦ ÷ Δt), 'blv' (e = B × l × v), 'energy' (E = ½ × L × I²),
                'tau' (τ = L ÷ R). The switch bench's dashed τ mark shows only with rule 'tau', readout 'tau' or
                ask 'tau'.
     readouts   the card's readouts on this step, any of: magnet 'phi' (the flux in the coil now), 'avg' (the
                average EMF of a full push at the set speed, N × ΔΦ ÷ Δt), 'dt' (how long a full push takes);
                switch 'I0' (the steady current E ÷ R), 'tau' (τ = L ÷ R), 'energy' (½LI² at the steady current).
                Default none.
                The EMF's home is the meter (magnet) or the voltmeter (rod); the current and back-EMF's the trace (switch).
     ask        what the open question asks, shown as "?": magnet 'meter' (the needle and the trace hide) | 'lenz'
                (the coil's pole; the needle hides too) | 'phi' | 'avg' | 'dt'; rod 'e' (the voltmeter's display) | 'cdir' (the current's
                arrows, and the current in Fleming's rule) | 'push' (the push back arrow, with lenz: the ? sits where it
                goes) | 'v' | 'B' | 'l' (that slider hides); switch 'I0' (the current's curve) | 'tau' (the τ mark) | 'energy' | 'kick' (what happens at the switching: both curves,
                the current's arrows, the back-EMF arrow and the spark).
   Fitting a laptop (about 650 px for the whole card): two sliders and one row of readouts fit, or the push buttons, the
   speed choice and readouts; two sliders with both of the switch bench's toggles leave no room for readouts.
   The flux in the coil follows a smooth sketch, rising from 0 to its full value as the magnet goes in; the time
   on the switch bench's trace is real time (ms), played slowly.
*/
const CANVAS = (function () {
  // ---- constants ----
  var TRAVEL = 0.2;   // m: the magnet's travel from out to fully in
  var VD = 0.7;       // V: a silicon diode's drop when it conducts
  var PLAY = 3.2;     // seconds a switch trace takes to draw (drawing pace only)

  var cfg, card, svg, art, ui, magUI, anim, last = null;
  var C = {}, RO = {}, btnBox, btnIn, btnOut;
  // The magnet bench's motion: where the magnet is, the runs queued, the trace and the run before it.
  var M = { s: 0, runs: [], rest: 9, rec: null, ghost: null, e: 0, t: 0, lastTarget: null };
  // The rod's place along the rails (0 to 1), and whether it moves.
  var ROD = { u: 0.15, moving: true };
  // The switch bench: the latest switching, and how far its trace has drawn.
  var SW = { kind: 'none', i0: 0, t: 0, lastSw: null };

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view || 'magnet'; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function decs(step) { var s = String(step); return s.indexOf('.') < 0 ? 0 : s.length - s.indexOf('.') - 1; }
  function niceUp(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * e; }
  var PRE = [[1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ']];
  function si(v, unit) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-12) return '0 ' + unit;
    var a = +Math.abs(v).toPrecision(3), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0] * 0.9995) { k = PRE[i]; break; }
    return (v < 0 ? '−' : '') + (a / k[0]).toPrecision(3) + ' ' + k[1] + unit;
  }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }

  // ---- the model ----
  // The flux in the coil, per turn, with the magnet s metres in: a smooth rise from 0 (out) to phimax (in).
  function fluxAt(s) { var q = Math.sin(Math.PI / 2 * K.clamp(s / TRAVEL, 0, 1)); return cfg.phimax * q * q; }
  function rateAt(s) { return s <= 0 || s >= TRAVEL ? 0 : cfg.phimax * Math.PI / (2 * TRAVEL) * Math.sin(Math.PI * s / TRAVEL); }   // flux per metre pushed
  function speedOf(p) { return p.speed === 'slow' ? cfg.speeds[0] : cfg.speeds[1]; }
  function solve(p) {
    var v = speedOf(p), sg = p.pole === 'S' ? -1 : 1, E = cfg.E;
    var I0 = E / +p.R, tau = +p.L / +p.R;
    return {
      phi: sg * fluxAt(+p.x), dt: TRAVEL / v, avg: +p.N * cfg.phimax / (TRAVEL / v),
      e: +p.B * +p.l * +p.v,
      I0: I0, tau: tau, energy: 0.5 * +p.L * I0 * I0, stop: tau * Math.log(1 + I0 * +p.R / VD),
    };
  }
  // The meter's EMF for the magnet moving at velocity vel (m/s, + inwards) with s metres in.
  function emfAt(p, s, vel) { return (p.pole === 'S' ? -1 : 1) * +p.N * rateAt(s) * vel; }

  // ---- drawing helpers ----
  function head(g, x, y, ang, size, cls) {
    var c = Math.cos(ang), sn = Math.sin(ang), L = size * 1.5, Wd = size * 0.85;
    add(g, 'path', { class: cls || 'ah', d: 'M' + r1(x + L * 0.5 * c) + ' ' + r1(y + L * 0.5 * sn) + 'L' + r1(x - L * 0.5 * c - Wd * sn) + ' ' + r1(y - L * 0.5 * sn + Wd * c) + 'L' + r1(x - L * 0.5 * c + Wd * sn) + ' ' + r1(y - L * 0.5 * sn - Wd * c) + 'Z' });
  }
  function arrow(g, x1, y1, x2, y2, cls, size) {
    var ang = Math.atan2(y2 - y1, x2 - x1), L = size * 1.5;
    add(g, 'line', { class: cls, x1: r1(x1), y1: r1(y1), x2: r1(x2 - Math.cos(ang) * L * 0.6), y2: r1(y2 - Math.sin(ang) * L * 0.6) });
    head(g, x2 - Math.cos(ang) * L * 0.5, y2 - Math.sin(ang) * L * 0.5, ang, size, cls + 'h');
  }
  var PILL = { trule: 19 };
  function pill(g, x, y, text, cls, anchor) {
    var size = PILL[cls] || 16, w = String(text).length * size * 0.56 + 10, h = size + 10;
    var x0 = anchor === 'start' ? x - 5 : anchor === 'end' ? x - w + 5 : x - w / 2;
    add(g, 'rect', { class: 'pill', x: r1(x0), y: r1(y - h / 2 - size * 0.32), width: r1(w), height: h, rx: 6 });
    return add(g, 'text', { class: cls || 't', x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' }, text);
  }
  function askTag(g, x, y, w, text, h) {
    h = h || 36;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function display(g, x, y, w, text) {
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: y - 18, width: w, height: 36, rx: 6 });
    add(g, 'text', { class: 'rd', x: r1(x), y: y + 6, 'text-anchor': 'middle' }, text);
  }
  var RULES = { faraday: 'e = N × ΔΦ ÷ Δt', blv: 'e = B × l × v', energy: 'E = ½ × L × I²', tau: 'τ = L ÷ R' };
  function polyline(pts) { return pts.map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }

  // ---- what a step shows ----
  var DEF = { magnet: ['push', 'speed'], rod: ['v', 'B'], switch: ['sw', 'diode'] };
  function wants(s) { return s.controls || DEF[viewOf(s)] || []; }
  function shownCtl(id) { return wants(S()).indexOf(id) >= 0 && askOf() !== id; }
  function shownRO(id) { return (S().readouts || []).indexOf(id) >= 0; }

  // ================= the magnet and the coil =================
  var MB = { ax: 96, cx: 372, coilL: 124, ry: 44, magL: 128, magH: 34, px: 1000 };   // 1000 drawing units a metre of travel
  function magnetX(s) { return MB.cx - (TRAVEL - s) * MB.px; }   // the magnet's middle
  function meterRange() { return niceUp(cfg.N.max * cfg.phimax * Math.PI / (2 * TRAVEL) * cfg.speeds[1]); }
  function drawMagnetBench(g, s, p, o, ask) {
    var front = p.pole === 'S' ? 'S' : 'N', back = front === 'N' ? 'S' : 'N';
    var Rg = meterRange(), snap = s.moving && !runningMagnet() ? (s.moving === 'out' ? -1 : 1) * speedOf(p) : 0;
    var e = snap ? emfAt(p, M.s, snap) : M.e, vel = snap || M.vel || 0;
    var nd = K.clamp(Math.round(+p.N / 25), 4, 12), x0 = MB.cx - MB.coilL / 2, x1 = MB.cx + MB.coilL / 2;
    var xs = []; for (var i = 0; i < nd; i++) xs.push(x0 + i * MB.coilL / (nd - 1));
    var back_ = add(g, 'g', {}), mid = add(g, 'g', {}), frontG = add(g, 'g', {}), wires = add(g, 'g', {}), lab = add(g, 'g', {});
    // The coil: each turn an upright ellipse, its back half behind the magnet and its front half before it.
    xs.forEach(function (x) {
      add(back_, 'path', { class: 'turnb', d: 'M' + r1(x) + ' ' + (MB.ax - MB.ry) + 'A9 ' + MB.ry + ' 0 0 0 ' + r1(x) + ' ' + (MB.ax + MB.ry) });
      add(frontG, 'path', { class: 'turn', d: 'M' + r1(x) + ' ' + (MB.ax - MB.ry) + 'A9 ' + MB.ry + ' 0 0 1 ' + r1(x) + ' ' + (MB.ax + MB.ry) });
    });
    for (var k = 0; k < nd - 1; k++) add(frontG, 'line', { class: 'turn', x1: r1(xs[k]), y1: MB.ax + MB.ry, x2: r1(xs[k + 1]), y2: MB.ax - MB.ry });
    // The magnet.
    var mx = magnetX(M.s), ml = mx - MB.magL / 2, my = MB.ax - MB.magH / 2;
    add(mid, 'rect', { class: 'mag', x: r1(ml), y: my, width: MB.magL / 2, height: MB.magH });
    add(mid, 'rect', { class: 'mag2', x: r1(mx), y: my, width: MB.magL / 2, height: MB.magH });
    add(mid, 'rect', { class: 'magline', x: r1(ml), y: my, width: MB.magL, height: MB.magH });
    // Its letters stay readable over the coil's front turns: each on a patch of its own half's colour.
    add(lab, 'rect', { class: 'mag', x: r1(ml + 11), y: MB.ax - 13, width: 22, height: 26, rx: 4 });
    add(lab, 'text', { class: 'pole', x: r1(ml + 22), y: MB.ax + 7, 'text-anchor': 'middle' }, back);
    add(lab, 'rect', { class: 'mag2', x: r1(mx + MB.magL / 2 - 33), y: MB.ax - 13, width: 22, height: 26, rx: 4 });
    add(lab, 'text', { class: 'pole', x: r1(mx + MB.magL / 2 - 22), y: MB.ax + 7, 'text-anchor': 'middle' }, front);
    while (magUI.firstChild) magUI.removeChild(magUI.firstChild);
    add(magUI, 'rect', { class: 'grab', x: r1(ml), y: my - 6, width: MB.magL, height: MB.magH + 12 });
    if (Math.abs(vel) > 1e-6) {   // which way it moves
      var ay = my - 16, ax0 = vel > 0 ? mx - 34 : mx + 34;
      arrow(lab, ax0, ay, ax0 + (vel > 0 ? 68 : -68), ay, 'marr', 8);
    }
    // Leads from the coil's ends down to the meter.
    var mcx = 440, mcy = 290, R0 = 58;
    add(wires, 'path', { class: 'wire', d: 'M' + r1(x0) + ' ' + (MB.ax + MB.ry) + 'V' + (mcy + 12) + 'H' + (mcx - 30) + 'V' + mcy });
    add(wires, 'path', { class: 'wire', d: 'M' + r1(x1) + ' ' + (MB.ax + MB.ry) + 'H' + 550 + 'V' + (mcy + 12) + 'H' + (mcx + 30) + 'V' + mcy });
    // The centre-zero meter: a dial from −Rg to +Rg.
    add(wires, 'path', { class: 'dial', d: 'M' + r1(mcx - R0) + ' ' + mcy + 'A' + R0 + ' ' + R0 + ' 0 0 1 ' + r1(mcx + R0) + ' ' + mcy + 'Z' });
    [-1, -0.5, 0, 0.5, 1].forEach(function (f) {
      var a = f * Math.PI / 3, c = Math.sin(a), d = -Math.cos(a);
      add(wires, 'line', { class: 'tick', x1: r1(mcx + (R0 - 10) * c), y1: r1(mcy + (R0 - 10) * d), x2: r1(mcx + (R0 - 2) * c), y2: r1(mcy + (R0 - 2) * d) });
    });
    add(lab, 'text', { class: 'tm', x: mcx - R0 - 6, y: mcy - 8, 'text-anchor': 'end' }, '−' + num(Rg));
    add(lab, 'text', { class: 'tm', x: mcx + R0 + 6, y: mcy - 8, 'text-anchor': 'start' }, '+' + num(Rg) + ' V');
    add(lab, 'text', { class: 'tm', x: mcx, y: mcy - R0 - 6, 'text-anchor': 'middle' }, '0');
    if (ask === 'meter') askTag(lab, mcx, mcy - 26, 48, '?', 34);
    else if (ask !== 'lenz') {   // asking the coil's pole, the needle hides too: its swing would give the pole away
      var na = K.clamp(e / Rg, -1.05, 1.05) * Math.PI / 3;
      add(lab, 'line', { class: 'needle', x1: mcx, y1: mcy, x2: r1(mcx + (R0 - 8) * Math.sin(na)), y2: r1(mcy - (R0 - 8) * Math.cos(na)) });
    }
    add(lab, 'circle', { class: 'node', cx: mcx, cy: mcy, r: 4 });
    add(lab, 'text', { class: 'ta', x: mcx, y: mcy + 34, 'text-anchor': 'middle' }, 'centre-zero meter');
    // Lenz: the coil's own pole at the end facing the magnet, while a current flows.
    var on = Math.abs(e) > Rg * 0.015;
    if (s.lenz !== false && ask !== 'meter' && (on || ask === 'lenz')) {
      if (ask === 'lenz') askTag(lab, x0 - 2, 22, 48, '?', 34);
      else {
        var cp = vel > 0 ? front : back;   // approaching: a like pole (pushes back); leaving: an unlike pole (pulls back)
        add(lab, 'circle', { class: 'lenzc', cx: r1(x0 - 2), cy: 24, r: 15 });
        add(lab, 'text', { class: 'lenzt', x: r1(x0 - 2), y: 30, 'text-anchor': 'middle' }, cp);
        add(lab, 'text', { class: 'ta', x: r1(x0 + 20), y: 30 }, vel > 0 ? 'the coil pushes back' : 'the coil pulls back');
      }
    }
    if (!shownCtl('N')) pill(lab, MB.cx, 158, K.fmt(+p.N, { decimals: 0 }) + ' turns', 'tm');
    // The trace: the EMF against time, this run and the one before.
    if (s.trace !== false) drawTrace(g, Rg, ask === 'meter');
    var words = 'A bar magnet, its ' + front + ' pole facing a coil' + (Math.abs(vel) > 1e-6 ? ', moving ' + (vel > 0 ? 'in' : 'out') : ', at rest') + '. The coil\'s leads go to a centre-zero meter, ' +
      (ask === 'meter' ? 'its needle the question.' : ask === 'lenz' ? 'its needle hidden.' : on ? 'its needle swung ' + (e > 0 ? 'right' : 'left') + '.' : 'its needle at zero.');
    if (s.lenz !== false && on && ask !== 'lenz' && ask !== 'meter') words += ' The coil\'s end facing the magnet has become a ' + (vel > 0 ? front : back) + ' pole, opposing the motion.';
    return words;
  }
  var TR = { x0: 40, y0: 196, x1: 300, y1: 320 };
  function drawTrace(g, Rg, hide) {
    var t = add(g, 'g', {}), lab = add(g, 'g', {}), mid = (TR.y0 + TR.y1) / 2, tmax = cfg.ttrace;
    add(t, 'rect', { class: 'gbox', x: TR.x0, y: TR.y0, width: TR.x1 - TR.x0, height: TR.y1 - TR.y0 });
    add(t, 'line', { class: 'axis', x1: TR.x0, y1: mid, x2: TR.x1, y2: mid });
    add(lab, 'text', { class: 'ta', x: TR.x0, y: TR.y0 - 10 }, 'EMF');
    add(lab, 'text', { class: 'tm', x: TR.x0 - 6, y: TR.y0 + 12, 'text-anchor': 'end' }, '+');
    add(lab, 'text', { class: 'tm', x: TR.x0 - 6, y: TR.y1 - 2, 'text-anchor': 'end' }, '−');
    add(lab, 'text', { class: 'tm', x: TR.x1, y: TR.y1 + 20, 'text-anchor': 'end' }, num(tmax) + ' s');
    add(lab, 'text', { class: 'tm', x: TR.x0 + 18, y: TR.y1 + 20 }, 'time');
    add(lab, 'text', { class: 'tm', x: TR.x0, y: TR.y1 + 20 }, '0');
    if (hide) { askTag(lab, (TR.x0 + TR.x1) / 2, mid, 48, '?', 34); return; }
    var map = function (rec) {
      if (!rec || rec.pts.length < 2) return null;
      var tEnd = rec.pts[rec.pts.length - 1][0], sh = Math.max(0, tEnd - tmax);
      return rec.pts.filter(function (q) { return q[0] >= sh; }).map(function (q) { return [TR.x0 + (q[0] - sh) / tmax * (TR.x1 - TR.x0), mid - K.clamp(q[1] / Rg, -1, 1) * (mid - TR.y0 - 4)]; });
    };
    var gp = map(M.ghost), cp = map(M.rec);
    if (gp) add(t, 'path', { class: 'ghost', d: polyline(gp) });
    if (cp) add(t, 'path', { class: 'trace', d: polyline(cp) });
    if (gp) add(lab, 'text', { class: 'tm', x: (TR.x0 + TR.x1) / 2 + 8, y: TR.y1 + 20, 'text-anchor': 'middle' }, 'dashed: last run');
  }
  function runningMagnet() { return M.runs.length > 0 || (M.lastTarget != null && Math.abs(M.lastTarget - M.s) > 1e-6); }

  // ================= the rod on the rails =================
  function drawRod(g, s, p, o, ask) {
    var fl = !!s.fleming, xr0 = 120, xr1 = fl ? 316 : 500, top = 100, lpx = 70 + 120 * K.clamp(+p.l / cfg.l.max, 0, 1), bot = top + lpx;
    // Paused only while a question is open, the rod keeps its reading and its current, as they are while it slides.
    var B = +p.B, moving = ROD.moving && ask === '', e = ROD.moving ? o.e : 0;
    var reg = add(g, 'g', {}), wires = add(g, 'g', {}), parts = add(g, 'g', {}), lab = add(g, 'g', {});
    add(reg, 'rect', { class: 'region', x: xr0, y: top - 12, width: xr1 - xr0, height: lpx + 24, rx: 6 });
    var gap = B > 0 ? 18 * Math.sqrt(cfg.B.max / B) : Infinity;
    if (isFinite(gap)) for (var x = xr0 + gap / 2; x < xr1 - 4; x += gap) for (var y = top + gap / 2; y < bot - 4; y += gap) {
      if (Math.abs(y - top) < 8 || Math.abs(y - bot) < 8) continue;
      add(reg, 'path', { class: 'fx', d: 'M' + r1(x - 4) + ' ' + r1(y - 4) + 'L' + r1(x + 4) + ' ' + r1(y + 4) + 'M' + r1(x - 4) + ' ' + r1(y + 4) + 'L' + r1(x + 4) + ' ' + r1(y - 4) });
    }
    // Rails, joined on the left through a voltmeter.
    add(wires, 'path', { class: 'wire', d: 'M' + (xr1 + 10) + ' ' + top + 'H56V' + r1((top + bot) / 2 - 17) + 'M56 ' + r1((top + bot) / 2 + 17) + 'V' + r1(bot) + 'H' + (xr1 + 10) });
    add(parts, 'circle', { class: 'meter', cx: 56, cy: r1((top + bot) / 2), r: 17 });
    add(parts, 'text', { class: 'let', x: 56, y: r1((top + bot) / 2 + 7), 'text-anchor': 'middle' }, 'V');
    if (ask === 'e') askTag(lab, 64, 34, 96, '?', 36);
    else display(lab, 64, 34, 104, si(e, 'V'));
    // The rod, and its motion.
    var rx = xr0 + 24 + ROD.u * (xr1 - xr0 - 48);
    add(parts, 'line', { class: 'rod', x1: r1(rx), y1: top - 4, x2: r1(rx), y2: r1(bot + 4) });
    if (moving || ask) { arrow(lab, rx - 24, top - 26, rx + 30, top - 26, 'marr', 7); pill(lab, r1(rx + 38), top - 20, 'v', 'tf', 'start'); }
    // The current it drives: up the rod (field into the page, motion to the right), round through the meter.
    if (e > 0 && ask !== 'cdir') {
      head(parts, rx, r1((top + bot) / 2), -Math.PI / 2, 8, 'carrh');
      head(parts, (56 + rx) / 2, top, Math.PI, 7, 'carrh');
      head(parts, (56 + rx) / 2, bot, 0, 7, 'carrh');
      var rightHalf = rx > (xr0 + xr1) / 2;
      pill(lab, r1(rx + (rightHalf ? -14 : 14)), r1((top + bot) / 2 + 6), 'current', 'tc', rightHalf ? 'end' : 'start');
    }
    if (ask === 'cdir') askTag(lab, r1(rx + 40), r1((top + bot) / 2), 48, '?', 34);
    if (ask === 'push') askTag(lab, r1(rx - 38), r1(top + lpx * 0.3), 48, '?', 34);
    if (s.lenz && e > 0 && ask !== 'cdir' && ask !== 'push') {   // the current in the field: a force against the motion
      arrow(lab, rx - 10, r1(top + lpx * 0.3), rx - 62, r1(top + lpx * 0.3), 'farr', 8);
      pill(lab, r1(rx - 38), r1(top + lpx * 0.3 - 14), 'push back', 'tf');
    }
    add(parts, 'path', { class: 'dim', d: 'M' + (xr1 + 26) + ' ' + top + 'H' + (xr1 + 34) + 'M' + (xr1 + 30) + ' ' + top + 'V' + r1(bot) + 'M' + (xr1 + 26) + ' ' + r1(bot) + 'H' + (xr1 + 34) });
    var lt = shownCtl('l') ? 'l' : 'l = ' + K.fmt(+p.l, { decimals: 2 }) + ' m';
    pill(lab, xr1 + 30, r1(bot + 26), lt, 'tn', 'end');
    var giv = [];
    if (!shownCtl('B') && ask !== 'B') giv.push('B = ' + K.fmt(B, { decimals: 2 }) + ' T');
    if (!shownCtl('v') && ask !== 'v') giv.push('v = ' + K.fmt(+p.v, { decimals: 1 }) + ' m/s');
    pill(lab, xr0 + 4, top - 50, B > 0 ? 'field into the page' : 'no field', 'ta', 'start');
    if (giv.length) pill(lab, xr0 + 4, 330, giv.join(', '), 't', 'start');
    if (fl) fleming(lab, 452, 168, { field: [0, 0, -1], cur: [0, 1, 0], motion: [1, 0, 0] }, ask === 'cdir');
    if (s.rule && RULES[s.rule]) pill(lab, fl ? 340 : 548, 20, RULES[s.rule], 'trule', 'end');
    return 'A rod lying across two rails in a field into the page, ' + (moving || ask ? 'sliding to the right' : 'at rest') + '. A voltmeter joins the rails, reading ' +
      (ask === 'e' ? 'the question.' : si(e, 'V') + '.') + (e > 0 && ask !== 'cdir' ? ' Its current runs up the rod and round through the meter.' : '') +
      (fl ? ' Beside it, Fleming\'s right-hand rule: first finger the field, second finger the current, thumb the motion.' : '');
  }
  function fleming(g, ox, oy, d, hideC) {
    add(g, 'rect', { class: 'panelr', x: ox - 96, y: oy - 150, width: 202, height: 312, rx: 10 });
    add(g, 'text', { class: 'tb', x: ox + 5, y: oy - 124, 'text-anchor': 'middle' }, 'Right hand');
    [['Field', d.field, 'barr'], ['Current', d.cur, 'carr'], ['Motion', d.motion, 'marr']].forEach(function (a) {
      var v = a[1];
      if (a[0] === 'Current' && hideC) { askTag(g, ox - 52, oy - 66, 48, '?', 34); return; }
      var L = v[2] ? 64 : 80, tip = [ox + L * (v[0] - 0.62 * v[2]), oy - L * (v[1] - 0.5 * v[2])];
      arrow(g, ox, oy, tip[0], tip[1], a[2], 8);
      var tx, ty, anc;
      if (v[0]) { tx = tip[0] - v[0] * 10; ty = tip[1] + 28; anc = v[0] > 0 ? 'end' : 'start'; }
      else if (v[1]) { tx = tip[0] + 14; ty = tip[1] + (v[1] > 0 ? 6 : 2); anc = 'start'; }
      else if (v[2] < 0) { tx = tip[0] + 10; ty = tip[1] - 10; anc = 'start'; }
      else { tx = tip[0]; ty = tip[1] + 26; anc = 'middle'; }
      add(g, 'text', { class: 'tb', x: r1(tx), y: r1(ty), 'text-anchor': anc }, a[0]);
    });
    add(g, 'circle', { class: 'node', cx: ox, cy: oy, r: 4 });
    ['first finger: field', 'second finger: current', 'thumb: motion'].forEach(function (t, i) { add(g, 'text', { class: 'tm', x: ox - 86, y: oy + 106 + 20 * i }, t); });
  }

  // ================= the coil switched on and off =================
  // The latest switching: 'close' (the current rises from i0 to E ÷ R), 'open' (it is cut off from i0).
  function swAt(p, t) {   // -> {i, vl}: the current, and the coil's back-EMF (L × how fast the current changes; + opposes the supply)
    var I0 = cfg.E / +p.R, tau = +p.L / +p.R, Rr = +p.R;
    if (SW.kind === 'close') { var i = I0 + (SW.i0 - I0) * Math.exp(-t / tau); return { i: i, vl: cfg.E - i * Rr }; }
    if (SW.kind === 'open') {
      if (!p.diode) { var tk = tau / 60, ik = SW.i0 * Math.exp(-t / tk); return { i: ik < SW.i0 * 1e-3 ? 0 : ik, vl: SW.i0 > 0 && t < tk * 8 ? -Infinity : 0 }; }
      var id = (SW.i0 + VD / Rr) * Math.exp(-t / tau) - VD / Rr;
      if (id <= 0) return { i: 0, vl: 0 };
      return { i: id, vl: -(VD + id * Rr) };
    }
    return { i: SW.i0, vl: 0 };
  }
  var GB = { x0: 346, y0: 62, x1: 548, y1: 286 };
  function drawSwitch(g, s, p, o, ask) {
    var closed = !!p.sw, dio = !!p.diode, E = cfg.E, tmax = cfg.tmax, t = SW.t, now = swAt(p, t), I0 = o.I0;
    var Imax = cfg.E / cfg.R.min, wires = add(g, 'g', {}), parts = add(g, 'g', {}), lab = add(g, 'g', {});
    var L = 44, Rx = 236, T = 54, Bm = 280, my = 168;
    // The circuit: the cell on the left, the switch on the top wire, the coil (its inductance and its own
    // resistance, inside a dashed outline) down the right, a diode across the coil when fitted.
    add(wires, 'path', { class: 'wire', d: 'M' + L + ' ' + (my - 8) + 'V' + T + 'H98M150 ' + T + 'H' + Rx + 'V92M' + Rx + ' 196V214M' + Rx + ' 262V' + Bm + 'H' + L + 'V' + (my + 8) });
    add(parts, 'line', { class: 'plate', x1: L - 18, y1: my - 8, x2: L + 18, y2: my - 8, 'stroke-width': 2.4 });
    add(parts, 'line', { class: 'plate', x1: L - 9, y1: my + 8, x2: L + 9, y2: my + 8, 'stroke-width': 6 });
    add(lab, 'text', { class: 'tb', x: L - 24, y: my - 6, 'text-anchor': 'end' }, '+');
    add(lab, 'text', { class: 'tb', x: L + 26, y: my + 6 }, num(E) + ' V');
    // The switch: its blade down (closed) or lifted (open).
    add(parts, 'circle', { class: 'term', cx: 102, cy: T, r: 4 });
    add(parts, 'circle', { class: 'term', cx: 146, cy: T, r: 4 });
    add(parts, 'line', { class: 'wire', x1: 102, y1: T, x2: closed ? 146 : 140, y2: closed ? T : T - 26 });
    add(lab, 'text', { class: 'tm', x: 124, y: T + 30, 'text-anchor': 'middle' }, closed ? 'switch closed' : 'switch open');
    var spark = SW.kind === 'open' && !dio && SW.i0 > 0 && t < tmax * 0.25 && ask !== 'kick';
    if (spark) add(parts, 'path', { class: 'spark', d: 'M108 ' + (T - 6) + 'l8 -8l4 10l8 -10l4 10l8 -8' });
    // The inductor: four humps (IEC), then its resistance.
    var hd = 'M' + Rx + ' 92';
    for (var k = 0; k < 4; k++) hd += 'a13 13 0 0 1 0 26';
    add(parts, 'path', { class: 'coil', d: hd });
    add(parts, 'rect', { class: 'res', x: Rx - 11, y: 214, width: 22, height: 48 });
    add(parts, 'rect', { class: 'box', x: Rx - 28, y: 80, width: 56, height: 192, rx: 8 });
    add(lab, 'text', { class: 'tb', x: Rx - 40, y: 150, 'text-anchor': 'end' }, 'L');
    add(lab, 'text', { class: 'tb', x: Rx - 40, y: 244, 'text-anchor': 'end' }, 'R');
    add(lab, 'text', { class: 'ta', x: Rx, y: 306, 'text-anchor': 'middle' }, 'the coil');
    if (dio) {   // across the coil, pointing up: it blocks the supply, and carries the coil's current when the switch opens
      var dx = 300;
      add(wires, 'path', { class: 'wire', d: 'M' + Rx + ' 72H' + dx + 'V150M' + dx + ' 176V' + 280 + 'H' + Rx });
      add(parts, 'circle', { class: 'node', cx: Rx, cy: 72, r: 3.5 });
      add(parts, 'circle', { class: 'node', cx: Rx, cy: 280, r: 3.5 });
      add(parts, 'path', { class: 'solid', d: 'M' + (dx - 12) + ' 176L' + dx + ' 152L' + (dx + 12) + ' 176Z' });
      add(parts, 'line', { class: 'plate', x1: dx - 13, y1: 151, x2: dx + 13, y2: 151, 'stroke-width': 3 });
      add(lab, 'text', { class: 'tm', x: dx + 2, y: 306, 'text-anchor': 'middle' }, 'diode');
    }
    // The current's way round (conventional), its arrows as big as it is; the back-EMF beside the coil.
    var fr = I0 > 0 ? K.clamp(now.i / Imax, 0, 1) : 0, hideI = ask === 'I0' || ask === 'kick';
    if (fr > 0.01 && !hideI) {
      var sz = 4 + 6 * Math.sqrt(fr);
      if (closed) { head(parts, 190, T, 0, sz, 'iarrh'); head(parts, 150, Bm, Math.PI, sz, 'iarrh'); head(parts, L, 110, -Math.PI / 2, sz, 'iarrh'); }
      else if (dio) { head(parts, 300, 230, -Math.PI / 2, sz, 'iarrh'); head(parts, 268, 72, Math.PI, sz, 'iarrh'); }
      head(parts, Rx, 271, Math.PI / 2, sz, 'iarrh');
    }
    var vl = now.vl;
    if (isFinite(vl) && Math.abs(vl) > E * 0.02 && ask !== 'kick') {   // the back-EMF arrow: + opposes the supply (it points up, against the current down the coil)
      var len = 16 + 60 * K.clamp(Math.abs(vl) / E, 0, 1.2), up = vl > 0;
      var ax = Rx - 86;   // clear of the coil's dashed outline, and its label below it, clear of the switch's label
      arrow(lab, ax, up ? 190 : 190 - len, ax, up ? 190 - len : 190, 'barr2', 7);
      add(lab, 'text', { class: 'tc', x: ax, y: 210, 'text-anchor': 'middle' }, 'back-EMF');
    }
    // The trace: the current and the back-EMF against time.
    var gx = function (tt) { return GB.x0 + tt / tmax * (GB.x1 - GB.x0); }, mid = (GB.y0 + GB.y1) / 2, hh = mid - GB.y0 - 6;
    var gyV = function (v) { return mid - K.clamp(v / (1.25 * E), -1.04, 1.04) * hh; }, gyI = function (i) { return mid - K.clamp(i / Imax, -1.04, 1.04) * hh; };
    var gg = g.insertBefore(K.svg('g', {}), lab);
    add(gg, 'rect', { class: 'gbox', x: GB.x0, y: GB.y0, width: GB.x1 - GB.x0, height: GB.y1 - GB.y0 });
    add(gg, 'line', { class: 'axis', x1: GB.x0, y1: mid, x2: GB.x1, y2: mid });
    add(lab, 'text', { class: 'tm', x: GB.x0 - 6, y: r1(gyV(E) + 5), 'text-anchor': 'end' }, num(E));
    add(lab, 'text', { class: 'tm', x: GB.x0 - 6, y: mid + 5, 'text-anchor': 'end' }, '0');
    add(lab, 'text', { class: 'tm', x: GB.x0 - 6, y: r1(gyV(-E) + 5), 'text-anchor': 'end' }, '−' + num(E));
    add(lab, 'text', { class: 'tm', x: GB.x0 - 30, y: GB.y0 - 14 }, 'volts');
    add(lab, 'text', { class: 'tm', x: GB.x1, y: GB.y1 + 22, 'text-anchor': 'end' }, num(tmax * 1000) + ' ms');
    add(lab, 'text', { class: 'tm', x: GB.x0, y: GB.y1 + 22, 'text-anchor': 'middle' }, '0');
    add(lab, 'text', { class: 'tm', x: GB.x1, y: GB.y0 - 14, 'text-anchor': 'end' }, 'top: ' + num(Imax) + ' A');
    var tau = o.tau;
    if (SW.kind !== 'none' && tau < tmax && (s.rule === 'tau' || shownRO('tau') || ask === 'tau')) {   // only on a step that teaches or asks τ
      if (ask === 'tau') askTag(lab, r1(gx(tau)), GB.y1 - 22, 48, '?', 32);
      else { add(gg, 'line', { class: 'guide', x1: r1(gx(tau)), y1: GB.y0, x2: r1(gx(tau)), y2: GB.y1 }); add(lab, 'text', { class: 'tn', x: r1(gx(tau) + 5), y: GB.y0 + 18 }, 'τ'); }
    }
    if (SW.kind !== 'none') {
      var n = 160, ip = [], vp = [], kick = false;
      for (var j = 0; j <= n; j++) {
        var tt = Math.min(t, tmax) * j / n, q = swAt(p, tt);
        ip.push([gx(tt), gyI(q.i)]);
        if (!isFinite(q.vl)) { kick = true; vp.push([gx(tt), GB.y1]); } else vp.push([gx(tt), gyV(q.vl)]);
      }
      if (kick && vp.length) vp.unshift([GB.x0, mid]);
      if (hideI) { if (ask !== 'kick') askTag(lab, GB.x1 - 44, GB.y0 + 34, 48, '?', 32); }   // where the current's label goes, clear of the back-EMF's
      // The current's label at the trace's right-hand end, clear of the τ mark; the back-EMF's kept clear of it.
      var yC = r1(Math.min(Math.max(gyI(swAt(p, Math.min(t, tmax) * 0.9).i) - 12, GB.y0 + 16), mid - 10));
      if (!hideI) { add(gg, 'path', { class: 'curveI', d: polyline(ip) }); pill(lab, GB.x1 - 4, yC, 'current', 'tn', 'end'); }
      if (ask === 'kick') askTag(lab, (GB.x0 + GB.x1) / 2, GB.y1 - 34, 48, '?', 32);
      else {
        add(gg, 'path', { class: 'curveV', d: polyline(vp) });
        // The back-EMF's label beside its curve at half a time constant (or the drawn tip, while it draws), where the
        // curve is still well off the axis at any R and clear of where it crosses the current's: above it rising,
        // below it reversed. It moves off the current's label only if the two would share the same stretch.
        var tL = Math.min(0.5 * tau, Math.min(t, tmax)), lv = swAt(p, tL).vl, xV = r1(gx(tL) + 8), wV = 8 * 16 * 0.56 + 10;
        var yV = K.clamp(gyV(lv) + (lv > 0 ? -12 : 22), GB.y0 + 16, GB.y1 - 8);
        if (!hideI && xV - 5 + wV > GB.x1 - 4 - 7 * 16 * 0.56 - 10 && Math.abs(yV - yC) < 30) yV = yC + 30 <= GB.y1 - 8 ? yC + 30 : yC - 30;
        if (isFinite(lv) && Math.abs(lv) > 0.4) pill(lab, xV, r1(yV), 'back-EMF', 'tc', 'start');
        if (kick) pill(lab, GB.x0 + 10, GB.y1 - 14, 'kickback: off scale', 'tw', 'start');
      }
    }
    if (spark) add(lab, 'text', { class: 'tw', x: 124, y: T - 22, 'text-anchor': 'middle' }, 'arc');
    var giv = [];
    if (!shownCtl('L') && ask !== 'L') giv.push('L = ' + K.fmt(+p.L, { decimals: decs(cfg.L.step) }) + ' H');
    if (!shownCtl('R') && ask !== 'R') giv.push('R = ' + K.fmt(+p.R, { decimals: decs(cfg.R.step) }) + ' Ω');
    if (giv.length) pill(lab, 12, 20, giv.join(', '), 't', 'start');
    if (s.rule && RULES[s.rule]) pill(lab, giv.length ? 200 : 12, 20, RULES[s.rule], 'trule', 'start');
    return 'A ' + num(E) + ' V cell, a switch (' + (closed ? 'closed' : 'open') + ') and a coil with inductance L and its own resistance R' + (dio ? ', a diode across the coil' : '') + '. ' +
      (SW.kind === 'close' ? 'Since the switch closed, the current rises slowly towards its steady value while the back-EMF, opposing the supply, dies away.' :
        SW.kind === 'open' ? (dio ? 'Since the switch opened, the current carries on round through the diode and dies away; the coil\'s voltage stays small.' :
          'The switch has opened: the current has nowhere to go, so the coil kicks back with a spike far above the supply, and it arcs across the switch.') : 'Nothing has switched yet.') +
      ' Beside it, the current and the back-EMF against time.';
  }

  // ================= draw =================
  var CROP = { magnet: '0 0 560 350', rod: '0 0 560 336', switch: '0 0 560 316' };
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, o = last.o, v = viewOf(s), words;
    while (art.firstChild) art.removeChild(art.firstChild);
    var g = add(art, 'g', {});
    svg.setAttribute('viewBox', CROP[v] || CROP.magnet);
    magUI.style.display = v === 'magnet' ? '' : 'none';
    if (v === 'rod') words = drawRod(g, s, p, o, ask);
    else if (v === 'switch') words = drawSwitch(g, s, p, o, ask);
    else {
      words = drawMagnetBench(g, s, p, o, ask);
      if (s.rule && RULES[s.rule]) pill(g, 12, 20, RULES[s.rule], 'trule', 'start');
      if (!shownCtl('speed') && (s.play || s.moving)) pill(g, TR.x1, TR.y0 - 10, (p.speed === 'slow' ? 'slow' : 'fast') + ': ' + K.fmt(speedOf(p), { decimals: 1 }) + ' m/s', 't', 'end');
    }
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), v = viewOf(s);
    vis(C.x, v === 'magnet' && shownCtl('x'));
    vis(C.N, v === 'magnet' && shownCtl('N'));
    vis(C.speed, v === 'magnet' && shownCtl('speed'));
    vis(C.pole, v === 'magnet' && shownCtl('pole'));
    btnBox.style.display = v === 'magnet' && shownCtl('push') ? '' : 'none';
    ['v', 'B', 'l'].forEach(function (k) { vis(C[k], v === 'rod' && shownCtl(k)); });
    vis(C.move, v === 'rod' && shownCtl('move'));
    ['L', 'R', 'sw', 'diode'].forEach(function (k) { vis(C[k], v === 'switch' && shownCtl(k)); });
    var any = false;
    Object.keys(RO).forEach(function (k) { var on = shownRO(k); RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  // ---- the motion ----
  function startRun(dir) {   // dir: 'in' | 'out' | 'inout'
    if (!last) return;
    var v = speedOf({ speed: C.speed.get() });
    // A push starts from out (and a pull from in): the magnet is set back there first, which is not a motion.
    if (dir !== 'out' && M.s >= TRAVEL - 1e-6) M.s = 0;
    if (dir === 'out' && M.s <= 1e-6) M.s = TRAVEL;
    C.x.set(M.s, true); M.lastTarget = M.s;   // the slider goes back with the magnet, so the next K.update does not snap it home
    M.runs = dir === 'inout' ? [{ to: TRAVEL, v: v }, { wait: 0.3 }, { to: 0, v: v }] : [{ to: dir === 'out' ? 0 : TRAVEL, v: v }];
    newEpisode();
    if (quiet()) { finishRuns(); return; }
    anim.play();
  }
  function newEpisode() { if (M.rec && M.rec.pts.length > 2) M.ghost = M.rec; M.rec = { pts: [[0, 0]] }; M.t = 0; M.rest = 0; }
  function finishRuns() {   // at once (reduced motion, or a test): the trace as the runs would draw it
    var p = last.p, dt = 0.01;
    while (M.runs.length) { if (!stepMagnet(dt, p)) break; }
    M.e = 0; M.vel = 0; C.x.set(Math.round(M.s / cfg.xstep) * cfg.xstep, true); M.lastTarget = +C.x.get();
    K.refresh();
  }
  // One time step of the magnet. Returns true while something moves.
  function stepMagnet(dt, p) {
    var s0 = M.s, moved = false;
    if (M.runs.length) {
      var r = M.runs[0];
      if (r.wait != null) { r.wait -= dt; if (r.wait <= 0) M.runs.shift(); }
      else {
        var d = r.to - M.s, stp = r.v * dt;
        if (Math.abs(d) <= stp) { M.s = r.to; M.runs.shift(); } else M.s += Math.sign(d) * stp;
      }
      moved = true;
    } else if (M.lastTarget != null && Math.abs(M.lastTarget - M.s) > 1e-6) {   // following the slider or a drag, at most at the fast speed
      var d2 = M.lastTarget - M.s, st2 = cfg.speeds[1] * dt;
      M.s = Math.abs(d2) <= st2 ? M.lastTarget : M.s + Math.sign(d2) * st2;
      if (M.rest > 0.6) newEpisode();
      moved = true;
    }
    M.vel = dt > 0 ? (M.s - s0) / dt : 0;
    M.e = dt > 0 ? (p.pole === 'S' ? -1 : 1) * +p.N * (fluxAt(M.s) - fluxAt(s0)) / dt : 0;
    if (Math.abs(M.vel) > 1e-9) M.rest = 0; else M.rest += dt;
    if (M.rec && M.rest < 0.4) { M.t += dt; M.rec.pts.push([M.t, M.e]); if (M.rec.pts.length > 1200) M.rec.pts.splice(1, 1); }
    return moved || M.rest < 0.4;
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      N: deep({ min: 50, max: 300, step: 50, value: 100 }, lesson.N),
      v: deep({ min: 0.5, max: 5, step: 0.5, value: 2 }, lesson.v),
      B: deep({ min: 0.1, max: 1, step: 0.05, value: 0.5 }, lesson.B),
      l: deep({ min: 0.1, max: 0.5, step: 0.05, value: 0.2 }, lesson.l),
      L: deep({ min: 0.2, max: 2, step: 0.1, value: 1.2 }, lesson.L),
      R: deep({ min: 12, max: 120, step: 6, value: 24 }, lesson.R),
      phimax: lesson.phimax || 0.001, speeds: lesson.speeds || [0.1, 0.4], E: lesson.E || 12, tmax: lesson.tmax || 0.3, ttrace: 2.5, xstep: 0.01,
    };
    svg = K.svg('svg', { id: 'scene', viewBox: CROP.magnet, width: '100%', role: 'img', 'aria-label': 'A magnet and a coil' });
    art = add(svg, 'g', {});
    ui = add(svg, 'g', {});
    magUI = add(ui, 'g', { class: 'magui' });
    card.fig.appendChild(svg);
    var ctl = function (id, label, unit, d) {
      var r = cfg[id];
      return K.control({ id: id, label: label, min: r.min, max: r.max, step: r.step, value: r.value, fmt: function (v) { return K.fmt(v, { decimals: d != null ? d : decs(r.step) }) + ' ' + unit; }, into: card.controls });
    };
    C.x = K.control({ id: 'x', label: 'Magnet pushed in', min: 0, max: TRAVEL, step: cfg.xstep, value: 0, fmt: function (v) { return K.fmt(v, { decimals: 2 }) + ' m'; }, into: card.controls });
    C.N = ctl('N', 'Turns N', 'turns', 0);
    C.speed = K.choice({ id: 'speed', label: 'Push', options: [{ value: 'slow', label: 'Slow, ' + num(cfg.speeds[0]) + ' m/s' }, { value: 'fast', label: 'Fast, ' + num(cfg.speeds[1]) + ' m/s' }], value: 'fast', into: card.controls });
    C.pole = K.choice({ id: 'pole', label: 'Pole facing the coil', options: [{ value: 'N', label: 'North' }, { value: 'S', label: 'South' }], value: 'N', into: card.controls });
    btnBox = K.el('div', { class: 'row ind-btns' });
    card.controls.appendChild(btnBox);
    btnIn = K.button({ label: 'Push in', into: btnBox, press: function () { startRun('in'); } });
    btnOut = K.button({ label: 'Pull out', secondary: true, into: btnBox, press: function () { startRun('out'); } });
    C.v = ctl('v', 'Speed v', 'm/s');
    C.B = ctl('B', 'Flux density B', 'T', 2);
    C.l = ctl('l', 'Length between the rails l', 'm', 2);
    C.move = K.toggle({ id: 'move', label: 'The rod moves', value: true, into: card.controls });
    C.L = ctl('L', 'Inductance L', 'H', 1);
    C.R = ctl('R', 'Coil resistance R', 'Ω', 0);
    C.sw = K.toggle({ id: 'sw', label: 'Switch closed', value: true, into: card.controls });
    C.diode = K.toggle({ id: 'diode', label: 'Diode across the coil', value: false, into: card.controls });
    K.drag(magUI, { control: 'x', toValue: function (x) { return K.clamp(TRAVEL - (MB.cx - x) / MB.px, 0, TRAVEL); } });
    var fm = {
      phi: function (v) { return si(v, 'Wb'); }, avg: function (v) { return si(v, 'V'); }, dt: function (v) { return K.fmt(v, { decimals: 2 }) + ' s'; }, e: function (v) { return si(v, 'V'); },
      I0: function (v) { return si(v, 'A'); }, tau: function (v) { return si(v, 's'); }, energy: function (v) { return si(v, 'J'); },
    };
    [['phi', 'Flux Φ in the coil'], ['avg', 'Average EMF of a push'], ['dt', 'Time a push takes Δt'], ['I0', 'Steady current E ÷ R'], ['tau', 'Time constant τ'], ['energy', 'Energy stored ½LI²']].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: fm[x[0]], into: card.readouts });
    });
    K.model(solve);
    anim = K.anim({
      button: false, into: card.controls,
      step: function (dt) {
        if (!last) return false;
        var s = S(), v = viewOf(s), p = last.p, more = false;
        if (card.asking()) { draw(); return false; }
        if (v === 'magnet') {
          var had = M.runs.length > 0;
          more = stepMagnet(dt, p);
          if (had && !M.runs.length) { C.x.set(Math.round(M.s / cfg.xstep) * cfg.xstep, true); M.lastTarget = +C.x.get(); Promise.resolve().then(K.refresh); }   // the readouts catch up with the slider
        }
        else if (v === 'rod') { if (ROD.moving) { ROD.u += dt * (0.12 + 0.05 * +p.v); if (ROD.u > 1) ROD.u = 0; more = true; } }
        else if (v === 'switch') { if (SW.kind !== 'none' && SW.t < cfg.tmax) { SW.t = Math.min(cfg.tmax, SW.t + dt * cfg.tmax / PLAY); more = true; } }
        if (!more && v === 'magnet') { M.e = 0; M.vel = 0; M.rest = 9; }
        draw();
        return more;
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      var v = viewOf(S());
      // The magnet follows the slider or a drag.
      var xNow = +C.x.get(), swNow = !!C.sw.get();
      if (M.lastTarget == null) { M.lastTarget = xNow; M.s = xNow; }
      else if (Math.abs(xNow - M.lastTarget) > 1e-9) { M.lastTarget = xNow; if (!M.runs.length) { if (quiet()) { M.s = xNow; M.rest = 9; } else anim.play(); } }
      ROD.moving = !!C.move.get();
      if (v === 'rod' && ROD.moving && !card.asking() && !quiet()) anim.play();
      // The switch: Dan flipping it starts a new switching from the current as it is now.
      if (SW.lastSw != null && swNow !== SW.lastSw) {
        var iNow = swAt(p, SW.t).i;
        SW.kind = swNow ? 'close' : 'open'; SW.i0 = iNow; SW.t = 0;
        if (quiet()) SW.t = cfg.tmax; else anim.play();
      }
      SW.lastSw = swNow;
      arrange();
      draw();
    });

    // Known answers, worked from the lesson's own figures (its LESSON values; with the defaults: 100 turns, 1 mWb in
    // 0.5 s giving 0.2 V; 0.5 T, 0.2 m and 2 m/s giving 0.2 V; 12 V across 1.2 H and 24 Ω).
    var base = { x: 0, N: cfg.N.value, speed: 'fast', pole: 'N', v: cfg.v.value, B: cfg.B.value, l: cfg.l.value, move: true, L: cfg.L.value, R: cfg.R.value, sw: true, diode: false };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    var nT = base.N, tF = TRAVEL / cfg.speeds[1], tS = TRAVEL / cfg.speeds[0], eF = nT * cfg.phimax / tF, eS = nT * cfg.phimax / tS;
    K.check(num(nT) + ' turns, the flux changing by ' + num(cfg.phimax * 1000) + ' mWb in ' + num(tF) + ' s: e = ' + num(nT) + ' × ' + num(cfg.phimax) + ' ÷ ' + num(tF) + ' = ' + num(eF) + ' V; the slow push, ' + num(tS) + ' s, gives ' + num(eS) + ' V; twice the turns, twice the EMF', function () {
      return K.near(at2().avg, eF, 1e-9) && K.near(at2().dt, tF, 1e-12) && K.near(at2({ speed: 'slow' }).avg, eS, 1e-9) && K.near(at2({ N: 2 * nT }).avg, 2 * eF, 1e-9);
    });
    K.check('Pulling out gives the same EMF the other way to pushing in; turning the magnet round reverses it too', function () {
      var p = { N: 100, pole: 'N' }, q = { N: 100, pole: 'S' };
      return K.near(emfAt(p, 0.1, 0.4), -emfAt(p, 0.1, -0.4), 1e-12) && emfAt(p, 0.1, 0.4) > 0 && K.near(emfAt(q, 0.1, 0.4), -emfAt(p, 0.1, 0.4), 1e-12) && emfAt(p, 0.1, 0) === 0;
    });
    var eR = base.B * base.l * base.v;
    K.check('e = Blv: ' + num(base.B) + ' T, ' + num(base.l) + ' m and ' + num(base.v) + ' m/s give ' + num(eR) + ' V; twice the speed, twice the EMF', function () { return K.near(at2().e, eR, 1e-12) && K.near(at2({ v: 2 * base.v }).e, 2 * eR, 1e-12); });
    var Es = cfg.E, Ls = base.L, Rs = base.R, Is = Es / Rs, ts = Ls / Rs;
    K.check(num(Es) + ' V across ' + num(Rs) + ' Ω: the coil settles at ' + num(Is) + ' A; τ = ' + num(Ls) + ' ÷ ' + num(Rs) + ' = ' + num(ts * 1000) + ' ms; after one τ it has 63.2%; it holds ½ × ' + num(Ls) + ' × ' + num(Is) + '² = ' + num(0.5 * Ls * Is * Is) + ' J', function () {
      var o = at2(), keep = { kind: SW.kind, i0: SW.i0 };
      SW.kind = 'close'; SW.i0 = 0;
      var i1 = swAt({ L: Ls, R: Rs }, ts).i, v0 = swAt({ L: Ls, R: Rs }, 0).vl;
      SW.kind = keep.kind; SW.i0 = keep.i0;
      return K.near(o.I0, Is, 1e-12) && K.near(o.tau, ts, 1e-12) && K.near(i1, Is * (1 - Math.exp(-1)), 1e-9) && K.near(i1 / Is, 0.632, 0.001) && K.near(o.energy, 0.5 * Ls * Is * Is, 1e-12) && v0 === Es;
    });
    var tStop = ts * Math.log(1 + Es / VD);
    K.check('Opened with a diode, the coil\'s voltage never passes ' + num(Es + VD) + ' V and its current stops after τ × ln(1 + ' + num(Es) + ' ÷ 0.7) = ' + num(tStop * 1000) + ' ms; without one it spikes off the scale', function () {
      var keep = { kind: SW.kind, i0: SW.i0 }, P = { L: Ls, R: Rs, diode: true }, worst = 0;
      SW.kind = 'open'; SW.i0 = Is;
      for (var t = 0; t < 2 * tStop; t += tStop / 300) worst = Math.max(worst, Math.abs(swAt(P, t).vl));
      var stop = at2().stop, before = swAt(P, stop - tStop / 100).i, after = swAt(P, stop + tStop / 100).i, kick = swAt({ L: Ls, R: Rs, diode: false }, 0).vl;
      SW.kind = keep.kind; SW.i0 = keep.i0;
      return worst <= Es + VD + 1e-9 && K.near(stop, tStop, 1e-9) && before > 0 && after === 0 && kick === -Infinity;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.x) return;
    var v = state.view || 'magnet';
    ['N', 'v', 'B', 'l', 'L', 'R'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    C.speed.set(state.speed === 'slow' ? 'slow' : 'fast', true);
    C.pole.set(state.pole === 'S' ? 'S' : 'N', true);
    // The magnet: placed where the step puts it, the trace cleared; a push runs once if the step asks.
    M.runs = []; M.e = 0; M.vel = 0; M.rec = null; M.ghost = null; M.rest = 9;
    if (state.x != null) C.x.set(state.x, true);
    M.s = +C.x.get(); M.lastTarget = M.s;
    // The rod.
    C.move.set(!state.still, true); ROD.moving = !state.still; ROD.u = 0.15;
    // The switch: closed, its current rises from zero; open, a steady current is cut off.
    var closed = state.sw !== 'open';
    C.diode.set(!!state.diode, true);
    C.sw.set(closed, true);
    SW.lastSw = closed;
    SW.kind = v === 'switch' ? (closed ? 'close' : 'open') : 'none';
    SW.i0 = closed ? 0 : cfg.E / (state.R != null ? +state.R : +C.R.get());
    SW.t = 0;
    var asking = !!(card && card.asking());
    if (v === 'switch' && (asking || quiet())) SW.t = cfg.tmax;
    if (v === 'switch' && !asking && !quiet()) Promise.resolve().then(function () { anim.play(); });
    if (v === 'magnet' && state.play && !asking) Promise.resolve().then(function () { startRun(state.play); });
    if (v === 'rod' && !state.still && !asking && !quiet()) Promise.resolve().then(function () { anim.play(); });
  }

  return { mount: mount, show: show };
})();
