/* ===== The field: Module 3's canvas for lessons i1 to i3 (Electromagnetism and passive components) =====
   Magnetic fields drawn as field lines: round a bar magnet (N to S outside it), round a straight wire
   seen end-on (a dot: current out of the page; a cross: into it) with the right-hand grip, through a
   coil (a solenoid) with or without an iron core, through an area (flux and flux density), and a
   conductor in a field pushed by the motor effect with Fleming's left-hand rule. Every line drawing is
   computed from the currents (each wire's rings add up), so the lines bunch, cancel and bend as the
   real field does; the spacing is a picture, the numbers are in the card's readouts.

   LESSON (optional `const LESSON = {...}` in the lesson's card file). A kit slider's range is fixed
   when it is made, so the ranges are set once per lesson here, not per step. Each is {min, max, step, value}:
     I      the current in A (default 0 to 10 A in 0.5 A steps, opening on 4 A; a coil lesson might use
            0 to 2 A in 0.1 A steps)
     N      the coil's turns (default 50 to 500 in steps of 50, opening on 200)
     lc     the coil's length in m (default 0.05 to 0.5 m in 0.05 m steps, opening on 0.2 m)
     lw     the conductor's length in the field in m (default 0.05 to 0.5 m in 0.05 m steps, opening on 0.2 m)
     B      the flux density in T for the flux and force views (default 0.05 to 1 T in 0.05 T steps, opening on 0.5 T)
     A      the area in m² for the flux view (default 0.001 to 0.01 m² in 0.0005 m² steps, opening on 0.004 m²)
   and two plain numbers:
     mur    the iron core's relative permeability μr, an example value labelled as one (default 1000)
     area   the coil's cross-section area in m², for the flux through it (default 0.0004 m², 2 cm by 2 cm)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'magnet' (default: a bar magnet and its field lines) | 'wire' (a straight wire seen end-on) |
                'solenoid' (a coil cut through along its length: dots on its top row, crosses on its bottom row) |
                'flux' (looking along a field: each dot a line coming towards you, and a square frame of area A) |
                'force' (a conductor in the field between two poles: the motor effect)
     I, N, lc, lw, B, A   set on entering the step (left out: kept as they were)
     dir        'out' | 'in': the current in the wire or conductor, out of the page (a dot) or into it (a cross)
                (default 'out'); also a choice Dan can use (controls 'dir')
     rev        true: the coil's current reversed (default false: dots on top, so the field inside points right
                and the right-hand end is north); also a toggle (controls 'rev')
     core       true: an iron core in the coil (default false); also a toggle (controls 'core')
     north      'left' (default) | 'right': which end of the bar magnet is north, or which pole piece is north in
                the force view (the field runs from north to south)
     pos        the compass's place round the magnet, in degrees (0 = right of the magnet, 90 = above it)
     controls   what Dan may use: any of 'I', 'N', 'lc', 'lw', 'B', 'A', 'dir', 'rev', 'core', 'pos'. Defaults by
                view: magnet ['pos'], wire ['I', 'dir'], solenoid ['I', 'rev'], flux ['B', 'A'], force ['I', 'B'].
                Use two sliders at most. A slider the open question asks about is hidden until it is answered.
     compass    true: compasses (magnet: one compass Dan can drag round it, or move with 'pos'; wire: eight round
                it, each needle's filled end pointing along the field)
     grip       true: the right-hand grip drawn as a hand (wire: thumb along the current, fingers curling with
                the field; solenoid: fingers along the current in the turns, thumb pointing to the north end, in a
                panel in the top-left corner; the coil moves right while it shows, so every turn stays clear of it)
     look       force view only: 'end' (default: the conductor seen end-on, its field bending the poles' field into
                the catapult shape) | 'plan' (from above: the field into the page, the conductor across it, so the
                length in the field shows)
     fleming    true (force view): Fleming's left-hand rule beside it, three arrows at right angles: field (first
                finger), current (second finger), force (thumb)
     triangle   flux view: 'ΦBA', the three-letter triangle (Φ on top, B and A below); cover: the letter he wants
                ('B' leaves B = Φ ÷ A read out under it). A rule with a product in a corner gets no triangle.
                solenoid view: any three-letter triangle, such as 'VIR' with cover 'I' for a coil's current
                (I = V ÷ R), drawn small in a panel in the top-left corner, only once the step's question is
                answered (it would hint while one is open) and never with the grip. A step's `why` that covers a
                letter of the triangle sets it, so the picture shows the triangle the words use.
     rule       a rule written on the canvas in one line: 'mmf' (F = N × I), 'H' (H = N × I ÷ l), 'B' (B = μ0 μr H),
                'flux' (Φ = B × A), 'force' (F = B × I × l)
     readouts   the card's readouts on this step, any of 'mmf' (magnetomotive force, At), 'H' (field strength, A/m),
                'Bc' (the coil's flux density, T), 'phic' (the flux through the coil, Wb), 'phi' (the flux through the
                frame, Wb), 'F' (the force, N). Default none. They are the only home of those numbers: the canvas
                never prints them. A given that is neither a shown slider nor a readout is labelled on the canvas.
     ask        what the open question asks, shown as "?" until the answer: 'pole' (which end is north: the N and S
                and every arrow that gives it away hide) | 'compass' (the needle) | 'dir' (which way the field goes
                round the wire: its arrows, needles and the hand hide) | 'current' (the wire's dot or cross, and the
                hand) | 'mmf' | 'H' | 'Bc' | 'phic' | 'phi' | 'B' (the B slider hides) | 'F' (the force arrow's size) |
                'fdir' (which way the force acts: its arrow, and the thumb's arrow in Fleming's rule)

   The drawings: a straight wire's rings sit where its field takes fixed strengths, so they reach further and
   crowd closer as the current grows. A coil's lines are spaced by its flux density on a compressed scale
   (an iron core's field is hundreds of times stronger than can be drawn; the canvas says so). In the force
   view the wire's own field is drawn far stronger than it is beside a real magnet's, so its bend shows.
   An iron core saturates near 1.6 T (an example limit): past it B = μ0 μr H no longer holds, and a red
   warning says so while the readout holds at 1.6 T.
   Lettering: the rules on the canvas (class trule) and its lone symbols (class tl: the length l, the givens I = 4.0 A)
   are set in the monospace face (field.css), where l and I look different; the slider labels name no lone l.
   Fitting a laptop (about 650 px for the whole card): two sliders and one row of readouts fit; a choice or toggle as
   well (the current's direction, the core) needs one slider fewer.
*/
const CANVAS = (function () {
  // ---- constants: every number on the canvas is a control, one of these, or worked by a rule shown ----
  var MU0 = 4 * Math.PI * 1e-7;   // the magnetic constant, T m/A
  var BSAT = 1.6;                 // T: where an iron core saturates (an example limit for soft iron)
  var W = 560;

  var cfg, card, svg, art, ui, compUI, last = null;
  var C = {}, RO = {};
  var cache = {};

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view || 'magnet'; }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function decs(step) { var s = String(step); return s.indexOf('.') < 0 ? 0 : s.length - s.indexOf('.') - 1; }

  // ---- numbers as the canvas writes them: three figures and an SI prefix (628 µT, 2.00 mWb) ----
  var PRE = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n']];
  function si(v, unit) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-12) return '0 ' + unit;
    var a = +Math.abs(v).toPrecision(3), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0] * 0.9995) { k = PRE[i]; break; }
    return (v < 0 ? '−' : '') + (a / k[0]).toPrecision(3) + ' ' + k[1] + unit;
  }
  function plain(v, d, unit) { return K.fmt(v, { decimals: d }) + (unit ? ' ' + unit : ''); }

  // ---- the model ----
  function solve(p) {
    var N = +p.N, I = +p.I, lc = +p.lc, mur = p.core ? cfg.mur : 1;
    var mmf = N * I, H = mmf / lc, Bl = MU0 * mur * H, sat = p.core && Bl > BSAT ? 1 : 0, Bc = sat ? BSAT : Bl;
    return { mmf: mmf, H: H, Bc: Bc, phic: Bc * cfg.area, sat: sat, phi: +p.B * +p.A, F: +p.B * I * +p.lw };
  }

  // ---- the field of straight currents seen end-on: rings that add up ----
  // A list of wires {x, y, s} (s = +1 out of the page, −1 into it; e softens the middle) and a steady field u
  // (along x) in drawing units. psi is constant along a field line, so its contours are the lines, and equal
  // steps of psi put equal flux between neighbours: the lines crowd where the field is strong.
  function psiOf(ws, u, e) {
    return function (x, y) {
      var p = u * y;
      for (var k = 0; k < ws.length; k++) { var w = ws[k], dx = x - w.x, dy = y - w.y; p += w.s * 0.5 * Math.log(dx * dx + dy * dy + e * e); }
      return p;
    };
  }
  // The field there (screen x right, y down): a current out of the page turns anticlockwise on screen.
  function fieldOf(ws, u, e) {
    return function (x, y) {
      var bx = u, by = 0;
      for (var k = 0; k < ws.length; k++) { var w = ws[k], dx = x - w.x, dy = y - w.y, r2 = dx * dx + dy * dy + e * e; bx += w.s * dy / r2; by -= w.s * dx / r2; }
      return [bx, by];
    };
  }
  // Contour lines of fn at the given levels over box [x0, y0, x1, y1], joined into polylines.
  function contours(fn, box, h, levels, skip) {
    var x0 = box[0], y0 = box[1], nx = Math.ceil((box[2] - x0) / h), ny = Math.ceil((box[3] - y0) / h), W1 = nx + 1;
    var P = new Float64Array(W1 * (ny + 1)), i, j;
    for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) P[j * W1 + i] = fn(x0 + i * h, y0 + j * h);
    var L = levels.slice().sort(function (a, b) { return a - b; });
    var segs = L.map(function () { return []; });
    function lo(v) { var a = 0, b = L.length; while (a < b) { var m = (a + b) >> 1; if (L[m] < v) a = m + 1; else b = m; } return a; }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var X = x0 + i * h, Y = y0 + j * h;
      if (skip && skip(X + h / 2, Y + h / 2)) continue;
      var a = P[j * W1 + i], b = P[j * W1 + i + 1], c = P[(j + 1) * W1 + i + 1], e = P[(j + 1) * W1 + i];
      var mn = Math.min(a, b, c, e), mx = Math.max(a, b, c, e);
      for (var k = lo(mn); k < L.length && L[k] <= mx; k++) {
        var v = L[k], q = [];
        q.push((a < v) !== (b < v) ? [X + h * (v - a) / (b - a), Y] : null);
        q.push((b < v) !== (c < v) ? [X + h, Y + h * (v - b) / (c - b)] : null);
        q.push((e < v) !== (c < v) ? [X + h * (v - e) / (c - e), Y + h] : null);
        q.push((a < v) !== (e < v) ? [X, Y + h * (v - a) / (e - a)] : null);
        var got = q.filter(function (z) { return z; });
        if (got.length === 2) segs[k].push([got[0], got[1]]);
        else if (got.length === 4) {
          if (((a + b + c + e) / 4 < v) === (a < v)) { segs[k].push([q[0], q[1]]); segs[k].push([q[2], q[3]]); }
          else { segs[k].push([q[0], q[3]]); segs[k].push([q[1], q[2]]); }
        }
      }
    }
    var out = [];
    segs.forEach(function (list, k) { join(list).forEach(function (pl) { if (pl.length > 2) out.push({ level: L[k], k: k, pts: pl }); }); });
    return out;
  }
  // Segments end to end into polylines.
  function join(list) {
    var key = function (p) { return Math.round(p[0] * 100) + ',' + Math.round(p[1] * 100); };
    var ends = {}, used = new Uint8Array(list.length), out = [];
    list.forEach(function (s, i) { [0, 1].forEach(function (e) { var kk = key(s[e]); (ends[kk] = ends[kk] || []).push(i); }); });
    function next(p, from) { var l = ends[key(p)] || []; for (var n = 0; n < l.length; n++) if (!used[l[n]] && l[n] !== from) return l[n]; return -1; }
    for (var i = 0; i < list.length; i++) {
      if (used[i]) continue;
      used[i] = 1;
      var line = [list[i][0], list[i][1]], at = i, n;
      while ((n = next(line[line.length - 1], at)) >= 0) { used[n] = 1; var s = list[n]; line.push(key(s[0]) === key(line[line.length - 1]) ? s[1] : s[0]); at = n; }
      at = i;
      while ((n = next(line[0], at)) >= 0) { used[n] = 1; var t = list[n]; line.unshift(key(t[0]) === key(line[0]) ? t[1] : t[0]); at = n; }
      out.push(line);
    }
    return out;
  }
  function dOf(pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + r1(p[0]) + ' ' + r1(p[1]); }).join(''); }
  // Where each line crosses x = xa (inside y0..y1), for its arrowheads.
  function crossX(lines, xa, y0, y1) {
    var out = [];
    lines.forEach(function (ln) {
      for (var i = 1; i < ln.pts.length; i++) {
        var a = ln.pts[i - 1], b = ln.pts[i];
        if ((a[0] - xa) * (b[0] - xa) <= 0 && a[0] !== b[0]) {
          var y = a[1] + (xa - a[0]) / (b[0] - a[0]) * (b[1] - a[1]);
          if (y > y0 && y < y1) out.push({ x: xa, y: y, k: ln.k });
        }
      }
    });
    return out;
  }
  function head(g, x, y, ang, size, cls) {   // a filled arrowhead with its tip at (x, y), pointing along ang
    var c = Math.cos(ang), s = Math.sin(ang), L = size * 1.5, Wd = size * 0.85;
    add(g, 'path', { class: cls || 'ah', d: 'M' + r1(x + L * 0.5 * c) + ' ' + r1(y + L * 0.5 * s) + 'L' + r1(x - L * 0.5 * c - Wd * s) + ' ' + r1(y - L * 0.5 * s + Wd * c) + 'L' + r1(x - L * 0.5 * c + Wd * s) + ' ' + r1(y - L * 0.5 * s - Wd * c) + 'Z' });
  }
  function arrow(g, x1, y1, x2, y2, cls, size) {   // a straight arrow, shaft and head
    var ang = Math.atan2(y2 - y1, x2 - x1), L = size * 1.5;
    add(g, 'line', { class: cls, x1: r1(x1), y1: r1(y1), x2: r1(x2 - Math.cos(ang) * L * 0.6), y2: r1(y2 - Math.sin(ang) * L * 0.6) });
    head(g, x2 - Math.cos(ang) * L * 0.5, y2 - Math.sin(ang) * L * 0.5, ang, size, cls + 'h');
  }

  // ---- labels: text on a backing pill, so the field lines under it stop short of the letters ----
  var PILL = { pole: 20, trule: 19 };
  function textW(t, size, mono) { return String(t).length * size * (mono ? 0.62 : 0.56) + 10; }
  function pill(g, x, y, text, cls, anchor) {
    var c0 = String(cls || 't').split(' ')[0], mono = /\b(trule|tl)\b/.test(String(cls));   // rules and symbols are set in the monospace face
    var size = PILL[c0] || 16, w = textW(text, size, mono), h = size + 10;
    var x0 = anchor === 'start' ? x - 5 : anchor === 'end' ? x - w + 5 : x - w / 2;
    add(g, 'rect', { class: 'pill', x: r1(x0), y: r1(y - h / 2 - size * 0.32), width: r1(w), height: h, rx: 6 });
    return add(g, 'text', { class: cls || 't', x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' }, text);
  }
  function askTag(g, x, y, w, text, h) {   // a "?" on an amber tag: what the open question asks
    h = h || 36;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function mark(g, x, y, kind, s, cls) {   // a dot (out of the page) or a cross (into it)
    if (kind === 'out') add(g, 'circle', { class: 'dotc', cx: r1(x), cy: r1(y), r: r1(s * 0.6) });
    else if (kind === 'in') add(g, 'path', { class: cls || 'xc', d: 'M' + r1(x - s) + ' ' + r1(y - s) + 'L' + r1(x + s) + ' ' + r1(y + s) + 'M' + r1(x - s) + ' ' + r1(y + s) + 'L' + r1(x + s) + ' ' + r1(y - s) });
  }
  function conductor(g, x, y, kind, r) { add(g, 'circle', { class: 'cond', cx: r1(x), cy: r1(y), r: r }); mark(g, x, y, kind, r * 0.55); }
  // A compass: its case and a needle whose filled end points along the field. empty: a "?".
  function compass(g, x, y, ang, o) {
    var c = add(g, 'g', { transform: 'translate(' + r1(x) + ' ' + r1(y) + ')' });
    add(c, 'circle', { class: 'case', r: o.r || 14 });
    if (o.empty) { add(c, 'text', { class: 'qs', x: 0, y: 6, 'text-anchor': 'middle' }, '?'); return c; }
    var n = add(c, 'g', { transform: 'rotate(' + r1(ang * 180 / Math.PI) + ')' }), L = (o.r || 14) - 3;
    add(n, 'path', { class: o.grey ? 'nS off' : 'nS', d: 'M' + (-L) + ' 0L0 -3.6L0 3.6Z' });
    add(n, 'path', { class: o.grey ? 'nN off' : 'nN', d: 'M' + L + ' 0L0 -3.6L0 3.6Z' });
    add(n, 'circle', { class: 'pin', r: 1.4 });
    return c;
  }

  // ---- the right hand: a fist round a wire, thumb along the current, fingers curling with the field ----
  // Drawn thumb-up and turned by rot degrees (90: thumb to the right). Returns where the labels go.
  function hand(g, cx, cy, rot, sc) {
    var h = add(g, 'g', { transform: 'translate(' + r1(cx) + ' ' + r1(cy) + ') rotate(' + rot + ') scale(' + sc + ')' });
    add(h, 'line', { class: 'gwire', x1: 0, y1: 86, x2: 0, y2: -80 });
    head(h, 0, -90, -Math.PI / 2, 8, 'ghead');
    add(h, 'path', { class: 'curlb', d: 'M-44 60A44 13 0 0 1 44 60' });   // the back of the curl, behind the wire
    add(h, 'path', { class: 'fist', d: 'M-6 -26C-22 -31 -40 -22 -42 -4L-46 30L-74 84L-42 96L-16 42C-8 36 -4 30 -6 26Z' });   // the back of the hand and the wrist
    add(h, 'rect', { class: 'fist', x: -9, y: -66, width: 18, height: 48, rx: 9 });   // the thumb, along the wire
    [-24, -10, 4, 18].forEach(function (y) { add(h, 'rect', { class: 'fist', x: -16, y: y, width: 46, height: 14, rx: 7 }); });   // four fingers round it
    add(h, 'path', { class: 'curl', d: 'M-44 60A44 13 0 0 0 33.7 68.4' });   // the front of the curl
    head(h, 37.5, 66.4, -0.34, 7, 'ah');
  }

  // ---- the rule's triangle (CLAUDE.md: three single values only, so Φ = B × A may have one) ----
  // sc (optional, default 1) draws the triangle and its letters smaller, for a corner panel; the words keep their size,
  // the rule sits closer under it and the 'one over: divide' line is left out.
  function drawTriangle(g, s, cx, ty, sc) {
    var L3 = Array.from(String(s.triangle)).filter(function (ch) { return /\S/.test(ch); });
    if (L3.length !== 3) return;
    var top = L3[0], lf = L3[1], rt = L3[2], cov = s.cover && L3.indexOf(s.cover) >= 0 ? s.cover : '';
    sc = sc || 1;
    var t = add(g, 'g', { transform: 'translate(' + cx + ' ' + ty + ')' + (sc !== 1 ? ' scale(' + sc + ')' : '') });
    var w = 150, h = 130, mid = h * 0.52, bot = h;
    add(t, 'path', { class: 'tri', d: 'M0 0L' + (w / 2) + ' ' + bot + 'L' + (-w / 2) + ' ' + bot + 'Z' });
    add(t, 'line', { class: 'tri', x1: r1(-w * 0.27), y1: r1(mid), x2: r1(w * 0.27), y2: r1(mid) });
    add(t, 'line', { class: 'tri', x1: 0, y1: r1(mid), x2: 0, y2: bot });
    var spots = {}; spots[top] = [0, mid - 14]; spots[lf] = [-w * 0.2, bot - 18]; spots[rt] = [w * 0.2, bot - 18];
    [top, lf, rt].forEach(function (k) {
      var at = spots[k];
      if (k === cov) add(t, 'rect', { class: 'cover', x: r1(at[0] - 17), y: r1(at[1] - 24), width: 34, height: 32, rx: 6 });
      else add(t, 'text', { class: 'tlet', x: r1(at[0]), y: r1(at[1]), 'text-anchor': 'middle' }, k);
    });
    var rule = !cov || cov === top ? top + ' = ' + lf + ' × ' + rt : cov === lf ? lf + ' = ' + top + ' ÷ ' + rt : rt + ' = ' + top + ' ÷ ' + lf;
    var yb = ty + h * sc;
    add(g, 'text', { class: cov ? 'ta tl' : 'ta', x: cx, y: ty - (sc < 1 ? 14 : 22), 'text-anchor': 'middle' }, cov ? 'cover ' + cov : 'the triangle');
    add(g, 'text', { class: 'trule', x: cx, y: yb + (sc < 1 ? 26 : 38), 'text-anchor': 'middle' }, rule);
    if (cov && sc >= 1) add(g, 'text', { class: 'tm', x: cx, y: yb + 62, 'text-anchor': 'middle' }, cov === top ? 'side by side: multiply' : 'one over: divide');
  }
  var RULES = { mmf: 'F = N × I', H: 'H = N × I ÷ l', B: 'B = μ0 μr H', flux: 'Φ = B × A', force: 'F = B × I × l' };

  // ---- what a step shows: controls, readouts, givens ----
  var DEF = { magnet: ['pos'], wire: ['I', 'dir'], solenoid: ['I', 'rev'], flux: ['B', 'A'], force: ['I', 'B'] };
  function wants(s) { return s.controls || DEF[viewOf(s)] || []; }
  function shownCtl(id) { var s = S(), ask = askOf(); return wants(s).indexOf(id) >= 0 && !(ask === id || (ask === 'B' && id === 'B')); }
  function shownRO(id) { return (S().readouts || []).indexOf(id) >= 0; }

  // ================= the views =================
  // ---- the bar magnet: a magnet's field is a coil's, so it is drawn from the currents round its sides ----
  var MG = { cx: 280, cy: 168, hl: 116, hh: 27 };
  function magnetWires(sg) {
    var ws = [], M = 40;
    for (var i = 0; i < M; i++) {
      var x = MG.cx - MG.hl + (i + 0.5) * 2 * MG.hl / M;
      ws.push({ x: x, y: MG.cy - MG.hh, s: sg }, { x: x, y: MG.cy + MG.hh, s: -sg });
    }
    return ws;
  }
  function magnetLines(sg) {
    var key = 'mag' + sg;
    if (cache[key]) return cache[key];
    var ws = magnetWires(sg), e = 5, fn = psiOf(ws, 0, e);
    var a = fn(MG.cx, MG.cy - MG.hh + 3), b = fn(MG.cx, MG.cy + MG.hh - 3), n = 9, lev = [];
    for (var j = 0; j < n; j++) lev.push(a + (j + 0.5) * (b - a) / n);
    var inside = function (x, y) { return Math.abs(x - MG.cx) < MG.hl - 2 && Math.abs(y - MG.cy) < MG.hh - 2; };
    var lines = contours(fn, [0, 0, W, 336], 4, lev, inside);
    cache[key] = { lines: lines, field: fieldOf(ws, 0, e) };
    return cache[key];
  }
  function drawMagnet(g, s, p, ask) {
    var nLeft = (s.north || 'left') === 'left', sg = nLeft ? -1 : 1;   // the field inside runs S to N
    var m = magnetLines(sg), hideArrows = ask === 'pole' || ask === 'compass';
    var lg = add(g, 'g', {}), hg = add(g, 'g', {}), body = add(g, 'g', {}), lab = add(g, 'g', {});
    m.lines.forEach(function (ln) { add(lg, 'path', { class: 'fl', d: dOf(ln.pts) }); });
    if (!hideArrows) {
      // An arrowhead where each line crosses above and below the magnet's middle, and out past its ends.
      crossX(m.lines, MG.cx, 4, 332).forEach(function (c) {
        if (Math.abs(c.y - MG.cy) < MG.hh + 6) return;
        var f = m.field(c.x, c.y); head(hg, c.x, c.y, Math.atan2(f[1], f[0]), 6);
      });
      [MG.cx - MG.hl - 46, MG.cx + MG.hl + 46].forEach(function (xa) {
        crossX(m.lines, xa, MG.cy - 40, MG.cy + 40).forEach(function (c) { var f = m.field(c.x, c.y); head(hg, c.x, c.y, Math.atan2(f[1], f[0]), 6); });
      });
    }
    // The magnet: two halves, its north end and its south end.
    var xl = MG.cx - MG.hl, xr = MG.cx + MG.hl, y0 = MG.cy - MG.hh;
    add(body, 'rect', { class: 'mag', x: xl, y: y0, width: MG.hl, height: 2 * MG.hh });
    add(body, 'rect', { class: 'mag2', x: MG.cx, y: y0, width: MG.hl, height: 2 * MG.hh });
    add(body, 'rect', { class: 'magline', x: xl, y: y0, width: 2 * MG.hl, height: 2 * MG.hh });
    if (ask === 'pole') { askTag(lab, xl + 34, MG.cy, 44, '?', 34); askTag(lab, xr - 34, MG.cy, 44, '?', 34); }
    else {
      add(lab, 'text', { class: 'pole', x: xl + 32, y: MG.cy + 8, 'text-anchor': 'middle' }, nLeft ? 'N' : 'S');
      add(lab, 'text', { class: 'pole', x: xr - 32, y: MG.cy + 8, 'text-anchor': 'middle' }, nLeft ? 'S' : 'N');
    }
    var words = 'A bar magnet, ' + (ask === 'pole' ? 'its ends unmarked (the question)' : 'north at its ' + (nLeft ? 'left' : 'right') + ' end') +
      '. Its field lines leave one end and loop round to the other' + (hideArrows ? '' : ', running from north to south outside it') + '.';
    if (s.compass) {
      var th = (+p.pos) * Math.PI / 180, x = MG.cx + 212 * Math.cos(th), y = MG.cy - 128 * Math.sin(th), f = m.field(x, y);
      while (compUI.firstChild) compUI.removeChild(compUI.firstChild);
      compass(compUI, x, y, Math.atan2(f[1], f[0]), { r: 21, empty: ask === 'compass' });
      compUI.style.display = '';
      words += ' A compass sits beside it' + (ask === 'compass' ? ', its needle the question.' : ', its needle along the field line there.');
    } else compUI.style.display = 'none';
    return words;
  }

  // ---- the straight wire, end-on ----
  // Rings where the field takes the strengths 0.02 × √2ⁿ mT (μ0 I ÷ 2πr = 0.2 × I ÷ r, with r in mm and B in mT):
  // they grow out of the wire as the current rises and crowd closer near it. 1.5 drawing units a millimetre.
  var PXMM = 2.4, RMIN = 20, RMAX = 150;
  function ringsOf(I) {
    var out = [];
    if (!(Math.abs(I) > 0)) return out;
    for (var k = 0; k < 40; k++) { var b = 0.02 * Math.pow(2, k / 2), r = 0.2 * Math.abs(I) / b * PXMM; if (r >= RMIN && r <= RMAX) out.push({ r: r, k: k }); }
    return out;
  }
  function drawWire(g, s, p, ask) {
    var gripOn = !!s.grip, cx = gripOn ? 180 : 280, cy = 172, I = +p.I, out = p.dir !== 'in', sgn = out ? 1 : -1;
    var hideDir = ask === 'dir', hideCur = ask === 'current';
    var pan = add(g, 'g', {}), rg = add(g, 'g', {}), hg = add(g, 'g', {}), parts = add(g, 'g', {}), lab = add(g, 'g', {});
    var rings = ringsOf(I);
    rings.forEach(function (q) {
      add(rg, 'circle', { class: 'fl', cx: cx, cy: cy, r: r1(q.r) });
      if (hideDir) return;
      var b = (22.5 + 45 * (q.k % 8)) * Math.PI / 180, x = cx + q.r * Math.cos(b), y = cy + q.r * Math.sin(b);
      head(hg, x, y, b + (out ? -1 : 1) * Math.PI / 2, 6);   // out of the page: anticlockwise on screen
    });
    if (s.compass) {
      for (var m = 0; m < 8; m++) {
        var b2 = m * Math.PI / 4, x2 = cx + 104 * Math.cos(b2), y2 = cy + 104 * Math.sin(b2);
        if (hideDir) { if (m === 6) compass(parts, x2, y2, 0, { empty: true }); continue; }
        compass(parts, x2, y2, I > 0 ? b2 + (out ? -1 : 1) * Math.PI / 2 : -Math.PI / 2, { grey: !(I > 0) });
      }
    }
    add(parts, 'circle', { class: 'cond', cx: cx, cy: cy, r: 12 });
    if (hideCur) askTag(lab, cx, cy, 40, '?', 34);
    else mark(parts, cx, cy, out ? 'out' : 'in', 7.5);
    if (hideDir && !s.compass) askTag(lab, cx, cy - 122, 56, '?', 36);
    if (!shownCtl('I')) pill(lab, cx, 330, plain(I, decs(cfg.I.step), 'A') + ' in the wire', 'tm');
    if (gripOn && !hideDir && !hideCur) {
      add(pan, 'rect', { class: 'panelr', x: 346, y: 8, width: 206, height: 324, rx: 10 });
      add(lab, 'text', { class: 'tb', x: 449, y: 34, 'text-anchor': 'middle' }, 'Right-hand grip');
      hand(pan, 472, 182, out ? 0 : 180, 1.1);
      add(lab, 'text', { class: 'ta', x: 449, y: out ? 62 : 322, 'text-anchor': 'middle' }, 'thumb: current');
      add(lab, 'text', { class: 'ta', x: 449, y: out ? 322 : 62, 'text-anchor': 'middle' }, 'fingers: field');
    }
    var words = 'A straight wire seen end-on, its current ' + (hideCur ? 'the question' : (out ? 'coming out of the page (a dot)' : 'going into the page (a cross)')) + '. ';
    words += !(I > 0) ? 'No current, so no field.' : rings.length + ' rings of field circle it, closer together near the wire' + (hideDir ? '; which way they run is the question.' : ', running ' + (out ? 'anticlockwise' : 'clockwise') + '.');
    if (gripOn && !hideDir && !hideCur) words += ' Beside it, a right hand grips a wire: the thumb along the current, the fingers curling the way the field goes.';
    return words;
  }

  // ---- the solenoid, cut through along its length ----
  var SO = { cx: 280, cy: 170, a: 60, rc: 8 }, GRIPR = 218;   // GRIPR: the right edge of the grip panel
  // clear: the coil moves right (as far as the room on its right allows) so its first turn sits clear of x = clear.
  function coilGeom(p, clear) {
    var t = (+p.lc - cfg.lc.min) / ((cfg.lc.max - cfg.lc.min) || 1), Lp = 130 + 250 * K.clamp(t, 0, 1);
    var nd = Math.max(3, Math.min(Math.round(+p.N / 25), Math.floor(Lp / 21) + 1));
    var cx = SO.cx;
    if (clear) cx += K.clamp(clear + SO.rc + 8 - (SO.cx - Lp / 2), 0, Math.max(0, 500 - SO.cx - Lp / 2));
    var xs = []; for (var i = 0; i < nd; i++) xs.push(cx - Lp / 2 + i * Lp / (nd - 1));
    return { Lp: Lp, xs: xs, cx: cx };
  }
  // Lines through the bore: more for a stronger field, on a compressed scale (the core's field can't be drawn to scale).
  function lineCount(Bc) { return K.clamp(Math.round(3 + 1.6 * Math.log2(1 + Bc / 0.0005)), 3, 20); }   // 0.6 mT: 5 lines; 25 mT: 12; iron: 20
  function coilLines(geo, sg, n) {
    var key = 'coil' + geo.xs.length + '|' + r1(geo.Lp) + '|' + r1(geo.cx) + '|' + sg + '|' + n;
    if (cache[key]) return cache[key];
    var ws = [];
    geo.xs.forEach(function (x) { ws.push({ x: x, y: SO.cy - SO.a, s: sg }, { x: x, y: SO.cy + SO.a, s: -sg }); });
    var e = 1.5, fn = psiOf(ws, 0, e), gap = SO.a - SO.rc - 3;
    var a = fn(geo.cx, SO.cy - gap), b = fn(geo.cx, SO.cy + gap), lev = [];
    for (var j = 0; j < n; j++) lev.push(a + (j + 0.5) * (b - a) / n);
    var near = function (x, y) { for (var k = 0; k < ws.length; k++) if (Math.hypot(x - ws[k].x, y - ws[k].y) < SO.rc + 3) return true; return false; };
    var lines = contours(fn, [0, 0, W, 336], 3.5, lev, near);
    if (Object.keys(cache).length > 60) cache = {};
    cache[key] = { lines: lines, field: fieldOf(ws, 0, e) };
    return cache[key];
  }
  function drawSolenoid(g, s, p, o, ask) {
    var sg = p.rev ? -1 : 1, nRight = sg > 0, I = +p.I, on = I > 0, gripOn = !!s.grip && on && ask !== 'pole';
    var geo = coilGeom(p, gripOn ? GRIPR : 0), n = on ? lineCount(o.Bc) : 0, hideArrows = ask === 'pole';
    var cg = add(g, 'g', {}), lg = add(g, 'g', {}), hg = add(g, 'g', {}), parts = add(g, 'g', {}), pan = add(g, 'g', {}), lab = add(g, 'g', {});
    var x0 = geo.xs[0], x1 = geo.xs[geo.xs.length - 1];
    if (p.core) add(cg, 'rect', { class: 'core', x: r1(x0 - 18), y: SO.cy - SO.a + 15, width: r1(x1 - x0 + 36), height: 2 * SO.a - 30, rx: 3 });
    var m = n ? coilLines(geo, sg, n) : null;
    if (m) {
      m.lines.forEach(function (ln) { add(lg, 'path', { class: 'fl', d: dOf(ln.pts) }); });
      if (!hideArrows) {
        // An arrowhead on each line (every other one when they crowd), staggered so they never stack in a column.
        var every = n > 9 ? 2 : 1;
        [-46, 0, 46].forEach(function (dx, i) {
          crossX(m.lines, geo.cx + dx, 4, 332).forEach(function (c) {
            if (c.k % 3 !== i || (c.k % (3 * every)) >= 3 && every > 1) return;
            var f = m.field(c.x, c.y); head(hg, c.x, c.y, Math.atan2(f[1], f[0]), 6);
          });
        });
      }
    }
    geo.xs.forEach(function (x) {
      conductor(parts, x, SO.cy - SO.a, on ? (sg > 0 ? 'out' : 'in') : null, SO.rc);
      conductor(parts, x, SO.cy + SO.a, on ? (sg > 0 ? 'in' : 'out') : null, SO.rc);
    });
    // Its poles, at its ends: north where the lines leave.
    if (on) {
      if (ask === 'pole') { askTag(lab, x0 - 34, SO.cy, 44, '?', 34); askTag(lab, x1 + 34, SO.cy, 44, '?', 34); }
      else { pill(lab, x0 - 32, SO.cy + 9, nRight ? 'S' : 'N', 'pole'); pill(lab, x1 + 32, SO.cy + 9, nRight ? 'N' : 'S', 'pole'); }
    }
    if (p.core) pill(lab, geo.cx, SO.cy + SO.a + 40, 'iron core, μr ' + String(cfg.mur) + ' (an example)', 'tm');
    if (o.sat && ask !== 'Bc' && ask !== 'phic') pill(lab, 550, 24, 'Saturated: B = μ0 μr H fails', 'tw', 'end');
    else if (p.core && on) pill(lab, 550, 24, 'lines not to scale', 'tm', 'end');
    if (shownRO('phic')) pill(lab, geo.cx, SO.cy + SO.a + (p.core ? 66 : 40), 'coil area A = ' + K.fmt(cfg.area, { decimals: 4 }) + ' m²', 'tm');
    // Givens that are neither a shown slider nor a readout.
    var giv = [];
    if (!shownCtl('N')) giv.push(K.fmt(+p.N, { decimals: 0 }) + ' turns');
    if (!shownCtl('I')) giv.push(plain(I, decs(cfg.I.step), 'A'));
    if (!shownCtl('lc')) giv.push(K.fmt(+p.lc, { decimals: 2 }) + ' m long');
    if (giv.length) pill(lab, 12, 324, giv.join(', '), 't', 'start');
    if (gripOn) {
      add(pan, 'rect', { class: 'panelr', x: 6, y: 6, width: GRIPR - 6, height: 146, rx: 10 });
      hand(pan, 112, 82, nRight ? 90 : -90, 0.62);
      add(lab, 'text', { class: 'tn', x: 16, y: 26 }, 'thumb: north');
      add(lab, 'text', { class: 'tn', x: 16, y: 144 }, 'fingers: current');
    }
    // A rule's triangle (the V, I, R one for a coil's current) in the top-left corner, once the question is answered:
    // the triangle hints at what changes, so it never shows while one is open.
    var triOn = !!s.triangle && !gripOn && !ask;
    if (triOn) {
      add(pan, 'rect', { class: 'panelr', x: 6, y: 6, width: 150, height: 150, rx: 10 });
      drawTriangle(lab, s, 81, 42, 0.62);
    }
    var tl = Array.from(String(s.triangle || '')).filter(function (ch) { return /\S/.test(ch); }).join(', ');
    return 'A coil of wire cut through along its length' + (p.core ? ', an iron core inside it' : '') + '. ' +
      (on ? 'Its current comes out of the page along its ' + (sg > 0 ? 'top' : 'bottom') + ' row and goes in along the other. Its field lines run through the middle and loop round the outside, like a bar magnet\'s; ' +
        (ask === 'pole' ? 'which end is north is the question.' : 'north is its ' + (nRight ? 'right' : 'left') + ' end.') : 'No current flows, so there is no field.') +
      (o.sat ? ' The iron is saturated.' : '') +
      (gripOn ? ' Beside it, a right hand: the fingers curl along the current in the turns, the thumb points to north.' : '') +
      (triOn ? ' Beside it, the ' + tl + ' triangle' + (s.cover ? ' with ' + s.cover + ' covered.' : '.') : '');
  }

  // ---- flux through an area: looking along the field, each dot a line coming towards you ----
  var FX = { x0: 24, y0: 18, x1: 344, y1: 318 };
  function drawFlux(g, s, p, ask) {
    var tri = !!s.triangle, B = +p.B, A = +p.A;
    var cx = tri ? (FX.x0 + FX.x1) / 2 : 280, x0 = tri ? FX.x0 : 120, x1 = tri ? FX.x1 : 440;
    var cy = (FX.y0 + FX.y1) / 2, side = 250 * Math.sqrt(A / cfg.A.max);
    var frFill = add(g, 'g', {}), dots = add(g, 'g', {}), fr = add(g, 'g', {}), lab = add(g, 'g', {});
    add(g, 'rect', { class: 'region', x: x0, y: FX.y0, width: x1 - x0, height: FX.y1 - FX.y0, rx: 6 });
    g.insertBefore(g.lastChild, frFill);
    var gap = B > 0 ? 17 * Math.sqrt(cfg.B.max / B) : Infinity, caught = 0;
    var fx0 = cx - side / 2, fx1 = cx + side / 2, fy0 = cy - side / 2, fy1 = cy + side / 2;
    if (isFinite(gap)) {
      var nx = Math.floor((x1 - x0 - 10) / 2 / gap), ny = Math.floor((FX.y1 - FX.y0 - 10) / 2 / gap);
      for (var i = -nx; i <= nx; i++) for (var j = -ny; j <= ny; j++) {
        var x = cx + i * gap, y = cy + j * gap;
        if (x < x0 + 6 || x > x1 - 6 || y < FX.y0 + 6 || y > FX.y1 - 6) continue;
        var inF = x > fx0 && x < fx1 && y > fy0 && y < fy1;
        if (inF) caught++;
        add(dots, 'circle', { class: inF ? 'fdot in' : 'fdot', cx: r1(x), cy: r1(y), r: inF ? 4 : 3.2 });
      }
    }
    add(frFill, 'rect', { class: 'framef', x: r1(fx0), y: r1(fy0), width: r1(side), height: r1(side) });   // its area under the lines it catches
    add(fr, 'rect', { class: 'frame', x: r1(fx0), y: r1(fy0), width: r1(side), height: r1(side) });
    if (ask === 'phi') askTag(lab, cx, cy, 56, '?', 36);
    pill(lab, fx0 + 4, fy0 - 14, shownCtl('A') ? 'area A' : 'A = ' + K.fmt(A, { decimals: 4 }) + ' m²', 'ta', 'start');
    if (ask === 'B') askTag(lab, cx, FX.y1 - 20, 92, 'B = ?', 30);
    else if (!shownCtl('B')) pill(lab, cx, FX.y1 - 16, 'B = ' + K.fmt(B, { decimals: 2 }) + ' T', 't');
    if (tri) drawTriangle(lab, s, 458, 96);
    return 'Looking along a field: each dot is a field line coming towards you, ' + (ask === 'B' ? 'their crowding the question' : (B > 0 ? 'spaced more closely for a stronger field' : 'none, as there is no field')) +
      '. A square frame of area A catches ' + (ask === 'phi' ? 'a flux that is the question.' : caught + ' of them; the flux through it is the field\'s density times its area.') +
      (tri ? ' Beside it, the ' + s.triangle + ' triangle' + (s.cover ? ' with ' + s.cover + ' covered.' : '.') : '');
  }

  // ---- the force on a conductor: the motor effect ----
  // Slots: the rule (or a note) in the band above the field, the givens in the band below it.
  function drawForce(g, s, p, o, ask) {
    var plan = s.look === 'plan', fl = !!s.fleming, B = +p.B, I = +p.I, out = p.dir !== 'in';
    var nLeft = (s.north || 'left') === 'left', fsgn;   // the force's way on screen: −1 up, +1 down
    var hideF = ask === 'F' || ask === 'fdir', lab, words, top = null;
    var Fmax = cfg.B.max * cfg.I.max * cfg.lw.max, flen = o.F > 0 ? 18 + 84 * Math.sqrt(o.F / Fmax) : 0;
    var giv = [];
    if (!shownCtl('B') && ask !== 'B') giv.push('B = ' + K.fmt(B, { decimals: 2 }) + ' T');
    if (!shownCtl('I')) giv.push('I = ' + plain(I, decs(cfg.I.step), 'A'));
    if (!plan) {
      // Poles left and right, the field from N to S; the conductor end-on between them.
      var X0 = 70, X1 = fl ? 262 : 490, cx = (X0 + X1) / 2, cy = 172, ux = nLeft ? 1 : -1;
      fsgn = (out ? 1 : -1) * ux * -1;   // F = I l × B: current out of the page (+z) × field to the right (+x) = up
      var key = 'force|' + X1 + '|' + nLeft + '|' + out + '|' + B + '|' + I;
      var lines = cache[key];
      if (!lines) {
        // The poles' field, as dense as B (a line every 18 units at the top of the B slider), plus the wire's
        // rings, drawn far stronger than beside a real magnet: they balance 40 units out at the opening setting.
        var u = (B / cfg.B.max) * ux, kk = 40 * (cfg.B.value / cfg.B.max) / Math.max(cfg.I.value / cfg.I.max, 0.05);
        var ws = I > 0 ? [{ x: cx, y: cy, s: (out ? 1 : -1) * kk * I / cfg.I.max }] : [], f0 = psiOf(ws, u, 2);
        var fn = function (x, y) { return f0(x, y) - u * cy; }, D = 18, lev = [];
        var mn = Infinity, mxv = -Infinity;
        [[X0, 30], [X1, 30], [X0, 316], [X1, 316], [cx, 30], [cx, 316], [cx, cy - 16], [cx, cy + 16], [cx - 16, cy], [cx + 16, cy]].forEach(function (q) { var v = fn(q[0], q[1]); mn = Math.min(mn, v); mxv = Math.max(mxv, v); });
        for (var j = Math.floor(mn / D) - 1; j <= Math.ceil(mxv / D) + 1 && lev.length < 80; j++) lev.push((j + 0.5) * D);
        lines = { lines: contours(fn, [X0, 30, X1, 316], 3.5, lev, function (x, y) { return Math.hypot(x - cx, y - cy) < 17; }), field: fieldOf(ws, u, 2) };
        if (Object.keys(cache).length > 60) cache = {};
        cache[key] = lines;
      }
      var lg = add(g, 'g', {}), hg = add(g, 'g', {}), parts = add(g, 'g', {});
      lab = add(g, 'g', {});
      lines.lines.forEach(function (ln) { add(lg, 'path', { class: 'fl', d: dOf(ln.pts) }); });
      [X0 + 22, X1 - 22].forEach(function (xa) {
        crossX(lines.lines, xa, 36, 310).forEach(function (c) { var f = lines.field(c.x, c.y); head(hg, c.x, c.y, Math.atan2(f[1], f[0]), 6); });
      });
      add(parts, 'rect', { class: 'polep', x: 14, y: 30, width: X0 - 14, height: 286, rx: 4 });
      add(parts, 'rect', { class: 'polep', x: X1, y: 30, width: X0 - 14, height: 286, rx: 4 });
      add(parts, 'text', { class: 'pole', x: (14 + X0) / 2, y: 181, 'text-anchor': 'middle' }, nLeft ? 'N' : 'S');
      add(parts, 'text', { class: 'pole', x: X1 + (X0 - 14) / 2, y: 181, 'text-anchor': 'middle' }, nLeft ? 'S' : 'N');
      add(parts, 'circle', { class: 'cond', cx: cx, cy: cy, r: 13 });
      if (I > 0) mark(parts, cx, cy, out ? 'out' : 'in', 7.5);
      if (hideF) askTag(lab, cx + 46, cy - 58, 52, '?', 36);
      else if (o.F > 0) { arrow(lab, cx, cy + fsgn * 16, cx, cy + fsgn * (16 + flen), 'farr', 10); pill(lab, cx + 14, cy + fsgn * (16 + flen * 0.55) + 6, 'force', 'tf', 'start'); }
      if (!s.rule && I > 0 && B > 0) top = 'the wire\'s own field drawn stronger';
      if (fl) fleming(lab, 432, 170, { field: [ux, 0, 0], cur: [0, 0, out ? 1 : -1], force: [0, -fsgn, 0] }, hideF);
      words = 'A conductor seen end-on between a north and a south pole, its current ' + (out ? 'coming out of the page' : 'going into the page') +
        '. Its own rings of field add to the poles\' field on one side and cancel it on the other, so the lines bunch on one side and bend round it. ' +
        (hideF ? 'The force on it is the question.' : o.F > 0 ? 'The force pushes it ' + (fsgn < 0 ? 'up' : 'down') + ', from the bunched side towards the thin side.' : 'With no current or no field, there is no force.');
      if (s.rule) pill(lab, cx, 21, RULES[s.rule] || '', 'trule');
      else if (top) pill(lab, cx, 20, top, 'tm');
      if (giv.length) pill(lab, cx, 336, giv.join(', '), 't tl');
    } else {
      // From above: the field into the page (crosses) over a strip as wide as the length in the field; the
      // conductor runs across it, its current to the right; the force acts in the page, up the screen.
      var lw = +p.lw, wpx = 70 + 200 * K.clamp(lw / cfg.lw.max, 0, 1), cx2 = fl ? 168 : 280, cy2 = 186, rx0 = cx2 - wpx / 2, rx1 = cx2 + wpx / 2;
      var cur = s.current === 'left' ? -1 : 1;
      fsgn = -cur;   // field into the page (−z), current along +x: F = x × (−z) = +y, up the screen
      var reg = add(g, 'g', {}), parts2 = add(g, 'g', {});
      lab = add(g, 'g', {});
      add(reg, 'rect', { class: 'region', x: r1(rx0), y: 66, width: r1(wpx), height: 240, rx: 6 });
      var gap = B > 0 ? 18 * Math.sqrt(cfg.B.max / B) : Infinity;
      if (isFinite(gap)) {
        var nxx = Math.max(1, Math.floor((wpx - 8) / gap)), x00 = cx2 - (nxx - 1) * gap / 2;
        for (var ii = 0; ii < nxx; ii++) for (var yy = cy2 - gap * Math.floor(110 / gap); yy < 300; yy += gap) {
          if (Math.abs(yy - cy2) < 12 || yy < 74) continue;
          mark(reg, x00 + ii * gap, yy, 'in', 4, 'fx');
        }
      }
      var rodR = fl ? 320 : 536;
      add(parts2, 'line', { class: 'rod', x1: 24, y1: cy2, x2: rodR, y2: cy2 });
      if (I > 0) [rx0 - 34, cx2, rx1 + 34].forEach(function (x) { head(parts2, x, cy2, cur > 0 ? 0 : Math.PI, 7, 'carrh'); });
      add(parts2, 'path', { class: 'dim', d: 'M' + r1(rx0) + ' 312V328M' + r1(rx1) + ' 312V328M' + r1(rx0) + ' 320H' + r1(rx1) });
      pill(lab, cx2, 326, shownCtl('lw') ? 'l' : 'l = ' + K.fmt(lw, { decimals: 2 }) + ' m', 'tn tl');
      pill(lab, r1(rx0), 52, B > 0 ? 'field into the page' : 'no field', 'ta', 'start');
      if (hideF) askTag(lab, cx2 + 46, cy2 - 58, 52, '?', 36);
      else if (o.F > 0) { arrow(lab, cx2, cy2 + fsgn * 10, cx2, cy2 + fsgn * (10 + flen), 'farr', 10); pill(lab, cx2 + 14, cy2 + fsgn * (10 + flen * 0.55) + 6, 'force', 'tf', 'start'); }
      pill(lab, 26, cy2 + 30, 'current', 'tn', 'start');
      if (fl) fleming(lab, 432, 176, { field: [0, 0, -1], cur: [cur, 0, 0], force: [0, -fsgn, 0] }, hideF);
      if (giv.length) pill(lab, 12, 20, giv.join(', '), 't tl', 'start');
      if (s.rule) pill(lab, fl ? 316 : 548, 20, RULES[s.rule] || '', 'trule', 'end');
      words = 'From above: a field into the page over a strip ' + K.fmt(lw, { decimals: 2 }) + ' m wide, and a conductor across it carrying its current to the ' + (cur > 0 ? 'right' : 'left') + '. ' +
        (hideF ? 'The force on it is the question.' : o.F > 0 ? 'The force pushes it ' + (fsgn < 0 ? 'up' : 'down') + ' the page.' : 'With no current or no field, there is no force.');
    }
    if (fl) words += ' Beside it, Fleming\'s left-hand rule: first finger the field, second finger the current, thumb the force.';
    return words;
  }
  // Fleming's left-hand rule: three arrows at right angles, a word at each tip and the fingers listed below.
  // A direction [x, y, z] (x right, y up, z out of the page) is drawn with z on the slant: out of the page
  // down to the left, into it up to the right.
  function fleming(g, ox, oy, d, hideF) {
    var zOut = [d.field, d.cur, d.force].some(function (v) { return v[2] > 0; });   // an arrow slanting down to the left
    add(g, 'rect', { class: 'panelr', x: ox - 104, y: oy - 156, width: 226, height: 324, rx: 10 });
    add(g, 'text', { class: 'tb', x: ox + 9, y: oy - 128, 'text-anchor': 'middle' }, 'Left hand');
    [['Field', d.field, 'barr'], ['Current', d.cur, 'carr'], ['Force', d.force, 'farr']].forEach(function (a) {
      var v = a[1];
      if (a[0] === 'Force' && hideF) { askTag(g, ox - 52, oy - 68, 48, '?', 34); return; }
      var L = v[2] ? 64 : 80, tip = [ox + L * (v[0] - 0.62 * v[2]), oy - L * (v[1] - 0.5 * v[2])];
      arrow(g, ox, oy, tip[0], tip[1], a[2], 8);
      var tx, ty, anc;
      if (v[0]) { tx = tip[0] - v[0] * 10; ty = tip[1] + (v[0] < 0 && zOut ? -12 : 28); anc = v[0] > 0 ? 'end' : 'start'; }   // above it when the slanting arrow runs under it
      else if (v[1]) { tx = tip[0] + 14; ty = tip[1] + (v[1] > 0 ? 6 : 2); anc = 'start'; }
      else if (v[2] < 0) { tx = tip[0] + 10; ty = tip[1] - 10; anc = 'start'; }
      else { tx = tip[0]; ty = tip[1] + 26; anc = 'middle'; }
      add(g, 'text', { class: 'tb', x: r1(tx), y: r1(ty), 'text-anchor': anc }, a[0]);
    });
    add(g, 'circle', { class: 'node', cx: ox, cy: oy, r: 4 });
    ['first finger: field', 'second finger: current', 'thumb: force'].forEach(function (t, i) {
      add(g, 'text', { class: 'tm', x: ox - 92, y: oy + 112 + 20 * i }, t);
    });
  }

  // ================= draw =================
  var CROP = { magnet: '0 0 560 336', wire: '0 0 560 340', solenoid: '0 0 560 336', flux: '0 0 560 336', force: '0 0 560 348' };
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, o = last.o, v = viewOf(s), words = '';
    while (art.firstChild) art.removeChild(art.firstChild);
    var g = add(art, 'g', {});
    svg.setAttribute('viewBox', CROP[v] || CROP.magnet);
    if (v !== 'magnet' || !s.compass) compUI.style.display = 'none';
    if (v === 'wire') words = drawWire(g, s, p, ask);
    else if (v === 'solenoid') words = drawSolenoid(g, s, p, o, ask);
    else if (v === 'flux') words = drawFlux(g, s, p, ask);
    else if (v === 'force') words = drawForce(g, s, p, o, ask);
    else words = drawMagnet(g, s, p, ask);
    // The rule, in one line, where the view leaves room for it (the force view places its own; a triangle is the flux view's rule).
    if (s.rule && RULES[s.rule] && v !== 'force' && !(v === 'flux' && s.triangle)) {
      var rl = add(g, 'g', {});
      if (v === 'solenoid') pill(rl, 548, 324, RULES[s.rule], 'trule', 'end');
      else if (v === 'flux') pill(rl, 432, 302, RULES[s.rule], 'trule', 'end');
      else if (v === 'wire') pill(rl, 12, 24, RULES[s.rule], 'trule', 'start');
      else pill(rl, 12, 24, RULES[s.rule], 'trule', 'start');
    }
    svg.setAttribute('aria-label', words);
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), v = viewOf(s);
    ['I', 'N', 'lc', 'lw', 'B', 'A', 'pos'].forEach(function (id) { vis(C[id], shownCtl(id) && (id !== 'pos' || (v === 'magnet' && s.compass))); });
    vis(C.dir, shownCtl('dir') && (v === 'wire' || (v === 'force' && s.look !== 'plan')));
    vis(C.rev, shownCtl('rev') && v === 'solenoid');
    vis(C.core, shownCtl('core') && v === 'solenoid');
    var any = false;
    Object.keys(RO).forEach(function (k) { var on = shownRO(k); RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      I: deep({ min: 0, max: 10, step: 0.5, value: 4 }, lesson.I),
      N: deep({ min: 50, max: 500, step: 50, value: 200 }, lesson.N),
      lc: deep({ min: 0.05, max: 0.5, step: 0.05, value: 0.2 }, lesson.lc),
      lw: deep({ min: 0.05, max: 0.5, step: 0.05, value: 0.2 }, lesson.lw),
      B: deep({ min: 0.05, max: 1, step: 0.05, value: 0.5 }, lesson.B),
      A: deep({ min: 0.001, max: 0.01, step: 0.0005, value: 0.004 }, lesson.A),
      mur: lesson.mur || 1000,
      area: lesson.area || 0.0004,
    };
    cfg.Bref = MU0 * cfg.N.value * Math.max(cfg.I.value, cfg.I.step) / cfg.lc.value;   // the opening air-cored field: 5 lines

    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 336', width: '100%', role: 'img', 'aria-label': 'Magnetic field lines' });
    art = add(svg, 'g', {});
    ui = add(svg, 'g', {});
    compUI = add(ui, 'g', { class: 'compui' });
    card.fig.appendChild(svg);
    var A_ = function (v) { return plain(v, decs(cfg.I.step), 'A'); };
    C.I = K.control({ id: 'I', label: 'Current I', min: cfg.I.min, max: cfg.I.max, step: cfg.I.step, value: cfg.I.value, fmt: A_, into: card.controls });
    C.N = K.control({ id: 'N', label: 'Turns N', min: cfg.N.min, max: cfg.N.max, step: cfg.N.step, value: cfg.N.value, fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' turns'; }, into: card.controls });
    C.lc = K.control({ id: 'lc', label: 'Coil length', min: cfg.lc.min, max: cfg.lc.max, step: cfg.lc.step, value: cfg.lc.value, fmt: function (v) { return plain(v, Math.max(2, decs(cfg.lc.step)), 'm'); }, into: card.controls });
    C.lw = K.control({ id: 'lw', label: 'Length in the field', min: cfg.lw.min, max: cfg.lw.max, step: cfg.lw.step, value: cfg.lw.value, fmt: function (v) { return plain(v, Math.max(2, decs(cfg.lw.step)), 'm'); }, into: card.controls });
    C.B = K.control({ id: 'B', label: 'Flux density B', min: cfg.B.min, max: cfg.B.max, step: cfg.B.step, value: cfg.B.value, fmt: function (v) { return plain(v, Math.max(2, decs(cfg.B.step)), 'T'); }, into: card.controls });
    C.A = K.control({ id: 'A', label: 'Area A', min: cfg.A.min, max: cfg.A.max, step: cfg.A.step, value: cfg.A.value, fmt: function (v) { return plain(v, Math.max(4, decs(cfg.A.step)), 'm²'); }, into: card.controls });
    C.dir = K.choice({ id: 'dir', label: 'Current', options: [{ value: 'out', label: 'Out of the page' }, { value: 'in', label: 'Into the page' }], value: 'out', into: card.controls });
    C.rev = K.toggle({ id: 'rev', label: 'Reverse the current', value: false, into: card.controls });
    C.core = K.toggle({ id: 'core', label: 'Iron core', value: false, into: card.controls });
    C.pos = K.control({ id: 'pos', label: 'Compass round the magnet', min: 0, max: 345, step: 15, value: 90, fmt: function (v) { return K.fmt(v, { decimals: 0 }) + '°'; }, into: card.controls });
    K.drag(compUI, { control: 'pos', toValue: function (x, y) {
      var a = Math.atan2(-(y - MG.cy) / 128, (x - MG.cx) / 212) * 180 / Math.PI;
      return (Math.round(((a % 360) + 360) % 360 / 15) * 15) % 360;
    } });
    var unitsOf = { mmf: function (v) { return K.fmt(v, { decimals: 0 }) + ' At'; }, H: function (v) { return K.fmt(v, { decimals: 0 }) + ' A/m'; },
      Bc: function (v) { return si(v, 'T'); }, phic: function (v) { return si(v, 'Wb'); }, phi: function (v) { return si(v, 'Wb'); }, F: function (v) { return si(v, 'N'); } };
    [['mmf', 'Magnetomotive force'], ['H', 'Field strength H'], ['Bc', 'Flux density B'], ['phic', 'Flux Φ through the coil'], ['phi', 'Flux Φ'], ['F', 'Force F']].forEach(function (x) {
      RO[x[0]] = K.readout({ id: x[0], label: x[1], fmt: unitsOf[x[0]], into: card.readouts });
    });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand.
    var base = { I: 0.5, N: 200, lc: 0.2, lw: 0.2, B: 0.5, A: 0.004, dir: 'out', rev: false, core: false, pos: 90 };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    K.check('200 turns carrying 0.5 A make 100 At; over a 0.2 m coil that is H = 500 A/m', function () { var o = at2(); return K.near(o.mmf, 100, 1e-9) && K.near(o.H, 500, 1e-9); });
    K.check('In air B = μ0 H = 0.628 mT; an iron core with μr 1000 makes it 0.628 T, and past 1.6 T the iron saturates', function () {
      var a = at2(), f = at2({ core: true }), s = at2({ core: true, I: 2, lc: 0.05 });
      return K.near(a.Bc, 6.2832e-4, 1e-7) && K.near(f.Bc / a.Bc, 1000, 1e-6) && s.sat === 1 && s.Bc === BSAT;
    });
    K.check('0.5 T through a 0.004 m² frame is a flux of 2 mWb, so B = Φ ÷ A = 0.002 ÷ 0.004 = 0.5 T', function () { var o = at2(); return K.near(o.phi, 0.002, 1e-12) && K.near(o.phi / 0.004, 0.5, 1e-12); });
    K.check('F = BIl: 0.5 T, 4 A and 0.2 m give 0.4 N; doubling any one of them doubles it', function () {
      var o = at2({ I: 4 });
      return K.near(o.F, 0.4, 1e-12) && K.near(at2({ I: 8 }).F, 0.8, 1e-12) && K.near(at2({ I: 4, B: 1 }).F, 0.8, 1e-12) && K.near(at2({ I: 4, lw: 0.4 }).F, 0.8, 1e-12);
    });
    K.check('Right-hand grip: a current out of the page turns its field anticlockwise; a coil with dots on top has north at its right end; outside a magnet the field runs N to S', function () {
      var f = fieldOf([{ x: 0, y: 0, s: 1 }], 0, 0)(10, 0);   // to the right of the wire, the field points up the screen
      var ws = []; [-40, 0, 40].forEach(function (x) { ws.push({ x: x, y: -30, s: 1 }, { x: x, y: 30, s: -1 }); });
      var inside = fieldOf(ws, 0, 0)(0, 0);
      var above = magnetLines(-1).field(MG.cx, MG.cy - 80);   // north on the left: above the magnet the field runs left to right
      return f[1] < 0 && Math.abs(f[0]) < 1e-12 && inside[0] > 0 && above[0] > 0;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.I) return;
    ['I', 'N', 'lc', 'lw', 'B', 'A', 'pos'].forEach(function (k) { if (state[k] != null) C[k].set(state[k], true); });
    C.dir.set(state.dir === 'in' ? 'in' : 'out', true);
    C.rev.set(!!state.rev, true);
    C.core.set(!!state.core, true);
  }

  return { mount: mount, show: show };
})();
