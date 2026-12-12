/* ===== The turning coil: Module 4's first canvas (Introduction to AC), lessons i1 and i2 =====
   Two magnet poles, north on the left and south on the right, their field running straight across. A coil
   turns between them, seen end-on: a line with a wire at each end. The shaded band is the field passing
   through it, its flux share (cos θ). As it turns, the flux trace and the emf trace are drawn on one shared
   time axis on the right, with a pen on each at the coil's time; the emf is how fast the flux falls, so it
   peaks edge-on and is zero face-on. Dots and crosses on the coil's wires show the push out of and into the
   page; a lamp across the coil glows with the emf and its current reverses every half turn. Then period
   and frequency: one turn is one cycle, the speed in rev/s is the frequency in Hz, T is bracketed on the
   trace, ω = 2πf is a readout, and v = Vmax sin(ωt) is worked at a chosen time, in degrees (the time
   turned into an angle first) or with radians only inside the sine. Mirrors AC circuits lesson 1 (docs/courses/electrical/ac-circuits/
   i1.body.final.html): its coil, poles, flux band, traces, slope, push marks, lamp and drag.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed when
   it is made, so the ranges are set once per lesson here, not per step:
     f: {min, max, step, value}   the speed slider in rev/s (default 0.5 to 2 in 0.25 steps, opening on 1).
                                  It snaps to 50 and 60 when they are in range (50 Hz in the UK, 60 Hz on many ships).
     Vmax                         the emf's peak in V at the opening speed (default 10, an example coil)
     hold                         true: the peak stays at Vmax at every speed, as when a generator's field
                                  is adjusted to hold its voltage (say so in the step's foot). Default false:
                                  with the field held, the peak goes with the speed (Vmax × f ÷ the opening f).
     win                          the time axis in seconds (default two cycles at the opening speed: 2 s at
                                  1 rev/s, 40 ms at 50 rev/s). Keep a whole cycle in it at the slider's lowest speed.
     t: {step}                    the time slider's step in seconds (default win ÷ 400, rounded: 0.1 ms on a
                                  40 ms axis). Its range is always 0 to win.
     emax                         the emf axis's top in V (default: the peak at the slider's top speed, rounded up)
     slow                         how many times slower than real the coil turns on screen (default: 1 at up to
                                  0.5 rev/s, else so the opening speed takes 1.5 to 3 s a turn: 2 at 1 rev/s,
                                  100 at 50 rev/s). Shown as "shown 100 times slower" while it can spin.

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     f          the speed in rev/s on entering the step (left out: kept as it was)
     t          where the coil sits: its own clock in seconds (its angle from face-on is 360° × f × t), or
     deg        its angle from face-on in degrees instead (t = deg ÷ (360 × f)). Both left out: 0, face-on.
     spin       true: the coil turns steadily from there as the step opens, round and round, the traces
                starting again at the left each time they reach the right (default false: it sits still)
     controls   what Dan may use: any of 'drag' (drag the ringed wire round), 'play' (the Spin button),
                'f' (the speed slider), 't' (the time slider) (default ['drag', 'play']). The lesson's opening
                step needs 'play', 'f' or 't' in view: the self-test does not count a drag as a control.
     traces     'both' (default: the flux trace on top, the emf trace under it) | 'flux' | 'emf' (the emf trace
                alone, level with the coil: more room below for the triangle, the working or the lamp)
     trace      'pen' (default: each trace drawn from 0 to the coil's time, as a pen draws it) | 'full' (the whole
                axis drawn, the pens at the coil's time)
     slope      true: a short amber line rides the flux trace at the pen, its slope: the emf follows it
     marks      false: no dots and crosses on the coil's wires (default: shown whenever the emf is)
     lamp       true: a lamp across the coil's ends, glowing with the emf, an arrow under it for the current's
                way and size (left out with the triangle, and with traces 'flux')
     angle      true: the angle from face-on, as an arc on the coil from a short face-on line, and as the tag
                over the magnets ("45° from face-on", "90°, edge-on"; default: the tag names face-on and edge-on only)
     period     true: one period bracketed under the time axis, "T = 20 ms" | 'cycle': the same bracket,
                "one turn, one cycle" (before T is named)
     triangle   true (or 'fT'): the f T triangle under the magnets (1 on top, f and T side by side) in place of the
                lamp | 'w': the ω triangle (ω on top, 2π and f side by side: ω = 2π × f, 2π one plain constant);
     cover      with it, a corner: 'f' | 'T' | '1' (or 'ω' | '2π' | 'f'): that corner under a card and the rule left
                read out ("f = 1 ÷ T", "f = ω ÷ 2π")
     work       true: v = Vmax sin(ωt) worked at the coil's time, radians only inside the sine: four short lines
                under the magnets ("v = Vmax sin(ωt)", "= 325 × sin(314 × 0.0025)", "= 325 × sin(0.785 rad)",
                "= 230 V"), or two lines under the picture when the lamp or the triangle is there
                | 'deg': the same worked in degrees, the time turned into an angle first, the calculator in
                degrees (the simple way; show it before the radians): four lines ("θ = t ÷ T × 360°",
                "= 2 ÷ 20 × 360° = 36°", "v = 100 × sin 36°", "= 58.8 V"), or two ("θ = 2.5 ÷ 20 × 360° = 45°",
                "v = 100 × sin 45° = 70.7 V"). Both forms hide while asking 'emf', 'v', 'dir', 'peak' or 'angle'
     now        false: no "v = 7.07 V" display over the emf trace (default: shown with the emf trace, and left
                out with work, whose last line holds the value)
     readouts   the card's readouts: any of 'f' (frequency, Hz), 'w' (angular velocity ω, rad/s), 'T' (period;
                left out when the bracket shows it), 'share' (the flux share) (default none)
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                'flux' (the flux trace, its pen and the band) | 'emf' (also 'v', 'dir': the emf trace, its pen,
                the v display, the push marks, the slope, the lamp's glow and arrow, the working) | 'peak' (the
                ± peak ticks, the v display, the working) | 'f' (the speed slider hidden; its readout shows ?) |
                'T' (the bracket, the time ticks and the speed slider) | 'w' (its readout shows ?) |
                'angle' (the coil itself, its tag and both traces; the time axis keeps its dashed now line).
                The coil holds still until it is answered.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var TAU = 2 * Math.PI;
  var CX = 122, CY = 112, RC = 50;          // the coil's turning centre and half-width
  var PL = [8, 38], PR = [206, 236];         // the north and south poles' left and right edges
  var PX0 = 300, PX1 = 548;                  // the shared time axis
  var FA = RC, EA = 50;                      // flux share 1 is RC high, so the flux pen rides level with the ringed wire

  var cfg, card, svg, art, grip, cF, cT, anim, spinBtn;
  var RO = {};                               // the readouts by output id
  var last = null;                           // {p, o} of the latest redraw
  var clk = 0, seenT = null, wasAsking = false;   // the coil's own clock (exact; the slider moves in steps)
  var setT = { snap: null, exact: 0 };       // the time a step or the spin last put on the slider: its exact value

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function niceUp(x) {
    var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 4 ? 4 : m <= 5 ? 5 : 10) * e;
  }
  function niceDown(x) {
    var e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e;
    return (m >= 5 ? 5 : m >= 2 ? 2 : 1) * e;
  }

  // ---- numbers as the canvas writes them: three figures at most, no trailing zeros, a true minus ----
  function num(v) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0';
    var s = String(+(+v).toPrecision(3));
    if (/e/.test(s)) s = (+v).toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('-', '−');
  }
  function secs(t) { return t < 1 ? num(t * 1000) + ' ms' : num(t) + ' s'; }   // 0.02 -> "20 ms", 2 -> "2 s"
  function plainS(t) { return String(+(+t).toPrecision(4)); }                  // a time in seconds for the working: 0.0025
  function degOf(th) { var d = ((th * 180 / Math.PI) % 360 + 360) % 360; return Math.round(d) % 360; }

  // ---- the model ----
  function peakAt(f) { return cfg.hold ? cfg.Vmax : cfg.Vmax * f / cfg.f.value; }
  function solve(p) {
    var f = +p.f, t = +p.t, th = TAU * f * t;
    return { fHz: f, w: TAU * f, T: 1 / f, share: Math.cos(th), v: peakAt(f) * Math.sin(th), pk: peakAt(f) };
  }
  // The emf at time t is minus how fast the flux through the coil changes: with the flux linkage
  // (peak ÷ ω) × cos(ωt), that is peak × sin(ωt).
  function linkage(f, t) { return peakAt(f) / (TAU * f) * Math.cos(TAU * f * t); }
  // v = Vmax sin(ωt) worked at time t, as the canvas writes it. work true: radians only inside the sine,
  // "v = Vmax sin(ωt)", "= 100 × sin(314 × 0.002)", "= 100 × sin(0.628 rad)", "= 58.8 V". work 'deg': the time
  // turned into an angle first, "θ = t ÷ T × 360°", "= 2 ÷ 20 × 360° = 36°", "v = 100 × sin 36°", "= 58.8 V".
  // pk: the peak at speed f. two: the same in two lines, for under the picture.
  function workLines(mode, pk, f, t, two) {
    var e = pk * Math.sin(TAU * f * t), ve = '= ' + num(e) + ' V';
    if (mode === 'deg') {
      var d = num(360 * f * t), l1 = num(t * 1000) + ' ÷ ' + num(1000 / f) + ' × 360° = ' + d + '°', l2 = 'v = ' + num(pk) + ' × sin ' + d + '°';
      return two ? ['θ = ' + l1, l2 + ' ' + ve] : ['θ = t ÷ T × 360°', '= ' + l1, l2, ve];
    }
    var w = TAU * f, r1s = '= ' + num(pk) + ' × sin(' + num(w) + ' × ' + plainS(t) + ')', r2s = '= ' + num(pk) + ' × sin(' + num(w * t) + ' rad)';
    return two ? ['v = Vmax sin(ωt) ' + r1s, r2s + ' ' + ve] : ['v = Vmax sin(ωt)', r1s, r2s, ve];
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function emfAsked(a) { return a === 'emf' || a === 'v' || a === 'dir'; }
  function traceSet(s) { return s.traces === 'flux' || s.traces === 'emf' ? s.traces : 'both'; }
  function want(s) { return s.controls || ['drag', 'play']; }
  function printed(q, s) { return q === 'T' && s.period === true; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function poly(pts) { return 'M' + pts.map(function (q) { return r1(q[0]) + ' ' + r1(q[1]); }).join('L'); }
  function askTag(g, x, y, w, text, h) {   // a "?" on an amber tag: what the open question asks
    h = h || 32;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function arrow(g, cls, hcls, p, q, head) {
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), h = head || 9;
    if (L < h + 2) return false;
    var ux = dx / L, uy = dy / L, bx = q[0] - ux * h, by = q[1] - uy * h, w = h * 0.55;
    add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(bx + ux), y2: r1(by + uy) });
    add(g, 'path', { class: hcls, d: 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(bx - uy * w) + ' ' + r1(by + ux * w) + 'L' + r1(bx + uy * w) + ' ' + r1(by - ux * w) + 'Z' });
    return true;
  }
  // A wire seen end-on with the push along it: a dot coming out of the page, a cross going in.
  function pushMark(g, p, out) {
    add(g, 'circle', { class: 'wire', cx: r1(p[0]), cy: r1(p[1]), r: 9 });
    if (out) add(g, 'circle', { class: 'pdot', cx: r1(p[0]), cy: r1(p[1]), r: 3.2 });
    else {
      add(g, 'line', { class: 'px', x1: r1(p[0] - 4.2), y1: r1(p[1] - 4.2), x2: r1(p[0] + 4.2), y2: r1(p[1] + 4.2) });
      add(g, 'line', { class: 'px', x1: r1(p[0] - 4.2), y1: r1(p[1] + 4.2), x2: r1(p[0] + 4.2), y2: r1(p[1] - 4.2) });
    }
  }
  // The coil's two wires at angle th from face-on (face-on: one straight above the other, square to the field).
  function sideA(th) { return [CX - RC * Math.sin(th), CY - RC * Math.cos(th)]; }
  function sideB(th) { return [CX + RC * Math.sin(th), CY + RC * Math.cos(th)]; }
  // Points of fn(u) for u from 0 to upto, finely sampled: [time, value].
  function samples(fn, f, upto) {
    var n = Math.max(2, Math.ceil(upto * f * 64) + 1), out = [];
    for (var j = 0; j < n; j++) { var u = upto * j / (n - 1); out.push([u, fn(u)]); }
    return out;
  }
  function xT(u) { return PX0 + u / cfg.win * (PX1 - PX0); }

  // ---- the rule's triangle (CLAUDE.md: a true three-letter triangle; f = 1 ÷ T has 1 on top) ----
  // Copied from Module 1's loop canvas, with its letters given as a list so the 1 can sit on top.
  function drawTriangle(g, L3, cover, cx, ty) {
    var top = L3[0], lf = L3[1], rt = L3[2], cov = cover != null && L3.indexOf(String(cover)) >= 0 ? String(cover) : '';
    var w = 150, h = 112, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 12]; spots[lf] = [cx - w * 0.2, bot - 16]; spots[rt] = [cx + w * 0.2, bot - 16];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k];
      var cw = Math.max(32, k.length * 17 + 6);
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - cw / 2), y: r1(at[1] - 23), width: cw, height: 30, rx: 6 });
      else add(g, 'text', { class: 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    add(g, 'text', { class: 'ta', x: cx, y: ty - 10, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 32, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 56, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
    return bot + (cov ? 60 : 36);
  }

  // ---- the picture ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), ask = askOf(), f = +p.f, t = clk, th = TAU * f * t, c = Math.cos(th), sn = Math.sin(th);
    var pk = peakAt(f), e = pk * sn, set = traceSet(s), full = s.trace === 'full';
    var showFlux = set !== 'emf', showEmf = set !== 'flux';
    var hideFlux = ask === 'flux', hideEmf = emfAsked(ask), hideCoil = ask === 'angle';
    var marks = showEmf && s.marks !== false && !hideEmf && !hideCoil, sg = Math.abs(sn) > 0.06 ? (sn > 0 ? 1 : -1) : 0;
    var hb = RC * Math.abs(c), pa = sideA(th), pb = sideB(th), ky = EA / cfg.emax;
    var FY = CY, EY = set === 'emf' ? CY : CY + 150;   // the emf trace sits under the flux trace, or level with the coil alone
    var bottom = 0;
    while (art.firstChild) art.removeChild(art.firstChild);
    var back = add(art, 'g', {}), mid = add(art, 'g', {}), front = add(art, 'g', {}), labels = add(art, 'g', {});

    // Over the magnets: the coil's angle, or its named positions.
    var deg = degOf(th), named = deg === 0 || deg === 180 ? 'face-on' : deg === 90 || deg === 270 ? 'edge-on' : '';
    if (hideCoil) askTag(labels, CX, 16, 180, 'angle = ?', 28);
    else if (s.angle) add(labels, 'text', { class: 'tb', x: CX, y: 22, 'text-anchor': 'middle' }, named ? deg + '°, ' + named : deg + '° from face-on');
    else if (named) add(labels, 'text', { class: 'tb', x: CX, y: 22, 'text-anchor': 'middle' }, named);
    if (cfg.slow > 1 && (want(s).indexOf('play') >= 0 || s.spin)) add(labels, 'text', { class: 'tm', x: PX1, y: 22, 'text-anchor': 'end' }, 'shown ' + num(cfg.slow) + ' times slower');

    // The poles, the flux band and the field lines (those passing through the coil in its colour).
    add(back, 'rect', { class: 'pole', x: PL[0], y: CY - 78, width: PL[1] - PL[0], height: 156, rx: 3 });
    add(back, 'rect', { class: 'pole', x: PR[0], y: CY - 78, width: PR[1] - PR[0], height: 156, rx: 3 });
    add(labels, 'text', { class: 'pl', x: (PL[0] + PL[1]) / 2, y: CY + 6, 'text-anchor': 'middle' }, 'N');
    add(labels, 'text', { class: 'pl', x: (PR[0] + PR[1]) / 2, y: CY + 6, 'text-anchor': 'middle' }, 'S');
    var band = showFlux && !hideFlux && !hideCoil;
    if (band && hb > 0.4) add(back, 'rect', { class: 'band', x: PL[1], y: r1(CY - hb), width: PR[0] - PL[1], height: r1(2 * hb) });
    for (var k = -4; k <= 4; k++) {
      var y = CY + 18 * k, on = band && y > CY - hb + 0.5 && y < CY + hb - 0.5;
      add(mid, 'line', { class: 'fl' + (on ? ' on' : ''), x1: PL[1], y1: y, x2: PR[0] - 9, y2: y });
      add(mid, 'path', { class: 'flh' + (on ? ' on' : ''), d: 'M' + PR[0] + ' ' + y + 'l-10 -4.5v9z' });
    }

    // The coil: the angle from face-on, the coil, its push marks, the ring Dan drags.
    var canDrag = want(s).indexOf('drag') >= 0 && !ask;
    if (hideCoil) askTag(front, CX, CY, 44, '?');
    else {
      if (s.angle) {
        add(front, 'line', { class: 'ref', x1: CX, y1: CY, x2: CX, y2: CY - 34 });
        var m = ((th % TAU) + TAU) % TAU;
        if (m > 0.04 && m < TAU - 0.04) {
          var ra = 22, q = [CX - ra * Math.sin(m), CY - ra * Math.cos(m)];
          add(front, 'path', { class: 'arc', d: 'M' + CX + ' ' + (CY - ra) + 'A' + ra + ' ' + ra + ' 0 ' + (m > Math.PI ? 1 : 0) + ' 0 ' + r1(q[0]) + ' ' + r1(q[1]) });
          // θ inside its wedge, beyond the arc, set between two field lines (they are 18 apart).
          var gy = CY - 36 * Math.cos(m / 2), gc = CY + 18 * (Math.floor((gy - CY) / 18) + 0.5);
          if (m > 0.75 && m < TAU - 0.75) add(labels, 'text', { class: 'tn', x: r1(CX - 36 * Math.sin(m / 2)), y: r1(gc + 6), 'text-anchor': 'middle' }, 'θ');
        }
      }
      add(front, 'line', { class: 'coil', x1: r1(pa[0]), y1: r1(pa[1]), x2: r1(pb[0]), y2: r1(pb[1]) });
      if (marks && sg) { pushMark(front, pa, sg > 0); pushMark(front, pb, sg < 0); }
      else { add(front, 'circle', { class: 'wire', cx: r1(pa[0]), cy: r1(pa[1]), r: 9 }); add(front, 'circle', { class: 'wire', cx: r1(pb[0]), cy: r1(pb[1]), r: 9 }); }
      if (canDrag) add(front, 'circle', { class: 'ring', cx: r1(pa[0]), cy: r1(pa[1]), r: 14 });
    }
    bottom = CY + 78;

    // The traces against one time axis: the flux share on top, the emf under it.
    var upto = full ? cfg.win : t;
    var tickRow = function (yb) {
      var hideTicks = ask === 'T';
      add(labels, 'text', { class: 'tk', x: PX0, y: yb, 'text-anchor': 'middle' }, '0');
      if (!hideTicks) {
        add(labels, 'text', { class: 'tk', x: r1(xT(cfg.win / 2)), y: yb, 'text-anchor': 'middle' }, secs(cfg.win / 2));
        add(labels, 'text', { class: 'tk', x: PX1, y: yb, 'text-anchor': 'end' }, secs(cfg.win));
      }
      return yb;
    };
    var axisBox = function (g, y0, a) {
      add(g, 'line', { class: 'axis', x1: PX0, y1: y0 - a - 4, x2: PX0, y2: y0 + a + 4 });
      add(g, 'line', { class: 'zero', x1: PX0, y1: y0, x2: PX1, y2: y0 });
      [0.5, 1].forEach(function (k2) { add(g, 'line', { class: 'axis', x1: r1(xT(cfg.win * k2)), y1: y0 - 4, x2: r1(xT(cfg.win * k2)), y2: y0 + 4 }); });
    };
    if (showFlux) {
      add(labels, 'text', { class: 'ta', x: PX0, y: 46 }, 'flux share');
      axisBox(mid, FY, FA);
      add(labels, 'text', { class: 'tk', x: PX0 - 8, y: FY - FA + 5, 'text-anchor': 'end' }, '1');
      add(labels, 'text', { class: 'tk', x: PX0 - 8, y: FY + 5, 'text-anchor': 'end' }, '0');
      add(labels, 'text', { class: 'tk', x: PX0 - 8, y: FY + FA + 5, 'text-anchor': 'end' }, '−1');
      if (hideFlux) askTag(labels, r1(K.clamp(xT(t), PX0 + 24, PX1 - 24)), FY, 44, '?');
      else if (hideCoil) add(front, 'line', { class: 'now', x1: r1(xT(t)), y1: FY - FA - 4, x2: r1(xT(t)), y2: FY + FA + 4 });
      else {
        if (upto > 0) add(front, 'path', { class: 'tf', d: poly(samples(function (u) { return Math.cos(TAU * f * u); }, f, upto).map(function (q) { return [xT(q[0]), FY - FA * q[1]]; })) });
        add(front, 'line', { class: 'now', x1: r1(xT(t)), y1: FY - FA - 4, x2: r1(xT(t)), y2: FY + FA + 4 });
        if (s.slope && !hideEmf) {   // the flux trace's slope at the coil's time, a short line along it
          var x0 = xT(t), y0 = FY - FA * c, sl = FA * TAU * f * sn / ((PX1 - PX0) / cfg.win), kk = 1 / Math.hypot(1, sl);
          var lo = Math.max(-22 * kk, PX0 + 1 - x0), hi = Math.min(22 * kk, PX1 - x0);
          add(front, 'line', { class: 'slope', x1: r1(x0 + lo), y1: r1(y0 + sl * lo), x2: r1(x0 + hi), y2: r1(y0 + sl * hi) });
        }
        add(front, 'circle', { class: 'penF', cx: r1(xT(t)), cy: r1(FY - FA * c), r: 5 });
      }
      bottom = Math.max(bottom, FY + FA + 4);
      if (!showEmf) bottom = tickRow(FY + FA + 24);
    }
    if (showEmf) {
      var ty = EY - EA - 16;
      add(labels, 'text', { class: 'ta', x: PX0, y: ty }, 'emf v (V)');
      if (s.now !== false && !s.work && !hideEmf && !hideCoil && ask !== 'peak') add(labels, 'text', { class: 'tb', x: PX1, y: ty, 'text-anchor': 'end' }, 'v = ' + num(e) + ' V');
      axisBox(mid, EY, EA);
      var pky = Math.min(pk, cfg.emax) * ky;
      if (pky >= 20) add(labels, 'text', { class: 'tk', x: PX0 - 8, y: EY + 5, 'text-anchor': 'end' }, '0');   // a small peak's ticks take its place
      add(mid, 'line', { class: 'axis', x1: PX0 - 5, y1: r1(EY - pky), x2: PX0, y2: r1(EY - pky) });
      add(mid, 'line', { class: 'axis', x1: PX0 - 5, y1: r1(EY + pky), x2: PX0, y2: r1(EY + pky) });
      if (ask === 'peak') askTag(labels, PX0 - 26, r1(EY - pky), 40, '?', 28);
      else {
        add(labels, 'text', { class: 'tk', x: PX0 - 8, y: r1(EY - pky + 5), 'text-anchor': 'end' }, num(pk));
        if (pky >= 9) add(labels, 'text', { class: 'tk', x: PX0 - 8, y: r1(EY + pky + 5), 'text-anchor': 'end' }, num(-pk));
      }
      if (hideEmf) askTag(labels, r1(K.clamp(xT(t), PX0 + 24, PX1 - 24)), EY, 44, '?');
      else if (hideCoil) add(front, 'line', { class: 'now', x1: r1(xT(t)), y1: EY - EA - 4, x2: r1(xT(t)), y2: EY + EA + 4 });
      else {
        if (upto > 0) add(front, 'path', { class: 'te', d: poly(samples(function (u) { return K.clamp(pk * Math.sin(TAU * f * u), -cfg.emax, cfg.emax); }, f, upto).map(function (q) { return [xT(q[0]), EY - ky * q[1]]; })) });
        add(front, 'line', { class: 'now', x1: r1(xT(t)), y1: EY - EA - 4, x2: r1(xT(t)), y2: EY + EA + 4 });
        add(front, 'circle', { class: 'penE', cx: r1(xT(t)), cy: r1(EY - ky * K.clamp(e, -cfg.emax, cfg.emax)), r: 5 });
      }
      bottom = tickRow(EY + EA + 24);
    }
    // One period, bracketed under the time axis.
    if (s.period && (showEmf || showFlux)) {
      var yb = bottom + 8, x1 = xT(Math.min(cfg.win, 1 / f));
      if (ask === 'T') askTag(labels, (PX0 + PX1) / 2, yb + 14, 96, 'T = ?', 28);
      else {
        add(mid, 'path', { class: 'brk', d: 'M' + PX0 + ' ' + yb + 'V' + (yb + 7) + 'H' + r1(x1) + 'V' + yb });
        var lab = s.period === 'cycle' ? 'one turn, one cycle' : 'T = ' + secs(1 / f), lw = lab.length * 8.4;
        add(labels, 'text', { class: 'tn', x: r1(K.clamp((PX0 + x1) / 2, PX0 + lw / 2, PX1 - lw / 2)), y: yb + 26, 'text-anchor': 'middle' }, lab);
      }
      bottom = yb + 28;
    }

    // Under the magnets: the f T triangle, or the lamp across the coil's ends.
    var lit = 0, leftFree = !s.triangle && !(s.lamp && showEmf);
    if (s.triangle) bottom = Math.max(bottom, drawTriangle(labels, s.triangle === 'w' ? ['ω', '2π', 'f'] : ['1', 'f', 'T'], s.cover, CX, 226));
    else if (s.lamp && showEmf) {
      var ly = 254;
      add(mid, 'path', { class: 'lead2', d: 'M' + (CX - 64) + ' 212V' + ly + 'H' + (CX - 18) + 'M' + (CX + 18) + ' ' + ly + 'H' + (CX + 64) + 'V212' });
      add(mid, 'circle', { class: 'term', cx: CX - 64, cy: 212, r: 3.5 });
      add(mid, 'circle', { class: 'term', cx: CX + 64, cy: 212, r: 3.5 });
      add(labels, 'text', { class: 'tm', x: CX, y: 226, 'text-anchor': 'middle' }, 'from the coil');
      lit = hideEmf ? 0 : K.clamp(Math.abs(e) / cfg.emax, 0, 1);
      if (lit > 0.01) {
        add(back, 'circle', { class: 'glow', cx: CX, cy: ly, r: r1(18 + 9 * lit), 'fill-opacity': r1(lit * 40) / 100 });
        add(back, 'circle', { class: 'glow', cx: CX, cy: ly, r: 16, 'fill-opacity': r1(lit * 90) / 100 });
      }
      add(front, 'circle', { class: 'lamp', cx: CX, cy: ly, r: 17, 'fill-opacity': lit > 0.01 ? 0 : 1 });
      add(front, 'line', { class: 'lampx', x1: CX - 12, y1: ly - 12, x2: CX + 12, y2: ly + 12 });
      add(front, 'line', { class: 'lampx', x1: CX - 12, y1: ly + 12, x2: CX + 12, y2: ly - 12 });
      var L = 44 * lit, drew = !hideEmf && sg && arrow(front, 'cur', 'curh', [CX - sg * L, ly + 36], [CX + sg * L, ly + 36], 10);
      add(labels, 'text', { class: 't', x: CX, y: ly + 62, 'text-anchor': 'middle' }, hideEmf ? 'current ?' : drew ? 'current' : sg ? 'a little current' : 'no current');
      bottom = Math.max(bottom, ly + 66);
    }

    // v = Vmax sin(ωt), worked at the coil's time: in radians inside the sine, or (work 'deg') in degrees.
    if (s.work && showEmf && !hideEmf && !hideCoil && ask !== 'peak') {
      if (leftFree) {
        workLines(s.work, pk, f, t, false).forEach(function (line, i) { add(labels, 'text', { class: i === 3 ? 'wkb' : 'wk', x: 8, y: CY + 116 + 25 * i }, line); });
        bottom = Math.max(bottom, CY + 196);
      } else {
        workLines(s.work, pk, f, t, true).forEach(function (line, i) { add(labels, 'text', { class: 'wk', x: 8, y: bottom + 28 + 24 * i }, line); });
        bottom += 56;
      }
    }

    // The key: what the band, the dots and crosses and the amber line are.
    var items = [];
    if (band) items.push({ w: 20, sw: function (g, x, yy) { add(g, 'rect', { class: 'sw', x: x, y: yy - 7, width: 20, height: 14, rx: 2 }); }, label: 'field through the coil' });
    if (marks && (sg || s.spin || want(s).indexOf('play') >= 0 || want(s).indexOf('drag') >= 0 || want(s).indexOf('t') >= 0)) items.push({ w: 44, sw: function (g, x, yy) { pushMark(g, [x + 9, yy], true); pushMark(g, [x + 33, yy], false); }, label: 'push out of, into the page' });
    if (s.slope && showFlux && !hideEmf && !hideFlux) items.push({ w: 24, sw: function (g, x, yy) { add(g, 'line', { class: 'slope', x1: x, y1: yy, x2: x + 24, y2: yy }); }, label: 'slope of the flux' });
    if (items.length) {
      var kx = 8, krow = bottom + 30;
      items.forEach(function (it) {
        var tw = it.label.length * 8, wid = it.w + 8 + tw;
        if (kx > 8 && kx + wid > 552) { kx = 8; krow += 26; }
        it.sw(labels, kx, krow - 5);
        add(labels, 'text', { class: 'ky', x: kx + it.w + 8, y: krow }, it.label);
        kx += wid + 20;
      });
      bottom = krow + 4;
    }
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(bottom + 10));

    // The grip on the ringed wire: kept in the page, moved to the wire.
    grip.setAttribute('cx', r1(pa[0])); grip.setAttribute('cy', r1(pa[1]));
    grip.style.display = canDrag && !hideCoil ? '' : 'none';
    grip.setAttribute('tabindex', canDrag ? '0' : '-1');
    grip.setAttribute('aria-valuenow', String(deg));
    grip.setAttribute('aria-valuetext', deg + ' degrees from face-on');

    // What it says to a screen reader.
    var words = 'A north pole on the left and a south pole on the right, their field running straight across. A coil turns between them at ' +
      num(f) + ' turns a second' + (hideCoil ? ', its angle hidden until you answer.' : ', now ' + deg + ' degrees from face-on.');
    if (showFlux) words += hideFlux ? ' The flux through it is the question.' : ' The shaded band is the field passing through it, traced on the right.';
    if (showEmf) words += hideEmf || hideCoil ? ' Its emf is ' + (hideEmf ? 'the question.' : 'hidden until you answer.') : ' Its emf is ' + num(e) + ' V, peaking at ' + (ask === 'peak' ? 'a peak that is the question' : num(pk) + ' V') + '.';
    if (s.period) words += ' One period is bracketed under the time axis.';
    if (s.lamp && showEmf && !s.triangle) words += hideEmf ? ' A lamp across it.' : ' A lamp across it glows ' + (lit > 0.5 ? 'brightly.' : lit > 0.01 ? 'dimly.' : 'not at all.');
    svg.setAttribute('aria-label', words);
  }

  function spinLabel(on) { if (spinBtn) spinBtn.setLabel(on ? 'Pause' : 'Spin'); }

  // ---- what the card shows around the canvas ----
  function vis(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), w = want(s);
    vis(cF.el, w.indexOf('f') >= 0 && ask !== 'f' && ask !== 'T');
    vis(cT.el, w.indexOf('t') >= 0 && ask !== 'angle');
    vis(spinBtn.el, w.indexOf('play') >= 0);
    var asked = s.readouts || [], any = false;
    [['fHz', 'f'], ['w', 'w'], ['T', 'T'], ['share', 'share']].forEach(function (x) {   // hidden, not taken off the page
      var on = asked.indexOf(x[1]) >= 0 && !printed(x[1], s);
      RO[x[0]].el.style.display = on ? '' : 'none';
      any = any || on;
    });
    card.readouts.style.display = any ? '' : 'none';
  }

  // The pointer's angle round the coil's centre, on the turn nearest the coil's present one, as a time.
  function tFrom(x, y, f, tNow) {
    var ang = Math.atan2(-(x - CX), -(y - CY)), n = ang / TAU;
    n -= Math.round(n - tNow * f);
    return K.clamp(n / f, 0, cfg.win);
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { f: deep({ min: 0.5, max: 2, step: 0.25, value: 1 }, lesson.f), Vmax: lesson.Vmax || 10, hold: !!lesson.hold };
    cfg.win = lesson.win || 2 / cfg.f.value;
    cfg.tStep = (lesson.t && lesson.t.step) || niceDown(cfg.win / 400);
    cfg.emax = lesson.emax || niceUp(cfg.hold ? cfg.Vmax : cfg.Vmax * cfg.f.max / cfg.f.value);
    cfg.slow = lesson.slow || (cfg.f.value <= 0.5 ? 1 : niceUp(1.5 * cfg.f.value));

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 400', width: '100%', role: 'img', 'aria-label': 'A coil turning between two magnet poles' });
    card.fig.appendChild(svg);
    art = add(svg, 'g', {});
    var ui = add(svg, 'g', {});
    grip = add(ui, 'circle', { class: 'grip', cx: CX, cy: CY - RC, r: 16, role: 'slider', tabindex: '-1', 'aria-label': 'The coil\'s angle from face-on', 'aria-valuemin': '0', 'aria-valuemax': '360' });
    var snaps = [50, 60].filter(function (v) { return v >= cfg.f.min && v <= cfg.f.max; });
    cF = K.control({ id: 'f', label: 'Speed', min: cfg.f.min, max: cfg.f.max, step: cfg.f.step, value: cfg.f.value, snap: snaps.length ? snaps : undefined,
      fmt: function (v) { return num(v) + ' rev/s'; }, into: card.controls });
    cT = K.control({ id: 't', label: 'Time t', min: 0, max: cfg.win, step: cfg.tStep, value: 0, fmt: secs, into: card.controls });
    RO.fHz = K.readout({ id: 'fHz', label: 'Frequency f', fmt: function (v) { return num(v) + ' Hz'; }, into: card.readouts });
    RO.w = K.readout({ id: 'w', label: 'Angular velocity ω', fmt: function (v) { return num(v) + ' rad/s'; }, into: card.readouts });
    RO.T = K.readout({ id: 'T', label: 'Period T', fmt: secs, into: card.readouts });
    RO.share = K.readout({ id: 'share', label: 'Flux share', fmt: num, into: card.readouts });
    K.model(solve);
    K.update(function (p, o) {
      var asking = !!askOf();
      if (+p.t !== cT.get() || +p.f !== cF.get()) p = Object.assign({}, p, { t: cT.get(), f: cF.get() });   // read before a step set its controls
      if (seenT === null || +p.t !== seenT) {   // the time moved: Dan's slider or drag (the coil goes there and holds), or a step's
        if (+p.t === setT.snap) clk = setT.exact;
        else { if (seenT !== null && anim.playing()) { anim.pause(); spinLabel(false); } clk = +p.t; }
        seenT = +p.t;
      }
      last = { p: p, o: o };
      if (asking) anim.pause();
      else if (wasAsking && S().spin) anim.play();   // answered: a spinning step carries on
      spinLabel(anim.playing());
      wasAsking = asking;
      arrange();
      draw();
    });
    // One button spins and pauses the coil (a step that opens spinning starts it too, so the motion has no Play of its own).
    anim = K.anim({
      button: false,
      step: function (dt) {
        if (!last || card.asking()) { spinLabel(false); return false; }
        clk += dt / cfg.slow;
        if (clk > cfg.win) clk -= cfg.win;   // round again: the traces start again at the left
        cT.set(clk, true); seenT = cT.get(); setT = { snap: seenT, exact: clk };
        if (RO.share.el.style.display !== 'none') RO.share.set(Math.cos(TAU * last.p.f * clk));
        draw();
      },
    });
    spinBtn = K.button({ label: 'Spin', secondary: true, into: card.controls, press: function () {
      if (!last || card.asking()) return;
      if (anim.playing()) anim.pause(); else anim.play();
      spinLabel(anim.playing());
    } });
    // Drag the ringed wire round: the time whose angle points at the pointer.
    K.drag(grip, { control: 't', toValue: function (x, y) {
      if (!last || card.asking() || want(S()).indexOf('drag') < 0) return cT.get();
      return tFrom(x, y, +last.p.f, clk);
    } });
    grip.addEventListener('keydown', function (ev) {
      var by = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[ev.key];
      if (by == null || !last || card.asking() || want(S()).indexOf('drag') < 0) return;
      ev.preventDefault();
      cT.set(K.clamp(clk + by / (24 * last.p.f), 0, cfg.win));
    });

    // Known answers, worked by hand.
    K.check('One turn is one cycle: at 50 rev/s the wave repeats every 20 ms (50 Hz) and ω = 2π × 50 = 314 rad/s; at 60 rev/s, 16.7 ms and 377 rad/s', function () {
      var a = solve({ f: 50, t: 0 }), b = solve({ f: 60, t: 0 });
      return K.near(a.T, 0.02, 1e-12) && a.fHz === 50 && num(a.w) === '314' && secs(a.T) === '20 ms' && secs(b.T) === '16.7 ms' && num(b.w) === '377';
    });
    K.check('Face-on (0° and 180°) the flux share is 1 and −1 and the emf 0; edge-on (90°) the share is 0 and the emf at its peak; at 270° the peak the other way', function () {
      var f = cfg.f.value, q = function (d) { return solve({ f: f, t: d / (360 * f) }); }, pk = peakAt(f);
      return K.near(q(0).share, 1, 1e-12) && K.near(q(0).v, 0, 1e-9) && K.near(q(180).share, -1, 1e-12) && K.near(q(180).v, 0, 1e-9 * pk) &&
        K.near(q(90).share, 0, 1e-12) && K.near(q(90).v, pk, 1e-9 * pk) && K.near(q(270).v, -pk, 1e-9 * pk);
    });
    K.check('The emf is minus how fast the flux through the coil changes, at every time and speed: biggest where the flux trace is steepest, edge-on', function () {
      var h = 1e-7;
      return [cfg.f.min, cfg.f.value, cfg.f.max].every(function (f) {
        return K.linspace(0, cfg.win, 41).every(function (t) {
          var rate = -(linkage(f, t + h / f) - linkage(f, t - h / f)) / (2 * h / f);
          return K.near(solve({ f: f, t: t }).v, rate, 1e-5 * peakAt(f));
        });
      });
    });
    K.check('v = Vmax sin(ωt) with radians inside the sine: 325 V peak at 50 Hz gives 325 × sin(314 × 0.0025) = 325 × sin(0.785 rad) = 230 V at 2.5 ms (45°), 325 V at 5 ms (90°) and 0 V at 10 ms (180°)', function () {
      var w = TAU * 50, v = function (t) { return 325 * Math.sin(w * t); };
      return num(w * 0.0025) === '0.785' && num(v(0.0025)) === '230' && K.near(v(0.005), 325, 1e-9) && K.near(v(0.01), 0, 1e-9) && Math.round(0.0025 * 50 * 360) === 45;
    });
    K.check('The working in degrees (work \'deg\') turns the time into an angle first and agrees with the radians: 100 V peak at 50 Hz gives θ = 2 ÷ 20 × 360° = 36° and 100 × sin 36° = 58.8 V at 2 ms, and 2.5 ÷ 20 × 360° = 45° and 70.7 V at 2.5 ms', function () {
      var a = workLines('deg', 100, 50, 0.002, false), b = workLines('deg', 100, 50, 0.0025, true), r = workLines(true, 100, 50, 0.002, false);
      return a.join('|') === 'θ = t ÷ T × 360°|= 2 ÷ 20 × 360° = 36°|v = 100 × sin 36°|= 58.8 V' &&
        b.join('|') === 'θ = 2.5 ÷ 20 × 360° = 45°|v = 100 × sin 45° = 70.7 V' && r[3] === a[3] && r[2] === '= 100 × sin(0.628 rad)';
    });
    K.check('The triangles read out their rules: cover f in the f T triangle and f = 1 ÷ T; cover T and T = 1 ÷ f; cover f in the ω triangle and f = ω ÷ 2π, so 314 rad/s is 50 Hz', function () {
      var g = K.svg('g'), rule = function (L3, c) { while (g.firstChild) g.removeChild(g.firstChild); drawTriangle(g, L3, c, 0, 0); return g.querySelector('.trule').textContent; };
      return rule(['1', 'f', 'T'], 'f') === 'f = 1 ÷ T' && rule(['1', 'f', 'T'], 'T') === 'T = 1 ÷ f' && rule(['1', 'f', 'T'], '1') === '1 = f × T' &&
        rule(['ω', '2π', 'f'], 'f') === 'f = ω ÷ 2π' && rule(['ω', '2π', 'f'], 'ω') === 'ω = 2π × f' && K.near(solve({ f: 50, t: 0 }).w / TAU, 50, 1e-12);
    });
    K.check('The picture follows the rule: the flux pen rides level with the ringed wire, the band is the coil\'s height across the field, and dragging to a point straight left of the centre (90°) sets a quarter turn', function () {
      var f = cfg.f.value;
      var pens = K.linspace(0, cfg.win, 49).every(function (t) {
        var th = TAU * f * t, a = sideA(th);
        return K.near(CY - FA * Math.cos(th), a[1], 1e-9) && K.near(2 * RC * Math.abs(Math.cos(th)), Math.abs(sideA(th)[1] - sideB(th)[1]), 1e-9);
      });
      return pens && K.near(tFrom(CX - 40, CY, f, 0), 1 / (4 * f), 1e-12) && K.near(tFrom(CX, CY + 40, f, 0.4 / f), 0.5 / f, 1e-12);
    });
  }

  function show(state) {
    state = state || {};
    if (!cF) return;
    if (state.f != null) cF.set(state.f, true);
    var f = cF.get(), t = state.t != null ? +state.t : state.deg != null ? state.deg / (360 * f) : 0;
    t = K.clamp(t, 0, cfg.win);
    cT.set(t, true);
    clk = t; seenT = cT.get(); setT = { snap: seenT, exact: t };
    anim.pause();
    wasAsking = !!(card && card.asking());
    if (state.spin && !wasAsking) anim.play();
    spinLabel(anim.playing());
  }

  return { mount: mount, show: show };
})();
