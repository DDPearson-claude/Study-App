/* ===== Switching transients: Module 13's canvas for lessons i5 and i6 (differential equations and Laplace) =====
   Three views.
   'first'   (i5) A capacitor charging: 10 kΩ feeds 100 µF from 12 V, so τ = RC = 1 s; time runs 0 to 5 s. A dashed line
              marks 12 V, where it ends up. A dot on the curve, moved by a Time slider, with its tangent (amber) drawn on
              until it meets 12 V: always exactly one τ after the dot, because the slope is the gap ÷ τ (dv/dt = (V − v)
              ÷ τ) and a slope of gap ÷ τ kept up for τ climbs the whole gap. The gap is bracketed from the dot to the
              12 V line, with "gap" beside its own bracket (on the dot's left, which the tangent never crosses; near
              the start of the axis on its right, high up, clear of the tangent). The τ is bracketed along the line on
              the side away from the curve (above 12 V when rising, below 0 when emptying: the graph leaves room past
              the end line for it), its label further out, so neither ever meets the tangent; the 1τ and 5τ guides stop
              at the end line. Marks at 1τ and 5τ: 63.2% and over 99%, the 5τ label kept inside the plot (anchored to
              end just left of its line). The same capacitor emptying
              (the curve falls to 0, the tangent meets 0 one τ on), or a coil's current (2 H with 48 Ω on 24 V:
              τ = L ÷ R, about 42 ms; it heads for 0.5 A). Optionally the gap itself as a second, dying curve.
   'rlc'     (i5) A series RLC from rest on 24 V: a 10 mH coil and a 100 µF capacitor, a Resistance slider from 1 Ω to 60 Ω.
              The capacitor's voltage against time (0 to 50 ms) beside a small complex plane holding the equation's two
              roots, s = −α ± √(α² − ω0²), with α = R ÷ 2L and ω0 = 1 ÷ √(LC) = 1000 rad/s. At 2 Ω, ζ = α ÷ ω0 = 0.1: the
              roots sit at −100 ± j995, off the flat line, and the voltage swings past 24 V and rings inside a dying
              envelope. At 20 Ω, ζ = 1: the roots meet at −1000, and it rises without a swing. Above, they split along the
              flat line and it creeps up. The plane is drawn to a rough scale (across to −6000, up to ±1100) so all fit.
   'laplace' (i6) The s-domain circuit: a 12 V DC supply, a switch, a resistor and a 100 µF capacitor in series (or the
              contactor coil: 24 V, 48 Ω, 2 H). Each part has its value and, on a teal tag, its swap: 12 ÷ s, R stays R,
              1 ÷ sC (or sL). Beside it, the curve that the table's answer draws, vc(t) = 12(1 − e^(−t ÷ RC)), 0 to 10 s,
              with 63.2% of 12 V (7.58 V) dashed and one τ marked. Under them, the working, one action a line, the whole
              expression written again each time. Each line starts with its number and a short action name on a small
              teal label, the same on every step whichever lines show: 1. Divider, 2. Times sC, 3. Put in RC (divided by
              RC so the bracket starts with plain s), 4. Times input (output = input × H(s): the answer in s),
              5. Split (cover-up: A = 12, B = −12), 6. Turn back (the table, back to time), 7. Check at τ. The
              expressions start in one column past the longest name; one too long for the row carries on beneath
              itself, broken before an "=". The Resistance slider (5 to 20 kΩ in 5 kΩ steps) reworks every line: at
              20 kΩ the bracket is (s + 0.5) and the curve takes twice as long.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made). Sliders are
   {min, max, step, value}:
     tc     the dot's time on the RC curves, in s (default 0 to 5 in 0.1 s steps, opening on 0)
     tl     the dot's time on the coil's curve, in ms (default 0 to 200 in 2 ms steps, opening on 0)
     Rd     the RLC resistance in Ω (default 1 to 60 in 1 Ω steps, opening on 2; it snaps to 20)
     Rk     the s-domain resistor in kΩ (default 5 to 20 in 5 kΩ steps, opening on 10)
   and plain numbers: rc {V, R (Ω), C (µF), tmax (s)} (default 12 V, 10 kΩ, 100 µF, 5 s); rl {V, R, L, tmax} (default
   24 V, 48 Ω, 2 H, 0.2 s); rlc {V, L (mH), C (µF), tmax (ms)} (default 24 V, 10 mH, 100 µF, 50 ms); lap {V, C (µF),
   tmax (s)} (default 12 V, 100 µF, 10 s); coil {V, R, L} for the s-domain coil (default 24 V, 48 Ω, 2 H).

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'first' (default) | 'rlc' | 'laplace'
     controls   what Dan may use: 't' (the Time slider), 'R' (the Resistance slider of the view) (default: first ['t'],
                rlc ['R'], laplace ['R']; none for the s-domain coil)
     t, R       the dot's time (s on RC, ms on the coil) or the resistance (Ω for rlc, kΩ for laplace) on entering
     readouts   the card's readouts: first any of 'v' (the voltage, or the coil's current, at the dot), 'gap', 'slope'
                (default ['v', 'gap', 'slope']); rlc any of 'zeta', 'alpha', 'w0', 'wd' (the swing's speed,
                √(ω0² − α²)) (default ['zeta']); laplace none by default ('tau' may be asked for: RC in s)
     ---- first ----
     sw         'charge' (default) | 'discharge' (from 12 V to 0) | 'coil' (the RL current rising to V ÷ R)
     tangent    false: no tangent (default shown, drawn to where it meets the final line)
     gap        false: no gap bracket (default shown); taus: false: no τ bracket along the final line
     marks      true: the 1τ and 5τ marks with 63.2% and over 99% (emptying: 36.8% left and under 1% left)
     gapcurve   true: the gap itself, V − v (or v when emptying), as a dashed teal curve dying away
     ---- rlc ----
     envelope   true: the dying envelope, 24 V × (1 ± (ω0 ÷ ωd) e^(−αt)), dashed, while it swings
     peak       true: the first peak dotted and labelled ("peak 41.5 V")
     plane      false: no roots plane (default shown)
     ---- laplace ----
     part       'C' (default: the RC switch-on) | 'L' (the contactor coil, its current)
     swap       false: no swap tags on the parts (default shown)
     work       how much working shows: 'none' | 'tf' | 'answer' | 'split' | 'time' | 'check' | 'all' (that stage and
                every stage before it), or a list of stages (exactly those) (default 'none')
     graph      false: no curve beside the circuit (default shown)
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                first: 'v' | 'gap' | 'slope' (that readout) | 'tau' (the τ bracket's label) | 'pct' (the % marks);
                rlc: 'zeta' | 'alpha' | 'w0' | 'wd' (that readout) | 'roots' (the roots and their values; "?" on the
                plane) | 'case' (the name of the case) | 'shape' (the curve; "?" on the graph) | 'peak' (its value);
                laplace: 'ZC' | 'ZL' | 'ZR' | 'Vs' (that part's swap) | 'H' (the transfer function's right side) | 'a'
                (the number added to s, everywhere, and the τ mark) | 'A' | 'B' (a cover-up value) | 'time' (the curve
                in time) | 'v1' (the value at one τ, and the dashed level's label) | 'tau' (the τ mark).
                A slider that would give the answer away hides while asked.
*/
const CANVAS = (function () {
  var GX0 = 80, GX1 = 546, GY0 = 44, GY1 = 280;          // the first view's graph
  var RX0 = 70, RX1 = 372, PX0 = 398, PX1 = 548;          // the rlc graph and the roots plane
  var LX0 = 330, LX1 = 546, LY0 = 30, LY1 = 162;          // the s-domain view's small graph

  var cfg, card, svg, art, last = null;
  var C = {}, RO = {}, LBL = [], AV = [];

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'rlc' || s.view === 'laplace' ? s.view : 'first'; }
  function fx(v, d) { if (!isFinite(v)) return '—'; var p = Math.pow(10, d == null ? 2 : d), r = Math.round(v * p) / p; if (Math.abs(r) < 1e-12) r = 0; return String(r).replace('-', '−'); }
  function s3(v) { if (!isFinite(v)) return '—'; if (Math.abs(v) < 1e-9) return '0'; return String(+(+v).toPrecision(3)).replace('-', '−'); }

  // ---- the models ----
  function firstOf(s) {
    var sw = s.sw === 'discharge' || s.sw === 'coil' ? s.sw : 'charge';
    if (sw === 'coil') { var L = cfg.rl; return { sw: sw, V: L.V / L.R, tau: L.L / L.R, tmax: L.tmax, unit: 'A', du: 'A/s', dp: 2, name: 'coil current, A', slider: 'tl', scale: 1000 }; }
    var R = cfg.rc; return { sw: sw, V: R.V, tau: R.R * R.C * 1e-6, tmax: R.tmax, unit: 'V', du: 'V/s', dp: 1, name: 'capacitor voltage, V', slider: 'tc', scale: 1 };
  }
  function firstAt(f, t) {   // the value, the gap still left, and the slope (gap ÷ τ, towards the end) at t seconds
    var e = Math.exp(-t / f.tau);
    if (f.sw === 'discharge') { var v = f.V * e; return { v: v, gap: v, slope: -v / f.tau, target: 0 }; }
    var w = f.V * (1 - e); return { v: w, gap: f.V - w, slope: (f.V - w) / f.tau, target: f.V };
  }
  function rlcOf(R) {
    var L = cfg.rlc.L * 1e-3, Cf = cfg.rlc.C * 1e-6, a = R / (2 * L), w0 = 1 / Math.sqrt(L * Cf), z = a / w0;
    var kind = Math.abs(z - 1) < 1e-9 ? 'critical' : z < 1 ? 'under' : 'over', wd = kind === 'under' ? Math.sqrt(w0 * w0 - a * a) : 0, r = kind === 'over' ? Math.sqrt(a * a - w0 * w0) : 0;
    return { R: R, alpha: a, w0: w0, zeta: z, kind: kind, wd: wd, s1: -a + r, s2: -a - r, V: cfg.rlc.V };
  }
  function rlcAt(m, t) {   // the capacitor's voltage t seconds after switching on from rest
    var V = m.V, a = m.alpha;
    if (m.kind === 'under') return V * (1 - Math.exp(-a * t) * (Math.cos(m.wd * t) + a / m.wd * Math.sin(m.wd * t)));
    if (m.kind === 'critical') return V * (1 - Math.exp(-a * t) * (1 + a * t));
    return V * (1 - (m.s2 * Math.exp(m.s1 * t) - m.s1 * Math.exp(m.s2 * t)) / (m.s2 - m.s1));
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function path(pts) { return pts.map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }
  function askTag(g, x, y, w, s, anchor) {
    var h = 30, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - h / 2), width: r1(w), height: h, rx: 7 });
    add(g, 'text', { class: 'q', x: r1(x0 + w / 2), y: r1(y + 7), 'text-anchor': 'middle' }, s);
  }
  // Text with powers raised: "12e^(−t)" draws the −t raised (the same size, so it stays readable); each "?" sits on
  // an amber tag. Returns the <text>.
  function rich(parent, x, y, cls, anchor, s) {
    s = String(s).replace(/ ?\? ?/g, '\u2002?\u2002');   // room either side of a "?" for its tag
    var t = add(parent, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' });
    var re = /\^\(([^)]*)\)/g, from = 0, m, up = false, parts = [];
    while ((m = re.exec(s))) { if (m.index > from) parts.push([s.slice(from, m.index), false]); parts.push([m[1], true]); from = m.index + m[0].length; }
    if (from < s.length) parts.push([s.slice(from), false]);
    parts.forEach(function (q) {
      var a = {}; if (q[1] && !up) a.dy = -7; if (!q[1] && up) a.dy = 7;
      add(t, 'tspan', a, q[0]); up = q[1];
    });
    var full = t.textContent;
    for (var i = 0; i < full.length; i++) {
      if (full.charAt(i) !== '?') continue;
      try { var ex = t.getExtentOfChar(i); parent.insertBefore(K.svg('rect', { class: 'askbox', x: r1(ex.x - 4), y: r1(ex.y - 1), width: r1(ex.width + 8), height: r1(ex.height + 2), rx: 5 }), t); } catch (e) { /* not laid out yet */ }
    }
    return t;
  }
  function wOf(s, size) { return String(s).replace(/\^\(|\)/g, '').length * (size || 16) * 0.56; }
  function clip(x1, y1, x2, y2, b) {
    var dx = x2 - x1, dy = y2 - y1, t0 = 0, t1 = 1, P = [-dx, dx, -dy, dy], Q = [x1 - b.x0, b.x1 - x1, y1 - b.y0, b.y1 - y1];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-12) { if (Q[i] < 0) return null; continue; }
      var q = Q[i] / P[i];
      if (P[i] < 0) { if (q > t1) return null; if (q > t0) t0 = q; } else { if (q < t0) return null; if (q < t1) t1 = q; }
    }
    return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
  }
  function label(x, y, text, cls, anchor) { LBL.push({ x: r1(x), y: r1(y), text: text, class: (cls || 'tb') + ' h', anchor: anchor || 'middle', size: 16 }); }

  // ================= first order =================
  function drawFirst(g, s, ask) {
    var f = firstOf(s), tS = +C[f.slider].get() / f.scale, at = firstAt(f, tS), back = add(g, 'g', {}), mid = add(g, 'g', {}), lab = add(g, 'g', {});
    // Room is left past the end line for the τ bracket and its label: above 12 V (or 0.5 A) when it rises, below 0 when
    // it empties, so the bracket and its label never meet the tangent or the curve.
    var dn0 = f.sw === 'discharge', lo = dn0 ? -0.28 * f.V : 0, hi = dn0 ? 1.12 * f.V : 1.32 * f.V;
    var X = function (t) { return GX0 + t / f.tmax * (GX1 - GX0); }, Y = function (v) { return GY1 - (v - lo) / (hi - lo) * (GY1 - GY0); };
    var box = { x0: GX0, x1: GX1, y0: GY0, y1: GY1 };
    add(back, 'rect', { class: 'gbox', x: GX0, y: GY0, width: GX1 - GX0, height: GY1 - GY0 });
    [0, f.V / 2, f.V].forEach(function (v) { add(lab, 'text', { class: 'tm', x: GX0 - 8, y: r1(Y(v) + 5), 'text-anchor': 'end' }, s3(v)); });
    for (var k = 0; k <= 5; k++) { var tt = f.tmax * k / 5; add(lab, 'text', { class: 'tm', x: r1(X(tt)), y: GY1 + 21, 'text-anchor': k === 0 ? 'start' : k === 5 ? 'end' : 'middle' }, f.sw === 'coil' ? s3(tt * 1000) + (k === 5 ? ' ms' : '') : s3(tt) + (k === 5 ? ' s' : '')); }
    add(lab, 'text', { class: 'tn', x: GX1, y: GY0 - 14, 'text-anchor': 'end' }, f.name);
    var cap = f.sw === 'coil' ? fx(cfg.rl.R, 0) + ' Ω and ' + fx(cfg.rl.L, 0) + ' H on ' + fx(cfg.rl.V, 0) + ' V' : (cfg.rc.R >= 1000 ? fx(cfg.rc.R / 1000, 1) + ' kΩ' : fx(cfg.rc.R, 0) + ' Ω') + ' and ' + fx(cfg.rc.C, 0) + ' µF, ' + (f.sw === 'discharge' ? 'from ' : 'on ') + fx(cfg.rc.V, 0) + ' V';
    add(lab, 'text', { class: 'tm', x: GX0, y: GY0 - 14 }, cap);
    // Where it ends up.
    var target = f.sw === 'discharge' ? 0 : f.V;
    if (f.sw !== 'discharge') { AV.push(add(back, 'line', { class: 'level', x1: GX0, y1: r1(Y(f.V)), x2: GX1, y2: r1(Y(f.V)) })); add(lab, 'text', { class: 'tb h', x: GX1 - 6, y: r1(Y(f.V) - 35), 'text-anchor': 'end' }, 'ends at ' + s3(f.V) + ' ' + f.unit); }
    else AV.push(add(back, 'line', { class: 'axis', x1: GX0, y1: r1(Y(0)), x2: GX1, y2: r1(Y(0)) }));
    // The curve, and the gap as a curve of its own.
    var pts = [], gp = [];
    for (var j = 0; j <= 220; j++) { var u = f.tmax * j / 220, q = firstAt(f, u); pts.push([X(u), Y(q.v)]); gp.push([X(u), Y(q.gap)]); }
    if (s.gapcurve) { AV.push(add(mid, 'path', { class: 'curve2', d: path(gp) })); label(X(f.tmax * 0.55), Y(firstAt(f, f.tmax * 0.55).gap) - 12, 'the gap', 'ta', 'middle'); }
    AV.push(add(mid, 'path', { class: 'curve', d: path(pts) }));
    // The 1τ and 5τ marks.
    if (s.marks) {
      [[1, f.sw === 'discharge' ? '36.8% left' : '63.2%'], [5, f.sw === 'discharge' ? 'under 1% left' : 'over 99%']].forEach(function (mk) {
        var tm = mk[0] * f.tau; if (tm > f.tmax + 1e-9) return;
        var q = firstAt(f, tm);
        // The guide stops at the end line, so it never runs through the τ bracket's label beyond it.
        AV.push(add(back, 'line', { class: 'guide', x1: r1(X(tm)), y1: r1(f.sw === 'discharge' ? GY0 : Y(f.V)), x2: r1(X(tm)), y2: r1(f.sw === 'discharge' ? Y(0) : GY1) }));
        var nearEnd = X(tm) > GX1 - 30;
        add(lab, 'text', { class: 'tm h', x: r1(X(tm) + (nearEnd ? -4 : 4)), y: f.sw === 'discharge' ? GY0 + 18 : GY1 - 8, 'text-anchor': nearEnd ? 'end' : 'start' }, mk[0] + 'τ');
        add(mid, 'circle', { class: 'dotk', cx: r1(X(tm)), cy: r1(Y(q.v)), r: 4.5 });
        if (ask === 'pct') { if (mk[0] === 1) askTag(lab, X(tm) + 10, Y(q.v) + (f.sw === 'discharge' ? -22 : 22), 44, '?', 'start'); }
        else if (nearEnd) label(X(tm) - 8, Y(q.v) + (f.sw === 'discharge' ? -16 : 24), mk[1], 'tb', 'end');   // inside the 5τ line, never past the plot's edge
        else label(X(tm) + 10, Y(q.v) + (f.sw === 'discharge' ? -16 : 24), mk[1], 'tb', 'start');
      });
    }
    // The tangent, drawn on to where it meets the end line: one τ after the dot.
    var px = X(tS), py = Y(at.v);
    if (s.tangent !== false) {
      var t0 = Math.max(0, tS - 0.3 * f.tau), t1 = tS + f.tau, c = clip(X(t0), Y(at.v + at.slope * (t0 - tS)), X(t1), Y(at.v + at.slope * (t1 - tS)), box);
      if (c) AV.push(add(mid, 'line', { class: 'tan', x1: r1(c[0]), y1: r1(c[1]), x2: r1(c[2]), y2: r1(c[3]) }));
      if (s.taus !== false && t1 <= f.tmax + 1e-9) {
        // Along the end line, on the side away from the curve and the tangent (above it when rising, below it when
        // emptying), the label further out still: the tangent ends on the line, so nothing crosses them.
        var dn = f.sw === 'discharge', yy = Y(target) + (dn ? 11 : -9);
        AV.push(add(mid, 'path', { class: 'brk', d: 'M' + r1(px) + ' ' + r1(yy - 5) + 'V' + r1(yy + 5) + 'M' + r1(px) + ' ' + r1(yy) + 'H' + r1(X(t1)) + 'M' + r1(X(t1)) + ' ' + r1(yy - 5) + 'V' + r1(yy + 5) }));
        add(mid, 'circle', { class: 'dotk', cx: r1(X(t1)), cy: r1(Y(target)), r: 4 });
        if (ask === 'tau') askTag(lab, (px + X(t1)) / 2, yy + (dn ? 22 : -20), 44, '?');
        else add(lab, 'text', { class: 'tb h', x: r1((px + X(t1)) / 2), y: r1(yy + (dn ? 22 : -9)), 'text-anchor': 'middle' }, 'τ = ' + (f.sw === 'coil' ? fx(f.tau * 1000, 0) + ' ms' : s3(f.tau) + ' s'));
      }
    }
    // The gap, from the dot to the end line.
    // Its label sits beside its own bracket. Where there is room, both go on the dot's left, the side the tangent
    // never crosses (the curve bends away from it there); near the start of the time axis they go on the right, the
    // label high up the bracket, well clear of the tangent, which is still close to the dot at that height.
    if (s.gap !== false && Math.abs(Y(target) - py) > 14) {
      var left = px - 50 >= GX0 - 6, gx = left ? px - 11 : px + 12, ty = Y(target), sg = ty > py ? 1 : -1, ly;
      AV.push(add(mid, 'path', { class: 'brk', d: 'M' + r1(gx + (left ? 5 : -5)) + ' ' + r1(py) + 'H' + r1(gx) + 'V' + r1(ty) + 'H' + r1(gx + (left ? 5 : -5)) }));
      ly = left ? (py + ty) / 2 + 5 : ty - sg * Math.max(12, 0.22 * Math.abs(ty - py)) + 5;
      add(lab, 'text', { class: 'ta h', x: r1(left ? gx - 6 : gx + 7), y: r1(ly), 'text-anchor': left ? 'end' : 'start' }, 'gap');
    }
    add(mid, 'circle', { class: 'dot', cx: r1(px), cy: r1(py), r: 6.5 });
    return { y: GY1 + 34, words: 'A graph of the ' + f.name.replace(/, [AV]$/, '') + (f.sw === 'discharge' ? ' falling to 0' : ' rising to ' + s3(f.V) + ' ' + (f.unit === 'V' ? 'volts' : 'amps')) + ', with a dot at ' + s3(tS) + ' s and its tangent, which meets the end line one time constant later.' };
  }

  // ================= RLC and its roots =================
  function drawRlc(g, s, ask) {
    var m = rlcOf(+C.Rd.get()), back = add(g, 'g', {}), mid = add(g, 'g', {}), lab = add(g, 'g', {}), tmax = cfg.rlc.tmax / 1000, V = m.V, top = 2 * V;
    var X = function (t) { return RX0 + t / tmax * (RX1 - RX0); }, Y = function (v) { return GY1 - v / top * (GY1 - GY0); };
    add(back, 'rect', { class: 'gbox', x: RX0, y: GY0, width: RX1 - RX0, height: GY1 - GY0 });
    [0, V, 2 * V].forEach(function (v) { add(lab, 'text', { class: 'tm', x: RX0 - 8, y: r1(Y(v) + 5), 'text-anchor': 'end' }, s3(v)); });
    [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (k, i) { add(lab, 'text', { class: 'tm', x: r1(X(k * tmax)), y: GY1 + 21, 'text-anchor': i === 0 ? 'start' : 'middle' }, s3(k * cfg.rlc.tmax)); });
    add(lab, 'text', { class: 'tm', x: RX1 + 20, y: GY1 + 21 }, 'ms');
    add(lab, 'text', { class: 'tn', x: RX0, y: GY0 - 14 }, 'capacitor voltage, V');
    AV.push(add(back, 'line', { class: 'level', x1: RX0, y1: r1(Y(V)), x2: RX1, y2: r1(Y(V)) }));
    if (ask === 'shape') askTag(lab, (RX0 + RX1) / 2, (GY0 + GY1) / 2, 56, '?');
    else {
      if (s.envelope && m.kind === 'under') {
        [1, -1].forEach(function (sg) {
          var ep = [];
          for (var j = 0; j <= 160; j++) { var t = tmax * j / 160, v = V * (1 + sg * m.w0 / m.wd * Math.exp(-m.alpha * t)); if (v <= top * 1.02 && v >= -1) ep.push([X(t), Y(Math.min(v, top))]); }
          if (ep.length > 1) AV.push(add(back, 'path', { class: 'env', d: path(ep) }));
        });
        add(lab, 'text', { class: 'tm h', x: r1(X(tmax * 0.62)), y: r1(Y(V * (1 + m.w0 / m.wd * Math.exp(-m.alpha * tmax * 0.62))) - 10), 'text-anchor': 'middle' }, 'dying envelope');
      }
      var pts = [];
      for (var k = 0; k <= 400; k++) { var u = tmax * k / 400; pts.push([X(u), Y(Math.max(Math.min(rlcAt(m, u), top), 0))]); }
      AV.push(add(mid, 'path', { class: 'curve', d: path(pts) }));
      if (s.peak && m.kind === 'under' && Math.PI / m.wd <= tmax) {
        var tp = Math.PI / m.wd, vp = rlcAt(m, tp);
        add(mid, 'circle', { class: 'dot', cx: r1(X(tp)), cy: r1(Y(vp)), r: 5.5 });
        if (ask === 'peak') askTag(lab, X(tp) + 12, Y(vp) - 16, 44, '?', 'start'); else add(lab, 'text', { class: 'tb h', x: r1(X(tp) + 8), y: r1(Y(vp) - 12) }, 'peak ' + s3(vp) + ' V');
      }
    }
    add(lab, 'text', { class: 'tb h', x: RX1 - 4, y: r1(Y(V) + 20), 'text-anchor': 'end' }, s3(V) + ' V supply');
    // The roots, on a small complex plane.
    if (s.plane !== false) {
      var py0 = GY0 + 10, py1 = GY1 - 46, pyc = (py0 + py1) / 2, jx = PX1 - 16, SMAX = 6000, WMAX = 1100;
      var Xs = function (sg) { return jx + sg / SMAX * (jx - PX0 - 8); }, Yw = function (w) { return pyc - w / WMAX * (pyc - py0 - 6); };
      add(back, 'rect', { class: 'plane', x: PX0, y: py0, width: PX1 - PX0, height: py1 - py0 });
      add(back, 'line', { class: 'axis', x1: PX0, y1: r1(pyc), x2: PX1, y2: r1(pyc) });
      add(back, 'line', { class: 'axis', x1: jx, y1: py0, x2: jx, y2: py1 });
      add(lab, 'text', { class: 'tn', x: (PX0 + PX1) / 2, y: GY0 - 14, 'text-anchor': 'middle' }, 'the two roots, s');
      add(lab, 'text', { class: 'tb', x: jx, y: py0 - 6, 'text-anchor': 'middle' }, 'j');
      add(back, 'line', { class: 'guide', x1: r1(Xs(-1000)), y1: r1(pyc - 5), x2: r1(Xs(-1000)), y2: r1(pyc + 5) });
      if (ask === 'roots') askTag(lab, (PX0 + PX1) / 2, pyc - 40, 44, '?');
      else {
        var pts2 = m.kind === 'under' ? [[-m.alpha, m.wd], [-m.alpha, -m.wd]] : m.kind === 'critical' ? [[-m.alpha, 0]] : [[m.s1, 0], [m.s2, 0]];
        pts2.forEach(function (q, i) {
          var x = Xs(Math.max(q[0], -SMAX)), y = Yw(q[1]);
          add(mid, 'circle', { class: 'root', cx: r1(x), cy: r1(y), r: 6 });
          var txt = m.kind === 'under' ? fx(q[0], 0) + (q[1] > 0 ? ' + j' : ' − j') + fx(Math.abs(q[1]), 0) : m.kind === 'critical' ? fx(q[0], 0) + ', twice' : fx(q[0], 0);
          var dy = m.kind === 'under' ? (q[1] > 0 ? 24 : -14) : (i === 0 ? -14 : 26);
          add(lab, 'text', { class: 'tb h', x: r1(Math.min(Math.max(x, PX0 + 50), PX1 - 4)), y: r1(y + dy), 'text-anchor': m.kind === 'under' || x > PX1 - 50 ? 'end' : 'middle' }, txt);
        });
      }
      var caseName = m.kind === 'under' ? ['underdamped:', 'ζ below 1'] : m.kind === 'critical' ? ['critically damped:', 'ζ = 1'] : ['overdamped:', 'ζ above 1'];
      if (ask === 'case' || ask === 'roots') askTag(lab, (PX0 + PX1) / 2, py1 + 24, 44, '?');
      else caseName.forEach(function (t, i) { add(lab, 'text', { class: i ? 't' : 'tb', x: (PX0 + PX1) / 2, y: py1 + 22 + i * 21, 'text-anchor': 'middle' }, t); });
    }
    return { y: GY1 + 34, words: 'A series RLC switched on from rest: the capacitor\'s voltage against time with the ' + s3(V) + ' V supply dashed' + (ask === 'shape' ? '; its shape is the question.' : '.') + (s.plane !== false ? ' Beside it, the equation\'s two roots on a complex plane' + (ask === 'roots' ? ', which are the question.' : ': ' + (m.kind === 'under' ? 'a pair off the flat line, so it swings.' : m.kind === 'critical' ? 'they meet on the flat line.' : 'apart on the flat line, so it creeps.')) : '') };
  }

  // ================= the s-domain circuit, its working and its curve =================
  function lapOf(s) {
    if (s.part === 'L') {
      var c = cfg.coil, a = c.R / c.L, top = c.V / c.L, fin = c.V / c.R;
      return { part: 'L', V: c.V, a: a, top: top, fin: fin, tau: 1 / a, tmax: cfg.rl.tmax, unit: 'A', name: 'coil current, A', out: 'I', low: 'i' };
    }
    var R = +C.Rk.get() * 1000, Cf = cfg.lap.C * 1e-6, RC = R * Cf;
    return { part: 'C', V: cfg.lap.V, R: R, RC: RC, a: 1 / RC, top: cfg.lap.V / RC, fin: cfg.lap.V, tau: RC, tmax: cfg.lap.tmax, unit: 'V', name: 'capacitor voltage, V', out: 'Vc', low: 'vc' };
  }
  var STAGES = ['tf', 'answer', 'split', 'time', 'check'];
  // The working, as [name, expression] lines. Each line has its number and a short action name, the same on every
  // step whichever lines it shows (so "5. Split:" is always the split), then the whole expression written again.
  function workLines(L, ask, which) {
    var n2 = function (v) { return fx(v, 2); }, a = ask === 'a' ? '?' : n2(L.a), V = n2(L.V), lines = [];
    var ex = function () { return Math.abs(L.a - 1) < 1e-9 && ask !== 'a' ? '−t' : '−' + a + 't'; };   // 1 ÷ (10 kΩ × 100 µF) is 1.0000000000000002 in floating point
    var A = ask === 'A' ? '?' : n2(L.fin), B = ask === 'B' ? '?' : '−' + n2(L.fin);
    if (L.part === 'L') {
      var c = cfg.coil;
      if (which('tf')) lines.push(['1. Cover I:', 'I(s) = (' + V + ' ÷ s) ÷ (' + n2(c.R) + ' + ' + n2(c.L) + 's)']);
      if (which('answer')) lines.push(['2. Tidy:', 'I(s) = ' + (ask === 'a' ? '?' : n2(L.top)) + ' ÷ (s(s + ' + a + '))']);
      if (which('split')) lines.push(['3. Split:', 'I(s) = ' + A + ' ÷ s ' + (ask === 'B' ? '+ ? ÷ (s + ' + a + ')' : '− ' + n2(L.fin) + ' ÷ (s + ' + a + ')')]);
      if (which('time')) lines.push(['4. Turn back:', ask === 'time' ? 'i(t) = ?' : 'i(t) = ' + n2(L.fin) + ' − ' + n2(L.fin) + 'e^(' + ex() + ') = ' + n2(L.fin) + '(1 − e^(' + ex() + '))']);
      if (which('check')) lines.push(['5. Check τ:', 'τ = 1 ÷ ' + a + ' s, about ' + (ask === 'a' || ask === 'tau' ? '?' : fx(1000 / L.a, 0)) + ' ms']);
      return lines;
    }
    var RC = L.RC, co = function () { return Math.abs(RC - 1) < 1e-9 ? 's' : n2(RC) + 's'; };
    if (which('tf')) {
      lines.push(['1. Divider:', 'H(s) = (1 ÷ sC) ÷ (R + 1 ÷ sC)']);
      lines.push(['2. Times sC:', ask === 'H' ? 'H(s) = ?' : 'H(s) = 1 ÷ (sRC + 1)']);
      if (ask !== 'H') lines.push(['3. Put in RC:', Math.abs(RC - 1) < 1e-9 ? 'H(s) = 1 ÷ (s + ' + (ask === 'a' ? '?' : '1') + ')' : 'H(s) = 1 ÷ (' + co() + ' + 1) = ' + (ask === 'a' ? '?' : n2(L.a)) + ' ÷ (s + ' + a + ')']);
    }
    if (which('answer')) lines.push(['4. Times input:', Math.abs(RC - 1) < 1e-9 ? L.out + '(s) = (' + V + ' ÷ s) × 1 ÷ (s + ' + a + ') = ' + V + ' ÷ (s(s + ' + a + '))' : L.out + '(s) = ' + V + ' ÷ (s(' + co() + ' + 1)) = ' + (ask === 'a' ? '?' : n2(L.top)) + ' ÷ (s(s + ' + a + '))']);
    if (which('split')) lines.push(['5. Split:', L.out + '(s) = ' + A + ' ÷ s ' + (ask === 'B' ? '+ ? ÷ (s + ' + a + ')' : '− ' + n2(L.fin) + ' ÷ (s + ' + a + ')')]);
    if (which('time')) lines.push(['6. Turn back:', ask === 'time' ? 'vc(t) = ?' : 'vc(t) = ' + V + ' − ' + V + 'e^(' + ex() + ') = ' + V + '(1 − e^(' + ex() + '))']);
    if (which('check')) lines.push(['7. Check at τ:', 'At t = τ = ' + (ask === 'a' || ask === 'tau' ? '?' : n2(RC)) + ' s: vc = ' + V + ' × (1 − 0.368) = ' + (ask === 'v1' ? '?' : n2(L.V * 0.632)) + ' V']);
    return lines;
  }
  // Draws the working from y down: each line's number and name on a small teal label, the expression after it. An
  // expression too long for the row carries on under itself, broken before an "=", so nothing runs off the picture.
  // Returns the y after the last row.
  function drawWork(lab, lines, y) {
    var RIGHT = 550, ROW = 27, W = 0, names = [];
    lines.forEach(function (ln) {   // the names first, so every expression starts at one x, just past the longest name
      var nm = add(lab, 'text', { class: 'wn', x: 16, y: 0 }, ln[0]), w = 0;
      try { w = nm.getComputedTextLength(); } catch (e) { w = 0; } if (!w) w = wOf(ln[0], 16);
      names.push(nm); W = Math.max(W, w);
    });
    lines.forEach(function (ln, i) {
      var cls = i === lines.length - 1 ? 'eqb' : 'eq', nm = names[i];
      nm.setAttribute('y', r1(y));
      var x = 16 + W + 8, parts = ln[1].split(' = '), first = true;
      while (parts.length) {
        var k = parts.length, t = null;
        for (; k >= 1; k--) {
          var str = (first ? '' : '= ') + parts.slice(0, k).join(' = ');
          t = rich(lab, x, y, cls, 'start', str);
          var tw = 0; try { tw = t.getComputedTextLength(); } catch (e) { tw = 0; } if (!tw) tw = wOf(str, 17);
          if (x + tw <= RIGHT || k === 1 || (first && k === 2)) break;
          while (t.previousSibling && t.previousSibling.getAttribute && t.previousSibling.getAttribute('class') === 'askbox' && t.previousSibling !== nm) lab.removeChild(t.previousSibling);
          lab.removeChild(t);
        }
        parts = parts.slice(k); first = false; y += ROW;
      }
    });
    return y;
  }
  function drawLaplace(g, s, ask) {
    var L = lapOf(s), back = add(g, 'g', {}), mid = add(g, 'g', {}), lab = add(g, 'g', {}), coil = L.part === 'L', sw = s.swap !== false;
    // The circuit: the supply on the left, a switch and the resistor along the top, C (or L) down the right.
    var x0 = 44, x1 = 214, y0 = 54, y1 = 178, cy = 116;
    add(mid, 'path', { class: 'wire', d: 'M' + x0 + ' ' + (cy - 6) + 'V' + y0 + 'H64M100 ' + y0 + 'H118M168 ' + y0 + 'H' + x1 + 'V' + (coil ? cy - 26 : cy - 7) + 'M' + x1 + ' ' + (coil ? cy + 26 : cy + 7) + 'V' + y1 + 'H' + x0 + 'V' + (cy + 6) });
    add(mid, 'line', { class: 'plate', x1: x0 - 16, y1: cy - 6, x2: x0 + 16, y2: cy - 6, 'stroke-width': 2.4 });
    add(mid, 'line', { class: 'plate', x1: x0 - 8, y1: cy + 6, x2: x0 + 8, y2: cy + 6, 'stroke-width': 6 });
    add(mid, 'circle', { class: 'term', cx: 64, cy: y0, r: 3.5 }); add(mid, 'circle', { class: 'term', cx: 100, cy: y0, r: 3.5 });
    add(mid, 'line', { class: 'wire', x1: 64, y1: y0, x2: 97, y2: y0 - 3 });
    add(mid, 'rect', { class: 'res', x: 118, y: y0 - 11, width: 50, height: 22 });
    if (coil) { var hd = 'M' + x1 + ' ' + (cy - 26); for (var k = 0; k < 4; k++) hd += 'a13 13 0 0 1 0 13'; add(mid, 'path', { class: 'coil', d: hd }); }
    else { add(mid, 'rect', { class: 'plateC', x: x1 - 18, y: cy - 7, width: 36, height: 3.5 }); add(mid, 'rect', { class: 'plateC', x: x1 - 18, y: cy + 3.5, width: 36, height: 3.5 }); }
    var Rtxt = coil ? fx(cfg.coil.R, 0) + ' Ω' : fx(L.R / 1000, 1) + ' kΩ';
    var tagAt = function (x, y, txt, anchor, asked) {   // a swap on a teal tag (or "?")
      var w = wOf(txt) + 14, xl = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
      if (asked) { askTag(lab, xl + 22, y - 6, 44, '?'); return; }
      add(lab, 'rect', { class: 'swapbox', x: r1(xl), y: r1(y - 18), width: r1(w), height: 25, rx: 6 });
      add(lab, 'text', { class: 'ta', x: r1(xl + w / 2), y: r1(y), 'text-anchor': 'middle' }, txt);
    };
    add(lab, 'text', { class: 'tb', x: x0 + 22, y: cy - 2 }, fx(L.V, 0) + ' V');
    if (sw) tagAt(x0 + 12, cy + 24, fx(L.V, 0) + ' ÷ s', 'start', ask === 'Vs');
    add(lab, 'text', { class: 'tb', x: 143, y: y0 - 20, 'text-anchor': 'middle' }, Rtxt);
    if (sw) tagAt(143, y0 + 36, 'stays ' + Rtxt, 'middle', ask === 'ZR');
    add(lab, 'text', { class: 'tb', x: x1 + 24, y: cy - 4 }, coil ? fx(cfg.coil.L, 0) + ' H' : fx(cfg.lap.C, 0) + ' µF');
    if (sw) tagAt(x1 + 22, cy + 24, coil ? 'sL' : '1 ÷ sC', 'start', ask === (coil ? 'ZL' : 'ZC'));
    add(lab, 'text', { class: 'tm', x: (x0 + x1) / 2 - 10, y: y1 + 24, 'text-anchor': 'middle' }, 'switched on at t = 0, from rest');
    // The curve the table gives back.
    if (s.graph !== false) {
      var top = L.fin * 1.15, X = function (t) { return LX0 + t / L.tmax * (LX1 - LX0); }, Y = function (v) { return LY1 - v / top * (LY1 - LY0); };
      add(back, 'rect', { class: 'gbox', x: LX0, y: LY0, width: LX1 - LX0, height: LY1 - LY0 });
      [0, L.fin].forEach(function (v) { add(lab, 'text', { class: 'tm', x: LX0 - 6, y: r1(Y(v) + 5), 'text-anchor': 'end' }, s3(v)); });
      [0, 0.5, 1].forEach(function (k, i) { add(lab, 'text', { class: 'tm', x: r1(X(k * L.tmax)), y: LY1 + 20, 'text-anchor': i === 0 ? 'start' : i === 2 ? 'end' : 'middle' }, coil ? s3(k * L.tmax * 1000) + (i === 2 ? ' ms' : '') : s3(k * L.tmax) + (i === 2 ? ' s' : '')); });
      add(lab, 'text', { class: 'tn', x: LX1, y: LY0 - 12, 'text-anchor': 'end' }, L.name);
      var lv = L.fin * (1 - Math.exp(-1)), ly = Y(lv);   // drawn exactly; labelled as the lesson works it, 0.632 of the end
      AV.push(add(back, 'line', { class: 'level', x1: LX0, y1: r1(ly), x2: LX1, y2: r1(ly) }));
      if (ask !== 'v1') label(LX1 - 4, ly - 8, '63.2%: ' + fx(L.fin * 0.632, 2) + ' ' + L.unit, 'tb', 'end');
      var pts = [];
      for (var j = 0; j <= 160; j++) { var u = L.tmax * j / 160; pts.push([X(u), Y(L.fin * (1 - Math.exp(-u / L.tau)))]); }
      AV.push(add(mid, 'path', { class: 'curve', d: path(pts) }));
      if (L.tau <= L.tmax) {
        AV.push(add(back, 'line', { class: 'guide', x1: r1(X(L.tau)), y1: r1(ly), x2: r1(X(L.tau)), y2: LY1 }));
        add(mid, 'circle', { class: 'dot', cx: r1(X(L.tau)), cy: r1(ly), r: 5 });
        if (ask === 'tau' || ask === 'a') askTag(lab, X(L.tau) + 6, LY1 - 20, 44, '?', 'start');
        else label(X(L.tau) + 6, LY1 - 10, 'τ = ' + (coil ? fx(L.tau * 1000, 0) + ' ms' : fx(L.tau, 2) + ' s'), 'tb', 'start');
      }
    }
    // The working, a line at a time.
    var w = s.work == null ? 'none' : s.work, which;
    if (Array.isArray(w)) which = function (k) { return w.indexOf(k) >= 0; };
    else { var upto = w === 'all' ? STAGES.length - 1 : STAGES.indexOf(w); which = function (k) { return STAGES.indexOf(k) <= upto; }; }
    var lines = workLines(L, ask, which), y = drawWork(lab, lines, 236);
    return { y: lines.length ? y - 10 : 214, words: 'An s-domain circuit: a ' + fx(L.V, 0) + ' V supply, a switch, ' + Rtxt + ' and ' + (coil ? 'a ' + fx(cfg.coil.L, 0) + ' H coil' : 'a ' + fx(cfg.lap.C, 0) + ' µF capacitor') + ', each with its swap.' + (s.graph !== false ? ' Beside it, the curve against time.' : '') + (lines.length ? ' Under them, ' + lines.length + ' lines of working.' : '') };
  }

  // ---- draw ----
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), v = viewOf(s);
    while (art.firstChild) art.removeChild(art.firstChild);
    LBL = []; AV = [];
    var g = add(art, 'g', {}), r = v === 'rlc' ? drawRlc(g, s, ask) : v === 'laplace' ? drawLaplace(g, s, ask) : drawFirst(g, s, ask);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.round(r.y));
    svg.setAttribute('aria-label', r.words);
    if (LBL.length) K.labels(add(art, 'g', {}), LBL, { avoid: AV, size: 16, gap: 3 });
    readouts(s, v);
  }
  var RLAB = { v: 'Voltage at the dot', gap: 'Gap still left', slope: 'Slope, gap ÷ τ', zeta: 'Damping ratio ζ = α ÷ ω0', alpha: 'α = R ÷ 2L', w0: 'ω0 = 1 ÷ √(LC)', wd: 'Swing speed, √(ω0² − α²)', tau: 'Time constant τ = RC' };
  function readouts(s, v) {
    var want = s.readouts || (v === 'first' ? ['v', 'gap', 'slope'] : v === 'rlc' ? ['zeta'] : []), val = {}, any = false;
    if (v === 'first') {
      var f = firstOf(s), at = firstAt(f, +C[f.slider].get() / f.scale);
      val.v = fx(at.v, f.dp) + ' ' + f.unit; val.gap = fx(at.gap, f.dp) + ' ' + f.unit; val.slope = fx(at.slope, f.dp) + ' ' + f.du;
    } else if (v === 'rlc') {
      var m = rlcOf(+C.Rd.get());
      val.zeta = fx(m.zeta, 2); val.alpha = fx(m.alpha, 0) + ' per s'; val.w0 = fx(m.w0, 0) + ' rad/s'; val.wd = m.kind === 'under' ? fx(m.wd, 0) + ' rad/s' : 'no swing';
    } else { var L = lapOf(s); if (L.part === 'C') val.tau = fx(L.RC, 2) + ' s'; }
    Object.keys(RO).forEach(function (k) {
      var on = want.indexOf(k) >= 0 && val[k] != null;
      RO[k].el.style.display = on ? '' : 'none';
      if (on) { RO[k].el.querySelector('.k-readout-label').textContent = k === 'v' && s.sw === 'coil' ? 'Current at the dot' : RLAB[k]; RO[k].set(val[k]); }
      any = any || on;
    });
    card.readouts.style.display = any ? '' : 'none';
  }
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), v = viewOf(s), ask = askOf(), want = s.controls || (v === 'first' ? ['t'] : v === 'rlc' ? ['R'] : (s.part === 'L' ? [] : ['R'])), f = firstOf(s);
    vis(C.tc, v === 'first' && f.slider === 'tc' && want.indexOf('t') >= 0);
    vis(C.tl, v === 'first' && f.slider === 'tl' && want.indexOf('t') >= 0);
    vis(C.Rd, v === 'rlc' && want.indexOf('R') >= 0 && !/^(zeta|alpha|wd|roots|case|shape|peak)$/.test(ask));
    vis(C.Rk, v === 'laplace' && s.part !== 'L' && want.indexOf('R') >= 0 && !/^(a|tau|H|time|v1)$/.test(ask));
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      rc: deep({ V: 12, R: 10000, C: 100, tmax: 5 }, lesson.rc), rl: deep({ V: 24, R: 48, L: 2, tmax: 0.2 }, lesson.rl),
      rlc: deep({ V: 24, L: 10, C: 100, tmax: 50 }, lesson.rlc), lap: deep({ V: 12, C: 100, tmax: 10 }, lesson.lap), coil: deep({ V: 24, R: 48, L: 2 }, lesson.coil),
      tc: deep({ min: 0, max: 5, step: 0.1, value: 0 }, lesson.tc), tl: deep({ min: 0, max: 200, step: 2, value: 0 }, lesson.tl),
      Rd: deep({ min: 1, max: 60, step: 1, value: 2 }, lesson.Rd), Rk: deep({ min: 5, max: 20, step: 5, value: 10 }, lesson.Rk),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 314', width: '100%', role: 'img', 'aria-label': 'A switching transient' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    var mk = function (id, label, f, snap) { var r = cfg[id]; return K.control({ id: id, label: label, min: r.min, max: r.max, step: r.step, value: r.value, snap: snap, fmt: f, into: card.controls }); };
    C.tc = mk('tc', 'Time', function (v) { return fx(v, 1) + ' s'; });
    C.tl = mk('tl', 'Time', function (v) { return fx(v, 0) + ' ms'; });
    C.Rd = mk('Rd', 'Resistance', function (v) { return fx(v, 0) + ' Ω'; }, [20]);
    C.Rk = mk('Rk', 'Resistance', function (v) { return fx(v, 0) + ' kΩ'; });
    ['v', 'gap', 'slope', 'zeta', 'alpha', 'w0', 'wd', 'tau'].forEach(function (k) { RO[k] = K.readout({ id: k, label: RLAB[k], fmt: function (x) { return String(x); }, into: card.readouts }); });
    K.model(function (p) { var m = rlcOf(+p.Rd); return { zetaN: m.zeta }; });
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand (and the curves checked against their own equations).
    var F = function (sw) { return firstOf({ sw: sw }); };
    K.check('τ = RC = 10 kΩ × 100 µF = 1 s. At the start the gap is 12 V, so the slope is 12 V/s; at 1 s the voltage is 7.6 V, the gap 4.4 V and the slope 4.4 V/s; after 2 s, 10.4 V', function () {
      var f = F('charge'), a = firstAt(f, 0), b = firstAt(f, 1), c = firstAt(f, 2);
      return K.near(f.tau, 1, 1e-12) && K.near(a.slope, 12, 1e-12) && fx(b.v, 1) === '7.6' && fx(b.gap, 1) === '4.4' && fx(b.slope, 1) === '4.4' && fx(c.v, 1) === '10.4';
    });
    K.check('The curve obeys its own equation, dv/dt = (12 − v) ÷ τ, at every instant, so the tangent at any dot meets 12 V exactly one τ later', function () {
      var f = F('charge');
      return K.linspace(0, 4, 21).every(function (t) {
        var a = firstAt(f, t), h = 1e-5, d = (firstAt(f, t + h).v - firstAt(f, t - h).v) / (2 * h);
        return K.near(d, (12 - a.v) / 1, 1e-6) && K.near(a.v + a.slope * f.tau, 12, 1e-9);
      });
    });
    K.check('63.2% after one τ (1 − e^(−1) = 0.632), the gap under 1% after five; emptying leaves 36.8% after one τ; a 2 H coil with 48 Ω on 24 V has τ = 2 ÷ 48, about 42 ms, and reaches 0.632 × 0.5 = 0.32 A in one τ', function () {
      var f = F('charge'), d = F('discharge'), l = F('coil');
      return fx(firstAt(f, 1).v / 12, 3) === '0.632' && firstAt(f, 5).gap / 12 < 0.01 && fx(firstAt(d, 1).v / 12, 3) === '0.368' && fx(l.tau * 1000, 0) === '42' && K.near(l.V, 0.5, 1e-12) && fx(firstAt(l, l.tau).v, 2) === '0.32';
    });
    K.check('The filter (10 mH, 100 µF) at 2 Ω: α = 100 per s, ω0 = 1000 rad/s, ζ = 0.1, roots −100 ± j995, ringing near 158 Hz; at 20 Ω ζ = 1, both roots at −1000; at 60 Ω the roots split to about −172 and −5828', function () {
      var a = rlcOf(2), b = rlcOf(20), c = rlcOf(60);
      return K.near(a.alpha, 100, 1e-9) && K.near(a.w0, 1000, 1e-6) && fx(a.zeta, 2) === '0.1' && a.kind === 'under' && fx(a.wd, 0) === '995' && fx(a.wd / (2 * Math.PI), 0) === '158' &&
        b.kind === 'critical' && K.near(b.alpha, 1000, 1e-6) && c.kind === 'over' && fx(c.s1, 0) === '−172' && fx(c.s2, 0) === '−5828';
    });
    K.check('Every RLC curve starts from rest (0 V, no current) and settles at 24 V; at ζ = 0.1 the first swing peaks near 41.5 V, at ζ = 1 it never passes 24 V; each obeys LC × v\'\' + RC × v\' + v = 24', function () {
      return [2, 20, 45].every(function (R) {
        var m = rlcOf(R), L = 0.01, Cf = 1e-4, h = 1e-6, ok = K.near(rlcAt(m, 0), 0, 1e-9) && K.near(rlcAt(m, 1e-9) / 1e-9, 0, 0.05) && K.near(rlcAt(m, 0.2), 24, 1e-3);
        var t = 0.004, d1 = (rlcAt(m, t + h) - rlcAt(m, t - h)) / (2 * h), d2 = (rlcAt(m, t + h) - 2 * rlcAt(m, t) + rlcAt(m, t - h)) / (h * h);
        return ok && K.near(L * Cf * d2 + R * Cf * d1 + rlcAt(m, t), 24, 0.05);
      }) && fx(rlcAt(rlcOf(2), Math.PI / rlcOf(2).wd), 1) === '41.5' && K.linspace(0, 0.05, 101).every(function (t) { return rlcAt(rlcOf(20), t) <= 24 + 1e-9; });
    });
    K.check('Laplace: 12 ÷ (s(s + 1)) = 12 ÷ s − 12 ÷ (s + 1) (cover-up A = 12, B = −12), so vc(t) = 12(1 − e^(−t)), 7.58 V at 1 s; at 20 kΩ, 12 ÷ (s(2s + 1)) = 6 ÷ (s(s + 0.5)), 7.58 V at 2 s; the coil: 12 ÷ (s(s + 24)) = 0.5 ÷ s − 0.5 ÷ (s + 24)', function () {
      var id = [0.3, 1.7, 5, 40].every(function (s) { return K.near(12 / (s * (s + 1)), 12 / s - 12 / (s + 1), 1e-12) && K.near(12 / (s * (2 * s + 1)), 6 / (s * (s + 0.5)), 1e-12) && K.near(12 / (s * (s + 24)), 0.5 / s - 0.5 / (s + 24), 1e-12); });
      var A = 12 / (0 + 1), B = 12 / (-1);
      return id && A === 12 && B === -12 && fx(12 * (1 - Math.exp(-1)), 2) === '7.59' && fx(12 * (1 - 0.368), 2) === '7.58' && K.near(12 * (1 - Math.exp(-2 / 2)), 12 * (1 - Math.exp(-1)), 1e-12);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.tc) return;
    var v = viewOf(state);
    if (state.t != null && v === 'first') C[firstOf(state).slider].set(state.t, true);
    if (state.R != null && v === 'rlc') C.Rd.set(state.R, true);
    if (state.R != null && v === 'laplace') C.Rk.set(state.R, true);
  }

  return { mount: mount, show: show };
})();
