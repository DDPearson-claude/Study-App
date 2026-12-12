/* ===== Energy, the bill and efficiency: Module 1, lesson i6 =====
   Two views. The meter: a one-line drawing, supply → energy meter → load, with a clock. As the clock
   runs the meter's register counts the kilowatt-hours (E = P × t, kW × h), and the bill below
   multiplies them by a price per kWh (a practice price, named as one). The card's readout gives the
   same energy in joules (1 kWh = 3.6 MJ). The efficiency view: the power going in splits into useful
   power out and heat lost, drawn as bands as wide as the watts they carry (η = Pout ÷ Pin).

   LESSON (optional `const LESSON = {...}` in the lesson's card file), each {min, max, step, value}, fixed
   for the lesson because a kit slider's range is set when it is made:
     P       the load's power in W (default 0 to 3000 W in 50 W steps, opening on 2000 W)
     t       the time it runs in hours (default 0 to 24 h in 0.25 h steps, opening on 3 h; a kettle lesson
             might use 0 to 1 h in 0.05 h steps)
     price   the price per kWh in pence (default 10p to 60p in 1p steps, opening on 25p: a practice price)
     eta     the motor's efficiency in % (default 50 to 100 in steps of 1, opening on 85)

   STEP STATE KEYS (each step's `state`; a key left out takes its default):
     view       'meter' (default) | 'efficiency'
     load       'heater' (default: all its power is heat, which is what it is for: η = 100%) | 'motor'
     name       the load's name on the canvas, e.g. 'kettle', 'immersion heater', 'pump motor'
                (default 'heater' or 'motor')
     P, t, price, eta   set on entering the step (left out: kept as they were)
     controls   what Dan may use: any of 'P', 't', 'price', 'eta', 'load' (default ['P', 't']).
                eta shows with a motor only, and is hidden while a question asks for the efficiency.
     bill       true: the bill under the meter: kWh × price per kWh = the cost (meter view)
     run        false: show the meter's final reading at once (default: on entering the step the clock runs from
                0 to t and the register counts up; the "Run the clock" button runs it again)
     readouts   ['J']: the card shows the register's energy in joules, counting with it (default none)
     ask        what the open question asks: 'E' (the kWh on the register) | 'J' (the joules) | 'cost' (the bill) |
                'eta' (the efficiency) | 'Pout' (the useful power out) | 'loss' (the heat lost). Its place shows "?"
                until the answer.
                Asked 'E' with the time under an hour, the clock shows minutes only (turning them into hours is
                part of the question; hide the time slider too). Asked 'eta', the line 'Pout ÷ Pin = …' waits.
   The meter view's figure is cropped to what it draws: 560 × 184 for the strip alone, 560 × 324 with the bill.
*/
const CANVAS = (function () {
  var MJ_PER_KWH = 3.6;   // 1 kWh = 1000 W × 3600 s = 3,600,000 J
  var RUN = 3.5;          // seconds a run of the clock takes, whatever the hours (drawing pace only)
  var cfg, card, svg, cP, cT, cPrice, cEta, cLoad, anim, roJ, last = null;
  var shown = 0, armed = false;   // the hours the clock and register show now; a run in progress
  var REDUCE = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  function deep(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] != null) o[k] = b[k]; }); return o; }
  function S() { return card ? card.state() || {} : {}; }
  function askOf() { return card && card.asking() ? String(S().ask || '') : ''; }
  function quiet() { return REDUCE || document.documentElement.classList.contains('k-testing'); }
  function add(parent, tag, attrs, text) { var n = K.svg(tag, attrs); if (text != null) n.textContent = text; parent.appendChild(n); return n; }
  function r1(v) { return Math.round(v * 10) / 10; }

  // ---- numbers as the canvas writes them ----
  function watts(v) { return v >= 1000 ? K.fmt(v / 1000, { decimals: 2 }) + ' kW' : K.fmt(v, { decimals: 0 }) + ' W'; }
  function W(v) { return K.fmt(v, { decimals: 0 }) + ' W'; }
  function kwh(v) { return K.fmt(v, { decimals: 2 }) + ' kWh'; }
  function hours(v) { return K.fmt(v, { decimals: 2 }) + ' h' + (v > 0 && v < 1 ? ', ' + K.fmt(v * 60, { decimals: 0 }) + ' min' : ''); }
  function pounds(v) { return '£' + K.fmt(v, { decimals: 2 }); }
  var PRE = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, '']];
  function joules(v) {   // 10,800,000 J -> "10.8 MJ"
    if (Math.abs(v) < 1e-9) return '0 J';
    var a = +Math.abs(v).toPrecision(3), k = PRE[PRE.length - 1];
    for (var i = 0; i < PRE.length; i++) if (a >= PRE[i][0]) { k = PRE[i]; break; }
    return (a / k[0]).toPrecision(3) + ' ' + k[1] + 'J';
  }

  // ---- the model: E = Pt, cost = E × price, η = Pout ÷ Pin ----
  function model(p) {
    var E = p.P / 1000 * p.t, eta = p.load === 'motor' ? +p.eta : 100;
    return { E: E, J: E * MJ_PER_KWH * 1e6, cost: E * p.price / 100, eta: eta, Pout: p.P * eta / 100, loss: p.P * (100 - eta) / 100 };
  }

  function askTag(g, x, y, w, text, h) {
    h = h || 36;
    add(g, 'rect', { class: 'askbox', x: r1(x - w / 2), y: y - h / 2, width: w, height: h, rx: 8 });
    add(g, 'text', { class: 'q', x: x, y: y + 8, 'text-anchor': 'middle' }, text);
  }
  function loadSymbol(g, s, p, x, y, big) {
    if (p.load === 'motor') {   // IEC 60617: a motor is a circle with M
      add(g, 'circle', { class: 'res', cx: x, cy: y, r: big ? 40 : 26 });
      add(g, 'text', { class: 'let', x: x, y: y + 8, 'text-anchor': 'middle' }, 'M');
    } else {                    // a heating element: a resistor, the IEC rectangle, warm with its power
      var w = big ? 110 : 88, h = big ? 44 : 28, a = K.clamp(p.P / cfg.P.max, 0, 1);
      if (a > 0.002) add(g, 'rect', { class: 'glow', x: x - w / 2 - 8, y: y - h / 2 - 8, width: w + 16, height: h + 16, rx: 10, 'fill-opacity': Math.round((0.25 + 0.75 * a) * 100) / 100 });
      add(g, 'rect', { class: 'res', x: x - w / 2, y: y - h / 2, width: w, height: h });
      if (a > 0.002) add(g, 'rect', { class: 'warm', x: x - w / 2 + 1.5, y: y - h / 2 + 1.5, width: w - 3, height: h - 3, 'fill-opacity': Math.round(a * 100) / 100 });
    }
  }
  function nameOf(s, p) { return s.name || (p.load === 'motor' ? 'motor' : 'heater'); }

  // ---- the meter view ----
  function drawMeter(g, s, p, o, ask) {
    var E = p.P / 1000 * shown;   // what the register shows at the clock's time now
    // Asked for the kWh with the time under an hour, the clock shows minutes only: turning them into hours is
    // part of the question.
    var minsOnly = ask === 'E' && shown > 0 && shown < 1;
    roJ.set(E * MJ_PER_KWH * 1e6);   // the card's joules follow the register as it counts
    // Supply, meter, load and clock on one line.
    add(g, 'path', { class: 'wire', d: 'M70 110H110M310 110H' + (p.load === 'motor' ? 374 : 356) });
    add(g, 'circle', { class: 'res', cx: 50, cy: 110, r: 20 });
    add(g, 'text', { class: 'let', x: 50, y: 118, 'text-anchor': 'middle' }, '~');
    add(g, 'text', { class: 't', x: 50, y: 152, 'text-anchor': 'middle' }, 'supply');
    add(g, 'rect', { class: 'box', x: 110, y: 50, width: 200, height: 120, rx: 10 });
    add(g, 'text', { class: 'ta', x: 124, y: 74 }, 'energy meter');
    add(g, 'rect', { class: 'win', x: 124, y: 84, width: 172, height: 48, rx: 6 });
    if (ask === 'E') askTag(g, 210, 108, 60, '?');
    else add(g, 'text', { class: 'reg', x: 210, y: 118, 'text-anchor': 'middle' }, kwh(E));
    add(g, 'text', { class: 'ta', x: 210, y: 156, 'text-anchor': 'middle' }, '1 kWh = 3.6 MJ');
    if (ask === 'J') askTag(g, 210, 194, 92, '? MJ');
    loadSymbol(g, s, p, 400, 110, false);
    add(g, 'text', { class: 't', x: 400, y: 152, 'text-anchor': 'middle' }, nameOf(s, p));
    add(g, 'text', { class: 'tb', x: 400, y: 174, 'text-anchor': 'middle' }, watts(p.P));
    // The clock: one hand, a turn every 12 hours.
    add(g, 'circle', { class: 'face', cx: 506, cy: 110, r: 32 });
    for (var k = 0; k < 12; k++) {
      var a = k * Math.PI / 6;
      add(g, 'line', { class: 'tick', x1: r1(506 + 26 * Math.sin(a)), y1: r1(110 - 26 * Math.cos(a)), x2: r1(506 + 30 * Math.sin(a)), y2: r1(110 - 30 * Math.cos(a)) });
    }
    var th = (shown % 12) / 12 * 2 * Math.PI;
    add(g, 'line', { class: 'hand', x1: 506, y1: 110, x2: r1(506 + 22 * Math.sin(th)), y2: r1(110 - 22 * Math.cos(th)) });
    add(g, 'circle', { class: 'solid', cx: 506, cy: 110, r: 3.5 });
    add(g, 'text', { class: 'tb', x: 506, y: 166, 'text-anchor': 'middle' }, minsOnly ? K.fmt(shown * 60, { decimals: 0 }) + ' min' : K.fmt(shown, { decimals: 2 }) + ' h');
    if (!minsOnly && shown > 0 && shown < 1) add(g, 'text', { class: 'tm', x: 506, y: 188, 'text-anchor': 'middle' }, K.fmt(shown * 60, { decimals: 0 }) + ' min');
    // The bill.
    if (s.bill) {
      add(g, 'rect', { class: 'paper', x: 110, y: 216, width: 340, height: 134, rx: 6 });
      add(g, 'text', { class: 'ta', x: 126, y: 242 }, 'the bill');
      add(g, 'text', { class: 't', x: 126, y: 272 }, (ask === 'E' ? '?' : kwh(E)) + ' × ' + K.fmt(p.price, { decimals: 0 }) + 'p per kWh');
      add(g, 'text', { class: 'tm', x: 126, y: 294 }, K.fmt(p.price, { decimals: 0 }) + 'p is a practice price');
      if (ask === 'E' || ask === 'cost') { add(g, 'text', { class: 'total', x: 126, y: 334 }, '='); askTag(g, 186, 325, 60, '?'); }
      else add(g, 'text', { class: 'total', x: 126, y: 334 }, '= ' + pounds(E * p.price / 100));
    }
    return 'A one-line drawing: the supply feeds a ' + nameOf(s, p) + ' of ' + watts(p.P) + ' through an energy meter. The clock shows ' + (minsOnly ? K.fmt(shown * 60, { decimals: 0 }) + ' min' : hours(shown)) +
      (ask === 'E' ? '; the register\'s reading is the question.' : '; the register reads ' + kwh(E) + '.') +
      (s.bill ? ' The bill multiplies the kilowatt-hours by ' + K.fmt(p.price, { decimals: 0 }) + 'p per kWh, a practice price' + (ask === 'E' || ask === 'cost' ? '; its total is the question.' : ': ' + pounds(E * p.price / 100) + '.') : '');
  }

  // ---- the efficiency view: bands as wide as the watts they carry ----
  function drawFlow(g, s, p, o, ask) {
    var yc = 192, hMax = 100, hIn = hMax * K.clamp(p.P / cfg.P.max, 0, 1), hOut = hIn * o.eta / 100, hLoss = hIn - hOut;
    var motor = p.load === 'motor', x0 = motor ? 180 : 165, x1 = motor ? 260 : 275;
    var yOut = yc - hIn / 2 + hOut / 2, yHeat = yc + hIn / 2 - hLoss / 2;
    // The rule, then its numbers.
    if (ask === 'eta') { add(g, 'text', { class: 'big', x: 20, y: 36 }, 'efficiency η ='); askTag(g, 180, 27, 56, '?', 30); }   // clear of the line under it
    else add(g, 'text', { class: 'big', x: 20, y: 36 }, 'efficiency η = ' + K.fmt(o.eta, { decimals: 0 }) + '%');
    // Asked for η, the division written out would leave him only the sum to press: it waits for the answer.
    if (ask !== 'Pout' && ask !== 'loss' && ask !== 'eta') add(g, 'text', { class: 't', x: 20, y: 60 }, 'Pout ÷ Pin = ' + W(o.Pout) + ' ÷ ' + W(p.P));
    else if (ask !== 'eta') add(g, 'text', { class: 't', x: 20, y: 60 }, 'Pout = η × Pin');
    if (hIn > 0.5) {
      add(g, 'path', { class: 'bandIn', d: 'M20 ' + r1(yc) + 'H' + (x0 + 6), 'stroke-width': r1(hIn) });
      if (hOut > 0.5) {
        // A heater's useful output is heat: drawn in heat's colour.
        add(g, 'path', { class: motor ? 'bandIn' : 'bandHeat', d: 'M' + (x1 - 6) + ' ' + r1(yOut) + 'H512', 'stroke-width': r1(hOut) });
        add(g, 'path', { class: motor ? 'headIn' : 'headHeat', d: 'M512 ' + r1(yOut - hOut / 2 - 8) + 'L540 ' + r1(yOut) + 'L512 ' + r1(yOut + hOut / 2 + 8) + 'Z' });
      }
      if (hLoss > 0.5) {
        add(g, 'path', { class: 'bandHeat', d: 'M' + (x1 - 6) + ' ' + r1(yHeat) + 'H300C345 ' + r1(yHeat) + ' 345 ' + r1(yHeat) + ' 345 ' + r1(yHeat + 60) + 'V384', 'stroke-width': r1(hLoss) });
        add(g, 'path', { class: 'headHeat', d: 'M' + r1(345 - hLoss / 2 - 8) + ' 384L345 410L' + r1(345 + hLoss / 2 + 8) + ' 384Z' });
      }
    }
    loadSymbol(g, s, p, (x0 + x1) / 2, yc, true);
    add(g, 'text', { class: 't', x: (x0 + x1) / 2, y: 272, 'text-anchor': 'middle' }, nameOf(s, p));
    add(g, 'text', { class: 'ta', x: 20, y: 92 }, 'power in');
    add(g, 'text', { class: 'big', x: 20, y: 118 }, W(p.P));
    add(g, 'text', { class: 'ta', x: 300, y: 92 }, motor ? 'useful power out, the shaft' : 'useful heat out');
    if (ask === 'Pout') askTag(g, 330, 121, 60, '?', 28);
    else if (ask !== 'loss') add(g, 'text', { class: 'big', x: 300, y: 118 }, W(o.Pout));   // asked for the loss, Pout would give it away
    if (o.loss > 0.5 || ask === 'loss') {
      add(g, 'text', { class: 'ta', x: 384, y: 300 }, 'heat lost');
      if (ask === 'loss') askTag(g, 414, 324, 60, '?', 30);
      else if (ask !== 'Pout') add(g, 'text', { class: 'big', x: 384, y: 322 }, W(o.loss));
    }
    return 'The ' + nameOf(s, p) + ' takes ' + W(p.P) + '. ' +
      (motor ? 'The useful power out at its shaft is ' + (ask === 'Pout' ? 'the question' : W(o.Pout)) + ' and the heat lost is ' + (ask === 'loss' ? 'the question' : W(o.loss)) + '.'
        : 'All of it comes out as heat, the useful output of a heater.') + ' The efficiency is ' + (ask === 'eta' ? 'the question.' : K.fmt(o.eta, { decimals: 0 }) + '%.');
  }

  function draw() {
    if (!svg || !last) return;
    var s = S(), ask = askOf(), p = last.p, o = last.o;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var g = add(svg, 'g', {});
    // The meter view is cropped to what it draws (the strip, and the bill under it when shown), so the
    // controls rise under it and the card keeps within a laptop screen; the efficiency view uses the whole figure.
    svg.setAttribute('viewBox', s.view === 'efficiency' ? '0 0 560 420' : s.bill ? '0 36 560 324' : '0 36 560 184');
    svg.setAttribute('aria-label', s.view === 'efficiency' ? drawFlow(g, s, p, o, ask) : drawMeter(g, s, p, o, ask));
  }

  function arrange(p) {
    var s = S(), ask = askOf(), want = s.controls || ['P', 't'], eff = s.view === 'efficiency';
    var vis = function (c, on) { c.el.style.display = on ? '' : 'none'; };
    vis(cP, want.indexOf('P') >= 0);
    vis(cT, want.indexOf('t') >= 0 && !eff);
    vis(cPrice, want.indexOf('price') >= 0 && !eff);
    vis(cEta, want.indexOf('eta') >= 0 && p.load === 'motor' && ask !== 'eta');
    vis(cLoad, want.indexOf('load') >= 0);
    anim.el.style.display = eff ? 'none' : '';
    var on = (s.readouts || []).indexOf('J') >= 0;
    roJ.el.style.display = on ? '' : 'none';
    card.readouts.style.display = on ? '' : 'none';
  }

  function mount(c, lesson) {
    card = c;
    lesson = lesson || {};
    cfg = {
      P: deep({ min: 0, max: 3000, step: 50, value: 2000 }, lesson.P),
      t: deep({ min: 0, max: 24, step: 0.25, value: 3 }, lesson.t),
      price: deep({ min: 10, max: 60, step: 1, value: 25 }, lesson.price),
      eta: deep({ min: 50, max: 100, step: 1, value: 85 }, lesson.eta),
    };
    svg = K.svg('svg', { id: 'scene', viewBox: '0 0 560 420', width: '100%', role: 'img', 'aria-label': 'An energy meter' });
    card.fig.appendChild(svg);
    cP = K.control({ id: 'P', label: 'Power P', min: cfg.P.min, max: cfg.P.max, step: cfg.P.step, value: cfg.P.value, fmt: watts, into: card.controls });
    cT = K.control({ id: 't', label: 'Time it runs t', min: cfg.t.min, max: cfg.t.max, step: cfg.t.step, value: cfg.t.value, fmt: hours, into: card.controls });
    cPrice = K.control({ id: 'price', label: 'Price per kWh, a practice price', min: cfg.price.min, max: cfg.price.max, step: cfg.price.step, value: cfg.price.value,
      fmt: function (v) { return K.fmt(v, { decimals: 0 }) + 'p'; }, into: card.controls });
    cEta = K.control({ id: 'eta', label: 'Efficiency η', min: cfg.eta.min, max: cfg.eta.max, step: cfg.eta.step, value: cfg.eta.value,
      fmt: function (v) { return K.fmt(v, { decimals: 0 }) + '%'; }, into: card.controls });
    cLoad = K.choice({ id: 'load', label: 'Load', options: [{ value: 'heater', label: 'Heater' }, { value: 'motor', label: 'Motor' }], value: 'heater', into: card.controls });
    roJ = K.readout({ id: 'joules', label: 'The same energy in joules', fmt: joules, into: card.readouts });
    K.model(model);
    anim = K.anim({
      label: 'Run the clock', into: card.controls,
      step: function (dt) {
        if (!last) return false;
        var T = +last.p.t;
        if (!armed) { armed = true; shown = 0; }   // a run starts from 0
        shown = Math.min(T, shown + dt * Math.max(T, 0.25) / RUN);
        draw();
        if (shown >= T) { armed = false; return false; }
      },
    });
    K.update(function (p, o) {
      last = { p: p, o: o };
      if (!anim.playing() || quiet()) { shown = +p.t; armed = false; }
      arrange(p);
      draw();
    });

    // Known answers, worked by hand.
    K.check('A 2 kW heater for 3 hours uses 2 × 3 = 6 kWh, and a 3 kW kettle for 6 minutes 0.3 kWh', function () {
      return K.near(K.at({ P: 2000, t: 3 }).E, 6, 1e-12) && K.near(K.at({ P: 3000, t: 0.1 }).E, 0.3, 1e-12);
    });
    K.check('1 kWh is 1000 W for 3600 s: 3.6 MJ', function () { return K.near(K.at({ P: 1000, t: 1 }).J, 3.6e6, 1e-6) && joules(3.6e6) === '3.60 MJ'; });
    K.check('6 kWh at a practice price of 25p per kWh costs £1.50', function () { return K.near(K.at({ P: 2000, t: 3, price: 25 }).cost, 1.5, 1e-12); });
    K.check('A motor at 85% taking 1000 W gives 850 W at its shaft and loses 150 W as heat', function () {
      var o = K.at({ load: 'motor', P: 1000, eta: 85 });
      return K.near(o.Pout, 850, 1e-9) && K.near(o.loss, 150, 1e-9) && K.near(o.Pout + o.loss, 1000, 1e-9);
    });
    K.check('A heater turns all its power into the heat it is for: η = 100%, nothing lost', function () { var o = K.at({ load: 'heater', eta: 60 }); return o.eta === 100 && o.loss === 0; });
  }

  function show(state) {
    state = state || {};
    if (!cP) return;
    if (state.P != null) cP.set(state.P, true);
    if (state.t != null) cT.set(state.t, true);
    if (state.price != null) cPrice.set(state.price, true);
    if (state.eta != null) cEta.set(state.eta, true);
    cLoad.set(state.load || 'heater', true);
    armed = false;
    if (state.run !== false && state.view !== 'efficiency' && !quiet()) { shown = 0; anim.play(); }
    else { anim.pause(); shown = cT.get(); }
  }

  return { mount: mount, show: show };
})();
