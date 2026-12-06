  // ======================================================================= Mechanical principles (Ready for ME180, lessons 5 to 8)
  // Forces, motion, liquids and heat, each a method from his Unit 8 assignments. Numbers are picked
  // here; every constant a question needs (g, a density, c, L, alpha, E, R) is given in the question.
  // Lesson 5: forces, moments and stress.
  skill('me-mech', 'me-resolve', 'Resolving a force into parts', { calc: true, keys: [MINUS], hint: formula('F_x = F cos ' + THETA + '.  F_y = F sin ' + THETA + ', with ' + THETA + ' measured anticlockwise from the positive x direction') }, function (L, R) {
    var F, th, part = R.bool() ? 'x' : 'y', fn = part === 'x' ? 'cos' : 'sin', c, val;
    var trig = function (a) { return part === 'x' ? Math.cos(rad(a)) : Math.sin(rad(a)); };
    if (L === 1) {
      F = R.int(20, 150) / 10; th = R.int(1, 17) * 5; c = trig(th); val = F * c;
      return number('A force of ' + num(F) + ' kN acts at ' + th + DEG + ' above the horizontal. Find its ' + (part === 'x' ? 'horizontal' : 'vertical') + ' part.' + dpNote(2), val, { dp: 2, unit: 'kN', v: part, g: { forces: [[F, th]] } },
        [part === 'x' ? 'The horizontal part lies next to the angle, so use cos.' : 'The vertical part lies opposite the angle, so use sin.',
          'F_' + part + ' = ' + num(F) + ' ' + TIMES + ' ' + fn + ' ' + th + DEG + ' = ' + num(F) + ' ' + TIMES + ' ' + num(c, 4) + ' = ' + num(val, 2) + ' kN.']);
    }
    if (L === 2) {
      do { th = R.int(19, 71) * 5; } while (th % 90 === 0);
      F = R.int(20, 150) / 10; c = trig(th); val = F * c;
      var way = part === 'x' ? (val < 0 ? 'to the left' : 'to the right') : (val < 0 ? 'downwards' : 'upwards');
      return number('A force of ' + num(F) + ' kN acts at ' + th + DEG + ', measured anticlockwise from the positive x direction. Find its ' + part + ' part, with its sign.' + dpNote(2), val, { dp: 2, unit: 'kN', v: part, g: { forces: [[F, th]] } },
        ['F_' + part + ' = F ' + fn + ' ' + THETA + ' = ' + num(F) + ' ' + TIMES + ' ' + fn + ' ' + th + DEG + ' = ' + num(F) + ' ' + TIMES + ' ' + br(c, 4) + ' = ' + num(val, 2) + ' kN.',
          'The force leans ' + way + ', so its ' + part + ' part is ' + (val < 0 ? 'negative' : 'positive') + '.']);
    }
    var list, parts, sum;
    for (;;) {
      list = []; var used = {};
      while (list.length < 3) { var a = R.int(0, 71) * 5; if (used[a]) continue; used[a] = 1; list.push([R.int(20, 120) / 10, a]); }
      parts = list.map(function (f) { return f[0] * trig(f[1]); });
      sum = parts.reduce(function (s, x) { return s + x; }, 0);
      if (Math.abs(sum) >= 0.1) break;
    }
    return number('Three forces act at a point: ' + andList(list.map(function (f) { return num(f[0]) + ' kN at ' + f[1] + DEG; })) + ', each angle measured anticlockwise from the positive x direction. Find the sum of their ' + part + ' parts, with its sign.' + dpNote(2),
      sum, { dp: 2, unit: 'kN', v: part, g: { forces: list } },
      ['Resolve each force: ' + String.fromCharCode(931) + 'F_' + part + ' = ' + list.map(function (f) { return num(f[0]) + ' ' + fn + ' ' + f[1] + DEG; }).join(' + ') + '.',
        'That is ' + parts.map(function (x) { return br(x, 4); }).join(' + ') + '.',
        'Add them: ' + String.fromCharCode(931) + 'F_' + part + ' = ' + num(sum, 2) + ' kN.']);
  });
  skill('me-mech', 'me-resultant', 'The resultant of several forces', { calc: true, hint: formula('R = ' + ROOT + '(' + String.fromCharCode(931) + 'F_x² + ' + String.fromCharCode(931) + 'F_y²).  tan ' + String.fromCharCode(945) + ' = |' + String.fromCharCode(931) + 'F_y| ' + DIV + ' |' + String.fromCharCode(931) + 'F_x|, then place the angle in its quarter') }, function (L, R) {
    var SIG = String.fromCharCode(931), AL = String.fromCharCode(945), x, y, list = null, lines = [];
    var deg = function (r) { return r * 180 / Math.PI; };
    // The angle anticlockwise from +x, and the line that says which quarter it is in.
    var place = function (x, y) {
      var a = deg(Math.atan(Math.abs(y) / Math.abs(x))), A = num(a, 2) + DEG;
      if (x > 0 && y > 0) return [a, a, 'Both sums are positive, so it points up and to the right: ' + THETA + ' = ' + AL];
      if (x < 0 && y > 0) return [a, 180 - a, SIG + 'F_x is negative and ' + SIG + 'F_y positive, so it points up and to the left: ' + THETA + ' = 180' + DEG + ' ' + MINUS + ' ' + A];
      if (x < 0 && y < 0) return [a, 180 + a, 'Both sums are negative, so it points down and to the left: ' + THETA + ' = 180' + DEG + ' + ' + A];
      return [a, 360 - a, SIG + 'F_x is positive and ' + SIG + 'F_y negative, so it points down and to the right: ' + THETA + ' = 360' + DEG + ' ' + MINUS + ' ' + A];
    };
    var size = function () {
      var r = Math.hypot(x, y);
      return [r, 'R = ' + ROOT + '(' + br(x, 4) + '² + ' + br(y, 4) + '²) = ' + ROOT + '(' + num(x * x, 4) + ' + ' + num(y * y, 4) + ') = ' + num(r, 2) + ' kN.'];
    };
    var angle = function () {
      var p = place(x, y);
      return [p[1], [AL + ' = tan^{' + MINUS + '1}(' + num(Math.abs(y), 4) + ' ' + DIV + ' ' + num(Math.abs(x), 4) + ') = ' + num(p[0], 2) + DEG + '.', p[2] + ' = ' + num(p[1], 1) + DEG + '.']];
    };
    var dirAsk = ' Find the direction of the resultant, as an angle measured anticlockwise from the positive x direction, between 0' + DEG + ' and 360' + DEG + '.' + dpNote(1);
    if (L === 1) {
      x = R.int(5, 150) / 10; y = R.int(5, 150) / 10;
      var s1 = size();
      return number('The x parts of a set of forces add up to ' + num(x) + ' kN, and their y parts to ' + num(y) + ' kN. Find the size of the resultant.' + dpNote(2), s1[0], { dp: 2, unit: 'kN', v: 'size', g: { x: x, y: y } }, [s1[1]]);
    }
    if (L === 2) {
      x = R.sign() * R.int(5, 150) / 10; y = R.sign() * R.int(5, 150) / 10;
      var a2 = angle();
      return number('The x parts of a set of forces add up to ' + num(x) + ' kN, and their y parts to ' + num(y) + ' kN.' + dirAsk, a2[0], { dp: 1, unit: DEG, v: 'dir', g: { x: x, y: y } }, a2[1]);
    }
    for (;;) {
      list = []; var used = {};
      while (list.length < 3) { var a = R.int(0, 71) * 5; if (used[a]) continue; used[a] = 1; list.push([R.int(20, 120) / 10, a]); }
      x = list.reduce(function (s, f) { return s + f[0] * Math.cos(rad(f[1])); }, 0);
      y = list.reduce(function (s, f) { return s + f[0] * Math.sin(rad(f[1])); }, 0);
      if (Math.abs(x) >= 0.3 && Math.abs(y) >= 0.3) break;
    }
    var said = 'Three forces act at a point: ' + andList(list.map(function (f) { return num(f[0]) + ' kN at ' + f[1] + DEG; })) + ', each angle measured anticlockwise from the positive x direction.';
    lines = [SIG + 'F_x = ' + list.map(function (f) { return num(f[0]) + ' cos ' + f[1] + DEG; }).join(' + ') + ' = ' + num(x, 4) + ' kN.',
      SIG + 'F_y = ' + list.map(function (f) { return num(f[0]) + ' sin ' + f[1] + DEG; }).join(' + ') + ' = ' + num(y, 4) + ' kN.'];
    if (R.bool()) {
      var s3 = size();
      return number(said + ' Find the size of their resultant.' + dpNote(2), s3[0], { dp: 2, unit: 'kN', v: 'size', g: { forces: list } }, lines.concat([s3[1]]));
    }
    var a3 = angle();
    return number(said + dirAsk, a3[0], { dp: 1, unit: DEG, v: 'dir', g: { forces: list } }, lines.concat(a3[1]));
  });
  skill('me-mech', 'me-beam', 'Beam reactions', { calc: true, hint: rule('Take moments about one support: clockwise moments equal anticlockwise moments. A UDL acts as one load, w ' + TIMES + ' its length, at its middle. The two reactions add up to the total load.') }, function (L, R) {
    var span = R.int(8, 20) / 2, loads = [], used = {}, udl = null;
    while (loads.length < (L === 1 ? 1 : 2)) { var at = R.int(1, span * 2 - 1) / 2; if (used[at]) continue; used[at] = 1; loads.push([R.int(4, 40) / 2, at]); }
    loads.sort(function (a, b) { return a[1] - b[1]; });
    if (L === 3) {
      var w = R.int(2, 12) / 2, u1 = 0, u2 = span;
      if (R.bool()) { u1 = R.int(0, span * 2 - 2) / 2; u2 = R.int(u1 * 2 + 2, span * 2) / 2; }
      udl = { w: w, from: u1, to: u2, W: w * (u2 - u1), mid: (u1 + u2) / 2 };
    }
    var want = R.bool() ? 'A' : 'B';
    var total = loads.reduce(function (s, l) { return s + l[0]; }, 0) + (udl ? udl.W : 0);
    var mA = loads.reduce(function (s, l) { return s + l[0] * l[1]; }, 0) + (udl ? udl.W * udl.mid : 0);
    var RB = mA / span, RA = total - RB;
    var g = { span: span, loads: loads, udl: udl, want: want };
    var said = 'A simply supported beam spans ' + num(span) + ' m between support A at its left end and support B at its right end. It carries ' +
      andList(loads.map(function (l) { return num(l[0]) + ' kN at ' + num(l[1]) + ' m from A'; }));
    if (udl) said += (udl.from === 0 && udl.to === span ? ', and a uniformly distributed load of ' + num(udl.w) + ' kN/m along its whole length' :
      ', and a uniformly distributed load of ' + num(udl.w) + ' kN/m from ' + (udl.from === 0 ? 'A' : num(udl.from) + ' m from A') + ' to ' + (udl.to === span ? 'B' : num(udl.to) + ' m from A'));
    said += '. Find the reaction at ' + want + '.' + dpNote(2);
    if (L === 1) {
      var W = loads[0][0], a = loads[0][1], arm = want === 'B' ? a : span - a, val = W * arm / span;
      return number(said, val, { dp: 2, unit: 'kN', v: want, g: g },
        ['Take moments about ' + (want === 'B' ? 'A' : 'B') + ': R_' + want + ' ' + TIMES + ' ' + num(span) + ' = ' + num(W) + ' ' + TIMES + ' ' + num(arm) + ' = ' + num(W * arm) + ' kN m.',
          'R_' + want + ' = ' + num(W * arm) + ' ' + DIV + ' ' + num(span) + ' = ' + num(val, 2) + ' kN.']);
    }
    var steps = [];
    if (udl) steps.push('The UDL is ' + num(udl.w) + ' ' + TIMES + ' ' + num(udl.to - udl.from) + ' = ' + num(udl.W) + ' kN, acting at its middle, ' + num(udl.mid) + ' m from A.');
    var terms = loads.map(function (l) { return num(l[0]) + ' ' + TIMES + ' ' + num(l[1]); });
    if (udl) terms.push(num(udl.W) + ' ' + TIMES + ' ' + num(udl.mid));
    steps.push('Take moments about A: R_B ' + TIMES + ' ' + num(span) + ' = ' + terms.join(' + ') + ' = ' + num(mA) + ' kN m.');
    if (want === 'B') steps.push('R_B = ' + num(mA) + ' ' + DIV + ' ' + num(span) + ' = ' + num(RB, 2) + ' kN.');
    else steps.push('R_B = ' + num(mA) + ' ' + DIV + ' ' + num(span) + ' = ' + num(RB, 3) + ' kN.', 'The reactions add up to the total load of ' + num(total) + ' kN, so R_A = ' + num(total) + ' ' + MINUS + ' ' + num(RB, 3) + ' = ' + num(RA, 2) + ' kN.');
    return number(said, want === 'B' ? RB : RA, { dp: 2, unit: 'kN', v: want, g: g }, steps);
  });
  skill('me-mech', 'me-stress', 'Stress, strain and extension', { calc: true, hint: formula('stress ' + String.fromCharCode(963) + ' = F ' + DIV + ' A.  strain ' + String.fromCharCode(949) + ' = ' + String.fromCharCode(963) + ' ' + DIV + ' E.  extension = ' + String.fromCharCode(949) + ' ' + TIMES + ' original length') }, function (L, R) {
    var SG = String.fromCharCode(963), EP = String.fromCharCode(949);
    var sci = function (x) { var e = Math.floor(Math.log10(x) + 1e-12), m = x / Math.pow(10, e); return num(m, 3) + ' ' + TIMES + ' 10^{' + (e < 0 ? MINUS : '') + Math.abs(e) + '}'; };
    var MAT = [['steel', 200], ['steel', 210], ['aluminium alloy', 70], ['brass', 100], ['copper', 120]];
    var F, A, d, s;
    if (L === 1) {
      F = R.int(5, 120); A = R.int(4, 80) * 25; s = F * 1000 / A;
      return number('A tie carries a pull of ' + F + ' kN. Its cross-section is ' + A + ' mm². Find the stress in it, in MPa.' + dpNote(1), s, { dp: 1, unit: 'MPa', v: 'area', g: { F: F, A: A } },
        [F + ' kN = ' + (F * 1000) + ' N.', SG + ' = F ' + DIV + ' A = ' + (F * 1000) + ' ' + DIV + ' ' + A + ' = ' + num(s, 1) + ' N/mm², which is ' + num(s, 1) + ' MPa.']);
    }
    if (L === 2 && R.bool()) {
      do { F = R.int(5, 150); d = R.int(8, 40); A = Math.PI * d * d / 4; s = F * 1000 / A; } while (s < 15 || s > 250);
      return number('A round bar ' + d + ' mm across carries a pull of ' + F + ' kN. Find the stress in it, in MPa.' + dpNote(1), s, { dp: 1, unit: 'MPa', v: 'dia', g: { F: F, d: d } },
        ['A = ' + PI + 'd² ' + DIV + ' 4 = ' + PI + ' ' + TIMES + ' ' + d + '² ' + DIV + ' 4 = ' + num(A, 2) + ' mm².', SG + ' = F ' + DIV + ' A = ' + (F * 1000) + ' ' + DIV + ' ' + num(A, 2) + ' = ' + num(s, 1) + ' MPa.']);
    }
    var m = R.pick(MAT), E = m[1], len = R.int(2, 30) / 10, eps, dl;
    if (L === 2) {
      s = R.int(m[1] < 150 ? 4 : 8, m[1] < 150 ? 20 : 40) * 5; eps = s / (E * 1000); dl = eps * len * 1000;
      return number('A ' + m[0] + ' rod ' + num(len) + ' m long is stressed to ' + s + ' MPa. Take E = ' + E + ' GPa. Find how much it stretches, in mm.' + dpNote(3), dl, { dp: 3, unit: 'mm', v: 'ext', g: { s: s, E: E, len: len } },
        [EP + ' = ' + SG + ' ' + DIV + ' E = ' + s + ' ' + DIV + ' ' + grouped(String(E * 1000)) + ' = ' + sci(eps) + ', with E in MPa.', 'Extension = ' + EP + ' ' + TIMES + ' length = ' + sci(eps) + ' ' + TIMES + ' ' + num(len * 1000) + ' = ' + num(dl, 3) + ' mm.']);
    }
    var cap = E < 150 ? 120 : 220;
    do { F = R.int(5, 150); d = R.int(8, 40); A = Math.PI * d * d / 4; s = F * 1000 / A; } while (s < 15 || s > cap);
    eps = s / (E * 1000); dl = eps * len * 1000;
    return number('A ' + m[0] + ' bar ' + d + ' mm across and ' + num(len) + ' m long carries a pull of ' + F + ' kN. Take E = ' + E + ' GPa. Find how much it stretches, in mm.' + dpNote(3), dl, { dp: 3, unit: 'mm', v: 'full', g: { F: F, d: d, E: E, len: len } },
      ['A = ' + PI + ' ' + TIMES + ' ' + d + '² ' + DIV + ' 4 = ' + num(A, 2) + ' mm².', SG + ' = ' + (F * 1000) + ' ' + DIV + ' ' + num(A, 2) + ' = ' + num(s, 2) + ' MPa.',
        EP + ' = ' + num(s, 2) + ' ' + DIV + ' ' + grouped(String(E * 1000)) + ' = ' + sci(eps) + '.', 'Extension = ' + sci(eps) + ' ' + TIMES + ' ' + num(len * 1000) + ' mm = ' + num(dl, 3) + ' mm.']);
  });
  skill('me-mech', 'me-rivet', 'Shear in rivets and the factor of safety', { calc: true, hint: formula(String.fromCharCode(964) + ' = F ' + DIV + ' (n ' + TIMES + ' ' + PI + 'd² ' + DIV + ' 4) for n rivets in single shear.  factor of safety = ultimate shear strength ' + DIV + ' working stress') }, function (L, R) {
    var TAU = String.fromCharCode(964), F, A, n, d, t;
    if (L === 1) {
      F = R.int(4, 80); A = R.int(4, 60) * 10; t = F * 1000 / A;
      return number('A pin carries a shear load of ' + F + ' kN across a shear area of ' + A + ' mm². Find the shear stress, in MPa.' + dpNote(1), t, { dp: 1, unit: 'MPa', v: 'area', g: { F: F, A: A } },
        [TAU + ' = F ' + DIV + ' A = ' + (F * 1000) + ' ' + DIV + ' ' + A + ' = ' + num(t, 1) + ' MPa.']);
    }
    do { n = R.int(2, 8); d = R.pick([6, 8, 10, 12, 16, 20, 22, 24]); F = R.int(4, 120); A = Math.PI * d * d / 4; t = F * 1000 / (n * A); } while (t < 15 || t > 120);
    var said = 'A lap joint is held by ' + n + ' rivets, each ' + d + ' mm across, in single shear. It carries a load of ' + F + ' kN.';
    var lines = ['One rivet: A = ' + PI + ' ' + TIMES + ' ' + d + '² ' + DIV + ' 4 = ' + num(A, 2) + ' mm². All ' + n + ': ' + num(n * A, 2) + ' mm².',
      TAU + ' = ' + (F * 1000) + ' ' + DIV + ' ' + num(n * A, 2) + ' = ' + num(t, 2) + ' MPa.'];
    var g = { n: n, d: d, F: F };
    if (L === 2) return number(said + ' Find the shear stress in the rivets, in MPa.' + dpNote(1), t, { dp: 1, unit: 'MPa', v: 'tau', g: g }, lines.slice(0, 1).concat([TAU + ' = ' + (F * 1000) + ' ' + DIV + ' ' + num(n * A, 2) + ' = ' + num(t, 1) + ' MPa.']));
    var ult = R.pick([240, 280, 300, 320, 350, 375, 400]);
    g.ult = ult;
    if (R.bool()) {
      var fos = ult / t;
      return number(said + ' The rivet metal fails in shear at ' + ult + ' MPa. Find the factor of safety.' + dpNote(1), fos, { dp: 1, v: 'fos', g: g },
        lines.concat(['Factor of safety = ' + ult + ' ' + DIV + ' ' + num(t, 2) + ' = ' + num(fos, 1) + '.']));
    }
    var k = R.pick([3, 4, 5, 6, 8]), allow = ult / k, Fmax = allow * n * A / 1000;
    g.k = k;
    return number('A lap joint is held by ' + n + ' rivets, each ' + d + ' mm across, in single shear. The rivet metal fails in shear at ' + ult + ' MPa. With a factor of safety of ' + k + ', find the largest load the joint may carry, in kN.' + dpNote(1),
      Fmax, { dp: 1, unit: 'kN', v: 'Fmax', g: g },
      [lines[0], 'Working stress = ' + ult + ' ' + DIV + ' ' + k + ' = ' + num(allow, 2) + ' MPa.', 'F = ' + TAU + ' ' + TIMES + ' A = ' + num(allow, 2) + ' ' + TIMES + ' ' + num(n * A, 2) + ' = ' + num(Fmax * 1000, 0) + ' N = ' + num(Fmax, 1) + ' kN.']);
  });
  // Lesson 6: motion, energy and power.
  skill('me-mech', 'me-motion', 'Equations of motion', { calc: true, hint: formula('v = u + at.  s = (u + v)t ' + DIV + ' 2.  v² = u² + 2as.  m/s = km/h ' + DIV + ' 3.6') }, function (L, R) {
    var u, v, t, s, a;
    if (L === 1) {
      v = R.int(10, 130);
      return number('A vehicle travels at ' + v + ' km/h. What is that in m/s?' + dpNote(2), v / 3.6, { dp: 2, unit: 'm/s', v: 'kmh', g: { v: v } },
        ['1 km/h is 1000 m in 3600 s, so divide by 3.6: ' + v + ' ' + DIV + ' 3.6 = ' + num(v / 3.6, 2) + ' m/s.']);
    }
    var ms = function (k) { return k + ' km/h = ' + num(k / 3.6, 3) + ' m/s'; }, sp = function (k) { return k ? num(k / 3.6, 3) : '0'; };
    if (L === 2) {
      u = R.int(0, 6) * 10; v = u + R.int(2, 9) * 10; t = R.int(4, 30); a = (v - u) / 3.6 / t;
      return number('A vehicle speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h in ' + t + ' s. Find its acceleration.' + dpNote(2), a, { dp: 2, unit: 'm/s²', v: 'a', g: { u: u, v: v, t: t } },
        [(u ? ms(u) + ' and ' : '') + ms(v) + '.', 'a = (v ' + MINUS + ' u) ' + DIV + ' t = ' + (u ? '(' + num(v / 3.6, 3) + ' ' + MINUS + ' ' + num(u / 3.6, 3) + ')' : num(v / 3.6, 3)) + ' ' + DIV + ' ' + t + ' = ' + num(a, 2) + ' m/s².']);
    }
    if (R.bool()) {
      u = R.int(0, 6) * 10; v = u + R.int(2, 9) * 10; t = R.int(5, 60); s = (u + v) / 3.6 / 2 * t;
      return number('A train speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h in ' + t + ' s. How far does it travel in that time?' + dpNote(1), s, { dp: 1, unit: 'm', v: 's', g: { u: u, v: v, t: t } },
        [(u ? ms(u) + ' and ' : '') + ms(v) + '.', 's = (u + v)t ' + DIV + ' 2 = (' + sp(u) + ' + ' + num(v / 3.6, 3) + ') ' + TIMES + ' ' + t + ' ' + DIV + ' 2 = ' + num(s, 1) + ' m.']);
    }
    do { u = R.int(0, 6) * 10; v = u + R.int(2, 9) * 10; s = R.int(3, 60) * 10; a = (Math.pow(v / 3.6, 2) - Math.pow(u / 3.6, 2)) / (2 * s); } while (a < 0.2 || a > 4);
    return number('A vehicle speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h over ' + s + ' m. Find its acceleration.' + dpNote(2), a, { dp: 2, unit: 'm/s²', v: 'vsq', g: { u: u, v: v, s: s } },
      [(u ? ms(u) + ' and ' : '') + ms(v) + '.', 'v² = u² + 2as, so a = (v² ' + MINUS + ' u²) ' + DIV + ' 2s.',
        'a = (' + num(v / 3.6, 3) + '² ' + MINUS + ' ' + sp(u) + '²) ' + DIV + ' (2 ' + TIMES + ' ' + s + ') = ' + num(a, 2) + ' m/s².']);
  });
  skill('me-mech', 'me-fma', 'Force and the inertia force', { calc: true, hint: formula('F = ma.  The inertia force, ma, acts against the acceleration') }, function (L, R) {
    var m, a, u, v, t, s, F;
    if (L === 1) {
      m = R.int(8, 50) * 50; a = R.int(2, 30) / 10; F = m * a / 1000;
      return number('A ' + m + ' kg vehicle accelerates at ' + num(a) + ' m/s². Find the force needed, in newtons.', m * a, { unit: 'N', v: 'ma', g: { m: m, a: a } },
        ['F = ma = ' + m + ' ' + TIMES + ' ' + num(a) + ' = ' + num(m * a) + ' N.']);
    }
    if (L === 2) {
      m = R.int(8, 30) / 10 * 1000; u = R.int(0, 5) * 10; v = u + R.int(2, 7) * 10; t = R.int(5, 20); a = (v - u) / 3.6 / t; F = m * a / 1000;
      return number('A ' + num(m / 1000) + ' t car speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h in ' + t + ' s. Find its inertia force, in kN.' + dpNote(2), F, { dp: 2, unit: 'kN', v: 'speeds', g: { m: m, u: u, v: v, t: t } },
        ['a = ' + (u ? '(' + num(v / 3.6, 3) + ' ' + MINUS + ' ' + num(u / 3.6, 3) + ')' : num(v / 3.6, 3)) + ' ' + DIV + ' ' + t + ' = ' + num(a, 4) + ' m/s², with the speeds in m/s.', 'F = ma = ' + m + ' ' + TIMES + ' ' + num(a, 4) + ' = ' + num(m * a, 0) + ' N = ' + num(F, 2) + ' kN.']);
    }
    var stop = R.bool();
    do {
      m = R.pick([R.int(10, 25) / 10, R.int(8, 40)]) * 1000;
      if (stop) { u = R.int(3, 11) * 10; v = 0; } else { u = R.int(0, 5) * 10; v = u + R.int(2, 6) * 10; }
      s = R.int(2, 30) * 10; a = Math.abs(Math.pow(v / 3.6, 2) - Math.pow(u / 3.6, 2)) / (2 * s); F = m * a / 1000;
    } while (a < 0.3 || a > 6);
    return number('A ' + num(m / 1000) + ' t vehicle ' + (stop ? 'brakes steadily from ' + u + ' km/h to a stop in ' + s + ' m. Find the braking force' : 'speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h over ' + s + ' m. Find the force that accelerates it') + ', in kN.' + dpNote(2),
      F, { dp: 2, unit: 'kN', v: stop ? 'brake' : 'push', g: { m: m, u: u, v: v, s: s } },
      [(u ? u + ' km/h = ' + num(u / 3.6, 3) + ' m/s' : 'u = 0') + (v ? ' and ' + v + ' km/h = ' + num(v / 3.6, 3) + ' m/s' : ' and v = 0') + '.',
        'v² = u² + 2as, so ' + (stop ? 'the deceleration is u² ' + DIV + ' 2s' : 'a = (v² ' + MINUS + ' u²) ' + DIV + ' 2s') + ' = ' + num(a, 4) + ' m/s².',
        'F = ma = ' + m + ' ' + TIMES + ' ' + num(a, 4) + ' = ' + num(m * a, 0) + ' N = ' + num(F, 2) + ' kN.']);
  });
  skill('me-mech', 'me-momentum', 'Momentum when two masses join', { calc: true, keys: [MINUS], hint: rule('Momentum before equals momentum after: m_1u_1 + m_2u_2 = (m_1 + m_2)v. Give each velocity a sign for its direction.') }, function (L, R) {
    var m1, m2, u1, u2, v;
    if (L === 1) {
      m1 = R.int(2, 80) * 25; u1 = R.int(5, 150) / 10;
      return number('A ' + m1 + ' kg trolley moves at ' + num(u1) + ' m/s. Find its momentum.', m1 * u1, { unit: 'kg m/s', v: 'p', g: { m1: m1, u1: u1 } },
        ['Momentum = mv = ' + m1 + ' ' + TIMES + ' ' + num(u1) + ' = ' + num(m1 * u1) + ' kg m/s.']);
    }
    if (L === 2) {
      m1 = R.int(5, 40); m2 = R.int(5, 40); u1 = R.int(5, 40) / 10; v = m1 * u1 / (m1 + m2);
      return number('A ' + m1 + ' t wagon rolling at ' + num(u1) + ' m/s runs into a stationary ' + m2 + ' t wagon, and they couple together. Find their speed just after.' + dpNote(2), v, { dp: 2, unit: 'm/s', v: 'join', g: { m1: m1, u1: u1, m2: m2, u2: 0 } },
        ['Momentum before: ' + m1 + ' ' + TIMES + ' ' + num(u1) + ' = ' + num(m1 * u1) + ' t m/s. The second wagon has none.', 'v = ' + num(m1 * u1) + ' ' + DIV + ' (' + m1 + ' + ' + m2 + ') = ' + num(v, 2) + ' m/s.']);
    }
    var head = R.bool();
    for (;;) {
      m1 = R.int(4, 60) * 5; m2 = R.int(4, 60) * 5; u1 = R.int(5, 60) / 10; u2 = R.int(5, 60) / 10 * (head ? -1 : 1);
      v = (m1 * u1 + m2 * u2) / (m1 + m2);
      if ((head || u2 < u1) && Math.abs(v) >= 0.02) break;
    }
    var said = head ? 'A ' + m1 + ' kg vehicle moving at ' + num(u1) + ' m/s meets a ' + m2 + ' kg vehicle coming the other way at ' + num(-u2) + ' m/s. They lock together.'
      : 'A ' + m1 + ' kg vehicle moving at ' + num(u1) + ' m/s runs into the back of a ' + m2 + ' kg vehicle going the same way at ' + num(u2) + ' m/s. They lock together.';
    var way = v > 0 ? 'the first vehicle\'s way' : 'the second vehicle\'s way';
    return number(said + ' Take the first vehicle\'s direction as positive. Find their velocity just after, with its sign.' + dpNote(3), v, { dp: 3, unit: 'm/s', v: head ? 'head' : 'chase', g: { m1: m1, u1: u1, m2: m2, u2: u2 } },
      [(head ? 'The second vehicle moves the other way, so u_2 = ' + num(u2) + ' m/s. ' : '') + 'Momentum before: ' + m1 + ' ' + TIMES + ' ' + num(u1) + ' + ' + m2 + ' ' + TIMES + ' ' + br(u2) + ' = ' + num(m1 * u1) + ' + ' + br(m2 * u2) + ' = ' + num(m1 * u1 + m2 * u2) + ' kg m/s.',
        'v = ' + num(m1 * u1 + m2 * u2) + ' ' + DIV + ' (' + m1 + ' + ' + m2 + ') = ' + num(v, 3) + ' m/s' + (head ? ', ' + way : '') + '.']);
  });
  skill('me-mech', 'me-tractive', 'Tractive effort up a slope', { calc: true, hint: formula('tractive effort = ma + mg sin ' + THETA + ' + friction, where sin ' + THETA + ' = 1 ' + DIV + ' n on a slope of 1 in n') }, function (L, R) {
    var m = R.int(16, 50) * 50, n = R.int(8, 40), down = m * 9.81 / n, fr, u, v, t, a, TE;
    var slope = 'a slope of 1 in ' + n + ', measured along the slope', G = ' Take g = 9.81 m/s².';
    var downLine = 'sin ' + THETA + ' = 1 ' + DIV + ' ' + n + ', so the weight\'s part down the slope is mg ' + DIV + ' ' + n + ' = ' + m + ' ' + TIMES + ' 9.81 ' + DIV + ' ' + n + ' = ' + num(down, 1) + ' N.';
    if (L === 1) return number('A ' + m + ' kg car stands on ' + slope + '. Find the part of its weight acting down the slope.' + G + dpNote(1), down, { dp: 1, unit: 'N', v: 'down', g: { m: m, n: n } }, [downLine]);
    fr = R.int(4, 40) * 25;
    if (L === 2) {
      TE = down + fr;
      return number('A ' + m + ' kg car climbs ' + slope + ', at a steady speed against ' + fr + ' N of friction. Find the tractive effort, in newtons.' + G + dpNote(1), TE, { dp: 1, unit: 'N', v: 'steady', g: { m: m, n: n, fr: fr } },
        [downLine, 'At a steady speed there is no inertia force: ' + num(down, 1) + ' + ' + fr + ' = ' + num(TE, 1) + ' N.']);
    }
    u = R.int(0, 5) * 10; v = u + R.int(2, 6) * 10; t = R.int(8, 30); a = (v - u) / 3.6 / t; TE = (m * a + down + fr) / 1000;
    return number('A ' + m + ' kg car climbs ' + slope + ', speeding up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h in ' + t + ' s. Friction is ' + fr + ' N. Find the tractive effort, in kN.' + G + dpNote(2), TE, { dp: 2, unit: 'kN', v: 'accel', g: { m: m, n: n, fr: fr, u: u, v: v, t: t } },
      ['a = ' + (u ? '(' + num(v / 3.6, 3) + ' ' + MINUS + ' ' + num(u / 3.6, 3) + ')' : num(v / 3.6, 3)) + ' ' + DIV + ' ' + t + ' = ' + num(a, 4) + ' m/s², with the speeds in m/s.', 'Inertia force: ma = ' + m + ' ' + TIMES + ' ' + num(a, 4) + ' = ' + num(m * a, 1) + ' N.', downLine,
        'Tractive effort = ' + num(m * a, 1) + ' + ' + num(down, 1) + ' + ' + fr + ' = ' + num(TE * 1000, 1) + ' N = ' + num(TE, 2) + ' kN.']);
  });
  skill('me-mech', 'me-work', 'Work and average power', { calc: true, hint: formula('work = force ' + TIMES + ' distance.  average power = work ' + DIV + ' time') }, function (L, R) {
    var F = R.int(5, 80) / 10, d, t, W, P;
    if (L === 1) {
      d = R.int(2, 60) * 10; W = F * d;
      return number('A winch hauls a load ' + d + ' m with a steady pull of ' + num(F) + ' kN. Find the work done, in kJ.', W, { unit: 'kJ', v: 'W', g: { F: F, d: d } },
        ['Work = F ' + TIMES + ' d = ' + num(F) + ' kN ' + TIMES + ' ' + d + ' m = ' + num(W) + ' kJ.']);
    }
    if (L === 2) {
      d = R.int(2, 60) * 10; t = R.int(10, 120); W = F * d; P = W / t;
      return number('A winch hauls a load ' + d + ' m in ' + t + ' s with a steady pull of ' + num(F) + ' kN. Find its average power, in kW.' + dpNote(2), P, { dp: 2, unit: 'kW', v: 'P', g: { F: F, d: d, t: t } },
        ['Work = ' + num(F) + ' ' + TIMES + ' ' + d + ' = ' + num(W) + ' kJ.', 'P = ' + num(W) + ' ' + DIV + ' ' + t + ' = ' + num(P, 2) + ' kW.']);
    }
    var u = R.int(0, 4) * 10, v = u + R.int(2, 6) * 10;
    F = R.int(15, 60) / 10; d = R.int(5, 60) * 10; t = 2 * d / ((u + v) / 3.6); W = F * d; P = W / t;
    return number('A car\'s tractive effort is a steady ' + num(F) + ' kN while it speeds up evenly from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h over ' + d + ' m. Find the average power, in kW.' + dpNote(1), P, { dp: 1, unit: 'kW', v: 'car', g: { F: F, d: d, u: u, v: v } },
      ['In m/s: ' + (u ? num(u / 3.6, 3) + ' and ' : '0 and ') + num(v / 3.6, 3) + '.', 'Time: t = 2s ' + DIV + ' (u + v) = 2 ' + TIMES + ' ' + d + ' ' + DIV + ' ' + num((u + v) / 3.6, 3) + ' = ' + num(t, 4) + ' s.',
        'Work = ' + num(F) + ' ' + TIMES + ' ' + d + ' = ' + num(W) + ' kJ.', 'P = ' + num(W) + ' ' + DIV + ' ' + num(t, 4) + ' = ' + num(P, 1) + ' kW.']);
  });
  skill('me-mech', 'me-forge', 'Energy in a drop forge', { calc: true, hint: formula('potential energy = mgh.  mgh = F ' + TIMES + ' d, for an average force F over a distance d') }, function (L, R) {
    var m = R.int(10, 200) * 10, h = R.int(5, 30) / 10, PE = m * 9.81 * h, G = ' Take g = 9.81 m/s².';
    if (L === 1) return number('A ' + m + ' kg drop hammer is raised ' + num(h) + ' m. Find the potential energy it gains, in kJ.' + G + dpNote(2), PE / 1000, { dp: 2, unit: 'kJ', v: 'PE', g: { m: m, h: h } },
      ['PE = mgh = ' + m + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h) + ' = ' + num(PE, 1) + ' J = ' + num(PE / 1000, 2) + ' kJ.']);
    if (L === 2) {
      var v = Math.sqrt(2 * 9.81 * h);
      return number('A ' + m + ' kg drop hammer falls freely through ' + num(h) + ' m. How fast is it moving when it strikes?' + G + dpNote(2), v, { dp: 2, unit: 'm/s', v: 'v', g: { m: m, h: h } },
        ['The potential energy becomes kinetic: mgh = ½mv². The mass cancels, so v² = 2gh.', 'v² = 2 ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h) + ' = ' + num(2 * 9.81 * h, 3) + ', so v = ' + num(v, 2) + ' m/s.']);
    }
    var d = R.int(5, 40), F = PE / (d / 1000) / 1000;
    return number('A ' + m + ' kg drop hammer falls ' + num(h) + ' m in all before it stops, the last ' + d + ' mm of that into the metal it stamps. Find the average stamping force, in kN.' + G + dpNote(1), F, { dp: 1, unit: 'kN', v: 'F', g: { m: m, h: h, d: d } },
      ['Energy given up: mgh = ' + m + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h) + ' = ' + num(PE, 1) + ' J.', 'It is all spent pushing the metal ' + d + ' mm = ' + num(d / 1000) + ' m: F ' + TIMES + ' d = mgh.',
        'F = ' + num(PE, 1) + ' ' + DIV + ' ' + num(d / 1000) + ' = ' + num(F * 1000, 0) + ' N = ' + num(F, 1) + ' kN.']);
  });
  // Lesson 7: liquids at rest and in pipes.
  skill('me-mech', 'me-pressure', 'Pressure at depth', { calc: true, hint: formula('p = ' + String.fromCharCode(961) + 'gh.  1 bar = 100 000 Pa') }, function (L, R) {
    var RHO = String.fromCharCode(961), LIQ = [['fresh water', 1000], ['seawater', 1025], ['fuel oil', 890], ['lubricating oil', 870]], G = ' Take g = 9.81 m/s².';
    var liq, h, p;
    if (L === 1) {
      liq = R.pick(LIQ); h = R.int(2, 60) / 2; p = liq[1] * 9.81 * h;
      return number('Find the pressure ' + num(h) + ' m down in ' + liq[0] + ' (density ' + liq[1] + ' kg/m³), in kPa.' + G + dpNote(1), p / 1000, { dp: 1, unit: 'kPa', v: 'p', g: { rho: liq[1], h: h } },
        ['p = ' + RHO + 'gh = ' + liq[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h) + ' = ' + num(p, 4) + ' Pa = ' + num(p / 1000, 1) + ' kPa.']);
    }
    if (L === 2) {
      if (R.bool()) {
        h = R.int(4, 50) * 5; p = 1025 * 9.81 * h;
        return number('A subsea cable joint lies ' + h + ' m down in seawater of density 1025 kg/m³. Find the water pressure on it, in bar.' + G + dpNote(2), p / 1e5, { dp: 2, unit: 'bar', v: 'bar', g: { rho: 1025, h: h } },
          ['p = ' + RHO + 'gh = 1025 ' + TIMES + ' 9.81 ' + TIMES + ' ' + h + ' = ' + num(p, 4) + ' Pa.', 'Divide by 100 000: ' + num(p / 1e5, 2) + ' bar.']);
      }
      var bar = R.int(5, 120) / 10; h = bar * 1e5 / (1025 * 9.81);
      return number('At what depth in seawater (density 1025 kg/m³) is the water pressure ' + num(bar) + ' bar?' + G + dpNote(2), h, { dp: 2, unit: 'm', v: 'depth', g: { rho: 1025, bar: bar } },
        [num(bar) + ' bar = ' + num(bar * 1e5) + ' Pa.', 'h = p ' + DIV + ' ' + RHO + 'g = ' + num(bar * 1e5) + ' ' + DIV + ' (1025 ' + TIMES + ' 9.81) = ' + num(h, 2) + ' m.']);
    }
    var oil = R.pick(LIQ.slice(2)), h1 = R.int(2, 20) / 4, h2 = R.int(2, 24) / 4, w = R.pick(LIQ.slice(0, 2)), p1 = oil[1] * 9.81 * h1, p2 = w[1] * 9.81 * h2;
    return number('A tank holds ' + num(h1) + ' m of ' + oil[0] + ' (density ' + oil[1] + ' kg/m³) floating on ' + num(h2) + ' m of ' + w[0] + ' (density ' + w[1] + ' kg/m³). Find the pressure on the bottom from the liquids, in kPa.' + G + dpNote(2),
      (p1 + p2) / 1000, { dp: 2, unit: 'kPa', v: 'layers', g: { r1: oil[1], h1: h1, r2: w[1], h2: h2 } },
      ['The oil adds ' + oil[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h1) + ' = ' + num(p1, 2) + ' Pa.', 'The water adds ' + w[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h2) + ' = ' + num(p2, 2) + ' Pa.',
        'Together: ' + num(p1 + p2, 2) + ' Pa = ' + num((p1 + p2) / 1000, 2) + ' kPa.']);
  });
  skill('me-mech', 'me-thrust', 'Thrust on a vertical wall', { calc: true, hint: formula('thrust = ' + String.fromCharCode(961) + 'g(h ' + DIV + ' 2) ' + TIMES + ' area: the pressure at half the depth times the wetted area. It acts h ' + DIV + ' 3 above the base') }, function (L, R) {
    var RHO = String.fromCharCode(961), LIQ = [['fresh water', 1000], ['seawater', 1025], ['fuel oil', 890], ['lubricating oil', 870]], G = ' Take g = 9.81 m/s².';
    var h, b, liq, F;
    if (L === 1) {
      if (R.bool()) {
        h = R.int(4, 40) / 4;
        return number('Liquid stands ' + num(h) + ' m deep against a vertical wall. How far above the base does its thrust act?' + dpNote(2), h / 3, { dp: 2, unit: 'm', v: 'third', g: { h: h } },
          ['The pressure grows from nothing at the top to its most at the base, so the thrust acts a third of the way up: ' + num(h) + ' ' + DIV + ' 3 = ' + num(h / 3, 2) + ' m.']);
      }
      var pc = R.int(10, 300) / 10, A = R.int(4, 120) / 4;
      return number('The pressure at the middle depth of a wetted wall is ' + num(pc) + ' kPa, and its wetted area is ' + num(A) + ' m². Find the thrust on it, in kN.', pc * A, { unit: 'kN', v: 'pA', g: { pc: pc, A: A } },
        ['Thrust = pressure at the middle depth ' + TIMES + ' area = ' + num(pc) + ' ' + TIMES + ' ' + num(A) + ' = ' + num(pc * A) + ' kN.']);
    }
    if (L === 2) {
      liq = R.pick(LIQ); h = R.int(4, 24) / 4; b = R.int(2, 20) / 2; F = liq[1] * 9.81 * h / 2 * h * b / 1000;
      return number('A tank wall is ' + num(b) + ' m wide, with ' + liq[0] + ' (density ' + liq[1] + ' kg/m³) ' + num(h) + ' m deep against it. Find the thrust on the wall, in kN.' + G + dpNote(1), F, { dp: 1, unit: 'kN', v: 'F', g: { rho: liq[1], h: h, b: b } },
        ['Pressure at half the depth: ' + liq[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h / 2) + ' = ' + num(liq[1] * 9.81 * h / 2, 2) + ' Pa.', 'Wetted area: ' + num(h) + ' ' + TIMES + ' ' + num(b) + ' = ' + num(h * b) + ' m².',
          'Thrust = ' + num(liq[1] * 9.81 * h / 2, 2) + ' ' + TIMES + ' ' + num(h * b) + ' = ' + num(F * 1000, 0) + ' N = ' + num(F, 1) + ' kN.']);
    }
    var l1, l2, h1, h2, F1, F2;
    do {
      l1 = R.pick(LIQ); l2 = R.pick(LIQ); h1 = R.int(6, 24) / 4; h2 = R.int(2, 20) / 4; b = R.int(2, 12) / 2;
      F1 = l1[1] * 9.81 * h1 * h1 * b / 2 / 1000; F2 = l2[1] * 9.81 * h2 * h2 * b / 2 / 1000;
    } while (h2 >= h1 || F1 < 1.5 * F2);
    var net = F1 - F2, M = F1 * h1 / 3 - F2 * h2 / 3, y = M / net;
    var said = 'A vertical plate ' + num(b) + ' m wide divides a tank. On one side ' + l1[0] + ' (density ' + l1[1] + ' kg/m³) stands ' + num(h1) + ' m deep; on the other, ' + l2[0] + ' (density ' + l2[1] + ' kg/m³) stands ' + num(h2) + ' m deep.';
    var g = { r1: l1[1], h1: h1, r2: l2[1], h2: h2, b: b };
    var lines = ['Thrust from the deeper side: ' + l1[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h1 / 2) + ' ' + TIMES + ' ' + num(h1 * b) + ' = ' + num(F1 * 1000, 0) + ' N = ' + num(F1, 2) + ' kN, acting ' + num(h1 / 3, 3) + ' m above the base.',
      'Thrust from the other side: ' + l2[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h2 / 2) + ' ' + TIMES + ' ' + num(h2 * b) + ' = ' + num(F2 * 1000, 0) + ' N = ' + num(F2, 2) + ' kN, acting ' + num(h2 / 3, 3) + ' m above the base.'];
    var k = R.int(0, 2);
    if (k === 0) return number(said + ' Find the net thrust on the plate, in kN.' + G + dpNote(1), net, { dp: 1, unit: 'kN', v: 'net', g: g }, lines.concat(['Net thrust = ' + num(F1, 2) + ' ' + MINUS + ' ' + num(F2, 2) + ' = ' + num(net, 1) + ' kN.']));
    var mLine = 'Moments about the base: ' + num(F1, 2) + ' ' + TIMES + ' ' + num(h1 / 3, 3) + ' ' + MINUS + ' ' + num(F2, 2) + ' ' + TIMES + ' ' + num(h2 / 3, 3) + ' = ' + num(M, k === 1 ? 1 : 3) + ' kN m.';
    if (k === 1) return number(said + ' Find the overturning moment about the base of the plate, in kN m.' + G + dpNote(1), M, { dp: 1, unit: 'kN m', v: 'M', g: g }, lines.concat([mLine]));
    return number(said + ' How far above the base does the net thrust act?' + G + dpNote(2), y, { dp: 2, unit: 'm', v: 'y', g: g },
      lines.concat(['Net thrust = ' + num(F1, 2) + ' ' + MINUS + ' ' + num(F2, 2) + ' = ' + num(net, 3) + ' kN.', mLine, 'Height = moment ' + DIV + ' net thrust = ' + num(M, 3) + ' ' + DIV + ' ' + num(net, 3) + ' = ' + num(y, 2) + ' m.']));
  });
  skill('me-mech', 'me-buoyancy', 'Up-thrust and ballast', { calc: true, hint: rule('The up-thrust is the weight of the fluid pushed aside: ' + String.fromCharCode(961) + 'gV. A submerged body neither rises nor sinks when its weight equals the up-thrust.') }, function (L, R) {
    var RHO = String.fromCharCode(961), G = ' Take g = 9.81 m/s².', W = [['seawater', 1025], ['fresh water', 1000]];
    var liq = R.pick(W), V, U;
    if (L === 1) {
      V = R.int(2, 200) / 10; U = liq[1] * 9.81 * V / 1000;
      return number('A body of volume ' + num(V) + ' m³ is fully under ' + liq[0] + ' (density ' + liq[1] + ' kg/m³). Find the up-thrust on it, in kN.' + G + dpNote(2), U, { dp: 2, unit: 'kN', v: 'U', g: { rho: liq[1], V: V } },
        ['Up-thrust = ' + RHO + 'gV = ' + liq[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(V) + ' = ' + num(U * 1000, 4) + ' N = ' + num(U, 2) + ' kN.']);
    }
    if (L === 2) {
      var body = R.pick([['concrete', 2400], ['steel', 7850], ['cast iron', 7200]]);
      V = R.int(2, 40) / 10; var m = Math.round(body[1] * V / 10) * 10, T = (m - liq[1] * V) * 9.81 / 1000;
      return number('A ' + m + ' kg ' + body[0] + ' mooring block of volume ' + num(V) + ' m³ hangs from a cable, fully under ' + liq[0] + ' (density ' + liq[1] + ' kg/m³). Find the tension in the cable, in kN.' + G + dpNote(2), T, { dp: 2, unit: 'kN', v: 'T', g: { rho: liq[1], V: V, m: m } },
        ['Weight: ' + m + ' ' + TIMES + ' 9.81 = ' + num(m * 9.81, 4) + ' N. Up-thrust: ' + liq[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(V) + ' = ' + num(liq[1] * 9.81 * V, 4) + ' N.',
          'The cable takes the rest: ' + num(m * 9.81, 4) + ' ' + MINUS + ' ' + num(liq[1] * 9.81 * V, 4) + ' = ' + num(T * 1000, 4) + ' N = ' + num(T, 2) + ' kN.']);
    }
    var l = R.int(4, 20) / 2, b = R.int(4, 16) / 2, hh = R.int(3, 10) / 2;
    V = l * b * hh;
    var dims = num(l) + ' m long, ' + num(b) + ' m wide and ' + num(hh) + ' m high', disp = liq[1] * V / 1000;
    if (R.bool()) {
      var M = Math.round(disp * R.int(55, 92) / 100 * 2) / 2, ball = disp - M;
      return number('A sealed subsea module is a box ' + dims + ', with a mass of ' + num(M) + ' t. How many tonnes of ballast must it take on to hang neutrally buoyant, fully under ' + liq[0] + ' (density ' + liq[1] + ' kg/m³)?' + dpNote(2), ball, { dp: 2, unit: 't', v: 'ballast', g: { rho: liq[1], V: V, M: M } },
        ['Volume: ' + num(l) + ' ' + TIMES + ' ' + num(b) + ' ' + TIMES + ' ' + num(hh) + ' = ' + num(V) + ' m³.', 'The water it pushes aside has a mass of ' + liq[1] + ' ' + TIMES + ' ' + num(V) + ' = ' + num(liq[1] * V) + ' kg = ' + num(disp, 3) + ' t.',
          'Neutral when its mass matches that: ' + num(disp, 3) + ' ' + MINUS + ' ' + num(M) + ' = ' + num(ball, 2) + ' t of ballast.']);
    }
    var Tk = Math.round(liq[1] * 9.81 * V / 1000 * R.int(30, 200) / 100), Uk = liq[1] * 9.81 * V / 1000, mass = (Tk + Uk) / 9.81;
    return number('A crane holds a submerged structure on a cable with a tension of ' + Tk + ' kN. The structure displaces the same water as a box ' + dims + ', fully under ' + liq[0] + ' (density ' + liq[1] + ' kg/m³). Find the structure\'s mass, in tonnes.' + G + dpNote(1),
      mass, { dp: 1, unit: 't', v: 'mass', g: { rho: liq[1], V: V, T: Tk } },
      ['Volume: ' + num(l) + ' ' + TIMES + ' ' + num(b) + ' ' + TIMES + ' ' + num(hh) + ' = ' + num(V) + ' m³. Up-thrust: ' + liq[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(V) + ' = ' + num(Uk, 2) + ' kN.',
        'Its weight is held by the cable and the up-thrust together: ' + Tk + ' + ' + num(Uk, 2) + ' = ' + num(Tk + Uk, 2) + ' kN.', 'm = W ' + DIV + ' g = ' + num((Tk + Uk) * 1000, 0) + ' ' + DIV + ' 9.81 = ' + num(mass * 1000, 0) + ' kg = ' + num(mass, 1) + ' t.']);
  });
  skill('me-mech', 'me-flow', 'Flow in a tapered pipe', { calc: true, hint: formula('Q = Av, the same at every section: A_1v_1 = A_2v_2.  mass flow = ' + String.fromCharCode(961) + 'Q') }, function (L, R) {
    var RHO = String.fromCharCode(961), DS = [25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300], d1, d2, v1, v2, A1, Q;
    var area = function (d) { return Math.PI * Math.pow(d / 1000, 2) / 4; };
    var aLine = function (d, A, i) { return 'A' + (i ? '_' + i : '') + ' = ' + PI + ' ' + TIMES + ' ' + num(d / 1000) + '² ' + DIV + ' 4 = ' + num(A, 6) + ' m².'; };
    if (L === 1) {
      d1 = R.pick(DS); v1 = R.int(5, 40) / 10; A1 = area(d1); Q = A1 * v1;
      return number('Water flows at ' + num(v1) + ' m/s along a pipe of ' + d1 + ' mm bore. Find the flow, in litres a second.' + dpNote(2), Q * 1000, { dp: 2, unit: 'L/s', v: 'Q', g: { d1: d1, v1: v1 } },
        [aLine(d1, A1), 'Q = Av = ' + num(A1, 6) + ' ' + TIMES + ' ' + num(v1) + ' = ' + num(Q, 6) + ' m³/s = ' + num(Q * 1000, 2) + ' L/s.']);
    }
    if (L === 2) {
      do { d1 = R.pick(DS); d2 = R.pick(DS); v1 = R.int(5, 40) / 10; v2 = v1 * Math.pow(d1 / d2, 2); } while (d1 === d2 || v2 > 15 || v2 < 0.1);
      return number('A pipe changes from ' + d1 + ' mm bore to ' + d2 + ' mm bore. Liquid moves at ' + num(v1) + ' m/s in the ' + d1 + ' mm part. Find its speed in the ' + d2 + ' mm part.' + dpNote(2), v2, { dp: 2, unit: 'm/s', v: 'v2', g: { d1: d1, d2: d2, v1: v1 } },
        ['A_1v_1 = A_2v_2, and the area goes with the bore squared, so v_2 = v_1 ' + TIMES + ' (d_1 ' + DIV + ' d_2)².', 'v_2 = ' + num(v1) + ' ' + TIMES + ' (' + d1 + ' ' + DIV + ' ' + d2 + ')² = ' + num(v1) + ' ' + TIMES + ' ' + num(Math.pow(d1 / d2, 2), 4) + ' = ' + num(v2, 2) + ' m/s.']);
    }
    var liq = R.pick([['water', 1000], ['seawater', 1025], ['fuel oil', 890], ['lubricating oil', 870]]);
    do { d1 = R.pick(DS.slice(4)); d2 = R.pick(DS.slice(0, 8)); } while (d2 >= d1);
    if (R.bool()) {
      v1 = R.int(5, 30) / 10; A1 = area(d1); Q = A1 * v1;
      return number('A pipe tapers from ' + d1 + ' mm bore to ' + d2 + ' mm bore. ' + liq[0].charAt(0).toUpperCase() + liq[0].slice(1) + ' (density ' + liq[1] + ' kg/m³) enters the wide end at ' + num(v1) + ' m/s. Find the mass flow, in kg/s.' + dpNote(2), liq[1] * Q, { dp: 2, unit: 'kg/s', v: 'mass', g: { rho: liq[1], d1: d1, v1: v1 } },
        [aLine(d1, A1, 1), 'Q = A_1v_1 = ' + num(A1, 6) + ' ' + TIMES + ' ' + num(v1) + ' = ' + num(Q, 6) + ' m³/s. The same flow passes the narrow end.', 'Mass flow = ' + RHO + 'Q = ' + liq[1] + ' ' + TIMES + ' ' + num(Q, 6) + ' = ' + num(liq[1] * Q, 2) + ' kg/s.']);
    }
    var mf, A2;
    do { mf = R.int(5, 400) / 10; A2 = area(d2); Q = mf / liq[1]; v2 = Q / A2; } while (v2 > 15 || v2 < 0.3);
    return number('A pipe tapers from ' + d1 + ' mm bore to ' + d2 + ' mm bore and carries ' + num(mf) + ' kg/s of ' + liq[0] + ' (density ' + liq[1] + ' kg/m³). Find the speed at the narrow end.' + dpNote(2), v2, { dp: 2, unit: 'm/s', v: 'v-narrow', g: { rho: liq[1], d2: d2, mf: mf } },
      ['Q = mass flow ' + DIV + ' ' + RHO + ' = ' + num(mf) + ' ' + DIV + ' ' + liq[1] + ' = ' + num(Q, 6) + ' m³/s.', aLine(d2, A2, 2), 'v_2 = Q ' + DIV + ' A_2 = ' + num(Q, 6) + ' ' + DIV + ' ' + num(A2, 6) + ' = ' + num(v2, 2) + ' m/s.']);
  });
  // Lesson 8: heat and gases.
  skill('me-mech', 'me-expand', 'Linear expansion', { calc: true, hint: formula('change in length = ' + String.fromCharCode(945) + ' ' + TIMES + ' length ' + TIMES + ' change in temperature') }, function (L, R) {
    var AL = String.fromCharCode(945), MAT = [['steel', 12], ['copper', 17], ['brass', 19], ['aluminium', 23]], m = R.pick(MAT), a = m[1] * 1e-6;
    var al = ' Take ' + AL + ' = ' + m[1] + ' ' + TIMES + ' 10^{' + MINUS + '6} per ' + DEG + 'C.', len, dT, dl;
    if (L === 1) {
      len = R.int(1, 40) / 2; dT = R.int(2, 16) * 5; dl = a * len * 1000 * dT;
      return number('A ' + m[0] + ' pipe ' + num(len) + ' m long warms by ' + dT + ' ' + DEG + 'C. How much longer does it get, in mm?' + al + dpNote(3), dl, { dp: 3, unit: 'mm', v: 'dl', g: { a: m[1], len: len * 1000, dT: dT } },
        ['Change in length = ' + AL + 'L' + String.fromCharCode(916) + 'T = ' + num(a, 7) + ' ' + TIMES + ' ' + num(len * 1000) + ' ' + TIMES + ' ' + dT + ' = ' + num(dl, 3) + ' mm.']);
    }
    if (L === 2) {
      len = R.int(4, 60) * 50; var T1 = R.int(10, 25), up = R.bool(), T2 = up ? T1 + R.int(4, 30) * 5 : T1 - R.int(2, 8) * 5;
      dT = T2 - T1; dl = a * len * dT;
      return number('A ' + m[0] + ' bar is ' + len + ' mm long at ' + T1 + ' ' + DEG + 'C. Find its length at ' + num(T2) + ' ' + DEG + 'C, in mm.' + al + dpNote(2), len + dl, { dp: 2, unit: 'mm', v: 'new', g: { a: m[1], len: len, dT: dT } },
        [String.fromCharCode(916) + 'T = ' + num(T2) + ' ' + MINUS + ' ' + T1 + ' = ' + num(dT) + ' ' + DEG + 'C.', 'Change = ' + num(a, 7) + ' ' + TIMES + ' ' + len + ' ' + TIMES + ' ' + br(dT) + ' = ' + num(dl, 4) + ' mm.',
          'New length = ' + len + ' + ' + br(dl, 4) + ' = ' + num(len + dl, 2) + ' mm.']);
    }
    var d, gap, T0, rise;
    do { d = R.int(4, 40) * 5; gap = R.int(5, 40) / 100; T0 = R.int(15, 22); rise = gap / (a * d); } while (rise < 30 || rise > 350);
    return number('A ' + m[0] + ' ring has a bore of ' + d + ' mm at ' + T0 + ' ' + DEG + 'C. To slide it over a shaft, the bore must grow by ' + num(gap) + ' mm. To what temperature must it be heated?' + al + dpNote(1), T0 + rise, { dp: 1, unit: DEG + 'C', v: 'fit', g: { a: m[1], d: d, gap: gap, T0: T0 } },
      ['Rise needed: ' + String.fromCharCode(916) + 'T = change ' + DIV + ' (' + AL + 'L) = ' + num(gap) + ' ' + DIV + ' (' + num(a, 7) + ' ' + TIMES + ' ' + d + ') = ' + num(rise, 2) + ' ' + DEG + 'C.', 'Heat it to ' + T0 + ' + ' + num(rise, 2) + ' = ' + num(T0 + rise, 1) + ' ' + DEG + 'C.']);
  });
  skill('me-mech', 'me-heat', 'Heat to warm and to melt', { calc: true, hint: formula('Q = mc' + String.fromCharCode(916) + 'T to warm.  Q = mL to melt, at a steady temperature') }, function (L, R) {
    var DT = String.fromCharCode(916), m, Q;
    if (L === 1) {
      var mat = R.pick([['water', 4.19], ['steel', 0.48], ['aluminium', 0.9], ['copper', 0.39]]), T1 = R.int(10, 25), T2 = T1 + R.int(2, 15) * 5;
      m = R.int(1, 40) / 2; Q = m * mat[1] * (T2 - T1);
      return number('Find the heat needed to warm ' + num(m) + ' kg of ' + mat[0] + ' from ' + T1 + ' ' + DEG + 'C to ' + T2 + ' ' + DEG + 'C. Take c = ' + num(mat[1]) + ' kJ/kg K.' + dpNote(1), Q, { dp: 1, unit: 'kJ', v: 'warm', g: { m: m, c: mat[1], dT: T2 - T1 } },
        [DT + 'T = ' + T2 + ' ' + MINUS + ' ' + T1 + ' = ' + (T2 - T1) + ' K.', 'Q = mc' + DT + 'T = ' + num(m) + ' ' + TIMES + ' ' + num(mat[1]) + ' ' + TIMES + ' ' + (T2 - T1) + ' = ' + num(Q, 1) + ' kJ.']);
    }
    var consts = ' Take the latent heat of ice as 335 kJ/kg and c = 4.19 kJ/kg K for water' + (L === 3 ? ' and 2.1 kJ/kg K for ice.' : '.');
    m = R.int(5, 50) / 10;
    var T = R.int(2, 16) * 5, melt = m * 335, warm = m * 4.19 * T;
    if (L === 2) {
      Q = melt + warm;
      return number('Find the heat needed to turn ' + num(m) + ' kg of ice at 0 ' + DEG + 'C into water at ' + T + ' ' + DEG + 'C, in kJ.' + consts + dpNote(1), Q, { dp: 1, unit: 'kJ', v: 'melt', g: { m: m, T: T, T0: 0 } },
        ['Melt it at 0 ' + DEG + 'C: mL = ' + num(m) + ' ' + TIMES + ' 335 = ' + num(melt, 1) + ' kJ.', 'Warm the water: mc' + DT + 'T = ' + num(m) + ' ' + TIMES + ' 4.19 ' + TIMES + ' ' + T + ' = ' + num(warm, 2) + ' kJ.', 'Total: ' + num(Q, 1) + ' kJ.']);
    }
    var t0 = R.int(2, 25), ice = m * 2.1 * t0;
    Q = (ice + melt + warm) / 1000;
    return number('Find the heat needed to turn ' + num(m) + ' kg of ice at ' + MINUS + t0 + ' ' + DEG + 'C into water at ' + T + ' ' + DEG + 'C, in MJ.' + consts + dpNote(3), Q, { dp: 3, unit: 'MJ', v: 'full', g: { m: m, T: T, T0: -t0 } },
      ['Warm the ice to 0 ' + DEG + 'C: ' + num(m) + ' ' + TIMES + ' 2.1 ' + TIMES + ' ' + t0 + ' = ' + num(ice, 2) + ' kJ.', 'Melt it: ' + num(m) + ' ' + TIMES + ' 335 = ' + num(melt, 1) + ' kJ.',
        'Warm the water: ' + num(m) + ' ' + TIMES + ' 4.19 ' + TIMES + ' ' + T + ' = ' + num(warm, 2) + ' kJ.', 'Total: ' + num(ice + melt + warm, 2) + ' kJ = ' + num(Q, 3) + ' MJ.']);
  });
  skill('me-mech', 'me-gaslaws', 'Boyle\'s and Charles\' laws', { calc: true, hint: formula('p_1V_1 ' + DIV + ' T_1 = p_2V_2 ' + DIV + ' T_2, with T in kelvin: K = ' + DEG + 'C + 273') }, function (L, R) {
    var p1, p2, V1, V2, T1, T2, K1, K2;
    if (L === 1) {
      p1 = R.int(10, 40) / 10; V1 = R.int(4, 60) * 5;
      if (R.bool()) {
        p2 = p1 + R.int(5, 60) / 10; V2 = p1 * V1 / p2;
        return number('Air in a cylinder is squeezed slowly, at a steady temperature, from ' + num(p1) + ' bar and ' + V1 + ' L to ' + num(p2) + ' bar. Find its new volume, in litres.' + dpNote(1), V2, { dp: 1, unit: 'L', v: 'V2', g: { p1: p1, V1: V1, p2: p2 } },
          ['Boyle: p_1V_1 = p_2V_2, so V_2 = ' + num(p1) + ' ' + TIMES + ' ' + V1 + ' ' + DIV + ' ' + num(p2) + ' = ' + num(V2, 1) + ' L.']);
      }
      V2 = Math.round(V1 * R.int(20, 80) / 100);
      if (V2 < 1) V2 = 1;
      p2 = p1 * V1 / V2;
      return number('Air in a cylinder is squeezed slowly, at a steady temperature, from ' + V1 + ' L at ' + num(p1) + ' bar to ' + V2 + ' L. Find its new pressure, in bar.' + dpNote(2), p2, { dp: 2, unit: 'bar', v: 'p2', g: { p1: p1, V1: V1, V2: V2 } },
        ['Boyle: p_1V_1 = p_2V_2, so p_2 = ' + num(p1) + ' ' + TIMES + ' ' + V1 + ' ' + DIV + ' ' + V2 + ' = ' + num(p2, 2) + ' bar.']);
    }
    if (L === 2) {
      V1 = R.int(4, 60) * 5; T1 = R.int(5, 30); K1 = T1 + 273;
      if (R.bool()) {
        T2 = T1 + R.int(2, 30) * 5; K2 = T2 + 273; V2 = V1 * K2 / K1;
        return number(V1 + ' L of gas at ' + T1 + ' ' + DEG + 'C is heated to ' + T2 + ' ' + DEG + 'C at a steady pressure. Find its new volume, in litres.' + dpNote(1), V2, { dp: 1, unit: 'L', v: 'V2', g: { V1: V1, T1: T1, T2: T2 } },
          ['In kelvin: ' + T1 + ' + 273 = ' + K1 + ' K and ' + T2 + ' + 273 = ' + K2 + ' K.', 'Charles: V ' + DIV + ' T stays the same, so V_2 = ' + V1 + ' ' + TIMES + ' ' + K2 + ' ' + DIV + ' ' + K1 + ' = ' + num(V2, 1) + ' L.']);
      }
      V2 = V1 + R.int(1, 30) * 5; K2 = K1 * V2 / V1; T2 = K2 - 273;
      return number(V1 + ' L of gas at ' + T1 + ' ' + DEG + 'C is heated at a steady pressure until it fills ' + V2 + ' L. Find its new temperature, in ' + DEG + 'C.' + dpNote(1), T2, { dp: 1, unit: DEG + 'C', v: 'T2', g: { V1: V1, T1: T1, V2: V2 } },
        ['In kelvin: ' + T1 + ' + 273 = ' + K1 + ' K.', 'Charles: T_2 = ' + K1 + ' ' + TIMES + ' ' + V2 + ' ' + DIV + ' ' + V1 + ' = ' + num(K2, 2) + ' K.', 'Back to ' + DEG + 'C: ' + num(K2, 2) + ' ' + MINUS + ' 273 = ' + num(T2, 1) + ' ' + DEG + 'C.']);
    }
    p1 = R.int(10, 30) / 10; V1 = R.int(10, 80) / 100; T1 = R.int(10, 30); K1 = T1 + 273;
    var say = 'A gas at ' + num(p1) + ' bar fills ' + num(V1) + ' m³ at ' + T1 + ' ' + DEG + 'C.';
    if (R.bool()) {
      V2 = Math.round(V1 * R.int(15, 60)) / 100; T2 = R.int(4, 40) * 5; K2 = T2 + 273; p2 = p1 * V1 * K2 / (K1 * V2);
      return number(say + ' It is squeezed to ' + num(V2) + ' m³ and heated to ' + T2 + ' ' + DEG + 'C. Find its new pressure, in bar.' + dpNote(2), p2, { dp: 2, unit: 'bar', v: 'p2', g: { p1: p1, V1: V1, T1: T1, V2: V2, T2: T2 } },
        ['In kelvin: ' + K1 + ' K and ' + K2 + ' K.', 'p_2 = p_1V_1T_2 ' + DIV + ' (T_1V_2) = ' + num(p1) + ' ' + TIMES + ' ' + num(V1) + ' ' + TIMES + ' ' + K2 + ' ' + DIV + ' (' + K1 + ' ' + TIMES + ' ' + num(V2) + ') = ' + num(p2, 2) + ' bar.']);
    }
    do { V2 = Math.round(V1 * R.int(15, 60)) / 100; p2 = R.int(20, 120) / 10; K2 = p2 * V2 * K1 / (p1 * V1); } while (V2 <= 0 || K2 < 300 || K2 > 800);
    T2 = K2 - 273;
    return number(say + ' It is squeezed to ' + num(V2) + ' m³, and its pressure rises to ' + num(p2) + ' bar. Find its new temperature, in ' + DEG + 'C.' + dpNote(1), T2, { dp: 1, unit: DEG + 'C', v: 'T2', g: { p1: p1, V1: V1, T1: T1, V2: V2, p2: p2 } },
      ['In kelvin: ' + T1 + ' + 273 = ' + K1 + ' K.', 'T_2 = T_1p_2V_2 ' + DIV + ' (p_1V_1) = ' + K1 + ' ' + TIMES + ' ' + num(p2) + ' ' + TIMES + ' ' + num(V2) + ' ' + DIV + ' (' + num(p1) + ' ' + TIMES + ' ' + num(V1) + ') = ' + num(K2, 2) + ' K.',
        'Back to ' + DEG + 'C: ' + num(K2, 2) + ' ' + MINUS + ' 273 = ' + num(T2, 1) + ' ' + DEG + 'C.']);
  });
  skill('me-mech', 'me-gas-eq', 'The characteristic gas equation', { calc: true, hint: formula('pV = mRT, with p in Pa and T in kelvin.  R = c_p ' + MINUS + ' c_v') }, function (L, R) {
    var p, V, T, K, m, Rg = 287, air = ' Take R = 287 J/kg K for air.';
    if (L === 1) {
      p = R.int(10, 150) * 10; V = R.int(5, 200) / 100; K = R.int(280, 400); m = p * 1000 * V / (Rg * K);
      return number('A receiver holds ' + num(V) + ' m³ of air at ' + p + ' kPa and ' + K + ' K. Find the mass of air in it, in kg.' + air + dpNote(3), m, { dp: 3, unit: 'kg', v: 'm', g: { p: p, V: V, K: K, R: Rg } },
        ['m = pV ' + DIV + ' RT = ' + (p * 1000) + ' ' + TIMES + ' ' + num(V) + ' ' + DIV + ' (287 ' + TIMES + ' ' + K + ') = ' + num(m, 3) + ' kg, with p in Pa.']);
    }
    if (L === 2) {
      p = R.int(10, 150) * 10; T = R.int(5, 80); K = T + 273;
      if (R.bool()) {
        V = R.int(5, 200) / 100; m = p * 1000 * V / (Rg * K);
        return number('A receiver holds ' + num(V) + ' m³ of air at ' + p + ' kPa and ' + T + ' ' + DEG + 'C. Find the mass of air in it, in kg.' + air + dpNote(3), m, { dp: 3, unit: 'kg', v: 'm', g: { p: p, V: V, K: K, R: Rg } },
          ['T = ' + T + ' + 273 = ' + K + ' K.', 'm = pV ' + DIV + ' RT = ' + (p * 1000) + ' ' + TIMES + ' ' + num(V) + ' ' + DIV + ' (287 ' + TIMES + ' ' + K + ') = ' + num(m, 3) + ' kg.']);
      }
      m = R.int(5, 200) / 10; V = m * Rg * K / (p * 1000);
      return number('What volume does ' + num(m) + ' kg of air take up at ' + p + ' kPa and ' + T + ' ' + DEG + 'C, in m³?' + air + dpNote(3), V, { dp: 3, unit: 'm³', v: 'V', g: { p: p, m: m, K: K, R: Rg } },
        ['T = ' + T + ' + 273 = ' + K + ' K.', 'V = mRT ' + DIV + ' p = ' + num(m) + ' ' + TIMES + ' 287 ' + TIMES + ' ' + K + ' ' + DIV + ' ' + (p * 1000) + ' = ' + num(V, 3) + ' m³.']);
    }
    T = R.int(5, 80); K = T + 273;
    if (R.bool()) {
      V = R.int(5, 200) / 100; do { m = R.int(5, 300) / 10; p = m * Rg * K / V / 1e5; } while (p < 1 || p > 40);
      return number('A compressed-air receiver of ' + num(V) + ' m³ holds ' + num(m) + ' kg of air at ' + T + ' ' + DEG + 'C. Find the pressure in it, in bar.' + air + dpNote(2), p, { dp: 2, unit: 'bar', v: 'p', g: { m: m, V: V, K: K, R: Rg } },
        ['T = ' + T + ' + 273 = ' + K + ' K.', 'p = mRT ' + DIV + ' V = ' + num(m) + ' ' + TIMES + ' 287 ' + TIMES + ' ' + K + ' ' + DIV + ' ' + num(V) + ' = ' + num(p * 1e5, 0) + ' Pa.', 'Divide by 100 000: ' + num(p, 2) + ' bar.']);
    }
    var gas = R.pick([['air', 1.005, 0.718], ['nitrogen', 1.04, 0.743], ['oxygen', 0.918, 0.658], ['carbon dioxide', 0.846, 0.657]]), Rgas = Math.round((gas[1] - gas[2]) * 1000);
    p = R.int(10, 150) * 10; V = R.int(5, 200) / 100; m = p * 1000 * V / (Rgas * K);
    return number('A cylinder of ' + num(V) + ' m³ holds ' + gas[0] + ' at ' + p + ' kPa and ' + T + ' ' + DEG + 'C. For ' + gas[0] + ', c_p = ' + num(gas[1]) + ' kJ/kg K and c_v = ' + num(gas[2]) + ' kJ/kg K. Find the mass of gas, in kg.' + dpNote(3), m, { dp: 3, unit: 'kg', v: 'cpcv', g: { p: p, V: V, K: K, R: Rgas } },
      ['R = c_p ' + MINUS + ' c_v = ' + num(gas[1]) + ' ' + MINUS + ' ' + num(gas[2]) + ' = ' + num(Rgas / 1000) + ' kJ/kg K = ' + Rgas + ' J/kg K.', 'T = ' + T + ' + 273 = ' + K + ' K.',
        'm = pV ' + DIV + ' RT = ' + (p * 1000) + ' ' + TIMES + ' ' + num(V) + ' ' + DIV + ' (' + Rgas + ' ' + TIMES + ' ' + K + ') = ' + num(m, 3) + ' kg.']);
  });
  skill('me-mech', 'me-held', 'Stress in a rod held as it cools', { calc: true, hint: formula(String.fromCharCode(963) + ' = E' + String.fromCharCode(945) + String.fromCharCode(916) + 'T.  force = ' + String.fromCharCode(963) + ' ' + TIMES + ' A') }, function (L, R) {
    var SG = String.fromCharCode(963), AL = String.fromCharCode(945), DT = String.fromCharCode(916);
    var MAT = [['steel', 200, 12], ['steel', 210, 12], ['copper', 120, 17], ['aluminium alloy', 70, 23], ['brass', 100, 19]], m, dT, s, T1, T2;
    var take = function () { return ' Take E = ' + m[1] + ' GPa and ' + AL + ' = ' + m[2] + ' ' + TIMES + ' 10^{' + MINUS + '6} per ' + DEG + 'C.'; };
    var sLine = function (dp) { return SG + ' = E' + AL + DT + 'T = ' + grouped(String(m[1] * 1000)) + ' ' + TIMES + ' ' + num(m[2] * 1e-6, 7) + ' ' + TIMES + ' ' + dT + ' = ' + num(s, dp || 2) + ' MPa, with E in MPa.'; };
    do {
      m = R.pick(MAT); T1 = R.int(6, 40) * 5; T2 = R.int(0, 5) * 5; dT = T1 - T2; s = m[1] * 1000 * m[2] * 1e-6 * dT;
    } while (dT < 20 || s > (m[1] < 150 ? 120 : 240));
    if (L === 1) return number('A ' + m[0] + ' rod is held so that it cannot shorten while it cools by ' + dT + ' ' + DEG + 'C. Find the stress locked into it, in MPa.' + take() + dpNote(1), s, { dp: 1, unit: 'MPa', v: 's', g: { E: m[1], a: m[2], dT: dT } }, [sLine(1)]);
    var said = 'A ' + m[0] + ' tie rod is fixed between two walls at ' + T1 + ' ' + DEG + 'C and then cools to ' + T2 + ' ' + DEG + 'C, held so that it cannot shorten.';
    if (L === 2) return number(said + ' Find the stress locked into it, in MPa.' + take() + dpNote(1), s, { dp: 1, unit: 'MPa', v: 's', g: { E: m[1], a: m[2], dT: dT } },
      [DT + 'T = ' + T1 + ' ' + MINUS + ' ' + T2 + ' = ' + dT + ' ' + DEG + 'C.', sLine(1)]);
    var d = R.int(8, 40), A = Math.PI * d * d / 4, F = s * A / 1000;
    return number(said + ' It is ' + d + ' mm across. Find the pull in it, in kN.' + take() + dpNote(1), F, { dp: 1, unit: 'kN', v: 'F', g: { E: m[1], a: m[2], dT: dT, d: d } },
      [DT + 'T = ' + T1 + ' ' + MINUS + ' ' + T2 + ' = ' + dT + ' ' + DEG + 'C.', sLine(), 'A = ' + PI + ' ' + TIMES + ' ' + d + '² ' + DIV + ' 4 = ' + num(A, 2) + ' mm².', 'F = ' + SG + 'A = ' + num(s, 2) + ' ' + TIMES + ' ' + num(A, 2) + ' = ' + num(F * 1000, 0) + ' N = ' + num(F, 1) + ' kN.']);
  });
