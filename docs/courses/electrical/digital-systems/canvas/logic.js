/* ===== The gate bench: Module 12's logic canvas (Digital systems), lessons i2 to i5 =====
   Switches feed contacts or IEC 60617 gate symbols (rectangles marked &, ≥1, 1 and =1; a small circle on a line flips
   it). A line carrying 1 is lit (thick, navy) and a gate's output line is labelled 1 or 0; a line carrying 0 is thin
   and grey. Beside the drawing, a truth table with one row for every pattern of the inputs, the present row marked.
   Dan taps a switch (a box holding 0 or 1, its name above or beside it), a contact, or a K-map cell to change it.
   Nothing is tappable while a question is open. Scenes: a rung of contacts (that can turn into its gate), one gate,
   a transistor NAND, NAND gates building other gates, two circuits that should match, a Karnaugh map (with the
   two-out-of-three vote as gates), half and full adders, a 4-bit ripple adder, a decoder, an encoder, a multiplexer
   and a demultiplexer.

   LESSON (optional `const LESSON = {...}`): none needed.

   EXPRESSIONS (rung, pair, kmap): capital letters are inputs; AND is `·` (or `*`, or letters side by side: AB);
   OR is `+`; a bar on a letter is `'` or a combining macron (B' or B̄); a bar over a group is NOT( ): NOT(A·B);
   0 and 1 are constants; brackets as usual. "Y = " in front is allowed. The canvas draws every bar as a real line
   over the letters (a long bar over a group), never "NOT(". In a rung: series is AND, parallel is OR, a normally
   closed contact is a barred letter, 1 is a plain link and 0 a gap; a bar over a group cannot be a rung.

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     scene      'rung' (default) | 'gate' | 'chip' | 'nand' | 'pair' | 'kmap' | 'half' | 'full' | 'adder' | 'decoder' |
                'encoder' | 'mux' | 'demux'. Each is described below.
     in         the inputs on entering the step: {A: 1, B: 0} or a string of 0s and 1s in the scene's input order
                ('10' is A = 1, B = 0). Left out: each input keeps its value from the step before (0 at first).
                Input order: rung and pair: the letters used, A to Z; gate, chip, nand, half: A, B; full: A, B, Cin;
                kmap: its vars; decoder: A, B (A is the 2s bit); encoder: I0 to I3; mux: D0, D1, D2, D3, S1, S0;
                demux: D, S1, S0.
     taps       false: the switches, contacts and cells are fixed (default true)
     table      false: no truth table (default true where the scene has one)
     fill       'visit': the truth table's outputs fill in only for rows reached on this step, as Dan switches
                (default 'all': every row filled in)
     controls   at most two of: 'gate' (a choice of gate for scene 'gate': AND, OR, NOT, NAND, NOR, XOR, XNOR),
                'build' (a choice for scene 'nand': NOT, AND, OR, NOR), 'view' (scene 'mux': selector or gates),
                'clear' (a button for scene 'kmap', "Clear the map": every cell to 0). Default none. A "Start again"
                button (the step's opening switches back) shows whenever the step has fewer than two.
     ask        what the open question asks; its places show "?" and nothing else gives it away:
                'out'     every output: lamps dark with "?", every line after the inputs drawn plain with no 0/1,
                          the marked row's outputs in the table "?" and the other rows blank
                'bottom'  (pair) the bottom circuit is a "?" box, its expression "Y = ?", its column "?", no working;
                          the top circuit's column shows only the marked row (the full column could be matched by eye)
                'count'   the contact or gate count shows "?"
                'term'    (kmap) the loops stay but the terms in the expression show "?"
                'expr'    (kmap) no loops and the expression reads "T = ?"
                'cell'    (kmap) the marked cell and its table row show "?"
                'sum'     (adder) the sum bits, the carry lines and the answer show "?"
                'carry'   (adder) the carry lines show "?" (no 0/1, not lit)
                'pick'    (mux, demux) which input or output the select bits pick: no highlighted path, no
                          selector blade, the readout "?"

   ---- scene 'rung': contacts on a rung, supply rail on the left, a lamp Y and the 0 V rail on the right ----
     rung       the rung as an expression: 'A·B' (series, AND), 'A + B' (parallel, OR), "A'" (a normally closed
                contact: NOT), "A' + B'" (NAND), "A'·B'" (NOR), 'A + A·B', 'A + 0' ... or 'twoway': two-way lighting,
                two changeover switches joined by strappers L1 and L2 (a switch at 1 picks L1, at 0 picks L2; the lamp
                lights when both pick the same strapper: XNOR). Default 'A·B'.
                A contact is drawn as IEC: a normally open contact's blade lifts clear when it is 0 and lies flat when it
                is 1; a normally closed one has a stop, its blade rests on it at 0 and lifts off at 1 (pressed). A wire
                is lit when it connects to the supply through closed contacts.
     gate       its gate drawn under the rung, fed by the same inputs: 'and' | 'or' | 'not' | 'nand' | 'nor' | 'xor' |
                'xnor' (the rung "turns into" the gate)
     out        the lamp's name, also its table column and the label's left side (default 'Y'): out: 'K' for a coil
     label      true: "Y = A·B" (with out, "K = A·B"; the rung's expression, bars drawn) over the rung; or a string
     names      {A: 'stop'}: a small label under that letter's contacts
     chips      false: no row of input switches over the rung (Dan taps the contacts instead) (default true)
     count      true: "2 contacts" under the rung, between its rails
   ---- scene 'gate': one gate, switches A and B (NOT: A), lamp Y ----
     gate       'and' (default) | 'or' | 'not' | 'nand' | 'nor' | 'xor' | 'xnor'
   ---- scene 'chip': a NAND inside a chip: a resistor from the supply holds the output Y high; two transistor
        switches in series pull it down to 0 V when both are on. Lit means high (1). Each transistor says on or off.
   ---- scene 'nand': NAND gates only, wired as another gate; its table has a second output column for the gate it
        copies, and a mark when they agree in every row
     build      'not' (one NAND, inputs joined) | 'and' (two) | 'or' (three: flip A, flip B, NAND them) | 'nor' (four)
   ---- scene 'pair': two circuits, one above the other, fed by the same switches; one output column each in the
        table, then "=" in every row where they agree (red "≠" where they differ) ----
     top, bottom   each a rung expression (as above), or a gate circuit: 'gate:nand', 'gate:nor', 'gate:and',
                'gate:or', 'gate:xor', 'gate:xnor', 'gate:or~' (an OR with both inputs flipped by small circles: Ā + B̄),
                'gate:and~' (Ā·B̄), 'gate:nor~' (NOT(Ā + B̄)), 'gate:nand~' (NOT(Ā·B̄)), or 'nand-or' (three NANDs:
                NOT(Ā·B̄)). Defaults 'A + A·B' over 'A'.
     names      the two circuits' names (default ['before', 'after']), used as their column headings too
     exprs      the expressions written over them (default: each circuit's own, bars drawn)
     lines      working written under the bottom circuit, one line each: ['Y = A(B + B̄ + C)', 'Y = A(1 + C)']
     count      true: each rung's contact count under it ("6 contacts"); each gate circuit's count after its expression
   ---- scene 'kmap': a Karnaugh map, its truth table beside it, the loops and the expression under it ----
     vars       the inputs, 3 or 4 letters (default 'ABC'); rows are the first one (or two), columns the rest
     ones       the cells holding 1: a list of patterns ['011', '101'] or minterm numbers, or expr: 'AB + BC + AC'
                (default none). Labels run 00, 01, 11, 10 (Gray code): touching cells differ in one input; the end
                columns touch round the edge, and on a 4-input map so do the top and bottom rows.
     out        the output's name (default 'Y')
     tap        true: tapping a cell flips it between 0 and 1 (and marks it). Default false: a tap only marks it.
     mark       the marked cell, '011' (default: the present inputs). The marked cell's row in the table is marked.
     loops      'auto': the biggest groups found for him, fewest loops, as he changes the map | a list of terms in the
                order to loop them: ['BC', 'AC', 'AB'] (each a loop in its own colour, its term in that colour in the
                expression "T = BC + AC + AB") | left out: no loops
     order      'binary': column labels 00, 01, 10, 11 (wrong), with a red note that 01 and 10 differ in two inputs
     show       the parts: any of 'map', 'table', 'gates' (default ['map', 'table']). 'gates' draws the two-out-of-
                three vote, AB + BC + AC, as three AND gates and an OR, its switches A, B and C setting the inputs.
     count      true (with gates): "4 gates" by the vote
   ---- scenes 'half' and 'full': switches A and B (and Cin), lamps S (sum) and C or Cout (carry) ----
     halves     (full) true: a dashed box round each half adder
   ---- scene 'adder': a 4-bit ripple adder. Number A on top, B under it (each a row of four switches, their value at
        the right), four full adder boxes (Σ) with the 1s column on the right, carry lines from each box to the one on its
        left (lit and labelled 1 where that column adds up to 2 or more), the sum bits under them with their value, and a
        fifth bit on the left for the last carry out ----
     a, b       the two numbers on entering the step, as bits '0111' or whole numbers (default 0111 and 0011, 7 + 3)
     signed     true: the rows and the sum are read in two's complement (1101 reads −3)
     fifth      'drop': the fifth bit sits in a dashed box labelled "dropped" (the 4-bit answer is kept)
     totals     true: under each sum bit, what that column adds up to ("adds to 3")
   ---- scene 'decoder': code switches A and B, NOT gates, four AND gates, lamps 0 to 3; scene 'encoder': four input
        switches (tapping one turns the others off), two OR gates, lamps Y1 and Y0 and what they read ----
   ---- scenes 'mux' and 'demux': four data switches D0 to D3 (demux: one, D), select switches S1 and S0, one output
        (demux: four). The chosen path is shaded ----
     view       (mux) 'switch' (default): a box with a selector blade from the chosen input to the output |
                'gates': a decoder box on the select bits enables one of four AND gates, and an OR joins them.
                The demux is always drawn as gates.
*/
const CANVAS = (function () {
  var W = 560;
  var GL = { and: '&', or: '≥1', not: '1', buf: '1', nand: '&', nor: '≥1', xor: '=1', xnor: '=1' };
  var INV = { nand: 1, nor: 1, not: 1, xnor: 1 };
  var GH = { 1: 40, 2: 48, 3: 60, 4: 80 };
  var GRAY = [0, 1, 3, 2];
  var CW = 58, RH = 56, PAD = 18;   // a contact's width, a rung branch's height, a parallel block's bar room

  var card, svg, cGate, cBuild, cView, bClear, bAgain, snap = null;
  var inp = {}, visited = {}, kmOnes = {}, kmKey = '', A4 = { a: [0, 1, 1, 1], b: [0, 0, 1, 1] };   // a4 bits: 8s first
  var lastStep = -1;

  // ================= logic =================
  function G(t, xs) {
    var n1 = xs.filter(function (x) { return x; }).length, all = n1 === xs.length, any = n1 > 0;
    switch (t) {
      case 'and': return all ? 1 : 0;
      case 'or': return any ? 1 : 0;
      case 'nand': return all ? 0 : 1;
      case 'nor': return any ? 0 : 1;
      case 'xor': return n1 % 2;
      case 'xnor': return 1 - n1 % 2;
      case 'not': return xs[0] ? 0 : 1;
      default: return xs[0] ? 1 : 0;
    }
  }

  // ================= expressions =================
  function rhs(s) { s = String(s); var m = /^\s*[A-Za-z][A-Za-z0-9₀-₉]*\s*=\s*(.*)$/.exec(s); return m ? m[1] : s; }
  function parseE(src) {
    var s = rhs(src).replace(/\s+/g, ''), i = 0;
    function expr() { var k = [term()]; while (s[i] === '+') { i++; k.push(term()); } return k.length === 1 ? k[0] : { t: 'or', k: k }; }
    function term() {
      var k = [fac()];
      while (i < s.length && s[i] !== '+' && s[i] !== ')') { if ('·*.'.indexOf(s[i]) >= 0) i++; k.push(fac()); }
      return k.length === 1 ? k[0] : { t: 'and', k: k };
    }
    function fac() {
      var a;
      if (s.substr(i, 4) === 'NOT(') { i += 4; a = { t: 'not', a: expr(), g: true }; if (s[i] !== ')') throw new Error('missing ) in ' + src); i++; }
      else if (s[i] === '(') { i++; a = expr(); if (s[i] !== ')') throw new Error('missing ) in ' + src); i++; }
      else if (s[i] === '0' || s[i] === '1') { a = { t: 'c', v: +s[i] }; i++; }
      else if (/[A-Z]/.test(s[i] || '')) { a = { t: 'v', n: s[i] }; i++; }
      else throw new Error('cannot read "' + src + '" at "' + s.slice(i) + '"');
      while (s[i] === "'" || s[i] === '̄') { a = { t: 'not', a: a }; i++; }
      return a;
    }
    var r = expr();
    if (i < s.length) throw new Error('cannot read "' + src + '" at "' + s.slice(i) + '"');
    return r;
  }
  function evalE(nd, e) {
    switch (nd.t) {
      case 'v': return e[nd.n] ? 1 : 0;
      case 'c': return nd.v;
      case 'not': return 1 - evalE(nd.a, e);
      case 'and': return nd.k.every(function (k) { return evalE(k, e); }) ? 1 : 0;
      default: return nd.k.some(function (k) { return evalE(k, e); }) ? 1 : 0;
    }
  }
  function varsE(nd, acc) {
    acc = acc || {};
    if (nd.t === 'v') acc[nd.n] = 1;
    else if (nd.t === 'not') varsE(nd.a, acc);
    else if (nd.k) nd.k.forEach(function (k) { varsE(k, acc); });
    return acc;
  }
  function contactsE(nd) { return nd.t === 'v' || (nd.t === 'not' && nd.a.t === 'v') ? 1 : nd.k ? nd.k.reduce(function (s, k) { return s + contactsE(k); }, 0) : 0; }
  // Display: the string with NOT( ) and bar marks taken out, and the bars to draw over it.
  function disp(src) {
    var s = String(src), out = '', bars = [], stack = [];
    for (var i = 0; i < s.length; i++) {
      if (s.substr(i, 4) === 'NOT(') { stack.push({ at: out.length, not: true }); i += 3; continue; }
      var ch = s[i];
      if (ch === '(') { stack.push({ at: out.length, not: false }); out += ch; continue; }
      if (ch === ')') { var o = stack.pop(); if (o && o.not) bars.push({ a: o.at, b: out.length }); else out += ch; continue; }
      if ((s[i + 1] === "'" || s[i + 1] === '̄') && /\S/.test(ch)) { out += ch; var at = out.length - 1; i++; while (s[i + 1] === "'" || s[i + 1] === '̄') { bars.push({ a: at, b: at + 1 }); i++; } bars.push({ a: at, b: at + 1 }); continue; }
      out += ch;
    }
    bars.sort(function (p, q) { return (p.b - p.a) - (q.b - q.a); });
    bars.forEach(function (b, k) {
      var lv = -1;
      for (var j = 0; j < k; j++) { var c = bars[j]; if (c.a >= b.a && c.b <= b.b) lv = Math.max(lv, c.lv); }
      b.lv = lv + 1;
    });
    return { txt: out, bars: bars };
  }
  function plain(src) { return disp(src).txt; }   // for screen readers: bars as "bar"
  function spoken(src) {
    var d = disp(src), t = d.txt.split('');
    d.bars.forEach(function (b) { if (b.b - b.a === 1) t[b.a] = t[b.a] + ' bar'; else { t[b.a] = 'not (' + t[b.a]; t[b.b - 1] = t[b.b - 1] + ')'; } });
    return t.join('');
  }

  // ================= drawing helpers =================
  function add(p, tag, a, text) { var e = K.svg(tag, a); if (text != null) e.textContent = text; p.appendChild(e); return e; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function layers(parent, ox, oy) {
    var g = add(parent, 'g', ox || oy ? { transform: 'translate(' + r1(ox || 0) + ' ' + r1(oy || 0) + ')' } : {});
    return { root: g, p: add(g, 'g', {}), w: add(g, 'g', {}), g: add(g, 'g', {}), t: add(g, 'g', {}), h: add(g, 'g', {}) };
  }
  function askTag(g, x, y, w, text, h) {
    h = h || 32;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 7 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 7.5), 'text-anchor': 'middle' }, text);
  }
  function wire(L, pts, v) {
    var d = 'M' + r1(pts[0]) + ' ' + r1(pts[1]);
    for (var i = 2; i < pts.length; i += 2) d += 'L' + r1(pts[i]) + ' ' + r1(pts[i + 1]);
    add(L.w, 'path', { class: v === 1 ? 'w1' : 'w0', d: d });
  }
  function rt(L, v, p, q, vx) {   // an orthogonal route from p to q, turning at x = vx
    var pts = [p[0], p[1]];
    if (Math.abs(p[1] - q[1]) > 0.1) { pts.push(vx, p[1], vx, q[1]); }
    pts.push(q[0], q[1]);
    wire(L, pts, v);
  }
  function dot(L, x, y, v) { add(L.t, 'circle', { class: v === 1 ? 'j1' : 'j0', cx: r1(x), cy: r1(y), r: 4 }); }
  function vlab(L, x, y, v, anchor) { if (v == null) return; add(L.t, 'text', { class: v ? 'v1' : 'v0', x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, String(v)); }
  function gate(L, t, x, y, nin, o) {
    o = o || {};
    var h = GH[nin], ins = [], inv = !!INV[t];
    add(L.g, 'rect', { class: 'gate', x: x, y: y, width: 48, height: h });
    add(L.g, 'text', { class: 'gl', x: x + 24, y: y + 22, 'text-anchor': 'middle' }, GL[t]);
    for (var k = 0; k < nin; k++) {
      var py = y + h * (k + 1) / (nin + 1);
      if (o.invIn) { add(L.g, 'circle', { class: 'bub', cx: x - 5, cy: r1(py), r: 5 }); ins.push([x - 10, py]); }
      else ins.push([x, py]);
    }
    if (inv) add(L.g, 'circle', { class: 'bub', cx: x + 53, cy: r1(y + h / 2), r: 5 });
    return { i: ins, o: [x + 48 + (inv ? 10 : 0), y + h / 2], h: h };
  }
  function outLab(L, gt, v) { vlab(L, gt.o[0] + 6, gt.o[1] - 8, v); }
  // A switch Dan taps (a box holding its bit), or a terminal fed from elsewhere (kind 'term').
  function chip(L, name, cx, cy, v, o) {
    o = o || {};
    if (o.kind === 'term') {
      add(L.g, 'circle', { class: 'term', cx: cx + 14, cy: cy, r: 4 });
      add(L.t, 'text', { class: 'nm', x: cx + 4, y: cy + 6, 'text-anchor': 'end' }, o.label || name);
      vlab(L, cx + 24, cy - 8, v);
      return [cx + 18, cy];
    }
    var fixed = o.kind === 'fixed';
    add(L.g, 'rect', { class: 'chip' + (fixed ? ' fixed' : v ? ' on' : ''), x: cx - 18, y: cy - 16, width: 36, height: 32, rx: 7 });
    add(L.t, 'text', { class: 'bit', x: cx, y: cy + 7, 'text-anchor': 'middle' }, String(v));
    if (o.nameAt === 'left') add(L.t, 'text', { class: 'nm', x: cx - 25, y: cy + 6, 'text-anchor': 'end' }, o.label || name);
    else if (o.nameAt !== 'none') add(L.t, 'text', { class: 'nm', x: cx, y: cy - 23, 'text-anchor': 'middle' }, o.label || name);
    if (!fixed) hit(L, cx - 26, cy - (o.nameAt === 'left' ? 24 : 42), 52, o.nameAt === 'left' ? 48 : 66, 'Switch ' + (o.label || name) + ', now ' + v, function () { flip(name); });
    return [cx + 18, cy];
  }
  function lamp(L, x, y, v, name, o) {
    o = o || {};
    add(L.g, 'circle', { class: 'lamp' + (v === 1 ? ' on' : ''), cx: x, cy: y, r: 16 });
    var d = 11.3;
    add(L.g, 'line', { class: 'lampx', x1: x - d, y1: y - d, x2: x + d, y2: y + d });
    add(L.g, 'line', { class: 'lampx', x1: x - d, y1: y + d, x2: x + d, y2: y - d });
    if (v == null) askTag(L.t, x, y, 30, '?', 30);
    if (name) {
      if (o.nameAt === 'right') etext(L.t, x + 24, y + 6, name, 'nm', 'start');
      else etext(L.t, x, y - 24, name, 'nm', 'middle');
    }
    if (o.sub) add(L.t, 'text', { class: 'ta', x: x + 24, y: y + 6 }, o.sub);
    return [x - 16, y];
  }
  // Text with bars drawn over letters (a long bar over a group). Returns its width.
  function etext(parent, x, y, src, cls, anchor) {
    var d = disp(src), t = add(parent, 'text', { class: cls, x: r1(x), y: r1(y) }, d.txt);
    var fs = /ex|tv|bit|c1|c0/.test(cls) ? 17 : 17, est = function (k) { return k * fs * (/ex|tv/.test(cls) ? 0.6 : 0.58); };
    var Lw = 0;
    try { Lw = t.getComputedTextLength(); } catch (e) { Lw = 0; }
    var live = Lw > 0;
    if (!live) Lw = est(d.txt.length);
    var x0 = anchor === 'middle' ? x - Lw / 2 : anchor === 'end' ? x - Lw : x;
    t.setAttribute('x', r1(x0));
    var pos = function (k) {
      if (k <= 0) return 0;
      if (live) { try { return t.getSubStringLength(0, k); } catch (e) { /* fall through */ } }
      return est(k) * (live ? Lw / est(d.txt.length) : 1);
    };
    d.bars.forEach(function (b) {
      var xa = x0 + pos(b.a) + 1.5, xb = x0 + pos(b.b) - 1.5, yb = y - 15.5 - b.lv * 4.5;
      add(parent, 'line', { class: cls === 'exw' || cls === 'tvw' ? 'barw' : 'bar', x1: r1(xa), y1: r1(yb), x2: r1(xb), y2: r1(yb) });
    });
    return Lw;
  }
  function hit(L, x, y, w, h, label, fn) {
    if (!tapsLive()) return;
    var r = add(L.h, 'rect', { class: 'hit', x: r1(x), y: r1(y), width: r1(w), height: r1(h), role: 'button', tabindex: '0', 'aria-label': label });
    r.addEventListener('pointerdown', function (ev) { ev.preventDefault(); fn(); });
    r.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fn(); } });
  }

  // ================= the truth table =================
  // cols: [{h, out?}], rows: [[values as text]], mark: row index, show(r, c) -> 'v' | 'blank' | 'ask'
  function table(g, x, y, o) {
    var cw = o.cols.map(function (c) { return Math.max(o.cw || 30, String(plain(c.h)).length * 10.5 + 12); });
    var rh = o.rh || 26, tw = cw.reduce(function (s, v) { return s + v; }, 0), cx = [], acc = x;
    cw.forEach(function (w) { cx.push(acc + w / 2); acc += w; });
    var firstOut = o.cols.findIndex(function (c) { return c.out; });
    o.cols.forEach(function (c, j) { etext(g, cx[j], y + 18, c.h, c.warn ? 'tvw' : 'th', 'middle'); });
    add(g, 'line', { class: 'tsep', x1: x, y1: y + 27, x2: x + tw, y2: y + 27 });
    var y0 = y + 30;
    if (o.mark != null && o.mark >= 0 && o.mark < o.rows.length) add(g, 'rect', { class: 'trow', x: x + 1, y: y0 + rh * o.mark, width: tw - 2, height: rh, rx: 4 });
    o.rows.forEach(function (row, r) {
      if (r > 0) add(g, 'line', { class: 'tline', x1: x, y1: y0 + rh * r, x2: x + tw, y2: y0 + rh * r });
      row.forEach(function (v, j) {
        var how = o.show ? o.show(r, j) : 'v', yy = y0 + rh * r + rh * 0.68;
        if (how === 'blank') return;
        if (how === 'ask') { add(g, 'text', { class: 'tvo', x: cx[j], y: yy, 'text-anchor': 'middle' }, '?'); return; }
        add(g, 'text', { class: o.cols[j].warnAt && o.cols[j].warnAt(r) ? 'tvw' : o.cols[j].out ? 'tvo' : 'tv', x: cx[j], y: yy, 'text-anchor': 'middle' }, String(v));
      });
    });
    if (firstOut > 0) add(g, 'line', { class: 'tsep', x1: cx[firstOut] - cw[firstOut] / 2, y1: y + 4, x2: cx[firstOut] - cw[firstOut] / 2, y2: y0 + rh * o.rows.length });
    return { w: tw, h: 30 + rh * o.rows.length };
  }
  function patterns(n) { var out = []; for (var m = 0; m < (1 << n); m++) { var e = []; for (var k = 0; k < n; k++) e.push((m >> (n - 1 - k)) & 1); out.push(e); } return out; }
  function rowOf(names) { var m = 0; names.forEach(function (nm) { m = m * 2 + (inp[nm] ? 1 : 0); }); return m; }
  function envOf(names, bits) { var e = {}; names.forEach(function (nm, k) { e[nm] = bits[k]; }); return e; }
  // A standard table: inputs `names`, outputs from f(env) -> {out: value}. hideOut: the ask.
  function stdTable(g, x, y, names, outs, f, hideOut, extra) {
    var pats = patterns(names.length), mark = rowOf(names), fillVisit = S().fill === 'visit';
    var cols = names.map(function (nm) { return { h: nm }; }).concat(outs.map(function (o) { return { h: o, out: true }; }));
    var rows = pats.map(function (b) { var e = envOf(names, b), r = f(e); return b.concat(outs.map(function (o) { return r[o]; })); });
    if (extra) { extra.cols.forEach(function (c) { cols.push(c); }); rows.forEach(function (r, i) { extra.vals(i, pats[i]).forEach(function (v) { r.push(v); }); }); }
    return table(g, x, y, { cols: cols, rows: rows, mark: mark, rh: o_rh(names.length), show: function (r, j) {
      if (j < names.length) return 'v';
      if (hideOut) return r === mark ? 'ask' : 'blank';
      if (fillVisit && !visited[r]) return 'blank';
      return 'v';
    } });
  }
  function o_rh(n) { return n >= 3 ? 25 : 28; }
  function tableWidth(heads) { return heads.reduce(function (s, h) { return s + Math.max(30, String(plain(h)).length * 10.5 + 12); }, 0); }

  // ================= a rung of contacts =================
  function rsz(nd) {
    if (nd.t === 'and') { var w = 0, h = 0; nd.k.forEach(function (k) { var z = rsz(k); w += z.w; h = Math.max(h, z.h); }); return { w: w, h: h }; }
    if (nd.t === 'or') { var w2 = 0, h2 = 0; nd.k.forEach(function (k) { var z = rsz(k); w2 = Math.max(w2, z.w); h2 += z.h; }); return { w: w2 + 2 * PAD, h: h2 }; }
    if (nd.t === 'c') return { w: 46, h: RH };
    if (nd.t === 'v' || (nd.t === 'not' && nd.a.t === 'v')) return { w: CW, h: RH };
    throw new Error('a rung cannot hold a bar over a group: write it with De Morgan first');
  }
  function rlay(R, nd, x, y, w, a, b) {
    if (nd.t === 'and') {
      var zs = nd.k.map(rsz), tot = zs.reduce(function (s, z) { return s + z.w; }, 0), extra = (w - tot) / nd.k.length, cx = x, prev = a;
      nd.k.forEach(function (k, i) { var nxt = i === nd.k.length - 1 ? b : R.n++, ww = zs[i].w + extra; rlay(R, k, cx, y, ww, prev, nxt); cx += ww; prev = nxt; });
      return;
    }
    if (nd.t === 'or') {
      var yy = y, last = y;
      nd.k.forEach(function (k, i) {
        R.wires.push({ n: a, d: [x, yy, x + PAD, yy] });
        R.wires.push({ n: b, d: [x + w - PAD, yy, x + w, yy] });
        rlay(R, k, x + PAD, yy, w - 2 * PAD, a, b);
        if (i < nd.k.length - 1) { R.dots.push({ n: a, x: x, y: yy }); R.dots.push({ n: b, x: x + w, y: yy }); }
        last = yy;
        yy += rsz(k).h;
      });
      R.wires.push({ n: a, d: [x, y, x, last] });
      R.wires.push({ n: b, d: [x + w, y, x + w, last] });
      return;
    }
    var mid = x + w / 2;
    if (nd.t === 'c') {
      if (nd.v === 1) { R.wires.push({ n: a, d: [x, y, mid, y] }); R.wires.push({ n: b, d: [mid, y, x + w, y] }); R.edges.push([a, b, true]); }
      else { R.wires.push({ n: a, d: [x, y, mid - 12, y] }); R.wires.push({ n: b, d: [mid + 12, y, x + w, y] }); R.edges.push([a, b, false]); R.gaps.push({ x: mid, y: y, a: a, b: b }); }
      return;
    }
    var nc = nd.t === 'not', name = nc ? nd.a.n : nd.n;
    R.wires.push({ n: a, d: [x, y, mid - 18, y] });
    R.wires.push({ n: b, d: [mid + 18, y, x + w, y] });
    R.contacts.push({ name: name, nc: nc, xa: mid - 18, xb: mid + 18, y: y, a: a, b: b });
  }
  // Draws the rung at (x0, y) (y is the main line). Returns {w, h, out, contacts}.
  function rung(L, src, x0, y, hide, o) {
    o = o || {};
    if (src === 'twoway') return twoway(L, x0, y, hide, o);
    var nd = parseE(src), z = rsz(nd), R = { n: 2, wires: [], dots: [], contacts: [], edges: [], gaps: [] };
    var nx = x0 + 18, lampX = o.lampX || nx + z.w + 40;
    rlay(R, nd, nx, y, z.w, 0, 1);
    R.contacts.forEach(function (c) { var closed = c.nc ? !inp[c.name] : !!inp[c.name]; R.edges.push([c.a, c.b, closed]); });
    var live = {}, q = [0];
    live[0] = true;
    while (q.length) { var u = q.shift(); R.edges.forEach(function (e) { if (!e[2]) return; var v = e[0] === u ? e[1] : e[1] === u ? e[0] : null; if (v != null && !live[v]) { live[v] = true; q.push(v); } }); }
    var lit = function (n) { return !hide && live[n] ? 1 : 0; };
    var yb = y + z.h - RH;
    add(L.w, 'line', { class: 'rail', x1: x0, y1: y - 30, x2: x0, y2: yb + 26 });
    add(L.t, 'text', { class: 'ta', x: x0, y: yb + 46, 'text-anchor': 'middle' }, 'supply');
    wire(L, [x0, y, nx, y], hide ? 0 : 1);
    R.wires.forEach(function (wv) { wire(L, wv.d, lit(wv.n)); });
    R.dots.forEach(function (d) { dot(L, d.x, d.y, lit(d.n)); });
    R.gaps.forEach(function (gp) {
      add(L.g, 'circle', { class: 'term', cx: r1(gp.x - 12), cy: gp.y, r: 3 });
      add(L.g, 'circle', { class: 'term', cx: r1(gp.x + 12), cy: gp.y, r: 3 });
    });
    R.contacts.forEach(function (c) {
      var on = !!inp[c.name], closed = c.nc ? !on : on, cls = lit(c.a) ? 'w1' : 'w0', mid = (c.xa + c.xb) / 2;
      if (c.nc) add(L.w, 'line', { class: lit(c.b) ? 'w1' : 'w0', x1: c.xb, y1: c.y, x2: c.xb, y2: c.y - 13 });
      var tip = c.nc ? (closed ? [c.xb + 5, c.y - 14] : [c.xb - 5, c.y - 25]) : (closed ? [c.xb, c.y] : [c.xb - 3, c.y - 17]);
      add(L.w, 'line', { class: cls, x1: c.xa, y1: c.y, x2: tip[0], y2: tip[1] });
      add(L.g, 'circle', { class: 'term', cx: c.xa, cy: c.y, r: 3 });
      add(L.g, 'circle', { class: 'term', cx: c.xb, cy: c.y, r: 3 });
      etext(L.t, mid, c.y - 31, c.name + (c.nc ? "'" : ''), 'exb', 'middle');
      if (o.names && o.names[c.name]) add(L.t, 'text', { class: 'ta', x: mid, y: c.y + 24, 'text-anchor': 'middle' }, o.names[c.name]);
      hit(L, c.xa - 10, c.y - 50, c.xb - c.xa + 20, 62, (c.nc ? 'Normally closed' : 'Normally open') + ' contact of ' + c.name + ', ' + c.name + ' now ' + (on ? 1 : 0), function () { flip(c.name); });
    });
    var y1 = live[1] && !hide ? 1 : hide ? null : 0;
    wire(L, [nx + z.w, y, lampX - 16, y], lit(1));
    lamp(L, lampX, y, y1, o.out || 'Y');
    wire(L, [lampX + 16, y, lampX + 34, y], 0);
    add(L.w, 'line', { class: 'rail0', x1: lampX + 34, y1: y - 30, x2: lampX + 34, y2: yb + 26 });
    add(L.t, 'text', { class: 'ta', x: lampX + 34, y: yb + 46, 'text-anchor': 'middle' }, '0 V');
    if (o.note) { if (o.note === '?') askTag(L.t, (x0 + lampX + 34) / 2, yb + 40, 110, '? contacts', 28); else add(L.t, 'text', { class: 'ta', x: (x0 + lampX + 34) / 2, y: yb + 46, 'text-anchor': 'middle' }, o.note); }
    return { w: lampX + 40 - x0, h: z.h - RH + 80, out: live[1] ? 1 : 0, contacts: R.contacts.length };
  }
  function twoway(L, x0, y, hide, o) {
    var a = inp.A ? 1 : 0, b = inp.B ? 1 : 0, yT = y - 26, yB = y + 26, s1 = x0 + 60, s2 = x0 + 220, lampX = o.lampX || x0 + 280;
    var on = a === b ? 1 : 0, L1 = a ? 1 : 0, L2 = a ? 0 : 1;
    var lt = function (v) { return hide ? 0 : v; };
    add(L.w, 'line', { class: 'rail', x1: x0, y1: y - 46, x2: x0, y2: y + 46 });
    add(L.t, 'text', { class: 'ta', x: x0, y: y + 66, 'text-anchor': 'middle' }, 'supply');
    wire(L, [x0, y, s1, y], hide ? 0 : 1);
    wire(L, [s1 + 34, yT, s2 - 34, yT], lt(L1));
    wire(L, [s1 + 34, yB, s2 - 34, yB], lt(L2));
    add(L.t, 'text', { class: 'ta', x: (s1 + s2) / 2, y: yT - 8, 'text-anchor': 'middle' }, 'L1');
    add(L.t, 'text', { class: 'ta', x: (s1 + s2) / 2, y: yB + 22, 'text-anchor': 'middle' }, 'L2');
    add(L.w, 'line', { class: hide ? 'w0' : 'w1', x1: s1, y1: y, x2: s1 + 34, y2: a ? yT : yB });
    var live2 = a ? L1 : L2;
    add(L.w, 'line', { class: lt(b ? L1 : L2) ? 'w1' : 'w0', x1: s2, y1: y, x2: s2 - 34, y2: b ? yT : yB });
    [[s1, y], [s1 + 34, yT], [s1 + 34, yB], [s2, y], [s2 - 34, yT], [s2 - 34, yB]].forEach(function (p) { add(L.g, 'circle', { class: 'term', cx: p[0], cy: p[1], r: 3 }); });
    add(L.t, 'text', { class: 'exb', x: s1, y: yT - 14, 'text-anchor': 'middle' }, 'A');
    add(L.t, 'text', { class: 'exb', x: s2, y: yT - 14, 'text-anchor': 'middle' }, 'B');
    hit(L, s1 - 20, yT - 34, 64, 90, 'Two-way switch A, now ' + a, function () { flip('A'); });
    hit(L, s2 - 44, yT - 34, 64, 90, 'Two-way switch B, now ' + b, function () { flip('B'); });
    wire(L, [s2, y, lampX - 16, y], lt(on));
    lamp(L, lampX, y, hide ? null : on, o.out || 'Y');
    wire(L, [lampX + 16, y, lampX + 34, y], 0);
    add(L.w, 'line', { class: 'rail0', x1: lampX + 34, y1: y - 46, x2: lampX + 34, y2: y + 46 });
    add(L.t, 'text', { class: 'ta', x: lampX + 34, y: y + 66, 'text-anchor': 'middle' }, '0 V');
    void live2;
    return { w: lampX + 40 - x0, h: 150, out: on, contacts: 2 };
  }

  // ================= gate circuits =================
  // Each: ins (input names, in order), outs, f(env) -> every net, draw(L, net values, hide, o) -> {w, h}.
  function V(e, hide, n) { return hide ? null : e[n]; }
  var CIRC = {};
  CIRC.gate = function (t) {
    var one = t === 'not' || t === 'buf';
    return {
      ins: one ? ['A'] : ['A', 'B'], outs: ['Y'],
      f: function (e) { return { Y: G(t, one ? [e.A] : [e.A, e.B]) }; },
      draw: function (L, e, hide, o) {
        var term = o && o.term, ck = term ? { kind: 'term' } : {};
        var y0 = term ? 0 : 20, gt;
        if (one) { var pa = chip(L, 'A', 26, y0 + 60, e.A, ck); gt = gate(L, t, 150, y0 + 40, 1); wire(L, [pa[0], pa[1], gt.i[0][0], gt.i[0][1]], e.A); }
        else {
          var p1 = chip(L, 'A', 26, y0 + (term ? 30 : 30), e.A, ck), p2 = chip(L, 'B', 26, y0 + (term ? 90 : 110), e.B, ck);
          gt = gate(L, t, 150, y0 + (term ? 36 : 46), 2, o && o.invIn ? { invIn: true } : null);
          rt(L, e.A, p1, gt.i[0], 104); rt(L, e.B, p2, gt.i[1], 116);
        }
        wire(L, [gt.o[0], gt.o[1], 274, gt.o[1]], V(e, hide, 'Y'));
        outLab(L, gt, V(e, hide, 'Y'));
        lamp(L, 290, gt.o[1], V(e, hide, 'Y'), o && o.noName ? '' : 'Y');
        return { w: 320, h: term ? 110 : y0 + 140 };
      },
    };
  };
  // An inverted-input gate for the pair scene: o.invIn draws circles on its inputs.
  CIRC.gateInv = function (t) {
    var c = CIRC.gate(t);
    return { ins: c.ins, outs: c.outs, f: function (e) { return { Y: G(t, [1 - e.A, 1 - e.B]) }; },
      draw: function (L, e, hide, o) { return c.draw(L, e, hide, { term: o && o.term, invIn: true, noName: o && o.noName }); } };
  };
  CIRC.nandNot = { ins: ['A'], outs: ['Y'], f: function (e) { return { Y: G('nand', [e.A, e.A]) }; },
    draw: function (L, e, hide) {
      var pa = chip(L, 'A', 26, 80, e.A), n = gate(L, 'nand', 150, 56, 2);
      wire(L, [pa[0], pa[1], 104, 80], e.A); dot(L, 104, 80, e.A);
      rt(L, e.A, [104, 80], n.i[0], 104); rt(L, e.A, [104, 80], n.i[1], 104);
      wire(L, [n.o[0], n.o[1], 274, n.o[1]], V(e, hide, 'Y')); outLab(L, n, V(e, hide, 'Y'));
      lamp(L, 290, n.o[1], V(e, hide, 'Y'), 'Y');
      return { w: 320, h: 130 };
    } };
  CIRC.nandAnd = { ins: ['A', 'B'], outs: ['Y'], f: function (e) { var n1 = G('nand', [e.A, e.B]); return { n1: n1, Y: G('nand', [n1, n1]) }; },
    draw: function (L, e, hide) {
      var pa = chip(L, 'A', 26, 44, e.A), pb = chip(L, 'B', 26, 116, e.B), n1 = gate(L, 'nand', 100, 56, 2), n2 = gate(L, 'nand', 196, 56, 2);
      rt(L, e.A, pa, n1.i[0], 70); rt(L, e.B, pb, n1.i[1], 70);
      var v1 = V(e, hide, 'n1');
      wire(L, [n1.o[0], n1.o[1], 176, n1.o[1]], v1); dot(L, 176, n1.o[1], v1); outLab(L, n1, v1);
      rt(L, v1, [176, n1.o[1]], n2.i[0], 176); rt(L, v1, [176, n1.o[1]], n2.i[1], 176);
      wire(L, [n2.o[0], n2.o[1], 284, n2.o[1]], V(e, hide, 'Y')); outLab(L, n2, V(e, hide, 'Y'));
      lamp(L, 300, n2.o[1], V(e, hide, 'Y'), 'Y');
      return { w: 330, h: 140 };
    } };
  function nandOrDraw(L, e, hide, o) {
    o = o || {};
    var term = o.term, ck = term ? { kind: 'term' } : {}, dy = term ? -16 : 0;
    var pa = chip(L, 'A', 26, 40 + dy, e.A, ck), pb = chip(L, 'B', 26, 140 + dy + (term ? -16 : 0), e.B, ck);
    var n1 = gate(L, 'nand', 100, 16 + dy, 2), n2 = gate(L, 'nand', 100, pb[1] - 24, 2), n3 = gate(L, 'nand', 196, (n1.o[1] + n2.o[1]) / 2 - 24, 2);
    [[pa, n1], [pb, n2]].forEach(function (pg) {
      var v = pg[0] === pa ? e.A : e.B;
      wire(L, [pg[0][0], pg[0][1], 80, pg[0][1]], v); dot(L, 80, pg[0][1], v);
      rt(L, v, [80, pg[0][1]], pg[1].i[0], 80); rt(L, v, [80, pg[0][1]], pg[1].i[1], 80);
    });
    var v1 = V(e, hide, 'n1'), v2 = V(e, hide, 'n2'), vy = V(e, hide, 'Y');
    rt(L, v1, n1.o, n3.i[0], 178); rt(L, v2, n2.o, n3.i[1], 178);
    outLab(L, n1, v1); outLab(L, n2, v2);
    etext(L.t, n1.o[0] + 9, n1.o[1] + 22, "A'", 'exb', 'middle');
    etext(L.t, n2.o[0] + 9, n2.o[1] + 22, "B'", 'exb', 'middle');
    return { n3: n3, v: vy, h: n2.o[1] + 40 };
  }
  CIRC.nandOr = { ins: ['A', 'B'], outs: ['Y'], f: function (e) { var n1 = 1 - e.A, n2 = 1 - e.B; return { n1: n1, n2: n2, Y: G('nand', [n1, n2]) }; },
    draw: function (L, e, hide, o) {
      var r = nandOrDraw(L, e, hide, o);
      wire(L, [r.n3.o[0], r.n3.o[1], 284, r.n3.o[1]], r.v); outLab(L, r.n3, r.v);
      lamp(L, 300, r.n3.o[1], r.v, o && o.noName ? '' : 'Y');
      return { w: 330, h: r.h };
    } };
  CIRC.nandNor = { ins: ['A', 'B'], outs: ['Y'], f: function (e) { var n1 = 1 - e.A, n2 = 1 - e.B, n3 = G('nand', [n1, n2]); return { n1: n1, n2: n2, n3: n3, Y: 1 - n3 }; },
    draw: function (L, e, hide) {
      var r = nandOrDraw(L, e, hide), v3 = V(e, hide, 'n3'), x4 = 290, n4y = r.n3.o[1];
      var n4 = gate(L, 'nand', x4, n4y - 24, 2);
      wire(L, [r.n3.o[0], n4y, 272, n4y], v3); dot(L, 272, n4y, v3); outLab(L, r.n3, v3);
      rt(L, v3, [272, n4y], n4.i[0], 272); rt(L, v3, [272, n4y], n4.i[1], 272);
      wire(L, [n4.o[0], n4.o[1], 358, n4.o[1]], V(e, hide, 'Y')); outLab(L, n4, V(e, hide, 'Y'));
      lamp(L, 374, n4.o[1], V(e, hide, 'Y'), 'Y');
      return { w: 400, h: r.h };
    } };
  CIRC.half = { ins: ['A', 'B'], outs: ['C', 'S'], f: function (e) { return { S: e.A ^ e.B, C: e.A & e.B }; },
    draw: function (L, e, hide) {
      var pa = chip(L, 'A', 26, 50, e.A), pb = chip(L, 'B', 26, 150, e.B), x1 = gate(L, 'xor', 170, 26, 2), a1 = gate(L, 'and', 170, 126, 2);
      wire(L, [pa[0], 50, 100, 50], e.A); dot(L, 100, 50, e.A); rt(L, e.A, [100, 50], x1.i[0], 100); rt(L, e.A, [100, 50], a1.i[0], 100);
      wire(L, [pb[0], 150, 124, 150], e.B); dot(L, 124, 150, e.B); rt(L, e.B, [124, 150], x1.i[1], 124); rt(L, e.B, [124, 150], a1.i[1], 124);
      var s = V(e, hide, 'S'), c = V(e, hide, 'C');
      wire(L, [x1.o[0], x1.o[1], 284, x1.o[1]], s); outLab(L, x1, s); lamp(L, 300, x1.o[1], s, 'S', { sub: hide ? '' : 'sum' });
      wire(L, [a1.o[0], a1.o[1], 284, a1.o[1]], c); outLab(L, a1, c); lamp(L, 300, a1.o[1], c, 'C', { sub: hide ? '' : 'carry' });
      return { w: 370, h: 180 };
    } };
  CIRC.full = { ins: ['A', 'B', 'Cin'], outs: ['Cout', 'S'],
    f: function (e) { var s1 = e.A ^ e.B, c1 = e.A & e.B, c2 = s1 & e.Cin; return { s1: s1, c1: c1, c2: c2, S: s1 ^ e.Cin, Cout: c1 | c2 }; },
    draw: function (L, e, hide, o) {
      var Y = 22;
      var pc = chip(L, 'Cin', 26, Y + 34, e.Cin), pa = chip(L, 'A', 26, Y + 116, e.A), pb = chip(L, 'B', 26, Y + 204, e.B);
      var x1 = gate(L, 'xor', 84, Y + 100, 2), a1 = gate(L, 'and', 84, Y + 172, 2), x2 = gate(L, 'xor', 184, Y + 18, 2), a2 = gate(L, 'and', 184, Y + 84, 2), or = gate(L, 'or', 264, Y + 150, 2);
      wire(L, [pa[0], pa[1], x1.i[0][0], x1.i[0][1]], e.A); dot(L, 62, pa[1], e.A); rt(L, e.A, [62, pa[1]], a1.i[0], 62);
      wire(L, [pb[0], pb[1], a1.i[1][0], a1.i[1][1]], e.B); dot(L, 72, pb[1], e.B); rt(L, e.B, [72, pb[1]], x1.i[1], 72);
      wire(L, [pc[0], pc[1], x2.i[0][0], x2.i[0][1]], e.Cin); dot(L, 154, pc[1], e.Cin); rt(L, e.Cin, [154, pc[1]], a2.i[0], 154);
      var s1 = V(e, hide, 's1'), c1 = V(e, hide, 'c1'), c2 = V(e, hide, 'c2'), s = V(e, hide, 'S'), co = V(e, hide, 'Cout');
      wire(L, [x1.o[0], x1.o[1], 166, x1.o[1]], s1); dot(L, 166, x1.o[1], s1); outLab(L, x1, s1);
      rt(L, s1, [166, x1.o[1]], x2.i[1], 166); rt(L, s1, [166, x1.o[1]], a2.i[1], 166);
      rt(L, c2, a2.o, or.i[0], 249); outLab(L, a2, c2);
      rt(L, c1, a1.o, or.i[1], 254); outLab(L, a1, c1);
      wire(L, [x2.o[0], x2.o[1], 328, x2.o[1]], s); outLab(L, x2, s); lamp(L, 344, x2.o[1], s, 'S');
      wire(L, [or.o[0], or.o[1], 328, or.o[1]], co); outLab(L, or, co); lamp(L, 344, or.o[1], co, 'Cout');
      if (o && o.halves) {
        add(L.p, 'rect', { class: 'half', x: 74, y: Y + 90, width: 70, height: 140, rx: 8 });
        add(L.p, 'rect', { class: 'half', x: 174, y: Y + 8, width: 70, height: 134, rx: 8 });
        add(L.t, 'text', { class: 'ta', x: 109, y: Y + 252, 'text-anchor': 'middle' }, 'half adder');
        add(L.t, 'text', { class: 'ta', x: 209, y: Y + 0, 'text-anchor': 'middle' }, 'half adder');
      }
      return { w: 370, h: Y + (o && o.halves ? 262 : 232) };
    } };
  CIRC.vote = { ins: ['A', 'B', 'C'], outs: ['T'],
    f: function (e) { var ab = e.A & e.B, bc = e.B & e.C, ac = e.A & e.C; return { ab: ab, bc: bc, ac: ac, T: ab | bc | ac }; },
    draw: function (L, e, hide, o) {
      var pa = chip(L, 'A', 26, 40, e.A), pb = chip(L, 'B', 26, 112, e.B), pc = chip(L, 'C', 26, 184, e.C);
      var g1 = gate(L, 'and', 110, 24, 2), g2 = gate(L, 'and', 110, 88, 2), g3 = gate(L, 'and', 110, 152, 2), or = gate(L, 'or', 210, 82, 3);
      wire(L, [pa[0], pa[1], g1.i[0][0], g1.i[0][1]], e.A); dot(L, 60, 40, e.A); rt(L, e.A, [60, 40], g3.i[0], 60);
      wire(L, [pb[0], pb[1], 72, pb[1]], e.B); dot(L, 72, 112, e.B); rt(L, e.B, [72, 112], g1.i[1], 72); rt(L, e.B, [72, 112], g2.i[0], 72);
      wire(L, [pc[0], pc[1], g3.i[1][0], g3.i[1][1]], e.C); dot(L, 84, 184, e.C); rt(L, e.C, [84, 184], g2.i[1], 84);
      var ab = V(e, hide, 'ab'), bc = V(e, hide, 'bc'), ac = V(e, hide, 'ac'), T = V(e, hide, 'T');
      rt(L, ab, g1.o, or.i[0], 185); outLab(L, g1, ab);
      wire(L, [g2.o[0], g2.o[1], or.i[1][0], or.i[1][1]], bc); outLab(L, g2, bc);
      rt(L, ac, g3.o, or.i[2], 185); outLab(L, g3, ac);
      wire(L, [or.o[0], or.o[1], 284, or.o[1]], T); outLab(L, or, T);
      lamp(L, 300, or.o[1], T, o && o.out || 'T');
      if (o && o.count) { if (S().ask === 'count' && card.asking()) askTag(L.t, 250, 190, 90, '? gates'); else add(L.t, 'text', { class: 'ta', x: 250, y: 196, 'text-anchor': 'middle' }, '4 gates'); }
      return { w: 330, h: 206 };
    } };
  CIRC.decoder = { ins: ['A', 'B'], outs: ['0', '1', '2', '3'],
    f: function (e) { var r = { nA: 1 - e.A, nB: 1 - e.B }; for (var k = 0; k < 4; k++) r[String(k)] = (e.A * 2 + e.B) === k ? 1 : 0; return r; },
    draw: function (L, e, hide) {
      var pa = chip(L, 'A', 26, 36, e.A), pb = chip(L, 'B', 26, 116, e.B), nA = gate(L, 'not', 60, 50, 1), nB = gate(L, 'not', 60, 130, 1);
      var X = { nA: 130, A: 144, nB: 158, B: 172 }, val = { A: e.A, B: e.B, nA: 1 - e.A, nB: 1 - e.B };
      wire(L, [pa[0], 36, X.A, 36], e.A); dot(L, 52, 36, e.A); rt(L, e.A, [52, 36], nA.i[0], 52);
      wire(L, [pb[0], 116, X.B, 116], e.B); dot(L, 52, 116, e.B); rt(L, e.B, [52, 116], nB.i[0], 52);
      wire(L, [nA.o[0], nA.o[1], X.nA, nA.o[1]], val.nA); outLab(L, nA, val.nA);
      wire(L, [nB.o[0], nB.o[1], X.nB, nB.o[1]], val.nB); outLab(L, nB, val.nB);
      var tops = { A: 36, B: 116, nA: nA.o[1], nB: nB.o[1] }, low = {};
      var feeds = [['nA', 'nB'], ['nA', 'B'], ['A', 'nB'], ['A', 'B']], ands = [];
      feeds.forEach(function (f, k) {
        var g = gate(L, 'and', 210, 166 + 52 * k, 2);
        ands.push(g);
        f.forEach(function (rn, j) { low[rn] = Math.max(low[rn] || 0, g.i[j][1]); });
      });
      Object.keys(X).forEach(function (rn) { wire(L, [X[rn], tops[rn], X[rn], low[rn]], val[rn]); });
      feeds.forEach(function (f, k) {
        f.forEach(function (rn, j) {
          var p = ands[k].i[j];
          wire(L, [X[rn], p[1], p[0], p[1]], val[rn]);
          if (p[1] < low[rn] - 0.1) dot(L, X[rn], p[1], val[rn]);
        });
        var v = V(e, hide, String(k));
        wire(L, [ands[k].o[0], ands[k].o[1], 274, ands[k].o[1]], v); outLab(L, ands[k], v);
        lamp(L, 290, ands[k].o[1], v, String(k), { nameAt: 'right' });
      });
      return { w: 330, h: 166 + 52 * 3 + 60 };
    } };
  CIRC.encoder = { ins: ['I0', 'I1', 'I2', 'I3'], outs: ['Y1', 'Y0'], label: { I0: '0', I1: '1', I2: '2', I3: '3' },
    f: function (e) { return { Y1: e.I2 | e.I3, Y0: e.I1 | e.I3 }; },
    draw: function (L, e, hide) {
      var p = [0, 1, 2, 3].map(function (k) { return chip(L, 'I' + k, 26, 36 + 60 * k, e['I' + k], { label: String(k) }); });
      var o1 = gate(L, 'or', 200, 50, 2), o0 = gate(L, 'or', 200, 150, 2);
      wire(L, [p[0][0], p[0][1], 70, p[0][1]], e.I0);
      add(L.g, 'circle', { class: 'term', cx: 74, cy: p[0][1], r: 4 });
      add(L.t, 'text', { class: 'ta', x: 86, y: p[0][1] + 6 }, 'needs no gate');
      wire(L, [p[1][0], p[1][1], 110, p[1][1], 110, o0.i[0][1], o0.i[0][0], o0.i[0][1]], e.I1);
      wire(L, [p[2][0], p[2][1], 124, p[2][1], 124, o1.i[0][1], o1.i[0][0], o1.i[0][1]], e.I2);
      wire(L, [p[3][0], p[3][1], 138, p[3][1], 138, o1.i[1][1], o1.i[1][0], o1.i[1][1]], e.I3);
      wire(L, [138, o0.i[1][1], o0.i[1][0], o0.i[1][1]], e.I3); dot(L, 138, o0.i[1][1], e.I3);
      var y1 = V(e, hide, 'Y1'), y0 = V(e, hide, 'Y0');
      wire(L, [o1.o[0], o1.o[1], 274, o1.o[1]], y1); outLab(L, o1, y1); lamp(L, 290, o1.o[1], y1, 'Y1');
      wire(L, [o0.o[0], o0.o[1], 274, o0.o[1]], y0); outLab(L, o0, y0); lamp(L, 290, o0.o[1], y0, 'Y0');
      var ons = [0, 1, 2, 3].filter(function (k) { return e['I' + k]; });
      if (!hide && ons.length === 1) add(L.t, 'text', { class: 'tb', x: 290, y: 232, 'text-anchor': 'middle' }, 'reads ' + e.Y1 + e.Y0 + ', which is ' + (e.Y1 * 2 + e.Y0));
      return { w: 340, h: 260 };
    } };
  function decoderBox(L, e, ps1, ps0, hide) {
    add(L.g, 'rect', { class: 'box', x: 84, y: 262, width: 52, height: 84, rx: 3 });
    add(L.t, 'text', { class: 'ta', x: 110, y: 254, 'text-anchor': 'middle' }, 'decoder');
    rt(L, e.S1, ps1, [84, 284], 64);
    rt(L, e.S0, ps0, [84, 318], 64);
    var sel = e.S1 * 2 + e.S0, outs = [];
    for (var k = 0; k < 4; k++) {
      var yo = 272 + 20 * k;
      add(L.t, 'text', { class: 'tm', x: 130, y: yo + 6, 'text-anchor': 'end' }, String(k));
      outs.push({ y: yo, v: hide ? null : sel === k ? 1 : 0 });
    }
    return outs;
  }
  CIRC.mux = { ins: ['D0', 'D1', 'D2', 'D3', 'S1', 'S0'], outs: ['Y'],
    f: function (e) { var sel = e.S1 * 2 + e.S0; return { sel: sel, Y: e['D' + sel] }; },
    draw: function (L, e, hide, o) {
      var sel = e.S1 * 2 + e.S0, pick = !(o && o.noPick);
      if (o && o.view === 'gates') {
        var pd = [0, 1, 2, 3].map(function (k) { return chip(L, 'D' + k, 26, 40 + 60 * k, e['D' + k]); });
        var ps1 = chip(L, 'S1', 26, 284, e.S1), ps0 = chip(L, 'S0', 26, 336, e.S0);
        var outs = decoderBox(L, e, ps1, ps0, !pick);
        var or = gate(L, 'or', 270, 90, 4), via = [258, 252, 258, 264];
        [0, 1, 2, 3].forEach(function (k) {
          var g = gate(L, 'and', 200, pd[k][1] - 16, 2), xk = 148 + 10 * k, en = outs[k].v;
          wire(L, [pd[k][0], pd[k][1], g.i[0][0], g.i[0][1]], e['D' + k]);
          wire(L, [136, outs[k].y, xk, outs[k].y, xk, g.i[1][1], g.i[1][0], g.i[1][1]], en);
          var v = hide || !pick ? null : G('and', [e['D' + k], sel === k ? 1 : 0]);
          rt(L, v, g.o, or.i[k], via[k]); outLab(L, g, v);
          if (pick && k === sel) add(L.p, 'path', { class: 'path', d: 'M' + pd[k][0] + ' ' + pd[k][1] + 'H' + g.o[0] + 'V' + g.o[1] + 'H' + via[k] + 'V' + or.i[k][1] + 'H' + (or.o[0] + 4) + 'V' + or.o[1] + 'H336' });
        });
        var vy = V(e, hide, 'Y');
        wire(L, [or.o[0], or.o[1], 336, or.o[1]], vy); outLab(L, or, vy); lamp(L, 352, or.o[1], vy, 'Y');
        return { w: 380, h: 360 };
      }
      // The selector view: a box with a blade from the chosen input to the output.
      var pdk = [0, 1, 2, 3].map(function (k) { return chip(L, 'D' + k, 26, 46 + 56 * k, e['D' + k]); });
      add(L.p, 'rect', { class: 'box', x: 100, y: 22, width: 190, height: 228, rx: 4 });
      add(L.t, 'text', { class: 'ta', x: 112, y: 242 }, 'multiplexer');
      var px = 250, py = 130;
      pdk.forEach(function (p, k) {
        wire(L, [p[0], p[1], 140, p[1]], e['D' + k]);
        add(L.g, 'circle', { class: 'term', cx: 144, cy: p[1], r: 4 });
        add(L.t, 'text', { class: 'tm', x: 124, y: p[1] - 8, 'text-anchor': 'middle' }, String(k));
      });
      var vy2 = V(e, hide, 'Y');
      if (pick) {
        add(L.p, 'path', { class: 'path', d: 'M' + pdk[sel][0] + ' ' + pdk[sel][1] + 'H148L' + px + ' ' + py + 'H320' });
        add(L.w, 'line', { class: hide ? 'w0' : e['D' + sel] ? 'w1' : 'w0', x1: 148, y1: pdk[sel][1], x2: px, y2: py });
      }
      add(L.g, 'circle', { class: 'term', cx: px, cy: py, r: 5 });
      wire(L, [px + 5, py, 330, py], vy2); vlab(L, px + 16, py - 8, vy2);
      lamp(L, 346, py, vy2, 'Y');
      var s1 = chip(L, 'S1', 176, 300, e.S1, { nameAt: 'left' }), s0 = chip(L, 'S0', 256, 300, e.S0, { nameAt: 'left' });
      wire(L, [176, 284, 176, 250], e.S1); wire(L, [256, 284, 256, 250], e.S0);
      void s1; void s0;
      if (pick) add(L.t, 'text', { class: 'tb', x: 200, y: 352, 'text-anchor': 'middle' }, 'select ' + e.S1 + e.S0 + ' is ' + sel + ': D' + sel + ' gets through');
      else askTag(L.t, 200, 346, 150, 'picks ?');
      return { w: 380, h: 364 };
    } };
  CIRC.demux = { ins: ['D', 'S1', 'S0'], outs: ['0', '1', '2', '3'],
    f: function (e) { var sel = e.S1 * 2 + e.S0, r = { sel: sel }; for (var k = 0; k < 4; k++) r[String(k)] = sel === k ? e.D : 0; return r; },
    draw: function (L, e, hide, o) {
      var sel = e.S1 * 2 + e.S0, pick = !(o && o.noPick);
      var pd = chip(L, 'D', 26, 36, e.D), ps1 = chip(L, 'S1', 26, 284, e.S1), ps0 = chip(L, 'S0', 26, 336, e.S0);
      var outs = decoderBox(L, e, ps1, ps0, !pick), gs = [];
      for (var k = 0; k < 4; k++) gs.push(gate(L, 'and', 200, 20 + 60 * k, 2));
      wire(L, [pd[0], 36, gs[0].i[0][0], 36], e.D);
      wire(L, [60, 36, 60, gs[3].i[0][1]], e.D); dot(L, 60, 36, e.D);
      gs.forEach(function (g, k) {
        if (k > 0) { wire(L, [60, g.i[0][1], g.i[0][0], g.i[0][1]], e.D); if (k < 3) dot(L, 60, g.i[0][1], e.D); }
        var xk = 148 + 10 * k;
        wire(L, [136, outs[k].y, xk, outs[k].y, xk, g.i[1][1], g.i[1][0], g.i[1][1]], outs[k].v);
        var v = V(e, hide || !pick, String(k));
        wire(L, [g.o[0], g.o[1], 264, g.o[1]], v); outLab(L, g, v);
        lamp(L, 280, g.o[1], v, String(k), { nameAt: 'right' });
        if (pick && k === sel) add(L.p, 'path', { class: 'path', d: 'M' + pd[0] + ' 36H60V' + g.i[0][1] + 'H' + g.o[0] + 'V' + g.o[1] + 'H264' });
      });
      return { w: 330, h: 360 };
    } };

  // ================= the transistor NAND =================
  function chipScene(Lr, hide) {
    var a = inp.A ? 1 : 0, b = inp.B ? 1 : 0, Y = a && b ? 0 : 1;
    var mid = b ? 0 : a ? Y : null, X = 250;
    var lt = function (v) { return hide ? null : v; };
    var L = Lr;
    add(L.w, 'line', { class: 'rail', x1: 150, y1: 30, x2: 330, y2: 30 });
    add(L.t, 'text', { class: 'ta', x: 142, y: 36, 'text-anchor': 'end' }, 'supply');
    wire(L, [X, 30, X, 46], 1);
    add(L.g, 'rect', { class: 'res', x: X - 10, y: 46, width: 20, height: 44 });
    add(L.t, 'text', { class: 'ta', x: X + 18, y: 74 }, 'resistor');
    wire(L, [X, 90, X, 128], lt(Y));
    wire(L, [X, 110, 330, 110], lt(Y)); dot(L, X, 110, lt(Y));
    vlab(L, 300, 102, lt(Y));
    lamp(L, 346, 110, lt(Y), 'Y');
    function npn(cy, on) {
      add(L.g, 'line', { class: 'tr', x1: X - 14, y1: cy - 14, x2: X - 14, y2: cy + 14 });
      add(L.w, 'line', { class: 'tr', x1: X - 14, y1: cy - 8, x2: X, y2: cy - 22 });
      add(L.w, 'line', { class: 'tr', x1: X - 14, y1: cy + 8, x2: X, y2: cy + 22 });
      add(L.g, 'path', { class: 'arrh', d: 'M' + X + ' ' + (cy + 22) + 'l-9.5 -2.5l5 -6.5z' });
      add(L.t, 'text', { class: 'ta', x: X + 14, y: cy + 6 }, on ? 'on' : 'off');
    }
    var pa = chip(L, 'A', 26, 150, a), pb = chip(L, 'B', 26, 226, b);
    wire(L, [pa[0], 150, X - 14, 150], a);
    wire(L, [pb[0], 226, X - 14, 226], b);
    npn(150, a); npn(226, b);
    wire(L, [X, 172, X, 204], mid == null ? 0 : lt(mid));
    wire(L, [X, 248, X, 270], hide ? null : 0);
    add(L.w, 'line', { class: 'rail0', x1: 150, y1: 270, x2: 330, y2: 270 });
    add(L.t, 'text', { class: 'ta', x: 142, y: 276, 'text-anchor': 'end' }, '0 V');
    return { w: 380, h: 290 };
  }

  // ================= the K-map =================
  function kmCell(nv, r, c, binary) { var rb = nv === 3 ? r : GRAY[r], cb = binary ? c : GRAY[c]; return rb * 4 + cb; }
  function kmRects(nv, ones) {
    var R = nv === 3 ? 2 : 4, out = [], seen = {};
    [1, 2, 4].forEach(function (h) {
      if (h > R) return;
      [1, 2, 4].forEach(function (w) {
        for (var r0 = 0; r0 < (h === R ? 1 : R); r0++) for (var c0 = 0; c0 < (w === 4 ? 1 : 4); c0++) {
          var cells = [], ok = true;
          for (var i = 0; i < h; i++) for (var j = 0; j < w; j++) { var m = kmCell(nv, (r0 + i) % R, (c0 + j) % 4); cells.push(m); if (!ones[m]) ok = false; }
          if (!ok) continue;
          cells.sort(function (p, q) { return p - q; });
          var key = cells.join(',');
          if (!seen[key]) { seen[key] = 1; out.push({ cells: cells }); }
        }
      });
    });
    return out;
  }
  function kmCover(nv, ones) {
    var rects = kmRects(nv, ones);
    var primes = rects.filter(function (g) { return !rects.some(function (h) { return h.cells.length > g.cells.length && g.cells.every(function (c) { return h.cells.indexOf(c) >= 0; }); }); });
    var mins = Object.keys(ones).filter(function (k) { return ones[k]; }).map(Number), chosen = [], covered = {};
    mins.forEach(function (m) {
      var by = primes.filter(function (p) { return p.cells.indexOf(m) >= 0; });
      if (by.length === 1 && chosen.indexOf(by[0]) < 0) chosen.push(by[0]);
    });
    chosen.forEach(function (p) { p.cells.forEach(function (c) { covered[c] = 1; }); });
    var rest = mins.filter(function (m) { return !covered[m]; }), cand = primes.filter(function (p) { return chosen.indexOf(p) < 0; });
    if (rest.length && cand.length <= 20) {
      var best = null;
      for (var mask = 1; mask < (1 << cand.length); mask++) {
        var pick = cand.filter(function (p, k) { return mask & (1 << k); });
        if (best && pick.length > best.length) continue;
        if (!rest.every(function (m) { return pick.some(function (p) { return p.cells.indexOf(m) >= 0; }); })) continue;
        var size = function (l) { return l.reduce(function (s, p) { return s + p.cells.length; }, 0); };
        if (!best || pick.length < best.length || size(pick) > size(best)) best = pick;
      }
      if (best) chosen = chosen.concat(best);
    }
    chosen.sort(function (p, q) { return p.cells[0] - q.cells[0]; });
    return chosen;
  }
  function kmTerm(nv, vars, cells) {
    var t = '';
    for (var v = 0; v < nv; v++) {
      var bit = function (m) { return (m >> (nv - 1 - v)) & 1; }, b0 = bit(cells[0]);
      if (cells.every(function (m) { return bit(m) === b0; })) t += vars[v] + (b0 ? '' : "'");
    }
    return t || '1';
  }
  function kmCells(nv, vars, term) {
    var lits = [], s = String(term).replace(/\s+/g, ''), i = 0;
    while (i < s.length) { var ch = s[i++], neg = false; while (s[i] === "'" || s[i] === '̄') { neg = !neg; i++; } if (vars.indexOf(ch) >= 0) lits.push([vars.indexOf(ch), neg ? 0 : 1]); }
    var out = [];
    for (var m = 0; m < (1 << nv); m++) if (lits.every(function (l) { return ((m >> (nv - 1 - l[0])) & 1) === l[1]; })) out.push(m);
    return out;
  }
  function runs(set, N) {   // contiguous runs of display positions (cyclic), each [start, end, wrapsLeft, wrapsRight]
    var on = []; for (var k = 0; k < N; k++) on.push(set.indexOf(k) >= 0);
    if (on.every(Boolean)) return [[0, N - 1, false, false]];
    var out = [], k2 = 0;
    while (k2 < N) { if (!on[k2]) { k2++; continue; } var st = k2; while (k2 < N && on[k2]) k2++; out.push([st, k2 - 1, false, false]); }
    if (out.length === 2 && out[0][0] === 0 && out[1][1] === N - 1) { out[0][2] = true; out[1][3] = true; }
    return out;
  }
  function kmScene(root, s, ask, words) {
    var vars = String(s.vars || 'ABC').replace(/[^A-Z]/g, '').split(''), nv = vars.length === 4 ? 4 : 3;
    vars = vars.slice(0, nv);
    var outN = s.out || 'Y', binary = s.order === 'binary', R = nv === 3 ? 2 : 4, cs = nv === 3 ? 54 : 46;
    var show = s.show || ['map', 'table'], showT = show.indexOf('table') >= 0 && s.table !== false, showG = show.indexOf('gates') >= 0 && nv === 3, showM = show.indexOf('map') >= 0;
    var ones = kmOnes, mark = rowOf(vars);
    var L = layers(root, 0, 0), x0 = nv === 3 ? 74 : 66, y0 = 60, H = 0;
    var loops = [];
    if (showM) {
      if (!binary && s.loops && ask !== 'expr') {
        if (s.loops === 'auto') loops = kmCover(nv, ones).map(function (g) { return { cells: g.cells, term: kmTerm(nv, vars, g.cells) }; });
        else loops = s.loops.map(function (t) { return { cells: kmCells(nv, vars, t), term: t }; });
      }
      var rv = vars.slice(0, nv - 2).join(''), cvv = vars.slice(nv - 2).join('');
      add(L.t, 'text', { class: 'ta', x: x0 + 2 * cs, y: y0 - 38, 'text-anchor': 'middle' }, cvv);
      add(L.t, 'text', { class: 'ta', x: x0 - 16, y: y0 - 16, 'text-anchor': 'end' }, rv);
      var lab2 = function (v) { return String((v >> 1) & 1) + String(v & 1); };
      for (var c = 0; c < 4; c++) add(L.t, 'text', { class: binary && (c === 1 || c === 2) ? 'tvw' : 'tv', x: x0 + cs * c + cs / 2, y: y0 - 14, 'text-anchor': 'middle' }, lab2(binary ? c : GRAY[c]));
      for (var r = 0; r < R; r++) add(L.t, 'text', { class: 'tv', x: x0 - 16, y: y0 + cs * r + cs / 2 + 6, 'text-anchor': 'end' }, nv === 3 ? String(r) : lab2(GRAY[r]));
      for (r = 0; r < R; r++) for (c = 0; c < 4; c++) {
        var m = kmCell(nv, r, c, binary), isMark = m === mark, cx = x0 + cs * c, cy = y0 + cs * r;
        add(L.p, 'rect', { class: 'cell', x: cx, y: cy, width: cs, height: cs });
        if (isMark) add(L.w, 'rect', { class: 'markbox', x: cx, y: cy, width: cs, height: cs });
        if (isMark && ask === 'cell') askTag(L.t, cx + cs / 2, cy + cs / 2, 30, '?', 30);
        else add(L.t, 'text', { class: ones[m] ? 'c1' : 'c0', x: cx + cs / 2, y: cy + cs / 2 + 7, 'text-anchor': 'middle' }, ones[m] ? '1' : '0');
        (function (mm) {
          var bits = []; for (var v = 0; v < nv; v++) bits.push((mm >> (nv - 1 - v)) & 1);
          hit(L, cx, cy, cs, cs, 'Cell ' + bits.join('') + (s.tap ? ', now ' + (ones[mm] ? 1 : 0) + ': tap to flip it' : ''), function () { tapCell(vars, mm, nv); });
        })(m);
      }
      loops.forEach(function (lp, k) {
        var rows = [], cols = [];
        for (var r2 = 0; r2 < R; r2++) for (var c2 = 0; c2 < 4; c2++) if (lp.cells.indexOf(kmCell(nv, r2, c2)) >= 0) { if (rows.indexOf(r2) < 0) rows.push(r2); if (cols.indexOf(c2) < 0) cols.push(c2); }
        var inset = 5 + 4 * (k % 4), cls = 'lp' + (k % 4 + 1);
        runs(rows, R).forEach(function (rr) {
          runs(cols, 4).forEach(function (cc) {
            var ov = 6 + 1.5 * (k % 4);   // a loop that wraps runs off the map's edge on that side
            var xa = cc[2] ? x0 - ov : x0 + cs * cc[0] + inset, xb = cc[3] ? x0 + 4 * cs + ov : x0 + cs * (cc[1] + 1) - inset;
            var ya = rr[2] ? y0 - ov : y0 + cs * rr[0] + inset, yb = rr[3] ? y0 + R * cs + ov : y0 + cs * (rr[1] + 1) - inset;
            add(L.w, 'rect', { class: cls, x: r1(xa), y: r1(ya), width: r1(xb - xa), height: r1(yb - ya), rx: 12 });
          });
        });
      });
      var my = y0 + cs * R;
      if (binary) {
        add(L.p, 'rect', { class: 'bad', x: x0 + cs + 4, y: y0 - 30, width: cs * 2 - 8, height: cs * R + 34, rx: 8 });
        add(L.t, 'text', { class: 'tw', x: x0 + 2 * cs, y: my + 26, 'text-anchor': 'middle' }, '01 and 10 differ in two inputs');
        my += 34;
      }
      // The expression: each term in its loop's colour.
      if (s.loops || ask === 'expr') {
        var ey = my + 32, eg = add(L.t, 'g', {});
        if (ask === 'expr') askTag(eg, 0, ey - 6, 110, outN + ' = ?');
        else {
          var xx = 0;
          xx += etext(eg, xx, ey, outN + ' =', 'exb', 'start') + 10;
          loops.forEach(function (lp, k) {
            if (k) xx += etext(eg, xx, ey, '+', 'exb', 'start') + 10;
            if (ask === 'term') { askTag(eg, xx + 14, ey - 6, 28, '?', 28); xx += 38; }
            else xx += etext(eg, xx, ey, lp.term === '1' ? '1' : lp.term, 'exb lt' + (k % 4 + 1), 'start') + 10;
          });
          if (!loops.length) xx += etext(eg, xx, ey, '0', 'exb', 'start');
          var cxm = x0 + 2 * cs, half = xx / 2, lo = 6 + half, hi = (showT ? 556 - 290 : 556) - half;
          eg.setAttribute('transform', 'translate(' + r1(K.clamp(cxm, lo, Math.max(lo, hi)) - half) + ' 0)');
        }
        if (ask === 'expr') eg.setAttribute('transform', 'translate(' + r1(x0 + 2 * cs) + ' 0)');
        my = ey + 14;
      }
      H = Math.max(H, my);
      words.push('A ' + nv + '-input Karnaugh map, columns labelled ' + (binary ? '00, 01, 10, 11 in binary order' : '00, 01, 11, 10') + '. Cells holding 1: ' +
        (Object.keys(ones).filter(function (k) { return ones[k]; }).length || 'none') + '.' + (loops.length && ask !== 'term' ? ' Loops: ' + loops.map(function (l) { return spoken(l.term); }).join(', ') + '.' : ''));
    }
    if (showT) {
      var cols = vars.map(function (v) { return { h: v }; }).concat([{ h: outN, out: true }]);
      var rows = patterns(nv).map(function (b, m) { return b.concat([ones[m] ? 1 : 0]); });
      var showFn = function (r) { return function (rr, j) { if (j < nv) return 'v'; var m = r + rr; if (ask === 'cell' && m === mark) return 'ask'; if (s.fill === 'visit' && !visited[m]) return 'blank'; return 'v'; }; };
      if (nv === 3) {
        var tw = tableWidth(vars.concat([outN]));
        table(L.t, 556 - tw, 14, { cols: cols, rows: rows, mark: mark, rh: 25, show: showFn(0) });
        H = Math.max(H, 14 + 30 + 25 * 8 + 6);
      } else {
        var tw4 = 5 * 26 + 2;
        table(L.t, 556 - 2 * tw4 - 10, 14, { cols: cols, rows: rows.slice(0, 8), mark: mark < 8 ? mark : -1, rh: 24, cw: 26, show: showFn(0) });
        table(L.t, 556 - tw4, 14, { cols: cols, rows: rows.slice(8), mark: mark >= 8 ? mark - 8 : -1, rh: 24, cw: 26, show: showFn(8) });
        H = Math.max(H, 14 + 30 + 24 * 8 + 6);
      }
    }
    if (showG) {
      var gy = showM ? H + 8 : 0, LG = layers(root, 0, gy), e = { A: inp[vars[0]] ? 1 : 0, B: inp[vars[1]] ? 1 : 0, C: inp[vars[2]] ? 1 : 0 };
      var nets = CIRC.vote.f(e); Object.keys(e).forEach(function (k) { nets[k] = e[k]; });
      CIRC.vote.draw(LG, nets, ask === 'out', { out: outN, count: s.count });
      H = Math.max(H, gy + 210);
      words.push('Below, the two-out-of-three vote as three AND gates, AB, BC and AC, and an OR gate' + (ask === 'out' ? '; its output is the question.' : ', giving ' + outN + ' = ' + nets.T + '.'));
    }
    return H;
  }
  function tapCell(vars, m, nv) {
    if (!card || card.asking()) return;
    var s = S();
    for (var v = 0; v < nv; v++) inp[vars[v]] = (m >> (nv - 1 - v)) & 1;
    if (s.tap) kmOnes[m] = kmOnes[m] ? 0 : 1;
    K.reveal(); K.refresh();
  }

  // ================= the 4-bit ripple adder =================
  function adderOf(a, b) {   // bits 8s first -> {s: [..], c: carries into each column from the right: c[k] into column k (0 = 1s)}
    var c = [0], s = [0, 0, 0, 0];
    for (var k = 0; k < 4; k++) { var ai = a[3 - k], bi = b[3 - k], t = ai + bi + c[k]; s[3 - k] = t % 2; c.push(t >= 2 ? 1 : 0); }
    return { s: s, c: c };
  }
  function sval(bits, signed) { var v = 0; bits.forEach(function (x, i) { v += x ? (signed && i === 0 ? -1 : 1) * Math.pow(2, bits.length - 1 - i) : 0; }); return v; }
  function neg(v) { return v < 0 ? '−' + Math.abs(v) : String(v); }
  function adderScene(root, s, ask, words) {
    var L = layers(root, 0, 0), a = A4.a, b = A4.b, r = adderOf(a, b), signed = !!s.signed;
    var hideS = ask === 'sum' || ask === 'out', hideC = hideS || ask === 'carry';
    var xc = function (k) { return 470 - 110 * k; };   // k = 0 is the 1s column
    add(L.t, 'text', { class: 'nm', x: 74, y: 54, 'text-anchor': 'middle' }, 'A');
    add(L.t, 'text', { class: 'nm', x: 74, y: 106, 'text-anchor': 'middle' }, 'B');
    for (var k = 0; k < 4; k++) {
      var x = xc(k), ai = a[3 - k], bi = b[3 - k];
      add(L.t, 'text', { class: 'cv', x: x, y: 20, 'text-anchor': 'middle' }, signed && k === 3 ? '−8' : String(Math.pow(2, k)));
      (function (kk) {
        chip(L, 'A' + kk, x - 16, 48, ai, { nameAt: 'none', label: 'A, the ' + Math.pow(2, kk) + 's bit' });
        chip(L, 'B' + kk, x + 16, 100, bi, { nameAt: 'none', label: 'B, the ' + Math.pow(2, kk) + 's bit' });
      })(k);
      wire(L, [x - 16, 64, x - 16, 136], ai);
      wire(L, [x + 16, 116, x + 16, 136], bi);
      add(L.g, 'rect', { class: 'box', x: x - 40, y: 136, width: 80, height: 60, rx: 4 });
      add(L.t, 'text', { class: 'big', x: x, y: 176, 'text-anchor': 'middle' }, 'Σ');
      var cin = r.c[k], cout = r.c[k + 1];
      if (k === 0) { wire(L, [x + 40, 176, x + 58, 176], 0); add(L.g, 'circle', { class: 'term', cx: x + 62, cy: 176, r: 4 }); add(L.t, 'text', { class: 'tm', x: x + 72, y: 182 }, '0'); }
      var cv = hideC ? null : cout;
      if (k < 3) {
        wire(L, [x - 40, 176, x - 70, 176], cv === null ? 0 : cv);
        if (hideC) askTag(L.t, x - 55, 176, 26, '?', 26); else vlab(L, x - 55, 168, cv, 'middle');
      }
      void cin;
      var sv = hideS ? null : r.s[3 - k];
      wire(L, [x, 196, x, 220], sv === null ? 0 : sv);
      if (hideS) askTag(L.t, x, 236, 36, '?', 32); else chip(L, 'S' + k, x, 236, sv, { kind: 'fixed', nameAt: 'none' });
      if (s.totals && !hideS && !hideC) add(L.t, 'text', { class: 'ta', x: x, y: 274, 'text-anchor': 'middle' }, 'adds to ' + (ai + bi + cin));
    }
    // The last carry out: a fifth bit on the left.
    var c4 = hideC ? null : r.c[4];
    wire(L, [xc(3) - 40, 176, 40, 176, 40, 220], c4 === null ? 0 : c4);
    if (!hideC) vlab(L, 62, 168, c4, 'middle');
    if (s.fifth === 'drop') add(L.p, 'rect', { class: 'ghost', x: 18, y: 214, width: 44, height: 44, rx: 8 });
    if (hideS) askTag(L.t, 40, 236, 36, '?', 32); else chip(L, 'C4', 40, 236, c4, { kind: 'fixed', nameAt: 'none' });
    add(L.t, 'text', { class: 'ta', x: 40, y: 278, 'text-anchor': 'middle' }, s.fifth === 'drop' ? 'dropped' : 'carry out');
    add(L.t, 'text', { class: 'tb', x: 552, y: 54, 'text-anchor': 'end' }, '= ' + neg(sval(a, signed)));
    add(L.t, 'text', { class: 'tb', x: 552, y: 106, 'text-anchor': 'end' }, '= ' + neg(sval(b, signed)));
    var sumBits = s.fifth === 'drop' || signed ? r.s : [r.c[4]].concat(r.s);
    if (hideS) askTag(L.t, 532, 236, 46, '?', 30);
    else add(L.t, 'text', { class: 'tb', x: 552, y: 242, 'text-anchor': 'end' }, '= ' + neg(sval(sumBits, signed && s.fifth !== 'show')));
    words.push('A 4-bit ripple adder: A is ' + a.join('') + ', B is ' + b.join('') + '. Four full adders, the 1s column on the right, each passing its carry to the left.' +
      (hideS ? ' The sum is the question.' : ' Sum ' + r.s.join('') + (r.c[4] ? ', with a carry out' + (s.fifth === 'drop' ? ' that is dropped' : '') : '') + '.'));
    return 286;
  }

  // ================= what the step shows =================
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function tapsLive() { return !!card && !card.asking() && S().taps !== false; }
  function flip(name) {
    if (!tapsLive()) return;
    var s = S();
    if (s.scene === 'encoder') { var was = inp[name]; ['I0', 'I1', 'I2', 'I3'].forEach(function (n) { inp[n] = 0; }); inp[name] = was ? 0 : 1; }
    else if (/^[AB][0-3]$/.test(name) && s.scene === 'adder') { var arr = name[0] === 'A' ? A4.a : A4.b, k = +name[1]; arr[3 - k] = 1 - arr[3 - k]; }
    else inp[name] = inp[name] ? 0 : 1;
    K.reveal(); K.refresh();
  }
  function sceneOf(s) { return s.scene || 'rung'; }
  function circOf(s) {
    var sc = sceneOf(s);
    if (sc === 'gate') return CIRC.gate((cGate && cGate.get()) || s.gate || 'and');
    if (sc === 'nand') { var b = (cBuild && cBuild.get()) || s.build || 'not'; return b === 'and' ? CIRC.nandAnd : b === 'or' ? CIRC.nandOr : b === 'nor' ? CIRC.nandNor : CIRC.nandNot; }
    return CIRC[sc] || null;
  }
  function pairCirc(spec) {
    spec = String(spec);
    var m = /^gate:([a-z]+)(~?)$/.exec(spec);
    if (m) {
      var c = m[2] ? CIRC.gateInv(m[1]) : CIRC.gate(m[1]);
      var ex = { nand: 'NOT(A·B)', nor: 'NOT(A + B)', and: 'A·B', or: 'A + B', xor: 'A XOR B', xnor: 'A XNOR B' }[m[1]];
      if (m[2]) ex = { nand: "NOT(A'·B')", nor: "NOT(A' + B')", and: "A'·B'", or: "A' + B'", xor: "A' XOR B'", xnor: "A' XNOR B'" }[m[1]];
      return { kind: 'gates', c: c, expr: ex, n: 1, unit: 'gate', vars: ['A', 'B'] };
    }
    if (spec === 'nand-or') return { kind: 'gates', c: CIRC.nandOr, expr: "NOT(A'·B')", n: 3, unit: 'NAND', vars: ['A', 'B'] };
    var nd = parseE(spec);
    return { kind: 'rung', src: spec, nd: nd, expr: rhs(spec), n: contactsE(nd), unit: 'contact', vars: Object.keys(varsE(nd)).sort() };
  }
  function outOf(pc, e) { return pc.kind === 'rung' ? evalE(pc.nd, e) : pc.c.f(e).Y; }

  function draw() {
    if (!svg) return;
    var s = S(), ask = askOf(), sc = sceneOf(s), words = [];
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {}), H = 200;
    try {
      if (sc === 'kmap') H = kmScene(root, s, ask, words);
      else if (sc === 'adder') H = adderScene(root, s, ask, words);
      else if (sc === 'pair') H = pairScene(root, s, ask, words);
      else if (sc === 'rung') H = rungScene(root, s, ask, words);
      else if (sc === 'chip') {
        var Lc = layers(root, 0, 0), z = chipScene(Lc, ask === 'out');
        if (s.table !== false) {
          var f = function (e) { return { Y: G('nand', [e.A, e.B]) }; };
          visit(['A', 'B']);
          stdTable(Lc.t, 556 - tableWidth(['A', 'B', 'Y']), 40, ['A', 'B'], ['Y'], f, ask === 'out');
        }
        H = z.h;
        words.push('A NAND inside a chip: a resistor from the supply holds Y high, and two transistor switches in series, driven by A and B, can pull it down to 0 V. ' +
          'A is ' + (inp.A ? 1 : 0) + ', B is ' + (inp.B ? 1 : 0) + (ask === 'out' ? '; Y is the question.' : '; Y is ' + (inp.A && inp.B ? 0 : 1) + '.'));
      } else H = circScene(root, s, ask, words);
    } catch (err) {
      while (root.firstChild) root.removeChild(root.firstChild);
      add(root, 'text', { class: 'tw', x: 20, y: 40 }, 'Cannot draw this step: ' + String(err && err.message || err).slice(0, 60));
      H = 60;
      setTimeout(function () { throw err; });
    }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.round(H + 8));
    svg.setAttribute('aria-label', words.join(' '));
    arrange(s, ask);
  }
  function visit(names) { visited[rowOf(names)] = true; }

  function circScene(root, s, ask, words) {
    var c = circOf(s), sc = sceneOf(s);
    if (!c) throw new Error('no scene ' + sc);
    var e = {};
    c.ins.forEach(function (n) { e[n] = inp[n] ? 1 : 0; });
    var nets = c.f(e); Object.keys(e).forEach(function (k) { nets[k] = e[k]; });
    var hide = ask === 'out', noPick = ask === 'pick';
    var L = layers(root, 0, 8);
    var view = sc === 'mux' ? ((cView && cView.get()) || s.view || 'switch') : null;
    var z = c.draw(L, nets, hide, { halves: s.halves, view: view, noPick: noPick, count: s.count });
    var H = z.h + 8;
    if (s.table !== false) {
      var tx, tw, tb;
      if (sc === 'encoder') {
        var heads = ['0', '1', '2', '3', 'Y1', 'Y0'], on = [0, 1, 2, 3].filter(function (k) { return e['I' + k]; }), mk = on.length === 1 ? on[0] : -1;
        if (mk >= 0) visited[mk] = true;
        tw = tableWidth(heads);
        tb = table(L.t, 556 - tw, 20, { cols: heads.map(function (h, j) { return { h: h, out: j >= 4 }; }), mark: mk, rh: 28,
          rows: [0, 1, 2, 3].map(function (k) { return [0, 1, 2, 3].map(function (j) { return j === k ? 1 : 0; }).concat([k >> 1, k & 1]); }),
          show: function (r, j) { if (j < 4) return 'v'; if (hide) return r === mk ? 'ask' : 'blank'; return s.fill === 'visit' && !visited[r] ? 'blank' : 'v'; } });
      } else if (sc === 'mux' || sc === 'demux') {
        var mh = sc === 'mux' ? ['S1', 'S0', 'Y'] : ['S1', 'S0', '0', '1', '2', '3'], sel = e.S1 * 2 + e.S0;
        visited[sel] = true;
        tw = tableWidth(mh.map(function (h) { return sc === 'mux' && h === 'Y' ? 'D0' : h; }));
        tb = table(L.t, 556 - tw, 20, { cols: mh.map(function (h, j) { return { h: h, out: j >= 2 }; }), mark: sel, rh: 28,
          rows: [0, 1, 2, 3].map(function (k) { return [k >> 1, k & 1].concat(sc === 'mux' ? ['D' + k] : [0, 1, 2, 3].map(function (j) { return j === k ? 'D' : '0'; })); }),
          show: function (r, j) { if (j < 2) return 'v'; if (hide || noPick) return r === sel ? 'ask' : 'blank'; return s.fill === 'visit' && !visited[r] ? 'blank' : 'v'; } });
      } else {
        var extra = null, outs = c.outs;
        if (sc === 'nand') {
          var bl = (cBuild && cBuild.get()) || s.build || 'not', copy = { not: 'not', and: 'and', or: 'or', nor: 'nor' }[bl];
          extra = { cols: [{ h: copy.toUpperCase(), out: true }], vals: function (i, b) { return [G(copy, copy === 'not' ? [b[0]] : b)]; } };
        }
        visit(c.ins);
        tw = tableWidth(c.ins.concat(outs).concat(extra ? extra.cols.map(function (x) { return x.h; }) : []));
        tb = stdTable(L.t, 556 - tw, sc === 'full' ? 30 : 20, c.ins, outs, c.f, hide, extra);
      }
      H = Math.max(H, (sc === 'full' ? 30 : 20) + tb.h + 16);
    }
    var nm = { gate: (((cGate && cGate.get()) || s.gate || 'and') + ' gate').toUpperCase().replace(' GATE', ' gate'), nand: 'NAND gates wired as ' + ((cBuild && cBuild.get()) || s.build || 'not').toUpperCase(),
      half: 'A half adder: an XOR gives the sum S and an AND the carry C', full: 'A full adder: two half adders and an OR gate', decoder: 'A 2-to-4 decoder: NOT gates and four AND gates',
      encoder: 'A 4-to-2 encoder: two OR gates', mux: 'A 4-to-1 multiplexer', demux: 'A 1-to-4 demultiplexer' }[sc] || sc;
    words.push(nm + '. Inputs: ' + c.ins.map(function (n) { return n + ' = ' + e[n]; }).join(', ') + '. ' +
      (hide ? 'The outputs are the question.' : 'Outputs: ' + c.outs.map(function (n) { return n + ' = ' + nets[n]; }).join(', ') + '.'));
    return H;
  }

  function rungScene(root, s, ask, words) {
    var src = s.rung || 'A·B', out = s.out || 'Y', hide = ask === 'out', vars = src === 'twoway' ? ['A', 'B'] : Object.keys(varsE(parseE(src))).sort();
    var L = layers(root, 0, 0), y = 20;
    if (s.chips !== false) {
      vars.forEach(function (v, k) { chip(L, v, 44 + 92 * k, 24, inp[v] ? 1 : 0, { nameAt: 'left' }); });
      y = 62;
    }
    if (s.label) { etext(L.t, 30, y + 18, s.label === true ? out + ' = ' + rhs(src) : String(s.label), 'exb', 'start'); y += 30; }
    var nC = src === 'twoway' ? 2 : contactsE(parseE(src));
    var Lr = layers(root, 0, 0), rz = rung(Lr, src, 30, y + 48, hide, { out: out, names: s.names, note: s.count ? (ask === 'count' ? '?' : nC + ' contact' + (nC === 1 ? '' : 's')) : null });
    var H = y + 48 + rz.h - 20;
    var e = {}; vars.forEach(function (v) { e[v] = inp[v] ? 1 : 0; });
    var f0 = src === 'twoway' ? function (en) { return en.A === en.B ? 1 : 0; } : (function (nd) { return function (en) { return evalE(nd, en); }; })(parseE(src));
    var f = function (en) { var r = {}; r[out] = f0(en); return r; };
    if (s.gate) {
      var gc = CIRC.gate(s.gate), gy = H + 34, LG = layers(root, 0, gy);
      add(LG.t, 'text', { class: 'ta', x: 4, y: -6 }, 'as a gate');
      var ge = {}; gc.ins.forEach(function (n) { ge[n] = inp[n] ? 1 : 0; });
      var gn = gc.f(ge); Object.keys(ge).forEach(function (k) { gn[k] = ge[k]; });
      var gz = gc.draw(LG, gn, hide, { term: true });
      H = gy + gz.h;
      words.push('Under it, the same logic as an IEC ' + s.gate.toUpperCase() + ' gate.');
    }
    if (s.table !== false) {
      visit(vars);
      var tw = tableWidth(vars.concat([out]));
      var tb = stdTable(Lr.t, 556 - tw, 20, vars, [out], f, hide);
      H = Math.max(H, 20 + tb.h + 8);
    }
    words.unshift((src === 'twoway' ? 'Two-way lighting: switches A and B joined by strappers L1 and L2, then the lamp ' + out + '.' : 'A rung from the supply through contacts ' + spoken(src) + ' to lamp ' + out + '.') +
      ' Inputs: ' + vars.map(function (v) { return v + ' = ' + e[v]; }).join(', ') + '. ' + (hide ? 'Whether the lamp lights is the question.' : 'The lamp is ' + (f0(e) ? 'lit.' : 'dark.')));
    return H;
  }

  function pairScene(root, s, ask, words) {
    var top = pairCirc(s.top || 'A + A·B'), bot = pairCirc(s.bottom || 'A'), names = s.names || ['before', 'after'];
    var exprs = s.exprs || [top.expr, bot.expr], hideBoth = ask === 'out', hideB = ask === 'bottom';
    var vars = {}; top.vars.concat(bot.vars).forEach(function (v) { vars[v] = 1; });
    vars = Object.keys(vars).sort();
    var L = layers(root, 0, 0), y = 24;
    vars.forEach(function (v, k) { chip(L, v, 44 + 92 * k, y, inp[v] ? 1 : 0, { nameAt: 'left' }); });
    y = 58;
    var e = {}; vars.forEach(function (v) { e[v] = inp[v] ? 1 : 0; });
    var tw = tableWidth(vars.concat(names).concat(['=']));
    var lampX = null;
    [top, bot].forEach(function (pc) { if (pc.kind === 'rung') { var z = rsz(pc.nd); lampX = Math.max(lampX || 0, 48 + z.w + 40); } });
    var bands = [[top, 0], [bot, 1]], H = y;
    bands.forEach(function (bd) {
      var pc = bd[0], i = bd[1], hideThis = hideBoth || (hideB && i === 1);
      var lab = names[i] + ': Y =', ly = H + (i ? 34 : 22);
      var lx = 4 + (function () { var t = add(L.t, 'text', { class: 'ta', x: 4, y: ly }, lab); var w = 0; try { w = t.getComputedTextLength(); } catch (er) { w = 0; } return w || lab.length * 8.6; })() + 12;
      if (hideB && i === 1) askTag(L.t, lx + 16, ly - 6, 30, '?', 28);
      else {
        var ew = etext(L.t, lx, ly, exprs[i], 'exb', 'start');
        if (s.count && pc.kind !== 'rung') {
          var ct = pc.n + ' ' + pc.unit + (pc.n === 1 ? '' : 's');
          if (ask === 'count') askTag(L.t, lx + ew + 50, ly - 6, 76, '?', 28); else add(L.t, 'text', { class: 'ta', x: lx + ew + 16, y: ly }, '· ' + ct);
        }
      }
      var by = ly + 10;
      if (hideB && i === 1) {
        add(L.p, 'rect', { class: 'qbox', x: 30, y: by + 8, width: 250, height: 64, rx: 10 });
        add(L.t, 'text', { class: 'q', x: 155, y: by + 47, 'text-anchor': 'middle' }, '?');
        H = by + 84;
        return;
      }
      if (pc.kind === 'rung') {
        var Lr = layers(root, 0, 0), rz = rung(Lr, pc.src, 30, by + 46, hideThis, { lampX: lampX, note: s.count ? (ask === 'count' ? '?' : pc.n + ' contact' + (pc.n === 1 ? '' : 's')) : null });
        H = by + 46 + rz.h - 34;
      } else {
        var LG = layers(root, 0, by + 14), ge = {};
        pc.c.ins.forEach(function (n) { ge[n] = e[n] || 0; });
        var nets = pc.c.f(ge); Object.keys(ge).forEach(function (k) { nets[k] = ge[k]; });
        var gz = pc.c.draw(LG, nets, hideThis, { term: true, noName: false });
        H = by + 14 + gz.h + 4;
      }
    });
    if (s.lines && !hideB && !hideBoth) {
      s.lines.forEach(function (ln, k) { etext(L.t, 30, H + 22 + 26 * k, ln, 'ex', 'start'); });
      H += 26 * s.lines.length + 10;
    }
    // The table: both outputs, then = where they agree.
    var pats = patterns(vars.length), mark = rowOf(vars);
    visit(vars);
    var rows = pats.map(function (b) { var en = envOf(vars, b), o1 = outOf(top, en), o2 = outOf(bot, en); return b.concat([o1, o2, o1 === o2 ? '=' : '≠']); });
    var cols = vars.map(function (v) { return { h: v }; }).concat([{ h: names[0], out: true }, { h: names[1], out: true }, { h: '=', out: true, warnAt: function (r) { return rows[r][vars.length + 2] === '≠'; } }]);
    var tb = table(L.t, 556 - tw, 64, { cols: cols, rows: rows, mark: mark, rh: o_rh(vars.length), show: function (r, j) {
      if (j < vars.length) return 'v';
      if (hideBoth) return r === mark && j < vars.length + 2 ? 'ask' : 'blank';
      if (hideB && j >= vars.length + 1) return r === mark ? 'ask' : 'blank';
      if (hideB && j === vars.length && r !== mark) return 'blank';   // the before column too: matching it by eye would give the answer
      if (s.fill === 'visit' && !visited[r]) return 'blank';
      return 'v';
    } });
    H = Math.max(H, 64 + tb.h + 6);
    var o1n = outOf(top, e), o2n = outOf(bot, e);
    words.push('Two circuits fed by the same switches (' + vars.map(function (v) { return v + ' = ' + e[v]; }).join(', ') + '): ' + names[0] + ', Y = ' + spoken(exprs[0]) +
      (hideB ? '; ' + names[1] + ' is the question.' : '; ' + names[1] + ', Y = ' + spoken(exprs[1]) + '.') +
      (hideBoth || hideB ? '' : ' Their outputs are ' + o1n + ' and ' + o2n + '; the table shows ' + (rows.every(function (r) { return r[vars.length + 2] === '='; }) ? 'they agree in every row.' : 'rows where they differ.')));
    return H;
  }

  // ================= controls and mounting =================
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(s, ask) {
    var want = s.controls || [], sc = sceneOf(s);
    vis(cGate, want.indexOf('gate') >= 0 && sc === 'gate');
    vis(cBuild, want.indexOf('build') >= 0 && sc === 'nand');
    vis(cView, want.indexOf('view') >= 0 && sc === 'mux');
    vis(bClear, want.indexOf('clear') >= 0 && sc === 'kmap');
    var shown = [cGate, cBuild, cView, bClear].filter(function (c) { return c.el.style.display !== 'none'; }).length;
    // Start again (the step's opening switches back) whenever there is room, so something is always in reach.
    vis(bAgain, shown < 2 && (s.taps !== false || card.index() === 0));
    void ask;
  }
  function mount(c) {
    card = c;
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 300', width: '100%', role: 'img', 'aria-label': 'Logic gates and their truth table' });
    card.fig.appendChild(svg);
    cGate = K.choice({ id: 'gate', label: 'Gate', options: [{ value: 'and', label: 'AND' }, { value: 'or', label: 'OR' }, { value: 'not', label: 'NOT' }, { value: 'nand', label: 'NAND' },
      { value: 'nor', label: 'NOR' }, { value: 'xor', label: 'XOR' }, { value: 'xnor', label: 'XNOR' }], value: 'and', into: card.controls });
    cBuild = K.choice({ id: 'build', label: 'NAND gates wired as', options: [{ value: 'not', label: 'NOT' }, { value: 'and', label: 'AND' }, { value: 'or', label: 'OR' }, { value: 'nor', label: 'NOR' }], value: 'not', into: card.controls });
    cView = K.choice({ id: 'view', label: 'Show it as', options: [{ value: 'switch', label: 'A selector' }, { value: 'gates', label: 'Gates' }], value: 'switch', into: card.controls });
    bClear = K.button({ label: 'Clear the map', secondary: true, into: card.controls, press: function () { kmOnes = {}; } });
    bAgain = K.button({ label: 'Start again', secondary: true, into: card.controls, press: function () {
      if (!snap) return;
      inp = JSON.parse(JSON.stringify(snap.inp)); kmOnes = JSON.parse(JSON.stringify(snap.ones)); A4 = { a: snap.a.slice(), b: snap.b.slice() }; visited = {};
    } });
    card.readouts.style.display = 'none';
    K.update(function () { visited = visited || {}; draw(); });

    // Known answers, worked by hand.
    var rows2 = function (f) { return [[0, 0], [0, 1], [1, 0], [1, 1]].map(function (b) { return f(b); }).join(''); };
    K.check('Truth tables, rows 00 to 11: AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001; NOT flips', function () {
      var t = function (g) { return rows2(function (b) { return G(g, b); }); };
      return t('and') === '0001' && t('or') === '0111' && t('nand') === '1110' && t('nor') === '1000' && t('xor') === '0110' && t('xnor') === '1001' && G('not', [1]) === 0 && G('not', [0]) === 1;
    });
    K.check('NAND alone: one with its inputs joined is NOT, two make AND, three make OR, four make NOR (every row)', function () {
      var ok = [0, 1].every(function (a) { return CIRC.nandNot.f({ A: a }).Y === 1 - a; });
      return ok && [[0, 0], [0, 1], [1, 0], [1, 1]].every(function (b) {
        var e = { A: b[0], B: b[1] };
        return CIRC.nandAnd.f(e).Y === G('and', b) && CIRC.nandOr.f(e).Y === G('or', b) && CIRC.nandNor.f(e).Y === G('nor', b);
      });
    });
    K.check('The rules keep every row: AB + AB̄ + AC = A, A + AB = A, (A + B)(A + C) = A + BC, ĀB + AB = B; NOT(A·B) = Ā + B̄ but not Ā·B̄ (A = 1, B = 0)', function () {
      var same = function (p, q) { var P = parseE(p), Q = parseE(q); return patterns(3).every(function (b) { var e = { A: b[0], B: b[1], C: b[2] }; return evalE(P, e) === evalE(Q, e); }); };
      var e10 = { A: 1, B: 0 };
      return same("AB + AB' + AC", 'A') && same('A + A·B', 'A') && same('(A + B)(A + C)', 'A + BC') && same("A'B + AB", 'B') && same('NOT(A·B)', "A' + B'") && same('NOT(A + B)', "A'·B'") &&
        evalE(parseE('NOT(A·B)'), e10) === 1 && evalE(parseE("A'·B'"), e10) === 0 && CIRC.nandOr.f({ A: 0, B: 0 }).Y === 0;
    });
    K.check('K-map: the vote 011, 101, 110, 111 loops into three pairs, AB + BC + AC (2 of 3 in every row); the 4-input corners read B̄D̄; A alone or BC gives A + BC', function () {
      var ones = {}; [3, 5, 6, 7].forEach(function (m) { ones[m] = 1; });
      var cov = kmCover(3, ones).map(function (g) { return kmTerm(3, ['A', 'B', 'C'], g.cells); }).sort().join(' ');
      var corners = {}; [0, 2, 8, 10].forEach(function (m) { corners[m] = 1; });
      var c4 = kmCover(4, corners).map(function (g) { return kmTerm(4, ['A', 'B', 'C', 'D'], g.cells); }).join(' ');
      var ab = {}; [3, 4, 5, 6, 7].forEach(function (m) { ab[m] = 1; });
      var t2 = kmCover(3, ab).map(function (g) { return kmTerm(3, ['A', 'B', 'C'], g.cells); }).sort().join(' + ');
      var vote = patterns(3).every(function (b) { return CIRC.vote.f({ A: b[0], B: b[1], C: b[2] }).T === (b[0] + b[1] + b[2] >= 2 ? 1 : 0); });
      return cov === 'AB AC BC' && c4 === "B'D'" && t2 === 'A + BC' && vote && kmCells(3, ['A', 'B', 'C'], 'BC').join(',') === '3,7';
    });
    K.check('Adders: half adder 1 + 1 gives S 0, C 1; full adder 1 + 1 + 1 gives S 1, Cout 1; 0111 + 0011 = 1010 (7 + 3 = 10), carrying out of every column but the 8s; 0101 + 0110 = 1011; 7 + (−3) = 0100 with the carry dropped', function () {
      var h = CIRC.half.f({ A: 1, B: 1 }), f = CIRC.full.f({ A: 1, B: 1, Cin: 1 }), r = adderOf([0, 1, 1, 1], [0, 0, 1, 1]), r2 = adderOf([0, 1, 0, 1], [0, 1, 1, 0]), r3 = adderOf([0, 1, 1, 1], [1, 1, 0, 1]);
      return h.S === 0 && h.C === 1 && f.S === 1 && f.Cout === 1 && r.s.join('') === '1010' && r.c.slice(1).join('') === '1110' && r2.s.join('') === '1011' && r3.s.join('') === '0100' && r3.c[4] === 1 && sval([1, 1, 0, 1], true) === -3;
    });
    K.check('Steering: decoder code 10 lights output 2 only; encoder input 3 gives 11; multiplexer select 10 passes D2; demultiplexer select 10 sends D to output 2', function () {
      var d = CIRC.decoder.f({ A: 1, B: 0 }), en = CIRC.encoder.f({ I0: 0, I1: 0, I2: 0, I3: 1 }), mx = CIRC.mux.f({ D0: 0, D1: 0, D2: 1, D3: 0, S1: 1, S0: 0 }), dm = CIRC.demux.f({ D: 1, S1: 1, S0: 0 });
      return d['2'] === 1 && d['0'] + d['1'] + d['3'] === 0 && en.Y1 === 1 && en.Y0 === 1 && mx.Y === 1 && dm['2'] === 1 && dm['0'] + dm['1'] + dm['3'] === 0;
    });
  }

  function setIns(list, v) {
    if (v == null) return;
    if (typeof v === 'string') { var bits = v.replace(/[^01]/g, ''); list.forEach(function (n, k) { if (k < bits.length) inp[n] = +bits[k]; }); }
    else Object.keys(v).forEach(function (k) { inp[k] = v[k] ? 1 : 0; });
  }
  function bits4(v) {
    if (typeof v === 'number') { var u = ((Math.round(v) % 16) + 16) % 16; return [8, 4, 2, 1].map(function (w) { return Math.floor(u / w) % 2; }); }
    var b = String(v).replace(/[^01]/g, '').split('').map(Number); while (b.length < 4) b.unshift(0); return b.slice(-4);
  }
  function show(state, step, i) {
    state = state || {};
    lastStep = i;
    visited = {};
    var sc = sceneOf(state);
    if (cGate) cGate.set(state.gate || 'and', true);
    if (cBuild) cBuild.set(state.build || 'not', true);
    if (cView) cView.set(state.view || 'switch', true);
    var list;
    if (sc === 'rung') list = state.rung === 'twoway' ? ['A', 'B'] : Object.keys(varsE(parseE(state.rung || 'A·B'))).sort();
    else if (sc === 'pair') { var v = {}; pairCirc(state.top || 'A + A·B').vars.concat(pairCirc(state.bottom || 'A').vars).forEach(function (x) { v[x] = 1; }); list = Object.keys(v).sort(); }
    else if (sc === 'kmap') list = String(state.vars || 'ABC').replace(/[^A-Z]/g, '').split('');
    else if (sc === 'chip') list = ['A', 'B'];
    else { var c = circOf(state); list = c ? c.ins : []; }
    setIns(list, state.in);
    if (sc === 'kmap') {
      var vars = list, nv = vars.length === 4 ? 4 : 3, key = JSON.stringify([state.vars, state.ones, state.expr]);
      if (key !== kmKey || !state.tap) {
        kmKey = key; kmOnes = {};
        if (state.expr) { var nd = parseE(state.expr); patterns(nv).forEach(function (b, m) { if (evalE(nd, envOf(vars, b))) kmOnes[m] = 1; }); }
        (state.ones || []).forEach(function (o) { var m = typeof o === 'number' ? o : parseInt(String(o).replace(/[^01]/g, ''), 2); kmOnes[m] = 1; });
      }
      if (state.mark != null) { var mb = String(state.mark).replace(/[^01]/g, ''); vars.forEach(function (n, k) { inp[n] = +mb[k] || 0; }); }
    }
    if (sc === 'adder') { if (state.a != null) A4.a = bits4(state.a); if (state.b != null) A4.b = bits4(state.b); }
    if (sc === 'encoder' && state.in == null) { var ons = ['I0', 'I1', 'I2', 'I3'].filter(function (n) { return inp[n]; }); if (ons.length > 1) ons.slice(1).forEach(function (n) { inp[n] = 0; }); }
    snap = { inp: JSON.parse(JSON.stringify(inp)), ones: JSON.parse(JSON.stringify(kmOnes)), a: A4.a.slice(), b: A4.b.slice() };
  }

  return { mount: mount, show: show };
})();
