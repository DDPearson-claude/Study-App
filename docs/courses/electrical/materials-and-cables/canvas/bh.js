/* ===== The B–H loop: Module 8's canvas for lesson i4 (Electrical materials and cables) =====
   Three views:
   'loop'  a B–H graph for a core: H, the field strength from the coil (A/m), along the bottom; B, the flux density
           in the core (T), up the side. A dot marks the core's state now and leaves a trail. Drag the H slider, or
           press "Sweep a cycle" to take H from where it is up to its top, down to its bottom and back up. From an
           unmagnetised core B climbs a curve and levels off (marked "saturation" once reached); bring H back to
           zero and B stays up (marked "remanence" on the B axis); push H the other way and B comes down to zero
           (marked "coercivity" on the H axis). Once a full cycle has closed the loop, its inside is shaded in amber:
           the energy lost as heat each cycle, for each cubic metre of core. Turn back part way and the dot comes
           back on a path inside the loop (never a jump). The Material switch picks soft steel (a narrow loop) or a
           hard magnet material (a far wider loop: its coercivity is far larger). Both loops are sketches with no
           scale on either axis; a real hard magnet's loop is far wider still than drawn.
           With both, the two loops are drawn together, frozen, each shaded: soft solid navy, hard dashed teal.
   'loss'  the soft loop, shaded, its area an example 100 J/m³, beside a core of 0.01 m³ (an example). A dot runs
           round the loop, faster at 60 Hz than at 50 Hz (slowed a hundred times). The rule written under it:
           loss = loop area × volume × frequency. The energy each cycle (1 J, whatever the frequency) and the heat
           (50 W at 50 Hz, 60 W at 60 Hz) are the card's readouts.
   'eddy'  a core cut across, its changing flux running into the page (crosses). Solid, one large eddy-current loop
           circles inside it; split into two or four sheets, insulated from each other by a thin oxide layer, each
           sheet holds its own small loop, drawn weaker. Each loop's arrowheads sit midway between two flux crosses,
           never on one. The readout, "Eddy loss, share of a solid core's", gives the eddy-current loss against the
           solid core: 1 solid, about 1/4 for two sheets (each half as thick), about 1/16 for four (the square of the
           thickness). With silicon, it is labelled silicon steel (2 to 4% silicon: more resistance) and its loops are
           drawn at half the stroke and 55% opacity, visibly fainter, with no number. With triangle 'VIR' (cover 'I'),
           the VIR triangle beside it: I = V ÷ R.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     area   the soft loop's area in J/m³, an example (default 100)
     vol    the core's volume in m³, an example (default 0.01)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'loop' (default) | 'loss' | 'eddy' (above)
     mat        'soft' | 'hard': the material on entering the step (left out: kept; opens on soft)
     start      'zero' (default: an unmagnetised core, the dot at the middle, no trail) |
                'loop' (the loop already closed and shaded, every mark shown, the dot on its way down at H)
     H          where H sits on entering the step, as a share of the sweep from −100 to 100 (default 0)
     sweep      true: the sweep runs as the step opens (a demonstration; on a question it waits for the answer)
     marks      true: saturation, remanence and coercivity marked from the start (default: each as it is reached)
     both       true (loop view): soft and hard loops together, frozen (no dot, no slider)
     f          50 | 60: the loss view's frequency in Hz on entering the step (left out: kept; opens on 50)
     sheets     1 | 2 | 4: the eddy view's sheets on entering the step (left out: kept; opens solid)
     most       1 | 2 | 4 (eddy view): the most sheets this step offers (default 4). The Core switch hides its options
                above it, and the core is never drawn (nor the readout given) with more, so most: 2 offers only Solid
                and Two sheets and keeps four sheets' "about 1/16" out of sight
     silicon    true (eddy view): silicon steel (above)
     triangle   'VIR' (eddy view): the VIR triangle beside the core; cover: the letter he wants ('I': I = V ÷ R)
     controls   what Dan may use: any of 'mat', 'H', 'sweep', 'f', 'sheets'. Defaults by view: loop ['mat', 'H',
                'sweep'], loss ['f'], eddy ['sheets']. One slider at most here.
     readouts   the card's readouts: any of 'Ec' (energy lost each cycle, J), 'P' (hysteresis heat, W), 'eddy'
                (eddy-current loss against the solid core). Defaults by view: loss ['Ec', 'P'], eddy ['eddy'], loop none.
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                loop: 'Br' (the remanence mark's name) | 'Hc' (the coercivity mark's name) | 'sat' (saturation's) |
                  'area' (the shading) | 'which' (with both: the loops' names show as A and B; soft is A)
                loss: 'Ec' | 'P' (the readouts)
                eddy: 'eddy' (the readout)
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  // The loops (a sketch, no scale): B = Bs × tanh((h ± Hc) ÷ a) on the way up and down, h the share of the sweep.
  var MAT = {
    soft: { name: 'soft steel', Hc: 0.08, a: 0.09, Bs: 1 },
    hard: { name: 'hard material', Hc: 0.5, a: 0.15, Bs: 0.85 },
  };
  var XC = 220, HWD = 160, YC = 146, BH = 100;   // the graph: centre, half its width (h = 1), height of B = 1
  var SPEED = 1.25;                             // sweep speed: shares of the sweep each second (a full sweep from zero takes 4 s)

  var cfg, card, svg, cMat, cH, bSweep, cF, cSh, anim;
  var RO = {};
  var last = null;
  var st = null;            // the core's magnetic state: {h, B, mode, hr, br}
  var trail = [], flags = {}, closed = false, plan = [], loopPhase = 0, lastMat = null;

  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }

  // ---- the model ----
  function M(m) { return MAT[m] || MAT.soft; }
  function bUp(m, h) { var q = M(m); return q.Bs * Math.tanh((h - q.Hc) / q.a); }
  function bDn(m, h) { var q = M(m); return q.Bs * Math.tanh((h + q.Hc) / q.a); }
  function bInit(m, h) { var q = M(m); return q.Bs * Math.tanh(h / q.a); }
  // B for h on the state's branch: the major branch, eased so it starts at the last turning point (hr, br), and
  // kept inside the loop (between the two major branches), so a turn part way back never leaves it.
  function bAt(m, s, h) {
    if (s.mode === 'virgin') return bInit(m, h);
    if (s.mode === 'up') return s.hr >= 1 ? bUp(m, h) : Math.min(bDn(m, h), bUp(m, h) + (s.br - bUp(m, s.hr)) * Math.pow((1 - h) / (1 - s.hr), 3));
    return s.hr <= -1 ? bDn(m, h) : Math.max(bUp(m, h), bDn(m, h) + (s.br - bDn(m, s.hr)) * Math.pow((h + 1) / (s.hr + 1), 3));
  }
  // Move the state to h in small steps, turning onto the other branch wherever the direction reverses.
  function moveTo(m, s, h, keep) {
    h = K.clamp(h, -1, 1);
    var n = Math.max(1, Math.ceil(Math.abs(h - s.h) / 0.01));
    for (var i = 1; i <= n; i++) {
      var hn = s.h + (h - s.h) * 1 / (n - i + 1), d = hn - s.h;
      if (Math.abs(d) < 1e-12) continue;
      var dir = d > 0 ? 'up' : 'down';
      if (s.mode === 'virgin') { if (Math.abs(hn) < Math.abs(s.h) - 1e-12) { s.mode = dir; s.hr = s.h; s.br = s.B; } }
      else if (s.mode !== dir) { s.mode = dir; s.hr = s.h; s.br = s.B; }
      s.h = hn; s.B = bAt(m, s, hn);
      if (keep) {
        trail.push([s.h, s.B]);
        if (Math.abs(s.h) >= 0.9) flags.sat = true;
        if (s.mode === 'down' && s.hr >= 0.9 && s.h <= 0) flags.br = true;
        if (s.mode === 'down' && s.hr >= 0.9 && s.B <= 0) flags.hc = true;
        if (s.mode === 'up' && s.hr <= -0.9 && s.h >= 0.98 && flags.hc) closed = true;
      }
    }
    if (trail.length > 3000) trail.splice(0, trail.length - 3000);
    return s;
  }
  function fresh() { return { h: 0, B: 0, mode: 'virgin', hr: 0, br: 0 }; }
  function majorArea(m) {   // the loop's inside, in (share of sweep) × (B) units, by the trapezium rule
    var n = 2000, A = 0;
    for (var i = 0; i < n; i++) { var h0 = -1 + 2 * i / n, h1 = -1 + 2 * (i + 1) / n; A += ((bDn(m, h0) - bUp(m, h0)) + (bDn(m, h1) - bUp(m, h1))) / 2 * (h1 - h0); }
    return A;
  }
  function eddyOf(n) { return 1 / (n * n); }   // each sheet 1/n as thick: loss goes as the thickness squared
  function mostOf(s) { var m = +(s && s.most); return m === 1 || m === 2 ? m : 4; }
  function sheetsOf(p) { return Math.min(+p.sheets || 1, mostOf(S())); }   // never more sheets than the step offers
  function solve(p) {
    var f = +p.f || 50, n = sheetsOf(p);
    return { Ec: cfg.area * cfg.vol, P: cfg.area * cfg.vol * f, eddy: eddyOf(n) };
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'loss' || s.view === 'eddy' ? s.view : 'loop'; }
  function want(s) { var v = viewOf(s); return s.controls || (v === 'loss' ? ['f'] : v === 'eddy' ? ['sheets'] : ['mat', 'H', 'sweep']); }
  function matNow() { return cMat ? cMat.get() : 'soft'; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function X(h) { return XC + h * HWD; }
  function Y(b) { return YC - b * BH; }
  function askTag(g, x, y, w, text, anchor) {
    var x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - 14), width: w, height: 28, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x0 + w / 2), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function loopPath(m) {
    var d = '', n = 120, k;
    for (k = 0; k <= n; k++) { var h = 1 - 2 * k / n; d += (k ? 'L' : 'M') + r1(X(h)) + ' ' + r1(Y(bDn(m, h))); }
    for (k = 1; k <= n; k++) { var h2 = -1 + 2 * k / n; d += 'L' + r1(X(h2)) + ' ' + r1(Y(bUp(m, h2))); }
    return d + 'Z';
  }
  function axes(g, labels) {
    add(g, 'line', { class: 'axis', x1: XC - HWD - 16, y1: YC, x2: XC + HWD + 18, y2: YC });
    add(g, 'path', { class: 'axh', d: 'M' + (XC + HWD + 26) + ' ' + YC + 'l-10 -5v10z' });
    add(g, 'line', { class: 'axis', x1: XC, y1: Y(-1.12), x2: XC, y2: Y(1.12) - 8 });
    add(g, 'path', { class: 'axh', d: 'M' + XC + ' ' + (Y(1.12) - 16) + 'l-5 10h10z' });
    add(labels, 'text', { class: 'ta', x: XC + HWD + 26, y: YC + 26, 'text-anchor': 'end' }, 'H, A/m');
    add(labels, 'text', { class: 'ta', x: XC + 10, y: Y(1.12) - 6 }, 'B, T');
  }
  function arrowLine(g, p, q, cls, hcls, sw, op) {   // op: an opacity for line and head (default solid)
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), h = 9, ux = dx / L, uy = dy / L, bx = q[0] - ux * h, by = q[1] - uy * h;
    var ln = add(g, 'line', { class: cls, x1: r1(p[0]), y1: r1(p[1]), x2: r1(bx), y2: r1(by) });
    if (sw) ln.setAttribute('stroke-width', r1(sw));
    var hd = add(g, 'path', { class: hcls, d: 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(bx - uy * 5) + ' ' + r1(by + ux * 5) + 'L' + r1(bx + uy * 5) + ' ' + r1(by - ux * 5) + 'Z' });
    if (op != null) { ln.setAttribute('stroke-opacity', op); hd.setAttribute('fill-opacity', op); }
  }

  // ---- the rule's triangle (Module 1's drawTriangle; CLAUDE.md: Ohm's law is always the VIR triangle) ----
  function drawTriangle(g, s, cx, ty) {
    var L3 = String(s.triangle).match(/[A-Za-z]/g) || [];
    if (L3.length !== 3) return;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = s.cover && L3.indexOf(s.cover) >= 0 ? s.cover : '';
    var w = 150, h = 130, mid = ty + h * 0.52, bot = ty + h;
    add(g, 'path', { class: 'tri', d: 'M' + cx + ' ' + ty + 'L' + (cx + w / 2) + ' ' + bot + 'L' + (cx - w / 2) + ' ' + bot + 'Z' });
    add(g, 'line', { class: 'tri', x1: r1(cx - w * 0.27), y1: r1(mid), x2: r1(cx + w * 0.27), y2: r1(mid) });
    add(g, 'line', { class: 'tri', x1: cx, y1: r1(mid), x2: cx, y2: bot });
    var spots = {}; spots[top] = [cx, mid - 12]; spots[lf] = [cx - w * 0.2, bot - 16]; spots[rt] = [cx + w * 0.2, bot - 16];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k];
      if (k === cov) add(g, 'rect', { class: 'cover', x: r1(at[0] - 16), y: r1(at[1] - 23), width: 32, height: 30, rx: 6 });
      else add(g, 'text', { class: 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    add(g, 'text', { class: 'ta', x: cx, y: ty - 12, 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: bot + 30, 'text-anchor': 'middle' }, rule);
    if (cov) add(g, 'text', { class: 'tm', x: cx, y: bot + 54, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }

  // A mark's name beside its point (mx, my), at the first candidate offset [dx, dy, anchor] whose box no path point
  // falls in and no taken box overlaps; far from the point, a leader joins them. dot: draw the point as a ring.
  function mark(g, labels, mx, my, text, asked, dot, pts, taken, cands) {
    var w = asked ? 44 : text.length * 9.4 + 4, pick = null;
    for (var i = 0; i < cands.length && !pick; i++) {
      var c = cands[i], x = mx + c[0], y = my + c[1], x0 = c[2] === 'middle' ? x - w / 2 : c[2] === 'start' ? x : x - w, box = [x0 - 3, y - 17, x0 + w + 3, y + 5];
      if (box[0] < 2 || box[2] > 558 || box[1] < 2) continue;
      var hit = pts.some(function (q) { return q[0] >= box[0] && q[0] <= box[2] && q[1] >= box[1] && q[1] <= box[3]; }) ||
        taken.some(function (b) { return b[0] < box[2] && b[2] > box[0] && b[1] < box[3] && b[3] > box[1]; });
      if (!hit) pick = { x: x, y: y, a: c[2], box: box, far: Math.abs(c[0]) > 12 || Math.abs(c[1]) > 26 };
    }
    if (!pick) { var c0 = cands[0]; pick = { x: mx + c0[0], y: my + c0[1], a: c0[2], box: [0, 0, 0, 0], far: false }; }
    taken.push(pick.box);
    if (pick.far) add(g, 'line', { class: 'lead', x1: r1(K.clamp(mx, pick.box[0], pick.box[2])), y1: r1(pick.box[1] > my ? pick.box[1] : pick.box[3]), x2: r1(mx), y2: r1(my) });
    if (dot) add(g, 'circle', { class: 'mk', cx: r1(mx), cy: r1(my), r: 5 });
    if (asked) askTag(labels, pick.a === 'end' ? pick.x : pick.a === 'start' ? pick.x : pick.x, pick.y - 6, 44, '?', pick.a === 'middle' ? null : pick.a);
    else add(labels, 'text', { class: 'tn', x: r1(pick.x), y: r1(pick.y), 'text-anchor': pick.a }, text);
  }

  // ---- 'loop' ----
  function loopView(g, labels, s, ask) {
    axes(g, labels);
    if (s.both) {
      ['hard', 'soft'].forEach(function (m) {
        if (ask !== 'area') add(g, 'path', { class: m === 'soft' ? 'shadeS' : 'shadeH', d: loopPath(m) });
        add(g, 'path', { class: m === 'soft' ? 'loopS' : 'loopH', d: loopPath(m) });
      });
      [['soft', 'loopS', 62, 'A'], ['hard', 'loopH', 92, 'B']].forEach(function (k) {
        add(labels, 'line', { class: k[1], x1: 414, y1: k[2] - 5, x2: 440, y2: k[2] - 5 });
        add(labels, 'text', { class: 't', x: 448, y: k[2] }, ask === 'which' ? 'loop ' + k[3] : MAT[k[0]].name);
      });
      add(labels, 'text', { class: 'tm', x: 414, y: 130 }, 'shaded: heat');
      add(labels, 'text', { class: 'tm', x: 414, y: 152 }, 'each cycle');
      return;
    }
    var m = matNow(), q = M(m), showAll = !!s.marks || closed;
    if (closed && ask !== 'area') add(g, 'path', { class: 'shadeS', d: loopPath(m) });
    if (trail.length > 1) add(g, 'path', { class: 'trail', d: 'M' + trail.map(function (t) { return r1(X(t[0])) + ' ' + r1(Y(t[1])); }).join('L') });
    // The marks, each once reached, each name at the first spot clear of the path (with a leader when it is away).
    var br = bDn(m, 0), pts = trail.map(function (t) { return [X(t[0]), Y(t[1])]; });
    if (closed) for (var k = 0; k <= 160; k++) { var hk = -1 + 2 * k / 160; pts.push([X(hk), Y(bDn(m, hk))]); pts.push([X(hk), Y(bUp(m, hk))]); }
    var taken = [[XC + 4, Y(1.12) - 22, XC + 50, Y(1.12) - 2], [XC + HWD - 40, YC + 10, XC + HWD + 30, YC + 30]];
    var hcX = X(-q.Hc), satX = X(0.62);
    if (showAll || flags.sat) mark(g, labels, satX, Y(q.Bs), 'saturation', ask === 'sat', false, pts, taken,
      [[0, -12, 'middle'], [0, 26, 'middle'], [-40, 26, 'middle']]);
    if (showAll || flags.br) mark(g, labels, XC, Y(br), 'remanence', ask === 'Br', true, pts, taken,
      [[-10, 5, 'end'], [10, 5, 'start'], [-10, -10, 'end'], [10, 22, 'start'], [-30, Y(1.12) - Y(br) - 2, 'end'], [-XC + 6, 5, 'start']]);
    if (showAll || flags.hc) mark(g, labels, hcX, YC, 'coercivity', ask === 'Hc', true, pts, taken,
      [[-6, 22, 'end'], [-6, -10, 'end'], [6, 22, 'start'], [-30, Y(-1.12) - YC + 16, 'middle'], [-hcX + 6, 22, 'start']]);
    add(g, 'circle', { class: 'dot', cx: r1(X(st.h)), cy: r1(Y(st.B)), r: 6.5 });
    add(labels, 'text', { class: 'tb', x: 414, y: 62 }, q.name);
    add(labels, 'text', { class: 'tm', x: 414, y: 84 }, 'a sketch: no scale');
    if (closed && ask !== 'area') { add(labels, 'text', { class: 'tm', x: 414, y: 116 }, 'shaded: heat'); add(labels, 'text', { class: 'tm', x: 414, y: 138 }, 'each cycle'); }
  }

  // ---- 'loss' ----
  function lossView(g, labels, s, ask) {
    axes(g, labels);
    add(g, 'path', { class: 'shadeS', d: loopPath('soft') });
    add(g, 'path', { class: 'loopS', d: loopPath('soft') });
    // A dot going round the loop: down the upper branch, up the lower.
    var u = loopPhase - Math.floor(loopPhase), h = u < 0.5 ? 1 - 4 * u : -1 + 4 * (u - 0.5), b = u < 0.5 ? bDn('soft', h) : bUp('soft', h);
    add(g, 'circle', { class: 'dot', cx: r1(X(h)), cy: r1(Y(b)), r: 6 });
    add(g, 'line', { class: 'lead', x1: r1(X(0.02)), y1: Y(-0.35), x2: 296, y2: Y(-0.55) });
    add(labels, 'text', { class: 't', x: 300, y: r1(Y(-0.55) + 5) }, 'area ' + num(cfg.area) + ' J/m³');
    add(labels, 'text', { class: 'tm', x: 300, y: r1(Y(-0.55) + 27) }, 'an example');
    // The core, a block of steel.
    var cx = 470, cy = 92;
    add(g, 'path', { class: 'block', d: 'M' + (cx - 40) + ' ' + (cy - 20) + 'l20 -16h60l-20 16z' });
    add(g, 'path', { class: 'blockS', d: 'M' + (cx + 20) + ' ' + (cy - 20) + 'l20 -16v50l-20 16z' });
    add(g, 'rect', { class: 'blockF', x: cx - 40, y: cy - 20, width: 60, height: 50 });
    add(labels, 'text', { class: 't', x: cx - 10, y: cy + 54, 'text-anchor': 'middle' }, 'core ' + num(cfg.vol) + ' m³');
    add(labels, 'text', { class: 'tm', x: cx - 10, y: cy + 76, 'text-anchor': 'middle' }, 'an example');
    add(labels, 'text', { class: 'trule', x: 16, y: 284 }, 'loss = loop area × volume × frequency');
  }

  // ---- 'eddy' ----
  function eddyView(g, labels, s, p, ask) {
    var n = sheetsOf(p), x0 = 30, x1 = s.triangle ? 270 : 300, y0 = 44, y1 = 224, gap = 4, hh = (y1 - y0 - gap * (n - 1)) / n;
    var sil = !!s.silicon;
    for (var i = 0; i < n; i++) {
      var ya = y0 + i * (hh + gap);
      add(g, 'rect', { class: 'steel', x: x0, y: r1(ya), width: x1 - x0, height: r1(hh) });
      // The changing flux, into the page: crosses on a grid.
      var rows = Math.max(1, Math.floor((hh - 16) / 30)), cols = Math.floor((x1 - x0 - 44) / 30) + 1, cx0 = (x0 + x1) / 2 - (cols - 1) * 15;
      for (var ci = 0; ci < cols; ci++) for (var ri = 0; ri < rows; ri++) {
        var cx = cx0 + ci * 30, cy = ya + hh / 2 + (ri - (rows - 1) / 2) * 30;
        add(g, 'path', { class: 'flux', d: 'M' + r1(cx - 4) + ' ' + r1(cy - 4) + 'l8 8m0 -8l-8 8' });
      }
      // Its eddy-current loop, weaker in a thinner sheet (and fainter still in silicon steel: half the stroke, 55% opacity).
      var ins = Math.min(12, hh * 0.22), lx0 = x0 + ins, lx1 = x1 - ins, ly0 = ya + ins, ly1 = ya + hh - ins, sw = (1 + 3 / n) * (sil ? 0.5 : 1), op = sil ? 0.55 : null;
      var lp = add(g, 'rect', { class: 'eddyl', x: r1(lx0), y: r1(ly0), width: r1(lx1 - lx0), height: r1(Math.max(ly1 - ly0, 2)), rx: r1(Math.min(14, (ly1 - ly0) / 2)), 'stroke-width': r1(sw) });
      if (op != null) lp.setAttribute('stroke-opacity', op);
      var ymid = (ly0 + ly1) / 2;
      // The top and bottom arrowheads sit midway between two columns of crosses (nearest the middle), never on a cross.
      var kx = cols > 1 ? K.clamp(Math.round(((lx0 + lx1) / 2 - cx0 - 15) / 30), 0, cols - 2) : 0, xm = cols > 1 ? cx0 + 15 + 30 * kx : (lx0 + lx1) / 2;
      arrowLine(g, [xm - 6.5, ly0], [xm + 6.5, ly0], 'eddyl', 'eddyh', sw, op);
      arrowLine(g, [xm + 6.5, ly1], [xm - 6.5, ly1], 'eddyl', 'eddyh', sw, op);
      if (hh > 60) { arrowLine(g, [lx1, ymid - 1], [lx1, ymid + 12], 'eddyl', 'eddyh', sw, op); arrowLine(g, [lx0, ymid + 1], [lx0, ymid - 12], 'eddyl', 'eddyh', sw, op); }   // clockwise: right side down, left side up
    }
    add(labels, 'text', { class: 'tb', x: x0, y: 24 }, (sil ? 'silicon steel' : 'steel') + (n === 1 ? ', solid' : ', ' + n + ' sheets'));
    add(labels, 'text', { class: 'tm', x: x0, y: y1 + 24 }, '× changing flux into the page');
    add(labels, 'text', { class: 'ta', x: x0, y: y1 + 46 }, 'loops: eddy currents');
    if (n > 1) {
      var gy = y0 + hh + gap / 2;
      add(g, 'line', { class: 'lead', x1: x1 - 30, y1: r1(gy), x2: x1 + 20, y2: r1(gy - 20) });
      add(labels, 'text', { class: 't', x: x1 + 24, y: r1(gy - 22) }, 'oxide layer');
    }
    if (sil && !s.triangle) add(labels, 'text', { class: 'tm', x: x1 + 24, y: 200 }, '2 to 4% silicon:');
    if (sil && !s.triangle) add(labels, 'text', { class: 'tm', x: x1 + 24, y: 222 }, 'more resistance');
    if (s.triangle) drawTriangle(labels, s, 432, 64);
  }

  function draw() {
    if (!svg || !last) return;
    var s = S(), p = last.p, ask = askOf(), view = viewOf(s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {}), labels = add(svg, 'g', {});
    var H;
    if (view === 'loop') { loopView(g, labels, s, ask); H = 266; }
    else if (view === 'loss') { lossView(g, labels, s, ask); H = 296; }
    else { eddyView(g, labels, s, p, ask); H = 280; }
    svg.setAttribute('viewBox', '0 0 560 ' + H);
    var words;
    if (view === 'loop') words = s.both ? 'Two B–H loops drawn together: soft steel, narrow, and a hard material, far wider' + (ask === 'which' ? ', named A and B; which is which is the question.' : '.')
      : 'A B–H graph for ' + M(matNow()).name + ': flux density B up the side, field strength H along the bottom. A dot marks the core\'s state and leaves a trail' + (closed && ask !== 'area' ? '; the closed loop is shaded, the heat lost each cycle.' : '.');
    else if (view === 'loss') words = 'The soft steel loop, shaded, its area an example 100 J/m³, beside a core of 0.01 m³. A dot runs round the loop at ' + num(p.f) + ' Hz, slowed down. Loss = loop area × volume × frequency.';
    else words = 'A core cut across, ' + (sheetsOf(p) === 1 ? 'solid, with one large eddy-current loop inside it' : 'split into ' + sheetsOf(p) + ' insulated sheets, each with its own smaller, weaker eddy-current loop') + ', the changing flux running into the page.';
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), view = viewOf(s), w = want(s), loop = view === 'loop' && !s.both;
    vis(cMat, loop && w.indexOf('mat') >= 0);
    vis(cH, loop && w.indexOf('H') >= 0);
    vis(bSweep, loop && w.indexOf('sweep') >= 0);
    vis(cF, view === 'loss' && w.indexOf('f') >= 0);
    vis(cSh, view === 'eddy' && w.indexOf('sheets') >= 0);
    var most = mostOf(s);   // the Core switch offers only Solid up to the step's most
    Array.prototype.forEach.call(cSh.el.querySelectorAll('button'), function (b, i) { b.style.display = [1, 2, 4][i] > most ? 'none' : ''; });
    card.controls.style.display = [cMat, cH, bSweep, cF, cSh].some(function (c) { return c.el.style.display !== 'none'; }) ? '' : 'none';
    var asked = s.readouts || (view === 'loss' ? ['Ec', 'P'] : view === 'eddy' ? ['eddy'] : []), any = false, home = { loss: ['Ec', 'P'], eddy: ['eddy'] }[view] || [];
    ['Ec', 'P', 'eddy'].forEach(function (id) { var on = asked.indexOf(id) >= 0 && home.indexOf(id) >= 0; RO[id].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  // Set the state as a step (or a material switch) starts it: from zero, or with the loop already closed.
  function begin(s, h) {
    var m = matNow();
    trail = []; flags = {}; closed = false; plan = [];
    st = fresh();
    if (s.start === 'loop') {
      st = { h: 1, B: bDn(m, 1), mode: 'down', hr: 1, br: bDn(m, 1) };
      for (var k = 0; k <= 200; k++) { var hh = 1 - 2 * k / 200; trail.push([hh, bDn(m, hh)]); }
      for (k = 1; k <= 200; k++) { var h2 = -1 + 2 * k / 200; trail.push([h2, bUp(m, h2)]); }
      st = { h: 1, B: bUp(m, 1), mode: 'up', hr: -1, br: bUp(m, -1) };
      flags = { sat: true, br: true, hc: true }; closed = true;
      moveTo(m, st, h, true);
    } else if (Math.abs(h) > 1e-9) moveTo(m, st, h, true);
    else trail.push([0, 0]);
  }
  function startSweep() {
    if (!st) return;
    plan = [1, -1, 1];
    if (Math.abs(st.h - 1) < 1e-9) plan = [-1, 1];
    anim.play();
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { area: lesson.area || 100, vol: lesson.vol || 0.01 };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 266', width: '100%', role: 'img', 'aria-label': 'A B–H loop' });
    card.fig.appendChild(svg);
    cMat = K.choice({ id: 'mat', label: 'Material', options: [{ value: 'soft', label: 'Soft steel' }, { value: 'hard', label: 'Hard magnet material' }], value: 'soft', into: card.controls });
    cH = K.control({ id: 'H', label: 'Field strength H', min: -100, max: 100, step: 1, value: 0, snap: [0],
      fmt: function (v) { return v > 0 ? v + '% forward' : v < 0 ? -v + '% reverse' : 'zero'; }, into: card.controls });
    bSweep = K.button({ label: 'Sweep a cycle', secondary: true, into: card.controls, press: function () { if (!card.asking()) startSweep(); } });
    cF = K.choice({ id: 'f', label: 'Frequency', options: [{ value: '50', label: '50 Hz' }, { value: '60', label: '60 Hz' }], value: '50', into: card.controls });
    cSh = K.choice({ id: 'sheets', label: 'Core', options: [{ value: '1', label: 'Solid' }, { value: '2', label: 'Two sheets' }, { value: '4', label: 'Four sheets' }], value: '1', into: card.controls });
    RO.Ec = K.readout({ id: 'Ec', label: 'Energy lost each cycle', fmt: function (v) { return num(v) + ' J'; }, into: card.readouts });
    RO.P = K.readout({ id: 'P', label: 'Hysteresis heat', fmt: function (v) { return num(v) + ' W'; }, into: card.readouts });
    RO.eddy = K.readout({ id: 'eddy', label: 'Eddy loss, share of a solid core\'s', fmt: function (v) { return v === 1 ? '1' : 'about 1/' + Math.round(1 / v); }, into: card.readouts });
    K.model(solve);
    K.update(function (p, o) {
      last = { p: p, o: o };
      var s = S();
      if (!st) begin(s, (s.H || 0) / 100);
      if (lastMat !== null && p.mat !== lastMat) { var was = closed; begin({ start: was ? 'loop' : 'zero' }, was ? st.h : 0); if (!was) cH.set(0, true); }
      lastMat = p.mat;
      if (!plan.length && Math.abs(+p.H / 100 - st.h) > 0.005) moveTo(matNow(), st, +p.H / 100, true);   // Dan's slider
      if (card.asking()) { plan = []; }
      arrange();
      draw();
    });
    anim = K.anim({ button: false, step: function (dt) {
      if (!last) return false;
      var view = viewOf(S());
      if (view === 'loss') { loopPhase += dt * (+last.p.f || 50) / 100; draw(); return; }
      if (!plan.length || card.asking()) { plan = []; return false; }
      var target = plan[0], d = target - st.h, stepH = SPEED * dt;
      if (Math.abs(d) <= stepH) { moveTo(matNow(), st, target, true); plan.shift(); }
      else moveTo(matNow(), st, st.h + Math.sign(d) * stepH, true);
      cH.set(Math.round(st.h * 100), true);
      draw();
      if (!plan.length) return false;
    } });

    // Known answers, worked by hand.
    K.check('Remanence is where the loop crosses the B axis, coercivity where it crosses the H axis: coming down from saturation, B is still up at H = 0 and falls to zero at H = −Hc, for both materials', function () {
      return ['soft', 'hard'].every(function (m) {
        var s = moveTo(m, fresh(), 1), atZero, atHc;
        moveTo(m, s, 0); atZero = s.B; moveTo(m, s, -M(m).Hc); atHc = s.B;
        return atZero > 0.5 * M(m).Bs && K.near(atZero, bDn(m, 0), 1e-3) && Math.abs(atHc) < 0.01;
      });
    });
    K.check('The path never jumps and never leaves the loop: B moves less than 0.15 for each 1% of the sweep, through a full cycle and turns back part way (soft and hard); a full cycle ends back at saturation', function () {
      var inside = ['soft', 'hard'].every(function (mm) {
        var t2 = moveTo(mm, fresh(), 1); moveTo(mm, t2, 0.4); var good = true;
        [1, -0.3, 0.5, -1, 0.2, 1].forEach(function (to) { var n = 120; for (var j = 1; j <= n; j++) { moveTo(mm, t2, t2.h + (to - t2.h) / (n - j + 1)); if (t2.B > bDn(mm, t2.h) + 1e-9 || t2.B < bUp(mm, t2.h) - 1e-9) good = false; } });
        return good;
      });
      var m = 'soft', s = fresh(), prev = 0, ok = inside, path = [];
      for (var k = 0; k <= 100; k++) path.push(k / 100);
      for (k = 1; k <= 200; k++) path.push(1 - k / 100);
      for (k = 1; k <= 120; k++) path.push(-1 + k / 100);
      for (k = 1; k <= 60; k++) path.push(0.2 - k / 100);
      path.forEach(function (h) { moveTo(m, s, h); if (Math.abs(s.B - prev) > 0.15) ok = false; prev = s.B; });
      var t = moveTo(m, fresh(), 1); moveTo(m, t, -1); moveTo(m, t, 1);
      return ok && K.near(t.B, bUp(m, 1), 1e-9) && t.B > 0.99 * M(m).Bs;
    });
    K.check('The hard loop is far wider than the soft one: its coercivity over five times as large, its area (the energy lost each cycle) several times larger', function () {
      return MAT.hard.Hc > 5 * MAT.soft.Hc && majorArea('hard') > 3 * majorArea('soft') && majorArea('soft') > 0;
    });
    K.check('Loss = loop area × volume × frequency: 100 J/m³ × 0.01 m³ = 1 J each cycle, so 50 W at 50 Hz and 60 W at 60 Hz', function () {
      var a = solve({ f: '50', sheets: '1' }), b = solve({ f: '60', sheets: '1' });
      return cfg.area !== 100 || cfg.vol !== 0.01 || (K.near(a.Ec, 1, 1e-12) && K.near(a.P, 50, 1e-9) && K.near(b.P, 60, 1e-9) && b.Ec === a.Ec);
    });
    K.check('Laminating the core into thin sheets, insulated from each other, reduces the eddy-current loss approximately as the square of the lamination thickness', function () {
      return K.near(eddyOf(2), 0.25, 1e-12) && K.near(eddyOf(4), 1 / 16, 1e-12) && eddyOf(1) === 1;
    }, { source: 'https://technav.ieee.org/topic/core-loss/' });
    K.check('A step with most: 2 offers only Solid and Two sheets, so four sheets (about 1/16) is never drawn there; the default offers all three', function () {
      return mostOf({ most: 2 }) === 2 && mostOf({}) === 4 && Math.min(4, mostOf({ most: 2 })) === 2 && K.near(eddyOf(Math.min(4, mostOf({ most: 2 }))), 0.25, 1e-12);
    });
    K.check('The VIR triangle reads out I = V ÷ R with I covered', function () {
      var g = K.svg('g'); drawTriangle(g, { triangle: 'VIR', cover: 'I' }, 0, 0); return g.querySelector('.trule').textContent === 'I = V ÷ R';
    });
  }

  function show(state) {
    state = state || {};
    if (!cMat) return;
    if (state.mat) cMat.set(state.mat, true);
    if (state.f != null) cF.set(String(state.f), true);
    if (state.sheets != null) cSh.set(String(state.sheets), true);
    var h = (state.H || 0) / 100;
    cH.set(Math.round(h * 100), true);
    if (anim) anim.pause();
    begin(state, h);
    lastMat = cMat.get();
    if (viewOf(state) === 'loss' && anim) anim.play();
    else if (state.sweep && !(card && card.asking()) && anim) startSweep();
  }

  return { mount: mount, show: show };
})();
