/* ===== The bit row: Module 12's number canvas (Digital systems), lesson i1 =====
   A row of on-off switches, each with a lamp above it and its column value over the lamp (128, 64, ... 2, 1 from the
   left; each double the one to its right). A lit lamp is a 1. Dan taps a switch (or its lamp) to flip that bit. Under
   the row, the total adds up the column values whose lamps are lit, written out in full ("8 + 0 + 2 + 1 = 11"). The
   same row then splits into groups of four for hex (or three for octal), drives a two-digit BCD display, counts its
   left column as minus for two's complement, and adds a second number to show the lost fifth bit.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     n: {min, max, value}   the "Switches in the row" slider, when a step shows it (default 1 to 8, opening on 8)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     n          how many switches: 1 to 8 (default 8). The right-hand bit is always worth 1.
     bits       the pattern on entering the step, left bit first: '1011', '1101 0110' (spaces are ignored), or a whole
                number (11). Left out: the bits stay as they were (cut or padded with 0s on the left to n).
     controls   what Dan may use besides tapping the switches (two at most): any of
                'n'     a slider for the number of switches (1 to 8)
                'flip'  a button, "Flip every bit"
                'add1'  a button, "Add 1" (the count wraps round past all 1s, as the row has no more switches)
                'next'  a button, "Next column", with walk (below)
                Default none. A "Start again" button (the step's opening bits back) shows whenever the step has
                fewer than two, so something is always in reach.
     taps       false: the switches are fixed (default true: Dan taps a switch or its lamp to flip it; never while a
                question is open)
     values     false: the column values over the lamps are hidden (default true). With group (and total not set
                true) each column shows its value inside its group: 8, 4, 2, 1 for hex or BCD, 4, 2, 1 for octal. With
                group and total: true the full values stay (128 down to 1), as the total line needs them.
     total      false: no total line under the row (default true, except with group, where it is off unless set true).
                The total is written in full: "8 + 0 + 2 + 1 = 11" (a 0 for each dark lamp)
     signed     true: two's complement. The left column's value reads minus (−128 with 8 bits, −8 with 4), the total
                counts it as minus, and a line gives the range ("8 bits run from −128 to +127").
     group      'hex': the bits split into fours from the right, and under each group its value (0 to 15) and its hex
                digit (0 to 9, then A to F), with the whole number in hex under them ("D6 in hex").
                'octal': groups of three from the right, each with its value and octal digit (0 to 7).
                'bcd': each group of four drives one digit of a display under it. A group worth 10 to 15 has no
                digit: its display stays blank, outlined in red, labelled "not BCD".
                With any group, the column values over the lamps read within each group (8, 4, 2, 1), unless
                total: true, which keeps the full values (see values).
     target     a whole number to make (Dan's job): "Make 45" under the row, with what is left to make once the lit
                columns are taken off ("13 left"). With signed, a negative target is made in two's complement.
     walk       true (with target): the take-off-the-biggest-column method, one column per press of Next column
                (controls: ['next']). It starts at the biggest column that fits; the column it is on is boxed, and a
                line says what happened there ("45 − 32 = 13 left", or "16 will not fit into 13: write 0"). After the
                last column the button reads Start again. Taps are off while it walks.
     patterns   true: how many patterns the switches make ("3 switches: 8 patterns, 0 to 7"); with 4 switches or
                fewer, every pattern is listed in a grid with the present one boxed
     plus       a second number added under the row, as bits: '1011' (fixed, not tappable). The sum row under the
                line has one bit more than the row; that extra bit, on the left, sits in a dashed box labelled
                "no switch": the row cannot keep it. The total line reads "5 + 11 = 16".
     ask        what the open question asks; its place shows "?" and nothing else gives it away:
                'total'    the total line shows only "Total ?" (no working terms)
                'bits'     every switch shows "?", the lamps stay dark and the total is hidden; with target the row
                           takes the target's bits once the question is answered
                'groups'   each group's value and digit, and the whole hex (or octal) number, show "?"
                'digits'   each BCD display shows "?" (the group values hidden too)
                'patterns' the count of patterns shows "?" and the grid is hidden
                'sum'      the sum row's bits and its total show "?"
*/
const CANVAS = (function () {
  var W = 560;   // the drawing's width: 560 for six bits or more, 420 for fewer (so a short row is drawn larger)
  var HEX = '0123456789ABCDEF';
  // The seven segments of each digit: a top, b top right, c bottom right, d bottom, e bottom left, f top left, g middle.
  var SEGS = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];

  var card, svg, cfg, cN, bFlip, bAdd, bNext, bAgain, snap = null;
  var bits = [1, 0, 1, 1, 0, 1, 1, 0], n = 8;   // left bit first
  var walkAt = -1, walkLine = '', lastStep = -1, wasAsk = '';

  // ---- the number rules (pure) ----
  function weight(i, nn, signed) { var w = Math.pow(2, nn - 1 - i); return signed && i === 0 ? -w : w; }
  function valueOf(b, signed) { var v = 0; for (var i = 0; i < b.length; i++) if (b[i]) v += weight(i, b.length, signed); return v; }
  function bitsOf(v, nn) {   // v as nn bits; a negative v in two's complement (the row has no more switches)
    var m = Math.pow(2, nn), u = ((Math.round(v) % m) + m) % m, out = [];
    for (var i = 0; i < nn; i++) out.push(Math.floor(u / Math.pow(2, nn - 1 - i)) % 2);
    return out;
  }
  function parse(s, nn) {
    if (typeof s === 'number') return bitsOf(s, nn);
    var b = String(s).replace(/[^01]/g, '').split('').map(Number);
    while (b.length < nn) b.unshift(0);
    return b.slice(b.length - nn);
  }
  function str(b) { return b.join(''); }
  function groupsOf(b, size) {   // from the right; the left group may be short
    var out = [], end = b.length;
    while (end > 0) { var st = Math.max(0, end - size); out.unshift({ from: st, to: end - 1, bits: b.slice(st, end) }); end = st; }
    return out;
  }
  function plainVal(b) { return valueOf(b, false); }
  function flipped(b) { return b.map(function (x) { return 1 - x; }); }
  function plusOne(b) { return bitsOf(plainVal(b) + 1, b.length); }
  function greedy(v, nn) {   // the take-off-the-biggest-column method, column by column
    var left = v, out = [];
    for (var i = 0; i < nn; i++) { var w = weight(i, nn, false); if (w <= left) { out.push(1); left -= w; } else out.push(0); }
    return { bits: out, left: left };
  }
  function bcdOf(v) { return String(v).split('').map(function (d) { return str(bitsOf(+d, 4)); }).join(' '); }
  function neg(v) { return v < 0 ? '−' + Math.abs(v) : String(v); }
  function terms(b, signed) {
    return b.map(function (x, i) { return x ? neg(weight(i, b.length, signed)) : '0'; }).join(' + ');
  }

  // ---- drawing helpers ----
  function add(p, tag, a, text) { var e = K.svg(tag, a); if (text != null) e.textContent = text; p.appendChild(e); return e; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {
    h = h || 34;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: x, y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function lamp(g, x, y, on) {
    add(g, 'circle', { class: 'lamp' + (on ? ' on' : ''), cx: r1(x), cy: y, r: 17 });
    var d = 11.3;
    add(g, 'line', { class: 'lampx', x1: r1(x - d), y1: y - d, x2: r1(x + d), y2: y + d });
    add(g, 'line', { class: 'lampx', x1: r1(x - d), y1: y + d, x2: r1(x + d), y2: y - d });
  }
  function chip(g, x, y, v, kind) {   // a switch: a box holding its bit (y is its top)
    add(g, 'rect', { class: 'chip' + (kind === 'fixed' ? ' fixed' : v ? ' on' : ''), x: r1(x - 20), y: y, width: 40, height: 36, rx: 7 });
    add(g, 'text', { class: 'bit', x: r1(x), y: y + 26, 'text-anchor': 'middle' }, String(v));
  }
  function digit(g, x, y, d, bad) {   // a 7-segment digit in its box; d null: blank
    add(g, 'rect', { class: 'dbox' + (bad ? ' bad' : ''), x: r1(x - 26), y: y, width: 52, height: 78, rx: 6 });
    var on = d == null ? '' : SEGS[d], L = x - 13, R = x + 13, T = y + 10, M = y + 39, B = y + 68, t = 5;
    var shape = { a: [L + 2, T - t / 2, 22, t], d: [L + 2, B - t / 2, 22, t], g: [L + 2, M - t / 2, 22, t],
      f: [L - t / 2, T + 2, t, 25], b: [R - t / 2, T + 2, t, 25], e: [L - t / 2, M + 2, t, 25], c: [R - t / 2, M + 2, t, 25] };
    'abcdefg'.split('').forEach(function (k) {
      var s = shape[k];
      add(g, 'rect', { class: 'seg' + (on.indexOf(k) >= 0 ? ' on' : ''), x: r1(s[0]), y: r1(s[1]), width: s[2], height: s[3], rx: 2 });
    });
  }

  // ---- what the step shows ----
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function geom(s) {
    var cw = n <= 4 ? 78 : 62, extra = s.plus ? 1 : 0;
    var x0 = (W - (n + extra) * cw) / 2 + extra * cw;
    return { cw: cw, x0: x0, cx: function (i) { return x0 + cw * (i + 0.5); } };
  }

  function draw() {
    if (!svg) return;
    var s = S(), ask = askOf();
    W = n + (s.plus ? 1 : 0) >= 6 ? 560 : 420;
    var G = geom(s), cw = G.cw, signed = !!s.signed;
    // Answered: a "make this number" question leaves its answer on the row.
    if (wasAsk === 'bits' && ask !== 'bits' && s.target != null) bits = bitsOf(+s.target, n);
    wasAsk = ask;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var back = add(svg, 'g', {}), g = add(svg, 'g', {}), hits = add(svg, 'g', {});
    var hideBits = ask === 'bits', walking = !!s.walk && s.target != null;
    var tapsOn = s.taps !== false && !walking && !ask;
    var words = [];

    // The column the walk is on.
    if (walking && walkAt >= 0 && walkAt < n) add(back, 'rect', { class: 'col', x: r1(G.x0 + cw * walkAt + 3), y: 4, width: cw - 6, height: 144, rx: 8 });

    // The row: column values, lamps, wires, switches. With hex, octal or BCD groups (and no full total line), each
    // column shows its value inside its own group (8, 4, 2, 1), as each group is read on its own.
    var gsz = s.total === true ? 0 : s.group === 'octal' ? 3 : (s.group === 'hex' || s.group === 'bcd') ? 4 : 0;
    for (var i = 0; i < n; i++) {
      var x = G.cx(i), b = bits[i];
      var cvv = gsz ? Math.pow(2, (n - 1 - i) % gsz) : weight(i, n, signed);
      if (s.values !== false) add(g, 'text', { class: 'cv', x: r1(x), y: 28, 'text-anchor': 'middle' }, neg(cvv));
      var lit = b && !hideBits;
      add(g, 'line', { class: lit ? 'w1' : 'w0', x1: r1(x), y1: 84, x2: r1(x), y2: 104 });
      lamp(g, x, 66, lit);
      if (hideBits) askTag(g, x, 122, 40, '?', 36);
      else chip(g, x, 104, b);
      if (tapsOn) {
        var h = add(hits, 'rect', { class: 'hit', x: r1(G.x0 + cw * i), y: 40, width: cw, height: 106, role: 'button', tabindex: '0',
          'aria-label': 'Flip the bit worth ' + neg(cvv) + ', now ' + b });
        (function (j) {
          h.addEventListener('pointerdown', function (ev) { ev.preventDefault(); tap(j); });
          h.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tap(j); } });
        })(i);
      }
    }
    words.push('A row of ' + n + ' switch' + (n === 1 ? '' : 'es') + ', each with a lamp and its column value' + (signed ? ', the left column counted as minus' : '') +
      (hideBits ? '. The pattern is the question.' : ', reading ' + str(bits) + '.'));
    var y = 152;

    // A second number added under the row.
    if (s.plus) {
      var pb = parse(s.plus, n), sum = plainVal(bits) + plainVal(pb), sb = bitsOf(sum, n + 1);
      add(g, 'text', { class: 'big', x: r1(G.x0 - cw * 0.5), y: y + 26, 'text-anchor': 'middle' }, '+');
      for (i = 0; i < n; i++) chip(g, G.cx(i), y, pb[i], 'fixed');
      add(g, 'line', { class: 'rule', x1: r1(G.x0 - cw), y1: y + 48, x2: r1(G.x0 + cw * n), y2: y + 48 });
      var sy = y + 58;
      add(g, 'rect', { class: 'ghost', x: r1(G.x0 - cw + 4), y: sy - 6, width: cw - 8, height: 48, rx: 8 });
      for (i = 0; i <= n; i++) {
        var sx = G.x0 + cw * (i - 0.5);
        if (ask === 'sum') askTag(g, sx, sy + 18, 40, '?', 36); else chip(g, sx, sy, sb[i], 'fixed');
      }
      add(g, 'text', { class: 'ta', x: r1(G.x0 - cw * 0.5), y: sy + 64, 'text-anchor': 'middle' }, 'no switch');
      y = sy + 76;
      if (ask === 'sum') { askTag(g, W / 2, y + 14, 120, 'Total ?', 32); y += 40; }
      else {
        add(g, 'text', { class: 'tb', x: W / 2, y: y + 20, 'text-anchor': 'middle' }, plainVal(bits) + ' + ' + plainVal(pb) + ' = ' + sum);
        y += 36;
      }
      words.push('Under it, ' + str(pb) + ' is added' + (ask === 'sum' ? '; the sum is the question.' : ', giving ' + str(sb) + ': the left bit has no switch.'));
    }

    // Groups: hex, octal or BCD.
    var grp = s.group;
    if (grp === 'hex' || grp === 'octal' || grp === 'bcd') {
      var size = grp === 'octal' ? 3 : 4, gs = groupsOf(bits, size), whole = '';
      gs.forEach(function (q) {
        var xl = G.x0 + cw * q.from + 6, xr = G.x0 + cw * (q.to + 1) - 6, xm = (xl + xr) / 2, v = plainVal(q.bits);
        add(g, 'path', { class: 'brk', d: 'M' + r1(xl) + ' ' + y + 'v8H' + r1(xr) + 'v-8' });
        if (grp === 'bcd') {
          var bad = v > 9;
          if (ask === 'digits' || ask === 'groups') { askTag(g, xm, y + 30, 56, '?', 30); digit(g, xm, y + 52, null, false); }
          else {
            add(g, 'text', { class: 'tm', x: r1(xm), y: y + 34, 'text-anchor': 'middle' }, 'worth ' + v);
            digit(g, xm, y + 46, bad ? null : v, bad);
            if (bad) add(g, 'text', { class: 'tw', x: r1(xm), y: y + 146, 'text-anchor': 'middle' }, 'not BCD');
          }
        } else if (ask === 'groups') askTag(g, xm, y + 40, 60, '?', 40);
        else {
          add(g, 'text', { class: 'tm', x: r1(xm), y: y + 32, 'text-anchor': 'middle' }, 'worth ' + v);
          add(g, 'text', { class: 'huge', x: r1(xm), y: y + 66, 'text-anchor': 'middle' }, (grp === 'octal' ? '01234567' : HEX).charAt(v));
        }
        whole += HEX.charAt(v);
      });
      var anyBad = grp === 'bcd' && gs.some(function (q) { return plainVal(q.bits) > 9; });
      y += grp === 'bcd' ? (anyBad && ask !== 'digits' && ask !== 'groups' ? 156 : 136) : 80;
      if (grp !== 'bcd') {
        if (ask === 'groups') askTag(g, W / 2, y + 12, 150, (grp === 'hex' ? 'Hex' : 'Octal') + ' ?', 32);
        else add(g, 'text', { class: 'tb', x: W / 2, y: y + 18, 'text-anchor': 'middle' }, whole + ' in ' + (grp === 'hex' ? 'hex' : 'octal'));
        y += 34;
        words.push('The bits split into groups of ' + size + ' from the right' + (ask === 'groups' ? '; the digits are the question.' : ', reading ' + whole + ' in ' + (grp === 'hex' ? 'hex.' : 'octal.')));
      } else words.push('Each group of four drives one digit of a display' + (ask === 'digits' ? '; the digits are the question.' : anyBad ? '; a group worth 10 or more has no digit.' : '.'));
    }

    // The total.
    var showTotal = s.total === false ? false : grp ? s.total === true : true;
    if (s.plus) showTotal = false;
    if (showTotal && !hideBits) {
      if (ask === 'total') { askTag(g, W / 2, y + 16, 120, 'Total ?', 32); y += 42; words.push('The total is the question.'); }
      else {
        add(g, 'text', { class: 'tb', x: W / 2, y: y + 22, 'text-anchor': 'middle' }, terms(bits, signed) + ' = ' + neg(valueOf(bits, signed)));
        y += 38;
        words.push('Total ' + neg(valueOf(bits, signed)) + '.');
      }
    }
    if (signed) {
      var top = Math.pow(2, n - 1);
      add(g, 'text', { class: 'ta', x: W / 2, y: y + 18, 'text-anchor': 'middle' }, n + ' bits run from −' + top + ' to +' + (top - 1));
      y += 32;
    }

    // Make a number.
    if (s.target != null) {
      var tv = +s.target, left = tv - valueOf(bits, signed);
      var line = 'Make ' + neg(tv) + (hideBits || walking ? '' : ': ' + (left === 0 ? 'done' : neg(left) + ' left'));
      if (walking) {
        line = 'Make ' + neg(tv);
        if (walkLine) line += ': ' + walkLine;
      }
      add(g, 'text', { class: 'tb', x: W / 2, y: y + 22, 'text-anchor': 'middle' }, line);
      y += 38;
      words.push(line + '.');
    }

    // How many patterns.
    if (s.patterns) {
      var count = Math.pow(2, n);
      if (ask === 'patterns') { askTag(g, W / 2, y + 16, 300, n + ' switch' + (n === 1 ? '' : 'es') + ': ? patterns', 32); y += 42; }
      else {
        add(g, 'text', { class: 'tb', x: W / 2, y: y + 22, 'text-anchor': 'middle' }, n + ' switch' + (n === 1 ? '' : 'es') + ': ' + count + ' patterns, 0 to ' + (count - 1));
        y += 34;
        if (n <= 4) {
          var cols = Math.min(count, 4), rows = count / cols, pw = n * 11 + 22, gx0 = W / 2 - cols * pw / 2, me = plainVal(bits);
          for (var k = 0; k < count; k++) {
            var px = gx0 + pw * (k % cols) + pw / 2, py = y + 20 + 24 * Math.floor(k / cols);
            add(g, 'text', { class: 'pat' + (k === me ? ' now' : ''), x: r1(px), y: py, 'text-anchor': 'middle' }, str(bitsOf(k, n)));
            if (k === me) add(back, 'rect', { class: 'patbox', x: r1(px - pw / 2 + 3), y: py - 17, width: pw - 6, height: 23, rx: 5 });
          }
          y += 24 * rows + 4;
        }
      }
      words.push(ask === 'patterns' ? 'How many patterns they make is the question.' : n + ' switches make ' + count + ' patterns.');
    }

    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.round(y + 8));
    svg.setAttribute('aria-label', words.join(' '));
    arrange(s, ask);
  }

  function tap(j) {
    if (!card || card.asking()) return;
    var s = S();
    if (s.taps === false || s.walk) return;
    bits[j] = 1 - bits[j];
    K.reveal();
    K.refresh();
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(s, ask) {
    var want = s.controls || [];
    vis(cN, want.indexOf('n') >= 0 && ask !== 'patterns');
    vis(bFlip, want.indexOf('flip') >= 0);
    vis(bAdd, want.indexOf('add1') >= 0);
    vis(bNext, want.indexOf('next') >= 0 && !!s.walk);
    var shown = [cN, bFlip, bAdd, bNext].filter(function (c) { return c.el.style.display !== 'none'; }).length;
    // Start again (the step's opening bits back) whenever there is room, so something is always in reach.
    vis(bAgain, shown < 2 && ((s.taps !== false && !s.walk) || card.index() === 0));
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    var ln = lesson.n || {};
    cfg = { n: { min: ln.min != null ? ln.min : 1, max: ln.max != null ? ln.max : 8, value: ln.value != null ? ln.value : 8 } };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 300', width: '100%', role: 'img', 'aria-label': 'A row of switches with lamps' });
    card.fig.appendChild(svg);
    cN = K.control({ id: 'n', label: 'Switches in the row', min: cfg.n.min, max: cfg.n.max, step: 1, value: cfg.n.value, into: card.controls });
    bFlip = K.button({ label: 'Flip every bit', secondary: true, into: card.controls, press: function () { bits = flipped(bits); } });
    bAdd = K.button({ label: 'Add 1', secondary: true, into: card.controls, press: function () { bits = plusOne(bits); } });
    bNext = K.button({ label: 'Next column', into: card.controls, press: walkStep });
    bAgain = K.button({ label: 'Start again', secondary: true, into: card.controls, press: function () { if (snap) { bits = snap.slice(); walkAt = -1; walkLine = ''; bNext.setLabel('Next column'); } } });
    card.readouts.style.display = 'none';
    K.update(function (p) {
      var s = S();
      if (card.index() !== lastStep) return;   // show() has not run for this step yet
      var want = s.controls || [];
      if (want.indexOf('n') >= 0 && +p.n !== n) { n = K.clamp(+p.n | 0, 1, 8); bits = parse(str(bits), n); }
      draw();
    });

    // Known answers, worked by hand.
    K.check('1011 is 8 + 0 + 2 + 1 = 11, 1101 is 13 and 111 is only 7', function () {
      return valueOf(parse('1011', 4)) === 11 && valueOf(parse('1101', 4)) === 13 && valueOf(parse('111', 3)) === 7 && terms(parse('1011', 4)) === '8 + 0 + 2 + 1';
    });
    K.check('Taking off the biggest column that fits: 45 is 101101 and 100 is 1100100', function () {
      var a = greedy(45, 6), b = greedy(100, 7);
      return str(a.bits) === '101101' && a.left === 0 && str(b.bits) === '1100100' && b.left === 0;
    });
    K.check('Fours from the right: 11010110 is 1101 0110, worth 13 and 6, so D6 in hex; 0011 1100 is 3C; 101101 is 2D', function () {
      var hx = function (s) { return groupsOf(parse(s, Math.ceil(s.length / 4) * 4), 4).map(function (q) { return HEX.charAt(plainVal(q.bits)); }).join(''); };
      return hx('11010110') === 'D6' && hx('00111100') === '3C' && hx('101101') === '2D';
    });
    K.check('59 in BCD is 0101 1001, which is 89 in plain binary; 59 in plain binary is 111011', function () {
      return bcdOf(59) === '0101 1001' && plainVal(parse('01011001', 8)) === 89 && str(greedy(59, 6).bits) === '111011';
    });
    K.check('Flip every bit, then add 1: +5 (0101) becomes 1011, read as −8 + 2 + 1 = −5; 0101 + 1011 = 10000, so four bits keep 0000; eight bits run from −128 to +127', function () {
      var m5 = plusOne(flipped(parse('0101', 4)));
      return str(m5) === '1011' && valueOf(m5, true) === -5 && str(bitsOf(5 + 11, 5)) === '10000' && str(bitsOf(16, 4)) === '0000' &&
        valueOf(parse('10000000', 8), true) === -128 && valueOf(parse('01111111', 8), true) === 127 && str(bitsOf(-5, 8)) === '11111011' && str(bitsOf(-3, 4)) === '1101';
    });
  }

  function walkStep() {
    var s = S();
    if (s.target == null) return;
    var tv = +s.target;
    if (walkAt >= n - 1) { walkAt = -1; walkLine = ''; bits = bitsOf(0, n); bNext.setLabel('Next column'); return; }   // Start again
    if (walkAt < 0) {   // start at the biggest column that fits
      bits = bitsOf(0, n);
      walkAt = 0;
      while (walkAt < n - 1 && weight(walkAt, n, false) > tv) walkAt++;
    } else walkAt++;
    var left = tv - plainVal(bits), w = weight(walkAt, n, false);
    if (w <= left) { bits[walkAt] = 1; walkLine = left + ' − ' + w + ' = ' + (left - w) + ' left'; }
    else walkLine = w + ' will not fit into ' + left + ': write 0';
    bNext.setLabel(walkAt >= n - 1 ? 'Start again' : 'Next column');
  }

  function show(state, step, i) {
    state = state || {};
    lastStep = i;
    n = K.clamp(state.n != null ? +state.n | 0 : 8, 1, 8);
    if (cN) cN.set(n, true);
    bits = state.bits != null ? parse(state.bits, n) : parse(str(bits), n);
    walkAt = -1; walkLine = ''; wasAsk = '';
    if (bNext) bNext.setLabel('Next column');
    if (state.walk && state.target != null) bits = bitsOf(0, n);
    snap = bits.slice();
  }

  return { mount: mount, show: show };
})();
