// Problem generator (Dan, 3 Dec: "The only way to get better at something is to do it over and over
// again"): the skills he ticks, a fresh problem on every tap, for as long as he likes. Every
// problem is made here by code: the numbers are picked, the answer is this file's own sum, and the
// working is written from the same numbers. Claude is never asked, so a problem is instant, the
// supply never runs out, and an answer is never a guess. The screen is 57-generator.js.
//
// Pure: no DOM, so Node runs every skill (tests/drill.test.mjs).
//   U.drill.groups  -> [{id, title, skills: [skill]}]   in the menu's order, grouped as the courses are
//   U.drill.skill(id) -> {id, name, group, calc, keys, hint: {label, text} | null} | null
//       calc: the calculator button is offered; keys: extra keys under the box ('−', '/', 'x', '²',
//       '(', ')'); an expr problem's own keys, when it has them, take their place
//   U.drill.LEVELS  -> ['Easy', 'Medium', 'Hard']
//   U.drill.make(id, level 1..3, rand?) -> problem | null
//       {skill, level, q, kind: 'number' | 'fraction' | 'expr', answer (as it reads), steps: [line],
//        value, dp, unit (a number);  frac: {n, d} (a fraction);  v (which form), g (the givens)}
//   U.drill.grade(text, problem) -> {state: 'right' | 'wrong' | 'empty' | 'unreadable' | 'lowest' | 'decimal' | 'form', unit?, prefix?, say?}
//       a number is right to the places the question asks for (U.cards.gradeTyped); a fraction is
//       right in its lowest terms, proper, improper or mixed ('lowest': the right value, not yet
//       in lowest terms; 'decimal': a decimal typed where a fraction is asked for). An expression
//       (kind 'expr': {answer, key, poly, form: 'expanded' | 'factorised', linear, vars, keys}) is
//       right when it is the same polynomial in the form asked for; the same in another form is
//       'form', with what to do next in `say`
//   U.drill.readExpr(text, vars?) -> {tree, poly} | {bad} | {empty}   typed algebra read, never run
//   U.drill.rng(seed) -> rand   a seeded generator, for tests
//   U.drill.sets -> [{id: 'all' | 'calculus', title, groups}]   the topics as the menu shows them:
//       every skill by topic, and Ready for calculus, five topics of the same skills
//   U.drill.pick(ids, last?, rand?, setId?) -> skill id | null   the next problem's skill from the ones he
//       ticked (Dan, 4 Dec: "tick multiple categories… random examples based on the categories that
//       have been chosen"): each ticked topic of the set (default 'all') as likely as any other, then
//       each of its ticked skills;
//       never `last` twice running while another skill is ticked. null when none is a skill.
// Text marks the screen draws (57-generator.js): digits/digits and {{top|bottom}} are a fraction,
// ^{…} is a power, X_L a subscript (U.inline). An expression in a question has no-break spaces.
(function () {
  'use strict';
  var MINUS = '−', TIMES = '×', DIV = '÷', PI = 'π', ROOT = '√', DEG = '°', OHM = 'Ω', MU = 'µ', PHI = 'φ', THETA = 'θ';
  var LEVELS = ['Easy', 'Medium', 'Hard'];

  // ---------- numbers ----------
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function dice(rand) {
    var R = {
      int: function (lo, hi) { return lo + Math.floor(rand() * (hi - lo + 1)); },
      pick: function (list) { return list[Math.floor(rand() * list.length)]; },
      bool: function () { return rand() < 0.5; },
      // a whole number in [lo, hi] that is not 0 (nor any of the others given)
      nz: function (lo, hi, not) { var x; do { x = R.int(lo, hi); } while (x === 0 || (not && not.indexOf(x) >= 0)); return x; },
      sign: function () { return rand() < 0.5 ? -1 : 1; },
    };
    return R;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
  // Rounded to dp places, a half going away from zero, as a calculator shows it.
  function round(x, dp) {
    var k = Math.pow(10, dp), s = x < 0 ? -1 : 1;
    return s * Math.round(Math.abs(x) * k + 1e-7) / k;
  }
  // The fewest places (up to max) that show x exactly.
  function places(x, max) {
    for (var d = 0; d <= (max == null ? 6 : max); d++) if (Math.abs(round(x, d) - x) < 1e-9) return d;
    return max == null ? 6 : max;
  }
  // A number as it reads: a true minus sign, the places given (or as few as show it exactly).
  function num(x, dp) {
    var d = dp == null ? places(x, 6) : dp >= 4 ? places(round(x, dp), dp) : dp, v = round(x, d);
    if (Object.is(v, -0) || Math.abs(v) < 1e-12) v = 0;
    var s = Math.abs(v).toFixed(d);
    return (v < 0 ? MINUS : '') + s;
  }
  // The same in plain keyboard characters, for the checker.
  function plain(x, dp) { return num(x, dp).replace(MINUS, '-'); }
  // A negative number in brackets inside a sum: 5 − (−3).
  function br(x, dp) { return x < 0 ? '(' + num(x, dp) + ')' : num(x, dp); }
  function plural(n, one, many) { return n === 1 ? one : many; }
  function dpNote(dp) { return ' Give your answer to ' + dp + ' decimal ' + plural(dp, 'place', 'places') + '.'; }

  // ---------- fractions ----------
  function F(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  // As written, not reduced: "6/8", "−3/4", "5" for a whole one.
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } return d === 1 ? num(n) : (n < 0 ? MINUS : '') + Math.abs(n) + '/' + d; }
  function frs(f) { return fr(f.n, f.d); }
  // A mixed number as written: "1 3/4".
  function mixed(w, n, d) { return w + ' ' + n + '/' + d; }
  // The lines that take n/d to its lowest terms (none when it is there already).
  function reduceSteps(n, d) {
    var g = gcd(n, d);
    if (d === 1 || g === 1) return [];
    return ['Divide the top and the bottom by ' + g + ': ' + fr(n, d) + ' = ' + fr(n / g, d / g) + '.'];
  }

  // ---------- problems ----------
  // Long whole numbers in threes, as they are written: 250 000. (The checker reads either.)
  function grouped(s) {
    return String(s).replace(/(^|[^\d.])(\d{5,})/g, function (all, pre, digits) { return pre + digits.replace(/\B(?=(\d{3})+$)/g, '\u202f'); });
  }
  var NOTE = / Give your answer to (?:\d decimal places?|the nearest whole turn)\./;
  function number(q, value, o, steps) {
    o = o || {};
    var dp = o.dp == null ? places(value, 6) : o.dp, v = round(value, dp), unit = o.unit || '';
    // An answer that comes out exactly is asked for exactly: no rounding note, no padding zeros.
    if (o.dp != null && Math.abs(v - value) < 1e-9) {
      var exact = places(v, dp), padded = num(v, dp), bare = num(v, exact);
      q = q.replace(NOTE, '');
      if (exact < dp) steps = steps.map(function (s) { return s.split(padded).join(bare); });
      dp = exact;
    }
    return { kind: 'number', q: grouped(q), value: v, dp: dp, unit: unit, answer: grouped(num(v, dp)) + (unit ? (unit === '%' || unit === DEG ? '' : ' ') + unit : ''),
      key: plain(v, dp) + (unit ? ' ' + unit : ''), steps: steps.map(grouped), v: o.v || '', g: o.g || null };
  }
  function fraction(q, f, steps, o) {
    o = o || {};
    f = F(f.n, f.d);
    return { kind: 'fraction', q: q, frac: f, answer: frs(f), steps: steps, v: o.v || '', g: o.g || null };
  }
  // A proper fraction in its lowest terms with a bottom in [lo, hi].
  function proper(R, lo, hi) {
    var d, n;
    do { d = R.int(lo, hi); n = R.int(1, d - 1); } while (gcd(n, d) !== 1);
    return { n: n, d: d };
  }

  // ---------- expressions: algebra typed as an answer ----------
  // A typed answer in x (and h) is read into a polynomial: {"i,j": coefficient} for x^i h^j. It is read
  // by this tokenizer and parser, never run as code. Two answers are the same when their polynomials
  // are; the form a skill asks for (multiplied out, or factorised) is read from how it was written.
  var SUPS = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
  function lex(text, vars) {
    var s = String(text == null ? '' : text).replace(/[−‒–—]/g, '-').replace(/[×·∙*]/g, '*').replace(/÷/g, '/').replace(/[  ]/g, ' ');
    var out = [], i = 0, m;
    while (i < s.length) {
      var ch = s[i], low = ch.toLowerCase();
      if (ch === ' ') { i++; continue; }
      if ((m = /^(?:\d+(?:\.\d+)?|\.\d+)/.exec(s.slice(i)))) { out.push({ t: 'n', v: Number(m[0]) }); i += m[0].length; continue; }
      if (SUPS[ch] != null) { var d = ''; while (i < s.length && SUPS[s[i]] != null) d += SUPS[s[i++]]; out.push({ t: '^' }, { t: 'n', v: Number(d) }); continue; }
      if (/[a-z]/i.test(ch)) { if (vars.indexOf(low) < 0) return null; out.push({ t: 'v', v: low }); i++; continue; }
      if ('+-*/^()'.indexOf(ch) >= 0) { out.push({ t: ch }); i++; continue; }
      if (ch === '{' || ch === '[') { out.push({ t: '(' }); i++; continue; }
      if (ch === '}' || ch === ']') { out.push({ t: ')' }); i++; continue; }
      return null;
    }
    return out;
  }
  // Nodes: num, var, br (a bracket), neg, pow {b, n}, inv (÷ a number), mul {f}, sum {terms: [{neg, e}]}.
  function parse(tokens) {
    var i = 0;
    function peek(t) { return tokens[i] && tokens[i].t === t; }
    function sum() {
      var terms = [], neg = false;
      if (peek('+') || peek('-')) { neg = tokens[i].t === '-'; i++; }
      terms.push({ neg: neg, e: product() });
      while (peek('+') || peek('-')) { neg = tokens[i].t === '-'; i++; terms.push({ neg: neg, e: product() }); }
      return terms.length === 1 && !terms[0].neg ? terms[0].e : { k: 'sum', terms: terms };
    }
    // 3x, x(x + 1), (x + 1)(x + 2) and (x + 1)2 multiply without a sign; a number after x needs one.
    function product() {
      var f = [power()];
      for (;;) {
        if (peek('*')) { i++; f.push(power()); }
        else if (peek('/')) { i++; f.push({ k: 'inv', e: power() }); }
        else if (peek('v') || peek('(') || (peek('n') && tokens[i - 1].t === ')')) f.push(power());
        else break;
      }
      return f.length === 1 ? f[0] : { k: 'mul', f: f };
    }
    function power() {
      var b = atom();
      while (peek('^')) {
        i++;
        var e = atom(), n = e.k === 'num' ? e.v : e.k === 'br' && e.e.k === 'num' ? e.e.v : -1;
        if (!(n >= 0 && n <= 9 && n === Math.round(n))) throw new Error('power');
        b = { k: 'pow', b: b, n: n };
      }
      return b;
    }
    function atom() {
      var t = tokens[i];
      if (!t) throw new Error('end');
      i++;
      if (t.t === 'n') return { k: 'num', v: t.v };
      if (t.t === 'v') return { k: 'var', v: t.v };
      if (t.t === '-') return { k: 'neg', e: power() };
      if (t.t === '(') { var e = sum(); if (!peek(')')) throw new Error('bracket'); i++; return { k: 'br', e: e }; }
      throw new Error('token');
    }
    var tree = sum();
    if (i !== tokens.length) throw new Error('left over');
    return tree;
  }
  function tidy(o) { for (var k in o) if (Math.abs(o[k]) < 1e-9) delete o[k]; return o; }
  function pc(c) { var o = {}; o['0,0'] = c; return tidy(o); }
  function padd(a, b, s) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = (o[k] || 0) + (s == null ? 1 : s) * b[k]; return tidy(o); }
  function pmul(a, b) {
    var o = {};
    for (var k in a) for (var j in b) {
      var x = k.split(','), y = j.split(','), key = (+x[0] + +y[0]) + ',' + (+x[1] + +y[1]);
      o[key] = (o[key] || 0) + a[k] * b[j];
    }
    return tidy(o);
  }
  function poly(n) {
    if (n.k === 'num') return pc(n.v);
    if (n.k === 'var') { var o = {}; o[n.v === 'x' ? '1,0' : '0,1'] = 1; return o; }
    if (n.k === 'br') return poly(n.e);
    if (n.k === 'neg') return pmul(pc(-1), poly(n.e));
    if (n.k === 'pow') { var r = pc(1), b = poly(n.b); for (var j = 0; j < n.n; j++) r = pmul(r, b); return r; }
    if (n.k === 'inv') { var c = poly(n.e), keys = Object.keys(c); if (keys.length !== 1 || keys[0] !== '0,0') throw new Error('divide'); return pc(1 / c['0,0']); }
    if (n.k === 'mul') return n.f.reduce(function (acc, f) { return pmul(acc, poly(f)); }, pc(1));
    return n.terms.reduce(function (acc, t) { return padd(acc, poly(t.e), t.neg ? -1 : 1); }, {});
  }
  function psame(a, b) {
    var k;
    for (k in a) if (Math.abs(a[k] - (b[k] || 0)) > 1e-9) return false;
    for (k in b) if (!(k in a)) return false;
    return true;
  }
  function readExpr(text, vars) {
    var toks = lex(text, vars || ['x']);
    if (!toks) return { bad: true };
    if (!toks.length) return { empty: true };
    try { var tree = parse(toks); return { tree: tree, poly: poly(tree) }; } catch (e) { return { bad: true }; }
  }
  function bracketed(n) {
    return !!n && (n.k === 'br' || (n.e && bracketed(n.e)) || (n.b && bracketed(n.b)) || (n.f && n.f.some(bracketed)) || (n.terms && n.terms.some(function (t) { return bracketed(t.e); })));
  }
  // Multiplied out: no brackets, and no two terms the same power (the like terms collected).
  function expandedForm(tree) {
    if (bracketed(tree)) return 'brackets';
    var seen = {}, terms = tree.k === 'sum' ? tree.terms.map(function (t) { return t.e; }) : [tree];
    for (var j = 0; j < terms.length; j++) {
      var keys = Object.keys(poly(terms[j]));
      if (keys.length !== 1 || seen[keys[0]]) return 'collect';
      seen[keys[0]] = true;
    }
    return '';
  }
  // A bracket that still holds a common factor: a number above 1, or an x or h in every term.
  function hasCommon(p) {
    var g = 0, minX = Infinity, minH = Infinity, whole = true;
    Object.keys(p).forEach(function (k) {
      var c = p[k], e = k.split(',');
      if (Math.abs(c - Math.round(c)) > 1e-9) whole = false; else g = gcd(g, Math.round(c));
      minX = Math.min(minX, +e[0]); minH = Math.min(minH, +e[1]);
    });
    return (whole && g > 1) || minX > 0 || minH > 0;
  }
  // Factorised: one product (a minus in front allowed) with a bracket of two or more terms, and no
  // bracket still holding a common factor; `linear`: every such bracket no higher than x itself.
  function factorisedForm(tree, linear) {
    var n = tree;
    if (n.k === 'sum') { if (n.terms.length !== 1) return 'sum'; n = n.terms[0].e; }
    while (n.k === 'neg') n = n.e;
    var parts = (n.k === 'mul' ? n.f : [n]).map(function (f) {
      var b = f.k === 'pow' ? f.b : f;
      while (b.k === 'neg') b = b.e;
      return b.k === 'br' ? poly(b.e) : null;
    }).filter(function (p) { return p && Object.keys(p).length >= 2; });
    if (!parts.length) return 'sum';
    for (var j = 0; j < parts.length; j++) {
      if (hasCommon(parts[j])) return 'common';
      if (linear && Object.keys(parts[j]).some(function (k) { return +k.split(',')[0] > 1; })) return 'linear';
    }
    return '';
  }
  // A polynomial as it is written: highest power first, x before h, true minus signs, ^{n} for powers.
  function mono(ex, eh) { return (ex ? 'x' + (ex > 1 ? '^{' + ex + '}' : '') : '') + (eh ? 'h' + (eh > 1 ? '^{' + eh + '}' : '') : ''); }
  function pstr(p) {
    var keys = Object.keys(p).sort(function (a, b) {
      var x = a.split(',').map(Number), y = b.split(',').map(Number);
      return (y[0] + y[1]) - (x[0] + x[1]) || y[0] - x[0];
    });
    if (!keys.length) return '0';
    return keys.map(function (k, j) {
      var c = p[k], e = k.split(',').map(Number), lit = mono(e[0], e[1]), a = Math.abs(c), body = (a === 1 && lit ? '' : num(a)) + lit;
      return j === 0 ? (c < 0 ? MINUS : '') + body : (c < 0 ? ' ' + MINUS + ' ' : ' + ') + body;
    }).join('');
  }
  // What a keyboard types for an answer as written: x^2, plain minus signs, no spaces.
  function keyOf(s) { return s.replace(/\^\{(\d+)\}/g, '^$1').replace(/−/g, '-').replace(/\s+/g, ''); }
  // ax + b as a polynomial (plin); a term list [[coefficient, power of x, power of h]] as one.
  function plin(a, b) { return padd(pmul(pc(a), { '1,0': 1 }), pc(b)); }
  function pterms(list) { var o = {}; list.forEach(function (t) { var k = t[1] + ',' + (t[2] || 0); o[k] = (o[k] || 0) + t[0]; }); return tidy(o); }
  // An answer to type as algebra. form: 'expanded' | 'factorised'; linear: factorised into first-power brackets.
  function expr(q, answer, steps, o) {
    o = o || {};
    var key = keyOf(answer), r = readExpr(key, o.vars || ['x']);
    return { kind: 'expr', q: q, answer: answer, key: key, poly: r.poly, form: o.form, linear: !!o.linear, vars: o.vars || ['x'], keys: o.keys || null, steps: steps, v: o.v || '', g: o.g || null };
  }

  var SK = [];
  function skill(group, id, name, o, make) { SK.push({ group: group, id: id, name: name, calc: !!o.calc, keys: o.keys || [], hint: o.hint || null, make: make }); }
  function formula(text) { return { label: 'Formula', text: text }; }
  function rule(text) { return { label: 'Rule', text: text }; }

  // ======================================================================= Fractions
  skill('fractions', 'frac-simplify', 'Simplifying fractions', { keys: ['/'], hint: rule('Divide the top and the bottom by the highest number that goes into both.') }, function (L, R) {
    var f = L === 3 ? (function () { var x; do { x = { d: R.int(3, 12), n: R.int(2, 30) }; } while (gcd(x.n, x.d) !== 1 || x.n === x.d || x.n < x.d && R.bool()); return x; })() : proper(R, 2, L === 1 ? 9 : 12);
    var k = L === 1 ? R.int(2, 5) : L === 2 ? R.int(4, 12) : R.int(6, 15), n = f.n * k, d = f.d * k;
    return fraction('Simplify ' + fr(n, d) + '. Give it in its lowest terms.', f,
      ['The highest number that goes into both ' + n + ' and ' + d + ' is ' + k + '.', n + ' ' + DIV + ' ' + k + ' = ' + f.n + ' and ' + d + ' ' + DIV + ' ' + k + ' = ' + f.d + '.', 'So ' + fr(n, d) + ' = ' + frs(f) + '.'], { g: { n: n, d: d } });
  });

  // a/b (+ or −) c/d, with the working.
  function addSub(R, L, sign) {
    var a, b, out, op = sign > 0 ? '+' : MINUS;
    for (;;) {
      if (L === 1) { a = proper(R, 3, 12); b = { n: R.int(1, a.d - 1), d: a.d }; if (gcd(b.n, b.d) !== 1) continue; }
      else if (L === 2) { a = proper(R, 2, 8); b = proper(R, 2, 8); }
      else { a = proper(R, 4, 15); b = proper(R, 4, 15); }
      if (L > 1 && a.d === b.d) continue;
      if (L === 3 && gcd(a.d, b.d) === 1) continue;                 // a common bottom smaller than the product
      out = a.n * b.d + sign * b.n * a.d;
      if (out === 0) continue;
      if (sign < 0 && L < 3 && out < 0) continue;                   // a negative answer only at Hard
      break;
    }
    var q = 'Work out ' + fr(a.n, a.d) + ' ' + op + ' ' + fr(b.n, b.d) + '. Give your answer in its lowest terms.', steps = [], top, bottom;
    if (a.d === b.d) {
      top = a.n + sign * b.n; bottom = a.d;
      steps.push('The bottoms are the same, so ' + (sign > 0 ? 'add' : 'subtract') + ' the tops: ' + a.n + ' ' + op + ' ' + b.n + ' = ' + num(top) + '.');
      steps.push('That gives ' + fr(top, bottom) + '.');
    } else {
      bottom = lcm(a.d, b.d);
      var A = a.n * (bottom / a.d), B = b.n * (bottom / b.d);
      top = A + sign * B;
      steps.push('The lowest number both ' + a.d + ' and ' + b.d + ' go into is ' + bottom + '.');
      var same = function (f, T) { return f.d === bottom ? fr(f.n, f.d) + ' already has that bottom' : fr(f.n, f.d) + ' = ' + fr(T, bottom); };
      steps.push(a.d === bottom ? fr(b.n, b.d) + ' = ' + fr(B, bottom) + ', and ' + same(a, A) + '.' : same(a, A) + ', and ' + same(b, B) + '.');
      steps.push(A + ' ' + op + ' ' + B + ' = ' + num(top) + ', so the answer is ' + fr(top, bottom) + '.');
    }
    steps = steps.concat(reduceSteps(top, bottom));
    return fraction(q, { n: top, d: bottom }, steps, { g: { a: a, b: b, sign: sign } });
  }
  skill('fractions', 'frac-add', 'Adding fractions', { keys: ['/'], hint: rule('Give both fractions the same bottom. Then add the tops and keep the bottom.') }, function (L, R) { return addSub(R, L, 1); });
  skill('fractions', 'frac-sub', 'Subtracting fractions', { keys: ['/', MINUS], hint: rule('Give both fractions the same bottom. Then subtract the tops and keep the bottom.') }, function (L, R) { return addSub(R, L, -1); });

  // A fraction to multiply or divide by: at Hard, sometimes a mixed number.
  function operand(R, L) {
    if (L === 3 && R.bool()) {
      var p = proper(R, 2, 6), w = R.int(1, 3);
      return { n: w * p.d + p.n, d: p.d, text: mixed(w, p.n, p.d), was: true };
    }
    var f = proper(R, 2, L === 1 ? 6 : 10);
    return { n: f.n, d: f.d, text: fr(f.n, f.d), was: false };
  }
  function improperSteps(list) {
    return list.filter(function (x) { return x.was; }).map(function (x) { return 'Write ' + x.text + ' as a top-heavy fraction: ' + fr(x.n, x.d) + '.'; });
  }
  skill('fractions', 'frac-mul', 'Multiplying fractions', { keys: ['/'], hint: rule('Multiply the tops. Multiply the bottoms. Then simplify.') }, function (L, R) {
    var a = operand(R, L), b = operand(R, L), n = a.n * b.n, d = a.d * b.d;
    var steps = improperSteps([a, b]);
    steps.push('Multiply the tops: ' + a.n + ' ' + TIMES + ' ' + b.n + ' = ' + n + '.');
    steps.push('Multiply the bottoms: ' + a.d + ' ' + TIMES + ' ' + b.d + ' = ' + d + '.');
    steps.push('That gives ' + fr(n, d) + '.');
    return fraction('Work out ' + a.text + ' ' + TIMES + ' ' + b.text + '. Give your answer in its lowest terms.', { n: n, d: d }, steps.concat(reduceSteps(n, d)), { g: { a: a, b: b } });
  });
  skill('fractions', 'frac-div', 'Dividing fractions', { keys: ['/'], hint: rule('Turn the second fraction upside down. Then multiply.') }, function (L, R) {
    var a = operand(R, L), b = operand(R, L), n = a.n * b.d, d = a.d * b.n;
    var steps = improperSteps([a, b]);
    steps.push('Turn ' + fr(b.n, b.d) + ' upside down and multiply: ' + fr(a.n, a.d) + ' ' + TIMES + ' ' + fr(b.d, b.n) + '.');
    steps.push('Tops: ' + a.n + ' ' + TIMES + ' ' + b.d + ' = ' + n + '. Bottoms: ' + a.d + ' ' + TIMES + ' ' + b.n + ' = ' + d + '.');
    steps.push('That gives ' + fr(n, d) + '.');
    return fraction('Work out ' + a.text + ' ' + DIV + ' ' + b.text + '. Give your answer in its lowest terms.', { n: n, d: d }, steps.concat(reduceSteps(n, d)), { g: { a: a, b: b } });
  });
  skill('fractions', 'frac-of', 'A fraction of an amount', { hint: rule('Divide by the bottom. Then multiply by the top.') }, function (L, R) {
    var f, amount;
    if (L === 1) { f = { n: 1, d: R.int(2, 10) }; amount = f.d * R.int(2, 12); }
    else if (L === 2) { do { f = proper(R, 3, 12); } while (f.n === 1); amount = f.d * R.int(2, 15); }
    else { do { f = proper(R, 3, 8); amount = R.int(10, 90); } while (f.n === 1 || f.d === 3 || f.d === 6 || f.d === 7 || amount % f.d === 0); }
    var part = amount / f.d, value = part * f.n;
    return number('Find ' + fr(f.n, f.d) + ' of ' + amount + '.', value, { g: { f: f, amount: amount } },
      [amount + ' ' + DIV + ' ' + f.d + ' = ' + num(part) + '.'].concat(f.n === 1 ? [] : [num(part) + ' ' + TIMES + ' ' + f.n + ' = ' + num(value) + '.']));
  });
  skill('fractions', 'frac-dec', 'Fractions to decimals', { calc: true, hint: rule('Divide the top by the bottom.') }, function (L, R) {
    var d = R.pick(L === 1 ? [2, 4, 5, 10, 20] : L === 2 ? [8, 16, 25, 40, 50] : [3, 6, 7, 9, 11, 12]), n;
    do { n = R.int(1, d - 1); } while (gcd(n, d) !== 1);
    var exact = L < 3, value = n / d;
    return number('Write ' + fr(n, d) + ' as a decimal.' + (exact ? '' : dpNote(3)), value, { dp: exact ? places(value, 4) : 3, g: { n: n, d: d } },
      [n + ' ' + DIV + ' ' + d + ' = ' + (exact ? num(value) : num(value, 5) + '…, which is ' + num(value, 3) + ' to 3 decimal places') + '.']);
  });

  // ======================================================================= Negative numbers
  function negTerms(R, L) {
    var hi = L === 1 ? 10 : L === 2 ? 20 : 50, a, b;
    do { a = R.nz(-hi, hi); b = R.nz(-hi, hi); } while (a > 0 && b > 0 || L === 1 && a < 0 && b < 0);
    return [a, b];
  }
  skill('negative-numbers', 'neg-add', 'Adding negatives', { keys: [MINUS], hint: rule('Adding a negative number is the same as subtracting it.') }, function (L, R) {
    var t = negTerms(R, L), a = t[0], b = t[1], c = L === 3 ? R.nz(-50, 50) : null, value = a + b + (c || 0);
    var steps = [];
    if (b < 0) steps.push('Adding ' + num(b) + ' is the same as subtracting ' + num(-b) + ': ' + num(a) + ' ' + MINUS + ' ' + num(-b) + ' = ' + num(a + b) + '.');
    else steps.push('Start at ' + num(a) + ' and go up ' + b + ': ' + num(a) + ' + ' + b + ' = ' + num(a + b) + '.');
    if (c != null) steps.push(c < 0 ? 'Then adding ' + num(c) + ' subtracts ' + num(-c) + ': ' + num(a + b) + ' ' + MINUS + ' ' + num(-c) + ' = ' + num(value) + '.' : 'Then go up ' + c + ': ' + num(a + b) + ' + ' + c + ' = ' + num(value) + '.');
    return number('Work out ' + num(a) + ' + ' + br(b) + (c != null ? ' + ' + br(c) : '') + '.', value, { g: { terms: [a, b].concat(c != null ? [c] : []) } }, steps);
  });
  skill('negative-numbers', 'neg-sub', 'Subtracting negatives', { keys: [MINUS], hint: rule('Subtracting a negative number is the same as adding it.') }, function (L, R) {
    var t = negTerms(R, L), a = t[0], b = t[1], c = L === 3 ? R.nz(-50, 50) : null, value = a - b - (c || 0);
    var steps = [];
    if (b < 0) steps.push('Subtracting ' + num(b) + ' is the same as adding ' + num(-b) + ': ' + num(a) + ' + ' + num(-b) + ' = ' + num(a - b) + '.');
    else steps.push('Start at ' + num(a) + ' and go down ' + b + ': ' + num(a) + ' ' + MINUS + ' ' + b + ' = ' + num(a - b) + '.');
    if (c != null) steps.push(c < 0 ? 'Then subtracting ' + num(c) + ' adds ' + num(-c) + ': ' + num(a - b) + ' + ' + num(-c) + ' = ' + num(value) + '.' : 'Then go down ' + c + ': ' + num(a - b) + ' ' + MINUS + ' ' + c + ' = ' + num(value) + '.');
    return number('Work out ' + num(a) + ' ' + MINUS + ' ' + br(b) + (c != null ? ' ' + MINUS + ' ' + br(c) : '') + '.', value, { g: { terms: [a, b].concat(c != null ? [c] : []) } }, steps);
  });
  function signLine(negs) {
    return negs === 0 ? 'No number is negative, so the answer is positive.' : negs === 1 ? 'One number is negative, so the answer is negative.'
      : negs === 2 ? 'Two negatives make a positive.' : 'Three negatives make a negative.';
  }
  skill('negative-numbers', 'neg-mul', 'Multiplying negatives', { keys: [MINUS], hint: rule('Two signs the same give a positive. Two different signs give a negative.') }, function (L, R) {
    var hi = L === 1 ? 10 : 12, list;
    do {
      list = [R.nz(-hi, hi, [1, -1]), R.nz(-hi, hi, [1, -1])];
      if (L === 3) list.push(R.nz(-6, 6, [1, -1]));
    } while (list.every(function (x) { return x > 0; }) || L === 1 && list.every(function (x) { return x < 0; }));
    var value = list.reduce(function (p, x) { return p * x; }, 1), negs = list.filter(function (x) { return x < 0; }).length;
    var sizes = list.map(function (x) { return Math.abs(x); });
    return number('Work out ' + list.map(function (x, i) { return i ? br(x) : num(x); }).join(' ' + TIMES + ' ') + '.', value, { g: { list: list } },
      ['Multiply the sizes: ' + sizes.join(' ' + TIMES + ' ') + ' = ' + Math.abs(value) + '.', signLine(negs), 'So the answer is ' + num(value) + '.']);
  });
  skill('negative-numbers', 'neg-div', 'Dividing negatives', { keys: [MINUS], hint: rule('Two signs the same give a positive. Two different signs give a negative.') }, function (L, R) {
    var hi = L === 1 ? 10 : L === 2 ? 12 : 20, b, qn;
    do { b = R.nz(-hi, hi, [1, -1]); qn = R.nz(-hi, hi, [1, -1]); } while (b > 0 && qn > 0 && b * qn > 0);
    var a = b * qn, negs = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0);
    if (negs === 0) { a = -a; qn = -qn; negs = 1; }
    return number('Work out ' + num(a) + ' ' + DIV + ' ' + br(b) + '.', qn, { g: { a: a, b: b } },
      ['Divide the sizes: ' + Math.abs(a) + ' ' + DIV + ' ' + Math.abs(b) + ' = ' + Math.abs(qn) + '.', signLine(negs), 'So the answer is ' + num(qn) + '.']);
  });
  skill('negative-numbers', 'neg-order', 'Negatives in a longer sum', { keys: [MINUS], hint: rule('Brackets first. Then powers. Then multiply and divide. Then add and subtract.') }, function (L, R) {
    var a = R.nz(-9, 9), b = R.nz(-9, 9, [1, -1]), c = R.nz(-9, 9, [1, -1]), d = R.nz(-9, 9), value, q, steps;
    if (L === 1) {
      if (b > 0 && c > 0) c = -c;
      value = a + b * c;
      q = num(a) + ' + ' + br(b) + ' ' + TIMES + ' ' + br(c);
      steps = ['Multiply first: ' + num(b) + ' ' + TIMES + ' ' + br(c) + ' = ' + num(b * c) + '.', 'Then add: ' + num(a) + ' + ' + br(b * c) + ' = ' + num(value) + '.'];
    } else if (L === 2) {
      if (a > 0 && d > 0) d = -d;
      value = (a - d) * c;
      q = '(' + num(a) + ' ' + MINUS + ' ' + br(d) + ') ' + TIMES + ' ' + br(c);
      steps = ['Brackets first: ' + num(a) + ' ' + MINUS + ' ' + br(d) + ' = ' + num(a - d) + '.', 'Then multiply: ' + num(a - d) + ' ' + TIMES + ' ' + br(c) + ' = ' + num(value) + '.'];
    } else {
      if (a > 0) a = -a;
      value = a * a - b * c;
      q = '(' + num(a) + ')² ' + MINUS + ' ' + br(b) + ' ' + TIMES + ' ' + br(c);
      steps = ['The power first: (' + num(a) + ')² = ' + num(a * a) + '.', 'Then multiply: ' + num(b) + ' ' + TIMES + ' ' + br(c) + ' = ' + num(b * c) + '.',
        'Then subtract: ' + num(a * a) + ' ' + MINUS + ' ' + br(b * c) + ' = ' + num(value) + '.'];
    }
    return number('Work out ' + q + '.', value, { v: 'L' + L, g: { a: a, b: b, c: c, d: d } }, steps);
  });

  // ======================================================================= Percentages
  skill('percentages', 'pct-of', 'A percentage of an amount', { calc: true, hint: formula('part = percentage ' + DIV + ' 100 ' + TIMES + ' amount') }, function (L, R) {
    var p = L === 1 ? R.pick([10, 20, 25, 50, 75]) : L === 2 ? R.int(1, 99) : R.int(1, 99) + 0.5;
    var amount = L === 1 ? R.int(1, 20) * 20 : R.int(2, 60) * 10, value = p * amount / 100;
    return number('Find ' + num(p) + '% of ' + amount + '.', value, { g: { p: p, amount: amount } },
      [num(p) + '% means ' + num(p) + ' ' + DIV + ' 100 = ' + num(p / 100) + '.', num(p / 100) + ' ' + TIMES + ' ' + amount + ' = ' + num(value) + '.']);
  });
  skill('percentages', 'pct-change', 'Percentage increase and decrease', { calc: true, hint: formula('new amount = old amount ' + TIMES + ' (1 ± percentage ' + DIV + ' 100)') }, function (L, R) {
    var up = R.bool(), p = L === 1 ? R.pick([10, 20, 25, 50]) : R.int(2, 45), amount = R.int(2, 40) * (L === 1 ? 20 : 10);
    var m = 1 + (up ? 1 : -1) * p / 100;
    if (L < 3) {
      return number((up ? 'Increase ' : 'Decrease ') + amount + ' by ' + p + '%.', amount * m, { v: 'one', g: { amount: amount, p: p, up: up } },
        [(up ? 'An increase of ' + p + '% makes ' + (100 + p) : 'A decrease of ' + p + '% leaves ' + (100 - p)) + '% of the start, a multiplier of ' + num(m) + '.', amount + ' ' + TIMES + ' ' + num(m) + ' = ' + num(amount * m) + '.']);
    }
    var p2 = R.int(2, 30), m2 = 1 + (up ? -1 : 1) * p2 / 100, value = amount * m * m2;
    return number('A value of ' + amount + ' ' + (up ? 'rises' : 'falls') + ' by ' + p + '% and then ' + (up ? 'falls' : 'rises') + ' by ' + p2 + '%. What is it now?' + dpNote(2), value,
      { dp: 2, v: 'two', g: { amount: amount, p: p, p2: p2, up: up } },
      ['The first change multiplies by ' + num(m) + '.', 'The second multiplies by ' + num(m2) + '.', amount + ' ' + TIMES + ' ' + num(m) + ' ' + TIMES + ' ' + num(m2) + ' = ' + num(value, 2) + '.']);
  });
  skill('percentages', 'pct-what', 'One amount as a percentage of another', { calc: true, hint: formula('percentage = part ' + DIV + ' whole ' + TIMES + ' 100') }, function (L, R) {
    var whole, part, dp = 0;
    if (L === 1) { whole = R.int(1, 10) * 20; part = whole * R.pick([5, 10, 20, 25, 40, 50, 60, 75]) / 100; }
    else if (L === 2) { whole = R.pick([50, 200, 250, 400, 500]); part = whole * R.int(1, 99) / 100; }
    else { do { whole = R.int(12, 95); part = R.int(3, whole - 1); } while (places(part / whole * 100, 3) < 2); dp = 1; }
    var value = part / whole * 100;
    return number('What is ' + num(part) + ' as a percentage of ' + whole + '?' + (dp ? dpNote(dp) : ''), value, { dp: dp, unit: '%', g: { part: part, whole: whole } },
      [num(part) + ' ' + DIV + ' ' + whole + ' = ' + num(part / whole, dp ? 4 : undefined) + (dp ? '…' : '') + '.', 'Times 100 gives ' + num(value, dp) + '%.']);
  });
  skill('percentages', 'pct-reverse', 'Finding the amount before a change', { calc: true, hint: formula('old amount = new amount ' + DIV + ' (1 ± percentage ' + DIV + ' 100)') }, function (L, R) {
    var up = L === 1 ? true : R.bool(), p = L === 1 ? R.pick([10, 20, 25, 50]) : L === 2 ? R.int(1, 9) * 5 : R.int(2, 38);
    var old = R.int(2, 40) * (L === 3 ? 50 : 20), m = 1 + (up ? 1 : -1) * p / 100, now = old * m;
    return number('After ' + (up ? 'an increase' : 'a decrease') + ' of ' + p + '%, a value is ' + num(now) + '. What was it before?', old, { g: { now: now, p: p, up: up } },
      [(up ? 'An increase' : 'A decrease') + ' of ' + p + '% multiplies by ' + num(m) + '.', 'So divide by ' + num(m) + ' to go back: ' + num(now) + ' ' + DIV + ' ' + num(m) + ' = ' + num(old) + '.']);
  });

  // ======================================================================= Powers and roots
  function pw(base, e) { return (base < 0 ? '(' + num(base) + ')' : num(base)) + '^{' + (typeof e === 'number' ? num(e) : e) + '}'; }
  function times(base, n) { var a = []; for (var i = 0; i < n; i++) a.push(br(base)); return a.join(' ' + TIMES + ' '); }
  skill('powers-and-roots', 'pow-eval', 'Working out powers', { keys: [MINUS], hint: rule('a^{n} is a multiplied by itself n times. a^{0} is 1. a^{' + MINUS + 'n} is 1 ' + DIV + ' a^{n}.') }, function (L, R) {
    var base, e;
    if (L === 1) {
      base = R.int(2, 10); e = base <= 3 ? R.int(2, 5) : base <= 5 ? R.int(2, 3) : 2;
      return number('Work out ' + pw(base, e) + '.', Math.pow(base, e), { v: 'pos', g: { base: base, e: e } }, [pw(base, e) + ' = ' + times(base, e) + ' = ' + num(Math.pow(base, e)) + '.']);
    }
    if (L === 2) {
      if (R.int(1, 4) === 1) { base = R.int(2, 99); return number('Work out ' + pw(base, 0) + '.', 1, { v: 'zero', g: { base: base, e: 0 } }, ['Any number to the power 0 is 1, so ' + pw(base, 0) + ' = 1.']); }
      base = -R.int(2, 6); e = base >= -3 ? R.int(2, 5) : R.int(2, 3);
      return number('Work out ' + pw(base, e) + '.', Math.pow(base, e), { v: 'neg', g: { base: base, e: e } },
        [pw(base, e) + ' = ' + times(base, e) + '.', (e % 2 ? 'An odd' : 'An even') + ' number of negatives gives a ' + (e % 2 ? 'negative' : 'positive') + ' answer: ' + num(Math.pow(base, e)) + '.']);
    }
    base = R.pick([2, 4, 5, 10]); e = base === 2 ? R.int(1, 4) : base === 10 ? R.int(1, 4) : R.int(1, 2);
    var bottom = Math.pow(base, e), value = 1 / bottom;
    return number('Work out ' + pw(base, -e) + ' as a decimal.', value, { v: 'recip', g: { base: base, e: -e } },
      ['A negative power means 1 over the positive power: ' + pw(base, -e) + ' = 1 ' + DIV + ' ' + pw(base, e) + '.', pw(base, e) + ' = ' + bottom + ', and 1 ' + DIV + ' ' + bottom + ' = ' + num(value) + '.']);
  });
  skill('powers-and-roots', 'pow-roots', 'Roots and fraction powers', { hint: rule('The square root of a number is what you square to get it. a^{1/n} is the nth root of a.') }, function (L, R) {
    var k;
    if (L === 1) { k = R.int(2, 12); return number('Work out ' + ROOT + (k * k) + '.', k, { v: 'sq', g: { x: k * k } }, [k + ' ' + TIMES + ' ' + k + ' = ' + (k * k) + ', so ' + ROOT + (k * k) + ' = ' + k + '.']); }
    if (L === 2) {
      if (R.bool()) { k = R.int(13, 20); return number('Work out ' + ROOT + (k * k) + '.', k, { v: 'sq', g: { x: k * k } }, [k + ' ' + TIMES + ' ' + k + ' = ' + (k * k) + ', so ' + ROOT + (k * k) + ' = ' + k + '.']); }
      k = R.int(2, 10);
      return number('Work out the cube root of ' + (k * k * k) + '.', k, { v: 'cube', g: { x: k * k * k } }, [k + ' ' + TIMES + ' ' + k + ' ' + TIMES + ' ' + k + ' = ' + (k * k * k) + ', so the cube root of ' + (k * k * k) + ' is ' + k + '.']);
    }
    var c = R.pick([[2, 3, 2], [3, 3, 2], [4, 3, 2], [2, 4, 3], [3, 4, 3], [2, 5, 2], [2, 5, 3], [4, 2, 3], [9, 2, 3], [5, 3, 2], [10, 3, 2]]);
    var root = c[0], n = c[1], m = c[2], x = Math.pow(root, n), name = n === 2 ? 'square root' : n === 3 ? 'cube root' : n === 4 ? 'fourth root' : 'fifth root';
    return number('Work out ' + x + '^{' + m + '/' + n + '}.', Math.pow(root, m), { v: 'frac', g: { x: x, m: m, n: n } },
      ['The bottom of the power is the root: the ' + name + ' of ' + x + ' is ' + root + '.', 'The top is the power: ' + pw(root, m) + ' = ' + num(Math.pow(root, m)) + '.']);
  });
  skill('powers-and-roots', 'pow-laws', 'The laws of indices', { keys: [MINUS], hint: rule('Multiplying: add the powers. Dividing: subtract them. A power of a power: multiply them.') }, function (L, R) {
    var a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 6), x = R.pick(['x', 'a', 'y', 'p']), X = function (e) { return x + '^{' + num(e) + '}'; }, n, q, steps, v;
    if (L === 1) { v = 'mul'; n = a + b; q = X(a) + ' ' + TIMES + ' ' + X(b); steps = ['Multiplying, so add the powers: ' + a + ' + ' + b + ' = ' + n + '.']; }
    else if (L === 2) {
      if (R.bool()) { v = 'div'; n = a - b; q = X(a) + ' ' + DIV + ' ' + X(b); steps = ['Dividing, so subtract the powers: ' + a + ' ' + MINUS + ' ' + b + ' = ' + num(n) + '.']; }
      else { v = 'pow'; n = a * c; q = '(' + X(a) + ')^{' + c + '}'; steps = ['A power of a power, so multiply them: ' + a + ' ' + TIMES + ' ' + c + ' = ' + n + '.']; }
    } else if (R.bool()) {
      v = 'muldiv'; n = a + b - c; q = X(a) + ' ' + TIMES + ' ' + X(b) + ' ' + DIV + ' ' + X(c);
      steps = ['Multiplying adds the powers: ' + a + ' + ' + b + ' = ' + (a + b) + '.', 'Dividing subtracts: ' + (a + b) + ' ' + MINUS + ' ' + c + ' = ' + num(n) + '.'];
    } else {
      v = 'powdiv'; n = a * c - b; q = '(' + X(a) + ')^{' + c + '} ' + DIV + ' ' + X(b);
      steps = ['The power of a power multiplies: ' + a + ' ' + TIMES + ' ' + c + ' = ' + (a * c) + '.', 'Dividing subtracts: ' + (a * c) + ' ' + MINUS + ' ' + b + ' = ' + num(n) + '.'];
    }
    return number(q + ' = ' + x + '^{n}. What is n?', n, { v: v, g: { a: a, b: b, c: c } }, steps.concat(['So n = ' + num(n) + '.']));
  });
  // Every calculus rule works on x to a power, so each of these is rewritten as one: the powers
  // on top added, the powers underneath taken away (g.top and g.bot list them as [n, d]).
  skill('powers-and-roots', 'pow-x', 'Writing as a power of x', { keys: [MINUS, '/'], hint: rule('1 ' + DIV + ' x^{n} = x^{' + MINUS + 'n}.  ' + ROOT + 'x = x^{1/2}.  The cube root of x is x^{1/3}.  Multiplying adds the powers. Dividing takes them away.') }, function (L, R) {
    var HALF = [1, 2], THIRD = [1, 3];
    function P(f) { return f[1] === 1 ? num(f[0]) : (f[0] < 0 ? MINUS : '') + Math.abs(f[0]) + '/' + f[1]; }   // a power as written
    function xp(f) { return 'x^{' + P(f) + '}'; }
    var a = R.int(2, 5), b, c = R.pick([
      // [the problem as written, the powers on top, the powers underneath, the first line of working]
      L === 1 && function () { return ['{{1|' + mono(b = R.int(1, 6), 0) + '}}', [], [[b, 1]], 'One over a power is the same power made negative.']; },
      L === 1 && function () { return [ROOT + 'x', [HALF], [], 'A square root is the power 1/2.']; },
      L === 1 && function () { return ['∛x', [THIRD], [], 'A cube root is the power 1/3.']; },
      L === 1 && function () { do { b = R.int(1, 7); } while (b === a + 2); return ['{{' + mono(a + 2, 0) + '|' + mono(b, 0) + '}}', [[a + 2, 1]], [[b, 1]], 'Dividing takes the powers away.']; },
      L === 2 && function () { return ['{{1|' + ROOT + 'x}}', [], [HALF], 'A square root is the power 1/2, and one over it makes the power negative.']; },
      L === 2 && function () { return ['{{1|∛x}}', [], [THIRD], 'A cube root is the power 1/3, and one over it makes the power negative.']; },
      L === 2 && function () { return ['x' + ROOT + 'x', [[1, 1], HALF], [], 'x is x^{1}, and ' + ROOT + 'x is x^{1/2}. Multiplying adds the powers.']; },
      L === 2 && function () { b = R.pick([2, 4, 5]); return ['∛(' + mono(b, 0) + ')', [[b, 3]], [], 'The cube root of a power divides the power by 3.']; },
      L === 2 && function () { b = R.pick([3, 5, 7]); return [ROOT + '(' + mono(b, 0) + ')', [[b, 2]], [], 'The square root of a power halves the power.']; },
      L === 2 && function () { return ['{{' + mono(a - 1, 0) + '|' + ROOT + 'x}}', [[a - 1, 1]], [HALF], ROOT + 'x is x^{1/2}. Dividing takes the powers away.']; },
      L === 3 && function () { return [mono(a, 0) + ROOT + 'x', [[a, 1], HALF], [], ROOT + 'x is x^{1/2}. Multiplying adds the powers.']; },
      L === 3 && function () { return ['{{1|' + mono(a, 0) + ROOT + 'x}}', [], [[a, 1], HALF], ROOT + 'x is x^{1/2}, so the bottom is x^{' + a + '} ' + TIMES + ' x^{1/2}. One over it makes the power negative.']; },
      L === 3 && function () { return ['{{' + ROOT + 'x|' + mono(a, 0) + '}}', [HALF], [[a, 1]], ROOT + 'x is x^{1/2}. Dividing takes the powers away.']; },
      L === 3 && function () { return ['{{' + mono(a, 0) + '|∛x}}', [[a, 1]], [THIRD], 'The cube root of x is x^{1/3}. Dividing takes the powers away.']; },
      L === 3 && function () { b = R.pick([3, 5, 7]); return ['(' + ROOT + 'x)^{' + b + '}', [[b, 2]], [], ROOT + 'x is x^{1/2}. A power of a power multiplies them.']; },
      L === 3 && function () { return ['{{1|∛(x^{2})}}', [], [[2, 3]], 'The cube root of x^{2} is x^{2/3}, and one over it makes the power negative.']; },
    ].filter(Boolean))();
    var sum = function (list) { return list.reduce(function (s, f) { return { n: s.n * f[1] + f[0] * s.d, d: s.d * f[1] }; }, { n: 0, d: 1 }); };
    var top = F(sum(c[1]).n, sum(c[1]).d), bot = F(sum(c[2]).n, sum(c[2]).d), n = F(top.n * bot.d - bot.n * top.d, top.d * bot.d);
    var steps = [c[3]];
    if (c[1].length > 1) steps.push('On top: ' + c[1].map(P).join(' + ') + ' = ' + frs(top) + '.');
    if (c[2].length > 1) steps.push('Underneath: ' + c[2].map(P).join(' + ') + ' = ' + frs(bot) + '.');
    if (c[1].length && c[2].length) steps.push(frs(top) + ' ' + MINUS + ' ' + frs(bot) + ' = ' + frs(n) + '.');
    steps.push('So ' + c[0] + ' = ' + xp([n.n, n.d]) + ', and the power is ' + frs(n) + '.');
    return fraction('Write ' + c[0] + ' as one power of x. What is the power?', n, steps, { v: 'x', g: { top: c[1], bot: c[2] } });
  });
  skill('powers-and-roots', 'pow-sci', 'Standard form', { calc: true, hint: rule('' + TIMES + ' 10^{n} moves the digits n places to the left. ' + TIMES + ' 10^{' + MINUS + 'n} moves them n places to the right.') }, function (L, R) {
    var a = R.int(11, 99) / 10, n, value;
    if (a === Math.round(a)) a += 0.1;
    if (L === 1) {
      n = R.int(2, 5); value = a * Math.pow(10, n);
      return number('Write ' + num(a) + ' ' + TIMES + ' ' + pw(10, n) + ' as an ordinary number.', value, { v: 'pos', dp: 0, g: { a: a, n: n } },
        [pw(10, n) + ' = ' + num(Math.pow(10, n)) + '.', num(a) + ' ' + TIMES + ' ' + num(Math.pow(10, n)) + ' = ' + num(value, 0) + '.']);
    }
    if (L === 2) {
      n = R.int(1, 4); value = a / Math.pow(10, n);
      return number('Write ' + num(a) + ' ' + TIMES + ' ' + pw(10, -n) + ' as an ordinary number.', value, { v: 'neg', dp: n + 1, g: { a: a, n: -n } },
        ['A power of ' + num(-n) + ' moves the digits ' + n + ' ' + plural(n, 'place', 'places') + ' to the right.', num(a) + ' ' + DIV + ' ' + num(Math.pow(10, n)) + ' = ' + num(value, n + 1) + '.']);
    }
    var p = R.int(2, 9), q = R.int(2, 9), m = R.int(2, 6), k = R.nz(-4, 3), mul = R.bool();
    if (!mul) p = p * q;                       // so the division comes out whole
    var front = mul ? p * q : p / q, e = mul ? m + k : m - k;
    if (e > 5 || e < -3) { k = mul ? 1 - m : m - 1; e = 1; }
    value = front * Math.pow(10, e);
    var dp = Math.max(0, -e);
    return number('Work out (' + p + ' ' + TIMES + ' ' + pw(10, m) + ') ' + (mul ? TIMES : DIV) + ' (' + q + ' ' + TIMES + ' ' + pw(10, k) + '). Give an ordinary number.', value,
      { v: mul ? 'mul' : 'div', dp: dp, g: { p: p, q: q, m: m, k: k } },
      [(mul ? 'Multiply' : 'Divide') + ' the front numbers: ' + p + ' ' + (mul ? TIMES : DIV) + ' ' + q + ' = ' + front + '.',
        (mul ? 'Add' : 'Subtract') + ' the powers: ' + m + ' ' + (mul ? '+' : MINUS) + ' ' + br(k) + ' = ' + num(e) + '.', front + ' ' + TIMES + ' ' + pw(10, e) + ' = ' + num(value, dp) + '.']);
  });
  // Prefixes by their power of ten.
  var PRE = { M: 6, k: 3, '': 0, m: -3 }; PRE[MU] = -6; PRE.n = -9; PRE.p = -12;
  var PNAME = { M: 'mega', k: 'kilo', m: 'milli', n: 'nano', p: 'pico' }; PNAME[MU] = 'micro';
  skill('powers-and-roots', 'pow-prefix', 'Engineering prefixes', { calc: true, hint: rule('M is ' + TIMES + ' 1 000 000. k is ' + TIMES + ' 1000. m is ' + DIV + ' 1000. ' + MU + ' is ' + DIV + ' 1 000 000. n is a thousand times smaller again, then p.') }, function (L, R) {
    var pairs = L === 1 ? [['k', '', 'V'], ['', 'k', 'V'], ['k', '', OHM], ['', 'k', OHM], ['k', '', 'W'], ['', 'k', 'W'], ['M', 'k', OHM]]
      : L === 2 ? [['m', '', 'A'], ['', 'm', 'A'], ['m', '', 'V'], ['', 'm', 'H'], ['m', '', 'H'], [MU, 'm', 'A'], ['M', '', OHM], ['', 'M', OHM]]
        : [[MU, '', 'F'], [MU, 'n', 'F'], ['n', MU, 'F'], ['p', 'n', 'F'], ['n', 'p', 'F'], [MU, '', 'A'], ['M', '', 'W'], ['k', 'M', OHM], ['', MU, 'F']];
    var c = R.pick(pairs), from = c[0], to = c[1], unit = c[2], shift = PRE[from] - PRE[to];
    var mant = R.pick([1, 1.2, 1.5, 2.2, 3.3, 4.7, 5.6, 6.8, 8.2]), value, x, tries = 0;
    // A starting figure that keeps both numbers readable: between a thousandth and a hundred thousand.
    do { x = round(mant * Math.pow(10, R.int(-1, 2) + (shift < 0 && tries < 20 ? 1 : 0)), 6); value = x * Math.pow(10, shift); tries++; } while ((value < 0.0001 || value > 1e6) && tries < 60);
    if (value < 0.0001 || value > 1e6) { x = mant; value = x * Math.pow(10, shift); }
    var dp = places(round(value, 9), 9), by = Math.pow(10, Math.abs(shift));
    var why = from && to ? 'From ' + PNAME[from] + ' to ' + PNAME[to] + ' is ' + (shift > 0 ? 'a step down' : 'a step up') + ' of ' + num(by) + ' times.'
      : from ? from + ' (' + PNAME[from] + ') means ' + (PRE[from] > 0 ? TIMES : DIV) + ' ' + num(by) + '.' : to + ' (' + PNAME[to] + ') is ' + (PRE[to] > 0 ? num(by) + ' times bigger' : num(by) + ' times smaller') + ' than the plain unit.';
    return number('Write ' + num(x) + ' ' + from + unit + ' in ' + to + unit + '.', value, { dp: dp, unit: to + unit, g: { x: x, from: from, to: to } },
      [why, 'So ' + (shift > 0 ? 'multiply' : 'divide') + ' by ' + num(by) + ': ' + num(x) + ' ' + (shift > 0 ? TIMES : DIV) + ' ' + num(by) + ' = ' + num(value, dp) + ' ' + to + unit + '.']);
  });

  // ======================================================================= Algebra
  // Answers typed as algebra (expr above). g.expr is the expression in the question as written.
  var ALG_KEYS = ['x', '²', '(', ')', MINUS];
  // An expression in a question, kept on one line: "(x − 2)(x − 5)" never breaks inside.
  function nb(s) { return String(s).replace(/ /g, '\u00a0'); }
  function keysOf(p) { return Object.keys(p).sort(function (a, b) { var x = a.split(',').map(Number), y = b.split(',').map(Number); return (y[0] + y[1]) - (x[0] + x[1]) || y[0] - x[0]; }); }
  function one(p, k) { var o = {}; o[k] = p[k]; return o; }
  // A term inside a sum, bracketed when it is negative: (−4).
  function tb(t) { var s = pstr(t); return s.charAt(0) === MINUS ? '(' + s + ')' : s; }
  // "2x × x = 2x^{2}" for every pair of terms, one from each.
  function products(A, B) {
    var out = [];
    keysOf(A).forEach(function (i) { keysOf(B).forEach(function (j) { out.push(tb(one(A, i)) + ' ' + TIMES + ' ' + tb(one(B, j)) + ' = ' + pstr(pmul(one(A, i), one(B, j)))); }); });
    return out;
  }
  skill('algebra', 'alg-expand', 'Expanding brackets', { keys: ['x', '²', MINUS], hint: rule('Multiply every term in one bracket by every term in the other. Then collect the like terms.') }, function (L, R) {
    var A, B, shown, steps, v, o = {};
    var bk = function (p) { return '(' + pstr(p) + ')'; };
    if (L === 1) {
      var k = R.nz(-9, 9, [1, -1]), a, c;
      do { a = R.int(1, 6); c = R.nz(-9, 9); } while (gcd(a, c) > 1 && R.bool());
      B = plin(a, c);
      if (R.bool()) { A = pc(k); v = 'num'; } else { A = pterms([[R.nz(-5, 5), 1]]); v = 'x'; }
      shown = pstr(A) + bk(B);
      steps = ['Multiply each term inside the bracket by ' + pstr(A) + ': ' + andList(products(A, B)) + '.'];
    } else if (L === 2) {
      var p = R.nz(-9, 9), q = R.int(1, 3) === 1 ? p : R.nz(-9, 9);
      A = plin(1, p); B = plin(1, q); v = p === q ? 'square' : 'two';
      shown = p === q ? bk(A) + '^{2}' : bk(A) + bk(B);
      steps = (p === q ? [shown + ' = ' + bk(A) + bk(B) + '.'] : []).concat(['Multiply each term of the first bracket by each term of the second: ' + andList(products(A, B)) + '.']);
    } else if (R.int(1, 3) === 1) {
      // The step at the heart of calculus: how much x^{2} or x^{3} grows when x grows by h.
      var X = pterms([[1, 1, 0], [1, 0, 1]]), sq = pmul(X, X), cube = pmul(sq, X);
      o.vars = ['x', 'h']; v = R.pick(['h2', 'h2-diff', 'h3-diff']);
      if (v === 'h2') { A = X; B = X; shown = '(x + h)^{2}'; steps = [shown + ' = (x + h)(x + h).', 'Multiply each term of the first bracket by each term of the second: ' + andList(products(X, X)) + '.']; o.keys = ['x', 'h', '²', MINUS]; }
      else if (v === 'h2-diff') { A = X; B = X; shown = '(x + h)^{2} ' + MINUS + ' x^{2}'; steps = ['(x + h)^{2} = ' + pstr(sq) + '.', 'Take away x^{2}.']; o.keys = ['x', 'h', '²', MINUS]; }
      else { A = sq; B = X; shown = '(x + h)^{3} ' + MINUS + ' x^{3}'; steps = ['(x + h)^{2} = ' + pstr(sq) + '.', 'Multiply by (x + h) again: ' + pstr(cube) + '.', 'Take away x^{3}.']; o.keys = ['x', 'h', '²', '³', MINUS]; }
    } else {
      var a2, b2, c2, d2;
      do { a2 = R.int(1, 5); b2 = R.nz(-9, 9); c2 = R.int(2, 5); d2 = R.nz(-9, 9); } while (gcd(a2, b2) > 1 || gcd(c2, d2) > 1);
      A = plin(c2, d2); v = R.int(1, 3) === 1 ? 'square3' : 'two3';
      B = v === 'square3' ? A : plin(a2, b2);
      shown = v === 'square3' ? bk(A) + '^{2}' : bk(A) + bk(B);
      steps = (v === 'square3' ? [shown + ' = ' + bk(A) + bk(A) + '.'] : []).concat(['Multiply each term of the first bracket by each term of the second: ' + andList(products(A, B)) + '.']);
    }
    var whole = pmul(A, B);
    if (v === 'h2-diff') whole = padd(whole, pterms([[1, 2]]), -1);
    if (v === 'h3-diff') whole = padd(whole, pterms([[1, 3]]), -1);
    var answer = pstr(whole);
    if (Object.keys(pmul(A, B)).length < keysOf(A).length * keysOf(B).length && !/diff/.test(v)) steps.push('Collect the like terms.');
    steps.push('So ' + shown + ' = ' + answer + '.');
    return expr((L === 1 ? 'Expand ' : 'Expand and simplify ') + nb(shown) + '.', answer, steps, { form: 'expanded', vars: o.vars, keys: o.keys, v: v, g: { expr: shown } });
  });
  skill('algebra', 'alg-factor', 'Taking out a common factor', { keys: ALG_KEYS, hint: rule('Find the highest number and the highest power of x that go into every term. Write them outside a bracket, and what is left of each term inside it.') }, function (L, R) {
    var k, pw = 0, a, b, c, inner;
    var linear = function () { do { a = R.int(1, 6); b = R.nz(-9, 9); } while (gcd(a, b) !== 1); return plin(a, b); };
    if (L === 1) { k = R.int(2, 9); inner = linear(); }
    else if (L === 2) { k = R.int(1, 6); pw = 1; inner = linear(); }
    else if (R.bool()) { k = R.int(1, 5); pw = 2; inner = linear(); }
    else {
      k = R.int(2, 5); pw = R.int(0, 1);
      do { a = R.int(1, 4); b = R.nz(-9, 9); c = R.nz(-9, 9); } while (gcd(gcd(a, b), c) !== 1);
      inner = pterms([[a, 2], [b, 1], [c, 0]]);
    }
    var outer = pterms([[k, pw]]), whole = pmul(outer, inner), answer = pstr(outer) + '(' + pstr(inner) + ')';
    var co = keysOf(whole).map(function (key) { return String(Math.abs(whole[key])); });
    var steps = [k > 1 ? 'The highest number that goes into ' + andList(co) + ' is ' + k + '.' : 'No number bigger than 1 goes into ' + andList(co) + '.'];
    if (pw) steps.push('Every term has ' + (pw === 1 ? 'an x' : 'at least x^{2}') + ', so ' + mono(pw, 0) + ' goes outside too.');
    steps.push('Divide each term by ' + pstr(outer) + ': ' + andList(keysOf(whole).map(function (key) { return pstr(one(whole, key)) + ' ' + DIV + ' ' + pstr(outer) + ' = ' + pstr(one(inner, keysOf(inner)[keysOf(whole).indexOf(key)])); })) + '.');
    steps.push('So ' + pstr(whole) + ' = ' + answer + '.');
    return expr('Factorise ' + nb(pstr(whole)) + ' by taking out the highest common factor.', answer, steps, { form: 'factorised', v: pw ? 'x' : 'num', g: { expr: pstr(whole) } });
  });
  skill('algebra', 'alg-quad', 'Factorising quadratics', { keys: ALG_KEYS, hint: rule('Find two numbers that multiply to the number on its own and add to the number of x. Each goes in a bracket with x.') }, function (L, R) {
    var b, d, k = 1;
    if (L === 1) { b = R.int(1, 9); d = R.int(1, 9); }
    else if (L === 2) {
      if (R.int(1, 4) === 1) { b = R.int(1, 9); d = -b; }
      else do { b = R.nz(-9, 9); d = R.nz(-9, 9); } while (b > 0 && d > 0);
    } else if (R.bool()) { k = R.int(2, 5); b = R.nz(-6, 6); d = R.nz(-6, 6); }
    else { b = R.sign() * R.int(10, 15); d = R.nz(-9, 9); if (R.int(1, 4) === 1) d = -b; }
    var F1 = plin(1, b), F2 = plin(1, d), monic = pmul(F1, F2), whole = pmul(pc(k), monic);
    var answer = (k > 1 ? k : '') + '(' + pstr(F1) + ')(' + pstr(F2) + ')', steps = [];
    if (k > 1) steps.push('Every term divides by ' + k + ': ' + pstr(whole) + ' = ' + k + '(' + pstr(monic) + ').');
    steps.push('Two numbers that multiply to ' + num(b * d) + ' and add to ' + num(b + d) + ': ' + num(b) + ' and ' + num(d) + '.');
    steps.push('So ' + pstr(whole) + ' = ' + answer + '.');
    return expr('Factorise ' + nb(pstr(whole)) + '.', answer, steps, { form: 'factorised', linear: true, v: k > 1 ? 'common' : 'pair', g: { expr: pstr(whole) } });
  });

  // ======================================================================= Equations
  // "3x + 4", "−x − 5", "2x": a x plus b.
  function lin(a, b, x) {
    x = x || 'x';
    var s = (a === 1 ? '' : a === -1 ? MINUS : num(a)) + x;
    return b ? s + (b < 0 ? ' ' + MINUS + ' ' : ' + ') + num(Math.abs(b)) : s;
  }
  skill('equations', 'eq-one', 'One-step equations', { keys: [MINUS], hint: rule('Do the opposite to both sides to leave x alone.') }, function (L, R) {
    var x, a, b, q, steps, v;
    if (L === 1) {
      x = R.int(1, 20); a = R.int(2, 15);
      if (R.bool()) { v = 'add'; b = x + a; q = 'x + ' + a + ' = ' + b; steps = ['Subtract ' + a + ' from both sides: x = ' + b + ' ' + MINUS + ' ' + a + ' = ' + x + '.']; }
      else { v = 'sub'; b = x - a; q = 'x ' + MINUS + ' ' + a + ' = ' + num(b); steps = ['Add ' + a + ' to both sides: x = ' + num(b) + ' + ' + a + ' = ' + x + '.']; }
    } else if (L === 2) {
      x = R.nz(-12, 12); a = R.nz(-9, 9, [1, -1]);
      if (R.bool()) { v = 'mul'; b = a * x; q = lin(a, 0) + ' = ' + num(b); steps = ['Divide both sides by ' + num(a) + ': x = ' + num(b) + ' ' + DIV + ' ' + br(a) + ' = ' + num(x) + '.']; }
      else { v = 'div'; a = Math.abs(a); b = x; x = a * b; q = 'x/' + a + ' = ' + num(b); steps = ['Multiply both sides by ' + a + ': x = ' + num(b) + ' ' + TIMES + ' ' + a + ' = ' + num(x) + '.']; }
    } else if (R.bool()) {
      v = 'from'; x = R.nz(-15, 15); a = R.int(2, 20); b = a - x; q = a + ' ' + MINUS + ' x = ' + num(b);
      steps = ['Add x to both sides: ' + a + ' = ' + num(b) + ' + x.', 'Subtract ' + num(b) + ' from both sides: x = ' + a + ' ' + MINUS + ' ' + br(b) + ' = ' + num(x) + '.'];
    } else {
      v = 'under'; x = R.nz(-9, 9, [1, -1]); b = R.nz(-9, 9, [1, -1]); a = x * b; q = num(a) + '/x = ' + num(b);
      steps = ['Multiply both sides by x: ' + num(a) + ' = ' + lin(b, 0) + '.', 'Divide both sides by ' + num(b) + ': x = ' + num(a) + ' ' + DIV + ' ' + br(b) + ' = ' + num(x) + '.'];
    }
    return number('Solve ' + q + '. What is x?', x, { v: v, g: { a: a, b: b } }, steps);
  });
  skill('equations', 'eq-two', 'Two-step equations', { keys: [MINUS], hint: rule('Undo the adding or subtracting first. Then undo the multiplying or dividing.') }, function (L, R) {
    var x, a, b, c, q, steps, v;
    if (L === 1) {
      v = 'axb'; x = R.int(1, 12); a = R.int(2, 9); b = R.int(1, 20); c = a * x + b; q = lin(a, b) + ' = ' + c;
      steps = ['Subtract ' + b + ' from both sides: ' + lin(a, 0) + ' = ' + (c - b) + '.', 'Divide both sides by ' + a + ': x = ' + x + '.'];
    } else if (L === 2) {
      x = R.nz(-10, 10); a = R.nz(-9, 9, [1, -1]); b = R.nz(-15, 15);
      if (R.bool()) {
        v = 'axb'; c = a * x + b; q = lin(a, b) + ' = ' + num(c);
        steps = [(b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to') + ' both sides: ' + lin(a, 0) + ' = ' + num(c - b) + '.', 'Divide both sides by ' + num(a) + ': x = ' + num(x) + '.'];
      } else {
        v = 'bracket'; a = Math.abs(a); c = a * (x + b); q = a + '(' + lin(1, b) + ') = ' + num(c);
        steps = ['Divide both sides by ' + a + ': ' + lin(1, b) + ' = ' + num(c / a) + '.', (b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to') + ' both sides: x = ' + num(x) + '.'];
      }
    } else if (R.bool()) {
      v = 'over'; a = R.int(2, 9); b = R.nz(-12, 12); c = R.nz(-9, 9); x = a * (c - b); q = 'x/' + a + (b < 0 ? ' ' + MINUS + ' ' : ' + ') + Math.abs(b) + ' = ' + num(c);
      steps = [(b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to') + ' both sides: x/' + a + ' = ' + num(c - b) + '.', 'Multiply both sides by ' + a + ': x = ' + num(x) + '.'];
    } else {
      v = 'allover'; x = R.nz(-10, 10); a = R.int(2, 6); c = R.int(2, 6); b = R.nz(-9, 9);
      // (a x + b) / c = d with d whole: nudge b until a x + b divides by c
      while ((a * x + b) % c !== 0 || b === 0) b++;
      var d = (a * x + b) / c;
      q = '(' + lin(a, b) + ')/' + c + ' = ' + num(d);
      steps = ['Multiply both sides by ' + c + ': ' + lin(a, b) + ' = ' + num(d * c) + '.', (b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to') + ' both sides: ' + lin(a, 0) + ' = ' + num(d * c - b) + '.',
        'Divide both sides by ' + a + ': x = ' + num(x) + '.'];
      c = { c: c, d: d };
    }
    return number('Solve ' + q + '. What is x?', x, { v: v, g: { a: a, b: b, c: c } }, steps);
  });
  skill('equations', 'eq-both', 'x on both sides', { keys: [MINUS], hint: rule('Collect the x terms on one side and the plain numbers on the other.') }, function (L, R) {
    var x, a, b, c, d, q, steps, v;
    if (L < 3) {
      v = 'plain';
      x = L === 1 ? R.int(1, 10) : R.nz(-10, 10);
      c = L === 1 ? R.int(1, 5) : R.nz(-6, 6); a = c + R.int(1, 6); if (a === 0) a = c + 7;
      b = L === 1 ? R.int(1, 15) : R.nz(-15, 15); d = (a - c) * x + b;
      if (d === 0) { b += 1; d += 1; }
      q = lin(a, b) + ' = ' + lin(c, d);
      steps = [(c > 0 ? 'Subtract ' + lin(c, 0) + ' from' : 'Add ' + lin(-c, 0) + ' to') + ' both sides: ' + lin(a - c, b) + ' = ' + num(d) + '.',
        (b > 0 ? 'Subtract ' + b + ' from' : 'Add ' + (-b) + ' to') + ' both sides: ' + lin(a - c, 0) + ' = ' + num(d - b) + '.'];
      if (a - c !== 1) steps.push('Divide both sides by ' + (a - c) + ': x = ' + num(x) + '.'); else steps[1] = steps[1].replace(/\.$/, ', so x = ' + num(x) + '.');
    } else {
      v = 'brackets';
      x = R.nz(-9, 9); c = R.int(2, 5); a = c + R.int(1, 4); b = R.nz(-9, 9);
      // a(x + b) = c(x + d): d whole needs a(x + b) − c x to divide by c
      while (((a * (x + b)) - c * x) % c !== 0 || b === 0) b++;
      d = (a * (x + b) - c * x) / c;
      if (d === 0) { return SKILL['eq-both'].make(3, R); }
      q = a + '(' + lin(1, b) + ') = ' + c + '(' + lin(1, d) + ')';
      steps = ['Multiply out the brackets: ' + lin(a, a * b) + ' = ' + lin(c, c * d) + '.', 'Subtract ' + lin(c, 0) + ' from both sides: ' + lin(a - c, a * b) + ' = ' + num(c * d) + '.',
        (a * b > 0 ? 'Subtract ' + (a * b) + ' from' : 'Add ' + (-a * b) + ' to') + ' both sides: ' + lin(a - c, 0) + ' = ' + num(c * d - a * b) + '.'];
      if (a - c !== 1) steps.push('Divide both sides by ' + (a - c) + ': x = ' + num(x) + '.'); else steps[2] = steps[2].replace(/\.$/, ', so x = ' + num(x) + '.');
    }
    return number('Solve ' + q + '. What is x?', x, { v: v, g: { a: a, b: b, c: c, d: d } }, steps);
  });
  // Formulas to rearrange for a value. Each: the formula, what is given, what to find, the working.
  skill('equations', 'eq-rearr', 'Rearranging a formula to find a value', { calc: true, hint: rule('Do the same to both sides until the letter you want stands alone. Then put the numbers in.') }, function (L, R) {
    var pick = R.pick(L === 1 ? ['F-a', 'F-m', 'd-t', 'y-c'] : L === 2 ? ['v-a', 'v-t', 'y-x', 'y-m', 'C-r', 'v2-s'] : ['A-r', 'E-v', 's-a', 'P-I']);
    var a, t, u, v, m, x, c, y, r, s, F0, value;
    switch (pick) {
      case 'F-a': m = R.int(2, 20); a = R.int(2, 12); F0 = m * a;
        return number('F = ma. F = ' + F0 + ' and m = ' + m + '. Find a.', a, { v: pick, g: { F: F0, m: m } }, ['Divide both sides by m: a = F ' + DIV + ' m.', 'a = ' + F0 + ' ' + DIV + ' ' + m + ' = ' + a + '.']);
      case 'F-m': m = R.int(2, 20); a = R.int(2, 12); F0 = m * a;
        return number('F = ma. F = ' + F0 + ' and a = ' + a + '. Find m.', m, { v: pick, g: { F: F0, a: a } }, ['Divide both sides by a: m = F ' + DIV + ' a.', 'm = ' + F0 + ' ' + DIV + ' ' + a + ' = ' + m + '.']);
      case 'd-t': s = R.int(2, 25); t = R.int(2, 12);
        return number('d = st. d = ' + (s * t) + ' and s = ' + s + '. Find t.', t, { v: pick, g: { d: s * t, s: s } }, ['Divide both sides by s: t = d ' + DIV + ' s.', 't = ' + (s * t) + ' ' + DIV + ' ' + s + ' = ' + t + '.']);
      case 'y-c': m = R.int(2, 9); x = R.int(1, 10); c = R.nz(-12, 12); y = m * x + c;
        return number('y = mx + c. y = ' + num(y) + ', m = ' + m + ' and x = ' + x + '. Find c.', c, { v: pick, g: { y: y, m: m, x: x } }, ['Subtract mx from both sides: c = y ' + MINUS + ' mx.', 'c = ' + num(y) + ' ' + MINUS + ' ' + m + ' ' + TIMES + ' ' + x + ' = ' + num(c) + '.']);
      case 'v-a': u = R.int(0, 12); a = R.int(2, 9); t = R.int(2, 10); v = u + a * t;
        return number('v = u + at. v = ' + v + ', u = ' + u + ' and t = ' + t + '. Find a.', a, { v: pick, g: { v: v, u: u, t: t } }, ['Subtract u, then divide by t: a = (v ' + MINUS + ' u) ' + DIV + ' t.', 'a = (' + v + ' ' + MINUS + ' ' + u + ') ' + DIV + ' ' + t + ' = ' + a + '.']);
      case 'v-t': u = R.int(0, 12); a = R.int(2, 9); t = R.int(2, 10); v = u + a * t;
        return number('v = u + at. v = ' + v + ', u = ' + u + ' and a = ' + a + '. Find t.', t, { v: pick, g: { v: v, u: u, a: a } }, ['Subtract u, then divide by a: t = (v ' + MINUS + ' u) ' + DIV + ' a.', 't = (' + v + ' ' + MINUS + ' ' + u + ') ' + DIV + ' ' + a + ' = ' + t + '.']);
      case 'y-x': m = R.nz(-9, 9, [1, -1]); x = R.nz(-10, 10); c = R.nz(-12, 12); y = m * x + c;
        return number('y = mx + c. y = ' + num(y) + ', m = ' + num(m) + ' and c = ' + num(c) + '. Find x.', x, { v: pick, g: { y: y, m: m, c: c } }, ['Subtract c, then divide by m: x = (y ' + MINUS + ' c) ' + DIV + ' m.', 'x = (' + num(y) + ' ' + MINUS + ' ' + br(c) + ') ' + DIV + ' ' + br(m) + ' = ' + num(x) + '.']);
      case 'y-m': m = R.nz(-9, 9, [1, -1]); x = R.nz(-10, 10); c = R.nz(-12, 12); y = m * x + c;
        return number('y = mx + c. y = ' + num(y) + ', x = ' + num(x) + ' and c = ' + num(c) + '. Find m.', m, { v: pick, g: { y: y, x: x, c: c } }, ['Subtract c, then divide by x: m = (y ' + MINUS + ' c) ' + DIV + ' x.', 'm = (' + num(y) + ' ' + MINUS + ' ' + br(c) + ') ' + DIV + ' ' + br(x) + ' = ' + num(m) + '.']);
      case 'C-r': c = R.int(10, 200); value = c / (2 * Math.PI);
        return number('C = 2' + PI + 'r. C = ' + c + '. Find r.' + dpNote(2), value, { dp: 2, v: pick, g: { C: c } }, ['Divide both sides by 2' + PI + ': r = C ' + DIV + ' (2' + PI + ').', 'r = ' + c + ' ' + DIV + ' ' + num(2 * Math.PI, 4) + ' = ' + num(value, 2) + '.']);
      case 'v2-s': u = R.int(0, 10); a = R.int(1, 6); s = R.int(2, 20); v = u * u + 2 * a * s;   // v here is v squared
        return number('v² = u² + 2as. v² = ' + v + ', u = ' + u + ' and a = ' + a + '. Find s.', s, { v: pick, g: { v2: v, u: u, a: a } }, ['Subtract u², then divide by 2a: s = (v² ' + MINUS + ' u²) ' + DIV + ' (2a).', 's = (' + v + ' ' + MINUS + ' ' + (u * u) + ') ' + DIV + ' ' + (2 * a) + ' = ' + s + '.']);
      case 'A-r': a = R.int(10, 400); value = Math.sqrt(a / Math.PI);
        return number('A = ' + PI + 'r². A = ' + a + '. Find r.' + dpNote(2), value, { dp: 2, v: pick, g: { A: a } }, ['Divide by ' + PI + ', then take the square root: r = ' + ROOT + '(A ' + DIV + ' ' + PI + ').', 'A ' + DIV + ' ' + PI + ' = ' + num(a / Math.PI, 4) + '.', 'r = ' + ROOT + num(a / Math.PI, 4) + ' = ' + num(value, 2) + '.']);
      case 'E-v': m = R.int(2, 20); v = R.int(2, 15); y = 0.5 * m * v * v;
        return number('E = ½mv². E = ' + num(y) + ' and m = ' + m + '. Find v.', v, { v: pick, g: { E: y, m: m } }, ['Multiply by 2, divide by m, then take the square root: v = ' + ROOT + '(2E ' + DIV + ' m).', '2E ' + DIV + ' m = ' + num(2 * y) + ' ' + DIV + ' ' + m + ' = ' + (v * v) + '.', 'v = ' + ROOT + (v * v) + ' = ' + v + '.']);
      case 's-a': u = R.int(0, 10); t = R.int(2, 8); a = R.int(1, 9); s = u * t + 0.5 * a * t * t;
        return number('s = ut + ½at². s = ' + num(s) + ', u = ' + u + ' and t = ' + t + '. Find a.', a, { v: pick, g: { s: s, u: u, t: t } }, ['Subtract ut, multiply by 2, then divide by t²: a = 2(s ' + MINUS + ' ut) ' + DIV + ' t².', 's ' + MINUS + ' ut = ' + num(s) + ' ' + MINUS + ' ' + (u * t) + ' = ' + num(s - u * t) + '.', 'a = 2 ' + TIMES + ' ' + num(s - u * t) + ' ' + DIV + ' ' + (t * t) + ' = ' + a + '.']);
      default: r = R.int(2, 50); x = R.int(2, 12); y = x * x * r;   // P = I²R
        return number('P = I²R. P = ' + y + ' and R = ' + r + '. Find I.', x, { v: 'P-I', g: { P: y, R: r } }, ['Divide by R, then take the square root: I = ' + ROOT + '(P ' + DIV + ' R).', 'P ' + DIV + ' R = ' + y + ' ' + DIV + ' ' + r + ' = ' + (x * x) + '.', 'I = ' + ROOT + (x * x) + ' = ' + x + '.']);
    }
  });
  skill('equations', 'eq-simul', 'Simultaneous equations', { keys: [MINUS], hint: rule('Make one letter match in both equations. Then add or subtract the equations to remove it.') }, function (L, R) {
    var x, y, a1, b1, a2, b2;
    for (;;) {
      x = L === 3 ? R.nz(-8, 8) : R.int(1, 9); y = L === 3 ? R.nz(-8, 8) : R.int(1, 9);
      if (L === 1) { a1 = R.int(1, 4); b1 = 1; a2 = R.int(1, 4); b2 = -1; }
      else if (L === 2) { a1 = R.int(2, 5); b1 = R.pick([1, 2, 3]); a2 = R.int(1, 4); b2 = b1 * R.pick([2, 3]) * R.sign(); }
      else { a1 = R.int(2, 6); b1 = R.pick([2, 3, 4, 5]) * R.sign(); a2 = R.int(2, 6); b2 = R.pick([2, 3, 4, 5]) * R.sign(); }
      if (a1 * b2 - a2 * b1 === 0) continue;
      if (L === 3 && (Math.abs(b1) === Math.abs(b2) || b1 % b2 === 0 || b2 % b1 === 0)) continue;
      break;
    }
    var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, eq = function (a, b, c) { return lin(a, 0) + (b < 0 ? ' ' + MINUS + ' ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'y = ' + num(c); };
    var steps = [], A1 = a1, B1 = b1, C1 = c1, A2 = a2, B2 = b2, C2 = c2;
    if (Math.abs(b1) !== Math.abs(b2)) {
      var l = lcm(b1, b2), k1 = l / Math.abs(b1), k2 = l / Math.abs(b2);
      A1 *= k1; B1 *= k1; C1 *= k1; A2 *= k2; B2 *= k2; C2 *= k2;
      steps.push('Make the y terms match. ' + (k1 > 1 ? 'Multiply the first equation by ' + k1 + ': ' + eq(A1, B1, C1) + '.' : '') + (k1 > 1 && k2 > 1 ? ' ' : '') + (k2 > 1 ? 'Multiply the second equation by ' + k2 + ': ' + eq(A2, B2, C2) + '.' : ''));
    }
    var add = B1 === -B2, AX = add ? A1 + A2 : A1 - A2, CX = add ? C1 + C2 : C1 - C2;
    steps.push((add ? 'Add the two equations' : 'Subtract the second equation from the first') + ' to remove y: ' + lin(AX, 0) + ' = ' + num(CX) + '.');
    steps.push('Divide by ' + num(AX) + ': x = ' + num(x) + '.');
    steps.push('Put x into the first equation to check: y = ' + num(y) + '.');
    return number('Solve these two equations together. ' + eq(a1, b1, c1) + ' and ' + eq(a2, b2, c2) + '. What is x?', x, { g: { a1: a1, b1: b1, c1: c1, a2: a2, b2: b2, c2: c2 } }, steps);
  });
  skill('equations', 'eq-quad', 'Quadratic equations', { calc: true, keys: [MINUS], hint: formula('x = (' + MINUS + 'b ± ' + ROOT + '(b² ' + MINUS + ' 4ac)) ' + DIV + ' 2a') }, function (L, R) {
    var larger = R.bool(), which = larger ? 'larger' : 'smaller';
    function quad(a, b, c) {
      var s = (a === 1 ? '' : a === -1 ? MINUS : num(a)) + 'x²';
      if (b) s += (b < 0 ? ' ' + MINUS + ' ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x';
      if (c) s += (c < 0 ? ' ' + MINUS + ' ' : ' + ') + Math.abs(c);
      return s + ' = 0';
    }
    if (L < 3) {
      var r1, r2;
      do { r1 = L === 1 ? R.int(1, 9) : R.nz(-9, 9); r2 = L === 1 ? R.int(1, 9) : R.nz(-9, 9); } while (r1 === r2 || L === 2 && r1 > 0 && r2 > 0);
      var b = -(r1 + r2), c = r1 * r2, value = larger ? Math.max(r1, r2) : Math.min(r1, r2);
      var bk = function (r) { return '(x ' + (r > 0 ? MINUS + ' ' + r : '+ ' + (-r)) + ')'; };
      return number('Solve ' + quad(1, b, c) + '. Give the ' + which + ' answer.', value, { v: 'factor', g: { a: 1, b: b, c: c, larger: larger } },
        ['Find two numbers that multiply to ' + num(c) + ' and add to ' + num(b) + ': ' + num(-r1) + ' and ' + num(-r2) + '.', 'So ' + bk(r1) + bk(r2) + ' = 0.', 'x = ' + num(r1) + ' or x = ' + num(r2) + '. The ' + which + ' is ' + num(value) + '.']);
    }
    var a, bb, cc, disc;
    do { a = R.int(1, 4); bb = R.nz(-12, 12); cc = R.nz(-12, 12); disc = bb * bb - 4 * a * cc; } while (disc <= 0 || Math.sqrt(disc) === Math.round(Math.sqrt(disc)));
    var rt = Math.sqrt(disc), hi = (-bb + rt) / (2 * a), lo = (-bb - rt) / (2 * a), val = larger ? hi : lo;
    return number('Solve ' + quad(a, bb, cc) + ' with the formula. Give the ' + which + ' answer.' + dpNote(2), val, { dp: 2, v: 'formula', g: { a: a, b: bb, c: cc, larger: larger } },
      ['Here a = ' + a + ', b = ' + num(bb) + ' and c = ' + num(cc) + '.', 'b² ' + MINUS + ' 4ac = ' + (bb * bb) + ' ' + MINUS + ' ' + br(4 * a * cc) + ' = ' + disc + ', and ' + ROOT + disc + ' = ' + num(rt, 4) + '.',
        'x = (' + num(-bb) + ' ± ' + num(rt, 4) + ') ' + DIV + ' ' + (2 * a) + ', which gives ' + num(hi, 2) + ' and ' + num(lo, 2) + '.', 'The ' + which + ' is ' + num(val, 2) + '.']);
  });
  skill('equations', 'line-grad', 'The gradient between two points', { keys: [MINUS], hint: formula('m = (y_2 ' + MINUS + ' y_1) ' + DIV + ' (x_2 ' + MINUS + ' x_1)') }, function (L, R) {
    var x1 = L === 1 ? R.int(0, 6) : R.int(-8, 8), y1 = L === 1 ? R.int(0, 8) : R.int(-9, 9);
    var dx = L === 3 ? R.pick([2, 4, 5, 8]) * R.sign() : R.int(1, 5), m = L === 1 ? R.int(1, 5) : L === 2 ? R.nz(-6, 6) : null, dy;
    if (L === 3) { do { dy = R.nz(-9, 9); } while (dy % dx === 0); m = dy / dx; } else dy = m * dx;
    var x2 = x1 + dx, y2 = y1 + dy;
    return number('Find the gradient of the straight line through (' + num(x1) + ', ' + num(y1) + ') and (' + num(x2) + ', ' + num(y2) + ').', m, { g: { x1: x1, y1: y1, x2: x2, y2: y2 } },
      ['The change in y: ' + num(y2) + ' ' + MINUS + ' ' + br(y1) + ' = ' + num(dy) + '.', 'The change in x: ' + num(x2) + ' ' + MINUS + ' ' + br(x1) + ' = ' + num(dx) + '.', 'Gradient = ' + num(dy) + ' ' + DIV + ' ' + br(dx) + ' = ' + num(m) + '.']);
  });

  // A rule's terms as [coefficient, power of x], put to work on a number.
  function fval(co, x) { return co.reduce(function (s, c) { return s + c[0] * Math.pow(x, c[1]); }, 0); }
  function fterm(c, x, first) {   // one term with the number in brackets: "2(−2)^{2}"
    var a = Math.abs(c[0]), body = c[1] === 0 ? num(a) : (a === 1 ? '' : num(a)) + '(' + num(x) + ')' + (c[1] > 1 ? '^{' + c[1] + '}' : '');
    return first ? (c[0] < 0 ? MINUS : '') + body : (c[0] < 0 ? ' ' + MINUS + ' ' : ' + ') + body;
  }
  function signed(list) { return list.map(function (v, j) { return j === 0 ? num(v) : v < 0 ? ' ' + MINUS + ' ' + num(-v) : ' + ' + num(v); }).join(''); }
  function evalSteps(co, x) {
    var vals = co.map(function (c) { return c[0] * Math.pow(x, c[1]); });
    return ['f(' + num(x) + ') = ' + co.map(function (c, j) { return fterm(c, x, j === 0); }).join('') + '.',
      // The number on its own is already worked out, so only the x terms are listed.
      'Term by term: ' + andList(co.filter(function (c) { return c[1] > 0; }).map(function (c) { return fterm(c, x, true) + ' = ' + num(c[0] * Math.pow(x, c[1])); })) + '.',
      'So f(' + num(x) + ') = ' + signed(vals) + ' = ' + num(fval(co, x)) + '.'];
  }
  skill('equations', 'fn-eval', 'Working out f(a)', { keys: [MINUS], hint: rule('Put the number in place of x, in brackets. Then powers, then multiplying, then adding and subtracting.') }, function (L, R) {
    var co, x, x2 = null;
    if (L === 1) { co = [[R.nz(-9, 9), 1], [R.nz(-20, 20), 0]]; x = R.nz(-10, 10); }
    else if (L === 2) { co = [[R.nz(-5, 5), 2], [R.nz(-9, 9), 1], [R.nz(-12, 12), 0]]; x = R.int(1, 3) === 1 ? R.int(1, 6) : -R.int(1, 6); }
    else if (R.bool()) { co = [[R.nz(-3, 3), 3], [R.nz(-6, 6), 1], [R.nz(-12, 12), 0]]; x = R.nz(-4, 4); }
    else { co = [[R.nz(-4, 4), 2], [R.nz(-9, 9), 1], [R.nz(-9, 9), 0]]; x = R.int(1, 5); x2 = -R.int(1, 5); }
    var rule = nb('f(x) = ' + pstr(pterms(co))) + '.';
    if (x2 == null) return number(rule + ' Work out f(' + num(x) + ').', fval(co, x), { v: 'one', g: { co: co, x: x } }, evalSteps(co, x));
    var A = fval(co, x), B = fval(co, x2);
    return number(rule + ' Work out f(' + num(x) + ') ' + MINUS + ' f(' + num(x2) + ').', A - B, { v: 'diff', g: { co: co, x: x, x2: x2 } },
      evalSteps(co, x).concat(evalSteps(co, x2), ['f(' + num(x) + ') ' + MINUS + ' f(' + num(x2) + ') = ' + num(A) + ' ' + MINUS + ' ' + br(B) + ' = ' + num(A - B) + '.']));
  });
  // Calculus lesson 2 by hand: the slope between two points of a curve, as close as you like.
  skill('equations', 'fn-slope', 'The slope between two close points', { calc: true, keys: [MINUS], hint: formula('slope = (f(a + h) ' + MINUS + ' f(a)) ' + DIV + ' h') }, function (L, R) {
    var co, a, h = R.pick([0.1, 0.01]);
    if (L === 1) { co = [[1, 2]]; a = R.int(1, 9); }
    else if (L === 2) { co = R.bool() ? [[1, 2]] : [[R.int(2, 3), 2], [R.nz(-5, 5), 1]]; a = R.nz(-5, 6); }
    else { co = R.bool() ? [[1, 3]] : [[1, 3], [-R.int(1, 6), 1]]; a = R.nz(-4, 4); }
    var b = round(a + h, 4), fa = round(fval(co, a), 8), fb = round(fval(co, b), 8), df = round(fb - fa, 8), value = round(df / h, 8);
    var rate = co.reduce(function (s, c) { return s + c[0] * c[1] * Math.pow(a, c[1] - 1); }, 0);
    return number(nb('f(x) = ' + pstr(pterms(co))) + '. Find the slope of the straight line joining the points of its graph at x = ' + num(a) + ' and x = ' + num(b) + '.', value, { v: 'slope', g: { co: co, a: a, h: h } },
      ['f(' + num(b) + ') = ' + num(fb) + ' and f(' + num(a) + ') = ' + num(fa) + '.', 'The change in f: ' + num(fb) + ' ' + MINUS + ' ' + br(fa) + ' = ' + num(df) + '.',
        'Divide by the change in x, ' + num(h) + ': ' + num(df) + ' ' + DIV + ' ' + num(h) + ' = ' + num(value) + '.', 'As the two points close in, the slope settles on ' + num(rate) + ': the rate at x = ' + num(a) + '.']);
  });
  // ======================================================================= Trigonometry
  var rad = function (deg) { return deg * Math.PI / 180; };
  skill('trigonometry', 'trig-pyth', 'Pythagoras', { calc: true, hint: formula('c² = a² + b², where c is the longest side') }, function (L, R) {
    var a, b, c, u = R.pick(['cm', 'm', 'mm']);
    if (L === 1) {
      var t = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10]]), k = R.int(1, 4); a = t[0] * k; b = t[1] * k; c = t[2] * k;
      return number('A right-angled triangle has shorter sides of ' + a + ' ' + u + ' and ' + b + ' ' + u + '. Find the longest side.', c, { unit: u, v: 'hyp', g: { a: a, b: b } },
        [a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + (a * a + b * b) + '.', ROOT + (a * a + b * b) + ' = ' + c + ' ' + u + '.']);
    }
    if (L === 2) {
      do { a = R.int(2, 20); b = R.int(2, 20); c = Math.sqrt(a * a + b * b); } while (c === Math.round(c));
      return number('A right-angled triangle has shorter sides of ' + a + ' ' + u + ' and ' + b + ' ' + u + '. Find the longest side.' + dpNote(2), c, { dp: 2, unit: u, v: 'hyp', g: { a: a, b: b } },
        [a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + (a * a + b * b) + '.', ROOT + (a * a + b * b) + ' = ' + num(c, 2) + ' ' + u + '.']);
    }
    do { c = R.int(6, 30); a = R.int(2, c - 2); b = Math.sqrt(c * c - a * a); } while (b === Math.round(b));
    return number('A right-angled triangle has a longest side of ' + c + ' ' + u + ' and one shorter side of ' + a + ' ' + u + '. Find the other shorter side.' + dpNote(2), b, { dp: 2, unit: u, v: 'short', g: { c: c, a: a } },
      [c + '² ' + MINUS + ' ' + a + '² = ' + (c * c) + ' ' + MINUS + ' ' + (a * a) + ' = ' + (c * c - a * a) + '.', ROOT + (c * c - a * a) + ' = ' + num(b, 2) + ' ' + u + '.']);
  });
  var SIDE = { o: 'the side opposite the angle', a: 'the side next to the angle', h: 'the longest side' };
  var SHORT = { o: 'opposite', a: 'adjacent', h: 'hypotenuse' };
  // The ratio that joins two sides: [name, top, bottom].
  function ratio(p, q) { var s = [p, q].sort().join(''); return s === 'ho' ? ['sin', 'o', 'h'] : s === 'ah' ? ['cos', 'a', 'h'] : ['tan', 'o', 'a']; }
  skill('trigonometry', 'trig-side', 'Finding a side with sin, cos and tan', { calc: true, hint: formula('sin ' + THETA + ' = opposite ' + DIV + ' hypotenuse.  cos ' + THETA + ' = adjacent ' + DIV + ' hypotenuse.  tan ' + THETA + ' = opposite ' + DIV + ' adjacent') }, function (L, R) {
    var ang = R.int(15, 75), u = R.pick(['cm', 'm', 'mm']), len = R.int(4, 40);
    var c = L === 1 ? R.pick([['h', 'o'], ['h', 'a']]) : L === 2 ? R.pick([['h', 'o'], ['h', 'a'], ['a', 'o']]) : R.pick([['o', 'h'], ['a', 'h'], ['o', 'a']]);
    var known = c[0], want = c[1], rt = ratio(known, want), fn = Math[rt[0]](rad(ang)), top = want === rt[1], value = top ? len * fn : len / fn;
    return number('In a right-angled triangle, one angle is ' + ang + DEG + ' and ' + SIDE[known] + ' is ' + len + ' ' + u + '. Find ' + SIDE[want] + '.' + dpNote(2), value,
      { dp: 2, unit: u, v: known + want, g: { ang: ang, len: len, known: known, want: want } },
      ['The two sides are the ' + SHORT[known] + ' and the ' + SHORT[want] + ', so use ' + rt[0] + ': ' + rt[0] + ' ' + THETA + ' = ' + SHORT[rt[1]] + ' ' + DIV + ' ' + SHORT[rt[2]] + '.',
        top ? SHORT[want] + ' = ' + len + ' ' + TIMES + ' ' + rt[0] + ' ' + ang + DEG + ' = ' + len + ' ' + TIMES + ' ' + num(fn, 4) + '.' : SHORT[want] + ' = ' + len + ' ' + DIV + ' ' + rt[0] + ' ' + ang + DEG + ' = ' + len + ' ' + DIV + ' ' + num(fn, 4) + '.',
        'That is ' + num(value, 2) + ' ' + u + '.']);
  });
  skill('trigonometry', 'trig-angle', 'Finding an angle', { calc: true, hint: formula('sin ' + THETA + ' = opposite ' + DIV + ' hypotenuse.  cos ' + THETA + ' = adjacent ' + DIV + ' hypotenuse.  tan ' + THETA + ' = opposite ' + DIV + ' adjacent') }, function (L, R) {
    var deg = function (x) { return x * 180 / Math.PI; }, value, p, q;
    if (L === 3) {
      if (R.bool()) {
        p = R.int(2, 40); q = R.int(1, 30); value = deg(Math.atan(q / p));
        return number('A load takes ' + p + ' kW of true power and ' + q + ' kVAr of reactive power. Find its phase angle.' + dpNote(1), value, { dp: 1, unit: DEG, v: 'power', g: { P: p, Q: q } },
          ['On the power triangle the true power is next to the angle and the reactive power is opposite it, so use tan.', 'tan ' + PHI + ' = ' + q + ' ' + DIV + ' ' + p + ' = ' + num(q / p, 4) + '.', PHI + ' = tan^{' + MINUS + '1} ' + num(q / p, 4) + ' = ' + num(value, 1) + DEG + '.']);
      }
      p = R.int(5, 60); q = R.int(5, 60); value = deg(Math.atan(q / p));
      return number('A coil has a resistance of ' + p + ' ' + OHM + ' and an inductive reactance of ' + q + ' ' + OHM + '. Find its phase angle.' + dpNote(1), value, { dp: 1, unit: DEG, v: 'coil', g: { R: p, X: q } },
        ['On the impedance triangle the resistance is next to the angle and the reactance is opposite it, so use tan.', 'tan ' + PHI + ' = ' + q + ' ' + DIV + ' ' + p + ' = ' + num(q / p, 4) + '.', PHI + ' = tan^{' + MINUS + '1} ' + num(q / p, 4) + ' = ' + num(value, 1) + DEG + '.']);
    }
    var c = L === 1 ? ['o', 'h'] : R.pick([['o', 'h'], ['a', 'h'], ['o', 'a']]), rt = ratio(c[0], c[1]), u = R.pick(['cm', 'm', 'mm']);
    var bot = R.int(5, 30), top = rt[0] === 'tan' ? R.int(2, 40) : R.int(1, bot - 1), v = top / bot;
    value = deg(rt[0] === 'sin' ? Math.asin(v) : rt[0] === 'cos' ? Math.acos(v) : Math.atan(v));
    return number('In a right-angled triangle, ' + SIDE[rt[1]] + ' is ' + top + ' ' + u + ' and ' + SIDE[rt[2]] + ' is ' + bot + ' ' + u + '. Find the angle.' + dpNote(1), value,
      { dp: 1, unit: DEG, v: rt[0], g: { top: top, bot: bot } },
      ['The two sides are the ' + SHORT[rt[1]] + ' and the ' + SHORT[rt[2]] + ', so use ' + rt[0] + '.', rt[0] + ' ' + THETA + ' = ' + top + ' ' + DIV + ' ' + bot + ' = ' + num(v, 4) + '.',
        THETA + ' = ' + rt[0] + '^{' + MINUS + '1} ' + num(v, 4) + ' = ' + num(value, 1) + DEG + '.']);
  });
  skill('trigonometry', 'trig-rad', 'Degrees and radians', { calc: true, hint: formula('radians = degrees ' + TIMES + ' ' + PI + ' ' + DIV + ' 180.  degrees = radians ' + TIMES + ' 180 ' + DIV + ' ' + PI) }, function (L, R) {
    var d, value;
    if (L === 1 || L === 2 && R.bool()) {
      d = L === 1 ? R.pick([30, 45, 60, 90, 120, 135, 150, 180, 270, 360]) : R.int(5, 355); value = rad(d);
      return number('Write ' + d + DEG + ' in radians.' + dpNote(3), value, { dp: 3, unit: 'rad', v: 'to-rad', g: { deg: d } }, [d + ' ' + TIMES + ' ' + PI + ' ' + DIV + ' 180 = ' + num(value, 3) + ' rad.']);
    }
    if (L === 2) {
      var r = R.int(2, 60) / 10; value = r * 180 / Math.PI;
      return number('Write ' + num(r) + ' rad in degrees.' + dpNote(1), value, { dp: 1, unit: DEG, v: 'to-deg', g: { rad: r } }, [num(r) + ' ' + TIMES + ' 180 ' + DIV + ' ' + PI + ' = ' + num(value, 1) + DEG + '.']);
    }
    var radius = R.int(2, 30); d = R.int(20, 300); value = radius * rad(d);
    return number('An arc of a circle of radius ' + radius + ' cm turns through ' + d + DEG + '. Find the length of the arc.' + dpNote(2), value, { dp: 2, unit: 'cm', v: 'arc', g: { r: radius, deg: d } },
      ['Arc length is the radius times the angle in radians.', d + DEG + ' = ' + d + ' ' + TIMES + ' ' + PI + ' ' + DIV + ' 180 = ' + num(rad(d), 4) + ' rad.', radius + ' ' + TIMES + ' ' + num(rad(d), 4) + ' = ' + num(value, 2) + ' cm.']);
  });

  skill('trigonometry', 'trig-unit', 'Sine and cosine of any angle', { calc: true, keys: [MINUS], hint: rule('Set the calculator to DEG for degrees or RAD for radians. Sine is negative past 180' + DEG + '. Cosine is negative between 90' + DEG + ' and 270' + DEG + '.') }, function (L, R) {
    var fn = R.pick(['sin', 'cos']), value;
    if (L === 1) {
      var d; do { d = R.int(91, 359); } while (d % 90 === 0);
      value = Math[fn](rad(d));
      var quarter = d < 180 ? 'second' : d < 270 ? 'third' : 'fourth';
      return number('Work out ' + fn + ' ' + d + DEG + '.' + dpNote(3), value, { dp: 3, v: 'deg', g: { fn: fn, deg: d } },
        ['Set the calculator to DEG.', d + DEG + ' is in the ' + quarter + ' quarter of the circle, where ' + fn + ' is ' + (value < 0 ? 'negative' : 'positive') + '.', fn + ' ' + d + DEG + ' = ' + num(value, 3) + '.']);
    }
    if (L === 2) {
      var r = R.int(1, 62) / 10;
      value = Math[fn](r);
      return number('Work out ' + fn + ' ' + num(r) + ', with the angle in radians.' + dpNote(3), value, { dp: 3, v: 'rad', g: { fn: fn, rad: r } },
        ['Set the calculator to RAD.', fn + ' ' + num(r) + ' = ' + num(value, 3) + '.']);
    }
    var k = R.pick([[1, 6], [1, 4], [1, 3], [2, 3], [3, 4], [5, 6], [7, 6], [5, 4], [4, 3], [5, 3], [7, 4], [11, 6]]), ang = k[0] * Math.PI / k[1];
    var shown = '(' + (k[0] === 1 ? '' : k[0]) + PI + ')/' + k[1];
    value = Math[fn](ang);
    return number('Work out ' + fn + ' ' + shown + ', with the angle in radians.' + dpNote(3), value, { dp: 3, v: 'pi', g: { fn: fn, k: k } },
      ['Set the calculator to RAD.', shown + ' = ' + num(ang, 4) + ' rad, which is ' + (k[0] * 180 / k[1]) + DEG + '.', fn + ' ' + shown + ' = ' + num(value, 3) + '.']);
  });
  skill('trigonometry', 'trig-wave', 'Reading a wave', { calc: true, hint: formula('v = V_peak sin(2' + PI + 'ft).  T = 1 ' + DIV + ' f') }, function (L, R) {
    var Vp = R.pick([12, 24, 50, 110, 170, 230, 325, 340, 400, 565]), f = R.pick([50, 60, 400]), T = 1000 / f;
    var wave = 'v = ' + Vp + ' sin(2' + PI + ' ' + TIMES + ' ' + f + 't)', said = 'An AC voltage follows ' + nb(wave) + ', with t in seconds.';
    var g = { Vp: Vp, f: f };
    if (L === 1) {
      if (R.bool()) return number(said + ' What is its peak voltage?', Vp, { unit: 'V', v: 'peak', g: g }, ['The number in front of sin is the peak: ' + Vp + ' V.']);
      return number(said + ' What is its frequency?', f, { unit: 'Hz', v: 'freq', g: g }, ['The number multiplying 2' + PI + 't is the frequency: ' + f + ' Hz.']);
    }
    if (L === 2) {
      if (R.bool()) return number(said + ' Find its period in milliseconds.' + dpNote(2), T, { dp: 2, unit: 'ms', v: 'period', g: g },
        ['T = 1 ' + DIV + ' f = 1 ' + DIV + ' ' + f + ' = ' + num(1 / f, 5) + ' s.', 'That is ' + num(T, 2) + ' ms.']);
      return number('An AC voltage follows ' + nb('v = ' + Vp + ' sin(' + (2 * f) + PI + 't)') + ', with t in seconds. Find its frequency.', f, { unit: 'Hz', v: 'omega', g: g },
        ['Inside the brackets is 2' + PI + 'ft, so 2f = ' + (2 * f) + '.', 'f = ' + (2 * f) + ' ' + DIV + ' 2 = ' + f + ' Hz.']);
    }
    if (R.bool()) {
      var t = f === 400 ? R.int(1, 12) / 10 : R.int(1, f === 50 ? 9 : 7), ang = 2 * Math.PI * f * t / 1000, s = Math.sin(ang), value = Vp * s;
      g.t = t;
      return number(said + ' Find v when t = ' + num(t) + ' ms.' + dpNote(1), value, { dp: 1, unit: 'V', v: 'value', g: g },
        ['Set the calculator to RAD.', num(t) + ' ms = ' + num(t / 1000) + ' s.', '2' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + num(t / 1000) + ' = ' + num(ang, 4) + ' rad.',
          'sin ' + num(ang, 4) + ' = ' + num(s, 4) + '.', Vp + ' ' + TIMES + ' ' + num(s, 4) + ' = ' + num(value, 1) + ' V.']);
    }
    var target = Math.round(Vp * R.int(2, 9) / 10), ratio = target / Vp, a = Math.asin(ratio), time = a / (2 * Math.PI * f) * 1000;
    g.target = target;
    return number(said + ' When does v first reach ' + target + ' V? Give the time in milliseconds.' + dpNote(2), time, { dp: 2, unit: 'ms', v: 'time', g: g },
      ['Set the calculator to RAD.', 'sin(2' + PI + ' ' + TIMES + ' ' + f + 't) = ' + target + ' ' + DIV + ' ' + Vp + ' = ' + num(ratio, 4) + '.',
        '2' + PI + ' ' + TIMES + ' ' + f + 't = sin^{' + MINUS + '1} ' + num(ratio, 4) + ' = ' + num(a, 4) + ' rad.', 't = ' + num(a, 4) + ' ' + DIV + ' (2' + PI + ' ' + TIMES + ' ' + f + ') = ' + num(time / 1000, 6) + ' s.', 'That is ' + num(time, 2) + ' ms.']);
  });
  // ======================================================================= Circuits
  skill('circuits', 'el-ohm', 'Ohm\'s law', { calc: true, hint: formula('V = IR') }, function (L, R) {
    var V, I, r;
    if (L === 1) {
      I = R.int(2, 15); r = R.int(2, 30);
      return number('A current of ' + I + ' A flows through ' + r + ' ' + OHM + '. Find the voltage across it.', I * r, { unit: 'V', v: 'V', g: { I: I, R: r } }, ['V = IR = ' + I + ' ' + TIMES + ' ' + r + ' = ' + (I * r) + ' V.']);
    }
    if (L === 2) {
      V = R.pick([12, 24, 48, 110, 115, 230, 400, 440]); r = R.int(3, 120);
      if (R.bool()) return number('A resistance of ' + r + ' ' + OHM + ' is connected across ' + V + ' V. Find the current.' + dpNote(2), V / r, { dp: 2, unit: 'A', v: 'I', g: { V: V, R: r } }, ['I = V ' + DIV + ' R = ' + V + ' ' + DIV + ' ' + r + ' = ' + num(V / r, 2) + ' A.']);
      I = R.int(2, 60) / 2;
      return number('A load takes ' + num(I) + ' A from a ' + V + ' V supply. Find its resistance.' + dpNote(2), V / I, { dp: 2, unit: OHM, v: 'R', g: { V: V, I: I } }, ['R = V ' + DIV + ' I = ' + V + ' ' + DIV + ' ' + num(I) + ' = ' + num(V / I, 2) + ' ' + OHM + '.']);
    }
    r = R.pick([1, 1.5, 2.2, 3.3, 4.7, 6.8, 10, 22, 47]);
    if (R.bool()) {
      I = R.int(2, 40);
      return number('A ' + num(r) + ' k' + OHM + ' resistor carries ' + I + ' mA. Find the voltage across it.', r * I, { dp: places(r * I, 2), unit: 'V', v: 'V-k', g: { I: I, R: r } },
        [num(r) + ' k' + OHM + ' = ' + num(r * 1000) + ' ' + OHM + ', and ' + I + ' mA = ' + num(I / 1000) + ' A.', 'V = IR = ' + num(I / 1000) + ' ' + TIMES + ' ' + num(r * 1000) + ' = ' + num(r * I) + ' V.']);
    }
    V = R.pick([5, 9, 12, 24, 48]);
    return number('A ' + num(r) + ' k' + OHM + ' resistor is connected across ' + V + ' V. Find the current in mA.' + dpNote(2), V / r, { dp: 2, unit: 'mA', v: 'I-k', g: { V: V, R: r } },
      [num(r) + ' k' + OHM + ' = ' + num(r * 1000) + ' ' + OHM + '.', 'I = V ' + DIV + ' R = ' + V + ' ' + DIV + ' ' + num(r * 1000) + ' = ' + num(V / r / 1000, 5) + ' A.', 'Times 1000 gives ' + num(V / r, 2) + ' mA.']);
  });
  skill('circuits', 'el-power', 'Power', { calc: true, hint: formula('P = VI.  P = I²R.  P = V² ' + DIV + ' R') }, function (L, R) {
    var V = R.pick([12, 24, 110, 115, 230, 400, 440]), I, r, P;
    if (L === 1) {
      I = R.int(2, 30);
      return number('A load takes ' + I + ' A from a ' + V + ' V supply. Find its power.', V * I, { unit: 'W', v: 'VI', g: { V: V, I: I } }, ['P = VI = ' + V + ' ' + TIMES + ' ' + I + ' = ' + (V * I) + ' W.']);
    }
    if (L === 2) {
      r = R.int(2, 60);
      if (R.bool()) { I = R.int(2, 25); return number('A current of ' + I + ' A flows through ' + r + ' ' + OHM + '. Find the power turned to heat.', I * I * r, { unit: 'W', v: 'I2R', g: { I: I, R: r } }, ['P = I²R = ' + I + '² ' + TIMES + ' ' + r + ' = ' + (I * I) + ' ' + TIMES + ' ' + r + ' = ' + (I * I * r) + ' W.']); }
      return number('A resistance of ' + r + ' ' + OHM + ' is connected across ' + V + ' V. Find its power.' + dpNote(1), V * V / r, { dp: 1, unit: 'W', v: 'V2R', g: { V: V, R: r } }, ['P = V² ' + DIV + ' R = ' + V + '² ' + DIV + ' ' + r + ' = ' + (V * V) + ' ' + DIV + ' ' + r + ' = ' + num(V * V / r, 1) + ' W.']);
    }
    P = R.pick([0.5, 0.75, 1, 1.5, 2, 3, 4.5, 6, 7.5, 9]); V = R.pick([110, 115, 230, 440]);
    if (R.bool()) return number('A ' + num(P) + ' kW heater runs on ' + V + ' V. Find its current.' + dpNote(2), P * 1000 / V, { dp: 2, unit: 'A', v: 'I', g: { P: P, V: V } },
      [num(P) + ' kW = ' + num(P * 1000) + ' W.', 'I = P ' + DIV + ' V = ' + num(P * 1000) + ' ' + DIV + ' ' + V + ' = ' + num(P * 1000 / V, 2) + ' A.']);
    return number('A ' + num(P) + ' kW heater runs on ' + V + ' V. Find its resistance.' + dpNote(2), V * V / (P * 1000), { dp: 2, unit: OHM, v: 'R', g: { P: P, V: V } },
      [num(P) + ' kW = ' + num(P * 1000) + ' W.', 'R = V² ' + DIV + ' P = ' + (V * V) + ' ' + DIV + ' ' + num(P * 1000) + ' = ' + num(V * V / (P * 1000), 2) + ' ' + OHM + '.']);
  });
  function andList(list) { return list.length <= 1 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }
  skill('circuits', 'el-series', 'Resistors in series', { calc: true, hint: formula('R_T = R_1 + R_2 + R_3') }, function (L, R) {
    var n = L === 1 ? R.int(2, 3) : 3, rs = [], i, V = R.pick([12, 24, 48, 110, 230]);
    for (i = 0; i < n; i++) rs.push(R.int(2, 60));
    var total = rs.reduce(function (s, x) { return s + x; }, 0), names = andList(rs.map(function (x) { return x + ' ' + OHM; })), sum = rs.join(' + ') + ' = ' + total + ' ' + OHM;
    if (L === 1) return number('Resistors of ' + names + ' are connected in series. Find the total resistance.', total, { unit: OHM, v: 'total', g: { rs: rs } }, ['In series the resistances add: ' + sum + '.']);
    if (L === 2) return number('Resistors of ' + names + ' are connected in series across ' + V + ' V. Find the current.' + dpNote(2), V / total, { dp: 2, unit: 'A', v: 'I', g: { rs: rs, V: V } },
      ['In series the resistances add: ' + sum + '.', 'I = V ' + DIV + ' R = ' + V + ' ' + DIV + ' ' + total + ' = ' + num(V / total, 2) + ' A.']);
    return number('Resistors of ' + names + ' are connected in series across ' + V + ' V. Find the voltage across the ' + rs[0] + ' ' + OHM + ' resistor.' + dpNote(2), V * rs[0] / total, { dp: 2, unit: 'V', v: 'share', g: { rs: rs, V: V } },
      ['In series the resistances add: ' + sum + '.', 'Each resistor takes its share of the voltage: ' + rs[0] + ' ' + DIV + ' ' + total + ' of ' + V + ' V.', V + ' ' + TIMES + ' ' + rs[0] + ' ' + DIV + ' ' + total + ' = ' + num(V * rs[0] / total, 2) + ' V.']);
  });
  skill('circuits', 'el-parallel', 'Resistors in parallel', { calc: true, hint: formula('1 ' + DIV + ' R_T = 1 ' + DIV + ' R_1 + 1 ' + DIV + ' R_2 + 1 ' + DIV + ' R_3.  For two: R_T = R_1 R_2 ' + DIV + ' (R_1 + R_2)') }, function (L, R) {
    var a, b, c, total;
    if (L === 1) {
      var p = R.pick([[6, 3, 2], [12, 4, 3], [12, 6, 4], [20, 5, 4], [30, 6, 5], [10, 10, 5], [30, 20, 12], [24, 8, 6], [40, 10, 8], [60, 30, 20], [15, 10, 6], [20, 20, 10]]);
      a = p[0]; b = p[1];
      return number('Resistors of ' + a + ' ' + OHM + ' and ' + b + ' ' + OHM + ' are connected in parallel. Find the total resistance.', p[2], { unit: OHM, v: 'two', g: { rs: [a, b] } },
        ['For two in parallel: product over sum.', a + ' ' + TIMES + ' ' + b + ' = ' + (a * b) + ', and ' + a + ' + ' + b + ' = ' + (a + b) + '.', (a * b) + ' ' + DIV + ' ' + (a + b) + ' = ' + p[2] + ' ' + OHM + '.']);
    }
    a = R.int(3, 90); b = R.int(3, 90);
    if (L === 2) {
      total = a * b / (a + b);
      return number('Resistors of ' + a + ' ' + OHM + ' and ' + b + ' ' + OHM + ' are connected in parallel. Find the total resistance.' + dpNote(2), total, { dp: 2, unit: OHM, v: 'two', g: { rs: [a, b] } },
        ['For two in parallel: product over sum.', a + ' ' + TIMES + ' ' + b + ' = ' + (a * b) + ', and ' + a + ' + ' + b + ' = ' + (a + b) + '.', (a * b) + ' ' + DIV + ' ' + (a + b) + ' = ' + num(total, 2) + ' ' + OHM + '.']);
    }
    c = R.int(3, 90); total = 1 / (1 / a + 1 / b + 1 / c);
    return number('Resistors of ' + a + ' ' + OHM + ', ' + b + ' ' + OHM + ' and ' + c + ' ' + OHM + ' are connected in parallel. Find the total resistance.' + dpNote(2), total, { dp: 2, unit: OHM, v: 'three', g: { rs: [a, b, c] } },
      ['Add the reciprocals: 1 ' + DIV + ' ' + a + ' + 1 ' + DIV + ' ' + b + ' + 1 ' + DIV + ' ' + c + ' = ' + num(1 / a + 1 / b + 1 / c, 5) + '.', 'Turn that upside down: 1 ' + DIV + ' ' + num(1 / a + 1 / b + 1 / c, 5) + ' = ' + num(total, 2) + ' ' + OHM + '.']);
  });
  skill('circuits', 'el-energy', 'Energy and battery capacity', { calc: true, hint: formula('energy (kWh) = power (kW) ' + TIMES + ' time (h).  capacity (Ah) = current (A) ' + TIMES + ' time (h)') }, function (L, R) {
    var P, t, value;
    if (L === 1) {
      P = R.int(1, 12) / 2; t = R.int(2, 12);
      return number('A ' + num(P) + ' kW heater runs for ' + t + ' hours. Find the energy it uses in kWh.', P * t, { unit: 'kWh', v: 'kWh', g: { P: P, t: t } }, ['Energy = power ' + TIMES + ' time = ' + num(P) + ' ' + TIMES + ' ' + t + ' = ' + num(P * t) + ' kWh.']);
    }
    if (L === 2) {
      P = R.int(2, 30) * 50; t = R.pick([15, 30, 45, 90, 150]); value = P / 1000 * t / 60;
      return number('A ' + P + ' W load runs for ' + t + ' minutes. Find the energy it uses in kWh.' + dpNote(3), value, { dp: 3, unit: 'kWh', v: 'W-min', g: { P: P, t: t } },
        [P + ' W = ' + num(P / 1000) + ' kW, and ' + t + ' minutes = ' + num(t / 60, 4) + ' hours.', num(P / 1000) + ' ' + TIMES + ' ' + num(t / 60, 4) + ' = ' + num(value, 3) + ' kWh.']);
    }
    var I = R.int(2, 40), cap;
    if (R.bool()) {
      cap = R.int(4, 40) * 10; value = cap / I;
      return number('A battery holds ' + cap + ' Ah. How many hours can it supply ' + I + ' A?' + dpNote(1), value, { dp: 1, unit: 'h', v: 'hours', g: { cap: cap, I: I } },
        ['Time = capacity ' + DIV + ' current = ' + cap + ' ' + DIV + ' ' + I + ' = ' + num(value, 1) + ' h.']);
    }
    var V = R.pick([12, 24, 48, 110, 220]); t = R.int(1, 16) / 2; value = V * I * t / 1000;
    return number('A ' + V + ' V battery supplies ' + I + ' A for ' + num(t) + ' hours. Find the energy it gives out in kWh.' + dpNote(2), value, { dp: 2, unit: 'kWh', v: 'batt', g: { V: V, I: I, t: t } },
      ['Power = VI = ' + V + ' ' + TIMES + ' ' + I + ' = ' + (V * I) + ' W, which is ' + num(V * I / 1000) + ' kW.', num(V * I / 1000) + ' ' + TIMES + ' ' + num(t) + ' = ' + num(value, 2) + ' kWh.']);
  });

  // ======================================================================= AC circuits
  var FREQ = [50, 60, 400], TWO_PI = '2' + PI;
  skill('ac', 'ac-xl', 'Inductive reactance', { calc: true, hint: formula('X_L = ' + TWO_PI + 'fL') }, function (L, R) {
    var f = L === 1 ? R.pick([50, 60]) : R.pick(FREQ), mH, value;
    if (L === 1) {
      var H = R.int(1, 20) / 20; value = 2 * Math.PI * f * H;
      return number('Find the reactance of a ' + num(H) + ' H inductor at ' + f + ' Hz.' + dpNote(2), value, { dp: 2, unit: OHM, v: 'H', g: { f: f, L: H } }, ['X_L = ' + TWO_PI + 'fL = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + num(H) + ' = ' + num(value, 2) + ' ' + OHM + '.']);
    }
    if (L === 2) {
      mH = R.int(2, 120) * 5; value = 2 * Math.PI * f * mH / 1000;
      return number('Find the reactance of a ' + mH + ' mH inductor at ' + f + ' Hz.' + dpNote(2), value, { dp: 2, unit: OHM, v: 'mH', g: { f: f, L: mH / 1000 } },
        [mH + ' mH = ' + num(mH / 1000) + ' H.', 'X_L = ' + TWO_PI + 'fL = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + num(mH / 1000) + ' = ' + num(value, 2) + ' ' + OHM + '.']);
    }
    var X = R.int(5, 200); value = X / (2 * Math.PI * f) * 1000;
    return number('An inductor has a reactance of ' + X + ' ' + OHM + ' at ' + f + ' Hz. Find its inductance in mH.' + dpNote(1), value, { dp: 1, unit: 'mH', v: 'find-L', g: { f: f, X: X } },
      ['Rearrange X_L = ' + TWO_PI + 'fL: L = X_L ' + DIV + ' (' + TWO_PI + 'f).', 'L = ' + X + ' ' + DIV + ' (2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ') = ' + num(value / 1000, 5) + ' H.', 'Times 1000 gives ' + num(value, 1) + ' mH.']);
  });
  skill('ac', 'ac-xc', 'Capacitive reactance', { calc: true, hint: formula('X_C = 1 ' + DIV + ' (' + TWO_PI + 'fC)') }, function (L, R) {
    var f = L === 1 ? 50 : R.pick(FREQ), uF = R.pick([1, 2.2, 4.7, 10, 22, 33, 47, 68, 100, 220, 470]), value = 1 / (2 * Math.PI * f * uF * 1e-6);
    if (L < 3) return number('Find the reactance of a ' + num(uF) + ' ' + MU + 'F capacitor at ' + f + ' Hz.' + dpNote(2), value, { dp: 2, unit: OHM, v: 'X', g: { f: f, C: uF * 1e-6 } },
      [num(uF) + ' ' + MU + 'F = ' + num(uF) + ' ' + TIMES + ' 10^{' + MINUS + '6} F.', TWO_PI + 'fC = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + num(uF) + ' ' + TIMES + ' 10^{' + MINUS + '6} = ' + num(2 * Math.PI * f * uF * 1e-6, 6) + '.',
        'X_C = 1 ' + DIV + ' ' + num(2 * Math.PI * f * uF * 1e-6, 6) + ' = ' + num(value, 2) + ' ' + OHM + '.']);
    var X = R.int(5, 400), C = 1 / (2 * Math.PI * f * X) * 1e6;
    return number('A capacitor has a reactance of ' + X + ' ' + OHM + ' at ' + f + ' Hz. Find its capacitance in ' + MU + 'F.' + dpNote(2), C, { dp: 2, unit: MU + 'F', v: 'find-C', g: { f: f, X: X } },
      ['Rearrange X_C = 1 ' + DIV + ' (' + TWO_PI + 'fC): C = 1 ' + DIV + ' (' + TWO_PI + 'f X_C).', 'C = 1 ' + DIV + ' (2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + X + ') = ' + num(C / 1e6, 8) + ' F.', 'Times 1 000 000 gives ' + num(C, 2) + ' ' + MU + 'F.']);
  });
  skill('ac', 'ac-z', 'Impedance', { calc: true, hint: formula('Z = ' + ROOT + '(R² + X²), where X = X_L ' + MINUS + ' X_C') }, function (L, R) {
    var r, x, z;
    if (L === 1) {
      var t = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]]), k = R.int(1, 5), flip = R.bool(); r = t[flip ? 1 : 0] * k; x = t[flip ? 0 : 1] * k; z = t[2] * k;
      return number('A coil has a resistance of ' + r + ' ' + OHM + ' and a reactance of ' + x + ' ' + OHM + '. Find its impedance.', z, { unit: OHM, v: 'RX', g: { R: r, X: x } },
        ['R² + X² = ' + (r * r) + ' + ' + (x * x) + ' = ' + (r * r + x * x) + '.', 'Z = ' + ROOT + (r * r + x * x) + ' = ' + z + ' ' + OHM + '.']);
    }
    if (L === 2) {
      do { r = R.int(3, 80); x = R.int(3, 80); z = Math.sqrt(r * r + x * x); } while (z === Math.round(z));
      return number('A coil has a resistance of ' + r + ' ' + OHM + ' and a reactance of ' + x + ' ' + OHM + '. Find its impedance.' + dpNote(2), z, { dp: 2, unit: OHM, v: 'RX', g: { R: r, X: x } },
        ['R² + X² = ' + (r * r) + ' + ' + (x * x) + ' = ' + (r * r + x * x) + '.', 'Z = ' + ROOT + (r * r + x * x) + ' = ' + num(z, 2) + ' ' + OHM + '.']);
    }
    var xl, xc, V = R.pick([110, 115, 230, 440]);
    do { r = R.int(5, 60); xl = R.int(10, 120); xc = R.int(10, 120); } while (xl === xc);
    x = xl - xc; z = Math.sqrt(r * r + x * x);
    var lines = ['The net reactance is X_L ' + MINUS + ' X_C = ' + xl + ' ' + MINUS + ' ' + xc + ' = ' + num(x) + ' ' + OHM + '.', 'R² + X² = ' + (r * r) + ' + ' + (x * x) + ' = ' + (r * r + x * x) + ', so Z = ' + ROOT + (r * r + x * x) + ' = ' + num(z, 2) + ' ' + OHM + '.'];
    var given = 'A series circuit has R = ' + r + ' ' + OHM + ', X_L = ' + xl + ' ' + OHM + ' and X_C = ' + xc + ' ' + OHM;
    if (R.bool()) return number(given + '. Find its impedance.' + dpNote(2), z, { dp: 2, unit: OHM, v: 'RLC', g: { R: r, XL: xl, XC: xc } }, lines);
    return number(given + ', across ' + V + ' V. Find the current.' + dpNote(2), V / z, { dp: 2, unit: 'A', v: 'RLC-I', g: { R: r, XL: xl, XC: xc, V: V } },
      lines.concat(['I = V ' + DIV + ' Z = ' + V + ' ' + DIV + ' ' + num(z, 2) + ' = ' + num(V / z, 2) + ' A.']));
  });
  skill('ac', 'ac-pf', 'Power factor and the power triangle', { calc: true, hint: formula('P = S ' + TIMES + ' power factor.  S² = P² + Q².  P = VI cos ' + PHI) }, function (L, R) {
    var S = R.int(4, 120), pf = R.int(60, 98) / 100, P, V, I;
    if (L === 1) return number('A load takes ' + S + ' kVA at a power factor of ' + num(pf) + '. Find its true power.' + dpNote(2), S * pf, { dp: 2, unit: 'kW', v: 'P', g: { S: S, pf: pf } },
      ['True power = apparent power ' + TIMES + ' power factor.', S + ' ' + TIMES + ' ' + num(pf) + ' = ' + num(S * pf, 2) + ' kW.']);
    if (L === 2) {
      if (R.bool()) {
        P = R.int(2, S - 1);
        return number('A load takes ' + P + ' kW of true power and ' + S + ' kVA of apparent power. Find its power factor.' + dpNote(2), P / S, { dp: 2, v: 'pf', g: { P: P, S: S } },
          ['Power factor = true power ' + DIV + ' apparent power.', P + ' ' + DIV + ' ' + S + ' = ' + num(P / S, 2) + '.']);
      }
      V = R.pick([110, 115, 230]); I = R.int(2, 40);
      return number('A single-phase load takes ' + I + ' A from ' + V + ' V at a power factor of ' + num(pf) + '. Find its true power.' + dpNote(1), V * I * pf, { dp: 1, unit: 'W', v: 'VIpf', g: { V: V, I: I, pf: pf } },
        ['P = VI cos ' + PHI + ', and cos ' + PHI + ' is the power factor.', V + ' ' + TIMES + ' ' + I + ' ' + TIMES + ' ' + num(pf) + ' = ' + num(V * I * pf, 1) + ' W.']);
    }
    if (R.bool()) {
      P = R.int(2, S - 1); var Q = Math.sqrt(S * S - P * P);
      return number('A load takes ' + S + ' kVA of apparent power and ' + P + ' kW of true power. Find its reactive power.' + dpNote(2), Q, { dp: 2, unit: 'kVAr', v: 'Q', g: { S: S, P: P } },
        ['On the power triangle S² = P² + Q², so Q = ' + ROOT + '(S² ' + MINUS + ' P²).', 'S² ' + MINUS + ' P² = ' + (S * S) + ' ' + MINUS + ' ' + (P * P) + ' = ' + (S * S - P * P) + '.', 'Q = ' + ROOT + (S * S - P * P) + ' = ' + num(Q, 2) + ' kVAr.']);
    }
    V = R.pick([110, 115, 230]); P = R.int(2, 60) * 100;
    return number('A single-phase motor gives a load of ' + P + ' W on ' + V + ' V at a power factor of ' + num(pf) + '. Find its current.' + dpNote(2), P / (V * pf), { dp: 2, unit: 'A', v: 'I', g: { P: P, V: V, pf: pf } },
      ['Rearrange P = VI cos ' + PHI + ': I = P ' + DIV + ' (V cos ' + PHI + ').', 'I = ' + P + ' ' + DIV + ' (' + V + ' ' + TIMES + ' ' + num(pf) + ') = ' + num(P / (V * pf), 2) + ' A.']);
  });
  skill('ac', 'ac-rms', 'Peak and RMS values', { calc: true, hint: formula('V_rms = V_peak ' + DIV + ' ' + ROOT + '2.  V_peak = V_rms ' + TIMES + ' ' + ROOT + '2') }, function (L, R) {
    var V = R.pick([6, 9, 12, 24, 48, 50, 100, 110, 115, 120, 230, 240, 400, 415, 440]), root2 = Math.SQRT2, pk;
    if (L === 1) return number('A sine wave supply is ' + V + ' V RMS. Find its peak voltage.' + dpNote(2), V * root2, { dp: 2, unit: 'V', v: 'peak', g: { rms: V } }, ['V_peak = V_rms ' + TIMES + ' ' + ROOT + '2 = ' + V + ' ' + TIMES + ' ' + num(root2, 4) + ' = ' + num(V * root2, 2) + ' V.']);
    if (L === 2) { pk = R.int(10, 700); return number('A sine wave has a peak voltage of ' + pk + ' V. Find its RMS voltage.' + dpNote(2), pk / root2, { dp: 2, unit: 'V', v: 'rms', g: { peak: pk } }, ['V_rms = V_peak ' + DIV + ' ' + ROOT + '2 = ' + pk + ' ' + DIV + ' ' + num(root2, 4) + ' = ' + num(pk / root2, 2) + ' V.']); }
    if (R.bool()) return number('A sine wave supply is ' + V + ' V RMS. Find its peak-to-peak voltage.' + dpNote(2), 2 * V * root2, { dp: 2, unit: 'V', v: 'p2p', g: { rms: V } },
      ['V_peak = ' + V + ' ' + TIMES + ' ' + ROOT + '2 = ' + num(V * root2, 4) + ' V.', 'Peak to peak is twice the peak: 2 ' + TIMES + ' ' + num(V * root2, 4) + ' = ' + num(2 * V * root2, 2) + ' V.']);
    pk = R.int(20, 1300);
    return number('A sine wave measures ' + pk + ' V from peak to peak. Find its RMS voltage.' + dpNote(2), pk / 2 / root2, { dp: 2, unit: 'V', v: 'from-p2p', g: { p2p: pk } },
      ['The peak is half of peak to peak: ' + pk + ' ' + DIV + ' 2 = ' + num(pk / 2) + ' V.', 'V_rms = ' + num(pk / 2) + ' ' + DIV + ' ' + ROOT + '2 = ' + num(pk / 2 / root2, 2) + ' V.']);
  });
  skill('ac', 'ac-3ph-line', 'Three-phase line and phase values', { calc: true, hint: formula('Star: V_L = ' + ROOT + '3 ' + TIMES + ' V_ph and I_L = I_ph.  Delta: I_L = ' + ROOT + '3 ' + TIMES + ' I_ph and V_L = V_ph') }, function (L, R) {
    var r3 = Math.sqrt(3), V, I;
    if (L === 1) {
      if (R.bool()) { V = R.pick([63.5, 110, 127, 230, 240, 254]); return number('A star-connected supply has a phase voltage of ' + num(V) + ' V. Find its line voltage.' + dpNote(2), V * r3, { dp: 2, unit: 'V', v: 'star-VL', g: { Vph: V } }, ['In star, V_L = ' + ROOT + '3 ' + TIMES + ' V_ph = ' + num(r3, 4) + ' ' + TIMES + ' ' + num(V) + ' = ' + num(V * r3, 2) + ' V.']); }
      I = R.int(2, 60); return number('A delta-connected load has a phase current of ' + I + ' A. Find its line current.' + dpNote(2), I * r3, { dp: 2, unit: 'A', v: 'delta-IL', g: { Iph: I } }, ['In delta, I_L = ' + ROOT + '3 ' + TIMES + ' I_ph = ' + num(r3, 4) + ' ' + TIMES + ' ' + I + ' = ' + num(I * r3, 2) + ' A.']);
    }
    if (L === 2) {
      if (R.bool()) { V = R.pick([110, 115, 208, 400, 415, 440]); return number('A star-connected supply has a line voltage of ' + V + ' V. Find its phase voltage.' + dpNote(2), V / r3, { dp: 2, unit: 'V', v: 'star-Vph', g: { VL: V } }, ['In star, V_ph = V_L ' + DIV + ' ' + ROOT + '3 = ' + V + ' ' + DIV + ' ' + num(r3, 4) + ' = ' + num(V / r3, 2) + ' V.']); }
      I = R.int(5, 120); return number('A delta-connected load takes a line current of ' + I + ' A. Find its phase current.' + dpNote(2), I / r3, { dp: 2, unit: 'A', v: 'delta-Iph', g: { IL: I } }, ['In delta, I_ph = I_L ' + DIV + ' ' + ROOT + '3 = ' + I + ' ' + DIV + ' ' + num(r3, 4) + ' = ' + num(I / r3, 2) + ' A.']);
    }
    V = R.pick([400, 415, 440]); var Z = R.int(5, 60);
    if (R.bool()) return number('Three ' + Z + ' ' + OHM + ' impedances are connected in delta across a ' + V + ' V three-phase supply. Find the line current.' + dpNote(2), V / Z * r3, { dp: 2, unit: 'A', v: 'delta-Z', g: { VL: V, Z: Z } },
      ['In delta each impedance has the full line voltage: I_ph = ' + V + ' ' + DIV + ' ' + Z + ' = ' + num(V / Z, 4) + ' A.', 'I_L = ' + ROOT + '3 ' + TIMES + ' I_ph = ' + num(r3, 4) + ' ' + TIMES + ' ' + num(V / Z, 4) + ' = ' + num(V / Z * r3, 2) + ' A.']);
    return number('Three ' + Z + ' ' + OHM + ' impedances are connected in star across a ' + V + ' V three-phase supply. Find the line current.' + dpNote(2), V / r3 / Z, { dp: 2, unit: 'A', v: 'star-Z', g: { VL: V, Z: Z } },
      ['In star each impedance has the phase voltage: V_ph = ' + V + ' ' + DIV + ' ' + ROOT + '3 = ' + num(V / r3, 4) + ' V.', 'In star the line current is the phase current: ' + num(V / r3, 4) + ' ' + DIV + ' ' + Z + ' = ' + num(V / r3 / Z, 2) + ' A.']);
  });
  skill('ac', 'ac-3ph-power', 'Three-phase power', { calc: true, hint: formula('P = ' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' I_L ' + TIMES + ' cos ' + PHI) }, function (L, R) {
    var r3 = Math.sqrt(3), V = R.pick([400, 415, 440]), I = R.int(5, 150), pf = R.int(70, 98) / 100;
    if (L === 1) return number('A three-phase load takes ' + I + ' A at ' + V + ' V line voltage. Find its apparent power in kVA.' + dpNote(2), r3 * V * I / 1000, { dp: 2, unit: 'kVA', v: 'S', g: { V: V, I: I } },
      ['S = ' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' I_L = ' + num(r3, 4) + ' ' + TIMES + ' ' + V + ' ' + TIMES + ' ' + I + ' = ' + num(r3 * V * I, 0) + ' VA.', 'Divide by 1000: ' + num(r3 * V * I / 1000, 2) + ' kVA.']);
    if (L === 2) return number('A three-phase motor takes ' + I + ' A at ' + V + ' V line voltage and a power factor of ' + num(pf) + '. Find its true power in kW.' + dpNote(2), r3 * V * I * pf / 1000, { dp: 2, unit: 'kW', v: 'P', g: { V: V, I: I, pf: pf } },
      ['P = ' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' I_L ' + TIMES + ' cos ' + PHI + ' = ' + num(r3, 4) + ' ' + TIMES + ' ' + V + ' ' + TIMES + ' ' + I + ' ' + TIMES + ' ' + num(pf) + ' = ' + num(r3 * V * I * pf, 0) + ' W.', 'Divide by 1000: ' + num(r3 * V * I * pf / 1000, 2) + ' kW.']);
    var P = R.pick([2.2, 4, 5.5, 7.5, 11, 15, 22, 30, 45, 75]);
    return number('A three-phase motor takes ' + num(P) + ' kW at ' + V + ' V line voltage and a power factor of ' + num(pf) + '. Find its line current.' + dpNote(2), P * 1000 / (r3 * V * pf), { dp: 2, unit: 'A', v: 'I', g: { P: P, V: V, pf: pf } },
      ['Rearrange P = ' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' I_L ' + TIMES + ' cos ' + PHI + ': I_L = P ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' cos ' + PHI + ').',
        num(P) + ' kW = ' + num(P * 1000) + ' W.', 'I_L = ' + num(P * 1000) + ' ' + DIV + ' (' + num(r3, 4) + ' ' + TIMES + ' ' + V + ' ' + TIMES + ' ' + num(pf) + ') = ' + num(P * 1000 / (r3 * V * pf), 2) + ' A.']);
  });
  skill('ac', 'tx-ratio', 'Transformer ratios', { calc: true, hint: formula('V_p ' + DIV + ' V_s = N_p ' + DIV + ' N_s = I_s ' + DIV + ' I_p') }, function (L, R) {
    var c = R.pick([[440, 115], [440, 110], [230, 24], [230, 12], [400, 230], [11000, 440], [230, 110], [440, 24], [115, 24]]), Vp = c[0], Vs = c[1], Ns, Np, I, S;
    if (L === 1) {
      Ns = R.int(2, 12) * 10; var k = R.pick([2, 4, 5, 10, 20]), up = R.bool(); Np = up ? Ns : Ns * k; if (up) Ns = Np * k; Vp = R.pick([110, 230, 440]);
      return number('A transformer has ' + Np + ' turns on its primary and ' + Ns + ' on its secondary. The primary is fed with ' + Vp + ' V. Find the secondary voltage.', Vp * Ns / Np, { dp: places(Vp * Ns / Np, 2), unit: 'V', v: 'Vs', g: { Np: Np, Ns: Ns, Vp: Vp } },
        ['V_s = V_p ' + TIMES + ' N_s ' + DIV + ' N_p.', Vp + ' ' + TIMES + ' ' + Ns + ' ' + DIV + ' ' + Np + ' = ' + num(Vp * Ns / Np) + ' V.']);
    }
    if (L === 2) {
      if (R.bool()) {
        Np = R.int(4, 40) * 50;
        return number('A ' + Vp + ' V to ' + Vs + ' V transformer has ' + Np + ' turns on its primary. Find the turns on its secondary.' + dpNote(0).replace('0 decimal places', 'the nearest whole turn'), Np * Vs / Vp, { dp: 0, unit: 'turns', v: 'Ns', g: { Vp: Vp, Vs: Vs, Np: Np } },
          ['N_s = N_p ' + TIMES + ' V_s ' + DIV + ' V_p.', Np + ' ' + TIMES + ' ' + Vs + ' ' + DIV + ' ' + Vp + ' = ' + num(Np * Vs / Vp, 2) + ', which is ' + num(Np * Vs / Vp, 0) + ' turns.']);
      }
      I = R.int(2, 40);
      return number('A ' + Vp + ' V to ' + Vs + ' V transformer takes ' + I + ' A in its primary. Taking it as ideal, find the secondary current.' + dpNote(2), I * Vp / Vs, { dp: 2, unit: 'A', v: 'Is', g: { Vp: Vp, Vs: Vs, Ip: I } },
        ['An ideal transformer passes on all its power, so V_p I_p = V_s I_s.', 'I_s = I_p ' + TIMES + ' V_p ' + DIV + ' V_s = ' + I + ' ' + TIMES + ' ' + Vp + ' ' + DIV + ' ' + Vs + ' = ' + num(I * Vp / Vs, 2) + ' A.']);
    }
    S = R.pick([0.5, 1, 2, 3, 5, 10, 15, 25, 50]);
    var side = R.bool();
    return number('A single-phase ' + num(S) + ' kVA transformer steps ' + Vp + ' V down to ' + Vs + ' V. Find its full-load ' + (side ? 'primary' : 'secondary') + ' current.' + dpNote(2), S * 1000 / (side ? Vp : Vs),
      { dp: 2, unit: 'A', v: side ? 'Ip' : 'Is-kVA', g: { S: S, Vp: Vp, Vs: Vs } },
      [num(S) + ' kVA = ' + num(S * 1000) + ' VA.', 'I = S ' + DIV + ' V = ' + num(S * 1000) + ' ' + DIV + ' ' + (side ? Vp : Vs) + ' = ' + num(S * 1000 / (side ? Vp : Vs), 2) + ' A.']);
  });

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

  // ---------- the menu ----------
  var GROUPS = [['fractions', 'Fractions'], ['negative-numbers', 'Negative numbers'], ['percentages', 'Percentages'], ['powers-and-roots', 'Powers and roots'],
    ['algebra', 'Algebra'], ['equations', 'Equations and graphs'], ['trigonometry', 'Trigonometry'], ['circuits', 'Circuits'], ['ac', 'AC and three-phase'], ['me-elec', 'Electrical and electronic principles']];
  var SKILL = {};
  SK.forEach(function (s) { SKILL[s.id] = s; });
  function pub(s) { return { id: s.id, name: s.name, group: s.group, calc: s.calc, keys: s.keys.slice(), hint: s.hint ? { label: s.hint.label, text: s.hint.text } : null }; }
  var groups = GROUPS.map(function (g) { return { id: g[0], title: g[1], skills: SK.filter(function (s) { return s.group === g[0]; }).map(pub) }; });
  // Sets of topics: every skill by its topic, and Ready for calculus (Dan, 4 Dec: "build it with five
  // topics"), the groundwork calculus is built on, drawn from the same skills.
  var CALCULUS = [
    ['c-number', 'Fractions and negative numbers', ['frac-simplify', 'frac-add', 'frac-sub', 'frac-mul', 'frac-div', 'neg-sub', 'neg-mul', 'neg-div', 'neg-order']],
    ['c-powers', 'Powers', ['pow-laws', 'pow-eval', 'pow-roots', 'pow-x']],
    ['c-algebra', 'Algebra', ['alg-expand', 'alg-factor', 'alg-quad', 'eq-quad', 'eq-rearr']],
    ['c-gradient', 'Gradient and functions', ['fn-eval', 'line-grad', 'fn-slope']],
    ['c-trig', 'Trigonometry', ['trig-pyth', 'trig-side', 'trig-angle', 'trig-rad', 'trig-unit', 'trig-wave']],
  ];
  var sets = [
    { id: 'all', title: 'All topics', groups: groups },
    { id: 'calculus', title: 'Ready for calculus', groups: CALCULUS.map(function (g) { return { id: g[0], title: g[1], skills: g[2].map(function (id) { return pub(SKILL[id]); }) }; }) },
  ];
  function setOf(id) { return sets.filter(function (x) { return x.id === id; })[0] || null; }

  function make(id, level, rand) {
    var s = SKILL[id];
    if (!s) return null;
    var L = Math.min(3, Math.max(1, Math.round(Number(level)) || 1));
    var p = s.make(L, dice(rand || Math.random));
    p.skill = s.id; p.level = L;
    return p;
  }

  // A topic with seven skills ticked comes up no more often than one with two: the topic is drawn
  // first, then one of its ticked skills.
  function pick(ids, last, rand, setId) {
    rand = rand || Math.random;
    var home = {}, seen = {}, by = {}, order = [], n = 0;
    (setOf(setId) || sets[0]).groups.forEach(function (g) { g.skills.forEach(function (s) { home[s.id] = g.id; }); });
    (Array.isArray(ids) ? ids : []).forEach(function (id) {
      var grp = home[id];
      if (!grp || seen[id]) return;
      seen[id] = true; n++;
      if (!by[grp]) { by[grp] = []; order.push(grp); }
      by[grp].push(id);
    });
    if (!n) return null;
    if (n > 1 && seen[last]) {
      var g = home[last];
      by[g] = by[g].filter(function (id) { return id !== last; });
      if (!by[g].length) order = order.filter(function (x) { return x !== g; });
    }
    var list = by[order[Math.floor(rand() * order.length)]];
    return list[Math.floor(rand() * list.length)];
  }

  // ---------- checking an answer ----------
  function readFraction(text) {
    var s = String(text == null ? '' : text).replace(/[−\u2012\u2013\u2014]/g, '-').replace(/[\u00a0\u202f]/g, ' ').replace(/[\u2044\u2215]/g, '/').trim();
    if (!s) return { empty: true };
    var m;
    if ((m = /^([+-]?)\s*(\d+)\s*\/\s*(\d+)$/.exec(s))) return Number(m[3]) === 0 ? { unreadable: true } : { n: (m[1] === '-' ? -1 : 1) * Number(m[2]), d: Number(m[3]), low: gcd(Number(m[2]), Number(m[3])) === 1 };
    if ((m = /^([+-]?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s))) {
      var w = Number(m[2]), n = Number(m[3]), d = Number(m[4]);
      return d === 0 ? { unreadable: true } : { n: (m[1] === '-' ? -1 : 1) * (w * d + n), d: d, low: n < d && gcd(n, d) === 1 };
    }
    if ((m = /^([+-]?)\s*(\d+)$/.exec(s))) return { n: (m[1] === '-' ? -1 : 1) * Number(m[2]), d: 1, low: true };
    if (/^[+-]?\s*\d*[.,]\d+$/.test(s)) return { decimal: true };
    return { unreadable: true };
  }
  function grade(text, p) {
    if (!p) return { state: 'unreadable' };
    if (p.kind === 'expr') {
      if (!String(text == null ? '' : text).trim()) return { state: 'empty' };
      var e = readExpr(text, p.vars);
      if (e.bad || e.empty) return { state: 'unreadable' };
      if (!psame(e.poly, p.poly)) return { state: 'wrong' };
      // The right amount in another form: said, and not counted as a go.
      if (p.form === 'expanded') {
        var x = expandedForm(e.tree);
        if (x === 'brackets') return { state: 'form', say: 'That is the same amount. Now multiply out the brackets.' };
        if (x === 'collect') return { state: 'form', say: 'Right so far. Now collect the like terms.' };
      }
      if (p.form === 'factorised') {
        var f = factorisedForm(e.tree, p.linear);
        if (f === 'sum') return { state: 'form', say: p.linear ? 'That is the same amount. Now write it as two brackets.' : 'That is the same amount. Now take the common factor outside a bracket.' };
        if (f === 'common') return { state: 'form', say: 'Right so far. A bracket still has a common factor to take out.' };
        if (f === 'linear') return { state: 'form', say: 'Right so far. Now split the bracket into two.' };
      }
      return { state: 'right' };
    }
    if (p.kind === 'fraction') {
      var r = readFraction(text);
      if (r.empty) return { state: 'empty' };
      if (r.decimal) return { state: 'decimal' };
      if (r.unreadable) return { state: 'unreadable' };
      if (r.n * p.frac.d !== p.frac.n * r.d) return { state: 'wrong' };
      return { state: r.low ? 'right' : 'lowest' };
    }
    var g = U.cards.gradeTyped(text, { answer: p.key, loose: true });
    return g.state === 'unreadable' ? { state: 'unreadable', unit: !!g.unit } : g.prefix ? { state: 'wrong', prefix: true } : { state: g.state };
  }

  U.drill = { groups: groups, LEVELS: LEVELS, skill: function (id) { return SKILL[id] ? pub(SKILL[id]) : null; }, make: make, pick: pick, grade: grade, rng: rng, readFraction: readFraction, readExpr: readExpr, sets: sets };
})();
