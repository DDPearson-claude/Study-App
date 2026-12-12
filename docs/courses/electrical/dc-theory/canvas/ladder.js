/* ===== The prefix ladder: Module 1, lesson i3 (Units, prefixes and powers of ten) =====
   Eight rungs, giga at the top to pico at the bottom, each 1000 times the one below. A value sits on
   the rung it is written in and hops one rung at a time to the rung it is converted to: each hop is an
   arrow marked "÷ 1000" (up a rung, a bigger unit, a smaller number) or "× 1000" (down a rung), and the
   number is written again on every rung it lands on. Dan drags the value up or down the ladder, or uses
   the slider.

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     value      the quantity in its plain unit, e.g. 0.0025 for 2.5 mA (left out: kept as it was)
     unit       'A' (default) | 'V' | 'Ω' | 'S' | 'W' | 'F' | 'Hz'
     from       the prefix it is first written in, its starting rung: 'G' | 'M' | 'k' | '' (default: no prefix) |
                'm' | 'µ' (or 'u') | 'n' | 'p'
     to         the rung to write it in, a prefix as for from. It hops there one rung at a time as the step opens.
                Left out: the same as `from`, so Dan makes the hops himself.
     controls   what Dan may use: any of 'to' (the rung: a slider, or drag the value on the ladder), 'unit',
                'value' (default ['to'])
     trail      false: only the start and the value's place now show their numbers (default true: every rung
                it lands on keeps its number)
     readouts   ['sci']: the card shows the value in scientific notation (default none)
     ask        'n': while the question is open the hops show their arrows but no × 1000 or ÷ 1000, the numbers
                on the way are hidden, and the sliding value shows "?" with the rung's prefix and unit on every
                rung after its start (so it never passes the answer on the way); all come back on the answer
*/
const CANVAS = (function () {
  // The SI prefixes, each a power of ten: 10^9 down to 10^-12, three powers apart.
  var RUNGS = [
    { s: 'G', name: 'giga', e: 9 }, { s: 'M', name: 'mega', e: 6 }, { s: 'k', name: 'kilo', e: 3 }, { s: '', name: 'no prefix', e: 0 },
    { s: 'm', name: 'milli', e: -3 }, { s: 'µ', name: 'micro', e: -6 }, { s: 'n', name: 'nano', e: -9 }, { s: 'p', name: 'pico', e: -12 },
  ];
  var HOP = 0.8;                       // seconds a hop takes (drawing pace only)
  var Y0 = 60, DY = 47;                // the first rung's centre and the distance between rungs
  var card, svg, layer, hit, cTo, cVal, cUnit, anim, roSci, last = null;
  var pos = 3, fromIdx = 3;            // where the value is on the ladder now (in rungs, 0 = giga), and where it started
  var REDUCE = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  function idxOf(e) { return K.clamp(Math.round((9 - e) / 3), 0, 7); }
  function prefixIdx(s) { s = s == null ? '' : String(s); if (s === 'u' || s === 'μ') s = 'µ'; for (var i = 0; i < RUNGS.length; i++) if (RUNGS[i].s === s) return i; return 3; }
  function rowY(i) { return Y0 + DY * i; }

  // ---- numbers as written: the value's own significant figures, as a plain decimal ----
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function pow10(n) { return n === 0 ? '1' : '10' + String(n).split('').map(function (c) { return SUP[c]; }).join(''); }
  function sigOf(v) {
    var d = Math.abs(v).toPrecision(3).replace(/e.*$/, '').replace('.', '').replace(/^0+/, '').replace(/0+$/, '');
    return Math.max(1, d.length);
  }
  function group(int) { return int.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function sciText(v) {   // 4700 -> "4.7 × 10³"
    if (!v) return '0';
    var sig = sigOf(v), mag = Math.floor(Math.log10(Math.abs(+v.toPrecision(sig))));
    var m = +(v / Math.pow(10, mag)).toPrecision(sig);
    return (m < 0 ? '−' : '') + String(Math.abs(m)) + (mag ? ' × ' + pow10(mag) : '');
  }
  // The number on the rung with power e: value ÷ 10^e, e.g. 4700 on kilo -> "4.7".
  function written(value, e) {
    if (!value) return '0';
    var sig = sigOf(value), n = value / Math.pow(10, e), mag = Math.floor(Math.log10(Math.abs(+n.toPrecision(sig))));
    var dec = Math.max(0, sig - 1 - mag);
    var txt = Math.abs(n).toFixed(Math.min(dec, 20)), parts = txt.split('.');
    txt = group(parts[0]) + (parts[1] ? '.' + parts[1] : '');
    if (txt.length > 13) return sciText(n);   // too long to read on one line: powers of ten instead
    return (n < 0 ? '−' : '') + txt;
  }

  function S() { return card ? card.state() || {} : {}; }
  function quiet() { return REDUCE || document.documentElement.classList.contains('k-testing'); }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }

  function draw() {
    if (!svg || !last) return;
    var p = last.p, s = S(), asking = card.asking() && s.ask === 'n';
    var unit = String(p.unit), ti = idxOf(p.to);
    var here = pos === ti || pos === Math.round(pos) ? Math.round(pos) : ti > pos ? Math.floor(pos) : Math.ceil(pos);   // the rung it last landed on
    var dir = here >= fromIdx ? 1 : -1;
    while (layer.firstChild) layer.removeChild(layer.firstChild);
    add(layer, 'text', { class: 'ta', x: 32, y: 24 }, 'each rung is 1000 times the one below');
    add(layer, 'text', { class: 'ta', x: 362, y: 24 }, 'written as');
    add(layer, 'line', { class: 'rail', x1: 32, y1: 38, x2: 32, y2: 410 });
    add(layer, 'line', { class: 'rail', x1: 238, y1: 38, x2: 238, y2: 410 });
    // The rungs: prefix, name and power of ten.
    RUNGS.forEach(function (r, i) {
      var y = rowY(i);
      add(layer, 'rect', { class: 'rung' + (i === here ? ' on' : ''), x: 40, y: y - 18, width: 190, height: 36, rx: 6 });
      add(layer, 'text', { class: 'sym', x: 58, y: y + 7, 'text-anchor': 'middle' }, r.s || unit);
      add(layer, 'text', { class: 't', x: 80, y: y + 6 }, r.name);
      add(layer, 'text', { class: 'tm', x: 222, y: y + 6, 'text-anchor': 'end' }, pow10(r.e));
    });
    // The hops made so far, from the start to where the value is now.
    for (var i = fromIdx; i !== here; i += dir) {
      var ya = rowY(i), yb = rowY(i + dir), ym = (ya + yb) / 2;
      add(layer, 'path', { class: 'hop', d: 'M246 ' + (ya + dir * 6) + 'Q282 ' + (ya + dir * 6) + ' 282 ' + ym + 'Q282 ' + (yb - dir * 6) + ' 256 ' + (yb - dir * 6) });
      add(layer, 'path', { class: 'head', d: 'M247 ' + (yb - dir * 6) + 'L258 ' + (yb - dir * 6 - 6) + 'L258 ' + (yb - dir * 6 + 6) + 'Z' });
      if (!asking) add(layer, 'text', { class: 'ta', x: 290, y: r1(ym + 6) }, dir > 0 ? '× 1000' : '÷ 1000');
    }
    // The numbers: on the start rung, on each rung it landed on, and on the rung it is on now.
    var lo = Math.min(fromIdx, here), hi = Math.max(fromIdx, here);
    var f = pos - Math.floor(pos), a = Math.floor(pos), yNow = f ? K.lerp(rowY(a), rowY(a + 1), K.ease(f)) : rowY(pos);
    for (var k = lo; k <= hi; k++) {
      if (k === here || Math.abs(rowY(k) - yNow) < 34) continue;   // the sliding value covers it for now
      if (k !== fromIdx && (s.trail === false || asking)) continue;
      add(layer, 'text', { class: 'tm', x: 362, y: rowY(k) + 6 }, written(p.val, RUNGS[k].e) + ' ' + RUNGS[k].s + unit);
    }
    // The value now: a pill that slides from rung to rung.
    if (asking && here !== fromIdx) {
      add(layer, 'rect', { class: 'askbox', x: 350, y: r1(yNow - 18), width: 198, height: 36, rx: 8 });
      add(layer, 'text', { class: 'q', x: 380, y: r1(yNow + 8), 'text-anchor': 'middle' }, '?');
      add(layer, 'text', { class: 'val', x: 400, y: r1(yNow + 7) }, RUNGS[here].s + unit);
    } else {
      add(layer, 'rect', { class: 'pill', x: 350, y: r1(yNow - 18), width: 198, height: 36, rx: 8 });
      add(layer, 'text', { class: 'val', x: 362, y: r1(yNow + 7) }, written(p.val, RUNGS[here].e) + ' ' + RUNGS[here].s + unit);
    }
    var hops = Math.abs(ti - fromIdx), from = RUNGS[fromIdx], to = RUNGS[ti];
    svg.setAttribute('aria-label', 'A ladder of prefixes, giga at the top to pico at the bottom, each rung 1000 times the one below. ' +
      written(p.val, from.e) + ' ' + from.s + unit + ' starts on the ' + from.name + ' rung' +
      (hops ? ' and hops ' + (ti < fromIdx ? 'up ' : 'down ') + hops + ' rung' + (hops > 1 ? 's' : '') + ' to ' + to.name +
        (asking ? '; its number there is the question.' : ': ' + written(p.val, to.e) + ' ' + to.s + unit + '.') : '.'));
  }

  function arrange() {
    var s = S(), want = s.controls || ['to'];
    [[cTo, 'to'], [cUnit, 'unit'], [cVal, 'value']].forEach(function (x) { x[0].el.style.display = want.indexOf(x[1]) >= 0 ? '' : 'none'; });
    var on = (s.readouts || []).indexOf('sci') >= 0;
    roSci.el.style.display = on ? '' : 'none';
    card.readouts.style.display = on ? '' : 'none';
  }

  function mount(c) {
    card = c;
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'A ladder of prefixes' });
    card.fig.appendChild(svg);
    layer = add(svg, 'g', {});
    cTo = K.control({ id: 'to', label: 'Write it in', min: -12, max: 9, step: 3, value: 0, into: card.controls,
      fmt: function (v) { var r = RUNGS[idxOf(v)]; return r.name + (r.s ? ' (' + r.s + ')' : ''); } });
    cUnit = K.choice({ id: 'unit', label: 'Unit', options: ['A', 'V', 'Ω', 'S', 'W', 'F', 'Hz'], value: 'A', into: card.controls });
    cVal = K.control({ id: 'val', label: 'The value, in its plain unit', min: 1e-12, max: 1e12, log: true, value: 1, into: card.controls, fmt: sciText });
    roSci = K.readout({ id: 'sci', label: 'Scientific notation', into: card.readouts });
    // Drag the value up and down the ladder: the rung nearest the pointer.
    hit = add(svg, 'rect', { class: 'hit', x: 30, y: 36, width: 518, height: 376, fill: 'transparent' });
    K.drag(hit, { control: 'to', toValue: function (x, y) {
      var want = S().controls || ['to'];
      if (card.asking() || want.indexOf('to') < 0) return cTo.get();
      return RUNGS[K.clamp(Math.round((y - Y0) / DY), 0, 7)].e;
    } });
    K.model(function (p) { return { n: p.val / Math.pow(10, p.to), sci: sciText(p.val) + ' ' + p.unit }; });
    anim = K.anim({
      button: false,
      step: function (dt) {
        var ti = last ? idxOf(last.p.to) : pos;
        if (pos === ti) return false;
        var d = ti - pos, v = dt / HOP;
        pos = Math.abs(d) <= v ? ti : pos + (d > 0 ? v : -v);
        draw();
        return pos !== ti;
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      arrange();
      var ti = idxOf(p.to);
      if (quiet()) pos = ti;
      else if (pos !== ti) anim.play();
      draw();
    });

    // Known answers, worked by hand.
    K.check('Up one rung divides by 1000: 4700 Ω is 4.7 kΩ', function () { return K.near(K.at({ val: 4700, to: 3 }).n, 4.7, 1e-12) && written(4700, 3) === '4.7'; });
    K.check('Down two rungs multiplies by a million: 2.5 mA is 2500 µA', function () { return K.near(K.at({ val: 0.0025, to: -6 }).n, 2500, 1e-9) && written(0.0025, -6) === '2,500' && written(0.0025, -3) === '2.5'; });
    K.check('Every rung down multiplies the number by exactly 1000', function () {
      return [9, 6, 3, 0, -3, -6, -9].every(function (e) { return K.near(K.at({ val: 4.7, to: e - 3 }).n / K.at({ val: 4.7, to: e }).n, 1000, 1e-9); });
    });
    K.check('Scientific notation: 4700 is 4.7 × 10³ and 0.000047 is 4.7 × 10⁻⁵', function () { return sciText(4700) === '4.7 × 10³' && sciText(0.000047) === '4.7 × 10⁻⁵' && sciText(12) === '1.2 × 10¹'; });
    K.check('1 µF is a million picofarads, and 0.47 MHz is 470 kHz', function () { return written(1e-6, -12) === '1,000,000' && written(470000, 3) === '470' && written(470000, 6) === '0.47'; });
  }

  function show(state) {
    state = state || {};
    if (!cTo) return;
    if (state.value != null) cVal.set(state.value, true);
    cUnit.set(state.unit || 'A', true);
    fromIdx = prefixIdx(state.from);
    pos = fromIdx;
    cTo.set(state.to != null ? RUNGS[prefixIdx(state.to)].e : RUNGS[fromIdx].e, true);
  }

  return { mount: mount, show: show };
})();
