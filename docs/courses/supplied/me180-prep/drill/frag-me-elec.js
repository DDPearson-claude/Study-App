  // ======================================================================= Electrical and electronic principles (Ready for ME180, lessons 9 to 12)
  // DC networks, capacitors, magnetism and AC, each a method from his Unit 56 assignments. Numbers are
  // picked here; the only constant used, µ0 = 4π × 10^-7 H/m, is given in the question that needs it.
  // Lesson 9: DC networks and Kirchhoff.
  skill('me-elec', 'me-sp-net', 'Series-parallel networks', { calc: true, hint: formula('R_p = R_2 ' + TIMES + ' R_3 ' + DIV + ' (R_2 + R_3).  R_T = R_1 + R_p + R_4.  I = V ' + DIV + ' R_T.  V_p = I ' + TIMES + ' R_p') }, function (L, R) {
    var E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2, 10], k = ' k' + OHM, r1, r2, r3, r4, rp;
    var V = R.pick([9, 12, 15, 24]);
    if (L === 1) {
      var pr = R.pick([[2, 2, 1], [6, 3, 2], [12, 4, 3], [4, 4, 2], [10, 10, 5], [12, 6, 4], [20, 5, 4], [3, 1.5, 1], [2.4, 1.2, 0.8], [6.8, 6.8, 3.4], [4.7, 4.7, 2.35], [15, 10, 6], [30, 20, 12]]);
      if (R.bool()) pr = [pr[1], pr[0], pr[2]];
      r1 = R.pick(E12); r4 = R.pick(E12); r2 = pr[0]; r3 = pr[1]; rp = pr[2];
    } else {
      r1 = R.pick(E12); r2 = R.pick(E12); r3 = R.pick(E12); r4 = R.pick(E12); rp = r2 * r3 / (r2 + r3);
    }
    var RT = r1 + rp + r4, I = V / RT, Vp = I * rp, g = { r1: r1, r2: r2, r3: r3, r4: r4, V: V };
    var net = 'R_1 = ' + num(r1) + k + ' is in series with a parallel pair, R_2 = ' + num(r2) + k + ' and R_3 = ' + num(r3) + k + ', and then with R_4 = ' + num(r4) + k + '.';
    var pair = 'The pair first, product over sum: R_p = ' + num(r2) + ' ' + TIMES + ' ' + num(r3) + ' ' + DIV + ' (' + num(r2) + ' + ' + num(r3) + ') = ' + num(rp, L === 1 ? null : 3) + k + '.';
    var tot = 'Then add the series parts: R_T = ' + num(r1) + ' + ' + num(rp, L === 1 ? null : 3) + ' + ' + num(r4) + ' = ' + num(RT, L === 1 ? null : 3) + k + '.';
    if (L === 1) return number(net + ' Find the total resistance in k' + OHM + '.', RT, { unit: 'k' + OHM, v: 'RT', g: g }, [pair, tot]);
    var cur = 'I = V ' + DIV + ' R_T = ' + V + ' ' + DIV + ' ' + num(RT, 3) + ' = ' + num(I, L === 2 ? 2 : 3) + ' mA. Volts over kilohms give milliamps.';
    var fed = 'A ' + V + ' V supply feeds a network. ' + net;
    if (L === 2) return number(fed + ' Find the supply current in mA.' + dpNote(2), I, { dp: 2, unit: 'mA', v: 'I', g: g }, [pair, tot, cur]);
    var want = R.pick(['Vp', 'Ib', 'V1']);
    var vpLine = 'The pair\'s voltage: V_p = I ' + TIMES + ' R_p = ' + num(I, 3) + ' ' + TIMES + ' ' + num(rp, 3) + ' = ' + num(Vp, want === 'Vp' ? 2 : 3) + ' V. It is only part of the supply\'s ' + V + ' V.';
    if (want === 'Vp') return number(fed + ' Find the voltage across the parallel pair.' + dpNote(2), Vp, { dp: 2, unit: 'V', v: 'Vp', g: g }, [pair, tot, cur, vpLine]);
    if (want === 'V1') {
      var V1 = I * r1;
      return number(fed + ' Find the voltage across R_1.' + dpNote(2), V1, { dp: 2, unit: 'V', v: 'V1', g: g },
        [pair, tot, cur, 'All the supply current passes through R_1: V_1 = I ' + TIMES + ' R_1 = ' + num(I, 3) + ' ' + TIMES + ' ' + num(r1) + ' = ' + num(V1, 2) + ' V.']);
    }
    var b = R.bool() ? 2 : 3, rb = b === 2 ? r2 : r3, Ib = Vp / rb;
    g.b = b;
    return number(fed + ' Find the current in R_' + b + ' in mA.' + dpNote(2), Ib, { dp: 2, unit: 'mA', v: 'Ib', g: g },
      [pair, tot, cur, vpLine, 'Both branches have that voltage: I_' + b + ' = V_p ' + DIV + ' R_' + b + ' = ' + num(Vp, 3) + ' ' + DIV + ' ' + num(rb) + ' = ' + num(Ib, 2) + ' mA.']);
  });
  skill('me-elec', 'me-int-r', 'Internal resistance', { calc: true, hint: formula('I = E ' + DIV + ' (R + r).  V = E ' + MINUS + ' Ir.  P = I²R') }, function (L, R) {
    var E = R.pick([6, 12, 24, 48]), r = R.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), load = R.int(3, 60), I, V, P;
    var bat = 'A ' + E + ' V battery has an internal resistance of ' + num(r) + ' ' + OHM;
    var loop = 'The internal resistance is in series with the load: R + r = ' + load + ' + ' + num(r) + ' = ' + num(load + r) + ' ' + OHM + '.';
    var g = { E: E, r: r, R: load };
    I = E / (load + r);
    if (L === 1) {
      if (R.bool()) {
        do { I = R.int(1, 40) / 2; } while (I * r > 0.4 * E);
        V = E - I * r;
        return number(bat + '. It supplies ' + num(I) + ' A. Find its terminal voltage.', V, { unit: 'V', v: 'V', g: { E: E, r: r, I: I } },
          ['Some of the EMF is lost inside: Ir = ' + num(I) + ' ' + TIMES + ' ' + num(r) + ' = ' + num(I * r) + ' V.', 'V = E ' + MINUS + ' Ir = ' + E + ' ' + MINUS + ' ' + num(I * r) + ' = ' + num(V) + ' V.']);
      }
      return number(bat + ' and drives a ' + load + ' ' + OHM + ' load. Find the current.' + dpNote(2), I, { dp: 2, unit: 'A', v: 'I', g: g },
        [loop, 'I = E ' + DIV + ' (R + r) = ' + E + ' ' + DIV + ' ' + num(load + r) + ' = ' + num(I, 2) + ' A.']);
    }
    var cur = 'I = E ' + DIV + ' (R + r) = ' + E + ' ' + DIV + ' ' + num(load + r) + ' = ' + num(I, 4) + ' A.';
    if (L === 2) {
      if (R.bool()) {
        V = E - I * r;
        return number(bat + ' and drives a ' + load + ' ' + OHM + ' load. Find its terminal voltage.' + dpNote(2), V, { dp: 2, unit: 'V', v: 'Vt', g: g },
          [loop, cur, 'V = E ' + MINUS + ' Ir = ' + E + ' ' + MINUS + ' ' + num(I, 4) + ' ' + TIMES + ' ' + num(r) + ' = ' + num(V, 2) + ' V.']);
      }
      P = I * I * r;
      var pd = P < 1 ? 3 : 2;
      return number(bat + ' and drives a ' + load + ' ' + OHM + ' load. Find the power wasted as heat inside the battery.' + dpNote(pd), P, { dp: pd, unit: 'W', v: 'Pr', g: g },
        [loop, cur, 'Inside the battery: P = I²r = ' + num(I, 4) + '² ' + TIMES + ' ' + num(r) + ' = ' + num(P, pd) + ' W.']);
    }
    if (R.bool()) {
      P = I * I * load;
      return number(bat + ' and drives a ' + load + ' ' + OHM + ' motor. Find the power in the motor.' + dpNote(2), P, { dp: 2, unit: 'W', v: 'P', g: g },
        [loop, cur, 'In the load: P = I²R = ' + num(I, 4) + '² ' + TIMES + ' ' + load + ' = ' + num(P, 2) + ' W.']);
    }
    r = R.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]); load = R.int(3, 30);
    var Vs = round(E * load / (load + r), 2), Il = Vs / load, rr = (E - Vs) / Il;
    return number('A battery reads ' + E + ' V with nothing connected. With a ' + load + ' ' + OHM + ' load connected, its terminal voltage falls to ' + num(Vs) + ' V. Find its internal resistance.' + dpNote(2), rr,
      { dp: 2, unit: OHM, v: 'r', g: { E: E, V: Vs, R: load } },
      ['With nothing connected no current flows, so the reading is the EMF: E = ' + E + ' V.', 'On load: I = V ' + DIV + ' R = ' + num(Vs) + ' ' + DIV + ' ' + load + ' = ' + num(Il, 4) + ' A.',
        'The volts lost inside: E ' + MINUS + ' V = ' + E + ' ' + MINUS + ' ' + num(Vs) + ' = ' + num(E - Vs) + ' V.', 'r = ' + num(E - Vs) + ' ' + DIV + ' ' + num(Il, 4) + ' = ' + num(rr, 2) + ' ' + OHM + '.']);
  });
  skill('me-elec', 'me-two-src', 'Two sources sharing a load', { calc: true, keys: [MINUS], hint: formula('E_1 = I_1 r_1 + (I_1 + I_2)R.  E_2 = I_2 r_2 + (I_1 + I_2)R.  A negative current flows the other way') }, function (L, R) {
    var I1, I2, IL;
    var chg = function (x) { return x < 0 ? 'It is negative, so current flows into the battery: the battery is being charged.' : 'It is positive, so the battery is helping to feed the load.'; };
    if (L === 1) {
      if (R.bool()) {
        do { I1 = R.nz(-80, 40) / 10; I2 = R.int(1, 90) / 10; IL = I1 + I2; } while (IL < 0.05);
        return number('A battery and a charger share a load. The loop equations give the battery\'s current I_1 = ' + num(I1) + ' A and the charger\'s I_2 = ' + num(I2) + ' A. Find the current in the load.', IL,
          { unit: 'A', v: 'sum', g: { I1: I1, I2: I2 } },
          ['The load carries both currents: I_1 + I_2 = ' + num(I1) + ' + ' + num(I2) + ' = ' + num(IL) + ' A.', chg(I1)]);
      }
      do { IL = R.int(1, 30) / 10; I2 = R.int(1, 90) / 10; I1 = IL - I2; } while (Math.abs(I1) < 0.05);
      return number('A battery and a charger share a load. The load takes ' + num(IL) + ' A and the charger gives I_2 = ' + num(I2) + ' A. Find the battery\'s current I_1.', I1,
        { unit: 'A', v: 'diff', g: { IL: IL, I2: I2 } },
        ['The load current is the two added: I_L = I_1 + I_2.', 'So I_1 = I_L ' + MINUS + ' I_2 = ' + num(IL) + ' ' + MINUS + ' ' + num(I2) + ' = ' + num(I1) + ' A.', chg(I1)]);
    }
    var E1, r1, E2, r2, RL, a1, a2, det;
    do {
      E1 = R.pick([12, 24]); r1 = R.pick([0.5, 1, 1.5, 2]); E2 = E1 + R.int(-2, 14); r2 = R.pick([0.5, 1, 2, 3, 4, 5]); RL = R.int(10, 60);
      a1 = r1 + RL; a2 = r2 + RL; det = a1 * a2 - RL * RL;
      I1 = (E1 * a2 - E2 * RL) / det; I2 = (E2 * a1 - E1 * RL) / det; IL = I1 + I2;
    } while (Math.abs(I1) < 0.05 || E2 === E1);
    var g = { E1: E1, r1: r1, E2: E2, r2: r2, R: RL };
    var eq1 = num(a1) + ' I_1 + ' + RL + ' I_2 = ' + E1, eq2 = RL + ' I_1 + ' + num(a2) + ' I_2 = ' + E2;
    if (L === 2) {
      return number('A battery (current I_1) and a charger (current I_2) share a load. The loop equations are ' + nb(eq1) + ' and ' + nb(eq2) + ', with the currents in amps. Find I_1.' + dpNote(2), I1,
        { dp: 2, unit: 'A', v: 'eqs', g: { a1: a1, b1: RL, c1: E1, a2: RL, b2: a2, c2: E2 } },
        ['Multiply the first by ' + num(a2) + ' and the second by ' + RL + '. Now I_2 has ' + num(RL * a2) + ' in front in both.',
          'Take the second from the first: (' + num(a1 * a2) + ' ' + MINUS + ' ' + num(RL * RL) + ') I_1 = ' + num(E1 * a2) + ' ' + MINUS + ' ' + num(E2 * RL) + '.',
          'So I_1 = ' + num(E1 * a2 - E2 * RL) + ' ' + DIV + ' ' + num(det) + ' = ' + num(I1, 2) + ' A.', chg(I1)]);
    }
    var want = R.pick(['IL', 'I1', 'VL']), dI = want === 'I1' ? 2 : 4;
    var q = 'A ' + E1 + ' V battery with ' + num(r1) + ' ' + OHM + ' internal resistance and a charger of ' + E2 + ' V EMF with ' + num(r2) + ' ' + OHM + ' internal resistance are both connected across a ' + RL + ' ' + OHM + ' load. ';
    var lines = ['Loop 1, battery and load: ' + E1 + ' = ' + num(r1) + ' I_1 + ' + RL + '(I_1 + I_2), so ' + eq1 + '.', 'Loop 2, charger and load: ' + E2 + ' = ' + num(r2) + ' I_2 + ' + RL + '(I_1 + I_2), so ' + eq2 + '.',
      'Solve them together: I_1 = (' + E1 + ' ' + TIMES + ' ' + num(a2) + ' ' + MINUS + ' ' + E2 + ' ' + TIMES + ' ' + RL + ') ' + DIV + ' (' + num(a1) + ' ' + TIMES + ' ' + num(a2) + ' ' + MINUS + ' ' + RL + '²) = ' + num(E1 * a2 - E2 * RL) + ' ' + DIV + ' ' + num(det) + ' = ' + num(I1, dI) + ' A.'];
    if (want === 'I1') return number(q + 'Find the battery\'s current I_1, taking current out of the battery as positive.' + dpNote(2), I1, { dp: 2, unit: 'A', v: 'I1', g: g }, lines.concat([chg(I1)]));
    lines.push('I_2 = (' + E2 + ' ' + TIMES + ' ' + num(a1) + ' ' + MINUS + ' ' + E1 + ' ' + TIMES + ' ' + RL + ') ' + DIV + ' ' + num(det) + ' = ' + num(I2, 4) + ' A.');
    if (want === 'IL') return number(q + 'Find the current in the load.' + dpNote(3), IL, { dp: 3, unit: 'A', v: 'IL', g: g },
      lines.concat(['The load carries both: I_1 + I_2 = ' + num(I1, 4) + ' + ' + br(I2, 4) + ' = ' + num(IL, 3) + ' A.']));
    return number(q + 'Find the voltage across the load.' + dpNote(2), IL * RL, { dp: 2, unit: 'V', v: 'VL', g: g },
      lines.concat(['The load carries both: I_1 + I_2 = ' + num(IL, 4) + ' A.', 'V = (I_1 + I_2)R = ' + num(IL, 4) + ' ' + TIMES + ' ' + RL + ' = ' + num(IL * RL, 2) + ' V.']));
  });
  // Lesson 10: capacitors and the charging curve.
  skill('me-elec', 'me-cap-comb', 'Capacitors in parallel and series', { calc: true, hint: formula('Parallel: C_T = C_1 + C_2 + C_3.  Series: 1 ' + DIV + ' C_T = 1 ' + DIV + ' C_1 + 1 ' + DIV + ' C_2 + 1 ' + DIV + ' C_3.  Q = CV.  W = ½CV²') }, function (L, R) {
    var LIST = [1, 2.2, 4.7, 10, 22, 47, 100, 220, 470], u = ' ' + MU + 'F', cs, CT, V, Q;
    var names = function (list) { return andList(list.map(function (c) { return num(c) + u; })); };
    var serLines = function (list) {
      var s = list.reduce(function (a, c) { return a + 1 / c; }, 0);
      return ['In series the reciprocals add: ' + list.map(function (c) { return '1 ' + DIV + ' ' + num(c); }).join(' + ') + ' = ' + num(s, 5) + '.', 'Turn it upside down: C_T = 1 ' + DIV + ' ' + num(s, 5) + ' = ' + num(1 / s, 2) + u + '.'];
    };
    var parLine = function (list, tot) { return 'In parallel capacitors add: ' + list.map(function (c) { return num(c); }).join(' + ') + ' = ' + num(tot) + u + '.'; };
    // A charge in µC, or in mC once it reaches 1000 µC.
    var charge = function (qu) { return qu >= 1000 ? { val: qu / 1000, unit: 'mC', dp: 3, line: num(qu) + ' ' + MU + 'C is ' + num(qu / 1000, 3) + ' mC.' } : { val: qu, unit: MU + 'C', dp: 1, line: '' }; };
    // An energy in µJ, or in mJ once it reaches 1000 µJ.
    var energy = function (wu) { return wu >= 1000 ? { val: wu / 1000, unit: 'mJ', dp: 2, line: 'That is ' + num(wu / 1000, 2) + ' mJ.' } : { val: wu, unit: MU + 'J', dp: 1, line: Math.abs(round(wu, 1) - wu) > 1e-9 ? 'To 1 decimal place that is ' + num(wu, 1) + ' ' + MU + 'J.' : '' }; };
    if (L === 1) {
      if (R.bool()) {
        cs = [R.pick(LIST), R.pick(LIST), R.pick(LIST)]; CT = cs[0] + cs[1] + cs[2];
        return number('Capacitors of ' + names(cs) + ' are connected in parallel. Find the total capacitance.', CT, { unit: MU + 'F', v: 'par', g: { cs: cs } }, [parLine(cs, CT)]);
      }
      var p = R.pick([[6, 3, 2], [12, 4, 3], [20, 5, 4], [30, 60, 20], [100, 100, 50], [40, 10, 8], [60, 30, 20], [15, 10, 6], [220, 220, 110], [47, 47, 23.5], [10, 10, 5], [30, 20, 12], [24, 8, 6]]);
      if (R.bool()) p = [p[1], p[0], p[2]];
      return number('Capacitors of ' + num(p[0]) + u + ' and ' + num(p[1]) + u + ' are connected in series. Find the total capacitance.', p[2], { unit: MU + 'F', v: 'ser', g: { cs: [p[0], p[1]] } },
        ['In series capacitors combine like resistors in parallel. For two: product over sum.', num(p[0]) + ' ' + TIMES + ' ' + num(p[1]) + ' = ' + num(p[0] * p[1]) + ', and ' + num(p[0]) + ' + ' + num(p[1]) + ' = ' + num(p[0] + p[1]) + '.', num(p[0] * p[1]) + ' ' + DIV + ' ' + num(p[0] + p[1]) + ' = ' + num(p[2]) + u + '.']);
    }
    V = R.pick([5, 10, 12, 24, 50]);
    cs = [R.pick(LIST), R.pick(LIST), R.pick(LIST)];
    if (L === 2) {
      var w2 = R.pick(['Q-par', 'ser', 'W-one']);
      if (w2 === 'ser') {
        CT = 1 / (1 / cs[0] + 1 / cs[1] + 1 / cs[2]);
        return number('Capacitors of ' + names(cs) + ' are connected in series. Find the total capacitance.' + dpNote(2), CT, { dp: 2, unit: MU + 'F', v: 'ser', g: { cs: cs } }, serLines(cs));
      }
      if (w2 === 'W-one') {
        var c = cs[R.int(0, 2)], W = energy(c * V * V / 2);
        return number('Capacitors of ' + names(cs) + ' are connected in parallel across ' + V + ' V. Find the energy stored in the ' + num(c) + u + ' capacitor, in ' + W.unit + '.' + dpNote(W.dp), W.val, { dp: W.dp, unit: W.unit, v: 'W-one', g: { c: c, V: V } },
          ['In parallel every capacitor has the full ' + V + ' V across it.', 'W = ½CV² = 0.5 ' + TIMES + ' ' + num(c) + ' ' + TIMES + ' ' + V + '² = ' + num(c * V * V / 2) + ' ' + MU + 'J. Microfarads times volts squared give microjoules.'].concat(W.line ? [W.line] : []));
      }
      CT = cs[0] + cs[1] + cs[2]; Q = charge(CT * V);
      return number('Capacitors of ' + names(cs) + ' are connected in parallel across ' + V + ' V. Find the total charge, in ' + Q.unit + '.' + dpNote(Q.dp), Q.val, { dp: Q.dp, unit: Q.unit, v: 'Q-par', g: { cs: cs, V: V } },
        [parLine(cs, CT), 'Q = C_T V = ' + num(CT) + ' ' + TIMES + ' ' + V + ' = ' + num(CT * V) + ' ' + MU + 'C. Microfarads times volts give microcoulombs.'].concat(Q.line ? [Q.line] : []));
    }
    if (R.bool()) {
      CT = cs[0] + cs[1] + cs[2];
      var Wt = energy(CT * V * V / 2);
      return number('Capacitors of ' + names(cs) + ' are connected in parallel across ' + V + ' V. Find the total energy stored, in ' + Wt.unit + '.' + dpNote(Wt.dp), Wt.val, { dp: Wt.dp, unit: Wt.unit, v: 'W-par', g: { cs: cs, V: V } },
        [parLine(cs, CT), 'W = ½ C_T V² = 0.5 ' + TIMES + ' ' + num(CT) + ' ' + TIMES + ' ' + V + '² = ' + num(CT * V * V / 2) + ' ' + MU + 'J. Microfarads times volts squared give microjoules.'].concat(Wt.line ? [Wt.line] : []));
    }
    var i = R.int(0, 2), ser = cs.reduce(function (a, x) { return a + 1 / x; }, 0), C = 1 / ser, qu = C * V, Vk = qu / cs[i];
    return number('Capacitors of ' + names(cs) + ' are connected in series across ' + V + ' V. Find the voltage across the ' + num(cs[i]) + u + ' capacitor.' + dpNote(2), Vk, { dp: 2, unit: 'V', v: 'V-ser', g: { cs: cs, V: V, i: i } },
      [serLines(cs)[0], 'C_T = 1 ' + DIV + ' ' + num(ser, 5) + ' = ' + num(C, 4) + u + '.', 'In series every capacitor carries the same charge: Q = C_T V = ' + num(C, 4) + ' ' + TIMES + ' ' + V + ' = ' + num(qu, 3) + ' ' + MU + 'C.',
        'V = Q ' + DIV + ' C = ' + num(qu, 3) + ' ' + DIV + ' ' + num(cs[i]) + ' = ' + num(Vk, 2) + ' V. The smallest capacitor takes the most voltage.']);
  });
  skill('me-elec', 'me-cap-mix', 'Mixed capacitor networks', { calc: true, hint: formula('C_p = C_2 + C_3.  C_T = C_1 ' + TIMES + ' C_p ' + DIV + ' (C_1 + C_p).  Q = C_T V.  V_1 = Q ' + DIV + ' C_1') }, function (L, R) {
    var u = ' ' + MU + 'F', C1 = R.pick([10, 20, 22, 30, 33, 40, 47, 50, 60, 68, 100]), C2 = R.pick([10, 15, 20, 22, 30, 33, 40, 47, 50, 60, 68, 100]), C3 = R.pick([10, 15, 20, 22, 30, 33, 40, 47, 50, 60, 68, 100]);
    var V = R.pick([12, 24, 50, 100, 200, 240]), Cp = C2 + C3, CT = C1 * Cp / (C1 + Cp), qu = CT * V, g = { C1: C1, C2: C2, C3: C3, V: V };
    var net = 'C_2 = ' + C2 + u + ' and C_3 = ' + C3 + u + ' are in parallel, and that pair is in series with C_1 = ' + C1 + u;
    var lines = ['The pair in parallel adds: C_p = ' + C2 + ' + ' + C3 + ' = ' + Cp + u + '.', 'In series with C_1, product over sum: C_T = ' + C1 + ' ' + TIMES + ' ' + Cp + ' ' + DIV + ' (' + C1 + ' + ' + Cp + ') = ' + num(CT, L === 1 ? 2 : 3) + u + '.'];
    if (L === 1) return number(net + '. Find the total capacitance.' + dpNote(2), CT, { dp: 2, unit: MU + 'F', v: 'CT', g: g }, lines);
    var big = qu >= 1000, qShow = big ? qu / 1000 : qu, qUnit = big ? 'mC' : MU + 'C';
    var qLine = 'Q = C_T V = ' + num(CT, 3) + ' ' + TIMES + ' ' + V + ' = ' + num(qu, big ? 2 : 1) + ' ' + MU + 'C' + (big ? ', which is ' + num(qu / 1000, 3) + ' mC.' : '.');
    var fed = net + ', all across ' + V + ' V.';
    if (L === 2) return number(fed + ' Find the charge taken from the supply, in ' + qUnit + '.' + dpNote(big ? 3 : 1), qShow, { dp: big ? 3 : 1, unit: qUnit, v: 'Q', g: g }, lines.concat([qLine]));
    var want = R.pick(['V1', 'Vp', 'Q2']), V1 = qu / C1, Vp = qu / Cp;
    var v1Line = 'C_1 and the pair are in series, so each carries Q. V_1 = Q ' + DIV + ' C_1 = ' + num(qu, big ? 2 : 1) + ' ' + DIV + ' ' + C1 + ' = ' + num(V1, want === 'V1' ? 2 : 3) + ' V.';
    if (want === 'V1') return number(fed + ' Find the voltage across C_1.' + dpNote(2), V1, { dp: 2, unit: 'V', v: 'V1', g: g }, lines.concat([qLine, v1Line]));
    var vpLine = 'The pair takes the rest: V_p = ' + V + ' ' + MINUS + ' ' + num(V1, 3) + ' = ' + num(Vp, want === 'Vp' ? 2 : 3) + ' V.';
    if (want === 'Vp') return number(fed + ' Find the voltage across the parallel pair.' + dpNote(2), Vp, { dp: 2, unit: 'V', v: 'Vp', g: g }, lines.concat([qLine, v1Line, vpLine]));
    var which = R.bool() ? 2 : 3, Ck = which === 2 ? C2 : C3, Qk = Ck * Vp, kBig = Qk >= 1000;
    g.k = which;
    return number(fed + ' Find the charge on C_' + which + ', in ' + (kBig ? 'mC' : MU + 'C') + '.' + dpNote(kBig ? 3 : 1), kBig ? Qk / 1000 : Qk, { dp: kBig ? 3 : 1, unit: kBig ? 'mC' : MU + 'C', v: 'Q2', g: g },
      lines.concat([qLine, v1Line, vpLine, 'Q_' + which + ' = C_' + which + ' V_p = ' + Ck + ' ' + TIMES + ' ' + num(Vp, 3) + ' = ' + num(Qk, 1) + ' ' + MU + 'C' + (kBig ? ', which is ' + num(Qk / 1000, 3) + ' mC.' : '.')]));
  });
  skill('me-elec', 'me-rc', 'The RC time constant', { calc: true, hint: formula('τ = RC.  Charging: v = V(1 ' + MINUS + ' e^{' + MINUS + 't/τ}) and i = (V ' + DIV + ' R)e^{' + MINUS + 't/τ}.  Discharging: v = Ve^{' + MINUS + 't/τ}') }, function (L, R) {
    var Rk = R.pick([10, 22, 47, 100, 220, 470, 1000]), C = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]);
    var rShow = Rk >= 1000 ? num(Rk / 1000) + ' M' + OHM : num(Rk) + ' k' + OHM, cShow = num(C) + ' ' + MU + 'F';
    var ts = Rk * C / 1000, g = { R: Rk, C: C };
    var conv = 'R = ' + rShow + ' = ' + num(Rk * 1000) + ' ' + OHM + ', and C = ' + cShow + ' = ' + num(C) + ' ' + TIMES + ' 10^{' + MINUS + '6} F.';
    var tauLine = 'τ = RC = ' + num(Rk * 1000) + ' ' + TIMES + ' ' + num(C) + ' ' + TIMES + ' 10^{' + MINUS + '6} = ' + num(ts) + ' s.';
    if (L === 1) {
      if (ts < 1) return number('A ' + rShow + ' resistor is in series with a ' + cShow + ' capacitor. Find the time constant in milliseconds.', ts * 1000, { unit: 'ms', v: 'tau-ms', g: g }, [conv, tauLine, 'That is ' + num(ts * 1000) + ' ms.']);
      return number('A ' + rShow + ' resistor is in series with a ' + cShow + ' capacitor. Find the time constant in seconds.', ts, { unit: 's', v: 'tau', g: g }, [conv, tauLine]);
    }
    var ms = ts < 1, tu = ms ? ts * 1000 : ts, unit = ms ? 'ms' : 's', t = Number((tu * R.pick([0.2, 0.5, 0.7, 1, 1.5, 2, 2.5, 3, 4])).toPrecision(2));
    var x = t / tu, e = Math.exp(-x), V = R.pick([5, 9, 10, 12, 24, 50, 100]);
    g.t = t; g.ms = ms; g.V = V;
    var lines = [conv, tauLine + (ms ? ' That is ' + num(tu) + ' ms.' : ''), 't ' + DIV + ' τ = ' + num(t) + ' ' + DIV + ' ' + num(tu) + ' = ' + num(x, 4) + '.', 'e^{' + MINUS + num(x, 4) + '} = ' + num(e, 6) + '.'];
    var setup = 'A ' + cShow + ' capacitor and a ' + rShow + ' resistor are in series. ';
    if (L === 2) {
      var vc = V * (1 - e);
      return number(setup + 'The capacitor starts empty and is switched onto ' + V + ' V. Find its voltage after ' + num(t) + ' ' + unit + '.' + dpNote(2), vc, { dp: 2, unit: 'V', v: 'v-chg', g: g },
        lines.concat(['Charging: v = V(1 ' + MINUS + ' e^{' + MINUS + 't/τ}) = ' + V + ' ' + TIMES + ' (1 ' + MINUS + ' ' + num(e, 6) + ') = ' + num(vc, 2) + ' V.']));
    }
    if (R.bool()) {
      var vd = V * e;
      return number(setup + 'The capacitor is charged to ' + V + ' V, then discharged through the resistor. Find its voltage after ' + num(t) + ' ' + unit + '.' + dpNote(2), vd, { dp: 2, unit: 'V', v: 'v-dis', g: g },
        lines.concat(['Discharging: v = Ve^{' + MINUS + 't/τ} = ' + V + ' ' + TIMES + ' ' + num(e, 6) + ' = ' + num(vd, 2) + ' V.']));
    }
    var i0 = V / Rk, im = i0 * e, micro = im < 1, ival = micro ? im * 1000 : im;
    return number(setup + 'The capacitor starts empty and is switched onto ' + V + ' V. Find the charging current after ' + num(t) + ' ' + unit + ', in ' + (micro ? MU + 'A' : 'mA') + '.' + dpNote(2), ival, { dp: 2, unit: micro ? MU + 'A' : 'mA', v: 'i-chg', g: g },
      lines.concat(['At the start all the voltage is across R: I_0 = V ' + DIV + ' R = ' + V + ' ' + DIV + ' ' + num(Rk) + ' k' + OHM + ' = ' + num(i0, 6) + ' mA. Volts over kilohms give milliamps.'].concat(micro ? ['That is ' + num(i0 * 1000, 3) + ' ' + MU + 'A.'] : []).concat([
        'i = I_0 e^{' + MINUS + 't/τ} = ' + (micro ? num(i0 * 1000, 3) : num(i0, 6)) + ' ' + TIMES + ' ' + num(e, 6) + ' = ' + num(ival, 2) + ' ' + (micro ? MU + 'A' : 'mA') + '.'])));
  });
  // Lesson 11: magnetism, induction and machines.
  skill('me-elec', 'me-flux', 'Flux density', { calc: true, hint: formula('B = Φ ' + DIV + ' A, with A in m².  1 cm² = 10^{' + MINUS + '4} m².  1 mm² = 10^{' + MINUS + '6} m²') }, function (L, R) {
    var phi, A, B;
    if (L === 1) {
      phi = R.int(1, 30) / 10; A = R.pick([0.001, 0.002, 0.0025, 0.004, 0.005]); B = phi / 1000 / A;
      return number('A flux of ' + num(phi) + ' mWb passes through an area of ' + num(A) + ' m². Find the flux density.' + dpNote(2), B, { dp: 2, unit: 'T', v: 'm2', g: { phi: phi / 1000, A: A } },
        [num(phi) + ' mWb = ' + num(phi / 1000) + ' Wb.', 'B = Φ ' + DIV + ' A = ' + num(phi / 1000) + ' ' + DIV + ' ' + num(A) + ' = ' + num(B, 2) + ' T.']);
    }
    var cm = 'A square centimetre is 0.01 m ' + TIMES + ' 0.01 m, so 1 cm² = 10^{' + MINUS + '4} m², not 10^{' + MINUS + '2}.';
    if (L === 2) {
      A = R.int(5, 80);
      if (R.bool()) {
        phi = R.int(1, 30) / 10; B = phi * 1e-3 / (A * 1e-4);
        return number('A flux of ' + num(phi) + ' mWb passes through a core of ' + A + ' cm² cross-section. Find the flux density in teslas.' + dpNote(2), B, { dp: 2, unit: 'T', v: 'cm2', g: { phi: phi / 1000, A: A * 1e-4 } },
          [cm, A + ' cm² = ' + A + ' ' + TIMES + ' 10^{' + MINUS + '4} = ' + num(A * 1e-4) + ' m², and ' + num(phi) + ' mWb = ' + num(phi / 1000) + ' Wb.', 'B = Φ ' + DIV + ' A = ' + num(phi / 1000) + ' ' + DIV + ' ' + num(A * 1e-4) + ' = ' + num(B, 2) + ' T.']);
      }
      phi = R.int(2, 90) * 5; B = phi * 1e-6 / (A * 1e-4) * 1000;
      return number('A flux of ' + phi + ' ' + MU + 'Wb crosses an air gap of ' + A + ' cm². Find the flux density in millitesla.' + dpNote(2), B, { dp: 2, unit: 'mT', v: 'uWb', g: { phi: phi * 1e-6, A: A * 1e-4 } },
        [cm, A + ' cm² = ' + num(A * 1e-4) + ' m², and ' + phi + ' ' + MU + 'Wb = ' + num(phi * 1e-6) + ' Wb.', 'B = Φ ' + DIV + ' A = ' + num(phi * 1e-6) + ' ' + DIV + ' ' + num(A * 1e-4) + ' = ' + num(B / 1000, 6) + ' T.', 'That is ' + num(B, 2) + ' mT.']);
    }
    if (R.bool()) {
      var d = R.int(4, 20) * 5, Amm = Math.PI * d * d / 4; phi = R.int(1, 30) / 10; B = phi * 1e-3 / (Amm * 1e-6);
      return number('A flux of ' + num(phi) + ' mWb passes along a round pole ' + d + ' mm across. Find the flux density.' + dpNote(2), B, { dp: 2, unit: 'T', v: 'circ', g: { phi: phi / 1000, d: d } },
        ['A = ' + PI + 'd² ' + DIV + ' 4 = ' + PI + ' ' + TIMES + ' ' + d + '² ' + DIV + ' 4 = ' + num(Amm, 2) + ' mm².', '1 mm² = 10^{' + MINUS + '6} m², so A = ' + num(Amm * 1e-6, 8) + ' m².',
          'B = Φ ' + DIV + ' A = ' + num(phi / 1000) + ' ' + DIV + ' ' + num(Amm * 1e-6, 8) + ' = ' + num(B, 2) + ' T.']);
    }
    var a = R.int(4, 16) * 5, b = R.int(4, 16) * 5; B = R.int(4, 32) * 0.05; phi = B * a * b * 1e-6 * 1000;
    return number('A core ' + a + ' mm by ' + b + ' mm carries a flux density of ' + num(B) + ' T. Find the flux in mWb.' + dpNote(2), phi, { dp: 2, unit: 'mWb', v: 'find-Phi', g: { B: B, a: a, b: b } },
      ['A = ' + a + ' ' + TIMES + ' ' + b + ' = ' + (a * b) + ' mm², which is ' + num(a * b * 1e-6) + ' m².', 'Rearrange B = Φ ' + DIV + ' A: Φ = BA = ' + num(B) + ' ' + TIMES + ' ' + num(a * b * 1e-6) + ' = ' + num(phi / 1000, 6) + ' Wb.', 'That is ' + num(phi, 2) + ' mWb.']);
  });
  skill('me-elec', 'me-perm', 'Relative permeability', { calc: true, hint: formula('B = µ0µrH, with µ0 = 4' + PI + ' ' + TIMES + ' 10^{' + MINUS + '7} H/m.  H = NI ' + DIV + ' l') }, function (L, R) {
    var mu0 = 4 * Math.PI * 1e-7, m0 = 'µ0 = 4' + PI + ' ' + TIMES + ' 10^{' + MINUS + '7} = ' + num(mu0 * 1e6, 6) + ' ' + TIMES + ' 10^{' + MINUS + '6} H/m.', given = ' Take µ0 = 4' + PI + ' ' + TIMES + ' 10^{' + MINUS + '7} H/m.';
    var H, B, mur;
    if (L === 1) {
      if (R.bool()) {
        H = R.int(2, 100) * 50; B = mu0 * H * 1000;
        return number('A field strength of ' + H + ' A/m acts in air, where µr = 1. Find the flux density in millitesla.' + given + dpNote(2), B, { dp: 2, unit: 'mT', v: 'air', g: { H: H } },
          [m0, 'B = µ0H = ' + num(mu0 * 1e6, 6) + ' ' + TIMES + ' 10^{' + MINUS + '6} ' + TIMES + ' ' + H + ' = ' + num(B / 1000, 6) + ' T.', 'That is ' + num(B, 2) + ' mT.']);
      }
      do { mur = R.int(1, 40) * 50; H = R.int(1, 40) * 50; B = mu0 * mur * H; } while (B < 0.05 || B > 1.8);
      return number('Iron with a relative permeability of ' + mur + ' has a field strength of ' + H + ' A/m. Find the flux density.' + given + dpNote(3), B, { dp: 3, unit: 'T', v: 'B', g: { mur: mur, H: H } },
        [m0, 'B = µ0µrH = ' + num(mu0 * 1e6, 6) + ' ' + TIMES + ' 10^{' + MINUS + '6} ' + TIMES + ' ' + mur + ' ' + TIMES + ' ' + H + ' = ' + num(B, 3) + ' T.']);
    }
    if (L === 2) {
      do { B = R.int(2, 32) * 0.05; H = R.int(4, 160) * 50; mur = B / (mu0 * H); } while (mur < 50 || mur > 5000);
      return number('A B-H table for a steel gives B = ' + num(B) + ' T at H = ' + H + ' A/m. Find the relative permeability there.' + given + dpNote(1), mur, { dp: 1, v: 'mur', g: { B: B, H: H } },
        [m0, 'Rearrange B = µ0µrH: µr = B ' + DIV + ' (µ0H).', 'µ0H = ' + num(mu0 * 1e6, 6) + ' ' + TIMES + ' 10^{' + MINUS + '6} ' + TIMES + ' ' + H + ' = ' + num(mu0 * H, 6) + ' T.', 'µr = ' + num(B) + ' ' + DIV + ' ' + num(mu0 * H, 6) + ' = ' + num(mur, 1) + '. It has no unit.']);
    }
    var N, I, lc, ok;
    do {
      N = R.int(2, 20) * 50; I = R.int(1, 10) / 2; lc = R.int(10, 60); H = N * I / (lc / 100);
      B = R.int(2, 32) * 0.05; mur = R.int(2, 40) * 50;
      ok = R.bool();
    } while (ok ? (B / (mu0 * H) < 50 || B / (mu0 * H) > 5000) : (mu0 * mur * H < 0.05 || mu0 * mur * H > 2));
    var coil = 'A coil of ' + N + ' turns carries ' + num(I) + ' A. It is wound on an iron ring with a mean length of ' + lc + ' cm.';
    var hLine = 'H = NI ' + DIV + ' l = ' + N + ' ' + TIMES + ' ' + num(I) + ' ' + DIV + ' ' + num(lc / 100) + ' = ' + num(H, 2) + ' A/m. The length goes in metres.';
    if (ok) {
      var m = B / (mu0 * H);
      return number(coil + ' The flux density in the iron is ' + num(B) + ' T. Find the relative permeability of the iron.' + given + dpNote(1), m, { dp: 1, v: 'coil-mur', g: { N: N, I: I, l: lc / 100, B: B } },
        [hLine, m0, 'µr = B ' + DIV + ' (µ0H) = ' + num(B) + ' ' + DIV + ' (' + num(mu0 * 1e6, 6) + ' ' + TIMES + ' 10^{' + MINUS + '6} ' + TIMES + ' ' + num(H, 2) + ') = ' + num(m, 1) + '.']);
    }
    var Bc = mu0 * mur * H;
    return number(coil + ' The iron has a relative permeability of ' + mur + '. Find the flux density in it.' + given + dpNote(3), Bc, { dp: 3, unit: 'T', v: 'coil-B', g: { N: N, I: I, l: lc / 100, mur: mur } },
      [hLine, m0, 'B = µ0µrH = ' + num(mu0 * 1e6, 6) + ' ' + TIMES + ' 10^{' + MINUS + '6} ' + TIMES + ' ' + mur + ' ' + TIMES + ' ' + num(H, 2) + ' = ' + num(Bc, 3) + ' T.']);
  });
  skill('me-elec', 'me-force', 'Force on a conductor', { calc: true, hint: formula('F = BIl, with B in teslas, I in amps and l in metres') }, function (L, R) {
    var B = R.int(4, 30) * 0.05, I = R.int(2, 60), l, F;
    if (L === 1) {
      l = R.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]); F = B * I * l;
      return number('A conductor ' + num(l) + ' m long carries ' + I + ' A at right angles to a field of ' + num(B) + ' T. Find the force on it.' + dpNote(2), F, { dp: 2, unit: 'N', v: 'F', g: { B: B, I: I, l: l } },
        ['F = BIl = ' + num(B) + ' ' + TIMES + ' ' + I + ' ' + TIMES + ' ' + num(l) + ' = ' + num(F, 2) + ' N.']);
    }
    if (L === 2) {
      l = R.int(2, 30) * 10;
      if (R.bool()) {
        F = B * I * l / 1000;
        return number('A conductor carries ' + I + ' A at right angles to a field of ' + num(B) + ' T. ' + l + ' mm of it lies in the field. Find the force on it.' + dpNote(3), F, { dp: 3, unit: 'N', v: 'mm', g: { B: B, I: I, l: l / 1000 } },
          [l + ' mm = ' + num(l / 1000) + ' m.', 'F = BIl = ' + num(B) + ' ' + TIMES + ' ' + I + ' ' + TIMES + ' ' + num(l / 1000) + ' = ' + num(F, 3) + ' N.']);
      }
      F = R.int(1, 40) / 10; var Ii = F / (B * l / 1000);
      return number('A conductor at right angles to a field of ' + num(B) + ' T has ' + l + ' mm in the field. What current gives a force of ' + num(F) + ' N?' + dpNote(2), Ii, { dp: 2, unit: 'A', v: 'find-I', g: { B: B, F: F, l: l / 1000 } },
        [l + ' mm = ' + num(l / 1000) + ' m.', 'Rearrange F = BIl: I = F ' + DIV + ' (Bl).', 'I = ' + num(F) + ' ' + DIV + ' (' + num(B) + ' ' + TIMES + ' ' + num(l / 1000) + ') = ' + num(Ii, 2) + ' A.']);
    }
    if (R.bool()) {
      var N = R.int(2, 40) * 5; l = R.int(5, 40) * 10; I = R.int(2, 30); F = N * B * I * l / 1000;
      return number('One side of a motor coil has ' + N + ' conductors, each carrying ' + I + ' A. That side is ' + l + ' mm long and lies at right angles to a field of ' + num(B) + ' T. Find the total force on that side.' + dpNote(2), F, { dp: 2, unit: 'N', v: 'coil', g: { N: N, B: B, I: I, l: l / 1000 } },
        [l + ' mm = ' + num(l / 1000) + ' m.', 'On one conductor: F = BIl = ' + num(B) + ' ' + TIMES + ' ' + I + ' ' + TIMES + ' ' + num(l / 1000) + ' = ' + num(B * I * l / 1000, 6) + ' N.', 'The ' + N + ' conductors push together: ' + N + ' ' + TIMES + ' ' + num(B * I * l / 1000, 6) + ' = ' + num(F, 2) + ' N.']);
    }
    var lc, Bm;
    do { F = R.int(1, 50) / 10; I = R.int(5, 50); lc = R.int(5, 50); Bm = F / (I * lc / 100) * 1000; } while (Bm < 50 || Bm > 1500);
    return number('A conductor carrying ' + I + ' A has ' + lc + ' cm at right angles to a field. The force on it is ' + num(F) + ' N. Find the flux density in millitesla.' + dpNote(1), Bm, { dp: 1, unit: 'mT', v: 'find-B', g: { F: F, I: I, l: lc / 100 } },
      [lc + ' cm = ' + num(lc / 100) + ' m.', 'Rearrange F = BIl: B = F ' + DIV + ' (Il) = ' + num(F) + ' ' + DIV + ' (' + I + ' ' + TIMES + ' ' + num(lc / 100) + ') = ' + num(Bm / 1000, 5) + ' T.', 'That is ' + num(Bm, 1) + ' mT.']);
  });
  skill('me-elec', 'me-torque', 'Torque on a coil', { calc: true, hint: formula('T = BIAN, with A in m²') }, function (L, R) {
    var B = R.int(2, 20) * 0.05, I = R.int(2, 40) / 2, N = R.int(1, 50) * 10, A, T;
    var Nm = 'N m';
    if (L === 1) {
      A = R.pick([0.005, 0.01, 0.012, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05]); T = B * I * A * N;
      return number('A coil of ' + N + ' turns has an area of ' + num(A) + ' m² and carries ' + num(I) + ' A in a field of ' + num(B) + ' T. Find the greatest torque on it.' + dpNote(2), T, { dp: 2, unit: Nm, v: 'T', g: { B: B, I: I, A: A, N: N } },
        ['T = BIAN = ' + num(B) + ' ' + TIMES + ' ' + num(I) + ' ' + TIMES + ' ' + num(A) + ' ' + TIMES + ' ' + N + ' = ' + num(T, 2) + ' N m.']);
    }
    if (L === 2) {
      var a = R.int(5, 30), b = R.int(5, 30); A = a * b * 1e-4; T = B * I * A * N;
      return number('A rectangular coil ' + a + ' cm by ' + b + ' cm has ' + N + ' turns. It carries ' + num(I) + ' A in a field of ' + num(B) + ' T. Find the greatest torque on it.' + dpNote(2), T, { dp: 2, unit: Nm, v: 'cm', g: { B: B, I: I, A: A, N: N } },
        ['A = ' + num(a / 100) + ' ' + TIMES + ' ' + num(b / 100) + ' = ' + num(A) + ' m². Turn the centimetres into metres first.', 'T = BIAN = ' + num(B) + ' ' + TIMES + ' ' + num(I) + ' ' + TIMES + ' ' + num(A) + ' ' + TIMES + ' ' + N + ' = ' + num(T, 2) + ' N m.']);
    }
    var am, bm, want = R.bool() ? 'find-I' : 'find-B', val;
    do {
      am = R.int(10, 60) * 5; bm = R.int(10, 60) * 5; A = am * bm * 1e-6; T = R.int(1, 60);
      val = want === 'find-I' ? T / (B * A * N) : T / (I * A * N);
    } while (want === 'find-I' ? (val < 0.1 || val > 50) : (val < 0.05 || val > 1.5));
    var aLine = 'A = ' + num(am / 1000) + ' ' + TIMES + ' ' + num(bm / 1000) + ' = ' + num(A, 6) + ' m².';
    if (want === 'find-I') return number('A rectangular coil ' + am + ' mm by ' + bm + ' mm has ' + N + ' turns in a field of ' + num(B) + ' T. What current gives a greatest torque of ' + T + ' N m?' + dpNote(2), val, { dp: 2, unit: 'A', v: 'find-I', g: { B: B, T: T, A: A, N: N } },
      [aLine, 'Rearrange T = BIAN: I = T ' + DIV + ' (BAN).', 'I = ' + T + ' ' + DIV + ' (' + num(B) + ' ' + TIMES + ' ' + num(A, 6) + ' ' + TIMES + ' ' + N + ') = ' + num(val, 2) + ' A.']);
    return number('A rectangular coil ' + am + ' mm by ' + bm + ' mm has ' + N + ' turns and carries ' + num(I) + ' A. Its greatest torque is ' + T + ' N m. Find the flux density.' + dpNote(3), val, { dp: 3, unit: 'T', v: 'find-B', g: { I: I, T: T, A: A, N: N } },
      [aLine, 'Rearrange T = BIAN: B = T ' + DIV + ' (IAN).', 'B = ' + T + ' ' + DIV + ' (' + num(I) + ' ' + TIMES + ' ' + num(A, 6) + ' ' + TIMES + ' ' + N + ') = ' + num(val, 3) + ' T.']);
  });
  skill('me-elec', 'me-emf', 'EMF of a rotating coil', { calc: true, keys: [MINUS], hint: formula('E_max = 2' + PI + 'nNBA, with n in revolutions per second and A in m².  E = E_max sin ' + THETA) }, function (L, R) {
    var N = R.int(2, 15) * 10, B = R.int(2, 12) * 0.05, n, A, E;
    if (L === 1) {
      n = R.int(5, 50); A = R.pick([0.002, 0.004, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03]); E = 2 * Math.PI * n * N * B * A;
      return number('A coil of ' + N + ' turns and area ' + num(A) + ' m² turns at ' + n + ' rev/s in a field of ' + num(B) + ' T. Find its peak EMF.' + dpNote(1), E, { dp: 1, unit: 'V', v: 'Emax', g: { n: n, N: N, B: B, A: A } },
        ['E_max = 2' + PI + 'nNBA = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + n + ' ' + TIMES + ' ' + N + ' ' + TIMES + ' ' + num(B) + ' ' + TIMES + ' ' + num(A) + ' = ' + num(E, 1) + ' V.']);
    }
    var rpm = R.int(3, 30) * 100, cm = R.int(4, 80) * 5; n = rpm / 60; A = cm * 1e-4; E = 2 * Math.PI * n * N * B * A;
    var g = { n: n, N: N, B: B, A: A };
    var conv = [rpm + ' rev/min ' + DIV + ' 60 = ' + num(n, 4) + ' rev/s.', cm + ' cm² = ' + cm + ' ' + TIMES + ' 10^{' + MINUS + '4} = ' + num(A) + ' m².'];
    var eLine = 'E_max = 2' + PI + 'nNBA = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + num(n, 4) + ' ' + TIMES + ' ' + N + ' ' + TIMES + ' ' + num(B) + ' ' + TIMES + ' ' + num(A) + ' = ' + num(E, L === 2 ? 1 : 3) + ' V.';
    var coil = 'A coil of ' + N + ' turns, each of ' + cm + ' cm², turns at ' + rpm + ' rev/min in a field of ' + num(B) + ' T.';
    if (L === 2) return number(coil + ' Find its peak EMF.' + dpNote(1), E, { dp: 1, unit: 'V', v: 'Emax', g: g }, conv.concat([eLine]));
    if (R.bool()) {
      var th = R.pick([15, 20, 30, 40, 45, 60, 75, 110, 120, 135, 150, 210, 225, 240, 300, 330]), s = Math.sin(th * Math.PI / 180), e = E * s;
      g.th = th;
      return number(coil + ' Find the EMF when it has turned ' + th + DEG + ' from the position where the EMF is zero.' + dpNote(1), e, { dp: 1, unit: 'V', v: 'angle', g: g },
        conv.concat([eLine, 'E = E_max sin ' + THETA + ' = ' + num(E, 3) + ' ' + TIMES + ' sin ' + th + DEG + ' = ' + num(E, 3) + ' ' + TIMES + ' ' + br(s, 6) + ' = ' + num(e, 1) + ' V.'].concat(th > 180 ? ['Past 180' + DEG + ' the sides cut the field the other way, so the EMF is negative.'] : [])));
    }
    var target = R.int(4, 60) * 5, ns = target / (2 * Math.PI * N * B * A);
    return number('A coil of ' + N + ' turns, each of ' + cm + ' cm², turns in a field of ' + num(B) + ' T. How fast must it turn, in rev/s, for a peak EMF of ' + target + ' V?' + dpNote(2), ns, { dp: 2, unit: 'rev/s', v: 'find-n', g: { E: target, N: N, B: B, A: A } },
      [conv[1], 'Rearrange E_max = 2' + PI + 'nNBA: n = E_max ' + DIV + ' (2' + PI + 'NBA).', 'n = ' + target + ' ' + DIV + ' (2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + N + ' ' + TIMES + ' ' + num(B) + ' ' + TIMES + ' ' + num(A) + ') = ' + num(ns, 2) + ' rev/s.']);
  });
  // Lesson 12: AC, sine waves and phasors.
  skill('me-elec', 'me-sine-eq', 'Sine wave equations', { calc: true, keys: [MINUS], hint: formula('v = V_m sin(ωt + φ).  f = ω ' + DIV + ' 2' + PI + '.  T = 1 ' + DIV + ' f.  degrees = radians ' + TIMES + ' 180 ' + DIV + ' ' + PI) }, function (L, R) {
    var Vm = R.pick([10, 20, 50, 100, 150, 200, 325, 340]), f = R.pick([25, 50, 60, 100, 400]), w = round(2 * Math.PI * f, 1);
    var pd = R.sign() * R.pick([10, 15, 20, 30, 40, 45, 60, 75, 90]), pr = round(pd * Math.PI / 180, 3);
    var wave = 'v = ' + Vm + ' sin(' + num(w) + 't ' + (pr < 0 ? MINUS : '+') + ' ' + num(Math.abs(pr)) + ')';
    var said = 'A voltage follows ' + nb(wave) + ', with v in volts, t in seconds and the angle in radians.', g = { Vm: Vm, w: w, phi: pr };
    var fLine = 'f = ω ' + DIV + ' 2' + PI + ' = ' + num(w) + ' ' + DIV + ' ' + num(2 * Math.PI, 4) + ' = ' + num(w / (2 * Math.PI), L === 1 ? 1 : 3) + ' Hz.';
    if (L === 1) {
      if (R.bool()) return number(said + ' What is its amplitude?', Vm, { unit: 'V', v: 'amp', g: g }, ['The number in front of sin is the amplitude, the peak: ' + Vm + ' V.']);
      return number(said + ' Find its frequency.' + dpNote(1), w / (2 * Math.PI), { dp: 1, unit: 'Hz', v: 'f', g: g }, ['The number in front of t is ω = ' + num(w) + ' rad/s.', fLine]);
    }
    if (L === 2) {
      if (R.bool()) {
        var T = 2 * Math.PI / w * 1000;
        return number(said + ' Find its period in milliseconds.' + dpNote(2), T, { dp: 2, unit: 'ms', v: 'T', g: g },
          ['The number in front of t is ω = ' + num(w) + ' rad/s.', fLine, 'T = 1 ' + DIV + ' f = ' + num(T / 1000, 6) + ' s, which is ' + num(T, 2) + ' ms.']);
      }
      var d = pr * 180 / Math.PI;
      return number(said + ' Find its phase angle in degrees, negative if it lags.' + dpNote(1), d, { dp: 1, unit: DEG, v: 'phase', g: g },
        ['The number added inside the brackets is the phase: ' + PHI + ' = ' + num(pr) + ' rad.', 'In degrees: ' + num(pr) + ' ' + TIMES + ' 180 ' + DIV + ' ' + PI + ' = ' + num(d, 1) + DEG + '.',
          (d < 0 ? 'Negative, so the wave lags by ' : 'Positive, so the wave leads by ') + num(Math.abs(d), 1) + DEG + '.']);
    }
    var t = R.pick([0, 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15]) * (f === 400 ? 0.1 : f === 100 ? 0.5 : 1), ang = w * t / 1000 + pr, s = Math.sin(ang), v = Vm * s;
    g.t = t;
    return number(said + ' Find v when t = ' + num(t) + ' ms.' + dpNote(1), v, { dp: 1, unit: 'V', v: 'v', g: g },
      ['Set the calculator to RAD.', num(t) + ' ms = ' + num(t / 1000) + ' s.', 'ωt + ' + PHI + ' = ' + num(w) + ' ' + TIMES + ' ' + num(t / 1000) + ' + ' + br(pr) + ' = ' + num(ang, 4) + ' rad.',
        'sin ' + br(ang, 4) + ' = ' + num(s, 6) + '.', 'v = ' + Vm + ' ' + TIMES + ' ' + br(s, 6) + ' = ' + num(v, 1) + ' V.']);
  });
  skill('me-elec', 'me-rc-ac', 'An RC circuit on AC', { calc: true, hint: formula('X_C = 1 ' + DIV + ' (2' + PI + 'fC).  Z = ' + ROOT + '(R² + X_C²).  V_C = V ' + TIMES + ' X_C ' + DIV + ' Z.  lag = tan^{' + MINUS + '1}(R ' + DIV + ' X_C)') }, function (L, R) {
    var r, xc, z, f, C, V = R.pick([5, 10, 12, 20, 24]);
    var lagWhy = 'The current leads the input by tan^{' + MINUS + '1}(X_C ' + DIV + ' R), and V_C lags the current by 90' + DEG + '. So V_C lags the input by tan^{' + MINUS + '1}(R ' + DIV + ' X_C).';
    var zLine = function (dp) { return 'Z = ' + ROOT + '(R² + X_C²) = ' + ROOT + '(' + num(r) + '² + ' + num(xc, L === 1 ? null : 2) + '²) = ' + num(z, dp) + ' ' + OHM + '.'; };
    if (L === 1) {
      r = R.int(5, 100) * 10; xc = R.int(5, 100) * 10; z = Math.sqrt(r * r + xc * xc);
      var given = 'A ' + r + ' ' + OHM + ' resistor is in series with a capacitor whose reactance is ' + xc + ' ' + OHM + '.', g1 = { R: r, XC: xc };
      if (R.bool()) return number(given + ' Find the impedance.' + dpNote(1), z, { dp: 1, unit: OHM, v: 'Z', g: g1 }, [zLine(1)]);
      var lg = Math.atan(r / xc) * 180 / Math.PI;
      return number(given + ' The output is taken across the capacitor. By how many degrees does it lag the input?' + dpNote(1), lg, { dp: 1, unit: DEG, v: 'lag', g: g1 },
        [lagWhy, 'tan^{' + MINUS + '1}(' + r + ' ' + DIV + ' ' + xc + ') = ' + num(lg, 1) + DEG + '.']);
    }
    do {
      f = R.pick([50, 60, 400, 1000]); C = R.pick([0.1, 0.22, 0.47, 1, 2.2, 4.7, 10]); xc = 1 / (2 * Math.PI * f * C * 1e-6);
      r = R.pick([100, 150, 220, 330, 470, 500, 680, 1000, 1500, 2200]);
    } while (r / xc < 0.2 || r / xc > 5);
    z = Math.sqrt(r * r + xc * xc);
    var g = { R: r, C: C, f: f, V: V };
    var xLine = 'X_C = 1 ' + DIV + ' (2' + PI + 'fC) = 1 ' + DIV + ' (2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + num(C) + ' ' + TIMES + ' 10^{' + MINUS + '6}) = ' + num(xc, 2) + ' ' + OHM + '.';
    var circ = 'A ' + r + ' ' + OHM + ' resistor and a ' + num(C) + ' ' + MU + 'F capacitor are in series across a ' + V + ' V, ' + f + ' Hz supply. The output is taken across the capacitor.';
    if (L === 2) return number(circ + ' Find the impedance.' + dpNote(1), z, { dp: 1, unit: OHM, v: 'Z', g: g }, [xLine, zLine(1)]);
    if (R.bool()) {
      var vc = V * xc / z;
      return number(circ + ' Find the output voltage.' + dpNote(2), vc, { dp: 2, unit: 'V', v: 'Vc', g: g },
        [xLine, zLine(2), 'The same current flows through both: I = V ' + DIV + ' Z, and V_C = I X_C.', 'V_C = V ' + TIMES + ' X_C ' + DIV + ' Z = ' + V + ' ' + TIMES + ' ' + num(xc, 2) + ' ' + DIV + ' ' + num(z, 2) + ' = ' + num(vc, 2) + ' V.']);
    }
    var lag = Math.atan(r / xc) * 180 / Math.PI;
    return number(circ + ' By how many degrees does the output lag the input?' + dpNote(1), lag, { dp: 1, unit: DEG, v: 'lag', g: g },
      [xLine, lagWhy, 'tan^{' + MINUS + '1}(' + r + ' ' + DIV + ' ' + num(xc, 2) + ') = ' + num(lag, 1) + DEG + '.']);
  });
  skill('me-elec', 'me-phasor', 'Adding sine waves as phasors', { calc: true, keys: [MINUS], hint: rule('Split each wave into a horizontal part, V cos ' + PHI + ', and an upright part, V sin ' + PHI + '. Add the parts, or subtract them. The size is ' + ROOT + '(x² + y²). The angle is tan^{' + MINUS + '1}(y ' + DIV + ' x), with 180' + DEG + ' added or taken away when x is negative.') }, function (L, R) {
    var A, B, a, b, sub, x, y, size, ang;
    var wave = function (amp, deg) { return amp + ' sin(ωt' + (deg ? ' ' + (deg < 0 ? MINUS : '+') + ' ' + Math.abs(deg) + DEG : '') + ')'; };
    if (L === 1) {
      A = R.int(2, 30) * 5; B = R.int(2, 30) * 5; b = R.bool() ? 90 : -90; size = Math.sqrt(A * A + B * B);
      var two = 'v_1 = ' + wave(A, 0) + ' and v_2 = ' + wave(B, b);
      if (R.bool()) return number('Two voltages ' + nb(two) + ' are added. Find the amplitude of the sum.' + dpNote(1), size, { dp: 1, unit: 'V', v: 'size90', g: { A: A, a: 0, B: B, b: b, sub: false } },
        ['They are 90' + DEG + ' apart, so the phasors make a right angle.', 'Size = ' + ROOT + '(' + A + '² + ' + B + '²) = ' + ROOT + (A * A + B * B) + ' = ' + num(size, 1) + ' V.']);
      ang = Math.atan(B / A) * 180 / Math.PI * (b < 0 ? -1 : 1);
      return number('Two voltages ' + nb(two) + ' are added. Find the phase angle of the sum in degrees, negative if it lags.' + dpNote(1), ang, { dp: 1, unit: DEG, v: 'phase90', g: { A: A, a: 0, B: B, b: b, sub: false } },
        ['v_1 lies along the horizontal and v_2 points straight ' + (b > 0 ? 'up' : 'down') + '.', 'tan^{' + MINUS + '1}(' + B + ' ' + DIV + ' ' + A + ') = ' + num(Math.abs(ang), 1) + DEG + ', ' + (b > 0 ? 'above the horizontal, so it leads: ' : 'below the horizontal, so it lags: ') + num(ang, 1) + DEG + '.']);
    }
    do {
      A = R.int(4, 30) * 5; B = R.int(4, 30) * 5; a = R.int(-18, 18) * 5; b = R.int(-18, 18) * 5; sub = L === 3 && R.bool();
      var s = sub ? -1 : 1;
      x = A * Math.cos(rad(a)) + s * B * Math.cos(rad(b)); y = A * Math.sin(rad(a)) + s * B * Math.sin(rad(b));
      size = Math.hypot(x, y); ang = Math.atan2(y, x) * 180 / Math.PI;
    } while (a === b || Math.abs(x) < 2 || size < 5 || Math.abs(Math.abs(ang) - 180) < 0.5 || Math.abs(round(ang, 1)) < 0.05);
    var g = { A: A, a: a, B: B, b: b, sub: sub }, op = sub ? MINUS : '+';
    var pair = 'v_1 = ' + wave(A, a) + ' and v_2 = ' + wave(B, b);
    var ax = A * Math.cos(rad(a)), bx = B * Math.cos(rad(b)), ay = A * Math.sin(rad(a)), by = B * Math.sin(rad(b));
    var tf = function (fn, d) { return fn + (d < 0 ? '(' + num(d) + DEG + ')' : ' ' + d + DEG); };
    var parts = ['Horizontal parts: ' + A + ' ' + tf('cos', a) + ' ' + op + ' ' + B + ' ' + tf('cos', b) + ' = ' + num(ax, 3) + ' ' + op + ' ' + br(bx, 3) + ' = ' + num(x, 3) + '.',
      'Upright parts: ' + A + ' ' + tf('sin', a) + ' ' + op + ' ' + B + ' ' + tf('sin', b) + ' = ' + num(ay, 3) + ' ' + op + ' ' + br(by, 3) + ' = ' + num(y, 3) + '.'];
    var sizeLine = 'Size = ' + ROOT + '(' + br(x, 3) + '² + ' + br(y, 3) + '²) = ' + num(size, 1) + ' V.';
    if (L === 2) return number('Two voltages ' + nb(pair) + ' are added. Find the amplitude of the sum.' + dpNote(1), size, { dp: 1, unit: 'V', v: 'size', g: g }, parts.concat([sizeLine]));
    var what = sub ? 'v_1 ' + MINUS + ' v_2' : 'v_1 + v_2';
    if (R.bool()) return number('Two voltages are ' + nb(pair) + '. Find the amplitude of ' + nb(what) + '.' + dpNote(1), size, { dp: 1, unit: 'V', v: 'size', g: g },
      parts.concat([sizeLine]));
    var t0 = Math.atan(y / x) * 180 / Math.PI;
    var angLines = ['tan^{' + MINUS + '1}(' + num(y, 3) + ' ' + DIV + ' ' + br(x, 3) + ') = ' + num(t0, 1) + DEG + '.'];
    if (x < 0) angLines.push('The horizontal part is negative, so the phasor points to the left. ' + (y >= 0 ? 'Add 180' + DEG : 'Take away 180' + DEG) + ': ' + num(ang, 1) + DEG + '.');
    angLines.push((ang < 0 ? 'Negative, so the result lags by ' : 'Positive, so the result leads by ') + num(Math.abs(ang), 1) + DEG + '.');
    return number('Two voltages are ' + nb(pair) + '. Find the phase angle of ' + nb(what) + ' in degrees, negative if it lags.' + dpNote(1), ang, { dp: 1, unit: DEG, v: 'phase', g: g }, parts.concat(angLines));
  });
