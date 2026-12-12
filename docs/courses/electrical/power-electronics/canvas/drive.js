/* ===== The drive and UPS explorer: Module 11's canvas for lesson i7 (Electronics and power electronics) =====
   Every variable-speed drive and online UPS as blocks in a row, left to right: the three-phase supply (400 V, 50 Hz),
   the rectifier (six diodes), the DC link (capacitors between a + rail and a − rail) and the inverter (six IGBTs), then
   the load (a motor for a drive, a rack of equipment for a UPS). The energy's path is lit: every lit wire, the battery's
   and the bypass's lines, the capacitor, the battery and every lit block get a wide pale band in --k-fill1 behind a
   heavier line (in the app --k-accent2 is the ink colour, so the band is what shows the path, in light and dark).
   Under each block: its value (400 V 50 Hz in; the DC link's 540 V, 1.35 × VL, or about 564 V at light load,
   1.41 × VL, for a drive; just "DC" for a UPS, whose DC link depends on the unit and its battery; the output's volts and
   hertz, 8 V for each hertz on a 400 V 50 Hz motor) and a small scope trace of what leaves it over 40 ms: three sines;
   DC in six bumps a cycle; a nearly flat DC link; the inverter's pulses with the motor's near-sine current over them.
   For a UPS a battery joins the DC link and a static bypass path runs round all the blocks. Cutting the mains (at
   16 ms on the traces) flattens the supply: a drive's DC link sags away within a short break and its output stops (the
   labels then read "stops", "sags away", "stops"); a
   UPS's rectifier shuts off, the battery holds the DC link and the output carries on with no dip. A fault can be put
   in one block (its usual failure named in red, and what it does downstream), the usual failures can be named on
   all three, and the supply current's gulps can be shown with the rectifier's harmonics named.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     fout    the output frequency slider in Hz {min, max, step, value} (default 5 to 50 in 5 steps, opening on 50)
     VL      the supply's line voltage (default 400); f its frequency (default 50)
     motor   the motor's rating {V, f} (default {V: 400, f: 50}: 8 V for each hertz)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     kind       'drive' (default) | 'ups' (sets the Show choice on entering)
     fout       set on entering the step (left out: kept as it was)
     mains      false: the mains is cut (at 16 ms on the traces; sets the Mains toggle on entering). Default true.
     bypass     UPS: true feeds the load through the static bypass, straight from the mains (lit), labelled; the
                inverter stands idle (its trace flat, labelled bypassed)
     link       the DC link's value: 'bare' (default: 540 V, the bare average 1.35 × VL) | 'light' (about 564 V,
                1.41 × VL, smoothed at light load)
     fault      'rectifier' (its diodes: no DC is made, so the DC link reads about 0 V and the output stops, the supply
                still there) | 'link' (its capacitors: the DC link shows the bare bumps) | 'inverter' (its IGBTs: no
                output). The block is outlined red with its failure named. While ask is 'fault', the rectifier and
                inverter are both drawn lit, so neither block's outline gives the answer away.
     failures   true: names the usual failure in each block, in red: diodes, capacitors, IGBTs
     harmonics  true: a trace of the supply current in gulps under the supply and the rectifier, the six-pulse
                harmonics named (5th, 7th, 11th, 13th …)
     rule       a rule line under the traces with this step's numbers put in (its result is on the canvas): 'link'
                (Vdc = 1.35 × line volts), 'peak' (DC ≈ 1.41 × line volts), 'vhz' (V per Hz = 400 ÷ 50), 'vout'
                (V = 8 × f)
     controls   what Dan may use: any of 'kind' (Drive / UPS), 'mains' (Mains on), 'fout' (Output frequency).
                Default ['fout'] for a drive, ['mains'] for a UPS. The first step must show at least one control.
     readouts   the card's readouts: 'vhz' (volts per hertz, 400 ÷ 50 = 8), 'h5' (the 5th harmonic, 5 × 50 = 250 Hz).
                Default none. (The volts at each block live on the canvas.)
     ask        what the open question asks, shown as "?" (readouts show "?" too): 'link' (the DC link's value) |
                'out' (the output's volts) | 'fout' (the output's hertz; its slider hides) | 'fault' (which block: the
                red marks hide, the traces stay) | 'after' (the traces after the mains cut hide) | 'harm' (the
                harmonics' names hide) | 'vhz' | 'h5'
   Fitting a laptop (about 650 px): the picture is about 560 × 290 for a drive, 324 for a UPS, 70 more with the
   harmonics trace; two controls and a row of readouts fit.
*/
const CANVAS = (function () {
  var TW = 40, DT = 0.05, TC = 16;   // the traces' window (ms), their sampling, and the moment the mains is cut
  var cfg, card, svg, art, last = null;
  var C = {}, RO = {};

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  // The traces are sampled far finer than they are drawn (800 samples across a box 60 to 300 units wide), so each
  // line keeps only the points it needs to stay within 0.15 units of every sample (Ramer-Douglas-Peucker): a flat
  // run keeps its ends, a jump keeps both sides. The picture looks the same and stays small (a dossier still of a
  // step stays well under the 250 KB document limit).
  function thin(pts, eps) {
    var n = pts.length;
    if (n < 3) return pts;
    var keep = new Array(n), stack = [[0, n - 1]];
    keep[0] = keep[n - 1] = true;
    while (stack.length) {
      var s = stack.pop(), i0 = s[0], i1 = s[1], a = pts[i0], b = pts[i1];
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-9, best = -1, at = -1;
      for (var i = i0 + 1; i < i1; i++) {
        var d = Math.abs(dy * (pts[i][0] - a[0]) - dx * (pts[i][1] - a[1])) / L;
        if (d > best) { best = d; at = i; }
      }
      if (best > eps) { keep[at] = true; stack.push([i0, at], [at, i1]); }
    }
    return pts.filter(function (q, i) { return keep[i]; });
  }
  function polyline(pts) { return thin(pts, 0.15).map(function (q, i) { return (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }).join(''); }
  function num(v) { return String(+(+v).toPrecision(3)).replace('-', '−'); }
  function askTag(g, x, y, w, text, h) {
    h = h || 30;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }

  // ================= the model =================
  function solve(p) {
    var vhz = cfg.motor.V / cfg.motor.f;
    return { vhz: vhz, h5: 5 * cfg.f, Vout: Math.min(vhz * +p.fout, cfg.motor.V), link: 1.35 * cfg.VL, peak: 1.41 * cfg.VL };
  }
  // The traces over TW ms, each a share of the line voltage's peak (√2 × VL): the three phases (line-to-neutral),
  // the rectifier's bare output, the DC link, the inverter's leg (pulses about the link's middle) and the motor
  // current (its own scale), and L1's supply current in gulps (its own scale).
  function traces(p, s) {
    var ups = p.kind === 'ups', cut = p.mains === false, fault = s.fault || '', w = 2 * Math.PI * cfg.f / 1000;
    var m = Math.min(1, solve(p).Vout / cfg.motor.V), wo = 2 * Math.PI * (+p.fout) / 1000, fc = 300, Tc = 1000 / fc;
    var link = null, i = 0, out = [], n = Math.round(TW / DT), warm = Math.round(60 / DT), tau = 15.9 * 50 / cfg.f;
    for (var k = -warm; k <= n; k++) {
      var t = k * DT, off = cut && t >= TC, ph = [0, 1, 2].map(function (j) { return off ? 0 : Math.sin(w * t - j * 2 * Math.PI / 3) / Math.sqrt(3); });
      var hi = 0, lo = 0; for (var j = 1; j < 3; j++) { if (ph[j] > ph[hi]) hi = j; if (ph[j] < ph[lo]) lo = j; }
      var bare = fault === 'rectifier' ? 0 : ph[hi] - ph[lo];
      if (link == null) link = bare;
      if (fault === 'link') link = bare;
      else if (off && ups) link = Math.max(link, 0.97);                        // the battery holds it
      else if (off || fault === 'rectifier') link = link * Math.exp(-DT / 6);   // the capacitors sag away
      else link = Math.max(bare, link - 0.0011 * DT);                        // a light load: a small sag between peaks
      var u = t / Tc - Math.round(t / Tc), tri = 4 * Math.abs(u) - 1, c = m * Math.sin(wo * t) > tri;
      var run = fault !== 'inverter' && !(ups && s.bypass) && link > 0.05;
      var v = run ? (c ? 0.5 : -0.5) * link : 0;
      i += (v - i) * DT / tau;
      var gulp = 0;
      if (!off && fault !== 'rectifier' && bare > link - 1e-9) gulp = (hi === 0 ? 1 : lo === 0 ? -1 : 0) * (bare - link + 0.004);
      if (k >= 0) out.push({ t: t, ph: ph, bare: bare, link: link, leg: run ? (c ? link : 0) : 0, run: run, i: i, gulp: gulp });
    }
    var mi = 0, mg = 0;
    out.forEach(function (q) { mi = Math.max(mi, Math.abs(q.i)); mg = Math.max(mg, Math.abs(q.gulp)); });
    out.forEach(function (q) { q.iN = mi > 1e-9 ? q.i / Math.max(mi, 0.05) : 0; q.gN = mg > 0 ? q.gulp / mg : 0; });
    return out;
  }

  // ================= drawing =================
  var COL = { sup: [8, 68], rect: [88, 178], link: [200, 300], inv: [322, 412], load: [440, 520] };
  function mid(c) { return (COL[c][0] + COL[c][1]) / 2; }
  // Lit parts carry a wide pale band in --k-fill1 drawn behind them (the halo group HG, the picture's first child), with
  // the heavier --k-accent2 line on top. In the app --k-accent2 is the ink colour, so the band is what shows the path.
  var HG = null;
  function band(d) { if (HG) add(HG, 'path', { class: 'lith', d: d }); }
  function bandBox(x, y, w, h, rx) { if (HG) add(HG, 'rect', { class: 'lithf', x: r1(x), y: r1(y), width: r1(w), height: r1(h), rx: rx == null ? 10 : rx }); }
  function bandRect(x, y, w, h, rx) { if (HG) add(HG, 'rect', { class: 'lith', x: r1(x), y: r1(y), width: r1(w), height: r1(h), rx: rx }); }
  function wire(g, d, lit) { if (lit) band(d); add(g, 'path', { class: 'wire' + (lit ? ' on' : ''), d: d }); }
  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, o = last.o, ups = p.kind === 'ups', cut = p.mains === false, fault = s.fault || '';
    var bypass = ups && !!s.bypass, tr = traces(p, s), end = tr[tr.length - 1];
    while (art.firstChild) art.removeChild(art.firstChild);
    var g = add(art, 'g', {});
    HG = add(g, 'g', {});
    var oy = ups ? 36 : 0, Y0 = 30 + oy, Y1 = Y0 + 80, YM = (Y0 + Y1) / 2, RP = Y0 + 18, RN = Y1 - 18;
    var showFault = fault && ask !== 'fault';
    // What is lit, at the end of the traces' window: the path the energy takes now.
    var supOn = !cut && !bypass && fault !== 'rectifier', linkOn = !bypass && end.link > 0.3, outOn = !bypass && end.run && end.link > 0.3;
    // Bypass lane (UPS): supply round all the blocks to the load, through a static switch.
    if (ups) {
      var lx0 = mid('sup') + 6, lx1 = mid('load'), ly = 30;
      wire(g, 'M' + lx0 + ' ' + (YM - 22) + 'V' + ly + 'H' + (mid('link') - 22) + 'M' + (mid('link') + 22) + ' ' + ly + 'H' + lx1 + 'V' + (YM - 32), bypass && !cut);
      add(g, 'circle', { class: 'node', cx: lx0, cy: YM - 22, r: 3.4 });
      add(g, 'circle', { class: 'term', cx: mid('link') - 18, cy: ly, r: 3.5 });
      add(g, 'circle', { class: 'term', cx: mid('link') + 18, cy: ly, r: 3.5 });
      if (bypass && !cut) band('M' + (mid('link') - 18) + ' ' + ly + 'H' + (mid('link') + 18));
      add(g, 'line', { class: 'wire' + (bypass && !cut ? ' on' : ''), x1: mid('link') - 18, y1: ly, x2: bypass ? mid('link') + 18 : mid('link') + 12, y2: bypass ? ly : ly + 14 });
      add(g, 'text', { class: 'ta', x: mid('link'), y: ly - 10, 'text-anchor': 'middle' }, bypass ? 'static bypass: on' : 'static bypass');
    }
    // The supply: three lines in.
    var sx = mid('sup');
    ['L1', 'L2', 'L3'].forEach(function (L, k) {
      var y = YM - 22 + 22 * k;
      wire(g, 'M' + (sx - 6) + ' ' + y + 'H' + COL.rect[0], supOn);
      add(g, 'circle', { class: 'term', cx: sx - 10, cy: y, r: 4 });
      add(g, 'text', { class: 'tb', x: sx - 18, y: y + 6, 'text-anchor': 'end' }, L);
    });
    // DC rails: rectifier to inverter, through the DC link.
    wire(g, 'M' + COL.rect[1] + ' ' + RP + 'H' + COL.inv[0], linkOn && !(cut && !ups));
    wire(g, 'M' + COL.rect[1] + ' ' + RN + 'H' + COL.inv[0], linkOn && !(cut && !ups));
    // Inverter to load: three lines.
    [-16, 0, 16].forEach(function (dy) { wire(g, 'M' + COL.inv[1] + ' ' + (YM + dy) + 'H' + (mid('load') - 30), outOn); });
    // The blocks.
    function block(c, name, inner, bad, lit) {
      if (lit && !bad) bandRect(COL[c][0], Y0, COL[c][1] - COL[c][0], Y1 - Y0, 8);
      add(g, 'rect', { class: 'block' + (bad ? ' bad' : lit ? ' on' : ''), x: COL[c][0], y: Y0, width: COL[c][1] - COL[c][0], height: Y1 - Y0, rx: 8 });
      add(g, 'text', { class: 'tb', x: mid(c), y: Y0 + 34, 'text-anchor': 'middle' }, name);
      add(g, 'text', { class: bad || fl ? 'tw' : 'tm', x: mid(c), y: Y0 + 56, 'text-anchor': 'middle' }, inner);
    }
    var fl = !!s.failures, asking = ask === 'fault';   // while he finds the fault, both blocks look alike
    block('rect', 'rectifier', showFault && fault === 'rectifier' || fl ? 'diodes' : '6 diodes', showFault && fault === 'rectifier', supOn || asking);
    block('inv', 'inverter', showFault && fault === 'inverter' || fl ? 'IGBTs' : '6 IGBTs', showFault && fault === 'inverter', outOn || asking);
    // The DC link: capacitors (and a battery for a UPS) between the rails, inside a dashed box.
    var lb = showFault && fault === 'link';
    add(g, 'rect', { class: 'linkbox' + (lb ? ' bad' : ''), x: COL.link[0], y: Y0, width: COL.link[1] - COL.link[0], height: Y1 - Y0, rx: 8 });
    var cx = ups ? mid('link') - 22 : mid('link');
    wire(g, 'M' + cx + ' ' + RP + 'V' + (YM - 5) + 'M' + cx + ' ' + (YM + 5) + 'V' + RN, linkOn);
    if (linkOn) bandBox(cx - 20, YM - 12, 40, 24, 8);
    add(g, 'line', { class: 'capp' + (linkOn ? ' on' : ''), x1: cx - 14, y1: YM - 5, x2: cx + 14, y2: YM - 5 });
    add(g, 'line', { class: 'capp' + (linkOn ? ' on' : ''), x1: cx - 14, y1: YM + 5, x2: cx + 14, y2: YM + 5 });
    add(g, 'circle', { class: 'node', cx: cx, cy: RP, r: 3.4 }); add(g, 'circle', { class: 'node', cx: cx, cy: RN, r: 3.4 });
    if (ups) {
      var bx = mid('link') + 24, bOn = cut && !bypass;
      wire(g, 'M' + bx + ' ' + RP + 'V' + (YM - 9) + 'M' + bx + ' ' + (YM + 9) + 'V' + RN, bOn);
      if (bOn) bandBox(bx - 18, YM - 16, 36, 32, 8);
      [[-9, 22, 2.4], [-3, 11, 5], [3, 22, 2.4], [9, 11, 5]].forEach(function (pl) { add(g, 'line', { class: 'plate' + (bOn ? ' on' : ''), x1: bx - pl[1] / 2, y1: YM + pl[0], x2: bx + pl[1] / 2, y2: YM + pl[0], 'stroke-width': pl[2] }); });
      add(g, 'circle', { class: 'node', cx: bx, cy: RP, r: 3.4 }); add(g, 'circle', { class: 'node', cx: bx, cy: RN, r: 3.4 });
    }
    add(g, 'text', { class: 'tb', x: mid('link'), y: Y0 - 6, 'text-anchor': 'middle' }, 'DC link');
    if (lb || fl) add(g, 'text', { class: 'tw', x: mid('link'), y: Y1 + 18, 'text-anchor': 'middle' }, 'capacitors');
    add(g, 'text', { class: 'tb', x: COL.link[0] - 6, y: RP - 4, 'text-anchor': 'end' }, '+');
    add(g, 'text', { class: 'tb', x: COL.link[0] - 6, y: RN + 14, 'text-anchor': 'end' }, '−');
    // The load.
    var lx = mid('load');
    if (ups) {
      var ldOn = outOn || (bypass && !cut);
      if (ldOn) bandRect(lx - 30, YM - 32, 60, 64, 4);
      add(g, 'rect', { class: 'block' + (ldOn ? ' on' : ''), x: lx - 30, y: YM - 32, width: 60, height: 64, rx: 4 });
      [-16, 0, 16].forEach(function (dy) { add(g, 'line', { class: 'sym', x1: lx - 18, y1: YM + dy, x2: lx + 18, y2: YM + dy }); });
      add(g, 'text', { class: 'tb', x: lx, y: Y1 + 18, 'text-anchor': 'middle' }, 'load');
    } else {
      if (outOn) add(HG, 'circle', { class: 'lith', cx: lx, cy: YM, r: 30 });
      add(g, 'circle', { class: 'motor' + (outOn ? ' on' : ''), cx: lx, cy: YM, r: 30 });
      add(g, 'text', { class: 'tb', x: lx, y: YM - 2, 'text-anchor': 'middle' }, 'M');
      add(g, 'text', { class: 'tm', x: lx, y: YM + 18, 'text-anchor': 'middle' }, '3~');
      add(g, 'text', { class: 'tb', x: lx, y: Y1 + 18, 'text-anchor': 'middle' }, 'motor');
    }
    add(g, 'text', { class: 'tb', x: sx, y: Y1 + 18, 'text-anchor': 'middle' }, 'supply');

    // The values under the blocks.
    var VY = Y1 + 40;
    add(g, 'text', { class: 't', x: sx, y: VY, 'text-anchor': 'middle' }, num(cfg.VL) + ' V');
    add(g, 'text', { class: 'tm', x: sx, y: VY + 20, 'text-anchor': 'middle' }, cut ? 'cut' : num(cfg.f) + ' Hz');
    if (!(ask === 'fault' && fault === 'rectifier')) add(g, 'text', { class: 'tm', x: mid('rect'), y: VY, 'text-anchor': 'middle' }, fault === 'rectifier' ? 'no DC' : cut ? (ups ? 'shuts off' : 'stops') : '6 bumps');
    // A UPS's DC link depends on the unit and its battery, so it carries no figure.
    var linkTxt = ups ? 'DC' : fault === 'rectifier' ? '≈ 0 V' : cut ? 'sags away' : s.link === 'light' ? '≈ ' + num(o.peak) + ' V' : num(o.link) + ' V';
    if (ask === 'link') askTag(g, mid('link'), VY - 6, 52, '?');
    else add(g, 'text', { class: 't', x: mid('link'), y: VY, 'text-anchor': 'middle' }, linkTxt);
    var linkSub = ups ? (cut && !bypass ? 'on battery' : '') : cut ? '' : s.link === 'light' && fault !== 'rectifier' ? 'light load' : 'DC';
    if (ask !== 'link' && linkSub) add(g, 'text', { class: 'tm', x: mid('link'), y: VY + 20, 'text-anchor': 'middle' }, linkSub);
    var dead = fault === 'rectifier' || fault === 'inverter' || (cut && !ups) || bypass;
    if (bypass) { add(g, 'text', { class: 't', x: mid('inv'), y: VY, 'text-anchor': 'middle' }, 'bypassed'); }
    else if (dead) { add(g, 'text', { class: 't', x: mid('inv'), y: VY, 'text-anchor': 'middle' }, cut && !fault ? 'stops' : 'no output'); }
    else {
      if (ask === 'out') askTag(g, mid('inv'), VY - 6, 52, '?'); else add(g, 'text', { class: 't', x: mid('inv'), y: VY, 'text-anchor': 'middle' }, num(o.Vout) + ' V');
      if (ask === 'fout') askTag(g, mid('inv'), VY + 26, 52, '?', 26); else add(g, 'text', { class: 'tm', x: mid('inv'), y: VY + 20, 'text-anchor': 'middle' }, num(p.fout) + ' Hz');
    }

    // The traces: what leaves each block.
    var TY0 = VY + 34, TH = 62, TY1 = TY0 + TH, hideAfter = ask === 'after';
    function box(c, fn, cls, lo, hi, every) {
      var x0 = COL[c][0], x1 = COL[c][1], sxx = function (t) { return x0 + 3 + t / TW * (x1 - x0 - 6); }, syy = function (v) { return TY1 - 4 - (v - lo) / (hi - lo) * (TH - 8); };
      add(g, 'rect', { class: 'gbox', x: x0, y: TY0, width: x1 - x0, height: TH });
      var pts = tr.filter(function (q, k) { return k % (every || 1) === 0 && !(hideAfter && cut && q.t > TC); });
      [].concat(fn).forEach(function (f, k) { add(g, 'path', { class: [].concat(cls)[k], d: polyline(pts.map(function (q) { return [sxx(q.t), syy(f(q))]; })) }); });
      if (cut) { var xc = r1(sxx(TC)); add(g, 'line', { class: 'cutl', x1: xc, y1: TY0, x2: xc, y2: TY1 }); }
      if (hideAfter && cut) askTag(g, (sxx(TC) + x1) / 2, (TY0 + TY1) / 2, 30, '?', 28);
    }
    var pk = 2 / Math.sqrt(3);
    box('sup', [0, 1, 2].map(function (j) { return function (q) { return q.ph[j]; }; }), ['curve', 'curve3', 'curve3'], -0.62, 0.62, 2);
    box('rect', function (q) { return q.bare; }, 'curve', 0, 1.05);
    box('link', function (q) { return q.link; }, 'curve', 0, 1.05);
    box('inv', [function (q) { return q.leg; }, function (q) { return 0.5 + 0.42 * q.iN; }], ['curve', 'curve2'], 0, 1.05);
    void pk;
    if (cut && !hideAfter) add(g, 'text', { class: 'tw halo', x: COL.sup[0], y: TY1 + 20 }, 'mains cut');
    var bottom = TY1 + (cut && !hideAfter ? 26 : 8);
    var keyY = TY1 + 20;
    add(g, 'line', { class: 'curve2', x1: COL.inv[0] - 60, y1: keyY - 5, x2: COL.inv[0] - 36, y2: keyY - 5 });
    add(g, 'text', { class: 'ts', x: COL.inv[0] - 30, y: keyY }, ups ? 'load current' : 'motor current');
    bottom = Math.max(bottom, keyY + 8);

    // The supply current in gulps, and the harmonics they carry.
    if (s.harmonics) {
      var HY0 = bottom + 14, HH = 56, HY1 = HY0 + HH, hx0 = COL.sup[0], hx1 = COL.rect[1];
      var hsx = function (t) { return hx0 + 3 + t / TW * (hx1 - hx0 - 6); }, hsy = function (v) { return (HY0 + HY1) / 2 - v * (HH / 2 - 5); };
      add(g, 'rect', { class: 'gbox', x: hx0, y: HY0, width: hx1 - hx0, height: HH });
      add(g, 'line', { class: 'axis', x1: hx0, y1: (HY0 + HY1) / 2, x2: hx1, y2: (HY0 + HY1) / 2 });
      add(g, 'path', { class: 'curve2', d: polyline(tr.filter(function (q) { return !(hideAfter && cut && q.t > TC); }).map(function (q) { return [hsx(q.t), hsy(q.gN)]; })) });
      add(g, 'text', { class: 'ta', x: hx1 + 14, y: HY0 + 16 }, 'L1 supply current: gulps');
      if (ask === 'harm') askTag(g, hx1 + 60, HY0 + 40, 52, '?', 28);
      else add(g, 'text', { class: 't', x: hx1 + 14, y: HY0 + 40 }, 'harmonics: 5th, 7th, 11th, 13th …');
      bottom = HY1 + 8;
    }
    if (s.rule && RULES[s.rule]) {
      var rl = RULES[s.rule](o, p);
      add(g, 'text', { class: 'trule', x: 280, y: bottom + 22, 'text-anchor': 'middle' }, rl[0] + (ask ? ' = ?' : rl[1]));
      bottom += 32;
    }
    svg.setAttribute('viewBox', '0 ' + (ups ? 2 : 10) + ' 560 ' + Math.ceil(bottom - (ups ? 2 : 10) + 4));
    var words = (ups ? 'An online UPS' : 'A variable-speed drive') + ' as blocks in a row: a ' + num(cfg.VL) + ' V ' + num(cfg.f) + ' Hz supply, a rectifier of six diodes, a DC link of capacitors' + (ups ? ' with a battery' : '') +
      ', an inverter of six IGBTs and ' + (ups ? 'a rack of equipment' : 'a motor') + (ups ? ', with a static bypass round them all' : '') + '. Under each, a trace of what leaves it' + (cut ? '; the mains is cut part-way along.' : '.') +
      (bypass ? ' The load is on the bypass, fed straight from the mains.' : '') + (showFault ? ' The ' + fault + ' has failed.' : '');
    svg.setAttribute('aria-label', words);
  }
  var RULES = {
    link: function (o) { return ['Vdc = 1.35 × line volts', ' = 1.35 × ' + num(cfg.VL)]; },
    peak: function (o) { return ['DC ≈ 1.41 × line volts', ' = 1.41 × ' + num(cfg.VL)]; },
    vhz: function (o) { return ['V per Hz = rated V ÷ rated Hz', ' = ' + num(cfg.motor.V) + ' ÷ ' + num(cfg.motor.f)]; },
    vout: function (o, p) { return ['V = ' + num(o.vhz) + ' × f', ' = ' + num(o.vhz) + ' × ' + num(p.fout)]; },
  };

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange(p) {
    var s = S(), ask = askOf(), want = s.controls || (p.kind === 'ups' ? ['mains'] : ['fout']);
    Object.keys(C).forEach(function (k) { vis(C[k], want.indexOf(k) >= 0 && k !== ask); });
    var rs = s.readouts || [], any = false;
    Object.keys(RO).forEach(function (k) { var on = rs.indexOf(k) >= 0; RO[k].el.style.display = on ? '' : 'none'; any = any || on; });
    card.readouts.style.display = any ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { fout: deep({ min: 5, max: 50, step: 5, value: 50 }, lesson.fout), VL: lesson.VL || 400, f: lesson.f || 50, motor: deep({ V: 400, f: 50 }, lesson.motor) };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 6 560 290', width: '100%', role: 'img', 'aria-label': 'A drive as blocks in a row' });
    art = add(svg, 'g', {});
    card.fig.appendChild(svg);
    C.fout = K.control({ id: 'fout', label: 'Output frequency', min: cfg.fout.min, max: cfg.fout.max, step: cfg.fout.step, value: cfg.fout.value, fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' Hz'; }, into: card.controls });
    C.kind = K.choice({ id: 'kind', label: 'Show', options: [{ value: 'drive', label: 'Drive' }, { value: 'ups', label: 'UPS' }], value: 'drive', into: card.controls });
    C.mains = K.toggle({ id: 'mains', label: 'Mains on', value: true, into: card.controls });
    RO.vhz = K.readout({ id: 'vhz', label: 'Volts per hertz', fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' V/Hz'; }, into: card.readouts });
    RO.h5 = K.readout({ id: 'h5', label: '5th harmonic', fmt: function (v) { return K.fmt(v, { decimals: 0 }) + ' Hz'; }, into: card.readouts });
    K.model(solve);
    K.update(function (p, o) {
      last = { p: p, o: o };   // the Show choice decides drive or UPS (a step's kind sets it on entering)
      arrange(p);
      draw();
    });

    // Known answers, worked by hand.
    var base = { fout: 50, kind: 'drive', mains: true };
    var at2 = function (x) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(x || {}).forEach(function (k) { q[k] = x[k]; }); return K.at(q); };
    var tr2 = function (p, s) { var q = {}; Object.keys(base).forEach(function (k) { q[k] = base[k]; }); Object.keys(p || {}).forEach(function (k) { q[k] = p[k]; }); return traces(q, s || {}); };
    K.check('A 400 V supply gives a bare DC link of 1.35 × 400 = 540 V (the drawn bumps really average that), and about 1.41 × 400 = 564 V smoothed at light load', function () {
      var t = tr2({}, {}), m = 0; t.forEach(function (q) { m += q.bare; }); m /= t.length;
      return K.near(at2().link, 540, 1e-9) && K.near(at2().peak, 564, 1e-9) && Math.abs(m * Math.SQRT2 * cfg.VL - 540.2) < 1;
    });
    K.check('A 400 V 50 Hz motor takes 400 ÷ 50 = 8 V for each hertz: 240 V at 30 Hz, 320 V at 40 Hz, 400 V at 50 Hz', function () {
      return K.near(at2().vhz, 8, 1e-12) && K.near(at2({ fout: 30 }).Vout, 240, 1e-9) && K.near(at2({ fout: 40 }).Vout, 320, 1e-9) && K.near(at2().Vout, 400, 1e-9);
    });
    K.check('A six-pulse rectifier makes the 5th, 7th, 11th and 13th harmonics; the 5th on 50 Hz is 250 Hz; its supply current comes in two gulps each half-cycle', function () {
      var t = tr2({}, {}), humps = 0;
      for (var k = 1; k < t.length; k++) if (t[k - 1].gulp === 0 && t[k].gulp !== 0) humps++;
      return K.near(at2().h5, 250, 1e-9) && humps === 8;
    });
    K.check('Mains cut: a UPS keeps its DC link up on the battery and its output runs on with no dip; a drive\'s DC link sags below a tenth within 25 ms and its output stops', function () {
      var u = tr2({ mains: false, kind: 'ups' }, {}), d = tr2({ mains: false, kind: 'drive' }, {});
      var uEnd = u[u.length - 1], dEnd = d[d.length - 1], uPulses = u.filter(function (q) { return q.t > 30 && q.leg > 0; }).length;
      return uEnd.link > 0.95 && uPulses > 20 && dEnd.link < 0.1 && !dEnd.run && d[Math.round(14 / DT)].link > 0.95;
    });
    K.check('A rectifier fault leaves the supply there but the DC link near 0 V and no output, so the fault sits between the input and the DC link', function () {
      var f = tr2({}, { fault: 'rectifier' }), e = f[f.length - 1];
      return Math.abs(f[Math.round(5 / DT)].ph[0]) > 0.4 && e.link < 0.05 && e.leg === 0;
    });
  }

  function show(state) {
    state = state || {};
    if (!C.fout) return;
    if (state.fout != null) C.fout.set(state.fout, true);
    C.kind.set(state.kind === 'ups' ? 'ups' : 'drive', true);
    C.mains.set(state.mains !== false, true);
  }

  return { mount: mount, show: show };
})();
