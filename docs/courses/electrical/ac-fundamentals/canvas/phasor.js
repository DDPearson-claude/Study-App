/* ===== The phasor: Module 4's second canvas (Introduction to AC), lessons i3, i4 and i5 =====
   An arrow, the phasor, turns anticlockwise about the centre of a circle on the left. Its tip's height is
   carried across by a dashed line to a pen on the time axis on the right, so as it turns the pen draws the
   sine: one turn, one cycle. On the wave: the peak, the peak-to-peak, the average over a half cycle and the
   RMS level as lines with their values. Under it, the AC heater test (as AC circuits lesson 2,
   docs/courses/electrical/ac-circuits/i2.body.final.html): two identical heaters, one on the wave and one on
   a steady DC level drawn across the graph; their heat bars match when the DC level is 0.707 of the peak.
   Form factor and crest factor as readouts. A second phasor B of the same frequency, turned ahead of A by
   a phase angle in degrees, draws a second wave: B leads when its peaks come first (further left on the
   time axis), lags when they come later; in phase at 0°, in antiphase at 180°. Angles in degrees.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made):
     peak                         the wave's peak in V (default 325: UK mains, 230 V RMS)
     f                            its frequency in Hz (default 50; 60 on some ships). Sets the time axis in ms.
     bpeak                        the second wave's peak in V (default the same as peak)
     dc: {min, max, step, value}  the DC level slider in V (default 0 to the peak rounded up to 10 V past 5% over
                                  it, in 1 V steps, opening on 100). It snaps to the RMS value.
     phi: {min, max, step, value} the phase slider for B in degrees, + leads (default −180 to 180 in 15° steps, opening on 60)
     heater                       each heater's power on the AC wave in W (default 1000, a 1 kW heater: its
                                  resistance is RMS² ÷ 1000, the same for both heaters)
     turn                         seconds one turn takes on screen (default 3: shown 150 times slower at 50 Hz)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     deg        the angle A has turned, ωt, in degrees, where the phasor sits (default 0: pointing right, v = 0)
     spin       true: the phasor turns steadily as the step opens, the pen starting again at the left each
                time it reaches the right (default false: it sits still)
     controls   what Dan may use: any of 'play' (the Spin button), 'drag' (drag A's tip round), 'ang' (a slider for
                the angle turned), 'dc' (the DC level: a slider, and its line on the graph dragged up and down),
                'phi' (B's phase slider) (default ['drag', 'play']). The opening step needs 'play' or a slider
                in view: the self-test does not count a drag as a control.
     cycles     1 | 2: the time axis's length in cycles (default 1; 2 with b). With levels it is always 1.
     axis       'ms' (default: the time axis in ms) | 'deg' (in degrees turned: 180°, 360°, ...)
     trace      'full' (default: the whole wave drawn, the pen at A's angle) | 'pen' (drawn from 0 to the pen)
     angle      true: an arc on the phasor from the 0° line to A, and "ωt = 45°" over the circle
     length     'rms': the arrows drawn at their RMS length, 0.707 of the circle (the circle stays the peak, and
                the dashed line still leaves from the circle) (default 'peak': the arrow reaches the circle)
     levels     a list of any of 'peak', 'pp', 'avg', 'rms': each a line on the wave with its value ("peak 325 V",
                "peak-to-peak 650 V" by an arrow just past the axis's end, "average 207 V" over the first half
                cycle, its hump shaded, "RMS 230 V"). With 'peak' the ± peak ticks are left off (the label holds
                the number). Levels are for A alone, without b.
     heaters    true: the heater test under the graph, and the DC level as a thick line across the wave (its
                value from the 'dc' slider); "the bars match" when it is the RMS
     dc         the DC level in V on entering the step (left out: kept as it was)
     b          true: the second phasor B (teal) and its wave, turned ahead of A by B's phase; A and B keyed over
                the circle, and over the graph "B leads A by 60°", "B lags A by 60°", "in phase" or "in antiphase"
     phi        B's phase in degrees on entering the step, + leads (left out: kept as it was)
     wedge      false: no arc between the two arrows (default: shown with b)
     dt         true: each wave's peak marked (A's in its second cycle, B's nearest to it) and the time between
                them bracketed, "Δt = 3.33 ms" (with axis 'deg': "60° apart")
     work       true, with b: φ = 360° × Δt ÷ T worked under the time axis ("φ = 360° × 3.33 ms ÷ 20 ms = 60°")
     triangle   'peak': the peak and RMS triangle in place of the phasor circle (peak on top, √2 and RMS side by
                side: peak = √2 × RMS, √2 one plain constant); the pen still rides the wave;
                'soh' (lesson i5): the phasor stays, and the arrow, its height and the flat line make a right-angled
                triangle on it: the height a solid upright from the tip to the flat 0° line (drawn across the whole
                circle, so past 180° the upright hangs below it), the flat side, a right-angle mark, and the labels
                H (the arrow), O (the upright) and θ (the arc of the angle turned, always drawn in this mode). Under
                the circle and the time axis, in the band the heaters use, a smaller SOH memory triangle (O on top,
                S and H side by side: O = S × H, S the sine of the angle), its "cover O" and rule read out beside it
     cover      with it, 'peak' | '√2' | 'RMS' (or 'O' | 'S' | 'H'): that corner under a card and the rule left read
                out ("RMS = peak ÷ √2", "O = S × H")
     v          true: the wave's value at the pen, "v = 281.5 V", over the graph's right end (without b; added for i5)
     readouts   the card's readouts: any of 'ff' (form factor, RMS ÷ average, 1.11) and 'cf' (crest factor,
                peak ÷ RMS, 1.41) (default none)
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                'peak' (its label or tick, and the peak-to-peak) | 'pp' | 'avg' | 'rms' (its line and label, the DC
                line, its slider and the DC heat; answered, the DC level goes to the RMS) | 'heat' (the DC heat) |
                'ff' | 'cf' (their readouts) | 'phi' (the angle in the sentence, B's arrow and the arc between the
                arrows, B's slider, the working) |
                'lead' (which leads, B's slider) | 'dt' (Δt, the working) | 'v' (the value at the pen, "v = ?").
                The phasor holds still until answered.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var TAU = 2 * Math.PI, RAD = Math.PI / 180;
  var PCX = 112, CY = 152, R0 = 84;          // the phasor's centre and the largest radius drawn
  var X0 = 250, X1 = 532, XPP = 546;         // the time axis, and the peak-to-peak arrow just past its end
  var HB = [8, 290], HW = 260, HY = 286, HH = 22;   // the two heaters' bars: left edges, width, top, height

  var cfg, card, svg, art, gripA, gripDC, cAng, cDc, cPhi, anim, spinBtn;
  var RO = {};
  var last = null;
  var ang = 0, seenAng = null, setAng = { snap: null, exact: 0 }, wasAsking = false;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  // ---- numbers as the canvas writes them: three figures at most, no trailing zeros, a true minus ----
  function num(v) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0';
    var s = String(+(+v).toPrecision(3));
    if (/e/.test(s)) s = (+v).toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('-', '−');
  }
  function volts(v) { return num(v) + ' V'; }
  function v1(v) { var r = Math.round(v * 10) / 10; return (Math.abs(r) < 0.05 ? '0' : String(r).replace('-', '−')) + ' V'; }
  function watts(w) { return w >= 1000 ? num(w / 1000) + ' kW' : num(w) + ' W'; }
  function ms(t) { return num(t * 1000) + ' ms'; }
  function degs(d) { return num(d) + '°'; }
  function signed(d) { return d > 0 ? '+' + num(d) + '°' : num(d) + '°'; }

  // ---- the model: a sine of peak Vp; its RMS, its half-cycle average and the heaters ----
  function rmsOf(pk) { return pk / Math.SQRT2; }
  function avgOf(pk) { return 2 * pk / Math.PI; }
  function solve(p) {
    var pk = cfg.peak, R = cfg.R, dc = +p.dc, phi = +p.phi, T = 1 / cfg.f;
    return { rms: rmsOf(pk), avg: avgOf(pk), pp: 2 * pk, ff: rmsOf(pk) / avgOf(pk), cf: pk / rmsOf(pk),
      acHeat: pk * pk / (2 * R), dcHeat: dc * dc / R, T: T, dt: Math.abs(phi) / 360 * T };
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function want(s) { return s.controls || ['drag', 'play']; }
  function lv(s) { return Array.isArray(s.levels) ? s.levels : []; }
  function cyclesOf(s) { return lv(s).length ? 1 : s.cycles === 2 || (s.cycles == null && s.b) ? 2 : 1; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function poly(pts) { return 'M' + pts.map(function (q) { return r1(q[0]) + ' ' + r1(q[1]); }).join('L'); }
  function askTag(g, x, y, w, text, anchor) {   // a "?" on an amber tag, centred on x (or ending at x, or starting at x)
    var x0 = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 14), width: w, height: 28, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x0 + w / 2), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function tagW(text) { return Math.round(text.length * 9.2 + 18); }
  function arrow(g, cls, hcls, p, q, head) {
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), h = head || 11;
    if (L < h + 2) return false;
    var ux = dx / L, uy = dy / L, bx = q[0] - ux * h, by = q[1] - uy * h, w = h * 0.5;
    add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(bx + ux), y2: r1(by + uy) });
    add(g, 'path', { class: hcls, d: 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
    return true;
  }
  function vArrow(g, x, ya, yb) {   // a double-headed upright arrow from ya to yb (ya above)
    add(g, 'line', { class: 'pp', x1: x, y1: r1(ya + 8), x2: x, y2: r1(yb - 8) });
    add(g, 'path', { class: 'pph', d: 'M' + x + ' ' + r1(ya) + 'l-5 9h10z' });
    add(g, 'path', { class: 'pph', d: 'M' + x + ' ' + r1(yb) + 'l-5 -9h10z' });
  }
  // Labels the horizontal lines (the dashed lines from the tips, the DC level) must not cross: each
  // is noted as a box, and such a line is drawn in pieces around the boxes at its height.
  var boxes = [];
  function note(x, y, text, anchor, w) {
    w = w || String(text).length * 8.6 + 4;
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
  // A heater element (the zigzag) in its box, the box filling with its heat (amber: heat).
  function heater(g, x0, w) {
    add(g, 'rect', { class: 'hbox', x: x0, y: HY, width: HW, height: HH, rx: 4 });
    if (w > 0.5) add(g, 'rect', { class: 'hfill', x: x0, y: HY, width: r1(Math.min(w, HW)), height: HH, rx: 4 });
    var n = 16, xa = x0 + 12, xb = x0 + HW - 12, ym = HY + HH / 2, pts = [[x0 + 3, ym], [xa, ym]];
    for (var j = 1; j < n; j++) pts.push([xa + (xb - xa) * j / n, ym + (j % 2 ? -6 : 6)]);
    pts.push([xb, ym], [x0 + HW - 3, ym]);
    add(g, 'path', { class: 'zig', d: poly(pts) });
  }

  // ---- the rule's triangle (CLAUDE.md: a corner holds one quantity or one plain constant such as √2) ----
  // Module 1's drawTriangle, its corners given as a list and sized for words. small: the SOH memory triangle
  // under the phasor (120 wide), its "cover O" and rule read out to its right instead of above and under it.
  function drawTriangle(g, L3, cover, cx, ty, small) {
    var top = L3[0], lf = L3[1], rt = L3[2], cov = cover != null && L3.indexOf(String(cover)) >= 0 ? String(cover) : '';
    var w = small ? 120 : 190, h = small ? 86 : 136, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var sp = small ? 10 : 16, spots = {}; spots[top] = [cx, mid - (small ? 9 : 12)]; spots[lf] = [cx - w * 0.24, bot - sp]; spots[rt] = [cx + w * 0.24, bot - sp];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k], cw = small ? 28 : 36, ch = small ? 22 : 28;   // the card only marks the corner wanted (its word is not drawn)
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - cw / 2), y: r1(at[1] - ch * 0.75), width: cw, height: ch, rx: 6 });
      else add(g, 'text', { class: small ? 'tlets' : 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    if (small) {   // beside it: what is covered, the rule left, and how to read it
      var tx = cx + w / 2 + 22;
      add(g, 'text', { class: 'ta', x: r1(tx), y: r1(ty + 22) }, cov ? 'cover ' + cov : 'the triangle');
      add(g, 'text', { class: 'trule', x: r1(tx), y: r1(ty + 52) }, rule);
      if (cov) add(g, 'text', { class: 'tm', x: r1(tx), y: r1(ty + 78) }, cov === top ? 'side by side: multiply' : 'one over: divide');
      return;
    }
    add(g, 'text', { class: 'ta', x: cx, y: ty - 12, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 30, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 54, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }

  // ---- the SOH picture on the phasor: the arrow's tip, the foot of its height on the flat line, and which way out ----
  // The height runs straight down (or up) from the tip to the flat line through the centre; its length is
  // the arrow's length × |sin θ|, and past 180° the tip, and so the upright, is below the line.
  function sohSides(r, th) {
    var tip = [PCX + r * Math.cos(th), CY - r * Math.sin(th)], foot = [tip[0], CY];
    var mid = [(PCX + tip[0]) / 2, (CY + tip[1]) / 2], n = [Math.sin(th), Math.cos(th)];
    if (n[0] * (foot[0] - mid[0]) + n[1] * (foot[1] - mid[1]) > 0) n = [-n[0], -n[1]];   // H goes on the side away from the triangle
    return { tip: tip, foot: foot, mid: mid, out: n };
  }

  // ---- the picture ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), L = lv(s), cyc = cyclesOf(s), full = s.trace !== 'pen';
    var k = cfg.k, pkA = cfg.peak, pkB = cfg.bpeak, phi = s.b ? +p.phi : 0, win = 360 * cyc;
    var W = X1 - X0, xU = function (u) { return X0 + u / cyc * W; };   // u in cycles
    var a = ((ang % win) + win) % win, uNow = a / 360, th = a * RAD, thB = (a + phi) * RAD;
    var yV = function (v) { return CY - k * v; };
    var bottom = 0;
    boxes = [];
    while (art.firstChild) art.removeChild(art.firstChild);
    var back = add(art, 'g', {}), mid = add(art, 'g', {}), front = add(art, 'g', {}), labels = add(art, 'g', {});

    // Over the circle: A and B keyed, and the angle turned.
    var lx = 8;
    if (s.b) {
      add(labels, 'line', { class: 'wA', x1: lx, y1: 19, x2: lx + 22, y2: 19 }); add(labels, 'text', { class: 'tb', x: lx + 28, y: 24 }, 'A');
      add(labels, 'line', { class: 'wB', x1: lx + 52, y1: 19, x2: lx + 74, y2: 19 }); add(labels, 'text', { class: 'tb', x: lx + 80, y: 24 }, 'B');
      lx += 112;
    }
    if (s.angle) add(labels, 'text', { class: 'tn', x: lx, y: 24 }, 'ωt = ' + degs(Math.round(a)));
    else if (s.length === 'rms') add(labels, 'text', { class: 'tm', x: lx, y: 24 }, 'arrows at RMS length');
    var tri = s.triangle === 'peak' || s.triangle === 'soh', triPk = s.triangle === 'peak', soh = s.triangle === 'soh';
    if ((want(s).indexOf('play') >= 0 || s.spin) && !tri) add(labels, 'text', { class: 'tm', x: PCX, y: CY + R0 + 26, 'text-anchor': 'middle' }, 'shown ' + num(cfg.turn * cfg.f) + ' times slower');

    // The phasor: its circle, the 0° line, the arc of the angle turned, the arrows (or the triangle in their place).
    var rA = k * pkA, rB = k * pkB, share = s.length === 'rms' ? 1 / Math.SQRT2 : 1;
    if (triPk) drawTriangle(labels, ['peak', '√2', 'RMS'], s.cover, PCX, 74);
    var realBack = back, realMid = mid, realFront = front;
    if (triPk) back = mid = front = K.svg('g');   // with the peak triangle, the phasor goes into a group never put on the page
    add(back, 'circle', { class: 'circ', cx: PCX, cy: CY, r: r1(rA) });
    if (s.b && Math.abs(rB - rA) > 1) add(back, 'circle', { class: 'circB', cx: PCX, cy: CY, r: r1(rB) });
    var rMax = Math.max(rA, rB);   // the flat 0° line: from the centre, or with SOH across the whole circle
    add(back, 'line', { class: 'ref', x1: soh ? r1(PCX - rMax - 8) : PCX, y1: CY, x2: r1(PCX + rMax + 8), y2: CY });
    var tipA = [PCX + rA * Math.cos(th), CY - rA * Math.sin(th)], tipB = [PCX + rB * Math.cos(thB), CY - rB * Math.sin(thB)];
    if ((s.angle || soh) && a > 2 && a < 358) {
      var ra = 22, qa = [PCX + ra * Math.cos(th), CY - ra * Math.sin(th)];
      add(mid, 'path', { class: 'arc', d: 'M' + (PCX + ra) + ' ' + CY + 'A' + ra + ' ' + ra + ' 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + r1(qa[0]) + ' ' + r1(qa[1]) });
    }
    if (soh) {   // the right-angled triangle on the arrow: H the arrow, O its height down to the flat line, θ the angle turned
      var sd = sohSides(rA, th), hgt = Math.abs(sd.tip[1] - CY), adj = Math.abs(sd.tip[0] - PCX);
      if (adj > 3) add(mid, 'line', { class: 'adj', x1: PCX, y1: CY, x2: r1(sd.foot[0]), y2: CY });
      if (hgt > 3) add(mid, 'line', { class: 'opp', x1: r1(sd.tip[0]), y1: r1(sd.tip[1]), x2: r1(sd.foot[0]), y2: CY });
      if (hgt > 14 && adj > 14) {   // the right angle, in the corner at the foot
        var ex = sd.tip[0] < PCX ? 1 : -1, ey = sd.tip[1] > CY ? 1 : -1, f = sd.foot;
        add(mid, 'path', { class: 'rt', d: 'M' + r1(f[0] + 8 * ex) + ' ' + CY + 'V' + r1(CY + 8 * ey) + 'H' + r1(f[0]) });
      }
      // Each label is noted, so the dashed line carrying the tip's height across breaks round it.
      var sohLab = function (x, y, t, anchor) { add(labels, 'text', { class: 'tsoh', x: r1(x), y: r1(y), 'text-anchor': anchor }, t); note(x, y, t, anchor, 14); };
      sohLab(sd.mid[0] + 15 * sd.out[0], sd.mid[1] + 15 * sd.out[1] + 6, 'H', 'middle');
      if (hgt > 14) sohLab(sd.foot[0] + (sd.tip[0] < PCX ? -9 : 9), (sd.tip[1] + CY) / 2 + 6, 'O', sd.tip[0] < PCX ? 'end' : 'start');
      if (a > 12 && a < 348) sohLab(PCX + 37 * Math.cos(th / 2), CY - 37 * Math.sin(th / 2) + 6, 'θ', 'middle');
    }
    var showB = s.b && ask !== 'phi';   // B's arrow would show the angle asked
    if (showB && s.wedge !== false && Math.abs(phi) > 2) {   // the angle between the arrows, from A to B
      var rw = 34, from = th, to = thB, qf = [PCX + rw * Math.cos(from), CY - rw * Math.sin(from)], qt = [PCX + rw * Math.cos(to), CY - rw * Math.sin(to)];
      add(mid, 'path', { class: 'wedge', d: 'M' + r1(qf[0]) + ' ' + r1(qf[1]) + 'A' + rw + ' ' + rw + ' 0 ' + (Math.abs(phi) > 180 ? 1 : 0) + ' ' + (phi > 0 ? 0 : 1) + ' ' + r1(qt[0]) + ' ' + r1(qt[1]) });
    }
    var endA = [PCX + share * rA * Math.cos(th), CY - share * rA * Math.sin(th)], endB = [PCX + share * rB * Math.cos(thB), CY - share * rB * Math.sin(thB)];
    if (showB) arrow(front, 'armB', 'armBh', [PCX, CY], endB);
    arrow(front, 'armA', 'armAh', [PCX, CY], endA);
    add(front, 'circle', { class: 'hub', cx: PCX, cy: CY, r: 3.5 });
    if (share < 1) { add(front, 'circle', { class: 'penA', cx: r1(tipA[0]), cy: r1(tipA[1]), r: 4 }); if (showB) add(front, 'circle', { class: 'penB', cx: r1(tipB[0]), cy: r1(tipB[1]), r: 4 }); }
    if (want(s).indexOf('drag') >= 0 && !ask) add(front, 'circle', { class: 'ring', cx: r1(tipA[0]), cy: r1(tipA[1]), r: 13 });
    back = realBack; mid = realMid; front = realFront;

    // The time axis: zero line, quarter ticks, and the labels under it.
    add(mid, 'line', { class: 'axis', x1: X0, y1: CY - R0 - 4, x2: X0, y2: CY + R0 + 4 });
    add(mid, 'line', { class: 'zero', x1: X0, y1: CY, x2: X1, y2: CY });
    for (var q = 1; q <= 4 * cyc; q++) add(mid, 'line', { class: 'axis', x1: r1(xU(q / 4)), y1: CY - (q % 2 ? 3 : 5), x2: r1(xU(q / 4)), y2: CY + (q % 2 ? 3 : 5) });
    var tickY = CY + R0 + 26;
    add(labels, 'text', { class: 'tk', x: X0, y: tickY, 'text-anchor': 'middle' }, '0');
    for (var h = 1; h <= 2 * cyc; h++) {
      var lab = s.axis === 'deg' ? degs(180 * h) : ms(h / (2 * cfg.f));
      add(labels, 'text', { class: 'tk', x: r1(xU(h / 2)), y: tickY, 'text-anchor': h === 2 * cyc ? 'end' : 'middle' }, h === 2 * cyc ? lab : lab.replace(' ms', ''));
    }
    add(labels, 'text', { class: 'ta', x: X0, y: 24 }, 'voltage (V)');
    add(labels, 'text', { class: 'tk', x: X0 - 8, y: CY + 5, 'text-anchor': 'end' }, '0');
    var hasPeak = L.indexOf('peak') >= 0;
    [CY].concat(hasPeak ? [] : [yV(pkA), yV(-pkA)]).forEach(function (ty) { note(X0 - 4, ty + 5, '−325', 'end', 44); });
    if (!hasPeak) {   // ± the peak on the axis, unless its label holds the number
      add(mid, 'line', { class: 'axis', x1: X0 - 5, y1: r1(yV(pkA)), x2: X0, y2: r1(yV(pkA)) });
      add(mid, 'line', { class: 'axis', x1: X0 - 5, y1: r1(yV(-pkA)), x2: X0, y2: r1(yV(-pkA)) });
      if (ask === 'peak') askTag(labels, X0 - 6, r1(yV(pkA)), 40, '?', 'end');
      else {
        add(labels, 'text', { class: 'tk', x: X0 - 8, y: r1(yV(pkA) + 5), 'text-anchor': 'end' }, num(pkA));
        add(labels, 'text', { class: 'tk', x: X0 - 8, y: r1(yV(-pkA) + 5), 'text-anchor': 'end' }, num(-pkA));
      }
    }

    // The waves: A's, then B's; each drawn to the pen or across the whole axis, a pen at A's angle.
    var upto = full ? cyc : uNow;
    var wave = function (cls, pk, off) {
      var n = Math.max(2, Math.ceil(upto * 96) + 1), pts = [];
      for (var j = 0; j < n; j++) { var u = upto * j / (n - 1); pts.push([xU(u), yV(pk * Math.sin(TAU * u + off))]); }
      if (upto > 0) add(front, 'path', { class: cls, d: poly(pts) });
    };
    // The average's hump: the first half cycle shaded under A's wave.
    if (L.indexOf('avg') >= 0) {
      var hp = [[xU(0), CY]];
      for (var j2 = 0; j2 <= 48; j2++) { var u2 = 0.5 * j2 / 48; hp.push([xU(u2), yV(pkA * Math.sin(TAU * u2))]); }
      hp.push([xU(0.5), CY]);
      add(back, 'path', { class: 'hump', d: poly(hp) + 'Z' });
    }
    wave('wA', pkA, 0);
    if (s.b) wave('wB', pkB, phi * RAD);
    var penX = xU(uNow);
    add(front, 'circle', { class: 'penA', cx: r1(penX), cy: r1(tipA[1]), r: 5 });
    if (s.b) add(front, 'circle', { class: 'penB', cx: r1(penX), cy: r1(tipB[1]), r: 5 });
    // The value at the pen, v = peak × sin(ωt), over the graph's right end (one decimal: 162.5 V).
    if (!s.b && (s.v || ask === 'v')) {
      if (ask === 'v') askTag(labels, X1, 18, tagW('v = ?'), 'v = ?', 'end');
      else add(labels, 'text', { class: 'tn', x: X1, y: 24, 'text-anchor': 'end' }, 'v = ' + v1(pkA * Math.sin(th)));
    }

    // The levels, each a line on A's wave with its value.
    // (Levels are drawn on a one-cycle axis: the peak's label over the half-cycle mark, the peak-to-peak
    // arrow just past the axis's end with its label over the graph, the RMS label under its line at the
    // right where the wave is below zero, the average's inside the hump.)
    var yPk = yV(pkA), pp = L.indexOf('pp') >= 0, dcRing = !!s.heaters && want(s).indexOf('dc') >= 0 && !ask;
    var yD0 = s.heaters && ask !== 'rms' ? yV(+p.dc) : null;
    if (hasPeak) {
      add(mid, 'line', { class: 'lvl', x1: X0, y1: r1(yPk), x2: X1, y2: r1(yPk) });
      if (ask === 'peak') { askTag(labels, xU(0.5), r1(yPk - 20), tagW('peak ?'), 'peak ?'); note(xU(0.5), yPk - 9, 'peak ?', 'middle', tagW('peak ?')); }
      else { add(labels, 'text', { class: 'tl', x: r1(xU(0.5)), y: r1(yPk - 9), 'text-anchor': 'middle' }, 'peak ' + volts(pkA)); note(xU(0.5), yPk - 9, 'peak ' + volts(pkA), 'middle'); }
    }
    if (pp) {
      vArrow(mid, XPP, yPk, yV(-pkA));
      var ppText = ask === 'pp' || ask === 'peak' ? 'peak-to-peak ?' : 'peak-to-peak ' + volts(2 * pkA);
      if (ask === 'pp' || ask === 'peak') askTag(labels, 556, 18, tagW(ppText), ppText, 'end');
      else add(labels, 'text', { class: 'tl', x: 556, y: 24, 'text-anchor': 'end' }, ppText);
    }
    if (L.indexOf('rms') >= 0) {
      var yR = yV(rmsOf(pkA)), rx = dcRing ? X1 - 30 : X1, rText = ask === 'rms' ? 'RMS ?' : 'RMS ' + volts(rmsOf(pkA));
      // Under its line, unless the DC level runs there: then over it.
      var ry = yD0 != null && yD0 > yR + 2 && yD0 < yR + 26 ? yR - 7 : yR + 19;
      if (ask === 'rms') askTag(labels, rx, r1(ry - 6), tagW(rText), rText, 'end');
      else { add(mid, 'line', { class: 'lvlR', x1: X0, y1: r1(yR), x2: X1, y2: r1(yR) }); add(labels, 'text', { class: 'tl', x: r1(rx), y: r1(ry), 'text-anchor': 'end' }, rText); }
      note(rx, ry, rText, 'end', ask === 'rms' ? tagW(rText) : null);
    }
    if (L.indexOf('avg') >= 0) {
      // Its label in two short lines inside the hump, clear of the wave's sides.
      var yA = yV(avgOf(pkA)), xm = xU(0.25);
      add(mid, 'line', { class: 'lvlA', x1: X0, y1: r1(yA), x2: r1(xU(0.5)), y2: r1(yA) });
      add(labels, 'text', { class: 'tl', x: r1(xm), y: r1(CY - 29), 'text-anchor': 'middle' }, 'average');
      note(xm, CY - 29, 'average', 'middle');
      if (ask === 'avg') askTag(labels, xm, CY - 11, 40, '?');
      else add(labels, 'text', { class: 'tl', x: r1(xm), y: r1(CY - 6), 'text-anchor': 'middle' }, volts(avgOf(pkA)));
      note(xm, CY - 6, volts(avgOf(pkA)), 'middle', 46);
    }

    // Phase: who leads, the peaks marked, Δt between them.
    var lead = '';
    if (s.b) {
      var ph = Math.round(phi);
      lead = ph === 0 ? 'in phase' : Math.abs(ph) === 180 ? 'in antiphase' : 'B ' + (ph > 0 ? 'leads' : 'lags') + ' A by ' + degs(Math.abs(ph));
      if (ask === 'lead') askTag(labels, X1, 18, tagW('B ? A'), 'B ? A', 'end');
      else if (ask === 'phi') { var qt2 = ph === 0 || Math.abs(ph) === 180 ? '?' : 'B ' + (ph > 0 ? 'leads' : 'lags') + ' A by ?'; askTag(labels, X1, 18, tagW(qt2), qt2, 'end'); }
      else add(labels, 'text', { class: 'tb', x: X1, y: 24, 'text-anchor': 'end' }, lead);
      if (s.dt) {
        var uA = cyc >= 2 ? 1.25 : 0.25, uB = uA - phi / 360, top = yV(Math.max(pkA, pkB)) - 14;
        add(mid, 'line', { class: 'dropA', x1: r1(xU(uA)), y1: r1(yV(pkA)), x2: r1(xU(uA)), y2: CY });
        add(front, 'circle', { class: 'pkA', cx: r1(xU(uA)), cy: r1(yV(pkA)), r: 5 });
        if (uB >= 0 && uB <= cyc) {
          add(mid, 'line', { class: 'dropB', x1: r1(xU(uB)), y1: r1(yV(pkB)), x2: r1(xU(uB)), y2: CY });
          add(front, 'circle', { class: 'pkB', cx: r1(xU(uB)), cy: r1(yV(pkB)), r: 5 });
          if (Math.abs(uA - uB) > 0.01) {
            var xa = xU(Math.min(uA, uB)), xb = xU(Math.max(uA, uB));
            add(mid, 'path', { class: 'brk', d: 'M' + r1(xa) + ' ' + r1(top + 6) + 'V' + r1(top) + 'H' + r1(xb) + 'V' + r1(top + 6) });
            var dtText = s.axis === 'deg' ? degs(Math.abs(phi)) + ' apart' : 'Δt = ' + ms(o.dt), dw = dtText.length * 8.3;
            var dx = K.clamp((xa + xb) / 2, X0 + dw / 2, X1 - dw / 2);
            if (ask === 'dt') askTag(labels, dx, r1(top - 16), tagW('Δt = ?'), 'Δt = ?');
            else add(labels, 'text', { class: 'tn', x: r1(dx), y: r1(top - 8), 'text-anchor': 'middle' }, dtText);
            note(dx, top - 8, dtText, 'middle');
          }
        }
      }
    }
    bottom = tickY + 4;
    if (soh) {   // the SOH memory triangle, smaller, in the band under the circle and the time axis
      drawTriangle(labels, ['O', 'S', 'H'], s.cover, PCX, bottom + 18, true);
      bottom += 18 + 86 + 6;
    }
    if (s.b && s.work && ask !== 'phi' && ask !== 'dt' && ask !== 'lead' && Math.abs(phi) > 0.5) {
      add(labels, 'text', { class: 'wk', x: 8, y: bottom + 26 }, 'φ = 360° × Δt ÷ T = 360° × ' + ms(o.dt) + ' ÷ ' + ms(o.T) + ' = ' + degs(Math.abs(phi)));
      bottom += 30;
    }

    // The heater test: the DC level across the graph, and two identical heaters' heat.
    if (s.heaters) {
      var dcHidden = ask === 'rms', dcv = +p.dc, yD = yV(dcv), sc = HW / cfg.Pmax;
      if (!dcHidden) {
        hline(mid, 'dcl', X0, X1, yD);
        if (want(s).indexOf('dc') >= 0 && !ask) { add(front, 'circle', { class: 'ring', cx: X1 - 14, cy: r1(yD), r: 11 }); add(front, 'circle', { class: 'knob', cx: X1 - 14, cy: r1(yD), r: 4 }); }
      }
      var hy = bottom + 8;
      HY = hy + 22;
      add(labels, 'line', { class: 'wA', x1: HB[0], y1: hy + 10, x2: HB[0] + 20, y2: hy + 10 });
      add(labels, 'text', { class: 'tb', x: HB[0] + 26, y: hy + 15 }, 'AC heater');
      add(labels, 'line', { class: 'dcl', x1: HB[1], y1: hy + 10, x2: HB[1] + 20, y2: hy + 10 });
      add(labels, 'text', { class: 'tb', x: HB[1] + 26, y: hy + 15 }, 'DC heater');
      heater(mid, HB[0], o.acHeat * sc);
      var hideHeat = dcHidden || ask === 'heat';
      heater(mid, HB[1], hideHeat ? 0 : o.dcHeat * sc);
      add(mid, 'line', { class: 'avgmark', x1: r1(HB[1] + o.acHeat * sc), y1: HY - 4, x2: r1(HB[1] + o.acHeat * sc), y2: HY + HH + 4 });
      var ly = HY + HH + 22;
      add(labels, 'text', { class: 't', x: HB[0], y: ly }, 'average heat ' + watts(o.acHeat));
      if (hideHeat) askTag(labels, HB[1], ly - 6, tagW('heat ?'), 'heat ?', 'start');
      else {
        add(labels, 'text', { class: 't', x: HB[1], y: ly }, 'heat ' + watts(o.dcHeat));
        if (Math.abs(o.dcHeat - o.acHeat) <= 0.002 * o.acHeat) add(labels, 'text', { class: 'tn', x: HB[1] + HW, y: ly, 'text-anchor': 'end' }, 'the bars match');
      }
      bottom = ly + 6;
    }
    // The dashed lines carrying each tip's height across to its pen, in pieces round any label they meet.
    if (!triPk) {
      hline(mid, 'proj', tipA[0], penX, tipA[1]);
      if (showB) hline(mid, 'projB', tipB[0], penX, tipB[1]);
    }
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(bottom + 10));

    // The grips: A's tip, and the DC line's ring.
    var dragA = want(s).indexOf('drag') >= 0 && !ask && !triPk, dragD = !!s.heaters && want(s).indexOf('dc') >= 0 && !ask;
    gripA.setAttribute('cx', r1(tipA[0])); gripA.setAttribute('cy', r1(tipA[1]));
    gripA.style.display = dragA ? '' : 'none';
    gripA.setAttribute('tabindex', dragA ? '0' : '-1');
    gripA.setAttribute('aria-valuenow', String(Math.round(a)));
    gripDC.setAttribute('cx', X1 - 14); gripDC.setAttribute('cy', r1(yV(+p.dc)));
    gripDC.style.display = dragD ? '' : 'none';

    // What it says to a screen reader.
    var words = 'An arrow turning about the centre of a circle, now ' + Math.round(a) + ' degrees round from pointing right. Its tip\'s height is carried across to a sine wave of voltage against time, peaking at ' +
      (ask === 'peak' ? 'a peak that is the question' : volts(pkA)) + '.';
    if (L.length) words += ' Lines on the wave mark ' + L.map(function (x) { return { peak: 'the peak', pp: 'the peak-to-peak', avg: 'the average over a half cycle', rms: 'the RMS level' }[x]; }).join(', ') + '.';
    if (soh) words += ' The arrow H, its height O dropped straight to the flat line, and the flat line make a right-angled triangle, with the angle turned, θ, at the centre. Under it the SOH triangle: O on top, S and H side by side' + (s.cover ? ', O covered, so O = S × H.' : '.');
    if (s.b) words += ' A second arrow B turns with it, and draws a second wave. ' + (ask === 'lead' || ask === 'phi' ? 'How they are shifted is the question.' : lead + '.');
    if (s.heaters) words += ' Under it two identical heaters, one on the wave and one on a steady DC level' + (ask === 'rms' || ask === 'heat' ? ', its heat hidden until you answer.' : ', giving ' + watts(o.dcHeat) + ' against the AC heater\'s ' + watts(o.acHeat) + '.');
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function spinLabel(on) { if (spinBtn) spinBtn.setLabel(on ? 'Pause' : 'Spin'); }
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), w = want(s);
    vis(spinBtn.el, w.indexOf('play') >= 0);
    vis(cAng.el, w.indexOf('ang') >= 0);
    vis(cDc.el, w.indexOf('dc') >= 0 && !!s.heaters && ask !== 'rms' && ask !== 'heat');
    vis(cPhi.el, w.indexOf('phi') >= 0 && !!s.b && ask !== 'phi' && ask !== 'lead');
    // No control in view: the controls box goes too, so no empty strip is left under the picture.
    card.controls.style.display = [spinBtn.el, cAng.el, cDc.el, cPhi.el].some(function (el) { return el.style.display !== 'none'; }) ? '' : 'none';
    var asked = s.readouts || [], any = false;
    ['ff', 'cf'].forEach(function (id) { var on = asked.indexOf(id) >= 0; RO[id].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  // The pointer's angle round the centre, on the turn nearest A's present one, within the axis's turns.
  function angFrom(x, y, now, win) {
    var d = Math.atan2(-(y - CY), x - PCX) / RAD, n = d / 360;
    n -= Math.round(n - now / 360);
    var v = n * 360;
    return ((v % win) + win) % win;
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { peak: lesson.peak || 325, f: lesson.f || 50, turn: lesson.turn || 3, W: lesson.heater || 1000 };
    cfg.bpeak = lesson.bpeak || cfg.peak;
    cfg.dc = deep({ min: 0, max: Math.ceil(cfg.peak * 1.05 / 10) * 10, step: 1, value: 100 }, lesson.dc);
    cfg.phi = deep({ min: -180, max: 180, step: 15, value: 60 }, lesson.phi);
    cfg.R = rmsOf(cfg.peak) * rmsOf(cfg.peak) / cfg.W;                     // each heater's resistance: RMS² ÷ its power
    cfg.k = R0 / Math.max(cfg.peak, cfg.bpeak, cfg.dc.max);                // drawing units per volt
    cfg.Pmax = Math.max(cfg.dc.max * cfg.dc.max / cfg.R, cfg.W);

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 340', width: '100%', role: 'img', 'aria-label': 'A turning arrow and the sine wave it draws' });
    card.fig.appendChild(svg);
    art = add(svg, 'g', {});
    var ui = add(svg, 'g', {});
    gripA = add(ui, 'circle', { class: 'grip', cx: PCX + R0, cy: CY, r: 15, role: 'slider', tabindex: '-1', 'aria-label': 'The angle A has turned', 'aria-valuemin': '0', 'aria-valuemax': '720' });
    gripDC = add(ui, 'circle', { class: 'grip', cx: X1 - 14, cy: CY, r: 15, 'aria-hidden': 'true' });
    cAng = K.control({ id: 'ang', label: 'Turned, ωt', min: 0, max: 720, step: 1, value: 0, fmt: function (v) { return degs(v); }, into: card.controls });
    cDc = K.control({ id: 'dc', label: 'DC level', min: cfg.dc.min, max: cfg.dc.max, step: cfg.dc.step, value: cfg.dc.value, snap: [rmsOf(cfg.peak)], fmt: function (v) { return volts(v); }, into: card.controls });
    cPhi = K.control({ id: 'phi', label: 'Phase of B', min: cfg.phi.min, max: cfg.phi.max, step: cfg.phi.step, value: cfg.phi.value, fmt: signed, into: card.controls });
    RO.ff = K.readout({ id: 'ff', label: 'Form factor', fmt: num, into: card.readouts });
    RO.cf = K.readout({ id: 'cf', label: 'Crest factor', fmt: num, into: card.readouts });
    K.model(solve);
    K.update(function (p, o) {
      var asking = !!askOf();
      if (+p.ang !== cAng.get() || +p.dc !== cDc.get() || +p.phi !== cPhi.get()) {   // read before a step set its controls
        p = Object.assign({}, p, { ang: cAng.get(), dc: cDc.get(), phi: cPhi.get() });
        o = solve(p);
      }
      if (seenAng === null || +p.ang !== seenAng) {   // the angle moved: Dan's slider or drag (it holds there), or a step's
        if (+p.ang === setAng.snap) ang = setAng.exact;
        else { if (seenAng !== null && anim.playing()) { anim.pause(); spinLabel(false); } ang = +p.ang; }
        seenAng = +p.ang;
      }
      // Answered "what DC heats the same?": the DC level goes to the RMS at once.
      if (wasAsking && !asking && S().ask === 'rms' && S().heaters) { cDc.set(rmsOf(cfg.peak), true); p = Object.assign({}, p, { dc: cDc.get() }); o = solve(p); }
      last = { p: p, o: o };
      if (asking) anim.pause();
      else if (wasAsking && S().spin) anim.play();
      spinLabel(anim.playing());
      wasAsking = asking;
      arrange();
      draw();
    });
    anim = K.anim({
      button: false,
      step: function (dt) {
        if (!last || card.asking()) { spinLabel(false); return false; }
        var win = 360 * cyclesOf(S());
        ang += 360 * dt / cfg.turn;
        if (ang >= win) ang -= win;   // round again: the pen starts again at the left
        cAng.set(ang, true); seenAng = cAng.get(); setAng = { snap: seenAng, exact: ang };
        draw();
      },
    });
    spinBtn = K.button({ label: 'Spin', secondary: true, into: card.controls, press: function () {
      if (!last || card.asking()) return;
      if (anim.playing()) anim.pause(); else anim.play();
      spinLabel(anim.playing());
    } });
    // Drag A's tip round, and the DC line up and down.
    K.drag(gripA, { control: 'ang', toValue: function (x, y) {
      if (!last || card.asking() || want(S()).indexOf('drag') < 0) return cAng.get();
      return angFrom(x, y, ang, 360 * cyclesOf(S()));
    } });
    K.drag(gripDC, { control: 'dc', toValue: function (x, y) {
      if (!last || card.asking() || want(S()).indexOf('dc') < 0) return cDc.get();
      return K.clamp((CY - y) / cfg.k, cfg.dc.min, cfg.dc.max);
    } });
    gripA.addEventListener('keydown', function (ev) {
      var by = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[ev.key];
      if (by == null || !last || card.asking() || want(S()).indexOf('drag') < 0) return;
      ev.preventDefault();
      cAng.set(K.clamp(Math.round(ang) + 15 * by, 0, 360 * cyclesOf(S()) - 1));
    });

    // Known answers, worked by hand (and the averages measured from the wave itself, not the formulas).
    var mean = function (fn, n) { var t = 0; for (var i = 0; i < n; i++) t += fn((i + 0.5) / n); return t / n; };
    K.check('A sine\'s RMS is 0.707 of its peak and its average over a half cycle 0.637: UK mains peaks at 325 V, so its RMS is 230 V and its half-cycle average 207 V; peak-to-peak 650 V', function () {
      var pk = 325, sq = Math.sqrt(mean(function (u) { var v = pk * Math.sin(TAU * u); return v * v; }, 4000));
      var av = mean(function (u) { return pk * Math.sin(Math.PI * u); }, 4000), o = solve({ dc: 0, phi: 0 });
      return num(rmsOf(pk)) === '230' && num(avgOf(pk)) === '207' && 2 * pk === 650 && K.near(sq, rmsOf(pk), 1e-6 * pk) && K.near(av, avgOf(pk), 1e-6 * pk) &&
        K.near(rmsOf(pk) / pk, 0.7071, 1e-4) && K.near(avgOf(pk) / pk, 0.6366, 1e-4) && K.near(o.rms, rmsOf(cfg.peak), 1e-9) && K.near(o.avg, avgOf(cfg.peak), 1e-9) && o.pp === 2 * cfg.peak;
    });
    K.check('For a sine the form factor (RMS ÷ average) is 1.11 and the crest factor (peak ÷ RMS) is 1.41, at any peak', function () {
      return [10, 100, 325, 440 * Math.SQRT2].every(function (pk) { return K.near(rmsOf(pk) / avgOf(pk), 1.1107, 1e-4) && K.near(pk / rmsOf(pk), 1.4142, 1e-4); }) && num(solve({ dc: 0, phi: 0 }).ff) === '1.11' && num(solve({ dc: 0, phi: 0 }).cf) === '1.41';
    });
    K.check('Two identical heaters heat the same when the DC level is the RMS: the AC heater\'s heat, the mean of v² ÷ R over a cycle, equals the DC heater\'s at 0.707 of the peak; at the peak itself the DC gives twice as much', function () {
      var pk = cfg.peak, R = cfg.R, ac = mean(function (u) { var v = pk * Math.sin(TAU * u); return v * v / R; }, 4000);
      var at = function (dc) { return solve({ dc: dc, phi: 0 }); };
      return K.near(ac, at(0).acHeat, 1e-6 * ac) && K.near(at(rmsOf(pk)).dcHeat, ac, 1e-9 * ac) && K.near(at(pk).dcHeat / ac, 2, 1e-9) && K.near(ac, cfg.W, 1e-6 * cfg.W);
    });
    K.check('φ = 360° × Δt ÷ T: at 50 Hz (T = 20 ms) B shifted 60° peaks 3.33 ms before A and so leads; at −60° it peaks 3.33 ms after and lags; at 180° B is A turned upside down (antiphase), at 0° the same (in phase)', function () {
      var T = 1 / 50, dt = 60 / 360 * T, pA = 0.25 * T, pB = (0.25 - 60 / 360) * T;
      var anti = K.linspace(0, 1, 37).every(function (u) { return K.near(Math.sin(TAU * u + Math.PI), -Math.sin(TAU * u), 1e-12); });
      return ms(dt) === '3.33 ms' && K.near(pA - pB, dt, 1e-12) && pB < pA && K.near(360 * dt / T, 60, 1e-9) && anti && K.near(Math.sin(TAU * 0.3 + 0), Math.sin(TAU * 0.3), 1e-15);
    });
    K.check('The peak and RMS triangle reads out its rules: cover RMS and RMS = peak ÷ √2 (325 ÷ √2 = 230 V); cover peak and peak = √2 × RMS. The SOH triangle: cover O and O = S × H, so 325 V at 30° stands 162.5 V high', function () {
      var g = K.svg('g'), rule = function (c, L3) { while (g.firstChild) g.removeChild(g.firstChild); drawTriangle(g, L3 || ['peak', '√2', 'RMS'], c, 0, 0); return g.querySelector('.trule').textContent; };
      return rule('RMS') === 'RMS = peak ÷ √2' && rule('peak') === 'peak = √2 × RMS' && rule('√2') === '√2 = peak ÷ RMS' && num(325 / Math.SQRT2) === '230' &&
        rule('O', ['O', 'S', 'H']) === 'O = S × H' && rule('H', ['O', 'S', 'H']) === 'H = O ÷ S' && v1(325 * Math.sin(30 * RAD)) === '162.5 V' && v1(325 * Math.sin(200 * RAD)) === '−111.2 V';
    });
    K.check('The SOH picture on the phasor: the height O drops straight from the tip to the flat line, as long as the arrow × |sin θ|; at 60° it stands above the line, at 200° it hangs below (v = −111.2 V), and H is labelled outside the triangle', function () {
      var r = R0, ok = [30, 60, 120, 200, 300].every(function (d) {
        var sd = sohSides(r, d * RAD), m = sd.mid, o = sd.out, f = sd.foot;
        return K.near(sd.foot[1], CY, 1e-12) && K.near(sd.foot[0], sd.tip[0], 1e-12) && K.near(Math.abs(sd.tip[1] - CY), r * Math.abs(Math.sin(d * RAD)), 1e-9) && o[0] * (f[0] - m[0]) + o[1] * (f[1] - m[1]) < 0;
      });
      return ok && sohSides(r, 60 * RAD).tip[1] < CY && sohSides(r, 200 * RAD).tip[1] > CY;
    });
    K.check('The picture follows the rule: at every angle the tip\'s height above the centre is k × peak × sin(ωt), the same height the wave has at the pen, so the dashed line is level; dragging to straight up sets 90°', function () {
      var k = cfg.k;
      var level = K.linspace(0, 360, 73).every(function (d) {
        var tipY = CY - k * cfg.peak * Math.sin(d * RAD), waveY = CY - k * cfg.peak * Math.sin(TAU * (d / 360));
        return K.near(tipY, waveY, 1e-9);
      });
      return level && K.near(angFrom(PCX, CY - 40, 0, 360), 90, 1e-9) && K.near(angFrom(PCX - 40, CY, 300, 720), 180, 1e-9) && K.near(angFrom(PCX + 40, CY, 350, 720), 360, 1e-9);
    });
  }

  function show(state) {
    state = state || {};
    if (!cAng) return;
    if (state.dc != null) cDc.set(state.dc, true);
    if (state.phi != null) cPhi.set(state.phi, true);
    var a = state.deg != null ? +state.deg : 0;
    cAng.set(a, true);
    ang = a; seenAng = cAng.get(); setAng = { snap: seenAng, exact: a };
    anim.pause();
    wasAsking = !!(card && card.asking());
    if (state.spin && !wasAsking) anim.play();
    spinLabel(anim.playing());
  }

  return { mount: mount, show: show };
})();
