/* ===== The clock face: Module 9's third canvas (Transformers and magnetism), lesson i6 =====
   Left, a three-phase transformer's windings: three limbs of a core, an HV winding above an LV winding on each,
   drawn joined in star or in delta as the code says (a star's ends meet at a star point; a delta's windings run end to
   end, each across two lines), HV terminals L1, L2, L3 along the top, LV terminals along the bottom and, for "n", the
   LV star point brought out. The vector group code sits above them (Yyn0, Dyn11, Yd11 ...).
   Right, a clock face. L1's HV voltage, measured to neutral, is the navy arrow fixed at 12 o'clock. L1's LV voltage,
   measured to neutral, is the teal arrow at the hour the code gives (each hour 30°, clockwise meaning behind); a shaded
   wedge marks the angle between them. Under the clock: the shift both ways ("11 × 30° = 330° behind", "the same as 30°
   ahead"). Rejoining the HV side between star and delta swings the LV arrow an hour (the arrows are otherwise frozen,
   and the LV arrow keeps its length: the picture shows the turn only).
   Pair mode: a second transformer T2 on the same LV busbar. The left side becomes a one-line diagram (HV supply,
   T1 and T2, the LV busbar) with, when their clock numbers differ, the circulating current round the two in red.
   The clock shows both LV arrows (T1 teal, T2 orange) and, in red, the gap joining their tips: the voltage that drives
   that current, worked under the clock as 2 × sin(half the angle) × the line-to-neutral voltage (119 V at 30°, 230 V at
   60°, for 230 V). Red is used only for that gap and the current it drives. In pair mode the HV arrow is drawn thin and
   grey, a reference only, a little longer than the LV arrows, so an LV arrow at 12 (T2 as Yy0) does not hide it, and
   that arrow's name sits lower down its shaft, clear of the HV name.
   The shift is a rule, clock number × 30°, not a triangle.

   LESSON (optional `const LESSON = {...}` in the lesson's card file):
     Vln    the LV line-to-neutral voltage for the gap, in V (default 230, an example)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     code       the transformer's vector group on entering the step: 'Yyn0' (default) | 'Yy0' | 'Dyn11' | 'Dyn1' | 'Dy11' |
                'Dy1' | 'Yd11' | 'Yd1' | 'Dd0'. Only D, Y and n are drawn. The 'hv' control rejoins the HV side from it.
     controls   what Dan may use: 'hv' (a choice: the HV side in Star, Delta across L1–L2, or Delta across L1–L3: from Yyn0
                that gives Yyn0, Dyn11 and Dyn1) and, with pair, 'code2' (T2's code: Yy0, Dyn11, Dyn1, Yd11).
                Defaults: ['hv'], or ['code2'] with pair. A control the open question asks about is hidden.
     winding    true: the clock also shows, as a dashed grey arrow, the voltage across leg 1's HV winding when the HV side
                is in delta, a line voltage, 30° round from L1-to-neutral, keyed under the clock ("HV winding: line
                L1–L2"). The LV arrow sits along it. With the shift readout off, the key sits a row below the LV
                terminals, clear of the "n" label.
     wedge      false: no shaded angle between the HV and LV arrows (default shown when they differ)
     shift      false: no shift readout under the clock (default shown)
     pair       true: the second transformer T2 joins the LV busbar (pair mode above)
     code2      with pair: T2's code on entering the step (default 'Yy0')
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                'hour' (the LV arrow, the wedge and the shift hide, and the hour in the code: "Dyn ?") |
                'code' (the code above the windings: "?") | 'shift' (the readout under the clock; its "?" box sits clear
                of the 6 on the dial) |
                'gap' (the gap's volts; in pair mode) | 'apart' (the angle between T1 and T2, and the gap's working)
*/
const CANVAS = (function () {
  var RAD = Math.PI / 180;
  var CX = 420, CY = 156, R = 108, LHV = 96, LLV = 74, LLV2 = 60;   // the clock: its centre, rim, and the two arrows' lengths

  var cfg, card, svg, cHv, cCode2, anim;
  var last = null, shown1 = null, shown2 = null;   // the LV arrows' drawn angles (degrees of lead), easing to their targets

  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }

  // ---- vector groups ----
  // A side: conn 'Y' or 'D'; a delta's way +1 puts leg k's winding across Lk–L(k+1), −1 across Lk–L(k−1).
  // HV winding voltage, as a lead on L1-to-neutral: star 0, delta +1 → +30°, −1 → −30°.
  // LV L1-to-neutral from its winding: star 0, delta +1 → −30°, −1 → +30°. Clock number = −lead ÷ 30, mod 12.
  function parse(code) {
    var m = /^([YD])(y|yn|d)(\d+)$/.exec(String(code || 'Yyn0'));
    if (!m) m = ['Yyn0', 'Y', 'yn', '0'];
    var hv = m[1], lv = m[2], n = +m[3], hw = 0, lw = 0;
    if (hv === 'D' && lv !== 'd') hw = n === 1 ? -1 : 1;
    else if (hv === 'Y' && lv === 'd') lw = n === 1 ? 1 : -1;
    else if (hv === 'D' && lv === 'd') { hw = 1; lw = 1; }
    return { hv: hv, hw: hw, lv: lv, lw: lw };
  }
  function lead(t) { return (t.hv === 'D' ? 30 * t.hw : 0) + (t.lv === 'd' ? -30 * t.lw : 0); }
  function clockOf(t) { return (((-lead(t) / 30) % 12) + 12) % 12; }
  function codeOf(t) { return t.hv + t.lv + clockOf(t); }
  function withHv(t, hv) {   // rejoin the HV side: 'Y' | 'D+' | 'D-'
    return { hv: hv === 'Y' ? 'Y' : 'D', hw: hv === 'D+' ? 1 : hv === 'D-' ? -1 : 0, lv: t.lv, lw: t.lw };
  }
  function hvKey(t) { return t.hv === 'Y' ? 'Y' : t.hw < 0 ? 'D-' : 'D+'; }

  // ---- the model ----
  function solve(p) { return solveWith(S().code, p); }
  function solveWith(code, p) {   // pure: the step's code, rejoined on its HV side by the 'hv' control
    var t1 = withHv(parse(code), p.hv), t2 = parse(p.code2);
    var l1 = lead(t1), l2 = lead(t2), apart = Math.abs(((l1 - l2) % 360 + 540) % 360 - 180);
    return { n1: clockOf(t1), lead1: l1, n2: clockOf(t2), lead2: l2, apart: apart, gap: 2 * cfg.Vln * Math.sin(apart / 2 * RAD), code1: codeOf(t1) };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {
    h = h || 32;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function head(g, x, y, ang, size, cls) {
    var c = Math.cos(ang), s = Math.sin(ang), L = size * 1.5, Wd = size * 0.85;
    add(g, 'path', { class: cls, d: 'M' + r1(x + L * 0.5 * c) + ' ' + r1(y + L * 0.5 * s) + 'L' + r1(x - L * 0.5 * c - Wd * s) + ' ' + r1(y - L * 0.5 * s + Wd * c) + 'L' + r1(x - L * 0.5 * c + Wd * s) + ' ' + r1(y - L * 0.5 * s - Wd * c) + 'Z' });
  }
  // A point on the clock: `ld` degrees of lead from 12 o'clock (anticlockwise), at radius r.
  function pt(ld, r) { var a = (-90 - ld) * RAD; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; }
  function arrow(g, ld, len, cls) {
    var tip = pt(ld, len), base = pt(ld, len - 13), a = (-90 - ld) * RAD;
    add(g, 'line', { class: cls, x1: CX, y1: CY, x2: r1(base[0]), y2: r1(base[1]) });
    head(g, tip[0] - 7 * Math.cos(a), tip[1] - 7 * Math.sin(a), a, 8, cls + 'h');
    return tip;
  }
  function indV(g, x, y, h) {   // an upright winding: four humps to the right
    var n = 4, s = h / n, d = 'M' + x + ' ' + r1(y - h / 2);
    for (var i = 0; i < n; i++) d += 'a' + r1(s / 2) + ' ' + r1(s / 2) + ' 0 0 1 0 ' + r1(s);
    add(g, 'path', { class: 'ind', d: d });
  }
  function node(g, x, y) { add(g, 'circle', { class: 'node', cx: r1(x), cy: r1(y), r: 3.4 }); }
  function hourName(n) { return n === 0 ? 12 : n; }

  // ---- the windings ----
  var LX = [64, 144, 224];
  function drawWindings(g, t, ask) {
    var wires = add(g, 'g', {}), parts = add(g, 'g', {}), labels = add(g, 'g', {});
    LX.forEach(function (x) { add(parts, 'rect', { class: 'limb', x: x - 6, y: 74, width: 12, height: 212 }); });
    // HV: terminals on top (y 62), windings 92..140.
    var hT = 66, h0 = 90, h1 = 142, hv = [], lvw = [];
    // LV: windings 218..270, terminals at the foot (y 302).
    var l0 = 218, l1 = 270, lB = 300;
    LX.forEach(function (x, k) {
      indV(parts, x, (h0 + h1) / 2, h1 - h0);
      indV(parts, x, (l0 + l1) / 2, l1 - l0);
      add(parts, 'circle', { class: 'term2', cx: x, cy: hT - 8, r: 4 });
      add(labels, 'text', { class: 't', x: x + 10, y: hT - 6 }, 'L' + (k + 1));
      add(parts, 'circle', { class: 'term2', cx: x, cy: lB + 8, r: 4 });
      add(labels, 'text', { class: 't', x: x + 10, y: lB + 14 }, 'L' + (k + 1));
    });
    add(labels, 'text', { class: 'ta', x: 4, y: hT - 6 }, 'HV');
    add(labels, 'text', { class: 'ta', x: 4, y: lB + 14 }, 'LV');
    var d = '';
    // HV side.
    LX.forEach(function (x) { d += 'M' + x + ' ' + (hT - 4) + 'V' + h0; });
    if (t.hv === 'Y') {
      LX.forEach(function (x) { d += 'M' + x + ' ' + h1 + 'V' + (h1 + 14); });
      d += 'M' + LX[0] + ' ' + (h1 + 14) + 'H' + LX[2];
      node(parts, LX[1], h1 + 14);
    } else {
      // Each winding's lower end runs to the next line's terminal lead: across to the right (way +1) or left (−1).
      var w = t.hw;
      LX.forEach(function (x, k) {
        var j = (k + w + 3) % 3, xj = LX[j], yUp = hT + 6;
        if ((w > 0 && k < 2) || (w < 0 && k > 0)) d += 'M' + x + ' ' + h1 + 'L' + xj + ' ' + yUp;
        else { var xo = w > 0 ? 24 : 264; d += 'M' + x + ' ' + h1 + 'V' + (h1 + 16) + 'H' + xo + 'V' + yUp + 'H' + xj; }
        node(parts, xj, yUp);
      });
    }
    // LV side (drawn upside down: its terminals at the foot).
    LX.forEach(function (x) { d += 'M' + x + ' ' + l1 + 'V' + (lB + 4); });
    if (t.lv !== 'd') {
      LX.forEach(function (x) { d += 'M' + x + ' ' + l0 + 'V' + (l0 - 14); });
      d += 'M' + LX[0] + ' ' + (l0 - 14) + 'H' + LX[2];
      node(parts, LX[1], l0 - 14);
      if (t.lv === 'yn') {
        d += 'M' + LX[2] + ' ' + (l0 - 14) + 'H' + 272 + 'V' + (lB + 4);
        add(parts, 'circle', { class: 'term2', cx: 272, cy: lB + 8, r: 4 });
        add(labels, 'text', { class: 'tb', x: 280, y: lB + 14 }, 'n');
      }
    } else {
      var v = t.lw;
      LX.forEach(function (x, k) {
        var j = (k + v + 3) % 3, xj = LX[j], yDn = lB - 6;
        if ((v > 0 && k < 2) || (v < 0 && k > 0)) d += 'M' + x + ' ' + l0 + 'L' + xj + ' ' + yDn;
        else { var xo = v > 0 ? 24 : 264; d += 'M' + x + ' ' + l0 + 'V' + (l0 - 16) + 'H' + xo + 'V' + yDn + 'H' + xj; }
        node(parts, xj, yDn);
      });
    }
    add(wires, 'path', { class: 'wire', d: d });
    // The code over it all.
    var code = codeOf(t);
    if (ask === 'code') askTag(labels, 144, 22, 80, '?');
    else if (ask === 'hour') add(labels, 'text', { class: 'code', x: 144, y: 32, 'text-anchor': 'middle' }, t.hv + t.lv + ' ?');
    else add(labels, 'text', { class: 'code', x: 144, y: 32, 'text-anchor': 'middle' }, code);
    return lB + 24;
  }

  // ---- the one-line diagram: two transformers on one LV busbar ----
  function drawPair(g, t1, t2, o, ask) {
    var parts = add(g, 'g', {}), labels = add(g, 'g', {});
    var yH = 70, yL = 236, xs = [92, 196];
    add(parts, 'line', { class: 'bus', x1: 30, y1: yH, x2: 262, y2: yH });
    add(parts, 'line', { class: 'bus', x1: 30, y1: yL, x2: 262, y2: yL });
    add(labels, 'text', { class: 't', x: 30, y: yH - 14 }, 'HV supply');
    add(labels, 'text', { class: 't', x: 30, y: yL + 28 }, 'LV busbar');
    xs.forEach(function (x) {
      add(parts, 'line', { class: 'wire', x1: x, y1: yH, x2: x, y2: 124 });
      add(parts, 'line', { class: 'wire', x1: x, y1: 182, x2: x, y2: yL });
      add(parts, 'circle', { class: 'txc', cx: x, cy: 141, r: 17, 'fill-opacity': 0.6 });
      add(parts, 'circle', { class: 'txc', cx: x, cy: 165, r: 17, 'fill-opacity': 0.6 });
      node(parts, x, yH); node(parts, x, yL);
    });
    add(labels, 'text', { class: 'tb', x: xs[0] - 26, y: 146, 'text-anchor': 'end' }, 'T1');
    if (ask === 'code') askTag(labels, xs[0] - 46, 172, 56, '?', 28);
    else add(labels, 'text', { class: 'tn', x: xs[0] - 26, y: 168, 'text-anchor': 'end' }, o.code1);
    add(labels, 'text', { class: 'tb', x: xs[1] + 26, y: 146 }, 'T2');
    add(labels, 'text', { class: 'tc2', x: xs[1] + 26, y: 168 }, codeOf(t2));
    // The circulating current: round the loop the two make, when their LV voltages differ.
    var hide = ask === 'gap' || ask === 'apart';
    if (o.apart > 0.5 && !hide) {
      var x0 = xs[0] + 28, x1 = xs[1] - 28, y0 = yH + 16, y1 = yL - 16, rr = 10;
      add(parts, 'path', { class: 'loop', d: 'M' + x0 + ' ' + (y0 + rr) + 'Q' + x0 + ' ' + y0 + ' ' + (x0 + rr) + ' ' + y0 + 'H' + (x1 - rr) + 'Q' + x1 + ' ' + y0 + ' ' + x1 + ' ' + (y0 + rr) + 'V' + (y1 - rr) + 'Q' + x1 + ' ' + y1 + ' ' + (x1 - rr) + ' ' + y1 + 'H' + (x0 + rr) + 'Q' + x0 + ' ' + y1 + ' ' + x0 + ' ' + (y1 - rr) + 'Z' });
      head(parts, (x0 + x1) / 2, y0, 0, 7, 'looph'); head(parts, (x0 + x1) / 2, y1, Math.PI, 7, 'looph');
      head(parts, x1, (y0 + y1) / 2, Math.PI / 2, 7, 'looph'); head(parts, x0, (y0 + y1) / 2, -Math.PI / 2, 7, 'looph');
      add(labels, 'text', { class: 'tw', x: 146, y: yL + 56, 'text-anchor': 'middle' }, 'circulating current');
    } else if (!hide) add(labels, 'text', { class: 'tm', x: 146, y: yL + 56, 'text-anchor': 'middle' }, 'no circulating current');
    return yL + 64;
  }

  // ---- the clock face ----
  function drawClock(g, s, o, ask, pair, t1) {
    var dial = add(g, 'g', {}), arrows = add(g, 'g', {}), labels = add(g, 'g', {});
    add(dial, 'circle', { class: 'dial', cx: CX, cy: CY, r: R });
    for (var h = 0; h < 12; h++) {
      var a = pt(-h * 30, R), b = pt(-h * 30, R - 9), q = pt(-h * 30, R + 17);
      add(dial, 'line', { class: 'tick', x1: r1(a[0]), y1: r1(a[1]), x2: r1(b[0]), y2: r1(b[1]) });
      add(labels, 'text', { class: 'hr', x: r1(q[0]), y: r1(q[1] + 6), 'text-anchor': 'middle' }, String(hourName(h)));
    }
    var hideLV = ask === 'hour', a1 = shown1 == null ? o.lead1 : shown1, a2 = shown2 == null ? o.lead2 : shown2;
    // The wedge between HV (at 12) and L1's LV arrow.
    if (!pair && s.wedge !== false && !hideLV && Math.abs(a1) > 1) {
      var rw = 40, p0 = pt(0, rw), p1 = pt(a1, rw);
      add(dial, 'path', { class: 'wedge', d: 'M' + CX + ' ' + CY + 'L' + r1(p0[0]) + ' ' + r1(p0[1]) + 'A' + rw + ' ' + rw + ' 0 0 ' + (a1 > 0 ? 0 : 1) + ' ' + r1(p1[0]) + ' ' + r1(p1[1]) + 'Z' });
    }
    // The HV winding's own voltage (a line voltage) when the HV side is in delta.
    if (s.winding && !pair && t1.hv === 'D') {
      var wl = t1.hw > 0 ? 30 : -30;
      arrow(arrows, wl, LHV + 4, 'wv');
      // With the shift readout on, the key sits under it; with it off, a row below the LV terminals and their "n".
      var kOn = s.shift !== false, kyy = CY + R + (kOn ? 92 : 66), kx = kOn ? CX - 120 : CX - 100;
      add(labels, 'line', { class: 'wv', x1: kx, y1: kyy - 5, x2: kx + 24, y2: kyy - 5 });
      add(labels, 'text', { class: 'tm', x: kx + 32, y: kyy }, 'HV winding: line L1–' + (t1.hw > 0 ? 'L2' : 'L3'));
    }
    // In pair mode the HV arrow is a thin grey reference, longer than the LV arrows, so T2 at 12 does not hide it.
    var th = arrow(arrows, 0, pair ? LHV + 8 : LHV, pair ? 'hvp' : 'hv');
    add(labels, 'text', { class: pair ? 'tm' : 'tn', x: r1(th[0] + 10), y: r1(th[1] + 18) }, 'HV');
    // An arrow's name, beside it near its tip, on the side away from 12 o'clock; an arrow at 12 has it on `side`
    // (HV's own name is on the right, at its tip, above).
    var name = function (a, len, cls, text, side) {
      var tip = pt(a, len), q;
      if (Math.abs(a) < 5) add(labels, 'text', { class: cls, x: r1(tip[0] + (side > 0 ? 10 : -10)), y: r1(tip[1] + (pair ? 34 : 16)), 'text-anchor': side > 0 ? 'start' : 'end' }, text);
      else if (a > 0) { q = text.length > 3 ? pt(a + 14, len - 18) : pt(a + 10, len - 2); add(labels, 'text', { class: cls, x: r1(q[0]), y: r1(q[1] + 5), 'text-anchor': 'end' }, text); }
      else { q = text.length > 3 ? pt(a - 14, len - 18) : pt(a - 10, len - 2); add(labels, 'text', { class: cls, x: r1(q[0]), y: r1(q[1] + 5), 'text-anchor': 'start' }, text); }
    };
    if (!hideLV) {
      var t1p = arrow(arrows, a1, LLV, 'lv');
      if (pair) {
        // T2 as long as T1 (the gap joins tips of equal voltages), shorter only when it lies on top of T1.
        var same = Math.abs(a1 - a2) < 1, t2p = arrow(arrows, a2, same ? LLV2 : LLV, 'lv2');
        name(a1, LLV, 'tlv', same ? 'T1, T2' : 'T1', -1);
        if (!same) name(a2, LLV, 'tc2', 'T2', 1);
        if (o.apart > 0.5) add(arrows, 'line', { class: 'gapl', x1: r1(t1p[0]), y1: r1(t1p[1]), x2: r1(t2p[0]), y2: r1(t2p[1]) });
      } else name(a1, LLV, 'tlv', 'LV', -1);
    }
    // The readout under the clock.
    var y = CY + R + 44;
    if (pair) {
      if (ask === 'apart') askTag(labels, CX, y - 6, 60, '?', 28);
      else add(labels, 'text', { class: 'tn', x: CX, y: y, 'text-anchor': 'middle' }, o.apart < 0.5 ? 'in step: 0° apart' : K.fmt(o.apart) + '° apart');
      var gtxt = o.apart < 0.5 ? 'gap = 0 V' : 'gap = 2 × sin ' + K.fmt(o.apart / 2) + '° × ' + K.fmt(cfg.Vln) + ' V = ' + K.fmt(o.gap, { decimals: 0 }) + ' V';
      if (ask === 'gap' || ask === 'apart') askTag(labels, CX, y + 20, 60, '?', 28);
      else add(labels, 'text', { class: o.apart < 0.5 ? 't' : 'tw', x: CX - 4, y: y + 26, 'text-anchor': 'middle' }, gtxt);
      return y + 34;
    }
    if (s.shift !== false) {
      if (ask === 'shift' || hideLV) askTag(labels, CX, y + 2, 60, '?', 28);   // clear of the 6 on the dial
      else {
        var n = o.n1;
        add(labels, 'text', { class: 'tn', x: CX, y: y, 'text-anchor': 'middle' }, n === 0 ? '0 × 30° = 0°: in step' : n + ' × 30° = ' + n * 30 + '° behind');
        if (n > 6) add(labels, 'text', { class: 't', x: CX, y: y + 24, 'text-anchor': 'middle' }, 'the same as ' + (12 - n) * 30 + '° ahead');
      }
      return y + (s.winding && t1.hv === 'D' ? 54 : 30);
    }
    return CY + R + (s.winding && t1.hv === 'D' ? 76 : 30);
  }

  // ---- the redraw ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), pair = !!s.pair;
    var t1 = withHv(parse(s.code), p.hv), t2 = parse(p.code2);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {});
    var left = pair ? drawPair(g, t1, t2, o, ask) : drawWindings(g, t1, ask);
    var right = drawClock(g, s, o, ask, pair, t1);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(Math.max(left, right) + 4));
    var words = pair ? 'Two transformers, ' + o.code1 + ' and ' + codeOf(t2) + ', on one LV busbar. On the clock their LV arrows sit ' + K.fmt(o.apart) + '° apart.'
      : 'The windings of a ' + (ask === 'code' ? 'transformer' : o.code1 + ' transformer') + '. On the clock face the HV arrow is at 12' + (ask === 'hour' ? '; where the LV arrow points is the question.' : ' and the LV arrow at ' + hourName(o.n1) + '.');
    svg.setAttribute('aria-label', words);
  }

  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), want = s.controls || (s.pair ? ['code2'] : ['hv']);
    vis(cHv, want.indexOf('hv') >= 0 && ask !== 'hour' && ask !== 'code' && ask !== 'shift');
    vis(cCode2, want.indexOf('code2') >= 0 && !!s.pair && ask !== 'gap' && ask !== 'apart');
    card.controls.style.display = [cHv, cCode2].some(function (c) { return c.el.style.display !== 'none'; }) ? '' : 'none';
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = { Vln: lesson.Vln || 230 };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 340', width: '100%', role: 'img', 'aria-label': 'A transformer\'s windings and its vector group clock face' });
    card.fig.appendChild(svg);
    cHv = K.choice({ id: 'hv', label: 'HV side joined in', options: [{ value: 'Y', label: 'Star' }, { value: 'D+', label: 'Delta, L1–L2' }, { value: 'D-', label: 'Delta, L1–L3' }], value: 'Y', into: card.controls });
    cCode2 = K.choice({ id: 'code2', label: 'T2\'s vector group', options: ['Yy0', 'Dyn11', 'Dyn1', 'Yd11'].map(function (v) { return { value: v, label: v }; }), value: 'Yy0', into: card.controls });
    K.model(solve);
    K.update(function (p, o) {
      last = { p: p, o: o };
      if (shown1 == null || card.asking()) { shown1 = o.lead1; shown2 = o.lead2; }
      arrange(); draw();
    });
    // The LV arrows swing to a new hour at an hour per half second.
    anim = K.anim({
      button: false, autoplay: true,
      step: function (dt) {
        if (!last) return;
        var moved = false;
        [['lead1', 1], ['lead2', 2]].forEach(function (k) {
          var cur = k[1] === 1 ? shown1 : shown2, tgt = last.o[k[0]];
          if (cur == null || Math.abs(cur - tgt) < 0.01) return;
          var nx = Math.abs(tgt - cur) <= 60 * dt ? tgt : cur + Math.sign(tgt - cur) * 60 * dt;
          if (k[1] === 1) shown1 = nx; else shown2 = nx;
          moved = true;
        });
        if (moved) draw();
      },
    });

    var at2 = function (hv, code2) { return solveWith('Yyn0', { hv: hv, code2: code2 || 'Yy0' }); };
    K.check('Each hour on the clock is 360° ÷ 12 = 30°', function () { return K.near(360 / 12, 30, 1e-12); });
    K.check('From Yyn0, rejoining the HV side in delta across L1–L2 gives Dyn11 (LV 30° ahead); across L1–L3 gives Dyn1 (30° behind)', function () {
      var y = at2('Y'), d1 = at2('D+'), d2 = at2('D-');
      return y.n1 === 0 && y.code1 === 'Yyn0' && d1.n1 === 11 && d1.code1 === 'Dyn11' && d1.lead1 === 30 && d2.n1 === 1 && d2.code1 === 'Dyn1' && d2.lead1 === -30;
    });
    K.check('Yd11 puts LV 30° ahead and Dd0 none: each code\'s drawing gives back its own clock number', function () {
      return ['Yyn0', 'Yy0', 'Dyn11', 'Dyn1', 'Dy11', 'Dy1', 'Yd11', 'Yd1', 'Dd0'].every(function (c) { return codeOf(parse(c)) === c; }) && lead(parse('Yd11')) === 30 && lead(parse('Dd0')) === 0;
    });
    K.check('Dyn11 beside Yy0: 30° apart, so 2 × sin 15° × 230 ≈ 119 V; beside Dyn1: 60° apart, 230 V; matched: 0 V', function () {
      return Math.abs(at2('D+', 'Yy0').gap - 119.06) < 0.01 && Math.abs(at2('D+', 'Dyn1').gap - 230) < 1e-9 && at2('D+', 'Dyn11').gap < 1e-9 && at2('D+', 'Dyn1').apart === 60;
    });
  }

  function show(state) {
    state = state || {};
    if (!cHv) return;
    cHv.set(hvKey(parse(state.code)), true);
    cCode2.set(state.code2 || 'Yy0', true);
    shown1 = null; shown2 = null;
  }

  return { mount: mount, show: show };
})();
