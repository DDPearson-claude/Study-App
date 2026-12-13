/* ===== The harmonic synthesiser: Module 13's canvas for lesson i7 (Engineering mathematics: Fourier series) =====
   One cycle of a wave against time. Three views.
   'square'  A 50 Hz cycle (20 ms). Thin lines are each odd harmonic on its own, the newest teal; a thick navy line is their
              sum; a dashed outline is the square wave they build towards, of height 1. The Highest harmonic slider runs
              over the odd numbers 1 to 15: every odd harmonic up to it is added at the fundamental's size divided by its
              number (the 3rd, 150 Hz, a third; the 5th, 250 Hz, a fifth), the fundamental peaking at 4 ÷ π, about 1.27,
              so the sum fits a square of height 1. The THD readout squares each harmonic's size, adds them, takes the
              root and divides by the fundamental's: 0% at 1, 33.3% at 3, 38.9% at 5, 41.4% at 7, 45.0% at 15 (a perfect
              square, about 48.3%). On one step a 2nd harmonic at half size goes in instead: the second half of the cycle
              no longer matches the first half turned upside down, which a dashed copy can show. A bar chart below can
              give each harmonic's size as a share of the fundamental.
   'drive'   A drive's supply current on a 60 Hz supply (16.7 ms): a 20 A fundamental plus a 5th (300 Hz) and a 7th
              (420 Hz), all RMS, set by two sliders (0 to 10 A, opening on 4 A and 3 A: THD 25%; at 8 A and 6 A, 50%). Below
              it, the Pythagoras picture: the 5th and 7th at right angles, the harmonics together the slope (5 A, not
              4 + 3 = 7 A), beside bars of the fundamental and the harmonics together.
   'pulses'  A sketch, with no numbers, of why a drive's front end bends its current: the supply voltage, the level its
              capacitor holds near the peak, and the current flowing only in short pulses near each peak.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made). Sliders are
   {min, max, step, value}:
     top    the Highest harmonic slider (default 1 to 15 in steps of 2, opening on 1)
     I5, I7 the drive's 5th and 7th in A (default 0 to 10 in 1 A steps, opening on 4 and 3)
   and plain numbers: f (the square view's frequency, default 50 Hz), fd (the drive's, default 60 Hz), I1 (the drive's
   fundamental in A, default 20).

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'square' (default) | 'drive' | 'pulses'
     top        the highest odd harmonic on entering (left out: kept as it was); I5, I7 the drive's on entering
     controls   what Dan may use: square ['top'] (the default); drive any of 'I5', 'I7' (default both); pulses none
     readouts   ['thd'] (the default in square and drive) | [] (none)
     ---- square ----
     even       true: the fundamental plus a 2nd harmonic at half its size, in place of the odd ones (the slider goes)
     halves     true: the second half of the cycle, turned upside down and slid back onto the first half, dashed teal:
                it lies on the first half exactly when only odd harmonics are in
     parts      false: no thin lines for the harmonics on their own (default shown)
     square     false: no dashed square outline (default shown)
     bars       true: under the graph, a bar for each harmonic in, its size as a share of the fundamental ("33.3%")
     work       true: under the graph, THD worked out ("THD = √(0.333² + 0.2²) ÷ 1 = √0.151 = 38.9%", each size a share of
                the fundamental, taken as 1) in place of the readout; asked, it stops at "÷ 1 =" and a "?" follows
     ---- drive ----
     pyth       true: under the graph, the 5th and 7th at right angles with the harmonics together as the slope, and bars
                of the fundamental, the harmonics together, and the two added straight (dashed)
     parts      false: no thin lines for the three parts (default shown)
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                'thd' (the readout, any working line, the drive's "together" value and its bar) | 'shape' (the sum: "?"
                on the graph) | 'size' (the newest harmonic's bar value) | 'freq' (the newest harmonic's frequency in the
                key) | 'together' (the slope of the drive's triangle and its bar).
*/
const CANVAS = (function () {
  var GX0 = 70, GX1 = 546;
  var cfg, card, svg, art, last = null;
  var C = {}, RO = {};

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'drive' || s.view === 'pulses' ? s.view : 'square'; }
  function fx(v, d) { if (!isFinite(v)) return '—'; var p = Math.pow(10, d == null ? 2 : d), r = Math.round(v * p) / p; if (Math.abs(r) < 1e-12) r = 0; return String(r).replace('-', '−'); }
  function pct(v) { return (Math.round(v * 1000) / 10).toFixed(1) + '%'; }
  function ord(n) { var t = n % 100; return n + (t >= 11 && t <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'); }

  // ---- the model: harmonics as {n, a} (size; the fundamental's is a1), their sum, and THD ----
  function squareSet(s) {
    var a1 = 4 / Math.PI;
    if (s.even) return [{ n: 1, a: a1 }, { n: 2, a: a1 / 2 }];
    var top = +C.top.get(), out = [];
    for (var n = 1; n <= top; n += 2) out.push({ n: n, a: a1 / n });
    return out;
  }
  function driveSet() { var r2 = Math.SQRT2; return [{ n: 1, a: r2 * cfg.I1, rms: cfg.I1 }, { n: 5, a: r2 * +C.I5.get(), rms: +C.I5.get() }, { n: 7, a: r2 * +C.I7.get(), rms: +C.I7.get() }]; }
  function sumAt(set, u) { var v = 0; set.forEach(function (h) { v += h.a * Math.sin(2 * Math.PI * h.n * u); }); return v; }   // u: the fraction of a cycle
  function thdOf(set) { var a1 = set[0].a, q = 0; set.slice(1).forEach(function (h) { q += h.a * h.a; }); return Math.sqrt(q) / a1; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function path(pts) { return pts.map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }
  function askTag(g, x, y, w, s, anchor) {
    var h = 30, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - h / 2), width: r1(w), height: h, rx: 7 });
    add(g, 'text', { class: 'q', x: r1(x0 + w / 2), y: r1(y + 7), 'text-anchor': 'middle' }, s);
  }
  function text(g, x, y, cls, anchor, s) { return add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, s); }
  function wOf(s) { return String(s).length * 8.9; }
  // A key: rows of [line class, words], each a short line sample then its words, laid left to right.
  function key(g, rows, y) {   // each row starts a new line; an item that would run past the right edge wraps
    var r = 0;
    rows.forEach(function (row, ri) {
      var x = GX0;
      if (ri) r++;
      row.forEach(function (it) {
        var w = it[0] === '?' ? 52 : 30 + wOf(it[1]) + 22;
        if (x > GX0 && x + w - 22 > GX1) { r++; x = GX0; }
        if (it[0] === '?') { askTag(g, x, y + r * 24 - 6, 40, '?', 'start'); x += w; return; }
        add(g, 'line', { class: it[0] + ' key', x1: x, y1: r1(y + r * 24 - 5), x2: x + 24, y2: r1(y + r * 24 - 5) });
        text(g, x + 30, y + r * 24, it[2] || 'tb', 'start', it[1]);
        x += w;
      });
    });
    return r + 1;
  }
  function wave(g, fn, X, Y, cls, u0, u1) {
    var pts = [], a = u0 || 0, b = u1 == null ? 1 : u1;
    for (var k = 0; k <= 360; k++) { var u = a + (b - a) * k / 360; pts.push([X(u), Y(fn(u))]); }
    return add(g, 'path', { class: cls, d: path(pts) });
  }
  function frame(back, lab, Y0, Y1, ticks, T, unit, X, Y, tickFmt) {
    add(back, 'rect', { class: 'gbox', x: GX0, y: Y0, width: GX1 - GX0, height: Y1 - Y0 });
    add(back, 'line', { class: 'axis', x1: GX0, y1: r1(Y(0)), x2: GX1, y2: r1(Y(0)) });
    ticks.forEach(function (v) { text(lab, GX0 - 8, Y(v) + 5, 'tm', 'end', tickFmt ? tickFmt(v) : fx(v, 2)); });
    var tt = T > 18 ? [0, 5, 10, 15, 20] : [0, 5, 10, 15];
    tt.forEach(function (t, i) { if (t <= T + 1e-9) text(lab, X(t / T), Y1 + 21, 'tm', i === 0 ? 'start' : Math.abs(t - T) < 1e-9 ? 'end' : 'middle', fx(t, 1) + (i === tt.length - 1 ? ' ' + unit : '')); });
  }

  // ================= square =================
  function drawSquare(g, s, ask) {
    var set = squareSet(s), back = add(g, 'g', {}), mid = add(g, 'g', {}), lab = add(g, 'g', {}), T = 1000 / cfg.f;
    var newest = set[set.length - 1], hidden = ask === 'shape';
    // The key over the graph (it wraps onto a third row when it must, and the graph moves down).
    var row1 = [['sum', set.length > 1 ? 'their sum' : 'the fundamental']], row2 = [];
    if (s.square !== false && !s.even) row1.push(['sq', 'square wave, height 1']);
    if (set.length > 1 && s.parts !== false) row2.push(['harm', 'each harmonic', 'tm']);
    if (set.length > 1) row2.push(ask === 'freq' ? ['?'] : ['new', ord(newest.n) + ': ' + fx(newest.n * cfg.f, 0) + ' Hz', 'ta']);
    if (s.halves && !hidden) row2.push(['flip', 'second half, flipped', 'ta']);
    var nk = key(lab, row2.length ? [row1, row2] : [row1], 20);
    var big = 1.5;   // the graph reaches ±1.5, or further when the sum does (a 2nd harmonic's lopsided wave)
    for (var q = 0; q <= 400; q++) big = Math.max(big, 1.08 * Math.abs(sumAt(set, q / 400)));
    var Y0 = 62 + 24 * Math.max(0, nk - 2), Y1 = Y0 + 188, ym = (Y0 + Y1) / 2, X = function (u) { return GX0 + u * (GX1 - GX0); }, Y = function (v) { return ym - v / big * (Y1 - Y0) / 2; };
    frame(back, lab, Y0, Y1, [-1, 0, 1], T, 'ms', X, Y);
    if (s.square !== false && !s.even) add(back, 'path', { class: 'sq', d: 'M' + X(0) + ' ' + r1(Y(0)) + 'V' + r1(Y(1)) + 'H' + r1(X(0.5)) + 'V' + r1(Y(-1)) + 'H' + X(1) + 'V' + r1(Y(0)) });
    if (s.parts !== false && set.length > 1) set.forEach(function (h) { wave(mid, function (u) { return h.a * Math.sin(2 * Math.PI * h.n * u); }, X, Y, h === newest ? 'new' : 'harm'); });
    if (hidden) askTag(lab, (GX0 + GX1) / 2, Y(0.75), 56, '?');
    else {
      wave(mid, function (u) { return sumAt(set, u); }, X, Y, 'sum');
      if (s.halves) wave(mid, function (u) { return -sumAt(set, u + 0.5); }, X, Y, 'flip', 0, 0.5);
    }
    var y = Y1 + 34, thd = thdOf(set);
    // Each harmonic's size, as a share of the fundamental.
    if (s.bars) {
      var by = y + 112, sc = 70, n = set.length, gap = Math.min(56, (GX1 - GX0 - 20) / n);
      text(lab, GX0, y + 16, 'tm', 'start', 'each harmonic\'s size, as a share of the fundamental');
      set.forEach(function (h, i) {
        var x = GX0 + 14 + i * gap, frac = h.a / set[0].a, hgt = Math.max(frac * sc, 1.5);
        add(mid, 'rect', { class: h === newest && n > 1 ? 'barNew' : 'bar', x: r1(x), y: r1(by - hgt), width: 28, height: r1(hgt) });
        text(lab, x + 14, by + 19, 'tm', 'middle', ord(h.n));
        if (ask === 'size' && h === newest && n > 1) askTag(lab, x + 14, by - hgt - 18, 40, '?');
        else text(lab, x + 14, by - hgt - 7, i === 0 ? 'tb' : 'ta', 'middle', frac === 1 ? '100%' : pct(frac).replace('.0%', '%'));
      });
      y = by + 40;
    }
    if (s.work && set.length > 1) {
      var terms = set.slice(1).map(function (h) { return fx(h.a / set[0].a, 3) + '²'; });
      if (terms.length > 3) terms = [terms[0], terms[1], '…', terms[terms.length - 1]];
      // Each size is a share of the fundamental, taken as 1, so the line divides by 1. It shows the sum of the squares
      // before the answer, and puts the answer (or the "?") straight after its "=", measured, never estimated.
      var sq = 0; set.slice(1).forEach(function (h) { var r = +fx(h.a / set[0].a, 3); sq += r * r; });   // the squares of the sizes as shown
      var line = 'THD = √(' + terms.join(' + ') + ') ÷ 1 = ' + (ask === 'thd' ? '' : '√' + fx(sq, 3) + ' = ' + pct(thd));
      var lt = text(lab, 16, y + 16, 'eq', 'start', line);
      if (ask === 'thd') { var lw = 0; try { lw = lt.getComputedTextLength(); } catch (e) { lw = 0; } askTag(lab, 16 + (lw || wOf(line) * 17 / 16) + 6, y + 10, 56, '?', 'start'); }
      y += 44;
    }
    return { y: y - 10, words: 'One cycle of a ' + fx(cfg.f, 0) + ' Hz wave: ' + (s.even ? 'the fundamental with a 2nd harmonic at half its size added' : set.length > 1 ? 'the odd harmonics up to the ' + ord(newest.n) + ' added' : 'the fundamental alone, a pure sine') + (hidden ? '; their sum is the question.' : ', their sum drawn thick' + (s.square !== false && !s.even ? ' against a square wave of height 1.' : '.')) + (s.halves ? ' The second half, flipped, is laid on the first half.' : '') };
  }

  // ================= a drive's current =================
  function drawDrive(g, s, ask) {
    var set = driveSet(), back = add(g, 'g', {}), mid = add(g, 'g', {}), lab = add(g, 'g', {}), T = 1000 / cfg.fd;
    var Y0 = 64, Y1 = s.pyth ? 204 : 250, ym = (Y0 + Y1) / 2, X = function (u) { return GX0 + u * (GX1 - GX0); }, Y = function (v) { return ym - v / 60 * (Y1 - Y0) / 2; };
    frame(back, lab, Y0, Y1, [-40, 0, 40], T, 'ms', X, Y, function (v) { return fx(v, 0); });
    text(lab, GX0 - 8, Y0 - 8, 'tm', 'end', 'A');
    var cls = ['harm', 'new', 'h7'];
    if (s.parts !== false) set.forEach(function (h, i) { if (h.a > 0) wave(mid, function (u) { return h.a * Math.sin(2 * Math.PI * h.n * u); }, X, Y, cls[i]); });
    if (ask === 'shape') askTag(lab, (GX0 + GX1) / 2, Y(30), 56, '?');
    else wave(mid, function (u) { return sumAt(set, u); }, X, Y, 'sum');
    var rows = [[['sum', 'the drive\'s current'], ['harm', 'fundamental, ' + fx(cfg.I1, 0) + ' A', 'tm']]];
    if (s.parts !== false) rows.push([['new', '5th: ' + fx(5 * cfg.fd, 0) + ' Hz', 'ta'], ['h7', '7th: ' + fx(7 * cfg.fd, 0) + ' Hz', 'tc3']]);
    key(lab, rows, 20);
    var y = Y1 + 34;
    if (s.pyth) {
      var I5 = set[1].rms, I7 = set[2].rms, tog = Math.sqrt(I5 * I5 + I7 * I7), k = 12, ox = GX0 + 20, oy = y + 106, hideT = ask === 'thd' || ask === 'together';
      text(lab, GX0, y + 14, 'tm', 'start', 'the harmonics add like the sides of a right-angled triangle');
      if (I5 > 0) add(mid, 'line', { class: 'leg5', x1: ox, y1: oy, x2: ox + I5 * k, y2: oy });
      if (I7 > 0) add(mid, 'line', { class: 'leg7', x1: ox + I5 * k, y1: oy, x2: ox + I5 * k, y2: oy - I7 * k });
      if (I5 > 0 && I7 > 0) add(mid, 'path', { class: 'corner', d: 'M' + (ox + I5 * k - 10) + ' ' + oy + 'V' + (oy - 10) + 'H' + (ox + I5 * k) });
      if (tog > 0 && !hideT) add(mid, 'line', { class: 'hyp', x1: ox, y1: oy, x2: ox + I5 * k, y2: oy - I7 * k });
      text(lab, ox, oy + 22, 'ta', 'start', '5th ' + fx(I5, 0) + ' A');
      text(lab, ox + I5 * k + 8, oy - I7 * k / 2 + 5, 'tc3', 'start', '7th ' + fx(I7, 0) + ' A');
      // Bars on one scale: the fundamental, the harmonics together, and the two added straight.
      var bx = 290, bk = 12.5, bars = [['fundamental', cfg.I1, 'bar', 'tn'], ['harmonics together', tog, 'barH', 'tb'], ['added straight (wrong)', I5 + I7, 'barX', 'tm']];
      bars.forEach(function (b, i) {
        var yy = y + 46 + i * 34, w = Math.max(b[1] * bk, 1.5), hidden = hideT && i === 1;
        if (!hidden) add(mid, 'rect', { class: b[2], x: bx, y: yy, width: r1(w), height: 14 });
        if (hidden) { text(lab, bx, yy - 5, b[3], 'start', b[0] + ':'); askTag(lab, bx + wOf(b[0] + ':') + 6, yy - 10, 40, '?', 'start'); }
        else text(lab, bx, yy - 5, b[3], 'start', b[0] + ', ' + fx(b[1], 2) + ' A');
      });
      y = oy + 40;
    }
    return { y: y - 10, words: 'One cycle of a drive\'s supply current: a ' + fx(cfg.I1, 0) + ' A fundamental with a ' + fx(set[1].rms, 0) + ' A 5th and a ' + fx(set[2].rms, 0) + ' A 7th harmonic' + (ask === 'shape' ? '; its shape is the question.' : ', their sum drawn thick.') + (s.pyth ? ' Below, the 5th and 7th at right angles, the harmonics together as the slope.' : '') };
  }

  // ================= the drive's front end, sketched =================
  function drawPulses(g, s) {
    var back = add(g, 'g', {}), mid = add(g, 'g', {}), lab = add(g, 'g', {}), Y0 = 64, Y1 = 250, ym = (Y0 + Y1) / 2, L = 0.9;
    var X = function (u) { return GX0 + u * (GX1 - GX0); }, Y = function (v) { return ym - v / 1.25 * (Y1 - Y0) / 2; };
    add(back, 'rect', { class: 'gbox', x: GX0, y: Y0, width: GX1 - GX0, height: Y1 - Y0 });
    add(back, 'line', { class: 'axis', x1: GX0, y1: r1(ym), x2: GX1, y2: r1(ym) });
    [L, -L].forEach(function (l) { add(back, 'line', { class: 'level', x1: GX0, y1: r1(Y(l)), x2: GX1, y2: r1(Y(l)) }); });
    wave(mid, function (u) { return Math.sin(2 * Math.PI * u); }, X, Y, 'volt');
    // A current only while the supply is above what the capacitor holds: short pulses near each peak.
    wave(mid, function (u) { var v = Math.sin(2 * Math.PI * u), e = Math.max(0, Math.abs(v) - L) / (1 - L); return (v < 0 ? -1 : 1) * 0.95 * Math.sin(Math.PI / 2 * e) * Math.min(1, e * 1.6); }, X, Y, 'sum');
    key(lab, [[['sum', 'current: pulses near each peak'], ['volt', 'supply voltage', 'tm']], [['level', 'what the capacitor holds', 'tb']]], 20);
    text(lab, (GX0 + GX1) / 2, Y1 + 24, 'tm', 'middle', 'a sketch of one cycle, not measured');
    return { y: Y1 + 36, words: 'A sketch of one cycle: the supply voltage, the level the drive\'s capacitor holds near the peak, and the current flowing only in short pulses near each peak.' };
  }

  // ---- draw ----
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), v = viewOf(s);
    while (art.firstChild) art.removeChild(art.firstChild);
    var g = add(art, 'g', {}), r = v === 'drive' ? drawDrive(g, s, ask) : v === 'pulses' ? drawPulses(g, s) : drawSquare(g, s, ask);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.round(r.y));
    svg.setAttribute('aria-label', r.words);
    var want = s.readouts || (v === 'pulses' ? [] : ['thd']), on = want.indexOf('thd') >= 0 && v !== 'pulses' && !(v === 'square' && s.work);
    if (on) {   // as the lesson writes them: 0%, 33.3%, 38.9% … 45.0% for the square; 25% and 50% for the drive
      var th = thdOf(v === 'drive' ? driveSet() : squareSet(s)), whole = Math.abs(th * 100 - Math.round(th * 100)) < 0.05;
      RO.thd.set(th < 0.0005 ? '0%' : v === 'drive' && whole ? Math.round(th * 100) + '%' : pct(th));
    }
    RO.thd.el.style.display = on ? '' : 'none';
    card.readouts.style.display = on ? '' : 'none';
  }
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), v = viewOf(s), ask = askOf(), want = s.controls || (v === 'drive' ? ['I5', 'I7'] : v === 'square' ? ['top'] : []);
    vis(C.top, v === 'square' && !s.even && want.indexOf('top') >= 0 && ask !== 'freq');
    vis(C.I5, v === 'drive' && want.indexOf('I5') >= 0);
    vis(C.I7, v === 'drive' && want.indexOf('I7') >= 0);
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      f: lesson.f || 50, fd: lesson.fd || 60, I1: lesson.I1 || 20,
      top: deep({ min: 1, max: 15, step: 2, value: 1 }, lesson.top), I5: deep({ min: 0, max: 10, step: 1, value: 4 }, lesson.I5), I7: deep({ min: 0, max: 10, step: 1, value: 3 }, lesson.I7),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 290', width: '100%', role: 'img', 'aria-label': 'Harmonics adding into a wave' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    var mk = function (id, label, f) { var r = cfg[id]; return K.control({ id: id, label: label, min: r.min, max: r.max, step: r.step, value: r.value, fmt: f, into: card.controls }); };
    C.top = mk('top', 'Highest harmonic', function (v) { return ord(Math.round(v)) + ', ' + fx(Math.round(v) * cfg.f, 0) + ' Hz'; });
    C.I5 = mk('I5', '5th harmonic', function (v) { return fx(v, 0) + ' A'; });
    C.I7 = mk('I7', '7th harmonic', function (v) { return fx(v, 0) + ' A'; });
    RO.thd = K.readout({ id: 'thd', label: 'THD, harmonics ÷ fundamental', fmt: function (x) { return String(x); }, into: card.readouts });
    K.model(function (p) { return { topN: +p.top }; });
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand (and the waves checked against the shapes they build).
    var odd = function (top) { var a1 = 4 / Math.PI, out = []; for (var n = 1; n <= top; n += 2) out.push({ n: n, a: a1 / n }); return out; };
    K.check('A square of height 1 is odd harmonics only, each the fundamental\'s size ÷ its number (33.3%, 20%, 14.3%), the fundamental peaking at 4 ÷ π = 1.27; the 3rd on 50 Hz is 150 Hz, the 5th on 60 Hz 300 Hz and the 7th 420 Hz', function () {
      var h = odd(7);
      return pct(h[1].a / h[0].a) === '33.3%' && pct(h[2].a / h[0].a) === '20.0%' && pct(h[3].a / h[0].a) === '14.3%' && fx(4 / Math.PI, 2) === '1.27' && 3 * 50 === 150 && 5 * 60 === 300 && 7 * 60 === 420;
    });
    K.check('THD: 0% for the fundamental alone, 33.3% up to the 3rd, 38.9% up to the 5th, 41.4% up to the 7th, 45.0% up to the 15th; a perfect square, √(π² ÷ 8 − 1), about 48.3%', function () {
      return pct(thdOf(odd(1))) === '0.0%' && pct(thdOf(odd(3))) === '33.3%' && pct(thdOf(odd(5))) === '38.9%' && pct(thdOf(odd(7))) === '41.4%' && pct(thdOf(odd(15))) === '45.0%' && pct(Math.sqrt(Math.PI * Math.PI / 8 - 1)) === '48.3%';
    });
    K.check('The sum squares up: up to the 15th it sits within a few % of 1 across the middle of the top, and overshoots by about 9% of the jump (2) beside it; with odd harmonics the second half is the first turned upside down, and a 2nd harmonic breaks that', function () {
      var h = odd(15), mx = 0, flat = true;
      for (var k = 1; k < 2000; k++) { var u = k / 4000; mx = Math.max(mx, sumAt(h, u)); if (u > 0.15 && u < 0.35 && Math.abs(sumAt(h, u) - 1) > 0.06) flat = false; }
      var sym = K.linspace(0, 0.5, 26).every(function (u) { return K.near(sumAt(h, u + 0.5), -sumAt(h, u), 1e-9); });
      var ev = [{ n: 1, a: 4 / Math.PI }, { n: 2, a: 2 / Math.PI }];
      return flat && mx > 1.15 && mx < 1.2 && sym && !K.near(sumAt(ev, 0.6), -sumAt(ev, 0.1), 0.01) && pct(thdOf(ev)) === '50.0%';
    });
    K.check('A drive drawing 20 A with 4 A of 5th and 3 A of 7th: the harmonics together are √(16 + 9) = 5 A, not 7 A, so THD = 5 ÷ 20 = 25% (35% if added straight, wrongly); at 8 A and 6 A, 10 A and 50%', function () {
      var set = function (a, b) { return [{ n: 1, a: 20 }, { n: 5, a: a }, { n: 7, a: b }]; };
      return K.near(Math.sqrt(16 + 9), 5, 1e-12) && pct(thdOf(set(4, 3))) === '25.0%' && pct((4 + 3) / 20) === '35.0%' && pct(thdOf(set(8, 6))) === '50.0%' && K.near(Math.sqrt(64 + 36), 10, 1e-12);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.top) return;
    if (state.top != null) C.top.set(state.top, true);
    if (state.I5 != null) C.I5.set(state.I5, true);
    if (state.I7 != null) C.I7.set(state.I7, true);
  }

  return { mount: mount, show: show };
})();
