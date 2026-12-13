/* ===== The PLC bench: Module 14's canvas for lesson i7 (PLCs) =====
   Along the top, the scan as a strip of three stages: 1 Read inputs, 2 Solve rungs, 3 Write outputs, then round again;
   the stage just done is filled. On the left, the field wiring: a +24 V line feeding a Start push button (normally
   open) and a Stop push button (normally closed) into the PLC's inputs, and one of its outputs driving the motor's
   contactor coil back to 0 V. On the right, inside the PLC, the ladder: two upright rails and rung 1, a Stop contact,
   then a Start contact with a Motor_Run contact in parallel (the seal-in), and the Motor_Run coil. Every contact is
   drawn open, true when its bit is 1. Wherever a path of true contacts reaches from the left rail, the rung is shaded
   up to there; the coil is filled while its bit is 1. Under the ladder, a table of the bits as 1 or 0.
   Pressing a button changes its wire at once, but its bit in the table changes only at the read stage; the rung is
   solved, in order from the top, only at the solve stage (Motor_Run = Stop AND (Start OR Motor_Run), using the coil's
   bit from the scan before); the contactor changes only at the write stage. Rungs 2 and 3 add an on-delay timer
   (TON, preset 5 s) started by a Motor_Run contact, and a second motor's coil from the timer's output. A 4–20 mA
   pressure transmitter can feed an analog input. An emergency stop, when drawn, is hard-wired outside the PLC.
   Fixes after review (12 Dec): the `live` key draws the wire's current now beside the read stage's copy.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     preset   the timer's preset in s (default 5)
     mA: {min, max, step, value}   the transmitter's current slider in mA (default 4 to 20 in 0.5 mA steps, on 12)
     range    the transmitter's range in bar, [bottom, top] (default [0, 10])
     pace     seconds each stage shows while the scan runs by itself (default 0.4; a drawing pace: a real PLC scans many
              times a second)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     start, stop   true: that button is held down on entering the step (default both released)
     bits       the bits on entering, any of {Start, Stop, Motor_Run, Done, Motor_2} as 1 or 0 (default: what the
                buttons give, Start 0 and Stop 1, and Motor_Run 0; Done and Motor_2 follow the timer)
     out        the outputs on entering: 1 or 0 for the contactor's output (default: Motor_Run's bit; Motor_2's follows
                its bit)
     stage      'read' | 'solve' | 'write': the stage just done on entering (default 'write': a whole scan done)
     scans      a number of whole scans to run on entering, from the buttons and bits given (default 0)
     rungs      1 (default) | 3: rungs 2 and 3, the on-delay timer and the second motor
     timer      the timer's time on entering, in s (default 0). It counts only while the scan runs.
     run        true: the scan runs by itself on entering, one stage every 0.4 s (the timer then counts in real time)
     estop      true: an emergency stop drawn in the field wiring, outside the PLC: one of its contacts in the contactor
                coil's wire (pressed, the contactor drops at once, whatever the PLC's output says), its other contact in
                series with the Stop button (so the PLC also reads Stop as 0, unlatches, and the motor stays off when the
                E-stop is reset)
     estopped   true: the E-stop starts pressed
     analog     true: a 0 to 10 bar pressure transmitter sends 4 to 20 mA to an analog input; the PLC shows the current
                in mA and the reading in bar, worked out as (current − 4 mA) × 10 bar ÷ 16 mA, written out
     mA         the transmitter's current on entering, in mA
     live       (analog) the current on the wire now, in mA, when it has changed since the read stage: written under
                the wire as "now 16 mA", while the PLC's box keeps the read stage's copy (mA)
     table      false: no bit table (default true)
     controls   what Dan may use: any of 'start' (a button, Press Start / Release Start), 'stop' (Press Stop /
                Release Stop), 'next' (a button, "Next stage: solve", naming the stage it does;
                just "Next stage" while the question asks which comes next), 'run' (Run the scan / Pause: the scan
                runs by itself), 'estop' (Press E-stop / Reset E-stop), 'mA' (the current slider) (default
                ['start', 'stop', 'next'])
     ask        what the open question asks; its place shows "?" and nothing else gives it away:
                'Motor_Run' (the coil, its bit in the table and the contactor wait, and the rung's shading) |
                'Start' | 'Stop' (that bit in the table) | 'contactor' (the contactor and motor) | 'stage' (no stage
                filled: which comes next) | 'timer' (its time and its output bit) | 'Motor_2' | 'bar' (the reading in
                bar, and its working) | 'mA' (the current)
*/
const CANVAS = (function () {
  var cfg, card, svg, last = null, crop = null, cropKey = '', anim = null;
  var C = {};
  var ST = ['read', 'solve', 'write'];
  // The bench: the buttons, the PLC's memory and its outputs.
  var B = { start: false, stop: false, estop: false, img: { Start: 0, Stop: 1 }, mem: { Motor_Run: 0, Done: 0, Motor_2: 0 }, out: { Motor: 0, Motor_2: 0 }, stage: 2, acc: 0, clock: 0 };

  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function quiet() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('k-testing'); }
  function num(v) { return String(+(+v).toPrecision(4)).replace('-', '−'); }

  // ---- the model: field wiring, then one stage of the scan at a time ----
  function wires() {   // what each input terminal sees now: Start is normally open, Stop normally closed (and the E-stop in series)
    return { Start: B.start ? 1 : 0, Stop: !B.stop && !B.estop ? 1 : 0 };
  }
  function solveRungs(img, mem, dt) {   // the rungs in order, from the top; the coil's own bit is from the scan before
    var m = { Motor_Run: img.Stop && (img.Start || mem.Motor_Run) ? 1 : 0, Done: mem.Done, Motor_2: mem.Motor_2 };
    var acc = m.Motor_Run ? B.acc + (dt || 0) : 0;   // rung 2: the on-delay timer, reset when its rung goes false
    m.Done = acc >= cfg.preset - 1e-9 ? 1 : 0;
    m.Motor_2 = m.Done;                               // rung 3
    return { mem: m, acc: acc };
  }
  function doStage(k, dt) {
    if (k === 0) { var w = wires(); B.img = { Start: w.Start, Stop: w.Stop }; }
    else if (k === 1) { var r = solveRungs(B.img, B.mem, dt); B.mem = r.mem; B.acc = r.acc; }
    else B.out = { Motor: B.mem.Motor_Run, Motor_2: B.mem.Motor_2 };
    B.stage = k;
  }
  function nextStage(dt) { doStage((B.stage + 1) % 3, dt); }
  function contactor() { return B.out.Motor && !B.estop ? 1 : 0; }   // the E-stop's contact in the coil wire is hard-wired
  function reading(mA) { return (mA - 4) * (cfg.range[1] - cfg.range[0]) / 16 + cfg.range[0]; }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {
    h = h || 28;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 7 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 7), 'text-anchor': 'middle' }, text);
  }
  function live(g, d) { add(g, 'path', { class: 'live', d: d }); }   // a shaded band under a wire that carries power or truth
  function contact(g, x, y) {   // a ladder contact drawn open: two upright bars, 16 apart
    add(g, 'line', { class: 'bar', x1: x, y1: y - 13, x2: x, y2: y + 13 });
    add(g, 'line', { class: 'bar', x1: x + 16, y1: y - 13, x2: x + 16, y2: y + 13 });
  }
  function coil(g, x, y, on, ask) {   // a ladder coil: ( ), filled while its bit is 1
    if (on && !ask) add(g, 'circle', { class: 'coilon', cx: x, cy: y, r: 13 });
    add(g, 'path', { class: 'bar', d: 'M' + (x - 6) + ' ' + (y - 14) + 'a16 16 0 0 0 0 28M' + (x + 6) + ' ' + (y - 14) + 'a16 16 0 0 1 0 28' });
  }

  // ---- the scan strip ----
  function drawStrip(g, lab, ask) {
    var boxes = [[12, 'Read inputs'], [200, 'Solve rungs'], [388, 'Write outputs']];
    boxes.forEach(function (b, k) {
      var on = B.stage === k && ask !== 'stage';
      add(g, 'rect', { class: on ? 'stg on' : 'stg', x: b[0], y: 14, width: 160, height: 40, rx: 8 });
      add(lab, 'text', { class: on ? 'tonav' : 'tb', x: b[0] + 80, y: 40, 'text-anchor': 'middle' }, (k + 1) + ' ' + b[1]);
      if (k < 2) { add(g, 'line', { class: 'wire', x1: b[0] + 160, y1: 34, x2: b[0] + 184, y2: 34 }); head(g, b[0] + 186, 34, 1, 0); }
    });
    add(g, 'path', { class: 'ret', d: 'M468 54V70H352M208 70H92V60' }); head(g, 92, 56, 0, -1);
    add(lab, 'text', { class: 'tm', x: 280, y: 76, 'text-anchor': 'middle' }, 'and round again');
  }
  function head(g, x, y, dx, dy) {
    var s = 9, w = 5;
    add(g, 'path', { class: 'ahd', d: 'M' + r1(x) + ' ' + r1(y) + 'L' + r1(x - dx * s - dy * w) + ' ' + r1(y - dy * s + dx * w) + 'L' + r1(x - dx * s + dy * w) + ' ' + r1(y - dy * s - dx * w) + 'Z' });
  }

  // ---- the field wiring, left of the PLC ----
  var TX = 232;   // the PLC's edge, where the field wires land on its terminals
  function pushButton(g, lab, x, y, nc, pressed, name) {   // terminals at x and x + 36 on a wire at y
    add(g, 'circle', { class: 'term', cx: x, cy: y, r: 3.5 }); add(g, 'circle', { class: 'term', cx: x + 36, cy: y, r: 3.5 });
    var closed = nc ? !pressed : pressed, by = closed ? y : (nc ? y + 12 : y - 12), hy = pressed ? y - 14 : y - 26;
    add(g, 'line', { class: 'wire', x1: x - 2, y1: by, x2: x + 38, y2: by });
    add(g, 'line', { class: 'stem', x1: x + 18, y1: by, x2: x + 18, y2: hy });
    add(g, 'line', { class: 'wire', x1: x + 8, y1: hy, x2: x + 28, y2: hy });
    add(lab, 'text', { class: 'tb', x: x + 18, y: y - 36, 'text-anchor': 'middle' }, name);
    add(lab, 'text', { class: 'tm', x: x + 18, y: y + 32, 'text-anchor': 'middle' }, pressed ? 'pressed' : nc ? 'closed at rest' : 'open at rest');
  }
  function eContact(g, x, y, open) {   // one of the E-stop's normally closed contacts
    add(g, 'circle', { class: 'term', cx: x, cy: y, r: 3 }); add(g, 'circle', { class: 'term', cx: x + 28, cy: y, r: 3 });
    add(g, 'line', { class: 'wire', x1: x - 2, y1: open ? y + 10 : y, x2: x + 30, y2: open ? y + 10 : y });
  }
  function drawField(g, lab, ask, Y) {
    var s = S(), es = !!s.estop, x0 = 24, EX = 150;
    var yS = Y.r1, yP = Y.stop, yO = Y.out;
    add(lab, 'text', { class: 'tb', x: 8, y: yS - 50 }, '+24 V');
    // What is live: the +24 V line, and each wire as far as a closed contact lets it.
    live(g, 'M' + x0 + ' ' + (yS - 42) + 'V' + yP);
    if (B.start) live(g, 'M' + x0 + ' ' + yS + 'H' + TX);
    if (!B.stop) live(g, 'M' + x0 + ' ' + yP + 'H' + (B.estop ? EX : TX));
    add(g, 'line', { class: 'wire', x1: x0, y1: yS - 42, x2: x0, y2: yP });
    add(g, 'path', { class: 'wire', d: 'M' + x0 + ' ' + yS + 'H64M100 ' + yS + 'H' + TX });
    pushButton(g, lab, 64, yS, false, B.start, 'Start');
    add(g, 'path', { class: 'wire', d: 'M' + x0 + ' ' + yP + 'H64M100 ' + yP + (es ? 'H' + EX + 'M' + (EX + 28) + ' ' + yP : '') + 'H' + TX });
    pushButton(g, lab, 64, yP, true, B.stop, 'Stop');
    add(g, 'circle', { class: 'nd', cx: x0, cy: yS, r: 3.5 });
    // The output: the PLC's output terminal, (the E-stop), the contactor's coil, 0 V.
    var on = contactor(), hide = ask === 'Motor_Run' || ask === 'contactor';
    if (B.out.Motor && !hide) live(g, 'M' + TX + ' ' + yO + 'H' + (B.estop ? EX + 28 : x0));
    add(g, 'path', { class: 'wire', d: 'M' + TX + ' ' + yO + (es ? 'H' + (EX + 28) + 'M' + EX + ' ' + yO : '') + 'H124M84 ' + yO + 'H' + x0 });
    add(g, 'rect', { class: on && !hide ? 'kcoil on' : 'kcoil', x: 84, y: yO - 11, width: 40, height: 22 });
    add(lab, 'text', { class: 'tb', x: 104, y: yO - 20, 'text-anchor': 'middle' }, 'contactor K1');
    add(lab, 'text', { class: 'tb', x: 8, y: yO + 32 }, '0 V');
    if (hide) askTag(lab, 112, yO + 32, 120, 'motor ?');
    else add(lab, 'text', { class: on ? 'tn' : 'tm', x: 52, y: yO + 32 }, on ? 'motor running' : 'motor stopped');
    if (es) {   // the E-stop: hard-wired, outside the PLC, one contact in each line, linked
      var d = B.estop ? 10 : 0, lx = EX + 14;
      eContact(g, EX, yP, B.estop); eContact(g, EX, yO, B.estop);
      add(g, 'line', { class: 'link', x1: lx, y1: yP + d, x2: lx, y2: yO + d });
      add(g, 'line', { class: 'stem', x1: lx, y1: yP + d, x2: lx, y2: yP - 28 });
      add(g, 'path', { class: 'mush', d: 'M' + (lx - 13) + ' ' + (yP - 28) + 'a13 13 0 0 1 26 0Z' });
      add(lab, 'text', { class: 'tw', x: lx - 8, y: yP + 56, 'text-anchor': 'end' }, B.estop ? 'E-stop, pressed' : 'E-stop');
      add(lab, 'text', { class: 'tm', x: lx - 8, y: yP + 75, 'text-anchor': 'end' }, 'hard-wired');
    }
  }

  // ---- the ladder, inside the PLC ----
  var LR = 270, RR = 546;
  function drawLadder(g, lab, ask, Y, rungs) {
    var img = B.img, mem = B.mem, hideHl = ask === 'Motor_Run';
    var y1 = Y.r1, yb = y1 + 46;
    add(g, 'line', { class: 'rail', x1: LR, y1: y1 - 24, x2: LR, y2: Y.bottom });
    add(g, 'line', { class: 'rail', x1: RR, y1: y1 - 24, x2: RR, y2: Y.bottom });
    // Rung 1: Stop, then Start with Motor_Run in parallel, then the coil.
    var sX = 296, aX = 362, J1 = 336, J2 = 408, cX = 494;
    if (!hideHl) {
      var d = 'M' + LR + ' ' + y1 + 'H' + sX;
      if (img.Stop) {
        d += 'H' + J1;
        if (img.Start) d += 'M' + J1 + ' ' + y1 + 'H' + J2;
        if (mem.Motor_Run) d += 'M' + J1 + ' ' + y1 + 'V' + yb + 'H' + J2 + 'V' + y1;
        if (img.Start || mem.Motor_Run) d += 'M' + J2 + ' ' + y1 + 'H' + (cX - 16);
        if (!img.Start) d += 'M' + J1 + ' ' + y1 + 'H' + aX;
        if (!mem.Motor_Run) d += 'M' + J1 + ' ' + y1 + 'V' + yb + 'H' + aX;
      }
      live(g, d);
    }
    add(g, 'path', { class: 'wire', d: 'M' + LR + ' ' + y1 + 'H' + sX + 'M' + (sX + 16) + ' ' + y1 + 'H' + aX + 'M' + (aX + 16) + ' ' + y1 + 'H' + (cX - 16) + 'M' + (cX + 16) + ' ' + y1 + 'H' + RR });
    add(g, 'path', { class: 'wire', d: 'M' + J1 + ' ' + y1 + 'V' + yb + 'H' + aX + 'M' + (aX + 16) + ' ' + yb + 'H' + J2 + 'V' + y1 });
    add(g, 'circle', { class: 'nd', cx: J1, cy: y1, r: 3.5 }); add(g, 'circle', { class: 'nd', cx: J2, cy: y1, r: 3.5 });
    contact(g, sX, y1); contact(g, aX, y1); contact(g, aX, yb);
    coil(g, cX, y1, mem.Motor_Run, hideHl);
    add(lab, 'text', { class: 't', x: sX + 8, y: y1 - 22, 'text-anchor': 'middle' }, 'Stop');
    add(lab, 'text', { class: 't', x: aX + 8, y: y1 - 22, 'text-anchor': 'middle' }, 'Start');
    add(lab, 'text', { class: 't', x: aX + 8, y: yb + 32, 'text-anchor': 'middle' }, 'Motor_Run');
    add(lab, 'text', { class: 'tb', x: cX, y: y1 - 24, 'text-anchor': 'middle' }, 'Motor_Run');
    if (hideHl) askTag(lab, cX, y1 + 36, 40, '?', 26);
    add(lab, 'text', { class: 'tm', x: LR - 8, y: y1 + 6, 'text-anchor': 'end' }, '1');
    if (rungs >= 3) {
      // Rung 2: Motor_Run starts the on-delay timer.
      var y2 = Y.r2, y3 = Y.r3, kX = 320, tX = 380, tW = 124;
      if (mem.Motor_Run && !hideHl) live(g, 'M' + LR + ' ' + y2 + 'H' + tX);
      add(g, 'path', { class: 'wire', d: 'M' + LR + ' ' + y2 + 'H' + kX + 'M' + (kX + 16) + ' ' + y2 + 'H' + tX + 'M' + (tX + tW) + ' ' + y2 + 'H' + RR });
      contact(g, kX, y2);
      add(lab, 'text', { class: 't', x: kX + 8, y: y2 - 22, 'text-anchor': 'middle' }, 'Motor_Run');
      add(g, 'rect', { class: 'tonbox' + (mem.Done && ask !== 'timer' ? ' done' : ''), x: tX, y: y2 - 20, width: tW, height: 66, rx: 4 });
      add(lab, 'text', { class: 'tb', x: tX + tW / 2, y: y2 + 2, 'text-anchor': 'middle' }, 'TON');
      add(lab, 'text', { class: 't', x: tX + 10, y: y2 + 22 }, 'preset ' + num(cfg.preset) + ' s');
      if (ask === 'timer') askTag(lab, tX + tW / 2, y2 + 60, 80, 'time ?', 24);
      else add(lab, 'text', { class: 'tn', x: tX + 10, y: y2 + 40 }, 'time ' + Math.min(B.acc, cfg.preset).toFixed(1) + ' s');
      add(lab, 'text', { class: 'tm', x: LR - 8, y: y2 + 6, 'text-anchor': 'end' }, '2');
      // Rung 3: the timer's output turns on Motor_2.
      var hid3 = ask === 'timer' || ask === 'Motor_2';
      if (mem.Done && !hid3) live(g, 'M' + LR + ' ' + y3 + 'H' + (cX - 16));
      add(g, 'path', { class: 'wire', d: 'M' + LR + ' ' + y3 + 'H' + kX + 'M' + (kX + 16) + ' ' + y3 + 'H' + (cX - 16) + 'M' + (cX + 16) + ' ' + y3 + 'H' + RR });
      contact(g, kX, y3);
      coil(g, cX, y3, mem.Motor_2, hid3);
      add(lab, 'text', { class: 't', x: kX + 8, y: y3 - 22, 'text-anchor': 'middle' }, 'Done');
      add(lab, 'text', { class: 'tb', x: cX, y: y3 - 24, 'text-anchor': 'middle' }, 'Motor_2');
      add(lab, 'text', { class: 'tm', x: LR - 8, y: y3 + 6, 'text-anchor': 'end' }, '3');
    }
  }

  // ---- the bit table ----
  function drawTable(g, lab, ask, y, rungs) {
    var cols = [['Start', B.img.Start], ['Stop', B.img.Stop], ['Motor_Run', B.mem.Motor_Run]];
    if (rungs >= 3) cols.push(['Done', B.mem.Done], ['Motor_2', B.mem.Motor_2]);
    var x0 = 240, x1 = 550, want = cols.map(function (c) { return Math.max(40, c[0].length * 8.8) + 10; });
    var sum = want.reduce(function (a, b) { return a + b; }, 0), sc = (x1 - x0) / sum, xs = x0;
    add(g, 'rect', { class: 'tbl', x: x0, y: y, width: x1 - x0, height: 58, rx: 6 });
    add(lab, 'text', { class: 'ta', x: x0, y: y - 10 }, 'bits in the PLC\'s memory');
    cols.forEach(function (c, k) {
      var w = want[k] * sc, cx = xs + w / 2;
      if (k) add(g, 'line', { class: 'grid', x1: r1(xs), y1: y + 4, x2: r1(xs), y2: y + 54 });
      add(lab, 'text', { class: 'tm', x: r1(cx), y: y + 22, 'text-anchor': 'middle' }, c[0]);
      var hid = ask === c[0] || (ask === 'timer' && (c[0] === 'Done' || c[0] === 'Motor_2'));
      if (hid) askTag(lab, r1(cx), y + 40, 34, '?', 22);
      else add(lab, 'text', { class: c[1] ? 'bit1' : 'bit0', x: r1(cx), y: y + 47, 'text-anchor': 'middle' }, String(c[1]));
      xs += w;
    });
  }

  // ---- the 4–20 mA input ----
  function drawAnalog(g, lab, p, ask, y) {
    var mA = +p.mA, bar = reading(mA);
    add(g, 'circle', { class: 'tx', cx: 52, cy: y, r: 20 });
    add(lab, 'text', { class: 'tb', x: 52, y: y + 6, 'text-anchor': 'middle' }, 'PT');
    add(lab, 'text', { class: 'tm', x: 52, y: y + 42, 'text-anchor': 'middle' }, num(cfg.range[0]) + '–' + num(cfg.range[1]) + ' bar');
    add(g, 'path', { class: 'wire', d: 'M72 ' + y + 'H' + TX });
    add(lab, 'text', { class: 'ta', x: 150, y: y - 10, 'text-anchor': 'middle' }, '4–20 mA');
    if (S().live != null) add(lab, 'text', { class: 'tn', x: 150, y: y + 24, 'text-anchor': 'middle' }, 'now ' + num(+S().live) + ' mA');
    add(lab, 'text', { class: 'ta', x: 246, y: y - 26 }, 'analog input');
    var dsp = function (x, text, asked) {
      if (asked) { askTag(lab, x, y, 92, '?', 30); return; }
      add(g, 'rect', { class: 'disp', x: x - 46, y: y - 15, width: 92, height: 30, rx: 6 });
      add(lab, 'text', { class: 'rd', x: x, y: y + 6, 'text-anchor': 'middle' }, text);
    };
    dsp(296, mA.toFixed(1) + ' mA', ask === 'mA');
    add(lab, 'text', { class: 'tb', x: 360, y: y + 6, 'text-anchor': 'middle' }, '→');
    dsp(424, bar.toFixed(1) + ' bar', ask === 'bar');
    if (ask !== 'bar' && ask !== 'mA') add(lab, 'text', { class: 'tn', x: 246, y: y + 40 }, '(' + num(mA) + ' − 4) × ' + num(cfg.range[1] - cfg.range[0]) + ' ÷ 16 = ' + bar.toFixed(1) + ' bar');
  }

  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), ask = askOf(), rungs = +s.rungs >= 3 ? 3 : 1;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var root = add(svg, 'g', {}), g = add(root, 'g', {}), lab = add(root, 'g', {});
    drawStrip(g, lab, ask);
    var Y = { r1: 146 };
    Y.r2 = Y.r1 + 130; Y.r3 = Y.r2 + 86;
    Y.bottom = rungs >= 3 ? Y.r3 + 24 : Y.r1 + 80;
    Y.stop = Y.r1 + 100; Y.out = Y.stop + 122;
    var tableY = Y.bottom + 40, end = s.table === false ? Y.bottom : tableY + 58;
    var aY = s.analog ? Math.max(end + 62, Y.out + 92) : null, boxEnd = Math.max(s.analog ? aY + 52 : end + 12, Y.out + 12);
    add(g, 'rect', { class: 'plc', x: TX, y: 92, width: 554 - TX, height: boxEnd - 92, rx: 8 });
    add(lab, 'text', { class: 'ta', x: TX + 8, y: 112 }, 'PLC');
    drawField(g, lab, ask, Y);
    drawLadder(g, lab, ask, Y, rungs);
    if (s.table !== false) drawTable(g, lab, ask, tableY, rungs);
    if (s.analog) drawAnalog(g, lab, p, ask, aY);
    var bits = 'Start ' + B.img.Start + ', Stop ' + B.img.Stop + ', Motor_Run ' + (ask === 'Motor_Run' ? 'asked' : B.mem.Motor_Run);
    svg.setAttribute('aria-label', 'A PLC scan: ' + (ask === 'stage' ? 'which stage comes next is the question' : 'stage ' + (B.stage + 1) + ', ' + ['read the inputs', 'solve the rungs', 'write the outputs'][B.stage] + ', just done') +
      '. Start is ' + (B.start ? 'held' : 'released') + ', Stop ' + (B.stop ? 'pressed' : 'released') + '. Bits: ' + bits + '. The motor is ' + (ask === 'Motor_Run' || ask === 'contactor' ? 'the question' : contactor() ? 'running' : 'stopped') + '.');
    fitView(root);
  }
  function fitView(root) {
    var b = null;
    try { b = root.getBBox(); } catch (e) { b = null; }
    if (!b || b.height < 20) { svg.setAttribute('viewBox', '0 0 560 420'); return; }
    var y0 = Math.floor(b.y - 8), y1 = Math.ceil(b.y + b.height + 8), key = String(card.index());
    if (crop && cropKey === key) { y0 = Math.min(y0, crop[0]); y1 = Math.max(y1, crop[1]); }
    crop = [y0, y1]; cropKey = key;
    svg.setAttribute('viewBox', '0 ' + y0 + ' 560 ' + (y1 - y0));
  }

  // ---- what the card shows around the canvas ----
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = s.controls || ['start', 'stop', 'next'];
    vis(C.start, want.indexOf('start') >= 0);
    vis(C.stop, want.indexOf('stop') >= 0);
    vis(C.next, want.indexOf('next') >= 0);
    vis(C.estop, want.indexOf('estop') >= 0 && !!s.estop);
    vis(C.mA, want.indexOf('mA') >= 0 && !!s.analog && ask !== 'mA' && ask !== 'bar');
    if (anim && anim.el) anim.el.style.display = want.indexOf('run') >= 0 ? '' : 'none';
    var any = ['start', 'stop', 'next', 'estop'].some(function (k) { return want.indexOf(k) >= 0; });
    C.row.style.display = any ? '' : 'none';
    C.start.setLabel(B.start ? 'Release Start' : 'Press Start');
    C.stop.setLabel(B.stop ? 'Release Stop' : 'Press Stop');
    C.estop.setLabel(B.estop ? 'Reset E-stop' : 'Press E-stop');
    C.next.setLabel(ask === 'stage' ? 'Next stage' : 'Next stage: ' + ['solve', 'write', 'read'][B.stage]);
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    var mAr = lesson.mA || {};
    cfg = { preset: lesson.preset || 5, range: lesson.range || [0, 10], pace: lesson.pace || 0.4,
      mA: { min: mAr.min != null ? mAr.min : 4, max: mAr.max != null ? mAr.max : 20, step: mAr.step || 0.5, value: mAr.value != null ? mAr.value : 12 } };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A PLC scan and a ladder rung' });
    card.fig.appendChild(svg);
    C.row = K.el('div', { class: 'row lad-btns' });
    card.controls.appendChild(C.row);
    C.start = K.button({ label: 'Press Start', into: C.row, press: function () { if (!card.asking()) B.start = !B.start; } });
    C.stop = K.button({ label: 'Press Stop', into: C.row, press: function () { if (!card.asking()) B.stop = !B.stop; } });
    C.next = K.button({ label: 'Next stage', secondary: true, into: C.row, press: function () { if (!card.asking()) nextStage(0); } });
    C.estop = K.button({ label: 'Press E-stop', secondary: true, into: C.row, press: function () { if (!card.asking()) B.estop = !B.estop; } });
    C.mA = K.control({ id: 'mA', label: 'Transmitter current', min: cfg.mA.min, max: cfg.mA.max, step: cfg.mA.step, value: cfg.mA.value, unit: 'mA', into: card.controls });
    anim = K.anim({
      label: 'Run the scan', into: card.controls,
      step: function (dt) {
        if (!last) return false;
        if (card.asking()) return false;
        B.clock += dt;
        if (B.mem.Motor_Run) B.acc += dt;   // rung 2's timer counts in real time while its rung is true
        if (B.clock >= cfg.pace) { B.clock = 0; nextStage(0); }
        draw();
        return true;
      },
    });
    K.model(function (p) { return { bar: reading(+p.mA) }; });
    K.update(function (p) { last = { p: p }; arrange(); draw(); });

    // Known answers, worked by hand (Motor_Run = Stop AND (Start OR Motor_Run)).
    var sim = function (steps) {   // from rest, a list of [start, stop] held states, one whole scan each
      var keep = JSON.stringify(B), out = [];
      B.start = false; B.stop = false; B.estop = false; B.img = { Start: 0, Stop: 1 }; B.mem = { Motor_Run: 0, Done: 0, Motor_2: 0 }; B.out = { Motor: 0, Motor_2: 0 }; B.stage = 2; B.acc = 0;
      steps.forEach(function (st) { B.start = st[0]; B.stop = st[1]; B.estop = !!st[2]; doStage(0); doStage(1, st[3] || 0); doStage(2); out.push({ run: B.mem.Motor_Run, k: contactor(), done: B.mem.Done, acc: B.acc }); });
      B = JSON.parse(keep);
      return out;
    };
    K.check('At rest Motor_Run = 1 AND (0 OR 0) = 0; press Start: 1 AND (1 OR 0) = 1; release it: 1 AND (0 OR 1) = 1, the seal-in holds', function () {
      var r = sim([[false, false], [true, false], [false, false]]);
      return r[0].run === 0 && r[1].run === 1 && r[2].run === 1 && r[2].k === 1;
    });
    K.check('Press Stop: 0 AND (0 OR 1) = 0, the coil drops; release Stop: 1 AND (0 OR 0) = 0, no restart; Start held with Stop pressed: 0 AND (1 OR 1) = 0, Stop wins', function () {
      var r = sim([[true, false], [false, false], [false, true], [false, false], [true, false], [true, true]]);
      return r[2].run === 0 && r[3].run === 0 && r[4].run === 1 && r[5].run === 0;
    });
    K.check('A press reaches the table only at the read stage, and the contactor only at the write stage', function () {
      var keep = JSON.stringify(B), ok;
      B.start = true; B.stop = false; B.estop = false; B.img = { Start: 0, Stop: 1 }; B.mem = { Motor_Run: 0, Done: 0, Motor_2: 0 }; B.out = { Motor: 0, Motor_2: 0 }; B.stage = 2; B.acc = 0;
      var a = B.img.Start; doStage(0); var b = B.img.Start; doStage(1); var c1 = contactor(); doStage(2); var d = contactor();
      ok = a === 0 && b === 1 && B.mem.Motor_Run === 1 && c1 === 0 && d === 1;
      B = JSON.parse(keep);
      return ok;
    });
    K.check('The on-delay timer: its output turns on 5 s after its rung goes true; dropped at 3 s, it resets and keeps none of the time', function () {
      var on = [[true, false, false, 0]], k;
      for (k = 0; k < 60; k++) on.push([false, false, false, 0.1]);
      var r = sim(on), at = function (t) { return r[Math.round(t * 10)]; };
      var r2 = sim([[true, false, false, 0]].concat(Array.apply(null, Array(30)).map(function () { return [false, false, false, 0.1]; })).concat([[false, true, false, 0.1]]));
      return at(4.8).done === 0 && r[r.length - 1].done === 1 && r2[r2.length - 1].acc === 0 && r2[r2.length - 1].done === 0 && K.near(r2[r2.length - 2].acc, 3, 1e-9);
    });
    K.check('The E-stop drops the contactor at once, hard-wired, and once reset the motor stays off', function () {
      var keep = JSON.stringify(B), ok;
      B.start = false; B.stop = false; B.estop = false; B.img = { Start: 0, Stop: 1 }; B.mem = { Motor_Run: 1, Done: 0, Motor_2: 0 }; B.out = { Motor: 1, Motor_2: 0 }; B.stage = 2; B.acc = 0;
      B.estop = true; var a = contactor(); doStage(0); doStage(1); doStage(2); B.estop = false; doStage(0); doStage(1); doStage(2);
      ok = a === 0 && contactor() === 0 && B.mem.Motor_Run === 0;
      B = JSON.parse(keep);
      return ok;
    });
    K.check('On a 0 to 10 bar transmitter, 4 mA reads 0 bar, 12 mA reads (12 − 4) × 10 ÷ 16 = 5 bar, 16 mA reads 7.5 bar and 20 mA 10 bar', function () {
      return K.near(reading(4), 0, 1e-12) && K.near(reading(12), 5, 1e-12) && K.near(reading(16), 7.5, 1e-12) && K.near(reading(20), 10, 1e-12);
    });
  }

  function show(state) {
    state = state || {};
    if (!C.start) return;
    if (anim && anim.playing()) anim.pause();
    B.start = !!state.start; B.stop = !!state.stop; B.estop = !!state.estopped;
    var bits = state.bits || {};
    B.img = { Start: bits.Start != null ? +bits.Start : 0, Stop: bits.Stop != null ? +bits.Stop : (state.estopped ? 0 : 1) };
    B.acc = +state.timer || 0;
    var run = bits.Motor_Run != null ? +bits.Motor_Run : 0;
    B.mem = { Motor_Run: run, Done: bits.Done != null ? +bits.Done : (B.acc >= cfg.preset ? 1 : 0), Motor_2: bits.Motor_2 != null ? +bits.Motor_2 : 0 };
    if (bits.Motor_2 == null) B.mem.Motor_2 = B.mem.Done;
    B.out = { Motor: state.out != null ? +state.out : run, Motor_2: B.mem.Motor_2 };
    B.stage = Math.max(0, ST.indexOf(state.stage || 'write'));
    B.clock = 0;
    for (var k = 0; k < (+state.scans || 0); k++) { doStage(0); doStage(1); doStage(2); }
    if (state.mA != null) C.mA.set(state.mA, true);
    crop = null;
    if (state.run && !quiet()) Promise.resolve().then(function () { if (anim && !anim.playing() && !card.asking()) anim.play(); });
  }

  return { mount: mount, show: show };
})();
