/* ===== The Argand plane: Module 13's canvas for lesson i1 (Engineering mathematics: complex numbers for AC) =====
   The complex plane, drawn in ohms (or in amps): a flat line through the centre for plain numbers (resistance), an
   upright line for j numbers (reactance; a coil's points up, a capacitor's down), a grid line every 2 Ω out to
   ±20 Ω. Four views:
   'drag'     an arrow from the centre to a dot he drags (it snaps to whole ohms), and two sliders that move the same
              dot ("Across, a" and "Up, b"). Beside the plane, the arrow both ways: rectangular, a + jb, and polar,
              r∠θ (the length by Pythagoras, the angle anticlockwise from the flat line on the right). The × j button
              turns the arrow 90° anticlockwise, its length kept (5 → j5 → −5 → −j5 → 5); ÷ j turns it back,
              clockwise. Each earlier arrow stays, dashed, with its value, and an arc marks each quarter turn.
   'parts'    a resistor's arrow along the flat line, a coil's +jX_L straight up and a capacitor's −jX_C straight down,
              each with its value, the × j and ÷ j quarter turns that put them there, and CIVIL beside each.
   'example'  two impedances (default the motor, 6 + j8 Ω, and its correction capacitor, −j16 Ω), their sum drawn tip
              to tail (6 − j8 Ω, the motor's arrow flipped below the line) and the answer by product over sum,
              Z = Z_1 × Z_2 ÷ (Z_1 + Z_2) = 16∠16.26° Ω. A list beside the plane gives each both ways. (Their product,
              160∠−36.87°, is far off this scale and is never drawn.)
   'amps'     the same two in parallel on the supply (default 230 V): each branch current V ÷ Z as an arrow in amps
              (the motor's 23∠−53.13° A, the capacitor's 14.4∠90° A), added tip to tail into the supply current
              (14.4∠−16.26° A); the plane in amps out to ±25 A, a grid line every 5 A.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made):
     edge                       the plane's reach in Ω, each way (default 20); grid: Ω between grid lines (default 2)
     a: {min, max, value}       the "Across, a" slider in Ω (default −edge to edge in whole ohms, opening on 5)
     b: {min, max, value}       the "Up, b" slider in Ω (default −edge to edge, opening on 0)
     R, XL, XC                  the parts view's resistance and reactances in Ω (defaults 6, 8 and 16)
     V                          the supply in V RMS for the amps view (default 230); ampsEdge, ampsGrid (defaults 25, 5)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'drag' (default) | 'parts' | 'example' | 'amps'
     ---- drag ----
     a, b       the dragged arrow on entering, in Ω (left out: kept as it was)
     controls   any of 'a', 'b' (the sliders; the dot drags whenever either shows), 'xj' (the × j button), 'dj' (÷ j)
                (default ['a', 'b', 'xj']). Two sliders at most: these two.
     turns      on entering, the arrow makes this many quarter turns anticlockwise (× j each), one after another,
                from a + jb, leaving each earlier arrow dashed (default 0). While a question is open it waits at the
                start, and turns once the question is answered.
     trail      false: no dashed earlier arrows or arcs (default true)
     legs       true: the arrow's flat side and upright side dashed, labelled a and b, the arrow labelled r, and the
                angle θ shaded in its wedge (the right-angled triangle Pythagoras and TOA work on)
     times      [wa, wb]: a second arrow w = wa + jwb (teal) and the product z × w (navy, when it fits the plane):
                the lengths multiply and the angles add. Beside the plane, w and z × w in polar.
     ---- parts ----
     parts      any of 'R', 'L', 'C' (default ['L', 'C'])
     civil      true: under each reactance, "V leads I" (coil) or "I leads V" (capacitor)
     ---- example and amps ----
     z1, z2     [a, b] each, in Ω (defaults [6, 8] and [0, -16]); names: [two names] (default ['motor', 'capacitor'])
     show       example: any of 'z1', 'z2', 'sum', 'answer' (default ['z1', 'z2']); with 'sum', z2 is drawn from z1's tip.
                amps: any of 'I1', 'I2', 'I' (default all three); with 'I', I2 is drawn from I1's tip.
     circuit    true: the two in parallel on the supply, drawn small in the empty top-left quarter
     ---- every view ----
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                drag: 'rect' | 'polar' (that form) | 'r' | 'theta' (that part of the polar form, and its leg label) |
                'tip' (where the turns land: the arrow waits at the start, both forms show "?") | 'prod' (z × w);
                parts: 'L' | 'C' | 'R' (that arrow's value);
                example: 'sum' | 'answer' (that arrow and both its forms) | 'sum.polar' | 'answer.polar' | 'z1.polar' |
                'z2.polar' | 'answer.rect' (one form only);
                amps: 'I1' | 'I2' | 'I' (that arrow and its forms) | 'I.polar' | 'I1.rect' (one form only).
   Changes after review (12 Dec): an axis tick label ("10", "j10") that an arrow would run through moves to the
   other side of its axis (above the flat line, or left of the upright one), and is left off if both sides are
   crossed or an arrow's name is meant to sit beside the other spot; in the example view the second impedance's name sits further down its arrow when drawn tip to tail, so
   the answer arrow no longer crosses it.
   Every number is a control, a value the lesson names, or worked by the rules it teaches (Pythagoras, TOA, × j as a
   quarter turn, multiply the lengths and add the angles, product over sum, I = V ÷ Z).
*/
const CANVAS = (function () {
  var RAD = Math.PI / 180;
  var OX = 190, OY = 202, PR = 172;      // the plane's centre and its half-width in drawing units
  var COL = 384;                         // the list beside the plane starts here
  var TURN_S = 0.7;                      // seconds a quarter turn takes on screen (drawing pace only)

  var cfg, card, svg, art, grip, cA, cB, bXj, bDj, anim, last = null;
  var trail = [], queue = 0, TURN = null, expect = { a: null, b: null }, wasAsking = false;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view || 'drag'; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }

  // ---- numbers as the canvas writes them ----
  function fx(v, d) {   // at most d decimals, trailing zeros dropped, a true minus
    if (!isFinite(v)) return '—';
    var p = Math.pow(10, d == null ? 2 : d), r = Math.round(v * p) / p;
    if (Math.abs(r) < 1e-12) r = 0;
    return String(r).replace('-', '−');
  }
  function s3(v) { if (!isFinite(v)) return '—'; if (Math.abs(v) < 1e-9) return '0'; return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function rectOf(a, b, unit, f) {
    f = f || fx;
    var A = Math.abs(a) < 1e-9 ? 0 : a, B = Math.abs(b) < 1e-9 ? 0 : b, u = unit ? ' ' + unit : '';
    if (!B) return f(A) + u;
    var jb = 'j' + f(Math.abs(B));
    if (!A) return (B < 0 ? '−' : '') + jb + u;
    return f(A) + (B < 0 ? ' − ' : ' + ') + jb + u;
  }
  function angOf(a, b) { if (Math.abs(a) < 1e-12 && Math.abs(b) < 1e-12) return 0; var d = Math.atan2(b, a) / RAD; if (d <= -180 + 1e-9) d += 360; return d; }
  function polarOf(a, b, unit, f) { f = f || fx; return f(Math.hypot(a, b)) + '∠' + fx(angOf(a, b), 2) + '°' + (unit ? ' ' + unit : ''); }

  // ---- complex arithmetic ----
  function cx(a, b) { return { a: a, b: b }; }
  function cadd(p, q) { return cx(p.a + q.a, p.b + q.b); }
  function cmul(p, q) { return cx(p.a * q.a - p.b * q.b, p.a * q.b + p.b * q.a); }
  function cdiv(p, q) { var d = q.a * q.a + q.b * q.b; return cx((p.a * q.a + p.b * q.b) / d, (p.b * q.a - p.a * q.b) / d); }
  function rot(p, dir) { return dir > 0 ? cx(-p.b, p.a) : cx(p.b, -p.a); }   // × j (dir 1) or ÷ j (dir −1)
  function par(z1, z2) { return cdiv(cmul(z1, z2), cadd(z1, z2)); }          // product over sum

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  var SUB = /([A-Za-z])_([A-Za-z0-9]+)/;
  function txt(parent, x, y, cls, anchor, s) {   // "X_L" draws the L lowered, the same size (so it stays readable)
    var t = add(parent, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' });
    var rest = String(s), m, down = false;
    while ((m = SUB.exec(rest))) {
      var a = K.svg('tspan', down ? { dy: -4 } : {}); a.textContent = rest.slice(0, m.index) + m[1]; t.appendChild(a);
      var b = K.svg('tspan', { dy: 4 }); b.textContent = m[2]; t.appendChild(b);
      down = true; rest = rest.slice(m.index + m[0].length);
    }
    if (rest || !t.childNodes.length) { var c = K.svg('tspan', down ? { dy: -4 } : {}); c.textContent = rest; t.appendChild(c); }
    return t;
  }
  function wOf(s, size) { return String(s).replace(/_/g, '').length * (size || 16) * 0.56; }
  function askTag(g, x, y, w, s, anchor) {
    var h = 32, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x0 + w / 2), y: r1(y + 8), 'text-anchor': 'middle' }, s);
  }
  function head(g, x, y, ang, size, cls) {   // a filled arrowhead with its point at (x, y), pointing along ang
    var c = Math.cos(ang), s = Math.sin(ang), L = size * 1.7, W = size * 0.8;
    add(g, 'path', { class: cls, d: 'M' + r1(x) + ' ' + r1(y) + 'L' + r1(x - L * c - W * s) + ' ' + r1(y - L * s + W * c) + 'L' + r1(x - L * c + W * s) + ' ' + r1(y - L * s - W * c) + 'Z' });
  }
  function arrowP(g, x1, y1, x2, y2, kind) {   // a line with a head, in drawing units
    var len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 2) return;
    var ang = Math.atan2(y2 - y1, x2 - x1), hl = kind === 'Sum' || kind === 'Old' ? 9 : 11;
    var ex = len > hl ? x2 - (hl - 2) * Math.cos(ang) : x1, ey = len > hl ? y2 - (hl - 2) * Math.sin(ang) : y1;
    AV.push(add(g, 'line', { class: 'v' + kind, x1: r1(x1), y1: r1(y1), x2: r1(ex), y2: r1(ey) }));
    SEG.push([x1, y1, x2, y2]);
    head(g, x2, y2, ang, kind === 'Sum' || kind === 'Old' ? 5.5 : 6.5, 'h' + kind);
    AV.push(g.lastChild);
  }
  var K_ = function () { return PR / cfg.E; };
  function X(a) { return OX + a * K_(); }
  function Y(b) { return OY - b * K_(); }
  function vec(g, from, z, kind) { arrowP(g, X(from.a), Y(from.b), X(from.a + z.a), Y(from.b + z.b), kind); }
  // A label beside an arrow: off its middle (or near its tip), on one side; placed at the end of the redraw by
  // K.labels, which moves it clear of every arrow, axis and other label.
  var LBL = [], AV = [], SEG = [];   // SEG: every arrow drawn, as [x1, y1, x2, y2], for the tick labels to keep off
  function nameAt(g, from, z, text, cls, opt) {
    opt = opt || {};
    var t = opt.at == null ? 0.55 : opt.at, x = X(from.a + z.a * t), y = Y(from.b + z.b * t);
    var dx = X(from.a + z.a) - X(from.a), dy = Y(from.b + z.b) - Y(from.b), L = Math.hypot(dx, dy) || 1;
    if (opt.tip) {   // beyond the tip, along the arrow
      var ux = dx / L, uy = dy / L;
      LBL.push({ x: r1(X(from.a + z.a) + ux * 14), y: r1(Y(from.b + z.b) + uy * 14 + 5 + (uy < -0.5 ? -4 : uy > 0.5 ? 8 : 0)), text: text, anchor: Math.abs(ux) < 0.35 ? 'middle' : ux > 0 ? 'start' : 'end', class: cls + ' h', size: 16 });
      return;
    }
    var side = opt.side || 1, nx = -dy / L * side, ny = dx / L * side, off = opt.off || 16;
    var px = x + nx * off, py = y + ny * off + 5;
    var anchor = Math.abs(nx) < 0.35 ? 'middle' : nx > 0 ? 'start' : 'end';
    LBL.push({ x: r1(px), y: r1(py), text: text, anchor: anchor, class: cls + ' h', size: 16 });
  }
  // The side of an arrow away from the flat line (so its label clears the angle's wedge).
  function awaySide(z) { var dx = z.a; if (Math.abs(z.b) < 1e-9) return -1; return z.b > 0 ? (dx >= 0 ? -1 : 1) : (dx >= 0 ? 1 : -1); }

  // ---- the plane: its grid, axes, ticks and names ----
  function plane(g, s, over) {
    var E = cfg.E, G = cfg.G, x0 = OX - PR, y0 = OY - PR, amps = viewOf(s) === 'amps';
    add(g, 'rect', { class: 'plane', x: x0, y: y0, width: 2 * PR, height: 2 * PR });
    for (var v = -E; v <= E + 1e-9; v += G) {
      if (Math.abs(v) < 1e-9) continue;
      add(g, 'line', { class: 'grid', x1: r1(X(v)), y1: y0, x2: r1(X(v)), y2: y0 + 2 * PR });
      add(g, 'line', { class: 'grid', x1: x0, y1: r1(Y(v)), x2: x0 + 2 * PR, y2: r1(Y(v)) });
    }
    AV.push(add(g, 'line', { class: 'axis', x1: x0, y1: OY, x2: x0 + 2 * PR, y2: OY }));
    AV.push(add(g, 'line', { class: 'axis', x1: OX, y1: y0, x2: OX, y2: y0 + 2 * PR }));
    void over;   // the ticks are drawn by ticks(), after the arrows, so they can keep off them
    txt(g, OX, y0 - 10, 'ta', 'middle', amps ? 'up: the j part, in A' : 'up: j numbers, reactance in Ω');
    txt(g, OX, y0 + 2 * PR + 22, 'ta', 'middle', amps ? 'across: the plain part, in A' : 'across: plain numbers, resistance in Ω');
  }

  // The ticks go on top of the arrows, on a halo. One an arrow would run through moves to the other side of its
  // axis; if both sides are crossed it is left off (the grid still counts the squares).
  function crossed(x0, y0, x1, y1) {
    return SEG.some(function (q) {
      for (var i = 0; i <= 40; i++) { var x = q[0] + (q[2] - q[0]) * i / 40, y = q[1] + (q[3] - q[1]) * i / 40; if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true; }
      return false;
    });
  }
  function ticks(over) {
    var E = cfg.E;
    [10, 20, -10, -20].forEach(function (w) {
      if (Math.abs(w) > E) return;
      var s = fx(w, 0), hw = wOf(s, 16) / 2 + 3, x = X(w);
      [OY + 21, OY - 9].some(function (y, k) {
        if (crossed(x - hw, y - 15, x + hw, y + 4)) return false;
        // Above the line is where arrow names go: move there only if no name is meant to sit close by.
        if (k && LBL.some(function (l) { return Math.abs(l.y - y) < 26 && Math.abs(l.x - x) < hw + 60; })) return false;
        txt(over, x, y, 'tm h', 'middle', s); return true;
      });
    });
    [10, -10].forEach(function (w) {
      var s = (w < 0 ? '−' : '') + 'j' + fx(Math.abs(w), 0), tw = wOf(s, 16) + 4, y = Y(w) + 6;
      [[OX + 8, 'start'], [OX - 8, 'end']].some(function (q) {
        var x0 = q[1] === 'start' ? q[0] - 2 : q[0] - tw, x1 = x0 + tw + 2;
        if (crossed(x0, y - 15, x1, y + 4)) return false; txt(over, q[0], y, 'tm h', q[1], s); return true;
      });
    });
  }

  // ---- the list beside the plane: a name, then the two forms ----
  function entry(g, y, name, cls, rect, polar) {
    txt(g, COL, y, cls, 'start', name);
    if (rect === '?' && polar === '?') { add(g, 'rect', { class: 'askbox', x: COL, y: y + 8, width: 56, height: 46, rx: 8 }); add(g, 'text', { class: 'q', x: COL + 28, y: y + 39, 'text-anchor': 'middle' }, '?'); return y + 82; }
    [rect, polar].forEach(function (v, k) {
      var yy = y + 24 + k * 23;
      if (v === '?') { add(g, 'rect', { class: 'askbox', x: COL, y: yy - 17, width: 44, height: 22, rx: 6 }); add(g, 'text', { class: 'q2', x: COL + 22, y: yy, 'text-anchor': 'middle' }, '?'); }
      else txt(g, COL, yy, 't', 'start', v);
    });
    return y + 82;
  }

  // ---- the views ----
  function drawDrag(g, s, p, ask) {
    var z = cx(+p.a, +p.b), lab = add(g, 'g', {}), arrows = add(g, 'g', {}), names = add(g, 'g', {});
    var waiting = ask === 'tip';
    // The arrow being turned, part way round.
    var zNow = z;
    if (TURN) {
      var e = K.ease(Math.min(TURN.t, 1)), r = Math.hypot(TURN.from.a, TURN.from.b), th = Math.atan2(TURN.from.b, TURN.from.a) + TURN.dir * e * Math.PI / 2;
      zNow = cx(r * Math.cos(th), r * Math.sin(th));
    }
    var showTrail = s.trail !== false && !waiting;
    // Arcs for each quarter turn made, then the earlier arrows, dashed, each with its value.
    if (showTrail && trail.length) {
      trail.forEach(function (q, i) {
        var from = q.z, to = i + 1 < trail.length ? trail[i + 1].z : (TURN ? null : z);
        if (!to) return;
        var a0 = Math.atan2(from.b, from.a), a1 = a0 + q.dir * Math.PI / 2, key = Math.round(((Math.min(a0, a1) / (Math.PI / 2)) % 4 + 4) % 4);
        var again = trail.slice(0, i).filter(function (pq) { var b0 = Math.atan2(pq.z.b, pq.z.a), b1 = b0 + pq.dir * Math.PI / 2; return Math.round(((Math.min(b0, b1) / (Math.PI / 2)) % 4 + 4) % 4) === key; }).length;
        var ra = 30 + 30 * again;
        var sx = OX + ra * Math.cos(a0), sy = OY - ra * Math.sin(a0), ex = OX + ra * Math.cos(a1), ey = OY - ra * Math.sin(a1);
        add(arrows, 'path', { class: 'arc', d: 'M' + r1(sx) + ' ' + r1(sy) + 'A' + ra + ' ' + ra + ' 0 0 ' + (q.dir > 0 ? 0 : 1) + ' ' + r1(ex) + ' ' + r1(ey) });
        head(arrows, ex, ey, Math.atan2(-(Math.cos(a1)) * q.dir, -Math.sin(a1) * q.dir) , 4, 'arcH');
        var am = a0 + q.dir * Math.PI / 4;
        txt(names, OX + (ra + 20) * Math.cos(am), OY - (ra + 20) * Math.sin(am) + 6, 'ta h', 'middle', q.dir > 0 ? '× j' : '÷ j');
      });
      trail.forEach(function (q) {
        vec(arrows, cx(0, 0), q.z, 'Old');
        var L = Math.hypot(q.z.a, q.z.b) || 1, ux = q.z.a / L, uy = q.z.b / L;
        var tx = X(q.z.a) + ux * 16, ty = Y(q.z.b) - uy * 16 + 6;
        txt(names, tx, ty, 'tm h', Math.abs(ux) < 0.4 ? 'middle' : ux > 0 ? 'start' : 'end', rectOf(q.z.a, q.z.b, ''));
      });
    }
    // The legs of its right-angled triangle, its length r and its angle θ.
    var r = Math.hypot(z.a, z.b), th = angOf(z.a, z.b);
    if (s.legs && !TURN && r > 0) {
      if (Math.abs(z.a) > 0 && Math.abs(z.b) > 0) {
        add(arrows, 'line', { class: 'leg', x1: OX, y1: OY, x2: r1(X(z.a)), y2: OY });
        add(arrows, 'line', { class: 'leg', x1: r1(X(z.a)), y1: OY, x2: r1(X(z.a)), y2: r1(Y(z.b)) });
      }
      if (Math.abs(th) >= 12 && r * K_() > 46) {
        var rw = 34, a1 = th * RAD;
        add(arrows, 'path', { class: 'wedge', d: 'M' + OX + ' ' + OY + 'L' + (OX + rw) + ' ' + OY + 'A' + rw + ' ' + rw + ' 0 ' + (Math.abs(th) > 180 ? 1 : 0) + ' ' + (th > 0 ? 0 : 1) + ' ' + r1(OX + rw * Math.cos(a1)) + ' ' + r1(OY - rw * Math.sin(a1)) + 'Z' });
        var am = a1 / 2;
        txt(names, OX + 48 * Math.cos(am), OY - 48 * Math.sin(am) + 6, 'tb h', 'middle', ask === 'theta' ? '?' : 'θ');
      }
      if (Math.abs(z.a) > 1) txt(names, (OX + X(z.a)) / 2, OY + (z.b >= 0 ? 22 : -10), 'tb h', 'middle', 'a');
      if (Math.abs(z.b) > 1) txt(names, X(z.a) + (z.a >= 0 ? 10 : -10), (OY + Y(z.b)) / 2 + 6, 'tb h', z.a >= 0 ? 'start' : 'end', 'b');
      nameAt(names, cx(0, 0), z, ask === 'r' ? 'r = ?' : 'r', 'tn', { side: awaySide(z), off: 15, at: 0.5 });
    }
    // A second arrow w and the product z × w.
    var w = Array.isArray(s.times) ? cx(+s.times[0], +s.times[1]) : null, zw = w ? cmul(z, w) : null;
    if (w) {
      vec(arrows, cx(0, 0), w, 'L');
      nameAt(names, cx(0, 0), w, 'w', 'ta', { side: -1 });
      if (ask !== 'prod' && Math.hypot(zw.a, zw.b) <= cfg.E * 1.02) { vec(arrows, cx(0, 0), zw, 'Main'); nameAt(names, cx(0, 0), zw, 'z × w', 'tn', { side: 1 }); }
    }
    // The arrow itself (at its start while a question about where it lands is open).
    vec(arrows, cx(0, 0), zNow, 'Main');
    if (w) nameAt(names, cx(0, 0), zNow, 'z', 'tn', { side: 1, at: 0.45 });
    // Beside the plane: the arrow both ways.
    var hideR = ask === 'rect' || waiting, hideP = ask === 'polar' || waiting;
    var formR = TURN ? rectOf(TURN.from.a, TURN.from.b, cfg.unit) : rectOf(z.a, z.b, cfg.unit);
    var pz = TURN ? TURN.from : z, formP = polarOf(pz.a, pz.b, cfg.unit);
    if (ask === 'r') formP = '?∠' + fx(angOf(pz.a, pz.b), 2) + '° ' + cfg.unit;
    if (ask === 'theta') formP = fx(Math.hypot(pz.a, pz.b)) + '∠? ' + cfg.unit;
    if (s.forms !== false) {
      txt(lab, COL, 52, 'ta', 'start', 'rectangular');
      add(lab, 'rect', { class: 'disp', x: COL, y: 64, width: 164, height: 38, rx: 6 });
      if (hideR) askTag(lab, COL + 82, 83, 56, '?'); else txt(lab, COL + 82, 90, 'rd', 'middle', formR);
      txt(lab, COL, 136, 'ta', 'start', 'polar');
      add(lab, 'rect', { class: 'disp', x: COL, y: 148, width: 164, height: 38, rx: 6 });
      if (hideP) askTag(lab, COL + 82, 167, 56, '?'); else txt(lab, COL + 82, 174, 'rd', 'middle', formP);
    }
    var y = 222;
    if (w) {
      txt(lab, COL, y, 'ta', 'start', 'w'); txt(lab, COL + 24, y, 't', 'start', polarOf(w.a, w.b, '')); y += 26;
      txt(lab, COL, y, 'tn', 'start', 'z × w');
      if (ask === 'prod') askTag(lab, COL + 60, y - 6, 56, '?', 'start'); else txt(lab, COL + 60, y, 't', 'start', polarOf(zw.a, zw.b, '') + (Math.hypot(zw.a, zw.b) > cfg.E * 1.02 ? ', off the plane' : ''));
      y += 34;
    }
    if (showTrail && trail.length) {
      add(lab, 'line', { class: 'vOld', x1: COL, y1: y - 5, x2: COL + 30, y2: y - 5 });
      txt(lab, COL + 38, y, 'tm', 'start', 'before the turn');
    }
    if (waiting) { var tq = new Array(Math.max(1, +S().turns || 1) + 1).join('× j ') + '= ?'; askTag(lab, COL + 82, y, Math.min(160, wOf(tq, 22) * 0.92 + 16), tq); }
    return 'The complex plane in ohms, with an arrow from the centre to ' + (waiting ? 'its starting point; where it lands is the question.' :
      (hideR ? 'a dot (its form is the question).' : rectOf(z.a, z.b, 'ohms') + ', which is ' + (hideP ? 'the question in polar form.' : polarOf(z.a, z.b, 'ohms') + '.'))) +
      (showTrail && trail.length ? ' Its earlier places are dashed, a quarter turn apart.' : '') + (s.legs ? ' Its flat and upright sides are dashed, with the angle shaded.' : '');
  }

  function drawParts(g, s, ask) {
    var lab = add(g, 'g', {}), arrows = add(g, 'g', {}), parts = s.parts || ['L', 'C'], o = cx(0, 0);
    var R = s.R != null ? +s.R : cfg.R, XL = s.XL != null ? +s.XL : cfg.XL, XC = s.XC != null ? +s.XC : cfg.XC;
    var u = ' ' + cfg.unit;
    function turnArc(dir) {   // the quarter turn from the flat line that puts a reactance where it points
      var ra = 40, a1 = dir * Math.PI / 2, ex = OX + ra * Math.cos(a1), ey = OY - ra * Math.sin(a1);
      add(arrows, 'path', { class: 'arc', d: 'M' + (OX + ra) + ' ' + OY + 'A' + ra + ' ' + ra + ' 0 0 ' + (dir > 0 ? 0 : 1) + ' ' + r1(ex) + ' ' + r1(ey) });
      head(arrows, ex, ey, dir > 0 ? Math.PI : Math.PI, 4.5, 'arcH');
      txt(lab, OX + 60 * Math.cos(dir * Math.PI / 4), OY - 60 * Math.sin(dir * Math.PI / 4) + 6, 'ta h', 'middle', dir > 0 ? '× j' : '÷ j');
    }
    if (parts.indexOf('R') >= 0) {
      vec(arrows, o, cx(R, 0), 'R');
      var rx = Math.max(OX + 50, X(R) - 10);   // clear of the quarter-turn arcs
      if (ask === 'R') askTag(lab, rx, OY - 26, 56, '?', 'start');
      else txt(lab, rx, OY - 12, 'tb h', 'start', 'resistor ' + fx(R) + u);
    }
    if (parts.indexOf('L') >= 0) {
      vec(arrows, o, cx(0, XL), 'L'); turnArc(1);
      txt(lab, OX - 14, Y(XL) - 24, 'ta h', 'end', 'coil');
      if (ask === 'L') askTag(lab, OX - 14, Y(XL) - 2, 56, '?', 'end'); else txt(lab, OX - 14, Y(XL) - 2, 'ta h', 'end', '+jX_L = +j' + fx(XL) + u);
      if (s.civil) txt(lab, OX - 14, Y(XL) + 22, 'tm h', 'end', 'V leads I');
    }
    if (parts.indexOf('C') >= 0) {
      vec(arrows, o, cx(0, -XC), 'C'); turnArc(-1);
      txt(lab, OX - 14, Y(-XC) - (s.civil ? 50 : 28), 'tc3 h', 'end', 'capacitor');
      if (ask === 'C') askTag(lab, OX - 14, Y(-XC) - (s.civil ? 32 : 10), 56, '?', 'end'); else txt(lab, OX - 14, Y(-XC) - (s.civil ? 26 : 4), 'tc3 h', 'end', '−jX_C = −j' + fx(XC) + u);
      if (s.civil) txt(lab, OX - 14, Y(-XC) - 2, 'tm h', 'end', 'I leads V');
    }
    var y = 52;
    txt(lab, COL, y, 'ta', 'start', 'the rule');
    txt(lab, COL, y + 26, 't', 'start', '× j: quarter turn'); txt(lab, COL, y + 48, 't', 'start', 'anticlockwise');
    txt(lab, COL, y + 82, 't', 'start', '÷ j: quarter turn'); txt(lab, COL, y + 104, 't', 'start', 'back, clockwise');
    txt(lab, COL, y + 138, 'tb', 'start', '1 ÷ j = −j');
    return 'The complex plane in ohms with ' + parts.map(function (k) { return k === 'R' ? 'a resistor\'s arrow along the flat line' : k === 'L' ? 'a coil\'s reactance straight up, +j' : 'a capacitor\'s reactance straight down, −j'; }).join(', ') + '. Times j turns a quarter turn anticlockwise; divide by j turns back, clockwise.';
  }

  function namesOf(s) { return Array.isArray(s.names) && s.names.length === 2 ? s.names : ['motor', 'capacitor']; }
  function zOf(s, k) { var d = k === 1 ? [6, 8] : [0, -16], v = Array.isArray(s['z' + k]) ? s['z' + k] : d; return cx(+v[0], +v[1]); }

  function drawExample(g, s, ask) {
    var lab = add(g, 'g', {}), arrows = add(g, 'g', {}), names = namesOf(s), z1 = zOf(s, 1), z2 = zOf(s, 2), o = cx(0, 0);
    var sum = cadd(z1, z2), ans = par(z1, z2), show = s.show || ['z1', 'z2'], has = function (k) { return show.indexOf(k) >= 0; };
    var u = cfg.unit, y = 52;
    var hid = function (k) { return ask === k; }, hidF = function (k, f) { return ask === k || ask === k + '.' + f; };
    if (has('z1')) { vec(arrows, o, z1, 'L'); nameAt(lab, o, z1, names[0], 'ta', { tip: true }); }
    if (has('z2')) {
      var from = has('sum') && has('z1') ? z1 : o;
      vec(arrows, from, z2, 'C'); nameAt(lab, from, z2, names[1], 'tc3', { side: from === o ? 1 : -1, at: from === o ? 0.62 : 0.72 });
    }
    if (has('sum') && !hid('sum')) { vec(arrows, o, sum, 'Sum'); nameAt(lab, o, sum, 'sum', 'tb', { side: -1, at: 0.5 }); }
    if (has('answer') && !hid('answer')) { vec(arrows, o, ans, 'Main'); nameAt(lab, o, ans, 'answer', 'tn', { side: 1, at: 0.72, off: 14 }); }
    if (has('z1')) y = entry(lab, y, names[0], 'ta', rectOf(z1.a, z1.b, u), hidF('z1', 'polar') ? '?' : polarOf(z1.a, z1.b, u));
    if (has('z2')) y = entry(lab, y, names[1], 'tc3', rectOf(z2.a, z2.b, u), hidF('z2', 'polar') ? '?' : polarOf(z2.a, z2.b, u));
    if (has('sum')) y = entry(lab, y, 'sum', 'tb', hidF('sum', 'rect') ? '?' : rectOf(sum.a, sum.b, u), hidF('sum', 'polar') ? '?' : polarOf(sum.a, sum.b, u));
    if (has('answer')) y = entry(lab, y, 'answer', 'tn', hidF('answer', 'rect') ? '?' : rectOf(ans.a, ans.b, u), hidF('answer', 'polar') ? '?' : polarOf(ans.a, ans.b, u));
    if (s.circuit) inset(g, names);
    var words = 'The complex plane in ohms: the ' + names[0] + ', ' + rectOf(z1.a, z1.b, 'ohms') + ', and the ' + names[1] + ', ' + rectOf(z2.a, z2.b, 'ohms');
    if (has('sum')) words += hid('sum') ? '; their sum is the question' : '; their sum, drawn tip to tail, ' + rectOf(sum.a, sum.b, 'ohms');
    if (has('answer')) words += hid('answer') ? '; the two in parallel are the question' : '; the two in parallel, by product over sum, ' + polarOf(ans.a, ans.b, 'ohms');
    return words + '.';
  }

  function drawAmps(g, s, ask) {
    var lab = add(g, 'g', {}), arrows = add(g, 'g', {}), names = namesOf(s), z1 = zOf(s, 1), z2 = zOf(s, 2), o = cx(0, 0), V = cx(cfg.V, 0);
    var I1 = cdiv(V, z1), I2 = cdiv(V, z2), I = cadd(I1, I2), show = s.show || ['I1', 'I2', 'I'], has = function (k) { return show.indexOf(k) >= 0; };
    var hid = function (k) { return ask === k; }, hidF = function (k, f) { return ask === k || ask === k + '.' + f; }, y = 52;
    if (has('I1') && !hid('I1')) { vec(arrows, o, I1, 'L'); nameAt(lab, o, I1, names[0], 'ta', { side: awaySide(I1), at: 0.35 }); }
    if (has('I2') && !hid('I2')) {
      var from = has('I') && has('I1') ? I1 : o;
      vec(arrows, from, I2, 'C'); nameAt(lab, from, I2, names[1], 'tc3', { side: from === o ? awaySide(I2) : 1, at: 0.5 });
    }
    if (has('I') && !hid('I')) { vec(arrows, o, I, 'Main'); nameAt(lab, o, I, 'supply', 'tn', { side: -awaySide(I), at: 0.75 }); }
    if (has('I1')) y = entry(lab, y, names[0], 'ta', hidF('I1', 'rect') ? '?' : rectOf(I1.a, I1.b, 'A', s3), hidF('I1', 'polar') ? '?' : polarOf(I1.a, I1.b, 'A', s3));
    if (has('I2')) y = entry(lab, y, names[1], 'tc3', hidF('I2', 'rect') ? '?' : rectOf(I2.a, I2.b, 'A', s3), hidF('I2', 'polar') ? '?' : polarOf(I2.a, I2.b, 'A', s3));
    if (has('I')) y = entry(lab, y, 'supply', 'tn', hidF('I', 'rect') ? '?' : rectOf(I.a, I.b, 'A', s3), hidF('I', 'polar') ? '?' : polarOf(I.a, I.b, 'A', s3));
    if (s.circuit) inset(g, names);
    return 'The complex plane in amps: the ' + names[0] + '\'s current and the ' + names[1] + '\'s current from the ' + fx(cfg.V, 0) + ' V supply' +
      (has('I') ? (hid('I') ? ', added tip to tail; the supply current is the question.' : ', added tip to tail into the supply current, ' + polarOf(I.a, I.b, 'amps', s3) + '.') : '.');
  }

  // The two in parallel on the supply, small, in the plane's empty top-left quarter.
  function inset(g, names) {
    var x0 = OX - PR + 6, y0 = OY - PR + 6, w = 140, h = 128, top = y0 + 40, bot = y0 + h - 30, sx = x0 + 28, mx = x0 + 76, cxp = x0 + 118;
    var b = add(g, 'g', {});
    AV.push(add(b, 'rect', { class: 'inset', x: x0, y: y0, width: w, height: h, rx: 8 }));
    add(b, 'path', { class: 'wire', d: 'M' + sx + ' ' + top + 'H' + cxp + 'V' + ((top + bot) / 2 - 6) + 'M' + cxp + ' ' + ((top + bot) / 2 + 6) + 'V' + bot + 'H' + sx + 'V' + ((top + bot) / 2 + 15) + 'M' + sx + ' ' + ((top + bot) / 2 - 15) + 'V' + top +
      'M' + mx + ' ' + top + 'V' + ((top + bot) / 2 - 15) + 'M' + mx + ' ' + ((top + bot) / 2 + 15) + 'V' + bot });
    var my = (top + bot) / 2;
    add(b, 'circle', { class: 'part', cx: sx, cy: my, r: 15 });
    add(b, 'path', { class: 'wire', d: 'M' + (sx - 8) + ' ' + my + 'c3 -7 5 -7 8 0s5 7 8 0' });
    add(b, 'circle', { class: 'part', cx: mx, cy: my, r: 15 });
    add(b, 'text', { class: 'let', x: mx, y: my + 6, 'text-anchor': 'middle' }, 'M');
    add(b, 'rect', { class: 'plateC', x: cxp - 14, y: my - 7, width: 28, height: 3.5 });
    add(b, 'rect', { class: 'plateC', x: cxp - 14, y: my + 3.5, width: 28, height: 3.5 });
    [mx].forEach(function (x) { add(b, 'circle', { class: 'node', cx: x, cy: top, r: 3.2 }); add(b, 'circle', { class: 'node', cx: x, cy: bot, r: 3.2 }); });
    txt(b, x0 + 10, y0 + 22, 'tb', 'start', 'in parallel');
    txt(b, sx, bot + 22, 'tm', 'middle', fx(cfg.V, 0) + ' V');
  }

  // ---- draw ----
  function cropOf(s) {
    var v = viewOf(s);
    void v;
    return '0 0 560 ' + (OY + PR + 32);
  }
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, v = viewOf(s);
    cfg.E = v === 'amps' ? cfg.ampsEdge : cfg.edge;
    cfg.G = v === 'amps' ? cfg.ampsGrid : cfg.grid;
    while (art.firstChild) art.removeChild(art.firstChild);
    LBL = []; AV = []; SEG = [];
    var g = add(art, 'g', {}), mid = add(art, 'g', {}), over = add(art, 'g', {});
    plane(g, s, over);
    var words = v === 'parts' ? drawParts(mid, s, ask) : v === 'example' ? drawExample(mid, s, ask) : v === 'amps' ? drawAmps(mid, s, ask) : drawDrag(mid, s, p, ask);
    ticks(over);
    svg.setAttribute('viewBox', cropOf(s));
    svg.setAttribute('aria-label', words);
    if (LBL.length) K.labels(add(art, 'g', {}), LBL, { avoid: AV, size: 16, gap: 3 });
    // The grip on the dragged arrow's tip (created once; moved here).
    var on = v === 'drag' && dragOn(s) && !ask && !TURN;
    grip.setAttribute('class', 'grip' + (on ? '' : ' off'));
    grip.setAttribute('cx', r1(X(+p.a))); grip.setAttribute('cy', r1(Y(+p.b)));
    grip.setAttribute('tabindex', on ? '0' : '-1');
  }
  function wants(s) { return s.controls || (viewOf(s) === 'drag' ? ['a', 'b', 'xj'] : []); }
  function dragOn(s) { var w = wants(s); return w.indexOf('a') >= 0 || w.indexOf('b') >= 0; }
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), w = wants(s), drag = viewOf(s) === 'drag', ask = askOf();
    vis(cA, drag && w.indexOf('a') >= 0 && ask !== 'rect' && ask !== 'tip');
    vis(cB, drag && w.indexOf('b') >= 0 && ask !== 'rect' && ask !== 'tip');
    vis(bXj, drag && w.indexOf('xj') >= 0);
    vis(bDj, drag && w.indexOf('dj') >= 0);
  }

  // ---- the quarter turns ----
  function startTurn(dir) {
    var z = cx(cA.get(), cB.get());
    if (quiet()) { finish(z, dir); return; }
    TURN = { from: z, dir: dir, t: 0 };
    anim.play();
  }
  function finish(z, dir) {
    var n = rot(z, dir);
    trail.push({ z: z, dir: dir });
    if (trail.length > 4) trail.shift();
    cA.set(n.a, true); cB.set(n.b, true);
    expect = { a: cA.get(), b: cB.get() };
    TURN = null;
  }
  function press(dir) {
    if (!last || card.asking() || viewOf(S()) !== 'drag') return;
    if (TURN) finish(TURN.from, TURN.dir);
    queue = 0;
    startTurn(dir);
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    var E = lesson.edge || 20;
    cfg = {
      edge: E, grid: lesson.grid || 2, unit: 'Ω', ampsEdge: lesson.ampsEdge || 25, ampsGrid: lesson.ampsGrid || 5,
      a: deep({ min: -E, max: E, value: 5 }, lesson.a), b: deep({ min: -E, max: E, value: 0 }, lesson.b),
      R: lesson.R != null ? lesson.R : 6, XL: lesson.XL != null ? lesson.XL : 8, XC: lesson.XC != null ? lesson.XC : 16, V: lesson.V || 230,
    };
    cfg.E = cfg.edge; cfg.G = cfg.grid;
    svg = K.svg('svg', { id: 'scene', viewBox: '0 24 560 376', width: '100%', role: 'img', 'aria-label': 'The complex plane' });
    art = add(svg, 'g', {});
    var ui = add(svg, 'g', {});
    grip = add(ui, 'circle', { class: 'grip', cx: X(5), cy: OY, r: 9, role: 'slider', tabindex: '-1', 'aria-label': 'The arrow\'s tip: drag it' });
    card.fig.appendChild(svg);
    cA = K.control({ id: 'a', label: 'Across, a', min: cfg.a.min, max: cfg.a.max, step: 1, value: cfg.a.value, fmt: function (v) { return fx(v, 0) + ' Ω'; }, into: card.controls });
    cB = K.control({ id: 'b', label: 'Up, b', min: cfg.b.min, max: cfg.b.max, step: 1, value: cfg.b.value, fmt: function (v) { return (v < 0 ? '−j' : 'j') + fx(Math.abs(v), 0) + ' Ω'; }, into: card.controls });
    bXj = K.button({ label: '× j', into: card.controls, press: function () { press(1); } });
    bDj = K.button({ label: '÷ j', secondary: true, into: card.controls, press: function () { press(-1); } });
    K.model(function (p) { return { r: Math.hypot(+p.a, +p.b), th: angOf(+p.a, +p.b) }; });
    anim = K.anim({
      button: false,
      step: function (dt) {
        if (!TURN) return false;
        TURN.t += dt / TURN_S;
        if (TURN.t >= 1) {
          finish(TURN.from, TURN.dir);
          if (queue > 0) { queue--; TURN = { from: cx(cA.get(), cB.get()), dir: 1, t: 0 }; }   // the next turn of a step's sequence
          K.refresh();
          return !!TURN;
        }
        draw();
        return true;
      },
    });
    K.drag(grip, { control: 'a', toValue: function (x, y) {
      if (!last || card.asking() || viewOf(S()) !== 'drag' || !dragOn(S()) || TURN) return cA.get();
      var k = K_(), a = K.clamp(Math.round((x - OX) / k), cfg.a.min, cfg.a.max), b = K.clamp(Math.round((OY - y) / k), cfg.b.min, cfg.b.max);
      if (b !== cB.get()) cB.set(b);
      return a;
    } });
    K.update(function (p, o) {
      last = { p: p, o: o };
      var asking = !!askOf();
      if (!TURN && (+p.a !== expect.a || +p.b !== expect.b)) { if (expect.a !== null) trail = []; expect = { a: +p.a, b: +p.b }; }
      // A step's turns wait while its question is open, and run once it is answered.
      if (!asking && queue > 0 && !TURN) {
        if (quiet()) { while (queue > 0) { finish(cx(cA.get(), cB.get()), 1); queue--; } last = { p: Object.assign({}, p, { a: cA.get(), b: cB.get() }), o: o }; }
        else { queue--; startTurn(1); }
      }
      wasAsking = asking;
      arrange();
      draw();
    });

    // Known answers, worked by hand.
    K.check('× j turns an arrow a quarter turn anticlockwise and keeps its length: 5 → j5 → −5 → −j5 → 5, so j × j = −1; ÷ j turns it back, and 1 ÷ j = −j', function () {
      var z = cx(5, 0), seq = [];
      for (var i = 0; i < 4; i++) { z = rot(z, 1); seq.push(rectOf(z.a, z.b, '')); }
      var jj = cmul(cx(0, 1), cx(0, 1)), inv = cdiv(cx(1, 0), cx(0, 1));
      return seq.join(' ') === 'j5 −5 −j5 5' && jj.a === -1 && jj.b === 0 && inv.a === 0 && inv.b === -1 &&
        rot(rot(cx(6, 8), 1), -1).a === 6 && K.near(Math.hypot(rot(cx(6, 8), 1).a, rot(cx(6, 8), 1).b), 10, 1e-12);
    });
    K.check('Pythagoras and TOA: 6 + j8 Ω is 10∠53.13° Ω; 6 − j8 is 10∠−53.13°; −j16 is 16∠−90°; −5 is 5∠180°', function () {
      return polarOf(6, 8, 'Ω') === '10∠53.13° Ω' && polarOf(6, -8, '') === '10∠−53.13°' && polarOf(0, -16, '') === '16∠−90°' && polarOf(-5, 0, '') === '5∠180°' && rectOf(6, -8, 'Ω') === '6 − j8 Ω';
    });
    K.check('Product over sum: (10∠53.13° × 16∠−90°) ÷ (6 − j8) = 160∠−36.87° ÷ 10∠−53.13° = 16∠16.26° Ω; as plain ohms 10 × 16 ÷ 26 = 6.15 Ω, wrongly', function () {
      var z1 = cx(6, 8), z2 = cx(0, -16), pr = cmul(z1, z2), a = par(z1, z2);
      return polarOf(pr.a, pr.b, '') === '160∠−36.87°' && polarOf(a.a, a.b, 'Ω') === '16∠16.26° Ω' && fx(10 * 16 / 26, 2) === '6.15' && K.near(Math.hypot(a.a, a.b), 16, 1e-9);
    });
    K.check('On 230 V the motor takes 23∠−53.13° A (13.8 − j18.4 A), the capacitor 14.4∠90° A; added tip to tail they make 14.4∠−16.26° A, the same as 230 ÷ 16∠16.26°; the power factor rises from 0.6 to 0.96', function () {
      var V = cx(230, 0), I1 = cdiv(V, cx(6, 8)), I2 = cdiv(V, cx(0, -16)), I = cadd(I1, I2), J = cdiv(V, par(cx(6, 8), cx(0, -16)));
      return polarOf(I1.a, I1.b, 'A', s3) === '23∠−53.13° A' && rectOf(I1.a, I1.b, 'A', s3) === '13.8 − j18.4 A' && polarOf(I2.a, I2.b, '', s3) === '14.4∠90°' &&
        polarOf(I.a, I.b, '', s3) === '14.4∠−16.26°' && K.near(I.a, J.a, 1e-9) && K.near(I.b, J.b, 1e-9) && fx(Math.cos(53.1301 * RAD), 2) === '0.6' && fx(Math.cos(16.2602 * RAD), 2) === '0.96';
    });
    K.check('Now you: 3 + j4 Ω with −j8 Ω across it gives 8∠16.26° Ω, half of 16∠16.26°, since every impedance is half the size', function () {
      var a = par(cx(3, 4), cx(0, -8));
      return polarOf(a.a, a.b, '') === '8∠16.26°';
    });
    K.check('The picture follows the numbers: a + jb is drawn from the centre to (a, b), the same scale across and up, up for +j; a drag snaps to whole ohms', function () {
      var keep = cfg.E; cfg.E = cfg.edge;
      var ok = K.near(X(6) - OX, 6 * PR / cfg.edge, 1e-9) && K.near(OY - Y(8), 8 * PR / cfg.edge, 1e-9) && Math.round((X(6.3) - OX) / K_()) === 6 && Y(-16) > OY;
      cfg.E = keep; return ok;
    });
  }

  function show(state) {
    state = state || {};
    if (!cA) return;
    if (TURN) TURN = null;
    if (state.a != null) cA.set(state.a, true);
    if (state.b != null) cB.set(state.b, true);
    trail = [];
    expect = { a: cA.get(), b: cB.get() };
    queue = (state.view || 'drag') === 'drag' && state.turns ? Math.max(0, Math.round(+state.turns)) : 0;
    if (anim) anim.pause();
  }

  return { mount: mount, show: show };
})();
