/* ===== The mesh grid: Module 13's canvas for lesson i2 (Engineering mathematics: matrices for networks) =====
   On the left, the network (IEC symbols): a 24 V DC supply with 1 Ω inside it; a 2 Ω feed cable to load B (3 Ω); a 3 Ω
   feed cable over the top to load C (2 Ω); a link (1 Ω, or the slider's value) joining the tops of the two loads. Three
   round arrows, all clockwise, are the mesh currents: I_1 round the supply, the 2 Ω feed and load B; I_2 round load B,
   the link and load C; I_3 round the two feeds and the link. On the right, the same network as three equations or as
   one grid: three rows of three resistances, the column of currents, and the column of EMFs (24, 0, 0). The diagonal
   holds each mesh's whole ohms (6 in every row at 1 Ω); every other place holds minus the ohms two meshes share, so
   the grid mirrors across its diagonal. In a band under the drawing, one line under another: its determinant, the
   expansion along the top row (each top number times the small 2 × 2 left when its row and column are crossed out,
   signs plus, minus, plus), and Cramer's rule (a current's column swapped for the EMF column; that determinant over
   the grid's own). Every number is worked
   from the network exactly each time the link moves. A second view is the 2 × 2 grid of two supplies sharing a load
   (6, −4 over −4, 8, EMFs 28 and −24): its determinant by the two diagonals (48 − 16 = 32) and Cramer (I_A = 4 A).

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when made):
     link: {min, max, step, value}   the link slider in Ω (default 1 to 5 in 1 Ω steps, opening on 1)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'net' (default: the network and its grid) | 'two' (the 2 × 2 grid of two supplies sharing a load, alone)
     Rlink      the link's resistance on entering, in Ω (left out: kept as it was)
     controls   ['Rlink'] to give him the link slider (default none). With the slider in view the link and its four
                places in the grid are ringed.
     right      'grid' (default) | 'eqs' (the three mesh equations written out, in place of the grid) | 'none'
     mesh       1 | 2 | 3: that mesh shaded in the network, and its row (or equation) shaded beside it
     arrows     false: no round mesh arrows (default true)
     values     true: each mesh current's value beside its arrow ("7 A")
     amps       'link': an arrowhead on the link the way its current flows, labelled ("1 A") | true: the same on the
                supply, both feeds and the link | false (default)
     nodes      true: a line in the band under the drawing with the voltages at the supply's terminal and at the tops of
                the two loads ("voltages: terminal 17 V, load B 9 V, load C 8 V")
     link       true: the link and its four places in the grid ringed (both meshes' diagonal places and the two
                mirror places where they meet), without the slider
     diag       true: the diagonal shaded (each mesh's whole ohms)
     det        true: "det = 120" in the band under the drawing (view 'two' shows its two diagonals' products and det
                unless det: false)
     minor      1 | 2 | 3: the top row and that column struck out, the 2 × 2 left shaded, its small determinant worked
                in the band ("6 leaves 6, −1 over −1, 6" then "6 × 6 − (−1) × (−1) = 35"). While ask is 'minor'
                the crossing-out is his to do: only the top-row number is ringed, nothing is struck out or shaded,
                and the band says just "the small det left by −3 = ?"; the cross-out and the sum show once answered.
     expand     true: the expansion along the top row in the band ("det = 6 × 35 − (−3) × (−20) + (−2) × 15", then
                "det = 210 − 60 + (−30) = 120")
     cramer     1 | 2 | 3 (view 'two': 1 | 2): that column of the grid swapped for the EMF column and shaded; in the
                band, the grid's det, the swapped det, and that current as one over the other ("I_1 = 840 ÷ 120 = 7 A")
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                'det' (the det line; an expansion's total) | 'I1' 'I2' 'I3' (that mesh's value, and any Cramer line for it)
                | 'Ilink' (the link's label and its arrowhead) | 'D1' 'D2' 'D3' (a swapped det) | 'minor' (the small det's
                value) | 'r2c3' (any one place in the grid, row then column) | 'row2' (that row's numbers and its EMF) |
                'eq2' (that equation's numbers) | 'VS' 'VB' 'VC' (that voltage in the nodes line); view 'two': 'det' |
                'IA' 'IB' | 'D1' 'D2'.
                The link slider hides while asked about anything its value would give away (det, a current, a place).
*/
const CANVAS = (function () {
  // ---- the network: example values (the lesson's), and where each part is drawn ----
  var EMF = 24, RIN = 1, F2 = 2, LB = 3, F3 = 3, LC = 2;
  var XS = 62, XB = 170, XC = 272, YT = 42, YM = 124, YB = 300, CELLY = 262, RINY = 192;
  var G0 = 318, CW = 32, RH = 32, ROW0 = 152;   // the grid's left edge, a place's width, a row's height, the first row's centre
  var TWO = { m: [[6, -4], [-4, 8]], e: [28, -24], names: ['I_A', 'I_B'] };

  var cfg, card, svg, art, cLink, last = null;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function fx(v, d) {
    if (!isFinite(v)) return '—';
    var p = Math.pow(10, d == null ? 2 : d), r = Math.round(v * p) / p;
    if (Math.abs(r) < 1e-12) r = 0;
    return String(r).replace('-', '−');
  }
  function br(v) { return v < 0 ? '(' + fx(v) + ')' : fx(v); }   // a negative number in brackets, for a product

  // ---- the model ----
  function gridOf(Rl) { return [[RIN + F2 + LB, -LB, -F2], [-LB, LB + Rl + LC, -Rl], [-F2, -Rl, F2 + Rl + F3]]; }
  function det2(m) { return m[0][0] * m[1][1] - m[0][1] * m[1][0]; }
  function minorOf(m, k) { var c = [0, 1, 2].filter(function (j) { return j !== k; }); return [[m[1][c[0]], m[1][c[1]]], [m[2][c[0]], m[2][c[1]]]]; }
  function det3(m) { return m[0][0] * det2(minorOf(m, 0)) - m[0][1] * det2(minorOf(m, 1)) + m[0][2] * det2(minorOf(m, 2)); }
  function detN(m) { return m.length === 2 ? det2(m) : det3(m); }
  function swapCol(m, e, k) { return m.map(function (row, i) { return row.map(function (v, j) { return j === k ? e[i] : v; }); }); }
  function solve(p) {
    var Rl = +p.Rlink, m = gridOf(Rl), e = [EMF, 0, 0], d = det3(m);
    var D = [0, 1, 2].map(function (k) { return det3(swapCol(m, e, k)); }), I = D.map(function (x) { return x / d; });
    var VS = EMF - I[0] * RIN, VB = VS - (I[0] - I[2]) * F2, VC = VS - I[2] * F3;
    return { det: d, D1: D[0], D2: D[1], D3: D[2], I1: I[0], I2: I[1], I3: I[2], Ilink: I[1] - I[2], VS: VS, VB: VB, VC: VC };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  var SUB = /([A-Za-z])_([A-Za-z0-9]+)/;
  function txt(parent, x, y, cls, anchor, s) {   // "I_1" draws the 1 lowered, the same size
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
  function wOf(s) { return String(s).replace(/_/g, '').length * 8.9; }
  function askTag(g, x, y, w, s, anchor) {
    var h = 28, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    add(g, 'rect', { class: 'askbox', x: r1(x0), y: r1(y - h / 2), width: r1(w), height: h, rx: 7 });
    add(g, 'text', { class: 'q', x: r1(x0 + w / 2), y: r1(y + 7), 'text-anchor': 'middle' }, s);
  }
  function head(g, x, y, ang, size, cls) {
    var c = Math.cos(ang), s = Math.sin(ang), L = size * 1.7, W = size * 0.85;
    add(g, 'path', { class: cls, d: 'M' + r1(x) + ' ' + r1(y) + 'L' + r1(x - L * c - W * s) + ' ' + r1(y - L * s + W * c) + 'L' + r1(x - L * c + W * s) + ' ' + r1(y - L * s - W * c) + 'Z' });
  }
  function resH(g, cx, y, hot) { add(g, 'rect', { class: 'res' + (hot ? ' hot' : ''), x: cx - 23, y: y - 11, width: 46, height: 22 }); }
  function resV(g, x, cy, hot) { add(g, 'rect', { class: 'res' + (hot ? ' hot' : ''), x: x - 11, y: cy - 23, width: 22, height: 46 }); }
  function meshArrow(g, cx, cy, r, name) {   // a round arrow, clockwise
    var a0 = -Math.PI / 2 + 0.55, a1 = a0 + 5.0, p = function (a) { return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    var s0 = p(a0), s1 = p(a1);
    add(g, 'path', { class: 'mesh', d: 'M' + r1(s0[0]) + ' ' + r1(s0[1]) + 'A' + r + ' ' + r + ' 0 1 1 ' + r1(s1[0]) + ' ' + r1(s1[1]) });
    head(g, s1[0] + 3 * -Math.sin(a1), s1[1] + 3 * Math.cos(a1), a1 + Math.PI / 2, 4.6, 'meshH');
    txt(g, cx, cy + 6, 'tn', 'middle', name);
  }

  // ---- the network ----
  var WIN = { 1: [XS, YM, XB, YB], 2: [XB, YM, XC, YB], 3: [XS, YT, XC, YM] };
  function drawNet(g, s, o, ask, hotLink) {
    var under = add(g, 'g', {}), wires = add(g, 'g', {}), parts = add(g, 'g', {}), lab = add(g, 'g', {});
    if (s.mesh && WIN[s.mesh]) { var w = WIN[s.mesh]; add(under, 'rect', { class: 'win', x: w[0], y: w[1], width: w[2] - w[0], height: w[3] - w[1] }); }
    // Wires, broken where each part sits.
    add(wires, 'path', { class: 'wire', d: 'M' + XS + ' ' + YB + 'V' + (CELLY + 6) + 'M' + XS + ' ' + (CELLY - 6) + 'V' + (RINY + 23) + 'M' + XS + ' ' + (RINY - 23) + 'V' + YT +
      'H' + 144 + 'M' + 190 + ' ' + YT + 'H' + XC + 'V' + YM + 'H' + 244 + 'M' + 198 + ' ' + YM + 'H' + XB + 'H' + 139 + 'M' + 93 + ' ' + YM + 'H' + XS +
      'M' + XB + ' ' + YM + 'V' + 189 + 'M' + XB + ' ' + 235 + 'V' + YB + 'M' + XC + ' ' + YM + 'V' + 189 + 'M' + XC + ' ' + 235 + 'V' + YB + 'M' + XS + ' ' + YB + 'H' + XC });
    // The supply: a cell (long thin + plate on top) behind its own 1 Ω.
    add(parts, 'line', { class: 'plate', x1: XS - 17, y1: CELLY - 6, x2: XS + 17, y2: CELLY - 6, 'stroke-width': 2.4 });
    add(parts, 'line', { class: 'plate', x1: XS - 8, y1: CELLY + 6, x2: XS + 8, y2: CELLY + 6, 'stroke-width': 6 });
    txt(lab, XS - 22, CELLY + 6, 'tb', 'end', fx(EMF, 0) + ' V');
    txt(lab, XS + 22, CELLY - 2, 'tb', 'start', '+');
    resV(parts, XS, RINY);
    txt(lab, XS - 18, RINY + 6, 't', 'end', fx(RIN, 0) + ' Ω');
    // The feeds, the loads and the link.
    resH(parts, 116, YM); txt(lab, 116, YM + 32, 't', 'middle', 'feed ' + fx(F2, 0) + ' Ω');
    resH(parts, 167, YT); txt(lab, 167, YT - 18, 't', 'middle', 'feed ' + fx(F3, 0) + ' Ω');
    resH(parts, 221, YM, hotLink); txt(lab, 221, YM + 32, hotLink ? 'tb' : 't', 'middle', 'link ' + fx(+last.p.Rlink, 0) + ' Ω');
    resV(parts, XB, 212); txt(lab, XB + 15, 200, 't', 'start', fx(LB, 0) + ' Ω');
    resV(parts, XC, 212); txt(lab, XC + 15, 200, 't', 'start', fx(LC, 0) + ' Ω');
    [[XS, YM], [XB, YM], [XC, YM], [XB, YB]].forEach(function (q) { add(parts, 'circle', { class: 'node', cx: q[0], cy: q[1], r: 3.6 }); });
    txt(lab, XS, YB + 24, 'tm', 'middle', 'supply'); txt(lab, XB, YB + 24, 'tm', 'middle', 'load B'); txt(lab, XC, YB + 24, 'tm', 'middle', 'load C');
    // The mesh currents.
    var M = [[116, 240, 20], [221, 240, 20], [146, 82, 18]];
    if (s.arrows !== false) M.forEach(function (m, i) { meshArrow(parts, m[0], m[1], m[2], 'I_' + (i + 1)); });
    if (s.values) {
      [o.I1, o.I2, o.I3].forEach(function (v, i) {
        var m = M[i], x = i === 2 ? m[0] + 26 : m[0], y = i === 2 ? m[1] + 6 : m[1] + 44, anc = i === 2 ? 'start' : 'middle';
        if (ask === 'I' + (i + 1)) askTag(lab, i === 2 ? x : x, y - 6, 44, '?', anc);
        else txt(lab, x, y, 'tn', anc, fx(v) + ' A');
      });
    }
    // Branch currents: an arrowhead the way each really flows, and its size.
    var amp = function (x, y, ang, val, lx, ly, anc, asked) {
      if (asked) { askTag(lab, lx, ly - 6, 44, '?', anc); return; }
      if (Math.abs(val) < 1e-9) return;
      head(parts, x, y, val < 0 ? ang + Math.PI : ang, 6, 'amp');
      txt(lab, lx, ly, 'ta', anc, fx(Math.abs(val)) + ' A');
    };
    if (s.amps) amp(260, YM, 0, o.Ilink, 221, YM - 16, 'middle', ask === 'Ilink');
    if (s.amps === true) {
      amp(XS, 152, -Math.PI / 2, o.I1, XS - 10, 158, 'end', ask === 'Isupply');
      amp(152, YM, 0, o.I1 - o.I3, 116, YM - 16, 'middle', false);
      amp(236, YT, 0, o.I3, 236, YT - 18, 'middle', false);
    }
  }
  function nodeLine(o, ask) {   // the voltages at the supply's terminal and at the tops of the loads
    var v = function (k) { return ask === k ? '?' : fx(o[k]) + ' V'; };
    var parts = [['terminal ', 'VS'], ['load B ', 'VB'], ['load C ', 'VC']];
    var asked = parts.filter(function (q) { return ask === q[1]; })[0];
    if (asked) return { t: 'voltage at ' + asked[0] + '?', cls: 'tn' };
    return { t: 'voltages: ' + parts.map(function (q) { return q[0] + v(q[1]); }).join(', '), cls: 'tn' };
  }

  // ---- the grid (or the equations) ----
  function rowY(r) { return ROW0 + r * RH; }
  function bracket(g, x, y0, y1, right) {
    var d = right ? -6 : 6;
    add(g, 'path', { class: 'brk', d: 'M' + (x + d) + ' ' + y0 + 'H' + x + 'V' + y1 + 'H' + (x + d) });
  }
  function drawGrid(g, s, o, ask, m, e, names, x0, hotLink) {
    var n = m.length, CW = n === 2 ? 50 : 32, RH = n === 2 ? 40 : 32;   // a 2 × 2 grid gets roomier places
    var cellX = function (c) { return x0 + 8 + CW * c + CW / 2; }, rowY = function (r) { return ROW0 + r * RH; };
    var back = add(g, 'g', {}), lab = add(g, 'g', {}), y0 = rowY(0) - RH / 2 - 4, y1 = rowY(n - 1) + RH / 2 + 4;
    var cr = s.cramer ? +s.cramer - 1 : -1, mn = s.minor && n === 3 ? +s.minor - 1 : -1;
    var mnWait = mn >= 0 && ask === 'minor';   // the question is the cross-out and its sum: leave both to him
    var mx1 = x0 + 8 + CW * n + 8, ix0 = mx1 + 8, ixc = ix0 + 20, ix1 = ix0 + 40, eqx = ix1 + 10, ex0 = eqx + 10, exc = ex0 + 21, ex1 = ex0 + 42;
    var rowAsk = /^row(\d)$/.exec(ask), cellAsk = /^r(\d)c(\d)$/.exec(ask);
    // Shading: a mesh's row, the diagonal, a swapped column, the 2 × 2 left by a minor.
    if (s.mesh && s.mesh <= n) add(back, 'rect', { class: 'row', x: x0 + 2, y: rowY(s.mesh - 1) - RH / 2 + 1, width: ex1 - x0, height: RH - 2, rx: 4 });
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      var bx = cellX(c) - CW / 2 + 2, by = rowY(r) - RH / 2 + 2;
      if (s.diag && r === c) add(back, 'rect', { class: 'keep', x: bx, y: by, width: CW - 4, height: RH - 4, rx: 4 });
      if (c === cr) add(back, 'rect', { class: 'swap', x: bx, y: by, width: CW - 4, height: RH - 4, rx: 4 });
      if (mn >= 0 && !mnWait && r > 0 && c !== mn) add(back, 'rect', { class: 'keep', x: bx, y: by, width: CW - 4, height: RH - 4, rx: 4 });
      if (hotLink && n === 3 && r > 0 && c > 0) add(back, 'rect', { class: 'ring', x: bx, y: by, width: CW - 4, height: RH - 4, rx: 4 });
      if (mnWait && r === 0 && c === mn) add(back, 'rect', { class: 'ring', x: bx, y: by, width: CW - 4, height: RH - 4, rx: 4 });
    }
    bracket(g, x0, y0, y1, false); bracket(g, mx1, y0, y1, true);
    bracket(g, ix0, y0, y1, false); bracket(g, ix1, y0, y1, true);
    bracket(g, ex0, y0, y1, false); bracket(g, ex1, y0, y1, true);
    txt(lab, eqx, (y0 + y1) / 2 + 7, 'big', 'middle', '=');
    var M = cr >= 0 ? swapCol(m, e, cr) : m;
    for (r = 0; r < n; r++) {
      var hideRow = rowAsk && +rowAsk[1] === r + 1;
      for (c = 0; c < n; c++) {
        var x = cellX(c), y = rowY(r);
        if (hideRow || (cellAsk && +cellAsk[1] === r + 1 && +cellAsk[2] === c + 1)) { askTag(lab, x, y, 28, '?'); continue; }
        txt(lab, x, y + 6, (s.diag && r === c) || c === cr ? 'cellb h' : 'cell h', 'middle', fx(M[r][c]));
      }
      txt(lab, ixc, rowY(r) + 6, 'tn', 'middle', names[r]);
      if (hideRow) askTag(lab, exc, rowY(r), 28, '?'); else txt(lab, exc, rowY(r) + 6, 'cell', 'middle', fx(e[r]));
    }
    if (mn >= 0 && !mnWait) {   // the top row and that column struck out
      add(g, 'line', { class: 'strike', x1: x0 + 6, y1: rowY(0), x2: mx1 - 6, y2: rowY(0) });
      add(g, 'line', { class: 'strike', x1: cellX(mn), y1: y0 + 4, x2: cellX(mn), y2: y1 - 4 });
    }
    if (n === 2 && s.det !== false && cr < 0) {   // the two diagonals' places ringed: one pair navy, the other teal and dashed
      [[0, 0, 'diagA'], [1, 1, 'diagA'], [0, 1, 'diagB'], [1, 0, 'diagB']].forEach(function (q) {
        add(back, 'rect', { class: q[2], x: cellX(q[1]) - CW / 2 + 4, y: rowY(q[0]) - RH / 2 + 4, width: CW - 8, height: RH - 8, rx: 8 });
      });
    }
    // Over the grid: what it is now.
    txt(lab, x0, y0 - 14, 'ta', 'start', cr >= 0 ? 'column ' + (cr + 1) + ' swapped for EMFs' : mn >= 0 ? 'cross out row 1, column ' + (mn + 1) : n === 2 ? 'two supplies sharing a load' : 'ohms × amps = volts');
    // The working, for the band under the drawing.
    var lines = [], d = detN(m);
    if (cr >= 0) {
      var Dk = detN(M), nm = names[cr];
      lines.push({ t: 'det of the grid = ' + (ask === 'det' ? '?' : fx(d)) });
      lines.push({ t: 'det, column ' + (cr + 1) + ' swapped = ' + (ask === 'D' + (cr + 1) ? '?' : fx(Dk)) });
      if (ask !== 'det' && ask !== 'D' + (cr + 1) && ask !== nm.replace('_', '')) lines.push({ t: nm + ' = ' + fx(Dk) + ' ÷ ' + fx(d) + ' = ' + fx(Dk / d) + ' A', cls: 'tn' });
      else lines.push({ t: nm + ' = ?', cls: 'tn' });
    } else if (mnWait) {
      lines.push({ t: 'the small det left by ' + fx(m[0][mn]) + ' = ?', cls: 'tb' });
    } else if (mn >= 0) {
      var mm = minorOf(m, mn);
      lines.push({ t: fx(m[0][mn]) + ' leaves ' + fx(mm[0][0]) + ', ' + fx(mm[0][1]) + ' over ' + fx(mm[1][0]) + ', ' + fx(mm[1][1]) + ', so its small det is' });
      lines.push({ t: br(mm[0][0]) + ' × ' + br(mm[1][1]) + ' − ' + br(mm[0][1]) + ' × ' + br(mm[1][0]) + ' = ' + (ask === 'minor' ? '?' : fx(det2(mm))), cls: 'tb' });
    } else if (s.expand && n === 3) {
      var a = [0, 1, 2].map(function (k) { return det2(minorOf(m, k)); });
      lines.push({ t: 'det = ' + fx(m[0][0]) + ' × ' + br(a[0]) + ' − ' + br(m[0][1]) + ' × ' + br(a[1]) + ' + ' + br(m[0][2]) + ' × ' + br(a[2]) });
      lines.push({ t: 'det = ' + fx(m[0][0] * a[0]) + ' − ' + br(m[0][1] * a[1]) + ' + ' + br(m[0][2] * a[2]) + ' = ' + (ask === 'det' ? '?' : fx(d)), cls: 'tb' });
    } else if (n === 2 && s.det !== false) {
      lines.push({ t: fx(m[0][0]) + ' × ' + fx(m[1][1]) + ' = ' + fx(m[0][0] * m[1][1]), cls: 'tn' });
      lines.push({ t: br(m[0][1]) + ' × ' + br(m[1][0]) + ' = ' + fx(m[0][1] * m[1][0]), cls: 'ta' });
      lines.push({ t: 'det = ' + fx(m[0][0] * m[1][1]) + ' − ' + fx(m[0][1] * m[1][0]) + ' = ' + (ask === 'det' ? '?' : fx(d)), cls: 'tb' });
    } else if (s.det) lines.push({ t: 'det = ' + (ask === 'det' ? '?' : fx(d)), cls: 'tb' });
    return lines;
  }
  // The working, one line under another, in a band under the drawing.
  function band(g, lines, x0, y) {
    var lab = add(g, 'g', {});
    lines.forEach(function (L) {
      var parts = L.t.split('?');
      if (parts.length > 1) {   // a "?" on a tag where the asked number goes
        txt(lab, x0, y, L.cls || 't', 'start', parts[0]);
        askTag(lab, x0 + wOf(parts[0]) + 4, y - 6, 34, '?', 'start');
        if (parts[1]) txt(lab, x0 + wOf(parts[0]) + 44, y, L.cls || 't', 'start', parts[1]);
      } else txt(lab, x0, y, L.cls || 't', 'start', L.t);
      y += 25;
    });
    return y;
  }
  function drawEqs(g, s, ask, m, e) {
    var back = add(g, 'g', {}), lab = add(g, 'g', {});
    var EX = G0 + 8;   // clear of load C's value
    txt(lab, EX, rowY(0) - RH / 2 - 18, 'ta', 'start', 'one equation for each mesh');
    for (var r = 0; r < 3; r++) {
      var y = rowY(r);
      if (s.mesh === r + 1) add(back, 'rect', { class: 'row', x: EX - 4, y: y - RH / 2 + 1, width: 230, height: RH - 2, rx: 4 });
      if (ask === 'eq' + (r + 1)) { txt(lab, EX, y + 6, 'eq', 'start', fx(e[r]) + ' = '); askTag(lab, EX + 44, y, 150, '?', 'start'); continue; }
      var t = fx(e[r]) + ' = ';
      for (var c = 0; c < 3; c++) {
        var v = m[r][c], term = (Math.abs(v) === 1 ? '' : fx(Math.abs(v))) + 'I_' + (c + 1);
        t += c === 0 ? (v < 0 ? '−' : '') + term : (v < 0 ? ' − ' : ' + ') + term;
      }
      txt(lab, EX, y + 6, 'eq', 'start', t);
    }
  }

  // ---- draw ----
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), o = last.o, p = last.p;
    while (art.firstChild) art.removeChild(art.firstChild);
    var g = add(art, 'g', {}), words;
    var hot = !!s.link || ((s.controls || []).indexOf('Rlink') >= 0 && ask !== 'Rlink');
    if (s.view === 'two') {
      var L2 = drawGrid(g, s, o, ask, TWO.m, TWO.e, TWO.names, 140, false);
      var yEnd = band(g, L2, 140, ROW0 + 40 + 20 + 34);
      svg.setAttribute('viewBox', '0 ' + (ROW0 - 62) + ' 560 ' + (yEnd - ROW0 + 50));
      words = 'The grid of two supplies sharing a load: 6, −4 over −4, 8, times I_A and I_B, equals 28 and −24.' + (ask === 'det' ? ' Its determinant is the question.' : '');
    } else {
      var m = gridOf(+p.Rlink), e = [EMF, 0, 0];
      drawNet(g, s, o, ask, hot);
      var right = s.right || 'grid', L3 = [];
      if (right === 'grid') L3 = drawGrid(g, s, o, ask, m, e, ['I_1', 'I_2', 'I_3'], G0, hot);
      else if (right === 'eqs') drawEqs(g, s, ask, m, e);
      if (s.nodes) L3.push(nodeLine(o, ask));
      var yb = band(g, L3, 16, YB + 56);
      void yb;
      svg.setAttribute('viewBox', '0 0 560 ' + (L3.length ? yb - 13 : YB + 34));
      words = 'A 24 V supply with 1 Ω inside feeds load B through a 2 Ω feed and load C through a 3 Ω feed; a ' + fx(+p.Rlink) + ' Ω link joins the loads. Three clockwise mesh currents.' +
        (right === 'grid' ? ' Beside it, the grid of resistances times the currents equals the EMFs, 24, 0 and 0.' : right === 'eqs' ? ' Beside it, one equation for each mesh.' : '');
    }
    svg.setAttribute('aria-label', words);
  }
  function arrange() {
    var s = S(), ask = askOf(), want = s.controls || [];
    var gives = /^(det|I\d|Ilink|D\d|r\dc\d|row\d|eq\d|V[SBC]|minor|Rlink)$/.test(ask);
    if (cLink && cLink.el) cLink.el.style.display = s.view !== 'two' && want.indexOf('Rlink') >= 0 && !gives ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { link: deep({ min: 1, max: 5, step: 1, value: 1 }, lesson.link) };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 334', width: '100%', role: 'img', 'aria-label': 'A three-mesh network and its grid' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    cLink = K.control({ id: 'Rlink', label: 'Link resistance', min: cfg.link.min, max: cfg.link.max, step: cfg.link.step, value: cfg.link.value, fmt: function (v) { return fx(v) + ' Ω'; }, into: card.controls });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand.
    K.check('The mesh rule writes the grid: each mesh\'s whole ohms on the diagonal (6, 6, 6 at a 1 Ω link), minus the shared ohms elsewhere (load B\'s 3, the 2 Ω feed, the link\'s 1), mirrored across the diagonal', function () {
      var m = gridOf(1), mir = [0, 1, 2].every(function (i) { return [0, 1, 2].every(function (j) { return m[i][j] === m[j][i]; }); });
      return mir && m[0][0] === 6 && m[1][1] === 6 && m[2][2] === 6 && m[0][1] === -3 && m[0][2] === -2 && m[1][2] === -1;
    });
    K.check('Expanding along the top row: the small determinants are 35, −20 and 15, so det = 6 × 35 − (−3) × (−20) + (−2) × 15 = 120', function () {
      var m = gridOf(1);
      return det2(minorOf(m, 0)) === 35 && det2(minorOf(m, 1)) === -20 && det2(minorOf(m, 2)) === 15 && det3(m) === 120;
    });
    K.check('Cramer: the swapped determinants are 840, 480 and 360, so I_1 = 7 A, I_2 = 4 A, I_3 = 3 A and the link carries 1 A from B to C', function () {
      var o = K.at({ Rlink: 1 });
      return o.D1 === 840 && o.D2 === 480 && o.D3 === 360 && K.near(o.I1, 7, 1e-12) && K.near(o.I2, 4, 1e-12) && K.near(o.I3, 3, 1e-12) && K.near(o.Ilink, 1, 1e-12);
    });
    K.check('Checked with volts and Kirchhoff: the terminal is at 17 V, load B at 9 V and load C at 8 V, so the link\'s 1 V drives 1 A through 1 Ω; the currents at B balance (4 in, 3 down, 1 across)', function () {
      var o = K.at({ Rlink: 1 });
      return K.near(o.VS, 17, 1e-12) && K.near(o.VB, 9, 1e-12) && K.near(o.VC, 8, 1e-12) && K.near((o.VB - o.VC) / 1, o.Ilink, 1e-12) && K.near(o.I1 - o.I3, (o.I1 - o.I2) + o.Ilink, 1e-12) && K.near(o.VB / LB, o.I1 - o.I2, 1e-12);
    });
    K.check('A 5 Ω link: det 260, the link carries about 0.46 A and the supply about 6.92 A; a 2 Ω link: det 155, I_2 = 3.87 A, I_3 = 3.10 A, about 0.77 A in the link', function () {
      var a = K.at({ Rlink: 5 }), b = K.at({ Rlink: 2 });
      return a.det === 260 && fx(a.Ilink) === '0.46' && fx(a.I1) === '6.92' && b.det === 155 && fx(b.I2) === '3.87' && fx(b.I3) === '3.1' && fx(b.Ilink) === '0.77';
    });
    K.check('The 2 × 2 grid of two supplies sharing a load: det = 6 × 8 − (−4) × (−4) = 32, and Cramer gives I_A = (28 × 8 − (−4) × (−24)) ÷ 32 = 4 A', function () {
      return det2(TWO.m) === 32 && det2(swapCol(TWO.m, TWO.e, 0)) / 32 === 4;
    });
  }

  function show(state) {
    state = state || {};
    if (!cLink) return;
    if (state.Rlink != null) cLink.set(state.Rlink, true);
  }

  return { mount: mount, show: show };
})();
