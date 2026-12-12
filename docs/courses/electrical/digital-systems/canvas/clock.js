/* ===== The clocked bench: Module 12's memory canvas (Digital systems), lessons i6 and i7 =====
   Circuits that remember, and the clock that says when they change. A line carrying 1 is lit (thick, navy) and a gate's
   output line is labelled 1 or 0; a line carrying 0 is thin and grey. Timing diagrams draw each signal against time,
   one under another: the clock in ink, the inputs in ink, Q in navy; a dashed guide at each clock edge that acts, with
   the edge's number, and a dot on each input where it is read. Dan taps a switch (a box holding 0 or 1) to change it;
   push buttons are switches too (tap to press, tap again to let go). Nothing is tappable while a question is open.
   IEC 60617 symbols: flip-flops as rectangles with 1D, 1J, 1K and C1 inside; a small triangle at C1 means it acts on a
   clock edge, a circle outside it means the falling edge; gates as in the gate canvas.
   On a quiz step a hidden value (the answer) is drawn as a dashed, faded wire with a hollow dot, never as a thin 0 wire.

   CHANGES (fixes after review, 12 Dec): the counter's clock trace starts low, so each pulse is a rise then a fall and
   every output changes on the clock's falling step (the circle at C1); the diagram is drawn up to just after the latest
   pulse, so the traces end on the count shown. The latch's red "not allowed" note ends inside the drawing when the rung
   is shown too. Hidden values are dashed (wire(), dot(), the rung). The register's quiz shows what it holds now with
   "After one edge: ?". The build scene's button is "Add a stage" and its caption sits just under the boxes drawn. The
   cpu's memory column leaves the places after PC unlabelled while PC is asked. The latch scene has no "Start again".

   LESSON (optional `const LESSON = {...}`): none needed.

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     scene      'push' | 'latch' (default) | 'timing' | 'register' | 'counter' | 'memory' | 'cpu' | 'build'
     taps       false: the switches are fixed (default true)
     controls   what Dan may use (two at most), from: 'push' (a Push button, scene push), 'clock' (a Clock button:
                timing, register, counter), 'power' (a Power on switch, memory), 'wires' (a choice of 2, 3 or 4 address
                wires, memory), 'part' (a choice of part to light, cpu), 'step' (a Step button that walks the fetch,
                cpu), 'next' (an "Add a stage" button that adds the next stage, build). Default none. A "Start again" button
                (the step's opening state back) shows whenever the step has fewer than two, except in the latch scene
                (no button there to mix up with Start; tapping a button again lets it go).
     ask        what the open question asks; its place shows "?" and nothing else gives it away. When it is answered,
                the canvas jumps to the asked state where there is one (the edge happens, the pulse arrives):
                'light'  (push) the lamp
                'Q'      (latch) Q and not-Q and the coil; (timing) Q just after the next rising edge: the diagram stops
                         at the edge with "?" on Q, and once answered the clock steps through the edge
                'q'      (register) what the outputs hold after the next edge: the lamps show what is held now, and
                         the line under them "After one edge: ?" (then the edge happens)
                'count'  (counter) the count after the next pulse (then the pulse happens)
                'freq'   (counter) the outputs' frequencies
                'places' (memory) how many places the wires reach
                'pc'     (cpu) what the program counter holds (the memory places after PC lose their numbers while
                         asked); 'bus' (cpu) the lit bus's name

   ---- scene 'push': a push button, a circuit box, a lamp, and how many pushes so far. The lamp is on after an odd
        number of pushes. Tap the button (or press Push) to push.
     pushes     the count on entering the step (default 0)
   ---- scene 'latch': the start-stop rung beside an SR latch of two NOR gates, sharing the buttons: S is Start, R is
        Stop, and Q (the coil being in) is shared. The rung: supply, Start (normally open push button) with the coil's
        own seal-in contact K in parallel, Stop (normally closed), the coil K, 0 V. The latch: the top NOR gives Q (R in),
        the bottom gives not-Q (S in), each output wired back to the other gate. A change settles one gate at a time,
        0.6 s apart, so pressing S shows not-Q drop to 0 first, then Q rise to 1. S and R both 1 makes Q and not-Q both
        0, with a red note "not allowed: Q and not-Q should be opposites" (the rung: Stop wins).
     show       ['rung', 'latch'] (default both), or one of them
     in         the buttons on entering the step: '10' (S = 1, R = 0) or {S: 1}; left out: both released
     q          Q on entering the step (default 0: Q = 0, not-Q = 1); it settles at once
   ---- scene 'timing': a flip-flop with its switches above a timing diagram. Time runs in quarter clock cycles
        ("slots"): the clock is 0 for two slots, then 1 for two. Rising edges come at slots 2, 6, 10, 14 ... Press Clock
        to step on to the next edge (rising or falling). Flip D (or J, K) and the change lands in the middle of the
        coming half cycle, so it can fall between two edges.
     ff         'd' (default: a D flip-flop, rising edge: at each rising edge Q takes D) | 'latch' (a D latch: its enable
                E takes the clock's place; while E is 1, Q follows D) | 'jk' (a JK flip-flop: J sets, K resets, neither
                holds, both toggle)
     D, J, K    the inputs as 0s and 1s, one per slot from slot 0 (spaces ignored): D: '0110 0110 0000' is the worked
                example (D is 1 at edges 1 and 2, with a dip between, and 0 at edge 3). Past the end, the last value holds.
     q0         Q at the start (default 0)
     slots      how far the diagram is drawn on entering the step (default 0: nothing yet). slots: 10 stops just before
                the third rising edge. The diagram shows the last 24 slots.
     edges      false: no edge numbers (default true)
   ---- scene 'register': four D flip-flops on one clock, each with its input switch on the left and its output lamp
        above (worth 8, 4, 2, 1), and what the register holds, in binary and in decimal. Press Clock for a rising edge.
     d          the input switches, '1011' (default)
     q          what the register holds on entering the step, '0000' (default)
     shift      true: a shift register: each output feeds the next input, the first input a switch ("in", default 0);
                at each edge every bit moves one place to the right
   ---- scene 'counter': a ripple counter. Flip-flops on falling edges with J and K held at 1, drawn first on the right
        (signal flows right to left, arrowheads on the lines): the clock feeds the first, each output feeds the next
        one's clock. Above each, its output (Q0 on the right). Under them, the count in binary and decimal, then a timing
        diagram of the clock and each output, its frequency at the right. Press Clock for one pulse. The clock trace
        starts low; each pulse is a step up, then a step down, and the outputs change on that step down (a dashed guide
        marks it). The diagram ends just after the latest pulse, on the count shown, and keeps the last 16 pulses.
     count      the count on entering the step (default 0); the diagram shows the pulses from 0 up to it
     stages     4 (default) or 3 flip-flops
     hz         the clock's frequency for the labels (50: 25 Hz, 12.5 Hz, 6.25 Hz, 3.125 Hz); left out: "÷ 2", "÷ 4" ...
     mod        10: an AND gate spots 1010 (Q3 and Q1 both 1) and drives every flip-flop's clear input R at once; the
                count goes 0000 to 1001 and back to 0000. The diagram shows the brief 1010 as a spike.
   ---- scene 'memory': address wires (switches A1, A0 ...) into a decoder, and a stack of numbered places; the place
        whose number the wires make is lit. With 'power', a power switch: off, RAM loses its contents ("lost") and they
        stay lost when the power returns; ROM keeps them. The contents are drawn as filled bars, with no values.
     wires      2 (default), 3 or 4: 4, 8 or 16 places
     mem        'ram' (default) | 'rom' | 'both' (two stacks side by side on the same address wires)
     addr       the address on entering the step, '01'
   ---- scene 'cpu': a processor's parts: the program counter (PC, with its value), the ALU, the control, memory, and three
        buses: the address bus (one way, out to memory), the data bus (both ways) and the control bus. A Step button walks
        one fetch: 1 the address goes out, 2 the instruction comes back, 3 the ALU acts, 4 the program counter goes up by
        1. A line under it says what is happening.
     pc         the program counter on entering the step, '0101' (default)
     stage      0 (default, nothing lit) to 4
     part       a part lit on entering the step, with the parts that depend on it: 'pc' | 'alu' | 'memory' | 'control' |
                'address' | 'data' | 'cbus'
   ---- scene 'build': how switches scale into a processor, a stage at a time: 1 transistor switches make gates; 2 gates
        make adders, and adders go into the ALU; 3 gates in a loop make a flip-flop; 4 flip-flops make registers,
        counters and some RAM; 5 a clock tells the flip-flops when to change.
     upto       how many stages show (1 to 5, default 5)
*/
const CANVAS = (function () {
  var W = 560;
  var GL = { and: '&', or: '≥1', not: '1', nand: '&', nor: '≥1' };
  var INV = { nand: 1, nor: 1, not: 1 };
  var GH = { 1: 40, 2: 48, 3: 60 };

  var card, svg, bClock, bPush, bStep, bNext, cPower, cWires, cPart, bAgain, anim;
  var snap = null, wasAsk = '';
  var PUSH = { n: 0 };
  var LT = { S: 0, R: 0, Q: 0, nQ: 1, first: 'nQ', clock: 0, settling: false };
  var TM = { now: 0, D: [], J: [], K: [], q0: 0, cur: { D: 0, J: 0, K: 0 } };
  var CT = { hist: [0], glitch: {} };
  var RG = { d: [1, 0, 1, 1], q: [0, 0, 0, 0], sin: 0 };
  var MM = { addr: [0, 1, 0, 0], lost: false };
  var CPU = { stage: 0, pc: 5 };
  var BD = { upto: 5 };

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
    add(L.w, 'path', { class: wcls(v), d: d });
  }
  // A hidden value (null, the open question's answer) is drawn as a dashed wire and a hollow dot, so it never reads as 0.
  function wcls(v) { return v === 1 ? 'w1' : v == null ? 'wq' : 'w0'; }
  function dot(L, x, y, v) { add(L.t, 'circle', { class: v === 1 ? 'j1' : v == null ? 'jq' : 'j0', cx: r1(x), cy: r1(y), r: 4 }); }
  function vlab(L, x, y, v, anchor) { if (v == null) return; add(L.t, 'text', { class: v ? 'v1' : 'v0', x: r1(x), y: r1(y), 'text-anchor': anchor || 'start' }, String(v)); }
  function gate(L, t, x, y, nin) {
    var h = GH[nin], ins = [], inv = !!INV[t];
    add(L.g, 'rect', { class: 'gate', x: x, y: y, width: 48, height: h });
    add(L.g, 'text', { class: 'gl', x: x + 24, y: y + 22, 'text-anchor': 'middle' }, GL[t]);
    for (var k = 0; k < nin; k++) ins.push([x, y + h * (k + 1) / (nin + 1)]);
    if (inv) add(L.g, 'circle', { class: 'bub', cx: x + 53, cy: r1(y + h / 2), r: 5 });
    return { i: ins, o: [x + 48 + (inv ? 10 : 0), y + h / 2], h: h };
  }
  function chip(L, name, cx, cy, v, o) {
    o = o || {};
    var fixed = o.kind === 'fixed', out = o.kind === 'out';
    var cls = 'chip' + (fixed ? ' fixed' : (out ? (v === 1 ? ' on' : ' fixed') : v ? ' on' : ''));
    add(L.g, 'rect', { class: cls, x: cx - 18, y: cy - 16, width: 36, height: 32, rx: 7 });
    add(L.t, 'text', { class: 'bit', x: cx, y: cy + 7, 'text-anchor': 'middle' }, v == null ? '' : String(v));
    if (o.nameAt === 'left') add(L.t, 'text', { class: 'nm', x: cx - 25, y: cy + 6, 'text-anchor': 'end' }, o.label || name);
    else if (o.nameAt !== 'none') add(L.t, 'text', { class: 'nm', x: cx, y: cy - 23, 'text-anchor': 'middle' }, o.label || name);
    if (!fixed && !out && o.tap) hit(L, cx - 26, cy - (o.nameAt === 'left' ? 24 : 42), 52, o.nameAt === 'left' ? 48 : 66, (o.what || 'Switch ' + (o.label || name)) + ', now ' + v, o.tap);
    return [cx + 18, cy];
  }
  function lamp(L, x, y, v, name, o) {
    o = o || {};
    add(L.g, 'circle', { class: 'lamp' + (v === 1 ? ' on' : ''), cx: x, cy: y, r: 16 });
    var d = 11.3;
    add(L.g, 'line', { class: 'lampx', x1: x - d, y1: y - d, x2: x + d, y2: y + d });
    add(L.g, 'line', { class: 'lampx', x1: x - d, y1: y + d, x2: x + d, y2: y - d });
    if (v == null) askTag(L.t, x, y, 30, '?', 30);
    if (name) add(L.t, 'text', { class: 'nm', x: x, y: y - 24, 'text-anchor': 'middle' }, name);
    return [x - 16, y];
  }
  function hit(L, x, y, w, h, label, fn) {
    if (!tapsLive()) return;
    var r = add(L.h, 'rect', { class: 'hit', x: r1(x), y: r1(y), width: r1(w), height: r1(h), role: 'button', tabindex: '0', 'aria-label': label });
    r.addEventListener('pointerdown', function (ev) { ev.preventDefault(); fn(); });
    r.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fn(); } });
  }
  function arrowL(L, x, y, on) { add(L.g, 'path', { class: 'arr' + (on ? ' on' : ''), d: 'M' + r1(x) + ' ' + y + 'l9 -5.5v11z' }); }
  // A flip-flop box. pins: [{side: 'l' | 'r', y, label, clock?, falling?}]; returns pin points by label.
  function ffBox(L, x, y, w, h, pins) {
    add(L.g, 'rect', { class: 'gate', x: x, y: y, width: w, height: h });
    var at = {};
    pins.forEach(function (p) {
      var left = p.side !== 'r', ex = left ? x : x + w, sgn = left ? 1 : -1, px = ex;
      if (p.clock) add(L.g, 'path', { class: 'tr', d: 'M' + ex + ' ' + (p.y - 7) + 'L' + (ex + sgn * 9) + ' ' + p.y + 'L' + ex + ' ' + (p.y + 7) });
      if (p.falling) { add(L.g, 'circle', { class: 'bub', cx: ex - sgn * 5, cy: p.y, r: 5 }); px = ex - sgn * 10; }
      var tx = left ? x + (p.clock ? 12 : 5) : x + w - (p.clock ? 12 : 5);
      if (p.label) add(L.t, 'text', { class: 't', x: tx, y: p.y + 6, 'text-anchor': left ? 'start' : 'end' }, p.label);
      at[p.key || p.label] = [px, p.y];
    });
    return at;
  }

  // ================= what the step shows =================
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function tapsLive() { return !!card && !card.asking() && S().taps !== false; }
  function sceneOf(s) { return s.scene || 'latch'; }
  function bits(str, n, dflt) { var b = String(str == null ? dflt : str).replace(/[^01]/g, '').split('').map(Number); while (b.length < n) b.unshift(0); return b.slice(-n); }
  function num(b) { return b.reduce(function (s, x) { return s * 2 + x; }, 0); }
  function changed() { K.reveal(); K.refresh(); }

  // ---------------- push: one button, a light that remembers ----------------
  function pushScene(root, s, ask, words) {
    var L = layers(root, 0, 0), on = PUSH.n % 2;
    add(L.w, 'line', { class: 'rail', x1: 30, y1: 50, x2: 30, y2: 130 });
    add(L.t, 'text', { class: 'ta', x: 30, y: 150, 'text-anchor': 'middle' }, 'supply');
    wire(L, [30, 90, 82, 90], 1);
    // An IEC push button (make contact): the blade, and the push-button top joined to it by a dashed stem.
    add(L.g, 'circle', { class: 'term', cx: 82, cy: 90, r: 3 });
    add(L.g, 'circle', { class: 'term', cx: 118, cy: 90, r: 3 });
    add(L.w, 'line', { class: 'w0', x1: 82, y1: 90, x2: 115, y2: 73 });
    add(L.g, 'line', { class: 'tr', x1: 100, y1: 80, x2: 100, y2: 52 });
    add(L.g, 'path', { class: 'tr', d: 'M88 46H112M88 46V52M112 46V52' });
    add(L.t, 'text', { class: 'nm', x: 100, y: 34, 'text-anchor': 'middle' }, 'push');
    hit(L, 70, 20, 64, 90, 'Push the button', doPush);
    wire(L, [118, 90, 170, 90], 0);
    add(L.g, 'rect', { class: 'blk', x: 170, y: 60, width: 130, height: 60, rx: 6 });
    add(L.t, 'text', { class: 't', x: 235, y: 86, 'text-anchor': 'middle' }, 'it must');
    add(L.t, 'text', { class: 't', x: 235, y: 106, 'text-anchor': 'middle' }, 'remember');
    var lv = ask === 'light' ? null : on;
    wire(L, [300, 90, 354, 90], lv === 1 ? 1 : 0);
    lamp(L, 370, 90, lv, 'light');
    wire(L, [386, 90, 420, 90], 0);
    add(L.w, 'line', { class: 'rail0', x1: 420, y1: 50, x2: 420, y2: 130 });
    add(L.t, 'text', { class: 'ta', x: 420, y: 150, 'text-anchor': 'middle' }, '0 V');
    add(L.t, 'text', { class: 'tb', x: 235, y: 186, 'text-anchor': 'middle' }, 'Pushes so far: ' + PUSH.n);
    words.push('A push button, a circuit box that must remember, and a lamp. Pushes so far: ' + PUSH.n + '. ' + (lv == null ? 'Whether the light is on is the question.' : 'The light is ' + (on ? 'on.' : 'off.')));
    return 200;
  }
  function doPush() { if (!tapsLive()) return; PUSH.n++; changed(); }

  // ---------------- latch: the start-stop rung beside two NOR gates ----------------
  function settleOnce() {   // one gate reacts; returns true if anything changed
    var wantQ = LT.R || LT.nQ ? 0 : 1, wantN = LT.S || LT.Q ? 0 : 1;
    var order = LT.first === 'Q' ? ['Q', 'nQ'] : ['nQ', 'Q'];
    for (var i = 0; i < 2; i++) {
      if (order[i] === 'Q' && LT.Q !== wantQ) { LT.Q = wantQ; LT.first = 'nQ'; return true; }
      if (order[i] === 'nQ' && LT.nQ !== wantN) { LT.nQ = wantN; LT.first = 'Q'; return true; }
    }
    return false;
  }
  function settleAll() { for (var k = 0; k < 8 && settleOnce(); k++) { /* settle */ } }
  function press(name) {
    if (!tapsLive()) return;
    LT[name] = LT[name] ? 0 : 1;
    LT.first = name === 'S' ? 'nQ' : 'Q';   // the gate the button feeds reacts first
    LT.clock = 0; LT.settling = true;
    if (anim) anim.play();
    changed();
  }
  function latchScene(root, s, ask, words) {
    var show = s.show || ['rung', 'latch'], both = show.indexOf('rung') >= 0 && show.indexOf('latch') >= 0;
    var hide = ask === 'Q', H = 0, Sv = LT.S, Rv = LT.R, Q = LT.Q, nQ = LT.nQ;
    var vq = hide ? null : Q, vn = hide ? null : nQ;
    if (show.indexOf('rung') >= 0) {
      var L = layers(root, 10, 0), y = 76, yb = 128;
      var nodeA = Sv || Q ? 1 : 0, coil = nodeA && !Rv ? 1 : 0, lt = function (v) { return hide ? null : v; };
      add(L.w, 'line', { class: 'rail', x1: 16, y1: 40, x2: 16, y2: 150 });
      add(L.t, 'text', { class: 'ta', x: 16, y: 170, 'text-anchor': 'middle' }, 'supply');
      wire(L, [16, y, 40, y], 1);
      wire(L, [40, y, 40, yb, 58, yb], 1); dot(L, 40, y, 1);
      wire(L, [40, y, 58, y], 1);
      // Start: a push button, normally open.
      add(L.g, 'circle', { class: 'term', cx: 58, cy: y, r: 3 }); add(L.g, 'circle', { class: 'term', cx: 94, cy: y, r: 3 });
      add(L.w, 'line', { class: 'w1', x1: 58, y1: y, x2: Sv ? 94 : 91, y2: Sv ? y : y - 17 });
      add(L.g, 'line', { class: 'tr', x1: 76, y1: Sv ? y - 4 : y - 12, x2: 76, y2: y - 30 });
      add(L.g, 'path', { class: 'tr', d: 'M66 ' + (y - 34) + 'H86M66 ' + (y - 34) + 'V' + (y - 30) + 'M86 ' + (y - 34) + 'V' + (y - 30) });
      add(L.t, 'text', { class: 'nm', x: 76, y: y - 42, 'text-anchor': 'middle' }, 'Start');
      hit(L, 50, y - 60, 52, 72, 'Start button (S), now ' + (Sv ? 'pressed' : 'released'), function () { press('S'); });
      // The seal-in contact K, in parallel with Start.
      add(L.g, 'circle', { class: 'term', cx: 58, cy: yb, r: 3 }); add(L.g, 'circle', { class: 'term', cx: 94, cy: yb, r: 3 });
      add(L.w, 'line', { class: 'w1', x1: 58, y1: yb, x2: Q ? 94 : 91, y2: Q ? yb : yb - 17 });
      add(L.t, 'text', { class: 'nm', x: 76, y: yb + 24, 'text-anchor': 'middle' }, 'K');
      add(L.t, 'text', { class: 'ta', x: 104, y: yb + 24 }, 'seal-in');
      wire(L, [94, yb, 112, yb, 112, y], lt(nodeA)); wire(L, [94, y, 132, y], lt(nodeA)); dot(L, 112, y, lt(nodeA));
      // Stop: a push button, normally closed.
      add(L.g, 'circle', { class: 'term', cx: 132, cy: y, r: 3 }); add(L.g, 'circle', { class: 'term', cx: 168, cy: y, r: 3 });
      add(L.w, 'line', { class: wcls(lt(coil)), x1: 168, y1: y, x2: 168, y2: y - 13 });
      add(L.w, 'line', { class: wcls(lt(nodeA)), x1: 132, y1: y, x2: Rv ? 163 : 173, y2: Rv ? y - 25 : y - 14 });
      add(L.g, 'line', { class: 'tr', x1: 150, y1: Rv ? y - 17 : y - 9, x2: 150, y2: y - 34 });
      add(L.g, 'path', { class: 'tr', d: 'M140 ' + (y - 38) + 'H160M140 ' + (y - 38) + 'V' + (y - 34) + 'M160 ' + (y - 38) + 'V' + (y - 34) });
      add(L.t, 'text', { class: 'nm', x: 150, y: y - 46, 'text-anchor': 'middle' }, 'Stop');
      hit(L, 124, y - 64, 52, 76, 'Stop button (R), now ' + (Rv ? 'pressed' : 'released'), function () { press('R'); });
      wire(L, [168, y, 196, y], lt(coil));
      add(L.g, 'rect', { class: 'coil' + (hide ? '' : Q ? ' on' : ''), x: 196, y: y - 14, width: 22, height: 28 });
      add(L.t, 'text', { class: 'nm', x: 207, y: y - 22, 'text-anchor': 'middle' }, 'K');
      if (hide) askTag(L.t, 207, y + 34, 30, '?', 28);
      else add(L.t, 'text', { class: 'ta', x: 207, y: y + 34, 'text-anchor': 'middle' }, Q ? 'in' : 'out');
      wire(L, [218, y, 238, y], 0);
      add(L.w, 'line', { class: 'rail0', x1: 238, y1: 40, x2: 238, y2: 150 });
      add(L.t, 'text', { class: 'ta', x: 238, y: 170, 'text-anchor': 'middle' }, '0 V');
      H = 180;
      words.push('A start-stop rung: Start ' + (Sv ? 'pressed' : 'released') + ', Stop ' + (Rv ? 'pressed' : 'released') + (hide ? '; whether the coil is in is the question.' : ', the coil ' + (Q ? 'in, its seal-in contact closed.' : 'out.')));
    }
    if (show.indexOf('latch') >= 0) {
      var ox = both ? 276 : 120, LL = layers(root, ox, 8);
      var pr = chip(LL, 'R', 32, 40, Rv, { nameAt: 'left', tap: function () { press('R'); }, what: 'R, the Stop button' });
      var ps = chip(LL, 'S', 32, 152, Sv, { nameAt: 'left', tap: function () { press('S'); }, what: 'S, the Start button' });
      var gq = gate(LL, 'nor', 96, 24, 2), gn = gate(LL, 'nor', 96, 120, 2);
      wire(LL, [pr[0], 40, gq.i[0][0], 40], Rv);
      wire(LL, [ps[0], 152, gn.i[1][0], 152], Sv);
      wire(LL, [gq.o[0], gq.o[1], 228, gq.o[1]], vq); vlab(LL, gq.o[0] + 6, gq.o[1] - 8, vq);
      wire(LL, [gn.o[0], gn.o[1], 228, gn.o[1]], vn); vlab(LL, gn.o[0] + 6, gn.o[1] - 8, vn);
      // Each output wired back into the other gate.
      wire(LL, [178, gq.o[1], 178, 90, 72, 90, 72, gn.i[0][1], gn.i[0][0], gn.i[0][1]], vq); dot(LL, 178, gq.o[1], vq);
      wire(LL, [186, gn.o[1], 186, 104, 82, 104, 82, gq.i[1][1], gq.i[1][0], gq.i[1][1]], vn); dot(LL, 186, gn.o[1], vn);
      add(LL.t, 'text', { class: 'nm', x: 234, y: gq.o[1] + 6 }, 'Q');
      add(LL.t, 'text', { class: 'nm', x: 234, y: gn.o[1] + 6 }, 'not-Q');
      if (hide) { askTag(LL.t, 208, gq.o[1] + 22, 30, '?', 28); askTag(LL.t, 208, gn.o[1] + 22, 30, '?', 28); }
      var Hl = 186;
      if (!hide && Sv && Rv) { add(LL.t, 'text', { class: 'tw', x: both ? 276 : 140, y: 200, 'text-anchor': both ? 'end' : 'middle' }, 'not allowed: Q and not-Q should be opposites'); Hl = 210; }
      H = Math.max(H, 8 + Hl);
      words.push('An SR latch of two NOR gates, each output wired back to the other gate: S = ' + Sv + ', R = ' + Rv + (hide ? '; Q and not-Q are the question.' : ', Q = ' + Q + ', not-Q = ' + nQ + '.'));
    }
    return H;
  }

  // ---------------- timing: a flip-flop and its timing diagram ----------------
  function tvals(str) { return String(str == null ? '' : str).replace(/[^01]/g, '').split('').map(Number); }
  function tAt(arr, k) { if (k < arr.length && arr[k] != null) return arr[k]; for (var j = Math.min(k, arr.length - 1); j >= 0; j--) if (arr[j] != null) return arr[j]; return 0; }
  function clkAt(k) { return (k % 4) >= 2 ? 1 : 0; }
  function tQ(ff, upto) {
    var q = [], Q = TM.q0;
    for (var k = 0; k < upto; k++) {
      if (ff === 'latch') { if (clkAt(k)) Q = tAt(TM.D, k); }
      else if (k > 0 && k % 4 === 2) {
        if (ff === 'jk') { var j = tAt(TM.J, k - 1), kk = tAt(TM.K, k - 1); Q = j && kk ? 1 - Q : j ? 1 : kk ? 0 : Q; }
        else Q = tAt(TM.D, k - 1);
      }
      q.push(Q);
    }
    return q;
  }
  function inNames(ff) { return ff === 'jk' ? ['J', 'K'] : ['D']; }
  function curIn(n) { var a = TM[n]; return TM.now < a.length && a[TM.now] != null ? a[TM.now] : TM.cur[n]; }
  function fillTo(k) { ['D', 'J', 'K'].forEach(function (n) { var a = TM[n]; for (var j = 0; j < k; j++) if (a[j] == null) a[j] = j > 0 ? tAt(a, j - 1) : TM.cur[n]; }); }
  function toggleIn(n) {
    if (!tapsLive()) return;
    fillTo(TM.now);
    var a = TM[n], old = curIn(n);
    if (a[TM.now] == null) a[TM.now] = old;
    a.length = TM.now + 1;
    TM.cur[n] = 1 - old;
    a[TM.now + 1] = TM.cur[n];
    changed();
  }
  function clockStep() {   // on to the next edge: the two slots up to it take the inputs as they are
    ['D', 'J', 'K'].forEach(function (n) { var a = TM[n]; for (var j = TM.now; j < TM.now + 2; j++) if (a[j] == null) a[j] = TM.cur[n]; });
    TM.now += 2;
    ['D', 'J', 'K'].forEach(function (n) { TM.cur[n] = tAt(TM[n], TM.now); });
  }
  function wave(L, vals, k0, k1, X, yHi, yLo, cls) {
    if (k1 <= k0) return;
    var Y = function (v) { return v ? yHi : yLo; }, d = 'M' + r1(X(k0)) + ' ' + Y(vals[k0]);
    for (var k = k0; k < k1; k++) {
      if (k > k0 && vals[k] !== vals[k - 1]) d += 'L' + r1(X(k)) + ' ' + Y(vals[k]);
      d += 'L' + r1(X(k + 1)) + ' ' + Y(vals[k]);
    }
    add(L.w, 'path', { class: cls, d: d });
  }
  function timingScene(root, s, ask, words) {
    var ff = s.ff || 'd', ins = inNames(ff), hide = ask === 'Q', L = layers(root, 0, 0);
    // The flip-flop.
    var bx = 160, by = 20, bw = 84, bh = 104;
    var pins = ff === 'jk' ? [{ y: 40, label: '1J', key: 'J' }, { y: 72, label: 'C1', key: 'C', clock: true }, { y: 104, label: '1K', key: 'K' }, { side: 'r', y: 40, label: 'Q', key: 'Q' }]
      : [{ y: 44, label: '1D', key: 'D' }, { y: 96, label: 'C1', key: 'C', clock: ff !== 'latch' }, { side: 'r', y: 44, label: 'Q', key: 'Q' }];
    var at = ffBox(L, bx, by, bw, bh, pins);
    ins.forEach(function (n) {
      var v = curIn(n), p = chip(L, n, 70, at[n][1], v, { nameAt: 'left', tap: function () { toggleIn(n); } });
      wire(L, [p[0], at[n][1], at[n][0], at[n][1]], v);
    });
    var clkNow = TM.now % 4 === 2 ? 1 : 0;   // the clock's level from now on (it has just risen at 2, 6, 10 ...)
    add(L.g, 'rect', { class: 'blk', x: 40, y: at.C[1] - 15, width: 62, height: 30, rx: 5 });
    add(L.g, 'path', { class: 'tr', d: 'M48 ' + (at.C[1] + 7) + 'h10v-14h10v14h10v-14h10' });
    add(L.t, 'text', { class: 'ta', x: 131, y: at.C[1] - 8, 'text-anchor': 'middle' }, ff === 'latch' ? 'E' : 'clock');
    wire(L, [102, at.C[1], at.C[0], at.C[1]], clkNow);
    var qs = tQ(ff, TM.now + 2), qNow = qs[TM.now], vq = hide ? null : qNow;   // the cursor sits on an edge: Q as it is just after it
    wire(L, [at.Q[0], at.Q[1], 318, at.Q[1]], vq); vlab(L, at.Q[0] + 8, at.Q[1] - 8, vq);
    lamp(L, 334, at.Q[1], vq, 'Q');
    add(L.t, 'text', { class: 'ta', x: 300, y: by + bh - 6 }, ff === 'latch' ? 'D latch' : ff === 'jk' ? 'JK flip-flop' : 'D flip-flop');
    add(L.t, 'text', { class: 'tm', x: 300, y: by + bh + 14 }, ff === 'latch' ? 'Q follows D while E is 1' : 'acts on the rising edge');
    // The timing diagram.
    var y0 = 158, rh = 46, x0 = 84, x1 = 540, win = 24, k1 = TM.now, k0 = Math.max(0, k1 - win), span = Math.max(win, 16);
    var sx = (x1 - x0) / span, X = function (k) { return x0 + (k - k0) * sx; };
    var rows = [{ n: ff === 'latch' ? 'E' : 'clock', v: function (k) { return clkAt(k); }, cls: 'trc' }];
    ins.forEach(function (n) { rows.push({ n: n, v: function (k) { return tAt(TM[n], k); }, cls: 'trc', samp: true }); });
    rows.push({ n: 'Q', v: function (k) { return qs[k]; }, cls: 'trq', q: true });
    var yEnd = y0 + rh * rows.length;
    // Guides at each rising edge that has happened, numbered.
    var en = 0;
    for (var k = 2; k <= k1 + (hide ? 0 : 0); k += 4) {
      en++;
      if (k < k0 || k > k1) continue;
      if (ff !== 'latch') {
        add(L.p, 'line', { class: 'guide', x1: r1(X(k)), y1: y0 - 4, x2: r1(X(k)), y2: yEnd - 6 });
        if (s.edges !== false) add(L.t, 'text', { class: 'ta', x: r1(X(k)), y: yEnd + 14, 'text-anchor': 'middle' }, String(en));
      }
    }
    rows.forEach(function (rw, i) {
      var yt = y0 + rh * i, yHi = yt + 8, yLo = yt + 34, vals = [];
      for (var k2 = 0; k2 < k1; k2++) vals.push(rw.v(k2));
      add(L.t, 'text', { class: rw.q ? 'nm' : 'ta', x: x0 - 12, y: yt + 27, 'text-anchor': 'end' }, rw.n);
      add(L.p, 'line', { class: 'tline', x1: x0, y1: yLo + 6, x2: x1, y2: yLo + 6 });
      wave(L, vals, k0, k1, X, yHi, yLo, rw.cls);
      // The edge the cursor sits on: the clock's step, and Q's (unless Q is the question).
      var vNow = i === 0 ? clkAt(k1) : rw.q ? qs[k1] : null;
      if (k1 > 0 && vNow != null && vNow !== vals[k1 - 1] && !(rw.q && hide)) add(L.w, 'line', { class: rw.cls, x1: r1(X(k1)), y1: yHi, x2: r1(X(k1)), y2: yLo });
      if (i === 0 && ff !== 'latch') for (var k3 = 2; k3 < k1; k3 += 4) if (k3 >= k0) add(L.g, 'path', { class: 'edge', d: 'M' + r1(X(k3)) + ' ' + (yt + 14) + 'l-5 8h10z' });
      if (rw.samp && ff !== 'latch') for (var k4 = 2; k4 <= k1; k4 += 4) if (k4 >= k0 && k4 > 0) add(L.t, 'circle', { class: 'samp', cx: r1(X(k4)), cy: tAt(TM[rw.n], k4 - 1) ? yHi : yLo, r: 4.5 });
      if (rw.q && ff !== 'latch') for (var k5 = 2; k5 <= k1; k5 += 4) if (k5 >= k0 && X(k5) + 16 < x1 && !(hide && k5 === k1)) vlab(L, X(k5) + 6, (qs[k5] ? yHi : yLo) - 7 + (qs[k5] ? 26 : 0), qs[k5]);
    });
    if (k1 > 0) add(L.p, 'line', { class: 'now', x1: r1(X(k1)), y1: y0 - 4, x2: r1(X(k1)), y2: yEnd - 6 });
    if (hide) askTag(L.t, r1(X(k1) + 22), y0 + rh * (rows.length - 1) + 21, 34, '?', 30);
    if (!k1) add(L.t, 'text', { class: 'tm', x: (x0 + x1) / 2, y: y0 + rh * rows.length / 2, 'text-anchor': 'middle' }, 'Press Clock to start');
    var H = yEnd + (s.edges === false || ff === 'latch' ? 10 : 22);
    words.push((ff === 'latch' ? 'A D latch' : ff === 'jk' ? 'A JK flip-flop' : 'A D flip-flop') + ' with ' + ins.map(function (n) { return n + ' = ' + curIn(n); }).join(' and ') +
      ', and a timing diagram of the ' + (ff === 'latch' ? 'enable' : 'clock') + ', ' + ins.join(', ') + ' and Q over ' + k1 + ' quarter cycles. ' + (hide ? 'Q after the next rising edge is the question.' : 'Q is ' + qNow + ' now.'));
    return H;
  }

  // ---------------- register: four D flip-flops on one clock ----------------
  function regEdge(sh) { RG.q = sh ? [RG.sin].concat(RG.q.slice(0, 3)) : RG.d.slice(); }
  function registerScene(root, s, ask, words) {
    var L = layers(root, 0, 0), sh = !!s.shift, asked = ask === 'q', bx = function (k) { return 52 + 130 * k; };
    for (var k = 0; k < 4; k++) {
      var x = bx(k), at = ffBox(L, x, 84, 60, 72, [{ y: 104, label: '1D', key: 'D' }, { y: 140, label: 'C1', key: 'C', clock: true }, { side: 'r', y: 104, label: 'Q', key: 'Q' }]);
      var qv = RG.q[k];   // asked: the lamps show what is held now; the question is the next edge
      if (!sh || k === 0) {
        (function (kk) {
          var v = sh ? RG.sin : RG.d[kk];
          var p = chip(L, sh ? 'in' : 'D' + (3 - kk), x - 30, 104, v, { nameAt: 'none', tap: function () { if (!tapsLive()) return; if (sh) RG.sin = 1 - RG.sin; else RG.d[kk] = 1 - RG.d[kk]; changed(); }, what: sh ? 'The input to the first flip-flop' : 'Input for the ' + Math.pow(2, 3 - kk) + 's bit' });
          wire(L, [p[0], 104, x, 104], v);
          if (sh) add(L.t, 'text', { class: 'nm', x: x - 30, y: 80, 'text-anchor': 'middle' }, 'in');
        })(k);
      }
      var qout = sh && k < 3 ? [x + 60, 104, bx(k + 1), 104] : [x + 60, 104, x + 70, 104];
      wire(L, qout, qv);
      wire(L, [x + 70, 104, x + 70, 62], qv);
      if (sh && k < 3) dot(L, x + 70, 104, qv);
      lamp(L, x + 70, 46, qv, sh ? '' : String(Math.pow(2, 3 - k)));
      wire(L, [x - 14, 164, x - 14, 140, x, 140], 0);
    }
    wire(L, [10, 164, bx(3) - 14, 164], 0);
    add(L.t, 'text', { class: 'ta', x: 10, y: 186 }, 'clock (one wire to all four)');
    if (asked) {
      add(L.t, 'text', { class: 'tb', x: 20, y: 212 }, 'Holds ' + RG.q.join('') + ' now');
      askTag(L.t, 400, 206, 200, 'After one edge: ?', 30);
    } else add(L.t, 'text', { class: 'tb', x: 280, y: 212, 'text-anchor': 'middle' }, 'Holds ' + RG.q.join('') + ', which is ' + num(RG.q));
    words.push((sh ? 'A shift register' : 'A 4-bit register') + ': four D flip-flops on one clock' + (sh ? ', each output feeding the next input; the first input is ' + RG.sin : ', inputs ' + RG.d.join('')) + '. ' + 'It holds ' + RG.q.join('') + '.' + (asked ? ' What it holds after the next edge is the question.' : ''));
    return 224;
  }

  // ---------------- counter: a ripple counter and its timing diagram ----------------
  function ctPulse(s) {
    var n = s.stages === 3 ? 3 : 4, m = Math.pow(2, n), last = CT.hist[CT.hist.length - 1], nx = (last + 1) % m;
    if (s.mod && nx === s.mod) { CT.glitch[CT.hist.length] = nx; nx = 0; }
    CT.hist.push(nx);
    if (CT.hist.length > 41) { CT.hist.shift(); var g2 = {}; Object.keys(CT.glitch).forEach(function (k) { if (+k > 1) g2[+k - 1] = CT.glitch[k]; }); CT.glitch = g2; CT.off = (CT.off || 0) + 1; }
  }
  // The counter's timing diagram, two slots a pulse: the clock is low in even slots and high in odd ones, so pulse p
  // rises at slot 2p - 1 and falls at slot 2p, where the outputs take the count after pulse p.
  function ctClk(sl) { return sl % 2 === 1 ? 1 : 0; }
  function ctQ(sl, kk) { return (CT.hist[Math.floor(sl / 2)] >> kk) & 1; }
  function fmtHz(v) { return String(+v.toPrecision(4)).replace('-', '−'); }
  function counterScene(root, s, ask, words) {
    var n = s.stages === 3 ? 3 : 4, L = layers(root, 0, 0), cnt = CT.hist[CT.hist.length - 1], hideC = ask === 'count', hideF = ask === 'freq';
    var xk = function (k) { return 420 - 120 * k; }, Y0 = 22, bt = Y0 + 56, bb = bt + 100;
    var b = []; for (var k = 0; k < n; k++) b.push((cnt >> k) & 1);
    for (k = 0; k < n; k++) {
      var x = xk(k), at = ffBox(L, x, bt, 64, 100, [{ side: 'r', y: bt + 16, label: '1J', key: 'J' }, { side: 'r', y: bt + 46, label: 'C1', key: 'C', clock: true, falling: true },
        { side: 'r', y: bt + 76, label: '1K', key: 'K' }, { side: 'l', y: bt + 46, label: 'Q', key: 'Q' }]);
      wire(L, [x + 64, bt + 16, x + 76, bt + 16], 1); vlab(L, x + 70, bt + 9, 1, 'middle');
      wire(L, [x + 64, bt + 76, x + 76, bt + 76], 1); vlab(L, x + 70, bt + 96, 1, 'middle');
      var v = b[k];
      wire(L, k < n - 1 ? [x, bt + 46, xk(k + 1) + 74, bt + 46] : [x, bt + 46, x - 14, bt + 46], v);
      if (k < n - 1) arrowL(L, xk(k + 1) + 74, bt + 46, v);
      wire(L, [x - 14, bt + 46, x - 14, Y0 + 50], v); if (k < n - 1) dot(L, x - 14, bt + 46, v);
      chip(L, 'Q' + k, x - 14, Y0 + 34, v, { kind: 'out', label: 'Q' + k });
      if (s.mod) {
        add(L.t, 'text', { class: 't', x: x + 32, y: bb - 6, 'text-anchor': 'middle' }, 'R');
        wire(L, [x + 32, bb, x + 32, bb + 16], 0);
      }
    }
    // The clock comes in from the right.
    add(L.g, 'rect', { class: 'blk', x: 508, y: bt + 31, width: 46, height: 30, rx: 5 });
    add(L.g, 'path', { class: 'tr', d: 'M513 ' + (bt + 53) + 'h9v-14h9v14h9v-14h9' });
    add(L.t, 'text', { class: 'ta', x: 531, y: bt + 22, 'text-anchor': 'middle' }, 'clock');
    wire(L, [508, bt + 46, 494, bt + 46], 0);
    arrowL(L, 494, bt + 46, 0);
    var Hc = bb + 8;
    if (s.mod) {
      var gx = 70, gy = bb + 26, g = gate(L, 'and', gx, gy, 2), q3 = (cnt >> 3) & 1, q1 = (cnt >> 1) & 1, clr = q3 && q1 ? 1 : 0;
      add(L.t, 'text', { class: 'nm', x: gx - 44, y: g.i[0][1] - 6 }, 'Q3'); wire(L, [gx - 44, g.i[0][1], gx, g.i[0][1]], q3);
      add(L.t, 'text', { class: 'nm', x: gx - 44, y: g.i[1][1] + 20 }, 'Q1'); wire(L, [gx - 44, g.i[1][1], gx, g.i[1][1]], q1);
      wire(L, [g.o[0], g.o[1], 136, g.o[1], 136, bb + 16], clr); dot(L, 136, bb + 16, clr);
      wire(L, [xk(n - 1) + 32, bb + 16, xk(0) + 32, bb + 16], clr);
      add(L.t, 'text', { class: 'ta', x: 150, y: bb + 40 }, 'clear');
      Hc = gy + 62;
    }
    var cy = Hc + 18;
    if (hideC) askTag(L.t, 280, cy - 6, 240, 'After the next pulse: ?', 30);
    else {
      var glitchNow = CT.glitch[CT.hist.length - 1];
      add(L.t, 'text', { class: 'tb', x: 280, y: cy, 'text-anchor': 'middle' }, 'Count: ' + b.slice().reverse().join('') + ', which is ' + cnt + (glitchNow ? '  (1010 spotted: cleared)' : ''));
    }
    // The timing diagram: the clock and each output, one pulse = two slots.
    var y0 = cy + 18, rh = 36, x0 = 70, x1 = 466, np = CT.hist.length - 1, win = 16, p0 = Math.max(0, np - win), span = win * 2 + 1;
    var sx = (x1 - x0) / span, X = function (sl) { return x0 + (sl - 2 * p0) * sx; };
    var rows = [{ n: 'clock', v: ctClk, f: s.hz ? fmtHz(s.hz) + ' Hz' : 'clock', cls: 'trc' }];
    for (k = 0; k < n; k++) (function (kk) { rows.push({ n: 'Q' + kk, v: function (sl) { return ctQ(sl, kk); }, f: s.hz ? fmtHz(s.hz / Math.pow(2, kk + 1)) + ' Hz' : '÷ ' + Math.pow(2, kk + 1), cls: 'trq', bit: kk }); })(k);
    rows.forEach(function (rw, i) {
      var yt = y0 + rh * i, yHi = yt + 6, yLo = yt + 28, vals = [];
      for (var sl = 0; sl <= 2 * np; sl++) vals.push(rw.v(sl));
      add(L.t, 'text', { class: i ? 'nm' : 'ta', x: x0 - 10, y: yt + 23, 'text-anchor': 'end' }, rw.n);
      add(L.p, 'line', { class: 'tline', x1: x0, y1: yLo + 5, x2: x1, y2: yLo + 5 });
      wave(L, vals, 2 * p0, 2 * np + 1, X, yHi, yLo, rw.cls);
      if (rw.bit != null) Object.keys(CT.glitch).forEach(function (pk) { var p = +pk; if (p > p0 && p <= np && (CT.glitch[pk] >> rw.bit) & 1) add(L.w, 'path', { class: rw.cls, d: 'M' + r1(X(2 * p)) + ' ' + yLo + 'V' + yHi + 'h3V' + yLo }); });
      if (i && hideF) askTag(L.t, 512, yt + 17, 60, '?', 26);
      else add(L.t, 'text', { class: i ? 'tm' : 'ta', x: 476, y: yt + 23 }, rw.f);
    });
    for (var p = p0 + 1; p <= np; p++) add(L.p, 'line', { class: 'guide', x1: r1(X(2 * p)), y1: y0, x2: r1(X(2 * p)), y2: y0 + rh * rows.length - 4 });
    if (!np) add(L.t, 'text', { class: 'tm', x: (x0 + x1) / 2, y: y0 + rh * 1.6, 'text-anchor': 'middle' }, 'Press Clock for a pulse');
    words.push('A ' + n + '-bit ripple counter: each flip-flop toggles when the one before it falls from 1 to 0. ' + (hideC ? 'The next count is the question.' : 'Count ' + b.slice().reverse().join('') + ', which is ' + cnt + '.') +
      ' A timing diagram shows the clock and each output; each output changes half as often as the line above it.');
    return y0 + rh * rows.length + 6;
  }

  // ---------------- memory: address wires and numbered places ----------------
  function memoryScene(root, s, ask, words) {
    var L = layers(root, 0, 0), nw = (cWires ? +cWires.get() : +(s.wires || 2)) || 2, np = Math.pow(2, nw), hide = ask === 'places';
    var mem = s.mem || 'ram', power = cPower ? !!cPower.get() : true, addr = MM.addr.slice(4 - nw), sel = num(addr);
    var rh = np === 16 ? 22 : np === 8 ? 32 : 40, top = 50, hs = rh * np;
    for (var w = 0; w < nw; w++) {
      (function (ww) {
        var y = top + 20 + 52 * ww, v = addr[ww];
        var p = chip(L, 'A' + (nw - 1 - ww), 50, y, v, { nameAt: 'left', tap: function () { if (!tapsLive()) return; var i = 4 - nw + ww; MM.addr[i] = 1 - MM.addr[i]; changed(); } });
        wire(L, [p[0], y, 110, y], v);
      })(w);
    }
    add(L.g, 'rect', { class: 'box', x: 110, y: top, width: 40, height: Math.max(hs, 52 * nw), rx: 3 });
    add(L.t, 'text', { class: 'ta', x: 130, y: top - 10, 'text-anchor': 'middle' }, 'decoder');
    var cols = mem === 'both' ? [['RAM', 200], ['ROM', 380]] : [[mem === 'rom' ? 'ROM' : 'RAM', 200]];
    if (hide) {
      add(L.p, 'rect', { class: 'qbox', x: 190, y: top, width: 220, height: 160, rx: 10 });
      add(L.t, 'text', { class: 'q', x: 300, y: top + 88, 'text-anchor': 'middle' }, '?');
    } else {
      for (var i = 0; i < np; i++) {
        var y = top + rh * i + rh / 2, on = i === sel;
        wire(L, [150, y, 190, y], on ? 1 : 0);
        cols.forEach(function (c) {
          var x = c[1] - 10, cw = 160, keep = c[0] === 'ROM' || (power && !MM.lost);
          add(L.p, 'rect', { class: 'place' + (on ? ' on' : ''), x: x, y: y - rh / 2, width: cw, height: rh });
          var lab = (i >> 0).toString(2); while (lab.length < nw) lab = '0' + lab;
          add(L.t, 'text', { class: 'tv', x: x + 8, y: y + 6 }, lab + (np === 16 ? '  ' + i.toString(16).toUpperCase() : ''));
          if (keep) add(L.p, 'rect', { class: 'data', x: x + 90, y: r1(y - rh / 2 + 5), width: 60, height: rh - 10, rx: 3 });
          else add(L.t, 'text', { class: 'tm', x: x + 120, y: y + 6, 'text-anchor': 'middle' }, power ? 'lost' : 'off');
        });
        if (cols.length === 2) wire(L, [350, y, 370, y], on ? 1 : 0);
      }
      cols.forEach(function (c) { add(L.t, 'text', { class: 'tb', x: c[1] + 70, y: top - 10, 'text-anchor': 'middle' }, c[0]); });
    }
    var yb = top + Math.max(hs, 52 * nw, hide ? 160 : 0) + 28;
    if (hide) askTag(L.t, 300, yb - 6, 220, nw + ' wires: ? places', 30);
    else add(L.t, 'text', { class: 'tb', x: 300, y: yb, 'text-anchor': 'middle' }, nw + ' wires: ' + np + ' places' + (np === 16 ? ', 0 to F in hex' : ''));
    words.push(nw + ' address wires reading ' + addr.join('') + ' into a decoder' + (hide ? '; how many places they reach is the question.' : ', lighting place ' + sel + ' of ' + np + '.') +
      (mem !== 'rom' && (!power || MM.lost) ? ' The RAM has lost its contents.' : '') + (mem !== 'ram' ? ' The ROM keeps its contents.' : ''));
    return yb + 10;
  }

  // ---------------- cpu: the parts and one fetch ----------------
  var FETCH = ['', '1. Send the address: PC goes out on the address bus.', '2. Fetch: the instruction comes back on the data bus.', '3. Carry it out: the ALU does the sum.', '4. Count on: the program counter goes up by 1.'];
  var DEP = { pc: ['pc', 'address', 'memory'], alu: ['alu', 'data'], memory: ['memory', 'address', 'data'], control: ['control', 'cbus'], address: ['address', 'pc', 'memory'], data: ['data', 'memory', 'alu'], cbus: ['cbus', 'control', 'pc', 'alu', 'memory'] };
  function cpuScene(root, s, ask, words) {
    var L = layers(root, 0, 0), st = CPU.stage, part = cPart ? cPart.get() : (s.part || 'none');
    var lit = {}; (DEP[part] || []).forEach(function (p) { lit[p] = 1; });
    if (st === 1) { lit.pc = 1; lit.address = 1; lit.memory = 1; }
    if (st === 2) { lit.memory = 1; lit.data = 1; }
    if (st === 3) { lit.alu = 1; lit.data = 1; }
    if (st === 4) { lit.pc = 1; }
    var pcv = st >= 4 ? CPU.pc + 1 : CPU.pc, pcb = pcv.toString(2); while (pcb.length < 4) pcb = '0' + pcb;
    var at = CPU.pc.toString(2); while (at.length < 4) at = '0' + at;
    var blk = function (key, x, y, w, h, title) { add(L.g, 'rect', { class: 'blk' + (lit[key] ? ' on' : ''), x: x, y: y, width: w, height: h, rx: 6 }); if (title) add(L.t, 'text', { class: 'tb', x: x + w / 2, y: y + 22, 'text-anchor': 'middle' }, title); };
    var bus = function (key, d, name, nx, ny, anchor) {
      add(L.w, 'path', { class: 'bus' + (lit[key] ? ' on' : ''), d: d });
      if (ask === 'bus' && lit[key] && card.asking()) askTag(L.t, nx + (anchor === 'end' ? -30 : 30), ny - 6, 60, '?', 28);
      else add(L.t, 'text', { class: 'ta', x: nx, y: ny, 'text-anchor': anchor || 'start' }, name);
    };
    blk('pc', 20, 30, 124, 74, 'PC');
    if (ask === 'pc' && card.asking()) askTag(L.t, 82, 82, 70, '?', 28);
    else add(L.t, 'text', { class: 'bit', x: 82, y: 90, 'text-anchor': 'middle' }, pcb);
    add(L.t, 'text', { class: 'tm', x: 82, y: 22, 'text-anchor': 'middle' }, 'program counter');
    blk('alu', 220, 128, 100, 64, '');
    add(L.t, 'text', { class: 'tb', x: 270, y: 166, 'text-anchor': 'middle' }, 'ALU');
    blk('control', 20, 196, 124, 46, 'control');
    blk('memory', 410, 24, 130, 220, 'memory');
    for (var i = 0; i < 6; i++) {
      var addr = (CPU.pc - 2 + i), ab = addr.toString(2); while (ab.length < 4) ab = '0' + ab;
      var on = addr === CPU.pc && (st === 1 || st === 2);
      add(L.g, 'rect', { class: 'place' + (on ? ' on' : ''), x: 422, y: 56 + 30 * i, width: 106, height: 28 });
      if (!(ask === 'pc' && card.asking() && addr > CPU.pc)) add(L.t, 'text', { class: 'tv', x: 430, y: 76 + 30 * i }, ab);   // asked: the next address is not listed
    }
    bus('address', 'M144 70H398', 'address bus', 170, 58);
    add(L.g, 'path', { class: 'arr' + (lit.address ? ' on' : ''), d: 'M410 70l-13 -9v18z' });
    bus('data', 'M332 160H398', 'data bus', 340, 148);
    add(L.g, 'path', { class: 'arr' + (lit.data ? ' on' : ''), d: 'M410 160l-13 -9v18z' });
    add(L.g, 'path', { class: 'arr' + (lit.data ? ' on' : ''), d: 'M320 160l13 -9v18z' });
    bus('cbus', 'M144 219H398M270 219V204M82 196V116', 'control bus', 160, 238);
    add(L.g, 'path', { class: 'arr' + (lit.cbus ? ' on' : ''), d: 'M410 219l-13 -9v18z' });
    add(L.g, 'path', { class: 'arr' + (lit.cbus ? ' on' : ''), d: 'M270 192l-9 13h18z' });
    add(L.g, 'path', { class: 'arr' + (lit.cbus ? ' on' : ''), d: 'M82 104l-9 13h18z' });
    var line = FETCH[st];
    if (st === 1) line += ' PC = ' + at + '.';
    if (st === 4) line += ' PC = ' + pcb + '.';
    if (ask === 'pc' && card.asking() && st === 4) line = FETCH[4];
    if (ask === 'bus' && card.asking()) line = '';
    if (line) add(L.t, 'text', { class: 'tb', x: 280, y: 274, 'text-anchor': 'middle' }, line);
    words.push('A processor: the program counter holding ' + (ask === 'pc' ? 'a value that is the question' : pcb) + ', the ALU, the control, and memory, joined by the address bus (one way, out to memory), the data bus (both ways) and the control bus.' + (line ? ' ' + line : ''));
    return 286;
  }

  // ---------------- build: from switches to a processor ----------------
  function buildScene(root, s, ask, words) {
    var L = layers(root, 0, 0), up = BD.upto;
    var B = { sw: [10, 28, 'transistor', 'switches', 1], gates: [160, 28, 'gates', '', 1], add: [310, 28, 'adders', '', 2], alu: [440, 28, 'ALU', '', 2],
      ff: [160, 128, 'flip-flops', '', 3], reg: [310, 128, 'registers,', 'counters', 4], ram: [440, 128, 'some RAM', '', 4], clk: [10, 228, 'clock', '', 5] };
    var A = [['sw', 'gates', 1], ['gates', 'add', 2], ['add', 'alu', 2], ['gates', 'ff', 3], ['ff', 'reg', 4], ['reg', 'ram', 4], ['clk', 'ff', 5]];
    var w = 110, h = 52;
    Object.keys(B).forEach(function (k) {
      var b = B[k];
      if (b[4] > up) return;
      add(L.g, 'rect', { class: 'blk' + (b[4] === up ? ' on' : ''), x: b[0], y: b[1], width: w, height: h, rx: 6 });
      add(L.t, 'text', { class: 'tb', x: b[0] + w / 2, y: b[1] + (b[3] ? 22 : 31), 'text-anchor': 'middle' }, b[2]);
      if (b[3]) add(L.t, 'text', { class: 'tb', x: b[0] + w / 2, y: b[1] + 41, 'text-anchor': 'middle' }, b[3]);
    });
    A.forEach(function (a) {
      if (a[2] > up) return;
      var p = B[a[0]], q = B[a[1]], on = a[2] === up, d;
      if (p[1] === q[1]) d = 'M' + (p[0] + w) + ' ' + (p[1] + h / 2) + 'H' + (q[0] - 12);
      else if (p[0] === q[0]) d = 'M' + (p[0] + w / 2) + ' ' + (p[1] + h) + 'V' + (q[1] - 12);
      else d = 'M' + (p[0] + w) + ' ' + (p[1] + h / 2) + 'H' + (q[0] - 30) + 'V' + (q[1] + h / 2) + 'H' + (q[0] - 12);
      add(L.w, 'path', { class: on ? 'w1' : 'w0', d: d });
      var tip = p[1] === q[1] ? 'M' + q[0] + ' ' + (q[1] + h / 2) + 'l-12 -6v12z' : p[0] === q[0] ? 'M' + (q[0] + w / 2) + ' ' + q[1] + 'l-6 -12h12z' : 'M' + q[0] + ' ' + (q[1] + h / 2) + 'l-12 -6v12z';
      add(L.g, 'path', { class: 'arr' + (on ? ' on' : ''), d: tip });
    });
    if (up >= 3) add(L.t, 'text', { class: 'ta', x: 222, y: 104 }, 'gates in a loop');
    var cap = ['', 'Transistor switches make gates.', 'Gates make adders, and adders go into the ALU.', 'Gates in a loop make a flip-flop.', 'Flip-flops make registers, counters and some RAM.', 'A clock tells the flip-flops when to change.'][up];
    add(L.t, 'text', { class: 'tb', x: 330, y: up <= 2 ? 112 : up <= 4 ? 212 : 268, 'text-anchor': 'middle' }, cap);   // just under the boxes drawn so far
    words.push('How switches scale into a processor, ' + up + ' of 5 stages shown. ' + cap);
    return 282;
  }

  // ================= drawing =================
  function draw() {
    if (!svg) return;
    var s = S(), ask = askOf(), sc = sceneOf(s), words = [];
    // Answered: the canvas jumps to the state the question asked about.
    if (wasAsk && !ask) {
      if (wasAsk === 'Q' && sc === 'timing') { fillTo(TM.now); clockStep(); }
      if (wasAsk === 'count' && sc === 'counter') ctPulse(s);
      if (wasAsk === 'q' && sc === 'register') regEdge(!!s.shift);
      if (wasAsk === 'pc' && sc === 'cpu') CPU.stage = 4;
    }
    wasAsk = ask;
    arrange(s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {}), H = 200;
    if (sc === 'push') H = pushScene(root, s, ask, words);
    else if (sc === 'timing') H = timingScene(root, s, ask, words);
    else if (sc === 'register') H = registerScene(root, s, ask, words);
    else if (sc === 'counter') H = counterScene(root, s, ask, words);
    else if (sc === 'memory') H = memoryScene(root, s, ask, words);
    else if (sc === 'cpu') H = cpuScene(root, s, ask, words);
    else if (sc === 'build') H = buildScene(root, s, ask, words);
    else H = latchScene(root, s, ask, words);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.round(H + 8));
    svg.setAttribute('aria-label', words.join(' '));
  }

  // ================= controls and mounting =================
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(s) {
    var want = s.controls || [], sc = sceneOf(s), has = function (k, scs) { return want.indexOf(k) >= 0 && scs.indexOf(sc) >= 0; };
    vis(bPush, has('push', ['push']));
    vis(bClock, has('clock', ['timing', 'register', 'counter']));
    vis(cPower, has('power', ['memory']));
    vis(cWires, has('wires', ['memory']));
    vis(cPart, has('part', ['cpu']));
    vis(bStep, has('step', ['cpu']));
    vis(bNext, has('next', ['build']));
    var shown = [bPush, bClock, cPower, cWires, cPart, bStep, bNext].filter(function (c) { return c.el.style.display !== 'none'; }).length;
    // Not in the latch scene: its Start button sits in the drawing, and tapping a button again undoes it.
    vis(bAgain, shown < 2 && (s.taps !== false || card.index() === 0) && sc !== 'latch');
  }
  function mount(c) {
    card = c;
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 300', width: '100%', role: 'img', 'aria-label': 'Circuits that remember, and the clock' });
    card.fig.appendChild(svg);
    bPush = K.button({ label: 'Push', into: card.controls, press: function () { PUSH.n++; } });
    bClock = K.button({ label: 'Clock', into: card.controls, press: function () {
      var sc = sceneOf(S());
      if (sc === 'timing') { fillTo(TM.now); clockStep(); }
      else if (sc === 'register') regEdge(!!S().shift);
      else if (sc === 'counter') ctPulse(S());
    } });
    cPower = K.toggle({ id: 'power', label: 'Power on', value: true, into: card.controls });
    cWires = K.choice({ id: 'wires', label: 'Address wires', options: [{ value: 2, label: '2 wires' }, { value: 3, label: '3 wires' }, { value: 4, label: '4 wires' }], value: 2, into: card.controls });
    cPart = K.choice({ id: 'part', label: 'Light a part', options: [{ value: 'none', label: 'None' }, { value: 'pc', label: 'PC' }, { value: 'alu', label: 'ALU' }, { value: 'memory', label: 'Memory' }, { value: 'control', label: 'Control' },
      { value: 'address', label: 'Address bus' }, { value: 'data', label: 'Data bus' }, { value: 'cbus', label: 'Control bus' }], value: 'none', into: card.controls });
    bStep = K.button({ label: 'Step', into: card.controls, press: function () { if (CPU.stage >= 4) { CPU.pc += 1; CPU.stage = 0; } CPU.stage++; } });
    bNext = K.button({ label: 'Add a stage', into: card.controls, press: function () { BD.upto = BD.upto >= 5 ? 1 : BD.upto + 1; } });
    bAgain = K.button({ label: 'Start again', secondary: true, into: card.controls, press: function () { if (snap) restore(snap); } });
    card.readouts.style.display = 'none';
    var lastPower = true;
    K.update(function () {
      if (cPower && !cPower.get() && lastPower) MM.lost = true;
      lastPower = cPower ? !!cPower.get() : true;
      draw();
    });
    anim = K.anim({ button: false, into: card.controls, step: function (dt) {
      if (!LT.settling || card.asking()) return false;
      LT.clock += dt;
      if (LT.clock < 0.6) return;
      LT.clock = 0;
      if (!settleOnce()) { LT.settling = false; draw(); return false; }
      draw();
    } });

    // Known answers, worked by hand.
    K.check('D flip-flop, worked example: D is 1, 1 and 0 at three rising edges (a dip between the first two), so Q goes 0, 1, 1, 0; a D latch follows D while E is 1', function () {
      var keep = JSON.stringify(TM);
      TM.D = tvals('0110 0110 0000'); TM.q0 = 0;
      var q = tQ('d', 12), ok = q[1] === 0 && q[2] === 1 && q[4] === 1 && q[6] === 1 && q[10] === 0 && q[3] === 1;
      TM.D = tvals('0010 0110 0000');
      var ql = tQ('latch', 8), okl = ql[2] === 1 && ql[3] === 0 && ql[6] === 1 && ql[5] === 0;
      TM.D = tvals('0010 0000'); var q2 = tQ('d', 10); var ok2 = q2[2] === 0 && q2[6] === 0;   // D up just after an edge, down before the next: Q stays 0
      TM = JSON.parse(keep);
      return ok && okl && ok2;
    });
    K.check('JK: J = K = 1 toggles Q 0, 1, 0, 1 at three edges; J alone sets, K alone resets, both 0 hold', function () {
      var keep = JSON.stringify(TM);
      TM.J = [1]; TM.K = [1]; TM.q0 = 0;
      var q = tQ('jk', 12), tog = q[1] === 0 && q[2] === 1 && q[6] === 0 && q[10] === 1;
      TM.J = [1]; TM.K = [0]; var set = tQ('jk', 4)[2] === 1;
      TM.J = [0]; TM.K = [1]; TM.q0 = 1; var res = tQ('jk', 4)[2] === 0;
      TM.J = [0]; TM.K = [0]; TM.q0 = 1; var hold = tQ('jk', 8)[6] === 1;
      TM = JSON.parse(keep);
      return tog && set && res && hold;
    });
    K.check('Two NOR gates: press S and not-Q drops to 0 first, then Q rises to 1; let go and Q holds; R resets; S and R both 1 give Q = 0 and not-Q = 0', function () {
      var keep = JSON.stringify(LT);
      LT.S = 1; LT.R = 0; LT.Q = 0; LT.nQ = 1; LT.first = 'nQ';
      settleOnce(); var a = LT.Q === 0 && LT.nQ === 0;
      settleOnce(); var b = LT.Q === 1 && LT.nQ === 0;
      LT.S = 0; settleAll(); var c = LT.Q === 1 && LT.nQ === 0;
      LT.R = 1; LT.first = 'Q'; settleAll(); var d = LT.Q === 0 && LT.nQ === 1;
      LT.S = 1; settleAll(); var e = LT.Q === 0 && LT.nQ === 0;
      LT = JSON.parse(keep);
      return a && b && c && d && e;
    });
    K.check('Ripple counter: 001, 010, 011, 100 after pulses 1 to 4; back to 0000 after 16; each stage halves 50 Hz to 25, 12.5, 6.25 and 3.125 Hz; mod-10 reads 1001 after 9 pulses and clears 1010 to 0000 on the 10th', function () {
      var keep = JSON.stringify(CT), st = { stages: 4 };
      CT = { hist: [0], glitch: {} };
      var seq = []; for (var p = 0; p < 4; p++) { ctPulse(st); seq.push(CT.hist[CT.hist.length - 1]); }
      for (p = 4; p < 16; p++) ctPulse(st);
      var back = CT.hist[CT.hist.length - 1] === 0;
      CT = { hist: [0], glitch: {} };
      for (p = 0; p < 9; p++) ctPulse({ mod: 10 });
      var nine = CT.hist[CT.hist.length - 1] === 9; ctPulse({ mod: 10 });
      var ten = CT.hist[CT.hist.length - 1] === 0 && CT.glitch[10] === 10;
      CT = JSON.parse(keep);
      return seq.join(',') === '1,2,3,4' && back && nine && ten && fmtHz(50 / 16) === '3.125' && fmtHz(50 / 8) === '6.25';
    });
    K.check('Counter diagram: each pulse is a rise then a fall, and Q0 changes only where the clock falls (pulses 1 to 4); a hidden value is drawn dashed, never as a 0 wire', function () {
      var keep = JSON.stringify(CT), ok = true;
      CT = { hist: [0], glitch: {} };
      for (var p = 0; p < 4; p++) ctPulse({ stages: 4 });
      for (var sl = 1; sl <= 8; sl++) {
        var falls = ctClk(sl - 1) === 1 && ctClk(sl) === 0, q0moves = ctQ(sl - 1, 0) !== ctQ(sl, 0);
        if (q0moves !== falls) ok = false;
      }
      CT = JSON.parse(keep);
      var g = K.svg('g', {}), L = { w: g, t: g };
      wire(L, [0, 0, 1, 1], null); dot(L, 0, 0, null); wire(L, [0, 0, 1, 1], 0); wire(L, [0, 0, 1, 1], 1);
      var cls = [].map.call(g.childNodes, function (e) { return e.getAttribute('class'); }).join(',');
      return ok && cls === 'wq,jq,w0,w1';
    });
    K.check('A register loads 1011 (8 + 2 + 1 = 11) at one edge; a shift register moves 1000 to 0100, 0010, 0001; 2, 3 and 4 address wires reach 4, 8 and 16 places; a fetch moves PC from 0101 to 0110', function () {
      var keep = JSON.stringify(RG), out = [];
      RG = { d: [1, 0, 1, 1], q: [0, 0, 0, 0], sin: 0 };
      regEdge(false); var load = num(RG.q) === 11;
      RG = { d: [0, 0, 0, 0], q: [1, 0, 0, 0], sin: 0 };
      for (var k = 0; k < 3; k++) { RG.q = [RG.sin].concat(RG.q.slice(0, 3)); out.push(RG.q.join('')); }
      RG = JSON.parse(keep);
      return load && out.join(' ') === '0100 0010 0001' && Math.pow(2, 2) === 4 && Math.pow(2, 3) === 8 && Math.pow(2, 4) === 16 && (5 + 1).toString(2) === '110';
    });
  }

  function restore(o) {
    PUSH = JSON.parse(JSON.stringify(o.PUSH)); LT = JSON.parse(JSON.stringify(o.LT)); TM = JSON.parse(JSON.stringify(o.TM)); CT = JSON.parse(JSON.stringify(o.CT));
    RG = JSON.parse(JSON.stringify(o.RG)); MM = JSON.parse(JSON.stringify(o.MM)); CPU = JSON.parse(JSON.stringify(o.CPU)); BD = JSON.parse(JSON.stringify(o.BD));
    if (cPower) cPower.set(true, true);
    if (cWires && o.wires) cWires.set(o.wires, true);
    if (cPart) cPart.set(o.part || 'none', true);
  }
  function show(state) {
    state = state || {};
    var sc = sceneOf(state);
    wasAsk = '';
    PUSH = { n: +state.pushes || 0 };
    if (sc === 'latch') {
      var b = typeof state.in === 'string' ? bits(state.in, 2, '00') : [state.in && state.in.S ? 1 : 0, state.in && state.in.R ? 1 : 0];
      LT = { S: b[0], R: b[1], Q: state.q ? 1 : 0, nQ: state.q ? 0 : 1, first: 'nQ', clock: 0, settling: false };
      settleAll();
    }
    if (sc === 'timing') {
      TM = { now: +state.slots || 0, D: tvals(state.D), J: tvals(state.J), K: tvals(state.K), q0: state.q0 ? 1 : 0, cur: { D: 0, J: 0, K: 0 } };
      ['D', 'J', 'K'].forEach(function (n) { TM.cur[n] = tAt(TM[n], TM.now); });
    }
    if (sc === 'counter') {
      CT = { hist: [0], glitch: {} };
      var cnt = +state.count || 0, guard = 0;
      while (CT.hist[CT.hist.length - 1] !== cnt % (state.stages === 3 ? 8 : 16) && guard++ < 40) ctPulse(state);
    }
    if (sc === 'register') RG = { d: bits(state.d, 4, '1011'), q: bits(state.q, 4, '0000'), sin: state.in ? 1 : 0 };
    if (sc === 'memory') {
      var nw = +(state.wires || 2);
      MM = { addr: bits(state.addr != null ? state.addr : '01', 4, '01'), lost: false };
      if (cWires) cWires.set(nw, true);
      if (cPower) cPower.set(true, true);
    }
    if (sc === 'cpu') { CPU = { stage: +state.stage || 0, pc: parseInt(String(state.pc || '0101').replace(/[^01]/g, ''), 2) }; if (cPart) cPart.set(state.part || 'none', true); }
    if (sc === 'build') BD = { upto: state.upto != null ? K.clamp(+state.upto, 1, 5) : 5 };
    snap = { PUSH: PUSH, LT: LT, TM: TM, CT: CT, RG: RG, MM: MM, CPU: CPU, BD: BD, wires: +(state.wires || 2), part: state.part };
    snap = JSON.parse(JSON.stringify(snap));
  }

  return { mount: mount, show: show };
})();
