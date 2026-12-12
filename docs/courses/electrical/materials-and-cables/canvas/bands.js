/* ===== The bands: Module 8's canvas for lesson i1 (Electrical materials and cables) =====
   Up to three materials side by side (default copper, silicon and diamond). Each column has its energy bands on
   top and a strip of the material itself below. Energy rises up the page: the lower box is the valence band,
   full of electrons (dots); the upper box is the conduction band, where an electron is free to roam. The gap
   between them is drawn to one scale for every column, 12 units per eV, so diamond's 6 eV gap stands five times
   as tall as silicon's 1.2 eV (its size at 0 K). Copper's two boxes overlap, so it has no gap, and its dots fill
   the joined box part way. The strip is a row of atoms (circles) with its free electrons among them: copper's
   holds one free electron per atom; silicon's a few, more as it warms, each one an electron that has jumped the
   gap (a new one rises from the valence box into the conduction box as it appears); diamond's electrons stay
   held beside their atoms. The Push switch puts a voltage across every strip (a − plate at the left end, a +
   plate at the right): free electrons drift slowly towards the + end; held ones only lean. As the temperature
   rises every strip's atoms shake harder: copper's electrons are knocked off course more often (their zigzag
   grows) and drift slower; silicon gains free electrons, and each one joins the drift. Under copper and under
   silicon an arrow can show which way its resistance moves as it warms (copper's up, silicon's down).
   The dots are a sketch: how many jump shows the direction only, never a real count. No holes are drawn.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a kit slider's range is fixed when made):
     temp: {min, max, step, value}   the temperature slider in °C (default 0 to 150 in 5 °C steps, opening on 20)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     temp       the temperature in °C on entering the step (left out: kept as it was)
     push       true: the Push switch is on as the step opens (default false: off)
     cols       the columns, left to right: up to three of 'copper', 'silicon', 'germanium', 'diamond'
                (default ['copper', 'silicon', 'diamond']). Germanium's gap is 0.78 eV at 0 K, drawn to the same
                scale, and it gains free electrons a little faster than silicon as it warms.
     kinds      false: no kind under each name (default true: "conductor", "semiconductor", "insulator")
     trend      true: under each column but diamond, an arrow and "resistance rises" (copper) or "resistance
                falls" (silicon, germanium): which way its resistance moves as it warms
     controls   what Dan may use: any of 'temp', 'push' (default ['temp', 'push'])
     ask        what the open question asks, shown as "?" until it is answered:
                'kind'  (the kind under the name of `col`) |
                'gap'   (the gap label of `col`) |
                'trend' (the arrow of `col`; the temperature slider hides too, since moving it would show it)
     col        the column the question is about, e.g. 'germanium' (default: every column it applies to)
   There are no readouts: the temperature lives on its slider (written top right when the slider is out of view),
   and nothing on the canvas is a measured count.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control or one of these ----
  var GAP = { copper: 0, silicon: 1.2, germanium: 0.78, diamond: 6 };   // eV at 0 K (Wiley sample chapter); copper's bands overlap
  var KIND = { copper: 'conductor', silicon: 'semiconductor', germanium: 'semiconductor', diamond: 'insulator' };
  var EV = 12;                    // drawing units per eV, one scale for every column
  var BW = 112, CH = 34, VH = 48; // a band box's width; the conduction box's and the valence box's heights
  var CT = 78;                    // the top of the tallest column's conduction box (diamond's)
  var VT = CT + CH + GAP.diamond * EV;   // the top of every valence box (176)
  var OV = 14;                    // copper: how far its conduction box reaches down into its valence box
  var SY = 292, SW = 70;          // the strips' centre line, and half a strip's width
  var ATOMS = 6, AS = 22;         // atoms in each strip, and the space between them
  var V0 = 14;                    // drawing units a second a free electron drifts with the push on (drawing pace only)

  var cfg, card, svg, cT, cPush, anim;
  var last = null, clock = 0, seen = {}, fresh = true;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }

  // ---- the model: how many free electrons each strip holds, and how fast they drift ----
  function heat(T) { return K.clamp((+T - cfg.temp.min) / (cfg.temp.max - cfg.temp.min), 0, 1); }
  function freeOf(m, T) {
    if (m === 'copper') return ATOMS;     // about one free electron per atom, warm or cold
    if (m === 'diamond') return 0;        // its electrons stay held: 6 eV is far too wide for heat to cross
    var u = Math.max(+T, 0) / 150;        // a sketch: more jump the warmer it gets (the count is not to scale)
    return m === 'germanium' ? Math.round(3 + 7 * u * u) : Math.round(2 + 6 * u * u);
  }
  // The drift speed with the push on. Copper's falls as it warms (more bumps, so more resistance); a
  // semiconductor's free electrons keep about the same pace, and there are more of them.
  function speedOf(m, T) { return m === 'copper' ? V0 / (1 + 0.0039 * (+T - 20)) : m === 'diamond' ? 0 : V0 * 0.85; }
  function solve(p) {
    var T = +p.temp;
    return { cu: freeOf('copper', T), si: freeOf('silicon', T), ge: freeOf('germanium', T), di: freeOf('diamond', T),
      vcu: speedOf('copper', T), vsi: speedOf('silicon', T) };
  }
  function gapH(m) { return GAP[m] * EV; }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function colsOf(s) {
    var c = Array.isArray(s.cols) ? s.cols.filter(function (m) { return GAP[m] != null; }).slice(0, 3) : [];
    return c.length ? c : ['copper', 'silicon', 'diamond'];
  }
  function xsOf(n) { return n === 1 ? [260] : n === 2 ? [150, 380] : [76, 252, 440]; }
  function asks(s, ask, what, m) { return ask === what && (!s.col || s.col === m); }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {   // a "?" on an amber tag, centred on (x, y), h tall (default 28): what the open question asks
    h = h || 28;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 7 });
    add(g, 'text', { class: 'qs', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function dot(g, x, y, r) { add(g, 'circle', { class: 'el', cx: r1(x), cy: r1(y), r: r || 4.2 }); }
  function tri(u) { return 4 * Math.abs(u - Math.floor(u + 0.5)) - 1; }   // a zigzag between −1 and 1
  function ease(t) { return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); }

  // ---- one column: the bands, the strip, the trend ----
  function column(G, s, ask, m, cx, labelHere, T, push, playing) {
    var x0 = cx - BW / 2, x1 = cx + BW / 2, h = heat(T);
    add(G.labels, 'text', { class: 'tb', x: cx, y: 20, 'text-anchor': 'middle' }, m);
    if (s.kinds !== false) {
      if (asks(s, ask, 'kind', m)) askTag(G.labels, cx, 39, 64, '?', 24);   // 24 tall, so it clears the "conduction band" label below it
      else add(G.labels, 'text', { class: 'tk', x: cx, y: 40, 'text-anchor': 'middle' }, KIND[m]);
    }
    // The bands.
    if (m === 'copper') {
      var ct = VT + OV - 50;   // its conduction box, 50 tall, reaching 14 down into the valence box
      add(G.back, 'rect', { class: 'vband', x: x0, y: VT, width: BW, height: VH });
      add(G.back, 'rect', { class: 'cband', x: x0, y: ct, width: BW, height: 50 });
      add(G.back, 'rect', { class: 'overlap', x: x0, y: VT, width: BW, height: OV });
      add(G.mid, 'rect', { class: 'bedge', x: x0, y: VT, width: BW, height: VH });
      add(G.mid, 'rect', { class: 'bedge', x: x0, y: ct, width: BW, height: 50 });
      for (var row = 0; row < 6; row++) for (var k = 0; k < 9; k++) dot(G.mid, x0 + 10 + k * 11.5, VT + VH - 7 - row * 10, 3.6);
      if (asks(s, ask, 'gap', m)) askTag(G.labels, x1 + 30, VT + 6, 44, '?');
      else add(G.labels, 'text', { class: 'tg', x: x1 + 7, y: VT + 11 }, 'no gap');
    } else {
      var g = gapH(m), ctop = VT - g - CH, cyc = ctop + CH / 2, n = freeOf(m, T);
      add(G.back, 'rect', { class: 'vband', x: x0, y: VT, width: BW, height: VH });
      add(G.back, 'rect', { class: 'cband', x: x0, y: ctop, width: BW, height: CH });
      add(G.mid, 'rect', { class: 'bedge', x: x0, y: VT, width: BW, height: VH });
      add(G.mid, 'rect', { class: 'bedge', x: x0, y: ctop, width: BW, height: CH });
      for (var r2 = 0; r2 < 3; r2++) for (var k2 = 0; k2 < 9; k2++) dot(G.mid, x0 + 10 + k2 * 11.5, VT + 10 + r2 * 14, 3.6);
      // Electrons that have jumped the gap: a new one rises from the valence box as it appears.
      var sn = seen[m] || (seen[m] = { n: 0, born: [] });
      if (fresh) { sn.n = n; sn.born = []; for (var b = 0; b < n; b++) sn.born.push(-9); }
      if (n > sn.n) for (var nb = sn.n; nb < n; nb++) sn.born[nb] = clock;
      sn.born.length = n; sn.n = n;
      var span = Math.min(BW - 20, Math.max(n - 1, 1) * 11.5);
      for (var j = 0; j < n; j++) {
        var xj = n === 1 ? cx : cx - span / 2 + span * j / (n - 1);
        var f = playing ? ease((clock - sn.born[j]) / 0.7) : 1;
        dot(G.front, xj, K.lerp(VT + 10, cyc, f), 3.6);
      }
      // The gap's label: inside the gap when it has room, else beside it with a bracket.
      var gm = VT - g / 2;
      if (asks(s, ask, 'gap', m)) askTag(G.labels, g >= 30 ? cx : x1 + 30, gm, 44, '?');
      else if (g >= 30) {
        add(G.labels, 'path', { class: 'brk', d: 'M' + (x0 + 20) + ' ' + r1(VT - g + 3) + 'H' + (x0 + 14) + 'V' + (VT - 3) + 'H' + (x0 + 20) });
        add(G.labels, 'text', { class: 'tg', x: cx + 6, y: r1(gm + 5), 'text-anchor': 'middle' }, 'gap ' + num(GAP[m]) + ' eV');
      } else {
        add(G.labels, 'path', { class: 'brk', d: 'M' + (x1 + 2) + ' ' + r1(VT - g) + 'H' + (x1 + 6) + 'V' + VT + 'H' + (x1 + 2) });
        add(G.labels, 'text', { class: 'tg', x: x1 + 10, y: r1(gm + 5) }, num(GAP[m]) + ' eV');
      }
      if (labelHere) {
        add(G.labels, 'text', { class: 'tm', x: cx, y: ctop - 8, 'text-anchor': 'middle' }, 'conduction band');
        add(G.labels, 'text', { class: 'tm', x: cx, y: VT + VH + 18, 'text-anchor': 'middle' }, 'valence band');
      }
    }

    // The strip: a row of atoms, the free electrons among them.
    var sx0 = cx - SW, sx1 = cx + SW, jig = 0.7 + 2.3 * h;   // the atoms shake harder as it warms
    add(G.back, 'rect', { class: 'strip', x: sx0, y: SY - 22, width: 2 * SW, height: 44, rx: 6 });
    if (push) {
      add(G.mid, 'line', { class: 'plate', x1: sx0, y1: SY - 24, x2: sx0, y2: SY + 24 });
      add(G.mid, 'line', { class: 'plate', x1: sx1, y1: SY - 24, x2: sx1, y2: SY + 24 });
      add(G.labels, 'text', { class: 'tb', x: sx0, y: SY - 30, 'text-anchor': 'middle' }, '−');
      add(G.labels, 'text', { class: 'tb', x: sx1, y: SY - 30, 'text-anchor': 'middle' }, '+');
    }
    var atoms = [];
    for (var a = 0; a < ATOMS; a++) {
      var ax = cx - AS * (ATOMS - 1) / 2 + AS * a + jig * Math.sin(clock * 13 + a * 2.1 + cx), ay = SY + jig * Math.cos(clock * 11 + a * 1.3 + cx);
      atoms.push([ax, ay]);
      add(G.mid, 'circle', { class: 'atom', cx: r1(ax), cy: r1(ay), r: 8 });
    }
    if (m === 'diamond') {   // held: each electron beside its atom; the push only makes it lean
      atoms.forEach(function (q) { dot(G.front, q[0] + 4 + (push ? 3 : 0), q[1] - 12); });
    } else {
      var nf = freeOf(m, T), W = 2 * SW - 12, drift = push ? speedOf(m, T) * clock : 0;
      var zig = m === 'copper' ? 2 + 7 * h : 2 + 3 * h, rate = m === 'copper' ? 0.5 + 1.8 * h : 0.6;
      for (var e = 0; e < nf; e++) {
        var u = ((e + 0.5) / nf * W + drift + 6 * Math.sin(clock * 0.9 + e * 1.7)) % W;
        if (u < 0) u += W;
        var ex = sx0 + 6 + u, ey = SY + (e % 2 ? 9 : -9) + zig * tri(clock * rate + e * 0.37);
        dot(G.front, ex, ey);
      }
    }

    // Which way its resistance moves as it warms.
    if (s.trend && m !== 'diamond') {
      var up = m === 'copper', ay2 = 346;
      if (asks(s, ask, 'trend', m)) askTag(G.labels, cx, ay2 - 4, 64, '?');
      else {
        var tx = cx - 56;
        add(G.labels, 'line', { class: 'tarr', x1: tx, y1: up ? ay2 + 12 : ay2 - 14, x2: tx, y2: up ? ay2 - 6 : ay2 + 4 });
        add(G.labels, 'path', { class: 'tarrh', d: up ? 'M' + (tx - 7) + ' ' + (ay2 - 4) + 'L' + tx + ' ' + (ay2 - 16) + 'L' + (tx + 7) + ' ' + (ay2 - 4) + 'Z'
          : 'M' + (tx - 7) + ' ' + (ay2 + 2) + 'L' + tx + ' ' + (ay2 + 14) + 'L' + (tx + 7) + ' ' + (ay2 + 2) + 'Z' });
        add(G.labels, 'text', { class: 'tn', x: tx + 14, y: ay2 + 4 }, up ? 'resistance rises' : 'resistance falls');
      }
    }
  }

  function draw() {
    if (!svg || !last) return;
    var s = S(), p = last.p, ask = askOf(), cols = colsOf(s), xs = xsOf(cols.length), T = +p.temp, push = !!p.push;
    var playing = !!(anim && anim.playing());
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var G = { back: add(svg, 'g', {}), mid: add(svg, 'g', {}), front: add(svg, 'g', {}), labels: add(svg, 'g', {}) };
    // Energy rises up the page.
    add(G.labels, 'line', { class: 'eaxis', x1: 8, y1: VT + VH, x2: 8, y2: CT + 4 });
    add(G.labels, 'path', { class: 'eaxish', d: 'M2 ' + (CT + 8) + 'L8 ' + (CT - 4) + 'L14 ' + (CT + 8) + 'Z' });
    add(G.labels, 'text', { class: 'ta', x: 2, y: CT - 12 }, 'energy');
    // The band names go on the column with the widest gap.
    var widest = cols.reduce(function (b, m) { return GAP[m] > GAP[b] ? m : b; }, cols[0]);
    cols.forEach(function (m, i) { column(G, s, ask, m, xs[i], m === widest && GAP[m] > 0, T, push, playing); });
    if (!(cT && cT.el.style.display !== 'none')) add(G.labels, 'text', { class: 'tb', x: 556, y: 20, 'text-anchor': 'end' }, num(T) + ' °C');   // the temperature, when its slider is out of view
    fresh = false;
    svg.setAttribute('viewBox', '0 0 560 ' + (s.trend ? 364 : 324));

    // What it says to a screen reader.
    var words = cols.map(function (m) {
      var w = m + ', ' + (s.kinds === false || asks(s, ask, 'kind', m) ? '' : 'a ' + KIND[m] + ', ');
      if (m === 'copper') w += 'its bands overlapping with no gap, and one free electron per atom in its strip';
      else if (m === 'diamond') w += 'a gap of ' + (asks(s, ask, 'gap', m) ? 'a size that is the question' : num(GAP[m]) + ' eV') + ', its electrons held beside their atoms';
      else w += 'a gap of ' + (asks(s, ask, 'gap', m) ? 'a size that is the question' : num(GAP[m]) + ' eV') + ', with ' + freeOf(m, T) + ' electrons that have jumped it free in its strip';
      if (s.trend && m !== 'diamond') w += asks(s, ask, 'trend', m) ? ', which way its resistance goes is the question' : ', its resistance ' + (m === 'copper' ? 'rising' : 'falling') + ' as it warms';
      return w;
    }).join('; ');
    svg.setAttribute('aria-label', 'Energy bands at ' + num(T) + ' °C, energy rising up the page: ' + words + '.' + (push ? ' A push across each strip: free electrons drift towards the + end.' : ''));
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = s.controls || ['temp', 'push'];
    vis(cT, want.indexOf('temp') >= 0 && ask !== 'trend');
    vis(cPush, want.indexOf('push') >= 0);
    card.controls.style.display = [cT, cPush].some(function (c) { return c.el.style.display !== 'none'; }) ? '' : 'none';
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { temp: deep({ min: 0, max: 150, step: 5, value: 20 }, lesson.temp) };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 324', width: '100%', role: 'img', 'aria-label': 'Energy bands for copper, silicon and diamond' });
    card.fig.appendChild(svg);
    cT = K.control({ id: 'temp', label: 'Temperature', min: cfg.temp.min, max: cfg.temp.max, step: cfg.temp.step, value: cfg.temp.value, unit: '°C', snap: [20], into: card.controls });
    cPush = K.toggle({ id: 'push', label: 'Push a voltage across each strip', value: false, into: card.controls });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });
    anim = K.anim({ button: false, autoplay: true, step: function (dt) { clock += dt; draw(); } });

    // Known answers, worked by hand.
    K.check('Silicon\'s gap is 1.2 eV and germanium\'s 0.78 eV at 0 K, so both are semiconductors', function () {
      return GAP.silicon === 1.2 && GAP.germanium === 0.78 && KIND.silicon === 'semiconductor' && KIND.germanium === 'semiconductor';
    }, { source: 'https://application.wiley-vch.de/books/sample/3527342141_c01.pdf' });
    K.check('Drawn to one scale: diamond\'s 6 eV gap stands 6 ÷ 1.2 = 5 times as tall as silicon\'s; germanium\'s is shorter than silicon\'s; copper\'s bands overlap, with no gap', function () {
      return K.near(gapH('diamond') / gapH('silicon'), 5, 1e-12) && gapH('germanium') < gapH('silicon') && gapH('copper') === 0 && OV > 0 && K.near(VT - gapH('diamond') - CH, CT, 1e-12);
    });
    K.check('Warming adds free electrons to silicon and germanium only: copper keeps one per atom at 0 and 150 °C, diamond has none even at 150 °C, and germanium has more than silicon at every temperature', function () {
      var c = K.at({ temp: 0 }), w = K.at({ temp: 150 }), r = K.at({ temp: 20 });
      return w.si > r.si && r.si >= c.si && w.ge > r.ge && c.cu === w.cu && w.cu === ATOMS && w.di === 0 && c.di === 0 &&
        [0, 20, 50, 100, 150].every(function (t) { return freeOf('germanium', t) > freeOf('silicon', t); });
    });
    K.check('Warm copper resists more: its electrons drift slower for the same push. Warm silicon resists less: free electrons times their speed rises', function () {
      var c = K.at({ temp: 20 }), w = K.at({ temp: 150 });
      return w.vcu < c.vcu && w.si * w.vsi > c.si * c.vsi && K.near(c.vcu, V0, 1e-12);
    });
    K.check('Diamond, with a 6 eV gap, is an insulator', function () { return GAP.diamond === 6 && KIND.diamond === 'insulator'; },
      { source: 'https://application.wiley-vch.de/books/sample/3527342141_c01.pdf' });
  }

  function show(state) {
    state = state || {};
    if (!cT) return;
    if (state.temp != null) cT.set(state.temp, true);
    cPush.set(!!state.push, true);
    fresh = true;
  }

  return { mount: mount, show: show };
})();
