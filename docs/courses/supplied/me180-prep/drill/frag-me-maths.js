  // ======================================================================= ME180 maths
  // Lesson 1: logarithms.
  skill('me-maths', 'me-log-form', 'Logs and index form', { calc: true, keys: [MINUS], hint: rule('The log to base b of N is the power that turns b into N: log to base b of N = x means b^{x} = N. To solve b^{x} = N, take logs of both sides: x = log N ' + DIV + ' log b.') }, function (L, R) {
    var lg = function (b) { return 'log' + String(b).split('').map(function (d) { return '₀₁₂₃₄₅₆₇₈₉'.charAt(+d); }).join(''); };
    var b, k, N, d, x;
    if (L === 1) {
      b = R.pick([2, 3, 4, 5, 10]); k = R.int(2, { 2: 6, 3: 4, 4: 4, 5: 3, 10: 5 }[b]); N = Math.pow(b, k);
      if (R.bool()) return number('Work out ' + lg(b) + ' ' + N + '.', k, { v: 'eval', g: { b: b, N: N } },
        ['Write it in index form: ' + b + '^{x} = ' + N + '.', b + '^{' + k + '} = ' + N + ', so ' + lg(b) + ' ' + N + ' = ' + k + '.']);
      return number('Solve ' + b + '^{x} = ' + N + '.', k, { v: 'eval', g: { b: b, N: N } },
        ['In log form: x = ' + lg(b) + ' ' + N + '.', b + '^{' + k + '} = ' + N + ', so x = ' + k + '.']);
    }
    if (L === 2) {
      var w = R.int(1, 3);
      if (w === 1) {
        b = R.pick([2, 3, 4, 5, 6, 10]); k = R.int(2, b <= 3 ? 5 : 3); N = Math.pow(b, k);
        return number(lg(b) + ' x = ' + k + '. Find x.', N, { v: 'find-x', g: { b: b, k: k } },
          ['Write it in index form: x = ' + b + '^{' + k + '}.', b + '^{' + k + '} = ' + N + ', so x = ' + N + '.']);
      }
      if (w === 2) {
        b = R.pick([2, 3, 5, 10]); k = R.int(1, b === 2 ? 5 : 3); d = Math.pow(b, k);
        return number('Work out ' + lg(b) + ' 1/' + d + '.', -k, { v: 'eval', g: { b: b, N: 1 / d } },
          ['1/' + d + ' = 1 ' + DIV + ' ' + b + '^{' + k + '} = ' + b + '^{' + MINUS + k + '}.', 'So ' + lg(b) + ' 1/' + d + ' = ' + num(-k) + '.']);
      }
      var r, p, q;
      do { r = R.pick([2, 3, 5, 10]); p = R.pick([2, 4]); q = R.int(1, 9); } while (q % p === 0 || Math.pow(r, p) > 100 || Math.pow(r, q) > 1000);
      b = Math.pow(r, p); N = Math.pow(r, q);
      return number('Work out ' + lg(b) + ' ' + N + '.', q / p, { v: 'eval', g: { b: b, N: N } },
        ['Write both as powers of ' + r + ': ' + b + ' = ' + r + '^{' + p + '} and ' + N + ' = ' + r + '^{' + q + '}.',
          'So ' + r + '^{' + p + 'x} = ' + r + '^{' + q + '}, which means ' + p + 'x = ' + q + '.', 'x = ' + q + ' ' + DIV + ' ' + p + ' = ' + num(q / p) + '.']);
    }
    if (R.int(1, 3) === 1) {
      k = R.pick([2, 3, 4, 0.5, 0.2]); N = R.int(3, 400); x = Math.log(N) / k;
      return number('Solve e^{' + num(k) + 'x} = ' + N + '.' + dpNote(3), x, { dp: 3, v: 'solve-e', g: { k: k, N: N } },
        ['Take natural logs of both sides: ' + num(k) + 'x = ln ' + N + '.', 'ln ' + N + ' = ' + num(Math.log(N), 4) + '.', 'x = ' + num(Math.log(N), 4) + ' ' + DIV + ' ' + num(k) + ' = ' + num(x, 3) + '.']);
    }
    var a = R.pick([1.2, 1.5, 2, 3, 4, 5, 6, 7]), ln = 0, la;
    k = R.int(1, 3); N = R.int(5, 900); ln = Math.log10(N); la = Math.log10(a); x = ln / (k * la);
    var kx = (k === 1 ? '' : k) + 'x';
    return number('Solve ' + num(a) + '^{' + kx + '} = ' + N + '.' + dpNote(3), x, { dp: 3, v: 'solve', g: { a: a, k: k, N: N } },
      ['Take logs of both sides: ' + kx + ' log ' + num(a) + ' = log ' + N + '.', 'log ' + N + ' = ' + num(ln, 4) + ' and log ' + num(a) + ' = ' + num(la, 4) + '.',
        'x = ' + num(ln, 4) + ' ' + DIV + ' ' + (k === 1 ? num(la, 4) : '(' + k + ' ' + TIMES + ' ' + num(la, 4) + ')') + ' = ' + num(x, 3) + '.']);
  });
  skill('me-maths', 'me-log-laws', 'The laws of logarithms', { keys: [MINUS], hint: rule('Adding logs multiplies: log A + log B = log AB. Subtracting divides: log A ' + MINUS + ' log B = log (A ' + DIV + ' B). A number in front is a power: n log A = log A^{n}.') }, function (L, R) {
    var lg = function (base) { return 'log' + String(base).split('').map(function (d) { return '₀₁₂₃₄₅₆₇₈₉'.charAt(+d); }).join(''); };
    var isPow = function (A, base) { while (A % base === 0) A /= base; return A === 1; };
    var b, k, T, terms, i, j, ok = false, tries = 0, neg = false, A, B, C, n, An;
    var show = function (t, first) { return (first ? '' : t[2] < 0 ? ' ' + MINUS + ' ' : ' + ') + (t[0] === 1 ? '' : t[0] === 0.5 ? '½ ' : t[0] + ' ') + lg(b) + ' ' + t[1]; };
    if (L === 1) {
      if (R.bool()) {
        var divs;
        do {
          b = R.pick([6, 10, 12]); k = b === 12 ? 2 : R.int(2, 3); T = Math.pow(b, k); divs = [];
          for (i = 2; i <= T / 2; i++) if (T % i === 0 && !isPow(i, b) && !isPow(T / i, b)) divs.push(i);
        } while (!divs.length);
        A = R.pick(divs); terms = [[1, A, 1], [1, T / A, 1]];
      } else {
        var m;
        do { b = R.pick([2, 3, 5, 10]); k = R.int(1, b === 2 ? 4 : 2); T = Math.pow(b, k); m = R.int(2, 9); } while (isPow(m, b) || T * m > 2000);
        terms = [[1, T * m, 1], [1, m, -1]];
      }
    } else if (L === 2) {
      while (!ok && tries++ < 600) {
        b = R.pick([2, 3, 5, 6, 10]); k = R.int(1, b <= 3 ? 4 : 3); T = Math.pow(b, k);
        var w = R.int(1, 3); n = R.int(2, 3); A = R.int(2, 9);
        if (w === 1) { B = T / Math.pow(A, n); terms = [[n, A, 1], [1, B, 1]]; ok = B >= 2 && B % 1 === 0 && !isPow(A, b); }
        else if (w === 2) { A = R.int(2, 40); B = R.int(2, 40); C = A * B / T; terms = [[1, A, 1], [1, B, 1], [1, C, -1]]; ok = C >= 2 && C % 1 === 0 && A !== B && C !== A && C !== B; }
        else { C = Math.pow(A, n) / T; terms = [[n, A, 1], [1, C, -1]]; ok = C >= 2 && C % 1 === 0 && !isPow(A, b); }
      }
      if (!ok) { b = 10; k = 2; T = 100; terms = [[2, 5, 1], [1, 4, 1]]; }
    } else {
      neg = R.int(1, 4) === 1;
      while (!ok && tries++ < 800) {
        b = R.pick([2, 3, 5, 6, 10]); k = R.int(1, b <= 3 ? 3 : 2); T = Math.pow(b, k);
        n = R.pick([2, 3, 0.5]); B = R.int(2, 30);
        if (n === 0.5) { An = R.int(2, 9); A = An * An; } else { A = R.int(2, 9); An = Math.pow(A, n); }
        C = neg ? An * B * T : An * B / T;
        terms = [[n, A, 1], [1, B, 1], [1, C, -1]];
        ok = C % 1 === 0 && C >= 2 && C <= 5000 && C !== B && C !== A && B !== A && B !== An && !isPow(An, b) && !isPow(B, b);
      }
      if (!ok) { b = 10; k = 2; T = 100; neg = false; terms = [[2, 6, 1], [1, 25, 1], [1, 9, -1]]; }
    }
    // The working: powers first, then each log joined on in turn.
    var vals = terms.map(function (t) { return t[0] === 0.5 ? Math.round(Math.sqrt(t[1])) : Math.pow(t[1], t[0]); }), steps = [];
    terms.forEach(function (t, at) {
      if (t[0] !== 1) steps.push('A number in front is a power: ' + show(t, true) + ' = ' + lg(b) + ' ' + t[1] + '^{' + (t[0] === 0.5 ? '1/2' : t[0]) + '} = ' + lg(b) + ' ' + vals[at] + '.');
    });
    var P = vals[0];
    for (j = 1; j < terms.length; j++) {
      if (terms[j][2] > 0) { steps.push('Adding logs multiplies: ' + lg(b) + ' ' + P + ' + ' + lg(b) + ' ' + vals[j] + ' = ' + lg(b) + ' ' + (P * vals[j]) + '.'); P *= vals[j]; }
      else { steps.push('Subtracting divides: ' + lg(b) + ' ' + P + ' ' + MINUS + ' ' + lg(b) + ' ' + vals[j] + ' = ' + lg(b) + ' ' + (P % vals[j] === 0 ? P / vals[j] : '1/' + (vals[j] / P)) + '.'); P = P / vals[j]; }
    }
    steps.push(neg ? '1/' + T + ' = ' + b + '^{' + MINUS + k + '}, so the answer is ' + num(-k) + '.' : b + '^{' + k + '} = ' + T + ', so the answer is ' + k + '.');
    return number('Use the laws of logs to work out ' + terms.map(function (t, at) { return show(t, at === 0); }).join('') + '.', neg ? -k : k, { v: 'laws', g: { b: b, terms: terms } }, steps);
  });

  // Lesson 2: circles, triangles and solids.
  skill('me-maths', 'me-arc', 'Arc length and sector area', { calc: true, hint: formula('s = r' + THETA + '.  A = ½r²' + THETA + '.  ' + THETA + ' in radians = degrees ' + TIMES + ' ' + PI + ' ' + DIV + ' 180') }, function (L, R) {
    var r, th, deg, s, A;
    if (L === 1) {
      r = R.int(4, 30) * 10; th = R.int(2, 30) / 10;
      if (R.bool()) {
        s = r * th;
        return number('A pulley of radius ' + r + ' mm turns through ' + num(th) + ' rad. How far does a point on its rim move?' + dpNote(1), s, { dp: 1, unit: 'mm', v: 's', g: { r: r, th: th } },
          ['Arc length is the radius times the angle in radians: s = r' + THETA + '.', 's = ' + r + ' ' + TIMES + ' ' + num(th) + ' = ' + num(s, 1) + ' mm.']);
      }
      A = 0.5 * r * r * th;
      return number('A sector of a circle has a radius of ' + r + ' mm and an angle of ' + num(th) + ' rad. Find its area.' + dpNote(1), A, { dp: 1, unit: 'mm²', v: 'A', g: { r: r, th: th } },
        ['Sector area is A = ½r²' + THETA + ', with ' + THETA + ' in radians.', 'A = ½ ' + TIMES + ' ' + r + '² ' + TIMES + ' ' + num(th) + ' = ' + num(A, 1) + ' mm².']);
    }
    if (L === 2) {
      deg = R.int(3, 60) * 5; th = rad(deg);
      var turn = 'Turn the angle into radians: ' + deg + ' ' + TIMES + ' ' + PI + ' ' + DIV + ' 180 = ' + num(th, 4) + ' rad.';
      if (R.bool()) {
        r = R.int(4, 30); s = r * th;
        return number('A crane jib ' + r + ' m long swings through ' + deg + DEG + '. How far does its tip travel?' + dpNote(2), s, { dp: 2, unit: 'm', v: 's', g: { r: r, th: th } },
          [turn, 's = r' + THETA + ' = ' + r + ' ' + TIMES + ' ' + num(th, 4) + ' = ' + num(s, 2) + ' m.']);
      }
      r = R.int(5, 40) * 10; A = 0.5 * r * r * th;
      return number('A steel plate is cut as a sector of radius ' + r + ' mm with an angle of ' + deg + DEG + '. Find its area.' + dpNote(1), A, { dp: 1, unit: 'mm²', v: 'A', g: { r: r, th: th } },
        [turn, 'A = ½r²' + THETA + ' = ½ ' + TIMES + ' ' + r + '² ' + TIMES + ' ' + num(th, 4) + ' = ' + num(A, 1) + ' mm².']);
    }
    if (R.bool()) {
      r = R.int(5, 30) * 10; s = R.int(Math.round(r * 0.3), Math.round(r * 3)); th = s / r; A = 0.5 * r * r * th;
      return number('A sector-shaped plate has a radius of ' + r + ' mm and a curved edge ' + s + ' mm long. Find its area.' + dpNote(1), A, { dp: 1, unit: 'mm²', v: 'A-s', g: { r: r, s: s } },
        ['Find the angle from s = r' + THETA + ': ' + THETA + ' = s ' + DIV + ' r = ' + s + ' ' + DIV + ' ' + r + ' = ' + num(th, 4) + ' rad.',
          'A = ½r²' + THETA + ' = ½ ' + TIMES + ' ' + r + '² ' + TIMES + ' ' + num(th, 4) + ' = ' + num(A, 1) + ' mm².']);
    }
    deg = R.int(6, 54) * 5; th = rad(deg); A = R.int(20, 400) * 100; r = Math.sqrt(2 * A / th);
    return number('A sector with an angle of ' + deg + DEG + ' has an area of ' + A + ' mm². Find its radius.' + dpNote(1), r, { dp: 1, unit: 'mm', v: 'r-A', g: { A: A, th: th } },
      ['Turn the angle into radians: ' + deg + ' ' + TIMES + ' ' + PI + ' ' + DIV + ' 180 = ' + num(th, 4) + ' rad.',
        'Rearrange A = ½r²' + THETA + ': r² = 2A ' + DIV + ' ' + THETA + ' = ' + (2 * A) + ' ' + DIV + ' ' + num(th, 4) + ' = ' + num(r * r, 1) + '.', 'r = ' + ROOT + num(r * r, 1) + ' = ' + num(r, 1) + ' mm.']);
  });
  skill('me-maths', 'me-wheel', 'A turning wheel', { calc: true, hint: formula('one turn rolls ' + PI + 'd.  turns = distance ' + DIV + ' ' + PI + 'd.  ω = v ' + DIV + ' r, in rad/s') }, function (L, R) {
    var d = R.int(40, 90) * 10, dm = d / 1000, r = dm / 2, c = Math.PI * dm, v, value;
    var once = 'One turn rolls the circumference: ' + PI + 'd = ' + PI + ' ' + TIMES + ' ' + num(dm) + ' = ' + num(c, 4) + ' m.';
    if (L === 1) {
      if (R.bool()) return number('A road wheel has a diameter of ' + d + ' mm. How far does it roll in one turn, in metres?' + dpNote(3), c, { dp: 3, unit: 'm', v: 'circ', g: { d: dm } },
        [d + ' mm = ' + num(dm) + ' m.', 'One turn rolls the circumference: ' + PI + 'd = ' + PI + ' ' + TIMES + ' ' + num(dm) + ' = ' + num(c, 3) + ' m.']);
      v = R.int(2, 20) / 10; d = R.int(20, 80) * 10; r = d / 2000; value = v / r;
      return number('A winch drum of diameter ' + d + ' mm hauls in a cable at ' + num(v) + ' m/s. Find the angular velocity of the drum.' + dpNote(2), value, { dp: 2, unit: 'rad/s', v: 'omega', g: { v: v, r: r } },
        ['The radius is half the diameter: ' + num(d / 2) + ' mm, which is ' + num(r) + ' m.', 'ω = v ' + DIV + ' r = ' + num(v) + ' ' + DIV + ' ' + num(r) + ' = ' + num(value, 2) + ' rad/s.']);
    }
    if (L === 2) {
      if (R.bool()) {
        var km = R.pick([0.5, 1, 1, 2, 2.5, 5]); value = km * 1000 / c;
        return number('A wheel of diameter ' + d + ' mm rolls ' + num(km) + ' km. How many turns does it make?' + dpNote(1), value, { dp: 1, unit: 'rev', v: 'revs', g: { d: dm, dist: km * 1000 } },
          [once, num(km) + ' km = ' + num(km * 1000) + ' m.', 'Turns = ' + num(km * 1000) + ' ' + DIV + ' ' + num(c, 4) + ' = ' + num(value, 1) + '.']);
      }
      v = R.int(20, 300) / 10; value = v / c;
      return number('A wheel of diameter ' + d + ' mm rolls along at ' + num(v) + ' m/s. How many turns does it make each second?' + dpNote(2), value, { dp: 2, unit: 'rev/s', v: 'revps', g: { d: dm, v: v } },
        [once, 'Turns each second = ' + num(v) + ' ' + DIV + ' ' + num(c, 4) + ' = ' + num(value, 2) + ' rev/s.']);
    }
    var kmh = R.int(10, 110); v = kmh / 3.6;
    var said = 'A vehicle travels at ' + kmh + ' km/h on wheels of diameter ' + d + ' mm.', first = [kmh + ' km/h = ' + kmh + ' ' + DIV + ' 3.6 = ' + num(v, 4) + ' m/s.'];
    if (R.bool()) {
      value = v / r;
      return number(said + ' Find the angular velocity of a wheel.' + dpNote(1), value, { dp: 1, unit: 'rad/s', v: 'kmh-omega', g: { kmh: kmh, d: dm } },
        first.concat(['The radius is half the diameter: ' + num(r) + ' m.', 'ω = v ' + DIV + ' r = ' + num(v, 4) + ' ' + DIV + ' ' + num(r) + ' = ' + num(value, 1) + ' rad/s.']));
    }
    value = v / c * 60;
    return number(said + ' How many turns does a wheel make each minute?' + dpNote(1), value, { dp: 1, unit: 'rev/min', v: 'kmh-rpm', g: { kmh: kmh, d: dm } },
      first.concat([once, 'Turns each second = ' + num(v, 4) + ' ' + DIV + ' ' + num(c, 4) + ' = ' + num(v / c, 4) + '.', 'Times 60 gives ' + num(value, 1) + ' rev/min.']));
  });
  skill('me-maths', 'me-sine-rule', 'The sine rule', { calc: true, hint: formula('a ' + DIV + ' sin A = b ' + DIV + ' sin B = c ' + DIV + ' sin C, where each side is named after the angle opposite it') }, function (L, R) {
    var u = R.pick(['m', 'mm', 'm']), A, B, C, a, b, sA, sB, sC, value;
    var len = function () { return u === 'mm' ? R.int(40, 400) : R.int(30, 400) / 10; };
    var shorter = function () { do { A = R.int(25, 115); a = len(); b = round(a * R.int(35, 90) / 100, u === 'mm' ? 0 : 1); sA = Math.sin(rad(A)); sB = b * sA / a; B = Math.asin(sB) * 180 / Math.PI; } while (b >= a || b <= 0 || 180 - A - B < 10); };
    if (L === 1) {
      do { A = R.int(20, 110); B = R.int(20, 110); } while (A + B > 160 || A === B);
      a = len(); sA = Math.sin(rad(A)); sB = Math.sin(rad(B)); value = a * sB / sA;
      return number('In triangle ABC, angle A = ' + A + DEG + ', angle B = ' + B + DEG + ' and side a = ' + num(a) + ' ' + u + '. Find side b.' + dpNote(2), value, { dp: 2, unit: u, v: 'side', g: { A: A, B: B, a: a } },
        ['Side b faces angle B and side a faces angle A, so b ' + DIV + ' sin B = a ' + DIV + ' sin A.',
          'b = a sin B ' + DIV + ' sin A = ' + num(a) + ' ' + TIMES + ' ' + num(sB, 4) + ' ' + DIV + ' ' + num(sA, 4) + ' = ' + num(value, 2) + ' ' + u + '.']);
    }
    if (L === 2) {
      if (R.bool()) {
        do { A = R.int(20, 110); B = R.int(20, 110); C = 180 - A - B; } while (C < 15);
        a = len(); sA = Math.sin(rad(A)); sC = Math.sin(rad(C)); value = a * sC / sA;
        return number('In triangle ABC, angle A = ' + A + DEG + ', angle B = ' + B + DEG + ' and side a = ' + num(a) + ' ' + u + '. Find side c.' + dpNote(2), value, { dp: 2, unit: u, v: 'side3', g: { A: A, B: B, a: a } },
          ['The angles add up to 180' + DEG + ', so C = 180' + DEG + ' ' + MINUS + ' ' + A + DEG + ' ' + MINUS + ' ' + B + DEG + ' = ' + C + DEG + '.',
            'Side c faces angle C, so c ' + DIV + ' sin C = a ' + DIV + ' sin A.', 'c = a sin C ' + DIV + ' sin A = ' + num(a) + ' ' + TIMES + ' ' + num(sC, 4) + ' ' + DIV + ' ' + num(sA, 4) + ' = ' + num(value, 2) + ' ' + u + '.']);
      }
      shorter(); value = B;
      return number('In triangle ABC, side a = ' + num(a) + ' ' + u + ', side b = ' + num(b) + ' ' + u + ' and angle A = ' + A + DEG + '. Find angle B.' + dpNote(1), value, { dp: 1, unit: DEG, v: 'angle', g: { a: a, b: b, A: A } },
        ['sin B ' + DIV + ' b = sin A ' + DIV + ' a, so sin B = b sin A ' + DIV + ' a.', 'sin B = ' + num(b) + ' ' + TIMES + ' ' + num(sA, 4) + ' ' + DIV + ' ' + num(a) + ' = ' + num(sB, 4) + '.',
          'Side b is shorter than side a, so B is smaller than A and cannot be obtuse: B = sin^{' + MINUS + '1} ' + num(sB, 4) + ' = ' + num(value, 1) + DEG + '.']);
    }
    shorter(); C = 180 - A - B; sC = Math.sin(rad(C)); value = a * sC / sA;
    return number('A triangular steel frame ABC has side a = ' + num(a) + ' ' + u + ', side b = ' + num(b) + ' ' + u + ' and angle A = ' + A + DEG + '. Find the third side, c.' + dpNote(2), value, { dp: 2, unit: u, v: 'full', g: { a: a, b: b, A: A } },
      ['Find B first: sin B = b sin A ' + DIV + ' a = ' + num(b) + ' ' + TIMES + ' ' + num(sA, 4) + ' ' + DIV + ' ' + num(a) + ' = ' + num(sB, 4) + ', so B = ' + num(B, 2) + DEG + '.',
        'The angles add up to 180' + DEG + ': C = 180' + DEG + ' ' + MINUS + ' ' + A + DEG + ' ' + MINUS + ' ' + num(B, 2) + DEG + ' = ' + num(C, 2) + DEG + '.',
        'c = a sin C ' + DIV + ' sin A = ' + num(a) + ' ' + TIMES + ' ' + num(sC, 4) + ' ' + DIV + ' ' + num(sA, 4) + ' = ' + num(value, 2) + ' ' + u + '.']);
  });
  skill('me-maths', 'me-cos-rule', 'The cosine rule', { calc: true, hint: formula('a² = b² + c² ' + MINUS + ' 2bc cos A.  cos A = (b² + c² ' + MINUS + ' a²) ' + DIV + ' 2bc') }, function (L, R) {
    var u = R.pick(['m', 'mm', 'cm']), a, b, c, A, cA, a2, value;
    if (L === 1) {
      b = R.int(3, 40); c = R.int(3, 40); A = R.int(20, 150); cA = Math.cos(rad(A)); a2 = b * b + c * c - 2 * b * c * cA; value = Math.sqrt(a2);
      var lines = ['a² = b² + c² ' + MINUS + ' 2bc cos A = ' + (b * b) + ' + ' + (c * c) + ' ' + MINUS + ' 2 ' + TIMES + ' ' + b + ' ' + TIMES + ' ' + c + ' ' + TIMES + ' ' + br(cA, 4) + ' = ' + num(a2, 2) + '.',
        'a = ' + ROOT + num(a2, 2) + ' = ' + num(value, 2) + ' ' + u + '.'];
      if (A > 90) lines.unshift('A is obtuse, so cos A is negative and the last term adds on.');
      return number('In triangle ABC, side b = ' + b + ' ' + u + ', side c = ' + c + ' ' + u + ' and the angle between them, A, is ' + A + DEG + '. Find side a.' + dpNote(2), value, { dp: 2, unit: u, v: 'side', g: { b: b, c: c, A: A } }, lines);
    }
    if (L === 2) {
      do { a = R.int(4, 40); b = R.int(4, 40); c = R.int(4, 40); } while (a >= b + c - 1 || b >= a + c - 1 || c >= a + b - 1);
      cA = (b * b + c * c - a * a) / (2 * b * c); value = Math.acos(cA) * 180 / Math.PI;
      return number('A triangle has sides a = ' + a + ' ' + u + ', b = ' + b + ' ' + u + ' and c = ' + c + ' ' + u + '. Find angle A, the angle opposite side a.' + dpNote(1), value, { dp: 1, unit: DEG, v: 'angle', g: { a: a, b: b, c: c } },
        ['cos A = (b² + c² ' + MINUS + ' a²) ' + DIV + ' 2bc = (' + (b * b) + ' + ' + (c * c) + ' ' + MINUS + ' ' + (a * a) + ') ' + DIV + ' ' + (2 * b * c) + ' = ' + num(cA, 4) + '.',
          (cA < 0 ? 'cos A is negative, so A is obtuse. ' : '') + 'A = cos^{' + MINUS + '1} ' + br(cA, 4) + ' = ' + num(value, 1) + DEG + '.']);
    }
    var volts = R.bool(), P = volts ? R.int(50, 250) : R.int(10, 80), Q = volts ? R.int(50, 250) : R.int(10, 80), askAngle = R.bool(), phi = askAngle ? R.int(15, 90) : R.int(15, 150);
    var inner = 180 - phi, cI = Math.cos(rad(inner)), R2 = P * P + Q * Q - 2 * P * Q * cI, Rs = Math.sqrt(R2), un = volts ? 'V' : 'kN';
    var said = volts ? 'Two alternating voltages of ' + P + ' V and ' + Q + ' V are added. The second leads the first by ' + phi + DEG + '.'
      : 'Two tugs pull a barge with forces of ' + P + ' kN and ' + Q + ' kN, with ' + phi + DEG + ' between their tow lines.';
    var steps = ['Draw the second arrow from the tip of the first. The angle between them inside the triangle is 180' + DEG + ' ' + MINUS + ' ' + phi + DEG + ' = ' + inner + DEG + '.',
      'R² = ' + P + '² + ' + Q + '² ' + MINUS + ' 2 ' + TIMES + ' ' + P + ' ' + TIMES + ' ' + Q + ' ' + TIMES + ' cos ' + inner + DEG + ' = ' + (P * P) + ' + ' + (Q * Q) + ' ' + MINUS + ' ' + (2 * P * Q) + ' ' + TIMES + ' ' + br(cI, 4) + ' = ' + num(R2, 1) + '.',
      'R = ' + ROOT + num(R2, 1) + ' = ' + num(Rs, askAngle ? 2 : 1) + ' ' + un + '.'];
    if (!askAngle) return number(said + ' Find the size of ' + (volts ? 'their sum.' : 'the resultant force.') + dpNote(1), Rs, { dp: 1, unit: un, v: 'res', g: { P: P, Q: Q, phi: phi } }, steps);
    var sI = Math.sin(rad(inner)), sa = Q * sI / Rs, alpha = Math.atan2(Q * Math.sin(rad(phi)), P + Q * Math.cos(rad(phi))) * 180 / Math.PI;
    steps.push('Then the sine rule: sin α ' + DIV + ' ' + Q + ' = sin ' + inner + DEG + ' ' + DIV + ' R, so sin α = ' + Q + ' ' + TIMES + ' ' + num(sI, 4) + ' ' + DIV + ' ' + num(Rs, 2) + ' = ' + num(sa, 4) + '.',
      'α = sin^{' + MINUS + '1} ' + num(sa, 4) + ' = ' + num(alpha, 1) + DEG + '.');
    return number(said + ' Find the angle between ' + (volts ? 'their sum and the ' + P + ' V voltage' : 'the resultant and the ' + P + ' kN force') + '.' + dpNote(1), alpha, { dp: 1, unit: DEG, v: 'res-angle', g: { P: P, Q: Q, phi: phi } }, steps);
  });
  skill('me-maths', 'me-solids', 'Volume and surface area of solids', { calc: true, hint: formula('Bar: V = lwh, A = 2(lw + lh + wh).  Cylinder: V = ' + PI + 'r²h, A = 2' + PI + 'r² + 2' + PI + 'rh.  Sphere: V = 4/3 ' + PI + 'r³, A = 4' + PI + 'r²') }, function (L, R) {
    var shape = R.pick(['bar', 'cyl', 'ball']), l, w, h, r, d, value, ends, side;
    if (L === 1) {
      if (shape === 'bar') {
        l = R.int(10, 60); w = R.int(2, 12); h = R.int(2, 12); value = l * w * h;
        return number('A steel bar measures ' + l + ' cm by ' + w + ' cm by ' + h + ' cm. Find its volume.', value, { unit: 'cm³', v: 'bar-V', g: { l: l, w: w, h: h } },
          ['V = lwh = ' + l + ' ' + TIMES + ' ' + w + ' ' + TIMES + ' ' + h + ' = ' + num(value) + ' cm³.']);
      }
      if (shape === 'cyl') {
        r = R.int(2, 15); h = R.int(5, 60); value = Math.PI * r * r * h;
        return number('A cylinder has a radius of ' + r + ' cm and a height of ' + h + ' cm. Find its volume.' + dpNote(1), value, { dp: 1, unit: 'cm³', v: 'cyl-V', g: { r: r, h: h } },
          ['V = ' + PI + 'r²h = ' + PI + ' ' + TIMES + ' ' + r + '² ' + TIMES + ' ' + h + ' = ' + num(value, 1) + ' cm³.']);
      }
      r = R.int(5, 40);
      if (R.bool()) {
        value = 4 * Math.PI * r * r;
        return number('A steel ball has a radius of ' + r + ' mm. Find its surface area.' + dpNote(1), value, { dp: 1, unit: 'mm²', v: 'ball-A', g: { r: r } },
          ['A = 4' + PI + 'r² = 4 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + r + '² = ' + num(value, 1) + ' mm².']);
      }
      value = 4 / 3 * Math.PI * r * r * r;
      return number('A steel ball has a radius of ' + r + ' mm. Find its volume.' + dpNote(1), value, { dp: 1, unit: 'mm³', v: 'ball-V', g: { r: r } },
        ['V = 4/3 ' + PI + 'r³ = 4 ' + DIV + ' 3 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + r + '³ = ' + num(value, 1) + ' mm³.']);
    }
    if (L === 2) {
      if (shape === 'bar') {
        l = R.int(10, 60); w = R.int(2, 12); h = R.int(2, 12); value = 2 * (l * w + l * h + w * h);
        return number('A steel bar measures ' + l + ' cm by ' + w + ' cm by ' + h + ' cm. Find its total surface area.', value, { unit: 'cm²', v: 'bar-A', g: { l: l, w: w, h: h } },
          ['The faces come in pairs: lw = ' + (l * w) + ', lh = ' + (l * h) + ' and wh = ' + (w * h) + '.', 'A = 2 ' + TIMES + ' (' + (l * w) + ' + ' + (l * h) + ' + ' + (w * h) + ') = ' + num(value) + ' cm².']);
      }
      if (shape === 'cyl') {
        d = R.int(10, 50) * 2; l = R.int(10, 80) * 10; r = d / 2; ends = 2 * Math.PI * r * r; side = 2 * Math.PI * r * l; value = ends + side;
        return number('A shaft has a diameter of ' + d + ' mm and a length of ' + l + ' mm. Find its total surface area, ends included.' + dpNote(1), value, { dp: 1, unit: 'mm²', v: 'cyl-A', g: { r: r, h: l } },
          ['The radius is half the diameter: ' + r + ' mm.', 'The two ends: 2' + PI + 'r² = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + r + '² = ' + num(ends, 2) + ' mm².',
            'The curved side: 2' + PI + 'rh = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + r + ' ' + TIMES + ' ' + l + ' = ' + num(side, 2) + ' mm².', 'A = ' + num(ends, 2) + ' + ' + num(side, 2) + ' = ' + num(value, 1) + ' mm².']);
      }
      d = R.int(5, 60) * 2; r = d / 2; value = 4 / 3 * Math.PI * r * r * r;
      return number('A ball bearing has a diameter of ' + d + ' mm. Find its volume.' + dpNote(1), value, { dp: 1, unit: 'mm³', v: 'ball-V', g: { r: r } },
        ['The radius is half the diameter: ' + r + ' mm.', 'V = 4/3 ' + PI + 'r³ = 4 ' + DIV + ' 3 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + r + '³ = ' + num(value, 1) + ' mm³.']);
    }
    var mat = R.pick([['steel', 7850], ['aluminium', 2700], ['brass', 8500]]), V, said, lines;
    if (shape === 'bar') {
      l = R.int(20, 100) * 10; w = R.int(2, 10) * 10; h = R.int(2, 10) * 10; V = l * w * h / 1e9;
      said = (mat[0] === 'aluminium' ? 'An ' : 'A ') + mat[0] + ' bar measures ' + l + ' mm by ' + w + ' mm by ' + h + ' mm.';
      lines = ['In metres it is ' + num(l / 1000) + ' m by ' + num(w / 1000) + ' m by ' + num(h / 1000) + ' m.', 'V = lwh = ' + num(l / 1000) + ' ' + TIMES + ' ' + num(w / 1000) + ' ' + TIMES + ' ' + num(h / 1000) + ' = ' + num(V, 7) + ' m³.'];
    } else if (shape === 'cyl') {
      d = R.int(2, 12) * 10; l = R.int(20, 150) * 10; r = d / 2000; V = Math.PI * r * r * l / 1000;
      said = (mat[0] === 'aluminium' ? 'An ' : 'A ') + mat[0] + ' shaft has a diameter of ' + d + ' mm and a length of ' + l + ' mm.';
      lines = ['In metres the radius is ' + num(r) + ' m and the length ' + num(l / 1000) + ' m.', 'V = ' + PI + 'r²h = ' + PI + ' ' + TIMES + ' ' + num(r) + '² ' + TIMES + ' ' + num(l / 1000) + ' = ' + num(V, 7) + ' m³.'];
    } else {
      d = R.int(5, 20) * 10; r = d / 2000; V = 4 / 3 * Math.PI * r * r * r;
      said = (mat[0] === 'aluminium' ? 'An ' : 'A ') + mat[0] + ' ball has a diameter of ' + d + ' mm.';
      lines = ['In metres the radius is ' + num(r) + ' m.', 'V = 4/3 ' + PI + 'r³ = 4 ' + DIV + ' 3 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + num(r) + '³ = ' + num(V, 7) + ' m³.'];
    }
    value = V * mat[1];
    var dp = value < 10 ? 3 : 2;
    return number(said + ' Taking ' + mat[0] + ' as ' + mat[1] + ' kg/m³, find its mass.' + dpNote(dp), value, { dp: dp, unit: 'kg', v: shape + '-m', g: { shape: shape, V: V, rho: mat[1], l: l, w: w, h: h, d: d } },
      lines.concat(['Mass = density ' + TIMES + ' volume = ' + mat[1] + ' ' + TIMES + ' ' + num(V, 7) + ' = ' + num(value, dp) + ' kg.']));
  });

  // Lesson 3: statistics, on batches of castings weighed in the works.
  skill('me-maths', 'me-mean-grp', 'The mean of a frequency table', { calc: true, hint: formula('mean = total of (value ' + TIMES + ' count) ' + DIV + ' total count.  For groups, use the middle of each group as its value') }, function (L, R) {
    var table = function (nv, n) {
      var pk = R.int(1, nv - 2), fs = [], wt = [], tot = 0, i, j;
      for (i = 0; i < nv; i++) { fs.push(1); wt.push(Math.max(0.4, 3 - Math.abs(i - pk) + R.int(0, 2) / 2)); tot += wt[i]; }
      for (j = nv; j < n; j++) { var t = R.int(0, 9999) / 10000 * tot, s = 0; for (i = 0; i < nv - 1; i++) { s += wt[i]; if (t < s) break; } fs[i]++; }
      return fs;
    };
    var nv = L === 1 ? 4 : 6, n = L === 1 ? R.int(8, 20) : L === 2 ? R.pick([20, 24, 25, 30, 40]) : R.int(30, 60), fs = table(nv, n), xs = [], labels = [], i;
    var lo = R.int(80, 90), wd = R.pick([3, 5]), glo = R.int(14, 18) * 5;
    for (i = 0; i < nv; i++) {
      if (L < 3) { xs.push(lo + i); labels.push((lo + i) + ' kg: ' + fs[i]); }
      else { xs.push(glo + i * wd + (wd - 1) / 2); labels.push((glo + i * wd) + ' to ' + (glo + i * wd + wd - 1) + ' kg: ' + fs[i]); }
    }
    var fx = xs.map(function (x, j) { return x * fs[j]; }), sfx = fx.reduce(function (s, x) { return s + x; }, 0), value = sfx / n;
    var q = (L < 3 ? 'A batch of ' + n + ' castings is weighed. Mass and number of castings: ' : 'A batch of ' + n + ' steel billets is weighed and grouped. Mass and number of billets: ') + andList(labels) + '.'
      + (L < 3 ? ' Find the mean mass.' : ' Estimate the mean mass.') + dpNote(2);
    var steps = [];
    if (L === 3) steps.push('Use the middle of each group as its mass: ' + andList(xs.map(function (x) { return num(x) + ' kg'; })) + '.');
    steps.push('Multiply each mass by its count: ' + andList(xs.map(function (x, j) { return num(x) + ' ' + TIMES + ' ' + fs[j] + ' = ' + num(fx[j]); })) + '.',
      'Add them for the total mass: ' + num(sfx) + ' kg.', 'Add the counts: ' + fs.join(' + ') + ' = ' + n + '.', 'Mean = ' + num(sfx) + ' ' + DIV + ' ' + n + ' = ' + num(value, 2) + ' kg.');
    return number(q, value, { dp: 2, unit: 'kg', v: L === 3 ? 'grouped' : 'table', g: { xs: xs, fs: fs } }, steps);
  });
  skill('me-maths', 'me-median', 'The median from running totals', { hint: rule('Add the counts as you go down the table. The median is reading (n + 1) ' + DIV + ' 2, the lower quartile reading (n + 1) ' + DIV + ' 4 and the upper quartile reading 3(n + 1) ' + DIV + ' 4. The first running total to reach a reading gives its value.') }, function (L, R) {
    var table = function (nv, n) {
      var pk = R.int(1, nv - 2), fs = [], wt = [], tot = 0, i, j;
      for (i = 0; i < nv; i++) { fs.push(1); wt.push(Math.max(0.4, 3 - Math.abs(i - pk) + R.int(0, 2) / 2)); tot += wt[i]; }
      for (j = nv; j < n; j++) { var t = R.int(0, 9999) / 10000 * tot, s = 0; for (i = 0; i < nv - 1; i++) { s += wt[i]; if (t < s) break; } fs[i]++; }
      return fs;
    };
    var nv = L === 3 ? 6 : 5, n, fs, xs = [], cum = [], lo = R.int(80, 90), i, value;
    var at = function (pos) { for (var j = 0; j < nv; j++) if (cum[j] >= pos) return xs[j]; return xs[nv - 1]; };
    var q1, q3, X, Y;
    for (;;) {
      n = L === 1 ? R.int(4, 12) * 2 + 1 : L === 2 ? R.int(5, 15) * 2 : R.int(4, 10) * 4 + 3;
      fs = table(nv, n); xs = []; cum = [];
      for (i = 0; i < nv; i++) { xs.push(lo + i); cum.push((i ? cum[i - 1] : 0) + fs[i]); }
      if (L < 3) break;
      q1 = (n + 1) / 4; q3 = 3 * (n + 1) / 4;
      if (at(q3) > at(q1)) break;
    }
    var q = 'A batch of ' + n + ' castings is weighed. Mass and number of castings: ' + andList(xs.map(function (x, j) { return x + ' kg: ' + fs[j]; })) + '.';
    var run = 'Running totals: ' + andList(xs.map(function (x, j) { return cum[j] + ' by ' + x + ' kg'; })) + '.';
    if (L === 1) {
      var m = (n + 1) / 2; value = at(m);
      return number(q + ' Find the median mass.', value, { unit: 'kg', v: 'median', g: { xs: xs, fs: fs } },
        [run, 'There are ' + n + ' castings, so the median is reading (' + n + ' + 1) ' + DIV + ' 2 = ' + m + '.', 'The running total first reaches ' + m + ' at ' + value + ' kg, so the median is ' + value + ' kg.']);
    }
    if (L === 2) {
      X = at(n / 2); Y = at(n / 2 + 1); value = (X + Y) / 2;
      return number(q + ' Find the median mass.', value, { unit: 'kg', v: 'median', g: { xs: xs, fs: fs } },
        [run, 'There are ' + n + ' castings, an even number, so the median is halfway between reading ' + (n / 2) + ' and reading ' + (n / 2 + 1) + '.',
          'Reading ' + (n / 2) + ' is ' + X + ' kg and reading ' + (n / 2 + 1) + ' is ' + Y + ' kg.', X === Y ? 'Both are ' + X + ' kg, so the median is ' + num(value) + ' kg.' : 'Median = (' + X + ' + ' + Y + ') ' + DIV + ' 2 = ' + num(value) + ' kg.']);
    }
    X = at(q1); Y = at(q3); value = Y - X;
    return number(q + ' Find the interquartile range.', value, { unit: 'kg', v: 'iqr', g: { xs: xs, fs: fs } },
      [run, 'There are ' + n + ' castings. The lower quartile is reading (' + n + ' + 1) ' + DIV + ' 4 = ' + q1 + ' and the upper quartile is reading 3 ' + TIMES + ' (' + n + ' + 1) ' + DIV + ' 4 = ' + q3 + '.',
        'Reading ' + q1 + ' is ' + X + ' kg and reading ' + q3 + ' is ' + Y + ' kg.', 'Interquartile range = ' + Y + ' ' + MINUS + ' ' + X + ' = ' + num(value) + ' kg.']);
  });
  skill('me-maths', 'me-skew', 'Pearson\'s skew', { calc: true, keys: [MINUS], hint: formula('skew = (mean ' + MINUS + ' mode) ' + DIV + ' standard deviation.  Positive: skewed to the right.  Negative: skewed to the left') }, function (L, R) {
    var mean, mode, s, xs = [], fs, n, i, value, steps = [];
    var dir = function (v) {
      return v > 0 ? 'It is positive: the mean sits above the mode, pulled up by a tail of heavier castings. The set is skewed to the right.'
        : 'It is negative: the mean sits below the mode, pulled down by a tail of lighter castings. The set is skewed to the left.';
    };
    if (L === 1) {
      do { mean = R.int(8000, 9500) / 100; mode = Math.round(mean) + R.pick([-2, -1, 1, 2]); } while (Math.abs(mean - mode) < 0.2);
      s = R.int(80, 300) / 100; value = (mean - mode) / s;
      return number('A batch of castings has a mean mass of ' + num(mean) + ' kg, a mode of ' + mode + ' kg and a standard deviation of ' + num(s) + ' kg. Find Pearson\'s coefficient of skewness.' + dpNote(2), value,
        { dp: 2, v: 'given', g: { mean: mean, mode: mode, s: s } },
        ['mean ' + MINUS + ' mode = ' + num(mean) + ' ' + MINUS + ' ' + mode + ' = ' + num(mean - mode) + ' kg.', 'Skew = ' + num(mean - mode) + ' ' + DIV + ' ' + num(s) + ' = ' + num(value, 2) + '.', dir(value)]);
    }
    var table = function (nv, total) {
      var pk = R.int(1, nv - 2), out = [], wt = [], tot = 0, j, k;
      for (j = 0; j < nv; j++) { out.push(1); wt.push(Math.max(0.4, 3 - Math.abs(j - pk) + R.int(0, 2) / 2)); tot += wt[j]; }
      for (k = nv; k < total; k++) { var t = R.int(0, 9999) / 10000 * tot, acc = 0; for (j = 0; j < nv - 1; j++) { acc += wt[j]; if (t < acc) break; } out[j]++; }
      return out;
    };
    var lo = R.int(80, 90), top, sfx;
    for (;;) {
      n = R.pick([20, 25, 50]); fs = table(6, n); xs = [];
      for (i = 0; i < 6; i++) xs.push(lo + i);
      top = Math.max.apply(null, fs);
      if (fs.filter(function (f) { return f === top; }).length !== 1) continue;
      mode = xs[fs.indexOf(top)];
      sfx = xs.reduce(function (acc, x, j) { return acc + x * fs[j]; }, 0); mean = sfx / n;
      if (Math.abs(mean - mode) >= 0.1) break;
    }
    var vr = xs.reduce(function (acc, x, j) { return acc + fs[j] * (x - mean) * (x - mean); }, 0) / n;
    s = round(Math.sqrt(vr), 2); value = (mean - mode) / s;
    var q = 'A batch of ' + n + ' castings is weighed. Mass and number of castings: ' + andList(xs.map(function (x, j) { return x + ' kg: ' + fs[j]; })) + '.';
    if (L === 2) q += ' Their mean mass is ' + num(mean) + ' kg and their standard deviation is ' + num(s) + ' kg.';
    else q += ' Their standard deviation is ' + num(s) + ' kg.';
    q += ' Find Pearson\'s coefficient of skewness.' + dpNote(2);
    steps.push('The mode is the mass with the most castings: ' + mode + ' kg, with ' + top + '.');
    if (L === 3) steps.push('Mean = total of (mass ' + TIMES + ' count) ' + DIV + ' count = ' + num(sfx) + ' ' + DIV + ' ' + n + ' = ' + num(mean) + ' kg.');
    steps.push('mean ' + MINUS + ' mode = ' + num(mean) + ' ' + MINUS + ' ' + mode + ' = ' + num(mean - mode) + ' kg.', 'Skew = ' + num(mean - mode) + ' ' + DIV + ' ' + num(s) + ' = ' + num(value, 2) + '.', dir(value));
    return number(q, value, { dp: 2, v: L === 2 ? 'mean-given' : 'table', g: { xs: xs, fs: fs, s: s } }, steps);
  });

  // Lesson 4: calculus.
  skill('me-maths', 'me-diff', 'Differentiating a polynomial', { keys: [MINUS], hint: rule('Multiply by the power, then take one off the power: the slope of at^{n} is nat^{n' + MINUS + '1}. A number on its own has no slope, so it goes.') }, function (L, R) {
    var tp = function (co, v) {
      return co.map(function (c, j) { var a = Math.abs(c[0]), body = c[1] === 0 ? num(a) : (a === 1 ? '' : num(a)) + v + (c[1] === 1 ? '' : '^{' + c[1] + '}');
        return (j === 0 ? (c[0] < 0 ? MINUS : '') : (c[0] < 0 ? ' ' + MINUS + ' ' : ' + ')) + body; }).join('');
    };
    var at = function (co, t) {
      return co.map(function (c, j) { var a = Math.abs(c[0]), body = c[1] === 0 ? num(a) : num(a) + ' ' + TIMES + ' ' + num(t) + (c[1] > 1 ? '^{' + c[1] + '}' : '');
        return (j === 0 ? (c[0] < 0 ? MINUS : '') : (c[0] < 0 ? ' ' + MINUS + ' ' : ' + ')) + body; }).join('');
    };
    var dif = function (co) { var o = co.filter(function (c) { return c[1] !== 0; }).map(function (c) { return [c[0] * c[1], c[1] - 1]; }); return o.length ? o : [[0, 0]]; };
    var C = R.pick([['s', 'metres', 'ds/dt', 'm/s', 'A body moves so that its displacement is', 'its velocity'],
      ['q', 'coulombs', 'dq/dt', 'A', 'The charge that has passed a point in a circuit is', 'the current'],
      ['v', 'volts', 'dv/dt', 'V/s', 'The voltage across a component is', 'how fast the voltage is changing'],
      ['θ', 'radians', 'dθ/dt', 'rad/s', 'A shaft has turned through an angle of', 'its angular velocity']]);
    var co, t, accel = false;
    if (L === 1) { co = [[R.int(1, 9), R.int(2, 4)]]; t = R.int(1, 5); }
    else if (L === 2) { co = [[R.int(1, 6), R.pick([2, 3])], [R.nz(-9, 9), 1], [R.int(-20, 20), 0]].filter(function (c) { return c[0] !== 0; }); t = R.int(1, 6); }
    else {
      co = [[R.nz(-4, 6), 3], [R.nz(-12, 12), 2], [R.nz(-20, 20), 1], [R.int(0, 50), 0]].filter(function (c) { return c[0] !== 0; }); t = R.int(1, 10) / 2;
      if (R.bool()) { accel = true; C = ['s', 'metres', 'ds/dt', 'm/s', 'A body moves so that its displacement is', 'its velocity']; }
    }
    var d1 = dif(co), d2 = dif(d1), use = accel ? d2 : d1, value = fval(use, t), unit = accel ? 'm/s²' : C[3];
    var q = C[4] + ' ' + nb(C[0] + ' = ' + tp(co, 't')) + ' ' + C[1] + ', with t in seconds. Find ' + (accel ? 'its acceleration' : C[5] + ', ' + C[2] + ',') + ' when t = ' + num(t) + ' s.' + (L === 3 ? dpNote(2) : '');
    var steps = ['Multiply each term by its power, then take one off the power: ' + C[2] + ' = ' + tp(d1, 't') + '.'];
    if (accel) steps.push('Do it again for the acceleration: d²s/dt² = ' + tp(d2, 't') + '.');
    steps.push('At t = ' + num(t) + ': ' + at(use, t) + ' = ' + num(value, L === 3 ? 2 : null) + ' ' + unit + '.');
    return number(q, value, { dp: L === 3 ? 2 : null, unit: unit, v: accel ? 'accel' : 'rate', g: { co: co, t: t, order: accel ? 2 : 1 } }, steps);
  });
  skill('me-maths', 'me-diff-exp', 'Differentiating exponentials and sines', { calc: true, keys: [MINUS], hint: formula('the slope of ae^{kt} is ake^{kt}.  The slope of a sin kt is ak cos kt.  The slope of a cos kt is ' + MINUS + 'ak sin kt.  kt in radians') }, function (L, R) {
    var kk = function (k) { return k === 1 ? '' : k === -1 ? MINUS : num(k); };
    var C = R.pick([['v', 'V', 'dv/dt', 'V/s', 'A voltage changes as'], ['i', 'A', 'di/dt', 'A/s', 'A current changes as'], ['x', 'm', 'dx/dt', 'm/s', 'A slider moves so that its position is']]);
    var a, k, t, value, e, cs, sn, b, c;
    if (L === 1) {
      t = R.int(1, 20) / 10; a = R.int(2, 20);
      if (R.bool()) {
        k = R.pick([2, 3, 0.5, 1.5, -1, -2, -0.5, -3]); e = Math.exp(k * t); value = a * k * e;
        return number(C[4] + ' ' + nb(C[0] + ' = ' + a + 'e^{' + kk(k) + 't}') + ' ' + C[1] + ', with t in seconds. Find ' + C[2] + ' when t = ' + num(t) + ' s.' + dpNote(2), value, { dp: 2, unit: C[3], v: 'exp', g: { terms: [['e', a, k]], t: t, order: 1 } },
          ['The slope of ae^{kt} is ake^{kt}: ' + C[2] + ' = ' + a + ' ' + TIMES + ' ' + br(k) + 'e^{' + kk(k) + 't} = ' + num(a * k) + 'e^{' + kk(k) + 't}.',
            'At t = ' + num(t) + ': ' + num(a * k) + ' ' + TIMES + ' e^{' + num(k * t) + '} = ' + num(a * k) + ' ' + TIMES + ' ' + num(e, 4) + ' = ' + num(value, 2) + ' ' + C[3] + '.']);
      }
      k = R.int(2, 10); cs = Math.cos(k * t); value = a * k * cs;
      return number(C[4] + ' ' + nb(C[0] + ' = ' + a + ' sin ' + k + 't') + ' ' + C[1] + ', with t in seconds. Find ' + C[2] + ' when t = ' + num(t) + ' s.' + dpNote(2), value, { dp: 2, unit: C[3], v: 'sin', g: { terms: [['sin', a, k]], t: t, order: 1 } },
        ['The slope of a sin kt is ak cos kt: ' + C[2] + ' = ' + num(a * k) + ' cos ' + k + 't.',
          'Set the calculator to RAD. At t = ' + num(t) + ': ' + num(a * k) + ' cos ' + num(k * t) + ' = ' + num(a * k) + ' ' + TIMES + ' ' + br(cs, 4) + ' = ' + num(value, 2) + ' ' + C[3] + '.']);
    }
    if (L === 2) {
      if (R.bool()) {
        var V = R.pick([6, 8, 9, 12, 24, 48]); k = R.pick([0.25, 0.5, 1, 2, 4, 5]); t = R.int(1, Math.min(30, Math.round(25 / k))) / 10; e = Math.exp(-k * t); value = V * k * e;
        return number('A capacitor charges so that its voltage is ' + nb('v = ' + V + '(1 ' + MINUS + ' e^{' + kk(-k) + 't})') + ' V, with t in seconds. Find how fast the voltage is rising, dv/dt, when t = ' + num(t) + ' s.' + dpNote(2), value,
          { dp: 2, unit: 'V/s', v: 'charge', g: { terms: [['e', -V, -k]], t: t, order: 1 } },
          ['Multiply out the bracket: v = ' + V + ' ' + MINUS + ' ' + V + 'e^{' + kk(-k) + 't}.',
            'The ' + V + ' on its own goes. The slope of ' + MINUS + V + 'e^{' + kk(-k) + 't} is ' + MINUS + V + ' ' + TIMES + ' (' + num(-k) + ')e^{' + kk(-k) + 't} = ' + num(V * k) + 'e^{' + kk(-k) + 't}.',
            'At t = ' + num(t) + ': ' + num(V * k) + ' ' + TIMES + ' e^{' + num(-k * t) + '} = ' + num(V * k) + ' ' + TIMES + ' ' + num(e, 4) + ' = ' + num(value, 2) + ' V/s.']);
      }
      a = R.int(2, 30); k = R.int(2, 10); t = R.int(1, 15) / 10; sn = Math.sin(k * t); value = -a * k * sn;
      return number('A piston moves so that its position is ' + nb('x = ' + a + ' cos ' + k + 't') + ' cm, with t in seconds. Find its velocity, dx/dt, in cm/s when t = ' + num(t) + ' s.' + dpNote(2), value,
        { dp: 2, unit: 'cm/s', v: 'cos', g: { terms: [['cos', a, k]], t: t, order: 1 } },
        ['The slope of a cos kt is ' + MINUS + 'ak sin kt: dx/dt = ' + MINUS + num(a * k) + ' sin ' + k + 't.',
          'Set the calculator to RAD. At t = ' + num(t) + ': ' + MINUS + num(a * k) + ' ' + TIMES + ' sin ' + num(k * t) + ' = ' + MINUS + num(a * k) + ' ' + TIMES + ' ' + br(sn, 4) + ' = ' + num(value, 2) + ' cm/s.']);
    }
    if (R.bool()) {
      a = R.int(2, 12); k = R.pick([-0.5, -1, -2, -3, 0.5]); b = R.int(2, 15); c = R.int(2, 8); t = R.int(1, 15) / 10;
      e = Math.exp(k * t); cs = Math.cos(c * t); value = a * k * e + b * c * cs;
      return number('A current changes as ' + nb('i = ' + a + 'e^{' + kk(k) + 't} + ' + b + ' sin ' + c + 't') + ' A, with t in seconds. Find di/dt when t = ' + num(t) + ' s.' + dpNote(2), value,
        { dp: 2, unit: 'A/s', v: 'sum', g: { terms: [['e', a, k], ['sin', b, c]], t: t, order: 1 } },
        ['Differentiate each part: di/dt = ' + num(a * k) + 'e^{' + kk(k) + 't} + ' + num(b * c) + ' cos ' + c + 't.',
          'Set the calculator to RAD. At t = ' + num(t) + ': e^{' + num(k * t) + '} = ' + num(e, 4) + ' and cos ' + num(c * t) + ' = ' + num(cs, 4) + '.',
          'di/dt = ' + num(a * k) + ' ' + TIMES + ' ' + num(e, 4) + ' + ' + num(b * c) + ' ' + TIMES + ' ' + br(cs, 4) + ' = ' + num(value, 2) + ' A/s.']);
    }
    a = R.int(2, 20) / 100; k = R.int(5, 30); t = R.int(1, 50) / 100; sn = Math.sin(k * t); value = -a * k * k * sn;
    return number('A part vibrates so that its position is ' + nb('x = ' + num(a) + ' sin ' + k + 't') + ' m, with t in seconds. Find its acceleration when t = ' + num(t) + ' s.' + dpNote(2), value,
      { dp: 2, unit: 'm/s²', v: 'accel', g: { terms: [['sin', a, k]], t: t, order: 2 } },
      ['Differentiate once for the velocity: dx/dt = ' + num(a * k) + ' cos ' + k + 't.', 'Differentiate again for the acceleration: d²x/dt² = ' + MINUS + num(a * k * k) + ' sin ' + k + 't.',
        'Set the calculator to RAD. At t = ' + num(t) + ': ' + MINUS + num(a * k * k) + ' ' + TIMES + ' sin ' + num(k * t) + ' = ' + MINUS + num(a * k * k) + ' ' + TIMES + ' ' + br(sn, 4) + ' = ' + num(value, 2) + ' m/s².']);
  });
  skill('me-maths', 'me-int', 'Integrating with a starting value', { keys: [MINUS], hint: rule('Add one to the power, then divide by the new power. Add a constant, C, and find C from the value you know.') }, function (L, R) {
    // A term of the integral: its coefficient as a decimal when it ends, otherwise as a fraction.
    var term = function (c, n, v, first) {
      var a = Math.abs(c[0]), p = c[1] + 1, x = a / p, body, f = F(a, p), pw = v + (p === 1 ? '' : '^{' + p + '}');
      if (Math.abs(round(x, 3) - x) < 1e-9) body = (x === 1 ? '' : num(x)) + pw;
      else body = '{{' + (f.n === 1 ? '' : f.n) + pw + '|' + f.d + '}}';
      return (first ? (c[0] < 0 ? MINUS : '') : (c[0] < 0 ? ' ' + MINUS + ' ' : ' + ')) + body;
    };
    var tp = function (co, v) {
      return co.map(function (c, j) { var a = Math.abs(c[0]), body = c[1] === 0 ? num(a) : (a === 1 ? '' : num(a)) + v + (c[1] === 1 ? '' : '^{' + c[1] + '}');
        return (j === 0 ? (c[0] < 0 ? MINUS : '') : (c[0] < 0 ? ' ' + MINUS + ' ' : ' + ')) + body; }).join('');
    };
    var Fv = function (co, t) { return co.reduce(function (s, c) { return s + c[0] / (c[1] + 1) * Math.pow(t, c[1] + 1); }, 0); };
    var C = R.pick([['v', 'm/s', 's', 'm', 'A body moves with velocity', 'its displacement'], ['a', 'm/s²', 'v', 'm/s', 'A body accelerates at', 'its velocity'], ['i', 'A', 'q', 'C', 'The current in a circuit is', 'the charge that has flowed']]);
    var co, t0 = 0, y0, t1, dp = null;
    if (L === 1) { var n = R.int(0, 3); co = [[(n + 1) * R.int(1, 6), n]]; y0 = R.int(0, 20); t1 = R.int(1, 5); }
    else if (L === 2) { co = [[3 * R.int(1, 2), 2], [R.int(1, 12), 1], [R.int(0, 9), 0]].filter(function (c) { return c[0] !== 0; }); y0 = R.int(0, 20); t1 = R.int(1, 5); }
    else { co = [[R.int(1, 9), R.pick([2, 3])], [R.int(1, 12), 1], [R.int(1, 15), 0]]; t0 = R.int(1, 3); y0 = R.int(5, 60); t1 = t0 + R.int(1, 4); dp = 2; }
    var Fs = co.map(function (c, j) { return term(c, 0, 't', j === 0); }).join(''), K = y0 - Fv(co, t0), F1 = Fv(co, t1), value = F1 + K;
    var q = C[4] + ' ' + nb(C[0] + ' = ' + tp(co, 't')) + ' ' + C[1] + ', with t in seconds. ' + C[2] + ' = ' + y0 + ' ' + C[3] + ' when t = ' + t0 + ' s. Find ' + C[5] + ', ' + C[2] + ', when t = ' + t1 + ' s.' + (dp ? dpNote(dp) : '');
    var steps = ['Add one to each power and divide by the new power: ' + C[2] + ' = ' + Fs + ' + C.'];
    if (t0 === 0) steps.push('At t = 0 every t term is 0, so C = ' + y0 + '.');
    else steps.push('At t = ' + t0 + ' the t terms come to ' + num(Fv(co, t0), 4) + ', so ' + num(Fv(co, t0), 4) + ' + C = ' + y0 + ' and C = ' + num(K, 4) + '.');
    steps.push('At t = ' + t1 + ' the t terms come to ' + num(F1, 4) + ', so ' + C[2] + ' = ' + num(F1, 4) + ' + ' + br(K, 4) + ' = ' + num(value, dp) + ' ' + C[3] + '.');
    return number(q, value, { dp: dp, unit: C[3], v: L === 3 ? 'later' : 'start', g: { co: co, t0: t0, y0: y0, t1: t1 } }, steps);
  });
  skill('me-maths', 'me-defint', 'Definite integrals', { keys: [MINUS], hint: rule('Integrate. Put in the top limit, then the bottom limit, and take the second from the first. The area under a force-distance graph is work; under a speed-time graph, distance.') }, function (L, R) {
    var term = function (c, v, first) {
      var a = Math.abs(c[0]), p = c[1] + 1, x = a / p, body, f = F(a, p), pw = v + (p === 1 ? '' : '^{' + p + '}');
      if (Math.abs(round(x, 3) - x) < 1e-9) body = (x === 1 ? '' : num(x)) + pw;
      else body = '{{' + (f.n === 1 ? '' : f.n) + pw + '|' + f.d + '}}';
      return (first ? (c[0] < 0 ? MINUS : '') : (c[0] < 0 ? ' ' + MINUS + ' ' : ' + ')) + body;
    };
    var tp = function (co, v) {
      return co.map(function (c, j) { var a = Math.abs(c[0]), body = c[1] === 0 ? num(a) : (a === 1 ? '' : num(a)) + v + (c[1] === 1 ? '' : '^{' + c[1] + '}');
        return (j === 0 ? (c[0] < 0 ? MINUS : '') : (c[0] < 0 ? ' ' + MINUS + ' ' : ' + ')) + body; }).join('');
    };
    var Fv = function (co, t) { return co.reduce(function (s, c) { return s + c[0] / (c[1] + 1) * Math.pow(t, c[1] + 1); }, 0); };
    var co, a, b, v = 'x', dp = null, ctx = null, i, ok;
    if (L === 1) { var n = R.int(1, 3); co = [[(n + 1) * R.int(1, 5), n]]; a = 0; b = R.int(1, 5); }
    else if (L === 2) { co = [[R.nz(-6, 9), R.pick([2, 3])], [R.nz(-9, 9), R.pick([1, 0])]]; a = R.int(-2, 2); b = a + R.int(1, 4); dp = 2; }
    else {
      ctx = R.bool() ? ['F', 'N', 'x', 'm', 'A force of', 'Find the work done as it moves the load from x = ', 'J', 'Work done is the area under the force graph, so W is the integral of F from x = '] :
        ['v', 'm/s', 't', 's', 'A vehicle moves at', 'Find the distance it travels between t = ', 'm', 'Distance is the area under the speed graph, so it is the integral of v from t = '];
      v = ctx[2]; dp = 2;
      do {
        co = [[R.int(1, 6), 2], [R.int(-5, 10), 1], [R.int(0, 20), 0]].filter(function (c) { return c[0] !== 0; }); a = R.int(0, 3); b = a + R.int(1, 4); ok = true;
        for (i = 0; i <= 8; i++) if (fval(co, a + (b - a) * i / 8) <= 0) ok = false;
      } while (!ok);
    }
    var Fs = co.map(function (c, j) { return term(c, v, j === 0); }).join(''), Fb = Fv(co, b), Fa = Fv(co, a), value = Fb - Fa, unit = ctx ? ctx[6] : '';
    var q = ctx ? ctx[4] + ' ' + nb(ctx[0] + ' = ' + tp(co, v)) + ' ' + ctx[1] + ' acts, with ' + v + ' in ' + (v === 'x' ? 'metres' : 'seconds') + '. ' + ctx[5] + a + ' to ' + v + ' = ' + b + '.' + dpNote(2)
      : 'Work out the integral of ' + nb(tp(co, v)) + ' from x = ' + num(a) + ' to x = ' + num(b) + '.' + (dp ? dpNote(dp) : '');
    if (ctx && v === 't') q = ctx[4] + ' ' + nb('v = ' + tp(co, v)) + ' m/s, with t in seconds. ' + ctx[5] + a + ' s and t = ' + b + ' s.' + dpNote(2);
    var steps = [];
    if (ctx) steps.push(ctx[7] + a + ' to ' + v + ' = ' + b + '.');
    steps.push('Integrate: add one to each power and divide by the new power, giving ' + Fs + '.',
      'Put in the top limit, ' + v + ' = ' + num(b) + ': ' + num(Fb, 4) + '.', 'Put in the bottom limit, ' + v + ' = ' + num(a) + ': ' + num(Fa, 4) + '.',
      'Take the second from the first: ' + num(Fb, 4) + ' ' + MINUS + ' ' + br(Fa, 4) + ' = ' + num(value, dp) + (unit ? ' ' + unit : '') + '.');
    return number(q, value, { dp: dp, unit: unit, v: ctx ? (v === 'x' ? 'work' : 'distance') : 'plain', g: { co: co, a: a, b: b } }, steps);
  });
