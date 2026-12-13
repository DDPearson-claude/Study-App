/* ===== The simulator check: Module 16's canvas for lesson i3 (Simulating before building) =====
   Module 6's charger network, drawn as Module 6's reducer draws it (IEC symbols: a cell with its long + plate up behind
   its own resistance in a dashed box, rectangular resistors), beside the netlist a simulator reads, with your hand
   answer and the simulator's answer in two columns under them. A 28 V charger behind 0.5 Ω and a 24 V battery behind
   1 Ω feed a 5 Ω load between a top rail (node A) and a bottom rail (node 0, the earth symbol); each source's + end is a
   node too (1 and 2). The netlist has one line a part: the part, the two nodes it joins, its value. The hand column
   solves the circuit as drawn by the node balance 2 × (28 − V_A) + 1 × (24 − V_A) = 0.2 × V_A: node A at 25 V, the
   charger giving 6 A, 1 A into the battery, 5 A in the load. The simulator column solves the netlist the same way.
   The 'RL' slider sets the load's value in the netlist only: the drawing keeps its 5 Ω, so the load's netlist line
   turns red, the simulator's answer moves (26.5 V at 50 Ω, 20 V at 1 Ω) and the hand column stays at 25 V; the line
   under the columns says they disagree (red) until the netlist matches the drawing again. The 'short' switch puts a
   short across the load in the model: a red link on the drawing and a sixth netlist line; node A falls to 0 V, the
   charger drives 28 ÷ 0.5 = 56 A, the battery 24 ÷ 1 = 24 A, and 80 A flows in the short (an ideal short, so exactly).
   Every number is a control, an example value from the lesson, or worked by the node balance.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     RL      the netlist's load slider {min, max, step, value} (default 1 to 50 Ω in 1 Ω steps, opening on 5 Ω)
     drawn   the load as drawn, in Ω (default 5)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     RL         set the netlist's load slider on entering the step (left out: kept as it was)
     short      true | false: set the short switch on entering the step (default false)
     controls   what Dan may use: any of 'RL', 'short' (default none). A slider whose quantity is asked hides.
     parts      what shows: any of 'netlist', 'columns', 'balance' (default ['netlist', 'columns']). 'balance' adds,
                under the drawing, the balance the simulator writes at node A from the netlist's values:
                "2 × (28 − V_A) + 1 × (24 − V_A) = 0.2 × V_A" (with the short: "the short joins node A to node 0, so
                V_A = 0"; while node A is asked it reads "a balance like yours, shown once you answer").
     focus      'load': the load and its netlist line on a highlighter band
     ask        what the open question asks; its place shows "?" and nothing else gives it away:
                'VA' (node A; every row of both columns hides, since each current gives it away, and the balance line
                and the verdict) | 'Ich' (the charger's current) | 'Ibat' (the battery's) | 'IL' (the load's) | 'Isc' (the
                short's): asking a current hides every current row in both columns and keeps node A | 'simVA' or 'sim'
                (the whole simulator column and the verdict; the hand column stays) | 'agree' (the verdict and the red
                marks on the netlist)
   The figure is cropped to what it draws on each step.
*/
const CANVAS = (function () {
  // ---- constants: Module 6's example network ----
  var E1 = 28, R1 = 0.5, E2 = 24, R2 = 1;
  var T = 52, B = 204, XC = 58, XL = 168, XB = 262;   // the rails and the three branches

  var cfg, card, svg, last = null, crop = null;
  var C = {};

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function fV(v) { return K.fmt(Math.abs(v) < 5e-4 ? 0 : v, { decimals: 1 }) + ' V'; }
  function fA(v) { var a = Math.abs(v); return K.fmt(a < 5e-4 ? 0 : a, { decimals: a < 1 && a >= 5e-4 ? 2 : 1 }) + ' A'; }

  // ---- the model: the node balance at A (pure) ----
  function solve(RL, short) {
    var G1 = 1 / R1, G2 = 1 / R2, GL = 1 / RL;
    var VA = short ? 0 : (G1 * E1 + G2 * E2) / (G1 + G2 + GL);
    var Ich = G1 * (E1 - VA), Ibat = G2 * (VA - E2), IL = short ? 0 : VA / RL;   // Ibat > 0: into the battery (charging)
    return { VA: VA, Ich: Ich, Ibat: Ibat, IL: IL, Isc: short ? Ich - Ibat : 0 };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function tx(g, x, y, cls, s, anchor) { return add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, s); }
  // Text with subscripts: "V_A" draws the A lowered (the same size, so it stays readable).
  function sub(g, x, y, cls, s, anchor) {
    var t = add(g, 'text', { class: cls, x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }), down = false;
    String(s).split(/(V_A)/).forEach(function (p) {
      if (!p) return;
      var a = K.svg('tspan', down ? { dy: -4 } : {});
      down = false;
      if (p === 'V_A') { a.textContent = 'V'; t.appendChild(a); var b = K.svg('tspan', { dy: 4 }); b.textContent = 'A'; t.appendChild(b); down = true; }
      else { a.textContent = p; t.appendChild(a); }
    });
    return t;
  }
  function askTag(g, x, y, w, s, h) {
    h = h || 26;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 7 });
    tx(g, x, y + 7, 'q', s || '?', 'middle');
  }
  function mark(g, x, y, ok) {
    if (ok) add(g, 'path', { class: 'mk', d: 'M' + (x - 7) + ' ' + y + 'l5 6l10 -12' });
    else add(g, 'path', { class: 'mk warn', d: 'M' + (x - 6) + ' ' + (y - 6) + 'l12 12M' + (x + 6) + ' ' + (y - 6) + 'l-12 12' });
  }
  function cellAt(g, x, y) {
    add(g, 'line', { class: 'plate', x1: x - 16, y1: y - 6, x2: x + 16, y2: y - 6, 'stroke-width': 2.4 });
    add(g, 'line', { class: 'plate', x1: x - 8, y1: y + 6, x2: x + 8, y2: y + 6, 'stroke-width': 6 });
  }

  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }

  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), ask = askOf(), parts = Array.isArray(s.parts) ? s.parts : ['netlist', 'columns'];
    var has = function (k) { return parts.indexOf(k) >= 0; }, short = !!p.short, drawn = cfg.drawn, RL = +p.RL;
    var hand = solve(drawn, short), sim = solve(RL, short), differs = Math.abs(RL - drawn) > 1e-9;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {});
    var L = { back: add(root, 'g', {}), wires: add(root, 'g', {}), parts: add(root, 'g', {}), labels: add(root, 'g', {}) };

    // ---- the network as drawn ----
    tx(L.labels, XC + 14, 22, 'th', 'charger', 'middle');
    tx(L.labels, XL, 22, 'th', 'load', 'middle');
    tx(L.labels, XB + 14, 22, 'th', 'battery', 'middle');
    if (s.focus === 'load') add(L.back, 'rect', { class: 'hl', x: XL - 22, y: T + 14, width: 66, height: 70, rx: 6 });
    add(L.wires, 'line', { class: 'wire', x1: XC, y1: T, x2: XB, y2: T });
    add(L.wires, 'line', { class: 'wire', x1: XC, y1: B, x2: XB, y2: B });
    [XL].forEach(function (x) { add(L.parts, 'circle', { class: 'node', cx: x, cy: T, r: 4 }); add(L.parts, 'circle', { class: 'node', cx: x, cy: B, r: 4 }); });
    [[XC, '0.5 Ω', '28 V', '1'], [XB, '1 Ω', '24 V', '2']].forEach(function (b) {
      var x = b[0];
      add(L.back, 'rect', { class: 'box', x: x - 30, y: T + 10, width: 90, height: B - T - 20, rx: 6 });
      add(L.wires, 'line', { class: 'wire', x1: x, y1: T, x2: x, y2: T + 22 });
      add(L.parts, 'rect', { class: 'res', x: x - 9, y: T + 22, width: 18, height: 40 });
      add(L.wires, 'line', { class: 'wire', x1: x, y1: T + 62, x2: x, y2: 160 });
      add(L.wires, 'line', { class: 'wire', x1: x, y1: 172, x2: x, y2: B });
      cellAt(L.parts, x, 166);
      add(L.parts, 'circle', { class: 'node', cx: x, cy: 134, r: 4 });
      tx(L.labels, x - 12, 140, 'tn', b[3], 'end');
      tx(L.labels, x + 16, T + 48, 't', b[1]);
      tx(L.labels, x + 20, 172, 'tb', b[2]);
      tx(L.labels, x - 20, 164, 'tb', '+', 'end');
    });
    add(L.wires, 'line', { class: 'wire', x1: XL, y1: T, x2: XL, y2: T + 26 });
    add(L.parts, 'rect', { class: 'res', x: XL - 9, y: T + 26, width: 18, height: 44 });
    add(L.wires, 'line', { class: 'wire', x1: XL, y1: T + 70, x2: XL, y2: B });
    tx(L.labels, XL + 16, T + 54, 't', num(drawn) + ' Ω');
    // Node A on the top rail, node 0 on the bottom rail.
    tx(L.labels, 112, T - 8, 'tn', 'A', 'middle');
    add(L.parts, 'line', { class: 'earth', x1: 112, y1: B, x2: 112, y2: B + 12 });
    [[14, 12], [9, 18], [4, 24]].forEach(function (w) { add(L.parts, 'line', { class: 'earth', x1: 112 - w[0], y1: B + w[1], x2: 112 + w[0], y2: B + w[1] }); });
    tx(L.labels, 96, B + 26, 'tn', '0', 'end');
    if (short) {
      add(L.parts, 'line', { class: 'short', x1: 218, y1: T, x2: 218, y2: B });
      add(L.parts, 'circle', { class: 'node', cx: 218, cy: T, r: 4 }); add(L.parts, 'circle', { class: 'node', cx: 218, cy: B, r: 4 });
      tx(L.labels, 218, B + 26, 'tw', 'short', 'middle');
    }

    // ---- the netlist ----
    var lines = [
      { part: 'V charger', a: '1', b: '0', v: '28 V' }, { part: 'R charger', a: '1', b: 'A', v: '0.5 Ω' },
      { part: 'V battery', a: '2', b: '0', v: '24 V' }, { part: 'R battery', a: '2', b: 'A', v: '1 Ω' },
      { part: 'R load', a: 'A', b: '0', v: num(RL) + ' Ω', load: true },
    ];
    if (short) lines.push({ part: 'R short', a: 'A', b: '0', v: '0 Ω' });
    var y = 0, NX = 334;
    if (has('netlist')) {
      var hN = 46 + 24 * lines.length + (differs && ask !== 'agree' ? 26 : 0);
      add(L.back, 'rect', { class: 'pbox', x: NX - 6, y: 4, width: 552 - NX + 6, height: hN, rx: 8 });
      tx(L.labels, NX + 4, 24, 'th', 'netlist');
      tx(L.labels, 548 - 6, 24, 'tm', 'nodes   value', 'end');
      lines.forEach(function (ln, k) {
        var yy = 50 + 24 * k, red = ln.load && differs && ask !== 'agree';
        if (ln.load && s.focus === 'load') add(L.back, 'rect', { class: 'hl', x: NX - 2, y: yy - 17, width: 552 - NX - 2, height: 23, rx: 4 });
        if (red) add(L.back, 'rect', { class: 'hlw', x: NX - 2, y: yy - 17, width: 552 - NX - 2, height: 23, rx: 4 });
        tx(L.labels, NX + 4, yy, red ? 'monow' : 'mono', ln.part);
        tx(L.labels, 462, yy, red ? 'monow' : 'mono', ln.a + ' ' + ln.b, 'middle');
        tx(L.labels, 544, yy, red ? 'monow' : 'monob', ln.v, 'end');
      });
      if (differs && ask !== 'agree') tx(L.labels, NX + 4, 50 + 24 * lines.length, 'tw', 'drawn as ' + num(drawn) + ' Ω');
      y = Math.max(y, 4 + hN);
    }

    // ---- the balance the simulator writes at node A ----
    var y0 = Math.max(B + 34, y) + 26;
    if (has('balance')) {
      tx(L.labels, 8, y0, 'ta', 'the simulator writes, at node A:');
      if (ask === 'VA') tx(L.labels, 8, y0 + 26, 'tm', 'a balance like yours, shown once you answer');
      else if (short) sub(L.labels, 8, y0 + 26, 'tb', 'the short joins node A to node 0, so V_A = 0');
      else sub(L.labels, 8, y0 + 26, 'tb', '2 × (28 − V_A) + 1 × (24 − V_A) = ' + num(1 / RL) + ' × V_A');
      y0 += 60;
    }

    // ---- the two columns ----
    if (has('columns')) {
      var CH = 300, CS = 470, hideSim = ask === 'sim' || ask === 'simVA';
      tx(L.labels, CH, y0, 'th', 'your hand answer', 'middle');
      tx(L.labels, CS, y0, 'th', 'simulator', 'middle');
      add(L.back, 'line', { class: 'rule', x1: 8, y1: y0 + 8, x2: 552, y2: y0 + 8 });
      var rows = [
        { k: 'VA', label: 'node A', f: function (o) { return fV(o.VA); } },
        { k: 'Ich', label: 'charger gives', f: function (o) { return fA(o.Ich); } },
        { k: 'Ibat', label: 'battery', f: function (o) { return Math.abs(o.Ibat) < 5e-4 ? fA(0) : fA(o.Ibat) + (o.Ibat > 0 ? ' in' : ' out'); } },
        { k: 'IL', label: 'load takes', f: function (o) { return fA(o.IL); } },
      ];
      if (short) rows.push({ k: 'Isc', label: 'short carries', f: function (o) { return fA(o.Isc); } });
      rows.forEach(function (r, n) {
        var yy = y0 + 32 + 24 * n;
        tx(L.labels, 8, yy, 't', r.label);
        // Asking node A hides every row (each current gives it away); asking a current hides every current.
        var hid = ask === r.k || ask === 'VA' || (/^(Ich|Ibat|IL|Isc)$/.test(ask) && r.k !== 'VA');
        if (hid) askTag(L.labels, CH, yy - 6, 48, '?', 22); else tx(L.labels, CH, yy, 'tb', r.f(hand), 'middle');
        if (hid || hideSim) askTag(L.labels, CS, yy - 6, 48, '?', 22);
        else tx(L.labels, CS, yy, 'tb', r.f(sim), 'middle');
      });
      var yv = y0 + 32 + 24 * rows.length + 8;
      if (!(ask === 'agree' || ask === 'sim' || ask === 'simVA' || ask === 'VA')) {
        mark(L.labels, 16, yv - 6, !differs);
        tx(L.labels, 32, yv, differs ? 'tw' : 't', differs ? 'they disagree: find which is wrong before you trust either' : 'they agree: the model and your sums match');
      }
    }
    svg.setAttribute('aria-label', 'A 28 V charger behind 0.5 ohms and a 24 V battery behind 1 ohm feed a ' + num(drawn) + ' ohm load between node A and node 0' +
      (short ? ', with a short across the load in the model' : '') + '. Beside it, the netlist, with the load typed as ' + num(RL) + ' ohms' +
      (ask ? '. The asked figure is hidden.' : '. By hand node A is at ' + fV(hand.VA) + '; the simulator puts it at ' + fV(sim.VA) + (differs ? ': they disagree.' : ': they agree.')));
    fitView(root);
  }
  function fitView(root) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(Math.min(0, b.y - 6)), y1 = Math.ceil(b.y + b.height + 10);
    if (crop) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1];
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = s.controls || [];
    vis(C.RL, want.indexOf('RL') >= 0 && ask !== 'RL');
    vis(C.short, want.indexOf('short') >= 0);
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { RL: deep({ min: 1, max: 50, step: 1, value: 5 }, lesson.RL), drawn: lesson.drawn != null ? +lesson.drawn : 5 };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A network, its netlist and two answers' });
    card.fig.appendChild(svg);
    C.RL = K.control({ id: 'RL', label: 'Load typed in the netlist', min: cfg.RL.min, max: cfg.RL.max, step: cfg.RL.step, value: cfg.RL.value, unit: 'Ω', into: card.controls });
    C.short = K.toggle({ id: 'short', label: 'Short across the load in the model', value: false, into: card.controls });
    K.model(function (p) { var o = solve(+p.RL, !!p.short); return { VA: o.VA, Ich: o.Ich, Ibat: o.Ibat, IL: o.IL, Isc: o.Isc }; });
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    // Known answers, worked by hand.
    K.check('As drawn: 80 ÷ 3.2 puts node A at 25 V; the charger gives 2 × (28 − 25) = 6 A, 1 × (25 − 24) = 1 A goes into the battery, the load takes 0.2 × 25 = 5 A, and 6 = 1 + 5', function () {
      var o = solve(5, false);
      return K.near(o.VA, 25, 1e-9) && K.near(o.Ich, 6, 1e-9) && K.near(o.Ibat, 1, 1e-9) && K.near(o.IL, 5, 1e-9) && K.near(o.Ich, o.Ibat + o.IL, 1e-9);
    });
    K.check('A 50 Ω load typed in the netlist puts node A at 80 ÷ 3.02 = 26.5 V, a 1 Ω load at 80 ÷ 4 = 20 V; the drawing\'s answer stays 25 V', function () {
      return K.near(solve(50, false).VA, 26.49, 0.005) && K.near(solve(1, false).VA, 20, 1e-9) && K.near(K.at({ RL: 50, short: false }).VA, 26.49, 0.005) && K.near(solve(cfg.drawn, false).VA, 25, 1e-9);
    });
    K.check('A short across the load: node A at 0 V, the charger drives 28 ÷ 0.5 = 56 A, the battery 24 ÷ 1 = 24 A out, and 80 A flows in the short; the load takes none', function () {
      var o = solve(5, true);
      return o.VA === 0 && K.near(o.Ich, 56, 1e-9) && K.near(o.Ibat, -24, 1e-9) && K.near(o.Isc, 80, 1e-9) && o.IL === 0;
    });
    K.check('Node A rises towards the sources as the load grows lighter, and never reaches the charger\'s 28 V', function () {
      var a = solve(1, false).VA, b = solve(5, false).VA, c2 = solve(50, false).VA, lim = (2 * 28 + 24) / 3;
      return a < b && b < c2 && c2 < lim && K.near(lim, 26.67, 0.01);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.RL) return;
    if (state.RL != null) C.RL.set(state.RL, true);
    C.short.set(!!state.short, true);
    crop = null;
  }

  return { mount: mount, show: show };
})();
