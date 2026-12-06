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

  // ---------- the menu ----------
  var GROUPS = [['fractions', 'Fractions'], ['negative-numbers', 'Negative numbers'], ['percentages', 'Percentages'], ['powers-and-roots', 'Powers and roots'],
    ['algebra', 'Algebra'], ['equations', 'Equations and graphs'], ['trigonometry', 'Trigonometry'], ['circuits', 'Circuits'], ['ac', 'AC and three-phase'], ['me-maths', 'ME180 maths']];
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
