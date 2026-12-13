/* ===== Earthing: Module 15's earthing-systems canvas (Electrical power systems and distribution), lesson i7 =====
   The supply drawn with all its conductors, an example only (never how any ship or boat is wired): a three-phase
   source on the left with its star point, the lines L1, L2 and L3 (and N and PE where the system has them) running
   right, and two loads in earthed metal frames hanging below, each fed through its own three-pole breaker (an RCD in
   TT). The ground runs along the bottom. A switch sets the earthing:
     TN-S    the star point earthed at the source; a separate PE runs back to it; each frame is on the PE.
     TN-C-S  neutral and earth share one conductor (PEN) from the source to the origin, then split into N and PE.
     TT      the star point earthed at the source; the frames go to their own electrode, so the way back is the soil.
     IT      the star point has no link to earth (an insulation monitoring device, IMD, sits between it and earth);
             the frames are bonded together and earthed; each line has its small stray capacitance to earth, drawn as
             one capacitor at its far end.
   Put an earth fault on L1 (frame 1): the path of the fault current lights up, navy arrows running round it, and
   the panel gives the fault current: the voltage to earth ÷ the loop it flows round (VIR, I = V ÷ R). TN and TT
   disconnect (TT by the RCD); IT passes only a small leak through the stray capacitance, nothing trips and the IMD
   alarms. Each line's voltage to earth shows on the right: a first IT fault takes L1 to 0 V and lifts L2 and L3
   to the line voltage. A second fault on L2 (frame 2) closes a loop from L2 through the metalwork to L1: the line
   voltage over that loop, and the breaker trips at once when it is over the type C instant point (10 × In).

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     VL          the supply's line voltage in V (default 440: an example); each line to earth is VL ÷ √3 (254 V)
     Zs          the TN loop impedance in Ω (default 0.5: 254 ÷ 0.5 = 508 A)
     Ztt         the TT loop through the ground in Ω (default 50: about 5 A)
     Z2          the second-fault loop in Ω (default 0.5: 440 ÷ 0.5 = 880 A); the 'Z2' slider's opening value
     Z2range     {min, max, step} for the 'Z2' slider (default 0.1 to 2 Ω in 0.05 Ω steps)
     In          the breakers' rating in A (default 63); k: the type C instant multiple (default 10: 630 A)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     sys         'TN-S' (default) | 'TN-C-S' | 'TT' | 'IT' on entering the step
     controls    what Dan may use (default none): any of 'sys' (the earthing switch), 'fault' (the earth fault on L1),
                 'second' (a second fault on L2: shown in IT with the first fault on), 'Z2' (the second loop's
                 impedance slider). A control the open question is about is hidden until it is answered.
     fault       true: the earth fault on L1 (frame 1) on entering the step
     second      true: a second fault, on L2 (frame 2), on entering the step (IT only)
     Z2          the second loop's impedance in Ω on entering the step (default LESSON.Z2)
     meters      true: each line's voltage to earth in the panel (default true in IT, false otherwise). Never drawn
                 while a second-fault current flows (L2 is then joined to the metalwork, so 440 V to earth is no
                 longer true); it comes back once the breaker has opened.
     insul       true: a note that the healthy lines' insulation must take the line voltage (IT, first fault)
     tri         true: a small VIR triangle in the panel under the current, I covered (V on top, I and R side by
                 side), with the rule I = V ÷ R and "one over: divide" below it
     trip        false: hold the protection (nothing opens, no alarm): to show the path alone
     ask         what the open question asks; its place shows "?" and nothing that gives it away shows. Any ask
                 hides the verdict line ('disconnects', 'no trip', 'trips at once' and the instant point):
                   'I' (the fault current: ?) | 'trip' (whether anything trips or alarms: the current shows ?,
                   the path and arrows, the breakers, the IMD and the verdict wait) | 'V' (the voltages to earth)
                   | 'path' (the fault current's path and arrows; the current shows ?, and the IMD shows no
                   alarm or quiet label, so "a leak", "no trip" and "alarm" cannot rule options in or out)

   CHANGES (fixes after review, i7 attempt 4):
     - ask 'path' and 'trip' show the fault current as ? (it read "a leak" before); every ask hides the verdict.
     - ask 'trip' also hides the path and arrows, so a second fault can be asked about with it drawn (its flash
       shows at frame 2) and nothing round it gives the answer.
     - ask 'path' leaves the IMD's alarm/quiet label off.
     - the voltages-to-earth list is not drawn while a second-fault current flows (see meters).
     - new key tri: the VIR triangle with I covered.
     - On a second fault both breakers carry the current; the picture opens only frame 2's (the lesson's
       interactive.ignores says so), which keeps the first fault, the IMD alarm and the voltages after it true.
*/
const CANVAS = (function () {
  var SQ3 = Math.sqrt(3);
  var cfg, card, svg, anim, C = {};
  var flow = 0, clock = 0, key = '';
  var TRIP_AT = 1.4;   // display seconds the fault current flows before the protection opens (drawing pace only)

  function strip(s) { return String(s).replace('-', '−'); }
  function sig(v, n) { if (!isFinite(v)) return '—'; if (Math.abs(v) >= 999.5) return String(Math.round(v)); return strip(String(+(+v).toPrecision(n || 3))); }
  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }

  // ---- the model (pure) ----
  function VP() { return cfg.VL / SQ3; }
  // What a fault does: {I (A, or null for a small leak), trips, by, alarm, V: [L1, L2, L3 to earth]}
  function outcome(sys, f1, f2, Z2) {
    var vp = VP(), r = { I: null, trips: false, by: '', alarm: false, V: [vp, vp, vp], loop: null };
    if (sys === 'IT') {
      if (f1) { r.V = [0, cfg.VL, cfg.VL]; r.alarm = true; }
      if (f1 && f2) { r.loop = Z2; r.I = cfg.VL / Z2; r.trips = r.I > cfg.k * cfg.In; r.by = r.trips ? 'at once' : 'not at once'; }
      return r;
    }
    if (!f1) return r;
    r.loop = sys === 'TT' ? cfg.Ztt : cfg.Zs;
    r.I = vp / r.loop; r.trips = true; r.by = sys === 'TT' ? 'RCD' : 'breaker';
    return r;
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function txt(g, x, y, cls, s, anchor) { return add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, s); }
  function askTag(g, x, y, w, text) {
    add(g, 'rect', { class: 'askbox', x: r1(x), y: r1(y - 19), width: w, height: 26, rx: 6 });
    add(g, 'text', { class: 'q', x: r1(x + w / 2), y: r1(y + 1), 'text-anchor': 'middle' }, text || '?');
  }
  function flash(g, x, y) { add(g, 'path', { class: 'flash', d: 'M' + (x + 3) + ' ' + (y - 22) + 'l-12 16h8l-9 15l17 -19h-8l9 -12z' }); }
  function dot(g, x, y) { add(g, 'circle', { class: 'node', cx: x, cy: y, r: 3.6 }); }
  function earth(g, x, y) {
    add(g, 'line', { class: 'earth', x1: x - 10, y1: y, x2: x + 10, y2: y });
    add(g, 'line', { class: 'earth', x1: x - 6, y1: y + 5, x2: x + 6, y2: y + 5 });
    add(g, 'line', { class: 'earth', x1: x - 2, y1: y + 10, x2: x + 2, y2: y + 10 });
  }
  function chevron(g, x, y, ux, uy) {
    var nx = -uy, ny = ux;
    add(g, 'path', { class: 'chev', d: 'M' + r1(x - 5 * ux + 5 * nx) + ' ' + r1(y - 5 * uy + 5 * ny) + 'L' + r1(x + 4 * ux) + ' ' + r1(y + 4 * uy) + 'L' + r1(x - 5 * ux - 5 * nx) + ' ' + r1(y - 5 * uy - 5 * ny) });
  }
  function polyLen(pts) { var L = 0; for (var i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function along(pts, s) {
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (s <= L || i === pts.length - 1) { var t = K.clamp(s / L, 0, 1); return { x: a[0] + t * (b[0] - a[0]), y: a[1] + t * (b[1] - a[1]), ux: (b[0] - a[0]) / L, uy: (b[1] - a[1]) / L }; }
      s -= L;
    }
    return { x: pts[0][0], y: pts[0][1], ux: 1, uy: 0 };
  }
  function pathOf(g, pts, gap, still) {   // the fault current's way round: a soft band, and arrows along it
    add(g, 'path', { class: 'path', d: 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join('L') });
    var L = polyLen(pts), ph = still ? 0 : (flow * gap) % gap;
    for (var s = 14 + ph; s < L - 8; s += gap) { var p = along(pts, s); chevron(g, p.x, p.y, p.ux, p.uy); }
  }
  // A breaker on a vertical drop at (x, y): gap 20, hinge below, × above; open: the blade lifts.
  function breaker(g, x, y, open) {
    var a = open ? 0.56 : 0, hy = y + 10;
    add(g, 'line', { class: 'blade', x1: x, y1: hy, x2: r1(x + 20 * Math.sin(a)), y2: r1(hy - 20 * Math.cos(a)) });
    add(g, 'line', { class: 'cross', x1: x - 4, y1: y - 14, x2: x + 4, y2: y - 6 });
    add(g, 'line', { class: 'cross', x1: x - 4, y1: y - 6, x2: x + 4, y2: y - 14 });
  }

  // ---- the geometry ----
  var SP = [70, 74], XL = 110, XE = 372, YL = [46, 74, 102], YN = 126, YPE = 150, YG = 330, YBR = 178, FY0 = 200, FY1 = 268, YBOND = 296;
  var F1 = { x0: 150, x1: 240, drops: [165, 195, 225], pe: 150, bond: 228 }, F2 = { x0: 270, x1: 360, drops: [285, 315, 345], pe: 270, bond: 348 };

  function draw() {
    if (!svg) return;
    var s = S(), ask = askOf(), sys = C.sys.get(), f1 = C.fault.get(), f2 = sys === 'IT' && f1 && C.second.get(), Z2 = C.Z2.get();
    var o = outcome(sys, f1, f2, Z2), hold = s.trip === false || ask === 'trip' || ask === 'path' || ask === 'I';
    var tripped = o.trips && !hold && clock >= TRIP_AT, alarm = o.alarm && s.trip !== false && ask !== 'trip' && ask !== 'path';
    var open1 = tripped && sys !== 'IT', open2 = tripped && sys === 'IT';
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var back = add(svg, 'g', {}), g = add(svg, 'g', {});
    var hasN = sys !== 'IT', hasPE = sys === 'TN-S' || sys === 'TN-C-S', split = 130;
    // ---- the source: three windings from the star point ----
    txt(g, 8, 22, 'tb', sig(cfg.VL) + ' V supply');
    YL.forEach(function (y, i) {
      add(g, 'line', { class: 'wire', x1: SP[0], y1: SP[1], x2: XL, y2: y });
      add(g, 'line', { class: 'wire', x1: XL, y1: y, x2: sys === 'IT' ? XE + 6 : XE, y2: y });
      txt(g, XL + 4, y - 6, 'tb', 'L' + (i + 1));
    });
    dot(g, SP[0], SP[1]);
    if (hasN) {
      add(g, 'path', { class: 'wire', d: 'M' + SP[0] + ' ' + SP[1] + 'V' + YN + 'H' + XE });
      txt(g, sys === 'TN-C-S' ? 80 : XL + 4, YN - 6, 'tb', sys === 'TN-C-S' ? 'PEN' : 'N');
      if (sys === 'TN-C-S') { txt(g, split + 6, YN - 6, 'tb', 'N'); dot(g, split, YN); }
    }
    if (sys === 'TN-S') { add(g, 'path', { class: 'wire', d: 'M' + SP[0] + ' ' + YN + 'V' + YPE + 'H' + XE }); dot(g, SP[0], YN); dot(g, SP[0], YPE); txt(g, XL + 4, YPE - 6, 'tb', 'PE'); }
    if (sys === 'TN-C-S') { add(g, 'path', { class: 'wire', d: 'M' + split + ' ' + YN + 'V' + YPE + 'H' + XE }); txt(g, split + 6, YPE - 6, 'tb', 'PE'); txt(g, split - 4, YPE + 22, 'tm', 'origin', 'middle'); dot(g, SP[0], YN); }
    // the source's own earth (TN and TT), or the IMD (IT)
    if (sys !== 'IT') {
      add(g, 'path', { class: 'wire', d: 'M' + SP[0] + ' ' + (sys === 'TN-S' ? YPE : YN) + 'V' + YG });
    } else {
      add(g, 'path', { class: 'wire', d: 'M' + SP[0] + ' ' + SP[1] + 'V' + 150 + 'M' + SP[0] + ' ' + 176 + 'V' + YG });
      add(g, 'rect', { class: 'imd' + (alarm ? ' alarm' : ''), x: SP[0] - 26, y: 150, width: 52, height: 26, rx: 4 });
      txt(g, SP[0], 169, 'imdt' + (alarm ? ' alarm' : ''), 'IMD', 'middle');
      if (ask === 'trip') askTag(g, SP[0] + 32, 170, 40, '?');
      else if (ask !== 'path') txt(g, SP[0] + 32, 169, alarm ? 'tw' : 'tm', alarm ? 'alarm' : 'quiet');
      txt(g, 4, 62, 'tm', 'star point');
    }
    // ---- the ground ----
    add(g, 'line', { class: 'ground', x1: 30, y1: YG, x2: sys === 'IT' ? 412 : XE, y2: YG });
    for (var hx = 36; hx < (sys === 'IT' ? 412 : XE); hx += 14) add(g, 'line', { class: 'hatch', x1: hx, y1: YG, x2: hx - 8, y2: YG + 8 });
    txt(g, 30, YG + 28, 'tm', 'ground');
    // ---- the two loads ----
    [[F1, open1, 1], [F2, open2, 2]].forEach(function (q) {
      var F = q[0], open = q[1];
      F.drops.forEach(function (x, i) {
        dot(g, x, YL[i]);
        add(g, 'path', { class: 'wire', d: 'M' + x + ' ' + YL[i] + 'V' + (YBR - 14) + 'M' + x + ' ' + (YBR + 10) + 'V' + FY0 });
        breaker(g, x, YBR, open);
      });
      add(g, 'rect', { class: 'frame', x: F.x0, y: FY0, width: F.x1 - F.x0, height: FY1 - FY0, rx: 4 });
      var mx = (F.x0 + F.x1) / 2;
      add(g, 'circle', { class: 'src', cx: mx, cy: (FY0 + FY1) / 2 + 4, r: 17 });
      txt(g, mx, (FY0 + FY1) / 2 + 10, 'tb', 'M', 'middle');
      txt(g, F.x0, FY1 + 20, 'tm', 'frame ' + q[2]);
      if (hasPE) { add(g, 'path', { class: 'wire', d: 'M' + F.pe + ' ' + FY0 + 'V' + YPE }); dot(g, F.pe, YPE); }
    });
    if (sys === 'TT') txt(g, F1.drops[2] + 8, YBR - 2, 'tm', 'RCD');
    if (!hasPE) {   // TT and IT: the frames bonded together and to their own electrode
      add(g, 'path', { class: 'wire', d: 'M' + F1.bond + ' ' + FY1 + 'V' + YBOND + 'H' + F2.bond + 'V' + FY1 + 'M' + F1.bond + ' ' + YBOND + 'V' + YG });
      dot(g, F1.bond, YBOND);
    }
    // ---- IT: each line's stray capacitance to earth ----
    if (sys === 'IT') {
      YL.forEach(function (y) {
        add(g, 'line', { class: 'plate', x1: XE + 6, y1: y - 8, x2: XE + 6, y2: y + 8 });
        add(g, 'line', { class: 'plate', x1: XE + 13, y1: y - 8, x2: XE + 13, y2: y + 8 });
        add(g, 'line', { class: 'wire', x1: XE + 13, y1: y, x2: 404, y2: y });
      });
      add(g, 'line', { class: 'wire', x1: 404, y1: YL[0], x2: 404, y2: YG });
      txt(g, XE - 6, 22, 'tm', 'stray C', 'start');
    }
    // ---- the faults and the path round ----
    var still = !!ask;
    if (f1) flash(g, F1.drops[0] - 8, FY0 + 16);
    if (f2) flash(g, F2.drops[1] - 8, FY0 + 16);
    var showPath = f1 && ask !== 'path' && ask !== 'trip' && !tripped;
    if (showPath) {
      var a = F1.drops[0], b = F1.bond;
      if (sys === 'TN-S') pathOf(back, [[XL, YL[0]], [a, YL[0]], [a, FY0 + 8], [F1.pe, FY0 + 8], [F1.pe, YPE], [SP[0], YPE], [SP[0], SP[1]], [XL, YL[0]]], 30, still);
      if (sys === 'TN-C-S') pathOf(back, [[XL, YL[0]], [a, YL[0]], [a, FY0 + 8], [F1.pe, FY0 + 8], [F1.pe, YPE], [split, YPE], [split, YN], [SP[0], YN], [SP[0], SP[1]], [XL, YL[0]]], 30, still);
      if (sys === 'TT') pathOf(back, [[XL, YL[0]], [a, YL[0]], [a, FY0 + 8], [b, FY0 + 8], [b, YG], [SP[0], YG], [SP[0], SP[1]], [XL, YL[0]]], 30, still);
      if (sys === 'IT' && !f2) {   // a small leak back through the healthy lines' stray capacitance
        pathOf(back, [[a, YL[0] + 4], [a, FY0 + 8], [b, FY0 + 8], [b, YG], [404, YG], [404, YL[1]], [XE + 13, YL[1]]], 60, still);
        pathOf(back, [[404, YL[1]], [404, YL[2]], [XE + 13, YL[2]]], 60, still);
      }
      if (f2) pathOf(back, [[XL, YL[1]], [F2.drops[1], YL[1]], [F2.drops[1], FY0 + 8], [F2.bond, FY0 + 8], [F2.bond, YBOND], [b, YBOND], [b, FY0 + 8], [a, FY0 + 8], [a, YL[0]], [XL, YL[0]]], 30, still);
    }
    // ---- the panel: the fault current, what trips, each line to earth ----
    var px = 422, py = 48;
    if (f1) {
      txt(g, px, py, 'ta', f2 ? 'second fault' : 'fault current'); py += 28;
      if (ask === 'I' || ask === 'path' || ask === 'trip') askTag(g, px, py, 48, '?');
      else txt(g, px, py, 'big', o.I == null ? 'a leak' : sys === 'TT' && !f2 ? 'about ' + sig(o.I, 1) + ' A' : sig(o.I) + ' A');
      py += 26;
      if (!ask && s.trip !== false) {
        var v1 = o.I == null ? 'no trip' : o.trips ? (sys === 'TT' ? 'RCD trips' : sys === 'IT' ? 'trips at once' : 'disconnects') : 'no instant trip';
        txt(g, px, py, o.trips ? 'tn' : 'tw', v1); py += 22;
        if (sys === 'IT' && f2) { txt(g, px, py, 'tm', 'instant: ' + sig(cfg.k * cfg.In) + ' A'); py += 22; }
      } else if (ask === 'trip') { askTag(g, px, py, 48, '?'); py += 22; }
      py += 14;
      if (s.tri) py = triangle(g, py);
    }
    var meters = (s.meters != null ? !!s.meters : sys === 'IT') && !(f2 && !tripped);
    if (meters) {
      txt(g, px, py, 'ta', 'to earth'); py += 26;
      o.V.forEach(function (v, i) {
        txt(g, px, py, 'tb', 'L' + (i + 1));
        if (ask === 'V') askTag(g, px + 34, py, 48, '?');
        else txt(g, px + 34, py, v > VP() * 1.01 ? 'tw' : 't', sig(v) + ' V');
        py += 24;
      });
      if (s.insul && f1 && sys === 'IT' && ask !== 'V') { txt(g, px, py + 6, 'tm', 'insulation'); txt(g, px, py + 28, 'tm', 'must take'); txt(g, px, py + 50, 'tw', sig(cfg.VL) + ' V'); py += 60; }
    }
    var words = 'A ' + sig(cfg.VL) + ' V supply, ' + sys + ', drawn with all its conductors, and two loads in earthed frames.' +
      (f1 ? ' An earth fault on L1 at frame 1' + (f2 ? ' and a second on L2 at frame 2' : '') + '.' : '') +
      (tripped ? ' The protection has disconnected it.' : alarm ? ' The IMD alarms; nothing trips.' : '') +
      (f1 && s.tri ? ' Under the current, the VIR triangle with I covered: I = V ÷ R.' : '');
    svg.setAttribute('aria-label', words);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(Math.max(YG + 40, py)));
  }

  // The VIR triangle (CLAUDE.md: Ohm's law is always the VIR triangle), small, in the panel from y0; I covered.
  function triangle(g, y0) {
    var cx = 482, w = 104, h = 88, ty = y0 + 24, mid = ty + h * 0.52, bot = ty + h;
    txt(g, cx, y0 + 6, 'ta', 'cover I', 'middle');
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    txt(g, cx, mid - 8, 'tlet', 'V', 'middle');
    add(g, 'rect', { class: 'cover', x: r1(cx - w * 0.2 - 13), y: r1(bot - 32), width: 26, height: 26, rx: 5 });
    txt(g, cx + w * 0.2, bot - 10, 'tlet', 'R', 'middle');
    txt(g, cx, bot + 28, 'trule', 'I = V ÷ R', 'middle');
    txt(g, cx, bot + 50, 'tm', 'one over: divide', 'middle');
    return bot + 64;
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = Array.isArray(s.controls) ? s.controls : [], sys = C.sys.get();
    vis(C.sys, want.indexOf('sys') >= 0);
    vis(C.fault, want.indexOf('fault') >= 0 && ask !== 'path');
    vis(C.second, want.indexOf('second') >= 0 && sys === 'IT' && C.fault.get() && ask !== 'I' && ask !== 'trip');
    vis(C.Z2, want.indexOf('Z2') >= 0 && sys === 'IT' && C.fault.get() && C.second.get() && ask !== 'I' && ask !== 'trip');
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { VL: lesson.VL || 440, Zs: lesson.Zs || 0.5, Ztt: lesson.Ztt || 50, Z2: lesson.Z2 || 0.5, In: lesson.In || 63, k: lesson.k || 10, Z2range: deep({ min: 0.1, max: 2, step: 0.05 }, lesson.Z2range) };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 380', width: '100%', role: 'img', 'aria-label': 'A supply and its earthing' });
    card.fig.appendChild(svg);
    C.sys = K.choice({ id: 'sys', label: 'Earthing', options: ['TN-S', 'TN-C-S', 'TT', 'IT'], value: 'TN-S', into: card.controls });
    C.fault = K.toggle({ id: 'fault', label: 'Earth fault on L1', value: false, into: card.controls });
    C.second = K.toggle({ id: 'second', label: 'Second fault, on L2', value: false, into: card.controls });
    C.Z2 = K.control({ id: 'Z2', label: 'Second loop', min: cfg.Z2range.min, max: cfg.Z2range.max, step: cfg.Z2range.step, value: cfg.Z2, unit: 'Ω', into: card.controls });
    K.update(function () { arrange(); draw(); });
    anim = K.anim({
      button: false, autoplay: true, into: card.controls,
      step: function (dt) {
        var k2 = [C.sys.get(), C.fault.get(), C.second.get(), C.Z2.get(), card.index(), card.asking()].join('|');
        if (k2 !== key) { key = k2; clock = 0; }
        if (!card.asking()) { flow += dt * 0.9; clock += dt; }
        draw();
      },
    });

    // Known answers, worked by hand.
    var at = function (sys, f1, f2, Z2) { return outcome(sys, f1, f2, Z2 != null ? Z2 : cfg.Z2); };
    K.check('On 440 V each line is 440 ÷ 1.732 = 254 V to earth; an IT first fault takes L1 to 0 V and lifts L2 and L3 to 440 V (√3 times), and only alarms', function () {
      var o = at('IT', true, false);
      return K.near(VP(), 254.03, 0.01) && o.V[0] === 0 && K.near(o.V[1], 440, 1e-9) && K.near(o.V[1] / VP(), SQ3, 1e-9) && !o.trips && o.alarm && o.I === null;
    });
    K.check('TN-S: 254 V round a 0.5 Ω loop drives 508 A and disconnects; TT: round 50 Ω about 5 A, so the RCD does it', function () {
      var tn = at('TN-S', true, false), tt = at('TT', true, false);
      return K.near(tn.I, 508.1, 0.1) && tn.trips && K.near(tt.I, 5.08, 0.01) && tt.by === 'RCD';
    });
    K.check('IT second fault on another phase: 440 ÷ 0.5 = 880 A, over 10 × 63 = 630 A, trips at once; at 0.4 Ω it is 1100 A', function () {
      var o = at('IT', true, true, 0.5), p = at('IT', true, true, 0.4);
      return K.near(o.I, 880, 1e-9) && o.trips && K.near(cfg.k * cfg.In, 630, 1e-9) && K.near(p.I, 1100, 1e-9) && !at('IT', true, true, 1).trips;
    });
    K.check('No fault, no current: every line sits at its phase voltage to earth, in every system', function () {
      return ['TN-S', 'TN-C-S', 'TT', 'IT'].every(function (sy) { var o = at(sy, false, false); return o.I === null && !o.trips && o.V.every(function (v) { return K.near(v, VP(), 1e-9); }); });
    });
  }

  function show(state) {
    state = state || {};
    if (!C.sys) return;
    C.sys.set(state.sys || 'TN-S', true);
    C.fault.set(!!state.fault, true);
    C.second.set(!!state.second, true);
    C.Z2.set(state.Z2 != null ? +state.Z2 : cfg.Z2, true);
    clock = 0;
  }

  return { mount: mount, show: show };
})();
