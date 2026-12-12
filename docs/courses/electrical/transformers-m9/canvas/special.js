/* ===== The special transformers bench: Module 9's fourth canvas (Transformers and magnetism), lesson i7 =====
   Three views.
     'auto': an autotransformer. One winding on an iron core (two lines beside it), fed 200 V across its whole length,
       a tap partway down (halfway, 100 V, by default) and a load between the tap and the bottom end. Teal arrows show
       the current in each part with its value: the supply's current in and out, the top part's (the supply current),
       the load's, and the shared part's, which is the difference (load current − supply current) and flows up towards
       the tap. Optionally a line of working: the VA each part handles, and an ordinary transformer's for comparison.
     'ct': a current transformer. The line, seen end-on (a dot), passes once through a ring-shaped core; a 1000-turn
       secondary is wound on the ring, its ends S1 and S2 to a shorting link and on to an ammeter. In the ring, the
       line's flux (navy) and the secondary's flux (teal) run opposite ways. A bar shows the flux left in the core and a
       trace under it the secondary voltage (a sketch, no scale). With the secondary closed, through the ammeter or the
       link, the two fluxes nearly cancel: little flux, a small voltage. With it open (link open and the ammeter off) on
       a live line, the teal flux is gone, the core saturates and the trace jumps to tall sharp peaks, in red with a red
       warning: the only red on this view. With no line current, opening it does nothing.
     'vt': a voltage transformer across two lines, L1 and L2, stepping the line voltage down to 115 V for a voltmeter,
       with a fuse in each secondary lead. A fault switch puts a short on the secondary: its fuse blows (red) and the
       voltmeter reads 0 V.
   Rules, not triangles: secondary current = line current × primary turns ÷ secondary turns; I = P ÷ V is the P = IV
   triangle (three single values), which the lesson's words may use.

   LESSON (optional `const LESSON = {...}` in the lesson's card file; a slider's range is fixed when it is made):
     V: the autotransformer's supply in V (default 200)
     tap: {min, max, step, value}   the tap slider, the output voltage in V (default 40 to 180 V in 10 V steps, opening
                                    on 100 V, halfway; it snaps to 100)
     S: {min, max, step, value}     the load slider in VA (default 0 to 3000 VA in 100 VA steps, opening on 2000)
     N2                             the CT's secondary turns, the line passing once (default 1000)
     rated                          the CT's ratio as written, [primary A, secondary A] (default [1000, 1]; [200, 5]
                                    with N2 = 40 for a 200/5 CT)
     I: {min, max, step, value}     the line current slider in A (default 0 to 1000 A in 50 A steps, opening on 1000)
     V2                             the VT's secondary voltage (default 115); V1: its line voltage label (default none:
                                    written "line voltage")

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'auto' (default) | 'ct' | 'vt'
     tap, S     'auto': the tap and the load on entering (left out: kept)
     va         'auto': true writes the working under it: "top part: 100 V × 10 A = 1,000 VA", "shared part: 100 V ×
                10 A = 1,000 VA" and "an ordinary transformer's 100 V winding carries 20 A" (the shared part carries
                less, so it can be thinner)
     I          'ct': the line current on entering (left out: kept)
     link       'ct': true closes the shorting link on entering (default false: open)
     meter      'ct': false takes the ammeter off on entering (default true: connected)
     trace      'ct': false hides the voltage trace and the flux bar (default shown)
     short      'vt': true puts the short on the secondary on entering (default false)
     controls   what Dan may use: 'tap', 'S' (auto); 'I', 'link', 'meter' (ct); 'short' (vt). Defaults: auto ['S'],
                ct ['I', 'link', 'meter'], vt ['short']. Two sliders at most.
     ask        what the open question asks; its place shows "?" and nothing that gives it away shows:
                auto: 'Isup' | 'Iload' | 'Itop' | 'Ishared' (that arrow's value) | 'VA' (the working). While 'Ishared'
                  is asked, the supply, top-part and load arrows show no values either, so he works both currents out
                ct: 'I2' (the ammeter's reading; the line current slider stays, a given) | 'Iline' (the line current: its
                  slider hides, the line shows "?") |
                  'open' (what opening does: the trace, the flux bar, the warning and the fluxes hide)
                vt: 'V2' (the voltmeter) | 'fuse' (whether the fuse blows: it and the voltmeter show "?")
*/
const CANVAS = (function () {
  var cfg, card, svg, cTap, cS, cI, cLink, cMeter, cShort;
  var last = null;

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function viewOf(s) { return s.view === 'ct' || s.view === 'vt' ? s.view : 'auto'; }

  var PRE = [[1e3, 'k'], [1, ''], [1e-3, 'm']];
  function si(v, unit) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 1e-9) return '0 ' + unit;
    var a = Math.abs(v), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0] * 0.9995) { k = PRE[i]; break; }
    return (v < 0 ? '−' : '') + String(+(a / k[0] * (1 + 1e-9)).toPrecision(3)) + ' ' + k[1] + unit;   // 10 A, 6.67 A, 1 A
  }
  function amps(v) { return Math.abs(v) < 1e-9 ? '0 A' : String(+(+v * (1 + 1e-9)).toPrecision(3)).replace('-', '−') + ' A'; }   // 0.6 A, 10 A, 6.67 A: always in amps

  // ---- the model ----
  function solve(p) {
    var Vs = cfg.V, Vo = +p.tap, Sva = +p.S;
    var Iload = Vo > 0 ? Sva / Vo : 0, Isup = Sva / Vs;
    var Il = +p.I, open = !p.link && !p.meter;
    return {
      Iload: Iload, Isup: Isup, Itop: Isup, Ishared: Iload - Isup, VApart: (Vs - Vo) * Isup,
      I2: Il / cfg.N2, Imeter: p.meter && !p.link ? Il / cfg.N2 : 0, open: open ? 1 : 0, danger: open && Il > 0 ? 1 : 0,
      coreFlux: Il <= 0 ? 0 : open ? 1 : 0.06, blown: p.short ? 1 : 0, V2: p.short ? 0 : cfg.V2,
    };
  }

  // ---- drawing helpers ----
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function askTag(g, x, y, w, text, h) {
    h = h || 30;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: r1(y - h / 2), width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: r1(x), y: r1(y + 8), 'text-anchor': 'middle' }, text);
  }
  function display(g, x, y, w, text, warn) {
    add(g, 'rect', { class: 'disp', x: r1(x - w / 2), y: r1(y - 17), width: w, height: 34, rx: 6 });
    add(g, 'text', { class: warn ? 'rdw' : 'rd', x: r1(x), y: r1(y + 6), 'text-anchor': 'middle' }, text);
  }
  function meter(g, x, y, letter) {
    add(g, 'circle', { class: 'meter', cx: x, cy: y, r: 16 });
    add(g, 'text', { class: 'let', x: x, y: y + 6.5, 'text-anchor': 'middle' }, letter);
  }
  function head(g, x, y, ang, size, cls) {
    var c = Math.cos(ang), s = Math.sin(ang), L = size * 1.5, Wd = size * 0.85;
    add(g, 'path', { class: cls, d: 'M' + r1(x + L * 0.5 * c) + ' ' + r1(y + L * 0.5 * s) + 'L' + r1(x - L * 0.5 * c - Wd * s) + ' ' + r1(y - L * 0.5 * s + Wd * c) + 'L' + r1(x - L * 0.5 * c + Wd * s) + ' ' + r1(y - L * 0.5 * s - Wd * c) + 'Z' });
  }
  function curArrow(g, x1, y1, x2, y2) {   // a teal current arrow, shaft and head
    var a = Math.atan2(y2 - y1, x2 - x1);
    add(g, 'line', { class: 'cura', x1: r1(x1), y1: r1(y1), x2: r1(x2 - 8 * Math.cos(a)), y2: r1(y2 - 8 * Math.sin(a)) });
    head(g, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), a, 6, 'curah');
  }
  function acSource(g, x, y) {
    add(g, 'circle', { class: 'src', cx: x, cy: y, r: 18 });
    add(g, 'path', { class: 'sine', d: 'M' + (x - 10) + ' ' + y + 'c3 -11 7 -11 10 0s7 11 10 0' });
  }
  function indV(g, x, y0, y1, n, side) {   // an upright winding from y0 to y1, n humps to the right (side 1) or left
    var s = (y1 - y0) / n, d = 'M' + x + ' ' + r1(y0);
    for (var i = 0; i < n; i++) d += 'a' + r1(s / 2) + ' ' + r1(s / 2) + ' 0 0 ' + (side > 0 ? 1 : 0) + ' 0 ' + r1(s);
    add(g, 'path', { class: 'ind', d: d });
  }
  function node(g, x, y) { add(g, 'circle', { class: 'node', cx: r1(x), cy: r1(y), r: 3.6 }); }
  function value(g, ask, id, x, y, v, anchor) {
    if (ask === id) askTag(g, x + (anchor === 'start' ? 26 : anchor === 'end' ? -26 : 0), y - 6, 52, '?', 26);
    else add(g, 'text', { class: 'ta', x: r1(x), y: r1(y), 'text-anchor': anchor || 'middle' }, amps(v));
  }

  // ================= the autotransformer =================
  // A part of the winding from ya down to yb: an arrow beside it (down for dir 1, up for −1) and its current. A short
  // part gets its value only, kept clear of the tap's lead.
  function partArrow(g, ask, id, ya, yb, dir, v, bare) {   // bare: the arrow without its value
    var x = 204, len = yb - ya, mid = (ya + yb) / 2;
    if (len >= 44) {
      var h = Math.min(40, len - 18);
      curArrow(g, x, r1(mid - dir * h / 2), x, r1(mid + dir * h / 2));
      if (!bare) value(g, ask, id, x + 12, r1(mid + 6), v, 'start');
    } else if (!bare) value(g, ask, id, x - 4, r1(dir > 0 ? yb - 10 : ya + 22), v, 'start');
  }
  function drawAuto(g, s, p, o, ask) {
    var wires = add(g, 'g', {}), parts = add(g, 'g', {}), labels = add(g, 'g', {});
    var xs = 44, xw = 170, yT = 56, yB = 286, xL = 380;
    var yTap = yB - (yB - yT) * (+p.tap / cfg.V), ym = (yT + yB) / 2;
    // The supply, the winding on its core, the tap and the load.
    acSource(parts, xs, ym);
    add(labels, 'text', { class: 'tb', x: xs, y: yT - 12, 'text-anchor': 'middle' }, si(cfg.V, 'V'));
    indV(parts, xw, yT, yB, 12, 1);
    add(parts, 'line', { class: 'corel', x1: xw - 26, y1: yT + 14, x2: xw - 26, y2: yB - 14 });
    add(parts, 'line', { class: 'corel', x1: xw - 18, y1: yT + 14, x2: xw - 18, y2: yB - 14 });
    add(wires, 'path', { class: 'wire', d: 'M' + xs + ' ' + (ym - 18) + 'V' + yT + 'H' + xw + 'M' + xs + ' ' + (ym + 18) + 'V' + yB + 'H' + xL + 'V' + (ym + 70 > yB - 10 ? yB - 10 : ym + 70) });
    var lt = Math.min(yTap + 22, yB - 52), lb = yB - 14;
    add(wires, 'path', { class: 'wire', d: 'M' + (xw + 6) + ' ' + r1(yTap) + 'H' + xL + 'V' + r1(lt) });
    add(wires, 'path', { class: 'wire', d: 'M' + xL + ' ' + r1(lt + 36) + 'V' + yB });
    add(parts, 'rect', { class: 'res', x: xL - 11, y: r1(lt), width: 22, height: 36 });
    node(parts, xw + 6, yTap); node(parts, xw, yB);
    add(labels, 'text', { class: 't', x: xL + 18, y: r1(lt + 24) }, 'load');
    add(labels, 'text', { class: 'tb', x: xL + 18, y: r1(lt + 46) }, si(+p.tap, 'V') + ' out');
    add(labels, 'text', { class: 'tm', x: xw - 34, y: r1(yTap + 6), 'text-anchor': 'end' }, 'tap');
    // Currents: in at the top, down the top part, out at the tap to the load, back along the bottom; the shared part
    // carries the difference, upwards. While the shared part's current is asked, the others show no values (bare):
    // reading them off would turn the sum into one subtraction.
    var bare = ask === 'Ishared';
    if (o.Isup > 0) {
      curArrow(labels, 78, yT, 118, yT); if (!bare) value(labels, ask, 'Isup', 98, yT - 12, o.Isup);
      partArrow(labels, ask, 'Itop', yT, yTap, 1, o.Itop, bare);
      curArrow(labels, 118, yB, 78, yB); add(labels, 'text', { class: 'ta', x: 98, y: yB + 24, 'text-anchor': 'middle' }, ask === 'Isup' || bare ? '' : amps(o.Isup));
    }
    if (o.Iload > 0) {
      curArrow(labels, 270, r1(yTap), 316, r1(yTap)); if (!bare) value(labels, ask, 'Iload', 293, r1(yTap) - 12, o.Iload);
      curArrow(labels, 330, yB, 284, yB); add(labels, 'text', { class: 'ta', x: 307, y: yB + 24, 'text-anchor': 'middle' }, ask === 'Iload' || bare ? '' : amps(o.Iload));
    }
    if (o.Ishared > 0) partArrow(labels, ask, 'Ishared', yTap, yB, -1, o.Ishared);
    var bottom = yB + 34;
    if (s.va) {
      var y = bottom + 14, Vo = +p.tap, top = cfg.V - Vo;
      if (ask === 'VA') { askTag(labels, 280, y - 6, 60, '?', 28); bottom = y + 16; }
      else {
        add(labels, 'text', { class: 'tn', x: 280, y: y, 'text-anchor': 'middle' }, 'top part: ' + K.fmt(top) + ' V × ' + amps(o.Itop) + ' = ' + K.fmt(Math.round(top * o.Itop)) + ' VA');
        add(labels, 'text', { class: 'tn', x: 280, y: y + 24, 'text-anchor': 'middle' }, 'shared part: ' + K.fmt(Vo) + ' V × ' + amps(o.Ishared) + ' = ' + K.fmt(Math.round(Vo * o.Ishared)) + ' VA');
        add(labels, 'text', { class: 'tm', x: 280, y: y + 48, 'text-anchor': 'middle' }, 'an ordinary transformer\'s ' + K.fmt(Vo) + ' V winding carries ' + amps(o.Iload));
        bottom = y + 56;
      }
    }
    return { bottom: bottom, words: 'An autotransformer: one winding fed ' + si(cfg.V, 'V') + ', a tap at ' + si(+p.tap, 'V') + ' feeding a load. The shared part of the winding carries only the difference between the load current and the supply current.' };
  }

  // ================= the current transformer =================
  function arcPath(cx, cy, r, a0, a1) {   // degrees, screen angles (0 right, 90 down)
    var p0 = [cx + r * Math.cos(a0 * Math.PI / 180), cy + r * Math.sin(a0 * Math.PI / 180)], p1 = [cx + r * Math.cos(a1 * Math.PI / 180), cy + r * Math.sin(a1 * Math.PI / 180)];
    return 'M' + r1(p0[0]) + ' ' + r1(p0[1]) + 'A' + r + ' ' + r + ' 0 ' + (Math.abs(a1 - a0) > 180 ? 1 : 0) + ' ' + (a1 > a0 ? 1 : 0) + ' ' + r1(p1[0]) + ' ' + r1(p1[1]);
  }
  function arcHead(g, cx, cy, r, a, dir, cls) {   // an arrowhead on a circle at angle a, pointing clockwise (dir 1) or not
    var t = a * Math.PI / 180, x = cx + r * Math.cos(t), y = cy + r * Math.sin(t);
    head(g, x, y, t + dir * Math.PI / 2, 6.5, cls);
  }
  function drawCT(g, s, p, o, ask) {
    var wires = add(g, 'g', {}), parts = add(g, 'g', {}), flux = add(g, 'g', {}), labels = add(g, 'g', {});
    var cx = 120, cy = 130, Ro = 78, Ri = 44, Il = +p.I, hideOpen = ask === 'open';
    add(parts, 'path', { class: 'ring', 'fill-rule': 'evenodd', d: 'M' + (cx + Ro) + ' ' + cy + 'A' + Ro + ' ' + Ro + ' 0 1 0 ' + (cx - Ro) + ' ' + cy + 'A' + Ro + ' ' + Ro + ' 0 1 0 ' + (cx + Ro) + ' ' + cy + 'Z' +
      'M' + (cx + Ri) + ' ' + cy + 'A' + Ri + ' ' + Ri + ' 0 1 1 ' + (cx - Ri) + ' ' + cy + 'A' + Ri + ' ' + Ri + ' 0 1 1 ' + (cx + Ri) + ' ' + cy + 'Z' });
    // The line through the ring, end-on: its current comes out of the page.
    add(parts, 'circle', { class: 'cond', cx: cx, cy: cy, r: 16 });
    add(parts, 'circle', { class: 'dotc', cx: cx, cy: cy, r: 5 });
    add(labels, 'text', { class: 't', x: cx, y: cy + Ro + 24, 'text-anchor': 'middle' }, 'the line, through once');
    if (ask === 'Iline') askTag(labels, cx, cy + Ro + 50, 60, '?', 28);
    // The secondary: strokes across the ring on its right, leads to S1 and S2.
    for (var k = 0; k < 11; k++) {
      var a = (-50 + k * 10) * Math.PI / 180;
      add(parts, 'line', { class: 'turn', x1: r1(cx + (Ri - 6) * Math.cos(a)), y1: r1(cy + (Ri - 6) * Math.sin(a)), x2: r1(cx + (Ro + 6) * Math.cos(a)), y2: r1(cy + (Ro + 6) * Math.sin(a)) });
    }
    add(labels, 'text', { class: 'tm', x: cx + 36, y: cy - Ro - 18 }, K.fmt(cfg.N2) + ' turns');
    var a0 = -50 * Math.PI / 180, a1 = 50 * Math.PI / 180, xS = 258, y1 = 70, y2 = 190;
    var e0 = [cx + (Ro + 6) * Math.cos(a0), cy + (Ro + 6) * Math.sin(a0)], e1 = [cx + (Ro + 6) * Math.cos(a1), cy + (Ro + 6) * Math.sin(a1)];
    var xM = 370, link = !!p.link, met = !!p.meter;
    add(wires, 'path', { class: 'wire', d: 'M' + r1(e0[0]) + ' ' + r1(e0[1]) + 'L' + r1(e0[0]) + ' ' + y1 + 'H' + (xS - 4) + 'M' + (xS + 4) + ' ' + y1 + 'H' + (met ? xM : 330) + (met ? 'V' + (130 - 16) : '') });
    add(wires, 'path', { class: 'wire', d: 'M' + r1(e1[0]) + ' ' + r1(e1[1]) + 'L' + r1(e1[0]) + ' ' + y2 + 'H' + (xS - 4) + 'M' + (xS + 4) + ' ' + y2 + 'H' + (met ? xM : 330) + (met ? 'V' + (130 + 16) : '') });
    add(parts, 'circle', { class: 'term2', cx: xS, cy: y1, r: 4 }); add(parts, 'circle', { class: 'term2', cx: xS, cy: y2, r: 4 });
    add(labels, 'text', { class: 'tb', x: xS - 8, y: y1 - 10, 'text-anchor': 'end' }, 'S1');
    add(labels, 'text', { class: 'tb', x: xS - 8, y: y2 + 24, 'text-anchor': 'end' }, 'S2');
    // The shorting link, just past the terminals: closed, a bar from S1's lead to S2's; open, swung aside.
    var xk = 304;
    node(parts, xk, y1); node(parts, xk, y2);
    add(parts, 'line', { class: 'link', x1: xk, y1: y2, x2: link ? xk : xk + 30, y2: link ? y1 + 4 : y2 - 56 });
    add(labels, 'text', { class: 't', x: xk + 4, y: y2 + 26, 'text-anchor': 'middle' }, link ? 'link closed' : 'link open');
    // The ammeter, or its empty terminals.
    if (met) {
      meter(parts, xM, 130, 'A');
      if (ask === 'I2') askTag(labels, xM + 78, 130, 90, '?');
      else display(labels, xM + 78, 130, 104, amps(o.Imeter));
    } else {
      add(parts, 'circle', { class: 'term2', cx: 334, cy: y1, r: 4 }); add(parts, 'circle', { class: 'term2', cx: 334, cy: y2, r: 4 });
      add(labels, 'text', { class: 'tm', x: 346, y: 136 }, 'ammeter off');
    }
    add(labels, 'text', { class: 'ta', x: 540, y: 26, 'text-anchor': 'end' }, 'CT ' + K.fmt(cfg.rated[0]) + '/' + K.fmt(cfg.rated[1]));
    // Fluxes in the ring: the line's (navy, anticlockwise on screen for current out of the page) and the secondary's
    // (teal, the other way) while its circuit is closed.
    var showFlux = !hideOpen && Il > 0;
    if (showFlux) {
      var rL = (Ri + Ro) / 2 - 8, rS = (Ri + Ro) / 2 + 8;
      add(flux, 'path', { class: o.open ? 'flw' : 'fl', d: arcPath(cx, cy, rL, 64, 296) });
      arcHead(flux, cx, cy, rL, 180, -1, o.open ? 'ahw' : 'ah');
      arcHead(flux, cx, cy, rL, 96, -1, o.open ? 'ahw' : 'ah');
      if (!o.open) {
        add(flux, 'path', { class: 'fl2', d: arcPath(cx, cy, rS, 110, 250) });
        arcHead(flux, cx, cy, rS, 180, 1, 'ah2');
      }
    }
    // The flux bar and the voltage trace.
    var bottom = cy + Ro + (ask === 'Iline' ? 70 : 36);
    if (s.trace !== false) {
      var bx = 30, bw = 220, by = bottom + 30;
      add(labels, 'text', { class: 'ta', x: bx, y: by - 10 }, 'flux left in the core');
      add(labels, 'rect', { class: 'hbox', x: bx, y: by, width: bw, height: 18, rx: 4 });
      if (hideOpen) askTag(labels, bx + bw / 2, by + 9, 52, '?', 26);
      else if (o.coreFlux > 0) add(labels, 'rect', { class: o.open ? 'hfillw' : 'hfill', x: bx + 1, y: by + 1, width: r1((bw - 2) * o.coreFlux), height: 16, rx: 3 });
      if (!hideOpen) add(labels, 'text', { class: o.open && o.coreFlux ? 'tw' : 'tm', x: bx, y: by + 40 }, o.coreFlux === 0 ? 'none: no line current' : o.open ? 'saturated' : 'small: the fluxes nearly cancel');
      // The trace.
      var X0 = 290, X1 = 540, ty = bottom + 6, TH = 104, mid = ty + 26 + TH / 2;
      add(labels, 'text', { class: 'ta', x: X0, y: ty + 14 }, 'secondary voltage');
      add(labels, 'line', { class: 'axis', x1: X0, y1: ty + 26, x2: X0, y2: ty + 26 + TH });
      add(labels, 'line', { class: 'axis', x1: X0, y1: mid, x2: X1, y2: mid });
      if (hideOpen) askTag(labels, (X0 + X1) / 2, mid - 24, 52, '?', 26);
      else {
        var pts = [], n = 200, cyc = 2;
        for (var i = 0; i <= n; i++) {
          var u = i / n, t = u * cyc, v = 0;
          if (o.danger) {   // a sharp peak each time the line current passes through zero, alternating
            for (var z = 0; z <= 2 * cyc; z++) { var dz = (t - z / 2) * 40; v += (z % 2 ? -1 : 1) * Math.exp(-dz * dz); }
            v *= TH / 2 - 4;
          } else if (Il > 0) v = 6 * Math.sin(2 * Math.PI * t + Math.PI / 2);
          pts.push(r1(X0 + u * (X1 - X0)) + ' ' + r1(mid - v));
        }
        add(labels, 'path', { class: o.danger ? 'tracew' : 'curve', d: 'M' + pts.join('L') });
        add(labels, 'text', { class: 'tm', x: X1, y: ty + TH + 48, 'text-anchor': 'end' }, 'a sketch, not to scale');
      }
      bottom = Math.max(by + 46, ty + TH + 54);
    }
    if (o.danger && !hideOpen) {
      add(labels, 'text', { class: 'tw', x: 280, y: bottom + 18, 'text-anchor': 'middle' }, 'Open secondary on a live line: dangerous voltage peaks');
      bottom += 26;
    }
    return { bottom: bottom, words: 'A current transformer: the line passes once through a ring core with a ' + K.fmt(cfg.N2) + '-turn secondary, a shorting link ' + (link ? 'closed' : 'open') + ' and the ammeter ' + (met ? 'connected' : 'off') + '. ' + (hideOpen ? '' : o.danger ? 'The secondary is open on a live line: the core saturates and the voltage jumps to sharp peaks.' : 'The core flux stays small.') };
  }

  // ================= the voltage transformer =================
  function drawVT(g, s, p, o, ask) {
    var wires = add(g, 'g', {}), parts = add(g, 'g', {}), labels = add(g, 'g', {});
    var yL1 = 40, yL2 = 76, xp = 180, xq = 230, y0 = 120, y1 = 210;
    add(parts, 'line', { class: 'bus', x1: 20, y1: yL1, x2: 540, y2: yL1 }); add(parts, 'line', { class: 'bus', x1: 20, y1: yL2, x2: 540, y2: yL2 });
    add(labels, 'text', { class: 'tb', x: 540, y: yL1 - 12, 'text-anchor': 'end' }, 'L1');
    add(labels, 'text', { class: 'tb', x: 540, y: yL2 + 26, 'text-anchor': 'end' }, 'L2');
    // Primary across the two lines.
    add(wires, 'path', { class: 'wire', d: 'M' + xp + ' ' + yL2 + 'V' + y0 + 'M' + xp + ' ' + y1 + 'V' + (y1 + 16) + 'H' + 120 + 'V' + yL1 });
    node(parts, xp, yL2); node(parts, 120, yL1);
    indV(parts, xp, y0, y1, 4, 1); indV(parts, xq, y0, y1, 4, -1);
    add(parts, 'line', { class: 'corel', x1: (xp + xq) / 2 - 4, y1: y0, x2: (xp + xq) / 2 - 4, y2: y1 });
    add(parts, 'line', { class: 'corel', x1: (xp + xq) / 2 + 4, y1: y0, x2: (xp + xq) / 2 + 4, y2: y1 });
    add(labels, 'text', { class: 't', x: 108, y: (y0 + y1) / 2 + 6, 'text-anchor': 'end' }, cfg.V1 ? si(cfg.V1, 'V') : 'line');
    add(labels, 'text', { class: 'tm', x: 108, y: (y0 + y1) / 2 + 26, 'text-anchor': 'end' }, cfg.V1 ? '' : 'voltage');
    add(labels, 'text', { class: 'ta', x: (xp + xq) / 2, y: y1 + 44, 'text-anchor': 'middle' }, 'VT');
    // Secondary: a fuse in each lead, then the voltmeter.
    var xf = 300, xv = 430, blown = !!o.blown && ask !== 'fuse';
    add(wires, 'path', { class: 'wire', d: 'M' + xq + ' ' + y0 + 'H' + (xf - 18) + (blown ? 'M' + (xf + 18) + ' ' + y0 : 'H' + (xf + 18)) + 'H' + xv + 'V' + ((y0 + y1) / 2 - 16) });
    add(wires, 'path', { class: 'wire', d: 'M' + xq + ' ' + y1 + 'H' + (xf - 18) + 'M' + (xf + 18) + ' ' + y1 + 'H' + xv + 'V' + ((y0 + y1) / 2 + 16) });
    [[y0, blown], [y1, false]].forEach(function (f) {
      add(parts, 'rect', { class: 'fuse' + (f[1] ? ' blown' : ''), x: xf - 18, y: f[0] - 8, width: 36, height: 16, rx: 1 });
      if (!f[1]) add(parts, 'line', { class: 'wire', x1: xf - 18, y1: f[0], x2: xf + 18, y2: f[0] });
      else { add(parts, 'line', { class: 'wire', x1: xf - 18, y1: f[0], x2: xf - 5, y2: f[0] }); add(parts, 'line', { class: 'wire', x1: xf + 5, y1: f[0], x2: xf + 18, y2: f[0] }); }
    });
    add(labels, 'text', { class: 'tm', x: xf, y: y1 + 30, 'text-anchor': 'middle' }, 'fuses');
    meter(parts, xv, (y0 + y1) / 2, 'V');
    if (ask === 'V2' || ask === 'fuse') askTag(labels, xv + 70, (y0 + y1) / 2, 90, '?');
    else display(labels, xv + 70, (y0 + y1) / 2, 92, si(o.V2, 'V'));
    // The fault: a short across the secondary, past the fuses.
    if (p.short) {
      var xsh = 370;
      add(parts, 'path', { class: 'short', d: 'M' + xsh + ' ' + y0 + 'l-8 18l16 12l-16 12l16 12l-16 12l16 12l-8 12V' + y1 });
      add(labels, 'text', { class: 'tw', x: xsh, y: y1 + 30, 'text-anchor': 'middle' }, 'short');
      if (blown) add(labels, 'text', { class: 'tw', x: xf, y: y0 - 18, 'text-anchor': 'middle' }, 'fuse blown');
    }
    return { bottom: y1 + 52, words: 'A voltage transformer across lines L1 and L2, its secondary through two fuses to a voltmeter' + (p.short ? ', with a short across its secondary' + (blown ? ' that has blown a fuse.' : '.') : '.') };
  }

  // ---- the redraw ----
  function draw() {
    if (!svg || !last) return;
    var p = last.p, o = last.o, s = S(), ask = askOf(), view = viewOf(s);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {});
    var r = view === 'auto' ? drawAuto(g, s, p, o, ask) : view === 'ct' ? drawCT(g, s, p, o, ask) : drawVT(g, s, p, o, ask);
    svg.setAttribute('viewBox', '0 0 560 ' + Math.ceil(r.bottom + 4));
    svg.setAttribute('aria-label', r.words);
  }

  var DEF = { auto: ['S'], ct: ['I', 'link', 'meter'], vt: ['short'] };
  function vis(c, on) { if (c && c.el) c.el.style.display = on ? '' : 'none'; }
  function arrange() {
    var s = S(), ask = askOf(), view = viewOf(s), want = s.controls || DEF[view];
    var on = function (id, v) { return want.indexOf(id) >= 0 && view === v; };
    vis(cTap, on('tap', 'auto') && ask !== 'VA'); vis(cS, on('S', 'auto'));
    vis(cI, on('I', 'ct') && ask !== 'Iline'); vis(cLink, on('link', 'ct') && ask !== 'open'); vis(cMeter, on('meter', 'ct') && ask !== 'open');
    vis(cShort, on('short', 'vt') && ask !== 'fuse');
    card.controls.style.display = [cTap, cS, cI, cLink, cMeter, cShort].some(function (c) { return c.el.style.display !== 'none'; }) ? '' : 'none';
    card.readouts.style.display = 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      V: lesson.V || 200,
      tap: deep({ min: 40, max: 180, step: 10, value: 100 }, lesson.tap),
      S: deep({ min: 0, max: 3000, step: 100, value: 2000 }, lesson.S),
      N2: lesson.N2 || 1000, rated: lesson.rated || [1000, 1],
      I: deep({ min: 0, max: 1000, step: 50, value: 1000 }, lesson.I),
      V2: lesson.V2 || 115, V1: lesson.V1 || 0,
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 400', width: '100%', role: 'img', 'aria-label': 'Special transformers' });
    card.fig.appendChild(svg);
    cS = K.control({ id: 'S', label: 'Load', min: cfg.S.min, max: cfg.S.max, step: cfg.S.step, value: cfg.S.value, unit: 'VA', into: card.controls });
    cTap = K.control({ id: 'tap', label: 'Tap: output voltage', min: cfg.tap.min, max: cfg.tap.max, step: cfg.tap.step, value: cfg.tap.value, unit: 'V', snap: [cfg.V / 2], into: card.controls });
    cI = K.control({ id: 'I', label: 'Line current', min: cfg.I.min, max: cfg.I.max, step: cfg.I.step, value: cfg.I.value, unit: 'A', into: card.controls });
    cLink = K.toggle({ id: 'link', label: 'Shorting link closed', value: false, into: card.controls });
    cMeter = K.toggle({ id: 'meter', label: 'Ammeter connected', value: true, into: card.controls });
    cShort = K.toggle({ id: 'short', label: 'Short on the secondary', value: false, into: card.controls });
    K.model(solve);
    K.update(function (p, o) { last = { p: p, o: o }; arrange(); draw(); });

    var base = { tap: 100, S: 2000, I: 1000, link: false, meter: true, short: false };
    var at2 = function (q) { var r = {}; Object.keys(base).forEach(function (k) { r[k] = base[k]; }); Object.keys(q || {}).forEach(function (k) { r[k] = q[k]; }); return K.at(r); };
    K.check('200 V to 100 V at 2,000 VA: the load takes 20 A, the supply gives 10 A, and the shared part carries 20 − 10 = 10 A', function () {
      var o = at2(); return K.near(o.Iload, 20, 1e-9) && K.near(o.Isup, 10, 1e-9) && K.near(o.Ishared, 10, 1e-9) && K.near(o.Itop, 10, 1e-9);
    });
    K.check('The closer the ratio to 1 : 1, the less the shared part carries: at 180 V out it carries 1.1 A, against 11.1 A for the load', function () {
      var o = at2({ tap: 180 }); return o.Ishared < at2().Ishared && K.near(o.Ishared, 2000 / 180 - 10, 1e-9);
    });
    // The meter reads the line current ÷ the secondary turns, the line passing once (a 1000-turn CT on 1,000 A gives 1 A;
    // a 200/5 CT, 40 turns, gives 5 A on 200 A), whatever N2 the lesson sets. The label is general for that reason.
    K.check('A CT reads the line current × 1 ÷ its secondary turns, so its rated line current gives its rated output; the shorting link takes it all, so the meter then reads 0', function () {
      return K.near(at2().Imeter, 1000 / cfg.N2, 1e-12) && at2({ link: true }).Imeter === 0 && K.near(at2({ I: 200 }).Imeter, 200 / cfg.N2, 1e-12) &&
        K.near(cfg.rated[0] / cfg.N2, cfg.rated[1], 1e-9);
    });
    K.check('Only an open secondary on a live line is dangerous: link open and ammeter off, with line current', function () {
      return at2({ meter: false }).danger === 1 && at2({ meter: false, link: true }).danger === 0 && at2({ meter: false, I: 0 }).danger === 0 && at2().danger === 0;
    });
    K.check('A short on the VT secondary blows its fuse and the voltmeter reads 0; otherwise it reads 115 V', function () {
      return at2().V2 === 115 && at2({ short: true }).V2 === 0 && at2({ short: true }).blown === 1;
    });
  }

  function show(state) {
    state = state || {};
    if (!cS) return;
    if (state.tap != null) cTap.set(state.tap, true);
    if (state.S != null) cS.set(state.S, true);
    if (state.I != null) cI.set(state.I, true);
    cLink.set(!!state.link, true);
    cMeter.set(state.meter !== false, true);
    cShort.set(!!state.short, true);
  }

  return { mount: mount, show: show };
})();
